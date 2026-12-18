// EduRacer 3D · special effects: vonken, stof, rook, glitter (three.quarks, MIT), weggeduwde auto's en
// pionnen met echte natuurkunde (cannon-es, MIT) en snelheidsstrepen.
// Alles wat op de weg gebeurt, schuift mee met de weg: zulke effecten hangen in de groep 'weg'.

import * as T from './motor.js?v=20261218a';
import { Q, CANNON } from './motor.js?v=20261218a';
import { LENGTE, buigPunt, doek } from './wereld.js?v=20261218a';

const rnd = (a, b) => a + Math.random() * (b - a);
const BP = { x: 0, y: 0, hoek: 0 };
const V3 = (x, y, z) => new Q.Vector3(x, y, z);
const V4 = (r, g, b, a) => new Q.Vector4(r, g, b, a);
const C = (hex, a = 1) => { const c = new T.Color(hex); return V4(c.r, c.g, c.b, a); };
const KLEUR = (hex) => { const c = new T.Color(hex); return V3(c.r, c.g, c.b); };

// ---- texturen voor de deeltjes ----
function zachtTex() {
  return doek(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.65)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
}
function sterTex() {
  return doek(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.18);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = i % 2 ? w * 0.09 : w * 0.48;
      g.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r);
    }
    g.closePath(); g.fill();
  }, false);
}
function rookTex() {
  return doek(128, 128, (g, w, h) => {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * w * 0.2;
      const x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d, r = rnd(w * 0.16, w * 0.3);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.32)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  }, false);
}
function confettiTex() {
  return doek(32, 32, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(4, 9, w - 8, h - 18); }, false);
}

// Grootte over het leven: snel groeien en dan krimpen, of rustig groeien (rook).
const KRIMP = () => new Q.SizeOverLife(new Q.PiecewiseBezier([[new Q.Bezier(0.6, 1, 0.8, 0), 0]]));
const GROEI = () => new Q.SizeOverLife(new Q.PiecewiseBezier([[new Q.Bezier(0.4, 0.9, 1.25, 1.5), 0]]));
const VERVAAG = (kleuren) => new Q.ColorOverLife(new Q.Gradient(kleuren || [[V3(1, 1, 1), 0], [V3(1, 1, 1), 1]], [[1, 0], [1, 0.45], [0, 1]]));

export class Fx {
  constructor(scene, niveau) {
    this.scene = scene;
    this.niveau = niveau;                      // { deeltjes: 0..1 }
    this.batch = new Q.BatchedRenderer();
    scene.add(this.batch);
    this.weg = new T.Group(); this.weg.name = 'fx-weg'; scene.add(this.weg);
    this.dM = 0;                               // afgelegd (in rijstroken) bij de laatste update
    this.tex = { zacht: zachtTex(), ster: sterTex(), rook: rookTex(), confetti: confettiTex() };
    const mat = (map, add) => new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending });
    this.mat = {
      ster: mat(this.tex.ster, true), gloed: mat(this.tex.zacht, true), rook: mat(this.tex.rook, false),
      stof: mat(this.tex.rook, false), confetti: new T.MeshBasicMaterial({ map: this.tex.confetti, transparent: true, depthWrite: false, side: T.DoubleSide })
    };
    this.soorten = {};
    this.maakSoorten();
    this.maakNatuur();
    this.maakStrepen();
  }

  // ---------------------------------------------------------------------------------------------
  // Deeltjes
  // ---------------------------------------------------------------------------------------------
  systeem(p, opties = {}) {
    const ps = new Q.ParticleSystem(Object.assign({
      duration: 1, looping: false, worldSpace: false, autoDestroy: false,
      shape: new Q.PointEmitter(), startLife: new Q.IntervalValue(0.4, 0.8), startSpeed: new Q.IntervalValue(2, 5),
      startSize: new Q.IntervalValue(0.2, 0.4), startColor: new Q.ConstantColor(V4(1, 1, 1, 1)),
      emissionOverTime: new Q.ConstantValue(0), emissionBursts: [], renderOrder: 2
    }, p));
    (opties.gedrag || []).forEach((b) => ps.addBehavior(b));
    ps.emitter.name = 'fx-' + (opties.naam || 'deeltjes');
    this.batch.addSystem(ps);
    return ps;
  }
  burstSoort(naam, aantal, maak) {
    const lijst = [];
    for (let i = 0; i < aantal; i++) { const ps = maak(); ps.pause(); this.weg.add(ps.emitter); lijst.push(ps); }
    this.soorten[naam] = { lijst, i: 0 };
  }
  burst(n) { return { time: 0, count: new Q.ConstantValue(Math.max(1, Math.round(n * this.niveau.deeltjes))), cycle: 1, interval: 0.01, probability: 1 }; }

  maakSoorten() {
    // munt: gouden sterretjes en een gloed
    this.burstSoort('munt', 4, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 0.25 }), startLife: new Q.IntervalValue(0.35, 0.7), startSpeed: new Q.IntervalValue(2.5, 6),
      startSize: new Q.IntervalValue(0.22, 0.5), startColor: new Q.ColorRange(C('#fff3a6'), C('#ffc21a')),
      emissionBursts: [this.burst(16)], material: this.mat.ster, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'munt', gedrag: [KRIMP(), new Q.ApplyForce(V3(0, -1, 0), new Q.ConstantValue(6)), VERVAAG()] }));
    // benzine: groene belletjes omhoog
    this.burstSoort('vaatje', 3, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 0.5 }), startLife: new Q.IntervalValue(0.5, 1.0), startSpeed: new Q.IntervalValue(1.5, 4),
      startSize: new Q.IntervalValue(0.25, 0.55), startColor: new Q.ColorRange(C('#b6ffd3'), C('#27e07a')),
      emissionBursts: [this.burst(22)], material: this.mat.gloed, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'vaatje', gedrag: [KRIMP(), new Q.ApplyForce(V3(0, 1, 0), new Q.ConstantValue(5)), VERVAAG()] }));
    // botsing: vonken die wegspatten en vallen
    this.burstSoort('vonk', 3, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 0.3 }), startLife: new Q.IntervalValue(0.25, 0.6), startSpeed: new Q.IntervalValue(7, 16),
      startSize: new Q.IntervalValue(0.07, 0.14), startColor: new Q.ColorRange(C('#fff1b0'), C('#ff8a1f')),
      emissionBursts: [this.burst(34)], material: this.mat.gloed, renderMode: Q.RenderMode.StretchedBillBoard,
      rendererEmitterSettings: { speedFactor: 0.045, lengthFactor: 1 }
    }, { naam: 'vonk', gedrag: [new Q.ApplyForce(V3(0, -1, 0), new Q.ConstantValue(22)), VERVAAG([[V3(1, 0.95, 0.7), 0], [V3(1, 0.35, 0.05), 1]])] }));
    // botsing: rookwolk
    this.burstSoort('rook', 3, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 0.6 }), startLife: new Q.IntervalValue(0.7, 1.3), startSpeed: new Q.IntervalValue(0.6, 2.2),
      startSize: new Q.IntervalValue(1.2, 2.4), startColor: new Q.ColorRange(C('#d9d6d0', 0.75), C('#8e8a86', 0.7)),
      startRotation: new Q.IntervalValue(0, 6.28),
      emissionBursts: [this.burst(9)], material: this.mat.rook, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'rook', gedrag: [GROEI(), new Q.ApplyForce(V3(0, 1, 0), new Q.ConstantValue(1.2)), VERVAAG()] }));
    // landing en schans: stofring over de grond
    this.burstSoort('stof', 3, () => this.systeem({
      shape: new Q.CircleEmitter({ radius: 1.4, thickness: 0.3 }), startLife: new Q.IntervalValue(0.45, 0.9), startSpeed: new Q.IntervalValue(2.5, 6),
      startSize: new Q.IntervalValue(0.9, 1.7), startColor: new Q.ColorRange(C('#efe6d6', 0.8), C('#b8a98f', 0.7)),
      startRotation: new Q.IntervalValue(0, 6.28),
      emissionBursts: [this.burst(18)], material: this.mat.stof, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'stof', gedrag: [GROEI(), VERVAAG()] }));
    // goed antwoord en vijf op rij: confetti in alle kleuren
    this.burstSoort('feest', 2, () => this.systeem({
      shape: new Q.ConeEmitter({ radius: 1.2, angle: 0.75 }), startLife: new Q.IntervalValue(0.9, 1.6), startSpeed: new Q.IntervalValue(7, 13),
      startSize: new Q.IntervalValue(0.16, 0.3), startColor: new Q.RandomColor(V4(1, 0.82, 0.25, 1), V4(0.3, 0.85, 1, 1)),
      startRotation: new Q.IntervalValue(0, 6.28),
      emissionBursts: [this.burst(60)], material: this.mat.confetti, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'feest', gedrag: [new Q.ApplyForce(V3(0, -1, 0), new Q.ConstantValue(11)), new Q.RotationOverLife(new Q.IntervalValue(-8, 8)), VERVAAG()] }));
    // overstekers: sterretjes rond het hoofd (geen pijn, wel schrik)
    this.burstSoort('schrik', 2, () => this.systeem({
      shape: new Q.CircleEmitter({ radius: 0.35 }), startLife: new Q.IntervalValue(0.5, 0.9), startSpeed: new Q.IntervalValue(1.5, 3),
      startSize: new Q.IntervalValue(0.25, 0.45), startColor: new Q.ColorRange(C('#fff7b0'), C('#ffd23f')),
      emissionBursts: [this.burst(10)], material: this.mat.ster, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'schrik', gedrag: [KRIMP(), VERVAAG()] }));
    // schild: blauwe vonkjes in een ring
    this.burstSoort('schild', 2, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 1.8, thickness: 0.1 }), startLife: new Q.IntervalValue(0.5, 0.9), startSpeed: new Q.IntervalValue(0.5, 2),
      startSize: new Q.IntervalValue(0.25, 0.5), startColor: new Q.ColorRange(C('#b4fffb'), C('#22c7c0')),
      emissionBursts: [this.burst(36)], material: this.mat.ster, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'schild', gedrag: [KRIMP(), VERVAAG()] }));
    // fout antwoord in de poortenrace: rode wolk
    this.burstSoort('fout', 2, () => this.systeem({
      shape: new Q.SphereEmitter({ radius: 0.8 }), startLife: new Q.IntervalValue(0.5, 0.9), startSpeed: new Q.IntervalValue(1, 3),
      startSize: new Q.IntervalValue(0.8, 1.4), startColor: new Q.ColorRange(C('#ff9a9a', 0.8), C('#ef4444', 0.7)),
      emissionBursts: [this.burst(12)], material: this.mat.rook, renderMode: Q.RenderMode.BillBoard
    }, { naam: 'fout', gedrag: [GROEI(), VERVAAG()] }));

    // Doorlopend, aan de auto van de speler: uitlaat, stof van de jeep en rook van de banden.
    const los = (p, gedrag, naam) => {
      const ps = this.systeem(Object.assign({ looping: true, worldSpace: true, duration: 1 }, p), { naam, gedrag });
      this.scene.add(ps.emitter); return ps;
    };
    this.uitlaat = los({
      shape: new Q.ConeEmitter({ radius: 0.05, angle: 0.25 }), startLife: new Q.IntervalValue(0.35, 0.6), startSpeed: new Q.IntervalValue(1, 2),
      startSize: new Q.IntervalValue(0.3, 0.5), startColor: new Q.ColorRange(C('#eef1f5', 0.24), C('#b9bec6', 0.16)),
      startRotation: new Q.IntervalValue(0, 6.28), material: this.mat.rook, renderMode: Q.RenderMode.BillBoard
    }, [GROEI(), VERVAAG()], 'uitlaat');
    this.wielstof = los({
      shape: new Q.ConeEmitter({ radius: 0.4, angle: 0.5 }), startLife: new Q.IntervalValue(0.4, 0.75), startSpeed: new Q.IntervalValue(1, 2),
      startSize: new Q.IntervalValue(0.7, 1.3), startColor: new Q.ColorRange(C('#e6d7b8', 0.55), C('#b79e75', 0.45)),
      startRotation: new Q.IntervalValue(0, 6.28), material: this.mat.stof, renderMode: Q.RenderMode.BillBoard
    }, [GROEI(), VERVAAG()], 'wielstof');
    this.doorlopend = [this.uitlaat, this.wielstof];
  }

  // Start een uitbarsting op een plek op de weg: x in meter, h in meter, d in rijstroken.
  op(naam, x, h, d, schaal = 1) {
    const s = this.soorten[naam]; if (!s) return;
    const ps = s.lijst[s.i]; s.i = (s.i + 1) % s.lijst.length;
    ps.emitter.position.set(x, h, -d * LENGTE);
    ps.emitter.scale.setScalar(schaal);
    if (naam === 'feest') ps.emitter.rotation.set(-Math.PI / 2, 0, 0);
    if (naam === 'stof') ps.emitter.rotation.set(-Math.PI / 2, 0, 0);
    if (naam === 'schrik') ps.emitter.rotation.set(-Math.PI / 2, 0, 0);
    ps.restart(); ps.play();
  }

  // Doorlopende effecten bij de auto van de speler. snelheid in m/s.
  zetDoorlopend(auto, snelheid, opties) {
    const p = auto.groep.position, m = auto.model || {};
    const v = Math.max(0, snelheid), q = this.niveau.deeltjes;
    if (!this._doorl) {
      this._doorl = {
        uSnel: new Q.IntervalValue(1, 2), uAantal: new Q.ConstantValue(0), uLeven: new Q.IntervalValue(0.35, 0.6),
        sSnel: new Q.IntervalValue(1, 2), sAantal: new Q.ConstantValue(0), sLeven: new Q.IntervalValue(0.4, 0.75)
      };
      this.uitlaat.startSpeed = this._doorl.uSnel; this.uitlaat.emissionOverTime = this._doorl.uAantal; this.uitlaat.startLife = this._doorl.uLeven;
      this.wielstof.startSpeed = this._doorl.sSnel; this.wielstof.emissionOverTime = this._doorl.sAantal; this.wielstof.startLife = this._doorl.sLeven;
      this.wielstof.emitter.rotation.set(-0.25, 0, 0);
    }
    const D = this._doorl;
    // uitlaat achteraan; de rook blijft op de weg liggen terwijl jij doorrijdt
    this.uitlaat.emitter.position.set(p.x + (m.B || 1.8) * 0.28, p.y + 0.32, p.z + (m.L || 4) / 2 + 0.1);
    D.uSnel.a = v * 0.85 + 0.6; D.uSnel.b = v * 0.95 + 1.4;
    // niet tot aan de camera vliegen (die hangt 8 m achter de auto): korter leven bij hoge snelheid
    D.uLeven.b = Math.min(0.6, 4.2 / D.uSnel.b); D.uLeven.a = D.uLeven.b * 0.6;
    D.uAantal.value = opties.uitlaat ? 14 * q : 0;
    // stof achter de wielen (jeep en monstertruck, of bij een landing)
    this.wielstof.emitter.position.set(p.x, p.y + 0.25, p.z + (m.L || 4) / 2);
    D.sSnel.a = v * 0.75 + 0.5; D.sSnel.b = v * 0.95 + 1.5;
    D.sLeven.b = Math.min(0.75, 4.6 / D.sSnel.b); D.sLeven.a = D.sLeven.b * 0.55;
    D.sAantal.value = opties.stof ? 28 * q : 0;
  }

  // ---------------------------------------------------------------------------------------------
  // Natuurkunde: weggeduwde auto's en pionnen (cannon-es). Coördinaten: z = -d * LENGTE (vast op de weg).
  // ---------------------------------------------------------------------------------------------
  maakNatuur() {
    const w = new CANNON.World({ gravity: new CANNON.Vec3(0, -24, 0) });
    w.allowSleep = true;
    w.defaultContactMaterial.friction = 0.45; w.defaultContactMaterial.restitution = 0.25;
    const grond = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
    grond.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    w.addBody(grond);
    this.wereld = w; this.lijven = [];
    this._v = new CANNON.Vec3();
  }
  // Duw een voorwerp weg. info = { soort: 'auto' | 'pion', richting: -1 | 1, d, x, kegels, snelheid (m/s) }
  duw(groep, info) {
    const v = info.snelheid || 15, r = info.richting || 1, d = info.d;
    const zWeg = -d * LENGTE;
    const handvat = { klaar: false, t: 0, delen: [] };
    const nieuw = (obj, maat, massa, pos, snel, draai) => {
      const lijf = new CANNON.Body({ mass: massa, shape: new CANNON.Box(new CANNON.Vec3(maat[0] / 2, maat[1] / 2, maat[2] / 2)),
        position: new CANNON.Vec3(pos[0], pos[1], pos[2]), linearDamping: 0.08, angularDamping: 0.12 });
      lijf.velocity.set(snel[0], snel[1], snel[2]);
      lijf.angularVelocity.set(draai[0], draai[1], draai[2]);
      this.wereld.addBody(lijf);
      handvat.delen.push({ obj, lijf, half: maat[1] / 2 });
    };
    if (info.soort === 'auto') {
      const u = groep.userData || {}, B = u.B || 1.9, L = u.L || 4, H = 1.5;
      nieuw(groep, [B, H, L], 900, [info.x, H / 2 + 0.02, zWeg],
        [r * rnd(7, 10), rnd(4.5, 7), -v * rnd(0.45, 0.65)], [rnd(-1.5, 1.5) - 2.5, r * rnd(2.5, 5), -r * rnd(3, 6)]);
    } else {
      // pionnen: elke kegel vliegt los
      (info.kegels || []).forEach((k, i) => {
        if (!k.visible) return;
        const wp = new T.Vector3(); k.getWorldPosition(wp);
        const dx = wp.x - info.x;
        nieuw(k, [0.55, 0.95, 0.55], 4, [info.x + dx, 0.5, zWeg + (k.position.z || 0)],
          [r * rnd(5, 9) + dx * 2, rnd(6, 10), -v * rnd(0.7, 1.05)], [rnd(-9, 9), rnd(-6, 6), rnd(-9, 9)]);
      });
    }
    this.lijven.push(handvat);
    return handvat;
  }
  updateNatuur(dt, dM) {
    if (!this.lijven.length) return;
    this.wereld.step(1 / 60, dt, 3);
    const zBasis = dM * LENGTE;
    for (const h of this.lijven) {
      h.t += dt;
      let weg = h.t > 3.2;
      for (const del of h.delen) {
        const l = del.lijf, o = del.obj;
        const z = l.position.z + zBasis;
        if (z > 45 || l.position.y < -6) weg = weg || h.delen.length === 1;
        buigPunt(z, BP);
        // het lijf is een doos om het midden; het voorwerp staat met de onderkant op y = 0
        this._v.set(0, -del.half, 0); l.quaternion.vmult(this._v, this._v);
        if (o.parent && o.parent.isScene) {
          o.position.set(l.position.x + this._v.x + BP.x, l.position.y + this._v.y + BP.y, z + this._v.z);
          o.quaternion.set(l.quaternion.x, l.quaternion.y, l.quaternion.z, l.quaternion.w);
        } else if (o.parent) {
          // een kegel binnen de groep van een pion: zet hem in wereldcoördinaten om naar de groep
          const ouder = o.parent; ouder.position.set(0, 0, 0); ouder.rotation.set(0, 0, 0); ouder.updateMatrixWorld();
          o.position.set(l.position.x + this._v.x + BP.x, l.position.y + this._v.y + BP.y, z + this._v.z);
          o.quaternion.set(l.quaternion.x, l.quaternion.y, l.quaternion.z, l.quaternion.w);
        }
      }
      if (weg) {
        h.klaar = true;
        for (const del of h.delen) this.wereld.removeBody(del.lijf);
      }
    }
    this.lijven = this.lijven.filter((h) => !h.klaar);
  }
  wisNatuur() {
    for (const h of this.lijven) { h.klaar = true; for (const del of h.delen) this.wereld.removeBody(del.lijf); }
    this.lijven = [];
  }

  // ---------------------------------------------------------------------------------------------
  // Snelheidsstrepen: dunne lichtstrepen langs de camera als je hard gaat of springt.
  // ---------------------------------------------------------------------------------------------
  maakStrepen() {
    const n = 46, geo = new T.PlaneGeometry(0.035, 3.4); geo.rotateX(-Math.PI / 2);
    const mat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false });
    this.strepen = new T.InstancedMesh(geo, mat, n); this.strepen.frustumCulled = false; this.strepen.renderOrder = 5;
    this.strepen.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.strepenData = [];
    for (let i = 0; i < n; i++) this.strepenData.push(this.nieuweStreep({}, true));
    this.scene.add(this.strepen);
    this._m = new T.Matrix4(); this._q = new T.Quaternion(); this._p = new T.Vector3(); this._s = new T.Vector3(1, 1, 1);
  }
  nieuweStreep(s, overal) {
    const a = Math.random() * Math.PI * 2, r = rnd(2.6, 7.5);
    s.x = Math.cos(a) * r * 1.4; s.y = Math.max(0.15, 2.2 + Math.sin(a) * r * 0.8); s.z = overal ? rnd(-60, 8) : rnd(-62, -48);
    s.lengte = rnd(0.6, 1.6);
    return s;
  }
  updateStrepen(dt, snelheid, sterkte, camera) {
    const mat = this.strepen.material;
    mat.opacity += (sterkte * 0.55 - mat.opacity) * Math.min(1, dt * 4);
    this.strepen.visible = mat.opacity > 0.01;
    if (!this.strepen.visible) return;
    const cx = camera.position.x * 0.6;
    for (let i = 0; i < this.strepenData.length; i++) {
      const s = this.strepenData[i];
      s.z += snelheid * 2.2 * dt;
      if (s.z > 10) this.nieuweStreep(s, false);
      this._p.set(cx + s.x, s.y, s.z); this._s.set(1, 1, s.lengte * (0.6 + sterkte));
      this._m.compose(this._p, this._q, this._s); this.strepen.setMatrixAt(i, this._m);
    }
    this.strepen.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------------------------------------
  update(dt, dM, camera, snelheid, strepen) {
    this.dM = dM;
    this.weg.position.z = dM * LENGTE;
    this.updateNatuur(dt, dM);
    this.updateStrepen(dt, snelheid, strepen, camera);
    this.batch.update(dt);
  }

  wis() {
    this.wisNatuur();
    for (const k in this.soorten) for (const ps of this.soorten[k].lijst) { ps.restart(); ps.pause(); }
  }
}
