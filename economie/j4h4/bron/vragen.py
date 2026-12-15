# Vragenbank hoofdstuk 4 "Aan het werk" (4 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h4/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h4.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties dan oefentoets A.
# De onderwerpen beginnen met "a": zo kan het oefen-SE H3 en H4 deze bank naast die van H3 leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="4.1", t="Sta je sterk in je werk?"), dict(id="4.2", t="Waar kun je werken?"), dict(id="4.3", t="Kun je aan het werk?"), dict(id="4.4", t="Werk voor iedereen?")]
ONDERWERPEN = [
 dict(id="abescherm", par="4.1", t="Hoe de wet werknemers beschermt", tip="Minimumloon vanaf 21 jaar, ontslag alleen met toestemming van het UWV of de rechter, loon doorbetaald bij ziekte (twee jaar), de Arbowet en de Arbeidstijdenwet."),
 dict(id="avakbond", par="4.1", t="Vakbond, cao en voltijd", tip="De vakbond onderhandelt met werkgevers over de arbeidsvoorwaarden. Die staan in de cao (per bedrijfstak). Voltijd: 36 uur of meer per week."),
 dict(id="agelijk", par="4.1", t="Deeltijd en gelijke behandeling", tip="Veel vrouwen werken in deeltijd door de rolverdeling. De Algemene wet gelijke behandeling verbiedt onderscheid op leeftijd, gender, afkomst, religie en seksuele geaardheid."),
 dict(id="amotief", par="4.1", t="Arbeidsmotieven, onbetaald en zwart werk", tip="Motieven: geld, sociale contacten, nuttig bezig zijn, regelmaat, leren. Onbetaald werk: huishouden, vrijwilligerswerk, mantelzorg. Zwart werk: zonder belasting en premies, strafbaar."),
 dict(id="aloon", par="4.1", t="Rekenen: weekloon en maandloon", tip="Maandloon = (weekloon × 52) : 12."),
 dict(id="abaan", par="4.2", t="Vaste of flexibele baan, loondienst of zelfstandig", tip="Vast: onbepaalde tijd. Flexibel: tijdelijk, uitzendwerk, oproepkracht. Loondienst: zekerheid. Zelfstandig: meer vrijheid, minder zekerheid."),
 dict(id="avorm", par="4.2", t="Eenmanszaak, vof, bv, nv en stichting", tip="Eenmanszaak en vof: privé aansprakelijk, inkomstenbelasting. Bv en nv: aandeelhouders, vennootschapsbelasting, hoogstens je aandeel kwijt. Nv: aandelen op de beurs. Stichting: geen winstdoel."),
 dict(id="avof", par="4.2", t="Rekenen: de winst van een vof verdelen", tip="Aandeel = (percentage : 100) × totale winst."),
 dict(id="asector", par="4.3", t="Productiesectoren en arbeidsverdeling", tip="Primair: landbouw, visserij, delfstoffen. Secundair: industrie, bouw. Tertiair: commerciële diensten. Quartair: niet-commerciële diensten (onderwijs, zorg)."),
 dict(id="abbv", par="4.3", t="Beroepsbevolking, werkgelegenheid en arbeidsjaren", tip="Beroepsbevolking: werkenden en werkzoekenden (aanbod van arbeid). Werkgelegenheid: alle banen (vraag naar arbeid). Arbeidsjaren = totaal aantal uren : uren van een voltijdbaan."),
 dict(id="akrap", par="4.3", t="Krappe en ruime arbeidsmarkt, werkloosheid meten", tip="Krap: vraag naar arbeid groter dan aanbod. Ruim: aanbod groter, veel werkloosheid. Geregistreerd werkloos: ingeschreven bij het UWV. Percentage = (deel : geheel) × 100."),
 dict(id="aprobleem", par="4.4", t="Waarom werkloosheid een probleem is", tip="De werkloze verliest inkomen. Uitkeringen worden betaald uit premies en belasting. Werkenden worden onzeker en geven minder uit."),
 dict(id="aconj", par="4.4", t="Conjuncturele en structurele werkloosheid", tip="Conjunctureel: de bestedingen nemen af. Bestrijden: loonheffing verlagen, investeren. Structureel: problemen aan de aanbodkant (robots, productie naar het buitenland). Helpt: bijscholen en omscholen."),
 dict(id="asoort", par="4.4", t="Frictie-, seizoens- en regionale werkloosheid", tip="Frictie: tijd nodig om een baan te vinden. Seizoen: werk alleen in een deel van het jaar. Regionaal: in een gebied hoger dan in de rest van het land."),
 dict(id="awpct", par="4.4", t="Rekenen: verandering van de werkloosheid", tip="Procentuele verandering = (nieuw − oud) : oud × 100."),
]


def vul(b):
    quiz(b, "j4h4", ["abescherm", "abescherm", "abescherm:2", "abescherm", "avakbond", "avakbond", "avakbond", "agelijk:2", "agelijk:2", "agelijk", "agelijk",
                     "amotief", "amotief", "amotief", "amotief:2", "abaan", "abaan", "abaan:2", "abaan:2", "abaan",
                     "avorm", "avorm:2", "avorm:2", "avorm:2", "avorm:2", "avorm", "avorm", "avorm", "avorm:2", "avorm:2",
                     "asector", "asector", "asector", "asector", "asector:2", "abbv", "abbv", "abbv", "abbv", "abbv:2",
                     "akrap", "akrap", "akrap:2", "akrap", "akrap:2", "akrap", "aprobleem", "aprobleem:2", "aprobleem:2",
                     "aconj", "aconj:2", "aconj:2", "aconj:2", "aconj", "aconj:2", "aconj", "asoort", "asoort", "asoort"])
    p41(b)
    p42(b)
    p43(b)
    p44(b)


def p41(b):
    b.gf("abescherm", 1, [("Je hebt vanaf 21 jaar recht op het volledige minimumloon.", True), ("Een werkgever mag je zonder toestemming ontslaan.", False),
                          ("De Arbowet beschermt de gezondheid en veiligheid van werknemers.", True), ("Bij ziekte krijg je twee weken je loon doorbetaald.", False)],
         ["Voor ontslag is toestemming van het UWV of de rechter nodig.", "Bij ziekte wordt je loon de eerste twee jaar doorbetaald."])
    b.uitleg("abescherm", 3, "Beschermd", "Noem drie manieren waarop de wet werknemers in Nederland beschermt.", "Drie manieren",
             "Bijvoorbeeld: het minimumloon, ontslag alleen met toestemming van het UWV of de rechter, loon doorbetaald bij ziekte, de Arbowet (gezondheid en veiligheid) en de Arbeidstijdenwet.",
             ["eerste juiste manier", "tweede juiste manier", "derde juiste manier"])

    b.mc("avakbond", 2, "Waar staan de afspraken over loon en vakantiedagen voor alle bouwvakkers?", "In de cao voor de bouw", ["In de Arbowet", "In de Algemene wet gelijke behandeling", "In de wet op het minimumloon"],
         "De cao bevat afspraken per bedrijfstak over de arbeidsvoorwaarden.")
    b.mc("avakbond", 1, "Wie onderhandelt namens werknemers over een nieuwe cao?", "De vakbond", ["Het UWV", "De rechter", "De gemeente"],
         "De vakbond is een organisatie van werknemers.")
    b.uitleg("avakbond", 3, "Een nieuwe cao", "Leg uit wat een cao is en welke rol de vakbond daarbij speelt.", "Uitleg",
             "Een cao (collectieve arbeidsovereenkomst) bevat afspraken per bedrijfstak over de arbeidsvoorwaarden, zoals loon, werkuren en vakantiedagen. De vakbond onderhandelt namens de werknemers met de werkgevers over die afspraken.",
             ["cao: afspraken per bedrijfstak over arbeidsvoorwaarden (loon, uren, vakantie)", "de vakbond onderhandelt namens de werknemers met de werkgevers"])

    keuzes(b, "agelijk", 2, "Mag dit?", "Mag dit volgens de Algemene wet gelijke behandeling?", ["Mag", "Mag niet"], [
        ("Een sollicitant wordt afgewezen omdat ze 55 jaar is.", 1), ("Een sollicitant wordt afgewezen omdat hij het diploma mist.", 0),
        ("Een vrouw krijgt voor hetzelfde werk minder loon dan haar collega.", 1), ("Iemand wordt niet aangenomen vanwege zijn geloof.", 1), ("De beste kandidaat krijgt de baan.", 0)],
        ["De wet verbiedt onderscheid op leeftijd, gender, afkomst, religie en seksuele geaardheid."])
    b.uitleg("agelijk", 3, "Economisch zelfstandig", "Leg uit waardoor veel vrouwen economisch minder zelfstandig zijn dan mannen. Noem ook iets wat kan helpen.", "Uitleg",
             "Veel vrouwen werken in deeltijd door de rolverdeling in gezinnen, en vrouwen verdienen voor hetzelfde werk nog vaak minder. Daardoor hebben ze een lager inkomen. Betere kinderopvang en flexibele werktijden kunnen helpen.",
             ["oorzaak: deeltijd door de rolverdeling of minder loon voor hetzelfde werk", "oplossing: betere kinderopvang of flexibele werktijden"])

    keuzes(b, "amotief", 2, "Wat voor werk?", "Is het betaald werk, onbetaald werk of zwart werk?", ["Betaald werk", "Onbetaald werk", "Zwart werk"], [
        ("Elke week de boodschappen doen voor je opa", 1), ("Een schilder die contant wordt betaald en niets opgeeft aan de Belastingdienst", 2), ("Vakken vullen in de supermarkt met een contract", 0),
        ("Trainer zijn bij de voetbalclub zonder vergoeding", 1), ("Iemand die contant in een restaurant werkt zonder loonstrook", 2)],
        ["Onbetaald: mantelzorg, vrijwilligerswerk. Zwart werk: loon zonder belasting en premies, strafbaar."])
    b.mc("amotief", 1, "Welk werk is mantelzorg?", "Voor je zieke oma zorgen", ["Betaald werk in een ziekenhuis", "Zwart werk in een restaurant", "Vakken vullen met een contract"],
         "Mantelzorg: zorgen voor iemand die niet goed voor zichzelf kan zorgen, zonder loon.")
    b.mc("amotief", 2, "Waarom is zwart werk strafbaar?", "Je betaalt geen belasting", ["Je verdient er te veel mee", "Je werkt er te weinig uren", "Je hebt er geen diploma voor"],
         "Bij zwart werk betaal je geen belasting en sociale premies.")
    b.mc("amotief", 1, "Wat is een arbeidsmotief?", "Sociale contacten", ["Hoge belasting betalen", "Een lange reistijd", "Vaak overwerken"],
         "Arbeidsmotieven: geld, sociale contacten, nuttig bezig zijn, regelmaat, nieuwe dingen leren.")
    b.mc("amotief", 2, "Bij welke sector horen onbetaald werk en zwart werk samen?", "De informele sector", ["De collectieve sector", "De primaire sector", "De particuliere sector"],
         "De informele sector: al het werk dat niet geregistreerd is.")
    b.uitleg("amotief", 3, "Waarom werken?", "Noem twee arbeidsmotieven naast geld verdienen. Leg ook uit waarom onbetaald werk belangrijk is voor de samenleving.", "Uitleg",
             "Bijvoorbeeld sociale contacten, nuttig bezig zijn, regelmaat of nieuwe dingen leren. Onbetaald werk, zoals mantelzorg en vrijwilligerswerk, is belangrijk omdat veel zorg en hulp anders niet gedaan zou worden of betaald zou moeten worden.",
             ["twee juiste arbeidsmotieven naast geld", "onbetaald werk: zorg en hulp die anders niet (of alleen betaald) gebeurt"])

    reken(b, "aloon", 1, "Van week naar maand", "Kim verdient €620 per week.",
          [("Bereken haar loon per maand.", D("2686.67"), "Maandloon", "€", "(weekloon × 52) : 12 = (620 × 52) : 12 = €2.686,67")])
    reken(b, "aloon", 2, "Uurloon", "Daan verdient €14,50 per uur. Hij werkt 36 uur per week.",
          [("Bereken zijn loon per week.", D(522), "Weekloon", "€", "36 × 14,50 = €522"),
           ("Bereken zijn loon per maand.", D(2262), "Maandloon", "€", "(522 × 52) : 12 = €2.262")])
    reken(b, "aloon", 3, "Welke baan?", "Baan A betaalt €2.500 per maand. Baan B betaalt €590 per week.",
          [("Bereken het maandloon van baan B.", D("2556.67"), "Baan B per maand", "€", "(590 × 52) : 12 = €2.556,67"),
           ("Hoeveel verdien je met baan B per jaar meer dan met baan A?", D(680), "Verschil per jaar", "€", "B: 590 × 52 = 30.680. A: 2.500 × 12 = 30.000. Verschil €680")])


def p42(b):
    keuzes(b, "abaan", 1, "Vast of flexibel?", "Is het een vaste of een flexibele baan?", ["Vaste baan", "Flexibele baan"], [
        ("Een contract voor onbepaalde tijd", 0), ("Werken via een uitzendbureau", 1), ("Een oproepkracht in de horeca", 1), ("Een tijdelijk contract van zes maanden", 1), ("Een contract zonder einddatum", 0)],
        ["Vast: onbepaalde tijd. Flexibel: je werkt alleen als de werkgever je nodig heeft."])
    b.uitleg("abaan", 3, "Voor jezelf beginnen", "Fatima werkt in loondienst als kapper en wil een eigen salon beginnen. Noem een voordeel en een nadeel van werken als zelfstandige.", "Voordeel en nadeel",
             "Voordeel: meer vrijheid, je bepaalt zelf wanneer en hoe je werkt, en de winst is voor jou. Nadeel: minder zekerheid over je inkomen, geen loon bij ziekte en geen vakantiegeld.",
             ["een juist voordeel (vrijheid, zelf bepalen, winst voor jezelf)", "een juist nadeel (minder zekerheid, geen loon bij ziekte)"])

    keuzes(b, "avorm", 2, "Welke ondernemingsvorm?", "Kies de ondernemingsvorm.", ["Eenmanszaak", "Vof", "Bv", "Nv", "Stichting"], [
        ("Een grote onderneming waarvan iedereen aandelen op de beurs kan kopen", 3), ("Een goed doel dat geld inzamelt voor schoon water", 4),
        ("Een fietsenmaker met één eigenaar en twee mensen in dienst", 0), ("Drie broers die samen een garage leiden en privé aansprakelijk zijn", 1),
        ("Een familiebedrijf met aandelen die niet vrij te koop zijn", 2), ("Een kapster met een eigen salon, zonder compagnon", 0)],
        ["Eenmanszaak: één eigenaar. Vof: twee of meer vennoten. Bv: aandelen niet vrij verhandelbaar. Nv: aandelen op de beurs. Stichting: maatschappelijk doel."])
    b.uitleg("avorm", 3, "Failliet", "Een vof en een bv gaan allebei failliet met grote schulden. Leg uit wat het verschil is voor de eigenaren.", "Uitleg",
             "De vennoten van de vof zijn privé aansprakelijk: ze moeten ook met hun eigen geld en spullen de schulden betalen. De aandeelhouders van de bv zijn hoogstens hun aandeel kwijt.",
             ["vof: privé aansprakelijk, ook met eigen geld en spullen", "bv: hoogstens je aandeel kwijt"])

    reken(b, "avof", 1, "Samen de winst", "Twee vennoten van een vof spreken af dat Joep 60% van de winst krijgt en Mila 40%. De winst is €84.000.",
          [("Bereken het deel van Joep.", D(50400), "Joep", "€", "(60 : 100) × 84.000 = €50.400"),
           ("Bereken het deel van Mila.", D(33600), "Mila", "€", "(40 : 100) × 84.000 = €33.600")])
    reken(b, "avof", 2, "Drie vennoten", "Een vof heeft drie vennoten. A krijgt 50%, B 30% en C 20% van de winst. De winst is €126.500.",
          [("Bereken het deel van B.", D(37950), "B", "€", "(30 : 100) × 126.500 = €37.950"),
           ("Bereken het deel van C.", D(25300), "C", "€", "(20 : 100) × 126.500 = €25.300")])
    reken(b, "avof", 3, "Terugrekenen", "In een vof krijgt vennoot A 35% van de winst, B 40% en C de rest. C krijgt dit jaar €22.500.",
          [("Hoeveel procent van de winst krijgt C?", D(25), "C", "%", "100 − 35 − 40 = 25%"),
           ("Bereken de totale winst.", D(90000), "Totale winst", "€", "25% is 22.500, dus 1% is 900. 100% = €90.000"),
           ("Bereken het deel van A.", D(31500), "A", "€", "(35 : 100) × 90.000 = €31.500")])


def p43(b):
    keuzes(b, "asector", 1, "Welke sector?", "Bij welke productiesector hoort het?", ["Primaire sector", "Secundaire sector", "Tertiaire sector", "Quartaire sector"], [
        ("Een tuinder die tomaten kweekt", 0), ("Een bouwbedrijf", 1), ("Een reisbureau", 2), ("Een ziekenhuis", 3), ("Een chocoladefabriek", 1)],
        ["Primair: landbouw, visserij, delfstoffen. Secundair: industrie en bouw. Tertiair: commerciële diensten. Quartair: niet-commerciële diensten."])
    b.uitleg("asector", 3, "Arbeidsverdeling", "Leg uit wat arbeidsverdeling is en waarom het zorgt voor een grotere totale productie.", "Uitleg",
             "Bij arbeidsverdeling doen personen en bedrijven het werk waarin zij gespecialiseerd zijn. Ze worden er goed en snel in, daardoor wordt er in totaal meer geproduceerd.",
             ["iedereen doet het werk waarin hij gespecialiseerd is", "daardoor goed en snel werken: meer productie"])

    reken(b, "abbv", 1, "Arbeidsjaren", "In een ziekenhuis werken 80 verpleegkundigen 18 uur per week. Een voltijdbaan is 36 uur.",
          [("Hoeveel arbeidsjaren zijn dat?", D(40), "Arbeidsjaren", "arbeidsjaren", "totaal aantal uren : uren voltijd = (80 × 18) : 36 = 1.440 : 36 = 40")])
    reken(b, "abbv", 2, "Voltijd en deeltijd", "Een bedrijf heeft 600 werknemers die 36 uur per week werken en 300 werknemers die 18 uur werken. Een voltijdbaan is 36 uur.",
          [("Bereken het totaal aantal uren per week.", D(27000), "Uren", "uur", "600 × 36 + 300 × 18 = 21.600 + 5.400 = 27.000"),
           ("Bereken het aantal arbeidsjaren.", D(750), "Arbeidsjaren", "arbeidsjaren", "27.000 : 36 = 750")])
    reken(b, "abbv", 3, "Langer werken", "Een bedrijf heeft 600 werknemers in voltijd (36 uur) en 300 werknemers die 18 uur werken. De deeltijders gaan allemaal 27 uur per week werken.",
          [("Bereken het aantal arbeidsjaren na de verandering.", D(825), "Arbeidsjaren", "arbeidsjaren", "600 × 36 + 300 × 27 = 21.600 + 8.100 = 29.700. 29.700 : 36 = 825"),
           ("Met hoeveel arbeidsjaren stijgt de werkgelegenheid, als het eerst 750 arbeidsjaren waren?", D(75), "Stijging", "arbeidsjaren", "825 − 750 = 75")])
    b.uitleg("abbv", 3, "Aanbod en vraag", "Leg uit wat het verschil is tussen de beroepsbevolking en de werkgelegenheid.", "Uitleg",
             "De beroepsbevolking zijn alle werkenden en werkzoekenden: zij bieden arbeid aan. De werkgelegenheid zijn alle banen die er zijn: de vraag naar arbeid van werkgevers.",
             ["beroepsbevolking: werkenden en werkzoekenden (aanbod van arbeid)", "werkgelegenheid: alle banen (vraag naar arbeid)"])

    reken(b, "akrap", 1, "Het werkloosheidspercentage", "De beroepsbevolking van een land is 9,8 miljoen mensen. Er zijn 392.000 werklozen.",
          [("Bereken hoeveel procent van de beroepsbevolking werkloos is.", D(4), "Werkloos", "%", "(deel : geheel) × 100 = (392.000 : 9.800.000) × 100 = 4,0%")])
    reken(b, "akrap", 2, "Werkenden en werklozen", "De beroepsbevolking is 9,5 miljoen mensen. Daarvan hebben 9,215 miljoen werk.",
          [("Bereken het aantal werklozen.", D(285000), "Werklozen", "mensen", "9.500.000 − 9.215.000 = 285.000"),
           ("Bereken het werkloosheidspercentage.", D(3), "Werkloos", "%", "(285.000 : 9.500.000) × 100 = 3,0%")])
    reken(b, "akrap", 3, "Meedoen", "In een land zijn 13 miljoen mensen tussen 15 en 75 jaar. De beroepsbevolking is 9,88 miljoen. Daarvan zijn er 345.800 werkloos.",
          [("Bereken de arbeidsparticipatie: het percentage van de mensen tussen 15 en 75 jaar dat werkt of wil werken.", D(76), "Arbeidsparticipatie", "%", "(9,88 : 13) × 100 = 76,0%"),
           ("Bereken het werkloosheidspercentage.", D("3.5"), "Werkloos", "%", "(345.800 : 9.880.000) × 100 = 3,5%")])
    b.uitleg("akrap", 3, "Personeel gezocht", "Overal hangen bordjes 'personeel gezocht'. Leg uit wat voor arbeidsmarkt dit is en wat het betekent voor werkgevers.", "Uitleg",
             "Een krappe arbeidsmarkt: de vraag naar arbeid is groter dan het aanbod. Werkgevers krijgen hun vacatures moeilijk vervuld.",
             ["krappe arbeidsmarkt: vraag naar arbeid groter dan aanbod", "werkgevers vullen hun vacatures moeilijk"])
    b.mc("akrap", 3, "Jan heeft geen werk, maar staat niet ingeschreven bij het UWV. Wat betekent dat voor de cijfers?", "Hij telt niet mee als werkloze",
         ["Hij telt dubbel mee als werkloze", "Hij telt mee bij de werkenden", "Hij telt mee bij de vacatures"], "Jan is verborgen werkloos: hij staat niet in de cijfers.")


def p44(b):
    b.uitleg("aprobleem", 3, "Een probleem voor iedereen", "Leg uit waarom werkloosheid een probleem is voor de werkloze zelf én voor de samenleving.", "Uitleg",
             "De werkloze verliest inkomen (een uitkering is lager dan het loon) en mist contacten. Voor de samenleving: uitkeringen worden betaald uit premies en belasting, en werkenden worden onzeker en geven minder uit.",
             ["voor de werkloze: minder inkomen (of minder contacten)", "voor de samenleving: uitkeringen uit premies en belasting of minder bestedingen"])
    b.mc("aprobleem", 1, "Waaruit worden uitkeringen voor werklozen betaald?", "Premies en belasting", ["Winst van banken", "Dividend", "Boetes van de ACM"],
         "Uitkeringen worden betaald uit premies en belasting van de werkenden.")

    keuzes(b, "aconj", 2, "Welke werkloosheid?", "Is het conjuncturele of structurele werkloosheid?", ["Conjuncturele werkloosheid", "Structurele werkloosheid"], [
        ("Mensen kopen minder, dus bedrijven hebben minder personeel nodig.", 0), ("Kassa's worden vervangen door zelfscankassa's.", 1),
        ("Een kledingfabriek verhuist naar Bangladesh.", 1), ("In een crisis stellen gezinnen grote aankopen uit.", 0), ("Werknemers hebben niet de opleiding die bedrijven vragen.", 1)],
        ["Conjunctureel: minder bestedingen. Structureel: problemen aan de aanbodkant."])
    b.uitleg("aconj", 3, "De overheid grijpt in", "Leg uit hoe de overheid conjuncturele werkloosheid kan bestrijden. Leg ook uit wat helpt tegen structurele werkloosheid.", "Uitleg",
             "Conjunctureel: de bestedingen moeten omhoog, bijvoorbeeld door de loonheffing te verlagen (mensen houden meer over) of door te investeren in infrastructuur of de energietransitie. Structureel: bijscholen en omscholen, zodat mensen passen bij de banen die er zijn.",
             ["conjunctureel: bestedingen verhogen (loonheffing omlaag of investeren)", "structureel: bijscholen of omscholen"])

    keuzes(b, "asoort", 2, "Welke soort?", "Welke soort werkloosheid is het?", ["Frictiewerkloosheid", "Seizoenswerkloosheid", "Regionale werkloosheid"], [
        ("Een ijsverkoper heeft in de winter geen werk.", 1), ("Na het sluiten van de mijnen is er in Limburg meer werkloosheid dan elders.", 2),
        ("Lotte zoekt na haar diploma een paar weken naar een baan.", 0), ("Een aspergesteker heeft buiten het seizoen geen werk.", 1), ("Tim heeft ontslag genomen en zoekt een nieuwe baan.", 0)],
        ["Frictie: tijd nodig om een baan te vinden. Seizoen: alleen werk in een deel van het jaar. Regionaal: hoger in één gebied."])
    b.mc("asoort", 3, "Welke werkloosheid is het minst een probleem?", "Frictiewerkloosheid", ["Structurele werkloosheid", "Conjuncturele werkloosheid", "Regionale werkloosheid"],
         "Frictiewerkloosheid duurt kort: je hebt even tijd nodig om een nieuwe baan te vinden.")

    reken(b, "awpct", 1, "Meer werklozen", "Het aantal werklozen steeg van 350.000 naar 385.000.",
          [("Bereken met hoeveel procent de werkloosheid is gestegen.", D(10), "Stijging", "%", "(nieuw − oud) : oud × 100 = (385.000 − 350.000) : 350.000 × 100 = 10,0%")])
    reken(b, "awpct", 2, "Minder werklozen", "Het aantal werklozen daalde van 412.000 naar 368.000.",
          [("Bereken met hoeveel procent de werkloosheid is veranderd. Rond af op 1 decimaal. Typ een min-teken.", D("-10.7"), "Verandering", "%", "(368.000 − 412.000) : 412.000 × 100 = −10,7%")])
    reken(b, "awpct", 3, "In de regio", "In een regio steeg het aantal werklozen van 12.400 naar 15.190, nadat een grote fabriek sloot. De beroepsbevolking van de regio is 217.000 mensen.",
          [("Bereken met hoeveel procent de werkloosheid in de regio steeg.", D("22.5"), "Stijging", "%", "(15.190 − 12.400) : 12.400 × 100 = 22,5%"),
           ("Bereken het werkloosheidspercentage van de regio na de sluiting.", D(7), "Werkloos", "%", "(15.190 : 217.000) × 100 = 7,0%")])


maak("j4h4", "4", "Aan het werk", PARS, ONDERWERPEN, vul)
