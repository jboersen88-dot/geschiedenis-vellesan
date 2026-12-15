// Poederrit 2.0 · het spel: besturing, tricks, munten, vragen, energie, schermen en de camera.
// Echte 3D met Three.js. De spelregels zijn dezelfde als in de eerste Poederrit (../index.html),
// die blijft bestaan als terugval. Opslag op het apparaat gebruikt dezelfde sleutel, dus records
// en opdrachten lopen gewoon door.

import { Vector3, Quaternion, MathUtils } from './motor.js';
import { Omgeving, kiesNiveau, bewaarNiveau, NIVEAUS } from './omgeving.js';
import { Terrein, VerTerrein, maakSneeuwMateriaal, laadTexturen, grond, helling, midden, breedte } from './wereld.js';
import { Bos } from './bos.js';
import { Rijder } from './rijder.js';
import { Spoor, Poeder } from './sneeuw.js';
import { Dingen, valHoek, railPunt, railDichtst } from './dingen.js';
import { Geluid } from './geluid.js';

const $ = (id) => document.getElementById(id);
const klem = (v, a, b) => (v < a ? a : v > b ? b : v);
const TAU = Math.PI * 2;
const hoekVerschil = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU; return d; };
const adres = new URLSearchParams(location.search);
const TEST = adres.has('test');
const minderBeweging = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const aanraak = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);

// ---------------------------------------------------------------- instellingen
const INST = {
  vragenPerHut: 3,          // vragen per ronde
  vraagElke: 60,            // seconden snowboarden tussen twee vragenrondes
  energieVerbruik: 1.25,    // procent per seconde
  energieHutZonderVragen: 50, // als de vragen uit staan: zoveel energie erbij bij elke berghut
  boostVerbruik: 34,        // boost: procent per seconde
  boostLaden: 5,            // boost: procent per seconde vanzelf terug
  energiePerGoed: 12,
  energieBijVal: 9,
  energieBijTak: 5,
  energiePerMunt: 0.4,
  puntenPerGoed: 300,
};
// Natuurkunde in meters en seconden. Zwaartekracht in de lucht is sterker dan echt: zo blijft het snel.
const FYS = {
  gLucht: 22, gPlak: 34, los: 0.08, spring: 8.5, springLift: 11,
  hellingKracht: 15, duw: 1.3, dwars: 0.3,
  vMin: 7, vBasis: 23, vExtra: 7, vBoost: 7, boostKracht: 14,
  maxHoek: 1.3, stuur: 3.1,
};

// ---------------------------------------------------------------- opslag (alleen op dit apparaat)
const SLEUTEL = 'gv-snowboard-v1';                 // dezelfde als de eerste Poederrit
const data = { geluid: false, muziek: true, vragen: true, opdr: {}, sets: {} };
try {
  const ruw = localStorage.getItem(SLEUTEL);
  if (ruw) {
    const d0 = JSON.parse(ruw);
    if (d0 && typeof d0 === 'object') {
      data.geluid = !!d0.geluid;
      if (typeof d0.muziek === 'boolean') data.muziek = d0.muziek;
      if (d0.vragenZelf && typeof d0.vragen === 'boolean') { data.vragen = d0.vragen; data.vragenZelf = true; }
      data.opdr = d0.opdr || {}; data.sets = d0.sets || {};
    }
  }
} catch (e) { /* geen opslag */ }
// ?vragen=0 in het adres: deze keer zonder vragen. Wordt niet bewaard.
const vragenUitAdres = /[?&]vragen=0(&|$)/.test(location.search), vragenEigen = data.vragen;
if (vragenUitAdres) data.vragen = false;
function bewaar() {
  try {
    const kopie = JSON.parse(JSON.stringify(data));
    if (vragenUitAdres && !kopie.vragenZelfNu) kopie.vragen = vragenEigen;
    delete kopie.vragenZelfNu;
    localStorage.setItem(SLEUTEL, JSON.stringify(kopie));
  } catch (e) { /* */ }
}
function setData(id) { if (!data.sets[id]) data.sets[id] = { best: 0, ritten: 0, gezien: {}, fout: {} }; return data.sets[id]; }
// Nieuwe instellingen van deze versie: eigen sleutel.
const SLEUTEL2 = 'gv-poederrit2-v1';
const data2 = { geluid: true };
try { const r = JSON.parse(localStorage.getItem(SLEUTEL2) || 'null'); if (r && typeof r.geluid === 'boolean') data2.geluid = r.geluid; } catch (e) { /* */ }
function bewaar2() { try { localStorage.setItem(SLEUTEL2, JSON.stringify(data2)); } catch (e) { /* */ } }

// ---------------------------------------------------------------- opdrachten (zelfde als de eerste Poederrit)
const OPDRACHTEN = [
  { id: 'draai', n: 1, t: 'Draai een 180 of meer in de lucht', ok: (s) => s.spin >= 1 },
  { id: 'munt15', n: 1, t: 'Pak 15 munten in één rit', ok: (s) => s.munten >= 15 },
  { id: 'goed3', n: 1, t: 'Geef 3 goede antwoorden in één rit', ok: (s) => s.goed >= 3 },
  { id: 'grab', n: 2, t: 'Houd een grab een halve seconde vast', ok: (s) => s.grab >= 0.5 },
  { id: 'flip', n: 2, t: 'Maak een backflip', ok: (s) => s.flip >= 1 },
  { id: 'combo3', n: 2, t: 'Haal combo ×3', ok: (s) => s.combo >= 3 },
  { id: 'rail', n: 3, t: 'Glij over een rail', ok: (s) => s.rail >= 0.4 },
  { id: 'rots3', n: 3, t: 'Spring over 3 rotsen in één rit', ok: (s) => s.rots >= 3 },
  { id: 'goed6', n: 3, t: 'Geef 6 goede antwoorden in één rit', ok: (s) => s.goed >= 6 },
  { id: 's360', n: 4, t: 'Draai een 360', ok: (s) => s.spin >= 2 },
  { id: 'flipgrab', n: 4, t: 'Doe een flip met een grab in één sprong', ok: (s) => s.flipGrab },
  { id: 'munt60', n: 4, t: 'Pak 60 munten in één rit', ok: (s) => s.munten >= 60 },
  { id: 'combo5', n: 5, t: 'Haal combo ×5', ok: (s) => s.combo >= 5 },
  { id: 'raket', n: 5, t: 'Doe de Raket: Indy en Method tegelijk', ok: (s) => s.raket >= 0.3 },
  { id: 'sprong2500', n: 5, t: 'Scoor 2500 punten met één sprong', ok: (s) => s.sprong >= 2500 },
  { id: 's720', n: 6, t: 'Draai een 720', ok: (s) => s.spin >= 4 },
  { id: 'foutloos', n: 6, t: 'Twee vragenrondes achter elkaar zonder fout', ok: (s) => s.foutloos >= 2 },
  { id: 'afstand', n: 6, t: 'Rijd 3000 meter in één rit', ok: (s) => s.meter >= 3000 },
  { id: 'boardslide', n: 7, t: 'Doe een boardslide op een rail of box', ok: (s) => s.boardslide >= 0.4 },
  { id: 'switch', n: 7, t: 'Land een 180 en rijd switch verder', ok: (s) => s.switchLand >= 1 },
  { id: 'butter', n: 7, t: 'Butter een seconde lang (Flip op de grond)', ok: (s) => s.butter >= 1 },
  { id: 'huisje', n: 7, t: 'Vind een verborgen huisje naast de piste', ok: (s) => s.geheim >= 1 },
  { id: 'hoog', n: 8, t: 'Grind een hoge rail een seconde lang', ok: (s) => s.railHoog >= 1 },
  { id: 'cork', n: 8, t: 'Doe een cork (Flip en draaien tegelijk)', ok: (s) => s.cork >= 1 },
  { id: 'lift', n: 8, t: 'Grind over de kabel van de skilift', ok: (s) => s.lift >= 0.5 },
];
function niveauNu() { for (let n = 1; n <= 8; n++) { if (OPDRACHTEN.some((o) => o.n === n && !data.opdr[o.id])) return n; } return 8; }
function opdrachtenNu() { const n = niveauNu(); return OPDRACHTEN.filter((o) => o.n === n); }
function aantalOpdrKlaar() { return OPDRACHTEN.filter((o) => data.opdr[o.id]).length; }

// ---------------------------------------------------------------- geluid
const geluid = new Geluid();
geluid.effecten = data2.geluid;
geluid.muziekAan = data.muziek;
const piep = (f, d, s, v, f2) => geluid.piep(f, d, s, v, f2);

// ---------------------------------------------------------------- de wereld
let om, terrein, ver, bos, rijder, spoor, poeder, dingen;
const focus = new Vector3();

async function bouwWereld(voortgang) {
  const niveau = kiesNiveau();
  om = new Omgeving($('spel'), niveau);
  voortgang(0.1);
  const tex = await laadTexturen(om.renderer);
  voortgang(0.2);
  const matSneeuw = maakSneeuwMateriaal(tex, om.zonKleur);
  const matSchans = maakSneeuwMateriaal(tex, om.zonKleur, { geenRots: true, normaal: 0.35 });
  terrein = new Terrein(om.scene, matSneeuw, niveau);
  ver = new VerTerrein(om.scene, matSneeuw);
  bos = new Bos(om.scene, niveau);
  rijder = new Rijder();
  om.scene.add(rijder.groep);
  spoor = new Spoor(om.scene, 2600, maakSneeuwMateriaal(tex, om.zonKleur, { geenRots: true, normaal: 0.45 }));
  poeder = new Poeder(om.scene, niveau);
  dingen = new Dingen(om.scene, { schans: matSchans }, niveau);
  dingen.ruim = (x, z, r) => bos.ruimRond(x, z, r);

  ritNieuw();
  focus.set(R.x, R.y, R.z);
  terrein.plan(focus);
  // eerst de berg dichtbij, de rest komt tijdens het spelen
  const totaal = terrein.wachtrij.length;
  let t0 = performance.now();
  while (!terrein.klaar()) {
    terrein.werk(40);
    const dichtbijKlaar = terrein.heeft(R.x, R.z, 0) && terrein.heeft(R.x, R.z - 500, 1) && terrein.heeft(R.x - 300, R.z - 300, 1) && terrein.heeft(R.x + 300, R.z - 300, 1);
    voortgang(0.2 + 0.6 * (1 - terrein.wachtrij.length / Math.max(1, totaal)));
    if (dichtbijKlaar && terrein.wachtrij.length < totaal * 0.45) break;
    if (performance.now() - t0 > 60) { await new Promise((r) => requestAnimationFrame(r)); t0 = performance.now(); }
  }
  ver.bijwerken(focus);
  voortgang(0.85);
  bos.volg(terrein, 1e9);
  dingen.nieuw(1);
  ritNieuw();
  voortgang(0.95);
  beeld(0.016);
  if (om.renderer.compileAsync) { try { await om.renderer.compileAsync(om.scene, om.camera); } catch (e) { /* */ } }
  voortgang(1);
}

// ---------------------------------------------------------------- spelstatus
let staat = 'laden';            // laden, stof, start, spel, vraag, pauze, eind
let SET = null, HOOFDSTUK = '';
let R = {}, P = {}, ST = {}, spel = {};
const toets = { vl: false, vr: false, l: false, r: false, spring: false, flip: false, indy: false, method: false, boost: false };
let springBuffer = 0;
let schud = 0;

function sprongLeeg() {
  P = { yaw: 0, pitch: 0, indy: 0, method: 0, raket: 0, rots: 0, lucht: 0, cork: 0, r5050: 0, rbs: 0, rnose: 0, rtail: 0, wissel: 0, railHoog: 0, railBox: 0, lift: 0, butter: 0, tweak: 0, hert: 0, tak: 0, wasSwitch: false, hoogste: 0 };
}
function ritNieuw() {
  const s0 = 10, x0 = midden(s0), z0 = -s0;
  const ref = valHoek(x0, z0);
  R = {
    x: x0, y: grond(x0, z0), z: z0, v: 11, vy: 0, vyG: 0, grond: true, ref, h: ref, hoek: 0, hoekV: 0,
    yaw: 0, pitch: 0, yawV: 0, pitchV: 0, lean: 0, hurk: 0.3, rail: null, railD: 0, railWeg: null, railWegKlok: 0,
    val: 0, veilig: 0, takKlok: 0, grabNu: '', switch: false, railStijl: '', railBasis: '', railStuur: false,
    butter: 0, autoYaw: 0, autoPitch: 0, autoGrab: 0, autoGrabSoort: '', boostAan: false, tLand: 1, poeder: 0, inPoeder: 0,
  };
  ST = { spin: 0, munten: 0, goed: 0, grab: 0, flip: 0, combo: 1, rail: 0, rots: 0, flipGrab: false, raket: 0, sprong: 0, foutloos: 0, meter: 0,
    boardslide: 0, switchLand: 0, butter: 0, cork: 0, railHoog: 0, press: 0, lift: 0, geheim: 0 };
  spel = { boost: 100, score: 0, combo: 1, comboKlok: 0, energie: 100, vraagKlok: 0, vragen: 0, goed: 0, fouten: [], gehad: {}, tips: {}, tijd: 0, nieuwKlaar: [], foutloosRij: 0, etappe: 1 };
  helling(x0, z0, grad);
  R.vyG = (grad.x * Math.sin(ref) - grad.y * Math.cos(ref)) * R.v;
  sprongLeeg();
  springBuffer = 0; schud = 0;
  if (dingen) { dingen.nieuw((Date.now() ^ (Math.random() * 1e9)) >>> 0); dingen.genereer(s0 + 700); }
  if (spoor) spoor.wis();
  if (poeder) poeder.leeg();
  camH = ref; camKlaar = false;
}

// ---------------------------------------------------------------- beweging
const grad = { x: 0, y: 0 };
const rp = {}, rd = {};
const bomenBij = [];

function vMax(daal) {
  return FYS.vBasis + FYS.vExtra * klem(-R.z / 4000, 0, 1) + klem((daal - 0.3) * 12, -4, 6) - R.inPoeder * 2.5 + (R.boostAan ? FYS.vBoost : 0);
}

// Hoe ver ben je van de piste? 0 = op de piste, 1 = diep in het poeder
function poederBij(x, z) {
  const d = Math.abs(x - midden(-z));
  return klem((d - 32) / 25, 0, 1);
}

function volgVal(dt, snel) {
  // op een schans wijst hij de weg: dan vlieg je er recht af (en kom je op de rail of kabel erachter)
  const k = dingen.schansOnder(R.x, R.z);
  const doel = k ? Math.atan2(k.dx, -k.dz) : valHoek(R.x, R.z);
  R.ref += hoekVerschil(doel, R.ref) * Math.min(1, dt * (k ? 6 : snel));
}

const _rechts = new Vector3();
function stuif(n, kracht, kant, achter, groot = 0.75, leef = 0.95) {
  if (minderBeweging) n = Math.ceil(n / 3);
  const sh = Math.sin(R.h), ch = Math.cos(R.h);
  const bx = R.x - sh * (achter || 0), bz = R.z + ch * (achter || 0);
  const rx = ch, rz = sh;               // rechts
  poeder.stuif(n, bx, R.y + 0.1, bz,
    sh * R.v * 0.35 + rx * (kant || 0) * 3.2, kracht, -ch * R.v * 0.35 + rz * (kant || 0) * 3.2,
    1.6 + Math.abs(kant || 0) * 1.2, groot, leef);
}

function vallen(tekst) {
  if (R.val > 0) return;
  R.val = 1.15; R.veilig = 2.4; R.v = Math.max(6, R.v * 0.45); R.rail = null; R.hoekV = 0; R.butter = 0;
  if (!R.grond) { R.grond = true; R.y = grond(R.x, R.z); R.vy = 0; R.vyG = 0; }
  spel.energie -= INST.energieBijVal; spel.combo = 1; spel.comboKlok = 0;
  sprongLeeg(); schud = minderBeweging ? 0 : 0.5;
  stuif(40, 3.0, 0, 0, 0.6, 1.1);
  toonTrick(tekst || 'Gevallen!', 'combo weg', true);
  geluid.val();
  spoor.breek();
}

// door een boomkruin springen: je valt niet, maar het kost energie en wat snelheid
function takRaak(bx, by, bz) {
  if (R.takKlok > 0) return;
  R.takKlok = 0.7; spel.energie -= INST.energieBijTak; R.v *= 0.82; R.vy = Math.min(R.vy, 0);
  P.tak++; schud = minderBeweging ? 0 : 0.25;
  poeder.stuif(minderBeweging ? 8 : 26, bx, R.y + 1.2, bz, 0, 1.5, 0, 3.5, 0.9, 1.0);
  toonTrick('Tak geraakt!', '− energie', true);
  geluid.tak();
}

function opstijgen(vy) {
  R.autoYaw = 0; R.autoPitch = 0; R.autoGrab = 0; R.grond = false; R.rail = null; R.railStijl = '';
  R.vy = vy; R.yawV = 0; R.pitchV = 0; R.butter = 0; P.hoogste = R.y;
  spoor.breek();
}

const SPINNAAM = { 1: '180', 2: '360', 3: '540', 4: '720', 5: '900', 6: '1080', 7: '1260', 8: '1440' };
function railNamen(namen, plus) {
  let p = 0;
  const d = [['r5050', '50-50', 280], ['rbs', 'Boardslide', 380], ['rnose', 'Nose press', 460], ['rtail', 'Tail press', 460]];
  d.forEach((x) => { if (P[x[0]] >= 0.2) { namen.push(x[1]); p += x[2] * P[x[0]] + 80; } });
  if (P.wissel > 0) { namen.push(P.wissel > 1 ? 'Wissel ×' + P.wissel : 'Wissel'); p += 150 * P.wissel; }
  if (P.lift >= 0.2) { namen.unshift('Liftkabel'); p = p * 2 + 400; } else if (P.railHoog >= 0.2) p *= 1.5;
  plus(p);
}

function landen(impact) {
  // een geveegde trick die bijna af is, maak je bij de landing af: zo land je hem altijd
  if (R.autoYaw) { const dYaw = Math.abs(R.autoYaw) < 2.4 ? R.autoYaw : Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += dYaw; P.yaw += dYaw; }
  if (R.autoPitch) { const dPitch = R.autoPitch < 2.4 ? R.autoPitch : Math.round(R.pitch / TAU) * TAU - R.pitch; R.pitch += dPitch; P.pitch += dPitch; }
  R.autoYaw = 0; R.autoPitch = 0;
  const yawFout = Math.abs(R.yaw - Math.round(R.yaw / Math.PI) * Math.PI);
  const pitchFout = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
  const n180 = Math.round(Math.abs(P.yaw) / Math.PI), flips = Math.round(Math.abs(P.pitch) / TAU);
  R.railWeg = null; R.grond = true; R.vy = 0; R.vyG = 0; R.hurk = 1; R.grabNu = ''; R.autoGrab = 0;
  const k = klem((impact || 0) / 16, 0, 1);
  // landingswolk
  const n = Math.round(10 + 50 * k + 30 * klem(P.lucht - 0.4, 0, 1));
  if (P.lucht > 0.25) {
    stuif(n, 1.4 + k * 2.6, 0, 0, 0.5 + k * 0.35, 1.0);
    geluid.land(k * 0.8 + klem(P.lucht / 2, 0, 0.4));
    if (!minderBeweging) schud = Math.max(schud, 0.12 + k * 0.35);
  }
  if (yawFout > 0.95 || pitchFout > 1.05) { R.yaw = 0; R.pitch = 0; vallen('Scheef geland!'); return; }
  const halve = Math.round(R.yaw / Math.PI);
  if (halve % 2) R.switch = !R.switch;
  R.yaw = 0; R.pitch = 0; R.yawV = 0; R.pitchV = 0;
  const namen = []; let punten = 0;
  const cork = P.cork > 0.4 && flips > 0 && n180 >= 2;
  const plus = (p) => { punten += p; };
  if (P.wasSwitch && (n180 > 0 || flips > 0)) namen.push('Switch');
  if (cork) { namen.push((flips > 1 ? 'Dubbele cork ' : 'Cork ') + (SPINNAAM[n180] || n180 * 180)); punten += 650 * flips + 220 * n180 + 300; }
  else {
    if (flips > 0) { namen.push(flips === 1 ? 'Backflip' : flips === 2 ? 'Dubbele backflip' : flips + '× backflip'); punten += 500 * flips * (flips > 1 ? 1.2 : 1); }
    if (n180 > 0) { namen.push(SPINNAAM[n180] || String(n180 * 180)); punten += 200 * n180 + (n180 > 2 ? 120 * (n180 - 2) : 0); }
  }
  const tw = P.tweak >= 0.7 ? 'Getweakte ' : '';
  if (P.raket >= 0.25) { namen.push(tw + 'Raket'); punten += 250 + 420 * P.raket; }
  else if (P.indy >= 0.25) { namen.push(tw + 'Indy'); punten += 150 + 400 * P.indy; }
  if (P.method >= 0.25 && P.raket < 0.25) { namen.push(tw + 'Method'); punten += 150 + 400 * P.method; }
  if (tw) punten += 250;
  railNamen(namen, plus);
  if (P.butter >= 0.4) { namen.unshift('Butter'); punten += 220 * P.butter; }
  if (P.rots > 0) { namen.push(P.rots > 1 ? 'Rotssprong ×' + P.rots : 'Rotssprong'); punten += 100 * P.rots; }
  const grabMax = Math.max(P.indy, P.method, P.raket);
  // een grote, schone sprong telt ook (zonder trick)
  const hoog = P.hoogste - R.y;
  if (!namen.length && P.lucht > 1.4 && hoog > 6) { namen.push(hoog > 14 ? 'Mega air' : 'Big air'); punten += 60 * P.lucht + 8 * hoog; }
  if (halve % 2 && namen.length) tip('switch', R.switch ? 'Je rijdt nu switch: andersom. Tricks tellen dan extra!' : 'Weer gewoon vooruit.');
  if (namen.length) {
    if (P.lucht > 0.5) punten += 80 * P.lucht;
    if (P.wasSwitch && (n180 > 0 || flips > 0)) punten *= 1.25;
    const wiebel = yawFout > 0.55 || pitchFout > 0.6, strak = yawFout < 0.2 && pitchFout < 0.25;
    if (wiebel) punten *= 0.5; else if (strak) punten *= 1.2;
    const totaal = Math.round(punten * spel.combo / 10) * 10;
    spel.score += totaal;
    toonTrick(namen.join(' + '), '+' + totaal + (spel.combo > 1 ? ' · combo ×' + spel.combo : '') + (wiebel ? ' · wiebelig' : strak ? ' · strak geland' : ''));
    ST.spin = Math.max(ST.spin, n180); ST.flip += flips; ST.grab = Math.max(ST.grab, grabMax);
    ST.rail = Math.max(ST.rail, P.r5050 + P.rbs + P.rnose + P.rtail); ST.boardslide = Math.max(ST.boardslide, P.rbs);
    ST.press = Math.max(ST.press, P.rnose + P.rtail); ST.railHoog = Math.max(ST.railHoog, P.railHoog); ST.lift = Math.max(ST.lift, P.lift); ST.butter = Math.max(ST.butter, P.butter);
    if (cork) ST.cork++;
    if (halve % 2 && !wiebel) ST.switchLand++;
    ST.raket = Math.max(ST.raket, P.raket); ST.sprong = Math.max(ST.sprong, totaal);
    if (flips > 0 && grabMax >= 0.25) ST.flipGrab = true;
    if (!wiebel) { spel.combo = Math.min(8, spel.combo + 1); R.v += 2; spel.boost = Math.min(100, spel.boost + 15); }
    ST.combo = Math.max(ST.combo, spel.combo); spel.comboKlok = 5.5;
    geluid.trick();
  }
  ST.rots += P.rots;
  sprongLeeg();
}

// Hoe lang nog tot de landing? Vooruit rekenen over de echte berg.
function tijdTotLanden() {
  let x = R.x, y = R.y, z = R.z, vy = R.vy, t = 0;
  const vx = Math.sin(R.h) * R.v, vz = -Math.cos(R.h) * R.v, d = 0.03;
  while (t < 5) {
    vy -= FYS.gLucht * (toets.spring && vy > 0 ? 0.6 : 1) * d;
    y += vy * d; x += vx * d; z += vz * d; t += d;
    if (y <= grond(x, z)) return t;
  }
  return t;
}

function grind(r, d, y, stuur) {
  const lift = r.soort === 'lift';
  const pf = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
  if (pf > 1.05 && !lift && !R.autoPitch) return false;
  R.autoYaw = 0; R.autoPitch = 0; P.pitch = Math.round(P.pitch / TAU) * TAU; R.pitch = Math.round(R.pitch / TAU) * TAU;
  const ym = ((R.yaw % Math.PI) + Math.PI) % Math.PI, dwars = Math.abs(ym - Math.PI / 2) < 0.7;
  if (Math.round(R.yaw / Math.PI) % 2 && !dwars) R.switch = !R.switch;
  P.yaw += (dwars ? Math.PI / 2 : Math.round(R.yaw / Math.PI) * Math.PI) - R.yaw; P.yaw = Math.round(P.yaw / (Math.PI / 2)) * Math.PI / 2;
  R.yaw = dwars ? Math.PI / 2 : 0; R.railStijl = dwars || stuur ? 'bs' : '5050'; R.railBasis = R.railStijl; R.railStuur = !!stuur;
  R.rail = r; R.railD = d; R.grond = false; R.y = y; R.vy = 0; R.pitch = 0; R.pitchV = 0; R.yawV = 0; R.grabNu = ''; R.hoek = 0; R.hoekV = 0;
  R.v = Math.max(R.v, 10);
  geluid.railOp();
  spoor.breek();
  return true;
}

function stap(dt, eersteStap) {
  spel.tijd += dt;
  if (springBuffer > 0) springBuffer -= dt;
  if (R.veilig > 0) R.veilig -= dt;
  if (R.takKlok > 0) R.takKlok -= dt;
  if (R.railWegKlok > 0) { R.railWegKlok -= dt; if (R.railWegKlok <= 0) R.railWeg = null; }
  const draaiK = (toets.r ? 1 : 0) - (toets.l ? 1 : 0);
  const stuur = klem(draaiK + (toets.vr ? 1 : 0) - (toets.vl ? 1 : 0), -1, 1);
  const sVoor = -R.z;
  let i;

  if (R.val > 0) {                                   // aan het vallen: doorglijden
    R.val -= dt; R.pitch += 9 * dt;
    R.v = Math.max(4, R.v - 8 * dt);
    volgVal(dt, 2);
    R.hoek += (0 - R.hoek) * Math.min(1, dt * 2);
    R.h = R.ref + R.hoek;
    R.x += Math.sin(R.h) * R.v * dt; R.z -= Math.cos(R.h) * R.v * dt; R.y = grond(R.x, R.z); R.grond = true;
    if (R.val <= 0) { R.pitch = 0; R.yaw = 0; R.vyG = 0; R.switch = false; }
  } else if (R.rail) {                               // op een rail, box of de liftkabel
    const rl = R.rail, wasStijl = R.railStijl, lift = rl.soort === 'lift';
    R.railD += R.v * dt;
    railPunt(rl, R.railD, rp);
    R.v += (-rp.dy * FYS.hellingKracht * 0.85 + (lift ? 1.2 : 0)) * dt - R.v * 0.02 * dt;
    R.v = klem(R.v, 9, 34);
    R.x = rp.x; R.z = rp.z; R.y = rp.y;
    R.h = Math.atan2(rp.dx, -rp.dz); R.ref = R.h; R.hoek = 0; R.hoekV = 0;
    if (toets.indy && !toets.method) R.railStijl = 'nose';
    else if (toets.method && !toets.indy) R.railStijl = 'tail';
    else if (stuur && !R.railStuur) R.railStijl = (R.railStijl === 'bs') ? '5050' : 'bs';
    else if (R.railStijl === 'nose' || R.railStijl === 'tail') R.railStijl = R.railBasis || '5050';
    if (R.railStijl === '5050' || R.railStijl === 'bs') R.railBasis = R.railStijl;
    R.railStuur = !!stuur;
    if (wasStijl && wasStijl !== R.railStijl && (R.railStijl === '5050' || R.railStijl === 'bs') && (wasStijl === '5050' || wasStijl === 'bs')) { P.wissel++; piep(820, 0.06, 'square', 0.04); }
    P[{ '5050': 'r5050', bs: 'rbs', nose: 'rnose', tail: 'rtail' }[R.railStijl]] += dt;
    if (rl.soort === 'hoog') P.railHoog += dt;
    if (rl.soort === 'box') P.railBox += dt;
    if (lift) { P.lift += dt; tip('lift', aanraak ? 'Je grindt over de liftkabel!' : 'Je grindt over de liftkabel! Spring eraf voor een megasprong.'); }
    const doelYaw = R.railStijl === 'bs' ? Math.PI / 2 : 0, doelPitch = R.railStijl === 'nose' ? -0.32 : R.railStijl === 'tail' ? 0.32 : 0;
    R.yaw += (doelYaw - R.yaw) * Math.min(1, dt * 14); R.pitch += (doelPitch - R.pitch) * Math.min(1, dt * 12);
    R.lean = Math.sin(spel.tijd * 9) * 0.06; R.hurk += (0.45 - R.hurk) * Math.min(1, dt * 8);
    if (rl.soort !== 'box' && Math.random() < 0.7) poeder.stuif(1, R.x, R.y + 0.02, R.z, (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2.5, (Math.random() - 0.5) * 3, 1, 0.09, 0.3, 1);
    if (!aanraak && !lift) tip('rail', 'Op de rail: Links/Rechts wisselt, Z en X zijn nose en tail press.');
    if (springBuffer > 0) {
      springBuffer = 0; R.railWeg = rl; R.railWegKlok = 0.6;
      const hold = R.yaw; R.yaw = Math.round(R.yaw / Math.PI) * Math.PI; P.yaw += R.yaw - hold;
      P.wasSwitch = R.switch;
      opstijgen(lift ? FYS.springLift : FYS.spring);
      geluid.sprong();
    } else if (R.railD >= rl.len - 0.01) {
      const hold2 = R.yaw; R.yaw = Math.round(R.yaw / Math.PI) * Math.PI; P.yaw += R.yaw - hold2;
      R.railWeg = rl; R.railWegKlok = 0.6;
      opstijgen(1.5);
    }
  } else if (R.grond) {
    // carven: sturen draait je rijrichting. Hoe scherper de bocht, hoe meer je board op de kant staat.
    const doel = stuur * FYS.stuur, terug = stuur ? 0 : -R.hoek * 1.6;
    R.hoekV += ((stuur ? doel : terug) - R.hoekV) * Math.min(1, dt * (stuur ? 7 : 4));
    R.hoek = klem(R.hoek + R.hoekV * dt, -FYS.maxHoek, FYS.maxHoek);
    if (Math.abs(R.hoek) >= FYS.maxHoek && R.hoekV * R.hoek > 0) R.hoekV *= 0.5;
    volgVal(dt, 2.5);
    R.h = R.ref + R.hoek;
    const sh = Math.sin(R.h), ch = Math.cos(R.h);
    helling(R.x, R.z, grad);
    const daal = -(grad.x * sh - grad.y * ch);
    const sk = Math.sin(R.hoek);
    const bocht = klem(R.hoekV * R.v / 87 + sk * 0.45, -0.95, 0.95);
    R.lean += (bocht - R.lean) * Math.min(1, dt * 9);
    R.inPoeder += (poederBij(R.x, R.z) - R.inPoeder) * Math.min(1, dt * 3);
    const vm = vMax(daal);
    R.v += (FYS.duw + FYS.hellingKracht * klem(daal, -0.6, 0.9)) * dt - R.v * (FYS.dwars * sk * sk + 0.06 * Math.abs(R.hoekV)) * dt;
    if (R.boostAan) R.v += FYS.boostKracht * dt;
    if (R.v > vm) R.v -= (R.v - vm) * 1.5 * dt;
    if (R.v < FYS.vMin) R.v += (FYS.vMin - R.v) * Math.min(1, 2 * dt);
    // butter: Flip ingedrukt op de grond = op je tail balanceren
    if (toets.flip && !toets.spring) { R.butter += dt; P.butter += dt; if (spel.combo > 1) spel.comboKlok = Math.max(spel.comboKlok, 1.5); tip('butter', 'Butter! Op je tail balanceren houdt je combo vast.'); }
    else if (R.butter > 0) { if (P.butter >= 0.4) landen(0); R.butter = 0; }
    R.pitch += ((R.butter > 0 ? 0.34 : 0) - R.pitch) * Math.min(1, dt * 12);
    const hurkDoel = toets.spring ? 0.65 : Math.min(0.75, Math.abs(R.lean) * 0.9 + 0.12);
    R.hurk += (hurkDoel - R.hurk) * Math.min(1, dt * 8);
    // bewegen en de grond volgen; valt de grond weg, dan vlieg je
    const nx = R.x + sh * R.v * dt, nz = R.z - ch * R.v * dt;
    const g1 = grond(nx, nz);
    const yb = R.y + (R.vyG - FYS.gPlak * dt) * dt;
    R.x = nx; R.z = nz;
    if (g1 < yb - FYS.los) {
      R.y = yb; P.wasSwitch = R.switch; opstijgen(R.vyG - FYS.gPlak * dt);
    } else {
      R.vyG = klem((g1 - R.y) / dt, -40, 14);
      R.y = g1;
      if (springBuffer > 0) {
        springBuffer = 0; P.wasSwitch = R.switch;
        opstijgen(Math.max(R.vyG, 0) * 0.9 + FYS.spring);
        stuif(8, 1.8, 0, 0.4, 0.7, 0.9);
        geluid.sprong();
      }
    }
    if (spel.combo > 1 && R.butter <= 0) { spel.comboKlok -= dt; if (spel.comboKlok <= 0) spel.combo = 1; }
    // een box of lage rail vlak voor je: je springt er vanzelf op
    if (R.grond && R.v > 6) {
      for (const r of dingen.rails) {
        if (r === R.railWeg || (r.soort !== 'box' && r.soort !== 'rail')) continue;
        if (-R.z < r.s - 2 || -R.z > r.s + r.len * 0.4) continue;
        railDichtst(r, R.x, R.z, rd);
        if (rd.buiten || rd.d > r.len * 0.35 || rd.lat > r.breed) continue;
        if (rd.y > R.y && rd.y - R.y < 1.35) { P.wasSwitch = R.switch; grind(r, rd.d, rd.y, stuur); break; }
      }
    }
  } else {                                           // in de lucht
    P.lucht += dt;
    const yVoor = R.y;
    R.vy -= FYS.gLucht * (toets.spring && R.vy > 0 ? 0.6 : 1) * dt;
    R.y += R.vy * dt;
    if (R.y > P.hoogste) P.hoogste = R.y;
    if (stuur) R.hoek = klem(R.hoek + stuur * 1.6 * dt, -FYS.maxHoek, FYS.maxHoek);
    else R.hoek += (0 - R.hoek) * Math.min(1, dt * 0.6);
    R.h = R.ref + R.hoek;
    R.v -= 0.0012 * R.v * R.v * dt;
    R.x += Math.sin(R.h) * R.v * dt; R.z -= Math.cos(R.h) * R.v * dt;
    R.lean += (0 - R.lean) * Math.min(1, dt * 6); R.hurk += (0.25 - R.hurk) * Math.min(1, dt * 6);
    // veeg-tricks draaien vanzelf af, net op tijd voor de landing
    if (eersteStap) R.tLand = tijdTotLanden();
    const tLand = R.tLand;
    const corkNu = (toets.flip || R.autoPitch) && (draaiK !== 0 || R.autoYaw);
    if (R.autoYaw) { const ry = Math.min(24, Math.max(10.5, Math.abs(R.autoYaw) / Math.max(0.15, tLand - 0.08))), dyA = Math.sign(R.autoYaw) * Math.min(Math.abs(R.autoYaw), ry * dt); R.yaw += dyA; P.yaw += dyA; R.autoYaw -= dyA; if (Math.abs(R.autoYaw) < 1e-4) R.autoYaw = 0; R.yawV = 0; }
    else R.yawV += (draaiK * 10.5 - R.yawV) * Math.min(1, dt * 12);
    if (R.autoPitch) { const rpch = Math.min(22, Math.max(8.6, R.autoPitch / Math.max(0.15, tLand - 0.08))), dpA = Math.min(R.autoPitch, rpch * dt); R.pitch += dpA; P.pitch += dpA; R.autoPitch -= dpA; if (R.autoPitch < 1e-4) R.autoPitch = 0; R.pitchV = 0; }
    else R.pitchV += ((toets.flip ? (corkNu ? 5.25 : 8.6) : 0) - R.pitchV) * Math.min(1, dt * 12);
    if (corkNu) P.cork += dt;
    R.yaw += R.yawV * dt; P.yaw += R.yawV * dt; R.pitch += R.pitchV * dt; P.pitch += R.pitchV * dt;
    tLandMin(dt);
    if (R.autoGrab > 0) R.autoGrab -= dt;
    if (!draaiK && !R.autoYaw) { const dy = Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += klem(dy, -5 * dt, 5 * dt); P.yaw += klem(dy, -5 * dt, 5 * dt); }
    if (!toets.flip && !R.autoPitch) { const dp = Math.round(R.pitch / TAU) * TAU - R.pitch; if (Math.abs(dp) < 1.3) { R.pitch += klem(dp, -5 * dt, 5 * dt); P.pitch += klem(dp, -5 * dt, 5 * dt); } }
    R.grabNu = '';
    if (P.lucht > 0.1) {
      if ((toets.indy && toets.method) || (R.autoGrab > 0 && R.autoGrabSoort === 'raket')) { P.raket += dt; R.grabNu = 'raket'; P.tweak += dt; }
      else if (toets.indy || (R.autoGrab > 0 && R.autoGrabSoort === 'indy')) { P.indy += dt; R.grabNu = 'indy'; P.tweak += dt; }
      else if (toets.method || (R.autoGrab > 0 && R.autoGrabSoort === 'method')) { P.method += dt; R.grabNu = 'method'; P.tweak += dt; }
    }
    if (P.lucht > 0.35) tip('lucht', aanraak ? 'Veeg in de lucht! Kijk naar de pijlen voor de tricks.' : 'In de lucht: Links of Rechts is draaien. Laat op tijd los!');
    if (P.cork > 0.15) tip('cork', 'Cork: flip en draai tegelijk!');
    // hulp bij rails en de liftkabel: zweef je er vlak naast, dan trekt hij je zachtjes naar zich toe
    for (const r of dingen.rails) {
      if (r === R.railWeg) continue;
      const lift = r.soort === 'lift';
      if (!lift && R.vy >= 3) continue;
      const sNu = -R.z;
      if (sNu < r.s - 4 || sNu > r.sEind) continue;
      railDichtst(r, R.x, R.z, rd);
      if (rd.buiten || rd.d > r.len - 1.5 || rd.lat > (lift ? 4.5 : 2.4) || rd.lat < 0.02) continue;
      if (R.y < rd.y - (lift ? 4.5 : r.soort === 'hoog' ? 1.3 : 0.35) || R.y > rd.y + (lift ? 6 : 5)) continue;
      const trek = Math.min(rd.lat, (lift ? 7 : 4.5) * dt) / rd.lat;
      R.x += (rd.px - R.x) * trek; R.z += (rd.pz - R.z) * trek;
      break;
    }
    // op een rail, box of de liftkabel landen?
    for (const r of dingen.rails) {
      if (r === R.railWeg) continue;
      const sNu = -R.z;
      if (sNu < r.s - 3 || sNu > r.sEind + 3) continue;
      railDichtst(r, R.x, R.z, rd);
      if (rd.buiten || rd.d < 0.2 || rd.d > r.len - 0.8 || rd.lat > r.breed) continue;
      const lift = r.soort === 'lift', ry = rd.y;
      // de liftkabel trekt je aan: kom je er vlak onder of erop, dan grind je meteen
      const hoog = r.soort === 'hoog' && P.lucht > 0.2 && R.y > ry - 1.3 && R.y <= ry + 0.05 && R.vy > -4;
      const raak = hoog || (R.vy <= 0
        ? (yVoor >= ry - 0.06 && R.y <= ry + (lift ? 1.2 : 0.05)) || (lift && R.y > ry - 4 && R.y <= ry)
        : lift && R.y > ry - 4 && R.y <= ry + 0.3 && P.lucht > 0.25);
      if (raak && grind(r, rd.d, ry, stuur)) break;
    }
    if (!R.rail) {
      const g = grond(R.x, R.z);
      if (R.y <= g) {
        helling(R.x, R.z, grad);
        const daal = -(grad.x * Math.sin(R.h) - grad.y * Math.cos(R.h));
        const impact = Math.max(0, -(R.vy + daal * R.v));
        R.y = g;
        landen(impact);
        R.vyG = -daal * R.v;          // meteen de helling volgen, anders stuiter je
        if (impact > 13) R.v *= 0.9;
      }
    }
  }

  // munten
  const nM = dingen.pakMunten(R.x, R.y + 0.9, R.z, 1.9);
  for (i = 0; i < nM; i++) {
    ST.munten++; spel.boost = Math.min(100, spel.boost + 6); spel.score += 25 * spel.combo; spel.energie = Math.min(100, spel.energie + INST.energiePerMunt);
    geluid.munt(ST.munten);
    const m = dingen.laatsteMunt;
    if (m) poeder.stuif(minderBeweging ? 2 : 6, m.x, m.y, m.z, 0, 1.2, 0, 3, 0.16, 0.45, 1);
  }
  // rotsen
  for (const o of dingen.rotsen) {
    if (Math.abs(o.z - R.z) > o.r + 2) continue;
    const d = Math.hypot(o.x - R.x, o.z - R.z);
    if (d > o.r * 0.95 + 0.3) continue;
    if (R.y < o.y + o.r * 0.95 && !R.rail) { if (R.veilig <= 0 && R.val <= 0) vallen('Rots geraakt!'); }
    else if (!R.grond && !R.rail && !o.klaar) { o.klaar = true; P.rots++; }
  }
  // bomen: stam raken is vallen, door een kruin springen kost energie
  if (R.val <= 0 && R.veilig <= 0 && !R.rail) {
    bos.dichtbij(R.x, R.z, 7, bomenBij);
    for (i = 0; i < bomenBij.length; i += 4) {
      const bx = bomenBij[i], by = bomenBij[i + 1], bz = bomenBij[i + 2], sc = bomenBij[i + 3];
      const d = Math.hypot(bx - R.x, bz - R.z), boven = R.y - by;
      if (d < 0.42 + 0.3 * sc && boven < 2.2 * sc) { vallen('Boom geraakt!'); break; }
      const H = 11 * sc;
      if (!R.grond && boven > 1.2 * sc && boven < H) {
        const rc = 3.9 * sc * (1 - boven / H) * 0.82;
        if (d < rc) { takRaak(bx, by, bz); break; }
      }
    }
  }
  // hutten en verborgen huisjes
  for (const o of dingen.hutten) {
    const d = Math.hypot(o.x - R.x, o.z - R.z);
    if (o.geheim && !o.gevonden && d < 38) {
      o.gevonden = true; ST.geheim++; spel.score += 500 * spel.combo;
      toonTrick('Verborgen huisje!', '+' + 500 * spel.combo); piep(660, 0.25, 'sine', 0.07, 1320);
    }
    if (!o.geheim && !o.klaar && -R.z > o.s) {
      o.klaar = true;
      if (!data.vragen) { spel.energie = Math.min(100, spel.energie + INST.energieHutZonderVragen); toonTrick('Berghut', '+ energie'); }
    }
    if (d < o.r && R.y - o.y < 4.5 && R.val <= 0 && R.veilig <= 0) vallen('Tegen de hut!');
  }
  // eerste schans in zicht: een tip
  if (!spel.tips.schans) {
    for (const lijst of dingen.vormen.values()) for (const f of lijst) {
      if (f.soort === 'schans' && f.s > -R.z && f.s - -R.z < 45) tip('schans', aanraak ? 'Daar is een schans. Stuur erheen en veeg omhoog!' : 'Daar is een schans. Stuur erheen en druk op Spring!');
    }
  }
  // elke minuut snowboarden: een vragenronde
  if (data.vragen) {
    spel.vraagKlok += dt;
    if (spel.vraagKlok >= INST.vraagElke && R.grond && !R.rail && R.val <= 0) { spel.vraagKlok = 0; vragenStart(); return; }
  }
  // boost
  R.boostAan = toets.boost && spel.boost > 0 && R.val <= 0 && !R.rail;
  if (R.boostAan) spel.boost = Math.max(0, spel.boost - INST.boostVerbruik * dt);
  else spel.boost = Math.min(100, spel.boost + INST.boostLaden * dt);
  // energie
  spel.energie -= INST.energieVerbruik * dt;
  ST.meter = Math.max(ST.meter, -R.z);
  geluid.mz.intens = klem((R.v - 12) / 16, 0, 1);
  if (spel.energie <= 0 && R.grond && R.val <= 0) { spel.energie = 0; einde('Je energie is op'); return; }
  if (schud > 0) schud -= dt;
  if (sVoor < -R.z && eersteStap) controleerOpdrachten();
}

// tijdens een sprong: een trick die te laat komt, kan niet meer
function tLandMin(dt) { R.tLand = Math.max(0, R.tLand - dt); }

function controleerOpdrachten() {
  const lijst = opdrachtenNu();
  for (const o of lijst) {
    if (!data.opdr[o.id] && o.ok(ST)) {
      data.opdr[o.id] = 1; spel.nieuwKlaar.push(o.id); spel.score += 500; bewaar();
      tip('', 'Opdracht gehaald: ' + o.t + ' (+500)'); piep(660, 0.2, 'sine', 0.07, 990);
    }
  }
}

// ---------------------------------------------------------------- beeld: rijder, sneeuw en camera
const Y = new Vector3(0, 1, 0);
const _qYaw = new Quaternion(), _qTilt = new Quaternion(), _qDoel = new Quaternion(), _n = new Vector3();
const nrmGlad = new Vector3(0, 1, 0);
let grabNu = 0, luchtNu = 0;

function rijderBeeld(dt) {
  const g = rijder.groep;
  g.position.set(R.x, R.y, R.z);
  _qYaw.setFromAxisAngle(Y, -R.h);
  if (R.grond || R.rail) {
    if (R.rail) _n.set(0, 1, 0);
    else { helling(R.x, R.z, grad); _n.set(-grad.x, 1, -grad.y).normalize(); }
    nrmGlad.lerp(_n, Math.min(1, dt * 14)).normalize();
    _qTilt.setFromUnitVectors(Y, nrmGlad);
    _qDoel.multiplyQuaternions(_qTilt, _qYaw);
    g.quaternion.slerp(_qDoel, Math.min(1, dt * 16));
  } else {
    nrmGlad.lerp(Y, Math.min(1, dt * 2)).normalize();
    _qTilt.setFromUnitVectors(Y, nrmGlad);
    _qDoel.multiplyQuaternions(_qTilt, _qYaw);
    g.quaternion.slerp(_qDoel, Math.min(1, dt * 6));
  }
  const sw = R.switch ? -1 : 1;
  const d = rijder.draai;
  d.rotation.set(R.pitch, R.yaw + (R.switch ? Math.PI : 0), (R.grond ? -R.lean * 0.62 : 0) * sw, 'YXZ');
  const h = rijder.houding;
  h.hurk = R.hurk;
  h.leun = R.lean * sw * 0.9;
  h.draai = R.grond ? -R.lean * 0.4 * sw : 0;
  luchtNu += ((!R.grond && !R.rail ? 1 : 0) - luchtNu) * Math.min(1, dt * 8);
  h.lucht = luchtNu;
  h.armen = luchtNu * 0.8 + (R.rail ? 0.9 : 0);
  grabNu += ((R.grabNu ? 1 : 0) - grabNu) * Math.min(1, dt * 14);
  if (R.grabNu) h.grabSoort = R.grabNu;
  h.grab = grabNu;
  if (R.val > 0) { h.hurk = 0.8; h.armen = 1; }
  rijder.pose(dt);
}

let camH = 0, camKlaar = false, fovNu = 62, menuT = 0;
const camPos = new Vector3(), camKijk = new Vector3(), _t = new Vector3();

function cameraSpel(dt) {
  const cam = om.camera;
  const v01 = klem((R.v - 8) / 24, 0, 1);
  const doelH = R.h;
  camH += hoekVerschil(doelH, camH) * Math.min(1, dt * (R.grond ? 3.2 : 1.6));
  const achter = 5.2 + v01 * 1.0 + (R.boostAan ? 0.5 : 0);
  const boven = 1.75 + v01 * 0.3;
  const tx = R.x - Math.sin(camH) * achter, tz = R.z + Math.cos(camH) * achter;
  const lucht = !R.grond && !R.rail;
  let ty = R.y + boven + (lucht ? 0.6 : 0);
  ty = Math.max(ty, grond(tx, tz) + 0.9);
  if (!camKlaar) { camPos.set(tx, ty, tz); camKlaar = true; }
  camPos.x += (tx - camPos.x) * Math.min(1, dt * 10);
  camPos.z += (tz - camPos.z) * Math.min(1, dt * 10);
  camPos.y += (ty - camPos.y) * Math.min(1, dt * (lucht ? 4 : 9));
  camPos.y = Math.max(camPos.y, grond(camPos.x, camPos.z) + 0.8);
  const vooruit = 9 + v01 * 3;
  camKijk.set(R.x + Math.sin(camH) * vooruit, R.y + 0.55 - (lucht ? 0.8 : 0), R.z - Math.cos(camH) * vooruit);
  cam.position.copy(camPos);
  if (schud > 0 && !minderBeweging) {
    const a = schud * 0.35, t = spel.tijd * 37;
    cam.position.x += Math.sin(t) * a; cam.position.y += Math.sin(t * 1.3 + 1) * a * 0.7; cam.position.z += Math.sin(t * 0.7 + 2) * a * 0.5;
  } else if (!minderBeweging && R.grond && v01 > 0.6) {
    cam.position.y += Math.sin(spel.tijd * 31) * 0.012 * v01;     // klein trillen bij hoge snelheid
  }
  cam.lookAt(camKijk);
  const fov = om.basisFov + 12 * v01 + (R.boostAan ? 6 : 0);
  fovNu += (fov - fovNu) * Math.min(1, dt * 3);
  if (Math.abs(cam.fov - fovNu) > 0.05) { cam.fov = fovNu; cam.updateProjectionMatrix(); poeder.zetSchaal(om.renderer.domElement.clientHeight || innerHeight, fovNu); }
}

function cameraMenu(dt) {
  const cam = om.camera;
  if (!minderBeweging) menuT += dt;
  const a = R.h + 0.55 + Math.sin(menuT * 0.16) * 0.5;
  const r = 6.4;
  const x = R.x - Math.sin(a) * r, z = R.z + Math.cos(a) * r;
  cam.position.set(x, Math.max(grond(x, z) + 1.0, R.y + 1.55), z);
  camKijk.set(R.x + Math.sin(R.h) * 14 - Math.cos(R.h) * 2.5, R.y - 0.5, R.z - Math.cos(R.h) * 14 - Math.sin(R.h) * 2.5);
  cam.lookAt(camKijk);
  if (Math.abs(cam.fov - om.basisFov) > 0.05) { cam.fov = om.basisFov; cam.updateProjectionMatrix(); }
  fovNu = cam.fov;
  camPos.copy(cam.position); camKlaar = false; camH = R.h;
}

// sneeuw: spoor en poeder
function sneeuwBeeld(dt) {
  if (staat !== 'spel') return;
  const sh = Math.sin(R.h), ch = Math.cos(R.h);
  if (R.grond && R.val <= 0) {
    helling(R.x, R.z, grad);
    _n.set(-grad.x, 1, -grad.y).normalize();
    spoor.voeg(R.x, R.y, R.z, sh, -ch, _n.x, _n.y, _n.z, 0.17, R.inPoeder * 0.8 + Math.abs(R.lean) * 0.3);
    const v01 = klem((R.v - 6) / 24, 0, 1);
    // altijd een beetje stuifsneeuw, veel meer in het poeder
    const n = dt * (8 + 30 * v01 + 130 * R.inPoeder * v01);
    if (Math.random() < n % 1) stuif(1, 0.6 + R.inPoeder * 1.5, 0, 0.5, 0.45 + R.inPoeder * 0.4, 0.8);
    if (n >= 1) stuif(Math.floor(n), 0.6 + R.inPoeder * 1.5, 0, 0.5, 0.45 + R.inPoeder * 0.4, 0.8);
    // een muur van sneeuw aan de buitenkant van een scherpe bocht
    const spray = Math.abs(R.hoekV) * R.v / 33;
    if (spray > 0.9) {
      const kant = R.hoekV > 0 ? -1 : 1;
      const aantal = dt * spray * (40 + 60 * R.inPoeder);
      stuif(aantal + (Math.random() < aantal % 1 ? 1 : 0), 1.8 + spray * 0.5, kant * (1 + spray * 0.4), 0.3, 0.55 + spray * 0.12, 0.9);
    }
    if (R.boostAan && Math.random() < dt * 40) stuif(1, 1.2, 0, 0.8, 0.5, 0.6);
  }
}

function beeld(dt) {
  rijderBeeld(dt);
  if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') cameraSpel(staat === 'spel' ? dt : 0);
  else cameraMenu(dt);
}

// ---------------------------------------------------------------- de wereld bijhouden
let planKlok = 0;
const kijk = new Vector3();
function wereldBij(dt) {
  focus.set(R.x, R.y, R.z);
  planKlok -= dt;
  if (planKlok <= 0) { terrein.plan(focus); planKlok = 0.35; }
  terrein.werk(3);
  bos.volg(terrein, 1.5);
  om.camera.getWorldDirection(kijk);
  bos.teken(om.camera.position, kijk);
  ver.werk(focus, 1);
  if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') {
    dingen.genereer(-R.z + 650);
    if ((frameNr & 31) === 0) dingen.ruimOp(-R.z - 120);
  }
  if (staat !== 'vraag' && staat !== 'pauze') {
    dingen.bijwerken(dt, om.camera.position.x, om.camera.position.z);
    poeder.stap(dt);
  }
}

// ---------------------------------------------------------------- snelheid bewaken: zakt het beeld, dan minder pixels
const bewaak = { t: 0, n: 0, som: 0, slecht: 0, goed: 0 };
function bewaakSnelheid(dt) {
  if (TEST || staat === 'laden') return;
  bewaak.som += dt; bewaak.n++;
  if (bewaak.som < 2) return;
  const gem = bewaak.som / bewaak.n;
  bewaak.som = 0; bewaak.n = 0;
  if (gem > 1 / 40) {
    bewaak.slecht++; bewaak.goed = 0;
    if (!om.zetPixelVerhouding(om.pr - 0.2) && bewaak.slecht >= 3) verlaagNiveau();
  } else if (gem < 1 / 57) {
    bewaak.goed++; bewaak.slecht = 0;
    if (bewaak.goed >= 3) { om.zetPixelVerhouding(om.pr + 0.1); bewaak.goed = 0; }
  } else { bewaak.slecht = 0; bewaak.goed = 0; }
}
function verlaagNiveau() {
  const volgend = om.niveau.naam === 'hoog' ? 'midden' : om.niveau.naam === 'midden' ? 'laag' : null;
  if (!volgend) return;
  bewaarNiveau(volgend);
  const n = NIVEAUS[volgend];
  om.niveau = n;
  om.zon.shadow.mapSize.set(n.schaduw, n.schaduw);
  if (om.zon.shadow.map) { om.zon.shadow.map.dispose(); om.zon.shadow.map = null; }
  om.maakNabewerking();
  om.pr = n.pr;
  om.zetPixelVerhouding(n.pr);
  om.pasAan();
  bewaak.slecht = 0;
}

// ---------------------------------------------------------------- HUD
let hudOud = {};
function zet(id, waarde) { if (hudOud[id] !== waarde) { hudOud[id] = waarde; $(id).textContent = waarde; } }
function hud() {
  zet('hScore', String(Math.round(spel.score))); zet('hMunt', String(ST.munten)); zet('hAfstand', String(Math.round(Math.max(0, -R.z - 10))));
  zet('hSnel', String(Math.round(R.v * 3.6 / 5) * 5));
  if (data.vragen) {
    const sec = Math.max(0, Math.ceil(INST.vraagElke - spel.vraagKlok));
    zet('hHut', sec > 0 ? 'vragen over ' + Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) : 'vragen!');
  } else {
    const vh = dingen.hutten.filter((o) => !o.geheim && !o.klaar && o.s > -R.z)[0];
    const nog = vh ? Math.max(0, Math.round((vh.s + R.z) / 10) * 10) : 0;
    zet('hHut', vh ? (nog > 0 ? 'berghut over ' + nog + ' m' : 'berghut!') : 'berghut verderop');
  }
  const bo = Math.round(spel.boost);
  if (hudOud.bo !== bo) { hudOud.bo = bo; $('hBoost').style.transform = 'scaleX(' + (bo / 100) + ')'; $('kBoost').classList.toggle('leeg', bo < 3); }
  const e = Math.round(klem(spel.energie, 0, 100));
  if (hudOud.e !== e) { hudOud.e = e; $('hEnergieBalk').style.transform = 'scaleX(' + (e / 100) + ')'; $('hEnergie').setAttribute('aria-valuenow', e); $('hEnergie').classList.toggle('laag', e < 25); }
  if (hudOud.c !== spel.combo) { hudOud.c = spel.combo; $('hCombo').hidden = spel.combo < 2; $('hComboN').textContent = spel.combo; }
}
let trickKlok = 0, tipKlok = 0;
function toonTrick(naam, onder, fout) {
  const el = $('trick'); el.textContent = naam;
  if (onder) { const sm = document.createElement('small'); sm.textContent = onder; el.appendChild(sm); }
  el.classList.toggle('fout', !!fout); el.classList.add('zie');
  clearTimeout(trickKlok); trickKlok = setTimeout(() => el.classList.remove('zie'), 1700);
}
function tip(sleutel, tekst) {
  if (sleutel) { if (spel.tips[sleutel]) return; spel.tips[sleutel] = 1; }
  const el = $('tip'); el.textContent = tekst; el.classList.add('zie');
  clearTimeout(tipKlok); tipKlok = setTimeout(() => el.classList.remove('zie'), 3200);
}

// ---------------------------------------------------------------- vragen
const hut = { lijst: [], i: 0, fout: 0 };
function schud4(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function kiesVragen(n) {
  const sd = setData(SET.id);
  let pool = [];
  SET.vragen.forEach((v, i) => { if ((!HOOFDSTUK || v.h === HOOFDSTUK) && !spel.gehad[i]) pool.push(i); });
  if (pool.length < n) { spel.gehad = {}; pool = []; SET.vragen.forEach((v, i) => { if (!HOOFDSTUK || v.h === HOOFDSTUK) pool.push(i); }); }
  pool.sort((a, b) => ((sd.fout[a] ? -2 : 0) + (sd.gezien[a] || 0) + Math.random() * 0.9) - ((sd.fout[b] ? -2 : 0) + (sd.gezien[b] || 0) + Math.random() * 0.9));
  return pool.slice(0, n);
}
function toon(id) {
  ['laden', 'schermStof', 'schermStart', 'schermVraag', 'schermPauze', 'schermEind'].forEach((s) => { const el = $(s); if (el) el.hidden = s !== id; });
  $('hud').hidden = !(staat === 'spel' || staat === 'vraag' || staat === 'pauze');
}
function vragenStart() {
  staat = 'vraag'; losAlles(); geluid.muziekDemp(); geluid.ritZet(0, 0, false, false, 0);
  hut.lijst = kiesVragen(INST.vragenPerHut); hut.i = 0; hut.fout = 0;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
function vraagToon() {
  const idx = hut.lijst[hut.i], v = SET.vragen[idx];
  $('vKop').textContent = 'Vragenronde · vraag ' + (hut.i + 1) + ' van ' + hut.lijst.length;
  $('vVraag').textContent = v.vraag; $('vNa').hidden = true;
  const doos = $('vOpties'); doos.textContent = '';
  schud4([v.goed].concat(v.fout)).forEach((tekst) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'optie'; b.dataset.tekst = tekst;
    const nr = document.createElement('span'); nr.className = 'nr'; nr.setAttribute('aria-hidden', 'true'); nr.textContent = doos.children.length + 1;
    b.appendChild(nr); b.appendChild(document.createTextNode(tekst));
    b.addEventListener('click', () => antwoord(b, tekst === v.goed, v, idx));
    doos.appendChild(b);
  });
  $('vVraag').focus();
}
function antwoord(knop, goed, v, idx) {
  const sd = setData(SET.id);
  Array.prototype.forEach.call($('vOpties').children, (b) => { b.disabled = true; if (b.dataset.tekst === v.goed) b.classList.add('goed'); });
  spel.gehad[idx] = 1; sd.gezien[idx] = (sd.gezien[idx] || 0) + 1; spel.vragen++;
  const o = $('vOordeel');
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
$('bVerder').addEventListener('click', () => {
  hut.i++;
  if (hut.i < hut.lijst.length) { vraagToon(); return; }
  spel.foutloosRij = hut.fout ? 0 : spel.foutloosRij + 1; ST.foutloos = Math.max(ST.foutloos, spel.foutloosRij);
  spel.etappe++; staat = 'spel'; R.veilig = 1.2; laatste = 0; toon(''); $('spel').focus(); geluid.muziekOpen();
  tip('', 'Etappe ' + spel.etappe + '. Het gaat steeds sneller!');
  controleerOpdrachten();
});

// ---------------------------------------------------------------- schermen
function lijstOpdr(el, lijst, nieuw) {
  el.textContent = '';
  lijst.forEach((o) => { const li = document.createElement('li'); li.textContent = o.t; if (data.opdr[o.id]) li.className = 'klaar' + (nieuw && nieuw.indexOf(o.id) >= 0 ? ' nieuw' : ''); el.appendChild(li); });
}
function startScherm() {
  staat = 'start';
  const sd = setData(SET.id);
  if (rijder && (Math.abs(R.z + 10) > 1 || R.val > 0)) ritNieuw();
  $('sVak').textContent = SET.vak; $('sTitel').textContent = SET.titel; $('sCheck').hidden = !!SET.gecontroleerd;
  $('sRecord').textContent = sd.best; $('sRitten').textContent = sd.ritten; $('sOpdr').textContent = aantalOpdrKlaar() + '/' + OPDRACHTEN.length;
  $('sNiveau').textContent = niveauNu(); lijstOpdr($('sOpdrLijst'), opdrachtenNu());
  const fs = $('sHoofdstukken'), hs = [];
  SET.vragen.forEach((v) => { if (v.h && hs.indexOf(v.h) < 0) hs.push(v.h); });
  while (fs.children.length > 1) fs.removeChild(fs.lastChild);
  [''].concat(hs.length > 1 ? hs : []).forEach((h) => {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
    i.type = 'radio'; i.name = 'hoofdstuk'; i.value = h; i.checked = h === HOOFDSTUK; s.textContent = h || 'Alles';
    i.addEventListener('change', () => { HOOFDSTUK = h; }); l.appendChild(i); l.appendChild(s); fs.appendChild(l);
  });
  fs.hidden = hs.length < 2;
  $('sGeluid').checked = data2.geluid; $('sMuziek').checked = data.muziek; $('sVragen').checked = data.vragen;
  toon('schermStart');
}
function start() {
  if (!SET) return;
  geluid.wakker(); geluid.muziekStart(); geluid.ritStart();
  ritNieuw(); staat = 'spel'; hudOud = {}; laatste = 0; toon(''); hud();
  tip('begin', aanraak ? 'Houd links of rechts van je snowboarder vast om te sturen. Veeg omhoog om te springen!' : 'Stuur met Links en Rechts. Pak de munten!');
  $('spel').focus();
}
function einde(reden) {
  staat = 'eind'; losAlles(); geluid.muziekStop(); geluid.ritStop();
  const sd = setData(SET.id), score = Math.round(spel.score), record = score > sd.best && score > 0;
  sd.ritten++; if (record) sd.best = score; bewaar();
  $('eBoven').textContent = reden || 'Rit klaar'; $('eScore').textContent = score + ' punten';
  $('eRecord').textContent = record ? 'Nieuw record!' : 'Je record is ' + sd.best + ' punten.';
  $('eAfstand').textContent = Math.round(Math.max(0, -R.z - 10)); $('eVragen').textContent = spel.goed + '/' + spel.vragen; $('eSprong').textContent = ST.sprong;
  const n = niveauNu(), getoond = OPDRACHTEN.filter((o) => spel.nieuwKlaar.indexOf(o.id) >= 0 || o.n === n);
  lijstOpdr($('eOpdr'), getoond, spel.nieuwKlaar);
  const fl = $('eFout'); fl.textContent = ''; const gezien = {};
  spel.fouten.forEach((idx) => {
    if (gezien[idx]) return; gezien[idx] = 1;
    const v = SET.vragen[idx], li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = v.vraag; s.textContent = 'Juiste antwoord: ' + v.goed; li.appendChild(b); li.appendChild(s); fl.appendChild(li);
  });
  $('eFoutBlok').hidden = !spel.fouten.length;
  toon('schermEind'); $('eScore').focus();
}

function stofScherm() {
  staat = 'stof';
  const doos = $('stofLijst'); doos.textContent = '';
  (window.SNOW_SETS || []).forEach((s) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'stof';
    const l = document.createElement('div'), t = document.createElement('b'), o = document.createElement('span'), a = document.createElement('i');
    t.textContent = s.titel; o.textContent = s.vak; a.textContent = s.aantal + ' vragen';
    l.appendChild(t); l.appendChild(o); b.appendChild(l); b.appendChild(a);
    b.addEventListener('click', () => laadSet(s.id, true)); doos.appendChild(b);
  });
  if (!(window.SNOW_SETS || []).length) { $('stofFout').textContent = 'De vragen konden niet laden. Probeer het later opnieuw.'; $('stofFout').hidden = false; }
  toon('schermStof');
}
function zetAdres(id) {
  try {
    const p = new URLSearchParams(location.search);
    if (id) p.set('set', id); else p.delete('set');
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  } catch (e) { /* */ }
}
function laadSet(id, adresZetten) {
  if (!/^[a-z0-9]+$/.test(id)) { stofScherm(); return; }
  const s = document.createElement('script'); s.src = '../vragen/' + id + '.js?v=20261212c';
  s.onload = () => {
    if (!window.SNOW_SET || window.SNOW_SET.id !== id || !window.SNOW_SET.vragen.length) { s.onerror(); return; }
    SET = window.SNOW_SET; HOOFDSTUK = '';
    if (adresZetten) zetAdres(id);
    if (staat !== 'laden') startScherm(); else wachtendeSet = true;
  };
  s.onerror = () => { stofScherm(); $('stofFout').textContent = 'Deze vragen konden niet laden. Kies een andere set of probeer het later opnieuw.'; $('stofFout').hidden = false; };
  document.head.appendChild(s);
}
let wachtendeSet = false;

// tabbladen op het startscherm
const TABS = [['tabOpdr', 'pOpdr'], ['tabUitleg', 'pUitleg'], ['tabTricks', 'pTricks']];
TABS.forEach((p) => { $(p[0]).addEventListener('click', () => { TABS.forEach((q2) => { const aan = q2 === p; $(q2[0]).setAttribute('aria-selected', aan ? 'true' : 'false'); $(q2[1]).hidden = !aan; }); }); });

$('bStart').addEventListener('click', start);
$('bOpnieuw').addEventListener('click', start);
$('bNaarStart').addEventListener('click', startScherm);
$('bAndereStof').addEventListener('click', () => { zetAdres(''); stofScherm(); });
$('sGeluid').addEventListener('change', function () { data2.geluid = this.checked; geluid.effecten = this.checked; bewaar2(); piep(660, 0.12, 'sine', 0.06); });
function pauze() { if (staat !== 'spel') return; staat = 'pauze'; losAlles(); geluid.muziekDemp(); geluid.ritZet(0, 0, false, false, 0); $('pMuziek').checked = data.muziek; toon('schermPauze'); $('bDoor').focus(); }
$('bPauze').addEventListener('click', pauze);
$('bDoor').addEventListener('click', () => { if (document.activeElement) document.activeElement.blur(); staat = 'spel'; laatste = 0; toon(''); $('spel').focus(); geluid.muziekOpen(); });
function zetMuziek(aan) {
  data.muziek = aan; geluid.muziekAan = aan; bewaar(); $('sMuziek').checked = aan; $('pMuziek').checked = aan;
  if (!aan) geluid.muziekStop(); else if (staat === 'spel') geluid.muziekStart(); else if (staat === 'pauze') { geluid.muziekStart(); geluid.muziekDemp(); }
}
$('sMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('sVragen').addEventListener('change', function () { data.vragen = this.checked; data.vragenZelf = true; data.vragenZelfNu = true; bewaar(); hudOud = {}; });
$('pMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('bStop').addEventListener('click', () => einde('Rit gestopt'));
document.addEventListener('visibilitychange', () => { if (document.hidden) { pauze(); geluid.slaap(); } else geluid.verder(); });

// ---------------------------------------------------------------- besturing
const KNOPPEN = { kBoost: 'boost', kLinks: 'l', kRechts: 'r', kSpring: 'spring', kFlip: 'flip', kIndy: 'indy', kMethod: 'method' };
function druk(naam, aan) { if (aan && naam === 'spring' && !toets.spring) springBuffer = 0.14; toets[naam] = aan; }
let vingers = {}, veeg = {};
function losAlles() {
  vingers = {}; veeg = {};
  kompasOud = 'x'; $('kompas').classList.remove('zie'); $('railTik').classList.remove('zie');
  Object.keys(toets).forEach((k) => { toets[k] = false; });
  Object.keys(KNOPPEN).forEach((id) => $(id).classList.remove('aan'));
}
Object.keys(KNOPPEN).forEach((id) => {
  const el = $(id), naam = KNOPPEN[id];
  const aan = (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) { /* */ } el.classList.add('aan'); druk(naam, true); };
  const uit = (e) => { e.preventDefault(); el.classList.remove('aan'); druk(naam, false); };
  el.addEventListener('pointerdown', aan); el.addEventListener('pointerup', uit); el.addEventListener('pointercancel', uit); el.addEventListener('lostpointercapture', uit);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); druk(naam, true); } });
  el.addEventListener('keyup', (e) => { if (e.key === 'Enter') { e.preventDefault(); druk(naam, false); } });
});
const KAART = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ' ': 'spring', ArrowUp: 'spring', w: 'spring', W: 'spring', f: 'flip', F: 'flip', ArrowDown: 'flip', z: 'indy', Z: 'indy', x: 'method', X: 'method', Shift: 'boost', b: 'boost', B: 'boost' };
window.addEventListener('keydown', (e) => {
  const bezig = document.activeElement && /^(BUTTON|INPUT|A)$/.test(document.activeElement.tagName);
  if (staat === 'vraag' && /^[1-4]$/.test(e.key) && $('vNa').hidden) { const o = $('vOpties').children[+e.key - 1]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
  if (staat === 'vraag' && e.key === 'Enter' && !$('vNa').hidden && document.activeElement !== $('bVerder')) { e.preventDefault(); $('bVerder').click(); return; }
  if ((staat === 'start' || staat === 'eind') && e.key === 'Enter' && !bezig) { e.preventDefault(); start(); return; }
  if (staat === 'pauze' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { e.preventDefault(); $('bDoor').click(); return; }
  if (staat === 'spel' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { pauze(); return; }
  if (staat !== 'spel' || !KAART[e.key] || e.repeat) { if (staat === 'spel' && KAART[e.key]) e.preventDefault(); return; }
  e.preventDefault(); druk(KAART[e.key], true);
});
window.addEventListener('keyup', (e) => { if (KAART[e.key]) druk(KAART[e.key], false); });
const cv = $('spel');
cv.tabIndex = -1;
// iPad: tik (en houd vast) links of rechts van je snowboarder om die kant op te sturen
function vingerKant() {
  let l = false, r = false;
  Object.keys(vingers).forEach((k) => { if (vingers[k] === 'l') l = true; else r = true; });
  toets.vl = l; toets.vr = r; $('kLinks').classList.toggle('aan', l); $('kRechts').classList.toggle('aan', r);
}
function vingerNeer(e) {
  if (staat !== 'spel') return;
  e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* */ }
  geluid.wakker();
  if (R.rail) { springBuffer = 0.14; veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: true }; return; }
  veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: false };
  vingers[e.pointerId] = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; vingerKant();
}
// vegen = vette tricks: omhoog springen (op de grond) of flip (in de lucht), opzij 360, omlaag grab
function veegTrick(r) {
  if (staat !== 'spel' || R.val > 0) return;
  const laag = !R.grond && !R.rail && R.y - grond(R.x, R.z) < 1.4 && P.lucht < 0.3 && R.vy < 8;   // een hobbeltje telt als grond
  if (R.grond || R.rail || laag) {
    if (r !== 'op' && r !== 'corkL' && r !== 'corkR') return;
    if (laag) { P.wasSwitch = R.switch; opstijgen(Math.max(R.vy, 0) + FYS.spring); stuif(6, 1.6, 0, 0.3); geluid.sprong(); }
    else springBuffer = 0.14;
    return;
  }
  // alleen een trick erbij als die nog voor de landing af kan: zo land je altijd recht
  const tijd = tijdTotLanden() - 0.1;
  if (r === 'op') { if (((R.autoPitch || 0) + TAU) / tijd > 21) return veegTeLaat(); R.autoPitch = (R.autoPitch || 0) + TAU; }
  else if (r === 'links' || r === 'rechts') {
    const nieuw = (R.autoYaw || 0) + (r === 'rechts' ? TAU : -TAU);
    if (Math.abs(nieuw) / tijd > 23) return veegTeLaat();
    R.autoYaw = nieuw;
  } else if (r === 'corkL' || r === 'corkR') {
    const ny = (R.autoYaw || 0) + (r === 'corkR' ? TAU : -TAU), np = (R.autoPitch || 0) + TAU;
    if (Math.abs(ny) / tijd > 23 || np / tijd > 21) return veegTeLaat();
    R.autoYaw = ny; R.autoPitch = np;
  } else if (r === 'neer') { R.autoGrabSoort = R.autoGrab > 0 ? (R.autoGrabSoort === 'indy' ? 'method' : 'raket') : 'indy'; R.autoGrab = 0.85; }
  R.tLand = tijdTotLanden();
  piep(r === 'neer' ? 520 : 610, 0.05, 'sine', 0.035, r === 'neer' ? 420 : 820);
  tip('veeg2', 'Veeg vaker voor een dubbele trick!');
}
function veegTeLaat() { piep(200, 0.06, 'triangle', 0.03); tip('telaat', 'Te laat voor nog een trick. Veeg vroeg in je sprong!'); }
function vingerBeweeg(e) {
  const v = veeg[e.pointerId];
  if (v && !v.klaar) {
    const dx = e.clientX - v.x, dy = e.clientY - v.y, d = Math.sqrt(dx * dx + dy * dy);
    const nu = performance.now();
    if (nu - v.t > 600) { v.x = e.clientX; v.y = e.clientY; v.t = nu; }
    else if (d > 45) {
      v.klaar = true; delete vingers[e.pointerId]; vingerKant();
      const schuin = dy < 0 && Math.abs(dx) > Math.abs(dy) * 0.5 && Math.abs(dy) > Math.abs(dx) * 0.5;
      veegTrick(schuin ? (dx < 0 ? 'corkL' : 'corkR') : Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 'op' : 'neer') : (dx < 0 ? 'links' : 'rechts'));
      return;
    }
  }
  if (vingers[e.pointerId]) { const k = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; if (k !== vingers[e.pointerId]) { vingers[e.pointerId] = k; vingerKant(); } }
}
function vingerOp(e) { delete veeg[e.pointerId]; if (vingers[e.pointerId]) { delete vingers[e.pointerId]; vingerKant(); } }
cv.addEventListener('pointerdown', vingerNeer); cv.addEventListener('pointermove', vingerBeweeg);
cv.addEventListener('pointerup', vingerOp); cv.addEventListener('pointercancel', vingerOp); cv.addEventListener('lostpointercapture', vingerOp);
cv.addEventListener('contextmenu', (e) => e.preventDefault());

// trick-kompas (alleen op een aanraakscherm): in een echte sprong de pijlen tonen, op een rail "tik om eraf te springen"
let kompasOud = '';
function kompasZet() {
  let nu = '';
  if (aanraak && staat === 'spel' && R.val <= 0) {
    if (R.rail) nu = 'rail';
    else if (!R.grond && P.lucht > 0.12 && (R.y - grond(R.x, R.z) > 1.8 || R.autoYaw || R.autoPitch) && R.tLand > 0.3) nu = 'lucht';
  }
  if (nu === kompasOud) return;
  kompasOud = nu; $('kompas').classList.toggle('zie', nu === 'lucht'); $('railTik').classList.toggle('zie', nu === 'rail');
}

// ---------------------------------------------------------------- lus
let laatste = 0, frameNr = 0;
function frame(dt) {
  frameNr++;
  if (staat === 'spel') {
    const n = Math.max(1, Math.ceil(dt / 0.0125));
    for (let i = 0; i < n && staat === 'spel'; i++) stap(dt / n, i === 0);
    if (staat === 'spel') {
      sneeuwBeeld(dt);
      geluid.ritZet(R.v, klem(Math.abs(R.hoekV) / 3, 0, 1), !R.grond && !R.rail, !!R.rail, R.inPoeder);
      hud(); kompasZet();
    }
  }
  if (staat === 'start' || staat === 'stof' || staat === 'eind') {
    // de rijder staat klaar bovenaan
    rijder.houding.hurk = 0.12 + Math.sin(menuT * 1.3) * 0.03;
  }
  wereldBij(dt);
  beeld(staat === 'vraag' || staat === 'pauze' ? 0 : dt);
  om.volgZon(focus);
  om.teken(dt);
  bewaakSnelheid(dt);
}
function lus(nu) {
  const t = nu / 1000;
  const dt = laatste ? Math.min(0.05, t - laatste) : 0.016;
  laatste = t;
  try { frame(dt); } catch (e) { console.error(e); }
  requestAnimationFrame(lus);
}

// ---------------------------------------------------------------- begin
function geenWebGL() {
  const el = $('laden');
  el.querySelector('h2').textContent = 'Deze versie werkt niet op dit apparaat';
  el.querySelector('.laadbalk').hidden = true;
  const p = el.querySelector('p.intro');
  p.textContent = 'Je apparaat kan de nieuwe 3D-berg niet tekenen. Speel de gewone Poederrit.';
  const a = $('oudLink');
  a.hidden = false;
  a.href = '../index.html' + location.search;
}

async function begin() {
  const gekozen = (location.search.match(/[?&]set=([a-z0-9]+)/) || [])[1];
  if (gekozen) laadSet(gekozen, false);
  toon('laden');
  const balk = $('laadBalk');
  try {
    const test = document.createElement('canvas').getContext('webgl2');
    if (!test) { geenWebGL(); return; }
    await bouwWereld((f) => { balk.style.transform = 'scaleX(' + f.toFixed(3) + ')'; });
  } catch (e) {
    console.error(e);
    geenWebGL();
    return;
  }
  staat = 'stof';
  if (gekozen && SET) startScherm();
  else if (gekozen && !SET) { staat = 'start'; toon(''); wachtendeSet = true; const wacht = setInterval(() => { if (SET) { clearInterval(wacht); startScherm(); } }, 50); setTimeout(() => { if (!SET) { clearInterval(wacht); stofScherm(); } }, 8000); }
  else stofScherm();
  window.__klaar = true;
  if (!TEST) requestAnimationFrame(lus);
  else frame(0.016);
}

// voor het testen
window.__poederrit = {
  R: () => R, P: () => P, spel: () => spel, ST: () => ST, staat: () => staat, toets, druk, veegTrick, start, einde,
  frame: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) frame(dt); },
  stap: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) { stap(dt, true); wereldBij(dt); } },
  dingen: () => dingen, om: () => om, rijder: () => rijder, terrein: () => terrein, bos: () => bos, poeder: () => poeder,
  zet: (x, z, h, v) => {
    R.x = x; R.z = z; R.y = grond(x, z); R.h = h; R.ref = h; R.hoek = 0; R.hoekV = 0; R.v = v; R.grond = true; R.vy = 0; R.rail = null;
    helling(x, z, grad); R.vyG = (grad.x * Math.sin(h) - grad.y * Math.cos(h)) * v; camKlaar = false; spoor.breek();
  },
  cam: () => { camKlaar = false; camH = R.h; },
  tijdTotLanden, midden, grond,
};
begin();
