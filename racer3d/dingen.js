// EduRacer 3D · dingen op de weg: auto's om te ontwijken, pionnen, munten, benzinevaatjes, overstekers,
// zebrapaden, schansen, de poorten van de poortenrace, het tankstation en de startboog.
// Alles volgt de toestand van de motor (racer.html). Afstanden in de motor zijn in rijstroken.

import * as T from './motor.js?v=20261218a';
import { BAAN, LENGTE, buigPunt, doek, vlekTextuur } from './wereld.js?v=20261220a';
import { maakAuto } from './autos.js?v=20261220a';

const klemN = (x) => Math.max(0, Math.min(1, x || 0));

const rnd = (a, b) => a + Math.random() * (b - a);
const BP = { x: 0, y: 0, hoek: 0 };

// Een pool: hergebruik 3D-voorwerpen voor de dingen van de motor.
class Pool {
  constructor(maak) { this.maak = maak; this.vrij = []; this.bij = new Map(); this.gezien = new Set(); }
  begin() { this.gezien.clear(); }
  pak(obj, ...args) {
    let v = this.bij.get(obj);
    if (!v) { v = this.vrij.pop() || this.maak(...args); this.bij.set(obj, v); v.nieuw = true; v.groep.visible = true; } else v.nieuw = false;
    this.gezien.add(obj); return v;
  }
  eind(magWeg) {
    for (const [obj, v] of this.bij) {
      if (this.gezien.has(obj)) continue;
      if (magWeg && !magWeg(v)) continue;
      this.bij.delete(obj); v.groep.visible = false; if (v.los) v.los(); this.vrij.push(v);
    }
  }
}

// Zet een voorwerp op de weg: x in meter, d in rijstroken, met de buiging van de wereld.
export function plaats(obj, x, y, z) {
  buigPunt(z, BP);
  obj.position.set(x + BP.x, y + BP.y, z);
  return BP.hoek;
}

export class Dingen {
  constructor(scene, L, tekst, fx) {
    this.scene = scene; this.L = L; this.tekst = tekst; this.fx = fx;
    this.helft = L * BAAN / 2;
    this.maakMaterialen();
    this.autos = {};
    this.pionnen = new Pool(() => this.maakPion());
    this.vaatjes = new Pool(() => this.maakVaatje());
    this.mensen = new Pool(() => this.maakMens());
    this.zebras = new Pool(() => this.maakZebra());
    this.schansen = new Pool(() => this.maakSchans());
    this.poortRijen = new Pool(() => this.maakPoortRij());
    this.maakMunten(); this.maakTankstation(); this.maakStartboog();
  }

  laneX(baan) { return (baan + 0.5 - this.L / 2) * BAAN; }

  maakMaterialen() {
    const pionTex = doek(64, 128, (g, w, h) => { g.fillStyle = '#ff6a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f7f7f2'; g.fillRect(0, h * 0.3, w, h * 0.16); g.fillRect(0, h * 0.58, w, h * 0.12); });
    // 's nachts gloeien de reflecterende banden en een beetje oranje (in het donker zie je de pion anders niet)
    const pionGloed = doek(64, 128, (g, w, h) => { g.fillStyle = '#5a2200'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, h * 0.3, w, h * 0.16); g.fillRect(0, h * 0.58, w, h * 0.12); });
    this.mPion = new T.MeshStandardMaterial({ map: pionTex, roughness: 0.55, emissive: 0xffffff, emissiveMap: pionGloed, emissiveIntensity: 0 });
    this.mPionLamp = new T.MeshStandardMaterial({ color: 0xffb020, emissive: 0xffa21a, emissiveIntensity: 0, roughness: 0.4 });
    this.mZwart = new T.MeshStandardMaterial({ color: 0x24262b, roughness: 0.7 });
    this.mWit = new T.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.6 });
    const vaatTex = doek(256, 128, (g, w, h) => {
      g.fillStyle = '#18a558'; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,0.18)'; for (let y of [0.22, 0.78]) g.fillRect(0, h * y - 4, w, 8);
      g.fillStyle = '#ffffff'; g.beginPath(); const cx = w * 0.5, cy = h * 0.52;
      g.moveTo(cx, cy - 30); g.quadraticCurveTo(cx + 26, cy + 2, cx + 18, cy + 16); g.arc(cx, cy + 12, 19, 0.2, Math.PI - 0.2); g.quadraticCurveTo(cx - 26, cy + 2, cx, cy - 30); g.fill();
    });
    this.mVaat = new T.MeshStandardMaterial({ map: vaatTex, roughness: 0.35, metalness: 0.4, emissive: 0x0a5a2a, emissiveIntensity: 0.25 });
    this.mGloed = (kl) => new T.MeshBasicMaterial({ map: vlekTextuur('rgba(255,255,255,1)'), color: kl, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false });
    const zebra = doek(512, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#f6f3ea'; const n = Math.round(this.L * 2.3); for (let i = 0; i < n; i++) g.fillRect((i + 0.2) * w / n, 0, w / n * 0.58, h); });
    this.mZebra = new T.MeshStandardMaterial({ map: zebra, transparent: true, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const schansTop = doek(128, 256, (g, w, h) => {
      g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d1d22';
      for (let i = -1; i < 6; i++) { const y = i * 48; g.beginPath(); g.moveTo(0, y + 40); g.lineTo(w / 2, y); g.lineTo(w, y + 40); g.lineTo(w, y + 64); g.lineTo(w / 2, y + 24); g.lineTo(0, y + 64); g.closePath(); g.fill(); }
    });
    this.mSchans = new T.MeshStandardMaterial({ map: schansTop, roughness: 0.5, metalness: 0.1 });
    this.mSchansZij = new T.MeshStandardMaterial({ color: 0x2c3e66, roughness: 0.6, metalness: 0.3 });
    this.mRand = new T.MeshStandardMaterial({ color: 0x7ff7ff, emissive: 0x38e8ff, emissiveIntensity: 2.4 });
    this.huid = [0xf1c7a5, 0xd9a47c, 0xa8714a, 0x7a4b2e, 0xf4d3b8];
  }

  // Maak in het menu van elk ding er alvast een en laat de shaders klaarzetten. Dan hapert het spel niet
  // als de eerste jeep of het eerste busje in beeld komt.
  opwarmen(renderer, camera) {
    const pools = ['compact', 'sedan', 'jeep', 'busje', 'taxi'].map((m) => this.autoPool(m))
      .concat([this.pionnen, this.vaatjes, this.mensen, this.zebras, this.schansen, this.poortRijen]);
    const nieuw = [];
    for (const p of pools) if (!p.vrij.length && !p.bij.size) { const v = p.maak(); p.vrij.push(v); nieuw.push(v); }
    for (const v of nieuw) { v.groep.visible = true; v.groep.position.set(0, -60, 60); if (v.lampen) v.lampen.forEach((l) => { l.visible = true; }); }
    const klaar = () => { for (const v of nieuw) { if (v.lampen) v.lampen.forEach((l) => { l.visible = false; }); if (!this.inGebruik(v)) v.groep.visible = false; } };
    // met KHR_parallel_shader_compile kan het op de achtergrond; anders in één keer, nu we nog in het menu zijn
    try {
      if (renderer.extensions.has('KHR_parallel_shader_compile')) renderer.compileAsync(this.scene, camera).then(klaar, klaar);
      else { renderer.compile(this.scene, camera); klaar(); }
    } catch (e) { klaar(); }
  }
  inGebruik(v) {
    for (const p of [...Object.values(this.autos), this.pionnen, this.vaatjes, this.mensen, this.zebras, this.schansen, this.poortRijen]) {
      for (const w of p.bij.values()) if (w === v) return true;
    }
    return false;
  }

  // ---- auto's om te ontwijken: per model een pool ----
  autoPool(model) {
    if (!this.autos[model]) this.autos[model] = new Pool(() => {
      const a = maakAuto(model, { basis: '#9ca3af' }, { speler: false, samen: true });
      this.scene.add(a.groep);
      const lak = a.lakken[0];
      const knip = []; a.lijf.traverse((o) => { if (o.isMesh && o.material && o.material.emissive && o.material.color && o.material.color.getHex() === 0xffa23a) knip.push(o); });
      // eigen materiaal voor de knipperlichten, zodat ze los kunnen knipperen
      const km = knip.length ? knip[0].material.clone() : null; knip.forEach((o) => { o.material = km; });
      return { groep: a.groep, auto: a, lak, knip: km, fysica: null };
    });
    return this.autos[model];
  }
  maakPion() {
    const g = new T.Group(), kegels = [], lampen = [];
    for (let i = 0; i < 2; i++) {
      const k = new T.Group();
      const c = new T.Mesh(new T.ConeGeometry(0.32, 0.95, 14, 1, true), this.mPion); c.position.y = 0.52; k.add(c);
      const v = new T.Mesh(new T.BoxGeometry(0.72, 0.07, 0.72), this.mZwart); v.position.y = 0.035; k.add(v);
      const l = new T.Mesh(new T.SphereGeometry(0.085, 10, 8), this.mPionLamp); l.position.y = 1.03; l.visible = false; k.add(l); lampen.push(l);
      g.add(k); kegels.push(k);
    }
    this.scene.add(g);
    return { groep: g, kegels, lampen, fysica: null };
  }
  maakVaatje() {
    const g = new T.Group();
    const v = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 1.0, 18), this.mVaat); v.position.y = 0.6; g.add(v);
    const ring = new T.Mesh(new T.TorusGeometry(0.43, 0.04, 6, 18), this.mZwart); ring.rotation.x = Math.PI / 2; ring.position.y = 1.1; g.add(ring);
    const gl = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), this.mGloed(0x3dff8a)); gl.rotation.x = -Math.PI / 2; gl.position.y = 0.05; g.add(gl);
    this.scene.add(g);
    return { groep: g, vat: v, gloed: gl };
  }
  maakMens() {
    const g = new T.Group(), lijf = new T.Group(); g.add(lijf);
    const shirt = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
    const broek = new T.MeshStandardMaterial({ color: 0x2f3b55, roughness: 0.85 });
    const huid = new T.MeshStandardMaterial({ color: 0xf1c7a5, roughness: 0.7 });
    const haar = new T.MeshStandardMaterial({ color: 0x2b1a10, roughness: 0.85 });
    const romp = new T.Mesh(new T.CapsuleGeometry(0.22, 0.42, 4, 10), shirt); romp.position.y = 1.12; lijf.add(romp);
    const hoofd = new T.Mesh(new T.SphereGeometry(0.19, 14, 10), huid); hoofd.position.y = 1.62; lijf.add(hoofd);
    const kap = new T.Mesh(new T.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), haar); kap.position.y = 1.65; kap.rotation.x = -0.2; lijf.add(kap);
    const been = (x) => { const p = new T.Group(); p.position.set(x, 0.78, 0); const b = new T.Mesh(new T.CapsuleGeometry(0.085, 0.55, 3, 8), broek); b.position.y = -0.36; p.add(b); lijf.add(p); return p; };
    const arm = (x) => { const p = new T.Group(); p.position.set(x, 1.38, 0); const b = new T.Mesh(new T.CapsuleGeometry(0.065, 0.45, 3, 8), shirt); b.position.y = -0.27; p.add(b); const h = new T.Mesh(new T.SphereGeometry(0.075, 8, 6), huid); h.position.y = -0.55; p.add(h); lijf.add(p); return p; };
    const delen = { benen: [been(-0.11), been(0.11)], armen: [arm(-0.3), arm(0.3)] };
    const sch = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: vlekTextuur('rgba(0,0,0,0.5)'), transparent: true, depthWrite: false }));
    sch.rotation.x = -Math.PI / 2; sch.position.y = 0.03; g.add(sch);
    this.scene.add(g);
    return { groep: g, lijf, delen, shirt, huid, haar, sch };
  }
  maakZebra() {
    const m = new T.Mesh(new T.PlaneGeometry(this.L * BAAN - 0.4, 2.6), this.mZebra);
    m.rotation.x = -Math.PI / 2; m.renderOrder = 1; this.scene.add(m);
    return { groep: m };
  }
  maakSchans() {
    // wig: 2,7 breed, 2,8 lang, achteraan 0,95 hoog
    const b = 2.7, l = 2.8, h = 0.95, g = new T.Group();
    const vorm = new T.Shape(); vorm.moveTo(0, 0); vorm.lineTo(l, 0); vorm.lineTo(l, h); vorm.closePath();
    const geo = new T.ExtrudeGeometry(vorm, { depth: b, bevelEnabled: false });
    geo.translate(0, 0, -b / 2); geo.rotateY(Math.PI / 2);       // x (oplopend) wordt -z
    const zij = new T.Mesh(geo, this.mSchansZij); g.add(zij);
    // bovenvlak met pijlen
    const lengte = Math.hypot(l, h), top = new T.Mesh(new T.PlaneGeometry(b, lengte), this.mSchans);
    top.rotation.x = -Math.PI / 2 + Math.atan2(h, l); top.position.set(0, h / 2 + 0.012, -l / 2); g.add(top);
    const rand = new T.Mesh(new T.BoxGeometry(b, 0.08, 0.08), this.mRand); rand.position.set(0, h + 0.02, -l); g.add(rand);
    for (const k of [-1, 1]) { const r2 = new T.Mesh(new T.BoxGeometry(0.06, 0.06, lengte), this.mRand); r2.position.set(k * b / 2, h / 2 + 0.03, -l / 2); r2.rotation.x = Math.atan2(h, l); g.add(r2); }
    this.scene.add(g);
    return { groep: g, lengte: l, hoogte: h };
  }
  maakPoortRij() {
    const g = new T.Group(), poorten = [];
    for (let i = 0; i < 7; i++) {
      const p = new T.Group();
      const paalMat = new T.MeshStandardMaterial({ color: 0x173a31, roughness: 0.5 });
      for (const k of [-1, 1]) { const paal = new T.Mesh(new T.BoxGeometry(0.16, 4.1, 0.16), paalMat); paal.position.set(k * 1.5, 2.05, 0); p.add(paal); }
      const bordMat = new T.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.45, emissive: 0xffffff, emissiveIntensity: 0.12 });
      const bord = new T.Mesh(new T.BoxGeometry(3.12, 1.9, 0.14), bordMat); bord.position.y = 3.25; p.add(bord);
      const rand = new T.Mesh(new T.BoxGeometry(3.2, 1.98, 0.1), paalMat); rand.position.set(0, 3.25, -0.03); p.add(rand);
      const t = this.tekst.maak({ maat: 0.5, breed: 2.8, kleur: 0x173a31 }); t.position.set(0, 3.25, 0.09); p.add(t);
      g.add(p); poorten.push({ groep: p, bordMat, tekst: t, inhoud: null });
    }
    this.scene.add(g);
    return { groep: g, poorten };
  }
  maakMunten() {
    const muntTex = doek(128, 128, (g, w, h) => {
      const gr = g.createRadialGradient(w * 0.4, h * 0.35, 4, w / 2, h / 2, w / 2);
      gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.6, '#ffc928'); gr.addColorStop(1, '#d99a10');
      g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(160,100,0,0.6)'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 12, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#b97800'; g.font = '900 64px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('€', w / 2, h / 2 + 4);
    });
    const vlak = new T.MeshStandardMaterial({ map: muntTex, metalness: 0.55, roughness: 0.28, emissive: 0xffb300, emissiveIntensity: 0.35 });
    const rand = new T.MeshStandardMaterial({ color: 0xffc928, metalness: 0.8, roughness: 0.25, emissive: 0xffaa00, emissiveIntensity: 0.3 });
    const geo = new T.CylinderGeometry(0.42, 0.42, 0.1, 24); geo.rotateX(Math.PI / 2);
    this.munten = new T.InstancedMesh(geo, [rand, vlak, vlak], 80);
    this.munten.instanceMatrix.setUsage(T.DynamicDrawUsage); this.munten.frustumCulled = false; this.munten.count = 0;
    this.scene.add(this.munten);
    this._m = new T.Matrix4(); this._q = new T.Quaternion(); this._e = new T.Euler(); this._p = new T.Vector3(); this._s = new T.Vector3(1, 1, 1);
  }
  maakTankstation() {
    const g = new T.Group();
    const wit = new T.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.6 });
    const groen = new T.MeshStandardMaterial({ color: 0x1f5f4e, roughness: 0.5 });
    const koraal = new T.MeshStandardMaterial({ color: 0xff8d90, roughness: 0.5, emissive: 0xff5a60, emissiveIntensity: 0.4 });
    const licht = new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d8, emissiveIntensity: 2.2 });
    const dak = new T.Mesh(new T.BoxGeometry(12, 0.7, 9), wit); dak.position.set(0, 5.2, 0); g.add(dak);
    const band = new T.Mesh(new T.BoxGeometry(12.1, 0.32, 9.1), koraal); band.position.set(0, 5.05, 0); g.add(band);
    const onder = new T.Mesh(new T.PlaneGeometry(11, 8), licht); onder.rotation.x = Math.PI / 2; onder.position.set(0, 4.84, 0); g.add(onder);
    for (const x of [-4.8, 4.8]) for (const z of [-3.6, 3.6]) { const p = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 4.9, 10), wit); p.position.set(x, 2.45, z); g.add(p); }
    for (const z of [-2, 2]) {
      const eiland = new T.Mesh(new T.BoxGeometry(1.4, 0.25, 3.4), wit); eiland.position.set(0, 0.12, z); g.add(eiland);
      const pomp = new T.Mesh(new T.BoxGeometry(0.8, 1.7, 0.6), groen); pomp.position.set(0, 1.1, z); g.add(pomp);
      const scherm = new T.Mesh(new T.PlaneGeometry(0.5, 0.35), new T.MeshStandardMaterial({ color: 0x0b1a14, emissive: 0x7cffb2, emissiveIntensity: 0.9 }));
      scherm.position.set(-0.41, 1.45, z); scherm.rotation.y = -Math.PI / 2; g.add(scherm);
    }
    const winkel = new T.Mesh(new T.BoxGeometry(7, 3.6, 5), wit); winkel.position.set(9.5, 1.8, 2); g.add(winkel);
    const raam = new T.Mesh(new T.PlaneGeometry(5.6, 1.8), new T.MeshStandardMaterial({ color: 0x2b4a5a, roughness: 0.05, metalness: 0.6, emissive: 0xffe2a8, emissiveIntensity: 0.25 }));
    raam.position.set(5.99, 1.7, 2); raam.rotation.y = -Math.PI / 2; g.add(raam);
    const paal = new T.Mesh(new T.BoxGeometry(0.4, 8, 0.4), groen); paal.position.set(-6.2, 4, -6); g.add(paal);
    const bord = new T.Mesh(new T.BoxGeometry(0.5, 2.6, 2.6), groen); bord.position.set(-6.2, 8.6, -6); g.add(bord);
    const t = this.tekst.maak({ maat: 0.72, breed: 2.4, kleur: 0xffffff, dik: true }); t.position.set(-6.47, 8.95, -6); t.rotation.y = -Math.PI / 2; g.add(t);
    this.tekst.zet(t, 'TANK');
    const pomp = this.tekst.maak({ maat: 0.9, breed: 2.4, kleur: 0xff8d90, dik: true }); pomp.position.set(-6.47, 8.0, -6); pomp.rotation.y = -Math.PI / 2; g.add(pomp);
    this.tekst.zet(pomp, 'STOP');
    g.visible = false; this.scene.add(g); this.tank = g;
  }
  maakStartboog() {
    const g = new T.Group(), w = this.L * BAAN + 2.2;
    const mat = new T.MeshStandardMaterial({ color: 0x173a31, roughness: 0.45, metalness: 0.3 });
    for (const k of [-1, 1]) { const p = new T.Mesh(new T.BoxGeometry(0.5, 6.2, 0.5), mat); p.position.set(k * w / 2, 3.1, 0); g.add(p); }
    const balk = new T.Mesh(new T.BoxGeometry(w + 0.5, 1.3, 0.5), mat); balk.position.y = 6.4; g.add(balk);
    const t = this.tekst.maak({ maat: 0.95, breed: w, kleur: 0xffffff, dik: true }); t.position.set(-w * 0.18, 6.4, 0.27); g.add(t); this.tekst.zet(t, 'START');
    this.startLampen = [];
    for (let i = 0; i < 3; i++) {
      const m = new T.MeshStandardMaterial({ color: 0x331111, emissive: 0xff2020, emissiveIntensity: 0 });
      const l = new T.Mesh(new T.CircleGeometry(0.32, 20), m); l.position.set(w * 0.16 + i * 0.85, 6.4, 0.26); g.add(l); this.startLampen.push(m);
    }
    g.visible = false; this.scene.add(g); this.startboog = g;
  }

  // ---- elke frame: volg de motor ----
  update(k, dM, dt, tijd, nacht) {
    const spel = k.spel, L = this.L;
    const zOp = (d) => -(d - dM) * LENGTE;
    // auto's en pionnen
    for (const m in this.autos) this.autos[m].begin();
    this.pionnen.begin();
    // pionnen in het donker: banden gloeien, knipperlampje erop
    const pionNacht = klemN(nacht);
    this.mPion.emissiveIntensity = pionNacht * 1.1;
    this.mPionLamp.emissiveIntensity = pionNacht * (Math.sin(tijd * 6) > -0.2 ? 3.2 : 0.5);
    const lampAan = pionNacht > 0.3;
    if (spel) for (const o of spel.obstakels) {
      const z = zOp(o.d); if (z < -230 || z > 40) continue;
      if (o.soort === 'auto') {
        const pool = this.autoPool(o.model), v = pool.pak(o);
        if (v.nieuw) { v.lak.color.set(o.lak.basis); v.fysica = null; v.groep.rotation.set(0, 0, 0); v.groep.scale.setScalar(1); }
        if (o.geraakt && !v.fysica) v.fysica = this.fx.duw(v.groep, { soort: 'auto', richting: o.wegR || 1, d: o.d, x: this.laneX(o.baan) });
        if (!v.fysica) { const h = plaats(v.groep, this.laneX(o.baan), 0, z); v.groep.rotation.y = h; }
        if (v.knip) v.knip.emissiveIntensity = (Math.sin(tijd * 7 + o.d) > 0 ? 2.2 : 0);
        v.auto.update(dt, 0, tijd);
      } else {
        const v = this.pionnen.pak(o);
        if (v.nieuw) { v.fysica = null; v.kegels[1].visible = !!o.twee; v.kegels.forEach((kg) => { kg.position.set(0, 0, 0); kg.rotation.set(0, 0, 0); }); }
        if (o.twee) { v.kegels[0].position.set(-0.42, 0, -0.85); v.kegels[1].position.set(0.42, 0, 0.85); } else v.kegels[0].position.set(0, 0, 0);
        if (v.lampen[0].visible !== lampAan) { v.lampen[0].visible = lampAan; v.lampen[1].visible = lampAan; }
        if (o.geraakt && !v.fysica) v.fysica = this.fx.duw(v.groep, { soort: 'pion', richting: o.wegR || 1, d: o.d, x: this.laneX(o.baan), kegels: v.kegels });
        if (!v.fysica) plaats(v.groep, this.laneX(o.baan), 0, z);
      }
    }
    // weggeduwde dingen blijven zichtbaar tot hun natuurkunde klaar is
    const pas = (v) => !v.fysica || v.fysica.klaar;
    for (const m in this.autos) this.autos[m].eind(pas);
    this.pionnen.eind(pas);

    // munten (ook in de lucht, bij een schans)
    let n = 0;
    if (spel) for (const c of spel.munten) {
      if (c.gepakt) continue;
      const z = zOp(c.d); if (z < -230 || z > 30) continue;
      buigPunt(z, BP);
      const y = 0.75 + (c.h || 0) * BAAN + Math.sin(tijd * 3 + c.d) * 0.08;
      this._e.set(0, tijd * 3 + c.d * 0.7, 0); this._q.setFromEuler(this._e);
      this._p.set(this.laneX(c.baan) + BP.x, y + BP.y, z);
      this._m.compose(this._p, this._q, this._s); this.munten.setMatrixAt(n++, this._m);
      if (n >= 80) break;
    }
    this.munten.count = n; this.munten.instanceMatrix.needsUpdate = true;

    // benzinevaatjes
    this.vaatjes.begin();
    if (spel) for (const vv of spel.vaatjes) {
      if (vv.gepakt) continue;
      const z = zOp(vv.d); if (z < -230 || z > 30) continue;
      const v = this.vaatjes.pak(vv);
      plaats(v.groep, this.laneX(vv.baan), Math.sin(tijd * 2.5 + vv.d) * 0.1, z);
      v.vat.rotation.y = tijd * 1.5; v.gloed.material.opacity = 0.55 + 0.25 * Math.sin(tijd * 4);
    }
    this.vaatjes.eind();

    // zebrapaden en overstekers
    this.zebras.begin(); this.mensen.begin();
    if (spel) for (const zb of spel.zebras) {
      const z = zOp(zb.d); if (z < -230 || z > 35) continue;
      const v = this.zebras.pak(zb);
      const h = plaats(v.groep, 0, 0.012, z); v.groep.rotation.set(-Math.PI / 2, 0, -h);
      for (const m of zb.mensen) {
        const p = this.mensen.pak(m);
        if (p.nieuw) { p.shirt.color.set(m.shirt); p.huid.color.set(m.huid); p.haar.color.set(m.haar); }
        const x = (m.x - L / 2) * BAAN, zm = zOp(zb.d - m.dy);
        // buiten de weg staan ze op de stoep
        const opStoep = m.x < 0 || m.x > L;
        const sprong = m.geraakt ? Math.sin(Math.min(1, m.sprong) * Math.PI) * 1.1 : 0;
        plaats(p.groep, x, (opStoep ? 0.18 : 0) + sprong, zm);
        p.groep.rotation.y = m.r > 0 ? -Math.PI / 2 : Math.PI / 2;
        const loopt = !m.geraakt && zm > -60;
        const f = m.fase || 0, s = loopt ? Math.sin(f) * 0.55 : 0;
        p.delen.benen[0].rotation.x = s; p.delen.benen[1].rotation.x = -s;
        p.delen.armen[0].rotation.x = -s * 0.8; p.delen.armen[1].rotation.x = s * 0.8;
        if (m.geraakt) { p.delen.armen[0].rotation.z = -2.6; p.delen.armen[1].rotation.z = 2.6; } else { p.delen.armen[0].rotation.z = 0; p.delen.armen[1].rotation.z = 0; }
        p.lijf.position.y = loopt ? Math.abs(Math.cos(f)) * 0.05 : 0;
        p.sch.position.y = 0.03 - sprong; p.sch.scale.setScalar(0.9 - sprong * 0.3);
      }
    }
    this.zebras.eind(); this.mensen.eind();

    // schansen
    this.schansen.begin();
    if (spel && spel.schansen) for (const s of spel.schansen) {
      const z = zOp(s.d); if (z < -230 || z > 30) continue;
      const v = this.schansen.pak(s);
      const h = plaats(v.groep, this.laneX(s.baan), 0, z); v.groep.rotation.y = h;
    }
    this.schansen.eind();

    // poorten van de poortenrace
    this.poortRijen.begin();
    const mg = k.mg;
    if (mg && mg.type === 'poorten') for (const r of [mg.oud, mg.rij]) {
      if (!r) continue;
      const z = zOp(r.d); if (z < -230 || z > 30) continue;
      const v = this.poortRijen.pak(r);
      // voorbij je auto gaan de poorten omhoog, als een slagboom: zo staan ze niet voor de camera
      plaats(v.groep, 0, z > 0 ? z * z * 0.35 + z * 0.6 : 0, z);
      let kleurNr = 0;
      r.banen.forEach((tekst, i) => {
        const p = v.poorten[i]; if (!p) return;
        p.groep.visible = tekst != null;
        if (tekst == null) return;
        p.groep.position.x = this.laneX(i);
        if (p.inhoud !== tekst) { p.inhoud = tekst; this.tekst.zet(p.tekst, tekst, { past: [2.8, 1.65] }); }
        let kl = k.POORT_KLEUREN[kleurNr++ % k.POORT_KLEUREN.length], tk = 0x173a31;
        if (r.uitslag) {
          if (tekst === r.v.kort.goed) { kl = '#22B573'; tk = 0xffffff; }
          else if (i === r.uitslag.baan) { kl = '#EF4444'; tk = 0xffffff; }
          else kl = '#D1D5DB';
        }
        p.bordMat.color.set(kl); this.tekst.kleur(p.tekst, tk);
      });
      for (let i = r.banen.length; i < v.poorten.length; i++) v.poorten[i].groep.visible = false;
    }
    this.poortRijen.eind();

    // het tankstation: het decor 'tank' van de motor (rechts van de weg)
    let tank = null;
    for (const dd of k.decor) if (dd.soort === 'tank') tank = dd;
    if (tank) {
      const z = zOp(tank.d);
      this.tank.visible = z > -235 && z < 60;
      if (this.tank.visible) { const h = plaats(this.tank, this.helft + 9.5, 0, z - 1.5); this.tank.rotation.y = h; }
    } else this.tank.visible = false;

    // de startboog bij het aftellen en de eerste meters
    if (spel && dM < 60) {
      this.startboog.visible = true;
      plaats(this.startboog, 0, 0, zOp(1.4));
      const t = k.aftelTijd;
      const fase = k.staat === 'aftellen' ? Math.min(3, Math.floor(t / 0.7)) : 4;
      this.startLampen.forEach((m, i) => {
        if (fase >= 4) { m.emissive.set(0x22ff66); m.emissiveIntensity = 3; }
        else { m.emissive.set(0xff2020); m.emissiveIntensity = i < fase + 1 ? 3 : 0; }
      });
    } else this.startboog.visible = false;
  }
}
