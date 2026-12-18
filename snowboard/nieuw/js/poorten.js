// Poederrit 3D · de goed-of-fout-poorten: twee opblaasbare bogen naast elkaar op de piste.
// De ene boog is Goed (groen, vinkje), de andere Fout (koraalrood, kruis). Rijd door de boog van je keuze.
// Dit bestand maakt alleen het beeld en de beweging van de bogen; de vragen en de punten regelt spel.js.

import {
  Group, Mesh, MeshStandardMaterial, TubeGeometry, CatmullRomCurve3, Vector3, BoxGeometry,
  CylinderGeometry, CanvasTexture, SRGBColorSpace, BufferAttribute, InstancedMesh, DynamicDrawUsage,
  Matrix4, Quaternion, Color
} from './motor.js?v=20261218b';
import { grond } from './wereld.js?v=20261218b';

const B = 7.6;            // breedte van één boog, gemeten tussen het hart van de buizen
const H = 5.8;            // hoogte tot het hart van de bovenste buis
const RH = 1.7;           // straal van de afgeronde hoeken
const BUIS = 0.46;        // dikte van de buis
const TEKEN_Y = H + 2.3;  // hoogte van het grote teken (vinkje of kruis) boven de boog
export const BOOG_AF = B / 2 + BUIS + 2.2;    // afstand van het midden van het paar tot het midden van een boog (4,4 m tussen de bogen)
export const MIDDEN_VRIJ = 1.4;               // recht door het midden, tussen de bogen door: geen keuze
export const POORT_BREED = BOOG_AF + B / 2 + BUIS + 0.9;   // tot hier telt een keuze (halve breedte van het paar)

const glad = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
function terugveer(t) {                     // eerst iets te ver, dan terug: een boog die opgeblazen wordt
  if (t >= 1) return 1;
  const c = 1.9;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

// De vorm van een boog: twee rechte poten, afgeronde hoeken en een rechte bovenkant.
function boogGeo() {
  const r = B / 2;
  const pts = [];
  const lijn = (ax, ay, bx, by, n) => { for (let i = 0; i < n; i++) pts.push(new Vector3(ax + (bx - ax) * (i / n), ay + (by - ay) * (i / n), 0)); };
  const hoek = (cx, cy, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push(new Vector3(cx + Math.cos(a) * RH, cy + Math.sin(a) * RH, 0)); } };
  lijn(-r, -0.7, -r, H - RH, 6);
  hoek(-r + RH, H - RH, Math.PI, Math.PI / 2, 6);
  lijn(-r + RH, H, r - RH, H, 6);
  hoek(r - RH, H - RH, Math.PI / 2, 0, 6);
  lijn(r, H - RH, r, -0.7, 6);
  pts.push(new Vector3(r, -0.7, 0));
  const curve = new CatmullRomCurve3(pts, false, 'centripetal');
  const nT = 120, nR = 14;
  const g = new TubeGeometry(curve, nT, BUIS, nR, false);
  // naden: om de zoveel ringen iets donkerder, zoals bij een echte opblaasboog
  const n = g.attributes.position.count;
  const kl = new Float32Array(n * 3);
  for (let i = 0; i <= nT; i++) {
    const f = i % 8 === 0 ? 0.8 : 1;
    for (let j = 0; j <= nR; j++) {
      const k = i * (nR + 1) + j;
      kl[k * 3] = f; kl[k * 3 + 1] = f; kl[k * 3 + 2] = f;
    }
  }
  g.setAttribute('color', new BufferAttribute(kl, 3));
  return g;
}

// Het bord onder de bovenkant, met een groot vinkje of kruis en het woord.
function bordTextuur(goed, kleurDonker) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 192;
  const x = c.getContext('2d');
  x.fillStyle = kleurDonker;
  x.fillRect(0, 0, c.width, c.height);
  // dunne witte rand
  x.strokeStyle = 'rgba(255,255,255,.85)';
  x.lineWidth = 8;
  x.strokeRect(14, 14, c.width - 28, c.height - 28);
  // teken: vinkje of kruis, zelf getekend (geen lettertype nodig)
  x.strokeStyle = '#ffffff';
  x.lineWidth = 22; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath();
  const ox = 250, oy = 96;
  if (goed) { x.moveTo(ox - 52, oy + 2); x.lineTo(ox - 14, oy + 40); x.lineTo(ox + 56, oy - 42); }
  else { x.moveTo(ox - 42, oy - 42); x.lineTo(ox + 42, oy + 42); x.moveTo(ox + 42, oy - 42); x.lineTo(ox - 42, oy + 42); }
  x.stroke();
  x.fillStyle = '#ffffff';
  x.font = '800 118px Inter, "Segoe UI", system-ui, -apple-system, sans-serif';
  x.textBaseline = 'middle';
  x.fillText(goed ? 'GOED' : 'FOUT', 340, 102);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// Het grote ronde teken boven een boog: van ver te zien.
function tekenTextuur(goed, kleur) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = kleur;
  x.beginPath(); x.arc(128, 128, 124, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = 12;
  x.beginPath(); x.arc(128, 128, 108, 0, Math.PI * 2); x.stroke();
  x.lineWidth = 30; x.lineCap = 'round'; x.lineJoin = 'round';
  // De kap van een cilinder legt de textuur een kwartslag gedraaid neer: teken daarom gedraaid.
  x.setTransform(0, -1, 1, 0, 0, 256);
  x.beginPath();
  if (goed) { x.moveTo(70, 132); x.lineTo(110, 172); x.lineTo(190, 88); }
  else { x.moveTo(82, 82); x.lineTo(174, 174); x.moveTo(174, 82); x.lineTo(82, 174); }
  x.stroke();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export class Poorten {
  constructor(scene, renderer) {
    this.scene = scene;
    this.lijst = [];
    this.geo = boogGeo();
    const bw = B - 2 * 0.55, bh = 1.25;
    this.bordGeo = new BoxGeometry(bw, bh, 0.12);
    this.bordY = H - BUIS - 0.16 - bh / 2;
    this.voetGeo = new CylinderGeometry(0.66, 0.78, 0.34, 14);
    // rond bord met het teken; de voorkant (+y van de cilinder) draait naar de rijder toe
    this.tekenGeo = new CylinderGeometry(1.25, 1.25, 0.16, 36, 1);
    this.tekenGeo.rotateX(Math.PI / 2);
    this.steelGeo = new CylinderGeometry(0.07, 0.07, TEKEN_Y - H - 1.2, 8);
    const aniso = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
    const maak = (goed, kleur, licht, donker, gloed) => {
      const boog = new MeshStandardMaterial({ color: kleur, vertexColors: true, roughness: 0.38, metalness: 0.0, emissive: gloed, emissiveIntensity: 0.35 });
      const tex = bordTextuur(goed, donker);
      tex.anisotropy = aniso;
      const voor = new MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.42, roughness: 0.6 });
      const rand = new MeshStandardMaterial({ color: licht, roughness: 0.6 });
      const voet = new MeshStandardMaterial({ color: 0x24303a, roughness: 0.8 });
      const ttex = tekenTextuur(goed, donker);
      ttex.anisotropy = aniso;
      const tekenVoor = new MeshStandardMaterial({ map: ttex, emissiveMap: ttex, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.5 });
      // CylinderGeometry: zijkant, bovenkant, onderkant. Na rotateX wijst de bovenkant naar +z (naar de rijder).
      return { boog, bord: [rand, rand, rand, rand, voor, voor], voet, tex, teken: [rand, tekenVoor, tekenVoor] };
    };
    this.mat = {
      goed: maak(true, 0x27b374, 0x1f8f5c, '#178052', 0x0c4a2e),
      fout: maak(false, 0xec4d55, 0xc9373f, '#c22f38', 0x5a1216),
    };
    // confetti bij een goed antwoord: kleine kaartjes in de kleuren van de site
    this.confMax = 240;
    this.confMesh = new InstancedMesh(new BoxGeometry(0.24, 0.13, 0.012), new MeshStandardMaterial({ roughness: 0.45, metalness: 0.15, emissive: 0x1a1a1a }), this.confMax);
    this.confMesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.confMesh.frustumCulled = false;
    this.confMesh.count = 0;
    const wit = new Color(0xffffff);
    for (let i = 0; i < this.confMax; i++) this.confMesh.setColorAt(i, wit);
    scene.add(this.confMesh);
    this.conf = [];
    this.confKleuren = [0xff8d90, 0x2f8f86, 0xffd166, 0xffffff, 0x27b374, 0x7fd8ff].map((c) => new Color(c));
    this._m = new Matrix4(); this._q = new Quaternion(); this._v = new Vector3(); this._s = new Vector3(); this._a = new Vector3();

    // het lettertype kan later binnenkomen: dan het bord nog een keer tekenen
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        for (const [naam, m] of Object.entries(this.mat)) {
          const nieuw = bordTextuur(naam === 'goed', naam === 'goed' ? '#178052' : '#c22f38');
          m.tex.image = nieuw.image; m.tex.needsUpdate = true;
        }
      }).catch(() => {});
    }
  }

  // Een boog met bord en twee voeten.
  boog(soort) {
    const m = this.mat[soort];
    const g = new Group();
    const buis = new Mesh(this.geo, m.boog);
    buis.castShadow = true;
    g.add(buis);
    const bord = new Mesh(this.bordGeo, m.bord);
    bord.position.y = this.bordY;
    bord.castShadow = true;
    g.add(bord);
    for (const k of [-1, 1]) {
      const v = new Mesh(this.voetGeo, m.voet);
      v.position.set(k * B / 2, 0.05, 0);
      v.castShadow = true;
      g.add(v);
    }
    const teken = new Mesh(this.tekenGeo, m.teken);
    teken.position.y = TEKEN_Y;
    teken.castShadow = true;
    g.add(teken);
    const steel = new Mesh(this.steelGeo, m.voet);
    steel.position.y = H + BUIS + (TEKEN_Y - H - 1.2) / 2 - 0.05;
    g.add(steel);
    g.userData.buis = buis;
    g.userData.teken = teken;
    return g;
  }

  // Zet een paar neer. (x, z) is het midden, h de rijrichting. goedLinks: de Goed-boog staat links (gezien vanaf de rijder).
  maak(x, z, h, goedLinks) {
    const fx = Math.sin(h), fz = -Math.cos(h);        // vooruit (bergaf)
    const rx = Math.cos(h), rz = Math.sin(h);         // rechts
    const p = {
      x, z, h, fx, fz, rx, rz, goedLinks,
      t: 0, weg: -1, keuze: null, groep: new Group(), bogen: {},
    };
    for (const kant of [-1, 1]) {
      const soort = (kant < 0) === goedLinks ? 'goed' : 'fout';
      const b = this.boog(soort);
      const bx = x + rx * kant * BOOG_AF, bz = z + rz * kant * BOOG_AF;
      // de voeten staan op de grond; staat de ene poot hoger, dan zakt de andere iets dieper weg
      const y = Math.min(grond(bx - rx * B / 2, bz - rz * B / 2), grond(bx + rx * B / 2, bz + rz * B / 2), grond(bx, bz));
      b.position.set(bx - x, y, bz - z);
      p.bogen[soort] = b;
      p.groep.add(b);
    }
    p.groep.position.set(x, 0, z);
    p.groep.rotation.y = -h;
    p.groep.scale.set(1, 0.001, 1);
    this.scene.add(p.groep);
    this.lijst.push(p);
    return p;
  }

  // Na je keuze: de gekozen boog licht op, daarna lopen beide leeg.
  kies(p, soort) {
    p.keuze = soort;
    p.weg = 0;
  }

  // Zonder keuze voorbij: rustig leeg laten lopen.
  laatGaan(p) { if (p.weg < 0) p.weg = 0; }

  bijwerken(dt, rustig) {
    if (this.conf.length || this.confMesh.count) this.confettiStap(dt);
    for (let i = this.lijst.length - 1; i >= 0; i--) {
      const p = this.lijst[i];
      p.t += dt;
      if (p.weg < 0) {
        const s = rustig ? glad(p.t / 0.3) : terugveer(Math.min(1, p.t / 0.6));
        p.groep.scale.set(1, Math.max(0.001, s), 1);
        // klein wiebelen in de wind
        if (!rustig) for (const b of Object.values(p.bogen)) { b.rotation.z = Math.sin(p.t * 1.7 + b.position.x) * 0.012; b.userData.teken.position.y = TEKEN_Y + Math.sin(p.t * 2.2 + b.position.x) * 0.12; }
      } else {
        p.weg += dt;
        if (p.keuze) {
          const b = p.bogen[p.keuze];
          const flits = Math.max(0, 1 - p.weg / 0.5);
          b.scale.setScalar(1 + 0.12 * flits * Math.abs(Math.sin(p.weg * 24)));
        }
        const s = 1 - glad((p.weg - 0.35) / 0.55);
        p.groep.scale.set(1, Math.max(0.001, s), 1);
        if (p.weg > 0.95) {
          this.scene.remove(p.groep);
          this.lijst.splice(i, 1);
        }
      }
    }
  }

  // Een wolk confetti rond (x, y, z), die meevliegt met de rijder (richting h, snelheid v).
  confetti(x, y, z, h, v, n) {
    const fx = Math.sin(h), fz = -Math.cos(h);
    for (let i = 0; i < n; i++) {
      if (this.conf.length >= this.confMax) break;
      const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 5;
      const as = new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      this.conf.push({
        x: x + fx * (2 + Math.random() * 6) + (Math.random() - 0.5) * 3, y: y + Math.random() * 2, z: z + fz * (2 + Math.random() * 6) + (Math.random() - 0.5) * 3,
        vx: fx * v * 0.75 + Math.cos(a) * r, vy: 3 + Math.random() * 6, vz: fz * v * 0.75 + Math.sin(a) * r,
        as, hoek: Math.random() * 6, draai: 6 + Math.random() * 10, t: 0, leef: 1.4 + Math.random() * 0.8,
        kleur: this.confKleuren[Math.floor(Math.random() * this.confKleuren.length)], fase: Math.random() * 6,
      });
    }
  }

  confettiStap(dt) {
    const c = this.conf;
    for (let i = c.length - 1; i >= 0; i--) {
      const d = c[i];
      d.t += dt;
      if (d.t > d.leef) { c[i] = c[c.length - 1]; c.pop(); continue; }
      const rem = Math.exp(-1.7 * dt);
      d.vx *= rem; d.vz *= rem; d.vy = d.vy * Math.exp(-1.2 * dt) - 7 * dt;
      d.x += (d.vx + Math.sin(d.t * 7 + d.fase) * 0.8) * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      d.hoek += d.draai * dt;
      const g = grond(d.x, d.z) + 0.03;
      if (d.y < g) { d.y = g; d.vy = 0; d.vx *= 0.5; d.vz *= 0.5; d.draai *= 0.8; }
    }
    const m = this.confMesh;
    for (let i = 0; i < c.length; i++) {
      const d = c[i];
      const sc = d.t > d.leef - 0.35 ? Math.max(0.001, (d.leef - d.t) / 0.35) : 1;
      this._q.setFromAxisAngle(d.as, d.hoek);
      this._v.set(d.x, d.y, d.z); this._s.set(sc, sc, sc);
      this._m.compose(this._v, this._q, this._s);
      m.setMatrixAt(i, this._m);
      m.setColorAt(i, d.kleur);
    }
    m.count = c.length;
    if (c.length) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }

  wisAlles() {
    for (const p of this.lijst) this.scene.remove(p.groep);
    this.lijst.length = 0;
    this.conf.length = 0;
    this.confMesh.count = 0;
  }
}
