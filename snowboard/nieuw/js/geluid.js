// Poederrit 2.0 · geluid. Alles wordt in de browser gemaakt met Web Audio: geen bestanden, geen bestaande nummers.
// Muziek: dezelfde eigen beat als in de eerste Poederrit (a-mineur, 120 tellen per minuut), voller als je harder gaat.
// Geluiden: wind die aanzwelt met je snelheid, sneeuw onder je board, landen, grinden, munten.

const BPM = 120, ZESTIENDE = 60 / BPM / 4;
const AKKOORD = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];   // Am, F, C, G (midi)
const BAS = [45, 41, 36, 43];
const ARP = [0, 1, 2, 1, 2, 0, 1, 2];
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Geluid {
  constructor() {
    this.ctx = null;
    this.effecten = true;      // geluidjes aan/uit
    this.muziekAan = true;     // muziek aan/uit (keuze van de speler)
    this.mz = { aan: false, klok: 0, stap: 0, volgende: 0, intens: 0 };
    this.rit = null;           // doorlopende ritgeluiden
  }

  maak() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { this.ctx = new AC(); } catch (e) { return null; }
    const x = this.ctx;
    // ruis voor wind, sneeuw en drums
    const n = x.sampleRate * 2, buf = x.createBuffer(1, n, x.sampleRate), d = buf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = 0.985 * b + 0.015 * w; d[i] = w * 0.65 + b * 2.2; }
    this.ruis = buf;
    // muziek: volume, filter en een compressor
    this.mzUit = x.createGain(); this.mzUit.gain.value = 0;
    this.mzFilter = x.createBiquadFilter(); this.mzFilter.type = 'lowpass'; this.mzFilter.frequency.value = 18000;
    const comp = x.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
    this.mzUit.connect(this.mzFilter); this.mzFilter.connect(comp); comp.connect(x.destination);
    // effecten
    this.fxUit = x.createGain(); this.fxUit.gain.value = 0.9;
    const comp2 = x.createDynamicsCompressor(); comp2.threshold.value = -10; comp2.ratio.value = 3;
    this.fxUit.connect(comp2); comp2.connect(x.destination);
    return x;
  }

  wakker() {
    const x = this.maak();
    if (x && x.state === 'suspended') { try { x.resume(); } catch (e) { /* */ } }
    return x;
  }

  slaap() { if (this.ctx) { try { this.ctx.suspend(); } catch (e) { /* */ } } }
  verder() { if (this.ctx) { try { this.ctx.resume(); } catch (e) { /* */ } } }

  // ---------------- korte geluidjes
  piep(f, duur, soort = 'sine', vol = 0.08, f2) {
    if (!this.effecten) return;
    const x = this.wakker(); if (!x) return;
    try {
      const o = x.createOscillator(), g = x.createGain(), t = x.currentTime;
      o.type = soort; o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + duur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
      o.connect(g); g.connect(this.fxUit); o.start(t); o.stop(t + duur + 0.02);
    } catch (e) { /* */ }
  }

  ruisStoot(duur, vol, soort, freq, q = 0.8, naar) {
    if (!this.effecten) return;
    const x = this.wakker(); if (!x) return;
    const t = x.currentTime;
    const s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain();
    s.buffer = this.ruis; b.type = soort; b.frequency.setValueAtTime(freq, t); b.Q.value = q;
    if (naar) b.frequency.exponentialRampToValueAtTime(naar, t + duur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    s.connect(b); b.connect(g); g.connect(this.fxUit);
    s.start(t, Math.random() * 1.5); s.stop(t + duur + 0.05);
  }

  // landen: een doffe plof in de sneeuw, harder bij een hoge sprong
  land(kracht) {
    const k = Math.min(1, kracht);
    this.ruisStoot(0.32 + k * 0.25, 0.25 + k * 0.45, 'lowpass', 900 + k * 500, 0.7, 180);
    this.piep(95 + k * 20, 0.22, 'sine', 0.18 * k + 0.05, 45);
  }
  munt(n) { this.piep(880 + (n % 5) * 70, 0.07, 'sine', 0.05, 1320); this.piep(1760 + (n % 5) * 140, 0.05, 'triangle', 0.02); }
  // een gelande trick: hoe hoger de combo, hoe hoger het belletje; vanaf ×3 een akkoordje
  trick(niveau = 1) {
    const k = Math.pow(2, (Math.max(1, Math.min(4, niveau)) - 1) * 4 / 12);
    this.piep(520 * k, 0.12, 'sine', 0.07, 780 * k); this.piep(780 * k, 0.16, 'triangle', 0.03, 1170 * k);
    if (niveau >= 3) this.piep(1040 * k, 0.22, 'sine', 0.035, 1560 * k);
  }
  sprong() { this.ruisStoot(0.18, 0.18, 'bandpass', 900, 0.9, 2400); this.piep(300, 0.1, 'square', 0.025, 520); }
  val() { this.ruisStoot(0.5, 0.5, 'lowpass', 1200, 0.7, 160); this.piep(140, 0.3, 'sawtooth', 0.06, 60); }
  tak() { this.ruisStoot(0.3, 0.3, 'bandpass', 1800, 1.2, 600); this.piep(220, 0.15, 'triangle', 0.05, 110); }
  railOp() { this.piep(700, 0.08, 'square', 0.035); this.ruisStoot(0.12, 0.18, 'highpass', 3000, 0.7); }

  // ---------------- doorlopende ritgeluiden (wind, sneeuw, grinden)
  ritStart() {
    if (!this.effecten) return;
    const x = this.wakker(); if (!x || this.rit) return;
    const bron = (freq, type, q) => {
      const s = x.createBufferSource(); s.buffer = this.ruis; s.loop = true;
      const f = x.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = x.createGain(); g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(this.fxUit);
      s.start(0, Math.random() * 1.5);
      return { s, f, g };
    };
    this.rit = {
      wind: bron(500, 'bandpass', 0.6),
      sneeuw: bron(2600, 'highpass', 0.4),
      kras: bron(1400, 'bandpass', 1.1),
      rail: bron(3600, 'bandpass', 9),
    };
  }

  ritStop() {
    if (!this.rit) return;
    const t = this.ctx.currentTime;
    for (const k of Object.keys(this.rit)) {
      const b = this.rit[k];
      b.g.gain.cancelScheduledValues(t); b.g.gain.setTargetAtTime(0, t, 0.08);
      try { b.s.stop(t + 0.5); } catch (e) { /* */ }
    }
    this.rit = null;
  }

  // v = snelheid (m/s), bocht = 0..1, lucht/rail = waar, poeder = 0..1
  ritZet(v, bocht, lucht, rail, poeder) {
    if (!this.rit || !this.ctx) return;
    const t = this.ctx.currentTime, k = 0.06;
    const snel = Math.min(1, Math.max(0, (v - 4) / 30));
    const r = this.rit;
    r.wind.g.gain.setTargetAtTime(0.03 + snel * snel * (lucht ? 0.5 : 0.32), t, k * 2);
    r.wind.f.frequency.setTargetAtTime(300 + snel * 900 + (lucht ? 300 : 0), t, k * 2);
    const opSneeuw = !lucht && !rail;
    r.sneeuw.g.gain.setTargetAtTime(opSneeuw ? 0.025 + snel * 0.07 + poeder * 0.05 : 0, t, k);
    r.kras.g.gain.setTargetAtTime(opSneeuw ? bocht * (0.08 + snel * 0.22) : 0, t, k);
    r.kras.f.frequency.setTargetAtTime(900 + bocht * 900 + snel * 400, t, k);
    r.rail.g.gain.setTargetAtTime(rail ? 0.12 + snel * 0.1 : 0, t, 0.03);
  }

  // ---------------- de lawine: diep gerommel dat harder wordt als hij dichterbij komt
  lawineStart() {
    if (!this.effecten) return;
    const x = this.wakker(); if (!x || this.law) return;
    const laag = x.createBufferSource(); laag.buffer = this.ruis; laag.loop = true;
    const f = x.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 130; f.Q.value = 0.9;
    const g = x.createGain(); g.gain.value = 0;
    laag.connect(f); f.connect(g); g.connect(this.fxUit); laag.start(0, Math.random() * 1.5);
    // een hogere laag, zodat je het ook op een iPad-luidspreker hoort
    const hoog = x.createBufferSource(); hoog.buffer = this.ruis; hoog.loop = true;
    const f2 = x.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 520; f2.Q.value = 0.55;
    const g2 = x.createGain(); g2.gain.value = 0;
    hoog.connect(f2); f2.connect(g2); g2.connect(this.fxUit); hoog.start(0, Math.random() * 1.5);
    this.law = { laag, f, g, hoog, f2, g2 };
  }
  lawineZet(nabij) {
    if (!this.law || !this.ctx) return;
    const t = this.ctx.currentTime, L = this.law;
    L.g.gain.setTargetAtTime(0.16 + nabij * 0.6, t, 0.2);
    L.f.frequency.setTargetAtTime(100 + nabij * 140, t, 0.25);
    L.g2.gain.setTargetAtTime(0.012 + nabij * nabij * 0.1, t, 0.2);
  }
  lawineStop() {
    if (!this.law || !this.ctx) return;
    const t = this.ctx.currentTime, L = this.law;
    L.g.gain.cancelScheduledValues(t); L.g.gain.setTargetAtTime(0, t, 0.25);
    L.g2.gain.cancelScheduledValues(t); L.g2.gain.setTargetAtTime(0, t, 0.25);
    try { L.laag.stop(t + 1.2); L.hoog.stop(t + 1.2); } catch (e) { /* */ }
    this.law = null;
  }
  kraak() { this.ruisStoot(0.7, 0.6, 'lowpass', 600, 0.8, 80); this.piep(90, 0.45, 'sawtooth', 0.05, 45); }

  // ---------------- muziek
  noot(t, f, duur, soort, vol, filt, glijNaar) {
    const x = this.ctx, o = x.createOscillator(), g = x.createGain();
    o.type = soort; o.frequency.setValueAtTime(f, t); if (glijNaar) o.frequency.exponentialRampToValueAtTime(glijNaar, t + duur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    if (filt) { const b = x.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(filt, t); b.frequency.exponentialRampToValueAtTime(Math.max(120, filt * 0.25), t + duur); o.connect(b); b.connect(g); }
    else o.connect(g);
    g.connect(this.mzUit); o.start(t); o.stop(t + duur + 0.05);
  }
  tik(t, duur, vol, soort, freq) {
    const x = this.ctx, s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain();
    s.buffer = this.ruis; b.type = soort; b.frequency.value = freq; if (soort === 'bandpass') b.Q.value = 0.9;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    s.connect(b); b.connect(g); g.connect(this.mzUit); s.start(t, Math.random() * 0.5); s.stop(t + duur + 0.02);
  }
  mzStap(t, s) {
    const maat = Math.floor(s / 16) % 4, i = s % 16, ak = AKKOORD[maat], vol = this.mz.intens, deel = Math.floor(s / 64) % 4;
    if (i % 4 === 0) this.noot(t, 150, 0.32, 'sine', 0.9, 0, 42);
    if (i === 4 || i === 12) { this.tik(t, 0.16, 0.32, 'bandpass', 1500); this.tik(t + 0.012, 0.12, 0.2, 'bandpass', 2300); }
    if (i % 4 === 2) this.tik(t, 0.06, 0.16, 'highpass', 8000);
    else if (vol > 0.45 && i % 2 === 1) this.tik(t, 0.03, 0.07, 'highpass', 9500);
    if (i % 4 === 2 || (i % 4 === 3 && vol > 0.3)) this.noot(t, hz(BAS[maat]), ZESTIENDE * 1.6, 'sawtooth', 0.22, 700 + vol * 700);
    if (i === 0) this.noot(t, hz(BAS[maat] - 12), ZESTIENDE * 3, 'sine', 0.35);
    if (i === 0 || i === 10) ak.forEach((m, k) => { this.noot(t + k * 0.004, hz(m), ZESTIENDE * (i === 0 ? 7 : 5), 'sawtooth', 0.045, 2200); this.noot(t, hz(m) * 1.004, ZESTIENDE * (i === 0 ? 7 : 5), 'square', 0.02, 1600); });
    if ((deel % 2 === 1 || vol > 0.6) && i % 2 === 0) this.noot(t, hz(ak[ARP[(i / 2) % 8]] + 12), ZESTIENDE * 1.8, 'triangle', 0.1, 5000);
    if (s % 64 >= 60) this.tik(t, 0.08, 0.12 + (s % 64 - 60) * 0.04, 'bandpass', 900 + (s % 64 - 60) * 500);
  }
  mzLoop() {
    if (!this.mz.aan || !this.ctx) return;
    const nu = this.ctx.currentTime;
    if (this.mz.volgende < nu) this.mz.volgende = nu + 0.05;
    while (this.mz.volgende < nu + 0.12) { this.mzStap(this.mz.volgende, this.mz.stap); this.mz.stap++; this.mz.volgende += ZESTIENDE; }
  }
  mzZet(volume, helder) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.mzUit.gain.cancelScheduledValues(t); this.mzUit.gain.setTargetAtTime(volume * 0.42, t, 0.25);
    this.mzFilter.frequency.cancelScheduledValues(t); this.mzFilter.frequency.setTargetAtTime(helder ? 18000 : 650, t, 0.3);
  }
  muziekStart() {
    if (!this.muziekAan) return;
    const x = this.wakker(); if (!x) return;
    if (!this.mz.aan) { this.mz.aan = true; this.mz.stap = 0; this.mz.volgende = x.currentTime + 0.08; clearInterval(this.mz.klok); this.mz.klok = setInterval(() => this.mzLoop(), 25); }
    this.mzZet(1, true);
  }
  muziekStop() { if (!this.mz.aan) return; this.mz.aan = false; clearInterval(this.mz.klok); this.mzZet(0, false); }
  muziekDemp() { if (this.mz.aan) this.mzZet(0.55, false); }
  muziekOpen() { if (this.mz.aan) this.mzZet(1, true); else this.muziekStart(); }
}
