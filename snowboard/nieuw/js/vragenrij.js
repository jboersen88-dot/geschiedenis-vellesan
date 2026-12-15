// Poederrit 3D · welke vraag komt er nu, en wat moet de leerling nog eens zien?
// Een goed-of-fout-vraag is een gewone meerkeuzevraag uit de set, met één antwoord erbij:
// de helft van de keren het juiste antwoord, anders een van de foute. Een vraag die fout ging
// of gemist werd, komt een paar vragen later terug.

const TERUG_NA = 3;          // zoveel andere vragen later komt een foute vraag terug

export class Vragenrij {
  constructor(set, hoofdstuk, sd) {
    this.set = set;
    this.hoofdstuk = hoofdstuk || '';
    this.sd = sd;                         // opslag van deze set op het apparaat: gezien, fout
    this.gehad = {};
    this.terug = [];
    this.n = 0;                           // aantal vragen dat voorbij is (ook gemist)
    this.goed = 0;
    this.gesteld = 0;                     // alleen beantwoorde vragen
    this.reeks = 0;
    this.besteReeks = 0;
    this.fouten = [];                     // index van elke fout beantwoorde vraag
    this.perDeel = {};                    // hoofdstuk of paragraaf -> [goed, gesteld]
  }

  // de vragen waaruit gekozen wordt (alles, of alleen het gekozen hoofdstuk)
  binnen(v) { return !this.hoofdstuk || v.h === this.hoofdstuk; }

  kies() {
    const sd = this.sd, V = this.set.vragen;
    let pool = [];
    V.forEach((v, i) => { if (this.binnen(v) && !this.gehad[i] && !this.terug.some((t) => t.idx === i)) pool.push(i); });
    if (!pool.length) { this.gehad = {}; V.forEach((v, i) => { if (this.binnen(v)) pool.push(i); }); }
    // eerst wat je eerder fout had, daarna wat je het minst gezien hebt; een beetje toeval
    let beste = pool[0], bs = Infinity;
    for (const i of pool) {
      const sc = (sd.fout[i] ? -2 : 0) + (sd.gezien[i] || 0) + Math.random() * 0.9;
      if (sc < bs) { bs = sc; beste = i; }
    }
    return beste;
  }

  volgende() {
    const t = this.terug.findIndex((x) => x.na <= this.n);
    let idx;
    if (t >= 0) { idx = this.terug[t].idx; this.terug.splice(t, 1); }
    else idx = this.kies();
    this.gehad[idx] = 1;
    const v = this.set.vragen[idx];
    const toonGoed = Math.random() < 0.5;
    const antwoord = toonGoed ? v.goed : v.fout[Math.floor(Math.random() * v.fout.length)];
    return { idx, v, toonGoed, antwoord };
  }

  // keuze: true = door Goed gereden, false = door Fout, null = gemist. Geeft terug of het klopte (of null).
  uitslag(q, keuze) {
    this.n++;
    if (keuze === null) { this.reeks = 0; this.terug.push({ idx: q.idx, na: this.n + TERUG_NA }); return null; }
    const juist = keuze === q.toonGoed;
    const sd = this.sd, deel = q.v.h || 'Alles';
    sd.gezien[q.idx] = (sd.gezien[q.idx] || 0) + 1;
    const pd = this.perDeel[deel] || (this.perDeel[deel] = [0, 0]);
    pd[1]++; this.gesteld++;
    if (juist) {
      pd[0]++; this.goed++; this.reeks++;
      this.besteReeks = Math.max(this.besteReeks, this.reeks);
      delete sd.fout[q.idx];
    } else {
      this.reeks = 0;
      sd.fout[q.idx] = 1;
      this.fouten.push(q.idx);
      this.terug.push({ idx: q.idx, na: this.n + TERUG_NA });
    }
    return juist;
  }

  // Meerkeuze (slalom): zelfde boekhouding, maar dan met het gekozen antwoord.
  meerkeuze(idx, juist) {
    const q = { idx, v: this.set.vragen[idx], toonGoed: true };
    return this.uitslag(q, juist);
  }
}
