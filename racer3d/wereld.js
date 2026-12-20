// EduRacer 3D · wereld: lucht, licht, nevel, de weg en het decor per gebied.
// Eenheden: meter. Vooruit is -z, rechts is +x. De speler staat altijd op z = 0: de wereld schuift langs hem.
// Vijf gebieden wisselen elkaar af bij elke tankstop: stad (ochtend), polder (middag), bos (namiddag),
// kust (zonsondergang) en stad bij nacht.

import * as T from './motor.js?v=20261218a';

export const BAAN = 3.4;            // breedte van één rijstrook in meter (de motor rekent in rijstroken)
export const LENGTE = 5.0;          // zoveel meter weg hoort bij één 'rijstrook' afstand in de motor (geeft meer vaart)
export const VOOR = 205;            // zo ver vooruit bestaat de wereld
export const ACHTER = 34;           // en zo ver achter de speler

// ---------------------------------------------------------------------------------------------
// De wereld buigt weg: naar beneden aan de horizon en zacht naar links of rechts, zoals een
// weg door het landschap. Alleen in beeld: de motor rekent gewoon rechtdoor.
// ---------------------------------------------------------------------------------------------
export const BUIG = { uBuig: { value: new T.Vector2(0, 0.00042) } };

export function buig(mat) {
  const oud = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (oud) oud(sh, r);
    sh.uniforms.uBuig = BUIG.uBuig;
    sh.vertexShader = 'uniform vec2 uBuig;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      {
        vec4 bw = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          bw = instanceMatrix * bw;
        #endif
        bw = modelMatrix * bw;
        float bz = min( bw.z, 0.0 );
        vec3 bo = vec3( uBuig.x * bz * bz, - uBuig.y * bz * bz, 0.0 );
        mvPosition.xyz += mat3( viewMatrix ) * bo;
        gl_Position = projectionMatrix * mvPosition;
      }`);
  };
  mat.customProgramCacheKey = () => 'buig-' + (mat.type || '');
  return mat;
}
// Hetzelfde voor losse voorwerpen (auto's, poorten): verschuif het hele voorwerp.
export function buigPunt(z, uit) {
  const bz = Math.min(z, 0), b = BUIG.uBuig.value;
  uit.x = b.x * bz * bz; uit.y = -b.y * bz * bz; uit.hoek = -2 * b.x * bz; // hoek: richting van de weg op die plek
  return uit;
}

// ---------------------------------------------------------------------------------------------
// Hulpjes
// ---------------------------------------------------------------------------------------------
let ANISO = 4;
export function zetAniso(n) { ANISO = n; }
export function doek(w, h, teken, kleur = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); teken(g, w, h);
  const t = new T.CanvasTexture(c);
  if (kleur) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = ANISO;
  return t;
}
const rnd = (a, b) => a + Math.random() * (b - a);
const kies = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const kleur = (h) => new T.Color(h);

// Een strook langs de weg: doorsnede van punt a naar punt b ([x, y]), van zNear naar zFar.
// u loopt over de doorsnede (0..1), v langs de weg in "per meter".
export function strook(a, b, zNear, zFar, segs, vPerM) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const z = zNear + (zFar - zNear) * i / segs, v = (zNear - z) * vPerM;
    pos.push(a[0], a[1], z, b[0], b[1], z); uv.push(0, v, 1, v);
  }
  for (let i = 0; i < segs; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  const g = new T.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}
function korrel(g, w, h, n, licht, donker, maat = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = Math.random() < 0.5 ? donker : licht;
    g.fillRect(Math.random() * w, Math.random() * h, maat, maat);
  }
}

// ---------------------------------------------------------------------------------------------
// Gebieden en hun licht
// ---------------------------------------------------------------------------------------------
export const ZONES = [
  { id: 'stad', naam: 'De stad', top: '#2f80e0', horizon: '#eef4fb', onder: '#c6d3b4', zon: [0.55, 0.42, 0.72], zonKleur: '#fff0d4', zonSterkte: 2.5,
    zonSchijf: 0.0, hemiLucht: '#d3e7ff', hemiGrond: '#8f936c', hemiSterkte: 1.05, nevel: '#e3eaf1', nevelNa: 70, nevelVer: 200, grond: '#79b85b',
    nacht: 0, band: 'heuvels', bloei: 0.55 },
  { id: 'polder', naam: 'De polder', top: '#1f78e0', horizon: '#e4f1ff', onder: '#bcd3e3', zon: [0.25, 0.85, 0.45], zonKleur: '#ffffff', zonSterkte: 2.8,
    zonSchijf: 0.0, hemiLucht: '#d6eaff', hemiGrond: '#7d9a57', hemiSterkte: 1.12, nevel: '#dbe9f4', nevelNa: 80, nevelVer: 205, grond: '#6cbf4c',
    nacht: 0, band: 'vlak', bloei: 0.5 },
  { id: 'bos', naam: 'Het bos', top: '#2c74cc', horizon: '#f1f3e4', onder: '#c9c79e', zon: [-0.55, 0.42, 0.62], zonKleur: '#ffe0ac', zonSterkte: 2.4,
    zonSchijf: 0.0, hemiLucht: '#d0e3d4', hemiGrond: '#5a6a3a', hemiSterkte: 0.98, nevel: '#dde3cf', nevelNa: 55, nevelVer: 180, grond: '#5c9c44',
    nacht: 0, band: 'bergen', bloei: 0.55 },
  { id: 'kust', naam: 'De kust', top: '#2b3f90', horizon: '#ffa070', onder: '#e9b48d', zon: [0.18, 0.1, -1.0], zonKleur: '#ffb57c', zonSterkte: 2.3,
    zonSchijf: 0.03, hemiLucht: '#ffd0ae', hemiGrond: '#6e5c68', hemiSterkte: 0.82, nevel: '#f3ab82', nevelNa: 60, nevelVer: 195, grond: '#e3cb92',
    nacht: 0, band: 'duinen', bloei: 0.75 },
  // nacht, maar niet te donker: maanlicht en lucht iets lichter, nevel verder weg, zodat je pionnen en auto's goed ziet
  { id: 'nacht', naam: 'De stad bij nacht', top: '#0b1236', horizon: '#3d3a80', onder: '#1f1e3c', zon: [-0.35, 0.55, -0.75], zonKleur: '#b9c8ff', zonSterkte: 1.0,
    zonSchijf: 0.012, hemiLucht: '#5a6cc0', hemiGrond: '#2a2b48', hemiSterkte: 0.95, nevel: '#2a2c5e', nevelNa: 60, nevelVer: 195, grond: '#2f4a36',
    nacht: 1, band: 'skyline', bloei: 1.0 }
];

// ---------------------------------------------------------------------------------------------
// De lucht: verloop, zon of maan, sterren
// ---------------------------------------------------------------------------------------------
function maakLucht() {
  const mat = new T.ShaderMaterial({
    uniforms: {
      uTop: { value: kleur('#4b93e3') }, uHorizon: { value: kleur('#ffe4c4') }, uOnder: { value: kleur('#c6d3b4') },
      uZon: { value: new T.Vector3(0, 0.4, -1).normalize() }, uZonKleur: { value: kleur('#fff0d4') }, uSchijf: { value: 0 },
      uNacht: { value: 0 }, uTijd: { value: 0 }
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform vec3 uTop, uHorizon, uOnder, uZon, uZonKleur; uniform float uSchijf, uNacht, uTijd; varying vec3 vDir;
      float hsh(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 c = mix(uHorizon, uTop, pow(smoothstep(-0.01, 0.42, h), 0.55));
        c = mix(c, uOnder, smoothstep(0.0, -0.25, h));
        float s = max(dot(d, normalize(uZon)), 0.0);
        c += uZonKleur * (pow(s, 6.0) * 0.22 + pow(s, 48.0) * 0.45) * (1.0 - uNacht * 0.6);
        float schijf = smoothstep(1.0 - uSchijf, 1.0 - uSchijf * 0.55, s);
        c = mix(c, uZonKleur * (uNacht > 0.5 ? 1.6 : 3.2), schijf * step(0.0001, uSchijf));
        if (uNacht > 0.01 && h > 0.0) {
          vec3 q = floor(d * 260.0); float st = hsh(q);
          float sterren = step(0.9965, st) * smoothstep(0.02, 0.25, h) * (0.6 + 0.4 * sin(uTijd * 2.0 + st * 40.0));
          c += vec3(sterren) * 1.4 * uNacht;
        }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: T.BackSide, depthWrite: false, fog: false
  });
  const m = new T.Mesh(new T.SphereGeometry(900, 32, 16), mat);
  m.frustumCulled = false; m.renderOrder = -10;
  return m;
}

// Wolken: zachte vlekken op grote vlakken hoog in de lucht.
function wolkTextuur() {
  return doek(256, 128, (g, w, h) => {
    for (let i = 0; i < 18; i++) {
      const x = rnd(w * 0.18, w * 0.82), y = rnd(h * 0.4, h * 0.7), r = rnd(18, 46);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  });
}

// Achtergrond op de horizon (heuvels, bergen, duinen of de skyline), als band om de camera.
function bandTextuur(soort) {
  return doek(2048, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const laag = (kleur, basis, hoogte, golf, stap, alleen) => {
      g.fillStyle = kleur; g.beginPath(); g.moveTo(0, h);
      for (let x = 0; x <= w; x += stap) {
        const u = x / w;
        if (alleen && !alleen(u)) { g.lineTo(x, h); continue; }
        const y = basis - hoogte * (0.5 + 0.5 * Math.sin(u * golf + Math.sin(u * golf * 0.37) * 2.1)) * (0.7 + 0.3 * Math.sin(u * 61.0));
        g.lineTo(x, y);
      }
      g.lineTo(w, h); g.closePath(); g.fill();
    };
    if (soort === 'heuvels') { laag('rgba(120,150,170,0.55)', 200, 60, 23, 6); laag('rgba(98,140,110,0.75)', 222, 34, 41, 5); }
    else if (soort === 'vlak') { laag('rgba(130,160,170,0.5)', 228, 12, 70, 6); laag('rgba(96,140,96,0.7)', 238, 8, 130, 4); }
    else if (soort === 'bergen') {
      g.fillStyle = 'rgba(120,135,165,0.65)'; g.beginPath(); g.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) { const u = x / w; const y = 190 - 120 * Math.abs(Math.sin(u * 37) * Math.sin(u * 11 + 1.3)) - 20 * Math.sin(u * 230); g.lineTo(x, y); }
      g.lineTo(w, h); g.fill();
      laag('rgba(70,110,80,0.85)', 226, 40, 57, 5);
    } else if (soort === 'duinen') {
      // links (u 0.5 tot 1) is de zee: daar niets
      laag('rgba(214,170,140,0.7)', 226, 30, 33, 6, (u) => u < 0.52 || u > 0.98);
    } else if (soort === 'skyline') {
      let x = 0;
      while (x < w) {
        const bw = rnd(16, 46), bh = rnd(30, 150), y = h - bh;
        g.fillStyle = 'rgba(14,16,40,0.95)'; g.fillRect(x, y, bw, bh);
        for (let wy = y + 6; wy < h - 6; wy += 9) for (let wx = x + 4; wx < x + bw - 4; wx += 7) {
          if (Math.random() < 0.32) { g.fillStyle = Math.random() < 0.8 ? 'rgba(255,214,140,0.9)' : 'rgba(140,220,255,0.9)'; g.fillRect(wx, wy, 3, 4); }
        }
        x += bw + rnd(0, 6);
      }
    }
  });
}

// ---------------------------------------------------------------------------------------------
// Texturen van de weg, de stoeprand, de stoep, gras en meer
// ---------------------------------------------------------------------------------------------
export const PERIODE = 15;  // meter weg per herhaling van de wegtextuur
function wegTextuur(L) {
  const t = doek(1024, 2048, (g, w, h) => {
    g.fillStyle = '#41444c'; g.fillRect(0, 0, w, h);
    korrel(g, w, h, 70000, 'rgba(255,255,255,0.07)', 'rgba(0,0,0,0.16)', 2);
    korrel(g, w, h, 4000, 'rgba(255,255,255,0.10)', 'rgba(0,0,0,0.22)', 4);
    const bw = w / L;
    for (let i = 0; i < L; i++) for (const off of [-0.2, 0.2]) {
      const x = (i + 0.5 + off) * bw, br = bw * 0.09;
      const gr = g.createLinearGradient(x - br, 0, x + br, 0);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.13)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x - br, 0, br * 2, h);
    }
    const pxM = h / PERIODE, pxX = w / (L * BAAN), lw = Math.max(7, 0.14 * pxX);
    g.fillStyle = '#f3efe4';
    for (let i = 1; i < L; i++) for (let p = 0; p < 2; p++) {
      const y0 = p * h / 2 + pxM * 0.6;
      g.fillRect(i * bw - lw / 2, y0, lw, 3.2 * pxM);
    }
    const kw = lw * 1.25, inset = 0.28 * pxX;
    g.fillRect(inset, 0, kw, h); g.fillRect(w - inset - kw, 0, kw, h);
  });
  t.wrapT = T.RepeatWrapping; t.wrapS = T.ClampToEdgeWrapping;
  return t;
}
function bandRandTextuur() {   // stoeprand: rood en wit, 2,4 meter per blok
  const t = doek(32, 256, (g, w, h) => {
    g.fillStyle = '#e8443d'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#f7f4ee'; g.fillRect(0, h / 2, w, h / 2);
    korrel(g, w, h, 500, 'rgba(255,255,255,0.12)', 'rgba(0,0,0,0.10)', 2);
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function tegelTextuur() {      // stoeptegels 30 x 30 cm
  const t = doek(256, 256, (g, w, h) => {
    g.fillStyle = '#bdb8ae'; g.fillRect(0, 0, w, h);
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const l = 175 + Math.floor(Math.random() * 30);
      g.fillStyle = `rgb(${l},${l - 4},${l - 10})`; g.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
    }
    korrel(g, w, h, 2500, 'rgba(255,255,255,0.1)', 'rgba(0,0,0,0.08)', 2);
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function grasTextuur() {
  const t = doek(512, 512, (g, w, h) => {
    g.fillStyle = '#8fbf6a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = rnd(0, w), y = rnd(0, h), r = rnd(40, 120);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const licht = Math.random() < 0.5;
      gr.addColorStop(0, licht ? 'rgba(255,255,230,0.16)' : 'rgba(20,60,10,0.14)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < 9000; i++) {
      const x = rnd(0, w), y = rnd(0, h);
      g.strokeStyle = Math.random() < 0.5 ? 'rgba(40,90,20,0.35)' : 'rgba(220,255,180,0.25)';
      g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-2, 2), y - rnd(3, 7)); g.stroke();
    }
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function grindTextuur() {
  const t = doek(256, 256, (g, w, h) => {
    g.fillStyle = '#a69d8c'; g.fillRect(0, 0, w, h);
    korrel(g, w, h, 9000, 'rgba(255,255,255,0.18)', 'rgba(0,0,0,0.18)', 3);
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function waterTextuur() {
  const t = doek(256, 256, (g, w, h) => {
    g.fillStyle = '#7f7f7f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 220; i++) {
      const x = rnd(0, w), y = rnd(0, h), l = rnd(10, 40);
      g.strokeStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.25)';
      g.lineWidth = rnd(1, 2.5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + rnd(-1, 1)); g.stroke();
    }
  }, false);
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function gevelTextuur(nacht) {   // gevel van een Nederlands huis: drie verdiepingen ramen en een deur
  return doek(256, 512, (g, w, h) => {
    if (!nacht) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); korrel(g, w, h, 3000, 'rgba(255,255,255,0.2)', 'rgba(0,0,0,0.07)', 2); }
    else { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
    const rij = (y, n, hoog) => {
      for (let i = 0; i < n; i++) {
        const bw = w / n, x = i * bw + bw * 0.2, rw = bw * 0.6;
        if (!nacht) {
          g.fillStyle = '#f4f1ea'; g.fillRect(x - 4, y - 4, rw + 8, hoog + 8);
          const gr = g.createLinearGradient(0, y, 0, y + hoog); gr.addColorStop(0, '#2c3e55'); gr.addColorStop(1, '#4f6d8a');
          g.fillStyle = gr; g.fillRect(x, y, rw, hoog);
          g.fillStyle = '#f4f1ea'; g.fillRect(x + rw / 2 - 2, y, 4, hoog); g.fillRect(x, y + hoog * 0.38, rw, 4);
        } else if (Math.random() < 0.55) {
          g.fillStyle = Math.random() < 0.85 ? '#ffcf7a' : '#9fd8ff'; g.fillRect(x, y, rw, hoog);
        }
      }
    };
    rij(40, 3, 92); rij(170, 3, 92); rij(300, 2, 80);
    if (!nacht) { g.fillStyle = '#1f4f3e'; g.fillRect(w * 0.62, 410, w * 0.22, 102); g.fillStyle = '#f4f1ea'; g.fillRect(w * 0.6, 404, w * 0.26, 8); }
    else { g.fillStyle = '#ffcf7a'; g.fillRect(w * 0.66, 420, w * 0.14, 30); }
  });
}
function flatTextuur(nacht) {
  return doek(256, 512, (g, w, h) => {
    g.fillStyle = nacht ? '#000' : '#ffffff'; g.fillRect(0, 0, w, h);
    for (let y = 16; y < h - 10; y += 30) for (let x = 14; x < w - 10; x += 34) {
      if (!nacht) { g.fillStyle = '#4d6683'; g.fillRect(x, y, 22, 18); }
      else if (Math.random() < 0.42) { g.fillStyle = Math.random() < 0.75 ? '#ffd08a' : (Math.random() < 0.5 ? '#8fd3ff' : '#ff9fe0'); g.fillRect(x, y, 22, 18); }
    }
  });
}
function tulpTextuur() {
  const t = doek(512, 256, (g, w, h) => {
    g.fillStyle = '#4c8f35'; g.fillRect(0, 0, w, h);
    const kl = ['#e8323c', '#ffd23a', '#ff7ab8', '#ff8a2a', '#ffffff', '#b04ad8'];
    const n = 14, bw = h / n;
    for (let i = 0; i < n; i++) {
      if (i % 2) continue;
      const c = kl[Math.floor(i / 2) % kl.length];
      for (let x = 0; x < w; x += 4) { g.fillStyle = c; g.fillRect(x + rnd(-1, 1), i * bw + rnd(0, 2), 3.5, bw * 0.85); }
    }
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
function wiekTextuur() {
  return doek(64, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#f4efe2'; g.lineWidth = 3;
    g.strokeRect(4, 4, w - 8, h - 8);
    for (let y = 4; y < h; y += 18) { g.beginPath(); g.moveTo(4, y); g.lineTo(w - 4, y); g.stroke(); }
    g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
  });
}
export function vlekTextuur(kleurBinnen = 'rgba(255,220,150,1)') {   // zachte lichtvlek
  return doek(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, kleurBinnen); gr.addColorStop(0.45, kleurBinnen.replace(/[\d.]+\)$/, '0.35)')); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}
export function schaduwTextuur() {
  return doek(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(0,0,0,0.62)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.38)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
}

// ---------------------------------------------------------------------------------------------
// Decor: veel exemplaren van hetzelfde (bomen, huizen, lantaarns), elk met een InstancedMesh per deel.
// ---------------------------------------------------------------------------------------------
class Soort {
  constructor(wereld, delen, max, opties = {}) {
    this.max = max; this.delen = []; this.n = 0; this.kleurDeel = opties.kleurDeel ?? -1;
    for (const d of delen) {
      const im = new T.InstancedMesh(d.geo, d.mat, max);
      im.instanceMatrix.setUsage(T.DynamicDrawUsage);
      im.frustumCulled = false; im.count = 0;
      if (d.kleur) im.setColorAt(0, new T.Color(1, 1, 1));
      wereld.add(im); this.delen.push(im);
    }
    this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler(); this.p = new T.Vector3(); this.s = new T.Vector3();
  }
  begin() { this.n = 0; }
  zet(x, y, z, ry, sx, sy, sz, kl) {
    if (this.n >= this.max) return;
    this.e.set(0, ry, 0); this.q.setFromEuler(this.e); this.p.set(x, y, z); this.s.set(sx, sy, sz);
    this.m.compose(this.p, this.q, this.s);
    for (let i = 0; i < this.delen.length; i++) {
      const im = this.delen[i]; im.setMatrixAt(this.n, this.m);
      if (kl && im.instanceColor && (this.kleurDeel < 0 || this.kleurDeel === i)) im.setColorAt(this.n, kl);
    }
    this.n++;
  }
  eind() {
    for (const im of this.delen) {
      im.count = this.n; im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
  }
}

function geoNaar(geo, x, y, z, rx = 0, ry = 0, rz = 0) {
  if (rx) geo.rotateX(rx); if (ry) geo.rotateY(ry); if (rz) geo.rotateZ(rz);
  geo.translate(x, y, z); return geo;
}
function hobbel(geo, k) {   // maak een bol of kegel wat onregelmatiger, voor een handgemaakte look (zonder naden)
  const p = geo.attributes.position;
  const h = (a, b, c, z) => { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + z) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
  for (let i = 0; i < p.count; i++) {
    const x = Math.round(p.getX(i) * 1000) / 1000, y = Math.round(p.getY(i) * 1000) / 1000, z = Math.round(p.getZ(i) * 1000) / 1000;
    p.setXYZ(i, x * (1 + k * h(x, y, z, 1)), y * (1 + k * h(x, y, z, 2)), z * (1 + k * h(x, y, z, 3)));
  }
  geo.computeVertexNormals(); return geo;
}

// ---------------------------------------------------------------------------------------------
// De wereld
// ---------------------------------------------------------------------------------------------
// grond die onder het tankstation door mag lopen
const GROND = { stoep: 1, grind: 1, strand: 1, zee: 1 };

export class Wereld {
  constructor(scene, renderer, L, kwaliteit) {
    this.scene = scene; this.L = L; this.q = kwaliteit;
    zetAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
    this.helft = L * BAAN / 2;                 // halve wegbreedte
    this.rand = this.helft + 0.35;             // buitenkant van de stoeprand
    this.groep = new T.Group(); scene.add(this.groep);
    this.scroll = [];                          // texturen die meeschuiven met de afstand
    this.zone = 0; this.zoneDoel = 0; this.mix = 1;
    this.palet = this.leesPalet(ZONES[0]); this.paletVan = this.palet; this.paletNaar = this.palet;
    this.maakLicht(); this.maakLuchtEnBand(); this.maakWeg(); this.maakDecor();
    this.cursor = {}; this.items = []; this.tijd = 0;
    this.pasPaletToe(this.palet);
  }

  leesPalet(z) {
    return {
      top: kleur(z.top), horizon: kleur(z.horizon), onder: kleur(z.onder), zon: new T.Vector3(...z.zon).normalize(), zonKleur: kleur(z.zonKleur),
      zonSterkte: z.zonSterkte, zonSchijf: z.zonSchijf, hemiLucht: kleur(z.hemiLucht), hemiGrond: kleur(z.hemiGrond), hemiSterkte: z.hemiSterkte,
      nevel: kleur(z.nevel), nevelNa: z.nevelNa, nevelVer: z.nevelVer, grond: kleur(z.grond), nacht: z.nacht, bloei: z.bloei
    };
  }
  mengPalet(a, b, t) {
    const c = {};
    for (const k in a) {
      if (a[k] && a[k].isColor) c[k] = a[k].clone().lerp(b[k], t);
      else if (a[k] && a[k].isVector3) c[k] = a[k].clone().lerp(b[k], t).normalize();
      else c[k] = a[k] + (b[k] - a[k]) * t;
    }
    return c;
  }

  maakLicht() {
    this.hemi = new T.HemisphereLight(0xffffff, 0x888888, 1); this.scene.add(this.hemi);
    this.zon = new T.DirectionalLight(0xffffff, 2.5); this.scene.add(this.zon); this.scene.add(this.zon.target);
    this.scene.fog = new T.Fog(0xffffff, 70, 200);
  }
  maakLuchtEnBand() {
    this.lucht = maakLucht(); this.scene.add(this.lucht);
    // band met heuvels/bergen/skyline aan de horizon, twee stuks om over te laten vloeien
    this.banden = {};
    for (const soort of ['heuvels', 'vlak', 'bergen', 'duinen', 'skyline']) {
      const mat = new T.MeshBasicMaterial({ map: bandTextuur(soort), transparent: true, depthWrite: false, fog: false, side: T.BackSide, opacity: 0 });
      const m = new T.Mesh(new T.CylinderGeometry(640, 640, 150, 64, 1, true), mat);
      m.position.y = 40; m.renderOrder = -9; m.visible = false;
      this.scene.add(m); this.banden[soort] = m;
    }
    // wolken
    const wt = wolkTextuur();
    this.wolken = [];
    for (let i = 0; i < 9; i++) {
      const mat = new T.MeshBasicMaterial({ map: wt, transparent: true, depthWrite: false, fog: false, opacity: 0.85 });
      const m = new T.Mesh(new T.PlaneGeometry(1, 0.5), mat);
      const s = rnd(140, 260); m.scale.set(s, s, 1);
      m.userData = { hoek: rnd(-1.2, 1.2), hoogte: rnd(90, 190), afstand: rnd(520, 700), snel: rnd(0.002, 0.006) };
      m.renderOrder = -8; this.scene.add(m); this.wolken.push(m);
    }
  }

  maakWeg() {
    const L = this.L, h = this.helft, zN = ACHTER, zF = -VOOR, segs = 140;
    // asfalt
    this.wegTex = wegTextuur(L);
    this.wegMat = buig(new T.MeshStandardMaterial({ map: this.wegTex, roughness: 0.9, metalness: 0 }));
    const weg = new T.Mesh(strook([-h, 0], [h, 0], zN, zF, segs, 1 / PERIODE), this.wegMat);
    weg.frustumCulled = false; this.groep.add(weg);
    this.scroll.push({ tex: this.wegTex, perM: 1 / PERIODE });
    // stoeprand links en rechts: bovenkant en binnenkant, rood en wit
    const bt = bandRandTextuur(), bandMat = buig(new T.MeshStandardMaterial({ map: bt, roughness: 0.7 }));
    this.scroll.push({ tex: bt, perM: 1 / 4.8 });
    const bh = 0.2, bb = 0.35;
    for (const k of [-1, 1]) {
      const binnen = k * h, buiten = k * (h + bb);
      const top = k < 0 ? strook([buiten, bh], [binnen, bh], zN, zF, segs, 1 / 4.8) : strook([binnen, bh], [buiten, bh], zN, zF, segs, 1 / 4.8);
      const zij = k < 0 ? strook([binnen, bh], [binnen, 0], zN, zF, segs, 1 / 4.8) : strook([binnen, 0], [binnen, bh], zN, zF, segs, 1 / 4.8);
      for (const g of [top, zij]) { const m = new T.Mesh(g, bandMat); m.frustumCulled = false; this.groep.add(m); }
    }
    // grond (gras of zand), heel breed
    this.grasTex = grasTextuur(); this.grasTex.repeat.set(70, 1);
    this.grondMat = buig(new T.MeshStandardMaterial({ map: this.grasTex, roughness: 1, color: 0x79b85b }));
    const grond = new T.Mesh(strook([-420, -0.05], [420, -0.05], zN, zF - 60, 60, 1 / 12), this.grondMat);
    grond.frustumCulled = false; this.groep.add(grond);
    this.scroll.push({ tex: this.grasTex, perM: 1 / 12 });
    // zebrapaden: losse vlakken die de dingen-module neerlegt
    this.zebraTex = doek(512, 128, (g, w, hh) => {
      g.clearRect(0, 0, w, hh); g.fillStyle = '#f6f3ea';
      const n = Math.round(L * 2.2);
      for (let i = 0; i < n; i++) g.fillRect((i + 0.18) * w / n, 0, w / n * 0.6, hh);
    });
  }

  // ---- decor ----
  maakDecor() {
    const S = {}, W = this.groep, nachtTex = gevelTextuur(true);
    const std = (o) => buig(new T.MeshStandardMaterial(Object.assign({ roughness: 0.85, metalness: 0 }, o)));
    const lam = (o) => buig(new T.MeshLambertMaterial(o));
    // loofboom
    const stam = new T.CylinderGeometry(0.17, 0.26, 2.4, 6); stam.translate(0, 1.2, 0);
    const kruin = hobbel(new T.IcosahedronGeometry(1.9, 1), 0.12); kruin.translate(0, 3.6, 0);
    S.loofboom = new Soort(W, [{ geo: stam, mat: lam({ color: 0x6b4a32 }) }, { geo: kruin, mat: std({ color: 0xffffff, flatShading: true }), kleur: true }], 170, { kleurDeel: 1 });
    // den
    const dstam = new T.CylinderGeometry(0.14, 0.2, 1.6, 6); dstam.translate(0, 0.8, 0);
    const dk = T.mergeGeometries([geoNaar(new T.ConeGeometry(1.7, 3.0, 7), 0, 2.6, 0), geoNaar(new T.ConeGeometry(1.3, 2.6, 7), 0, 4.1, 0), geoNaar(new T.ConeGeometry(0.85, 2.0, 7), 0, 5.4, 0)]);
    S.den = new Soort(W, [{ geo: dstam, mat: lam({ color: 0x5a3d28 }) }, { geo: hobbel(dk, 0.05), mat: std({ color: 0xffffff, flatShading: true }), kleur: true }], 190, { kleurDeel: 1 });
    // struik
    const st = hobbel(new T.IcosahedronGeometry(0.9, 0), 0.15); st.scale(1, 0.75, 1); st.translate(0, 0.45, 0);
    S.struik = new Soort(W, [{ geo: st, mat: std({ color: 0xffffff, flatShading: true }), kleur: true }], 120);
    // huis met puntgevel (de gevel kijkt naar de weg)
    const romp = new T.BoxGeometry(8, 1, 5.2); romp.translate(0, 0.5, 0);
    const gevelMat = std({ color: 0xffffff, map: gevelTextuur(false), emissive: 0xffffff, emissiveMap: nachtTex, emissiveIntensity: 0 });
    const punt = new T.Shape(); punt.moveTo(-2.6, 0); punt.lineTo(2.6, 0); punt.lineTo(0, 2.4); punt.closePath();
    const dak = new T.ExtrudeGeometry(punt, { depth: 8, bevelEnabled: false }); dak.rotateY(Math.PI / 2); dak.translate(-4, 0, 0);
    S.huis = new Soort(W, [{ geo: romp, mat: gevelMat, kleur: true }], 70);
    // puntgevel in de kleur van de muur, de dakvlakken donker
    S.dak = new Soort(W, [{ geo: dak, mat: [std({ color: 0xffffff }), std({ color: 0x4a4444, roughness: 0.7 })], kleur: true }], 70);
    this.gevelMat = gevelMat;
    // flatgebouw (stad bij nacht)
    const flat = new T.BoxGeometry(14, 1, 12); flat.translate(0, 0.5, 0);
    this.flatMat = std({ color: 0xffffff, map: flatTextuur(false), emissive: 0xffffff, emissiveMap: flatTextuur(true), emissiveIntensity: 0 });
    S.flat = new Soort(W, [{ geo: flat, mat: this.flatMat, kleur: true }], 40);
    // neonbalk op een dak
    const neon = new T.BoxGeometry(0.35, 0.35, 7);
    this.neonMat = new T.MeshBasicMaterial({ color: 0xffffff, fog: true }); buig(this.neonMat);
    S.neon = new Soort(W, [{ geo: neon, mat: this.neonMat, kleur: true }], 40);
    // lantaarnpaal + kop
    const paal = T.mergeGeometries([geoNaar(new T.CylinderGeometry(0.07, 0.1, 6.2, 6), 0, 3.1, 0), geoNaar(new T.BoxGeometry(1.5, 0.1, 0.1), -0.7, 6.1, 0)]);
    const kop = new T.BoxGeometry(0.6, 0.16, 0.34); kop.translate(-1.35, 6.0, 0);
    this.lampMat = std({ color: 0xf5f0e0, emissive: 0xffd9a0, emissiveIntensity: 0.0 });
    S.lantaarn = new Soort(W, [{ geo: paal, mat: lam({ color: 0x3b4148 }) }, { geo: kop, mat: this.lampMat }], 60);
    // lichtvlek op de weg onder een lantaarn (alleen 's nachts)
    const vlek = new T.PlaneGeometry(9, 9); vlek.rotateX(-Math.PI / 2); vlek.translate(0, 0.03, 0);
    this.vlekMat = buig(new T.MeshBasicMaterial({ map: vlekTextuur('rgba(255,205,140,1)'), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
    S.vlek = new Soort(W, [{ geo: vlek, mat: this.vlekMat }], 60);
    // heuvels op de achtergrond
    const heuvel = new T.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    S.heuvel = new Soort(W, [{ geo: heuvel, mat: std({ color: 0xffffff, roughness: 1 }), kleur: true }], 40);
    // tulpenveld
    const veld = new T.PlaneGeometry(34, 22); veld.rotateX(-Math.PI / 2); veld.translate(0, 0.02, 0);
    S.tulpen = new Soort(W, [{ geo: veld, mat: std({ map: tulpTextuur(), roughness: 1 }) }], 16);
    // sloot (water) en stoepen/bermen als stukken van 24 meter
    const stuk = (b) => { const g = new T.PlaneGeometry(b, 24, 1, 8); g.rotateX(-Math.PI / 2); return g; };
    this.waterTex = waterTextuur(); this.waterTex.repeat.set(2, 6);
    const waterMat = std({ color: 0x3f6f8f, roughness: 0.12, metalness: 0.2, normalMap: null, map: this.waterTex });
    S.sloot = new Soort(W, [{ geo: stuk(4), mat: waterMat }], 30);
    const tt = tegelTextuur(); tt.repeat.set(10, 75);
    const stoep = stuk(3.2); stoep.translate(0, 0.16, 0);
    S.stoep = new Soort(W, [{ geo: stoep, mat: std({ map: tt, roughness: 0.95 }) }], 40);
    const gt = grindTextuur(); gt.repeat.set(3, 18);
    const berm = stuk(3.2); berm.translate(0, 0.02, 0);
    S.grind = new Soort(W, [{ geo: berm, mat: std({ map: gt, roughness: 1 }) }], 40);
    // zee: groot vlak links, met glinsterend water
    const zee = new T.PlaneGeometry(420, 24, 1, 6); zee.rotateX(-Math.PI / 2);
    this.zeeTex = waterTextuur(); this.zeeTex.repeat.set(60, 4);
    S.zee = new Soort(W, [{ geo: zee, mat: std({ color: 0x2f6f99, roughness: 0.08, metalness: 0.3, map: this.zeeTex }) }], 30);
    const strand = new T.PlaneGeometry(14, 24, 1, 6); strand.rotateX(-Math.PI / 2); strand.translate(0, 0.01, 0);
    S.strand = new Soort(W, [{ geo: strand, mat: std({ color: 0xf0dca6, map: gt, roughness: 1 }) }], 30);
    // duinen en helmgras
    const duin = new T.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    S.duin = new Soort(W, [{ geo: duin, mat: std({ color: 0xe8d09a, roughness: 1 }) }], 40);
    const helm = T.mergeGeometries([0, 1, 2, 3, 4].map((i) => geoNaar(new T.ConeGeometry(0.06, 0.9, 3), Math.cos(i * 1.3) * 0.25, 0.45, Math.sin(i * 1.3) * 0.25, 0, 0, (i - 2) * 0.18)));
    S.helm = new Soort(W, [{ geo: helm, mat: lam({ color: 0xb9b36a }) }], 120);
    // vuurtoren
    const toren = new T.CylinderGeometry(1.1, 1.7, 16, 12, 6); toren.translate(0, 8, 0);
    const torenTex = doek(64, 256, (g, w, hh) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#f5f1e6' : '#d8343a'; g.fillRect(0, i * hh / 6, w, hh / 6); } });
    const lantaarnTop = new T.CylinderGeometry(1.0, 1.0, 1.6, 10); lantaarnTop.translate(0, 16.8, 0);
    this.vuurMat = std({ color: 0xfff1c0, emissive: 0xffe08a, emissiveIntensity: 1.2 });
    S.vuurtoren = new Soort(W, [{ geo: toren, mat: std({ map: torenTex }) }, { geo: lantaarnTop, mat: this.vuurMat }], 3);
    // windmolen: toren, kap en wieken (de wieken draaien)
    const mt = new T.CylinderGeometry(1.5, 2.6, 10, 8); mt.translate(0, 5, 0);
    const kap = new T.ConeGeometry(2.0, 2.6, 8); kap.translate(0, 11.2, 0);
    S.molen = new Soort(W, [{ geo: mt, mat: std({ color: 0x5b4a3d, flatShading: true }) }, { geo: kap, mat: std({ color: 0x2f3a33, flatShading: true }) }], 6);
    const wiek = new T.PlaneGeometry(1.5, 8.5); wiek.translate(0, 4.6, 0);
    const wieken = T.mergeGeometries([0, 1, 2, 3].map((i) => wiek.clone().rotateZ(i * Math.PI / 2)));
    wieken.rotateY(Math.PI / 2);   // de wieken kijken naar de weg (langs de x-as)
    this.wiekGeo = wieken;
    S.wiek = new Soort(W, [{ geo: wieken, mat: std({ map: wiekTextuur(), transparent: true, alphaTest: 0.3, side: T.DoubleSide, roughness: 0.9 }) }], 6);
    // hek langs de berm
    const hek = T.mergeGeometries([geoNaar(new T.BoxGeometry(0.08, 1.1, 0.08), 0, 0.55, -2), geoNaar(new T.BoxGeometry(0.08, 1.1, 0.08), 0, 0.55, 2),
      geoNaar(new T.BoxGeometry(0.05, 0.1, 4.0), 0, 0.85, 0), geoNaar(new T.BoxGeometry(0.05, 0.1, 4.0), 0, 0.45, 0)]);
    S.hek = new Soort(W, [{ geo: hek, mat: lam({ color: 0xf2ede2 }) }], 90);
    this.S = S;
  }

  // Lagen per gebied: wat staat er, hoe vaak en waar (afstand vanaf de stoeprand).
  lagen(id) {
    const B = { // groenkleuren
      boom: ['#5aa646', '#4c973c', '#6db650', '#3f8a35', '#7cbf55'], den: ['#2f6b3a', '#285e33', '#3a7a43'],
      gevel: ['#b8553f', '#e9e1cf', '#c8a172', '#8f4a3a', '#f2efe6', '#6f8fa6', '#d9c3a0'], dak: ['#3b3a3f', '#7a3426', '#2f3438']
    };
    const zw = { stoep: { soort: 'stoep', stap: 24, x: 1.6, kant: 0, vast: true } };
    switch (id) {
      case 'stad': return [zw.stoep,
        { soort: 'huis', stap: [5.6, 6.0], x: [8.5, 9.5], kant: 0, hoog: [7, 10.5], kleur: B.gevel, dak: B.dak },
        { soort: 'loofboom', stap: [11, 16], x: [4.4, 5.2], kant: 0, schaal: [0.8, 1.05], kleur: B.boom },
        { soort: 'lantaarn', stap: 22, x: 0.9, kant: 0, vast: true },
        { soort: 'heuvel', stap: [60, 90], x: [70, 140], kant: 0, schaal: [25, 45], kleur: ['#6f9f63', '#7aa86a'] }];
      case 'polder': return [
        { soort: 'grind', stap: 24, x: 1.6, kant: 0, vast: true },
        { soort: 'sloot', stap: 24, x: 5.4, kant: 0, vast: true },
        { soort: 'hek', stap: 4.2, x: 8.0, kant: 0, vast: true },
        { soort: 'tulpen', stap: [26, 40], x: [26, 32], kant: 0 },
        { soort: 'molen', stap: [70, 110], x: [30, 55], kant: 0 },
        { soort: 'loofboom', stap: [18, 34], x: [11, 18], kant: 0, schaal: [0.9, 1.3], kleur: B.boom },
        { soort: 'struik', stap: [9, 15], x: [9, 12], kant: 0, schaal: [0.8, 1.3], kleur: B.boom },
        { soort: 'heuvel', stap: [90, 140], x: [110, 170], kant: 0, schaal: [20, 32], kleur: ['#7cae6a'] }];
      case 'bos': return [
        { soort: 'grind', stap: 24, x: 1.6, kant: 0, vast: true },
        { soort: 'den', stap: [2.4, 4.2], x: [4.5, 9], kant: 0, schaal: [0.9, 1.5], kleur: B.den },
        { soort: 'den', stap: [3, 5], x: [10, 28], kant: 0, schaal: [1.1, 1.9], kleur: B.den },
        { soort: 'loofboom', stap: [6, 11], x: [6, 20], kant: 0, schaal: [1, 1.4], kleur: B.boom },
        { soort: 'struik', stap: [3, 6], x: [3.3, 6], kant: 0, schaal: [0.6, 1.1], kleur: ['#3f7d34', '#4f8f3c'] },
        { soort: 'heuvel', stap: [50, 80], x: [60, 120], kant: 0, schaal: [30, 50], kleur: ['#3f6e3c', '#4a7a44'] }];
      case 'kust': return [
        { soort: 'grind', stap: 24, x: 1.6, kant: 0, vast: true },
        { soort: 'strand', stap: 24, x: 10.2, kant: -1, vast: true },
        { soort: 'zee', stap: 24, x: 227, kant: -1, vast: true },
        { soort: 'duin', stap: [12, 20], x: [9, 26], kant: 1, schaal: [7, 13] },
        { soort: 'helm', stap: [2, 4], x: [3.5, 12], kant: 1, schaal: [0.8, 1.4] },
        { soort: 'helm', stap: [3, 6], x: [3.5, 5.5], kant: -1, schaal: [0.8, 1.2] },
        { soort: 'vuurtoren', stap: [180, 260], x: [32, 40], kant: 1 },
        { soort: 'hek', stap: 4.2, x: 3.2, kant: -1, vast: true }];
      case 'nacht': return [zw.stoep,
        { soort: 'flat', stap: [13, 17], x: [12, 16], kant: 0, hoog: [14, 34], kleur: ['#5b5f73', '#6c6b7f', '#4f5a6b', '#776f86'] },
        { soort: 'lantaarn', stap: 18, x: 0.9, kant: 0, vast: true },
        { soort: 'loofboom', stap: [14, 22], x: [4.4, 5.2], kant: 0, schaal: [0.8, 1.0], kleur: ['#2e5a35', '#34653c'] }];
    }
    return [];
  }

  // Maak nieuw decor tot aan de horizon. d = afstand in meters vanaf de start.
  vulDecor(dM) {
    const z = ZONES[this.zoneDoel];
    if (this.cursorZone !== z.id) {
      // nieuw gebied: begin de lagen vanaf de horizon (wat er al staat blijft staan)
      const start = this.cursorZone ? dM + VOOR - 4 : dM - ACHTER;
      this.cursorZone = z.id; this.huidigeLagen = this.lagen(z.id).map((l) => Object.assign({}, l, { volgende: [start, start] }));
      for (const l of this.huidigeLagen) if (l.vast) { const s = Math.ceil(start / l.stap) * l.stap; l.volgende = [s, s]; }
    }
    const tot = dM + VOOR;
    for (const l of this.huidigeLagen) {
      for (const kant of (l.kant ? [l.kant] : [-1, 1])) {
        const ki = kant < 0 ? 0 : 1;
        while (l.volgende[ki] < tot) {
          const d = l.volgende[ki];
          const x = kant * (this.rand + (Array.isArray(l.x) ? rnd(l.x[0], l.x[1]) : l.x));
          const it = { d, x, soort: l.soort, kant, ry: 0, s: 1, sy: 1 };
          if (l.schaal) it.s = it.sy = rnd(l.schaal[0], l.schaal[1]);
          if (l.hoog) it.sy = rnd(l.hoog[0], l.hoog[1]);
          if (l.kleur) it.kleur = kleur(kies(l.kleur));
          if (l.dak) it.kleur2 = kleur(kies(l.dak));
          if (l.soort === 'loofboom' || l.soort === 'den' || l.soort === 'struik' || l.soort === 'helm' || l.soort === 'duin') it.ry = rnd(0, 6.28);
          if (l.soort === 'huis' || l.soort === 'flat') it.ry = 0;
          if (l.soort === 'molen') it.fase = rnd(0, 6.28);
          if (l.soort === 'flat') it.neon = Math.random() < 0.5 ? kleur(kies(['#ff3ea5', '#36e0ff', '#b46bff', '#ffd23a'])) : null;
          this.items.push(it);
          l.volgende[ki] += Array.isArray(l.stap) ? rnd(l.stap[0], l.stap[1]) : l.stap;
        }
      }
    }
    // weg met wat achter de camera ligt
    if (this.items.length > 1200 || (this.tijd % 1) < 0.02) this.items = this.items.filter((it) => it.d > dM - ACHTER - 30);
  }

  // Zet de lantaarns en het andere decor neer, relatief aan de speler.
  // vrij = { kant, d0, d1 } (meters): daar staat het tankstation, dus geen bomen, huizen, hekken of lantaarns.
  tekenDecor(dM, dt) {
    const S = this.S, vrij = this.vrij;
    for (const k in S) S[k].begin();
    const nacht = this.palet.nacht;
    for (const it of this.items) {
      const z = -(it.d - dM);
      if (z > ACHTER + 12 || z < -VOOR - 20) continue;
      if (vrij && it.kant === vrij.kant && Math.abs(it.x) < 45 && !GROND[it.soort]) {
        const lang = it.soort === 'sloot' ? 24 : 0;   // de sloot ligt in stukken van 24 meter
        if (it.d + lang > vrij.d0 && it.d < vrij.d1) continue;
      }
      switch (it.soort) {
        case 'huis': {
          const h = it.sy, x = it.x + (it.kant > 0 ? 4 : -4);
          S.huis.zet(x, 0, z, 0, 1, h, 1, it.kleur);
          S.dak.zet(x, h, z, 0, 1, 1, 1, it.kleur);
          break;
        }
        case 'flat': S.flat.zet(it.x + (it.kant > 0 ? 7 : -7), 0, z, 0, 1, it.sy, 1, it.kleur);
          if (it.neon && nacht > 0.3) S.neon.zet(it.x + (it.kant > 0 ? 0.3 : -0.3), it.sy + 0.4, z, 0, 1, 1, 1, it.neon);
          break;
        case 'lantaarn': {
          const ry = it.kant > 0 ? 0 : Math.PI;   // de arm wijst naar de weg
          S.lantaarn.zet(it.x, 0, z, ry, 1, 1, 1);
          if (nacht > 0.05) S.vlek.zet(it.x - it.kant * 1.6, 0, z, 0, 1, 1, 1);
          break;
        }
        case 'stoep': case 'grind': S[it.soort].zet(it.x, 0, z - 12, 0, 1, 1, 1); break;
        case 'sloot': case 'strand': S[it.soort].zet(it.x, 0, z - 12, 0, 1, 1, 1); break;
        case 'zee': S.zee.zet(it.x, 0.02, z - 12, 0, 1, 1, 1); break;
        case 'hek': S.hek.zet(it.x, 0, z, 0, 1, 1, 1); break;
        case 'heuvel': S.heuvel.zet(it.x + it.kant * it.s * 0.6, -it.s * 0.15, z, 0, it.s * 1.6, it.s * 0.55, it.s, it.kleur); break;
        case 'duin': S.duin.zet(it.x + it.kant * it.s * 0.4, -it.s * 0.18, z, it.ry, it.s * 1.4, it.s * 0.42, it.s, null); break;
        case 'tulpen': S.tulpen.zet(it.x + it.kant * 17, 0, z, 0, 1, 1, 1); break;
        case 'molen': {
          S.molen.zet(it.x, 0, z, 0, 1, 1, 1);
          it.fase += dt * 0.9;
          // de wieken hangen voor de kap, aan de kant van de weg
          S.wiek.e.set(it.fase, 0, 0); S.wiek.q.setFromEuler(S.wiek.e);
          S.wiek.p.set(it.x - it.kant * 2.3, 11.2, z); S.wiek.s.set(1, 1, 1);
          S.wiek.m.compose(S.wiek.p, S.wiek.q, S.wiek.s);
          if (S.wiek.n < S.wiek.max) { S.wiek.delen[0].setMatrixAt(S.wiek.n, S.wiek.m); S.wiek.n++; }
          break;
        }
        default: S[it.soort].zet(it.x, 0, z, it.ry, it.s, it.sy, it.s, it.kleur);
      }
    }
    for (const k in S) S[k].eind();
  }

  // ---- licht en lucht ----
  pasPaletToe(p) {
    this.lucht.material.uniforms.uTop.value.copy(p.top);
    this.lucht.material.uniforms.uHorizon.value.copy(p.horizon);
    this.lucht.material.uniforms.uOnder.value.copy(p.onder);
    this.lucht.material.uniforms.uZon.value.copy(p.zon);
    this.lucht.material.uniforms.uZonKleur.value.copy(p.zonKleur);
    this.lucht.material.uniforms.uSchijf.value = p.zonSchijf;
    this.lucht.material.uniforms.uNacht.value = p.nacht;
    this.hemi.color.copy(p.hemiLucht); this.hemi.groundColor.copy(p.hemiGrond); this.hemi.intensity = p.hemiSterkte;
    this.zon.color.copy(p.zonKleur); this.zon.intensity = p.zonSterkte;
    this.zon.position.copy(p.zon).multiplyScalar(60); this.zon.target.position.set(0, 0, 0);
    this.scene.fog.color.copy(p.nevel); this.scene.fog.near = p.nevelNa; this.scene.fog.far = p.nevelVer;
    this.grondMat.color.copy(p.grond);
    const n = p.nacht;
    this.lampMat.emissiveIntensity = n * 3.2;
    this.vlekMat.opacity = n * 0.75;
    this.gevelMat.emissiveIntensity = n * 1.3;
    this.flatMat.emissiveIntensity = n * 1.6;
    this.neonMat.color.setScalar(1 + n * 2);
    this.wegMat.roughness = 0.9 - n * 0.35;
    for (const w of this.wolken) w.material.opacity = 0.85 * (1 - n * 0.85);
  }

  zetZone(nr) {
    const doel = ((nr % ZONES.length) + ZONES.length) % ZONES.length;
    if (doel === this.zoneDoel) return;
    this.zoneDoel = doel; this.paletVan = this.palet; this.paletNaar = this.leesPalet(ZONES[doel]); this.mix = 0;
  }
  // direct, zonder overgang (bij een nieuw spel)
  zetZoneMeteen(nr) {
    this.zoneDoel = ((nr % ZONES.length) + ZONES.length) % ZONES.length; this.zone = this.zoneDoel;
    this.palet = this.leesPalet(ZONES[this.zoneDoel]); this.paletNaar = this.palet; this.mix = 1;
    this.pasPaletToe(this.palet); this.cursorZone = null; this.items = [];
  }

  update(dt, dM, camera) {
    this.tijd += dt;
    if (this.mix < 1) {
      this.mix = Math.min(1, this.mix + dt / 3.5);
      const t = this.mix * this.mix * (3 - 2 * this.mix);
      this.palet = this.mengPalet(this.paletVan, this.paletNaar, t);
      this.pasPaletToe(this.palet);
      if (this.mix >= 1) this.zone = this.zoneDoel;
    }
    this.lucht.material.uniforms.uTijd.value = this.tijd;
    // texturen meeschuiven
    const m = dM;
    for (const s of this.scroll) s.tex.offset.y = (m * s.perM) % 1;
    this.waterTex.offset.x = (this.tijd * 0.02) % 1; this.zeeTex.offset.x = (this.tijd * 0.012) % 1; this.zeeTex.offset.y = (m / 24 * 4) % 1;
    // lucht, band en wolken bewegen met de camera mee
    this.lucht.position.copy(camera.position);
    const huidig = ZONES[this.zoneDoel].band, vorig = ZONES[this.zone].band;
    for (const k in this.banden) {
      const b = this.banden[k], doel = k === huidig ? 1 : 0;
      b.material.opacity += (doel - b.material.opacity) * Math.min(1, dt * 1.2);
      if (k === vorig && this.mix < 1) b.material.opacity = Math.max(b.material.opacity, 1 - this.mix);
      b.visible = b.material.opacity > 0.01;
      b.position.x = camera.position.x; b.position.z = camera.position.z;
      const kl = this.palet.nevel; b.material.color.copy(kl).lerp(new T.Color(1, 1, 1), 0.55);
    }
    for (const w of this.wolken) {
      const u = w.userData; u.hoek += u.snel * dt;
      w.position.set(camera.position.x + Math.sin(u.hoek) * u.afstand, u.hoogte, camera.position.z - Math.cos(u.hoek) * u.afstand);
      w.lookAt(camera.position);
    }
    this.vulDecor(m);
    this.tekenDecor(m, dt);
  }
}
