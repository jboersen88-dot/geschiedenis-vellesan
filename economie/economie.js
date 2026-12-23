/* Economie · bouwt index.html, jaar.html en h.html op uit data/paginas.json
   (alle pagina's die in het menu van meneerboersen.nl staan, opgehaald met crawl.py; zie changelog.md). */
(function(){
/* jaar → niveau → hoofdstukken. Een niveau zonder pre heeft nog geen inhoud ("volgt"). */
var JAREN=[
  {id:"jaar-2",titel:"Jaar 2",img:"geld",intro:"Geld, kopen, werken, produceren, de markt en de overheid: de basis van economie.",
   niv:[{id:"mavo",titel:"Mavo",pre:"jaar-2/mavo/",pta:1}]},
  {id:"jaar-3",titel:"Jaar 3",img:"welvaart",intro:"Welvaart, consumeren, bankieren, verzekeren, productie, de overheid en de wereld.",
   niv:[{id:"mavo",titel:"Mavo",pre:"jaar-3/mavo/",pta:1,beeld:"Foto's: Unsplash (gratis licentie) · beelden gemaakt voor deze site · AI-illustraties",extra:["jaar-4/hoofdstuk-7","jaar-4/hoofdstuk-8"],extraNaam:"In het PTA heet hoofdstuk 7 \"Nederland en het buitenland\" en hoofdstuk 8 \"Ontwikkelingslanden\"."},{id:"havo-vwo",titel:"Havo/vwo",pre:"jaar-3/havo-vwo/",img:"j3vh2/goudstandaard",alt:"Goudstaven in een kluis, vastgeketend aan een bankbiljet",intro:"Hoe geld is ontstaan, wat het waard is en wat je ermee kunt kopen. Hoofdstuk 2 staat klaar, de andere hoofdstukken volgen.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site"}]},
  {id:"jaar-4",titel:"Jaar 4",img:"inkomen",intro:"Inkomen, geld, winst, werk, de overheid, handel en ontwikkeling: op weg naar het eindexamen.",
   niv:[{id:"mavo",titel:"Mavo",pre:"jaar-4/"}]}];
var THEMA={"jaar-2/mavo/hoofdstuk-0-rekenvaardigheden":"rekenen","jaar-2/mavo/hoofdstuk-1":"consument","jaar-2/mavo/kopie-van-hoofdstuk-1":"consument","jaar-2/mavo/hoofdstuk-2":"j2h2/sparen","jaar-2/mavo/hoofdstuk-3-aan-het-werk":"werk","jaar-2/mavo/hoofdstuk-4":"productie","jaar-2/mavo/hoofdstuk-5":"markt","jaar-2/mavo/hoofdstuk-6":"overheid","jaar-2/mavo/proefwerkweek-rekenvaardigheden-eindtoets":"toets",
  "jaar-3/mavo/hoofdstuk-0-rekenvaardigheden":"rekenen","jaar-3/mavo/hoofdstuk-1-hoe-groot-is-jouw-welvaart":"welvaart","jaar-3/mavo/hoofdstuk-2-wat-voor-consument-ben-jij":"consument","jaar-3/mavo/hoofdstuk-3-de-bank-en-jouw-geld":"bank","jaar-3/mavo/hoofdstuk-4-ben-je-verzekerd":"verzekeren","jaar-3/mavo/se-1":"toets","jaar-3/mavo/po-h2-h4":"toets","jaar-3/mavo/se-3-13-h3":"toets","jaar-3/mavo/hoofdstuk-5-werkt-dat-zo":"werk","jaar-3/mavo/hoofdstuk-6-productie-en-markt":"productie","jaar-3/mavo/se-3-h5-h6":"toets","jaar-3/mavo/hoofdstuk-7-de-overheid-voor-ons-allemaal":"overheid","jaar-3/mavo/hoofdstuk-8-over-economische-grenzen":"wereldhandel","jaar-3/mavo/se4-h7-h8":"toets",
  "jaar-4/hoofdstuk-0-rekenvaardigheden":"rekenen","jaar-4/hoofdstuk-1-verdien-je-genoeg":"inkomen","jaar-4/hoofdstuk-2-geld-moet-rollen":"geld","jaar-4/se-h1-h2-h8":"toets","jaar-4/hoofdstuk-3":"winst","jaar-4/hoofdstuk-4-aan-het-werk":"werk","jaar-4/hoofdstuk-5-kan-de-overheid-dat-regelen":"overheid","jaar-4/hoofdstuk-6-de-overheid-en-ons-inkomen":"inkomen","jaar-4/se-h5-en-h6":"toets","jaar-4/hoofdstuk-7":"wereldhandel","jaar-4/hoofdstuk-8":"welvaart","jaar-4/se4":"toets","jaar-4/se6":"toets","jaar-4/eindexamen":"toets"};
/* pagina's waar op meneerboersen.nl een eigen lesapp in staat (kopie in apps/) */
var APPS={"jaar-2/mavo/hoofdstuk-1":[["Lesapp","jaar-2_mavo_hoofdstuk-1.html"]],"jaar-2/mavo/hoofdstuk-2":[["Lesapp","jaar-2_mavo_hoofdstuk-2.html"]],"jaar-2/mavo/hoofdstuk-3-aan-het-werk":[["Lesapp","jaar-2_mavo_hoofdstuk-3-aan-het-werk.html"]],"jaar-2/mavo/hoofdstuk-4":[["Lesapp","jaar-2_mavo_hoofdstuk-4.html"]],
  "jaar-4/hoofdstuk-1-verdien-je-genoeg":[["Lesapp","jaar-4_hoofdstuk-1-verdien-je-genoeg.html"]],"jaar-4/hoofdstuk-2-geld-moet-rollen":[["Lesapp","jaar-4_hoofdstuk-2-geld-moet-rollen.html"]],"jaar-4/hoofdstuk-3":[["Lesapp","jaar-4_hoofdstuk-3.html"]]};
/* pagina's met een eigen volledige leeromgeving (zelfde opzet als de Geschiedenis-boekjes): [link, titel, tekst] */
var LEEROMG={};
/* hoofdstukken met een eigen pagina op volle breedte (opzet van Geschiedenis boekje 1): hoofdstukpagina, per paragraaf een leeromgeving
   (h.html?p=...&par=2.1) en een oefenomgeving. De inhoud staat in <map>/data.json en <map>/oefen.html, gemaakt door bouw-oefen.py
   uit de oude lesapp. Hier alleen de vormgeving: hero, kaartbeeld (als het niet het eerste beeld is) en kleuren [op de kaart, op de lichte band]. */
var RIJK={"jaar-4/hoofdstuk-0-rekenvaardigheden":{map:"j4h0",soort:"reken",kop:["Reken","vaardigheden"],hero:"../rekenen",
  alt:"Een agenda, een rekenmachine en een pen op een houten tafel",
  intro:"Alle formules van jaar 4 op één plek: procenten, sparen en lenen, btw en je eigen bedrijf, met instructiefilms en oefenstof.",
  beeld:"Foto: Unsplash (gratis licentie)"},
  "jaar-2/mavo/hoofdstuk-0-rekenvaardigheden":{map:"j2h0",soort:"reken",kop:["Reken","vaardigheden"],hero:"../rekenen",
  alt:"Een agenda, een rekenmachine en een pen op een houten tafel",
  intro:"Alle formules van jaar 2 op één plek: procenten, btw, je eigen bedrijf en je saldo, met instructiefilms en oefenstof.",
  beeld:"Foto: Unsplash (gratis licentie)"},
  "jaar-3/mavo/hoofdstuk-0-rekenvaardigheden":{map:"j3h0",soort:"reken",kop:["Reken","vaardigheden"],hero:"../rekenen",
  alt:"Een agenda, een rekenmachine en een pen op een houten tafel",
  intro:"Alle formules van jaar 3 op één plek: procenten, btw, je eigen bedrijf en je saldo, met instructiefilms en oefenstof.",
  beeld:"Foto: Unsplash (gratis licentie)"},
  "jaar-3/mavo/hoofdstuk-1-hoe-groot-is-jouw-welvaart":{map:"j3h1",foto:1,kop:["Hoe ","welvarend"," ben jij?"],hero:"welvaart",
  alt:"AI-illustratie: een zonnige Nederlandse woonstraat met spelende kinderen en fietsers",
  intro:"Behoeften en schaarste, beïnvloeding en reclame, budgetteren en inflatie: vier paragrafen over wat jij met je geld kunt.",
  par:"Vier paragrafen over jouw welvaart.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",
  kleur:{"1.1":["var(--coral)","var(--berry)"],"1.2":["#7fd4c9","var(--teal)"],"1.3":["#f2c46b","var(--ochre)"],"1.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-2-wat-voor-consument-ben-jij":{map:"j3h2",foto:1,kop:["Wat voor ","consument"," ben jij?"],hero:"consument",
  alt:"AI-illustratie: twee jongeren vergelijken koptelefoons in een winkel",
  intro:"Vergelijken en keurmerken, je rechten als consument, huren of kopen en consuminderen: vier paragrafen over slim consumeren.",
  par:"Vier paragrafen over slim consumeren.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",
  kleur:{"2.1":["var(--coral)","var(--berry)"],"2.2":["#7fd4c9","var(--teal)"],"2.3":["#f2c46b","var(--ochre)"],"2.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/havo-vwo/hoofdstuk-2-de-rol-van-geld":{map:"j3vh2",kop:["De rol van ","geld"],hero:"ruilhandel",
  alt:"Dorpelingen ruilen spullen op een markt, zonder geld",
  intro:"Hoe geld is ontstaan, wat geld waard is en waarom je met dezelfde euro steeds minder koopt: drie paragrafen over de rol van geld.",
  par:"Drie paragrafen over geld.",beeld:"Beelden: gemaakt voor deze site",reken:"Geldhoeveelheid, procenten, indexcijfers, reëel inkomen en reële rente.",games:"Swipe & Scoor en begrippen-memory.",
  kaart:{"2.2":"kruiwagen"},/* cash-digitaal.jpg heeft tekst in beeld, die door de kaarttekst heen loopt */
  kleur:{"2.1":["var(--coral)","var(--berry)"],"2.2":["#7fd4c9","var(--teal)"],"2.3":["#f2c46b","var(--ochre)"]}},
  "jaar-2/mavo/hoofdstuk-1":{map:"j2h1",foto:1,kop:["Wat heb je ","nodig?"],hero:"markt",
  alt:"AI-illustratie: een drukke Nederlandse weekmarkt met kramen vol groente en fruit",
  intro:"Keuzes maken, geld en betalen, behoeften en slim kopen: vier paragrafen over jou als consument.",
  par:"Vier paragrafen over keuzes en geld.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Saldo, afronden, week naar maand, gemiddelde en procenten.",games:"Edu-Racer, Swipe & Scoor en begrippen-memory.",
  kleur:{"1.1":["var(--coral)","var(--berry)"],"1.2":["#7fd4c9","var(--teal)"],"1.3":["#b9d6cb","var(--green)"],"1.4":["#f2c46b","var(--ochre)"]}},
  "jaar-2/mavo/kopie-van-hoofdstuk-1":{map:"j2h1gl",foto:1,kop:["Wat heb je ","nodig?"],versie:"GL-versie",van:"jaar-2/mavo/hoofdstuk-1",/* tweede versie: niet als eigen hoofdstuk op de jaarpagina, wel via een knop op het hoofdstuk */hero:"../j2h1/shoppen",
  alt:"AI-illustratie: drie vrienden lopen met boodschappentassen door een winkelstraat",
  intro:"De GL-versie van hoofdstuk 1: wat wil je kopen, waarom koop je dat, sta je sterk als consument en kom je uit met je geld?",
  par:"Vier paragrafen over jou als consument.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",
  kleur:{"1.1":["var(--coral)","var(--berry)"],"1.2":["#7fd4c9","var(--teal)"],"1.3":["#f2c46b","var(--ochre)"],"1.4":["#b9d6cb","var(--green)"]}},
  "jaar-2/mavo/hoofdstuk-2":{map:"j2h2",kop:["Jij en je ","geld"],hero:"begroting",
  alt:"Een vrouw maakt 's avonds aan een bureau een jaarbegroting, met rekenmachine, bonnetjes en een laptop met bankapp",
  intro:"Inkomsten en uitgaven, sparen, lenen en verzekeren: vier paragrafen om slim met je geld om te gaan.",
  par:"Vier paragrafen over jouw geld.",reken:"Begroting, saldo, rente, lening en procenten, met de juiste formule.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kaart:{"2.2":"bankapp"},/* sparen.jpg is een drieluik */
  kleur:{"2.1":["var(--coral)","var(--berry)"],"2.2":["#7fd4c9","var(--teal)"],"2.3":["#f2c46b","var(--ochre)"],"2.4":["#b9d6cb","var(--green)"]}},
  /* jaar 2 mavo H3 t/m H6 (18 nov 2026): H3 en H4 uit de lesapps van de docent, H5 en H6 uit de PowerPoints en leerdoelen */
  "jaar-2/mavo/hoofdstuk-3-aan-het-werk":{map:"j2h3",foto:1,kop:["Aan het ","werk?"],hero:"werk-h",kaart:{"3.1":"contract-k","3.2":"sectoren-k","3.3":"veilig-k","3.4":"uitkering-k"},
  alt:"AI-illustratie: een scholier bezorgt 's ochtends vroeg kranten op de fiets in een Nederlandse straat",
  intro:"Geld verdienen, een baan kiezen, de regels op het werk en wat er gebeurt als er geen werk is: vier paragrafen over werken.",
  par:"Vier paragrafen over werk en loon.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Bruto en netto, loon per week en maand, minimumjeugdloon, WW en procenten.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"3.1":["var(--coral)","var(--berry)"],"3.2":["#7fd4c9","var(--teal)"],"3.3":["#f2c46b","var(--ochre)"],"3.4":["#b9d6cb","var(--green)"]}},
  "jaar-2/mavo/hoofdstuk-4":{map:"j2h4",foto:1,kop:["Hoe maken we ","het?"],hero:"maken-h",kaart:{"4.1":"kolom-k","4.2":"kringloop-k","4.3":"investeren-k","4.4":"winst-k"},
  alt:"AI-illustratie: een meubelmaker schuurt een houten stoel in een zonnige werkplaats",
  intro:"Van grondstof tot eindproduct, de kosten voor het milieu, investeren en winst maken: vier paragrafen over produceren.",
  par:"Vier paragrafen over produceren.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Kostprijs, toegevoegde waarde, afschrijving, arbeidsproductiviteit, omzet en winst.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"4.1":["var(--coral)","var(--berry)"],"4.2":["#7fd4c9","var(--teal)"],"4.3":["#f2c46b","var(--ochre)"],"4.4":["#b9d6cb","var(--green)"]}},
  "jaar-2/mavo/hoofdstuk-5":{map:"j2h5",foto:1,kop:["Is handel iets voor ","jou?"],hero:"markt-h",kaart:{"5.1":"vraag-k","5.2":"prijs-k","5.3":"bon-k","5.4":"nettowinst-k"},
  alt:"AI-illustratie: scholieren verkopen hun oude spullen op een kleedje op de vrijmarkt met Koningsdag",
  intro:"Vraag en aanbod, de verkoopprijs, btw en wat een winkelier echt overhoudt: vier paragrafen over kopen en verkopen.",
  par:"Vier paragrafen over kopen en verkopen.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Verkoopprijs, btw, consumentenprijs, omzet, brutowinst en nettowinst.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"5.1":["var(--coral)","var(--berry)"],"5.2":["#7fd4c9","var(--teal)"],"5.3":["#f2c46b","var(--ochre)"],"5.4":["#b9d6cb","var(--green)"]}},
  "jaar-2/mavo/hoofdstuk-6":{map:"j2h6",foto:1,kop:["Wat doet de ","overheid?"],hero:"bestuur-h",kaart:{"6.1":"lagen-k","6.2":"zekerheid-k","6.3":"belasting-k","6.4":"begroting-k"},
  alt:"AI-illustratie: een gemeenteraadsvergadering in de historische raadszaal van een Nederlands stadhuis",
  intro:"Rijk, provincie en gemeente, sociale zekerheid, belasting en de begroting: vier paragrafen over wat de overheid regelt.",
  par:"Vier paragrafen over de overheid.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Btw en consumentenprijs, procenten en het saldo van de begroting.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"6.1":["var(--coral)","var(--berry)"],"6.2":["#7fd4c9","var(--teal)"],"6.3":["#f2c46b","var(--ochre)"],"6.4":["#b9d6cb","var(--green)"]}},
  /* jaar 4 mavo (18 nov 2026): H1 t/m H3 en H5 t/m H8 in de opzet van jaar 2 H2; H4 volgt */
  "jaar-4/hoofdstuk-1-verdien-je-genoeg":{map:"j4h1",foto:1,kop:["Verdien je ","genoeg?"],hero:"inkomen",
  alt:"AI-illustratie: een jongvolwassene aan de keukentafel opent een envelop met een loonstrook en kijkt in de bank-app",
  intro:"Waar komt je inkomen vandaan, hoe is het verdeeld en wat kun je ervan kopen? Vier paragrafen over inkomen, welvaart en stijgende prijzen.",
  par:"Vier paragrafen over je inkomen.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Procenten, indexcijfers, koopkracht, BBP per inwoner en de Lorenzcurve.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"1.1":["var(--coral)","var(--berry)"],"1.2":["#7fd4c9","var(--teal)"],"1.3":["#f2c46b","var(--ochre)"],"1.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-2-geld-moet-rollen":{map:"j4h2",foto:1,kop:["Geld moet ","rollen"],hero:"geld-h",kaart:{"2.1":"budget-k","2.2":"sparen-k","2.3":"lenen-k","2.4":"betalen-k"},
  alt:"AI-illustratie: een drukke winkelstraat op zaterdag met terrassen, winkelend publiek en een bestelbus",
  intro:"Hoe geef je je geld uit, wat levert sparen op en wat kost lenen? Vier paragrafen over budgetteren, sparen, beleggen, lenen en de bank.",
  par:"Vier paragrafen over jouw geld.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Budgetplan, week en maand, rente, rendement, kredietkosten en saldo.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"2.1":["var(--coral)","var(--berry)"],"2.2":["#7fd4c9","var(--teal)"],"2.3":["#f2c46b","var(--ochre)"],"2.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-3":{map:"j4h3",foto:1,kop:["We gaan voor ","winst"],hero:"winst-h",kaart:{"3.1":"kosten-k","3.2":"omzet-k","3.3":"markt-k","3.4":"macht-k"},
  alt:"AI-illustratie: een ondernemer staat achter de toonbank van haar drukke koffiebar en kijkt uit over de klanten",
  intro:"Wat kost het om iets te maken, wat levert het op en wie bepaalt de prijs? Vier paragrafen over kosten, winst, vraag en aanbod en macht op de markt.",
  par:"Vier paragrafen over bedrijven en de markt.",beeld:"Beelden: gemaakt voor deze site",reken:"Kostprijs, afschrijving, verkoopprijs en btw, omzet en winst, marktaandeel.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"3.1":["var(--coral)","var(--berry)"],"3.2":["#7fd4c9","var(--teal)"],"3.3":["#f2c46b","var(--ochre)"],"3.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-4-aan-het-werk":{map:"j4h4",foto:1,kop:["Aan het ","werk"],hero:"werk-h",kaart:{"4.1":"bescherming-k","4.2":"vormen-k","4.3":"arbeidsmarkt-k","4.4":"zoeken-k"},
  alt:"AI-illustratie: een jonge bouwvakker in een oranje hesje loopt bij zonsopkomst een bouwplaats in de stad op",
  intro:"Welke rechten heb je als werknemer, waar kun je werken en waarom is er soms te weinig werk? Vier paragrafen over werk, bedrijven, de arbeidsmarkt en werkloosheid.",
  par:"Vier paragrafen over werk en werkloosheid.",beeld:"Beelden: gemaakt voor deze site",reken:"Loon per maand, winst verdelen, arbeidsjaren, werkloosheid in procenten.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"4.1":["var(--coral)","var(--berry)"],"4.2":["#7fd4c9","var(--teal)"],"4.3":["#f2c46b","var(--ochre)"],"4.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-5-kan-de-overheid-dat-regelen":{map:"j4h5",foto:1,kop:["Kan de overheid dat ","regelen?"],hero:"overheid-h",kaart:{"5.1":"sectoren-k","5.2":"systemen-k","5.3":"zekerheid-k","5.4":"begroting-k"},
  alt:"AI-illustratie: het Binnenhof in Den Haag aan het water in de schemering, een fietser rijdt voorbij",
  intro:"Wat regelt de overheid, hoe stuurt ze de economie, wie krijgt een uitkering en waar komt het geld vandaan? Vier paragrafen over de overheid.",
  par:"Vier paragrafen over de overheid.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Begrotingssaldo, miljoenen en miljarden, procenten, bbp en uitkeringen.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"5.1":["var(--coral)","var(--berry)"],"5.2":["#7fd4c9","var(--teal)"],"5.3":["#f2c46b","var(--ochre)"],"5.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-6-de-overheid-en-ons-inkomen":{map:"j4h6",foto:1,kop:["De overheid en ons ","inkomen"],hero:"belasting-h",kaart:{"6.1":"loonstrook-k","6.2":"schijven-k","6.3":"verdelen-k","6.4":"draagkracht-k"},
  alt:"AI-illustratie: een blauwe envelop op de deurmat in een gang, met een fiets en jassen aan de kapstok",
  intro:"Hoeveel belasting betaal je over je loon en je spaargeld, en is dat eerlijk verdeeld? Vier paragrafen over belasting en inkomen.",
  par:"Vier paragrafen over belasting.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Nettoloon, belastbaar inkomen, box 1, box 3, heffingskorting en nivelleren.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"6.1":["var(--coral)","var(--berry)"],"6.2":["#7fd4c9","var(--teal)"],"6.3":["#f2c46b","var(--ochre)"],"6.4":["#b9d6cb","var(--green)"]}},
  /* 3 mavo H7: hoort bij het SE H5 + H6 van 4 mavo */
  "jaar-4/hoofdstuk-7":{map:"j4h7",foto:1,kop:["Nederland ","handelsland"],hero:"handel-h",kaart:{"7.1":"haven-k","7.2":"wereld-k","7.3":"euro-k","7.4":"globaal-k"},
  alt:"AI-illustratie: een havenwerker in een geel hesje kijkt bij zonsopkomst naar een groot containerschip onder de kranen",
  intro:"Waarom handelt Nederland zo veel met het buitenland, en wie maakt de regels? Vier paragrafen over export en import, vrijhandel, de EU en globalisering.",
  par:"Vier paragrafen over handel met het buitenland.",beeld:"Beelden: gemaakt voor deze site",reken:"Export- en importquote, handelssaldo, invoerrechten en procenten.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"7.1":["var(--coral)","var(--berry)"],"7.2":["#7fd4c9","var(--teal)"],"7.3":["#f2c46b","var(--ochre)"],"7.4":["#b9d6cb","var(--green)"]}},
  "jaar-4/hoofdstuk-8":{map:"j4h8",foto:1,kop:["Welvaart ","wereldwijd"],hero:"welvaart-h",kaart:{"8.1":"verdeling-k","8.2":"monocultuur-k","8.3":"krediet-k","8.4":"fairtrade-k"},dias:{"8.2":"8.1","8.4":"8.3"},/* de PowerPoints van de docent zijn per twee paragrafen */
  alt:"AI-illustratie: een schoolmeisje met een rugzak loopt bij zonsopkomst over een rode zandweg naar een nieuwe school",
  intro:"Waarom is het ene land rijk en het andere arm, en wat kun je daaraan doen? Vier paragrafen over welvaart, ontwikkelingslanden, hulp en eerlijke handel.",
  par:"Vier paragrafen over arm en rijk in de wereld.",beeld:"Beelden: gemaakt voor deze site",reken:"Inkomen per hoofd, inkomensverdeling, de norm van 0,7% en de fairtradeprijs.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"8.1":["var(--coral)","var(--berry)"],"8.2":["#7fd4c9","var(--teal)"],"8.3":["#f2c46b","var(--ochre)"],"8.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-7-de-overheid-voor-ons-allemaal":{map:"j3h7",foto:1,kop:["De overheid voor ons ","allemaal"],hero:"bestuur-h",kaart:{"7.1":"overheid-k","7.2":"zekerheid-k","7.3":"sectoren-k","7.4":"begroting-k"},
  alt:"AI-illustratie: de regeringsgebouwen in Den Haag aan de vijver, met fietsers op de voorgrond",
  intro:"Wie bestuurt ons land, wie krijgt een uitkering en hoe komt het Rijk aan zijn geld? Vier paragrafen over de overheid.",
  par:"Vier paragrafen over de overheid.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Procenten, WW-uitkering, belasting in een prijs en het begrotingssaldo.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"7.1":["var(--coral)","var(--berry)"],"7.2":["#7fd4c9","var(--teal)"],"7.3":["#f2c46b","var(--ochre)"],"7.4":["#b9d6cb","var(--green)"]}},
  /* jaar 3 mavo in de nieuwe opzet (18 nov 2026) */
  "jaar-3/mavo/hoofdstuk-3-de-bank-en-jouw-geld":{map:"j3h3",foto:1,kop:["De bank en jouw ","geld"],hero:"bank-h",kaart:{"3.1":"betalen-k","3.2":"sparen-k","3.3":"lenen-k","3.4":"beleggen-k"},
  alt:"AI-illustratie: een leerling met een rugzak aan de balie van een bank, in gesprek met een medewerker",
  intro:"Betalen, sparen, lenen en beleggen: wat doet de bank met jouw geld, en wat kost of levert het op? Vier paragrafen met veel rekenwerk.",
  par:"Vier paragrafen over de bank en jouw geld.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Saldo, enkelvoudige en samengestelde rente, kredietkosten, aandelen en wisselkoersen.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"3.1":["var(--coral)","var(--berry)"],"3.2":["#7fd4c9","var(--teal)"],"3.3":["#f2c46b","var(--ochre)"],"3.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-4-ben-je-verzekerd":{map:"j3h4",foto:1,kop:["Kies je voor ","zekerheid?"],hero:"verzekeren-h",kaart:{"4.1":"polis-k","4.2":"inboedel-k","4.3":"auto-k","4.4":"zorg-k"},
  alt:"AI-illustratie: een gezin staat samen onder één grote paraplu in de regen voor hun huis",
  intro:"Verzekeren, je huis en je spullen, de auto en de zorg: waarvoor verzeker je je, en wat kost dat? Vier paragrafen met veel rekenwerk.",
  par:"Vier paragrafen over verzekeren.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Premie uit een tabel, verzekeringskosten, kans op schade, onderverzekering, de bonus-malusladder en zorgkosten.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"4.1":["var(--coral)","var(--berry)"],"4.2":["#7fd4c9","var(--teal)"],"4.3":["#f2c46b","var(--ochre)"],"4.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-5-werkt-dat-zo":{map:"j3h5",foto:1,kop:["Is er werk ","voor jou?"],hero:"werk-h",kaart:{"5.1":"loon-k","5.2":"bedrijf-k","5.3":"markt-k","5.4":"robot-k"},
  alt:"AI-illustratie: een scholier met een schort vult schappen in een supermarkt op de eerste dag van een bijbaan",
  intro:"Waarom werken mensen, wat houd je over van je loon, bij wat voor bedrijf kun je werken en wat als er geen werk is? Vier paragrafen over werk.",
  par:"Vier paragrafen over werk en de arbeidsmarkt.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Van bruto naar netto, loon omrekenen, deeltijd, arbeidsparticipatie, werkloosheid en de WW-uitkering.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"5.1":["var(--coral)","var(--berry)"],"5.2":["#7fd4c9","var(--teal)"],"5.3":["#f2c46b","var(--ochre)"],"5.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-6-productie-en-markt":{map:"j3h6",foto:1,kop:["Productie en ","markt"],hero:"productie-h",kaart:{"6.1":"keten-k","6.2":"winst-k","6.3":"markt-k","6.4":"kosten-k"},
  alt:"AI-illustratie: medewerkers bouwen fietsframes aan een productielijn in een fietsfabriek",
  intro:"Hoe wordt een product gemaakt, wat verdient een bedrijf eraan en hoe komt de prijs tot stand? Vier paragrafen met veel rekenwerk.",
  par:"Vier paragrafen over produceren, winst en de markt.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"Toegevoegde waarde, afschrijving, verkoopprijs en consumentenprijs, omzet en winst, marktaandeel, kostprijs en arbeidsproductiviteit.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"6.1":["var(--coral)","var(--berry)"],"6.2":["#7fd4c9","var(--teal)"],"6.3":["#f2c46b","var(--ochre)"],"6.4":["#b9d6cb","var(--green)"]}},
  "jaar-3/mavo/hoofdstuk-8-over-economische-grenzen":{map:"j3h8",foto:1,kop:["Over de ","grens"],hero:"grens-h",kaart:{"8.1":"haven-k","8.2":"protectie-k","8.3":"europa-k","8.4":"welvaart-k"},
  alt:"AI-illustratie: vrachtwagens rijden vrij over de grens tussen Nederland en Duitsland, met een leeg douanehuisje langs de weg",
  intro:"Waarom handelen landen met elkaar, hoe beschermen ze hun eigen bedrijven, wat doet de EU en waarom zijn sommige landen arm? Vier paragrafen over de wereld.",
  par:"Vier paragrafen over handel, de EU en welvaart in de wereld.",beeld:"Beelden: AI-illustraties, gemaakt voor deze site",reken:"De export- en importquote, het handelssaldo, invoerrechten en het inkomen per hoofd van de bevolking.",games:"Een snelle quiz, Swipe & Scoor en begrippen-memory.",
  kleur:{"8.1":["var(--coral)","var(--berry)"],"8.2":["#7fd4c9","var(--teal)"],"8.3":["#f2c46b","var(--ochre)"],"8.4":["#b9d6cb","var(--green)"]}}};
/* SE-pagina's in de nieuwe opzet: de hoofdstukken van het SE (leren) en de oefenstof (oefenen) op één plek */
var SE={"jaar-4/se-h1-h2-h8":{nr:1,noem:"H1 en H2",nrKort:"H1-2",naam:"Hoofdstuk 1 en 2",kort:"Inkomen en consumptie",kop:["SE: hoofdstuk 1 ","en 2"],hero:"j4h1/inkomen",foto:"j4h1/inkomen",
  intro:"Alles voor het eerste schoolexamen van dit jaar, over inkomen en consumptie: hoofdstuk 1 en 2. Leer eerst per hoofdstuk, oefen daarna en maak als laatste het oefen-SE.",
  delen:["jaar-4/hoofdstuk-1-verdien-je-genoeg","jaar-4/hoofdstuk-2-geld-moet-rollen"],
  toets:["se3/toets.html","Oefen-SE","Vier oefen-SE's over beide hoofdstukken, met klok. De site kijkt meteen na. Ook: een toets op maat met AI, en je eigen oefen-SE als meneer Boersen die voor je maakte."],
  /* opdrachten en toetsen van de docent op papier, elk met nakijkblad (Drive): [naam, opdracht, nakijkblad] */
  papier:[["Herhalingsvragen 1.1 en 1.2", "1nNEWLh4sh3HloEJPVcE6gKEzTsMZOonZ", "13XbgOkdmB8_gTuNiRtmGqipOQfpsJw4u"], ["Oefentoets hoofdstuk 1", "1YmyDrYaRoGzlWD2c2hxozvIiN60f5at7", "1mTJMCWdLJgmAqesMiwK_yPQGFTSZiF71"], ["Opdracht Lorenzcurve", "1MvG9cx1FKFbulKRqBkRaI0l3NwXcdyRe", "12ji_cOyrx3EOslwBWytWQlUWLnvo6ZWL"], ["Oefenblad enkelvoudige en samengestelde rente", "1fFDDtVlv2j6nweXsY2d_R0DSsTQdMRIh", "1KnRr_8eqBoTZkBdxE6M2xPqp7JAdi9jo"], ["Oefen-SE 1 op papier", "1eYELEIkgzdWZdB4MWAJLitZRwYwcwVPS", "1hfqpJ49fCmHmnGDNycGoMoRU_XpbUdSa"], ["Oefen-SE 2 op papier", "1F7APmgTbqK78kjox8nRN29uavY20RNIV", "1YqJvjasMchFJDnWEmb7F1uzYDiDFSMac"], ["Oefen-SE 3 op papier", "1GGQMWQNSVYjiiXkt0dCiiz0HU1MT2-yJ", "1mInI9KSFzUSLU5UWWsHCM4xoakmM7oY0"], ["Oefen-SE 4 op papier", "1IMqCtxN1KC9DRun9qko7ErwRONCCmeGZ", "1YWXvmXNYO5Za3fDFYQWeKeVHao2VrpzD"]],beeld:"Foto's: Unsplash (gratis licentie) · beelden gemaakt voor deze site"},
  "jaar-4/se-h5-en-h6":{nr:2,noem:"H5, H6 en H7",nrKort:"H5-7",nu:"Nu aan de beurt · SE in januari",naam:"Hoofdstuk 5, 6 en 7",kort:"De overheid en belasting",kop:["SE: hoofdstuk 5, 6 ","en 7"],hero:"j4h5/overheid-h",
  /* foto: één eigen beeld voor dit SE (img/foto/<foto>.webp en -s.webp) in de hero en op de jaarpagina, in plaats van de beelden van de hoofdstukken */
  foto:"j4h5/se-overheid-belasting",
  intro:"Alles voor het schoolexamen van januari: hoofdstuk 5 over de overheid, hoofdstuk 6 over belasting en hoofdstuk 7 uit het boek van jaar 3. Leer eerst de stof. Kies daarna zelf hoe je oefent: per hoofdstuk of allebei samen.",
  delen:["jaar-4/hoofdstuk-5-kan-de-overheid-dat-regelen","jaar-4/hoofdstuk-6-de-overheid-en-ons-inkomen","jaar-3/mavo/hoofdstuk-7-de-overheid-voor-ons-allemaal"],
  toets:["se56/toets.html?van=se","Oefen-SE","Oefen-SE's en starttoetsen over hoofdstuk 5 en 6, met klok. De site kijkt meteen na en laat zien wat je nog moet oefenen."],
  extra:[["../snowboard/nieuw/index.html?set=e4se2","Vellesan Freeride 3D","Snowboarden met vragen over hoofdstuk 5, 6 en 7. Kies op het startscherm één hoofdstuk of alles.","3D-game"]],
  /* kies: de keuze in het Oefenlab (seKies): één hoofdstuk of allebei samen. sleutel = de opslag op het apparaat.
     Toetsen: <map>/toets.html per hoofdstuk en bank voor allebei samen; ?van=se zet daar de terugknop naar deze pagina; #maat&... zet de toets op maat klaar; een starttoets is een toets op maat met alle onderwerpen van één soort, 1 vraag per onderwerp (1 ster).
     start = de starttoetsen bij "allebei samen" (rekenen of theorie). h = per hoofdstuk van delen: soort (klein op de knop), tx (één zin boven het paneel),
     toets = de tekst op de tegel met de kant-en-klare toetsen, maat = de tekst op de tegel van de toets op maat, en eventueel
     stappen: de onderdelen als genummerde route. Een onderdeel heeft par (Uitleg), mode (rekentrainer: oefen.html#lab/reken/<mode>; twee soorten: [[mode,letter,naam],...]) en ond (onderwerp in de vragenbank), of theorie:1.
     weg = tegels die niet nog eens bij "Meer oefenen" komen, labTx = eigen tekst op een tegel daar. */
  kies:{sleutel:"eco-se56-keuze-v1",bank:"se56/toets.html?van=se",
    start:{rek:"se56/toets.html?van=se#maat&soort=rek&s=1&n=1",theorie:"se56/toets.html?van=se#maat&soort=theorie&s=1&n=1"},
    h:[{soort:"Vooral leren",tx:"Begrippen en theorie. Oefen met kaartjes, quiz, games en oefentoetsen.",
       toets:"Een kant-en-klare oefentoets over het hele hoofdstuk. Je ziet daarna wat je nog moet oefenen.",
       maat:"Kies zelf de onderwerpen van hoofdstuk 5 en het niveau: 1, 2 of 3 sterren."},
      {soort:"Vooral rekenen",tx:"Oefen per onderdeel, van belastbaar inkomen tot geld terug of bijbetalen.",
       /* abc: een losse oefentoets bovenaan het paneel [link, kop, tekst, kleine regel] (17 dec 2026: A, B en C over 6.1 t/m 6.3) */
       abc:["j4h6/abc.html","Oefentoetsen 6.1 tot en met 6.3","Kies versie A (1 ster) of versie B (2 sterren). Haal je een 7 of hoger? Dan gaat versie C open: rekenen met de emmer.","Let op: alleen paragraaf 6.1, 6.2 en 6.3. Niet de rest van het SE."],
       toets:"Een kant-en-klare oefentoets over hoofdstuk 6, met klok. Per onderdeel oefen je met de toets op maat.",
       stappen:[{t:"Belastbaar inkomen",tx:"Loon, eigen woning en aftrekposten.",par:"6.1",mode:"belastbaar",ond:"belastbaar"},
         {t:"Box 1",tx:"Belasting berekenen met de schijven.",par:"6.2",mode:"box1",ond:"box1"},
         {t:"Box 3",tx:"Belasting over je vermogen.",par:"6.2",mode:"box3",ond:"box3"},
         {t:"Te betalen belasting, geld terug of bijbetalen",tx:"a: de kortingen eraf. b: vergelijken met de loonheffing.",par:"6.2",mode:[["verschuldigd","a","te betalen belasting"],["terug","b","geld terug of bijbetalen"]],ond:"tebetalen"},
         {t:"Theorie",tx:"Begrippen, stelsels, nivelleren en de beginselen.",theorie:1}],
       weg:{begrippen:1,quiz:1},labTx:{reken:"Alle sommen van hoofdstuk 6 bij elkaar, ook nettoloon en nivelleren."}}]},beeld:"Beelden: AI-illustraties, gemaakt voor deze site"},
  /* jaar 3 mavo volgens het PTA 3M (2026-2027): nr = de code uit het PTA; pta = wat er in het PTA staat (vorm, weging, periode, duur, herkansing).
     De paden van de drie oude SE-pagina's blijven bestaan (se-1 was H1 + H3 en is nu SE 3.11 over H1; H3 heeft een eigen pagina). */
  "jaar-3/mavo/se-1":{nr:"3.11",naam:"Hoofdstuk 1",kort:"Hoe welvarend ben jij?",kop:["SE 3.11: hoofdstuk ","1"],hero:"welvaart",
  pta:{vorm:"Schriftelijk",weging:"5%",periode:"Periode 1",duur:"50 minuten",herkans:1,stof:["Hoofdstuk 1: Hoe welvarend ben jij?"]},
  intro:"Het eerste schoolexamen van 3 mavo gaat over hoofdstuk 1. Leer eerst de stof en oefen daarna.",
  delen:["jaar-3/mavo/hoofdstuk-1-hoe-groot-is-jouw-welvaart"],
  extra:[["https://drive.google.com/file/d/1MyiM_9hov8xVy91OMxwA7AkZEdVA5qT1/view","Oefentoets hoofdstuk 1 op papier","De oefentoets uit de les. Het nakijkblad staat onderaan het document.",""],
    ["https://drive.google.com/file/d/1z6ric2rTNplNUFT2kDkqbGNQav-ixfCs/view","Herhalingsvragen hoofdstuk 1","Het nakijkblad bij de herhalingsvragen uit de les.",""],
    ["h.html?p=jaar-3%2Fmavo%2Fse-3-13-h3","Zoek je hoofdstuk 3?","Hoofdstuk 3 hoort bij SE 3.13. Dat SE heeft een eigen pagina.",""]],beeld:"Foto's: Unsplash (gratis licentie) · beelden gemaakt voor deze site"},
  "jaar-3/mavo/po-h2-h4":{nr:"3.12",po:1,naam:"Praktische opdracht",kort:"Hoofdstuk 2 en 4",kop:["PO 3.12: hoofdstuk 2 ","en 4"],hero:"consument",
  pta:{vorm:"Praktisch",weging:"5%",periode:"Periode 1",duur:"",herkans:0,stof:["Praktische opdracht over hoofdstuk 2 en hoofdstuk 4"]},
  intro:"De praktische opdracht (PO) gaat over hoofdstuk 2 en 4. De opdracht zelf krijg je in de les. Hier vind je de stof en het oefenen bij deze twee hoofdstukken.",
  delen:["jaar-3/mavo/hoofdstuk-2-wat-voor-consument-ben-jij","jaar-3/mavo/hoofdstuk-4-ben-je-verzekerd"],beeld:"Foto's: Unsplash (gratis licentie) · beelden gemaakt voor deze site"},
  "jaar-3/mavo/se-3-13-h3":{nr:"3.13",naam:"Hoofdstuk 3",kort:"De bank en jouw geld",kop:["SE 3.13: hoofdstuk ","3"],hero:"j3h3/bank-h",
  pta:{vorm:"Schriftelijk",weging:"5%",periode:"Periode 1, in de SE-week",duur:"50 minuten",herkans:1,nu:"Nu aan de beurt · SE-week in januari",stof:["Hoofdstuk 3: De bank en jouw geld"]},
  intro:"Dit schoolexamen maak je in de SE-week van januari. Het gaat over hoofdstuk 3. Leer eerst de stof. Oefen daarna en maak de oefentoetsen.",
  delen:["jaar-3/mavo/hoofdstuk-3-de-bank-en-jouw-geld"],
  toets:["j3h3/toets.html?van=se","Oefentoetsen H3","Kant-en-klare oefentoetsen over heel hoofdstuk 3, met 1, 2 en 3 sterren. Zo zie je welke onderwerpen je nog moet oefenen."],
  maat:["j3h3/toets.html?van=se#maat","Toets op maat","Kies zelf je onderwerpen en je niveau. Je krijgt een toets met alleen die vragen."],beeld:"Beelden: AI-illustraties, gemaakt voor deze site"},
  "jaar-3/mavo/se-3-h5-h6":{nr:"3.21",naam:"Hoofdstuk 5 en 6",kort:"Arbeid en productie",kop:["SE 3.21: hoofdstuk 5 ","en 6"],hero:"j3h5/werk-h",
  pta:{vorm:"Schriftelijk",weging:"7,5%",periode:"Periode 2",duur:"50 minuten",herkans:1,stof:["Hoofdstuk 5: Is er werk voor jou?","Hoofdstuk 6: Productie en markt"]},
  intro:"Dit schoolexamen gaat over arbeid en productie: hoofdstuk 5 en 6. Leer eerst per hoofdstuk, oefen daarna en maak als laatste het oefen-SE.",
  delen:["jaar-3/mavo/hoofdstuk-5-werkt-dat-zo","jaar-3/mavo/hoofdstuk-6-productie-en-markt"],
  toets:["j3se56/toets.html?van=se","Oefen-SE","Eén toets over beide hoofdstukken, met klok. Meerkeuze en rekenen kijkt de site na."],
  /* keuze in het Oefenlab zoals bij SE 2 van 4 mavo (15 dec 2026): per hoofdstuk de oefentoets en de toets op maat uit de vragenbank, of allebei samen */
  kies:{sleutel:"eco-j3se56-keuze-v1",bank:"j3se56/toets.html?van=se",
    start:{rek:"j3se56/toets.html?van=se#maat&soort=rek&s=1&n=1",theorie:"j3se56/toets.html?van=se#maat&soort=theorie&s=1&n=1"},
    h:[{soort:"Werk en loon",tx:"Loon, ondernemingen, de arbeidsmarkt en werkloosheid. Oefen met kaartjes, quiz, sommen en toetsen.",
       toets:"Een kant-en-klare oefentoets over hoofdstuk 5. Je ziet daarna wat je nog moet oefenen.",
       maat:"Kies zelf de onderwerpen van hoofdstuk 5 en het niveau: 1, 2 of 3 sterren."},
      {soort:"Produceren en markt",tx:"Productie, winst, de markt en de kosten van een bedrijf. Veel sommen: oefen ze met de rekentrainer en de toets op maat.",
       toets:"Een kant-en-klare oefentoets over hoofdstuk 6. Je ziet daarna wat je nog moet oefenen.",
       maat:"Kies zelf de onderwerpen van hoofdstuk 6 en het niveau: 1, 2 of 3 sterren."}]},
  extra:[["https://drive.google.com/file/d/1-BKaRXhjs3JvOoLsVkwQLMLEIpU9M3Dz/view","Oefentoets hoofdstuk 5 op papier","De oefentoets uit de les.",""],
    ["https://drive.google.com/file/d/1W6wxtmSujC5hWigu-W7rYzpNB8XZt-0X/view","Nakijkblad oefentoets hoofdstuk 5","Kijk je oefentoets zelf na.",""]],beeld:"Beelden: gemaakt voor deze site"},
  "jaar-3/mavo/se4-h7-h8":{nr:"3.22",naam:"Hoofdstuk 7 en 8",kort:"Ontwikkelingslanden en internationale handel",kop:["SE 3.22: hoofdstuk 7 ","en 8"],hero:"j4h7/handel-h",
  pta:{vorm:"Schriftelijk",weging:"12,5%",periode:"Periode 2, in de SE-week",duur:"100 minuten",herkans:1,stof:["Hoofdstuk 7: Nederland en het buitenland (boek 4 mavo)","Hoofdstuk 8: Ontwikkelingslanden (boek 4 mavo)","Hoofdstuk 8: Over de grens (boek 3 mavo)"]},
  intro:"Dit schoolexamen gaat over ontwikkelingslanden en internationale handel: hoofdstuk 7 en 8 uit het boek van 4 mavo en hoofdstuk 8 uit het boek van 3 mavo. Leer eerst per hoofdstuk, oefen daarna en maak als laatste het oefen-SE.",
  delen:["jaar-4/hoofdstuk-7","jaar-4/hoofdstuk-8","jaar-3/mavo/hoofdstuk-8-over-economische-grenzen"],
  toets:["j3se78/toets.html","Oefen-SE","Eén toets over hoofdstuk 7 en 8 uit het boek van 4 mavo, met klok. Meerkeuze en rekenen kijkt de site na."],
  maat:["j3h8/toets.html?van=se#maat","Toets op maat H8 (boek 3 mavo)","Kies zelf onderwerpen van hoofdstuk 8 uit het boek van 3 mavo en het niveau: 1, 2 of 3 sterren."],
  extra:[["https://drive.google.com/file/d/15gUDjc97ZMMTT7raxKN2oJ9kNJJaPat8/view","Oefentoets hoofdstuk 7 op papier","De oefentoets uit de les.",""],
    ["https://drive.google.com/file/d/12-pTNqw8ov_xtKFu-Y0vsO6U33mLZyqZ/view","Oefentoets hoofdstuk 7 met antwoorden","Kijk je oefentoets zelf na.",""]],beeld:"Beelden: gemaakt voor deze site"},
  "jaar-4/se4":{nr:3,noem:"H3 en H4",nrKort:"H3-4",naam:"Hoofdstuk 3 en 4",kort:"Bedrijven en werk",kop:["SE: hoofdstuk 3 ","en 4"],hero:"j4h3/winst-h",
  intro:"Alles voor het derde en laatste schoolexamen van dit jaar, over bedrijven en werk: hoofdstuk 3 en 4. Leer eerst per hoofdstuk, oefen daarna en maak als laatste het oefen-SE.",
  delen:["jaar-4/hoofdstuk-3","jaar-4/hoofdstuk-4-aan-het-werk"],
  toets:["se34/toets.html","Oefen-SE","Eén toets over beide hoofdstukken, met klok. Meerkeuze en rekenen kijkt de site na."],beeld:"Beelden: gemaakt voor deze site"},
  /* geen schoolexamen: herhaling van H7 en H8, en het eindexamen over alle hoofdstukken (lab = het etiket op de jaarpagina; toon = de hoofdstukken die daar in de rij staan) */
  "jaar-4/se6":{verborgen:1,naam:"Hoofdstuk 7 en 8",kort:"Handel en welvaart in de wereld",kop:["Herhaling: hoofdstuk 7 ","en 8"],hero:"j4h7/handel-h",soort:"Herhaling",
  intro:"Hoofdstuk 7 en 8 heb je in jaar 3 afgesloten met een schoolexamen. Hier kun je ze herhalen: eerst leren per hoofdstuk, daarna oefenen.",
  delen:["jaar-4/hoofdstuk-7","jaar-4/hoofdstuk-8"],beeld:"Beelden: gemaakt voor deze site"},
  /* jaar 2 mavo (16 dec 2026): de proefwerkweek is een rekentoets over de formules van H1 t/m H6. Geen PTA: alleen wat op de oude pagina stond. */
  "jaar-2/mavo/proefwerkweek-rekenvaardigheden-eindtoets":{lab:"PW",nrKort:"PW",naam:"Proefwerk rekenen",kort:"De formules van hoofdstuk 1 tot en met 6",kop:["Proefwerk","week"],hero:"j2h5/markt-h",soort:"Proefwerkweek",
  pta:{vorm:"Rekentoets",periode:"In de proefwerkweek",stof:["Rekenen met procenten","Btw: met en zonder btw","Je eigen bedrijf: verkoopprijs, omzet, bruto- en nettowinst, afschrijving en reserveren","Van week naar maand en je saldo"]},
  intro:"In de proefwerkweek maak je een rekentoets over de formules van het hele jaar. Leer eerst de formules, oefen daarna per hoofdstuk en maak als laatste de oefentoetsen.",
  delen:["jaar-2/mavo/hoofdstuk-1","jaar-2/mavo/hoofdstuk-2","jaar-2/mavo/hoofdstuk-3-aan-het-werk","jaar-2/mavo/hoofdstuk-4","jaar-2/mavo/hoofdstuk-5","jaar-2/mavo/hoofdstuk-6"],
  toets:["j2pw/toets.html","Oefenen voor de rekentoets","Drie oefentoetsen met alle formules: 1, 2 en 3 sterren. Met klok, de site kijkt na."],
  extra:[["j2pw/toets.html#maat","Toets op maat","Kies zelf de onderwerpen uit hoofdstuk 1 tot en met 6 en het niveau: 1, 2 of 3 sterren.","Kies zelf"],
    ["h.html?p=jaar-2%2Fmavo%2Fhoofdstuk-0-rekenvaardigheden","Alle formules","De formulekaart van jaar 2, met een voorbeeld en een instructiefilm bij elke formule.","Rekenen"],
    ["https://drive.google.com/file/d/1aIS5dxyrXGHVLMSer3YFkPD4H2TuTEXe/view","Oefenstof voor de eindtoets","Alle formules door elkaar, op papier."],
    ["https://drive.google.com/file/d/15AppWo-zlgnmF8mkLAI3XyDsDIRhiSJb/view","Nakijkblad oefenstof eindtoets","Kijk je oefenstof zelf na."],
    ["https://drive.google.com/file/d/1N5WLcNPjU6I_pQvwwug5YMy8GbOYBYRN/view","PowerPoint met alle formules","Alle formules die je moet kennen, met uitleg."],
    ["https://b.socrative.com/login/student/","Socrative-oefentoets","Kamernaam 771044. Vul je normale naam in.","Online"]],beeld:"Beelden: gemaakt voor deze site"},
  "jaar-4/eindexamen":{lab:"CE",naam:"Eindexamen",kort:"Alle acht hoofdstukken",kop:["Eind","examen"],hero:"j4h8/welvaart-h",soort:"Eindexamen",
  intro:"Voor het eindexamen herhaal je alle hoofdstukken. Kies een hoofdstuk, leer de stof en oefen daarna.",
  delen:["jaar-4/hoofdstuk-1-verdien-je-genoeg","jaar-4/hoofdstuk-2-geld-moet-rollen","jaar-4/hoofdstuk-3","jaar-4/hoofdstuk-4-aan-het-werk","jaar-4/hoofdstuk-5-kan-de-overheid-dat-regelen","jaar-4/hoofdstuk-6-de-overheid-en-ons-inkomen","jaar-4/hoofdstuk-7","jaar-4/hoofdstuk-8"],
  toon:[],toonTx:"Herhaal alle hoofdstukken. Hoofdstuk 7 en 8 heb je in jaar 3 afgesloten met een schoolexamen.",beeld:"Beelden: gemaakt voor deze site"}};
/* een tegel in het Oefenlab (SE-pagina en Leerlab van de jaarpagina) */
function seTeg(href,aria,klein,kop,tx,cls){return '<a'+(cls?' class="'+cls+'"':'')+' href="'+href+'"'+(/^https?:/.test(href)?' target="_blank" rel="noopener"':'')+(aria?' aria-label="'+esc(aria)+'"':'')+'><small>'+klein+'</small><h3>'+kop+'</h3><p>'+tx+'</p><span class="arr">'+(/^https?:/.test(href)?'↗':'→')+'</span></a>';}
/* de onderdelen van de oefenomgeving van één hoofdstuk (oefen.html#lab/<id>) als tegels. zonderToets: de oefentoets staat al ergens anders op de pagina */
var LAB=[["begrippen","Flashcards","Begrippen","Ken je de woorden? Draai de kaart om en kijk of je het wist."],["leguit","Met AI-feedback","Leg uit","Leg een begrip uit in je eigen woorden. Je hoort wat goed is en wat nog mist."],
  ["formule","Rekenen","Welke formule?","Lees de rekenvraag en kies de formule die je nodig hebt."],["reken","Rekenen","Rekentrainer","Oefen de sommen van dit hoofdstuk, steeds met nieuwe getallen."],
  ["quiz","Vraagbank","Quiz","Meerkeuzevragen per paragraaf. Je ziet meteen of je antwoord goed is."],["games","Spelen","Games","Speel met de begrippen en vragen van dit hoofdstuk."]];
function labTegels(d,zonderToets,c){d.route=!!ROUTE[d.c.map];c=c||{};var weg=c.weg||{},tx=c.labTx||{};return seTeg(d.c.map+'/oefen.html',(d.route?'Mijn route':'Oefenomgeving')+' hoofdstuk '+d.nr,'Begin hier',d.route?'Mijn route':'Jouw volgende stap',d.route?'Weet je niet waar je moet beginnen? Mijn route zegt wat je nu moet doen.':'Weet je niet waar je moet beginnen? De oefenomgeving zegt wat je volgende stap is.','start')
  +LAB.filter(function(g){return !weg[g[0]];}).map(function(g){return seTeg(d.c.map+'/oefen.html#lab/'+g[0],g[2]+' hoofdstuk '+d.nr,g[1],g[2],tx[g[0]]||g[3]);}).join("")
  +(RACER[d.c.map]?seTeg(d.c.map+'/oefen.html#lab/racer','Edu-Racer hoofdstuk '+d.nr,'Game','Edu-Racer','Race over de baan en stuur door de poort met het goede antwoord. Vragen over heel dit hoofdstuk.'):'')
  +(POEDERRIT[d.c.map]?seTeg('../snowboard/nieuw/index.html?set='+POEDERRIT[d.c.map],'Vellesan Freeride 3D hoofdstuk '+d.nr,'3D-game','Vellesan Freeride 3D','Snowboard over de berg. Na elke minuut 5 vragen over dit hoofdstuk, en onderweg de Super G en de lawine.'):'')
  +(zonderToets?'':seTeg(d.c.map+'/toets.html'+(c.toets?'?van=se':''),'Oefentoets hoofdstuk '+d.nr,'Test jezelf','Oefentoets H'+d.nr,c.toets||'Klaar met oefenen? Maak de oefentoets van dit hoofdstuk.'));}
/* hoofdstukken met Mijn route (route in data.json) */
var ROUTE={j2h1:1,j2h2:1,j3vh2:1};
/* hoofdstukken met de Edu-Racer (<map>/racer.html, gebouwd door bouw-racer.py) */
var RACER={j3h3:1,j4h5:1,j4h6:1};
/* hoofdstukken met een eigen vragenset in Vellesan Freeride 3D (snowboard/nieuw/, sets gebouwd door snowboard/bouw.py) */
var POEDERRIT={j2h3:"e2h3",j3h3:"e3h3",j4h5:"e4se2&h=H5",j4h6:"e4se2&h=H6",j3h7:"e4se2&h=H7",j3vh2:"e3vh2"};
/* wat het PTA over een toets zegt, als korte feiten */
function ptaFeiten(t){return [t.vorm].concat(t.weging?["Telt "+t.weging+" mee"]:[],[t.periode],t.duur?[t.duur]:[],t.herkans===undefined?[]:[t.herkans?"Herkansbaar":"Niet herkansbaar"]);}
/* een hoofdstuk als kleine regel met plaatje (jaarpagina en SE-pagina) */
function rMini(pad){var c=RIJK[pad],q=P.filter(function(x){return x.pad===pad;})[0];if(!c||!q)return "";var nr=hNum(q)[0];
  return '<li><a href="h.html?p='+encodeURIComponent(pad)+'"><img src="'+rSrc(c,c.hero,1)+'" alt="" loading="lazy"><span><small>Hoofdstuk '+nr+(pad.indexOf("jaar-3/")===0?" · boek 3 mavo":"")+'</small><b>'+esc(c.kop.join(""))+'</b></span><i aria-hidden="true">→</i></a></li>';}
/* een schoolexamen als brede rij: links het nummer, rechts de hoofdstukken en de knoppen. vol=false: zonder de hoofdstukken (die staan dan al op de pagina) */
/* naam van een SE op het scherm: "SE H5, H6 en H7" als het SE naar zijn hoofdstukken heet (noem), anders "SE 3.13" of "PO 3.12" */
function seNaam(s){return s.noem?"SE "+s.noem:(s.po?"PO":"SE")+" "+s.nr;}
function rSeRij(p,i,vol){var z=SE[p.pad],u="h.html?p="+encodeURIComponent(p.pad),lab=z.nr?seNaam(z):(z.lab||"SE"),m=z.nrKort?["","SE",z.nrKort]:/^(\D*)\s*(\d*)$/.exec(lab);
  return '<article class="rse io'+(vol?"":" kort")+(z.nu?" nu":"")+'" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'"><a class="rse-kop" href="'+u+'" aria-label="'+esc(lab+": "+z.naam)+'"><img src="'+(z.foto?'img/foto/'+z.foto+'-s.webp':'img/'+z.hero+'.jpg')+'" alt="" loading="lazy"><span class="rse-nr'+(z.nrKort?" lang":"")+'"><small>'+esc(m[2]?m[1].trim():z.soort||"Toets")+'</small><b>'+esc(m[2]||lab)+'</b></span></a>'
  +'<div class="rse-tx">'+(z.nu?'<div class="rnu">'+esc(z.nu)+'</div>':'')+'<div class="eyebrow">'+esc(z.kort)+'</div><h3><a href="'+u+'">'+esc(z.naam)+'</a></h3>'
  +(vol?((z.toon||z.delen).length?'<ul class="rmini">'+(z.toon||z.delen).map(rMini).join("")+'</ul>':'')+(z.toonTx?'<p class="rse-noot">'+esc(z.toonTx)+'</p>':''):'')
  +'<div class="rse-acties"><a class="rbtn primary" href="'+u+'">'+(z.nr?"Open "+seNaam(z):z.lab?"Open het "+z.naam.toLowerCase():"Open dit SE")+' <span class="arr">→</span></a>'+(z.toets?'<a class="rbtn line" href="'+z.toets[0]+'">'+esc(z.toets[1])+' maken</a>':'')+'</div></div></article>';}
var NAAM={"jaar-3/mavo/se-3-h5-h6":"SE 3.21 · H5 + H6","jaar-3/mavo/se4-h7-h8":"SE 3.22 · H7 + H8","jaar-3/mavo/po-h2-h4":"PO 3.12 · H2 + H4","jaar-3/mavo/se-3-13-h3":"SE 3.13 · H3","jaar-3/mavo/hoofdstuk-8-over-economische-grenzen":"Hoofdstuk 8: Over de grens","jaar-3/mavo/hoofdstuk-6-productie-en-markt":"Hoofdstuk 6: Productie en markt","jaar-3/mavo/hoofdstuk-5-werkt-dat-zo":"Hoofdstuk 5: Is er werk voor jou?","jaar-3/mavo/hoofdstuk-4-ben-je-verzekerd":"Hoofdstuk 4: Kies je voor zekerheid?","jaar-3/mavo/se-1":"SE 3.11 · H1","jaar-3/mavo/hoofdstuk-1-hoe-groot-is-jouw-welvaart":"Hoofdstuk 1: Hoe welvarend ben jij?","jaar-4/se4":"SE H3 en H4","jaar-4/se6":"Herhaling H7 + H8","jaar-4/eindexamen":"Eindexamen","jaar-4/se-h1-h2-h8":"SE H1 en H2","jaar-4/se-h5-en-h6":"SE H5, H6 en H7","jaar-2/mavo/kopie-van-hoofdstuk-1":"Hoofdstuk 1 · lesstof en PowerPoints"};

/* uitleg in stappen: een klikbare uitleg op de plek van een filmpje (bron/films.json via bouw-oefen.py) */
var ULT=[];
function uitlegKaart(f,href){var i=ULT.push(f)-1,n=f.stappen.length;
  return '<div class="rfilm rult io"><div class="ult" data-ult="'+i+'" data-stap="0" role="group" aria-label="'+esc(f.t)+', uitleg in '+n+' stappen"><div class="ult-b" aria-live="polite">'+uitlegStap(f,0)+'</div>'
    +'<div class="ult-nav"><button class="ult-k" data-ustap="-1" aria-label="Vorige stap" disabled>←</button><span class="ult-dots" aria-hidden="true">'+f.stappen.map(function(x,j){return '<i'+(j?'':' class="on"')+'></i>';}).join("")+'</span><button class="ult-k ult-vol" data-ustap="1">Volgende →</button></div></div>'
    +'<div class="rfilm-tx"><div class="eyebrow">'+esc(f.k)+'</div><h3>'+esc(f.t)+'</h3><p>'+esc(f.d)+'</p><a class="rlink" href="'+href+'">'+esc(f.btn)+' →</a></div></div>';}
function uitlegStap(f,k){var st=f.stappen[k];
  return '<div class="ult-kop"><span>Stap '+(k+1)+' van '+f.stappen.length+'</span>'+esc(st.kop)+'</div>'+st.b.map(function(b){
    if(b[0]==="f")return '<div class="ult-f">'+esc(b[1])+'</div>';
    if(b[0]==="klein")return '<p class="ult-klein">'+esc(b[1])+'</p>';
    if(b[0]==="ol")return '<ol>'+b[1].map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol>';
    if(b[0]==="schaal")return '<div class="ult-schaal">'+b[1].map(function(x,j){return '<span class="s'+j+'">'+esc(x[0])+'<b>'+esc(x[1])+'</b></span>';}).join("")+'</div>';
    return '<p>'+esc(b[1])+'</p>';}).join("");}
var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
var $=function(id){return document.getElementById(id);};
var PAGE=document.body.dataset.page,Q=new URLSearchParams(location.search),P=[];
function titel(p){return NAAM[p.pad]||p.titel.replace(/\s+/g," ").trim();}
/* geeft [jaar, niveau] van een pagina */
function jaarVan(pad){for(var a=0;a<JAREN.length;a++)for(var b=0;b<JAREN[a].niv.length;b++){var n=JAREN[a].niv[b];if(n.pre&&pad.indexOf(n.pre)===0)return [JAREN[a],n];}return [JAREN[0],JAREN[0].niv[0]];}
function hoofdstukken(n){if(!n.pre)return [];return P.filter(function(p){return p.pad.indexOf(n.pre)===0&&p.pad!==n.pre.replace(/\/$/,"");});}
function jaarTotaal(j){return j.niv.reduce(function(s,n){return s+hoofdstukken(n).length;},0);}
function naam(j,n){return j.titel+" · "+n.titel.toLowerCase();}
function jaarUrl(j,n){return "jaar.html?j="+j.id+(n?"&n="+n.id:"");}
function isSE(pad){return /\/(se|po-|eindexamen|proefwerk)/.test(pad);}
function blokken(p){var b=[];p.secties.forEach(function(s){b=b.concat(s);});return b;}
function telling(p){var b=blokken(p),t={ppt:0,doc:0,vid:0,act:0};b.forEach(function(x){if(x.t==="drive"){var e=ext(x.naam);if(e==="ppt")t.ppt++;else if(e==="vid")t.vid++;else t.doc++;}else if(x.t==="youtube")t.vid++;else if(x.t==="link")t.act++;});
  var s=[];if(APPS[p.pad])s.push("lesapp");if(t.ppt)s.push(t.ppt+" PowerPoint"+(t.ppt>1?"s":""));if(t.vid)s.push(t.vid+" film"+(t.vid>1?"s":""));if(t.doc)s.push(t.doc+" oefenstof");if(t.act)s.push(t.act+" online oefening"+(t.act>1?"en":""));return s.join(" · ");}
function ext(n){var e=(/\.(\w{2,4})$/.exec(n||"")||[])[1]||"";e=e.toLowerCase();return /pptx?|key/.test(e)?"ppt":/docx?|pages|odt/.test(e)?"doc":e==="pdf"?"pdf":/mp4|mov|m4v|webm/.test(e)?"vid":/xlsx?|csv/.test(e)?"xls":"doc";}
var ICON={ppt:["PPT","PowerPoint"],doc:["DOC","Document"],pdf:["PDF","PDF"],vid:["▶","Film"],xls:["XLS","Spreadsheet"]};
function nette(n){return (n||"Bestand").replace(/\.(\w{2,4})$/,"").replace(/^Economie\s+jaar\s+\d\s+(hoofdstuk|Hoofdstuk|H)\s*/i,"").replace(/\s+/g," ").trim()||n;}
function linkSoort(h){var d=(h.split("/")[2]||"").replace(/^www\./,"");return /nearpod/.test(d)?["nearpod","Nearpod"]:/edpuzzle/.test(d)?["edpuzzle","Edpuzzle"]:/socrative/.test(d)?["socrative","Socrative"]:/schooltv/.test(d)?["web","Schooltv"]:["web",d];}
function top(extra){return '<div class="top"><div class="wrap"><a class="brand" href="../index.html">Meneer <span>Boersen</span></a><nav class="crumbs" aria-label="Kruimelpad"><a href="index.html">Economie</a>'+(extra||"")+'</nav></div></div>';}
function voet(){return '<footer><div class="wrap">Economie mavo · Vellesan College · J. Boersen. Foto\'s: Unsplash (gratis licentie). PowerPoints, opdrachten en films openen vanuit Google Drive.</div></footer>';}

/* ---------- overzicht: zelfde opzet als de hoofdstukpagina's (body.rijk) ---------- */
function index(){
  var KL=[["var(--coral)"],["#7fd4c9"],["#f2c46b"]];

  var kaarten;
  /* één kaart per jaar en niveau (12 dec 2026): jaar 3 mavo en jaar 3 havo/vwo staan los, zodat niemand eerst een niveau hoeft te kiezen */
  kaarten=[];JAREN.forEach(function(j){var nv=j.niv.filter(function(n){return n.pre;});if(nv.length>1)nv.forEach(function(n){kaarten.push([j,n,1]);});else kaarten.push([j,nv.length===1&&j.niv.length===1?nv[0]:null,0]);});
  var jaar=function(g,i){var j=g[0],n=g[1],los=g[2],c=los?hoofdstukken(n).length:jaarTotaal(j);return '<a class="rchap io" style="--c:'+KL[i%3][0]+';--d:'+i+'" href="'+jaarUrl(j,n)+'"><img src="'+(los&&n.img?'img/'+n.img+'.jpg':'img/'+j.img+'.jpg')+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+j.id.slice(-1)+'</span><div class="body"><span class="tag">'+esc(los?n.titel:j.niv.map(function(x){return x.titel;}).join(" · "))+'</span><h3>'+esc(j.titel+(los?" "+n.titel.toLowerCase():""))+'</h3><p>'+esc(los&&n.intro?n.intro:j.intro)+'</p><div class="links">'+rSpans([c+" onderdelen"].concat(los?[]:j.niv.filter(function(x){return !x.pre;}).map(function(x){return x.titel+" volgt";})))+'</div></div></a>';};
  document.title="Economie · Meneer Boersen";
  document.body.className="rijk";
  document.body.innerHTML=rNav([["../geschiedenis.html","Geschiedenis"]],"#jaren","Kies je jaar")
  +'<section class="rhero"><div class="rhero-img" id="rimg" style="background-image:url(img/wereldhandel.jpg)" role="img" aria-label="Een containerhaven met kranen en duizenden containers aan het water"></div><div class="wrap rhero-in"><div class="eyebrow rv" style="--i:0;color:var(--coral)">Economie · mavo · Vellesan College</div><h1 class="rv" style="--i:1">Snap hoe <em>geld</em> werkt.</h1><p class="rv" style="--i:2">Jaar 2, 3 en 4: leren en oefenen per hoofdstuk, en alles voor je schoolexamens.</p><div class="rbtns rv" style="--i:3"><a class="rbtn primary" href="#jaren">Kies je jaar <span class="arr">→</span></a><a class="rbtn ghost" href="../geschiedenis.html">Naar Geschiedenis</a></div></div><div class="rscroll" aria-hidden="true"></div></section>'
  +'<section class="rblk" id="jaren"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Stap 1 · In welk jaar zit je?</div><h2>Kies je jaar.</h2></div><p>Daarna kies je je schoolexamen of je hoofdstuk. Daar vind je alles om te leren en te oefenen.</p></div><div class="rchaps '+(kaarten.length===4?'vier':'drie')+'">'+kaarten.map(jaar).join("")+'</div></div></section>'
  +'<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Ook Geschiedenis?</div><h2>Alles van meneer Boersen.</h2><p>De leeromgevingen van Geschiedenis staan op dezelfde site, met dezelfde opzet.</p><div class="rbtns"><a class="rbtn primary" href="../geschiedenis.html">Naar Geschiedenis <span class="arr">→</span></a><a class="rbtn ghost" href="../index.html">Naar de homepage</a></div></div></section>'
  +rVoet("mavo","Foto's: Unsplash (gratis licentie)");
  rijkGedrag({},false);}

/* ---------- jaar: eerst het niveau, daarna de hoofdstukken (opzet van de hoofdstukpagina's, body.rijk) ---------- */
var KLEUREN=["var(--coral)","#7fd4c9","#f2c46b","#b9d6cb"];
function rKop(j,n,extra){return rNav([["index.html","Economie"]].concat(extra||[]),"#hoofdstukken","Kies je hoofdstuk");}
function rHero(img,alt,eyebrow,kop,em,tekst,knoppen){return '<section class="rhero klein"><div class="rhero-img" id="rimg" style="background-image:url('+img+')"'+(alt?' role="img" aria-label="'+esc(alt)+'"':' aria-hidden="true"')+'></div><div class="wrap rhero-in"><div class="eyebrow rv" style="--i:0;color:var(--coral)">'+esc(eyebrow)+'</div><h1 class="rv" style="--i:1">'+esc(kop)+(em?'<em>'+esc(em)+'</em>':'')+'</h1><p class="rv" style="--i:2">'+esc(tekst)+'</p><div class="rbtns rv" style="--i:3">'+knoppen+'</div></div></section>';}
/* kaartbeeld: de hero van een hoofdstuk met eigen opzet, anders het thema */
function kaartImg(p,j){var c=RIJK[p.pad];return c?rSrc(c,c.hero,1):"img/"+(THEMA[p.pad]||j.img)+".jpg";}
/* "Hoofdstuk 3: De bank en jouw geld" -> [3, "De bank en jouw geld"] */
function hNum(p){var t=titel(p),m=/^Hoofdstuk\s*(\d+)\s*[:\-–]?\s*(.*)$/i.exec(t);return m?[+m[1],m[2]?m[2].charAt(0).toUpperCase()+m[2].slice(1):"Hoofdstuk "+m[1]]:[null,t];}
function jaar(){
  var j=JAREN.filter(function(x){return x.id===Q.get("j");})[0]||JAREN[1];
  var n=j.niv.filter(function(x){return x.id===Q.get("n");})[0];
  if(!n||!n.pre){niveau(j);return;}
  if(n.pta){jaarPta(j,n);return;}
  var L=hoofdstukken(n),se=L.filter(function(p){return isSE(p.pad);}).map(function(p,i){return [p,SE[p.pad]&&SE[p.pad].nr?SE[p.pad].nr:50+i];}).sort(function(a,b){return a[1]-b[1];}).map(function(a){return a[0];}),rest=L.filter(function(p){return !isSE(p.pad);}),
  nul=rest.filter(function(p){return hNum(p)[0]===0;}),hs=rest.filter(function(p){return hNum(p)[0]!==0&&!(RIJK[p.pad]&&RIJK[p.pad].van);});
  hs.sort(function(a,b){return (hNum(a)[0]===null?99:hNum(a)[0])-(hNum(b)[0]===null?99:hNum(b)[0]);});
  document.title=naam(j,n)+" · Economie";document.body.className="rijk";
  var url=function(p){return "h.html?p="+encodeURIComponent(p.pad);},
  tags=function(p){if(RIJK[p.pad]&&RIJK[p.pad].soort==="reken")return rSpans(["Welke formule?","Formulekaart","Instructiefilms"]);return rSpans((RIJK[p.pad]?["Nieuwe leeromgeving"]:[]).concat(telling(p).split(" · ").filter(Boolean).slice(0,3)));},
  kaart=function(p,i){var h=hNum(p);return '<a class="rchap io" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'" href="'+url(p)+'"><img src="'+kaartImg(p,j)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+(h[0]===null?"·":h[0])+'</span><div class="body"><span class="tag">'+(RIJK[p.pad]?"Nieuw · ":"")+(h[0]===null?"Extra":"Hoofdstuk "+h[0])+'</span><h3>'+esc(RIJK[p.pad]?RIJK[p.pad].kop.join(""):h[1])+'</h3><div class="links">'+tags(p)+'</div></div></a>';};
  var een=hs.length===1&&RIJK[hs[0].pad]?hs[0]:null;
  /* draait het jaar om de schoolexamens (SE's met een nummer), dan staan die bovenaan, onder elkaar, met hun hoofdstukken erin */
  var seEerst=se.some(function(p){return SE[p.pad]&&SE[p.pad].nr;}),zicht=se.filter(function(p){return !(SE[p.pad]&&SE[p.pad].verborgen);}),inSe={};
  if(seEerst)zicht.forEach(function(p){var z=SE[p.pad];if(z)z.delen.forEach(function(d){inSe[d]=1;});});
  var los=hs.filter(function(p){return !inSe[p.pad];}),nSe=zicht.filter(function(p){return SE[p.pad]&&SE[p.pad].nr;}).length,TEL=["","Eén","Twee","Drie","Vier","Vijf","Zes"];
  var oudeRij=function(p,i){var t=titel(p),m=/\(([^)]*)\)|(H\s*\d+\s*\+\s*H?\s*\d+.*)$/i.exec(t);return '<article class="rse kort io" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'"><a class="rse-kop" href="'+url(p)+'" aria-label="'+esc(t)+'"><img src="'+kaartImg(p,j)+'" alt="" loading="lazy"><span class="rse-nr"><small>Toets</small><b>'+esc((/SE\s*\d+/i.exec(t)||["·"])[0].replace(/\D+/g,"")||"·")+'</b></span></a><div class="rse-tx"><div class="eyebrow">'+esc(m?(m[1]||m[2]).replace(/\s+/g," "):"Toetsvoorbereiding")+'</div><h3><a href="'+url(p)+'">'+esc(t)+'</a></h3><div class="rse-acties"><a class="rbtn primary" href="'+url(p)+'">Open <span class="arr">→</span></a></div></div></article>';};
  var seBlok=function(){return '<section class="rblk'+(seEerst?"":" ralt")+'" id="toetsen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+(seEerst?esc(naam(j,n))+" · hier draait het om":"Toetsen en SE's")+'</div><h2>'+(seEerst?(TEL[nSe]||nSe)+" schoolexamens.":"Bereid je voor op de toets.")+'</h2></div><p>'+(seEerst?"Kies het schoolexamen waar je voor leert. Je vindt er de hoofdstukken, het oefenen en een oefen-SE.":"Per SE de stof die je moet kennen, het oefenen en een oefen-SE.")+'</p></div><div class="rses">'
    +zicht.map(function(p,i){return SE[p.pad]?rSeRij(p,i,seEerst):oudeRij(p,i);}).join("")+'</div></div></section>';};
  var nulBlok=function(){return nul.length?'<section class="rblk rnul'+(seEerst?" ralt na":"")+'" id="rekenen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+(seEerst?"Loop je vast met rekenen?":"Begin hier")+'</div><h2>'+(seEerst?"De rekenvaardigheden.":"Eerst de rekenvaardigheden.")+'</h2></div><p>De formules die je het hele jaar nodig hebt, met instructiefilms en oefenopgaven. Kom hier terug als je bij een hoofdstuk vastloopt met rekenen.</p></div>'
    +nul.map(function(p){return '<a class="rchap breed io" style="--c:var(--coral)" href="'+url(p)+'"><img src="'+kaartImg(p,j)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">0</span><div class="body"><span class="tag">Hoofdstuk 0</span><h3>'+esc(hNum(p)[1])+'</h3><div class="links">'+tags(p)+'</div></div></a>';}).join("")+'</div></section>':'';};
  var nuSe=seEerst?zicht.filter(function(p){return SE[p.pad]&&SE[p.pad].nu&&SE[p.pad].nr;})[0]:null;
  var h=rNav([["index.html","Economie"],[jaarUrl(j),j.titel]],seEerst?"#toetsen":"#hoofdstukken",seEerst?"Schoolexamens":"Kies je hoofdstuk")
  +rHero("img/"+(n.img||j.img)+".jpg",n.alt||"",'Economie · '+j.titel+' · '+n.titel.toLowerCase(),j.titel+" ",n.titel.toLowerCase(),n.intro||j.intro,seEerst?(nuSe?'<a class="rbtn primary" href="'+url(nuSe)+'">Naar '+esc(seNaam(SE[nuSe.pad]))+' <span class="arr">→</span></a>':'<a class="rbtn primary" href="#toetsen">Naar de schoolexamens <span class="arr">→</span></a>')+(nul.length?'<a class="rbtn ghost" href="#rekenen">Rekenvaardigheden</a>':''):'<a class="rbtn primary" href="#hoofdstukken">'+(een?"Naar hoofdstuk "+hNum(een)[0]:"Naar de hoofdstukken")+' <span class="arr">→</span></a>'+(se.length?'<a class="rbtn ghost" href="#toetsen">Toetsen en SE\'s</a>':''));
  if(seEerst){h+=seBlok();
    if(los.length)h+='<section class="rblk" id="hoofdstukken"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+esc(naam(j,n))+'</div><h2>Ook dit jaar.</h2></div><p>Deze hoofdstukken horen niet bij een schoolexamen.</p></div><div class="rchaps vier">'+los.map(kaart).join("")+'</div></div></section>';
    h+=nulBlok();}
  else{h+=nulBlok();
    if(een)h+=rUitgelicht(een,j,n);
    else h+='<section class="rblk" id="hoofdstukken"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+esc(naam(j,n))+'</div><h2>'+(hs.length===1?"Het hoofdstuk.":"De "+hs.length+" hoofdstukken.")+'</h2></div><p>Per hoofdstuk de PowerPoints, de uitleg, de filmpjes en de oefenstof. Kies het hoofdstuk waar je in de les mee bezig bent.</p></div><div class="rchaps vier">'+hs.map(kaart).join("")+'</div></div></section>';
    if(zicht.length)h+=seBlok();}
  h+='<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Verkeerde plek?</div><h2>Ander jaar of niveau.</h2><p>Kies een ander jaar of ga terug naar het overzicht van Economie.</p><div class="rbtns">'+(j.niv.length>1?'<a class="rbtn primary" href="'+jaarUrl(j)+'">Ander niveau <span class="arr">→</span></a>':'')+'<a class="rbtn '+(j.niv.length>1?"ghost":"primary")+'" href="index.html">Ander jaar</a></div></div></section>'+rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),n.beeld||"Foto's: Unsplash (gratis licentie)");
  document.body.innerHTML=h;rijkGedrag({},false);
  if(een)rUitgelichtVul(een);}
/* ---------- jaarpagina in twee delen (jaar 3 mavo, 11 dec 2026): Informatie (de hoofdstukken) en Leerlab (oefenen), met daaronder de toetsen uit het PTA.
   De hoofdstukken staan niet meer los op de startpagina: jaar.html?j=..&n=..&deel=informatie en &deel=leerlab zijn de twee delen. ---------- */
function ptaToetsen(n){return hoofdstukken(n).filter(function(p){return SE[p.pad]&&SE[p.pad].pta;}).sort(function(a,b){return +SE[a.pad].nr-+SE[b.pad].nr;});}
/* de hoofdstukken van dit niveau in de volgorde van het boek, daarna de hoofdstukken uit een ander boek (n.extra); elk met de toets uit het PTA waar het bij hoort */
function ptaHoofdstukken(j,n){var bij={};ptaToetsen(n).forEach(function(p){var z=SE[p.pad];z.delen.forEach(function(d){bij[d]=z.lab?z.soort:(z.po?"PO ":"SE ")+z.nr;});});
  var eigen=hoofdstukken(n).filter(function(p){return !isSE(p.pad)&&RIJK[p.pad]&&RIJK[p.pad].soort!=="reken"&&!RIJK[p.pad].van&&hNum(p)[0]!==null;}).sort(function(a,b){return hNum(a)[0]-hNum(b)[0];});
  var extra=(n.extra||[]).map(function(pad){return P.filter(function(x){return x.pad===pad;})[0];}).filter(Boolean);
  return eigen.map(function(p){return {p:p,pad:p.pad,c:RIJK[p.pad],nr:hNum(p)[0],bij:bij[p.pad]||"",boek:""};}).concat(extra.map(function(p){var jn=jaarVan(p.pad);return {p:p,pad:p.pad,c:RIJK[p.pad],nr:hNum(p)[0],bij:bij[p.pad]||"",boek:"boek "+jn[0].titel.slice(-1)+" "+jn[1].titel.toLowerCase()};}));}
function ptaTel(T){var TEL=["Geen","Eén","Twee","Drie","Vier","Vijf","Zes"],po=T.filter(function(p){return SE[p.pad].po;}).length,pw=T.filter(function(p){return SE[p.pad].lab;}).length,se=T.length-po-pw;
  if(pw&&!se&&!po)return "Je oefent hier voor de toets in de proefwerkweek.";
  return (TEL[se]||se)+" schoolexamen"+(se===1?"":"s")+(po?" en "+(["geen","één","twee","drie"][po]||po)+" praktische opdracht"+(po===1?"":"en"):"")+".";}
function jaarPta(j,n){
  var deel=Q.get("deel"),basis=jaarUrl(j,n),T=ptaToetsen(n),H=ptaHoofdstukken(j,n),nu=T.filter(function(p){return SE[p.pad].pta.nu;})[0],
  pwJ=T.length&&T.every(function(p){return SE[p.pad].lab;}),TT=pwJ?"Toetsen":"Schoolexamens",
  nul=hoofdstukken(n).filter(function(p){return RIJK[p.pad]&&RIJK[p.pad].soort==="reken";})[0],
  u=function(pad){return "h.html?p="+encodeURIComponent(pad);},wie=naam(j,n),
  /* de drie delen als vaste balk onder de hero, zodat je altijd kunt wisselen */
  balk=function(aan){return '<nav class="rsteps rdelen" id="rsteps" aria-label="De delen van '+esc(wie)+'"><div class="wrap"><ol>'
    +[["informatie",basis+"&deel=informatie","Leren",""],["leerlab",basis+"&deel=leerlab","Oefenen",""],["",basis+"#toetsen",TT,""]].map(function(x,i){return '<li><a href="'+x[1]+'"'+(aan===x[0]?' aria-current="page"':'')+'><b>'+(i+1)+'</b>'+x[2]+'</a></li>';}).join("")+'</ol></div></nav>';},
  eind='<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Verkeerde plek?</div><h2>Ander jaar of niveau.</h2><p>Kies een ander jaar of ga terug naar het overzicht van Economie.</p><div class="rbtns">'+(j.niv.length>1?'<a class="rbtn primary" href="'+jaarUrl(j)+'">Ander niveau <span class="arr">→</span></a>':'')+'<a class="rbtn '+(j.niv.length>1?"ghost":"primary")+'" href="index.html">Ander jaar</a></div></div></section>'+rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),n.beeld||"Foto's: Unsplash (gratis licentie) · beelden gemaakt voor deze site");
  document.body.className="rijk";
  if(deel==="informatie"){
    document.title="Leren · "+wie+" · Economie";
    var kaart=function(h,i){return '<a class="rchap io" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'" href="'+u(h.pad)+'"><img src="'+rSrc(h.c,h.c.hero,1)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+h.nr+'</span><div class="body"><span class="tag">Hoofdstuk '+h.nr+(h.bij?" · "+esc(h.bij):"")+'</span><h3>'+esc(h.c.kop.join(""))+'</h3></div></a>';},
    eigen=H.filter(function(h){return !h.boek;}),ander=H.filter(function(h){return h.boek;}),zonder=eigen.filter(function(h){return !h.bij;});
    document.body.innerHTML=rNav([["index.html","Economie"],[basis,wie]],basis+"&deel=leerlab","Naar Oefenen")
    +rHero("img/"+(n.img||j.img)+".jpg","","Economie · "+wie+" · deel 1","Le","ren","Hier leer je de stof. Kies een hoofdstuk. Per paragraaf vind je de leerdoelen, de dia's uit de les, de filmpjes en de begrippen.",'<a class="rbtn primary" href="#hoofdstukken">Kies een hoofdstuk <span class="arr">→</span></a><a class="rbtn ghost" href="'+basis+'">Terug naar '+esc(j.titel.toLowerCase())+'</a>')
    +balk("informatie")
    +'<section class="rblk" id="hoofdstukken"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Het boek van '+esc(j.titel.slice(-1)+" "+n.titel.toLowerCase())+'</div><h2>De '+eigen.length+' hoofdstukken.</h2></div><p>Bij elk hoofdstuk staat bij welke toets het hoort.'+(zonder.length?' Hoofdstuk '+zonder.map(function(h){return h.nr;}).join(" en ")+' komt in jaar 4 terug in een schoolexamen.':'')+'</p></div><div class="rchaps vier">'+eigen.map(kaart).join("")+'</div></div></section>'
    +(ander.length?'<section class="rblk ralt" id="anderboek"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Uit het '+esc(ander[0].boek)+'</div><h2>Ook voor '+esc(ander[0].bij||"dit jaar")+'.</h2></div><p>Deze hoofdstukken staan in het boek van jaar 4. Je leert ze dit jaar al, voor '+esc(ander[0].bij||"een schoolexamen")+'.'+(n.extraNaam?" "+esc(n.extraNaam):"")+'</p></div><div class="rchaps vier">'+ander.map(kaart).join("")+'</div></div></section>':'')
    +(nul?'<section class="rblk rnul'+(ander.length?"":" ralt")+'" id="rekenen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Loop je vast met rekenen?</div><h2>De rekenvaardigheden.</h2></div><p>De formules die je het hele jaar nodig hebt, met instructiefilms en oefenopgaven.</p></div><a class="rchap breed io" style="--c:var(--coral)" href="'+u(nul.pad)+'"><img src="'+kaartImg(nul,j)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">0</span><div class="body"><span class="tag">Hoofdstuk 0</span><h3>'+esc(hNum(nul)[1])+'</h3><div class="links">'+rSpans(["Welke formule?","Formulekaart","Instructiefilms"])+'</div></div></a></div></section>':'')
    +eind;
    rijkGedrag({},false);return;}
  if(deel==="leerlab"){
    document.title="Oefenen · "+wie+" · Economie";
    var start=Math.max(0,H.map(function(h){return nu&&SE[nu.pad].delen.indexOf(h.pad)>-1;}).indexOf(true)),hk=Q.get("h");
    H.forEach(function(h,i){if(hk&&h.c.map===hk)start=i;});
    /* opdrachten op papier per hoofdstuk: de bestanden die bij de toetsen staan (extra met een Drive-link), bij het hoofdstuk uit de naam */
    var papier=function(h){var uit=[];T.forEach(function(p){var z=SE[p.pad];if(z.delen.indexOf(h.pad)<0)return;(z.extra||[]).forEach(function(g){if(/^https?:/.test(g[0])&&new RegExp("hoofdstuk "+h.nr+"\\b","i").test(g[1]))uit.push(g);});});return uit;},
    toets=function(h){var eigenT=T.filter(function(p){var z=SE[p.pad];return z.toets&&z.toets[0]===h.c.map+"/toets.html";})[0];
      return eigenT?seTeg(SE[eigenT.pad].toets[0],"",'Test jezelf',esc(SE[eigenT.pad].toets[1]),esc(SE[eigenT.pad].toets[2]),'se'):"";};
    document.body.innerHTML=rNav([["index.html","Economie"],[basis,wie]],basis+"&deel=informatie","Naar Leren")
    +rHero("img/"+(n.img||j.img)+".jpg","","Economie · "+wie+" · deel 2","Oefe","nen","Hier oefen je met de stof. Kies een hoofdstuk en daarna wat je wilt doen: begrippen, rekenen, een quiz, een game of een oefentoets.",'<a class="rbtn primary" href="#lab">Kies een hoofdstuk <span class="arr">→</span></a><a class="rbtn ghost" href="'+basis+'">Terug naar '+esc(j.titel.toLowerCase())+'</a>')
    +balk("leerlab")
    +'<section class="rblk rapp rlabvol" id="lab"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Kies je hoofdstuk</div><h2>Waar wil je mee oefenen?</h2></div><p>Heb je de stof nog niet geleerd? Ga dan eerst naar <a href="'+basis+'&deel=informatie">Leren</a>.</p></div>'
    +'<div class="rlabk veel" role="group" aria-label="Kies een hoofdstuk">'+H.map(function(h,i){return '<button type="button" data-labh="'+i+'" aria-pressed="'+(i===start)+'" aria-label="Hoofdstuk '+h.nr+': '+esc(h.c.kop.join(""))+(h.boek?" ("+esc(h.boek)+")":"")+'"><b>H'+h.nr+'</b>'+(h.boek?'<span>'+esc(h.boek)+'</span>':'')+'</button>';}).join("")+'</div>'
    +H.map(function(h,i){var pp=papier(h),tt=toets(h);return '<div class="rlabp" data-labp="'+i+'"'+(i===start?'':' hidden')+'><div class="rlabkop"><img src="'+rSrc(h.c,h.c.hero,1)+'" alt="" loading="lazy"><div><small>Hoofdstuk '+h.nr+(h.boek?" · "+esc(h.boek):"")+(h.bij?" · "+esc(h.bij):"")+'</small><h3>'+esc(h.c.kop.join(""))+'</h3></div><a class="rbtn ghost" href="'+u(h.pad)+'" aria-label="Leren bij hoofdstuk '+h.nr+'">Eerst leren <span class="arr">→</span></a></div>'
      +'<div class="roef lab">'+labTegels(h,!!tt)+tt+pp.map(function(g){return seTeg(g[0],"","Opdracht op papier",esc(g[1]),esc(g[2]));}).join("")+'</div></div>';}).join("")
    +'</div></section>'+rGolf("")+eind;
    rijkGedrag({},false);
    document.addEventListener("click",function(e){var k=e.target.closest("[data-labh]");if(!k)return;var i=k.dataset.labh;
      document.querySelectorAll("[data-labh]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.labh===i?"true":"false");});
      document.querySelectorAll("[data-labp]").forEach(function(x){x.hidden=x.dataset.labp!==i;});
      try{history.replaceState(null,"",basis+"&deel=leerlab&h="+H[+i].c.map+"#lab");}catch(err){}});
    return;}
  /* start: twee deuren (Informatie, Leerlab) en de toetsen uit het PTA */
  document.title=wie+" · Economie";
  var deur=function(href,nr,tag,kop,tx,img,kleur,chips){return '<a class="rchap rdeur io" style="--c:'+kleur+';--d:'+(nr-1)+'" href="'+href+'"><img src="'+img+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+nr+'</span><div class="body"><span class="tag">'+tag+'</span><h3>'+kop+'</h3><p>'+tx+'</p><div class="links">'+rSpans(chips)+'</div></div></a>';},
  hNu=nu?H.filter(function(h){return SE[nu.pad].delen.indexOf(h.pad)>-1;})[0]:null,
  rij=function(p,i){var z=SE[p.pad],t=z.pta,soort=z.lab?"Toets":z.po?"PO":"SE",c=RIJK[z.delen[0]],wie=z.lab?z.naam:soort+" "+z.nr;
    return '<article class="rse kort rptar io'+(t.nu?" nu":"")+'" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'"><a class="rse-kop" href="'+u(p.pad)+'" aria-label="'+esc(z.lab?z.naam:wie+": "+z.naam)+'"><img src="'+rSrc(c,c.hero,1)+'" alt="" loading="lazy"><span class="rse-nr"><small>'+soort+'</small><b>'+esc(z.nrKort&&z.lab?z.nrKort:z.nr)+'</b></span></a>'
    +'<div class="rse-tx">'+(t.nu?'<div class="rnu">'+esc(t.nu)+'</div>':'')+'<div class="eyebrow">'+esc(z.kort)+'</div><h3><a href="'+u(p.pad)+'">'+esc(z.naam)+'</a></h3>'
    +(t.stof.length>1?'<ul class="rstof">'+t.stof.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>':'')
    +'<ul class="rpta" aria-label="'+(z.lab?"Over de toets":"Uit het PTA")+'">'+ptaFeiten(t).map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>'
    +'<div class="rse-acties"><a class="rbtn primary" href="'+u(p.pad)+'">Open '+esc(z.lab?"de "+z.soort.toLowerCase():wie)+' <span class="arr">→</span></a>'+(z.toets?'<a class="rbtn line" href="'+z.toets[0]+'">'+esc(z.toets[1])+(z.toets[1]==="Oefen-SE"?" maken":"")+'</a>':'')+'</div></div></article>';};
  document.body.innerHTML=rNav([["index.html","Economie"],[jaarUrl(j),j.titel]],"#toetsen",TT)
  +rHero("img/"+(n.img||j.img)+".jpg",n.alt||"",'Economie · '+j.titel+' · '+n.titel.toLowerCase(),j.titel+" ",n.titel.toLowerCase(),"Eerst leer je de stof bij Leren. Daarna oefen je bij Oefenen. Onderaan staan je "+TT.toLowerCase()+".",'<a class="rbtn primary" href="'+basis+'&deel=informatie">Leren <span class="arr">→</span></a><a class="rbtn ghost" href="'+basis+'&deel=leerlab">Oefenen</a>'+(nu?'<a class="rbtn ghost" href="'+u(nu.pad)+'">SE '+SE[nu.pad].nr+'</a>':''))
  +'<section class="rblk" id="delen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+esc(wie)+' · twee delen</div><h2>Wat ga je doen?</h2></div><p>Leren en oefenen staan apart. Begin bij Leren en ga daarna naar Oefenen.</p></div><div class="rchaps rdeuren">'
  +deur(basis+"&deel=informatie",1,"Deel 1","Leren","Alle hoofdstukken met de leerdoelen, de dia's uit de les, de filmpjes en de begrippen.","img/"+j.img+".jpg","var(--coral)",["Hoofdstukken","Dia's","Filmpjes","Begrippen"])
  +deur(basis+"&deel=leerlab",2,"Deel 2","Oefenen","Oefenen per hoofdstuk: begrippen, rekenen, quiz, games, opdrachten en oefentoetsen.",hNu?rSrc(hNu.c,hNu.c.hero,1):"img/toets.jpg","#7fd4c9",["Begrippen","Rekentrainer","Quiz","Games","Oefentoetsen"])
  +'</div></div></section>'
  +'<section class="rblk ralt" id="toetsen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+(pwJ?esc(wie)+' · de proefwerkweek':'Volgens het PTA van '+esc(j.titel.slice(-1)+" "+n.titel.toLowerCase()))+'</div><h2>'+(pwJ?"Je toets.":"Je schoolexamens.")+'</h2></div><p>'+esc(ptaTel(T))+' '+(pwJ?'Je vindt er de stof, het oefenen en de oefentoetsen.':'Kies de toets waar je voor leert. Je vindt er de stof en het oefenen.')+'</p></div><div class="rses">'+T.map(rij).join("")+'</div></div></section>'
  +eind;
  rijkGedrag({},false);}
/* een niveau met één hoofdstuk: geen losse kaart in een leeg raster, maar het hoofdstuk uitgelicht met de twee delen (leren, oefenen) en de paragrafen */
function rUitgelicht(p,j,n){var c=RIJK[p.pad],h=hNum(p),u="h.html?p="+encodeURIComponent(p.pad);
  return '<section class="rblk" id="hoofdstukken"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+esc(naam(j,n))+'</div><h2>Hoofdstuk '+h[0]+' staat klaar.</h2></div><p>Eerst leer je de stof per paragraaf, daarna oefen je tot je het kunt. De andere hoofdstukken van '+esc(n.titel.toLowerCase())+' volgen later.</p></div>'
  +'<div class="ruit"><a class="rchap io" style="--c:var(--coral)" href="'+u+'"><img src="'+rSrc(c,c.hero,1)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+h[0]+'</span><div class="body"><span class="tag">Hoofdstuk '+h[0]+'</span><h3>'+esc(c.kop.join(""))+'</h3><p>'+esc(c.intro)+'</p></div></a>'
  +'<div class="ruit-tx io" style="--d:1"><a class="rdeel" href="'+u+'#paragrafen"><b>1</b><span><strong>Leren</strong><small>Per paragraaf de leerdoelen, de dia\'s uit de les, de filmpjes en de begrippen.</small></span><i aria-hidden="true">→</i></a>'
  +'<div class="rdeel-pars" id="ruitpars"></div>'
  +'<a class="rdeel" href="'+u+'#oefenen"><b>2</b><span><strong>Oefenen</strong><small>Begrippen, rekenen, quiz, games en oefentoetsen die je zelf nakijkt.</small></span><i aria-hidden="true">→</i></a></div></div></div></section>';}
function rUitgelichtVul(p){var c=RIJK[p.pad],el=$("ruitpars");fetch(c.map+"/data.json").then(function(r){return r.json();}).then(function(D){
  el.innerHTML=D.pars.map(function(x){var d=rTel(D,x);return '<a href="'+rUrl(p,x.id)+'" style="--k:'+c.kleur[x.id][1]+'"><b>'+x.id+'</b><span>'+esc(x.t)+'</span>'+(d?'<em>'+d+' van '+x.q.length+'</em>':'')+'</a>';}).join("");
  var o=document.querySelectorAll(".ruit .rdeel")[1];if(o&&D.oefen)o.href=D.oefen;}).catch(function(){});}

function niveau(j){
  document.title=j.titel+" · Economie";document.body.className="rijk";
  var h=rNav([["index.html","Economie"]],"#niveau","Kies je niveau")
  +rHero("img/"+j.img+".jpg","","Economie · "+j.titel,j.titel,"",j.intro,'<a class="rbtn primary" href="#niveau">Kies je niveau <span class="arr">→</span></a><a class="rbtn ghost" href="index.html">Ander jaar</a>')
  +'<section class="rblk" id="niveau"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Stap 2</div><h2>Op welk niveau zit je?</h2></div><p>Daarna kies je je hoofdstuk.</p></div><div class="rchaps">'+j.niv.map(function(n,i){
    var c=hoofdstukken(n).length,binnen='<span class="glare"></span><span class="num">'+esc(n.titel.charAt(0))+'</span><div class="body"><span class="tag">'+(n.pre?c+" onderdelen":"Volgt binnenkort")+'</span><h3>'+esc(n.titel)+'</h3><p>'+(n.pre?esc(naam(j,n))+": alle hoofdstukken, PowerPoints, oefenstof, filmpjes en lesapps.":"De lesstof voor "+esc(n.titel.toLowerCase())+" komt later op de site.")+'</p></div>';
    return n.pre?'<a class="rchap io" style="--c:'+KLEUREN[i]+';--d:'+i+'" href="'+jaarUrl(j,n)+'"><img src="img/'+(n.img||j.img)+'.jpg" alt="" loading="lazy">'+binnen+'</a>':'<div class="rchap volgt io" style="--c:'+KLEUREN[i]+';--d:'+i+'" aria-disabled="true">'+binnen+'</div>';}).join("")+'</div></div></section>'
  +rVoet(j.titel.toLowerCase(),"Foto's: Unsplash (gratis licentie)");
  document.body.innerHTML=h;rijkGedrag({},false);}

/* ---------- hoofdstuk op volle breedte (RIJK) ---------- */
function rijk(p,j,n,c){
  fetch(c.map+"/data.json").then(function(r){return r.json();}).then(function(D){
    if(c.soort==="reken"){rekenen(p,j,n,c,D);rijkGedrag(D,false);return;}
    var x=D.pars.filter(function(y){return y.id===Q.get("par");})[0];
    document.body.className="rijk";
    if(x)paragraaf(p,j,n,c,D,x);else{hoofdpagina(p,j,n,c,D);hfTabs();}
    if(x)rLicht(c,x);
    var dv=x&&c.dias&&c.dias[x.id]||x&&x.id;if(x&&D.deck[dv])rDeck($("rdeck"),c.map+"/slides/"+dv+"/",D.deck[dv],D.steps[dv]||{},"deck-"+c.map+"-"+dv);
    rijkGedrag(D,!!x);
  }).catch(function(){document.body.innerHTML='<main class="wrap"><p>De pagina kon niet laden. Probeer het opnieuw.</p></main>';});}
function rUrl(p,id){return "h.html?p="+encodeURIComponent(p.pad)+(id?"&par="+id:"");}
/* hoofdstuk 0 rekenvaardigheden: keuzehulp, formulekaart, instructiefilms en oefenstof (inhoud met de hand geschreven in j3h0/data.json) */
function rekenen(p,j,n,c,D){
  var t=rKort(p),bn=jaarUrl(j,n),alle=[].concat.apply([],D.groepen.map(function(g){return g.f;})),F=function(id){return alle.filter(function(f){return f.id===id;})[0];},
  kaart=function(f,i){return '<div class="rform io" id="f-'+f.id+'" style="--d:'+(i%4)+'"><div class="eyebrow">'+esc(f.naam)+'</div>'+rMee(f)+'</div>';},
  film=function(f){return '<div class="rfilm io"><div class="yt"><img src="https://drive.google.com/thumbnail?id='+esc(f.film)+'&sz=w1200" alt="" loading="lazy" onerror="this.remove()"><button data-film="'+esc(f.film)+'" aria-label="Speel film af: '+esc(f.t)+'"><span></span></button></div><div class="rfilm-tx"><div class="eyebrow">Instructiefilm</div><h3>'+esc(f.t)+'</h3><p>'+esc(f.d)+'</p></div></div>';},
  bestand=function(b,soort){return '<a class="file" href="'+rLink(b[1])+'" target="_blank" rel="noopener"><span class="ic '+(soort==="PPT"?"ppt":"doc")+'">'+soort+'</span><span>'+esc(b[0])+'<small>Opent in Google Drive</small></span></a>';};
  /* keuzehulp volgens het schema van de docent: eerst € of %, daarna stijging/daling */
  var stap=function(id,vraag,knoppen){return '<div class="rkies-stap" data-stap="'+id+'"'+(id==="1"?"":" hidden")+'><p class="rkies-v">'+vraag+'</p><div class="rkies-k">'+knoppen.map(function(k){return '<button data-kies="'+k[1]+'">'+k[0]+'</button>';}).join("")+'</div></div>';};
  document.title=c.kop.join("")+" · Economie "+naam(j,n);document.body.className="rijk";
  document.body.innerHTML=rNav([["index.html","Economie"],[bn,j.titel]],"#oefenstof","Oefenstof")
  +'<section class="rhero"><div class="rhero-img" id="rimg" style="background-image:url('+rSrc(c,c.hero)+')" role="img" aria-label="'+esc(c.alt)+'"></div><div class="wrap rhero-in"><div class="eyebrow rv" style="--i:0;color:var(--coral)">Economie · '+esc(naam(j,n))+' · '+esc(t.toLowerCase())+'</div><h1 class="rv" style="--i:1">'+esc(c.kop[0])+'<em>'+esc(c.kop[1])+'</em></h1><p class="rv" style="--i:2">'+esc(c.intro)+'</p><div class="rbtns rv" style="--i:3"><a class="rbtn primary" href="#kies">Welke formule? <span class="arr">→</span></a><a class="rbtn ghost" href="#formules">Alle formules</a></div></div><div class="rscroll" aria-hidden="true"></div></section>'
  +'<section class="rblk" id="kies"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Stap voor stap</div><h2>Welke formule kies je?</h2></div><p>Lees de vraag goed. Kijk eerst wat er achter je antwoord moet staan: euro\'s of procenten. Dit schema moet je voor de toets uit je hoofd kennen.</p></div>'
  +'<div class="rkiesgrid"><div class="rkies io" id="rkies">'
  +stap("1","Wat moet er achter je antwoord staan?",[["€ of een aantal","euro"],["%","2"]])
  +stap("2","Gaat het om een stijging of een daling?",[["Ja, iets wordt duurder of goedkoper","verandering"],["Nee","procent"]])
  +'<div class="rkies-uit" hidden></div></div>'+film(D.films[0])+'</div></div></section>'
  +'<section class="rblk ralt" id="formules"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Formulekaart</div><h2>Alle formules van '+esc(j.titel.toLowerCase())+'.</h2></div><p>'+esc(D.afronden)+'</p></div>'
  +D.groepen.map(function(g){return '<div class="rgroep"><h3 class="io">'+esc(g.t)+'</h3><p class="rgroep-sub io">'+esc(g.sub)+'</p><div class="rforms">'+g.f.map(kaart).join("")+'</div></div>';}).join("")+'</div></section>'
  +'<section class="rblk" id="films"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Instructiefilms</div><h2>Kijk hoe het moet.</h2></div><p>Bij elke film hoort een formule van de formulekaart. Kijk de film en maak daarna de oefenstof.</p></div><div class="rfilms">'+D.films.slice(1).map(film).join("")+'</div>'
  +'<div class="files" style="margin-top:22px">'+bestand(D.ppt,"PPT")+(D.schema?bestand(D.schema,"DOC"):"")+'</div></div></section>'
  +rGolf(" top")+rOefenstof(D,t)+rGolf("")
  +'<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Formules in je hoofd?</div><h2>Door naar de hoofdstukken.</h2><p>Kom hier terug als je bij een hoofdstuk vastloopt met rekenen.</p><div class="rbtns"><a class="rbtn primary" href="'+jaarUrl(j,n)+'">Alle hoofdstukken <span class="arr">→</span></a><a class="rbtn ghost" href="index.html">Economie</a></div></div></section>'
  +rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),c.beeld);
  document.addEventListener("click",function(e){var b=e.target.closest("[data-mee]");if(b)rMeeStap(b.closest(".rform"));});
  $("rkies").addEventListener("click",function(e){var b=e.target.closest("[data-kies]");if(!b)return;var k=b.dataset.kies,box=$("rkies"),uit=box.querySelector(".rkies-uit");
    if(k==="opnieuw"){box.querySelectorAll(".rkies-stap").forEach(function(s){s.hidden=s.dataset.stap!=="1";});uit.hidden=true;return;}
    if(k==="2"){box.querySelector('[data-stap="1"]').hidden=true;box.querySelector('[data-stap="2"]').hidden=false;return;}
    var f=F(k);box.querySelectorAll(".rkies-stap").forEach(function(s){s.hidden=true;});uit.hidden=false;
    uit.innerHTML='<p class="rkies-v">Gebruik deze formule:</p><div class="rform-f">'+esc(f.f)+'</div><p>'+esc(f.w)+'</p><div class="rkies-k"><a href="#f-'+f.id+'">Bekijk het voorbeeld ↓</a><button data-kies="opnieuw">Opnieuw</button></div>';});}

/* "Reken mee": het voorbeeld bij een formule bouwt zich stap voor stap op, zoals de leerling het op papier schrijft.
   Stap 0 alleen de formule, stap 1 "= berekening" (de getallen verschijnen een voor een), stap 2 "= uitkomst". Eén tik is één stap.
   Vb in data.json: "situatie: berekening = uitkomst. extra zin". Alleen opacity en transform. */
function rMee(f){var m=/^(.*?\S):\s+(.*?)\s=\s(.*)$/.exec(f.vb||"");
  if(!m)return '<div class="rform-f">'+esc(f.f)+'</div><p>'+esc(f.w)+'</p><p class="rform-vb"><b>Voorbeeld</b>'+esc(f.vb)+'</p>';
  var sit=m[1],som=m[2],rest=m[3].replace(/\.$/,""),k=rest.search(/\.\s/),uit=k<0?rest:rest.slice(0,k),extra=k<0?"":rest.slice(k+2),n=0,
  regel=som.split(/(\s*[()×:+−^]\s*)/).filter(function(x){return x!=="";}).map(function(x){var op=/^[\s()×:+−^]+$/.test(x);n++;
    return '<span class="'+(op?"rmee-o":"rmee-g")+'" style="--n:'+n+'">'+esc(x)+'</span>';}).join("");
  return '<div class="rform-f rmee" data-st="0" aria-hidden="true"><div>'+esc(f.f)+'</div><div class="rmee-r1"><span class="rmee-is">= </span>'+regel+'</div><div class="rmee-r2" style="--n:0">= '+esc(uit)+'</div></div>'
    +'<p class="vh" aria-live="polite" data-mee-sr>Formule: '+esc(f.f)+'</p>'
    +'<p>'+esc(f.w)+'</p><div class="rform-vb"><b>Voorbeeld</b><span>'+esc(sit)+'.</span>'
    +(extra?'<span class="rmee-extra"> '+esc(extra)+'.</span>':'')
    +'<button type="button" class="rmee-k" data-mee data-som="'+esc(som)+'" data-uit="'+esc(uit)+'" data-f="'+esc(f.f)+'">Reken mee <span aria-hidden="true">→</span></button></div>';}
function rMeeStap(kaart){if(!kaart)return;var box=kaart.querySelector(".rmee"),b=kaart.querySelector("[data-mee]"),sr=kaart.querySelector("[data-mee-sr]"),
  st=(+box.dataset.st+1)%3,lab=["Reken mee","Uitkomst","Opnieuw"];box.dataset.st=st;kaart.classList.toggle("mee-klaar",st===2);
  b.innerHTML=lab[st]+(st===2?' <span aria-hidden="true">↺</span>':' <span aria-hidden="true">→</span>');
  sr.textContent=st===0?"Formule: "+b.dataset.f:st===1?"Ingevuld: "+b.dataset.som:"Uitkomst: "+b.dataset.som+" = "+b.dataset.uit;}
/* Lijnenveld (idee: generatieve kunst met een vast zaadgetal). Dunne lijnen die als een stijgende grafiek naar rechtsboven stromen,
   in de huiskleuren. Elk SE krijgt zijn eigen patroon (zaad = pad van de pagina) en houdt dat altijd. Eén keer getekend, daarna beweegt
   alleen het canvas zelf (transform/opacity in economie.css). Minder lijnen op kleine schermen. */
function rVeld(doos,zaad){if(!doos)return;
  var cv=document.createElement("canvas"),ctx=cv.getContext("2d");if(!ctx)return;cv.className="rveld";cv.setAttribute("aria-hidden","true");doos.appendChild(cv);
  var h=2166136261;for(var i=0;i<zaad.length;i++){h^=zaad.charCodeAt(i);h=Math.imul(h,16777619);}
  var bw=0;
  function teken(){var W=cv.clientWidth,H=cv.clientHeight;if(!W||!H||Math.abs(W-bw)<40&&bw)return;bw=W;
    var dpr=Math.min(devicePixelRatio||1,W<700?1.5:2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    var a=h>>>0,R=function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    var f1=.0026+R()*.0018,f2=.002+R()*.0016,f3=.0009+R()*.001,p1=R()*6.3,p2=R()*6.3,p3=R()*6.3,k=W<700?.75:1,
      hoek=function(x,y){return -.42+.85*Math.sin(x*f1+p1)*Math.cos(y*f2+p2)+.45*Math.sin((x*.6+y)*f3+p3);},
      n=Math.max(60,Math.min(240,Math.round(W*H/2800))),stap=3.2*k;
    ctx.lineCap="round";
    for(var l=0;l<n;l++){var x=-60+R()*(W+60),y=R()*(H+120)-40,koraal=R()<.07,len=70+R()*110|0;
      ctx.beginPath();ctx.moveTo(x,y);
      for(var s2=0;s2<len;s2++){var g=hoek(x,y);x+=Math.cos(g)*stap;y+=Math.sin(g)*stap;ctx.lineTo(x,y);if(x>W+20||y<-30||y>H+30)break;}
      ctx.lineWidth=koraal?1.5:.7+R()*.7;ctx.strokeStyle=koraal?"rgba(255,141,144,"+(.5+R()*.3)+")":"rgba(168,222,204,"+(.08+R()*.2)+")";ctx.stroke();}
    cv.classList.add("aan");}
  requestAnimationFrame(teken);var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(teken,200);});}
/* groene band met opgaven, nakijkbladen en oefentoetsen (D.extra) voor hoofdstukken zonder oefenomgeving */
function rOefenstof(D,t){return '<section class="rblk rapp" id="oefenstof"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">'+(D.pars?"Deel 2 · Oefenen":"Oefenstof")+'</div><h2>Oefen tot je het kunt.</h2></div><p>Opgaven, nakijkbladen en een oefentoets bij '+esc(t.toLowerCase())+'. Maak eerst de opgaven zonder hulp en kijk ze daarna zelf na.</p></div><div class="roef'+(D.extra.length===3?" n3":"")+'">'
    +D.extra.map(function(m,i){var M=D.mat[m];return '<div class="io rmat" style="--d:'+i+'"><b>'+(i+1)+'</b><h3>'+esc(M[0])+'</h3>'+(M[2]?'<p>'+esc(M[2])+'</p>':'')+'<div class="rmat-l">'+M[1].map(function(l){return '<a href="'+rLink(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+' ↗</a>';}).join("")+'</div></div>';}).join("")+'</div></div></section>';}
/* korte naam van een hoofdstuk voor koppen en kruimels: "Hoofdstuk 2" */
function rKort(p){var h=hNum(p);return h[0]!==null?"Hoofdstuk "+h[0]:titel(p);}
function rLink(id){return /^https?:/.test(id)?id:"https://drive.google.com/file/d/"+id+"/view";}
/* beelden van een hoofdstuk: img/<map>/<naam>.jpg. Met foto:1 in RIJK de AI-illustraties uit Gemini: img/foto/<map>/<naam>.webp (1600 px) en <naam>-s.webp (800 px).
   Namen op -h (hero) en -k (kaart) wijzen dan naar dezelfde foto; -k of klein geeft de kleine versie. */
function rSrc(c,f,klein){if(!c.foto)return "img/"+c.map+"/"+f+".jpg";return "img/foto/"+c.map+"/"+f.replace(/-[hk]$/,"")+(klein||/-k$/.test(f)?"-s":"")+".webp";}
/* voortgang staat onder dezelfde sleutel als in de oefenomgeving, zodat afvinken op beide plekken meetelt */
function rStaat(D){try{return JSON.parse(localStorage.getItem(D.key))||{};}catch(e){return {};}}
function rTel(D,x){var q=rStaat(D).qs||{};return x.q.filter(function(_,i){return q[x.id+"-"+i];}).length;}
function rTags(D,x){var nf=D.films.filter(function(f){return f.par===x.id;}).length,d=rTel(D,x);
  return [(d?d+" van ":"")+x.q.length+" vragen"].concat(nf?[nf+" filmpje"+(nf>1?"s":"")]:[]);}
function rSpans(a){return a.map(function(g){return '<span>'+esc(g)+'</span>';}).join("");}
function rNav(links,cta,ctx){return '<header class="rnav" id="rnav"><div class="wrap"><a class="brand" href="../index.html" aria-label="MB, Meneer Boersen, naar de homepage"><b class="bfull">Meneer <span>Boersen</span></b><b class="bshort" aria-hidden="true">M<span>B</span></b></a><nav class="rlinks" aria-label="Menu">'+links.map(function(l){return '<a href="'+l[0]+'"'+(l[2]?' aria-current="page"':'')+'>'+esc(l[1])+'</a>';}).join("")+'<a class="cta" href="'+cta+'">'+(ctx||"Oefenomgeving")+'</a></nav></div></header>';}
function rGolf(m){return '<svg class="rwave'+m+'" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0,36 C200,70 400,4 600,30 C800,56 1000,12 1200,40 L1200,70 L0,70 Z"/></svg>';}
function rVoet(w,beeld){return '<footer class="rfoot"><div class="wrap"><span>Meneer Boersen · Vellesan College · Economie'+(w?" "+esc(w):"")+'</span><span>'+esc(beeld||"Beelden: AI-illustraties, gemaakt door de docent")+'</span></div></footer>';}
function rGal(c,x){var l=x.imgs.slice(0,3);return '<div class="rgal n'+l.length+' io" style="--d:1">'+l.map(function(b,m){return '<a href="'+rSrc(c,b[0])+'" data-lb="'+m+'" target="_blank" rel="noopener"><img src="'+rSrc(c,b[0])+'" alt="" loading="lazy"><span>'+esc(b[1])+'</span></a>';}).join("")+'</div>';}
/* alle beelden van de paragraaf, groot genoeg om te lezen; een tik opent de viewer (rLicht) */
function rBeelden(c,x){return '<section class="rblk ralt" id="beelden"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">In beeld</div><h2>'+x.id+' in '+x.imgs.length+' beelden.</h2></div><p>De belangrijkste plaatjes uit de les. Tik op een beeld om het groot te bekijken en leg bij elk beeld in je eigen woorden uit wat je ziet.</p></div><div class="rbeeld io">'
  +x.imgs.map(function(b,m){return '<a href="'+rSrc(c,b[0])+'" data-lb="'+m+'" target="_blank" rel="noopener"><img src="'+rSrc(c,b[0],1)+'" alt="" loading="lazy"><span><b>'+(m+1)+'</b>'+esc(b[1])+'</span></a>';}).join("")+'</div></div></section>';}
function rLicht(c,x){
  var d=document.createElement("dialog"),i=0,N=x.imgs.length;d.className="rlb";d.setAttribute("aria-label","Beeld bekijken");
  d.innerHTML='<div class="rlb-bar"><span class="rlb-n"></span><button class="rlb-x" aria-label="Sluiten">Sluiten ✕</button></div><div class="rlb-st"><button class="rlb-p" aria-label="Vorig beeld">‹</button><img alt=""><button class="rlb-v" aria-label="Volgend beeld">›</button></div><p class="rlb-c"></p>';
  document.body.appendChild(d);
  var im=d.querySelector("img"),cap=d.querySelector(".rlb-c"),nr=d.querySelector(".rlb-n");
  function go(n){i=(n+N)%N;im.src=rSrc(c,x.imgs[i][0]);im.alt=x.imgs[i][1];cap.textContent=x.imgs[i][1];nr.textContent=(i+1)+" / "+N;}
  document.addEventListener("click",function(e){var a=e.target.closest("[data-lb]");if(a&&d.showModal){e.preventDefault();go(+a.dataset.lb);d.showModal();return;}
    if(e.target.closest(".rlb-x")||e.target===d){d.close();return;}
    if(e.target.closest(".rlb-p"))go(i-1);else if(e.target.closest(".rlb-v"))go(i+1);});
  d.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")go(i-1);else if(e.key==="ArrowRight")go(i+1);});}

/* dia-viewer met klikstappen, overgenomen uit app.html (mountDeck). STEPS: per dia het aantal klikstappen k;
   stap s<k = NN-s.jpg (toestand na s klikken), stap k = de volledige dia NN.jpg. Gemaakt met tools/dias/stappen.py. */
function rDeck(el,dir,N,STEPS,key){
  var i=1,s=0,tok=0;try{i=Math.min(Math.max(1,+localStorage.getItem(key)||1),N);}catch(e){}
  function K(n){return STEPS[n]||0;}
  function src(n,st){var nn=(n<10?"0":"")+n;return dir+nn+(st<K(n)?"-"+st:"")+".jpg";}
  el.innerHTML='<div class="sdeck" tabindex="0" aria-roledescription="presentatie" aria-label="Presentatie">'+
   '<div class="deck-stage"><img alt=""><img alt=""><button class="deck-nav l" aria-label="Vorige"><span>‹</span></button><button class="deck-nav r" aria-label="Volgende"><span>›</span></button></div>'+
   '<div class="deck-bar"><span class="cnt"></span><div class="deck-prog"><i></i></div><button data-act="fs">⛶ Schermvullend</button></div>'+
   '<div class="deck-thumbs">'+Array.from({length:N},function(_,k){return '<button data-n="'+(k+1)+'" aria-label="Dia '+(k+1)+'"><img loading="lazy" alt="" src="'+src(k+1,K(k+1))+'"></button>';}).join("")+'</div></div>';
  var d=el.querySelector(".sdeck"),stg=d.querySelector(".deck-stage"),imgs=stg.querySelectorAll("img"),front=0,cnt=d.querySelector(".cnt"),bar=d.querySelector(".deck-prog i"),th=d.querySelectorAll(".deck-thumbs button"),eerst=true;
  function go(n,st,dir2){
    n=Math.min(Math.max(1,n),N);st=Math.min(Math.max(0,st),K(n));
    var same=n===i&&!eerst,nextImg=imgs[1-front],curImg=imgs[front],t=++tok;eerst=false;
    stg.classList.toggle("stp",same);
    nextImg.style.transition="none";nextImg.className="";void nextImg.offsetWidth;nextImg.style.transition="";
    nextImg.onload=function(){if(t!==tok)return;nextImg.className="on";curImg.className=same?"under":(dir2<0?"":"prev-out");front=1-front;};
    nextImg.src=src(n,st);nextImg.alt="Dia "+n+" van "+N+(K(n)?", stap "+(st+1)+" van "+(K(n)+1):"");
    i=n;s=st;cnt.textContent=n+" / "+N;bar.style.width=(n/N*100)+"%";
    th.forEach(function(b){b.setAttribute("aria-current",String(+b.dataset.n===n));});
    var tb=th[n-1];if(tb&&!same)tb.parentNode.scrollTo({left:tb.offsetLeft-tb.parentNode.clientWidth/2,behavior:"smooth"});
    var pre=new Image();pre.src=st<K(n)?src(n,st+1):(n<N?src(n+1,0):"");
    try{localStorage.setItem(key,n);}catch(e){}
  }
  function next(){if(s<K(i))go(i,s+1,1);else if(i<N)go(i+1,0,1);}
  function prev(){if(s>0)go(i,s-1,-1);else if(i>1)go(i-1,K(i-1),-1);}
  d.querySelector(".deck-nav.l").onclick=prev;
  d.querySelector(".deck-nav.r").onclick=next;
  d.querySelector(".deck-thumbs").onclick=function(e){var b=e.target.closest("[data-n]");if(b)go(+b.dataset.n,0,+b.dataset.n>i?1:-1);};
  d.querySelector('[data-act="fs"]').onclick=function(){if(document.fullscreenElement)document.exitFullscreen();else if(d.requestFullscreen)d.requestFullscreen().catch(function(){});};
  d.addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key===" "||e.key==="PageDown"){e.preventDefault();next();}else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();prev();}else if(e.key==="Home")go(1,0,-1);else if(e.key==="End")go(N,K(N),1);});
  var sx=null;
  stg.addEventListener("pointerdown",function(e){sx=e.clientX;});
  stg.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){if(dx<0)next();else prev();}});
  go(i,i===1?K(1):0,1);}

function hoofdpagina(p,j,n,c,D){
  var t=rKort(p),bn=jaarUrl(j,n),oef=D.oefen||"#oefenstof",zonder=!D.oefen,ver=Object.keys(RIJK).filter(function(k){return RIJK[k].van===p.pad;})[0],w=esc(j.titel.toLowerCase()+" "+n.titel.toLowerCase()),S=rStaat(D),last=rLaatst(c),verder=last&&D.pars.filter(function(y){return y.id===last.par;})[0];
  var kaart=function(x,i){var d=rTel(D,x),pct=Math.round(d/x.q.length*100);return '<a class="rchap io" style="--c:'+c.kleur[x.id][0]+';--d:'+i+'" href="'+rUrl(p,x.id)+'"><img src="'+rSrc(c,(c.kaart||{})[x.id]||x.imgs[0][0],1)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+x.id+'</span>'+(d?'<span class="rring" style="--v:'+pct+'" aria-label="'+d+' van '+x.q.length+' vragen"><i>'+(pct===100?"✓":pct+"%")+'</i></span>':'')+'<div class="body"><span class="tag">Paragraaf '+x.id+'</span><h3>'+esc(x.t)+'</h3><p>'+esc(x.sum)+'</p><div class="links">'+rSpans(rTags(D,x))+'</div></div></a>';};
  /* korte stand per onderdeel uit dezelfde opslag als de oefenomgeving */
  var nk=Object.keys(S.known||{}).length,nw=Object.keys(S.qwrong||{}).length,nc=Object.keys(S.check||{}).length;
  var RS=null;try{RS=JSON.parse(localStorage.getItem("eco-route-"+c.map+"-v1"));}catch(e){}
  var r3=RS&&RS.lvl?Object.keys(RS.lvl).filter(function(k){return RS.lvl[k]===3;}).length:0;
  var tegels=[D.route?["#route","Mijn route","Vragen op jouw niveau: elk leerdoel van één naar drie sterren.",RS&&RS.tot?(r3?r3+" leerdoel"+(r3>1?"en":"")+" op drie sterren":RS.tot+" vragen gemaakt"):""]:["#lab/reken","Rekenen",c.reken,""],["#lab/begrippen","Begrippen","Flash cards en Leg uit: oefen alle "+D.cards.length+" begrippen van dit hoofdstuk.",nk?nk+" van "+D.cards.length+" gekend":""],["#lab/"+(nw?"quiz":"games"),"Quiz en games",c.games+(POEDERRIT[c.map]?" Nieuw: Vellesan Freeride 3D, snowboarden met vragen.":""),nw?nw+" fout"+(nw>1?"en":"")+" om te oefenen":""],["#toets","Oefentoetsen","Met klok en nakijkblad, of als Word-bestand voor je iPad.",nc?nc+" onderdelen afgevinkt":""]];
  var nq=D.pars.reduce(function(a,y){return a+y.q.length;},0),tot=D.pars.reduce(function(a,y){return a+rTel(D,y);},0);
  /* leerdoelen van het hele hoofdstuk, per paragraaf uitklapbaar */
  var doelen=D.pars.some(function(y){return y.g&&y.g.length;})?'<div class="rdoelen io"><div class="rdoelen-k"><div class="eyebrow">Leerdoelen</div><h3>Dit kun je na '+esc(t.toLowerCase())+'.</h3><p>Klap een paragraaf open en kijk wat je moet kunnen. Dezelfde leerdoelen staan bovenaan elke paragraaf.</p></div><div class="rdoelen-l">'
    +D.pars.map(function(y,m){return y.g&&y.g.length?'<details style="--k:'+c.kleur[y.id][1]+'"><summary><b>'+y.id+'</b><span>'+esc(y.t)+'</span><small>'+y.g.length+' leerdoelen</small></summary><ul class="rq doel">'+y.g.map(function(g){return '<li>'+esc(g)+'</li>';}).join("")+'</ul><a class="rlink" href="'+rUrl(p,y.id)+'">Leer '+y.id+' →</a></details>':'';}).join("")+'</div></div>':'';
  document.title=c.kop.join("")+" · Economie "+naam(j,n);
  document.body.innerHTML=rNav([["index.html","Economie"],[bn,j.titel]],oef,zonder?"Oefenstof":"")
  +'<section class="rhero"><div class="rhero-img" id="rimg" style="background-image:url('+rSrc(c,c.hero)+')" role="img" aria-label="'+esc(c.alt)+'"></div><div class="wrap rhero-in"><div class="eyebrow rv" style="--i:0;color:var(--coral)">Economie · '+esc(naam(j,n))+' · '+esc(t.toLowerCase())+'</div><h1 class="rv" style="--i:1">'+esc(c.kop[0])+'<em>'+esc(c.kop[1])+'</em>'+esc(c.kop[2]||"")+'</h1><p class="rv" style="--i:2">'+esc(c.intro)+'</p><div class="rbtns rv" style="--i:3">'+(verder?'<a class="rbtn primary" href="'+rUrl(p,verder.id)+'">Ga verder met '+verder.id+' <span class="arr">→</span></a>':'<a class="rbtn primary" href="'+rUrl(p,D.pars[0].id)+'">Begin met '+D.pars[0].id+' <span class="arr">→</span></a>')+'<a class="rbtn ghost" href="'+oef+'">'+(zonder?"Naar de oefenstof":"Naar de oefenomgeving")+'</a>'+(ver?'<a class="rbtn ghost" href="h.html?p='+encodeURIComponent(ver)+'">'+esc(RIJK[ver].versie)+'</a>':c.van?'<a class="rbtn ghost" href="h.html?p='+encodeURIComponent(c.van)+'">Andere versie</a>':'')+'</div>'
  +'<nav class="rhero-pars rv" style="--i:4" aria-label="Paragrafen">'+D.pars.map(function(y){var d=rTel(D,y);return '<a href="'+rUrl(p,y.id)+'" style="--k:'+c.kleur[y.id][0]+'"'+(verder&&verder.id===y.id?' aria-current="true"':'')+'><b>'+y.id+'</b><span>'+esc(y.t)+'</span>'+(d?'<i style="--v:'+Math.round(d/y.q.length*100)+'"></i>':'')+'</a>';}).join("")+'</nav></div><div class="rscroll" aria-hidden="true"></div></section>'
  /* de twee delen van elk hoofdstuk: eerst leren (informatie en leerdoelen), dan oefenen (verwerken) */
  +'<nav class="rsteps rdelen" id="rsteps" aria-label="De twee delen van dit hoofdstuk"><div class="wrap"><ol><li><a href="#paragrafen"><b>1</b>Leren<span> · '+D.pars.length+' paragrafen</span></a></li><li><a href="#'+(zonder?"oefenstof":"oefenen")+'"><b>2</b>Oefenen<span> · '+(zonder?"opgaven en nakijkbladen":"oefenlab en oefentoetsen")+'</span></a></li></ol>'+(tot?'<span class="rdelen-st">'+tot+' van '+nq+' vragen afgevinkt</span>':'')+'</div></nav>'
  +'<section class="rblk" id="paragrafen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Deel 1 · Leren</div><h2>'+esc(c.par)+'</h2></div><p>Open een paragraaf voor de leerdoelen, de PowerPoint uit de les, de filmpjes en de begrippen. Oefenen doe je daarna in deel 2'+(zonder?", met de oefenstof onderaan deze pagina":"")+'.</p></div><div class="rchaps'+(D.pars.length===3?" drie":"")+'">'+D.pars.map(kaart).join("")+'</div>'+doelen+'</div></section>'
  +rGolf(" top")+(zonder?rOefenstof(D,t):'<section class="rblk rapp" id="oefenen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Deel 2 · Oefenen</div><h2>Oefen tot je het kunt.</h2></div><p>Alles om '+esc(t.toLowerCase())+' te oefenen op één plek. Je voortgang wordt op dit apparaat bewaard.</p></div><div class="roef">'
  +tegels.map(function(g,i){return '<a class="io" style="--d:'+i+'" href="'+oef+g[0]+'"><b>'+(i+1)+'</b><h3>'+esc(g[1])+'</h3><p>'+esc(g[2])+'</p>'+(g[3]?'<span class="rlive">'+esc(g[3])+'</span>':'')+'<span class="arr">→</span></a>';}).join("")
  +'</div><div class="rbtns" style="justify-content:center;margin-top:30px"><a class="rbtn primary" href="'+oef+'">Naar de oefenomgeving <span class="arr">→</span></a></div></div></section>')+rGolf("")
  +'<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Klaar met dit hoofdstuk?</div><h2>Verder met Economie.</h2><p>Kies een ander hoofdstuk van '+w+' of ga terug naar het overzicht.</p><div class="rbtns"><a class="rbtn primary" href="'+bn+(n.pta?"&deel=informatie":"")+'">Alle hoofdstukken <span class="arr">→</span></a><a class="rbtn ghost" href="index.html">Ander jaar</a></div></div></section>'+rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),c.beeld);}

/* leeromgeving: alles om de stof van één paragraaf te leren; oefenen gebeurt in de oefenomgeving */
function paragraaf(p,j,n,c,D,x){
  try{localStorage.setItem("eco-laatst-"+c.map,JSON.stringify({par:x.id,at:Date.now()}));}catch(e){}
  var t=rKort(p),dvp=c.dias&&c.dias[x.id]||x.id,kanik=(x.g||[]).every(function(g){return /^Ik kan /.test(g);}),zonder=!D.oefen,oef=D.oefen||rUrl(p)+"#oefenstof",oq=zonder?oef:oef+"#lab/quiz/"+x.id,k=c.kleur[x.id][1],i=D.pars.indexOf(x),vor=D.pars[i-1],na=D.pars[i+1],S=rStaat(D),qs=S.qs||{},films=D.films.filter(function(f){return f.par===x.id;}),d=rTel(D,x),
  doel=function(f){return f.lab==="reken"?"#lab/reken"+(f.mode?"/"+f.mode:""):f.lab==="quiz"?"#lab/quiz/"+(f.qpar||x.id):"#lab/"+f.lab;},
  cards=(D.cards||[]).map(function(cd,m){return {i:m,c:cd};}).filter(function(o){return o.c[0]===x.id;}),known=S.known||{},nk=cards.filter(function(o){return known[o.i];}).length,
  /* stappen van deze paragraaf: dia's, filmpjes, begrippen, check jezelf, oefenen */
  geen=!D.deck[dvp]&&!x.file,stappen=(geen?[]:[["#lesstof","Dia's",""]]).concat(films.length?[["#films","Filmpjes",""]]:[]).concat(x.imgs.length>3?[["#beelden","In beeld",""]]:[]).concat(cards.length?[["#begrippen","Begrippen",nk===cards.length?"af":""]]:[]).concat([["#vragen","Check jezelf",d===x.q.length?"af":""],[oq,"Oefen","oef"]]),
  film=function(f){if(f.stappen)return uitlegKaart(f,zonder?oef:oef+doel(f));var id=f.yt||f.film;return '<div class="rfilm io"><div class="yt"><img src="'+fPoster(f)+'" alt="" loading="lazy" onerror="this.remove()"><button '+fKnop(f)+' aria-label="Speel film af: '+esc(f.t)+'"><span></span></button></div><div class="rfilm-tx"><div class="eyebrow">'+esc(f.k)+'</div><h3>'+esc(f.t)+'</h3><p>'+esc(f.d)+'</p><a class="rlink" href="'+(zonder?oef:oef+doel(f))+'">'+esc(f.btn)+' →</a></div></div>';},
  mat=x.x.map(function(m){var M=D.mat[m];return M[1].map(function(l){var url=/^https?:/.test(l[1]);return '<a class="file" href="'+rLink(l[1])+'" target="_blank" rel="noopener"><span class="ic '+(url?"web\">WEB":/powerpoint/i.test(l[0])?"ppt\">PPT":"doc\">DOC")+'</span><span>'+esc(M[0])+'<small>'+esc(l[0])+(url?' · opent in een nieuw tabblad':' · opent in Google Drive')+'</small></span></a>';}).join("");}).join("");
  document.title=x.id+" "+x.t+" · Leeromgeving · Economie";
  document.body.innerHTML=rNav([[rUrl(p),t],[rUrl(p,x.id),"Leeromgeving",1]],oef,zonder?"Oefenstof":"")
  /* de band van de paragraaf, zoals op de hoofdstukpagina */
  +'<section class="rpar rtop" style="--k:'+k+'"><div class="wrap"><div class="rpills"><div class="eyebrow">Leeromgeving · '+esc(t)+' · '+esc(c.kop.join(""))+'</div><nav aria-label="Paragrafen">'+D.pars.map(function(y){return '<a href="'+rUrl(p,y.id)+'"'+(y===x?' aria-current="page"':'')+' style="--k:'+c.kleur[y.id][1]+'">'+y.id+'<span> '+esc(y.t)+'</span></a>';}).join("")+'</nav></div>'
  +'<div class="rpar-in"><div class="io"><div class="rnum">'+x.id+'</div><div class="eyebrow">Paragraaf '+x.id+'</div><h1>'+esc(x.t)+'</h1><p class="rpar-sum">'+esc(x.sum)+'</p>'+(x.g&&x.g.length?'<div class="rqh">'+(kanik?'Na '+x.id+' kan ik':'Leerdoelen van '+x.id)+'</div><ul class="rq doel">'+x.g.map(function(g){return '<li>'+esc(kanik?g.replace(/^Ik kan /,""):g)+'</li>';}).join("")+'</ul>':'<div class="rqh">Kun jij dit beantwoorden?</div><ul class="rq">'+x.q.slice(0,4).map(function(q){return '<li>'+esc(q)+'</li>';}).join("")+'</ul>')+'<div class="rtags">'+rSpans(rTags(D,x))+'</div><div class="rbtns">'+(geen?'<a class="rbtn primary" href="'+(films.length?'#films">Start met het filmpje':'#begrippen">Start met de begrippen')+' <span class="arr">↓</span></a>':'<a class="rbtn primary" href="#lesstof">Start met de dia\'s <span class="arr">↓</span></a>')+'<a class="rbtn line" href="'+oq+'">Oefen '+x.id+' →</a></div></div>'+rGal(c,x)+'</div></div></section>'
  +'<nav class="rsteps" id="rsteps" aria-label="Stappen van deze paragraaf"><div class="wrap"><ol>'+stappen.map(function(st,m){return '<li'+(st[2]==="af"?' class="af"':st[2]==="oef"?' class="oef"':'')+'><a href="'+st[0]+'"><b>'+(m+1)+'</b>'+st[1]+'</a></li>';}).join("")+'</ol></div></nav>'
  +(geen?'':'<section class="rblk" id="lesstof"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Lesstof</div><h2>De PowerPoint van '+(dvp!==x.id?dvp+' en '+x.id:x.id)+'.</h2></div><p>'+(D.deck[dvp]?(dvp!==x.id?'Deze PowerPoint hoort bij '+dvp+' en '+x.id+' samen. ':'')+'Klik of tik door de presentatie, met dezelfde animaties als in de les. Pijltjestoetsen werken ook.':'Blader door de dia\'s. Wil je hem groter? Open hem in Google Drive.')+'</p></div>'+(D.deck[dvp]?'<div id="rdeck" class="io"></div>':'<div class="rppt io"><iframe src="https://drive.google.com/file/d/'+esc(x.file)+'/preview" allow="autoplay" loading="lazy" title="PowerPoint '+x.id+' '+esc(x.t)+'"></iframe></div>')+'<div class="files" style="margin-top:14px">'+(x.file?'<a class="file" href="https://drive.google.com/file/d/'+esc(x.file)+'/view" target="_blank" rel="noopener"><span class="ic ppt">PPT</span><span>PowerPoint '+x.id+'<small>Open in Google Drive</small></span></a>':'')+mat+'</div></div></section>')
  +(films.length?'<section class="rblk ralt" id="films"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Filmpjes</div><h2>Kijk en luister.</h2></div><p>Bekijk de uitleg en oefen daarna meteen hetzelfde in de oefenomgeving.</p></div><div class="rfilms">'+films.map(film).join("")+'</div></div></section>':'')
  +(x.imgs.length>3?rBeelden(c,x):'')
  +(cards.length?'<section class="rblk'+(films.length||x.imgs.length>3?'':' ralt')+'" id="begrippen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Begrippen</div><h2>De woorden van '+x.id+'.</h2></div><p>Tik op een kaart en bedenk eerst zelf wat het betekent. Dan zie je de uitleg.</p></div>'
  +'<div class="rflips io" id="rflips">'+cards.map(function(o,m){return rFlip(o.i,o.c,known[o.i],m);}).join("")+'</div><p class="rbar-tx" id="rknown">'+rKnownTx(nk,cards.length)+'</p></div></section>':'')
  +'<section class="rblk" id="vragen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Check jezelf</div><h2>Wat weet je na '+x.id+'?</h2></div><p>Eén vraag tegelijk. Bedenk eerst zelf het antwoord, kijk dan of je het goed had. Wat je nog niet weet, komt terug.</p></div>'
  +'<div class="rcard io" id="rcheck" data-par="'+x.id+'" data-n="'+x.q.length+'"><div class="rbar"><i id="rbar" style="width:'+(d/x.q.length*100)+'%;background:'+k+'"></i></div><p class="rbar-tx" id="rbartx">'+d+' van '+x.q.length+' vragen kun je beantwoorden</p>'
  +'<div class="rone" id="rone"></div><div class="rvragen" id="rvragen" hidden>'+x.q.map(function(q,m){var key=x.id+"-"+m;return '<button class="rvraag'+(qs[key]?" on":"")+'" data-vraag="'+key+'" aria-pressed="'+!!qs[key]+'"><i aria-hidden="true"></i>'+esc(q)+'</button>';}).join("")+'</div>'
  +'<p class="rbar-tx" style="margin:14px 0 0"><button class="rlink-btn" id="rtoon">Toon alle vragen</button></p></div></div></section>'
  +'<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Klaar met '+x.id+'?</div><h2>Ga oefenen.</h2><p>'+(zonder?"Maak de opgaven van "+x.id+" en kijk ze na met het nakijkblad":"Oefen de begrippen en sommen van "+x.id+" in de oefenomgeving")+(na?', of ga door met '+na.id+' '+esc(na.t)+'.':'.')+'</p><div class="rbtns"><a class="rbtn primary" href="'+oq+'">'+(zonder?"Naar de oefenstof":"Naar de oefenomgeving")+' <span class="arr">→</span></a>'+(na?'<a class="rbtn ghost" href="'+rUrl(p,na.id)+'">Volgende: '+na.id+' →</a>':'<a class="rbtn ghost" href="'+rUrl(p)+'">Terug naar het hoofdstuk</a>')+'</div>'+(vor?'<p style="margin:22px auto 0"><a class="rterug" href="'+rUrl(p,vor.id)+'">← Vorige: '+vor.id+' '+esc(vor.t)+'</a></p>':'')+'</div></section>'+rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),c.beeld);}

/* laatst bezochte paragraaf van dit hoofdstuk (voor "Ga verder") */
function rLaatst(c){try{return JSON.parse(localStorage.getItem("eco-laatst-"+c.map));}catch(e){return null;}}
function rKnownTx(k,n){return k===n?"Alle "+n+" begrippen gekend. Goed zo!":k+" van "+n+" begrippen gekend";}
/* begrippenkaart: voorkant het woord, achterkant de uitleg en een voorbeeld; "Ik wist het" telt mee als gekend (zelfde opslag als de oefenomgeving) */
function rFlip(i,c,known,m){return '<div class="rflip'+(known?" known":"")+'" data-flip="'+i+'" tabindex="0" role="group" aria-label="Begrip: '+esc(c[1])+'. Tik of druk op Enter om om te draaien" style="--d:'+(m%6)+'"><div class="rflip-in"><div class="rflip-f">'+(known?'<span class="rchk">✓ gekend</span>':'')+'<strong>'+esc(c[1])+'</strong><small>Tik om om te draaien</small></div><div class="rflip-b"><p>'+esc(c[2])+'</p><em>Voorbeeld: '+esc(c[3])+'</em><button class="rknow'+(known?" on":"")+'" data-know="'+i+'">'+(known?"Toch nog oefenen":"✓ Ik wist het")+'</button></div></div></div>';}
function rijkGedrag(D,vast){
  var RM=matchMedia("(prefers-reduced-motion: reduce)").matches,nav=$("rnav"),img=$("rimg");
  function onScroll(){nav.classList.toggle("solid",vast||scrollY>40);if(img&&!RM&&scrollY<1200)img.style.setProperty("--py",scrollY*.28+"px");}
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(".io").forEach(function(el){io.observe(el);});
  /* SE-hero: lijnenveld op de achtergrond en diepte (lagen schuiven verschillend mee met muis of scrollen) */
  var seh=document.querySelector(".rhero.se");if(seh){rVeld(seh.querySelector(".rhero-img"),new URLSearchParams(location.search).get("p")||document.title);
    if(!RM&&matchMedia("(hover:hover) and (pointer:fine)").matches){var mr=0;seh.addEventListener("pointermove",function(e){if(mr)return;mr=requestAnimationFrame(function(){mr=0;var r=seh.getBoundingClientRect();
      seh.style.setProperty("--mx",((e.clientX-r.left)/r.width*2-1).toFixed(3));seh.style.setProperty("--my",((e.clientY-r.top)/r.height*2-1).toFixed(3));});});
      seh.addEventListener("pointerleave",function(){seh.style.setProperty("--mx",0);seh.style.setProperty("--my",0);});}}
  /* tilt op de paragraafkaarten (alleen met muis) */
  if(!RM&&matchMedia("(hover:hover) and (pointer:fine)").matches)document.querySelectorAll(".rchap").forEach(function(k){
    k.addEventListener("pointermove",function(e){var r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;k.classList.add("tilting");k.style.setProperty("--ry",((x-.5)*7)+"deg");k.style.setProperty("--rx",((.5-y)*6)+"deg");k.style.setProperty("--gx",(x*100)+"%");k.style.setProperty("--gy",(y*100)+"%");});
    k.addEventListener("pointerleave",function(){k.classList.remove("tilting");k.style.setProperty("--ry","0deg");k.style.setProperty("--rx","0deg");});});
  /* vragen afvinken: lezen en schrijven in dezelfde opslag als de oefenomgeving */
  function zet(veld,key,aan){var S=rStaat(D);S.goals=S.goals||{};S[veld]=S[veld]||{};if(aan)S[veld][key]=1;else delete S[veld][key];try{localStorage.setItem(D.key,JSON.stringify(S));}catch(e){}}
  function stand(){var l=document.querySelectorAll("[data-vraag]").length,a=document.querySelectorAll("[data-vraag].on").length;$("rbar").style.width=(a/l*100)+"%";$("rbartx").textContent=a+" van "+l+" vragen kun je beantwoorden";
    var st=document.querySelector('#rsteps a[href="#vragen"]');if(st)st.parentNode.classList.toggle("af",a===l);}
  /* check jezelf (Joost, 12 dec 2026: "voegt in deze vorm weinig toe"): eerst zelf antwoorden, dan het antwoord zien en jezelf nakijken.
     "Nog niet" wijst naar de uitleg en zet de vraag achteraan in de ronde. Antwoorden uit <map>/bron/check.json; zonder antwoord tonen we de passende begrippen. */
  var one=$("rone"),alle=document.querySelectorAll("[data-vraag]"),oi=0,rij=[],keer={},fase="vraag",jij="",PX=null;
  if(one){var pid=$("rcheck").dataset.par;D.pars.forEach(function(y){if(y.id===pid)PX=y;});}
  function ant(i){var a=PX&&PX.a&&PX.a[i];if(a)return '<p>'+esc(a)+'</p>';
    var q=(PX?PX.q[i]:"").toLowerCase(),m=(D.cards||[]).filter(function(c){return c[0]===PX.id&&q.indexOf(c[1].toLowerCase())>=0;});
    if(m.length)return '<ul class="rone-bg">'+m.map(function(c){return '<li><b>'+esc(c[1])+'</b>: '+esc(c[2])+'</li>';}).join("")+'</ul>';
    return '<p>Zoek het antwoord op in de <a href="#lesstof">dia\'s</a>'+($("films")?' of het <a href="#films">filmpje</a>':'')+'.</p>';}
  function waar(){return '<a class="rbtn line" href="#lesstof">Kijk in de dia\'s</a>'+($("films")?'<a class="rbtn line" href="#films">Bekijk het filmpje</a>':'');}
  function ronde(lijst){rij=lijst;oi=0;keer={};fase="vraag";toon();}
  function toon(){if(!one)return;var n=alle.length,i=rij[oi],b=alle[i];
    if(b==null){var nog=[].filter.call(alle,function(x){return !x.classList.contains("on");}).map(function(x){return [].indexOf.call(alle,x);});
      one.innerHTML='<div class="rone-klaar"><b>'+(nog.length?'Klaar met deze ronde.':'Alles goed. Top!')+'</b><p>'+(n-nog.length)+' van '+n+' vragen weet je.'+(nog.length?' Oefen de vragen die nog niet goed gingen nog een keer.':' Ga nu oefenen in de oefenomgeving.')+'</p><div class="rbtns">'+(nog.length?'<button class="rbtn primary" data-ronde="nog">Oefen de '+nog.length+' lastige vragen <span class="arr">→</span></button>':'')+'<button class="rbtn line" data-ronde="alle">Alle vragen opnieuw</button></div></div>';return;}
    var kop='<div class="rone-k">Vraag '+(oi+1)+' van '+rij.length+(rij.indexOf(i)<oi?' · nog een keer':'')+'</div><p class="rone-q">'+esc(b.textContent)+'</p>';
    if(fase==="vraag")one.innerHTML=kop+'<label class="rone-l" for="rone-in">Jouw antwoord</label><textarea id="rone-in" class="rone-in" rows="3" placeholder="Typ je antwoord. Of zeg het hardop."></textarea><div class="rbtns"><button class="rbtn primary" data-kijk="1">Bekijk het antwoord <span class="arr">→</span></button></div><p class="rone-tip">Eerst zelf nadenken, dan pas kijken.</p>';
    else if(fase==="antwoord")one.innerHTML=kop+(jij?'<div class="rone-jij"><span>Jij</span><p>'+esc(jij)+'</p></div>':'')+'<div class="rone-a"><span>Het antwoord</span>'+ant(i)+'</div><p class="rone-vr" id="rone-vr">Had je het goed?</p><div class="rbtns" role="group" aria-labelledby="rone-vr"><button class="rbtn primary" data-weet="1">Goed <span class="arr">✓</span></button><button class="rbtn line" data-weet="0">Nog niet</button></div>';
    else one.innerHTML=kop+'<div class="rone-nog"><b>Geen probleem.</b><p>Lees de uitleg nog eens. Deze vraag komt '+(keer[i]>1?'terug in de volgende ronde':'straks nog een keer')+'.</p></div><div class="rbtns"><button class="rbtn primary" data-verder="1">Volgende vraag <span class="arr">→</span></button>'+waar()+'</div>';
    }
  function focus1(){var t=one&&one.querySelector("textarea,button");if(t)t.focus({preventScroll:true});}
  if(one){var los=[],wel=[];[].forEach.call(alle,function(x,i){(x.classList.contains("on")?wel:los).push(i);});ronde(los.concat(wel));}
  document.addEventListener("click",function(e){
    if(e.target.closest("[data-kijk]")){var ti=$("rone-in");jij=ti?ti.value.trim():"";fase="antwoord";toon();var kb=one.querySelector("[data-weet]");if(kb)kb.focus({preventScroll:true});return;}
    var w=e.target.closest("[data-weet]");if(w){var qi=rij[oi],b=alle[qi],aan=w.dataset.weet==="1";if(b){zet("qs",b.dataset.vraag,aan);b.classList.toggle("on",aan);b.setAttribute("aria-pressed",aan);}stand();
      if(aan){oi++;fase="vraag";}else{keer[qi]=(keer[qi]||0)+1;if(keer[qi]<2)rij.push(qi);fase="nog";}toon();focus1();return;}
    if(e.target.closest("[data-verder]")){oi++;fase="vraag";toon();focus1();return;}
    var o=e.target.closest("[data-ronde]");if(o){var L=[];[].forEach.call(alle,function(x,i){if(o.dataset.ronde==="alle"||!x.classList.contains("on"))L.push(i);});ronde(L);focus1();return;}
    if(e.target.closest("#rtoon")){var l=$("rvragen");l.hidden=!l.hidden;one.hidden=!l.hidden;$("rtoon").textContent=l.hidden?"Toon alle vragen":"Eén voor één";return;}
    var kn=e.target.closest("[data-know]");if(kn){var i=kn.dataset.know,S2=rStaat(D),aan2=!(S2.known||{})[i];zet("known",i,aan2);var f=kn.closest(".rflip");f.classList.toggle("known",aan2);kn.classList.toggle("on",aan2);kn.textContent=aan2?"Toch nog oefenen":"✓ Ik wist het";
      var ch=f.querySelector(".rchk");if(aan2&&!ch){f.querySelector(".rflip-f").insertAdjacentHTML("afterbegin",'<span class="rchk">✓ gekend</span>');}else if(!aan2&&ch)ch.remove();
      var alleF=document.querySelectorAll(".rflip").length,k=document.querySelectorAll(".rflip.known").length;$("rknown").textContent=rKnownTx(k,alleF);var st=document.querySelector('#rsteps a[href="#begrippen"]');if(st)st.parentNode.classList.toggle("af",k===alleF);return;}
    var fl=e.target.closest("[data-flip]");if(fl){fl.classList.toggle("open");return;}
    var b=e.target.closest("[data-vraag]");if(!b)return;var aan=!b.classList.contains("on");zet("qs",b.dataset.vraag,aan);b.classList.toggle("on",aan);b.setAttribute("aria-pressed",aan);stand();});
  document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("rflip")){e.preventDefault();e.target.classList.toggle("open");}});
  /* stappenbalk: markeer de stap die in beeld is */
  var steps=$("rsteps");if(steps){var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){steps.querySelectorAll("a").forEach(function(a){a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+en.target.id);});}});},{rootMargin:"-40% 0px -50% 0px"});
    ["lesstof","films","beelden","begrippen","vragen","paragrafen","oefenen","oefenstof"].forEach(function(id){if($(id))so.observe($(id));});}}

/* ---------- hoofdstuk ---------- */
var K;try{K=JSON.parse(localStorage.getItem("gv-eco-kunnen"))||{};}catch(e){K={};}
function hoofdstuk(){
  var p=P.filter(function(x){return x.pad===Q.get("p");})[0];if(!p){location.href="index.html";return;}
  var jn=jaarVan(p.pad),j=jn[0],n=jn[1],t=titel(p);document.title=t+" · Economie "+naam(j,n);
  if(RIJK[p.pad]){rijk(p,j,n,RIJK[p.pad]);return;}
  if(SE[p.pad]){sePagina(p,j,n,SE[p.pad]);return;}
  var secs=p.secties.filter(function(s){return !s.every(function(b){return b.t==="kop"||(b.t==="p"&&b.tekst.length<3);});});
  if(secs.length&&secs[0].every(function(b){return b.t==="kop";}))secs.shift();
  /* Google Sites zet het bestand links en de kop ernaast: de kop komt hier boven het bestand */
  secs=secs.map(function(s){var k=-1;for(var q=0;q<s.length&&k<0;q++)if(s[q].t==="kop")k=q;else if(!/^(drive|link|youtube)$/.test(s[q].t))break;
    return k>0?[s[k]].concat(s.slice(0,k),s.slice(k+1)):s;});
  var chips=[],body="";
  secs=groepeer(secs);
  secs.forEach(function(s,si){var id="s"+si,eerste=s.filter(function(b){return b.t==="kop"&&echteKop(b.tekst);})[0];
    if(eerste&&PARKOP.test(eerste.tekst))chips.push('<a href="#'+id+'">'+esc(kort(eerste.tekst.replace(/:$/,""),34))+'</a>');
    else if(si===0)chips.push('<a href="#'+id+'">Start</a>');
    body+='<section class="rblk rsec'+(si%2?" ralt":"")+'" id="'+id+'"><div class="wrap"><div class="rsec-in io">'+sectie(s,p.pad,si)+'</div></div></section>';});
  var apps=(APPS[p.pad]||[]).map(function(a){return '<section class="rblk rsec"><div class="wrap"><h2>'+esc(a[0])+'</h2><iframe class="app" src="apps/'+a[1]+'" title="'+esc(a[0]+" "+t)+'" loading="lazy"></iframe><p><a class="rbtn line" href="apps/'+a[1]+'" target="_blank" rel="noopener">Open op volledig scherm</a></p></div></section>';}).join("");
  var hn=hNum(p),lo=LEEROMG[p.pad];
  document.body.className="rijk";
  var h=rNav([["index.html","Economie"],[jaarUrl(j,n),naam(j,n)]],"#inhoud","Naar de lesstof")
  +rHero(kaartImg(p,j),"","Economie · "+naam(j,n)+(hn[0]!==null?" · hoofdstuk "+hn[0]:""),hn[1].replace(/\s+/g," "),"",telling(p)?telling(p).charAt(0).toUpperCase()+telling(p).slice(1)+".":"De lesstof van dit onderdeel.",
     '<a class="rbtn primary" href="#inhoud">Naar de lesstof <span class="arr">→</span></a><a class="rbtn ghost" href="'+jaarUrl(j,n)+'">Alle hoofdstukken</a>');
  if(chips.length>1)h+='<div class="rchips"><div class="wrap"><nav class="chips" aria-label="Onderdelen van deze pagina">'+chips.join("")+'</nav></div></div>';
  h+='<div id="inhoud">';
  if(lo)h+='<section class="rblk rsec"><div class="wrap"><div class="leerkaart"><div><div class="eyebrow">Nieuw · alles op één plek</div><h2>'+esc(lo[1])+'</h2><p>'+esc(lo[2])+'</p></div><a class="btn" href="'+lo[0]+'">Open de leeromgeving →</a></div></div></section>';
  if(lo){var lz=blokken(p).filter(function(b){return b.t==="drive"||b.t==="link";});/* lesstof-links uit paginas.json, of een verwijzing naar de leeromgeving */
    h+='<section class="rblk rsec ralt"><div class="wrap"><div class="rsec-in"><h2>Lesstof</h2>'+(lz.length?sectie(lz,p.pad,0):'<p>De lesstof vind je in de leeromgeving: <a href="'+lo[0]+'#les">tabblad Lesstof</a>.</p>')+'</div></div></section>';}
  h+=apps+body+'</div><section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Klaar hiermee?</div><h2>Verder met '+esc(naam(j,n))+'.</h2><p>Kies het volgende hoofdstuk of ga terug naar het overzicht.</p><div class="rbtns"><a class="rbtn primary" href="'+jaarUrl(j,n)+'">Alle hoofdstukken <span class="arr">→</span></a><a class="rbtn ghost" href="index.html">Economie</a></div></div></section>'
   +rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),"Foto's: Unsplash (gratis licentie). Bestanden openen vanuit Google Drive.");
  h+='<dialog class="viewer" id="viewer" aria-label="Bestand bekijken"><div class="bar"><b id="vtitel"></b><a class="btn ghost" id="vopen" target="_blank" rel="noopener">Open in Drive</a><button class="btn" id="vdicht">Sluiten</button></div><iframe id="vframe" title="Bestand" allow="autoplay; fullscreen"></iframe></dialog>';
  document.body.innerHTML=h;rijkGedrag({},false);
  var lk=document.querySelector(".leerkaart");/* kaart pas tonen als de leeromgeving er echt is */
  if(lk){lk.hidden=true;fetch(lo[0],{method:"HEAD"}).then(function(r){if(r.ok)lk.hidden=false;}).catch(function(){});}}
/* SE-pagina: deel 1 de hoofdstukken (leren), deel 2 oefenen per hoofdstuk en het oefen-SE */
function sePagina(p,j,n,s){
  SECTX.pad=p.pad;SECTX.r={};document.addEventListener("click",odKlik,true);
  var bn=jaarUrl(j,n),D=s.delen.map(function(pad){var c=RIJK[pad],q=P.filter(function(x){return x.pad===pad;})[0],jn=jaarVan(pad);return {pad:pad,c:c,nr:hNum(q)[0],uit:jn[0]!==j?(n.pta?" · boek "+jn[0].titel.slice(-1)+" "+jn[1].titel.toLowerCase():" · "+naam(jn[0],jn[1])):""};});
  var N=D.length,SP=s.po?"PO":"SE",lab=s.nr?seNaam(s):(s.lab?s.naam:s.soort||"SE"),dit=s.po?"deze PO":s.soort?(s.lab?"het "+s.naam.toLowerCase():"deze herhaling"):"dit SE",HST=N===1?"hoofdstuk":"hoofdstukken",TN=function(g){return esc(g[1])+(s.nr&&g[1]==="Oefen-SE"?" "+(s.noem||s.nr):"");},TEL=["","Eén","Twee","Drie","Vier","Vijf","Zes","Zeven","Acht"];
  SECTX.naam=lab;
  document.title=s.naam+" · Economie "+naam(j,n);document.body.className="rijk";
  var kaart=function(d,i){return '<a class="rchap io" style="--c:'+KLEUREN[i%4]+';--d:'+(i%4)+'" href="h.html?p='+encodeURIComponent(d.pad)+'"><img src="'+rSrc(d.c,d.c.hero,1)+'" alt="" loading="lazy"><span class="glare"></span><span class="num">'+d.nr+'</span><div class="body"><span class="tag">Hoofdstuk '+d.nr+esc(d.uit)+'</span><h3>'+esc(d.c.kop.join(""))+'</h3>'+(N>3?'':'<p>'+esc(d.c.intro)+'</p>')+'</div></a>';};
  /* oefenen: per hoofdstuk één rij met de oefenomgeving en de oefentoets van dat hoofdstuk; extra (papier, verwant hoofdstuk) als gewone rij eronder */
  var rij=function(d,i){return '<article class="rrij io" style="--d:'+(i%4)+'"><img src="'+rSrc(d.c,d.c.hero,1)+'" alt="" loading="lazy"><div class="rrij-tx"><small>Hoofdstuk '+d.nr+esc(d.uit)+'</small><h3>'+esc(d.c.kop.join(""))+'</h3><p>'+(N>3?esc(d.c.intro):"Mijn route zegt wat je nu moet doen. In het Oefenlab kies je zelf: begrippen, rekenen, quiz en games.")+'</p></div><div class="rrij-k">'+(N>3?'<a class="rbtn line" href="h.html?p='+encodeURIComponent(d.pad)+'" aria-label="Leren hoofdstuk '+d.nr+'">Leren <span class="arr">→</span></a><a class="rbtn line" href="'+d.c.map+'/oefen.html" aria-label="Oefenen hoofdstuk '+d.nr+'">Oefenen <span class="arr">→</span></a>':'<a class="rbtn primary" href="'+d.c.map+'/oefen.html" aria-label="Oefenomgeving hoofdstuk '+d.nr+'">Oefenomgeving <span class="arr">→</span></a><a class="rbtn line" href="'+d.c.map+'/oefen.html#lab" aria-label="Oefenlab hoofdstuk '+d.nr+'">Oefenlab <span class="arr">→</span></a>')+'<a class="rbtn line" href="'+d.c.map+'/toets.html" aria-label="Oefentoets hoofdstuk '+d.nr+'">Oefentoets <span class="arr">→</span></a></div></article>';};
  /* hulp voor het hele SE: het rekenhoofdstuk met alle formules, het papieren werk (Drive) en extra's als tegels onder het Oefenlab */
  var h0=P.filter(function(x){return x.pad.indexOf(n.pre)===0&&RIJK[x.pad]&&RIJK[x.pad].soort==="reken";})[0];
  var dr=function(id,tx,naam){return '<a href="'+rLink(id)+'" target="_blank" rel="noopener" aria-label="'+esc(tx+": "+naam)+'">'+tx+' ↗</a>';};
  /* het Oefenlab op de SE-pagina: per hoofdstuk de zes onderdelen van de oefenomgeving (oefen.html#lab/<id>), één hoofdstuk tegelijk */
  var teg=seTeg;
  var olab=function(){return (N>1?'<div class="rlabk" role="group" aria-label="Oefenen: kies een hoofdstuk">'+D.map(function(d,i){return '<button type="button" data-sehk="'+i+'" aria-pressed="'+(i===0)+'"><b>H'+d.nr+'</b><span>'+esc(d.c.kop.join(""))+'</span></button>';}).join("")+'</div>':'')
    +D.map(function(d,i){return '<div class="rlabp" data-olabp="'+i+'"'+(i?' hidden':'')+'><div class="roef lab">'+labTegels(d,s.toets&&s.toets[0].split(/[?#]/)[0]===d.c.map+"/toets.html")+'</div></div>';}).join("");};
  var los=function(g){return teg(g[0],"",g[3]||(/^https?:/.test(g[0])?"Op papier":"Extra"),esc(g[1]),esc(g[2]));};
  var heel=function(){var t=(s.toets&&!s.kies?teg(s.toets[0],"",'Test jezelf',TN(s.toets),esc(s.toets[2]),'se'):'')
      +(s.maat?teg(s.maat[0],"",'Kies zelf',esc(s.maat[1]),esc(s.maat[2])):'')
      +(h0?teg('h.html?p='+encodeURIComponent(h0.pad),"",'Rekenen','Alle formules','De formules van dit jaar bij elkaar, met een voorbeeld en een film.'):'')
      +(s.papier?'<button type="button" data-sepap aria-expanded="false" aria-controls="sepap"><small>Op papier</small><h3>Oefenen op papier</h3><p>'+s.papier.length+' opdrachten uit de les om te printen, met nakijkblad.</p><span class="arr">+</span></button>':'')
      +(s.extra||[]).map(los).join("");
    return t?'<div class="rheel" id="oefense"><h3>Voor heel '+esc(s.nr?seNaam(s):dit)+'</h3><div class="roef heel">'+t+'</div>'
      +(s.papier?'<div class="rpapl" id="sepap" hidden><ul>'+s.papier.map(function(b){return '<li><span>'+esc(b[0])+'</span>'+dr(b[1],"Opdracht",b[0])+dr(b[2],"Nakijkblad",b[0])+'</li>';}).join("")+'</ul></div>':'')+'</div>':'';};
  var losRij=function(g,i){return '<article class="rrij los io" style="--d:'+(i%4)+'"><div class="rrij-tx"><small>'+esc(g[3]||(/^https?:/.test(g[0])?"Op papier":"Extra"))+'</small><h3>'+esc(g[1])+'</h3><p>'+esc(g[2])+'</p></div><div class="rrij-k"><a class="rbtn line" href="'+g[0]+'"'+(/^https?:/.test(g[0])?' target="_blank" rel="noopener"':'')+'>Open <span class="arr">→</span></a></div></article>';};
  var PT=s.pta?'<ul class="rpta rv" style="--i:3" aria-label="Uit het PTA">'+ptaFeiten(s.pta).map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>':'';
  document.body.innerHTML=rNav([["index.html","Economie"],[bn,n.pta?naam(j,n):j.titel]],s.toets&&!s.kies?"#oefense":N>3?"#leren":"#oefenen",s.toets&&!s.kies?esc(s.toets[1]):N>3?"Hoofdstukken":"Oefenen")
  +(N>3?rHero("img/"+s.hero+".jpg","","Economie · "+naam(j,n)+" · "+(s.soort?s.soort.toLowerCase():"schoolexamen"),s.kop[0],s.kop[1],s.intro,'<a class="rbtn primary" href="#leren">Naar de hoofdstukken <span class="arr">→</span></a>'+(s.toets?'<a class="rbtn ghost" href="#oefense">'+esc(s.toets[1])+'</a>':''))
    :'<section class="rhero se"><div class="rhero-img" id="rimg"></div><div class="wrap rhero-in"><div class="rhero-tx"><div class="eyebrow rv" style="--i:0;color:var(--coral)">Economie · '+esc(naam(j,n))+(s.nr?'':' · '+esc(s.soort||"Schoolexamen"))+'</div>'
      +'<h1 class="rv'+(s.nr?' kort':'')+'" style="--i:1">'+(s.nr?(s.po?'PO':'Schoolexamen')+' <em>'+esc(s.noem||s.nr)+'</em>':esc(s.kop[0])+'<em>'+esc(s.kop[1])+'</em>')+'</h1><p class="rv" style="--i:2">'+esc(s.intro)+'</p>'+PT
      +'<div class="rbtns rv" style="--i:3"><a class="rbtn primary" href="#leren">Begin met leren <span class="arr">→</span></a><a class="rbtn ghost" href="#oefenen">Naar het Oefenlab</a></div>'
      +'</div>'
      +'<div class="rhero-col n'+(s.foto?'1 foto':N)+' rv" style="--i:2" aria-hidden="true">'+(s.foto?'<img src="img/foto/'+s.foto+'-s.webp" srcset="img/foto/'+s.foto+'-s.webp 800w, img/foto/'+s.foto+'.webp 1600w" sizes="(max-width:900px) 90vw, 44vw" alt="">':D.map(function(d){return '<img src="'+rSrc(d.c,d.c.hero,1)+'" alt="">';}).join(""))+(s.soort?'':'<span class="rhero-se'+(String(s.nrKort||s.nr||"").length>2?" lang":"")+'">'+(s.nr?'<small>'+SP+'</small><b>'+esc(s.nrKort||s.nr)+'</b>':'<b>SE</b>')+'</span>')+'</div></div></section>')
  +'<nav class="rsteps rdelen" id="rsteps" aria-label="De delen van '+esc(dit)+'"><div class="wrap"><ol>'+(N>3?'<li><a href="#leren"><b>'+N+'</b>Hoofdstukken<span> · leren en oefenen</span></a></li>':'<li><a href="#leren"><b>1</b>Leren<span> · '+HST+' en filmpjes</span></a></li><li><a href="#oefenen"><b>2</b>Oefenen<span> · Oefenlab'+(s.toets?' en '+esc(s.toets[1].toLowerCase().replace(/\bse\b/,"SE").replace(/\bh(\d)/,"H$1")):'')+'</span></a></li>')+(N>3&&s.toets?'<li><a href="#oefense"><b>'+(N+1)+'</b>'+esc(s.toets[1])+'<span> · test jezelf</span></a></li>':'')+'</ol></div></nav>'
  +(N>3?'<section class="rblk" id="leren"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Leren en oefenen</div><h2>'+(TEL[N]||N)+' hoofdstukken voor '+esc(dit)+'.</h2></div><p>Kies een hoofdstuk. Leer eerst de stof, oefen daarna en maak de oefentoets.</p></div><div class="rrijen" id="oefenen">'+D.map(rij).join("")+(s.extra||[]).map(losRij).join("")+'</div></div></section>':'<section class="rblk" id="leren"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Deel 1 · Leren</div><h2>'+(TEL[N]||N)+' '+HST+' voor '+esc(dit)+'.</h2></div><p>Hier vind je alle informatie: de uitleg per paragraaf, alle PowerPoints uit de les, de begrippen en alle filmpjes.</p></div><div class="rchaps'+(N>3?" vier":" se"+(N===3?" drie":""))+'">'+D.map(kaart).join("")+'</div>'+(s.ook?seOok(s):'')
    +'<div class="rdia" id="powerpoints"><div class="rdia-k"><h3>Alle uitleg en PowerPoints</h3><p>Per paragraaf de PowerPoint uit de les, de begrippen en Check jezelf.</p></div>'+D.map(function(d,i){return (N>1?'<h4>Hoofdstuk '+d.nr+esc(d.uit)+' · '+esc(d.c.kop.join(""))+'</h4>':'')+'<ol class="rdia-l" id="sedia'+i+'"><li class="muted">Laden…</li></ol>';}).join("")+'</div>'
    +'<div class="rkijk" id="filmpjes"><div class="rkijk-k"><h3>Alle filmpjes</h3><div class="rfk" role="group" aria-label="Filmpjes: kies een hoofdstuk"'+(N===1?' hidden':'')+'>'+D.map(function(d,i){return '<button type="button" data-sehk="'+i+'" aria-pressed="'+(i===0)+'"><b>H'+d.nr+'</b><span>'+esc(d.c.kop.join(""))+'</span></button>';}).join("")+'</div></div>'
    +D.map(function(d,i){return '<div class="rkijk-p" id="sefilms'+i+'"'+(i?' hidden':'')+'><p class="muted">Filmpjes laden…</p></div>';}).join("")+'</div></div></section>'
  +rGolf(" top")+'<section class="rblk rapp" id="oefenen"><div class="wrap"><div class="rhead io"><div><div class="eyebrow">Deel 2 · Oefenen</div><h2>Het Oefenlab.</h2></div><p>'+(s.kies?"Kies eerst wat je wilt oefenen.":'Heb je de stof geleerd? Hier oefen je ermee. '+(N===1?"Kies wat je wilt oefenen.":"Kies een hoofdstuk en daarna wat je wilt oefenen."))+'</p></div>'+(s.kies?seKies(s,D):olab())+heel()+'</div></section>'+rGolf(""))
  +(N>3&&s.toets?'<section class="rblk" id="oefense"><div class="wrap"><div class="rfin io"><span class="rfin-nr" aria-hidden="true">'+esc(s.nrKort||(s.nr?"SE"+s.nr:"SE"))+'</span><div class="rfin-tx"><div class="eyebrow">Deel 3 · Test jezelf</div><h2>'+esc(s.toets[1])+(s.nr?" "+esc(s.noem||s.nr):"")+'</h2><p>'+esc(s.toets[2])+'</p><ul class="rfin-l"><li>Zonder boek</li><li>Met klok</li><li>Direct nagekeken</li></ul></div><a class="rbtn primary" href="'+s.toets[0]+'">Naar het '+esc(s.toets[1].toLowerCase().replace(/\bse\b/,"SE").replace(/\bh(\d)/,"H$1"))+' <span class="arr">→</span></a></div></div></section>':'')
  +'<section class="rblk rend"><div class="wrap"><div class="eyebrow" style="color:var(--coral)">Klaar hiermee?</div><h2>Verder met Economie.</h2><p>Kies een ander schoolexamen van '+esc(naam(j,n))+' of ga terug naar het overzicht.</p><div class="rbtns"><a class="rbtn primary" href="'+bn+(n.pta?"#toetsen":"")+'">Terug naar '+esc(j.titel.toLowerCase())+' <span class="arr">→</span></a><a class="rbtn ghost" href="index.html">Ander jaar</a></div></div></section>'+rVoet(j.titel.toLowerCase()+" "+n.titel.toLowerCase(),s.beeld);
  rijkGedrag({},false);if(N<=3)seTabs();
  document.addEventListener("click",function(e){var k=e.target.closest("[data-sehk]"),pp=e.target.closest("[data-sepap]"),fl=e.target.closest("[data-sefilm]");
    if(pp){var op=pp.getAttribute("aria-expanded")!=="true";pp.setAttribute("aria-expanded",op);pp.querySelector(".arr").textContent=op?"−":"+";$("sepap").hidden=!op;return;}
    if(fl){var q=fl.dataset.sefilm.split(",");seSpeel(+q[0],+q[1]);return;}
    if(!k)return;var h=k.dataset.sehk,lab=!!k.closest(".rlabk");
    /* kiezen bij de filmpjes zet ook het Oefenlab op dat hoofdstuk; andersom niet, want dan verspringt de pagina onder je vinger */
    document.querySelectorAll(lab?".rlabk [data-sehk]":"[data-sehk]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.sehk===h?"true":"false");});
    document.querySelectorAll("[data-olabp]").forEach(function(x){x.hidden=x.dataset.olabp!==h;});
    if(!lab)D.forEach(function(d,i){var el=$("sefilms"+i);if(el)el.hidden=String(i)!==h;});});
  if(N<=3)D.forEach(function(d,i){var hu='h.html?p='+encodeURIComponent(d.pad);fetch(d.c.map+"/data.json").then(function(r){return r.json();}).then(function(X){var el=$("sedia"+i);
      if(el)el.innerHTML=X.pars.map(function(y){var dv=d.c.dias&&d.c.dias[y.id]||y.id,nd=X.deck&&X.deck[dv];return '<li><a href="'+hu+'&par='+encodeURIComponent(y.id)+'"><b>'+esc(y.id)+'</b><span>'+esc(y.t)+'</span><small>'+(nd?nd+" dia\'s":"Uitleg")+'</small><i aria-hidden="true">→</i></a></li>';}).join("");seFilms(d,i,X);})
    .catch(function(){var fl=$("sefilms"+i),el=$("sedia"+i);if(el)el.innerHTML='<li><a href="'+hu+'"><b>H'+d.nr+'</b><span>Open het hoofdstuk</span><small></small><i aria-hidden="true">→</i></a></li>';if(fl)fl.innerHTML='<p class="muted">De filmpjes konden niet laden. Open het hoofdstuk en kies een paragraaf.</p>';});});}
/* ---------- SE-pagina met een keuze (SE[..].kies, 12 dec 2026) ----------
   In het Oefenlab kiest de leerling één hoofdstuk of alle hoofdstukken samen. Er is steeds één keuze in beeld.
   Een hoofdstuk zonder stappen krijgt twee startpunten (oefentoetsen en toets op maat) en de tegels van het Oefenlab.
   Een hoofdstuk met stappen krijgt de onderdelen als genummerde route (Uitleg, Oefenen, Toets) en de rest van het Oefenlab ingeklapt.
   Samen: eerst rekenen of theorie kiezen, daarna drie stappen (starttoets, toets op maat, oefen-SE).
   De laatste keuze staat op het apparaat onder kies.sleutel: {h:<map van het hoofdstuk> of "samen", soort:"rek" of "theorie"}. */
/* SE-pagina in twee tabbladen (12 dec 2026): Leren of Oefenen, nooit allebei onder elkaar.
   Welk deel open staat, volgt het anker: #oefenen, #oefense of iets anders binnen Oefenen opent Oefenen; zonder anker of met #leren, #powerpoints of #filmpjes staat Leren open.
   Zo blijven alle oude links (ook ...#oefenen uit de toetsen en de onderdelen) werken. */
function seTabs(){deelTabs($("leren"),$("oefenen"));}
/* Hoofdstukpagina in twee tabbladen (15 dec 2026), zelfde gedrag als de SE-pagina: Leren (#paragrafen) of Oefenen (#oefenen of #oefenstof). */
function hfTabs(){deelTabs($("paragrafen"),$("oefenen")||$("oefenstof"));}
function deelTabs(L,O){if(!L||!O||L.contains(O)||O.contains(L))return;var lh="#"+L.id,oh="#"+O.id;
  L.insertAdjacentHTML("beforeend",'<div class="wrap"><a class="rnaar-oef" href="'+oh+'"><span><small>Klaar met leren?</small>Ga naar Oefenen</span><span class="arr" aria-hidden="true">→</span></a></div>');
  var zet=function(oef){L.hidden=oef;O.hidden=!oef;document.body.classList.toggle("se-leren",!oef);
    document.querySelectorAll("#rsteps a").forEach(function(a){var h=a.getAttribute("href");if(h===oh||h===lh)a.toggleAttribute("aria-current",h===(oef?oh:lh));});},
    welk=function(){var h=location.hash,el=null;try{el=h&&h.length>1?document.querySelector(h):null;}catch(e){}return !!(el&&(el===O||O.contains(el)));};
  zet(welk());
  window.addEventListener("hashchange",function(){var oef=welk(),h=location.hash;zet(oef);bewaarLaatst();
    /* naar het begin van het deel, net onder de balk; een anker diep in een deel laat de browser zelf zien */
    if(h===oh||h===lh){var y=(oef?O:L).getBoundingClientRect().top+scrollY-($("rsteps")?$("rsteps").offsetHeight:0)-70;scrollTo(0,Math.max(0,y));}});}
/* het SE dat open staat, voor onderdeel.js: pad, naam en per hoofdstuk de route van onderdelen (r[i]) */
var SECTX={pad:"",naam:"",r:{}};
function odLink(u,par){var i=u.indexOf("#"),h=i<0?"":u.slice(i),b=i<0?u:u.slice(0,i);return b+(b.indexOf("?")<0?"?":"&")+par+h;}
function odGedaan(){try{return (JSON.parse(localStorage.getItem("eco-onderdeel-gedaan-v1"))||{})["h.html?p="+encodeURIComponent(SECTX.pad)]||{};}catch(e){return {};}}
/* klik in het Oefenlab van een SE-pagina: bewaar de weg terug (sessionStorage), en een tegel naar de oefenomgeving of een toets krijgt ?vse=1 */
function odKlik(e){var a=e.target.closest("#oefenen a[href]");if(!a||!SECTX.pad||/^https?:/.test(a.getAttribute("href")))return;
  var href=a.getAttribute("href"),rt=a.closest("[data-odr]"),C={se:["h.html?p="+encodeURIComponent(SECTX.pad)+"#oefenen",SECTX.naam]};
  if(rt){C.r=SECTX.r[rt.dataset.odr];C.h=rt.dataset.odr;}
  try{sessionStorage.setItem("eco-onderdeel-v1",JSON.stringify(C));}catch(x){return;}
  if(!/[?&](od|vse|van)=/.test(href)&&/\/(oefen|toets)\.html/.test(href))a.setAttribute("href",odLink(href,"vse=1"));}
/* terug uit onderdeel.js: scroll naar het onderdeel waar de leerling was (sessionStorage "eco-onderdeel-terug" = "<hoofdstuk>.<onderdeel>"), anders naar het anker */
/* "Verder waar je was" op de homepage: de laatste economiepagina die de leerling opende (localStorage "gv-laatst-v1", alleen op dit apparaat).
   Het anker gaat niet mee: wie terugkomt, begint bovenaan de pagina, bij Leren of Oefenen zoals hij die verliet. */
function bewaarLaatst(){try{var d=document.title.split(" · "),t=SECTX.pad?SECTX.naam+" · "+d[0]:d[0],sub=d.slice(1).join(" · ").replace(/Economie\s*/,"Economie ").trim(),
    u="economie/"+location.pathname.split("/economie/")[1]+location.search+(SECTX.pad&&$("oefenen")&&!$("oefenen").hidden?"#oefenen":"");
  if(location.pathname.indexOf("/economie/")<0)return;
  localStorage.setItem("gv-laatst-v1",JSON.stringify({u:u,t:t,s:sub||"Economie",d:Date.now()}));}catch(e){}}
function odTerugScroll(){var h=location.hash,t=null,el=null;if(!h)return;try{t=sessionStorage.getItem("eco-onderdeel-terug");sessionStorage.removeItem("eco-onderdeel-terug");}catch(e){}
  if(t){var q=t.split("."),r=document.querySelector('[data-odr="'+q[0]+'"]');if(r&&!r.closest("[hidden]"))el=r.querySelectorAll("ol>li")[+q[1]]||null;}
  if(!el)try{el=document.querySelector(h);}catch(e){}
  if(el)setTimeout(function(){el.scrollIntoView({block:el.tagName==="LI"?"center":"start"});if(el.tagName==="LI"){el.classList.add("terug");}},80);}
function seKiesStand(k,D){var st={h:D[0].c.map,soort:"rek"};
  try{var o=JSON.parse(localStorage.getItem(k.sleutel))||{};if(o.h==="samen"||D.some(function(d){return d.c.map===o.h;}))st.h=o.h;if(o.soort==="theorie")st.soort="theorie";}catch(e){}
  return st;}
/* de drie stappen bij "samen" als genummerde tegels: de links van stap 1 en 2 volgen de keuze rekenen (rek) of theorie */
function seKiesDrie(s,D,v){var k=s.kies,t=s.toets||[k.bank,"Oefen-SE"],nrs=D.map(function(d){return d.nr;}),wat=v==="theorie"?"Theorie":"Rekenen",
    teg=function(nr,href,chip,cls,kop,tx){return '<a href="'+esc(href)+'"><b>'+nr+'</b><span class="rk-chip'+cls+'">'+chip+'</span><h3>'+kop+'</h3><p>'+tx+'</p><span class="arr" aria-hidden="true">→</span></a>';};
  return teg(1,k.start[v],wat,'','Starttoets','Eén vraag per onderwerp. Daarna zie je wat je nog moet oefenen.')
    +teg(2,k.bank+'#maat&soort='+v,wat,'','Toets op maat','Kies zelf je onderwerpen en het niveau: 1, 2 of 3 sterren.')
    +teg(3,t[0],'Rekenen en theorie',' alle',esc(t[1]),'Een hele toets over hoofdstuk '+nrs.slice(0,-1).join(", ")+' en '+nrs[nrs.length-1]+', met klok.');}
function seKies(s,D){var k=s.kies,N=D.length,st=seKiesStand(k,D),aan=st.h==="samen"?N:Math.max(0,D.map(function(d){return d.c.map;}).indexOf(st.h)),TEL=["","één","twee","drie","vier","vijf","zes","zeven","acht"],
    knop=function(i,b,t,klein){return '<button type="button" data-sehk="'+i+'" aria-pressed="'+(i===aan)+'"><b>'+b+'</b><span>'+esc(t)+(klein?'<small>'+esc(klein)+'</small>':'')+'</span></button>';},
    paneel=function(i,h){return '<div class="rlabp rkp" data-olabp="'+i+'"'+(i===aan?'':' hidden')+'>'+h+'</div>';},
    /* één onderdeel van de route: nummer, naam, één zin en drie knoppen */
    stap=function(d,x,i,R){var lab=d.c.map+'/oefen.html#lab/',ms=Array.isArray(x.mode)?x.mode:[[x.mode,"",""]],
        /* [link, tekst op de knop, naam voor de schermlezer, oefenknop?]; twee soorten sommen: "Oefen a" en "Oefen b" */
        kn=x.theorie?[[lab+'begrippen','Begrippen'],[lab+'quiz','Quiz',0,1],[k.bank+'#maat&h='+d.c.map+'&soort=theorie&n=1','Toets']]
          :[['h.html?p='+encodeURIComponent(d.pad)+'&par='+x.par,'Uitleg']].concat(ms.map(function(m){return [lab+'reken/'+m[0],ms.length>1?'Oefen '+m[1]:'Oefenen',m[2]?'Oefenen: '+m[2]:0,1];})).concat([[k.bank+'#maat&ond='+x.ond,'Toets']]);
      /* R: de route voor onderdeel.js (één onderdeel per pagina, met terugknop); de knoppen krijgen ?od=<onderdeel>.<knop> */
      if(R)R.push({t:x.t,k:kn.map(function(g){return [g[1],g[0]];})});var af=odGedaan()[x.t];
      return '<li'+(af?' class="af"':'')+'><b aria-hidden="true">'+(af?'✓':i+1)+'</b><div class="rk-o"><h4>'+esc(x.t)+(af?'<span class="rk-af">gedaan</span>':'')+'</h4><p>'+esc(x.tx)+'</p></div><div class="rk-k'+(kn.length>3?' vier':'')+'">'
        +kn.map(function(g,j){return '<a'+(g[3]?' class="doe"':'')+' href="'+esc(odLink(g[0],"od="+i+"."+j))+'" aria-label="'+esc((g[2]||g[1])+": "+x.t)+'">'+g[1]+'</a>';}).join("")+'</div></li>';},
    hoofdstuk=function(d,i){var c=k.h[i]||{},tx=(c.tx?'<p class="rk-tx">'+esc(c.tx)+'</p>':'')
        +(c.abc?'<a class="rk-abc" href="'+esc(c.abc[0])+'"><small>Oefentoets · A, B en C</small><h3>'+esc(c.abc[1])+'</h3><p>'+esc(c.abc[2])+'</p><span class="rk-abc-let">'+esc(c.abc[3])+'</span><span class="arr" aria-hidden="true">→</span></a>':'');
      if(c.stappen){var R=SECTX.r[i]=[];return tx+'<div class="rk-route" data-odr="'+i+'"><h3>De '+(TEL[c.stappen.length]||c.stappen.length)+' onderdelen</h3><p class="rk-uit">Tik op een knop. Je oefent dan alleen dat onderdeel, en met <b>‹ Oefenlab</b> kom je hier terug.</p><ol role="list">'+c.stappen.map(function(x,m){return stap(d,x,m,R);}).join("")+'</ol></div>'
        +'<details class="rk-meer"><summary><span>Meer oefenen bij hoofdstuk '+d.nr+'<small>'+(c.weg?'Je volgende stap, alle sommen, leg uit, games en de oefentoets.':'Begrippen, leg uit, quiz, games en de oefentoets.')+'</small></span><i aria-hidden="true"></i></summary><div class="roef lab">'+labTegels(d,false,c)+'</div></details>';}
      return tx+'<div class="roef lab rk3">'+seTeg(d.c.map+'/toets.html?van=se','','Test jezelf','Oefentoetsen hoofdstuk '+d.nr,esc(c.toets||'Kant-en-klare toetsen. Je ziet daarna wat je nog moet oefenen.'),'start')
        +seTeg(d.c.map+'/toets.html?van=se#maat','','Op maat','Toets op maat',esc(c.maat||'Kies zelf je onderwerpen en het niveau: 1, 2 of 3 sterren.'),'start')+labTegels(d,true,c)+'</div>';};
  seKiesGedrag(s,D,st);
  return '<div class="rlabk rkk" style="--n:'+(N+1)+'" role="group" aria-label="Kies wat je wilt oefenen">'+D.map(function(d,i){return knop(i,'H'+d.nr,d.c.kop.join(""),(k.h[i]||{}).soort);}).join("")
    +knop(N,D.map(function(d){return 'H'+d.nr;}).join(" + "),N===2?"Allebei samen":"Alles samen","Door elkaar")+'</div>'
    +D.map(function(d,i){return paneel(i,hoofdstuk(d,i));}).join("")
    +paneel(N,'<div class="rk-vraag"><h3 id="rkvraag">Waar wil je vooral op oefenen?</h3><div class="rk-soort" role="group" aria-labelledby="rkvraag">'
      +[["rek","Rekenen"],["theorie","Theorie"]].map(function(g){return '<button type="button" data-rksoort="'+g[0]+'" aria-pressed="'+(st.soort===g[0])+'">'+g[1]+'</button>';}).join("")
      +'</div></div><div class="roef rk-drie" id="rkdrie">'+seKiesDrie(s,D,st.soort)+'</div>');}
/* onthoudt wat het Oefenlab laat zien en wisselt bij "samen" tussen rekenen en theorie. Het wisselen van paneel doet de klik op [data-sehk] in sePagina:
   ook de knoppen bij de filmpjes zetten het Oefenlab op dat hoofdstuk, dus ook die keuze wordt bewaard. */
function seKiesGedrag(s,D,st){var k=s.kies,bewaar=function(){try{localStorage.setItem(k.sleutel,JSON.stringify(st));}catch(e){}};
  document.addEventListener("click",function(e){var hk=e.target.closest("[data-sehk]"),so=e.target.closest("[data-rksoort]");
    if(hk){st.h=D[+hk.dataset.sehk]?D[+hk.dataset.sehk].c.map:"samen";bewaar();return;}
    if(!so||so.getAttribute("aria-pressed")==="true")return;st.soort=so.dataset.rksoort;bewaar();
    document.querySelectorAll("[data-rksoort]").forEach(function(x){x.setAttribute("aria-pressed",x===so?"true":"false");});
    var el=$("rkdrie");el.innerHTML=seKiesDrie(s,D,st.soort);el.classList.add("wissel");});}
/* stof uit een ander boek die bij dit SE aansluit (SE[..].ook): één rustige regel onder de hoofdstukkaarten */
function seOok(s){return s.ook.map(function(g){return '<p class="rook io"><a href="'+esc(g[0])+'">'+esc(g[1])+' <span class="arr" aria-hidden="true">→</span></a><span>'+esc(g[2])+'</span></p>';}).join("");}
/* SE-pagina: alle filmpjes van een hoofdstuk (data.json films met een paragraaf) op volgorde van de paragrafen.
   Eén speler met de gekozen film (paragraaf en oefenknop erbij) en ernaast de lijst om uit te kiezen. */
var SEF=[];
function seFilms(d,i,X){var el=$("sefilms"+i);if(!el)return;var gezien={},ids=X.pars.map(function(p){return p.id;});
  var fs=(X.films||[]).filter(function(f){var id=f.stappen?"u"+f.t:(f.mp4||f.yt||f.film);if(ids.indexOf(f.par)<0||!id||gezien[id])return false;gezien[id]=1;return true;})
    .sort(function(a,b){return ids.indexOf(a.par)-ids.indexOf(b.par);});
  if(!fs.length){el.innerHTML='<p class="muted">Bij dit hoofdstuk staan nog geen filmpjes.</p>';return;}
  SEF[i]={d:d,X:X,fs:fs};
  el.innerHTML='<div class="rspeler" id="sespeler'+i+'" aria-live="polite"></div><ol class="rlijst" aria-label="Filmpjes hoofdstuk '+d.nr+'">'+fs.map(function(f,k){return '<li><button type="button" data-sefilm="'+i+','+k+'" aria-pressed="'+(k===0)+'"><b>'+esc(f.par)+'</b><span>'+esc(f.t)+'<small>'+esc(f.k)+'</small></span></button></li>';}).join("")+'</ol>';
  seSpeel(i,0);}
/* een film is een Drive-film (film), een YouTube-film (yt) of een eigen uitlegfilm die op de site zelf staat (mp4 met poster, pad vanaf economie/) */
function fPoster(f){return f.mp4?esc(f.poster||""):f.yt?"https://i.ytimg.com/vi/"+esc(f.yt)+"/hqdefault.jpg":"https://drive.google.com/thumbnail?id="+esc(f.film)+"&sz=w1200";}
function fKnop(f){return f.mp4?'data-mp4="'+esc(f.mp4)+'"':(f.yt?'data-yt':'data-film')+'="'+esc(f.yt||f.film)+'"';}
function seSpeel(i,k){var S=SEF[i],el=$("sespeler"+i);if(!S||!el)return;var f=S.fs[k],d=S.d,X=S.X;
  var oef=X.oefen?X.oefen.replace(/^[^/]+\//,d.c.map+"/")+(f.lab==="reken"?"#lab/reken"+(f.mode?"/"+f.mode:""):f.lab==="quiz"?"#lab/quiz/"+(f.qpar||f.par):"#lab/"+f.lab):"h.html?p="+encodeURIComponent(d.pad)+"&par="+f.par,
    par='<a class="rfpar" href="h.html?p='+encodeURIComponent(d.pad)+'&par='+f.par+'">Paragraaf '+f.par+' →</a>',id=f.yt||f.film;
  el.innerHTML=f.stappen?uitlegKaart(f,oef).replace('<div class="eyebrow">','<div class="eyebrow">'+f.par+' · ').replace('</a></div></div>','</a>'+par+'</div></div>')
    :'<div class="rfilm"><div class="yt"><img src="'+fPoster(f)+'" alt="" onerror="this.remove()"><button '+fKnop(f)+' aria-label="Speel film af: '+esc(f.t)+'"><span></span></button></div><div class="rfilm-tx"><div class="eyebrow">'+esc(f.par+" · "+f.k)+'</div><h3>'+esc(f.t)+'</h3><p>'+esc(f.d)+'</p><a class="rlink" href="'+oef+'">'+esc(f.btn)+' →</a>'+par+'</div></div>';
  el.querySelectorAll(".io").forEach(function(x){x.classList.add("in");});
  document.querySelectorAll('[data-sefilm^="'+i+',"]').forEach(function(x){x.setAttribute("aria-pressed",x.dataset.sefilm===i+","+k?"true":"false");});}
/* Google Sites gebruikt koppen ook voor gewone zinnen: alleen korte koppen of paragraafkoppen tellen als kop */
var PARKOP=/^((paragraaf|hoofdstuk|h)\s*\d|\d+(\.\d+)+|se\s*\d)/i;
function echteKop(t){return PARKOP.test(t)||(t.length<=40&&!/[.!]$/.test(t)&&!/^(link|klik)/i.test(t)&&!/=/.test(t));}
function schoon(t){return String(t).toLowerCase().replace(/[^a-z0-9]+/g,"");}
function linkNaam(t){var x=t.replace(/^klik\s+(hier\s+)?op\s+(deze|onderstaande|de)\s+link\s*(voor\s+|om\s+)?/i,"").replace(/\s+te\s+kunnen\b/i,"").replace(/^het\s+/i,"").replace(/\.$/,"");return x?x.charAt(0).toUpperCase()+x.slice(1):t;}
function kort(t,n){return t.length>n?t.slice(0,n-1)+"…":t;}
function groepeer(secs){var g=[];secs.forEach(function(s){var k=s.filter(function(b){return b.t==="kop";})[0];
  if(!g.length||(k&&PARKOP.test(k.tekst)))g.push(s.slice());else g[g.length-1]=g[g.length-1].concat(s);});return g;}
function sectie(s,pad,si){var h="",kop=0,i=0;
  // generieke linkteksten ("link", "klik hier") krijgen de zin ervoor als naam; die zin vervalt dan
  s=s.slice();for(var q=0;q<s.length;q++){var b0=s[q];if(b0.t==="link"&&/^(link|klik hier|hier)$/i.test(b0.tekst)){for(var r=q-1;r>=0;r--){if(s[r].t==="kop"||s[r].t==="p"){s[q]={t:"link",href:b0.href,tekst:s[r].tekst.replace(/[:.]$/,"")};s.splice(r,1);q--;break;}if(s[r].t!=="link")break;}}}
  var namen=s.filter(function(b){return b.t==="link";}).map(function(b){return schoon(b.tekst);});
  s=s.filter(function(b){return !((b.t==="kop"||b.t==="p")&&(/^link$/i.test(b.tekst)||namen.indexOf(schoon(b.tekst))>-1));});
  s=s.map(function(b){return b.t==="link"?{t:"link",href:b.href,tekst:linkNaam(b.tekst)}:b;});
  while(i<s.length){var b=s[i];
    if(b.t==="kop"&&echteKop(b.tekst)){h+=(kop++?"<h3>":"<h2>")+esc(b.tekst)+(kop>1?"</h3>":"</h2>");i++;continue;}
    if(b.t==="kop"){h+='<p class="note">'+esc(b.tekst)+'</p>';i++;continue;}
    if(b.t==="li"){var l=[];while(i<s.length&&s[i].t==="li")l.push(s[i++].tekst);
      h+='<ul class="kunnen">'+l.map(function(x,n){var key=pad+"|"+si+"|"+x.slice(0,60),id="k"+si+"_"+i+"_"+n,af=!!K[key];
        return '<li'+(af?' class="af"':'')+'><input type="checkbox" id="'+id+'" data-k="'+esc(key)+'"'+(af?" checked":"")+'><label for="'+id+'">'+esc(x)+'</label></li>';}).join("")+'</ul>';continue;}
    if(b.t==="drive"||b.t==="link"){var f=[];while(i<s.length&&(s[i].t==="drive"||s[i].t==="link"))f.push(s[i++]);
      var vid=function(x){return x.t==="drive"&&ext(x.naam)==="vid";};
      if(f.some(vid))h+='<div class="rfilms">'+f.filter(vid).map(function(x){return '<div class="rfilm"><div class="yt"><img src="https://drive.google.com/thumbnail?id='+esc(x.id)+'&sz=w1200" alt="" loading="lazy" onerror="this.remove()"><button data-film="'+esc(x.id)+'" aria-label="Speel film af: '+esc(nette(x.naam))+'"><span></span></button></div><div class="rfilm-tx"><div class="eyebrow">Instructiefilm</div><h3>'+esc(nette(x.naam))+'</h3></div></div>';}).join("")+'</div>';
      f=f.filter(function(x){return !vid(x);});if(!f.length)continue;
      h+='<div class="files">'+f.map(function(x){
        if(x.t==="link"){var ls=linkSoort(x.href);return '<a class="file" href="'+esc(x.href)+'" target="_blank" rel="noopener"><span class="ic '+ls[0]+'">'+esc(ls[1].slice(0,3).toUpperCase())+'</span><span>'+esc(x.tekst)+'<small>'+esc(ls[1])+' · opent in nieuw tabblad</small></span></a>';}
        var e=ext(x.naam);return '<button class="file" data-drive="'+esc(x.id)+'" data-naam="'+esc(nette(x.naam))+'"><span class="ic '+e+'">'+ICON[e][0]+'</span><span>'+esc(nette(x.naam))+'<small>'+ICON[e][1]+'</small></span></button>';}).join("")+'</div>';continue;}
    if(b.t==="youtube"){var v=[];while(i<s.length&&s[i].t==="youtube")v.push(s[i++]);
      h+='<div class="vids">'+v.map(function(x){return '<div><div class="yt"><img src="https://i.ytimg.com/vi/'+esc(x.id)+'/hqdefault.jpg" alt="" loading="lazy"><button data-yt="'+esc(x.id)+'" aria-label="Speel film af: '+esc(x.naam||"YouTube")+'"><span></span></button></div>'+(x.naam?'<p class="ytcap">'+esc(x.naam.replace(/^Video,\s*/,""))+'</p>':'')+'</div>';}).join("")+'</div>';continue;}
    if(b.t==="p"){var nx=s[i+1];h+=(nx&&nx.t==="li"&&/:$/.test(b.tekst)?'<p class="kopkunnen">':'<p>')+esc(b.tekst)+'</p>';i++;continue;}
    i++;}
  return h;}

document.addEventListener("click",function(e){
  var u=e.target.closest("[data-ustap]");if(u){var v=u.closest("[data-ult]"),f=ULT[+v.dataset.ult],n=f.stappen.length,k=Math.max(0,Math.min(n-1,+v.dataset.stap+(+u.dataset.ustap)));
    if(k!==+v.dataset.stap){v.dataset.stap=k;var b=v.querySelector(".ult-b");b.innerHTML=uitlegStap(f,k);b.classList.remove("ult-in");void b.offsetWidth;b.classList.add("ult-in");
      v.querySelectorAll(".ult-dots i").forEach(function(x,j){x.classList.toggle("on",j===k);});
      var p=v.querySelector('[data-ustap="-1"]'),q=v.querySelector('[data-ustap="1"]');p.disabled=k===0;q.disabled=k===n-1;q.textContent=k===n-1?"Klaar ✓":"Volgende →";
      if(document.activeElement&&document.activeElement.disabled)(k===0?q:p).focus();}
    return;}
  var d=e.target.closest("[data-drive]");if(d){var v=$("viewer");$("vtitel").textContent=d.dataset.naam;$("vframe").src="https://drive.google.com/file/d/"+d.dataset.drive+"/preview";$("vopen").href="https://drive.google.com/file/d/"+d.dataset.drive+"/view";v.showModal();return;}
  if(e.target.closest("#vdicht")||e.target.id==="viewer"){$("viewer").close();return;}
  var mv=e.target.closest("[data-mp4]");if(mv){mv.parentNode.innerHTML='<video src="'+esc(mv.dataset.mp4)+'" controls autoplay playsinline></video>';return;}
  var fm=e.target.closest("[data-film]");if(fm){fm.parentNode.innerHTML='<iframe src="https://drive.google.com/file/d/'+fm.dataset.film+'/preview" title="Film" allow="autoplay; fullscreen" allowfullscreen></iframe>';return;}
  var y=e.target.closest("[data-yt]");if(y){y.parentNode.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+y.dataset.yt+'?autoplay=1&rel=0" title="Film" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';}
});
document.addEventListener("close",function(e){if(e.target.id==="viewer")$("vframe").src="about:blank";},true);
document.addEventListener("change",function(e){var c=e.target.closest("[data-k]");if(!c)return;if(c.checked)K[c.dataset.k]=1;else delete K[c.dataset.k];c.closest("li").classList.toggle("af",c.checked);try{localStorage.setItem("gv-eco-kunnen",JSON.stringify(K));}catch(x){}});

fetch("data/paginas.json").then(function(r){return r.json();}).then(function(d){P=d;["jaar-3/mavo/po-h2-h4","jaar-3/mavo/se-3-13-h3"].forEach(function(pad){if(!P.some(function(x){return x.pad===pad;}))P.push({pad:pad,titel:NAAM[pad],url:"",secties:[]});});({index:index,jaar:jaar,hoofdstuk:hoofdstuk})[PAGE]();odTerugScroll();if(PAGE!=="index")bewaarLaatst();})
  .catch(function(){document.body.innerHTML='<main class="wrap"><p>De pagina kon niet laden. Probeer het opnieuw.</p></main>';});
})();
