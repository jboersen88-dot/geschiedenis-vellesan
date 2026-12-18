// Poederrit · Klassenrit op het digibord: instellen, meedoen (code + QR), live stand en het podium.
// Elke speler heeft een poppetje in de kleuren uit de winkel. Tijdens de rit zie je wie wie pest.
import { maakKamer, kamerInfo, Verbinding, tijdTekst, REDENEN } from './klas.js?v=20261218d';
import { qrSvg } from './qr.js?v=20261218d';

const $ = (id) => document.getElementById(id);
const SLEUTEL = 'gv-poederrit2-bord-v1';            // sessionStorage: { code, sleutel } van de kamer op dit bord
const minderBeweging = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const SETS = window.SNOW_SETS || [];

let kamer = null, verbinding = null, spelers = [], klokKlok = 0, aftelOud = -1, instellen = false;
// getallen van de server altijd als hele getallen tonen (ook als er ooit iets geks binnenkomt)
const heel = (x) => Math.max(0, Math.round(Number(x) || 0));
const heleGetallen = (s) => ({ ...s, naam: String(s.naam || 'Speler'), punten: heel(s.punten), goed: heel(s.goed), gesteld: heel(s.gesteld), ritten: heel(s.ritten), schild: !!s.schild });

// ---------------------------------------------------------------- het poppetje: jas, helm, bril en board in de kleuren uit de winkel
const kleur = (c, d) => (typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c) ? c : d);
function poppetje(u) {
  u = u || {};
  const jas = kleur(u.jas, '#ff6f61'), acc = kleur(u.accent, '#ffd166'), helm = kleur(u.helm, '#f4f6fb'), bril = kleur(u.bril, '#ff8a2a'), board = kleur(u.board, '#0f6b63');
  return '<svg viewBox="0 0 32 32" aria-hidden="true">'
    + '<rect x="3" y="27.2" width="26" height="3.4" rx="1.7" fill="' + board + '"/>'
    + '<path d="M8.4 27.6V20a7.6 7.6 0 0 1 15.2 0v7.6z" fill="' + jas + '" stroke="rgba(15,40,34,.3)" stroke-width=".8"/>'
    + '<rect x="8.4" y="21.2" width="15.2" height="2.6" fill="' + acc + '"/>'
    + '<circle cx="16" cy="10.2" r="6.7" fill="' + helm + '" stroke="rgba(15,40,34,.3)" stroke-width=".8"/>'
    + '<rect x="10.3" y="8.7" width="11.4" height="3.8" rx="1.9" fill="' + bril + '" stroke="rgba(15,40,34,.45)" stroke-width=".7"/>'
    + '</svg>';
}
function zetPoppetje(el, u) {
  const sleutel = JSON.stringify(u || null);
  if (el.dataset.u === sleutel) return;
  el.dataset.u = sleutel; el.innerHTML = poppetje(u);
}

// ---------------------------------------------------------------- wie pest wie (tijdens de rit)
const PEST_TEKST = {
  sneeuwbal: (v, n) => [v, ' gooit een sneeuwbal naar ', n],
  benen: (v, n) => [v, ' geeft ', n, ' zware benen'],
  punten: (v, n) => [v, ' pakt 10.000 punten van ', n, ' af'],
  geblokt: (v, n) => ['Het schild van ', n, ' houdt ', v, ' tegen'],
  schild: (v) => [v, ' staat eerste en pakt een schild'],
};
const gepestOp = new Map();          // naam -> tijd: die rij licht even paars op
function pestBericht(b) {
  const maak = PEST_TEKST[b.soort];
  if (!maak || !kamer || kamer.pesten === false) return;
  const ol = $('pestLijst'), li = document.createElement('li');
  li.className = b.soort === 'schild' || b.soort === 'geblokt' ? 'schild' : 'pest';
  const delen = maak(String(b.van || ''), String(b.naar || ''));
  // namen vet, de rest gewone tekst
  const namen = new Set([String(b.van || ''), String(b.naar || '')]);
  delen.forEach((d) => { if (namen.has(d) && d) { const x = document.createElement('b'); x.textContent = d; li.appendChild(x); } else li.appendChild(document.createTextNode(d)); });
  ol.prepend(li);
  while (ol.children.length > 4) ol.lastElementChild.remove();
  setTimeout(() => li.remove(), 9000);
  if (b.naar && b.soort !== 'geblokt') { gepestOp.set(String(b.naar), Date.now()); tekenSpelers(); setTimeout(tekenSpelers, 6100); }
}

// ---------------------------------------------------------------- schermen
const FASEN = ['fInstel', 'fMeedoen', 'fRit', 'fKlaar'];
function fase(id) {
  FASEN.forEach((f) => { $(f).hidden = f !== id; });
  $('balkCode').hidden = !(kamer && (id === 'fRit' || id === 'fKlaar'));
  const kop = $(id).querySelector('h1, .klok');
  if (kop && id !== 'fRit') { kop.setAttribute('tabindex', '-1'); kop.focus({ preventScroll: true }); }
}
function melding(t) { const m = $('verbinding'); m.textContent = t || ''; m.hidden = !t; }

// ---------------------------------------------------------------- 1. instellen
function vulSets() {
  const fs = $('kSets');
  SETS.forEach((s, i) => {
    const l = document.createElement('label'), inp = document.createElement('input'), sp = document.createElement('span');
    const b = document.createElement('b'), sm = document.createElement('small');
    inp.type = 'radio'; inp.name = 'set'; inp.value = s.id; inp.checked = i === 0;
    b.textContent = s.titel; sm.textContent = s.vak + ' · ' + s.aantal + ' vragen';
    sp.appendChild(b); sp.appendChild(sm); l.appendChild(inp); l.appendChild(sp); fs.appendChild(l);
  });
}
function gekozen() {
  const f = $('instelForm');
  return { set: (f.querySelector('input[name="set"]:checked') || {}).value || (SETS[0] && SETS[0].id) || 'g1',
    rit: 'vrij', duur: Number(f.querySelector('input[name="duur"]:checked').value),   // er is één rit: de vrije rit (met Super G en lawine)
    pesten: (f.querySelector('input[name="pesten"]:checked') || {}).value !== 'uit' };
}
function zetGekozen(k) {
  const f = $('instelForm');
  const kies = (naam, w) => { const i = f.querySelector('input[name="' + naam + '"][value="' + w + '"]'); if (i) i.checked = true; };
  kies('set', k.set); kies('duur', k.duur); kies('pesten', k.pesten === false ? 'uit' : 'aan');
}

$('instelForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const knop = $('bMaak'), m = $('instelMelding');
  m.hidden = true; instellen = false;
  const keuze = gekozen();
  // al een kamer? Dan alleen de instellingen aanpassen.
  if (kamer && verbinding && !verbinding.gestopt) {
    verbinding.stuur({ t: 'instel', ...keuze });
    Object.assign(kamer, keuze); toonMeedoen();
    return;
  }
  knop.disabled = true; knop.textContent = 'Even geduld…';
  try {
    const r = await maakKamer();
    kamer = { code: r.code, sleutel: r.sleutel, ...keuze, status: 'wacht' };
    try { sessionStorage.setItem(SLEUTEL, JSON.stringify({ code: r.code, sleutel: r.sleutel })); } catch (x) { /* */ }
    verbind(keuze);
    toonMeedoen();
  } catch (x) {
    m.textContent = 'De klassenrit-server is nu niet bereikbaar. Controleer de wifi en probeer het zo opnieuw.';
    m.hidden = false;
  } finally { knop.disabled = false; knop.textContent = 'Maak de klassenrit'; }
});

// ---------------------------------------------------------------- verbinding
function verbind(instel) {
  if (verbinding) verbinding.sluit();
  let eerst = true;
  verbinding = new Verbinding(kamer.code, { t: 'bord', sleutel: kamer.sleutel }, {
    status(s) {
      if (s === 'open') { melding(''); if (eerst && instel) verbinding.stuur({ t: 'instel', ...instel }); eerst = false; }
      else if (s === 'weg') melding('Verbinding kwijt. Opnieuw verbinden…');
    },
    stop(reden) {
      melding(REDENEN[reden] || 'De klassenrit is gestopt.');
      try { sessionStorage.removeItem(SLEUTEL); } catch (x) { /* */ }
      kamer = null; verbinding = null; clearInterval(klokKlok);
      fase('fInstel');
    },
    bericht(b) {
      if (b.t === 'welkom' || b.t === 'kamer') kamerBericht(b);
      else if (b.t === 'lijst') { spelers = (b.spelers || []).map(heleGetallen); tekenSpelers(); }
      else if (b.t === 'pest') pestBericht(b);
    },
  });
}

function kamerBericht(b) {
  const oud = kamer ? kamer.status : '';
  kamer = { ...kamer, code: b.code, status: b.status, set: b.set, rit: b.rit, duur: b.duur, start: b.start, eind: b.eind, ronde: b.ronde, pesten: b.pesten !== false };
  zetGekozen(kamer);
  $('pestLijst').hidden = !kamer.pesten;
  $('balkCodeTekst').textContent = kamer.code;
  if (kamer.status === 'wacht') { if (!instellen && (oud !== 'wacht' || $('fMeedoen').hidden)) toonMeedoen(); }
  else if (kamer.status === 'loopt') toonRit();
  else if (kamer.status === 'klaar') toonKlaar();
}

// ---------------------------------------------------------------- 2. meedoen
function spelAdres() {
  const u = new URL('index.html', location.href);
  u.search = '';
  u.searchParams.set('klas', kamer.code);
  const ks = new URLSearchParams(location.search).get('klasserver');
  if (ks) u.searchParams.set('klasserver', ks);
  return u.href;
}
function toonMeedoen() {
  if (!kamer) return;
  fase('fMeedoen');
  const adres = spelAdres();
  try { $('qr').innerHTML = qrSvg(adres); } catch (e) { $('qr').hidden = true; }
  const c = $('codeGroot'); c.textContent = '';
  for (const ch of kamer.code) { const s = document.createElement('span'); s.textContent = ch; c.appendChild(s); }
  c.setAttribute('aria-label', 'Code ' + kamer.code.split('').join(' '));
  $('adres').textContent = adres.replace(/^https?:\/\//, '');
  const set = SETS.find((s) => s.id === kamer.set);
  $('samenvatting').textContent = (set ? set.titel : kamer.set) + ' · ' + Math.round(kamer.duur / 60) + ' minuten' + (kamer.pesten === false ? ' · pesten uit' : ' · pesten aan');
  tekenSpelers();
}
function tekenNamen() {
  const ul = $('namen'), oud = new Map([...ul.children].map((li) => [li.dataset.id, li]));
  const nu = new Set(spelers.map((s) => s.id));
  oud.forEach((li, id) => { if (!nu.has(id)) li.remove(); });
  spelers.forEach((s) => {
    let li = oud.get(s.id);
    if (!li) {
      li = document.createElement('li'); li.dataset.id = s.id;
      const pop = document.createElement('span'), n = document.createElement('span'), x = document.createElement('button');
      pop.className = 'pop';
      x.type = 'button'; x.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
      x.addEventListener('click', () => { if (verbinding) verbinding.stuur({ t: 'weg', id: s.id }); });
      li.appendChild(pop); li.appendChild(n); li.appendChild(x); ul.appendChild(li);
    }
    zetPoppetje(li.children[0], s.u);
    li.children[1].textContent = s.naam;
    li.lastChild.setAttribute('aria-label', 'Haal ' + s.naam + ' uit de klassenrit');
    li.classList.toggle('uit', !s.online);
  });
  const n = spelers.length;
  $('aantal').textContent = n; $('aantalWoord').textContent = n === 1 ? 'speler doet' : 'spelers doen';
  $('leeg').hidden = n > 0;
  $('bStart').disabled = n === 0;
  $('bStart').textContent = 'Start de rit (' + Math.round((kamer ? kamer.duur : 300) / 60) + ' min.)';
}
$('bStart').addEventListener('click', () => { if (verbinding && spelers.length) verbinding.stuur({ t: 'start' }); });
function naarInstellen() { instellen = true; fase('fInstel'); $('bMaak').textContent = 'Klaar, terug naar de code'; }
$('bInstel').addEventListener('click', naarInstellen);

// ---------------------------------------------------------------- 3. de rit
function toonRit() {
  if ($('fRit').hidden) { fase('fRit'); $('stand').textContent = ''; }
  clearInterval(klokKlok);
  klokKlok = setInterval(tikKlok, 200);
  tikKlok();
  tekenSpelers();
}
function tikKlok() {
  if (!kamer || kamer.status !== 'loopt' || !verbinding) return;
  const nu = verbinding.nu();
  const voor = kamer.start - nu;
  const af = $('aftel');
  if (voor > 0) {
    af.hidden = false;
    const tal = Math.ceil(voor / 1000);
    if (tal !== aftelOud) {
      aftelOud = tal;
      const s = $('aftelTal'); s.textContent = tal;
      if (!minderBeweging) { s.classList.remove('tik'); void s.offsetWidth; s.classList.add('tik'); }
    }
    $('klok').textContent = tijdTekst(kamer.eind - kamer.start);
    return;
  }
  af.hidden = true; aftelOud = -1;
  const over = kamer.eind - nu;
  $('klok').textContent = tijdTekst(over);
  $('klok').classList.toggle('bijna', over < 30000);
}
$('bStop').addEventListener('click', () => { if (verbinding) verbinding.stuur({ t: 'stop' }); });

function tekenSpelers() {
  if (!kamer) return;
  if (!$('fMeedoen').hidden) tekenNamen();
  if (!$('fRit').hidden) tekenStand($('stand'), true);
  if (!$('fKlaar').hidden) { tekenStand($('eindStand'), false); tekenPodium(); }
  const goed = spelers.reduce((s, p) => s + p.goed, 0);
  $('samenGoed').textContent = goed;
}

// Live ranglijst. Rijen schuiven naar hun nieuwe plek (FLIP: alleen transform).
function tekenStand(ol, schuif) {
  const oudPos = new Map();
  [...ol.children].forEach((li) => oudPos.set(li.dataset.id, li.getBoundingClientRect().top));
  const oudPt = new Map([...ol.children].map((li) => [li.dataset.id, li.dataset.pt]));
  const bestaand = new Map([...ol.children].map((li) => [li.dataset.id, li]));
  const nu = new Set(spelers.map((s) => s.id));
  bestaand.forEach((li, id) => { if (!nu.has(id)) li.remove(); });
  ol.classList.toggle('twee', spelers.length > 12 && innerWidth >= 1100);
  spelers.forEach((s, i) => {
    let li = bestaand.get(s.id);
    if (!li) {
      li = document.createElement('li'); li.dataset.id = s.id;
      li.innerHTML = '<span class="nr"></span><span class="pop"></span><span class="naam"></span><span class="goed"></span><span class="pt"></span>';
    }
    ol.appendChild(li);           // volgorde = plek
    li.className = i < 3 && s.punten > 0 ? 'p' + (i + 1) : '';
    if (!s.online && kamer && kamer.status === 'loopt') li.classList.add('uit');   // alleen tijdens de rit
    if (schuif && s.schild) li.classList.add('schild');
    if (schuif && Date.now() - (gepestOp.get(s.naam) || 0) < 6000) li.classList.add('gepest');
    li.children[0].textContent = i + 1;
    zetPoppetje(li.children[1], s.u);
    li.children[2].textContent = s.naam;
    if (schuif && s.schild) { const vh = document.createElement('span'); vh.className = 'vh'; vh.textContent = ', heeft een schild'; li.children[2].appendChild(vh); }
    li.children[3].textContent = s.goed + ' goed';
    li.children[4].textContent = s.punten.toLocaleString('nl-NL');
    if (schuif && oudPt.has(s.id) && oudPt.get(s.id) !== String(s.punten) && !minderBeweging) {
      li.classList.remove('flits'); void li.offsetWidth; li.classList.add('flits');
    }
    li.dataset.pt = String(s.punten);
  });
  if (!schuif || minderBeweging) return;
  [...ol.children].forEach((li) => {
    const was = oudPos.get(li.dataset.id);
    if (was === undefined) return;
    const d = was - li.getBoundingClientRect().top;
    if (Math.abs(d) < 1) return;
    li.style.transition = 'none'; li.style.transform = 'translateY(' + d + 'px)';
    requestAnimationFrame(() => { li.style.transition = 'transform .45s cubic-bezier(.2,.8,.25,1)'; li.style.transform = ''; });
  });
}

// ---------------------------------------------------------------- 4. klaar
function toonKlaar() {
  clearInterval(klokKlok);
  $('aftel').hidden = true;
  if ($('fKlaar').hidden) fase('fKlaar');
  tekenSpelers();
}
function tekenPodium() {
  const p = $('podium'), top = spelers.slice(0, 3).filter((s) => s.punten > 0);
  const sleutel = top.map((s) => s.id + ':' + s.punten + ':' + JSON.stringify(s.u || null)).join('|');
  if (p.dataset.sleutel === sleutel) return;
  p.dataset.sleutel = sleutel; p.textContent = '';
  [1, 0, 2].forEach((i) => {
    const s = top[i], d = document.createElement('div');
    d.className = 'trede p' + (i + 1);
    if (!s) { d.style.visibility = 'hidden'; d.innerHTML = '<span class="blok"></span>'; p.appendChild(d); return; }
    const pop = document.createElement('span'), n = document.createElement('span'), pt = document.createElement('span'), b = document.createElement('span');
    pop.className = 'pop'; zetPoppetje(pop, s.u);
    n.className = 'wie-n'; n.textContent = s.naam;
    pt.className = 'wie-p'; pt.textContent = s.punten.toLocaleString('nl-NL') + ' punten · ' + s.goed + ' goed';
    b.className = 'blok'; b.textContent = i + 1;
    d.appendChild(pop); d.appendChild(n); d.appendChild(pt); d.appendChild(b); p.appendChild(d);
  });
  const goed = spelers.reduce((s, x) => s + x.goed, 0), gesteld = spelers.reduce((s, x) => s + x.gesteld, 0);
  const ritten = spelers.reduce((s, x) => s + x.ritten, 0);
  $('totaal').innerHTML = '';
  const t = $('totaal');
  const deel = (tekst, getal) => { const b = document.createElement('b'); b.textContent = getal; t.append(b, ' ' + tekst); };
  deel('vragen goed', goed);
  t.append(gesteld ? ' van de ' + gesteld + ' (' + Math.round((goed / gesteld) * 100) + '%) · ' : ' · ');
  deel(ritten === 1 ? 'rit' : 'ritten', ritten);
  t.append(' samen gereden');
}
$('bNogEens').addEventListener('click', () => { if (verbinding) verbinding.stuur({ t: 'opnieuw' }); });
$('bInstel2').addEventListener('click', () => { naarInstellen(); if (verbinding) verbinding.stuur({ t: 'opnieuw' }); });

// ---------------------------------------------------------------- volledig scherm
$('bScherm').addEventListener('click', () => {
  const d = document;
  if (!d.fullscreenElement && d.documentElement.requestFullscreen) d.documentElement.requestFullscreen().catch(() => { /* */ });
  else if (d.exitFullscreen) d.exitFullscreen().catch(() => { /* */ });
});
document.addEventListener('fullscreenchange', () => {
  const aan = !!document.fullscreenElement;
  $('bScherm').setAttribute('aria-pressed', aan ? 'true' : 'false');
  $('bScherm').lastElementChild.textContent = aan ? 'Klein scherm' : 'Volledig scherm';
});
if (!document.documentElement.requestFullscreen) $('bScherm').hidden = true;

// ---------------------------------------------------------------- begin
vulSets();
(async () => {
  // Was er al een klassenrit op dit bord (pagina herladen)? Dan gaan we daarmee verder.
  let oud = null;
  try { oud = JSON.parse(sessionStorage.getItem(SLEUTEL) || 'null'); } catch (e) { /* */ }
  if (oud && oud.code && oud.sleutel) {
    try {
      const info = await kamerInfo(oud.code);
      if (info) { kamer = { ...info, code: oud.code, sleutel: oud.sleutel }; verbind(null); return; }
    } catch (e) { /* server weg: gewoon opnieuw beginnen */ }
    try { sessionStorage.removeItem(SLEUTEL); } catch (e) { /* */ }
  }
  fase('fInstel');
})();
