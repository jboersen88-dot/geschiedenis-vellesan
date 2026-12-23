---
name: lessite-ontwerp
description: Huisstijl en ontwerpwerkwijze van de lessite van Meneer Boersen (geschiedenis-vellesan). Gebruik dit altijd vóór je iets bouwt, verandert, vormgeeft of controleert op de site: een pagina, hero, hoofdstuk, game, oefening, animatie of beeld. Zegt welke andere skills je erbij pakt en in welke volgorde.
---

# Lessite ontwerpen

Besluit van de docent (Joost, 15 december 2026): bij alles wat voor de website gebouwd wordt, gebruik je zijn design-skills. Deze skill is de wegwijzer. Hij vat ook de eigen stijl van de site samen, zodat elke nieuwe pagina erop lijkt (idee uit een YouTube-filmpje: "maak van je ontwerp je eigen skill").

## Wat altijd voorgaat

1. `CLAUDE.md` in de root en `docs/besluiten.md`. Bij strijd tussen een skill en die twee wint `CLAUDE.md`. Dus ook als een skill GSAP, Three.js, p5.js, Lenis, Tailwind, React, blur-animaties of stockfoto's voorstelt: niet doen (alleen de twee 3D-games mogen Three.js, zie hieronder). Neem het idee over en bouw het met gewone HTML, CSS en JavaScript, alleen `transform` en `opacity`, met `prefers-reduced-motion`.
2. De doelgroep: mavo-leerlingen op iPads in Safari, veel zwakke lezers, plus het digibord. Geen marketingsite. Korte zinnen, één ding tegelijk, alles binnen twee tikken.
3. Leren en oefenen blijven gescheiden.

## De stijl van deze site (kort)

- Kleuren: bosgroen `#1f5f4e` (donker `--green-d`), koraal `#ff8d90`, teal `#2f8f86`, crème `#f6f0e6`. Koraal als tekst op licht: de variabele `--berry`. Altijd via de CSS-variabelen in `economie/economie.css`, licht en donker.
- Letters: Fraunces voor koppen (zwaar, met een cursief koraal accent in de kop), Inter voor tekst.
- Opbouw van een pagina: donkergroene hero met een AI-foto uit Gemini (label "AI-illustratie") of het lijnenveld, daarna crème blokken met `rhead` (eyebrow, kop, korte uitleg) en kaarten met ronde hoeken (22 tot 24 px).
- Beweging: alleen de recepten uit `docs/beweging.md` (binnenkomen, opduiken bij scrollen, hero-zoom, Reken mee, lijnenveld, diepte). Nieuw recept? Eerst daar opschrijven.
- Eén sterk moment per pagina, in de hero of bij een overgang. Leesdelen, vragen en toetsen blijven rustig.

## Werkwijze bij elk bouwwerk

1. **Lezen**: `docs/OVERZICHT.md`, het bovenste deel van `changelog.md` en de bestaande code van een soortgelijke pagina. Verbeter in `economie.js`, `economie.css` en de bouwscripts, zodat elk hoofdstuk het krijgt.
2. **Richting**: `design-taste-frontend` (in deze map, de taste-skill) en `frontend-design` (plugin) voor de vormgeving; bij het verbeteren van een bestaande pagina eerst `redesign-existing-projects` (in deze map): audit, behoud wat werkt, verbeter in kleine stappen. `no-ai-design-slop` (in deze map) is de poort: elke keuze moet iets betekenen voor deze leerlingen. Uit de taste-skill nemen we de denkwijze over, niet zijn stack: geen npm, shadcn, Tailwind of React, en de lettertypes en kleuren van de huisstijl blijven.
3. **Beweging**: `audit-suite:web-animation-design`, `audit-suite:emil-design-engineering` en `animation-systems` (in deze map) voor timing en easing; `staggered-word-reveal`, `scroll-scrubbed-word-reveal` en `css-alpha-masking` (in deze map) als je tekst of beeld laat verschijnen. Daarna `optimize-web-animations` (in deze map): animaties buiten beeld pauzeren, geen lekken, licht op de iPad.
4. **Afwerking**: `audit-suite:make-interfaces-feel-better` voor details (schaduwen, randen, hover, tik-staten).
5. **Controleren**:
   - `audit-ai-design-slop` (in deze map) of `design-skills:design-critique` voor een eerlijke blik op het resultaat;
   - `a11y-enforcer:a11y-check`, `a11y-enforcer:contrast` en `design-skills:accessibility-audit` voor toegankelijkheid;
   - `perf-profiler:perf-audit` voor snelheid;
   - `design-skills:ux-writing` voor knoppen en korte teksten in gewone taal;
   - daarna de drie vaste checks uit `CLAUDE.md` en een browsertest op 375 en 820 px, licht en donker.
6. **Vastleggen**: changelog, en `docs/beweging.md` als er een beweging bij komt.

## Skills per onderdeel

| Wat je doet | Skill |
|---|---|
| Pagina of onderdeel ontwerpen | `design-taste-frontend`, `frontend-design`, `no-ai-design-slop`, deze skill |
| Bestaande pagina mooier maken | `redesign-existing-projects`, daarna `audit-ai-design-slop` |
| Ideeën voor rust, ruimte en details | `minimalist-ui` en `high-end-visual-design` (alleen op naam aanroepen, als ideeënbron) |
| Hero of moment met diepte of generatieve achtergrond | `docs/beweging.md` (Lijnenveld `rVeld`, Diepte), `audit-suite:web-animation-design` |
| Animatie of overgang | `animation-systems`, `audit-suite:emil-design-engineering`, `staggered-word-reveal` |
| Iets traag of hapert | `optimize-web-animations`, `perf-profiler:perf-profiler` |
| Beoordelen of verbeteren van iets bestaands | `audit-ai-design-slop`, `design-skills:design-critique`, `audit-suite:web-design-guidelines` |
| Toegankelijkheid | `a11y-enforcer`, `design-skills:accessibility-audit` |
| Tekst voor leerlingen | `design-skills:ux-writing` (en de schrijfregels in `CLAUDE.md`) |
| PowerPoint voor de les | `anthropic-skills:prezi-zoom-les`, daarna klikstappen met `tools/dias/stappen.py` |
| Afbeeldingen | Gemini (Nano Banana) in Joosts stijl, zie `docs/beelden-gemini.md` |
| Vellesan Freeride 3D (`snowboard/nieuw/`) | de `parallax-threejs`-skills (Three.js mag hier, besluit 9) |
| EduRacer 3D (`racer3d/`, het 3D-beeld van alle racers) | de `parallax-threejs`-skills (Three.js en vijf andere bibliotheken mogen hier, besluit 11); de motor van de racer blijft gewone JavaScript |

De taste-skills van de docent staan sinds 15 december ook in deze map (`design-taste-frontend`, `redesign-existing-projects`, `high-end-visual-design`, `minimalist-ui`), zodat elke sessie ze heeft. Twee skills van Emil Kowalski staan alleen op de Mac in `/Users/BON/.agents/skills/` (`emil-design-eng`, `animate`; geen bekende licentie, dus niet in deze openbare repo). Is de Mac gekoppeld, lees ze dan daar (de map is goedgekeurd, alleen lezen). Anders: `audit-suite:emil-design-engineering` en `audit-suite:web-animation-design` volgen dezelfde leer.

Skills met "(plugin)" of een voorvoegsel zoals `audit-suite:` zijn plugins van het account van de docent en staan in elke sessie klaar. Skills "in deze map" staan in `.claude/skills/`; bron en licentie in `.claude/skills/README.md`.
