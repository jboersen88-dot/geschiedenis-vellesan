// Poederrit · verbinding met de klassenrit-server (voor het bord én voor het spel).
// De server is de Cloudflare Worker "poederrit-klas" (code in snowboard/klas-server/).
// Zonder verbinding werkt het spel gewoon door; alleen de klassenrit kan dan niet.

const STANDAARD = 'https://poederrit-klas.nakijker-worker.workers.dev';
// Testen op je eigen computer: ?klasserver=http://localhost:8787
export const KLAS_SERVER = (() => {
  try {
    const p = new URLSearchParams(location.search).get('klasserver');
    if (p && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(p)) return p;
  } catch (e) { /* */ }
  return STANDAARD;
})();

export const CODE_TEKENS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function codeSchoon(t) {
  return String(t || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 4);
}

async function haal(pad, opties = {}, ms = 8000) {
  const ac = typeof AbortController === 'function' ? new AbortController() : null;
  const klok = ac ? setTimeout(() => ac.abort(), ms) : 0;
  try {
    return await fetch(KLAS_SERVER + pad, { ...opties, signal: ac ? ac.signal : undefined, cache: 'no-store' });
  } finally { clearTimeout(klok); }
}

// Nieuwe klassenrit voor het bord: { code, sleutel }
export async function maakKamer() {
  const r = await haal('/kamer', { method: 'POST' });
  if (!r.ok) throw new Error('server ' + r.status);
  return r.json();
}
// Bestaat deze code? Geeft de kamer terug, of null als hij niet bestaat. Gooit bij geen verbinding.
export async function kamerInfo(code) {
  const r = await haal('/kamer/' + code);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('server ' + r.status);
  return r.json();
}

// Een WebSocket-verbinding die zichzelf herstelt. eerste = { t: 'bord', sleutel } of { t: 'speler', id, naam }.
// Handlers: bericht(b), status('verbinden' | 'open' | 'weg'), stop(reden)
export class Verbinding {
  constructor(code, eerste, handlers = {}) {
    this.code = code; this.eerste = eerste; this.h = handlers;
    this.ws = null; this.gestopt = false; this.pogingen = 0; this.verschil = 0; this.wachtrij = null;
    this.pingKlok = 0; this.herKlok = 0;
    this.verbind();
  }
  verbind() {
    if (this.gestopt) return;
    clearTimeout(this.herKlok);
    let ws;
    try { ws = new WebSocket(KLAS_SERVER.replace(/^http/, 'ws') + '/kamer/' + this.code + '/ws'); } catch (e) { this.later(); return; }
    this.ws = ws;
    this.h.status && this.h.status('verbinden');
    ws.onopen = () => {
      this.pogingen = 0;
      ws.send(JSON.stringify(this.eerste));
      if (this.wachtrij) { ws.send(JSON.stringify(this.wachtrij)); this.wachtrij = null; }
      clearInterval(this.pingKlok);
      this.pingKlok = setInterval(() => { try { ws.send('ping'); } catch (e) { /* */ } }, 25000);
      this.h.status && this.h.status('open');
    };
    ws.onmessage = (e) => {
      if (typeof e.data !== 'string' || e.data === 'pong') return;
      let b;
      try { b = JSON.parse(e.data); } catch (x) { return; }
      if (typeof b.nu === 'number') {
        const v = b.nu - Date.now();
        this.verschil = this.verschilGezet ? this.verschil * 0.7 + v * 0.3 : v;
        this.verschilGezet = true;
      }
      if (b.t === 'fout') { this.gestopt = true; this.h.stop && this.h.stop(b.reden || 'fout'); return; }
      this.h.bericht && this.h.bericht(b);
    };
    ws.onclose = () => {
      clearInterval(this.pingKlok);
      if (this.ws !== ws) return;
      this.ws = null;
      if (!this.gestopt) { this.h.status && this.h.status('weg'); this.later(); }
    };
    ws.onerror = () => { /* onclose volgt */ };
  }
  later() {
    if (this.gestopt) return;
    this.pogingen++;
    const ms = Math.min(10000, 700 * Math.pow(1.8, Math.min(this.pogingen, 8)));
    this.herKlok = setTimeout(() => this.verbind(), ms);
  }
  open() { return !!(this.ws && this.ws.readyState === 1); }
  stuur(b) {
    if (this.open()) { try { this.ws.send(JSON.stringify(b)); return; } catch (e) { /* */ } }
    if (b.t === 'stand') this.wachtrij = b;           // alleen de nieuwste stand bewaren
  }
  nu() { return Date.now() + this.verschil; }           // de tijd van de server
  sluit() {
    this.gestopt = true; clearTimeout(this.herKlok); clearInterval(this.pingKlok);
    if (this.ws) { try { this.ws.close(1000, 'klaar'); } catch (e) { /* */ } }
    this.ws = null;
  }
}

// Wat leerlingen zien als het misgaat
export const REDENEN = {
  'geen-kamer': 'Deze code bestaat niet (meer). Kijk nog eens op het bord.',
  weg: 'De docent heeft je uit de klassenrit gehaald.',
  vol: 'Deze klassenrit is vol.',
  'ander-scherm': 'Je doet nu mee op een ander scherm.',
  sleutel: 'Deze klassenrit hoort bij een ander bord.',
  'kamer-weg': 'Deze klassenrit is afgelopen.',
  id: 'Er ging iets mis. Laad de pagina opnieuw.',
  onbekend: 'Er ging iets mis. Laad de pagina opnieuw.',
};

export function tijdTekst(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
