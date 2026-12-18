// Poederrit · meedoen aan een klassenrit (de kant van de leerling).
// De docent start de klassenrit op het bord. Iedereen rijdt tegelijk met dezelfde vragen.
// Is je rit voorbij terwijl de klassenrit nog loopt, dan start na een paar tellen vanzelf een nieuwe rit.
// Je punten en goede antwoorden van alle ritten tellen samen. Alleen je bijnaam en die getallen gaan naar de server,
// plus de kleuren van je snowboarder (voor je poppetje op het bord) en een pestmunt als je die pakt.
import { Verbinding, kamerInfo, codeSchoon, CODE_TEKENS, REDENEN, tijdTekst } from './klas.js?v=20261218d';

const SESSIE = 'gv-poederrit2-klas-v1';          // sessionStorage: { code, id, naam }
const TUSSEN_MS = 5000;                          // pauze tussen twee ritten
const STAND_MS = 1500;

function nieuwId() {
  const b = crypto.getRandomValues(new Uint8Array(12)), t = 'abcdefghijkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 12; i++) s += t[b[i] % t.length];
  return s;
}

export class KlasRit {
  // spel: { $, toon, laadSet(id, klaar), start(), stop(reden), staat(), ritStand(), naarStof(), sets,
  //         uiterlijk(), gepest(b), pestOk(b), pestNiet(b), winkel() }
  constructor(spel) {
    this.s = spel;
    this.v = null; this.kamer = null; this.ik = null; this.plek = null;
    this.fase = 'uit';                           // uit, form, wacht, aftel, rijden, tussen, klaar
    this.totaal = { punten: 0, goed: 0, gesteld: 0, ritten: 0, ronde: -1 };
    this.straf = 0; this.schild = false; this.pestKlok = 0;   // punten eraf door pesten, schild tegen pesten
    this.setId = ''; this.setLaden = false; this.standOud = 0; this.tussenTot = 0;
    const $ = spel.$;
    $('bKlas').addEventListener('click', () => this.open(''));
    $('bKlasTerug').addEventListener('click', () => this.verlaat());
    $('bKlasUit').addEventListener('click', () => this.verlaat());
    $('klasForm').addEventListener('submit', (e) => { e.preventDefault(); this.meedoen(); });
    $('kCode').addEventListener('input', () => {
      const i = $('kCode'), w = codeSchoon(i.value);
      if (i.value !== w) i.value = w;
    });
    $('bKlasNu').addEventListener('click', () => { if (this.fase === 'tussen') this.tussenTot = 0; });
    $('bKlasWacht').addEventListener('click', () => this.toonWacht());
    $('bKlasUit2').addEventListener('click', () => this.verlaat());
    $('bKlasWinkel').addEventListener('click', () => this.s.winkel());
    setInterval(() => this.tik(), 250);
  }

  bezig() { return this.fase !== 'uit' && this.fase !== 'form'; }
  rijdt() { return this.fase === 'rijden'; }
  nu() { return this.v ? this.v.nu() : Date.now(); }

  // ---------------------------------------------------------------- schermen
  open(code, vanAdres) {
    const $ = this.s.$;
    let oud = null;
    try { oud = JSON.parse(sessionStorage.getItem(SESSIE) || 'null'); } catch (e) { /* */ }
    code = codeSchoon(code || (oud && oud.code) || '');
    $('kCode').value = code;
    $('kNaam').value = (oud && oud.naam) || '';
    $('kMelding').hidden = true;
    $('klasForm').hidden = false; $('kWacht').hidden = true;
    $('kKop').textContent = 'Doe mee met de klassenrit';
    this.fase = 'form';
    this.s.toon('schermKlas');
    // na het herladen van de pagina: meteen weer meedoen met dezelfde naam
    if (vanAdres && oud && oud.code === code && oud.naam && oud.id) { this.meedoen(); return; }
    (code.length === 4 ? $('kNaam') : $('kCode')).focus();
  }

  fout(t) { const m = this.s.$('kMelding'); m.textContent = t; m.hidden = !t; }

  async meedoen() {
    const $ = this.s.$;
    const code = codeSchoon($('kCode').value), naam = $('kNaam').value.replace(/\s+/g, ' ').trim();
    if (code.length !== 4 || [...code].some((c) => CODE_TEKENS.indexOf(c) < 0)) { this.fout('Typ de code van het bord: 4 letters of cijfers.'); $('kCode').focus(); return; }
    if (!naam) { this.fout('Typ een bijnaam. Die zie je op het bord.'); $('kNaam').focus(); return; }
    this.fout('');
    const knop = $('bKlasMee');
    knop.disabled = true; knop.textContent = 'Even zoeken…';
    let info;
    try { info = await kamerInfo(code); } catch (e) {
      knop.disabled = false; knop.textContent = 'Doe mee';
      this.fout('De klassenrit is nu niet bereikbaar. Je kunt wel gewoon zelf spelen.');
      return;
    }
    knop.disabled = false; knop.textContent = 'Doe mee';
    if (!info) { this.fout(REDENEN['geen-kamer']); $('kCode').focus(); return; }
    let oud = null;
    try { oud = JSON.parse(sessionStorage.getItem(SESSIE) || 'null'); } catch (e) { /* */ }
    const id = oud && oud.code === code && oud.id ? oud.id : nieuwId();
    this.ik = { code, id, naam };
    try { sessionStorage.setItem(SESSIE, JSON.stringify(this.ik)); } catch (e) { /* */ }
    this.kamer = { ...info, code };
    this.laadSet(info.set);
    this.verbind();
    this.toonWacht();
  }

  verbind() {
    if (this.v) this.v.sluit();
    this.v = new Verbinding(this.ik.code, { t: 'speler', id: this.ik.id, naam: this.ik.naam, uiterlijk: this.s.uiterlijk() }, {
      status: (s) => {
        const st = this.s.$('kWachtStatus');
        if (s === 'weg' && this.fase === 'wacht') st.textContent = 'Verbinding kwijt. Opnieuw verbinden…';
        else if (s === 'open' && this.fase === 'wacht') this.wachtTekst();
      },
      stop: (reden) => this.gestopt(reden),
      bericht: (b) => this.bericht(b),
    });
  }

  gestopt(reden) {
    const wasRijden = this.fase === 'rijden';
    this.v = null; this.fase = 'form';
    this.s.$('hKlas').hidden = true; this.s.$('klasAftel').hidden = true;
    if (reden === 'weg' || reden === 'geen-kamer' || reden === 'kamer-weg') { try { sessionStorage.removeItem(SESSIE); } catch (e) { /* */ } }
    if (wasRijden) this.s.stop('Klassenrit gestopt');
    this.open(this.ik ? this.ik.code : '');
    this.fout(REDENEN[reden] || 'De klassenrit is gestopt.');
  }

  verlaat() {
    if (this.v) this.v.sluit();
    this.v = null; this.fase = 'uit'; this.kamer = null; this.straf = 0; this.schild = false; clearTimeout(this.pestKlok);
    try { sessionStorage.removeItem(SESSIE); } catch (e) { /* */ }
    this.s.$('hKlas').hidden = true; this.s.$('klasAftel').hidden = true;
    this.s.naarStof();
  }

  toonWacht() {
    const $ = this.s.$;
    this.fase = 'wacht';
    $('klasForm').hidden = true; $('kWacht').hidden = false;
    $('kKop').textContent = 'Je doet mee!';
    $('hKlas').hidden = true; $('klasAftel').hidden = true;
    this.s.toon('schermKlas');
    this.wachtTekst();
    $('kKop').focus();
  }
  // terug uit de winkel: je nieuwe kleuren naar het bord, en terug naar waar je was
  naWinkel() {
    this.uiterlijkNieuw();
    if (this.fase === 'tussen') { this.s.toonEind(); return; }     // de volgende rit begint zo: daar staat de teller
    const f = this.fase;
    this.toonWacht();
    if (f === 'aftel') this.fase = 'aftel';                          // de docent heeft al op Start gedrukt
    this.s.$('bKlasWinkel').focus();
  }
  wachtTekst() {
    const $ = this.s.$, k = this.kamer || {};
    $('kWachtNaam').textContent = this.ik ? this.ik.naam : '';
    const set = (this.s.sets() || []).find((x) => x.id === k.set);
    $('kWachtSet').textContent = set ? set.titel : (k.set || '');
    $('kWachtTijd').textContent = Math.round((k.duur || 300) / 60) + ' minuten';
    $('kWachtStatus').textContent = k.status === 'klaar' ? 'De klassenrit is klaar. Wacht op de volgende ronde.' : 'Wacht tot de docent start…';
  }

  laadSet(id) {
    if (!id || (this.setId === id && !this.setLaden)) return;
    this.setId = id; this.setLaden = true;
    this.s.laadSet(id, (ok) => { this.setLaden = false; if (!ok) this.setId = ''; });
  }

  // ---------------------------------------------------------------- berichten van de server
  bericht(b) {
    if (b.t === 'welkom') {
      this.ik.naam = b.naam;
      try { sessionStorage.setItem(SESSIE, JSON.stringify(this.ik)); } catch (e) { /* */ }
      // pagina herladen tijdens een klassenrit: de server weet je stand nog
      if (b.stand && b.status === 'loopt' && b.stand.ronde === b.ronde && this.totaal.ronde !== b.ronde) {
        this.totaal = { punten: b.stand.punten, goed: b.stand.goed, gesteld: b.stand.gesteld, ritten: b.stand.ritten, ronde: b.ronde };
        this.straf = b.stand.straf || 0; this.schild = !!b.stand.schild;
      }
      this.kamerNieuw(b);
    } else if (b.t === 'kamer') this.kamerNieuw(b);
    else if (b.t === 'plek') { this.plek = { plek: b.plek, van: b.van }; this.hud(); }
    else if (b.t === 'gepest') {
      if (b.soort === 'punten') this.straf += Math.max(0, Math.round(Number(b.punten) || 0));
      if (b.soort === 'geblokt') this.schild = false;
      this.s.gepest(b);
    } else if (b.t === 'pestOk') {
      if (b.soort === 'schild') this.schild = true;
      this.s.pestOk(b);
    } else if (b.t === 'pestNiet') {
      // te snel na je vorige pestmunt: hij gaat vanzelf een paar tellen later
      if (b.reden === 'snel') { clearTimeout(this.pestKlok); this.pestKlok = setTimeout(() => this.pest(), 3200); }
      else this.s.pestNiet(b);
    }
  }

  // ---------------------------------------------------------------- pesten en je poppetje
  magPesten() { return this.fase === 'rijden' && !!this.kamer && this.kamer.pesten !== false && !!this.v; }
  pest() { if (this.magPesten()) { this.v.stuur({ t: 'pest' }); return true; } return false; }
  // andere kleuren gekozen in de winkel: het bord laat ze meteen zien
  uiterlijkNieuw() {
    if (!this.v) return;
    const u = this.s.uiterlijk();
    this.v.eerste.uiterlijk = u;
    this.v.stuur({ t: 'uiterlijk', uiterlijk: u });
  }

  kamerNieuw(b) {
    const oud = this.kamer || {};
    this.kamer = { code: b.code, status: b.status, set: b.set, rit: b.rit, duur: b.duur, start: b.start, eind: b.eind, ronde: b.ronde, aantal: b.aantal, pesten: b.pesten !== false };
    if (this.kamer.set !== this.setId) this.laadSet(this.kamer.set);
    if (b.status === 'loopt') {
      if (this.totaal.ronde !== b.ronde) { this.totaal = { punten: 0, goed: 0, gesteld: 0, ritten: 0, ronde: b.ronde }; this.plek = null; this.straf = 0; this.schild = false; }
      if (this.fase === 'wacht' || this.fase === 'klaar') this.fase = 'aftel';
    } else if (b.status === 'klaar') {
      if (this.fase === 'rijden') this.raceKlaar();
      else if (this.fase === 'aftel' || this.fase === 'tussen') { this.fase = 'klaar'; this.s.$('klasAftel').hidden = true; this.eindBlok(); }
      else if (this.fase === 'wacht') this.wachtTekst();
    } else if (b.status === 'wacht') {
      if (oud.status !== 'wacht') { this.straf = 0; this.schild = false; }
      if (oud.status !== 'wacht' && (this.fase === 'klaar' || this.fase === 'aftel' || this.fase === 'tussen')) {
        if (this.s.staat() === 'eind' || this.fase === 'aftel' || this.fase === 'tussen') this.toonWacht();
        else this.fase = 'wacht';
      }
      if (this.fase === 'wacht') this.wachtTekst();
    }
  }

  // ---------------------------------------------------------------- elke kwart seconde
  tik() {
    if (!this.kamer || !this.v) return;
    const $ = this.s.$, nu = this.nu(), k = this.kamer;
    if (this.fase === 'aftel') {
      const voor = k.start - nu;
      if (voor > 0) {
        $('klasAftel').hidden = false;
        $('kAftelTal').textContent = Math.ceil(voor / 1000);
        return;
      }
      $('klasAftel').hidden = true;
      if (nu < k.eind - 3000) this.rijNu();
      else { this.fase = 'klaar'; this.toonWacht(); }
      return;
    }
    if (this.fase === 'rijden') {
      if (nu >= k.eind) { this.raceKlaar(); return; }
      if (nu - this.standOud > STAND_MS) this.stuurStand(false);
      this.hud();
      return;
    }
    if (this.fase === 'tussen') {
      const over = k.eind - nu;
      if (over < 6000) { this.fase = 'klaar'; this.eindBlok(); return; }
      const t = Math.max(0, Math.ceil((this.tussenTot - nu) / 1000));
      $('eKlasVolgende').textContent = t > 0 ? 'Volgende rit over ' + t + '…' : 'Daar gaan we!';
      $('eKlasTekst').textContent = this.plekTekst() + ' · nog ' + tijdTekst(over);
      if (nu >= this.tussenTot && this.setId === k.set && !this.setLaden) this.rijNu();
    }
  }

  rijNu() {
    this.fase = 'rijden';
    this.s.$('klasAftel').hidden = true;
    this.s.start();
    this.s.$('hKlas').hidden = false;
    this.hud();
  }

  plekTekst() {
    if (!this.plek) return 'Klassenrit';
    return 'Je staat ' + this.plek.plek + 'e van ' + this.plek.van;
  }
  hud() {
    const $ = this.s.$;
    if (this.fase !== 'rijden' || !this.kamer) return;
    $('hKlasPlek').textContent = this.plek ? this.plek.plek + 'e' : '–';
    $('hKlasTijd').textContent = tijdTekst(this.kamer.eind - this.nu());
  }

  stuurStand(ritErbij) {
    if (!this.v || !this.kamer) return;
    this.standOud = this.nu();
    const r = ritErbij === false && this.fase === 'rijden' ? this.s.ritStand() : { punten: 0, goed: 0, gesteld: 0 };
    const t = this.totaal;
    this.v.stuur({ t: 'stand', ronde: this.kamer.ronde, punten: t.punten + r.punten, goed: t.goed + r.goed, gesteld: t.gesteld + r.gesteld, ritten: t.ritten + (this.fase === 'rijden' ? 1 : 0) });
  }

  // De klassenrit is voorbij terwijl je rijdt.
  raceKlaar() {
    this.fase = 'klaarRijden';
    this.s.stop('De klassenrit is klaar');      // einde() roept ritKlaar() aan
  }

  // Aangeroepen door einde() in spel.js, met de stand van de rit die net voorbij is.
  ritKlaar(r) {
    if (this.fase !== 'rijden' && this.fase !== 'klaarRijden') return false;
    const t = this.totaal;
    t.punten += r.punten; t.goed += r.goed; t.gesteld += r.gesteld; t.ritten += 1;
    this.stuurStand(true);
    this.s.$('hKlas').hidden = true;
    const over = this.kamer ? this.kamer.eind - this.nu() : 0;
    if (this.fase === 'rijden' && over > 8000 && this.kamer.status === 'loopt') {
      this.fase = 'tussen';
      this.tussenTot = this.nu() + TUSSEN_MS;
    } else this.fase = 'klaar';
    this.eindBlok();
    return true;
  }

  // Het stukje klassenrit op het eindscherm.
  eindBlok() {
    const $ = this.s.$;
    const blok = $('eKlas'), lopend = this.fase === 'tussen';
    blok.hidden = false;
    $('bOpnieuw').hidden = true; $('bNaarStart').hidden = true; $('bCode').hidden = lopend;
    $('bKlasNu').hidden = !lopend; $('bKlasWacht').hidden = lopend; $('bKlasUit2').hidden = lopend;
    const t = this.totaal, pt = Math.max(0, t.punten - this.straf).toLocaleString('nl-NL');
    const gepest = this.straf > 0 ? ' (' + this.straf.toLocaleString('nl-NL') + ' eraf door pesten)' : '';
    if (lopend) {
      $('eKlasKop').textContent = 'Klassenrit';
      $('eKlasTekst').textContent = this.plekTekst() + ' · nog ' + tijdTekst(this.kamer.eind - this.nu());
      $('eKlasTotaal').textContent = 'Samen: ' + pt + ' punten' + gepest + ' · ' + t.goed + ' vragen goed';
    } else {
      $('eKlasKop').textContent = 'Uitslag van de klassenrit';
      $('eKlasTekst').textContent = this.plek ? 'Je werd ' + this.plek.plek + 'e van ' + this.plek.van + '.' : 'Goed gereden!';
      $('eKlasTotaal').textContent = pt + ' punten' + gepest + ' · ' + t.goed + ' van de ' + t.gesteld + ' vragen goed · ' + t.ritten + (t.ritten === 1 ? ' rit' : ' ritten');
      $('eKlasVolgende').textContent = '';
    }
  }
  // Het eindscherm weer gewoon maken (buiten een klassenrit).
  eindGewoon() {
    const $ = this.s.$;
    $('eKlas').hidden = true; $('bOpnieuw').hidden = false; $('bNaarStart').hidden = false; $('bCode').hidden = false;
  }
}
