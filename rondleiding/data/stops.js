/* Inhoud van de rondleiding "Missie Vellesan". Zie SCHEMA.md voor alle velden.
   Feiten komen uit de films en uitleg van meneer Boersen en de plattegrond (jan 2025).
   Een filmpje toevoegen bij een stop zonder film: zet media/<id>.mp4 en media/<id>.jpg neer
   en vul bij die stop clip en poster in. Meer hoeft niet. */
window.RONDLEIDING = {
  basisUrl: "https://jboersen88-dot.github.io/geschiedenis-vellesan/rondleiding/",
  qrVerplicht: true,
  titel: "Missie Vellesan",
  // Startfilm. "staand" voor telefoon en iPad (1080x1920), "breed" (drieluik, 2560x1440) voor laptop en digibord.
  intro: { clip: "media/start-staand.mp4", poster: "media/start-staand.jpg",
           clipBreed: "media/start-breed.mp4", posterBreed: "media/start-breed.jpg" },
  voiceover: "voiceover/",            // map met <id>.mp3 van de vertelstem (mag leeg zijn)
  kluis: { code: "1926", hint: "Het is het jaar waarin het oude gebouw is gebouwd." },
  // Pijlen in de radar (heads-up display). Het apparaat weet waar je bent door de laatst gescande poster
  // en kijkt met het kompas welke kant je op kijkt. "draai" = de kompasrichting (graden) van "boven"
  // op de plattegrond. Instellen: open de rondleiding met ?ijk=1, ga bij een poster staan, richt op een plek.
  // "assen" = hoe de schuine plattegrond loopt (richting van de lange gang en van de aula, in beeldpunten).
  hud: { draai: null, kijkhoek: 60, assen: [[0.94, -0.35], [0.45, 0.89]] },
  // Korte stemfragmenten (ElevenLabs, stem Roos) en AI-illustraties (Adobe Firefly). null = niet gebruiken.
  stemmen: { welkom: "voiceover/welkom.mp3", prijs: "voiceover/prijs.mp3", kluis: "voiceover/kluis.mp3" },
  itemBeelden: "img/items/",          // plaatjes van de kluisspullen (<id>.webp, AI-illustratie). null = emoji
  beelden: { briefing: "img/ai-briefing.webp", speelhal: "img/ai-speelhal.webp", kluis: "img/ai-kluis.webp" },
  // De prijs: na zoveel gespeelde spelletjes (stops en speelhal samen) mag je de grote kluis kraken.
  // Verander "aantal" om het makkelijker of moeilijker te maken. "tekst" staat op de leerlingenpas.
  prijs: { aantal: 8, tekst: "Laat je pas zien aan iemand van de school. Dan krijg je je prijs!" },
  // "plan" = de etage recht van boven (voor de 3D-kaart), "p3" zet x/y van een stop om naar die kaart, "muur" = buitenmuur in procenten.
  etages: [
    // "zones" = lokalen met een eigen kleur. "vlakken" = de vloer van elk lokaal, precies nagemeten: hoekpunten x,y in beeldpunten van "plan" (1400 x 682).
    // De eerste twee punten zijn de bovenrand, het laatste punt hoort bij de linkerrand: zo ligt het woord recht in het lokaal. "onder" = klein regeltje per vlak, "zak" = woord lager zetten, onder het bolletje. Volgens de docent, 23 dec 2026.
    { naam: "Begane grond", kort: "BG", zones: [{ naam: "Nieuwe HV-leerlijn (B08 tot B11)", kort: "HV", kleur: "#ff4fa0", vlakken: [[906.6, 486.4, 997.0, 478.9, 1021.0, 558.5, 921.4, 569.3], [1023.6, 476.3, 1106.4, 467.9, 1134.4, 545.3, 1044.0, 555.0], [1135.6, 466.3, 1213.0, 459.9, 1241.0, 533.9, 1159.5, 541.9], [1243.3, 457.9, 1309.8, 452.2, 1342.5, 524.7, 1269.6, 531.1]] }, { naam: "Dansklas (aula)", kort: "DANS", kleur: "#c9a6ff", onder: ["Aula"], zak: 40, vlakken: [[231.0, 188.8, 372.6, 188.8, 365.6, 386.8, 352.4, 386.8, 357.6, 363.2, 335.0, 375.6, 332.4, 387.2, 206.0, 391.0]] }, { naam: "Sportklas (hal 1)", kort: "SPORT", kleur: "#6fe39a", zak: 20, vlakken: [[602.8, 356.8, 702.2, 353.2, 711.8, 425.6, 709.0, 434.4, 706.9, 443.5, 608.8, 448.8, 606.5, 426.2]] }],
       kaart: "img/vloer-0.webp", w: 1100, h: 700, plan: "img/plan-0.webp", p3: [0.8379, -0.2696, 23.471, 0.6764, 1.156, -35.221],
      muur: [[[1.79,69.79],[2.07,75.22],[9.29,74.49],[9.07,80.94],[42.21,76.83],[43.0,95.45],[56.57,92.38],[58.57,88.27],[96.21,79.18],[97.21,74.78],[96.79,69.06],[95.36,63.2],[93.43,62.9],[94.36,59.09],[93.43,57.92],[92.86,53.37],[91.36,54.69],[91.64,59.24],[64.43,62.9],[62.5,64.22],[60.64,47.21],[51.0,47.65],[50.64,43.26],[53.21,43.11],[54.14,39.15],[80.43,37.83],[81.71,44.13],[80.64,48.97],[82.21,47.07],[83.5,54.11],[92.07,52.79],[92.29,49.12],[89.57,36.95],[90.36,32.7],[89.57,31.67],[87.07,19.35],[85.57,18.91],[84.21,13.64],[75.36,6.6],[74.86,8.06],[76.43,17.45],[75.43,18.33],[71.64,17.3],[70.64,19.5],[60.43,19.35],[59.79,17.01],[55.79,16.86],[55.21,19.21],[52.71,19.21],[51.86,18.18],[50.93,6.6],[47.14,7.18],[45.79,6.01],[42.86,6.01],[41.07,12.61],[40.07,13.2],[40.0,11.0],[39.36,10.85],[38.43,13.49],[37.21,13.78],[36.5,17.74],[38.5,20.53],[38.64,22.14],[36.21,22.29],[36.29,19.35],[35.57,19.35],[35.14,23.46],[32.64,23.46],[32.71,19.35],[32.0,19.5],[31.79,22.29],[29.29,22.29],[29.14,15.1],[14.79,14.66],[14.43,19.06],[12.86,19.5],[12.36,23.46],[12.36,32.99],[10.64,53.81],[3.36,55.43]]] },
    { naam: "1e etage", kort: "1", zones: [{ naam: "Mavo promotie (B26 en B27)", kort: "MAVO", kleur: "#ffd23f", onder: ["B27", "B26"], vlakken: [[601.8, 314.5, 695.0, 311.7, 698.7, 332.1, 706.7, 334.9, 717.0, 400.5, 711.8, 425.0, 612.1, 429.0, 609.0, 407.6, 602.1, 405.2, 596.1, 327.5, 601.5, 321.8], [611.7, 483.4, 721.1, 476.8, 736.5, 582.7, 624.5, 594.5, 621.5, 588.3, 617.7, 588.3]] }],
       kaart: "img/vloer-1.webp", w: 1233, h: 800, plan: "img/plan-1.webp", p3: [0.9016, -0.2958, 27.823, 0.7278, 1.2683, -46.638],
      muur: [[[98.07,75.66],[94.57,60.85],[93.07,60.7],[93.64,57.04],[89.79,56.16],[89.21,57.48],[86.93,57.33],[87.0,55.87],[88.36,55.57],[91.57,48.53],[88.79,35.78],[89.36,31.96],[88.43,29.03],[88.43,25.95],[86.07,18.48],[84.5,17.89],[81.36,4.25],[75.0,3.67],[72.93,11.14],[73.5,16.28],[71.21,16.42],[70.43,18.48],[59.71,18.04],[59.36,15.98],[55.64,15.84],[55.14,17.89],[51.93,17.74],[50.57,8.5],[47.64,6.16],[42.93,6.01],[41.93,12.46],[40.0,12.46],[38.43,15.98],[37.0,15.84],[36.0,21.85],[30.71,21.7],[30.57,16.72],[27.79,13.49],[15.43,13.93],[15.14,15.69],[13.64,16.13],[11.0,54.84],[4.07,56.3],[2.5,70.53],[3.07,76.69],[7.57,76.25],[7.5,73.02],[9.0,72.73],[9.21,75.66],[10.07,76.1],[9.79,82.11],[41.64,78.15],[42.29,96.04],[55.0,93.26],[56.86,89.3],[88.43,82.11],[88.14,79.62],[90.93,81.38],[96.93,79.18],[96.93,76.25]]] },
    { naam: "Zolder", kort: "2", kaart: "img/vloer-2.webp", w: 1210, h: 760, plan: "img/plan-2.webp", p3: [0.7926, -0.2517, 30.913, 0.6399, 1.0794, -39.407],
      muur: [[[95.14,75.37],[90.93,57.04],[86.21,56.74],[86.57,54.55],[87.57,54.11],[87.57,52.49],[90.21,47.51],[87.29,36.07],[87.93,33.28],[84.5,20.09],[83.21,19.79],[80.21,7.62],[78.5,6.6],[73.93,6.6],[70.93,19.94],[69.71,20.09],[69.57,21.7],[63.21,21.55],[60.07,20.53],[59.79,19.35],[56.86,19.21],[53.79,20.97],[52.29,8.06],[44.21,7.33],[44.14,11.73],[42.36,11.73],[41.29,13.2],[41.0,20.09],[38.86,22.58],[37.86,28.15],[33.21,28.15],[33.07,23.46],[32.0,23.31],[31.86,21.7],[25.79,13.34],[20.29,21.11],[19.43,21.11],[19.14,22.73],[17.93,22.87],[15.43,58.06],[9.29,59.09],[8.29,70.38],[21.5,81.09],[27.14,80.06],[29.57,81.09],[42.93,78.74],[43.57,94.72],[55.29,92.08],[56.64,88.71],[89.36,81.23],[92.36,79.77]]] }
  ],
  stops: [
    {
      id: "s01", kort: "Ingang", item: ["🪪", "Schoolpas"], code: "ZON", naam: "Ingang", sub: "Hier begint je missie", etage: 0, x: 35, y: 74,
      clip: "media/s01.mp4", poster: "media/s01.jpg",
      uitleg: "Je komt binnen door de glazen schuifdeuren. Links zit de administratie. In het ronde hokje in de hal zit de conciërge.",
      loop: "Start bij de hoofdingang. Loop door de schuifdeuren naar binnen.",
      // naambordjes in de film: punten = [seconde, x, y] (0 tot 1, midden van het bordje)
      bordjes: [
        { tekst: "Administratie", punten: [[5.2, 0.32, 0.23], [5.5, 0.36, 0.23], [6, 0.5, 0.21], [7, 0.56, 0.19], [8, 0.56, 0.19], [8.5, 0.4, 0.2], [8.8, 0.32, 0.2]] },
        { tekst: "Conciërge", punten: [[12.9, 0.68, 0.51], [13.5, 0.66, 0.54], [14, 0.62, 0.57], [15, 0.55, 0.63], [16.2, 0.46, 0.69]] }
      ],
      opdrachten: [
        { type: "beeldquiz", vraag: "Heb je goed gekeken? Drie korte vragen.", rondes: [
          { v: "Welke foto is de administratie?", beelden: [["img/quiz/administratie.jpg", "Kantoor achter twee grote ramen"], ["img/quiz/concierge.jpg", "Rond hokje met een glazen wand"], ["img/quiz/aula.jpg", "Ruimte met lange tafels"], ["img/quiz/bibliotheek.jpg", "Balie onder houten balken"]], goed: 0, uitleg: "Klopt! De administratie zit links na de schuifdeuren." },
          { v: "Waar zit de conciërge?", beelden: [["img/quiz/concierge.jpg", "Rond hokje met een glazen wand"], ["img/quiz/administratie.jpg", "Kantoor achter twee grote ramen"], ["img/quiz/bibliotheek.jpg", "Balie onder houten balken"], ["img/quiz/aula.jpg", "Ruimte met lange tafels"]], goed: 0, uitleg: "Klopt! De conciërge zit in het ronde hokje in de hal." },
          { v: "Wanneer ga je naar de conciërge?", opties: ["Als je iets kwijt bent", "Als je een boek wilt lenen", "Als je muziek wilt maken", "Als je proefjes wilt doen"], goed: 0, uitleg: "Goed! Ben je iets kwijt of weet je de weg niet? De conciërge helpt je." }
        ] }
      ]
    },
    {
      id: "s02", kort: "Hal 1", item: ["📅", "Rooster"], code: "BOOT", naam: "Hal 1", sub: "Het hart van de school", etage: 0, x: 46, y: 55,
      clip: "media/s02.mp4", poster: "media/s02.jpg",
      uitleg: "In de pauze zit je hier op de oranje zitplekken. Op het scherm aan de muur staat of een les uitvalt of verplaatst is.",
      loop: "Loop langs het hokje van de conciërge de grote hal in.",
      opdrachten: [
        { type: "scherm", vraag: "Jij zit in klas 1B. Zoek je lokaal en ren erheen voor de bel gaat!", start: "Kijk op het scherm en tik op de goede deur.", rondes: [
          { v: "Het 2e uur begint. Welke deur?", sec: 25, rijen: [["1e uur", "1B", "Engels", "B15"], ["2e uur", "1A", "Biologie", "B05"], ["2e uur", "1B", "Wiskunde", "B03 → B22"], ["2e uur", "1C", "Frans", "B16"], ["3e uur", "1B", "Geschiedenis", "B14"]],
            opties: ["B22", "B03", "B05", "B16"], goed: 0, uitleg: "Goed gezien! Jouw les is verplaatst van B03 naar B22.", fout: "Dicht! Zoek klas 1B bij het 2e uur." },
          { v: "Het 4e uur begint. Welke deur?", sec: 20, rijen: [["3e uur", "1B", "Biologie", "B05"], ["4e uur", "1A", "Engels", "B15"], ["4e uur", "1B", "Frans", "valt uit"], ["4e uur", "1C", "Wiskunde", "B03"], ["5e uur", "1B", "Wiskunde", "B22"]],
            opties: ["Aula", "B15", "B03", "B22"], goed: 0, uitleg: "Ja! Frans valt uit. Je kunt even naar de aula.", fout: "Dicht! Zoek klas 1B bij het 4e uur." },
          { v: "Het 5e uur begint. Welke deur?", sec: 15, rijen: [["4e uur", "1B", "Engels", "B15"], ["5e uur", "1C", "Biologie", "B05 → B04"], ["5e uur", "1D", "Tekenen", "valt uit"], ["5e uur", "1A", "Duits", "B18"], ["5e uur", "1B", "Biologie", "B04 → B05"], ["6e uur", "1B", "Frans", "B16"]],
            opties: ["B05", "B04", "B18", "Aula"], goed: 0, uitleg: "Knap! Jouw les ging van B04 naar B05.", fout: "Dicht! Zoek klas 1B bij het 5e uur." },
          { v: "In welke app zien leerlingen hun rooster en lesuitval?", tip: "Weet je het niet? Vraag het aan iemand van de school!",
            opties: ["Magister", "Teams", "WhatsApp", "YouTube"], goed: 0, uitleg: "Klopt! In Magister zie je je rooster. Ook als een les uitvalt of verandert.", fout: "Nee. Vraag het aan iemand om je heen." }
        ] }
      ]
    },
    {
      id: "s03", kort: "Kluisjes", item: ["🔑", "Kluissleutel"], code: "KAAS", naam: "De kluisjes", sub: "Jouw eigen kluisje", etage: 0, x: 27, y: 56,
      clip: "media/s03.mp4", poster: "media/s03.jpg",
      uitleg: "Iedere leerling krijgt een eigen kluisje. Daar gaan je jas, je tas en je boeken in. Zo hoef je niet alles mee te sjouwen.",
      loop: "Loop vanuit de hal naar de oranje kluisjes.",
      opdrachten: [
// De antwoorden hangen als kaart op de echte kluisjes: qr/kluisjes.pdf (maken met tools/maak-stickers.js).
        // Elk gezin krijgt 4 van de 8 vragen, in een eigen volgorde. kaart = [plaatje, vraag, cijfer, zin op de kaart].
        // instinkers = kaarten met hetzelfde plaatje, maar een zin die bij geen vraag hoort: [plaatje, cijfer, zin]. tijd = seconden.
        // Iets veranderd aan kaarten of instinkers? Dan opnieuw printen.
        { type: "kluisjacht", vraag: "Kraak het slot voor de tijd om is! De antwoorden hangen op de echte kluisjes. Pas op, er hangen ook instinkers.", aantal: 4, tijd: 180, kaarten: [
          ["s14", "Hoeveel etages heeft dit gebouw?", 3, "Dit gebouw heeft 3 etages."],
          ["s08", "Het oude gebouw is van 192…", 6, "Het oude gebouw is van 1926."],
          ["s03", "Hoeveel cijfers heeft de grote kluis?", 4, "De grote kluis heeft 4 cijfers."],
          ["s09", "Het skelet staat in lokaal B0…", 5, "Het skelet staat in lokaal B05."],
          ["s12", "Tekenen krijg je in lokaal B2…", 9, "Tekenen krijg je in lokaal B29."],
          ["s13", "De bibliotheek is lokaal B3…", 1, "De bibliotheek is lokaal B31."],
          ["s06", "Handvaardigheid is lokaal B1…", 2, "Handvaardigheid is lokaal B12."],
          ["s15", "Aardrijkskunde krijg je in lokaal B2…", 7, "Aardrijkskunde krijg je in lokaal B27."]
        ], instinkers: [
          ["s14", 2, "De nieuwbouw boven begint bij lokaal B22."],
          ["s08", 1, "Economie krijg je in lokaal B01."],
          ["s03", 1, "Elke leerling krijgt 1 eigen kluisje."],
          ["s09", 6, "Scheikunde krijg je in lokaal B06."],
          ["s12", 2, "Naar de tekenzolder ga je 2 trappen op."],
          ["s13", 2, "Naar de bibliotheek ga je 2 trappen op."],
          ["s06", 0, "De werkplaats is op etage 0, de begane grond."],
          ["s15", 6, "Geschiedenis krijg je in lokaal B26."]
        ] }
      ]
    },
    {
      id: "s04", kort: "Aula", item: ["🎹", "Bladmuziek"], code: "MAAN", naam: "De aula", sub: "Pauze en voorstellingen", etage: 0, x: 16, y: 59, cijfer: 1,
      clip: "media/s04.mp4", poster: "media/s04.jpg",
      uitleg: "In de aula eet en drink je in de pauze. Er staat een piano. Soms is hier een voorstelling. Onze school heeft een dansklas: elk jaar maken die leerlingen een dansvoorstelling.",
      loop: "Loop langs de kluisjes naar de grote ruimte met de lange tafels.",
      opdrachten: [
        { type: "piano", vraag: "Speel de melodie na op de piano, drie keer. Daarna geef je een concert!" }
      ]
    },
    {
      id: "s05", kort: "Eten en drinken", item: ["🥤", "Drinkfles"], code: "TAART", uit: true, naam: "Eten en drinken", sub: "Even pauze", etage: 0, x: 33, y: 42,
      clip: "media/s05.mp4", poster: "media/s05.jpg",
      uitleg: "Hier staan twee automaten: één voor drinken en één voor snacks. Je mag ook je eigen lunch meenemen.",
      loop: "Loop vanuit de aula terug richting de hal. Je komt langs de automaten.",
      opdrachten: [
        { type: "automaat", vraag: "Je hebt 3 euro spelgeld. Kies een drankje en een snack, maar geef niet te veel uit!" }
      ]
    },
    {
      id: "s06", kort: "Handvaardigheid", item: ["🔨", "Hamer"], code: "HAAS", naam: "Handvaardigheid", sub: "Lokaal B12", etage: 0, x: 53, y: 69,
      clip: "media/s06.mp4", poster: "media/s06.jpg",
      uitleg: "Dit lokaal is een echte werkplaats, met werkbanken en bankschroeven. Hier maak je dingen met je handen. In de vitrine staat werk van leerlingen.",
      loop: "Loop terug naar de hal en zoek lokaal B12.",
      opdrachten: [
        { type: "schuif", vraag: "Bekijk eerst de foto van de werkplaats. Maak hem daarna na met de stukjes.", beeld: "media/s06.jpg" }
      ]
    },
    {
      id: "s20", kort: "Rector en docentenkamer", item: ["🤝", "Hulpkaart"], code: "BEER", naam: "Hal 2: wie helpt jou?", sub: "Rector, leerjaarcoördinator en docenten", etage: 0, x: 40, y: 25,
      clip: "media/s20.mp4", poster: "media/s20.jpg",
      uitleg: "Hal 2 ligt in het oude gebouw uit 1926. Het is een monument. De rector is de baas van de school. Heb je een vraag of ruzie? Dan ga je eerst naar je mentor. Lukt het samen niet, dan helpt de leerjaarcoördinator. Hier is ook de docentenkamer.",
      loop: "Loop vanuit de hal verder het oude gebouw in, naar de rode deuren.",
      // de stem heeft stiltes, dus hier staan de ondertitels met hun begintijd (seconden in de stem)
      ondertitels: [[0, "Dit is Hal 2, in het oude gebouw."], [2.6, "Daar zit de leerjaarcoördinator van de mavo."], [7.5, "Kijk naar het glas-in-loodraam en de kunst aan de muur."], [10.8, ""], [12.4, "Daar zit de rector."], [14.4, ""], [16.6, "En dan hebben we daar de docentenkamer."]],
      bordjes: [
        { tekst: "Leerjaarcoördinator", punten: [[2.7, 0.36, 0.255], [5, 0.37, 0.25], [6.8, 0.36, 0.255]] },
        { tekst: "Glas in lood", punten: [[7.2, 0.24, 0.23], [10.6, 0.24, 0.23]] },
        { tekst: "Rector", punten: [[12.3, 0.52, 0.27], [12.8, 0.47, 0.27], [13.6, 0.34, 0.27], [14.2, 0.3, 0.27]] },
        { tekst: "Docentenkamer", punten: [[16.7, 0.74, 0.22], [17, 0.74, 0.22], [18.5, 0.72, 0.27], [20.7, 0.72, 0.27]] }
      ],
      opdrachten: [
        { type: "koppel", vraag: "Wie helpt je? Veeg elk kaartje naar de goede deur.",
          links: ["Je wilt hulp bij je huiswerk", "Je hebt ruzie in de klas", "Je mentor en jij komen er samen niet uit", "Wie is de baas van de school?"],
          rechts: ["Huiswerkklas", "Mentor", "Leerjaarcoördinator", "Rector"],
          meer: [{ links: ["Je bent je gymtas kwijt", "Je weet niet welk boek je wilt lezen", "Een docent wil even pauze", "Jij hebt pauze"],
            rechts: ["Conciërge", "Bibliotheek", "Docentenkamer", "Aula"] }] },
        { type: "licht", titel: "De donkere docentenkamer", vraag: "De docentenkamer zit op slot en het licht is uit! Zoek met je zaklamp de code.", beeld: "img/quiz/docentenkamer.jpg",
          plekken: [[41, 40], [42, 68], [68, 39], [67, 70], [90, 38], [87, 73], [14, 66], [15, 20]], deur: { vlak: [49, 21.4, 79.4, 18.7, 75.4, 91.4, 48, 86.4], scharnier: 77 } }
      ]
    },
    {
      id: "s08", kort: "Economie en wiskunde", item: ["🧮", "Rekenmachine"], code: "DRAAK", naam: "De gang met B01 tot B07", sub: "Elke les een ander lokaal", etage: 0, x: 60, y: 27,
      clip: "media/s08.mp4", poster: "media/s08.jpg",
      uitleg: "In deze gang krijg je economie, wiskunde, biologie, natuurkunde en scheikunde. Anders dan op de basisschool loop je elke les naar een ander lokaal.",
      loop: "Loop vanuit Hal 2 de gang in. Je ziet lokalen met een B en een nummer.",
      opdrachten: [
        { type: "gang", vraag: "Elke les een ander lokaal! Ren door de gang naar het goede lokaal.", lessen: [["Economie", "B01"], ["Wiskunde", "B03"], ["Biologie", "B05"], ["Scheikunde", "B06"]], lokalen: ["B01", "B02", "B03", "B04", "B05", "B06", "B07"] }
      ]
    },
    {
      id: "s09", kort: "Biologie", item: ["🦴", "Botje"], code: "PAARD", naam: "Biologie", sub: "Lokaal B05", etage: 0, x: 67, y: 6,
      clip: "media/s09.mp4", poster: "media/s09.jpg",
      uitleg: "In dit biologielokaal staat een skelet. De stoelen lopen omhoog, net als in een klein theater. Zo ziet iedereen de proeftafel goed.",
      loop: "Loop de gang door tot het einde. Daar is B05.",
      opdrachten: [
        { type: "skelet", vraag: "Het skelet is uit elkaar gevallen! Sleep elk bot naar de goede plek." }
      ]
    },
    {
      id: "s16", kort: "Het lab", item: ["🥽", "Labbril"], code: "KROON", naam: "Het lab", sub: "Scheikunde en natuurkunde, B06", etage: 0, x: 76, y: 10, cijfer: 9,
      clip: "media/s16.mp4", poster: "media/s16.jpg",
      uitleg: "In B06 en B07 krijg je scheikunde en natuurkunde. Daar doe je zelf proefjes. In de gang staan glazen kasten met spullen om te bekijken.",
      loop: "Loop vanaf de biologie de hoek om, langs de glazen kasten.",
      opdrachten: [
        // De kaarten hangen echt bij het lab: qr/lab.pdf (maken met tools/maak-labkaarten.js). kaarten = [zin, afzender, klopt].
        // recept = de goede volgorde. Verander je iets, dan opnieuw printen.
        { type: "lab", vraag: "Maak een bruisbal! De aanwijzingen hangen bij het lab. Alleen de kaarten van Professor Bruis kloppen.",
          recept: ["soda", "zuur", "kleur", "geur", "water"], kaarten: [
          ["Begin met de soda.", "Professor Bruis", true],
          ["Het citroenzuur komt vlak na de soda.", "Professor Bruis", true],
          ["De kleurstof komt precies in het midden.", "Professor Bruis", true],
          ["Het geurtje gaat erin vlak voor het water.", "Professor Bruis", true],
          ["Water komt als laatste. Dan pas gaat het bruisen!", "Professor Bruis", true],
          ["Begin met het water.", "Professor Bluf", false],
          ["De kleurstof komt als eerste.", "Een onbekende", false],
          ["Met zout bruist het veel harder.", "Dat zei iemand op de gang", false],
          ["Doe er olie bij, vlak na de soda.", "Professor Bluf", false],
          ["Het citroenzuur mag je overslaan.", "Gezien op internet", false]
        ] }
      ]
    },
    {
      id: "s17", kort: "Wiskunde, B08 en B09", item: ["📐", "Geodriehoek"], code: "WOLK", naam: "Nieuwbouw beneden", sub: "B08 tot B11", etage: 0, x: 78, y: 46,
      clip: "media/s17.mp4", poster: "media/s17.jpg",
      uitleg: "Dit is de begane grond van het nieuwe gebouw. In B08 en B09 krijg je wiskunde. De vier lokalen B08 tot B11 zijn voor de nieuwe HV-leerlijn. Door de grote ramen kijk je op de binnentuin.",
      loop: "Loop naar het nieuwe gebouw aan de andere kant van de binnentuin.",
      opdrachten: [
        { type: "getal", vraag: "Trek de bal naar achteren en laat los. Bij een som raak je de uitkomst." }
      ]
    },
    {
      id: "s19", kort: "Binnentuin", item: ["🍃", "Blaadje"], code: "BLAD", naam: "De binnentuin", sub: "Buiten pauze houden", etage: 0, x: 66, y: 38,
      clip: "media/s19.mp4", poster: "media/s19.jpg",
      uitleg: "Midden tussen het oude en het nieuwe gebouw ligt de binnentuin. Is het mooi weer? Dan kun je hier in de pauze zitten.",
      loop: "Kijk door de grote ramen van de nieuwbouw, of loop naar de deur van de binnentuin.",
      opdrachten: [
        { type: "vang", vraag: "Pauze-spel! Vang in 20 seconden zo veel mogelijk blaadjes. Een gouden blad is 3 punten." }
      ]
    },
    {
      id: "s10", kort: "Talen", item: ["📖", "Woordenboek"], code: "SOEP", naam: "1e etage: de talen", sub: "Engels, Frans en Duits", etage: 1, x: 53, y: 30,
      clip: "media/s10.mp4", poster: "media/s10.jpg",
      uitleg: "Op de eerste etage krijg je talen, zoals Engels, Frans en Duits. Ook geschiedenis heeft hier lokalen. Je jas hangt aan de kapstok in de gang, niet in het lokaal.",
      loop: "Ga de trap op naar de eerste etage. Volg de gang met de oranje deuren.",
      opdrachten: [
        { type: "koppel", spreek: true, vraag: "Ken jij vier talen? Veeg elk zinnetje naar de goede taal.",
          links: ["Hello", "Bonjour", "Guten Tag", "Hallo"],
          rechts: ["Engels", "Frans", "Duits", "Nederlands"],
          talen: ["en-GB", "fr-FR", "de-DE", "nl-NL"],
          // elke keer twee andere rijtjes hieruit; "wissel" = ronde 3, waarin de talen na elk goed antwoord van plek wisselen
          wissel: true, meer: [
            { links: ["Thank you very much", "Merci beaucoup", "Vielen Dank", "Dank je wel"], rechts: ["Engels", "Frans", "Duits", "Nederlands"] },
            { links: ["My name is Sam", "Je m'appelle Sam", "Ich heiße Sam", "Ik heet Sam"], rechts: ["Engels", "Frans", "Duits", "Nederlands"] },
            { links: ["How are you?", "Comment ça va ?", "Wie geht es dir?", "Hoe gaat het?"], rechts: ["Engels", "Frans", "Duits", "Nederlands"] },
            { links: ["See you tomorrow", "À demain", "Bis morgen", "Tot morgen"], rechts: ["Engels", "Frans", "Duits", "Nederlands"] },
            { links: ["I am twelve years old", "J'ai douze ans", "Ich bin zwölf Jahre alt", "Ik ben twaalf jaar"], rechts: ["Engels", "Frans", "Duits", "Nederlands"] }] }
      ]
    },
    {
      id: "s18", kort: "B19 tot B21", item: ["💡", "Lampje"], code: "VONK", uit: true, naam: "B19, B20 en B21", sub: "Natuurkunde en Nederlands", etage: 1, x: 62, y: 13,
      clip: "media/s18.mp4", poster: "media/s18.jpg",
      uitleg: "In B19 krijg je natuurkunde en scheikunde. Daar laat de docent proefjes zien. In B20 en B21 krijg je Nederlands.",
      loop: "Loop op de eerste etage door de gang van het oude gebouw tot het einde.",
      opdrachten: [
        { type: "stroom", vraag: "B19: maak de stroomkring dicht, zodat het lampje gaat branden." }
      ]
    },
    {
      id: "s11", kort: "Computerlokaal", item: ["💻", "Laptop"], code: "KAT", naam: "Het computerlokaal", sub: "Toetsen op de computer", etage: 1, x: 32, y: 41,
      clip: "media/s11.mp4", poster: "media/s11.jpg",
      uitleg: "Hier staan rijen computers met blauwe schotten ertussen. Je gebruikt ze voor lessen en voor toetsen op de computer. Hier krijg je ook informatiekunde.",
      loop: "Blijf op de eerste etage en loop naar het computerlokaal.",
      opdrachten: [
        { type: "typen", vraag: "De woorden vallen! Tik de letters in de goede volgorde.", woorden: ["muis", "teams", "scherm", "laptop", "toetsen", "inloggen", "internet", "magister"] }
      ]
    },
    {
      id: "s14", kort: "Nieuwbouw", item: ["🚪", "Gele deur"], code: "VIS", naam: "De nieuwbouw", sub: "B22 tot B25", etage: 1, x: 67, y: 47, cijfer: 2,
      clip: "media/s14.mp4", poster: "media/s14.jpg",
      uitleg: "Dit is het nieuwe deel van de school, met gele deuren en grote ramen. Hier krijg je onder andere Nederlands, Engels en wiskunde.",
      loop: "Loop van het oude gebouw naar de nieuwbouw. De vloer wordt glad en grijs.",
      opdrachten: [
        { type: "tas", vraag: "Elke dag andere lessen. Wat gaat er mee in je tas?", seconden: 6,
          dagen: [{ naam: "Maandag", vakken: ["Wiskunde", "Gym"] }, { naam: "Dinsdag", vakken: ["Talen", "Aardrijkskunde"] }, { naam: "Woensdag", vakken: ["Gym", "Talen"] }],
          altijd: [["@ipad", "iPad"], ["@oplader", "Oplader van je iPad"], ["🥪", "Broodtrommel"], ["✏️", "Etui"], ["💧", "Waterfles"]],
          nooit: [["🎮", "Spelcomputer"], ["🧸", "Knuffelbeer"], ["🐹", "Hamster"], ["🎧", "Koptelefoon"]],
          vakken: { "Wiskunde": [["@geo", "Geodriehoek"], ["@passer", "Passer"], ["@reken", "Rekenmachine"]], "Gym": [["👟", "Gymschoenen"], ["👕", "Sportkleding"]], "Talen": [["📖", "Woordenboek"], ["📕", "Leesboek"]], "Aardrijkskunde": [["🗺️", "Atlas"]] } }
      ]
    },
    {
      id: "s15", kort: "Geschiedenis en aardrijkskunde", item: ["🌍", "Wereldbol"], code: "UIL", naam: "De lift, B26 en B27", sub: "Geschiedenis en aardrijkskunde", etage: 1, x: 49, y: 60,
      clip: "media/s15.mp4", poster: "media/s15.jpg",
      uitleg: "Aan het eind van de gang is de lift, voor leerlingen die niet goed kunnen traplopen. In B26 krijg je geschiedenis. In B27 krijg je aardrijkskunde. Hier komt ook de mavo promotie.",
      loop: "Loop de gang van de nieuwbouw helemaal uit. Aan het eind zie je de liftdeur.",
      opdrachten: [
        { type: "lift", vraag: "Houd de knop vast om te rijden. Stop gelijk met de vloer." }
      ]
    },
    {
      id: "s12", kort: "Tekenzolder", item: ["🎨", "Penseel"], code: "TAS", naam: "De tekenzolder", sub: "Tekenen en CKV, B29 en B30", etage: 2, x: 47, y: 33, cijfer: 6,
      clip: "media/s12.mp4", poster: "media/s12.jpg",
      uitleg: "Dit lokaal ligt onder het dak, met oranjerode balken en dakramen. Hier krijg je tekenen en CKV. Je werkt aan een ezel.",
      loop: "Ga de trap op naar de zolder, helemaal bovenin.",
      opdrachten: [
        { type: "teken", vraag: "Jij bent de kunstenaar! Teken je droomlokaal. Wat staat er allemaal in?" }
      ]
    },
    {
      id: "s13", kort: "Bibliotheek", item: ["📚", "Bibliotheekpas"], code: "GOUD", naam: "Bibliotheek en studiezaal", sub: "B31, de finale", etage: 2, x: 73, y: 20,
      clip: "media/s13.mp4", poster: "media/s13.jpg",
      uitleg: "De bibliotheek op zolder is helemaal vernieuwd. Er zijn fijne plekken om te lezen en een stille ruimte om te werken. Weet je niet welk boek je wilt? Vrijwilligers helpen je kiezen. Na de les kun je hier naar de huiswerkklas. Ook bij dyslexie krijg je hier hulp.",
      loop: "Blijf op de zolder en loop naar B31.",
      opdrachten: [
        { type: "woord", vraag: "Zet de letters goed. Het zijn woorden uit de bibliotheek.", woorden: ["BOEK", "LEZEN", "HUISWERK"] }
      ]
    },
    {
      // na: in de route komt deze plek na s16. Hij staat achteraan, zodat oude links met een nummer blijven kloppen.
      id: "s21", na: "s16", kort: "Natuurkunde", item: ["💡", "Lampje"], code: "LAMP", naam: "Het natuurkundelokaal", sub: "Lokaal B07, naast het lab", etage: 0, x: 82, y: 20,
      clip: "media/s21.mp4", poster: "media/s21.jpg",
      uitleg: "Lokaal B07 ligt naast het lab. Hier krijg je vaak natuurkunde. Je leert bijvoorbeeld hoe stroom werkt.",
      loop: "Loop langs de glazen kasten naar de volgende oranje deur.",
      opdrachten: [
        { type: "stroom", vraag: "Laat de stroom rondgaan voor de batterij leeg is." }
      ]
    }
  ],
  // Speelhal: korte spelletjes die je overal kunt spelen, ook zonder QR-code.
  speelhal: [
    { type: "goedfout", vraag: "Hoeveel weet jij al van de school?", seconden: 45, aantal: 8, zinnen: [
      ["Elke leerling krijgt een eigen kluisje.", true],
      ["Je jas neem je mee het lokaal in.", false],
      ["Bij de ingang zit de administratie.", true],
      ["Je blijft de hele dag in hetzelfde lokaal.", false],
      ["In de aula eet en drink je in de pauze.", true],
      ["Bij natuurkunde en scheikunde doe je zelf proefjes.", true],
      ["De lift is voor iedereen die haast heeft.", false],
      ["In de bibliotheek kun je boeken lenen.", true],
      ["In de huiswerkklas maak je je huiswerk.", true],
      ["Je eigen lunch meenemen mag niet.", false],
      ["De rector is de baas van de school.", true],
      ["Op het scherm in de hal zie je of een les uitvalt.", true]
    ] },
    { type: "memory", vraag: "Zoek de paren: een vak en het ding dat erbij hoort.", paren: [
      ["Wiskunde", "➗"], ["Biologie", "🦴"], ["Scheikunde", "🧪"], ["Tekenen", "🎨"], ["Talen", "💬"], ["Aardrijkskunde", "🌍"]
    ] },
    { type: "etage", vraag: "Op welke etage ligt deze plek?", etages: ["Begane grond", "1e etage", "Zolder"], plekken: [
      ["De aula", 0], ["Tekenen en CKV", 2], ["De bibliotheek", 2], ["Biologie", 0], ["Engels, Frans en Duits", 1], ["Het computerlokaal", 1]
    ] },
    // vragen met eigen antwoorden: opties[0] is goed, de app schudt ze. "beeld" is een foto uit de eigen films.
    { type: "etage", titel: "Welk vak?", icoon: "🎒", vraag: "Bij welk vak hoort dit? Kijk goed naar de foto's.", plekken: [
      { v: "Welk vak krijg je in dit lokaal?", beeld: "img/quiz/banken.jpg", alt: "Lokaal met rijen banken die steeds hoger staan", opties: ["Biologie", "Dans", "Geschiedenis", "Gym"] },
      { v: "Dit lokaal ligt op zolder. Heel veel kinderen kunnen er tegelijk aan het werk.", beeld: "img/quiz/zolder.jpg", alt: "Groot lokaal met schuine wanden, rode balken en lange tafels", opties: ["Tekenen", "Biologie", "Dans", "Wiskunde"] },
      { v: "Welk vak krijg je hier?", beeld: "img/quiz/werkplaats.jpg", alt: "Werkplaats met zware tafels en blauwe klemmen", opties: ["Handvaardigheid", "Scheikunde", "Tekenen", "Economie"] },
      { v: "In klas 1 en 2 draag je hierbij een shirt van school.", opties: ["Gym", "Dans", "Scheikunde", "Handvaardigheid"] },
      { v: "Je oefent lang en dan komt er een grote voorstelling.", opties: ["Dans", "Gym", "Economie", "Biologie"] },
      { v: "Je bedenkt wat een koek in jouw winkel moet kosten.", opties: ["Economie", "Handvaardigheid", "Biologie", "Geschiedenis"] },
      { v: "Waarom valt er in de bergen zo veel sneeuw?", opties: ["Aardrijkskunde", "Biologie", "Geschiedenis", "Economie"] },
      { v: "Je leest een brief van een soldaat uit 1944.", opties: ["Geschiedenis", "Economie", "Aardrijkskunde", "Tekenen"] }
    ] },
    { type: "basket", vraag: "Gym: hoe vaak gooi jij raak?", seconden: 45, doel: 8 },
    // Uit stop s18 (die staat uit, de film was dezelfde als s10). Achteraan gezet, zodat de opgeslagen voortgang klopt.
    { type: "stroom", vraag: "Natuurkunde: laat de stroom rondgaan voor de batterij leeg is." },
    // Achteraan, zodat de opgeslagen voortgang klopt. zinnen: [zin, nummer van de taal, wat het betekent]
    { type: "talenrace", vraag: "Lees de zin. Is het Frans, Duits of Spaans?", seconden: 45, doel: 10, zinnen: [
      ["Où est la bibliothèque ?", 0, "Waar is de bibliotheek?"],
      ["Wo ist die Bibliothek?", 1, "Waar is de bibliotheek?"],
      ["¿Dónde está la biblioteca?", 2, "Waar is de bibliotheek?"],
      ["J'ai oublié mon livre.", 0, "Ik ben mijn boek vergeten."],
      ["Ich habe mein Buch vergessen.", 1, "Ik ben mijn boek vergeten."],
      ["He olvidado mi libro.", 2, "Ik ben mijn boek vergeten."],
      ["Nous mangeons à midi.", 0, "We eten om twaalf uur."],
      ["Wir essen um zwölf Uhr.", 1, "We eten om twaalf uur."],
      ["Comemos a las doce.", 2, "We eten om twaalf uur."],
      ["Tu viens avec moi ?", 0, "Kom je met mij mee?"],
      ["Kommst du mit mir?", 1, "Kom je met mij mee?"],
      ["¿Vienes conmigo?", 2, "Kom je met mij mee?"],
      ["Il fait beau aujourd'hui.", 0, "Het is vandaag mooi weer."],
      ["Heute ist schönes Wetter.", 1, "Het is vandaag mooi weer."],
      ["Hoy hace buen tiempo.", 2, "Het is vandaag mooi weer."],
      ["Quel âge as-tu ?", 0, "Hoe oud ben je?"],
      ["Wie alt bist du?", 1, "Hoe oud ben je?"],
      ["¿Cuántos años tienes?", 2, "Hoe oud ben je?"]
    ] },
    { type: "dans", vraag: "Onze school heeft een dansklas. Dans jij ook op de maat?", stappen: 24 },
    // Vellesan Freeride (snowboard/nieuw), zonder vragen
    { type: "sneeuw", vraag: "Gym (LO), maar dan in de sneeuw! Pak 5 V's van het Vellesan voor de tijd om is.", seconden: 60, doel: 5 },
    { type: "race", vraag: "De dief van de schoolbel vlucht! Rij erachteraan en pak hem." },
    // de moves nadoen, met de telefoon in je hand (of vegen en pijltjes)
    { type: "dansmee", vraag: "Doe de danser na! Maak elke move precies op de maat." }
  ],
  bonus: [
    { id: "b1", uit: true, code: "RAKET", naam: "De grote trap", clip: "media/b1.mp4", poster: "media/b1.jpg", uitleg: "De monumentale trap uit 1926. Let op de koperen leuning en de zwarte stenen treden." },
    { id: "b2", uit: true, code: "DONUT", naam: "De toren", clip: "media/b2.mp4", poster: "media/b2.jpg", uitleg: "Het trappenhuis in de toren. Kijk omhoog: het plafond heeft acht kanten." },
    { id: "b3", uit: true, code: "BRUG", naam: "Van oud naar nieuw", clip: "media/b3.mp4", poster: "media/b3.jpg", uitleg: "Hier gaat het oude gebouw over in de nieuwbouw. Kijk naar de vloer: eerst tegels, daarna glad en grijs." }
  ]
};
