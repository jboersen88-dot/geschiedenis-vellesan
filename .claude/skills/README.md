# Skills voor deze repo

Claude Code laadt de skills in deze map automatisch in elke sessie die in deze repo werkt. Begin altijd bij `lessite-ontwerp`: die zegt welke skill wanneer, en dat `CLAUDE.md` voorgaat op elke skill.

| Skill | Bron | Licentie |
|---|---|---|
| `lessite-ontwerp` | eigen, voor deze site | zoals de repo |
| `no-ai-design-slop` (met `ARTICLE.md`) | Meng To, github.com/mengto/skills, `agent-skills/ui/no-ai-design-slop` | MIT, zie `LICENSE` in de map |
| `audit-ai-design-slop` | Meng To, `agent-skills/ui/audit-ai-design-slop` | MIT |
| `optimize-web-animations` | Meng To, `agent-skills/codex/optimize-web-animations` | MIT |
| `animation-systems` | Meng To, `agent-skills/web-design/animation-systems` | MIT |
| `staggered-word-reveal` | Meng To, `agent-skills/web-design/staggered-word-reveal` | MIT |
| `scroll-scrubbed-word-reveal` | Meng To, `agent-skills/web-design/scroll-scrubbed-word-reveal` (zonder demomap; de verwijzing daarnaar is aangepast) | MIT |
| `css-alpha-masking` | Meng To, `agent-skills/web-design/css-alpha-masking` | MIT |

Overgenomen op 15 december 2026 van commit `f83641b` van mengto/skills. Alleen `SKILL.md` en de teksten waar die naar verwijst; geen demo's, scripts of afbeeldingen.

Bewust niet overgenomen:
- **taste-skill** (Leonxlnx): heeft 38 MB voorbeelden en Node-scripts nodig, een stop-hook die een eigen controle draait, en regels voor bedrijfssites die botsen met deze lessite. De ideeën staan in `lessite-ontwerp`.
- **algorithmic-art** (Anthropic): werkt alleen met p5.js en een eigen viewer. Het idee (generatieve kunst met een vast zaadgetal) is zelf gebouwd als het lijnenveld, zie `docs/beweging.md`.
- De GSAP-, Three.js- en Lenis-skills van Meng To: externe bibliotheken mogen niet op de lessite.

Nieuwe skill erbij? Lees hem eerst helemaal, kijk naar de licentie, zet hem hier in de tabel en noem hem in `lessite-ontwerp`.
