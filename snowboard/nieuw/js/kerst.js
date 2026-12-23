// Poederrit 3D · de race tegen de Kerstman (Joost, 18 dec: "racen tegen de kerstman ... een extra mini-level naast de lawine
// en de slalom ... met jumps en scherpe bochten ... op techniek"). Een afgezette baan op de hoofdlijn, zoals boardercross:
// scherpe bochten met een kombocht (de buitenkant gaat omhoog), rollers en schansen. Rijd door de rode boog: eerst 3 vragen
// (elk goed antwoord is voorsprong), dan race je tegen de Kerstman naar de finish.
// Dit bestand maakt de vorm van de baan (de hoogte, voor beeld en beweging), het beeld (sneeuw, hekken, kerstbomen) en de
// Kerstman zelf. dingen.js zet de baan op de berg, spel.js regelt de race.

import {
  BufferGeometry, BufferAttribute, Mesh, Group, InstancedMesh, MeshStandardMaterial, CylinderGeometry, ConeGeometry,
  SphereGeometry, TorusGeometry, BoxGeometry, CanvasTexture, SRGBColorSpace, DoubleSide, Matrix4, Quaternion, Vector3,
  Color, mergeGeometries, RepeatWrapping
} from './motor.js?v=20261218d';
import { hoogte, midden, SNEEUW_TEGEL } from './wereld.js?v=20261218d';
import { Rijder } from './rijder.js?v=20261223a';

const glad = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const klem = (v, a, b) => (v < a ? a : v > b ? b : v);

// L = lengte (meters bergaf), half = halve breedte van de baan, rand = sneeuwwal buiten het hek, berm = hoogte van de kombocht.
export const BAAN = { L: 560, half: 5, rand: 2.2, berm: 1.5, hek: 0.45 };

// ---------------------------------------------------------------- de vorm
// De baan volgt het midden van de piste, maar slingert ervan weg: knopen [u, opzij]. Tussen twee knopen een S-bocht.
// Per meter (u = meters bergaf vanaf de start) bewaren we: het midden (xc), de richting (hk), cos(richting) (c),
// hoe hard de bocht is (buig: + is een bocht naar +x) en de hoogte van rollers en schansen (hf).
export function maakBaan(s0, rnd) {
  const L = BAAN.L;
  const k = rnd() < 0.5 ? -1 : 1, A = 10.5 + rnd() * 3;
  const knopen = [[0, 0], [46, 0], [82, k * A], [126, k * A], [162, -k * A], [206, -k * A], [242, k * A * 0.9], [286, k * A * 0.9],
    [322, -k * A * 0.9], [366, -k * A * 0.9], [402, k * A * 0.7], [442, k * A * 0.7], [476, 0], [L, 0]];
  const off = new Float32Array(L + 1);
  let j = 0;
  for (let u = 0; u <= L; u++) {
    while (j < knopen.length - 2 && u > knopen[j + 1][0]) j++;
    const [u1, o1] = knopen[j], [u2, o2] = knopen[j + 1];
    off[u] = o1 + (o2 - o1) * glad((u - u1) / (u2 - u1));
  }
  const xc = new Float32Array(L + 1), hk = new Float32Array(L + 1), c = new Float32Array(L + 1), buig = new Float32Array(L + 1);
  for (let u = 0; u <= L; u++) xc[u] = midden(s0 + u) + off[u];
  for (let u = 0; u <= L; u++) {
    const a = Math.max(0, u - 1), b = Math.min(L, u + 1);
    hk[u] = Math.atan((xc[b] - xc[a]) / (b - a));
    c[u] = Math.cos(hk[u]);
    const a3 = Math.max(0, u - 3), b3 = Math.min(L, u + 3);
    buig[u] = u < 4 || u > L - 4 ? 0 : klem(((xc[b3] - xc[u]) - (xc[u] - xc[a3])) / 9 / 0.085, -1, 1);
  }
  // schansen (u, ramp, bovenkant, landing, hoogte) en rollers (u, aantal, golflengte, hoogte), op de rechte stukken
  // De lip staat zo'n 22 graden schuin op de helling: op elk rijniveau land je op de lange landing erachter
  // (rustig rond 14 m, snel rond 27 m verder). Met een opgeladen sprong vlieg je verder, op eigen risico.
  const schansen = [[92, 8, 5, 20, 2.5], [247, 9, 6, 22, 2.9], [404, 8, 5, 22, 2.6], [512, 8, 5, 22, 2.5]];
  const rollers = [[12, 3, 8, 0.65], [168, 4, 8, 0.8], [326, 4, 8, 0.8], [482, 3, 8, 0.7]];
  const hf = new Float32Array(L + 1);
  const sch = [];
  for (const [u0, Lr, top, Ld, H] of schansen) {
    sch.push({ u: u0, Lr, top, Ld, H });
    for (let u = u0; u <= u0 + Lr + top + Ld && u <= L; u++) {
      const t = u - u0;
      hf[u] += t < Lr ? H * Math.pow(t / Lr, 1.25) : t < Lr + top ? H : H * (1 - glad((t - Lr - top) / Ld));
    }
  }
  for (const [u0, n, l, A2] of rollers) {
    for (let u = u0; u <= u0 + n * l && u <= L; u++) { const s = Math.sin(Math.PI * (u - u0) / l); hf[u] += A2 * s * s; }
  }
  return { soort: 'baan', s: s0, sEind: s0 + L, L, half: BAAN.half, xc, hk, c, buig, hf, schansen: sch, berm: BAAN.berm };
}

// Op welke plek van de baan ben je? uit: u (langs), wn (opzij, loodrecht op de baan), a = |wn|, xc, c, hk. Geeft false als je er niet bij bent.
export function baanMaat(f, x, z, uit) {
  const u = -z - f.s;
  if (u < -2 || u > f.L + 2) return false;
  const uu = klem(u, 0, f.L - 0.001), i = Math.floor(uu), t = uu - i;
  const xc = f.xc[i] + (f.xc[i + 1] - f.xc[i]) * t, c = f.c[i] + (f.c[i + 1] - f.c[i]) * t;
  uit.u = u; uit.i = i; uit.t = t; uit.xc = xc; uit.c = c; uit.hk = f.hk[i] + (f.hk[i + 1] - f.hk[i]) * t;
  uit.wn = (x - xc) * c; uit.a = Math.abs(uit.wn);
  return true;
}

// De extra hoogte van de baan op (x, z): rollers en schansen over de hele breedte, de kombocht aan de buitenkant.
// Buiten het hek loopt alles in 2,2 meter weer af naar de gewone sneeuw.
const _m = {};
export function baanHoogte(f, x, z) {
  if (!baanMaat(f, x, z, _m)) return 0;
  const a = _m.a, rand = f.half + BAAN.rand;
  if (a >= rand || _m.u < 0 || _m.u > f.L) return 0;
  const wA = a <= f.half ? 1 : 1 - glad((a - f.half) / BAAN.rand);
  const i = _m.i, t = _m.t;
  let h = (f.hf[i] + (f.hf[i + 1] - f.hf[i]) * t) * wA;
  const b = f.buig[i] + (f.buig[i + 1] - f.buig[i]) * t;
  if (b) {
    const q = -Math.sign(b) * _m.wn / f.half;                // > 0: aan de buitenkant van de bocht
    if (q > 0) h += f.berm * Math.abs(b) * glad(q) * wA;
  }
  return h;
}

// Ga je van u0 naar u1 over de lip van een schans? Dan die schans: daar kom je altijd los (ook als je rustig rijdt).
export function overLip(f, u0, u1) {
  for (const sc of f.schansen) { const l = sc.u + sc.Lr; if (u0 < l && u1 >= l) return sc; }
  return null;
}
// Hoe hard je bij de lip omhoog gaat: zo dat je op de landing uitkomt, hoe de helling daar ook loopt.
// Sneller = verder, ongeveer 0,9 seconde in de lucht. gBij(D) = de grond D meter verder.
export function lipSprong(sc, v, y0, gBij) {
  const vv = Math.max(4, v);
  const D = Math.min(klem(vv * 0.9, sc.top + 5, sc.top + sc.Ld - 3), vv * 0.95);
  const t = D / vv;
  return { vy: (gBij(D) - y0) / t + 0.5 * ZWAAR * t, t };
}

// Het midden van de baan op afstand s (voor het neerzetten van andere dingen).
export function baanMidden(f, s) {
  const u = klem(s - f.s, 0, f.L), i = Math.min(f.L - 1, Math.floor(u)), t = u - i;
  return f.xc[i] + (f.xc[i + 1] - f.xc[i]) * t;
}

// ---------------------------------------------------------------- het beeld
// Hekken: rood en wit, zoals een zuurstok. Een doek op palen, langs beide kanten van de baan.
let HEK = null;
function hekMateriaal() {
  if (HEK) return HEK;
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = '#d62839'; g.fillRect(0, 0, 128, 64);
  g.fillStyle = '#f7f4ee'; g.fillRect(128, 0, 128, 64);
  // een fijn net eroverheen
  g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 2;
  for (let x = -64; x < 256; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 64, 64); g.stroke(); g.beginPath(); g.moveTo(x + 64, 0); g.lineTo(x, 64); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 256, 4); g.fillRect(0, 60, 256, 4);
  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace; tex.wrapS = RepeatWrapping; tex.anisotropy = 4;
  HEK = {
    doek: new MeshStandardMaterial({ map: tex, side: DoubleSide, roughness: 0.85 }),
    paal: new MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.5 }),
    paalGeo: new CylinderGeometry(0.045, 0.055, 1.35, 6).translate(0, 0.62, 0),
  };
  return HEK;
}

// Een kerstboom met ballen (bij de start).
function kerstboom(sc) {
  const delen = [];
  const groen = new Color(0x1d5c3a), stam = new Color(0x5b3a25), kl = [0xe63946, 0xffd166, 0x4cc9f0, 0xf7f4ee];
  const kleur = (geo, col) => {
    const n = geo.attributes.position.count, a = new Float32Array(n * 3), cc = new Color(col);
    for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; }
    geo.setAttribute('color', new BufferAttribute(a, 3));
    return geo.index ? geo.toNonIndexed() : geo;
  };
  delen.push(kleur(new CylinderGeometry(0.18, 0.22, 0.8, 7).translate(0, 0.4, 0), stam));
  for (let i = 0; i < 3; i++) delen.push(kleur(new ConeGeometry(1.5 - i * 0.38, 1.6, 9).translate(0, 1.3 + i * 0.95, 0), groen));
  delen.push(kleur(new ConeGeometry(0.16, 0.34, 5).translate(0, 4.35, 0), 0xffd166));        // piek
  for (let i = 0; i < 14; i++) {
    const hgt = 1.0 + (i % 7) * 0.45, r = (1.45 - (hgt - 1) * 0.4) * 0.92, a = i * 2.4;
    delen.push(kleur(new SphereGeometry(0.1, 7, 5).translate(Math.cos(a) * r, hgt, Math.sin(a) * r), kl[i % kl.length]));
  }
  const geo = mergeGeometries(delen);
  geo.scale(sc, sc, sc);
  return geo;
}

// Het hele beeld van een baan: de sneeuw (met rollers, schansen en kombochten), de hekken en twee kerstbomen bij de start.
// mat = de sneeuw van de schansen; grond(x, z) = de hoogte van de berg zonder de baan.
export function baanBeeld(f, matSneeuw, matKleur) {
  const grp = new Group();
  const ox = f.xc[0], oz = -f.s, y0 = hoogte(ox, oz);
  // de sneeuw, in stukken van 70 meter
  const ws = [];
  const rand = f.half + BAAN.rand;
  for (const w of [-rand - 0.3, -rand, -f.half - 1.6, -f.half - 0.9, -f.half - 0.3, -f.half, -f.half + 0.8, -f.half + 2, -1.5, 0, 1.5, f.half - 2, f.half - 0.8, f.half, f.half + 0.3, f.half + 0.9, f.half + 1.6, rand, rand + 0.3]) ws.push(w);
  for (let ua = 0; ua < f.L; ua += 70) {
    const ub = Math.min(f.L, ua + 70);
    const us = [];
    for (let u = ua; u <= ub + 0.01; u += 1.5) us.push(Math.min(u, f.L));
    if (us[us.length - 1] < ub) us.push(ub);
    const nu = us.length, nw = ws.length;
    const pos = new Float32Array(nu * nw * 3), uv = new Float32Array(nu * nw * 2);
    let k = 0;
    for (let j = 0; j < nw; j++) {
      for (let i = 0; i < nu; i++) {
        const u = us[i], ii = Math.min(f.L - 1, Math.floor(u)), tt = u - ii;
        const xc = f.xc[ii] + (f.xc[ii + 1] - f.xc[ii]) * tt, c = f.c[ii] + (f.c[ii + 1] - f.c[ii]) * tt;
        const x = xc + ws[j] / c, z = -(f.s + u);
        const e = baanHoogte(f, x, z);
        const y = hoogte(x, z) + e - 0.12 * (1 - glad(e / 0.15));
        pos[k * 3] = x - ox; pos[k * 3 + 1] = y - y0; pos[k * 3 + 2] = z - oz;
        uv[k * 2] = x / SNEEUW_TEGEL; uv[k * 2 + 1] = z / SNEEUW_TEGEL;
        k++;
      }
    }
    const idx = new Uint16Array((nu - 1) * (nw - 1) * 6);
    let q = 0;
    for (let j = 0; j < nw - 1; j++) for (let i = 0; i < nu - 1; i++) {
      const a = j * nu + i, b = a + 1, cc = a + nu, d = cc + 1;
      idx[q++] = a; idx[q++] = cc; idx[q++] = b; idx[q++] = b; idx[q++] = cc; idx[q++] = d;
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('uv', new BufferAttribute(uv, 2));
    g.setIndex(new BufferAttribute(idx, 1));
    g.computeVertexNormals(); g.computeBoundingSphere();
    const m = new Mesh(g, matSneeuw);
    m.receiveShadow = true;
    grp.add(m);
  }
  // de hekken: een doek van 0,35 tot 1,15 meter boven de sneeuw, palen om de 4 meter. Open bij de start en de finish.
  const hm = hekMateriaal();
  const palen = [];
  for (const kant of [-1, 1]) {
    const w = kant * (f.half + BAAN.hek);
    const pts = [];
    for (let u = 3; u <= f.L - 3; u += 2) {
      const x = f.xc[u] + w / f.c[u], z = -(f.s + u);
      const y = hoogte(x, z) + baanHoogte(f, x, z);
      pts.push([x, y, z, u]);
      if (u % 4 === 3) palen.push([x, y, z]);
    }
    const n = pts.length, pos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), idx = new Uint16Array((n - 1) * 6);
    let lengte = 0;
    for (let i = 0; i < n; i++) {
      const [x, y, z] = pts[i];
      if (i) lengte += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][2]);
      pos.set([x - ox, y + 0.35 - y0, z - oz, x - ox, y + 1.15 - y0, z - oz], i * 6);
      uv.set([lengte / 8, 0, lengte / 8, 1], i * 4);
    }
    for (let i = 0; i < n - 1; i++) idx.set([i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3], i * 6);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('uv', new BufferAttribute(uv, 2));
    g.setIndex(new BufferAttribute(idx, 1));
    g.computeVertexNormals(); g.computeBoundingSphere();
    const doek = new Mesh(g, hm.doek);
    doek.castShadow = true;
    grp.add(doek);
  }
  const pm = new InstancedMesh(hm.paalGeo, hm.paal, palen.length);
  const mtx = new Matrix4(), v = new Vector3(), qq = new Quaternion(), een = new Vector3(1, 1, 1);
  palen.forEach(([x, y, z], i) => { v.set(x - ox, y - y0, z - oz); mtx.compose(v, qq, een); pm.setMatrixAt(i, mtx); });
  pm.castShadow = true;
  pm.computeBoundingSphere();
  grp.add(pm);
  // twee kerstbomen naast de start
  const boom = kerstboom(1.15);
  for (const kant of [-1, 1]) {
    const x = f.xc[0] + kant * (f.half + 4.5), z = -(f.s - 3);
    const b = new Mesh(boom, matKleur);
    b.position.set(x - ox, hoogte(x, z) - 0.1 - y0, z - oz);
    b.castShadow = true;
    grp.add(b);
  }
  grp.position.set(ox, y0, oz);
  return grp;
}

// ---------------------------------------------------------------- de Kerstman
// Een snowboarder in een rood pak met witte randen, een zwarte riem, een witte baard en een kerstmuts.
// Hij rijdt zijn eigen lijn over de baan (een beetje naar de binnenkant van de bocht), springt van de schansen en
// doet op de grote schans een 360. Hoe hard hij gaat, bepaalt spel.js.
const ZWAAR = 22, PLAK = 34, LOS = 0.08;
export class Kerstman {
  constructor(scene, grond) {
    this.grond = grond;
    this.r = new Rijder({ jas: '#c8102e', jasAccent: '#f7f4ee', broek: '#a50e22', helm: '#c8102e', handschoen: '#1d2433', board: 'goud' });
    const wit = new MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.95 });
    const rood = new MeshStandardMaterial({ color: 0xc8102e, roughness: 0.7 });
    const zwart = new MeshStandardMaterial({ color: 0x15171c, roughness: 0.5 });
    const goud = new MeshStandardMaterial({ color: 0xffc83d, metalness: 0.8, roughness: 0.3 });
    const hoofd = this.r.hoofd, romp = this.r.romp;
    // de muts: een kegel die naar achteren hangt, een witte rand en een bolletje
    const muts = new Group();
    muts.position.set(-0.01, 0.1, 0);
    const kegel = new Mesh(new ConeGeometry(0.12, 0.34, 14).translate(0, 0.17, 0), rood);
    kegel.rotation.z = 0.95;
    muts.add(kegel);
    const bol = new Mesh(new SphereGeometry(0.05, 10, 8), wit);
    bol.position.set(-Math.sin(0.95) * 0.34, Math.cos(0.95) * 0.34, 0);
    muts.add(bol);
    hoofd.add(muts);
    const rand = new Mesh(new TorusGeometry(0.128, 0.035, 8, 22), wit);
    rand.rotation.x = Math.PI / 2; rand.position.y = 0.07;
    hoofd.add(rand);
    // baard en snor (het hoofd kijkt naar +x)
    const baard = new Mesh(new SphereGeometry(0.1, 14, 10), wit);
    baard.scale.set(0.75, 1.05, 1.15); baard.position.set(0.06, -0.08, 0);
    hoofd.add(baard);
    for (const k of [-1, 1]) {
      const snor = new Mesh(new SphereGeometry(0.035, 8, 6), wit);
      snor.scale.set(0.8, 0.7, 1.6); snor.position.set(0.1, -0.02, k * 0.035);
      hoofd.add(snor);
    }
    // riem met gesp
    const riem = new Mesh(new CylinderGeometry(0.2, 0.2, 0.065, 18, 1, true), zwart);
    riem.scale.set(1, 1, 1.18); riem.position.y = 0.36;
    romp.add(riem);
    const gesp = new Mesh(new BoxGeometry(0.03, 0.08, 0.1), goud);
    gesp.position.set(0.2, 0.36, 0);
    romp.add(gesp);
    this.groep = this.r.groep;
    this.groep.visible = false;
    for (const o of [kegel, bol, baard, riem]) o.castShadow = true;
    scene.add(this.groep);
    this.f = null; this.u = 0; this.w = 0; this.v = 0; this.y = 0; this.vy = 0; this.vyG = 0; this.lucht = false;
    this.wacht = 0; this.spin = 0; this.spinV = 0; this.grab = 0; this.x = 0; this.z = 0; this.h = 0; this.lean = 0; this.klaar = false;
  }

  plek() { const f = this.f, i = Math.min(f.L - 1, Math.max(0, Math.floor(this.u))), t = klem(this.u - i, 0, 1); return { xc: f.xc[i] + (f.xc[i + 1] - f.xc[i]) * t, c: f.c[i] + (f.c[i + 1] - f.c[i]) * t, hk: f.hk[i], buig: f.buig[i] }; }

  start(f, u, w, wacht) {
    this.f = f; this.u = u; this.w = w; this.v = 0; this.wacht = wacht; this.lucht = false; this.vy = 0; this.vyG = 0;
    this.spin = 0; this.spinV = 0; this.grab = 0; this.klaar = false; this.lean = 0;
    const p = this.plek();
    this.x = p.xc + w / p.c; this.z = -(f.s + u); this.y = this.grond(this.x, this.z); this.h = p.hk;
    this.groep.visible = true;
    this.zetBeeld(0.016);
  }
  weg() { this.groep.visible = false; this.f = null; }

  // vDoel = hoe hard hij nu wil. Op de schansen vliegt hij; in de lucht een grab, op een grote schans een 360.
  stap(dt, vDoel) {
    const f = this.f;
    if (!f) return;
    if (this.wacht > 0) {
      this.wacht -= dt;
      this.r.houding.hurk = 0.42; this.r.houding.armen = 0.15;
      this.zetBeeld(dt);
      return;
    }
    let p = this.plek();
    // remmen voor een harde bocht, en na de finish uitrijden
    const harde = Math.abs(f.buig[Math.min(f.L, Math.floor(this.u) + 12)] || 0);
    const doel = this.u > f.L ? 6 : vDoel * (1 - 0.12 * harde);
    // wegduwen bij de start gaat snel, daarna rustig bijsturen
    this.v += (doel - this.v) * Math.min(1, dt * (this.v < doel ? (this.v < doel * 0.7 ? 2.2 : 1.1) : 1.6));
    // zijn lijn: een beetje naar de binnenkant van de bocht
    const wDoel = klem(Math.sign(p.buig) * Math.min(1, Math.abs(p.buig) * 1.6) * 2.2, -f.half + 1, f.half - 1);
    this.w += (wDoel - this.w) * Math.min(1, dt * 1.3);
    const uOud = this.u;
    this.u += this.v * p.c * dt;
    p = this.plek();
    const x = p.xc + this.w / p.c, z = -(f.s + this.u);
    const g = this.grond(x, z);
    if (!this.lucht) {
      const yb = this.y + (this.vyG - PLAK * dt) * dt;
      const sc = overLip(f, uOud, this.u);
      if (g < yb - LOS || sc) {
        this.lucht = true; this.y = Math.max(yb, g); this.vy = this.vyG - PLAK * dt;
        // hoe lang hij vliegt: van een schans weet hij dat precies, anders gemeten tegen de helling eronder.
        // Lang genoeg in de lucht? Dan een 360.
        let tLucht;
        if (sc) {
          const w = this.w, u0 = this.u;
          const ls = lipSprong(sc, this.v, this.y, (D) => {
            const uu = Math.min(f.L, u0 + D), i = Math.floor(uu);
            return this.grond(f.xc[i] + w / f.c[i], -(f.s + uu));
          });
          this.vy = ls.vy; tLucht = ls.t;
        } else {
          const i0 = Math.max(0, Math.min(f.L - 6, Math.floor(this.u) - 3)), i1 = i0 + 6;
          const m = (hoogte(f.xc[i0], -(f.s + i0)) - hoogte(f.xc[i1], -(f.s + i1))) / 6;
          tLucht = 2 * Math.max(0, this.vy + m * this.v) / ZWAAR;
        }
        this.spinV = tLucht > 0.8 ? (Math.PI * 2) / (tLucht - 0.2) : 0;
        this.spin = 0;
      } else { this.vyG = klem((g - this.y) / dt, -40, 14); this.y = g; }
    } else {
      this.vy -= ZWAAR * dt; this.y += this.vy * dt;
      if (this.spinV) this.spin = Math.min(Math.PI * 2, this.spin + this.spinV * dt);
      if (this.y <= g) { this.lucht = false; this.y = g; this.vyG = 0; this.spin = 0; this.spinV = 0; }
    }
    this.x = x; this.z = z;
    this.h = p.hk;
    this.lean += (-p.buig * 0.55 * klem(this.v / 18, 0, 1) - this.lean) * Math.min(1, dt * 5);
    if (this.u > f.L + 30) this.klaar = true;
    this.zetBeeld(dt);
  }

  zetBeeld(dt) {
    const g = this.groep, r = this.r;
    g.position.set(this.x, this.y, this.z);
    g.rotation.set(0, -this.h, 0, 'YXZ');
    r.draai.rotation.set(0, this.spin, this.lucht ? 0 : this.lean * 0.62, 'YXZ');
    const h = r.houding;
    this.grab += ((this.lucht ? 1 : 0) - this.grab) * Math.min(1, dt * 10);
    h.hurk = this.lucht ? 0.3 : (this.wacht > 0 ? 0.42 : 0.3 + Math.abs(this.lean) * 0.5);
    h.leun = this.lean * 0.9; h.draai = this.lucht ? 0 : -this.lean * 0.4;
    h.lucht = this.lucht ? 1 : 0; h.armen = this.lucht ? 0.8 : 0.15;
    h.grab = this.grab; h.grabSoort = 'indy';
    r.pose(dt);
  }
}
