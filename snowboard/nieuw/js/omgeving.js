// Poederrit 2.0 · omgeving: renderer, lucht, zon, schaduw, nevel en nabewerking.
// Alles in meters. Bergafwaarts is -z, rechts is +x.

import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Vector3, DirectionalLight,
  FogExp2, PMREMGenerator, ShaderChunk, PCFShadowMap, NoToneMapping, HalfFloatType, MathUtils,
  Sky, EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect,
  ToneMappingMode, HueSaturationEffect, BrightnessContrastEffect
} from './motor.js?v=20261216a';

const SLEUTEL = 'gv-snowboard-kwaliteit-v1';

// Kwaliteitsniveaus. "pr" is de hoogste pixelverhouding; het spel zakt vanzelf als het hapert.
export const NIVEAUS = {
  hoog:   { naam: 'hoog',   pr: 2.0, prMin: 1.0,  msaa: 4, schaduw: 2048, bloei: true,  bomen: 1.0,  zicht: 2600, deeltjes: 1.0 },
  midden: { naam: 'midden', pr: 1.5, prMin: 0.85, msaa: 4, schaduw: 2048, bloei: true,  bomen: 0.75, zicht: 2200, deeltjes: 0.8 },
  laag:   { naam: 'laag',   pr: 1.0, prMin: 0.7,  msaa: 0, schaduw: 1024, bloei: false, bomen: 0.5,  zicht: 1700, deeltjes: 0.5 },
};

export function kiesNiveau() {
  const q = new URLSearchParams(location.search).get('kwaliteit');
  if (q && NIVEAUS[q]) return NIVEAUS[q];
  try {
    const opgeslagen = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
    if (opgeslagen && NIVEAUS[opgeslagen.niveau]) return NIVEAUS[opgeslagen.niveau];
  } catch (e) { /* geen opslag */ }
  return NIVEAUS.hoog;
}

export function bewaarNiveau(naam) {
  try { localStorage.setItem(SLEUTEL, JSON.stringify({ niveau: naam, t: Date.now() })); } catch (e) { /* geen opslag */ }
}

// De zon: 36 graden hoog, rechts en iets achter je. Zo valt het licht van opzij over de hobbels.
export const ZON_HOOGTE = 36, ZON_RICHTING = 100;
export const ZON = (() => {
  const h = MathUtils.degToRad(ZON_HOOGTE), r = MathUtils.degToRad(ZON_RICHTING);
  return new Vector3(Math.sin(r) * Math.cos(h), Math.sin(h), -Math.cos(r) * Math.cos(h)).normalize();
})();

// schaal: de Sky-shader is veel te fel naast de sneeuw; zo wordt de sneeuw het helderste in beeld.
export const LUCHT = { turbidity: 1.9, rayleigh: 1.0, mieCoefficient: 0.0026, mieDirectionalG: 0.8, schaal: 0.22 };

function schaalLucht(sky) {
  sky.material.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );',
      'gl_FragColor = vec4( texColor * ' + LUCHT.schaal.toFixed(4) + ', 1.0 );');
  };
  sky.material.customProgramCacheKey = () => 'lucht-' + LUCHT.schaal;
}

// Dezelfde formule als de Sky-shader (Preetham), zodat de nevel aan de horizon precies de kleur van de lucht heeft.
export function luchtKleur(dir, zon = ZON, p = LUCHT) {
  const totalRayleigh = [5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5];
  const MieConst = [1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14];
  const cutoffAngle = 1.6110731556870734, steepness = 1.5, EE = 1000;
  const zy = Math.max(-1, Math.min(1, zon.y));
  const sunE = EE * Math.max(0, 1 - Math.exp(-((cutoffAngle - Math.acos(zy)) / steepness)));
  const c = 0.2 * p.turbidity * 10E-18;
  const zen = Math.acos(Math.max(0, dir.y));
  const inv = 1 / (Math.cos(zen) + 0.15 * Math.pow(93.885 - zen * 180 / Math.PI, -1.253));
  const sR = 8.4E3 * inv, sM = 1.25E3 * inv;
  const cosT = dir.x * zon.x + dir.y * zon.y + dir.z * zon.z;
  const rPhase = 3 / (16 * Math.PI) * (1 + Math.pow(cosT * 0.5 + 0.5, 2));
  const g = p.mieDirectionalG, g2 = g * g;
  const mPhase = 1 / (4 * Math.PI) * (1 - g2) / Math.pow(1 - 2 * g * cosT + g2, 1.5);
  const fade = Math.min(1, Math.max(0, Math.pow(1 - zon.y, 5)));
  const extra = [0, 0.0003, 0.00075];
  const uit = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    const bR = totalRayleigh[i] * p.rayleigh;
    const bM = 0.434 * c * MieConst[i] * p.mieCoefficient;
    const Fex = Math.exp(-(bR * sR + bM * sM));
    const ratio = (bR * rPhase + bM * mPhase) / (bR + bM);
    let Lin = Math.pow(sunE * ratio * (1 - Fex), 1.5);
    Lin *= 1 + (Math.pow(sunE * ratio * Fex, 0.5) - 1) * fade;
    uit[i] = ((Lin + 0.1 * Fex) * 0.04 + extra[i]) * p.schaal;
  }
  return new Color(uit[0], uit[1], uit[2]);
}

// Nevel met hoogte: dik in het dal, dun bij de toppen, en warm in de richting van de zon.
// De zon staat stil, dus de getallen gaan als vaste waarden in de shader.
export const NEVEL = { dichtheid: 0.00016, hoogteVal: 1 / 520 };

function installeerNevel() {
  const f = (n) => n.toFixed(6);
  const v3 = (c) => `vec3(${f(c.r)},${f(c.g)},${f(c.b)})`;
  const v3v = (v) => `vec3(${f(v.x)},${f(v.y)},${f(v.z)})`;
  // Gemiddelde horizonkleur, weg van de zon, en de kleur richting de zon.
  const tegen = new Vector3(-ZON.x, 0.03, -ZON.z).normalize();
  const opzij1 = new Vector3(ZON.z, 0.03, -ZON.x).normalize();
  const opzij2 = new Vector3(-ZON.z, 0.03, ZON.x).normalize();
  const horizon = luchtKleur(tegen).add(luchtKleur(opzij1)).add(luchtKleur(opzij2)).multiplyScalar(1 / 3);
  const hoger = luchtKleur(new Vector3(opzij1.x, 0.35, opzij1.z).normalize());
  const naarZon = luchtKleur(new Vector3(ZON.x, 0.03, ZON.z).normalize());
  const zonGloed = naarZon.clone().sub(horizon);
  zonGloed.r = Math.max(0, zonGloed.r); zonGloed.g = Math.max(0, zonGloed.g); zonGloed.b = Math.max(0, zonGloed.b);
  const zonPlat = new Vector3(ZON.x, 0, ZON.z).normalize();
  const grijs = (c, t) => { const l = c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722; return c.lerp(new Color(l, l, l * 1.04), t); };
  grijs(horizon, 0.35); grijs(hoger, 0.15);

  ShaderChunk.fog_pars_vertex = `#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogWorld;
#endif`;
  ShaderChunk.fog_vertex = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogWorld = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
#endif`;
  ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vFogWorld;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
  ShaderChunk.fog_fragment = `#ifdef USE_FOG
	{
		#ifdef FOG_EXP2
			float fogD = fogDensity;
		#else
			float fogD = 0.0005;
		#endif
		float fogL = length( vFogWorld );
		vec3 fogDir = vFogWorld / max( fogL, 1e-4 );
		float fk = max( ${f(NEVEL.hoogteVal)} * fogL * fogDir.y, -7.0 );
		float fogOD = fogD * fogL * ( abs( fk ) > 1e-3 ? ( 1.0 - exp( - fk ) ) / fk : 1.0 - 0.5 * fk );
		float fogFactor = 1.0 - exp( - fogOD );
		vec3 fogCol = mix( ${v3(horizon)}, ${v3(hoger)}, smoothstep( 0.0, 0.45, fogDir.y ) );
		float zonFac = pow( max( dot( normalize( vec3( fogDir.x, 0.0, fogDir.z ) + 1e-5 ), ${v3v(zonPlat)} ), 0.0 ), 5.0 );
		fogCol += ${v3(zonGloed)} * zonFac * ( 1.0 - smoothstep( 0.0, 0.5, fogDir.y ) );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
	}
#endif`;
  return horizon;
}

export class Omgeving {
  constructor(canvas, niveau) {
    this.niveau = niveau;
    this.horizon = installeerNevel();

    const renderer = new WebGLRenderer({
      canvas, antialias: false, stencil: false, depth: true, alpha: false,
      powerPreference: 'high-performance', preserveDrawingBuffer: false,
    });
    renderer.toneMapping = NoToneMapping;
    renderer.toneMappingExposure = 0.74;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    this.renderer = renderer;
    this.pr = Math.min(window.devicePixelRatio || 1, niveau.pr);
    renderer.setPixelRatio(this.pr);

    const scene = new Scene();
    scene.fog = new FogExp2(this.horizon.clone(), NEVEL.dichtheid);
    this.scene = scene;

    const camera = new PerspectiveCamera(62, 1, 0.2, 12000);
    this.camera = camera;

    // Lucht
    const sky = new Sky();
    sky.scale.setScalar(8000);
    const u = sky.material.uniforms;
    u.turbidity.value = LUCHT.turbidity;
    u.rayleigh.value = LUCHT.rayleigh;
    u.mieCoefficient.value = LUCHT.mieCoefficient;
    u.mieDirectionalG.value = LUCHT.mieDirectionalG;
    u.sunPosition.value.copy(ZON);
    u.cloudCoverage.value = 0.2;
    u.cloudDensity.value = 0.45;
    u.cloudElevation.value = 0.55;
    u.cloudScale.value = 0.00018;
    u.cloudSpeed.value = 0.00003;
    schaalLucht(sky);
    sky.frustumCulled = false;
    sky.renderOrder = -10;
    scene.add(sky);
    this.sky = sky;

    // Omgevingslicht uit dezelfde lucht, zonder zonneschijf.
    const envScene = new Scene();
    const envSky = new Sky();
    envSky.scale.setScalar(1000);
    const eu = envSky.material.uniforms;
    eu.turbidity.value = LUCHT.turbidity;
    eu.rayleigh.value = LUCHT.rayleigh;
    eu.mieCoefficient.value = LUCHT.mieCoefficient;
    eu.mieDirectionalG.value = LUCHT.mieDirectionalG;
    eu.sunPosition.value.copy(ZON);
    eu.showSunDisc.value = 0;
    eu.cloudCoverage.value = 0;
    schaalLucht(envSky);
    envScene.add(envSky);
    const pmrem = new PMREMGenerator(renderer);
    this.envRT = pmrem.fromScene(envScene, 0.02);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = 1.0;
    pmrem.dispose();
    envSky.geometry.dispose(); envSky.material.dispose();

    // Zon met schaduw rond de speler
    const zon = new DirectionalLight(new Color(1.0, 0.95, 0.88), 6.4);
    zon.castShadow = true;
    zon.shadow.mapSize.set(niveau.schaduw, niveau.schaduw);
    const sc = zon.shadow.camera;
    this.schaduwHalf = 55;
    sc.left = -this.schaduwHalf; sc.right = this.schaduwHalf; sc.top = this.schaduwHalf; sc.bottom = -this.schaduwHalf;
    sc.near = 1; sc.far = 900;
    zon.shadow.bias = -0.0006;
    zon.shadow.normalBias = 0.12;
    zon.shadow.radius = 2.5;
    zon.shadow.intensity = 1.0;
    scene.add(zon);
    scene.add(zon.target);
    this.zon = zon;
    this.zonKleur = zon.color.clone().multiplyScalar(zon.intensity);
    this._licht = new Vector3(); this._rechts = new Vector3(); this._op = new Vector3();
    this._lichtRechts = new Vector3().crossVectors(new Vector3(0, 1, 0), ZON).normalize();
    this._lichtOp = new Vector3().crossVectors(ZON, this._lichtRechts).normalize();

    // Nabewerking: bloei, tonemapping, kleur en vignet.
    this.maakNabewerking();

    this._grootte = new Vector3();
    this.pasAan();
    window.addEventListener('resize', () => this.pasAan());
  }

  maakNabewerking() {
    const { renderer, scene, camera, niveau } = this;
    if (this.composer) this.composer.dispose();
    const composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType, multisampling: niveau.msaa });
    composer.addPass(new RenderPass(scene, camera));
    const effecten = [];
    if (niveau.bloei) {
      this.bloei = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 1.25, luminanceSmoothing: 0.35, intensity: 0.85, radius: 0.72, levels: 6 });
      effecten.push(this.bloei);
    }
    this.toon = new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC });
    effecten.push(this.toon);
    this.verzadiging = new HueSaturationEffect({ saturation: 0.1 });
    effecten.push(this.verzadiging);
    this.contrast = new BrightnessContrastEffect({ brightness: 0.0, contrast: 0.1 });
    effecten.push(this.contrast);
    this.vignet = new VignetteEffect({ offset: 0.32, darkness: 0.42 });
    effecten.push(this.vignet);
    composer.addPass(new EffectPass(camera, ...effecten));
    this.composer = composer;
  }

  pasAan() {
    const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    // Op een smal (staand) scherm een wijdere blik, zodat je genoeg van de berg ziet.
    this.basisFov = w / h < 0.9 ? 74 : 62;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.pr);
    this.composer.setSize(w, h);
  }

  zetPixelVerhouding(pr) {
    pr = Math.max(this.niveau.prMin, Math.min(Math.min(window.devicePixelRatio || 1, this.niveau.pr), pr));
    if (Math.abs(pr - this.pr) < 0.01) return false;
    this.pr = pr;
    this.pasAan();
    return true;
  }

  // Schaduwkaart volgt de speler, vastgezet op hele texels zodat randen niet trillen.
  volgZon(focus) {
    const texel = (2 * this.schaduwHalf) / this.niveau.schaduw;
    const r = this._lichtRechts, o = this._lichtOp;
    const a = Math.round(focus.dot(r) / texel) * texel;
    const b = Math.round(focus.dot(o) / texel) * texel;
    const c = focus.dot(ZON);
    const p = this._licht.set(0, 0, 0).addScaledVector(r, a).addScaledVector(o, b).addScaledVector(ZON, c);
    this.zon.target.position.copy(p);
    this.zon.position.copy(p).addScaledVector(ZON, 450);
    this.zon.target.updateMatrixWorld();
    this.sky.position.copy(this.camera.position);
  }

  teken(dt) {
    this.sky.material.uniforms.time.value += dt;
    this.composer.render(dt);
  }
}
