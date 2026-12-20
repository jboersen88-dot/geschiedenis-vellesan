// EduRacer 3D · auto's: de negen auto's uit de garage, met lak en stickers, en een fotostudio voor de garage.
// Een auto staat met de wielen op y = 0, de neus wijst naar -z (vooruit).

import * as T from './motor.js?v=20261218a';
import { doek, schaduwTextuur, vlekTextuur } from './wereld.js?v=20261220a';

// ---------------------------------------------------------------------------------------------
// Maten per model. L lengte, B breedte, r wielstraal, wx afstand van de wielen tot het midden,
// y0 onderkant, yA hoogte achter, yV hoogte voor, kap lengte motorkap, kof lengte kofferbak,
// yC hoogte van het dak, s1 schuinte voorruit, s2 schuinte achterruit.
// ---------------------------------------------------------------------------------------------
const MODELLEN = {
  compact: { L: 3.35, B: 1.84, r: 0.34, wx: 1.08, y0: 0.27, yA: 0.95, yV: 0.84, kap: 0.72, kof: 0.22, yC: 1.58, s1: 0.58, s2: 0.26, rond: 0.16 },
  sedan:   { L: 3.95, B: 1.88, r: 0.35, wx: 1.32, y0: 0.27, yA: 0.93, yV: 0.84, kap: 1.12, kof: 0.72, yC: 1.47, s1: 0.62, s2: 0.5, rond: 0.1 },
  jeep:    { L: 3.75, B: 1.98, r: 0.47, wx: 1.22, y0: 0.52, yA: 1.28, yV: 1.22, kap: 0.95, kof: 0.12, yC: 1.98, s1: 0.26, s2: 0.06, rond: 0.05 },
  busje:   { L: 4.15, B: 1.98, r: 0.36, wx: 1.45, y0: 0.3,  yA: 1.12, yV: 0.98, kap: 0.55, kof: 0.04, yC: 2.18, s1: 0.48, s2: 0.04, rond: 0.07 },
  taxi:    { L: 3.95, B: 1.88, r: 0.35, wx: 1.32, y0: 0.27, yA: 0.93, yV: 0.84, kap: 1.12, kof: 0.72, yC: 1.47, s1: 0.62, s2: 0.5, rond: 0.1 },
  cabrio:  { L: 3.95, B: 1.88, r: 0.35, wx: 1.3,  y0: 0.27, yA: 0.9,  yV: 0.82, kap: 1.2,  kof: 0.95, yC: 1.3,  s1: 0.35, s2: 0.0, rond: 0.1, open: true },
  sport:   { L: 4.15, B: 2.02, r: 0.36, wx: 1.36, y0: 0.22, yA: 0.84, yV: 0.6,  kap: 1.38, kof: 0.72, yC: 1.2,  s1: 0.78, s2: 0.62, rond: 0.12 },
  monster: { L: 3.6,  B: 1.8,  r: 0.84, wx: 1.25, y0: 1.12, yA: 1.86, yV: 1.78, kap: 0.85, kof: 0.38, yC: 2.5,  s1: 0.42, s2: 0.24, rond: 0.08, spoor: 1.28 },
  race:    { L: 4.2,  B: 1.9,  r: 0.4,  wx: 1.42, y0: 0.18 }
};
export const AUTO_IDS = Object.keys(MODELLEN);

// ---------------------------------------------------------------------------------------------
// Materialen (gedeeld waar het kan)
// ---------------------------------------------------------------------------------------------
const M = {};
function mats() {
  if (M.glas) return M;
  M.glas = new T.MeshPhysicalMaterial({ color: 0x1a2430, roughness: 0.06, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.03 });
  M.glasLicht = new T.MeshStandardMaterial({ color: 0x1d2733, roughness: 0.1, metalness: 0.5 });
  M.rubber = new T.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.92 });
  M.velg = new T.MeshStandardMaterial({ color: 0xd9dde3, roughness: 0.22, metalness: 0.95 });
  M.naaf = new T.MeshStandardMaterial({ color: 0x55595f, roughness: 0.4, metalness: 0.8 });
  M.chroom = new T.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.12, metalness: 1.0 });
  M.zwart = new T.MeshStandardMaterial({ color: 0x24262b, roughness: 0.6, metalness: 0.2 });
  M.grijs = new T.MeshStandardMaterial({ color: 0x5b6068, roughness: 0.55, metalness: 0.3 });
  M.koplamp = new T.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xfff1cc, emissiveIntensity: 1.6, roughness: 0.2 });
  M.achterlicht = new T.MeshStandardMaterial({ color: 0xff3a3a, emissive: 0xff1e1e, emissiveIntensity: 1.4, roughness: 0.3 });
  M.knipper = new T.MeshStandardMaterial({ color: 0xffa23a, emissive: 0xff8a00, emissiveIntensity: 0, roughness: 0.3 });
  M.geel = new T.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.45, metalness: 0.3 });
  M.stoel = new T.MeshStandardMaterial({ color: 0x3a2b26, roughness: 0.8 });
  M.huid = [0xf1c7a5, 0xd9a47c, 0xa8714a, 0x7a4b2e].map((c) => new T.MeshStandardMaterial({ color: c, roughness: 0.75 }));
  M.haar = [0x2b1a10, 0x5a3a1e, 0xc8963e, 0x1b1b24].map((c) => new T.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  M.helm = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, clearcoat: 1 });
  M.vizier = new T.MeshStandardMaterial({ color: 0x15202c, roughness: 0.05, metalness: 0.8 });
  M.schaduw = new T.MeshBasicMaterial({ map: schaduwTextuur(), transparent: true, depthWrite: false, opacity: 0.85 });
  M.kenteken = new T.MeshStandardMaterial({ map: doek(256, 64, (g, w, h) => {
    g.fillStyle = '#f7c700'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b3fa0'; g.fillRect(0, 0, 26, h);
    g.fillStyle = '#121212'; g.font = '800 40px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ED-UR-24', w / 2 + 12, h / 2 + 2);
  }), roughness: 0.5 });
  return M;
}

// ---------------------------------------------------------------------------------------------
// Lak en stickers. lak = { basis, accent, patroon } zoals in de garage van de motor.
// ---------------------------------------------------------------------------------------------
const lakCache = new Map();
function lakTexturen(lak, model) {
  const sleutel = lak.basis + '|' + (lak.accent || '') + '|' + (lak.patroon || '') + '|' + model;
  if (lakCache.has(sleutel)) return lakCache.get(sleutel);
  const p = lak.patroon, acc = lak.accent || '#ffffff';
  const ster = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  const vlam = (g, w, h, y0, hoog, richting) => {
    g.fillStyle = acc;
    g.beginPath(); g.moveTo(w, y0 + hoog);
    for (let i = 0; i <= 7; i++) { const x = w - i * w * 0.075, top = y0 + hoog * (i % 2 ? 0.25 : 0.95); g.quadraticCurveTo(x - w * 0.02, top, x - w * 0.04, y0 + hoog * 0.6); }
    g.lineTo(w * 0.42, y0 + hoog); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,230,120,0.85)';
    g.beginPath(); g.moveTo(w, y0 + hoog * 0.9);
    for (let i = 0; i <= 5; i++) { const x = w - i * w * 0.07; g.quadraticCurveTo(x - w * 0.02, y0 + hoog * (i % 2 ? 0.5 : 0.98), x - w * 0.035, y0 + hoog * 0.75); }
    g.lineTo(w * 0.55, y0 + hoog); g.closePath(); g.fill();
  };
  // zijkant: u loopt van achter (0) naar voor (1), v van onder (0) naar boven (1); canvas y is omgekeerd
  const zij = doek(512, 256, (g, w, h) => {
    g.fillStyle = lak.basis; g.fillRect(0, 0, w, h);
    if (p === 'strepen') { g.fillStyle = acc; g.fillRect(0, h * 0.52, w, h * 0.07); g.fillRect(0, h * 0.63, w, h * 0.03); }
    if (p === 'sterren') { g.fillStyle = acc; for (let i = 0; i < 14; i++) ster(g, 30 + Math.random() * (w - 60), 40 + Math.random() * (h - 90), 9 + Math.random() * 12); }
    if (p === 'vlammen') vlam(g, w, h, h * 0.35, h * 0.55);
  });
  // boven: u van achter naar voor, v over de breedte
  const top = doek(512, 256, (g, w, h) => {
    g.fillStyle = lak.basis; g.fillRect(0, 0, w, h);
    if (p === 'strepen' || (!p && model === 'sport')) {
      g.fillStyle = p ? acc : 'rgba(255,255,255,0.85)';
      g.fillRect(0, h * 0.36, w, h * 0.1); g.fillRect(0, h * 0.54, w, h * 0.1);
    }
    if (p === 'sterren') { g.fillStyle = acc; for (let i = 0; i < 18; i++) ster(g, 20 + Math.random() * (w - 40), 20 + Math.random() * (h - 40), 8 + Math.random() * 10); }
    if (p === 'vlammen') {
      g.save(); g.translate(0, h); g.scale(1, -1);
      vlam(g, w, h, h * 0.18, h * 0.64); g.restore();
    }
  });
  const r = { zij, top };
  lakCache.set(sleutel, r);
  return r;
}
function lakMaterialen(lak, model, speler) {
  const Mat = speler ? T.MeshPhysicalMaterial : T.MeshStandardMaterial;
  const basis = { roughness: speler ? 0.3 : 0.42, metalness: speler ? 0.15 : 0.1 };
  if (speler) Object.assign(basis, { clearcoat: 1, clearcoatRoughness: 0.06 });
  if (lak.patroon || model === 'sport') {
    const t = lakTexturen(lak, model);
    return [new Mat(Object.assign({ map: t.zij }, basis)), new Mat(Object.assign({ map: t.top }, basis))];
  }
  const m = new Mat(Object.assign({ color: new T.Color(lak.basis) }, basis));
  return [m, m];
}

// ---------------------------------------------------------------------------------------------
// Vormen
// ---------------------------------------------------------------------------------------------
// UV's: u = langs de auto (0 achter, 1 voor), v = hoogte (zijkanten) of breedte (boven, voor en achter).
function uvMaker(L, H, D) {
  return {
    generateTopUV(geo, v, a, b, c) {
      return [a, b, c].map((i) => new T.Vector2((v[i * 3] + L / 2) / L, v[i * 3 + 1] / H));
    },
    generateSideWallUV(geo, v, a, b, c, d) {
      return [a, b, c, d].map((i) => new T.Vector2((v[i * 3] + L / 2) / L, (v[i * 3 + 2] + 0.2) / (D + 0.4)));
    }
  };
}
// Extrudeer een zijaanzicht (x = vooruit, y = omhoog) over de breedte en zet het goed in de auto.
function extrudeer(vorm, breedte, L, H, bevel = 0.08) {
  const diepte = Math.max(0.05, breedte - bevel * 2);
  const g = new T.ExtrudeGeometry(vorm, { depth: diepte, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.8,
    bevelSegments: 3, curveSegments: 10, UVGenerator: uvMaker(L, H, diepte) });
  g.translate(0, 0, -diepte / 2);
  g.rotateY(Math.PI / 2);          // x (vooruit) wordt -z, de breedte wordt x
  return T.toCreasedNormals(g, 0.6);
}
function lijfVorm(m) {
  const s = new T.Shape(), a = -m.L / 2, v = m.L / 2, y0 = m.y0, r = m.rond;
  s.moveTo(a + 0.06, y0);
  s.lineTo(a, y0 + 0.14);
  s.lineTo(a, m.yA - r);
  s.quadraticCurveTo(a, m.yA, a + r, m.yA);
  s.lineTo(a + m.kof, m.yA);
  s.lineTo(v - m.kap, Math.max(m.yA, m.yV) - 0.02);
  s.lineTo(v - r * 1.6, m.yV);
  s.quadraticCurveTo(v, m.yV - 0.02, v, m.yV - r * 1.8);
  s.lineTo(v, y0 + 0.16);
  s.lineTo(v - 0.06, y0);
  if (!m.spoor) {
    const ar = m.r + 0.07;
    for (const wx of [m.wx, -m.wx]) { s.lineTo(wx + ar, y0); s.absarc(wx, y0, ar, 0, Math.PI, false); }
  }
  s.lineTo(a + 0.06, y0);
  return s;
}
function cabineVormen(m) {
  const yB = Math.max(m.yA, m.yV) - 0.03, a = -m.L / 2 + m.kof, v = m.L / 2 - m.kap;
  const glas = new T.Shape();
  glas.moveTo(a, yB); glas.lineTo(a + m.s2, m.yC - 0.07); glas.lineTo(v - m.s1, m.yC - 0.07); glas.lineTo(v, yB); glas.closePath();
  const dak = new T.Shape();
  dak.moveTo(a + m.s2 - 0.03, m.yC - 0.09); dak.lineTo(a + m.s2 + 0.04, m.yC); dak.lineTo(v - m.s1 - 0.04, m.yC); dak.lineTo(v - m.s1 + 0.03, m.yC - 0.09); dak.closePath();
  return { glas, dak, a, v, yB };
}

function doos(b, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new T.Mesh(new T.BoxGeometry(b, h, d), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m;
}
function rondeDoos(b, h, d, r, mat, x, y, z) {
  const m = new T.Mesh(new T.RoundedBoxGeometry(b, h, d, 2, r), mat); m.position.set(x, y, z); return m;
}
function buis(van, naar, r, mat) {
  const a = new T.Vector3(...van), b = new T.Vector3(...naar), l = a.distanceTo(b);
  const m = new T.Mesh(new T.CylinderGeometry(r, r, l, 8), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
function maakWiel(r, breed, velgMat) {
  const g = new T.Group();
  const band = new T.Mesh(new T.CylinderGeometry(r, r, breed, 22, 1), M.rubber); band.rotation.z = Math.PI / 2; g.add(band);
  const zijRand = new T.Mesh(new T.TorusGeometry(r * 0.86, r * 0.14, 6, 22), M.rubber);
  for (const k of [-1, 1]) { const t = zijRand.clone(); t.rotation.y = Math.PI / 2; t.position.x = k * breed * 0.42; g.add(t); }
  const velg = new T.Mesh(new T.CylinderGeometry(r * 0.6, r * 0.6, breed + 0.03, 14), velgMat || M.velg); velg.rotation.z = Math.PI / 2; g.add(velg);
  for (let i = 0; i < 5; i++) {   // spaken: zie je de wielen draaien
    const sp = new T.Mesh(new T.BoxGeometry(breed + 0.05, r * 0.16, r * 1.1), M.naaf);
    sp.rotation.x = i * Math.PI / 5; g.add(sp);
  }
  return g;
}
function poppetje(huidNr, haarNr, shirt) {
  const g = new T.Group();
  const romp = new T.Mesh(new T.CapsuleGeometry(0.2, 0.28, 4, 8), new T.MeshStandardMaterial({ color: shirt, roughness: 0.8 }));
  romp.position.y = 0.25; g.add(romp);
  const hoofd = new T.Mesh(new T.SphereGeometry(0.17, 14, 10), M.huid[huidNr % 4]); hoofd.position.y = 0.68; g.add(hoofd);
  const haar = new T.Mesh(new T.SphereGeometry(0.18, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), M.haar[haarNr % 4]); haar.position.y = 0.7; haar.rotation.x = 0.25; g.add(haar);
  return g;
}

// ---------------------------------------------------------------------------------------------
// Een auto bouwen
// ---------------------------------------------------------------------------------------------
export function maakAuto(id, lak, opties = {}) {
  mats();
  const m = MODELLEN[id] || MODELLEN.compact, speler = !!opties.speler;
  const groep = new T.Group(), lijf = new T.Group(); groep.add(lijf);
  const lakken = lakMaterialen(lak, id, speler);
  const wielen = [], extra = {};
  if (id === 'race') bouwRaceauto(m, lijf, lakken, wielen, extra);
  else {
    const H = Math.max(m.yA, m.yV) + 0.2;
    const romp = new T.Mesh(extrudeer(lijfVorm(m), m.B, m.L, H, 0.09), lakken); lijf.add(romp);
    const c = cabineVormen(m);
    if (!m.open) {
      const glas = new T.Mesh(extrudeer(c.glas, m.B - 0.3, m.L, m.yC, 0.06), speler ? M.glas : M.glasLicht); lijf.add(glas);
      const dak = new T.Mesh(extrudeer(c.dak, m.B - 0.26, m.L, m.yC + 0.1, 0.05), lakken); lijf.add(dak);
      // spiegels
      for (const k of [-1, 1]) lijf.add(doos(0.12, 0.13, 0.2, lakken[0], k * (m.B / 2 + 0.03), c.yB + 0.1, -(c.v - 0.18)));
    } else {
      // cabrio: voorruit, stoelen en jij en je maatje
      const ruit = new T.Shape(); ruit.moveTo(c.v, c.yB); ruit.lineTo(c.v - m.s1, m.yC); ruit.lineTo(c.v - m.s1 - 0.06, m.yC); ruit.lineTo(c.v - 0.08, c.yB); ruit.closePath();
      lijf.add(new T.Mesh(extrudeer(ruit, m.B - 0.34, m.L, m.yC, 0.03), M.glas));
      const binnen = doos(m.B - 0.32, 0.12, c.v - c.a - 0.2, M.stoel, 0, c.yB - 0.02, -(c.a + c.v) / 2); lijf.add(binnen);
      const zit = [-0.42, 0.42];
      zit.forEach((x, i) => {
        lijf.add(doos(0.5, 0.55, 0.12, M.stoel, x, c.yB + 0.25, -(c.a + 0.2)));
        const p = poppetje(i + (opties.huid || 0), i * 2 + 1, i ? 0x3b82f6 : 0xffd23f); p.position.set(x, c.yB - 0.12, -(c.a + 0.42)); lijf.add(p);
      });
      const stuur = new T.Mesh(new T.TorusGeometry(0.17, 0.03, 6, 16), M.zwart); stuur.position.set(-0.42, c.yB + 0.28, -(c.a + 0.95)); stuur.rotation.x = -0.9; lijf.add(stuur);
      extra.mensen = true;
    }
    // lampen, bumpers, kenteken: net buiten de romp, want de afronding van de romp steekt 0,072 m buiten de vorm uit
    // (anders zitten de achterlichten in de auto en zie je 's nachts geen rode lichten)
    const yKop = m.yV - 0.16, yAchter = m.yA - 0.17, buiten = m.L / 2 + 0.09 * 0.8;
    for (const k of [-1, 1]) {
      const kl = rondeDoos(0.42, 0.14, 0.1, 0.04, M.koplamp, k * (m.B / 2 - 0.36), yKop, -(buiten - 0.03)); lijf.add(kl);
      const al = rondeDoos(0.46, 0.13, 0.1, 0.04, M.achterlicht, k * (m.B / 2 - 0.32), yAchter, buiten - 0.03); lijf.add(al);
      if (!speler) { const kn = doos(0.14, 0.1, 0.06, M.knipper, k * (m.B / 2 - 0.08), yAchter, buiten); lijf.add(kn); }
    }
    lijf.add(doos(m.B - 0.1, 0.16, 0.16, M.zwart, 0, m.y0 + 0.1, buiten - 0.05));
    lijf.add(doos(m.B - 0.1, 0.16, 0.16, M.zwart, 0, m.y0 + 0.1, -(buiten - 0.05)));
    const kent = new T.Mesh(new T.PlaneGeometry(0.52, 0.12), M.kenteken); kent.position.set(0, m.y0 + 0.32, buiten + 0.012); lijf.add(kent);
    // wielen
    const spoor = m.spoor || (m.B / 2 - 0.2);
    const wb = id === 'monster' ? 0.62 : 0.3;
    for (const z of [-m.wx, m.wx]) for (const k of [-1, 1]) {
      const w = maakWiel(m.r, wb); w.position.set(k * spoor, m.r, z); groep.add(w); wielen.push(w);
    }
    bouwExtra(id, m, lijf, lakken, c, extra, speler);
  }
  // Minder tekenwerk voor de iPad: alle delen samen in één vorm per materiaal. Auto's op de weg staan stil,
  // dus daar gaan ook de wielen erin (van ruim 40 naar ongeveer 12 tekenopdrachten per auto). Bij je eigen
  // auto draaien de wielen: die worden per wiel samengevoegd.
  if (opties.samen && !speler) { voegSamen(groep, lijf); wielen.length = 0; }
  else { voegSamen(lijf); for (const w of wielen) voegSamen(w); }
  // schaduw onder de auto
  // je eigen auto krijgt een eigen schaduw (die wordt kleiner en lichter als je springt); de rest deelt er een
  const sch = new T.Mesh(new T.PlaneGeometry(1, 1), speler ? M.schaduw.clone() : M.schaduw);
  sch.rotation.x = -Math.PI / 2; sch.position.y = 0.025; sch.scale.set(m.B * 1.45, m.L * 1.25, 1); sch.renderOrder = 1;
  groep.add(sch); extra.schaduw = sch;
  groep.userData = { id, L: m.L, B: m.B, r: m.r };
  groep.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return {
    groep, lijf, wielen, extra, model: m, lakken,
    draai: 0,
    update(dt, snelheidMs, tijd) {
      this.draai -= snelheidMs * dt / Math.max(0.2, m.r);
      for (const w of wielen) w.rotation.x = this.draai;
      if (extra.veren) { const v = Math.sin(tijd * 15) * 0.06 * (snelheidMs > 0.5 ? 1 : 0.2); lijf.position.y = v; }
      if (extra.bord) extra.bord.material.emissiveIntensity = 1.3 + 0.5 * Math.sin(tijd * 4);
      if (extra.neon) extra.neon.material.opacity = 0.75 + 0.2 * Math.sin(tijd * 5);
    }
  };
}

// Voeg alle vormen onder 'wortel' samen: één vorm per materiaal, in 'doel' (dat staat op dezelfde plek als
// de wortel). Materialen blijven dezelfde voorwerpen, dus lak kleuren, knipperen en een gloeiend taxibord
// werken gewoon door.
function voegSamen(wortel, doel = wortel) {
  wortel.updateMatrixWorld(true);
  const terug = new T.Matrix4().copy(wortel.matrixWorld).invert(), mat4 = new T.Matrix4();
  const perMat = new Map(), volgorde = new Map(), weg = [];
  wortel.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(mat4.multiplyMatrices(terug, o.matrixWorld));
    const n = g.attributes.position.count;
    const delen = Array.isArray(o.material)
      ? g.groups.map((gr) => ({ mat: o.material[gr.materialIndex], start: gr.start, count: Math.min(gr.count, n - gr.start) }))
      : [{ mat: o.material, start: 0, count: n }];
    for (const d of delen) {
      if (!d.mat || !(d.count > 0)) continue;
      if (!perMat.has(d.mat)) perMat.set(d.mat, []);
      perMat.get(d.mat).push({ g, start: d.start, count: d.count });
      volgorde.set(d.mat, Math.max(volgorde.get(d.mat) || 0, o.renderOrder));
    }
    weg.push(o);
  });
  for (const o of weg) { o.parent.remove(o); o.geometry.dispose(); }
  // lege groepjes (wielen, poppetjes) mogen ook weg
  const leeg = []; wortel.traverse((o) => { if (o !== wortel && o !== doel && !o.isMesh && !o.children.length) leeg.push(o); });
  for (const o of leeg) o.parent.remove(o);
  for (const [mat, stukken] of perMat) {
    let totaal = 0; for (const s of stukken) totaal += s.count;
    const pos = new Float32Array(totaal * 3), nor = new Float32Array(totaal * 3), uv = new Float32Array(totaal * 2);
    let i = 0;
    for (const s of stukken) {
      const a = s.g.attributes, van = s.start, tot = s.start + s.count;
      pos.set(a.position.array.subarray(van * 3, tot * 3), i * 3);
      if (a.normal) nor.set(a.normal.array.subarray(van * 3, tot * 3), i * 3);
      if (a.uv) uv.set(a.uv.array.subarray(van * 2, tot * 2), i * 2);
      i += s.count;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
    geo.computeBoundingSphere();
    const mesh = new T.Mesh(geo, mat); mesh.renderOrder = volgorde.get(mat); doel.add(mesh);
  }
  for (const stukken of perMat.values()) for (const s of stukken) s.g.dispose();
}

const TAXI = {};
function bouwExtra(id, m, lijf, lakken, c, extra, speler) {
  if (id === 'compact') {
    // schuifdak
    lijf.add(doos(0.75, 0.03, 0.6, M.glas, 0, m.yC + 0.005, -(c.a + c.v) / 2 - 0.05));
  }
  if (id === 'sedan') {
    for (const k of [-1, 1]) lijf.add(doos(0.025, 0.04, m.L * 0.62, M.chroom, k * (m.B / 2 + 0.005), m.y0 + 0.45, -0.1));
    lijf.add(buis([-(m.B / 2 - 0.35), m.yA, m.L / 2 - 0.35], [-(m.B / 2 - 0.42), m.yA + 0.7, m.L / 2 - 0.25], 0.012, M.zwart));
  }
  if (id === 'jeep') {
    // imperiaal, bullbar en reservewiel
    const y = m.yC + 0.08;
    for (const k of [-1, 1]) lijf.add(doos(0.06, 0.06, m.L * 0.5, M.zwart, k * (m.B / 2 - 0.25), y, -0.15));
    for (const z of [-0.6, -0.15, 0.3]) lijf.add(doos(m.B - 0.45, 0.05, 0.06, M.zwart, 0, y, z));
    const bb = -m.L / 2 - 0.12;
    lijf.add(buis([-0.65, m.y0 + 0.05, bb], [-0.65, m.yV - 0.05, bb], 0.05, M.chroom));
    lijf.add(buis([0.65, m.y0 + 0.05, bb], [0.65, m.yV - 0.05, bb], 0.05, M.chroom));
    lijf.add(buis([-0.7, m.yV - 0.05, bb], [0.7, m.yV - 0.05, bb], 0.05, M.chroom));
    lijf.add(buis([-0.7, m.y0 + 0.35, bb], [0.7, m.y0 + 0.35, bb], 0.05, M.chroom));
    const rw = maakWiel(0.42, 0.26); rw.rotation.y = Math.PI / 2; rw.position.set(0, m.yA - 0.05, m.L / 2 + 0.17); lijf.add(rw);
    extra.stof = true;
  }
  if (id === 'busje') {
    for (const k of [-1, 1]) {
      lijf.add(doos(0.02, m.yC - m.y0 - 0.5, 0.025, M.zwart, k * (m.B / 2 + 0.01), (m.yC + m.y0) / 2, -0.1));
      lijf.add(doos(0.02, 0.025, 1.1, M.grijs, k * (m.B / 2 + 0.015), m.yA + 0.02, 0.45));
    }
    lijf.add(doos(0.6, 0.06, 0.5, M.glas, 0, m.yC + 0.03, 0.2));
    lijf.add(doos(0.6, 0.06, 0.5, M.glas, 0, m.yC + 0.03, 1.0));
  }
  if (id === 'taxi') {
    // de texturen van het taxibord en de blokjes maak je één keer, voor alle taxi's samen
    const tex = TAXI.bord || (TAXI.bord = doek(256, 96, (g, w, h) => {
      g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1b1b';
      g.font = '900 62px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', w / 2, h / 2 + 4);
    }));
    const bm = new T.MeshStandardMaterial({ map: tex, emissive: 0xffe066, emissiveMap: tex, emissiveIntensity: 1.4, roughness: 0.4 });
    const bord = new T.Mesh(new T.BoxGeometry(0.62, 0.24, 0.3), bm); bord.position.set(0, m.yC + 0.13, -(c.a + c.v) / 2); lijf.add(bord);
    extra.bord = bord;
    const blok = TAXI.blok || (TAXI.blok = doek(256, 32, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#fff'; g.fillRect(i * w / 16, j * h / 2, w / 16, h / 2); } }));
    const blokMat = new T.MeshStandardMaterial({ map: blok, roughness: 0.5 });
    for (const k of [-1, 1]) {
      const p = new T.Mesh(new T.PlaneGeometry(m.L * 0.7, 0.09), blokMat);
      p.rotation.y = k * Math.PI / 2; p.position.set(k * (m.B / 2 + 0.012), m.y0 + 0.47, 0); lijf.add(p);
    }
  }
  if (id === 'sport') {
    const y = m.yA + 0.22, z = m.L / 2 - 0.25;
    lijf.add(doos(m.B - 0.1, 0.05, 0.38, lakken[1], 0, y + 0.08, z));
    for (const k of [-1, 1]) lijf.add(doos(0.06, 0.26, 0.18, M.zwart, k * 0.6, y - 0.06, z));
    for (const k of [-1, 1]) lijf.add(doos(0.04, 0.14, 0.55, M.zwart, k * (m.B / 2 + 0.005), m.y0 + 0.36, 0.25));
    lijf.add(doos(m.B * 0.5, 0.1, 0.06, M.zwart, 0, m.y0 + 0.22, -m.L / 2 - 0.02));
    // neon onder de auto
    const neon = new T.Mesh(new T.PlaneGeometry(m.B * 1.7, m.L * 1.35), new T.MeshBasicMaterial({ map: vlekTextuur('rgba(255,255,255,1)'), color: 0x22d3ee,
      transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false }));
    neon.rotation.x = -Math.PI / 2; neon.position.y = 0.04; neon.renderOrder = 2; lijf.add(neon);
    extra.neon = neon;
  }
  if (id === 'monster') {
    // veren en rolkooi
    for (const z of [-m.wx, m.wx]) for (const k of [-1, 1]) {
      const v = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.7, 8), M.geel); v.position.set(k * 0.95, m.r + 0.1, z); v.rotation.z = k * 0.5; lijf.add(v);
    }
    const y1 = m.yC + 0.05, y2 = m.yC + 0.55, x = m.B / 2 - 0.25, za = 0.6, zv = -0.55;
    for (const k of [-1, 1]) {
      lijf.add(buis([k * x, y1, za], [k * x, y2, za], 0.05, M.geel)); lijf.add(buis([k * x, y1, zv], [k * x, y2, zv], 0.05, M.geel));
      lijf.add(buis([k * x, y2, za], [k * x, y2, zv], 0.05, M.geel));
    }
    lijf.add(buis([-x, y2, za], [x, y2, za], 0.05, M.geel)); lijf.add(buis([-x, y2, zv], [x, y2, zv], 0.05, M.geel));
    extra.veren = true;
  }
}

function bouwRaceauto(m, lijf, lakken, wielen, extra) {
  // smalle neus, cockpit, zijkasten, voor- en achtervleugel, open wielen, helm en startnummer 1
  const neus = new T.Shape();
  neus.moveTo(-2.05, 0.22); neus.lineTo(-2.05, 0.42); neus.lineTo(-0.6, 0.62); neus.lineTo(0.2, 0.66); neus.lineTo(1.6, 0.74); neus.lineTo(1.9, 0.6); neus.lineTo(1.9, 0.24); neus.closePath();
  const H = 0.9;
  lijf.add(new T.Mesh(extrudeer(neus, 0.78, 4.1, H, 0.12), lakken));
  for (const k of [-1, 1]) lijf.add(rondeDoos(0.42, 0.38, 1.55, 0.12, lakken[0], k * 0.58, 0.42, 0.25));
  lijf.add(rondeDoos(0.5, 0.5, 1.0, 0.2, lakken[0], 0, 0.78, 0.95));                 // motorkap achter de coureur
  const vleugel = (b, d, y, z) => lijf.add(doos(b, 0.05, d, M.zwart, 0, y, z));
  vleugel(1.95, 0.4, 0.2, -2.0); for (const k of [-1, 1]) lijf.add(doos(0.04, 0.22, 0.45, lakken[0], k * 0.97, 0.28, -2.0));
  vleugel(1.6, 0.42, 1.15, 1.9); for (const k of [-1, 1]) lijf.add(doos(0.04, 0.55, 0.5, lakken[0], k * 0.8, 0.95, 1.9));
  lijf.add(doos(0.08, 0.5, 0.1, M.zwart, 0, 0.9, 1.75));
  const helm = new T.Mesh(new T.SphereGeometry(0.21, 16, 12), M.helm); helm.position.set(0, 0.9, 0.25); lijf.add(helm);
  const viz = new T.Mesh(new T.SphereGeometry(0.215, 16, 8, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.35, Math.PI * 0.25), M.vizier); viz.position.copy(helm.position); viz.rotation.y = Math.PI; lijf.add(viz);
  const nr = doek(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, 56, 0, Math.PI * 2); g.fill(); g.fillStyle = '#111'; g.font = '900 86px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', w / 2, h / 2 + 6); });
  const bord = new T.Mesh(new T.PlaneGeometry(0.42, 0.42), new T.MeshStandardMaterial({ map: nr, transparent: true, roughness: 0.4 }));
  bord.rotation.x = -Math.PI / 2 + 0.06; bord.position.set(0, 0.69, -1.05); lijf.add(bord);
  for (const k of [-1, 1]) { const al = rondeDoos(0.2, 0.1, 0.06, 0.03, M.achterlicht, k * 0.35, 0.62, 1.95); lijf.add(al); }
  for (const z of [-1.42, 1.32]) for (const k of [-1, 1]) {
    const w = maakWiel(z > 0 ? 0.44 : 0.38, 0.42); w.position.set(k * 0.95, z > 0 ? 0.44 : 0.38, z); lijf.parent ? lijf.parent.add(w) : lijf.add(w); wielen.push(w);
  }
  extra.vlam = true;
}

// ---------------------------------------------------------------------------------------------
// Fotostudio: zet een auto in de garage of op het startscherm, in een eigen kleine renderer.
// ---------------------------------------------------------------------------------------------
// Ruim een auto op die niet meer gebruikt wordt (je kiest een andere in de garage): eigen vormen en materialen weg,
// de gedeelde materialen (M) en de texturen uit de cache blijven.
export function gooiAutoWeg(a) {
  if (!a) return;
  const gedeeld = new Set();
  for (const v of Object.values(M)) for (const m of [].concat(v)) gedeeld.add(m);
  a.groep.traverse((o) => {
    if (!o.isMesh) return;
    if (o.geometry) o.geometry.dispose();
    for (const m of [].concat(o.material)) if (m && !gedeeld.has(m)) m.dispose();
  });
  if (a.groep.parent) a.groep.parent.remove(a.groep);
}

export class Studio {
  constructor() {
    mats();
    this.canvas = document.createElement('canvas'); this.canvas.width = 512; this.canvas.height = 640;
    this.r = new T.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    this.r.setPixelRatio(1); this.r.setSize(512, 640, false);
    // Neutral houdt de lakkleuren zoals ze heten (met ACES werd rood zalmroze en geel bleek)
    this.r.toneMapping = T.NeutralToneMapping; this.r.toneMappingExposure = 1.0;
    this.scene = new T.Scene();
    const pm = new T.PMREMGenerator(this.r);
    this.scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.03).texture;
    this.scene.environmentIntensity = 0.4;   // de witte kamer maakt de lak anders flets
    const zon = new T.DirectionalLight(0xffffff, 1.5); zon.position.set(3, 6, 4); this.scene.add(zon);
    this.scene.add(new T.HemisphereLight(0xffffff, 0x445566, 0.35));
    this.camera = new T.PerspectiveCamera(30, 512 / 640, 0.1, 50);
    this.cache = new Map(); this.huidig = null;
  }
  auto(id, lak) {
    const k = id + '|' + lak.id;
    if (!this.cache.has(k)) { const a = maakAuto(id, lak, { speler: true }); this.cache.set(k, a); }
    return this.cache.get(k);
  }
  // Teken een auto in een 2D-canvas. hoek in radialen (0 = schuin van voren).
  teken(doel, id, lak, hoek = 0, achtergrond = null) {
    const a = this.auto(id, lak);
    if (this.huidig !== a.groep) { if (this.huidig) this.scene.remove(this.huidig); this.scene.add(a.groep); this.huidig = a.groep; }
    a.groep.rotation.y = Math.PI * 0.82 + hoek;
    if (a.extra.schaduw) a.extra.schaduw.material.opacity = 0.5;
    const asp = doel.width / Math.max(1, doel.height);
    this.camera.aspect = 512 / 640; this.camera.updateProjectionMatrix();
    const afst = id === 'monster' ? 11.8 : id === 'busje' ? 10.8 : 10;
    this.camera.position.set(0, afst * 0.42, afst); this.camera.lookAt(0, id === 'monster' ? 1.35 : 0.72, 0);
    this.r.render(this.scene, this.camera);
    const g = doel.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (achtergrond) achtergrond(g, doel.width, doel.height); else g.clearRect(0, 0, doel.width, doel.height);
    // passend in het doel, met behoud van verhouding
    const sw = 512, sh = 640, sch = Math.min(doel.width / sw, doel.height / sh) * (asp > 0.95 ? 1.15 : 1.05);
    const w = sw * sch, h = sh * sch;
    g.drawImage(this.canvas, (doel.width - w) / 2, (doel.height - h) / 2, w, h);
  }
}
