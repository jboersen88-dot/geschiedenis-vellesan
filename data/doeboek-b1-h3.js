/* Doe-boek boekje 1, hoofdstuk 3 "De sociale verhoudingen in Nederland": 27 vragen in 5 blokken,
   voor boekje-2/doeboek.html?b=1&h=3 (dezelfde doe-boekpagina als boekje 2).
   De docent heeft voor H3 (nog) geen eigen doe-boek. Dit doe-boek is op 12 dec 2026 gemaakt bij zijn 27 dia's van H3
   (slides/H3). Alle feiten en jaartallen komen van die dia's. Nog niet door de docent gecontroleerd.
   Velden: zie het script in boekje-2/doeboek.html. Stellingen heten "Goed of fout".
   LET OP: alles in dit bestand (ook k, m en p) is zichtbaar in de broncode van de pagina. */
window.DOEBOEK={key:"gv-doeboek-b1-h3",h:3,titel:"De sociale verhoudingen in Nederland",
boek:"Boekje 1",dias:"../app.html#H3",lab:"../app.html#lab",terug:"../boekje-1.html",
hv:"Hoe veranderden de sociale verhoudingen in Nederland door de Industriële Revolutie?",
par:"H3 De sociale verhoudingen in Nederland",ai:["H3"],
blokken:[
{t:"Start",p:"de arbeider",s:"Hoort bij dia 1 – 4 van de PowerPoint. De slechte situatie van de arbeider."},
{t:"1 · Kinderwetje",p:"en leerplicht",s:"Hoort bij dia 5 – 9. Kritiek, Van Houten en de eerste sociale wetten."},
{t:"2 · Samen sterk",p:"vakbond en SDAP",s:"Hoort bij dia 10 – 12. Vakbonden, Troelstra en het kiesrecht."},
{t:"3 · Oorlog en daarna",p:"1914 – 1929",s:"Hoort bij dia 13 – 24. Neutraal, de bon, angst voor het communisme en de cao."},
{t:"Afsluiting",p:"crisisjaren",s:"Hoort bij dia 25 – 27. De beurskrach, Colijn en de hoofdvraag."}],
vragen:[
{n:1,b:0,d:"4",l:"Meerkeuze · meerdere goed",v:"Wat hoort bij de slechte situatie van de arbeider? Meerdere antwoorden zijn goed.",t:"mm",o:["Lage lonen","Lange werkdagen","Veel vakantiedagen","Korte pauzes"],m:[0,1,3]},
{n:2,b:0,d:"4",l:"Leg uit",v:"Kijk op de dia. Waardoor waren de lonen van de arbeiders laag?",t:"ta",p:["Er was een heel groot overschot aan werknemers."]},
{n:3,b:0,d:"4",l:"Begrip",v:"Wat wordt bedoeld met de sociale kwestie? Schrijf het in één zin.",t:"ta",p:["De slechte situatie van de arbeider."]},
{n:4,b:1,d:"5",l:"Meerkeuze",v:"Wie gaven kritiek op de situatie van de arbeiders?",t:"mc",o:["Fabriekseigenaren en bankiers","Koningen, ministers en rechters","Journalisten, artsen en pastoors","Soldaten, boeren en vissers"],k:2},
{n:5,b:1,d:"7",l:"Meerkeuze",v:"Wie maakte het Kinderwetje?",t:"mc",o:["Pieter Jelles Troelstra","Hendrikus Colijn","Samuel van Houten","Anton Philips"],k:2},
{n:6,b:1,d:"7 – 9",l:"Jaartallen",v:"Kijk op de dia's. Typ alleen het getal.",t:"fl",f:[{l:"a. Jaar van het Kinderwetje",k:1874,num:1,w:120},{l:"b. Kinderen onder de … jaar mochten niet meer in de fabriek werken",k:12,num:1,w:120},{l:"c. Jaar van de leerplicht",k:1901,num:1,w:120}]},
{n:7,b:1,d:"8",l:"Goed of fout",v:"Het Kinderwetje was een goed idee, maar… Goed of fout?",t:"jo",ch:["Goed","Fout"],items:[["Op het platteland werkten kinderen gewoon door.","Goed"],["In winkels mochten kinderen niet meer werken.","Fout"],["Er werd streng gecontroleerd en gestraft.","Fout"],["Ouders konden het geld van hun kinderen niet missen.","Goed"]]},
{n:8,b:1,d:"9",l:"Oorzaak en gevolg",v:"Waardoor verdween de kinderarbeid? Maak de keten af. Kies de goede zin in elk vak.",t:"ke",steps:["Tussen 1880 en 1900 stijgen de lonen",1,2,"Er is geen kinderarbeid meer"],bank:["Ouders verdienen genoeg geld","Kinderen kunnen naar school","De fabrieken gaan dicht"],k:["Ouders verdienen genoeg geld","Kinderen kunnen naar school"]},
{n:9,b:2,d:"10",l:"Meerkeuze",v:"Wat is een vakbond?",t:"mc",o:["Bazen die samen de lonen laag willen houden","Arbeiders die samenwerken, vaak per bedrijfstak","Ministers die samen de wetten gaan maken","Winkels die samen de prijzen afspreken"],k:1},
{n:10,b:2,d:"10",l:"Leg uit",v:"Vakbonden sparen geld. Waarvoor is dat geld?",t:"ta",p:["Om langer te kunnen staken."]},
{n:11,b:2,d:"11",l:"Meerkeuze",v:"Wat was het eerste doel van de SDAP?",t:"mc",o:["De leerplicht afschaffen","Meer fabrieken bouwen","Het communisme invoeren","Algemeen kiesrecht invoeren"],k:3},
{n:12,b:2,d:"11 – 12",l:"Meerkeuze · meerdere goed",v:"Welke sociale wetten wilde de SDAP daarna invoeren? Meerdere antwoorden zijn goed.",t:"mm",o:["Een 8-urige werkdag","Vakantiedagen","Langere werkdagen","Verzekeringen tegen ziekte"],m:[0,1,3]},
{n:13,b:2,d:"11 en 20",l:"Leg uit",v:"De SDAP wilde eerst algemeen kiesrecht en daarna pas sociale wetten. Kijk ook alvast op dia 20. Wat gebeurde er met de SDAP na de invoering van het kiesrecht?",t:"ta",p:["De SDAP kreeg 22 zetels (in 1918).","Nu kon de partij echt iets veranderen."]},
{n:14,b:3,d:"13 – 15",l:"Voordeel of nadeel",v:"Nederland was neutraal in de Eerste Wereldoorlog. Kies bij elke zin: voordeel of nadeel voor Nederland?",t:"jo",ch:["Voordeel","Nadeel"],items:[["Nederland kon handelen met alle landen.","Voordeel"],["Na een paar jaar kon je niet meer varen door de duikboten.","Nadeel"],["Philips werd heel groot.","Voordeel"],["Er was minder productie en handel.","Nadeel"]]},
{n:15,b:3,d:"16",l:"Leg uit",v:"Wat was het distributiestelsel? Waarom kwam het er?",t:"ta",p:["Producten kreeg je alleen met een bon.","Zo werden de producten eerlijk verdeeld."]},
{n:16,b:3,d:"17",l:"Goed of fout",v:"De communisten grepen de macht in Rusland. Goed of fout?",t:"jo",ch:["Goed","Fout"],items:[["Rijke mensen mochten hun bezit houden.","Fout"],["Al het bezit werd van de staat.","Goed"],["Iedereen verdiende evenveel.","Goed"]]},
{n:17,b:3,d:"19",l:"Meerkeuze",v:"Waarom kregen de socialisten na de oorlog meer steun van andere partijen?",t:"mc",o:["Omdat Nederland de oorlog gewonnen had","Uit angst voor een revolutie, zoals in Rusland","Omdat de fabrieken geen winst meer maakten","Omdat er geen vakbonden meer bestonden"],k:1},
{n:18,b:3,d:"20",l:"Cijfers",v:"Kijk op de dia. Typ alleen het getal.",t:"fl",f:[{l:"a. Jaar van het algemeen kiesrecht voor mannen",k:1917,num:1,w:120},{l:"b. Aantal zetels van de SDAP in 1918",k:22,num:1,w:120}]},
{n:19,b:3,d:"22",l:"Begrip",v:"Wat is een cao? Noem ook een bedrijfstak met een cao.",t:"ta",p:["Speciale regels voor een hele bedrijfstak.","Een bedrijfstak, bijvoorbeeld: metaalindustrie, onderwijs of politie."]},
{n:20,b:3,d:"23",l:"Bronvraag",v:"Lees het voorbeeld uit de cao van de metaalindustrie op de dia. Wie betaalt de veiligheidsbril op sterkte?",t:"mc",o:["De werknemer","De werkgever","De vakbond","De overheid"],k:1},
{n:21,b:3,d:"24",l:"Meerkeuze · meerdere goed",v:"Waarom ging het na de Eerste Wereldoorlog goed met Nederland? Meerdere antwoorden zijn goed.",t:"mm",o:["Nederland had geen oorlogsschade","Er was veel handel, vooral in Rotterdam","Nederland had de oorlog gewonnen","Er moest veel gerepareerd worden"],m:[0,1,3]},
{n:22,b:4,d:"25",l:"Volgorde",v:"De beurskrach van 1929. Zet in de goede volgorde. Kies in elk vak een nummer: 1 = eerst, 4 = laatst.",t:"vo",items:[["De handel stopt",3],["De aandelenbeurs stort in",1],["Steeds meer bedrijven gaan failliet",4],["Bedrijven in de Verenigde Staten gaan failliet",2]]},
{n:23,b:4,d:"26",l:"Rekenen met de dia",v:"Kijk op de dia. Typ alleen het getal, in miljard gulden.",t:"fl",f:[{l:"a. Invoer in 1929",k:2.75,num:1,w:120},{l:"b. Invoer in 1935",k:0.94,num:1,w:120},{l:"c. Hoeveel miljard gulden minder invoer?",k:1.81,num:1,w:120},{l:"d. Uitvoer in 1929",k:1.99,num:1,w:120},{l:"e. Uitvoer in 1935",k:0.67,num:1,w:120}]},
{n:24,b:4,d:"27",l:"Begrip",v:"Leg uit wat de aanpassingspolitiek van Colijn was.",t:"ta",p:["Er kwam minder geld binnen (belasting), dus de regering gaf minder uit.","De regering ging bezuinigen."]},
{n:25,b:4,d:"11 – 27",l:"Wie of wat ben ik?",v:"Typ het antwoord. Bij een persoon: alleen de achternaam.",t:"wi",items:[["Ik was de leider van de SDAP.","TROELSTRA"],["Ik ben een bedrijf. In de oorlog wilde niemand meer Duitse lampen. Toen werd ik heel groot.","PHILIPS"],["Ik bezuinigde in de crisisjaren. Dat heet aanpassingspolitiek.","COLIJN"]]},
{n:26,b:4,d:"3 – 20",l:"Exit-ticket",v:"Beantwoord de hoofdvraag in 4 of 5 zinnen: hoe veranderden de sociale verhoudingen in Nederland? Gebruik minstens 3 woorden uit de woordbank.",t:"ta",wb:["sociale kwestie","Kinderwetje","leerplicht","vakbond","SDAP","algemeen kiesrecht","sociale wetten","cao"],min:3,z:4,p:["De arbeiders hadden het slecht: dat is de sociale kwestie.","Er kwamen sociale wetten, zoals het Kinderwetje (1874) en de leerplicht (1901).","Arbeiders gingen samenwerken in vakbonden en in de SDAP. In 1917 kwam er algemeen kiesrecht voor mannen."]},
{n:27,b:4,d:"3",l:"Zelfcheck na de les",v:"Hoe goed snap jij elk doel nu? Geef jezelf een cijfer van 1 (nog lastig) tot 5 (snap ik helemaal).",P:[
 {t:"sc",max:5,items:["Ik weet wat de sociale kwestie is en kan voorbeelden geven.","Ik weet wie Samuel van Houten is en wat hij veranderd heeft.","Ik kan drie sociale wetten noemen en wat ze deden.","Ik kan uitleggen wat vakbonden zijn en waarom ze bestaan."]},
 {t:"ta",v:"Wat vond jij het interessantst uit dit hoofdstuk, en waarom?"}]}
]};
