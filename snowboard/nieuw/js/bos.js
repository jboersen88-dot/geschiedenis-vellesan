// Poederrit 2.0 · besneeuwde dennen. Eigen low-poly vormen, met sneeuw op de takken.
// Bomen worden per brok van de berg geplaatst (altijd dezelfde plek) en met instancing getekend.

import {
  BufferGeometry, BufferAttribute, InstancedMesh, MeshStandardMaterial, Matrix4, Quaternion, Vector3, Color,
  DynamicDrawUsage
} from './motor.js?v=20261218a';
import { hoogte, midden, breedte, hash2, ruisBos, BROK, zaadRng } from './wereld.js?v=20261218a';

const GROEN = [new Color(0x1d3b2a), new Color(0x22442e), new Color(0x1a3526), new Color(0x2a4a32)];
const STAM = new Color(0x4a3a2e);
const SNEEUW = new Color(0xf2f6fc);
const SNEEUW_SCHADUW = new Color(0xdbe6f5);

// Bouwt één boomvorm. lagen = aantal takkenkransen, seg = punten per krans.
function maakBoom(lagen, seg, rnd, sneeuwVeel, hoogteM, ver = false) {
  const pos = [], kleur = [];
  const groen = GROEN[Math.floor(rnd() * GROEN.length)];
  const tri = (a, b, c, k) => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    for (let i = 0; i < 3; i++) kleur.push(k.r, k.g, k.b);
  };
  // stam (niet bij bomen ver weg: die zie je toch niet)
  const sr = 0.16 * hoogteM / 10, sh = hoogteM * 0.3;
  for (let i = 0; i < (ver ? 0 : 5); i++) {
    const a0 = (i / 5) * Math.PI * 2, a1 = ((i + 1) / 5) * Math.PI * 2;
    const p0 = [Math.cos(a0) * sr, -0.4, Math.sin(a0) * sr], p1 = [Math.cos(a1) * sr, -0.4, Math.sin(a1) * sr];
    const q0 = [Math.cos(a0) * sr * 0.7, sh, Math.sin(a0) * sr * 0.7], q1 = [Math.cos(a1) * sr * 0.7, sh, Math.sin(a1) * sr * 0.7];
    tri(p0, q0, p1, STAM); tri(p1, q0, q1, STAM);
  }
  // takkenkransen van onder naar boven
  const onder = hoogteM * 0.16;
  for (let l = 0; l < lagen; l++) {
    const t = l / lagen;
    const yTop = onder + (hoogteM - onder) * (t + 1.45 / lagen) ;
    const yRand = onder + (hoogteM - onder) * t;
    const R = hoogteM * 0.36 * (1 - t * 0.82) * (0.9 + rnd() * 0.2);
    const top = [0, Math.min(yTop, hoogteM), 0];
    const draai = rnd() * Math.PI * 2;
    const rand = [];
    for (let i = 0; i < seg * 2; i++) {
      const a = draai + (i / (seg * 2)) * Math.PI * 2;
      const uit = i % 2 === 0 ? 1 : 0.72 + rnd() * 0.08;
      const r = R * uit;
      const zak = (i % 2 === 0 ? 0.22 : 0.06) * R + rnd() * 0.12 * R;
      rand.push([Math.cos(a) * r, yRand - zak, Math.sin(a) * r]);
    }
    const binnen = [0, yRand + R * 0.12, 0];
    const n = rand.length;
    for (let i = 0; i < n; i++) {
      const a = rand[i], b = rand[(i + 1) % n];
      // bovenkant: sneeuw op de vlakken die omhoog kijken
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = top[0] - a[0], vy = top[1] - a[1], vz = top[2] - a[2];
      const ny = uz * vx - ux * vz;
      const nl = Math.hypot(uy * vz - uz * vy, ny, ux * vy - uy * vx) || 1;
      const op = Math.abs(ny / nl);
      const kans = sneeuwVeel * (0.25 + 0.75 * (1 - t * 0.5));
      const wit = op > 0.5 && rnd() < kans;
      tri(a, top, b, wit ? (op > 0.62 ? SNEEUW : SNEEUW_SCHADUW) : groen);
      // onderkant: donker (ver weg met de helft van de punten)
      if (!ver) tri(a, b, binnen, groen.clone().multiplyScalar(0.55));
      else if (i % 2 === 0) tri(a, rand[(i + 2) % n], binnen, groen.clone().multiplyScalar(0.55));
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(kleur), 3));
  g.computeVertexNormals();
  return g;
}

const SOORTEN = 4;
const LOD_AFSTAND = [95, 380, 1700];

export class Bos {
  constructor(scene, niveau) {
    this.scene = scene;
    this.dichtheid = niveau.bomen;
    this.brokken = new Map();      // sleutel -> { bomen: Float32Array (x,y,z,schaal,hoek,soort,r), n, mats: Float32Array }
    const rnd = zaadRng(4242);
    this.mat = new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.86, metalness: 0 });
    this.meshes = [];   // [soort][lod]
    const cap = [1400, 5200, 16000];
    for (let s = 0; s < SOORTEN; s++) {
      const hM = 11;
      const geo = [
        maakBoom(5 + (s % 2), 7, rnd, 0.42 + 0.07 * s, hM),
        maakBoom(3, 6, rnd, 0.4, hM),
        maakBoom(2, 5, rnd, 0.3, hM, true),
      ];
      const rij = [];
      for (let l = 0; l < 3; l++) {
        const m = new InstancedMesh(geo[l], this.mat, cap[l]);
        m.instanceMatrix.setUsage(DynamicDrawUsage);
        m.count = 0;
        m.frustumCulled = false;
        m.castShadow = l === 0;
        m.receiveShadow = l === 0;
        scene.add(m);
        rij.push(m);
      }
      this.meshes.push(rij);
    }
    this._m = new Matrix4(); this._q = new Quaternion(); this._v = new Vector3(); this._s = new Vector3(); this._as = new Vector3(0, 1, 0);
    this.vorige = null;
  }

  static sleutel(cx, cz) { return cx + ',' + cz; }

  // Bomen voor één brok: altijd dezelfde uitkomst voor dezelfde plek.
  maakBrok(cx, cz) {
    const lijst = [];
    const stap = 7.5;
    const n = Math.round(BROK / stap);
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const gi = cx * n + i, gj = cz * n + j;
        const h1 = hash2(gi, gj, 71), h2 = hash2(gi, gj, 72), h3 = hash2(gi, gj, 73);
        const x = cx * BROK + (i + 0.15 + 0.7 * h1) * stap;
        const z = cz * BROK + (j + 0.15 + 0.7 * h2) * stap;
        const s = -z;
        const d = x - midden(s);
        const e = Math.abs(d) - breedte(s);
        if (e > 760) continue;                          // boomgrens
        // bosvlekken, dichter naar de randen, breed open in het midden van het dal
        // (Joost, 18 dec: meer ruimte naar links en rechts, en op sommige plekken de bomen verder uit elkaar)
        let dicht = 0.55 * ruisBos(x / 260, z / 260) + 0.3 * ruisBos(x / 70 + 13, z / 70) + 0.15 * ruisBos(x / 23, z / 23 + 7);
        dicht += 0.5 * Math.min(1, Math.max(0, (Math.abs(d) - 150) / 320));
        dicht -= 0.35 * Math.max(0, 1 - Math.abs(d) / 120);
        dicht -= Math.max(0, (e - 350) / 500);
        const drempel = 0.45 + (1 - this.dichtheid) * 0.35;
        if (dicht < drempel && h3 > 0.008) continue;      // een paar losse bomen overal
        // open bos: hier staat maar een op de drie bomen, dus ruim uit elkaar (je kunt ertussendoor slalommen)
        if (ruisBos(x / 150 + 71, z / 150 - 29) > 0.1 && hash2(gi, gj, 77) > 0.34) continue;
        const y = hoogte(x, z);
        // niet op steile rotsen
        const hx = hoogte(x + 2, z) - hoogte(x - 2, z), hz = hoogte(x, z + 2) - hoogte(x, z - 2);
        if (hx * hx + hz * hz > 4 * 4 * 0.62) continue;
        const schaal = 0.6 + 0.75 * hash2(gi, gj, 74) + (dicht > 0.7 ? 0.25 : 0);
        lijst.push(x, y, z, schaal, hash2(gi, gj, 75) * Math.PI * 2, Math.floor(hash2(gi, gj, 76) * SOORTEN), 0);
      }
    }
    const bomen = new Float32Array(lijst);
    const aantal = bomen.length / 7;
    const mats = new Float32Array(aantal * 16);
    const m = this._m, q = this._q, v = this._v, sc = this._s;
    for (let k = 0; k < aantal; k++) {
      const o = k * 7;
      q.setFromAxisAngle(this._as, bomen[o + 4]);
      v.set(bomen[o], bomen[o + 1], bomen[o + 2]);
      const s = bomen[o + 3];
      sc.set(s, s * (0.92 + 0.16 * ((k * 7919) % 13) / 13), s);
      m.compose(v, q, sc);
      m.toArray(mats, k * 16);
    }
    return { bomen, aantal, mats };
  }

  // Houd de lijst met brokken gelijk aan die van het terrein.
  volg(terrein, budgetMs = 3) {
    const t0 = performance.now();
    for (const k of this.brokken.keys()) if (!terrein.brokken.has(k)) this.brokken.delete(k);
    for (const [k, b] of terrein.brokken) {
      if (this.brokken.has(k)) continue;
      if (b.lod < 0) continue;
      this.brokken.set(k, this.maakBrok(b.cx, b.cz));
      if (performance.now() - t0 > budgetMs) break;
    }
  }

  // Verdeel de bomen over de detailniveaus, gezien vanaf de camera.
  teken(cam, kijkRichting) {
    const cx = cam.x, cz = cam.z;
    const tel = [];
    for (let s = 0; s < SOORTEN; s++) tel.push([0, 0, 0]);
    const fx = kijkRichting.x, fz = kijkRichting.z;
    const l0 = LOD_AFSTAND[0] ** 2, l1 = LOD_AFSTAND[1] ** 2, l2 = LOD_AFSTAND[2] ** 2;
    for (const b of this.brokken.values()) {
      const { bomen, aantal, mats } = b;
      for (let k = 0; k < aantal; k++) {
        const o = k * 7;
        if (bomen[o + 3] === 0) continue;
        const dx = bomen[o] - cx, dz = bomen[o + 2] - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 > l2) continue;
        // achter de camera: overslaan (met ruime marge)
        const voor = dx * fx + dz * fz;
        if (voor < -40 && voor * voor > d2 * 0.3) continue;
        const lod = d2 < l0 ? 0 : d2 < l1 ? 1 : 2;
        const soort = bomen[o + 5];
        const mesh = this.meshes[soort][lod];
        const i = tel[soort][lod];
        if (i >= mesh.instanceMatrix.count) continue;
        mesh.instanceMatrix.array.set(mats.subarray(k * 16, k * 16 + 16), i * 16);
        tel[soort][lod] = i + 1;
      }
    }
    for (let s = 0; s < SOORTEN; s++) {
      for (let l = 0; l < 3; l++) {
        const mesh = this.meshes[s][l];
        mesh.count = tel[s][l];
        mesh.instanceMatrix.clearUpdateRanges();
        mesh.instanceMatrix.addUpdateRange(0, tel[s][l] * 16);
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  // Haal bomen weg rond een punt (voor schansen, rails, hutten en de lift).
  ruimRond(x, z, r) {
    const cx0 = Math.floor((x - r) / BROK), cx1 = Math.floor((x + r) / BROK);
    const cz0 = Math.floor((z - r) / BROK), cz1 = Math.floor((z + r) / BROK);
    for (let cz = cz0; cz <= cz1; cz++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const b = this.brokken.get(Bos.sleutel(cx, cz));
        if (!b) continue;
        const { bomen, aantal, mats } = b;
        for (let k = 0; k < aantal; k++) {
          const o = k * 7;
          if (bomen[o + 3] === 0) continue;
          const dx = bomen[o] - x, dz = bomen[o + 2] - z;
          if (dx * dx + dz * dz < r * r) { bomen[o + 3] = 0; mats.fill(0, k * 16, k * 16 + 16); }
        }
      }
    }
  }

  // Bomen dichtbij een punt (voor botsingen).
  dichtbij(x, z, r, uit) {
    uit.length = 0;
    const cx0 = Math.floor((x - r) / BROK), cx1 = Math.floor((x + r) / BROK);
    const cz0 = Math.floor((z - r) / BROK), cz1 = Math.floor((z + r) / BROK);
    for (let cz = cz0; cz <= cz1; cz++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const b = this.brokken.get(Bos.sleutel(cx, cz));
        if (!b) continue;
        const { bomen, aantal } = b;
        for (let k = 0; k < aantal; k++) {
          const o = k * 7;
          const dx = bomen[o] - x, dz = bomen[o + 2] - z;
          if (bomen[o + 3] > 0 && dx * dx + dz * dz < r * r) uit.push(bomen[o], bomen[o + 1], bomen[o + 2], bomen[o + 3]);
        }
      }
    }
    return uit;
  }
}
