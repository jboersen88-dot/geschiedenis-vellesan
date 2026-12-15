// Poederrit · QR-code maken (zelf geschreven, geen bibliotheek).
// Bytes, foutcorrectie M (15%), versie 1 t/m 10: genoeg voor een webadres van ruim 200 tekens.
// Gebruik: const m = qrMatrix('https://...'); m.grootte, m.donker(rij, kolom). Of qrSvg(tekst) voor een plaatje.

// ---------------------------------------------------------------- tabellen (alleen niveau M)
// [aantal codewoorden in totaal, foutcorrectie per blok, blokken als [aantal, datawoorden]]
const VERSIES = [
  null,
  [26, 10, [[1, 16]]],
  [44, 16, [[1, 28]]],
  [70, 26, [[1, 44]]],
  [100, 18, [[2, 32]]],
  [134, 24, [[2, 43]]],
  [172, 16, [[4, 27]]],
  [196, 18, [[4, 31]]],
  [242, 22, [[2, 38], [2, 39]]],
  [292, 22, [[3, 36], [2, 37]]],
  [346, 26, [[4, 43], [1, 44]]],
];
const UITLIJN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

// ---------------------------------------------------------------- rekenen in GF(256)
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();
const maal = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function generator(n) {
  let g = [1];
  for (let i = 0; i < n; i++) {
    const volgende = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) { volgende[j] ^= g[j]; volgende[j + 1] ^= maal(g[j], EXP[i]); }
    g = volgende;
  }
  return g;
}
function rest(data, n) {
  const g = generator(n), r = new Array(n).fill(0);
  for (const d of data) {
    const f = d ^ r[0];
    r.shift(); r.push(0);
    if (f) for (let j = 0; j < n; j++) r[j] ^= maal(g[j + 1], f);
  }
  return r;
}

// ---------------------------------------------------------------- de matrix
export function qrMatrix(tekst) {
  const bytes = Array.from(new TextEncoder().encode(tekst));
  let v = 1;
  for (; v <= 10; v++) {
    const dataWoorden = VERSIES[v][2].reduce((s, [n, d]) => s + n * d, 0);
    if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= dataWoorden * 8) break;
  }
  if (v > 10) throw new Error('Tekst te lang voor de QR-code');
  const [totaal, ec, blokken] = VERSIES[v];
  const dataWoorden = blokken.reduce((s, [n, d]) => s + n * d, 0);

  // bits: modus "bytes", lengte, de bytes, afsluiter, opvullen
  const bits = [];
  const zet = (waarde, n) => { for (let i = n - 1; i >= 0; i--) bits.push((waarde >>> i) & 1); };
  zet(4, 4); zet(bytes.length, v < 10 ? 8 : 16);
  bytes.forEach((b) => zet(b, 8));
  for (let i = 0; i < 4 && bits.length < dataWoorden * 8; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let k = 0; data.length < dataWoorden; k++) data.push(k % 2 ? 0x11 : 0xec);

  // in blokken, met foutcorrectie, en dan door elkaar gevlochten
  const dBlok = [], eBlok = [];
  let p = 0;
  for (const [n, d] of blokken) for (let i = 0; i < n; i++) { const b = data.slice(p, p + d); p += d; dBlok.push(b); eBlok.push(rest(b, ec)); }
  const woorden = [];
  const maxD = Math.max(...dBlok.map((b) => b.length));
  for (let i = 0; i < maxD; i++) dBlok.forEach((b) => { if (i < b.length) woorden.push(b[i]); });
  for (let i = 0; i < ec; i++) eBlok.forEach((b) => woorden.push(b[i]));
  if (woorden.length !== totaal) throw new Error('QR: verkeerd aantal codewoorden');

  const N = 17 + 4 * v;
  const m = new Uint8Array(N * N), vast = new Uint8Array(N * N);
  const z = (r, c, d) => { m[r * N + c] = d ? 1 : 0; vast[r * N + c] = 1; };

  // zoekpatronen in drie hoeken, met witte rand
  const zoeker = (r0, c0) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N) continue;
      const binnen = r >= 0 && r <= 6 && c >= 0 && c <= 6;
      const d = binnen && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
      z(rr, cc, d);
    }
  };
  zoeker(0, 0); zoeker(0, N - 7); zoeker(N - 7, 0);
  // tijdlijnen
  for (let i = 8; i < N - 8; i++) { z(6, i, i % 2 === 0); z(i, 6, i % 2 === 0); }
  // uitlijnpatronen
  const pos = UITLIJN[v];
  for (const r of pos) for (const c of pos) {
    if ((r === 6 && c === 6) || (r === 6 && c === N - 7) || (r === N - 7 && c === 6)) continue;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) z(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
  }
  // plekken voor de formaatinformatie vrijhouden, plus de vaste donkere stip
  for (let i = 0; i < 9; i++) { if (!vast[8 * N + i]) z(8, i, 0); if (!vast[i * N + 8]) z(i, 8, 0); }
  for (let i = 0; i < 8; i++) { z(8, N - 1 - i, 0); z(N - 1 - i, 8, 0); }
  z(N - 8, 8, 1);
  // versie-informatie (vanaf versie 7)
  if (v >= 7) {
    let r = v << 12;
    for (let i = 17; i >= 12; i--) if ((r >>> i) & 1) r ^= 0x1f25 << (i - 12);
    const info = (v << 12) | r;
    for (let i = 0; i < 18; i++) {
      const d = (info >>> i) & 1, a = Math.floor(i / 3), b = N - 11 + (i % 3);
      z(a, b, d); z(b, a, d);
    }
  }

  // de codewoorden in het zigzagpatroon
  let bit = 0;
  const allBits = woorden.length * 8;
  for (let c = N - 1; c > 0; c -= 2) {
    if (c === 6) c--;
    const omhoog = ((N - 1 - c) >> 1) % 2 === 0;
    for (let k = 0; k < N; k++) {
      const r = omhoog ? N - 1 - k : k;
      for (let j = 0; j < 2; j++) {
        const cc = c - j;
        if (vast[r * N + cc]) continue;
        let d = 0;
        if (bit < allBits) d = (woorden[bit >> 3] >>> (7 - (bit & 7))) & 1;
        m[r * N + cc] = d; bit++;
      }
    }
  }

  // het beste masker kiezen
  const maskers = [
    (r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];
  const formaat = (masker) => {
    const d = (0 << 3) | masker;          // niveau M = 00
    let r = d << 10;
    for (let i = 14; i >= 10; i--) if ((r >>> i) & 1) r ^= 0x537 << (i - 10);
    return ((d << 10) | r) ^ 0x5412;
  };
  const metMasker = (k) => {
    const u = new Uint8Array(m);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!vast[r * N + c] && maskers[k](r, c)) u[r * N + c] ^= 1;
    const f = formaat(k), b = (i) => (f >>> i) & 1;
    // eerste kopie, rond de zoeker linksboven
    for (let i = 0; i <= 5; i++) u[i * N + 8] = b(i);
    u[7 * N + 8] = b(6); u[8 * N + 8] = b(7); u[8 * N + 7] = b(8);
    for (let i = 9; i < 15; i++) u[8 * N + (14 - i)] = b(i);
    // tweede kopie: rechts van de zoeker rechtsboven en onder de zoeker linksonder
    for (let i = 0; i < 8; i++) u[8 * N + (N - 1 - i)] = b(i);
    for (let i = 8; i < 15; i++) u[(N - 15 + i) * N + 8] = b(i);
    u[(N - 8) * N + 8] = 1;
    return u;
  };
  let beste = null, besteStraf = Infinity;
  for (let k = 0; k < 8; k++) {
    const u = metMasker(k), s = straf(u, N);
    if (s < besteStraf) { besteStraf = s; beste = u; }
  }
  return { grootte: N, versie: v, donker: (r, c) => beste[r * N + c] === 1 };
}

// strafpunten volgens de norm: lange rijen, blokken, zoekerachtige patronen, verhouding zwart/wit
function straf(u, N) {
  let s = 0;
  for (let r = 0; r < N; r++) for (const rij of [true, false]) {
    let n = 1;
    for (let i = 1; i < N; i++) {
      const a = rij ? u[r * N + i] : u[i * N + r], b = rij ? u[r * N + i - 1] : u[(i - 1) * N + r];
      if (a === b) n++; else { if (n >= 5) s += n - 2; n = 1; }
    }
    if (n >= 5) s += n - 2;
  }
  for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) {
    const a = u[r * N + c];
    if (a === u[r * N + c + 1] && a === u[(r + 1) * N + c] && a === u[(r + 1) * N + c + 1]) s += 3;
  }
  const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  for (let r = 0; r < N; r++) for (let c = 0; c <= N - 11; c++) for (const rij of [true, false]) {
    let g1 = true, g2 = true;
    for (let k = 0; k < 11; k++) {
      const a = rij ? u[r * N + c + k] : u[(c + k) * N + r];
      if (a !== pat1[k]) g1 = false;
      if (a !== pat2[k]) g2 = false;
    }
    if (g1) s += 40; if (g2) s += 40;
  }
  let zwart = 0;
  for (let i = 0; i < N * N; i++) zwart += u[i];
  s += Math.floor(Math.abs(zwart * 20 - N * N * 10) / (N * N)) * 10;
  return s;
}

// Een SVG-plaatje (scherp op elk formaat), met de witte rand die scanners nodig hebben.
export function qrSvg(tekst, kleur = '#17332c') {
  const q = qrMatrix(tekst), N = q.grootte, rand = 4, W = N + rand * 2;
  let pad = '';
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (q.donker(r, c)) pad += `M${c + rand} ${r + rand}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges" role="img"><rect width="${W}" height="${W}" fill="#fff"/><path d="${pad}" fill="${kleur}"/></svg>`;
}
