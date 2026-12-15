/* Poederrit: 3D-snowboardgame met herhalingsvragen. Gewone JavaScript, geen bibliotheken.
   De vragen komen uit snowboard/vragen/<set>.js (gebouwd door snowboard/bouw.py). */
(function () {
'use strict';

// ---------------------------------------------------------------- instellingen
var INST = {
  vragenPerHut: 3,          // vragen per berghut
  eersteHut: 15000,         // afstand tot de eerste hut (30 = 1 meter)
  hutAfstand: 30000,        // afstand tussen de hutten (geven energie)
  vraagElke: 60,            // seconden snowboarden tussen twee vragenrondes
  energieVerbruik: 1.25,    // procent per seconde
  energieHutZonderVragen: 50, // als de vragen uit staan: zoveel energie erbij bij elke berghut
  boostVerbruik: 34,        // boost: procent per seconde
  boostLaden: 5,            // boost: procent per seconde vanzelf terug
  boostKracht: 750,         // extra versnelling tijdens boost
  boostSnel: 380,           // zoveel harder mag je dan
  energiePerGoed: 12,       // procent per goed antwoord
  energieBijVal: 9,         // procent per val
  energieBijTak: 5,         // procent als je in de lucht door een boomkruin gaat
  energiePerMunt: 0.4,      // procent per munt
  puntenPerGoed: 300
};
var SLEUTEL = 'gv-snowboard-v1';
var G = 2200, GL = 1350, HALF = 640, STAP = 70, METER = 30;
var TAU = Math.PI * 2;

function $(id) { return document.getElementById(id); }
function klem(v, a, b) { return v < a ? a : v > b ? b : v; }
function mix(a, b, t) { return a + (b - a) * t; }

// ---------------------------------------------------------------- opslag (alleen op dit apparaat)
var data = { geluid: false, muziek: true, vragen: true, opdr: {}, sets: {} };   // vragen: standaard aan; alleen een eigen keuze met de schakelaar (vragenZelf) telt
try { var ruw = localStorage.getItem(SLEUTEL); if (ruw) { var d0 = JSON.parse(ruw); if (d0 && typeof d0 === 'object') { data.geluid = !!d0.geluid; if (typeof d0.muziek === 'boolean') data.muziek = d0.muziek; if (d0.vragenZelf && typeof d0.vragen === 'boolean') { data.vragen = d0.vragen; data.vragenZelf = true; } data.opdr = d0.opdr || {}; data.sets = d0.sets || {}; } } } catch (e) {}
// ?vragen=0 in het adres: deze keer zonder vragen (alleen snowboarden). Wordt niet bewaard.
var vragenUitAdres = /[?&]vragen=0(&|$)/.test(location.search), vragenEigen = data.vragen;
if (vragenUitAdres) data.vragen = false;
function bewaar() { try { var kopie = JSON.parse(JSON.stringify(data)); if (vragenUitAdres && !kopie.vragenZelfNu) kopie.vragen = vragenEigen; delete kopie.vragenZelfNu; localStorage.setItem(SLEUTEL, JSON.stringify(kopie)); } catch (e) {} }
function setData(id) { if (!data.sets[id]) data.sets[id] = { best: 0, ritten: 0, gezien: {}, fout: {} }; return data.sets[id]; }

// ---------------------------------------------------------------- opdrachten
var OPDRACHTEN = [
  { id: 'draai', n: 1, t: 'Draai een 180 of meer in de lucht', ok: function (s) { return s.spin >= 1; } },
  { id: 'munt15', n: 1, t: 'Pak 15 munten in één rit', ok: function (s) { return s.munten >= 15; } },
  { id: 'goed3', n: 1, t: 'Geef 3 goede antwoorden in één rit', ok: function (s) { return s.goed >= 3; } },
  { id: 'grab', n: 2, t: 'Houd een grab een halve seconde vast', ok: function (s) { return s.grab >= 0.5; } },
  { id: 'flip', n: 2, t: 'Maak een backflip', ok: function (s) { return s.flip >= 1; } },
  { id: 'combo3', n: 2, t: 'Haal combo ×3', ok: function (s) { return s.combo >= 3; } },
  { id: 'rail', n: 3, t: 'Glij over een rail', ok: function (s) { return s.rail >= 0.4; } },
  { id: 'rots3', n: 3, t: 'Spring over 3 rotsen in één rit', ok: function (s) { return s.rots >= 3; } },
  { id: 'goed6', n: 3, t: 'Geef 6 goede antwoorden in één rit', ok: function (s) { return s.goed >= 6; } },
  { id: 's360', n: 4, t: 'Draai een 360', ok: function (s) { return s.spin >= 2; } },
  { id: 'flipgrab', n: 4, t: 'Doe een flip met een grab in één sprong', ok: function (s) { return s.flipGrab; } },
  { id: 'munt60', n: 4, t: 'Pak 60 munten in één rit', ok: function (s) { return s.munten >= 60; } },
  { id: 'combo5', n: 5, t: 'Haal combo ×5', ok: function (s) { return s.combo >= 5; } },
  { id: 'raket', n: 5, t: 'Doe de Raket: Indy en Method tegelijk', ok: function (s) { return s.raket >= 0.3; } },
  { id: 'sprong2500', n: 5, t: 'Scoor 2500 punten met één sprong', ok: function (s) { return s.sprong >= 2500; } },
  { id: 's720', n: 6, t: 'Draai een 720', ok: function (s) { return s.spin >= 4; } },
  { id: 'foutloos', n: 6, t: 'Twee berghutten achter elkaar zonder fout', ok: function (s) { return s.foutloos >= 2; } },
  { id: 'afstand', n: 6, t: 'Rijd 3000 meter in één rit', ok: function (s) { return s.meter >= 3000; } },
  { id: 'boardslide', n: 7, t: 'Doe een boardslide op een rail of box', ok: function (s) { return s.boardslide >= 0.4; } },
  { id: 'switch', n: 7, t: 'Land een 180 en rijd switch verder', ok: function (s) { return s.switchLand >= 1; } },
  { id: 'butter', n: 7, t: 'Butter een seconde lang (Flip op de grond)', ok: function (s) { return s.butter >= 1; } },
  { id: 'huisje', n: 7, t: 'Vind een verborgen huisje naast de piste', ok: function (s) { return s.geheim >= 1; } },
  { id: 'hoog', n: 8, t: 'Grind een hoge rail een seconde lang', ok: function (s) { return s.railHoog >= 1; } },
  { id: 'cork', n: 8, t: 'Doe een cork (Flip en draaien tegelijk)', ok: function (s) { return s.cork >= 1; } },
  { id: 'lift', n: 8, t: 'Grind over de kabel van de skilift', ok: function (s) { return s.lift >= 0.5; } }
];
function niveauNu() { for (var n = 1; n <= 8; n++) { if (OPDRACHTEN.some(function (o) { return o.n === n && !data.opdr[o.id]; })) return n; } return 8; }
function opdrachtenNu() { var n = niveauNu(); return OPDRACHTEN.filter(function (o) { return o.n === n; }); }
function aantalOpdrKlaar() { return OPDRACHTEN.filter(function (o) { return data.opdr[o.id]; }).length; }

// ---------------------------------------------------------------- geluid
var actx = null;
function piep(f, duur, soort, vol, f2) {
  if (!data.geluid) return;
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = soort || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + duur);
    g.gain.setValueAtTime(vol || 0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + duur + 0.02);
  } catch (e) {}
}

// ---------------------------------------------------------------- muziek
// Eigen muziek, elke keer in de browser gemaakt met Web Audio: geen bestanden, geen bestaande nummers.
// Rustige elektronische beat in a-mineur (Am, F, C, G), 120 tellen per minuut. Wordt voller als je harder gaat.
var MZ = { aan: false, ctx: null, uit: null, filter: null, ruis: null, klok: 0, stap: 0, volgende: 0, intens: 0 };
var BPM = 120, ZESTIENDE = 60 / BPM / 4;
var AKKOORD = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];   // Am, F, C, G (midi)
var BAS = [45, 41, 36, 43];
var ARP = [0, 1, 2, 1, 2, 0, 1, 2];
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function mzCtx() {
  if (MZ.ctx) return MZ.ctx;
  var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  try { MZ.ctx = actx || new AC(); actx = MZ.ctx; } catch (e) { return null; }
  var x = MZ.ctx;
  MZ.uit = x.createGain(); MZ.uit.gain.value = 0;
  MZ.filter = x.createBiquadFilter(); MZ.filter.type = 'lowpass'; MZ.filter.frequency.value = 18000;
  var comp = x.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
  MZ.uit.connect(MZ.filter); MZ.filter.connect(comp); comp.connect(x.destination);
  var n = x.sampleRate, buf = x.createBuffer(1, n, n), d = buf.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  MZ.ruis = buf;
  return x;
}
function noot(t, f, duur, soort, vol, filt, glijNaar) {
  var x = MZ.ctx, o = x.createOscillator(), g = x.createGain();
  o.type = soort; o.frequency.setValueAtTime(f, t); if (glijNaar) o.frequency.exponentialRampToValueAtTime(glijNaar, t + duur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
  if (filt) { var b = x.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(filt, t); b.frequency.exponentialRampToValueAtTime(Math.max(120, filt * 0.25), t + duur); o.connect(b); b.connect(g); }
  else o.connect(g);
  g.connect(MZ.uit); o.start(t); o.stop(t + duur + 0.05);
}
function tik(t, duur, vol, soort, freq) {
  var x = MZ.ctx, s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain();
  s.buffer = MZ.ruis; b.type = soort; b.frequency.value = freq; if (soort === 'bandpass') b.Q.value = 0.9;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
  s.connect(b); b.connect(g); g.connect(MZ.uit); s.start(t, Math.random() * 0.5); s.stop(t + duur + 0.02);
}
function mzStap(t, s) {
  var maat = Math.floor(s / 16) % 4, i = s % 16, ak = AKKOORD[maat], vol = MZ.intens, deel = Math.floor(s / 64) % 4;
  // kick op elke tel, clap op 2 en 4
  if (i % 4 === 0) noot(t, 150, 0.32, 'sine', 0.9, 0, 42);
  if (i === 4 || i === 12) { tik(t, 0.16, 0.32, 'bandpass', 1500); tik(t + 0.012, 0.12, 0.2, 'bandpass', 2300); }
  // hi-hats: halve tellen, bij vaart ook zestienden
  if (i % 4 === 2) tik(t, 0.06, 0.16, 'highpass', 8000);
  else if (vol > 0.45 && i % 2 === 1) tik(t, 0.03, 0.07, 'highpass', 9500);
  // bas: pompend op de achtste noten tussen de kicks
  if (i % 4 === 2 || (i % 4 === 3 && vol > 0.3)) noot(t, hz(BAS[maat]), ZESTIENDE * 1.6, 'sawtooth', 0.22, 700 + vol * 700);
  if (i === 0) noot(t, hz(BAS[maat] - 12), ZESTIENDE * 3, 'sine', 0.35);
  // akkoord: zachte stoot op tel 1 en de "en" van 3
  if (i === 0 || i === 10) ak.forEach(function (m, k) { noot(t + k * 0.004, hz(m), ZESTIENDE * (i === 0 ? 7 : 5), 'sawtooth', 0.045, 2200); noot(t, hz(m) * 1.004, ZESTIENDE * (i === 0 ? 7 : 5), 'square', 0.02, 1600); });
  // arpeggio: hoog en helder, alleen in het tweede en vierde deel of bij vaart
  if ((deel % 2 === 1 || vol > 0.6) && i % 2 === 0) noot(t, hz(ak[ARP[(i / 2) % 8]] + 12), ZESTIENDE * 1.8, 'triangle', 0.1, 5000);
  // overgang na elke vier maten: korte roffel
  if (s % 64 >= 60) tik(t, 0.08, 0.12 + (s % 64 - 60) * 0.04, 'bandpass', 900 + (s % 64 - 60) * 500);
}
function mzLoop() {
  if (!MZ.aan || !MZ.ctx) return;
  var nu = MZ.ctx.currentTime;
  if (MZ.volgende < nu) MZ.volgende = nu + 0.05;
  while (MZ.volgende < nu + 0.12) { mzStap(MZ.volgende, MZ.stap); MZ.stap++; MZ.volgende += ZESTIENDE; }
}
function mzZet(volume, helder) {        // volume 0..1, helder: 1 = open, 0 = gedempt (berghut, pauze)
  if (!MZ.ctx) return;
  var t = MZ.ctx.currentTime;
  MZ.uit.gain.cancelScheduledValues(t); MZ.uit.gain.setTargetAtTime(volume * 0.5, t, 0.25);
  MZ.filter.frequency.cancelScheduledValues(t); MZ.filter.frequency.setTargetAtTime(helder ? 18000 : 650, t, 0.3);
}
function muziekStart() {
  if (!data.muziek) return;
  var x = mzCtx(); if (!x) return;
  try { if (x.state === 'suspended') x.resume(); } catch (e) {}
  if (!MZ.aan) { MZ.aan = true; MZ.stap = 0; MZ.volgende = x.currentTime + 0.08; clearInterval(MZ.klok); MZ.klok = setInterval(mzLoop, 25); }
  mzZet(1, true);
}
function muziekStop() { if (!MZ.aan) return; MZ.aan = false; clearInterval(MZ.klok); mzZet(0, false); }
function muziekDemp() { if (MZ.aan) mzZet(0.55, false); }
function muziekOpen() { if (MZ.aan) mzZet(1, true); else muziekStart(); }

// ---------------------------------------------------------------- wereld
var zaad = 1;
function rnd() { zaad |= 0; zaad = zaad + 0x6D2B79F5 | 0; var t = Math.imul(zaad ^ zaad >>> 15, 1 | zaad); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

var W = { bulten: [], schansen: [], munten: [], rotsen: [], bomen: [], rails: [], hutten: [], liften: [], zij: [], huisjes: [], herten: [], genZ: 0, hutZ: 0, liftZ: -1e9, zijZ: {}, eerste: true };
function wereldNieuw() {
  zaad = (Date.now() & 0xffff) + 7;
  W.bulten = []; W.schansen = []; W.munten = []; W.rotsen = []; W.bomen = []; W.rails = []; W.hutten = []; W.liften = []; W.liftZ = 3000 - 8000; W.zij = []; W.huisjes = []; W.herten = []; W.zijZ = { '-1': 3500, '1': 6500 };
  W.genZ = 900; W.hutZ = INST.eersteHut; W.eerste = true;
}
function cx(z) { var r = klem((z - 1500) / 3000, 0, 1); return r * (420 * Math.sin(z / 2900) + 160 * Math.sin(z / 1150 + 1.3)); }
function stapjes(z) {                // om de 4000: eerst vlakker, dan een steil stuk naar beneden
  var blok = Math.floor(z / 4000), u = klem(((z - blok * 4000) - 2700) / 900, 0, 1);
  return -170 * (blok + u * u * (3 - 2 * u));
}
function hoogte(z) {
  var r = klem(z / 2500, 0, 1);
  var h = r * (-0.11 * z + stapjes(z) + 70 * Math.sin(z / 1700) + 38 * Math.sin(z / 760 + 1)) + 10 * Math.sin(z / 640) + 5 * Math.sin(z / 233), b = W.bulten;
  for (var i = 0; i < b.length; i++) { var t = (z - b[i].z) / b[i].len; if (t > 0 && t < 1) { var s = Math.sin(Math.PI * t); h += b[i].amp * s * s; } }
  return h;
}
function grond(x, z) {
  var h = hoogte(z) + lat(x - cx(z), z), s = W.schansen;
  for (var i = 0; i < s.length; i++) { var t = (z - s[i].z) / s[i].len; if (t > 0 && t <= 1 && Math.abs(x - s[i].x) < s[i].half) h += s[i].h * t * t; }
  return h;
}
function munt(x, z, y) { W.munten.push({ x: x, z: z, y: y, weg: false }); }
function maakSchans(z, off, groot) {
  var s = { x: cx(z) + off, z: z, len: groot ? 200 : 150, h: groot ? 70 : 44, half: groot ? 190 : 150 };
  W.schansen.push(s);
  var lip = z + s.len;
  for (var i = 1; i <= (groot ? 7 : 5); i++) munt(s.x, lip + i * 105, s.h + 25 + (groot ? 78 : 62) * i - 11 * i * i + (groot ? 0 : 0));
  return s.len + (groot ? 1000 : 750);
}
function zijpistes(tot) {
  [-1, 1].forEach(function (kant) {
    while (W.zijZ[kant] < tot) {
      var z0 = W.zijZ[kant], z1 = z0 + 3200 + rnd() * 3200, z, i, x;
      W.zij.push({ kant: kant, z0: z0, z1: z1 });
      for (z = z0 + 500; z < z1 - 500; z += 850 + rnd() * 500) {
        x = cx(z) + kant * ZIJ + (rnd() - 0.5) * 360; var k = rnd();
        if (k < 0.35) { var s = { x: x, z: z, len: 170, h: 50 + rnd() * 30, half: 120 }; W.schansen.push(s); for (i = 1; i <= 6; i++) munt(s.x, z + s.len + i * 110, s.h + 30 + 70 * i - 10 * i * i); z += 500; }
        else if (k < 0.6) { var sb = { x: x, z: z, len: 120, h: 12, half: 95 }; W.schansen.push(sb); W.rails.push({ x: x, z0: z + 190, z1: z + 190 + 600, y: 24, soort: rnd() < 0.5 ? 'box' : 'laag' }); for (i = z + 250; i < z + 790; i += 120) munt(x, i, 56); z += 700; }
        else if (k < 0.8) { var a = 150 + rnd() * 150; for (i = 0; i < 10; i++) munt(cx(z + i * 90) + kant * ZIJ + a * Math.sin(i * 0.6), z + i * 90, 20); z += 600; }
        else W.herten.push({ z: z + 300, kant: kant, x: cx(z + 300) + kant * (ZIJ + ZIJHALF + 500), dir: -kant, actief: false, t: 0, klaar: false, basis: kant * ZIJ });
      }
      W.huisjes.push({ x: cx(z1 - 250) + kant * (ZIJ + ZIJHALF + 260), z: z1 - 250, gevonden: false });
      W.zijZ[kant] = z1 + 1400 + rnd() * 2600;
      // tussen twee zijpistes: soms een verborgen schans in het poeder
      if (rnd() < 0.7) { var gz = z1 + 500 + rnd() * 500, gx = cx(gz) + kant * (ZIJ + (rnd() - 0.5) * 300), gs = { x: gx, z: gz, len: 200, h: 80, half: 120, geheim: true }; W.schansen.push(gs); for (i = 1; i <= 7; i++) munt(gx, gz + 200 + i * 115, 80 + 30 + 80 * i - 10 * i * i); }
    }
  });
}
function genereer(tot) {
  zijpistes(tot);
  while (W.genZ < tot) {
    var z = W.genZ, i, n, off;
    if (z + 1700 > W.hutZ) {                       // berghut: vrije baan ervoor en erna
      W.hutten.push({ z: W.hutZ + 400, klaar: false });
      W.genZ = W.hutZ + 1100; W.hutZ += INST.hutAfstand; continue;
    }
    if (W.eerste) {                                 // rustig begin: munten, dan een schans
      for (i = 0; i < 10; i++) munt(cx(z + i * 95) + 200 * Math.sin(i * 0.55), z + i * 95, 20);
      W.genZ = z + 1500; W.genZ += maakSchans(W.genZ, 0, false); W.eerste = false; continue;
    }
    var k = rnd(), ver = klem(z / 90000, 0, 1);
    if (z - W.liftZ > 8000 && z > 5000) {    // skilift (ongeveer elke 270 meter): grote schans, dan een kabel hoog boven de piste
      W.liftZ = z;
      off = (rnd() < 0.5 ? -1 : 1) * 160;
      var sl = { x: cx(z) + off, z: z, len: 230, h: 95, half: 150 }; W.schansen.push(sl);
      var l0 = z + 230 + 380, l1 = l0 + 2000 + rnd() * 600;
      W.rails.push({ x: sl.x, z0: l0, z1: l1, y: 255, dy: -20, soort: 'lift' });
      W.liften.push({ x: sl.x, z0: l0 - 500, z1: l1 + 300, y: 255 });
      for (i = l0 + 80; i < l1; i += 130) munt(sl.x, i, 255 - 20 * (i - l0) / (l1 - l0) + 32);
      W.genZ = l1 + 1700;                             // ruime, vrije landing na de kabel
    } else if (k < 0.16) {                                 // slinger van munten
      var a = 240 + rnd() * 240, f = rnd() * 6;
      for (i = 0; i < 12; i++) munt(cx(z + i * 90) + a * Math.sin(i * 0.5 + f), z + i * 90, 20);
      W.genZ = z + 1300;
    } else if (k < 0.36) {
      W.genZ = z + maakSchans(z, (rnd() - 0.5) * 760, false) + 250;
    } else if (k < 0.5) {
      W.genZ = z + maakSchans(z, (rnd() - 0.5) * 600, true) + 250;
    } else if (k < 0.66) {                          // schans met een box, een lage rail of een hoge rail
      off = (rnd() - 0.5) * 700;
      var soort = rnd(), s, r0, r1, ry, dyr;
      if (soort < 0.3) { s = { x: cx(z) + off, z: z, len: 120, h: 12, half: 95 }; r0 = z + 190; r1 = r0 + 650 + rnd() * 250; W.rails.push({ x: s.x, z0: r0, z1: r1, y: 24, soort: 'box' }); ry = 24; dyr = 0; }
      else if (soort < 0.6) { s = { x: cx(z) + off, z: z, len: 140, h: 18, half: 90 }; r0 = z + 230; r1 = r0 + 1000 + rnd() * 300; W.rails.push({ x: s.x, z0: r0, z1: r1, y: 30, soort: 'laag' }); ry = 30; dyr = 0; }
      else { s = { x: cx(z) + off * 0.6, z: z, len: 190, h: 58, half: 120 }; r0 = z + 190 + 300; r1 = r0 + 1000 + rnd() * 350; dyr = -45; ry = 110; W.rails.push({ x: s.x, z0: r0, z1: r1, y: ry, dy: dyr, soort: 'hoog' }); }
      W.schansen.push(s);
      for (i = r0 + 60; i < r1; i += 120) munt(s.x, i, ry + dyr * (i - r0) / (r1 - r0) + 30);
      W.genZ = r1 + 550;
    } else if (k < 0.78) {                          // rotsen: spring eroverheen of stuur eromheen
      n = 3;
      var plekken = [-400, 0, 400]; if (rnd() < 0.5) plekken.reverse();
      for (i = 0; i < n; i++) { var rz = z + 400 + i * 30; W.rotsen.push({ x: cx(rz) + plekken[i] + (rnd() - 0.5) * 60, z: rz, klaar: false }); }
      for (i = -1; i <= 1; i++) munt(cx(z + 400) + plekken[0], z + 400 + i * 80, 78 - Math.abs(i) * 22);
      W.genZ = z + 1100;
    } else if (k < 0.82) {                          // een hert steekt de piste over
      var hk = rnd() < 0.5 ? -1 : 1;
      W.herten.push({ z: z + 600, kant: hk, x: cx(z + 600) + hk * (HALF + 650), dir: -hk, actief: false, t: 0, klaar: false, basis: 0 });
      for (i = 0; i < 8; i++) munt(cx(z + 200 + i * 90), z + 200 + i * 90, 20);
      W.genZ = z + 1300;
    } else if (k < 0.9) {                           // slalom tussen bomen
      n = 3 + Math.round(ver * 2);
      for (i = 0; i < n; i++) {
        var bz = z + 300 + i * 420, kant = i % 2 ? 1 : -1;
        W.bomen.push({ x: cx(bz) + kant * 240, z: bz }); if (rnd() < 0.6) W.bomen.push({ x: cx(bz) - kant * 470, z: bz + 120 });
        munt(cx(bz) - kant * 200, bz, 20); munt(cx(bz + 210), bz + 210, 20);
      }
      W.genZ = z + 500 + n * 420;
    } else {                                        // bulten
      for (i = 0; i < 3; i++) { W.bulten.push({ z: z + i * 420, len: 330, amp: 34 + rnd() * 14 }); munt(cx(z + i * 420 + 165), z + i * 420 + 165, 70); }
      W.genZ = z + 1500;
    }
    W.genZ += 250 + rnd() * 350 * (1 - ver * 0.5);
  }
}
function ruimOp(z) {
  ['bulten', 'schansen', 'munten', 'rotsen', 'bomen', 'hutten'].forEach(function (n) {
    W[n] = W[n].filter(function (o) { return o.z + (o.len || 0) > z - 300; });
  });
  W.rails = W.rails.filter(function (o) { return o.z1 > z - 300; });
  W.liften = W.liften.filter(function (o) { return o.z1 > z - 600; });
  W.zij = W.zij.filter(function (o) { return o.z1 > z - 900; });
  W.huisjes = W.huisjes.filter(function (o) { return o.z > z - 600; });
  W.herten = W.herten.filter(function (o) { return o.z > z - 900; });
}

// ---------------------------------------------------------------- spelstatus
var staat = 'stof';            // stof, start, spel, vraag, pauze, eind
var SET = null, HOOFDSTUK = '';
var R = {}, P = {}, ST = {}, spel = {};
var toets = { vl: false, vr: false, l: false, r: false, spring: false, flip: false, indy: false, method: false, boost: false };
var springBuffer = 0;
var cam = { x: 0, y: 310, z: -540 };
var deeltjes = [], schud = 0;
var minderBeweging = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var donker = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
if (window.matchMedia) { try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) { donker = e.matches; }); } catch (e) {} }

function sprongLeeg() { P = { yaw: 0, pitch: 0, indy: 0, method: 0, raket: 0, rots: 0, lucht: 0, cork: 0, r5050: 0, rbs: 0, rnose: 0, rtail: 0, wissel: 0, railHoog: 0, railBox: 0, lift: 0, butter: 0, tweak: 0, hert: 0 }; }
function ritNieuw() {
  wereldNieuw();
  R = { x: 0, y: 0, z: 0, vx: 0, vy: 0, v: 700, vyG: 0, grond: true, yaw: 0, pitch: 0, yawV: 0, pitchV: 0, lean: 0, hurk: 0, rail: null, val: 0, veilig: 0, grabNu: '',
        hoek: 0, hoekV: 0, switch: false, railStijl: '', butter: 0, spoor: [], camHoek: 0 };
  ST = { spin: 0, munten: 0, goed: 0, grab: 0, flip: 0, combo: 1, rail: 0, rots: 0, flipGrab: false, raket: 0, sprong: 0, foutloos: 0, meter: 0,
         boardslide: 0, switchLand: 0, butter: 0, cork: 0, railHoog: 0, press: 0, lift: 0, geheim: 0 };
  spel = { boost: 100, score: 0, combo: 1, comboKlok: 0, energie: 100, vraagKlok: 0, vragen: 0, goed: 0, fouten: [], gehad: {}, wachtHut: null, tips: {}, tijd: 0, nieuwKlaar: [], foutloosRij: 0, etappe: 1 };
  sprongLeeg(); deeltjes = []; springBuffer = 0;
  cam.x = 0; cam.z = -540; cam.y = 310;
  genereer(6000);
}

// ---------------------------------------------------------------- beweging
// R.hoek is de rijrichting (0 = recht de berg af). Sturen draait die richting: zo carve je echte bochten.
// R.yaw is de draai van een trick bovenop die richting, R.switch betekent achterstevoren rijden.
var MAXHOEK = 1.3;
function vmax() { return 1150 + klem(R.z / 150000, 0, 1) * 520 + (R.boostAan ? INST.boostSnel : 0); }
function railY(o, z) { return hoogte(z) + o.y + (o.dy || 0) * klem((z - o.z0) / (o.z1 - o.z0), 0, 1); }

function stuif(n, kracht, kant, achter) {
  if (minderBeweging) n = Math.ceil(n / 4);
  var sh = Math.sin(R.hoek), ch = Math.cos(R.hoek), bx = R.x - sh * (achter || 0), bz = R.z - ch * (achter || 0);
  for (var i = 0; i < n; i++) deeltjes.push({ x: bx + (Math.random() - 0.5) * 30, y: R.y + 4, z: bz - 10 + Math.random() * 40,
    vx: (kant || 0) * (140 + Math.random() * 260) * ch + (Math.random() - 0.5) * 160 + R.v * sh * 0.5, vy: kracht * (0.4 + Math.random() * 0.8), vz: R.v * ch * 0.55 - (kant || 0) * 120 * sh, t: 0, leef: 0.35 + Math.random() * 0.4, r: 5 + Math.random() * 9 });
}

function vallen(tekst) {
  if (R.val > 0) return;
  R.val = 1.15; R.veilig = 2.4; R.v = Math.max(420, R.v * 0.45); R.rail = null; R.hoekV = 0; R.butter = 0;
  spel.energie -= INST.energieBijVal; spel.combo = 1; spel.comboKlok = 0;
  sprongLeeg(); schud = minderBeweging ? 0 : 0.35; stuif(22, 260, 0);
  toonTrick(tekst || 'Gevallen!', 'combo weg', true); piep(140, 0.3, 'sawtooth', 0.07, 60);
}

// door een boomkruin springen: je valt niet, maar het kost energie en wat snelheid
function takRaak(bx, bz) {
  if (R.takKlok > 0) return;
  R.takKlok = 0.7; spel.energie -= INST.energieBijTak; R.v *= 0.82; R.vy = Math.min(R.vy, 0);
  P.tak = (P.tak || 0) + 1; schud = minderBeweging ? 0 : 0.18;
  for (var i = 0; i < 16; i++) deeltjes.push({ x: bx + (Math.random() - 0.5) * 60, y: R.y + 10 + Math.random() * 40, z: bz + (Math.random() - 0.5) * 40,
    vx: (Math.random() - 0.5) * 220, vy: 60 + Math.random() * 160, vz: R.v * 0.3, t: 0, leef: 0.5 + Math.random() * 0.4, r: 6 + Math.random() * 10 });
  toonTrick('Tak geraakt!', '− energie', true); piep(220, 0.15, 'triangle', 0.06, 110);
}

function opstijgen(vy) { R.autoYaw = 0; R.autoPitch = 0; R.autoGrab = 0; R.grond = false; R.rail = null; R.railStijl = ''; R.vy = vy; R.yawV = 0; R.pitchV = 0; R.butter = 0; }

var SPINNAAM = { 1: '180', 2: '360', 3: '540', 4: '720', 5: '900', 6: '1080', 7: '1260', 8: '1440' };
function railNamen(namen, plus) {
  var p = 0, d = [['r5050', '50-50', 280], ['rbs', 'Boardslide', 380], ['rnose', 'Nose press', 460], ['rtail', 'Tail press', 460]];
  d.forEach(function (x) { if (P[x[0]] >= 0.2) { namen.push(x[1]); p += x[2] * P[x[0]] + 80; } });
  if (P.wissel > 0) { namen.push(P.wissel > 1 ? 'Wissel ×' + P.wissel : 'Wissel'); p += 150 * P.wissel; }
  if (P.lift >= 0.2) { namen.unshift('Liftkabel'); p = p * 2 + 400; } else if (P.railHoog >= 0.2) p *= 1.5;
  plus(p);
}

function landen() {
  // een geveegde trick die bijna af is, maak je bij de landing af: zo land je hem altijd
  // en is hij nog niet half, dan zet je je board gewoon recht neer (de trick telt dan niet mee)
  var dYaw, dPitch;
  if (R.autoYaw) { dYaw = Math.abs(R.autoYaw) < 2.4 ? R.autoYaw : Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += dYaw; P.yaw += dYaw; }
  if (R.autoPitch) { dPitch = R.autoPitch < 2.4 ? R.autoPitch : Math.round(R.pitch / TAU) * TAU - R.pitch; R.pitch += dPitch; P.pitch += dPitch; }
  R.autoYaw = 0; R.autoPitch = 0;
  var yawFout = Math.abs(R.yaw - Math.round(R.yaw / Math.PI) * Math.PI);
  var pitchFout = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
  var n180 = Math.round(Math.abs(P.yaw) / Math.PI), flips = Math.round(Math.abs(P.pitch) / TAU);
  R.railWeg = null; R.grond = true; R.vy = 0; R.vyG = 0; R.hurk = 1; R.grabNu = ''; R.autoYaw = 0; R.autoPitch = 0; R.autoGrab = 0;
  if (yawFout > 0.95 || pitchFout > 1.05) { R.yaw = 0; R.pitch = 0; vallen('Scheef geland!'); return; }
  var halve = Math.round(R.yaw / Math.PI);
  if (halve % 2) R.switch = !R.switch;               // een oneven aantal halve draaien: je rijdt nu andersom
  R.yaw = 0; R.pitch = 0; R.yawV = 0; R.pitchV = 0;
  var namen = [], punten = 0, cork = P.cork > 0.4 && flips > 0 && n180 >= 2;
  function plus(p) { punten += p; }
  if (P.wasSwitch && (n180 > 0 || flips > 0)) namen.push('Switch');
  if (cork) { namen.push((flips > 1 ? 'Dubbele cork ' : 'Cork ') + (SPINNAAM[n180] || n180 * 180)); punten += 650 * flips + 220 * n180 + 300; }
  else {
    if (flips > 0) { namen.push(flips === 1 ? 'Backflip' : flips === 2 ? 'Dubbele backflip' : flips + '× backflip'); punten += 500 * flips * (flips > 1 ? 1.2 : 1); }
    if (n180 > 0) { namen.push(SPINNAAM[n180] || String(n180 * 180)); punten += 200 * n180 + (n180 > 2 ? 120 * (n180 - 2) : 0); }
  }
  var tw = P.tweak >= 0.7 ? 'Getweakte ' : '';
  if (P.raket >= 0.25) { namen.push(tw + 'Raket'); punten += 250 + 420 * P.raket; }
  else if (P.indy >= 0.25) { namen.push(tw + 'Indy'); punten += 150 + 400 * P.indy; }
  if (P.method >= 0.25 && P.raket < 0.25) { namen.push(tw + 'Method'); punten += 150 + 400 * P.method; }
  if (tw) punten += 250;
  railNamen(namen, plus);
  if (P.butter >= 0.4) { namen.unshift('Butter'); punten += 220 * P.butter; }
  if (P.rots > 0) { namen.push(P.rots > 1 ? 'Rotssprong ×' + P.rots : 'Rotssprong'); punten += 100 * P.rots; }
  if (P.hert > 0) { namen.push('Over een hert!'); punten += 400 * P.hert; }
  var grabMax = Math.max(P.indy, P.method, P.raket);
  if (P.lucht > 0.25) { stuif(12, 200, 0); piep(180, 0.12, 'triangle', 0.05, 90); }
  if (halve % 2 && namen.length) tip('switch', R.switch ? 'Je rijdt nu switch: andersom. Tricks tellen dan extra!' : 'Weer gewoon vooruit.');
  if (namen.length) {
    if (P.lucht > 0.5) punten += 80 * P.lucht;
    if (P.wasSwitch && (n180 > 0 || flips > 0)) punten *= 1.25;
    var wiebel = yawFout > 0.55 || pitchFout > 0.6, strak = yawFout < 0.2 && pitchFout < 0.25;
    if (wiebel) punten *= 0.5; else if (strak) punten *= 1.2;
    var totaal = Math.round(punten * spel.combo / 10) * 10;
    spel.score += totaal;
    toonTrick(namen.join(' + '), '+' + totaal + (spel.combo > 1 ? ' · combo ×' + spel.combo : '') + (wiebel ? ' · wiebelig' : strak ? ' · strak geland' : ''));
    ST.spin = Math.max(ST.spin, n180); ST.flip += flips; ST.grab = Math.max(ST.grab, grabMax);
    ST.rail = Math.max(ST.rail, P.r5050 + P.rbs + P.rnose + P.rtail); ST.boardslide = Math.max(ST.boardslide, P.rbs);
    ST.press = Math.max(ST.press, P.rnose + P.rtail); ST.railHoog = Math.max(ST.railHoog, P.railHoog); ST.lift = Math.max(ST.lift, P.lift); ST.butter = Math.max(ST.butter, P.butter);
    if (cork) ST.cork++;
    if (halve % 2 && !wiebel) ST.switchLand++;
    ST.raket = Math.max(ST.raket, P.raket); ST.sprong = Math.max(ST.sprong, totaal);
    if (flips > 0 && grabMax >= 0.25) ST.flipGrab = true;
    if (!wiebel) { spel.combo = Math.min(8, spel.combo + 1); R.v += 60; spel.boost = Math.min(100, spel.boost + 15); }
    ST.combo = Math.max(ST.combo, spel.combo); spel.comboKlok = 5.5;
    piep(520, 0.12, 'sine', 0.07, 780);
  }
  ST.rots += P.rots;
  sprongLeeg();
}

function stap(dt) {
  spel.tijd += dt;
  if (springBuffer > 0) springBuffer -= dt;
  if (R.veilig > 0) R.veilig -= dt;
  var draaiK = (toets.r ? 1 : 0) - (toets.l ? 1 : 0);                 // knoppen en toetsen: sturen, in de lucht ook draaien
  var stuur = klem(draaiK + (toets.vr ? 1 : 0) - (toets.vl ? 1 : 0), -1, 1), z0 = R.z, i, o;   // vinger op het scherm: alleen sturen
  var sh = Math.sin(R.hoek), ch = Math.cos(R.hoek);

  if (R.val > 0) {                                   // aan het vallen: doorglijden
    R.val -= dt; R.pitch += 9 * dt; R.z += R.v * ch * dt; R.x += R.v * sh * dt; R.y = grond(R.x, R.z); R.grond = true;
    R.hoek += (0 - R.hoek) * Math.min(1, dt * 2);
    if (R.val <= 0) { R.pitch = 0; R.yaw = 0; R.vyG = 0; R.switch = false; }
  } else if (R.rail) {                               // op de rail
    var rl = R.rail, wasStijl = R.railStijl;
    R.hoek += (0 - R.hoek) * Math.min(1, dt * 12); R.hoekV = 0;
    R.z += R.v * dt; R.x += (rl.x - R.x) * Math.min(1, dt * 14); R.y = railY(rl, R.z); R.vx = 0;
    R.v += 120 * dt * ((rl.dy || 0) < 0 ? 1 : 0.3);
    if (toets.indy && !toets.method) R.railStijl = 'nose';
    else if (toets.method && !toets.indy) R.railStijl = 'tail';
    else if (stuur && !R.railStuur) R.railStijl = (R.railStijl === 'bs') ? '5050' : 'bs';
    else if (R.railStijl === 'nose' || R.railStijl === 'tail') R.railStijl = R.railBasis || '5050';
    if (R.railStijl === '5050' || R.railStijl === 'bs') R.railBasis = R.railStijl;
    R.railStuur = !!stuur;
    if (wasStijl && wasStijl !== R.railStijl && (R.railStijl === '5050' || R.railStijl === 'bs') && (wasStijl === '5050' || wasStijl === 'bs')) { P.wissel++; piep(820, 0.06, 'square', 0.04); }
    P[{ '5050': 'r5050', bs: 'rbs', nose: 'rnose', tail: 'rtail' }[R.railStijl]] += dt;
    if (rl.soort === 'hoog') P.railHoog += dt; if (rl.soort === 'box') P.railBox += dt; if (rl.soort === 'lift') { P.lift += dt; if (!spel.tips.lift) tip('lift', aanraak ? 'Je grindt over de liftkabel!' : 'Je grindt over de liftkabel! Spring eraf voor een megasprong.'); }
    var doelYaw = R.railStijl === 'bs' ? Math.PI / 2 : 0, doelPitch = R.railStijl === 'nose' ? -0.32 : R.railStijl === 'tail' ? 0.32 : 0;
    R.yaw += (doelYaw - R.yaw) * Math.min(1, dt * 14); R.pitch += (doelPitch - R.pitch) * Math.min(1, dt * 12);
    R.lean = Math.sin(spel.tijd * 9) * 0.06; R.hurk += (0.45 - R.hurk) * Math.min(1, dt * 8);
    if (rl.soort !== 'box' && Math.random() < 0.6) deeltjes.push({ x: R.x, y: R.y, z: R.z, vx: (Math.random() - 0.5) * 260, vy: 120 + Math.random() * 180, vz: R.v * 0.6, t: 0, leef: 0.25, r: 3, vonk: true });
    if (!spel.tips.rail && !aanraak) tip('rail', 'Op de rail: Links/Rechts wisselt, Z en X zijn nose en tail press.');
    if (springBuffer > 0) { springBuffer = 0; R.railWeg = rl; var hold = R.yaw; R.yaw = Math.round(R.yaw / Math.PI) * Math.PI; P.yaw += R.yaw - hold; opstijgen(rl.soort === 'lift' ? 760 : 620); piep(300, 0.1, 'square', 0.04, 520); }
    else if (R.z > rl.z1) { var hold2 = R.yaw; R.yaw = Math.round(R.yaw / Math.PI) * Math.PI; P.yaw += R.yaw - hold2; opstijgen(120); }
  } else if (R.grond) {
    // carven: sturen draait je rijrichting. Hoe scherper de bocht, hoe meer je board op de kant staat.
    var doel = stuur * 3.1, terug = stuur ? 0 : -R.hoek * 1.6;
    R.hoekV += ((stuur ? doel : terug) - R.hoekV) * Math.min(1, dt * (stuur ? 7 : 4));
    R.hoek = klem(R.hoek + R.hoekV * dt, -MAXHOEK, MAXHOEK);
    if (Math.abs(R.hoek) >= MAXHOEK && R.hoekV * R.hoek > 0) R.hoekV *= 0.5;
    sh = Math.sin(R.hoek); ch = Math.cos(R.hoek);
    var bocht = klem(R.hoekV * R.v / 2600 + Math.sin(R.hoek) * 0.45, -0.95, 0.95);
    R.lean += (bocht - R.lean) * Math.min(1, dt * 9);
    // snelheid: bergaf sneller, dwars remt (hoe dwarser, hoe harder)
    var helling = (hoogte(R.z + 40) - hoogte(R.z - 40)) / 80;
    R.v += (170 - klem(helling, -0.9, 0.6) * 1500) * dt * ch - R.v * (0.55 * sh * sh + 0.08 * Math.abs(R.hoekV)) * dt;
    var vm = vmax(); if (R.v > vm) R.v -= (R.v - vm) * 2 * dt;
    if (R.v < 380) R.v = 380;
    var rel = R.x - cx(R.z), soort = welkePiste(rel, R.z);
    if (soort === 0) {                               // poedersneeuw: iets langzamer, veel stuif
      if (R.v > vm * 0.88) R.v -= (R.v - vm * 0.88) * 1.5 * dt;
      if (Math.random() < 0.5) stuif(1, 120, 0, 20);
      if (!spel.tips.poeder) tip('poeder', 'Poedersneeuw! Ga op zoek naar zijpistes, schansen en huisjes.');
    } else if (soort === 3) {                        // de bergwand: hier kun je niet verder
      R.v = Math.max(480, R.v - R.v * 1.4 * dt);
      var kant = rel > 0 ? 1 : -1;
      if (sh * kant > 0) R.hoek -= kant * Math.min(Math.abs(R.hoek), 2.2 * dt);
      if (Math.abs(rel) > RAND + 160) { R.x = cx(R.z) + kant * (RAND + 160); if (sh * kant > 0) { R.hoek *= 0.4; R.hoekV = 0; } }
    }
    if (soort === 2 && !spel.tips.zij) tip('zij', 'Je hebt een zijpiste ontdekt!');
    // opstuivende sneeuw aan de buitenkant van de bocht
    var spray = Math.abs(R.hoekV) * R.v / 1000;
    if (spray > 0.9 && Math.random() < spray * 0.5) stuif(1 + (spray > 3 ? 2 : 0), 150 + spray * 50, R.hoekV > 0 ? -1 : 1, 30);
    // butter: Flip ingedrukt op de grond = op je tail balanceren
    if (toets.flip && !toets.spring) { R.butter += dt; P.butter += dt; if (spel.combo > 1) spel.comboKlok = Math.max(spel.comboKlok, 1.5); if (!spel.tips.butter) tip('butter', 'Butter! Op je tail balanceren houdt je combo vast.'); }
    else if (R.butter > 0) { if (P.butter >= 0.4) landen(); R.butter = 0; }
    R.pitch += ((R.butter > 0 ? 0.34 : 0) - R.pitch) * Math.min(1, dt * 12);
    var hurkDoel = toets.spring ? 0.65 : Math.min(0.75, Math.abs(R.lean) * 0.9);
    R.hurk += (hurkDoel - R.hurk) * Math.min(1, dt * 8);
    R.vx = R.v * sh;
    var nz = R.z + R.v * ch * dt, nx = R.x + R.vx * dt, g1 = grond(nx, nz);
    var yb = R.y + (R.vyG - G * dt) * dt;
    if (g1 < yb - 0.6) { R.x = nx; R.z = nz; R.y = yb; P.wasSwitch = R.switch; opstijgen(R.vyG - G * dt); }
    else { R.vyG = (g1 - R.y) / dt; R.x = nx; R.z = nz; R.y = g1; }
    if (R.grond && springBuffer > 0) { springBuffer = 0; P.wasSwitch = R.switch; opstijgen(Math.max(R.vyG, 0) * 0.9 + 660); stuif(6, 160, 0); piep(300, 0.1, 'square', 0.04, 520); }
    if (spel.combo > 1 && R.butter <= 0) { spel.comboKlok -= dt; if (spel.comboKlok <= 0) spel.combo = 1; }
    // sporen in de sneeuw
    var sp = R.spoor, l = sp[sp.length - 1];
    if (!l || (R.z - l.z) * (R.z - l.z) + (R.x - l.x) * (R.x - l.x) > 900) { sp.push({ x: R.x, y: R.y, z: R.z, e: R.lean }); if (sp.length > 220) sp.shift(); }
    else { l.x = R.x; l.z = R.z; l.y = R.y; }
  } else {                                           // in de lucht
    P.lucht += dt;
    var yVoor = R.y;
    if (R.spoor.length && !R.spoor[R.spoor.length - 1].breuk) R.spoor.push({ breuk: true, z: R.z, x: R.x });
    R.vy -= GL * (toets.spring && R.vy > 0 ? 0.6 : 1) * dt;
    R.y += R.vy * dt; R.z += R.v * ch * dt; R.x += R.v * sh * dt;
    if (stuur) R.hoek = klem(R.hoek + stuur * 1.6 * dt, -MAXHOEK, MAXHOEK);   // in de lucht bijsturen
    else R.hoek += (0 - R.hoek) * Math.min(1, dt * 0.6);
    R.lean += (0 - R.lean) * Math.min(1, dt * 6); R.hurk += (0.25 - R.hurk) * Math.min(1, dt * 6);
    // veeg-tricks draaien vanzelf af, net op tijd voor de landing
    var tLand = tijdTotLanden();
    var corkNu = (toets.flip || R.autoPitch) && (draaiK !== 0 || R.autoYaw);
    if (R.autoYaw) { var ry = Math.min(24, Math.max(10.5, Math.abs(R.autoYaw) / Math.max(0.15, tLand - 0.08))), dyA = Math.sign(R.autoYaw) * Math.min(Math.abs(R.autoYaw), ry * dt); R.yaw += dyA; P.yaw += dyA; R.autoYaw -= dyA; if (Math.abs(R.autoYaw) < 1e-4) R.autoYaw = 0; R.yawV = 0; }
    else R.yawV += (draaiK * 10.5 - R.yawV) * Math.min(1, dt * 12);
    if (R.autoPitch) { var rp = Math.min(22, Math.max(8.6, R.autoPitch / Math.max(0.15, tLand - 0.08))), dpA = Math.min(R.autoPitch, rp * dt); R.pitch += dpA; P.pitch += dpA; R.autoPitch -= dpA; if (R.autoPitch < 1e-4) R.autoPitch = 0; R.pitchV = 0; }
    else R.pitchV += ((toets.flip ? (corkNu ? 5.25 : 8.6) : 0) - R.pitchV) * Math.min(1, dt * 12);
    if (corkNu) P.cork += dt;
    R.yaw += R.yawV * dt; P.yaw += R.yawV * dt; R.pitch += R.pitchV * dt; P.pitch += R.pitchV * dt;
    if (R.autoGrab > 0) R.autoGrab -= dt;
    if (!draaiK && !R.autoYaw) { var dy = Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += klem(dy, -5 * dt, 5 * dt); P.yaw += klem(dy, -5 * dt, 5 * dt); }
    if (!toets.flip && !R.autoPitch) { var dp = Math.round(R.pitch / TAU) * TAU - R.pitch; if (Math.abs(dp) < 1.3) { R.pitch += klem(dp, -5 * dt, 5 * dt); P.pitch += klem(dp, -5 * dt, 5 * dt); } }
    R.grabNu = '';
    if (P.lucht > 0.1) {
      if ((toets.indy && toets.method) || (R.autoGrab > 0 && R.autoGrabSoort === 'raket')) { P.raket += dt; R.grabNu = 'raket'; P.tweak += dt; }
      else if (toets.indy || (R.autoGrab > 0 && R.autoGrabSoort === 'indy')) { P.indy += dt; R.grabNu = 'indy'; P.tweak += dt; }
      else if (toets.method || (R.autoGrab > 0 && R.autoGrabSoort === 'method')) { P.method += dt; R.grabNu = 'method'; P.tweak += dt; }
    }
    if (P.lucht > 0.35 && !spel.tips.lucht) tip('lucht', aanraak ? 'Veeg in de lucht! Kijk naar de pijlen voor de tricks.' : 'In de lucht: Links of Rechts is draaien. Laat op tijd los!');
    if (P.cork > 0.15 && !spel.tips.cork) tip('cork', 'Cork: flip en draai tegelijk!');
    {                                                // op een rail, box of de liftkabel landen?
      for (i = 0; i < W.rails.length; i++) {
        o = W.rails[i];
        var lift = o.soort === 'lift', breed = lift ? 125 : o.soort === 'box' ? 70 : 55;
        if (o !== R.railWeg && R.z > o.z0 && R.z < o.z1 - 40 && Math.abs(R.x - o.x) < breed) {   // waar je net vanaf sprong, vangt je niet weer
          var ry = railY(o, R.z);
          // de liftkabel trekt je aan: kom je er vlak onder of erop, dan grind je meteen
          var raak = R.vy < 0 ? (yVoor >= ry - 2 && R.y <= ry + (lift ? 40 : 0)) || (lift && R.y > ry - 110 && R.y <= ry) : lift && R.y > ry - 70 && R.y <= ry + 10 && P.lucht > 0.25;
          if (raak) {
            var pf = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
            if (pf > 1.05 && !lift && !R.autoPitch) break;
            R.autoYaw = 0; R.autoPitch = 0; P.pitch = Math.round(P.pitch / TAU) * TAU; R.pitch = Math.round(R.pitch / TAU) * TAU;
            var ym = ((R.yaw % Math.PI) + Math.PI) % Math.PI, dwars = Math.abs(ym - Math.PI / 2) < 0.7;
            if (Math.round(R.yaw / Math.PI) % 2 && !dwars) R.switch = !R.switch;
            P.yaw += (dwars ? Math.PI / 2 : Math.round(R.yaw / Math.PI) * Math.PI) - R.yaw; P.yaw = Math.round(P.yaw / (Math.PI / 2)) * Math.PI / 2;
            R.yaw = dwars ? Math.PI / 2 : 0; R.railStijl = dwars || stuur ? 'bs' : '5050'; R.railBasis = R.railStijl; R.railStuur = !!stuur;
            R.rail = o; R.grond = false; R.y = ry; R.vy = 0; R.pitch = 0; R.pitchV = 0; R.yawV = 0; R.grabNu = ''; R.hoek = 0;
            piep(700, 0.08, 'square', 0.04); break;
          }
        }
      }
    }
    if (!R.rail && R.y <= grond(R.x, R.z)) { R.y = grond(R.x, R.z); landen(); }
  }

  // munten
  for (i = 0; i < W.munten.length; i++) {
    o = W.munten[i];
    if (!o.weg && Math.abs(o.z - R.z) < 60 && Math.abs(o.x - R.x) < 52) {
      var my = landschap(o.x, o.z) + o.y;
      if (Math.abs(my - (R.y + 35)) < 70) {
        o.weg = true; ST.munten++; spel.boost = Math.min(100, spel.boost + 6); spel.score += 25 * spel.combo; spel.energie = Math.min(100, spel.energie + INST.energiePerMunt);
        piep(880 + (ST.munten % 5) * 60, 0.07, 'sine', 0.05, 1320);
      }
    }
  }
  // rotsen en bomen: alleen bij het passeren
  for (i = 0; i < W.rotsen.length; i++) {
    o = W.rotsen[i];
    if (!o.klaar && z0 < o.z && R.z >= o.z) {
      o.klaar = true;
      if (Math.abs(R.x - o.x) < 42) {
        if (R.y - grond(R.x, R.z) < 26 && !R.rail) { if (R.veilig <= 0 && R.val <= 0) vallen('Rots geraakt!'); }
        else if (!R.grond) P.rots++;
      }
    }
  }
  for (i = 0; i < W.bomen.length; i++) {
    o = W.bomen[i];
    if (!o.klaar && z0 < o.z && R.z >= o.z) { o.klaar = true; var hb = R.y - grond(R.x, R.z); if (Math.abs(R.x - o.x) < 34 && R.veilig <= 0 && R.val <= 0) { if (hb < 110) vallen('Boom geraakt!'); else if (hb < 200) takRaak(o.x, o.z); } }
  }
  // het bos
  if (R.val <= 0 && R.veilig <= 0 && !R.rail) {
    var ri = Math.floor(R.z / STAP), laag = R.y - grond(R.x, R.z) < 120;
    var hoog = R.y - grond(R.x, R.z);
    for (var rr = ri - 1; rr <= ri + 1; rr++) bosRij(rr, function (bx, bz, bh) {
      if (Math.abs(bx - R.x) >= 30 || Math.abs(bz - R.z) >= 24) return;
      if (laag) vallen('Boom geraakt!');
      else if (!R.grond && hoog < bh * 0.95) takRaak(bx, bz);       // in de lucht door een boomkruin: kost energie
    });
  }
  if (R.takKlok > 0) R.takKlok -= dt;
  // herten
  for (i = 0; i < W.herten.length; i++) {
    o = W.herten[i];
    if (!o.actief && R.z > o.z - 1500) { o.actief = true; if (!spel.tips.hert) tip('hert', 'Pas op, een hert!'); }
    if (o.actief && Math.abs(o.x - (cx(o.z) + o.basis)) < 1600) { o.x += o.dir * 560 * dt; o.t += dt; }
    if (o.actief && !o.klaar && Math.abs(o.z - R.z) < 45 && Math.abs(o.x - R.x) < 55) {
      if (R.y - grond(R.x, R.z) < 70 && !R.rail) { o.klaar = true; if (R.veilig <= 0 && R.val <= 0) vallen('Botsing met een hert!'); }
      else if (!R.grond) { o.klaar = true; P.hert = (P.hert || 0) + 1; }
    }
  }
  // huisjes ontdekken
  for (i = 0; i < W.huisjes.length; i++) {
    o = W.huisjes[i];
    if (!o.gevonden && Math.abs(o.z - R.z) < 700 && Math.abs(o.x - R.x) < 650) { o.gevonden = true; ST.geheim = (ST.geheim || 0) + 1; spel.score += 500 * spel.combo; toonTrick('Verborgen huisje!', '+' + 500 * spel.combo); piep(660, 0.25, 'sine', 0.07, 1320); }
    if (Math.abs(o.z - R.z) < 105 && Math.abs(o.x - R.x) < 140 && R.y - grond(R.x, R.z) < 150 && R.val <= 0 && R.veilig <= 0) vallen('Tegen het huisje!');
  }
  for (i = 0; i < W.schansen.length; i++) { o = W.schansen[i]; if (o.geheim && !o.gezien && Math.abs(o.z - R.z) < 500 && Math.abs(o.x - R.x) < 500) { o.gezien = true; tip('', 'Een verborgen schans! Pak hem!'); } }
  // schans in zicht: tip bij de eerste
  if (!spel.tips.schans && W.schansen.length && W.schansen[0].z - R.z < 900 && W.schansen[0].z > R.z) tip('schans', 'Daar is een schans. Stuur erheen en tik op Spring!');

  // berghut
  for (i = 0; i < W.hutten.length; i++) { o = W.hutten[i]; if (!o.klaar && R.z >= o.z - 420) { o.klaar = true; spel.wachtHut = o; } }
  if (spel.wachtHut) { spel.wachtHut = null; spel.energie = Math.min(100, spel.energie + INST.energieHutZonderVragen); toonTrick('Berghut', '+ energie'); }
  // elke minuut snowboarden: een vragenronde in de berghut
  if (data.vragen) {
    spel.vraagKlok += dt;
    if (spel.vraagKlok >= INST.vraagElke && R.grond && !R.rail && R.val <= 0) { spel.vraagKlok = 0; vragenStart(); return; }
  }

  // boost
  R.boostAan = toets.boost && spel.boost > 0 && R.val <= 0 && !R.rail;
  if (R.boostAan) {
    spel.boost = Math.max(0, spel.boost - INST.boostVerbruik * dt);
    if (R.grond) { R.v += INST.boostKracht * dt; if (Math.random() < dt * 30) stuif(1, 90, 0, 30); }
  } else spel.boost = Math.min(100, spel.boost + INST.boostLaden * dt);
  // energie
  spel.energie -= INST.energieVerbruik * dt;
  ST.meter = R.z / METER; MZ.intens = klem((R.v - 650) / 800, 0, 1);
  if (spel.energie <= 0 && R.grond && R.val <= 0) { spel.energie = 0; einde('Je energie is op'); return; }

  // deeltjes
  for (i = deeltjes.length - 1; i >= 0; i--) { var p = deeltjes[i]; p.t += dt; if (p.t > p.leef) { deeltjes.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vy -= 700 * dt; }
  if (schud > 0) schud -= dt;

  controleerOpdrachten();
  genereer(R.z + 6000);
  if ((spel.tijd * 2 | 0) !== ((spel.tijd - dt) * 2 | 0)) ruimOp(R.z);
}

function controleerOpdrachten() {
  var lijst = opdrachtenNu();
  for (var i = 0; i < lijst.length; i++) {
    var o = lijst[i];
    if (!data.opdr[o.id] && o.ok(ST)) {
      data.opdr[o.id] = 1; spel.nieuwKlaar.push(o.id); spel.score += 500; bewaar();
      tip('', 'Opdracht gehaald: ' + o.t + ' (+500)'); piep(660, 0.2, 'sine', 0.07, 990);
    }
  }
}

// ---------------------------------------------------------------- tekenen
var cv = $('spel'), lucht = $('lucht'), BR = 0, HG = 0, DPR = 1, F = 400, HY = 200;

// ---------------------------------------------------------------- echte 3D (WebGL, zonder bibliotheek)
// Alles wordt elk beeld als driehoeken met een eigen normaal opgebouwd: zo krijgt de berg harde vlakken met licht en schaduw.
var gl = null, prog = null, glBuf = null, uni = {};
var VA = new Float32Array(10 * 260000), vn = 0, TA = new Float32Array(10 * 9000), tn = 0;
var OM = 0, mx = 0, my = 0, mz = 0, DOOR = false;      // OM 0: normaal wijst omhoog, 1: weg van het midden (mx,my,mz), 2: geen licht
var VP = new Float32Array(16);
function glStart() {
  try { gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }); } catch (e) { gl = null; }
  if (!gl) return false;
  function sh(soort, bron) { var s = gl.createShader(soort); gl.shaderSource(s, bron); gl.compileShader(s); return s; }
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER,
    'attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;uniform mat4 uVP;uniform vec3 uCam;uniform vec3 uL;uniform vec3 uAmb;uniform vec3 uZon;uniform float uK;uniform vec2 uMist;varying vec4 vC;varying float vF;' +
    'void main(){vec3 p=aP;float dz=max(0.0,p.z-uCam.z);p.y-=uK*dz*dz;float n2=dot(aN,aN);vec3 l=n2<0.01?vec3(1.0):uAmb+uZon*max(dot(aN,uL),0.0);vC=vec4(aC.rgb*l,aC.a);vF=clamp((dz-uMist.x)/(uMist.y-uMist.x),0.0,1.0);gl_Position=uVP*vec4(p,1.0);}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
    'precision mediump float;uniform vec3 uMistK;varying vec4 vC;varying float vF;void main(){gl_FragColor=vec4(mix(vC.rgb,uMistK,vF),vC.a*(1.0-vF*vF*vF));}'));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return false; }
  gl.useProgram(prog);
  ['uVP', 'uCam', 'uL', 'uAmb', 'uZon', 'uK', 'uMist', 'uMistK'].forEach(function (n) { uni[n] = gl.getUniformLocation(prog, n); });
  glBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, glBuf);
  var aP = gl.getAttribLocation(prog, 'aP'), aN = gl.getAttribLocation(prog, 'aN'), aC = gl.getAttribLocation(prog, 'aC');
  gl.enableVertexAttribArray(aP); gl.enableVertexAttribArray(aN); gl.enableVertexAttribArray(aC);
  gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(aC, 4, gl.FLOAT, false, 40, 24);
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  return true;
}
function tri(ax, ay, az, bx, by, bz, qx, qy, qz, k, alfa) {
  var A = DOOR ? TA : VA, n = DOOR ? tn : vn;
  if ((n + 3) * 10 > A.length) return;
  var nx = 0, ny = 0, nz = 0;
  if (OM !== 2) {
    var ux = bx - ax, uy = by - ay, uz = bz - az, wx = qx - ax, wy = qy - ay, wz = qz - az;
    nx = uy * wz - uz * wy; ny = uz * wx - ux * wz; nz = ux * wy - uy * wx;
    var l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
    var om = OM === 0 ? ny < 0 : (nx * ((ax + bx + qx) / 3 - mx) + ny * ((ay + by + qy) / 3 - my) + nz * ((az + bz + qz) / 3 - mz)) < 0;
    if (om) { nx = -nx; ny = -ny; nz = -nz; }
  }
  var o = n * 10, a = alfa === undefined ? 1 : alfa, r = k[0], g = k[1], b = k[2];
  A[o] = ax; A[o + 1] = ay; A[o + 2] = az; A[o + 3] = nx; A[o + 4] = ny; A[o + 5] = nz; A[o + 6] = r; A[o + 7] = g; A[o + 8] = b; A[o + 9] = a;
  A[o + 10] = bx; A[o + 11] = by; A[o + 12] = bz; A[o + 13] = nx; A[o + 14] = ny; A[o + 15] = nz; A[o + 16] = r; A[o + 17] = g; A[o + 18] = b; A[o + 19] = a;
  A[o + 20] = qx; A[o + 21] = qy; A[o + 22] = qz; A[o + 23] = nx; A[o + 24] = ny; A[o + 25] = nz; A[o + 26] = r; A[o + 27] = g; A[o + 28] = b; A[o + 29] = a;
  if (DOOR) tn += 3; else vn += 3;
}
function vlak(ax, ay, az, bx, by, bz, qx, qy, qz, dx, dy, dz, k, alfa) { tri(ax, ay, az, bx, by, bz, qx, qy, qz, k, alfa); tri(ax, ay, az, qx, qy, qz, dx, dy, dz, k, alfa); }
// afgeknotte kegel tussen twee punten (r1 = 0 geeft een kegel); dop: 1 = begin, 2 = eind, 3 = beide
function staaf(x0, y0, z0, x1, y1, z1, r0, r1, n, k, dop, kDop) {
  var dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= l; dy /= l; dz /= l;
  var ux, uy, uz;
  if (Math.abs(dy) > 0.9) { ux = 1; uy = 0; uz = 0; } else { ux = 0; uy = 1; uz = 0; }
  var wx = dy * uz - dz * uy, wy = dz * ux - dx * uz, wz = dx * uy - dy * ux; l = Math.sqrt(wx * wx + wy * wy + wz * wz) || 1; wx /= l; wy /= l; wz /= l;
  ux = wy * dz - wz * dy; uy = wz * dx - wx * dz; uz = wx * dy - wy * dx;
  var cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2, czm = (z0 + z1) / 2;
  OM = 1; mx = cxm; my = cym; mz = czm;
  var pc = 1, psn = 0;
  for (var i = 1; i <= n; i++) {
    var a = i / n * TAU, c1 = Math.cos(a), s1 = Math.sin(a);
    var ax = x0 + r0 * (pc * ux + psn * wx), ay = y0 + r0 * (pc * uy + psn * wy), az = z0 + r0 * (pc * uz + psn * wz);
    var bx = x0 + r0 * (c1 * ux + s1 * wx), by = y0 + r0 * (c1 * uy + s1 * wy), bz = z0 + r0 * (c1 * uz + s1 * wz);
    var ex = x1 + r1 * (pc * ux + psn * wx), ey = y1 + r1 * (pc * uy + psn * wy), ez = z1 + r1 * (pc * uz + psn * wz);
    var fx = x1 + r1 * (c1 * ux + s1 * wx), fy = y1 + r1 * (c1 * uy + s1 * wy), fz = z1 + r1 * (c1 * uz + s1 * wz);
    if (r0 > 0) tri(ax, ay, az, bx, by, bz, fx, fy, fz, k);
    if (r1 > 0) tri(ax, ay, az, fx, fy, fz, ex, ey, ez, k);
    if ((dop & 1) && r0 > 0) { mx = x0 + dx * 5; my = y0 + dy * 5; mz = z0 + dz * 5; tri(x0, y0, z0, ax, ay, az, bx, by, bz, kDop || k); mx = cxm; my = cym; mz = czm; }
    if ((dop & 2) && r1 > 0) { mx = x1 - dx * 5; my = y1 - dy * 5; mz = z1 - dz * 5; tri(x1, y1, z1, ex, ey, ez, fx, fy, fz, kDop || k); mx = cxm; my = cym; mz = czm; }
    pc = c1; psn = s1;
  }
}
function doos(x, y, z, hx, hy, hz, k) {     // doos om het midden, recht op de assen
  OM = 1; mx = x; my = y; mz = z;
  var x0 = x - hx, x1 = x + hx, y0 = y - hy, y1 = y + hy, z0 = z - hz, z1 = z + hz;
  vlak(x0, y0, z0, x1, y0, z0, x1, y1, z0, x0, y1, z0, k); vlak(x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1, k);
  vlak(x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0, k); vlak(x1, y0, z0, x1, y0, z1, x1, y1, z1, x1, y1, z0, k);
  vlak(x0, y1, z0, x1, y1, z0, x1, y1, z1, x0, y1, z1, k); vlak(x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1, k);
}
function bol(x, y, z, r, k) { staaf(x, y - r, z, x, y - r * 0.45, z, 0, r * 0.89, 7, k); staaf(x, y - r * 0.45, z, x, y + r * 0.45, z, r * 0.89, r * 0.89, 7, k); staaf(x, y + r * 0.45, z, x, y + r, z, r * 0.89, 0, 7, k); }
function schaduw(x, y, z, rx, rz, alfa) {
  DOOR = true; OM = 2; var k = [0.05, 0.16, 0.14], pc = 1, psn = 0;
  for (var i = 1; i <= 10; i++) { var a = i / 10 * TAU, c1 = Math.cos(a), s1 = Math.sin(a); tri(x, y, z, x + pc * rx, y, z + psn * rz, x + c1 * rx, y, z + s1 * rz, k, alfa); pc = c1; psn = s1; }
  DOOR = false;
}

// het landschap: brede piste in een dal, met oevers en berghellingen ernaast

// ---------------------------------------------------------------- de open berg
// Midden: de hoofdpiste. Links en rechts: poedersneeuw met bos, doorgangen, zijpistes, verborgen schansen en huisjes.
var ZIJ = 1500, ZIJHALF = 380, RAND = 2700;
function zijOp(rel, z, marge) {           // de zijpiste op deze plek, of null
  for (var i = 0; i < W.zij.length; i++) { var s = W.zij[i]; if (z > s.z0 - (marge || 0) && z < s.z1 + (marge || 0) && Math.abs(rel - s.kant * ZIJ) < ZIJHALF + (marge || 0)) return s; }
  return null;
}
function lat(rel, z) {                    // hoogte naast de piste: glooiend poeder, een rug met bos, en aan de rand de bergwand
  var a = Math.abs(rel), w = klem((a - HALF) / 140, 0, 1);
  if (w > 0) for (var i = 0; i < W.zij.length; i++) {
    var s = W.zij[i]; if (z < s.z0 - 200 || z > s.z1 + 200) continue;
    var wz = klem(Math.min(z - (s.z0 - 200), (s.z1 + 200) - z) / 200, 0, 1), d = klem((Math.abs(rel - s.kant * ZIJ) - ZIJHALF) / 140, 0, 1);
    w = Math.min(w, 1 - wz * (1 - d));
  }
  var h = 0;
  if (w > 0) {
    var x = rel + cx(z);
    h = w * (26 * Math.sin(x * 0.0085 + z * 0.0041) + 17 * Math.sin(z * 0.0107 - x * 0.0069) + 34 * Math.exp(-Math.pow((a - 940) / 170, 2)) + 22 * Math.exp(-Math.pow((a - 2150) / 260, 2)));
  }
  if (a > RAND) { var b = a - RAND; h += b * 0.5 + b * b * 0.0002; }
  return h;
}
function landschap(x, z) { return hoogte(z) + lat(x - cx(z), z); }
function welkePiste(rel, z) { if (Math.abs(rel) < HALF) return 1; if (zijOp(rel, z, 0)) return 2; return Math.abs(rel) > RAND ? 3 : 0; }
// het bos: elke rij van de berg heeft vaste bomen (zelfde plek bij tekenen en botsen)
function bosRij(i, cb) {
  var za = i * STAP, m = cx(za);
  for (var n = 0; n < 8; n++) {
    var hs = hash(i * 8 + n), rel = (hs * 2 - 1) * 2900, a = Math.abs(rel), bz = za + hash(i * 8 + n + 0.37) * STAP, dens;
    if (a < HALF + 80) continue;
    if (zijOp(rel, bz, 90)) continue;
    if (a < 1120) {
      var blok = Math.floor(bz / 2300), gat = 300 + hash(blok * 3 + (rel > 0 ? 1 : 2)) * 1300, inBlok = bz - blok * 2300;
      dens = (inBlok > gat && inBlok < gat + 520) ? 0 : 0.8;        // doorgang naar het poeder
    } else if (a < 1900) dens = 0.3;
    else if (a < RAND) dens = 0.62;
    else dens = 0.45;
    if (hash(i * 8 + n + 0.71) > dens) continue;
    var x = m + rel, vrij = true;
    for (var k = 0; k < W.schansen.length && vrij; k++) { var s = W.schansen[k]; if (Math.abs(s.x - x) < s.half + 90 && bz > s.z - 250 && bz < s.z + s.len + 700) vrij = false; }
    for (k = 0; k < W.huisjes.length && vrij; k++) { var hj = W.huisjes[k]; if (Math.abs(hj.x - x) < 300 && Math.abs(hj.z - bz) < 300) vrij = false; }
    for (k = 0; k < W.rails.length && vrij; k++) { var rl = W.rails[k]; if (Math.abs(rl.x - x) < (rl.soort === 'lift' ? 260 : 120) && bz > rl.z0 - 300 && bz < rl.z1 + (rl.soort === 'lift' ? 1600 : 100)) vrij = false; }
    if (vrij) cb(x, bz, 150 + hash(i + n * 31) * 110, a);
  }
}
var KOLOM = (function () {
  var k = [0, HALF * 0.5, HALF, ZIJ - ZIJHALF, ZIJ, ZIJ + ZIJHALF, RAND, 3200, 3900], x;
  for (x = HALF + 130; x < RAND; x += 150) if (Math.abs(x - (ZIJ - ZIJHALF)) > 50 && Math.abs(x - (ZIJ + ZIJHALF)) > 50 && Math.abs(x - ZIJ) > 50) k.push(x);
  k = k.concat(k.filter(function (v) { return v > 0; }).map(function (v) { return -v; }));
  return k.sort(function (p, q) { return p - q; });
})();
var rijA = new Float32Array(KOLOM.length * 2), rijB = new Float32Array(KOLOM.length * 2);
var K3 = null, K3donker = null;
function kleuren3() {
  if (K3 && K3donker === donker) return K3; K3donker = donker;
  K3 = donker ? { pisteA: [0.80, 0.87, 0.87], pisteB: [0.75, 0.83, 0.84], oever: [0.70, 0.79, 0.80], poeder: [0.74, 0.82, 0.83], berg: [0.56, 0.67, 0.68], boom: [0.07, 0.24, 0.20], boom2: [0.05, 0.18, 0.15], sneeuw: [0.86, 0.92, 0.92], stam: [0.24, 0.18, 0.14], rots: [0.26, 0.33, 0.33],
      amb: [0.30, 0.42, 0.46], zon: [0.50, 0.58, 0.60], mist: [0.11, 0.30, 0.27] }
    : { pisteA: [0.98, 0.99, 1.0], pisteB: [0.94, 0.965, 0.98], oever: [0.91, 0.945, 0.975], poeder: [0.95, 0.97, 0.99], berg: [0.88, 0.93, 0.96], boom: [0.12, 0.37, 0.31], boom2: [0.09, 0.29, 0.24], sneeuw: [1, 1, 1], stam: [0.36, 0.27, 0.21], rots: [0.44, 0.50, 0.50],
      amb: [0.54, 0.62, 0.72], zon: [0.50, 0.46, 0.37], mist: [0.80, 0.89, 0.90] };
  return K3;
}
function boom3(x, y, z, h, ver, K) {
  var r = h * 0.2, zijden = ver ? 4 : 6;
  if (!ver) staaf(x, y - 4, z, x, y + h * 0.2, z, h * 0.035, h * 0.03, 5, K.stam);
  for (var i = 0; i < 3; i++) {
    var yb = y + h * (0.13 + i * 0.25), rr = r * (1 - i * 0.24), ht = h * 0.42;
    staaf(x, yb, z, x, yb + ht, z, rr, 0, zijden, i % 2 ? K.boom2 : K.boom);
    if (!ver) staaf(x, yb + ht * 0.5, z, x, yb + ht + 1, z, rr * 0.56, 0, zijden, K.sneeuw);
    else if (i === 2) staaf(x, yb + ht * 0.4, z, x, yb + ht + 1, z, rr * 0.66, 0, zijden, K.sneeuw);
  }
}
function rots3(x, y, z, s, n, K) {
  var a = hash(n) - 0.5;
  staaf(x, y - 6, z, x + 4 * s, y + 24 * s, z, 44 * s, 30 * s, 6, K.rots);
  staaf(x + 4 * s, y + 24 * s, z, x + 18 * s * a, y + 46 * s, z + 3, 30 * s, 9 * s, 6, [K.rots[0] * 1.15, K.rots[1] * 1.15, K.rots[2] * 1.15]);
  staaf(x + 18 * s * a, y + 46 * s, z + 3, x + 18 * s * a, y + 53 * s, z + 3, 15 * s, 0, 6, K.sneeuw);
}

// de snowboarder in 3D: dezelfde gewrichten als in de 2D-versie, nu als ronde staven
var RS = 1.5;
function rijder3() {
  var hurk = klem(R.hurk, 0, 1), g = R.grabNu, been = 0, lp = R.pitch, a;
  if (g === 'indy') hurk = 0.85; else if (g === 'method') { hurk = 0.6; been = -0.75; } else if (g === 'raket') { hurk = 0.1; been = 0.8; }
  var heup = 46 - hurk * 16, romp = 30 - hurk * 4;
  function o(naam, x, y, z) { a = onder(x, y * (heup / 46), z, been); gewricht(naam, a[0], a[1], a[2], lp); }
  o('neus', 0, 3, 47); o('staart', 0, 3, -47); o('b1', -10, 3, 36); o('b2', 10, 3, 36); o('b3', 10, 3, -36); o('b4', -10, 3, -36);
  o('voetV', 0, 7, 17); o('voetA', 0, 7, -17); o('knieV', 9, 27, 15); o('knieA', 9, 27, -15);
  gewricht('heup', 2, heup, 0, lp); gewricht('nek', 3 + hurk * 6, heup + romp, 1, lp);
  gewricht('schV', 3 + hurk * 6, heup + romp - 4, 12, lp); gewricht('schA', 3 + hurk * 6, heup + romp - 4, -12, lp);
  gewricht('hoofd', 4 + hurk * 8, heup + romp + 13, 2, lp);
  var zwaai = R.grond ? Math.sin(spel.tijd * 3) * 2 : 8;
  var hv = [12, heup + 12 + zwaai, 32], ha = [12, heup + 12 - zwaai, -32];
  if (g === 'indy') { a = onder(11, 5, 0, been); ha = [a[0], a[1] * (heup / 46) + 3, a[2]]; }
  if (g === 'method') { a = onder(-11, 5, 10, been); hv = [a[0], a[1], a[2]]; ha = [10, heup + 34, -26]; }
  if (g === 'raket') { a = onder(4, 5, 36, been); hv = [a[0], a[1], a[2]]; ha = [a[0] - 6, a[1], a[2] - 6]; }
  if (!g && (R.grond || R.rail) && R.val <= 0) {     // armen uit voor balans, in de bocht naar binnen
    var ln = R.lean * (R.switch ? -1 : 1), spreid = R.rail ? 1 : Math.min(1, Math.abs(R.lean) * 1.6);
    hv = [mix(hv[0], 6 - ln * 34, spreid), mix(hv[1], heup + 22 - ln * 10, spreid), mix(hv[2], 40, spreid)];
    ha = [mix(ha[0], 6 - ln * 34, spreid), mix(ha[1], heup + 26 + ln * 10, spreid), mix(ha[2], -40, spreid)];
  }
  if (R.val > 0) { hv = [20, heup + 40, 30]; ha = [-16, heup + 38, -30]; }
  gewricht('handV', hv[0], hv[1], hv[2], lp); gewricht('handA', ha[0], ha[1], ha[2], lp);
  function lid(p, q, r0, r1, k) { staaf(J[p].X, J[p].Y, J[p].Z, J[q].X, J[q].Y, J[q].Z, r0 * RS, r1 * RS, 6, k, 3); }
  // board: zeshoek, bovenkant teal, onderkant donker
  var bk = [0.18, 0.56, 0.53], bo = [0.09, 0.2, 0.17], vol = ['neus', 'b2', 'b3', 'staart', 'b4', 'b1'], i, p, q, hp = J.heup;
  var midx = (J.neus.X + J.staart.X) / 2, midy = (J.neus.Y + J.staart.Y) / 2, midz = (J.neus.Z + J.staart.Z) / 2;
  var nx = hp.X - midx, ny = hp.Y - midy, nz = hp.Z - midz, nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx = nx / nl * 3.2; ny = ny / nl * 3.2; nz = nz / nl * 3.2;
  OM = 1;
  for (i = 0; i < 6; i++) {
    p = J[vol[i]]; q = J[vol[(i + 1) % 6]];
    mx = midx - nx * 40; my = midy - ny * 40; mz = midz - nz * 40; tri(midx + nx, midy + ny, midz + nz, p.X + nx, p.Y + ny, p.Z + nz, q.X + nx, q.Y + ny, q.Z + nz, bk);
    mx = midx + nx * 40; my = midy + ny * 40; mz = midz + nz * 40; tri(midx - nx, midy - ny, midz - nz, p.X - nx, p.Y - ny, p.Z - nz, q.X - nx, q.Y - ny, q.Z - nz, bo);
    mx = midx; my = midy; mz = midz; vlak(p.X + nx, p.Y + ny, p.Z + nz, q.X + nx, q.Y + ny, q.Z + nz, q.X - nx, q.Y - ny, q.Z - nz, p.X - nx, p.Y - ny, p.Z - nz, [0.96, 0.94, 0.9]);
  }
  var broek = [0.10, 0.22, 0.19], jas = [0.92, 0.36, 0.38], jas2 = [0.78, 0.29, 0.31], huid = [0.96, 0.94, 0.9];
  lid('voetA', 'knieA', 5.6, 6.4, broek); lid('knieA', 'heup', 6.4, 7.4, broek); lid('voetV', 'knieV', 5.6, 6.4, broek); lid('knieV', 'heup', 6.4, 7.4, broek);
  lid('heup', 'nek', 10.5, 11.5, jas); lid('schA', 'schV', 6, 6, jas);
  ['A', 'V'].forEach(function (z) {
    var s = J['sch' + z], h = J['hand' + z], ex = mix(s.X, h.X, 0.82), ey = mix(s.Y, h.Y, 0.82), ez = mix(s.Z, h.Z, 0.82);
    staaf(s.X, s.Y, s.Z, ex, ey, ez, 5 * RS, 4.2 * RS, 6, jas2, 1); staaf(ex, ey, ez, h.X, h.Y, h.Z, 4.6 * RS, 4 * RS, 6, huid, 3);
  });
  var hf = J.hoofd; bol(hf.X, hf.Y, hf.Z, 10.5 * RS, [0.09, 0.2, 0.17]);
  staaf(hf.X, hf.Y - 2.2 * RS, hf.Z, hf.X, hf.Y + 2.4 * RS, hf.Z, 10.9 * RS, 10.9 * RS, 7, [1, 0.55, 0.56]);
}

function mat4mul(o, a, b) { for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3]; return o; }
var mP = new Float32Array(16), mV = new Float32Array(16), mR = new Float32Array(16), mT = new Float32Array(16);
var camRol = 0, camFov = 60, oog = { x: 0, y: 0, z: 0 };
function camera3(dt) {
  var rijdt = staat === 'spel' || staat === 'vraag' || staat === 'pauze';
  var vaart = rijdt ? klem((R.v - 700) / 900, 0, 1) : 0.2;
  var aspect = BR / HG, basis = Math.max(54, 2 * Math.atan(Math.tan(29 * Math.PI / 180) / aspect) * 180 / Math.PI);
  camFov += (basis + (minderBeweging ? 0 : vaart * 9) - camFov) * Math.min(1, dt * 3);
  camRol += ((rijdt && !minderBeweging ? -R.lean * 0.16 : 0) - camRol) * Math.min(1, dt * 5);
  var f = 1 / Math.tan(camFov * Math.PI / 360), nb = 20, vr = 12000;
  mP.fill(0); mP[0] = f / aspect; mP[5] = f; mP[10] = (vr + nb) / (nb - vr); mP[11] = -1; mP[14] = 2 * vr * nb / (nb - vr);
  oog.x = cam.x; oog.y = cam.y; oog.z = cam.z;
  var kh = rijdt ? R.camHoek : 0, tx = rijdt ? R.x + Math.sin(kh) * 330 : cam.x, tz = rijdt ? R.z + Math.cos(kh) * 330 : cam.z + CAMD + 330;
  var ty = rijdt ? Math.max(hoogte(tz) + 70, Math.min(cam.y - 120, R.y + 40)) : hoogte(tz) + 70;
  var fx = tx - oog.x, fy = ty - oog.y, fz = tz - oog.z, l = Math.sqrt(fx * fx + fy * fy + fz * fz); fx /= l; fy /= l; fz /= l;
  var sx = fz, sy = 0, sz = -fx; l = Math.sqrt(sx * sx + sz * sz); sx /= l; sz /= l;             // rechts = omhoog × vooruit
  var ux = fy * sz - fz * sy, uy = fz * sx - fx * sz, uz = fx * sy - fy * sx;
  mV[0] = sx; mV[1] = ux; mV[2] = -fx; mV[3] = 0; mV[4] = sy; mV[5] = uy; mV[6] = -fy; mV[7] = 0; mV[8] = sz; mV[9] = uz; mV[10] = -fz; mV[11] = 0;
  mV[12] = -(sx * oog.x + sy * oog.y + sz * oog.z); mV[13] = -(ux * oog.x + uy * oog.y + uz * oog.z); mV[14] = fx * oog.x + fy * oog.y + fz * oog.z; mV[15] = 1;
  var c0 = Math.cos(camRol), s0 = Math.sin(camRol); mR.fill(0); mR[0] = c0; mR[1] = s0; mR[4] = -s0; mR[5] = c0; mR[10] = 1; mR[15] = 1;
  mat4mul(mT, mR, mV); mat4mul(VP, mP, mT);
}
function schermY(x, y, z) {
  var dz = Math.max(0, z - oog.z); y -= KROM * dz * dz;
  var cy = VP[1] * x + VP[5] * y + VP[9] * z + VP[13], cw = VP[3] * x + VP[7] * y + VP[11] * z + VP[15];
  return (1 - cy / cw) / 2 * HG;
}
var laatsteT = 0;
function teken3(t) {
  var K = kleuren3(), K2 = donker ? KLEUR.nacht : KLEUR.dag, dt = laatsteT ? Math.min(0.05, t - laatsteT) : 0.016, i, j, n; laatsteT = t;
  camera3(dt);
  // lucht en verre bergen op het 2D-doek erachter; de rand is waar de piste uit beeld rolt
  var rand = HG;
  for (i = 900; i <= 6000; i += 250) rand = Math.min(rand, schermY(cx(cam.z + i), hoogte(cam.z + i), cam.z + i));
  c.setTransform(DPR, 0, 0, DPR, 0, 0); tekenAchtergrond(K2, klem(rand + 6, HG * 0.12, HG * 0.7));

  vn = 0; tn = 0; DOOR = false;
  var i0 = Math.floor(cam.z / STAP), RIJEN = 74, nk = KOLOM.length, A = rijA, B = rijB, tmp;
  function vulRij(rij, z) { var m = cx(z); for (var q = 0; q < nk; q++) { rij[q * 2] = m + KOLOM[q]; rij[q * 2 + 1] = landschap(m + KOLOM[q], z); } }
  vulRij(A, (i0 - 2) * STAP);
  for (i = i0 - 2; i < i0 + RIJEN; i++) {
    var za = i * STAP, zb = za + STAP; vulRij(B, zb); OM = 0;
    for (j = 0; j < nk - 1; j++) {
      var relm = (A[j * 2] + A[j * 2 + 2]) / 2 - cx(za), sg = welkePiste(relm, za + STAP / 2);
      var kol = sg === 1 || sg === 2 ? ((i & 1) ? K.pisteA : K.pisteB) : sg === 3 ? K.berg : ((i + j) % 3 ? K.oever : K.poeder);
      var x1 = A[j * 2], y1 = A[j * 2 + 1], x2 = A[j * 2 + 2], y2 = A[j * 2 + 3], x3 = B[j * 2 + 2], y3 = B[j * 2 + 3], x4 = B[j * 2], y4 = B[j * 2 + 1];
      if ((i + j) & 1) { tri(x1, y1, za, x2, y2, za, x3, y3, zb, kol); tri(x1, y1, za, x3, y3, zb, x4, y4, zb, kol); }
      else { tri(x1, y1, za, x2, y2, za, x4, y4, zb, kol); tri(x2, y2, za, x3, y3, zb, x4, y4, zb, kol); }
    }
    // pistepaaltjes en bos
    var m = cx(za), ver = za - cam.z > 2400;
    if (i % 5 === 0) {
      var pk = (i % 10 === 0) ? [1, 0.55, 0.56] : [0.18, 0.56, 0.53], paal = [-HALF - 14, HALF + 14];
      W.zij.forEach(function (s) { if (za > s.z0 && za < s.z1) { paal.push(s.kant * ZIJ - ZIJHALF - 14, s.kant * ZIJ + ZIJHALF + 14); } });
      for (n = 0; n < paal.length; n++) { var pxx = m + paal[n], pyy = landschap(pxx, za); staaf(pxx, pyy - 4, za, pxx, pyy + 62, za, 4, 4, 4, n < 2 ? pk : [0.97, 0.79, 0.36]); }
    }
    if (za - cam.z > -100) bosRij(i, function (bx, bz, bh, a) { if (Math.abs(bx - oog.x) > 3400 && za - cam.z < 900) return; boom3(bx, landschap(bx, bz) - 6, bz, bh, ver || a > RAND, K); });
    tmp = A; A = B; B = tmp;
  }
  var zMax = cam.z + RIJEN * STAP;
  // schansen
  W.schansen.forEach(function (s) {
    if (s.z > zMax || s.z + s.len < cam.z) return;
    var kT = donker ? [0.66, 0.80, 0.80] : [0.86, 0.94, 0.96], kZ = donker ? [0.42, 0.58, 0.58] : [0.62, 0.79, 0.82];
    for (var q = 0; q < 5; q++) {
      var t0 = q / 5, t1 = (q + 1) / 5, z0 = s.z + s.len * t0, z1 = s.z + s.len * t1, g0 = landschap(s.x, z0), g1 = landschap(s.x, z1), h0 = g0 + s.h * t0 * t0 + 1, h1 = g1 + s.h * t1 * t1 + 1;
      OM = 0; vlak(s.x - s.half, h0, z0, s.x + s.half, h0, z0, s.x + s.half, h1, z1, s.x - s.half, h1, z1, kT);
      OM = 1; mx = s.x; my = g0; mz = z0;
      vlak(s.x - s.half, g0 - 8, z0, s.x - s.half, h0, z0, s.x - s.half, h1, z1, s.x - s.half, g1 - 8, z1, kZ);
      vlak(s.x + s.half, g0 - 8, z0, s.x + s.half, h0, z0, s.x + s.half, h1, z1, s.x + s.half, g1 - 8, z1, kZ);
      if (q === 4) { vlak(s.x - s.half, g1 - 8, z1, s.x + s.half, g1 - 8, z1, s.x + s.half, h1, z1, s.x - s.half, h1, z1, kZ); doos(s.x, h1 + 1, z1 - 4, s.half, 4, 5, [1, 0.55, 0.56]); }
    }
  });
  // rails, boxen en de liftkabel
  W.rails.forEach(function (r) {
    if (r.z0 > zMax || r.z1 < cam.z) return;
    var stuk = r.soort === 'lift' ? 200 : 130;
    for (var z = r.z0; z < r.z1; z += stuk) {
      var z2 = Math.min(r.z1, z + stuk), ya = railY(r, z), yb = railY(r, z2);
      if (r.soort === 'box') {
        var kb = donker ? [0.55, 0.62, 0.66] : [0.82, 0.86, 0.9], kz = [0.18, 0.56, 0.53];
        OM = 0; vlak(r.x - 34, ya, z, r.x + 34, ya, z, r.x + 34, yb, z2, r.x - 34, yb, z2, kb);
        OM = 1; mx = r.x; my = ya - 20; mz = (z + z2) / 2;
        vlak(r.x - 34, ya, z, r.x - 34, yb, z2, r.x - 34, hoogte(z2) - 4, z2, r.x - 34, hoogte(z) - 4, z, kz);
        vlak(r.x + 34, ya, z, r.x + 34, yb, z2, r.x + 34, hoogte(z2) - 4, z2, r.x + 34, hoogte(z) - 4, z, kz);
        if (z === r.z0) vlak(r.x - 34, ya, z, r.x + 34, ya, z, r.x + 34, hoogte(z) - 4, z, r.x - 34, hoogte(z) - 4, z, kz);
      } else if (r.soort === 'lift') {
        staaf(r.x, ya, z, r.x, yb, z2, 3.2, 3.2, 5, [0.2, 0.22, 0.24]);
        staaf(r.x + 150, ya - 4, z, r.x + 150, yb - 4, z2, 3.2, 3.2, 5, [0.2, 0.22, 0.24]);
      } else {
        var dik = r.soort === 'hoog' ? 7 : 5.5;
        staaf(r.x, ya, z, r.x, yb, z2, dik, dik, 6, [1, 0.55, 0.56]);
        staaf(r.x, hoogte(z) - 4, z, r.x, ya - dik, z, 3.5, 3.5, 4, [0.09, 0.2, 0.17]);
        if (r.soort === 'hoog') staaf(r.x - 18, hoogte(z) - 4, z, r.x, ya - dik, z, 3, 3, 4, [0.09, 0.2, 0.17]);
      }
    }
  });
  // skilift: masten, dwarsbalken en stoeltjes aan de tweede kabel
  W.liften.forEach(function (l) {
    if (l.z0 > zMax || l.z1 < cam.z) return;
    var grijs = [0.36, 0.4, 0.42], geel = [0.97, 0.79, 0.36], i, z;
    for (z = l.z0; z <= l.z1; z += 620) {
      if (z < cam.z) continue;
      var mxx = l.x + 75, gy = landschap(mxx, z), top = railY({ y: l.y, dy: -20, z0: l.z0 + 500, z1: l.z1 - 300 }, z) + 26;
      staaf(mxx, gy - 6, z, mxx, top, z, 13, 9, 6, grijs);
      doos(mxx, top, z, 100, 6, 6, grijs);
      staaf(l.x, top - 6, z, l.x, top - 26, z, 3, 3, 4, grijs); staaf(l.x + 150, top - 6, z, l.x + 150, top - 30, z, 3, 3, 4, grijs);
    }
    // de stoeltjes rijden aan de tweede kabel naar boven (naar je toe) en schommelen een beetje
    var schuif = ((spel.tijd || 0) * 150) % 360, kl = [[0.95, 0.55, 0.56], [0.18, 0.56, 0.53], [0.97, 0.79, 0.36]], zwart = [0.16, 0.18, 0.2];
    for (z = l.z1 - 60 - schuif, i = 0; z > l.z0 + 200; z -= 360, i++) {
      if (z < cam.z || z > zMax) continue;
      var n = Math.round((l.z1 - 60 - schuif - z) / 360) - Math.floor(((spel.tijd || 0) * 150) / 360);
      var sx = l.x + 150, ky = railY({ y: l.y, dy: -20, z0: l.z0 + 500, z1: l.z1 - 300 }, z) - 4;
      var zw = Math.sin((spel.tijd || 0) * 1.7 + n) * 7, sy = ky - 92, sz = z + zw * 0.4, kk = kl[((n % 3) + 3) % 3];
      doos(sx, ky + 3, z, 7, 6, 12, zwart);                                   // klem om de kabel
      staaf(sx, ky, z, sx + zw * 0.3, sy + 30, sz, 2.6, 2.6, 4, zwart);        // ophangstang
      staaf(sx + zw * 0.3, sy + 30, sz, sx - 34, sy + 30, sz, 2.2, 2.2, 4, zwart); // beugel naar beide kanten
      staaf(sx + zw * 0.3, sy + 30, sz, sx + 34, sy + 30, sz, 2.2, 2.2, 4, zwart);
      staaf(sx - 34, sy + 30, sz, sx - 34, sy, sz, 2.2, 2.2, 4, zwart);
      staaf(sx + 34, sy + 30, sz, sx + 34, sy, sz, 2.2, 2.2, 4, zwart);
      doos(sx, sy, sz - 4, 36, 4, 15, kk);                                     // zitting
      doos(sx, sy + 18, sz + 12, 36, 16, 3, kk);                               // rugleuning
      doos(sx, sy - 26, sz - 22, 30, 2, 6, zwart);                             // voetsteun
      staaf(sx - 30, sy - 2, sz - 18, sx - 30, sy - 26, sz - 22, 1.6, 1.6, 4, zwart);
      staaf(sx + 30, sy - 2, sz - 18, sx + 30, sy - 26, sz - 22, 1.6, 1.6, 4, zwart);
      staaf(sx - 36, sy + 32, sz, sx + 36, sy + 32, sz - 20, 1.6, 1.6, 4, zwart); // veiligheidsbeugel
      if (hash(n * 1.37) < 0.45) {                                             // soms zit er iemand in
        var jas = hash(n * 2.1) < 0.5 ? [0.22, 0.36, 0.62] : [0.78, 0.3, 0.32], px = sx + (hash(n) < 0.5 ? -14 : 14);
        doos(px, sy + 18, sz + 2, 10, 14, 8, jas);
        staaf(px, sy + 32, sz + 2, px, sy + 46, sz + 2, 7, 6, 6, jas, 3, [0.93, 0.78, 0.66]);
        staaf(px, sy + 4, sz - 6, px, sy - 22, sz - 18, 4, 4, 4, [0.2, 0.22, 0.28]);
      }
    }
  });
  // sporen van je board in de sneeuw
  if (R.spoor && R.spoor.length > 1) {
    DOOR = true; OM = 2;
    var ks = donker ? [0.42, 0.55, 0.6] : [0.6, 0.74, 0.84], sp = R.spoor;
    for (i = 1; i < sp.length; i++) {
      var a0 = sp[i - 1], b0 = sp[i]; if (a0.breuk || b0.breuk || b0.z < cam.z) continue;
      var ddx = b0.x - a0.x, ddz = b0.z - a0.z, dl = Math.sqrt(ddx * ddx + ddz * ddz) || 1, nx2 = ddz / dl, nz2 = -ddx / dl, w0 = 4 + Math.abs(a0.e) * 9, w1 = 4 + Math.abs(b0.e) * 9;
      var al = 0.12 + 0.3 * (i / sp.length);
      tri(a0.x - nx2 * w0, a0.y + 1.5, a0.z - nz2 * w0, a0.x + nx2 * w0, a0.y + 1.5, a0.z + nz2 * w0, b0.x + nx2 * w1, b0.y + 1.5, b0.z + nz2 * w1, ks, al);
      tri(a0.x - nx2 * w0, a0.y + 1.5, a0.z - nz2 * w0, b0.x + nx2 * w1, b0.y + 1.5, b0.z + nz2 * w1, b0.x - nx2 * w1, b0.y + 1.5, b0.z - nz2 * w1, ks, al);
    }
    DOOR = false;
  }
  // munten, rotsen, bomen op de piste
  var kMunt = [0.85, 0.6, 0.15], kMunt2 = [0.97, 0.79, 0.36];
  W.munten.forEach(function (mt) {
    if (mt.weg || mt.z > zMax || mt.z < cam.z) return;
    var hk = t * 3.2 + mt.z * 0.01, ax = Math.cos(hk) * 3.5, az = Math.sin(hk) * 3.5, y = landschap(mt.x, mt.z) + mt.y + 6 + Math.sin(t * 3 + mt.z * 0.02) * 3;
    staaf(mt.x - ax, y, mt.z - az, mt.x + ax, y, mt.z + az, 17, 17, 10, kMunt, 3, kMunt2);
    if (mt.z - cam.z < 2200) schaduw(mt.x, landschap(mt.x, mt.z) + 2, mt.z, 13, 9, 0.14);
  });
  W.rotsen.forEach(function (ro) { if (ro.z > zMax || ro.z < cam.z) return; var gy = landschap(ro.x, ro.z); rots3(ro.x, gy, ro.z, 1, ro.z, K); schaduw(ro.x + 14, gy + 2, ro.z, 58, 36, 0.2); });
  W.bomen.forEach(function (bm) { if (bm.z > zMax || bm.z < cam.z) return; var gy = landschap(bm.x, bm.z); boom3(bm.x, gy - 4, bm.z, 210, false, K); schaduw(bm.x + 18, gy + 2, bm.z, 60, 38, 0.2); });
  // berghut: poort over de piste en een hut ernaast
  W.hutten.forEach(function (h) {
    if (h.z > zMax || h.z < cam.z) return;
    var m = cx(h.z), g = hoogte(h.z), hout = [0.42, 0.31, 0.24], hout2 = [0.5, 0.38, 0.29];
    staaf(m - HALF - 30, g - 6, h.z, m - HALF - 30, g + 300, h.z, 12, 12, 6, hout); staaf(m + HALF + 30, g - 6, h.z, m + HALF + 30, g + 300, h.z, 12, 12, 6, hout);
    doos(m, g + 262, h.z, HALF + 30, 34, 5, [0.12, 0.37, 0.31]); doos(m, g + 222, h.z, HALF + 30, 6, 6, [1, 0.55, 0.56]);
    for (var q = -5; q <= 5; q++) { OM = 2; tri(m + q * 110 - 26, g + 216, h.z, m + q * 110 + 26, g + 216, h.z, m + q * 110, g + 170, h.z, q & 1 ? [0.96, 0.94, 0.9] : [0.97, 0.79, 0.36]); }
    var hx = m + HALF + 330, hy = landschap(hx, h.z + 60);
    doos(hx, hy + 60, h.z + 60, 130, 70, 100, hout2);
    OM = 0; vlak(hx - 150, hy + 125, h.z - 60, hx, hy + 215, h.z - 60, hx, hy + 215, h.z + 180, hx - 150, hy + 125, h.z + 180, K.sneeuw); vlak(hx + 150, hy + 125, h.z - 60, hx, hy + 215, h.z - 60, hx, hy + 215, h.z + 180, hx + 150, hy + 125, h.z + 180, K.sneeuw);
    OM = 1; mx = hx; my = hy; mz = h.z + 60; tri(hx - 150, hy + 125, h.z - 60, hx + 150, hy + 125, h.z - 60, hx, hy + 215, h.z - 60, hout);
    doos(hx - 50, hy + 70, h.z - 42, 26, 24, 3, [0.97, 0.79, 0.36]); doos(hx + 55, hy + 48, h.z - 42, 26, 46, 3, [0.24, 0.17, 0.13]);
  });
  // herten
  W.herten.forEach(function (h) {
    if (h.z > zMax || h.z < cam.z) return;
    var gy = landschap(h.x, h.z), bruin = [0.55, 0.38, 0.25], donk = [0.35, 0.24, 0.16], d = h.dir, st = Math.sin(h.t * 14) * 14;
    staaf(h.x - d * 34, gy + 62, h.z, h.x + d * 34, gy + 66, h.z, 17, 15, 6, bruin, 3);
    [[-24, 1], [24, -1]].forEach(function (bn) { staaf(h.x + d * bn[0], gy + 58, h.z - 9, h.x + d * (bn[0] + st * bn[1]), gy, h.z - 9, 4, 3, 4, donk); staaf(h.x + d * bn[0], gy + 58, h.z + 9, h.x + d * (bn[0] - st * bn[1]), gy, h.z + 9, 4, 3, 4, donk); });
    staaf(h.x + d * 34, gy + 70, h.z, h.x + d * 50, gy + 104, h.z, 8, 6, 5, bruin);
    staaf(h.x + d * 50, gy + 104, h.z, h.x + d * 70, gy + 98, h.z, 8, 5, 5, bruin, 2);
    staaf(h.x + d * 50, gy + 110, h.z - 5, h.x + d * 44, gy + 138, h.z - 16, 2, 1.5, 3, donk); staaf(h.x + d * 50, gy + 110, h.z + 5, h.x + d * 44, gy + 138, h.z + 16, 2, 1.5, 3, donk);
    staaf(h.x - d * 34, gy + 70, h.z, h.x - d * 42, gy + 78, h.z, 4, 2, 4, [0.95, 0.93, 0.9]);
    schaduw(h.x, gy + 2, h.z, 50, 22, 0.18);
  });
  // verborgen huisjes in het bos
  W.huisjes.forEach(function (h) {
    if (h.z > zMax || h.z < cam.z) return;
    var hy = landschap(h.x, h.z), hout = [0.46, 0.33, 0.24];
    doos(h.x, hy + 55, h.z, 120, 65, 90, hout);
    OM = 0; vlak(h.x - 140, hy + 118, h.z - 110, h.x, hy + 200, h.z - 110, h.x, hy + 200, h.z + 110, h.x - 140, hy + 118, h.z + 110, K.sneeuw); vlak(h.x + 140, hy + 118, h.z - 110, h.x, hy + 200, h.z - 110, h.x, hy + 200, h.z + 110, h.x + 140, hy + 118, h.z + 110, K.sneeuw);
    OM = 1; mx = h.x; my = hy; mz = h.z; tri(h.x - 140, hy + 118, h.z - 90, h.x + 140, hy + 118, h.z - 90, h.x, hy + 200, h.z - 90, hout);
    doos(h.x - 45, hy + 70, h.z - 92, 24, 22, 3, [0.97, 0.79, 0.36]); doos(h.x + 50, hy + 45, h.z - 92, 24, 45, 3, [0.24, 0.17, 0.13]);
    staaf(h.x + 70, hy + 150, h.z + 20, h.x + 70, hy + 215, h.z + 20, 10, 10, 4, [0.4, 0.35, 0.33]);
  });
  // de rijder met schaduw
  if (staat !== 'stof' && staat !== 'start') {
    var gy = grond(R.x, R.z), alt = Math.max(0, R.y - gy);
    schaduw(R.x + 10 + alt * 0.15, gy + 2.5, R.z, 60 * (1 - klem(alt / 700, 0, 0.5)), 30 * (1 - klem(alt / 700, 0, 0.5)), 0.3 * (1 - klem(alt / 500, 0, 0.6)));
    if (!(R.veilig > 0 && R.val <= 0 && (t * 10 | 0) % 2)) rijder3();
  }
  // sneeuwstof, vonken en vallende sneeuw: vlakjes naar de camera toe
  DOOR = true; OM = 2;
  for (i = 0; i < deeltjes.length; i++) {
    var d = deeltjes[i], a = (1 - d.t / d.leef) * (d.vonk ? 1 : 0.75), r = d.r * (d.vonk ? 0.8 : 1.1), kd = d.vonk ? [0.97, 0.79, 0.36] : [1, 1, 1];
    tri(d.x - r, d.y - r, d.z, d.x + r, d.y - r, d.z, d.x + r, d.y + r, d.z, kd, a); tri(d.x - r, d.y - r, d.z, d.x + r, d.y + r, d.z, d.x - r, d.y + r, d.z, kd, a);
  }
  if (!minderBeweging) {
    for (i = 0; i < 90; i++) {
      var fz = hash(i) * 2600, zz = fz + Math.ceil((cam.z + 40 - fz) / 2600) * 2600, val = t * (40 + hash(i + 5) * 50);
      var fx = cam.x + (hash(i + 11) - 0.5) * 2400, fy = cam.y - 330 + ((hash(i + 23) * 700 - val) % 700 + 700) % 700, fr = 2.2 + hash(i + 3) * 2.4;
      tri(fx - fr, fy - fr, zz, fx + fr, fy - fr, zz, fx, fy + fr, zz, [1, 1, 1], 0.85);
    }
  }
  DOOR = false;

  gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(uni.uVP, false, VP); gl.uniform3f(uni.uCam, oog.x, oog.y, oog.z);
  gl.uniform3f(uni.uL, 0.46, 0.76, -0.46); gl.uniform3fv(uni.uAmb, K.amb); gl.uniform3fv(uni.uZon, K.zon);
  gl.uniform1f(uni.uK, KROM); gl.uniform2f(uni.uMist, 1900, 4600); gl.uniform3fv(uni.uMistK, K.mist);
  gl.disable(gl.BLEND); gl.depthMask(true);
  gl.bufferData(gl.ARRAY_BUFFER, VA.subarray(0, vn * 10), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, vn);
  gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
  gl.bufferData(gl.ARRAY_BUFFER, TA.subarray(0, tn * 10), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, tn);
  gl.depthMask(true);
}

var c = glStart() ? lucht.getContext('2d') : cv.getContext('2d');      // zonder WebGL tekent het spel in 2D
function maat() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  BR = window.innerWidth; HG = window.innerHeight;
  cv.width = Math.round(BR * DPR); cv.height = Math.round(HG * DPR);
  if (gl) { lucht.width = cv.width; lucht.height = cv.height; }
  F = Math.min(1.0 * BR, 0.8 * HG); HY = HG * 0.23;
}
window.addEventListener('resize', maat); maat();

var KLEUR = {
  dag: { lucht1: [143, 199, 207], lucht2: [243, 233, 218], berg1: '#8db9b8', berg2: '#5f9995', dal: '#2f6f62', top: '#f7fbfa', nevel: [231, 240, 238], pisteA: [255, 255, 255], pisteB: [240, 247, 247], naast: [222, 235, 235], boom: '#1f5f4e', boom2: '#174a3d', sneeuw: '#ffffff', zon: '#ffb9a3' },
  nacht: { lucht1: [9, 28, 26], lucht2: [31, 95, 78], berg1: '#1b4a40', berg2: '#113329', dal: '#0b2520', top: '#9fbdb6', nevel: [44, 84, 76], pisteA: [205, 221, 218], pisteB: [192, 211, 208], naast: [160, 186, 181], boom: '#0f3029', boom2: '#0a221d', sneeuw: '#c9dad7', zon: '#f6f0e6' }
};
function rgb(a) { return 'rgb(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ')'; }
function meng(a, b, t) { return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; }
function licht(a, f) { return [klem(a[0] * f, 0, 255), klem(a[1] * f, 0, 255), klem(a[2] * f, 0, 255)]; }

var px = 0, py = 0, ps = 0;
var KROM = 0.000012, CAMD = 540, CAMH = 300;
function pr(x, y, z) { var dz = z - cam.z; if (dz < 12) dz = 12; ps = F / dz; px = BR / 2 + (x - cam.x) * ps; py = HY - (y - KROM * dz * dz - cam.y) * ps; }

function vierhoek(x1, y1, x2, y2, x3, y3, x4, y4, kleur) { c.fillStyle = kleur; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.lineTo(x4, y4); c.closePath(); c.fill(); }

function tekenAchtergrond(K, randVast) {
  var rand = randVast || HY + F * 2 * Math.sqrt(CAMH * KROM);           // waar de piste over de rand verdwijnt
  var g = c.createLinearGradient(0, 0, 0, rand);
  g.addColorStop(0, rgb(K.lucht1)); g.addColorStop(1, rgb(K.lucht2));
  c.fillStyle = g; c.fillRect(0, 0, BR, HG);
  var schuif = cam.x * 0.03 + cx(cam.z + 3000) * 0.15, i, x;
  c.fillStyle = K.zon; c.globalAlpha = 0.88; c.beginPath(); c.arc(BR * 0.72 - schuif * 0.2, rand * 0.3, Math.min(BR, HG) * 0.055, 0, TAU); c.fill(); c.globalAlpha = 1;
  if (donker) { c.fillStyle = '#f6f0e6'; for (i = 0; i < 40; i++) { c.globalAlpha = 0.3 + hash(i) * 0.6; c.fillRect(hash(i + 50) * BR, hash(i + 90) * rand * 0.8, 1.6, 1.6); } c.globalAlpha = 1; }
  for (var laag = 0; laag < 3; laag++) {
    var schaal = [0.6, 1, 1.5][laag], hoog = rand * [0.62, 0.44, 0.2][laag], ver = schuif * [0.4, 0.8, 1.4][laag];
    c.fillStyle = laag === 0 ? K.berg1 : laag === 1 ? K.berg2 : K.dal; c.beginPath(); c.moveTo(0, HG);
    for (x = 0; x <= BR + 12; x += 12) {
      var u = (x + ver) / (220 * schaal) + laag * 7;
      var m = 0.5 + 0.28 * Math.sin(u) + 0.16 * Math.sin(u * 2.3 + 1) + 0.08 * Math.abs(Math.sin(u * 5.1));
      c.lineTo(x, rand + 14 - hoog * m);
    }
    c.lineTo(BR, HG); c.closePath(); c.fill();
    if (laag === 0) {                                        // sneeuw op de verste toppen
      c.fillStyle = K.top; c.globalAlpha = 0.55; c.beginPath();
      for (x = 0; x <= BR + 12; x += 12) { u = (x + ver) / (220 * schaal); m = 0.5 + 0.28 * Math.sin(u) + 0.16 * Math.sin(u * 2.3 + 1) + 0.08 * Math.abs(Math.sin(u * 5.1)); c.lineTo(x, rand + 14 - hoog * m); }
      for (x = BR + 12; x >= 0; x -= 12) { u = (x + ver) / (220 * schaal); m = 0.5 + 0.28 * Math.sin(u) + 0.16 * Math.sin(u * 2.3 + 1) + 0.08 * Math.abs(Math.sin(u * 5.1)); c.lineTo(x, rand + 14 - hoog * Math.min(m, 0.62 + 0.05 * Math.sin(x * 0.09))); }
      c.closePath(); c.fill(); c.globalAlpha = 1;
    }
  }
}

function tekenBoom(x, y, s, n, K) {
  var h = (130 + hash(n) * 70) * s, b = h * 0.42;
  c.fillStyle = '#5b4636'; c.fillRect(x - b * 0.07, y - h * 0.16, b * 0.14, h * 0.18);
  for (var i = 0; i < 3; i++) {
    var yb = y - h * (0.12 + i * 0.26), bt = b * (1 - i * 0.24), ht = h * 0.42;
    c.fillStyle = i % 2 ? K.boom2 : K.boom; c.beginPath(); c.moveTo(x - bt / 2, yb); c.lineTo(x, yb - ht); c.lineTo(x + bt / 2, yb); c.closePath(); c.fill();
    c.fillStyle = K.sneeuw; c.globalAlpha = 0.9; c.beginPath(); c.moveTo(x, yb - ht); c.lineTo(x - bt * 0.2, yb - ht * 0.52); c.lineTo(x - bt * 0.04, yb - ht * 0.6); c.lineTo(x + bt * 0.08, yb - ht * 0.48); c.closePath(); c.fill(); c.globalAlpha = 1;
  }
}
function tekenRots(x, y, s, K) {
  var r = 40 * s;
  c.fillStyle = donker ? '#39504b' : '#6f7f7c'; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x - r * 0.7, y - r * 0.6); c.lineTo(x - r * 0.1, y - r * 0.95); c.lineTo(x + r * 0.6, y - r * 0.7); c.lineTo(x + r, y); c.closePath(); c.fill();
  c.fillStyle = donker ? '#2b3f3b' : '#566664'; c.beginPath(); c.moveTo(x + r * 0.1, y); c.lineTo(x - r * 0.1, y - r * 0.95); c.lineTo(x + r * 0.6, y - r * 0.7); c.lineTo(x + r, y); c.closePath(); c.fill();
  c.fillStyle = K.sneeuw; c.beginPath(); c.moveTo(x - r * 0.72, y - r * 0.56); c.lineTo(x - r * 0.1, y - r * 0.97); c.lineTo(x + r * 0.62, y - r * 0.7); c.lineTo(x + r * 0.2, y - r * 0.6); c.lineTo(x - r * 0.15, y - r * 0.72); c.lineTo(x - r * 0.45, y - r * 0.5); c.closePath(); c.fill();
}
function tekenMunt(x, y, s, fase) {
  var r = 15 * s, b = Math.abs(Math.cos(fase)) * 0.85 + 0.15;
  c.fillStyle = '#d99a26'; c.beginPath(); c.ellipse(x, y, r * b, r, 0, 0, TAU); c.fill();
  c.fillStyle = '#f7c95c'; c.beginPath(); c.ellipse(x, y, r * b * 0.68, r * 0.68, 0, 0, TAU); c.fill();
}
function tekenSchans(o, K, za, zb) {      // per strook van de piste getekend, zodat de rijder er goed voor of achter staat
  var z0 = Math.max(o.z, za, cam.z + 14), z1 = Math.min(o.z + o.len, zb); if (z1 <= z0) return;
  var t0 = (z0 - o.z) / o.len, t1 = (z1 - o.z) / o.len, g0 = hoogte(z0), g1 = hoogte(z1), h0 = g0 + o.h * t0 * t0, h1 = g1 + o.h * t1 * t1;
  pr(o.x - o.half, h0, z0); var ax = px, ay = py; pr(o.x + o.half, h0, z0); var bx = px, by = py;
  pr(o.x + o.half, h1, z1); var cx2 = px, cy2 = py; pr(o.x - o.half, h1, z1); var dx = px, dy = py, ds = ps;
  var kant = donker ? '#6f918b' : '#9fc4c3';
  pr(o.x - o.half, g0, z0); var lx0 = px, ly0 = py; pr(o.x - o.half, g1, z1); vierhoek(ax, ay, dx, dy, px, py, lx0, ly0, kant);
  pr(o.x + o.half, g0, z0); lx0 = px; ly0 = py; pr(o.x + o.half, g1, z1); vierhoek(bx, by, cx2, cy2, px, py, lx0, ly0, kant);
  vierhoek(ax, ay + 1, bx, by + 1, cx2, cy2, dx, dy, rgb(meng(K.pisteA, donker ? [120, 170, 164] : [173, 214, 214], 0.2 + t1 * 0.6)));
  if (t1 > 0.999) { c.strokeStyle = '#ff8d90'; c.lineWidth = Math.max(2, 7 * ds); c.lineCap = 'round'; c.beginPath(); c.moveTo(dx, dy); c.lineTo(cx2, cy2); c.stroke(); }
}
function tekenRail(o, za, zb) {
  if (o.soort === 'lift') return;
  var a = Math.max(o.z0, za, cam.z + 14), b = Math.min(o.z1, zb); if (b <= a) return;
  pr(o.x, railY(o, a), a); var x1 = px, y1 = py, s1 = ps; pr(o.x, railY(o, b), b);
  c.lineCap = 'butt'; c.strokeStyle = '#17332c'; c.lineWidth = Math.max(1.5, 9 * s1); c.beginPath(); c.moveTo(x1, y1 + 3 * s1); c.lineTo(px, py + 3 * ps); c.stroke();
  c.strokeStyle = '#ff8d90'; c.lineWidth = Math.max(1.5, 7 * s1); c.beginPath(); c.moveTo(x1, y1); c.lineTo(px, py); c.stroke();
  var pz = Math.ceil(a / 140) * 140;
  if (pz < b) { pr(o.x, railY(o, pz), pz); var tx = px, ty = py, ts = ps; pr(o.x, hoogte(pz), pz); c.strokeStyle = '#17332c'; c.lineWidth = Math.max(1, 5 * ts); c.beginPath(); c.moveTo(tx, ty); c.lineTo(px, py); c.stroke(); }
}
function tekenHut(o, K) {
  var z = o.z, m = cx(z), g = hoogte(z);
  pr(m - HALF - 30, g, z); var lx = px, ly = py, s = ps; pr(m + HALF + 30, g, z); var rx = px;
  var ph = 250 * s;
  c.fillStyle = '#5b4636'; c.fillRect(lx - 7 * s, ly - ph, 14 * s, ph); c.fillRect(rx - 7 * s, ly - ph, 14 * s, ph);
  c.fillStyle = '#1f5f4e'; c.fillRect(lx, ly - ph, rx - lx, 62 * s);
  c.fillStyle = '#ff8d90'; c.fillRect(lx, ly - ph + 62 * s, rx - lx, 7 * s);
  c.fillStyle = '#f6f0e6'; c.font = '800 ' + Math.max(8, 40 * s) + 'px Inter,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('BERGHUT', (lx + rx) / 2, ly - ph + 32 * s);
  // de hut zelf, naast de piste
  var hx = rx + 190 * s, b = 230 * s, h = 130 * s;
  c.fillStyle = '#7a5a43'; c.fillRect(hx - b / 2, ly - h, b, h);
  c.fillStyle = '#5b4636'; for (var i = 1; i < 5; i++) c.fillRect(hx - b / 2, ly - h + i * h / 5, b, 2 * s);
  c.fillStyle = K.sneeuw; c.beginPath(); c.moveTo(hx - b * 0.62, ly - h + 6 * s); c.lineTo(hx, ly - h - 90 * s); c.lineTo(hx + b * 0.62, ly - h + 6 * s); c.closePath(); c.fill();
  c.fillStyle = '#f7c95c'; c.fillRect(hx - 60 * s, ly - h * 0.7, 42 * s, 42 * s); c.fillStyle = '#3d2c22'; c.fillRect(hx + 20 * s, ly - h * 0.62, 46 * s, h * 0.62);
}

// De snowboarder: een skelet in 3D dat meedraait met yaw (draaien), pitch (flip) en lean (sturen).
var J = {};
function gewricht(naam, x, y, z, lijfPitch) {
  if (gl) { x *= RS; z *= RS; y *= RS; }
  // lean om de lengte-as van het board, dan pitch om heuphoogte, dan yaw
  var cl = Math.cos(R.lean), sl = Math.sin(R.lean);
  var x1 = x * cl + y * sl, y1 = -x * sl + y * cl;
  var draai = gl ? 34 * RS : 34, cp = Math.cos(lijfPitch), sp = Math.sin(lijfPitch), yy = y1 - draai;
  var z2 = z * cp - yy * sp, y2 = draai + yy * cp + z * sp;
  var yw = (R.hoek || 0) + R.yaw + (R.switch ? Math.PI : 0) + (R.rail || !R.grond ? 0 : -R.lean * 0.12), cy = Math.cos(yw), sy = Math.sin(yw);
  var x3 = x1 * cy + z2 * sy, z3 = -x1 * sy + z2 * cy;
  if (gl) { J[naam] = { X: R.x + x3, Y: R.y + y2 + 2, Z: R.z + z3 }; return; }
  pr(R.x + x3, R.y + y2 + 2, R.z + z3);
  J[naam] = { x: px, y: py, s: ps, d: R.z + z3 };
}
function onder(x, y, z, hoek) {      // benen en board kantelen om de heup (voor grabs)
  var ch = Math.cos(hoek), sh = Math.sin(hoek), yy = y - 46;
  return [x, 46 + yy * ch + z * sh, z * ch - yy * sh];
}
function tekenRijder() {
  var hurk = klem(R.hurk, 0, 1), g = R.grabNu, been = 0, lp = R.pitch;
  if (g === 'indy') hurk = 0.85; else if (g === 'method') { hurk = 0.6; been = -0.75; } else if (g === 'raket') { hurk = 0.1; been = 0.8; }
  var heup = 46 - hurk * 16, romp = 30 - hurk * 4, a;
  function o(naam, x, y, z) { a = onder(x, y * (heup / 46), z, been); gewricht(naam, a[0], a[1] + (46 - heup) * 0, a[2], lp); }
  o('neus', 0, 3, 40); o('staart', 0, 3, -40); o('voetV', 0, 7, 17); o('voetA', 0, 7, -17);
  o('knieV', 9, 27, 15); o('knieA', 9, 27, -15);
  gewricht('heup', 2, heup, 0, lp); gewricht('nek', 3 + hurk * 6, heup + romp, 1, lp);
  gewricht('schV', 3 + hurk * 6, heup + romp - 3, 11, lp); gewricht('schA', 3 + hurk * 6, heup + romp - 3, -11, lp);
  gewricht('hoofd', 4 + hurk * 8, heup + romp + 13, 2, lp);
  var zwaai = R.grond ? Math.sin(spel.tijd * 3) * 2 : 8;
  var hv = [12, heup + 14 + zwaai, 32], ha = [12, heup + 14 - zwaai, -32];
  if (g === 'indy') { a = onder(11, 5, 0, been); ha = [a[0], a[1] * (heup / 46) + 3, a[2]]; }
  if (g === 'method') { a = onder(-11, 5, 10, been); hv = [a[0], a[1], a[2]]; ha = [10, heup + 34, -26]; }
  if (g === 'raket') { a = onder(4, 5, 36, been); hv = [a[0], a[1], a[2]]; ha = [a[0] - 6, a[1], a[2] - 6]; }
  if (R.val > 0) { hv = [20, heup + 40, 30]; ha = [-16, heup + 38, -30]; }
  gewricht('handV', hv[0], hv[1], hv[2], lp); gewricht('handA', ha[0], ha[1], ha[2], lp);

  var s = J.heup.s;
  var delen = [
    ['staart', 'neus', 11, '#2f8f86', 'board'],
    ['voetA', 'knieA', 9, '#17332c'], ['knieA', 'heup', 10, '#17332c'],
    ['voetV', 'knieV', 9, '#1c3d35'], ['knieV', 'heup', 10, '#1c3d35'],
    ['heup', 'nek', 17, '#e5565c'],
    ['schA', 'handA', 7, '#b44147'], ['schV', 'handV', 7, '#e5565c']
  ];
  delen.forEach(function (d) { d.diep = (J[d[0]].d + J[d[1]].d) / 2; });
  delen.push({ hoofd: true, diep: J.hoofd.d });
  delen.sort(function (p, q) { return q.diep - p.diep; });
  c.lineCap = 'round';
  delen.forEach(function (d) {
    if (d.hoofd) {
      var h = J.hoofd; c.fillStyle = '#17332c'; c.beginPath(); c.arc(h.x, h.y, 10.5 * s, 0, TAU); c.fill();
      c.strokeStyle = '#ff8d90'; c.lineWidth = 3.4 * s; c.beginPath(); c.arc(h.x, h.y, 8.2 * s, -0.5, 0.9); c.stroke();
      return;
    }
    var p = J[d[0]], q = J[d[1]];
    c.strokeStyle = d[3]; c.lineWidth = Math.max(1.5, d[2] * s); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke();
    if (d[4]) { c.strokeStyle = '#f6f0e6'; c.lineWidth = Math.max(1, 2.4 * s); c.beginPath(); c.moveTo(mix(p.x, q.x, 0.3), mix(p.y, q.y, 0.3)); c.lineTo(mix(p.x, q.x, 0.7), mix(p.y, q.y, 0.7)); c.stroke(); }
  });
  c.fillStyle = '#f6f0e6'; [J.handV, J.handA].forEach(function (h) { c.beginPath(); c.arc(h.x, h.y, 4.2 * s, 0, TAU); c.fill(); });
}

function teken(t) {
  if (gl) { teken3(t); return; }
  var K = donker ? KLEUR.nacht : KLEUR.dag, i, o, n;
  c.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (schud > 0) c.translate((Math.random() - 0.5) * 14 * schud, (Math.random() - 0.5) * 14 * schud);
  tekenAchtergrond(K);

  var i0 = Math.floor(cam.z / STAP), VER = 54, bak = {};
  function leg(z, f) { var k = Math.floor(z / STAP); (bak[k] || (bak[k] = [])).push({ z: z, f: f }); }
  var zMax = cam.z + VER * STAP;
  W.munten.forEach(function (m) { if (!m.weg && m.z > cam.z + 20 && m.z < zMax) leg(m.z, function () { pr(m.x, hoogte(m.z) + m.y, m.z); tekenMunt(px, py, ps, t * 4 + m.z * 0.01); }); });
  W.rotsen.forEach(function (m) { if (m.z > cam.z + 20 && m.z < zMax) leg(m.z, function () { pr(m.x, hoogte(m.z), m.z); tekenRots(px, py, ps, K); }); });
  W.bomen.forEach(function (m) { if (m.z > cam.z + 20 && m.z < zMax) leg(m.z, function () { pr(m.x, hoogte(m.z), m.z); tekenBoom(px, py, ps, m.z, K); }); });
  W.hutten.forEach(function (m) { if (m.z > cam.z + 20 && m.z < zMax) leg(m.z, function () { tekenHut(m, K); }); });
  if (staat !== 'stof' && staat !== 'start') leg(R.z, function () {
    var gy = grond(R.x, R.z), alt = R.y - gy; pr(R.x, gy + 1, R.z);
    c.fillStyle = 'rgba(23,51,44,' + (0.24 * (1 - klem(alt / 420, 0, 0.7))).toFixed(3) + ')';
    c.beginPath(); c.ellipse(px, py, 44 * ps * (1 - klem(alt / 600, 0, 0.5)), 12 * ps, 0, 0, TAU); c.fill();
    if (!(R.veilig > 0 && R.val <= 0 && (t * 10 | 0) % 2)) tekenRijder();
  });

  for (i = i0 + VER; i > i0; i--) {
    var za = i * STAP, zb = za + STAP; if (za - cam.z < 14) za = cam.z + 14; if (zb <= za) continue;
    var ha = hoogte(za), hb = hoogte(zb), ma = cx(za), mb = cx(zb);
    var mist = klem((za - cam.z - 1500) / 1500, 0, 0.8), streep = (i & 1);
    var helling = klem(1 + (hb - ha) * 0.012, 0.86, 1.08);
    pr(ma - 3000, ha, za); var y1 = py, s1 = ps, lx1 = px; pr(mb - 3000, hb, zb); var y2 = py, lx2 = px;
    pr(ma + 3000, ha, za); var rx1 = px; pr(mb + 3000, hb, zb); var rx2 = px;
    vierhoek(lx1, y1 + 1, rx1, y1 + 1, rx2, y2, lx2, y2, rgb(meng(licht(K.naast, helling), K.nevel, mist)));
    pr(ma - HALF, ha, za); var a1 = px; pr(ma + HALF, ha, za); var b1 = px; pr(mb - HALF, hb, zb); var a2 = px; pr(mb + HALF, hb, zb); var b2 = px;
    vierhoek(a1, y1 + 1, b1, y1 + 1, b2, y2, a2, y2, rgb(meng(licht(streep ? K.pisteA : K.pisteB, helling), K.nevel, mist)));
    // pistepaaltjes
    if (i % 5 === 0 && mist < 0.9) { c.fillStyle = (i % 10 === 0) ? '#ff8d90' : '#2f8f86'; var ph = 46 * s1; c.fillRect(a1 - 3 * s1, y1 - ph, 5 * s1, ph); c.fillRect(b1 - 2 * s1, y1 - ph, 5 * s1, ph); }
    // bos langs de piste
    for (n = 0; n < 2; n++) {
      var hsh = hash(i * 2 + n), kant = n ? 1 : -1, bx = ma + kant * (HALF + 110 + hsh * 620);
      if (hash(i * 7 + n) < 0.7 && za - cam.z > 60) { pr(bx, ha, za); c.globalAlpha = 1 - mist * 0.75; tekenBoom(px, py, ps, i * 2 + n, K); c.globalAlpha = 1; }
    }
    W.schansen.forEach(function (sc) { if (sc.z + sc.len > za && sc.z < zb) tekenSchans(sc, K, za, zb); });
    W.rails.forEach(function (rl) { if (rl.z1 > za && rl.z0 < zb) tekenRail(rl, za, zb); });
    o = bak[i]; if (o) { o.sort(function (p, q) { return q.z - p.z; }); for (n = 0; n < o.length; n++) o[n].f(); }
  }
  // sneeuwstof en vonken
  for (i = 0; i < deeltjes.length; i++) {
    var d = deeltjes[i]; if (d.z - cam.z < 20) continue; pr(d.x, d.y, d.z);
    c.globalAlpha = (1 - d.t / d.leef) * (d.vonk ? 1 : 0.8); c.fillStyle = d.vonk ? '#f7c95c' : (donker ? '#e2eeec' : '#cfe3e3');
    c.beginPath(); c.arc(px, py, d.r * ps, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
  // vallende sneeuw die voorbij vliegt
  if (!minderBeweging) {
    c.fillStyle = donker ? 'rgba(246,240,230,.7)' : 'rgba(255,255,255,.9)';
    var vaart = staat === 'spel' ? R.v / 1000 : 0.3;
    for (i = 0; i < 34; i++) {
      var u = (hash(i) + t * (0.25 + hash(i + 9) * 0.3) * vaart) % 1, hoek = hash(i + 20) * TAU, afst = u * u * Math.max(BR, HG) * 0.75;
      c.globalAlpha = u * 0.8; c.beginPath(); c.arc(BR / 2 + Math.cos(hoek) * afst, HY + Math.sin(hoek) * afst * 0.8, 1 + u * 2.4, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- HUD
var hudOud = {};
function zet(id, waarde) { if (hudOud[id] !== waarde) { hudOud[id] = waarde; $(id).textContent = waarde; } }
function hud() {
  zet('hScore', String(Math.round(spel.score))); zet('hMunt', String(ST.munten)); zet('hAfstand', String(Math.round(R.z / METER))); zet('hSnel', String(Math.round(R.v / METER * 3.6 / 5) * 5));
  var vh = W.hutten.filter(function (o) { return !o.klaar; })[0], hz = vh ? vh.z : W.hutZ + 400, nog = Math.max(0, Math.round((hz - 420 - R.z) / METER / 10) * 10);
  if (data.vragen) { var sec = Math.max(0, Math.ceil(INST.vraagElke - spel.vraagKlok)); zet('hHut', sec > 0 ? 'vragen over ' + Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) : 'vragen!'); }
  else zet('hHut', nog > 0 ? 'berghut over ' + nog + ' m' : 'berghut!');
  var bo = Math.round(spel.boost); if (hudOud.bo !== bo) { hudOud.bo = bo; $('hBoost').style.transform = 'scaleX(' + (bo / 100) + ')'; $('kBoost').classList.toggle('leeg', bo < 3); }
  var e = Math.round(klem(spel.energie, 0, 100));
  if (hudOud.e !== e) { hudOud.e = e; $('hEnergieBalk').style.transform = 'scaleX(' + (e / 100) + ')'; $('hEnergie').setAttribute('aria-valuenow', e); $('hEnergie').classList.toggle('laag', e < 25); }
  if (hudOud.c !== spel.combo) { hudOud.c = spel.combo; $('hCombo').hidden = spel.combo < 2; $('hComboN').textContent = spel.combo; }
}
var trickKlok = 0, tipKlok = 0;
function toonTrick(naam, onder, fout) {
  var el = $('trick'); el.textContent = naam;
  if (onder) { var sm = document.createElement('small'); sm.textContent = onder; el.appendChild(sm); }
  el.style.color = fout ? '#ffd9da' : '#fff'; el.classList.add('zie');
  clearTimeout(trickKlok); trickKlok = setTimeout(function () { el.classList.remove('zie'); }, 1700);
}
function tip(sleutel, tekst) {
  if (sleutel) { if (spel.tips[sleutel]) return; spel.tips[sleutel] = 1; }
  var el = $('tip'); el.textContent = tekst; el.classList.add('zie');
  clearTimeout(tipKlok); tipKlok = setTimeout(function () { el.classList.remove('zie'); }, 3200);
}

// ---------------------------------------------------------------- vragen bij de berghut
var hut = { lijst: [], i: 0, fout: 0 };
function schud4(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function kiesVragen(n) {
  var sd = setData(SET.id), pool = [];
  SET.vragen.forEach(function (v, i) { if ((!HOOFDSTUK || v.h === HOOFDSTUK) && !spel.gehad[i]) pool.push(i); });
  if (pool.length < n) { spel.gehad = {}; pool = []; SET.vragen.forEach(function (v, i) { if (!HOOFDSTUK || v.h === HOOFDSTUK) pool.push(i); }); }
  // eerst vragen die fout gingen, dan vragen die je het minst hebt gezien
  pool.sort(function (a, b) { return ((sd.fout[a] ? -2 : 0) + (sd.gezien[a] || 0) + Math.random() * 0.9) - ((sd.fout[b] ? -2 : 0) + (sd.gezien[b] || 0) + Math.random() * 0.9); });
  return pool.slice(0, n);
}
function toon(id) { ['schermStof', 'schermStart', 'schermVraag', 'schermPauze', 'schermEind'].forEach(function (s) { $(s).hidden = s !== id; }); $('hud').hidden = !(staat === 'spel' || staat === 'vraag' || staat === 'pauze'); }
function vragenStart() {
  staat = 'vraag'; losAlles(); muziekDemp(); hut.lijst = kiesVragen(INST.vragenPerHut); hut.i = 0; hut.fout = 0;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
function vraagToon() {
  var idx = hut.lijst[hut.i], v = SET.vragen[idx];
  $('vKop').textContent = 'Berghut · vraag ' + (hut.i + 1) + ' van ' + hut.lijst.length;
  $('vVraag').textContent = v.vraag; $('vNa').hidden = true;
  var doos = $('vOpties'); doos.textContent = '';
  schud4([v.goed].concat(v.fout)).forEach(function (tekst) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'optie'; b.dataset.tekst = tekst;
    var nr = document.createElement('span'); nr.className = 'nr'; nr.setAttribute('aria-hidden', 'true'); nr.textContent = doos.children.length + 1; b.appendChild(nr); b.appendChild(document.createTextNode(tekst));
    b.addEventListener('click', function () { antwoord(b, tekst === v.goed, v, idx); });
    doos.appendChild(b);
  });
  $('vVraag').focus();
}
function antwoord(knop, goed, v, idx) {
  var sd = setData(SET.id);
  Array.prototype.forEach.call($('vOpties').children, function (b) { b.disabled = true; if (b.dataset.tekst === v.goed) b.classList.add('goed'); });
  spel.gehad[idx] = 1; sd.gezien[idx] = (sd.gezien[idx] || 0) + 1; spel.vragen++;
  var o = $('vOordeel');
  if (goed) {
    spel.goed++; ST.goed++; delete sd.fout[idx];
    spel.energie = Math.min(100, spel.energie + INST.energiePerGoed); spel.score += INST.puntenPerGoed;
    o.textContent = 'Goed! +' + INST.energiePerGoed + ' energie'; o.className = 'oordeel goed'; $('vUitleg').textContent = '';
    piep(660, 0.15, 'sine', 0.07, 990);
  } else {
    knop.classList.add('fout'); sd.fout[idx] = 1; hut.fout++; spel.fouten.push(idx);
    o.textContent = 'Juiste antwoord: ' + v.goed; o.className = 'oordeel fout'; $('vUitleg').textContent = v.uitleg || '';
    piep(200, 0.25, 'triangle', 0.07, 140);
  }
  bewaar(); hud();
  $('bVerder').textContent = hut.i + 1 < hut.lijst.length ? 'Volgende vraag' : 'Terug de piste op';
  $('vNa').hidden = false; $('bVerder').focus();
}
$('bVerder').addEventListener('click', function () {
  hut.i++;
  if (hut.i < hut.lijst.length) { vraagToon(); return; }
  spel.foutloosRij = hut.fout ? 0 : spel.foutloosRij + 1; ST.foutloos = Math.max(ST.foutloos, spel.foutloosRij);
  spel.etappe++; staat = 'spel'; R.veilig = 1.2; laatste = 0; toon(''); cv.focus(); muziekOpen(); tip('', 'Etappe ' + spel.etappe + '. Het gaat steeds sneller!');
});

// ---------------------------------------------------------------- schermen
function lijstOpdr(el, lijst, nieuw) {
  el.textContent = '';
  lijst.forEach(function (o) { var li = document.createElement('li'); li.textContent = o.t; if (data.opdr[o.id]) li.className = 'klaar' + (nieuw && nieuw.indexOf(o.id) >= 0 ? ' nieuw' : ''); el.appendChild(li); });
}
function startScherm() {
  staat = 'start'; var sd = setData(SET.id);
  $('sVak').textContent = SET.vak; $('sTitel').textContent = SET.titel; $('sCheck').hidden = !!SET.gecontroleerd;
  $('sRecord').textContent = sd.best; $('sRitten').textContent = sd.ritten; $('sOpdr').textContent = aantalOpdrKlaar() + '/' + OPDRACHTEN.length;
  $('sNiveau').textContent = niveauNu(); lijstOpdr($('sOpdrLijst'), opdrachtenNu());
  var fs = $('sHoofdstukken'), hs = [];
  SET.vragen.forEach(function (v) { if (v.h && hs.indexOf(v.h) < 0) hs.push(v.h); });
  while (fs.children.length > 1) fs.removeChild(fs.lastChild);
  [''].concat(hs.length > 1 ? hs : []).forEach(function (h) {
    var l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
    i.type = 'radio'; i.name = 'hoofdstuk'; i.value = h; i.checked = h === HOOFDSTUK; s.textContent = h || 'Alles';
    i.addEventListener('change', function () { HOOFDSTUK = h; }); l.appendChild(i); l.appendChild(s); fs.appendChild(l);
  });
  fs.hidden = hs.length < 2;
  $('sGeluid').checked = data.geluid; $('sMuziek').checked = data.muziek; $('sVragen').checked = data.vragen;
  toon('schermStart');
}
function start() { muziekStart(); ritNieuw(); staat = 'spel'; hudOud = {}; laatste = 0; toon(''); hud(); tip('begin', aanraak ? 'Houd links of rechts van je snowboarder vast om te sturen. Veeg omhoog om te springen!' : 'Stuur met Links en Rechts. Pak de munten!'); cv.focus(); }
function einde(reden) {
  staat = 'eind'; losAlles(); muziekStop();
  var sd = setData(SET.id), score = Math.round(spel.score), record = score > sd.best && score > 0;
  sd.ritten++; if (record) sd.best = score; bewaar();
  $('eBoven').textContent = reden || 'Rit klaar'; $('eScore').textContent = score + ' punten';
  $('eRecord').textContent = record ? 'Nieuw record!' : 'Je record is ' + sd.best + ' punten.';
  $('eAfstand').textContent = Math.round(R.z / METER); $('eVragen').textContent = spel.goed + '/' + spel.vragen; $('eSprong').textContent = ST.sprong;
  var n = niveauNu(), getoond = OPDRACHTEN.filter(function (o) { return spel.nieuwKlaar.indexOf(o.id) >= 0 || o.n === n; });
  lijstOpdr($('eOpdr'), getoond, spel.nieuwKlaar);
  var fl = $('eFout'); fl.textContent = ''; var gezien = {};
  spel.fouten.forEach(function (idx) {
    if (gezien[idx]) return; gezien[idx] = 1; var v = SET.vragen[idx], li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = v.vraag; s.textContent = 'Juiste antwoord: ' + v.goed; li.appendChild(b); li.appendChild(s); fl.appendChild(li);
  });
  $('eFoutBlok').hidden = !spel.fouten.length;
  toon('schermEind'); $('eScore').focus();
}

function stofScherm() {
  staat = 'stof'; var doos = $('stofLijst'); doos.textContent = '';
  (window.SNOW_SETS || []).forEach(function (s) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'stof';
    var l = document.createElement('div'), t = document.createElement('b'), o = document.createElement('span'), a = document.createElement('i');
    t.textContent = s.titel; o.textContent = s.vak; a.textContent = s.aantal + ' vragen'; l.appendChild(t); l.appendChild(o); b.appendChild(l); b.appendChild(a);
    b.addEventListener('click', function () { laadSet(s.id, true); }); doos.appendChild(b);
  });
  if (!(window.SNOW_SETS || []).length) { $('stofFout').textContent = 'De vragen konden niet laden. Probeer het later opnieuw.'; $('stofFout').hidden = false; }
  toon('schermStof');
}
function laadSet(id, zetAdres) {
  if (!/^[a-z0-9]+$/.test(id)) { stofScherm(); return; }
  var s = document.createElement('script'); s.src = 'vragen/' + id + '.js?v=20261212c';
  s.onload = function () {
    if (!window.SNOW_SET || window.SNOW_SET.id !== id || !window.SNOW_SET.vragen.length) { s.onerror(); return; }
    SET = window.SNOW_SET; HOOFDSTUK = '';
    if (zetAdres) { try { history.replaceState(null, '', '?set=' + id); } catch (e) {} }
    startScherm();
  };
  s.onerror = function () { stofScherm(); $('stofFout').textContent = 'Deze vragen konden niet laden. Kies een andere set of probeer het later opnieuw.'; $('stofFout').hidden = false; };
  document.head.appendChild(s);
}

// tabbladen op het startscherm
var TABS = [['tabOpdr', 'pOpdr'], ['tabUitleg', 'pUitleg'], ['tabTricks', 'pTricks']];
TABS.forEach(function (p) { $(p[0]).addEventListener('click', function () { TABS.forEach(function (q) { var aan = q === p; $(q[0]).setAttribute('aria-selected', aan ? 'true' : 'false'); $(q[1]).hidden = !aan; }); }); });

$('bStart').addEventListener('click', start);
$('bOpnieuw').addEventListener('click', start);
$('bNaarStart').addEventListener('click', startScherm);
$('bAndereStof').addEventListener('click', function () { try { history.replaceState(null, '', location.pathname); } catch (e) {} stofScherm(); });
$('sGeluid').addEventListener('change', function () { data.geluid = this.checked; bewaar(); piep(660, 0.12, 'sine', 0.06); });
function pauze() { if (staat !== 'spel') return; staat = 'pauze'; losAlles(); muziekDemp(); $('pMuziek').checked = data.muziek; toon('schermPauze'); $('bDoor').focus(); }
$('bPauze').addEventListener('click', pauze);
$('bDoor').addEventListener('click', function () { if (document.activeElement) document.activeElement.blur(); staat = 'spel'; laatste = 0; toon(''); cv.focus(); muziekOpen(); });
function zetMuziek(aan) { data.muziek = aan; bewaar(); $('sMuziek').checked = aan; $('pMuziek').checked = aan; if (!aan) muziekStop(); else if (staat === 'spel') muziekStart(); else if (staat === 'pauze') { muziekStart(); muziekDemp(); } }
$('sMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('sVragen').addEventListener('change', function () { data.vragen = this.checked; data.vragenZelf = true; data.vragenZelfNu = true; bewaar(); hudOud = {}; });
$('pMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('bStop').addEventListener('click', function () { einde('Rit gestopt'); });
document.addEventListener('visibilitychange', function () { if (document.hidden) { pauze(); if (MZ.ctx) try { MZ.ctx.suspend(); } catch (e) {} } else if (MZ.ctx) { try { MZ.ctx.resume(); } catch (e) {} } });

// ---------------------------------------------------------------- besturing
var aanraak = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
var KNOPPEN = { kBoost: 'boost', kLinks: 'l', kRechts: 'r', kSpring: 'spring', kFlip: 'flip', kIndy: 'indy', kMethod: 'method' };
function druk(naam, aan) { if (aan && naam === 'spring' && !toets.spring) springBuffer = 0.14; toets[naam] = aan; }
function losAlles() { vingers = {}; veeg = {}; if (typeof kompasZet === 'function') { kompasOud = 'x'; kompasEl.classList.remove('zie'); railTikEl.classList.remove('zie'); } Object.keys(toets).forEach(function (k) { toets[k] = false; }); Object.keys(KNOPPEN).forEach(function (id) { $(id).classList.remove('aan'); }); }
Object.keys(KNOPPEN).forEach(function (id) {
  var el = $(id), naam = KNOPPEN[id];
  function aan(e) { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('aan'); druk(naam, true); }
  function uit(e) { e.preventDefault(); el.classList.remove('aan'); druk(naam, false); }
  el.addEventListener('pointerdown', aan); el.addEventListener('pointerup', uit); el.addEventListener('pointercancel', uit); el.addEventListener('lostpointercapture', uit);
  el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); druk(naam, true); } });
  el.addEventListener('keyup', function (e) { if (e.key === 'Enter') { e.preventDefault(); druk(naam, false); } });
});
var KAART = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ' ': 'spring', ArrowUp: 'spring', w: 'spring', W: 'spring', f: 'flip', F: 'flip', ArrowDown: 'flip', z: 'indy', Z: 'indy', x: 'method', X: 'method', Shift: 'boost', b: 'boost', B: 'boost' };
window.addEventListener('keydown', function (e) {
  var bezig = document.activeElement && /^(BUTTON|INPUT|A)$/.test(document.activeElement.tagName);
  if (staat === 'vraag' && /^[1-4]$/.test(e.key) && $('vNa').hidden) { var o = $('vOpties').children[+e.key - 1]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
  if (staat === 'vraag' && e.key === 'Enter' && !$('vNa').hidden && document.activeElement !== $('bVerder')) { e.preventDefault(); $('bVerder').click(); return; }
  if ((staat === 'start' || staat === 'eind') && e.key === 'Enter' && !bezig) { e.preventDefault(); start(); return; }
  if (staat === 'pauze' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { e.preventDefault(); $('bDoor').click(); return; }
  if (staat === 'spel' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { pauze(); return; }
  if (staat !== 'spel' || !KAART[e.key] || e.repeat) { if (staat === 'spel' && KAART[e.key]) e.preventDefault(); return; }
  e.preventDefault(); druk(KAART[e.key], true);
});
window.addEventListener('keyup', function (e) { if (KAART[e.key]) druk(KAART[e.key], false); });
cv.tabIndex = -1;
// iPad: tik (en houd vast) links of rechts van je snowboarder om die kant op te sturen
var vingers = {}, veeg = {};
function vingerKant() { var l = false, r = false; Object.keys(vingers).forEach(function (k) { if (vingers[k] === 'l') l = true; else r = true; }); toets.vl = l; toets.vr = r; $('kLinks').classList.toggle('aan', l); $('kRechts').classList.toggle('aan', r); }
function vingerNeer(e) {
  if (staat !== 'spel') return;
  e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  if (R.rail) { springBuffer = 0.14; veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: true }; return; }   // op een rail of de kabel: tik = eraf springen
  veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: false };
  vingers[e.pointerId] = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; vingerKant();
}
// vegen = vette tricks: omhoog springen (op de grond) of flip (in de lucht), opzij 360, omlaag grab
function tijdTotLanden() { var sh = Math.sin(R.hoek), ch = Math.cos(R.hoek), g = Math.max(grond(R.x, R.z), grond(R.x + R.v * sh * 0.35, R.z + R.v * ch * 0.35)), h = Math.max(0, R.y - g); /* let op een bult vlak voor je */ return (R.vy + Math.sqrt(Math.max(0, R.vy * R.vy + 2 * GL * h))) / GL; }
function veegTrick(r) {
  if (staat !== 'spel' || R.val > 0) return;
  var laag = !R.grond && !R.rail && R.y - grond(R.x, R.z) < 45 && P.lucht < 0.3 && R.vy < 250;   // een hobbeltje telt als grond
  if (R.grond || R.rail || laag) {
    if (r !== 'op' && r !== 'corkL' && r !== 'corkR') return;
    if (laag) { P.wasSwitch = R.switch; opstijgen(Math.max(R.vy, 0) + 660); stuif(6, 160, 0); piep(300, 0.1, 'square', 0.04, 520); }
    else springBuffer = 0.14;
    return;
  }
  // alleen een trick erbij als die nog voor de landing af kan: zo land je altijd recht
  var tijd = tijdTotLanden() - 0.1;
  if (r === 'op') { if (((R.autoPitch || 0) + TAU) / tijd > 21) return veegTeLaat(); R.autoPitch = (R.autoPitch || 0) + TAU; }
  else if (r === 'links' || r === 'rechts') {
    var nieuw = (R.autoYaw || 0) + (r === 'rechts' ? TAU : -TAU);
    if (Math.abs(nieuw) / tijd > 23) return veegTeLaat();
    R.autoYaw = nieuw;
  }
  else if (r === 'corkL' || r === 'corkR') {
    var ny = (R.autoYaw || 0) + (r === 'corkR' ? TAU : -TAU), np = (R.autoPitch || 0) + TAU;
    if (Math.abs(ny) / tijd > 23 || np / tijd > 21) return veegTeLaat();
    R.autoYaw = ny; R.autoPitch = np;
  }
  else if (r === 'neer') { R.autoGrabSoort = R.autoGrab > 0 ? (R.autoGrabSoort === 'indy' ? 'method' : 'raket') : 'indy'; R.autoGrab = 0.85; }
  piep(r === 'neer' ? 520 : 610, 0.05, 'sine', 0.035, r === 'neer' ? 420 : 820);
  if (!spel.tips.veeg2) tip('veeg2', 'Veeg vaker voor een dubbele trick!');
}
function veegTeLaat() { piep(200, 0.06, 'triangle', 0.03); if (!spel.tips.telaat) tip('telaat', 'Te laat voor nog een trick. Veeg vroeg in je sprong!'); }
function vingerBeweeg(e) {
  var v = veeg[e.pointerId];
  if (v && !v.klaar) {
    var dx = e.clientX - v.x, dy = e.clientY - v.y, d = Math.sqrt(dx * dx + dy * dy);
    var nu = performance.now();
    if (nu - v.t > 600) { v.x = e.clientX; v.y = e.clientY; v.t = nu; }    // langzaam schuiven is geen veeg
    else if (d > 45) {
      v.klaar = true; delete vingers[e.pointerId]; vingerKant();
      var schuin = dy < 0 && Math.abs(dx) > Math.abs(dy) * 0.5 && Math.abs(dy) > Math.abs(dx) * 0.5;
      veegTrick(schuin ? (dx < 0 ? 'corkL' : 'corkR') : Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 'op' : 'neer') : (dx < 0 ? 'links' : 'rechts'));
      return;
    }
  }
  if (vingers[e.pointerId]) { var k = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; if (k !== vingers[e.pointerId]) { vingers[e.pointerId] = k; vingerKant(); } }
}
function vingerOp(e) { delete veeg[e.pointerId]; if (vingers[e.pointerId]) { delete vingers[e.pointerId]; vingerKant(); } }
cv.addEventListener('pointerdown', vingerNeer); cv.addEventListener('pointermove', vingerBeweeg);
cv.addEventListener('pointerup', vingerOp); cv.addEventListener('pointercancel', vingerOp); cv.addEventListener('lostpointercapture', vingerOp);
cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });

// trick-kompas (alleen op een aanraakscherm): in een echte sprong de pijlen tonen, op een rail "tik om eraf te springen"
var kompasOud = '', kompasEl = $('kompas'), railTikEl = $('railTik');
function kompasZet() {
  var nu = '';
  if (aanraak && staat === 'spel' && R.val <= 0) {
    if (R.rail) nu = 'rail';
    else if (!R.grond && P.lucht > 0.12 && (R.y - grond(R.x, R.z) > 55 || R.autoYaw || R.autoPitch) && tijdTotLanden() > 0.3) nu = 'lucht';
  }
  if (nu === kompasOud) return;
  kompasOud = nu; kompasEl.classList.toggle('zie', nu === 'lucht'); railTikEl.classList.toggle('zie', nu === 'rail');
}

// ---------------------------------------------------------------- lus
var laatste = 0;
function lus(nu) {
  var t = nu / 1000, dt = laatste ? Math.min(0.05, t - laatste) : 0.016; laatste = t;
  if (staat === 'spel') {
    var n = dt > 0.02 ? 2 : 1; for (var i = 0; i < n && staat === 'spel'; i++) stap(dt / n);
    R.camHoek += ((R.rail ? 0 : R.hoek * 0.5) - R.camHoek) * Math.min(1, dt * 3);
    cam.z = R.z - CAMD * Math.cos(R.camHoek);
    cam.x += ((R.x - CAMD * Math.sin(R.camHoek)) - cam.x) * Math.min(1, dt * 7);
    var hc = Math.max(hoogte(cam.z), hoogte(R.z) + 40);
    cam.y += (hc + CAMH + Math.max(0, R.y - grond(R.x, R.z)) * 0.65 - cam.y) * Math.min(1, dt * 7);
    hud(); kompasZet();
  } else if (staat === 'stof' || staat === 'start' || staat === 'eind') {      // rustig doorglijden achter het menu
    if (!minderBeweging) cam.z += 240 * dt;
    cam.x += (cx(cam.z + 500) - cam.x) * Math.min(1, dt * 2); cam.y += (hoogte(cam.z + CAMD) + CAMH - cam.y) * Math.min(1, dt * 3);
    genereer(cam.z + 6000);
  }
  teken(t);
  requestAnimationFrame(lus);
}

// ---------------------------------------------------------------- begin
wereldNieuw(); genereer(6000);
var gekozen = (location.search.match(/[?&]set=([a-z0-9]+)/) || [])[1];
if (gekozen) laadSet(gekozen, false); else stofScherm();
requestAnimationFrame(lus);
window.__poederrit = { MZ: MZ, mzStap: mzStap, R: function () { return R; }, spel: function () { return spel; }, ST: function () { return ST; }, W: W, toets: toets, staat: function () { return staat; }, druk: druk, bosRij: bosRij, landschap: landschap, veegTrick: veegTrick, tijdTotLanden: tijdTotLanden, veeg: function () { return veeg; } };
})();
