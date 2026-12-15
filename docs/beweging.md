# Bewegingsrecepten

Vaste bewegingen van de site, met een naam. Wil je iets laten bewegen, kies dan eerst een recept uit deze lijst in plaats van iets nieuws te verzinnen. Zo blijft de site rustig en één geheel. Idee uit een filmpje over animeren met AI (15 dec 2026): "leen de beweging, houd je eigen stijl". Een AI die geen regels krijgt, maakt de gemiddelde animatie.

Regels voor elk recept: alleen `transform` en `opacity`, rustige ease-out (`--ease-out`), korte duur (0,3 tot 0,7 s) en uit bij `prefers-reduced-motion`.

| Naam | Wat het doet | Waar in de code |
|---|---|---|
| **Binnenkomen** (`rv`) | Kop, tekst en knoppen van een hero schuiven een voor een omhoog in beeld (45 ms na elkaar, `--i`). | `.rv` in `economie.css` |
| **Opduiken bij scrollen** (`io`) | Kaarten en blokken verschijnen als ze in beeld scrollen, iets na elkaar (`--d`). | `.io` + IntersectionObserver in `rijkGedrag` |
| **Hero-zoom** | De grote foto zoomt langzaam uit naar zijn plek. | `heroIn` |
| **Reken mee** (`rmee`) | Een rekenvoorbeeld bouwt zich op zoals op papier: formule, dan "= berekening" (getallen een voor een), dan "= uitkomst". Elke tik is één stap, zodat de docent op het digibord het tempo bepaalt. | `rMee` / `rMeeStap` in `economie.js`, `.rmee` in `economie.css` |
| **Paneel in** (`rlabin`, `ult-in`) | Een gekozen onderdeel of uitslag schuift 6 tot 8 px omhoog in beeld. | `economie.css` |

Nieuw recept? Zet het hier bij, met naam en plek, zodat het volgende hoofdstuk het kan hergebruiken.
