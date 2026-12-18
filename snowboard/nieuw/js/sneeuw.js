// Poederrit 2.0 · sneeuw die beweegt: het spoor achter je board en de poederwolken.

import {
  BufferGeometry, BufferAttribute, Mesh, MeshStandardMaterial, Points, ShaderMaterial, Color, Vector3,
  DynamicDrawUsage, AdditiveBlending, NormalBlending, UniformsLib, UniformsUtils
} from './motor.js?v=20261218c';
import { ZON } from './omgeving.js?v=20261218c';
import { SNEEUW_TEGEL } from './wereld.js?v=20261218c';

// ---------------------------------------------------------------- het spoor
// Een lint van punten op de sneeuw: vijf punten dwars (wal, gleuf, midden, gleuf, wal).
const DWARS = [-1, -0.55, 0, 0.55, 1];
const DIEPTE = [0.035, -0.02, -0.03, -0.02, 0.035];

export class Spoor {
  // mat: het sneeuwmateriaal (met vertexColors), zodat het spoor dezelfde sneeuw is als de grond eromheen
  constructor(scene, max = 3000, mat = null) {
    this.max = max;
    const nv = max * 5;
    this.pos = new Float32Array(nv * 3);
    this.nrm = new Float32Array(nv * 3);
    this.kleur = new Float32Array(nv * 3);
    this.uv = new Float32Array(nv * 2);
    const idx = new Uint32Array(max * 4 * 6);
    this.idx = idx;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('normal', new BufferAttribute(this.nrm, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('color', new BufferAttribute(this.kleur, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('uv', new BufferAttribute(this.uv, 2).setUsage(DynamicDrawUsage));
    g.setIndex(new BufferAttribute(idx, 1).setUsage(DynamicDrawUsage));
    this.g = g;
    const m = mat || new MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 });
    m.vertexColors = true;
    m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4;
    this.mesh = new Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    scene.add(this.mesh);
    this.n = 0;              // aantal geschreven punten (loopt door)
    this.vorige = null;      // laatste punt {x,y,z}
    this.open = false;       // ligt het lint nu op de grond?
    this._t = new Vector3(); this._s = new Vector3(); this._n = new Vector3();
  }

  breek() { this.open = false; this.vorige = null; }

  wis() {
    this.n = 0; this.breek();
    this.idx.fill(0);
    this.g.index.clearUpdateRanges();      // alles opnieuw naar de GPU
    this.g.index.needsUpdate = true;
  }

  // x,y,z = punt onder het board; dir = rijrichting; normaal = grond; breed = halve breedte; diep = 0..1
  voeg(x, y, z, dirX, dirZ, nx, ny, nz, breed, diep) {
    const v = this.vorige;
    if (v && (x - v.x) ** 2 + (z - v.z) ** 2 < 0.36) return;   // elke 60 cm een punt
    const i = this.n % this.max;
    // dwarsrichting: loodrecht op de rijrichting, in het vlak van de grond
    const t = this._t.set(dirX, 0, dirZ);
    const n = this._n.set(nx, ny, nz);
    const s = this._s.crossVectors(n, t).normalize();
    const o = i * 5;
    for (let k = 0; k < 5; k++) {
      const w = DWARS[k] * breed;
      const d = DIEPTE[k] * (0.6 + diep);
      const px = x + s.x * w + nx * (0.025 + d), py = y + s.y * w + ny * (0.025 + d), pz = z + s.z * w + nz * (0.025 + d);
      this.pos[(o + k) * 3] = px; this.pos[(o + k) * 3 + 1] = py; this.pos[(o + k) * 3 + 2] = pz;
      // normaal: de wallen kantelen naar buiten, de gleuven naar binnen
      const kant = k === 0 ? -0.55 : k === 4 ? 0.55 : k === 1 ? 0.35 : k === 3 ? -0.35 : 0;
      let ax = nx + s.x * kant, ay = ny + s.y * kant, az = nz + s.z * kant;
      const l = Math.hypot(ax, ay, az);
      this.nrm[(o + k) * 3] = ax / l; this.nrm[(o + k) * 3 + 1] = ay / l; this.nrm[(o + k) * 3 + 2] = az / l;
      // net iets donkerder in de gleuven; de vorm zelf komt van de normalen (licht en schaduw)
      const c = k === 2 ? 0.95 : k === 0 || k === 4 ? 1.0 : 0.91;
      this.kleur[(o + k) * 3] = c * 0.97; this.kleur[(o + k) * 3 + 1] = c * 0.985; this.kleur[(o + k) * 3 + 2] = c;
      this.uv[(o + k) * 2] = px / SNEEUW_TEGEL; this.uv[(o + k) * 2 + 1] = pz / SNEEUW_TEGEL;
    }
    // vlakjes naar het vorige punt
    const q = i * 24;
    if (this.open && this.n > 0) {
      const p = ((this.n - 1) % this.max) * 5;
      for (let k = 0; k < 4; k++) {
        const a = p + k, b = p + k + 1, c = o + k, d = o + k + 1;
        this.idx[q + k * 6] = a; this.idx[q + k * 6 + 1] = c; this.idx[q + k * 6 + 2] = b;
        this.idx[q + k * 6 + 3] = b; this.idx[q + k * 6 + 4] = c; this.idx[q + k * 6 + 5] = d;
      }
    } else {
      for (let k = 0; k < 24; k++) this.idx[q + k] = 0;
    }
    // het punt hierna wordt overschreven: zijn vlakjes weg
    const volg = ((i + 1) % this.max) * 24;
    for (let k = 0; k < 24; k++) this.idx[volg + k] = 0;
    this.n++;
    this.open = true;
    this.vorige = { x, z };
    const g = this.g;
    // alleen de nieuwe stukjes naar de GPU (three.js wist de lijst na het uploaden zelf)
    for (const naam of ['position', 'normal', 'color', 'uv']) {
      const a = g.attributes[naam], n = a.itemSize;
      a.addUpdateRange(o * n, 5 * n);
      a.needsUpdate = true;
    }
    g.index.addUpdateRange(q, 24);
    g.index.addUpdateRange(volg, 24);
    g.index.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- poeder
// Zachte bolletjes sneeuw die opstuiven, groeien en uitwaaien. Belicht door de zon.
const MAX_DEELTJES = 4000;

export class Poeder {
  constructor(scene, niveau) {
    this.max = Math.round(MAX_DEELTJES * (niveau.deeltjes || 1));
    const n = this.max;
    this.p = new Float32Array(n * 3);
    this.v = new Float32Array(n * 3);
    this.leef = new Float32Array(n);      // levensduur
    this.t = new Float32Array(n);         // leeftijd
    this.groot = new Float32Array(n);     // begingrootte
    this.soort = new Float32Array(n);     // 0 poeder, 1 vonk/glinster
    this.attrPos = new Float32Array(n * 3);
    this.attrInfo = new Float32Array(n * 3); // grootte, doorzichtigheid, soort
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.attrPos, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('info', new BufferAttribute(this.attrInfo, 3).setUsage(DynamicDrawUsage));
    this.g = g;
    const uniforms = UniformsUtils.merge([UniformsLib.fog, {
      uZon: { value: ZON.clone() },
      uZonKleur: { value: new Color(1.0, 0.96, 0.9) },
      uLucht: { value: new Color(0.42, 0.55, 0.78) },
      uSchaal: { value: 600 },
    }]);
    this.mat = new ShaderMaterial({
      uniforms,
      vertexShader: `
        attribute vec3 info;
        varying vec3 vInfo;
        uniform float uSchaal;
        #include <fog_pars_vertex>
        void main() {
          vInfo = info;
          vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = clamp( info.x * uSchaal / max( 0.5, -mvPosition.z ), 0.0, 320.0 );
          #include <fog_vertex>
        }`,
      fragmentShader: `
        varying vec3 vInfo;
        uniform vec3 uZon;
        uniform vec3 uZonKleur;
        uniform vec3 uLucht;
        #include <fog_pars_fragment>
        void main() {
          vec2 c = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot( c, c );
          if ( r2 > 1.0 ) discard;
          if ( vInfo.z > 0.5 ) {
            // glinster: klein en fel
            float a = ( 1.0 - r2 ) * vInfo.y;
            gl_FragColor = vec4( vec3( 3.0, 2.9, 2.7 ) * a, a );
          } else {
            // een bolletje: normaal van de bol, licht van de zon, zachte rand
            vec3 n = vec3( c.x, -c.y, sqrt( 1.0 - r2 ) );
            vec3 zonV = normalize( ( viewMatrix * vec4( uZon, 0.0 ) ).xyz );
            float licht = 0.55 + 0.45 * max( dot( n, zonV ), 0.0 );
            vec3 kleur = uZonKleur * 1.45 * licht + uLucht * 0.5;
            float a = smoothstep( 1.0, 0.15, r2 ) * vInfo.y;
            gl_FragColor = vec4( kleur, a );
          }
          #include <fog_fragment>
        }`,
      transparent: true, depthWrite: false, fog: true, blending: NormalBlending,
    });
    this.points = new Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.volgende = 0;
    this.actief = 0;
  }

  zetSchaal(hoogtePx, fovGraden) {
    this.mat.uniforms.uSchaal.value = hoogtePx / (2 * Math.tan((fovGraden * Math.PI / 180) / 2));
  }

  // Een wolkje: aantal, plek, snelheid met spreiding, grootte, levensduur
  stuif(n, x, y, z, vx, vy, vz, spreid, groot, leef, soort = 0) {
    n = Math.round(n);
    for (let k = 0; k < n; k++) {
      const i = this.volgende;
      this.volgende = (this.volgende + 1) % this.max;
      this.p[i * 3] = x + (Math.random() - 0.5) * 0.5;
      this.p[i * 3 + 1] = y + Math.random() * 0.2;
      this.p[i * 3 + 2] = z + (Math.random() - 0.5) * 0.5;
      this.v[i * 3] = vx + (Math.random() - 0.5) * spreid;
      this.v[i * 3 + 1] = vy + Math.random() * spreid * 0.6;
      this.v[i * 3 + 2] = vz + (Math.random() - 0.5) * spreid;
      this.t[i] = 0;
      this.leef[i] = leef * (0.6 + Math.random() * 0.8);
      this.groot[i] = groot * (0.6 + Math.random() * 0.8);
      this.soort[i] = soort;
    }
  }

  stap(dt) {
    const n = this.max;
    let actief = 0;
    const lucht = Math.exp(-1.6 * dt);
    for (let i = 0; i < n; i++) {
      const info = i * 3;
      if (this.t[i] >= this.leef[i]) { this.attrInfo[info + 1] = 0; this.attrInfo[info] = 0; continue; }
      this.t[i] += dt;
      const u = this.t[i] / this.leef[i];
      const o = i * 3;
      this.v[o] *= lucht; this.v[o + 2] *= lucht;
      this.v[o + 1] = this.v[o + 1] * lucht - (this.soort[i] > 0.5 ? 9 : 2.2) * dt;
      this.p[o] += this.v[o] * dt; this.p[o + 1] += this.v[o + 1] * dt; this.p[o + 2] += this.v[o + 2] * dt;
      this.attrPos[o] = this.p[o]; this.attrPos[o + 1] = this.p[o + 1]; this.attrPos[o + 2] = this.p[o + 2];
      const soort = this.soort[i];
      this.attrInfo[info] = this.groot[i] * (soort > 0.5 ? 1 : 0.55 + u * 1.15);
      this.attrInfo[info + 1] = soort > 0.5 ? (1 - u) : Math.min(1, u * 8) * (1 - u) * (1 - u) * 0.62;
      this.attrInfo[info + 2] = soort;
      actief++;
    }
    this.actief = actief;
    this.g.attributes.position.needsUpdate = true;
    this.g.attributes.info.needsUpdate = true;
  }

  leeg() { this.t.fill(1e9); this.leef.fill(0); this.attrInfo.fill(0); this.g.attributes.info.needsUpdate = true; }
}
