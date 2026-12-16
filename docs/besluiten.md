# Besluiten van de docent

Vastgelegd op 2026-10-18. Elke sessie of geplande taak volgt deze besluiten.

| # | Onderwerp | Besluit |
|---|---|---|
| 1 | PowerPoints en dia's in de openbare repo | **Laten staan, iedereen mag ze gebruiken.** Ook de Economie-PowerPoints van de Drive mogen als dia's op de site (zelfde aanpak als boekje 1: `tools/dias/`, `slides/`, viewer `.sdeck`). |
| 2a | Kinderwetje / boekje van priester Wijnen | **1874**. Het Kinderwetje van Van Houten is 1874. De echte twijfel in de lesstof ging over het jaar van Wijnens boekje (H1-lesstof: 1873, boek: 1874); de site gebruikt overal 1874. **Wijnen: 1874, bevestigd door de docent** (28 okt 2026); de lesstof H1 (1873) is in de gecorrigeerde kopie en in de Worker aangepast. |
| 2b | Werklozen 1935 | **Gemiddeld ongeveer 430.000; winter 1935/36 bijna 580.000; schattingen verschillen** (besluit 28 okt 2026, vervangt 640.000; bronnen: Montesquieu Instituut, Buiten spel; ESB-artikel Veel meer mensen zonder werk in het interbellum). Geen percentage. De tabel 22 / 271 / 385 (x 1.000) in dia 26 H2 en doe-boek H2 vraag 42 blijft ongewijzigd (landenvergelijking uit de bron). |
| 2c–e | Televisiefoto Utrecht/Amsterdam, start problemen verzorgingsstaat (jaren 60 of 80), Imants-foto Reusel | **Open**: de docent zoekt dit op. Niets aan veranderen tot dan. |
| 3 | Voortgang | **Ja, proberen**: voortgang alleen op het eigen apparaat (localStorage) + een voortgangscode die de leerling kan inleveren (Teams/Magister). Niets centraal opslaan, geen namen. |
| 4 | EDU-Racer met Economie-vragen | **Mag openbaar.** De docent heeft de vragen nog niet gecontroleerd: zet er zichtbaar bij "Vragen nog niet door de docent gecontroleerd" tot hij ze heeft nagekeken. |
| 5 | Films Geschiedenis H1/H2 | **Via Google Drive laten afspelen, zoals nu.** Geen YouTube. |
| 6 | Koppeling meneerboersen.nl | **Pas later, als alles af is.** Niets aan doen. |
| 7 | 72 twijfelplekken `[?]` in de lesstof van de nakijker | **Ja**: per hoofdstuk een lijstje (zin, twijfel, vraag), te beginnen met H4. De docent kijkt later. Let op: de lesstof is niet openbaar, dus de lijstjes **niet** in deze repo zetten maar lokaal in `~/Claude/geschiedenis-controle/`. |
| 8 | Rekenvragen economie: formule en berekening | **Geen apart formulevak, behalve bij het rekenen met de basisformules aan het begin van het jaar.** De leerling schrijft de berekening en het antwoord samen in één vak; de AI (Haiku) kijkt dat na (Joost, 12 dec 2026, beoordelingsplatform H3). Gebouwd in `economie/vragenbank.py` (`een_vak`): elke vragenbank krijgt het bij opnieuw bouwen; kant-en-klare toetsen via `een_vak_opgaven` in hun `toetsen.py` (H3 gedaan). Een getal opzoeken (groeifactor, tabel) blijft een invulvak. |
| 9 | Bibliotheken van anderen in de snowboardgame | **Mag, alleen voor Poederrit 3D in `snowboard/nieuw/`** (Joost, 15 dec 2026: "gebruik de plugins die je denkt dat het spel toffer kunnen maken"). Three.js, postprocessing en simplex-noise zitten samen in één bestand in de repo, `snowboard/nieuw/js/motor.js` (geen CDN). Licenties in `snowboard/nieuw/LICENTIES.txt`. De rest van de site blijft zonder externe bibliotheken. |
| 10 | Klassenrit van Poederrit 3D (live stand op het bord) | **Mag, als uitzondering op besluit 3, alleen voor de klassenrit** (Joost, 15 dec 2026: "Ja, zet hem op mijn Cloudflare"). Tijdens een klassenrit gaan de bijnaam die de leerling zelf typt en de stand (punten, vragen goed en gesteld, aantal ritten) naar een eigen kleine server: de Worker `poederrit-klas` op Joosts Cloudflare (`https://poederrit-klas.nakijker-worker.workers.dev`). Geen klas, geen leerlingnummer, geen antwoorden, niets naar de AI. Een kamer wordt na 4 uur gewist. De code staat in deze repo (`snowboard/klas-server/`) en Cloudflare zet hem vanzelf online bij elke merge naar `main` die die map verandert (Workers Builds, 15 dec 2026 door Joost gekoppeld, alleen deze repo). De AI-nakijker en de andere Workers van Joost staan hier los van. |

## Nog te doen buiten deze repo

- De lesstof van de AI-nakijker staat in de Cloudflare Worker, niet in deze repo. Daar moeten 1874 en de werklozen 1935 (430.000) ook kloppen; dat hoort bij het project in `~/Claude/ai-oefentoetsen` (niet vanuit websitewerk aanpassen).
