// Poederrit 3D · welke vraag komt er nu, en wat moet de leerling nog eens zien?
// Goed of fout (Super G en lawine): een stelling van de docent uit zijn goed-of-fout-vragen (set.stellingen).
// Heeft een hoofdstuk te weinig stellingen, dan een meerkeuzevraag met één antwoord erbij: "Klopt dit antwoord?".
// De vragenronde gebruikt de gewone meerkeuzevragen. Een vraag die fout ging of gemist werd,
// komt een paar vragen later terug.

const TERUG_NA = 3;          // zoveel andere vragen later komt een foute vraag terug
const MIN_STELLINGEN = 8;    // minder stellingen in dit hoofdstuk: dan na een ronde ook meerkeuze erbij

export class Vragenrij {
  constructor(set, hoofdstuk, sd) {
    this.set = set;
    this.hoofdstuk = hoofdstuk || '';
    this.sd = sd;                         // opslag van deze set op het apparaat: gezien, fout (en gezienS, foutS voor stellingen)
    if (!sd.gezienS) sd.gezienS = {};
    if (!sd.foutS) sd.foutS = {};
    this.st = set.stellingen || [];
    this.gehad = {};
    this.gehadS = {};
    this.terug = [];                      // { idx, na } meerkeuze
    this.terugS = [];                     // { si, na } stellingen
    this.n = 0;                           // aantal vragen dat voorbij is (ook gemist)
    this.goed = 0;
    this.gesteld = 0;                     // alleen beantwoorde vragen
    this.reeks = 0;
    this.besteReeks = 0;
    this.fouten = [];                     // index van elke fout beantwoorde meerkeuzevraag
    this.foutenS = [];                    // index van elke fout beantwoorde stelling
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

  // Een meerkeuzevraag als goed-of-fout: de vraag met één antwoord erbij. De helft van de keren het juiste.
  volgende() {
    const t = this.terug.findIndex((x) => x.na <= this.n);
    let idx;
    if (t >= 0) { idx = this.terug[t].idx; this.terug.splice(t, 1); }
    else idx = this.kies();
    this.gehad[idx] = 1;
    const v = this.set.vragen[idx];
    const toonGoed = Math.random() < 0.5;
    const antwoord = toonGoed ? v.goed : v.fout[Math.floor(Math.random() * v.fout.length)];
    return { idx, v, toonGoed, waar: toonGoed, antwoord };
  }

  // Goed of fout: eerst de stellingen van de docent. Zijn die op, dan een meerkeuzevraag met één antwoord.
  volgendeGF() {
    const t = this.terugS.findIndex((x) => x.na <= this.n);
    if (t >= 0) { const si = this.terugS[t].si; this.terugS.splice(t, 1); this.gehadS[si] = 1; return this.stelling(si); }
    const sd = this.sd;
    const binnen = [];
    this.st.forEach((s, i) => { if (this.binnen(s)) binnen.push(i); });
    let pool = binnen.filter((i) => !this.gehadS[i] && !this.terugS.some((x) => x.si === i));
    if (!pool.length && binnen.length >= MIN_STELLINGEN) { this.gehadS = {}; pool = binnen.filter((i) => !this.terugS.some((x) => x.si === i)); }
    if (!pool.length) return this.volgende();
    let beste = pool[0], bs = Infinity;
    for (const i of pool) {
      const sc = (sd.foutS[i] ? -2 : 0) + (sd.gezienS[i] || 0) + Math.random() * 0.9;
      if (sc < bs) { bs = sc; beste = i; }
    }
    this.gehadS[beste] = 1;
    return this.stelling(beste);
  }

  stelling(si) {
    const s = this.st[si];
    return { si, s, waar: !!s.goed, tekst: s.t, kop: s.kop || '' };
  }

  // keuze: true = Goed gekozen, false = Fout, null = gemist. Geeft terug of het klopte (of null).
  uitslag(q, keuze) {
    this.n++;
    const isSt = q.si != null;
    if (keuze === null) {
      this.reeks = 0;
      if (isSt) this.terugS.push({ si: q.si, na: this.n + TERUG_NA }); else this.terug.push({ idx: q.idx, na: this.n + TERUG_NA });
      return null;
    }
    const juist = keuze === q.waar;
    const sd = this.sd, deel = (isSt ? q.s.h : q.v.h) || 'Alles';
    const gezien = isSt ? sd.gezienS : sd.gezien, fout = isSt ? sd.foutS : sd.fout, sleutel = isSt ? q.si : q.idx;
    gezien[sleutel] = (gezien[sleutel] || 0) + 1;
    const pd = this.perDeel[deel] || (this.perDeel[deel] = [0, 0]);
    pd[1]++; this.gesteld++;
    if (juist) {
      pd[0]++; this.goed++; this.reeks++;
      this.besteReeks = Math.max(this.besteReeks, this.reeks);
      delete fout[sleutel];
    } else {
      this.reeks = 0;
      fout[sleutel] = 1;
      if (isSt) { this.foutenS.push(q.si); this.terugS.push({ si: q.si, na: this.n + TERUG_NA }); }
      else { this.fouten.push(q.idx); this.terug.push({ idx: q.idx, na: this.n + TERUG_NA }); }
    }
    return juist;
  }

  // Meerkeuze (de vragenronde): zelfde boekhouding, maar dan met het gekozen antwoord.
  meerkeuze(idx, juist) {
    const q = { idx, v: this.set.vragen[idx], toonGoed: true, waar: true };
    return this.uitslag(q, juist);
  }
}
