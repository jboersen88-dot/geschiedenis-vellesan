// Poederrit 3D · dieren en een bijzonder huisje op de berg (Joost en zijn leerlingen, 18 dec 2026, na de les):
// - boze pinguïns, met een waarschuwingsbord ervoor. Komen ze bij je, dan val je. Spring eroverheen of rijd eromheen.
// - een yeti: een groot wit monster dat uit het bos rent, je pakt en de lucht in gooit.
// - rendieren die wegspringen als je eraan komt. Spring je eroverheen, dan krijg je punten.
// - het ananashuisje: oranje, met een ronde deur, een rond raampje en een groen plukje.
// Alles eigen ontwerp, laag-poly, met kleuren per hoekpunt (één tekenbeurt per dier).
// Ze komen een stuk voor je op de berg en verdwijnen weer als je erlangs bent (net als de dingen in dingen.js).

import {
  Group, Mesh, MeshStandardMaterial, SphereGeometry, ConeGeometry, CylinderGeometry, BoxGeometry, IcosahedronGeometry,
  TorusGeometry, BufferAttribute, Color, Matrix4, Quaternion, Euler, Vector3, CanvasTexture, SRGBColorSpace, mergeGeometries
} from './motor.js?v=20261218c';
import { hoogte, midden, breedte, zaadRng } from './wereld.js?v=20261218c';
import { maakBord, valHoek } from './dingen.js?v=20261218c';

const klem = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---------------------------------------------------------------- vormpjes in elkaar zetten
const _m = new Matrix4(), _q = new Quaternion(), _e = new Euler(), _p = new Vector3(), _s = new Vector3();
// Een vorm met een kleur, verschoven, gedraaid en geschaald. Kleur per hoekpunt, zodat alles samen één geometrie wordt.
function deel(geo, kleur, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s);
  g.applyMatrix4(_m);
  const c = new Color(kleur), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
function samen(lijst) {
  const g = mergeGeometries(lijst);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
// Ruige vacht: de punten van een bol een beetje heen en weer (altijd hetzelfde, met een vast zaad).
function ruig(geo, kracht, zaad) {
  const rnd = zaadRng(zaad), p = geo.attributes.position, gezien = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3);
    let f = gezien.get(k);
    if (f === undefined) { f = 1 + (rnd() - 0.5) * 2 * kracht; gezien.set(k, f); }
    p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f);
  }
  return geo;
}

// ---------------------------------------------------------------- de modellen (vooruit is −z, zoals de rijder)
function pinguinGeo() {
  const zwart = 0x1f2733, wit = 0xf3f5f7, oranje = 0xff9a2e, oog = 0x0e0f12;
  const l = [
    deel(new SphereGeometry(0.26, 12, 9), zwart, 0, 0.38, 0, 1, 1.5, 0.95),            // lijf
    deel(new SphereGeometry(0.21, 12, 9), wit, 0, 0.34, -0.1, 0.9, 1.3, 0.62),          // buik
    deel(new SphereGeometry(0.17, 12, 9), zwart, 0, 0.74, -0.02),                        // kop
    deel(new SphereGeometry(0.12, 10, 8), wit, 0, 0.73, -0.11, 1.05, 0.8, 0.55),        // gezicht
    deel(new SphereGeometry(0.032, 6, 5), oog, -0.055, 0.77, -0.165),                    // ogen
    deel(new SphereGeometry(0.032, 6, 5), oog, 0.055, 0.77, -0.165),
    deel(new BoxGeometry(0.08, 0.02, 0.02), oog, -0.058, 0.812, -0.168, 1, 1, 1, 0, 0, -0.5),   // boze wenkbrauwen
    deel(new BoxGeometry(0.08, 0.02, 0.02), oog, 0.058, 0.812, -0.168, 1, 1, 1, 0, 0, 0.5),
    deel(new ConeGeometry(0.045, 0.14, 6), oranje, 0, 0.7, -0.21, 1, 1, 1, -Math.PI / 2, 0, 0),  // snavel
    deel(new SphereGeometry(0.07, 8, 6), oranje, -0.09, 0.02, -0.07, 1, 0.35, 1.5),     // voeten
    deel(new SphereGeometry(0.07, 8, 6), oranje, 0.09, 0.02, -0.07, 1, 0.35, 1.5),
    deel(new BoxGeometry(0.05, 0.32, 0.14), zwart, -0.27, 0.42, 0, 1, 1, 1, 0, 0, -0.38),     // vleugels
    deel(new BoxGeometry(0.05, 0.32, 0.14), zwart, 0.27, 0.42, 0, 1, 1, 1, 0, 0, 0.38),
  ];
  return samen(l);
}

function yetiLijfGeo() {
  // de vacht net iets grijzer dan de sneeuw, anders zie je hem niet staan
  const vacht = 0xdde3e9, schaduw = 0xb4bfca, gezicht = 0x5a5452, donker = 0x241a19, wit = 0xffffff;
  const l = [
    deel(ruig(new IcosahedronGeometry(0.58, 2), 0.07, 11), vacht, 0, 1.25, 0, 1, 1.28, 0.86),   // lijf
    deel(ruig(new IcosahedronGeometry(0.4, 1), 0.08, 12), schaduw, 0, 0.95, -0.28, 1, 1, 0.5),   // buik iets grijzer
    deel(ruig(new IcosahedronGeometry(0.34, 1), 0.08, 13), vacht, 0, 2.05, -0.04),               // kop
    deel(new SphereGeometry(0.23, 12, 9), gezicht, 0, 2.0, -0.25, 1, 0.92, 0.55),               // gezicht
    deel(new SphereGeometry(0.055, 8, 6), wit, -0.085, 2.07, -0.36),                             // ogen
    deel(new SphereGeometry(0.055, 8, 6), wit, 0.085, 2.07, -0.36),
    deel(new SphereGeometry(0.028, 6, 5), donker, -0.085, 2.07, -0.405),
    deel(new SphereGeometry(0.028, 6, 5), donker, 0.085, 2.07, -0.405),
    deel(new BoxGeometry(0.12, 0.03, 0.03), donker, -0.09, 2.14, -0.37, 1, 1, 1, 0, 0, -0.35),  // wenkbrauwen
    deel(new BoxGeometry(0.12, 0.03, 0.03), donker, 0.09, 2.14, -0.37, 1, 1, 1, 0, 0, 0.35),
    deel(new BoxGeometry(0.22, 0.07, 0.04), donker, 0, 1.91, -0.37),                             // mond
    deel(new BoxGeometry(0.045, 0.05, 0.02), wit, -0.06, 1.93, -0.392),                          // tanden
    deel(new BoxGeometry(0.045, 0.05, 0.02), wit, 0.06, 1.93, -0.392),
    deel(ruig(new CylinderGeometry(0.17, 0.21, 0.72, 8, 2), 0.06, 14), vacht, -0.26, 0.42, 0),  // benen
    deel(ruig(new CylinderGeometry(0.17, 0.21, 0.72, 8, 2), 0.06, 15), vacht, 0.26, 0.42, 0),
    deel(new SphereGeometry(0.17, 10, 7), gezicht, -0.26, 0.07, -0.1, 1.25, 0.5, 1.8),           // voeten
    deel(new SphereGeometry(0.17, 10, 7), gezicht, 0.26, 0.07, -0.1, 1.25, 0.5, 1.8),
  ];
  return samen(l);
}
function yetiArmGeo(kant) {
  const vacht = 0xdde3e9, gezicht = 0x5a5452;
  // de arm hangt aan de schouder (0, 0, 0) naar beneden
  return samen([
    deel(ruig(new CylinderGeometry(0.13, 0.16, 0.95, 8, 3), 0.07, 20 + kant), vacht, 0, -0.47, 0),
    deel(new SphereGeometry(0.15, 10, 7), gezicht, 0, -1.0, -0.02, 1, 1.1, 0.9),
  ]);
}

function rendierGeo() {
  const bruin = 0x7b5236, donker = 0x5b3a25, licht = 0xcdb79a, room = 0xece2d2, gewei = 0xcbb08a, neus = 0x2b2522, hoef = 0x2a211c;
  const l = [
    deel(new SphereGeometry(0.4, 12, 9), bruin, 0, 1.05, 0, 0.72, 0.7, 1.45),            // lijf
    deel(new SphereGeometry(0.33, 10, 8), licht, 0, 0.93, 0.02, 0.62, 0.5, 1.25),        // buik
    deel(new CylinderGeometry(0.13, 0.19, 0.6, 8), bruin, 0, 1.38, -0.5, 1, 1, 1, -0.65, 0, 0),   // nek
    deel(new SphereGeometry(0.23, 10, 8), room, 0, 1.26, -0.5, 1, 1, 0.85),              // witte kraag
    deel(new SphereGeometry(0.16, 10, 8), bruin, 0, 1.64, -0.72, 0.82, 0.85, 1.45),      // kop
    deel(new SphereGeometry(0.05, 6, 5), neus, 0, 1.6, -0.94),                           // neus (geen rode)
    deel(new SphereGeometry(0.025, 6, 5), neus, -0.075, 1.69, -0.8),                     // ogen
    deel(new SphereGeometry(0.025, 6, 5), neus, 0.075, 1.69, -0.8),
    deel(new ConeGeometry(0.05, 0.14, 5), bruin, -0.12, 1.76, -0.62, 1, 1, 1, 0, 0, 0.9),   // oren
    deel(new ConeGeometry(0.05, 0.14, 5), bruin, 0.12, 1.76, -0.62, 1, 1, 1, 0, 0, -0.9),
    deel(new SphereGeometry(0.08, 6, 5), room, 0, 1.1, 0.58),                            // staartje
  ];
  // gewei: per kant een stang met drie takjes
  for (const k of [-1, 1]) {
    l.push(deel(new CylinderGeometry(0.022, 0.03, 0.55, 5), gewei, k * 0.15, 1.95, -0.62, 1, 1, 1, -0.35, 0, -k * 0.45));
    l.push(deel(new CylinderGeometry(0.016, 0.02, 0.25, 4), gewei, k * 0.24, 2.05, -0.78, 1, 1, 1, -1.1, 0, -k * 0.2));
    l.push(deel(new CylinderGeometry(0.016, 0.02, 0.22, 4), gewei, k * 0.3, 2.13, -0.6, 1, 1, 1, 0.2, 0, -k * 1.0));
    l.push(deel(new CylinderGeometry(0.014, 0.018, 0.2, 4), gewei, k * 0.22, 2.2, -0.52, 1, 1, 1, 0.5, 0, -k * 0.3));
  }
  // vier poten met hoefjes
  for (const [x, z] of [[-0.17, -0.42], [0.17, -0.42], [-0.17, 0.42], [0.17, 0.42]]) {
    l.push(deel(new CylinderGeometry(0.045, 0.055, 0.82, 6), donker, x, 0.45, z));
    l.push(deel(new CylinderGeometry(0.06, 0.06, 0.07, 6), hoef, x, 0.035, z));
  }
  return samen(l);
}

// Het ananashuisje (eigen ontwerp): een oranje ananas met ruitjes, een ronde houten deur met een kerstkrans,
// een rond raampje met warm licht en een groen plukje bladeren met sneeuw erop.
function ananasTextuur() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#f39a2c'; g.fillRect(0, 0, 256, 256);
  // ruitjes: schuine lijnen twee kanten op, met een stip in elk vakje
  g.strokeStyle = '#b8621a'; g.lineWidth = 7;
  for (let i = -256; i <= 512; i += 42) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
    g.beginPath(); g.moveTo(i, 256); g.lineTo(i + 256, 0); g.stroke();
  }
  g.fillStyle = '#ffc25a';
  for (let y = 0; y < 256; y += 42) for (let x = 0; x < 256; x += 42) { g.beginPath(); g.arc(x + 21, y + 21, 5, 0, Math.PI * 2); g.fill(); }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  t.repeat.set(3, 2); t.wrapS = t.wrapT = 1000;        // RepeatWrapping
  return t;
}
let ANANAS = null;
function ananasMaterialen() {
  if (ANANAS) return ANANAS;
  ANANAS = {
    schil: new MeshStandardMaterial({ map: ananasTextuur(), roughness: 0.72 }),
    kleur: new MeshStandardMaterial({ vertexColors: true, roughness: 0.65 }),
    raam: new MeshStandardMaterial({ color: 0xffe3a3, emissive: 0xffb54a, emissiveIntensity: 0.9, roughness: 0.3 }),
  };
  return ANANAS;
}
function ananasGroep() {
  const M = ananasMaterialen();
  const grp = new Group();
  const H = 3.4;                                                   // hoogte van de vrucht (bol, uitgerekt)
  const schil = new Mesh(new SphereGeometry(2.3, 24, 18), M.schil);
  schil.scale.set(1, H / 2.3, 1); schil.position.y = H * 0.92; schil.castShadow = true; schil.receiveShadow = true;
  grp.add(schil);
  const delen = [];
  // de deur aan de voorkant (−z), rond, van hout, met een ring en een kerstkrans
  delen.push(deel(new CylinderGeometry(0.85, 0.85, 0.16, 28), 0x8a5a33, 0, 1.05, -2.18, 1, 1, 1, Math.PI / 2, 0, 0));
  delen.push(deel(new TorusGeometry(0.9, 0.09, 8, 32), 0x5b3a22, 0, 1.05, -2.25));
  delen.push(deel(new SphereGeometry(0.07, 8, 6), 0xd9b25a, 0.5, 1.0, -2.3));             // deurknop
  delen.push(deel(new TorusGeometry(0.32, 0.08, 6, 20), 0x2f7a3d, 0, 1.38, -2.3));         // krans
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; delen.push(deel(new SphereGeometry(0.045, 6, 5), 0xd23b3b, Math.cos(a) * 0.32, 1.38 + Math.sin(a) * 0.32, -2.36)); }
  // een rond raampje rechtsboven, met een houten rand
  delen.push(deel(new TorusGeometry(0.42, 0.08, 8, 28), 0x5b3a22, 1.25, 3.35, -1.85, 1, 1, 1, 0, -0.55, 0));
  // het groene plukje: bladeren in een kring, schuin naar buiten, met sneeuw op de toppen
  const groen = [0x2f8a45, 0x3ea055, 0x267a3a];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2, schuin = 0.55 + (i % 2) * 0.25, lang = 1.5 + (i % 3) * 0.35;
    const x = Math.cos(a) * 0.35, z = Math.sin(a) * 0.35;
    delen.push(deel(new ConeGeometry(0.32, lang, 4), groen[i % 3], x + Math.cos(a) * lang * 0.25, H * 1.86 + lang * 0.4, z + Math.sin(a) * lang * 0.25,
      1, 1, 0.35, Math.sin(a) * schuin, -a + Math.PI / 2, -Math.cos(a) * schuin * 0));
  }
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * Math.PI * 2 + 0.4;
    delen.push(deel(new ConeGeometry(0.26, 1.9, 4), groen[(i + 1) % 3], Math.cos(a) * 0.12, H * 1.86 + 0.9, Math.sin(a) * 0.12, 1, 1, 0.4, Math.sin(a) * 0.2, -a, Math.cos(a) * 0.2));
  }
  delen.push(deel(new SphereGeometry(0.55, 10, 7), 0xf4f8fb, 0, H * 1.86 + 0.05, 0, 1.1, 0.35, 1.1));   // sneeuw bovenop
  // een paar plukjes sneeuw op de vrucht en een stoep voor de deur
  delen.push(deel(new SphereGeometry(0.7, 10, 7), 0xf4f8fb, -0.9, H * 1.72, -0.5, 1.2, 0.3, 1));
  delen.push(deel(new CylinderGeometry(1.1, 1.2, 0.18, 20), 0xb9c3cc, 0, 0.09, -2.55));
  const kleurMesh = new Mesh(samen(delen), M.kleur);
  kleurMesh.castShadow = true;
  grp.add(kleurMesh);
  const raam = new Mesh(new CylinderGeometry(0.38, 0.38, 0.1, 24), M.raam);
  raam.position.set(1.25, 3.35, -1.82); raam.rotation.set(Math.PI / 2, 0, 0.55); raam.rotation.order = 'YXZ'; raam.rotation.y = -0.55;
  grp.add(raam);
  grp.userData.straal = 2.5;
  return grp;
}

// ---------------------------------------------------------------- de dieren
export class Dieren {
  constructor(scene, dingen, grond, niveau) {
    this.scene = scene;
    this.dingen = dingen;
    this.grond = grond;
    this.niveau = niveau;
    this.mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0 });
    this.matVacht = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: true });
    this.geo = { pinguin: pinguinGeo(), yeti: yetiLijfGeo(), armL: yetiArmGeo(0), armR: yetiArmGeo(1), rendier: rendierGeo() };
    this.kolonies = []; this.yetis = []; this.kuddes = [];
    this.tijd = 0;
    this.gebeurd = [];
  }

  nieuw(zaad) {
    this.wisAlles();
    this.rnd = zaadRng((zaad ^ 0x5bd1e995) >>> 0);
    this.pinguinS = 330 + this.rnd() * 150;      // eerste pinguïns na ongeveer 400 meter
    this.yetiS = 750 + this.rnd() * 300;
    this.rendierS = 220 + this.rnd() * 120;
    this.ananasS = 560 + this.rnd() * 200;
  }

  wisAlles() {
    for (const k of this.kolonies) { for (const p of k.leden) this.scene.remove(p.obj); if (k.bord) this.scene.remove(k.bord); }
    for (const y of this.yetis) this.scene.remove(y.obj);
    for (const k of this.kuddes) for (const r of k.leden) this.scene.remove(r.obj);
    this.kolonies = []; this.yetis = []; this.kuddes = [];
  }

  // Is hier plek? Niet op een pipe, schans of rail, niet vlak voor een drop.
  vrijHier(s, x, r) {
    const d = this.dingen;
    if (d.vrijVanDrop(s - 30, s + 30, x, 20)) return false;
    for (const f of d.pipes) { if (s > f.s - 40 && s < f.sEind + 30 && Math.abs(x - (f.x + f.ax * (s - f.s))) < f.half + r) return false; }
    if (d.baanDichtbij(s, x, r + 4)) return false;                        // niet op de baan van de Kerstman
    for (let a = -10; a <= 10; a += 5) for (let b = -r; b <= r; b += r / 2) if (Math.abs(d.extra(x + b, -(s + a))) > 0.05) return false;
    for (const rl of d.rails) { if (s > rl.s - 25 && s < rl.sEind + 25 && Math.abs(x - (rl.x ?? x)) < 30) return false; }
    return true;
  }

  // ---------------- plaatsen, een stuk voor je uit
  genereer(tot) {
    const rnd = this.rnd;
    // boze pinguïns: een groepje vlak naast de hoofdlijn, met een bord ervoor
    while (this.pinguinS < tot) {
      const s = this.pinguinS, kant = rnd() < 0.5 ? -1 : 1;
      const x = midden(s) + kant * (11 + rnd() * 7);
      // geen plek voor de pinguïns of voor hun bord (62 meter ervoor): een stukje verder
      if (!this.vrijHier(s, x, 9) || !this.vrijHier(s - 62, midden(s - 62) + kant * 9, 3)) { this.pinguinS = s + 35; continue; }
      this.kolonie(s, x, kant);
      this.pinguinS = s + 650 + rnd() * 350;
    }
    // de yeti: aan de rand van het bos, een keer per 1000 tot 1400 meter
    while (this.yetiS < tot) {
      const s = this.yetiS, kant = rnd() < 0.5 ? -1 : 1;
      const x = midden(s) + kant * (34 + rnd() * 10);
      if (!this.vrijHier(s, x, 6)) { this.yetiS = s + 40; continue; }
      this.yeti(s, x, kant);
      this.yetiS = s + 1000 + rnd() * 400;
    }
    // rendieren: een kuddetje opzij van de piste
    while (this.rendierS < tot) {
      const s = this.rendierS, kant = rnd() < 0.5 ? -1 : 1;
      const x = midden(s) + kant * (26 + rnd() * 20);
      if (!this.vrijHier(s, x, 8)) { this.rendierS = s + 35; continue; }
      this.kudde(s, x, kant);
      this.rendierS = s + 420 + rnd() * 300;
    }
    // het ananashuisje: net buiten de paaltjes, goed te zien vanaf de piste
    while (this.ananasS < tot) {
      const s = this.ananasS, kant = rnd() < 0.5 ? -1 : 1;
      const x = midden(s) + kant * (74 + rnd() * 6);
      if (!this.vrijHier(s, x, 6)) { this.ananasS = s + 35; continue; }
      this.ananas(s, x);
      this.ananasS = s + 1700 + rnd() * 500;
    }
  }

  kolonie(s, x, kant) {
    const rnd = this.rnd, leden = [];
    const n = 5 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, r = 1 + rnd() * 4.5;
      const px = x + Math.cos(a) * r, pz = -(s + Math.sin(a) * r * 0.7);
      const obj = new Mesh(this.geo.pinguin, this.mat);
      obj.castShadow = true;
      const sc = 1.25 + rnd() * 0.3;                              // iets groter dan echt, dan zie je ze op tijd
      obj.scale.setScalar(sc);
      obj.position.set(px, this.grond(px, pz), pz);
      obj.rotation.y = Math.PI + (rnd() - 0.5) * 1.2;          // ze kijken de berg op, naar jou
      this.scene.add(obj);
      leden.push({ obj, x: px, z: pz, vx: 0, vz: 0, wacht: 0.15 + rnd() * 0.6, fase: rnd() * 6, glijd: 0, sc });
    }
    this.dingen.vrij(x, -s, 9);
    // het bord: 60 meter ervoor, aan dezelfde kant, naar je toe
    const bs = s - 62, bx = midden(bs) + kant * 9;
    const bord = maakBord(2.7, 1.45, '#ffd166', '#1d2430', [
      { t: 'PAS OP!', px: 92, kleur: '#1d2430', y: 0.33, x: 300 },
      { t: 'Boze pinguïns', px: 50, kleur: '#1d2430', y: 0.72, x: 300 },
    ], (g, w, h) => {
      // een gevarendriehoek met een uitroepteken
      g.fillStyle = '#d23b3b'; g.beginPath(); g.moveTo(85, 40); g.lineTo(150, h - 40); g.lineTo(20, h - 40); g.closePath(); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(85, 70); g.lineTo(128, h - 56); g.lineTo(42, h - 56); g.closePath(); g.fill();
      g.fillStyle = '#1d2430'; g.font = '900 74px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 85, h * 0.6);
    });
    bord.position.set(bx, hoogte(bx, -bs) - 0.1, -bs);
    bord.rotation.y = -valHoek(bx, -bs) + kant * 0.3;
    this.scene.add(bord);
    this.dingen.vrij(bx, -bs, 3);
    this.kolonies.push({ s, x, kant, leden, bord, aan: false, klaar: false, raak: false, dichtbij: false });
  }

  yeti(s, x, kant) {
    const grp = new Group();
    const lijf = new Mesh(this.geo.yeti, this.matVacht); lijf.castShadow = true; grp.add(lijf);
    const arms = [];
    for (const k of [-1, 1]) {
      const pivot = new Group(); pivot.position.set(k * 0.6, 1.62, -0.02);
      const arm = new Mesh(k < 0 ? this.geo.armL : this.geo.armR, this.matVacht); arm.castShadow = true;
      pivot.add(arm); grp.add(pivot); arms.push(pivot);
    }
    const z = -s;
    grp.position.set(x, this.grond(x, z), z);
    grp.rotation.y = kant > 0 ? -Math.PI / 2 : Math.PI / 2;     // hij kijkt naar de piste
    grp.scale.setScalar(1.35);                                     // ruim 3 meter: een echt monster
    this.scene.add(grp);
    this.dingen.vrij(x, z, 5);
    this.yetis.push({ s, x, z, kant, obj: grp, arms, fase: 'wacht', t: 0, vx: 0, vz: 0, houd: 0 });
  }

  kudde(s, x, kant) {
    const rnd = this.rnd, leden = [];
    const n = 3 + Math.floor(rnd() * 2);
    for (let i = 0; i < n; i++) {
      const px = x + (rnd() - 0.5) * 9, pz = -(s + (rnd() - 0.5) * 10);
      const obj = new Mesh(this.geo.rendier, this.mat);
      obj.castShadow = true;
      const sc = 0.85 + rnd() * 0.25;
      obj.scale.setScalar(sc);
      obj.position.set(px, this.grond(px, pz), pz);
      obj.rotation.y = rnd() * Math.PI * 2;
      this.scene.add(obj);
      leden.push({ obj, x: px, z: pz, vx: 0, vz: 0, vlucht: 0, fase: rnd() * 6, gesprongen: false, hoog: 1.9 * sc });
    }
    this.dingen.vrij(x, -s, 10);
    this.kuddes.push({ s, x, kant, leden, weg: false });
  }

  ananas(s, x) {
    const z = -s, grp = ananasGroep();
    let y = Infinity;
    for (const [ox, oz] of [[-2, -2], [2, -2], [-2, 2], [2, 2], [0, 0]]) y = Math.min(y, hoogte(x + ox, z + oz));
    grp.position.set(x, y - 0.05, z);
    // de deur naar de piste toe (en een beetje bergop, zodat je hem ziet aankomen)
    const naarPiste = Math.atan2(midden(s) - x, 0);
    grp.rotation.y = x > midden(s) ? -Math.PI / 2 - 0.5 : Math.PI / 2 + 0.5;
    void naarPiste;
    this.scene.add(grp);
    this.dingen.vrij(x, z, 8);
    // het telt als een huisje: je kunt ertegenaan rijden, en vinden geeft punten (spel.js)
    const o = { x, y, z, s, r: grp.userData.straal, groot: false, gevonden: false, obj: grp, ananas: true, klaar: true };
    this.dingen.hutten.push(o);
    this.dingen.items.push({ obj: grp, sEind: s + 30 });
  }

  // ---------------- elke frame: bewegen, en kijken of de rijder in de buurt is
  // R = de rijder (spel.js). actief = er wordt gereden (dan kunnen ze aanvallen). Geeft een lijst met gebeurtenissen.
  bijwerken(dt, R, actief, minder) {
    this.tijd += dt;
    const uit = this.gebeurd; uit.length = 0;
    const rs = -R.z, t = this.tijd;
    const gy = this.grond(R.x, R.z), boven = R.y - gy;
    const rvx = Math.sin(R.h) * R.v, rvz = -Math.cos(R.h) * R.v;
    // pinguïns
    for (const k of this.kolonies) {
      if (k.leden.length === 0) continue;
      const dz = rs - k.s;
      if (Math.abs(dz) > 260) continue;
      if (actief && !k.klaar && !k.aan && dz > -42 && dz < 4 && Math.abs(R.x - k.x) < 40 && R.val <= 0) { k.aan = true; uit.push({ soort: 'pinguin-aan', k }); }
      if (actief && !k.klaar && dz > 22) {
        k.klaar = true;
        if (k.aan && !k.raak) uit.push({ soort: 'pinguin-langs', k });
      }
      for (const p of k.leden) {
        if (k.aan && !k.klaar && !k.raak) {
          p.wacht -= dt;
          if (p.wacht <= 0) {
            // glijden op hun buik, naar waar jij zo meteen bent
            const tx = R.x + rvx * 0.35 - p.x, tz = R.z + rvz * 0.35 - p.z, d = Math.hypot(tx, tz) || 1;
            const sp = 9.5;
            p.vx += (tx / d * sp - p.vx) * Math.min(1, dt * 3); p.vz += (tz / d * sp - p.vz) * Math.min(1, dt * 3);
            p.glijd = Math.min(1, p.glijd + dt * 4);
          }
        } else {
          p.vx *= Math.exp(-dt * 1.5); p.vz *= Math.exp(-dt * 1.5);
          if (Math.hypot(p.vx, p.vz) < 0.6) p.glijd = Math.max(0, p.glijd - dt * 2);
        }
        p.x += p.vx * dt; p.z += p.vz * dt;
        const o = p.obj, sp = Math.hypot(p.vx, p.vz);
        o.position.set(p.x, this.grond(p.x, p.z) + p.glijd * 0.12 * p.sc, p.z);
        if (sp > 0.5) o.rotation.y = Math.atan2(-p.vx, -p.vz);
        // waggelen als ze staan, plat op hun buik als ze glijden
        o.rotation.order = 'YXZ';
        o.rotation.x = -p.glijd * 1.35;
        o.rotation.z = minder ? 0 : (1 - p.glijd) * Math.sin(t * 7 + p.fase) * 0.12;
        // raak? Alleen als jij laag bent (op de sneeuw of net erboven)
        if (actief && k.aan && !k.raak && p.glijd > 0.5 && R.val <= 0 && R.veilig <= 0 && !R.rail && boven < 0.9) {
          if (Math.hypot(p.x - R.x, p.z - R.z) < 0.8 * p.sc) { k.raak = true; uit.push({ soort: 'pinguin-raak', k }); }
        }
      }
    }
    // de yeti
    for (const y of this.yetis) {
      const dz = rs - y.s;
      if (Math.abs(dz) > 300) continue;
      const o = y.obj;
      if (y.fase === 'wacht') {
        o.position.y = this.grond(y.x, y.z) + (minder ? 0 : Math.abs(Math.sin(t * 1.6)) * 0.04);
        for (let i = 0; i < 2; i++) y.arms[i].rotation.x = Math.sin(t * 1.4 + i) * 0.15;
        if (actief && dz > -58 && dz < 2 && Math.abs(R.x - y.x) < 70 && R.val <= 0) { y.fase = 'ren'; y.t = 0; uit.push({ soort: 'yeti-ren', y }); }
      } else if (y.fase === 'ren') {
        y.t += dt;
        // hij rent naar de plek waar hij jou kan onderscheppen; vlak bij je springt hij recht op je af
        const dx0 = R.x - y.x, dz0 = R.z - y.z, dr0 = Math.hypot(dx0, dz0);
        // een monster: hij houdt jouw tempo bijna bij, en vlak bij je is hij nog net iets sneller
        const sp = dr0 < 10 ? Math.max(18, R.v * 1.05) : Math.max(15, R.v * 0.82);
        let tx = dx0, tz = dz0;
        if (dr0 >= 6) {
          // wanneer kan hij bij jou zijn? |jij + snelheid·t − yeti| = sp·t
          const a = rvx * rvx + rvz * rvz - sp * sp, b = 2 * (dx0 * rvx + dz0 * rvz), c = dr0 * dr0;
          let tr = -1;
          if (Math.abs(a) < 1e-3) { if (b < 0) tr = -c / b; }
          else {
            const disc = b * b - 4 * a * c;
            if (disc >= 0) {
              const q = Math.sqrt(disc), t1 = (-b - q) / (2 * a), t2 = (-b + q) / (2 * a);
              tr = t1 > 0 && (t2 <= 0 || t1 < t2) ? t1 : (t2 > 0 ? t2 : -1);
            }
          }
          // niet te halen: dan naar het punt waar jij het dichtst langs hem komt
          if (tr < 0) tr = Math.max(0, -(dx0 * rvx + dz0 * rvz) / (rvx * rvx + rvz * rvz || 1));
          tr = Math.min(tr, 4);
          tx = dx0 + rvx * tr; tz = dz0 + rvz * tr;
        }
        const d = Math.hypot(tx, tz) || 1;
        y.vx += (tx / d * sp - y.vx) * Math.min(1, dt * 4); y.vz += (tz / d * sp - y.vz) * Math.min(1, dt * 4);
        y.x += y.vx * dt; y.z += y.vz * dt;
        o.position.set(y.x, this.grond(y.x, y.z) + (minder ? 0 : Math.abs(Math.sin(y.t * 9)) * 0.22), y.z);
        o.rotation.y = Math.atan2(-y.vx, -y.vz);
        y.arms[0].rotation.x = Math.sin(y.t * 9) * 0.9; y.arms[1].rotation.x = -Math.sin(y.t * 9) * 0.9;
        const dr = Math.hypot(R.x - y.x, R.z - y.z);
        if (actief && dr < 2.4 && boven < 2.6 && R.val <= 0 && !R.rail) { y.fase = 'pak'; y.houd = 0; uit.push({ soort: 'yeti-pak', y }); }
        else if (dz > 25 || y.t > 7) { y.fase = 'boos'; y.t = 0; }
      } else if (y.fase === 'pak') {
        // armen omhoog: hij houdt je boven zijn kop
        y.houd += dt;
        y.vx *= Math.exp(-dt * 6); y.vz *= Math.exp(-dt * 6);
        y.x += y.vx * dt; y.z += y.vz * dt;
        o.position.set(y.x, this.grond(y.x, y.z), y.z);
        const op = Math.min(1, y.houd / 0.25);
        y.arms[0].rotation.x = y.arms[1].rotation.x = -Math.PI * 0.95 * op;
      } else if (y.fase === 'gooi' || y.fase === 'boos') {
        y.t += dt;
        y.vx *= Math.exp(-dt * 3); y.vz *= Math.exp(-dt * 3);
        y.x += y.vx * dt; y.z += y.vz * dt;
        o.position.set(y.x, this.grond(y.x, y.z) + (minder ? 0 : Math.abs(Math.sin(y.t * 5)) * 0.1), y.z);
        // zwaaien met zijn armen (blij als hij gegooid heeft, boos als je ontsnapt bent)
        y.arms[0].rotation.x = -2.4 + Math.sin(y.t * 8) * 0.5; y.arms[1].rotation.x = -2.4 - Math.sin(y.t * 8) * 0.5;
        if (y.t > 4) { y.fase = 'klaar'; }
      }
    }
    // rendieren
    for (const k of this.kuddes) {
      const dz = rs - k.s;
      if (Math.abs(dz) > 260) continue;
      for (const r of k.leden) {
        const dx = r.x - R.x, dzr = r.z - R.z, d = Math.hypot(dx, dzr);
        if (actief && r.vlucht <= 0 && d < 26 && R.val <= 0) {
          // weg van jou, naar buiten en een beetje bergaf
          const ux = Math.sign(r.x - midden(-r.z)) || 1;
          const nx = dx / (d || 1) * 0.5 + ux * 0.8, nz = dzr / (d || 1) * 0.3 - 0.35, nl = Math.hypot(nx, nz) || 1;
          r.vx = nx / nl * 9; r.vz = nz / nl * 9; r.vlucht = 3.2;
        }
        if (r.vlucht > 0) {
          r.vlucht -= dt;
          r.x += r.vx * dt; r.z += r.vz * dt;
          const sprong = minder ? 0 : Math.abs(Math.sin((3.2 - r.vlucht) * 7)) * 0.55;
          r.obj.position.set(r.x, this.grond(r.x, r.z) + sprong, r.z);
          r.obj.rotation.y = Math.atan2(-r.vx, -r.vz);
          r.obj.rotation.x = minder ? 0 : Math.cos((3.2 - r.vlucht) * 7) * 0.18;
        } else {
          r.obj.position.y = this.grond(r.x, r.z);
          r.obj.rotation.x = minder ? 0 : Math.sin(t * 0.8 + r.fase) * 0.04 - 0.05;
        }
        // eroverheen gesprongen?
        if (actief && !r.gesprongen && !R.grond && !R.rail && boven > 1.2 && d < 2.6 && R.y > r.obj.position.y + r.hoog * 0.85) {
          r.gesprongen = true; uit.push({ soort: 'rendier-sprong', r });
        }
      }
    }
    return uit;
  }

  // Waar houdt de yeti je vast? (boven zijn kop, een beetje voor hem)
  yetiHand(y, uit) {
    const o = y.obj, h = o.rotation.y;
    uit.x = y.x - Math.sin(h) * 0.35; uit.z = y.z - Math.cos(h) * 0.35;
    uit.y = o.position.y + 2.95 * o.scale.y;
    return uit;
  }
  yetiGooi(y) { y.fase = 'gooi'; y.t = 0; }

  ruimOp(sAchter) {
    this.kolonies = this.kolonies.filter((k) => {
      if (k.s > sAchter - 40) return true;
      for (const p of k.leden) this.scene.remove(p.obj);
      if (k.bord) { this.scene.remove(k.bord); k.bord.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
      return false;
    });
    this.yetis = this.yetis.filter((y) => { if (y.s > sAchter - 60 || y.fase === 'pak') return true; this.scene.remove(y.obj); return false; });
    this.kuddes = this.kuddes.filter((k) => { if (k.s > sAchter - 60) return true; for (const r of k.leden) this.scene.remove(r.obj); return false; });
  }
}
