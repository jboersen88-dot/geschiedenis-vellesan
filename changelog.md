## 2026-12-24 · Missie Vellesan: geen dubbele vragen in Stuur ze goed

De docent: in "Stuur ze goed" kwamen dezelfde vragen twee keer.

- Ronde 2 heeft nu nieuwe kaarten. Hal 2: conciërge, bibliotheek, docentenkamer en aula. De talen: zinnetjes zoals "Hoe gaat het?" in vier talen, uit vijf rijtjes. Elke keer komen er twee andere rijtjes langs.
- **Ronde 3 bij de talen** (idee van de docent): na elk goed antwoord wisselen de talen van plek.
- De antwoorden bij hal 2 komen uit de teksten van de rondleiding zelf.
- **Getest** (Chromium): beide spellen van begin tot eind op 375 en 820 px. **Niet getest**: een echte telefoon of iPad.

## 2026-12-24 · Missie Vellesan: roosterwijziging duidelijk, computerwoorden

Punten van de docent na het testen.

- **Kom op tijd!**: bij een ander lokaal staat nu "Roosterwijziging: niet in B03, maar in B22", met het oude lokaal doorgestreept. Bij uitval staat "Les valt uit". De open deur valt niet meer over de tekst eronder en de deuren staan op een vloer.
- **Vallende woorden**: woorden die bij de computer horen (muis, scherm, inloggen), en Magister en Teams.
- **Getest** (Chromium): beide spellen op 375 en 820 px. **Niet getest**: een echte telefoon of iPad.
- **Docent controleren**: welke programma's gebruiken jullie nog meer in het computerlokaal?

## 2026-12-23 · Missie Vellesan: wow-factor, en Poederrit heet nu Vellesan Freeride

De docent: de basis is goed, maar het echte wow-gevoel en de verfijning missen nog, vooral in de spellen. Eerst is alles nagelopen, daarna gebouwd.

- **De bel boven de school**: een film in 3D aan het begin (12 seconden: nacht, de dief pakt de bel, de school gaat open) en aan het eind (10 seconden: de bel komt terug, de zon gaat op). Met "Overslaan". Three.js uit `racer3d/motor.js`, dus geen nieuwe bibliotheek. De gevel is verzonnen, de vorm komt van de plattegrond.
- **Bel luiden**: na de kluis tik je drie keer op de bel, of je schudt je telefoon.
- **Pas bewaren**: de pas met de gepakte dader is een plaatje dat je kunt bewaren of delen. Alles blijft op het apparaat.
- **Stempel** op het scherm na het scannen van een poster.
- **Vijf spellen opnieuw**: Flits (ingang), Stuur ze goed (hal 2 en de talen), Raak het doel (wiskunde), Liftbaas (lift) en Vallende woorden (computerlokaal).
- **Alle spellen**: hele scherm op een telefoon zonder scrollen, aftellen, reeksen die hoger klinken, punten, en je eigen record (nieuwe sleutel `vellesan-missie-records`). "Goed of fout?" is niet meer te winnen door zomaar te tikken.
- **Fouten hersteld**: de zaak geeft nu precies 8 aanwijzingen (eerst 4 tot 7; nieuw kenmerk: grote oren). "Help mij" lost de zaak niet meer in één keer op. De radar sluit als je teruggaat. Bij "Ren naar je les" staat na 8 fouten niet meer dat je alles haalde. Bij de kluis worden goede cijfers groen, zo kom je er ook zonder alle cijfers.
- **Filmpjes**: van samen 217 MB naar 78 MB (720 x 1280). De oude versies staan in de geschiedenis van de repo.
- **Naam**: Poederrit heet overal voor leerlingen en docenten Vellesan Freeride. Adressen, voortgang, voortgangscodes (`PR-`) en de Worker `poederrit-klas` zijn hetzelfde gebleven.
- **Keuzes**: bij de lift en de som zijn nieuwe opdrachtteksten geschreven. In Flits staat de goede foto in beeld en is de vraag "Wat zie je op de foto?".
- **Getest** (Chromium): alle 30 spellen op 375 en 820 px zonder scrollen; begin, scan, dossier, kluis, bel en pas van begin tot eind; de films ook met "minder beweging" en zonder 3D.
- **Niet getest**: een echte iPhone, iPad of Android. Schudden, geluid en snelheid van de 3D-films zijn dus niet op een echt toestel geprobeerd. De moeilijkheid is met een script geschat, niet met kinderen.
- **Docent controleren**: speel de vijf nieuwe spellen. Zijn ze te makkelijk of te moeilijk?

## 2026-12-23 · Missie Vellesan: kleuren strak in de lokalen

De docent: de kleuren van HV en mavo promotie moeten precies in de vakjes zitten, "MP" moet "MAVO" zijn, en dans en de sportklas horen ook op de kaart.

- De vloer van B08 tot B11, B26 en B27 is op het beeld nagemeten. De kleur vult nu precies de vloer, zonder witte rand. Het woord ligt recht in het lokaal mee.
- "MAVO" in plaats van "MP", met het lokaalnummer eronder.
- Nieuw op de kaart en in de legenda: Dansklas (aula) en Sportklas (hal 1).
- **Keuze**: de docent zei "bij onderdeeltje 2" voor de sportklas. Dat is gelezen als bolletje 2 op de kaart, dus hal 1.
- **Getest** (Chromium): de kaart op 375, 820 en 1280 px, begane grond en 1e etage. **Niet getest**: een echte iPad of telefoon.
- **Docent controleren**: klopt hal 1 voor de sportklas?

## 2026-12-23 · Missie Vellesan: dansspel, 3D-achtervolging, camera-zaklamp en uitlegfilmpjes

De docent speelde alle spellen en gaf per spel aan wat beter kon.

- **Uitlegfilmpje vóór elk spel** (`js/uitleg.js`): 2 of 3 korte scènes met bewegend beeld, daarna de knop "Spelen!". Alleen de eerste keer vanzelf, daarna via de knop "?". Het zijn getekende animaties, geen videobestanden.
- **Zaklamp**: nu bij de glazen deuren van de docentenkamer (stop Hal 2), de deur gaat open als de code klopt. Knop "Wis", en tikken op een vakje wist vanaf daar. Op een telefoon kan het met de camera: draai rond en zoek de cijfers om je heen. Het camerabeeld blijft op het apparaat en wordt niet bewaard.
- **Nieuw: Ren naar je les** (stop B01 tot B07, in plaats van de zaklamp).
- **Nieuw: Doe de danser na** (speelhal). Met de telefoon in je hand meet het spel of je op en neer beweegt, opzij of juist stilstaat. Het meet niet je precieze pose. Op iPad en laptop: vegen of pijltjes.
- **Dansvloer**: echte muziek, zelf gemaakt met WebAudio. De ring is altijd dicht op de tel. Dans je goed, dan wordt de muziek voller.
- **Achtervolging in 3D** met de straat en auto's van de EduRacer, muziek, zonsondergang en nacht. 2D blijft als reserve.
- **Snowboarden**: pak 5 V's van het Vellesan in 60 seconden (`snowboard/nieuw/?letters=5`; zonder die toevoeging is Poederrit niet veranderd). Bij 5 V's ben je meteen klaar.
- **Tas pakken**: iPad en oplader moeten mee, koptelefoon niet, sportkleding in plaats van schoolshirt. Eigen tekeningen voor rekenmachine, geodriehoek, passer, iPad en oplader.
- **Labkaarten** (`qr/lab.pdf`) met een plaatje van de stof en de afzender. Zelfde teksten en volgorde.
- **Bij elk spel** staat na afloop "Nog een keer".
- **Getest** (Chromium): tas, gang, dansvloer, danser na, achtervolging en snowboarden tot het eind op 375 px; danser na ook op 820 px. Camera en bewegingssensor met een nagebootste camera en sensor. Axe op de nieuwe vensters: 0 fouten.
- **Niet getest**: een echte iPhone, Android of iPad. De grenzen voor hoe hard je moet bewegen bij het dansen zijn een schatting. De muziek is gemaakt en loopt, maar is niet door een mens beluisterd.
- **Docent controleren**: probeer het dansen en de camera op je eigen telefoon. Klinkt de muziek goed?

## 2026-12-23 · Missie Vellesan: verhaal, nieuwe spellen en gekleurde lokalen

De docent: "echte gamification", "echt animaties", "escape room ideeën", "het moet vet zijn". Ideeën uit onderzoek naar museumgames en digitale escaperooms: aanwijzingen verzamelen, een schat zoeken en één groot slot aan het eind.

- **Verhaal door de hele tour**: de schoolbel is weg. Elk spelletje geeft een aanwijzing. In het zaakdossier (`#/dossier`) klap je verdachten om. Daarna wijs je de dader aan, volgt een achtervolging en kraak je de kluis. Elke speler krijgt een andere zaak.
- **Nieuwe spellen**: zaklamp in de donkere gang (stop B01 tot B07, was koppelen), tas pakken door te vegen (de nieuwbouw, was slepen), achtervolging met de auto en een kort ritje Poederrit bij LO (speelhal).
- **Eerder vandaag in dezelfde ronde**: lab als escaperoom met kaarten in het echt (`qr/lab.pdf`), nieuwe stop natuurkunde B07 (code LAMP), stroomgame met drie levels, talenrace, basketbal en dans (het winkeltje is weg), "Zolder" in plaats van "2e etage", piano met concert, schuifpuzzel met 12 stukjes.
- **Plattegrond**: B08 tot B11 roze (nieuwe HV-leerlijn), B26 en B27 geel (mavo promotie), met legenda. Je eigen dier loopt van plek naar plek.
- **Kleiner**: telefoons met een trilmotor trillen mee (Android). Een schoolbel klinkt als de kluis opengaat.
- **Getest** (Chromium; 375, 820 en 1280 px en met minder beweging): kaart, dossier en kluis op alle vier; zaklamp op 375 helemaal gespeeld; tas en achtervolging tot het eind op 375 (achtervolging ook op 820). 1000 zaken gemaakt: steeds precies één dader. Axe op de nieuwe spelvensters: geen fouten.
- **Niet getest**: echte iPhone, Android of iPad. Het snowboarden liep in de test traag (geen videokaart): starten, stoppen en punten werken, de snelheid en de grenzen voor de sterren zijn een schatting.
- **Docent controleren**: HV-leerlijn in B08 tot B11 en mavo promotie in B26 en B27 komen van de docent en staan nog in geen document. Doet de dansklas mee op de open dag? Hang de kaarten van `qr/lab.pdf` en `qr/kluisjes.pdf` op, en de nieuwe posters (codes van oude posters blijven werken).

## 2026-12-23 · Missie Vellesan: stap 1, 2 en 3 nagelopen met de docent

De docent liep de rondleiding zelf na en gaf per stap feedback.

- **Kijk rond** (alle plekken): "helemaal ingezoomd, lelijke pixels". De film werd 1,7 keer vergroot en op een laptop nog meer. Nu staat de hele film scherp in beeld, met slepen (of pijltjes) om terug en vooruit te kijken. Het kantelen van het apparaat en het label LIVE zijn weg.
- **Stop 1, Ingang** (heette "Ingang en receptie"): film stopt bij het hokje van de conciërge (was 18, nu 16 seconden). Naambordjes "Administratie" en "Conciërge" bewegen mee in de film (veld `bordjes`). Uitleg aangepast. Het spelletje is een fotoquiz met drie vragen (nieuw type `beeldquiz`, foto's uit de eigen films in `img/quiz/`).
- **Stop 2, Hal 1**: zitplekken zijn oranje, niet geel. In de stem is het woord "gele" weggeknipt. Film stopt bij de vinger en het scherm (14,4 seconden). Het spelletje (`scherm`) is nu "Kom op tijd!": zoek klas 1B op het rooster en ren met je dier naar de goede deur voor de bel gaat. Laatste vraag: Magister, met de tip om het aan iemand te vragen.
- **Stop 3, De kluisjes**: nieuw type `kluisjacht`. De antwoorden hangen op de echte kluisjes: 16 kaarten, waarvan 8 instinkers. Elk kind krijgt 4 van de 8 vragen en 3 minuten. De klok loopt door als het scherm dicht gaat. Kaarten: `qr/kluisjes.pdf`, gemaakt met `tools/maak-stickers.js`.
- **Posters** opnieuw gemaakt (alleen de naam van stop 1 is anders, de codes niet). Spelvensters hebben nu een naam voor schermlezers.
- **Getest** (Chromium, 375, 820 en 1280 px): de drie spelletjes helemaal gespeeld, tijd om, herladen, Kijk rond, axe op de spelvensters: geen fouten, geen horizontaal scrollen.
- **Niet getest**: echte iPhone, Android of iPad. De geknipte stem is alleen in het geluidsbeeld bekeken, niet beluisterd.
- **Docent controleren**: klopt het dat je bij de conciërge komt als je iets kwijt bent of de weg niet weet? Op het bordje achter het raam van de administratie staat "Receptie". Zijn 3 minuten genoeg? De lessen op het roosterscherm zijn verzonnen voorbeelden.

## 2026-12-20 · EduRacer 3D: de nacht minder donker, pionnen goed zichtbaar

De docent: het level "in het donker, iets minder donker, want de pionnen zijn echt moeilijk zichtbaar". Dat is het vijfde gebied, De stad bij nacht (na 4 tankstops).

- **Lichter**: maanlicht en hemellicht sterker (`zonSterkte` 0,55 → 1,0, `hemiSterkte` 0,5 → 0,95), lucht, nevel en gras iets lichter, nevel begint verder weg (45 → 60 m, eind 175 → 195 m). Het blijft nacht: sterren, verlichte ramen, lantaarns en koplampen.
- **Pionnen**: 's nachts gloeien de witte reflecterende banden (en een beetje het oranje), met bloei eromheen. Bovenop staat een oranje knipperlampje (alleen in het donker). Overdag ziet een pion er hetzelfde uit als eerst.
- Het lampje wordt in het menu meteen klaargezet (opwarmen), zodat het spel niet hapert bij de eerste pion in de nacht.
- **Versies**: de modules in `racer3d/` onderling en de module in alle racers naar `?v=20261220a` (`motor.js` blijft `?v=20261218a`). Ingebouwde racers opnieuw gebouwd (boekje-2, economie j3h3, j4h5, j4h6, ingebed in j2h1 en j2h2).
- **Getest** (Chromium met Playwright en swiftshader, racer.html op 820 px): nacht met pionnen dichtbij voor en na, geen fouten in de console. Voor: pionnen zwarte vlekken. Na: oranje met gloeiende banden en lampje.
- **Niet getest**: op een echte iPad.
- **Docent controleren**: of de nacht nu licht genoeg is, en of het knipperlampje niet te druk is.

## 2026-12-18 · Poederrit 3D na de les, ronde 4: winkel-extra's, poppetjes op het bord en pesten

Ronde 4 van 4 na de feedback van de docent en de leerlingen ("een parachute ... die je eenmalig kan inzetten of ... 3 keer", "skins ... poppetje", munten "om hoger te kunnen springen. Of meer te kunnen springen", "iemand ... pesten. Dus saboteren").

- **Winkel, nieuwe tab Extra** (code in `js/extra.js`), te koop met je munten:
  - **Parachute** (25 munten) en **3 parachutes** (60). Open hem in de lucht met E of de knop Parachute. Je zakt langzaam naar de sneeuw onder je, ook boven een steile helling, en verliest wat vaart (niet onder 9 m/s). Je landt altijd goed: een draai die bijna af was, maakt hij af. Draaien en grabs kan, een flip niet. Uit een sprong van 9 meter hang je 4,4 seconden in de lucht in plaats van 1,4. Niet in de halfpipe en niet in de race tegen de Kerstman. Sta je op de sneeuw of een rail, dan is hij altijd dicht.
  - **Springveren** (20 munten): één rit 12% hoger springen. Ze gaan aan bij de start van je volgende rit.
  - **5 luchtsprongen** (30 munten): in de lucht nog een keer Spring geeft een tweede sprong. Eén per sprong, niet vlak voor de landing, niet in de halfpipe en niet in de Kerstman-race. Op de knop Spring staat hoeveel je er nog hebt.
  - In de winkel hangt de parachute als voorbeeld boven je snowboarder. Op de iPad staan de 4 extra's naast elkaar, op de telefoon 2 bij 2.
  - Wat je hebt, staat in de nieuwe sleutel `gv-poederrit2-extra-v1` (`{ para, veren, lucht }`, hooguit 99 per soort). De munten blijven in `gv-poederrit2-winkel-v1`.
- **Klassenrit, winkel in het wachtscherm**: een knop Winkel met je munten. Voor de start (en tussen twee ritten) koop je een jas, helm, bril, board of extra's. Daarna kom je terug in het wachtscherm.
- **Poppetjes op het bord**: elke speler heeft een poppetje in de kleuren van zijn jas, helm, bril en board, bij de namen, in de stand en op het podium. Koop je in het wachtscherm iets anders, dan verandert je poppetje meteen.
- **Pesten** (mijn voorstel aan de docent; nog geen antwoord, dus zo gebouwd): wie in een vragenronde 3 of meer van de 5 goed heeft, krijgt een paarse pestmunt 70 meter verderop op de piste (alle 5 goed: twee). Niet bij elk goed antwoord: dan zouden er in een klas van 25 elke minuut tientallen pesterijen zijn. Pak je de munt, dan pest je wie in de stand net boven je staat. De server kiest wat: een **sneeuwbal** (3,2 seconden sneeuw voor je ogen; nooit over een vraag heen), **zware benen** (12 seconden lager springen) of **10.000 punten eraf**. Sta je eerste, dan krijg je een **schild**: de volgende pesterij ketst af. Hooguit één pesterij per 3 seconden per leerling. Op het bord staat bovenaan wie wie pest (de laatste 4) en de rij van wie gepest wordt, licht 6 seconden paars op; een schild staat in de stand.
- **Pesten aan of uit**: de docent kiest het bij het maken van de klassenrit (standaard aan). Bij Uit zijn er geen pestmunten. Op het bord staat "pesten aan" of "pesten uit".
- **Punten eraf**: de stand op het bord en de uitslag tellen je punten min wat er door pesten afging, met "(10.000 eraf door pesten)" in je uitslag. Je eigen record van de rit blijft wat je reed.
- **Worker** (`snowboard/klas-server/`): nieuwe berichten `uiterlijk` en `pest`; de kamer onthoudt `pesten`, en per speler `straf` en `schild`. Behalve de bijnaam en de stand krijgt de server nu ook de kleuren van je snowboarder (alleen kleurcodes, gecontroleerd) en een bericht als je een pestmunt pakt. Hij gaat vanzelf online bij het samenvoegen (Workers Builds).
- **Klein**: het bord heeft tijdens de rit een verborgen kop voor een schermlezer.
- **Versies**: alle bestanden in `snowboard/nieuw/` naar `?v=20261218d`.
- **Getest** (lokale Worker met `wrangler dev`, Chromium met Playwright en swiftshader): de Worker met 23 controles (pesten wie net boven je staat en niemand anders, te snel, schild, punten eraf, terugkomen na herladen, pesten uit, opnieuw beginnen, oude spelers zonder kleuren). Het spel op 375, 820 (donker) en 1280 px: kopen, springveren (4,1 m in plaats van 3,4 m), zware benen (2,4 m), parachute (4,4 s in de lucht, schoon geland, geen flip), luchtsprong (één per sprong, niet vlak voor de landing), sneeuwbal (weg na 3,2 s speltijd), knoppen in beeld en niet over elkaar, geen horizontaal scrollen, axe op de winkel: 0 fouten. Een klassenrit met het bord en 3 leerlingen (iPad, iPad donker, telefoon): poppetjes, winkel vanuit het wachtscherm, twee pestmunten bij 5 goed, oppakken, pesten, schild, 10.000 eraf in stand en uitslag, axe op het bord, bord op 375 en 820 px. Rondes 1 en 3 opnieuw (klassenrit, Kerstman-race, alle schansen): geen fouten. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad, en met een echte klas op het schoolnetwerk (vooral of pesten met 25 leerlingen leuk blijft).
- **Docent controleren**: of pesten in de klas leuk blijft (anders bij het maken van de klassenrit Uit kiezen); de prijzen van de extra's (25, 60, 20 en 30 munten); of de parachute niet te traag zakt.

## 2026-12-18 · Poederrit 3D na de les, ronde 3: race tegen de Kerstman

Ronde 3 van 4 na de feedback van de docent en de leerlingen ("racen tegen de kerstman ... extra mini-level naast de lawine ... jumps en ... scherpe bochten ... op techniek"). Een boardercross tegen de Kerstman, code in `js/kerst.js`.

- **De baan**: ongeveer elke 1,5 tot 2 kilometer ligt op de hoofdlijn een afgezette baan van 560 meter: rood-witte hekken, twee versierde kerstbomen bij de start, zes scherpe kombochten met een hoge buitenkant, rollers en 4 schansen. Begin: een rode boog "KERSTMAN-RACE · 3 VRAGEN · DAN RACEN". Einde: de finishboog. Andere dingen (bomen, poorten, bogen, dieren) komen er niet op.
- **Vragen geven voorsprong**: rijd je door de boog, dan staat het spel stil voor 3 meerkeuzevragen ("Race tegen de Kerstman · vraag 1 van 3"). Elk goed antwoord: de gewone punten en +10 s, plus 1,5 seconde voorsprong. Daarna staat de Kerstman 8 meter voor je naast de baan en wacht hij je voorsprong af ("start over 3 s" bovenin).
- **De Kerstman**: een eigen snowboarder (rood pak, muts met pompon, witte baard, gouden board). Hij rijdt zo hard als jij op dat stuk van de helling kunt (rijniveau en steilte tellen mee), keer `INST.kerstV` (1,05). Ligt hij ver voor, dan gaat hij iets zachter; ligt jij voor, dan gaat hij niet harder: je voorsprong van de vragen blijft van jou. Op de schansen doet hij een grab, op een lange sprong een 360.
- **Balans** (een bot die foutloos rijdt, op Rustig, Normaal en Snel, steeds op dezelfde baan): 0 goed: de Kerstman wint met 0,2 tot 1 seconde. 1 goed: jij wint met 0,4 tot 1,3 seconde. 2 goed: jij wint met 1,8 tot 2,9 seconden. Wie een hek raakt of valt, heeft dus 2 of 3 goede antwoorden nodig.
- **Geen boost in de race**: alleen je vragen en je techniek tellen. Druk je toch op Boost, dan zegt een tip dat.
- **Schansen**: bij de lip kom je altijd los en je landt op de lange landing (20 tot 22 meter), op elk rijniveau en hoe de helling daar ook loopt (`lipSprong`). Ongeveer 0,9 seconde in de lucht: tijd voor een grab. Met een opgeladen sprong vlieg je verder, op eigen risico.
- **Hekken**: je rijdt er niet doorheen. Raak je ze, dan word je teruggezet in de baan en verlies je wat vaart ("Au, het hek!"). Alleen bij de start en de finish is de baan open.
- **In beeld**: bovenin een rode balk met een muts: "start over 3 s", "23 m achter je" of "15 m voor je" (de rijtijd staat stil tijdens de race). Zit de Kerstman 4 tot 70 meter achter je, dan zie je hem in de achteruitkijkspiegel (net als de lawine). Op een smalle telefoon staat alleen de muts met de afstand en zijn de munten even weg, zodat niets over elkaar valt.
- **Uitslag**: gewonnen: +20.000 punten, +10 seconden en confetti. Verloren: +5.000 en "Meer vragen goed is meer voorsprong." Nieuwe opdracht in niveau 9: "Versla de Kerstman" (29 opdrachten).
- **Klein**: een tip wacht nu tot de kaart bovenin weg is (op de telefoon vielen ze over elkaar). De bonus van de berghut (alleen zonder vragen) telt niet tijdens de race.
- **Versies**: alle bestanden in `snowboard/nieuw/` naar `?v=20261218c`.
- **Getest** (Chromium met Playwright en swiftshader): de baan (hoogtes, kombochten, hekken), alle 4 schansen op 3 niveaus (12 van 12 geland op de landing), races met 0, 1,5 en 3 seconden voorsprong op 3 niveaus, de vragen met 2 van 3 goed (3 seconden voorsprong klopt), de start, de spiegel en de uitslag. Beelden van de boog, de start, een kombocht, een schans met de Kerstman ernaast, de spiegel en de finish. axe op de vragen, de race en de uitslag op 375, 820 (donker) en 1280 px: 0 fouten. Klassenrit opnieuw van begin tot eind tegen de lokale Worker. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad (vooral sturen met tikken door de kombochten) en met een echte klas.
- **Docent controleren**: of de Kerstman niet te snel is voor leerlingen die weinig gamen (Rustig); of 1,5 seconde per goed antwoord goed voelt.

## 2026-12-18 · EduRacer 3D: achterlichten, koplampen en kenteken weer zichtbaar

- **Wat**: de lampen, bumpers en het kenteken zaten bij de gewone auto's net binnen de romp, omdat de afronding van de romp 7 centimeter buiten de vorm uitsteekt. Daardoor zag je 's nachts geen rode achterlichten en in de garage geen koplampen. Ze staan nu net buiten de romp (`racer3d/autos.js`).
- **Versies**: de modules van `racer3d/` en de module-regel in `racer.html` en `economie/racer/sjabloon.html` naar `?v=20261218b`, de racers opnieuw gebouwd. `motor.js` is niet veranderd en houdt `?v=20261218a`, zodat de iPads dat grote bestand niet opnieuw hoeven te laden.
- **Getest** (Chromium met Playwright): in het nachtgebied van achteren (rode achterlichten en kenteken bij je eigen auto en de auto's op de weg), de garage met alle auto's (koplampen en bumpers zichtbaar), knipperlichten en botsingen. vragencheck, linkcheck, a11ycheck en axecheck op 0. **Niet getest**: op een echte iPad.

## 2026-12-18 · axecheck wacht tot animaties klaar zijn

- **Wat**: na het samenvoegen van ronde 1 van Poederrit 3D gaf de axe-controle op `main` één fout op `geschiedenis.html` (820 px, licht): contrast 4,31 bij "Open boekje 2". Dat was geen echte fout: de kaarten komen binnen met een fade (`.rv`, tot 0,7 seconde plus vertraging) en axe mat de kleur halverwege. Eindkleur `#b44147` op crème haalt wel 4,5 : 1.
- **Hoe**: `tools/axecheck.js` wacht nu na het laden tot alle eenmalige animaties klaar zijn (hooguit 4 seconden) en meet dan pas.
- **Getest**: `node tools/axecheck.js` lokaal op 0.

## 2026-12-18 · Poederrit 3D na de les, ronde 2: meer tricks en meer op de berg

Ronde 2 van 4 na de feedback van de docent en de leerlingen (ronde 1 staat hieronder).

- **Grabs** ("te weinig trucs ... Denk ook aan een grep"): 10 grabs met hun echte namen. Z: Indy, Mute, Japan. X: Method, Melon, Stalefish. C (nieuwe knop Nose op de laptop): Nose grab, Tail grab, Crail. Z en X samen blijft de Raket. Druk je in de lucht nog eens op dezelfde toets, dan pak je de volgende grab van die toets. Op de iPad: omlaag vegen is een grab, nog eens omlaag vegen een andere (alle 10 om de beurt). Je snowboarder pakt het board echt op die plek vast en trekt zijn knieën op. Meer grabs in één sprong tellen allemaal mee (+300 per extra grab); de langste heet "Getweakte" als je hem 0,7 seconde of langer vasthoudt (+250). Namen gecontroleerd bij Snowboard Addiction (overzicht van grabs) en de trickslijst van de FIS.
- **Nieuwe tricks**: Rodeo (backflip met een 180, 950 punten). In de halfpipe: Frontside air en Backside air (300 plus 120 per meter boven de rand), McTwist (flip met een 540) en Haakon flip (flip met een 720).
- **Combo's met effecten** ("special effects"): elke combo heeft een eigen kleur (wit, mint, goud, koraal met regenboog). Bij de landing vonken, bij ×3 of 3 tricks in één sprong een lichtring, bij ×4 een gloed over het scherm. Vanaf ×3 trek je een spoor van sterretjes door de lucht. Het combogetal in beeld kleurt mee en springt even op; het geluidje wordt hoger per combo. Bij een wiebelige landing geen effecten. Met "minder beweging" (of lage beeldkwaliteit) minder vonken en geen gloed. Code in `js/effecten.js`.
- **Halfpipe** (idee van de docent): op sommige plekken op de hoofdlijn (na 430 meter, hooguit eens per 750 meter), 96 meter lang, met een bord "HALFPIPE · Stuur links en rechts" en koraalrode randen. Stuur naar links en rechts: dan rijd je tegen de wanden op en vlieg je boven de rand uit. Hoe harder je de wand op rijdt, hoe hoger (hooguit ongeveer 5 meter boven de rand). De camera kijkt de pipe in. Munten hoog boven de randen. Getest: van wand naar wand, 5 meter boven de rand, Backside air met een 1080, geen fouten.
- **Boze pinguïns**: groepjes van 5 tot 7 naast de hoofdlijn, met 62 meter ervoor een geel bord "PAS OP! Boze pinguïns". Kom je dichtbij, dan glijden ze op hun buik op je af. Raken ze je, dan val je. Spring over ze heen of rijd eromheen: +2.500 ("Langs de pinguïns!").
- **Yeti**: een wit monster van ruim 3 meter aan de rand van het bos (eens per 1000 tot 1400 meter). Kom je in de buurt, dan rent hij naar de plek waar hij je kan onderscheppen, ongeveer even snel als jij. Hij pakt je, houdt je even boven zijn kop (de camera gaat dan wat verder weg, zodat je hem ziet) en gooit je de lucht in: +3.000 en tijd voor tricks. Wil je niet gepakt worden: spring over hem heen. Getest vanuit 10 beginplekken (0 tot 40 meter opzij, schuin weg, beide kanten): steeds gepakt en netjes geland.
- **Rendieren**: kuddes van 3 of 4 naast de piste. Kom je dichtbij, dan vluchten ze. Spring eroverheen: +1.500 ("Rendiersprong!"). Gewone rendieren, zonder rode neus.
- **Ananashuisje**: een eigen ontwerp: een oranje rond huisje met een ruitpatroon, een ronde houten deur met een kerstkrans, een rond verlicht raam en een groene kuif met sneeuw erop. Eens per 1700 tot 2200 meter, net buiten de paaltjes. Vind je het (rijd er dichtbij langs): +5.000. Je kunt er ook tegenaan rijden, net als bij een berghut.
- **Plek op de berg**: de dieren en het huisje krijgen een plek met hetzelfde zaad als de rest van de rit, nooit op een schans, rail, box of halfpipe, en het bord van de pinguïns ook niet. Code in `js/dieren.js`.
- **Opdrachten**: niveau 9 erbij met "Doe 3 verschillende grabs in één sprong", "Vlieg 2 meter boven de halfpipe uit" en "Vind het ananashuisje" (28 opdrachten in 9 niveaus).
- **Uitleg**: "Zo speel je" heeft nu Halfpipe, Pinguïns, Yeti en Zoeken. "Tricks" heeft de nieuwe grabs, de halfpipe, Rodeo en de toetsen Z, X en C. De puntjes in de trickslijst hadden in donker te weinig contrast (3,6 : 1); nu lichter.
- **Versies**: alle bestanden in `snowboard/nieuw/` naar `?v=20261218b` (ook als ronde 1 al live staat, krijgt iedereen zo de nieuwe bestanden).
- **Getest** (Chromium met Playwright en swiftshader): alle grabs en combinaties (bijvoorbeeld "Indy + Method + Getweakte Mute"), de houding bij elke grab op beeld, de halfpipe (in- en uitrijden, wanden, lucht, landen), pinguïns (recht erop af: je valt; eromheen: +2.500), de yeti (10 keer gepakt en gegooid), rendieren (vluchten), het ananashuisje (+5.000, geen val), beelden van het bord, de pinguïns, de yeti en het huisje. axe op het start-, uitleg- en tricksscherm en tijdens de rit op 375, 820 en 1280 px, licht en donker: 0 fouten. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad (vooral vegen voor de grabs en hoe soepel het loopt met de nieuwe dieren en effecten), en met een echte klas.
- **Docent controleren**: of de yeti niet te vaak pakt; of de pinguïns niet te gemeen zijn; of het ananashuisje goed genoeg te vinden is.

## 2026-12-18 · EduRacer in 3D: hetzelfde spel, veel mooier

- **Wat** (wens van de docent): alle EduRacers tekenen het spel nu in 3D, net zo vet als Poederrit 3D. Dat zijn de racer van geschiedenis (`racer.html`), die van boekje 2, de economie-racers van j3h3, j4h5 en j4h6 en de ingebouwde Edu-Racer van j2h1 en j2h2. Het idee blijft: om auto's, pionnen en overstekers heen rijden, munten en benzine pakken en bij elke tankstop vragen beantwoorden. Vragen, sorteersets, minigames, instellingen, garage, opslag en codes zijn niet veranderd.
- **Wereld**: een echte weg met vijf gebieden, één per tankstop: stad, polder, bos, kust en nacht (met lantaarns en koplampen). Zon, wolken, nevel en gloed. De weg buigt zacht naar links en rechts. Een tankstation waar je echt stopt, een startboog met lampen bij het aftellen.
- **Auto's**: de negen auto's van de garage in 3D, met lak en stickers, ook in de garage zelf. De auto's op de weg hebben lampen en knipperlichten. Overstekers lopen over het zebrapad en springen geschrokken omhoog als je ze raakt.
- **Jumps**: gele schansen op de weg. Rij erover en je springt over de auto's heen, langs drie munten in de lucht. Landen geeft +25 punten. In de lucht bots je nergens tegen. Dit werkt ook in het gewone 2D-beeld. Uitzetten per racer kan met `schansen: false` in `SPEL_INSTELLINGEN`; zonder die regel staan ze aan.
- **Special effects**: vonken en rook bij een botsing, auto's en pionnen die echt wegvliegen (natuurkunde), stof bij een sprong en een landing, glitter bij munten, confetti bij een goed antwoord, een gloeiend schild om je auto bij 5 op rij, snelheidsstrepen, en een camera die meegaat met sturen, springen en botsen.
- **Poortenrace**: de antwoorden staan op de poorten en ook onder in beeld. Na het doorrijden gaat de poort omhoog, zodat je de volgende ziet.
- **Camera**: laag achter je auto. Bij het aftellen zwaait hij van voor naar achter je auto. In het menu, bij de tankstop en na afloop staat je auto naast het paneel, niet erachter.
- **Plugins** (besluit 11): naast Three.js, postprocessing en simplex-noise (al in Poederrit) vijf nieuwe: three.quarks (deeltjes), troika-three-text (scherpe letters op poorten en borden), cannon-es (natuurkunde), maath (zachte camera) en n8ao (schaduw in hoeken en onder auto's). Alles in één bestand in de repo, `racer3d/motor.js`, geen CDN. Licenties in `racer3d/LICENTIES.txt`, opnieuw maken met `racer3d/motor-bron.txt`.
- **iPad**: beeldkwaliteit hoog, midden of laag; gaat vanzelf omlaag als het hapert (sleutel `edu-racer-kwaliteit-v1`, `?kwaliteit=laag`). De auto's zijn samengevoegd tot één vorm per materiaal: nu 150 tot 220 tekenopdrachten per beeld in de race, eerst 500 tot 600. In het menu worden de auto's en andere dingen alvast klaargezet, zodat het spel niet hapert als er een nieuw soort auto in beeld komt.
- **3D uit**: knop op het startscherm (sleutel `edu-racer-beeld-v1`, `?beeld=2d`). Kan het apparaat geen 3D, of gaat er iets mis, dan speelt de racer gewoon in 2D.
- **Minder beweging**: staat dat aan op het apparaat, dan schudt en rolt de camera niet, zijn er geen snelheidsstrepen en draait de camera niet rond in het menu.
- **Hoe**: nieuwe map `racer3d/` (`racer3d.js` beeld en camera, `wereld.js`, `autos.js`, `dingen.js`, `fx.js`, `tekst.js`, `motor.js`, letter `inter-800.woff`). De motor van de racer meldt wat er gebeurt (`fx(...)`) en geeft het 3D-beeld zijn toestand (`KERN`); het 3D-beeld rekent niets. `racer.html` en `economie/racer/sjabloon.html` laden `racer3d/racer3d.js?v=20261218a`. `boekje-2/bouw-racer.py` zet het pad goed; `economie/bouw-oefen.py` zet nu bij j2h1 en j2h2 de motor van het sjabloon in de ingebouwde racer (de vragen en instellingen daar blijven precies zoals ze waren). Besluit 11 in `docs/besluiten.md`, CLAUDE.md en `docs/OVERZICHT.md` bijgewerkt.
- **j3h3**: de racer is opnieuw gebouwd uit de huidige vragenbank en heeft nu 159 vragen (was 149). De vragenbank heeft twee dubbele vragen ("Wat is beleggen?" en "Wat is een hypothecaire lening?"); die staan bij `weg` in `economie/j3h3/bron/racer.json`, anders stopte de bouw.
- **Getest** (Chromium met Playwright en swiftshader, 1280, 820 en 375 px): menu, aftellen, race, sprong, zebrapad met overstekers, botsing met wegvliegen, poortenrace, quiz bij de tankstop, nachtgebied, game over, garage met alle 9 auto's en lakken, 3D uit en weer aan, `?beeld=2d`, minder beweging. De racers van boekje 2, j3h3, j4h5 en de ingebouwde van j2h1 en j2h2 starten in 3D. Geen fouten in de console. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad in Safari. Het tekenwerk is gemeten en omlaag gebracht, maar hoe soepel het loopt op een iPad van een leerling weet ik pas als iemand het probeert. Ook het geluid niet op een echt apparaat.
- **Docent controleren**: hoe het loopt op een leerling-iPad (hapert het, zet dan "3D uit" of open met `?kwaliteit=laag`); of je de schansen in elke racer wilt; de nieuwe vragen in de j3h3-racer.


## 2026-12-18 · Poederrit 3D na de les, ronde 1: eerlijker en leerzamer

Feedback van de docent en de leerlingen na een les met de klassenrit. Dit is ronde 1 van 4 (de rest: meer tricks en dingen op de berg, race tegen de Kerstman, winkel en pesten in de klassenstrijd).

- **Rijniveau kiezen**: Rustig, Normaal of Snel, op het startscherm, in het wachtscherm van de klassenrit en in de pauze. Rustig rijdt langzamer (74% van de topsnelheid), stuurt zacht (één tik is een kleine bocht) en geeft meer leestijd. Snel is het oude gevoel. Bij Rustig en Normaal kies je de poort van de Super G met één tik en rijdt je snowboarder er vanzelf doorheen. Waarden in `RIJNIVEAUS` (`js/spel.js`), nieuwe sleutel `gv-poederrit2-rijniveau-v1`.
- **Vragen tellen het zwaarst**: een goed antwoord is 25.000 punten, plus 2.500 per keer op rij (hooguit 12.500 extra). Alle 5 goed in een vragenronde: +25.000. Super G finish 10.000 (+25.000 bij alles goed), lawine ontsnapt 20.000. Tricks houden hun punten, maar de combo gaat tot ×4 (was ×8) en dezelfde trick binnen je laatste 6 sprongen levert steeds 35% minder op (tot een kwart). Getest: zeven keer dezelfde 360 Indy zakt van 1.370 naar 1.050, afwisselende tricks geven 2.800 tot 6.600. Een vragenronde met 5 goed is nu ongeveer 175.000 punten, een minuut sterke tricks ongeveer 50.000. Opdracht "Haal combo ×5" heet nu "Haal combo ×4" (zelfde id, dus wie hem had, houdt hem).
- **Geen gelijke eerste plaatsen**: de Worker van de klassenrit kapte de punten af op 4.000 per seconde. Wie veel tricks deed, liep daar tegenaan en stond met 6 leerlingen gelijk eerste. Het plafond is nu 30.000 per seconde plus 500.000 (alleen tegen onzin-getallen); bij gelijke punten telt het aantal goede antwoorden. Lokaal getest met `wrangler dev`.
- **Vragen altijd aan**: de schakelaar "Vragen onderweg" is weg. In de klassenrit kunnen de vragen nooit uit. Een opgeslagen "uit" van vroeger telt niet meer. Alleen de oude link met `?vragen=0` zet ze uit, en nooit in de klassenrit.
- **Super G**: de stellingen komen nu uit de eigen goed-of-fout-vragen van de docent (vragenbanken, vraagsoort `gf`, en de doe-boeken van geschiedenis), niet meer een meerkeuzevraag met één los antwoord. Zinnen boven de 120 tekens, met berekeningen of die naar een bron of dia verwijzen vallen af. Te weinig stellingen in een hoofdstuk (minder dan 8): dan toch een meerkeuzevraag, als "Klopt dit antwoord?". Lezen 7 tot 13 seconden (was 5 tot 8), keer 1,35 bij Rustig; eerder door mag na 2 seconden. De kaart is groter en bijna dicht (beter leesbaar), met de zin in grote letters en twee vakken: groen ← Goed en rood Fout →. Na het lezen blijft de kaart staan tot je kiest. De poorten staan 4,4 meter uit elkaar (waren tegen elkaar); recht door het midden telt niet. De afstand tot de poort is 72 meter en je rijdt er rustiger naartoe. Fouten in stellingen staan op het eindscherm bij "Nog even oefenen" met "Juiste antwoord: Goed/Fout".
- **Aantal stellingen per set**: g1 20, g2 21, e2h1 26, e2h2 12, e2h3 26, e3h3 66, e4se2 239, e3vh2 14 (`snowboard/bouw.py`, `STELLING_BRON` en `stellingen_bank`).
- **Springen**: kort drukken is een klein sprongetje, Spring vasthouden (tot ruim een halve seconde) is hoger, met een laadmeter onder je snowboarder. Op de iPad: omhoog vegen en je vinger even laten liggen. De hoogste sprong is iets hoger dan vroeger, een tik veel lager. Hield je Spring nog vast bij de landing, dan eerst loslaten; na een landing kun je pas na een kwart seconde weer springen. Een backflip vegen gaat iets rustiger, dus daarvoor moet je echt hoog springen.
- **Breder**: het dal is breder (de bergwand begint 80 meter verder), de piste is breder (paaltjes op 66 meter, berghutten op 84) en het bos begint verder van het midden. Op sommige plekken staat maar een op de drie bomen (open bos om doorheen te slalommen). Links en rechts van de hoofdlijn zijn er nu ook middenbanen met schansjes, rails, boxen, bulten en munten. Klokjes liggen verder uit elkaar over de piste.
- **Klein**: punten met een punt ertussen (25.000), ook op het eindscherm. Op een smalle telefoon is het getal iets kleiner, zodat het niet over de klok valt. Versies van alle bestanden in `snowboard/nieuw/` naar `?v=20261218a`.
- **Getest** (Chromium met Playwright en swiftshader): Super G op 1180, 820 en 375 px met elk niveau (lezen, kiezen met één tik, uitslag), springhoogte bij tikken en vasthouden (afzet 5,6 / 7,3 / 8,8 m/s), vasthouden bij de landing (geen nieuwe sprong), vegen en vasthouden op een aanraakscherm met de laadmeter, de punten van tricks, de klassenrit van begin tot eind tegen de lokale Worker (vragen aan terwijl ze in de opslag uit stonden, niveau kiezen in het wachtscherm, stand van 412.500 en 398.750 op het bord), start- en pauzescherm op 375 en 820 px, de bredere berg. axe op alle schermen van het spel: 0 fouten. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad (vooral vegen en vasthouden, en hoe Rustig voelt), en met een echte klas.
- **Docent controleren**: of Rustig rustig genoeg is; of de stellingen goed zijn (ze komen uit je eigen vragen, maar los van hun opdracht); of 25.000 per vraag de balans goed maakt.


## 2026-12-17 · 4 mavo SE H5-H7: oefentoetsen A, B en C over 6.1 t/m 6.3

- **Wat** (vraag van de docent): drie nieuwe oefentoetsen op `economie/j4h6/abc.html`, alleen over paragraaf 6.1, 6.2 en 6.3. Dat staat groot op de pagina en op de kaart in het Oefenlab.
  - **Versie A (1 ster, Basis)**: 28 vragen, 41 punten. Theorie, geen rekenen: loonheffing (waaruit, waarom, fiscus, box 1), loonstrookje en inhoudingen, belastbaar inkomen (wat en waarom), eigenwoningforfait, aftrekposten uit het boek, het schema van het belastbaar inkomen (kaartjes slepen: inkomsten, erbij, eraf), hypotheekrente eraf, schijventarief bij box 1, progressief/proportioneel/degressief, box 3 en het fictief rendement, heffingsvrij vermogen, het rijtje box 1 + box 3 − heffingskortingen, heffingskorting, actieven en inactieven, i/a-ratio, vergrijzing, herverdeling, nivellerend of denivellerend.
  - **Versie B (2 sterren, Verdieping)**: 28 vragen, 56 punten. Dezelfde stof, dieper: situaties toepassen (Lieke, Tom, Anouk en Bas, Femke en de schijven, Henk en Ahmed/Petra in box 3), het verschil aftrekpost en heffingskorting, de formules als kaartjes in de goede volgorde, en vier open vragen met AI-nakijken (loonheffing en aangifte, box 3, vergrijzing en i/a-ratio, nivellering). Geen moeilijkere taal.
  - **Versie C (Rekenen)**: gaat op het apparaat open bij een 7 of hoger voor A of B. Eerst 10 meerkeuzevragen over wat je voor het rekenen nodig hebt. Dan het verhaal van Fatima: kaartjes in het schema van blz. 183, het belastbaar inkomen uitrekenen in hetzelfde schema (9 vakken, afronden in je eigen voordeel), de emmer met de drie schijven van het boek (eerst tikken tot waar de emmer vol zit, dan per schijf het bedrag en de belasting), een tweede emmer (Jesse, tot in schijf 3), box 3 (stappen ordenen, bedragen uit het verhaal slepen, rekenen), heffingskortingen uit een lijst van vijf slepen en de verschuldigde inkomstenbelasting, en de i/a-ratio van een verzonnen land. Elke stap wordt meteen nagekeken, met de uitwerking. Een eigen rekenfout telt bij de volgende stap niet nog een keer (doorrekenen).
- **Getallen** zoals in het boek (Pincode 7.1, blz. 183-184): schijf 1 t/m € 38.400 (35,8%), schijf 2 t/m € 76.800 (37,5%), schijf 3 (49,5%). Box 3 zoals in de rekentrainer: € 57.000 heffingsvrij, 1,4% fictief rendement, 36%. Heffingskortingen 2025 zoals in de vragenbank van H6. Alle uitkomsten van C nagerekend in Python.
- **Op papier**: `abc.html?print=A` of `?print=B` (links onderaan de keuzepagina). Het nakijkblad (`&nakijk=1`, met de regels voor deelpunten) staat alleen als link op de pagina met `?docent=1`, zodat leerlingen niet met één tik de antwoorden openen. Geen vraag loopt over twee pagina's.
- **Docent op het digibord**: `abc.html?docent=1` zet versie C open.
- **Hoe**: inhoud in `economie/j4h6/abc-vragen.js` (vorm staat bovenin), motor in `abc.js`, pagina `abc.html`. Kaart bovenaan het H6-paneel van het Oefenlab van het SE (`abc` in `SE["jaar-4/se-h5-en-h6"].kies.h[1]`, stijl `.rk-abc`). Versienummer van `economie.js` en `economie.css` naar 20261217b. Nieuwe opslag (localStorage): `eco-j4h6-abc-v1` (beste cijfers), `eco-j4h6-abc-bezig-v1` (A of B die bezig is), `eco-j4h6-abc-c-v1` (C die bezig is), `eco-j4h6-abc-uitslag-v1` (laatste uitslag, ook na herladen via `#uitslag-A`). Geen bestaande sleutel of link veranderd. `tools/axecheck.js` test de nieuwe pagina mee.
- **Besluit 8**: versie C vraagt bij elk invulvak alleen het getal en de pagina kijkt zelf na, niet de AI. Dat wijkt af van besluit 8 (berekening en antwoord in één vak), maar past bij wat de docent hier vroeg: een schema en een emmer om in te vullen, met de uitwerking direct erbij.
- **Gecontroleerd**: drie keer door een aparte controle-agent die de bouw niet had gezien (inhoud tegen het boek, alle sommen nagerekend met Decimal, werking, toegankelijkheid, print). Ronde 1 vond onder meer: inleveren liep vast als een sleepvraag niet geopend was, de invulvakken van de emmer stonden er al vóór stap 1, getypte bedragen in C verdwenen bij Vorige, een lege schijf 3 kostte punten, Controleer zonder iets te doen gaf een gratis punt, de getallenlezer las "0.410" als 410. Alles opgelost. Ronde 2 vond nog: de klok telde een pauze mee, herladen op de uitslag gooide die weg, de getallenlezer las "300,=" en "4.046,88 → 4.046" niet, te weinig contrast bij de gekozen Goed/Fout-knop, en bij de heffingskortingen stond niet of Fatima onder anderhalf keer modaal verdient (de grens uit het boek). Ook opgelost. Ronde 3 vond geen fouten meer voor leerlingen; de laatste kleine punten (pauze met de iPad op slot, de kaart van C na het afronden, de tabvolgorde in de emmer, de vraagtekst van B27) zijn ook verwerkt.
- **Getest** (Chromium via Playwright, 375 en 820 px, licht en donker): A en B helemaal met alles goed (10,0), met fouten en lege antwoorden; C helemaal goed (100%) en met afrondfouten (halve punten); slepen met muis (ook meescrollen bij de rand) en tikken; herladen midden in A en in C; Stoppen en Ga verder; C dicht zonder 7 en open met `?docent=1`; printversies als PDF. axe op de keuzepagina, vragen, uitslag en alle stappen van C: 0 fouten. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad in Safari (vooral het slepen met de vinger), en het nakijken door de AI (de Worker was vanaf de testcomputer niet bereikbaar; dan kijkt de leerling de open vragen zelf na met vinkjes, en dat is wel getest).
- **Docent controleren**: of je de nakijkbladen voor leerlingen wilt laten zien (nu alleen met `?docent=1`); of de kaart ook bij "Alles samen" in het Oefenlab moet (nu alleen bij H6); of 1,4% fictief rendement en hele euro's voor box 3 bij de aangifte kloppen met hoe jij het uitlegt.

## 2026-12-17 · Poederrit 3D bij vier hoofdstukken, met vragen over die stof

- **Wat**: Poederrit 3D staat nu als game bij 2 mavo H3, 3 mavo SE 3.13 (H3), 4 mavo SE 2 (H5, H6 en H7 uit 3 mavo) en 3 havo/vwo H2. De vragen in het spel gaan over de stof van dat hoofdstuk. Wens van de docent.
- **3 havo/vwo**: de docent vroeg om H3. Op de site staat voor 3 havo/vwo alleen H2 "De rol van geld", dus het spel gebruikt de vragen van H2. Komt H3 erbij, voeg dan `j3vh3` toe aan `BANKEN` in `snowboard/bouw.py`.
- **Vragen**: `snowboard/bouw.py` maakt nu ook sets uit de vragenbanken (`economie/<map>/vragenbank.json`, alleen de meerkeuzevragen): `e2h3` (110 vragen, per paragraaf 3.1 t/m 3.4), `e3h3` (59, per paragraaf), `e4se2` (287, per hoofdstuk H5, H6, H7) en `e3vh2` (49, per paragraaf). Op het startscherm kies je bij "Vragen over" één paragraaf of hoofdstuk, of alles. Nog niet door de docent gecontroleerd.
- **Plekken**: een tegel Poederrit 3D bij de games van het Oefenlab van j2h3, j3h3, j4h5, j4h6, j3h7 en j3vh2 (`bouw-oefen.py`); een tegel in het leerlab van de SE-pagina's van 3 en 4 mavo (`labTegels` in `economie.js`); op de SE-pagina van 4 mavo SE 2 ook een tegel voor alle drie hoofdstukken samen. In de stap "Quiz en games" van de hoofdstukpagina staat "Nieuw: Poederrit 3D".
- **Link per hoofdstuk**: `?set=e4se2&h=H6` opent het spel met alleen de vragen van H6 al gekozen (`spel.js`). Bestaande links en sleutels niet veranderd. Versies `?v=20261217a`.
- **Getest** (Chromium met Playwright): alle zes oefenpagina's tonen de tegel en die opent de goede set; de SE-pagina's tonen de tegels; het spel laadt elke set, de keuze per paragraaf of hoofdstuk werkt en een vragenronde geeft vragen van het gekozen hoofdstuk met 4 opties. Tegel bekeken op 1280 px licht en 375 px donker. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad. **Docent controleren**: of de vragen in het spel goed zijn, en of 3 havo/vwo H2 klopt.

## 2026-12-16 · Poederrit 3D: alles in één vrije rit

- **Eén rit** (`snowboard/nieuw/`): de keuze tussen Vrije rit, Lawine en Slalom is weg, op het startscherm en op het klassenbord. Je rijdt altijd de vrije rit; de Super G en de lawine zitten erin. Wens van de docent.
- **Vragenronde**: na elke minuut vrij rijden staat het spel stil voor 5 meerkeuzevragen op een rij (toetsen 1 tot 4, Enter is verder). Elk goed antwoord geeft +10 seconden rijtijd en 300 punten, alle 5 goed nog +500. Onderaan staat hoeveel er goed waren en hoeveel tijd erbij kwam. Daarna rij je meteen verder. Hoe meer goed, hoe verder je komt.
- **Super G** (`js/bogen.js`, `js/spel.js`): een blauwe boog rechts naast de piste. Rij je erdoor, dan volgen 6 goed-of-fout-vragen. Bij elke vraag maak je een hockeystop, de klok staat stil en je leest de stelling (5 tot 8 seconden, met een aftelbalk; na 1,5 seconden mag je eerder door met spatie of omhoog vegen). Dan rij je links door Goed of rechts door Fout (Goed staat altijd links). Daarna een finishboog: 500 punten plus 250 per goed antwoord, 1000 extra bij 6 goed, en +10 seconden. Dit vervangt de slalom.
- **Lawine**: een grote oranje boog links. Rij je erdoor, dan komt de lawine 45 seconden achter je aan. Elke 10 seconden staat alles stil, de camera kijkt om naar de lawine en je kiest met grote knoppen Goed (links) of Fout (rechts), ook met ← en →. Goed: een volle boost en de lawine valt terug. Fout: hij komt dichterbij. Bovenin een achteruitkijkspiegel met de lawine en de afstand, en een klokje met hoe lang je nog moet volhouden. Ontsnapt: +1500 punten en +15 seconden. Ingehaald: −15 seconden en je rijdt verder.
- **Bogen**: het spel zet ze zelf neer, 190 tot 310 meter voor je, op een vrije plek (niet bij een schans, rail, lift, hut of andere boog). De eerste na 8 seconden rijden, daarna 20 seconden nadat je de vorige voorbij bent, om en om. Nooit tijdens een vragenronde of minigame. Staan de vragen uit, dan alleen de lawine. Komt er een boog aan, dan zegt een tip welke het is.
- **Sprongen 10% minder hoog**: elke sprong gaat met √0,9 van de snelheid omhoog (`FYS.hoogte` in `js/spel.js`).
- **Liftkabels**: je kunt op allebei de kabels grinden. Spring met een richting naar de andere kabel (Kabelsprong, 350 punten), zonder richting hup je op dezelfde kabel, de andere kant op spring je eraf. Op de iPad tik je links of rechts in beeld, of op je snowboarder voor een hup. Tijdens een kabelsprong blijf je in de richting van de kabel, zodat je hem altijd haalt.
- **Kleine dingen**: geen tip meer boven de vragenronde; op een telefoon valt het balkje naast de lawinetijd weg, zodat het niet over de munten heen valt.
- **Oude links**: `?modus=lawine` en `?modus=slalom` werken nog: die starten meteen de lawine of de Super G (niet in de klassenrit). De opslag `gv-poederrit2-v1` bewaart alleen nog het geluid; de sleutel is niet veranderd. De oude records voor lawine en slalom worden niet meer bijgewerkt.
- **Klassenrit**: het bord heeft geen ritkeuze meer en stuurt altijd `vrij`. De Worker is niet veranderd.
- **Getest** (Chromium met Playwright en swiftshader): vragenronde (spel staat stil, 5 vragen, 4 goed is +40 seconden, terug naar rijden), Super G (boog, 6 keer stoppen, lezen en kiezen, finish en bonus), lawine (boog, achtervolging, spiegel, een vraag met de knop en een met het toetsenbord, ontsnapt met +15 seconden), spronghoogte, 7 kabelsprongen achter elkaar plus hup en eraf, de oude links, de klassenrit van begin tot eind tegen de lokale Worker (`wrangler dev`), schermen op 375, 820 en 1280 px in licht en donker. Geen fouten in de console.
- **Niet getest**: op een echte iPad in Safari (tikken op de kabel, de knoppen Goed en Fout, hoe snel het loopt), en met een echte klas.
- **Docent controleren**: of 5 vragen na elke minuut goed voelt, of de bogen vaak genoeg komen (nu 20 seconden na de vorige), of 45 seconden lawine met een vraag per 10 seconden spannend genoeg is, en of de sprongen nu goed zijn.

## 2026-12-16 · Jaar 2 mavo H3 t/m H6: Mijn route

- **Wat**: de oefenomgevingen van H3, H4, H5 en H6 krijgen het tabblad Mijn route (zoals H1 en H2): een korte instaptoets en daarna vragen op jouw niveau per leerdoel, van één naar drie sterren.
- **Bron**: de vragenbanken van die hoofdstukken (`<map>/vragenbank.json`). Per onderwerp een leerdoel; 1 en 2 sterren zijn de meerkeuzevragen van dat niveau, 3 sterren de uitlegvragen met antwoordmodel. Rekenen zit niet in de route (dat oefen je in de Rekentrainer); heeft een leerdoel geen vraag van 3 sterren, dan krijg je die van 2 sterren.
- **Hoe**: `bouw_vb` in `economie/bouw-route.py`, daarna `bouw-oefen.py` voor j2h3 t/m j2h6. Geen nieuwe sleutels behalve wat route.js al per hoofdstuk gebruikt; geen links veranderd.
- **Getest** (Chrome via Playwright, 375 en 820 px, licht en donker): de route laadt in alle vier, de instaptoets start, geen horizontaal scrollen, geen JS-fouten. vragencheck, linkcheck en a11ycheck op 0.

## 2026-12-16 · Jaar 2 mavo: jaarpagina in de nieuwe opmaak, proefwerkweek met oefentoetsen rekenen, hoofdstuk 0 vernieuwd

- **Wat**: jaar 2 mavo krijgt dezelfde jaarpagina als jaar 3 mavo: Leren, Oefenen en Toetsen. Onder Toetsen staat de proefwerkweek. De proefwerkweekpagina is nu een toetspagina (zoals het eindexamen van jaar 4): per hoofdstuk leren en oefenen, drie oefentoetsen rekenen (1, 2 en 3 sterren), een toets op maat over H1 t/m H6, de formulekaart en het papieren werk van de oude pagina (oefenstof, nakijkblad, PowerPoint, Socrative). Hoofdstuk 0 rekenvaardigheden heeft nu dezelfde opmaak als in jaar 3: keuzehulp, formulekaart, instructiefilms en oefenstof.
- **Bron**: alleen wat op de oude pagina's stond (de formules, de films en de bestanden van de docent). De oefentoetsen rekenen kiest `economie/j2pw/bron/toetsen.py` uit de rekenvragen van de vragenbanken van H1 t/m H6 (12 onderwerpen per toets). Geen weging, duur of datum verzonnen: bij de toets staat alleen "Rekentoets" en "In de proefwerkweek".
- **Hoe**: `pta:1` bij jaar 2 mavo; `jaarPta` kent nu ook een niveau waar de toets een proefwerk is (`lab` in `SE`, dan "Toetsen" in plaats van "Schoolexamens"); `ptaFeiten` laat weg wat niet bekend is; de GL-versie van H1 staat niet dubbel bij Leren. Nieuw: `economie/j2h0/data.json`, `economie/j2pw/` en `CONFIG["j2pw"]` in `bouw-toets.py`. Een extra regel op een SE-pagina mag een eigen etiket hebben (vierde veld). Nieuwe sleutels: `eco-j2h0-v1`, `eco-j2pw-toets-v1`, `eco-maat-j2pw-v1`. Bestaande sleutels en links niet veranderd. Versie `?v=20261216a`.
- **Getest** (Chrome via Playwright, 375 px licht en 820 px donker): jaarpagina, Leren, Oefenen, de proefwerkweek, hoofdstuk 0, de oefentoetsen (start) en de toets op maat (starttoets klaargezet); geen horizontaal scrollen, geen JS-fouten. vragencheck, linkcheck en a11ycheck op 0.
- **Niet getest**: op een echte iPad. **Docent controleren**: klopt het dat de proefwerkweek alleen over rekenen gaat (zo heette de oude pagina)?

## 2026-12-16 · 2 mavo H1 GL-versie: AI-foto's

- **2 mavo H1 GL-versie** gebruikt nu ook de AI-foto's (`foto:1`): hero `j2h1/shoppen`, paragraafbeelden uit `j3h1` en `j3h2`. Geen Unsplash-foto's meer in de economiehoofdstukken.
- **Getest**: pagina lokaal geladen, alle 4 kaartbeelden en de hero laden.

## 2026-12-16 · 2 mavo H1: eigen AI-foto's

- **2 mavo H1** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j2h1/`: markt (weekmarkt), keuzes (bal of schoenen), geld (portemonnee), pinnen, boodschappen, kopen (boekwinkel), reviews en shoppen, in plaats van Unsplash-foto's. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 3 mavo H2: eigen AI-foto's

- **3 mavo H2** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h2/`: consument (koptelefoons vergelijken), winkel (advies), keurmerk, bon (ruilen), kapot (reparatie), sleutels, huizen, plantje en afval (scheiden), in plaats van Unsplash-foto's. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 3 mavo H1: eigen AI-foto's

- **3 mavo H1** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h1/`: welvaart (woonstraat), wensen (etalage), vlogger, reclamebord (stationsscherm), begroting (tiener met budget), spaarvarken, munten, prijzen (supermarkt) en eten (gezinsdiner), in plaats van de Unsplash-foto's met Amerikaanse belastingformulieren; ook 3 mavo H8 hulp vervangen door lokale technici bij een waterpomp. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 2 mavo H6: eigen AI-foto's

- **2 mavo H6** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j2h6/`: bestuur (gemeenteraad), lagen (polder met provinciale weg en dorp), gemeente (bibliotheek), zekerheid (thuiszorg), belasting (aangifte), btw (kassa), begroting (ministerie), saldo (weegschaal) en sectoren (basisschool). `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 2 mavo H5: eigen AI-foto's

- **2 mavo H5** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j2h5/`: markt (vrijmarkt op Koningsdag), vraag (rij voor een sneakerwinkel), prijs, bon, btw, marketing, nettowinst, omzet (bakker op zaterdag) en webwinkel. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 2 mavo H4: eigen AI-foto's

- **2 mavo H4** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j2h4/`: maken (meubelmaker), factoren (brouwerij), investeren (nieuwe oven), kolom (zagerij), kringloop (recycling), milieu, ondernemer (fietsenmaker), productiviteit (kaaslijn) en winst (vol terras). `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 2 mavo H3: eigen AI-foto's

- **2 mavo H3** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j2h3/`: werk (krantenwijk), contract, loon, ontslag, robot, sectoren (kas in het Westland), uitkering, veilig (steiger) en verdeling (villa naast flats). `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 3 mavo H8: eigen AI-foto's

- **3 mavo H8** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h8/`: grens (open grens met Duitsland), haven (Rotterdam), protectie (douane bij staal), europa (vlaggen in Brussel), euro, handel (bloemen in een vrachtvliegtuig), welvaart (koffieboer), hulp (waterpomp) en wereld (containerschip). `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · 3 mavo H7: eigen AI-foto's

- **3 mavo H7** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h7/`: bestuur (Den Haag), overheid (balie in het gemeentehuis), gemeente, zekerheid (AOW-brief), uitkering, sectoren (politie, brandweer, zorg), sturen (subsidie zonnepanelen), tanken (accijns) en begroting. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · Klassenrit: "1 speler doet mee"

- **Bord** (`snowboard/nieuw/klas.html`, `js/bord.js`): bij één leerling stond er "1 speler doen mee". Nu "1 speler doet mee", en vanaf twee "spelers doen mee". Gevonden bij de controle op de echte server na het live zetten van PR 139.
- **Getest**: de echte klassenrit op de live site met de server `poederrit-klas` (kamer maken, meedoen met een bijnaam, rit starten en stoppen) werkt. De tekst zelf getest in Chromium via Playwright met 0, 1 en 2 nep-leerlingen.

## 2026-12-16 · 3 mavo H6: eigen AI-foto's

- **3 mavo H6** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h6/`: productie (fietsfabriek), keten (melk van boer naar tankwagen), winst, markt, kosten, aandeel, machine, mvo en prijs. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: elk beeld dat het hoofdstuk, oefen.html en toets.html gebruiken bestaat; beelden zelf bekeken.

## 2026-12-16 · Poederrit 3D: verbeteringen na de speeltest

Joost (15 dec): "zet hier als alles af is een agent aan het werk die het spel gaat spelen en daar alle fouten uit haalt en inspiratie opdoet om het spel te verbeteren". Een speel-agent (Claude Sonnet) heeft de proefversie anderhalf uur gespeeld met automatische rijders: ruim 65 goed-of-fout-poorten, 11 slaloms, de lawine, de hele winkel, alle schermen op 375, 820, 1180 en 1280 px. Geen JS-fouten gevonden. Wat hij wel vond, is opgelost:

- **Slalom was alleen te halen voor een perfecte rijder.** Een slordige automatische rijder haalde de finish nooit, ook niet met 6 goed. Nu: 16 poorten in plaats van 20, de poorten 10 meter breed in plaats van 9, minder ver om en om (6 meter in plaats van 8), 6 seconden per goed antwoord in plaats van 5, een gemiste poort kost 1 seconde in plaats van 2. Opnieuw gemeten: de slordige rijder haalt met 6 goed de finish met 16 tot 22 seconden over, met 3 goed net, met 0 goed niet. Het tijdscherm belooft niet meer dat je de finish "makkelijk" haalt.
- **De lawine haalde een snelle rijder nooit in, ook niet met alleen foute antwoorden.** Nu gaat hij minstens zo hard als jij gemiddeld rijdt (de laatste paar seconden), plus 2,5%. Opnieuw gemeten: met alleen goede antwoorden blijft hij 75 tot 115 meter achter je; met foute antwoorden kwam hij binnen 80 seconden tot 17 meter.
- **Enter op het startscherm** start de rit nu ook als je net een hoofdstuk, een rit of een schakelaar hebt aangeklikt.
- **De melding midden in beeld** ("Fout", "Goed!", "Poort gemist") heeft een donkere rand om de letters: op een rode poort of witte sneeuw was hij soms niet te lezen.
- **"Goed gekozen!"** als je terecht door Fout rijdt (het antwoord klopte niet). Bij een goed antwoord dat klopt staat er nu "Dit antwoord klopt." Zwakke lezers dachten bij "Goed!" met een doorgestreept antwoord dat ze fout zaten.
- **Knoppen tijdens de rit** (Links, Rechts, Spring, Flip, Indy, Method, Boost): de naam voor de schermlezer begint nu met wat er op de knop staat (axe: label-content-name-mismatch).
- **Winkel**: bij Helm en Bril zoomt de camera in op het hoofd, van voren, zodat je ziet wat je koopt. Het gouden board ziet er nu goud uit (was donker olijfgroen), de regenboogbril heeft echte regenboogkleuren (was bleekblauw). Escape sluit de winkel; de focus gaat terug naar de winkelknop.
- **Teksten**: "Zo speel je" is van 12 lange punten naar 8 korte gegaan (sturen, springen, vragen, tijd, munten, slalom, lawine, tricks); hoe je tricks doet staat nu bij Tricks. De getallen in de uitleg komen uit de instellingen van het spel, zodat ze altijd kloppen. De uitleg over kennisspullen in de winkel is korter en duidelijker.
- **Niet veranderd** (klein, of eerst in de klas bekijken): de vraagkaart kan op de laptop soms een poort ver weg bedekken; een rit korter dan een halve minuut telt als 0 minuten in de voortgangscode; "3/5 vragen goed" telt gemiste poorten mee; "Stop de rit" vraagt niet of je het zeker weet.
- **Ideeën van de speel-agent** (niet gebouwd): sneller een volgende vraag als je er 3 op rij goed hebt; extra munten als je een vraag die eerder fout ging nu goed hebt; per hoofdstuk op het startscherm zien hoe ver je bent; goed-of-fout-vlaggen in de slalom zelf.
- **Getest** (Chromium met swiftshader via Playwright): de slalom met een foutloze en een slordige automatische rijder bij 0, 3 en 6 goed; de lawine met alleen goede en alleen foute antwoorden; de winkel per tabblad op 375, 820 en 1280 px; alle bestaande tests opnieuw.
- **Niet getest**: op een echte iPad, met echte leerlingen (zijn slalom en lawine nu goed van moeilijkheid?).

## 2026-12-16 · 3 mavo H5: eigen AI-foto's

- **3 mavo H5** heeft nu eigen AI-foto's uit Gemini in `economie/img/foto/j3h5/`: werk (scholier met bijbaan in de supermarkt), loon (loonstrook met "Brutoloon" en "Nettoloon"), cao, bedrijf, sectoren, markt (banenbeurs), flex, uwv (zonder logo) en robot. `foto:1` in RIJK, nieuwe alt-tekst, hero in oefen- en toetspagina.
- **Getest**: alle beelden laden op de hoofdstukpagina, een paragraafpagina en oefen.html; opschriften op de loonstrook uitvergroot nagekeken.

## 2026-12-15 · Poederrit 3D: winkel met kennisbeloning

Joost (15 dec) over "Winkel met kennisbeloning. Gewone spullen koop je met munten. Het gouden board of de vlammenhelm krijg je alleen als je een hoofdstuk beheerst": "vet idee!". Eerder die dag: "munten verzamelen en zelf jas, helm, snowboard kiezen". Alleen in de proefversie `snowboard/nieuw/`.

- **Munten verdienen**: na elke rit gaan je opgepakte munten naar je beurs, plus 5 munten voor elk goed antwoord (poorten en slalomvragen). Op het eindscherm staat hoeveel erbij kwam en hoeveel je nu hebt, met een knop "Naar de winkel".
- **De winkel** (`js/winkel.js`, knop "Winkel" onder "Start de rit"): vier tabbladen (Jas, Helm, Bril, Board) met 22 spullen. Tik op iets en je snowboarder draagt het meteen, zodat je kunt kijken; kopen of aanzetten met de knop eronder. Wat je niet koopt, gaat weer uit als je teruggaat. Op een breed scherm staat de winkel rechts en je snowboarder links ernaast, op een iPad of telefoon staat de winkel onderin en je snowboarder erboven; de camera draait langzaam om hem heen (stil bij "minder beweging"). Prijzen: jassen 80 tot 150 munten, helmen 60, brillen 30, boards 150 tot 200.
- **Kennisbeloning**: vier spullen koop je niet. Die krijg je als je hoofdstukken beheerst: Vlammenhelm (1 hoofdstuk), Gouden board (2), Regenboogbril (3), Kampioensjas (4). Een hoofdstuk beheers je als 80% van de vragen de laatste keer goed was; alle vakken tellen samen. Onderin de winkel staat per hoofdstuk van de gekozen set een balk ("12 van 27"). Een beheerst hoofdstuk blijft beheerst. Haal je een nieuw hoofdstuk, dan staat dat met een ster op het eindscherm, met wat er nu vrij is in de winkel.
- **De snowboarder** (`js/rijder.js`): de nek kleurt mee met de jas, nieuwe helm met vlammen (eigen getekende textuur), gouden board (metaal), regenboogbril (sterke regenboogglans), nieuw board "Bos" in de kleuren van de site.
- **Opslag**: nieuwe sleutel `gv-poederrit2-winkel-v1` (munten, gekochte spullen, wat je draagt, beheerste hoofdstukken). Bestaande sleutels zijn niet veranderd.
- **Getest** (Chromium met swiftshader via Playwright, `?test=1`) op 375 px (licht), 820 px (donker) en 1280 px (licht): winkel openen, voorbeeld bekijken, kopen (munten eraf, bewaard in de opslag), te weinig munten, kennisspul op slot, terug (voorbeeld gaat uit, gekochte jas blijft), pijltjestoetsen tussen de tabbladen, een rit met munten en goede antwoorden, eindscherm met munten en "Je beheerst nu H1!", vanaf het eindscherm naar de winkel (snowboarder weer bovenaan), vlammenhelm pakken. axe 0 fouten op alle schermen, geen horizontaal scrollen, geen JS-fouten. Beelden bekeken op 375, 740 (telefoon dwars), 820, 1180 en 1280 px: je snowboarder past helemaal in het vrije deel van het scherm.
- **Gevonden en opgelost tijdens het testen**: een haakje te veel in `js/rijder.js` (de controle met `node --check` zag het niet, nu gecontroleerd als module); de regenboogbril gebruikte een oude instelling van Three.js; op de telefoon viel het hoofd van je snowboarder boven het beeld weg (de camera past de afstand nu aan het vrije deel aan).
- **Niet getest**: op een echte iPad in Safari, en hoe snel leerlingen in een echte les munten verdienen.
- **Docent controleren**: zijn de prijzen goed (naar schatting 2 ritten voor een jas)? Is 80% van een hoofdstuk de goede grens voor de kennisspullen?

## 2026-12-15 · Poederrit 3D: slalom met vragen vooraf

Joost (15 dec): "Slalomrace: eerst vragen, hoe meer goed hoe meer seconden voor de slalom", en later: "doe dit als extra.. de leerlingen kunnen dit kiezen! als zij willen." Alleen in de proefversie `snowboard/nieuw/`.

- **Derde rit "Slalom"** naast Vrije rit en Lawine. De ritkeuze op het startscherm is nu drie tegels (icoon en naam) met één regel uitleg eronder die meeverandert. `?modus=slalom` kiest hem voor één keer; de keuze wordt onthouden in `gv-poederrit2-v1`.
- **Eerst 6 vragen** (meerkeuze, één tegelijk, zelfde scherm als vroeger in de berghut, kop "Slalom · vraag 1 van 6"). Elk goed antwoord: "+6 seconden voor de slalom". Fout: het juiste antwoord en de uitleg, zoals bij alle meerkeuzevragen. De antwoorden tellen mee in de voortgangscode.
- **Daarna een scherm met je tijd**: "4 van de 6 goed", een groot getal dat optelt (30 seconden + 6 per goed antwoord, dus 30 tot 66) en "Start de slalom" (Enter op de laptop).
- **De baan** (`js/slalom.js`): 16 poorten van 10 meter breed, om en om 6 meter links en rechts van het midden van de piste, ongeveer 38 meter uit elkaar. Een poort is twee vlaggen tussen paaltjes (rood, blauw, rood …) met een gekleurde streep op de sneeuw en een munt in het midden. De volgende poort licht zacht op. Onderaan een teal opblaasboog met een groen FINISH-bord en een geblokte lijn. Op de baan staan geen schansen, rails, rotsen of klokjes; bomen bij de poorten worden weggehaald; een poort komt nooit op een drop.
- **Punten en tijd**: door een poort +150 punten en een toon die bij elke poort op rij hoger wordt; bij 5, 10 en 15 op rij een melding. Een poort gemist: 1 seconde eraf. Bij de finish +1000 en +50 per seconde die over is, confetti. Bovenin onder de klok staat "⚑ 7 / 16". Is de tijd op voor de finish, dan is de rit klaar met de punten van de poorten. Record per set in de nieuwe sleutel `gv-poederrit2-slalom-v1`. Op het eindscherm: poorten, vragen goed en tijd over.
- **Afstelling** (na de speeltest, zie hieronder): een foutloze rit (automatische rijder) duurt ongeveer 32 seconden. Een slordige automatische rijder (stuurt te laat en mist poorten) haalt met 6 goed (66 s) de finish met 16 tot 22 seconden over, met 3 goed (48 s) net, met 0 goed (30 s) niet. Een foutloze rijder met 0 goed haalt hem ook net niet. Instellingen staan bovenin `js/spel.js` (`slalom…`).
- **Ook verbeterd**: de toetshint "Enter" op de groene knoppen haalt nu contrast 4,5:1 (laptop); op een smalle telefoon staat de score zonder het woord "punten", zodat hij niet onder de klok schuift; de tip "Daar is een schans" komt niet tijdens de slalom.
- **Techniek**: alle modules en de CSS van `snowboard/nieuw/` hebben versie `?v=20261215d`. `js/dingen.js` kan het midden van de piste vrijhouden (`nieuw(zaad, slalomTot)`).
- **Getest** (Chromium met swiftshader via Playwright, `?test=1`): de hele slalom met een automatische rijder (alle poorten, finish, eindscherm, record), een poort missen (melding), tijd op voor de finish, pauze en stoppen, "Nog een rit" begint weer met 6 vragen, wisselen tussen de drie ritten op het startscherm (baan erbij en weer weg), de vrije rit en de lawine werken nog. Beelden bekeken van de poorten, de finishboog en alle schermen op 375 px (licht), 820 px (donker) en 1280 px (licht en donker): geen horizontaal scrollen, geen JS-fouten, axe 0 fouten.
- **Niet getest**: op een echte iPad in Safari (lukt het sturen door de poorten met de vinger?), geluid op een echt apparaat.
- **Docent controleren**: is de slalom te makkelijk of te moeilijk? Zijn 6 vragen en 6 seconden per goed antwoord goed zo?

## 2026-12-15 · Poederrit 3D: lawine-rit en klassenrit met live stand op het bord

Joost (15 dec): de lawine "heel vet! doen! maar dan moet je wel echt je best doen met de grafics", en de klassenrit: meerdere leerlingen tegelijk, de docent zet het aan, de stand live op het bord, "DAN KAN IK DIT TIJDENS DE LES DOEN". Alleen in de proefversie `snowboard/nieuw/`; de gewone versie in `snowboard/` blijft zoals hij is.

- **Lawine-rit** (`js/lawine.js`): op het startscherm kies je "Vrije rit" (de tijdklok) of "Lawine". De keuze wordt onthouden in `gv-poederrit2-v1`; `?modus=lawine` kiest hem voor één keer. Bij Lawine kijkt de camera eerst om: 175 meter achter je breekt de sneeuw los. Bovenin staat hoe ver hij achter je is. Goed antwoord bij een poort: hij valt 22 meter terug. Een klokje: 15 meter. Fout: hij komt 24 meter dichterbij en de camera kijkt even om. Hij gaat langzaam harder (van 19 naar 26 m/s in 2,5 minuut) en haalt snel in als je meer dan 95 meter voor ligt. Haalt hij je in, dan is de rit voorbij. Record in meters per set in de nieuwe sleutel `gv-poederrit2-lawine-v1`. Eigen geluid (rommelen en kraken, Web Audio).
- **Hoe de lawine eruitziet**: een wolk van een paar honderd zachte pluimen met een eigen "bloemkool"-textuur (licht van de zon, schaduw aan de onderkant, van achter naar voor getekend): een overhangende kop, een donkere voet en een hoge stuifwolk erboven. Pluimen vlak voor de camera vervagen, zodat je nooit door een plaatje heen kijkt. Komt hij dichtbij, dan wordt het zonlicht vaal, de nevel dikker en stuift er sneeuw langs je heen. Eerdere proeven met losse brokken zagen eruit als kristallen en bellen en zijn eruit gehaald. Bij beeldkwaliteit laag minder pluimen.
- **Klassenrit** (`klas.html`, `bord.css`, `js/bord.js`, `js/klasrit.js`, `js/klas.js`, `js/qr.js`): de docent opent `snowboard/nieuw/klas.html` op het digibord en kiest set, rit (vrij of lawine) en duur (3, 5 of 8 minuten). Het bord toont een code van 4 tekens en een QR-code (zelf geschreven, geen bibliotheek). Leerlingen kiezen in het spel "Klassenrit", typen de code en een bijnaam (of scannen de QR-code) en zien "Wacht op je docent". De docent ziet de namen binnenkomen en kan iemand weghalen. Start: 6 seconden aftellen op het bord en op elke iPad, daarna rijdt iedereen tegelijk. Het bord toont de klok, een live stand die meeschuift (goud, zilver, brons) en hoeveel vragen de klas samen goed heeft. Is een rit voorbij en loopt de klassenrit nog, dan start na 5 seconden vanzelf een nieuwe rit; de punten tellen op. Aan het eind een podium en de hele uitslag op het bord, en op de iPad "Je werd 2e van 24" met punten en vragen goed. "Nog een ronde" houdt dezelfde leerlingen vast. Herladen of even geen wifi: de leerling komt terug met zijn stand.
- **Server** (`snowboard/klas-server/`, besluit 10): Cloudflare Worker `poederrit-klas` met één Durable Object per kamer (WebSockets, slaapt als er niets gebeurt). Alleen de site zelf, meneerboersen.nl en localhost mogen verbinden. Hooguit 45 leerlingen per kamer, scheldwoorden in een bijnaam worden "Speler", dubbele namen krijgen een nummer, onmogelijke scores worden afgekapt. Een kamer wordt na 4 uur gewist. Cloudflare zet de Worker vanzelf online bij een merge naar `main` die deze map verandert (Workers Builds). Opslag in de browser alleen voor de les (sessionStorage): `gv-poederrit2-klas-v1` en `gv-poederrit2-bord-v1`. Nieuwe deep links: `index.html?klas=CODE`, en voor testen `?klasserver=http://localhost:8787` (alleen localhost).
- **Techniek**: alle modules en de CSS van `snowboard/nieuw/` hebben versie `?v=20261215c`. `tools/axecheck.js` test nu ook `snowboard/nieuw/klas.html`. `CLAUDE.md`, `docs/OVERZICHT.md` (6.8) en `docs/besluiten.md` (besluit 10) bijgewerkt.
- **Getest** (Chromium via Playwright, de server lokaal met `wrangler dev`): de server los (kamer maken, andere website geweigerd, bijnamen opgeschoond, dubbele naam krijgt een nummer, verkeerde bordsleutel geweigerd, aftellen, te hoge scores afgekapt, weghalen en niet terug kunnen, terugkomen na een verbroken verbinding, stoppen, onbekende code). De hele klassenrit met een bord en twee leerlingen: meedoen via de QR-link, wachten, aftellen, samen starten, de live stand wisselt om, een rit is voorbij en na 5 seconden rijdt de leerling vanzelf verder met opgetelde punten, stoppen, podium, uitslag op de iPad, nog een ronde, iemand weghalen. Geen JS-fouten. Het bord met 26 leerlingen op 375 px (licht en donker), 820 px (donker), 1280 px (licht) en 1920 px (donker): geen horizontaal scrollen. axe op het bord en op de klassenrit-schermen van het spel (375 px licht, 820 px donker): 0 fouten. De lawine bekeken op beelden bij de start en op 45, 35, 23, 14 en 7 meter. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Gevonden en opgelost tijdens het testen**: afgekapte scores werden kommagetallen (nu altijd hele getallen, ook op het bord); op een smal scherm viel de ranglijst rechts weg; de cijfers op het bord staan nu in Inter (de 4 van Fraunces is van ver slecht te lezen); kleine teal tekst en de grote knoppen in donker haalden geen contrast 4,5:1 (nu donkerder teal en mint).
- **Niet getest**: op echte iPads in Safari met een hele klas (snelheid van de lawine op een iPad, 25 leerlingen tegelijk op het schoolnetwerk), de echte server op Cloudflare (die komt pas bij de merge online; daarna kijk ik of hij antwoordt), geluid op een echt apparaat.
- **Docent controleren**: werkt de klassenrit in een les (code en QR op het digibord, meedoen op de iPads)? Is de lawine spannend genoeg, of te snel of te langzaam? Zijn 3, 5 en 8 minuten goede duren?

## 2026-12-15 · Poederrit 3D leerzaam: goed-of-fout-poorten, tijdklok met klokjes, voortgangscode

Joost (15 dec): de 3D-game is "briljant", maar er moet een leerelement in, de leerlingen zijn "redelijk snel af" en "de bedoeling is juist dat zij zoveel mogelijk gamen en zoveel mogelijk vragen kunnen maken". Alleen in de proefversie `snowboard/nieuw/`; de gewone versie in `snowboard/` blijft zoals hij is.

- **Goed-of-fout-poorten** (`js/poorten.js`, `js/vragenrij.js`): na een paar seconden rijden komt bovenin een kaart met een vraag en één antwoord ("Goed of fout?"). Daarna staan er twee opblaasbogen op je pad, groen ✓ GOED en rood ✗ FOUT, met een rond bord erboven. Rijd door de juiste: +10 seconden, +300 punten, een boost en confetti. Fout of gemist: geen straf, de kaart zegt "Deze vraag komt later nog een keer" en de vraag komt na drie andere vragen terug. Het juiste antwoord staat er dan niet bij (Joost: "dit hoeft niet"). Heb je een fout antwoord terecht afgekeurd, dan wordt het doorgestreept. De poort komt 50 tot 110 meter voor je (afhankelijk van je snelheid), op een vrije plek langs je valrichting: niet op een schans, rail, drop, rots of hut; bomen eromheen worden weggehaald. De poorten vervangen de stop in de berghut (meerkeuze blijft in de code voor de slalom).
- **Tijdklok in plaats van energie**: je begint met 1:30 en de tijd loopt af (maximaal 4:00). Extra tijd: goed antwoord +10 s, klokjes onderweg +5 s (elke 200 tot 300 meter langs de piste, op het eind van muntsporen in het bos en soms in de boog boven een schans), staan de vragen uit, dan geeft elke berghut +20 s. Vallen kost 3 s, een tak raken 2 s. De laatste 5 seconden tikt de klok. "De tijd is op" als de klok op 0 staat.
- **Voortgangscode** (`js/code.js`): op het eindscherm "Mijn voortgangscode" met kopieerknop. Per set en per dag: minuten gereden en per hoofdstuk hoeveel poortvragen goed waren, bijvoorbeeld `PR-G1-261215-14-12.15-8.9-0.0-3.4-K7`. Geen naam erin. Nieuwe sleutel `gv-poederrit2-code-v1` (40 dagen bewaard). De docent leest de codes met `tools/voortgang-lezen.html` (nu ook `PR-`: per code en een samenvatting per set met het zwakste hoofdstuk bovenaan).
- **Opdracht** "Geef 6 goede antwoorden op rij" vervangt "foutloos door een berghut". Gemist telt niet als fout, maar breekt wel de reeks.
- **Techniek**: `js/motor.js` opnieuw gebundeld (extra onderdelen van Three.js voor de bogen en klokjes, zie `js/motor-bron.txt`). Alle modules en de CSS hebben nu dezelfde versie `?v=20261215b`, ook in de imports, zodat iPads geen oude losse bestanden mengen.
- **Getest** (Chromium met swiftshader via Playwright, `?test=1`): poort goed (kaart "Goed!", +10 s), poort fout ("Fout", geen tijd erbij), poort gemist ("Gemist"), beide vragen staan in de terugkomrij; klokje pakken (+5 s, melding); eindscherm met code en kopieerknop; de code gelezen in `tools/voortgang-lezen.html` (een code met typefout wordt geweigerd). Schermen op 375 px (aanraken), 820 px donker (aanraken) en 1280 px: geen horizontaal scrollen, geen JS-fouten. vragencheck, linkcheck, a11ycheck en axecheck op 0.
- **Niet getest**: op een echte iPad in Safari (snelheid met de bogen en confetti erbij), geluid op een echt apparaat.
- **Docent controleren**: is 1:30 start en +10 s per goed antwoord goed zo? Zijn de poorten goed te lezen op het digibord en de iPad? Lukt het om in een les codes in te leveren en te lezen?

## 2026-12-15 · 2 mavo H5 en H6: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren

- **2 mavo H5** `economie/j2h5/vragenbank.json` (104 vragen, 8 onderwerpen die met "m" beginnen), bron `economie/j2h5/bron/vragen.py`: vraag en aanbod, invloed en de vier P's, groothandel en webwinkel, brutowinstopslag, btw, consumentenprijs en terugrekenen, omzet, bruto- en nettowinst. Sterrentoetsen van 19, 32 en 36 punten.
- **2 mavo H6** `economie/j2h6/vragenbank.json` (78 vragen, 7 onderwerpen die met "o" beginnen), bron `economie/j2h6/bron/vragen.py`: gemeente, provincie en Rijk, collectieve sector, sociale zekerheid, belastingen en subsidie, btw, de rijksbegroting, saldo en miljarden. Sterrentoetsen van 32, 19 en 30 punten.
- Deze hoofdstukken hebben weinig onderwerpen. Daarom kan `maak(..., minimum=12)` een tweede vraag per onderwerp in een sterrentoets zetten (`vragenbank.py`, `bankhulp.py`). Zonder `minimum` blijft alles zoals het was: de sterrentoetsen van de andere hoofdstukken zijn niet veranderd.
- 2 mavo H3 en H4: bij rekenvragen met "rond af" is nu alleen het afgeronde antwoord goed, zoals bij H1.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser de 1-ster toets van H5 ingeleverd (375 px, licht), de 2-ster toets van H6 ingeleverd en een toets op maat van H6 gemaakt (820 px, donker).
- **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.

## 2026-12-15 · 2 mavo H3 en H4: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren

- **2 mavo H3** `economie/j2h3/vragenbank.json` (149 vragen, 13 onderwerpen die met "h" beginnen), bron `economie/j2h3/bron/vragen.py`: de quizvragen van de lesapp plus nieuwe opgaven over werkgever en werknemer, de arbeidsovereenkomst, de cao, bruto- en nettoloon, soorten banen, sectoren en arbeidsverdeling, diagrammen, het minimum(jeugd)loon, de Arbowet en Arbeidstijdenwet, technologie, ontslag, werkloosheid en de WW. Sterrentoetsen van 30, 35 en 33 punten.
- **2 mavo H4** `economie/j2h4/vragenbank.json` (134 vragen, 11 onderwerpen die met "p" beginnen), bron `economie/j2h4/bron/vragen.py`: bedrijfskolom, toegevoegde waarde, productiefactoren, kostprijs, milieu en kringloopeconomie, afschrijving, mechanisering tot robotisering, arbeidsproductiviteit, arbeids- en kapitaalintensief, omzet en winst. Sterrentoetsen van 26, 29 en 33 punten.
- `bron/toetsen.py` van beide hoofdstukken roept nu ook `sterren()` aan; oefentoets A blijft staan. Andere situaties en getallen dan oefentoets A.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser de 2-ster toets van H3 ingeleverd (375 px, donker), de 3-ster toets van H4 ingeleverd en de toets op maat van H4 met het advies na die toets (820 px, licht).
- **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.

## 2026-12-15 · 2 mavo H1 en H2: vragenbank en toets op maat; H1 ook oefentoetsen van 1, 2 en 3 sterren

- **2 mavo H1** `economie/j2h1/vragenbank.json` (174 vragen, 16 onderwerpen die met "e" beginnen), bron `economie/j2h1/bron/vragen.py`: de 132 quizvragen van de lesapp (zonder 3) plus nieuwe opgaven over schaarste, goederen en diensten, afronden, week- en maandloon, ruil, chartaal en giraal geld, saldo, behoeften, zelfvoorziening, procenten, productinformatie, garantie, de Warenwet en het gewogen gemiddelde. Andere situaties en getallen dan oefentoets versie A en B.
- **Nieuw** `economie/j2h1/bron/toetsen.py`: laat versie A en B in `toetsen.json` precies staan (gecontroleerd) en zet de sterrentoetsen t3, t4 en t5 ervoor (25, 51 en 39 punten).
- **2 mavo H2** `economie/j2h2/vragenbank.json` (152 vragen, 14 onderwerpen die met "f" beginnen), bron `economie/j2h2/bron/vragen.py`. Dit hoofdstuk had de sterrentoetsen al (de Word-toetsen van de docent); er komt alleen de toets op maat bij. De zes grove onderwerpen van die toetsen zijn in `bouw-toets.py` gekoppeld aan de fijne onderwerpen van de bank.
- **Hersteld** in de toets op maat (alle hoofdstukken): kwam een onderwerp uit een kant-en-klare toets niet in de vragenbank voor, dan stond er "alles ging goed", ook bij 0 punten. Nu staat er wat je nog moet oefenen.
- `bankhulp.py`: `quiz()` leest ook de quiz van een oude lesapp in `apps/`; nieuw `strikt()` voor afrondvragen (alleen het precies afgeronde antwoord is goed); `maak(..., sterren=False)` voor een hoofdstuk dat al sterrentoetsen heeft.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser de 3-ster toets van 2 mavo H1 ingeleverd (820 px, licht), de toets op maat van H1 (375 px, donker) en van H2 met een toets klaargezet en gestart (375 px licht, 820 px donker), en het advies na een 1-ster toets van H2.
- **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.

## 2026-12-15 · 3 havo/vwo H2: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren; indeelvragen zonder één-op-één

- **Vragenbank** `economie/j3vh2/vragenbank.json` (78 vragen, 10 onderwerpen die met "v" beginnen), bron `economie/j3vh2/bron/vragen.py`: de 49 quizvragen plus nieuwe opgaven over ruil, de geschiedenis van het geld, geldfuncties, geldhoeveelheid, intrinsieke waarde, eisen aan geld, inflatie, koopkracht (NIC, PIC, RIC), indexcijfers en reële rente. Andere situaties en getallen dan oefentoets A en B.
- **Nieuw** `economie/j3vh2/bron/toetsen.py`: laat oefentoets A en B in `toetsen.json` precies staan (gecontroleerd) en zet de sterrentoetsen t3, t4 en t5 ervoor (21, 26 en 29 punten). Toets op maat onder `toets.html#maat`.
- **Regel van de docent** ("nooit één situatie per categorie"): vijf indeelvragen hadden precies één situatie per categorie, zodat je de laatste kon wegstrepen. Nu krijgt minstens één categorie twee situaties: 3 mavo H1 (marketingmix), 4 mavo H1 (marketingmix), H2 (kredietvormen), H4 (ondernemingsvormen) en H7 (protectie). Een controle over alle vragenbanken vindt er geen meer.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser de 1-ster toets van 3 havo/vwo H2 ingeleverd met "Waar sta je?" en de toets op maat (375 px, donker). Nergens horizontaal scrollen.
- **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.

## 2026-12-15 · 3 mavo H1, H2 en H4: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren

- **Vragenbanken** met bron `economie/<map>/bron/vragen.py` (via `bankhulp.py`): de quizvragen van de oefenomgeving plus nieuwe goed-of-fout-, indeel-, uitleg- en rekenopgaven, met andere situaties en getallen dan oefentoets A.
  - **H1** `economie/j3h1/vragenbank.json`: 103 vragen, 15 onderwerpen die met "b" beginnen (behoeften, schaarste, welvaart, procenten en korting, beïnvloeding, marketingmix, reclame en merken, begroting, inkomen, uitgaven, week en maand, koopkracht, indexcijfers, procentuele verandering).
  - **H2** `economie/j3h2/vragenbank.json`: 94 vragen, 14 onderwerpen die met "c" beginnen (consumentenorganisaties, keurmerken, prijs per 100 gram, garantie, wetten, bedenktijd, huren, huurtoeslag, een huis kopen, kosten koper en ozb, milieu, energielabel, maatschappelijke kosten, energie besparen).
  - **H4** `economie/j3h4/vragenbank.json`: 77 vragen, 11 onderwerpen die met "z" beginnen (premie en polis, risico en AVP, verzekeringskosten, inboedel en opstal, kans op schade, onderverzekerd, WA en casco, bonus-malusladder, zorgverzekering, solidariteit, zorgkosten). De ladder is dezelfde voorbeeldladder als in `reken.js`.
- **Sterrentoetsen** t2, t3 en t4 naast oefentoets A (H1: 28, 42 en 37 punten; H2: 22, 34 en 35 punten; H4: 19, 26 en 29 punten); toets op maat onder `toets.html#maat`; kaart in de oefenomgeving.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser per hoofdstuk een sterrentoets ingeleverd met "Waar sta je?" (H1 3 sterren op 820 px donker, H2 1 ster op 375 px licht, H4 2 sterren op 820 px donker, met de tabellen van fietspremie en bonus-malusladder), en de toets op maat van H1 op 375 px. Nergens horizontaal scrollen.
- **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.
## 2026-12-15 · Economie 3 mavo H4 "Ben je verzekerd?": eigen fotobeelden uit Gemini

Acht AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j3h4/`: verzekeren (hero: gezin onder één paraplu in de regen), polis (een "Polis" tekenen aan de keukentafel), inboedel (lekkage in de woonkamer), opstal (dakdekker herstelt stormschade), auto (twee bestuurders na een blikschade, zonder kentekens), ladder (schadevrij rijden over een dijk), zorg (verpleegkundige met een patiënt in een rolstoel) en samen (wachtkamer van de huisarts met mensen van alle leeftijden). Het eerste autobeeld had een spelfout in het opschrift; vervangen door een beeld zonder tekst. `foto:1` in RIJK; oefentoets-hero `j3h4/verzekeren`.

## 2026-12-15 · Economie 4 mavo H2 "Geld moet rollen": eigen fotobeelden uit Gemini

Negen AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j4h2/`: geld (hero: drukke winkelstraat op zaterdag), budget (budgetplan met "Inkomsten" en "Uitgaven"), uitgeven (boodschappen, vaste lasten en een nieuwe fiets in de gang), sparen (munten in een pot onder een foto van een scooter), beleggen (koersgrafiek op een groot scherm), lenen (autolening, klembord "Lening"), hypotheek (stel met de sleutels, bord "Verkocht"), betalen (contant en met de telefoon op de markt) en kringloop (fabrieksarbeider loopt na het werk de bakker in). `foto:1` in RIJK; oefentoets-hero `j4h2/geld`.

## 2026-12-15 · Economie 4 mavo H1 "Verdien je genoeg?": eigen fotobeelden uit Gemini

Acht AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j4h1/`, in plaats van de Unsplash-foto's: inkomen (hero: loonstrook en bank-app aan de keukentafel), besteden (twee vrienden kiezen kleding), munten (sociale huurwoning, rijtjeshuis en villa naast elkaar), loonstrook (rekenen met een "Loonstrook"), welvaart (Amsterdamse grachten), samen (samen eten in de tuin), prijzen (klant kijkt fronsend naar een prijskaartje) en boodschappen (volle mand op de band). `foto:1` in RIJK; oefentoets-hero en de hero van SE 1 (`foto:"j4h1/inkomen"`) gebruiken het nieuwe beeld.

## 2026-12-15 · Economie 4 mavo H8 "Welvaart wereldwijd": eigen fotobeelden uit Gemini

Negen AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j4h8/`: welvaart (hero: schoolmeisje op weg naar een nieuwe school), verdeling (luxe flats naast een dichte arme wijk), cirkel (boer met alleen een schoffel op droge grond), monocultuur (eindeloze bananenplantage), ruilvoet (pakhuis vol koffiezakken met één geïmporteerde tractor), noodhulp (hulpgoederen na een overstroming), krediet (kleermaakster met een eigen naaimachine), samen (samen een waterpomp op zonne-energie plaatsen) en fairtrade (cacaoboer krijgt betaald, bordje "Eerlijke prijs"; geen keurmerk in beeld). Mensen waardig in beeld, geen merken of vlaggen. `foto:1` in RIJK; oefentoets-hero `j4h8/welvaart`.
## 2026-12-15 · 4 mavo H1 en H2: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren

- **Vragenbank** `economie/j4h1/vragenbank.json` (204 vragen, 17 onderwerpen die met "i" beginnen), bron `economie/j4h1/bron/vragen.py` met `bankhulp.py`. Inhoud: de 150 quizvragen van de oefenomgeving (`lesapp.json`) per onderwerp ingedeeld, plus nieuw geschreven opgaven: goed of fout, indelen, uitlegvragen en rekenopgaven (bruto/netto/besteedbaar, groeifactor, Lorenzcurve, BBP per inwoner, procenten, indexcijfers, koopkracht, cpi). Alle getallen rekent het script uit; andere situaties en getallen dan oefentoets A.
- **H2** `economie/j4h2/vragenbank.json` (203 vragen, 18 onderwerpen die met "g" beginnen), bron `economie/j4h2/bron/vragen.py`: de 155 quizvragen plus nieuwe opgaven over uitgaven, budgetplan, week en maand, reserveren, enkelvoudige en samengestelde rente, reële rente, rendement, kredietkosten, kredietvormen, hypotheek, geldfuncties, saldo, banken en de ECB.
- **Sterrentoetsen** t2, t3 en t4 naast oefentoets A (H1: 33, 36 en 40 punten; H2: 22, 42 en 45 punten); toets op maat onder `toets.html#maat`; kaart in de oefenomgeving. Het oefen-SE H1 en H2 (`se3`) heeft al een eigen toets op maat en is niet veranderd.
- **Getest**: vragencheck, linkcheck en a11ycheck op 0; in de browser bij H2 de 2-ster toets ingeleverd (375 px, licht), bij H1 de 3-ster toets ingeleverd met "Waar sta je?" (820 px, donker) en de toets op maat (375 px), geen horizontaal scrollen. **Niet getest**: het nakijken door de AI van de nieuwe uitleg- en rekenvragen.
- **Docent controleren**: de nieuwe opgaven en modelantwoorden.

## 2026-12-15 · 3 mavo H7: oefentoetsen van 1, 2 en 3 sterren uit de vragenbank

- De vragenbank van H7 (jaar 3) die vandaag op main kwam, maakt nu ook `bron/sterren.json` (één regel in `j3h7/bron/vragen.py`: `sterren=`). In `toetsen.py` staan de sterrentoetsen als t2, t3 en t4 (18, 28 en 32 punten) naast oefentoets A (t1). De inhoud van `vragenbank.json` is verder niet veranderd (gecontroleerd: alleen `tk`).
- De oefenomgeving van H7 heeft de kaarten met sterren en Toets op maat.

Getest: vragencheck, linkcheck en a11ycheck op 0; de toetspagina's van H7, het oefen-SE H5, H6 en H7 en 4 mavo H5 en H6 opnieuw gebouwd.

## 2026-12-15 · 4 mavo H3 en H4: vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren; toets op maat onder het oefen-SE H3 en H4

- Nieuwe vragenbanken: H3 "We gaan voor winst" (`economie/j4h3/bron/vragen.py`, 167 vragen, 15 onderwerpen, begin "k") en H4 "Aan het werk" (`economie/j4h4/bron/vragen.py`, 102 vragen, 15 onderwerpen, begin "a"). Bron: de begrippen, leerdoelen, quizvragen en rekensoorten van de oefenomgeving. De opgaven en uitlegvragen zijn nieuw, met andere getallen dan oefentoets A.
- Per hoofdstuk drie sterrentoetsen naast oefentoets A (H3: 22, 30 en 27 punten; H4: 20, 34 en 30 punten), de toets op maat en de kaart in de oefenomgeving.
- Het oefen-SE H3 en H4 (`se34`) heeft nu een toets op maat met beide banken.

Getest: vragencheck (7739 vragen), linkcheck en a11ycheck op 0; in de browser (375 px) de toets op maat van het oefen-SE met beide hoofdstukken en de 1-ster toets van H4. Niet getest: het nakijken door de AI van de nieuwe uitlegvragen.

## 2026-12-15 · Vragenbank, toets op maat en oefentoetsen van 1, 2 en 3 sterren: 4 mavo H7 en H8; sterrentoetsen bij 3 mavo H5, H6 en H8; toets op maat onder oefen-SE 3.22 met alle drie de hoofdstukken

Vervolg op de sterrentoetsen hieronder, voor de hoofdstukken van de volgende SE's.
- **Nieuwe vragenbanken** (`<map>/bron/vragen.py`, met de nieuwe hulp `economie/bankhulp.py`): 4 mavo H7 (101 vragen, 13 onderwerpen) en H8 (104, 14). Bron: de begrippen, leerdoelen, quizvragen en rekensoorten van de oefenomgeving van dat hoofdstuk (`lesapp.json`, `reken.js`). De quizvragen staan er letterlijk in; de opgaven en uitlegvragen zijn nieuw geschreven met andere situaties en getallen dan oefentoets A.
- **3 mavo H5, H6 en H8**: de vragenbanken die vandaag via SE 3.21 en SE 3.22 op main kwamen (190, 183 en 85 vragen), maken nu ook `bron/sterren.json` (alleen `sterren=` in `vragen.py`; inhoud verder ongewijzigd, gecontroleerd). Sterrentoetsen H5: 43, 52 en 46 punten; H6: 32, 49 en 40; H8: 24, 27 en 29.
- Per hoofdstuk: drie sterrentoetsen (t2, t3, t4) naast oefentoets A (t1), de toets op maat (`toets.html#maat`) en de kaart in de oefenomgeving.
- **Oefen-SE 3.22** (`j3se78`): toets op maat met de banken van 4 mavo H7, 4 mavo H8 en 3 mavo H8. Onderwerpen hebben daarom een uniek begin per bank (4 mavo H7 "n", 4 mavo H8 "w"); de 41 onderwerpen samen zijn uniek (gecontroleerd).

Getest: vragencheck, linkcheck en a11ycheck op 0; in de browser de toets op maat onder oefen-SE 3.22 (375 px) en een 3-ster toets van 4 mavo H8 doorgeklikt en ingeleverd met "Waar sta je?" (820 px, donker). Niet getest: het nakijken door de AI (Worker) van de nieuwe uitlegvragen.

Controleren door de docent: de opgaven en uitlegvragen van de twee nieuwe banken zijn nieuw. Kijk vooral de modelantwoorden en de getallen na.

## 2026-12-15 · Oefentoetsen van 1, 2 en 3 sterren uit de vragenbank; eerst 4 mavo H5 en H6

Joost wil bij elk hoofdstuk drie digitale oefentoetsen met AI-nakijker (1, 2 en 3 sterren) en een toets op maat. Dit is de motor daarvoor, eerst bij de hoofdstukken van SE 2 van 4 mavo (januari).
- **Sterrentoetsen uit de vragenbank**: `Bank.schrijf(uit, sterren=...)` in `economie/vragenbank.py` kiest per niveau uit elk onderwerp één vraag (rekenonderwerpen een rekenopgave, de rest afwisselend een opgave en meerkeuze, vaste seed). Ze komen in `bron/sterren.json`; `sterren()` in `economie/toetshulp.py` zet ze als t2, t3 en t4 in `toetsen.json`, met de onderwerpen van de bank voor "Waar sta je?". De bestaande oefentoets A blijft t1 (sleutel en deep link `toets.html?t=t1` ongewijzigd) en staat nu als laatste op het keuzescherm.
- **Geen dubbele vragen in de toets op maat**: de gekozen vragen blijven in de bank met `tk:1`. De toets op maat (`gz()` in `bouw-toets.py`) telt ze als één keer gehad, dus ze komen pas terug als de leerling de andere vragen van dat onderwerp al had. De inhoud van `vragenbank.json` is verder niet veranderd (gecontroleerd).
- **Oefenomgeving**: bij Oefentoetsen staan nu sterren op de sterrentoetsen en een kaart "Toets op maat" (`toets.html#maat`) als het hoofdstuk een vragenbank heeft (`bouw-oefen.py`). Opnieuw gebouwd: j3h3, j4h5, j4h6, en de toetspagina's van j3h3 en se56.
- **4 mavo H5**: 1 ster 19 vragen (60 punten, 50 min), 2 sterren 19 vragen (59 punten, 60 min), 3 sterren 19 vragen (65 punten, 65 min). **4 mavo H6**: 12 vragen elk (39, 47 en 47 punten).

Getest: vragencheck, linkcheck en a11ycheck op 0; de vragenbanken bouwen opnieuw zonder fouten; in de browser (375 px) het keuzescherm met vier toetsen, een 3-ster toets doorgeklikt en ingeleverd, "Waar sta je?" met de 19 onderwerpen; de kaarten in de oefenomgeving. Niet getest: het nakijken door de AI (Worker) bij deze nieuwe toetsen; dat werkt hetzelfde als bij de bestaande toetsen.

Controleren door de docent: de vragen zijn de vragen uit de vragenbank die al online stond, alleen opnieuw gebundeld. Kijk of de mix per toets goed voelt.
## 2026-12-15 · Economie 4 mavo H7 "Nederland handelsland": eigen fotobeelden uit Gemini

Negen AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j4h7/`: handel (hero: havenwerker bij een containerschip bij zonsopkomst), haven (container "Export" gaat van schip naar vrachtwagen), quote (bloemen en tomaten uit de kas op weg naar het buitenland), wereld (bananen en koffie erin, kaas en machines eruit), grens (douane bij een slagboom, bord "Douane"), europa (open grens op de snelweg met een EU-bord), euro (betalen met euromunten op de kaasmarkt), globaal (vrachtluchthaven in de schemering) en verdrag (handdruk boven een "Handelsverdrag"). `foto:1` in RIJK; oefentoets-hero `j4h7/handel`.

## 2026-12-15 · SE 3.22: toets op maat voor 3 mavo H8

- **Wat**: op de oefenpagina van SE 3.22 staat nu een toets op maat voor hoofdstuk 8 uit het boek van 3 mavo. Kies zelf onderwerpen en 1, 2 of 3 sterren.
- **Vragenbank**: `economie/j3h8/vragenbank.json` (85 vragen, 14 onderwerpen: handel, wederuitvoer, invoerquote, betalingsbalans, concurrentie, protectie, invoerrechten, vrijhandel, EU, euro, wisselkoers, rekenen met de wisselkoers, ontwikkelingslanden, ontwikkelingshulp). Bron: `economie/j3h8/bron/vragen.py` met `vb8.py`. Landen in rekenvragen zijn verzonnen ("land A"); geen tekst van de uitgever.
- **Hoe**: `bouw-toets.py` (instelling `bank` bij `j3h8`, terugknop naar SE 3.22) en `maat` bij SE 3.22 in `economie.js`. Geen nieuwe sleutels; versie `?v=20261215f`.
- **Getest** (Chrome via Playwright, 375 px donker en 820 px licht): de tegel op SE 3.22, de toets op maat laadt, geen horizontaal scrollen, geen JS-fouten. vragencheck, linkcheck en a11ycheck op 0.
- **Nog niet**: vragenbanken voor 4 mavo H7 en H8 (ook stof van SE 3.22).

## 2026-12-15 · SE 3.21 (3 mavo H5 en H6): toets op maat en keuze per hoofdstuk

- **Wat**: SE 3.21 krijgt dezelfde opzet als SE 2 van 4 mavo. In het Oefenlab kies je H5, H6 of allebei samen. Per hoofdstuk: de kant-en-klare oefentoets, een toets op maat en de oefenomgeving. Bij allebei samen: starttoets, toets op maat (rekenen of theorie) en het oefen-SE.
- **Vragenbanken**: `economie/j3h5/vragenbank.json` (190 vragen, 19 onderwerpen) en `economie/j3h6/vragenbank.json` (183 vragen, 17 onderwerpen), elk onderwerp op 1, 2 en 3 sterren. Bron: `economie/j3h5/bron/vragen.py` met `vb51.py` t/m `vb53.py`, `economie/j3h6/bron/vragen.py` met `vb61.py` t/m `vb63.py`. Alle getallen rekent het script uit. De inhoud komt uit de leeromgeving van H5 en H6 (vragen, antwoorden en begrippen uit de PowerPoints van de docent) en de formules van de rekentrainer; nieuw geschreven situaties, geen tekst van de uitgever.
- **Hoe**: `bouw-toets.py` (instelling `bank` bij `j3se56`, `j3h5` en `j3h6`, terugknop naar SE 3.21) en `kies` bij SE 3.21 in `economie.js`. De starttoets zegt geen vaste tijd meer ("ongeveer 35 minuten" klopte niet bij elk SE). Nieuwe sleutel `eco-j3se56-keuze-v1` (de keuze H5/H6/samen). Bestaande sleutels en links zijn niet veranderd. Versie `?v=20261215e`.
- **Getest** (Chrome via Playwright, 375 px licht en 820 px donker): de keuzeknoppen H5, H6 en samen, de links per hoofdstuk, de starttoets laadt beide vragenbanken (15 rekenonderwerpen) en start; geen horizontaal scrollen, geen JS-fouten. vragencheck, linkcheck en a11ycheck op 0.
- **Niet getest**: op een echte iPad; het nakijken van open antwoorden door de AI.
- **Docent controleren**: de vragen in de twee vragenbanken. De WW-percentages (75% en daarna 70%) komen uit de rekentrainer van H5; klopt dat nog met wat je in de les zegt?
## 2026-12-15 · Vragenbank H7 (jaar 3) voor het SE H5, H6 en H7

- **Wat**: H7 uit het boek van 3 mavo ("De overheid voor ons allemaal") hoort bij het SE van januari van 4 mavo. Nu heeft H7 ook een toets op maat, en de toets op maat van het SE ("H5 + H6 + H7 alles samen") heeft vragen uit H7.
- **Vragenbank** `economie/j3h7/bron/vragen.py`, 60 vragen in 11 onderwerpen, elk op 1, 2 en 3 sterren: niveaus van de overheid, regering en Kamers, gedrag sturen, de drie groepen van de sociale zekerheid, de WW berekenen (75% en 70%, 1 maand per gewerkt jaar), Ziektewet/WIA/bijstand, collectieve goederen en sectoren, inkomsten van de gemeente en privatisering, inkomsten van het Rijk, tekort en staatsschuld, draagkracht en profijt. Inhoud alleen uit de begrippen, leerdoelen en modelantwoorden van de leeromgeving en de oefentoetsen van H7; de situaties zijn nieuw (andere namen en voorbeelden dan de kant-en-klare toets). Bedragen in de WW-sommen zijn verzonnen; de script rekent ze uit.
- **Hoe**: `bouw-toets.py`: de bank van `se56` leest `j4h5`, `j4h6` en `j3h7`; `j3h7/toets.html` krijgt een eigen toets op maat. Onderwerp-id's eindigen op 7 (anders botsen ze met H5). Terugknop heet "Terug naar het SE". Gebouwd: `se56`, `j4h5`, `j4h6`, `j3h7`. Nieuwe sleutel `eco-maat-j3h7-v1` (gemaakt door de bouw); bestaande sleutels niet veranderd.
- **Getest** (Chromium, 375 en 820 px): toets op maat op `se56` toont de onderwerpen van H5, H6 en H7; op `j3h7` alleen H7; een toets op maat met "De WW berekenen" en "Regering, Tweede en Eerste Kamer" start en toont de vragen; geen consolefouten. vragencheck (7.078 vragen), linkcheck en a11ycheck op 0.
- **Niet getest**: het nakijken van de open vragen door de AI (Worker niet bereikbaar vanuit de testomgeving).
- **Controleren door de docent**: kloppen de vragen van H7? Ze staan ook in je beoordelingsplatform als je dat voor H7 wilt.
## 2026-12-15 · Skills: de taste-skills van de Mac van de docent erbij

Joost: "als hij al op mijn mac staat, kan je die toch ook gebruiken". Klopt. De map `~/.agents/skills` op zijn Mac is nu gekoppeld (alleen lezen). Vier skills van de taste-skill (MIT) staan nu ook in `.claude/skills/`, zodat elke sessie ze heeft, ook zonder Mac: `design-taste-frontend`, `redesign-existing-projects`, `high-end-visual-design` en `minimalist-ui` (de laatste twee alleen op naam, zoals de maker dat zelf later instelde). De twee skills van Emil Kowalski (`emil-design-eng`, `animate`) hebben geen bekende licentie en blijven op de Mac; sessies lezen ze daar of gebruiken de plugin `audit-suite:emil-design-engineering`. `lessite-ontwerp` en `.claude/skills/README.md` bijgewerkt. Geen wijziging aan de site zelf; de drie checks op 0.

## 2026-12-15 · Plug-ins van andere ontwikkelaars: axe-test, automatische controles en contrast

Joost vroeg om diep te zoeken naar plug-ins die de site beter maken, ook van andere ontwikkelaars. Twee daarvan zijn meteen ingezet, omdat ze gratis zijn, geen account vragen en niets aan de site toevoegen wat leerlingen laden.

- **axe-core** (Deque, open source): nieuwe test `tools/axecheck.js`. Opent tien belangrijke pagina's in een echte browser op 375 en 820 px, licht en donker, en meet wat `a11ycheck.py` niet kan zien: kleurcontrast, namen van knoppen en beelden, knoppen in knoppen, consolefouten en horizontaal scrollen. De eerste ronde vond ruim 100 fouten.
- **GitHub Actions**: `.github/workflows/controles.yml` draait vragencheck, linkcheck, a11ycheck en axecheck bij elke pull request en elke wijziging op `main`. Rood betekent niet samenvoegen. Het live zetten via GitHub Pages verandert niet.
- **Opgelost door de axe-test**:
  - Koraal als tekst op crème: `#c2484d` wordt `#b44147` in alle pagina's en bouwscripts (contrast 4,3 en 4,0 werd 4,9 en 4,6). Het verschil is nauwelijks te zien. CLAUDE.md is aangepast.
  - Donkere modus, oefenomgeving: wit op lichtkoraal (2,0:1) bij het gekozen tabblad en gekozen knoppen. Nu donkere tekst (`--on-berry`).
  - Teal en oker als achtergrond van labels met witte tekst (3,9 en 3,6): donkerder teal `#22716a` en oker `#9a6418` in de oefenomgeving. Kopjes in teal op crème ook donkerder (`--teal-t`).
  - Boekje 2 donker: knoppen `#d9575c` worden `#c94a50` (wit erop 4,6). PowerPoint-icoontje iets donkerder. Nummertjes op de Geschiedenis-startpagina iets donkerder.
  - Begrippenkaarten (flipkaarten): de kaart had de rol knop met een knop erin. Nu rol `group`; tikken en Enter werken zoals eerst.
  - Heldenbeelden zonder beschrijving krijgen `aria-hidden` in plaats van een lege `role="img"`. De fotostrip in de oefenomgeving is met het toetsenbord te bereiken.
  - "Klaar met leren?" op de groene band naar de oefenomgeving (nieuw uit #121): koraal op groen had contrast 3,4. Nu lichter koraal `#ffc2c3` (4,9). Direct gevonden door de nieuwe test.
  - Oefenomgeving op 820 px (iPad): de vier grote tabbladknoppen liepen met een breder lettertype (als Inter niet laadt) buiten beeld. De uitlegregel onder de knoppen verdwijnt nu tot 900 px in plaats van 760 px. Gevonden doordat de test op GitHub andere lettertypes heeft.
  - Het logo "MB" op de telefoon: de naam voor de schermlezer begint nu ook met "MB", zodat spraakbesturing ("tik op MB") werkt.
- Versie van `economie.js` en `economie.css` op `20261215d` (na samenvoegen met #121 en #124). Alle oefenomgevingen en `boekje-2/app.html` opnieuw gebouwd met de bouwscripts.

Bewust overgeslagen in de axe-test: de menubalk boven de foto in de hero (axe kan contrast op een foto niet meten en meldt dan onterecht 1:1) en de kaarten "Boekje 3/4 volgt later".

Getest: axecheck op 0 (40 combinaties van pagina, breedte en thema), vragencheck, linkcheck en a11ycheck op 0, schermafbeeldingen van de oefenomgeving (licht en donker) en een leerpagina bekeken. De workflow op GitHub is getest bij het openen van de pull request. Niet getest: echte iPad met Safari, en pagina's buiten de tien in de test (die hebben dezelfde stylesheet, maar kunnen eigen kleuren hebben).

Voor Joost om te controleren: of het koraal er nog goed uitziet (iets donkerder), en of je de donkere tekst op de koraal knoppen in de donkere modus mooi vindt.

## 2026-12-15 · Economie 4 mavo H3 "We gaan voor winst": eigen fotobeelden uit Gemini

Negen AI-illustraties (Nano Banana 3, vaste promptstijl) in `economie/img/foto/j4h3/`: winst (hero: ondernemer achter de toonbank van een drukke koffiebar), kosten (bakker met rekeningen, map "Kosten"), kostprijs (meubelmaker met label "Verkoopprijs"), omzet (rij in de bakkerij, bordje "Omzet"), productie (één technicus bij een volautomatische lijn), markt (zaterdagmarkt), prijs (bord "Aanbieding" in de supermarkt), macht (klein winkeltje naast een megawinkel) en toezicht (inspecteurs met een rapport "Eerlijke concurrentie"). `foto:1` in RIJK; oefentoets-hero `j4h3/winst`. Getest: hoofdstukpagina en paragraaf 3.4, alle beelden laden.

## 2026-12-15 · Skills: elke sessie die aan de site bouwt gebruikt de design-skills

Joost: "zorg ervoor dat als er iets gebouwd wordt voor de website, altijd deze skills en de overige skills die ik heb worden gebruikt."
- **`.claude/skills/`**: Claude Code laadt deze map automatisch in elke sessie in deze repo. Erin:
  - `lessite-ontwerp`: eigen skill met de stijl van de site en een wegwijzer (welke skill wanneer, in welke volgorde, en dat `CLAUDE.md` voorgaat). Idee uit het filmpje van Create With AI: maak van je ontwerp je eigen skill.
  - Zeven skills van Meng To (MIT): `no-ai-design-slop`, `audit-ai-design-slop`, `optimize-web-animations`, `animation-systems`, `staggered-word-reveal`, `scroll-scrubbed-word-reveal`, `css-alpha-masking`. Alleen de teksten, geen demo's of scripts.
  - `README.md` met bron, commit en licentie per skill, en wat bewust niet is overgenomen (taste-skill, algorithmic-art, de GSAP/Three.js-skills) en waarom.
- **`CLAUDE.md`**: nieuw kort stuk "Skills" dat naar de wegwijzer verwijst. **`docs/OVERZICHT.md`**: één regel.
- De plugins van het account (frontend-design, audit-suite, design-skills, a11y-enforcer, perf-profiler) staan al in elke sessie; de wegwijzer zegt wanneer je ze gebruikt. De skills in `~/.agents/skills` op de Mac van de docent gelden voor sessies op die Mac.

Getest: de skills hebben geldige kop (`name`, `description`); de drie checks op 0. Niet getest: of een nieuwe sessie de skills echt vanzelf oppakt; dat blijkt bij de volgende thread.
Docent controleren: niets nodig.

## 2026-12-15 · Jaar 4: SE's heten naar hun hoofdstukken, H7 (jaar 3) weer bij het SE van januari

- **Wat**: de docent vond "SE 2" verwarrend. Voor 4 mavo is het SE van januari hun vierde SE in een toetsweek (SE4), en in jaar 3 heet dezelfde week juist SE1. Hij noemt het liever naar de stof: "SE H5, H6 en H7 (jaar 3)". Daarom heten de SE's van jaar 4 nu naar hun hoofdstukken: SE H1 en H2, SE H5, H6 en H7, SE H3 en H4. Op de kaarten staat groot H1-2, H5-7 en H3-4. Jaar 3 houdt de PTA-codes (SE 3.11 enz.).
- **H7 uit het boek van jaar 3** ("De overheid voor ons allemaal") hoort volgens de docent bij dit SE. Het staat weer op de SE-pagina, bij Leren als derde hoofdstuk (met "boek 3 mavo") en in het Oefenlab als knop H7 met de eigen oefentoetsen en toets op maat van dat hoofdstuk. "Alles samen" heet nu "H5 + H6 + H7".
- **Hoe**: nieuwe velden `noem` (naam op het scherm) en `nrKort` (het grote label) in `SE`; `nr` blijft voor de volgorde. Functie `seNaam`. Oefen-SE (`se56`) heet "H5, H6 en H7 (jaar 3)"; opnieuw gebouwd met `bouw-toets.py se56`, vragen niet veranderd. Adres van de pagina (`jaar-4/se-h5-en-h6`) en opslag (`eco-se56-keuze-v1`, `eco-se56-toets-v1`) niet veranderd. Versie `?v=20261215c`.
- **Getest** (Chromium, 375, 820 en 1280 px, licht en donker): jaarpagina 4 met de nieuwe namen en knop "Naar SE H5, H6 en H7"; SE-pagina met drie hoofdstukken bij Leren; Oefenlab met de knoppen H5, H6, H7 en H5 + H6 + H7; geen consolefouten, geen horizontaal scrollen. De drie checks op 0.
- **Niet gedaan**: de toets op maat bij "H5 + H6 + H7" en het oefen-SE gebruiken nog alleen de vragen van H5 en H6 (plus een paar overheidsvragen uit H7 in het oefen-SE). Een gemengde toets met H7 erbij kan later.
- **Controleren door de docent**: kloppen de namen zo? Moet de toets "alles samen" ook vragen uit H7 krijgen?

## 2026-12-15 · SE-pagina's: lijnenveld en diepte in de hero (uit YouTube-filmpjes over webdesign met AI)

Joost vroeg om filmpjes te zoeken waarin mensen laten zien met welke plugins ze hun site mooier maken. Bekeken: "This Claude Skill Changed Web Design Forever" (Create With AI), "I Built The Ultimate Claude Website Design Skill" (Nate Herk), "Build Cinematic Websites with Claude Code FAST" (Kyle Skelly) en "The Only Claude Code Plugins You Actually Need" (Tech With Tim). Wat past bij de regels van deze site (geen externe bibliotheken, alleen transform en opacity, rustig, iPad):
- **Lijnenveld** (idee: generatieve kunst met een vast zaadgetal, zoals de skill "algorithmic art"): de hero van elk SE en PO had alleen een groen verloop. Nu stromen er dunne lijnen als een stijgende grafiek naar rechtsboven, in mintgroen met een paar koraal lijnen. Elk SE heeft zijn eigen patroon (zaad = pad van de pagina) en houdt dat. Eén keer getekend op een canvas, daarna drijft het canvas langzaam (40 s heen en weer). Links (achter de tekst) zwakker door een masker; op telefoon en iPad staan er minder lijnen.
- **Diepte** (idee: lagen die met verschillende snelheid bewegen, uit het filmpje van Kyle Skelly): met de muis schuift het lijnenveld tegen de beweging in en schuiven foto en SE-rondje mee, het rondje het verst. Bij scrollen blijft het veld iets achter. Alleen met een muis (digibord met muis, laptop).
- Beide staan in `docs/beweging.md` als recept, zodat andere pagina's ze kunnen hergebruiken.
- **Hoe**: `rVeld` in `economie.js` (canvas, eigen code, geen bibliotheek), aanroep in `rijkGedrag`; CSS `.rveld` en de eigenschap `translate` (werkt naast de bestaande animaties op `transform`). Met "minder beweging" staat het veld stil en schuift er niets. Versie `?v=20261215c`. Geen opslagsleutels of deep links veranderd.

Niet overgenomen: GSAP, Three.js en p5.js (externe bibliotheken), video's achter de hero (geen mp4 in de repo) en 3D bij leesstof ("houd de prijslijst rustig", zei de maker zelf ook).

Getest (Chromium): SE 2 jaar 4 op 1280 px licht, 820 px donker en 375 px; SE 3.13 jaar 3 (ander patroon); met "minder beweging" staat de animatie uit. Geen JS-fouten, geen horizontaal scrollen. De drie checks op 0. Niet getest op een echte iPad (canvas van ongeveer 600 x 1100 pixels, één keer getekend; dat is licht).
Docent controleren: vind je het lijnenveld mooi genoeg om het ook achter andere heroes te zetten?

## 2026-12-15 · Site overzichtelijker: hoofdstukpagina in twee tabbladen, "Nu aan de beurt" bij jaar 4, jaarknoppen op de homepage

Vervolg op het overzichtsplan van 12 december (balk, Leren | Oefenen, oefenpagina per onderdeel). Wat nog open stond, is nu gedaan:
- **Hoofdstukpagina in twee tabbladen**: op elke hoofdstukpagina (`h.html?p=...`) staat nu Leren of Oefenen open, nooit allebei onder elkaar. Zelfde gedrag als de SE-pagina: de balk "1 Leren · 2 Oefenen" wisselt, onderaan Leren staat "Ga naar Oefenen". Het anker bepaalt wat open staat (`#oefenen` of `#oefenstof` opent Oefenen), dus alle oude links werken nog. Op 375 px van 7,5 naar 4,0 schermen (Leren, met de leerdoelen ingeklapt) en 3,1 schermen (Oefenen). `seTabs` is nu `deelTabs(L,O)`, met `hfTabs` voor de hoofdstukpagina.
- **Leerdoelen dicht**: in het blok "Dit kun je na hoofdstuk ..." staan alle paragrafen ingeklapt (was: de eerste open, ruim een scherm lijst). Eén tik opent ze.
- **Jaar 4: "Nu aan de beurt"**: SE 2 (H5 en H6, januari) heeft hetzelfde groene label en kader als SE 3.13 in jaar 3. De grote knop bovenaan heet nu "Naar SE 2" en gaat er meteen heen. Nieuw veld `nu` in `SE`; staat het bij geen SE, dan blijft de oude knop "Naar de schoolexamens".
- **Homepage**: de jaarlabels op de kaart Economie waren geen knoppen. Nu zijn het knoppen die meteen naar het jaar gaan (Jaar 2, Jaar 3 mavo, Jaar 3 havo/vwo, Jaar 4): twee tikken minder. De rest van de kaart blijft tikbaar (Start Economie). Bij Geschiedenis gaat "Jaar 3" naar de geschiedenispagina.
- **Leesbare kaarten op de telefoon**: op smalle schermen lag de tekst van jaar- en paragraafkaarten over een drukke foto (Jaar 3 mavo was slecht leesbaar). Onder 720 px is het donkere verloop sterker en heeft de tekst een zachte schaduw.
- Versie `?v=20261215b`. Geen opslagsleutels of deep links veranderd.

Getest (Chromium met Playwright, 375 en 820 px, licht en donker): hoofdstuk 2 jaar 2 opent op Leren, met `#oefenen` op Oefenen, wisselen via de balk; hoofdstuk 3 jaar 2 (zonder oefenomgeving); SE 2 jaar 4 Leren en `#oefenen` werken zoals voorheen; jaar 4 knop "Naar SE 2"; jaarknoppen op de homepage gaan naar het goede jaar en de kaart zelf naar Economie (ook na een vinger-tik); toetsenbord bereikt de jaarknoppen. Geen horizontaal scrollen, geen consolefouten. vragencheck, linkcheck en a11ycheck op 0.

Niet getest: op een echte iPad in Safari.

Controleren door de docent: haal `nu` weg bij SE 2 (in `economie.js`) na de SE-week, of zet het bij het volgende SE. Klopt het dat SE 2 in januari is?
## 2026-12-15 · Economie 4 mavo H4 "Aan het werk": eigen fotobeelden uit Gemini

Negen nieuwe AI-illustraties uit de Gemini-omgeving van de docent (Nano Banana 3), in de vaste promptstijl, in `economie/img/foto/j4h4/`: werk (hero: bouwvakker op een bouwplaats bij zonsopkomst), bescherming ("Arbeidscontract"), cao ("Cao" op de onderhandeltafel), baan (zelfstandige timmerman met een kantoor aan de overkant), vormen ("Eenmanszaak · Vof · Bv · Nv" op een whiteboard), sectoren (landbouw, fabriek en dorp in één beeld), arbeidsmarkt (banenmarkt onder "Vacatures"), zoeken (vacatures bekijken aan de keukentafel) en conjunctuur (stille winkelstraat, werknemer met een doos). Opschriften nagekeken op spelling.
- `foto:1` in RIJK (`economie.js`): hoofdstukpagina, paragraafkaarten, lesstofbeelden en oefenomgeving tonen nu deze foto's; label "AI-illustraties". Oefentoets: hero `j4h4/werk`.
- Getest op de hoofdstukpagina, paragraaf 4.4 en `j4h4/oefen.html`: alle beelden laden.

## 2026-12-15 · Missie Vellesan: verbeteringen uit de plugin-controle

Een aparte controle met de plugins A11y Enforcer, Perf Profiler, design-skills en audit-suite gaf 19 punten. Verwerkt:
- **Sneller starten**: de QR-lezer (`lib/jsQR.js`, 257 kB) laadt pas als de scanner opengaat. De meeste gezinnen scannen met de camera-app van hun telefoon en hebben hem nooit nodig. Laadt hij niet, dan een melding; de volgende keer probeert de app het opnieuw. De startfilm laadt eerst alleen de eerste gegevens (`preload="metadata"`); met databesparing aan blijft hij stil op de poster staan.
- **Schermlezer en toetsenbord**: de titel van het tabblad volgt het scherm ("Hal 1 · Missie Vellesan · Open dag") en de focus gaat naar het nieuwe scherm. De etageknoppen zijn gewone knoppen met `aria-pressed` (geen tabbladrol zonder pijltoetsen). De 3D-kaart heeft de rol `group` in plaats van `application`. De kluiscode leest de cijfers voor. Het typvak in het typspel heeft een zichtbare focusrand.
- **Teksten**: "Missie-uitleg" wordt "Zo werkt het", "Missies" wordt "Spelletjes", "Volgende missie" wordt "Volgende plek". Duidelijkere meldingen als de film niet start, de camera niet mag of de scanner niet laadt, steeds met de tip om de camera-app te gebruiken. "Helaas." wordt "Nog niet goed."
- **Kaart**: de ring toont "3/17 plekken" in plaats van een percentage. De etagenamen op de 3D-kaart zijn kleiner en zonder hoofdletters, zodat ze pin 1 niet meer raken.
- **Leesbaarheid**: tekst kleiner dan 12 px is groter gemaakt, zonder hoofdletters en letterafstand. Open pins zijn donkerder teal (`#23766e`, wit erop 5,4:1). Koppen breken evenwichtig af (`text-wrap: balance`) en cijfers in tellers zijn even breed.
- **Niet gedaan, met reden**: "Kraak de kluis" en "Radar" blijven (de stem zegt "kraken" en het past bij een spel). De hoekjes van het scankader blijven (zo ziet elke QR-scanner eruit). De stem laadt vooraf, anders loopt hij niet gelijk met de film. Het lichte thema en kleinere films zijn een keuze voor Joost (zie hieronder).

Getest (Chromium met Playwright, 375 en 820 px, licht en donker; de rondleiding is altijd donker): jsQR niet geladen bij de start en één keer bij het openen van de scanner; na een laadfout werkt de tweede poging; melding bij een geweigerde camera (nagebootst); titel en focus bij elke schermwissel; ring "1/17 plekken"; etageknoppen passen; geen consolefouten en geen horizontaal scrollen. De eerdere controles opnieuw: kleurkiezers 44 px, radar zonder overlap, kluis 1926 opent de pas. vragencheck, linkcheck en a11ycheck op 0.

Niet getest: op een echte iPhone of Android-telefoon (camera, VoiceOver), met databesparing aan.

Controleren door de docent: het lichte thema van de rondleiding wordt nooit gebruikt; weghalen of een schakelaar maken? De films zijn 221 MB; met dezelfde HD-resolutie en iets meer compressie kan dat ongeveer de helft worden. Wel of niet doen?

## 2026-12-15 · Missie Vellesan: feedback van de werkgroep werving verwerkt

Feedback van de werkgroep werving (via Joost), met het oog op de testronde van dinsdag 2 februari 2027. Gezinnen gebruiken hun eigen telefoon, iPads blijven reserve.
- **Onderzoeker in plaats van agent**: alle teksten in de app en de pas. In de stem (welkom en prijs) is het woord "agent" eruit geknipt. De opslag is niet veranderd (sleutel `vellesan-missie-v2`, veld `agent`).
- **Eerst het filmpje, dan het spel**: na het scannen start het spelletje niet meer vanzelf. Eerst "Bekijk eerst het filmpje"; zijn film en stem klaar, dan komt onder de film de knop "Speel het spelletje". Praat de stem langer dan de film, dan blijft het laatste beeld staan ("Luister nog even. Dan mag je spelen.").
- **Eigen telefoon**: wie meteen een poster scant met de camera, kiest eerst wie hij is en gaat na de korte uitleg direct naar die plek ("Naar de plek!"). "iPad" in teksten is "je apparaat".
- **Vizier weg**: het kijkerachtige ding uit de uitlegplaat (`img/ai-briefing.webp`) is weggeretoucheerd, het richtkruis in Kijk rond is weg, de scanner is een afgeronde rechthoek. Bij Getal raden ⭐ in plaats van 🎯.
- **Minder filmpjes (van 21 naar 18: 17 stops en de startfilm)**: met `uit: true` (omkeerbaar) staan uit: s05 (eten en drinken), de drie geheime filmpjes b1 tot b3 en s18 (B19 tot B21). De film van s18 bleek voor het grootste deel dezelfde als die van s10 (filmpjes 13 en 14 in de feedback). Het stroomkring-spel van s18 staat nu achteraan in de speelhal (6 spelletjes). Nieuwe posters: 17 stuks (`qr/posters.pdf`).
- **Films**: s06 korter einde (18 naar 15 s), s09 zonder de kasten aan het eind (15 naar 12,5 s), s16 zonder de vloer aan het begin (28 naar 16 s), s10 en s18 lichter gemaakt. Nieuwe posterbeelden. Originelen staan niet in de repo (git-geschiedenis).
- **Stem**: geknipt in de bestaande opnames, er is niets nieuws ingesproken. s01 zonder de conciërges, s04 zonder "knalgele piano", s15 zonder het uitzicht. Ondertitels (`voiceover/*.txt`) aangepast.
- **Teksten**: s01: bij de ingang zit de administratie (uitleg, meerkeuzevraag en Goed of fout). De piano in het spel is bruin. s11 noemt informatiekunde. Koppelspel s20: "Je bent ziek" is vervangen door "Je wilt hulp bij je huiswerk" (Huiswerkklas).
- **Nieuw veld `vandaag`** per stop: kaartje "Vandaag hier" boven de uitleg, voor wat er op de open dag in dat lokaal gebeurt. Nog nergens ingevuld; de secties leveren die zinnen aan.
- **Vormgeving** (met de regels van de plugin frontend-design): rustiger knoppen, film en knop samen in beeld op een telefoon, label "Een gewone schooldag" op de films, melding met knop "Opnieuw" als een film niet laadt (het spelletje blijft dan beschikbaar), favicon, contrast van de leerlingenpas, geen hoofdletter-labels meer, animaties alleen met `transform` en `opacity`.
- **Links**: `#/stop/N` en `?stop=N` tellen in de volledige lijst, ook met stops die uit staan, zodat oude links naar dezelfde plek gaan. De app linkt zelf met de id (`#/stop/s06`).
- **Oudere Safari**: geen lookbehind meer in de ondertitel-code (brak Safari ouder dan 16.4), `vh` naast `dvh`, gewone achtergrond naast `color-mix`. De app vraagt wel minstens iOS 15 (`aspect-ratio`, `inset`).
- **Na de controle**: de kluisdeur op het eindscherm had een ring met een kruis (leek ook op een vizier); nu een draaiwiel met drie spaken. In de radar vielen de regels "Trap op" over de tekst onderaan; die schuiven nu mee en de zin is korter. Lange namen in de radar lopen door op een tweede regel. Kleurkiezers 44 px. De etagetabs van de kaart passen op 375 px. De knop "Speel het spelletje" blijft staan als een kind de film nog een keer bekijkt.

Getest (Chromium met Playwright, een code-review en een aparte test-agent): alle feedbackpunten één voor één. Verse scan zonder onderzoeker, eerst film dan spel bij alle 17 stops, film, poster, stem en ondertitel bij alle 17 stops, de stops die uit staan (codes en oude links geven een melding), oude opslag met s05 en s18 (telt niet mee), speelhal met 6 spelletjes, alle 23 spelletjes openen, kluis 1926 opent de pas, filmfout en "Opnieuw", stem langer dan de film. Op 375, 820 en 1280 px, met en zonder beperkte beweging: geen consolefouten, geen horizontaal scrollen. Lighthouse (telefoon): toegankelijkheid, best practices en SEO 100; startpagina laadt op snel 4G in 1,4 s. vragencheck, linkcheck en a11ycheck op 0.

Niet getest: op een echte iPhone of Android-telefoon, scannen met een echte camera, trage wifi in het gebouw.

Controleren door de docent: s01 heet in de naam en de looptekst nog "receptie"; klopt dat? Filmpje 2 (scherm aan) en de binnentuin (s19) moeten opnieuw gefilmd worden. Voor informatiekunde (s11) is een zin nodig van de school; de stem zegt het nog niet.

## 2026-12-15 · Poederrit 3D: proefversie met echte 3D-graphics

- **Wat**: de docent vond de snowboardgame "basic" en de graphics "alsof het een game is uit de jaren 80". Hij koos (tien keuzevragen): strak low-poly met mooi licht, zo echt mogelijk; stralende zon en blauwe lucht; grote poederwolken en een spoor achter het board; één open berg met bomen; camera laag achter je; geen slow-motion, het moet snel. Hij gaf toestemming voor bibliotheken van anderen (besluit 9).
- **Waar**: `snowboard/nieuw/index.html?set=g1`. De gewone versie (`snowboard/index.html`) blijft voor leerlingen tot de docent de nieuwe goedkeurt. Deep links (`?set=`, `?vragen=0`) werken hetzelfde.
- **Hoe**: Three.js r187 met postprocessing (bloei, vignet, tonemapping) en simplex-noise, gebundeld in `snowboard/nieuw/js/motor.js` (geen CDN, 0,7 MB). Eén hoogtefunctie voor beeld én beweging. Berg in brokken van 256 m met detailniveaus, ver landschap tot 2,6 km, nevel, zon met schaduwen. Eigen dennen (4 soorten, 3 detailniveaus, sneeuw op de takken), eigen snowboarder met houdingen en grabs, eigen geluid en muziek (Web Audio). Sneeuwtextuur zelf gemaakt; rotstextuur van Poly Haven (CC0). Licenties in `snowboard/nieuw/LICENTIES.txt`.
- **Spel**: zelfde regels als de gewone versie (vragen na elke minuut, energie, boost, combo's, 25 opdrachten, swipe-tricks op de iPad). Schansen worden hoger op steile stukken, zodat je echt omhoog vliegt (1 tot 1,8 s in de lucht). Boxen en rails liggen recht achter hun schans en trekken je zachtjes naar zich toe; de skilift-schans brengt je op de kabel. Nieuw: "Big air" en "Mega air" voor grote sprongen zonder trick.
- **Opslag**: records en opdrachten in de bestaande sleutel `gv-snowboard-v1` (gedeeld met de gewone versie). Nieuw: `gv-poederrit2-v1` (geluid aan/uit) en `gv-snowboard-kwaliteit-v1` (beeldkwaliteit). De kwaliteit gaat vanzelf een stap omlaag als het spel hapert.
- **Getest** (Chromium met software-WebGL, dus traag; Playwright): laden, startscherm, rijden, sturen, schans met cork 360 en indy (punten en opdracht), box met 50-50, liftkabel bij 17, 22 en 27 m/s, vragenronde met goed en fout antwoord, pauze, eindscherm, op 1280, 820 (aanraak) en 375 px (aanraak), licht en donker; geen horizontaal scrollen, geen consolefouten. vragencheck, linkcheck en a11ycheck op 0.
- **Niet getest**: op een echte iPad in Safari (snelheid, geluid, vegen). De beeldsnelheid op een iPad is dus nog onbekend; de automatische terugval moet dat opvangen.
- **De docent moet controleren**: of het spel op zijn iPad vloeiend loopt en of hij de stijl mooi vindt. Daarna volgen zijn andere wensen: halfpipe en snowpark, dorpje met daksprongen, lawine, slalom met vragen vooraf en de winkel voor jas, helm en board.


## 2026-12-15 · Formulekaart: "Reken mee", het voorbeeld bouwt zich stap voor stap op

Joost gaf een YouTube-filmpje over animeren met AI ("I Gave Claude 7 GitHub Repos", Cash Kali). Twee lessen daaruit toegepast:
- **Rekenen dat zichzelf opbouwt** (het idee van Manim, de bibliotheek achter uitlegfilmpjes over wiskunde): op de formulekaart (hoofdstuk 0 rekenvaardigheden, jaar 3 mavo en jaar 4) heeft elk voorbeeld nu een knop **Reken mee**. Eerste tik: onder de formule verschijnt "= berekening", de getallen een voor een in koraal. Tweede tik: "= uitkomst" en de uitlegzin. Derde tik: opnieuw. Zo staat het er zoals de leerling het op papier moet schrijven. Op het digibord bepaalt de docent het tempo. Dit is leerstof (leeromgeving), geen oefening.
- **Beweging met een naam**: nieuw document `docs/beweging.md` met de vaste bewegingen van de site. Nieuw werk kiest daaruit in plaats van zelf iets te verzinnen.
- **Hoe**: `rMee` en `rMeeStap` in `economie.js` lezen het bestaande voorbeeld uit `data.json` ("situatie: berekening = uitkomst"); geen inhoud veranderd of toegevoegd. Alleen opacity en transform, uit bij `prefers-reduced-motion`. Schermlezer krijgt elke stap voorgelezen (aria-live). Versie `?v=20261215`. Geen opslagsleutels of deep links veranderd.

Getest (Chromium): jaar 3 mavo op 820 px licht, jaar 4 op 375 px donker en 1280 px licht. Alle 26 voorbeelden worden goed gelezen; drie stappen werken; geen horizontaal scrollen; geen JS-fouten (alleen Drive-miniaturen laden niet in de testomgeving). De drie checks op 0. Niet getest op een echte iPad.
Docent controleren: klopt het tempo op het digibord, en wil je "Reken mee" ook bij de rekenvoorbeelden in de hoofdstukken?

## 2026-12-15 · Poederrit: link om zonder vragen te snowboarden

- **Wat**: de docent wil de game ook zonder vragen kunnen spelen. Met `?vragen=0` in het adres (bijvoorbeeld `snowboard/index.html?set=g1&vragen=0`) komen er deze keer geen vragen; de berghutten geven dan alleen energie. Leerlingen met de gewone link krijgen nog steeds na elke minuut vragen.
- **Hoe**: `vragenUitAdres` in `spel.js`. De keuze uit het adres wordt niet opgeslagen; wie in die rit de schakelaar zelf omzet, houdt wel die keuze. Versie `?v=20261215a`.

Getest (Chromium, iPad-emulatie): met `?vragen=0` staat de schakelaar uit en komen er geen vragen, ook niet na meer dan een minuut; zonder de parameter staan de vragen weer aan; niets in de opslag veranderd; geen consolefouten; de drie checks op 0.

## 2026-12-14 · Poederrit: vragen weer aan, na elke minuut snowboarden

- **Wat**: de docent wil de vragen terug: één minuut snowboarden, dan een vragenronde (3 vragen), dan weer een minuut. Boven de energiebalk staat "vragen over 0:45". Na de ronde begint de minuut opnieuw.
- **Hoe**: een klok in `spel.vraagKlok` (`INST.vraagElke = 60`). De vragen komen pas als je op de grond rijdt, niet midden in een sprong of op een rail. Pauze en vragen tellen niet mee. De berghutten onderweg geven nu altijd 50% energie.
- **Standaard aan**: `data.vragen` staat weer op `true`. Sinds 12 december is `vragen: false` op apparaten opgeslagen zonder dat leerlingen dat zelf kozen; die oude waarde telt niet meer. Alleen wie de schakelaar ("Vragen na elke minuut") zelf omzet, houdt zijn keuze (nieuw veld `vragenZelf` in `gv-snowboard-v1`).
- Teksten op het startscherm aangepast. Versie `?v=20261214a`.

Getest (Chromium, iPad-emulatie): oude opslag met `vragen: false` geeft toch vragen; na een minuut verschijnt de vragenronde, na 3 vragen rijd je verder en staat de klok weer op 1:00; geen consolefouten; de drie checks op 0. Niet getest op een echte iPad.
## 2026-12-14 · Geschiedenis boekje 1 en 2: kop, tabbladen en Oefenlab in de huisstijl

Vervolg op de oefentoetsen (zelfde dag): de rest van de leeromgeving had nog de opmaak van de oude lesapps (groen blok met badge "GS" en een balk met witte tabbladen).
- Kop zoals de oefenomgeving van economie: donkergroene balk met "Meneer Boersen" (naar de startpagina) en "← Overzicht", daaronder een lichte band met titel en voortgang.
- Tabbladen: losse knoppen met icoon, de gekozen in koraalrood; de balk blijft bovenaan staan tijdens het scrollen. De pagina scrolt nu zelf (niet meer een vak binnen het scherm). Bij een ander tabblad springt de pagina terug naar de tabbladen.
- Oefenlab: eerst een keuzemenu met zes tegels (één ding tegelijk). Na het kiezen alleen "← Alle oefeningen" en de naam van de oefening, in plaats van een rij van zes knoppen.
- Startpagina: de roze cirkel in de intro is weg, en de titel op de grote foto ook (die stond al in de kop).
- Lesstof: grotere titel; verder gelijk.
- Alles in `app.html` (bron); `boekje-2/bouw.py` zet het merk naar `../index.html`. `boekje-2/app.html` opnieuw gebouwd. Geen opslagsleutels of deep links veranderd.
- Getest: Playwright, boekje 1 en 2, tabbladen Start, H1, Oefenlab (tegels en terug), Oefentoetsen, Oefenmateriaal, op 375, 820 en 1280 px, licht en donker: geen JS-fouten, geen horizontaal scrollen. vragencheck, linkcheck en a11ycheck op 0.
- Niet getest: op een echte iPad in Safari (sticky balk met vervaging). De bannerfoto van boekje 1 komt van Drive en was in de testomgeving niet te laden.

## 2026-12-14 · Geschiedenis boekje 1 en 2: tabblad Oefentoetsen in de huisstijl

Vraag van Joost bij `boekje-2/app.html#toets`: "hier zit nog de google opmaak". Het tabblad was nog een witte kaart met een rij rode knoppen, zoals in de oude lesapps.
- Nu zoals de oefentoetsen in de oefenomgeving van economie: grote kop op de achtergrond, en per toets een kaart met een AI-illustratie, de naam, het aantal vragen en de tijd, en een knop "Maak de toets".
- Gewijzigd in `app.html` (bron, boekje 1: drie kaarten H1 en H2, H3 en H4, H1 t/m H4) en in `boekje-2/bouw.py` (Oefentoets A, Oefentoets B en de examentraining). `boekje-2/app.html` opnieuw gebouwd.
- "Kijkwijzer en onderzoek" staat niet meer bij de oefentoetsen: het staat al bij Oefenmateriaal (niets dubbel).
- Beelden: bestaande AI-illustraties uit `img/flow/`, met de regel "Beelden: AI-illustraties." eronder.
- Getest: Playwright op 375 en 820 px, licht en donker, boekje 1 en 2: geen consolefouten, geen horizontaal scrollen, kaarten even hoog. vragencheck, linkcheck en a11ycheck op 0.
- Niet veranderd: de rest van de leeromgeving (kop met tabbladen, Lesstof, Oefenlab). De aantallen vragen en minuten van toets A en B staan vast in `bouw.py`; pas die aan als de toets verandert.

## 2026-12-12 · H3 (3 mavo): acht onderwerpen erbij in de toets op maat

Vraag van Joost: "zijn dit bij jaar 3 de enige onderwerpen? volgens mij mis ik er nog wat". Vergeleken met de PowerPoints van H3. Er kwamen acht onderwerpen bij, elk met vragen op 1, 2 en 3 sterren (nieuw bestand `economie/j3h3/bron/vb35.py`):
- 3.1 Terugrekenen naar het oude saldo (rekenen)
- 3.2 Waar hangt de rente van af? (theorie)
- 3.3 Kredietkosten in procenten (rekenen) en Hypotheek en onderpand (theorie)
- 3.4 Waar verdient de bank aan? en Sparen of beleggen? (theorie), Winst op aandelen in procenten en Geld wisselen met provisie (rekenen)
- Nu 24 onderwerpen en 348 vragen (was 16 en 240). De bestaande 240 vragen zijn niet veranderd (vingerafdrukken gelijk). Rekenvragen volgens besluit 8: berekening en antwoord in één vak.
- Na een kant-en-klare oefentoets zet de koppeling in `bouw-toets.py` ook de nieuwe onderwerpen klaar (bijv. saldo → ook terugrekenen; lenen → ook kredietkosten in procenten en hypotheek).
- Feiten alleen uit de dia's (bijv. waar de rente van afhangt, waar de bank aan verdient, provisie heet ook transactiekosten).
- Getest: een leerling-agent (sonnet) maakte alle 108 nieuwe vragen blind: 125 van 125 gesloten antwoorden goed. Zijn 41 opmerkingen grotendeels verwerkt (volgorde, lidwoorden, duidelijkere vragen, A/B afwisselen). Playwright: kiesscherm toont 24 onderwerpen op 375 en 820 px zonder horizontaal scrollen; toets op maat met alle nieuwe onderwerpen op 1, 2 en 3 sterren (rekenen en theorie) helemaal goed ingevuld geeft 0 fouten; kant-en-klare toetsen 1-4 nog goed. vragencheck, linkcheck en a11ycheck op 0.
- Niet getest: het AI-nakijken van de rekenvakken (Worker niet bereikbaar vanuit de testomgeving).
- Controleren: de nieuwe vragen staan ook op het beoordelingsplatform.

## 2026-12-12 · Check jezelf: eerst zelf antwoorden, dan nakijken

Joost vond Check jezelf ("Weet ik / Nog niet") een goed idee, maar het voegde zo weinig toe. Nieuw, voor alle hoofdstukken van economie:
- Per vraag typt de leerling eerst een antwoord (of zegt het hardop). Dan "Bekijk het antwoord": het eigen antwoord staat naast het modelantwoord. Daarna "Had je het goed?" Goed of Nog niet.
- Nog niet: "Geen probleem", knoppen naar de dia's en het filmpje, en de vraag komt aan het eind van de ronde nog een keer terug. Na de ronde: "Oefen de lastige vragen" (alleen wat nog niet goed ging) of alles opnieuw.
- Voortgang zit in dezelfde opslag als eerst (`qs` in de sleutel van het hoofdstuk); "Toon alle vragen" werkt zoals voorheen.
- Antwoorden: 845 modelantwoorden in `economie/<map>/bron/check.json` (24 hoofdstukken), geschreven uit het materiaal op de site (begrippen, quizuitleg, vragenbanken) en voor H5 en H6 jaar 4 ook uit de PowerPoints en werkbladen van 2026. Door drie agents (Sonnet) geschreven; H6 zelf nagelopen. 11 vragen hebben geen antwoord in het materiaal en zijn leeg gelaten; daar toont de site de begrippen uit de vraag of een verwijzing naar de dia's.
- Controleren door de docent (twijfelgevallen): j2h3 3.2 v4, j3h1 1.1 v3/4/6/14, j3h2 2.2 v2 en 2.4 v5, j3h7 7.1 v8, j3vh2 2.2 v9 (vijf eisen aan geld: het materiaal noemt er vier), j4h1 1.3 v9, j4h3 3.2 v10 zijn leeg; j2h1gl gebruikt begrippen uit andere hoofdstukken van jaar 2 en 3; j4h4 4.4 v6 noemt maar twee manieren; j4h2 2.2 v10 formule rendement aandelen is samengesteld uit twee kaarten.
- Getest (Playwright, 375 en 820 px, licht en donker): antwoord typen, antwoord bekijken, Nog niet, terugkomende vraag, Goed; steekproef jaar 2 H2, jaar 3 H3, jaar 4 H5. Geen consolefouten, geen horizontaal scrollen. vragencheck, linkcheck, a11ycheck op 0.

## 2026-12-12 · Terug naar de les vanuit de games, "Verder waar je was" ook voor geschiedenis

Derde stap van het voorstel "Een overzichtelijke lessite".
- Nieuw: `terug.js` in de root. Het onthoudt een lespagina voor "Verder waar je was" op de homepage (`data-laatst`, sleutel `gv-laatst-v1`) en zet terugknoppen op de pagina waar de leerling vandaan kwam (alleen pagina's van deze site, anders blijft de gewone link).
- Geschiedenis: `boekje-1.html`, `app.html`, `boekje-2/index.html` en (via `boekje-2/bouw.py`) `boekje-2/app.html` worden onthouden. De homepage toont nu ook die.
- Geschiedenis-Racer: had geen enkele knop terug. Nu staat in het keuze- en startscherm "← Terug naar de les" (naar het boekje waar je vandaan kwam, anders boekje 1; in boekje 2 naar boekje 2). `boekje-2/bouw-racer.py` zet het pad goed.
- Poederrit: "← Terug naar de lessite" ging altijd naar de homepage. Kom je uit een boekje, dan heet hij nu "← Terug naar de les" en gaat hij daar weer heen.
- Getest (Playwright, 375 en 820 px, licht en donker): boekje 1 → racer → knop wijst naar boekje 1; boekje 2 → Poederrit → terug naar boekje 2; boekje 2-racer direct geopend → terug naar boekje 2; homepage na app.html en boekje-2/app.html. Geen consolefouten. vragencheck, linkcheck, a11ycheck op 0.
- Niet gedaan: de Edu-Racer van economie (`j3h3/racer.html` los) en de oefenomgevingen van geschiedenis hebben hun eigen terugknop al; daar is niets veranderd. Op een telefoon schuift de knop in de racer de knop "Klaar!" iets omlaag.

## 2026-12-12 · Site overzichtelijker: SE-pagina in twee tabbladen, één kaart per jaar, "Verder waar je was"

Tweede stap van het voorstel "Een overzichtelijke lessite" (Joost: "bouw maar").
- SE-pagina's (één tot drie hoofdstukken): Leren en Oefenen zijn nu tabbladen. Je ziet één deel tegelijk; de balk "1 Leren · 2 Oefenen" wisselt. Onderaan Leren staat "Klaar met leren? Ga naar Oefenen". Welk deel open staat volgt het anker, dus alle oude links (…#oefenen, #oefense, #powerpoints, #filmpjes) werken nog. SE 2 jaar 4 op de telefoon: van ongeveer 10 naar 6 schermen per deel. Code: `seTabs` in `economie.js`.
- Economie-startpagina: de lange lijst "Leren en oefenen op één plek" (25 hoofdstukken door elkaar) is weg; die stonden ook al op de jaarpagina's. Jaar 3 mavo en jaar 3 havo/vwo hebben elk een eigen kaart, dus geen aparte niveaukeuze meer. Op de telefoon van 14 naar 4 schermen.
- Jaar 3 mavo: de delen heten nu Leren en Oefenen (waren Informatie en Leerlab, sinds 11 dec), zoals overal op de site. De links (`&deel=informatie`, `&deel=leerlab`) zijn gelijk gebleven.
- Homepage: bovenaan "Verder waar je was" met de laatste economiepagina (nieuwe sleutel `gv-laatst-v1`, alleen op het apparaat, verloopt na 60 dagen). Geschiedenis doet nog niet mee.
- Versie `economie.js`/`economie.css` naar `?v=20261212g`.
- Getest (Playwright, 375 en 820 px, licht en donker): startpagina Economie, jaar 3 mavo en Oefenen, SE 2 en SE 3.13 wisselen tussen Leren en Oefenen, de route van de onderdelen bij SE 2 (terug scrolt naar het onderdeel), homepage met "Verder waar je was". Geen horizontaal scrollen, geen consolefouten. vragencheck, linkcheck, a11ycheck op 0.
- Niet getest: echte iPad. Controleren: of Joost de nieuwe namen Leren en Oefenen bij jaar 3 goed vindt (terugzetten is één regel per naam).
- Volgt nog: één vaste balk op de geschiedenis-leeromgevingen en de games, en "Verder waar je was" voor geschiedenis.

## 2026-12-12 · Eén onderdeel tegelijk, met een vaste weg terug naar het Oefenlab

Joost verdwaalde op de site. Bij SE 2 (4 mavo) opende "Oefenen" bij Box 1 de hele oefenomgeving van H6 (zeven knoppen bovenaan, zeven eronder) en terug kon alleen met het pijltje van de browser. Zijn idee: per onderdeel een eigen pagina, alleen te bereiken vanuit het Oefenlab, met een weg terug. Eerste stap van het voorstel "Een overzichtelijke lessite".
- Nieuw: `economie/onderdeel.js`. Op `h.html`, alle `oefen.html` en alle `toets.html`.
- Een knop van een onderdeel (Uitleg, Oefenen, Toets) krijgt `?od=<onderdeel>.<knop>`. Dan staat bovenaan een vaste groene balk: "‹ Oefenlab SE 2", "Onderdeel 2 van 5 · Box 1" en de stappen 1 Uitleg, 2 Oefenen, 3 Toets. De eigen kop, tabbladen en de keuzeknoppen van de rekentrainer zijn weg, dus je ziet alleen dit onderdeel. Onderaan: "Volgende: Box 3 →" en "Terug naar het Oefenlab".
- Terug op de SE-pagina scrolt de pagina naar het onderdeel waar je was. Wie Oefenen of de Toets van een onderdeel opent, krijgt een vinkje en "gedaan" bij dat onderdeel (nieuwe sleutel `eco-onderdeel-gedaan-v1`, per SE).
- Elke andere tegel uit het Oefenlab van een SE-pagina (ook SE 3.13 en de andere SE's) krijgt `?vse=1`: bovenaan de balk "‹ Terug naar het Oefenlab van SE …".
- De route staat in `sessionStorage` (`eco-onderdeel-v1`), gezet bij de klik op de SE-pagina (`odKlik` in `economie.js`). Wie een link zonder die route opent (gedeeld, nieuw tabblad), ziet de pagina zoals altijd. Geen bestaande sleutel of deep link veranderd.
- Bouwscripts: `bouw-oefen.py` en `bouw-toets.py` zetten de scripttag erin; alle oefen- en toetspagina's zijn opnieuw gebouwd. Daardoor kwamen ook eerdere, nog niet gebouwde verbeteringen mee (o.a. de punten van de toetsen H3 jaar 3 op de oefenpagina kloppen weer). `bouw-oefen.py j4h1` liep vast op een film zonder paragraaf; opgelost.
- Versie `economie.js`/`economie.css` naar `?v=20261212f`.
- Getest (Playwright, 375 en 820 px, licht en donker): SE 2 → H6 → Box 1 Oefenen, Toets, Uitleg, Volgende onderdeel, terug (scrolt naar het onderdeel, vinkje staat); tegel uit "Meer oefenen"; SE 3.13 → Rekentrainer → terug. Geen horizontaal scrollen, geen consolefouten (alleen Drive, dat in de testomgeving geblokkeerd is). vragencheck, linkcheck en a11ycheck op 0.
- Niet getest: op een echte iPad in Safari. Controleren: of de balk op de telefoon niet te hoog is (twee regels).
- Volgt (zie het voorstel): één vaste balk op alle pagina's, Leren | Oefenen als tabbladen op SE- en hoofdstukpagina's, startscherm "Verder waar je was", overal dezelfde namen.
## 2026-12-12 · Boekje 1: examentraining met bronvragen

- Nieuw: `boekje-2/examentraining.html?b=1`, dezelfde pagina als bij boekje 2 (één vraag tegelijk, nakijkpunten, score), met 14 vragen bij zeven oude bronnen uit de boektekst van de docent ("industriele samenleving Stukken tekst"): Herbergram 1832, Vissering 1847, Regout 1887, Wijnen 1874, dokter Penn 1859, Tilburg 1887, brief van Anton Philips. Bronnen ingekort en in makkelijke woorden ("naar ..."); moderne boekfragmenten (Van Tijn, Van Waarden, Van het Reve) bewust niet gebruikt. Data in `data/examen-b1.js`, opslag in nieuwe sleutels `b1-examen-*`. Boekje 2 blijft precies hetzelfde (`b2-examen-*`).
- `boekje-1.html` Stap 3 heeft nu "Examentraining"; bij Spotprenten staat een andere uitleg zodat er niet twee keer "zoals op het examen" staat.
- Gecontroleerd door een lichte agent (Sonnet) tegen de boektekst: feiten kloppen; 11 punten over duidelijkheid verwerkt (o.a. vraag noemt alles waarop nagekeken wordt, "na 1945" in plaats van "na de oorlog", bron Wijnen niet zachter maken).
- Keuze: de twee "kies alle juiste"-vragen hebben 5 opties, net als bij boekje 2 (geen gewone meerkeuze).
- Getest: Playwright 375 px donker en 820 px licht, boekje 1 en boekje 2, vragen maken, nakijken, score, opslag; geen overloop, geen JS-fouten.
- Docent: kijk de vragen en nakijkpunten na, vooral vraag 4 en 6 (eigen afleiding over de fabrikant en Regout).

## 2026-12-12 · Geschiedenis 3 mavo: link naar het Oefenlab per hoofdstuk werkt

- `app.html#H3-lab` (en `boekje-2/app.html#H2-lab` enz.) opende wel het Oefenlab, maar flashcards, tijdlijn, oorzaak-gevolg en quiz stonden op "Alles". Nu staan ze meteen op dat hoofdstuk. Links zonder `-lab` blijven hetzelfde.
- "Oefen begrippen" in de Lesstof blijft: het is een knop naar het Oefenlab, geen oefening tussen de lesstof.
- Getest: Playwright op 375 px, boekje 1 `#H3-lab`, boekje 2 `#H2-lab` en `#H2`, geen JS-fouten. Drie controles op 0.

## 2026-12-12 · Toets op maat: na de uitslag meteen een nieuwe oefentoets, met keuze niveau en soort vragen

Wens van Joost: na de starttoets ziet de leerling wat nog beter kan, en maakt dan met één knop een nieuwe oefentoets over die onderwerpen. Eerst kiest de leerling het niveau en het soort vragen.
- Uitslagscherm (onder "Dit moet je nog doen"): een groen paneel "Maak een nieuwe oefentoets over wat je nog moet oefenen". Keuze niveau (1, 2 of 3 sterren, standaard het niveau van de toets) en soort (Gemengd, Meerkeuze, Open vragen, Rekenen). De knop "Maak mijn nieuwe oefentoets" zet meteen een nieuwe toets klaar uit de vragenbank, met vragen die de leerling nog niet had. Die wordt weer nagekeken (meerkeuze en rekenen vast, open vragen met de AI) en daarna staat het paneel er weer. Ging alles goed, dan stelt het paneel alle onderwerpen één niveau hoger voor. "Zelf onderwerpen kiezen" opent de toets op maat.
- Toets op maat: nieuwe stap 3 "Welke soort vragen?". Meerkeuze telt ook goed/fout en indelen mee; open vragen zijn de uitlegvragen (die bestaan alleen op 3 sterren, dus bij open vragen kan het niveau hoger uitvallen). Heeft een onderwerp geen vragen van die soort, dan krijgt de leerling daar een andere soort vraag; dat staat er dan bij.
- In de gedeelde motor (`BANKJS` in `bouw-toets.py`), dus voor SE 2 (se56, j4h5, j4h6) en H3 jaar 3 (j3h3). De sleutel `eco-maat-*-v1` is gelijk gebleven (alleen een veld `soort` erbij). De starttoets-links zetten de soort terug op Gemengd.
- Getest (Playwright, 375 en 820 px, licht en donker): starttoets maken, inleveren, paneel, nieuwe toets met elke soort (rekenen: alleen rekenvragen; meerkeuze: alleen meerkeuze, goed/fout en indelen), daarna weer het paneel; jaar 3 vanaf kant-en-klare toets 1. Geen consolefouten, geen horizontaal scrollen. vragencheck, linkcheck en a11ycheck op 0.
- Niet getest: het AI-nakijken van open vragen (Worker niet bereikbaar vanuit de testomgeving).

## 2026-12-12 · Nieuwe uitlegfilms H6 (4 mavo)

- Wat: de vijf nieuwe uitlegfilms die Joost met Claude maakte (project "uitleg films maken") staan bij H6: Van bruto naar netto en Belastbaar inkomen (6.1), Schijventarief box 1, Box 3 en Te betalen belasting (6.2). Elke film heeft een knop naar de passende oefening in de rekentrainer.
- De drie oude YouTube-films van H6 zijn weg (Joost: "die oude filmpjes van mij mag je weghalen"). De uitleg in klikstappen blijft.
- Uitzondering op "geen mp4 in de repo", net als bij H3 (PR 45): de films (2,7 tot 6,2 MB, 1280 px) staan in `economie/j4h6/films/` en via `j4h6/bron/films.json`.
- H5: er zijn geen nieuwe H5-films gevonden in Downloads. De oude H5-films blijven daarom staan, anders heeft H5 geen films.
- Getest: alle 9 films van H6 in "Alle filmpjes" op de SE-pagina openen, de mp4 speelt (Van bruto naar netto, 2:12), 375 px zonder horizontaal scrollen, geen consolefouten. vragencheck, linkcheck en a11ycheck op 0.
- Controleren: "Te betalen belasting" is nog een proefversie.

## 2026-12-12 · H5 en H6 (4 mavo): ontbrekende onderwerpen erbij, rekenvragen in één vak

De docent vroeg of de onderwerpen in de toets op maat alle stof van de paragrafen dekken. De lijst is naast zijn PowerPoints van 2026 gelegd. Wat ontbrak, is aangevuld (91 nieuwe vragen, 1 tot 3 sterren, alleen stof uit de dia's):
- 5.2 `groei` heet nu "Economische groei, recessie, crisis en stimuleren", met vragen over crisis en conjuncturele werkloosheid.
- 5.3 nieuw: `toeslag` "Toeslagen en de bijstand".
- 5.4 nieuw: `koopkracht` "Prinsjesdag, tekort aanpakken en koopkracht" en `schuldbbp` "Staatsschuld en tekort in procenten van het bbp" (rekenen; zelf gekozen getallen, door het script uitgerekend en met de hand nagerekend).
- 6.1 nieuw: `aangifte` "Aangifte, aanslag en voorheffing"; `aftrek` heet nu "Boxen, plusposten en aftrekposten" (de bijtelling hoort erbij).
- 6.3 `nivel` met vragen over maatregelen die nivelleren of denivelleren.
Bestaande vragen houden hun id (nieuwe vragen staan achteraan). Bestanden: `j4h5/bron/vb55.py`, `j4h6/bron/vb6e.py`. H5 heeft nu 397 vragen, H6 261.

Rekenvragen: zoals de docent bij H3 vroeg (besluit 8) staat er geen apart formulevak meer; berekening en antwoord staan in één vak en de AI kijkt dat na. Dat geldt nu ook voor de vragenbanken van H5 en H6 en voor de kant-en-klare toetsen `se56`, `j4h5` en `j4h6` (`een_vak_opgaven`). Het aantal punten van die toetsen verandert daardoor.

Getest: de drie checks op 0; browsertest 375 en 820 px, licht en donker, geen consolefouten. Niet getest: het nakijken van de nieuwe vakken door de AI (de Worker is hier niet bereikbaar).

## 2026-12-12 · SE 2 (4 mavo): alle links nagelopen, één kapot beeld hersteld

De docent meldde dat op de SE 2-pagina niet alles meer werkte. Alle 51 links van de pagina (Leren, Oefenlab H5, H6, allebei met rekenen en theorie, toetsen op maat, rekentrainer, quiz, racer) zijn automatisch geopend en nagelopen op 820 px. Kapot: in paragraaf 6.2 een plaatje (`img/foto/j4h6/vermogen.webp` bestaat niet meer). Hersteld: de lesapp-beelden van H6 heten nu `heffingskorting` (het oude beeld staat ook als `img/j4h6/heffingskorting.jpg`), zodat zowel de lesapp als de leeromgeving een bestaand beeld vinden. De filmpjes van YouTube en Google Drive konden hier niet getest worden (die zijn vanuit deze omgeving niet bereikbaar).

## 2026-12-12 · H6 (4 mavo): studiekosten eruit, bijtelling blijft

Keuze van de docent (12 dec): studiekosten zijn sinds 2022 geen aftrekpost meer, dus ze gaan uit het oefenmateriaal. De bijtelling blijft, zoals in zijn dia's en werkbladen van 2026.
- Vragenbank H6 (`vb6a.py`): belastbaar-1-06 rekent nu met reiskosten voor het openbaar vervoer in plaats van studiekosten; de opgaven "Alle bedragen van ..." (3 sterren) hebben geen studiekosten meer (wel giften en reiskosten); de stelling over studiekosten is vervangen door een over reiskosten. Tip bij het onderwerp aangepast.
- Rekentrainer (`reken.js`): de sommen met 3 sterren hebben geen studiekosten meer.
- Uitleg in klikstappen "Belastbaar inkomen" (Sophie): zonder studiekosten. Aftrekposten €8.040, belastbaar inkomen €46.444.
- Alle nieuwe bedragen twee keer nagerekend (door het script en met de hand: belastbaar-1-06, 3-02, 3-03 en de uitleg van Sophie).

Getest: de drie checks op 0; browsertest 375 en 820 px, licht en donker, geen consolefouten; in de rekentrainer en de oefenomgeving komt het woord studiekosten niet meer voor. Let op: de werkbladen van de docent zelf (Drive) noemen nog studiekosten.

## 12 december 2026: H3 rekenvragen: berekening en antwoord in één vak (oordeel van Joost)

**Wat**: Joost schreef in het beoordelingsplatform (enkel-1-01, enkel-2-01, enkel-3-01): geen formules opschrijven, behalve bij de basisformules aan het begin van het jaar; berekening en antwoord in hetzelfde vak; Haiku kijkt na. Dat geldt voor alle rekenvragen.
- `economie/vragenbank.py`: `een_vak()` haalt het formulevak weg en maakt van berekening + getal één open vak ("Berekening en antwoord: ..."), met antwoordmodel en nakijkpunten (juiste berekening, juiste antwoord). Ook een los getal bij een rekenvraag ("Bereken ...", "Hoeveel ...") wordt zo'n vak. Een getal opzoeken (groeifactor, termijnbedrag uit de tabel) blijft een invulvak. Elke vragenbank krijgt dit bij opnieuw bouwen; nu alleen H3 opnieuw gebouwd.
- H3 oefentoetsen t1-t4 via `een_vak_opgaven()` in `toetsen.py`. Punten: t2 46 → 45, t3 58 → 54 (formulevakken weg), t1 en t4 gelijk.
- `bouw-toets.py`: de uitleg boven een toets zegt bij zulke toetsen "schrijf je berekening en je antwoord samen in het vak". Alle toetsen opnieuw gebouwd (alleen die tekstregel veranderd).
- Besluit 8 in `docs/besluiten.md`, regel in `CLAUDE.md` aangepast.

**Getest**: drie controles (linkcheck: alleen de 2 bekende kapotte links naar `img/j4h6/heffingskorting.jpg`, niet van deze wijziging). Playwright: t1-t4 met de sleutel (375 en 820 px, licht en donker), toets op maat helemaal, alle 28 toetsen openen: geen fouten. Niet getest: het nakijken door Haiku zelf (Worker niet bereikbaar vanuit de container). Zonder Worker kijkt de leerling zelf na met het antwoordmodel.

**Docent controleren**: maak één rekenvraag op de live site en kijk of Haiku berekening en antwoord goed nakijkt. Halfgemaakte oefentoetsen t1-t4 op een iPad kunnen na deze wijziging lege vakken tonen; opnieuw beginnen lost dat op.

## 2026-12-12 · Poederrit: meteen grinden op de skilift, één tik eraf, trick-pijlen in de lucht

- **Skilift**: kom je na een sprong bij de liftkabel, dan grind je meteen. De kabel vangt je ruim op (ook net ernaast of net eronder). Op de kabel of een rail is één tik op het scherm genoeg om eraf te springen; van de kabel spring je extra hoog. De kabel waar je net vanaf sprong, vangt je niet opnieuw. Onder en na de kabel staan minder bomen, zodat je vrij landt.
- **Trick-pijlen**: op de iPad verschijnen in een sprong pijlen rond je snowboarder: ↑ Backflip, ↖ ↗ Cork, ← → 360, ↓ Grab. Zo zie je welke veeg welke trick geeft. Op een rail of de kabel staat "Tik om eraf te springen".
- **Nieuwe veeg**: schuin omhoog is een cork (flip en 360 tegelijk). Op het geheugensteuntje rechtsonder staat de cork erbij.
- **Landen**: een geveegde trick die bij de landing nog niet af is, maakt het spel af (bijna klaar) of zet je recht neer (de trick telt dan niet). Het spel kijkt ook naar een bult vlak voor je. Zo val je nooit door vegen.
- Dubbele tip op de rail weggehaald (de tekst "Tik om eraf te springen" staat er al).
- Versie `?v=20261212j`.

Getest (Chromium, iPad- en iPhone-emulatie, licht en donker): vier keer naar de skilift gereden (recht, 70 en 100 naast de kabel, met en zonder extra sprong): elke keer meteen grinden, en met één tik eraf. Zes rondes van acht veegcombinaties op iPad en telefoon: nul keer gevallen. Trick-pijlen verschijnen in de sprong. Geen consolefouten, geen horizontaal scrollen, de drie checks op 0. Niet getest op een echte iPad.

## 2026-12-12 · SE 2 (4 mavo): verbeterd na een test door een leerling-agent

Een leerling-agent (Sonnet) deed de hele SE-pagina na: alle knoppen, de rekentrainer van H6 (10 sommen per soort, zelf nagerekend), beide starttoetsen en een toets op maat. Rekenfouten: geen. Wat daarna is aangepast:
- De oefen-SE heette op de toetspagina nog "H5, H6 en H7 (3 mavo)"; nu "H5 en H6".
- Starttoets theorie op 1 ster (was 2): minder zware uitlegvragen. Op de tegel staat nu hoe lang een starttoets duurt.
- De tegel "Toets op maat" bij H5 vinkte alle 16 onderwerpen aan (32 vragen). Nu opent hij de toets op maat van H5 zonder iets aan te vinken; de leerling kiest zelf. De knop Toets bij Theorie (H6) geeft 1 vraag per onderwerp.
- Zin op de tegels: "Kies zelf je onderwerpen en het niveau: 1, 2 of 3 sterren."
- Toets op maat: het getal "2 gekozen" viel op de iPad over de naam van de paragraaf; tot 900 px is het nu weg (geldt voor alle toetsen op maat).
- Nagekeken: de bedragen uit de Miljoenennota 2027 in de vragen (€516,8 en €481,2 miljard) staan zo in de dia's van de docent.
- Versie `?v=20261212e`.

Niet aangepast (keuze of later): bijtelling en studiekosten (vraag aan de docent: zijn werkbladen van 2026 rekenen ermee, zijn besluit van 19 nov niet, en studiekosten zijn sinds 2022 niet meer aftrekbaar); het lange blok "Dit moet je nog doen" na een toets en de knoppen "Probeer AI-nakijken opnieuw" als de AI niet bereikbaar is (dat is de motor van alle toetsen, apart oppakken).

Getest: de drie checks op 0; browsertest 375 en 820 px, licht en donker, geen consolefouten.

## 2026-12-12 · Toets op maat: de link vanaf de SE-pagina landt altijd bij de toets op maat

- **Wat**: de knop "Toets op maat" op een SE-pagina opent `toets.html?van=se#maat` en schuift naar het blok Toets op maat. Bij de eerste keer laden (lettertypes nog niet binnen) kwam je op een iPad soms bij de kant-en-klare oefentoetsen uit, omdat de pagina tijdens het schuiven nog van hoogte veranderde (gevonden door de UX-agent). Nu schuift de pagina nog een keer als de lettertypes geladen zijn.
- Geldt voor alle toetsen met een toets op maat uit een vragenbank (H3 jaar 3, SE 2 van 4 mavo en H5/H6 jaar 4).

Getest: `bouw-toets.py` opnieuw voor alle toetsen (alleen de vier toetsen met een vragenbank veranderen); de drie checks op 0; de link drie keer geopend op 820 en 375 px: het blok Toets op maat staat bovenaan; toets op maat van H3 ingevuld met de sleutel: nergens "fout".

## 12 december 2026: H3 taalcontrole oefentoetsen en vragenbank

**Wat**: twee taal-agents (Sonnet) lazen alle vragen van de oefentoetsen t1-t4 en de vragenbank van H3 als zwakke lezer. Ze vonden 53 punten; rekenwerk klopte overal. Doorgevoerd (alleen tekst, geen getallen, antwoorden of punten):
- Lange zinnen en dubbele opdrachten gesplitst (saldo, aandelen, ruil, opa en inflatie, bijschrijvingen en afschrijvingen).
- Vragen zeggen nu precies wat er nagekeken wordt: "Zeg ook wie het verschil in rente krijgt" (t1 7b, t4 8), "waarom je bij bank B meer rente krijgt" (samengestelde rente 3 sterren), modelantwoord t3 7 noemt de twee percentages.
- Verwarrende woorden: "zitbank" in plaats van "bank" (meubel), "als je iets moet betalen" in plaats van "als er een rekening komt", "zet geld opzij" in plaats van "achter de hand" en "buffer", "wisselkoers" in plaats van "koers" bij vreemd geld, "beginbedrag" in plaats van "begingetal", "hooguit" in plaats van "niet meer dan".
- Kleine fouten: "het product" zonder product (lenen 2 sterren), "huis" en "woning" door elkaar, t1 vraag 2a "Je rekent een ijsje af" (leek op rekenmiddel).
- Bewust niet veranderd: woorden uit de les blijven, ook als ze moeilijk zijn (koopkracht, looptijd, termijnbedrag, inleg, transactiekosten, koers bij aandelen).

**Getest**: antwoorden en punten van alle 240 vragen en t1-t4 gelijk aan de vorige versie (script). Drie controles 0. Playwright: t1-t4 met de sleutel op 375 en 820 px, toets op maat helemaal: geen fouten. 97 vragen hebben een nieuwe vingerafdruk; het beoordelingsplatform is bijgewerkt.

## 2026-12-12 · Alle oefentoetsen economie: keuzerijen netjes onder elkaar

- **Wat**: bij opgaven met situaties of stellingen ("Kies bij elke situatie de juiste geldfunctie", "Goed of fout?") stonden de knoppen achter de zin. Op 820 px viel daardoor soms één knop alleen op de volgende regel; het zag er rafelig uit (gevonden door de UX-agent). Nu staat eerst de zin op een eigen regel, in gewone tekstkleur, en daaronder de knoppen. Tussen de rijen staat een dunne lijn. Zo lees je eerst de situatie en kies je dan.
- Geldt voor alle oefentoetsen van economie en voor de toets op maat (`bouw-toets.py`, klasse `kz`).

Getest: alle 28 toetsen opnieuw gebouwd; de drie checks op 0; op 820 px (licht) en 375 px (donker) bekeken; alle 28 toetsen geopend zonder JS-fouten; oefentoetsen en toets op maat van H3 ingevuld met de sleutel: nergens "fout".

## 2026-12-12 · Alle oefentoetsen economie: stoppen en later verder, kortere kop bij het cijfer

- **Wat**: tijdens een toets kon je alleen weg via Inleveren (de UX-agent vond geen uitgang). In het overzicht staat nu de knop "Stoppen, later verder". Je antwoorden blijven bewaard; open je de toets opnieuw, dan ga je verder bij dezelfde vraag.
- De kop boven het cijfer was lang: "Je cijfer (voorlopig, tot je de open vragen hebt nagekeken)". Nu: "Je cijfer (voorlopig)". De uitleg eronder zegt al dat je de uitlegvragen nog nakijkt.

Getest: `bouw-toets.py` voor alle 28 toetsen; de drie checks op 0; op 375 px (donker) en 820 px (licht): toets openen, naar vraag 3, overzicht, stoppen: keuzescherm met "Bezig", weer openen gaat verder bij vraag 3; alle 28 toetsen geopend zonder JS-fouten; oefentoetsen H3 ingevuld met de sleutel: nergens "fout".

## 2026-12-12 · Alle oefentoetsen economie: beter leesbaar in donker, duidelijke melding bij inleveren

- **Wat**: een UX-agent (Sonnet) liep als leerling door SE 3.13 (SE-pagina, oefentoets, toets op maat, Oefenlab) op 820 px (licht) en 375 px (donker). Twee fouten zaten in alle oefentoetsen van economie (`bouw-toets.py`), dus die zijn overal verbeterd:
  - **Donker**: kleine gekleurde tekst ("OPGAVE 1 · 5 PUNTEN", "OEFENTOETS", het cijfer, "Nog oefenen") had maar ongeveer 3:1 contrast op de donkere achtergrond. In donker zijn die nu lichter (koraal `#ff8d90`, lichtrood, lichtgroen, licht-teal). In licht verandert niets.
  - **Overzicht en inleveren**: de melding telde antwoordvakken ("Je hebt nog 44 antwoorden open" bij een toets van 10 vragen). Nu: "Nog niet af: 3 van de 10 vragen."
- **Bekeken en zo gelaten**: de uitleg boven de toets staat al alleen bij vraag 1; meerdere stellingen in één opgave horen bij die opgave; de knoppen naar de oefentoetsen op de SE-pagina zijn snelkoppelingen; eerst de oefentoetsen en daaronder de toets op maat is de wens van de docent.

Getest: `bouw-toets.py` voor alle 28 toetsen (alleen deze twee dingen veranderd); de drie checks op 0; alle 28 toetsen geopend op 375 px (donker): overzicht en melding kloppen, geen horizontaal scrollen, geen JS-fouten; oefentoetsen en toets op maat van H3 ingevuld met de sleutel (375 licht, 820 donker): nergens "fout"; gemeten tekstkleur: donker `#ff8d90`, licht `#c2484d`.

## 2026-12-12 · H3: taalcontrole van de leeromgeving en het Oefenlab

- **Wat**: een taal-agent (Sonnet) las alle teksten van H3 die leerlingen zien in de leeromgeving en het Oefenlab: paragrafen, leerdoelen, Check jezelf, begrippen, quiz, sorteren, filmpjes en de tips bij de toets op maat. De rekensommen en voorbeelden klopten. Verbeterd:
  - Check jezelf 3.2: in "Waar hangt het af hoeveel rente je krijgt?" ontbrak "van". Nu: "Wat bepaalt hoeveel rente je krijgt?" Bij 3.3 net zo: "Wat bepaalt hoe hoog de kredietkosten zijn?"
  - Leerdoel: "Ik weet wat een creditsaldo en een debetsaldo zijn."
  - Quiz: bij "Welke naam is geen andere naam voor een betaalrekening?" was "Bankrekening" een fout antwoord, maar een spaarrekening is ook een bankrekening. Nu: "Welke rekening is géén betaalrekening?" met "Rekening waarmee je pint" als fout antwoord.
  - Quiz: "Wie zorgt voor het aanbod van geld?" Bij de vraag over het spaardeposito zegt de uitleg nu waarom er geen rente op rente komt.
  - Tip bij Enkelvoudige rente (toets op maat): "Reken daarna keer het aantal jaren."
- **Ook nagelopen**: de leeromgeving per paragraaf (dia's, filmpjes, begrippen, Check jezelf) op 375 en 820 px. Alles werkt. De voortgang van Check jezelf blijft staan, want die is per vraagnummer bewaard.

Getest: `vragen.py` (alleen de tip veranderd), `lesapp.py`, `maak-lesapp.py j3h3`, `bouw-oefen.py j3h3`, `bouw-racer.py j3h3`; de drie checks op 0; Oefenlab en racer op 375 px (licht) en 820 px (donker): geen horizontaal scrollen, geen consolefouten.
## 2026-12-12 · SE 2 van 4 mavo (H5 en H6): oefenen met keuze, vragenbanken, toets op maat

Het schoolexamen van januari gaat over hoofdstuk 5 en 6. De SE-pagina (`h.html?p=jaar-4/se-h5-en-h6`) is daarvoor opnieuw ingericht. Gebouwd in twee draden; dit is het geheel.

- **Kiezen in het Oefenlab**: H5 (vooral leren), H6 (vooral rekenen) of allebei samen. Bij "allebei" kiest de leerling rekenen of theorie en krijgt drie stappen: starttoets, toets op maat, oefen-SE. De keuze blijft bewaard op het apparaat (`eco-se56-keuze-v1`).
- **H6 per onderdeel**: belastbaar inkomen, box 1, box 3, te betalen belasting met geld terug of bijbetalen, en theorie. Per onderdeel: Uitleg, Oefenen (rekentrainer, nu ook box 3 en geld terug of bijbetalen) en Toets (toets op maat met alleen dat onderwerp).
- **Vragenbanken**: H5 334 vragen in 16 onderwerpen, H6 233 vragen in 11 onderwerpen, elk 1 tot 3 sterren (`j4h5/bron/vragen.py`, `j4h6/bron/vragen.py`). Alle getallen rekent het script uit. Zeven leerling-agents hebben alle vragen gemaakt: 0 fouten in de antwoorden; ruim 50 vragen zijn daarna duidelijker gemaakt (weggevers, dubbele stellingen, moeilijke woorden). Namen uit de voorbeelden van de docent zijn vervangen, stellingen en situaties staan geschud.
- **Toets op maat**: op `se56/toets.html` (beide hoofdstukken) en op `j4h5/toets.html` en `j4h6/toets.html` (één hoofdstuk). Opslag `eco-maat-se56-v1`, `eco-maat-j4h5-v1`, `eco-maat-j4h6-v1`.
- **Starttoetsen**: een toets op maat die al klaarstaat: alle rekenonderwerpen met 1 ster, of alle theorieonderwerpen met 2 sterren, 1 vraag per onderwerp (allebei ongeveer 35 minuten). Daarna zet de toets de zwakste onderwerpen klaar. Eigen keuze: zo hoeven er geen losse starttoetsen bij die apart onderhouden moeten worden.
- **Dia's**: alle acht PowerPoints van 2026 opnieuw met klikstappen (152 dia's). Op de voorbeeld-jaaropgave (6.1 dia 9 en 6.2 dia 18) zijn naam, adres en BSN weggehaald.
- **Beelden**: de AI-illustraties uit Gemini staan nu op de hoofdstukpagina's van H5 en H6; de SE-pagina en de jaarpagina tonen het beeld uit Flow (bureau met uitzicht op het Binnenhof). In de hero van de toetsen staat ook een eigen beeld.
- **Games**: Edu-Racer bij H5 en H6 (ook als tegel in het Oefenlab).
- **H7 uit het boek van 3 mavo** staat niet meer op deze pagina; de docent zei op 12 dec dat het SE over H5 en H6 gaat. De oefen-SE (`se56`, t1) is niet veranderd, alleen de titel; daar staan nog een paar vragen over de overheid die bij H7 horen.
- `economie.js` en `.css`: versie `?v=20261212d`.

Getest: de drie checks op 0; browsertest op 375 en 820 px, licht en donker, van de SE-pagina, beide hoofdstukpagina's, oefenomgevingen, toetspagina's, de racer en de jaarpagina: geen horizontaal scrollen, geen consolefouten (alleen Drive en YouTube zijn hier niet bereikbaar). Starttoetsen en toets op maat met een 3-sterren aangifte-opgave geopend. Niet getest: op een echte iPad, en het nakijken met de AI (de Worker is hier niet bereikbaar).

Wat de docent moet controleren:
- Hoort H7 (boek 3 mavo) nog bij dit SE?
- Studiekosten en bijtelling in het belastbaar inkomen: in de werkbladen van 2026 wel, in het besluit van 19 nov niet. Nu staan ze in een paar vragen (belastbaar-1-06, 1-07, 3-01 t/m 3-03, 3-06) en in de rekentrainer.
- Box 3 rekenen we in centen. Eén oude dia rondt naar beneden af.
- Kinderbijslag: sociale voorziening (dia 2026) of volksverzekering (invulschema)?
- De Lorenzcurve staat niet in de dia's van 2026 en dus ook niet in de vragen.

## 2026-12-12 · H3: de verbeteringen van vandaag nagelopen door een nieuwe leerling-agent

- **Wat**: een nieuwe leerling-agent (Sonnet) maakte blind alleen de vragen die vandaag zijn aangepast: 27 opgaven uit de vier oefentoetsen, 3 vragen uit de vragenbank, 7 onderdelen van het Oefenlab en 13 uit de Edu-Racer (197 antwoordvakken). Alle 152 gesloten antwoorden klopten en de 45 open antwoorden kwamen overeen met het nakijkmodel. De verbeteringen werken dus. Wat de agent nog onduidelijk vond, is aangepast:
  - **Wisselkoers met twee koersen** (oefentoets 2 en 3 sterren): de vraag zegt nu "Zij koopt dus ponden van de bank" en "Zij verkoopt die ponden weer aan de bank" (bij dollars net zo). Zo weet je welke kolom van de tabel je neemt.
  - **Bankafschrift van Mila** (3 sterren): "het saldo op 25 oktober" kon twee dingen zijn, vóór of na haar loon van die dag. Nu: "vlak voordat haar loon op 25 oktober binnenkwam".
  - **De bank in het midden** (3 sterren): het woord "renteverschil" staat niet in de les; de les zegt "verschil in rente". De vraag zegt nu: "Gebruik de twee percentages."
  - **Koerswinst** (3 sterren): de vraag legt het woord uit ("Die winst heet koerswinst"). In de Edu-Racer staat nu "de winst op de aandelen plus het dividend".
  - **Geldfuncties** (2 sterren): "Jip rekent uit hoeveel euro hij nog nodig heeft" leek ook op sparen. Nu: "De fiets kost in de winkel €350" (rekenmiddel).
  - **Sorteren sparen of beleggen** (Oefenlab en racer): "De waarde kan dalen" past ook bij spaargeld (koopkracht). Nu: "De koers kan dalen".
  - **Edu-Racer**: korte vragen zijn echte vragen ("Meer rente, zelfde percentage?", "Spaargeld +1%, fiets +3%: koopkracht?"). Het foute antwoord "Rente kan niet dalen" was bij een spaardeposito half waar; nu "Spaarders krijgen dividend". In de sorteerset enkelvoudige of samengestelde rente zijn twee kaartjes weg die hetzelfde zeiden als een ander kaartje; er kwam een voorbeeld met getallen bij ("€1.000 met 2%: elk jaar €20 rente").
  - **Vragenbank** beleggen-2-01: "Een verzamelaar koopt een oude sportauto" werd "Daan koopt een oude sportauto".
- Aantal vragen, antwoordvakken en punten zijn gelijk gebleven, dus een half gemaakte oefentoets blijft kloppen. Het beoordelingsplatform heeft de nieuwe versie van de vragen.

Getest: `vragen.py`, `toetsen.py`, `bouw-toets.py j3h3`, `lesapp.py`, `maak-lesapp.py j3h3`, `bouw-oefen.py j3h3` en `bouw-racer.py j3h3` gebouwd; de drie checks op 0; de vier oefentoetsen ingevuld met de sleutel op 375 px (licht) en 820 px (donker): nergens "fout", geen horizontaal scrollen, geen consolefouten; Oefenlab en racer op 375 en 820 px zonder fouten. Niet getest: het nakijken van de open vragen door de AI (Worker niet bereikbaar vanuit de testomgeving).
## 2026-12-12 · Poederrit: veeg-tricks lukken altijd, trick-knoppen weg op de iPad

- **Nooit meer scheef landen door vegen**: een geveegde trick komt er alleen bij als hij nog voor de landing af kan. Veeg je te laat, dan hoor je een zacht tikje en krijg je één keer de tip "Veeg vroeg in je sprong". Zo kun je wild vegen zonder te vallen.
- **Hobbeltjes**: op een bobbel ben je heel even los van de grond. Een veeg omhoog gaf daar eerst een mislukte flip. Nu telt een laag hobbeltje als grond: veeg omhoog is dan gewoon springen.
- **iPad en telefoon**: de knoppen Indy, Method en Flip rechtsonder zijn weg. Daar staat nu een klein geheugensteuntje ("Veeg: ↑ spring · flip, ←→ 360, ↓ grab") boven de knop Spring. Op de laptop blijven alle knoppen en toetsen.
- Een zacht geluidje bij elke geveegde trick.
- Versie `?v=20261212i`.

Getest (Chromium, iPad- en iPhone-emulatie, licht en donker): echte veegbewegingen op het scherm, acht combinaties (backflip, 360, 720, grab, cork, dubbele backflip, dubbele cork, vijf vegen achter elkaar): nul keer scheef geland. Vinger links vasthouden in de lucht stuurt bij (ongeveer 200 tot 250 eenheden opzij in een halve seconde). Geen horizontaal scrollen, geen consolefouten, de drie checks op 0. Niet getest op een echte iPad: dat doet de docent.

## 2026-12-12 · Proef: een hero met diepte (twee lagen uit Gemini)

Nano Banana 3 kan een los voorwerp met doorzichtige achtergrond maken. Daarmee is een proef gebouwd: `economie/proef-diepte.html`. De kamer en het koffertje van Prinsjesdag zijn twee losse lagen (`economie/img/foto/diepte/`). Bij scrollen en bij bewegen van de muis schuift het koffertje iets anders dan de kamer, zodat het beeld diepte krijgt. Bij het openen zoomt de kamer rustig in en komt het koffertje erbij. Alleen `transform` en `opacity`; met "minder beweging" aan staat alles stil.

Erbij: één beeld uit Flow, `economie/img/foto/j4h5/se-overheid-belasting` (bureau met blauwe envelop, uitzicht op het Binnenhof), bedoeld als hero voor de SE over H5 en H6. In Flow is daarna alleen het schrift aangepast: het gekrabbel werd de kop "Te betalen belasting". Wat Flow kan staat in `docs/beelden-gemini.md`.

Ook erbij: vijf beelden voor geschiedenis boekje 1 (`img/flow/b1-kinderwetje`, `b1-staking`, `b1-distributie`, `b1-nijverheid`, `b1-gloeilampen`), zonder tekst, mensen van achteren of op afstand. Ze zijn nog niet geplaatst. Het zijn verbeeldingen, geen historische foto's; de docent kijkt of kleding, machines en werkplaats kloppen met wat hij vertelt.

De pagina is een proef en is nergens gelinkt. Ze is nog geen onderdeel van `economie.js`; dat komt pas als de docent het wil.

Getest: 375, 820 en 1280 px, licht en donker, geen horizontaal scrollen, geen consolefouten, de drie checks op 0. Niet getest: op een echte iPad in Safari. Wat de docent moet controleren: of hij dit effect op de hoofdstukpagina's wil.

## 2026-12-12 · Vragenbank H3: geen twee bijna gelijke vragen bij "De bank"

- **Wat**: bij De bank op 2 sterren waren twee vragen bijna hetzelfde (bank-2-03 en bank-2-05: allebei €20.000 spaargeld en 2% rente, alleen een andere lener). Een leerling die beide krijgt, rekent twee keer hetzelfde uit.
- **Hoe**: `vb34.py` kiest per vraag een ander spaarbedrag. bank-2-05 gaat nu over €25.000 met 2% rente, uitgeleend aan een bouwbedrijf tegen 6%. De andere vragen houden hun getallen. Een toets op maat die al klaarstaat, is op het apparaat bewaard en verandert niet.

Getest: `vragen.py` (240 vragen, alleen bank-2-05 veranderd), de drie checks op 0. Het beoordelingsplatform heeft de nieuwe versie van de vragen.

## 2026-12-12 · Poederrit: bijsturen in de lucht en tricks met vegen op de iPad

- **Bijsturen in de lucht**: houd je vinger links of rechts van je snowboarder, dan stuur je in de lucht die kant op (zonder te draaien). Met de knoppen of pijltjes op de laptop draai je in de lucht én stuur je een beetje bij.
- **Tricks met vegen** (iPad): veeg omhoog op de grond = springen (ook van een rail of de liftkabel). In de lucht: omhoog = backflip, opzij = 360 die kant op, omlaag = grab (nog een keer omlaag: Method, daarna Raket). Veeg vaker voor een dubbele trick, of combineer: omhoog + opzij is een cork. Een geveegde trick draait vanzelf af, net op tijd voor de landing, dus je landt hem strak als je op tijd veegt. Langzaam schuiven telt niet als veeg. De knoppen rechtsonder werken nog zoals eerst.
- **Camera** gaat iets meer mee omhoog bij hoge sprongen, zodat je snowboarder in beeld blijft.
- Uitleg ("Zo speel je") en de tips op een aanraakscherm aangepast.
- Versie `?v=20261212h`.

Getest (Chromium): veeg-tricks geven nette landingen (cork, backflip, dubbele backflip); vinger rechts in de lucht stuurt bij zonder te draaien; pijltje links in de lucht draait en stuurt; echte veegbewegingen met iPad-emulatie komen aan; geen consolefouten; de drie checks op 0. Niet getest op een echte iPad: dat doet de docent.

## 2026-12-12 · Edu-Racer H3: gespeeld door een leerling-agent

- **Wat**: een leerling-agent (Sonnet) speelde de Edu-Racer van H3 blind: de 57 korte vragen die je tijdens het racen krijgt, alle 59 rekenvragen en de 10 sorteersets (94 kaartjes). Alles klopte met de sleutel (210 van 210).
- **Verbeterd** (`j3h3/bron/racer.json`, `lesapp.py`, `bouw-racer.py`):
  - Korte vragen met twee goede antwoorden: bij "Zelfde bank en percentage, meer rente" was "Langer sparen" ook goed (nu "Lager spaarbedrag").
  - De koopkrachtvraag (rente 1%, inflatie 3%) stond twee keer met dezelfde korte vraag; de tweede gaat nu over Sanne en haar fiets ("Spaargeld +1%, fiets +3%").
  - Duidelijker: "Rood staan op betaalrekening" (salariskrediet), "Vraag naar geld komt van…", "Kosten voor geld wisselen" (provisie), "Sparen is veiliger, want…" met foute antwoorden die ergens op slaan, "Lening voor een auto" (consumptief krediet) in plaats van een antwoord met hetzelfde woord als het begrip, en "Dollar wordt meer waard" in plaats van "Geen dollars meer".
  - Sorteren (ook in het Oefenlab): "De rente komt bij je spaargeld" paste bij beide soorten rente, nu "Elk jaar meer rente"; "Lage rente" bij sparen werd "Je krijgt rente".
  - Rekenvraag aandelen met dividend: "Hoeveel verdient … in totaal aan koerswinst en dividend?"

Getest: `lesapp.py`, `maak-lesapp.py j3h3`, `bouw-oefen.py j3h3` en `bouw-racer.py j3h3` gebouwd (de racer controleert zelf de regels: 0 van 265 juiste antwoorden het langst); de drie checks op 0; racer en oefenomgeving op 375 px (licht) en 820 px (donker): geen foutmelding van het spel, geen horizontaal scrollen, geen consolefouten. Niet getest: een heel potje racen op een iPad.

## 2026-12-12 · Knoppen "Leren" en "Oefenen": de kop valt niet meer onder de balk

- **Wat**: op hoofdstuk- en SE-pagina's met de balk "1 Leren · 2 Oefenen" sprong een tik op "Oefenen" (of "Naar het Oefenlab") net te ver. De kleine kop "Deel 2 · Oefenen" en de bovenkant van "Het Oefenlab." vielen weg onder de vaste balk bovenin. Gevonden bij het nalopen van de SE 3.13-pagina op 375 px; jaar 2 H2 had hetzelfde.
- **Hoe**: `.rblk` (de grote blokken Leren en Oefenen) heeft nu `scroll-margin-top`. Na de sprong staat de kop 140 px van boven, net onder de balk, op 375, 820 en 1280 px.
- SE 3.13: de inleiding zei "maak de drie oefentoetsen", maar er zijn er vier (A, 1, 2 en 3 sterren) plus de toets op maat. Nu: "Leer eerst de stof. Oefen daarna en maak de oefentoetsen."
- Versie van `economie.js` en `economie.css`: `?v=20261212c`.

Getest: de drie checks op 0; in de browser op 375 (licht), 820 (donker) en 1280 px: de sprong naar Leren en Oefenen op SE 3.13 en jaar 2 H2 (kop staat onder de balk), en de startpagina, de jaarpagina van jaar 3 (start, Informatie, Leerlab), hoofdstuk 3, jaar 2 H2 en SE 1 van jaar 4: geen horizontaal scrollen, geen consolefouten. Niet getest op een echte iPad.

## 2026-12-12 · Vragenbank H3: kredietkosten 3 sterren met een uitlegvraag

- **Wat**: de leerling-agents vonden dat sommige 3-sterrenvragen vooral meer rekenwerk waren. Bij kredietkosten op 3 sterren (6 vragen) komt er nu een vraag d bij: "Leg uit waarom … niet een kortere looptijd kiest. Leg ook uit waarom … niet een langere looptijd kiest." Zo combineert de leerling de tabel, het maximale bedrag per maand en de kredietkosten, en legt het uit (3 sterren volgens CLAUDE.md: twee stappen combineren of uitleggen). Nagekeken door de AI op twee punten: korter is het bedrag per maand te hoog, langer betaal je langer rente.
- Saldo, bank en valuta op 3 sterren zijn bekeken en blijven zo: die combineren al twee stappen (eerste dag in de plus, provisie en terugwisselen, prijs omrekenen en vergelijken).

Getest: `vragen.py` (240 vragen), `bouw-toets.py j3h3`, `bouw-racer.py j3h3`; de drie checks op 0; in de browser een toets op maat met kredietkosten op 3 sterren ingevuld met de sleutel: nergens "fout", geen horizontaal scrollen, geen consolefouten. Niet getest: het nakijken van de nieuwe uitlegvraag door de AI (Worker niet bereikbaar vanuit de testomgeving).

## 2026-12-12 · Oefenlab H3 (jaar 3 mavo): nagelopen door een leerling-agent

- **Wat**: een leerling-agent (Sonnet) maakte blind de 49 quizvragen, de 6 sorteeropdrachten en 18 sommen uit de Rekentrainer van H3, en las de 41 begrippen na. Alles klopte met de sleutel: 88 van 88 en 18 van 18.
- **Verbeterd** (`j3h3/bron/lesapp.py` en `reken.js`):
  - Quiz: foute antwoorden die op het goede antwoord leken, zijn vervangen ("Wisselmiddel" en "Betaalmiddel" lijken op ruilmiddel; "Kredietsaldo" lijkt op creditsaldo; "Een voorschot op je salaris" bij salariskrediet). "Je rekent een broodje af" werd "Je betaalt een broodje": het woord "rekent" zette leerlingen op het verkeerde been.
  - Sorteren: "Spaardeposito" bij enkelvoudige of samengestelde rente was niet eenduidig; nu "Rente over alleen het beginbedrag". "Een broodje afrekenen" werd "Een broodje betalen".
  - Begrippen: enkelvoudige rente, samengestelde rente (met uitleg van het teken ^) en kredietkosten hebben nu een voorbeeld met getallen in plaats van alleen de formule; vraag en aanbod van geld hebben een echt voorbeeld; "Een bank kopen" werd "Een zitbank kopen".
  - Rekentrainer: bij wisselen staat "De bank rekent geen kosten"; "Betaalverzoek van een vriend" (bij) werd "Geld terug van een vriend"; bij aandelen "winst of verlies".
- De Edu-Racer H3 gebruikt dezelfde quiz en is opnieuw gebouwd.

Getest: `lesapp.py`, `maak-lesapp.py j3h3`, `bouw-oefen.py j3h3` en `bouw-racer.py j3h3` gebouwd; de drie checks op 0; oefenomgeving, hoofdstukpagina en racer op 375 px (licht) en 820 px (donker): de nieuwe teksten staan erin, geen horizontaal scrollen, geen consolefouten (alleen Google Drive is vanuit de testomgeving niet bereikbaar). Niet getest op een echte iPad.

## 2026-12-12 · Boekje 1: vijf nieuwe platen met bolletjes bij H2 en H3

- Vijf AI-illustraties uit de Gemini-omgeving van de docent (gemaakt door de beelden-draad, `img/flow/b1-*.jpg`) in de Lesstof van boekje 1: bij H2 de pottenbakkerij (nijverheid) en de lampenfabriek, bij H3 kinderen in de fabriek, de staking voor het hek en de rij met bonnen. Elk met drie bolletjes; teksten en nakijkpunten komen van de dia's (H2 dia 4, 5, 8; H3 dia 4, 7 t/m 10, 14 t/m 16). H2 heeft nu 5 platen (was 3), H3 ook 5 (was 2). Label "AI-illustratie" staat erbij.

Getest: de vijf platen op 375 (donker) en 820 px, bolletjes openen, geen horizontaal scrollen; de drie checks op 0.

Controleren door de docent: de vragen bij de bolletjes van deze vijf platen.

## 2026-12-12 · Poederrit: sturen op de iPad door links of rechts te tikken

- **Wat**: op de iPad (en telefoon) tik je nu ergens links van je snowboarder om naar links te sturen en rechts om naar rechts te sturen. Vasthouden is blijven sturen, loslaten is rechtdoor. Je kunt met je vinger van kant wisselen. De knoppen Links en Rechts lichten mee op. Met een tweede vinger kun je tegelijk op Spring, Boost of een grab tikken. De starttip op een aanraakscherm zegt nu "Tik links of rechts van je snowboarder om te sturen".
- **Hoe**: pointer-events op het spelcanvas (`vingers` in `spel.js`); het midden van het scherm is de grens, want de snowboarder staat in het midden. Werkt ook met de muis op de laptop.
- Versie `?v=20261212g`.

Getest in Chromium met iPad-emulatie (aanraken, liggend): rechts tikken stuurt naar rechts, links naar links, loslaten zet het sturen uit, geen consolefouten; de drie checks op 0. Niet getest op een echte iPad; de docent test vanaf nu op de iPad.

## 2026-12-12 · Oefentoetsen H3 (jaar 3 mavo): blind gemaakt door leerling-agents, 35 vragen duidelijker

- **Wat**: vier leerling-agents (Sonnet) maakten de vier kant-en-klare oefentoetsen van SE 3.13 blind: oefentoets A en de toetsen van 1, 2 en 3 sterren. Van de 156 antwoorden die de site zelf nakijkt, klopten er 154 met de sleutel. De twee andere gingen over spaargeld: de agents rekenden dat tot giraal geld. De sleutel volgt de les ("geld op een spaarrekening is geen giraal geld"); de uitleg bij het nakijken zegt nu ook waarom (je kunt er niet direct mee betalen).
- **Verbeterd** (alleen in `j3h3/bron/toetsen.py`; punten, tijden, opslagsleutels en deep links zijn gelijk gebleven):
  - Waar de agents twijfelden wat er bedoeld werd: "Rond af op 2 decimalen", "Gebruik je antwoord van vraag b", "in plaats van 48 maanden", "van het geleende bedrag", "op alle 36 aandelen samen", inleg uitgelegd ("het bedrag dat hij voor de aandelen betaalde"), "Vul het bedrag in zonder minteken", en bij het saldo van Mila de datum in plaats van "zo'n saldo".
  - Koerstabellen: "U koopt ponden" werd "Jij koopt ponden van de bank" en "Jij verkoopt ponden aan de bank" (ook bij dollars). De agents wisten niet of "u" de klant of de bank was.
  - Open vragen vragen nu precies waarop wordt nagekeken (CLAUDE.md): twee verschillen "één over het opnemen en één over de rente", "Welke rente is hoger … en voor wie is het verschil?", "Wordt de koopkracht groter of kleiner? Leg uit met de twee percentages", "Gebruik het woord rente". De vraag over het renteverschil op 3 sterren rekent nu met 1,5% en 6%.
  - Dubbele situaties vervangen: twee keer "huis" bij de vormen van krediet (2 en 3 sterren), twee keer de prijs bij de pizzeria (2 sterren), twee leners bij vraag en aanbod (oefentoets A).
  - Meerkeuze oefentoets A: bij "Welk geld hoort niet bij het girale geld?" waren drie foute antwoorden hetzelfde (betaalrekening, lopende rekening, rekening-courant); nu een ander voorbeeld. Bij de spaardeposito-vraag staat nu "Zij kan het geld drie jaar niet opnemen" en is "spaarrekening" een van de keuzes.

Getest: `toetsen.py` en `bouw-toets.py j3h3` gebouwd; de drie checks op 0. In de browser (375 px licht, 820 px donker) alle vier de toetsen ingevuld met de sleutel en ingeleverd: nergens "fout", geen horizontaal scrollen, geen consolefouten. De nieuwe koerstabel past op 375 px. Niet getest: de AI-nakijker bij de open vragen (Worker niet bereikbaar vanuit de testomgeving) en een echte iPad. Leerlingen die een van deze toetsen half af hebben, houden hun antwoorden: het aantal vragen en velden is niet veranderd. Alleen bij de vervangen situaties kan een eerder gekozen antwoord nu fout zijn.

Controleren door de docent: of je het eens bent dat spaargeld geen giraal geld is (zo staat het in de les); de agents twijfelden daar het vaakst.

## 2026-12-12 · Poederrit: vragen voorlopig uit, en een Boost-knop

- **Vragen uit**: de docent wil eerst het snowboarden testen. Op het startscherm staat nu de schakelaar "Vragen in de berghut", voorlopig standaard uit. Bij een berghut stop je dan niet, maar krijg je 50% energie erbij ("Berghut + energie"). Zet je de schakelaar aan, dan komen de vragen terug zoals eerst. De keuze wordt bewaard in de bestaande opslag (`gv-snowboard-v1`, nieuw veld `vragen`). **Later terugzetten**: in `snowboard/spel.js` bij `var data` het veld `vragen` weer op `true` zetten, dan staan de vragen voor iedereen weer standaard aan (wie de schakelaar zelf heeft gebruikt, houdt zijn eigen keuze).
- **Boost**: nieuwe knop "Boost" boven Links en Rechts (toetsenbord: Shift of B). Vasthouden geeft extra vaart en een hogere topsnelheid. Een balkje in de knop toont hoeveel boost je nog hebt. Hij laadt vanzelf langzaam bij, sneller met munten (+6%) en gelande tricks (+15%).
- Versie `?v=20261212f`.

Getest (Chromium) op 1280, 820 en 375 px: schakelaar staat uit, berghut zonder vragen geeft energie, boost brengt je van ongeveer 110 naar 230 km/u en de balk loopt leeg, geen consolefouten; de drie checks op 0. Niet getest op een echte iPad.

## 2026-12-12 · Boekje 1: doe-boeken H1 en H2, nu voor alle vier de hoofdstukken een doe-boek

- **Doe-boek H1 "De industriële revolutie in Engeland"** (`data/doeboek-b1-h1.js`, 23 vragen in 4 blokken) en **doe-boek H2 "De industriële revolutie in Nederland"** (`data/doeboek-b1-h2.js`, 10 vragen in 2 blokken; kort, want de PowerPoint heeft maar een paar dia's met tekst). Door Claude geschreven bij de dia's van de docent; alle feiten komen van de dia's. Een controle-agent heeft beide naast de dia's gelegd: de sleutels klopten. De stoommachine (dia 12 van H1 is alleen een plaatje) is op de dia zelf nagekeken.
- Pagina: `boekje-2/doeboek.html?b=1&h=1` en `?b=1&h=2`, eigen opslag (`gv-doeboek-b1-h1`, `-h2`).
- Startpagina boekje 1, Stap 2: één regel "Doe-boeken" met de knoppen H1, H2, H3 en H4. In het Oefenmateriaal van boekje 1 staan vier tegels.

Getest: H1 en H2, alle blokken, op 375 (donker) en 820 px zonder horizontaal scrollen of fouten; startpagina boekje 1 op 375 px; de drie checks op 0. Niet getest: AI-feedback.

Controleren door de docent: doe-boek H1, H2 en H3 van boekje 1 (nog niet door jou gezien).

## 2026-12-12 · Poederrit: een echt skigebied om te ontdekken

Wensen van de docent: scherpere bochten die er echt uitzien als snowboarden, hoge rails en meer tricks, langere hangtime, een skilift om op te grinden, hoogteverschil, een open berg om te ontdekken, liftstoeltjes die bewegen, en energie kwijt als je in de lucht een boom raakt.

- **Sturen en carven**: het board heeft nu een richting. Je kunt bijna dwars op de berg sturen (scherpe bochten), de rijder leunt mee in de bocht, er stuift sneeuw aan de buitenkant en je laat sporen achter. Laat je los, dan draai je vanzelf weer naar beneden. De camera draait mee.
- **Berg**: de piste daalt in stukken, met steile stroken, golven en bulten. Steil gaat sneller, vlak langzamer.
- **Open berg**: links en rechts van de hoofdpiste liggen zijpistes (gele paaltjes) met eigen schansen, rails en munten. Daartussen ligt poeder (iets langzamer) en bos met doorgangen. Verborgen: schansen in het poeder, een huisje aan het eind van een zijpiste ("Verborgen huisje!", bonus) en herten die ineens oversteken (botsen = vallen, eroverheen springen = bonus). Helemaal aan de rand duwt een steile wand je terug.
- **Tricks**: cork (Flip + sturen), tweak (grab langer vasthouden), switch (na een halve draai achterstevoren rijden, ×1,25), butter (Flip op de grond), op rails 50-50, boardslide, noseslide, tailslide en press. Spins tot 1440.
- **Rails**: lage boxen, gewone rails en hoge rails met een schans ervoor.
- **Skilift**: ongeveer elke 270 meter een lift met masten. Een grote schans brengt je op de kabel; grinden levert dubbele punten op en eraf springen geeft een megasprong. Aan de tweede kabel rijden echte stoeltjes naar boven die een beetje schommelen, soms met iemand erin.
- **Hangtime**: zwaartekracht in de lucht lager en langer zweven als je de springknop vasthoudt. Een gewone sprong duurt nu ongeveer 1,3 seconde.
- **Bomen**: raak je op de grond een boom, dan val je. Ga je tijdens een sprong door een boomkruin, dan val je niet, maar kost het 5% energie en wat snelheid ("Tak geraakt!").
- **Opdrachten**: niveau 7 en 8 erbij (boardslide, switch, butter, huisje, hoge rail, cork, liftkabel).
- Op de telefoon staat boven de energiebalk alleen "berghut over … m", zodat de tekst past.
- Versie `?v=20261212e`.

Getest (Chromium): rit op 375, 820 en 1280 px zonder consolefouten; bocht tot de maximale hoek met meeleunen; sprong ongeveer 1,3 tot 1,4 seconde in de lucht; schans naar de liftkabel en grinden; stoeltjes bewegen; door een boomkruin springen kost 5% energie zonder val; de drie checks op 0; ongeveer 45 beelden per seconde in de testbrowser. Niet getest: op een echte iPad in Safari (de open berg tekent meer bomen; als het daar hapert, kan het bos dunner). De test met de hoge rail heb ik niet automatisch rond gekregen; die is met de hand nog te proberen.

Controleren door de docent: tempo en hoe scherp de bochten zijn, of de zijpistes te vinden zijn, en of de energie bij een tak genoeg straft.
## 2026-12-12 · Boekje 1: doe-boek H3 "De sociale verhoudingen in Nederland"

- **Nieuw doe-boek voor boekje 1, H3** (`data/doeboek-b1-h3.js`): 27 vragen in 5 blokken bij de 27 dia's van de docent (sociale kwestie, Kinderwetje, vakbonden en SDAP, Eerste Wereldoorlog, cao, crisisjaren). Door Claude geschreven; alle feiten en getallen komen van de dia's. Een controle-agent heeft de vragen naast de dia's gelegd: de sleutels klopten, drie open vragen zijn daarna aangepast zodat het antwoord echt op de genoemde dia staat. Het aantal werklozen van dia 26 is bewust niet gebruikt (elders op de site staat een ander getal).
- Het doe-boek draait op dezelfde pagina als de doe-boeken van boekje 2: `boekje-2/doeboek.html?b=1&h=3`. Eigen opslag (`gv-doeboek-b1-h3`). De doe-boeken van boekje 2 zijn niet veranderd.
- Te vinden via de startpagina van boekje 1 (Stap 2) en de tegel "Doe-boek H3" in het Oefenmateriaal van boekje 1.

Getest: alle vijf blokken op 375 (donker) en 820 px, zonder horizontaal scrollen of fouten; doe-boek H3 van boekje 2 en het keuzescherm werken nog; de drie checks op 0. Niet getest: AI-feedback.

Controleren door de docent: het hele doe-boek (nog niet door jou gezien). Voor H1 en H2 van boekje 1 is er nog geen doe-boek.

## 2026-12-12 · Vragenbank H3 (jaar 3 mavo): twee toetsrondes met leerling-agents, 60 vragen duidelijker

- **Wat**: vier leerling-agents (Sonnet) maakten alle 240 vragen van de toets op maat blind, zonder sleutel, zoals een leerling dat doet. Van de 492 antwoorden die de site zelf nakijkt, klopten er 491 met de sleutel (bij de ene fout zat de agent ernaast, de sleutel klopte). Tweede ronde: de 44 vragen met een tabel (saldo, kredietkosten) opnieuw, nu met de tabel erbij: 168 van 168 goed. De 38 aangepaste vragen nog een keer: 91 van 91 goed.
- **Verbeterd** (ongeveer 60 vragen, alleen in de bronbestanden `j3h3/bron/vb31.py` t/m `vb34.py`):
  - Waar de agents twijfelden wat er bedoeld werd, staat nu precies wat er nagekeken wordt: "Rond af op 2 decimalen", "Reken verder met je antwoord van vraag a", "Vul het bedrag in zonder minteken" bij een negatief saldo of een verlies, "procent van het geleende bedrag".
  - Saldo: het nieuwe saldo mag zonder minteken; met minteken wordt het ook goed gerekend.
  - Aandelen 3 sterren: eerst het bedrag, daarna kiezen: winst of verlies. Getallen waarbij de uitkomst bijna 0 is, of aandelen en sparen bijna gelijk, komen niet meer voor.
  - Meerkeuze: foute antwoorden die ook goed konden zijn, zijn vervangen (onder andere bij spaarmotieven, spaarvormen, beleggen en de rente voor leners en spaarders).
  - Indeelvraag "Waarom lenen mensen?" heeft nu vier groepen, met een eigen plek voor een onverwachte tegenvaller.
  - Stellingen over ruil en giraal geld zijn korter en hebben maar één goed antwoord.
  - Kredietkosten 1 ster: geen twee keer dezelfde vraag meer.
- **Edu-Racer H3**: korte antwoorden en uitleg volgen de nieuwe vragen.
- Opslagsleutels en deep links zijn niet veranderd. De vingerafdruk (`h`) van de aangepaste vragen is nieuw, dus het beoordelingsplatform laat die vragen opnieuw zien.

Getest: `vragen.py` (240 vragen), `bouw-racer.py j3h3`, `bouw-toets.py j3h3`; de drie checks op 0. In de browser (375 px) vier toetsen op maat ingevuld met de sleutel (aandelen, saldo, kredietkosten op 1 en 3 sterren; soorten geld, inflatie, samengestelde rente op 3; enkelvoudige rente, valuta, bank op 2): nergens "fout", geen horizontaal scrollen, geen consolefouten. Niet getest: de AI-nakijker bij de open vragen (de Worker is vanuit de testomgeving niet bereikbaar) en een echte iPad.

Controleren door de docent: of saldo, kredietkosten, bank en valuta op 3 sterren moeilijk genoeg zijn. De agents vonden die soms vooral meer rekenwerk.

## 2026-12-12 · Boekje 1: drie stappen op de startpagina, minder Drive, telefoon

Een controle-agent heeft boekje 1 en de geschiedenispagina's nagelopen (375 en 820 px, licht en donker): geen fouten in de pagina's, wel deze punten.

- **Startpagina boekje 1** (`boekje-1.html`): onder de vier hoofdstukken staat nu hetzelfde blok als bij boekje 2: Stap 1 leren, Stap 2 oefenen, Stap 3 test jezelf. Daarmee zijn het doe-boek H4, de filmvragen, de racer, het scroll-verhaal en de beeldquiz ook vanaf de startpagina te vinden.
- **Leeromgeving boekje 1**: bij "Filmvragen H1/H2" en "Doe-boek H4" staat nu eerst "Maak online" (de pagina op de site) en daarna "Op papier" (het document in Drive). Eerst was er alleen het Drive-document.
- **Telefoon** (boekje 1 en 2): in de tijdlijn breekt het hoofdstuklabel niet meer af en lange woorden krijgen een afbreekstreepje; tabs en hoofdstukknoppen zijn 44 px hoog.
- `geschiedenis.html`: de tekst beloofde bij elk boekje "een onderzoek en examentraining"; dat klopt alleen voor boekje 2. Aangepast.

Getest: startpagina boekje 1 op 375 (donker), 820 en 1280 px; tijdlijn op 375 px; de drie checks op 0.

Nog open voor boekje 1 (groter werk, materiaal van de docent nodig): doe-boeken voor H1 t/m H3 (er is alleen H4), een examentraining met bronvragen zoals in boekje 2, films bij H3 en H4. De knop "Oefen begrippen" in de Lesstof is blijven staan.

## 2026-12-12 · Geschiedenis-Racer: benzinemeter op de telefoon

- `racer.html` (boekje 1 en 2): op een telefoon rechtop staat de benzinemeter nu op een eigen regel bovenaan (balk was 32 px breed, nu ongeveer 230 px). Punten, verdiend, op rij en geluid staan eronder. Op iPad en liggend is niets veranderd.

Getest: racer van boekje 1 en 2 op 375x740 (race en quiz), 820x1100 en liggend 740x375; de drie checks op 0.

## 2026-12-12 · Hoofdstuk 3 (jaar 3 mavo) met de nieuwe foto's uit Gemini

- **Wat**: hoofdstuk 3 "De bank en jouw geld" had platte icoonplaatjes. Nu staan overal de nieuwe AI-foto's uit Gemini: de hero (een leerling aan de balie van een bank), de vier paragraafkaarten, de beelden per paragraaf, de oefenomgeving, de SE 3.13-pagina, de rij van SE 3.13 en de Leerlab-deur op de jaarpagina. De onderschriften pasten al bij de nieuwe foto's.
- **Hoe**: een vlag `foto:1` op de `RIJK`-regel van `j3h3`. Dan maakt `rSrc` van `bank-h` de foto `img/foto/j3h3/bank.webp` en van `betalen-k` de kleine versie `betalen-s.webp`. Kaarten en duimnagels laden overal de kleine versie (800 px), de hero en de viewer de grote (1600 px). `bouw-oefen.py` volgt dezelfde regel (functie `beeld`). Andere hoofdstukken kunnen hetzelfde doen zodra hun foto's in `img/foto/<map>/` staan.
- **Label**: "Beelden: AI-illustraties, gemaakt voor deze site" onderaan het hoofdstuk, de paragrafen en de SE-pagina; "AI-illustraties" in de bronregel van de jaarpagina en de oefenomgeving; de alt-tekst van de hero begint met "AI-illustratie:".
- **Leesbaarheid**: de tekst in de hero (kleine regel, kop en inleiding) heeft een zachte schaduw, zodat hij ook op een lichte foto goed leesbaar is. Geldt voor alle hoofdstukken.
- Versie van `economie.js` en `economie.css`: `?v=20261212b`.

Getest: de drie checks op 0; `bouw-oefen.py j3h3` opnieuw gebouwd; browsertest op 375, 820 (donker) en 1280 px van het hoofdstuk, 3.1, 3.3, de SE-pagina, de jaarpagina (start, Informatie, Leerlab), de oefenomgeving, jaar 4 en jaar 2 H2: alle beelden laden, geen horizontaal scrollen, geen consolefouten (alleen Google Drive is vanuit de testomgeving niet bereikbaar). Niet getest op een echte iPad.

Controleren door de docent: of de foto's passen bij hoe je het hoofdstuk uitlegt.

## 2026-12-12 · Boekje 2: sleutels naast het antwoordenblad gelegd

- Een controle-agent heeft de sleutels van doe-boek H1 (29 vragen met sleutel) en H2 (41) naast het antwoordenblad van de docent gelegd, en oefentoets A (25 vragen, 55 punten) naast de bespreking. Geen enkel verschil. Open vragen zonder vaste sleutel zijn niet woord voor woord vergeleken.
- Examentraining: na de laatste vraag staat er een korte afsluiting met een link naar de oefentoetsen.
- `docs/OVERZICHT.md` bijgewerkt (boekje 2, open punten).

## 2026-12-12 · Poederrit: board recht van achteren, eigen muziek en spelen op de laptop

- **Board recht**: het board stond standaard schuin, dat maakte sturen lastig (opmerking van de docent). Nu wijst het board recht vooruit en zie je de snowboarder goed van achteren. In een bocht draait het board een klein beetje mee. De snowboarder is ook iets groter.
- **Muziek**: een eigen elektronische beat (a-mineur, 120 tellen per minuut), die het spel zelf maakt met Web Audio. Geen muziekbestand en geen bestaand nummer, dus geen rechtenprobleem en niets extra te laden. De muziek wordt voller als je harder gaat, klinkt gedempt in de berghut en bij pauze, en stopt aan het eind van de rit. Schakelaar "Muziek" op het startscherm en in het pauzescherm; staat standaard aan. "Geluidjes" (de piepjes bij munten en tricks) staat apart en blijft standaard uit. De keuze wordt bewaard in de bestaande opslag (`gv-snowboard-v1`, nieuw veld `muziek`).

- **Laptop**: alles werkt met het toetsenbord. ← en → sturen en draaien, spatie of ↑ springen, ↓ of F flip, Z Indy, X Method, P of Esc pauze. Bij een vraag kies je met 1 tot 4 en ga je verder met Enter. Enter start ook een rit vanaf het start- en eindscherm. Op een apparaat met muis staan de toetsen klein op de knoppen en de nummers bij de antwoorden; op de iPad zie je die niet.

Getest met alleen het toetsenbord op 1280 px: starten, sturen, springen, draaien, grab, pauze en verder, drie vragen beantwoorden, eindscherm en opnieuw starten. Getest (Chromium): muziek speelt na "Start de rit", schakelaar in het pauzescherm zet hem uit en dat blijft bewaard; een rit op 375, 820 en 1280 px zonder consolefouten; de drie checks op 0. Een fragment van 20 seconden staat in de projectmap. Niet getest: hoe het klinkt op een iPad-speaker, en of Safari op de iPad de muziek pas start na de eerste tik (dat hoort zo).
## 2026-12-12 · Leeromgeving en toets: meer ruimte op de telefoon

- **Leeromgeving** (boekje 1 en 2, `app.html`): de groene kop is op de telefoon lager (was 243 px, nu ongeveer 160 px). Er blijft meer scherm over voor de vraag. De regel "Geschiedenis · jaar 3 · mavo" staat alleen nog op iPad en groter.
- **Oefentoets boekje 2, koppelvraag**: in het keuzemenu staat nu de letter met het begin van de uitleg ("a · Kinderen van zes tot twaalf…"), zodat je op de telefoon niet terug hoeft te scrollen.

Getest: kop op 375 px in boekje 1 en 2; koppelvraag in toets B op 375 en 820 px; de drie checks op 0.

## 2026-12-12 · Boekje 2: vijf nieuwe beelden met bolletjes en 20 punten van een leerling-controle

- **Vijf nieuwe AI-illustraties** (uit de Gemini-omgeving van de docent, gemaakt door de beelden-draad) in de Lesstof: H3 Marshallhulp en loongolf, H4 vergrijzing, herkeuring en hulp van de buren. Elk met drie bolletjes; teksten en nakijkpunten komen van de dia's (H3 dia 23, 24, 50, 51; H4 dia 4, 5, 8, 9, 10, 13). De oude losse foto's uit boekje 1 bij H3 en H4 zijn daardoor vervangen.
- **Doe-boek H3, vraag 38**: de zevende keuze heette "undefined" en werd fout gerekend. Hersteld (letters lopen nu door tot J).
- **Leeromgeving op de telefoon** (boekje 1 en 2): Swipe & Scoor past weer in beeld; lange woorden in de tijdlijn breken af; memorykaartjes zijn hoger; de tabs hebben een naam voor de schermlezer; knoppen in het Oefenlab en "Ik wist het" zijn 40 px hoog. Donker: het label "Nog niet goed" is leesbaar.
- **Examentraining**: de uitleg klopt nu (eerst antwoorden, dan "Toon nakijkpunten"); na het nakijken kun je de keuze niet meer wisselen; vraag 5 vraagt "groter of kleiner", net als de knoppen; rode en groene melding leesbaar in donker.
- **Overig**: racer-eindscherm "Juiste antwoord:" (boekje 1 en 2); onderzoekspagina: afgeronde stappen leesbaar in donker; doe-boek: smalle invulvelden vallen op de telefoon onder het label; "Kies hoofdstuk" na de quiz; de eerste oefentoets heet nu "Oefentoets A".

Getest: alle acht platen met bolletjes op 375 (donker) en 820 px; doe-boek H3 zonder "undefined"; de drie checks op 0. Niet gedaan (bewust, groter werk): de kop van de leeromgeving blijft op de telefoon staan en neemt veel ruimte; de benzinemeter in de racer is smal op 375 px; de koppelvraag in de toets toont op de telefoon alleen letters in het keuzemenu; "0 van 52 vragen" telt de afgevinkte leerdoelen, niet de quizvragen.

## 2026-12-12 · SE 3.13: tweede controleronde (niveau van de vragen, oefentoets A per onderwerp)

- **Niveau**: 11 vragen in de vragenbank pasten niet bij hun sterren. Bij 2 sterren pas je nu toe in een situatie (de rente van Lars en Noor, lenen bij een bank of een webwinkel, provisie bij geld wisselen, wie een lening met onderpand heeft). Bij 3 sterren combineer je twee stappen (koopkracht met een fiets die duurder wordt, welke lening Lotte heeft, een spaardeposito voor een reis) of leg je na het indelen één keuze uit (markt, scooter van Ilias, spaarmotief van Teun).
- **Controle**: een controle-agent op een lichter model las de herschreven vragen na. Verwerkt: een onaf antwoord, een vraag waarin niet stond wat werd nagekeken, een stelling die niet in de lesstof staat, een moeilijk woord.
- **Oefentoets A** heeft nu onderwerpen per vraag. Daarna zie je ook "Waar sta je?" en het advies voor de toets op maat. Bij Goed of fout telt elke stelling bij haar eigen onderwerp (eerst telde de hele opgave bij "geld").
- **Edu-Racer**: korte versies van de veranderde vragen aangepast.

Getest: de drie checks op 0; vragenbank en racer gebouwd zonder fouten; oefentoets A leeg inleveren geeft het overzicht per onderwerp en het advies; toets op maat 3 sterren theorie toont de indeelvragen met een uitlegdeel (375 px, donker, geen consolefouten). Alle economietoetsen opnieuw gebouwd.

Controleren door de docent: de 11 herschreven vragen in het beoordelingsplatform (ids: motief-2-03, lenen-2-02, bank-2-02, vormen-2-02, inflatie-3-06, vormen-3-02, lenen-3-03, motief-3-02, ruil-3-03, functies-3-03, motief-3-03).

## 2026-12-12 · Poederrit: nu in echte 3D, met een bredere piste en meer diepte

De docent vond de eerste versie te vlak: hij miste het 3D-effect, de breedte en de diepte. Het beeld is opnieuw gebouwd.

- **Echte 3D** (WebGL, nog steeds zonder bibliotheek): de piste ligt in een dal met oevers en berghellingen, alles in vlakken met licht en schaduw. Bomen, rotsen, schansen, rails, munten, de poort van de berghut en de snowboarder zijn 3D-vormen. Mist in de verte, schaduwen op de sneeuw.
- **Breder en dieper**: de piste is anderhalf keer zo breed, de bochten zijn ruimer, je kijkt verder vooruit en de camera hangt hoger. De camera kantelt mee in bochten en het beeld wordt wijder bij hoge snelheid (niet bij `prefers-reduced-motion`).
- De lucht en de verre bergen staan op een tweede doek erachter. Kan een apparaat geen WebGL aan, dan speelt het spel in de oude 2D-tekening.
- Spelregels, tricks, vragen, opdrachten en opslag zijn niet veranderd. Sturen gaat iets sneller, passend bij de bredere piste.

Getest (Chromium, 375, 820 en 1280 px, licht en donker, geen consolefouten): een hele rit met de testbot, twee berghutten, eindscherm. De drie checks op 0. Niet getest: een echte iPad in Safari, dus ook niet of het daar vloeiend loopt. Hapert het op de iPad, dan graag melden: het aantal bomen en de zichtdiepte kunnen omlaag.

## 2026-12-12 · SE 3.13 (H3 jaar 3): toets op maat uit een vragenbank, Edu-Racer, alle PowerPoints op de SE-pagina

De docent vroeg om de oefentoetsenpagina van SE 3.13 anders in te delen: bovenaan de kant-en-klare oefentoetsen ("kijk welke onderwerpen je nog moet oefenen"), daaronder een toets op maat (onderwerpen aanvinken, 1, 2 of 3 sterren kiezen, toets uit een vragenbank). Daarnaast de race-game in het Oefenlab en bij Informatie duidelijk dat alle uitleg en alle PowerPoints er staan.

- **Vragenbank H3** (`economie/j3h3/vragenbank.json`, gemaakt met `python3 -I economie/j3h3/bron/vragen.py`, gedeelde code in `economie/vragenbank.py`): 240 vragen in 16 onderwerpen, elk op 1, 2 en 3 sterren. Theorie: meerkeuze, Goed of fout, indelen (5 tot 6 situaties) en uitlegvragen met nakijkpunten. Rekenen (saldo, enkelvoudige en samengestelde rente, kredietkosten, aandelen, valuta): eerst de formule, dan de berekening, dan het antwoord; bedragen op 2 decimalen. Het script stopt bij een fout tegen de regels uit CLAUDE.md; `tools/vragencheck.py` controleert nu ook `vragenbank.json`.
- **Toets op maat** (`bouw-toets.py`, instelling `bank`): kiezen per paragraaf, snelknoppen Alles, Alleen rekenen, Alleen theorie en Niets, een niveau en 1, 2 of 3 vragen per onderwerp, met een schatting van de tijd. Eerst vragen die de leerling nog niet had. Nakijken zoals de andere toetsen, met "Waar sta je?" per onderwerp. Opslag in een nieuwe sleutel `eco-maat-j3h3-v1`.
- **Advies na een toets**: na een kant-en-klare toets of een toets op maat staan de zwakste onderwerpen (hooguit 6) klaar met één knop, op het niveau van die toets. Bovenaan de toets op maat staat dan "Klaargezet" met de knop "Maak deze toets".
- **Keuzescherm**: kop "Kant-en-klare oefentoetsen" met uitleg; namen "1-ster oefentoets · Basis", "2-ster oefentoets · Toepassen", "3-ster oefentoets · Uitdaging"; oefentoets A heeft de letter A. Beeld bovenaan: AI-illustratie uit Gemini (bureau met rekenmachine en tablet).
- **SE-pagina 3.13**: bij Leren staat nu "Hier vind je alle informatie" met een lijst Alle uitleg en PowerPoints: per paragraaf een link naar de PowerPoint uit de les (met het aantal dia's). Dit staat op alle SE-pagina's met 1 tot 3 hoofdstukken. Bij "Voor heel SE 3.13" naast Oefentoetsen H3 de tegel Toets op maat. De terug-link op de toetspagina gaat dan naar de SE-pagina (`?van=se`).
- **Edu-Racer bij H3** (`economie/bouw-racer.py`, `economie/racer/sjabloon.html`, vragen in `economie/j3h3/bron/racer.json`): de racemotor van de docent met 149 vragen over H3 (per paragraaf en rekenen), 10 sorteersets en korte antwoorden voor de telefoon. Een fout rekenantwoord zegt welke denkfout erachter zit. De uitleg blijft staan tot "Verder". Tegel Edu-Racer bij de games en in het Oefenlab van de SE-pagina.
- **Voor alle economietoetsen**: melding bij inleveren zonder taalfout ("Je hebt nog 3 antwoorden open. Toch inleveren?"); een leeg open antwoord geeft 0 punten (je ziet wel de nakijkpunten); een punt achter een getal ("2.640.") wordt goed gelezen; juiste antwoorden als €12,50 en 15,3%; bij een eigen berekeningsveld geen extra zelf-punten meer; lange antwoorden breken netjes af.

Controle: een controle-agent las alle 240 vragen. Verbeterd: vragen zonder bedrag bij valuta, het verlies bij aandelen, afronden bij provisie, twee goede rekenroutes bij enkelvoudige rente, kredietkosten met twee passende looptijden, onduidelijke situaties (dierenarts, markt, krediet), bedragen op 2 decimalen in de uitwerkingen. Een toets-agent maakte de toetsen als leerling; de fouten die hij vond zijn hierboven verwerkt.

Getest (Chromium, 375, 820 en 1280 px, licht en donker, zonder horizontaal scrollen en zonder consolefouten): toets op maat samenstellen, diepe link vanaf de SE-pagina, inleveren met lege antwoorden, advies en "Klaargezet", 1-ster toets leeg inleveren en het advies daarna; SE-pagina's 3.13, 3.21, 3.22, PO 3.12 en jaar 4 SE 3; Leerlab van de jaarpagina; racer opent in de oefenomgeving. De drie checks op 0. Alle economietoetsen opnieuw gebouwd.

Niet getest: de AI-nakijker (de Worker is niet bereikbaar vanuit de testomgeving) en een echte iPad.

Controleren door de docent: de vragen in het beoordelingsplatform (per vraag goed of beter, met opmerking); de racervragen in `economie/j3h3/bron/racer.json`; maak één toets op maat op de live site, zodat de AI-nakijker één keer echt meedoet.

## 2026-12-12 · 37 fotobeelden uit Gemini voor economie en geschiedenis

De docent vond bij veel onderdelen niet duidelijk wat het plaatje bedoelde. Er staan nu 37 nieuwe fotobeelden klaar, gemaakt in zijn Gemini-omgeving (Nano Banana 3) in zijn vaste stijl. Waar het helpt staat er een kort Nederlands opschrift in het beeld zelf, zoals "Schijf 1, 2, 3", "Brutoloon, Loonheffing, Nettoloon" of "Collectieve sector / Particuliere sector".

- Economie 4 mavo H5 (10 beelden) en H6 (12 beelden), economie 3 mavo H3 (10 beelden): `economie/img/foto/<map>/`, elk in 1600 × 900, 800 × 450 en vierkant 900 × 900, als webp.
- Geschiedenis boekje 2 (5 beelden): `img/flow/sz-*`, als jpg en webp.
- Lijst, formaten en de promptvorm staan in `docs/beelden-gemini.md`.

Deze wijziging zet alleen de bestanden klaar. De pagina's zelf worden omgezet in het werk aan de SE-omgeving H5 en H6, de toets op maat H3 en boekje 2. De oude icoonplaatjes blijven staan tot dat klaar is.

Getest: elk beeld bekeken, alle opschriften op spelling nagekeken. Twee beelden opnieuw gemaakt (Binnenhof: de fietser is nu van achteren te zien; woonkamer jaren zestig). De vierkante uitsneden zijn per beeld nagekeken zodat het opschrift erop blijft staan. Niet getest: de beelden in een pagina, want ze zijn nog nergens geplaatst. Wat de docent moet controleren: of elk beeld past bij wat hij in de les bedoelt, vooral "sturen" (accijns en subsidie), "profijt" (afvalstoffenheffing) en "verdelen" (werkenden en uitkeringen).
## 2026-12-12 · Nieuwe game: Poederrit, snowboarden in 3D met herhalingsvragen

De docent vroeg om een snowboardgame met tricks en munten, met tussendoor vragen zoals in de racer. Hij wees een bestaand spel aan als voorbeeld. Dat spel is niet nagemaakt: Poederrit is een eigen spel in hetzelfde genre, met een eigen berg, eigen snowboarder en eigen stijl (de kleuren van de site).

- **Het spel** (`snowboard/index.html`, `spel.js`, `spel.css`): camera achter de snowboarder, vrij sturen over een bochtige piste. Schansen, bulten, rotsen, bomen en rails. In de lucht: draaien (180 tot 720 en verder), backflip, de grabs Indy en Method, en samen de Raket. Wie recht landt krijgt punten, elke gelande trick maakt de combo hoger (tot ×8). Munten liggen in slierten over de piste. 18 opdrachten in 6 niveaus.
- **Herhalen**: om de 1000 meter staat een berghut (de eerste na 500 meter). Daar krijgt de leerling 3 meerkeuzevragen, één tegelijk, zonder klok. Een goed antwoord geeft energie en punten. Bij een fout staat er "Juiste antwoord:" met de uitleg. De energie loopt leeg tijdens het rijden; is ze op, dan is de rit klaar. Vragen die fout gingen komen eerder terug. Op het eindscherm staat "Nog even oefenen" met de foute vragen.
- **Vragen**: geen nieuwe vragenbank. `snowboard/bouw.py` haalt de vragen uit de bestaande racers: geschiedenis boekje 1 (158) en boekje 2 (106), economie 2 mavo H1 (135) en H2 (116). Bij economie staat "Vragen nog niet door de docent gecontroleerd" (besluit 4). Vijf economievragen haalden de lengteregel niet: daar zijn alleen foute antwoorden iets langer of korter gemaakt (lijst `ANDERS` in het script). Eén vraag was meerkeuze over een formule en doet niet mee.
- **Waar**: bij de games in het Oefenlab van geschiedenis (boekje 1 en 2) en op de startpagina van boekje 2. Zonder `?set=` kiest de leerling zelf de stof.
- **Techniek**: gewone canvas met eigen 3D-projectie, geen bibliotheek. Opslag alleen op het apparaat, nieuwe sleutel `gv-snowboard-v1` (record, opdrachten, welke vragen fout gingen). Geluid staat standaard uit. Volgt licht en donker (dag- en nachtpiste) en `prefers-reduced-motion` (minder sneeuwstof, geen schudden).

Keuzes: besturing met knoppen (Links, Rechts, Spring, Flip, Indy, Method) en toetsenbord; sturen in de lucht is draaien. De game staat nog niet in de oefenomgeving van economie: dat vraagt een aanpassing in `bouw-oefen.py` en kan in een volgende ronde.

Getest (Chromium, 375 en 820 px, licht en donker, geen consolefouten): stof kiezen, starten, een hele rit met een testbot (schansen, draaien, flips, grabs, rail, munten, drie berghutten met goede en foute antwoorden, energie op, eindscherm, opslag), pauze. De drie checks op 0. Niet getest: een echte iPad in Safari (tempo, knoppen met twee duimen), en of het spel leuk genoeg en niet te moeilijk is voor leerlingen. Wat de docent moet controleren: het tempo, de moeilijkheid van landen, en of 3 vragen per hut genoeg is (instellingen bovenaan `spel.js`).
## 2026-12-12 · Boekje 2: 16 nieuwe situatievragen voor H1 en H2

- Vragenbank van het Oefenlab en de racer: 8 nieuwe vragen voor H1 en 8 voor H2, allemaal een korte situatie (een zieke arbeider, een kind van tien op het land, een werkloze van 19, steunfraude, loon bij de Afsluitdijk). Uit de boektekst geschreven. De bank heeft nu 81 vragen (H1 22, H2 20, H3 19, H4 20); de racer 106.
- Het document "alle extra bronnen" van de docent is nagekeken: alles daaruit zit al in de onderzoekspagina en de examentraining.

Getest: de drie checks op 0 (5313 meerkeuzevragen); Oefenlab toont 81 vragen. Controleren door de docent: de 16 nieuwe vragen (onderaan `BANK` in `boekje-2/data-bron.py`).

## 2026-12-12 · Boekje 2: examentraining met één vraag tegelijk

- **Examentraining** (`boekje-2/examentraining.html`): je ziet nu één vraag tegelijk, met genummerde knoppen (gemaakte vragen krijgen een kleur) en Vorige/Volgende. "Alle vragen" zet alles onder elkaar, handig op het digibord. De pagina onthoudt bij welke vraag je was (nieuwe sleutel `b2-examen-cur`; bestaande antwoorden blijven staan). Een link als `#v3` opent vraag 3. "Opnieuw" vraagt nu eerst "Alles wissen?".
- **Bovenbalk op de telefoon** (alle pagina's van boekje 2): "Meneer Boersen" en het menu braken af over twee regels. Nu past het op één regel; de derde menulink staat alleen op iPad en groter.
- Oefentoets-overzicht: de link "Terug naar de leeromgeving" is makkelijker te tikken.

Getest: examentraining op 375 (donker) en 820 px: vraag maken, volgende, knop 10, alle vragen, herladen, `#v3`, opnieuw; bovenbalk op 375 px op vijf pagina's; de drie checks op 0.

## 2026-12-12 · Boekje 2: feitencontrole door een vierde controle-agent

Een agent heeft alles wat Claude zelf schreef (doe-boek H4, oefentoets B, nieuwe vragen, bolletjes, cijfers, tijdlijn, korte begrippen) naast het materiaal van de docent gelegd. Geen verzonnen jaartallen of cijfers en geen foute sleutels gevonden. Wel zes kleine punten, nu aangepast:

- Racer: "Armenwet" is nu "Gemeente alleen bij nood" (botste met Liefdadigheid), "Sociale kwestie" is "Hoe arbeiders helpen?".
- Oefentoets B: de lasser heet niet meer Jos (in het boek hoort Jos bij het protest tegen Kok, niet bij Balkenende); Kinderwetje staat er nu zoals in de bron; "rond 1905" is "aan het begin van de twintigste eeuw".
- Tijdlijn: "De spoorwegstaking" (zonder "grote"). Vraag over Balkenende en een nakijkpunt bij de bolletjes in kortere zinnen.

Blijft staan, ter controle voor de docent: in situatievragen staan zelf gekozen jaren (zoals "in 1933" of "in 1952"). Ze botsen niet met het boek, maar staan er niet letterlijk in.

## 2026-12-12 · Boekje 2: punten van de derde controle (donkere modus, racer, startpagina)

- **Donkere modus leeromgeving** (boekje 1 en 2, `app.html`): rode tekst is in het donker nu lichtrood en goed leesbaar; cijfers en letters op gekleurde bolletjes zijn donker; "Open les" is leesbaar; de roze vlek op de startkaart is bijna weg.
- **Nakijken in de quiz**: er staat nu "Juiste antwoord:" (was "Goed antwoord:"), in boekje 1 en 2.
- **Dia's**: de pijlen links en rechts zijn zichtbaar met het toetsenbord en op elk aanraakscherm. Memory: lange woorden breken netjes af.
- **Boekje 2**: het lege tabblad Filmpjes is weg (er zijn nog geen filmpjes). "Kopieer mijn antwoorden" in het doe-boek zet Goed of Fout neer in plaats van J of O.
- **Geschiedenis-Racer boekje 2** (`bouw-racer.py`): de 25 begripsvragen hebben nu korte antwoorden van een paar woorden, zodat vier antwoorden op een telefoon passen. De hele omschrijving staat in de uitleg. Korte versies aangescherpt; begrippen die op elkaar lijken (uitkeringen, lonen, armenzorg) komen niet samen in één koppelrondje.
- **Startpagina boekje 2**: tijdlijn leest nu van boven naar beneden per kolom; "AI-illustratie" op de kaarten van H3 en H4; bij "3 werkenden per uitkering" staat "(WAO, WW en bijstand samen)", zoals op de dia; menuknoppen zijn hoger.

Getest: de drie checks op 0; startpagina, leeromgeving (boekje 1 en 2), Oefenlab en racer op 375 en 820 px, licht en donker, zonder horizontaal scrollen; racer: quiz, swipen, vallen en poorten gespeeld. Niet getest: echte iPad, AI-nakijker.

Controleren door de docent: de korte antwoorden bij de begrippen in de racer (`KORT` in `boekje-2/bouw-racer.py`).

## 2026-12-12 · Boekje 2: startpagina in drie stappen, "Goed of fout" ook in doe-boek H1 en H2

- **Startpagina boekje 2** (`boekje-2/index.html`): na de vier hoofdstukken nu drie stappen, zoals de rest van de site: Stap 1 leren (leeromgeving, Kijkwijzer), Stap 2 oefenen (doe-boeken, Oefenlab, racer, onderzoek), Stap 3 test jezelf (oefentoetsen, examentraining). Daaronder "Waarom werd het te duur?" met drie cijfers van de dia's van H4 (bron erbij) en een tijdlijn van 1854 tot 2012 (jaartallen uit de tijdlijn van de leeromgeving). Op de iPad staan de kaarten nu naast elkaar.
- **Doe-boek H1 en H2**: stellingen heten nu "Goed of fout" en je kiest Goed of Fout (was J en O). Bij het steunprogramma kies je "Wel steun" of "Geen steun", bij de controleur "Mag" of "Mag niet". De opslag is niet veranderd: bewaarde antwoorden blijven staan (in de opslag staat nog J of O, alleen wat je ziet is anders).

Getest: startpagina op 375, 820 (donker) en 1280 px zonder horizontaal scrollen; doe-boek H2: kiezen, herladen, antwoord blijft staan; de drie checks op 0.

## 2026-12-12 · Boekje 2: oorzaak en gevolg aangevuld, grotere knoppen, afsluiting doe-boek

- Oefenlab, Oorzaak en gevolg: 4 nieuwe paren voor H3 en 4 voor H4 (uit de boektekst). Nu 27 paren.
- Leeromgeving (boekje 1 en 2): de knoppen "Overzicht", "Schermvullend" en "Presenteer" zijn nu 40 px hoog, makkelijker te tikken.
- Doe-boeken boekje 2: op het laatste blok staat nu "Klaar met het doe-boek", met uitleg over "Kopieer mijn antwoorden" en een link naar het Oefenlab.

Getest: Oefenlab en doe-boek H4 op 375 en 820 px, vragencheck op 0.

## 2026-12-12 · Boekje 2 heeft nu ook de Geschiedenis-Racer

De racer bestond alleen voor boekje 1. Nu is er `boekje-2/racer.html`, met de stof van boekje 2: de 65 vragen uit de vraagbank, 25 begripsvragen met een korte versie voor de minigames (vallende blokken, poorten, koppelen) en de 4 sorteersets. Hij staat bij Oefenlab, Games.

Hoe: nieuw bouwscript `boekje-2/bouw-racer.py`. Het neemt het spel uit `racer.html` (boekje 1) en vervangt alleen de instellingen, de vragen en de sorteersets door de inhoud van `boekje-2/data-bron.py`. Eigen opslag (`edu-racer:gesch3-SZ`), dus de racer van boekje 1 blijft zoals hij was. De korte omschrijvingen (1 tot 4 woorden per begrip) zijn nieuw geschreven en staan in het bouwscript.

Getest: het spel meldt geen fouten in de vragen; auto kiezen, starten en de minigames quiz, swipen, vallende blokken en poorten gespeeld op 820 px; vragencheck op 0 (5281 vragen). Niet getest: de minigame koppelen, de garage en een echte iPad. Wat de docent moet controleren: de korte omschrijvingen in de minigames.

## 2026-12-12 · Leeromgeving (boekje 1 en 2) heeft nu een donkere modus; dia's H3 en H4 verkleind

- **Donkere modus** in `app.html` (en dus ook `boekje-2/app.html`): volgt de instelling van het apparaat, zoals de rest van de site. Hoe: 39 vaste witte en lichte achtergronden en de groene tekstkleur zijn kleurvariabelen geworden; in het donker krijgen die een donkere waarde. In licht is er niets veranderd (de variabelen hebben daar de oude kleuren). De kleuren van de hoofdstukken en het koraal zijn in het donker iets lichter voor de leesbaarheid.
- **Dia's H3 en H4**: de 78 hele dia's waren 1600 px breed; nu 1280 px zoals de regel zegt (8,2 MB werd 5,9 MB).

Getest op 820 px donker: Start, Lesstof (viewer, vragen, bolletjes), Oefenlab (flash cards, leg uit, tijdlijn, oorzaak en gevolg, quiz, games), Oefentoetsen met toets op maat, Filmpjes; en licht ter vergelijking. De drie checks op 0. Niet getest: elk scherm binnen de games en de toets op maat in het donker, en een echte iPad. Ziet de docent ergens in het donker een wit vlak of onleesbare tekst, dan graag melden.

## 2026-12-12 · Tweede controle-ronde: pijlen in de dia-viewer werken weer, en 14 kleinere verbeteringen

Een tweede controle-agent liep boekje 2 door als leerling (375 px licht, 820 px donker) en legde het nieuwe werk naast de dia's en de boektekst. Gevonden en opgelost:

- **Dia-viewer in de leeromgeving (boekje 1 én 2)**: de pijlen Vorige en Volgende lagen onder de dia en deden niets bij tikken. Opgelost in `app.html` (`.deck-nav` ligt nu boven de dia). Een dia die je via de kleine plaatjes opent, toont nu meteen de hele dia in plaats van de eerste klikstap.
- **Oefentoets**: "Inleveren en nakijken" vraagt nu eerst "Inleveren? Daarna kun je niets meer veranderen." Bij koppelvragen staat "Elke letter gebruik je één keer." Het etiket "Wie ben ik?" is "Kies het goede woord".
- **Doe-boeken**: getallen als "200 euro", "78 miljard" en "3 werkenden" tellen nu goed. Bovenaan elk doe-boek staat een link "Open de dia's".
- **Doe-boek H4**: de keten bij vraag 7 is nu een echte volgorde (minder kinderen, later minder werkenden, minder mensen die betalen); bij "Wie of wat ben ik?" staat dat je alleen de achternaam typt.
- **Oefentoets B, pakketbezorger**: vraag a vergelijkt niet meer met de flexwerker (dat stond niet in het boek); de bron begint nu zoals in het boek.
- **Vraagbank**: "in de jaren zeventig" weggehaald bij de vraag over werken dat niet loont (het boek noemt daar geen jaartal); twee vragen korter en duidelijker.
- Startpagina boekje 2: de kopbalk breekt niet meer op een telefoon.

**Niet opgelost, wel bekend**
- (Later op de dag opgelost: de leeromgeving heeft nu een donkere modus, zie hierboven.)
- (Later op de dag opgelost: de dia's van H3 en H4 zijn nu 1280 px.)
- Enkele knoppen in de leeromgeving zijn lager dan 40 px ("Overzicht", "Schermvullend", "Presenteer").
- De melding "Gebruik het nakijkblad" als de AI niet bereikbaar is, komt uit `nakijker.js` en past niet precies bij de toets.
- Foto van het WAO-protest (H4 dia 1 en 3): rechten door de docent te bevestigen.

Getest: pijlen in de viewer (boekje 1 H1 en boekje 2 H4), beide toetsen tot en met inleveren, doe-boek H4, de drie checks op 0.

## 2026-12-12 · Boekje 2: doe-boek hoofdstuk 4 (nieuw, 25 vragen)

De docent had voor hoofdstuk 4 nog geen doe-boek. Er is er nu een, gemaakt bij zijn 13 dia's: `boekje-2/doeboek.html?h=4`, 25 vragen in 5 blokken (Start, Problemen, Oplossingen, Zelf doen en flexwerk, Afsluiting). Zelfde opzet als H3: combineren, goed of fout, cijfers van de dia lezen, ketens van oorzaak en gevolg, volgorde, open vragen met AI-feedback, exit-ticket en zelfcheck met de vier doelen van dia 2. Alle feiten en cijfers komen van de dia's. Nieuwe opslagsleutel `gv-doeboek-sz-h4`. Het keuzescherm, de leeromgeving en de startpagina tonen nu vier doe-boeken.

Getest: alle vijf blokken op 375 px (licht) en 820 px (donker), geen horizontaal scrollen, geen scriptfouten; de drie checks op 0. Niet getest: AI-feedback. Wat de docent moet controleren: het hele doe-boek H4, het is nieuw en niet van hem.

## 2026-12-12 · Boekje 2: 16 extra oefenvragen voor H3 en H4, oefentoets B aangevuld

- **Vraagbank** (Oefenlab, quiz en games van boekje 2): 8 nieuwe vragen voor H3 en 8 voor H4, vooral situaties ("Mevrouw Smit is in 1968 al twee jaar ziek. Welke wet helpt haar?"). Nu 65 vragen. Uit "alle stukken tekst" en de dia's van de docent.
- **Oefentoets B**: drie vragen erbij op advies van de controle-agent: personen koppelen aan AOW, WW, WAO en ABW; partijen koppelen aan hun standpunt; een bronvraag over pakketbezorgers (de bron staat er in eigen woorden). Nu 21 vragen, 46 punten, 55 minuten.

Getest: vragencheck op 0 (5160 vragen), beide toetsen doorlopen op 375 en 820 px. Wat de docent moet controleren: de nieuwe vragen.

## 2026-12-12 · Boekje 2: controle door een agent, 17 verbeteringen verwerkt

Een controle-agent heeft beide oefentoetsen als leerling gemaakt en alles naast het materiaal van de docent gelegd: 98 onderdelen (toets A 25, toets B 18, doe-boek H3 43, 9 bolletjes en 3 slotvragen). Geen foute antwoordsleutels gevonden. Wel verbeterpunten, die zijn verwerkt:

- **Doe-boek H3 vraag 26**: ook de afgeronde bedragen van de dia (1582 en 1419) tellen nu goed, en een euroteken vóór het getal mag.
- **Doe-boek H3 meerkeuze**: het goede antwoord stond 9 keer op rij op B en daarna 8 keer op A (de volgorde van het papieren doe-boek). De antwoorden staan nu door elkaar. Wie vóór vandaag 14:00 al meerkeuzevragen in doe-boek H3 had gemaakt, kan daar een ander antwoord aangevinkt zien.
- Doe-boek H3: onderschrift van de affiche (vraag 14) klopt nu met de affiche; "zo veel"; overal "sociaaldemocraten".
- **Oefentoets B**: vraag over Jos heet nu "Opnieuw gekeurd" en past bij het boek (Balkenende, herkeuren); Armenwet bij het koppelen noemt nu eerst de kerk; "slechts" is "alleen"; een onlogisch fout antwoord vervangen; bij twee open vragen staat wat niet gevraagd wordt nu als extra tussen haakjes.
- **Oefentoets A** vraag 23c: de extra zin uit de bespreking van de docent staat bij het nakijkpunt.
- **Bolletjes**: het echtpaar Jans heeft nu tekst en nakijkpunten; de AOW is "voor iedereen vanaf 65 jaar (nu 67)"; bij Drees staat dat hij niet alle wetten zelf bedacht; de slotvragen verklappen het antwoord niet meer; overal het label "AI-illustratie".

Niet gedaan, wel gemeld door de agent: oefentoets B heeft geen bronvraag en mist Marshallhulp, Lubbers en Kok en de partijen; doe-boek H3 vraag 34 heeft lange antwoorden (tekst van de docent, niet ingekort); de loongolf staat in de tijdlijn op 1964 terwijl het boek "halverwege de jaren zestig" zegt.

Getest: de drie checks op 0, doe-boek H3 en beide toetsen laden zonder fouten.

## 2026-12-12 · Boekje 2: vier nieuwe beelden uit Gemini, met bolletjes bij H3 en H4

Joost wilde beelden uit zijn Gemini-omgeving, in zijn vaste promptstijl ("A cinematic photograph illustrating ..., documentary style, photorealistic, 8k resolution"). Vier beelden gemaakt met Nano Banana 3 en verkleind naar 1400 px (150 tot 230 KB) in `img/flow/sz-*.jpg`:
- **AOW, jaren vijftig** (ouder echtpaar met envelop): kaart hoofdstuk 3 en de Lesstof van H3.
- **Wederopbouw op de werf** (arbeider en directeur geven een hand): Lesstof H3.
- **Flexwerk** (fietsbezorger in de regen, vrouw met rollator): kaart hoofdstuk 4 en de Lesstof van H4.
- **Schoolbank met schrift**: bovenaan de oefentoets-pagina, met het label "AI-illustratie".

De drie beelden in de Lesstof hebben elk drie klikbare bolletjes met een vraag en nakijkpunten (`data/galerij.js`). De teksten komen uit de dia's en het antwoordenblad van de docent. Daarmee is het open punt "bolletjes voor het plaatje van H3" af.

Getest: startpagina, toetspagina en de bolletjes bij H3 en H4 op 375 px (licht) en 820 px (donker); de drie checks op 0. Niet getest: de AI-knop bij de bolletjes (Worker niet bereikbaar vanuit de bouwomgeving).

Wat de docent moet controleren: of de beelden passen (het zijn illustraties, geen echte foto's) en de vragen bij de bolletjes.

## 2026-12-12 · Geschiedenis 3 mavo, boekje 2 aangevuld: dia's H3 en H4, doe-boek H3, twee oefentoetsen

Joost: van het tweede boekje (Sociale zekerheid en verzorgingsstaat) stond nog weinig op de site. Het materiaal komt van zijn OneDrive.

**Wat er bij is**
- **Dia's hoofdstuk 3** (65 dia's) en **hoofdstuk 4** (13 dia's), met klikstappen, in de leeromgeving en in de presenteermodus (`presenteer.html?b=2&h=H3` en `H4`). Mappen `slides/SZ3` en `slides/SZ4`.
- **Doe-boek hoofdstuk 3** online (`boekje-2/doeboek.html?h=3`): 43 vragen in 7 blokken, uit het doe-boek en het antwoordenblad van de docent, met controle en AI-feedback.
- **Oefentoets A** (`boekje-2/toets.html?t=a`): de oefentoets H1 t/m H4 van de docent, 25 vragen, 55 punten, 60 minuten, met de antwoorden uit zijn bespreking.
- **Oefentoets B** (`?t=b`): 21 andere vragen bij dezelfde stof, 46 punten, 55 minuten (eerst 18 vragen; later op de dag aangevuld). Door Claude geschreven uit de lesstof van de docent. Er staat bij dat de docent deze nog niet heeft gecontroleerd.
- De toets: één vraag tegelijk, klok die doorloopt na herladen, overzicht, inleveren, cijfer, punten per deel (keuze, invul, open), per vraag "Juiste antwoord:" en uitleg. Open vragen: AI-nakijker (lesstof SZ) vinkt de nakijkpunten aan, de leerling kan dat aanpassen. Zonder AI: zelf nakijken.
- Startpagina van boekje 2 en het tabblad Oefentoetsen wijzen nu naar de toetsen. De melding "nog in opbouw" is weg.

**Keuzes**
- Dia 14 van H4 ("Aan de slag, Feniks-opdrachten") is weggelaten. Alle 65 dia's van H3 staan erop, ook de dia's "Bespreken" met antwoorden, net als bij H1 en H2.
- Foto's in de dia's zijn gebleven (besluit 1). Ter controle: H4 dia 1 en 3 (WAO-protest), dia 6 (portret Lubbers), dia 10 (demonstratie), dia 11 (bestelbus); H3 foto's uit het boek, affiche 1947, NIX18-poster, schermafbeeldingen SVB en Rijksoverheid (dia 38).
- De dia's zijn omgezet met LibreOffice, niet met PowerPoint. Lettertypen kunnen iets afwijken.
- Korte bronfragmenten uit het doe-boek van de docent staan in doe-boek H3. Beelden uit het boek staan er niet in: daar staat "kijk op dia N".
- Doe-boek H3 gebruikt "Goed of fout". H1 en H2 hebben nog J/O; niet aangepast om bewaarde antwoorden niet te breken.
- Doe-boek H3 vraag 23: het juiste antwoord B is iets ingekort ("niet via de vakbond" weg) voor de lengteregel.
- Puntentelling oefentoets (keuze van Claude): meerkeuze 1 punt; meerdere antwoorden 2 punten, bij één fout 1; koppelen, Goed of fout, wie ben ik en invullen een half punt per stuk. Cijfer = punten : maximum × 9 + 1.
- Nieuwe opslagsleutels: `gv-doeboek-sz-h3` en `gv-toets-sz-v1`. Bestaande sleutels zijn niet veranderd.

**Getest**: de drie checks op 0. Browser op 375 px (licht) en 820 px (donker): startpagina, leeromgeving H3, H4 en Oefentoetsen, presenteermodus H3 en H4, doe-boek H3, beide toetsen van begin tot inleveren en het nakijkscherm. Geen horizontaal scrollen, geen scriptfouten.

**Niet getest**: de AI-nakijker (de Worker is vanuit de bouwomgeving niet bereikbaar; alleen de terugval "zelf nakijken" is gezien). Een echte iPad met Safari. Niet elke klikstap van alle 78 dia's is bekeken.

**Wat de docent moet controleren**: oefentoets B (vragen en antwoorden), de puntentelling, de foto's in de dia's, of de dia's "Bespreken" openbaar mogen, en of de AI-nakijker bij de toets goed nakijkt.

## 2026-12-11 · Oude films bij hoofdstuk 3 (jaar 3 mavo) weggehaald

Joost: "de oude films mag je eraf halen". De oude instructiefilms Enkelvoudige rente (3.2) en Kredietkosten uitrekenen (3.3) zijn uit de lijst gehaald; daarvoor staan de nieuwe uitlegfilms er. Keuze: Nieuw saldo uitrekenen (3.1) en Samengestelde rente (3.2) blijven staan, omdat daar nog geen nieuwe film voor is. De films zelf staan nog op Drive. Getest: filmlijst SE 3.13 op 375 en 820 px, drie checks op 0.

## 2026-12-11 · Drie nieuwe uitlegfilms bij hoofdstuk 3 (jaar 3 mavo)

Joost wilde de nieuwe films uit zijn project "uitleg films maken" bij "Alle filmpjes" van hoofdstuk 3. Gevonden in zijn map Downloads: Enkelvoudige rente (3.2), Kredietkosten (3.3) en Wisselkoersen (3.4). Ze staan achter de bestaande films van dezelfde paragraaf, met het label "Nieuwe uitlegfilm", en ook op de paragraafpagina's.

Hoe: de films stonden niet op Google Drive en uploaden via de koppeling lukt niet bij deze grootte. Omdat Joost ze meteen nodig had, staan ze verkleind (1280 px, samen 11,6 MB) op de site zelf in `economie/j3h3/films/`. Dat is een bewuste uitzondering op de regel "geen mp4 in de repo"; wil Joost ze later op Drive, dan kan het `mp4`-veld in `j3h3/bron/films.json` vervangen worden door een Drive-id. `economie.js` kent nu naast `film` (Drive) en `yt` ook `mp4` met `poster` (`fPoster`, `fKnop`). `bouw-oefen.py` sorteert extra films op paragraaf.

Getest: afspelen in de filmlijst van SE 3.13 en op paragraaf 3.4, op 375 en 820 px, geen consolefouten; de filmlijst van 4 mavo SE 1 is onveranderd; de drie checks op 0. Niet getest: echte iPad met Safari. Niet toegevoegd: de film "Bank, rente en bankrun" (1 dec, andere stijl, 21 MB); Joost is gevraagd of die er ook bij moet.

## 2026-12-11 · Oud oefen-SE H1 + H3 (jaar 3 mavo) weggehaald

Joost zei ja op de vraag of het oude oefen-SE over hoofdstuk 1 en 3 weg mag (het past niet meer bij het PTA en was nergens meer gelinkt). `economie/se13/bron/` is verwijderd, de instelling in `bouw-toets.py` ook. `economie/se13/toets.html` is nu een doorverwijzing naar de toetsen van jaar 3, zodat oude links en bladwijzers blijven werken. Voortgang die leerlingen op hun eigen apparaat hadden bij dit oefen-SE is niet meer te zien. Getest: de drie checks op 0, doorverwijzing in de browser. De oude bestanden staan nog in de git-geschiedenis.

## 2026-12-11 · Economie jaar 3 mavo opnieuw opgebouwd: Informatie, Leerlab en de toetsen uit het PTA

**Na de review door een Opus-agent (zelfde dag):** de agent rekende alle antwoorden van de drie toetsen zelf na en vond geen fouten in antwoorden of PTA-gegevens. Verbeterd: de formule staat bij het nakijken niet meer drie keer; vraag 8d (1 ster) heeft nu 4 keuzes; "Op de kaart" is "Bij elke pizzeria"; Mila (3 sterren, rood staan) is 19 jaar; op de Informatie-pagina staat bij de hoofdstukken uit het boek van jaar 4 hoe ze in het PTA heten; een bouwbestand van Python (`__pycache__`) is uit de repo gehaald en er is een `.gitignore`. Niet gedaan: de taalfout "vraagen" in de melding bij inleveren zit in alle bestaande toetsen (ook op main) en vraagt het opnieuw bouwen van alle toetsen; dat is apart werk.

De docent: de startpagina van 3 mavo klopte niet. De hoofdstukken stonden er los op, en de SE's klopten niet met het PTA.

**Startpagina** (`economie/jaar.html?j=jaar-3&n=mavo`)
- Geen losse hoofdstukken meer. Twee deuren: **Informatie** (leren) en **Leerlab** (oefenen). Daaronder de toetsen uit het PTA.
- Informatie (`&deel=informatie`): de 8 hoofdstukken van het boek van 3 mavo, hoofdstuk 7 en 8 uit het boek van 4 mavo (voor SE 3.22) en de rekenvaardigheden. Bij elk hoofdstuk staat bij welke toets het hoort.
- Leerlab (`&deel=leerlab`): kies een hoofdstuk, daarna zie je alles om te oefenen: begrippen, leg uit, welke formule, rekentrainer, quiz, games, de oefentoets en de opdrachten op papier. Het hoofdstuk van het SE dat nu komt (H3) staat voor.
- Code: `jaarPta` in `economie.js`. Een niveau met `pta:1` in `JAREN` krijgt deze opzet.

**Toetsen volgens het PTA 3M** (uit de schermafbeelding van de docent)
- SE 3.11: hoofdstuk 1, 5%, periode 1, 50 minuten, herkansbaar. Pagina `jaar-3/mavo/se-1` (was "SE H1 + H3").
- PO 3.12: praktische opdracht over hoofdstuk 2 en 4, 5%, periode 1, niet herkansbaar. Nieuwe pagina `jaar-3/mavo/po-h2-h4`.
- SE 3.13: hoofdstuk 3, 5%, SE-week periode 1 (januari), 50 minuten, herkansbaar. Nieuwe pagina `jaar-3/mavo/se-3-13-h3`. Staat op de startpagina als "Nu aan de beurt".
- SE 3.21: hoofdstuk 5 en 6, 7,5%, periode 2, 50 minuten. Pagina `jaar-3/mavo/se-3-h5-h6` (pad is gelijk gebleven).
- SE 3.22: hoofdstuk 7 en 8 (boek 4 mavo) en hoofdstuk 8 (boek 3 mavo), 12,5%, SE-week periode 2, 100 minuten. Pagina `jaar-3/mavo/se4-h7-h8` (pad is gelijk gebleven).
- Geen deep link is veranderd. De twee nieuwe pagina's staan niet in `paginas.json`; `economie.js` voegt ze toe bij het laden.
- De SE-pagina's laten de feiten uit het PTA zien (vorm, weging, periode, duur, herkansing). Een SE over één hoofdstuk heeft geen keuzeknoppen meer.

**Drie digitale oefentoetsen hoofdstuk 3** (`economie/j3h3/toets.html`, `?t=t2`, `t3`, `t4`)
- 1 ster (46 punten, 45 minuten), 2 sterren (58 punten, 60 minuten), 3 sterren (56 punten, 60 minuten). Heel hoofdstuk 3: 3.1 tot en met 3.4.
- **Eerlijk**: de drie oefentoetsen uit het gesprek "oefentoetsen hoofdstuk 3 mavo" heb ik niet kunnen vinden (niet in de repo, de projectbestanden, de Mac, OneDrive of Google Drive). Deze drie zijn daarom nieuw geschreven, naar het voorbeeld van de oefentoetsen van de docent ("Oefentoets H3.1 en 3.2 geld en rente" en "hoofdstuk 3 Oefentoets"): bronnen, deelvragen, afronden, andere situaties en getallen.
- Regels van 27 november gevolgd: formule alleen bij de procentformules, daarna de berekening; bij 3 sterren geen formule; indeelvragen met 5 of 6 situaties; lenen met een tabel; stellingen als "Goed of fout?".
- Nakijken: bedragen, procenten en keuzes kijkt de site na. De formule, de berekening en de uitleg gaan naar de AI-nakijker (Haiku via de Worker, zelfde als bij jaar 2 H2). Lukt dat niet, dan kijkt de leerling zelf na met het antwoordmodel.
- Alle antwoorden worden in `j3h3/bron/toetsen.py` uitgerekend en gecontroleerd, niet overgetypt.
- De oude "Oefentoets A" (t1) staat er nog, als vierde. Opslagsleutel `eco-j3h3-toets-v1` is niet veranderd.
- De oefenomgeving van H3 (`oefen.html`) is herbouwd en toont nu alle vier.

**Keuzes**
- "Leerlab" is de naam op de jaarpagina. In de oefenomgeving van een hoofdstuk heet het nog Oefenlab.
- Hoofdstuk 7 (boek 3 mavo) hoort volgens het PTA bij SE 4.21 in jaar 4. Het staat wel bij Informatie en in het Leerlab, zonder toets erbij.
- De titels van H7 en H8 uit het boek van 4 mavo zijn op de site "Nederland handelsland" en "Welvaart wereldwijd". In de PTA-lijst staan de titels uit het PTA.
- Het oude oefen-SE over H1 en H3 samen (`se13/toets.html`) bestaat nog, maar er wijst geen knop meer naar. Het past niet meer bij het PTA.
- Bij 3 sterren vul je een negatief saldo in zonder minteken ("hoeveel stond zij rood"), omdat het cijfertoetsenbord van de iPhone geen min heeft.

**Getest**
- `vragencheck`, `linkcheck`, `a11ycheck`: 0 fouten.
- Browser (Chromium) op 375 en 820 px, licht en donker: startpagina, Informatie, Leerlab, alle vijf de toetspagina's, de toets zelf. Geen consolefouten, geen horizontaal scrollen. Jaar 2, jaar 4 en 3 havo/vwo nog nagelopen.
- De drie toetsen automatisch ingevuld met alle goede antwoorden: 10,0. Met een onbereikbare Worker: nette melding en zelf nakijken.
- Een aparte controle heeft alle sommen nagerekend en de pagina's naast het PTA gelegd. Daarna een tweede review.

**Niet getest**
- De echte AI-nakijker: de Worker is vanaf mijn werkplek niet bereikbaar. Getest met een nagebootst antwoord.
- Een echte iPad in Safari.

**Controleer als docent**
- Maak op de iPad één toets en kijk of de AI de berekening en de uitleg goed nakijkt.
- Lees de drie toetsen door: kloppen de vragen met wat je in de les doet (bijvoorbeeld het woord "renteverschil" en de koerstabel "U koopt / U verkoopt")?
- Het oefen-SE bij SE 3.22 gaat alleen over H7 en H8 uit het boek van 4 mavo, nog niet over "Over de grens".
- Mag het oude oefen-SE H1 + H3 weg, of wil je het terug op een pagina?

## 2026-12-01 · Open dag: scherpe startfilm en scherpere posterbeelden

De docent vond de startfilm van Missie Vellesan lelijk: op een breed scherm zag je alleen een korrelig stuk muur met een deur. Oorzaak: de oude startfilm was maar 540 × 960 pixels en staand gefilmd. Op een breed scherm werd er een smalle strook uitgeknipt en zo'n zes keer uitvergroot.

- Nieuwe startfilm, opnieuw geknipt uit de originele opnames (niet uit de oude clips). Waar de opname 4K is (techniek, aula met leerlingen, lokalen in het nieuwe deel) is er netjes verkleind. De HDR-kleuren van de iPhone zijn goed omgezet, gestabiliseerd, licht verscherpt.
- Twee versies, de pagina kiest zelf:
  - `media/start-staand.mp4` (1080 × 1920, 15,6 s, 7,6 MB) voor iPad en telefoon rechtop: hal, aula, bibliotheek, tekenlokaal, biologie, techniek, talenlokaal, aula met leerlingen.
  - `media/start-breed.mp4` (2560 × 1440, 10 s, 10,2 MB) voor laptop, digibord en iPad dwars: een drieluik van drie staande films naast elkaar die om beurten wisselen. Zo hoeft niets uitvergroot te worden.
- De oude `intro.mp4` en `intro.jpg` zijn weg. Het zoom-effect op de achtergrond is kleiner (1,01 → 1,05 in plaats van 1,08 → 1,18) en de streepjes-laag (scanlijnen) is weg; beide maakten het beeld zachter.
- Posterbeelden van alle stops (`media/s*.jpg`, `b*.jpg`) zijn nu 1080 × 1920 in plaats van 720 × 1280, met per film het scherpste beeld uit de eerste seconden.
- Werkbestanden en het knipscript staan op de Mac in `Documents/OPEN DAG /_claude_werk/intro2/` (`shot.sh`).

**Niet veranderd, eerlijk gezegd**: de filmpjes bij de stops zijn al 1080 × 1920. De hoofdopname (IMG_9193, de rondgang door het oude gebouw) is op de iPhone in 1080p gefilmd, dus hoger dan dit kan niet uit dat materiaal. Alleen echt opnieuw filmen in 4K geeft daar meer detail.

**Getest**: de drie controles op 0; startscherm in Chromium op 375, 820 (licht) en 1440 px (donker): goede film gekozen, speelt af, geen horizontaal scrollen, geen consolefouten.
**Niet getest**: Safari op een echte iPad, en of oudere iPads de brede film (2560 × 1440) soepel afspelen als ze dwars worden gehouden.
**Controleren**: of de shots in de startfilm de goede indruk van de school geven.
## 2026-12-01 · SE-pagina's opnieuw geordend: twee delen, geen losse blokken

De docent vond de SE-pagina weer onoverzichtelijk ("deze hoeven niet los") en vroeg om een onderzoek naar een betere ordening.

**Onderzoek (SE 1 op 820 px, iPad)**
- De pagina was 8514 px hoog: ruim zeven schermen. De voorbeeldpagina (jaar 2 hoofdstuk 2) heeft twee delen: Leren en Oefenen.
- Er stonden zes blokken met elk een eigen grote kop: Leren, Kijk en luister, Het Oefenlab, Formules en papier, Oefen-SE en Verder.
- Het blok met filmpjes was 4201 px hoog. Door een fout stonden de filmpjes van beide hoofdstukken tegelijk open (`hidden` werkte niet op `.rfilms`). Het Oefenlab begon daardoor pas na vijf schermen.
- De leerling moest drie keer een hoofdstuk kiezen: bij de knopjes in het titelblad, bij de filmpjes en in het Oefenlab.
- "Formules en papier" en het oefen-SE zijn hulp bij het oefenen, maar stonden als losse blokken onder het Oefenlab.

**Nieuwe indeling** (alle SE-pagina's met twee of drie hoofdstukken)
- **Deel 1 · Leren**: de hoofdstukken als kaarten, met daaronder "Alle filmpjes". Eén speler met de gekozen film (paragraaf en oefenknop erbij) en een lijst ernaast om uit te kiezen. Eén hoofdstuk tegelijk.
- **Deel 2 · Oefenen**: het Oefenlab. Per hoofdstuk acht tegels: Mijn route, de zes onderdelen en de oefentoets van het hoofdstuk. Daaronder "Voor heel SE 1": het oefen-SE, alle formules en oefenen op papier (klapt uit).
- Weg: de blokken "Formules en papier" en "Deel 3 · Test jezelf", het gestippelde vak onder het Oefenlab en de hoofdstukknopjes in het titelblad (de kaarten staan er direct onder).
- Kiest de leerling bij de filmpjes een hoofdstuk, dan staat het Oefenlab ook op dat hoofdstuk. Andersom niet: dan zou de pagina verspringen.
- SE 1 is nu 4330 px hoog op de iPad (was 8514). De ankers `#leren`, `#filmpjes`, `#oefenen` en `#oefense` werken nog.

**Getest**: vragencheck, linkcheck en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker, zonder consolefouten: SE 1 (hoofdstuk wisselen, film kiezen en starten, uitleg in stappen, papier uitklappen, alle links van de tegels) en de andere SE-pagina's van jaar 3 en 4.
**Niet getest**: echte iPad. Films spelen via Drive en YouTube; die zijn vanuit de testomgeving niet bereikbaar.

## 2026-12-01 · SE-pagina's: de filmpjes terug op één plek

- In de oude leeromgeving van SE 1 stonden alle filmpjes in een eigen tabblad. Sinds die is vervangen door de SE-pagina stonden ze alleen nog per paragraaf, dus op de SE-pagina zag je ze niet meer.
- Nu heeft elke SE-pagina (met 2 of 3 hoofdstukken) onder Leren een blok "Kijk en luister": kies een hoofdstuk en je ziet al zijn filmpjes en de uitleg in stappen, op volgorde van de paragrafen. Bij elk filmpje staat de paragraaf, een oefenknop en een link naar de paragraaf. Eén hoofdstuk tegelijk.
- Komt uit `data.json` van elk hoofdstuk (`seFilms` in `economie.js`), dus nieuwe filmpjes verschijnen vanzelf. Dubbele films binnen een hoofdstuk worden één keer getoond; films zonder paragraaf niet.
- De oude link `se3/app.html#films` gaat nu naar dit blok.
- Versienummer van `economie.js` en `economie.css` opgehoogd (`20261201b`).

**Getest**: Chromium op 375 (licht), 820 (donker) en 1280 px: SE 1 toont 3 filmpjes bij H1 en 14 bij H2, wisselen van hoofdstuk werkt, de uitleg in stappen klikt door, geen horizontaal scrollen, geen consolefouten. Checks op 0.
**Niet getest**: afspelen (Drive is geblokkeerd in de testomgeving), echte iPad.
**Controleren**: kijk op de SE 1-pagina bij "Kijk en luister" of je alle filmpjes ziet die je verwacht.

## 2026-12-01 · Nieuwe versie komt meteen door (versienummer achter economie.js en economie.css)

De docent zag na het live zetten nog de oude SE-pagina, met een Oefenlab dat niet goed stond. Oorzaak: de browser bewaart `economie.js` en `economie.css` een tijd. Dan kan de nieuwe pagina met de oude opmaak worden getoond.

- `economie/h.html`, `jaar.html` en `index.html` laden beide bestanden nu met een versienummer (`?v=20261201`). Na elke wijziging aan die bestanden gaat het nummer omhoog (staat in `CLAUDE.md`), zodat iedereen meteen de nieuwe versie krijgt.

**Getest**: de drie controles op 0; SE 1-pagina en jaarpagina in Chromium zonder consolefouten.
**Niet getest**: Safari op een echte iPad.

## 2026-12-01 · SE-pagina's: nieuw titelblad en het hele Oefenlab op de pagina

De docent vond de SE 1-pagina lelijk en miste het Oefenlab zoals op de andere pagina's.

- **Titelblad** (alle SE-pagina's met twee of drie hoofdstukken): de uitgerekte, wazige foto over de hele breedte is weg. Links staat nu "Schoolexamen 1" met de uitleg, twee knoppen (Begin met leren, Naar het Oefenlab) en de hoofdstukken als knopjes. Rechts staan de beelden van de hoofdstukken als kaarten, scherp op hun eigen formaat, met een rond etiket "SE 1".
- **Deel 2 · Oefenen is nu het Oefenlab zelf**, in de groene band van de hoofdstukpagina's. De leerling kiest eerst het hoofdstuk en ziet dan de zes onderdelen met één zin uitleg: Begrippen, Leg uit, Welke formule?, Rekentrainer, Quiz en Games. Elke tegel opent dat onderdeel direct in de oefenomgeving van het hoofdstuk. Eronder: Mijn route (voor wie niet weet waar te beginnen) en de oefentoets van het hoofdstuk.
- De formules en het papieren werk staan in een eigen blok "Ook handig".
- `se3/toets.html` en `bouw-toets.py` zijn niet aangeraakt (daar werkt een andere thread aan).

**Getest**: vragencheck, linkcheck en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker, zonder consolefouten: SE 1 (ook wisselen van hoofdstuk in het Oefenlab en de links van alle tegels), SE 2 met drie hoofdstukken, SE 3, SE 1 van jaar 3, de herhaling H7 + H8 en het eindexamen.
**Niet getest**: echte iPad.

## 2026-12-01 · Economie 4 mavo 1.2: film "Producten vergelijken in procenten"

- De instructiefilm van meneer Boersen over procentuele vergelijkingen (tv bij bol.com en Wehkamp) staat bij de filmpjes van 1.2, met "Oefen: procent verandering" naar de rekentrainer. Toegevoegd in `economie/j4h1/bron/films.json`, `data.json` opnieuw gebouwd.

**Getest**: Chromium op 375 en 820 px: de kaart staat bij 1.2, geen consolefouten. Checks op 0.
**Niet getest**: afspelen. De film stond op 1 december nog privé op Drive.
**Controleren**: zet de film op Drive op "Iedereen met de link", anders zien leerlingen hem niet.

## 2026-12-01 · Oefen-SE's: nieuwe opmaak, één vraag tegelijk en de eigen oefen-SE's vindbaar

De docent vond de opmaak van `economie/se3/toets.html` lelijk en kon de oefen-SE's voor de drie leerlingen (herkansing H1 en H2) niet vinden op de site.

- **Eigen oefen-SE vindbaar.** Op het keuzescherm van het oefen-SE van SE 1 staat een blok "Voor jou gemaakt". Heeft de leerling zijn link al eens geopend op dat apparaat, dan staat bovenaan een groot blok "Jouw eigen oefen-SE" met zijn naam. Anders vult hij zijn code in (de code staat in de link, na `l=`). Een verkeerde code geeft een melding. De naam staat alleen op het apparaat (nieuwe sleutel `eco-mijn-oefen-se-v1`), niet in de repo. Leerlingen die hun link al eerder openden, worden ook herkend (via hun voortgang), maar dan zonder naam.
- De persoonlijke pagina heet nu "Jouw eigen oefen-SE" en heeft onderaan een link naar alle oefen-SE's. De vragen zijn niet veranderd: de Word-bestanden van vandaag zijn dezelfde als die online staan (vraagnummers per leerling vergeleken: 16, 25 en 25). AI-nakijken zat er al in.
- **Nieuwe opmaak keuzescherm** (alle 29 online oefentoetsen, via `bouw-toets.py`), in de stijl van de SE-pagina's: foto-hero (lege toetszaal, Unsplash, `economie/img/toets.jpg`) met een knop voor de toets die aan de beurt is, rustige rijen per toets met het niveau als tekst, en de toets op maat als groen slotblok.
- **Toets maken: één vraag tegelijk.** Onderin Vorige en Volgende, in het midden "Vraag 3 van 24". Daarop tikken geeft een overzicht van alle vragen (beantwoord, half, nog open) met **Inleveren en nakijken**. De plek in de toets wordt onthouden (veld `pos` in de bestaande opslag; geen nieuwe sleutel). Bovenaan staat de naam van de toets (Oefen-SE 1 in plaats van "Toets 1") en het deel. Klok, nakijken en AI zijn niet veranderd.
- SE 1-pagina: de tekst bij het oefen-SE noemt de toets op maat en de eigen oefen-SE.

**Getest**: vragencheck, linkcheck en a11ycheck op 0. Chromium op 375 px (licht en donker) en 820 px (licht en donker): keuzescherm, verkeerde code, toets starten, vooruit en terug, overzicht, naar een vraag springen, herladen (zelfde vraag terug), inleveren, resultaat, en de eigen oefen-SE na het openen van een persoonlijke link. Ook de toetsen van j2h2 (sterren, alleen rekenen), se56, j4h1, j3vh2 en se13. Geen consolefouten, geen horizontaal scrollen.
**Niet getest**: echte iPad; de AI zelf (Worker niet bereikbaar vanuit de testomgeving; er is niets aan het nakijken veranderd).
**Controleren**: open één persoonlijke link en daarna `economie/se3/toets.html` op dezelfde iPad: staat "Jouw eigen oefen-SE" bovenaan?

## 2026-11-30 · SE-pagina's: het Oefenlab zichtbaar, leren en oefenen duidelijk gesplitst

De docent miste op de SE 1-pagina de link naar het Oefenlab en de splitsing tussen leren (informatie) en oefenen, zoals op de voorbeeldpagina van jaar 2 hoofdstuk 2.

- **Deel 2 · Oefenen** op de SE-pagina's met twee of drie hoofdstukken: per hoofdstuk weer één rij met drie knoppen: **Oefenomgeving**, **Oefenlab** en **Oefentoets**. De keuzehulp met "Ik ken de stof nog niet goed" is weg; die verstopte het Oefenlab achter een zin.
- Daaronder blijven "Welke formule heb ik nodig?" (alle formules) en, bij SE 1, het papieren werk.
- De koppen zeggen nu wat het deel is: bij Leren "Hier staat de informatie", bij Oefenen "Heb je de stof geleerd? Dan ga je hier oefenen."

**Getest**: vragencheck, linkcheck en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker, zonder consolefouten: SE 1; op 820 px ook SE 2, SE 3, SE 1 van jaar 3 en het eindexamen.
**Niet getest**: echte iPad.

## 2026-11-30 · Herkansing economie 4 mavo H1 en H2: oefenvragen per leerling, digitaal

- De oefenvragen die Joost voor de herkansing van vrijdag 4 december maakte (Word, per leerling) staan nu online, voor drie leerlingen (16, 25 en 25 vragen). Elke leerling heeft een eigen link `economie/herkansing/oefen.html?l=<code>&n=<naam>`. De naam komt uit de link en staat bovenaan elk scherm; in de repo staan alleen codes, geen namen. De links met namen staan bij Joost.
- Werkwijze zoals in het Word-bestand: maak vraag A, tik op **Laat nakijken**, en ging het niet goed, dan krijg je vraag B (zelfde onderwerp, andere getallen). Is A goed, dan mag B nog als extra.
- Nakijken: getallen, Goed of fout, indelen, volgorde en meerkeuze kijkt de pagina zelf na (met "Juiste antwoord:"). Uitleg en berekeningen kijkt de AI na (bestaande Worker via `nakijker.js`) met nakijkpunten en het nakijkmodel van Joost. De feedback heeft drie kopjes: Wat goed is, Wat anders moet, Volgende keer. Onder elke deelvraag staat daarna "Zo kan het" uit het nakijkmodel.
- Werkt de AI niet, dan kijkt de leerling zelf na met "Zo kan het" en kiest "Ja, alles goed" of "Nee, niet alles".
- Rekenhulp: de stappenplannen achter in elk Word-bestand, per leerling.
- Aan het eind een resultaatoverzicht en een bestand om via AirDrop naar Joost te sturen (alleen wat goed ging en wat niet, geen antwoorden).
- Hoe: alle 34 vraagparen staan één keer in `economie/herkansing/data.json`, met per code de lijst vragen. De pagina leest dat bestand; geen bouwscript nodig. De grafieken uit de Word-bestanden staan verkleind in `economie/herkansing/img/`. Opslag in een nieuwe sleutel `eco-herkansing-h1h2-v1-<code>`.
- Keuzes: "juist/onjuist" is "Goed of fout" geworden, "omcirkel" is "kies". De docentoverzichten met cijfers staan niet in de repo. De naam gaat niet naar de AI. De pagina staat nergens gelinkt en heeft `noindex`.

**Getest**: alle rekenantwoorden uit het nakijkmodel nagerekend; Chromium op 375 px (licht) en 820 px (donker) met nakijken, vraag B, volgorde, Goed of fout, indelen, rekenhulp, resultaat en een verkeerde link; AI-pad met een nagebootste Worker en met een Worker die niet antwoordt; één echte nakijkvraag (5.3) naar de Worker vanaf de live site gaf goede uitleg per punt; geen consolefouten, geen horizontaal scrollen; vragencheck, linkcheck en a11ycheck op 0.
**Niet getest**: op een echte iPad, en het echte AI-nakijken vanaf deze pagina zelf (de Worker is vanuit mijn werkomgeving niet bereikbaar; dat kan pas als de pagina live staat).
**Controleren**: open na het samenvoegen één link, maak één open vraag en tik op Laat nakijken. Klopt de feedback?

## 2026-11-30 · Economie SE 1: de opgaven van de vier oefen-SE's opnieuw geschreven

De vier online oefen-SE's van SE 1 (`se3/bron/toetsen.json`) hadden dezelfde rekenopgaven als de oefen-SE's op papier, met de oude opzet. De opgaven zijn nieuw geschreven volgens de regels van de docent van 27 november.

- **Oefen-SE 1 en 2** (8 opgaven): een indeelvraag met 6 situaties (primair inkomen of overdrachtsinkomen), loon en koopkracht, prijsstijging in procenten, indexcijfer, enkelvoudige en samengestelde rente, lenen met een tabel, en een opgave "Goed of fout?" met 5 stellingen.
- **Oefen-SE 3 en 4** (4 opgaven, verdieping): sparen en koopkracht, de CPI met wegingsfactoren, twee looptijden van een lening vergelijken met een tabel, beleggen met koersverlies. Hier hoeft de leerling geen formule op te schrijven, wel twee stappen te combineren of uit te leggen.
- **Formule en berekening**: alleen bij de drie procentformules schrijft de leerling eerst de formule op ("Schrijf hier de formule die je gaat gebruiken"). De berekening is een eigen vak dat de AI nakijkt. Bij plus- en minsommen is er geen berekening.
- Procenten op 1 decimaal, formules met haakjes in de uitwerking.
- Nieuw na het inleveren: het overzicht "Waar sta je?" per onderwerp, met een tip waar je verder oefent.
- Andere situaties en getallen dan op papier. De oefen-SE's op papier blijven daarnaast bestaan (SE 1-pagina, "Ik oefen liever op papier").

**Keuzes**
- De toetsen zijn langer geworden: oefen-SE 1 en 2 hebben 52 punten en 60 minuten (was 43 en 50), oefen-SE 3 en 4 hebben 37 punten en 45 minuten (was 30 en 35).
- De meerkeuzevragen en de vier open vragen zijn niet veranderd. Ze voldoen aan de regels, maar zijn nog gelijk aan die van de oefen-SE's op papier.
- Wie al een oefen-SE online had gemaakt, ziet bij het resultaat de nieuwe opgaven met zijn oude antwoorden. Opnieuw maken lost dat op.

**Getest**: vragencheck, linkcheck en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker: alle vier de oefen-SE's ingevuld met de antwoorden van het nakijkblad, alle velden worden goed gerekend en het overzicht per onderwerp klopt. De AI was daarbij nagebootst.
**Niet getest**: het nakijken van formule en berekening door de echte AI; echte iPad.
**Controleren**: de nieuwe opgaven en uitwerkingen (alle sommen zijn nagerekend, maar de docent kent de stof); of 60 en 45 minuten passen.

## 2026-11-30 · Economie SE 1: het materiaal uit de oude leeromgeving terug, geordend

Vraag van de docent: in de oude leeromgeving van SE 1 (`se3/app.html`) zat veel bruikbaar materiaal. Hergebruik wat kan, orden het, en laat leerlingen zien wat ze kunnen gebruiken en waarom.

Wat erin zat en waar het nu staat:
- **Begrippen, sorteeroefeningen, rekentrainer, films en dia's**: stonden al in de nieuwe hoofdstukken 1 en 2. Niets dubbel gezet.
- **40 quizvragen** (5 per paragraaf) die alleen in de oude leeromgeving stonden: toegevoegd aan de quiz van hoofdstuk 1 en 2 (`j4h1/bron/lesapp.json`, `j4h2/bron/lesapp.json`; nu 150 en 155 vragen).
- **Papieren werk** (4 opdrachten en 4 oefen-SE's, elk met nakijkblad, op Google Drive): staat op de SE 1-pagina onder "Ik oefen liever op papier", ingeklapt.
- **Toets op maat met AI**: terug, op het keuzescherm van het oefen-SE (`se3/toets.html`, via `bouw-toets.py`, instelling `maat`). De leerling kiest uit 24 onderwerpen van H1 en H2 en 8, 12 of 16 meerkeuzevragen; de AI maakt daar 2 open vragen bij. De toets loopt door hetzelfde scherm als de oefen-SE's (klok, nakijken, cijfer, verbeteren met feedback). Nieuwe opslag: `gs-eco-se3-maat-v1`. Zonder Worker verschijnt de kaart niet; lukt het maken niet, dan staat er een melding en blijven de oefen-SE's bruikbaar.

**Geordend met een keuzehulp.** Deel 2 van de SE 1-pagina heet nu "Wat heb jij nodig?" met vier rijen. Elke rij zegt in de woorden van de leerling waarvoor hij is: "Ik ken de stof nog niet goed." (begrippen, quiz, games), "Rekenen gaat nog niet goed." (rekentrainer en alle formules), "Kan ik dit hoofdstuk al?" (oefentoets per hoofdstuk) en "Ik oefen liever op papier." De andere SE-pagina's krijgen dezelfde keuzehulp (zonder papier, dat is er daar niet).

**Keuzes**
- De voortgangsring, het gecombineerde oefenlab en de voortgangscode van de oude leeromgeving komen niet terug: de hoofdstukken hebben hun eigen route en voortgang.
- De toets op maat heeft geen rekenopgaven (de Worker maakt meerkeuze en open vragen). Rekenen oefent de leerling in de rekentrainer.

**Getest**: vragencheck (5.125 vragen), linkcheck en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker, zonder consolefouten: de SE 1-pagina, en de toets op maat van kiezen tot cijfer met een nagebootste Worker (ook de melding als de Worker niet antwoordt, en terugkomen na herladen).
**Niet getest**: de toets op maat met de echte Worker (niet bereikbaar vanuit de testomgeving; de aanvraag is dezelfde als in de oude leeromgeving); echte iPad; de Drive-links van het papieren werk.
**Controleren**: maak één toets op maat op de live site; open een paar papieren opdrachten.

## 2026-11-30 · Economie jaar 4: de schoolexamens voorop, oude leeromgeving SE 1 eruit

Opdracht van de docent (stap 1): de jaar 4-pagina en de SE-pagina's mooier, de SE's onder elkaar in plaats van in een groen blok, de online oefentoetsen anders, en alles uit de oude Google-opzet weg.

- **Jaarpagina 4 mavo** (`jaar.html?j=jaar-4&n=mavo`): het jaar draait nu om de schoolexamens. Bovenaan staan SE 1, SE 2 en SE 3 als brede rijen onder elkaar, elk met zijn hoofdstukken erin (direct aan te tikken) en de knoppen "Open SE" en "Oefen-SE maken". Daaronder het eindexamen en de rekenvaardigheden. Het losse raster met acht hoofdstukken is weg: elk hoofdstuk staat nu één keer, bij zijn SE.
- **SE-pagina's** (alle zes, ook jaar 3): het groene blok met genummerde tegels is weg. Deel 2 "Oefenen" is een lijst met per hoofdstuk één rij (Oefenen, Oefentoets). Deel 3 is het oefen-SE als groot slotblok.
- **Oude leeromgeving SE 1** (`se3/app.html`, de opzet van boekje 1 met tabs): vervangen door een doorverwijzing naar de SE-pagina. Oude links blijven werken (`#toets` gaat naar het oefen-SE, `#lab` naar het oefenen). `bouw-eco.py` bouwt niet meer en stopt met een melding.
- **Online oefentoetsen** (alle 29 `toets.html`, via `bouw-toets.py`): nieuw keuzescherm. Per toets een kaart met nummer of sterren, het niveau, punten, minuten en aantal vragen. De toets die aan de beurt is, is gemarkeerd. Bij een gemaakte toets staat het cijfer, bij een halve toets "Bezig". De dubbele titel ("Oefentoets 1-ster oefentoets") is weg. De toetsen van SE 1 heten nu "Oefen-SE 1" tot en met "Oefen-SE 4" en de teruglink gaat naar de SE-pagina.
- **Rekenvaardigheden jaar 4** (`jaar-4/hoofdstuk-0-rekenvaardigheden`): van een pagina met Drive-bestanden en Nearpod naar de formulepagina zoals jaar 3 (`j4h0/data.json`): keuzehulp, formulekaart, de acht instructiefilms, de rekentraining met antwoorden.
- **Herhaling H7 + H8** (`jaar-4/se6`) en **Eindexamen** (`jaar-4/eindexamen`): de Nearpod-links zijn weg. Het zijn nu pagina's in dezelfde opzet met de hoofdstukken in de nieuwe leer- en oefenomgeving. De herhalingspagina staat niet meer los op de jaarpagina (hoofdstuk 7 en 8 horen bij jaar 3); het adres werkt nog.

**Keuzes**
- De **toets op maat met AI** zat alleen in de oude leeromgeving van SE 1. Hij staat nu bij het oefen-SE (zie het stuk hierboven).
- Het gecombineerde oefenlab van H1 en H2 samen is vervallen: oefenen gaat per hoofdstuk in de nieuwe oefenomgeving. De voortgang uit de oude leeromgeving staat nog op het apparaat, maar is niet meer zichtbaar.
- Niets verwijderd: `se3/slides`, `se3/bron`, `bouw-eco.py` en de oude gegevens in `data/paginas.json` staan er nog.
- Formulepagina jaar 4: de formules komen uit de hoofdstukken (`j4h1`-`j4h3/bron/reken.js`) en de formulepagina van jaar 3. De rekenvoorbeelden heb ik zelf gemaakt.
- Jaar 3 en jaar 2 houden hun hoofdstukkenraster; alleen het blok met de SE's heeft daar de nieuwe rijen.

**Getest**: vragencheck (5.045 vragen), linkcheck (935 links) en a11ycheck op 0. Chromium op 375, 820 en 1280 px, licht en donker, zonder consolefouten en zonder horizontaal scrollen: jaarpagina 4, 3 en 2, de SE-pagina's van jaar 4 en SE H1 + H3 van jaar 3, eindexamen, herhaling, rekenvaardigheden, de doorverwijzing, en een oefen-SE van start tot cijfer (ook "Bezig" en het cijfer op het keuzescherm).
**Niet getest**: echte iPad; de AI-nakijker (de Worker is vanuit de testomgeving niet bereikbaar); de Drive-films van de formulepagina.
**Controleren**: of de formules en voorbeelden op de formulepagina jaar 4 kloppen; of de Nearpod-links echt weg mogen.

**Aanvulling (zelfde dag)**: de docent meldt dat hoofdstuk 7 en 8 in jaar 3 worden afgesloten met een SE, niet meer in jaar 4. Ze staan daarom niet meer los op de jaarpagina van jaar 4. Bij het eindexamen staat nu één zin daarover; op de eindexamenpagina zelf staan nog alle acht hoofdstukken om te herhalen.

## 2026-11-30 · Economie 4 mavo H1: filmpjes bij 1.2 en uitleg indexcijfers bij 1.3

- **1.3**: de uitleg over indexcijfers van meneer Boersen (Word-bestand "Economie Jaar 3 hoofdstuk 1 werken met indexcijfers" op OneDrive) staat nu bij de filmpjes (`economie/h.html?p=jaar-4/hoofdstuk-1-verdien-je-genoeg&par=1.3#films`). Er is geen video over indexcijfers (gezocht op OneDrive, in beide Google Drives en in de map met filmpjes die Joost in Downloads zette), dus het is een uitleg in 6 klikstappen op de plek van een filmpje: wat is een indexcijfer, boven of onder de 100, de formule, het voorbeeld van de iPhone, elk jaar kan het basisjaar zijn (biertje), en andersom van indexcijfer naar bedrag. Daaronder "Oefen: indexcijfer" naar de rekentrainer. Eigen, kortere zinnen; alleen de voorbeelden en getallen uit het document; formules met haakjes.
- **1.2**: instructiefilm "Welke formule gebruik je?" (de drie basisformules voor procenten), met "Oefen: welke formule?".
- De andere filmpjes uit de map (rente, krediet, doorlopend krediet, saldo, week naar maand, oefenvragen H2) staan al bij hoofdstuk 2. Bonus-malus, schijvensysteem, omzet en winst en consumentenprijs horen niet bij SE 1.
- "Producten met elkaar vergelijken in procenten" (bol.com en Wehkamp) past bij 1.2, maar staat niet gedeeld op Google Drive. Nog niet toegevoegd.
- Hoe: nieuw bestand `economie/j4h1/bron/films.json`. `bouw-oefen.py` zet `bron/films.json` van elk hoofdstuk bij de filmpjes in `data.json`; `economie.js` toont een film met `stappen` als klikbare uitleg (`uitlegKaart`). Zo kan elk hoofdstuk zo'n uitleg krijgen. H1 had in de leeromgeving nog geen filmpjes; 1.2 en 1.3 tonen nu ook de stap "Filmpjes".

**Getest**: Chromium op 375, 820 en 1280 px, licht en donker: alle 6 stappen door, film-kaart 1.2 zichtbaar, geen horizontaal scrollen, geen consolefouten. Checks op 0.
**Niet getest**: op een echte iPad; afspelen van de Drive-film (Drive is in de testomgeving geblokkeerd).
**Controleren**: kloppen de stappen met hoe jij het uitlegt? Zet "Procentuele vergelijkingen tussen twee producten.mp4" op Drive (iedereen met de link) en geef de link door, dan komt hij bij 1.2.
## 2026-11-27 · Open dag: Missie Vellesan live, met icoon voor het beginscherm

- Missie Vellesan staat live op het bestaande adres (`rondleiding/`), zodat collega's hem kunnen testen.
- Zet je de rondleiding op het beginscherm van een iPad, dan krijgt hij nu het icoon van de kluis (AI-illustratie) en de naam "Missie Vellesan" in plaats van een schermafdruk.
- Testblad voor collega's met QR-code, stappen voor het beginscherm, wat te testen en de codes van de stops: staat buiten de repo bij de projectbestanden.

**Getest**: Chromium, hele route op 375 en 820 px, checks op 0.
**Niet getest**: het icoon op een echte iPad.
**Controleren**: zet de site op het beginscherm van één iPad en kijk of het icoon klopt.

## 2026-11-27 · Open dag: filmpjes opnieuw in HD

- Alle 22 filmpjes van de stops en de bonus zijn opnieuw gemaakt uit de originele films van Joost (map OPEN DAG). Eerst 480 x 854 pixels, nu Full HD (1080 x 1920), stabiel gemaakt tegen schudden, iets scherper en met wat meer kleur.
- Zelfde stukken film als eerst: de knippunten zijn teruggevonden door de oude clips beeld voor beeld te vergelijken met de originelen.
- 4,5 tot 14,7 MB per filmpje, samen ongeveer 210 MB. Bestanden ruim onder de 100 MB, de repo blijft onder 1 GB maar komt wel dichterbij.
- Nieuwe stilstaande beelden (`media/<id>.jpg`, 720 pixels breed); bij s17, s18 en s19 is het scherpste beeld uit de eerste seconden gekozen.
- Filmpjes laden pas als je de stop opent (`preload="metadata"`), dus de kaart blijft snel.

**Getest**: alle clips 1080 x 1920 met geluid; stop 1 laadt en speelt in Chromium op 820 px; hele route op 375 en 820 px; geen consolefouten; checks op 0.
**Niet getest**: afspelen op een iPad via de schoolwifi.
**Controleren**: speel een paar filmpjes af op een iPad op school. Laden ze snel genoeg?

## 2026-11-27 · Open dag: de plattegrond als echt 3D-model

- De kaart in Missie Vellesan is nu een 3D-model van de school dat je met je vinger draait. De drie etages zweven boven elkaar, met glazen buitenmuren. De bolletjes van de stops draaien altijd naar je toe.
- Eén vinger: draaien en kantelen (met een zachte uitloop). Twee vingers: knijpen om te zoomen, schuiven en draaien. Knoppen voor min, plus, linksom, rechtsom en terug naar het begin. Op een computer: slepen, muiswiel en pijltjestoetsen.
- Met de knoppen "Begane grond", "1e etage" en "2e etage" komt die etage naar voren; de andere worden doorzichtig. "Alles" laat weer de hele school zien.
- Hoe: alleen CSS 3D en gewone JavaScript (`js/map3d.js`, `css/map3d.css`), geen bibliotheken. De bovenaanzichten (`img/plan-0/1/2.webp`) en de muren zijn berekend uit de bestaande kaartplaatjes met `tools/maak-3d-kaart.py`. Lukt 3D niet, dan verschijnt de oude kaart.

**Getest**: Chromium op 375 en 820 px: slepen draait het model, een etage kiezen werkt, tikken op een bolletje opent de juiste stop, na slepen opent er niet per ongeluk een stop, geen consolefouten, geen horizontaal scrollen; hele route en speelhal opnieuw; checks op 0.
**Niet getest**: op een echte iPad in Safari (knijpen en draaien met twee vingers heb ik alleen kunnen nabootsen).
**Controleren**: draai en knijp op een iPad. Voelt het soepel? Staan de bolletjes op de goede plek in de school?

## 2026-11-26 · Open dag: ronde 11, nieuwe QR-posters

- De QR-posters (`rondleiding/qr/posters.pdf`, 23 pagina's: overzicht, 19 stops, 3 geheime) hebben nu dezelfde stijl als de app: donkere band met "Missie Vellesan", het plaatje van het kluisvoorwerp (met "AI-illustratie"), "Stop 08 van 19", de naam in Fraunces, de etage, een grote QR-code met oranje zoekerhoeken en de typcode in losse letterblokjes. Wit papier, dus zuinig met inkt.
- Opgelost: bij de oude posters viel het codewoord onderaan half van de pagina.
- Het overzicht vooraan (welke poster waar hangt) is gebleven.

**Getest**: PDF gemaakt met `tools/maak-qr.js`; de QR-codes van stop 1 en geheim 3 uit de PDF gelezen met dezelfde QR-lezer als de app (geven het juiste adres); lange namen passen.
**Niet getest**: geprint op de schoolprinter, en scannen van papier met een iPad.
**Controleren**: print één poster op A4 zonder verkleining en scan hem met een iPad.

## 2026-11-26 · Open dag: ronde 10, het winkeltje en mooiere startschermen

Vergeleken met het analysedocument en elk scherm opnieuw bekeken als Joost ("ziet het er professioneel uit?").
- **Nieuw spel "Het winkeltje"** in de speelhal (idee uit het analysedocument voor B01/B02 economie). Je runt 30 seconden een kraampje met koeken en kiest de prijs. Klanten lopen langs; is de prijs te hoog, dan zeggen ze "Te duur!". Aan het eind: wat je verdiende en dat te duur of te goedkoop minder oplevert. Wat klanten willen betalen is eerlijk verdeeld, niet puur geluk. Engine `winkel` in `js/games-c.js`.
- **Startschermen** (agent kiezen en missie-uitleg) voelden als een los formulier in een leeg vlak. Nu staat de startfilm wazig op de achtergrond, is de kaart op een iPad breder en zijn de dieren groter.
- **Speelhal**: de kaarten staan nu netjes verdeeld (3 + 2 op een iPad, 2 per rij op een telefoon) in plaats van één losse kaart onderaan.
- Niet overgenomen uit het document, omdat het feiten of beelden vraagt die ik niet heb: tijdlijn voor geschiedenis, kaart van Nederland voor aardrijkskunde, "raad het boek", 360-foto's en een scorebord op het digibord.

**Getest**: Chromium op 375, 820 en 1180 px, hele route, alle speelhal-spelletjes, winkeltje helemaal uitgespeeld, scanner en pijlen, geen consolefouten, geen horizontaal scrollen, checks op 0.
**Niet getest**: op een echte iPad.
**Controleren**: of je het winkeltje als economiedocent goed vindt, en of een koek het goede product is.

## 2026-11-26 · Open dag: ronde 9, spelletjes nagelopen als kind

Alle 19 stop-spelletjes geopend en bekeken op 375 en 820 px (de speelhal was al getest). Wat ik aanpaste:
- **Schuifpuzzel** (handvaardigheid): was te moeilijk voor groep 7 (40 schudzetten). Nu 16, en de sterren passen daarbij (3 sterren tot 30 zetten).
- **Raad het getal** (wiskunde): duurde te lang. Nu 1 tot 50 met 7 pogingen in plaats van 1 tot 100 met 10. Hints en sterren schalen mee.
- **Koppel ze** (wie helpt je, rooster, talen): op een telefoon waren de twee kolommen ongelijk breed en de knoppen ongelijk hoog. Nu even breed en per rij even hoog; alleen losse woorden worden afgebroken.
- **Vang de blaadjes** (binnentuin): spannender. Af en toe valt er een gouden blad dat 3 punten waard is, en bij elke vangst springt "+1" of "+3" omhoog.

**Getest**: Chromium op 375 en 820 px, alle spelletjes geopend, vang en getal helemaal uitgespeeld, hele route, checks op 0, geen consolefouten.
**Niet getest**: op een echte iPad.
**Controleren**: of de spelletjes nu kort genoeg zijn. Langst blijven de schuifpuzzel en het tekenen.

## 2026-11-26 · Open dag: ronde 8, voller geluid

- Alle geluidjes gaan nu door een zachte compressor en een kleine galm (zelf berekend, geen geluidsbestanden). Scherpe piepjes (blok- en zaagtand) krijgen een filter, zodat ze minder schel klinken.
- Nieuw: een zachte "swoosh" omhoog als je inzoomt naar een stop en omlaag als je terug gaat. Speelt niet als er net al een ander geluidje klonk.

**Getest**: Chromium op 375 en 820 px met geluid aan, hele route en speelhal, geen consolefouten.
**Niet getest**: hoe het klinkt op een iPad-speaker; de galm kan in een drukke gang wegvallen.

## 2026-11-26 · Open dag: ronde 7, nieuwe startfilm en overgangen

- Startfilm (`rondleiding/media/intro.mp4`) opnieuw gemonteerd: 8 korte shots uit de eigen filmpjes (hal, aula, lab, binnentuin, biologie, tekenzolder, handvaardigheid, bibliotheek), met dezelfde warme kleurcorrectie, een vignet en steeds een andere overvloeier. 15,7 s, 1,2 MB, zonder geluid. Nieuwe posterfoto `intro.jpg`.
- Overgangen tussen schermen: naar een dieper scherm (kaart naar stop) zoomt het beeld in, terug zoomt uit, het oude scherm vervaagt mee. Daarna komen de blokken één voor één binnen. Alleen `transform` en `opacity`; bij "minder beweging" alleen een korte fade.

**Getest**: Chromium op 375, 820 en 1180 px, hele route, speelhal, scanner en pijlen, geen consolefouten, geen horizontaal scrollen, checks op 0.
**Niet getest**: op een echte iPad (vloeiendheid van de overgangen in Safari).
**Controleren**: of de shots in de startfilm de goede indruk geven.

## 2026-11-26 · Open dag: ronde 6, eigen plaatjes voor de kluisspullen

- De 19 spullen in het kluisje (schoolpas, rooster, sleutel, ...) waren emoji. Nu zijn het eigen glanzende 3D-plaatjes in één stijl, gemaakt met Adobe Firefly (`img/items/<id>.webp`, 256 px, samen 94 kB). Ze staan in het kluisje, bij de beloning en op de leerlingenpas, met de vermelding "AI-illustratie".
- Terug naar emoji kan door `itemBeelden: null` te zetten in `data/stops.js`.

**Getest**: Chromium op 375 en 820 px, hele route, geen consolefouten, checks op 0.

## 2026-11-26 · Open dag: ronde 5, beloning toont de prijs

- Na elk spelletje staat onder de sterren hoeveel spelletjes je nog nodig hebt voor de prijs ("7 van 8 spelletjes. Nog 1 tot je prijs!"), of dat de kluis open mag.
- Vakken-memory: lange vaknamen (Aardrijkskunde) braken lelijk af op een telefoon. De letters schalen nu mee.

**Getest**: Chromium op 375 en 820 px, geen consolefouten.

## 2026-11-26 · Open dag: ronde 4, kaart en startscherm

Rondleiding opnieuw doorgelopen als kind (375, 820 en 1180 px).

- **Kaart**: de zwevende Radar-knop lag over de knop "Ga" van de volgende missie. Op de kaart staat de Radar nu naast "Ga" in de kaart van de volgende missie; de zwevende knop verschijnt pas als alle missies klaar zijn. Onder aan de kaart, speelhal en geheime filmpjes is extra ruimte zodat niets onder de knop verdwijnt.
- **Startscherm**: "19 spelletjes" werd 23 (de speelhal telt mee) en de tekst noemt nu de prijs: "Speel 8 korte spelletjes en win een prijs!".

**Getest**: Chromium op 375, 820 en 1180 px, alle eerdere tests, geen consolefouten. **Niet getest**: echte iPad.

## 2026-11-26 · Open dag: stem en AI-beelden ingebouwd

- **Stem** (ElevenLabs, Roos): `voiceover/welkom.mp3` bij de uitleg (na de eerste tik op Volgende), `prijs.mp3` bij "Prijs vrijgespeeld" en `kluis.mp3` als de kluis opengaat. Tekst in de bijbehorende `.txt`. Let op: in de welkomtekst zegt de stem "acht". Verander je `prijs.aantal`, neem dan ook dit fragment opnieuw op.
- **Beelden** (Adobe Firefly, met label "AI-illustratie"): een agententafel met een kaart van de school (uitleg), een speelhal-kast met schoolspullen (speelhal) en een gouden kluis met beker (kluis op slot). Verkleind naar webp, 512 px, samen 118 kB.

**Getest**: in Chromium op 375 en 820 px, geen consolefouten, checks op 0. **Niet getest**: of Safari op de iPad de stem afspeelt bij de prijs (die start niet direct na een tik).

## 2026-11-26 · Open dag: plek voor stem en AI-beelden, Speelhal vanaf elke stop

- **Stem en beelden klaargezet**: `stemmen` (welkom, prijs, kluis) en `beelden` (briefing, speelhal, kluis) in `data/stops.js`. De fragmenten zijn gemaakt met ElevenLabs (stem Roos) en de beelden met Adobe Firefly. Ze staan nog op `null`: de bestanden moeten nog van de computer van de docent komen. Beelden krijgen het label "AI-illustratie".
- **Stopscherm**: de knop "Terug naar de kaart" stond er dubbel (de knop Kaart staat al bovenaan). Op die plek staat nu "Speelhal".

**Getest**: in Chromium op 375, 820 en 1180 px (liggend), zonder consolefouten. **Niet getest**: de stem op een iPad (Safari kan geluid blokkeren dat niet direct na een tik start).

## 2026-11-26 · Open dag: pijlen in beeld in de Radar (heads-up display)

Wens van de docent: rondkijken met de camera en pijlen in beeld zien naar de plekken om je heen, zoals een heads-up display in de auto.

- **Hoe**: de Radar (camera die QR-posters zoekt) toont nu ook zwevende pijlen met namen: Aula, Rector en docentenkamer, Talen, enzovoort. De volgende missie is oranje. Plekken die achter of naast je liggen, staan als pijl aan de rand. Tik op een pijl om die plek te openen.
- **Waar ben je?**: de laatst gescande poster (nieuw veld `laatst` in de bestaande opslag). Zonder poster vraagt de Radar om er eerst een te scannen. Echte plaatsbepaling binnen kan niet in Safari (geen GPS binnen, geen bluetooth), en echte AR (WebXR) werkt niet op de iPad. Dit is het beste wat in de browser kan.
- **Welke kant kijk je op?**: het kompas van de iPad. Zonder kompas (computer) kun je slepen met de vinger.
- **Andere etages**: "Trap op" of "Trap af" met de plekken die daar nog wachten.
- **Richtingen**: berekend uit de plekken op de plattegrond. De plattegrond is schuin getekend; `hud.assen` in `data/stops.js` zet hem recht. Elke stop heeft nu een korte naam (`kort`) voor de pijlen.
- **Instellen**: het kompas weet niet hoe de plattegrond ligt. Open de rondleiding één keer met `?ijk=1`, scan een poster, richt de iPad op een plek uit de lijst en tik op Instellen. Het getal dat verschijnt, komt in `hud.draai`. Tot dan wijzen de pijlen wel goed ten opzichte van elkaar, maar niet goed ten opzichte van het gebouw.

**Getest**: in Chromium op 375, 820 en 1180 px met een nepcamera en nep-kompas: pijlen verschuiven als je draait, randpijlen, trap op/af, het instelblok, geen consolefouten, geen horizontaal scrollen. De eerdere tests opnieuw gedraaid.

**Niet getest**: echte iPad. Vooral: werkt het kompas als je de iPad rechtop of liggend houdt, en hoeveel wijkt het binnen af door staal in het gebouw?

**Controleren door de docent**: doe het instellen bij één poster en stuur het getal. Loop daarna met de Radar door de hal en kijk of de pijlen ongeveer kloppen.

## 2026-11-26 · Open dag: speelhal en een prijs na 8 spelletjes

Wens van de docent: meer korte, snelle spelletjes over de school. Ze zijn niet verplicht, maar wie er genoeg speelt, wint een prijs.

- **Prijs**: na 8 gespeelde spelletjes (stops en speelhal samen, er zijn er 23) mag het kind de grote kluis kraken en wint het een prijs. Daarvoor zit de kluis op slot, met de melding hoeveel spelletjes nog nodig zijn. Het getal staat in `data/stops.js` bij `prijs.aantal`, de tekst op de pas bij `prijs.tekst`. Keuze: 8, omdat dat met een paar stops plus de speelhal in ongeveer een kwartier lukt.
- **Voortgang**: in de balk bovenin staat 🎁 met "5/8" (tik erop voor de speelhal). Op de kaart staat een prijsbalk. Bij 8 komt er een melding "Prijs vrijgespeeld!". Op de leerlingenpas staat een stempel "Prijs gewonnen" en de tekst over de prijs.
- **Speelhal** (`#/speelhal`): vier snelle spelletjes die overal werken, ook zonder QR-code: Goed of fout? (45 seconden, 8 zinnen over de school), Vakken-memory (vak en ding dat erbij hoort), Waar is het? (op welke etage) en Welk vak?. Alle feiten komen uit de uitleg bij de stops. Code in `js/games-c.js` en `css/games-c.css`.
- **Overslaan**: onder elk spelletje staat "Overslaan, ik ga verder". Zo kan een kind altijd door.
- De uitleg aan het begin zegt nu: speel 8 spelletjes, waar je maar wilt, dan mag je de kluis kraken.

**Getest**: in Chromium op 375 en 820 px: alle vier speelhal-spelletjes doorgespeeld, de melding bij 8, de kluis op slot en daarna open, de pas met stempel, Overslaan. De eerdere tests (hele route, filmpjes, scanner met nepcamera) opnieuw gedraaid. Geen consolefouten, geen horizontaal scrollen. vragencheck, linkcheck en a11ycheck op 0.

**Niet getest**: echte iPad en Safari.

**Controleren door de docent**: is 8 een goed aantal? Wat is de prijs, en klopt de tekst "Laat je pas zien aan iemand van de school. Dan krijg je je prijs!"? Kloppen de zinnen bij Goed of fout?

## 2026-11-26 · Open dag: rondleiding opnieuw gebouwd als "Missie Vellesan"

De docent vond de eerste rondleiding niet mooi en niet professioneel genoeg en wilde een wow-ervaring met effecten, spelletjes en alle lokalen. De rondleiding is helemaal opnieuw gebouwd. Adres, QR-codewoorden en `?qr=`/`?stop=` blijven werken.

- **Verhaal**: het kind kiest een dier en krijgt een verzonnen agentnaam (geen echte naam). Bij elke stop verdient het een voorwerp voor het kluisje. Bij vier stops vindt het een geheim cijfer. In de bibliotheek kraakt het de grote kluis (1926, het bouwjaar) en krijgt het een leerlingenpas.
- **Startscherm**: filmmontage uit de clips (`media/intro.mp4`, 17 s, zonder geluid), letters die invliegen.
- **Plattegrond**: de drie etages zweven als 3D-lagen (`img/vloer-N.webp`, witte achtergrond weggehaald). Tik op een etage om in te zoomen. Kantelen van de iPad beweegt de kaart een beetje mee.
- **Stopscherm**: groot filmscherm met titel, de film vult ook brede schermen (wazige achtergrond). Knop "Kijk rond": de film schermvullend, beweegt mee als je de iPad draait (of sleep met de vinger). Voice-overs uit `voiceover/<id>.mp3` worden automatisch gebruikt zodra ze er staan.
- **Spelletjes**: één per stop: quiz (receptie), roosterscherm lezen (hal), kluisje kraken, piano (aula), automaat met spelgeld, schuifpuzzel (handvaardigheid), wie helpt je (Hal 2), rooster-puzzel (gang B01-B07), skelet bouwen (biologie), bruisbal maken door te schudden (lab), raad het getal (wiskunde), blaadjes vangen (binnentuin), hallo in vier talen met uitspraak, stroomkring (B19), typ-race (computerlokaal), wat neem je mee naar welke les (nieuwbouw), lift-geheugen, tekenen (tekenzolder), woordpuzzel (bibliotheek). Sterren per spel, geluid (zelf gemaakt met WebAudio, geen bestanden), confetti.
- **Nieuwe stops**: B19, B20 en B21 (code VONK), de binnentuin (BLAD) en rector en docentenkamer (STER). Clips geknipt uit de originele films (IMG_9193 5:48-6:14 en 3:04-3:28, IMG_9194 3:01-3:10), 540 x 960. Lokaalverdeling volgens de docent (26 nov) en de plattegrond van jan 2025.
- **Vertelstem**: nieuwe stem (ElevenLabs, "Roos") in `voiceover/<id>.mp3`, met de tekst in `voiceover/<id>.txt`. De film speelt zonder geluid met de stem erover, met ondertitels die meelopen (verdeeld naar zinslengte, dus niet op de tiende seconde precies).
- **Kort en luchtig** (wens van de docent, 26 nov): het gaat om wat je op elke plek doet, niet om het gebouw. Elke stop heeft nu precies één kort spelletje (ongeveer een minuut). Een kind hoeft niet alles te doen: de grote kluis kan altijd, en wie cijfers mist krijgt meteen een tip. Hal 2 en de rector zijn samen één stop ("Hal 2: wie helpt jou?", code BEER); de oude Hal 2-clip en de tegelpuzzel worden niet meer gebruikt (de puzzel staat nog in `games-a.js`). Typ-race 4 woorden, piano en lift 2 rondes.
- **Radar** (vraag van de docent: automatisch herkennen waar je bent): GPS werkt binnen niet en ziet geen etages, bluetooth en NFC werken niet in Safari. Daarom de QR-poster, maar dan zonder gedoe: de knop "Radar" zet de camera aan terwijl het kind loopt en herkent een poster vanzelf. De plek komt dan als een portaal uit de poster tot leven en het spelletje van die plek start meteen. Dat gebeurt ook als de poster met de gewone Camera-app is gescand of de code is getypt. Getest met een nep-camerabeeld van een QR-code in Chromium.
- **Posters**: `qr/posters.pdf` opnieuw gemaakt (19 stops + 3 geheime). De stopnummers zijn veranderd; print de nieuwe set.
- **Techniek**: `js/quest.js` (kern), `js/games-a.js` en `js/games-b.js` (games, contract in `GAMES.md`), `css/`. Oude `app.js` en `style.css` zijn weg. Nieuwe opslag `vellesan-missie-v2`; de oude sleutel wordt niet gebruikt. Standaard donker thema, ook als de iPad op licht staat (keuze: het filmische ontwerp werkt alleen donker).

**Getest**: in Chromium op 375 en 820 px: intro, agent kiezen, uitleg, kaart (3D en per etage), elke missie van alle 20 stops geopend, alle games doorgespeeld in een testopstelling, de finale met de kluis en de leerlingenpas. Geen consolefouten, geen horizontaal scrollen. vragencheck, linkcheck en a11ycheck op 0.

**Niet getest**: echte iPad en Safari: schudden (lab), draaien (kijk rond), camera-scanner, geluid, spraak bij de talen, en of stem en film tegelijk starten op de iPad.

**Controleren door de docent**: speel de rondleiding één keer op een iPad. Kloppen de plekken van de bolletjes op de kaart, vooral B19-B21, binnentuin en rector? Kloppen de vakken per lokaal (B10, B11 en B22-B25 zijn niet zeker)? Print daarna pas de nieuwe posters.
## 2026-11-27 (2) · Economie 2 mavo H2: toetsen heel hoofdstuk 2 aangepast na feedback van de docent

- **Formule** alleen nog bij de procentformules ((percentage : 100) × totaal, (deel : geheel) × 100, (nieuw − oud) : oud × 100), niet meer bij week naar maand of de schadevergoeding. Bij 3 sterren geen formule meer.
- **Berekening**: na de formule schrijft de leerling de berekening op in een eigen vak. Dat vak wordt nagekeken (AI, of zelf met het vinkje als de AI niet bereikbaar is) en telt 1 punt. Bij plus- en minsommen geen berekening. Het oude vak "hier wordt niets mee nagekeken" staat niet meer bij deze toetsen (`kalc: false` per opgave).
- **Duidelijke invulvakken**: "Schrijf hier de formule die je gaat gebruiken" en "Schrijf hier je berekening" (nieuw veld `ph` in `bouw-toets.py`).
- **Indeelvragen** langer: 1 ster soorten inkomen 6, uitgaven 5, geldfuncties 5, spaarmotieven 6 situaties; 2 sterren inkomen 5, uitgaven 5, een nieuwe vraag geldfuncties (5) en spaarmotieven 3.
- **Lenen met een tabel** (maandtermijnen bij €1.000, €2.500 en €5.000 voor 12, 24 en 36 maanden) bij 1 en 2 sterren. De bedragen in de tabel zijn zelf uitgerekend (8% per jaar), het is een voorbeeldtabel.
- **Eigen risico**: 1 ster heeft een nieuwe vraag (wat is eigen risico, drie schades met €100 eigen risico, waaronder een schade kleiner dan het eigen risico).
- **3 sterren vraag 5**: "als de korting eraf is gehaald".

Punten: 1 ster 62, 2 sterren 61, 3 sterren 44 (40 minuten).
**Getest**: vragencheck en linkcheck op 0, a11ycheck alleen de bestaande fout. Browsertest 375 en 820 px, licht en donker, alle toetsen inleveren en bestand maken, geen consolefouten.
**Niet getest**: hoe goed de AI de berekeningen nakijkt; of 40 minuten genoeg is voor de 1-ster-toets met meer vragen.

## 2026-11-27 · Economie 2 mavo H2: drie oefentoetsen over heel hoofdstuk 2, overzicht en bestand voor de docent

De docent vroeg om nieuwe oefentoetsen over heel hoofdstuk 2 (1, 2 en 3 sterren, 40 minuten), duidelijke titels bij de oude toetsen, een overzicht aan het eind en een bestand dat leerlingen kunnen AirDroppen.

**Oude toetsen**: heten nu "1-ster oefentoets §2.1 en §2.2" (enz.) en staan onder de kop "Oefentoetsen §2.1 en §2.2". Ook de Word-links noemen §2.1 en §2.2.

**Nieuwe toetsen** (`t4`, `t5`, `t6` in `economie/j2h2/bron/toetsen.json`, kop "Oefentoetsen heel hoofdstuk 2"): 40 minuten, 47, 47 en 45 punten. Onderwerpen §2.1 t/m §2.4: inkomen en uitgaven, begroting en week naar maand, procenten, geldfuncties/sparen/rente, lenen, verzekeren. Moeilijker = meer denkstappen (twee stappen combineren, vergelijken, uitleggen), niet moeilijkere taal. Feiten komen uit de leerdoelen en vragenbank van de route (route.json), situaties zijn nieuw. Formules typt de leerling zelf (geen meerkeuze), stellingen heten "Goed of fout?".

**Overzicht aan het eind** (alle zes toetsen): per onderwerp een balk met punten en "Gaat goed / Bijna / Nog oefenen", "Dit kun je al" en "Dit moet je nog doen" met een tip en de vragen die fout gingen.

**Bestand voor de docent**: leerling vult naam en klas in en tikt op "Maak je bestand en deel het". Op de iPad opent het deelmenu (AirDrop). Elders wordt het een download. Het bestand is een HTML-pagina met naam, klas, datum, cijfer, punten per onderwerp, wat al goed gaat, wat nog moet en punten per vraag. Naam en klas blijven alleen op het apparaat (nieuwe sleutel `eco-leerling-v1`) en gaan niet naar de AI.

**Hoe**: `bouw-toets.py` kent nu `onderwerpen` (in toetsen.json) en `ond` per opgave of deelvraag; toetsen t1 t/m t9 zijn mogelijk. `bouw-oefen.py` zet de toetskaarten per `groep` onder een kop.

**Getest**: vragencheck en linkcheck op 0, a11ycheck alleen de bestaande fout in `rondleiding/qr/posters.html`. Browsertest (Chromium) op 375 en 820 px, licht en donker: alle zes toetsen inleveren, overzicht, bestand downloaden, geen horizontaal scrollen, geen consolefouten van de pagina zelf.
**Niet getest**: het deelmenu met AirDrop op een echte iPad (de download-route wel). Of de leerlingen echt 40 minuten nodig hebben.
**Controleren door de docent**: de vragen en antwoorden van de nieuwe toetsen, en of de grenzen kloppen (Gaat goed vanaf 80%, Bijna vanaf 55%).

## 2026-11-26 · Economie 3 mavo: dia's 6.2 hersteld en dia 4 korter, 8.3 met eigen schema's

De docent vroeg om zelf te bepalen wat het beste is voor dia 4 van 6.2 (43 klikken) en voor de kale dia's van 8.3.

**Fout van 19 november hersteld (6.2)**: bij het weglaten van dia's waren de verkeerde nummers gebruikt. Daardoor stonden er twee lege dia's in 6.2 en ontbraken "Consumentenprijs berekenen" en "Oefenen". Dat is nu goed: 11 dia's, geen lege, niets ontbreekt. `tools/dias/lo.py` telt bij `weg=` alleen de zichtbare dia's; verborgen dia's tellen niet mee.

**6.2, dia 4 (fietsenvoorbeeld)**: opnieuw opgebouwd, met dezelfde inhoud en dezelfde getallen als in de PowerPoint. Nu 7 klikken in plaats van 43: bij elke klik komt er één regel bij (begrip, uitleg, som). De export zonder PowerPoint liet de tekstvakken door elkaar lopen; dat is hiermee ook weg.

**8.3**: eigen tekeningen in plaats van de weggehaalde plaatjes, in de stijl van de PowerPoint.
- Dia 2: schema van de interne markt (binnen de EU geen invoertarief, van buiten wel).
- Dia 4: staafjes met het hoge btw-tarief van Nederland (21%), Duitsland (19%) en Luxemburg (17%). De tarieven komen uit de PowerPoint "8.2 Nederland en de EU" van de docent.
- Dia 6 "Taken van de ECB" is terug: een eigen schema met de drie taken, in drie klikken, in eigen woorden.
- Dia 3 en 5: de eigen illustraties van de site (pijlen, euromunt).

**Keuze**: de PowerPoint-bestanden van de docent in OneDrive en Drive zijn niet veranderd. De nieuwe dia's staan alleen op de site.

**Controleren door de docent**: dia 4 van 6.2 en de schema's van 8.3. Dia 3 (28 klikken) en dia 10 (31 klikken) van 6.2 hebben nog de animaties uit de PowerPoint; die lopen goed, maar zeg het als die ook korter moeten.

**Getest**: vragencheck en linkcheck op 0; a11ycheck alleen de bestaande fout in `rondleiding/qr/posters.html`. Browsertest op 375 en 820 px, licht en donker, zonder consolefouten. Alle dia's en de nieuwe klikstappen bekeken.
**Niet getest**: een echte iPad in Safari.

## 2026-11-19 · Economie 4 mavo H6: bijtelling en box 3 eruit, plaatjes in de dia's vernieuwd

De docent besloot: de bijtelling mag weg (staat niet meer in de basisstof van het boek), box 3 wordt niet meer behandeld (komt al jaren niet meer in het eindexamen), en de oude plaatjes in de PowerPoints mogen worden bijgewerkt, zolang de verhaallijn gelijk blijft.

- **Bijtelling**: weg uit de begrippen, de quiz en het sorteerspel, en uit de PowerPoint van 6.1 (doelen, begrippen, herhalingsvraag en het vak in het schema; "Stap 5" heet nu "Stap 4").
- **Box 3**: de rekensoort "Box 3: vermogen", vijf begrippen, zes quizvragen, het sorteerspel "Box 1 of box 3", de film "Belasting over je spaargeld", de box 3-opgave in de oefentoets en het box 3-deel in de oefen-SE zijn weg. Er staat nog één begrip "Box 3" met de zin dat je het niet hoeft te berekenen. De formule "belasting box 1 + belasting box 3 − heffingskortingen" is gebleven zoals in het boek; het bedrag van box 3 is dan gegeven of nul. De twee dia's over box 3 in 6.2 zijn in de PowerPoint verborgen (niet verwijderd) en staan niet meer op de site.
- **Oude link**: `#lab/reken/box3` opent nu gewoon de rekentrainer (aanpassing in `bouw-oefen.py`; alleen `j4h6` is opnieuw gebouwd, andere hoofdstukken krijgen dit bij hun volgende bouw).
- **Plaatjes opnieuw getekend** (eigen tekening, geen scan uit het boek): het rekenvoorbeeld in 6.1 dia 7 (zonder bijtelling, giften in plaats van studiekosten: 42.620 + 1.960 + 1.400 = 45.980; 45.980 − 7.635 = 38.345), de grafiek arbeidskorting 2025 in 6.4 dia 4 (overgetekend naar het boek, de punten zijn van de grafiek afgelezen) en het voorbeeld nivellering in 6.4 dia 7 (Pavel en Noor uit het nieuwe boek).
- De illustratie bij 6.2 toont nu een formulier met een kortingslabel (heffingskorting) in plaats van een spaarvarken.

**Getest**: tweede losse rekencontrole opnieuw gedraaid (2.000 rekenvragen, alle toetsantwoorden en uitwerkingsregels): 0 fouten. vragencheck en linkcheck op 0, a11ycheck alleen de bekende melding in `rondleiding/qr/posters.html`. Browsertest 375 en 820 px, licht en donker, geen consolefouten. De PowerPoints zijn alleen in LibreOffice gecontroleerd, niet in PowerPoint zelf.

**Niet aangepast**: de tabel eigenwoningforfait 2023 in 6.1 dia 8 (0,35% klopt nog; de tabel van 2025 staat niet in het boek) en het voorbeeld van Tim over 2018 in 6.2.

**Controleren door de docent**: open de vier PowerPoints één keer in PowerPoint en klik de animaties van 6.1 door, omdat daar vakken zijn weggehaald. In 6.4 dia 7 ligt jouw tekstvak "meer" nog over het woord "minder"; dat heb ik zo gelaten.

## 2026-11-19 · Economie 4 mavo H6: cijfers van 2025 uit het nieuwste boek

De docent vroeg om hoofdstuk 6 na te kijken met het nieuwste boek (Pincode 7.1 vmbo-gt 4, digitaal gelezen, blz. 180 t/m 203 en het antwoordenboek). De site en de PowerPoints rekenden nog met oude cijfers.

**Wat het boek nu zegt (en wat de site nu gebruikt)**
- Box 1: drie schijven. Schijf 1 t/m €38.400: 35,8%. Schijf 2 t/m €76.800: 37,5%. Schijf 3: 49,5%. (Was: twee schijven, 37,1% en 49,5%, grens €68.508.)
- Belastbaar inkomen = inkomsten + eigenwoningforfait − aftrekposten. De bijtelling staat niet meer in de formule (alleen nog in een plusopdracht). Studiekosten zijn geen aftrekpost meer; het boek noemt hypotheekrente, giften en reiskosten met het openbaar vervoer. Eigenwoningforfait: 0,35% van de WOZ-waarde.
- Box 3: heffingsvrij vermogen €57.000 (was €50.000). Fictief rendement: spaargeld 1,4%, beleggingen 6,0%, schulden 2,6% (was één percentage van 1,9%). Belasting 36% (was 31%). Het boek rekent zo: fictief rendement per soort, dan het deel dat meetelt (een gegeven percentage), dan 36%.
- Ongewijzigd: de loonstrook in 6.1, het voorbeeld met de heffingskorting, 6.3 en 6.4.

**Aangepast op de site**
- `j4h6/bron/lesapp.py`: begrippen, quizvragen, sorteerspel en "Check jezelf". Het begrip bijtelling staat er nog, met de zin dat het extra stof is.
- `j4h6/bron/reken.js`: rekentrainer voor belastbaar inkomen (nu met WOZ-waarde en 0,35%), box 1 (drie schijven) en box 3 (nieuwe methode). Bij box 3 klopt het gegeven percentage precies met het belastbaar vermogen.
- `j4h6/bron/toetsen.py` en `se56/bron/toetsen.py`: alle sommen opnieuw gemaakt met de nieuwe cijfers (Yara, De Wit, mevrouw Bakker, Sven).
- Illustratie "schijven" heeft nu drie staven (`tools/beelden/scenes.js`).

**PowerPoints 6.1 t/m 6.4** (dia's opnieuw omgezet met klikstappen; de pptx-bestanden staan in de projectbestanden, niet in de repo)
- 6.1: schijven 35,8% / 37,5% / 49,5%; "Studiekosten" is "Reiskosten (OV)" geworden.
- 6.2: heffingskortingen met de bedragen van 2025 uit de eigen PowerPoint van de docent van 2025; box 3 met €57.000, 1,4% en 36% (voorbeeld: €76.000 spaargeld, belasting €95,76); het schema met de totalen bijgewerkt (€18.747,02 en €15.400,02). Twee plaatjes met oude bedragen vervangen door eigen tabellen.
- 6.2, rekenfout gevonden: in het voorbeeld stond €15.322 − €1.996 − €2.097 = €13.225. Dat moet €11.229 zijn. Verbeterd.
- 6.3: vraag 9 gebruikt nu de tabellen "t/m 2024" en "vanaf 2025" (zelf getekend) en Jason heeft €33.800, zoals in het nieuwe boek. Op de dia van Siti stond "Voor Jason"; dat is "Voor Siti" geworden.
- 6.4: het schema op dia 4 is vervangen door het bijgewerkte schema.

**Getest**
- Eerste controle: de rekengeneratoren 400 keer per soort gedraaid, geen fouten.
- Tweede, losse controle (ander script, rekent vanuit de tekst van de vraag opnieuw met exacte decimalen): 2.400 rekenvragen, alle antwoorden van de vier toetsopgaven en elke regel in de uitwerkingen. 0 fouten.
- vragencheck en linkcheck op 0. Browsertest op 375 en 820 px, licht en donker, zonder consolefouten en zonder horizontaal scrollen.
- a11ycheck meldt 1 fout in `rondleiding/qr/posters.html` (geen viewport). Dat bestand hoort bij ander werk en is hier niet aangeraakt.

**Niet aangepast, wel oud (staat in plaatjes in de PowerPoints)**
- 6.1 dia 7: het rekenvoorbeeld uit het oude boek, met bijtelling en studiekosten. De som zelf klopt.
- 6.1 dia 8: de tabel eigenwoningforfait van 2023. Het percentage 0,35% klopt nog.
- 6.2 dia 5: het voorbeeld van Tim over 2018. 6.4 dia 4: de grafiek arbeidskorting 2021. 6.4 dia 7: het voorbeeld Lynn en Ji Won uit het oude boek (klopt, het nieuwe boek gebruikt andere namen).

**Controleren door de docent**
- Box 3: is de methode van het nieuwe boek (rendement per soort, deel dat meetelt, 36%) ook hoe je het in de les en op het SE doet?
- Mag de bijtelling als "extra stof" blijven staan?
- De hoofdstuktitels in Pincode 7.1 zijn anders dan op de site (H4 heet "Werk aan de winkel!", H5 "Hoe werkt de overheid?", H6 "Iedereen betaalt belasting", H8 "Ontwikkelingslanden"). De paragraaftitels van H6 zijn gelijk. De titels op de site zijn nog niet veranderd.

## 2026-11-19 · Economie 4 mavo 5.4: cijfers van de Miljoenennota 2027

De dia's van 5.4 "Geld genoeg?" lieten de Miljoenennota 2026 zien (en op één dia nog 2024). Alle beelden en cijfers komen nu uit de **Miljoenennota 2027** (Prinsjesdag 15 september 2026).

- **Bronnen**: de Miljoenennotaposter 2027 van het ministerie van Financiën (rijksoverheid.nl, lesmateriaal Prinsjesdag) en de Miljoenennota 2027 op rijksfinancien.nl (tabel 2 "Budgettaire kerngegevens", figuur 12 en 13). Op elke veranderde dia staat de bron.
- **Wat is er veranderd** (dianummers van de PowerPoint): 3 en 4 de nieuwe poster met kaders om inkomsten (€ 481,2 miljard) en uitgaven (€ 516,8 miljard); 5 (was Miljoenennota 2024 met "tekort van 34,9 miljard") nu de nieuwe poster met "Tekort: € 35,6 miljard"; 6 t/m 9 indirecte belastingen (€ 136,9) en directe belastingen (€ 180,8) met alle posten; 10 en 11 premies werknemersverzekeringen (€ 48,3) en volksverzekeringen (€ 49,7); 12 alle uitgaven; 13 en 14 sociale zekerheid en zorg, 2026 naast 2027 (was 2024 naast 2026); 15 het EMU-saldo van 1970 tot 2031 (was een figuur tot 2020); 16 nieuwe tekst en de grafiek van de staatsschuld van 1970 tot 2031; 17 overheidsschuld 2027: € 599,6 miljard, 46,9% van het bbp.
- **Tekst dia 16**: "Dit jaar een tekort!" werd "Tekort in 2027: € 35,6 miljard"; "Werklozen" werd "Meer geld voor defensie" (de werkloosheid is volgens de Miljoenennota laag, 3,9% in 2026 en 4,0% in 2027; het kabinet verhoogt de defensie-uitgaven naar 3,5% bbp); "hogere rentekosten" kreeg het bedrag € 12,9 miljard; "43,3% van het BBP" werd "Staatsschuld 2027: 46,9% van het bbp". Zorgkosten, AOW-kosten en Oekraïne bleven staan.
- **Gecontroleerd, twee keer**: elk getal is op de poster op ware grootte gelezen en vergeleken met de tekst van de samenvatting van de Miljoenennota en tabel 2 (inkomsten 481,2, uitgaven 516,8, schuld 599,6 en 46,9% komen in alle drie overeen). Tekort = 516,8 − 481,2 = 35,6, gelijk aan het EMU-saldo van de centrale overheid in tabel 2. De posten zijn opgeteld: de totalen wijken door afronding 0,1 tot 0,2 af (bijvoorbeeld sociale zekerheid: posten 132,2, totaal 132,4). Dat staat ook op de poster.
- **Fout in de oude dia**: op de dia van 2024 stond "tekort van 34,9 miljard", maar 433,6 − 402,9 = 30,7. Die dia is vervangen.
- **Let op bij zorg**: in 2026 zat de zorgtoeslag in "Medische zorg incl. zorgtoeslag" (€ 73,6). In 2027 staat de zorgtoeslag apart (€ 7,5). Dat staat als opmerking op de dia.
- **Niet veranderd**: dia 1, 2, de dia over de gemeente (tabel van Venlo, de som klopt: 369,3 miljoen), de link en de herhalingsvragen. De oefenstof en toetsen van 5.4 gebruiken verzonnen bedragen in eigen situaties; daar stonden geen echte begrotingscijfers in.
- **Hoe**: `tools/miljoenennota/maak54.py` (nieuw) maakt de nieuwe PowerPoint uit de oude en de uitsneden; daarna `tools/dias/lo.py ... weg=6,8,18,20` voor de dia's op de site (16 dia's, klikstappen gelijk gebleven). De werkwijze voor volgend jaar staat in `tools/miljoenennota/README.md`. De nieuwe PowerPoint voor de les staat in de projectmap (economie-4-mavo); het origineel op de OneDrive is niet aangeraakt.
- **Te controleren door de docent**: de nieuwe PowerPoint in PowerPoint zelf openen (gemaakt en bekeken met LibreOffice) en zelf op de OneDrive zetten; dia 6 en 8: op verzoek van de docent staat daar nu minister-president Rob Jetten in plaats van Rutte (portretfoto van rijksoverheid.nl, met onderschrift). Die foto mag gebruikt worden voor onderwijs, maar het auteursrecht blijft bij de Rijksoverheid; daarom staat hij alleen in de PowerPoint en niet op de openbare site (dia 6 en 8 stonden daar al niet).
- **Getest**: vragencheck, linkcheck en a11ycheck; de paragraaf 5.4 in de browser op 375 en 820 px, licht en donker. **Niet getest**: op een echte iPad.

## 2026-11-19 · Economie 2 mavo: dia's met klikstappen bij H3, H4 en H5

De twaalf PowerPoints van H3, H4 en H5 staan nu als klikbare dia's in de leeromgeving, met de klikstappen uit de PowerPoint. Hiermee is het punt "nog niet af" van 18 november opgelost voor deze drie hoofdstukken.

- **Bron**: de PowerPoints van de OneDrive van de docent. Het zijn dezelfde bestanden als op Google Drive (zelfde naam en grootte). De link naar de PowerPoint in Drive blijft eronder staan.
- **Hoe**: omgezet met LibreOffice (`tools/dias/lo.py`), zoals bij 3 en 4 mavo. Het lettertype wijkt daardoor iets af van PowerPoint. Nearpod-dia's die steeds terugkomen met een regel erbij zijn één dia met stappen geworden.
- **Aantallen**: H3 27 dia's, H4 37 dia's, H5 33 dia's.

**Keuzes: weggelaten dia's**
- 4.1: de dia "productiefactoren". De tabel kwam kapot uit de omzetting (koppen op de verkeerde plek). De stof staat wel bij de begrippen.
- 4.2: de dia "Aan de slag met echte prijzen". Dat is een stuk tekst uit een bron (MVO Nederland, bewerkt) en het werd bijna wit weergegeven.
- 4.4, 5.1 (twee dia's) en 5.2: dia's met alleen een filmpje of een link naar een film. Die spelen niet af als plaatje.

**Controleren door de docent**
- Staat bij elke paragraaf de goede PowerPoint, en klopt de volgorde van de klikstappen?
- Wil je de dia "productiefactoren" van 4.1 terug? Dan is een export uit PowerPoint zelf nodig.
- In de dia's staan beelden uit je PowerPoints (krantenbericht, grafieken, kaartje). Zeg het als er iets niet op de openbare site mag.
- H6 heeft nog geen dia's: de PowerPoints uit 2019 hebben oude belastingschijven.

**Getest**: vragencheck en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest van alle twaalf paragrafen op 375 en 820 px, licht en donker: de dia's laden, geen consolefouten, geen horizontaal scrollen. Bij 4.1 doorgeklikt met de knop Volgende: de stappen en dia's wisselen. **Niet getest**: op een echte iPad, en niet elke klikstap is met het oog nagekeken.
## 2026-11-19 · Economie 4 mavo: de drie schoolexamens goed genummerd

De docent meldde dat de SE-indeling van 4 mavo niet klopte. Dit jaar zijn er drie PTA-toetsen: SE 1 over hoofdstuk 1 en 2 (inkomen en consumptie), SE 2 over hoofdstuk 5 en 6 plus hoofdstuk 7 uit het boek van 3 mavo, SE 3 over hoofdstuk 3 en 4.

- **Jaarpagina 4 mavo**, blok "Toetsen en SE's": de tegels heten nu SE 1, SE 2 en SE 3 en staan in die volgorde (`nr` in `SE` in `economie.js`).
- **SE-pagina's**: de kop en de inleiding noemen het nummer ("SE 1: hoofdstuk 1 en 2", "het eerste schoolexamen van dit jaar"). De deep links zijn niet veranderd.
- **Oude pagina "SE6"** (Nearpods en nakijkbladen van H7 en H8): heet nu "Herhaling H7 + H8" met het label "Extra · geen schoolexamen". De inhoud en de link zijn gelijk gebleven.
- **Leeromgeving en oefentoets van H1 + H2** (`se3/app.html`, `se3/toets.html`): in de teksten staat nu "SE 1" in plaats van "SE3". De map heet nog `se3` en de opslagsleutels zijn gelijk, dus leerlingen houden hun voortgang.

**Keuze**: de tegel "eindexamen" is gebleven. De pagina "Herhaling H7 + H8" is niet weggehaald, omdat er nakijkbladen op staan.

**Controleren door de docent**: moet "Herhaling H7 + H8" bij 4 mavo blijven staan, of mag die weg?

**Getest**: vragencheck en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten: jaarpagina, SE 1 en de leeromgeving van SE 1. **Niet getest**: echte iPad.

## 2026-11-19 · Economie 3 mavo: dia's bij 6.2 en 8.3

**Wat**: de twee PowerPoints die te groot waren voor de Drive-koppeling staan er nu in. De docent gaf toegang tot de OneDrive-map op de Mac.

- **6.2 Tel uit je winst!**: de nieuwe PowerPoint (11 dia's met klikstappen) in plaats van de oudere "Winst of verlies". De knop naar de PowerPoint wijst nu naar het nieuwe bestand.
- **8.3 Samenwerken is slimmer**: 6 dia's met klikstappen uit "8.3 + 8.4 samen" (alleen het deel over de EU).

**Keuzes**
- 6.2: de dia's met alleen een film zijn weggelaten (de film van de uitgever en drie online filmpjes). De tweede dia "Deel 2" is weggelaten, die stond er dubbel. Op de titeldia staat de titel uit het boek.
- 6.2, dia 4: de laatste klikstap is de eindstand. In de export zonder PowerPoint liepen de tekstvakken daar door elkaar.
- 8.3: alle plaatjes zijn weggehaald (grafieken en schema's uit het boek, twee kaarten zonder duidelijke rechten). De drie dia's met alleen het schema van de ECB zijn daardoor vervallen. De taken van de ECB staan wel bij de begrippen.
- 8.3 heeft geen knop naar een PowerPoint in Drive: het bestand in Drive is een ander bestand dan waar de dia's uit komen.

**Controleren door de docent**
- 6.2, dia 4 (fietsenvoorbeeld) heeft 43 klikken. Lopen de stappen goed?
- 8.3: zijn de dia's zonder plaatjes zo bruikbaar?

**Getest**: vragencheck en linkcheck op 0; a11ycheck alleen de bestaande fout in `rondleiding/qr/posters.html`. Browsertest op 375 en 820 px, licht en donker, zonder consolefouten. Beide decks doorgeklikt tot de laatste dia, alle beelden laden.
**Niet getest**: een echte iPad in Safari. De dia's zijn gemaakt met LibreOffice, lettertypen kunnen iets afwijken van PowerPoint.

## 2026-11-18 · Economie 3 mavo: H5, H6, H8 en de SE-pagina's H5 + H6 en H7 + H8

Derde en laatste ronde van de opdracht "bouw nu ook de hoofdstukken voor jaar 3 economie voor de mavo". Alle hoofdstukken van 3 mavo staan nu in de nieuwe opzet.

- **Jaar 3 H5 "Is er werk voor jou?"** (`j3h5`, nieuw): hoofdstukpagina, leeromgeving per paragraaf (dia's met klikstappen, de uitlegfilm over rechtsvormen, begrippen, leerdoelen, Check jezelf) en oefenomgeving. 49 begrippen, 48 quizvragen, 6 sorteersets, 8 rekensoorten (van bruto naar netto, netto met procenten, maandloon naar weekloon, uurloon, deeltijd, arbeidsparticipatie, werkloosheid, WW-uitkering) en oefentoets A (56 punten, 60 minuten). De oefentoets van de docent op papier staat erbij, met nakijkblad.
- **Jaar 3 H6 "Productie en markt"** (`j3h6`, nieuw): zelfde opzet, met drie films. 42 begrippen, 47 quizvragen, 6 sorteersets, 10 rekensoorten (toegevoegde waarde, afschrijving, verkoopprijs, consumentenprijs, omzet, brutowinst, nettoresultaat, marktaandeel, kostprijs, arbeidsproductiviteit) en oefentoets A (52 punten, 60 minuten).
- **Jaar 3 H8 "Over de grens"** (`j3h8`, nieuw): zelfde opzet. 37 begrippen, 43 quizvragen, 5 sorteersets, 4 rekensoorten (export- en importquote, handelssaldo, invoerrechten, inkomen per hoofd) en oefentoets A (49 punten, 50 minuten).
- **SE H5 + H6** (`jaar-3/mavo/se-3-h5-h6`): SE-pagina met de twee hoofdstukken en een nieuw oefen-SE (`j3se56`, 53 punten, 75 minuten).
- **SE H7 + H8** (`jaar-3/mavo/se4-h7-h8`): SE-pagina met een nieuw oefen-SE (`j3se78`, 53 punten, 75 minuten). Op de oude pagina stond bij dit SE de stof van 4 mavo H7 en H8. Daarom verwijst de pagina naar die twee hoofdstukken, die al in de nieuwe opzet stonden. H8 van 3 mavo staat erbij als herhaling.
- **Geen beelden van anderen in de dia's**: alle afbeeldingen (boek, CBS, kranten, foto's) zijn uit de PowerPoints gehaald voordat er dia's van zijn gemaakt. De tekst en de eigen schema's van de docent blijven staan.
- **Beelden**: eigen illustraties voor H5, H6 en H8 (`tools/beelden/scenes.js`).

**Keuzes**
- De paragraaftitels en de volgorde volgen editie 7.1 van het boek. H5: 5.1 "Wat levert werken op?", 5.2 "Wat voor ondernemingen?", 5.3 "Doe jij mee op de arbeidsmarkt?", 5.4 "Als je zonder werk zit". H6: 6.1 "Produceren maar!", 6.2 "Tel uit je winst!", 6.3 "Op de markt", 6.4 "Meer of minder productie?". H8: 8.1 "Waarom de grens over?", 8.2 "Wereldwijde handel", 8.3 "Samenwerken is slimmer", 8.4 "Is de welvaart eerlijk verdeeld?". De links naar de pagina's zijn niet veranderd.
- H8 had op de oude site de volgorde van de vorige editie. De PowerPoint "Vrijhandel of niet" (oud 8.3) staat nu bij 8.2 en de EU bij 8.3. Op de titeldia van 8.2 staat daarom de nieuwe titel.
- Twee PowerPoints zijn groter dan 10 MB en konden niet worden opgehaald: 6.2 "Tel uit je winst" en 8.2 "Nederland en de EU". Bij 6.2 staat daarom de oudere PowerPoint "Winst of verlies" (met de nieuwe titel op de eerste dia). 8.3 heeft geen dia's.
- In de PowerPoint van 6.4 stonden de dia's over productiecapaciteit en arbeidsproductiviteit op verborgen. Die zijn wel opgenomen, want het zijn leerdoelen van de paragraaf.
- Weggelaten dia's: herhalingsvragen en vragen (5.2, 5.3, 8.1), dia's met alleen een beeld uit het boek of van een website (5.1, 5.3, 5.4, 6.1, 6.3, 6.4, 8.1, 8.4) en de videodia (8.2). Bij 6.3 zijn de twee dia's met de grafiek van de woningmarkt weg, omdat de grafiek uit het boek kwam.
- Grijs werk is hier onbetaald werk dat wel is toegestaan (vrijwilligerswerk, huishouden), zoals op de dia van 5.1.
- De WW-uitkering is gerekend als 75% in de eerste twee maanden en daarna 70%. De percentages staan steeds in de vraag.
- De brutowinstopslag is een percentage van de inkoopprijs, zoals in editie 7.1. De PowerPoint spreekt van brutowinstmarge.
- Het nettoresultaat (boek) heet in de PowerPoint nettowinst. Beide woorden staan bij het begrip.
- De rekensoorten quote, handelssaldo en invoerrechten van H8 zijn dezelfde als bij 4 mavo H7.
- Uit het boek komen de begrippen die niet in de PowerPoints staan, in eigen woorden: onder andere regionale werkloosheid, marktaandeel, wet van vraag en aanbod, globalisering, noodhulp, structurele hulp en Fairtrade.

**Controleren door de docent**
- Kloppen de titels en de nieuwe volgorde van H8?
- De nieuwe PowerPoints van 6.2 en van de EU (8.3) kleiner opslaan (onder 10 MB), dan komen die er alsnog in.
- De dia's nalopen: mist er iets nu alle beelden weg zijn? Vooral 6.3 (geen grafiek van vraag en aanbod meer) en 5.4.
- SE H7 + H8: klopt het dat dit SE over de stof van 4 mavo H7 en H8 gaat? Zo niet, dan zet ik H8 van 3 mavo (en H7 "De overheid voor ons allemaal") eronder.
- De rekenregels: WW 75% en 70%, het weekloon als (maandloon × 12) : 52, de brutowinstopslag over de inkoopprijs.
- De oefentoetsen en de twee oefen-SE's naast de eigen toetsen leggen.

**Getest**: vragencheck (5238 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten of horizontaal scrollen: hoofdstukpagina's, paragrafen, oefenomgevingen en toetsen van H5, H6 en H8, de twee SE-pagina's, de twee oefen-SE's en het jaaroverzicht. Alle 22 rekengeneratoren zijn 400 keer doorgerekend. **Niet getest**: echte iPad, AI-nakijker, filmpjes en Drive-links (YouTube, Drive en de Worker waren in de test geblokkeerd).

## 2026-11-18 · Economie 3 mavo: H2 en H4 in de nieuwe opzet, dia's van H3 opgeschoond

Tweede ronde van de opdracht "bouw nu ook de hoofdstukken voor jaar 3 economie voor de mavo".

- **Jaar 3 H2 "Wat voor consument ben jij?"** (`j3h2`): had al een hoofdstukpagina en leeromgeving, nu ook leerdoelen, begrippen en een oefenomgeving. 42 begrippen, 45 quizvragen, 6 sorteersets, 7 rekensoorten (prijs per 100 gram, verpakkingen vergelijken, loon van de makelaar, kosten koper, ozb, procentuele verandering, besparing van een zuinig apparaat) en oefentoets A (42 punten, 50 minuten). De voortgang van leerlingen blijft staan: zelfde opslagsleutel en dezelfde kernvragen in dezelfde volgorde.
- **Jaar 3 H4 "Kies je voor zekerheid?"** (`j3h4`, nieuw): hoofdstukpagina, leeromgeving per paragraaf (dia's met klikstappen bij 4.1, 4.3 en 4.4, vijf films, begrippen, leerdoelen, Check jezelf) en oefenomgeving. 38 begrippen, 44 quizvragen, 5 sorteersets, 7 rekensoorten (premie uit een tabel, verzekeringskosten, kans op schade, premie opstalverzekering, onderverzekerd, bonus-malusladder, zorgkosten per jaar) en oefentoets A (48 punten, 60 minuten). De nakijkbladen van de oefenopgaven staan bij de paragrafen.
- **Geen beelden van anderen in de dia's**: tabellen en grafieken uit het boek en schermafbeeldingen van websites zijn uit de PowerPoints gehaald voordat er dia's van zijn gemaakt (`tools/dias/strip.py`, nieuw). De tekst van de docent blijft staan. Dit is ook gedaan bij H3: 3.1 dia 5, 3.2 dia 3, 3.4 dia 3 en dia 6. De drie beelden die in de vorige ronde nog open stonden, zijn daarmee weg.
- **Beelden**: eigen illustraties voor H4 (`tools/beelden/scenes.js`).
- `bouw-pagina.py`: H2 is daar weggehaald, want het hoofdstuk komt nu uit `j3h2/bron/` en `bouw-oefen.py`.

**Keuzes**
- De paragraaftitels volgen editie 7.1 van het boek. H2: 2.1 "Samen sta je sterker", 2.2 "Waar heb je recht op?", 2.3 "Hoe wil je wonen?", 2.4 "Wat doe jij voor het milieu?". H4 heet "Kies je voor zekerheid?" met 4.1 "Waarom verzeker je dat?", 4.2 "Wat is er thuis verzekerd?", 4.3 "Rij schadevrij!" en 4.4 "Zorg voor een zorgverzekering!". De links naar de pagina's zijn niet veranderd.
- De AVP staat bij 4.1, zoals in de PowerPoint en de kernvragen van de docent. In editie 7.1 staat de AVP bij 4.2.
- 4.2 heeft geen PowerPoint (niet gevonden op de oude site of in Drive). De paragraaf begint met de film.
- Uit de PowerPoints van H4 zijn weggelaten: de dia met de premietabel uit het boek (4.1), de grafiek van een website (4.4) en de dia "Deze les" (4.4). De tabellen in de rekenvragen en in de oefentoets (fietsverzekering, bonus-malusladder) zijn eigen voorbeelden met verzonnen bedragen.
- Rekenen H4: verzekeringskosten = (premie + poliskosten) + assurantiebelasting, met 21% zoals op de dia. Onderverzekerd: uitkering = (verzekerd bedrag : werkelijke waarde) × schade. De premie van de opstalverzekering is gerekend als percentage van het verzekerde bedrag.
- Rekenen H2: de percentages voor kosten koper, makelaar en ozb staan steeds in de vraag, omdat ze in het echt per jaar en per gemeente verschillen. De som over het zuinige apparaat is een eigen toepassing bij het energielabel.
- Uit het boek komen drie begrippen die niet in de PowerPoints staan: ACM, ecologische voetafdruk en subsidie (H2), en indexering (H4). In eigen woorden.
- De Socrative-oefentoets van H2 staat nu als oefenstof bij paragraaf 2.4.

**Controleren door de docent**
- Kloppen de titels en de plek van de AVP (4.1 of 4.2)?
- Is er een PowerPoint voor 4.2? Dan komt die er alsnog bij.
- De dia's van H3 en H4 nalopen: mist er iets nu de beelden uit het boek weg zijn? Bij 3.4 dia 6 (wisselkoersen) is ook het voorbeeld met Deense kronen weg, omdat het bij de tabel uit het boek hoorde.
- De formules van H4 (verzekeringskosten, onderverzekerd, opstalpremie): rekent de klas het zo?
- De oefentoetsen van H2 en H4 naast de eigen toetsen leggen.

**Getest**: vragencheck (4894 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten of horizontaal scrollen: hoofdstukpagina's, paragrafen (ook 4.2 zonder dia's), oefenomgevingen en toetsen van H2, H3 en H4. Alle 14 nieuwe rekengeneratoren zijn 400 keer doorgerekend. **Niet getest**: echte iPad, AI-nakijker, filmpjes en Drive-links (YouTube, Drive en de Worker waren in de test geblokkeerd).

## 2026-11-18 · Economie 3 mavo: H1, H3 en het SE H1 + H3 in de nieuwe opzet

Eerste ronde van de opdracht "bouw nu ook de hoofdstukken voor jaar 3 economie voor de mavo". Begonnen met H1 en H3, omdat het eerste SE van 3 mavo daarover gaat.

- **Jaar 3 H3 "De bank en jouw geld"** (`j3h3`, nieuw): hoofdstukpagina, leeromgeving per paragraaf (de vier PowerPoints als dia's met klikstappen, vier instructiefilms, begrippen, leerdoelen, Check jezelf) en oefenomgeving. 41 begrippen, 49 quizvragen, 6 sorteersets, 9 rekensoorten (nieuw saldo, oud saldo terugrekenen, enkelvoudige en samengestelde rente, kredietkosten in euro's en procenten, winst op aandelen, wisselkoers heen en terug) en oefentoets A (50 punten, 60 minuten).
- **Jaar 3 H1 "Hoe welvarend ben jij?"** (`j3h1`): had al een hoofdstukpagina en leeromgeving, nu ook leerdoelen, begrippen en een oefenomgeving. 49 begrippen, 51 quizvragen, 7 sorteersets, 9 rekensoorten (procent van een bedrag, prijs na korting, hoeveel procent, begroting, week en maand, reserveren, procentuele verandering, indexcijfer, rekenen met een indexcijfer) en oefentoets A (52 punten, 60 minuten). De voortgang van leerlingen blijft staan: zelfde opslagsleutel en dezelfde kernvragen in dezelfde volgorde.
- **SE-pagina** `h.html?p=jaar-3/mavo/se-1` (nu "SE hoofdstuk 1 en 3"): deel 1 de twee hoofdstukken, deel 2 oefenen per hoofdstuk en een nieuw **oefen-SE** (`se13/toets.html`, 62 punten, 75 minuten). De oefentoets op papier en de herhalingsvragen van H1 staan er nog als tegel. De Nearpod-links van de oude pagina zijn niet meer zichtbaar; de gegevens staan nog in `data/paginas.json`. De deep link is dezelfde gebleven.
- **Bronnen**: de PowerPoints, leerdoelen, kernvragen en instructiefilms van de docent. Het digitale boek (Pincode 3 vmbo-gt, editie 7.1) is alleen gebruikt om de afbakening en de paragraaftitels te controleren. Alles in eigen woorden. Niets overgenomen uit een echt SE of proefwerk.
- **Beelden**: eigen illustraties voor H3 (`tools/beelden/scenes.js`).
- `bouw-pagina.py`: H1 is daar weggehaald, want het hoofdstuk komt nu uit `j3h1/bron/` en `bouw-oefen.py`.

**Keuzes**
- De hoofdstuk- en paragraaftitels volgen editie 7.1 van het boek, net als het leerdoelenblad van de docent: H1 heet nu "Hoe welvarend ben jij?" met 1.1 "Kun jij kopen wat je wilt?", 1.2 "Hoe word je beïnvloed?", 1.3 "Je inkomsten en uitgaven" en 1.4 "Wordt alles duurder?". De PowerPoints zelf hebben nog de oude titels. De links naar de pagina's zijn niet veranderd.
- Het eerste SE is opgezet als H1 + H3, omdat in Drive een "Oefentoets voor het SE hoofdstuk 1 en 3" van oktober 2026 staat. De oude pagina heette "SE 1" en ging alleen over H1.
- Uit de PowerPoint van 3.4 zijn twee dia's weggelaten: een grafiek uit het boek en een grafiek van een krant.
- De formule voor reserveren is (benodigd bedrag − al gespaard) : aantal maanden. De samengestelde rente is beginbedrag × (groeifactor ^ aantal jaren).
- De oefentoets H1 op papier staat nu als oefenstof bij paragraaf 1.4.
- H3 heeft geen persoonlijke route (Mijn route); dat heeft alleen jaar 2 H2.

**Controleren door de docent**
- Kloppen de nieuwe titels van H1 en de indeling van het SE (H1 + H3)?
- In de dia's staan nog drie beelden van anderen: 3.1 dia 5 (grafiek "Betalingen aan de kassa"), 3.2 dia 3 (schermafbeelding van een rentetabel) en 3.4 de tabel met wisselkoersen. Zeg het als die weg moeten of opnieuw getekend moeten worden.
- De oefentoetsen van H1 en H3 en het oefen-SE naast de eigen toetsen leggen.
- De dia's van H3: lettertype en opbouw kunnen afwijken van PowerPoint.

**Getest**: vragencheck (4692 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten of horizontaal scrollen: hoofdstukpagina's, paragrafen, oefenomgevingen, toetsen, de SE-pagina en de jaarpagina. Alle 18 rekengeneratoren zijn 400 keer doorgerekend. **Niet getest**: echte iPad, AI-nakijker, filmpjes en Drive-links (YouTube, Drive en de Worker waren in de test geblokkeerd).

## 2026-11-18 · Economie 2 mavo: H3, H4, H5 en H6 in de nieuwe opzet

Opdracht: "de overige hoofdstukken voor jaar 2 mavo". H3 tot en met H6 hebben nu dezelfde opzet als H2: hoofdstukpagina, leeromgeving per paragraaf en een oefenomgeving.

- **H3 "Aan het werk?"** (`j2h3`) en **H4 "Hoe maken we het?"** (`j2h4`): gebouwd uit de bestaande lesapps van de docent (begrippen, vragenbank, rekentrainer, filmpjes). Titels en inhoud zijn niet veranderd.
- **H5 "Is handel iets voor jou?"** (`j2h5`): nieuw geschreven uit de PowerPoints, de leerdoelen, de herhalingsvragen en de filmpjes van de docent. 38 begrippen, 75 quizvragen, 6 sorteersets, 10 filmpjes en een rekentrainer (verkoopprijs, consumentenprijs, terugrekenen, omzet en afzet, bruto- en nettowinst).
- **H6 "Wat doet de overheid?"** (`j2h6`): nieuw geschreven. 36 begrippen, 52 quizvragen, 6 sorteersets en een rekentrainer (consumentenprijs, terugrekenen, saldo van de begroting, miljoenen en miljarden, deel van de uitgaven).
- **Oefentoets A** bij elk hoofdstuk (45 minuten, 12 meerkeuzevragen en 5 opgaven, zelf nakijken). Nieuw geschreven: zelfde soort vragen, andere situaties. Stellingen heten "Goed of fout?". Bij H3, H4 en H5 staan de oefentoetsen van de docent op papier (Drive) eronder.
- **Beelden**: eigen illustraties per paragraaf (`tools/beelden/scenes.js`, nieuwe vormen robot, bon en doos).
- **Bouwscripts**: `bouw-oefen.py` kan nu ook de lesapps van H3 en H4 lezen en zet rekenformules met haakjes; de optie `pdf` toont de papieren toetsen van de docent.

**Keuzes**
- H5 en H6 volgen de titels en paragrafen van de 7e editie. H3 en H4 houden de titels uit de lesapps van de docent.
- H6: begrippen en leerdoelen volgen de 7e editie, in eigen woorden. De voorbeelden komen uit de PowerPoints van de docent. Die PowerPoints zijn uit 2019 en hebben oude belastingschijven. Daarom staan ze niet in de leeromgeving en rekent H6 niet met schijven. H6 heeft geen filmpjes: er stonden er geen in het materiaal.
- De 7e editie heeft ook een H7 "Hoe groot is jouw wereld?". Daar is geen materiaal van, dus die is niet gebouwd.
- De oude lesapps van H3 en H4 staan nog onderaan de hoofdstukpagina, net als bij H2.

**Nog niet af**
- **Dia's met klikstappen ontbreken bij alle vier de hoofdstukken.** De PowerPoint-bestanden kon ik niet ophalen (Drive geeft alleen tekst, de Mac was niet gekoppeld). Bij H3, H4 en H5 opent de paragraaf nu de PowerPoint in Google Drive. Bij H6 begint de paragraaf met de begrippen. De tekst "Kijk nog eens naar de dia's" staat er daar nog wel.
- Geen "Mijn route" en geen tweede en derde oefentoets, zoals H2 die wel heeft.

**Controleren door de docent**
- H6 helemaal: klopt de stof met wat je in de les behandelt? Is AOW "vanaf 67 jaar" goed zo?
- Zijn er nieuwe PowerPoints voor H6? Dan komen die erbij.
- De vier oefentoetsen naast de eigen proefwerken leggen.
- H5: klopt bij elk filmpje de paragraaf?

**Getest**: vragencheck (4452 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker: hoofdstukpagina, eerste paragraaf, oefenomgeving en oefentoets van H3 tot en met H6, zonder consolefouten of horizontaal scrollen. Alle rekensommen 500 keer gegenereerd zonder fouten. **Niet getest**: op een echte iPad, de filmpjes en Drive-bestanden (de testomgeving kan YouTube en Drive niet bereiken), en het doorklikken van een hele oefentoets.

## 2026-11-18 · Economie 4 mavo: H4, H7, H8 en het SE H3 + H4 in de nieuwe opzet

Derde ronde van de opdracht "4 mavo zoals 3V". Hiermee staan H1 tot en met H8 en de drie SE-pagina's van 4 mavo in de nieuwe opzet.

- **Jaar 4 H4 "Aan het werk"** (`j4h4`), **H7 "Nederland handelsland"** (`j4h7`) en **H8 "Welvaart wereldwijd"** (`j4h8`): hoofdstukpagina, leeromgeving per paragraaf (dia's met klikstappen, filmpjes, begrippen, leerdoelen, Check jezelf) en oefenomgeving (begrippen, rekentrainer, quiz, games, oefentoets). Samen 120 begrippen, 158 quizvragen, 15 sorteersets, 14 rekensoorten en 3 oefentoetsen A (H4 41 punten, H7 38, H8 37).
- **SE-pagina** `h.html?p=jaar-4/se4` (SE H3 + H4): deel 1 de twee hoofdstukken, deel 2 oefenen per hoofdstuk en een nieuw **oefen-SE** (`se34/toets.html`, 54 punten, 60 minuten). De oude pagina met Nearpod-links is hierdoor niet meer zichtbaar; de gegevens staan nog in `data/paginas.json`. De deep link is dezelfde gebleven.
- **Bronnen**: de boektekst van de 7e editie (in eigen woorden, niets letterlijk), de PowerPoints van de docent en de filmpjes van de oude site. Niets overgenomen uit een echt SE of proefwerk.
- **Paragraaf zonder PowerPoint**: staat er bij een paragraaf geen PowerPoint, dan vervalt het blok "Lesstof" en begint de paragraaf met het filmpje (nu bij 4.3). Hoort één PowerPoint bij twee paragrafen, dan toont de tweede paragraaf dezelfde dia's (`dias` in `RIJK`, nu bij 8.2 en 8.4).
- **Leerdoelen**: de kop "Na 4.1 kan ik" staat er alleen als elk leerdoel met "Ik kan" begint. Anders staat er "Leerdoelen van 4.1" (H5, H6 en 3 mavo H7).
- **SE-pagina's**: de hoofdstukkaart groeit nu mee met de tekst. Bij een lange inleiding viel de kop buiten de kaart.
- **Telefoon**: lange woorden in de checklist van de oefenomgeving breken nu af (geen horizontaal scrollen meer op 375 px).
- **Beelden**: eigen illustraties voor H4, H7 en H8 (`tools/beelden/scenes.js`, nieuwe vormen plant en kring).

**Keuzes**
- H4 is geschreven uit het "Hoofdstuk 4" (over werk) in het rtf-bestand van 3 mavo. Dat lijkt het 4 mavo-hoofdstuk van de 7e editie te zijn; in het rtf van jaar 4 ontbreekt H4. Dit is een aanname.
- De titel van H8 ("Welvaart wereldwijd") is een eigen keuze, want de boektitel ontbrak in het materiaal. Zeg het als de titel anders moet.
- H7 en H8 volgen de paragrafen van de 7e editie. De PowerPoints hebben deels de oude indeling: 8.1 en 8.2 delen één PowerPoint, 8.3 en 8.4 ook.
- H4: de PowerPoint "4.2 Welke wetten werken" staat bij 4.1 en "4.1 Werk je voor loon of voor winst" bij 4.2, omdat de onderwerpen daar in de 7e editie staan. 4.3 heeft geen PowerPoint.
- Weggelaten dia's: lesplanning, huiswerk en een dia met een persoonlijke boodschap aan een leerling.
- De rekensom "loon per maand" in H4 gebruikt (weekloon × 52) : 12, zoals in H1.

**Controleren door de docent**
- Klopt de aanname over H4 en de titel van H8?
- De dia's van H4, H7 en H8: lettertype en opbouw kunnen afwijken van PowerPoint. Staat elke PowerPoint bij de goede paragraaf?
- De oefentoetsen en het oefen-SE H3 + H4 naast de eigen toetsen leggen.
- Is er een PowerPoint voor 4.3 (arbeidsmarkt)? Dan komt die er alsnog bij.

**Getest**: vragencheck (3935 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten of horizontaal scrollen: hoofdstukpagina's, paragrafen (ook 4.3 en 8.2), oefenomgevingen, toetsen, de drie SE-pagina's en de jaarpagina. Alle rekengeneratoren van H4, H7 en H8 zijn 300 keer of vaker doorgerekend. **Niet getest**: echte iPad, AI-nakijker, filmpjes (YouTube en Drive waren in de test geblokkeerd).

## 2026-11-18 · Economie 4 mavo: H1, H2, H3 en het SE H1 + H2 in de nieuwe opzet

Tweede ronde van de opdracht "4 mavo zoals 3V". H4, H7, H8 en het SE H3 + H4 volgen.

- **Jaar 4 H1 "Verdien je genoeg?"** (`j4h1`), **H2 "Geld moet rollen"** (`j4h2`) en **H3 "We gaan voor winst"** (`j4h3`): hoofdstukpagina, leeromgeving per paragraaf (dia's met klikstappen, begrippen, leerdoelen, Check jezelf) en oefenomgeving (begrippen, rekentrainer, quiz, games, oefentoets). De inhoud (begrippen, vragenbank, leerdoelen, rekengeneratoren, filmpjes) komt uit de lesapps van de docent (`apps/jaar-4_hoofdstuk-*.html`); die oude lesapps blijven staan, met dezelfde opslagsleutels.
- **SE-pagina** `h.html?p=jaar-4/se-h1-h2-h8`: deel 1 de twee hoofdstukken, deel 2 oefenen per hoofdstuk, het oefen-SE (`se3/toets.html`, bestond al) en het oefenlab van SE3 (`se3/app.html`, bestond al). De deep link is dezelfde gebleven.
- **Oefentoetsen A** voor H1 (36 punten), H2 (37 punten) en H3 (36 punten): nieuw geschreven met andere situaties dan in de vragenbank. Stellingen als "Goed of fout?". Niets overgenomen uit een echt SE of proefwerk.
- **Rekenen**: alle formules in de rekentrainer, de begrippen en de uitleg bij de vragen staan nu met haakjes, bijvoorbeeld (deel : geheel) × 100, (weekbedrag × 52) : 12 en (prijs inclusief btw : 121) × 100. Alleen de schrijfwijze is veranderd, niet de getallen.
- **Beelden**: H1 houdt de Unsplash-foto's van de lesapp. H2 en H3 krijgen eigen illustraties (`tools/beelden/scenes.js`).
- **Dia's**: omgezet met LibreOffice (`tools/dias/lo.py`), zoals bij H5 en H6.
- **Bouwstraat**: `bouw-oefen.py` las `RIJK` niet meer goed sinds er een commentaarregel achter stond; hersteld. SE-pagina's kunnen nu extra tegels krijgen (`extra` in `SE`).

**Keuzes**
- De paragraaftitels van H1 tot en met H3 zijn die van de lesapps van de docent. De titel van H3 ("We gaan voor winst") komt uit de PowerPoint van 3.1.
- De link "Open in Google Drive" onder de dia's is gebleven, omdat de lesapps die al hadden.

**Controleren door de docent**
- De dia's van 1.1 tot en met 3.4: lettertype en opbouw kunnen afwijken van PowerPoint.
- De drie oefentoetsen naast de eigen toetsen leggen.
- H1 heeft 21 tot 23 leerdoelen per paragraaf. Dat is veel tekst; inkorten kan als de docent zegt welke mogen vervallen.

**Getest**: vragencheck (3567 vragen) en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (stond al zo). Browsertest op 375 en 820 px, licht en donker, zonder consolefouten of horizontaal scrollen: hoofdstukpagina's, een paragraaf per hoofdstuk, oefenomgevingen, toetsen, SE-pagina en jaarpagina. Alle rekengeneratoren van H1 tot en met H3 zijn 300 keer doorgerekend; bij het gewogen CPI (H1) ontbrak de formule en die is toegevoegd. **Niet getest**: echte iPad, AI-nakijker, films.

## 2026-11-18 · Economie 4 mavo: H5, H6, 3 mavo H7 en het SE H5 + H6 + H7 in de nieuwe opzet

Opdracht van de docent: de pagina's van 4 mavo maken zoals 3V (H1 t/m H8, SE H1+2, SE H3+4, SE H5+6 + H7 van 3 mavo). Dit is de eerste ronde: de stof van het eerstvolgende SE (januari). H1 t/m H4, H7, H8 en de andere twee SE-pagina's volgen.

- **Jaar 4 H5 "Kan de overheid dat regelen?"** (`j4h5`), **H6 "De overheid en ons inkomen"** (`j4h6`) en **jaar 3 mavo H7 "De overheid voor ons allemaal"** (`j3h7`): hoofdstukpagina, leeromgeving per paragraaf (dia's met klikstappen, filmpjes, begrippen, leerdoelen, Check jezelf) en oefenomgeving (begrippen, rekentrainer, quiz, Swipe & Scoor, memory, oefentoets). Samen 113 begrippen, 164 quizvragen, 17 sorteersets, 17 rekensoorten en 3 oefentoetsen.
- **SE-pagina** `h.html?p=jaar-4/se-h5-en-h6` (nieuw type, `SE` en `sePagina` in `economie.js`): deel 1 de drie hoofdstukken, deel 2 oefenen per hoofdstuk en een **oefen-SE** (`se56/toets.html`, 49 punten, 60 minuten). De oude pagina met Nearpod-links en leerdoelen van de vorige editie is hierdoor niet meer zichtbaar; de gegevens staan nog in `data/paginas.json`.
- **Bronnen**: H5 en H6 uit de boektekst van de 7e editie (in eigen woorden, niets letterlijk) en de PowerPoints van de docent; 3 mavo H7 uit de PowerPoints en de kernvragen van de oude site, want de boektekst van dat hoofdstuk ontbrak. Filmpjes: de YouTube- en Drive-films van de oude site, alleen waar het onderwerp nog past bij de nieuwe paragraaf.
- **Oefentoetsen**: nieuw geschreven, met andere situaties dan in de vragenbank. Stellingen als "Goed of fout?". Meerkeuze, bedragen en keuzes kijkt de pagina na; uitlegvragen gaan naar de AI-nakijker, met zelf nakijken als terugval. Er is niets overgenomen uit een echt SE of proefwerk.
- **Rekenen**: alle formules met haakjes. Belasting in box 1 en box 3 wordt per stap naar beneden afgerond op hele euro's (in het voordeel van de belastingbetaler, zoals in het boek), met de tarieven uit het boek (schijf 1 tot €68.508: 37,1%, schijf 2: 49,5%).
- **Dia's**: gemaakt met LibreOffice in plaats van PowerPoint (`tools/dias/lo.py`, nieuw; zie `tools/dias/README.md`). Het lettertype wijkt daardoor iets af van de les. Nearpod-versies met opbouw-dia's zijn samengevoegd tot één dia met stappen. Weggelaten bij 5.4: twee dia's met een foto van een politicus (rechten onduidelijk), een dia met alleen een link en de herhalingsvragen.
- **Beelden**: eigen illustraties zonder tekst (`tools/beelden/maak.js` en `scenes.js`, nieuw), in de huiskleuren. Per beeld ook een zachte versie voor achter de kaarttekst (`-k`) en voor de hero (`-h`).
- **Bouwstraat**: `maak-lesapp.py`, `bouw-oefen.py` en `bouw-toets.py` kennen nu de mappen van jaar 4 (`j4h1` t/m `j4h8`), `j3h7` en `se56`. De inhoud staat leesbaar in `<map>/bron/lesapp.py` en `toetsen.py` (die schrijven de json; hulpjes in `economie/toetshulp.py`).
- **Keuzes**: begonnen met H5, H6 en 3 mavo H7 omdat dat het eerstvolgende SE is. OneDrive is alleen gelezen. 3 mavo 7.2 gebruikt de PowerPoint "Sociale zekerheid" (het bestand "7.2 (2026)" gaat over handel).
- **Te controleren door de docent**: (1) de dia's van elke paragraaf: klopt de volgorde, staan er beelden van de uitgever in die weg moeten, en is LibreOffice goed genoeg of moeten ze opnieuw uit PowerPoint; (2) 3 mavo H7 is zonder boektekst geschreven: kloppen de WW-regels (75% en 70%, één maand per gewerkt jaar) en de wetten nog met wat je nu lesgeeft; (3) de bedragen en percentages van box 1 en box 3 komen uit het boek, niet uit het huidige belastingjaar; (4) de drie oefentoetsen en het oefen-SE naast je eigen toetsen leggen.
- **Getest**: vragencheck en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (bestond al). In de browser op 375 en 820 px, licht en donker: hoofdstukpagina's, paragrafen, oefenomgevingen, toetsen, SE-pagina en jaarpagina, zonder consolefouten en zonder horizontaal scrollen. Alle rekensoorten 200 tot 300 keer doorgerekend met een script. **Niet getest**: op een echte iPad, de AI-nakijker en de films (Drive en YouTube waren in de test geblokkeerd), en het nakijken van elke toetsvraag met de hand.

## 2026-11-18 · Stellingen: "Goed of fout" in plaats van "Waar of onwaar"

- Besluit van de docent, geldt voor alle oefentoetsen: bij een stelling kiest de leerling **Goed** of **Fout**. Aangepast in oefentoets A van economie 3 vwo H2 (opgave 3b); dat was de enige plek op de site met "Waar of onwaar".
- In het nakijkscherm van alle economietoetsen staat nu "Juiste antwoord:" in plaats van "Goed:" (`bouw-toets.py`, de vier toetspagina's opnieuw gebouwd).
- De regel staat in `CLAUDE.md` onder Vragen.
- Getest in de browser op 820 en 375 px. De AI-nakijker is niet getest.

## 2026-11-18 · Economie 3 vwo H2: oefentoets A en B

- De twee digitale oefentoetsen heten nu **Oefentoets A** en **Oefentoets B** (was "1 · de basis" en "2 · verdieping") en zijn ongeveer even zwaar: A 42 punten, B 46 punten, allebei 60 minuten. De adressen `toets.html?t=t1` en `?t=t2` zijn gelijk gebleven.
- Oefentoets A heeft drie opgaven erbij (8 geldfuncties en contactloos betalen, 9 slecht geld verdringt goed geld en de gouden standaard, 10 koopkracht en waarom een thuiswonende jongere minder van inflatie merkt). De meerkeuze van A is niet veranderd, zodat een toets die een leerling al begonnen was blijft werken; die leerling ziet de drie nieuwe opgaven als nog niet gemaakt.
- Meerkeuze, bedragen, procenten en keuzes kijkt de pagina zelf na. De uitlegvragen (A: 9, B: 7) gaan naar de AI-nakijker, met zelf nakijken als terugval.
- Nog steeds niet naast het proefwerk gelegd ("Toets ECO 3 havo H2, Pincode 2.1 t/m 2.3"): dat staat niet in de repo, de projectbestanden of Google Drive. **Te controleren door de docent:** dekken A en B de onderwerpen van het proefwerk?
- Getest in de browser op 820 en 375 px (375 in donker): alle goede antwoorden worden goed gerekend, geen horizontaal scrollen. De AI-nakijker is in de test geblokkeerd en dus niet getest.

## 2026-11-18 · Economie 3 havo/vwo: leren en oefenen als twee delen, leerdoelen, beelden groot, Mijn route

Opdracht van de docent: de pagina van 3V perfectioneren, met de opzet van jaar 2 mavo H2 als voorbeeld: een leerdeel (informatie en leerdoelen) en een oefendeel (verwerken en oefenen), duidelijk gescheiden. De wijzigingen in `economie.js` en `economie.css` gelden voor alle hoofdstukken met een eigen pagina (`RIJK`), dus ook voor jaar 2 H1/H2 en jaar 3 mavo H1/H2.

- **Hoofdstukpagina**: onder de hero een balk die blijft staan met de twee delen (1 Leren, 2 Oefenen). De blokken heten nu "Deel 1 · Leren" en "Deel 2 · Oefenen". Nieuw blok **Leerdoelen** onder de paragraafkaarten (per paragraaf uitklapbaar, uit `g` in `data.json`). Een hoofdstuk met drie paragrafen krijgt drie kaarten naast elkaar (was twee met een losse derde).
- **Leeromgeving per paragraaf**: bovenaan staan de leerdoelen ("Na 2.2 kan ik") in plaats van de eerste vier vragen, want die vragen stonden al bij Check jezelf. De collage toont nog drie beelden; alle beelden staan in een nieuw blok **In beeld** (stap in de stappenbalk) en openen in een viewer met bijschrift, pijltjes en toetsenbord (`rBeelden`, `rLicht`). De titeldia van een presentatie staat er meteen helemaal (begon bijna leeg).
- **Jaarpagina 3 havo/vwo**: eigen hero en tekst per niveau (`img`, `alt`, `intro`, `beeld` bij het niveau in `JAREN`). Een niveau met één hoofdstuk toont dat hoofdstuk uitgelicht met de twee delen en de paragrafen (`rUitgelicht`), in plaats van één kaart in een leeg raster.
- **Mijn route voor 3 havo/vwo H2** (stond op "niet gedaan"): 13 leerdoelen, de 49 quizvragen ingedeeld op 1, 2 en 3 sterren, 5 open vragen uit de oefentoets en zes rekensoorten met nieuwe getallen per niveau in `route.js` (geldhoeveelheid, intrinsieke waarde, indexcijfer, RIC en koopkracht, reële rente, procentuele verandering). 3-ster is steeds twee of meer stappen: geldhoeveelheid van twee jaren en dan het percentage, intrinsieke waarde uit gewicht en metaalprijs, terugrekenen vanuit een indexcijfer, van lonen naar koopkracht, van reële rente naar euro's. `route.json` kan nu `h` en `vak` meegeven; zonder `vak` vraagt de route buiten jaar 2 geen AI-verdiepingsvraag (de Worker heeft geen lesstof van dit hoofdstuk). Bouwen: `bouw-route.py j3vh2`, daarna `bouw-oefen.py j3vh2`.
- **Dubbelingen weg**: bij 2.3 stonden vier beelden bijna dubbel (twee keer het ijsje, twee weegschalen, twee keer kosten- en bestedingsinflatie): 10 beelden zijn er 7 geworden (`j3vh2/bron/lesapp.json`). De kaart van 2.2 heeft een beeld zonder tekst erin (`kaart` in `RIJK`).
- **iPad** (later op de dag): drie kaarten naast elkaar blijven ook op 820 px naast elkaar (waren er twee met een losse derde); de korte tekst op de kaart valt daar weg. Geldt ook voor de drie jaarkaarten op de startpagina van Economie.
- Te controleren door de docent: de indeling van de quizvragen in leerdoelen en niveaus (`bouw-route.py`, SPEC j3vh2) en de nieuwe rekenvragen (`route.js`, vanaf `geldh`).
- Getest in de browser op 390 en 1280 px (jaarpagina, hoofdstukpagina, paragraaf, viewer, instaptoets van de route). vragencheck en linkcheck op 0; a11ycheck meldt alleen `rondleiding/qr/posters.html` (geen viewport, bestond al).
## 2026-11-18 · Overzicht en richtlijnen op één plek

- **`docs/OVERZICHT.md`** (nieuw): de kaart van alles. Hoe de site is opgebouwd, wat er is (met aantallen), hoe de games werken, hoe het systeem voor opdrachten, oefenroute, toetsen en de AI-nakijker werkt, wat er sinds 17 oktober gebouwd en verbeterd is, waar alles staat (ook de repo's en mappen buiten deze repo: racers, speurtochten, Worker) en wat nog open staat.
- **`CLAUDE.md`** (nieuw, in de root): de richtlijnen kort en bindend, zodat elk nieuw gesprek ze vanzelf volgt. Kernregel: de opzet van Economie jaar 2 mavo hoofdstuk 2, met leren en oefenen gescheiden. Nieuw vastgelegd: een oefentoets is geen kopie van het proefwerk.
- Alleen documentatie; aan de site is niets veranderd. `vragencheck` en `linkcheck` op 0. `a11ycheck` meldt 1 fout die er al was: `rondleiding/qr/posters.html` (printpagina) heeft geen viewport-meta.
## 2026-11-18 · Economie 3 vwo H2: tweede oefentoets (verdieping)

- **Oefentoets 2 · verdieping** (`economie/j3vh2/bron/toetsen.json`, blokken `mc_b` en `rek_b`; `toets.html?t=t2`): 10 meerkeuze + 8 opgaven, 46 punten, 60 minuten. Zelfde soort vragen als oefentoets 1, maar andere invalshoeken en extra onderwerpen: wisselbrief, gouden standaard, slecht geld verdringt goed geld, wat een storting of overboeking met de geldhoeveelheid doet, aandeel giraal geld, een daling in procenten, een munt waarvan het metaal meer waard is dan het bedrag, vertrouwen en hyperinflatie, loonstijging als oorzaak van beide soorten inflatie, indexcijfers in een tabel met terugrekenen naar de prijs, koopkracht van twee personen vergelijken, en terugrekenen van reële rente naar spaarrente. Alleen stof uit de PowerPoints en de lesapp; **niet gebaseerd op het proefwerk** (dat was niet beschikbaar), dus nog naast het proefwerk leggen.
- Oefentoets 1 heet nu "Oefentoets 1 · de basis" en heeft bij elke deelvraag een korte uitwerking gekregen.
- `bouw-toets.py`: geen dubbele punt meer achter een stelling die op een punt eindigt in het nakijkscherm; een deelvraag zonder uitwerking geeft geen fout meer. Alle vier de toetspagina's opnieuw gebouwd.
- Getest in de browser (1100 en 390 px): alle goede antwoorden worden goed gerekend, geen horizontaal scrollen. De AI-nakijker is in de test niet aangeroepen.

## 2026-11-13 · Economie 3 vwo H2 "De rol van geld": hoofdstukpagina, leeromgeving, oefenomgeving en digitale oefentoets

Eerste hoofdstuk van jaar 3 havo/vwo (tot nu toe "Volgt binnenkort"). Opzet als jaar 3 mavo H2 (hoofdstukpagina en leeromgeving) en jaar 2 H2 (oefenomgeving).

- **Site**: niveau Havo/vwo bij jaar 3 heeft nu inhoud (`pre:"jaar-3/havo-vwo/"` in `economie.js`), nieuwe pagina `jaar-3/havo-vwo/hoofdstuk-2-de-rol-van-geld` in `data/paginas.json` (geen oude Google-pagina) en een RIJK-regel (map `j3vh2`). Een paragraaf zonder Drive-bestand toont geen knop "Open in Google Drive" meer.
- **Inhoud** (`economie/j3vh2/bron/lesapp.json`), geschreven uit de PowerPoints van de docent (2.1 ontstaan van geld, 2.2 de waarde van geld, 2.3 koopkracht), geen boektekst letterlijk: kernvragen en leerdoelen per paragraaf, 30 begrippen, 49 quizvragen, checklist en 6 rondes Swipe & Scoor.
- **Rekentrainer** (`economie/j3vh2/bron/reken.js`): geldhoeveelheid, procentuele verandering, intrinsieke waarde in procenten, indexcijfer, RIC (ook in drie stappen vanuit lonen), koopkrachtverandering en reële rente; ook in "Welke formule?".
- **Oefenomgeving zonder oude lesapp**: nieuw `economie/maak-lesapp.py` maakt `apps/jaar-3_havo-vwo_hoofdstuk-2.html` uit de lesapp van jaar 2 H2 met de nieuwe inhoud (zonder Edu-Racer, die heeft eigen vragen); daarna gewoon `bouw-oefen.py j3vh2`. `bouw-oefen.py` kan nu ook zonder filmpjes en zonder papieren toets.
- **Digitale oefentoets** (`j3vh2/bron/toetsen.json`, `bouw-toets.py j3vh2`): 8 meerkeuze + 7 opgaven, 30 punten, 45 minuten, gemaakt uit de wisbordvragen en rekenvoorbeelden van de PowerPoints.
- **Beelden**: de 32 beelden van de docent (`img/j3vh2/`, verkleind naar 1200 px).
- **Dia's** (`j3vh2/slides/`, 12 + 33 + 23 dia's met klikstappen): bij de wisbord-dia's eerst de vraag, dan het antwoord, zonder aftelklok; 2.2 dia "Aan de slag" (huiswerk) weggelaten. De drie YouTube-filmpjes uit de KIJKEN-dia's staan bij Filmpjes.
- **Boekafbeeldingen uit de dia's** (later op de dag, op verzoek van de docent): de Noordhoff-afbeeldingen zijn vervangen in de dia-JPG's en klikstappen. 2.1: munten → tijdlijn, wisselbrief → eigen wisselbrief, de twee krantenknipsels → eigen tekst met dezelfde cijfers (bron vermeld, "in eigen woorden"). 2.2 dia 7: staafgrafiek toonbankbetalingen zelf opnieuw getekend met dezelfde cijfers (Rabobank) en dezelfde staafposities, zodat spotjes en labels blijven kloppen. 2.2 dia 13: biljetten → munt op weegschaal. 2.3 dia 5: inflatiegrafiek zelf opnieuw getekend (CBS). Bijschriften "uit Noordhoff" weg. De PowerPoints zelf zijn niet aangepast.
- Niet gedaan: Mijn route (persoonlijke oefenroute) voor dit hoofdstuk; de nieuwe rekensoorten staan nog niet in `route.js`.

## 2026-11-11 · Economie jaar 2 H1 en H2: persoonlijke oefenroute (fase 2)

Nieuw tabblad **Mijn route** in de oefenomgeving van H2 en H1 (`economie/route.js`, gegevens in `economie/<map>/route.json`, gebouwd door `economie/bouw-route.py`; het tabblad en de koppeling zet `bouw-oefen.py` erin). Ook een tegel op de hoofdstukpagina en "Jouw volgende stap" verwijst er als eerste naar.

- **Leerdoelen op drie niveaus.** H2: 17 leerdoelen (de checklist van de lesapp), H1: 14 (uit de leerdoelen en rekensoorten van de lesapp). Per leerdoel vragen op 1-, 2- en 3-ster: 1-ster = reproductie en de basisformule, 2-ster = toepassen in een situatie en moeilijkere getallen of andersom rekenen, 3-ster = twee stappen combineren (week → maand en dan wat je overhoudt; korting en dan de nieuwe prijs; schadevergoeding en dan het percentage; rente per jaar en dan per maand) of uitleggen in eigen woorden. De taal blijft hetzelfde. Bronnen: de 113 + 132 quizvragen van de lesapps (allemaal ingedeeld, één H1-vraag over rente bleef over), de open vragen met antwoordmodel uit de 1-, 2- en 3-ster oefentoetsen van H2 en de oefentoets van H1 (`bron/toetsen.json`), en rekenvragen met nieuwe getallen per niveau (generatoren in route.js: week ↔ maand, begroting, saldo en terugrekenen, procentuele verandering, percentage van een bedrag, hoeveel procent, rente, kosten van een lening, schade en premie, afronden, gemiddelde).
- **Formule eerst.** Bij elke rekenvraag schrijft de leerling eerst de formule op (vrij tekstveld, gecontroleerd op de kernwoorden, bijvoorbeeld 52 en 12) of zoekt hem op in de formulekaart (op 1-ster staat die open). Geen meerkeuze voor de formule. Pas daarna het getal. Goed telt alleen als formule én uitkomst kloppen. Formules overal met haakjes zoals de docent ze schrijft: (nieuw − oud) : oud × 100, (deel : geheel) × 100, (percentage : 100) × totaal, (rentepercentage : 100) × spaarbedrag; ook in de rekentrainer aangepast.
- **Regels van de route** (route.js, bovenin uitgelegd): (1) instaptoets: één vraag op 2-ster per leerdoel; goed → start op twee sterren, fout → één ster; de leerling mag de instap afbreken, een leerdoel zonder instap krijgt zijn instapvraag de eerste keer dat het aan de beurt is. (2) Na elke vraag: twee keer goed op rij op het huidige niveau = een ster erbij (max drie), twee keer fout op rij = een ster eraf (min één); een fout zet het leerdoel na drie andere vragen opnieuw in de rij ("herkansing"); bij fout altijd korte uitleg en het goede antwoord. (3) Keuze van het volgende leerdoel: gewogen loting, zwaarder voor weinig sterren, een recente fout en leerdoelen die nog nooit aan de beurt waren; niet twee keer achter elkaar hetzelfde leerdoel, tenzij het een herkansing is. (4) Verdieping: op drie sterren en drie keer goed op rij vraagt de route de Worker om een nieuwe vraag (`toetsmaken`, `vak:"eco2"`); zonder antwoord stil terug op de bank. (5) Na acht vragen een korte ronde-samenvatting met de sterren die erbij of eraf gingen. Een leerling kan ook één leerdoel kiezen (tik op de kaart, deep link `#route/doel/<id>`).
- **Open vragen** kijkt de Worker na (zelfde aanvraag als de digitale toets, hoofdstukcode E2H2/E2H1; getest: werkt). Lukt dat niet, dan ziet de leerling het antwoordmodel en kijkt zelf na (Ja, alles / Een deel / Nee).
- **Opslag en voortgangscode.** Alles onder de nieuwe sleutel `eco-route-<map>-v1` (bestaande sleutels onaangeraakt), zonder namen. Code `RT-J2H2-<datum>-<per leerdoel het niveau 0..3>-<controle>`; `tools/voortgang-lezen.html` leest nu ook deze codes (per leerdoel het niveau, samenvatting per klas met het laagste niveau bovenaan).
- **Worker.** Wat de docent daar moet doen staat in `~/Claude/geschiedenis-werk/worker-jaar2.md` (buiten de repo): `vak:"eco2"` met de lesstof van jaar 2 voor `toetsmaken`; het nakijken werkt al.
- Niet in de route: de Edu-Racer, Swipe & Scoor en memory blijven in het Oefenlab. De tabbalk scrolt op telefoons nu horizontaal (vier tabbladen).
- Te controleren door de docent: de indeling van de quizvragen in leerdoelen en niveaus (`economie/bouw-route.py`, SPEC) en de nieuwe 3-ster rekenvragen (route.js, RG, niveau 3).

## 2026-11-10 · Economie jaar 2 H2 (en H1): fase 1 van de grote klus, leren stap voor stap

Opdracht van de docent (volledig in `~/Claude/geschiedenis-werk/opdracht-2026-11-10.md`, buiten de repo): de hoofdstukpagina en de oefenomgeving van H2 het beste maken wat kan, daarna een persoonlijke oefenroute (fase 2), jaar 3 H3 (fase 3) en jaar 4 H5 (fase 4). Nieuwe regel van de docent: **niets meer in de oude Google-opzet** (de gekopieerde lesapps in `economie/apps/` en de oude Drive-pagina's); na fase 4 worden de resterende hoofdstukken omgezet.

- **Hoofdstukpagina** (`economie.js`, `economie.css`): "Ga verder met 2.x" als de leerling al een paragraaf bezocht heeft (nieuwe sleutel `eco-laatst-<map>`, alleen de laatste paragraaf); paragraafknoppen in de hero met een ringetje voor de stand, zodat elke paragraaf één tik ver is; een ring met het percentage op elke paragraafkaart; op de oefentegels de stand uit de oefenomgeving (begrippen gekend, fouten om te oefenen, checklist). Hero korter op iPad en telefoon.
- **Leeromgeving per paragraaf**: stappenbalk onder de kop (Dia's · Filmpjes · Begrippen · Check jezelf · Oefen) die blijft staan en afgeronde stappen afvinkt; de foto's op kleine schermen als strook in plaats van drie grote foto's (de dia's staan zo meteen in beeld); **begrippenkaarten van de paragraaf** (omdraaien, "Ik wist het"; dezelfde opslag `known` als de flashcards in de oefenomgeving); **Check jezelf één vraag tegelijk** (Weet ik / Nog niet, met een tip naar de dia's of het filmpje; "Toon alle vragen" geeft de lijst). Hoofdstukken zonder begrippen of filmpjes (j3h1, j3h2) krijgen een kortere stappenbalk.
- **Oefenomgeving** (`bouw-oefen.py`, opnieuw gebouwd voor j2h2 en j2h1): **donkere modus** (dezelfde kleuren als economie.css; witte en beige vlakken uit de oude app zijn variabelen geworden, het ingebedde spel blijft ongemoeid); kop compacter op kleine schermen (foto's als strook); **"Jouw volgende stap"** op het overzicht: één aanbevolen knop op basis van de voortgang (eerst begrippen van 2.1 → begrippen oefenen tot 60% gekend → quizfouten oefenen → eerste open onderdeel van de checklist → oefentoets); live tellingen op de tegels van het oefenlab; zachte overgang als een tabblad of oefening verschijnt; deep link `#lab/quiz/fouten`.
- **Bug (dataverlies) gerepareerd**: voortgang die een leerling eerst in de leeromgeving opbouwde (vragen afgevinkt) werd door de oefenomgeving niet ingelezen en bij de eerste opslag overschreven (`if(s&&s.goals)`). Nu telt elk opgeslagen object; de leeromgeving zet ook altijd `goals` mee.
- **Checks**: `linkcheck.py` zag `rUrl(p)` in JavaScript als `url(p)` aan (regex); de drie checks slaan nu bestanden over die git negeert (`.git/info/exclude` bevat de lokale werkbestanden van eerdere sessies: backup-mappen, oude app-kopieën). Alle drie op 0.
- **j2h1 oefentoets**: 15 afleiders te lang → herschreven door een Sonnet-hulpagent in `economie/j2h1/bron/toetsen.json` (juiste antwoorden niet veranderd, één uitlegletter gecorrigeerd); de docent controleert deze (lijst in `~/Claude/geschiedenis-werk/eindrapport.md` volgt).
- Screenshots voor/na (375, 820, 1280 px, licht en donker) staan buiten de repo in `~/Claude/geschiedenis-werk/screenshots/`; maken met `shot.sh` (Chrome headless in een iframe, want Chrome maakt geen venster smaller dan 500 px).
- Getest in de browser op 375 px: check jezelf, "Ga verder", begrippen, quiz, Swipe & Scoor; op 820 px via screenshots. **Niet getest**: een potje Edu-Racer (zie de entry van 9 nov), de memory en de rekentrainer na de herbouw (code ongewijzigd).

## 2026-11-09 · Economie jaar 2 H2: Edu-Racer

- **Edu-Racer bij H2** (`economie/j2h2/oefen.html`, Oefenlab → Games): dezelfde race als bij H1, met 117 vragen (2.1–2.4 en 15 formulevragen: week ↔ maand, saldo, rentebedrag, kosten lening, percentage, schadevergoeding) en 16 sorteersets. Op de tegel staat "Vragen nog niet door de docent gecontroleerd" (besluit 4).
- Gebouwd in de map EDU-Racer: `jaar2/vragenbank_jaar2_H2.py` → `python3 vragen/bouw.py --bank jaar2-H2`, daarna `python3 jaar2/bouw_lesomgeving.py economie/apps/jaar-2_mavo_hoofdstuk-2.html edu-racer-economie-2-H2.html <zelfde app> H2 "…"` en `python3 -I economie/bouw-oefen.py j2h2`. `controleer.py --bank jaar2-H2` geeft 0 fouten en 0 waarschuwingen; het goede antwoord is bij 13% het langste.
- Het sjabloon in EDU-Racer (`spel/sjabloon.html`) is gelijkgetrokken met de racer op de site (geen klok bij meerkeuze, auto 3,08). H1 opnieuw bouwen geeft precies het bestand dat nu online staat.
- Niet getest: een potje rijden in de browser (de testbrowser bevriest op het ingebedde spel, ook bij H1). Het spel zelf laadt zonder fouten en de vragencontrole van het spel geeft geen melding.

## 2026-11-06 · Economie jaar 2 H2: 1-ster oefentoets, begrotingsvragen duidelijker

- **Vraag 7 (Mila)**: "Sportclub" heet nu "Contributie sportclub". Vraag d (lukt het om €25 over te houden?) was te makkelijk en is vervangen door: hoeveel maanden spaart Mila haar overschot voor een telefoon van €148,50 (6 maanden).
- **Vraag 8 (Noa)**: andere weekbedragen (€9,00, €36,00 en €7,50), zodat de maandbedragen niet meer op ,67 uitkomen (€39,00, €156,00 en €32,50). De weekbedragen staan in een eigen tabelletje bij a; bij b staat de maandbegroting met links de inkomsten en rechts de uitgaven, met "antwoord a" op de plekken van de omgerekende bedragen. De vraag naar het kleedgeld is vervallen; het totaal van de inkomsten telt nu voor 2 punten (opgave blijft 8 punten).
- **Toetsen (`bouw-toets.py`)**: een deelvraag kan een eigen tabel hebben (`tabel` bij de deelvraag). Tabellen met vier kolommen passen nu ook op een telefoon (kleinere letter, woorden worden afgebroken).
- **Geen dubbele vragen meer**: de begroting van Noa is weggehaald. Mila heeft al een begroting met totalen en overschot, en het omrekenen van week naar maand zit al in de twee omreken-vragen. De toets heeft nu 15 vragen en 61 punten.
- **Geldfuncties en redenen om te sparen** staan nu bovenin bij de theorie (vraag 5 en 6). Bij geldfuncties kies je eerst bij elke situatie de functie (a) en leg je daarna in eigen woorden uit wat elke functie betekent (b); de open vraag "noem de drie geldfuncties" gaf het antwoord weg, omdat de namen eronder als knoppen stonden.
- **Klein**: geen ".:" meer achter een situatie die met een punt eindigt (in alle online toetsen).
- De Word-versie (`economie/oefentoetsen/oefentoets-h2-1-ster.docx`) heeft nog de oude vragen en volgorde.

## 2026-11-06 · Economie jaar 2 mavo: GL-versie van hoofdstuk 1 in de nieuwe opzet

- **GL-versie H1** (`h.html?p=jaar-2/mavo/kopie-van-hoofdstuk-1`): hoofdstukpagina met vier paragraafkaarten (1.1 Wat wil je kopen?, 1.2 Waarom koop je dat?, 1.3 Sta je sterk als consument?, 1.4 Kom je uit met je geld?) en per paragraaf een leeromgeving met de PowerPoint als klikbare presentatie (`economie/j2h1gl/slides`; de dia "Deze les" van 1.2 is weggelaten), de kernvragen van de oude pagina en de instructiefilms. De oefentoets en de nakijkbladen staan in de groene band "Oefenstof". Gemaakt met `python3 -I economie/bouw-pagina.py j2h1gl`; de foto's zijn die van jaar 3 H1 en H2.
- **Eén hoofdstuk 1 op de jaarpagina**: een hoofdstuk met `van` in `RIJK` (een tweede versie) staat niet als eigen kaart op de jaarpagina en de startpagina. Op de pagina van H1 staat een knop "GL-versie"; de GL-versie heeft een knop terug ("Andere versie").
- **Klein**: in een leeromgeving zonder oefenomgeving gaat de knop onder een film naar de oefenstof.

## 2026-11-05 · Economie: jaarpagina's, alle oude hoofdstukpagina's en jaar 3 mavo H0, H1 en H2 in de nieuwe opzet

- **Jaarpagina** (`jaar.html?j=jaar-3&n=mavo` en de andere jaren): in drie blokken: "Begin hier" (hoofdstuk 0 rekenvaardigheden), de hoofdstukken als genummerde fotokaarten en een groene band "Toetsen en SE's". De keuze van het niveau (`jaar.html?j=jaar-3`) heeft dezelfde opzet.
- **Alle oude hoofdstukpagina's** (uit Google Sites) staan nu in de nieuwe opzet: hero, een balk met de paragrafen, per onderdeel een eigen blok, filmpjes uit Drive als filmkaart en de kop boven het bestand in plaats van ernaast.
- **Jaar 3 mavo H1 "Hoe groot is jouw welvaart?"** en **H2 "Wat voor consument ben jij?"**: hoofdstukpagina met vier paragraafkaarten en per paragraaf een leeromgeving met de PowerPoint als klikbare presentatie (`economie/j3h1/slides`, `economie/j3h2/slides`; dia's over de lesplanning, regels en huiswerk met oude data zijn weggelaten), de kernvragen om af te vinken en de nakijkbladen en Nearpod-lessen. Er is geen lesapp, dus geen oefenomgeving: de oefenstof (opgaven, nakijkbladen, oefentoets) staat in een groene band op de hoofdstukpagina. De kernvragen van H2 stonden niet op de oude pagina en zijn geschreven uit de PowerPoints. Gemaakt met `python3 -I economie/bouw-pagina.py j3h1|j3h2`. Foto's van Unsplash in `economie/img/j3h1` en `j3h2`.
- **Jaar 3 mavo H0 rekenvaardigheden**: een formulepagina met een keuzehulp "Welke formule kies je?" (volgens het schema uit de instructiefilm), een formulekaart met wanneer je elke formule gebruikt en een uitgerekend voorbeeld (procenten, btw, je eigen bedrijf, saldo en week naar maand), de vijf instructiefilms en de oefenstof. Inhoud in `economie/j3h0/data.json`; de formules en voorbeelden zijn opnieuw geschreven en moeten nog door de docent worden nagekeken. De PowerPoint met alle formules staat niet openbaar in Drive en is daarom alleen een link.
- **Startpagina**: de band "Leren en oefenen op één plek" toont nu ook deze drie hoofdstukken.

## 2026-11-05 · Economie: startpagina in de nieuwe opzet

- **Startpagina** (`economie/index.html`): dezelfde opzet als de hoofdstukpagina's: hero op volle breedte (containerhaven), de drie jaren als grote fotokaarten (jaar 2 en 4 gaan meteen naar mavo, jaar 3 eerst naar de keuze van het niveau), een groene band "Leren en oefenen op één plek" met de hoofdstukken die een eigen leeromgeving hebben (uit `RIJK` en `LEEROMG`, dus nieuwe hoofdstukken komen er vanzelf bij) en een slotband naar Geschiedenis. Licht en donker, getest op 375, 820 en desktop.
- **Klein**: de voet van een hoofdstukpagina noemt nu de juiste beeldbron (`beeld` in `RIJK`; H1: Unsplash). Jaar 4 heeft een andere foto, omdat de containerhaven nu de hero is.

## 2026-11-05 · Economie jaar 2 mavo H1 in de nieuwe opzet; oefenomgeving duidelijker

- **H1 "Wat heb je nodig?"** (`h.html?p=jaar-2/mavo/hoofdstuk-1`) heeft nu dezelfde opzet als H2: hoofdstukpagina met vier paragraafkaarten, per paragraaf een leeromgeving (`&par=1.1` … `1.4`) met de PowerPoint als klikbare presentatie (44 dia's met klikstappen in `economie/j2h1/slides/`), de filmpjes en de kernvragen, en een oefenomgeving (`economie/j2h1/oefen.html`, uit de oude lesapp, met Edu-Racer). Foto's van Unsplash in `economie/img/j2h1/`. Voortgang in `h1-app-v1`, zoals in de oude lesapp.
- **Digitale toetsen H1** (`economie/j2h1/toets.html?t=t1|t2`): de twee Word-oefentoetsen (versie A en B, 40 minuten, 45 punten: 15 meerkeuze + 8 opgaven) met de antwoordenbladen van de docent in `economie/j2h1/bron/toetsen.json`. Koppelen en volgorde zijn keuzeknoppen (½ punt per onderdeel), waar/niet waar en uitlegvragen kijkt de AI na (`E2H1`). De Word-versies staan in `economie/oefentoetsen/oefentoets-h1-a.docx` en `-b.docx`.
- **Oefenomgeving H1 en H2**: de tabbladen Overzicht, Oefenlab en Oefentoetsen zijn grote knoppen met een regel uitleg (op het overzicht; daarna compact). Het oefenlab opent met een keuzemenu (Begrippen, Leg uit, Welke formule?, Rekentrainer, Quiz, Games) in plaats van meteen de flashcards; "← Alle oefeningen" gaat terug. De paragraafkaarten op het overzicht hebben dezelfde foto's en kleuren als op de hoofdstukpagina.
- **Bouwen**: `bouw-oefen.py` werkt ook met de oudere lesapp (leerdoelen in PARS, filmpjes alleen in de HTML) en haalt kleuren en kaartfoto's uit `RIJK` in `economie.js`; de teksten van de hoofdstukpagina (kop, rekenen, games) staan per hoofdstuk in `RIJK`. `bouw-toets.py` kent een eigen naam voor deel B (`rek`).

## 2026-11-05 · Economie jaar 2 mavo H2: klikbare PowerPoints, digitale oefentoetsen, oefenomgeving in de stijl van de leeromgeving

- **Leeromgeving** (`h.html?...&par=2.1`): de PowerPoint is nu een presentatie om doorheen te klikken, met de animaties uit de les (dezelfde viewer als boekje 1: klikken, pijltjes, vegen, schermvullend, miniaturen). Dia's en klikstappen in `economie/j2h2/slides/<par>/` (30 dia's, 207 stappen), gemaakt met `tools/dias` uit de PowerPoints van de docent; zonder dia's valt de pagina terug op het Drive-voorbeeld. De begrippen staan niet meer op de pagina (die oefen je in het oefenlab) en de leerdoelen en kernvragen zijn één lijst "Kun jij dit beantwoorden?".
- **Voortgang** telt nu de kernvragen (35 in H2), in de leeromgeving en de oefenomgeving (`S.qs` in `h2v2-app-v1`).
- **Oefenomgeving** (`economie/j2h2/oefen.html`): kop als de paragraafpagina (groot H2, titel, collage), tabbladen als knoppen, grote zwarte koppen zonder witte kaders, kleuren van de site. Tabblad Oefentoetsen zoals bij Geschiedenis: drie digitale toetsen (1-, 2- en 3-ster) met klok en automatisch nakijken, op papier de Word-versies en de PDF-toets uit het boek met nakijkblad.
- **Digitale toetsen** (`economie/j2h2/toets.html?t=t1..t3`, `python3 -I economie/bouw-toets.py j2h2`): de drie Word-toetsen met de nakijkbladen van de docent in `economie/j2h2/bron/toetsen.json` (69, 63 en 59 punten). Bedragen, procenten en keuzes (formule, soort uitgave, geldfunctie, reden om te sparen, ja/nee, overschot/tekort, stijging/daling) kijkt de pagina zelf na; uitlegvragen kijkt de AI na met het antwoordmodel (onderwerp `E2H2`). "Typ welke soort" is bij keuzevragen een keuzeknop geworden. `bouw-toets.py` kan nu ook toetsen zonder meerkeuze; de SE3-toets van jaar 4 werkt als voorheen.
- **Niet gedaan**: "Toets op maat" (de AI maakt zelf een toets) zit er voor jaar 2 niet in: daarvoor moet de Worker onderwerpen voor jaar 2 krijgen.

## 2026-11-05 · Economie jaar 2 mavo H2: leeromgeving per paragraaf en een oefenomgeving in de huisstijl

- **Wat**: de hoofdstukpagina is nu alleen hero, vier paragraafkaarten en een groene band naar de oefenomgeving. Een kaart opent de **leeromgeving** van die paragraaf (`h.html?p=jaar-2/mavo/hoofdstuk-2&par=2.1`): bovenaan de band met kernvragen en beelden, daaronder de PowerPoint, de filmpjes (met "Oefen dit" naar de juiste oefening), de begrippen, de leerdoelen om af te vinken en alle kernvragen. De **oefenomgeving** (`economie/j2h2/oefen.html`) is de oude lesapp met alles erin (begrippen, Leg uit, formules, rekentrainer, quiz, games, oefentoets met klok en nakijkblad, checklist) in de kleuren en letters van de site, plus de drie Word-oefentoetsen. Lesstof en filmpjes zijn daar weggehaald: die staan in de leeromgeving.
- **Voortgang**: beide omgevingen gebruiken dezelfde opslag (`h2v2-app-v1`) als de oude lesapp; afvinken in de leeromgeving telt mee in de oefenomgeving, en bestaande voortgang van leerlingen blijft staan.
- **Code**: `economie/bouw-oefen.py j2h2` maakt `economie/j2h2/data.json` (lesstof per paragraaf) en `economie/j2h2/oefen.html` uit `economie/apps/jaar-2_mavo_hoofdstuk-2.html`; de bron blijft ongewijzigd. Deep links: `oefen.html#lab/reken/<modus>`, `#lab/quiz/<par>`, `#lab/begrippen/<par>`, `#lab/games`, `#toets`. In `economie.js` zijn `RIJK` (alleen nog vormgeving), `hoofdpagina()`, `paragraaf()` en `rijkGedrag()`; de oude banden, de ingebedde lesapp en `toetsen()` zijn vervallen. De lesapps van jaar 2 H3/H4 en jaar 4 H1 hebben dezelfde opbouw: een regel in `CONFIG` en `RIJK` is genoeg om ze om te zetten.
- **Niet gedaan**: de oefenomgeving heeft (net als de oude lesapp) geen donkere modus.

## 2026-11-05 · Economie jaar 2 mavo hoofdstuk 2: pagina op volle breedte, in de opzet van boekje 1

- **Wat**: `economie/h.html?p=jaar-2/mavo/hoofdstuk-2` had nog de Google Sites-opmaak (smalle kolom met kaarten, kleine hero). Nu dezelfde opzet als `boekje-1.html`: vaste nav, hero over het hele scherm met parallax (`begroting.jpg`), vier paragraafkaarten met foto en tilt, per paragraaf een band met kernvragen en een collage van de eigen beelden (om en om), de lesapp in een groene band met golven, de oefentoetsen en een slot. Teksten en aantallen (begrippen, filmpjes) komen uit de lesapp. Werkt in licht en donker en op mobiel.
- **Code**: `RIJK` en `rijk()` in `economie/economie.js` (alleen hoofdstukken met een `RIJK`-regel krijgen deze pagina; alle andere hoofdstukken houden de oude opmaak), stijl onder `body.rijk` in `economie/economie.css`, Fraunces 900 en cursief in `economie/h.html`. De oude galerij (`beelden()`, `.gal`) is vervallen: de beelden staan nu in `RIJK`.
- **Let op**: de Google Sites-tekst van dit hoofdstuk bestond alleen uit de kop en "Jij en je geld"; die staat nu in de hero.

## 2026-10-29 · Klikstappen voor alle PowerPoints: boekje 1 H1 en H3, Economie SE3 (8 paragrafen)

- **Wat**: "volgende" gaat nu bij elke dia eerst door de animatiestappen en dan naar de volgende dia. Boekje 1: H1 (dia 14, 16, 18: 11 stappen), H3 (7 dia's, 41 stappen); H2 heeft geen animaties. Economie SE3: 1.1 (20 dia's, 159 stappen), 1.2 (8, 99), 1.3 (6, 61), 1.4 (5, 49), 2.1 (6, 46), 2.2 (9, 139), 2.3 (9, 126), 2.4 (6, 47). Dia's zonder animatie hebben geen stap-bestanden. Stappen 1280 px, JPG-kwaliteit 0,6; samen ± 45 MB.
- **Economie**: `economie/se3/slides/steps.json` (nieuw) wordt door `economie/bouw-eco.py` als `STEPS` in `economie/se3/app.html` gezet; de viewer is dezelfde als in boekje 1.
- **Gereedschap**: `tools/dias/stappen.py` slaat verborgen dia's over (zoals PowerPoint bij PDF-export) en geeft SmartArt-dia's eigen diagram-onderdelen per stap. Regel vastgelegd in `tools/dias/README.md` en `docs/OVERDRACHT.md`: elke nieuwe PowerPoint krijgt altijd klikstappen.

## 2026-10-29 · Interactieve kijkplaten voor boekje 2 (H1 en H2)

- **Wat**: alle 15 plaatjes van boekje 2 hoofdstuk 1 en 2 hebben bolletjes (3 of 4 per plaat; H4 deelt `demonstratie` en `loket`). Klik op een bolletje: inzoomen, de rest vaag (geblurde basis plus scherpe kopie met `clip-path`; geen blur-animatie bij `prefers-reduced-motion`), tekst naast het plaatje (vanaf 1000 px breed; daaronder eronder), een vraag met invulvak en *Kijk na met AI* (`GV_NK.check`, lesstofsleutel `hk:"SZ"`), en een blokje *Kijk verder* met Schooltv-films (`GALERIJ_FILMS`). Is de AI niet bereikbaar, dan staan de nakijkpunten onder *Dit hadden we gezocht*. Antwoorden blijven per bolletje bewaard binnen de sessie; een AI-nakijking geeft een extra vinkje.
- **Code**: `mountGal` in `app.html` (nieuwe optionele velden `hk`, `punten`, `films`; Geschiedenis boekje 1 werkt ongewijzigd). Ook gerepareerd: bij wisselen van hoofdstuk bleven oude klik-handlers hangen (consolefout).
- **Data**: `data/galerij.js` (uitleg bovenin over een nieuw plaatje toevoegen). Boekje 2 opnieuw gebouwd met `python3 -I boekje-2/bouw.py`.
- **Nog open**: H3 (1 plaatje, `wederopbouw.jpg`) heeft nog geen bolletjes; vragen en nakijkpunten wachten op controle door de docent.

## 2026-10-28 · Voortgangscode (besluit 3)

- **Wat**: knop *Mijn voortgangscode* in het tabblad Start van `app.html` en `boekje-2/app.html` (boekje 2 via `bouw.py`, `var BOEKJE`). De code bevat boekje, datum, per hoofdstuk beheerst/totaal, een bitmap van de aangevinkte vragen en een controlesom van 2 tekens, bv. `GS1-261028-2.20-1.18-0.19-1.20-12G70GVEK92RYB5S-VO` (boekje 1: ca. 50 tekens, boekje 2: ca. 45). Geen naam of andere persoonsgegevens, niets naar een server. Kopieerknop met terugval (geselecteerde tekst). *Code terugzetten* met bevestigingsstap in de pagina. Uitleg *Wat zit er in mijn code?*.
- **Docent**: `tools/voortgang-lezen.html` (lokaal, niet gelinkt; zie README, Kwaliteitscontrole) leest codes (één per regel), controleert de controlesom, toont per code de vragen en een samenvatting per vraag. `node tools/voortgang-test.js` test bouwen en lezen, inclusief typefouten.
- **Getest**: 375, 820 en 1280 px, geen horizontaal scrollen of consolefouten; `vragencheck`, `linkcheck`, `a11ycheck` geen fouten.

## 2026-10-28 · Economie: lettertype-stylesheet blokkeert het tonen niet meer

- **Wat**: de Google Fonts-link op 13 Economie-pagina's (`economie/index.html`, `jaar.html`, `h.html`, `se3/app.html`, `se3/toets.html` en 8 lesapps in `economie/apps/`) laadt nu zonder blokkade (`media="print" onload="this.media='all'"` plus `<noscript>`), zoals de kaft en de Geschiedenis-pagina's in 3756ebe en 9d72cec. Geen styling of inhoud gewijzigd; de generatoren (`bouw-eco.py`, `bouw-toets.py`) zetten deze link niet, dus daar is niets aangepast.
- **Getest**: `vragencheck`, `linkcheck` en `a11ycheck` geen fouten; `economie/index.html` lokaal: Fraunces en Inter laden, geen consolefouten.

## 2026-10-28 · Doe-boek H1 en H2 van boekje 2 online

- **Wat**: `boekje-2/doeboek.html?h=1` (*Arm in de 19e eeuw*, 51 vragen) en `?h=2` (*Crisis, ellende en schaamte*, 53 vragen), zoals `doeboek.html` voor H4 maar datagestuurd: de vragen staan in `boekje-2/data/doeboek-h1.js` en `-h2.js`. Elk doe-boek heeft 7 tabs (Start, vijf blokken, Afsluiting) met voortgang per blok; antwoorden alleen in localStorage; knop "Kopieer mijn antwoorden" en "Wis mijn antwoorden". `doeboek.html` (H4) is niet gewijzigd.
- **Typen**: meerkeuze, meerkeuze met meerdere goed, juist/onjuist (ook met andere letters: CL/JL/CO/SD en AP/PA), combinatie, volgorde, ketting, Wie ben ik?, invulvelden met getal- of woordcontrole (met marge, zoals het antwoordenblad die geeft), tabellen (ook met goed/slecht-keuze), open vragen, doelen en zelfcheck (cijfers). Automatisch nagekeken met de antwoorden uit het antwoordenblad; open vragen met de AI-nakijker (Claude Haiku via de Worker, hoofdstuk `SZ`, zonder naam of klas): de modelantwoorden staan als nakijkpunten (`p`) in de datafiles en gaan alleen mee als de leerling om feedback vraagt. Staat de Worker uit, dan zegt de pagina dat. Bij dagboek- en exit-tickets telt de pagina live de woorden uit de woordbank en het aantal zinnen.
- **Beelden**: 14 beelden in `boekje-2/img/doeboek/` (≤ 150 KB): AI-illustraties van de docent (met label), de spotprent van Albert Hahn sr. (1903), de affiche van 1 mei 1892, de krant van 24 oktober 1929 en twee Dow Jones-grafieken. Foto's met onduidelijke rechten (8 stuks) zijn een kader "Deze afbeelding staat op dia N van de PowerPoint".
- **Bereikbaar via**: tab Oefenmateriaal in `boekje-2/app.html` (twee tegels, gebouwd door `boekje-2/bouw.py`, vervangt de weggelaten H4-tegel) en een kaart op `boekje-2/index.html`. `app.html#oefen` opent nu die tab (boekje 1 en 2).
- **Controle**: `tools/vragencheck.py` herkent nu ook `{o:[…], m:[…]}` (meerdere goed): 4 opties en lengte tellen mee; "juiste = langste" geldt daar niet. H1: 11 meerkeuzevragen, H2: 10; geen overtredingen, juiste antwoord nergens het langste. Getest op 375, 820 en 1280 px (licht en donker), toetsenbord (focus blijft staan na een keuze), voortgang na herladen, één echte AI-aanroep.

## 2026-10-28 · Boekje 2: de goede PowerPoints (H1: 44 dia's, H2: 35 dia's) vervangen de eerdere

- **Vervangen**: `slides/SZ1` (44 dia's + 173 klikstappen) en `slides/SZ2` (35 dia's + 149 klikstappen) komen uit "Sociale kwestie H1 - interactief" en "Hoofdstuk 2 - Crisis ellende en schaamte"; de oude dia's zijn weg. Afbeeldingen 1280 px, JPG-kwaliteit 0,6: samen ± 36 MB (grootste 219 KB). `DECK2`/`STEPS2` in `presenteer.html`, `boekje-2/app.html` opnieuw gebouwd; boekje 1 ongewijzigd.
- **H1 dia 29 t/m 35 waren verborgen** in de pptx (bereikbaar via de klikbare spotprent op dia 28); ze staan nu gewoon in de volgorde. De knoppen "Terug naar de 4 stromingen" (dia 38-41), "Verder" (dia 37), de klik-op-spotprent (dia 28) en de filmknop/canonclip (H2 dia 27, 28) werken op de site niet als knop: het zijn plaatjes.
- **`stappen.py`**: effecten die zonder klik meteen starten (H2 dia 1, 17-20, 24, 28, 29) horen nu bij stap 0; kliks zonder zichtbaar effect (nadruk) tellen niet meer als stap.
- **Doe-boeken H1/H2**: dia-nummers (`d:`, bijschriften, "Hoort bij dia ...") omgezet naar de nieuwe nummering; vraaginhoud niet aangepast. H2 vraag 47-49: de nieuwe grafiek loopt tot 1970, het doe-boek noemt 1955.
- **Aandachtspunten (inhoud niet aangepast)**: H1 dia 13 ("Bron invoegen", "(zie blauwdruk)"), dia 11 heet "Gevaarlijk en zwaar werk" maar gaat over het platteland (zelfde titel als dia 13), dia 8-9 typefouten in het Jacob-verhaal; H1 dia 2 en 4 nieuws: NOS, Hart van Nederland, Omroep Brabant, BNR, FNV, CBS; H1 dia 3 Voedselbanken Nederland jaarverslag; H2 dia 2 doelen zijn voorgesteld (staat in de notities); H2 dia 29-35 nieuwe grafiek zonder bronvermelding; lange bronteksten H1 dia 8, 9, 14, H2 dia 3, 4, 14, 15, 21-23; foto's/AI-beelden: rechten controleren.
- **Getest**: lokale server, app Lesstof H1 en H2 en presenteer H1 alle stappen vooruit en terug, geen consolefouten; 375 px (app) en 820 px (presenteer H1). Niet getest: presenteer H2, 1280 px, boekje 1 handmatig.

## 2026-10-28 · Boekje 2: dia's van hoofdstuk 1 en 2 op de site

- **Wat je ziet**: in `boekje-2/app.html`, tab Lesstof, staan bij hoofdstuk 1 (*Armenzorg en de sociale kwestie*, 25 dia's) en hoofdstuk 2 (*Crisis, ellende en schaamte*, 24 dia's) nu de dia's van je eigen PowerPoints in dezelfde viewer als boekje 1 (pijlen, toetsenbord, vegen, miniaturen, schermvullend, "Presenteer"). Hoofdstuk 3 en 4 tonen nog "De PowerPoint van dit hoofdstuk volgt". Het knopje Download PowerPoint blijft weg. Presenteren in de klas: `presenteer.html?b=2&h=H1` en `?b=2&h=H2`; de terugknop gaat naar de Lesstof van dat hoofdstuk.
- **Hoe**: PowerPoint → PDF → JPG volgens `tools/dias/README.md` (1600 px breed). Geen -9074 deze keer: beide bestanden openden direct onder een nieuwe naam. Dia's in `slides/SZ1/` (6,5 MB, grootste 0,5 MB) en `slides/SZ2/` (4,3 MB, grootste 0,4 MB), samen 10,8 MB. De originelen staan niet in de repo.
- **Klikstappen**: H1 dia 25 ("Sociale wetten") heeft 11 klikken (tekst per alinea, de foto, het groene vak); `slides/SZ1/25-0.jpg` t/m `25-10.jpg`, 0,7 MB. Voor het eerst met een echte export gecontroleerd dat het per-alinea-verschijnen klopt. Let op: bij klik 10 komt het groene vak met de tekst over Schimmelpenninck en Borghesius en verdwijnt de foto, en die foto komt daarna niet terug. Daarom is `25.jpg` de eindstand van de presentatie (groen vak zonder foto) en niet de gewone export (met foto). `tools/dias/stappen.py` doet dat nu zelf als een vorm bij een exit-effect verdwijnt (extra pagina `[dia, -1]`).
- **Koppeling**: hoofdstuk-id's zijn in beide boekjes H1..H4. `bouw.py` zet in `boekje-2/app.html` het pad op `../slides/SZ<n>/`, de presenteerlink op `?b=2` en een eigen opslagsleutel `deck2-` (anders zou "waar was ik" van boekje 1 en 2 door elkaar lopen). Aantallen en klikstappen staan in `presenteer.html` (`DECK2`, `STEPS2`), `bouw.py` neemt ze daar over. `app.html` van boekje 1 is niet aangeraakt; `slides/H1..H4` en `presenteer.html?h=…` werken als eerst.
- **Smal scherm (alleen boekje 2)**: de balk onder de dia (teller, voortgang, Schermvullend, Presenteer) liep op 375 px 6 px buiten de viewer en de voortgangsbalk verdween; in boekje 2 breekt de balk nu onder 480 px in twee rijen. In boekje 1 (`app.html`) is dat nog zo; zelfde regel past daar ook (`@media (max-width:480px){.deck-bar{flex-wrap:wrap}.deck-prog{flex:1 1 40%}}`).
- **Getest** (lokale server, 375, 820 en 1280 px): Lesstof H1, H2 (alle dia's en alle 11 stappen vooruit en terug, miniaturen, onthouden positie), H3 en H4 (melding), presenteer.html voor boekje 2 en boekje 1, boekje 1 `app.html#H1`; geen consolefouten, geen horizontaal scrollen, geen kapotte beelden. Echt schermvullend kon niet in het ingebouwde browservenster (de host weigert het; de code is niet gewijzigd). `vragencheck`, `linkcheck`, `a11ycheck` schoon.
- **Open voor de docent (nakijken in je eigen PowerPoints)**: 
  - *Werkaantekeningen in de dia's* (tekst aan een assistent, geen lesinhoud; leerlingen zien die op de site): H1 dia 2, 3, 9, 10, 12, 13, 15 ("Help mij"), 16, 18, 19; H2 dia 6, 8, 11, 14, 15, 16, 20, 22, 23, 24. Pas ze aan in je PowerPoint, geef me de nieuwe versie en ik zet de dia's opnieuw neer, of zeg welke dia's weg moeten (dan loopt de nummering door; dat is een kleine aanpassing).
  - *Onvolledig*: H2 dia 2 ("Doelen") heeft geen doeltekst in het bronbestand. Op H2 dia 7, 8, 11, 15 en 24 ligt een afbeelding over de tekst (staat zo in je pptx), op H1 dia 13 ook; H1 dia 16 en H2 dia 23 hebben bijna onleesbaar kleine tekst.
  - *Bronnen*: lange bronteksten op H1 dia 7 en 11 en H2 dia 3, 10, 17, 18 en 19 (Aldert Bakker, Jan Boerma, Abel Zijlstra): komen die uit een uitgave van de uitgever, dan wil je ze misschien weglaten (de repo is openbaar; besluit 1 gaat over je eigen PowerPoints). Logo's van de uitgever heb ik niet gezien.
  - *Beelden*: H1 dia 7, 17 en 20 t/m 23 en H2 dia 8, 11, 12 (klein) en 16 lijken AI-beelden; H1 dia 4, 9, 10, 18 en 19 en H2 dia 4, 5, 7, 12 en 20 (Colijn) zijn historische foto's, affiches of een krant. Controleer rechten en bronvermelding, ook voor de grafieken op H2 dia 5 en 24.

## 2026-10-28 · controle van de Geschiedenis-kant (kaft, jaartallen, quiz, tijdlijn, Schat het eerst)

Getest in de browser op 375, 820 en 1280 px, licht en donker en met `prefers-reduced-motion`, ook met een headless Chrome (aanraken, toetsenbord, 132 paginacombinaties zonder horizontaal scrollen, kapotte beelden of ontbrekende alt-teksten). Gerepareerd:

- **Lettertype blokkeerde de pagina** (`index.html` en alle Geschiedenis-pagina's, niet de dia-viewer en niet `economie/`): de stylesheet van fonts.googleapis.com stond blokkerend in de kop. Is die host traag of geblokkeerd (schoolfilter), dan bleef de pagina leeg en liep het script dat de titel van de kaft opbouwt niet; gemeten: na 42 seconden nog steeds niets. Nu laadt het lettertype ernaast (`media="print" onload`, met `noscript`-terugval) en staat de kaft direct. Het "pas na ± 10 seconden" uit het testvenster van de vorige sessie was geen echte vertraging: in een venster dat niets tekent start de animatieklok pas bij de eerste weergave. Gemeten op de live site: eerste tekening na 0,5 s, titel klaar na ± 2,1 s, panelen na ± 2,7 s (de bedoelde intro).
- **Jaartallen op de kaft** (lopende band) kwamen niet uit de lesstof. Vervangen door gebeurtenissen die in de repo staan: 1769 stoommachine → **1778 stoommachine** (tijdlijn: 1769 is het waterframe van Arkwright, de eerste stoommachine in een katoenspinnerij is 1778); 1839 eerste trein (staat nergens in de lesstof) → **1874 Kinderwetje**; 1889 Arbeidswet (botst met de lesstof: Arbeidswet = 1919) → **1901 Leerplichtwet**; 1901 Leerplichtwet → **1919 Arbeidswet**; 1947 Noodwet Drees → **1947 Noodwet Ouderdomsvoorziening** (zo heet de wet in boekje 2); 1957 AOW ongewijzigd. De strook is bij reduced-motion niet meer een (met Tab bereikbaar) schuifvak.
- **Quiz**: de knop zei "Start 10 vragen" ook als de keuze er maar 9 had (Hoofdstuk 3 + Uitdaging); noemt nu het echte aantal (`app.html`, boekje 2 opnieuw gebouwd).
- **Tijdlijn boekje 1**: bij toetsenbordgebruik (Tab) kon het beeld van een andere gebeurtenis dan die met focus blijven staan; de gebeurtenis met focus gaat nu naar het midden van het scherm zodat beeld en focus kloppen.
- **Schat het eerst**: na "Dit is mijn schatting" werd de schuif uitgezet en raakte een toetsenbordgebruiker de focus kwijt; de focus gaat nu naar de knop.
- **Goed bevonden, niets aan gedaan**: filmvragen (film verspringt niet op 375 en 820 px), toets op maat (4 vakjes met 8 onderwerpen, Alles/Niets/Wat ik nog niet beheers, telling; de Worker krijgt de juiste ouder-nummers 0-14, ook met oude opgeslagen voortgang), quiz-niveaus (84 Basis + 46 Uitdaging = 130), vragenlijst met voortgangsring blijft na herladen staan, Oefenlab opent leeg (`#lab`, `#H3-lab`), racer (geen klok, 100 punten per goed antwoord, geen consolefouten), `linkcheck --extern` (17 externe links), `vragencheck`, `a11ycheck`.
- **Open voor de docent**: (1) de dia over 1935 zegt "640.000 mensen, 25% van de bevolking"; Schat het eerst vraagt naar "van elke 100 mensen die konden werken": 640.000 is geen kwart van de bevolking, controleer de dia. (2) Beelden uit Google Drive (`lh3.googleusercontent.com`) werden in een headless test soms geblokkeerd (waarschijnlijk throttling door Google); die blijven kwetsbaar. (3) Er is geen favicon (404 in de console op elke pagina). (4) De tab "Flash cards" in het Oefenlab heeft als enige geen icoontje.

## 2026-10-28 · Dia-animaties als klikstappen (proef: boekje 1 H4)

- **Wat je ziet**: in de dia-viewer (`app.html`, tab Lesstof) en in `presenteer.html` gaat "volgende" (pijl, klik, spatie, swipe) eerst door de animatiestappen van een dia en pas daarna naar de volgende dia, zoals in PowerPoint. Terug gaat andersom. Elke stap wisselt met een zachte fade (bij "minder beweging" direct). De teller toont dia's (`10 / 44`), niet stappen. Dia's zonder animatie werken als eerder.
- **H4**: alle 44 dia's, 162 stappen (`slides/H4/NN-S.jpg`, 1280 px breed, 18 MB samen, gemiddeld 113 KB, grootste 215 KB). Afbeeldingen laden lui: alleen de huidige en de eerstvolgende stap. De vlieg-/groei-beweging zelf zit er niet in.
- **Gemaakt met** `tools/dias/stappen.py` (leest de animatie-XML van de pptx, maakt per stap een kopie met de nog niet getoonde vormen verborgen; PowerPoint exporteert die naar PDF; `pdf2jpg.swift` kreeg een optionele kwaliteit). Werkwijze in `tools/dias/README.md`. Gegevens: `STEPS` naast `DECK` in `app.html` en `presenteer.html`.
- **Nog niet**: H1 (11 stappen) en H3 (41), Economie-dia's (`economie/se3/app.html` heeft een eigen kopie van de viewer; die krijgt de stappen bij de eerstvolgende `bouw-eco.py`).

## 2026-10-28 · Interactieve plaatjes bij de lesstof (eerst: huisnijverheid)

- **Lesstof-tab** (`app.html`, boekje 1 en 2): de plaatjes-galerij is nu één groot plaatje met klikbare bolletjes, de andere plaatjes staan als kleine keuzeknoppen eronder. Tik op een bolletje: het beeld zoomt in, een spotlight licht het detail uit en de uitleg komt eronder, met een vraag om over na te denken. Bekeken bolletjes krijgen een vinkje, bovenin staat "1 van 4 ontdekt", en daarna volgt een slotvraag en de knop naar het volgende plaatje. Ook te bedienen met een lijst, toetsenbord (Esc = hele plaat) en screenreader; bij `prefers-reduced-motion` geen zoom en geen pulserende bolletjes.
- **Huisnijverheid** (H1): lokale kopie van het plaatje uit de PowerPoint (H1 dia 6) in `img/galerij/huisnijverheid.jpg` (144 KB), 4 bolletjes in `data/galerij.js`. Teksten alleen uit dia 6 en dia 9; waar de lesstof niets zegt staat een vraag. Andere plaatjes (nog van Drive) werken met een lege lijst bolletjes als grote weergave; hoe je ze vult staat bovenin `data/galerij.js`.
- `THUMB` en `VIEW` in `app.html` kennen nu lokale paden zelf; `boekje-2/bouw.py` hoeft ze niet meer te patchen.

## 2026-10-20 · Economie SE3: verbeteringen na jouw notities

- **Economie-pagina**: de EDU-Racer staat niet meer op de pagina SE3 H1, H2 (staat nu als tegel bij Games in de leeromgeving); onder de kaart "Open de leeromgeving" staat een kopje Lesstof.
- **Leeromgeving** (`bouw-eco.py`): de paragraafkaarten staan op het tabblad Lesstof in plaats van op Start; de rekentrainer toont geen formule meer bij de opgave (alleen in de uitleg); flash cards hebben een schakelaar Begrip → omschrijving / omschrijving → begrip.
- **Quiz**: eigen niveau-indeling voor Economie (`bron/niveau-eco.py`), 40 nieuwe vragen op Uitdaging uit de lesstof (179 vragen: 90 Basis, 89 Uitdaging), 9 vragen herschreven waar het juiste antwoord merkbaar het langste was.
- **Oefentoetsen digitaal**: `economie/se3/toets.html?t=t1..t4` (gebouwd met `economie/bouw-toets.py` uit `bron/toetsen.json`): klok, meerkeuze, rekenopgaven nagekeken tegen het nakijkblad, open vragen nagekeken door de AI (`vak:"economie"`). Opties van 6 meerkeuzevragen zijn gelijk getrokken in lengte (op verzoek).
- **Toets op maat**: 24 onderwerpen (3 per paragraaf, uit de leerdoelen, `bron/onderwerpen.json`) in plaats van 8. Worker aangepast en gedeployd (kent de 24 onderwerpen; controleronde keurt vragen af waarvan de getallen niet kloppen). Opgeslagen keuze van een leerling met de oude 8 onderwerpen wordt anders gelezen.

# Changelog

## 2026-10-28 · bronnen bij de vragen (boekje 2)

- Uit het document "alle extra bronnen" zijn de afbeeldingen en bronteksten bij de juiste plek gezet (`boekje-2/img/bronnen/`, 10 JPG's, 1,8 MB). **Examentraining**: bron 1 (leegstaand bankgebouw) bij vraag 2, bron 4 (protestbord) bij vraag 9, bron 6 (advertentie) bij vraag 11; de bronnen 2, 3 en 5 stonden er al als tekst. **Onderzoek**: de foto's bij Demonstreren (1916 en Klimaatmars 2021), Epidemieën (geen riolering rond 1900, coronavirus 2022) en Werkverschaffing (1934, mantelzorg 2016, bron 49 bijstandsuitkeringen per gemeente en bron 50 huisbezoek-tekst van de gemeente Utrecht).
- De afbeeldingen komen uit het uitgeversmateriaal van de docent; plaatsing op de openbare site is op zijn verzoek (rechten bij de docent). De tijdlijn-afbeelding uit het document is niet gebruikt (de site heeft een eigen tijdlijn). Bron 49 en 50 staan bij de opdracht Werkverschaffing omdat ze over de bijstand gaan; in het document staan ze zonder vraag.

## 2026-10-20 · Economie jaar 4 SE3 (H1, H2): volledige leeromgeving

- Nieuwe pagina `economie/se3/app.html`, gebouwd met `python3 -I economie/bouw-eco.py se3` uit `app.html` (boekje 1) en de inhoud van de oude lesapp (`economie/se3/bron/`). Dezelfde opmaak en tabs als boekje 1, de dia's van de 8 PowerPoints (`economie/se3/slides/`), 174 oefenvragen, begrippen, leerdoelen, formule- en rekenlab, sorteergames, 4 toetsversies als kaarten en de toets op maat met AI (Worker, `vak:"eco4"`, 8 paragrafen). Plan en modelkeuze: `docs/PLAN-ECONOMIE-SE3.md`.
- `economie/h.html?p=jaar-4/se-h1-h2-h8` heeft een kaart "Open de leeromgeving" (alleen zichtbaar als de pagina bestaat). De oude SE3-app staat niet meer op die pagina; de EDU-Racer wel.
- Worker: de controleronde is bijgesteld (minder streng, harde fout pas onder 3 goede vragen). Getest: eco4 [0,5] 8 meerkeuze + 2 open in 22 s, ingeleverd en nagekeken. **Nog open:** een verzonnen getal in een goed antwoord kan nog doorkomen (gezien bij een vraag over 5% loonstijging); "Leg uit" gebruikt voor Economie nog alleen de lokale woordcontrole; andere Economie-hoofdstukken kunnen nu met een nieuwe `data.json` en een CONFIG-regel in `bouw-eco.py` worden gebouwd.

## 2026-10-20 · Economie jaar 4 SE3: leeromgeving gebouwd met `economie/bouw-eco.py`

- `python3 -I economie/bouw-eco.py se3` bouwt `economie/se3/app.html` uit de huidige `app.html` plus `economie/se3/bron/` (data, formule- en rekenlab): zelfde tabs en opmaak, met formule- en rekenlab, 8 paragrafen, dia's uit `slides/deck.json` (anders Drive-voorbeeld), 4 toetsversies met Toets en Nakijkblad, toets op maat voor 8 paragrafen (`vak:"eco4"`, nakijken met `vak:"economie"`). Nieuw hoofdstuk = nieuwe `bron/data.json` en een regel in `CONFIG`. `nakijker.js` stuurt een optionele `vak` mee (Geschiedenis ongewijzigd). `lab-html.html` is hernoemd naar `lab-html.inc` (een fragment, zodat `a11ycheck.py` het niet als pagina telt).

## 2026-10-19 · toets op maat: 32 onderwerpen in vier inklapblokken (`app.html`, boekje 1)

- De onderwerpen staan nu per hoofdstuk (H1 t/m H4) in een inklapvakje (`<details>`, met toetsenbord te openen; dicht bij het openen, de stand blijft bij kiezen) met 8 onderwerpen per hoofdstuk, 32 in totaal (was 15 in één lijst). Per vakje staat hoeveel er gekozen zijn (bv. 2/8). Alle onderwerpen komen uit de leerdoelen en paragrafen van dat hoofdstuk (array `MT`, geen nieuwe inhoud). "Wat ik nog niet beheers", "Alles", "Niets", het aantal meerkeuzevragen en de werking ("Vink af als beheerst", uitslag, opnieuw proberen) zijn gelijk. De keuze wordt bewaard onder een nieuwe sleutel (`maatSel2`); de oude keuze (`maatSel`) wordt niet meer gebruikt.
- **Worker niet aangepast**: die kent nog 15 onderwerpen (nummers 0-14). Elk nieuw onderwerp stuurt daarom het nummer van zijn "ouder" mee (`MT[i][2]`, zonder dubbelen); oude id's werken en de regels voor de gegenereerde meerkeuze zijn ongewijzigd. Gevolg: kies je één nieuw onderwerp, dan gaat de toets over het hele oude onderwerp. Voor vragen op maat per nieuw onderwerp moet de Worker de 32 onderwerpen kennen: zie de notitie `worker-wijziging-toets-op-maat.md` (bij de sessienotities). Dat is een apart project en wacht op goedkeuring van de docent.

## 2026-10-19 · quiz met twee niveaus (Basis / Uitdaging)

- De leerling kiest vóór de start **Alles / Basis / Uitdaging**, naast de bestaande hoofdstukkeuze (`app.html`, ook boekje 2). Onder de keuze staat een korte uitleg en het aantal vragen in de selectie.
- **Indeling**: alleen op de vraagtekst (`tools/niveau.py`), geen vraag of antwoord is veranderd. Basis = kennen/herkennen (wat is, wie, welk jaar, hoeveel); Uitdaging = vragen met waarom, oorzaken, verschil/overeenkomst, een bron duiden. Het niveau staat als losse tekenreeks `BANKLV` (B/U, zelfde volgorde als `BANK`), zodat de bank-structuur voor `vragencheck.py` en `vragen-export.py` ongewijzigd is. Boekje 2 wordt in `bouw.py` met dezelfde regel ingedeeld. Alle indelingen staan in de notitie `niveaus-voorbeelden.txt` (bij de sessienotities).

## 2026-10-19 · Oefenlab opent leeg + leerdoelen en "Kun jij dit beantwoorden?" samengevoegd (`app.html`)

- **Oefenlab** toont bij het openen alleen de rij knoppen (Flash cards, Leg uit, Tijdlijn, Oorzaak & gevolg, Quiz, Games) en de regel "Kies hierboven wat je wilt oefenen." De inhoud verschijnt na een klik. Deep links (`#lab`, `#H3-lab`) openen het tabblad leeg; de "Oefen →"-knoppen, "Oefen begrippen" en de stappen op Start openen direct hun onderdeel.
- **Eén vragenlijst per paragraaf**: het blok "Leerdoelen" (77 'Ik kan …'-doelen) en het blok "Kun jij dit beantwoorden?" (39 losse vragen) zijn samengevoegd tot één lijst "Kun jij dit beantwoorden?" met een vinkje per vraag en een voortgangsbalk. Elk leerdoel is een vraag geworden (zelfde betekenis); de interne id's (`S.goals`, `H1-0` …) en de localStorage-sleutels zijn ongewijzigd, dus opgeslagen voortgang blijft staan. De oude 39 losse vragen zijn uit de weergave (de data `PARS[].q` en `S.qs` blijven). De ring en de tellers zeggen nu "x van 77 vragen". Boekje 2 (52 doelen) is op dezelfde manier omgezet in `boekje-2/data-bron.py`. Er bestaat nog geen voortgangscode (besluit 3), dus daar breekt niets.

## 2026-10-19 · Racer: geen klok meer bij meerkeuzevragen, auto 10% sneller

- **Geen klok bij meerkeuze** in de Racers: de quizvragen hebben geen tijdbalk, geen "Te laat!" en geen tijdbonus meer (100 punten per goed antwoord, voorheen 100 + tot 50 bonus). Bij **Vallende blokken** vallen de blokken niet meer; ze blijven staan (ook zonder tijdbonus). Geldt voor `racer.html` en de Economie EDU-Racers (`jaar-2_mavo_hoofdstuk-1.html`, `jaar-4_se-h1-h2-h8_1.html`). Toetsklok in `toets.html` blijft.
- **Rijsnelheid**: `BASIS_SNELHEID` (het gewone rijden met ontwijken) is in `racer.html` al 3,08; de Economie-racers staan nu ook op 3,08 (was 2,8). Poortenrace ongewijzigd.

## 2026-10-19 · leeromgeving boekje 1 opgeruimd (tabs, games, oefentoetsen, menu)

- **3D-arbeiderswoning verwijderd van de site**: `3d-arbeiderswoning.html` is weg, samen met de verwijzing in de startpagina (tekstlabel "3D-woning" bij H3), de regel in `README.md` en de dode CSS (`.house`, `@keyframes float`) in `boekje-1.html`. Lesstof-tekst over arbeiderswoningen en `economie/` zijn niet aangeraakt.
- **Tijdlijn boekje 1: bij elk jaartal een beeld** (`boekje-1.html#tijdlijn`, beelden in `img/tijdlijn/`): breed scherm = vast beeld rechts (sticky), telefoon en iPad staand = beeld boven de tijdlijn. Het beeld wisselt zacht (opacity/transform, geen animatie bij `prefers-reduced-motion`) bij de gebeurtenis in het midden van het scherm; ook met Tab of tikken. 13 van 16 jaartallen hebben een beeld; 1871 (Jurgens), 1891 (Philips) en 2008 (wereldcrisis) hebben er geen (niets passends in repo of dia's), daar staat het jaartal groot. Beelden uit `img/` en de pptx's van de docent (`materiaal/`), verkleind tot ≤ 150 KB, met bronregel eronder. De tijdlijn loopt nu links met de lijn links, niet meer afwisselend.
- **'In cijfers' vervangen door 'Schat het eerst'** (`boekje-1.html#cijfers`, nieuw: `boekje1-schat.js`, `boekje1-schat.css`): zes schatvragen uit de lesstof (draden per Spinning Jenny, Engelsen 1850, werkloosheid 1935, mensen zonder huis 1945, trekpaarden 1970, prijs van een tv in 1963). De leerling schuift naar een schatting, ziet dan de echte waarde in een vakjesveld, de uitleg uit het hoofdstuk en een beeld, en krijgt aan het eind een score met overzicht. Werkt met aanraken, toetsenbord (schuifbalk, Enter) en schermlezer; alle getallen staan ook als lijst onder 'Liever alleen de getallen lezen?'. Niets wordt opgeslagen. Getallen uit de dia's H1–H4 en `app.html`; de 640.000 werklozen heet 'een kwart' (dia's: 25% van de bevolking, `app.html`: van de mannen die konden werken: zie verslag).
- **Nieuw tabblad "Oefenmateriaal"** (`app.html`, ook in boekje 2): spotprent-analyse, AI-nakijker en Doe-boek H4 staan daar (verplaatst uit de Games), plus de lijst "Meer oefenmateriaal" (filmvragen, recherchebord, Schooltv; was onderaan Oefentoetsen). Boekje 2 toont alleen de spotprent-tegel en de lijst.
- **Games**: alle tegels hebben nu dezelfde stijl (crème kaart, bosgroene titel, groene chip). Het scroll-verhaal (`verhaal.html`) is terug als tegel bij Games (boekje 1; niet in boekje 2).
- **Oefentoetsen-tab**: de oude weergave met ingesloten PDF, klok, nakijkblad en cijfer-invulveld is weg (code en CSS-onderdelen van de klok blijven als dode stijlregels staan). Er staat één blok met de drie digitale toetsen (`toets.html?t=t1/t2/t3`); de PDF-versies staan als kleine link eronder. "Maak je eigen oefentoets" staat nu onder de vaste toetsen (zelfde code en id's, alleen verplaatst). Elke toets komt één keer voor.
- **Checklist** "Dit moet je kunnen voor de toets" is verborgen (`hidden`, data blijft; de toets op maat gebruikt die lijst nog voor de onderwerpen). De ring telt daardoor alleen de leerdoelen ("x van 77 leerdoelen"). Een voortgangscode (besluit 3) is nog niet gebouwd, dus daar is niets gebroken.
- **Menu** `boekje-1.html`: logo (kaft) · Geschiedenis · Boekje 1 · Boekje 2 · Leeromgeving; op de telefoon een monogram "MB" zodat alles op één regel past. `boekje-2/index.html`: "Jaar 3" werd "Geschiedenis".
- Tabbalk in de leeromgeving: zes tabs passen op een rij (op 561–900 px zonder icoontjes).
- `boekje-2/bouw.py` aangepast aan de nieuwe toets-opzet.

## 2026-10-19 · film blijft in beeld bij de filmvragen + vragencontrole voor de docent

- **Filmvragen** (`filmvragen.html`): de film blijft nu zichtbaar terwijl je de vragen invult. Vanaf 820 px breed staat de film links (blijft staan) en scrollen de vragen rechts. Op een telefoon staat een compacte film vastgeplakt bovenin, met de knop "Film groter / kleiner". De Drive-embed is ongewijzigd; antwoorden, "Toon antwoord" en kopiëren werken als eerst.
- **Vragencontrole** (nieuw, alleen lokaal: `tools/vragen-controle.html`, niet gelinkt vanaf de site): alle 1788 meerkeuzevragen met juiste antwoord, lengtes, bron en vlaggen van `vragencheck.py`; filters; knoppen Goed / Fout / Twijfel (alleen in de browser bewaard) en "Exporteer mijn oordelen". Data maak je met `tools/vragen-export.py` (`tools/vragen-data.js`). Uitleg in `README.md`.

## 2026-10-19 · kleine aanpassingen na de leeromgeving-check

- **Startpagina boekje 1** (`boekje-1.html`): de blokken "Race door de industriële samenleving" (met de losse links naar toets, scroll-verhaal, kaart, AI-nakijker, beeldquiz en doe-boek) en "Stap binnen in een arbeiderswoning" zijn weggehaald. `3d-arbeiderswoning.html` blijft bestaan. Let op: het scroll-verhaal (`verhaal.html`) staat nu nergens meer op een tegel in het Oefenlab; de andere pagina's wel.
- **Oefenlab** (`app.html`): het eerste tabje heet nu "Flash cards" (was "Begrippen"). Inhoud en werking zijn gelijk; de id's blijven, dus de links werken nog.
- **Racer** (`racer.html`): geen tijdslimiet meer bij de meerkeuzevragen (de tijdbalk is weg). Een goed antwoord geeft nu 100 punten, zonder tijdbonus. De instelling `quizSeconden` doet niets meer.
- **Racer**: de auto rijdt 10% sneller (`BASIS_SNELHEID` 2,8 → 3,08).

## 2026-10-19 · voortgangsring telt de checklist mee

- De ring bovenin (`app.html`, en daarmee `boekje-2/app.html`) was los van de checklist "Dit moet je kunnen voor de toets": 8 van 15 afgevinkt, ring op 0 van 77 leerdoelen. Nu is het percentage het gemiddelde van onderdelen (checklist) en leerdoelen, en staan beide tellers eronder ("8 van 15 onderdelen · 0 van 77 leerdoelen"). Afvinken in de checklist en "Vink af als beheerst" na een toets op maat werken de ring direct bij.

## 2026-10-19 · toets op maat (boekje 1, `app.html`)

- **Start-tab**: onder de checklist staat nu "Maak je eigen oefentoets". De leerling kiest onderwerpen (standaard wat hij nog niet beheerst; knoppen Alles / Niets) en het aantal meerkeuzevragen (8, 12, 16 of 20). De AI maakt daarover een nieuwe toets met meerkeuze en 2 open vragen.
- **Toets maken**: de Worker (`~/Claude/ai-oefentoetsen/nakijker-worker`, actie `toetsmaken`) zoekt de bij de onderwerpen horende kopjes in de lesstof (die staat alleen in de Worker) en laat Claude Haiku 5.5 vragen maken. Daarna volgt een controle-ronde die elke vraag naast de lesstof legt (citaat eerst, dan oordeel) en afkeurt als het goede antwoord niet onderbouwd is, een fout antwoord ook kan kloppen of de vraag dubbel is. De code past jouw meerkeuzeregels toe (4 opties, even lang, juiste niet vaker dan 25% het langste, geen "alle antwoorden goed") en verdeelt de vragen over de gekozen onderwerpen. Plekken met `[?]` in de lesstof worden overgeslagen, behalve Kinderwetje/Wijnen 1874 en 640.000 werklozen (besluiten docent). Duur ongeveer 40–60 seconden.
- **Maken en nakijken**: alle vragen op één pagina met klik-antwoorden (elk antwoord op een eigen regel). Bij inleveren wordt meerkeuze direct nagekeken en worden de open vragen per leerling door Haiku nagekeken (zelfde nakijker als `toets.html`: citaat per nakijkpunt, tip, "dit staat niet in de lesstof"). Uitslag met cijfer, score per onderwerp, "Oefen →" bij zwakke onderwerpen, "Vink af als beheerst" bij ≥ 80%, terugkijken met uitleg en de knop "Meld een fout" (kopieert de vraag om aan de docent te sturen; er is geen server die meldingen opslaat).
- **Privacy en kosten**: er gaan alleen onderwerpnummers en aantallen naar de Worker, en bij nakijken de vraag en het antwoord, geen naam of klas. Toets, antwoorden en uitslag blijven op het apparaat (`localStorage`), met een log van de laatste 20 toetsen (datum, punten, score per onderwerp) voor de latere voortgangscode. Gemeten: één toets (8–10 meerkeuze + 2 open, inclusief controle) kost ongeveer 40.000 invoer- en 9.000 uitvoertokens, bij $0,10 en $0,50 per miljoen tokens ongeveer een cent. Nakijken van één open vraag kost minder dan een halve cent.
- **Worker**: eigen rem `TOETS` (60 toetsen per minuut in totaal), invoer alleen vaste getallen (onderwerpen 0–14, 5–20 meerkeuze, 0–3 open), geen vrije tekst om in te prompten, logboek alleen met aantallen. Maandlimiet in de Anthropic-console blijft het vangnet.
- Boekje 2 (`boekje-2/app.html`) heeft deze functie uit (`var MAAT=0;` in `bouw.py`); de Worker kent alleen de lesstof van boekje 1.
- `nakijker.js`: nieuwe functie `GV_NK.maak`.
- **Nog open**: de koppeling tussen de checklist (8 van 15) en de voortgangsring bovenin ("0 van 77 leerdoelen") bestaat nog niet; dat is twee losse tellers. Foutieve vragen kunnen nog voorkomen: de controle-ronde vermindert dat, maar vervangt het nakijken door de docent niet. Een daglimiet kan de Worker niet zelf bijhouden (alleen per minuut).

## 2026-10-18 · besluiten van de docent vastgelegd

- `docs/besluiten.md`: PowerPoints/dia's blijven openbaar (ook Economie), Kinderwetje en Wijnen 1874, werklozen 1935 = 640.000, voortgangscode proberen, EDU-Racer Economie mag openbaar (met melding "nog niet gecontroleerd"), films via Google Drive, koppeling meneerboersen.nl later, `[?]`-lijstjes per hoofdstuk (lokaal, niet in de repo). Drie tegenstrijdigheden zoekt de docent nog op.
- Boekje 2: "bijna een half miljoen werklozen" vervangen door 640.000 (meerkeuze H2 en examentraining); `boekje-2/app.html` opnieuw gebouwd.

## 2026-10-18 · Economie: alle meerkeuzevragen volgens de regels

- In alle 9 Economie-lesapps (jaar 2 H1–H4, jaar 4 H1–H3 en de twee SE-oefenapps) zijn de foute antwoorden van bijna 500 vragen herschreven, zodat ze ongeveer even lang zijn als het goede antwoord en het goede antwoord niet meer opvalt als het langste. Goede antwoorden en uitleg zijn niet veranderd, er zijn geen nieuwe feiten toegevoegd.
- `tools/vragencheck.py`: 1788 meerkeuzevragen, 0 fouten. Per Economie-app is het goede antwoord nog in 6–17% van de vragen het langste (eerst 30–59%).

## 2026-10-18 · nieuwe opbouw: kaft → vak → jaar → niveau → hoofdstuk

- **Kaft** (`index.html`): grote titel "Meneer Boersen … leert je hoe de wereld werkt", letter voor letter animerend, met twee panelen (Economie en Geschiedenis) die breder worden bij hover. Zwevende SVG-munten en tandwielen, langzaam bewegend licht en korrel. Op de telefoon staan de panelen onder elkaar. Alles respecteert reduced motion.
- **Geschiedenis**: het jaar 3-overzicht staat nu op `geschiedenis.html`. "Jaar 3"- en terug-links wijzen daarheen, het logo "Meneer Boersen" gaat naar de kaft.
- **Economie**: na het jaar komt nu eerst het **niveau** (stap 2), daarna de hoofdstukken (stap 3). Jaar 2: mavo. Jaar 3: mavo, en havo/vwo als "Volgt binnenkort" (op meneerboersen.nl is daar nog geen inhoud). Jaar 4: mavo. Het kruimelpad toont Economie / Jaar / Niveau / Hoofdstuk. De inhoud van meneerboersen.nl is ongewijzigd.
- **Economie jaar 2 H2**: 11 eigen beelden (`economie/img/j2h2/`) als hero, als galerij per paragraaf (2.1–2.4) op de hoofdstukpagina, en in de lesapp per paragraaf. Eén privéfoto (tuin met straat en auto's) in de map is bewust niet gebruikt.
- Controles: linkcheck en a11ycheck 0 fouten, 10 kernpagina's zonder horizontaal scrollen of fouten op 375 en 820 px. De linkcheck slaat nu ook `url(#id)`-verwijzingen binnen SVG over.

## 2026-10-18 · opruimen en kwaliteit

- **Drie controlescripts in `tools/`** (uitleg in de README):
  - `vragencheck.py` herkent alle vormen van meerkeuzevragen op de site (BANK-tuples, `o`+`j`/`k`, `a`, `goed`+`fout`) en toetst de regels van de docent: 4 opties, geen dubbele, ongeveer even lang (≤ 1,5), en het juiste antwoord per bank in hooguit 25% het langste.
  - `linkcheck.py` controleert alle lokale links, ook paden in data-bestanden; met `--extern` ook externe links.
  - `a11ycheck.py` controleert lang, viewport, titel, alt-teksten, namen van knoppen en links, labels, dubbele id's en reduced motion.
- **Linkcheck**: alle 146 lokale en 20 externe links werken. De vijf oude losse hoofdstukpagina's uit de eerste versie (`h1-…h4-*.html`) zijn verwijderd: ze waren vervangen door de leeromgeving en laadden het lettertype met een kapotte Google Fonts-link.
- **Toegankelijkheid**: labels voor de cijferberekening (behaald/maximum) in alle leeromgevingen en Economie-apps, een naam voor de sluitknop van de 3D-woning, en een reduced-motion-regel in de Racer en de Economie-apps. `a11ycheck.py` geeft nu 0 fouten.
- **Mobiel en iPad**: alle 30 pagina's gecontroleerd op 375 en 820 px: geen horizontaal scrollen en geen fouten in de console.
- **Leg uit en `nakijken.html` naar Haiku**: was al gedaan in commit 3278837 (alle AI-nakijkers via de Claude-Worker). Gecontroleerd: er staat nergens meer een Gemini- of Apps Script-adres in de site.
- **Meerkeuze Geschiedenis**: alle zes vragenbanken (app, boekje 2, toetsen, beeldquiz, Racer, doe-boek) voldoen. In het doe-boek H4 zijn bij 6 vragen alleen de foute antwoorden langer gemaakt; de juiste antwoorden zijn ongewijzigd.
- **Boekje 2 gerepareerd**: `app.html` laadt sinds kort `ai.js` en linkt naar `spotprent.html`. In de gebouwde boekje 2-app wezen die paden naar de verkeerde map, waardoor "Leg uit" daar niet laadde. `bouw.py` laat lokale paden van de root nu automatisch naar `../` wijzen. De linkcheck vond dit.
- **README** herschreven naar de huidige stand: indeling, AI-nakijker, inhoud aanpassen, controlescripts, huisstijl en bronnen.

### Nog open
- **Economie**: de 9 lesapps (1.349 meerkeuzevragen, overgenomen van meneerboersen.nl) voldoen nog niet aan de regels. Bij 242 vragen is het lengteverschil te groot, en in 8 van de 9 apps is het juiste antwoord in 30–59% van de vragen het langste. Herschrijven van de foute antwoorden is een eigen klus.
- GitHub Actions voor automatische controle bij elke push kan pas als het gh-account het recht `workflow` heeft.

## 2026-10-18 · 02:00 Economie-lesapps aan Claude gekoppeld (stuk 2)

### Verbeterronde (vorige ronde)
- Live gecontroleerd (200 en geen consolefouten): Economie index/jaar/h, `toets.html`, `spotprent.html`, `nakijken.html`, `ai.js`, `nakijker.js`. Geen fouten gevonden, niets aangepast.

### Gebouwd
- **Worker** (`ai-oefentoetsen/nakijker-worker`, gedeployd): accepteert naast het nakijkformaat ook het oude formaat van de Economie-apps (`{vak:"economie", jaar, begrip, uitleg, voorbeeld, antwoord, paragraaf, samenvatting, begrippen}`). Het wordt omgezet naar een gewoon nakijkverzoek (begrip uitleggen, nakijkpunt = uitleg + voorbeeld, 2 punten, samenvatting + begrippen als bron) en het antwoord komt terug als `status/oordeel/goed/mist/fout/tip`. Zelfde grenzen als eerst (2000 tekens antwoord, 20 000 verzoek, 300/min totaal, alleen toegestane afzenders).
- **Lesstof Economie jaar 2** (alleen in de Worker, `src/lesstof-eco.txt`, niet in de repo): uit "AAA. Alle stukken tekst jaar 2 mavo.docx", sleutels E2H1, E2H2, E2H4. Hoofdstuk 3 staat in het document in het blok van hoofdstuk 2 en wordt daarheen verwezen. Hoofdstuk 5 en herhalingsvragen zijn niet meegenomen. Jaar 4 heeft geen eigen lesstofdocument: daar is de meegestuurde samenvatting + begrippen de lesstof.
- **8 apps** in `economie/apps/`: AI-URL ingevuld en `jaar` toegevoegd aan het verzoek. `jaar-4_se-h1-h2-h8_1.html` (Edu-Racer) heeft geen Leg-uit-onderdeel en is niet aangeraakt.

### Test
- `node test.mjs` groen (uitgebreid met oud formaat, begrenzing, verkeerd vak), `node eval.mjs` **12/12**.
- Per app één echte nakijkactie via de browser (bewust een verkeerd antwoord): alle 8 gaven een AI-oordeel "Nog niet goed" met passende uitleg en tip, geen terugval op de lokale controle.
- Drive-previews: alle 28 bestands-ID's in de apps laden zonder inloggen (echte titels). Er is niets dat de docent nog moet delen.

### Open
- Niet getest op een echte iPad. De antwoorden in de test waren bewust fout; een goed antwoord is niet apart gecontroleerd.

## 2026-10-17 · 21:00 AI-nakijker Haiku 5.5 in de oefentoetsen

**Docent: INSTALLATIE.md (ai-oefentoetsen/nakijker) nog doorlopen.** `nakijker/WEBAPP_URL.txt` bestaat nog niet, dus `GV_NK_URL` in `nakijker.js` is leeg en de oefentoetsen werken precies als eerst. Na installatie: URL tussen de aanhalingstekens zetten, pushen.

### Gebouwd
- **`nakijker.js`** (nieuw, laadt na `ai.js`): `GV_NK.check({h,vraag,punten,bron,antwoord})` met POST zonder Content-Type, 45 s time-out, lokale terugval via `GV_AI.local`; `GV_NK.render` toont badge met punten, per nakijkpunt ✓/✗ met uitleg, feedback, tip en "Dit staat niet in de lesstof". Geen naam/klas/leerlingnummer in het verzoek. Gemini in `ai.js` ("Leg uit", `nakijken.html`) is niet aangeraakt.
- **`toets.html`**: na inleveren worden de open vragen (max. 3 tegelijk, laadstatus per vraag) nagekeken. t1 = H1+H2, t2 = H3+H4, t3 = H1-H4. AI-punten staan voorgevuld in de vinkjes/puntenknoppen (aan te passen), de uitslag staat in de bestaande localStorage-status (`ai` per toets), dus herladen kost niets. Bij een fout: melding + knop "Probeer AI-nakijken opnieuw", nakijkblad blijft werken. Vragen met één nakijkpunt en meer punten (t1 16, 17; t3 24) gaan als één nakijkpunt met alle modelantwoord-regels naar de AI. Een afgeronde vinkvraag krijgt alleen een vinkje als het volledige nakijkpunt is gehaald.
- Meerkeuze blijft lokaal.

### Niet gedaan
- **Spotprent-analyse (C) overgeslagen**: de enige spotprent-widget staat in `boekje-2/onderzoek.html` (Kijkwijzer, boekje 2). Boekje 2 is niet de lesstof van de nakijker (H1-H4 = boekje 1), dus koppelen zou tegen de verkeerde lesstof nakijken.

### Test
- Lege URL, desktop: t1 inleveren: 11 vinkjes en 2 puntenknoppen als voorheen, geen AI-blokken, geen consolefouten.
- Met een **lokale nepserver** (geen echte AI): 7 open vragen nagekeken, vinkjes voorgevuld, laadstatus zichtbaar, uitslag bewaard; na herladen geen nieuwe aanroepen. Bekeken op desktop licht en iPad-breedte (820 px) donker, geen horizontaal scrollen.
- **Echte test met Haiku (goed en fout antwoord op t1 vraag 14): niet uitgevoerd, er is nog geen URL.** Dit moet nog gebeuren na installatie.

## 2026-10-18 · 02:00 nachtaudit

### Afgevinkt (bestond al, gecontroleerd)
- Interactieve basis uit de oude app (flipkaarten, 3-stappenpad, quizzen), 4 dia-presentaties in de eigen viewer, AI-nakijker (`ai.js`, `nakijken.html`, Leg uit; lokale fallback en time-out), voortgang in localStorage, games (Racer, swipe, memory, doe-boek, beeldquiz), Flow-beelden in kaart/quiz/boekje 2. Geen JS-fouten bij het laden van 10 hoofdpagina's.
- Meerkeuze-audit met script over `BANK` (130 vragen boekje 1, 49 boekje 2) en alle oefentoetsen: overal exact 4 opties; boekje 1 geen enkele vraag met lengteverhouding > 1,5 en het juiste nergens duidelijk het langste.

### Aangepast
- Oefentoets H3+H4, vraag 1: juiste antwoord was het langste (57 tekens vs 36-43); ingekort tot "Artsen, priesters, schrijvers en journalisten". Oefentoets 1 t/m 4, vraag 3 (volgorde Spinning Jenny): juiste ketting ingekort ("… waterrad"). Beide ook in `racer.html`. Betekenis gelijk.

### ONTWERP.md
- Onder "Klaar voor de website" staat alleen de meerkeuzeweergave (4 blokken A-D, witruimte, geschud, console-controle). Dat was al gebouwd en is nu gecontroleerd. Al het andere (inhoudsmodel, bronvragen, stapjesmodus, adaptieve oefening, "dit vind ik moeilijk"-knop, nieuwe nakijker) is nog in ontwerp en is niet gebouwd.

### Nog open
- Boekje 2: 2 vragen met een kort antwoord als uitschieter (namen, toegestaan); dia's en films volgen van de docent.
- Doe-boek H4: meerkeuze van de docent zelf is niet herschreven. Recherchebord nog geen widget.
- Niet getest op een echte iPad. In deze nachtrun geen nieuwe visuele laag; huidige polish blijft staan.

## 2026-10-17 · structuur: Geschiedenis jaar 3 met vier boekjes

- **`index.html` is nu het jaaroverzicht "Geschiedenis jaar 3"** met vier boekjes: boekje 1 "De industriële samenleving in Nederland" en boekje 2 "Sociale zekerheid en verzorgingsstaat in Nederland" zijn klikbaar, met hun vier hoofdstukken op de kaart. Boekje 3 en 4 staan als "Volgt in het tweede deel van het jaar".
- **De startpagina van boekje 1 heet nu `boekje-1.html`** (verplaatst met `git mv`, inhoud gelijk; "Jaar 3" toegevoegd in de nav). De terug-links van app, kaart, beeldquiz, doe-boek, nakijken en verhaal wijzen naar `boekje-1.html`.
- Boekje 2: de nav heeft "Jaar 3" en "Boekje 1"; het doe-boek H4 (boekje 1) is uit de games van boekje 2 gehaald.
- Let op voor later: `boekje-2/app.html` bevat nog links naar `presenteer.html` en `filmvragen.html`. Die verschijnen pas als boekje 2 dia's (`DECK`) of films (`FILMS`) heeft. Pas dan `bouw.py` aan, zodat ze naar de dia's en films van boekje 2 wijzen.

## 2026-10-17 · boekje 2: Sociale zekerheid en verzorgingsstaat (eerste opzet)

Bron: "Geschiedenis jaar 3 sociale zekerheid en verzorgingstaat - alle stukken tekst.docx" (OneDrive) en de Flow-beelden in Downloads. PowerPoints maakt de docent zelf; die zijn niet gemaakt.

### Gebouwd (alles in `boekje-2/`)
- **`index.html`**: startpagina van boekje 2 met de 4 hoofdstukken, links naar Kijkwijzer, onderzoek en examentraining, en de 4 officiële leerdoelen. Link vanuit de hoofdnavigatie ("Boekje 2").
- **`app.html`**: dezelfde leeromgeving als boekje 1 (Leer → Oefen → Test, Oefenlab, games), gevuld met de inhoud van boekje 2:
  - 52 leerdoelen (H1 16, H2 13, H3 12, H4 11); de 4 officiële leerdoelen staan bovenaan hun hoofdstuk
  - 41 begrippen, 49 meerkeuzevragen, 27 tijdlijngebeurtenissen, 19 oorzaak-gevolgparen, 4 sorteersets en "Kun jij dit beantwoorden?"-vragen
  - beelden uit `img/flow/`, en de crisiskaart en de beeldquiz (passen bij H2)
  - eigen voortgang (`gs3-szv-app-v1`), los van boekje 1
  - Lesstof toont "De PowerPoint van dit hoofdstuk volgt" tot er dia's zijn. Racer, AI-nakijker en oefentoetsen van boekje 1 zijn weggelaten.
- **`onderzoek.html`**: Kijkwijzer spotprenten als stappenwidget (4 stappen, voor 4 spotprenten uit het boekje), de 3 onderzoeksopdrachten als vergelijkingstabel (toen / nu / verschil of overeenkomst, met kopieerknop) en een bronnenkast met 5 korte historische bronnen. Alles wordt bewaard.
- **`examentraining.html`**: de 11 examentrainingsvragen. Vraag 1 kijkt zichzelf na, de 3 keuzevragen controleren de keuze, de open vragen krijgen nakijkpunten uit de lesstof, met een totaalscore.
- **`bouw.py` + `data-bron.py`**: de app wordt gebouwd uit de nieuwste `app.html` met de inhoud uit `data-bron.py`. Na een update van `app.html`: `python3 -I boekje-2/bouw.py`.

### Beslissingen en kanttekeningen
- De tekst van **hoofdstuk 1 in het docx bevat veel transcriptiefouten** (bijv. "plevedadigheid", "Deliberaliserenzat", "Biechtgetuigen"). De site gebruikt de juiste termen; het docx zelf is niet aangepast. De titel van H1 ("Armenzorg en de sociale kwestie") is zelf gekozen, omdat de titel in het docx onleesbaar is.
- Lesstof van de uitgever staat niet letterlijk in de openbare repo: uitleg en vragen zijn in eigen woorden. Letterlijk staan alleen korte historische bronnen (Kinderwetje 1874, enquête 1887, Thorbecke, gezondheidsrapport 1902, Drees 1947) en de korte examentrainingsbronnen 2, 3 en 5.
- Bronnen 1, 4 en 6 van de examentraining zijn afbeeldingen die niet in het docx staan; de leerling bekijkt ze in het boekje.
- Meerkeuze: precies 4 opties, elk op een eigen regel, ongeveer even lang. Het juiste antwoord is in 0 van de 49 vragen duidelijk het langste (zelfde drempels als boekje 1).
- Getest in Chrome op desktop en op 375 px (geen horizontaal scrollen, geen fouten in de console). Nog niet op een echte iPad bekeken.

## 2026-10-17 · 21:00-ronde: AI-nakijker, kaart en beeldquiz

### Actieplan (vooraf geschreven)
1. **AI-nakijker**: het Apps Script-endpoint van de Economie-apps/originele Geschiedenis-app (Gemini erachter) eerst met één echte POST getest. Daarna een gedeelde module `ai.js` (endpoint, 45 s time-out, lokale fallback op nakijkpunten) en daarop een nieuwe oefenmodule `nakijken.html`: open vragen uit de oefentoetsen (24 vragen met modelantwoord en nakijkpunten) en begrippen uitleggen. Ook `AI_URL` in `app.html` (Leg uit) weer ingevuld.
2. **Interactieve kaart** (`kaart.html`): schematische kaart New York ↔ Rotterdam ↔ Nederland van de crisis van 1929–1935 met de nieuwe Flow-beelden, klikbare plekken, een 1929/1935-schakelaar met de cijfers uit de PowerPoint, en per plek een open vraag die de AI nakijkt. Alleen feiten uit de PowerPoint/toetsen.
3. **Beeldquiz** (`beeldquiz.html`): Flow-beeld → bij welk lesonderwerp hoort het? Meerkeuze volgens de regels (4 antwoorden, elk op een eigen regel, gelijke lengte, het juiste niet het langste).
4. **Statisch → HTML**: de losse docx/pdf's (Doe-boek H4, Recherchebord) bekijken en zo mogelijk als widget bouwen.
5. Lokaal testen (desktop + iPad, licht + donker), dan pushen.

### Gebouwd (21:00-ronde)
- **AI-nakijker**: `ai.js` (gedeeld) + `nakijken.html`. Het endpoint is getest met echte POST's vanuit de browser: het antwoordt `{oordeel, goed, mist, fout, tip, status:"ok"}`, CORS is open (`access-control-allow-origin: *`), en een bewust fout antwoord (Kinderwetje bij een vraag over de agrarische revolutie) wordt terecht "Nog niet goed" genoemd. Er is geen apart veld voor open vragen: de Economie-apps sturen alleen begrip/uitleg/voorbeeld/antwoord. Voor open vragen stuur ik daarom de vraag als `begrip`, het modelantwoord als `uitleg` en de nakijkpunten als `begrippen`. Dit werkt goed in de praktijk, maar het is hergebruik van een veld, geen officiële open-vraag-API.
  - Modes: 24 open vragen uit de oefentoetsen (vragen "Gebruik bron…" zijn weggelaten, die staan in `toets.html`) en 49 begrippen. Voortgang per vraag in localStorage.
  - Lokale fallback bij fout/time-out (45 s): kernwoorden per nakijkpunt (`GV_AI.local`).
  - Ook in `app.html` staat `AI_URL` weer ingevuld (Oefenlab → Leg uit).
- **Interactieve kaart** (`kaart.html`): schematische Atlantische kaart (handgetekend, niet op schaal) met New York, Rotterdam en Nederland. Schakelaar 1929 ↔ 1935 laat invoer/uitvoer (2,75 → 0,94 en 1,99 → 0,67 miljard gulden) en werklozen (640.000) animeren en de scheepvaart uitdunnen. Per plek: Flow-beelden (met wisselknopjes), feiten uit de PowerPoint en een open vraag die de AI nakijkt.
- **Beeldquiz** (`beeldquiz.html`): 9 beelden, meerkeuze volgens de regels (4 antwoorden, elk op een eigen regel met `gap: .9rem`, ongeveer gelijke lengte, juiste antwoord nooit duidelijk het langste, volgorde geschud) en een uitleg uit de lesstof na elk antwoord.
- **Doe-boek H4 online** (`doeboek.html`): alle 48 vragen van het Word-doe-boek als widget in vijf blokken + afsluiting: meerkeuze, juist/onjuist, combineren, volgorde, ketting, sorteren, zelfcheck en open vragen met autosave. Controle op gesloten vragen alleen waar het juiste antwoord zeker uit de lesstof volgt (bij o.a. vraag 11, 31 en twee stellingen in 5 is bewust geen controle). Open vragen: "Vraag de AI om feedback" met de PowerPoint-tekst van het blok als context (`data/doeboek-ctx.js`). "Kopieer mijn antwoorden" en printen werken.
- Links vanuit de startpagina en het tabblad Games in de app.

### Flow-beelden
- 20 van de 22 nieuwe beelden uit Downloads (alleen die van 17 oktober 2026, niet de sprookjesboek-beelden) staan geoptimaliseerd in `img/flow/` (1200 px breed, JPEG kwaliteit 76, samen 3,8 MB). Beeldtekst "AI-illustratie" staat overal bij.
- Gebruikt in kaart en quiz: Wall Street, beurskrach-auto, haven, arbeidsbeurs, voedseluitdeling, SDAP-affiche, demonstratie, Kinderwetje, kinderen-naar-school, stemlokaal 1917, fabrieksinspecteur. Nog niet gebruikt: Jordaan-oproer, Afsluitdijk (2), polderwerk, loket, vrouwenstemrecht, wandplaat, tweede SDAP-affiche. Reden: de PowerPoints noemen die gebeurtenissen niet, en ik verzin geen feiten. Zeg het als je ze wilt koppelen aan een les.

### Aandachtspunten
- **Het AI-endpoint staat publiek in de code** (`ai.js` en `app.html`), net als nu al in de broncode van je Google Site. Iedereen kan het aanroepen: kans op verbruik van het Gemini-quotum. **Uitzetten met één regel**: zet `GV_AI_URL` bovenin `ai.js` op `""` en `AI_URL` in `app.html` (zoek `var AI_URL=`) op `""`; alles valt dan terug op de lokale controle.
- De meerkeuzevragen in het doe-boek (meerkeuze van de docent) is niet herschreven: ze zijn van jou en hebben vaste letters bij de dia's. Het juiste antwoord is daar vaak het langste (bijv. vraag 6 en 19). Zeg het als ik die ook moet aanpassen.
- Niet gebouwd: Recherchebord (PDF) en dia-gebonden interactieve versie van het doe-boek; AI-endpoint werkt alleen met internet.
- Getest in de browser van de app (desktop, iPad-breedte 820 px, donker). Niet op een echte iPad.

## 2026-10-17 · avond: toetsen, spel, scroll-verhaal en meerkeuze volgens de regels

### Gebouwd
- **Online getimede oefentoetsen** (`toets.html`, data in `data/toetsen.js`): de drie oefentoetsen van de docent (H1+H2, H3+H4, H1 t/m H4) met klok die een refresh overleeft, meerkeuze die zichzelf nakijkt, open vragen die je met het nakijkblad zelf nakijkt (vinkjes per nakijkpunt), cijfer = punten : max × 9 + 1, en de verdiepingsopdrachten. Antwoorden blijven in localStorage. Link vanuit het tabblad Oefentoetsen.
- **Geschiedenis-Racer** (`racer.html`): de EDU-Racer-race met 158 geschiedenisvragen (alle 130 uit de quizbank + 28 begrippenvragen met korte versies), 10 sorteersets voor het swipespel (Agrarisch/Demografisch, waterkracht/stoom, Engeland/Nederland, Kinderwetje/leerplicht enzovoort) en groen thema. Vragen toevoegen kan zoals bij EDU-Racer, bovenaan het bestand.
- **Filmvragen** (`filmvragen.html?h=H1` en `?h=H2`): film naast de vragen van de docent, antwoordvakken met autosave, "Toon antwoord" met modelantwoord uit de lesstof, en "Kopieer mijn antwoorden".
- **Scroll-verhaal** (`verhaal.html`): vijf vastgezette scènes van de crisis naar de welvaart (handel 1929/1935 als staafdiagram met legenda en tabel, 640.000 werklozen oplopend, 265.000 trekpaarden aflopend naar 0, de tv van twee maandsalarissen).
- Links vanuit de startpagina en het tabblad Games.

### Meerkeuze volgens de besloten regels
- In de oude quizbank was het juiste antwoord in 74 % van de vragen het langste en bij 104 van de 130 vragen was het langste antwoord meer dan 1,5 × het kortste. Alle 130 vragen en de 24 meerkeuzevragen van oefentoets 1 en 2 zijn herschreven: antwoorden zijn ongeveer even lang en het juiste is niet meer vaker het langste (alleen de opmaak van de foute antwoorden is aangepast; de inhoud van de vraag en het juiste antwoord zijn gelijk gebleven, behalve dat ze soms iets korter zijn).
- Altijd 4 antwoorden, elk als eigen blok met `gap: .9rem`, A t/m D, volgorde geschud bij elke vraag. Ontwikkelaarscontrole in de console (`[meerkeuze] …`) als een vraag geen 4 opties heeft of de lengteverhouding boven 1,5 komt.
- Autonome keuze: antwoorden van 20 tekens of korter (namen, jaartallen) vallen buiten de lengteverhouding, want daar valt lengte niet op. "Het langste is juist" telt pas als het juiste antwoord minstens 8 % en 5 tekens langer is dan het volgende.

### Film
- `YT_ID` in `app.html` en `filmvragen.html`: vul het YouTube-ID in (H1 en H2) en de film speelt via YouTube; leeg = Google Drive. Geen mp4 in de repo.

### Beslissingen en kanttekeningen
- Niet gebouwd (wacht op besluit in `ONTWERP.md`, ai-oefentoetsen): bronvragen in stapjesmodus, adaptieve oefening, "dit vind ik moeilijk"-knop, nieuwe AI-nakijker. `AI_URL` blijft leeg in de repo.
- Racer en toetsen zijn getest in headless Chrome (laden zonder fouten, toets maken en nakijken, cijfer rekent). Op een echte iPad is het nog niet bekeken.
- Doe-boek H4 en het Recherchebord zijn nog niet als widget gebouwd.
- Drive-films en -toetsdocumenten werken alleen als ze op "iedereen met de link" staan.

## 2026-10-17 · middag: van kale showcase naar echte leeromgeving

Aanleiding: de eerste versie was "een standaard website". Je bestaande Google Site draait al een rijke, zelfgebouwde lesapp (`industriele-samenleving-app.html`). Die is het fundament geworden, in plaats van hem opnieuw te bouwen.

### Gebouwd
- **app.html: de volledige leeromgeving**, overgezet vanuit de originele Google Sites-app naar de nieuwe huisstijl (bosgroen, koraal, teal, crème; Fraunces + Inter). Alle functies zijn behouden:
  - 3-stappenpad Leer → Oefen → Test jezelf, met de voortgang van 77 leerdoelen in localStorage
  - Oefenlab: flipkaarten met begrippen, 🤖 Leg uit, 🕰️ Tijdlijn, 🔗 Oorzaak & gevolg, ⚡ Quiz (vragenbank H1–H4), 🎮 Games (swipe en memory)
  - Twee oefentoetsen (H1+H2, H3+H4) met klok, nakijkblad en cijfer
  - Filmpjes (H1 en H2) via Google Drive-preview
- **HTML-presentaties**: alle 4 PowerPoints via PowerPoint zelf geëxporteerd naar exacte dia-afbeeldingen (`slides/H1..H4`, met 21, 9, 27 en 44 dia's). De opmaak is dus precies die van jou.
  - Eigen dia-viewer in de Lesstof-tab: vloeiende overgang, pijltjestoetsen, vegen op de iPad, miniaturen, schermvullend, en onthouden op welke dia je was
  - `presenteer.html?h=H1`: schermvullend presenteren in de klas, met een balk die vanzelf verdwijnt
- **index.html: een filmische startpagina** met:
  - hero met parallax en rook uit de schoorstenen (canvas)
  - hoofdstukkaarten die met de muis meekantelen, met een lichtglans
  - tellers die oplopen (6 → 18 miljoen Engelsen, 640.000 werklozen, 265.000 trekpaarden → 0)
  - een tijdlijn die zich tekent terwijl je scrollt
  - een kaart naar de 3D-woning
- **3d-arbeiderswoning.html**: je eigen three.js-simulatie, gekoppeld vanaf de startpagina (H1 + H3, de sociale kwestie)
- **Deep links**: `app.html#H2` (lesstof H2), `#H3-lab`, `#toets`, `#films`

### Beslissingen
- **Leg uit**: `AI_URL` staat leeg. Dan gebruikt de app de ingebouwde nakijker op trefwoorden (`luLocal`), dus de functie werkt wel. Je eigen Apps Script-URL kun je met één regel in `app.html` terugzetten (zoek `var AI_URL=`). Let op: in een publieke repo kan iedereen hem dan aanroepen.
- **Films**: geen .mp4 in de repo, want GitHub Pages lost Git LFS-pointers niet op. Ze worden ingesloten via Google Drive (H1 = `15MCZQXfEVR3YzuL6n67ZzPPH-1hgrZum`, H2 = `1Mx7ASNpAZPhjpgqAYB-z7GaRXbEOyuYV`). Gecontroleerd: die zijn openbaar bereikbaar.
- **Beeld en content**: alleen uit je eigen lesmateriaal; geen verzonnen feiten of URL's.
- Alle beweging respecteert `prefers-reduced-motion`. Getest op desktop en telefoonbreedte (375 px), zonder horizontaal scrollen.

### Nog open (ingepland voor de volgende rondes)
- Meerkeuze-audit: is het juiste antwoord vaak de langste optie? Ook moeten de opties onder elkaar staan, met witruimte ertussen.
- YouTube-ID als alternatief per film
- Scroll-verhalen per hoofdstuk binnen de app, en meer HTML-widgets in plaats van downloads (filmvragen, recherchebord, doe-boek)
- Een Geschiedenis-variant van EDU-Racer
- De oude losse pagina's `h1-…h4-*.html` zijn vervangen door de app. Ze staan er nog, maar zijn niet meer gelinkt.

## 17 okt, 22:15 — AI-nakijker live (Cloudflare Worker)
- `nakijker.js`: `GV_NK_URL` = https://geschiedenis-nakijker.nakijker-worker.workers.dev (Claude Haiku 5.5). Sleutel en lesstof staan in de Worker, niet in deze repo. Alleen jboersen88-dot.github.io en localhost mogen hem aanroepen.
- Getest: t1 vraag 14, goed antwoord 2/2, fout antwoord 0/2, 3–4 s per antwoord. Uitzetten: `GV_NK_URL` leeg maken.
- 22:45: nakijker nauwkeuriger (citeer eerst, dan punten; effort medium): testset van 12 antwoorden 12/12 en 11/12 (grensgeval v15 punt 2), was 11/12 met een echte leesfout. In toets.html: gemarkeerd welk stuk van het antwoord welk punt opleverde, en een verbeterronde per open vraag (max 2, telt niet mee voor het cijfer, blijft bewaard).
- 23:00: **spotprent.html** (nieuw): spotprent analyseren met de Kijkwijzer uit de lesstof (4 stappen: algemeen, personen, andere delen, conclusie), AI-feedback per stap (max 3 keer per stap, knop verdwijnt bij volle punten), modelantwoord, voortgang in localStorage, tik om te vergroten. Eerste prent: Albert Hahn, "Gansch het raderwerk staat stil" (1903, spoorwegstaking, IISG, publiek domein). Prenten toevoegen in `data/spotprenten.js` (met beschrijving in woorden voor de AI). Tegel in het Oefenlab van app.html. Getest: zwak antwoord stap 2 = 1/3, goede antwoorden alle stappen = 10/10.

## 2026-10-18 · zondagochtend: controle en polish
- **Meerkeuze-audit** met script over alle vragenbanken: app.html (130), oefentoetsen (12/12/20), beeldquiz (9) en Geschiedenis-Racer (158). Overal exact 4 opties; volgorde wordt bij elke vraag geschud; opties staan onder elkaar met `gap: .9rem`.
- **Gevonden en gefixt**: in de Racer hadden 13 begrippenvragen ("Wat betekent …?") een lengteverhouding boven 1,5 en 3 daarvan had het juiste antwoord als langste. De foute opties zijn vervangen door definities van andere begrippen uit dezelfde set met passende lengte (geen nieuwe feiten). Nu 0 afwijkingen.
- **Responsief**: 12 pagina's gecontroleerd op 390 px, geen horizontaal scrollen; geen consolefouten in de Racer. Alle interne links bestaan.
- Niet gedaan: echte iPad-test, donkere modus per pagina, handmatige speeltest van de games. Oefentoets 3 vraag 3 (oorzaak-gevolgketen) heeft het juiste antwoord marginaal als langste (4 tekens); bewust zo gelaten.
- `YT_ID` voor H1 en H2 staat nog leeg: vul die in zodra de YouTube-ID's bekend zijn.
- 23:40: **alles naar Claude.** ai.js (Leg uit, nakijken.html, kaart.html, doeboek.html) en Leg uit in app.html en boekje-2/app.html gebruiken nu de Claude-Worker in plaats van Gemini; geen Google-adres meer in de repo. ai.js zet de oude aanroep om naar het nakijkverzoek (begrip = uitleg met 2 punten, hoofdstuk uit de paragraaf, boekje 2 vast op SZ). Getest op alle vijf de pagina's.

## 18 okt, 00:30 — Economie (stuk 1 van 3): meneerboersen.nl nagebouwd
- `economie/`: overzicht (index.html), jaarpagina (jaar.html?j=jaar-2|3|4) en hoofdstukpagina (h.html?p=…) in de huisstijl, opgebouwd uit `economie/data/paginas.json` = alle 41 Economie-pagina's die nu in het menu van meneerboersen.nl staan (opgehaald met `economie/data/crawl.py`): 303 Drive-bestanden, 30 YouTube-films, 98 links (Nearpod, Edpuzzle, Socrative, Schooltv), 836 leerdoelen.
- Per hoofdstuk: foto-hero (Unsplash, gratis licentie; 14 thema's in `economie/img/`), navigatie per paragraaf, leerdoelen als afvinklijst (alleen op het apparaat), Drive-bestanden openen in een kijkvenster, YouTube pas laden na klik (youtube-nocookie), online oefeningen als knoppen.
- 9 lesapps van meneerboersen.nl (jaar 2 H1–H4, jaar 4 H1, H2, H3, SE3 + EDU-Racer) staan in `economie/apps/` en zijn ingebed. Het Gemini-adres is eruit gehaald; ze vallen terug op hun lokale controle tot de koppeling met Claude (stuk 2).
- "Kopie van Hoofdstuk 1" (jaar 2) heet op de site "Hoofdstuk 1 · lesstof en PowerPoints".
- Voorpagina: banner naar Economie.
- Getest: alle 35 inhoudspagina's bouwen zonder fouten; kijkvenster, vinkjes, film; telefoon (375 px) zonder horizontale scroll.
- 18 okt 01:45: tegel "Spotprent analyseren" in app.html noemt nu alle prenten (1903–1936, ook examenprenten). Gecontroleerd: alle 11 prenten en hun examenvragen vallen binnen de grenzen van de AI-nakijker.

## 19 okt — Kaft met bewegende scenes
- `index.html`: Economie-paneel met spaarvarken waarin munten vallen (teller telt mee per munt) en groeiende staafjes; Geschiedenis-paneel met drie tandwielen die écht in elkaar grijpen (tanden berekend), fabriek met rook en flikkerende ramen; onderaan een lopende band met begrippen en jaartallen (1769, 1839, 1889, 1901, 1947, 1957: nakijken). Alleen transform/opacity; reduced-motion = stilstaand beeld. Titel, panelen, hover en links ongewijzigd.
- 20 okt: kaft **professioneler** gemaakt na feedback (te kinderlijk): spaarvarken, gekleurde tandwielen, munten en fabriek vervangen door fijne lijntekeningen: vraag-en-aanbodgrafiek waarvan het evenwichtspunt rustig meebeweegt (Economie) en blauwdruk-tandwielen met een tijdliniaal 1750–1950 en een lopend merkteken (Geschiedenis). Teller weg; foto in de panelen bovenin donkerder voor leesbaarheid.

- 28 okt: **werklozen 1935 overal gelijk** (besluit docent, vervangt 640.000): gemiddeld ongeveer 430.000, winter 1935/36 bijna 580.000, schattingen verschillen. Aangepast: Schat het eerst (nu "Hoeveel mensen waren er gemiddeld werkloos in 1935?", schuif tot 700.000), quiz boekje 2 H2, examentraining, app.html (vraag en tijdlijn), EDU-Racer, beeldquiz, verhaal, kaart, spotprenten, oefentoets. Tabel 22/271/385 en doe-boek H2 vraag 42 bewust ongewijzigd.

## 18 nov — Open dag: rondleiding met QR-speurtocht
- Nieuwe losse map `rondleiding/` (raakt de lessite niet): rondleiding door het gebouw Briniostraat voor groep 7/8 op iPads. 13 stops op de plattegrond (3 etages) met per stop een kort filmpje, uitleg en 3 opdrachtjes; voortgang alleen op het apparaat.
- QR-speurtocht: elke stop gaat open door de poster op die plek te scannen (of het codewoord te typen); 3 geheime bonuscodes. Posters: `rondleiding/qr/posters.pdf`, opnieuw te maken met `rondleiding/tools/maak-qr.js`.
- Getest in een nagebootste iPad; nog niet op een echte iPad (camera).
- 18 nov (later): rondleiding aangevuld met de nieuwbouw op de eerste etage: stop 12 "De nieuwbouw (B22 tot B25)" en stop 13 "De lift, B26 en B27" (nu 15 stops); posters opnieuw gemaakt (19 pagina's).
- 18 nov (later): rondleiding: filmpje en uitleg van elke stop zijn nu altijd te bekijken; alleen de opdrachten gaan pas open na het scannen van de QR-poster.
- 18 nov (later): rondleiding aangevuld op de begane grond: stop 10 "Natuur- en scheikunde (B06 en B07)" en stop 11 "De nieuwbouw beneden (B08 tot B11)" (nu 17 stops); posters opnieuw gemaakt (21 pagina's).
