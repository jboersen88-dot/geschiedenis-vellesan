/* Poederrit: 3D-snowboardgame met herhalingsvragen. Gewone JavaScript, geen bibliotheken.
   De vragen komen uit snowboard/vragen/<set>.js (gebouwd door snowboard/bouw.py). */
(function () {
'use strict';

// ---------------------------------------------------------------- instellingen
var INST = {
  vragenPerHut: 3,          // vragen per berghut
  eersteHut: 15000,         // afstand tot de eerste hut (30 = 1 meter)
  hutAfstand: 30000,        // afstand tussen de hutten
  energieVerbruik: 1.25,    // procent per seconde
  energiePerGoed: 12,       // procent per goed antwoord
  energieBijVal: 9,         // procent per val
  energiePerMunt: 0.4,      // procent per munt
  puntenPerGoed: 300
};
var SLEUTEL = 'gv-snowboard-v1';
var G = 2200, HALF = 430, STAP = 70, METER = 30;
var TAU = Math.PI * 2;

function $(id) { return document.getElementById(id); }
function klem(v, a, b) { return v < a ? a : v > b ? b : v; }
function mix(a, b, t) { return a + (b - a) * t; }

// ---------------------------------------------------------------- opslag (alleen op dit apparaat)
var data = { geluid: false, opdr: {}, sets: {} };
try { var ruw = localStorage.getItem(SLEUTEL); if (ruw) { var d0 = JSON.parse(ruw); if (d0 && typeof d0 === 'object') { data.geluid = !!d0.geluid; data.opdr = d0.opdr || {}; data.sets = d0.sets || {}; } } } catch (e) {}
function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(data)); } catch (e) {} }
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
  { id: 'afstand', n: 6, t: 'Rijd 3000 meter in één rit', ok: function (s) { return s.meter >= 3000; } }
];
function niveauNu() { for (var n = 1; n <= 6; n++) { if (OPDRACHTEN.some(function (o) { return o.n === n && !data.opdr[o.id]; })) return n; } return 6; }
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

// ---------------------------------------------------------------- wereld
var zaad = 1;
function rnd() { zaad |= 0; zaad = zaad + 0x6D2B79F5 | 0; var t = Math.imul(zaad ^ zaad >>> 15, 1 | zaad); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

var W = { bulten: [], schansen: [], munten: [], rotsen: [], bomen: [], rails: [], hutten: [], genZ: 0, hutZ: 0, eerste: true };
function wereldNieuw() {
  zaad = (Date.now() & 0xffff) + 7;
  W.bulten = []; W.schansen = []; W.munten = []; W.rotsen = []; W.bomen = []; W.rails = []; W.hutten = [];
  W.genZ = 900; W.hutZ = INST.eersteHut; W.eerste = true;
}
function cx(z) { var r = klem((z - 1500) / 3000, 0, 1); return r * (230 * Math.sin(z / 2400) + 115 * Math.sin(z / 1000 + 1.3)); }
function hoogte(z) {
  var h = 0, b = W.bulten;
  for (var i = 0; i < b.length; i++) { var t = (z - b[i].z) / b[i].len; if (t > 0 && t < 1) { var s = Math.sin(Math.PI * t); h += b[i].amp * s * s; } }
  return h;
}
function grond(x, z) {
  var h = hoogte(z), s = W.schansen;
  for (var i = 0; i < s.length; i++) { var t = (z - s[i].z) / s[i].len; if (t > 0 && t <= 1 && Math.abs(x - s[i].x) < s[i].half) h += s[i].h * t * t; }
  return h;
}
function munt(x, z, y) { W.munten.push({ x: x, z: z, y: y, weg: false }); }
function maakSchans(z, off, groot) {
  var s = { x: cx(z) + off, z: z, len: groot ? 200 : 150, h: groot ? 70 : 44, half: groot ? 150 : 115 };
  W.schansen.push(s);
  var lip = z + s.len;
  for (var i = 1; i <= (groot ? 7 : 5); i++) munt(s.x, lip + i * 105, s.h + 25 + (groot ? 78 : 62) * i - 11 * i * i + (groot ? 0 : 0));
  return s.len + (groot ? 1000 : 750);
}
function genereer(tot) {
  while (W.genZ < tot) {
    var z = W.genZ, i, n, off;
    if (z + 1700 > W.hutZ) {                       // berghut: vrije baan ervoor en erna
      W.hutten.push({ z: W.hutZ + 400, klaar: false });
      W.genZ = W.hutZ + 1100; W.hutZ += INST.hutAfstand; continue;
    }
    if (W.eerste) {                                 // rustig begin: munten, dan een schans
      for (i = 0; i < 10; i++) munt(cx(z + i * 95) + 130 * Math.sin(i * 0.55), z + i * 95, 20);
      W.genZ = z + 1500; W.genZ += maakSchans(W.genZ, 0, false); W.eerste = false; continue;
    }
    var k = rnd(), ver = klem(z / 90000, 0, 1);
    if (k < 0.16) {                                 // slinger van munten
      var a = 150 + rnd() * 140, f = rnd() * 6;
      for (i = 0; i < 12; i++) munt(cx(z + i * 90) + a * Math.sin(i * 0.5 + f), z + i * 90, 20);
      W.genZ = z + 1300;
    } else if (k < 0.36) {
      W.genZ = z + maakSchans(z, (rnd() - 0.5) * 420, false) + 250;
    } else if (k < 0.5) {
      W.genZ = z + maakSchans(z, (rnd() - 0.5) * 300, true) + 250;
    } else if (k < 0.64) {                          // schans met rail
      off = (rnd() - 0.5) * 380;
      var s = { x: cx(z) + off, z: z, len: 140, h: 18, half: 90 }; W.schansen.push(s);
      var r0 = z + 230, r1 = r0 + 1000 + rnd() * 300;
      W.rails.push({ x: s.x, z0: r0, z1: r1, y: 30 });
      for (i = r0 + 60; i < r1; i += 120) munt(s.x, i, 58);
      W.genZ = r1 + 500;
    } else if (k < 0.78) {                          // rotsen: spring eroverheen of stuur eromheen
      n = 2 + (rnd() < ver ? 1 : 0);
      var plekken = [-260, 0, 260]; if (rnd() < 0.5) plekken.reverse();
      for (i = 0; i < n; i++) { var rz = z + 400 + i * 30; W.rotsen.push({ x: cx(rz) + plekken[i] + (rnd() - 0.5) * 60, z: rz, klaar: false }); }
      for (i = -1; i <= 1; i++) munt(cx(z + 400) + plekken[0], z + 400 + i * 80, 78 - Math.abs(i) * 22);
      W.genZ = z + 1100;
    } else if (k < 0.9) {                           // slalom tussen bomen
      n = 3 + Math.round(ver * 2);
      for (i = 0; i < n; i++) {
        var bz = z + 300 + i * 420, kant = i % 2 ? 1 : -1;
        W.bomen.push({ x: cx(bz) + kant * 150, z: bz });
        munt(cx(bz) - kant * 130, bz, 20); munt(cx(bz + 210), bz + 210, 20);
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
}

// ---------------------------------------------------------------- spelstatus
var staat = 'stof';            // stof, start, spel, vraag, pauze, eind
var SET = null, HOOFDSTUK = '';
var R = {}, P = {}, ST = {}, spel = {};
var toets = { l: false, r: false, spring: false, flip: false, indy: false, method: false };
var springBuffer = 0;
var cam = { x: 0, y: 235, z: -430 };
var deeltjes = [], schud = 0;
var minderBeweging = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var donker = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
if (window.matchMedia) { try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) { donker = e.matches; }); } catch (e) {} }

function sprongLeeg() { P = { yaw: 0, pitch: 0, indy: 0, method: 0, raket: 0, rail: 0, rots: 0, lucht: 0 }; }
function ritNieuw() {
  wereldNieuw();
  R = { x: 0, y: 0, z: 0, vx: 0, vy: 0, v: 700, vyG: 0, grond: true, yaw: 0, pitch: 0, yawV: 0, pitchV: 0, lean: 0, hurk: 0, rail: null, val: 0, veilig: 0, grabNu: '' };
  ST = { spin: 0, munten: 0, goed: 0, grab: 0, flip: 0, combo: 1, rail: 0, rots: 0, flipGrab: false, raket: 0, sprong: 0, foutloos: 0, meter: 0 };
  spel = { score: 0, combo: 1, comboKlok: 0, energie: 100, vragen: 0, goed: 0, fouten: [], gehad: {}, wachtHut: null, tips: {}, tijd: 0, nieuwKlaar: [], foutloosRij: 0, etappe: 1 };
  sprongLeeg(); deeltjes = []; springBuffer = 0;
  cam.x = 0; cam.z = -430; cam.y = 235;
  genereer(6000);
}

// ---------------------------------------------------------------- beweging
function vmax() { return 1000 + klem(R.z / 150000, 0, 1) * 520; }

function stuif(n, kracht, kant) {
  if (minderBeweging) n = Math.ceil(n / 4);
  for (var i = 0; i < n; i++) deeltjes.push({ x: R.x + (Math.random() - 0.5) * 30, y: R.y + 4, z: R.z - 10 + Math.random() * 40,
    vx: (kant || 0) * (120 + Math.random() * 200) + (Math.random() - 0.5) * 160, vy: kracht * (0.4 + Math.random() * 0.8), vz: R.v * 0.55, t: 0, leef: 0.35 + Math.random() * 0.35, r: 5 + Math.random() * 9 });
}

function vallen(tekst) {
  if (R.val > 0) return;
  R.val = 1.15; R.veilig = 2.4; R.v = Math.max(420, R.v * 0.45); R.vx *= 0.3; R.rail = null;
  spel.energie -= INST.energieBijVal; spel.combo = 1; spel.comboKlok = 0;
  sprongLeeg(); schud = minderBeweging ? 0 : 0.35; stuif(22, 260, 0);
  toonTrick(tekst || 'Gevallen!', 'combo weg', true); piep(140, 0.3, 'sawtooth', 0.07, 60);
}

function opstijgen(vy) { R.grond = false; R.rail = null; R.vy = vy; R.yawV = 0; R.pitchV = 0; }

function landen() {
  var yawFout = Math.abs(R.yaw - Math.round(R.yaw / Math.PI) * Math.PI);
  var pitchFout = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
  var n180 = Math.round(Math.abs(P.yaw) / Math.PI), flips = Math.round(Math.abs(P.pitch) / TAU);
  R.grond = true; R.vy = 0; R.vyG = 0; R.hurk = 1; R.grabNu = '';
  if (yawFout > 0.95 || pitchFout > 1.05) { R.yaw = 0; R.pitch = 0; vallen('Scheef geland!'); return; }
  R.yaw = 0; R.pitch = 0; R.yawV = 0; R.pitchV = 0;
  var namen = [], punten = 0;
  if (flips > 0) { namen.push(flips === 1 ? 'Backflip' : flips === 2 ? 'Dubbele backflip' : flips + '× backflip'); punten += 500 * flips * (flips > 1 ? 1.2 : 1); }
  if (n180 > 0) { namen.push(String(n180 * 180)); punten += 200 * n180 + (n180 > 2 ? 100 * (n180 - 2) : 0); }
  if (P.raket >= 0.25) { namen.push('Raket'); punten += 250 + 400 * P.raket; }
  if (P.indy >= 0.25) { namen.push('Indy'); punten += 150 + 400 * P.indy; }
  if (P.method >= 0.25) { namen.push('Method'); punten += 150 + 400 * P.method; }
  if (P.rail >= 0.25) { namen.push('Rail'); punten += 300 * P.rail; }
  if (P.rots > 0) { namen.push(P.rots > 1 ? 'Rotssprong ×' + P.rots : 'Rotssprong'); punten += 100 * P.rots; }
  var grabMax = Math.max(P.indy, P.method, P.raket);
  if (P.lucht > 0.25) { stuif(12, 200, 0); piep(180, 0.12, 'triangle', 0.05, 90); }
  if (namen.length) {
    if (P.lucht > 0.5) punten += 80 * P.lucht;
    var wiebel = yawFout > 0.55 || pitchFout > 0.6, strak = yawFout < 0.2 && pitchFout < 0.25;
    if (wiebel) punten *= 0.5; else if (strak) punten *= 1.2;
    var totaal = Math.round(punten * spel.combo / 10) * 10;
    spel.score += totaal;
    toonTrick(namen.join(' + '), '+' + totaal + (spel.combo > 1 ? ' · combo ×' + spel.combo : '') + (wiebel ? ' · wiebelig' : strak ? ' · strak geland' : ''));
    ST.spin = Math.max(ST.spin, n180); ST.flip += flips; ST.grab = Math.max(ST.grab, grabMax); ST.rail = Math.max(ST.rail, P.rail);
    ST.raket = Math.max(ST.raket, P.raket); ST.sprong = Math.max(ST.sprong, totaal);
    if (flips > 0 && grabMax >= 0.25) ST.flipGrab = true;
    if (!wiebel) { spel.combo = Math.min(8, spel.combo + 1); R.v += 60; }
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
  var stuur = (toets.r ? 1 : 0) - (toets.l ? 1 : 0), z0 = R.z, i, o;

  if (R.val > 0) {                                   // aan het vallen: doorglijden
    R.val -= dt; R.pitch += 9 * dt; R.z += R.v * dt; R.x += R.vx * dt; R.y = grond(R.x, R.z); R.grond = true;
    if (R.val <= 0) { R.pitch = 0; R.yaw = 0; R.vyG = 0; }
  } else if (R.rail) {                               // op de rail
    var rl = R.rail;
    R.z += R.v * dt; R.x += (rl.x - R.x) * Math.min(1, dt * 12); R.y = hoogte(R.z) + rl.y; R.vx = 0;
    P.rail += dt; R.lean = Math.sin(spel.tijd * 9) * 0.08; R.yaw += (Math.PI / 2 - R.yaw) * Math.min(1, dt * 10);
    if (Math.random() < 0.5) deeltjes.push({ x: R.x, y: R.y, z: R.z, vx: (Math.random() - 0.5) * 240, vy: 120 + Math.random() * 160, vz: R.v * 0.6, t: 0, leef: 0.25, r: 3, vonk: true });
    if (springBuffer > 0) { springBuffer = 0; R.yaw = 0; opstijgen(600); piep(300, 0.1, 'square', 0.04, 520); }
    else if (R.z > rl.z1) { R.yaw = 0; opstijgen(0); }
  } else if (R.grond) {
    R.vx += (stuur * 560 - R.vx) * Math.min(1, dt * 7);
    R.lean += (R.vx / 560 * 0.55 - R.lean) * Math.min(1, dt * 10);
    R.v += 300 * dt * (1 - 0.3 * Math.abs(stuur));
    var vm = vmax(); if (R.v > vm) R.v -= (R.v - vm) * 2 * dt;
    var buiten = Math.abs(R.x - cx(R.z)) - HALF;
    if (buiten > 0) {                                // diepe sneeuw naast de piste
      R.v = Math.max(480, R.v - R.v * 1.3 * dt);
      var kant = R.x > cx(R.z) ? 1 : -1;
      if (buiten > 150) { R.x = cx(R.z) + kant * (HALF + 150); if (R.vx * kant > 0) R.vx = 0; }
      if (!spel.tips.piste) tip('piste', 'Blijf op de piste. In de diepe sneeuw ga je traag.');
      if (Math.random() < 0.4) stuif(1, 160, 0);
    }
    if (Math.abs(R.vx) > 220 && Math.random() < 0.7) stuif(1, 140, R.vx > 0 ? -1 : 1);
    R.hurk += ((toets.spring ? 0.6 : 0) - R.hurk) * Math.min(1, dt * 8);
    var nz = R.z + R.v * dt, nx = R.x + R.vx * dt, g1 = grond(nx, nz);
    var yb = R.y + (R.vyG - G * dt) * dt;
    if (g1 < yb - 0.6) { R.x = nx; R.z = nz; R.y = yb; opstijgen(R.vyG - G * dt); }
    else { R.vyG = (g1 - R.y) / dt; R.x = nx; R.z = nz; R.y = g1; }
    if (R.grond && springBuffer > 0) { springBuffer = 0; opstijgen(Math.max(R.vyG, 0) * 0.9 + 640); stuif(6, 160, 0); piep(300, 0.1, 'square', 0.04, 520); }
    if (spel.combo > 1) { spel.comboKlok -= dt; if (spel.comboKlok <= 0) spel.combo = 1; }
  } else {                                           // in de lucht
    P.lucht += dt;
    var yVoor = R.y;
    R.vy -= G * (toets.spring && R.vy > 0 ? 0.62 : 1) * dt;
    R.y += R.vy * dt; R.z += R.v * dt; R.x += R.vx * dt; R.vx -= R.vx * 0.6 * dt;
    R.lean += (0 - R.lean) * Math.min(1, dt * 6); R.hurk += (0.25 - R.hurk) * Math.min(1, dt * 6);
    R.yawV += (stuur * 10.5 - R.yawV) * Math.min(1, dt * 12);
    R.pitchV += ((toets.flip ? 8.6 : 0) - R.pitchV) * Math.min(1, dt * 12);
    R.yaw += R.yawV * dt; P.yaw += R.yawV * dt; R.pitch += R.pitchV * dt; P.pitch += R.pitchV * dt;
    if (!stuur) { var dy = Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += klem(dy, -5 * dt, 5 * dt); P.yaw += klem(dy, -5 * dt, 5 * dt); }
    if (!toets.flip) { var dp = Math.round(R.pitch / TAU) * TAU - R.pitch; if (Math.abs(dp) < 1.3) { R.pitch += klem(dp, -5 * dt, 5 * dt); P.pitch += klem(dp, -5 * dt, 5 * dt); } }
    R.grabNu = '';
    if (P.lucht > 0.1) {
      if (toets.indy && toets.method) { P.raket += dt; R.grabNu = 'raket'; }
      else if (toets.indy) { P.indy += dt; R.grabNu = 'indy'; }
      else if (toets.method) { P.method += dt; R.grabNu = 'method'; }
    }
    if (P.lucht > 0.35 && !spel.tips.lucht) tip('lucht', 'In de lucht: Links of Rechts is draaien. Laat op tijd los!');
    if (R.vy < 0) {                                  // op een rail landen?
      for (i = 0; i < W.rails.length; i++) {
        o = W.rails[i];
        if (R.z > o.z0 && R.z < o.z1 - 40 && Math.abs(R.x - o.x) < 34) {
          var ry = hoogte(R.z) + o.y;
          if (yVoor >= ry - 2 && R.y <= ry) {
            var pf = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
            if (pf > 1.05) break;
            R.rail = o; R.grond = false; R.y = ry; R.vy = 0; R.pitch = 0; R.pitchV = 0; R.yawV = 0; R.grabNu = '';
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
      var my = hoogte(o.z) + o.y;
      if (Math.abs(my - (R.y + 35)) < 70) {
        o.weg = true; ST.munten++; spel.score += 25 * spel.combo; spel.energie = Math.min(100, spel.energie + INST.energiePerMunt);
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
    if (!o.klaar && z0 < o.z && R.z >= o.z) { o.klaar = true; if (Math.abs(R.x - o.x) < 34 && R.y - grond(R.x, R.z) < 110 && R.veilig <= 0 && R.val <= 0) vallen('Boom geraakt!'); }
  }
  // schans in zicht: tip bij de eerste
  if (!spel.tips.schans && W.schansen.length && W.schansen[0].z - R.z < 900 && W.schansen[0].z > R.z) tip('schans', 'Daar is een schans. Stuur erheen en tik op Spring!');

  // berghut
  for (i = 0; i < W.hutten.length; i++) { o = W.hutten[i]; if (!o.klaar && R.z >= o.z - 420) { o.klaar = true; spel.wachtHut = o; } }
  if (spel.wachtHut && R.grond && R.val <= 0) { spel.wachtHut = null; vragenStart(); return; }

  // energie
  spel.energie -= INST.energieVerbruik * dt;
  ST.meter = R.z / METER;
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
var cv = $('spel'), c = cv.getContext('2d'), BR = 0, HG = 0, DPR = 1, F = 400, HY = 200;
function maat() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  BR = window.innerWidth; HG = window.innerHeight;
  cv.width = Math.round(BR * DPR); cv.height = Math.round(HG * DPR);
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
var KROM = 0.000042, CAMD = 430, CAMH = 235;
function pr(x, y, z) { var dz = z - cam.z; if (dz < 12) dz = 12; ps = F / dz; px = BR / 2 + (x - cam.x) * ps; py = HY - (y - KROM * dz * dz - cam.y) * ps; }

function vierhoek(x1, y1, x2, y2, x3, y3, x4, y4, kleur) { c.fillStyle = kleur; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.lineTo(x4, y4); c.closePath(); c.fill(); }

function tekenAchtergrond(K) {
  var rand = HY + F * 2 * Math.sqrt(CAMH * KROM);           // waar de piste over de rand verdwijnt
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
  var a = Math.max(o.z0, za, cam.z + 14), b = Math.min(o.z1, zb); if (b <= a) return;
  pr(o.x, hoogte(a) + o.y, a); var x1 = px, y1 = py, s1 = ps; pr(o.x, hoogte(b) + o.y, b);
  c.lineCap = 'butt'; c.strokeStyle = '#17332c'; c.lineWidth = Math.max(1.5, 9 * s1); c.beginPath(); c.moveTo(x1, y1 + 3 * s1); c.lineTo(px, py + 3 * ps); c.stroke();
  c.strokeStyle = '#ff8d90'; c.lineWidth = Math.max(1.5, 7 * s1); c.beginPath(); c.moveTo(x1, y1); c.lineTo(px, py); c.stroke();
  var pz = Math.ceil(a / 140) * 140;
  if (pz < b) { pr(o.x, hoogte(pz) + o.y, pz); var tx = px, ty = py, ts = ps; pr(o.x, hoogte(pz), pz); c.strokeStyle = '#17332c'; c.lineWidth = Math.max(1, 5 * ts); c.beginPath(); c.moveTo(tx, ty); c.lineTo(px, py); c.stroke(); }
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
  // lean om de lengte-as van het board, dan pitch om heuphoogte, dan yaw
  var cl = Math.cos(R.lean), sl = Math.sin(R.lean);
  var x1 = x * cl + y * sl, y1 = -x * sl + y * cl;
  var cp = Math.cos(lijfPitch), sp = Math.sin(lijfPitch), yy = y1 - 34;
  var z2 = z * cp - yy * sp, y2 = 34 + yy * cp + z * sp;
  var yw = R.yaw + (R.rail ? 0 : 0.5 - R.lean * 0.5), cy = Math.cos(yw), sy = Math.sin(yw);
  var x3 = x1 * cy + z2 * sy, z3 = -x1 * sy + z2 * cy;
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
    ['schA', 'handA', 7, '#c2484d'], ['schV', 'handV', 7, '#e5565c']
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
  zet('hHut', nog > 0 ? 'berghut over ' + nog + ' m' : 'berghut!');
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
  staat = 'vraag'; losAlles(); hut.lijst = kiesVragen(INST.vragenPerHut); hut.i = 0; hut.fout = 0;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
function vraagToon() {
  var idx = hut.lijst[hut.i], v = SET.vragen[idx];
  $('vKop').textContent = 'Berghut · vraag ' + (hut.i + 1) + ' van ' + hut.lijst.length;
  $('vVraag').textContent = v.vraag; $('vNa').hidden = true;
  var doos = $('vOpties'); doos.textContent = '';
  schud4([v.goed].concat(v.fout)).forEach(function (tekst) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'optie'; b.textContent = tekst;
    b.addEventListener('click', function () { antwoord(b, tekst === v.goed, v, idx); });
    doos.appendChild(b);
  });
  $('vVraag').focus();
}
function antwoord(knop, goed, v, idx) {
  var sd = setData(SET.id);
  Array.prototype.forEach.call($('vOpties').children, function (b) { b.disabled = true; if (b.textContent === v.goed) b.classList.add('goed'); });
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
  spel.etappe++; staat = 'spel'; R.veilig = 1.2; laatste = 0; toon(''); cv.focus(); tip('', 'Etappe ' + spel.etappe + '. Het gaat steeds sneller!');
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
  $('sGeluid').checked = data.geluid;
  toon('schermStart');
}
function start() { ritNieuw(); staat = 'spel'; hudOud = {}; laatste = 0; toon(''); hud(); tip('begin', 'Stuur met Links en Rechts. Pak de munten!'); cv.focus(); }
function einde(reden) {
  staat = 'eind'; losAlles();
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
  var s = document.createElement('script'); s.src = 'vragen/' + id + '.js?v=20261212';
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
function pauze() { if (staat !== 'spel') return; staat = 'pauze'; losAlles(); toon('schermPauze'); $('bDoor').focus(); }
$('bPauze').addEventListener('click', pauze);
$('bDoor').addEventListener('click', function () { staat = 'spel'; laatste = 0; toon(''); cv.focus(); });
$('bStop').addEventListener('click', function () { einde('Rit gestopt'); });
document.addEventListener('visibilitychange', function () { if (document.hidden) pauze(); });

// ---------------------------------------------------------------- besturing
var KNOPPEN = { kLinks: 'l', kRechts: 'r', kSpring: 'spring', kFlip: 'flip', kIndy: 'indy', kMethod: 'method' };
function druk(naam, aan) { if (aan && naam === 'spring' && !toets.spring) springBuffer = 0.14; toets[naam] = aan; }
function losAlles() { Object.keys(toets).forEach(function (k) { toets[k] = false; }); Object.keys(KNOPPEN).forEach(function (id) { $(id).classList.remove('aan'); }); }
Object.keys(KNOPPEN).forEach(function (id) {
  var el = $(id), naam = KNOPPEN[id];
  function aan(e) { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {} el.classList.add('aan'); druk(naam, true); }
  function uit(e) { e.preventDefault(); el.classList.remove('aan'); druk(naam, false); }
  el.addEventListener('pointerdown', aan); el.addEventListener('pointerup', uit); el.addEventListener('pointercancel', uit); el.addEventListener('lostpointercapture', uit);
  el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); druk(naam, true); } });
  el.addEventListener('keyup', function (e) { if (e.key === 'Enter') { e.preventDefault(); druk(naam, false); } });
});
var KAART = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ' ': 'spring', ArrowUp: 'spring', w: 'spring', W: 'spring', f: 'flip', F: 'flip', ArrowDown: 'flip', z: 'indy', Z: 'indy', x: 'method', X: 'method' };
window.addEventListener('keydown', function (e) {
  if (staat === 'spel' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { pauze(); return; }
  if (staat !== 'spel' || !KAART[e.key] || e.repeat) { if (staat === 'spel' && KAART[e.key]) e.preventDefault(); return; }
  if (document.activeElement && document.activeElement.tagName === 'BUTTON' && e.key === ' ') return;
  e.preventDefault(); druk(KAART[e.key], true);
});
window.addEventListener('keyup', function (e) { if (KAART[e.key]) druk(KAART[e.key], false); });
cv.tabIndex = -1;

// ---------------------------------------------------------------- lus
var laatste = 0;
function lus(nu) {
  var t = nu / 1000, dt = laatste ? Math.min(0.05, t - laatste) : 0.016; laatste = t;
  if (staat === 'spel') {
    var n = dt > 0.02 ? 2 : 1; for (var i = 0; i < n && staat === 'spel'; i++) stap(dt / n);
    cam.z = R.z - CAMD;
    cam.x += ((R.x * 0.82 + cx(R.z + 700) * 0.18) - cam.x) * Math.min(1, dt * 6);
    cam.y += (hoogte(R.z) + CAMH + (R.y - grond(R.x, R.z)) * 0.4 - cam.y) * Math.min(1, dt * 7);
    hud();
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
window.__poederrit = { R: function () { return R; }, spel: function () { return spel; }, ST: function () { return ST; }, W: W, toets: toets, staat: function () { return staat; }, druk: druk };
})();
