// Poederrit 3D · de winkel. Munten uit je ritten koop je om in een jas, helm, bril of board.
// De mooiste spullen koop je niet: die krijg je als je een hoofdstuk beheerst (kennisbeloning).
// Alles staat alleen op dit apparaat, in een eigen sleutel.

const SLEUTEL = 'gv-poederrit2-winkel-v1';
export const MUNTEN_PER_GOED = 5;          // elk goed antwoord in een rit: zoveel munten erbij
export const BEHEERS = 0.8;                // een hoofdstuk beheers je als 80% van de vragen (de laatste keer) goed was

export const SOORTEN = [
  { id: 'jas', naam: 'Jas' },
  { id: 'helm', naam: 'Helm' },
  { id: 'bril', naam: 'Bril' },
  { id: 'board', naam: 'Board' },
];

// prijs: munten. kennis: zoveel beheerste hoofdstukken nodig (dan niet te koop).
// staal: kleuren voor het rondje in de winkel.
export const SPULLEN = [
  { id: 'jas-koraal', soort: 'jas', naam: 'Koraal', prijs: 0, u: { jas: '#ff6f61', jasAccent: '#ffd166' }, staal: ['#ff6f61', '#ffd166'] },
  { id: 'jas-gletsjer', soort: 'jas', naam: 'Gletsjer', prijs: 80, u: { jas: '#3d8fd1', jasAccent: '#e8f4ff' }, staal: ['#3d8fd1', '#e8f4ff'] },
  { id: 'jas-woud', soort: 'jas', naam: 'Woud', prijs: 80, u: { jas: '#2e7d5b', jasAccent: '#f4d35e' }, staal: ['#2e7d5b', '#f4d35e'] },
  { id: 'jas-zon', soort: 'jas', naam: 'Zon', prijs: 100, u: { jas: '#f2b134', jasAccent: '#24324a' }, staal: ['#f2b134', '#24324a'] },
  { id: 'jas-nacht', soort: 'jas', naam: 'Nacht', prijs: 120, u: { jas: '#1f2a44', jasAccent: '#ff8d90' }, staal: ['#1f2a44', '#ff8d90'] },
  { id: 'jas-violet', soort: 'jas', naam: 'Violet', prijs: 150, u: { jas: '#7b4fd6', jasAccent: '#7fd8be' }, staal: ['#7b4fd6', '#7fd8be'] },
  { id: 'jas-kampioen', soort: 'jas', naam: 'Kampioensjas', kennis: 4, u: { jas: '#f4efe1', jasAccent: '#d4a72c' }, staal: ['#f4efe1', '#d4a72c'] },

  { id: 'helm-wit', soort: 'helm', naam: 'Wit', prijs: 0, u: { helm: '#f4f6fb', helmMotief: '' }, staal: ['#f4f6fb', '#dfe4ee'] },
  { id: 'helm-zwart', soort: 'helm', naam: 'Mat zwart', prijs: 60, u: { helm: '#1b1f27', helmMotief: '' }, staal: ['#1b1f27', '#3a4150'] },
  { id: 'helm-koraal', soort: 'helm', naam: 'Koraal', prijs: 60, u: { helm: '#ff8d90', helmMotief: '' }, staal: ['#ff8d90', '#ffc2c4'] },
  { id: 'helm-teal', soort: 'helm', naam: 'Teal', prijs: 60, u: { helm: '#2f8f86', helmMotief: '' }, staal: ['#2f8f86', '#7fd8be'] },
  { id: 'helm-vlam', soort: 'helm', naam: 'Vlammenhelm', kennis: 1, u: { helm: '#16181d', helmMotief: 'vlam' }, staal: ['#16181d', '#ff9f1c'] },

  { id: 'bril-oranje', soort: 'bril', naam: 'Oranje', prijs: 0, u: { bril: 'oranje' }, staal: ['#ff8a2a', '#ffc078'] },
  { id: 'bril-blauw', soort: 'bril', naam: 'IJsblauw', prijs: 30, u: { bril: 'blauw' }, staal: ['#3aa0ff', '#a8d8ff'] },
  { id: 'bril-groen', soort: 'bril', naam: 'Groen', prijs: 30, u: { bril: 'groen' }, staal: ['#29d39a', '#a3f0d4'] },
  { id: 'bril-paars', soort: 'bril', naam: 'Paars', prijs: 30, u: { bril: 'paars' }, staal: ['#b06bff', '#dcbcff'] },
  { id: 'bril-regenboog', soort: 'bril', naam: 'Regenboogbril', kennis: 3, u: { bril: 'regenboog' }, staal: ['#7cc6ff', '#ff8d90'] },

  { id: 'board-golf', soort: 'board', naam: 'Golf', prijs: 0, u: { board: 'golf' }, staal: ['#0f6b63', '#ff8d90'] },
  { id: 'board-nacht', soort: 'board', naam: 'Nacht', prijs: 150, u: { board: 'nacht' }, staal: ['#141b2d', '#7cc6ff'] },
  { id: 'board-zon', soort: 'board', naam: 'Zon', prijs: 150, u: { board: 'zon' }, staal: ['#ff7a3d', '#ffe08a'] },
  { id: 'board-bos', soort: 'board', naam: 'Bos', prijs: 200, u: { board: 'bos' }, staal: ['#123d2f', '#7fd8be'] },
  { id: 'board-goud', soort: 'board', naam: 'Gouden board', kennis: 2, u: { board: 'goud' }, staal: ['#8f6a17', '#f0cf6a'] },
];
const PER_ID = {};
SPULLEN.forEach((s) => { PER_ID[s.id] = s; });
export const spul = (id) => PER_ID[id];

const BEGIN = { jas: 'jas-koraal', helm: 'helm-wit', bril: 'bril-oranje', board: 'board-golf' };

export function laad() {
  const d = { munten: 0, gekocht: Object.values(BEGIN), aan: { ...BEGIN }, beheerst: {} };
  try {
    const r = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
    if (r && typeof r === 'object') {
      if (Number.isFinite(r.munten)) d.munten = Math.max(0, Math.floor(r.munten));
      if (Array.isArray(r.gekocht)) r.gekocht.forEach((id) => { if (PER_ID[id] && d.gekocht.indexOf(id) < 0) d.gekocht.push(id); });
      if (r.aan && typeof r.aan === 'object') for (const k of Object.keys(BEGIN)) if (PER_ID[r.aan[k]] && PER_ID[r.aan[k]].soort === k) d.aan[k] = r.aan[k];
      if (r.beheerst && typeof r.beheerst === 'object') d.beheerst = r.beheerst;
    }
  } catch (e) { /* geen opslag */ }
  return d;
}
export function bewaar(d) { try { localStorage.setItem(SLEUTEL, JSON.stringify(d)); } catch (e) { /* */ } }

// De uitrusting voor de rijder bij een keuze per soort.
export function uitrusting(aan) {
  const u = {};
  for (const k of Object.keys(BEGIN)) Object.assign(u, (PER_ID[aan[k]] || PER_ID[BEGIN[k]]).u);
  return u;
}

// Hoe ver ben je per hoofdstuk van deze set? Een vraag ken je als je hem beantwoord hebt en de laatste keer goed was.
// Geeft [{ h, goed, totaal, nodig, klaar }].
export function kennisPerHoofdstuk(set, sd) {
  const per = {};
  set.vragen.forEach((v, i) => {
    const h = v.h || 'Alles';
    const p = per[h] || (per[h] = { h, goed: 0, totaal: 0 });
    p.totaal++;
    if (sd && sd.gezien && sd.gezien[i] && !(sd.fout && sd.fout[i])) p.goed++;
  });
  return Object.values(per).map((p) => {
    const nodig = Math.ceil(p.totaal * BEHEERS);
    return { ...p, nodig, klaar: p.goed >= nodig };
  });
}

// Nieuw beheerste hoofdstukken opslaan. Geeft de namen terug die er nu bij zijn gekomen.
// Een beheerst hoofdstuk blijft beheerst, ook als je later een vraag fout hebt.
export function werkKennisBij(d, set, sd) {
  const nieuw = [];
  for (const p of kennisPerHoofdstuk(set, sd)) {
    const sleutel = set.id + '|' + p.h;
    if (p.klaar && !d.beheerst[sleutel]) { d.beheerst[sleutel] = 1; nieuw.push(p.h === 'Alles' ? set.titel : p.h); }
  }
  return nieuw;
}
export const aantalBeheerst = (d) => Object.keys(d.beheerst).length;
export const vrij = (d, s) => (s.kennis ? aantalBeheerst(d) >= s.kennis : true);

// Welke kennisspullen komen er vrij bij dit aantal beheerste hoofdstukken (van oud naar nieuw)?
export function nieuwVrij(oud, nu) { return SPULLEN.filter((s) => s.kennis && s.kennis > oud && s.kennis <= nu); }
