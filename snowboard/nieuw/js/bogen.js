// Poederrit 3D · de grote bogen op de piste: SUPER G (rechts), LAWINE (links), de FINISH, en de rode boog van de race
// tegen de Kerstman (KERST, aan het begin van zijn baan, zie kerst.js).
// Rijd door SUPER G of LAWINE en de minigame begint, midden in je vrije rit.
// Dit bestand maakt alleen het beeld. dingen.js zet de bogen op de berg, spel.js regelt de minigames.

import {
  Group, Mesh, MeshStandardMaterial, TubeGeometry, CatmullRomCurve3, Vector3, BoxGeometry,
  CylinderGeometry, CanvasTexture, SRGBColorSpace, BufferAttribute
} from './motor.js?v=20261218d';

// B = breedte tussen het hart van de buizen, H = hoogte tot het hart van de bovenste buis, R = straal van de hoeken.
export const BOOG = {
  superg: { B: 12, H: 7.6, R: 2.0, buis: 0.52, kleur: 0x2b63cf, gloed: 0x10306e, rand: 0x173f8f, voet: 0x1d2433 },
  lawine: { B: 17, H: 10, R: 2.8, buis: 0.72, kleur: 0xff7a1a, gloed: 0x8a3000, rand: 0xb83c0c, voet: 0x2a1a12 },
  finish: { B: 18, H: 6.6, R: 2.2, buis: 0.55, kleur: 0x2f8f86, gloed: 0x0d3a36, rand: 0x17473b, voet: 0x24303a },
  // rood en wit gestreept, zoals een zuurstok
  kerst: { B: 13, H: 7.2, R: 2.0, buis: 0.55, kleur: 0xffffff, gloed: 0x3a0a10, rand: 0x8f1724, voet: 0x2a1418, strepen: [0xd62839, 0xf7f4ee] },
};

const LETTER = '800 {g}px Inter, "Segoe UI", system-ui, -apple-system, sans-serif';

// De vorm van een opblaasboog: twee rechte poten, afgeronde hoeken, een rechte bovenkant en naden.
function boogGeo(b) {
  const r = b.B / 2, RH = b.R, H = b.H;
  const pts = [];
  const lijn = (ax, ay, bx, by, n) => { for (let i = 0; i < n; i++) pts.push(new Vector3(ax + (bx - ax) * (i / n), ay + (by - ay) * (i / n), 0)); };
  const hoek = (cx, cy, a0, a1, n) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push(new Vector3(cx + Math.cos(a) * RH, cy + Math.sin(a) * RH, 0)); } };
  lijn(-r, -0.9, -r, H - RH, 7);
  hoek(-r + RH, H - RH, Math.PI, Math.PI / 2, 7);
  lijn(-r + RH, H, r - RH, H, 10);
  hoek(r - RH, H - RH, Math.PI / 2, 0, 7);
  lijn(r, H - RH, r, -0.9, 7);
  pts.push(new Vector3(r, -0.9, 0));
  const nT = 160, nR = 14;
  const g = new TubeGeometry(new CatmullRomCurve3(pts, false, 'centripetal'), nT, b.buis, nR, false);
  const n = g.attributes.position.count, kl = new Float32Array(n * 3);
  const st = b.strepen ? b.strepen.map((c) => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255]) : null;
  for (let i = 0; i <= nT; i++) {
    const f = i % 8 === 0 ? 0.78 : 1;
    // strepen: om de 6 ringen een andere kleur (de kleur van het materiaal is dan wit)
    const k3 = st ? st[Math.floor(i / 6) % 2].map((c) => c * Math.pow(c, 1.2) * f) : [f, f, f];
    for (let j = 0; j <= nR; j++) { const k = i * (nR + 1) + j; kl[k * 3] = k3[0]; kl[k * 3 + 1] = k3[1]; kl[k * 3 + 2] = k3[2]; }
  }
  g.setAttribute('color', new BufferAttribute(kl, 3));
  return g;
}

// Zwart-wit geblokt stuk (finish) op (ox, oy), n blokjes breed en hoog.
function blokjes(ctx, ox, oy, n, blok) {
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    ctx.fillStyle = (i + j) % 2 ? '#ffffff' : '#17201d';
    ctx.fillRect(ox + i * blok, oy + j * blok, blok, blok);
  }
}

// Schuine waarschuwingsstrepen (lawine), zwart en geel.
function strepen(ctx, x0, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, 0, w, h); ctx.clip();
  ctx.fillStyle = '#ffd166'; ctx.fillRect(x0, 0, w, h);
  ctx.fillStyle = '#1b1410';
  for (let x = x0 - h; x < x0 + w + h; x += 56) {
    ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 28, h); ctx.lineTo(x + 28 + h, 0); ctx.lineTo(x + h, 0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// Het bord bovenin de boog. Groot woord, kleine regel eronder.
function bordTextuur(soort) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 256;
  const x = c.getContext('2d');
  const W = c.width, H = c.height;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (soort === 'superg') {
    x.fillStyle = '#173f8f'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#e5484d'; x.fillRect(0, 0, W, 16); x.fillRect(0, H - 16, W, 16);
    x.fillStyle = '#ffffff';
    x.font = LETTER.replace('{g}', '138'); x.fillText('SUPER G', W / 2, 108);
    x.font = LETTER.replace('{g}', '46'); x.fillStyle = '#cfe0ff'; x.fillText('6 VRAGEN · RIJD ERDOOR', W / 2, 200);
  } else if (soort === 'lawine') {
    x.fillStyle = '#d9480f'; x.fillRect(0, 0, W, H);
    strepen(x, 0, 120, H); strepen(x, W - 120, 120, H);
    // waarschuwingsdriehoek
    const tx = 205, ty = 128;
    x.fillStyle = '#ffd166'; x.strokeStyle = '#1b1410'; x.lineWidth = 12; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(tx, ty - 74); x.lineTo(tx + 80, ty + 66); x.lineTo(tx - 80, ty + 66); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#1b1410'; x.font = LETTER.replace('{g}', '104'); x.fillText('!', tx, ty + 18);
    x.fillStyle = '#ffffff';
    x.font = LETTER.replace('{g}', '150'); x.fillText('LAWINE', 590, 104);
    x.font = LETTER.replace('{g}', '48'); x.fillStyle = '#ffe3c2'; x.fillText('DURF JIJ? ONTSNAP!', 590, 202);
  } else if (soort === 'kerst') {
    x.fillStyle = '#b3162b'; x.fillRect(0, 0, W, H);
    // sneeuwvlokjes in de hoeken
    x.fillStyle = 'rgba(255,255,255,.22)';
    for (let i = 0; i < 26; i++) { const px = (i * 157) % W, py = (i * 71) % H; if (px > 150 && px < W - 150) continue; x.beginPath(); x.arc(px, py, 4 + (i % 3) * 3, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#ffffff';
    x.font = LETTER.replace('{g}', '112'); x.fillText('KERSTMAN-RACE', W / 2, 104);
    x.font = LETTER.replace('{g}', '44'); x.fillStyle = '#ffe1e5'; x.fillText('3 VRAGEN · DAN RACEN', W / 2, 200);
  } else {
    x.fillStyle = '#1f5f4e'; x.fillRect(0, 0, W, H);
    blokjes(x, 0, 0, 8, 32); blokjes(x, W - 8 * 32, 0, 8, 32);
    x.fillStyle = '#ffffff';
    x.font = LETTER.replace('{g}', '150'); x.fillText('FINISH', W / 2, 136);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Alles wat per soort boog maar één keer nodig is: vorm, kleuren en het bord.
const KLAAR = {};
function onderdelen(soort) {
  if (KLAAR[soort]) return KLAAR[soort];
  const b = BOOG[soort];
  const tex = bordTextuur(soort);
  const voor = new MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.4, roughness: 0.6 });
  const rand = new MeshStandardMaterial({ color: b.rand, roughness: 0.6 });
  const bw = b.B - 2 * (b.buis + 0.1), bh = Math.min(2.6, b.H * 0.25);
  const o = {
    b, tex,
    geo: boogGeo(b),
    boog: new MeshStandardMaterial({ color: b.kleur, vertexColors: true, roughness: 0.38, emissive: b.gloed, emissiveIntensity: 0.35 }),
    bordGeo: new BoxGeometry(bw, bh, 0.16),
    bordMat: [rand, rand, rand, rand, voor, voor],
    bordY: b.H - b.buis - 0.12 - bh / 2,
    voetGeo: new CylinderGeometry(b.buis * 1.5, b.buis * 1.7, 0.4, 14),
    voetMat: new MeshStandardMaterial({ color: b.voet, roughness: 0.8 }),
  };
  KLAAR[soort] = o;
  // het lettertype kan later binnenkomen: dan het bord nog een keer tekenen
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { const nieuw = bordTextuur(soort); tex.image = nieuw.image; tex.needsUpdate = true; }).catch(() => {});
  }
  return o;
}

// Een boog als groep: het midden van de opening staat op (0, 0, 0), de opening ligt langs x, het bord kijkt naar +z (bergop).
export function maakBoog(soort) {
  const o = onderdelen(soort), b = o.b;
  const g = new Group();
  const buis = new Mesh(o.geo, o.boog);
  buis.castShadow = true;
  g.add(buis);
  // het bord aan twee kanten: van voren lees je het als je eraan komt, van achteren als je omkijkt
  const bord = new Mesh(o.bordGeo, o.bordMat);
  bord.position.y = o.bordY;
  g.add(bord);
  for (const k of [-1, 1]) {
    const v = new Mesh(o.voetGeo, o.voetMat);
    v.position.set(k * b.B / 2, 0.08, 0);
    v.castShadow = true;
    g.add(v);
  }
  g.userData.half = b.B / 2 - b.buis;
  return g;
}

// Hoe breed (half) en hoog is een boog?
export function boogMaat(soort) { const b = BOOG[soort]; return { half: b.B / 2 - b.buis, B: b.B, H: b.H }; }

// Terugveren bij het opblazen: eerst iets te ver, dan terug.
export function terugveer(t) {
  if (t >= 1) return 1;
  const c = 1.9, u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}
