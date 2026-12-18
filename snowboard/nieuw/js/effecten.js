// Poederrit 3D · effecten bij tricks en combo's: vonken, een spoor van sterretjes en een ring van licht in de sneeuw.
// Joost (18 dec 2026): "meerdere trucs achter elkaar ... special effects". Hoe hoger de combo, hoe feller de kleur.
// Alles met instancing (één tekenbeurt voor alle vonken) en alleen transform en kleur per vonk, zodat het licht blijft op een iPad.

import {
  InstancedMesh, IcosahedronGeometry, MeshBasicMaterial, Mesh, TorusGeometry, Color, Matrix4, Quaternion, Vector3,
  DynamicDrawUsage, AdditiveBlending
} from './motor.js?v=20261218c';
import { grond } from './wereld.js?v=20261218c';

// kleuren per combo: ×2 mint, ×3 goud, ×4 koraal met regenboog
export const COMBO_KLEUR = {
  1: [0xffffff, 0xdff6ff],
  2: [0x7ff0dc, 0x2fd1b8, 0xffffff],
  3: [0xffd166, 0xffb43c, 0xfff1c4],
  4: [0xff8d90, 0xffd166, 0x7ff0dc, 0x9db8ff, 0xffffff],
};

export class Effecten {
  constructor(scene, rustig) {
    this.scene = scene;
    this.rustig = !!rustig;                 // prefers-reduced-motion of lage kwaliteit: minder vonken
    this.max = 260;
    const geo = new IcosahedronGeometry(0.11, 0);
    this.mat = new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
    this.mesh = new InstancedMesh(geo, this.mat, this.max);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    const wit = new Color(0xffffff);
    for (let i = 0; i < this.max; i++) this.mesh.setColorAt(i, wit);
    scene.add(this.mesh);
    this.v = [];                            // levende vonken
    this.kleuren = {};
    for (const k of Object.keys(COMBO_KLEUR)) this.kleuren[k] = COMBO_KLEUR[k].map((c) => new Color(c));
    // ringen van licht op de sneeuw bij een grote landing
    this.ringen = [];
    this.ringGeo = new TorusGeometry(1, 0.06, 6, 40);
    this._m = new Matrix4(); this._q = new Quaternion(); this._p = new Vector3(); this._s = new Vector3();
    this._as = new Vector3(1, 0, 0); this._x = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.PI / 2);
  }

  kleurVan(niveau) { return this.kleuren[Math.max(1, Math.min(4, niveau | 0))]; }

  // Een uitbarsting van vonken rond (x, y, z). niveau = de combo.
  vonken(x, y, z, n, niveau, kracht = 1) {
    if (this.rustig) n = Math.ceil(n * 0.35);
    const kl = this.kleurVan(niveau);
    for (let i = 0; i < n && this.v.length < this.max; i++) {
      const a = Math.random() * Math.PI * 2, b = Math.random() * 0.9 + 0.2;
      const sp = (4 + Math.random() * 6) * kracht;
      this.v.push({
        x, y: y + 0.6, z,
        vx: Math.cos(a) * Math.cos(b) * sp, vy: Math.sin(b) * sp * 0.9 + 1.5, vz: Math.sin(a) * Math.cos(b) * sp,
        t: 0, leef: 0.55 + Math.random() * 0.5, groot: 0.7 + Math.random() * 0.9, kleur: kl[(Math.random() * kl.length) | 0], val: 9,
      });
    }
  }

  // Een paar sterretjes achter de rijder aan (zolang de combo hoog is en je in de lucht bent).
  spoor(x, y, z, niveau) {
    if (this.v.length >= this.max - 8) return;
    const kl = this.kleurVan(niveau), n = this.rustig ? 1 : 2;
    for (let i = 0; i < n; i++) {
      this.v.push({
        x: x + (Math.random() - 0.5) * 0.6, y: y + 0.3 + Math.random() * 0.9, z: z + (Math.random() - 0.5) * 0.6,
        vx: (Math.random() - 0.5) * 1.2, vy: Math.random() * 0.8, vz: (Math.random() - 0.5) * 1.2,
        t: 0, leef: 0.45 + Math.random() * 0.3, groot: 0.5 + Math.random() * 0.5, kleur: kl[(Math.random() * kl.length) | 0], val: 2,
      });
    }
  }

  // Een ring van licht die over de sneeuw uitdijt.
  ring(x, y, z, niveau) {
    if (this.ringen.length > 4) return;
    const kleur = this.kleurVan(niveau)[0];
    const mat = new MeshBasicMaterial({ color: kleur, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
    const m = new Mesh(this.ringGeo, mat);
    m.quaternion.copy(this._x);
    m.position.set(x, y + 0.15, z);
    m.scale.setScalar(0.5);
    this.scene.add(m);
    this.ringen.push({ m, t: 0, leef: this.rustig ? 0.45 : 0.7, groot: this.rustig ? 4 : 7 });
  }

  stap(dt) {
    const v = this.v;
    for (let i = v.length - 1; i >= 0; i--) {
      const d = v[i];
      d.t += dt;
      if (d.t >= d.leef) { v[i] = v[v.length - 1]; v.pop(); continue; }
      const rem = Math.exp(-2.4 * dt);
      d.vx *= rem; d.vz *= rem; d.vy = d.vy * rem - d.val * dt;
      d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      if (d.val > 3) { const g = grond(d.x, d.z) + 0.05; if (d.y < g) { d.y = g; d.vy *= -0.3; } }
    }
    const m = this.mesh;
    for (let i = 0; i < v.length; i++) {
      const d = v[i];
      const k = 1 - d.t / d.leef, sc = d.groot * (k < 0.4 ? k / 0.4 : 1);
      this._q.setFromAxisAngle(this._as, d.t * 9);
      this._p.set(d.x, d.y, d.z); this._s.set(sc, sc, sc);
      this._m.compose(this._p, this._q, this._s);
      m.setMatrixAt(i, this._m);
      m.setColorAt(i, d.kleur);
    }
    m.count = v.length;
    if (v.length) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    for (let i = this.ringen.length - 1; i >= 0; i--) {
      const r = this.ringen[i];
      r.t += dt;
      const k = r.t / r.leef;
      if (k >= 1) { this.scene.remove(r.m); r.m.material.dispose(); this.ringen.splice(i, 1); continue; }
      const e = 1 - (1 - k) * (1 - k);
      r.m.scale.setScalar(0.5 + r.groot * e);
      r.m.material.opacity = 0.9 * (1 - k);
    }
  }

  wis() {
    this.v.length = 0; this.mesh.count = 0;
    for (const r of this.ringen) { this.scene.remove(r.m); r.m.material.dispose(); }
    this.ringen.length = 0;
  }
}
