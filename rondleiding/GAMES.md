# Mini-games: contract

Elke opdracht in `data/stops.js` heeft een `type`. Voor elk type registreert een gamebestand een engine:

```js
Quest.game("piano", {
  titel: "Speel de melodie",     // korte titel op de opdrachtkaart
  icoon: "🎹",                    // één emoji
  render: function (host, o, api) {
    // host: leeg <div class="g"> waarin je alles bouwt (breedte 100%, max ~640px)
    // o: het opdracht-object uit stops.js (o.vraag staat al boven host, toon die NIET opnieuw)
    // api: zie hieronder
    // return optioneel een cleanup-functie (timers, listeners, requestAnimationFrame stoppen)
  }
});
```

## api

| | |
|---|---|
| `api.done(sterren, extra)` | Roep precies één keer aan als de opdracht af is. `sterren` 1, 2 of 3 (prestatie). `extra` mag `{ score: 120 }` zijn: dan toont de app de punten en het eigen record (hoger is beter). De beloning schuift over het spel heen. |
| `api.aftel(klaar, veld)` | Telt 3, 2, 1, Start! over het veld heen en roept dan `klaar()` aan. Voor spellen met een klok. |
| `api.reeks()` | Geeft `{ goed(bij), fout(bij), nu, best }`. Elke goede op rij klinkt hoger; vanaf 3 staat er "3 op rij!". Speelt zelf het geluid, dus geen eigen `sfx("good")` erbij. |
| `api.plus(bij, tekst, soort)` | Laat een tekstje zoals "+10" bij een element omhoog zweven. `soort`: `reeks` (geel) of `fout` (roze). |
| `api.schud(el, kracht)` / `api.plof(el)` | Kort schudden bij fout, kort indeuken bij raak. |
| `api.sfx(naam)` | Geluid: `"tap"`, `"good"`, `"bad"`, `"pop"`, `"coin"`, `"tick"`, `"whoosh"`, `"unlock"`, `"win"`, `"note:N"` (N = 0..11 halve tonen boven C5), `"fizz"`. |
| `api.burst(element)` | Deeltjes-explosie vanaf het midden van een element. |
| `api.el(tag, attrs, ...kinderen)` | DOM-helper. attrs: `class`, `text`, `onclick`, en elke andere attribute. |
| `api.shuffle(array)` | Geeft een geschudde kopie. |
| `api.reduced` | `true` als de gebruiker minder beweging wil. Geen bewegende animaties dan. |
| `api.speak(tekst, lang)` | Spreekt tekst uit (speechSynthesis), stil als dat niet kan. |
| `api.motion(cb)` | Vraagt (op tik) toegang tot beweging op iOS en roept `cb({x,y,z, shake})` aan bij beweging; geeft een stop-functie terug. Werkt niet op desktop: zorg altijd voor een knop als alternatief. |
| `api.kijk(cb)` | Waar de camera heen wijst: `cb(richting 0-360, hoogte -90 tot 90)`. Geeft een stop-functie terug. |
| `api.geluid()` | `{ctx, uit}` van WebAudio, of `null` als het geluid uit staat. Voor muziek, zie `js/dans.js`. |
| `api.done` geeft niets terug. | |

## Regels

- Gewone JavaScript (ES5-stijl mag ES2017), geen libraries, één IIFE per bestand.
- Alleen `transform` en `opacity` animeren. Respecteer `api.reduced`.
- Werkt met vinger (iPad, Safari) en muis: gebruik Pointer Events (`pointerdown/move/up`) en zet `touch-action: none` op sleepvlakken.
- Groot tikvlak: minimaal 48 px. Tekst 18 px of groter.
- Korte, simpele Nederlandse zinnen (groep 7/8). Geen leerstof, het moet leuk zijn.
- Toegankelijk: knoppen zijn `<button type="button">` met tekst of `aria-label`. Status in een element met `aria-live="polite"`.
- Nooit gegevens versturen. Niets opslaan (de app slaat voortgang zelf op).
- CSS in je eigen bestand, alle classes met prefix van je type (bijv. `.piano-key`). Gebruik de kleuren-variabelen:
  `--bg` (bijna zwart blauw), `--panel` (glas, rgba), `--line`, `--ink` (wit), `--muted`, `--accent` (oranje #f39200), `--accent2` (#ffb347), `--good` (groen), `--bad` (rood), `--radius`.
  Algemene classes die al bestaan: `.btn` (oranje knop), `.btn.ghost` (doorzichtig), `.g-msg` (statusregel), `.g-row` (flex rij met gap).
- Mislukken mag, maar laat een kind nooit vastlopen: na een paar pogingen altijd een manier om af te ronden (met 1 ster).


## Het scherm van een spel

Op een telefoon krijgt een spel het hele scherm, op een iPad bijna het hele scherm. `host` rekt mee tot onderaan. Een spel moet zonder scrollen passen op 375 × 667 en op 820 × 1180. Meet het met de scrollhoogte van `.modal-box`.

Wil een spel de hele hoogte gebruiken, zet dan in je eigen CSS `.game>.g-<type>:not(.met-uitleg){display:flex;flex-direction:column}`.
