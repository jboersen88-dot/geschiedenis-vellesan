// Missie Vellesan · de achtervolging in 3D. Tekent alleen; het spel zelf staat in games-d.js en werkt ook zonder dit bestand.
// Wereld, auto's en effecten komen uit de EduRacer (racer3d/, besluit 11). Three.js en de rest zitten in racer3d/motor.js.
import * as T from '../../racer3d/motor.js?v=20261218a';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode, SMAAEffect, SMAAPreset, HueSaturationEffect } from '../../racer3d/motor.js?v=20261218a';
import { BAAN, LENGTE, BUIG, buigPunt, Wereld, vlekTextuur, doek } from '../../racer3d/wereld.js?v=20261220a';
import { maakAuto } from '../../racer3d/autos.js?v=20261220a';
import { Fx } from '../../racer3d/fx.js?v=20261220a';

const M = 1.6, klem = (v, a, b) => Math.max(a, Math.min(b, v));   // 1 stap in het spel = 1,6 meter weg
const ZONES = [0, 3, 4];                                          // stad, zonsondergang, nacht
const VOORRAAD = { '🍌': 4, '🚧': 5, '🎒': 5, '🧹': 5, '⚡': 4 };

function emoji(t, maat) {
  const tex = doek(192, 192, (g, w, h) => { g.font = '150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 8); });
  return new T.Mesh(new T.PlaneGeometry(maat, maat), new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.2, toneMapped: false }));
}
const stof = (color, o = {}) => new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));

export function maakRace(cv2, dier, rustig) {
  const r = new T.WebGLRenderer({ antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
  r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.SRGBColorSpace;
  let pr = Math.min(window.devicePixelRatio || 1, 1.5), W = 0, H = 0, kapot = false;
  const cv = r.domElement; cv.className = 'rc-3d'; cv.setAttribute('aria-hidden', 'true');
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); kapot = true; });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(62, 1, 0.3, 1400), niveau = { deeltjes: 0.6, ao: false, bloei: true, pr: 1.5, msaa: 0 };
  const wereld = new Wereld(scene, r, 3, niveau), fx = new Fx(scene, niveau);
  wereld.zetZoneMeteen(ZONES[0]);

  const mij = maakAuto('sport', { id: 'oranje', basis: '#FF8A1D' }, { speler: true }), dief = maakAuto('busje', { id: 'paars', basis: '#7C3AED' });
  scene.add(mij.groep, dief.groep);
  const kop = emoji(dier, 1.25); kop.position.set(0, 1.62, 0.2); mij.groep.add(kop);
  // de schoolbel op het dak van de dief
  const goud = stof(0xffc531, { metalness: 0.75, roughness: 0.22, emissive: 0x6b4300, emissiveIntensity: 0.6 }), bel = new T.Group();
  const deel = (geo, y, mat = goud) => { const m = new T.Mesh(geo, mat); m.position.y = y; bel.add(m); };
  deel(new T.CylinderGeometry(0.34, 0.72, 0.95, 24), 0.5); deel(new T.SphereGeometry(0.34, 20, 12), 0.98); deel(new T.CylinderGeometry(0.8, 0.8, 0.12, 24), 0.05); deel(new T.TorusGeometry(0.13, 0.05, 8, 16), 1.4); deel(new T.SphereGeometry(0.16, 12, 8), -0.08, stof(0x3b2a10));
  bel.position.set(0, 2.25, 0.2); dief.groep.add(bel);
  // koplampen: lichtvlek op de weg, alleen als het donker is
  const lampMat = new T.MeshBasicMaterial({ map: vlekTextuur('rgba(255,244,214,1)'), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false });
  const lamp = new T.Mesh(new T.PlaneGeometry(5.5, 14), lampMat); lamp.rotation.x = -Math.PI / 2; lamp.position.set(0, 0.06, -9.5); lamp.renderOrder = 2; mij.groep.add(lamp);
  // vlammen bij turbo
  const vlamTex = doek(64, 128, (g, w, h) => { const q = g.createRadialGradient(w / 2, h * 0.2, 2, w / 2, h * 0.35, h * 0.7); q.addColorStop(0, 'rgba(255,255,220,1)'); q.addColorStop(0.3, 'rgba(255,190,70,.95)'); q.addColorStop(0.65, 'rgba(255,80,20,.6)'); q.addColorStop(1, 'rgba(255,40,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }, false);
  const vlamMat = new T.MeshBasicMaterial({ map: vlamTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), vlam = new T.Group();
  for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { const p = new T.Mesh(new T.PlaneGeometry(0.5, 1.7), vlamMat); p.rotation.set(-Math.PI / 2, i * Math.PI / 2, 0); p.position.set(k * 0.55, 0.42, 2.9); vlam.add(p); }
  vlam.visible = false; mij.groep.add(vlam);

  // wat er op de weg ligt
  function maakDing(t) {
    const g = new T.Group(), erbij = (geo, mat, x, y, z, rx = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); g.add(m); return m; };
    if (t === '🚧') { for (const x of [-0.75, 0.75]) { erbij(new T.ConeGeometry(0.36, 1.25, 18), stof(0xff6a13), x, 0.7, 0); erbij(new T.CylinderGeometry(0.2, 0.27, 0.26, 18), stof(0xffffff), x, 0.72, 0); erbij(new T.BoxGeometry(0.85, 0.09, 0.85), stof(0xd9480f), x, 0.05, 0); } }
    else if (t === '🎒') { const l = stof(0xe50063); erbij(new T.BoxGeometry(1.25, 1.35, 0.75), l, 0, 0.7, 0); erbij(new T.CylinderGeometry(0.625, 0.625, 0.75, 20), l, 0, 1.37, 0, Math.PI / 2); erbij(new T.BoxGeometry(0.9, 0.6, 0.25), stof(0xffb000), 0, 0.45, 0.45); erbij(new T.TorusGeometry(0.2, 0.06, 8, 16), stof(0x5b0b2e), 0, 2.02, 0); }
    else if (t === '🧹') { const b = stof(0x2f8f86, { metalness: 0.2 }); erbij(new T.CylinderGeometry(0.62, 0.5, 1.45, 20), b, 0, 0.73, 0); erbij(new T.TorusGeometry(0.62, 0.07, 8, 24), stof(0xe8eef2), 0, 1.46, 0, Math.PI / 2); erbij(new T.CylinderGeometry(0.07, 0.07, 1.5, 8), stof(0xb9773a), 0.2, 1.9, 0, 0, -0.35); }
    else if (t === '🍌') { const gl = stof(0xffd91a, { emissive: 0x5a4300, emissiveIntensity: 0.5 }); for (let i = 0; i < 3; i++) { const a = i * 2.1, p = erbij(new T.ConeGeometry(0.24, 1.2, 10), gl, Math.sin(a) * 0.5, 0.2, Math.cos(a) * 0.5); p.lookAt(Math.sin(a) * 9, 0.2, Math.cos(a) * 9); p.rotateX(Math.PI / 2); } erbij(new T.ConeGeometry(0.26, 0.95, 10), gl, 0, 0.6, 0); }
    else {   // de bliksem: draait en gloeit
      const s = new T.Shape(); [[0.25, 1.1], [-0.55, -0.1], [-0.05, -0.1], [-0.3, -1.1], [0.55, 0.2], [0.05, 0.2]].forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath();
      const geo = new T.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false }); geo.translate(0, 0, -0.11);
      g.userData.draai = erbij(geo, new T.MeshStandardMaterial({ color: 0xffe14f, emissive: 0xffc400, emissiveIntensity: 1.7, roughness: 0.3 }), 0, 1.5, 0);
      const gl = erbij(new T.PlaneGeometry(4.2, 4.2), new T.MeshBasicMaterial({ map: vlekTextuur('rgba(255,225,90,1)'), transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false }), 0, 0.06, 0, -Math.PI / 2); gl.renderOrder = 2;
    }
    g.visible = false; scene.add(g); return g;
  }
  const bak = {}; for (const t in VOORRAAD) bak[t] = Array.from({ length: VOORRAAD[t] }, () => maakDing(t));

  const comp = new EffectComposer(r, { frameBufferType: T.HalfFloatType, multisampling: 0 });
  comp.addPass(new RenderPass(scene, cam));
  const bloei = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, intensity: 0.7, radius: 0.7, levels: 5 });
  comp.addPass(new EffectPass(cam, bloei, new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }), new HueSaturationEffect({ saturation: 0.14 }), new VignetteEffect({ offset: 0.3, darkness: 0.36 }), new SMAAEffect({ preset: SMAAPreset.LOW })));
  // weerspiegeling van de lucht op de lak
  const pmrem = new T.PMREMGenerator(r), env = new T.Scene(); env.add(new T.Mesh(wereld.lucht.geometry, wereld.lucht.material)); let rt = null, envTijd = 0;
  function spiegel() { const n = pmrem.fromScene(env, 0, 1, 1200); if (rt) rt.dispose(); rt = n; scene.environment = rt.texture; }
  spiegel();

  function maat() { W = cv2.clientWidth; H = cv2.clientHeight; r.setPixelRatio(pr); r.setSize(W, H, false); comp.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); }
  const B = { x: 0, y: 0, hoek: 0 }; let tijd = 0, vx = 0, oudX = 0, oudDx = 0, fov = 62, n = 0, som = 0, traagst = 0, zone = 0, vorigeKlap = 0, vorigeTurbo = 0;
  function zet(o, x, z) { buigPunt(z, B); o.position.set(x + B.x, B.y, z); o.rotation.y = B.hoek; }
  /* s = de stand van het spel. Geeft false als 3D hier niet goed gaat: dan tekent het spel weer in 2D. */
  function teken(s, dt) {
    if (kapot) return false;
    if (cv2.clientWidth !== W || cv2.clientHeight !== H) maat();
    tijd += dt; const meter = s.weg * M, v = s.loopt ? s.snel * 0.62 * M : 0;
    const zn = s.afst > 70 ? 0 : s.afst > 32 ? 1 : 2; if (zn > zone) { zone = zn; wereld.zetZone(ZONES[zn]); envTijd = 3.7; }
    if (envTijd > 0) { const voor = envTijd; envTijd -= dt; if (envTijd <= 0 || Math.floor(voor) !== Math.floor(envTijd)) spiegel(); }
    BUIG.uBuig.value.x = rustig ? 0 : Math.sin(s.weg / 190) * 0.0011;
    const x = (s.mx - 1) * BAAN; vx += ((dt > 0 ? (x - oudX) / dt : 0) - vx) * Math.min(1, dt * 12); oudX = x;
    zet(mij.groep, x, 0); mij.groep.rotation.y += klem(-vx * 0.03, -0.34, 0.34) + (s.klap > 0 && !rustig ? Math.sin(tijd * 26) * 0.16 * s.klap : 0); mij.groep.rotation.z = klem(vx * 0.006, -0.09, 0.09);
    mij.update(dt, v, tijd); mij.lijf.visible = !(s.klap > 0 && Math.floor(tijd * 10) % 2); for (const w of mij.wielen) w.visible = mij.lijf.visible;
    const dz = -(s.ver - 1.6) * M - 3.4, dx = (s.dx - 1) * BAAN; zet(dief.groep, dx, dz); dief.groep.rotation.y += dt > 0 ? klem(-(dx - oudDx) / dt * 0.03, -0.3, 0.3) : 0; oudDx = dx; dief.update(dt, v, tijd);
    bel.rotation.z = rustig ? 0 : Math.sin(tijd * 9) * 0.28;
    for (const t in bak) { let i = 0; for (const d of s.dingen) { if (d.t !== t || i >= bak[t].length || d.weg) continue; const g = bak[t][i++], z = -(d.z - 1.6) * M; g.visible = z < 7; zet(g, (d.b - 1) * BAAN, z); g.position.y += d.v * 0.06; if (d.v > 0) g.rotation.x = d.v * 0.12; else g.rotation.x = 0; if (g.userData.draai) { g.userData.draai.rotation.y = tijd * 3; g.userData.draai.position.y = 1.5 + Math.sin(tijd * 4) * 0.15; } } for (; i < bak[t].length; i++) bak[t][i].visible = false; }
    vlam.visible = s.turbo > 0; if (vlam.visible) { const f = 0.8 + Math.random() * 0.5; vlam.scale.set(f, 1, 0.8 + Math.random() * 0.8); }
    if (s.klap > vorigeKlap) { fx.op('vonk', x, 0.8, meter / LENGTE + 0.6); fx.op('rook', x, 0.6, meter / LENGTE + 0.5); } vorigeKlap = s.klap;
    if (s.turbo > vorigeTurbo) fx.op('munt', x, 1.2, meter / LENGTE + 0.4, 1.4); vorigeTurbo = s.turbo;
    wereld.vrij = null; wereld.update(dt, meter, cam); const nacht = wereld.palet.nacht; lampMat.opacity = klem((nacht - 0.25) / 0.6, 0, 1) * 0.75;
    fx.zetDoorlopend(mij, v, { uitlaat: s.loopt, stof: false }); fx.update(dt, meter / LENGTE, cam, v, rustig ? 0 : s.turbo > 0 ? 1 : 0.18);
    const doel = 60 + (cam.aspect < 1.15 ? 6 : 0) + (rustig ? 0 : s.turbo > 0 ? 14 : 0); fov += (doel - fov) * Math.min(1, dt * 5); cam.fov = fov; cam.updateProjectionMatrix();
    const sch = !rustig && s.klap > 0.5 ? (s.klap - 0.5) * 0.5 : 0, rust = !s.loopt && !s.klaar;
    cam.position.set(x * 0.62 + (Math.random() - 0.5) * sch + (rust ? 2.6 : 0), 4.3 + (Math.random() - 0.5) * sch - (rust ? 1.4 : 0), 9.4 - (rust ? 1.2 : 0)); buigPunt(-24, B); cam.lookAt(x * 0.5 + B.x * 0.7, 1.3, -14); if (!rustig) cam.rotateZ(klem(-vx * 0.004, -0.05, 0.05));
    bloei.intensity = 0.45 + wereld.palet.bloei * 0.5; scene.environmentIntensity = 0.95 - nacht * 0.55;
    comp.render(dt);
    /* te traag? Eerst minder scherp (bij heel traag meteen het minst scherp). Is het dan nog onder de 15 beelden per seconde, of twee rondes onder de 20, dan terug naar 2D.
       Een losse hapering telt niet mee: elke meting is hooguit een kwart seconde en twee trage rondes moeten op elkaar volgen. */
    if (s.loopt && dt > 0) { n++; som += Math.min(s.echt, 0.25); if (n >= 30) { const g = som / n; n = 0; som = 0;
      if (g > 0.034 && pr > 0.7) { pr = g > 0.06 ? 0.7 : Math.max(0.7, pr * 0.75); W = 0; traagst = 0; }
      else if (g > 0.065 || (g > 0.05 && ++traagst > 1)) return false; else if (g <= 0.05) traagst = 0; } }
    return true;
  }
  return { cv, teken, weg() { BUIG.uBuig.value.x = 0; try { comp.dispose(); pmrem.dispose(); if (rt) rt.dispose(); r.dispose(); r.forceContextLoss(); } catch (e) { /* al weg */ } cv.remove(); } };
}
