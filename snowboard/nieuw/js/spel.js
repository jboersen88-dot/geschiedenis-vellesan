// Poederrit 2.0 · het spel: besturing, tricks, munten, klokjes, goed-of-fout-poorten, tijd, de minigames Super G en Lawine,
// de klassenrit, schermen en de camera. Er is één rit: de vrije rit. De minigames start je zelf door hun boog op de piste.
// Echte 3D met Three.js. De spelregels zijn dezelfde als in de eerste Poederrit (../index.html),
// die blijft bestaan als terugval. Opslag op het apparaat gebruikt dezelfde sleutel, dus records
// en opdrachten lopen gewoon door.

import { Vector3, Quaternion, MathUtils, PerspectiveCamera } from './motor.js?v=20261218d';
import { Omgeving, kiesNiveau, bewaarNiveau, NIVEAUS } from './omgeving.js?v=20261218d';
import { Terrein, VerTerrein, maakSneeuwMateriaal, laadTexturen, grond, helling, midden, hoogte } from './wereld.js?v=20261218d';
import { Bos } from './bos.js?v=20261218d';
import { Rijder } from './rijder.js?v=20261218d';
import { Spoor, Poeder } from './sneeuw.js?v=20261218d';
import { Dingen, valHoek, railPunt, railDichtst, BOOG_UIT } from './dingen.js?v=20261218d';
import { Geluid } from './geluid.js?v=20261218d';
import { Poorten, BOOG_AF, POORT_BREED, MIDDEN_VRIJ } from './poorten.js?v=20261218d';
import { Vragenrij } from './vragenrij.js?v=20261218d';
import { telOp, maakCode } from './code.js?v=20261218d';
import { Lawine } from './lawine.js?v=20261218d';
import { KlasRit } from './klasrit.js?v=20261218d';
import { Effecten } from './effecten.js?v=20261218d';
import { Dieren } from './dieren.js?v=20261218d';
import { Kerstman, baanMaat, overLip, lipSprong } from './kerst.js?v=20261218d';
import * as W from './winkel.js?v=20261218d';
import * as X from './extra.js?v=20261223a';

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
  startTijd: 90,            // seconden op de klok bij de start
  maxTijd: 240,             // meer kan er niet op de klok
  tijdPerKlok: 5,           // een klokje op de piste
  tijdPerGoed: 10,          // seconden erbij voor een goed antwoord (vragenronde en Super G)
  tijdBijVal: 3,
  tijdBijTak: 2,
  tijdHutZonderVragen: 20,  // als de vragen uit staan: zoveel tijd erbij bij elke berghut
  // de vragenronde (Joost, 16 dec): na elke minuut vrij rijden staat het spel stil voor 5 vragen op een rij (meerkeuze).
  // Elk goed antwoord geeft tijd: hoe meer goed, hoe langer je kunt rijden. Daarna rijd je meteen verder.
  rondeElke: 60,            // seconden vrij rijden tussen twee vragenrondes
  rondeVragen: 5,
  rondePuntenAlles: 25000,  // alles goed in een vragenronde
  // goed of fout in de Super G: je stopt, leest de vraag en rijdt dan links door Goed of rechts door Fout
  vraagPauze: 1.4,          // seconden rijden na een poort, dan stop je voor de volgende vraag
  leesMin: 7, leesMax: 13,  // zo lang sta je stil om te lezen (langere vraag: langer; keer het rijniveau)
  leesEerder: 2,            // na zoveel seconden mag je eerder wegrijden
  remKracht: 24,            // afremmen voor een vraag (m/s per seconde)
  poortAf: 72,              // zo ver na de plek waar je stilstaat, staan de poorten (meter)
  boostVerbruik: 34,        // boost: procent per seconde
  boostLaden: 5,            // boost: procent per seconde vanzelf terug
  // Punten (Joost, 18 dec): de vragen tellen het zwaarst. Een goed antwoord is veel meer waard dan een trick.
  puntenPerGoed: 25000,
  reeksBonus: 2500,         // per goed antwoord op rij erbij (vanaf het tweede), hooguit 5 keer
  comboMax: 4,              // tricks: combo hooguit ×4
  herhaling: 0.65,          // dezelfde trick nog eens (in je laatste 6): zoveel minder waard, steeds weer
  opdrachtPunten: 5000,
  geheimPunten: 5000,
  // springen (idee van een leerling): kort drukken is een klein sprongetje, langer vasthouden is hoger
  laadMax: 0.55,            // zo lang vasthouden voor de hoogste sprong (seconden)
  ollie: 4.6,               // snelheid omhoog bij een tik (m/s); volle lading: FYS.spring + 1
  springPauze: 0.25,        // na een landing zo lang op de sneeuw voor je weer kunt springen (niet hup-hup-hup)
  // de halfpipe (Joost, 18 dec): sturen geeft vaart opzij, de zwaartekracht trekt je van de wand terug
  pipeStuur: 6,             // m/s² opzij als je stuurt (op de bodem en onderaan de wand): zo pomp je vaart
  pipeZwaar: 10,            // m/s² terug naar de bodem, bovenaan de wand
  pipeMax: 17,              // hoogste snelheid opzij (m/s)
  pipePop: 1.8,             // vanzelf een beetje afzetten bij de rand (m/s omhoog)
  pipeVyMax: 15,            // hooguit zo hard omhoog uit de pipe (ongeveer 5 meter boven de rand)
  pipeHoud: 0.92,           // na een sprong uit de pipe hou je zoveel van je vaart over
  pipeBinnen: 0.6,          // na de rand: zo hard (m/s) naar binnen, zodat je weer op de wand landt
  // dieren en het ananashuisje (Joost en de klas, 18 dec)
  pinguinPunten: 2500,      // langs de boze pinguïns zonder te vallen
  yetiPunten: 3000,         // de yeti gooit je de lucht in
  yetiGooi: 17,             // zo hard gooit hij je omhoog (m/s)
  yetiHoud: 0.6,            // zo lang houdt hij je boven zijn kop (seconden)
  rendierPunten: 1500,      // over een rendier gesprongen
  ananasPunten: 5000,       // het ananashuisje gevonden
  // de race tegen de Kerstman (Joost, 18 dec): eerst vragen, elk goed antwoord is voorsprong, dan racen op een afgezette baan
  kerstVragen: 3,
  kerstVoorsprong: 1.5,     // seconden voorsprong per goed antwoord
  kerstPunten: 20000,       // de Kerstman verslagen
  kerstPuntenMee: 5000,     // wel gefinisht, maar hij was eerst
  kerstTijd: 10,            // seconden rijtijd erbij als je wint
  kerstV: 1.05,             // zo hard rijdt de Kerstman: keer jouw snelheid op die helling (zonder voorsprong verlies je net)
  // extra's uit de winkel (Joost, 18 dec): parachute, springveren en luchtsprongen (extra.js)
  paraVal: 2.6,             // met de parachute open zak je hooguit zo snel naar de sneeuw onder je (m/s)
  paraRem: 0.12,            // en verlies je zoveel van je vaart per seconde
  paraMinV: 9,              // maar niet onder deze vaart (m/s)
  verenSprong: 1.12,        // springveren: zoveel harder omhoog (ongeveer 25% hoger)
  luchtSprong: 7.5,         // een luchtsprong: zo hard omhoog (m/s)
  // pesten in de klassenrit (Joost, 18 dec: "iemand te kunnen pesten. Dus saboteren"). De Worker kiest wie en wat.
  pestGoed: 3,              // zoveel goed in een vragenronde: een pestmunt op de piste (alles goed: twee)
  pestAf: 70,               // zo ver voor je ligt de pestmunt (meter); de tweede nog eens zo ver
  zwaarDuur: 12,            // zware benen: zo lang (seconden)
  zwaarSprong: 0.75,        // zware benen: zoveel minder hard omhoog (ongeveer half zo hoog)
  sneeuwbalDuur: 3.2,       // een sneeuwbal: zo lang sneeuw voor je ogen (seconden)
  // de bogen van de minigames: om en om SUPER G (rechts) en LAWINE (links), een stuk voor je op de piste
  boogEerste: 8,            // seconden rijden tot de eerste boog
  boogElke: 20,             // seconden vrij rijden na een boog (of na de minigame) tot de volgende
  boogVoor: 190,            // zo ver voor je komt een nieuwe boog te staan (meter)
  // de Super G (blauwe boog rechts op de piste): 6 vragen achter elkaar, dan de finish
  superGVragen: 6,
  superGFinishAf: 60,       // zo ver na de laatste poort staat de finish (meter)
  superGPunten: 10000,      // bij de finish (de goede antwoorden zelf tellen al apart)
  superGPuntenAlles: 25000, // bij de finish: alles goed
  superGTijd: 10,           // bij de finish: seconden erbij
  // de lawine (oranje boog links op de piste): hij komt je achterna, elke 10 seconden een vraag
  lawineDuur: 45,           // zo lang moet je ontsnappen (seconden rijden, zonder de vragen)
  lawineVraagElke: 10,      // seconden rijden tussen twee vragen
  lawineOntsnapTijd: 15,    // ontsnapt: seconden erbij
  lawineOntsnapPunten: 20000,
  lawinePakStraf: 15,       // ingehaald: zoveel seconden eraf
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
  hoogte: 0.9,              // alle sprongen 10% minder hoog (Joost, 16 dec): de snelheid omhoog keer de wortel hiervan
  hellingKracht: 15, duw: 1.3, dwars: 0.3,
  vMin: 7, vBasis: 23, vExtra: 7, vBoost: 7, boostKracht: 14,
  maxHoek: 1.3, stuur: 3.1,
};

// Rijniveau (Joost, 18 dec): wie weinig gamet, rijdt rustiger en stuurt zachter. De leerling kiest zelf.
//   v: snelheid, stuur: hoe snel je draait, stuurOp: hoe snel het sturen op gang komt, maxHoek: scherpste bocht,
//   lucht: draaien in de lucht, lees: langer lezen bij de Super G, poortV: snelheid naar de poorten,
//   hulp: bij de Super G kies je met één tik links of rechts en rijdt je snowboarder vanzelf door die poort.
const RIJNIVEAUS = {
  rustig: { naam: 'Rustig', v: 0.74, stuur: 1.55, stuurOp: 2.6, maxHoek: 1.0, lucht: 1.0, lees: 1.35, poortV: 11, hulp: true,
    uitleg: 'Langzamer en zacht sturen. Meer tijd om te lezen. Goed als je niet zo vaak gamet.' },
  normaal: { naam: 'Normaal', v: 0.87, stuur: 2.2, stuurOp: 4, maxHoek: 1.15, lucht: 1.3, lees: 1.15, poortV: 13, hulp: true,
    uitleg: 'Gewoon tempo. Bij de Super G helpt het spel je door de poort.' },
  snel: { naam: 'Snel', v: 1, stuur: 3.1, stuurOp: 7, maxHoek: 1.3, lucht: 1.6, lees: 1, poortV: 16, hulp: false,
    uitleg: 'Hard en scherp sturen, alles zelf. Voor ervaren gamers.' },
};
const RIJ_SLEUTEL = 'gv-poederrit2-rijniveau-v1';
let rijNiveau = 'normaal';
try { const r = localStorage.getItem(RIJ_SLEUTEL); if (RIJNIVEAUS[r]) rijNiveau = r; } catch (e) { /* */ }
let RN = RIJNIVEAUS[rijNiveau];
function zetRijniveau(n) {
  if (!RIJNIVEAUS[n]) return;
  rijNiveau = n; RN = RIJNIVEAUS[n];
  try { localStorage.setItem(RIJ_SLEUTEL, n); } catch (e) { /* */ }
  document.querySelectorAll('input[name^="rijniveau"]').forEach((i) => { i.checked = i.value === n; });
  document.querySelectorAll('.rij-uitleg').forEach((p) => { p.textContent = RN.uitleg; });
}
const fmt = (n) => Math.round(n).toLocaleString('nl-NL');
const fmt1 = (n) => (Math.round(n * 10) / 10).toLocaleString('nl-NL');
const secTekst = (n) => { const t = fmt1(n); return t + (t === '1' ? ' seconde' : ' seconden'); };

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
// Nieuwe instellingen van deze versie: eigen sleutel. (Het veld modus van de oude ritkeuze wordt niet meer gebruikt.)
const SLEUTEL2 = 'gv-poederrit2-v1';
const data2 = { geluid: true };
try {
  const r = JSON.parse(localStorage.getItem(SLEUTEL2) || 'null');
  if (r && typeof r.geluid === 'boolean') data2.geluid = r.geluid;
} catch (e) { /* */ }
// Er is één rit: de vrije rit. De oude links ?modus=lawine en ?modus=slalom werken nog: dan begint de rit
// meteen met die minigame (de lawine of de Super G). Wordt niet bewaard.
const DIRECT = adres.get('modus') === 'lawine' ? 'lawine' : adres.get('modus') === 'slalom' ? 'superg' : '';
// De winkel: munten, gekochte spullen, wat je draagt en welke hoofdstukken je beheerst (winkel.js, eigen sleutel).
const winkel = W.laad();
// Extra's uit de winkel: parachutes, springveren en luchtsprongen (extra.js, eigen sleutel).
const extra = X.laadExtra();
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
  { id: 'combo5', n: 5, t: 'Haal combo ×4', ok: (s) => s.combo >= 4 },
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
  // niveau 9 (18 dec): de nieuwe dingen op de berg
  { id: 'grabs3', n: 9, t: 'Doe 3 verschillende grabs in één sprong', ok: (s) => s.grabsSprong >= 3 },
  { id: 'pipe2', n: 9, t: 'Vlieg 2 meter boven de halfpipe uit', ok: (s) => s.pipeHoog >= 2 },
  { id: 'ananas', n: 9, t: 'Vind het ananashuisje', ok: (s) => s.ananas >= 1 },
  { id: 'kerst', n: 9, t: 'Versla de Kerstman', ok: (s) => s.kerst >= 1 },
];
const NIVEAU_MAX = 9;
function niveauNu() { for (let n = 1; n <= NIVEAU_MAX; n++) { if (OPDRACHTEN.some((o) => o.n === n && !data.opdr[o.id])) return n; } return NIVEAU_MAX; }
function opdrachtenNu() { const n = niveauNu(); return OPDRACHTEN.filter((o) => o.n === n); }
function aantalOpdrKlaar() { return OPDRACHTEN.filter((o) => data.opdr[o.id]).length; }

// ---------------------------------------------------------------- geluid
const geluid = new Geluid();
geluid.effecten = data2.geluid;
geluid.muziekAan = data.muziek;
const piep = (f, d, s, v, f2) => geluid.piep(f, d, s, v, f2);

// ---------------------------------------------------------------- de wereld
let om, terrein, ver, bos, rijder, spoor, poeder, dingen, poorten, effecten, dieren, kerstman, parachute, pestMunten, lawine = null;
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
  effecten = new Effecten(om.scene, minderBeweging || niveau.naam === 'laag');
  dieren = new Dieren(om.scene, dingen, grond, niveau);
  kerstman = new Kerstman(om.scene, grond);
  parachute = new X.Parachute(om.scene);
  pestMunten = new X.PestMunten(om.scene);
  if (LET.n) LET.munten = X.maakLetters(om.scene);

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
let staat = 'laden';            // laden, stof, klas, start, spel, pauze, winkel, eind
let SET = null, HOOFDSTUK = '', H_LINK = adres.get('h') || '';
let rij = null;                 // de vragen van deze rit (vragenrij.js)
let R = {}, P = {}, ST = {}, spel = {};
const toets = { vl: false, vr: false, l: false, r: false, spring: false, flip: false, indy: false, method: false, nose: false, boost: false };
let springBuffer = 0;
let schud = 0;

function sprongLeeg() {
  P = { yaw: 0, pitch: 0, indy: 0, method: 0, raket: 0, rots: 0, lucht: 0, cork: 0, r5050: 0, rbs: 0, rnose: 0, rtail: 0, wissel: 0, railHoog: 0, railBox: 0, lift: 0, kabel: 0, butter: 0, tweak: 0, hert: 0, tak: 0, wasSwitch: false, hoogste: 0,
    grabs: {}, grabVolg: [], fam: { indy: -1, method: -1, nose: -1 },   // welke grabs (seconden), in welke volgorde, welke van de familie
    pipe: 0, pipeLip: 0 };                                               // vanaf een wand van de halfpipe (−1 links, 1 rechts) en de hoogte van de rand
}
function ritNieuw() {
  const s0 = 10, x0 = midden(s0), z0 = -s0;
  const ref = valHoek(x0, z0);
  R = {
    x: x0, y: grond(x0, z0), z: z0, v: 11, vy: 0, vyG: 0, grond: true, ref, h: ref, hoek: 0, hoekV: 0,
    yaw: 0, pitch: 0, yawV: 0, pitchV: 0, lean: 0, hurk: 0.3, rail: null, railD: 0, railWeg: null, railWegKlok: 0,
    val: 0, veilig: 0, takKlok: 0, grabNu: '', switch: false, railStijl: '', railBasis: '', railStuur: false,
    butter: 0, autoYaw: 0, autoPitch: 0, autoGrab: 0, autoGrabSoort: '', boostAan: false, tLand: 1, poeder: 0, inPoeder: 0,
    stop: null, stopH: 0, dwars: 0,          // stilstaan voor een vraag: hockeystop, het board dwars
    liftKeuze: null, liftSprong: 0, tikKant: 0,   // springen op de liftkabels: naar welke kabel (of eraf)
    laad: -1, zweef: false,                      // springen opladen (seconden vastgehouden, -1 = niet), zweven na een schans
    laadBlok: false, grondTijd: 1,               // eerst loslaten na een landing; hoe lang je al op de sneeuw staat
    pipe: null, pipeLucht: null, pQ: 0, pU: 0, pVs: 0, landVy: 0, pipeLosU: 0,   // in de halfpipe: plek en vaart dwars, vaart langs
    grijp: null,                                 // de yeti houdt je vast: { y, t }
    baanKant: 0, hekKlok: 0,                     // de Kerstman-baan: binnen (1) of buiten (-1) het hek
    para: 0, luchtGehad: false, veren: false, zwaar: 0,   // extra's: parachute open (seconden), luchtsprong gedaan, springveren; zware benen (seconden)
  };
  ST = { spin: 0, munten: 0, goed: 0, grab: 0, flip: 0, combo: 1, rail: 0, rots: 0, flipGrab: false, raket: 0, sprong: 0, reeks: 0, meter: 0,
    boardslide: 0, switchLand: 0, butter: 0, cork: 0, railHoog: 0, press: 0, lift: 0, geheim: 0, klokken: 0, superG: 0, ontsnapt: 0, kabel: 0,
    grabsSprong: 0, pipeHoog: 0, pinguin: 0, yeti: 0, rendier: 0, ananas: 0, kerst: 0, kerstRit: 0 };
  spel = { boost: 100, score: 0, combo: 1, comboKlok: 0, trucs: [], klok: INST.startTijd, tik: 0, extraBoost: 0, tips: {}, tijd: 0, nieuwKlaar: [], etappe: 1 };
  rij = SET ? new Vragenrij(SET, HOOFDSTUK, setData(SET.id)) : null;
  vrNieuw();
  helling(x0, z0, grad);
  R.vyG = (grad.x * Math.sin(ref) - grad.y * Math.cos(ref)) * R.v;
  sprongLeeg();
  springBuffer = 0; schud = 0;
  if (dingen) {
    const zaad = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
    dingen.nieuw(zaad); dingen.genereer(s0 + 700);
    if (dieren) { dieren.nieuw(zaad); dieren.genereer(s0 + 600); }
  }
  superGUit(); krUit(); tipLater = null;
  if (parachute) parachute.weg();
  if (pestMunten) pestMunten.wis();
  if (LET.munten) { LET.munten.wis(); LET.pak = 0; LET.s = 0; LET.kant = Math.random() < 0.5 ? 1 : -1; }
  pestUit();
  if (spoor) spoor.wis();
  if (poeder) poeder.leeg();
  if (poorten) poorten.wisAlles();
  if (effecten) effecten.wis();
  lawineUit();
  camH = ref; camKlaar = false;
}

// ---------------------------------------------------------------- beweging
const grad = { x: 0, y: 0 };
const rp = {}, rd = {};
const bomenBij = [];

function vMax(daal) {
  let v = (FYS.vBasis + FYS.vExtra * klem(-R.z / 4000, 0, 1) + klem((daal - 0.3) * 12, -4, 6) - R.inPoeder * 2.5 + (R.boostAan ? FYS.vBoost : 0)) * RN.v;
  // op weg naar de poorten van de Super G: rustig, zodat je kunt lezen en kiezen
  if (VR.fase === 'poort') v = Math.min(v, RN.poortV);
  return v;
}

// Hoe ver ben je van de piste? 0 = op de piste, 1 = diep in het poeder. De piste is breed (Joost, 18 dec: "nog breder").
const PISTE = 80;                          // halve breedte van de piste (Joost, 18 dec: breder; was 56)
function poederBij(x, z) {
  const d = Math.abs(x - midden(-z));
  return klem((d - PISTE) / 30, 0, 1);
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
  paraDicht();
  R.val = 1.15; R.veilig = 2.4; R.v = Math.max(6, R.v * 0.45); R.rail = null; R.hoekV = 0; R.butter = 0; R.pipe = null; R.pipeLucht = null;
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

// Hoe hard zet je af? Een tik: een klein sprongetje. Langer vasthouden: hoger (tot INST.laadMax seconden).
function sprongKracht() {
  const k = klem(R.laad / INST.laadMax, 0, 1);
  R.laad = -1;
  return INST.ollie + (FYS.spring + 1 - INST.ollie) * Math.sqrt(k);
}
// eigen = je springt zelf (niet uit de halfpipe of door de yeti): dan tellen springveren en zware benen mee
function opstijgen(vy, eigen = true) {
  R.laad = -1;
  R.autoYaw = 0; R.autoPitch = 0; R.autoGrab = 0; R.grond = false; R.rail = null; R.railStijl = '';
  const f = eigen && vy > 0 ? (R.veren ? INST.verenSprong : 1) * (R.zwaar > 0 ? INST.zwaarSprong : 1) : 1;
  R.vy = vy > 0 ? vy * SPRONG * f : vy; R.yawV = 0; R.pitchV = 0; R.butter = 0; P.hoogste = R.y; R.luchtGehad = false;
  spoor.breek();
}

const SPRONG = Math.sqrt(FYS.hoogte);      // 10% minder hoog = 5% minder snelheid omhoog
const SPINNAAM = { 1: '180', 2: '360', 3: '540', 4: '720', 5: '900', 6: '1080', 7: '1260', 8: '1440' };
// Grabs (Joost, 18 dec: "te weinig trucs ... Denk ook aan een grep"). De echte namen uit het snowboarden:
// met welke hand je welke kant van je board pakt. p = punten als je hem kort pakt (langer vasthouden: meer).
const GRABS = {
  indy: { naam: 'Indy', p: 150 }, mute: { naam: 'Mute', p: 170 }, japan: { naam: 'Japan', p: 300 },
  method: { naam: 'Method', p: 180 }, melon: { naam: 'Melon', p: 170 }, stalefish: { naam: 'Stalefish', p: 220 },
  nose: { naam: 'Nose grab', p: 200 }, tail: { naam: 'Tail grab', p: 160 }, crail: { naam: 'Crail', p: 280 },
  raket: { naam: 'Raket', p: 250 },
};
// Elke grabtoets heeft drie grabs: nog een keer drukken in dezelfde sprong geeft de volgende (Z, X en C).
const GRAB_FAMILIE = { indy: ['indy', 'mute', 'japan'], method: ['method', 'melon', 'stalefish'], nose: ['nose', 'tail', 'crail'] };
// Vegen op de iPad: elke veeg omlaag is de volgende grab uit deze rij (ook in je volgende sprong).
const GRAB_VEEG = ['indy', 'method', 'mute', 'nose', 'raket', 'melon', 'tail', 'stalefish', 'japan', 'crail'];
function railNamen(namen, plus) {
  let p = 0;
  const d = [['r5050', '50-50', 280], ['rbs', 'Boardslide', 380], ['rnose', 'Nose press', 460], ['rtail', 'Tail press', 460]];
  d.forEach((x) => { if (P[x[0]] >= 0.2) { namen.push(x[1]); p += x[2] * P[x[0]] + 80; } });
  if (P.wissel > 0) { namen.push(P.wissel > 1 ? 'Wissel ×' + P.wissel : 'Wissel'); p += 150 * P.wissel; }
  if (P.kabel > 0) { namen.push(P.kabel > 1 ? 'Kabelsprong ×' + P.kabel : 'Kabelsprong'); p += 350 * P.kabel; }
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
  R.railWeg = null; R.grond = true; R.vy = 0; R.vyG = 0; R.hurk = 1; R.grabNu = ''; R.autoGrab = 0; R.liftKeuze = null; R.liftSprong = 0; R.vorigeKabel = null;
  R.laad = -1; R.laadBlok = toets.spring; R.grondTijd = 0; R.zweef = false; R.pipeLucht = null;
  const k = klem((impact || 0) / 16, 0, 1);
  // landingswolk
  const n = Math.round(10 + 50 * k + 30 * klem(P.lucht - 0.4, 0, 1));
  if (P.lucht > 0.25) {
    stuif(n, 1.4 + k * 2.6, 0, 0, 0.5 + k * 0.35, 1.0);
    geluid.land(k * 0.8 + klem(P.lucht / 2, 0, 0.4));
    if (!minderBeweging) schud = Math.max(schud, P.pipe ? 0.04 + k * 0.08 : 0.12 + k * 0.35);
  }
  if (yawFout > 0.95 || pitchFout > 1.05) { R.yaw = 0; R.pitch = 0; vallen('Scheef geland!'); return; }
  const halve = Math.round(R.yaw / Math.PI);
  if (halve % 2) R.switch = !R.switch;
  R.yaw = 0; R.pitch = 0; R.yawV = 0; R.pitchV = 0;
  const namen = []; let punten = 0;
  const cork = P.cork > 0.4 && flips > 0 && n180 >= 2;
  const plus = (p) => { punten += p; };
  if (P.wasSwitch && (n180 > 0 || flips > 0)) namen.push('Switch');
  if (cork && P.pipe && flips === 1 && (n180 === 3 || n180 === 4)) {
    // in de halfpipe heten ze anders: een McTwist (flip met een 540) en een Haakon flip (flip met een 720)
    namen.push(n180 === 3 ? 'McTwist' : 'Haakon flip'); punten += 650 + 220 * n180 + 300 + (n180 === 3 ? 600 : 900);
  } else if (cork) { namen.push((flips > 1 ? 'Dubbele cork ' : 'Cork ') + (SPINNAAM[n180] || n180 * 180)); punten += 650 * flips + 220 * n180 + 300; }
  else if (flips === 1 && n180 % 2 === 1) {
    // een backflip met een halve draai erbij: een Rodeo
    namen.push(n180 === 1 ? 'Rodeo' : 'Rodeo ' + (SPINNAAM[n180] || n180 * 180)); punten += 500 + 200 * n180 + 250;
  } else {
    if (flips > 0) { namen.push(flips === 1 ? 'Backflip' : flips === 2 ? 'Dubbele backflip' : flips + '× backflip'); punten += 500 * flips * (flips > 1 ? 1.2 : 1); }
    if (n180 > 0) { namen.push(SPINNAAM[n180] || String(n180 * 180)); punten += 200 * n180 + (n180 > 2 ? 120 * (n180 - 2) : 0); }
  }
  // grabs: elke grab die je minstens een kwart seconde vasthield, in de volgorde waarin je ze deed.
  // De langste heet "getweakt" als je hem lang vasthield. Meer grabs in één sprong: extra punten.
  const grabs = P.grabVolg.filter((g) => P.grabs[g] >= 0.25);
  let langste = '';
  for (const g of grabs) if (!langste || P.grabs[g] > P.grabs[langste]) langste = g;
  const tweak = !!langste && P.grabs[langste] >= 0.7;
  grabs.forEach((g, i) => {
    namen.push((tweak && g === langste ? 'Getweakte ' : '') + GRABS[g].naam);
    punten += (GRABS[g].p + (g === 'raket' ? 420 : 400) * Math.min(P.grabs[g], 1.2)) * (i ? 0.8 : 1);
  });
  if (tweak) punten += 250;
  if (grabs.length >= 2) punten += 300 * (grabs.length - 1);
  // een sprong vanaf de wand van de halfpipe: hoe hoger boven de rand, hoe meer punten
  if (P.pipe) {
    const boven = Math.max(0, P.hoogste - P.pipeLip);
    const fs = (P.pipe > 0) !== P.wasSwitch;          // de wand aan de kant van je tenen: frontside
    if (boven > 0.5) { namen.unshift(fs ? 'Frontside air' : 'Backside air'); punten += 300 + 120 * boven; ST.pipeHoog = Math.max(ST.pipeHoog, boven); }
  }
  railNamen(namen, plus);
  if (P.butter >= 0.4) { namen.unshift('Butter'); punten += 220 * P.butter; }
  if (P.rots > 0) { namen.push(P.rots > 1 ? 'Rotssprong ×' + P.rots : 'Rotssprong'); punten += 100 * P.rots; }
  const grabMax = Math.max(0, ...Object.values(P.grabs));
  // een grote, schone sprong telt ook (zonder trick)
  const hoog = P.hoogste - R.y;
  if (!namen.length && P.lucht > 1.4 && hoog > 6) { namen.push(hoog > 14 ? 'Mega air' : 'Big air'); punten += 60 * P.lucht + 8 * hoog; }
  if (halve % 2 && namen.length) tip('switch', R.switch ? 'Je rijdt nu switch: andersom. Tricks tellen dan extra!' : 'Weer gewoon vooruit.');
  if (namen.length) {
    if (P.lucht > 0.5) punten += 80 * P.lucht;
    if (P.wasSwitch && (n180 > 0 || flips > 0)) punten *= 1.25;
    const wiebel = yawFout > 0.55 || pitchFout > 0.6, strak = yawFout < 0.2 && pitchFout < 0.25;
    if (wiebel) punten *= 0.5; else if (strak) punten *= 1.2;
    // dezelfde trick steeds opnieuw levert steeds minder op (zo win je niet met één trucje)
    const sleutel = namen.filter((x) => x !== 'Switch').map((x) => x.replace('Getweakte ', '')).join('+');
    const keer = spel.trucs.filter((x) => x === sleutel).length;
    const herhaal = Math.max(0.25, Math.pow(INST.herhaling, keer));
    spel.trucs.push(sleutel); if (spel.trucs.length > 6) spel.trucs.shift();
    if (keer >= 2) tip('herhaal', 'Steeds dezelfde trick levert minder op. Wissel af!');
    const totaal = Math.round(punten * herhaal * spel.combo / 10) * 10;
    spel.score += totaal;
    toonTrick(namen.join(' + '), '+' + fmt(totaal) + (spel.combo > 1 ? ' · combo ×' + spel.combo : '') + (keer ? ' · zelfde trick' : wiebel ? ' · wiebelig' : strak ? ' · strak geland' : ''));
    ST.spin = Math.max(ST.spin, n180); ST.flip += flips; ST.grab = Math.max(ST.grab, grabMax);
    ST.rail = Math.max(ST.rail, P.r5050 + P.rbs + P.rnose + P.rtail); ST.boardslide = Math.max(ST.boardslide, P.rbs);
    ST.press = Math.max(ST.press, P.rnose + P.rtail); ST.railHoog = Math.max(ST.railHoog, P.railHoog); ST.lift = Math.max(ST.lift, P.lift); ST.butter = Math.max(ST.butter, P.butter);
    if (cork) ST.cork++;
    if (halve % 2 && !wiebel) ST.switchLand++;
    ST.raket = Math.max(ST.raket, P.raket); ST.sprong = Math.max(ST.sprong, totaal);
    if (flips > 0 && grabMax >= 0.25) ST.flipGrab = true;
    if (!wiebel) { spel.combo = Math.min(INST.comboMax, spel.combo + 1); R.v += 2; spel.boost = Math.min(100, spel.boost + 15); }
    ST.combo = Math.max(ST.combo, spel.combo); spel.comboKlok = 5.5;
    ST.grabsSprong = Math.max(ST.grabsSprong, grabs.length);
    geluid.trick(spel.combo);
    comboEffect(namen.length, wiebel);
  }
  ST.rots += P.rots;
  sprongLeeg();
}

// Hoe lang nog tot de landing? Vooruit rekenen over de echte berg.
function tijdTotLanden() {
  let x = R.x, y = R.y, z = R.z, vy = R.vy, t = 0;
  const vx = Math.sin(R.h) * R.v, vz = -Math.cos(R.h) * R.v, d = 0.03;
  const max = R.para ? 9 : 5;
  while (t < max) {
    if (R.para) { vy -= FYS.gLucht * (vy > 0 ? 1.5 : 0.8) * d; vy = Math.max(vy, paraDoel(x, z, vx, vz)); }
    else vy -= FYS.gLucht * (R.zweef && toets.spring && vy > 0 ? 0.6 : 1) * d;
    y += vy * d; x += vx * d; z += vz * d; t += d;
    if (y <= grond(x, z)) return t;
  }
  return t;
}

// Springen op de liftkabels. Geen richting: je hupt en landt op dezelfde kabel. Naar de kant van de andere kabel:
// je landt op die kabel (een kabelsprong). Naar de andere kant: je springt eraf, de diepte in.
function liftKies(rl, kant) {
  const keuze = !kant ? rl : rl.paar && kant === rl.paar.kant ? rl.paar : 'geen';
  if (keuze === R.liftKeuze) return;
  R.liftKeuze = keuze;
  if (keuze === rl) R.railWegKlok = 0.6;
  else { R.railWegKlok = 1.2; R.hoek = kant * (keuze === 'geen' ? 0.45 : 0.12); }
}
function liftMag(r) { return R.liftKeuze == null || R.liftKeuze === r; }

function grind(r, d, y, stuur) {
  const lift = r.soort === 'lift';
  const pf = Math.abs(R.pitch - Math.round(R.pitch / TAU) * TAU);
  if (pf > 1.05 && !lift && !R.autoPitch) return false;
  paraDicht();
  R.autoYaw = 0; R.autoPitch = 0; P.pitch = Math.round(P.pitch / TAU) * TAU; R.pitch = Math.round(R.pitch / TAU) * TAU;
  const ym = ((R.yaw % Math.PI) + Math.PI) % Math.PI, dwars = Math.abs(ym - Math.PI / 2) < 0.7;
  if (Math.round(R.yaw / Math.PI) % 2 && !dwars) R.switch = !R.switch;
  P.yaw += (dwars ? Math.PI / 2 : Math.round(R.yaw / Math.PI) * Math.PI) - R.yaw; P.yaw = Math.round(P.yaw / (Math.PI / 2)) * Math.PI / 2;
  R.yaw = dwars ? Math.PI / 2 : 0; R.railStijl = dwars || stuur ? 'bs' : '5050'; R.railBasis = R.railStijl; R.railStuur = !!stuur;
  // van de ene liftkabel naar de andere gesprongen: een kabelsprong
  if (lift && r.paar && R.vorigeKabel === r.paar) { P.kabel++; ST.kabel++; toonTrick('Kabelsprong!', 'naar de andere kabel'); }
  R.vorigeKabel = lift ? r : null; R.liftKeuze = null; R.liftSprong = 0;
  R.rail = r; R.railD = d; R.grond = false; R.y = y; R.vy = 0; R.pitch = 0; R.pitchV = 0; R.yawV = 0; R.grabNu = ''; R.hoek = 0; R.hoekV = 0;
  R.v = Math.max(R.v, 10);
  geluid.railOp();
  spoor.breek();
  return true;
}

function stap(dt, eersteStap) {
  spel.tijd += dt;
  if (R.zwaar > 0) R.zwaar -= dt;
  if (R.para && (R.grond || R.rail)) paraDicht();     // vangnet: op de sneeuw of een rail is je parachute altijd dicht
  if (sneeuwT > 0) { sneeuwT -= dt; if (sneeuwT <= 0) $('sneeuwbal').classList.remove('zie'); }
  if (springBuffer > 0) springBuffer -= dt;
  if (R.veilig > 0) R.veilig -= dt;
  if (R.takKlok > 0) R.takKlok -= dt;
  if (R.railWegKlok > 0) { R.railWegKlok -= dt; if (R.railWegKlok <= 0) R.railWeg = null; }
  const draaiK = (toets.r ? 1 : 0) - (toets.l ? 1 : 0);
  const stuur = klem(draaiK + (toets.vr ? 1 : 0) - (toets.vl ? 1 : 0), -1, 1);
  const sVoor = -R.z;
  let i;
  if (!R.stop && R.dwars) { R.dwars += (0 - R.dwars) * Math.min(1, dt * 7); if (Math.abs(R.dwars) < 0.01) R.dwars = 0; }

  if (R.grijp) {                                     // de yeti houdt je boven zijn kop, dan gooit hij je de lucht in
    const g = R.grijp, k = Math.min(1, dt * 12);
    g.t -= dt;
    dieren.yetiHand(g.y, yh);
    R.x += (yh.x - R.x) * k; R.z += (yh.z - R.z) * k; R.y += (yh.y - R.y) * k;
    R.grond = false; R.vy = 0; R.v = Math.max(4, R.v * Math.exp(-dt * 3)); R.veilig = Math.max(R.veilig, 0.6);
    R.hurk += (0.85 - R.hurk) * Math.min(1, dt * 8); R.lean *= 0.9; P.lucht = 0;
    if (g.t <= 0) yetiGooi();
  } else if (R.stop) {                               // stoppen voor een vraag: een hockeystop, dan stilstaan
    R.veilig = Math.max(R.veilig, 0.3);
    const vOud = R.v;
    R.v = Math.max(0, R.v - INST.remKracht * dt * (0.55 + 0.45 * klem(R.v / 12, 0, 1)));
    // je draait rustig naar de poort toe
    R.ref += hoekVerschil(R.stopH, R.ref) * Math.min(1, dt * 2.4);
    R.hoek += (0 - R.hoek) * Math.min(1, dt * 6); R.hoekV = 0;
    R.h = R.ref + R.hoek;
    R.x += Math.sin(R.h) * R.v * dt; R.z -= Math.cos(R.h) * R.v * dt;
    R.y = grond(R.x, R.z); R.vyG = 0; R.grond = true; R.butter = 0;
    // het board dwars en naar achteren leunen; stil = rechtop
    const remt = R.v > 0.3;
    R.dwars += (Math.PI / 2 - R.dwars) * Math.min(1, dt * 9);
    R.lean += ((remt ? -0.5 : -0.1) - R.lean) * Math.min(1, dt * 8);
    R.hurk += ((remt ? 0.62 : 0.2) - R.hurk) * Math.min(1, dt * 6);
    R.pitch += (0 - R.pitch) * Math.min(1, dt * 10); R.yaw += (0 - R.yaw) * Math.min(1, dt * 10);
    // de sneeuw spuit naar voren
    if (remt && vOud > 2.5) {
      const n = dt * (26 + vOud * 5) * (minderBeweging ? 0.35 : 1), sh = Math.sin(R.h), ch = Math.cos(R.h);
      poeder.stuif(Math.floor(n) + (Math.random() < n % 1 ? 1 : 0), R.x + sh * 0.6, R.y + 0.05, R.z - ch * 0.6,
        sh * (2.5 + vOud * 0.45), 2.2 + vOud * 0.09, -ch * (2.5 + vOud * 0.45), 2.6, 0.55, 0.9);
    }
  } else if (R.val > 0) {                            // aan het vallen: doorglijden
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
      // liftkabel: spring je naar de kant van de andere kabel, dan land je daarop. Naar de andere kant: eraf.
      const kant = lift ? (stuur ? Math.sign(stuur) : R.tikKant) : 0;
      R.tikKant = 0;
      opstijgen(lift ? FYS.springLift : FYS.spring);
      if (lift) { liftKies(rl, kant); R.liftSprong = 0.35; R.liftVan = rl; }
      geluid.sprong();
    } else if (R.railD >= rl.len - 0.01) {
      const hold2 = R.yaw; R.yaw = Math.round(R.yaw / Math.PI) * Math.PI; P.yaw += R.yaw - hold2;
      R.railWeg = rl; R.railWegKlok = 0.6;
      opstijgen(1.5);
    }
  } else if (R.grond && (pipeNu = dingen.pipeBij(R.x, R.z, pm, R.pipe)) && pm.Rf > 0.35) {
    pipeStap(dt, stuur, pipeNu);                     // in de halfpipe
  } else if (R.grond) {
    R.pipe = null; R.pipeLosU = 0;
    // carven: sturen draait je rijrichting. Hoe scherper de bocht, hoe meer je board op de kant staat.
    // Het rijniveau bepaalt hoe snel het sturen op gang komt en hoe scherp de bocht wordt.
    if (VR.fase === 'poort' && VR.hulp) poortHulp(dt, stuur);
    else {
      const doel = stuur * RN.stuur, terug = stuur ? 0 : -R.hoek * 1.6;
      R.hoekV += ((stuur ? doel : terug) - R.hoekV) * Math.min(1, dt * (stuur ? RN.stuurOp : 4));
      R.hoek = klem(R.hoek + R.hoekV * dt, -RN.maxHoek, RN.maxHoek);
      if (Math.abs(R.hoek) >= RN.maxHoek && R.hoekV * R.hoek > 0) R.hoekV *= 0.5;
    }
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
    // springen opladen: zolang je Spring vasthoudt, zak je dieper door je knieën.
    // Hield je Spring nog vast bij de landing, dan eerst loslaten. Een tik vlak voor de landing telt als een klein sprongetje.
    R.grondTijd += dt;
    if (!toets.spring) R.laadBlok = false;
    if (toets.spring && !R.laadBlok) { if (R.laad < 0) R.laad = 0; R.laad = Math.min(INST.laadMax, R.laad + dt); }
    else if (springBuffer > 0 && R.laad < 0 && !R.laadBlok) R.laad = 0;
    const hurkDoel = R.laad >= 0 ? 0.6 + 0.4 * (R.laad / INST.laadMax) : Math.min(0.75, Math.abs(R.lean) * 0.9 + 0.12);
    R.hurk += (hurkDoel - R.hurk) * Math.min(1, dt * 10);
    // bewegen en de grond volgen; valt de grond weg, dan vlieg je
    const nx = R.x + sh * R.v * dt, nz = R.z - ch * R.v * dt;
    const g1 = grond(nx, nz);
    const yb = R.y + (R.vyG - FYS.gPlak * dt) * dt;
    const lip = dingen.banen.length ? baanLip(R.z, nx, nz) : null;   // de lip van een schans op de Kerstman-baan
    R.x = nx; R.z = nz;
    if (g1 < yb - FYS.los || lip) {
      // van een schans of bult af: was je aan het opladen, dan zet je meteen af met wat je hebt
      R.y = Math.max(yb, g1); P.wasSwitch = R.switch;
      const pop = R.laad >= 0 ? sprongKracht() : 0;
      if (pop) { R.zweef = toets.spring; geluid.sprong(); }
      if (lip) {
        // de schansen van de Kerstman-baan: je landt altijd op de landing (met een opgeladen sprong vlieg je verder)
        const x0 = R.x, z0 = R.z, sh2 = Math.sin(R.h), ch2 = Math.cos(R.h);
        const ls = lipSprong(lip, R.v, R.y, (D) => grond(x0 + sh2 * D, z0 - ch2 * D));
        opstijgen(0); R.vy = ls.vy + pop * 0.7 * SPRONG;
      } else opstijgen(R.vyG - FYS.gPlak * dt + pop * 0.7);
    } else {
      R.vyG = klem((g1 - R.y) / dt, -40, 14);
      R.y = g1;
      springBuffer = 0;
      if (R.laad >= 0 && !toets.spring && R.grondTijd >= INST.springPauze) {   // losgelaten: springen
        P.wasSwitch = R.switch;
        const k = R.laad / INST.laadMax;
        opstijgen(Math.max(R.vyG, 0) * 0.9 + sprongKracht());
        stuif(6 + Math.round(8 * k), 1.4 + k, 0, 0.4, 0.7, 0.9);
        geluid.sprong();
        if (k < 0.5) tip('laad', aanraak ? 'Veeg omhoog en houd je vinger even vast: dan spring je hoger.' : 'Houd de spatiebalk langer vast: dan spring je hoger.');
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
    if (R.zweef && !toets.spring) R.zweef = false;
    if (R.para) {
      // de parachute: je zakt langzaam naar de sneeuw onder je (ook boven een steile helling) en verliest wat vaart
      R.para += dt;
      R.vy -= FYS.gLucht * (R.vy > 0 ? 1.5 : 0.8) * dt;
      const doel = paraDoel(R.x, R.z, Math.sin(R.h) * R.v, -Math.cos(R.h) * R.v);
      if (R.vy < doel) R.vy += (doel - R.vy) * Math.min(1, dt * 30);
      if (R.v > INST.paraMinV) R.v = Math.max(INST.paraMinV, R.v - R.v * INST.paraRem * dt);
    } else R.vy -= FYS.gLucht * (R.zweef && R.vy > 0 ? 0.6 : 1) * dt;
    R.y += R.vy * dt;
    if (R.y > P.hoogste) P.hoogste = R.y;
    // een kabelsprong of een hup op de liftkabel: je blijft in de richting van de kabel, sturen draait je niet weg
    if (R.liftKeuze && R.liftKeuze !== 'geen') R.hoek += (0 - R.hoek) * Math.min(1, dt * 5);
    else if (R.pipeLucht) { /* halfpipe: je vliegt recht omhoog en komt op dezelfde wand terug */ }
    else if (stuur) R.hoek = klem(R.hoek + stuur * RN.lucht * dt, -RN.maxHoek, RN.maxHoek);
    else R.hoek += (0 - R.hoek) * Math.min(1, dt * 0.6);
    R.h = R.ref + R.hoek;
    R.v -= 0.0012 * R.v * R.v * dt;
    R.x += Math.sin(R.h) * R.v * dt; R.z -= Math.cos(R.h) * R.v * dt;
    R.lean += (0 - R.lean) * Math.min(1, dt * 6); R.hurk += ((R.grabNu ? 0.72 : 0.25) - R.hurk) * Math.min(1, dt * 7);   // bij een grab: knieën op
    // veeg-tricks draaien vanzelf af, net op tijd voor de landing
    if (eersteStap) R.tLand = tijdTotLanden();
    const tLand = R.tLand;
    const flipNu = toets.flip && !R.para;            // met de parachute open: geen flips (wel draaien en grabs)
    const corkNu = (flipNu || R.autoPitch) && (draaiK !== 0 || R.autoYaw);
    if (R.autoYaw) { const ry = Math.min(24, Math.max(10.5, Math.abs(R.autoYaw) / Math.max(0.15, tLand - 0.08))), dyA = Math.sign(R.autoYaw) * Math.min(Math.abs(R.autoYaw), ry * dt); R.yaw += dyA; P.yaw += dyA; R.autoYaw -= dyA; if (Math.abs(R.autoYaw) < 1e-4) R.autoYaw = 0; R.yawV = 0; }
    else R.yawV += (draaiK * 10.5 - R.yawV) * Math.min(1, dt * 12);
    if (R.autoPitch) { const rpch = Math.min(22, Math.max(8.6, R.autoPitch / Math.max(0.15, tLand - 0.08))), dpA = Math.min(R.autoPitch, rpch * dt); R.pitch += dpA; P.pitch += dpA; R.autoPitch -= dpA; if (R.autoPitch < 1e-4) R.autoPitch = 0; R.pitchV = 0; }
    else R.pitchV += ((flipNu ? (corkNu ? 5.25 : 8.6) : 0) - R.pitchV) * Math.min(1, dt * 12);
    if (corkNu) P.cork += dt;
    R.yaw += R.yawV * dt; P.yaw += R.yawV * dt; R.pitch += R.pitchV * dt; P.pitch += R.pitchV * dt;
    tLandMin(dt);
    if (R.autoGrab > 0) R.autoGrab -= dt;
    if (!draaiK && !R.autoYaw) { const dy = Math.round(R.yaw / Math.PI) * Math.PI - R.yaw; R.yaw += klem(dy, -5 * dt, 5 * dt); P.yaw += klem(dy, -5 * dt, 5 * dt); }
    if (!flipNu && !R.autoPitch) { const dp = Math.round(R.pitch / TAU) * TAU - R.pitch; if (Math.abs(dp) < 1.3 || R.para) { R.pitch += klem(dp, -5 * dt, 5 * dt); P.pitch += klem(dp, -5 * dt, 5 * dt); } }
    R.grabNu = '';
    if (P.lucht > 0.1) {
      // welke grab: Z en X samen is de Raket; een veeg omlaag; anders de grab van de toets die je vasthoudt
      let g = '';
      if ((toets.indy && toets.method) || (R.autoGrab > 0 && R.autoGrabSoort === 'raket')) g = 'raket';
      else if (R.autoGrab > 0 && R.autoGrabSoort) g = R.autoGrabSoort;
      else for (const f of ['indy', 'method', 'nose']) { if (toets[f]) { if (P.fam[f] < 0) P.fam[f] = 0; g = GRAB_FAMILIE[f][P.fam[f]]; break; } }
      if (g) {
        if (!P.grabs[g]) { P.grabs[g] = 0; P.grabVolg.push(g); }
        P.grabs[g] += dt; R.grabNu = g; P.tweak = Math.max(P.tweak, P.grabs[g]);
        if (g === 'raket') P.raket += dt; else if (g === 'indy') P.indy += dt; else if (g === 'method') P.method += dt;
      }
    }
    if (R.liftSprong > 0) { R.liftSprong -= dt; if (stuur && R.liftVan) liftKies(R.liftVan, Math.sign(stuur)); }
    if (P.lucht > 0.35) tip('lucht', aanraak ? 'Veeg in de lucht! Kijk naar de pijlen voor de tricks.' : 'In de lucht: Links of Rechts is draaien. Laat op tijd los!');
    if (P.cork > 0.15) tip('cork', 'Cork: flip en draai tegelijk!');
    // hulp bij rails en de liftkabel: zweef je er vlak naast, dan trekt hij je zachtjes naar zich toe
    for (const r of dingen.rails) {
      if (r === R.railWeg) continue;
      const lift = r.soort === 'lift';
      if (lift && !liftMag(r)) continue;
      if (!lift && R.vy >= 3) continue;
      const sNu = -R.z;
      if (sNu < r.s - 4 || sNu > r.sEind) continue;
      railDichtst(r, R.x, R.z, rd);
      const doel = lift && R.liftKeuze === r;      // de gekozen kabel bij een kabelsprong trekt harder en van verder
      if (rd.buiten || rd.d > r.len - 1.5 || rd.lat > (doel ? 7 : lift ? 4.5 : 2.4) || rd.lat < 0.02) continue;
      if (R.y < rd.y - (lift ? 4.5 : r.soort === 'hoog' ? 1.3 : 0.35) || R.y > rd.y + (doel ? 20 : lift ? 6 : 5)) continue;
      const trek = Math.min(rd.lat, (doel ? 10 : lift ? 7 : 4.5) * dt) / rd.lat;
      R.x += (rd.px - R.x) * trek; R.z += (rd.pz - R.z) * trek;
      break;
    }
    // op een rail, box of de liftkabel landen?
    for (const r of dingen.rails) {
      if (r === R.railWeg) continue;
      if (r.soort === 'lift' && !liftMag(r)) continue;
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
        let impact = Math.max(0, -(R.vy + daal * R.v));
        if (R.para) { paraLand(); impact = Math.min(impact, 3); }   // met de parachute land je altijd goed
        R.y = g; R.landVy = R.vy;           // in de halfpipe rijd je met deze vaart de wand weer af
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
  // de pestmunt (klassenrit): pak hem en je pest wie net boven je staat
  if (pestMunten.lijst.length && pestMunten.pak(R.x, R.y + 0.9, R.z, 2.7)) pestPak();
  if (LET.munten) letterStap();
  // rotsen
  for (const o of dingen.rotsen) {
    if (Math.abs(o.z - R.z) > o.r + 2) continue;
    const d = Math.hypot(o.x - R.x, o.z - R.z);
    if (d > o.r * 0.95 + 0.3) continue;
    if (R.y < o.y + o.r * 0.95 && !R.rail) { if (R.veilig <= 0 && R.val <= 0) vallen('Rots geraakt!'); }
    else if (!R.grond && !R.rail && !o.klaar) { o.klaar = true; P.rots++; }
  }
  if (R.hekKlok > 0) R.hekKlok -= dt;
  hekStap();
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
      o.gevonden = true; ST.geheim++; spel.score += INST.geheimPunten;
      toonTrick('Verborgen huisje!', '+' + fmt(INST.geheimPunten)); piep(660, 0.25, 'sine', 0.07, 1320);
    }
    if (o.ananas && !o.gevonden && d < 34) {
      o.gevonden = true; ST.ananas++; spel.score += INST.ananasPunten;
      toonTrick('Ananashuisje gevonden!', '+' + fmt(INST.ananasPunten)); piep(784, 0.18, 'sine', 0.07, 1175); piep(1175, 0.22, 'triangle', 0.04, 1568);
    }
    if (!o.geheim && !o.klaar && -R.z > o.s) {
      o.klaar = true;
      if (!metVragen() && !LAW.aan && !SG.aan && !KR.aan) { tijdErbij(INST.tijdHutZonderVragen); toonTrick('Berghut', '+' + INST.tijdHutZonderVragen + ' seconden'); }
    }
    if (d < o.r && R.y - o.y < 4.5 && R.val <= 0 && R.veilig <= 0) vallen(o.ananas ? 'Tegen het ananashuisje!' : 'Tegen de hut!');
  }
  // een halfpipe in zicht: een tip
  if (!spel.tips.pipeZie) {
    for (const f of dingen.pipes) if (f.s > -R.z && f.s - -R.z < 70) tip('pipeZie', 'Een halfpipe! Rijd erin en stuur links en rechts.');
  }
  // eerste schans in zicht: een tip
  if (!spel.tips.schans) {
    for (const lijst of dingen.vormen.values()) for (const f of lijst) {
      if (f.soort === 'schans' && f.s > -R.z && f.s - -R.z < 45) tip('schans', aanraak ? 'Daar is een schans. Stuur erheen en veeg omhoog!' : 'Daar is een schans. Stuur erheen en druk op Spring!');
    }
  }
  // boost (na een goed antwoord even vanzelf)
  if (spel.extraBoost > 0) spel.extraBoost -= dt;
  // in de race tegen de Kerstman geen boost: daar tellen alleen je vragen (voorsprong) en je techniek
  const krRace = KR.aan && KR.fase === 'race';
  if (krRace && toets.boost) tip('krBoost', 'Geen boost in de race tegen de Kerstman. Stuur strak en land goed!');
  R.boostAan = ((toets.boost && spel.boost > 0) || spel.extraBoost > 0) && R.val <= 0 && !R.rail && !krRace;
  if (R.boostAan && spel.extraBoost <= 0) spel.boost = Math.max(0, spel.boost - INST.boostVerbruik * dt);
  else if (!R.boostAan) spel.boost = Math.min(100, spel.boost + INST.boostLaden * dt);
  // de tijd loopt (niet bij de lawine: daar loopt de lawine)
  ST.meter = Math.max(ST.meter, -R.z);
  geluid.mz.intens = klem((R.v - 12) / 16, 0, 1);
  // (stilstaan om een vraag te lezen kost geen tijd)
  if (!LAW.aan && !R.stop && !(KR.aan && KR.fase === 'race')) {
    spel.klok -= dt;
    if (spel.klok < 5.5 && spel.klok > 0 && Math.ceil(spel.klok) !== spel.tik) { spel.tik = Math.ceil(spel.klok); piep(880, 0.05, 'square', 0.03); }
    if (spel.klok <= 0 && ((R.grond && R.val <= 0) || spel.klok < -3)) { spel.klok = 0; einde('De tijd is op'); return; }
  }
  if (schud > 0) schud -= dt;
  if (sVoor < -R.z && eersteStap) controleerOpdrachten();
}

// tijdens een sprong: een trick die te laat komt, kan niet meer
function tLandMin(dt) { R.tLand = Math.max(0, R.tLand - dt); }

// ---------------------------------------------------------------- de halfpipe (dingen.js: pipeHoogte)
// Je plek dwars in de pipe is q: meters langs de sneeuw vanaf het midden. |q| <= B is de bodem, daarboven de wand:
// φ = (|q| − B) / Rf, met Rf de straal van de wand hier. Bij φ = 90° ben je bij de rand. Rijd je daar nog omhoog,
// dan vlieg je recht omhoog en kom je op dezelfde wand terug. Sturen geeft vaart opzij: links, rechts, links ...
const PI2 = Math.PI / 2;
const pm = {};
let pipeNu = null;
function pipeStap(dt, stuur, f) {
  const Rf = pm.Rf;
  if (R.pipe !== f) {
    // erin: je vaart verdelen over langs de pipe en dwars
    const vx = Math.sin(R.h) * R.v, vz = -Math.cos(R.h) * R.v, lat = vx * f.bx + vz * f.bz;
    R.pipe = f; R.pVs = klem(vx * f.ax + vz * f.az, 6, 30); R.butter = 0;
    const aw = Math.abs(pm.w), phi0 = aw > f.B ? Math.asin(Math.min(1, (aw - f.B) / Rf)) : 0;
    R.pQ = aw > f.B ? Math.sign(pm.w) * (f.B + Rf * phi0) : pm.w;
    if (R.pipeLosU > 0 && phi0 > 0) {
      // terug uit de lucht op de wand: je rijdt de wand af met de vaart die je bij de rand had (min een beetje)
      const hier = Rf * (1 - Math.cos(phi0)), u = INST.pipeHoud * R.pipeLosU;
      R.pU = -Math.sign(R.pQ) * Math.sqrt(u * u + 2 * INST.pipeZwaar * Math.max(0, Rf - hier));
    } else R.pU = lat * Math.cos(phi0) + R.landVy * Math.sign(R.pQ) * Math.sin(phi0);
    R.pipeLosU = 0;
    tip('pipe', aanraak ? 'De halfpipe! Houd je vinger links, dan rechts, dan links: zo rijd je tegen de wanden op.' : 'De halfpipe! Stuur links, dan rechts, dan links: zo rijd je tegen de wanden op.');
  }
  R.landVy = 0;
  const kant = Math.sign(R.pQ) || 1, aq = Math.abs(R.pQ);
  const phi = aq > f.B ? Math.min(PI2, (aq - f.B) / Rf) : 0;
  // langs de pipe: rustig bergaf (met boost iets harder)
  R.pVs += (16 * RN.v + (R.boostAan ? 5 : 0) - R.pVs) * Math.min(1, dt * 0.9);
  // dwars: sturen geeft vaart; op de wand trekt de zwaartekracht je terug naar de bodem
  if (phi < 0.9) R.pU += stuur * INST.pipeStuur * dt;
  if (phi > 0) R.pU -= kant * INST.pipeZwaar * Math.sin(phi) * dt;
  R.pU = klem(R.pU, -INST.pipeMax, INST.pipeMax);
  // springen opladen: loslaten op de bodem is een gewone sprong, vasthouden tot de rand: je vliegt hoger
  R.grondTijd += dt;
  if (!toets.spring) R.laadBlok = false;
  if (toets.spring && !R.laadBlok) { if (R.laad < 0) R.laad = 0; R.laad = Math.min(INST.laadMax, R.laad + dt); }
  else if (springBuffer > 0 && R.laad < 0 && !R.laadBlok) R.laad = 0;
  springBuffer = 0;
  R.pQ += R.pU * dt;
  const lipQ = f.B + Rf * PI2;
  if (Math.abs(R.pQ) >= lipQ) {
    if (R.pU * kant > 0 && Rf > 1.6) { R.pQ = kant * lipQ; pipeZet(f, Rf, dt); pipeLos(f, kant); return; }
    R.pQ = kant * lipQ; if (R.pU * kant > 0) R.pU = 0;
  }
  pipeZet(f, Rf, dt);
  if (R.laad >= 0 && !toets.spring && R.grondTijd >= INST.springPauze && phi < 0.5) {   // een sprong op de bodem
    P.wasSwitch = R.switch; R.pipe = null;
    const k = R.laad / INST.laadMax;
    opstijgen(Math.max(R.vyG, 0) * 0.9 + sprongKracht());
    stuif(6 + Math.round(8 * k), 1.4 + k, 0, 0.4, 0.7, 0.9); geluid.sprong();
    return;
  }
  if (pm.u >= f.L - 3) R.pipe = null;              // het eind: gewoon verder rijden
  // houding: op de wand iets door je knieën, leunen in de richting van je sturen
  R.lean += (klem(stuur * 0.45, -0.7, 0.7) - R.lean) * Math.min(1, dt * 8);
  const hurkDoel = R.laad >= 0 ? 0.6 + 0.4 * (R.laad / INST.laadMax) : 0.3 + 0.3 * Math.sin(phi);
  R.hurk += (hurkDoel - R.hurk) * Math.min(1, dt * 10);
  R.inPoeder += (0 - R.inPoeder) * Math.min(1, dt * 3);
  R.pitch += (0 - R.pitch) * Math.min(1, dt * 12);
  if (spel.combo > 1) { spel.comboKlok -= dt; if (spel.comboKlok <= 0) spel.combo = 1; }
}
// Zet de rijder op zijn plek in de pipe (langs: een stukje verder; dwars: q).
function pipeZet(f, Rf, dt) {
  const u = pm.u + R.pVs * dt;
  const aq = Math.abs(R.pQ), phi = aq > f.B ? Math.min(PI2, (aq - f.B) / Math.max(Rf, 0.01)) : 0;
  const w = aq <= f.B ? R.pQ : Math.sign(R.pQ) * (f.B + Rf * Math.sin(phi));
  R.x = f.x + f.ax * u + f.bx * w; R.z = f.z + f.az * u + f.bz * w;
  const y = grond(R.x, R.z);
  R.vyG = klem((y - R.y) / dt, -40, 40); R.y = y;
  const lat = R.pU * Math.cos(phi);
  R.ref = f.hoek; R.h = f.hoek + Math.atan2(lat, R.pVs); R.hoek = R.h - R.ref; R.hoekV = 0;
  R.v = Math.hypot(R.pVs, lat);
}
// Over de rand: recht omhoog, met een klein beetje naar binnen.
function pipeLos(f, kant) {
  const pop = R.laad >= 0 ? sprongKracht() * 0.5 : INST.pipePop;
  const vy = Math.min(INST.pipeVyMax, Math.abs(R.pU) + pop), lat = -kant * INST.pipeBinnen;
  R.pipeLosU = Math.abs(R.pU);
  R.pipe = null; R.pipeLucht = f; P.wasSwitch = R.switch;
  R.v = Math.hypot(R.pVs, lat); R.ref = f.hoek; R.h = f.hoek + Math.atan2(lat, R.pVs); R.hoek = R.h - R.ref; R.hoekV = 0;
  opstijgen(vy / SPRONG, false);
  P.pipe = kant; P.pipeLip = R.y;
  stuif(12, 2.4, 0, 0, 0.6, 0.9); geluid.sprong();
  tip('pipeLucht', aanraak ? 'Hoog! Veeg nu voor een trick.' : 'Hoog! Doe nu een trick.');
}

// ---------------------------------------------------------------- dieren (dieren.js)
const yh = {};
function dierGebeurd(e) {
  if (e.soort === 'pinguin-aan') {
    tip('pinguin', aanraak ? 'Boze pinguïns! Veeg omhoog om over ze heen te springen.' : 'Boze pinguïns! Spring over ze heen of rijd eromheen.');
    piep(1250, 0.07, 'square', 0.03, 760); setTimeout(() => piep(1180, 0.07, 'square', 0.03, 700), 110);
  } else if (e.soort === 'pinguin-raak') {
    vallen('Een boze pinguïn viel je aan!');
  } else if (e.soort === 'pinguin-langs') {
    ST.pinguin++; spel.score += INST.pinguinPunten;
    toonTrick('Langs de pinguïns!', '+' + fmt(INST.pinguinPunten)); piep(660, 0.18, 'sine', 0.06, 990);
  } else if (e.soort === 'yeti-ren') {
    tip('yeti', 'Pas op, de yeti! Hij pakt je en gooit je de lucht in.');
    piep(110, 0.45, 'sawtooth', 0.06, 70);
  } else if (e.soort === 'yeti-pak') {
    R.grijp = { y: e.y, t: INST.yetiHoud };
    paraDicht();
    R.rail = null; R.pipe = null; R.pipeLucht = null; R.butter = 0; R.laad = -1; R.autoYaw = 0; R.autoPitch = 0; R.autoGrab = 0;
    R.yaw = 0; R.pitch = 0; sprongLeeg();
    toonTrick('De yeti pakt je!', '', true);
    piep(95, 0.6, 'sawtooth', 0.07, 60); schud = minderBeweging ? 0 : 0.3;
  } else if (e.soort === 'rendier-sprong') {
    ST.rendier++; spel.score += INST.rendierPunten;
    toonTrick('Rendiersprong!', '+' + fmt(INST.rendierPunten)); piep(880, 0.12, 'sine', 0.05, 1320);
  }
}
function yetiGooi() {
  const g = R.grijp; R.grijp = null;
  dieren.yetiGooi(g.y);
  const h = valHoek(R.x, R.z);
  R.ref = h; R.h = h; R.hoek = 0; R.hoekV = 0; R.v = Math.max(R.v, 20);
  P.wasSwitch = R.switch;
  opstijgen(INST.yetiGooi / SPRONG, false);
  ST.yeti++; spel.score += INST.yetiPunten;
  toonTrick('De yeti gooit je de lucht in!', '+' + fmt(INST.yetiPunten) + ' · doe snel een trick');
  stuif(18, 3, 0, 0, 0.7, 1); geluid.sprong();
}

function controleerOpdrachten() {
  const lijst = opdrachtenNu();
  for (const o of lijst) {
    if (!data.opdr[o.id] && o.ok(ST)) {
      data.opdr[o.id] = 1; spel.nieuwKlaar.push(o.id); spel.score += INST.opdrachtPunten; bewaar();
      tip('', 'Opdracht gehaald: ' + o.t + ' (+' + fmt(INST.opdrachtPunten) + ')'); piep(660, 0.2, 'sine', 0.07, 990);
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
  d.rotation.set(R.pitch, R.yaw + R.dwars + (R.switch ? Math.PI : 0), (R.grond ? -R.lean * 0.62 : 0) * sw, 'YXZ');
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
  if (R.para) { h.armen = 1.9; h.hurk = Math.max(h.hurk, 0.35); }      // aan de lijnen van je parachute
  rijder.pose(dt);
}

let camH = 0, camKlaar = false, fovNu = 62, menuT = 0;
const camPos = new Vector3(), camKijk = new Vector3(), _t = new Vector3();

function cameraSpel(dt) {
  const cam = om.camera;
  const v01 = klem((R.v - 8) / 24, 0, 1);
  const pf = R.pipe || R.pipeLucht;            // in de halfpipe kijk je de pipe in, niet tegen de wand
  const doelH = pf ? pf.hoek + hoekVerschil(R.h, pf.hoek) * 0.2 : R.h;
  camH += hoekVerschil(doelH, camH) * Math.min(1, dt * (R.grond ? 3.2 : 1.6));
  const vast = R.grijp ? 1 : 0;                 // de yeti houdt je vast: de camera gaat wat verder weg, dan zie je hem helemaal
  const achter = 5.2 + v01 * 1.0 + (R.boostAan ? 0.5 : 0) + vast * 4;
  const boven = 1.75 + v01 * 0.3 + vast * 0.6;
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
  camKijk.set(R.x + Math.sin(camH) * vooruit, R.y + 0.55 - (lucht ? 0.8 : 0) - vast * 1.6, R.z - Math.cos(camH) * vooruit);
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
let spoorKlok = 0;
function sneeuwBeeld(dt) {
  if (staat !== 'spel') return;
  if (effecten) {
    effecten.stap(dt);
    // een spoor van sterretjes achter je aan, zolang je combo ×3 of meer is en je in de lucht bent
    if (!R.grond && !R.rail && spel.combo >= 3 && (spoorKlok -= dt) <= 0) { spoorKlok = 0.035; effecten.spoor(R.x, R.y, R.z, spel.combo); }
  }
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
  parachute.stap(dt, R.x, R.y, R.z, R.h, minderBeweging);
  if (staat === 'winkel') cameraWinkel(dt);
  else if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') cameraSpel(staat === 'spel' ? dt : 0);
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
    dieren.genereer(-R.z + 600);
    if ((frameNr & 31) === 0) { dingen.ruimOp(-R.z - 120); dieren.ruimOp(-R.z - 120); }
  }
  if (staat !== 'vraag' && staat !== 'pauze') {
    // de dieren: in de Super G en bij een vraag van de lawine doen ze niets (dan moet je lezen)
    const ev = dieren.bijwerken(dt, R, staat === 'spel' && !SG.aan && !R.stop && !LAW.vraag && !R.grijp, minderBeweging);
    if (staat === 'spel') for (const e of ev) dierGebeurd(e);
    dingen.bijwerken(dt, om.camera.position.x, om.camera.position.z);
    pestMunten.stap(dt, -R.z, minderBeweging);
    if (LET.munten) LET.munten.stap(dt, -R.z, minderBeweging);
    poeder.stap(dt);
    poorten.bijwerken(dt, minderBeweging);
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
  if (tipLater && staat === 'spel' && $('poortKaart').hidden) { const [k, t] = tipLater; tipLater = null; tip(k, t); }
  zet('hScore', fmt(spel.score)); zet('hMunt', String(ST.munten)); zet('hAfstand', String(Math.round(Math.max(0, -R.z - 10))));
  zet('hSnel', String(Math.round(R.v * 3.6 / 5) * 5));
  if (hudOud.law !== LAW.aan) { hudOud.law = LAW.aan; $('hTijdDoos').hidden = LAW.aan; $('hLawineDoos').hidden = !LAW.aan; }
  if (LAW.aan) {
    // hoe lang je nog moet ontsnappen; de kleur en de balk: hoe dichtbij hij is (de meters staan in de spiegel)
    const rest = Math.max(0, Math.ceil(LAW.rest)), a = Math.max(0, Math.round(LAW.afstand));
    zet('hLawine', Math.floor(rest / 60) + ':' + ('0' + rest % 60).slice(-2));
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
  // de race tegen de Kerstman: hoe ver hij voor of achter je is (de rijtijd staat dan stil)
  const kr = KR.aan && KR.fase === 'race';
  if (hudOud.kr !== kr) { hudOud.kr = kr; $('hKerstDoos').hidden = !kr; $('hTijdDoos').hidden = kr || LAW.aan; $('hud').classList.toggle('met-kerst', kr); }
  if (kr) {
    const d = Math.round(KR.ru - kerstman.u), wacht = kerstman.wacht > 0;
    zet('hKerst', wacht ? 'start over ' + Math.ceil(kerstman.wacht) + ' s' : d >= 0 ? d + ' m achter je' : -d + ' m voor je');
    const voor = wacht || d >= 0;
    if (hudOud.krv !== voor) { hudOud.krv = voor; $('hKerstDoos').classList.toggle('achter', !voor); }
  }
  // de Super G: welke vraag van hoeveel
  if (hudOud.sg !== SG.aan) { hudOud.sg = SG.aan; $('hReeksDoos').hidden = !SG.aan; $('hud').classList.toggle('met-reeks', SG.aan); }
  if (SG.aan) { zet('hReeksN', String(Math.min(SG.n + 1, SG.totaal))); zet('hReeksT', String(SG.totaal)); }
  const bo = Math.round(spel.boost);
  if (hudOud.bo !== bo) { hudOud.bo = bo; $('hBoost').style.transform = 'scaleX(' + (bo / 100) + ')'; $('kBoost').classList.toggle('leeg', bo < 3); }
  if (hudOud.c !== spel.combo) {
    const omhoog = spel.combo > (hudOud.c || 1), el = $('hCombo');
    hudOud.c = spel.combo; el.hidden = spel.combo < 2; $('hComboN').textContent = spel.combo; el.dataset.n = spel.combo;
    if (omhoog && !minderBeweging) { el.classList.remove('pof'); void el.offsetWidth; el.classList.add('pof'); }
  }
  // extra's uit de winkel en pesten in de klassenrit
  const pz = extra.para > 0 || R.para > 0;
  if (hudOud.pz !== pz) { hudOud.pz = pz; $('kPara').hidden = !pz; $('hud').classList.toggle('met-para', pz); }
  if (pz) {
    zet('hParaN', String(extra.para));
    const kan = !R.para && extra.para > 0 && paraKan();
    if (hudOud.pk !== kan) { hudOud.pk = kan; $('kPara').classList.toggle('klaar', kan); $('kPara').setAttribute('aria-label', 'Parachute openen, E. Je hebt er ' + extra.para + '.'); }
  }
  if (hudOud.ln !== extra.lucht) { hudOud.ln = extra.lucht; $('hLuchtN').hidden = !extra.lucht; $('hLuchtN').textContent = extra.lucht ? '+' + extra.lucht : ''; }
  if (hudOud.ve !== R.veren) { hudOud.ve = R.veren; $('hVeren').hidden = !R.veren; }
  const zw = R.zwaar > 0 ? Math.ceil(R.zwaar) : 0;
  if (hudOud.zw !== zw) { hudOud.zw = zw; $('hZwaar').hidden = !zw; if (zw) $('hZwaarT').textContent = zw; }
  const sc = klas.bezig() && klas.schild;
  if (hudOud.sc !== sc) { hudOud.sc = sc; $('hSchild').hidden = !sc; }
  if (spel.sneeuwLater && staat === 'spel') { spel.sneeuwLater = false; sneeuwbal(); }
  // de laadmeter: zichtbaar zolang je Spring vasthoudt op de sneeuw
  const lk = R.grond && R.laad > 0.06 ? Math.round(klem(R.laad / INST.laadMax, 0, 1) * 20) : -1;
  if (hudOud.lk !== lk) {
    hudOud.lk = lk;
    $('laadMeter').classList.toggle('zie', lk >= 0);
    if (lk >= 0) { $('springBalk').style.transform = 'scaleX(' + (lk / 20) + ')'; $('laadMeter').classList.toggle('vol', lk >= 20); }
  }
}
let trickKlok = 0, tipKlok = 0, tipLater = null;
function toonTrick(naam, onder, fout) {
  const el = $('trick'); el.textContent = naam;
  if (onder) { const sm = document.createElement('small'); sm.textContent = onder; el.appendChild(sm); }
  el.classList.toggle('fout', !!fout); el.classList.add('zie');
  clearTimeout(trickKlok); trickKlok = setTimeout(() => el.classList.remove('zie'), 1700);
}
// Effecten bij een gelande trick (Joost, 18 dec: "meerdere trucs achter elkaar ... special effects").
// Hoe hoger de combo, hoe meer en hoe feller: ×2 mint, ×3 goud met een ring van licht, ×4 alle kleuren en een gloed.
let flitsKlok = 0;
function comboEffect(nTricks, wiebel) {
  if (!effecten || wiebel) return;
  const c = spel.combo;
  effecten.vonken(R.x, R.y, R.z, 8 + nTricks * 7 + c * 6, c, 0.75 + 0.15 * c);
  if (c >= 3 || nTricks >= 3) effecten.ring(R.x, R.y, R.z, c);
  if (c >= INST.comboMax && !minderBeweging) {
    const el = $('comboFlits'); el.classList.remove('zie'); void el.offsetWidth; el.classList.add('zie');
    clearTimeout(flitsKlok); flitsKlok = setTimeout(() => el.classList.remove('zie'), 700);
  }
  if (c >= 3) tip('combo3', 'Combo ×' + c + '! Blijf tricks doen voor je combo weg is.');
}
function tip(sleutel, tekst) {
  if (sleutel) {
    if (spel.tips[sleutel]) return;
    if (!$('poortKaart').hidden) { tipLater = [sleutel, tekst]; return; }   // er staat al een kaart in beeld: deze tip komt straks
    spel.tips[sleutel] = 1;
  }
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

// ---------------------------------------------------------------- goed of fout in de Super G: stoppen, lezen, door de poort
// Per vraag: stop (een hockeystop) -> lees (stilstaan en lezen) -> poort (rijd links door Goed of rechts door Fout)
// -> uitslag -> de volgende vraag. Goed staat altijd links, Fout altijd rechts.
// VR.ronde: seconden vrij rijden tot de volgende vragenronde (5 gewone vragen, zie hieronder bij "de vragenronde").
const VR = { fase: 'rust', klok: 0, ronde: 0, q: null, poort: null, tijd: 0, dVorig: null, lVorig: 0, lees: 0, leesDuur: 5, hulp: false, kant: 0 };
function vrNieuw() {
  VR.fase = 'rust'; VR.klok = 0; VR.ronde = INST.rondeElke; VR.q = null; VR.poort = null; VR.dVorig = null;
  superGUit();
  BP.klok = INST.boogEerste; BP.soort = Math.random() < 0.5 ? 'superg' : 'lawine';
  kaartWeg();
}
// De kaart bovenin. kop: de kleine regel erboven. knoppen: bij de lawine tik je Goed of Fout aan.
// Een stelling van de docent: eventueel een kopje en dan de stelling, groot. Een meerkeuzevraag: de vraag en "Antwoord: ...".
let berichtKlok = 0;
function kaartToon(q, kop, knoppen) {
  const k = $('poortKaart');
  clearTimeout(berichtKlok);
  k.className = 'poort-kaart lees' + (knoppen ? ' met-knoppen' : '');
  const st = q.si != null;
  $('pkKop').textContent = kop + (st ? ' · goed of fout?' : ' · klopt dit antwoord?');
  const ctx = st ? q.kop : q.v.vraag;
  $('pkVraag').textContent = ctx || ''; $('pkVraag').hidden = !ctx;
  $('pkLabel').textContent = st ? '' : 'Antwoord: ';
  $('pkAntw').textContent = st ? q.tekst : q.antwoord;
  hintTerug();
  $('pkHint').hidden = !!knoppen;
  $('pkTijd').style.transform = 'scaleX(1)';
  $('pkKlaar').textContent = knoppen ? '' : aanraak ? 'Klaar met lezen? Veeg omhoog.' : 'Klaar met lezen? Druk op spatie.';
  k.hidden = false; void k.offsetWidth; k.classList.add('zie');
  $('hud').classList.add('met-vraag');
}
// na het lezen: de kaart blijft groot (je moet nog kiezen), alleen de leesbalk gaat weg
function kaartRij() {
  const k = $('poortKaart');
  k.classList.add('rij');
  $('pkKlaar').textContent = '';
  const h = $('pkHint');
  h.querySelector('.pk-zin').textContent = VR.hulp
    ? (aanraak ? 'Tik links: Goed. Tik rechts: Fout.' : 'Links: Goed. Rechts: Fout.')
    : 'Rijd links door Goed of rechts door Fout.';
}
// met hulp: de gekozen kant licht op
function kaartKant(kant) {
  const k = $('poortKaart');
  k.classList.toggle('kies-goed', kant === -1); k.classList.toggle('kies-fout', kant === 1);
}
function kaartUitslag(soort, kop, hint) {
  const k = $('poortKaart');
  k.classList.remove('goed', 'fout', 'lees', 'rij', 'kies-goed', 'kies-fout'); if (soort) k.classList.add(soort);
  $('pkKop').textContent = kop;
  const h = $('pkHint'); h.hidden = false; h.dataset.vast = ''; h.textContent = hint;
}
// een korte melding in de kaart (begin en einde van een reeks of minigame)
function kaartBericht(kop, tekst, soort) {
  const k = $('poortKaart');
  clearTimeout(berichtKlok);
  clearTimeout(tipKlok); $('tip').classList.remove('zie');      // één ding tegelijk: de kaart gaat voor
  k.className = 'poort-kaart bericht' + (soort ? ' ' + soort : '');
  $('pkKop').textContent = kop; $('pkVraag').textContent = tekst; $('pkVraag').hidden = false;
  k.hidden = false; void k.offsetWidth; k.classList.add('zie');
  berichtKlok = setTimeout(() => { if (k.classList.contains('bericht')) k.hidden = true; }, 3000);
}
function kaartWeg() {
  const k = $('poortKaart'); if (k) k.hidden = true;
  const h = $('hud'); if (h) h.classList.remove('met-vraag', 'met-keuze');
  const kz = $('keuze'); if (kz) kz.hidden = true;
}
// Onder de vraag: links een groot vak Goed, rechts Fout, net als de poorten. Daartussen wat je moet doen.
function hintTerug() {
  const h = $('pkHint');
  if (h.dataset.vast !== '1') {
    h.textContent = '';
    const g = document.createElement('b'); g.className = 'pk-goed'; g.textContent = '← Goed'; g.setAttribute('aria-hidden', 'true');
    const z = document.createElement('span'); z.className = 'pk-zin';
    const f = document.createElement('b'); f.className = 'pk-fout'; f.textContent = 'Fout →'; f.setAttribute('aria-hidden', 'true');
    h.appendChild(g); h.appendChild(z); h.appendChild(f);
    h.dataset.vast = '1';
  }
  h.querySelector('.pk-zin').textContent = 'Klopt het? Links. Klopt het niet? Rechts.';
}

// Is hier plek voor een paar poorten? Geen drop, schans, bult, rail, rots, hut, boog of andere poort in de buurt.
function poortVrij(x, z) {
  const s = -z;
  if (dingen.vrijVanDrop(s - 14, s + 14, x, 20)) return false;
  for (let a = -12; a <= 16; a += 7) for (let b = -18; b <= 18; b += 6) {
    if (dingen.schansOnder(x + b, z - a)) return false;
    if (Math.abs(dingen.extra(x + b, z - a)) > 0.08) return false;
  }
  for (const r of dingen.rails) {
    if (s < r.s - 24 || s > r.sEind + 24) continue;
    railDichtst(r, x, z, rd);
    if (rd.lat < (r.soort === 'lift' ? 24 : 20)) return false;
  }
  for (const o of dingen.rotsen) if (Math.hypot(o.x - x, o.z - z) < 22) return false;
  for (const o of dingen.hutten) if (Math.hypot(o.x - x, o.z - z) < 28) return false;
  if (dingen.boogBij(x, z, 38)) return false;
  if (dingen.baanDichtbij(s, x, 16)) return false;
  for (const p of poorten.lijst) if (Math.hypot(p.x - x, p.z - z) < 34) return false;
  return true;
}
// Volg de valrichting vanaf (x, z) en zoek een vrije plek op D tot D + 64 meter, midden op de piste.
function zoekPoort(x, z, h, D) {
  const st = 4;
  for (let af = 0; af <= D + 64; af += st) {
    if (af >= D && Math.abs(x - midden(-z)) < 36 && poortVrij(x, z)) return { x, z, h };
    // bergaf, en een beetje naar het midden van de piste
    const doel = valHoek(x, z) + klem((midden(-z) - x) / 45, -0.45, 0.45);
    h += hoekVerschil(doel, h) * (1 - Math.exp(-st / 22));
    x += Math.sin(h) * st; z -= Math.cos(h) * st;
  }
  return null;
}
// Kan de rijder hier stoppen? Op de grond en op de piste, niet op een schans, bult, rail of in het poeder.
function magStoppen() {
  if (!R.grond || R.rail || R.val > 0 || R.butter > 0 || R.v > 45 || R.pipe) return false;
  if (dingen.schansOnder(R.x, R.z) || Math.abs(dingen.extra(R.x, R.z)) > 0.05) return false;
  if (dingen.baanBij(R.x, R.z, bm2)) return false;
  return Math.abs(R.x - midden(-R.z)) < PISTE;
}
// Is het stuk tot de plek waar je stilstaat vrij van bomen, rotsen en hutten?
function remVrij(x0, z0, x1, z1) {
  for (let t = 0; t <= 1.001; t += 0.25) {
    const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
    if (bos.dichtbij(x, z, 2.6, bomenBij).length) return false;
    for (const o of dingen.rotsen) if (Math.hypot(o.x - x, o.z - z) < o.r + 2.5) return false;
    for (const o of dingen.hutten) if (Math.hypot(o.x - x, o.z - z) < o.r + 3) return false;
  }
  return true;
}
// Stop voor een vraag: de poorten komen alvast voor je te staan. Geeft false als het hier niet kan.
function vraagStop() {
  if (!magStoppen()) return false;
  const dStop = 2 + 1.25 * R.v * R.v / (2 * INST.remKracht);
  const sx = R.x + Math.sin(R.h) * dStop, sz = R.z - Math.cos(R.h) * dStop;
  if (!remVrij(R.x, R.z, sx, sz)) return false;
  const plek = zoekPoort(sx, sz, valHoek(sx, sz), INST.poortAf);
  if (!plek) return false;
  VR.q = rij.volgendeGF();
  VR.poort = poorten.maak(plek.x, plek.z, plek.h, true);
  const rx = Math.cos(plek.h), rz = Math.sin(plek.h);
  for (const k of [-1, 1]) bos.ruimRond(plek.x + rx * k * BOOG_AF, plek.z + rz * k * BOOG_AF, 7.5);
  VR.dVorig = null; VR.tijd = 0;
  R.stop = 'rem'; R.stopH = Math.atan2(plek.x - sx, -(plek.z - sz));
  R.boostAan = false; spel.extraBoost = 0; springBuffer = 0;
  const woorden = (VR.q.si != null ? VR.q.kop + ' ' + VR.q.tekst : VR.q.v.vraag + ' ' + VR.q.antwoord).trim().split(/\s+/).length;
  VR.leesDuur = klem(4 + woorden * 0.3, INST.leesMin, INST.leesMax) * RN.lees; VR.lees = 0;
  VR.fase = 'stop';
  kaartToon(VR.q, 'Super G · vraag ' + (SG.n + 1) + ' van ' + SG.totaal);
  piep(523, 0.08, 'sine', 0.05, 784);
  return true;
}
// Klaar met lezen: wegrijden naar de poorten.
function rijWeg() {
  VR.fase = 'poort'; VR.tijd = 0; VR.dVorig = null; VR.hulp = RN.hulp; VR.kant = 0;
  R.stop = null; R.ref = R.stopH; R.h = R.ref; R.hoek = 0; R.hoekV = 0; R.laad = -1; R.laadBlok = toets.spring;
  R.v = Math.max(R.v, 8);
  kaartRij(); kaartKant(0);
  stuif(10, 1.6, 0, 0.3, 0.6, 0.8);
  piep(660, 0.06, 'sine', 0.04, 990);
}
// Met hulp (Rustig en Normaal): één tik links of rechts kiest de poort; je snowboarder rijdt er vanzelf doorheen.
// Tik je de andere kant op, dan kies je toch de andere poort. Nog niets gekozen: rustig rechtdoor.
function poortHulp(dt, stuur) {
  const p = VR.poort;
  if (!p) return;
  if (stuur) {
    const k = stuur < 0 ? -1 : 1;
    if (k !== VR.kant) { VR.kant = k; kaartKant(k); piep(k < 0 ? 700 : 520, 0.06, 'sine', 0.04); }
  }
  const rx = R.x - p.x, rz = R.z - p.z, d = rx * p.fx + rz * p.fz;
  let doelH = p.h;
  if (d < -4) {
    const l = VR.kant * BOOG_AF, tx = p.x + p.rx * l + p.fx * 6, tz = p.z + p.rz * l + p.fz * 6;
    doelH = Math.atan2(tx - R.x, -(tz - R.z));
  }
  const oud = R.hoek;
  R.hoek += (klem(hoekVerschil(doelH, R.ref), -RN.maxHoek, RN.maxHoek) - R.hoek) * Math.min(1, dt * 2.6);
  R.hoekV = (R.hoek - oud) / Math.max(dt, 1e-4);
}
// Een vraag die nog loopt, gaat terug in de rij (als de rit stopt).
function poortAf() {
  if (VR.fase === 'stop' || VR.fase === 'lees' || VR.fase === 'poort') {
    if (VR.q && rij) rij.terug.push({ idx: VR.q.idx, na: rij.n });
    if (VR.poort) poorten.laatGaan(VR.poort);
  }
  R.stop = null; VR.fase = 'rust'; VR.poort = null;
  kaartWeg();
}
function poortStap(dt) {
  if (!rij) return;
  if (VR.fase === 'rust') {
    if (LAW.aan) return;
    if (SG.aan) {
      if (SG.fase !== 'vragen') return;
      VR.klok -= dt;
      if (VR.klok <= 0 && !vraagStop()) VR.klok = 0.3;   // kan het hier niet? Zo meteen opnieuw.
      return;
    }
    // vrij rijden: na elke minuut de vragenronde (zodra je weer met je board op de sneeuw staat)
    if (!metVragen() || KR.aan) return;
    VR.ronde -= dt;
    if (VR.ronde <= 0 && R.grond && !R.rail && R.val <= 0) rondeStart();
  } else if (VR.fase === 'stop') {
    if (R.v <= 0.05) { VR.fase = 'lees'; VR.lees = 0; springBuffer = 0; }
  } else if (VR.fase === 'lees') {
    VR.lees += dt;
    $('pkTijd').style.transform = 'scaleX(' + Math.max(0, 1 - VR.lees / VR.leesDuur).toFixed(3) + ')';
    if (springBuffer > 0 && VR.lees > INST.leesEerder) { springBuffer = 0; rijWeg(); }
    else if (VR.lees >= VR.leesDuur) rijWeg();
  } else if (VR.fase === 'poort') {
    VR.tijd += dt;
    const p = VR.poort, rx = R.x - p.x, rz = R.z - p.z;
    const d = rx * p.fx + rz * p.fz, l = rx * p.rx + rz * p.rz;
    if (VR.dVorig !== null && VR.dVorig < 0 && d >= 0) {
      const t = VR.dVorig / (VR.dVorig - d), lx = VR.lVorig + (l - VR.lVorig) * t;
      if (Math.abs(lx) >= MIDDEN_VRIJ && Math.abs(lx) <= POORT_BREED) poortKeuze(lx < 0);
      else poortGemist();
    } else if (VR.tijd > 25 || rx * rx + rz * rz > 260 * 260) poortGemist();
    VR.dVorig = d; VR.lVorig = l;
  } else if (VR.fase === 'uitslag') {
    VR.klok -= dt;
    if (VR.klok <= 0) { kaartWeg(); superGVolgende(); }
  }
}
// Een goed antwoord: veel punten, en meer als je er meer op rij goed hebt.
function goedPunten() {
  const extra = INST.reeksBonus * Math.min(5, Math.max(0, (rij ? rij.reeks : 1) - 1));
  spel.score += INST.puntenPerGoed + extra;
  return INST.puntenPerGoed + extra;
}
const juisteTekst = (q) => 'Juiste antwoord: ' + (q.waar ? 'Goed' : 'Fout') + '.';
function poortKeuze(links) {
  const p = VR.poort, doorGoed = links === p.goedLinks;
  const juist = rij.uitslag(VR.q, doorGoed);
  poorten.kies(p, doorGoed ? 'goed' : 'fout');
  if (juist) {
    ST.goed++; ST.reeks = Math.max(ST.reeks, rij.reeks);
    if (SG.aan) SG.goed++;
    tijdErbij(INST.tijdPerGoed); const pt = goedPunten();
    spel.extraBoost = 1.4; spel.boost = Math.min(100, spel.boost + 25);
    kaartUitslag('goed', 'Goed!', '+' + fmt(pt) + ' punten en +' + INST.tijdPerGoed + ' seconden' + (rij.reeks >= 2 ? ' · ' + rij.reeks + ' op rij' : ''));
    if (!VR.q.waar) $('poortKaart').classList.add('doorhaal');
    toonTrick('Goed!', '+' + fmt(pt) + ' · +' + INST.tijdPerGoed + ' s');
    piep(660, 0.12, 'sine', 0.07, 990); piep(990, 0.18, 'sine', 0.05, 1320);
    poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 30 : 110);
  } else {
    kaartUitslag('fout', 'Helaas', juisteTekst(VR.q) + ' Deze vraag komt later terug.');
    toonTrick('Fout', 'geen punten', true);
    piep(220, 0.22, 'triangle', 0.07, 150);
  }
  bewaar();
  VR.fase = 'uitslag'; VR.klok = 2.2;
  controleerOpdrachten();
}
function poortGemist() {
  rij.uitslag(VR.q, null);
  poorten.laatGaan(VR.poort);
  kaartUitslag('', 'Gemist', 'Kies de volgende keer links of rechts. Deze vraag komt later terug.');
  VR.fase = 'uitslag'; VR.klok = 2;
}

// ---------------------------------------------------------------- de Super G (blauwe boog rechts op de piste)
// Zes vragen achter elkaar: stoppen, lezen, dan links door Goed of rechts door Fout. Dan de finish en je rijdt gewoon verder.
const SG = { aan: false, fase: '', n: 0, goed: 0, totaal: 0, finish: null, finishKlok: 0 };
function superGStart() {
  if (!rij) return;
  poortAf();
  SG.aan = true; SG.fase = 'vragen'; SG.n = 0; SG.goed = 0; SG.totaal = INST.superGVragen; SG.finish = null; SG.finishKlok = 0;
  VR.fase = 'rust'; VR.klok = 0.8;
  kaartBericht('Super G', SG.totaal + ' keer goed of fout. Bij elke vraag stop je en lees je rustig. Dan de finish!');
  piep(523, 0.1, 'sine', 0.06, 659); piep(784, 0.18, 'sine', 0.05, 1047);
  hudOud = {};
}
function superGVolgende() {
  VR.fase = 'rust';
  if (!SG.aan) return;
  SG.n++;
  if (SG.n < SG.totaal) { VR.klok = INST.vraagPauze; return; }
  SG.fase = 'finish';
  superGFinishZet();
}
// de finish: een stuk voor je, midden op de piste
function superGFinishZet() {
  const plek = zoekPoort(R.x, R.z, R.h, INST.superGFinishAf);
  if (!plek) return;
  SG.finish = dingen.boog('finish', -plek.z, plek.x, plek.h, !minderBeweging);
  tip('sgFinish', 'Nu naar de finish!');
}
function superGStap(dt) {
  if (!SG.aan || SG.fase !== 'finish') return;
  if (!SG.finish) {
    SG.finishKlok -= dt;
    if (SG.finishKlok <= 0) { SG.finishKlok = 0.25; superGFinishZet(); }
    return;
  }
  const f = SG.finish, d = (R.x - f.x) * f.fx + (R.z - f.z) * f.fz;
  if ((f.dVorig !== null && f.dVorig < 0 && d >= 0) || d > 40) superGKlaar();
  else f.dVorig = d;
}
function superGKlaar() {
  const alles = SG.goed === SG.totaal;
  const bonus = INST.superGPunten + (alles ? INST.superGPuntenAlles : 0);
  spel.score += bonus; ST.superG++;
  tijdErbij(INST.superGTijd);
  kaartBericht('Finish!', SG.goed + ' van de ' + SG.totaal + ' goed. +' + fmt(bonus) + ' punten en +' + INST.superGTijd + ' seconden.', 'goed');
  toonTrick(alles ? 'Super G: alles goed!' : 'Finish!', '+' + fmt(bonus));
  piep(659, 0.14, 'sine', 0.07, 659); piep(784, 0.16, 'sine', 0.06, 988); piep(1047, 0.35, 'sine', 0.06, 1319);
  poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 40 : 160);
  superGUit();
  VR.ronde = Math.max(VR.ronde, 20);          // net zes vragen gehad: de vragenronde niet meteen erachteraan
  hudOud = {};
  controleerOpdrachten();
}
function superGUit() { SG.aan = false; SG.fase = ''; SG.n = 0; SG.goed = 0; SG.totaal = 0; SG.finish = null; SG.finishKlok = 0; }

// ---------------------------------------------------------------- de bogen van de minigames
// Rijd je vrij, dan komt er af en toe een grote boog een stuk voor je op de piste, om en om:
// SUPER G (blauw, rechts) en LAWINE (oranje, links). Rijd erdoor en de minigame begint. Rijd erlangs en je gaat gewoon verder.
// Nooit tijdens een minigame.
const BP = { klok: 0, soort: '' };
// Staat er nog een boog voor je (binnen m meter) waar je niet langs bent?
function boogVoor(m) { const s = -R.z; return dingen.bogen.some((b) => !b.klaar && b.soort !== 'finish' && b.s > s - 5 && b.s < s + m); }
function bogenPlan(dt) {
  if (SG.aan || LAW.aan || KR.aan || LAW.uitloop > 0 || VR.fase !== 'rust' || R.val > 0) return;
  if (boogVoor(INST.boogVoor + 200)) return;
  BP.klok -= dt;
  if (BP.klok > 0) return;
  const kanVragen = metVragen() && !!rij;
  const soort = !kanVragen ? 'lawine' : BP.soort === 'superg' ? 'lawine' : 'superg';
  if (boogZet(soort)) { BP.soort = soort; BP.klok = INST.boogElke; }
  else BP.klok = 0.4;                         // geen plek: zo meteen een stukje verder kijken
}
// Zet een boog neer, een stuk voor je: Super G rechts van het midden van de piste, Lawine links.
function boogZet(soort) {
  const kant = soort === 'lawine' ? -1 : 1, s0 = -R.z;
  for (let s = s0 + INST.boogVoor; s <= s0 + INST.boogVoor + 120; s += 8) {
    const x = midden(s) + kant * BOOG_UIT;
    if (!boogVrij(x, -s)) continue;
    dingen.boog(soort, s, x, valHoek(x, -s), !minderBeweging);
    return true;
  }
  return false;
}
// Is hier plek voor een boog? Geen drop, schans, bult, rail, lift, rots, hut, poort of andere boog in de buurt.
function boogVrij(x, z) {
  const s = -z;
  if (dingen.vrijVanDrop(s - 35, s + 45, x, 26)) return false;
  for (let a = -24; a <= 30; a += 6) for (let b = -12; b <= 12; b += 4) {
    if (dingen.schansOnder(x + b, z - a)) return false;
    if (Math.abs(dingen.extra(x + b, z - a)) > 0.08) return false;
  }
  for (const r of dingen.rails) {
    if (s < r.s - 30 || s > r.sEind + 30) continue;
    railDichtst(r, x, z, rd);
    if (rd.lat < (r.soort === 'lift' ? 20 : 18)) return false;
  }
  for (const o of dingen.rotsen) if (Math.hypot(o.x - x, o.z - z) < 20) return false;
  for (const o of dingen.hutten) if (Math.hypot(o.x - x, o.z - z) < 28) return false;
  if (dingen.boogBij(x, z, 90)) return false;
  if (dingen.baanDichtbij(s, x, 22)) return false;
  for (const p of poorten.lijst) if (Math.hypot(p.x - x, p.z - z) < 30) return false;
  return true;
}
// Rijd je door een boog? En een seintje als er een boog aankomt.
function bogenStap() {
  const s = -R.z;
  for (const b of dingen.bogen) {
    if (b.klaar || b.soort === 'finish') continue;
    if (s > b.s + 30) { b.klaar = true; continue; }           // er ver naast voorbij gereden
    if (!b.gemeld && b.s - s < 125) { b.gemeld = true; boogMeld(b); }
    const dx = R.x - b.x, dz = R.z - b.z;
    if (dx * dx + dz * dz > 90 * 90) { b.dVorig = null; continue; }
    const d = dx * b.fx + dz * b.fz, l = dx * b.rx + dz * b.rz;
    if (b.dVorig !== null && b.dVorig < 0 && d >= 0) {
      b.klaar = true;
      if (Math.abs(l) <= b.half + 0.8) boogDoor(b);
    }
    b.dVorig = d;
  }
}
function boogMeld(b) {
  if (LET.n) return;
  if (SG.aan || LAW.aan || KR.aan) return;
  const sl = 'boog-' + b.soort, eerst = !spel.tips[sl];
  spel.tips[sl] = 1;
  if (b.soort === 'kerst') tip('', eerst ? 'Race tegen de Kerstman! Rijd door de rode boog: ' + INST.kerstVragen + ' vragen, dan racen.' : 'Kerstman-race! Door de rode boog.');
  else if (b.soort === 'superg') tip('', eerst ? 'Rechts staat de Super G. Rijd door de blauwe boog: ' + INST.superGVragen + ' vragen, dan de finish.' : 'Super G! Rechts, door de blauwe boog.');
  else tip('', eerst ? 'Links staat de lawine. Rijd door de oranje boog en ontsnap ' + INST.lawineDuur + ' seconden!' : 'Lawine! Links, door de oranje boog.');
}
function boogDoor(b) {
  if (LET.n) return;                        // Missie Vellesan: alleen de V's, geen minigames
  if (b.soort === 'kerst') { krStart(b.baan); return; }
  if (SG.aan || LAW.aan || KR.aan) return;
  if (b.soort === 'superg') {
    if (!metVragen() || !rij) { tip('sgVragen', 'De Super G gaat met vragen. Deze keer zijn de vragen uit.'); return; }
    superGStart();
  } else if (b.soort === 'lawine') lawineStart();
}

// ---------------------------------------------------------------- de lawine (oranje boog links op de piste)
// Achter je breekt de sneeuw los en de lawine komt je achterna. Hou het 45 seconden vol.
// Elke 10 seconden staat alles even stil voor een vraag: goed = een volle boost en hij valt terug, fout = hij komt dichterbij.
// Haalt hij je in: seconden eraf, en je rijdt gewoon verder. Ontsnapt: punten en seconden erbij.
const LAW = {
  aan: false, intro: 0, kijk: 0, kijkDuur: 1, kijkPauze: 0, terugKijk: 0, gepakt: 0, duw: 0, rem: 0, t: 0, afstand: 999, dichtbij: false, w: 0, vRijder: 18,
  rest: 0, vraagKlok: 0, vraag: null, vraagT: 0, uitloop: 0, vVoor: 0,
};
function lawineMaak() {
  if (!lawine && om) {
    lawine = new Lawine(om.scene, om.niveau);
    // shaders alvast klaarzetten (ook voor de achteruitkijkspiegel), zodat het spel bij het losbreken niet hapert
    lawine.begin(-R.z - 60, R.x); lawine.stap(0.1, 20, R.x); lawine.bijwerken(om.camera);
    try {
      om.renderer.compile(om.scene, om.camera);
      const tm = om.renderer.toneMapping; om.renderer.toneMapping = ACES;
      om.renderer.compile(om.scene, om.camera);
      om.renderer.toneMapping = tm;
    } catch (e) { /* */ }
    lawine.stop();
  }
  return lawine;
}
function lawineUit() {
  LAW.aan = false; LAW.intro = 0; LAW.kijk = 0; LAW.terugKijk = 0; LAW.gepakt = 0; LAW.duw = 0; LAW.rem = 0; LAW.w = 0; LAW.vraag = null; LAW.uitloop = 0;
  if (lawine) lawine.stop();
  geluid.lawineStop();
  const w = $('lawineWaas'); if (w) { w.style.opacity = '0'; w.classList.remove('vol'); }
  const kz = $('keuze'); if (kz) kz.hidden = true;
  const h = $('hud'); if (h) h.classList.remove('met-keuze', 'met-spiegel');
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
  poortAf(); superGUit();
  if (LAW.uitloop > 0) lawineUit();
  LAW.aan = true; LAW.intro = INST.lawineIntro; LAW.t = 0; LAW.kijk = 0; LAW.terugKijk = 0; LAW.kijkPauze = 4; LAW.gepakt = 0;
  LAW.duw = 0; LAW.rem = 0; LAW.afstand = INST.lawineStart; LAW.dichtbij = false; LAW.vRijder = Math.max(18, R.v);
  LAW.rest = INST.lawineDuur; LAW.vraagKlok = INST.lawineVraagElke; LAW.vraag = null; LAW.uitloop = 0;
  LAW.vVoor = R.v;
  lawine.begin(-R.z - INST.lawineStart, R.x);
  R.v = 0; R.boostAan = false;
  geluid.lawineStart(); geluid.kraak();
  toonTrick('Lawine!', 'Hij komt eraan', true);
  hudOud = {};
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
      R.v = Math.max(15, LAW.vVoor); spel.extraBoost = 1.2; R.veilig = 1;
      toonTrick('Rijd!', 'Ontsnap ' + INST.lawineDuur + ' seconden');
      tip('lawine', 'Elke ' + INST.lawineVraagElke + ' seconden een vraag. Goed: een volle boost. Fout: hij komt dichterbij.');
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
    if (LAW.gepakt <= 0) lawineKlaar(false);
    return;
  }
  if (LAW.vraag) {
    // alles staat stil; de wolk kolkt wel, maar komt niet dichterbij
    LAW.vraagT += dt;
    lawine.stap(dt, 0, R.x);
    const v = LAW.vraag;
    if (v.fase === 'uitslag') { v.klok -= dt; if (v.klok <= 0) lawineVraagKlaar(); }
    return;
  }
  lawine.stap(dt, lawineV(dt), R.x);
  const a = LAW.afstand = lawine.afstand(R.x, -R.z);
  if (LAW.kijk > 0) LAW.kijk -= dt;
  if (LAW.terugKijk > 0) LAW.terugKijk -= dt;
  if (LAW.kijkPauze > 0) LAW.kijkPauze -= dt;
  const nabij = klem(1 - a / 60, 0, 1);
  lawine.nabij = nabij;
  lawine.stuif(dt, R.x, R.y, R.z, R.v * Math.sin(R.h), -R.v * Math.cos(R.h));
  lawineSchaduw(glad(26, 6, a));
  geluid.lawineZet(nabij);
  if (!minderBeweging) schud = Math.max(schud, nabij * nabij * 0.45);
  $('lawineWaas').style.opacity = String(klem((32 - a) / 30, 0, 0.75));
  // even omkijken als hij heel dichtbij komt
  if (a < 30 && !LAW.dichtbij) { LAW.dichtbij = true; if (!minderBeweging && LAW.kijkPauze <= 0) lawineKijk(1.05); tip('lawineDicht', 'De lawine is vlak achter je! Pak klokjes en geef goede antwoorden.'); }
  else if (a > 45) LAW.dichtbij = false;
  if (a <= 0) { lawineGepakt(); return; }
  // de tijd om te ontsnappen en de vragen (alleen als je rijdt, niet als je valt)
  LAW.rest -= dt;
  if (LAW.rest <= 0) { lawineKlaar(true); return; }
  if (metVragen() && rij && R.val <= 0) {
    LAW.vraagKlok -= dt;
    if (LAW.vraagKlok <= 0 && LAW.rest > 3) lawineVraag();
  }
}
// Een vraag bij de lawine: alles staat stil, de camera kijkt om. Tik op Goed of Fout.
function lawineVraag() {
  const q = rij.volgendeGF();
  LAW.vraag = { q, fase: 'kies', klok: 0, juist: false }; LAW.vraagT = 0; LAW.kijk = 0; LAW.terugKijk = 0;
  losAlles();
  kaartToon(q, 'Lawine', true);
  $('keuze').hidden = false; $('hud').classList.add('met-keuze');
  geluid.piep(523, 0.08, 'sine', 0.05, 784);
}
function lawineKies(goed) {
  const v = LAW.vraag;
  if (!v || v.fase !== 'kies' || LAW.vraagT < 0.5) return;     // niet per ongeluk meteen (je stuurde misschien nog)
  v.juist = !!rij.uitslag(v.q, goed);
  v.fase = 'uitslag'; v.klok = 1.8;
  $('keuze').hidden = true; $('hud').classList.remove('met-keuze');
  if (v.juist) {
    ST.goed++; ST.reeks = Math.max(ST.reeks, rij.reeks); const pt = goedPunten();
    kaartUitslag('goed', 'Goed!', '+' + fmt(pt) + ' punten en een volle boost: wegwezen!' + (rij.reeks >= 2 ? ' · ' + rij.reeks + ' op rij' : ''));
    if (!v.q.waar) $('poortKaart').classList.add('doorhaal');
    geluid.piep(660, 0.12, 'sine', 0.07, 990); geluid.piep(990, 0.18, 'sine', 0.05, 1320);
  } else {
    kaartUitslag('fout', 'Helaas', juisteTekst(v.q) + ' De lawine komt dichterbij.');
    geluid.piep(220, 0.22, 'triangle', 0.07, 150);
  }
  bewaar();
  controleerOpdrachten();
}
function lawineVraagKlaar() {
  const v = LAW.vraag;
  LAW.vraag = null; kaartWeg();
  LAW.vraagKlok = INST.lawineVraagElke;
  if (v && v.juist) {
    spel.boost = 100; spel.extraBoost = 1.8; R.v += 3;
    lawineTerug(INST.lawineTerugGoed);
    LAW.terugKijk = minderBeweging ? 0 : 0.45;
    toonTrick('Boost!', 'Wegwezen!');
    stuif(14, 1.8, 0, 0.6, 0.6, 0.8);
  } else {
    lawineDuw(INST.lawineDuwFout);
    LAW.kijk = 0; LAW.kijkPauze = 9; LAW.terugKijk = minderBeweging ? 0 : 1.2;
    toonTrick('Fout', 'de lawine komt dichterbij', true);
  }
  R.veilig = Math.max(R.veilig, LAW.terugKijk + 0.4);
  springBuffer = 0;
}
function lawineGepakt() {
  LAW.gepakt = 1.1; LAW.kijk = 0; LAW.terugKijk = 0;
  R.v *= 0.5; schud = minderBeweging ? 0 : 1;
  geluid.kraak();
}
// Klaar: ontsnapt (true) of ingehaald (false). Daarna rijd je gewoon verder.
function lawineKlaar(ontsnapt) {
  LAW.aan = false; LAW.vraag = null; LAW.intro = 0; LAW.gepakt = 0; LAW.kijk = 0; LAW.terugKijk = 0; LAW.w = 0;
  kaartWeg();
  if (ontsnapt) {
    LAW.uitloop = 3.5;                 // hij komt tot stilstand en verdwijnt achter je
    ST.ontsnapt++; spel.score += INST.lawineOntsnapPunten;
    tijdErbij(INST.lawineOntsnapTijd);
    kaartBericht('Ontsnapt!', 'Je bent de lawine voorgebleven. +' + fmt(INST.lawineOntsnapPunten) + ' punten en +' + INST.lawineOntsnapTijd + ' seconden.', 'goed');
    toonTrick('Ontsnapt!', '+' + fmt(INST.lawineOntsnapPunten));
    geluid.piep(659, 0.14, 'sine', 0.07, 659); geluid.piep(784, 0.16, 'sine', 0.06, 988); geluid.piep(1047, 0.35, 'sine', 0.06, 1319);
    poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 40 : 140);
  } else {
    lawineUit();
    tijdErbij(-INST.lawinePakStraf);
    kaartBericht('Ingehaald', 'De lawine heeft je ingehaald. Dat kost ' + INST.lawinePakStraf + ' seconden. Rij verder!', 'fout');
    toonTrick('Ingehaald!', '− ' + INST.lawinePakStraf + ' seconden', true);
    R.v = Math.max(R.v, 9); R.veilig = 2;
  }
  VR.fase = 'rust'; VR.ronde = Math.max(VR.ronde, 15);     // de vragenronde niet meteen erachteraan
  hudOud = {};
  controleerOpdrachten();
}
// na het ontsnappen: de lawine remt af en verdwijnt achter je
function lawineUitloop(dt) {
  if (!lawine || !lawine.actief) { LAW.uitloop = 0; return; }
  LAW.uitloop -= dt;
  lawine.stap(dt, 4, R.x);
  const a = lawine.afstand(R.x, -R.z);
  lawine.nabij = klem(1 - a / 60, 0, 1) * 0.5;
  lawineSchaduw(glad(26, 6, a) * klem(LAW.uitloop / 3.5, 0, 1));
  geluid.lawineZet(lawine.nabij * klem(LAW.uitloop / 3.5, 0, 1));
  $('lawineWaas').style.opacity = '0';
  if (LAW.uitloop <= 0) lawineUit();
}
// camera: omkijken naar de lawine (bij de start, bij een vraag, als hij dichtbij komt en als hij je pakt)
// De camera staat bergaf van de rijder en kijkt terug: de rijder onderin beeld, de lawine erboven.
const _kp = new Vector3(), _kk = new Vector3(), _kr = new Vector3(), _kl = new Vector3();
function lawineCamera(cam) {
  if (!LAW.aan) { LAW.w = 0; return; }
  let w = 0, ver = 10, hoog = 4.5, opzij = 3, wr = 0.45, wolkH = 12;
  if (LAW.intro > 0) {
    const t = INST.lawineIntro - LAW.intro, k = glad(0, INST.lawineIntro - 0.4, t);
    w = glad(0, 0.45, LAW.intro);
    ver = 8 - k * 1.8; opzij = 1.5 - k * 0.5; hoog = 1.4 + k * 0.5; wr = 0.46; wolkH = 20 - k * 8;
  } else if (LAW.gepakt > 0) {
    w = glad(1.1, 0.85, LAW.gepakt); ver = 7; hoog = 2.2; opzij = 2; wr = 0.3; wolkH = 10;
  } else if (LAW.vraag) {
    w = minderBeweging ? 1 : glad(0, 0.4, LAW.vraagT); ver = 9; hoog = 3.6; opzij = 2.6; wr = 0.5; wolkH = 12;
  } else if (LAW.kijk > 0) {
    const t = LAW.kijkDuur - LAW.kijk;
    w = Math.min(glad(0, 0.22, t), glad(0, 0.32, LAW.kijk));
  } else if (LAW.terugKijk > 0) {
    w = glad(0, 0.4, LAW.terugKijk); ver = 9; hoog = 3.6; opzij = 2.6; wr = 0.5;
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
// ---------------------------------------------------------------- de race tegen de Kerstman (rode boog, afgezette baan)
// Rijd door de rode boog: eerst vragen (elk goed antwoord = voorsprong), dan staat de Kerstman naast je en race je naar
// de finish. De hekken houden je op de baan (hekStap). Tijdens de race staat je rijtijd stil en komt er geen vragenronde.
const KR = { aan: false, fase: '', baan: null, voorsprong: 0, t: 0, kerstT: 0, ru: 0, hek: 0, na: 0 };
const bm = {}, bm2 = {}, bmL = {};
// Rij je nu (van z0 naar x1, z1) over de lip van een schans op de Kerstman-baan? Dan kom je altijd los.
function baanLip(z0, x1, z1) {
  const f = dingen.baanBij(x1, z1, bmL);
  return f && bmL.a < f.half + 0.3 ? overLip(f, -z0 - f.s, bmL.u) : null;
}
function krStart(f) {
  if (!f || !kerstman) return;
  if (SG.aan || LAW.aan || LAW.uitloop > 0 || KR.aan || VR.fase !== 'rust') { tip('', 'De Kerstman wacht wel. Maak eerst af waar je mee bezig bent.'); return; }
  KR.aan = true; KR.fase = 'vragen'; KR.baan = f; KR.voorsprong = 0; KR.t = 0; KR.kerstT = 0; KR.hek = 0; KR.na = 0;
  ST.kerstRit++;
  if (metVragen() && rij) rondeStart('kerst');
  else krAf();
}
// Na de vragen: de Kerstman staat naast je en wacht je voorsprong af. Dan gaat hij.
function krAf() {
  const f = KR.baan;
  if (!f || !baanMaat(f, R.x, R.z, bm)) { krUit(); return; }
  // hij staat 8 meter voor je, opzij: je rijdt langs hem heen. Die 8 meter wacht hij er extra voor.
  const w = klem(bm.wn + (bm.wn > 0 ? -2.6 : 2.6), -f.half + 0.8, f.half - 0.8), voor = 8;
  kerstman.start(f, Math.min(f.L - 20, bm.u + voor), w, KR.voorsprong + 0.5 + voor / Math.max(10, R.v));
  KR.fase = 'race'; KR.t = 0; KR.ru = bm.u;
  toonTrick('Race tegen de Kerstman!', KR.voorsprong > 0 ? secTekst(KR.voorsprong) + ' voorsprong' : 'Ho ho ho! Wie is er eerst beneden?');
  piep(392, 0.12, 'sine', 0.06, 392); piep(523, 0.18, 'sine', 0.06, 659);
  hudOud = {};
}
// Hoe hard de Kerstman gaat: zo hard als jij op dit stuk van de helling kunt (rijniveau en steilte tellen mee),
// keer INST.kerstV. Ligt hij ver voor, dan gaat hij iets zachter (dan blijft het spannend). Ligt hij achter,
// dan gaat hij niet harder: je voorsprong van de vragen blijft van jou.
function krSnelheid() {
  const f = KR.baan, u = klem(kerstman.u, 3, f.L - 3);
  const i0 = Math.floor(u - 3), i1 = Math.floor(u + 3);
  const xa = f.xc[i0], za = -(f.s + i0), xb = f.xc[i1], zb = -(f.s + i1);
  const daal = (hoogte(xa, za) - hoogte(xb, zb)) / Math.hypot(xb - xa, zb - za);
  // net als bij jou: de topsnelheid plus wat de helling je extra duwt (zie stap(): duw + hellingKracht tegen de rem van 1,5)
  const vm = (FYS.vBasis + FYS.vExtra * klem((f.s + u) / 4000, 0, 1) + klem((daal - 0.3) * 12, -4, 6)) * RN.v;
  const v = (vm + Math.max(0, FYS.duw + FYS.hellingKracht * klem(daal, -0.6, 0.9)) / 1.5) * INST.kerstV;
  return v * (1 - klem((kerstman.u - KR.ru) / 3000, 0, 0.05));
}
function krStap(dt) {
  if (!kerstman) return;
  if (!KR.aan) {
    // na de race rijdt de Kerstman nog even door, dan is hij weg
    if (KR.na > 0) { KR.na -= dt; kerstman.stap(dt, 14); if (KR.na <= 0 || kerstman.klaar) kerstman.weg(); }
    return;
  }
  if (KR.fase !== 'race') return;
  const f = KR.baan;
  KR.t += dt;
  KR.ru = baanMaat(f, R.x, R.z, bm) ? bm.u : -R.z - f.s;
  const wachtte = kerstman.wacht > 0;
  kerstman.stap(dt, krSnelheid());
  if (wachtte && kerstman.wacht <= 0) { piep(1568, 0.07, 'sine', 0.05, 1568); piep(2093, 0.12, 'sine', 0.05, 1760); }   // daar gaat hij
  if (!KR.kerstT && kerstman.u >= f.L - 5) { KR.kerstT = KR.t; geluid.trick(1); }
  if (KR.ru >= f.L - 5) krKlaar(!KR.kerstT);
  else if (KR.ru < -40 || KR.t > 150) krKlaar(false, true);
}
function krKlaar(gewonnen, weg) {
  const f = KR.baan;
  if (weg) kaartBericht('Race gestopt', 'Je bent van de baan.', 'fout');
  else if (gewonnen) {
    const sec = Math.max(0.1, (f.L - 5 - kerstman.u) / Math.max(6, kerstman.v || krSnelheid()));
    spel.score += INST.kerstPunten; ST.kerst++;
    tijdErbij(INST.kerstTijd);
    kaartBericht('Je was eerder dan de Kerstman!', 'Jij was ' + secTekst(sec) + ' eerder. +' + fmt(INST.kerstPunten) + ' punten en +' + INST.kerstTijd + ' seconden.', 'goed');
    toonTrick('Gewonnen van de Kerstman!', '+' + fmt(INST.kerstPunten));
    piep(659, 0.14, 'sine', 0.07, 659); piep(784, 0.16, 'sine', 0.06, 988); piep(1047, 0.35, 'sine', 0.06, 1319);
    poorten.confetti(R.x, R.y + 2.2, R.z, R.h, R.v, minderBeweging ? 40 : 160);
  } else {
    const sec = Math.max(0.1, KR.t - KR.kerstT);
    spel.score += INST.kerstPuntenMee;
    kaartBericht('De Kerstman was eerst', 'Hij was ' + secTekst(sec) + ' eerder. Meer vragen goed is meer voorsprong. +' + fmt(INST.kerstPuntenMee) + ' punten.');
    toonTrick('Finish!', '+' + fmt(INST.kerstPuntenMee));
  }
  KR.aan = false; KR.fase = ''; KR.na = 5;
  VR.ronde = Math.max(VR.ronde, 15);              // de vragenronde niet meteen erachteraan
  hudOud = {};
  controleerOpdrachten();
}
function krUit() { KR.aan = false; KR.fase = ''; KR.baan = null; KR.voorsprong = 0; KR.t = 0; KR.kerstT = 0; KR.na = 0; if (kerstman) kerstman.weg(); }

// De hekken van de Kerstman-baan: je rijdt er niet doorheen. Alleen bij de start en de finish is de baan open.
function hekStap() {
  const f = dingen.baanBij(R.x, R.z, bm2);
  if (!f) { R.baanKant = 0; return; }
  const binnen = bm2.a <= f.half - 0.2, buiten = bm2.a >= f.half + 0.9;
  if (bm2.u < 3 || bm2.u > f.L - 3 || R.rail || R.grijp) { R.baanKant = binnen ? 1 : buiten ? -1 : R.baanKant; return; }
  const k = Math.sign(bm2.wn) || 1;
  if (R.baanKant === 1 && !binnen) {
    // tegen het hek: terug op de baan, langs het hek, met wat minder vaart
    R.x = bm2.xc + k * (f.half - 0.25) / bm2.c;
    const doelH = bm2.hk - k * 0.12, schuin = Math.abs(hoekVerschil(R.h, doelH));
    R.hoek = klem(hoekVerschil(doelH, R.ref), -RN.maxHoek, RN.maxHoek); R.hoekV = 0; R.h = R.ref + R.hoek;
    R.v *= 1 - klem(schuin * 0.6, 0.04, 0.25);
    if (R.hekKlok <= 0) {
      R.hekKlok = 0.6; schud = Math.max(schud, 0.12); KR.hek++;
      piep(150, 0.12, 'triangle', 0.05, 110);
      tip('hek', 'Au, het hek! Stuur op tijd. In de bocht gaat de buitenkant omhoog: daar kun je tegenaan leunen.');
    }
  } else if (R.baanKant === -1 && !buiten) {
    R.x = bm2.xc + k * (f.half + 0.95) / bm2.c;
    R.v *= 0.92;
  } else R.baanKant = binnen ? 1 : buiten ? -1 : R.baanKant;
}

function glad(a, b, x) { const t = klem((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

// ---------------------------------------------------------------- de achteruitkijkspiegel (lawine en Kerstman-race)
// Een klein beeld bovenin: de camera staat voor je en kijkt terug. Zo zie je de lawine aankomen,
// of de Kerstman die achter je zit (alleen als hij dichtbij is).
const ACES = 4;                       // ACESFilmicToneMapping in Three.js: dezelfde kleuren als het grote beeld
let spiegelCam = null, spiegelRect = null, spiegelOud = '';
const _sp = new Vector3(), _sk = new Vector3();
function spiegelSoort() {
  if (staat !== 'spel') return '';
  if (LAW.aan && LAW.intro <= 0 && LAW.gepakt <= 0 && !LAW.vraag && LAW.w < 0.05 && lawine) return 'lawine';
  if (KR.aan && KR.fase === 'race' && kerstman && kerstman.f && kerstman.wacht <= 0) {
    const d = KR.ru - kerstman.u;
    if (d > 4 && d < 70) return 'kerst';
  }
  return '';
}
function spiegelTeken() {
  const soort = spiegelSoort(), aan = !!soort;
  if (soort !== spiegelOud) {
    if (!!spiegelOud !== aan) { $('spiegel').hidden = !aan; $('hud').classList.toggle('met-spiegel', aan); spiegelRect = null; }
    spiegelOud = soort;
    if (aan) { zet('spiegelNaam', soort === 'kerst' ? 'Kerstman' : 'Lawine'); $('hSpiegel').hidden = soort === 'kerst'; }
  }
  if (!aan) return;
  const el = $('spiegelBeeld');
  if (!spiegelRect) { const r = el.getBoundingClientRect(); spiegelRect = { x: r.left, y: r.top, w: r.width, h: r.height }; }
  const r = spiegelRect;
  if (r.w < 20 || r.h < 20) return;
  if (!spiegelCam) spiegelCam = new PerspectiveCamera(46, 2, 0.5, 9000);
  const cam = spiegelCam, sh = Math.sin(R.h), ch = Math.cos(R.h);
  const fov = soort === 'kerst' ? 34 : 46;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
  if (soort === 'kerst') {
    // een echte spiegel: vanaf je helm naar achteren, recht op de Kerstman (jezelf zie je niet)
    _sp.set(R.x + sh * 0.6, R.y + 2.3, R.z - ch * 0.6);
    _sk.set(kerstman.x, kerstman.y + 1.0, kerstman.z);
  } else {
    // bij de lawine staat de camera voor je: dan zie je jezelf en de wolk achter je
    _sp.set(R.x + sh * 8, 0, R.z - ch * 8);
    _sp.y = Math.max(R.y + 3.4, grond(_sp.x, _sp.z) + 1.5);
    const zw = -(lawine.voorkant(R.x) - 4);
    _sk.set(R.x, R.y + 1, R.z).multiplyScalar(0.55).addScaledVector(_t.set(R.x, grond(R.x, zw) + 13, zw), 0.45);
  }
  cam.position.copy(_sp); cam.lookAt(_sk);
  if (Math.abs(cam.aspect - r.w / r.h) > 0.01) { cam.aspect = r.w / r.h; cam.updateProjectionMatrix(); }
  cam.updateMatrixWorld();
  const ren = om.renderer, H = innerHeight;
  if (soort === 'lawine') lawine.bijwerken(cam);
  const tm = ren.toneMapping, au = ren.shadowMap.autoUpdate;
  ren.toneMapping = ACES; ren.shadowMap.autoUpdate = false;
  ren.setScissorTest(true);
  ren.setViewport(r.x, H - r.y - r.h, r.w, r.h); ren.setScissor(r.x, H - r.y - r.h, r.w, r.h);
  ren.setRenderTarget(null);
  ren.clear();
  ren.render(om.scene, cam);
  ren.setScissorTest(false); ren.setViewport(0, 0, innerWidth, H);
  ren.toneMapping = tm; ren.shadowMap.autoUpdate = au;
  if (soort === 'lawine') zet('hSpiegel', Math.max(0, Math.round(LAW.afstand)) + ' m');
}
addEventListener('resize', () => { spiegelRect = null; });

// ---------------------------------------------------------------- extra's uit de winkel (extra.js)
// Parachute: open hem in de lucht (knop of E). Je zakt langzaam, draaien en grabs kan, en je landt altijd goed.
function paraKan() { return staat === 'spel' && !R.grond && !R.rail && !R.grijp && !R.pipeLucht && !(KR.aan && KR.fase === 'race') && R.val <= 0 && !R.stop && P.lucht > 0.12 && R.y - grond(R.x, R.z) > 1.2; }
// Hoe snel je met de parachute hooguit zakt: de helling onder je (een kwart seconde vooruit) plus paraVal.
// Zo kom je op een steile berg ook neer, en hang je toch lang in de lucht.
function paraDoel(x, z, vx, vz) {
  const g0 = grond(x, z), g1 = grond(x + vx * 0.25, z + vz * 0.25);
  return Math.min(0, (g1 - g0) / 0.25) - INST.paraVal;
}
function paraOpen() {
  if (R.para || !extra.para) return false;
  if (!paraKan()) {
    if (staat === 'spel' && KR.aan && KR.fase === 'race') tip('paraKerst', 'In de race tegen de Kerstman blijft je parachute dicht.');
    else if (staat === 'spel' && (R.grond || R.rail)) tip('paraGrond', 'Open je parachute in de lucht: spring eerst.');
    return false;
  }
  extra.para--; X.bewaarExtra(extra);
  R.para = 0.001; R.zweef = false; R.autoPitch = 0;
  parachute.open();
  geluid.wakker(); piep(300, 0.28, 'triangle', 0.05, 900); piep(900, 0.18, 'sine', 0.03, 600);
  toonTrick('Parachute!', extra.para ? 'nog ' + X.aantalTekst('para', extra.para) : 'je laatste');
  tip('paraOpen', 'Je zweeft! Draai en grab zoveel je wilt. Je landt altijd goed.');
  R.tLand = tijdTotLanden();
  hud();
  return true;
}
function paraDicht() { if (R.para) { R.para = 0; if (parachute) parachute.dicht(); } }
// landen met de parachute: hij zet je recht neer, een draai of flip die bijna af was, maak je af
function paraLand() {
  const y0 = Math.round(R.yaw / Math.PI) * Math.PI, p0 = Math.round(R.pitch / TAU) * TAU;
  P.yaw += y0 - R.yaw; P.pitch += p0 - R.pitch; R.yaw = y0; R.pitch = p0; R.autoYaw = 0; R.autoPitch = 0;
  paraDicht();
}
// Luchtsprong: in de lucht nog een keer Spring. Niet vlak voor de landing: dan is Spring gewoon je volgende sprong.
function luchtSprong() {
  if (staat !== 'spel' || !extra.lucht || R.grond || R.rail || R.grijp || R.val > 0 || R.stop || R.luchtGehad || R.pipeLucht) return false;
  if (KR.aan && KR.fase === 'race') return false;           // de race tegen de Kerstman gaat op techniek
  if (P.lucht < 0.12 || R.tLand < 0.35) return false;
  extra.lucht--; X.bewaarExtra(extra);
  R.luchtGehad = true; R.zweef = false;
  const f = (R.veren ? INST.verenSprong : 1) * (R.zwaar > 0 ? INST.zwaarSprong : 1);
  R.vy = Math.max(R.vy, 0) * 0.3 + INST.luchtSprong * SPRONG * f;
  poeder.stuif(minderBeweging ? 6 : 18, R.x, R.y, R.z, 0, 0.6, 0, 2.4, 0.55, 0.75);
  geluid.sprong();
  toonTrick('Luchtsprong!', extra.lucht ? 'nog ' + X.aantalTekst('lucht', extra.lucht) : 'je laatste');
  R.tLand = tijdTotLanden();
  return true;
}

// ---------------------------------------------------------------- Missie Vellesan: pak de V's (?letters=5)
// Er staan steeds twee V's voor je, om en om iets links en rechts van je lijn. Mis je er een, dan komt er een nieuwe.
const LET = { n: Math.max(0, Math.min(20, +adres.get('letters') || 0)), pak: 0, s: 0, kant: 1, munten: null };
const LET_AF = 58, LET_OPZIJ = 7;
function letterStap() {
  const sNu = -R.z;
  if (LET.pak < LET.n && LET.munten.pak(R.x, R.y + 0.9, R.z, 3)) {
    LET.pak++; geluid.wakker(); piep(784, 0.1, 'square', 0.04, 1175); piep(1175, 0.22, 'sine', 0.06, 1568);
    if (effecten) effecten.vonken(R.x, R.y, R.z, 26, 4, 1.1);
    toonTrick('V gepakt!', LET.pak + ' van ' + LET.n);
  }
  while (LET.pak < LET.n && LET.s < sNu + LET_AF * 1.6) {
    const s = LET.s = Math.max(LET.s, sNu) + LET_AF, z = -s, x0 = midden(s) + klem(R.x - midden(sNu) + LET.kant * LET_OPZIJ, -PISTE + 6, PISTE - 6);
    let x = x0; LET.kant = -LET.kant;
    for (let p = 1; p <= 6 && dingen.rotsen.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + 3); p++) x = x0 + (p % 2 ? 1 : -1) * 2.5 * p;
    bos.ruimRond(x, z, 4);
    LET.munten.zet(x, grond(x, z), z, s);
  }
}

// ---------------------------------------------------------------- pesten in de klassenrit (klasrit.js; de Worker kiest wie en wat)
// 3 of meer goed in een vragenronde: een paarse pestmunt op de piste (alles goed: twee). Pak je hem, dan pest je
// wie in de stand net boven je staat: een sneeuwbal in beeld, zware benen (lager springen) of 10.000 punten eraf.
// Sta je eerste, dan krijg je een schild: de volgende pesterij ketst af.
const PEST_NAAM = { sneeuwbal: 'een sneeuwbal', benen: 'zware benen', punten: '10.000 punten eraf' };
let pestKlok = 0, sneeuwT = 0;
function pestMuntZet(goed, van) {
  if (!klas.magPesten() || goed < INST.pestGoed) return;
  const n = goed >= van ? 2 : 1, s0 = -R.z, kant = klem(R.x - midden(s0), -PISTE + 6, PISTE - 6);
  for (let i = 1; i <= n; i++) {
    const s = s0 + INST.pestAf * i, z = -s;
    let x = midden(s) + kant;
    // niet in een boom of tegen een rots
    for (let p = 1; p <= 6; p++) {
      bos.dichtbij(x, z, 3.2, bomenBij);
      const rots = dingen.rotsen.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + 3);
      if (!bomenBij.length && !rots) break;
      x += (p % 2 ? 1 : -1) * 4.5 * p;
    }
    bos.ruimRond(x, z, 3);
    pestMunten.zet(x, grond(x, z), z, s);
  }
  const eerste = klas.plek && klas.plek.plek === 1;
  tip(eerste ? 'pestmunt1' : 'pestmunt', n > 1 ? 'Twee pestmunten op de piste! ' + (eerste ? 'Je staat eerste: pak er een voor een schild.' : 'Pak ze en pest wie net boven je staat.')
    : eerste ? 'Een pestmunt op de piste! Je staat eerste: pak hem voor een schild.' : 'Een pestmunt op de piste! Pak hem en pest wie net boven je staat.');
}
function pestPak() {
  geluid.wakker(); piep(392, 0.12, 'square', 0.04, 784); piep(784, 0.2, 'sine', 0.05, 1175);
  if (effecten) effecten.vonken(R.x, R.y, R.z, 26, 4, 1.1);
  const eerste = klas.plek && klas.plek.plek === 1;
  toonTrick('Pestmunt!', eerste ? 'je krijgt een schild' : 'je pest wie net boven je staat');
  if (!klas.pest()) pestMeld('Pesten kan nu niet.', '');
}
function pestMeld(tekst, soort) {
  const el = $('pestMelding');
  el.textContent = tekst; el.className = 'pest-melding zie' + (soort ? ' ' + soort : '');
  $('hud').classList.add('met-pest');
  clearTimeout(pestKlok); pestKlok = setTimeout(() => { el.classList.remove('zie'); $('hud').classList.remove('met-pest'); }, 3800);
}
function sneeuwbal() {
  const el = $('sneeuwbal');
  el.classList.remove('zie'); void el.offsetWidth; el.classList.add('zie');
  piep(150, 0.2, 'triangle', 0.08, 70);
  sneeuwT = INST.sneeuwbalDuur;            // telt af in speltijd (spelStap)
}
function pestUit() {
  clearTimeout(pestKlok); sneeuwT = 0;
  const m = $('pestMelding'); if (m) m.className = 'pest-melding';
  const s = $('sneeuwbal'); if (s) s.classList.remove('zie');
  $('hud').classList.remove('met-pest');
  if (spel) spel.sneeuwLater = false;
}
function gepest(b) {
  const door = String(b.door || 'Iemand'), rijdt = staat === 'spel' || staat === 'vraag' || staat === 'pauze';
  if (b.soort === 'geblokt') { pestMeld('Je schild houdt ' + door + ' tegen!', 'schild'); piep(880, 0.12, 'sine', 0.05, 1320); hud(); return; }
  if (b.soort === 'sneeuwbal') {
    if (staat === 'spel') sneeuwbal(); else if (rijdt) spel.sneeuwLater = true;     // tijdens een vraag: straks
    pestMeld(door + ' gooit een sneeuwbal naar je!', 'pest');
  } else if (b.soort === 'benen') {
    if (rijdt) R.zwaar = INST.zwaarDuur;
    pestMeld(door + ' geeft je zware benen: ' + INST.zwaarDuur + ' seconden lager springen.', 'pest');
  } else if (b.soort === 'punten') pestMeld(door + ' pakt ' + fmt(b.punten || 10000) + ' punten van je af!', 'pest');
  else return;
  piep(240, 0.16, 'sawtooth', 0.04, 160);
}
function pestOk(b) {
  const naar = String(b.naar || '');
  if (b.soort === 'schild') pestMeld('Je staat eerste. Je krijgt een schild: de volgende pesterij ketst af.', 'schild');
  else if (b.soort === 'geblokt') pestMeld(naar + ' had een schild. Jammer!', 'pest');
  else pestMeld('Je pest ' + naar + ': ' + (PEST_NAAM[b.soort] || 'gepest') + '!', 'pest');
  hud();
}
function pestNiet(b) { if (b.reden === 'uit') pestMeld('Pesten staat uit in deze klassenrit.', ''); }
// de kleuren van je snowboarder voor je poppetje op het bord van de klassenrit
function uiterlijkNu() {
  const it = (k) => W.spul(winkel.aan[k]) || {};
  const jas = it('jas'), helm = it('helm'), bril = it('bril'), board = it('board');
  return { jas: jas.u && jas.u.jas, accent: jas.u && jas.u.jasAccent, helm: helm.u && helm.u.helm, bril: bril.staal && bril.staal[0], board: board.staal && board.staal[0] };
}

// ---------------------------------------------------------------- de winkel (winkel.js)
// Je ziet je snowboarder naast of boven de winkel. Tik op iets: hij draagt het meteen (voorbeeld).
// Kopen of aanzetten met de knop eronder. Wat je niet koopt, gaat weer uit als je de winkel verlaat.
const WK = { soort: 'jas', keuze: '', voorbeeld: null, hoek: 0, hoofd: 0, extra: 'para1', para: 0, terug: 'start' };
const extraParaNu = () => WK.soort === 'extra' && (X.extraSpul(WK.extra) || {}).soort === 'para';
function winkelOpen() {
  if (!SET || !rijder) return;
  WK.terug = klas.bezig() ? 'klas' : 'start';
  staat = 'winkel'; losAlles();
  // vanaf het eindscherm: terug naar de top, zodat hij rechtop op de piste staat en niet in een boom ligt
  if (Math.abs(R.z + 10) > 1 || R.val > 0) ritNieuw();
  if (W.werkKennisBij(winkel, SET, setData(SET.id)).length) W.bewaar(winkel);
  WK.voorbeeld = { ...winkel.aan }; WK.keuze = WK.soort === 'extra' ? WK.extra : winkel.aan[WK.soort]; WK.hoek = 0; WK.hoofd = WK.soort === 'helm' || WK.soort === 'bril' ? 1 : 0;
  parachute.toonWinkel(extraParaNu()); WK.para = extraParaNu() ? 1 : 0;
  winkelTeken();
  toon('schermWinkel'); $('wKop').focus();
}
function winkelDicht() {
  winkelWeg();
  if (WK.terug === 'klas' && klas.bezig()) { klas.naWinkel(); return; }
  startScherm();
  $('bWinkel').focus();
}
// de winkel opruimen: je eigen spullen weer aan, de camera weer gewoon, de parachute weg
function winkelWeg() {
  rijder.zetKleuren(W.uitrusting(winkel.aan));
  if (om) om.camera.clearViewOffset();
  if (parachute) parachute.toonWinkel(false);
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
  lijst.classList.toggle('vier', WK.soort === 'extra');      // de 4 extra's: 4 naast elkaar, of 2 bij 2
  if (WK.soort === 'extra') extraTeken(lijst);
  else W.SPULLEN.filter((s) => s.soort === WK.soort).forEach((s) => {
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
// de extra's: een eigen rondje met een plaatje, de prijs en hoeveel je er al hebt
function extraTeken(lijst) {
  X.EXTRA.forEach((e) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'spul extra'; b.dataset.id = e.id;
    b.setAttribute('aria-pressed', e.id === WK.extra ? 'true' : 'false');
    const ic = document.createElement('span'); ic.className = 'staal extra-icoon ' + e.soort; ic.setAttribute('aria-hidden', 'true');
    const n = document.createElement('b'); n.textContent = e.naam;
    const p = document.createElement('span'); p.className = 'spul-prijs';
    const m = document.createElement('span'); m.className = 'munt-icoon'; m.setAttribute('aria-hidden', 'true');
    p.appendChild(m); p.appendChild(document.createTextNode(e.prijs + ' munten'));
    b.appendChild(ic); b.appendChild(n); b.appendChild(p);
    b.addEventListener('click', () => { WK.extra = e.id; WK.keuze = e.id; parachute.toonWinkel(extraParaNu()); winkelTeken(); });
    lijst.appendChild(b);
  });
}
function winkelActie() {
  if (WK.soort === 'extra') { extraActie(); return; }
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
function extraActie() {
  const e = X.extraSpul(WK.extra), knop = $('wActie'), tekst = $('wKeuze');
  if (!e) { knop.hidden = true; tekst.textContent = ''; return; }
  knop.hidden = false; knop.disabled = false;
  const heb = extra[e.soort];
  tekst.textContent = e.naam + ': ' + e.uitleg + (heb ? ' Je hebt nu ' + X.aantalTekst(e.soort, heb) + '.' : '');
  if (winkel.munten >= e.prijs) knop.textContent = 'Koop voor ' + e.prijs + ' munten';
  else { knop.textContent = 'Te weinig munten'; knop.disabled = true; tekst.textContent += ' Je hebt er nog ' + (e.prijs - winkel.munten) + ' nodig.'; }
}
$('wActie').addEventListener('click', () => {
  if (WK.soort === 'extra') {
    const e = X.extraSpul(WK.extra); if (!e || winkel.munten < e.prijs) return;
    winkel.munten -= e.prijs; W.bewaar(winkel);
    X.koopExtra(extra, e); X.bewaarExtra(extra);
    geluid.wakker(); piep(660, 0.1, 'sine', 0.06, 990); piep(990, 0.16, 'sine', 0.05, 1320);
    winkelTeken();
    $('wKeuze').textContent = 'Gekocht: ' + e.naam + '. Je hebt nu ' + X.aantalTekst(e.soort, extra[e.soort]) + '.';
    return;
  }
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
  t.addEventListener('click', () => { WK.soort = t.dataset.soort; WK.keuze = WK.soort === 'extra' ? WK.extra : WK.voorbeeld[WK.soort]; parachute.toonWinkel(extraParaNu()); winkelTeken(); });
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
  // de parachute (bij de extra's): hij hangt boven je snowboarder, dus dan moet er meer in beeld
  const pDoel = parachute.winkel ? 1 : 0;
  WK.para = minderBeweging ? pDoel : WK.para + (pDoel - WK.para) * Math.min(1, dt * 4);
  const q = WK.para;
  // wat er in beeld moet: de hele snowboarder (2 m hoog, 1,7 m breed met board) of hoofd en bovenlijf (1 m)
  const k = Math.min(vh * 0.78 / (2 - f + q * 3.4), vw * 0.9 / (1.7 - f * 0.6 + q * 3.4));
  const fov = 42, r = MathUtils.clamp(H / (2 * k * Math.tan(MathUtils.degToRad(fov / 2))), 1.1, 12 + q * 14);
  if (!minderBeweging) WK.hoek += dt * 0.35;
  const a = 0.15 + f * 0.85 + (0.55 - f * 0.25) * Math.sin(WK.hoek);   // 0 = van opzij (borst), pi/2 = recht van voren
  rijder.groep.updateMatrixWorld();
  _wk.set(0, 0.92 + q * 1.8, 0); rijder.groep.localToWorld(_wk);
  if (f > 0.001) { rijder.hoofd.getWorldPosition(_wh); _wk.lerp(_wh, f * 0.85); }
  _wp.set(Math.cos(a) * r, 0.1 * r, -Math.sin(a) * r).applyQuaternion(rijder.groep.quaternion).add(_wk);
  _wp.y = Math.max(_wp.y, grond(_wp.x, _wp.z) + 0.6);
  cam.position.copy(_wp); cam.lookAt(_wk);
  if (Math.abs(cam.fov - fov) > 0.05) cam.fov = fov;
  cam.setViewOffset(B, H, Math.round(B / 2 - cx), Math.round(H / 2 - cy), B, H);
  cam.updateProjectionMatrix();
  fovNu = cam.fov; camKlaar = false;
}

// ---------------------------------------------------------------- de vragenronde: na elke minuut rijden 5 vragen op een rij
// Het spel staat even stil. Kies het goede antwoord. Elk goed antwoord geeft tijd erbij: hoe meer goed, hoe langer je rijdt.
// Daarna rijd je meteen verder. (Goed of fout met poorten zit alleen in de Super G.)
const VRG = { lijst: [], i: 0, goed: 0, soort: 'ronde' };
function schud4(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function kiesVragen(n) {
  const uit = [];
  for (let i = 0; i < n; i++) { const idx = rij.kies(); rij.gehad[idx] = 1; uit.push(idx); }
  return uit;
}
// soort 'ronde' = de vragenronde na elke minuut; 'kerst' = de vragen voor de race tegen de Kerstman (goed = voorsprong)
function rondeStart(soort = 'ronde') {
  staat = 'vraag'; losAlles(); geluid.muziekDemp(); geluid.ritZet(0, 0, false, false, 0);
  clearTimeout(tipKlok); $('tip').classList.remove('zie');      // geen tip boven de vraag
  VRG.soort = soort;
  VRG.lijst = kiesVragen(soort === 'kerst' ? INST.kerstVragen : INST.rondeVragen); VRG.i = 0; VRG.goed = 0;
  piep(440, 0.25, 'sine', 0.06, 660); toon('schermVraag'); vraagToon();
}
function vraagToon() {
  const idx = VRG.lijst[VRG.i], v = SET.vragen[idx];
  $('vKop').textContent = (VRG.soort === 'kerst' ? 'Race tegen de Kerstman' : 'Vragenronde') + ' · vraag ' + (VRG.i + 1) + ' van ' + VRG.lijst.length;
  $('vVraag').textContent = v.vraag; $('vNa').hidden = true; $('vRonde').hidden = true;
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
    ST.goed++; ST.reeks = Math.max(ST.reeks, rij.reeks); const pt = goedPunten(); VRG.goed++;
    tijdErbij(INST.tijdPerGoed);
    if (VRG.soort === 'kerst') {
      KR.voorsprong += INST.kerstVoorsprong;
      o.textContent = 'Goed! +' + fmt(pt) + ' punten, +' + INST.tijdPerGoed + ' seconden en ' + secTekst(INST.kerstVoorsprong) + ' voorsprong';
    } else o.textContent = 'Goed! +' + fmt(pt) + ' punten en +' + INST.tijdPerGoed + ' seconden' + (rij.reeks >= 2 ? ' · ' + rij.reeks + ' op rij' : '');
    o.className = 'oordeel goed'; $('vUitleg').textContent = '';
    piep(660, 0.15, 'sine', 0.07, 990);
  } else {
    knop.classList.add('fout');
    o.textContent = 'Juiste antwoord: ' + v.goed; o.className = 'oordeel fout'; $('vUitleg').textContent = v.uitleg || '';
    piep(200, 0.25, 'triangle', 0.07, 140);
  }
  const isLaatste = VRG.i + 1 >= VRG.lijst.length;
  if (isLaatste && VRG.soort === 'kerst') {
    $('vRonde').textContent = VRG.goed + ' van de ' + VRG.lijst.length + ' goed: ' + (KR.voorsprong > 0 ? secTekst(KR.voorsprong) + ' voorsprong op de Kerstman.' : 'geen voorsprong. Rij snel!');
    $('vRonde').hidden = false;
  } else if (isLaatste) {
    // de hele ronde: hoeveel goed en hoeveel tijd erbij
    const alles = VRG.goed === VRG.lijst.length;
    if (alles) spel.score += INST.rondePuntenAlles;
    $('vRonde').textContent = VRG.goed + ' van de ' + VRG.lijst.length + ' goed: +' + VRG.goed * INST.tijdPerGoed + ' seconden' + (alles ? ' en een bonus van ' + fmt(INST.rondePuntenAlles) + ' punten' : '') + '.';
    $('vRonde').hidden = false;
  }
  bewaar(); hud();
  $('bVerder').textContent = isLaatste ? (VRG.soort === 'kerst' ? 'Start de race' : 'Verder snowboarden') : 'Volgende vraag';
  $('vNa').hidden = false; $('bVerder').focus();
}
$('bVerder').addEventListener('click', () => {
  VRG.i++;
  if (VRG.i < VRG.lijst.length) { vraagToon(); return; }
  staat = 'spel'; R.veilig = 1.2; laatste = 0; toon(''); $('spel').focus(); geluid.muziekOpen();
  if (VRG.soort === 'kerst') { krAf(); return; }
  VR.ronde = INST.rondeElke; hudOud = {};
  pestMuntZet(VRG.goed, VRG.lijst.length);
  controleerOpdrachten();
});

// ---------------------------------------------------------------- schermen
function toon(id) {
  ['laden', 'schermStof', 'schermKlas', 'schermStart', 'schermVraag', 'schermWinkel', 'schermPauze', 'schermEind'].forEach((s) => { const el = $(s); if (el) el.hidden = s !== id; });
  $('hud').hidden = !(staat === 'spel' || staat === 'vraag' || staat === 'pauze');
}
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
  $('sGeluid').checked = data2.geluid; $('sMuziek').checked = data.muziek;
  zetRijniveau(rijNiveau);
  toon('schermStart');
  setTimeout(lawineMaak, 60);       // de lawine alvast klaarzetten: hij kan in elke rit komen
}
function start() {
  if (!SET) return;
  if (staat === 'winkel') winkelWeg();      // de klassenrit begint terwijl je in de winkel staat
  geluid.wakker(); geluid.muziekStart(); geluid.ritStart();
  ritNieuw(); staat = 'spel'; hudOud = {}; laatste = 0; toon('');
  // springveren uit de winkel: deze rit spring je hoger
  if (extra.veren > 0) {
    extra.veren--; X.bewaarExtra(extra); R.veren = true;
    toonTrick('Springveren aan!', 'deze rit spring je hoger' + (extra.veren ? ' · nog ' + X.aantalTekst('veren', extra.veren) : ''));
  }
  // een oude link met ?modus=lawine of ?modus=slalom: meteen die minigame (niet in de klassenrit)
  const direct = klas.bezig() ? '' : DIRECT;
  if (direct === 'lawine') lawineStart();
  else if (direct === 'superg' && metVragen()) superGStart();
  else if (LET.n) tip('begin', 'Rijd door de oranje V\'s! ' + (aanraak ? 'Houd links of rechts vast om te sturen.' : 'Stuur met de pijltjes.'));
  else tip('begin', aanraak ? 'Houd links of rechts van je snowboarder vast om te sturen. Veeg omhoog om te springen!' : 'Stuur met Links en Rechts. Pak de munten!');
  hud();
  $('spel').focus();
}
function einde(reden) {
  staat = 'eind'; losAlles(); geluid.muziekStop(); geluid.ritStop();
  lawineUit(); poortAf(); superGUit(); krUit(); tipLater = null;
  paraDicht(); parachute.weg(); pestMunten.wis(); if (LET.munten) LET.munten.wis(); pestUit();
  R.dwars = 0;
  const sd = setData(SET.id), score = Math.round(spel.score), record = score > sd.best && score > 0;
  sd.ritten++; if (record) sd.best = score; bewaar();
  if (rij && spel.tijd > 3) telOp(SET.id, spel.tijd, rij.perDeel);
  // munten en klokjes vlak bij de rijder weg, anders hangen ze voor de camera van het eindscherm
  dingen.pakMunten(R.x, R.y + 0.9, R.z, 10); dingen.pakKlokken(R.x, R.y + 0.9, R.z, 10);
  $('codeDoos').hidden = true; $('bCode').setAttribute('aria-expanded', 'false');
  $('eBoven').textContent = reden || 'Rit klaar'; $('eScore').textContent = fmt(score) + ' punten';
  $('eRecord').textContent = record ? 'Nieuw record!' : 'Je record is ' + fmt(sd.best) + ' punten.';
  $('eAfstand').textContent = Math.round(Math.max(0, -R.z - 10));
  $('eVragen').textContent = (rij ? rij.goed + '/' + rij.gesteld : '0/0');
  $('eSprong').textContent = fmt(ST.sprong);
  const n = niveauNu(), getoond = OPDRACHTEN.filter((o) => spel.nieuwKlaar.indexOf(o.id) >= 0 || o.n === n);
  lijstOpdr($('eOpdr'), getoond, spel.nieuwKlaar);
  const fl = $('eFout'); fl.textContent = ''; const gezien = {};
  (rij ? rij.fouten : []).forEach((idx) => {
    if (gezien[idx]) return; gezien[idx] = 1;
    const v = SET.vragen[idx], li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = v.vraag; s.textContent = 'Juiste antwoord: ' + v.goed; li.appendChild(b); li.appendChild(s); fl.appendChild(li);
  });
  const gezienS = {};
  (rij ? rij.foutenS : []).forEach((si) => {
    if (gezienS[si]) return; gezienS[si] = 1;
    const st = SET.stellingen[si], li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = 'Goed of fout? ' + st.t; s.textContent = 'Juiste antwoord: ' + (st.goed ? 'Goed' : 'Fout'); li.appendChild(b); li.appendChild(s); fl.appendChild(li);
  });
  $('eFoutBlok').hidden = !fl.children.length;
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
  const s = document.createElement('script'); s.src = '../vragen/' + id + '.js?v=20261218d';
  s.onload = () => {
    if (!window.SNOW_SET || window.SNOW_SET.id !== id || !window.SNOW_SET.vragen.length) { s.onerror(); return; }
    SET = window.SNOW_SET; HOOFDSTUK = '';
    if (klaar) { klaar(true); return; }
    // een link van een hoofdstuk op de site (?set=...&h=H5): meteen alleen de vragen van dat hoofdstuk
    if (H_LINK && SET.vragen.some((v) => v.h === H_LINK)) HOOFDSTUK = H_LINK;
    H_LINK = '';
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
document.querySelectorAll('input[name^="rijniveau"]').forEach((i) => i.addEventListener('change', () => { if (i.checked) zetRijniveau(i.value); }));
zetRijniveau(rijNiveau);
$('sGeluid').addEventListener('change', function () { data2.geluid = this.checked; geluid.effecten = this.checked; bewaar2(); piep(660, 0.12, 'sine', 0.06); });
function pauze() { if (staat !== 'spel') return; staat = 'pauze'; losAlles(); geluid.muziekDemp(); geluid.ritZet(0, 0, false, false, 0); $('pMuziek').checked = data.muziek; toon('schermPauze'); $('bDoor').focus(); }
$('bPauze').addEventListener('click', pauze);
$('bDoor').addEventListener('click', () => { if (document.activeElement) document.activeElement.blur(); staat = 'spel'; laatste = 0; toon(''); $('spel').focus(); geluid.muziekOpen(); });
function zetMuziek(aan) {
  data.muziek = aan; geluid.muziekAan = aan; bewaar(); $('sMuziek').checked = aan; $('pMuziek').checked = aan;
  if (!aan) geluid.muziekStop(); else if (staat === 'spel') geluid.muziekStart(); else if (staat === 'pauze') { geluid.muziekStart(); geluid.muziekDemp(); }
}
$('sMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('pMuziek').addEventListener('change', function () { zetMuziek(this.checked); });
$('bStop').addEventListener('click', () => einde('Rit gestopt'));
document.addEventListener('visibilitychange', () => { if (document.hidden) { pauze(); geluid.slaap(); } else geluid.verder(); });

// ---------------------------------------------------------------- besturing
const KNOPPEN = { kBoost: 'boost', kLinks: 'l', kRechts: 'r', kSpring: 'spring', kFlip: 'flip', kIndy: 'indy', kMethod: 'method', kNose: 'nose' };
function druk(naam, aan) {
  if (aan && naam === 'spring' && !toets.spring && !luchtSprong()) springBuffer = 0.14;
  // een grabtoets nog eens indrukken in dezelfde sprong: de volgende grab van die toets (Indy, Mute, Japan ...)
  if (aan && !toets[naam] && GRAB_FAMILIE[naam] && staat === 'spel' && !R.grond && !R.rail) P.fam[naam] = (P.fam[naam] + 1) % GRAB_FAMILIE[naam].length;
  toets[naam] = aan;
}
let vingers = {}, veeg = {}, laadVinger = null;
function losAlles() {
  vingers = {}; veeg = {}; laadVinger = null;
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
// de parachute (extra uit de winkel)
$('kPara').addEventListener('click', () => { if (!paraOpen()) $('spel').focus(); });
// de knoppen bij een vraag van de lawine
$('kGoed').addEventListener('click', () => lawineKies(true));
$('kFout').addEventListener('click', () => lawineKies(false));
const KAART = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ' ': 'spring', ArrowUp: 'spring', w: 'spring', W: 'spring', f: 'flip', F: 'flip', ArrowDown: 'flip', z: 'indy', Z: 'indy', x: 'method', X: 'method', c: 'nose', C: 'nose', Shift: 'boost', b: 'boost', B: 'boost' };
window.addEventListener('keydown', (e) => {
  const ae = document.activeElement;
  const bezig = ae && (/^(BUTTON|A|SELECT|TEXTAREA)$/.test(ae.tagName) || (ae.tagName === 'INPUT' && !/^(radio|checkbox)$/.test(ae.type)));
  if (staat === 'vraag' && /^[1-4]$/.test(e.key) && $('vNa').hidden) { const o = $('vOpties').children[+e.key - 1]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
  if (staat === 'vraag' && e.key === 'Enter' && !$('vNa').hidden && document.activeElement !== $('bVerder')) { e.preventDefault(); $('bVerder').click(); return; }
  if ((staat === 'start' || staat === 'eind') && e.key === 'Enter' && !bezig && !klas.bezig()) { e.preventDefault(); start(); return; }
  // een vraag bij de lawine: links (← A G) is Goed, rechts (→ D F) is Fout
  if (staat === 'spel' && LAW.vraag && LAW.vraag.fase === 'kies') {
    const k = e.key, goed = k === 'ArrowLeft' || k === 'a' || k === 'A' || k === 'g' || k === 'G', fout = k === 'ArrowRight' || k === 'd' || k === 'D' || k === 'f' || k === 'F';
    if (goed || fout) { e.preventDefault(); if (!e.repeat) lawineKies(goed); return; }
  }
  if (staat === 'winkel' && e.key === 'Escape') { e.preventDefault(); winkelDicht(); return; }
  if (staat === 'pauze' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { e.preventDefault(); $('bDoor').click(); return; }
  if (staat === 'spel' && (e.key === 'p' || e.key === 'P' || e.key === 'Escape')) { pauze(); return; }
  if (staat === 'spel' && (e.key === 'e' || e.key === 'E')) { e.preventDefault(); if (!e.repeat) paraOpen(); return; }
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
  if (R.rail) {
    // op de liftkabel: tik links of rechts (naar de andere kabel of eraf), of op je snowboarder (hup, zelfde kabel)
    const fx = e.clientX / window.innerWidth;
    R.tikKant = fx < 0.35 ? -1 : fx > 0.65 ? 1 : 0;
    springBuffer = 0.14; veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: true }; return;
  }
  veeg[e.pointerId] = { x: e.clientX, y: e.clientY, t: performance.now(), klaar: false };
  vingers[e.pointerId] = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; vingerKant();
}
// vegen = vette tricks: omhoog springen (op de grond) of flip (in de lucht), opzij 360, omlaag grab
function veegTrick(r, id) {
  if (staat !== 'spel' || R.val > 0) return;
  const laag = !R.grond && !R.rail && R.y - grond(R.x, R.z) < 1.4 && P.lucht < 0.3 && R.vy < 8;   // een hobbeltje telt als grond
  if (R.grond || R.rail || laag) {
    if (r !== 'op' && r !== 'corkL' && r !== 'corkR') return;
    if (laag) { P.wasSwitch = R.switch; opstijgen(Math.max(R.vy, 0) + INST.ollie); stuif(6, 1.6, 0, 0.3); geluid.sprong(); }
    else if (id != null && !R.rail) { laadVinger = id; toets.spring = true; }   // vinger blijft liggen: hoger. Loslaten: spring.
    else springBuffer = 0.14;
    return;
  }
  if (R.para && r !== 'neer' && r !== 'links' && r !== 'rechts') { tip('paraFlip', 'Met je parachute open kun je geen flip doen. Draaien en grabs kan wel!'); return; }
  // alleen een trick erbij als die nog voor de landing af kan: zo land je altijd recht
  const tijd = tijdTotLanden() - 0.1;
  if (r === 'op') { if (((R.autoPitch || 0) + TAU) / tijd > 17) return veegTeLaat(); R.autoPitch = (R.autoPitch || 0) + TAU; }
  else if (r === 'links' || r === 'rechts') {
    const nieuw = (R.autoYaw || 0) + (r === 'rechts' ? TAU : -TAU);
    if (Math.abs(nieuw) / tijd > 23) return veegTeLaat();
    R.autoYaw = nieuw;
  } else if (r === 'corkL' || r === 'corkR') {
    const ny = (R.autoYaw || 0) + (r === 'corkR' ? TAU : -TAU), np = (R.autoPitch || 0) + TAU;
    if (Math.abs(ny) / tijd > 23 || np / tijd > 17) return veegTeLaat();
    R.autoYaw = ny; R.autoPitch = np;
  } else if (r === 'neer') { spel.veegGrab = ((spel.veegGrab ?? -1) + 1) % GRAB_VEEG.length; R.autoGrabSoort = GRAB_VEEG[spel.veegGrab]; R.autoGrab = 0.85; }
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
      veegTrick(schuin ? (dx < 0 ? 'corkL' : 'corkR') : Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 'op' : 'neer') : (dx < 0 ? 'links' : 'rechts'), e.pointerId);
      return;
    }
  }
  if (vingers[e.pointerId]) { const k = e.clientX < window.innerWidth / 2 ? 'l' : 'r'; if (k !== vingers[e.pointerId]) { vingers[e.pointerId] = k; vingerKant(); } }
}
function vingerOp(e) {
  delete veeg[e.pointerId];
  if (laadVinger === e.pointerId) { laadVinger = null; toets.spring = false; }
  if (vingers[e.pointerId]) { delete vingers[e.pointerId]; vingerKant(); }
}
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
  if (nu === 'rail' && R.rail.soort === 'lift') nu = 'lift';
  if (nu === kompasOud) return;
  kompasOud = nu; $('kompas').classList.toggle('zie', nu === 'lucht'); $('railTik').classList.toggle('zie', nu === 'rail' || nu === 'lift');
  if (nu === 'rail' || nu === 'lift') $('railTik').textContent = nu === 'lift' ? 'Tik naar de andere kabel om over te springen' : 'Tik om eraf te springen';
}

// ---------------------------------------------------------------- lus
let laatste = 0, frameNr = 0;
function frame(dt) {
  frameNr++;
  if (staat === 'spel') {
    spelStap(dt);
    if (staat === 'spel') {
      sneeuwBeeld(dt);
      // bij de hockeystop schraapt het board; bij een vraag van de lawine staat alles stil
      const v = LAW.vraag ? 0 : R.v, bocht = R.stop && R.v > 1 ? 1 : klem(Math.abs(R.hoekV) / 3, 0, 1);
      geluid.ritZet(v, bocht, !R.grond && !R.rail, !!R.rail, R.inPoeder);
      hud(); kompasZet();
    }
  }
  if (staat === 'start' || staat === 'stof' || staat === 'eind' || staat === 'klas' || staat === 'winkel') {
    // de rijder staat klaar bovenaan
    rijder.houding.hurk = 0.12 + Math.sin(menuT * 1.3) * 0.03;
  }
  wereldBij(dt);
  beeld(staat === 'vraag' || staat === 'pauze' ? 0 : dt);
  if (lawine && lawine.actief) lawine.bijwerken(om.camera);
  om.volgZon(focus);
  om.teken(dt);
  spiegelTeken();
  bewaakSnelheid(dt);
}
// Eén stap van de rit: de rijder, de lawine, de vragen, de bogen en de Super G.
function spelStap(dt) {
  const vast = LAW.aan && (LAW.intro > 0 || LAW.gepakt > 0 || !!LAW.vraag);
  const n = Math.max(1, Math.ceil(dt / 0.0125));
  if (!vast) for (let i = 0; i < n && staat === 'spel'; i++) stap(dt / n, i === 0);
  if (staat === 'spel') lawineStap(dt);
  if (staat === 'spel' && !LAW.aan && LAW.uitloop > 0) lawineUitloop(dt);
  if (staat === 'spel' && !vast && LAW.kijk <= 0) poortStap(dt);
  if (staat === 'spel' && !vast) { bogenStap(); bogenPlan(dt); superGStap(dt); }
  if (staat === 'spel') krStap(dt);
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
function metVragen() { return klas.bezig() || !vragenUitAdres; }
const klas = new KlasRit({
  $, sets: () => window.SNOW_SETS || [],
  toon: (id) => {
    if (id === 'schermKlas') {
      if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') return;
      if (staat === 'winkel') winkelWeg();
      staat = 'klas'; losAlles(); $('kMunten').textContent = winkel.munten;
    }
    toon(id);
  },
  toonEind: () => { if (staat === 'winkel') winkelWeg(); staat = 'eind'; toon('schermEind'); },
  laadSet: (id, klaar) => laadSet(id, false, klaar),
  start: () => { if (!SET) return; HOOFDSTUK = ''; start(); },
  stop: (reden) => { if (staat === 'spel' || staat === 'vraag' || staat === 'pauze') einde(reden); },
  staat: () => staat,
  ritStand: () => ({ punten: Math.round(spel.score || 0), goed: rij ? rij.goed : 0, gesteld: rij ? rij.gesteld : 0 }),
  naarStof: () => { if (SET) startScherm(); else stofScherm(); },
  uiterlijk: uiterlijkNu, gepest, pestOk, pestNiet,
  winkel: () => winkelOpen(),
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
  letters: () => LET,
  R: () => R, P: () => P, spel: () => spel, ST: () => ST, staat: () => staat, toets, druk, veegTrick, start, einde,
  frame: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) frame(dt); },
  stap: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) { if (staat !== 'spel') break; spelStap(dt); wereldBij(dt); } },
  dingen: () => dingen, om: () => om, rijder: () => rijder, terrein: () => terrein, bos: () => bos, poeder: () => poeder,
  poorten: () => poorten, VR, rij: () => rij, tijdErbij, maakCode: () => maakCode(SET),
  lawine: () => lawine, LAW, lawineMaak, lawineStart, lawineKies, klas: () => klas,
  SG, BP, VRG, superGStart, rondeStart, boogZet, bogen: () => dingen.bogen, winkel: () => winkel, sd: () => setData(SET.id),
  zet: (x, z, h, v) => {
    R.x = x; R.z = z; R.y = grond(x, z); R.h = h; R.ref = h; R.hoek = 0; R.hoekV = 0; R.v = v; R.grond = true; R.vy = 0; R.rail = null;
    helling(x, z, grad); R.vyG = (grad.x * Math.sin(h) - grad.y * Math.cos(h)) * v; camKlaar = false; spoor.breek();
  },
  cam: () => { camKlaar = false; camH = R.h; },
  tijdTotLanden, midden, grond, zetRijniveau, RN: () => RN, rijNiveau: () => rijNiveau, poortHulp, kaartToon, landen,
  effecten: () => effecten, pm, dieren: () => dieren, KR, krStart, krAf, krUit, kerstman: () => kerstman, hekStap,
  vraagNu: () => SET.vragen[VRG.lijst[VRG.i]],
  extra: () => extra, paraOpen, luchtSprong, parachute: () => parachute, pestMunten: () => pestMunten, pestMuntZet, gepest, pestOk, uiterlijkNu,
};
begin();
