// EduRacer 3D · het 3D-beeld van de EduRacer.
// De motor in racer.html blijft de baas: die rekent, stelt de vragen, kijkt na en bewaart. Deze module tekent
// alleen wat de motor doet, in 3D. Lukt 3D niet (oud apparaat, geen WebGL2, een fout), dan tekent de motor
// gewoon het vertrouwde 2D-beeld.
//
// Bibliotheken (alle in motor.js, zie LICENTIES.txt): Three.js, postprocessing, three.quarks (deeltjes),
// troika-three-text (tekst in 3D), cannon-es (botsingen), maath (soepele camera), n8ao (schaduw in hoeken).

import * as T from './motor.js?v=20261218a';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode,
  SMAAEffect, SMAAPreset, HueSaturationEffect, BrightnessContrastEffect, N8AOPostPass, easing, createNoise2D } from './motor.js?v=20261218a';
import { BAAN, LENGTE, BUIG, buigPunt, Wereld, vlekTextuur, doek } from './wereld.js?v=20261218a';
import { maakAuto, gooiAutoWeg, Studio } from './autos.js?v=20261218a';
import { Dingen } from './dingen.js?v=20261218a';
import { Fx } from './fx.js?v=20261218a';
import { Tekst } from './tekst.js?v=20261218a';

const SLEUTEL = 'edu-racer-kwaliteit-v1';
const NIVEAUS = {
  hoog:   { naam: 'hoog',   pr: 2.0, prMin: 1.0,  msaa: 4, ao: true,  bloei: true,  deeltjes: 1.0 },
  midden: { naam: 'midden', pr: 1.5, prMin: 0.85, msaa: 0, ao: false, bloei: true,  deeltjes: 0.75 },
  laag:   { naam: 'laag',   pr: 1.0, prMin: 0.7,  msaa: 0, ao: false, bloei: false, deeltjes: 0.5 }
};
const VOLGORDE = ['hoog', 'midden', 'laag'];
const BP = { x: 0, y: 0, hoek: 0 };
const klem = (x, a, b) => Math.max(a, Math.min(b, x));
const zacht = (t) => { t = klem(t, 0, 1); return t * t * (3 - 2 * t); };

function kiesNiveau() {
  const q = new URLSearchParams(location.search).get('kwaliteit');
  if (q && NIVEAUS[q]) return { niveau: NIVEAUS[q], vast: true };
  const tablet = (navigator.maxTouchPoints || 0) > 1 && !(window.matchMedia && matchMedia('(pointer: fine)').matches);
  const standaard = tablet ? 'midden' : 'hoog';
  try {
    const o = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
    if (o && NIVEAUS[o.niveau]) {
      // na drie dagen nog eens een stapje hoger proberen
      let i = VOLGORDE.indexOf(o.niveau);
      if (Date.now() - (o.t || 0) > 3 * 864e5) i = Math.max(VOLGORDE.indexOf(standaard), i - 1);
      return { niveau: NIVEAUS[VOLGORDE[i]], vast: false };
    }
  } catch (e) { /* geen opslag */ }
  return { niveau: NIVEAUS[standaard], vast: false };
}
function bewaarNiveau(naam) { try { localStorage.setItem(SLEUTEL, JSON.stringify({ niveau: naam, t: Date.now() })); } catch (e) { /* geen opslag */ } }

// Opmaak voor het 3D-beeld. De rest van de opmaak (knoppen, panelen) is die van de racer zelf.
const CSS = `
#race3d{position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity .7s ease;}
#app.drie-d #race3d{opacity:1;}
#app.drie-d .scherm{background:linear-gradient(180deg,rgba(10,22,38,.06),rgba(10,22,38,.34));}
#app.drie-d #mg{background:rgba(10,20,36,.42);}
#app.drie-d #mg.doorzichtig{background:transparent;}
#app.drie-d .poort-vraag{display:flex;flex-direction:column;gap:10px;}
.poort-opties{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;font-size:clamp(15px,2.4vmin,21px);line-height:1.15;}
.poort-opties span{border:3px solid var(--inkt);border-radius:14px;padding:6px 8px;display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;word-break:break-word;hyphens:auto;}
@media (prefers-reduced-motion:reduce){#race3d{transition:none;}}
`;

class Beeld {
  constructor(k) {
    this.k = k;
    this.L = k.INST.rijstroken;
    this.helft = this.L * BAAN / 2;
    const keuze = kiesNiveau(); this.niveau = keuze.niveau; this.niveauVast = keuze.vast;
    this.actief = false;

    const r = new T.WebGLRenderer({ antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
    r.toneMapping = T.NoToneMapping;
    r.outputColorSpace = T.SRGBColorSpace;
    r.setClearColor(0x9cc7ef, 1);
    r.info.autoReset = false;   // tellen per beeld, over alle stappen van de nabewerking samen
    this.renderer = r;
    this.pr = Math.min(window.devicePixelRatio || 1, this.niveau.pr);
    r.setPixelRatio(this.pr);
    const cv = r.domElement; cv.id = 'race3d'; cv.setAttribute('aria-hidden', 'true');
    k.app.insertBefore(cv, k.app.firstChild);
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.uit('Het 3D-beeld viel weg'); }, false);
    if (!document.getElementById('racer3d-stijl')) {
      const st = document.createElement('style'); st.id = 'racer3d-stijl'; st.textContent = CSS; document.head.appendChild(st);
    }

    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(60, 1, 0.3, 1400);
    this.camera.position.set(0, 4, 9);
    this.kijk = new T.Vector3(0, 1, -18);
    this.tekst = new Tekst();
    this.wereld = new Wereld(this.scene, r, this.L, this.niveau);
    this.fx = new Fx(this.scene, this.niveau);
    this.dingen = new Dingen(this.scene, this.L, this.tekst, this.fx);
    this.ruis = createNoise2D();
    this.tijd = 0; this.vorigD = null; this.v = 0; this.vM = 0;
    this.modus = 'menu'; this.modusTijd = 0;
    this.pit = null; this.terug = null;
    this.fovNu = 60; this.kick = 0; this.schok = 0;
    // "Minder beweging" aan op het apparaat: geen schudden, geen lenstikken, niet rollen, geen snelheidsstrepen,
    // en de camera draait niet rond in het menu
    const rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.rustig = !!(rm && rm.matches);
    if (rm && rm.addEventListener) rm.addEventListener('change', (e) => { this.rustig = e.matches; });
    this.spelerSleutel = ''; this.speler = null;
    this.vorigeX = 0; this.yaw = 0; this.rol = 0; this.pitch = 0; this.hNu = 0; this.vorigeH = 0;
    this.grootte = { w: 0, h: 0 };
    this.meting = { t: 0, n: 0, goed: 0 };
    this.zone = -1;
    this.maakSpelerExtras();
    this.maakNabewerking();
    this.tekst.alvast();
    this.pasGrootteAan(true);
    this.vernieuwOmgeving();
    this.actief = true;
  }

  // ---------------------------------------------------------------------------------------------
  // Nabewerking: schaduw in hoeken (n8ao), gloed, kleur, vignet
  // ---------------------------------------------------------------------------------------------
  maakNabewerking() {
    const n = this.niveau;
    if (this.composer) this.composer.dispose();
    const c = new EffectComposer(this.renderer, { frameBufferType: T.HalfFloatType, multisampling: n.msaa });
    c.addPass(new RenderPass(this.scene, this.camera));
    this.ao = null;
    if (n.ao) {
      const ao = new N8AOPostPass(this.scene, this.camera, 512, 512);
      Object.assign(ao.configuration, { aoRadius: 2.4, distanceFalloff: 1.2, intensity: 2.6, halfRes: true, gammaCorrection: false, aoSamples: 12, denoiseSamples: 6 });
      c.addPass(ao); this.ao = ao;
    }
    const eff = [];
    this.bloei = null;
    if (n.bloei) { this.bloei = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, intensity: 0.7, radius: 0.7, levels: 6 }); eff.push(this.bloei); }
    eff.push(new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }));
    eff.push(new HueSaturationEffect({ saturation: 0.12 }));
    eff.push(new BrightnessContrastEffect({ brightness: 0.0, contrast: 0.08 }));
    this.vignet = new VignetteEffect({ offset: 0.3, darkness: 0.38 }); eff.push(this.vignet);
    if (!n.msaa) eff.push(new SMAAEffect({ preset: SMAAPreset.MEDIUM }));
    c.addPass(new EffectPass(this.camera, ...eff));
    this.composer = c;
    if (this.grootte.w) this.composer.setSize(this.grootte.w, this.grootte.h);
  }

  // Weerspiegeling op de lak: uit de lucht van het gebied, opnieuw bij elk nieuw gebied.
  vernieuwOmgeving() {
    if (!this.pmrem) this.pmrem = new T.PMREMGenerator(this.renderer);
    if (!this.envScene) {
      this.envScene = new T.Scene();
      this.envScene.add(new T.Mesh(this.wereld.lucht.geometry, this.wereld.lucht.material));
      const grond = new T.Mesh(new T.CircleGeometry(600, 24), new T.MeshBasicMaterial({ color: 0x6f8a5a }));
      grond.rotation.x = -Math.PI / 2; grond.position.y = -40; this.envScene.add(grond); this.envGrond = grond;
    }
    this.envGrond.material.color.copy(this.wereld.palet.grond).multiplyScalar(0.55);
    const rt = this.pmrem.fromScene(this.envScene, 0, 1, 1200);
    if (this.envRT) this.envRT.dispose();
    this.envRT = rt; this.scene.environment = rt.texture;
  }

  pasGrootteAan(altijd) {
    const w = Math.max(1, this.k.W | 0), h = Math.max(1, this.k.H | 0);
    if (!altijd && w === this.grootte.w && h === this.grootte.h) return;
    this.grootte.w = w; this.grootte.h = h;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  // ---------------------------------------------------------------------------------------------
  // Jouw auto, met schild, koplampen in het donker en een vlam bij de raceauto
  // ---------------------------------------------------------------------------------------------
  maakSpelerExtras() {
    // schild: een zachte bel die oplicht aan de randen
    this.schildMat = new T.ShaderMaterial({
      uniforms: { uKleur: { value: new T.Color(0x3ff3e8) }, uTijd: { value: 0 }, uSterkte: { value: 0 } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = position.y;
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uKleur; uniform float uTijd, uSterkte; varying vec3 vN; varying vec3 vV; varying float vY;
        void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float band = 0.5 + 0.5 * sin(vY * 9.0 - uTijd * 5.0);
          gl_FragColor = vec4(uKleur * (f * 2.2 + band * 0.12), (f * 0.85 + band * 0.06) * uSterkte); }`,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending
    });
    this.schild = new T.Mesh(new T.SphereGeometry(1, 32, 20), this.schildMat);
    this.schild.renderOrder = 3; this.schild.visible = false;
    // koplampen: een lichtvlek op de weg en twee zachte bundels
    const vlek = vlekTextuur('rgba(255,244,214,1)');
    this.koplichtMat = new T.MeshBasicMaterial({ map: vlek, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false });
    this.koplicht = new T.Mesh(new T.PlaneGeometry(5.5, 14), this.koplichtMat);
    this.koplicht.rotation.x = -Math.PI / 2; this.koplicht.position.set(0, 0.06, -9.5); this.koplicht.renderOrder = 2;
    const bundelTex = doek(64, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(1, 'rgba(255,240,200,0.55)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const zij = g.createLinearGradient(0, 0, w, 0); zij.addColorStop(0, 'rgba(0,0,0,1)'); zij.addColorStop(0.5, 'rgba(0,0,0,0)'); zij.addColorStop(1, 'rgba(0,0,0,1)');
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = zij; g.fillRect(0, 0, w, h);
    }, false);
    this.bundelMat = new T.MeshBasicMaterial({ map: bundelTex, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    this.bundels = [];
    for (const k of [-1, 1]) {
      const b = new T.Mesh(new T.PlaneGeometry(2.4, 11), this.bundelMat);
      b.rotation.x = -Math.PI / 2 + 0.06; b.position.set(k * 0.55, 0.55, -7.6); b.renderOrder = 2; this.bundels.push(b);
    }
    // vlam achter de raceauto
    const vlamTex = doek(64, 128, (g, w, h) => {
      const gr = g.createRadialGradient(w / 2, h * 0.2, 2, w / 2, h * 0.35, h * 0.7);
      gr.addColorStop(0, 'rgba(255,255,220,1)'); gr.addColorStop(0.25, 'rgba(255,190,70,0.95)'); gr.addColorStop(0.6, 'rgba(255,80,20,0.6)'); gr.addColorStop(1, 'rgba(255,40,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, false);
    this.vlamMat = new T.MeshBasicMaterial({ map: vlamTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    this.vlam = new T.Group();
    for (let i = 0; i < 2; i++) { const p = new T.Mesh(new T.PlaneGeometry(0.34, 1.1), this.vlamMat); p.rotation.set(-Math.PI / 2, i * Math.PI / 2, 0); p.position.z = 0.5; this.vlam.add(p); }
    this.vlam.visible = false;
  }

  zetSpeler() {
    const k = this.k, p = k.profiel;
    const auto = k.AUTOS[p.auto] || k.AUTOS[0], lak = k.LAKKEN[p.lak] || k.LAKKEN[0];
    const sleutel = auto.id + '|' + lak.id;
    if (sleutel === this.spelerSleutel) return;
    this.spelerSleutel = sleutel;
    const oud = this.speler;
    this.speler = maakAuto(auto.id, lak, { speler: true });
    const g = this.speler.groep, m = this.speler.model;
    this.scene.add(g);
    this.speler.lijf.add(this.schild);
    const hoog = auto.id === 'monster' ? 2.9 : auto.id === 'busje' || auto.id === 'jeep' ? 2.3 : 1.7;
    this.schild.scale.set((m.B || 1.9) * 0.78, hoog * 0.68, (m.L || 4) * 0.62); this.schild.position.y = hoog * 0.42;
    g.add(this.koplicht); for (const b of this.bundels) g.add(b);
    g.add(this.vlam); this.vlam.position.set(0, auto.id === 'race' ? 0.52 : 0.35, (m.L || 4) / 2 + 0.1);
    this.spelerId = auto.id;
    // de oude auto pas opruimen nu schild, lampen en vlam aan de nieuwe hangen
    gooiAutoWeg(oud);
  }

  // ---------------------------------------------------------------------------------------------
  // Elke frame
  // ---------------------------------------------------------------------------------------------
  teken(dtEcht) {
    if (!this.actief) return;
    const k = this.k;
    if (k.gepauzeerd) { if (this.pauzeGetekend) return; this.pauzeGetekend = true; } else this.pauzeGetekend = false;
    const dt = k.gepauzeerd ? 0 : Math.min(0.05, Math.max(0, dtEcht));
    try {
      this.stap(dt);
      this.renderer.info.reset();
      this.composer.render(dt);
    } catch (e) {
      console.error(e);
      this.uit('Fout in het 3D-beeld');
      return;
    }
    if (dt > 0) this.meet(dtEcht);
  }

  stap(dt) {
    const k = this.k, spel = k.spel, staat = k.staat, mg = k.mg;
    this.tijd += dt;
    this.pasGrootteAan(false);
    this.zetSpeler();

    // afstand en snelheid
    const d = spel ? spel.afgelegd : k.menuAfstand;
    if (this.vorigD == null || Math.abs(d - this.vorigD) > 12) this.sprongInTijd(spel);
    const vNu = dt > 0 ? (d - this.vorigD) / dt : 0;
    this.vorigD = d;
    this.v += (vNu - this.v) * Math.min(1, dt * 6);
    this.vM = this.v * LENGTE;
    const dM = d * LENGTE;

    // gebied: één per tankstop
    const zone = spel ? spel.stopNr % 5 : 0;
    if (zone !== this.zone) {
      this.zone = zone;
      this.wereld.zetZone(zone);
      this.omgevingVernieuwen = 2;                          // nu en aan het eind van de overgang
    }
    if (this.omgevingVernieuwen === 2) { this.vernieuwOmgeving(); this.omgevingVernieuwen = 1; }
    else if (this.omgevingVernieuwen === 1 && this.wereld.mix >= 1) { this.vernieuwOmgeving(); this.omgevingVernieuwen = 0; }

    // de weg buigt zacht naar links en rechts
    BUIG.uBuig.value.x = this.ruis(dM / 520, 0.3) * 0.00062;

    // waar het tankstation komt, blijft de berm leeg (zelfde plek als in dingen.js: rechts, rond tank.d)
    let tank = null;
    for (const dd of k.decor) if (dd.soort === 'tank') tank = dd;
    this.wereld.vrij = tank ? { kant: 1, d0: tank.d * LENGTE - 9, d1: tank.d * LENGTE + 15 } : null;
    this.wereld.update(dt, dM, this.camera);
    const nacht = this.wereld.palet.nacht;
    this.dingen.update(k, d, dt, this.tijd, nacht);
    if (!this.opgewarmd && this.tijd > 1) { this.opgewarmd = true; this.dingen.opwarmen(this.renderer, this.camera); }
    this.updateSpeler(dt, spel, staat, mg, nacht);
    this.updateCamera(dt, spel, staat, mg);
    const factor = spel ? spel.factor || 1 : 1;
    const race = staat === 'race' || (staat === 'minigame' && mg && mg.type === 'poorten');
    let strepen = race ? klem((factor - 1.05) / 0.6, 0, 1) * 0.8 : 0;
    if (this.spelerId === 'race' && race) strepen = Math.max(strepen, 0.65);
    if (spel && spel.hoogte > 0.2) strepen = Math.max(strepen, 0.7);
    if (this.rustig) strepen = 0;
    this.fx.update(dt, d, this.camera, this.vM, strepen);
    if (this.schildMat) this.schildMat.uniforms.uTijd.value = this.tijd;
    if (this.bloei) this.bloei.intensity = 0.45 + this.wereld.palet.bloei * 0.55;
    this.scene.environmentIntensity = 0.95 - nacht * 0.6;
  }

  // Na een sprong in afstand (nieuw spel, terug naar het menu): bouw de wereld opnieuw op.
  sprongInTijd(spel) {
    const zone = spel ? spel.stopNr % 5 : 0;
    this.zone = zone;
    this.wereld.zetZoneMeteen(zone);
    this.vernieuwOmgeving();
    this.fx.wis();
    this.pit = null; this.terug = null;
    this.vorigD = spel ? spel.afgelegd : this.k.menuAfstand;
  }

  spelerXBanen(spel) {
    const k = this.k;
    if (!spel) return this.L / 2;
    return (spel.x - k.weg.x) / k.weg.baan;
  }

  updateSpeler(dt, spel, staat, mg, nacht) {
    const a = this.speler; if (!a) return;
    const g = a.groep, k = this.k;
    const xLaan = (this.spelerXBanen(spel) - this.L / 2) * BAAN;
    let x = xLaan, z = 0, kop = 0;

    // naar het tankstation en terug
    const pitNu = spel && ((staat === 'minigame' && !(mg && mg.type === 'poorten')) || (staat === 'resultaat' && this.pit));
    if (pitNu && !this.pit) {
      const t = this.dingen.tank;
      const doel = t && t.visible ? { x: t.position.x - 2.4, z: t.position.z + 2.0 } : { x: this.helft + 7, z: -14 };
      this.pit = { t: 0, x0: this.vorigeX, z0: 0, x1: doel.x, z1: doel.z };
      this.terug = null;
    }
    if (!pitNu && this.pit) {
      this.terug = { t: 0, x0: this.pit.x, z0: this.pit.z, kop0: this.pit.kop || 0 };
      this.pit = null;
    }
    if (this.pit) {
      const p = this.pit; p.t += dt;
      const u = zacht(p.t / 2.4), ux = zacht((p.t - 0.25) / 2.0);
      p.x = p.x0 + (p.x1 - p.x0) * ux; p.z = p.z0 + (p.z1 - p.z0) * u;
      const dx = (p.x1 - p.x0) * (zacht((p.t + 0.02 - 0.25) / 2.0) - ux), dz = (p.z1 - p.z0) * (zacht((p.t + 0.02) / 2.4) - u);
      if (Math.abs(dx) + Math.abs(dz) > 1e-4) p.kop = Math.atan2(-dx, -dz);
      x = p.x; z = p.z; kop = p.t < 2.4 ? (p.kop || 0) : (p.kop || 0) * Math.max(0, 1 - (p.t - 2.4) * 2);
      if (p.t >= 2.4 && p.kop) p.kop *= Math.max(0, 1 - dt * 2);
    } else if (this.terug) {
      const r = this.terug; r.t += dt;
      const u = zacht(r.t / 1.3);
      x = r.x0 + (xLaan - r.x0) * u; z = r.z0 * (1 - u);
      kop = Math.sin(u * Math.PI) * (xLaan < r.x0 ? 0.35 : -0.35);
      if (r.t >= 1.3) this.terug = null;
    }

    // sturen: de auto draait en helt een beetje bij het wisselen van rijstrook
    const vx = dt > 0 ? (x - this.vorigeX) / dt : 0;
    this.vorigeX = x;
    const doelYaw = this.pit || this.terug ? kop : klem(-vx * 0.032, -0.32, 0.32);
    this.yaw += (doelYaw - this.yaw) * Math.min(1, dt * 14);
    this.rol += (klem(vx * 0.006, -0.08, 0.08) - this.rol) * Math.min(1, dt * 10);

    // springen: de motor geeft de hoogte in rijstroken
    const h = spel && spel.hoogte ? spel.hoogte * BAAN : 0;
    this.hNu += (h - this.hNu) * Math.min(1, dt * (h > this.hNu ? 30 : 14));
    const vy = dt > 0 ? (this.hNu - this.vorigeH) / dt : 0; this.vorigeH = this.hNu;
    const doelPitch = this.hNu > 0.05 ? klem(Math.atan2(vy, Math.max(6, this.vM)) * 0.9, -0.32, 0.32) : 0;
    this.pitch += (doelPitch - this.pitch) * Math.min(1, dt * 9);

    buigPunt(z, BP);
    g.position.set(x + BP.x, this.hNu + BP.y, z);
    g.rotation.set(this.pitch, this.yaw + BP.hoek, this.rol, 'YXZ');
    const rijdt = this.vM > 0.5 || this.pit || this.terug;
    a.update(dt, this.pit || this.terug ? 7 : this.vM, this.tijd);
    if (a.extra.schaduw) {
      a.extra.schaduw.position.y = 0.025 - this.hNu;
      // hoe hoger je springt, hoe kleiner en lichter je schaduw: zo zie je goed dat je in de lucht hangt
      a.extra.schaduw.material.opacity = 0.85 * Math.max(0.5, 1 - this.hNu / 8);
      const s = 1 - Math.min(0.35, this.hNu * 0.08); a.extra.schaduw.scale.set((a.model.B || 1.9) * 1.45 * s, (a.model.L || 4) * 1.25 * s, 1);
    }
    // knipperen na een botsing, zoals in het gewone beeld
    const knipper = spel && spel.onkwetsbaar > 0 && Math.floor(spel.onkwetsbaar * 10) % 2 === 0;
    a.lijf.visible = !knipper;
    for (const w of a.wielen) w.visible = !knipper;
    // schild
    const schild = !!(spel && spel.schild);
    this.schildMat.uniforms.uSterkte.value += ((schild ? 1 : 0) - this.schildMat.uniforms.uSterkte.value) * Math.min(1, dt * 6);
    this.schild.visible = this.schildMat.uniforms.uSterkte.value > 0.02;
    // koplampen in het donker
    const kl = klem((nacht - 0.25) / 0.6, 0, 1);
    this.koplichtMat.opacity = kl * 0.75; this.bundelMat.opacity = kl * 0.35;
    this.koplicht.visible = this.bundels[0].visible = this.bundels[1].visible = kl > 0.01;
    // vlammetjes van de raceauto
    const race = staat === 'race' || (staat === 'minigame' && mg && mg.type === 'poorten');
    this.vlam.visible = this.spelerId === 'race' && race && !knipper;
    if (this.vlam.visible) { const f = 0.75 + Math.random() * 0.5; this.vlam.scale.set(f, f, 0.8 + Math.random() * 0.6); }
    // uitlaat en stof
    const stof = (this.spelerId === 'jeep' || this.spelerId === 'monster') && rijdt && this.hNu < 0.2;
    this.fx.zetDoorlopend(a, this.pit || this.terug ? 4 : this.vM, { uitlaat: rijdt && this.spelerId !== 'race', stof });
  }

  // ---------------------------------------------------------------------------------------------
  // Camera: per toestand een plek en een kijkpunt, en daar soepel heen (maath)
  // ---------------------------------------------------------------------------------------------
  updateCamera(dt, spel, staat, mg) {
    const k = this.k, cam = this.camera, a = this.speler;
    const pos = this._pos || (this._pos = new T.Vector3()), naar = this._naar || (this._naar = new T.Vector3());
    const ap = a ? a.groep.position : new T.Vector3();
    const staand = cam.aspect < 0.85;
    let modus = 'race';
    if (!spel || staat === 'menu') modus = 'menu';
    else if (staat === 'aftellen') modus = 'aftellen';
    else if (staat === 'gameover') modus = 'gameover';
    else if (this.pit || (this.terug && this.terug.t < 0.5)) modus = 'pit';
    else if (staat === 'minigame' && mg && mg.type === 'poorten') modus = 'poorten';
    if (modus !== this.modus) { this.vorigeModus = this.modus; this.modus = modus; this.modusTijd = 0; }
    this.modusTijd += dt;
    let traag = 0.22, fov = staand ? 74 : 60;

    // in het menu, bij een tankstop en na afloop: de auto naast het paneel, als daar plek is
    const plek = modus === 'menu' || modus === 'pit' || modus === 'gameover' ? this.vrijePlek(dt, modus) : null;
    this.zetVerschuiving(dt, plek);

    if (modus === 'menu') {
      const t = this.rustig ? 0 : this.tijd;
      const h = t * 0.14 + 0.6, R = plek ? plek.R : staand ? 11.5 : 9.5;
      pos.set(ap.x + Math.sin(h) * R, R * 0.31 + Math.sin(t * 0.21) * 0.5, ap.z + Math.cos(h) * R);
      naar.set(ap.x, 1.0, ap.z);
      traag = this.modusTijd < 1.2 ? 0.5 : 0.35;
    } else if (modus === 'aftellen') {
      // van voor de auto naar achter de auto, langs de zijkant
      const t = zacht((k.aftelTijd || 0) / 2.5), h = Math.PI * 0.92 * (1 - t) + 0.0;
      const R = 9.5 - t * 1.3;
      pos.set(ap.x * (0.55 + 0.45 * (1 - t)) + Math.sin(h) * R * (1 - t * 0.85), 2.2 + t * 2.5, Math.cos(h) * R);
      naar.set(ap.x * 0.7, 1.1 - t * 0.1, -t * 18);
      traag = 0.12;
    } else if (modus === 'pit') {
      // vanaf de weg naar de auto bij de pomp kijken, met het tankstation erachter; langzaam heen en weer
      // (recht van opzij: zo kijk je tussen de palen van de overkapping door)
      const h = -Math.PI / 2 + Math.sin((this.rustig ? 0 : this.modusTijd) * 0.12 - 1.2) * 0.25, R = plek ? plek.R : 11;
      pos.set(ap.x + Math.sin(h) * R, R * 0.33, ap.z + Math.cos(h) * R);
      naar.set(ap.x - 0.5, 1.0, ap.z - 1);
      traag = this.modusTijd < 1.5 ? 0.6 : 0.4;
    } else if (modus === 'gameover') {
      // langzaam heen en weer achter de auto, zonder in de huizen langs de weg te komen
      const R = plek ? plek.R : 9, rand = 11;
      const hMin = Math.asin(klem((-rand - ap.x) / R, -1, 1)), hMax = Math.asin(klem((rand - ap.x) / R, -1, 1));
      const h = (hMin + hMax) / 2 + (hMax - hMin) * 0.45 * Math.sin(this.rustig ? 0 : this.modusTijd * 0.16);
      pos.set(ap.x + Math.sin(h) * R, R * 0.45 + Math.min(this.modusTijd, 4) * 0.5, ap.z + Math.cos(h) * R);
      naar.set(ap.x, 1, ap.z);
      traag = 0.6;
    } else {
      // achtervolgen: iets boven en achter de auto, de camera volgt maar half opzij zodat je alle stroken ziet
      const h = this.hNu, poort = modus === 'poorten';
      pos.set(ap.x * 0.52, (poort ? 6.3 : 4.7) + h * 0.55 + (staand ? 0.6 : 0), (poort ? 9.6 : 8.3) + (staand ? 0.8 : 0));
      naar.set(ap.x * 0.68, (poort ? 2.3 : 1.15) + h * 0.45, poort ? -24 : -18);
      fov += ((spel && spel.factor) ? (spel.factor - 1) * 11 : 0) + (h > 0.5 ? 4 : 0);
      traag = this.modusTijd < 0.9 ? 0.35 : 0.14;
    }
    easing.damp3(cam.position, pos, traag, dt);
    easing.damp3(this.kijk, naar, traag * 0.8, dt);
    cam.lookAt(this.kijk);
    // rollen bij het sturen en schudden bij een botsing
    if ((modus === 'race' || modus === 'poorten') && !this.rustig) cam.rotateZ(-this.rol * 1.6 - this.yaw * 0.12);
    const schud = spel && spel.schud > 0 ? spel.schud / 0.45 : 0;
    if (this.rustig) { this.schok = 0; this.kick = 0; }
    else if (schud > 0 || this.schok > 0) {
      const s = Math.max(schud * 0.3, this.schok);
      cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s * 0.7;
      cam.rotateZ((Math.random() - 0.5) * s * 0.05);
    }
    this.schok = Math.max(0, this.schok - dt * 1.6);
    // lens: wijder bij snelheid, een tik bij een botsing of sprong
    this.kick = Math.max(0, this.kick - dt * 18);
    this.fovNu += (fov + this.kick - this.fovNu) * Math.min(1, dt * 4);
    if (Math.abs(cam.fov - this.fovNu) > 0.02) { cam.fov = this.fovNu; cam.updateProjectionMatrix(); }
  }

  // Waar is plek naast het paneel van het scherm of de minigame? Geeft het midden van die plek (px) en een cameraafstand
  // waarbij de auto daar mooi in past, of null (dan blijft de auto in het midden, achter het paneel).
  vrijePlek(dt, modus) {
    if (modus !== this._plekModus) { this._plekModus = modus; this._plek = null; this._plekT = 0; }
    this._plekT = (this._plekT || 0) - dt;
    if (this._plekT > 0) return this._plek;
    this._plekT = 0.25;
    const app = this.k.app, w = this.grootte.w, h = this.grootte.h;
    let beste = null;
    const p = !app.querySelector('#s-garage.aan') && app.querySelector('.scherm.aan .paneel, #mg.aan .paneel');
    if (p && w > 0 && h > 0) {
      const a = app.getBoundingClientRect(), r = p.getBoundingClientRect();
      let top = 0;
      for (const el of app.querySelectorAll('#hud.aan, #mg.aan .mg-kop')) top = Math.max(top, el.getBoundingClientRect().bottom - a.top);
      const links = r.left - a.left, rechts = a.right - r.right, boven = r.top - a.top, onder = a.bottom - r.bottom;
      // per plek: midden en hoe lang de auto daar mag worden (in px)
      const opties = [
        { kant: 'links', cx: links / 2, cy: top + (h - top) * 0.55, lang: Math.min(links * 0.74, (h - top) * 1.4) },
        { kant: 'rechts', cx: w - rechts / 2, cy: top + (h - top) * 0.55, lang: Math.min(rechts * 0.74, (h - top) * 1.4) },
        { kant: 'boven', cx: w / 2, cy: top + (boven - top) * 0.55, lang: Math.min(w * 0.6, (boven - top) * 1.5) },
        { kant: 'onder', cx: w / 2, cy: h - onder * 0.58, lang: Math.min(w * 0.6, onder * 1.4) }
      ];
      // bij de tankstop liever rechts: dan kijkt de camera langs het tankstation de weg op, niet naar de huizen erachter
      if (modus === 'pit') opties.unshift(opties.splice(1, 1)[0]);
      for (const o of opties) if (o.lang >= 150 && (!beste || o.lang > beste.lang)) beste = o;
      // niet heen en weer springen: blijf aan dezelfde kant zolang daar nog goed plek is
      const vorig = this._plek && opties.find((o) => o.kant === this._plek.kant);
      if (beste && vorig && vorig !== beste && vorig.lang >= 170 && vorig.lang >= beste.lang * 0.9) beste = vorig;
      if (beste) {
        const lengte = ((this.speler && this.speler.model.L) || 4.2) + 0.6;
        const tan = Math.tan(T.MathUtils.degToRad(this.camera.fov) / 2);
        // in het menu draait de camera helemaal rond: verder dan 11,5 m komt hij in de huizen en bomen. Bij de tankstop
        // en na afloop blijft hij boven de weg (zie updateCamera), dus mag hij verder weg.
        beste.R = klem(lengte * h / (beste.lang * 2 * tan), 7, modus === 'menu' ? 11.5 : 16);
      }
    }
    this._plek = beste;
    return beste;
  }
  // schuif het beeld zo dat het midden van de camera op die plek valt (setViewOffset), zacht heen en terug
  zetVerschuiving(dt, plek) {
    const w = this.grootte.w, h = this.grootte.h, v = this._schuif || (this._schuif = { x: 0, y: 0, aan: false });
    const dx = plek ? w / 2 - plek.cx : 0, dy = plek ? h / 2 - plek.cy : 0;
    const f = 1 - Math.exp(-dt * 4);
    v.x += (dx - v.x) * f; v.y += (dy - v.y) * f;
    if (Math.abs(v.x) + Math.abs(v.y) > 0.5) { this.camera.setViewOffset(w, h, v.x, v.y, w, h); v.aan = true; }
    else if (v.aan) { v.x = v.y = 0; this.camera.clearViewOffset(); v.aan = false; }
  }

  // ---------------------------------------------------------------------------------------------
  // Signalen van de motor
  // ---------------------------------------------------------------------------------------------
  signaal(naam, info) {
    const fx = this.fx, x = (b) => (b + 0.5 - this.L / 2) * BAAN;
    const auto = this.speler ? this.speler.groep.position : { x: 0, y: 0, z: 0 };
    const dHier = this.vorigD || 0, dAuto = dHier - auto.z / LENGTE;
    switch (naam) {
      case 'munt': fx.op('munt', x(info.baan), 0.8 + (info.h || 0) * BAAN, info.d); break;
      case 'vaatje': fx.op('vaatje', x(info.baan), 0.7, info.d); break;
      case 'botsing':
        fx.op('vonk', (auto.x + x(info.baan)) / 2, 0.75, info.d - 0.45);
        fx.op('rook', x(info.baan), 0.9, info.d);
        this.kick = 7; this.schok = 0.5;
        break;
      case 'mens': fx.op('schrik', (info.x - this.L / 2) * BAAN, 2.1, info.d); this.kick = 3; break;
      case 'schild': fx.op('schild', auto.x, 1.2, dAuto); fx.op('feest', auto.x, 1, dAuto); break;
      case 'schildWeg': fx.op('schild', auto.x, 1.2, dAuto); this.kick = 4; break;
      case 'goed': {
        const mg = this.k.mg;
        if (mg && mg.type === 'poorten' && mg.oud && mg.oud.uitslag) fx.op('feest', x(mg.oud.uitslag.baan), 1, mg.oud.d + 0.3);
        else fx.op('feest', auto.x, 1.2, dAuto);
        break;
      }
      case 'fout': {
        const mg = this.k.mg;
        if (mg && mg.type === 'poorten') fx.op('fout', auto.x, 1.2, dAuto - 0.4);
        break;
      }
      case 'sprong': fx.op('stof', auto.x, 0.1, dAuto + 0.3, 0.8); this.kick = 6; break;
      case 'landing': fx.op('stof', auto.x, 0.1, dAuto, 1.2); this.schok = 0.25; this.kick = 3; break;
      case 'nieuw': fx.wis(); this.pit = null; this.terug = null; break;
    }
  }

  // Waar staat iets op het scherm? xBanen = plek in rijstroken vanaf links, d = afstand, h = hoogte in meter.
  scherm(xBanen, d, h) {
    const v = this._proj || (this._proj = new T.Vector3());
    const z = -(d - (this.vorigD || 0)) * LENGTE;
    buigPunt(z, BP);
    v.set((xBanen - this.L / 2) * BAAN + BP.x, (h || 0) + BP.y, z).project(this.camera);
    return { x: (v.x + 1) / 2 * this.grootte.w, y: (1 - v.y) / 2 * this.grootte.h };
  }
  spelerScherm() {
    const v = this._proj || (this._proj = new T.Vector3());
    if (!this.speler) return { x: this.grootte.w / 2, y: this.grootte.h * 0.7 };
    v.copy(this.speler.groep.position); v.y += 2.4; v.project(this.camera);
    return { x: (v.x + 1) / 2 * this.grootte.w, y: (1 - v.y) / 2 * this.grootte.h };
  }

  // ---------------------------------------------------------------------------------------------
  // Auto's in de garage en op het startscherm: een echte 3D-foto in het kleine canvas
  // ---------------------------------------------------------------------------------------------
  studio() { if (!this._studio) this._studio = new Studio(); return this._studio; }
  voorbeeld(cv, autoIdx, lakIdx) {
    const k = this.k, auto = k.AUTOS[autoIdx], lak = k.LAKKEN[lakIdx];
    if (!auto || !lak) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = cv.clientWidth || +cv.getAttribute('width'), h = cv.clientHeight || +cv.getAttribute('height');
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    this.studio().teken(cv, auto.id, lak, 0.25);
    return true;
  }
  showroom(cv, autoIdx, lakIdx, klok) {
    const k = this.k, auto = k.AUTOS[autoIdx], lak = k.LAKKEN[lakIdx];
    if (!auto || !lak) return false;
    if (this._showT != null && klok - this._showT < 1 / 30 && this._showSleutel === auto.id + lak.id) return true;
    this._showT = klok; this._showSleutel = auto.id + lak.id;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5), w = 170, h = 230;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    this.studio().teken(cv, auto.id, lak, klok * 0.7, (g, W, H) => {
      const sp = g.createRadialGradient(W / 2, H * 0.42, 8, W / 2, H * 0.45, H * 0.7);
      sp.addColorStop(0, '#FFF6D6'); sp.addColorStop(1, '#173A31'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(23,58,49,0.35)'; g.beginPath(); g.ellipse(W / 2, H * 0.66, W * 0.42, H * 0.1, 0, 0, Math.PI * 2); g.fill();
    });
    return true;
  }

  // ---------------------------------------------------------------------------------------------
  // Snelheid meten en zo nodig de kwaliteit verlagen
  // ---------------------------------------------------------------------------------------------
  meet(dt) {
    const m = this.meting;
    if (this.k.staat !== 'race') { m.t = 0; m.n = 0; return; }
    m.t += dt; m.n++;
    if (m.t < 2.5) return;
    const fps = m.n / m.t; m.t = 0; m.n = 0;
    if (fps < 40) {
      m.goed = 0;
      if (this.pr > this.niveau.prMin + 0.01) { this.pr = Math.max(this.niveau.prMin, this.pr - 0.25); this.pasGrootteAan(true); return; }
      if (this.niveauVast) return;
      const i = VOLGORDE.indexOf(this.niveau.naam);
      if (i < VOLGORDE.length - 1) {
        this.niveau = NIVEAUS[VOLGORDE[i + 1]]; bewaarNiveau(this.niveau.naam);
        this.fx.niveau = this.niveau;
        this.pr = Math.min(this.pr, this.niveau.pr);
        this.maakNabewerking(); this.pasGrootteAan(true);
      }
    } else if (fps > 56) {
      if (++m.goed >= 3 && this.pr < Math.min(window.devicePixelRatio || 1, this.niveau.pr) - 0.01) { this.pr = Math.min(this.niveau.pr, this.pr + 0.25); this.pasGrootteAan(true); m.goed = 0; }
    }
  }

  // ---------------------------------------------------------------------------------------------
  uit(reden) {
    if (!this.actief) return;
    this.actief = false;
    this.renderer.domElement.style.display = 'none';
    if (this.k.terugNaar2D) this.k.terugNaar2D(reden);
  }
  pauzeerBeeld() { this.actief = false; this.renderer.domElement.style.visibility = 'hidden'; }
  hervatBeeld() { this.actief = true; this.renderer.domElement.style.visibility = ''; this.vorigD = null; }
  info() {
    const i = this.renderer.info;
    return { niveau: this.niveau.naam, pr: this.pr, zone: this.zone, modus: this.modus, tekenopdrachten: i.render.calls, driehoeken: i.render.triangles,
      geometrieen: i.memory.geometries, texturen: i.memory.textures };
  }
}

// ---------------------------------------------------------------------------------------------
// Toegang voor de motor
// ---------------------------------------------------------------------------------------------
function kan() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
    return true;
  } catch (e) { return false; }
}

let laatste = null;
window.Racer3D = {
  versie: '20261218a',
  kan,
  start(kern) {
    try {
      const b = new Beeld(kern);
      laatste = b;
      return {
        get actief() { return b.actief; },
        teken: (dt) => b.teken(dt),
        fx: (naam, info) => { try { b.signaal(naam, info || {}); } catch (e) { console.error(e); } },
        scherm: (x, d, h) => b.scherm(x, d, h),
        spelerScherm: () => b.spelerScherm(),
        voorbeeld: (cv, a, l) => b.voorbeeld(cv, a, l),
        showroom: (cv, a, l, t) => b.showroom(cv, a, l, t),
        pauzeer: () => b.pauzeerBeeld(),
        hervat: () => b.hervatBeeld(),
        info: () => b.info(),
        zicht: 38,
        poortAfstand: 10,
        startAfstand: 9
      };
    } catch (e) {
      console.error('EduRacer 3D kon niet starten', e);
      return null;
    }
  },
  get beeld() { return laatste; }
};
window.dispatchEvent(new Event('racer3d-klaar'));
