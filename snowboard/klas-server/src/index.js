// Poederrit · klassenrit-server (Cloudflare Worker met een Durable Object per klassenrit).
//
// De docent maakt op het digibord een klassenrit: een "kamer" met een code van 4 tekens.
// Leerlingen doen mee vanuit Poederrit 3D met die code en een bijnaam. Tijdens de rit sturen ze
// hun stand (punten en goede antwoorden); het bord krijgt de live ranglijst.
//
// Wat hier staat: alleen de bijnaam, punten, aantal (goede) antwoorden en ritten, in de kamer zelf.
// Na 4 uur wordt de kamer helemaal gewist. Geen echte namen, klassen of leerlingnummers.
//
// Adressen:
//   POST /kamer            nieuwe kamer, antwoord { code, sleutel } (de sleutel is alleen voor het bord)
//   GET  /kamer/CODE       bestaat de kamer? { status, set, rit, duur, aantal }
//   GET  /kamer/CODE/ws    WebSocket. Eerste bericht: { t: 'bord', sleutel } of { t: 'speler', id, naam }

import { DurableObject } from 'cloudflare:workers';

const HERKOMST = ['https://jboersen88-dot.github.io', 'https://meneerboersen.nl', 'https://www.meneerboersen.nl'];
const LOKAAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const TEKENS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // geen I, O, 0 en 1: die lijken op elkaar
const BEWAAR_MS = 4 * 3600 * 1000;
const MAX_SPELERS = 45;
const AFTEL_MS = 6000;                                 // tijd tussen "Start" op het bord en het begin van de rit

const willekeurig = (n, tekens = TEKENS) => {
  const b = crypto.getRandomValues(new Uint8Array(n));
  let s = '';
  for (let i = 0; i < n; i++) s += tekens[b[i] % tekens.length];
  return s;
};
const json = (data, status = 200, kop = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...kop },
});

// ---------------------------------------------------------------- bijnamen
// Scheldwoorden op het bord willen we niet: zo'n naam wordt "Speler". De docent kan ook iemand weghalen.
const SCHELD_LANG = ['kanker', 'kenker', 'tering', 'tyfus', 'tiefus', 'klootzak', 'kankerlijer', 'mongool', 'flikker',
  'nikker', 'neger', 'hitler', 'nazi', 'fuck', 'shit', 'bitch', 'hoeren', 'debiel', 'downie', 'mongol', 'pedo', 'porno', 'penis',
  'vagina', 'neuken', 'godver', 'kutje', 'lullig', 'sletje', 'jood', 'terrorist'];
const SCHELD_KORT = ['kut', 'lul', 'pik', 'kkr', 'sex', 'seks', 'hoer', 'homo', 'neuk', 'slet', 'teef', 'kont', 'aars', 'eikel', 'tyf', 'gvd', 'ass', 'dick', 'cock', 'cum'];
function schoon(naam) {
  let n = String(naam || '').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f<>{}\\]/g, '').replace(/\s+/g, ' ').trim();
  n = Array.from(n).slice(0, 16).join('').trim();
  if (!n) return 'Speler';
  const plat = n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't').replace(/\$/g, 's').replace(/@/g, 'a');
  const vast = plat.replace(/[^a-z]/g, '');
  const woorden = plat.split(/[^a-z]+/).filter(Boolean);
  if (SCHELD_LANG.some((w) => vast.includes(w)) || woorden.some((w) => SCHELD_KORT.includes(w))) return 'Speler';
  return n;
}

// ---------------------------------------------------------------- de Worker
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const herkomst = req.headers.get('Origin') || '';
    const mag = HERKOMST.includes(herkomst) || LOKAAL.test(herkomst);
    const cors = mag ? { 'Access-Control-Allow-Origin': herkomst, Vary: 'Origin' } : {};
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    }
    if (url.pathname === '/' || url.pathname === '') return json({ dienst: 'Poederrit klassenrit', ok: true }, 200, cors);
    if (!mag) return json({ fout: 'herkomst' }, 403, cors);

    if (url.pathname === '/kamer' && req.method === 'POST') {
      for (let poging = 0; poging < 10; poging++) {
        const code = willekeurig(4);
        const kamer = env.KLAS.get(env.KLAS.idFromName(code));
        const r = await kamer.maak(code);
        if (r) return json(r, 200, cors);
      }
      return json({ fout: 'geen-code' }, 503, cors);
    }
    const m = url.pathname.match(/^\/kamer\/([A-Z0-9]{4})(\/ws)?\/?$/);
    if (m) {
      const kamer = env.KLAS.get(env.KLAS.idFromName(m[1]));
      if (m[2]) {
        if (req.headers.get('Upgrade') !== 'websocket') return json({ fout: 'websocket' }, 426, cors);
        return kamer.fetch(req);
      }
      const info = await kamer.info();
      return json(info || { fout: 'geen-kamer' }, info ? 200 : 404, cors);
    }
    return json({ fout: 'onbekend' }, 404, cors);
  },
};

// ---------------------------------------------------------------- een klassenrit
export class Klas extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.k = null;
    this.lijstOud = 0; this.lijstKlok = null; this.bewaardOp = 0; this.plekOud = new Map();
    // "ping" van het spel krijgt meteen "pong", zonder dat deze kamer wakker hoeft te worden
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.k = (await ctx.storage.get('k')) || null; });
  }

  // ---- voor de Worker
  async maak(code) {
    if (this.k && Date.now() - this.k.gemaakt < BEWAAR_MS) return null;      // code is nog in gebruik
    this.k = {
      code, sleutel: willekeurig(24, 'abcdefghijkmnpqrstuvwxyz23456789'), gemaakt: Date.now(),
      status: 'wacht', set: 'g1', rit: 'vrij', duur: 300, start: 0, eind: 0, ronde: 0, spelers: {}, weg: [],
    };
    await this.ctx.storage.put('k', this.k);
    await this.ctx.storage.setAlarm(this.k.gemaakt + BEWAAR_MS);
    return { code, sleutel: this.k.sleutel };
  }

  info() {
    const k = this.k;
    if (!k) return null;
    return { code: k.code, status: k.status, set: k.set, rit: k.rit, duur: k.duur, aantal: Object.keys(k.spelers).length };
  }

  async fetch(req) {
    const paar = new WebSocketPair();
    const [klant, server] = Object.values(paar);
    if (!this.k) {
      // geen kamer met deze code: meteen netjes zeggen waarom
      server.accept();
      server.send(JSON.stringify({ t: 'fout', reden: 'geen-kamer' }));
      server.close(4004, 'geen-kamer');
      return new Response(null, { status: 101, webSocket: klant });
    }
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ rol: '' });
    return new Response(null, { status: 101, webSocket: klant });
  }

  // ---- berichten
  async webSocketMessage(ws, tekst) {
    if (!this.k) { this.sluit(ws, 'geen-kamer'); return; }
    if (typeof tekst !== 'string' || tekst.length > 2000) return;
    let b;
    try { b = JSON.parse(tekst); } catch (e) { return; }
    if (!b || typeof b.t !== 'string') return;
    const wie = ws.deserializeAttachment() || {};
    const k = this.k;

    if (!wie.rol) {
      if (b.t === 'bord') {
        if (b.sleutel !== k.sleutel) { this.sluit(ws, 'sleutel'); return; }
        ws.serializeAttachment({ rol: 'bord' });
        this.stuur(ws, { t: 'welkom', rol: 'bord', ...this.kamer() });
        this.stuurLijst(true);
        return;
      }
      if (b.t === 'speler') {
        const id = String(b.id || '');
        if (!/^[a-z0-9]{8,20}$/.test(id)) { this.sluit(ws, 'id'); return; }
        if (k.weg.includes(id)) { this.sluit(ws, 'weg'); return; }
        let s = k.spelers[id];
        if (!s) {
          if (Object.keys(k.spelers).length >= MAX_SPELERS) { this.sluit(ws, 'vol'); return; }
          s = k.spelers[id] = { naam: this.uniek(schoon(b.naam), id), punten: 0, goed: 0, gesteld: 0, ritten: 0, ronde: k.ronde, online: true };
        }
        // dezelfde speler op een tweede scherm: het oude scherm stopt
        for (const ander of this.ctx.getWebSockets()) {
          if (ander === ws) continue;
          const a = ander.deserializeAttachment() || {};
          if (a.rol === 'speler' && a.id === id) this.sluit(ander, 'ander-scherm');
        }
        s.online = true;
        ws.serializeAttachment({ rol: 'speler', id });
        await this.bewaar(true);
        this.stuur(ws, { t: 'welkom', rol: 'speler', id, naam: s.naam, stand: this.standVan(s), ...this.kamer() });
        this.stuurLijst(true);
        return;
      }
      this.sluit(ws, 'onbekend');
      return;
    }

    if (wie.rol === 'bord') {
      if (b.t === 'instel' && k.status !== 'loopt') {
        if (typeof b.set === 'string' && /^[a-z0-9]{1,12}$/.test(b.set)) k.set = b.set;
        if (b.rit === 'vrij' || b.rit === 'lawine') k.rit = b.rit;
        const duur = Math.round(Number(b.duur));
        if (duur >= 60 && duur <= 1200) k.duur = duur;
        await this.bewaar(true);
        this.stuurIedereen({ t: 'kamer', ...this.kamer() });
      } else if (b.t === 'start' && k.status !== 'loopt') {
        const nu = Date.now();
        k.status = 'loopt'; k.ronde++;
        k.start = nu + AFTEL_MS; k.eind = k.start + k.duur * 1000;
        for (const id in k.spelers) Object.assign(k.spelers[id], { punten: 0, goed: 0, gesteld: 0, ritten: 0, ronde: k.ronde });
        this.plekOud.clear();
        await this.bewaar(true);
        await this.ctx.storage.setAlarm(k.eind + 400);
        this.stuurIedereen({ t: 'kamer', ...this.kamer() });
        this.stuurLijst(true);
      } else if (b.t === 'stop' && k.status === 'loopt') {
        await this.klaar();
      } else if (b.t === 'opnieuw' && k.status !== 'loopt') {
        k.status = 'wacht'; k.start = 0; k.eind = 0;
        for (const id in k.spelers) Object.assign(k.spelers[id], { punten: 0, goed: 0, gesteld: 0, ritten: 0 });
        await this.bewaar(true);
        this.stuurIedereen({ t: 'kamer', ...this.kamer() });
        this.stuurLijst(true);
      } else if (b.t === 'weg' && typeof b.id === 'string' && k.spelers[b.id]) {
        delete k.spelers[b.id];
        if (!k.weg.includes(b.id)) k.weg.push(b.id);
        for (const ander of this.ctx.getWebSockets()) {
          const a = ander.deserializeAttachment() || {};
          if (a.rol === 'speler' && a.id === b.id) this.sluit(ander, 'weg');
        }
        await this.bewaar(true);
        this.stuurLijst(true);
      }
      return;
    }

    if (wie.rol === 'speler' && b.t === 'stand') {
      const s = k.spelers[wie.id];
      if (!s || k.status !== 'loopt' || Number(b.ronde) !== k.ronde) return;
      const nu = Date.now();
      if (nu < k.start - 3000 || nu > k.eind + 20000) return;
      // grenzen, zodat een gek getal de ranglijst niet stuk maakt
      const sec = Math.max(0, (Math.min(nu, k.eind) - k.start) / 1000);
      const getal = (v, max) => Math.max(0, Math.min(Math.floor(max), Math.round(Number(v) || 0)));
      s.gesteld = getal(b.gesteld, sec / 1.2 + 6);
      s.goed = Math.min(s.gesteld, getal(b.goed, s.gesteld));
      // ruim boven wat je eerlijk kunt halen (een goed antwoord is 25.000 punten of meer), zodat niemand tegen een plafond loopt
      s.punten = getal(b.punten, sec * 30000 + 500000);
      s.ritten = getal(b.ritten, 200);
      s.online = true;
      await this.bewaar(false);
      this.stuurLijst(false);
    }
  }

  async webSocketClose(ws) { await this.weg(ws); }
  async webSocketError(ws) { await this.weg(ws); }
  async weg(ws) {
    const wie = ws.deserializeAttachment() || {};
    if (!this.k || wie.rol !== 'speler') return;
    const nogEen = this.ctx.getWebSockets().some((a) => a !== ws && (a.deserializeAttachment() || {}).id === wie.id);
    const s = this.k.spelers[wie.id];
    if (s && !nogEen) { s.online = false; this.stuurLijst(true); }
  }

  // De eindtijd van een rit en het wissen van de kamer gaan via het alarm.
  async alarm() {
    if (!this.k) { await this.ctx.storage.deleteAll(); return; }
    const nu = Date.now(), wisOp = this.k.gemaakt + BEWAAR_MS;
    if (nu >= wisOp) {
      for (const ws of this.ctx.getWebSockets()) this.sluit(ws, 'kamer-weg');
      this.k = null;
      await this.ctx.storage.deleteAll();
      return;
    }
    if (this.k.status === 'loopt' && nu >= this.k.eind) await this.klaar();
    await this.ctx.storage.setAlarm(this.k.status === 'loopt' ? Math.min(this.k.eind + 400, wisOp) : wisOp);
  }

  async klaar() {
    const k = this.k;
    k.status = 'klaar'; k.eind = Math.min(k.eind, Date.now());
    await this.bewaar(true);
    this.stuurIedereen({ t: 'kamer', ...this.kamer() });
    this.stuurLijst(true);
    await this.ctx.storage.setAlarm(k.gemaakt + BEWAAR_MS);
  }

  // ---- hulpjes
  kamer() {
    const k = this.k;
    return { code: k.code, status: k.status, set: k.set, rit: k.rit, duur: k.duur, start: k.start, eind: k.eind, ronde: k.ronde, aantal: Object.keys(k.spelers).length, nu: Date.now() };
  }
  standVan(s) { return { punten: s.punten, goed: s.goed, gesteld: s.gesteld, ritten: s.ritten, ronde: s.ronde }; }
  uniek(naam, id) {
    const bezet = new Set(Object.entries(this.k.spelers).filter(([i]) => i !== id).map(([, s]) => s.naam.toLowerCase()));
    if (naam === 'Speler' || bezet.has(naam.toLowerCase())) {
      for (let n = 2; n < 100; n++) { const p = naam + ' ' + n; if (!bezet.has(p.toLowerCase())) return p; }
    }
    return naam;
  }
  async bewaar(meteen) {
    const nu = Date.now();
    if (!meteen && nu - this.bewaardOp < 10000) return;
    this.bewaardOp = nu;
    await this.ctx.storage.put('k', this.k);
  }
  stuur(ws, b) { try { ws.send(JSON.stringify(b)); } catch (e) { /* weg */ } }
  sluit(ws, reden) {
    try { ws.send(JSON.stringify({ t: 'fout', reden })); } catch (e) { /* */ }
    try { ws.close(4000, reden); } catch (e) { /* */ }
  }
  stuurIedereen(b) {
    const s = JSON.stringify(b);
    for (const ws of this.ctx.getWebSockets()) { if ((ws.deserializeAttachment() || {}).rol) try { ws.send(s); } catch (e) { /* */ } }
  }
  // De ranglijst naar het bord (hooguit twee keer per seconde) en ieders plek naar de spelers.
  stuurLijst(meteen) {
    const nu = Date.now();
    if (!meteen && nu - this.lijstOud < 500) {
      if (!this.lijstKlok) this.lijstKlok = setTimeout(() => { this.lijstKlok = null; this.stuurLijst(true); }, 500 - (nu - this.lijstOud));
      return;
    }
    if (this.lijstKlok) { clearTimeout(this.lijstKlok); this.lijstKlok = null; }
    this.lijstOud = nu;
    if (!this.k) return;
    const lijst = Object.entries(this.k.spelers).map(([id, s]) => ({ id, naam: s.naam, punten: s.punten, goed: s.goed, gesteld: s.gesteld, ritten: s.ritten, online: s.online }));
    lijst.sort((a, b) => b.punten - a.punten || b.goed - a.goed || a.naam.localeCompare(b.naam));
    const bordBericht = JSON.stringify({ t: 'lijst', spelers: lijst, status: this.k.status, nu });
    const plek = new Map(lijst.map((s, i) => [s.id, i + 1]));
    for (const ws of this.ctx.getWebSockets()) {
      const wie = ws.deserializeAttachment() || {};
      if (wie.rol === 'bord') { try { ws.send(bordBericht); } catch (e) { /* */ } }
      else if (wie.rol === 'speler' && plek.has(wie.id)) {
        const p = plek.get(wie.id), sleutel = p + '/' + lijst.length;
        if (this.plekOud.get(wie.id) !== sleutel) {
          this.plekOud.set(wie.id, sleutel);
          this.stuur(ws, { t: 'plek', plek: p, van: lijst.length });
        }
      }
    }
  }
}
