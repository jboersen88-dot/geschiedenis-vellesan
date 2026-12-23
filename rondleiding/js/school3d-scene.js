// Missie Vellesan · de bel boven de school: het 3D-beeld van de opening en het slot.
// Tekent alleen. De laag, de tekstregels, het geluid en het opruimen staan in school3d.js.
// Three.js komt uit de gedeelde motor van de EduRacer (racer3d/motor.js). Geen nabewerking: gloed is getekend met vlekken.
// Het gebouw is een eigen, versimpelde tekening op de omtrek van de plattegronden. Alles is een functie van de tijd t,
// zodat elk moment los te tekenen is (handig bij testen en bij pauze).
import * as T from '../../racer3d/motor.js?v=20261218a';

export const DUUR = { opening: 12, finale: 10 };

const BW = 14, BH = 6.82, HGT = 1.1, TUSSEN = 4.4;           // plattegrond in meters, hoogte van een etage, ruimte tussen de etages als de school open is
const px = (x) => (x / 100 - 0.5) * BW, pz = (y) => (y / 100 - 0.5) * BH;
const klem = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, f) => a + (b - a) * f;
const stuk = (t, a, b) => klem((t - a) / (b - a));           // 0 voor a, 1 na b
const zacht = (f) => f * f * (3 - 2 * f), uitK = (f) => 1 - Math.pow(1 - f, 3), inK = (f) => f * f * f;
const inUit = (f) => (f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2);
const veer = (f) => { const c = 1.9; return 1 + (c + 1) * Math.pow(f - 1, 3) + c * Math.pow(f - 1, 2); };   // schiet iets door
const kans = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

const MIST_GLSL = `uniform vec3 uMist; uniform vec2 uMistAf;
  vec3 mist(vec3 k, float d){ return mix(k, uMist, smoothstep(uMistAf.x, uMistAf.y, d) * 0.92); }`;

/* De camera. Elk shot is een rij sleutelbeelden: doel (x,y,z), hoek om het doel (az), hoogte (el),
   en hoeveel meter er links-rechts (b) en boven-onder (h) minstens in beeld moet. De afstand volgt daaruit,
   zodat hetzelfde shot klopt op een staande telefoon en op een liggende iPad. p = andere waarden voor staand. */
const SHOTS = {
  opening: [
    { tot: 3.15, drijf: true, k: [
      { t: 0, d: [0.4, 3.3, 0], az: -0.36, el: 0.03, b: 9.0, h: 4.3, p: { d: [0.1, 3.3, 0], b: 3.9, h: 5.2, az: -0.22 } },
      { t: 3.15, d: [0.2, 3.7, 0], az: -0.3, el: 0.035, b: 7.6, h: 3.8, p: { d: [0.0, 3.6, 0], b: 3.3, h: 4.6, az: -0.16 } }] },
    { tot: 6.4, k: [
      { t: 3.15, d: [1.2, 4.4, -0.3], az: -0.3, el: 0.0, b: 4.3, h: 2.5, p: { d: [1.3, 4.4, -0.3], b: 2.6, h: 3.0, az: -0.18 } },
      { t: 4.7, d: [0.5, 4.45, -0.3], az: -0.27, el: 0.0, b: 4.0, h: 2.4, p: { d: [0.7, 4.45, -0.3], b: 2.4, h: 2.9, az: -0.15 } },
      { t: 5.6, d: [-1.9, 4.45, -0.3], az: -0.23, el: 0.0, b: 4.3, h: 2.5, p: { d: [-2.2, 4.45, -0.3], b: 2.7, h: 3.0, az: -0.11 } },
      { t: 6.4, d: [-3.6, 4.2, -0.3], az: -0.2, el: 0.0, b: 4.8, h: 2.8, p: { d: [-4.1, 4.2, -0.3], b: 3.0, h: 3.2, az: -0.08 } }] },
    { tot: 99, k: [
      { t: 6.4, d: [0, 2.4, 0], az: -0.62, el: 0.2, b: 9.4, h: 4.4, p: { d: [-0.6, 2.6, 0], b: 5.4, h: 5.4, az: -0.72 } },
      { t: 8.4, d: [0, 2.2, 0], az: -0.5, el: 0.27, b: 9.2, h: 4.6, p: { d: [-0.4, 2.4, 0], b: 5.6, h: 5.6, az: -0.6 } },
      { t: 10.4, d: [0, 6.3, 0.3], az: -0.3, el: 0.56, b: 8.8, h: 8.7, p: { d: [0, 6.0, 0.3], b: 7.9, h: 9, az: -0.22 } },
      { t: 12, d: [-1.4, 1.5, 2.2], az: -0.12, el: 0.5, b: 5.2, h: 3.6, p: { d: [-1.8, 1.8, 2.2], b: 3.3, h: 5.2, az: -0.08 } }] }
  ],
  finale: [
    { tot: 99, k: [
      { t: 0, d: [-1.6, 2.5, 0.4], az: -0.46, el: 0.07, b: 6.2, h: 3.3, p: { d: [-1.9, 2.9, 0.4], b: 3.5, h: 4.6, az: -0.36 } },
      { t: 1.9, d: [-1.8, 2.8, 0.4], az: -0.4, el: 0.07, b: 5.6, h: 3.1, p: { d: [-2.0, 3.2, 0.4], b: 3.2, h: 4.4, az: -0.32 } },
      { t: 2.9, d: [-1.2, 5.2, 0.2], az: -0.3, el: 0.02, b: 7.0, h: 5.4, p: { d: [-1.4, 6.0, 0.2], b: 3.9, h: 6.0, az: -0.26 } },
      { t: 5.0, d: [0, 2.7, 1.2], az: -0.16, el: 0.045, b: 7.6, h: 4.2, p: { d: [0, 3.6, 1.2], b: 3.7, h: 5.6, az: -0.14 } },
      { t: 10, d: [0, 2.7, 1.2], az: 0.1, el: 0.05, b: 8.4, h: 4.4, p: { d: [0, 3.6, 1.2], b: 4.0, h: 5.9, az: 0.08 } }] }
  ]
};
const SLEUTELS = ['x', 'y', 'z', 'az', 'el', 'b', 'h'];
function rij(k, staand) { const p = (staand && k.p) || {}, d = p.d || k.d; return [d[0], d[1], d[2], p.az ?? k.az, p.el ?? k.el, p.b ?? k.b, p.h ?? k.h]; }
function camStand(film, t, staand, uit) {
  const lijst = SHOTS[film]; let s = lijst[0]; for (const q of lijst) { s = q; if (t < q.tot) break; }
  const K = s.k, n = K.length; let i = 0; while (i < n - 2 && t > K[i + 1].t) i++;
  const a = K[i], b = K[i + 1], dt = b.t - a.t, f = klem((t - a.t) / dt), va = rij(a, staand), vb = rij(b, staand);
  const v0 = i > 0 ? rij(K[i - 1], staand) : null, v3 = i < n - 2 ? rij(K[i + 2], staand) : null;
  const f2 = f * f, f3 = f2 * f, h00 = 2 * f3 - 3 * f2 + 1, h10 = f3 - 2 * f2 + f, h01 = -2 * f3 + 3 * f2, h11 = f3 - f2;
  for (let j = 0; j < 7; j++) {
    const rc = (vb[j] - va[j]) / dt;                           // helling van dit stuk
    let ma = v0 ? (vb[j] - v0[j]) / (b.t - K[i - 1].t) : (s.drijf ? rc : 0), mb = v3 ? (v3[j] - va[j]) / (K[i + 2].t - a.t) : (s.drijf ? rc : 0);
    if (rc === 0) ma = mb = 0; else { ma = klem(ma / rc, 0, 3) * rc; mb = klem(mb / rc, 0, 3) * rc; }   // geen doorschieten
    uit[SLEUTELS[j]] = h00 * va[j] + h10 * dt * ma + h01 * vb[j] + h11 * dt * mb;
  }
  return uit;
}

export function maakFilm(cv, welke, D, opts = {}) {
  const afval = [], G = (g) => { afval.push(g); return g; }, M = G;
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
  r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.SRGBColorSpace; r.setClearColor(0x050a1c, 1);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.4, 420);
  const fog = new T.Fog(0x13204a, 26, 150); scene.fog = fog;
  const doek = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return G(t); };
  const vlek = (stops) => doek(128, 128, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); stops.forEach((s) => q.addColorStop(s[0], s[1])); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const zachtTex = vlek([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.55)'], [0.6, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
  const sterTex = doek(128, 128, (g, w) => {
    const q = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.5)'); q.addColorStop(0.5, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w);
    g.globalCompositeOperation = 'lighter'; for (const hk of [0, Math.PI / 2]) { g.save(); g.translate(w / 2, w / 2); g.rotate(hk); const l = g.createLinearGradient(-w / 2, 0, w / 2, 0); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, 'rgba(255,255,255,.95)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.beginPath(); g.ellipse(0, 0, w / 2, 3.2, 0, 0, 7); g.fill(); g.restore(); }
  });
  const U = { uDag: { value: 0 }, uTijd: { value: 0 }, uOpen: { value: 0 }, uLit: { value: 1 }, uGolf: { value: 0 }, uMist: { value: new T.Vector3(0.075, 0.125, 0.29) }, uMistAf: { value: new T.Vector2(26, 150) },
    uLicht: { value: new T.Vector3(-0.5, 0.5, 0.7).normalize() }, uMaan: { value: new T.Vector3() }, uZon: { value: new T.Vector3() }, uKluis: { value: new T.Vector3() }, uEtY: { value: new T.Vector3() }, uGoud: { value: 0 }, uPad: { value: new T.Vector2() } };
  const et = D.etages, stops = D.stops.filter((s) => !s.uit);

  /* ---------- lucht: nacht met sterren en een grote maan, wordt ochtend ---------- */
  const lucht = new T.Mesh(G(new T.SphereGeometry(300, 32, 20)), M(new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: U,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; varying vec3 vD; uniform float uDag, uTijd; uniform vec3 uMaan, uZon;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float ruis(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec3 d = normalize(vD); float y = clamp(d.y, 0.0, 1.0);
        vec3 nacht = mix(vec3(0.085, 0.15, 0.36), vec3(0.012, 0.022, 0.085), pow(y, 0.5));
        nacht += vec3(0.03, 0.10, 0.14) * exp(-y * 8.0);
        vec3 och = mix(vec3(1.0, 0.56, 0.44), vec3(0.20, 0.36, 0.72), smoothstep(0.0, 0.55, y));
        och = mix(och, vec3(1.0, 0.80, 0.50), exp(-y * 9.0));
        vec3 c = mix(nacht, och, uDag);
        /* sterren: ronde stipjes die zacht knipperen */
        vec3 q = d * 70.0, cel = floor(q); float ster = step(0.90, h3(cel)), r = length(fract(q) - 0.5);
        float fl = 0.65 + 0.35 * sin(uTijd * 2.2 + h3(cel + 1.0) * 40.0);
        c += vec3(0.82, 0.90, 1.0) * ster * smoothstep(0.05 + 0.11 * h3(cel + 2.0), 0.0, r) * fl * smoothstep(0.03, 0.28, d.y) * (1.0 - uDag) * 1.7;
        /* de maan */
        float am = acos(clamp(dot(d, uMaan), -1.0, 1.0)), schijf = smoothstep(0.086, 0.082, am);
        vec2 mp = (d - uMaan).xy * 30.0; float vl = ruis(mp * 1.3 + 4.0) * 0.6 + ruis(mp * 3.1) * 0.4;
        vec3 maanK = mix(vec3(0.86, 0.90, 0.96), vec3(1.0, 0.98, 0.90), smoothstep(0.35, 0.7, vl));
        c = mix(c, maanK, schijf * (1.0 - uDag * 0.92));
        c += vec3(0.42, 0.56, 0.95) * (exp(-am * 7.0) * 0.5 + exp(-am * 2.2) * 0.12) * (1.0 - schijf) * (1.0 - uDag);
        /* wolkenslierten laag boven de horizon */
        float hoek = atan(d.x, d.z), w = ruis(vec2(hoek * 2.6 + uTijd * 0.012, d.y * 15.0)) * 0.65 + ruis(vec2(hoek * 7.0 - uTijd * 0.02, d.y * 34.0)) * 0.35;
        float band = smoothstep(0.52, 0.82, w) * smoothstep(0.02, 0.10, d.y) * smoothstep(0.42, 0.16, d.y);
        c = mix(c, mix(vec3(0.13, 0.20, 0.42), vec3(1.0, 0.70, 0.62), uDag), band * 0.55 * (1.0 - schijf * (1.0 - uDag)));
        /* de zon komt op */
        float az = acos(clamp(dot(d, uZon), -1.0, 1.0));
        c += vec3(1.0, 0.62, 0.28) * (exp(-az * 3.2) * 0.75 + exp(-az * 16.0) * 0.9) * uDag;
        c = mix(c, vec3(1.0, 0.97, 0.85), smoothstep(0.052, 0.046, az) * uDag);
        gl_FragColor = vec4(c, 1.0); }` })));
  lucht.renderOrder = -10; lucht.frustumCulled = false; scene.add(lucht);

  /* ---------- einder: daken en bomen in de verte ---------- */
  const randTex = doek(1024, 128, (g, w, h) => {
    g.fillStyle = '#fff'; let x = 0, i = 0;
    while (x < w) {
      const soort = kans(i, 1), br = 26 + kans(i, 2) * 44, ho = 22 + kans(i, 3) * 34;
      if (soort < 0.42) { g.beginPath(); g.ellipse(x + br / 2, h - ho * 0.75, br * 0.55, ho * 0.8, 0, 0, 7); g.fill(); g.fillRect(x + br / 2 - 2, h - ho, 4, ho); }
      else if (soort < 0.9) { g.fillRect(x, h - ho, br, ho); g.beginPath(); g.moveTo(x - 3, h - ho); g.lineTo(x + br / 2, h - ho - br * 0.36); g.lineTo(x + br + 3, h - ho); g.fill(); if (kans(i, 4) > 0.5) g.fillRect(x + br * 0.7, h - ho - br * 0.34, 5, 14); }
      else { g.fillRect(x + br / 2 - 7, h - 74, 14, 74); g.beginPath(); g.moveTo(x + br / 2 - 9, h - 74); g.lineTo(x + br / 2, h - 118); g.lineTo(x + br / 2 + 9, h - 74); g.fill(); }
      x += br * 0.86; i++;
    }
    g.fillRect(0, h - 10, w, 10);
  });
  randTex.wrapS = T.RepeatWrapping; randTex.repeat.set(5, 1);
  const randMat = M(new T.MeshBasicMaterial({ map: randTex, transparent: true, alphaTest: 0.4, side: T.BackSide, fog: false, depthWrite: false }));
  const rand = new T.Mesh(G(new T.CylinderGeometry(150, 150, 13, 64, 1, true)), randMat); rand.position.y = 6.2; rand.renderOrder = -9; scene.add(rand);

  /* ---------- grond: plein met lichtkring van de ramen en een zachte schaduw onder de school ---------- */
  const grondMat = M(new T.ShaderMaterial({ uniforms: U, fog: false,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 vW; uniform float uDag, uLit, uOpen, uGolf, uGoud; uniform vec3 uKluis; uniform vec2 uPad; ${MIST_GLSL}
      float doos(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
      void main(){ vec2 p = vW.xz; float sd = doos(p - vec2(0.0, -0.15), vec2(6.3, 2.75)), plein = smoothstep(11.0, 2.0, sd);
        vec3 nacht = mix(vec3(0.030, 0.065, 0.105), vec3(0.075, 0.115, 0.20), plein);
        vec3 dag = mix(vec3(0.34, 0.44, 0.30), vec3(0.80, 0.64, 0.55), plein);
        vec3 k = mix(nacht, dag, uDag);
        vec2 tg = abs(fract(p * 0.55) - 0.5); k *= 1.0 - smoothstep(0.47, 0.5, max(tg.x, tg.y)) * 0.10 * plein;          /* tegels */
        float pad = smoothstep(0.75, 0.45, abs(p.x - uPad.x)) * step(uPad.y, p.y) * smoothstep(uPad.y + 9.0, uPad.y + 5.0, p.y);
        k = mix(k, k * 1.35 + 0.02, pad);
        float licht = exp(-max(sd, 0.0) * 0.42) * uLit * (1.0 - uOpen);
        k += vec3(1.0, 0.55, 0.20) * licht * mix(0.30, 0.10, uDag);
        k += vec3(1.0, 0.72, 0.25) * exp(-length(p - uKluis.xz) * 0.30) * uGoud * 0.35;
        k += vec3(0.16, 0.50, 0.70) * exp(-max(sd, 0.0) * 0.5) * uOpen * 0.30;                                           /* gloed onder de open school */
        k *= 1.0 - smoothstep(1.3, -0.4, sd) * mix(0.55, 0.38, uDag) * (1.0 - uOpen * 0.5);                               /* schaduw */
        gl_FragColor = vec4(mist(k, distance(vW, cameraPosition) * 0.82), 1.0); }` }));
  const grond = new T.Mesh(G(new T.CircleGeometry(170, 40)), grondMat); grond.rotation.x = -Math.PI / 2; scene.add(grond);

  const hemi = new T.HemisphereLight(0x8fb4ff, 0x0b1220, 1), zon = new T.DirectionalLight(0xffffff, 1); scene.add(hemi, zon);

  /* ---------- de school: muren op de buitenlijn van elke etage ---------- */
  const muurMat = () => M(new T.ShaderMaterial({ side: T.DoubleSide, fog: false, uniforms: U,
    vertexShader: 'varying vec2 vU; varying vec3 vN, vW; void main(){ vU = uv; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec2 vU; varying vec3 vN, vW; uniform float uDag, uOpen, uTijd; uniform vec3 uLicht; ${MIST_GLSL}
      void main(){ float nl = dot(normalize(vN), uLicht) * 0.5 + 0.5;
        vec3 nacht = mix(vec3(0.060, 0.085, 0.19), vec3(0.20, 0.27, 0.50), nl);
        vec3 dag = mix(vec3(0.44, 0.21, 0.22), vec3(0.95, 0.57, 0.43), nl);
        vec3 k = mix(nacht, dag, uDag);
        k *= 1.0 - smoothstep(0.40, 0.5, abs(fract(vU.y * 10.0) - 0.5)) * 0.08;                      /* lagen steen */
        k *= mix(0.62, 1.0, smoothstep(0.10, 0.13, vU.y));                                           /* plint */
        float lijst = smoothstep(0.885, 0.90, vU.y);
        k = mix(k, mix(vec3(0.30, 0.38, 0.62), vec3(1.0, 0.92, 0.82), uDag) * (0.75 + 0.25 * nl), lijst);
        k *= mix(0.78, 1.0, smoothstep(0.0, 0.45, vU.y));
        vec3 glas = vec3(0.22, 0.66, 0.95) * (0.10 + 0.55 * pow(vU.y, 3.0)) + vec3(0.65, 0.92, 1.0) * smoothstep(0.93, 0.975, vU.y);
        float a = mix(1.0, 0.10 + 0.30 * vU.y + smoothstep(0.93, 0.975, vU.y) * 0.75, uOpen);
        gl_FragColor = vec4(mix(mist(k, distance(vW, cameraPosition)), glas, uOpen), a); }` }));
  const ramen = { pos: [], richt: [], soort: [] };
  function muurGeo(poly, fi) {
    const pos = [], uv = [], nor = [], idx = []; let opp = 0, l = 0;
    const P = poly.map((p) => [px(p[0]), pz(p[1])]);
    for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; opp += a[0] * b[1] - b[0] * a[1]; }
    const kant = opp > 0 ? 1 : -1;
    for (let k = 0; k < P.length; k++) {
      const a = P[k], b = P[(k + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz); if (len < 0.01) continue;
      const nx = dz / len * kant, nz = -dx / len * kant, n = pos.length / 3;
      pos.push(a[0], 0, a[1], b[0], 0, b[1], b[0], HGT, b[1], a[0], HGT, a[1]); uv.push(l, 0, l + len, 0, l + len, 1, l, 1); for (let q = 0; q < 4; q++) nor.push(nx, 0, nz); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); l += len;
      const aantal = Math.floor((len - 0.16) / 0.62);                                              // ramen op dit stuk muur
      for (let j = 0; j < aantal; j++) { const f = (j + 0.5) / aantal, i = ramen.pos.length / 3; ramen.pos.push(a[0] + dx * f, HGT * 0.53, a[1] + dz * f); ramen.richt.push(nx, nz, fi, kans(i, 7)); ramen.soort.push(0, kans(i, 9)); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return G(g);
  }
  const vorm = (pts) => { const s = new T.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1]))); s.closePath(); return s; };
  const plat = (vormen, dikte) => { const g = new T.ExtrudeGeometry(vormen, { depth: dikte, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return G(g); };
  const binnen = (poly, x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };

  const base = opts.basis || new URL('../', import.meta.url).href;
  const etages = et.map((e, fi) => {
    const g = new T.Group(), W = (e.muur || []).map((poly) => poly.map((p) => [px(p[0]), pz(p[1])])), vormen = W.map(vorm);
    const mMat = muurMat(); (e.muur || []).forEach((poly) => { const m = new T.Mesh(muurGeo(poly, fi), mMat); m.renderOrder = 3; g.add(m); });
    const dakMat = M(new T.MeshLambertMaterial({ color: fi === et.length - 1 ? 0x3d4661 : 0x353d58 }));
    const dak = new T.Mesh(plat(vormen, 0.08), dakMat); dak.position.y = HGT - 0.2; g.add(dak);
    // binnenkant: plaat, de plattegrond en de gekleurde lokalen. Pas zichtbaar als de school opengaat.
    const in3 = new T.Group(); in3.visible = false; g.add(in3);
    const plaat = new T.Mesh(plat(vormen, 0.07), M(new T.MeshBasicMaterial({ color: 0x16233f }))); plaat.position.y = -0.075; in3.add(plaat);
    const vloerMat = M(new T.MeshBasicMaterial({ color: 0x24365c, transparent: true, alphaTest: 0.05 }));
    const vloer = new T.Mesh(G(new T.PlaneGeometry(BW, BH)), vloerMat); vloer.rotation.x = -Math.PI / 2; vloer.position.y = 0.012; vloer.visible = false; in3.add(vloer);
    if (e.plan) { const img = new Image(); img.onload = () => { if (weg) return; const tex = G(new T.CanvasTexture(img)); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); tex.needsUpdate = true; vloerMat.map = tex; vloerMat.color.set(0xffffff); vloerMat.needsUpdate = true; vloer.visible = true; try { r.initTexture(tex); } catch (err) { /* komt vanzelf bij het eerste beeld */ } }; img.src = base + e.plan; }
    const zoneMats = [];
    (e.zones || []).forEach((z) => { const vs = z.vlakken.map((v) => { const pts = []; for (let i = 0; i < v.length; i += 2) pts.push([(v[i] / 1400 - 0.5) * BW, (v[i + 1] / 682 - 0.5) * BH]); return vorm(pts); });
      const m = M(new T.MeshBasicMaterial({ color: new T.Color(z.kleur), transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false })); const mesh = new T.Mesh(plat(vs, 0.01), m); mesh.position.y = 0.03; mesh.renderOrder = 2; in3.add(mesh); zoneMats.push(m); });
    const gloedMat = M(new T.MeshBasicMaterial({ map: zachtTex, color: 0xffc98a, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
    const gloed = new T.Mesh(G(new T.PlaneGeometry(BW * 1.25, BH * 1.5)), gloedMat); gloed.rotation.x = -Math.PI / 2; gloed.position.y = 0.05; gloed.renderOrder = 2; in3.add(gloed);
    scene.add(g); return { g, W, mMat, dakMat, dak, in3, vloerMat, zoneMats, gloedMat };
  });
  const TOP = et.length - 1, DAKY = TOP * HGT + HGT - 0.12;

  /* de ingang: een deur in de muur die het dichtst bij de eerste plek ligt */
  const punt = (s) => { const t = et[s.etage].p3; return { fi: s.etage, x: px(t[0] * s.x + t[1] * s.y + t[2]), z: pz(t[3] * s.x + t[4] * s.y + t[5]) }; };
  const P = stops.map(punt), ingang = P[0] || { fi: 0, x: -2, z: 2 }, deur = { x: ingang.x, z: ingang.z + 1, nx: 0, nz: 1 };
  { let best = 1e9; (etages[0].W[0] || []).forEach((a, k, lijst) => { const b = lijst[(k + 1) % lijst.length], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz; if (l2 < 0.6) return; const f = klem(((ingang.x - a[0]) * dx + (ingang.z - a[1]) * dz) / l2, 0.15, 0.85), qx = a[0] + dx * f, qz = a[1] + dz * f, d = Math.hypot(qx - ingang.x, qz - ingang.z) - (qz > ingang.z ? 0.6 : 0); if (d < best) { best = d; const l = Math.sqrt(l2); let nx = dz / l, nz = -dx / l; if (nz < 0) { nx = -nx; nz = -nz; } deur.x = qx; deur.z = qz; deur.nx = nx; deur.nz = nz; } }); }
  // ramen vlak bij de deur maken plaats
  for (let i = ramen.pos.length / 3 - 1; i >= 0; i--) if (ramen.richt[i * 4 + 2] === 0 && Math.hypot(ramen.pos[i * 3] - deur.x, ramen.pos[i * 3 + 2] - deur.z) < 0.42) { ramen.pos.splice(i * 3, 3); ramen.richt.splice(i * 4, 4); ramen.soort.splice(i * 2, 2); }
  ramen.pos.push(deur.x, 0.37, deur.z); ramen.richt.push(deur.nx, deur.nz, 0, 0.5); ramen.soort.push(1, 0.2);
  U.uPad.value.set(deur.x, deur.z);

  /* alle ramen in één keer (instancing). Elk raam heeft een eigen beurt (rang): zo gaan ze één voor één uit en aan. */
  const KLUIS = { x: -2.2, z: 0.35 }, BEL = { x: 0, z: -0.34, y: DAKY + 2.02 };     // waar de bel uit het dak schiet, en waar hij hangt
  U.uKluis.value.set(KLUIS.x, 0, KLUIS.z);
  const raamGeo = G(new T.BufferGeometry()); { const b = new T.PlaneGeometry(2, 2); raamGeo.setAttribute('position', b.attributes.position); raamGeo.setIndex(b.index); }
  const NR = ramen.pos.length / 3, ia = (arr, n) => { const a = new T.BufferAttribute(new Float32Array(arr), n); a.isInstancedBufferAttribute = true; a.meshPerAttribute = 1; return a; };
  raamGeo.setAttribute('iPos', ia(ramen.pos, 3)); raamGeo.setAttribute('iRicht', ia(ramen.richt, 4)); raamGeo.setAttribute('iSoort', ia(ramen.soort, 2)); raamGeo.instanceCount = NR; raamGeo.isInstancedBufferGeometry = true;
  const raamMat = M(new T.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, side: T.DoubleSide, fog: false, uniforms: U,
    vertexShader: `attribute vec3 iPos; attribute vec4 iRicht; attribute vec2 iSoort; uniform vec3 uEtY, uKluis; uniform float uLit, uGolf;
      varying vec2 vQ; varying float vAan, vTint, vDeur, vAf, vGoud;
      void main(){ vec3 n = vec3(iRicht.x, 0.0, iRicht.y), tg = vec3(-iRicht.y, 0.0, iRicht.x); float e = iRicht.z;
        float y0 = e < 0.5 ? uEtY.x : (e < 1.5 ? uEtY.y : uEtY.z);
        vec2 half2 = mix(vec2(0.17, 0.26), vec2(0.23, 0.37), iSoort.x);
        vec3 c = iPos + vec3(0.0, y0, 0.0), w = c + tg * position.x * half2.x * 2.7 + vec3(0.0, position.y * half2.y * 2.7, 0.0) + n * 0.035;
        vQ = position.xy * 2.7; vTint = iSoort.y; vDeur = iSoort.x;
        float afst = distance(iPos.xz, uKluis.xz) + (2.0 - e) * 1.1;
        vGoud = step(afst, uGolf); vAan = max(step(iRicht.w, uLit), vGoud);
        vAf = distance(w, cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        if (dot(n, cameraPosition - c) < 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: `precision highp float; varying vec2 vQ; varying float vAan, vTint, vDeur, vAf, vGoud; uniform float uDag, uOpen, uTijd; ${MIST_GLSL}
      void main(){ vec2 q = vQ, aq = abs(q); float ruit = smoothstep(1.0, 0.93, aq.x) * smoothstep(1.0, 0.95, aq.y);
        float kozijn = max(smoothstep(0.80, 0.86, aq.x), smoothstep(0.86, 0.90, aq.y));
        float roede = max(smoothstep(0.09, 0.05, aq.x), smoothstep(0.07, 0.04, abs(q.y - 0.28)) * (1.0 - vDeur));
        vec3 warm = mix(vec3(1.0, 0.70, 0.28), vec3(1.0, 0.87, 0.55), vTint); warm = mix(warm, vec3(1.0, 0.80, 0.30), vGoud * 0.6);
        vec3 aan = warm * (0.80 + 0.30 * (1.0 - aq.y)) * (0.96 + 0.04 * sin(uTijd * 3.0 + vTint * 40.0));
        vec3 uit = mix(vec3(0.035, 0.06, 0.13), vec3(0.34, 0.45, 0.66), uDag) + mix(vec3(0.05, 0.09, 0.17), vec3(0.25, 0.22, 0.20), uDag) * (q.y * 0.5 + 0.5);
        vec3 glas = mix(uit, aan, vAan);
        vec3 lat = mix(vec3(0.17, 0.22, 0.40), vec3(0.98, 0.94, 0.86), uDag);
        glas = mix(glas, mix(lat, lat * 0.55 + warm * 0.25, vAan * (1.0 - uDag)), max(kozijn, roede));
        vec2 buiten = max(aq - 1.0, 0.0); float halo = exp(-length(buiten) * 2.4) * (1.0 - ruit) * vAan * mix(0.34, 0.10, uDag);
        float zicht = 1.0 - smoothstep(0.0, 0.5, uOpen);
        vec3 k = mist(glas, vAf) * ruit + warm * halo * (1.0 - smoothstep(60.0, 140.0, vAf));
        gl_FragColor = vec4(k * zicht, ruit * zicht); }` }));
  const raamMesh = new T.Mesh(raamGeo, raamMat); raamMesh.frustumCulled = false; raamMesh.renderOrder = 4; scene.add(raamMesh);

  /* ---------- de klokkenstoel op het dak, met de bel ---------- */
  const hout = M(new T.MeshLambertMaterial({ color: 0x4a3a4e })), dakrood = M(new T.MeshLambertMaterial({ color: 0x8a3f4a }));
  const doosje = (w, h, d, x, y, z, rz = 0) => { const g = new T.BoxGeometry(w, h, d); g.rotateZ(rz); g.translate(x, y, z); return g; };
  const stoelGeo = G(T.mergeGeometries([doosje(0.15, 2.2, 0.15, -1.18, 1.1, 0), doosje(0.15, 2.2, 0.15, 1.18, 1.1, 0), doosje(2.7, 0.16, 0.2, 0, 2.1, 0), doosje(0.5, 0.1, 0.5, -1.18, 0.05, 0), doosje(0.5, 0.1, 0.5, 1.18, 0.05, 0)]));
  const kapGeo = G(T.mergeGeometries([doosje(1.75, 0.1, 0.62, -0.74, 2.52, 0, 0.42), doosje(1.75, 0.1, 0.62, 0.74, 2.52, 0, -0.42)]));
  const deksel = new T.Group(); deksel.position.set(0, 0, 0); etages[TOP].g.add(deksel);
  const stoel = new T.Group(); stoel.position.set(BEL.x, HGT - 0.12, BEL.z); stoel.add(new T.Mesh(stoelGeo, hout), new T.Mesh(kapGeo, dakrood)); deksel.add(stoel);
  const touw = new T.Mesh(G(new T.CylinderGeometry(0.018, 0.018, 0.5, 5).translate(0, -0.25, 0)), M(new T.MeshBasicMaterial({ color: 0x9a8a70 }))); touw.position.set(0, 2.02, 0); stoel.add(touw);
  const dakSchaduw = new T.Mesh(G(new T.PlaneGeometry(3.6, 1.6)), M(new T.MeshBasicMaterial({ map: zachtTex, color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false }))); dakSchaduw.rotation.x = -Math.PI / 2; dakSchaduw.position.set(BEL.x, HGT - 0.115, BEL.z); dakSchaduw.renderOrder = 1; deksel.add(dakSchaduw);

  function draai(prof, n = 36) {                                    // omwentelingsvorm (LatheGeometry zit niet in de motor)
    const pos = [], idx = [], m = prof.length;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; for (const p of prof) pos.push(Math.cos(a) * p[0], p[1], Math.sin(a) * p[0]); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const nn = g.attributes.normal; for (let j = 0; j < m; j++) { const a = j, b = n * m + j, x = nn.getX(a) + nn.getX(b), y = nn.getY(a) + nn.getY(b), z = nn.getZ(a) + nn.getZ(b), l = Math.hypot(x, y, z) || 1; nn.setXYZ(a, x / l, y / l, z / l); nn.setXYZ(b, x / l, y / l, z / l); }
    return g;
  }
  const goudU = { uGloed: { value: 0 }, uDag: U.uDag };
  const goud = M(new T.ShaderMaterial({ side: T.DoubleSide, fog: false, uniforms: goudU,
    vertexShader: 'varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `precision highp float; varying vec3 vN, vV; uniform float uGloed, uDag;
      void main(){ vec3 n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n;
        float y = n.y * 0.5 + 0.5, fr = pow(1.0 - max(dot(n, v), 0.0), 2.6);
        vec3 k = mix(vec3(0.50, 0.25, 0.03), vec3(0.98, 0.64, 0.10), smoothstep(0.05, 0.55, y)); k = mix(k, vec3(1.0, 0.86, 0.38), smoothstep(0.5, 0.95, y));
        vec3 rf = reflect(-v, n);
        k += vec3(1.0, 0.92, 0.62) * (smoothstep(0.35, 0.75, rf.y) * 0.22 + pow(max(rf.y, 0.0), 9.0) * 0.5);
        k += vec3(1.0, 0.98, 0.9) * pow(max(dot(n, normalize(vec3(-0.45, 0.6, 0.66))), 0.0), 46.0) * 0.95;
        k += mix(vec3(0.42, 0.62, 1.0), vec3(1.0, 0.62, 0.36), uDag) * fr * 0.5;
        k *= 0.92 + uGloed * 0.45; if (!gl_FrontFacing) k *= 0.42;
        gl_FragColor = vec4(k, 1.0); }` }));
  const bel = new T.Group(), belZwaai = new T.Group(); bel.add(belZwaai); scene.add(bel);
  const lijfGeo = G(T.mergeGeometries([draai([[0, 0], [0.16, -0.01], [0.27, -0.07], [0.34, -0.2], [0.38, -0.42], [0.42, -0.66], [0.5, -0.86], [0.64, -1.0], [0.76, -1.06], [0.79, -1.1], [0.74, -1.12], [0.62, -1.04], [0.48, -0.9]]), (() => { const g = new T.TorusGeometry(0.13, 0.045, 8, 18).toNonIndexed(); g.translate(0, 0.12, 0); const q = new T.BufferGeometry(); q.setAttribute('position', g.attributes.position); q.setAttribute('normal', g.attributes.normal); const n = q.attributes.position.count, ix = []; for (let i = 0; i < n; i++) ix.push(i); q.setIndex(ix); return q; })()]));
  const klepel = new T.Mesh(G(new T.SphereGeometry(0.12, 14, 10)), M(new T.MeshBasicMaterial({ color: 0x3a2408 }))); klepel.position.y = -1.04;
  belZwaai.add(new T.Mesh(lijfGeo, goud), klepel);
  const SCHAAL_BEL = 0.86;

  /* gloed en vonken: vlekken die altijd naar de camera kijken, één tekenbeurt per soort */
  const M4 = new T.Matrix4(), Qn = new T.Quaternion(), Q2 = new T.Quaternion(), Eu = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), K = new T.Color(), PLAT = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0));
  function wolk(n, tex, extra = {}) {
    const m = new T.InstancedMesh(G(new T.PlaneGeometry(1, 1)), M(new T.MeshBasicMaterial(Object.assign({ map: tex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false }, extra))), n);
    m.frustumCulled = false; m.count = 0; scene.add(m);
    return { m, n: 0, begin() { this.n = 0; }, zet(x, y, z, maat, kleur, sterkte, q, sy) { if (this.n >= n || sterkte <= 0.003 || maat <= 0) return; V.set(x, y, z); S.set(maat, sy || maat, 1); M4.compose(V, q || cam.quaternion, S); m.setMatrixAt(this.n, M4); K.set(kleur).multiplyScalar(sterkte); m.setColorAt(this.n, K); this.n++; },
      klaar() { m.count = this.n; m.visible = this.n > 0; if (this.n) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } } };
  }
  const gloed = wolk(48, zachtTex), vonk = wolk(90, sterTex); gloed.m.renderOrder = 7; vonk.m.renderOrder = 9;
  const nevel = wolk(8, zachtTex); nevel.m.renderOrder = 1;
  const schaduw = wolk(16, zachtTex, { blending: T.NormalBlending, color: 0x000000, opacity: 0.5 }); schaduw.m.renderOrder = 1;   // zwart: de sterkte doet hier niets, de maat wel
  // lichtbundel waar de bel uit het dak komt
  const bundelTex = doek(64, 128, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = q; g.fillRect(0, 0, w, h); const z = g.createLinearGradient(0, 0, w, 0); z.addColorStop(0, 'rgba(0,0,0,1)'); z.addColorStop(0.5, 'rgba(0,0,0,0)'); z.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = z; g.fillRect(0, 0, w, h); });
  const bundelMat = M(new T.MeshBasicMaterial({ map: bundelTex, color: 0xffd27a, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }));
  const bundel = new T.Mesh(G(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0)), bundelMat); bundel.renderOrder = 6; bundel.visible = false; scene.add(bundel);

  /* ---------- bomen en lantaarns ---------- */
  let groen;
  { const delen = []; const kleur = (g, c) => { const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
    const schoon = (g) => { const q = new T.BufferGeometry(), b = g.index ? g.toNonIndexed() : g; q.setAttribute('position', b.attributes.position); q.setAttribute('normal', b.attributes.normal); return q; };
    BOMEN.forEach((b, i) => { const ho = b[2], kr = ho * 0.36;
      const s = new T.CylinderGeometry(0.09, 0.14, ho * 0.5, 6); s.translate(b[0], ho * 0.25, b[1]); delen.push(kleur(schoon(s), 0x3b2c38));
      [[0, ho * 0.66, 0, 1], [kr * 0.55, ho * 0.5, kr * 0.2, 0.72], [-kr * 0.5, ho * 0.56, -kr * 0.25, 0.66]].forEach((c, j) => { const k = new T.IcosahedronGeometry(kr * c[3], 1); k.scale(1, 1.12, 1); k.translate(b[0] + c[0], c[1], b[1] + c[2]); delen.push(kleur(schoon(k), j === 0 ? 0x3f7f6a : (i + j) % 2 ? 0x2f6f62 : 0x4a8a66)); }); });
    LAMPEN.forEach((l) => { const p = new T.CylinderGeometry(0.035, 0.05, 1.7, 6); p.translate(l[0], 0.85, l[1]); delen.push(kleur(schoon(p), 0x2a3350)); const kop = new T.BoxGeometry(0.2, 0.08, 0.2); kop.translate(l[0], 1.72, l[1]); delen.push(kleur(schoon(kop), 0x2a3350)); });
    groen = new T.Mesh(G(T.mergeGeometries(delen)), M(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }))); scene.add(groen); }

  /* ---------- de dief: een donker poppetje met een muts en witte ogen ---------- */
  const dief = new T.Group(), diefLijf = new T.Group(); dief.add(diefLijf); dief.visible = false; scene.add(dief);
  const zwart = M(new T.MeshBasicMaterial({ color: 0x0a0b1c, fog: false })), paars = M(new T.MeshBasicMaterial({ color: 0x3a2a66, fog: false })), wit = M(new T.MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const capsule = (rad, len) => G(new T.CapsuleGeometry(rad, len, 4, 10));
  const romp = new T.Mesh(capsule(0.2, 0.3), zwart); romp.position.y = 0.62;
  const kop = new T.Group(); kop.position.y = 1.02; const hoofd = new T.Mesh(G(new T.SphereGeometry(0.2, 16, 12)), zwart);
  const muts = new T.Mesh(G(new T.SphereGeometry(0.212, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.46)), paars); muts.position.y = 0.02;
  const pompon = new T.Mesh(G(new T.SphereGeometry(0.06, 8, 6)), paars); pompon.position.y = 0.24;
  const ogen = new T.Mesh(G(T.mergeGeometries([new T.SphereGeometry(0.052, 10, 8).translate(-0.075, -0.02, 0.165), new T.SphereGeometry(0.052, 10, 8).translate(0.075, -0.02, 0.165)])), wit);
  kop.add(hoofd, muts, pompon, ogen);
  const ledeGeo = capsule(0.065, 0.3).translate(0, -0.2, 0), armL = new T.Mesh(ledeGeo, zwart), armR = new T.Mesh(ledeGeo, zwart), beenL = new T.Mesh(ledeGeo, zwart), beenR = new T.Mesh(ledeGeo, zwart);
  armL.position.set(-0.24, 0.84, 0); armR.position.set(0.24, 0.84, 0); beenL.position.set(-0.1, 0.42, 0); beenR.position.set(0.1, 0.42, 0);
  const DS = 1.45; diefLijf.add(romp, kop, armL, armR, beenL, beenR); dief.scale.setScalar(DS);

  /* ---------- bakens op de plekken van de route, het dier van de speler, confetti ---------- */
  const bakenPoel = wolk(stops.length + 2, zachtTex), bakenBol = wolk(stops.length + 2, sterTex); bakenPoel.m.renderOrder = 5; bakenBol.m.renderOrder = 8;
  const zuilTex = doek(8, 64, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const zuilen = new T.InstancedMesh(G(new T.CylinderGeometry(0.03, 0.075, 1, 8, 1, true).translate(0, 0.5, 0)), M(new T.MeshBasicMaterial({ map: zuilTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })), Math.max(1, stops.length)); zuilen.frustumCulled = false; zuilen.renderOrder = 6; zuilen.visible = false; scene.add(zuilen);
  const EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  const dierTex = (t) => doek(160, 160, (g, w, h) => { g.font = '118px ' + EMOJI; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 8); });
  const dierGeo = G(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0));
  const maakDier = (t) => { const m = new T.Mesh(dierGeo, M(new T.MeshBasicMaterial({ map: dierTex(t), transparent: true, alphaTest: 0.25, fog: false }))); m.renderOrder = 10; m.visible = false; scene.add(m); return m; };
  const mijnDier = opts.dier || '🦊', mijnKleur = new T.Color(opts.kleur || '#f39200'), dier = maakDier(mijnDier);
  const vrienden = welke === 'finale' ? ['🐼', '🦉', '🐸', '🦁', '🐧', '🦊'].filter((d) => d !== mijnDier).slice(0, 4).map(maakDier) : [];
  const NC = welke === 'finale' ? 240 : 0, KLEUREN = ['#ff8d90', '#2fb5a6', '#ffd23f', '#f6f0e6', '#ff4fa0', '#7dd3fc'];
  const conf = NC ? new T.InstancedMesh(G(new T.PlaneGeometry(0.2, 0.12)), M(new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false })), NC) : null;
  if (conf) { for (let i = 0; i < NC; i++) conf.setColorAt(i, K.set(KLEUREN[i % KLEUREN.length])); conf.frustumCulled = false; conf.visible = false; scene.add(conf); }

  /* ---------- maat en tempo ---------- */
  let W = 0, H = 0, pr = klem(opts.pr || window.devicePixelRatio || 1, 0.75, 2), weg = false, kapot = false;
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); kapot = true; });
  function maat() { W = cv.clientWidth || 1; H = cv.clientHeight || 1; r.setPixelRatio(pr); r.setSize(W, H, false); cam.aspect = W / H; }
  function trager() { if (pr <= 0.75) return false; pr = Math.max(0.75, pr > 1.5 ? 1.5 : pr > 1 ? 1 : 0.75); W = 0; return true; }

  const C = {}, maanRicht = (az, el) => U.uMaan.value.set(-Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  const VAN = { x: deur.x + deur.nx * 3.3 - 1.3, z: deur.z + deur.nz * 3.3 }, ROOFY = DAKY;

  function teken(t) {
    if (kapot || weg) return false;
    if (cv.clientWidth !== W || cv.clientHeight !== H) maat();
    const opening = welke === 'opening', staand = cam.aspect < 1;
    /* --- de stand van de wereld op tijd t --- */
    let lit, open = 0, dag = 0, golf = 0, lamp = 1, pins = 0, goudGrond = 0;
    if (opening) { lit = 1 - stuk(t, 6.55, 8.05); lamp = 1 - stuk(t, 7.7, 7.95); open = inUit(stuk(t, 8.5, 10.4)); pins = stuk(t, 9.9, 11.3); }
    else { lit = 0; lamp = 0; dag = zacht(stuk(t, 2.9, 7.2)); golf = t < 1.9 ? (2.6 + 1.9 * (0.5 + 0.5 * Math.sin(t * 7))) * stuk(t, 0.1, 0.7) : 2.6 + uitK(stuk(t, 1.9, 4.9)) * 13; goudGrond = stuk(t, 0.1, 1.0) * (1 - stuk(t, 3.5, 6)) * (0.75 + 0.25 * Math.sin(t * 7)); }
    U.uTijd.value = t; U.uLit.value = lit; U.uOpen.value = open; U.uDag.value = dag; U.uGolf.value = golf; U.uGoud.value = goudGrond;
    U.uMist.value.set(mix(0.075, 0.98, dag), mix(0.125, 0.70, dag), mix(0.29, 0.56, dag)); U.uMistAf.value.set(mix(24, 34, dag) + open * 30, mix(150, 190, dag) + open * 60);
    fog.color.setRGB(U.uMist.value.x, U.uMist.value.y, U.uMist.value.z, T.SRGBColorSpace); fog.near = U.uMistAf.value.x; fog.far = U.uMistAf.value.y;
    randMat.color.setRGB(mix(0.055, 0.62, dag), mix(0.095, 0.42, dag), mix(0.235, 0.46, dag), T.SRGBColorSpace);
    hemi.color.setRGB(mix(0.42, 1.0, dag), mix(0.56, 0.80, dag), mix(1.0, 0.72, dag)); hemi.groundColor.setRGB(mix(0.03, 0.35, dag), mix(0.05, 0.22, dag), mix(0.12, 0.2, dag)); hemi.intensity = mix(1.5, 2.1, dag);
    zon.color.setRGB(mix(0.55, 1.0, dag), mix(0.68, 0.72, dag), mix(1.0, 0.5, dag)); zon.intensity = mix(1.3, 2.4, dag); zon.position.set(mix(-6, 5, dag), mix(9, 5, dag), mix(7, 5, dag));
    U.uLicht.value.set(mix(-0.55, 0.45, dag), 0.45, mix(0.7, 0.75, dag)).normalize();
    if (opening) maanRicht(-0.05, staand ? 0.2 : 0.135); else maanRicht(staand ? -0.62 : -0.86, 0.36 - dag * 0.2);
    { const el = mix(-0.09, 0.075, stuk(t, 2.9, 9)), az = staand ? 0.1 : 0.3; U.uZon.value.set(-Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); }

    /* --- camera --- */
    camStand(welke, t, staand, C);
    cam.fov = staand ? 46 : 34; const tv = Math.tan(cam.fov * Math.PI / 360), afst = Math.max(C.b / (tv * cam.aspect), C.h / tv), ce = Math.cos(C.el);
    cam.position.set(C.x + afst * ce * Math.sin(C.az), C.y + afst * Math.sin(C.el), C.z + afst * ce * Math.cos(C.az)); cam.lookAt(C.x, C.y, C.z);
    cam.setViewOffset(W, H, 0, Math.round(H * (staand ? 0.07 : 0.08)), W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    lucht.position.copy(cam.position);

    /* --- de school: dicht, of open als een poppenhuis --- */
    etages.forEach((e, fi) => {
      const y = fi * HGT + open * fi * TUSSEN; e.g.position.y = y; U.uEtY.value.setComponent(fi, y);
      e.mMat.transparent = open > 0.001; e.mMat.depthWrite = open < 0.5;
      const dakZicht = fi === TOP ? 1 - stuk(open, 0.25, 0.8) : 1 - stuk(open, 0.0, 0.45);
      e.dak.visible = dakZicht > 0.01; e.dakMat.transparent = dakZicht < 1; e.dakMat.opacity = dakZicht; e.dakMat.depthWrite = dakZicht > 0.6;
      e.in3.visible = open > 0.004;
      if (e.in3.visible) { const hel = mix(0.25, 1, stuk(open, 0.1, 0.9)); if (e.vloerMat.map) e.vloerMat.color.setScalar(hel); e.zoneMats.forEach((m, j) => { m.opacity = 0.5 * hel * (0.7 + 0.3 * Math.sin(t * 2.4 + fi + j)); }); e.gloedMat.opacity = 0.16 * hel; }
    });
    deksel.position.y = inK(stuk(open, 0.02, 0.9)) * 16; deksel.visible = open < 0.88;
    raamMesh.visible = open < 0.5; groen.position.y = -inK(stuk(open, 0, 0.7)) * 7; groen.visible = open < 0.7;

    gloed.begin(); vonk.begin(); nevel.begin(); schaduw.begin(); bakenPoel.begin(); bakenBol.begin();

    /* --- nevel laag boven de grond, lantaarns, schaduwvlekken --- */
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4; nevel.zet(Math.sin(a) * 26 + Math.sin(t * 0.08 + i) * 2, 1.2 + (i % 2) * 0.6, -16 - (i % 3) * 7, 30, dag > 0.5 ? '#ffc9a8' : '#33508f', mix(0.22, 0.34, dag) * (1 - open), null, 7); }
    if (open < 0.3) BOMEN.forEach((b) => schaduw.zet(b[0], 0.02, b[1], b[2] * 1.1, '#000000', 0.5, PLAT));
    LAMPEN.forEach((l, i) => { const aan = lamp * (1 - dag) * (1 - stuk(open, 0, 0.3)) * (0.94 + 0.06 * Math.sin(t * 9 + i * 3)); gloed.zet(l[0], 1.66, l[1], 1.5, '#ffb45c', aan * 0.9); gloed.zet(l[0], 1.66, l[1], 0.42, '#fff0cc', aan); gloed.zet(l[0], 0.03, l[1], 3.4, '#ff9a40', aan * 0.3, PLAT); });

    /* --- de bel en de dief --- */
    let bx = BEL.x, by = BEL.y + etages[TOP].g.position.y - TOP * HGT, bz = BEL.z, bs = SCHAAL_BEL, zwaai = 0, belZicht = true, belGloed = 0.5, draaiY = 0, kantel = 0;
    dief.visible = false; touw.visible = false;
    if (opening) {
      /* de bel luidt: twee slagen. Daarna komt de dief. */
      const slag = (t0) => (t > t0 ? Math.exp(-(t - t0) * 1.1) * Math.sin((t - t0) * 6.6) : 0);
      zwaai = (slag(0.35) + slag(1.75)) * 0.5 * (1 - stuk(t, 3.6, 4.3)); belGloed = 0.5 + Math.abs(zwaai) * 0.8;
      const dx0 = BEL.x + 3.0, dx1 = BEL.x + 0.78, dxEind = px(17.6), dz = BEL.z + 0.62;
      if (t > 3.15 && t < 6.45) {
        dief.visible = true; let x = dx0, y = ROOFY, hoekY = -Math.PI / 2, stap = 0, armen = 0.25, buk = 0, spring = 0;
        const op = stuk(t, 3.15, 3.55), sluip = stuk(t, 3.55, 4.3), pak = stuk(t, 4.3, 4.55), kijk = stuk(t, 4.55, 4.7) * (1 - stuk(t, 4.95, 5.05)), ren = stuk(t, 5.0, 5.95), sprong = stuk(t, 5.95, 6.45);
        y += (veer(op) - 1) * 1.3; x = mix(dx0, dx1, zacht(sluip));
        if (sluip > 0 && sluip < 1) { stap = Math.sin(sluip * Math.PI * 6) * 0.5; y += Math.abs(Math.sin(sluip * Math.PI * 3)) * 0.09; buk = 0.22; }
        armen = mix(0.25, Math.PI * 0.93, zacht(stuk(t, 4.15, 4.5)));
        hoekY = mix(-Math.PI / 2, 0.12, zacht(kijk));
        if (ren > 0) { x = mix(dx1, dxEind, inK(ren) * 0.35 + ren * 0.65); stap = Math.sin(ren * Math.PI * 9) * 0.95; y += Math.abs(Math.sin(ren * Math.PI * 9)) * 0.13; buk = 0.3; hoekY = -Math.PI / 2; }
        if (sprong > 0) { x = dxEind - sprong * 2.3; spring = Math.sin(sprong * Math.PI * 0.62) * 1.15 - sprong * sprong * 3.3; y = ROOFY + spring; stap = 0.8; buk = 0.1 + sprong * 0.5; }
        dief.position.set(x, y, dz); dief.rotation.y = hoekY; diefLijf.rotation.x = buk; diefLijf.rotation.z = 0;
        beenL.rotation.x = stap; beenR.rotation.x = -stap; armL.rotation.set(-armen, 0, -0.16); armR.rotation.set(-armen, 0, 0.16);
        kop.rotation.y = kijk > 0 ? 0 : (sluip > 0 && sluip < 1 ? Math.sin(sluip * Math.PI * 2) * 0.7 : 0);
        ogen.scale.setScalar(1 + kijk * 0.5);
        schaduw.zet(x, ROOFY + 0.02, dz, 0.9 * (1 - sprong), '#000000', 0.55 * (1 - sprong), PLAT);
        if (t > 4.3) {                                                // de bel gaat mee, hoog boven zijn hoofd
          const f = zacht(pak), wiebel = Math.sin(t * 17) * 0.16 * (ren > 0 ? 1 : 0.3);
          bx = mix(BEL.x, x + (ren > 0 ? -0.12 : 0), f); by = mix(BEL.y, y + DS * 1.36 + 0.72, f); bz = mix(BEL.z, dz, f); bs = mix(SCHAAL_BEL, 0.6, f); zwaai = wiebel * f; kantel = (ren > 0 ? 0.2 : 0) * f; belGloed = 0.75;
          touw.visible = true; touw.rotation.z = Math.exp(-(t - 4.4) * 1.4) * Math.sin((t - 4.4) * 9) * 0.5;
          if (ren > 0 || sprong > 0) for (let i = 0; i < 14; i++) { const lf = ((t * 1.7 + i / 14) % 1), ouder = lf * 0.55, tt = t - ouder; if (tt < 5.0) continue; const rr = stuk(tt, 5.0, 5.95), xx = tt < 5.95 ? mix(dx1, dxEind, inK(rr) * 0.35 + rr * 0.65) : dxEind - stuk(tt, 5.95, 6.45) * 2.3; vonk.zet(xx + 0.1 + (kans(i, 1) - 0.5) * 0.4, by - 0.3 - lf * 0.5 + (kans(i, 2) - 0.5) * 0.5, dz + (kans(i, 3) - 0.5) * 0.3, 0.34 * (1 - lf), '#ffd98a', (1 - lf) * (1 - stuk(t, 6.2, 6.45))); }
          if (sprong > 0.82) belZicht = false; bs *= 1 - stuk(sprong, 0.6, 0.85) * 0.6;
        }
      } else if (t >= 6.45) { belZicht = false; touw.visible = open < 0.5; touw.rotation.z = Math.exp(-(t - 4.4) * 1.4) * Math.sin((t - 4.4) * 9) * 0.5; }
      if (belZicht && t < 4.3) { gloed.zet(bx, by - 0.5, bz, 4.2 + Math.abs(zwaai) * 1.6, '#ffc35a', 0.42 + Math.abs(zwaai) * 0.5); }
      else if (belZicht) gloed.zet(bx, by - 0.45 * bs, bz, 2.6, '#ffc35a', 0.5);
    } else {
      /* slot: de bel schiet uit het dak, blijft even hangen en zakt in de klokkenstoel */
      const op = uitK(stuk(t, 1.9, 2.75)), neer = inUit(stuk(t, 3.3, 4.7)), top = ROOFY + 4.9;
      belZicht = t > 1.86; bx = mix(KLUIS.x, BEL.x, neer); bz = mix(KLUIS.z, BEL.z, neer);
      by = mix(mix(ROOFY - 0.4, top, op) + Math.sin(t * 3) * 0.12 * op * (1 - neer), BEL.y, neer); bs = mix(0.5, 1.2, op) + (SCHAAL_BEL - 1.2) * neer;
      draaiY = (1 - uitK(stuk(t, 1.9, 3.6))) * 14; kantel = Math.sin(t * 5) * 0.18 * op * (1 - neer);
      const slag = (t0) => (t > t0 ? Math.exp(-(t - t0) * 0.85) * Math.sin((t - t0) * 6.6) : 0);
      zwaai = (slag(4.8) + slag(5.9) + slag(7.0) + slag(8.1)) * 0.42; belGloed = 0.7 + op * (1 - neer) * 0.9 + Math.abs(zwaai) * 0.8;
      // gloed van de kluis onder het dak, en de lichtbundel
      const voor = stuk(t, 0.1, 0.9) * (1 - stuk(t, 3.6, 5.2)), puls = 0.75 + 0.25 * Math.sin(t * 7);
      gloed.zet(KLUIS.x, ROOFY + 0.15, KLUIS.z, 4.4 + 2.5 * stuk(t, 1.5, 2.1), '#ffc24a', voor * puls); gloed.zet(KLUIS.x, ROOFY + 0.1, KLUIS.z, 1.5, '#fff1c4', voor * puls);
      gloed.zet(KLUIS.x, 1.4, KLUIS.z + 3.3, 7, '#ffb030', voor * puls * 0.28);
      const straal = stuk(t, 1.82, 2.05) * (1 - stuk(t, 3.4, 4.9));
      bundel.visible = straal > 0.01; if (bundel.visible) { bundel.position.set(KLUIS.x, ROOFY - 0.1, KLUIS.z); bundel.quaternion.setFromEuler(Eu.set(0, Math.atan2(cam.position.x - KLUIS.x, cam.position.z - KLUIS.z), 0)); bundel.scale.set(1.5 + 1.2 * stuk(t, 1.82, 2.3), 16, 1); bundelMat.opacity = straal * 0.55; }
      if (belZicht) {
        gloed.zet(bx, by - 0.5 * bs, bz, 4.4 * bs + Math.abs(zwaai) * 2 + op * (1 - neer) * 3, '#ffc35a', 0.5 + Math.abs(zwaai) * 0.5 + op * (1 - neer) * 0.35);
        // knal van vonken bij het dak, en een staart achter de bel
        const knal = stuk(t, 1.88, 2.9);
        if (knal > 0 && knal < 1) for (let i = 0; i < 34; i++) { const a = kans(i, 1) * 6.283, sn = 1.2 + kans(i, 2) * 3.2, e = 1 - Math.exp(-knal * 3.2); vonk.zet(KLUIS.x + Math.cos(a) * sn * e, ROOFY + 0.2 + (1.5 + kans(i, 3) * 4.5) * e - knal * knal * 2.6, KLUIS.z + Math.sin(a) * sn * e * 0.6, 0.5 * (1 - knal), i % 3 ? '#ffd98a' : '#fff4d0', 1 - knal); }
        for (let i = 0; i < 26; i++) { const lf = (t * 0.9 + i / 26) % 1, a = i * 2.4 + t * 1.5, rad = (0.5 + lf * 1.3) * bs; vonk.zet(bx + Math.cos(a) * rad, by - 0.5 * bs + Math.sin(a * 1.3) * 0.9 * bs - lf * 0.8 * op * (1 - neer), bz + Math.sin(a) * rad * 0.5, (0.16 + 0.34 * kans(i, 5)) * (1 - lf), i % 2 ? '#ffe7a8' : '#ffffff', (1 - lf) * (0.35 + 0.65 * Math.max(op * (1 - neer), Math.abs(zwaai) * 1.6))); }
      }
    }
    bel.visible = belZicht && open < 0.85;
    if (bel.visible) { bel.position.set(bx, by + deksel.position.y * (opening ? 1 : 0), bz); bel.scale.setScalar(bs); bel.rotation.set(0, draaiY, kantel); belZwaai.rotation.z = zwaai; klepel.position.x = -Math.sin(zwaai * 1.6) * 0.34; goudU.uGloed.value = belGloed; }

    /* --- bakens: één voor één aan, in de volgorde van de route. De eerste (de ingang) is oranje. --- */
    zuilen.visible = pins > 0.001;
    if (pins > 0.001) {
      P.forEach((p, i) => { const aan = veer(klem(pins * (P.length * 0.5 + 2) - i * 0.5)), y = etages[p.fi].g.position.y, eerste = i === 0, kl = eerste ? '#ffa53c' : '#7dd3fc', puls = eerste ? 0.85 + 0.15 * Math.sin(t * 6) : 1;
        if (aan <= 0) { M4.makeScale(0, 0, 0); zuilen.setMatrixAt(i, M4); return; }
        bakenPoel.zet(p.x, y + 0.06, p.z, (eerste ? 2.6 : 1.5) * aan, kl, (eerste ? 1 : 0.75) * puls, PLAT);
        bakenBol.zet(p.x, y + 0.2, p.z, (eerste ? 0.9 : 0.6) * aan * puls, eerste ? '#ffe1b0' : '#e6f7ff', 1);
        V.set(p.x, y + 0.04, p.z); S.set(aan, (eerste ? 2.0 : 0.95) * aan, aan); M4.compose(V, Q2.identity(), S); zuilen.setMatrixAt(i, M4); zuilen.setColorAt(i, K.set(kl)); });
      zuilen.instanceMatrix.needsUpdate = true; if (zuilen.instanceColor) zuilen.instanceColor.needsUpdate = true;
    }

    /* --- dieren --- */
    const kijkY = Math.atan2(cam.position.x - C.x, cam.position.z - C.z);
    if (opening) {
      const loop = stuk(t, 10.25, 11.75), komt = stuk(t, 10.05, 10.35); dier.visible = komt > 0;
      if (dier.visible) {
        const f = zacht(loop), tx = ingang.x - 0.35, tz = ingang.z + 0.25, x = f < 0.6 ? mix(VAN.x, deur.x, f / 0.6) : mix(deur.x, tx, (f - 0.6) / 0.4), z = f < 0.6 ? mix(VAN.z, deur.z + 0.35, f / 0.6) : mix(deur.z + 0.35, tz, (f - 0.6) / 0.4);
        const hup = loop < 1 ? Math.abs(Math.sin(loop * Math.PI * 6)) * 0.34 : Math.abs(Math.sin((t - 11.75) * 7)) * 0.1 * Math.exp(-(t - 11.75) * 3), sch = 1.25 * veer(komt);
        dier.position.set(x, 0.05 + hup, z); dier.rotation.set(0, kijkY, 0); dier.scale.set(sch * (1 - hup * 0.25), sch * (1 + hup * 0.3), 1);
        schaduw.zet(x, 0.05, z, 0.9 - hup, '#000000', 0.55, PLAT); gloed.zet(x, 0.06, z, 2.1, mijnKleur, 0.5 * komt, PLAT);
        for (let i = 0; i < 7; i++) { const ff = (i + 0.5) / 7 * 0.6; if (ff < f) gloed.zet(mix(VAN.x, deur.x, ff / 0.6), 0.05, mix(VAN.z, deur.z + 0.35, ff / 0.6), 0.36, '#ffe1b0', 0.9, PLAT); }
      }
    } else {
      const feest = stuk(t, 4.9, 5.5), plek = [[0, 0, 1.7], [-1.7, 0.35, 1.25], [1.65, 0.3, 1.25], [-3.2, 0.75, 1.1], [3.1, 0.7, 1.1]], vx = staand ? 0.62 : 1, cx = deur.x * 0.3, cz = Math.max(deur.z + 2.3, 4.6);
      [dier].concat(vrienden).forEach((d, i) => { const komt = veer(klem(feest * 2.4 - i * 0.28)); d.visible = komt > 0.001; if (!d.visible) return; const pl = plek[i], x = cx + pl[0] * vx, z = cz - pl[1], hup = Math.abs(Math.sin(t * (5.2 + i * 0.4) + i * 1.7)) * (i === 0 ? 0.5 : 0.36), sch = pl[2] * komt;
        d.position.set(x, 0.03 + hup, z); d.rotation.set(0, kijkY, Math.sin(t * 6 + i * 2) * 0.12); d.scale.set(sch * (1 - hup * 0.2), sch * (1 + hup * 0.25), 1);
        schaduw.zet(x, 0.03, z, pl[2] * (0.85 - hup * 0.5), '#000000', 0.42, PLAT); if (i === 0) gloed.zet(x, 0.04, z, 2.4, mijnKleur, 0.45 * komt, PLAT); });
      /* confetti: twee knallen vanaf het plein, daarna dwarrelt het omlaag */
      conf.visible = t > 4.95;
      if (conf.visible) { for (let i = 0; i < NC; i++) {
        const regen = i % 3 === 0, t0 = regen ? 5.2 + kans(i, 1) * 2.5 : (i % 2 ? 5.0 : 6.5) + kans(i, 1) * 0.25, tau = t - t0;
        if (tau < 0) { M4.makeScale(0, 0, 0); conf.setMatrixAt(i, M4); continue; }
        if (regen) { const duurt = 3.4 + kans(i, 2) * 2, lf = (tau / duurt) % 1; V.set(cx + (kans(i, 3) - 0.5) * (staand ? 9 : 17) + Math.sin(t * 1.4 + i) * 0.35, 9.5 - lf * 9.6, 0.5 + (kans(i, 4) - 0.2) * 6); }
        else { const kantX = (i % 4 < 2 ? -1 : 1) * (staand ? 2.4 : 4.6), e = (1 - Math.exp(-tau * 2.1)) / 2.1, vx0 = -Math.sign(kantX) * (0.5 + kans(i, 5) * 3.4), vy = 9 + kans(i, 6) * 9, vz = (kans(i, 7) - 0.6) * 5; V.set(cx + kantX + vx0 * e * 2 + Math.sin(t * 1.6 + i) * 0.25 * Math.min(1, tau), Math.max(0.03, 0.4 + vy * e - Math.max(0, tau - 0.25) * (1.1 + kans(i, 8) * 0.7)), cz - 0.4 + vz * e); }
        const lig = V.y <= 0.04; Eu.set(lig ? -Math.PI / 2 : t * (2 + kans(i, 9) * 4) + i, lig ? i : t * 1.9 + i * 2, i); Qn.setFromEuler(Eu); S.setScalar(0.8 + kans(i, 10) * 0.7); M4.compose(V, Qn, S); conf.setMatrixAt(i, M4); }
        conf.instanceMatrix.needsUpdate = true; }
      // zonnestralen: warme gloed achter de school
      gloed.zet(U.uZon.value.x * 60, 1.5, U.uZon.value.z * 60, 60, '#ff9a55', dag * 0.3);
    }
    gloed.klaar(); vonk.klaar(); nevel.klaar(); schaduw.klaar(); bakenPoel.klaar(); bakenBol.klaar();
    r.render(scene, cam);
    return true;
  }

  maat();
  return { duur: DUUR[welke], teken, trager, kapot: () => kapot, info: () => ({ calls: r.info.render.calls, triangles: r.info.render.triangles, geometries: r.info.memory.geometries, textures: r.info.memory.textures, pr }),
    weg() { if (weg) return; weg = true; try { afval.forEach((a) => a.dispose && a.dispose()); scene.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); r.renderLists.dispose(); r.dispose(); r.forceContextLoss(); } catch (e) { /* al weg */ } } };
}

/* bomen (x, z, hoogte) en lantaarns (x, z) rond de school */
const BOMEN = [[-9.6, 3.6, 3.6], [-8.9, -4.6, 3.6], [9.4, 4.4, 3.3], [10.6, -2.2, 3.8], [-11.8, 0.4, 3.9], [4.6, -6.2, 3.1], [-3.2, -6.6, 2.9], [12.2, 1.6, 3.2]];
const LAMPEN = [[-6.6, 4.6], [5.6, 5.5], [9.4, 3.2]];
