// EduRacer 3D · tekst in de wereld (borden, poorten), met troika-three-text (MIT).
// Scherpe letters op elke afstand, uit één lettertype dat in de repo staat (Inter ExtraBold, OFL).
// Alleen tekens die in dat lettertype zitten: anders haalt troika een lettertype van internet, en dat willen we niet.

import { TroikaText } from './motor.js?v=20261218a';

const LETTER = new URL('./inter-800.woff', import.meta.url).href;

// Tekens die Inter (latin) kent; gemeten met fontTools uit inter-800.woff.
const TEKENS = '\u0020-\u007E\u00A0-\u00AC\u00AE-\u00FF\u0131\u0152\u0153\u2013\u2014\u2018-\u201A\u201C-\u201E\u2022\u2026\u2032\u2033\u2039\u203A\u20AC\u2122\u2191\u2193\u2212';
const NIET = new RegExp('[^' + TEKENS + ']', 'g'), NIET_EEN = new RegExp('[^' + TEKENS + ']');
const VERVANG = { '→': '->', '←': '<-', '⇒': '=>', '≈': '~', '≤': '<=', '≥': '>=', '≠': '=/=', 'ĳ': 'ij', 'Ĳ': 'IJ' };

// Maak een tekst geschikt voor het lettertype: bekende tekens vervangen, accenten die Inter niet kent weg.
export function schoon(s) {
  s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  return s.replace(NIET, (c) => {
    if (VERVANG[c] != null) return VERVANG[c];
    const z = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return z && !NIET_EEN.test(z) ? z : '';
  }).replace(/ {2,}/g, ' ').trim();
}

export class Tekst {
  constructor() { this.alle = new Set(); }

  // Een nieuw tekstvlak. maat = letterhoogte in meter, breed = maximale breedte in meter.
  maak({ maat = 0.5, breed = 3, kleur = 0xffffff, dik = false, links = false } = {}) {
    const t = new TroikaText();
    t.font = LETTER;
    t.fontSize = maat;
    t.maxWidth = breed;
    t.anchorX = links ? 'left' : 'center';
    t.anchorY = 'middle';
    t.textAlign = links ? 'left' : 'center';
    t.lineHeight = 1.06;
    t.overflowWrap = 'break-word';
    t.color = kleur;
    t.sdfGlyphSize = 64;
    if (dik) { t.outlineWidth = maat * 0.05; t.outlineColor = 0x0b2a22; t.outlineOpacity = 0.55; }
    t.userData.maat = maat; t.userData.breed = breed; t.userData.tekst = '';
    t.frustumCulled = false;
    this.alle.add(t);
    return t;
  }

  // Zet de tekst. Met past: [breedte, hoogte] wordt de letter kleiner tot de tekst in dat vak past.
  zet(t, tekst, opties = {}) {
    const s = schoon(tekst);
    if (t.userData.tekst === s && !opties.opnieuw) return;
    t.userData.tekst = s;
    t.text = s;
    t.fontSize = t.userData.maat;
    t.maxWidth = t.userData.breed;
    const past = opties.past;
    if (!past) { t.sync(); return; }
    let ronde = 0;
    const meet = () => {
      if (t.userData.tekst !== s) return;          // intussen nieuwe tekst
      const info = t.textRenderInfo; if (!info) return;
      const b = info.blockBounds, bw = b[2] - b[0], bh = b[3] - b[1];
      if (bw <= past[0] * 1.001 && bh <= past[1] * 1.001) return;
      if (++ronde > 4) return;
      const f = Math.min(past[0] / Math.max(bw, 1e-3), past[1] / Math.max(bh, 1e-3));
      t.fontSize = Math.max(t.userData.maat * 0.32, t.fontSize * Math.min(0.96, f * (bh > past[1] ? 0.97 : 0.99)));
      t.sync(meet);
    };
    t.sync(meet);
  }

  kleur(t, hex) { if (t.color !== hex) t.color = hex; }

  // Laad het lettertype alvast, zodat de eerste poort niet even leeg is.
  alvast(klaar) {
    const t = this.maak({ maat: 0.1 });
    t.text = 'ABC abc 0123 €'; t.sync(() => { this.alle.delete(t); t.dispose(); if (klaar) klaar(); });
  }
}
