// Poederrit 3D · de voortgangscode. Alles blijft op het apparaat; de leerling levert de code zelf in.
// Per set en per dag: hoe lang er gereden is en per hoofdstuk of paragraaf hoeveel vragen goed waren.
//   PR-<SET>-<jjmmdd>-<minuten>-<goed.gesteld per deel, in de volgorde van de set>-<controle>
//   bijvoorbeeld PR-G1-261215-14-12.15-8.9-0.0-3.4-K7
// Lezen kan met tools/voortgang-lezen.html (zelfde controlesom als de andere codes van de site).

const SLEUTEL = 'gv-poederrit2-code-v1';
const BEWAAR_DAGEN = 40;

function lees() {
  try { const d = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (d && typeof d === 'object') return d; } catch (e) { /* */ }
  return {};
}
function schrijf(d) { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch (e) { /* */ } }

export function vandaag(nu = new Date()) {
  const p = (n) => ('0' + n).slice(-2);
  return p(nu.getFullYear() % 100) + p(nu.getMonth() + 1) + p(nu.getDate());
}

export function codeCheck(t) {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return ('0' + (h % 1296).toString(36)).slice(-2).toUpperCase();
}

// De delen van een set in vaste volgorde (zoals ze in de set staan).
export function delenVan(set) {
  const uit = [];
  for (const v of set.vragen) { const d = v.h || 'Alles'; if (uit.indexOf(d) < 0) uit.push(d); }
  return uit;
}

// Tel een rit op bij vandaag. perDeel: { deel: [goed, gesteld] }, sec: gereden seconden.
export function telOp(setId, sec, perDeel) {
  const d = lees(), dag = vandaag();
  const s = d[setId] || (d[setId] = {});
  const r = s[dag] || (s[dag] = { s: 0, d: {} });
  r.s += Math.round(sec);
  for (const [deel, [g, n]] of Object.entries(perDeel)) {
    const x = r.d[deel] || (r.d[deel] = [0, 0]);
    x[0] += g; x[1] += n;
  }
  // oude dagen opruimen
  const grens = vandaag(new Date(Date.now() - BEWAAR_DAGEN * 864e5));
  for (const k of Object.keys(s)) if (k < grens) delete s[k];
  schrijf(d);
}

export function dagStand(setId) {
  const r = (lees()[setId] || {})[vandaag()];
  return r || { s: 0, d: {} };
}

export function maakCode(set) {
  const r = dagStand(set.id);
  const delen = delenVan(set).map((deel) => { const x = r.d[deel] || [0, 0]; return x[0] + '.' + x[1]; });
  const kern = ['PR', set.id.toUpperCase(), vandaag(), String(Math.round(r.s / 60))].concat(delen).join('-');
  return kern + '-' + codeCheck(kern);
}
