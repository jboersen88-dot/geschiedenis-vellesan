// Poederrit 2.0 · de snowboarder. Zelf opgebouwd uit ronde vormen, met een eigen houding per moment.
// Lokale assen: het board ligt langs z (neus = -z), de tenen wijzen naar +x, omhoog is +y.
// Regular stance: linkervoet voor (-z), de rijder kijkt naar +x en draait het hoofd naar voren.

import {
  Group, Mesh, CapsuleGeometry, SphereGeometry, BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape,
  MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, Vector3, Quaternion, Color, MathUtils
} from './motor.js?v=20261218d';

export const STANDAARD_UITRUSTING = {
  jas: '#ff6f61', jasAccent: '#ffd166', broek: '#24324a', helm: '#f4f6fb', helmMotief: '', bril: 'oranje', handschoen: '#1d2433',
  board: 'golf',
};
const BRIL = { oranje: 0xff8a2a, blauw: 0x3aa0ff, groen: 0x29d39a, paars: 0xb06bff, regenboog: 0xe9edf5 };
const BOARD = {
  golf: ['#0f6b63', '#2f8f86', '#ff8d90', '#f6f0e6'],
  nacht: ['#141b2d', '#283a63', '#7cc6ff', '#e6f2ff'],
  zon: ['#ff7a3d', '#ffb347', '#ffe08a', '#3b1f0e'],
  bos: ['#123d2f', '#1f5f4e', '#7fd8be', '#f6f0e6'],
  goud: ['#b9840f', '#ffd75a', '#fff3c2', '#6b4c0a'],
};

// Vlammen rondom de helm: geel aan de rand, via oranje naar rood, op mat zwart.
function vlamTextuur() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#16181d'; g.fillRect(0, 0, 512, 256);
  const grad = g.createLinearGradient(0, 256, 0, 40);
  grad.addColorStop(0, '#ffe066'); grad.addColorStop(0.35, '#ff9f1c'); grad.addColorStop(0.75, '#e8432e'); grad.addColorStop(1, '#a3161f');
  g.fillStyle = grad;
  const n = 9, w = 512 / n;
  g.beginPath();
  g.moveTo(0, 256);
  for (let i = 0; i < n; i++) {
    const x0 = i * w, top = 70 + (i % 3) * 26;            // tongen van verschillende hoogte
    g.bezierCurveTo(x0 + w * 0.15, 200, x0 + w * 0.05, top + 60, x0 + w * 0.42, top);
    g.bezierCurveTo(x0 + w * 0.48, top + 55, x0 + w * 0.7, top + 70, x0 + w * 0.62, 150);
    g.bezierCurveTo(x0 + w * 0.8, 175, x0 + w * 0.9, 205, x0 + w, 226);
  }
  g.lineTo(512, 256); g.closePath(); g.fill();
  // een dunne lichte rand langs de vlammen
  g.strokeStyle = 'rgba(255,240,180,.55)'; g.lineWidth = 3; g.stroke();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// regenboogbril: een kleurverloop over het glas (de glans alleen werd een bleek blauw)
function regenboogTextuur() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 8;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 256, 0);
  ['#5fb8ff', '#a66bff', '#ff6f91', '#ffb84d', '#ffe066', '#4fd6a4'].forEach((k, i, a) => grad.addColorStop(i / (a.length - 1), k));
  g.fillStyle = grad; g.fillRect(0, 0, 256, 8);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

function boardTextuur(stijl) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 96;
  const g = c.getContext('2d');
  const kleuren = BOARD[stijl] || BOARD.golf;
  const grad = g.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, kleuren[0]); grad.addColorStop(0.5, kleuren[1]); grad.addColorStop(1, kleuren[0]);
  g.fillStyle = grad; g.fillRect(0, 0, 512, 96);
  g.strokeStyle = kleuren[2]; g.lineWidth = 9;
  for (let i = -2; i < 9; i++) {
    g.beginPath();
    for (let x = 0; x <= 512; x += 8) {
      const y = 48 + Math.sin((x / 512) * Math.PI * 4 + i) * 22 + i * 4 - 16;
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.globalAlpha = 0.18 + (i % 3) * 0.08; g.stroke();
  }
  g.globalAlpha = 1;
  g.fillStyle = kleuren[3];
  g.font = 'bold 36px Inter, Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('VELLESAN FREERIDE', 256, 50);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function maakBoardGeo() {
  // omtrek van een board met taille, van bovenaf gezien (x = breedte, y = lengte)
  const L = 1.56, B = 0.29, taille = 0.022;
  const s = new Shape();
  const n = 24;
  const punten = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;                     // 0 = staart, 1 = neus
    const y = -L / 2 + t * L;
    const eind = Math.abs(y) > L / 2 - 0.16;
    let x = B / 2 - taille * Math.sin(t * Math.PI);
    if (eind) {
      const u = (Math.abs(y) - (L / 2 - 0.16)) / 0.16;
      x *= Math.sqrt(Math.max(0, 1 - u * u * 0.85));
    }
    punten.push([x, y]);
  }
  s.moveTo(punten[0][0], punten[0][1]);
  for (const [x, y] of punten) s.lineTo(x, y);
  for (let i = punten.length - 1; i >= 0; i--) s.lineTo(-punten[i][0], punten[i][1]);
  const geo = new ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 4 });
  // plat leggen: shape-y wordt -z (neus naar voren), extrude-z wordt hoogte
  const p = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let yy = z - 0.011;
    const az = Math.abs(y);
    if (az > 0.55) yy += Math.pow((az - 0.55) / 0.23, 2) * 0.055;   // neus en staart omhoog
    p.setXYZ(i, x, yy, -y);
    uv.setXY(i, (y + L / 2) / L, (x + B / 2) / B);
  }
  geo.computeVertexNormals();
  return geo;
}

// Een capsule tussen twee punten zetten.
const _a = new Vector3(), _b = new Vector3(), _d = new Vector3(), _q = new Quaternion(), _y = new Vector3(0, 1, 0);
function tussen(mesh, a, b) {
  _d.subVectors(b, a);
  const l = _d.length();
  mesh.position.copy(a).addScaledVector(_d, 0.5);
  _q.setFromUnitVectors(_y, _d.multiplyScalar(1 / (l || 1)));
  mesh.quaternion.copy(_q);
  mesh.scale.set(1, l, 1);
}

// Twee-botten-IK: knie of elleboog tussen begin en eind, buigend naar 'buig'.
const _m = new Vector3(), _n = new Vector3(), _p = new Vector3();
function ik(begin, eind, l1, l2, buig, uit) {
  _d.subVectors(eind, begin);
  let d = _d.length();
  const max = (l1 + l2) * 0.999;
  if (d > max) { _d.multiplyScalar(max / d); d = max; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  _m.copy(_d).normalize();
  _n.copy(buig).addScaledVector(_m, -buig.dot(_m)).normalize();
  uit.copy(begin).addScaledVector(_m, a).addScaledVector(_n, h);
  return uit;
}

// Waar de handen het board vastpakken bij elke grab: [voorste hand, achterste hand] (null = die hand blijft vrij).
// Indy: achterste hand aan de tenen. Mute: voorste hand aan de tenen. Japan: Mute, maar het board ver naar achteren.
// Method: voorste hand aan de hielen. Melon: voorste hand aan de hielen, tussen je voeten. Stalefish: achterste hand aan de hielen.
// Nose grab, Tail grab, Crail (achterste hand naar de neus). Raket: beide handen, neus en tail.
const GRAB_HAND = {
  indy: [null, [0.15, 0.06, 0.05]],
  mute: [[0.15, 0.06, -0.07], null],
  japan: [[0.17, 0.14, 0.1], null],
  method: [[-0.15, 0.06, -0.05], null],
  melon: [[-0.15, 0.06, 0.03], null],
  stalefish: [null, [-0.15, 0.06, 0.12]],
  nose: [[0, 0.06, -0.66], null],
  tail: [null, [0, 0.06, 0.66]],
  crail: [null, [0.1, 0.06, -0.48]],
  raket: [[0.05, 0.06, -0.62], [0.05, 0.06, 0.62]],
};

export class Rijder {
  constructor(uitrusting = STANDAARD_UITRUSTING) {
    this.groep = new Group();          // volgt de grond en de richting
    this.draai = new Group();          // draaipunt bij de heup: tricks, flips en op de kant staan
    this.draai.position.y = 0.85;
    this.draai.rotation.order = 'YXZ';
    this.groep.add(this.draai);
    this.lijf = new Group();           // het lichaam zelf, met de voeten op het board
    this.lijf.position.y = -0.85;
    this.draai.add(this.lijf);
    this.u = { ...STANDAARD_UITRUSTING, ...uitrusting };
    this.maak();
    this.houding = { hurk: 0.25, leun: 0, draai: 0, armen: 0, grab: 0, grabSoort: '', lucht: 0, tijd: 0, wiebel: 0 };
  }

  maak() {
    const u = this.u;
    const jas = new MeshStandardMaterial({ color: u.jas, roughness: 0.62, metalness: 0 });
    const jasAccent = new MeshStandardMaterial({ color: u.jasAccent, roughness: 0.6 });
    const broek = new MeshStandardMaterial({ color: u.broek, roughness: 0.78 });
    const handschoen = new MeshStandardMaterial({ color: u.handschoen, roughness: 0.7 });
    const schoen = new MeshStandardMaterial({ color: 0x23262e, roughness: 0.6 });
    const binding = new MeshStandardMaterial({ color: 0x111317, roughness: 0.4, metalness: 0.3 });
    const helm = new MeshPhysicalMaterial({ color: u.helm, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 });
    const bril = new MeshPhysicalMaterial({ color: BRIL.oranje, metalness: 0.9, roughness: 0.08, clearcoat: 1, iridescence: 0.6 });
    const brilBand = new MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.7 });
    const huid = new MeshStandardMaterial({ color: 0xd9a27f, roughness: 0.7 });
    const nek = new MeshStandardMaterial({ color: u.jasAccent, roughness: 0.85 });
    this.materialen = { jas, jasAccent, broek, handschoen, helm, bril, nek };

    const L = this.lijf;
    const schaduw = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };

    // board
    this.boardTop = new MeshStandardMaterial({ map: boardTextuur(u.board), roughness: 0.35, metalness: 0.05 });
    const board = schaduw(new Mesh(maakBoardGeo(), [this.boardTop, new MeshStandardMaterial({ color: 0x111111, roughness: 0.3 })]));
    board.geometry.groups.forEach((gr, i) => { gr.materialIndex = i === 0 ? 0 : 1; });
    board.position.y = 0.012;
    this.board = board;
    L.add(board);

    // bindingen en schoenen (staan vast op het board)
    this.voet = [new Vector3(0.0, 0.1, -0.27), new Vector3(0.0, 0.1, 0.27)];
    this.voetHoek = [0.26, -0.1];       // duck stance
    for (let i = 0; i < 2; i++) {
      const b = schaduw(new Mesh(new BoxGeometry(0.27, 0.05, 0.13), binding));
      b.position.set(0, 0.045, this.voet[i].z);
      b.rotation.y = this.voetHoek[i];
      L.add(b);
      const s = schaduw(new Mesh(new CapsuleGeometry(0.065, 0.16, 4, 10), schoen));
      s.rotation.z = Math.PI / 2;
      s.position.set(0.01, 0.09, this.voet[i].z);
      s.rotation.y = this.voetHoek[i];
      L.add(s);
    }

    // benen
    this.lBoven = 0.44; this.lOnder = 0.44;
    const dij = new CapsuleGeometry(0.085, 1, 4, 10); dij.translate(0, 0, 0);
    const scheen = new CapsuleGeometry(0.07, 1, 4, 10);
    this.dijen = [schaduw(new Mesh(dij, broek)), schaduw(new Mesh(dij, broek))];
    this.schenen = [schaduw(new Mesh(scheen, broek)), schaduw(new Mesh(scheen, broek))];
    for (const m of [...this.dijen, ...this.schenen]) L.add(m);
    this.knieen = [new Vector3(), new Vector3()];

    // heup en romp
    this.heup = schaduw(new Mesh(new SphereGeometry(0.16, 16, 12), broek));
    this.heup.scale.set(1, 0.8, 1.25);
    L.add(this.heup);
    this.romp = new Group();
    L.add(this.romp);
    const torso = schaduw(new Mesh(new CapsuleGeometry(0.19, 0.3, 6, 14), jas));
    torso.scale.set(1, 1, 1.18);
    torso.position.y = 0.28;
    this.romp.add(torso);
    const streep = schaduw(new Mesh(new CylinderGeometry(0.205, 0.205, 0.07, 18, 1, true), jasAccent));
    streep.scale.set(1, 1, 1.18);
    streep.position.y = 0.22;
    this.romp.add(streep);
    const kraag = schaduw(new Mesh(new CylinderGeometry(0.1, 0.13, 0.12, 14), nek));
    kraag.position.y = 0.6;
    this.romp.add(kraag);

    // hoofd met helm en bril
    this.hoofd = new Group();
    this.hoofd.position.y = 0.72;
    this.romp.add(this.hoofd);
    const gezicht = schaduw(new Mesh(new SphereGeometry(0.105, 16, 12), huid));
    gezicht.scale.set(0.92, 1.05, 0.95);
    this.hoofd.add(gezicht);
    const helmMesh = schaduw(new Mesh(new SphereGeometry(0.135, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), helm));
    helmMesh.position.y = 0.02;
    helmMesh.scale.set(1, 1, 1.08);
    this.hoofd.add(helmMesh);
    const band = schaduw(new Mesh(new CylinderGeometry(0.128, 0.128, 0.055, 20, 1, true), brilBand));
    band.position.y = 0.015;
    this.hoofd.add(band);
    // bril aan de voorkant van het hoofd (hoofd kijkt naar +x)
    const glas = new Mesh(new SphereGeometry(0.075, 16, 10, Math.PI - 0.95, 1.9, Math.PI * 0.33, Math.PI * 0.3), bril);
    glas.scale.set(1.45, 1, 1.25);
    glas.position.set(0.035, 0.005, 0);
    this.hoofd.add(glas);
    this.glas = glas;
    this.zetKleuren(u);

    // armen
    this.lArm = 0.3; this.lOnderArm = 0.29;
    const arm = new CapsuleGeometry(0.06, 1, 4, 10);
    this.bovenArmen = [schaduw(new Mesh(arm, jas)), schaduw(new Mesh(arm, jas))];
    this.onderArmen = [schaduw(new Mesh(arm, jas)), schaduw(new Mesh(arm, jas))];
    this.handen = [schaduw(new Mesh(new SphereGeometry(0.068, 12, 10), handschoen)), schaduw(new Mesh(new SphereGeometry(0.068, 12, 10), handschoen))];
    for (const m of [...this.bovenArmen, ...this.onderArmen, ...this.handen]) L.add(m);
    this.ellebogen = [new Vector3(), new Vector3()];

    this.tmp = { heup: new Vector3(), enkel: new Vector3(), schouder: new Vector3(), hand: new Vector3(), buig: new Vector3(), v: new Vector3() };
  }

  // Zet de houding: wordt elke frame aangeroepen.
  pose(dt) {
    const h = this.houding;
    h.tijd += dt;
    const t = this.tmp;
    const hurk = MathUtils.clamp(h.hurk, 0, 1);
    // heuphoogte en -positie: zakken bij hurken, naar de binnenkant van de bocht leunen
    // bij een grab trek je je knieën op en buig je naar je board (tenen-kant voorover, hielen-kant iets minder)
    const tuck = MathUtils.clamp(h.grab, 0, 1);
    const hielGrab = h.grabSoort === 'method' || h.grabSoort === 'melon' || h.grabSoort === 'stalefish';
    const heupY = 0.96 - hurk * 0.36 - tuck * 0.24;
    const heupX = -0.04 + hurk * 0.06 + h.leun * 0.12;
    const heupZ = Math.sin(h.draai) * 0.05;
    t.heup.set(heupX, heupY, heupZ);
    this.heup.position.copy(t.heup); this.heup.position.y += 0.02;
    this.heup.rotation.y = h.draai * 0.35;

    // benen met IK, knieen buigen naar de tenen (+x) en iets naar buiten
    for (let i = 0; i < 2; i++) {
      const v = this.voet[i];
      t.enkel.set(v.x + 0.0, 0.13, v.z);
      const heupPunt = t.v.set(t.heup.x, t.heup.y - 0.04, t.heup.z + (i === 0 ? -0.11 : 0.11));
      t.buig.set(1, 0, i === 0 ? -0.25 : 0.25);
      ik(heupPunt, t.enkel, this.lBoven, this.lOnder, t.buig, this.knieen[i]);
      tussen(this.dijen[i], heupPunt, this.knieen[i]);
      tussen(this.schenen[i], this.knieen[i], t.enkel);
    }

    // romp: iets voorover, draait met de schouders mee, leunt mee in de bocht
    this.romp.position.copy(t.heup); this.romp.position.y += 0.06;
    const voorover = 0.18 + hurk * 0.45 + h.lucht * 0.1 + tuck * (hielGrab ? 0.12 : 0.42);
    this.romp.rotation.set(0, 0, 0);
    this.romp.rotation.order = 'YXZ';
    this.romp.rotation.y = h.draai * 0.8 + 0.25;
    this.romp.rotation.z = -voorover + h.leun * 0.25;
    this.romp.rotation.x = h.leun * 0.35;
    // hoofd kijkt in de rijrichting (naar -z)
    this.hoofd.rotation.set(0, 0, 0);
    this.hoofd.rotation.order = 'YXZ';
    this.hoofd.rotation.y = 1.1 - this.romp.rotation.y * 0.6;
    this.hoofd.rotation.z = voorover * 0.7;
    this.romp.updateMatrixWorld(true);

    // armen: in balans, wijd in de lucht, of een grab
    const ademen = Math.sin(h.tijd * 2.1) * 0.02;
    for (let i = 0; i < 2; i++) {
      const kant = i === 0 ? -1 : 1;        // 0 = voorste arm (naar -z), 1 = achterste
      t.schouder.set(0.0, 0.5, kant * 0.21).applyMatrix4(this.romp.matrix);
      const wijd = 0.35 + h.armen * 0.35 + h.lucht * 0.15;
      t.hand.set(0.18 + h.leun * 0.1, 0.22 + h.armen * 0.25 + ademen, kant * (0.3 + wijd * 0.45));
      t.hand.applyMatrix4(this.romp.matrix);
      // grab: hand naar de rand van het board
      if (h.grab > 0.01) {
        let doel = null;
        const _g = this.tmp.grab || (this.tmp.grab = new Vector3());
        // +x is de kant van je tenen, −x je hielen, −z de neus. i = 0 de voorste hand, i = 1 de achterste.
        const G = GRAB_HAND[h.grabSoort];
        if (G && G[i]) doel = _g.set(G[i][0], G[i][1], G[i][2]);
        if (doel) t.hand.lerp(doel, MathUtils.clamp(h.grab, 0, 1));
      }
      t.buig.set(-0.4, -1, kant * 0.6);
      ik(t.schouder, t.hand, this.lArm, this.lOnderArm, t.buig, this.ellebogen[i]);
      tussen(this.bovenArmen[i], t.schouder, this.ellebogen[i]);
      tussen(this.onderArmen[i], this.ellebogen[i], t.hand);
      this.handen[i].position.copy(t.hand);
    }
  }

  // De uitrusting aanpassen (winkel). Alleen wat in u staat, verandert.
  zetKleuren(u) {
    Object.assign(this.u, u);
    const m = this.materialen;
    if (u.jas) m.jas.color.set(u.jas);
    if (u.jasAccent) { m.jasAccent.color.set(u.jasAccent); m.nek.color.set(u.jasAccent); }
    if (u.broek) m.broek.color.set(u.broek);
    if (u.handschoen) m.handschoen.color.set(u.handschoen);
    if (u.helm || u.helmMotief !== undefined) {
      const motief = this.u.helmMotief || '';
      if (m.helm.map) { m.helm.map.dispose(); m.helm.map = null; }
      if (motief === 'vlam') { m.helm.map = vlamTextuur(); m.helm.color.set('#ffffff'); m.helm.metalness = 0; m.helm.roughness = 0.3; }
      else if (motief === 'goud') { m.helm.color.set('#e2b84a'); m.helm.metalness = 1; m.helm.roughness = 0.24; }
      else { m.helm.color.set(this.u.helm); m.helm.metalness = 0; m.helm.roughness = 0.32; }
      m.helm.needsUpdate = true;
    }
    if (u.bril) {
      const regenboog = u.bril === 'regenboog';
      m.bril.color.set(regenboog ? 0xffffff : (BRIL[u.bril] || BRIL.oranje));
      if (regenboog !== !!m.bril.map) {
        if (m.bril.map) { m.bril.map.dispose(); m.bril.map = null; }
        if (regenboog) m.bril.map = regenboogTextuur();
        m.bril.needsUpdate = true;
      }
      m.bril.iridescence = regenboog ? 0.4 : 0.6;
      m.bril.iridescenceIOR = regenboog ? 2.1 : 1.3;
      m.bril.iridescenceThicknessMinimum = regenboog ? 250 : 100;
      m.bril.iridescenceThicknessMaximum = regenboog ? 900 : 400;
    }
    if (u.board) {
      if (this.boardTop.map) this.boardTop.map.dispose();
      this.boardTop.map = boardTextuur(u.board);
      const goud = u.board === 'goud';
      // goud: een beetje metaal, niet te veel, anders spiegelt hij de lucht en wordt hij donker olijfgroen
      this.boardTop.metalness = goud ? 0.4 : 0.05;
      this.boardTop.roughness = goud ? 0.3 : 0.35;
      this.boardTop.needsUpdate = true;
    }
  }
}
