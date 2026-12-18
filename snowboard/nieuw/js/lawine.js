// Poederrit 3D · de lawine die je achterna komt.
// Een poedersneeuwlawine: een wolk van belichte "bloemkool"-pluimen. Elke pluim is een plaatje dat naar
// de camera draait, met een normaalkaart (zelf berekend bij het starten), zodat de zon de bolletjes
// belicht en de schaduwkant blauwgrijs wordt. Onderaan zakt de pluim zacht weg in de sneeuw (geen harde
// rand), vlak voor de lens wordt hij doorzichtig. Komt hij dichtbij, dan waait er sneeuwstof langs je heen.
// De regels (hoe snel, wanneer je gepakt wordt) staan in spel.js; dit bestand is het beeld.

import {
  InstancedMesh, PlaneGeometry, ShaderMaterial, InstancedBufferAttribute, DataTexture, LinearFilter,
  LinearMipmapLinearFilter, UniformsLib, UniformsUtils, Color, Vector3, DynamicDrawUsage, NormalBlending, createNoise2D,
} from './motor.js?v=20261218c';
import { ZON } from './omgeving.js?v=20261218c';
import { grond } from './wereld.js?v=20261218c';

const klem = (v, a, b) => (v < a ? a : v > b ? b : v);
const glad = (a, b, x) => { const t = klem((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- de pluimen (4 soorten in één textuur)
// R, G = normaal (x, y), B = dikte, A = dekking. Rij 0 is onderaan (v = 0).
function maakAtlas() {
  const N = 256, W = N * 2;
  const data = new Uint8Array(W * W * 4);
  const ruis = createNoise2D();
  const fbm = (x, y) => ruis(x, y) * 0.55 + ruis(x * 2.1 + 7.3, y * 2.1 - 3.1) * 0.3 + ruis(x * 4.3 - 2.2, y * 4.3 + 5.4) * 0.15;
  const H = new Float32Array(N * N), A = new Float32Array(N * N);
  for (let t = 0; t < 4; t++) {
    // bolletjes: een grote kern en kleinere bollen eromheen, wat meer bovenop (bloemkool)
    const bollen = [[0.5, 0.45, 0.25]];
    const nb = 14 + t * 4;
    for (let k = 0; k < nb; k++) {
      const a = Math.random() * Math.PI * 2, r = 0.1 + Math.sqrt(Math.random()) * 0.2;
      const rad = 0.07 + Math.random() * 0.1 * (1.15 - r * 2);
      let x = 0.5 + Math.cos(a) * r, y = 0.47 + Math.sin(a) * r * 0.9;
      if (y < 0.4) y = 0.4 - (0.4 - y) * 0.6;     // onderkant platter
      bollen.push([x, y, Math.min(rad, 0.47 - Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5)))]);
    }
    let maxH = 0;
    for (let j = 0; j < N; j++) {
      const v = (j + 0.5) / N;
      for (let i = 0; i < N; i++) {
        const u = (i + 0.5) / N;
        let h = 0;
        for (let k = 0; k < bollen.length; k++) {
          const b = bollen[k], dx = u - b[0], dy = v - b[1], q = b[2] * b[2] - dx * dx - dy * dy;
          if (q > 0) { const z = Math.sqrt(q); if (z > h) h = z; }
        }
        // fijne bobbels erop
        if (h > 0) h += 0.012 * fbm(u * 9 + t * 3.1, v * 9) + 0.006 * fbm(u * 21, v * 21 - t);
        const rand = Math.hypot(u - 0.5, v - 0.5);
        let a = glad(0.0, 0.035, h) * (1 - glad(0.43, 0.5, rand));
        // rafelige randen
        a *= glad(-0.35, 0.2, fbm(u * 6 + t * 1.7, v * 6 - t) * 0.5 + h * 9 - 0.15);
        H[j * N + i] = Math.max(0, h); A[j * N + i] = a;
        if (h > maxH) maxH = h;
      }
    }
    // naden tussen de bolletjes zachter maken (twee keer een klein vervagingsfilter)
    for (let r = 0; r < 2; r++) {
      const K = new Float32Array(H);
      for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
        const q = j * N + i;
        H[q] = (K[q] * 4 + K[q - 1] + K[q + 1] + K[q - N] + K[q + N]) / 8;
      }
    }
    const ox = (t % 2) * N, oy = Math.floor(t / 2) * N;
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const hL = H[j * N + Math.max(0, i - 1)], hR = H[j * N + Math.min(N - 1, i + 1)];
        const hD = H[Math.max(0, j - 1) * N + i], hU = H[Math.min(N - 1, j + 1) * N + i];
        let nx = -(hR - hL) * N * 0.42, ny = -(hU - hD) * N * 0.42, nz = 1;
        const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l;
        const p = ((oy + j) * W + ox + i) * 4;
        data[p] = Math.round((nx * 0.5 + 0.5) * 255);
        data[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        data[p + 2] = Math.round(klem(H[j * N + i] / maxH, 0, 1) * 255);
        data[p + 3] = Math.round(klem(A[j * N + i], 0, 1) * 255);
      }
    }
  }
  const tex = new DataTexture(data, W, W);
  tex.magFilter = LinearFilter; tex.minFilter = LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

const VERTEX = `
  attribute vec4 iPos;     // midden (x, y, z) en grootte
  attribute vec4 iInfo;    // draaiing, dekking, soort pluim (0-3 bloemkool, 4-7 zacht stof), licht (0-1)
  attribute float iGrond;  // hoogte van de grond onder het midden
  uniform vec3 uCamR;
  uniform vec3 uCamU;
  uniform vec2 uHelling;
  uniform float uDicht;
  varying vec2 vUv;
  varying vec2 vLok;
  varying float vA;
  varying float vLicht;
  varying vec2 vRot;
  varying float vBoven;
  varying float vNabij;
  varying float vZacht;
  #include <fog_pars_vertex>
  void main() {
    // Een pluim staat altijd recht naar de camera, dus het hele plaatje heeft dezelfde diepte.
    // Vlak voor de lens wordt hij doorzichtig; helemaal doorzichtig = niet tekenen (scheelt veel werk).
    float d0 = -( viewMatrix * vec4( iPos.xyz, 1.0 ) ).z;
    float n0 = min( uDicht, 0.3 * iPos.w );
    vNabij = smoothstep( n0, n0 + min( 9.0, 0.6 * iPos.w ), d0 );
    if ( vNabij < 0.003 ) { gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); return; }
    float zacht = step( 3.5, iInfo.z );
    float hoek = iInfo.x * ( 1.0 - zacht );
    float c = cos( hoek ), s = sin( hoek );
    vec2 h = position.xy * iPos.w * vec2( 1.0 + zacht * 0.9, 1.0 - zacht * 0.35 );
    vec2 r = vec2( c * h.x - s * h.y, s * h.x + c * h.y );
    vec3 wereld = iPos.xyz + uCamR * r.x + uCamU * r.y;
    float t = iInfo.z - 4.0 * zacht;
    vUv = ( uv * 0.96 + 0.02 ) * 0.5 + vec2( mod( t, 2.0 ), floor( t * 0.5 ) ) * 0.5;
    vLok = uv;
    vZacht = zacht;
    vA = iInfo.y; vLicht = iInfo.w; vRot = vec2( c, s );
    vBoven = wereld.y - ( iGrond + uHelling.x * ( wereld.x - iPos.x ) + uHelling.y * ( wereld.z - iPos.z ) );
    vec4 mvPosition = viewMatrix * vec4( wereld, 1.0 );
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;

const FRAGMENT = `
  uniform sampler2D uAtlas;
  uniform vec3 uZonV;
  uniform vec3 uZonKleur;
  uniform vec3 uLucht;
  uniform vec3 uOnder;
  varying vec2 vUv;
  varying vec2 vLok;
  varying float vA;
  varying float vLicht;
  varying vec2 vRot;
  varying float vBoven;
  varying float vNabij;
  varying float vZacht;
  #include <fog_pars_fragment>
  void main() {
    vec4 tx = texture2D( uAtlas, vUv );
    float a;
    vec3 n;
    if ( vZacht > 0.5 ) {
      // stof: een zachte, platte veeg zonder bolletjes
      vec2 q = vLok * 2.0 - 1.0;
      a = ( 1.0 - smoothstep( 0.1, 1.0, length( q ) ) ) * ( 0.5 + 0.5 * tx.b ) * vA;
      n = vec3( 0.0, 0.42, 0.91 );
    } else {
      a = tx.a * vA;
      vec2 nt = tx.rg * 2.0 - 1.0;
      vec2 nxy = vec2( vRot.x * nt.x - vRot.y * nt.y, vRot.y * nt.x + vRot.x * nt.y );
      n = vec3( nxy, sqrt( max( 0.0, 1.0 - dot( nxy, nxy ) ) ) );
    }
    a *= smoothstep( -0.3, 2.0, vBoven );   // zacht de sneeuw in, geen harde rand
    a *= vNabij;                            // niet vlak voor de lens
    if ( a < 0.004 ) discard;
    float nl = dot( n, uZonV );
    float zon = clamp( ( nl + 0.25 ) / 1.25, 0.0, 1.0 );
    zon *= zon * ( 3.0 - 2.0 * zon );
    float dik = tx.b;
    // tegenlicht: de dunne randen gaan stralen
    float rand = pow( 1.0 - n.z, 2.0 ) * max( 0.0, -uZonV.z ) * ( 1.0 - dik * 0.7 );
    vec3 omgeving = mix( uOnder, uLucht, clamp( n.y * 0.5 + 0.55, 0.0, 1.0 ) );
    float binnen = mix( 0.72, 1.0, vLicht ) * ( 1.0 - 0.18 * dik * ( 1.0 - zon ) );
    vec3 kleur = omgeving * binnen + uZonKleur * ( zon * 1.32 * vLicht + rand * 1.1 );
    gl_FragColor = vec4( kleur, a );
    #include <fog_fragment>
  }`;

// ---------------------------------------------------------------- de lawine
export class Lawine {
  constructor(scene, niveau) {
    this.scene = scene;
    const d = niveau.deeltjes || 1;
    this.max = Math.round(250 * d);        // pluimen van de wolk zelf
    this.maxV = Math.round(90 * d);        // losse stofwolkjes: stuifsneeuw die langs je heen waait
    this.actief = false;
    this.S = 0; this.cx = 0; this.t = 0; this.groei = 1;
    this.nabij = 0;                        // hoe dichtbij de rijder is (0-1, gezet door spel.js)

    // pluimen: struct of arrays (0 .. max-1 = wolk, max .. N-1 = losse stofwolkjes)
    const n = this.max, N = this.max + this.maxV;
    this.x = new Float32Array(n); this.b = new Float32Array(n); this.h = new Float32Array(n);
    this.vb = new Float32Array(n); this.ab = new Float32Array(n); this.vh = new Float32Array(n);
    this.g0 = new Float32Array(N); this.g1 = new Float32Array(N); this.gr = new Float32Array(N);
    this.rot = new Float32Array(N); this.rv = new Float32Array(N);
    this.leef = new Float32Array(N); this.leven = new Float32Array(N);
    this.soort = new Float32Array(N); this.licht = new Float32Array(N); this.dek = new Float32Array(N);
    this.dmax = new Float32Array(N);
    this.wx = new Float32Array(N); this.wy = new Float32Array(N); this.wz = new Float32Array(N);
    this.gy = new Float32Array(N);
    this.volg = new Uint16Array(N); this.diep = new Float32Array(N);
    // losse stofwolkjes: eigen plek en snelheid in de wereld
    this.vvx = new Float32Array(N); this.vvy = new Float32Array(N); this.vvz = new Float32Array(N);
    this.vRem = new Float32Array(N);
    this.vVolgende = n; this.stuifTeller = 0;

    const geo = new PlaneGeometry(1, 1);
    this.aPos = new InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(DynamicDrawUsage);
    this.aInfo = new InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(DynamicDrawUsage);
    this.aGrond = new InstancedBufferAttribute(new Float32Array(N), 1).setUsage(DynamicDrawUsage);
    geo.setAttribute('iPos', this.aPos); geo.setAttribute('iInfo', this.aInfo); geo.setAttribute('iGrond', this.aGrond);
    this.uni = UniformsUtils.merge([UniformsLib.fog, {
      uAtlas: { value: null },
      uCamR: { value: new Vector3(1, 0, 0) }, uCamU: { value: new Vector3(0, 1, 0) },
      uHelling: { value: { x: 0, y: 0 } },
      uZonV: { value: new Vector3(0, 0, 1) },
      uZonKleur: { value: new Color(1.0, 0.94, 0.84) },
      uLucht: { value: new Color(0.64, 0.72, 0.86) },
      uOnder: { value: new Color(0.34, 0.40, 0.53) },
      uDicht: { value: 1.5 },
    }]);
    this.uni.uAtlas.value = maakAtlas();
    this.mat = new ShaderMaterial({
      uniforms: this.uni, vertexShader: VERTEX, fragmentShader: FRAGMENT,
      transparent: true, depthWrite: false, blending: NormalBlending, fog: true,
    });
    this.wolk = new InstancedMesh(geo, this.mat, N);
    this.wolk.frustumCulled = false; this.wolk.count = 0; this.wolk.renderOrder = 5;
    this.wolk.visible = false;
    scene.add(this.wolk);

    this._d = new Vector3();
  }

  // De voorkant van de lawine op dwarspositie x (in meters bergaf, s = -z).
  voorkant(x) {
    const d = x - this.cx;
    return this.S - 0.0011 * d * d + 2.6 * Math.sin(x / 19 + this.t * 0.9) + 1.4 * Math.sin(x / 7.3 - this.t * 1.7);
  }

  // Begin: de lawine breekt los op s (meters bergaf), rond dwarspositie x.
  begin(s, x) {
    this.actief = true; this.S = s; this.cx = x; this.nabij = 0; this.t = 0; this.groei = 0;
    this.wolk.visible = true;
    this.leef.fill(1); this.leven.fill(0); this.dek.fill(0);
    // meteen een eerste wolk, nog klein (groeit in het begin)
    for (let i = 0; i < this.max; i++) { this.nieuw(i, true); this.leef[i] = Math.random() * this.leven[i] * 0.6; }
    for (let i = this.max; i < this.max + this.maxV; i++) { this.leven[i] = 0; this.leef[i] = 1; }
  }

  stop() {
    this.actief = false;
    this.wolk.visible = false;
    this.wolk.count = 0;
  }

  nieuw(i, start) {
    const r = Math.random();
    const spreid = (Math.random() + Math.random() + Math.random() - 1.5) * 95;
    this.x[i] = this.cx + spreid;
    this.rot[i] = Math.random() * 6.283; this.rv[i] = (Math.random() - 0.5) * 0.5;
    this.soort[i] = Math.floor(Math.random() * 4);
    this.leef[i] = 0; this.dmax[i] = 0.93;
    if (r < 0.38) {
      // voorkant: een muur van bolle wolken over de hele hoogte, blijft dicht bij de rand
      // hoe hoger, hoe verder naar voren: de kop van de wolk hangt over (zoals een brekende golf)
      this.h[i] = Math.random() * Math.random() * 34; this.b[i] = -2 + Math.random() * 8 - this.h[i] * 0.24;
      this.vb[i] = -1 + Math.random() * 2; this.ab[i] = 0.5 + Math.random();
      this.vh[i] = 1 + Math.random() * 3.5;
      this.g0[i] = 9 + Math.random() * 9; this.g1[i] = 16 + Math.random() * 16;
      this.leven[i] = 2.6 + Math.random() * 1.8;
      this.licht[i] = 0.8 + Math.random() * 0.2;
    } else if (r < 0.6) {
      // voet: de dichte stroom over de sneeuw, in de schaduw van de wolk
      this.b[i] = -3 + Math.random() * 6; this.h[i] = Math.random() * 2.5;
      this.vb[i] = -2 + Math.random() * 2; this.ab[i] = 2 + Math.random() * 3;
      this.vh[i] = 2 + Math.random() * 4;
      this.g0[i] = 6 + Math.random() * 5; this.g1[i] = 11 + Math.random() * 8;
      this.leven[i] = 1.8 + Math.random() * 1.6;
      this.licht[i] = 0.5 + Math.random() * 0.25; this.dmax[i] = 0.98;
    } else if (r < 0.86) {
      // romp
      this.b[i] = 6 + Math.random() * 32; this.h[i] = 6 + Math.random() * 22;
      this.vb[i] = 1 + Math.random() * 3; this.ab[i] = 0.5 + Math.random() * 1.5;
      this.vh[i] = 1 + Math.random() * 2.5;
      this.g0[i] = 20 + Math.random() * 10; this.g1[i] = 32 + Math.random() * 16;
      this.leven[i] = 4 + Math.random() * 3;
      this.licht[i] = 0.8 + Math.random() * 0.2;
    } else {
      // kruin: hoog, groot en vol in de zon
      this.h[i] = 26 + Math.random() * 20; this.b[i] = 2 + Math.random() * 22 - (this.h[i] - 20) * 0.3;
      this.vb[i] = -0.5 + Math.random() * 2.5; this.ab[i] = 0.3 + Math.random() * 0.8;
      this.vh[i] = 0.5 + Math.random() * 2;
      this.g0[i] = 26 + Math.random() * 14; this.g1[i] = 40 + Math.random() * 22;
      this.leven[i] = 5 + Math.random() * 3.5;
      this.licht[i] = 0.95 + Math.random() * 0.05;
    }
    if (start) { this.b[i] += Math.random() * 6; }
  }

  // Een los stofwolkje op een plek in de wereld (zacht plaatje, waait mee en lost op).
  stof(x, y, z, vx, vy, vz, g0, g1, leven, dek, rem) {
    const i = this.vVolgende;
    this.vVolgende = i + 1 >= this.max + this.maxV ? this.max : i + 1;
    this.wx[i] = x; this.wy[i] = y; this.wz[i] = z;
    this.vvx[i] = vx; this.vvy[i] = vy; this.vvz[i] = vz; this.vRem[i] = rem;
    this.g0[i] = g0; this.g1[i] = g1; this.gr[i] = g0;
    this.leef[i] = 0; this.leven[i] = leven; this.dmax[i] = dek; this.dek[i] = 0;
    this.soort[i] = 4 + Math.floor(Math.random() * 4); this.rot[i] = 0;
    this.licht[i] = 0.85;
  }

  // Stuifsneeuw: hoe dichter de lawine, hoe meer sneeuwstof er langs je heen waait (vanaf achteren).
  // x, y, z = de rijder; vx, vz = zijn snelheid.
  stuif(dt, x, y, z, vx, vz) {
    if (!this.actief || this.nabij <= 0.05) return;
    this.stuifTeller += dt * 40 * this.nabij * this.nabij * (this.maxV / 90);
    while (this.stuifTeller >= 1) {
      this.stuifTeller -= 1;
      // vooral links en rechts van je, niet recht voor de camera
      const kant = Math.random() < 0.5 ? -1 : 1, extra = 7 + Math.random() * 8;
      const px = x + kant * (2.2 + Math.random() * 6), pz = z + 1 + Math.random() * 9;
      const py = Math.max(y, grond(px, pz)) + 0.15 + Math.random() * Math.random() * 2;
      const g = 0.7 + Math.random() * 0.9;
      this.stof(px, py, pz, vx + kant * Math.random() * 1.5, 0.2 + Math.random() * 0.8, vz - extra,
        g, g * (2.2 + Math.random()), 0.8 + Math.random() * 0.7, 0.2 + Math.random() * 0.18, 0.35);
    }
  }

  // v = snelheid van de voorkant (m/s), rx = dwarspositie van de rijder
  stap(dt, v, rx) {
    if (!this.actief) return;
    this.t += dt;
    this.S += v * dt;
    this.v = v;
    this.cx += (rx - this.cx) * Math.min(1, dt * 0.45);
    this.groei = Math.min(1, this.groei + dt / 1.6);
    const n = this.max;
    for (let i = 0; i < n; i++) {
      let l = this.leef[i] + dt;
      if (l >= this.leven[i]) { this.nieuw(i, false); l = 0; }
      this.leef[i] = l;
      this.vb[i] += this.ab[i] * dt;
      this.b[i] += this.vb[i] * dt;
      this.h[i] += this.vh[i] * dt;
      this.vh[i] *= Math.exp(-dt * 0.55);
      this.rot[i] += this.rv[i] * dt;
      const k = l / this.leven[i];
      this.gr[i] = (this.g0[i] + (this.g1[i] - this.g0[i]) * (1 - Math.exp(-l * 0.9))) * (0.35 + 0.65 * this.groei);
      this.dek[i] = glad(0, 0.12, k) * (1 - glad(0.62, 1, k)) * this.dmax[i];
    }
    // losse stofwolkjes
    for (let i = n; i < n + this.maxV; i++) {
      if (this.leef[i] >= this.leven[i]) { this.dek[i] = 0; continue; }
      const l = this.leef[i] += dt, k = l / this.leven[i];
      const r = Math.exp(-dt * this.vRem[i]);
      this.vvx[i] *= r; this.vvz[i] *= r; this.vvy[i] = this.vvy[i] * r - 0.8 * dt;
      this.wx[i] += this.vvx[i] * dt; this.wy[i] += this.vvy[i] * dt; this.wz[i] += this.vvz[i] * dt;
      this.gr[i] = this.g0[i] + (this.g1[i] - this.g0[i]) * (1 - Math.exp(-l * 2.2));
      this.dek[i] = k >= 1 ? 0 : glad(0, 0.15, k) * (1 - glad(0.45, 1, k)) * this.dmax[i];
    }
  }

  // Afstand van de voorkant tot een punt (positief = de lawine is nog achter je).
  afstand(x, s) { return s - this.voorkant(x); }

  // GPU-buffers vullen, van ver naar dichtbij gesorteerd.
  bijwerken(camera) {
    if (!this.actief) return;
    const cp = camera.position;
    camera.getWorldDirection(this._d);
    const e = camera.matrixWorld.elements;
    this.uni.uCamR.value.set(e[0], e[1], e[2]).normalize();
    this.uni.uCamU.value.set(e[4], e[5], e[6]).normalize();
    this.uni.uZonV.value.copy(ZON).transformDirection(camera.matrixWorldInverse);
    // grondhelling rond de lawine (één keer per beeld, goed genoeg voor de zachte rand)
    const sx = this.cx, ss = this.S - 15, ez = -ss, e1 = 3;
    this.uni.uHelling.value.x = (grond(sx + e1, ez) - grond(sx - e1, ez)) / (2 * e1);
    this.uni.uHelling.value.y = (grond(sx, ez + e1) - grond(sx, ez - e1)) / (2 * e1);
    const n = this.max, N = n + this.maxV;
    const dx = this._d.x, dy = this._d.y, dz = this._d.z;
    let m = 0;
    for (let i = 0; i < N; i++) {
      if (this.dek[i] < 0.01) continue;
      let x, z, g;
      if (i < n) {
        const s = this.voorkant(this.x[i]) - this.b[i];
        z = -s; x = this.x[i];
        g = grond(x, z);
        this.wx[i] = x; this.wz[i] = z; this.wy[i] = g + this.h[i] + this.gr[i] * 0.22;
      } else {
        x = this.wx[i]; z = this.wz[i];
        g = grond(x, z);
        if (this.wy[i] < g + 0.1) this.wy[i] = g + 0.1;
      }
      this.gy[i] = g;
      this.diep[i] = (x - cp.x) * dx + (this.wy[i] - cp.y) * dy + (z - cp.z) * dz;
      if (this.diep[i] < -this.gr[i]) continue;   // helemaal achter de camera
      this.volg[m++] = i;
    }
    const volg = this.volg.subarray(0, m), diep = this.diep;
    volg.sort((a, b) => diep[b] - diep[a]);
    const P = this.aPos.array, I = this.aInfo.array, G = this.aGrond.array;
    for (let k = 0; k < m; k++) {
      const i = volg[k], p = k * 4;
      P[p] = this.wx[i]; P[p + 1] = this.wy[i]; P[p + 2] = this.wz[i]; P[p + 3] = this.gr[i];
      I[p] = this.rot[i]; I[p + 1] = this.dek[i]; I[p + 2] = this.soort[i];
      I[p + 3] = i < n ? klem(this.licht[i] * (0.6 + this.h[i] / 60) * (1 - Math.min(Math.max(this.b[i], 0), 45) / 150), 0, 1) : this.licht[i];
      G[k] = this.gy[i];
    }
    this.wolk.count = m;
    this.aPos.needsUpdate = true; this.aInfo.needsUpdate = true; this.aGrond.needsUpdate = true;
  }
}
