// Poederrit 2.0 · dingen op de berg: schansen, bulten, rails, boxen, munten, klokjes (extra tijd), rotsen, paaltjes, hutten, de skilift
// en de bogen van de minigames (SUPER G rechts, LAWINE links). Die bogen zet het spel zelf neer, als het uitkomt (spel.js).
// Alles komt af en toe op de berg, steeds een stukje vooruit, en verdwijnt weer als je erlangs bent.
// De schansen en bulten veranderen de grond echt (extraHoogte), zodat beeld en beweging hetzelfde zijn.

import {
  BufferGeometry, BufferAttribute, Mesh, Group, InstancedMesh, MeshStandardMaterial,
  CylinderGeometry, BoxGeometry, IcosahedronGeometry, ConeGeometry, TubeGeometry, CatmullRomCurve3, TorusGeometry,
  Vector3, Matrix4, Quaternion, Color, DynamicDrawUsage, mergeGeometries, CanvasTexture, SRGBColorSpace
} from './motor.js?v=20261218d';
import { hoogte, midden, breedte, extraHoogte, zaadRng, plateauInfo, SNEEUW_TEGEL } from './wereld.js?v=20261218d';
import { maakBoog, boogMaat, terugveer } from './bogen.js?v=20261218d';
import { maakBaan, baanHoogte, baanBeeld, baanMaat, baanMidden, BAAN } from './kerst.js?v=20261218d';

export const SEG = 100;                 // meters per vakje (om dingen snel terug te vinden)
export const BOOG_UIT = 22;             // zo ver van het midden van de piste staat een boog (Super G rechts, Lawine links)
const glad = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const vak = (s) => Math.floor(s / SEG);

// De richting "bergaf" op een plek, als hoek (0 = recht naar -z). Mix van de dalas en de grote helling.
export function valHoek(x, z) {
  const s = -z;
  const as = (midden(s + 6) - midden(s - 6)) / 12;
  const E = 5;
  const gx = (hoogte(x + E, z) - hoogte(x - E, z)) / (2 * E);
  const gz = (hoogte(x, z + E) - hoogte(x, z - E)) / (2 * E);
  return Math.atan2(as * 0.32 - gx, 0.32 + gz);
}

// ---------------------------------------------------------------- vormen in de grond
function schansHoogte(k, x, z) {
  const dx = x - k.x, dz = z - k.z;
  const u = dx * k.dx + dz * k.dz;
  if (u < 0 || u > k.L + k.rug) return 0;
  const w = Math.abs(dz * k.dx - dx * k.dz);
  if (w > k.hw + k.zij) return 0;
  let h;
  if (u <= k.L) { const t = u / k.L; h = k.H * t * t; }
  else { const t = (u - k.L) / k.rug; h = k.H * (1 - t) * (1 - 0.35 * t); }
  if (w > k.hw) h *= 1 - glad((w - k.hw) / k.zij);
  return h;
}
function bultHoogte(b, x, z) {
  const dx = x - b.x, dz = z - b.z;
  const q = (dx * dx + dz * dz) / (b.R * b.R);
  if (q >= 1) return 0;
  const t = 1 - q;
  return b.A * t * t;
}

// De halfpipe (Joost, 18 dec). Een rechte goot in de richting van de piste: een vlakke bodem (2B breed), twee wanden
// die een kwart cirkel zijn (straal R, bovenaan recht omhoog), een richel (D) en een helling naar buiten (S).
// Aan het begin en het eind groeien de wanden (fade): zo rijd je er vanzelf in en weer uit.
// u = meters langs de pipe vanaf het begin, w = meters opzij vanaf het midden (+ = rechts).
export function pipeStraal(f, u) {
  if (u <= 0 || u >= f.L) return 0;
  return f.R * glad(Math.min(u, f.L - u) / f.fade);
}
function pipeHoogte(f, x, z) {
  const dx = x - f.x, dz = z - f.z;
  const u = dx * f.ax + dz * f.az;
  if (u <= 0 || u >= f.L) return 0;
  const aw = Math.abs(dx * f.bx + dz * f.bz);
  if (aw <= f.B || aw >= f.half) return 0;
  const Rf = f.R * glad(Math.min(u, f.L - u) / f.fade);
  if (Rf <= 0.001) return 0;
  const a = aw - f.B;
  if (a <= Rf) return Rf - Math.sqrt(Math.max(0, Rf * Rf - a * a));
  const b = a - Rf;
  if (b <= f.D) return Rf;
  const t = (b - f.D) / (f.S * Rf / f.R + 0.001);
  return t >= 1 ? 0 : Rf * (1 - glad(t));
}

// Een bord met tekst (de halfpipe, de pinguïns): een plank op een paal. regels: [{ t, px, kleur }].
const BORD_MAT = new Map();
export function maakBord(breed, hoog, achtergrond, rand, regels, teken) {
  const sleutel = achtergrond + rand + JSON.stringify(regels) + (teken ? 't' : '');
  let mats = BORD_MAT.get(sleutel);
  if (!mats) { mats = bordMaterialen(breed, hoog, achtergrond, rand, regels, teken); BORD_MAT.set(sleutel, mats); }
  const { hout, voor, sneeuwMat } = mats;
  const grp = new Group();
  const plank = new Mesh(new BoxGeometry(breed, hoog, 0.08), [hout, hout, hout, hout, voor, hout]);
  plank.position.y = 1.6 + hoog / 2; plank.castShadow = true;
  grp.add(plank);
  for (const k of [-1, 1]) {
    const paal = new Mesh(new CylinderGeometry(0.07, 0.08, 1.7 + hoog, 6), hout);
    paal.position.set(k * breed * 0.36, (1.7 + hoog) / 2 - 0.05, -0.07); paal.castShadow = true;
    grp.add(paal);
  }
  // een randje sneeuw op de plank
  const sneeuw = new Mesh(new BoxGeometry(breed * 1.02, 0.09, 0.2), sneeuwMat);
  sneeuw.position.y = 1.6 + hoog + 0.04;
  grp.add(sneeuw);
  return grp;
}
function bordMaterialen(breed, hoog, achtergrond, rand, regels, teken) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = Math.round(512 * hoog / breed);
  const g = c.getContext('2d');
  g.fillStyle = rand; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = achtergrond; g.fillRect(14, 14, c.width - 28, c.height - 28);
  if (teken) teken(g, c.width, c.height);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const r of regels) {
    g.font = '800 ' + r.px + 'px Inter, "Helvetica Neue", Arial, sans-serif';
    g.fillStyle = r.kleur; g.fillText(r.t, r.x ?? c.width / 2, r.y * c.height, c.width - 50);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4;
  return {
    hout: new MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.85 }),
    voor: new MeshStandardMaterial({ map: tex, roughness: 0.6 }),
    sneeuwMat: new MeshStandardMaterial({ color: 0xf4f8fb, roughness: 0.9 }),
  };
}

// Een lapje sneeuw over de grond heen: punt = o + a*u + b*w. Randen zakken net onder de sneeuw.
function lapje(ox, oz, ax, az, bx, bz, us, ws, f) {
  const nu = us.length, nw = ws.length;
  const pos = new Float32Array(nu * nw * 3), uv = new Float32Array(nu * nw * 2);
  const y0 = hoogte(ox, oz);
  let k = 0;
  for (let j = 0; j < nw; j++) {
    for (let i = 0; i < nu; i++) {
      const x = ox + ax * us[i] + bx * ws[j], z = oz + az * us[i] + bz * ws[j];
      const e = f(x, z);
      const y = hoogte(x, z) + e - 0.12 * (1 - glad(e / 0.15));
      pos[k * 3] = x - ox; pos[k * 3 + 1] = y - y0; pos[k * 3 + 2] = z - oz;
      uv[k * 2] = x / SNEEUW_TEGEL; uv[k * 2 + 1] = z / SNEEUW_TEGEL;
      k++;
    }
  }
  const idx = new Uint16Array((nu - 1) * (nw - 1) * 6);
  let q = 0;
  for (let j = 0; j < nw - 1; j++) {
    for (let i = 0; i < nu - 1; i++) {
      const a = j * nu + i, b = a + 1, c = a + nu, d = c + 1;
      idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d;
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  g.setIndex(new BufferAttribute(idx, 1));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return { g, y0 };
}

// ---------------------------------------------------------------- vormpjes
function kleur(geo, c) {
  const col = new Color(c);
  const n = geo.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
  geo.setAttribute('color', new BufferAttribute(a, 3));
  if (geo.index) return geo.toNonIndexed();
  return geo;
}
function samen(lijst) {
  const g = mergeGeometries(lijst.map((x) => (x.index ? x.toNonIndexed() : x)).map((x) => { x.deleteAttribute('uv'); return x; }));
  g.computeBoundingSphere();
  return g;
}

function rotsGeo(zaad) {
  const rnd = zaadRng(zaad);
  const g = new IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  // elke hoek een eigen afwijking, gelijke hoeken gelijk (anders scheurt de rots)
  const afw = new Map();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = Math.round(x * 100) + ',' + Math.round(y * 100) + ',' + Math.round(z * 100);
    let f = afw.get(k);
    if (f === undefined) { f = 0.72 + rnd() * 0.5; afw.set(k, f); }
    p.setXYZ(i, x * f * 1.15, y * f * (y > 0 ? 0.85 : 1), z * f);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal;
  const kl = new Float32Array(p.count * 3);
  const sneeuw = new Color(0xf1f5fb), rots = new Color(0x6f7782), rots2 = new Color(0x585f69);
  for (let f = 0; f < p.count; f += 3) {
    const ny = (n.getY(f) + n.getY(f + 1) + n.getY(f + 2)) / 3;
    const c = ny > 0.6 ? sneeuw : (rnd() < 0.5 ? rots : rots2);
    for (let v = 0; v < 3; v++) { kl[(f + v) * 3] = c.r; kl[(f + v) * 3 + 1] = c.g; kl[(f + v) * 3 + 2] = c.b; }
  }
  g.setAttribute('color', new BufferAttribute(kl, 3));
  return g;
}

function muntGeo() {
  const rand = new CylinderGeometry(0.55, 0.55, 0.1, 20, 1);
  rand.rotateX(Math.PI / 2);
  const binnen = new CylinderGeometry(0.4, 0.4, 0.13, 16, 1);
  binnen.rotateX(Math.PI / 2);
  const g = mergeGeometries([rand, binnen]);
  return g;
}

// Een stopwatch: tealkleurige rand, witte wijzerplaat, twee wijzers en een knop bovenop. Staat rechtop, zoals een munt.
function klokGeo() {
  const delen = [
    kleur(new TorusGeometry(0.5, 0.1, 10, 30), 0x22c3aa),
    kleur(new CylinderGeometry(0.47, 0.47, 0.09, 30, 1).rotateX(Math.PI / 2), 0xf7fbff),
    kleur(new BoxGeometry(0.07, 0.36, 0.05).translate(0, 0.15, 0.06), 0x16323a),
    kleur(new BoxGeometry(0.26, 0.07, 0.05).translate(0.11, 0, 0.065), 0x16323a),
    kleur(new BoxGeometry(0.07, 0.36, 0.05).translate(0, 0.15, -0.06), 0x16323a),
    kleur(new BoxGeometry(0.26, 0.07, 0.05).translate(-0.11, 0, -0.065), 0x16323a),
    kleur(new CylinderGeometry(0.075, 0.075, 0.2, 10).translate(0, 0.68, 0), 0x22c3aa),
    kleur(new CylinderGeometry(0.15, 0.15, 0.08, 12).translate(0, 0.8, 0), 0x22c3aa),
    kleur(new BoxGeometry(0.12, 0.14, 0.1).rotateZ(-0.75).translate(0.4, 0.46, 0), 0x22c3aa),
  ];
  return samen(delen);
}

function paalGeo() {
  const onder = kleur(new CylinderGeometry(0.035, 0.04, 1.3, 6).translate(0, 0.65, 0), 0x22262d);
  const boven = kleur(new CylinderGeometry(0.035, 0.035, 0.55, 6).translate(0, 1.575, 0), 0xff7a1a);
  const band = kleur(new CylinderGeometry(0.037, 0.037, 0.08, 6).translate(0, 1.2, 0), 0xf4f6fb);
  return samen([onder, boven, band]);
}

function stoelGeo() {
  const delen = [
    kleur(new BoxGeometry(0.06, 2.3, 0.06).translate(0, -1.15, 0), 0x3d4450),        // stang
    kleur(new BoxGeometry(0.14, 0.12, 0.14).translate(0, 0.0, 0), 0x2a2f37),          // klem op de kabel
    kleur(new BoxGeometry(1.25, 0.08, 0.5).translate(0, -2.3, -0.12), 0x2f8f86),      // zitting
    kleur(new BoxGeometry(1.25, 0.62, 0.07).translate(0, -1.98, 0.14), 0x2f8f86),     // rugleuning
    kleur(new BoxGeometry(1.3, 0.05, 0.05).translate(0, -1.75, -0.42), 0x3d4450),     // beugel
    kleur(new BoxGeometry(0.05, 0.6, 0.05).translate(-0.63, -2.0, -0.12), 0x3d4450),
    kleur(new BoxGeometry(0.05, 0.6, 0.05).translate(0.63, -2.0, -0.12), 0x3d4450),
  ];
  return samen(delen);
}

function mastGeo() {
  const delen = [
    kleur(new CylinderGeometry(0.22, 0.36, 9.2, 8).translate(0, 4.6, 0), 0x5b6570),
    kleur(new BoxGeometry(5.4, 0.32, 0.36).translate(0, 9.05, 0), 0xd8a21c),
    kleur(new CylinderGeometry(0.28, 0.28, 0.18, 12).rotateZ(Math.PI / 2).translate(-2.1, 9.35, 0), 0x2a2f37),
    kleur(new CylinderGeometry(0.28, 0.28, 0.18, 12).rotateZ(Math.PI / 2).translate(2.1, 9.35, 0), 0x2a2f37),
    kleur(new BoxGeometry(0.9, 0.25, 0.9).translate(0, 0.1, 0), 0x8a929c),
  ];
  return samen(delen);
}

function hutGroep(groot) {
  const g = new Group();
  const hout = new MeshStandardMaterial({ color: 0x6a4630, roughness: 0.9 });
  const donker = new MeshStandardMaterial({ color: 0x3c2a1f, roughness: 0.9 });
  const sneeuw = new MeshStandardMaterial({ color: 0xf3f7fd, roughness: 0.8 });
  const steen = new MeshStandardMaterial({ color: 0x7c828b, roughness: 0.95 });
  const raam = new MeshStandardMaterial({ color: 0x2b1d10, emissive: 0xffb453, emissiveIntensity: 2.6, roughness: 0.5 });
  const B = groot ? 7 : 4.6, D = groot ? 5.6 : 4, H = groot ? 3.4 : 2.7;
  const schaduw = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const muur = schaduw(new Mesh(new BoxGeometry(B, H + 2, D), hout));
  muur.position.y = H / 2 - 1;
  g.add(muur);
  // houten balken
  for (let i = 0; i < 5; i++) {
    const balk = new Mesh(new BoxGeometry(B + 0.08, 0.07, D + 0.08), donker);
    balk.position.y = 0.4 + i * (H - 0.5) / 4;
    g.add(balk);
  }
  // dak met sneeuw
  const helling = 0.62, lang = (D / 2 + 0.6) / Math.cos(helling);
  for (const k of [-1, 1]) {
    const dak = schaduw(new Mesh(new BoxGeometry(B + 1.0, 0.22, lang), donker));
    dak.position.set(0, H + Math.tan(helling) * (D / 4 + 0.3) - 0.05, k * (D / 4 + 0.15));
    dak.rotation.x = k * helling;
    g.add(dak);
    const laag = schaduw(new Mesh(new BoxGeometry(B + 1.1, 0.32, lang + 0.04), sneeuw));
    laag.position.copy(dak.position).add(new Vector3(0, 0.2, 0));
    laag.rotation.x = k * helling;
    g.add(laag);
  }
  const gevel = new Mesh(new ConeGeometry(1, 1, 3), hout);
  gevel.visible = false;
  g.add(gevel);
  // schoorsteen
  const sch = schaduw(new Mesh(new BoxGeometry(0.6, 1.6, 0.6), steen));
  sch.position.set(B * 0.28, H + 1.2, -D * 0.12);
  g.add(sch);
  // warme ramen
  const nR = groot ? 3 : 2;
  for (let i = 0; i < nR; i++) {
    const r = new Mesh(new BoxGeometry(0.75, 0.75, 0.06), raam);
    r.position.set(-B / 2 + (i + 0.5) * (B / nR), H * 0.55, D / 2 + 0.02);
    g.add(r);
    const r2 = r.clone();
    r2.position.z = -D / 2 - 0.02;
    g.add(r2);
  }
  const deur = new Mesh(new BoxGeometry(0.06, 1.9, 1.0), donker);
  deur.position.set(B / 2 + 0.03, 0.95, 0);
  g.add(deur);
  g.userData.straal = Math.max(B, D) * 0.62;
  return g;
}

// ---------------------------------------------------------------- rails
// Een rail is een lijn van punten (bergaf). d = afstand langs de rail, over de grond gemeten.
function maakRailLijn(punten, soort, breed) {
  const n = punten.length / 3;
  const cum = new Float32Array(n);
  for (let i = 1; i < n; i++) {
    const dx = punten[i * 3] - punten[i * 3 - 3], dz = punten[i * 3 + 2] - punten[i * 3 - 1];
    cum[i] = cum[i - 1] + Math.hypot(dx, dz);
  }
  return { soort, breed, pts: punten, cum, len: cum[n - 1], n };
}
export function railPunt(r, d, uit) {
  const { pts, cum, n } = r;
  d = Math.max(0, Math.min(r.len, d));
  let i = r.hint || 0;
  if (i > n - 2 || cum[i] > d) i = 0;
  while (i < n - 2 && cum[i + 1] < d) i++;
  r.hint = i;
  const l = cum[i + 1] - cum[i] || 1;
  const t = (d - cum[i]) / l;
  const o = i * 3;
  uit.x = pts[o] + (pts[o + 3] - pts[o]) * t;
  uit.y = pts[o + 1] + (pts[o + 4] - pts[o + 1]) * t;
  uit.z = pts[o + 2] + (pts[o + 5] - pts[o + 2]) * t;
  uit.dx = (pts[o + 3] - pts[o]) / l;
  uit.dz = (pts[o + 5] - pts[o + 2]) / l;
  uit.dy = (pts[o + 4] - pts[o + 1]) / l;       // stijging per meter
  return uit;
}
export function railDichtst(r, x, z, uit) {
  const { pts, cum, n } = r;
  let best = Infinity;
  for (let i = 0; i < n - 1; i++) {
    const o = i * 3;
    const ax = pts[o], az = pts[o + 2];
    const vx = pts[o + 3] - ax, vz = pts[o + 5] - az;
    const l2 = vx * vx + vz * vz || 1;
    let t = ((x - ax) * vx + (z - az) * vz) / l2;
    const buiten = t < 0 ? -t : t > 1 ? t - 1 : 0;
    t = Math.max(0, Math.min(1, t));
    const px = ax + vx * t, pz = az + vz * t;
    const lat = Math.hypot(x - px, z - pz) + buiten * 50;
    if (lat < best) {
      best = lat;
      uit.lat = Math.hypot(x - px, z - pz);
      uit.px = px; uit.pz = pz;
      uit.d = cum[i] + t * (cum[i + 1] - cum[i]);
      uit.y = pts[o + 1] + (pts[o + 4] - pts[o + 1]) * t;
      uit.buiten = buiten > 0;
    }
  }
  return uit;
}

// ---------------------------------------------------------------- de dingen
export class Dingen {
  constructor(scene, mats, niveau) {
    this.scene = scene;
    this.niveau = niveau;
    this.matSchans = mats.schans;          // sneeuw zonder rots
    this.vormen = new Map();               // vak -> [vorm]  (schansen en bulten)
    this.items = [];                       // alles met een mesh, om op te ruimen
    this.rails = [];
    this.rotsen = [];
    this.hutten = [];
    this.liften = [];
    this.bogen = [];                       // bogen van de minigames: { soort, x, z, fx, fz, rx, rz, half, s }
    this.pipes = [];                       // halfpipes (zie pipeHoogte)
    this.banen = [];                       // banen van de race tegen de Kerstman (zie kerst.js)
    this.munten = new Map();               // vak -> [munt]
    this._p = {}; this._d = {};

    extraHoogte.lijst.length = 0;
    extraHoogte.lijst.push((x, z) => this.extra(x, z));

    // materialen
    this.matRail = new MeshStandardMaterial({ color: 0xff7f86, metalness: 0.65, roughness: 0.28 });
    this.matRailPaal = new MeshStandardMaterial({ color: 0x39414c, metalness: 0.5, roughness: 0.45 });
    this.matBoxTop = new MeshStandardMaterial({ color: 0xeef2f6, metalness: 0.1, roughness: 0.25 });
    this.matBoxZij = new MeshStandardMaterial({ color: 0x2f8f86, metalness: 0.1, roughness: 0.5 });
    this.matLijn = new MeshStandardMaterial({ color: 0xff8d90, roughness: 0.6, emissive: 0xff5a60, emissiveIntensity: 0.25 });
    this.matVlag = new MeshStandardMaterial({ color: 0xffd166, roughness: 0.7 });
    this.matKabel = new MeshStandardMaterial({ color: 0x1c2027, metalness: 0.7, roughness: 0.35 });
    this.matKleur = new MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.1, flatShading: true });
    this.matRots = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true });
    this.matMunt = new MeshStandardMaterial({ color: 0xffc83d, metalness: 1, roughness: 0.26, emissive: 0x8a5a00, emissiveIntensity: 0.85 });

    // munten: één InstancedMesh met een lijst vrije plekken
    this.muntMax = 900;
    this.muntMesh = new InstancedMesh(muntGeo(), this.matMunt, this.muntMax);
    this.muntMesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.muntMesh.frustumCulled = false;
    this.muntMesh.castShadow = false;
    this.muntVrij = [];
    for (let i = this.muntMax - 1; i >= 0; i--) this.muntVrij.push(i);
    this.muntLeeg = new Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.muntMax; i++) this.muntMesh.setMatrixAt(i, this.muntLeeg);
    this.muntMesh.count = 0;               // alleen tekenen tot de hoogste plek die in gebruik is
    scene.add(this.muntMesh);
    this.muntActief = new Set();

    // klokjes: extra tijd. Zelfde werkwijze als de munten.
    this.matKlok = new MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.15, emissive: 0x0f5a50, emissiveIntensity: 0.55 });
    this.klokMax = 120;
    this.klokMesh = new InstancedMesh(klokGeo(), this.matKlok, this.klokMax);
    this.klokMesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.klokMesh.frustumCulled = false;
    this.klokMesh.castShadow = true;
    this.klokVrij = [];
    for (let i = this.klokMax - 1; i >= 0; i--) this.klokVrij.push(i);
    for (let i = 0; i < this.klokMax; i++) this.klokMesh.setMatrixAt(i, this.muntLeeg);
    this.klokMesh.count = 0;
    scene.add(this.klokMesh);
    this.klokken = new Map();              // vak -> [klok]
    this.klokActief = new Set();

    // rotsen
    this.rotsGeos = [rotsGeo(11), rotsGeo(23), rotsGeo(37)];
    this.rotsMeshes = this.rotsGeos.map((g) => {
      const m = new InstancedMesh(g, this.matRots, 240);
      m.castShadow = true; m.receiveShadow = true; m.count = 0; m.frustumCulled = false;
      scene.add(m);
      return m;
    });

    // paaltjes langs de piste
    this.paalMax = 600;
    this.paalMesh = new InstancedMesh(paalGeo(), this.matKleur, this.paalMax);
    this.paalMesh.castShadow = true;
    this.paalMesh.count = 0;
    this.paalMesh.frustumCulled = false;
    scene.add(this.paalMesh);
    this.palen = [];

    this.stoel = stoelGeo();
    this.mast = mastGeo();

    this._m = new Matrix4(); this._q = new Quaternion(); this._v = new Vector3(); this._s = new Vector3(1, 1, 1); this._y = new Vector3(0, 1, 0);
    this.tijd = 0;
    this.ruim = null;                      // (x, z, r): haalt bomen weg; zet spel.js
  }

  vrij(x, z, r) { if (this.ruim) this.ruim(x, z, r); }

  // ---------------- extra hoogte voor de beweging
  extra(x, z) {
    const v = vak(-z);
    let h = 0;
    for (let i = v - 1; i <= v + 1; i++) {
      const lijst = this.vormen.get(i);
      if (!lijst) continue;
      for (let k = 0; k < lijst.length; k++) {
        const f = lijst[k];
        h += f.soort === 'schans' ? schansHoogte(f, x, z) : f.soort === 'pipe' ? pipeHoogte(f, x, z)
          : f.soort === 'baan' ? (-z >= f.s && -z < f.sEind ? baanHoogte(f.f, x, z) : 0) : bultHoogte(f, x, z);
      }
    }
    return h;
  }

  // de schans waar je op of vlak voor rijdt, of null
  schansOnder(x, z) {
    const v = vak(-z);
    for (let i = v - 1; i <= v + 1; i++) {
      const lijst = this.vormen.get(i);
      if (!lijst) continue;
      for (let j = 0; j < lijst.length; j++) {
        const f = lijst[j];
        if (f.soort !== 'schans') continue;
        const dx = x - f.x, dz = z - f.z;
        const u = dx * f.dx + dz * f.dz;
        if (u < -3 || u > f.L) continue;
        if (Math.abs(dz * f.dx - dx * f.dz) > f.hw + f.zij) continue;
        return f;
      }
    }
    return null;
  }

  voegVorm(f, sBegin) {
    const v = vak(sBegin);
    let lijst = this.vormen.get(v);
    if (!lijst) { lijst = []; this.vormen.set(v, lijst); }
    lijst.push(f);
    f.vak = v;
  }

  // ---------------- nieuwe rit
  nieuw(zaad) {
    this.wisAlles();
    this.rnd = zaadRng(zaad >>> 0);
    this.sGen = 40;
    this.hutS = 420;
    this.liftS = 520;
    this.zij = { '-1': 160, '1': 330 };
    this.mid = { '-1': 250, '1': 190 };
    this.paalS = 0;
    this.klokS = 230;
    this.huisjeKant = this.rnd() < 0.5 ? -1 : 1;
    this.pipeS = -300;                     // de eerste halfpipe na ongeveer 450 meter
    this.baanS = -500 + this.rnd() * 400;  // de eerste Kerstman-baan na ongeveer 1000 tot 1400 meter
    this.eerste = true;
  }

  wisAlles() {
    for (const it of this.items) { this.scene.remove(it.obj); it.obj.traverse?.((o) => { if (o.geometry && o.geometry !== this.stoel && o.geometry !== this.mast) o.geometry.dispose(); }); }
    this.items = []; this.rails = []; this.rotsen = []; this.hutten = []; this.liften = []; this.bogen = []; this.pipes = []; this.banen = [];
    this.vormen.clear();
    for (const lijst of this.munten.values()) for (const m of lijst) this.muntWeg(m);
    this.munten.clear();
    this.muntVrij.length = 0;
    for (let i = this.muntMax - 1; i >= 0; i--) this.muntVrij.push(i);
    this.muntMesh.count = 0;
    for (const lijst of this.klokken.values()) for (const k of lijst) this.klokWeg(k);
    this.klokken.clear();
    this.klokVrij.length = 0;
    for (let i = this.klokMax - 1; i >= 0; i--) this.klokVrij.push(i);
    this.klokMesh.count = 0;
    this.palen = [];
    this.paalMesh.count = 0;
    for (const m of this.rotsMeshes) m.count = 0;
  }

  // ---------------- plaatsen
  vrijVanDrop(sa, sb, x, marge = 25) {
    for (let s = sa; s <= sb + 380; s += 380) {
      const p = plateauInfo(s);
      if (!p.aan) continue;
      if (Math.abs(x - p.x) < p.b + marge && sb > p.s0 - 10 && sa < p.sc + 40) return p.sc + 45;
    }
    return 0;
  }

  // Een schans. H is de hoogte op vlakke grond. Op een steile helling wijst de lip dan bijna niet omhoog,
  // dus maken we hem daar hoger (mee = hoeveel van de helling we goedmaken). Dan vlieg je echt omhoog.
  schans(s, x, L, H, hw, richting, metMunten = true, geheim = false, mee = 0.6) {
    const z = -s;
    const h = richting ?? valHoek(x, z);
    const dx = Math.sin(h), dz = -Math.cos(h);
    const lx0 = x + dx * L, lz0 = z + dz * L;
    const m = Math.max(0, (hoogte(lx0 - dx * 2, lz0 - dz * 2) - hoogte(lx0 + dx * 2, lz0 + dz * 2)) / 4);
    const Hn = Math.min(H * 2.2, H + mee * m * L / 2);
    const rug = 0.45 + 0.12 * Hn, zij = 0.9 + 0.3 * Hn;
    const k = { soort: 'schans', x, z, dx, dz, L, H: Hn, hw, rug, zij, s, sEind: s + L, geheim };
    this.voegVorm(k, s);
    const vrijTot = L + 24 + 8 * Hn;
    for (let d = -6; d <= vrijTot; d += 5) this.vrij(x + dx * d, z + dz * d, hw + zij + 4 + (d > L ? 3 : 0));
    // lapje sneeuw
    const us = [];
    for (let i = 0; i <= 14; i++) us.push(-0.2 + (L + 0.2) * (i / 14));
    for (let i = 1; i <= 3; i++) us.push(L + rug * (i / 3));
    us.push(L + rug + 0.17);
    const ws = [];
    const wr = [0, 0.25, 0.5, 0.75, 0.9, 1.05].map((f) => f * zij / 0.9);
    for (let i = wr.length - 1; i >= 0; i--) ws.push(-(hw + wr[i]));
    for (let i = 1; i < 6; i++) ws.push(-hw + (2 * hw) * (i / 6));
    for (let i = 0; i < wr.length; i++) ws.push(hw + wr[i]);
    const { g, y0 } = lapje(x, z, k.dx, k.dz, -k.dz, k.dx, us, ws, (px, pz) => schansHoogte(k, px, pz));
    const grp = new Group();
    const mesh = new Mesh(g, this.matSchans);
    mesh.castShadow = true; mesh.receiveShadow = true;
    grp.add(mesh);
    // gekleurde lijn op de rand en twee vlaggetjes
    const lx = x + k.dx * (L - 0.05), lz = z + k.dz * (L - 0.05);
    const vx = x + k.dx * (L - 0.45), vz = z + k.dz * (L - 0.45);
    const yLip = hoogte(lx, lz) + schansHoogte(k, lx, lz), yVoor = hoogte(vx, vz) + schansHoogte(k, vx, vz);
    const lijn = new Mesh(new BoxGeometry(2 * hw, 0.05, 0.16), this.matLijn);
    lijn.position.set(lx - x, yLip - y0 + 0.02, lz - z);
    lijn.rotation.order = 'YXZ';
    lijn.rotation.y = -h;
    lijn.rotation.x = Math.atan((yLip - yVoor) / 0.4);
    grp.add(lijn);
    for (const kant of [-1, 1]) {
      const fx = lx - k.dz * kant * (hw + zij + 0.5), fz = lz + k.dx * kant * (hw + zij + 0.5);
      const paal = new Mesh(new CylinderGeometry(0.03, 0.03, 1.9, 5), this.matRailPaal);
      paal.position.set(fx - x, hoogte(fx, fz) + 0.95 - y0, fz - z);
      paal.castShadow = true;
      grp.add(paal);
      const vlag = new Mesh(new BoxGeometry(0.02, 0.42, 0.62), geheim ? this.matLijn : this.matVlag);
      vlag.position.set(fx - x, hoogte(fx, fz) + 1.65 - y0, fz - z + 0.0);
      vlag.rotation.y = -h + Math.PI / 2;
      vlag.position.x += Math.sin(h) * 0.31; vlag.position.z += -Math.cos(h) * 0.31;
      grp.add(vlag);
    }
    grp.position.set(x, y0, z);
    this.scene.add(grp);
    this.items.push({ obj: grp, sEind: s + L + 10 });
    if (metMunten) this.muntBoog(k, 21, 7, this.rnd() < (geheim ? 0.6 : 0.3));
    return k;
  }

  // munten langs de vlucht na een schans (met de snelheid die je daar ongeveer hebt)
  muntBoog(k, v = 21, aantal = 7, klokOok = false) {
    const lx = k.x + k.dx * k.L, lz = k.z + k.dz * k.L;
    const ly = hoogte(lx, lz) + k.H;
    const bx = k.x + k.dx * (k.L - 0.6), bz = k.z + k.dz * (k.L - 0.6);
    const by = hoogte(bx, bz) + k.H * ((k.L - 0.6) / k.L) ** 2;
    let vy = (ly - by) / 0.6 * v;
    let x = lx, y = ly, z = lz, t = 0, gezet = 0, volgende = 0.16;
    const dt = 0.02;
    while (t < 4 && gezet < aantal) {
      vy -= 22 * dt; y += vy * dt; x += k.dx * v * dt; z += k.dz * v * dt; t += dt;
      if (y < hoogte(x, z) + 0.1) break;
      if (t >= volgende) { if (klokOok && gezet === 3) this.klok(x, y + 1.2, z); else this.munt(x, y + 1.0, z); gezet++; volgende += 0.17; }
    }
  }

  bult(s, x, A, R) {
    const b = { soort: 'bult', x, z: -s, A, R, s };
    this.voegVorm(b, s - R);
    this.vrij(x, -s, R + 3);
    const us = [], ws = [];
    for (let i = 0; i <= 12; i++) { us.push(-R - 0.3 + (2 * R + 0.6) * (i / 12)); ws.push(-R - 0.3 + (2 * R + 0.6) * (i / 12)); }
    const { g, y0 } = lapje(x, -s, 1, 0, 0, 1, us, ws, (px, pz) => bultHoogte(b, px, pz));
    const mesh = new Mesh(g, this.matSchans);
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.position.set(x, y0, -s);
    this.scene.add(mesh);
    this.items.push({ obj: mesh, sEind: s + R + 10 });
    return b;
  }

  // ---------------- de halfpipe: zie pipeHoogte. s = begin, off = opzij van het midden van de piste.
  pipe(s, off) {
    const L = 96, B = 4, R = 5.5, D = 2.5, S = 6, fade = 14;
    const hoek = Math.atan((midden(s + L) - midden(s)) / L);
    const ax = Math.sin(hoek), az = -Math.cos(hoek), bx = Math.cos(hoek), bz = Math.sin(hoek);
    const x = midden(s) + off, z = -s;
    const f = { soort: 'pipe', x, z, ax, az, bx, bz, hoek, L, B, R, D, S, fade, half: B + R + D + S, s, sEind: s + L * Math.cos(hoek) };
    this.voegVorm(f, s);
    this.pipes.push(f);
    for (let u = -14; u <= L + 14; u += 7) this.vrij(x + ax * u, z + az * u, f.half + 8);
    // de sneeuw: vlak bij de rand veel punten, want daar gaat de wand recht omhoog
    const us = [];
    for (let u = 0; u <= L + 0.01; u += 2) us.push(u);
    const kant = [B - 0.6, B];
    for (let i = 1; i <= 12; i++) kant.push(B + R * Math.sin((i / 12) * Math.PI / 2));
    kant.push(B + R + 0.25, B + R + D * 0.5, B + R + D);
    for (let i = 1; i <= 4; i++) kant.push(B + R + D + S * (i / 4));
    kant.push(B + R + D + S + 0.3);
    const ws = [...kant.map((w) => -w).reverse(), 0, ...kant];
    const { g, y0 } = lapje(x, z, ax, az, bx, bz, us, ws, (px, pz) => pipeHoogte(f, px, pz));
    const grp = new Group();
    const mesh = new Mesh(g, this.matSchans);
    mesh.castShadow = true; mesh.receiveShadow = true;
    grp.add(mesh);
    // een gekleurde rand bovenop elke wand (zo zie je waar de wand ophoudt)
    for (const k of [-1, 1]) {
      const pts = [];
      for (let u = fade * 0.4; u <= L - fade * 0.4 + 0.01; u += 4) {
        const Rf = pipeStraal(f, u), w = k * (B + Rf);
        const px = x + ax * u + bx * w, pz = z + az * u + bz * w;
        pts.push(new Vector3(px - x, hoogte(px, pz) + Rf + 0.05 - y0, pz - z));
      }
      grp.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), pts.length * 3, 0.08, 6, false), this.matLijn));
    }
    grp.position.set(x, y0, z);
    this.scene.add(grp);
    this.items.push({ obj: grp, sEind: f.sEind + 15 });
    // een bord bij de ingang
    const bord = maakBord(3.0, 1.3, '#1f5f4e', '#ffffff', [
      { t: 'HALFPIPE', px: 116, kleur: '#ffffff', y: 0.42 },
      { t: 'Stuur links en rechts', px: 44, kleur: '#ffd166', y: 0.78 },
    ]);
    const bu = -8, bw = f.half + 2.5, bxp = x + ax * bu + bx * bw, bzp = z + az * bu + bz * bw;
    bord.position.set(bxp, hoogte(bxp, bzp) - 0.1, bzp);
    bord.rotation.y = -hoek - 0.35;
    this.scene.add(bord);
    this.items.push({ obj: bord, sEind: s + 10 });
    // munten hoog boven de rand: die pak je als je hoog uit de pipe vliegt
    for (let i = 0; i < 4; i++) {
      const u = 26 + i * 15, k = i % 2 ? -1 : 1, Rf = pipeStraal(f, u), w = k * (B + Rf - 0.9);
      const px = x + ax * u + bx * w, pz = z + az * u + bz * w;
      this.munt(px, hoogte(px, pz) + Rf + 2.3, pz);
    }
    return f;
  }

  // ---------------- de race tegen de Kerstman: een afgezette baan (zie kerst.js). s = de start.
  kerstBaan(s) {
    const f = maakBaan(s, this.rnd), L = f.L;
    // de vorm in stukken van SEG meter, zodat extra() hem snel vindt
    for (let a = 0; a < L; a += SEG) this.voegVorm({ soort: 'baan', f, s: s + a, sEind: s + Math.min(L, a + SEG) + (a + SEG >= L ? 3 : 0) }, s + a);
    this.banen.push(f);
    for (let u = -12; u <= L + 12; u += 6) { const uu = Math.max(0, Math.min(L, u)); this.vrij(f.xc[uu], -(s + u), f.half + BAAN.rand + 5); }
    const grp = baanBeeld(f, this.matSchans, this.matKleur);
    this.scene.add(grp);
    this.items.push({ obj: grp, sEind: s + L + 25 });
    // de rode startboog (rijd erdoor: de race begint) en de finish
    const b = this.boog('kerst', s + 1.5, f.xc[2], f.hk[2], false);
    b.baan = f; f.boog = b;
    this.boog('finish', s + L - 5, f.xc[L - 5], f.hk[L - 5], false);
    // munten boven de landing van elke schans
    for (const k of f.schansen) {
      for (let i = 0; i < 3; i++) {
        const u = Math.min(L - 1, k.u + k.Lr + k.top + 1 + i * 3), x = f.xc[u], z = -(s + u);
        this.munt(x, hoogte(x, z) + baanHoogte(f, x, z) + 2.6 - i * 0.5, z);
      }
    }
    return f;
  }

  // Ben je op of vlak bij een Kerstman-baan? Dan die baan; uit krijgt u, wn (opzij), a, xc, c en hk (zie baanMaat).
  baanBij(x, z, uit) {
    for (const f of this.banen) if (baanMaat(f, x, z, uit) && uit.a < f.half + BAAN.rand + 4) return f;
    return null;
  }
  // Staat er een Kerstman-baan op afstand s, binnen marge meter van x? (om andere dingen er niet op te zetten)
  baanDichtbij(s, x, marge) {
    for (const f of this.banen) if (s > f.s - 40 && s < f.sEind + 30 && Math.abs(x - baanMidden(f, s)) < f.half + BAAN.rand + marge) return f;
    return null;
  }

  // Ben je in een halfpipe (tussen de wanden)? Dan die pipe; uit krijgt u, w en de straal van de wand hier.
  // nu = de pipe waar je al in rijdt: dan tel je de rand zelf nog mee.
  pipeBij(x, z, uit, nu) {
    for (const f of this.pipes) {
      const dx = x - f.x, dz = z - f.z;
      const u = dx * f.ax + dz * f.az;
      if (u <= 0.5 || u >= f.L - 0.5) continue;
      const w = dx * f.bx + dz * f.bz, Rf = pipeStraal(f, u);
      if (Math.abs(w) > f.B + Rf + (f === nu ? 0.03 : -0.05)) continue;
      uit.u = u; uit.w = w; uit.Rf = Rf;
      return f;
    }
    return null;
  }
  pipeMaat(f, x, z, uit) {
    const dx = x - f.x, dz = z - f.z;
    uit.u = dx * f.ax + dz * f.az; uit.w = dx * f.bx + dz * f.bz; uit.Rf = pipeStraal(f, uit.u);
    return uit;
  }

  // rechte rail of box: start bij (s, x), loopt bergaf
  // een rail of box die recht achter schans k begint
  railNa(k, soort, afstand, lengte, boven) {
    const d = k.L + k.rug + afstand;
    return this.rail(soort, -(k.z + k.dz * d), k.x + k.dx * d, lengte, boven, Math.atan2(k.dx, -k.dz));
  }

  rail(soort, s, x, lengte, boven, richting) {
    const z = -s;
    const h = richting ?? valHoek(x, z);
    const dx = Math.sin(h), dz = -Math.cos(h);
    const ax = x, az = z, bx = x + dx * lengte, bz = z + dz * lengte;
    let ya = hoogte(ax, az) + boven, yb = hoogte(bx, bz) + boven;
    let tekort = 0;
    for (let t = 0; t <= 1.0001; t += 0.04) {
      const px = ax + (bx - ax) * t, pz = az + (bz - az) * t;
      tekort = Math.max(tekort, hoogte(px, pz) + boven * 0.75 - (ya + (yb - ya) * t));
    }
    ya += tekort; yb += tekort;
    const breed = soort === 'box' ? 0.8 : soort === 'hoog' ? 0.75 : 0.62;
    const r = maakRailLijn(new Float32Array([ax, ya, az, bx, yb, bz]), soort, breed);
    r.s = s; r.sEind = s + lengte;
    for (let d = -4; d <= lengte + 18; d += 4) this.vrij(ax + dx * d, az + dz * d, 5);
    // beeld
    const grp = new Group();
    const L3 = Math.hypot(bx - ax, yb - ya, bz - az);
    const midx = (ax + bx) / 2 - ax, midy = (ya + yb) / 2 - ya, midz = (az + bz) / 2 - az;
    const hel = Math.atan2(yb - ya, Math.hypot(bx - ax, bz - az));
    if (soort === 'box') {
      const top = new Mesh(new BoxGeometry(0.56, 0.06, L3), this.matBoxTop);
      top.position.set(midx, midy - 0.03, midz);
      top.rotation.order = 'YXZ'; top.rotation.y = -h; top.rotation.x = hel;
      top.castShadow = true; top.receiveShadow = true;
      grp.add(top);
      const zij = new Mesh(new BoxGeometry(0.5, 0.36, L3 - 0.1), this.matBoxZij);
      zij.position.set(midx, midy - 0.24, midz);
      zij.rotation.copy(top.rotation);
      zij.castShadow = true;
      grp.add(zij);
    } else {
      const buis = new Mesh(new CylinderGeometry(0.045, 0.045, L3, 12, 1), this.matRail);
      buis.position.set(midx, midy, midz);
      buis.quaternion.setFromUnitVectors(this._y, new Vector3(bx - ax, yb - ya, bz - az).normalize());
      buis.castShadow = true;
      grp.add(buis);
    }
    // paaltjes naar de grond
    const nP = Math.max(2, Math.round(lengte / 3.2) + 1);
    for (let i = 0; i < nP; i++) {
      const t = (i + 0.5) / nP;
      const px = ax + (bx - ax) * t, pz = az + (bz - az) * t, py = ya + (yb - ya) * t - (soort === 'box' ? 0.4 : 0.04);
      const gy = hoogte(px, pz) - 0.3;
      const hP = Math.max(0.2, py - gy);
      const paal = new Mesh(new CylinderGeometry(0.04, 0.05, hP, 6), this.matRailPaal);
      paal.position.set(px - ax, gy + hP / 2 - ya, pz - az);
      paal.castShadow = true;
      grp.add(paal);
    }
    grp.position.set(ax, ya, az);
    this.scene.add(grp);
    this.items.push({ obj: grp, sEind: s + lengte + 10 });
    this.rails.push(r);
    // munten erboven
    for (let d = 2.5; d < lengte - 1; d += 2.6) this.munt(ax + dx * d, ya + (yb - ya) * (d / lengte) + 1.25, az + dz * d);
    return r;
  }

  rots(s, x, r) {
    const y = hoogte(x, -s) - 0.3 * r;
    const soort = Math.floor(this.rnd() * 3);
    const o = { x, y, z: -s, r, s, soort, klaar: false, hoek: this.rnd() * Math.PI * 2 };
    this.rotsen.push(o);
    this.vrij(x, -s, r + 2.5);
    this.zetRotsen();
    return o;
  }

  zetRotsen() {
    const tel = [0, 0, 0];
    for (const o of this.rotsen) {
      const mesh = this.rotsMeshes[o.soort];
      if (tel[o.soort] >= 240) continue;
      this._q.setFromAxisAngle(this._y, o.hoek);
      this._v.set(o.x, o.y, o.z);
      this._s.set(o.r, o.r * 0.78, o.r * 1.1);
      this._m.compose(this._v, this._q, this._s);
      mesh.setMatrixAt(tel[o.soort]++, this._m);
    }
    for (let i = 0; i < 3; i++) {
      this.rotsMeshes[i].count = tel[i];
      this.rotsMeshes[i].instanceMatrix.needsUpdate = true;
    }
    this._s.set(1, 1, 1);
  }

  // Een grote boog van een minigame (superg, lawine of finish) op afstand s, dwars op richting h (de rijrichting bergaf).
  // De opening is breed genoeg om er met snelheid door te rijden. Bomen eromheen gaan weg.
  boog(soort, s, x, h, opblazen = false) {
    const z = -s, m = boogMaat(soort);
    const fx = Math.sin(h), fz = -Math.cos(h), rx = Math.cos(h), rz = Math.sin(h);
    const grp = maakBoog(soort);
    // de voeten staan op de grond; staat de ene poot hoger, dan zakt de andere iets dieper weg
    const y = Math.min(hoogte(x - rx * m.B / 2, z - rz * m.B / 2), hoogte(x + rx * m.B / 2, z + rz * m.B / 2), hoogte(x, z));
    grp.position.set(x, y, z);
    grp.rotation.y = -h;
    if (opblazen) grp.scale.set(1, 0.001, 1);
    this.scene.add(grp);
    for (let d = -24; d <= 24; d += 6) this.vrij(x + fx * d, z + fz * d, m.B / 2 + 4);
    this.items.push({ obj: grp, sEind: s + 40 });
    const b = { soort, x, z, s, fx, fz, rx, rz, half: m.half, grp, t: opblazen ? 0 : 9, dVorig: null, klaar: false };
    this.bogen.push(b);
    return b;
  }

  // Staat er een boog van een minigame binnen r meter van (x, z)?
  boogBij(x, z, r) {
    for (const b of this.bogen) if (Math.hypot(b.x - x, b.z - z) < r) return b;
    return null;
  }

  hut(s, x, groot) {
    const z = -s;
    const g = hutGroep(groot);
    this.vrij(x, z, g.userData.straal + 6);
    let y = Infinity;
    for (const [ox, oz] of [[-3, -3], [3, -3], [-3, 3], [3, 3], [0, 0]]) y = Math.min(y, hoogte(x + ox, z + oz));
    g.position.set(x, y, z);
    g.rotation.y = -valHoek(x, z);
    this.scene.add(g);
    const o = { x, y, z, s, r: g.userData.straal, groot, gevonden: false, obj: g };
    this.hutten.push(o);
    this.items.push({ obj: g, sEind: s + 20 });
    return o;
  }

  munt(x, y, z) {
    if (!this.muntVrij.length) return null;
    const i = this.muntVrij.pop();
    if (i >= this.muntMesh.count) this.muntMesh.count = i + 1;
    const m = { x, y, z, i, weg: false, fase: (x * 0.37 + z * 0.11) % 6.28 };
    this.vrij(x, z, 2.6);
    const v = vak(-z);
    let lijst = this.munten.get(v);
    if (!lijst) { lijst = []; this.munten.set(v, lijst); }
    lijst.push(m);
    this.muntActief.add(m);
    return m;
  }

  muntWeg(m) {
    if (m.i < 0) return;
    this.muntMesh.setMatrixAt(m.i, this.muntLeeg);
    this.muntVrij.push(m.i);
    this.muntActief.delete(m);
    m.i = -1;
  }

  klok(x, y, z) {
    if (!this.klokVrij.length) return null;
    const i = this.klokVrij.pop();
    if (i >= this.klokMesh.count) this.klokMesh.count = i + 1;
    const k = { x, y, z, i, weg: false, fase: (x * 0.29 + z * 0.13) % 6.28 };
    this.vrij(x, z, 2.8);
    const v = vak(-z);
    let lijst = this.klokken.get(v);
    if (!lijst) { lijst = []; this.klokken.set(v, lijst); }
    lijst.push(k);
    this.klokActief.add(k);
    return k;
  }

  klokWeg(k) {
    if (k.i < 0) return;
    this.klokMesh.setMatrixAt(k.i, this.muntLeeg);
    this.klokVrij.push(k.i);
    this.klokActief.delete(k);
    k.i = -1;
  }

  // Pak klokjes binnen straal r. Geeft het aantal terug; de laatste staat in laatsteKlok.
  pakKlokken(x, y, z, r) {
    const v = vak(-z);
    let n = 0;
    for (let i = v - 1; i <= v + 1; i++) {
      const lijst = this.klokken.get(i);
      if (!lijst) continue;
      for (const k of lijst) {
        if (k.weg) continue;
        const dx = k.x - x, dy = k.y - y, dz = k.z - z;
        if (dx * dx + dy * dy + dz * dz < r * r) { k.weg = true; this.klokWeg(k); n++; this.laatsteKlok = k; }
      }
    }
    return n;
  }

  // het eerstvolgende klokje vóór je (voor de tip)
  klokVoor(s, x, max) {
    let beste = null, bd = max;
    for (const k of this.klokActief) {
      const d = -k.z - s;
      if (d < 0 || d > bd || Math.abs(k.x - x) > 60) continue;
      bd = d; beste = k;
    }
    return beste;
  }

  // Pak munten binnen straal r van (x,y,z). Geeft het aantal terug.
  pakMunten(x, y, z, r) {
    const v = vak(-z);
    let n = 0;
    for (let i = v - 1; i <= v + 1; i++) {
      const lijst = this.munten.get(i);
      if (!lijst) continue;
      for (const m of lijst) {
        if (m.weg) continue;
        const dx = m.x - x, dy = m.y - y, dz = m.z - z;
        if (dx * dx + dy * dy + dz * dz < r * r) { m.weg = true; this.muntWeg(m); n++; this.laatsteMunt = m; }
      }
    }
    return n;
  }

  muntRij(s0, aantal, stap, f) {
    for (let i = 0; i < aantal; i++) {
      const s = s0 + i * stap;
      const x = f(s, i);
      this.munt(x, hoogte(x, -s) + 1.0 + this.extra(x, -s), -s);
    }
  }

  // ---------------- skilift: masten, twee kabels en bewegende stoeltjes
  lift(sA, off, lengte) {
    const sB = sA + lengte;
    const ax = midden(sA) + off, az = -sA, bx = midden(sB) + off, bz = -sB;
    const lh = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / lh, uz = (bz - az) / lh;           // bergaf
    const px = -uz, pz = ux;                                  // rechts
    const binnen = off > 0 ? -1 : 1;                          // kant van de piste
    const nMast = Math.max(3, Math.round(lh / 46));
    const masten = [];
    for (let i = 0; i <= nMast; i++) {
      const t = i / nMast;
      const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      masten.push({ x, z, y: hoogte(x, z) + 9.35 });
    }
    // kabelpunten met een beetje doorhang
    const kabel = (kant) => {
      const pts = [];
      for (let i = 0; i < nMast; i++) {
        const a = masten[i], b = masten[i + 1];
        for (let k = 0; k < 8; k++) {
          const t = k / 8;
          const x = a.x + (b.x - a.x) * t + px * kant * 2.1, z = a.z + (b.z - a.z) * t + pz * kant * 2.1;
          const y = a.y + (b.y - a.y) * t - 0.9 * 4 * t * (1 - t);
          pts.push(x, y, z);
        }
      }
      const e = masten[nMast];
      pts.push(e.x + px * kant * 2.1, e.y, e.z + pz * kant * 2.1);
      return new Float32Array(pts);
    };
    for (let d = -30; d <= lh + 30; d += 8) this.vrij(ax + ux * d, az + uz * d, 7);
    const grp = new Group();
    const kabels = [];
    for (const kant of [-1, 1]) {
      const pts = kabel(kant);
      const v = [];
      for (let i = 0; i < pts.length; i += 3) v.push(new Vector3(pts[i] - ax, pts[i + 1], pts[i + 2] - az));
      const buis = new Mesh(new TubeGeometry(new CatmullRomCurve3(v), v.length * 2, 0.045, 5, false), this.matKabel);
      buis.castShadow = true;
      grp.add(buis);
      kabels.push({ kant, pts });
    }
    // masten
    const hoek = Math.atan2(ux, -uz);
    for (const m of masten) {
      const mesh = new Mesh(this.mast, this.matKleur);
      mesh.position.set(m.x - ax, m.y - 9.35 - 0.15, m.z - az);
      mesh.rotation.y = -hoek;
      mesh.castShadow = true; mesh.receiveShadow = true;
      grp.add(mesh);
    }
    // stations boven en onder
    for (const [m, voor] of [[masten[0], -1], [masten[nMast], 1]]) {
      const st = new Mesh(new BoxGeometry(7.5, 4.2, 6), new MeshStandardMaterial({ color: 0xc9cfd6, roughness: 0.6 }));
      const sx = m.x + ux * voor * 5, sz = m.z + uz * voor * 5;
      st.position.set(sx - ax, hoogte(sx, sz) + 1.4, sz - az);
      st.rotation.y = -hoek;
      st.castShadow = true; st.receiveShadow = true;
      grp.add(st);
      const dak = new Mesh(new BoxGeometry(8.2, 0.4, 6.8), new MeshStandardMaterial({ color: 0xf2f6fb, roughness: 0.8 }));
      dak.position.copy(st.position).add(new Vector3(0, 2.3, 0));
      dak.rotation.y = -hoek;
      dak.castShadow = true;
      grp.add(dak);
    }
    // stoeltjes
    const nStoel = Math.floor((2 * lh) / 15);
    const stoelen = new InstancedMesh(this.stoel, this.matKleur, nStoel);
    stoelen.instanceMatrix.setUsage(DynamicDrawUsage);
    stoelen.castShadow = true;
    stoelen.frustumCulled = false;
    grp.add(stoelen);
    grp.position.set(ax, 0, az);
    this.scene.add(grp);
    // je kunt op allebei de kabels grinden (eerst die aan de kant van de piste), punten bergaf.
    // kant: +1 = rechts van de lijn van de lift, -1 = links (gezien als je bergaf rijdt). paar: de andere kabel.
    const lijnen = [];
    for (const kant of [binnen, -binnen]) {
      const r = maakRailLijn(kabels.find((k) => k.kant === kant).pts, 'lift', 1.9);
      r.s = sA; r.sEind = sB; r.kant = kant;
      this.rails.push(r);
      lijnen.push(r);
    }
    lijnen[0].paar = lijnen[1]; lijnen[1].paar = lijnen[0];
    const lift = { sA, sB, ax, az, ux, uz, px, pz, lh, hoek, kabels, stoelen, nStoel, binnen, grp, fase: this.rnd() * 15 };
    this.liften.push(lift);
    this.items.push({ obj: grp, sEind: sB + 30 });
    return lift;
  }

  zetStoelen(lift, dt) {
    lift.fase = (lift.fase + dt * 3.2) % (2 * lift.lh);
    const { stoelen, nStoel, lh } = lift;
    const tmp = this._p;
    for (let i = 0; i < nStoel; i++) {
      let p = (lift.fase + i * (2 * lh / nStoel)) % (2 * lh);
      // eerste helft: bergaf op de binnenkabel, tweede helft: bergop op de buitenkabel
      const opBinnen = p < lh;
      const d = opBinnen ? p : 2 * lh - p;
      const kabel = lift.kabels.find((k) => (k.kant === lift.binnen) === opBinnen);
      const r = kabel.lijn || (kabel.lijn = maakRailLijn(kabel.pts, 'kabel', 0));
      railPunt(r, d * (r.len / lh), tmp);
      this._v.set(tmp.x - lift.ax, tmp.y, tmp.z - lift.az);
      this._q.setFromAxisAngle(this._y, -lift.hoek + (opBinnen ? Math.PI : 0));
      this._m.compose(this._v, this._q, this._s);
      stoelen.setMatrixAt(i, this._m);
    }
    stoelen.instanceMatrix.needsUpdate = true;
  }

  // ---------------- wat er komt: de hoofdlijn, de zijkanten, hutten, de lift en paaltjes
  genereer(tot) {
    const rnd = this.rnd;
    let veilig = 0;
    while (this.sGen < tot && veilig++ < 200) {
      const s = this.sGen;
      const m = midden(s);
      if (this.eerste) {
        // rustig begin: een golf munten en een kleine schans
        this.muntRij(s + 10, 10, 6, (ss, i) => midden(ss) + 7 * Math.sin(i * 0.55));
        const ks = s + 85;
        this.schans(ks, midden(ks), 8, 1.6, 2.6);
        this.sGen = ks + 50;
        this.eerste = false;
        continue;
      }
      // skilift, ongeveer elke 900 meter
      if (s - this.liftS > 900 && s > 600) {
        const kant = rnd() < 0.5 ? -1 : 1, off = kant * 46, lengte = 380 + rnd() * 140;
        const sA = s + 40;
        const p = this.vrijVanDrop(sA - 35, sA + lengte, midden(sA) + off, 40);
        if (!p) {
          const lift = this.lift(sA, off, lengte);
          // grote schans recht onder het begin van de kabel, in de richting van de kabel
          const ks = sA - 20;
          const kx = lift.ax + lift.px * lift.binnen * 2.1 - lift.ux * 20, kz = lift.az + lift.pz * lift.binnen * 2.1 - lift.uz * 20;
          this.schans(-kz, kx, 12, 4.2, 2.6, Math.atan2(lift.ux, -lift.uz), false);
          // munten die je naar de schans lokken
          this.muntRij(ks - 60, 8, 6.5, (ss, i) => midden(ss) + (kx - midden(-kz)) * (i / 7));
          this.liftS = s;
          this.sGen = ks + 30;
          continue;
        }
        this.liftS = s - 600;
      }
      // de race tegen de Kerstman: een afgezette baan op de hoofdlijn, ongeveer elke 1800 meter (zie kerst.js)
      if (s > 900 && s - this.baanS > 1500 && !this.vrijVanDrop(s - 10, s + BAAN.L + 40, m, 45) && rnd() < 0.6) {
        this.kerstBaan(s + 12);
        this.baanS = s;
        this.sGen = s + 12 + BAAN.L + 45;
        continue;
      }
      // de halfpipe: ongeveer elke 800 meter, midden op de piste (de eerste na ongeveer 450 meter)
      if (s > 430 && s - this.pipeS > 750 && !this.vrijVanDrop(s - 10, s + 115, m, 30) && rnd() < 0.5) {
        this.pipe(s + 8, (rnd() - 0.5) * 8);
        this.pipeS = s;
        this.sGen = s + 8 + 96 + 36;
        continue;
      }
      const k = rnd();
      const off = (rnd() - 0.5) * 34;
      let x = m + off;
      let lengte = 0;
      // niet vlak voor of op een grote drop
      const drop = this.vrijVanDrop(s, s + 60, x);
      if (drop) { this.sGen = drop; continue; }
      if (k < 0.15) {
        const a = 6 + rnd() * 8, f = rnd() * 6;
        this.muntRij(s, 12, 6, (ss, i) => midden(ss) + off * 0.4 + a * Math.sin(i * 0.5 + f));
        lengte = 72;
      } else if (k < 0.36) {
        const groot = rnd() < 0.4;
        const L = groot ? 10 : 8, H = groot ? 2.4 : 1.7;
        this.schans(s, x, L, H, groot ? 3.2 : 2.6);
        lengte = L + (groot ? 48 : 40);
      } else if (k < 0.5) {
        this.schans(s, m + off * 0.5, 14, 3.5, 3.4);
        lengte = 14 + 62;
      } else if (k < 0.68) {
        const r = rnd();
        // schansje met een box of rail erachter, in precies dezelfde richting
        if (r < 0.34) {
          this.railNa(this.schans(s, x, 5.5, 0.75, 1.6, undefined, false, false, 0), 'box', 2, 18 + rnd() * 8, 0.62);
          lengte = 40;
        } else if (r < 0.7) {
          this.railNa(this.schans(s, x, 6, 0.95, 1.6, undefined, false, false, 0), 'rail', 2, 22 + rnd() * 10, 0.95);
          lengte = 46;
        } else {
          this.railNa(this.schans(s, x, 10, 2.2, 2.4, undefined, false, false, 0), 'hoog', 4, 26 + rnd() * 10, 3.0);
          lengte = 58;
        }
      } else if (k < 0.8) {
        // rotsen: spring eroverheen of stuur eromheen
        const plekken = [-12, 0, 12];
        if (rnd() < 0.5) plekken.reverse();
        for (let i = 0; i < 3; i++) this.rots(s + 12 + i * 4, m + plekken[i] + (rnd() - 0.5) * 3, 1.3 + rnd() * 0.8);
        for (let i = -1; i <= 1; i++) this.munt(m + plekken[0], hoogte(m + plekken[0], -(s + 12 + i * 2.5)) + 2.6 - Math.abs(i) * 0.7, -(s + 12 + i * 2.5));
        lengte = 40;
      } else if (k < 0.9) {
        // bulten
        for (let i = 0; i < 3; i++) {
          const bs = s + 8 + i * 13, bx = m + off * 0.5 + (rnd() - 0.5) * 4;
          this.bult(bs, bx, 1.0 + rnd() * 0.5, 5.5);
          this.munt(bx, hoogte(bx, -bs) + 1.4 + 1.2, -bs);
        }
        lengte = 50;
      } else {
        // slinger van munten wijd over de piste
        const a = 12 + rnd() * 10, f = rnd() * 6;
        this.muntRij(s, 14, 6, (ss, i) => midden(ss) + a * Math.sin(i * 0.42 + f));
        lengte = 84;
      }
      this.sGen = s + lengte + 10 + rnd() * 22;
    }

    // de zijkanten: verborgen schansen, muntsporen, rotssprongen en huisjes
    for (const kant of [-1, 1]) {
      let veilig2 = 0;
      while (this.zij[kant] < tot && veilig2++ < 50) {
        const s = this.zij[kant];
        const b = breedte(s);
        const k = rnd();
        const x = midden(s) + kant * (95 + rnd() * Math.max(10, b - 155));
        const drop = this.vrijVanDrop(s, s + 70, x);
        if (drop) { this.zij[kant] = drop; continue; }
        if (k < 0.4) {
          this.schans(s, x, 13, 3.3, 3.2, undefined, true, true);
        } else if (k < 0.65) {
          const a = 8 + rnd() * 8;
          this.muntRij(s, 12, 7, (ss, i) => midden(ss) + (x - midden(s)) + a * Math.sin(i * 0.5));
          // aan het eind van een muntspoor in het bos: een klokje
          const ks = s + 12 * 7 + 6, kx = midden(ks) + (x - midden(s)) + a * Math.sin(12 * 0.5);
          this.klok(kx, hoogte(kx, -ks) + this.extra(kx, -ks) + 1.35, -ks);
        } else if (k < 0.82) {
          // een schansje met een grote rots erachter: spring eroverheen
          const k2 = this.schans(s, x, 7, 1.5, 2.2);
          this.rots(s + 7 + 13, x + k2.dx * 0, 1.8 + rnd() * 0.8);
        } else {
          // verborgen huisje vlak bij de bergwand
          const hx = midden(s) + kant * (b - 25 - rnd() * 40);
          this.hut(s + 30, hx, false).geheim = true;
        }
        this.zij[kant] = s + 130 + rnd() * 160;
      }
    }

    // de middenbanen: links en rechts van de hoofdlijn ook schansjes, rails, bulten en munten
    // (Joost, 18 dec: de ruimte om te spelen moet breder). Niet onder een skilift, niet vlak voor een drop.
    for (const kant of [-1, 1]) {
      let veilig3 = 0;
      while (this.mid[kant] < tot && veilig3++ < 50) {
        const s = this.mid[kant];
        const x = midden(s) + kant * (34 + rnd() * 22);
        if (this.liften.some((l) => -l.binnen === kant && s > l.sA - 70 && s < l.sB + 30)) { this.mid[kant] = s + 70; continue; }
        const drop = this.vrijVanDrop(s, s + 55, x);
        if (drop) { this.mid[kant] = drop; continue; }
        const k = rnd();
        if (k < 0.3) {
          this.schans(s, x, 8, 1.7, 2.6);
          this.muntRij(s + 22, 6, 5, (ss) => midden(ss) + (x - midden(s)));
        } else if (k < 0.55) {
          if (rnd() < 0.5) this.railNa(this.schans(s, x, 5.5, 0.75, 1.6, undefined, false, false, 0), 'box', 2, 16 + rnd() * 8, 0.62);
          else this.railNa(this.schans(s, x, 6, 0.95, 1.6, undefined, false, false, 0), 'rail', 2, 20 + rnd() * 8, 0.95);
        } else if (k < 0.8) {
          const a = 5 + rnd() * 6, f = rnd() * 6;
          this.muntRij(s, 10, 6, (ss, i) => midden(ss) + (x - midden(s)) + a * Math.sin(i * 0.5 + f));
        } else {
          for (let i = 0; i < 2; i++) {
            const bs = s + 8 + i * 13;
            this.bult(bs, x, 1.0 + rnd() * 0.4, 5.5);
            this.munt(x, hoogte(x, -bs) + 2.6, -bs);
          }
        }
        this.mid[kant] = s + 95 + rnd() * 95;
      }
    }

    // klokjes langs de piste: elke 200 tot 300 meter extra tijd, soms op een lastige plek
    while (this.klokS < tot) {
      const s = this.klokS;
      const x = midden(s) + (rnd() - 0.5) * 64;
      this.klok(x, hoogte(x, -s) + this.extra(x, -s) + 1.35, -s);
      this.klokS += 200 + rnd() * 100;
    }

    // berghutten langs de piste
    while (this.hutS < tot) {
      const s = this.hutS;
      const kant = rnd() < 0.5 ? -1 : 1;
      this.hut(s, midden(s) + kant * 84, true);
      this.hutS += 950 + rnd() * 250;
    }

    // paaltjes langs de piste
    let veranderd = false;
    while (this.paalS < tot) {
      const s = this.paalS;
      for (const kant of [-1, 1]) {
        const x = midden(s) + kant * 66;
        this.palen.push({ x, y: hoogte(x, -s) - 0.15, z: -s, s, hoek: kant });
      }
      this.paalS += 26;
      veranderd = true;
    }
    if (veranderd) this.zetPalen();
  }

  zetPalen() {
    let n = 0;
    for (const p of this.palen) {
      if (n >= this.paalMax) break;
      this._v.set(p.x, p.y, p.z);
      this._q.setFromAxisAngle(this._y, p.hoek);
      this._m.compose(this._v, this._q, this._s);
      this.paalMesh.setMatrixAt(n++, this._m);
    }
    this.paalMesh.count = n;
    this.paalMesh.instanceMatrix.needsUpdate = true;
  }

  // Ruim op wat ver achter je ligt.
  ruimOp(sAchter) {
    this.items = this.items.filter((it) => {
      if (it.sEind > sAchter) return true;
      this.scene.remove(it.obj);
      it.obj.traverse((o) => { if (o.geometry && o.geometry !== this.stoel && o.geometry !== this.mast) o.geometry.dispose(); });
      return false;
    });
    for (const [v, lijst] of this.vormen) {
      const over = lijst.filter((f) => (f.sEind ?? f.s + f.R) > sAchter - 20);
      if (!over.length) this.vormen.delete(v); else if (over.length !== lijst.length) this.vormen.set(v, over);
    }
    for (const [v, lijst] of this.munten) {
      if ((v + 1) * SEG < sAchter) { for (const m of lijst) this.muntWeg(m); this.munten.delete(v); }
    }
    for (const [v, lijst] of this.klokken) {
      if ((v + 1) * SEG < sAchter) { for (const k of lijst) this.klokWeg(k); this.klokken.delete(v); }
    }
    const rails = this.rails.length;
    this.rails = this.rails.filter((r) => r.sEind > sAchter);
    const n = this.rotsen.length;
    this.rotsen = this.rotsen.filter((o) => o.s > sAchter);
    if (n !== this.rotsen.length) this.zetRotsen();
    this.hutten = this.hutten.filter((o) => o.s > sAchter - 20);
    this.liften = this.liften.filter((l) => l.sB > sAchter - 30);
    this.bogen = this.bogen.filter((b) => b.s > sAchter - 20);
    this.pipes = this.pipes.filter((f) => f.sEind > sAchter - 10);
    this.banen = this.banen.filter((f) => f.sEind > sAchter - 40);
    const p = this.palen.length;
    this.palen = this.palen.filter((o) => o.s > sAchter);
    if (p !== this.palen.length) this.zetPalen();
    return rails !== this.rails.length;
  }

  // Elke frame: munten draaien, stoeltjes rijden.
  bijwerken(dt, cx, cz) {
    this.tijd += dt;
    const t = this.tijd;
    for (const m of this.muntActief) {
      const dx = m.x - cx, dz = m.z - cz;
      if (dx * dx + dz * dz > 260 * 260 && m.gezet) continue;
      this._q.setFromAxisAngle(this._y, t * 3.2 + m.fase);
      this._v.set(m.x, m.y + Math.sin(t * 2.4 + m.fase) * 0.08, m.z);
      this._m.compose(this._v, this._q, this._s);
      this.muntMesh.setMatrixAt(m.i, this._m);
      m.gezet = true;
    }
    this.muntMesh.instanceMatrix.needsUpdate = true;
    if (this.klokActief.size) {
      for (const k of this.klokActief) {
        const dx = k.x - cx, dz = k.z - cz;
        if (dx * dx + dz * dz > 300 * 300 && k.gezet) continue;
        this._q.setFromAxisAngle(this._y, t * 2.1 + k.fase);
        this._v.set(k.x, k.y + Math.sin(t * 2.0 + k.fase) * 0.14, k.z);
        this._s.set(1.5, 1.5, 1.5);
        this._m.compose(this._v, this._q, this._s);
        this.klokMesh.setMatrixAt(k.i, this._m);
        k.gezet = true;
      }
      this._s.set(1, 1, 1);
      this.klokMesh.instanceMatrix.needsUpdate = true;
    }
    for (const l of this.liften) {
      const dx = l.ax - cx, dz = l.az - cz;
      if (Math.hypot(dx + l.ux * l.lh * 0.5, dz + l.uz * l.lh * 0.5) < 1200) this.zetStoelen(l, dt);
    }
    // een boog die net neergezet is, blaast zich op
    for (const b of this.bogen) {
      if (b.t >= 1) continue;
      b.t = Math.min(1, b.t + dt / 0.7);
      b.grp.scale.set(1, Math.max(0.001, terugveer(b.t)), 1);
    }
  }
}
