# Missie Vellesan: hoe het werkt

Digitale rondleiding voor de open dag (groep 7 en 8). Gezinnen gebruiken vooral hun eigen telefoon, iPads zijn reserve. Gewone HTML, CSS en JavaScript, geen build-stap.

## Bestanden

| Bestand | Wat |
|---|---|
| `index.html` | Laadt alles. Standaard donker thema (`data-theme="dark"`). |
| `data/stops.js` | Alle inhoud: stops, opdrachten, bonusfilmpjes, kluiscode. |
| `js/quest.js` | Kern: router, opslag, intro, onderzoeker kiezen, 3D-kaart, stopscherm, kijk-rond, scanner, kluisje, finale, leerlingenpas, geluid en effecten. Ook de opdrachten `mc`, `zoek`, `tel`, `open`, `foto`, `kluis`, `kluisjacht` (antwoorden hangen op de echte kluisjes). |
| `js/games-a.js` | Mini-games `piano`, `schuif`, `tegels`, `skelet`, `lab`, `teken`. |
| `js/games-b.js` | Mini-games `scherm`, `automaat`, `vang`, `stroom`, `sorteer`, `woord`. |
| `js/spel-deuren.js` | Mini-games `beeldquiz` (Flits) en `koppel` (Stuur ze goed; `meer: [{ links, rechts, talen }]` zijn nieuwe kaarten voor de volgende rondes, `wissel: true` geeft een ronde 3 waarin de deuren steeds wisselen). |
| `js/spel-raak.js` | Mini-games `getal` (Raak het doel), `lift` (Liftbaas) en `typen` (Vallende woorden). |
| `js/gevoel.js` | Aftellen, reeksen, punten, schudden en het eigen record (eigen sleutel `vellesan-missie-records`). Zie GAMES.md. |
| `js/school3d.js`, `js/school3d-scene.js` | De twee korte 3D-films: de bel verdwijnt (na het kiezen van een onderzoeker) en de bel is terug (na de kluis). Gebruikt `racer3d/motor.js`. Kan het apparaat het niet, dan gaat de app gewoon door. |
| `js/map3d.js`, `css/map3d.css` | De 3D-plattegrond: etages als platen met glazen buitenmuren; draaien, kantelen, schuiven en zoomen met vingers of muis. Gebruikt per etage `plan`, `p3` en `muur` uit `data/stops.js`; maken met `tools/maak-3d-kaart.py`. Zonder dit bestand valt de kaart terug op de oude gestapelde plaatjes. |
| `js/games-c.js` | Speelhal-games `goedfout`, `memory`, `etage` (met `etages`, of per plek eigen antwoorden: `{ v, beeld, alt, opties }`, `opties[0]` is goed), `talenrace` (`zinnen: [zin, taal 0-2, betekenis]`), `basket` (`seconden`, `doel`) en `dans` (`stappen`). |
| `js/games-d.js`, `css/games-d.css` | `licht` (zaklamp; `beeld`, `plekken`, `deur` = `{vlak, scharnier}` voor een deur die opengaat; op een telefoon ook met de camera: de cijfers hangen om je heen), `tas` (vegen; `dagen`, `altijd`, `nooit`, `vakken`, `seconden`; een plaatje `@ipad`, `@oplader`, `@reken`, `@geo` of `@passer` is een eigen tekening), `race` (achtervolging), `gang` (ren naar het goede lokaal; `lessen` = `[[vak, lokaal]]`, `lokalen`) en `sneeuw` (opent `snowboard/nieuw/?letters=5` in een kort ritje zonder vragen; `seconden`, `doel` = aantal V's). |
| `js/race3d.js` | Het 3D-beeld van `race`, met de wereld en auto's uit `racer3d/`. Laadt pas als je de race opent. Lukt 3D niet of is het te traag, dan tekent `games-d.js` hem in 2D. |
| `js/dans.js`, `css/dans.css` | `Muziek(api, lied, tijden, laag)`: zelfgemaakte muziek (WebAudio) voor `dans`, `dansmee` en `race`. `dans` (tegels op de maat; `stappen`) en `dansmee` (doe de danser na; `moves`): op een telefoon met de bewegingssensor, anders vegen of pijltjes. |
| `js/uitleg.js` | De uitlegfilmpjes vóór elk spel, getekend in code. `films[type]` = scènes met een zin en dingen die bewegen (uitleg bovenin het bestand). Een kind ziet het filmpje de eerste keer; met de knop "?" kan het altijd opnieuw. Een nieuw spel hoort een filmpje te krijgen. |
| `js/zaak.js` | De zaak van de schoolbel: 12 verzonnen verdachten en aanwijzingen, voor elke speler anders. Scherm `#/dossier` staat in `quest.js`. |
| `GAMES.md` | Het contract voor een nieuwe mini-game. |
| `img/vloer-N.webp` | Plattegrond per etage met doorzichtige achtergrond (uit `img/kaart-N.jpg`). |
| `media/<id>.mp4/.jpg` | Filmpje en stilstaand beeld per stop. `media/intro.mp4` is de montage op het startscherm. |
| `voiceover/<id>.mp3` | Vertelstem per stop (optioneel). Bestaat het bestand, dan speelt de film zonder geluid met deze stem erover. |
| `qr/kluisjes.pdf` | Kaarten voor op de kluisjes (stop 3), met uitleg voor de docent. Opnieuw maken: `node tools/maak-stickers.js`. |
| `qr/posters.pdf` | Posters om te printen. Opnieuw maken: `node tools/maak-qr.js` (met `qrcode` en `playwright` op `NODE_PATH`). |

## Een stop in `data/stops.js`

```js
{
  id: "s18",                       // ook de naam van film en voice-over
  item: ["💡", "Lampje"],          // beloning voor in het kluisje
  code: "VONK",                    // QR-codewoord, 3-5 hoofdletters, uniek; staat op de poster
  naam: "B19, B20 en B21", sub: "Natuurkunde en Nederlands",
  etage: 1, x: 62, y: 13,          // plek op de plattegrond in procenten
  cijfer: 9,                       // optioneel: geheim cijfer voor de grote kluis
  clip: "media/s18.mp4",           // null = "Film volgt"
  poster: "media/s18.jpg",
  uitleg: "...", loop: "...",
  opdrachten: [ { type: "stroom", vraag: "..." }, ... ]
}
```

Optionele velden:

- `uit: true`: de stop (of bonus-stop) doet niet mee. Hij staat niet op de kaart of 3D-kaart, telt niet mee in "plekken" en "spelletjes", heeft geen poster en geen nummer; de nummering van de rest loopt vanzelf door. De app filtert zulke stops bij het laden weg (`quest.js`), `tools/maak-qr.js` slaat ze over. Het id blijft bestaan, want de opslag gaat per id. Scant iemand toch de oude poster, dan staat er: "Deze plek doet dit jaar niet mee. Ga verder met je missie." Staan alle bonus-stops uit, dan verdwijnt alles van de geheime filmpjes uit de app (knoppen, pas, teller) en geeft `#/bonus` dezelfde melding. Weer aanzetten: haal `uit: true` weg en maak de posters opnieuw.
- `bordjes: [{ tekst, punten: [[seconde, x, y], ...] }]`: naambordjes die in de film meebewegen (x en y van 0 tot 1).
- `vandaag: "..."`: één zin over wat er op de open dag in dit lokaal te doen is. Staat er iets, dan komt er een kaartje "Vandaag hier" boven de uitleg. Leeg of weg: niets te zien.

Een filmpje toevoegen bij een stop zonder film: zet `media/<id>.mp4` (staand, 720 x 1280, ongeveer 1,5 tot 2 Mbit per seconde) en `media/<id>.jpg` neer en vul `clip` en `poster` in.

- `ondertitels: [[seconde, tekst], ...]`: ondertitels bij een film met de stem van de docent.
- `na: "s16"`: in de route komt deze stop na `s16`, ook al staat hij achteraan in de lijst. Zo blijven oude links met een nummer kloppen.
- Bij `lab`: `recept` (stoffen in de goede volgorde) en `kaarten: [[zin, afzender, klopt]]`. De kaarten hangen in het echt bij het lab: `qr/lab.pdf`, gemaakt met `tools/maak-labkaarten.js`.
- Bij een etage: `zones: [{ naam, kort, kleur, onder, zak, vlakken: [[x, y, ...]] }]`: lokalen met een eigen kleur. De hoekpunten zijn beeldpunten van `img/plan-N.webp` (1400 x 682) en volgen precies de vloer. De eerste twee punten zijn de bovenrand, het laatste punt hoort bij de linkerrand: zo ligt het woord `kort` recht op de vloer. `onder` (mag weg): een klein regeltje per vlak. `zak` (mag weg): het woord lager zetten, onder het bolletje. De legenda onder de kaart komt vanzelf.

## De zaak van de schoolbel

- Verhaal: iemand heeft de schoolbel in de grote kluis gestopt. Elk nieuw spelletje geeft een aanwijzing. Na de laatste aanwijzing past er nog precies één verdachte.
- Dader aangewezen: dan volgt de achtervolging (`race` uit de speelhal, mag je overslaan). Daarna de kluis. De zaak houdt niemand tegen: de kluis gaat open na `prijs.aantal` spelletjes, ook zonder dader.

## Volgorde en adressen

- De volgorde van `stops` is de looproute. Het stopnummer op het scherm en op de poster is de plek in de lijst, zonder de stops die uit staan.
- QR-poster: `basisUrl + "?qr=" + code`. Ook `#qr=CODE` en typen werken.
- `?stop=N` en `#/stop/N` openen de N-de stop in de lijst in `stops.js`. Stops die uit staan tellen mee, zodat oude links naar dezelfde plek blijven gaan (een stop die uit staat geeft een melding). `#/stop/<id>` (bijvoorbeeld `#/stop/s06`) werkt ook; de app gebruikt zelf die vorm. Andere schermen: `#/kaart`, `#/kluisje`, `#/finale`, `#/bonus`, `#/speelhal`.
- Met `qrVerplicht: true` zijn film en uitleg altijd te zien, maar gaan de missies pas open na het scannen.
- Scannen werkt met de gewone camera-app: de poster bevat de link `basisUrl?qr=CODE`. Heeft het kind nog geen onderzoeker gekozen, dan kiest het eerst een onderzoeker (en ziet de korte uitleg) en gaat daarna vanzelf naar de gescande plek.
- Na het scannen toont de plek eerst het filmpje ("Bekijk eerst het filmpje"; een tik is nodig om film en stem te starten). Zijn film en stem allebei klaar, dan verschijnt onder de film een grote knop "Speel het spelletje" (eerste nog niet gespeelde spelletje). De spelletjes blijven ook gewoon los te kiezen. Is de stem langer dan de film, dan blijft het laatste beeld staan en loopt de stem met ondertitels door.

## Prijs en speelhal

- `prijs: { aantal: 8, tekst: "..." }`: na zoveel gespeelde spelletjes (stops en speelhal samen) gaat de grote kluis open en staat er een stempel op de pas. Lager = makkelijker.
- `speelhal: [ ...opdrachten ]`: spelletjes zonder QR-code, op `#/speelhal`. Zelfde vorm als `opdrachten` bij een stop. Met `titel` en `icoon` geef je een opdracht een eigen naam en plaatje.
- Elk spelletje heeft onderaan "Overslaan, ik ga verder".

## Pijlen in de Radar

- De Radar toont pijlen naar plekken op dezelfde etage, vanaf de laatst gescande poster. Het apparaat gebruikt het kompas.
- `kort` bij een stop: korte naam voor de pijl.
- `hud: { draai, kijkhoek, assen }`: `draai` is de kompasrichting van "boven" op de plattegrond. Meten: open met `?ijk=1`, scan een poster, richt op een plek en tik op Instellen. Het getal wordt ook op dat apparaat bewaard (`vellesan-hud-draai`).

## Opslag

Alleen op het eigen apparaat, in `localStorage` onder `vellesan-missie-v2`: de onderzoeker (veldnaam `agent`; dier, kleur, verzonnen naam), gevonden codes, gedane opdrachten, sterren, laatst gescande stop, antwoorden op tel- en open vragen. Foto's blijven alleen in het geheugen. De oude sleutel `vellesan-rondleiding-v1` wordt niet gebruikt en niet gewist. "Opnieuw beginnen" op het startscherm wist alles voor een volgend kind.
