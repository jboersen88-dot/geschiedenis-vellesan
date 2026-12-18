// Poederrit 2.0 · de berg. Eén hoogtefunctie voor beeld én beweging.
// Bergafwaarts is -z (s = -z), rechts is +x, 1 eenheid = 1 meter.

import {
  createNoise2D, BufferGeometry, BufferAttribute, Mesh, MeshStandardMaterial, MeshLambertMaterial,
  Vector2, Vector3, Color, TextureLoader, RepeatWrapping, SRGBColorSpace, LinearMipmapLinearFilter
} from './motor.js?v=20261218a';
import { ZON } from './omgeving.js?v=20261218a';

// ---------- toeval dat elke keer hetzelfde is ----------
export function zaadRng(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export function hash(i, zaad) {
  let h = Math.imul((i | 0) ^ Math.imul(zaad, 0x9E3779B1), 0x27d4eb2d);
  h ^= h >>> 15; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function hash2(i, j, zaad) { return hash(Math.imul(i | 0, 73856093) ^ Math.imul(j | 0, 19349663), zaad); }
const glad = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

const ruis1 = createNoise2D(zaadRng(1101));
const ruis2 = createNoise2D(zaadRng(2203));
const ruis3 = createNoise2D(zaadRng(3307));
const ruis4 = createNoise2D(zaadRng(4409));
const ruis5 = createNoise2D(zaadRng(5501));
export { ruis5 as ruisBos };

// ---------- vorm van de berg ----------
const B0 = 53 + 12.6 * Math.cos(2);
// Lengteprofiel: gemiddeld 30 cm daling per meter, afwisselend steiler en vlakker.
export function basis(s) { return -0.30 * s + 53 * Math.cos(s / 530) + 12.6 * Math.cos(s / 210 + 2) - B0; }
// Het dal slingert zachtjes heen en weer.
const M0 = Math.sin(1.7);
export function midden(s) { return 170 * Math.sin(s / 1150) + 65 * (Math.sin(s / 430 + 1.7) - M0); }
// Halve breedte van het dal tot de bergwand. Joost (18 dec): breder, verder naar links en rechts (was 320).
export function breedte(s) { return 400 + 55 * ruis1(s / 900, 7.7); }

// Plateaus met een rand: natuurlijke drops van 5 tot 13 meter.
const CEL = 380;
const plCache = new Map();
function plateauVan(i) {
  let p = plCache.get(i);
  if (p) return p;
  if (plCache.size > 400) plCache.clear();
  const D = 5 + 8 * hash(i, 912);
  const sc = i * CEL + 130 + 200 * hash(i, 914);
  const L = 60 + 4 * D;
  p = {
    aan: i >= 1 && hash(i, 911) < 0.62,
    D, sc, s0: sc - L,
    b: 45 + 90 * hash(i, 913),
    x: midden(sc) + (hash(i, 915) - 0.5) * 1.0 * breedte(sc),
  };
  plCache.set(i, p);
  return p;
}
function plateau(s, x) {
  const p = plateauVan(Math.floor(s / CEL));
  if (!p.aan || s < p.s0 || s > p.sc + 3.5) return 0;
  const lat = Math.abs(x - p.x) - p.b;
  if (lat > 22) return 0;
  const wLat = lat <= 0 ? 1 : 1 - glad(lat / 22);
  let v;
  if (s <= p.sc) { const u = (s - p.s0) / (p.sc - p.s0); v = u * u; }
  else { const u = (s - p.sc) / 3.5; v = 1 - u * u * (3 - 2 * u); }
  return p.D * v * wLat;
}
export function plateauInfo(s) { return plateauVan(Math.floor(s / CEL)); }

// Grote heuvels om overheen te knallen.
const HCEL = 600;
const hvCache = new Map();
function heuvelVan(i) {
  let h = hvCache.get(i);
  if (h) return h;
  if (hvCache.size > 400) hvCache.clear();
  const s = i * HCEL + 150 + 300 * hash(i, 712);
  h = {
    aan: i >= 1 && hash(i, 711) < 0.45,
    A: 10 + 14 * hash(i, 713),
    R: 120 + 110 * hash(i, 714),
    s, x: midden(s) + (hash(i, 715) - 0.5) * 1.0 * breedte(s),
  };
  hvCache.set(i, h);
  return h;
}
function heuvels(s, x) {
  const i0 = Math.floor(s / HCEL);
  let tot = 0;
  for (let i = i0 - 1; i <= i0 + 1; i++) {
    const h = heuvelVan(i);
    if (!h.aan) continue;
    const ds = s - h.s, dx = x - h.x;
    const q2 = (ds * ds + dx * dx) / (h.R * h.R);
    if (q2 < 1) { const t = 1 - q2; tot += h.A * t * t; }
  }
  return tot;
}

// Extra hoogte van gebouwde dingen (schansen, pipes); dingen.js vult dit.
export const extraHoogte = { lijst: [], bij(x, z) { let t = 0; for (const f of this.lijst) t += f(x, z); return t; } };

// De hoogte van de berg. Beeld en botsing gebruiken precies deze functie.
export function hoogte(x, z) {
  const s = -z;
  const d = x - midden(s);
  const e = Math.abs(d) - breedte(s);
  let wand = 0;
  if (e > -380) {
    const es = e > 600 ? e : 30 * Math.log1p(Math.exp(e / 30));
    const w0 = 0.0006 * es * es + 0.08 * es;
    wand = 1400 * (1 - Math.exp(-w0 / 1400));
    if (e > -60) {
      const nr = ruis2(x / 380, z / 380);
      const rr = 1 - Math.sqrt(nr * nr + 0.035);
      wand += rr * rr * 160 * glad((e + 60) / 560);
      if (e > 300) {
        // grote toppen verder weg
        const nr2 = ruis4(x / 1500 + 40, z / 1500);
        const rr2 = 1 - Math.sqrt(nr2 * nr2 + 0.02);
        wand += rr2 * rr2 * rr2 * 900 * glad((e - 300) / 1600);
      }
    }
  }
  const bin = 10 * ruis1(x / 300, z / 300)
    + 3.2 * ruis3(x / 150, z / 75)
    + 1.1 * ruis4(x / 33, z / 33)
    + 0.28 * ruis2(x / 12 + 50, z / 12);
  return basis(s) + wand + bin + plateau(s, x) + heuvels(s, x);
}

// Hoogte met extra dingen erbij (voor de rijder).
export function grond(x, z) { return hoogte(x, z) + (extraHoogte.lijst.length ? extraHoogte.bij(x, z) : 0); }

// Helling (gradiënt) van de grond.
export function helling(x, z, uit) {
  const e = 0.35;
  uit.x = (grond(x + e, z) - grond(x - e, z)) / (2 * e);
  uit.y = (grond(x, z + e) - grond(x, z - e)) / (2 * e);
  return uit;
}

// ---------- sneeuw en rots ----------
// Laadt de texturen en wacht tot ze er echt zijn (anders is de sneeuw donker).
export async function laadTexturen(renderer) {
  const l = new TextureLoader();
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const zet = (t, srgb) => {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = aniso;
    t.minFilter = LinearMipmapLinearFilter;
    if (srgb) t.colorSpace = SRGBColorSpace;
    return t;
  };
  const [sneeuwN, rots] = await Promise.all([
    l.loadAsync('tex/sneeuw-normaal.jpg'),
    l.loadAsync('tex/rots.jpg'),
  ]);
  return { sneeuwN: zet(sneeuwN, false), rots: zet(rots, true) };
}

export const SNEEUW_TEGEL = 4.0;

// opties.geenRots: alleen sneeuw, ook op steile kanten (voor schansen en bulten)
export function maakSneeuwMateriaal(tex, zonKleur, opties = {}) {
  const ns = opties.normaal ?? 0.55;
  const m = new MeshStandardMaterial({
    color: new Color(0.93, 0.955, 0.99),
    roughness: 0.74, metalness: 0,
    normalMap: tex.sneeuwN, normalScale: new Vector2(ns, ns),
  });
  if (opties.geenRots) m.defines = { GEEN_ROTS: '' };
  const zonI = zonKleur.r * 0.2126 + zonKleur.g * 0.7152 + zonKleur.b * 0.0722;
  m.userData.rimpel = { value: 0.5 };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRots = { value: tex.rots };
    sh.uniforms.uZon = { value: ZON };
    sh.uniforms.uZonI = { value: zonI };
    sh.uniforms.uRimpel = m.userData.rimpel;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;')
      .replace('#include <fog_vertex>', `#include <fog_vertex>
	vWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
	vWNrm = normalize( mat3( modelMatrix ) * objectNormal );`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uRots;
uniform vec3 uZon;
uniform float uZonI;
uniform float uRimpel;
varying vec3 vWPos;
varying vec3 vWNrm;
float hash13( vec3 p3 ) { p3 = fract( p3 * 0.1031 ); p3 += dot( p3, p3.zyx + 31.32 ); return fract( ( p3.x + p3.y ) * p3.z ); }
// afgeleiden komen van buiten de if, anders kiest de GPU de verkeerde mipmap
vec3 drieVlak( sampler2D t, vec3 p, vec3 n, float sc, vec3 dx, vec3 dy ) {
	vec3 w = pow( abs( n ), vec3( 4.0 ) ); w /= ( w.x + w.y + w.z );
	return textureGrad( t, p.zy * sc, dx.zy * sc, dy.zy * sc ).rgb * w.x
		+ textureGrad( t, p.xz * sc, dx.xz * sc, dy.xz * sc ).rgb * w.y
		+ textureGrad( t, p.xy * sc, dx.xy * sc, dy.xy * sc ).rgb * w.z;
}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
	vec3 wn = normalize( vWNrm );
	float steil = 1.0 - wn.y;
	float rotsW = 0.0;
	vec3 wdx = dFdx( vWPos ), wdy = dFdy( vWPos );
	#ifndef GEEN_ROTS
	if ( steil > 0.22 ) {
		float rVer = smoothstep( 50.0, 220.0, length( cameraPosition - vWPos ) );
		vec3 rk = mix( drieVlak( uRots, vWPos, wn, 0.11, wdx, wdy ), drieVlak( uRots, vWPos, wn, 0.016, wdx, wdy ), rVer );
		float rl = dot( rk, vec3( 0.3333 ) );
		rotsW = smoothstep( 0.3, 0.58, steil + ( rl - 0.3 ) * 0.5 );
		vec3 rotsKleur = mix( vec3( rl ), rk, 0.3 ) * vec3( 0.74, 0.79, 0.88 ) * 1.05;
		diffuseColor.rgb = mix( diffuseColor.rgb, rotsKleur, rotsW );
	}
	#endif`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
	roughnessFactor = mix( roughnessFactor, 0.93, rotsW );`)
      .replace('#include <normal_fragment_maps>', `#ifdef USE_NORMALMAP_TANGENTSPACE
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	vec3 mapN2 = texture2D( normalMap, vNormalMapUv * 0.17 + vec2( 0.37, 0.71 ) ).xyz * 2.0 - 1.0;
	// ver weg geen normaalkaart: dat geeft moiré
	float nVer = 1.0 - smoothstep( 35.0, 140.0, length( cameraPosition - vWPos ) );
	vec2 nxy = ( mapN.xy * normalScale * nVer + mapN2.xy * uRimpel * ( 1.0 - smoothstep( 90.0, 260.0, length( cameraPosition - vWPos ) ) ) ) * ( 1.0 - rotsW * 0.8 );
	normal = normalize( tbn * normalize( vec3( nxy, 1.0 ) ) );
#endif`)
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
	float zonZicht = 1.0;
	#if NUM_DIR_LIGHTS > 0
		zonZicht = clamp( dot( directLight.color, vec3( 0.2126, 0.7152, 0.0722 ) ) / uZonI, 0.0, 1.0 );
	#endif`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
	{
		vec3 gV = cameraPosition - vWPos;
		float gd = length( gV );
		float gFade = ( 1.0 - smoothstep( 4.0, 24.0, gd ) ) * ( 1.0 - rotsW ) * zonZicht;
		if ( gFade > 0.001 ) {
			vec3 gq = vWPos * 30.0;
			vec3 gp = floor( gq );
			float h1 = hash13( gp ), h2 = hash13( gp + 19.19 ), h3 = hash13( gp + 47.47 );
			// alleen een klein puntje in het hokje licht op
			vec3 pt = vec3( h2, h3, h1 ) * 0.6 + 0.2;
			float rond = 1.0 - smoothstep( 0.05, 0.16, length( fract( gq ) - pt ) );
			vec3 fn = normalize( wn + vec3( h1 - 0.5, 0.0, h2 - 0.5 ) * 1.4 );
			vec3 H = normalize( gV / gd + uZon );
			float sp = pow( max( dot( fn, H ), 0.0 ), 700.0 ) * step( 0.72, h3 ) * rond;
			totalEmissiveRadiance += vec3( 1.0, 0.97, 0.93 ) * sp * 40.0 * gFade;
		}
	}`);
  };
  m.customProgramCacheKey = () => 'sneeuw-v1' + (opties.geenRots ? '-gr' : '') + (globalThis.__dbgSneeuw || '');
  if (globalThis.__dbgSneeuw) {
    const oud = m.onBeforeCompile;
    m.onBeforeCompile = (sh) => { oud(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + globalThis.__dbgSneeuw); };
  }
  return m;
}

// ---------- brokken terrein met detailniveaus ----------
export const BROK = 256;
const STAP = [2, 4, 8, 16];

// In stapjes, zodat het spel niet hapert: na elke paar rijen even terug naar het spel.
function* bouwBrokStappen(cx, cz, lod) {
  const sp = STAP[lod];
  const n = BROK / sp;            // cellen per zijde
  const nv = n + 1;               // punten per zijde
  const nb = n + 3;               // met rand voor de normalen
  const x0 = cx * BROK, z0 = cz * BROK;
  const hs = new Float32Array(nb * nb);
  let hMin = Infinity, hMax = -Infinity;
  for (let j = 0; j < nb; j++) {
    const z = z0 + (j - 1) * sp;
    for (let i = 0; i < nb; i++) {
      const h = hoogte(x0 + (i - 1) * sp, z);
      hs[j * nb + i] = h;
      if (h < hMin) hMin = h;
      if (h > hMax) hMax = h;
    }
    if ((j & 15) === 15) yield;
  }
  const y0 = Math.round((hMin + hMax) / 2);
  const rok = 2 + sp * 1.5;       // diepte van de rok tegen naden
  const nRand = 4 * nv;
  const totaal = nv * nv + nRand;
  const pos = new Float32Array(totaal * 3);
  const nrm = new Float32Array(totaal * 3);
  const uv = new Float32Array(totaal * 2);
  let k = 0;
  const zetPunt = (i, j, omlaag) => {
    const h = hs[(j + 1) * nb + (i + 1)];
    const hl = hs[(j + 1) * nb + i], hr = hs[(j + 1) * nb + i + 2];
    const hd = hs[j * nb + i + 1], hu = hs[(j + 2) * nb + i + 1];
    let nx = hl - hr, ny = 2 * sp, nz = hd - hu;
    const l = Math.hypot(nx, ny, nz);
    nx /= l; ny /= l; nz /= l;
    pos[k * 3] = i * sp; pos[k * 3 + 1] = h - y0 - (omlaag ? rok : 0); pos[k * 3 + 2] = j * sp;
    nrm[k * 3] = nx; nrm[k * 3 + 1] = ny; nrm[k * 3 + 2] = nz;
    uv[k * 2] = (x0 + i * sp) / SNEEUW_TEGEL; uv[k * 2 + 1] = (z0 + j * sp) / SNEEUW_TEGEL;
    k++;
  };
  for (let j = 0; j < nv; j++) { for (let i = 0; i < nv; i++) zetPunt(i, j, false); if ((j & 31) === 31) yield; }
  // rokpunten: onder, rechts, boven, links
  const rokStart = k;
  for (let i = 0; i < nv; i++) zetPunt(i, 0, true);
  for (let j = 0; j < nv; j++) zetPunt(n, j, true);
  for (let i = 0; i < nv; i++) zetPunt(i, n, true);
  for (let j = 0; j < nv; j++) zetPunt(0, j, true);

  const idx = new Uint16Array(n * n * 6 + 4 * n * 6);
  let q = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = j * nv + i, b = a + 1, c = a + nv, d = c + 1;
      // afwisselende diagonaal geeft een rustiger oppervlak
      if ((i + j) & 1) { idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d; }
      else { idx[q++] = a; idx[q++] = c; idx[q++] = d; idx[q++] = a; idx[q++] = d; idx[q++] = b; }
    }
  }
  const rand = (top, rk, omgekeerd) => {
    for (let t = 0; t < n; t++) {
      const a = top(t), b = top(t + 1), c = rk + t, d = rk + t + 1;
      if (omgekeerd) { idx[q++] = a; idx[q++] = b; idx[q++] = c; idx[q++] = b; idx[q++] = d; idx[q++] = c; }
      else { idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d; }
    }
  };
  // de rok moet naar buiten kijken
  rand((t) => t, rokStart, true);                           // z = z0
  rand((t) => t * nv + n, rokStart + nv, true);             // x = x0 + BROK
  rand((t) => n * nv + t, rokStart + 2 * nv, false);        // z = z0 + BROK
  rand((t) => t * nv, rokStart + 3 * nv, false);            // x = x0
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('normal', new BufferAttribute(nrm, 3));
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  g.setIndex(new BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return { g, y0 };
}
export function bouwBrok(cx, cz, lod) {
  const it = bouwBrokStappen(cx, cz, lod);
  let r = it.next();
  while (!r.done) r = it.next();
  return r.value;
}

export class Terrein {
  constructor(scene, materiaal, niveau) {
    this.scene = scene;
    this.mat = materiaal;
    this.zicht = niveau.zicht;
    this.brokken = new Map();       // sleutel -> { cx, cz, lod, mesh, wens }
    this.wachtrij = [];
  }

  static sleutel(cx, cz) { return cx + ',' + cz; }

  lodVoor(afstand) { return afstand < 330 ? 0 : afstand < 760 ? 1 : afstand < 1500 ? 2 : 3; }

  // Bepaal welke brokken nodig zijn rond positie p (rijrichting bergaf).
  plan(p) {
    const voor = this.zicht, achter = 420, opzij = Math.min(1500, this.zicht * 0.62);
    const cz0 = Math.floor((p.z - voor) / BROK), cz1 = Math.floor((p.z + achter) / BROK);
    const cx0 = Math.floor((p.x - opzij) / BROK), cx1 = Math.floor((p.x + opzij) / BROK);
    const nodig = new Set();
    this.wachtrij.length = 0;
    for (let cz = cz0; cz <= cz1; cz++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const k = Terrein.sleutel(cx, cz);
        nodig.add(k);
        const mx = Math.max(cx * BROK, Math.min(p.x, cx * BROK + BROK));
        const mz = Math.max(cz * BROK, Math.min(p.z, cz * BROK + BROK));
        const af = Math.hypot(mx - p.x, mz - p.z);
        const lod = this.lodVoor(af);
        let b = this.brokken.get(k);
        if (!b) { b = { cx, cz, lod: -1, mesh: null }; this.brokken.set(k, b); }
        b.wens = lod;
        if (b.lod !== lod) this.wachtrij.push({ b, af, lod });
      }
    }
    for (const [k, b] of this.brokken) {
      if (!nodig.has(k)) {
        if (b.mesh) { this.scene.remove(b.mesh); b.mesh.geometry.dispose(); }
        this.brokken.delete(k);
      }
    }
    // dichtbij en grover-dan-nodig eerst
    this.wachtrij.sort((a, c) => (a.b.lod < 0 ? -1e6 : 0) + a.af - ((c.b.lod < 0 ? -1e6 : 0) + c.af));
  }

  // Bouw brokken binnen het tijdsbudget (ms). Een groot brok wordt over een paar frames verdeeld.
  werk(budget) {
    const t0 = performance.now();
    do {
      if (!this.taak) {
        if (!this.wachtrij.length) break;
        const { b, lod } = this.wachtrij.shift();
        if (this.brokken.get(Terrein.sleutel(b.cx, b.cz)) !== b || b.lod === lod) continue;
        this.taak = { b, lod, it: bouwBrokStappen(b.cx, b.cz, lod) };
      }
      const r = this.taak.it.next();
      if (!r.done) continue;
      const { b, lod } = this.taak;
      this.taak = null;
      const { g, y0 } = r.value;
      if (this.brokken.get(Terrein.sleutel(b.cx, b.cz)) !== b) { g.dispose(); continue; }
      if (b.mesh) { b.mesh.geometry.dispose(); b.mesh.geometry = g; }
      else {
        b.mesh = new Mesh(g, this.mat);
        b.mesh.receiveShadow = true;
        b.mesh.matrixAutoUpdate = false;
        this.scene.add(b.mesh);
      }
      b.mesh.position.set(b.cx * BROK, y0, b.cz * BROK);
      b.mesh.updateMatrix();
      b.mesh.castShadow = lod === 0;
      b.lod = lod;
    } while (performance.now() - t0 < budget);
    return this.wachtrij.length + (this.taak ? 1 : 0);
  }

  klaar() { return this.wachtrij.length === 0 && !this.taak; }

  // Is het brok onder dit punt al gebouwd met genoeg detail?
  heeft(x, z, lodMax = 1) {
    const b = this.brokken.get(Terrein.sleutel(Math.floor(x / BROK), Math.floor(z / BROK)));
    return !!(b && b.mesh && b.lod >= 0 && b.lod <= lodMax);
  }
}

// ---------- verre bergen: een grof poolrooster met dezelfde hoogtefunctie ----------
// Eén mesh rond de camera, van 1,1 tot ruim 9 km. Wordt opnieuw gebouwd als je ver genoeg bent gereden.
export class VerTerrein {
  constructor(scene, materiaal) {
    this.hoeken = 112; this.ringen = 30;
    this.rMin = 1100; this.rMax = 9500;
    const nv = this.hoeken * this.ringen;
    this.pos = new Float32Array(nv * 3);
    this.nrm = new Float32Array(nv * 3);
    this.uv = new Float32Array(nv * 2);
    const idx = [];
    for (let j = 0; j < this.ringen - 1; j++) {
      for (let i = 0; i < this.hoeken; i++) {
        const i2 = (i + 1) % this.hoeken;
        const a = j * this.hoeken + i, b = j * this.hoeken + i2, c = a + this.hoeken, d = b + this.hoeken;
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new BufferAttribute(this.nrm, 3));
    g.setAttribute('uv', new BufferAttribute(this.uv, 2));
    g.setIndex(idx);
    this.g = g;
    this.mesh = new Mesh(g, materiaal);
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.receiveShadow = false;
    scene.add(this.mesh);
    this.midden = null;
  }

  straal(j) { return this.rMin * Math.pow(this.rMax / this.rMin, j / (this.ringen - 1)); }

  // In één keer (bij het laden).
  bijwerken(p) {
    const it = this.stappen(p);
    while (!it.next().done);
    this.taak = null;
  }

  // Elke frame een beetje, als je ver genoeg bent gereden.
  werk(p, budget = 1.5) {
    if (!this.taak) {
      if (this.midden && Math.hypot(p.x - this.midden.x, p.z - this.midden.z) < 450) return;
      this.taak = this.stappen(p);
    }
    const t0 = performance.now();
    while (performance.now() - t0 < budget) { if (this.taak.next().done) { this.taak = null; break; } }
  }

  *stappen(p) {
    const cx = Math.round(p.x / 64) * 64, cz = Math.round(p.z / 64) * 64;
    const cy = Math.round(hoogte(cx, cz));
    const pos = this.pos2 || (this.pos2 = new Float32Array(this.pos.length));
    const nrm = this.nrm2 || (this.nrm2 = new Float32Array(this.nrm.length));
    const uv = this.uv2 || (this.uv2 = new Float32Array(this.uv.length));
    let k = 0;
    for (let j = 0; j < this.ringen; j++) {
      const r = this.straal(j);
      const e = r * 0.03 + 4;          // stapgrootte voor de normaal
      const zak = 3 + r * 0.0045;      // net onder het fijne terrein
      for (let i = 0; i < this.hoeken; i++) {
        const a = (i / this.hoeken) * Math.PI * 2;
        const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
        const h = hoogte(x, z);
        const hx = hoogte(x + e, z) - hoogte(x - e, z), hz = hoogte(x, z + e) - hoogte(x, z - e);
        let nx = -hx, ny = 2 * e, nz = -hz;
        const l = Math.hypot(nx, ny, nz);
        pos[k * 3] = x - cx; pos[k * 3 + 1] = h - cy - zak; pos[k * 3 + 2] = z - cz;
        nrm[k * 3] = nx / l; nrm[k * 3 + 1] = ny / l; nrm[k * 3 + 2] = nz / l;
        uv[k * 2] = x / SNEEUW_TEGEL; uv[k * 2 + 1] = z / SNEEUW_TEGEL;
        k++;
      }
      if (j % 3 === 2) yield;
    }
    this.pos.set(pos); this.nrm.set(nrm); this.uv.set(uv);
    this.midden = { x: cx, z: cz };
    this.g.attributes.position.needsUpdate = true;
    this.g.attributes.normal.needsUpdate = true;
    this.g.attributes.uv.needsUpdate = true;
    this.mesh.position.set(cx, cy, cz);
    this.mesh.updateMatrix();
  }
}
