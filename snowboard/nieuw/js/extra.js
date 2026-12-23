// Poederrit 3D · extra's uit de winkel en de pestmunt van de klassenrit.
// Joost (18 dec 2026): "met muntjes ... een parachute kan kopen ... eenmalig inzetten of ... 3 keer ... langer blijft hangen"
// en "muntjes ... om hoger te kunnen springen. Of meer te kunnen springen."
// - Parachute: open hem in de lucht. Je zweeft langzaam naar beneden en landt altijd goed. Draaien en grabs kan, flips niet.
// - Springveren: één rit lang spring je hoger.
// - Luchtsprong: druk in de lucht nog een keer op Spring.
// Wat je hebt, staat alleen op dit apparaat, in een eigen sleutel (de munten blijven in de sleutel van de winkel).

import {
  Group, Mesh, SphereGeometry, CylinderGeometry, TorusGeometry, BufferAttribute, MeshLambertMaterial, MeshBasicMaterial,
  MeshStandardMaterial, Color, DoubleSide, AdditiveBlending, Vector3, Quaternion, mergeGeometries
} from './motor.js?v=20261218d';

const SLEUTEL = 'gv-poederrit2-extra-v1';
const MAX = 99;

// De extra's in de winkel. soort = wat je krijgt, n = hoeveel.
export const EXTRA = [
  { id: 'para1', soort: 'para', n: 1, naam: 'Parachute', prijs: 25, uitleg: 'Open hem in de lucht. Je zweeft lang en landt altijd goed.' },
  { id: 'para3', soort: 'para', n: 3, naam: '3 parachutes', prijs: 60, uitleg: 'Drie keer zweven. Goedkoper dan drie losse.' },
  { id: 'veren', soort: 'veren', n: 1, naam: 'Springveren', prijs: 20, uitleg: 'Een hele rit lang spring je hoger.' },
  { id: 'lucht5', soort: 'lucht', n: 5, naam: '5 luchtsprongen', prijs: 30, uitleg: 'Druk in de lucht nog een keer op Spring: je springt nog een keer.' },
];
const PER_ID = {};
EXTRA.forEach((e) => { PER_ID[e.id] = e; });
export const extraSpul = (id) => PER_ID[id];
// hoe je het noemt als je er zoveel hebt
export function aantalTekst(soort, n) {
  if (soort === 'para') return n === 1 ? '1 parachute' : n + ' parachutes';
  if (soort === 'veren') return n === 1 ? 'springveren voor 1 rit' : 'springveren voor ' + n + ' ritten';
  return n === 1 ? '1 luchtsprong' : n + ' luchtsprongen';
}

export function laadExtra() {
  const d = { para: 0, veren: 0, lucht: 0 };
  try {
    const r = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
    if (r && typeof r === 'object') for (const k of Object.keys(d)) if (Number.isFinite(r[k])) d[k] = Math.max(0, Math.min(MAX, Math.floor(r[k])));
  } catch (e) { /* geen opslag */ }
  return d;
}
export function bewaarExtra(d) { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch (e) { /* */ } }
export function koopExtra(d, e) { d[e.soort] = Math.min(MAX, (d[e.soort] || 0) + e.n); }

const easeUit = (t) => 1 - Math.pow(1 - t, 3);
const veer = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };   // even voorbij en terug

// ---------------------------------------------------------------- de parachute
// Een koepel van tien banen (koraal en wit) met lijnen naar je rug. Hij hangt boven je en volgt je richting.
const KOEPEL_Y = 4.3, KOEPEL_R = 2.35, KOEPEL_A = 1.02, PLAT = 0.72;
export class Parachute {
  constructor(scene) {
    this.groep = new Group();
    this.groep.visible = false;
    this.binnen = new Group();               // gaat open (schaal) en wiegt
    this.groep.add(this.binnen);
    // de koepel: een stuk bol, platter gemaakt, met banen in twee kleuren
    const geo = new SphereGeometry(KOEPEL_R, 30, 7, 0, Math.PI * 2, 0, KOEPEL_A).toNonIndexed();
    const pos = geo.getAttribute('position'), kl = new Float32Array(pos.count * 3);
    const a = new Color(0xff6f61), b = new Color(0xfff4e6), rand = new Color(0x2f8f86);
    for (let i = 0; i < pos.count; i += 3) {
      let cx = 0, cz = 0, cy = 0;
      for (let j = 0; j < 3; j++) { cx += pos.getX(i + j); cy += pos.getY(i + j); cz += pos.getZ(i + j); }
      const baan = Math.floor(((Math.atan2(cz, cx) + Math.PI) / (Math.PI * 2)) * 10) % 2;
      const onder = cy / 3 < KOEPEL_R * Math.cos(KOEPEL_A) + 0.16;
      const c = onder ? rand : baan ? a : b;
      for (let j = 0; j < 3; j++) { kl[(i + j) * 3] = c.r; kl[(i + j) * 3 + 1] = c.g; kl[(i + j) * 3 + 2] = c.b; }
    }
    geo.setAttribute('color', new BufferAttribute(kl, 3));
    geo.computeVertexNormals();
    this.koepel = new Mesh(geo, new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }));
    this.koepel.scale.set(1, PLAT, 1);
    this.koepel.position.y = KOEPEL_Y - KOEPEL_R * PLAT;
    this.koepel.castShadow = true;
    this.binnen.add(this.koepel);
    // de lijnen: van de rand van de koepel naar je rug
    const randY = this.koepel.position.y + KOEPEL_R * Math.cos(KOEPEL_A) * PLAT, randR = KOEPEL_R * Math.sin(KOEPEL_A);
    const tuig = new Vector3(0, 1.25, 0.08), stukken = [], q = new Quaternion(), op = new Vector3(0, 1, 0);
    for (let i = 0; i < 10; i++) {
      const hoek = (i / 10) * Math.PI * 2 + Math.PI / 10;
      const p = new Vector3(Math.cos(hoek) * randR, randY, Math.sin(hoek) * randR);
      const d = p.clone().sub(tuig), len = d.length();
      const c = new CylinderGeometry(0.014, 0.014, len, 3, 1);
      q.setFromUnitVectors(op, d.normalize());
      c.applyQuaternion(q);
      c.translate((p.x + tuig.x) / 2, (p.y + tuig.y) / 2, (p.z + tuig.z) / 2);
      stukken.push(c);
    }
    this.lijnen = new Mesh(mergeGeometries(stukken), new MeshBasicMaterial({ color: 0xece4d6 }));
    this.binnen.add(this.lijnen);
    scene.add(this.groep);
    this.aan = false; this.t = 0; this.dichtT = -1; this.winkel = false;
  }
  open() { this.aan = true; this.t = 0; this.dichtT = -1; this.groep.visible = true; }
  dicht() { if (this.aan) { this.aan = false; this.dichtT = 0; } }
  weg() { this.aan = false; this.dichtT = -1; this.winkel = false; this.groep.visible = false; }
  // in de winkel: open boven je snowboarder, als voorbeeld
  toonWinkel(aan) { this.winkel = aan; this.aan = aan; this.t = aan ? 1 : 0; this.dichtT = -1; this.groep.visible = aan; }
  // elke frame: volg de rijder (voeten op x, y, z; richting h)
  stap(dt, x, y, z, h, rustig) {
    if (!this.groep.visible) return;
    this.groep.position.set(x, y, z);
    this.groep.rotation.y = -h;
    if (this.aan) {
      this.t += dt;
      const s = rustig || this.winkel ? 1 : this.t < 0.5 ? Math.max(0.08, veer(Math.min(1, this.t / 0.5))) : 1;
      this.binnen.scale.set(s, Math.min(1, 0.4 + this.t * 2.4), s);
      this.binnen.position.y = 0;
      const w = rustig ? 0 : Math.sin(this.t * 1.8) * 0.05;
      this.binnen.rotation.set(w * 0.6 - 0.06, 0, w);
    } else if (this.dichtT >= 0) {
      // dicht: de koepel zakt in en valt achter je neer
      this.dichtT += dt;
      const k = Math.min(1, this.dichtT / 0.45), e = easeUit(k);
      this.binnen.scale.set(1 - e * 0.85, 1 - e * 0.9, 1 - e * 0.85);
      this.binnen.position.y = -e * 2.2;
      this.binnen.rotation.x = 0.4 * e;
      if (k >= 1) { this.dichtT = -1; this.groep.visible = false; }
    }
  }
}

// ---------------------------------------------------------------- de pestmunt (klassenrit)
// Paars, groter dan een gewone munt, met een lichtzuil erboven: zo zie je hem van ver aankomen.
// ---------------------------------------------------------------- de V's van het Vellesan (Missie Vellesan, ?letters=5)
// Zelfde opzet als de pestmunt, met een grote oranje V: zo zie je hem van ver aankomen.
export function maakLetters(scene) {
  const m = new PestMunten(scene), delen = [-1, 1].map((k) => {
    const c = new CylinderGeometry(0.3, 0.3, 2.5, 4, 1); c.rotateY(Math.PI / 4); c.rotateZ(-k * 0.42); c.translate(k * 0.52, 0, 0); return c;
  });
  const vorm = mergeGeometries(delen), mat = new MeshStandardMaterial({ color: 0xff8c00, emissive: 0xc25a00, emissiveIntensity: 0.9, roughness: 0.35 });
  m.matZuil.color.set(0xffb347); m.matZuil.opacity = 0.34;
  m.beeld = () => { const g = new Group(); g.add(new Mesh(vorm, mat)); g.scale.setScalar(1.7); return g; };
  return m;
}

export class PestMunten {
  constructor(scene) {
    this.scene = scene;
    this.lijst = [];
    this.geoMunt = new CylinderGeometry(0.75, 0.75, 0.16, 28);
    this.geoMunt.rotateX(Math.PI / 2);
    this.geoRand = new TorusGeometry(0.8, 0.07, 6, 28);
    this.geoKern = new SphereGeometry(0.3, 12, 8);
    this.geoZuil = new CylinderGeometry(0.35, 0.7, 18, 14, 1, true);
    this.geoZuil.translate(0, 9, 0);
    this.matMunt = new MeshStandardMaterial({ color: 0x8b4fe0, emissive: 0x4a1d9e, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.3 });
    this.matRand = new MeshBasicMaterial({ color: 0xf1e6ff });
    this.matKern = new MeshStandardMaterial({ color: 0xffffff, emissive: 0xcfd9ff, emissiveIntensity: 0.5, roughness: 0.6 });
    this.matZuil = new MeshBasicMaterial({ color: 0xb48cff, transparent: true, opacity: 0.22, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, toneMapped: false });
  }
  // een pestmunt op (x, y, z); s = afstand op de berg (om hem op te ruimen als je er voorbij bent)
  zet(x, y, z, s) {
    const g = new Group();
    const munt = this.beeld ? this.beeld() : new Group();
    if (!this.beeld) {
    munt.add(new Mesh(this.geoMunt, this.matMunt));
    munt.add(new Mesh(this.geoRand, this.matRand));
    // een sneeuwbal aan beide kanten: daar gooi je mee
    const k1 = new Mesh(this.geoKern, this.matKern); k1.position.z = 0.12; k1.scale.z = 0.35;
    const k2 = k1.clone(); k2.position.z = -0.12;
    munt.add(k1, k2);
    }
    munt.position.y = this.beeld ? 2.5 : 1.2;
    g.add(munt);
    const zuil = new Mesh(this.geoZuil, this.matZuil);
    zuil.position.y = 0.2;
    g.add(zuil);
    g.position.set(x, y, z);
    this.scene.add(g);
    this.lijst.push({ g, munt, x, y, z, s, t: Math.random() * 3 });
  }
  // pak een pestmunt binnen straal r; geeft het aantal terug
  pak(x, y, z, r) {
    let n = 0;
    for (let i = this.lijst.length - 1; i >= 0; i--) {
      const m = this.lijst[i];
      if (Math.hypot(m.x - x, m.z - z) < r && Math.abs(m.y + 1.2 - y) < 3.2) { this.weg(i); n++; }
    }
    return n;
  }
  weg(i) { const m = this.lijst[i]; this.scene.remove(m.g); this.lijst.splice(i, 1); }
  wis() { while (this.lijst.length) this.weg(this.lijst.length - 1); }
  // draaien en zweven; weg als je er al ver voorbij bent
  stap(dt, sNu, rustig) {
    for (let i = this.lijst.length - 1; i >= 0; i--) {
      const m = this.lijst[i];
      if (sNu > m.s + 25) { this.weg(i); continue; }
      m.t += dt;
      if (!rustig) { m.munt.rotation.y = m.t * 2.6; m.munt.position.y = (this.beeld ? 2.5 : 1.2) + Math.sin(m.t * 2.2) * 0.18; }
    }
  }
}
