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
| `design-taste-frontend` | Leonxlnx/taste-skill, de versie uit `~/.agents/skills` op de Mac van de docent (één bestand, zonder scripts) | MIT, zie `LICENSE` in de map |
| `redesign-existing-projects` | Leonxlnx/taste-skill, versie van de Mac | MIT |
| `high-end-visual-design` | Leonxlnx/taste-skill(-classics), versie van de Mac; `disable-model-invocation: true` erbij gezet, zoals de maker dat zelf later deed (alleen op naam) | MIT |
| `minimalist-ui` | idem | MIT |

Overgenomen op 15 december 2026 van commit `f83641b` van mengto/skills. Alleen `SKILL.md` en de teksten waar die naar verwijst; geen demo's, scripts of afbeeldingen.

Bewust niet overgenomen:
- **taste-skill 2.5** (de nieuwste versie op GitHub): heeft 38 MB voorbeelden, Node-scripts en een stop-hook nodig. In plaats daarvan staat hier de oudere versie van de Mac van de docent, die uit één bestand bestaat.
- **emil-design-eng** en **animate** (Emil Kowalski): geen bekende licentie, dus niet in deze openbare repo. Ze staan op de Mac in `~/.agents/skills/`; zie `lessite-ontwerp`.
- **algorithmic-art** (Anthropic): werkt alleen met p5.js en een eigen viewer. Het idee (generatieve kunst met een vast zaadgetal) is zelf gebouwd als het lijnenveld, zie `docs/beweging.md`.
- De GSAP-, Three.js- en Lenis-skills van Meng To: externe bibliotheken mogen niet op de lessite.

Nieuwe skill erbij? Lees hem eerst helemaal, kijk naar de licentie, zet hem hier in de tabel en noem hem in `lessite-ontwerp`.
