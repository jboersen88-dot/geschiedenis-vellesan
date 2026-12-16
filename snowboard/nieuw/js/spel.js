// Poederrit 2.0 · het spel: besturing, tricks, munten, klokjes, goed-of-fout-poorten, tijd, de lawine, de slalom, de klassenrit, schermen en de camera.
// Echte 3D met Three.js. De spelregels zijn dezelfde als in de eerste Poederrit (../index.html),
// die blijft bestaan als terugval. Opslag op het apparaat gebruikt dezelfde sleutel, dus records
// en opdrachten lopen gewoon door.

import { Vector3, Quaternion, MathUtils } from './motor.js?v=20261215d';
import { Omgeving, kiesNiveau, bewaarNiveau, NIVEAUS } from './omgeving.js?v=20261215d';
import { Terrein, VerTerrein, maakSneeuwMateriaal, laadTexturen, grond, helling, midden, breedte } from './wereld.js?v=20261215d';
import { Bos } from './bos.js?v=20261215d';
import { Rijder } from './rijder.js?v=20261215d';
import { Spoor, Poeder } from './sneeuw.js?v=20261215d';
import { Dingen, valHoek, railPunt, railDichtst } from './dingen.js?v=20261215d';
import { Geluid } from './geluid.js?v=20261215d';
import { Poorten, BOOG_AF, POORT_BREED } from './poorten.js?v=20261215d';
import { Vragenrij } from './vragenrij.js?v=20261215d';
import { telOp, maakCode } from './code.js?v=20261215d';
import { Lawine } from './lawine.js?v=20261215d';
import { Slalom } from './slalom.js?v=20261215d';
import { KlasRit } from './klasrit.js?v=20261215d';
import * as W from './winkel.js?v=20261215d';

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
  vragenPerHut: 3,          // meerkeuzevragen per ronde (slalom)
  startTijd: 90,            // seconden op de klok bij de start
  maxTijd: 240,             // meer kan er niet op de klok
  tijdPerKlok: 5,           // een klokje op de piste
  tijdPerGoed: 10,          // een goed antwoord bij een poort
  tijdBijVal: 3,
  tijdBijTak: 2,
  tijdHutZonderVragen: 20,  // als de vragen uit staan: zoveel tijd erbij bij elke berghut
  eerstePoort: 7,           // seconden rijden voor de eerste vraag
  poortPauze: 6,            // seconden rijden tussen twee vragen
  poortSec: 3.3,            // de poorten verschijnen zoveel seconden rijden voor je
  boostVerbruik: 34,        // boost: procent per seconde
  boostLaden: 5,            // boost: procent per seconde vanzelf terug
  puntenPerGoed: 300,
  // de slalom (rit "Slalom"): eerst vragen, elk goed antwoord geeft seconden voor de slalom
  slalomVragen: 6,          // zoveel vragen vooraf
  slalomBasis: 30,          // seconden die je altijd krijgt (een foutloze rit duurt ongeveer 33 seconden)
  slalomPerGoed: 6,         // seconden per goed antwoord
  slalomPoorten: 16,        // poorten in de baan
  slalomAfstand: 38,        // meter tussen twee poorten (gemiddeld)
  slalomUit: 6,             // zo ver om en om links en rechts van het midden van de piste (meter)
  slalomMis: 1,             // een poort gemist: zoveel seconden eraf
  puntenPerPoort: 150,
  puntenPerSeconde: 50,     // bij de finish: per seconde die over is
  puntenFinish: 1000,
  // de lawine (rit "Lawine")
  lawineStart: 175,         // zo ver achter je breekt hij los (meter)
  lawineIntro: 3.4,         // seconden kijken voor je wegrijdt
  lawineV0: 19, lawineV1: 26, lawineOpbouw: 150,   // snelheid (m/s): begin, na lawineOpbouw seconden
  lawineTerugGoed: 22,      // goed antwoord: zoveel meter valt hij terug
  lawineDuwFout: 24,        // fout antwoord: zoveel meter komt hij dichterbij
  lawineTerugKlok: 15,      // een klokje: zoveel meter terug
  lawineMaxAfstand: 95,     // verder weg: dan haalt hij snel in
  lawineSneller: 1.025,     // hij gaat minstens zo hard als jij gemiddeld (een paar seconden), plus 2,5%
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
const data2 = { geluid: true, modus: 'vrij' };
try {
  const r = JSON.parse(localStorage.getItem(SLEUTEL2) || 'null');
  if (r && typeof r.geluid === 'boolean') data2.geluid = r.geluid;
  if (r && (r.modus === 'vrij' || r.modus === 'lawine' || r.modus === 'slalom')) data2.modus = r.modus;
} catch (e) { /* */ }
// Welke rit: vrij (met de tijdklok), lawine of slalom. ?modus=lawine of ?modus=slalom in het adres kiest hem voor deze keer.
const MODI = ['vrij', 'lawine', 'slalom'];
let modus = MODI.indexOf(adres.get('modus')) >= 0 ? adres.get('modus') : data2.modus;
// Records van de lawine (meters) per set: nieuwe sleutel.
const SLEUTEL_LAWINE = 'gv-poederrit2-lawine-v1';
function lawineRecords() { try { const r = JSON.parse(localStorage.getItem(SLEUTEL_LAWINE) || 'null'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
function lawineRecordZet(id, m) { try { const r = lawineRecords(); r[id] = m; localStorage.setItem(SLEUTEL_LAWINE, JSON.stringify(r)); } catch (e) { /* */ } }
// Records van de slalom (punten) per set: nieuwe sleutel.
const SLEUTEL_SLALOM = 'gv-poederrit2-slalom-v1';
function slalomRecords() { try { const r = JSON.parse(localStorage.getItem(SLEUTEL_SLALOM) || 'null'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
function slalomRecordZet(id, p) { try { const r = slalomRecords(); r[id] = p; localStorage.setItem(SLEUTEL_SLALOM, JSON.stringify(r)); } catch (e) { /* */ } }
// De winkel: munten, gekochte spullen, wat je draagt en welke hoofdstukken je beheerst (winkel.js, eigen sleutel).
const winkel = W.laad();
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
  { id: 'foutloos', n: 6, t: 'Geef 6 goede antwoorden op rij', ok: (s) => s.reeks >= 6 },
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
let om, terrein, ver, bos, rijder, spoor, poeder, dingen, poorten, slalom, lawine = null;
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
  rijder = new Rijder(W.uitrusting(winkel.aan));
  om.scene.add(rijder.groep);
  spoor = new Spoor(om.scene, 2600, maakSneeuwMateriaal(tex, om.zonKleur, { geenRots: true, normaal: 0.45 }));
  poeder = new Poeder(om.scene, niveau);
  dingen = new Dingen(om.scene, { schans: matSchans }, niveau);
  dingen.ruim = (x, z, r) => bos.ruimRond(x, z, r);
  poorten = new Poorten(om.scene, om.renderer);
  slalom = new Slalom(om.scene);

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
let rij = null;                 // de vragen van deze rit (vragenrij.js)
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
  ST = { spin: 0, munten: 0, goed: 0, grab: 0, flip: 0, combo: 1, rail: 0, rots: 0, flipGrab: false, raket: 0, sprong: 0, reeks: 0, meter: 0,
    boardslide: 0, switchLand: 0, butter: 0, cork: 0, railHoog: 0, press: 0, lift: 0, geheim: 0, klokken: 0 };
  spel = { boost: 100, score: 0, combo: 1, comboKlok: 0, klok: INST.startTijd, tik: 0, extraBoost: 0, tips: {}, tijd: 0, nieuwKlaar: [], etappe: 1 };
  rij = SET ? new Vragenrij(SET, HOOFDSTUK, setData(SET.id)) : null;
  vrNieuw();
  helling(x0, z0, grad);
  R.vyG = (grad.x * Math.sin(ref) - grad.y * Math.cos(ref)) * R.v;
  sprongLeeg();
  springBuffer = 0; schud = 0;
  const baan = modus === 'slalom' && dingen && slalom ? slalomBaan() : null;
  if (dingen) { dingen.nieuw((Date.now() ^ (Math.random() * 1e9)) >>> 0, baan ? baan.eind + 40 : 0); dingen.genereer(s0 + 700); }
  slalomUit();
  if (baan) slalomZet(baan);
  if (spoor) spoor.wis();
  if (poeder) poeder.leeg();
  if (poorten) poorten.wisAlles();
  lawineUit();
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
  tijdErbij(-INST.tijdBijVal); spel.combo = 1; spel.comboKlok = 0;
  sprongLeeg(); schud = minderBeweging ? 0 : 0.5;
  stuif(40, 3.0, 0, 0, 0.6, 1.1);
  toonTrick(tekst || 'Gevallen!', 'combo weg', true);
  geluid.val();
  spoor.breek();
}

// door een boomkruin springen: je valt niet, maar het kost tijd en wat snelheid
function takRaak(bx, by, bz) {
  if (R.takKlok > 0) return;
  R.takKlok = 0.7; tijdErbij(-INST.tijdBijTak); R.v *= 0.82; R.vy = Math.min(R.vy, 0);
  P.tak++; schud = minderBeweging ? 0 : 0.25;
  poeder.stuif(minderBeweging ? 8 : 26, bx, R.y + 1.2, bz, 0, 1.5, 0, 3.5, 0.9, 1.0);
  toonTrick('Tak geraakt!', '− ' + INST.tijdBijTak + ' seconden', true);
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
    ST.munten++; spel.boost = Math.min(100, spel.boost + 6); spel.score += 25 * spel.combo;
    geluid.munt(ST.munten);
    const m = dingen.laatsteMunt;
    if (m) poeder.stuif(minderBeweging ? 2 : 6, m.x, m.y, m.z, 0, 1.2, 0, 3, 0.16, 0.45, 1);
  }
  // klokjes: extra tijd
  const nK = dingen.pakKlokken(R.x, R.y + 0.9, R.z, 2.8);
  for (i = 0; i < nK; i++) {
    ST.klokken++; spel.score += 50 * spel.combo;
    if (LAW.aan) lawineTerug(INST.lawineTerugKlok); else tijdErbij(INST.tijdPerKlok);
    geluid.piep(1046, 0.08, 'sine', 0.07, 1568); geluid.piep(1568, 0.12, 'sine', 0.05, 2093);
    const k = dingen.laatsteKlok;
    if (k) poeder.stuif(minderBeweging ? 3 : 10, k.x, k.y, k.z, 0, 1.6, 0, 3.5, 0.2, 0.55, 1);
    if (LAW.aan) tip('klokL', 'Een klokje: de lawine valt ' + INST.lawineTerugKlok + ' meter terug!');
    else tip('klok', 'Een klokje: ' + INST.tijdPerKlok + ' seconden extra!');
  }
  // rotsen
  for (const o of dingen.rotsen) {
    if (Math.abs(o.z - R.z) > o.r + 2) continue;
    const d = Math.hypot(o.x - R.x, o.z - R.z);
    if (d > o.r * 0.95 + 0.3) continue;
    if (R.y < o.y + o.r * 0.95 && !R.rail) { if (R.veilig <= 0 && R.val <= 0) vallen('Rots geraakt!'); }
    else if (!R.grond && !R.rail && !o.klaar) { o.klaar = true; P.rots++; }
  }
  // bomen: stam raken is vallen, door een kruin springen kost tijd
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
      if (!metVragen() && !LAW.aan && !SLA.aan) { tijdErbij(INST.tijdHutZonderVragen); toonTrick('Berghut', '+' + INST.tijdHutZonderVragen + ' seconden'); }
    }
    if (d < o.r && R.y - o.y < 4.5 && R.val <= 0 && R.veilig <= 0) vallen('Tegen de hut!');
  }
  // eerste schans in zicht: een tip
  if (!spel.tips.schans && !SLA.aan) {
    for (const lijst of dingen.vormen.values()) for (const f of lijst) {
      if (f.soort === 'schans' && f.s > -R.z && f.s - -R.z < 45) tip('schans', aanraak ? 'Daar is een schans. Stuur erheen en veeg omhoog!' : 'Daar is een schans. Stuur erheen en druk op Spring!');
    }
  }
  // boost (na een goed antwoord even vanzelf)
  if (spel.extraBoost > 0) spel.extraBoost -= dt;
  R.boostAan = ((toets.boost && spel.boost > 0) || spel.extraBoost > 0) && R.val <= 0 && !R.rail;
  if (R.boostAan && spel.extraBoost <= 0) spel.boost = Math.max(0, spel.boost - INST.boostVerbruik * dt);
  else if (!R.boostAan) spel.boost = Math.min(100, spel.boost + INST.boostLaden * dt);
  // de tijd loopt (niet bij de lawine: daar loopt de lawine)
  ST.meter = Math.max(ST.meter, -R.z);
  geluid.mz.intens = klem((R.v - 12) / 16, 0, 1);
  if (!LAW.aan && !SLA.finish) {
    spel.klok -= dt;
    if (spel.klok < 5.5 && spel.klok > 0 && Math.ceil(spel.klok) !== spel.tik) { spel.tik = Math.ceil(spel.klok); piep(880, 0.05, 'square', 0.03); }
    if (spel.klok <= 0 && ((R.grond && R.val <= 0) || spel.klok < -3)) { spel.klok = 0; einde('De tijd is op'); return; }
  }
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
  lawineCamera(cam);
  const fov = om.basisFov + 12 * v01 + (R.boostAan ? 6 : 0) + LAW.w * 8;
  fovNu += (fov - fovNu) * Math.min(1, dt * 3);
  if (Math.abs(cam.fov - fovNu) > 0.05) { cam.fov = fovNu; cam.updateProjectionMatrix(); poeder.zetSchaal(om.renderer.domElement.clientHeight || innerHeight, fovNu); }
}

function cameraMenu(dt) {
  const cam = om.camera;
  if (cam.view && cam.view.enabled) cam.clearViewOffset();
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
  // bij de slalom (vragen vooraf en klaar voor de start) kijk je al van achter de rijder de baan af
  if (staat === 'winkel') cameraWinkel(dt);
  else if (staat === 'spel' || staat === 'vraag' || staat === 'pauze' || staat === 'slalomKlaar') cameraSpel(staat === 'spel' ? dt : 0);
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
    poorten.bijwerken(dt, minderBeweging);
    slalom.bijwerken(dt, minderBeweging);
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
  if (hudOud.law !== LAW.aan) { hudOud.law = LAW.aan; $('hTijdDoos').hidden = LAW.aan; $('hLawineDoos').hidden = !LAW.aan; }
  if (LAW.aan) {
    const a = Math.max(0, Math.round(LAW.afstand));
    zet('hLawine', a + ' m');
    const st = a < 25 ? 2 : a < 50 ? 1 : 0;
    if (hudOud.lst !== st) { hudOud.lst = st; $('hLawineDoos').classList.toggle('let', st === 1); $('hLawineDoos').classList.toggle('gevaar', st === 2); }
    const bw = Math.round(klem(1 - a / 120, 0, 1) * 100);
    if (hudOud.lbw !== bw) { hudOud.lbw = bw; $('hLawineBalk').style.transform = 'scaleX(' + (bw / 100) + ')'; }
  } else {
    const sec = Math.max(0, Math.ceil(spel.klok));
    zet('hTijd', Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2));
    const laag = spel.klok < 15;
    if (hudOud.laag !== laag) { hudOud.laag = laag; $('hTijdDoos').classList.toggle('laag', laag); }
  }
  if (hudOud.sla !== SLA.aan) { hudOud.sla = SLA.aan; $('hSlalomDoos').hidden = !SLA.aan; $('hud').classList.toggle('met-slalom', SLA.aan); }
  if (SLA.aan) { zet('hSlalomN', String(SLA.goed)); zet('hSlalomT', String(SLA.totaal)); }
  const bo = Math.round(spel.boost);
  if (hudOud.bo !== bo) { hudOud.bo = bo; $('hBoost').style.transform = 'scaleX(' + (bo / 100) + ')'; $('kBoost').classList.toggle('leeg', bo < 3); }
  if (hudOud.c !== spel.combo) { hudOud.c = spel.combo; $('hCombo').hidden = spel.combo < 2; $('hComboN').textContent = spel.combo; }
}
let trickKlok = 0, tipKlok = 0;
const seconden = (n) => n + (n === 1 ? ' seconde' : ' seconden');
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

// ---------------------------------------------------------------- tijd
let plusKlok = 0;
function tijdErbij(sec) {
  if (!sec || LAW.aan) return;
  spel.klok = Math.min(INST.maxTijd, spel.klok + sec);
  const el = $('hTijdPlus');
  el.textContent = (sec > 0 ? '+' : '−') + Math.abs(sec) + ' s';
  el.classList.toggle('min', sec < 0);
  el.classList.remove('zie'); void el.offsetWidth; el.classList.add('zie');
  if (sec > 0) { const d = $('hTijdDoos'); d.classList.add('erbij'); clearTimeout(plusKlok); plusKlok = setTimeout(() => d.classList.remove('erbij'), 650); }
}

// ---------------------------------------------------------------- goed-of-fout-poorten
// rust (gewoon rijden) -> lees (vraag bovenin) -> poort (de bogen staan voor je) -> uitslag -> rust
const VR = { fase: 'rust', klok: 0, q: null, poort: null, tijd: 0, dVorig: null, lVorig: 0, pogingen: 0 };
function vrNieuw() {
  VR.fase = 'rust'; VR.klok = INST.eerstePoort; VR.q = null; VR.poort = null; VR.dVorig = null;
  kaartWeg();
}
function kaartToon(q) {
  const k = $('poortKaart');
  k.className = 'poort-kaart';
  $('pkKop').textContent = 'Goed of fout?';
  $('pkVraag').textContent = q.v.vraag;
  $('pkAntw').textContent = q.antwoord;
  const hint = $('pkHint');
  hint.textContent = 'Rijd door de poort ';
  const g = document.createElement('b'); g.className = 'pk-goed'; g.textContent = '✓ Goed';
  const f = document.createElement('b'); f.className = 'pk-fout'; f.textContent = '✗ Fout';
  hint.appendChild(g); hint.appendChild(document.createTextNode(' of ')); hint.appendChild(f);
  k.hidden = false; void k.offsetWidth; k.classList.add('zie');
  $('hud').classList.add('met-vraag');
}
function kaartUitslag(soort, kop, hint) {
  const k = $('poortKaart');
  k.classList.remove('goed', 'fout'); if (soort) k.classList.add(soort);
  $('pkKop').textContent = kop; $('pkHint').textContent = hint;
}
function kaartWeg() {
  const k = $('poortKaart'); if (k) k.hidden = true;
  const h = $('hud'); if (h) h.classList.remove('met-vraag');
}

// Waar ben je over een paar seconden? Volg de valrichting vanaf je koers nu.
function poortVrij(x, z) {
  const s = -z;
  if (dingen.vrijVanDrop(s - 14, s + 14, x, 20)) return false;
  for (let a = -12; a <= 16; a += 7) for (let b = -10; b <= 10; b += 5) {
    if (dingen.schansOnder(x + b, z - a)) return false;
    if (Math.abs(dingen.extra(x + b, z - a)) > 0.08) return false;
  }
  for (const r of dingen.rails) {
    if (s < r.s - 24 || s > r.sEind + 24) continue;
    railDichtst(r, x, z, rd);
    if (rd.lat < (r.soort === 'lift' ? 18 : 14)) return false;
  }
  for (const o of dingen.rotsen) if (Math.hypot(o.x - x, o.z - z) < 16) return false;
  for (const o of dingen.hutten) if (Math.hypot(o.x - x, o.z - z) < 22) return false;
  return true;
}
function plaatsPoort() {
  const D = klem(Math.max(R.v, 12) * INST.poortSec, 50, 110);
  let x = R.x, z = R.z, h = R.h;
  const st = 4;
  for (let af = 0; af <= D + 64; af += st) {
    if (af >= D && poortVrij(x, z)) {
      const goedLinks = Math.random() < 0.5;
      VR.poort = poorten.maak(x, z, h, goedLinks, minderBeweging);
      const rx = Math.cos(h), rz = Math.sin(h);
      for (const k of [-1, 1]) bos.ruimRond(x + rx * k * BOOG_AF, z + rz * k * BOOG_AF, 7.5);
      VR.dVorig = null; VR.tijd = 0;
      return true;
    }
    h += hoekVerschil(valHoek(x, z), h) * (1 - Math.exp(-st / 22));
    x += Math.sin(h) * st; z -= Math.cos(h) * st;
  }
  return false;
}
function poortStap(dt) {
  if (SLA.aan || !metVragen() || !rij) return;
  if (VR.fase === 'rust') {
    VR.klok -= dt;
    if (VR.klok <= 0 && R.val <= 0 && !R.rail) {
      VR.q = rij.volgende(); kaartToon(VR.q);
      const woorden = (VR.q.v.vraag + ' ' + VR.q.antwoord).split(/\s+/).length;
      VR.fase = 'lees'; VR.klok = klem(1.0 + woorden * 0.18, 2.0, 4.5); VR.pogingen = 0;
      geluid.piep(523, 0.08, 'sine', 0.05, 784);
      tip('poort', 'Lees de vraag. Klopt het antwoord? Rijd door Goed. Klopt het niet? Door Fout.');
    }
  } else if (VR.fase === 'lees') {
    VR.klok -= dt;
    if (VR.klok <= 0) {
      if (plaatsPoort()) VR.fase = 'poort';
      else if (++VR.pogingen > 16) { rij.terug.push({ idx: VR.q.idx, na: rij.n }); VR.fase = 'rust'; VR.klok = 1.5; kaartWeg(); }
      else VR.klok = 0.25;
    }
  } else if (VR.fase === 'poort') {
    VR.tijd += dt;
    const p = VR.poort, rx = R.x - p.x, rz = R.z - p.z;
    const d = rx * p.fx + rz * p.fz, l = rx * p.rx + rz * p.rz;
    if (VR.dVorig !== null && VR.dVorig < 0 && d >= 0) {
      const t = VR.dVorig / (VR.dVorig - d), lx = VR.lVorig + (l - VR.lVorig) * t;
      if (Math.abs(lx) <= POORT_BREED) poortKeuze(lx < 0);
      else poortGemist();
    } else if (VR.tijd > 15 || rx * rx + rz * rz > 240 * 240) poortGemist();
    VR.dVorig = d; VR.lVorig = l;
  } else if (VR.fase === 'uitslag') {
    VR.klok -= dt;
    if (VR.klok <= 0) { kaartWeg(); VR.fase = 'rust'; VR.klok = INST.poortPauze; }
  }
}
function poortKeuze(links) {
  const p = VR.poort, doorGoed = links === p.goedLinks;
  const juist = rij.uitslag(VR.q, doorGoed);
  poorten.kies(p, doorGoed ? 'goed' : 'fout', juist);
  if (juist) {
    ST.goed++; ST.reeks = Math.max(ST.reeks, rij.reeks);
    tijdErbij(INST.tijdPerGoed); spel.score += INST.puntenPerGoed;
    spel.extraBoost = 1.4; spel.boost = Math.min(100, spel.boost + 25); R.v = Math.max(R.v, R.v + 2);
    const beloning = LAW.aan ? 'de lawine valt ' + INST.lawineTerugGoed + ' meter terug' : '+' + INST.tijdPerGoed + ' seconden en een boost';
    kaartUitslag('goed', VR.q.toonGoed ? 'Goed!' : 'Goed gekozen!', (VR.q.toonGoed ? 'Dit antwoord klopt. ' : 'Dit antwoord klopt niet. ') + beloning.charAt(0).toUpperCase() + beloning.slice(1) + (rij.reeks >= 3 ? ' · ' + rij.reeks + ' op rij' : ''));
    if (!VR.q.toonGoed) $('poortKaart').classList.add('doorhaal');
    if (LAW.aan) lawineTerug(INST.lawineTerugGoed);
    toonTrick('Goed!', '+' + INST.puntenPerGoed + (LAW.aan ? ' · sprint' : ' · +' + INST.tijdPerGoed + ' s'));
    geluid.piep(660, 0.12, 'sine', 0.07, 990); geluid.piep(990, 0.18, 'sine', 0.05, 1320);
    poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 30 : 110);
  } else if (LAW.aan) {
    kaartUitslag('fout', 'Fout', 'De lawine komt dichterbij. Deze vraag komt later nog een keer.');
    toonTrick('Fout', 'de lawine komt dichterbij', true);
    geluid.piep(220, 0.22, 'triangle', 0.07, 150);
    lawineDuw(INST.lawineDuwFout);
  } else {
    kaartUitslag('fout', 'Fout', 'Deze vraag komt later nog een keer.');
    toonTrick('Fout', 'geen bonus', true);
    geluid.piep(220, 0.22, 'triangle', 0.07, 150);
  }
  bewaar();
  VR.fase = 'uitslag'; VR.klok = 1.4;
  controleerOpdrachten();
}
function poortGemist() {
  rij.uitslag(VR.q, null);
  poorten.laatGaan(VR.poort);
  kaartUitslag('', 'Gemist', 'Deze vraag komt later nog een keer.');
  VR.fase = 'uitslag'; VR.klok = 1.2;
}


// ---------------------------------------------------------------- de lawine (rit "Lawine")
// Hij breekt achter je los en komt je achterna. Goed antwoord of een klokje: hij valt terug.
// Fout antwoord: hij komt dichterbij. Haalt hij je in, dan is de rit voorbij.
const LAW = { aan: false, intro: 0, kijk: 0, kijkDuur: 1, kijkPauze: 0, gepakt: 0, duw: 0, rem: 0, t: 0, afstand: 999, dichtbij: false, w: 0, vRijder: 18 };
function lawineMaak() {
  if (!lawine && om) {
    lawine = new Lawine(om.scene, om.niveau);
    // shaders alvast klaarzetten, zodat het spel bij het losbreken niet hapert
    lawine.begin(-R.z - 60, R.x); lawine.stap(0.1, 20, R.x); lawine.bijwerken(om.camera);
    try { om.renderer.compile(om.scene, om.camera); } catch (e) { /* */ }
    lawine.stop();
  }
  return lawine;
}
function lawineUit() {
  LAW.aan = false; LAW.intro = 0; LAW.kijk = 0; LAW.gepakt = 0; LAW.duw = 0; LAW.rem = 0; LAW.w = 0;
  if (lawine) lawine.stop();
  geluid.lawineStop();
  const w = $('lawineWaas'); if (w) { w.style.opacity = '0'; w.classList.remove('vol'); }
  lawineSchaduw(0);
}
// De wolk komt tussen jou en de zon: het licht wordt minder en de randen van het beeld donkerder.
function lawineSchaduw(d) {
  if (!om) return;
  if (LAW.zonBasis == null) {
    LAW.zonBasis = om.zon.intensity; LAW.vignetBasis = om.vignet ? om.vignet.darkness : 0;
    LAW.nevelBasis = om.scene.fog ? om.scene.fog.density : 0;
  }
  om.zon.intensity = LAW.zonBasis * (1 - 0.42 * d);
  if (om.vignet) om.vignet.darkness = LAW.vignetBasis + 0.28 * d;
  // de lucht zit vol sneeuwstof: de verte vervaagt
  if (om.scene.fog) om.scene.fog.density = LAW.nevelBasis * (1 + 10 * d * d);
}
function lawineStart() {
  lawineMaak();
  LAW.aan = true; LAW.intro = INST.lawineIntro; LAW.t = 0; LAW.kijk = 0; LAW.kijkPauze = 4; LAW.gepakt = 0;
  LAW.duw = 0; LAW.rem = 0; LAW.afstand = INST.lawineStart; LAW.dichtbij = false; LAW.vRijder = 18;
  lawine.begin(-R.z - INST.lawineStart, R.x);
  R.v = 0;
  geluid.lawineStart(); geluid.kraak();
  toonTrick('Lawine!', 'Hij komt eraan', true);
}
function lawineTerug(m) { LAW.rem += m; LAW.duw = Math.max(0, LAW.duw - m); }
function lawineDuw(m) {
  LAW.duw += m; LAW.rem = 0;
  geluid.kraak();
  if (!minderBeweging && LAW.kijkPauze <= 0) lawineKijk(1.25);
}
function lawineKijk(duur) { LAW.kijk = duur; LAW.kijkDuur = duur; LAW.kijkPauze = 9; R.veilig = Math.max(R.veilig, duur + 0.3); }
function lawineV(dt) {
  LAW.t += dt;
  const opbouw = klem(LAW.t / INST.lawineOpbouw, 0, 1);
  // je gemiddelde snelheid van de laatste seconden: rijd je snel, dan gaat hij ook snel. Zo tellen de vragen voor iedereen.
  LAW.vRijder += (R.v - LAW.vRijder) * Math.min(1, dt / 4);
  let v = Math.max(INST.lawineV0 + (INST.lawineV1 - INST.lawineV0) * opbouw, LAW.vRijder * INST.lawineSneller) + 0.02 * Math.max(0, LAW.t - INST.lawineOpbouw);
  if (LAW.afstand > INST.lawineMaxAfstand) v += (LAW.afstand - INST.lawineMaxAfstand) * 0.35;
  if (LAW.duw > 0) { const extra = Math.min(LAW.duw, 22 * dt); LAW.duw -= extra; v += extra / dt; }
  if (LAW.rem > 0) { const min = Math.min(LAW.rem, 16 * dt); LAW.rem -= min; v -= min / dt; }
  return Math.max(4, v);
}
// in elk beeld na de beweging van de rijder
function lawineStap(dt) {
  if (!LAW.aan || !lawine) return;
  if (LAW.intro > 0) {
    LAW.intro -= dt;
    lawine.stap(dt, 8 + 18 * glad(INST.lawineIntro, INST.lawineIntro - 2, LAW.intro), R.x);
    LAW.afstand = lawine.afstand(R.x, -R.z);
    geluid.lawineZet(0.35);
    if (LAW.intro <= 0) {
      R.v = 15; spel.extraBoost = 1.2; R.veilig = 1;
      toonTrick('Rijd!', 'Ga zo hard als je kunt');
      tip('lawine', 'Goed antwoord of een klokje: de lawine valt terug. Fout: hij komt dichterbij.');
    }
    return;
  }
  if (LAW.gepakt > 0) {
    LAW.gepakt -= dt;
    lawine.stap(dt, Math.max(lawine.v || 20, R.v + 6), R.x);
    lawine.nabij = 1;
    lawine.stuif(dt, R.x, R.y, R.z, R.v * Math.sin(R.h), -R.v * Math.cos(R.h));
    const ws = $('lawineWaas'); ws.classList.add('vol'); ws.style.opacity = String(klem(1 - (LAW.gepakt - 0.15) / 0.75, 0, 1));
    lawineSchaduw(1);
    if (LAW.gepakt <= 0) einde('De lawine heeft je ingehaald');
    return;
  }
  lawine.stap(dt, lawineV(dt), R.x);
  const a = LAW.afstand = lawine.afstand(R.x, -R.z);
  if (LAW.kijk > 0) LAW.kijk -= dt;
  if (LAW.kijkPauze > 0) LAW.kijkPauze -= dt;
  const nabij = klem(1 - a / 60, 0, 1);
  lawine.nabij = nabij;
  lawine.stuif(dt, R.x, R.y, R.z, R.v * Math.sin(R.h), -R.v * Math.cos(R.h));
  lawineSchaduw(glad(26, 6, a));
  geluid.lawineZet(nabij);
  if (!minderBeweging) schud = Math.max(schud, nabij * nabij * 0.45);
  $('lawineWaas').style.opacity = String(klem((32 - a) / 30, 0, 0.75));
  // even omkijken als hij heel dichtbij komt
  if (a < 30 && !LAW.dichtbij) { LAW.dichtbij = true; if (!minderBeweging && LAW.kijkPauze <= 0) lawineKijk(1.05); tip('lawineDicht', 'De lawine is vlak achter je! Rijd door en kies de goede poort.'); }
  else if (a > 45) LAW.dichtbij = false;
  if (a <= 0) lawineGepakt();
}
function lawineGepakt() {
  LAW.gepakt = 1.1; LAW.kijk = 0;
  R.v *= 0.5; schud = minderBeweging ? 0 : 1;
  geluid.kraak();
  if (VR.fase === 'poort' && VR.poort) poorten.laatGaan(VR.poort);
  kaartWeg(); VR.fase = 'rust'; VR.klok = 99;
}
// camera: omkijken naar de lawine (bij de start, als hij dichtbij komt en als hij je pakt)
// De camera staat bergaf van de rijder en kijkt terug: de rijder onderin beeld, de lawine erboven.
const _kp = new Vector3(), _kk = new Vector3(), _kr = new Vector3(), _kl = new Vector3();
function lawineCamera(cam) {
  if (!LAW.aan) return;
  let w = 0, ver = 10, hoog = 4.5, opzij = 3, wr = 0.45, wolkH = 12;
  if (LAW.intro > 0) {
    const t = INST.lawineIntro - LAW.intro, k = glad(0, INST.lawineIntro - 0.4, t);
    w = glad(0, 0.45, LAW.intro);
    ver = 8 - k * 1.8; opzij = 1.5 - k * 0.5; hoog = 1.4 + k * 0.5; wr = 0.46; wolkH = 20 - k * 8;
  } else if (LAW.gepakt > 0) {
    w = glad(1.1, 0.85, LAW.gepakt); ver = 7; hoog = 2.2; opzij = 2; wr = 0.3; wolkH = 10;
  } else if (LAW.kijk > 0) {
    const t = LAW.kijkDuur - LAW.kijk;
    w = Math.min(glad(0, 0.22, t), glad(0, 0.32, LAW.kijk));
  }
  LAW.w = w;
  if (w <= 0.001) return;
  const sh = Math.sin(R.h), ch = Math.cos(R.h);
  _kp.set(R.x + sh * ver + ch * opzij, 0, R.z - ch * ver + sh * opzij);
  _kp.y = Math.max(R.y + hoog, grond(_kp.x, _kp.z) + 1.2);
  // kijkrichting tussen de rijder en de voorkant van de wolk in
  const sw = lawine.voorkant(R.x) - 6, zw = -sw;
  _kr.set(R.x, R.y + 1.1, R.z).sub(_kp).normalize();
  _kl.set(R.x, grond(R.x, zw) + wolkH, zw).sub(_kp).normalize();
  _kk.copy(_kr).multiplyScalar(wr).addScaledVector(_kl, 1 - wr).normalize().multiplyScalar(20).add(_kp);
  cam.position.lerp(_kp, w);
  _t.copy(camKijk).lerp(_kk, w);
  cam.lookAt(_t);
}
function glad(a, b, x) { const t = klem((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

// ---------------------------------------------------------------- de slalom (rit "Slalom")
// Eerst vragen: elk goed antwoord geeft seconden. Dan de baan af door de poorten, om en om rood en blauw, naar de finish.
// Door een poort: punten. Een poort gemist: seconden eraf. Bij de finish: punten voor elke seconde die over is.
const SLA = { aan: false, budget: 0, goed: 0, mis: 0, reeks: 0, totaal: 0, vragenGoed: 0, finish: false, naFinish: 0, ruimKlok: 0, over: 0, bonus: 0 };
// de richting van de piste bergaf op afstand s (lengte 1)
function pisteRichting(s) { const dm = (midden(s + 2) - midden(s - 2)) / 4, n = Math.hypot(dm, 1); return { fx: dm / n, fz: -1 / n }; }
// De baan: poorten om en om links en rechts van het midden van de piste. Niet op een drop: dan schuift de poort op.
function slalomBaan() {
  const lijst = [];
  let s = 78;
  for (let i = 0; i < INST.slalomPoorten; i++) {
    const kant = i % 2 ? 1 : -1;
    const drop = dingen.vrijVanDrop(s - 40, s + 15, midden(s) + kant * INST.slalomUit, 12);
    if (drop) s = drop + 30;
    const r = pisteRichting(s), uit = kant * (INST.slalomUit + (Math.random() - 0.3) * 2.5);
    lijst.push({ x: midden(s) - r.fz * uit, z: -s + r.fx * uit, fx: r.fx, fz: r.fz });
    s += INST.slalomAfstand + (Math.random() - 0.5) * 8;
  }
  const fs = s + 16, rf = pisteRichting(fs);
  return { lijst, finish: { x: midden(fs), z: -fs, fx: rf.fx, fz: rf.fz }, eind: fs };
}
function slalomZet(baan) {
  slalom.zet(baan.lijst, baan.finish);
  SLA.totaal = slalom.aantal();
  // een munt midden in elke poort: zo zie je waar je door moet
  for (const p of baan.lijst) dingen.munt(p.x, grond(p.x, p.z) + 1.15, p.z);
  slalomRuim(true);
}
// Bomen weg rond de poorten en de finish. Het bos groeit mee terwijl je rijdt, dus dit gebeurt steeds opnieuw.
function slalomRuim(alles) {
  const s = -R.z;
  for (const p of slalom.poorten) {
    if (!alles && (-p.z < s - 20 || -p.z > s + 260)) continue;
    bos.ruimRond(p.x, p.z, 9);
  }
  const f = slalom.finish;
  if (f && (alles || -f.z < s + 260)) bos.ruimRond(f.x, f.z, 14);
}
function slalomUit() {
  SLA.aan = false; SLA.finish = false; SLA.naFinish = 0;
  if (slalom) slalom.wis();
}
// Stap 1: de vragen vooraf (zelfde scherm als de vragenronde)
function slalomVragen() {
  if (!SET) return;
  geluid.wakker(); geluid.muziekStop();
  ritNieuw();
  SLA.vragenGoed = 0; SLA.goed = 0; SLA.mis = 0; SLA.reeks = 0;
  staat = 'vraag'; losAlles();
  hut.lijst = kiesVragen(INST.slalomVragen); hut.i = 0; hut.fout = 0; hut.slalom = true;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
// Stap 2: zoveel tijd heb je verdiend. De seconden tellen op, per goed antwoord.
let slTel = 0;
function slalomKlaarScherm() {
  staat = 'slalomKlaar';
  const n = hut.lijst.length, g = SLA.vragenGoed;
  SLA.budget = INST.slalomBasis + INST.slalomPerGoed * g;
  $('slGoed').textContent = g + ' van de ' + n + ' goed';
  $('slSom').textContent = INST.slalomBasis + ' seconden' + (g ? ' + ' + g + ' × ' + INST.slalomPerGoed + ' seconden' : '');
  $('slUitleg').textContent = g === n ? 'Alles goed! Zo heb je de meeste tijd.'
    : g >= n / 2 ? 'Rijd strak door de poorten, dan haal je de finish.'
    : 'Weinig tijd. Rijd zo ver als je kunt: elke poort geeft punten.';
  const el = $('slTijd');
  clearInterval(slTel);
  if (minderBeweging || !g) el.textContent = SLA.budget;
  else {
    let k = 0;
    el.textContent = INST.slalomBasis;
    slTel = setInterval(() => {
      k++; el.textContent = INST.slalomBasis + k * INST.slalomPerGoed;
      piep(523 * Math.pow(2, k / 12), 0.07, 'sine', 0.05);
      if (k >= g || staat !== 'slalomKlaar') { clearInterval(slTel); el.textContent = SLA.budget; }
    }, 200);
  }
  toon('schermSlalom'); $('slGoed').focus();
}
// Stap 3: de slalom zelf
function slalomGo() {
  if (staat !== 'slalomKlaar') return;
  geluid.wakker(); geluid.muziekStart(); geluid.ritStart();
  hut.slalom = false;
  staat = 'spel'; hudOud = {}; laatste = 0; toon('');
  SLA.aan = true; SLA.finish = false; SLA.naFinish = 0; SLA.over = 0; SLA.bonus = 0; SLA.ruimKlok = 0;
  spel.klok = SLA.budget; spel.tik = 0;
  tip('slalom', 'Rijd tussen de vlaggen door, poort na poort. Een gemiste poort kost ' + seconden(INST.slalomMis) + '.');
  hud();
  $('spel').focus();
}
// toonladder voor poorten op rij: elke poort een toon hoger
const SLA_TONEN = [523, 587, 659, 698, 784, 880, 988, 1047];
function slalomStap(dt) {
  if (!SLA.aan) return;
  if (SLA.finish) {
    SLA.naFinish += dt;
    if (SLA.naFinish > 1.5) einde('Finish!');
    return;
  }
  SLA.ruimKlok -= dt;
  if (SLA.ruimKlok <= 0) { SLA.ruimKlok = 0.5; slalomRuim(false); }
  const e = slalom.stap(R.x, R.z);
  if (!e) return;
  if (e.soort === 'goed') {
    SLA.goed++; SLA.reeks++;
    spel.score += INST.puntenPerPoort;
    const f = SLA_TONEN[Math.min(SLA.reeks - 1, SLA_TONEN.length - 1)];
    piep(f, 0.12, 'sine', 0.06, f * 1.5);
    if (SLA.reeks >= 3 && SLA.reeks % 5 === 0) toonTrick(SLA.reeks + ' poorten op rij!', '+' + INST.puntenPerPoort);
    slalomFlits('goed');
  } else if (e.soort === 'mis') {
    SLA.mis++; SLA.reeks = 0;
    tijdErbij(-INST.slalomMis);
    toonTrick('Poort gemist', '− ' + seconden(INST.slalomMis), true);
    piep(220, 0.2, 'triangle', 0.06, 160);
    slalomFlits('mis');
    tip('slalomMis', 'Stuur op tijd: de volgende poort licht op.');
  } else if (e.soort === 'finish') {
    SLA.finish = true;
    SLA.over = Math.max(0, Math.round(spel.klok));
    SLA.bonus = INST.puntenFinish + SLA.over * INST.puntenPerSeconde;
    spel.score += SLA.bonus;
    toonTrick('Finish!', '+' + SLA.bonus + ' · ' + SLA.over + ' s over');
    geluid.piep(659, 0.14, 'sine', 0.07, 659); geluid.piep(784, 0.16, 'sine', 0.06, 988); geluid.piep(1047, 0.35, 'sine', 0.06, 1319);
    poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 40 : 160);
    R.veilig = 3;
  }
  hud();
}
function slalomFlits(soort) {
  const el = $('hSlalomDoos');
  el.classList.remove('goed', 'mis'); void el.offsetWidth; el.classList.add(soort);
}

// ---------------------------------------------------------------- de winkel (winkel.js)
// Je ziet je snowboarder naast of boven de winkel. Tik op iets: hij draagt het meteen (voorbeeld).
// Kopen of aanzetten met de knop eronder. Wat je niet koopt, gaat weer uit als je de winkel verlaat.
const WK = { soort: 'jas', keuze: '', voorbeeld: null, hoek: 0, hoofd: 0 };
function winkelOpen() {
  if (!SET || !rijder) return;
  staat = 'winkel'; losAlles();
  // vanaf het eindscherm: terug naar de top, zodat hij rechtop op de piste staat en niet in een boom ligt
  if (Math.abs(R.z + 10) > 1 || R.val > 0) ritNieuw();
  if (W.werkKennisBij(winkel, SET, setData(SET.id)).length) W.bewaar(winkel);
  WK.voorbeeld = { ...winkel.aan }; WK.keuze = winkel.aan[WK.soort]; WK.hoek = 0; WK.hoofd = WK.soort === 'helm' || WK.soort === 'bril' ? 1 : 0;
  winkelTeken();
  toon('schermWinkel'); $('wKop').focus();
}
function winkelDicht() {
  rijder.zetKleuren(W.uitrusting(winkel.aan));
  if (om) om.camera.clearViewOffset();
  startScherm();
  $('bWinkel').focus();
}
function staalStijl(el, s) {
  el.className = 'staal ' + s.soort + (s.u.helmMotief === 'vlam' ? ' vlam' : '') + (s.u.board === 'goud' ? ' goud' : '') + (s.u.bril === 'regenboog' ? ' regenboog' : '');
  el.style.setProperty('--a', s.staal[0]); el.style.setProperty('--b', s.staal[1]);
}
function winkelTeken() {
  $('wMunten').textContent = winkel.munten;
  document.querySelectorAll('.winkel-tabs [role="tab"]').forEach((t) => {
    const aan = t.dataset.soort === WK.soort;
    t.setAttribute('aria-selected', aan ? 'true' : 'false'); t.tabIndex = aan ? 0 : -1;
    if (aan) $('wLijst').setAttribute('aria-labelledby', t.id);
  });
  const lijst = $('wLijst'); lijst.textContent = '';
  W.SPULLEN.filter((s) => s.soort === WK.soort).forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'spul'; b.dataset.id = s.id;
    const heeft = winkel.gekocht.indexOf(s.id) >= 0, op = !heeft && !W.vrij(winkel, s);
    if (op) b.classList.add('op-slot');
    b.setAttribute('aria-pressed', s.id === WK.keuze ? 'true' : 'false');
    const st = document.createElement('span'); staalStijl(st, s); st.setAttribute('aria-hidden', 'true');
    const n = document.createElement('b'); n.textContent = s.naam;
    const p = document.createElement('span'); p.className = 'spul-prijs';
    if (winkel.aan[s.soort] === s.id) { p.textContent = 'Aan'; p.classList.add('aan'); }
    else if (heeft) p.textContent = 'Van jou';
    else if (s.kennis) { p.textContent = op ? s.kennis + (s.kennis === 1 ? ' hoofdstuk' : ' hoofdstukken') : 'Vrij!'; p.classList.add('kennis'); }
    else { const m = document.createElement('span'); m.className = 'munt-icoon'; m.setAttribute('aria-hidden', 'true'); p.appendChild(m); p.appendChild(document.createTextNode(s.prijs + ' munten')); }
    b.appendChild(st); b.appendChild(n); b.appendChild(p);
    b.addEventListener('click', () => { WK.keuze = s.id; WK.voorbeeld[s.soort] = s.id; rijder.zetKleuren(W.uitrusting(WK.voorbeeld)); winkelTeken(); });
    lijst.appendChild(b);
  });
  winkelActie();
  // kennis: hoe ver ben je per hoofdstuk van deze set?
  const kl = $('wKennis'); kl.textContent = '';
  for (const k of W.kennisPerHoofdstuk(SET, setData(SET.id))) {
    const li = document.createElement('li');
    const naam = document.createElement('b'); naam.textContent = k.h === 'Alles' ? SET.titel : k.h;
    const balk = document.createElement('span'); balk.className = 'kb'; balk.setAttribute('aria-hidden', 'true');
    const vul = document.createElement('i'); vul.style.transform = 'scaleX(' + Math.min(1, k.goed / k.nodig).toFixed(3) + ')'; balk.appendChild(vul);
    const t = document.createElement('span'); t.className = 'kt';
    const beheerst = k.klaar || winkel.beheerst[SET.id + '|' + k.h];
    t.textContent = beheerst ? 'Beheerst' : k.goed + ' van ' + k.nodig;
    if (beheerst) li.className = 'klaar';
    li.appendChild(naam); li.appendChild(balk); li.appendChild(t); kl.appendChild(li);
  }
  const nb = W.aantalBeheerst(winkel);
  $('wBeheerst').textContent = nb ? 'Je beheerst nu ' + nb + (nb === 1 ? ' hoofdstuk' : ' hoofdstukken') + ' (alle vakken samen).' : '';
}
function winkelActie() {
  const s = W.spul(WK.keuze), knop = $('wActie'), tekst = $('wKeuze');
  if (!s) { knop.hidden = true; tekst.textContent = ''; return; }
  knop.hidden = false; knop.disabled = false;
  const heeft = winkel.gekocht.indexOf(s.id) >= 0;
  if (winkel.aan[s.soort] === s.id) { tekst.textContent = s.naam + ': je draagt dit.'; knop.textContent = 'Je draagt dit'; knop.disabled = true; }
  else if (heeft) { tekst.textContent = s.naam + ' is van jou.'; knop.textContent = 'Zet aan'; }
  else if (s.kennis) {
    if (W.vrij(winkel, s)) { tekst.textContent = s.naam + ': verdiend met kennis!'; knop.textContent = 'Pak hem'; }
    else {
      const nog = s.kennis - W.aantalBeheerst(winkel);
      tekst.textContent = s.naam + ': beheers nog ' + nog + (nog === 1 ? ' hoofdstuk.' : ' hoofdstukken.');
      knop.textContent = 'Op slot'; knop.disabled = true;
    }
  } else if (winkel.munten >= s.prijs) { tekst.textContent = s.naam + ' kost ' + s.prijs + ' munten.'; knop.textContent = 'Koop voor ' + s.prijs + ' munten'; }
  else { tekst.textContent = s.naam + ' kost ' + s.prijs + ' munten. Je hebt er nog ' + (s.prijs - winkel.munten) + ' nodig.'; knop.textContent = 'Te weinig munten'; knop.disabled = true; }
}
$('wActie').addEventListener('click', () => {
  const s = W.spul(WK.keuze); if (!s) return;
  const heeft = winkel.gekocht.indexOf(s.id) >= 0;
  if (!heeft) {
    if (s.kennis ? !W.vrij(winkel, s) : winkel.munten < s.prijs) return;
    if (!s.kennis) winkel.munten -= s.prijs;
    winkel.gekocht.push(s.id);
    geluid.wakker(); piep(660, 0.1, 'sine', 0.06, 990); piep(990, 0.16, 'sine', 0.05, 1320);
  } else piep(520, 0.08, 'sine', 0.05, 780);
  winkel.aan[s.soort] = s.id; WK.voorbeeld[s.soort] = s.id;
  W.bewaar(winkel);
  rijder.zetKleuren(W.uitrusting(WK.voorbeeld));
  winkelTeken();
  $('wKeuze').textContent = (heeft ? 'Aangezet: ' : s.kennis ? 'Verdiend met kennis: ' : 'Gekocht: ') + s.naam + '.';
});
$('bWinkel').addEventListener('click', () => { geluid.wakker(); winkelOpen(); });
$('bNaarWinkel').addEventListener('click', winkelOpen);
$('bWinkelTerug').addEventListener('click', winkelDicht);
document.querySelectorAll('.winkel-tabs [role="tab"]').forEach((t, i, alle) => {
  t.addEventListener('click', () => { WK.soort = t.dataset.soort; WK.keuze = WK.voorbeeld[WK.soort]; winkelTeken(); });
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = alle[(i + (e.key === 'ArrowRight' ? 1 : alle.length - 1)) % alle.length];
    n.click(); n.focus();
  });
});
// De camera in de winkel: voor de rijder, die draait langzaam heen en weer. Hij staat midden in het vrije deel
// van het scherm (links naast de winkel op een breed scherm, erboven op een staand scherm) en past daar helemaal in:
// hoe kleiner dat deel, hoe verder de camera weg staat. Met een verschuiving van het beeld komt hij op die plek.
// Bij Helm en Bril zoomt hij in op het hoofd, van voren: zo zie je wat je koopt.
const _wp = new Vector3(), _wk = new Vector3(), _wh = new Vector3();
function cameraWinkel(dt) {
  const cam = om.camera, B = innerWidth, H = innerHeight;
  const r0 = document.querySelector('#schermWinkel .winkel-paneel').getBoundingClientRect();
  const naast = r0.left > B * 0.35;                       // winkel rechts: vrij deel links ervan
  const vw = naast ? r0.left : B, vh = naast ? H : Math.max(120, r0.top);
  const cx = vw / 2, cy = vh / 2;
  const doel = WK.soort === 'helm' || WK.soort === 'bril' ? 1 : 0;
  WK.hoofd = minderBeweging ? doel : WK.hoofd + (doel - WK.hoofd) * Math.min(1, dt * 4);
  const f = WK.hoofd;
  // wat er in beeld moet: de hele snowboarder (2 m hoog, 1,7 m breed met board) of hoofd en bovenlijf (1 m)
  const k = Math.min(vh * 0.78 / (2 - f), vw * 0.9 / (1.7 - f * 0.6));
  const fov = 42, r = MathUtils.clamp(H / (2 * k * Math.tan(MathUtils.degToRad(fov / 2))), 1.1, 12);
  if (!minderBeweging) WK.hoek += dt * 0.35;
  const a = 0.15 + f * 0.85 + (0.55 - f * 0.25) * Math.sin(WK.hoek);   // 0 = van opzij (borst), pi/2 = recht van voren
  rijder.groep.updateMatrixWorld();
  _wk.set(0, 0.92, 0); rijder.groep.localToWorld(_wk);
  if (f > 0.001) { rijder.hoofd.getWorldPosition(_wh); _wk.lerp(_wh, f * 0.85); }
  _wp.set(Math.cos(a) * r, 0.1 * r, -Math.sin(a) * r).applyQuaternion(rijder.groep.quaternion).add(_wk);
  _wp.y = Math.max(_wp.y, grond(_wp.x, _wp.z) + 0.6);
  cam.position.copy(_wp); cam.lookAt(_wk);
  if (Math.abs(cam.fov - fov) > 0.05) cam.fov = fov;
  cam.setViewOffset(B, H, Math.round(B / 2 - cx), Math.round(H / 2 - cy), B, H);
  cam.updateProjectionMatrix();
  fovNu = cam.fov; camKlaar = false;
}

// ---------------------------------------------------------------- vragen (meerkeuze, voor de slalom)
const hut = { lijst: [], i: 0, fout: 0, slalom: false };
function schud4(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function kiesVragen(n) {
  const uit = [];
  for (let i = 0; i < n; i++) { const idx = rij.kies(); rij.gehad[idx] = 1; uit.push(idx); }
  return uit;
}
function toon(id) {
  ['laden', 'schermStof', 'schermKlas', 'schermStart', 'schermVraag', 'schermSlalom', 'schermWinkel', 'schermPauze', 'schermEind'].forEach((s) => { const el = $(s); if (el) el.hidden = s !== id; });
  $('hud').hidden = !(staat === 'spel' || (staat === 'vraag' && !hut.slalom) || staat === 'pauze');
}
function vragenStart() {
  staat = 'vraag'; losAlles(); geluid.muziekDemp(); geluid.ritZet(0, 0, false, false, 0);
  hut.lijst = kiesVragen(INST.vragenPerHut); hut.i = 0; hut.fout = 0; hut.slalom = false;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
function vraagToon() {
  const idx = hut.lijst[hut.i], v = SET.vragen[idx];
  $('vKop').textContent = (hut.slalom ? 'Slalom · vraag ' : 'Vragenronde · vraag ') + (hut.i + 1) + ' van ' + hut.lijst.length;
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
  Array.prototype.forEach.call($('vOpties').children, (b) => { b.disabled = true; if (b.dataset.tekst === v.goed) b.classList.add('goed'); });
  rij.meerkeuze(idx, goed);
  const o = $('vOordeel');
  if (goed) {
    ST.goed++; ST.reeks = Math.max(ST.reeks, rij.reeks); spel.score += INST.puntenPerGoed;
    o.textContent = hut.slalom ? 'Goed! +' + INST.slalomPerGoed + ' seconden voor de slalom' : 'Goed!'; o.className = 'oordeel goed'; $('vUitleg').textContent = '';
    if (hut.slalom) SLA.vragenGoed++;
    piep(660, 0.15, 'sine', 0.07, 990);
  } else {
    knop.classList.add('fout'); hut.fout++;
    o.textContent = 'Juiste antwoord: ' + v.goed; o.className = 'oordeel fout'; $('vUitleg').textContent = v.uitleg || '';
    piep(200, 0.25, 'triangle', 0.07, 140);
  }
  bewaar(); hud();
  $('bVerder').textContent = hut.i + 1 < hut.lijst.length ? 'Volgende vraag' : hut.slalom ? 'Naar de slalom' : 'Terug de piste op';
  $('vNa').hidden = false; $('bVerder').focus();
}
$('bVerder').addEventListener('click', () => {
  hut.i++;
  if (hut.i < hut.lijst.length) { vraagToon(); return; }
  if (hut.slalom) { slalomKlaarScherm(); return; }
  staat = 'spel'; R.veilig = 1.2; laatste = 0; toon(''); $('spel').focus(); geluid.muziekOpen();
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
  $('sMunten').textContent = winkel.munten;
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
  document.querySelectorAll('input[name="modus"]').forEach((i) => { i.checked = i.value === modus; });
  ritUitleg();
  toon('schermStart');
  if (modus === 'lawine') setTimeout(lawineMaak, 60);
}
function start() {
  if (!SET) return;
  if (modus === 'slalom' && !klas.bezig()) { slalomVragen(); return; }
  hut.slalom = false; clearInterval(slTel);
  geluid.wakker(); geluid.muziekStart(); geluid.ritStart();
  ritNieuw(); staat = 'spel'; hudOud = {}; laatste = 0; toon('');
  if (modus === 'lawine') lawineStart();
  else tip('begin', aanraak ? 'Houd links of rechts van je snowboarder vast om te sturen. Veeg omhoog om te springen!' : 'Stuur met Links en Rechts. Pak de munten!');
  hud();
  $('spel').focus();
}
function einde(reden) {
  const wasLawine = LAW.aan, wasSlalom = SLA.aan;
  staat = 'eind'; losAlles(); geluid.muziekStop(); geluid.ritStop();
  lawineUit();
  SLA.aan = false; hut.slalom = false;
  if (VR.fase === 'poort' && VR.poort) poorten.laatGaan(VR.poort);
  kaartWeg();
  const sd = setData(SET.id), score = Math.round(spel.score), record = score > sd.best && score > 0;
  sd.ritten++; if (record) sd.best = score; bewaar();
  if (rij && spel.tijd > 3) telOp(SET.id, spel.tijd, rij.perDeel);
  // munten en klokjes vlak bij de rijder weg, anders hangen ze voor de camera van het eindscherm
  dingen.pakMunten(R.x, R.y + 0.9, R.z, 10); dingen.pakKlokken(R.x, R.y + 0.9, R.z, 10);
  $('codeDoos').hidden = true; $('bCode').setAttribute('aria-expanded', 'false');
  $('eBoven').textContent = reden || 'Rit klaar'; $('eScore').textContent = score + ' punten';
  $('eRecord').textContent = record ? 'Nieuw record!' : 'Je record is ' + sd.best + ' punten.';
  if (wasLawine) {
    const m = Math.round(Math.max(0, -R.z - 10)), lr = lawineRecords(), oud = lr[SET.id] || 0;
    if (m > oud) lawineRecordZet(SET.id, m);
    $('eRecord').textContent = m > oud ? 'Nieuw lawinerecord: ' + m + ' meter!' : 'Je lawinerecord is ' + oud + ' meter.';
  }
  if (wasSlalom) {
    const sr = slalomRecords(), oud = sr[SET.id] || 0;
    if (score > oud) slalomRecordZet(SET.id, score);
    $('eRecord').textContent = score > oud ? 'Nieuw slalomrecord!' : 'Je slalomrecord is ' + oud + ' punten.';
  }
  $('eAfstand').textContent = wasSlalom ? SLA.goed + '/' + SLA.totaal : Math.round(Math.max(0, -R.z - 10));
  $('eAfstandLabel').textContent = wasSlalom ? 'poorten' : 'meter';
  $('eVragen').textContent = (rij ? rij.goed + '/' + rij.gesteld : '0/0');
  $('eSprong').textContent = wasSlalom ? (SLA.finish ? SLA.over + ' s' : '–') : ST.sprong;
  $('eSprongLabel').textContent = wasSlalom ? 'tijd over' : 'beste sprong';
  const n = niveauNu(), getoond = OPDRACHTEN.filter((o) => spel.nieuwKlaar.indexOf(o.id) >= 0 || o.n === n);
  lijstOpdr($('eOpdr'), getoond, spel.nieuwKlaar);
  const fl = $('eFout'); fl.textContent = ''; const gezien = {};
  (rij ? rij.fouten : []).forEach((idx) => {
    if (gezien[idx]) return; gezien[idx] = 1;
    const v = SET.vragen[idx], li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = v.vraag; s.textContent = 'Juiste antwoord: ' + v.goed; li.appendChild(b); li.appendChild(s); fl.appendChild(li);
  });
  $('eFoutBlok').hidden = !(rij && rij.fouten.length);
  // munten naar de winkel: opgepakte munten plus munten voor elk goed antwoord; en nieuw beheerste hoofdstukken
  const goedNu = rij ? rij.goed : 0, erbij = ST.munten + W.MUNTEN_PER_GOED * goedNu;
  winkel.munten += erbij;
  const oudB = W.aantalBeheerst(winkel), nieuwH = W.werkKennisBij(winkel, SET, setData(SET.id)), vrijNu = W.nieuwVrij(oudB, W.aantalBeheerst(winkel));
  W.bewaar(winkel);
  $('eMunten').textContent = '+' + erbij + ' munten: ' + ST.munten + ' opgepakt' + (goedNu === 1 ? ' en ' + W.MUNTEN_PER_GOED + ' voor je goede antwoord' : goedNu ? ' en ' + W.MUNTEN_PER_GOED + ' voor elk van je ' + goedNu + ' goede antwoorden' : '') + '. Je hebt er nu ' + winkel.munten + '.';
  $('eKennis').hidden = !nieuwH.length;
  if (nieuwH.length) $('eKennisTekst').textContent = 'Je beheerst nu ' + nieuwH.join(' en ') + '!' + (vrijNu.length ? ' Nieuw voor jou in de winkel: ' + vrijNu.map((s) => s.naam).join(', ') + '.' : '');
  if (!klas.ritKlaar({ punten: score, goed: rij ? rij.goed : 0, gesteld: rij ? rij.gesteld : 0 })) klas.eindGewoon();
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
// klaar(ok): voor de klassenrit. Dan alleen laden, zonder van scherm te wisselen.
function laadSet(id, adresZetten, klaar) {
  if (!/^[a-z0-9]+$/.test(id)) { if (klaar) klaar(false); else stofScherm(); return; }
  if (klaar && SET && SET.id === id) { HOOFDSTUK = ''; klaar(true); return; }
  const s = document.createElement('script'); s.src = '../vragen/' + id + '.js?v=20261212c';
  s.onload = () => {
    if (!window.SNOW_SET || window.SNOW_SET.id !== id || !window.SNOW_SET.vragen.length) { s.onerror(); return; }
    SET = window.SNOW_SET; HOOFDSTUK = '';
    if (klaar) { klaar(true); return; }
    if (adresZetten) zetAdres(id);
    if (staat !== 'laden') startScherm(); else wachtendeSet = true;
  };
  s.onerror = () => {
    if (klaar) { klaar(false); return; }
    stofScherm(); $('stofFout').textContent = 'Deze vragen konden niet laden. Kies een andere set of probeer het later opnieuw.'; $('stofFout').hidden = false;
  };
  document.head.appendChild(s);
}
let wachtendeSet = false;

// tabbladen op het startscherm
const TABS = [['tabOpdr', 'pOpdr'], ['tabUitleg', 'pUitleg'], ['tabTricks', 'pTricks']];
TABS.forEach((p) => { $(p[0]).addEventListener('click', () => { TABS.forEach((q2) => { const aan = q2 === p; $(q2[0]).setAttribute('aria-selected', aan ? 'true' : 'false'); $(q2[1]).hidden = !aan; }); }); });

$('bStart').addEventListener('click', start);
// getallen in "Zo speel je" komen uit de instellingen, zodat de uitleg altijd klopt
document.querySelectorAll('[data-inst]').forEach((el) => {
  const w = el.dataset.inst === 'muntenPerGoed' ? W.MUNTEN_PER_GOED : INST[el.dataset.inst];
  if (w != null) el.textContent = w;
});
const RIT_UITLEG = {
  vrij: 'Tricks en vragen. Pak klokjes voor extra tijd.',
  lawine: 'Hij komt je achterna. Goed antwoord: hij valt terug.',
  slalom: 'Eerst ' + INST.slalomVragen + ' vragen: elk goed antwoord geeft tijd. Dan door de poorten.',
};
function ritUitleg() { $('sRitUitleg').textContent = RIT_UITLEG[modus] || ''; }
document.querySelectorAll('input[name="modus"]').forEach((i) => i.addEventListener('change', () => {
  if (!i.checked) return;
  const was = modus;
  modus = i.value; data2.modus = modus; bewaar2(); ritUitleg();
  if (modus === 'lawine') setTimeout(lawineMaak, 60);
  if ((was === 'slalom') !== (modus === 'slalom') && staat === 'start') ritNieuw();   // de slalombaan tonen of weghalen
}));
$('bSlalomStart').addEventListener('click', slalomGo);
$('bCode').addEventListener('click', () => {
  const doos = $('codeDoos'), open = doos.hidden;
  if (open) { $('codeTekst').value = maakCode(SET); $('codeMelding').textContent = ''; }
  doos.hidden = !open; $('bCode').setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) $('codeTekst').focus();
});
$('bKopieer').addEventListener('click', () => {
  const t = $('codeTekst'), klaar = () => { $('codeMelding').textContent = 'Gekopieerd. Plak de code in Teams of Magister.'; };
  t.select();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.value).then(klaar, () => { $('codeMelding').textContent = 'Kopiëren lukte niet. De code is geselecteerd: kopieer hem zelf.'; });
  else { try { document.execCommand('copy'); klaar(); } catch (e) { $('codeMelding').textContent = 'De code is geselecteerd: kopieer hem zelf.'; } }
});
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
  const ae = document.activeElement;
  const bezig = ae && (/^(BUTTON|A|SELECT|TEXTAREA)$/.test(ae.tagName) || (ae.tagName === 'INPUT' && !/^(radio|checkbox)$/.test(ae.type)));
  if (staat === 'vraag' && /^[1-4]$/.test(e.key) && $('vNa').hidden) { const o = $('vOpties').children[+e.key - 1]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
  if (staat === 'vraag' && e.key === 'Enter' && !$('vNa').hidden && document.activeElement !== $('bVerder')) { e.preventDefault(); $('bVerder').click(); return; }
  if ((staat === 'start' || staat === 'eind') && e.key === 'Enter' && !bezig && !klas.bezig()) { e.preventDefault(); start(); return; }
  if (staat === 'slalomKlaar' && e.key === 'Enter' && !bezig && !e.repeat) { e.preventDefault(); slalomGo(); return; }
  if (staat === 'winkel' && e.key === 'Escape') { e.preventDefault(); winkelDicht(); return; }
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
    const vast = LAW.aan && (LAW.intro > 0 || LAW.gepakt > 0);
    const n = Math.max(1, Math.ceil(dt / 0.0125));
    if (!vast) for (let i = 0; i < n && staat === 'spel'; i++) stap(dt / n, i === 0);
    if (staat === 'spel') lawineStap(dt);
    if (staat === 'spel' && !vast && LAW.kijk <= 0) poortStap(dt);
    if (staat === 'spel') slalomStap(dt);
    if (staat === 'spel') {
      sneeuwBeeld(dt);
      geluid.ritZet(R.v, klem(Math.abs(R.hoekV) / 3, 0, 1), !R.grond && !R.rail, !!R.rail, R.inPoeder);
      hud(); kompasZet();
    }
  }
  if (staat === 'start' || staat === 'stof' || staat === 'eind' || staat === 'klas' || staat === 'slalomKlaar' || staat === 'winkel') {
    // de rijder staat klaar bovenaan
    rijder.houding.hurk = 0.12 + Math.sin(menuT * 1.3) * 0.03;
  }
  wereldBij(dt);
  beeld(staat === 'vraag' || staat === 'pauze' ? 0 : dt);
  if (lawine && lawine.actief) lawine.bijwerken(om.camera);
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

// ---------------------------------------------------------------- klassenrit (klasrit.js)
function metVragen() { return data.vragen || klas.bezig(); }
const klas = new KlasRit({
  $, sets: () => window.SNOW_SETS || [],
  toon: (id) => { if (id === 'schermKlas') { if (staat === 'spel' || staat === 'vraag' || staat === 'pauze' || staat === 'slalomKlaar') return; if (staat === 'winkel') { rijder.zetKleuren(W.uitrusting(winkel.aan)); om.camera.clearViewOffset(); } staat = 'klas'; losAlles(); } toon(id); },
  laadSet: (id, klaar) => laadSet(id, false, klaar),
  start: (rit) => { if (!SET) return; modus = rit === 'lawine' ? 'lawine' : 'vrij'; HOOFDSTUK = ''; start(); },
  stop: (reden) => { if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') einde(reden); },
  staat: () => staat,
  ritStand: () => ({ punten: Math.round(spel.score || 0), goed: rij ? rij.goed : 0, gesteld: rij ? rij.gesteld : 0 }),
  naarStof: () => { if (SET) startScherm(); else stofScherm(); },
});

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
  const klasCode = adres.get('klas');
  if (klasCode) { stofScherm(); klas.open(klasCode, true); }
  else if (gekozen && SET) startScherm();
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
  stap: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) { if (staat !== 'spel') break; stap(dt, true); if (staat === 'spel') poortStap(dt); if (staat === 'spel') slalomStap(dt); wereldBij(dt); } },
  dingen: () => dingen, om: () => om, rijder: () => rijder, terrein: () => terrein, bos: () => bos, poeder: () => poeder,
  poorten: () => poorten, VR, rij: () => rij, tijdErbij, maakCode: () => maakCode(SET),
  lawine: () => lawine, LAW, lawineMaak, zetModus: (m) => { modus = m; }, klas: () => klas,
  slalom: () => slalom, SLA, slalomGo, slalomVragen, winkel: () => winkel, sd: () => setData(SET.id),
  zet: (x, z, h, v) => {
    R.x = x; R.z = z; R.y = grond(x, z); R.h = h; R.ref = h; R.hoek = 0; R.hoekV = 0; R.v = v; R.grond = true; R.vy = 0; R.rail = null;
    helling(x, z, grad); R.vyG = (grad.x * Math.sin(h) - grad.y * Math.cos(h)) * v; camKlaar = false; spoor.breek();
  },
  cam: () => { camKlaar = false; camH = R.h; },
  tijdTotLanden, midden, grond,
};
begin();
