// Poederrit 3D · de slalom: poorten van twee vlaggen, om en om rood en blauw, en een finishboog.
// Dit bestand maakt het beeld en ziet of je door een poort rijdt. De vragen vooraf, de tijd en de punten regelt spel.js.
//
// Een poort: twee vlaggen (elk tussen twee paaltjes) met een opening van OPENING meter ertussen.
// Op de sneeuw ligt een gekleurde streep tussen de binnenste paaltjes: daar moet je doorheen.

import {
  BufferGeometry, BufferAttribute, CylinderGeometry, PlaneGeometry, BoxGeometry, TubeGeometry, CatmullRomCurve3,
  InstancedMesh, Mesh, Group, MeshStandardMaterial, MeshLambertMaterial, CanvasTexture, SRGBColorSpace,
  RepeatWrapping, DoubleSide, DynamicDrawUsage, Matrix4, Quaternion, Vector3, Color
} from './motor.js?v=20261215d';
import { grond } from './wereld.js?v=20261215d';

export const OPENING = 10;           // meter tussen de binnenste paaltjes
const PAAL_H = 1.95, PAAL_R = 0.032;
const VLAG_B = 1.25, VLAG_H = 0.82, VLAG_Y = 1.34;   // breedte, hoogte en hoogte van het midden van een vlag
const LIJN_B = 0.24;                 // breedte van de streep op de sneeuw
const MAX = 40;                      // zoveel poorten kan de baan hebben
const KLEUR = { rood: new Color(0xd8433b), blauw: new Color(0x2b63cf), grijs: new Color(0x9aa3a8) };
const FINISH_B = 18, FINISH_H = 6.4, FINISH_R = 2.2, FINISH_BUIS = 0.55;

const glad = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// Stof van een vlag: wit, met plooien en een donkerder zoom langs de paaltjes. De kleur komt per vlag erbij.
function stofTextuur() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 96;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 128, 96);
  for (let i = 0; i < 6; i++) {               // zachte plooien
    const px = 10 + i * 21 + (i % 2) * 4;
    const g = x.createLinearGradient(px - 9, 0, px + 9, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(px - 9, 0, 18, 96);
  }
  x.fillStyle = 'rgba(0,0,0,.20)'; x.fillRect(0, 0, 9, 96); x.fillRect(119, 0, 9, 96);   // zoom om de paaltjes
  x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(16, 40, 96, 9);                       // lichte band, zoals bij een wedstrijdvlag
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// Het bord van de finish: bosgroen met wit FINISH en zwart-witte blokjes aan beide kanten.
function finishTextuur() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#1f5f4e'; x.fillRect(0, 0, 1024, 128);
  const blok = 16;
  for (const ox of [0, 1024 - 8 * blok]) {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      x.fillStyle = (i + j) % 2 ? '#ffffff' : '#17201d';
      x.fillRect(ox + i * blok, j * blok, blok, blok);
    }
  }
  x.fillStyle = '#ffffff';
  x.font = '800 92px Inter, "Segoe UI", system-ui, -apple-system, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('FINISH', 512, 68);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// Zwart-wit geblokte lijn over de sneeuw.
function blokTextuur() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 32;
  const x = c.getContext('2d');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#f4f6f6' : '#1d2522'; x.fillRect(i * 16, j * 16, 16, 16); }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = RepeatWrapping;
  return t;
}

// De finishboog: een opblaasboog zoals de poorten, maar breder.
function boogGeo() {
  const r = FINISH_B / 2, RH = FINISH_R, H = FINISH_H;
  const pts = [];
  const lijn = (ax, ay, bx, by, n) => { for (let i = 0; i < n; i++) pts.push(new Vector3(ax + (bx - ax) * (i / n), ay + (by - ay) * (i / n), 0)); };
  const hoek = (cx, cy, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push(new Vector3(cx + Math.cos(a) * RH, cy + Math.sin(a) * RH, 0)); } };
  lijn(-r, -0.8, -r, H - RH, 6);
  hoek(-r + RH, H - RH, Math.PI, Math.PI / 2, 6);
  lijn(-r + RH, H, r - RH, H, 10);
  hoek(r - RH, H - RH, Math.PI / 2, 0, 6);
  lijn(r, H - RH, r, -0.8, 6);
  pts.push(new Vector3(r, -0.8, 0));
  const nT = 150, nR = 14;
  const g = new TubeGeometry(new CatmullRomCurve3(pts, false, 'centripetal'), nT, FINISH_BUIS, nR, false);
  const n = g.attributes.position.count, kl = new Float32Array(n * 3);
  for (let i = 0; i <= nT; i++) {
    const f = i % 8 === 0 ? 0.78 : 1;
    for (let j = 0; j <= nR; j++) { const k = i * (nR + 1) + j; kl[k * 3] = f; kl[k * 3 + 1] = f; kl[k * 3 + 2] = f; }
  }
  g.setAttribute('color', new BufferAttribute(kl, 3));
  return g;
}

export class Slalom {
  constructor(scene) {
    this.scene = scene;
    this.poorten = [];
    this.finish = null;
    this.volgende = 0;
    this.dVorig = null; this.lVorig = 0;
    this.t = 0;

    // paaltjes: 4 per poort
    const paalGeo = new CylinderGeometry(PAAL_R, PAAL_R, PAAL_H, 8);
    paalGeo.translate(0, PAAL_H / 2, 0);
    this.palen = new InstancedMesh(paalGeo, new MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.1 }), MAX * 4);
    // vlaggen: 2 per poort, licht bol in de wind; het scharnier zit bij het binnenste paaltje
    const vlagGeo = new PlaneGeometry(VLAG_B, VLAG_H, 8, 2);
    const p = vlagGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = (p.getX(i) + VLAG_B / 2) / VLAG_B;
      p.setZ(i, 0.07 * Math.sin(Math.PI * u));
    }
    vlagGeo.translate(VLAG_B / 2, 0, 0);
    vlagGeo.computeVertexNormals();
    this.vlaggen = new InstancedMesh(vlagGeo, new MeshStandardMaterial({ map: stofTextuur(), side: DoubleSide, roughness: 0.82 }), MAX * 2);
    for (const m of [this.palen, this.vlaggen]) {
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
      m.castShadow = true;
      m.count = 0;
      for (let i = 0; i < m.instanceMatrix.count; i++) m.setColorAt(i, KLEUR.rood);
      scene.add(m);
    }
    // strepen op de sneeuw: alle poorten samen in één vorm, met een kleur per hoekpunt
    this.lijnGeo = new BufferGeometry();
    this.lijnPos = new Float32Array(MAX * 18 * 3);
    this.lijnKleur = new Float32Array(MAX * 18 * 3);
    const idx = [];
    for (let g = 0; g < MAX; g++) for (let i = 0; i < 8; i++) { const a = g * 18 + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.lijnGeo.setIndex(idx);
    this.lijnGeo.setAttribute('position', new BufferAttribute(this.lijnPos, 3).setUsage(DynamicDrawUsage));
    this.lijnGeo.setAttribute('color', new BufferAttribute(this.lijnKleur, 3).setUsage(DynamicDrawUsage));
    this.lijnGeo.setDrawRange(0, 0);
    this.lijnMesh = new Mesh(this.lijnGeo, new MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.lijnMesh.frustumCulled = false;
    scene.add(this.lijnMesh);

    // finish: boog, bord en een geblokte lijn
    this.boogGeo = boogGeo();
    this.boogMat = new MeshStandardMaterial({ color: 0x2f8f86, vertexColors: true, roughness: 0.38, emissive: 0x0d3a36, emissiveIntensity: 0.3 });
    this.bordTex = finishTextuur();
    const rand = new MeshStandardMaterial({ color: 0x17473b, roughness: 0.6 });
    const voor = new MeshStandardMaterial({ map: this.bordTex, emissiveMap: this.bordTex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.6 });
    this.bordMat = [rand, rand, rand, rand, voor, voor];
    this.bordGeo = new BoxGeometry(FINISH_B - 2 * 0.8, 1.5, 0.14);
    this.blokTex = blokTextuur();
    this.blokMat = new MeshLambertMaterial({ map: this.blokTex, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { const nieuw = finishTextuur(); this.bordTex.image = nieuw.image; this.bordTex.needsUpdate = true; }).catch(() => {});
    }

    this._m = new Matrix4(); this._q = new Quaternion(); this._v = new Vector3(); this._s = new Vector3(1, 1, 1); this._y = new Vector3(0, 1, 0);
    this._c = new Color();
  }

  // De baan neerzetten. lijst: [{ x, z, fx, fz }] (midden van elke poort en de richting bergaf), finish: { x, z, fx, fz }.
  zet(lijst, finish) {
    this.wis();
    lijst.slice(0, MAX).forEach((p, i) => {
      const rx = -p.fz, rz = p.fx;                 // rechts, gezien vanaf de rijder
      this.poorten.push({ ...p, rx, rz, i, kleur: i % 2 ? 'blauw' : 'rood', status: 'wacht', t: 0, flap: 0, fase: i * 1.7 });
    });
    this.poorten.forEach((p) => this.zetLijn(p));
    this.lijnGeo.setDrawRange(0, this.poorten.length * 8 * 6);
    this.lijnGeo.attributes.position.needsUpdate = true; this.lijnGeo.attributes.color.needsUpdate = true;
    this.lijnGeo.computeBoundingSphere();
    this.palen.count = this.poorten.length * 4;
    this.vlaggen.count = this.poorten.length * 2;
    if (finish) this.maakFinish(finish);
    this.volgende = 0; this.dVorig = null;
    this.teken(0);
  }

  zetLijn(p) {
    const b = p.i * 18 * 3, kl = KLEUR[p.kleur];
    for (let i = 0; i <= 8; i++) {
      const l = -OPENING / 2 + (OPENING * i) / 8;
      for (let k = 0; k < 2; k++) {
        const f = (k ? 1 : -1) * LIJN_B / 2;
        const x = p.x + p.rx * l + p.fx * f, z = p.z + p.rz * l + p.fz * f;
        const o = b + (i * 2 + k) * 3;
        this.lijnPos[o] = x; this.lijnPos[o + 1] = grond(x, z) + 0.04; this.lijnPos[o + 2] = z;
        this.lijnKleur[o] = kl.r * 0.9 + 0.1; this.lijnKleur[o + 1] = kl.g * 0.9 + 0.1; this.lijnKleur[o + 2] = kl.b * 0.9 + 0.1;
      }
    }
  }

  maakFinish(f) {
    const rx = -f.fz, rz = f.fx;
    const g = new Group();
    const boog = new Mesh(this.boogGeo, this.boogMat);
    boog.castShadow = true;
    g.add(boog);
    const bord = new Mesh(this.bordGeo, this.bordMat);
    bord.position.y = FINISH_H - FINISH_BUIS - 0.95;   // geen schaduw: die viel als een brede blauwe band over de sneeuw
    g.add(bord);
    // de boog staat op het laagste punt van zijn twee voeten
    const y = Math.min(grond(f.x - rx * FINISH_B / 2, f.z - rz * FINISH_B / 2), grond(f.x + rx * FINISH_B / 2, f.z + rz * FINISH_B / 2), grond(f.x, f.z));
    g.position.set(f.x, y, f.z);
    g.rotation.y = Math.atan2(-rz, rx);
    this.scene.add(g);
    // geblokte lijn op de sneeuw, die de grond volgt
    const n = 12, pos = new Float32Array((n + 1) * 2 * 3), uv = new Float32Array((n + 1) * 2 * 2), id = [];
    for (let i = 0; i <= n; i++) {
      const l = -FINISH_B / 2 + (FINISH_B * i) / n;
      for (let k = 0; k < 2; k++) {
        const fo = (k ? 1 : -1) * 0.6, x = f.x + rx * l + f.fx * fo, z = f.z + rz * l + f.fz * fo, o = (i * 2 + k);
        pos[o * 3] = x; pos[o * 3 + 1] = grond(x, z) + 0.05; pos[o * 3 + 2] = z;
        uv[o * 2] = (i / n) * (FINISH_B / 1.2) / 2; uv[o * 2 + 1] = k;
      }
      if (i < n) { const a = i * 2; id.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const lg = new BufferGeometry();
    lg.setAttribute('position', new BufferAttribute(pos, 3)); lg.setAttribute('uv', new BufferAttribute(uv, 2)); lg.setIndex(id);
    lg.computeVertexNormals();
    const lijn = new Mesh(lg, this.blokMat);
    this.scene.add(lijn);
    this.finish = { ...f, rx, rz, groep: g, lijn, dVorig: null };
  }

  // Elke stap: ben je door de volgende poort (of de finish) gereden? Geeft { soort: 'goed' | 'mis' | 'finish', i } of null.
  stap(x, z) {
    const p = this.poorten[this.volgende];
    if (p) {
      const dx = x - p.x, dz = z - p.z;
      const d = dx * p.fx + dz * p.fz, l = dx * p.rx + dz * p.rz;
      let uit = null;
      if (this.dVorig !== null && this.dVorig < 0 && d >= 0) {
        const t = this.dVorig / (this.dVorig - d), lx = this.lVorig + (l - this.lVorig) * t;
        uit = { soort: Math.abs(lx) <= OPENING / 2 ? 'goed' : 'mis', i: p.i, l: lx };
        p.status = uit.soort; p.t = 0;
        if (uit.soort === 'goed') p.flap = 1;
        else this.kleurLijn(p, KLEUR.grijs);
        this.volgende++; this.dVorig = null;
        return uit;
      }
      this.dVorig = d; this.lVorig = l;
      return null;
    }
    const f = this.finish;
    if (!f) return null;
    const d = (x - f.x) * f.fx + (z - f.z) * f.fz;
    if (f.dVorig !== null && f.dVorig < 0 && d >= 0) { f.dVorig = d; return { soort: 'finish' }; }
    f.dVorig = d;
    return null;
  }

  kleurLijn(p, kl) {
    const b = p.i * 18 * 3;
    for (let i = 0; i < 18; i++) { const o = b + i * 3; this.lijnKleur[o] = kl.r; this.lijnKleur[o + 1] = kl.g; this.lijnKleur[o + 2] = kl.b; }
    this.lijnGeo.attributes.color.needsUpdate = true;
  }

  aantal() { return this.poorten.length; }

  bijwerken(dt, rustig) {
    if (!this.poorten.length) return;
    this.t += dt;
    this.teken(dt, rustig);
  }

  teken(dt, rustig) {
    const m = this._m, q = this._q, v = this._v;
    for (const p of this.poorten) {
      p.t += dt;
      if (p.flap > 0) p.flap = Math.max(0, p.flap - dt * 1.6);
      // kleur: de volgende poort licht zacht op, een gemiste wordt grijs
      const basis = KLEUR[p.kleur];
      let kl;
      if (p.status === 'mis') kl = this._c.copy(basis).lerp(KLEUR.grijs, glad(p.t / 0.4));
      else {
        const licht = (p.i === this.volgende && !rustig) ? 1 + 0.22 * (0.5 + 0.5 * Math.sin(this.t * 5)) : p.status === 'goed' ? 1 + 0.5 * p.flap : 1;
        kl = this._c.copy(basis).multiplyScalar(licht);
      }
      for (const k of [-1, 1]) {
        const binnen = OPENING / 2, buiten = OPENING / 2 + VLAG_B;
        const bx = p.x + p.rx * k * binnen, bz = p.z + p.rz * k * binnen;
        const ox = p.x + p.rx * k * buiten, oz = p.z + p.rz * k * buiten;
        const yb = grond(bx, bz), yo = grond(ox, oz);
        const j = p.i * 4 + (k < 0 ? 0 : 2);
        for (const [n, px, py, pz] of [[j, bx, yb, bz], [j + 1, ox, yo, oz]]) {
          this._s.set(1, 1, 1); v.set(px, py - 0.05, pz); q.identity();
          m.compose(v, q, this._s); this.palen.setMatrixAt(n, m); this.palen.setColorAt(n, kl);
        }
        // de vlag hangt tussen de twee paaltjes; wiebelt in de wind en zwaait na als je erlangs rijdt
        const wind = rustig ? 0 : 0.06 * Math.sin(this.t * 2.6 + p.fase + k) + 0.5 * p.flap * Math.sin(p.t * 16) * k;
        const hoek = Math.atan2(-p.rz * k, p.rx * k) + wind;
        q.setFromAxisAngle(this._y, hoek);
        v.set(bx, Math.max(yb, yo) - 0.05 + VLAG_Y, bz);
        m.compose(v, q, this._s);
        const nv = p.i * 2 + (k < 0 ? 0 : 1);
        this.vlaggen.setMatrixAt(nv, m); this.vlaggen.setColorAt(nv, kl);
      }
    }
    for (const msh of [this.palen, this.vlaggen]) { msh.instanceMatrix.needsUpdate = true; if (msh.instanceColor) msh.instanceColor.needsUpdate = true; }
  }

  wis() {
    this.poorten.length = 0;
    this.palen.count = 0; this.vlaggen.count = 0;
    this.lijnGeo.setDrawRange(0, 0);
    if (this.finish) {
      this.scene.remove(this.finish.groep); this.scene.remove(this.finish.lijn);
      this.finish.lijn.geometry.dispose();
      this.finish = null;
    }
    this.volgende = 0; this.dVorig = null;
  }
}
