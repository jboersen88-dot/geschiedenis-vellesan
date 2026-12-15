# Vragenbank hoofdstuk 1 "Hoe welvarend ben jij?" (3 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j3h1/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j3h1.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "b": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="1.1", t="Kun jij kopen wat je wilt?"), dict(id="1.2", t="Hoe word je beïnvloed?"), dict(id="1.3", t="Je inkomsten en uitgaven"), dict(id="1.4", t="Wordt alles duurder?")]
ONDERWERPEN = [
 dict(id="bbeh", par="1.1", t="Primaire en secundaire behoeften", tip="Primaire behoeften: wat je nodig hebt om te leven, zoals eten, drinken en onderdak. Secundaire behoeften: wat het leven leuker maakt, zoals een spelcomputer of een vakantie. Behoeften verschillen per persoon, bijvoorbeeld door leeftijd. E-commerce: kopen en verkopen via internet."),
 dict(id="bschaars", par="1.1", t="Middelen, schaarste en vrije goederen", tip="Middelen: vooral tijd en geld. Schaarste: je middelen zijn te klein voor al je behoeften, dus je moet kiezen. Schaars goed: er zijn middelen voor opgeofferd, dus het heeft een prijs. Vrij goed: het is er vanzelf, zoals zeewater, zonlicht en wind. Zeldzaam: er is weinig van; dat is iets anders dan schaars."),
 dict(id="bwelv", par="1.1", t="Welvaart en prioriteiten stellen", tip="Welvaart: de mate waarin je in je behoeften kunt voorzien. Met een hoger inkomen kun je meer kopen. Omdat je niet alles kunt hebben, stel je prioriteiten: je kiest wat je het belangrijkst vindt."),
 dict(id="bproc", par="1.1", rek=True, t="Procent van een bedrag en korting", tip="Percentage van een bedrag = (percentage : 100) × totaal. Prijs na korting = oude prijs − ((percentage : 100) × oude prijs)."),
 dict(id="bbeinv", par="1.2", t="Consumenten en beïnvloeding", tip="Consument: iemand die goederen koopt of diensten inhuurt. Sociale beïnvloeding: je laat je leiden door mensen om je heen. Commerciële beïnvloeding: bedrijven proberen je over te halen, want zij willen geld verdienen."),
 dict(id="bmix", par="1.2", t="De 6 P's van de marketingmix", tip="Product, prijs, plaats, promotie, personeel en presentatie. Een goedkope winkel kiest bijvoorbeeld voor lage prijzen en volle schappen."),
 dict(id="brecl", par="1.2", t="Reclame, merken en doelgroepen", tip="Informatieve reclame: wat een product kan en kost. Merkreclame: een merk bekend maken. Ideële reclame: zonder winstdoel, om gedrag te verbeteren. A-merk: bekend, veel reclame, vaak duurder. B-merk: minder bekend, goedkoper. Huismerk: het eigen merk van een winkel. Doelgroep: de groep consumenten die een bedrijf wil bereiken."),
 dict(id="bdeel", par="1.2", rek=True, t="Uitrekenen hoeveel procent iets is", tip="Percentage = (deel : geheel) × 100."),
 dict(id="bbudget", par="1.3", rek=True, t="Budgetteren en een begroting", tip="Het Nibud geeft advies over omgaan met geld. Budgetteren: je uitgaven afstemmen op je inkomsten. Begroting: links de verwachte inkomsten, rechts de verwachte uitgaven, onderaan de totalen. Wat overblijft = inkomsten − uitgaven."),
 dict(id="binkomen", par="1.3", t="Soorten inkomen", tip="Inkomen uit arbeid: loon of winst voor werk. Inkomen uit bezit: rente, huur of dividend. Overdrachtsinkomen: zonder tegenprestatie, zoals zakgeld, kinderbijslag, AOW en bijstand. Inkomen in natura: een beloning in goederen of diensten."),
 dict(id="buitg", par="1.3", t="Soorten uitgaven", tip="Dagelijkse uitgaven: steeds opnieuw, je kiest deels zelf (boodschappen). Vaste lasten: op een vast moment, vaak automatisch (huur, energie, abonnement). Incidentele uitgaven: af en toe, vaak grote bedragen (een reparatie, een vakantie)."),
 dict(id="bmaand", par="1.3", rek=True, t="Week, maand en reserveren", tip="Van week naar maand: (weekbedrag × 52) : 12. Van maand naar week: (maandbedrag × 12) : 52. Reserveren per maand: (benodigd bedrag − al gespaard) : aantal maanden."),
 dict(id="bkoop", par="1.4", t="Koopkracht, inflatie en deflatie", tip="Koopkracht: hoeveel je met je inkomen kunt kopen. Die hangt af van je inkomen en de prijzen. Prijspeil: de gemiddelde hoogte van alle prijzen. Inflatie: de prijzen stijgen gemiddeld. Deflatie: de prijzen dalen gemiddeld."),
 dict(id="bindex", par="1.4", rek=True, t="Indexcijfers en het CBS", tip="Het CBS verzamelt cijfers over Nederland, ook over de prijzen. Het basisjaar heeft indexcijfer 100. Indexcijfer = (nieuw getal : getal basisjaar) × 100. Bedrag = (indexcijfer : 100) × bedrag basisjaar."),
 dict(id="bpct", par="1.4", rek=True, t="Een verandering in procenten", tip="Procentuele verandering = (nieuw − oud) : oud × 100. Bij een daling krijg je een min-teken."),
]


def vul(b):
    quiz(b, "j3h1", [
        "bbeh", "bbeh", "bbeh:2", "bschaars", "bschaars", "bschaars:2", "bschaars", "bschaars:2", "bschaars:2", "bwelv",  # 0-9
        "bwelv:2", "bwelv", "bbeh", "bbeinv", "bbeinv", "bbeinv", "bbeinv:2", "bmix", "bmix", "bmix:2",               # 10-19
        "bmix:2", "brecl", "brecl", "brecl", "brecl:2", "brecl", "brecl:2", "bbudget", "bbudget", "bbudget",          # 20-29
        "binkomen", "binkomen", "binkomen", "binkomen:2", "buitg", "buitg", "buitg:2", "bmaand", "bmaand:2", "bkoop",  # 30-39
        "bkoop", "bkoop", "bkoop", "bkoop:2", "bkoop:2", "bindex", "bindex", "bindex:2", "bindex:2", "bpct",          # 40-49
        "bkoop:2"])                                                                                                    # 50
    p11(b)
    p12(b)
    p13(b)
    p14(b)


def p11(b):
    keuzes(b, "bbeh", 1, "Primair of secundair?", "Is het een primaire of een secundaire behoefte?", ["Primaire behoefte", "Secundaire behoefte"], [
        ("Een fles drinkwater", 0), ("Een nieuwe spelcomputer", 1), ("Een maaltijd met groente en aardappelen", 0),
        ("Een weekendje weg naar Parijs", 1), ("Een huis om in te wonen", 0), ("Een dure designertas", 1)],
        ["Primair: nodig om te leven (eten, drinken, onderdak). Secundair: maakt het leven leuker (luxe goederen)."])
    b.gf("bbeh", 2, [("Eten en drinken zijn primaire behoeften.", True), ("Een vakantie is een primaire behoefte.", False),
                     ("Iemand van 14 heeft vaak andere behoeften dan iemand van 70.", True), ("E-commerce is betalen met contant geld in een winkel.", False)],
         ["Een vakantie maakt het leven leuker: een secundaire behoefte.", "E-commerce is kopen en verkopen via internet."])
    b.uitleg("bbeh", 3, "Primair en secundair", "Leg uit wat het verschil is tussen een primaire en een secundaire behoefte. Geef bij allebei een voorbeeld.", "Uitleg",
             "Een primaire behoefte heb je nodig om te leven, bijvoorbeeld eten, drinken of onderdak. Een secundaire behoefte maakt het leven leuker, bijvoorbeeld een spelcomputer of een vakantie.",
             ["primair: nodig om te leven, met een juist voorbeeld", "secundair: maakt het leven leuker (luxe), met een juist voorbeeld"])

    keuzes(b, "bschaars", 1, "Schaars of vrij?", "Is het een schaars goed of een vrij goed?", ["Schaars goed", "Vrij goed"], [
        ("Zeewater waarin je zwemt", 1), ("Een ijsje op het strand", 0), ("De wind die je vlieger omhoog houdt", 1),
        ("Een flesje water uit de supermarkt", 0), ("Het zonlicht op een terras", 1), ("Een zonnebril", 0)],
        ["Schaars: er zijn middelen voor opgeofferd om het te maken, dus het heeft een prijs. Vrij: het is er vanzelf."])
    b.gf("bschaars", 2, [("Tijd is een middel om in je behoeften te voorzien.", True), ("Een schaars goed heeft een prijs, omdat er middelen voor zijn opgeofferd.", True),
                         ("Iets wat zeldzaam is, is altijd een vrij goed.", False), ("Schaarste betekent dat er van een product bijna niets meer is.", False)],
         ["Zeldzaam betekent dat er weinig van is; voor een zeldzaam goed zijn wel middelen nodig.", "Schaarste: je middelen zijn te klein voor al je behoeften."])
    b.uitleg("bschaars", 3, "Water uit zee en uit de kraan", "Het water in de zee is een vrij goed. Het water uit de kraan is een schaars goed. Leg uit hoe dat kan.", "Uitleg",
             "Zeewater is er vanzelf: er zijn geen middelen voor nodig, dus het is een vrij goed. Kraanwater moet schoongemaakt en via leidingen naar je huis gebracht worden. Daar zijn middelen voor nodig, dus het is schaars en het heeft een prijs.",
             ["zeewater is er vanzelf, er zijn geen middelen voor nodig: vrij goed", "voor kraanwater zijn middelen nodig (schoonmaken, leidingen): schaars, het heeft een prijs"])

    b.mc("bwelv", 1, "Wanneer stijgt je welvaart?", "Als je meer kunt kopen", ["Als je minder zakgeld krijgt", "Als de prijzen hard stijgen", "Als je minder kunt kopen"],
         "Welvaart: de mate waarin je in je behoeften kunt voorzien. Kun je meer kopen, dan stijgt je welvaart.")
    b.mc("bwelv", 2, "Femke wil een nieuwe telefoon, een festivalkaartje en schoenen. Ze heeft maar geld voor één ding. Wat doet ze als ze prioriteiten stelt?",
         "Ze kiest wat ze het belangrijkst vindt", ["Ze koopt gewoon het goedkoopste product", "Ze leent geld om alle drie te kopen", "Ze wacht tot alles in de uitverkoop is"],
         "Prioriteiten stellen: kiezen wat je het belangrijkst vindt, omdat je niet alles kunt hebben.")
    b.uitleg("bwelv", 3, "Meer uren werken", "Tim gaat in zijn bijbaan 16 uur per week werken in plaats van 8 uur. Leg uit wat er met zijn welvaart gebeurt en welk middel hij daarvoor inlevert.", "Uitleg",
             "Tim verdient meer geld, dus hij kan beter in zijn behoeften voorzien: zijn welvaart stijgt. Hij levert er wel tijd voor in, want tijd is ook een middel: hij heeft minder vrije tijd.",
             ["hij verdient meer, dus zijn welvaart stijgt", "hij levert tijd in (minder vrije tijd); tijd is een middel"])

    reken(b, "bproc", 1, "Een nieuwe jas", "Tessa heeft €240,00 gespaard. Ze geeft 15% daarvan uit aan een nieuwe jas.",
          [("Bereken hoeveel euro de jas kost.", D(36), "De jas", "€", "(percentage : 100) × totaal = (15 : 100) × 240 = €36,00")])
    reken(b, "bproc", 1, "De koptelefoon", "Een koptelefoon kost €60,00. Je krijgt 25% korting.",
          [("Bereken hoeveel euro korting je krijgt.", D(15), "Korting", "€", "(25 : 100) × 60 = €15,00"),
           ("Bereken de prijs na de korting.", D(45), "Nieuwe prijs", "€", "oude prijs − korting = 60 − 15 = €45,00")])
    assert D(549) * 20 / 100 == D("109.80")
    reken(b, "bproc", 2, "Een nieuwe fiets", "Een fiets kost €549,00. In de uitverkoop krijg je 20% korting.",
          [("Bereken hoeveel euro korting je krijgt.", D("109.80"), "Korting", "€", "(20 : 100) × 549 = €109,80"),
           ("Bereken de prijs na de korting.", D("439.20"), "Nieuwe prijs", "€", "549 − 109,80 = €439,20"),
           ("Bij het afrekenen koop je er een slot bij van €19,95. Bereken wat je in totaal betaalt.", D("459.15"), "Totaal", "€", "439,20 + 19,95 = €459,15")])
    assert D(95) * D("0.70") == D("66.50") and D(80) * D("0.85") == D("68.00")
    reken(b, "bproc", 3, "Twee winkels", "Winkel A verkoopt sneakers van €95,00 met 30% korting. Winkel B verkoopt dezelfde sneakers van €80,00 met 15% korting.",
          [("Bereken de prijs na korting in winkel A.", D("66.50"), "Winkel A", "€", "95 − (30 : 100) × 95 = 95 − 28,50 = €66,50"),
           ("Bereken de prijs na korting in winkel B.", D("68.00"), "Winkel B", "€", "80 − (15 : 100) × 80 = 80 − 12 = €68,00"),
           ("Hoeveel euro ben je goedkoper uit bij de goedkoopste winkel?", D("1.50"), "Verschil", "€", "68,00 − 66,50 = €1,50: winkel A is goedkoper, ook al is de korting in B lager en de oude prijs in A hoger.")])


def p12(b):
    keuzes(b, "bbeinv", 1, "Sociaal of commercieel?", "Is het sociale of commerciële beïnvloeding?", ["Sociale beïnvloeding", "Commerciële beïnvloeding"], [
        ("Je moeder raadt je een merk pindakaas aan.", 0), ("Op je telefoon zie je steeds advertenties van een schoenenwinkel.", 1),
        ("Je teamgenoten hebben allemaal dezelfde voetbalschoenen, dus jij wilt ze ook.", 0), ("Een fastfoodketen geeft een gratis speeltje bij een kindermenu.", 1),
        ("Je vriendin vertelt enthousiast over een nieuwe game.", 0), ("Een kledingzaak stuurt je een kortingscode per mail.", 1)],
        ["Sociaal: mensen om je heen. Commercieel: bedrijven die willen verkopen en geld verdienen."])
    b.gf("bbeinv", 2, [("Een consument is iemand die goederen koopt of diensten inhuurt.", True), ("Als je een taxi neemt, ben je ook een consument.", True),
                       ("Bij sociale beïnvloeding wil een bedrijf winst maken.", False), ("Je koopgedrag is alles wat je koopt, bij elkaar.", True)],
         ["Bij sociale beïnvloeding laat je je leiden door mensen om je heen, niet door een bedrijf."])
    b.uitleg("bbeinv", 3, "Een nieuwe pet", "Milan koopt een nieuwe pet. Hij zag de pet in een advertentie op Instagram en zijn beste vriend heeft dezelfde pet. Leg uit welke twee soorten beïnvloeding hier een rol spelen.", "Uitleg",
             "Commerciële beïnvloeding: de advertentie op Instagram komt van een bedrijf dat de pet wil verkopen. Sociale beïnvloeding: Milan wil dezelfde pet als zijn beste vriend.",
             ["commerciële beïnvloeding: de advertentie van een bedrijf dat wil verkopen", "sociale beïnvloeding: hij wil dezelfde pet als zijn vriend"])

    b.mc("bmix", 1, "Uit hoeveel P's bestaat de marketingmix?", "Zes", ["Vier", "Vijf", "Drie"],
         "Product, prijs, plaats, promotie, personeel en presentatie: zes P's.")
    keuzes(b, "bmix", 2, "Welke P?", "Bij welke P van de marketingmix hoort de keuze?", ["Product", "Prijs", "Plaats", "Promotie", "Personeel", "Presentatie"], [
        ("Een bakker verkoopt zijn brood ook in een kraam op de markt.", 2), ("Een telefoonwinkel laat de medewerkers een cursus over nieuwe toestellen volgen.", 4),
        ("Een telefoonwinkel opent een tweede vestiging in een winkelcentrum.", 2), ("Een sportschool zet een advertentie in de huis-aan-huiskrant.", 3),
        ("Een ijssalon deelt gratis proeverijtjes uit in de winkelstraat.", 3), ("Een boekwinkel zet de nieuwste boeken op een tafel bij de ingang.", 5)],
        ["Plaats: waar je verkoopt. Personeel: wie er werkt en wat zij weten. Product: wat je verkoopt. Prijs: hoog of laag. Promotie: onder de aandacht brengen. Presentatie: hoe de winkel eruitziet."])
    b.uitleg("bmix", 3, "Goedkoop of duur", "Een goedkope winkel en een dure kledingboetiek maken andere keuzes in hun marketingmix. Leg bij twee P's uit wat het verschil is.", "Uitleg",
             "Prijs: de goedkope winkel kiest lage prijzen, de boetiek hoge prijzen. Presentatie: de goedkope winkel heeft volle schappen, de boetiek een strakke etalage met weinig producten. Ook goed: personeel, de boetiek heeft verkopers die veel van kleding weten.",
             ["eerste P juist benoemd met het verschil tussen de twee winkels", "tweede P juist benoemd met het verschil tussen de twee winkels"])

    keuzes(b, "brecl", 1, "Welk merk?", "Is het een A-merk, een B-merk of een huismerk?", ["A-merk", "B-merk", "Huismerk"], [
        ("Een bekend merk frisdrank dat je in veel reclames ziet", 0), ("Hagelslag met de naam van de supermarkt op het pak", 2),
        ("Een onbekend merk wasmiddel zonder reclame, voor een lage prijs", 1), ("Een bekend merk sportschoenen dat overal te koop is", 0),
        ("Shampoo met het logo van de drogisterij waar je hem koopt", 2), ("Een minder bekend merk chips dat goedkoper is dan de rest", 1)],
        ["A-merk: bekend, veel reclame, vaak duurder. B-merk: minder bekend, weinig reclame, goedkoper. Huismerk: het eigen merk van de winkel."])
    keuzes(b, "brecl", 2, "Welke reclame?", "Welke soort reclame is het?", ["Informatieve reclame", "Merkreclame", "Ideële reclame"], [
        ("Een advertentie met de prijs, het geheugen en de camera van een nieuwe telefoon", 0), ("Een filmpje van een frisdrankmerk met vooral muziek, zon en het logo", 1),
        ("Een campagne om minder eten weg te gooien", 2), ("Een folder van een bouwmarkt met de prijzen van verf", 0),
        ("Een groot bord langs de snelweg met alleen de naam van een automerk", 1), ("Een spotje dat mensen oproept om bloed te geven", 2)],
        ["Informatief: wat het product kan en kost. Merkreclame: het merk bekend maken. Ideëel: zonder winstdoel, om gedrag te verbeteren."])
    b.uitleg("brecl", 3, "Waarom is het A-merk duurder?", "Een supermarkt verkoopt een A-merk cola en een huismerk cola. Leg uit waarom het A-merk duurder is.", "Uitleg",
             "Voor een A-merk wordt veel reclame gemaakt. Die reclame kost geld en dat zit in de prijs. Het merk is ook bekend, dus mensen willen er meer voor betalen. Voor het huismerk maakt de winkel weinig reclame.",
             ["voor een A-merk wordt veel reclame gemaakt; die kosten zitten in de prijs", "het merk is bekend, dus mensen betalen er meer voor"])

    reken(b, "bdeel", 1, "Filmpjes kijken", "In een klas van 25 leerlingen kijken 15 leerlingen elke dag naar filmpjes van influencers.",
          [("Bereken hoeveel procent van de klas dat is.", D(60), "Percentage", "%", "(deel : geheel) × 100 = (15 : 25) × 100 = 60%")])
    reken(b, "bdeel", 2, "Een enquête", "Een bedrijf vraagt 400 jongeren waarom ze iets kopen. 140 jongeren kopen iets na reclame op sociale media. 92 jongeren kopen iets na advies van vrienden.",
          [("Bereken hoeveel procent iets koopt na reclame op sociale media.", D(35), "Sociale media", "%", "(140 : 400) × 100 = 35%"),
           ("Bereken hoeveel procent iets koopt na advies van vrienden.", D(23), "Vrienden", "%", "(92 : 400) × 100 = 23%")])
    tab = [["Promotie", "Bedrag"], ["Sociale media", "€36.000"], ["Tv", "€24.000"], ["Folders", "€10.000"], ["Sponsoring", "€10.000"], ["Totaal", "€80.000"]]
    reken(b, "bdeel", 3, "Het promotiebudget", "Een kledingmerk geeft dit jaar €80.000 uit aan promotie. De tabel laat zien waaraan.",
          [("Bereken hoeveel procent van het budget naar sociale media gaat.", D(45), "Sociale media", "%", "(36.000 : 80.000) × 100 = 45%"),
           ("Bereken hoeveel procent van het budget naar tv gaat.", D(30), "Tv", "%", "(24.000 : 80.000) × 100 = 30%"),
           ("Volgend jaar gaat €6.000 van tv naar sociale media. Het totaal blijft gelijk. Bereken het nieuwe percentage voor sociale media.", D("52.5"), "Sociale media volgend jaar", "%", "36.000 + 6.000 = 42.000. (42.000 : 80.000) × 100 = 52,5%")], tabel=tab)


def p13(b):
    b.mc("bbudget", 1, "Wat doe je als eerste als je gaat budgetteren?", "Kijken wat er binnenkomt", ["Alles uitgeven wat je hebt", "Geld lenen bij de bank", "Je spaargeld opnemen"],
         "Budgetteren: je kijkt eerst wat er binnenkomt en bepaalt dan wat je uitgeeft.")
    b.mc("bbudget", 1, "Wat zet je links op een begroting?", "De inkomsten", ["De uitgaven", "De totalen", "Het spaargeld"],
         "Links de inkomsten, rechts de uitgaven, onderaan de totalen.")
    b.mc("bbudget", 2, "Je inkomsten zijn €300 per maand en je uitgaven €340. Wat klopt?", "Je geeft €40 te veel uit", ["Je houdt €40 over", "Je houdt €340 over", "Je geeft €300 te veel uit"],
         "Inkomsten − uitgaven = 300 − 340 = −40: je geeft €40 meer uit dan er binnenkomt.")
    b.mc("bbudget", 2, "Waarom maak je een begroting?", "Om te zien of je genoeg geld hebt", ["Om je inkomen te laten stijgen", "Om minder belasting te betalen", "Om de prijzen te laten dalen"],
         "Een begroting laat zien welke inkomsten en uitgaven je verwacht. Zo zie je of je uitkomt.")
    b.mc("bbudget", 2, "Je uitgaven zijn hoger dan je inkomsten. Wat kun je doen?", "Minder uitgeven of meer verdienen", ["Meer uitgeven aan leuke dingen", "Niets, het lost zichzelf op", "Je begroting gewoon weggooien"],
         "Budgetteren: je stemt je uitgaven af op je inkomsten.")
    reken(b, "bbudget", 1, "De begroting van Jayden", "Jayden krijgt per maand €40,00 zakgeld en verdient €120,00 met zijn bijbaan. Hij geeft per maand €15,00 uit aan zijn telefoon, €50,00 aan kleding en €45,00 aan uitgaan.",
          [("Bereken zijn inkomsten per maand.", D(160), "Inkomsten", "€", "40 + 120 = €160,00"),
           ("Bereken zijn uitgaven per maand.", D(110), "Uitgaven", "€", "15 + 50 + 45 = €110,00"),
           ("Bereken hoeveel hij per maand overhoudt.", D(50), "Over", "€", "inkomsten − uitgaven = 160 − 110 = €50,00")])
    tab = [["Inkomsten", "Bedrag", "Uitgaven", "Bedrag"], ["Loon", "€2.650", "Huur", "€950"], ["Kinderbijslag", "€120", "Energie", "€180"],
           ["", "", "Boodschappen", "€620"], ["", "", "Verzekeringen", "€210"], ["", "", "Overige uitgaven", "€540"]]
    assert 950 + 180 + 620 + 210 + 540 == 2500
    reken(b, "bbudget", 2, "De begroting van familie Jansen", "Dit is de begroting van familie Jansen voor één maand.",
          [("Bereken het totaal van de inkomsten.", D(2770), "Inkomsten", "€", "2.650 + 120 = €2.770,00"),
           ("Bereken het totaal van de uitgaven.", D(2500), "Uitgaven", "€", "950 + 180 + 620 + 210 + 540 = €2.500,00"),
           ("Bereken hoeveel de familie per maand overhoudt.", D(270), "Over", "€", "2.770 − 2.500 = €270,00"),
           ("Bereken hoeveel procent van de inkomsten naar de huur gaat. Rond af op één decimaal.", rnd(D(950) / 2770 * 100, 1), "Huur", "%", "(950 : 2.770) × 100 = 34,3%")], tabel=tab)
    reken(b, "bbudget", 3, "Luuk komt tekort", "Luuk heeft €180,00 inkomsten per maand. Zijn uitgaven zijn €205,00 per maand. Daarvan gaat €60,00 naar uitgaan.",
          [("Bereken hoeveel Luuk per maand te veel uitgeeft.", D(25), "Te veel", "€", "205 − 180 = €25,00"),
           ("Luuk wil elke maand €15,00 overhouden. Bereken hoeveel euro hij per maand minder moet uitgeven.", D(40), "Minder uitgeven", "€", "25 + 15 = €40,00"),
           ("Hij bespaart dat bedrag helemaal op uitgaan. Bereken hoeveel procent van zijn uitgaven aan uitgaan hij schrapt. Rond af op één decimaal.", rnd(D(40) / 60 * 100, 1), "Minder uitgaan", "%", "(40 : 60) × 100 = 66,7%")])

    keuzes(b, "binkomen", 1, "Welk inkomen?", "Kies bij elk inkomen de juiste soort.", ["Inkomen uit arbeid", "Inkomen uit bezit", "Overdrachtsinkomen"], [
        ("Het loon van een vakkenvuller", 0), ("Rente op je spaarrekening", 1), ("Kleedgeld van je ouders", 2),
        ("De winst van de eigenaar van een fietsenwinkel", 0), ("Dividend op aandelen", 1), ("Bijstand van de gemeente", 2)],
        ["Arbeid: een beloning voor werk. Bezit: omdat je iets bezit. Overdracht: zonder tegenprestatie."])
    b.gf("binkomen", 2, [("Een auto van de zaak die je ook privé mag gebruiken, is inkomen in natura.", True), ("Huur die je krijgt voor een garagebox is inkomen uit arbeid.", False),
                         ("Bij een overdrachtsinkomen lever je geen tegenprestatie.", True), ("Winst uit je eigen bedrijf is inkomen uit bezit.", False)],
         ["Huur krijg je omdat je iets bezit: inkomen uit bezit.", "Winst is een beloning voor je werk: inkomen uit arbeid."])
    b.uitleg("binkomen", 3, "Drie soorten inkomen", "Mevrouw Bakker werkt als verpleegkundige, verhuurt een kamer aan een student en krijgt kinderbijslag. Leg uit welke drie soorten inkomen zij heeft.", "Uitleg",
             "Haar loon als verpleegkundige is inkomen uit arbeid: een beloning voor werk. De huur van de kamer is inkomen uit bezit: ze krijgt het omdat ze de kamer bezit. De kinderbijslag is een overdrachtsinkomen: ze levert er geen tegenprestatie voor.",
             ["loon: inkomen uit arbeid", "huur van de kamer: inkomen uit bezit", "kinderbijslag: overdrachtsinkomen, zonder tegenprestatie"])

    keuzes(b, "buitg", 1, "Welke uitgave?", "Kies bij elke uitgave de juiste soort.", ["Dagelijkse uitgave", "Vaste last", "Incidentele uitgave"], [
        ("Elke dag een broodje in de kantine", 0), ("Het abonnement op je telefoon", 1), ("Een nieuwe fiets, omdat je oude fiets gestolen is", 2),
        ("Shampoo en tandpasta", 0), ("De energierekening", 1), ("De reparatie van de auto", 2)],
        ["Dagelijks: steeds opnieuw, je kiest deels zelf. Vaste last: op een vast moment, vaak automatisch. Incidenteel: af en toe, vaak een groot bedrag."])
    b.gf("buitg", 2, [("Vaste lasten worden vaak automatisch afgeschreven.", True), ("Een vakantie is een dagelijkse uitgave.", False),
                      ("Bij dagelijkse uitgaven kun je deels zelf kiezen hoeveel je uitgeeft.", True), ("Incidentele uitgaven zijn meestal kleine bedragen.", False)],
         ["Een vakantie heb je af en toe: een incidentele uitgave.", "Incidentele uitgaven zijn vaak grote bedragen."])
    b.uitleg("buitg", 3, "Bezuinigen", "Familie Öztürk moet €100 per maand minder uitgeven. Leg uit waarom ze op korte termijn beter kunnen besparen op dagelijkse uitgaven dan op vaste lasten. Geef een voorbeeld.", "Uitleg",
             "Vaste lasten, zoals de huur of een abonnement, liggen vast en kun je op korte termijn moeilijk veranderen. Bij dagelijkse uitgaven kies je deels zelf, bijvoorbeeld goedkopere boodschappen kopen.",
             ["vaste lasten liggen vast, daar heb je op korte termijn weinig invloed op", "bij dagelijkse uitgaven kies je zelf, met een juist voorbeeld"])

    reken(b, "bmaand", 1, "De krantenwijk", "Daan verdient €36,00 per week met zijn krantenwijk.",
          [("Bereken hoeveel Daan per maand verdient.", D(36) * 52 / 12, "Per maand", "€", "(weekbedrag × 52) : 12 = (36 × 52) : 12 = €156,00")])
    reken(b, "bmaand", 1, "Een tablet", "Je wilt over 8 maanden een tablet van €320,00 kopen. Je hebt al €80,00 gespaard.",
          [("Bereken hoeveel je per maand moet reserveren.", D(30), "Per maand", "€", "(benodigd bedrag − al gespaard) : aantal maanden = (320 − 80) : 8 = €30,00")])
    assert D(78) * 12 / 52 == 18 and D(45) * 52 / 12 == 195
    reken(b, "bmaand", 2, "Mees rekent om", "Mees betaalt €78,00 per maand voor zijn sportabonnement en zijn telefoon samen. Hij verdient €45,00 per week.",
          [("Bereken hoeveel Mees per week kwijt is aan zijn abonnement en telefoon.", D(18), "Per week", "€", "(maandbedrag × 12) : 52 = (78 × 12) : 52 = €18,00"),
           ("Bereken hoeveel Mees per maand verdient.", D(195), "Per maand", "€", "(45 × 52) : 12 = €195,00"),
           ("Bereken hoeveel Mees per maand overhoudt.", D(117), "Over", "€", "195 − 78 = €117,00")])
    ml = D(55) * 52 / 12
    reken(b, "bmaand", 3, "Sparen voor een rijbewijs", "Ilse wil over anderhalf jaar haar rijbewijs halen. Dat kost €2.400,00. Ze heeft al €600,00 gespaard. Ze verdient €55,00 per week.",
          [("Bereken hoeveel Ilse per maand moet reserveren.", D(100), "Reserveren", "€", "anderhalf jaar = 18 maanden. (2.400 − 600) : 18 = €100,00"),
           ("Bereken hoeveel Ilse per maand verdient.", rnd(ml), "Per maand", "€", "(55 × 52) : 12 = €238,33"),
           ("Bereken hoeveel procent van haar maandloon ze reserveert. Rond af op één decimaal.", rnd(100 / ml * 100, 1), "Percentage", "%", "(100 : 238,33) × 100 = 42,0%")])


def p14(b):
    b.gf("bkoop", 2, [("Het prijspeil is de gemiddelde hoogte van alle prijzen.", True), ("Bij deflatie dalen de prijzen gemiddeld.", True),
                      ("Blijft je loon gelijk en stijgen de prijzen, dan stijgt je koopkracht.", False), ("Je koopkracht hangt alleen af van je inkomen.", False)],
         ["Stijgen de prijzen en blijft je loon gelijk, dan kun je minder kopen: je koopkracht daalt.", "Koopkracht hangt af van je inkomen en van de prijzen."])
    b.uitleg("bkoop", 3, "Even hard omhoog", "Het loon van Fatima stijgt met 2%. De prijzen stijgen ook met 2%. Leg uit wat er met haar koopkracht gebeurt.", "Uitleg",
             "Haar koopkracht blijft gelijk. Haar loon stijgt even hard als de prijzen, dus ze kan evenveel kopen als eerst.",
             ["de koopkracht blijft gelijk", "het loon stijgt even hard als de prijzen, dus ze kan evenveel kopen"])
    b.uitleg("bkoop", 3, "Dalende prijzen", "Leg uit wat er bij deflatie gebeurt met de koopkracht van iemand van wie het loon gelijk blijft.", "Uitleg",
             "Bij deflatie dalen de prijzen gemiddeld. Met hetzelfde loon kun je dan meer kopen, dus de koopkracht stijgt.",
             ["deflatie: de prijzen dalen gemiddeld", "met hetzelfde loon kun je meer kopen: de koopkracht stijgt"])

    reken(b, "bindex", 1, "Een zak chips", "Een zak chips kostte in het basisjaar €1,60. Nu kost hij €1,84.",
          [("Bereken het indexcijfer van nu.", rnd(D("1.84") / D("1.60") * 100, 1), "Indexcijfer", "", "(nieuw getal : getal basisjaar) × 100 = (1,84 : 1,60) × 100 = 115"),
           ("Met hoeveel procent is de prijs gestegen sinds het basisjaar?", D(15), "Stijging", "%", "115 − 100 = 15%")])
    reken(b, "bindex", 2, "Een streamingdienst", "Een abonnement op een streamingdienst kostte in het basisjaar €12,00 per maand. Het indexcijfer is nu 112,5.",
          [("Bereken de prijs van nu.", D("13.50"), "Prijs nu", "€", "(indexcijfer : 100) × bedrag basisjaar = (112,5 : 100) × 12 = €13,50"),
           ("Een jaar later is het indexcijfer 118. Bereken de prijs dan.", D("14.16"), "Een jaar later", "€", "(118 : 100) × 12 = €14,16")])
    tab = [["Jaar", "Prijs van een broodje"], ["2020 (basisjaar)", "€2,50"], ["2022", "€2,80"], ["2024", "€3,10"]]
    reken(b, "bindex", 3, "Het broodje in de kantine", "De tabel laat de prijs van een broodje in de schoolkantine zien. 2020 is het basisjaar.",
          [("Bereken het indexcijfer van 2022.", D(112), "Indexcijfer 2022", "", "(2,80 : 2,50) × 100 = 112"),
           ("Bereken het indexcijfer van 2024.", D(124), "Indexcijfer 2024", "", "(3,10 : 2,50) × 100 = 124"),
           ("Bereken met hoeveel procent de prijs steeg van 2022 naar 2024. Rond af op één decimaal.", rnd(D("0.30") / D("2.80") * 100, 1), "2022 naar 2024", "%", "(3,10 − 2,80) : 2,80 × 100 = 10,7%. Dus niet 124 − 112 = 12%.")], tabel=tab)

    reken(b, "bpct", 1, "Meer zakgeld", "Je zakgeld gaat van €20,00 naar €25,00 per maand.",
          [("Bereken met hoeveel procent je zakgeld stijgt.", D(25), "Stijging", "%", "(nieuw − oud) : oud × 100 = (25 − 20) : 20 × 100 = 25%")])
    reken(b, "bpct", 2, "Duurder en goedkoper", "Een spelcomputer kostte €480,00 en kost nu €408,00. Een game kostte €60,00 en kost nu €66,00.",
          [("Bereken de procentuele verandering van de prijs van de spelcomputer. Typ een min-teken bij een daling.", D(-15), "Spelcomputer", "%", "(408 − 480) : 480 × 100 = −15%"),
           ("Bereken de procentuele verandering van de prijs van de game.", D(10), "Game", "%", "(66 − 60) : 60 × 100 = 10%")])
    reken(b, "bpct", 3, "Loon en broodjes", "Het uurloon van Sem gaat van €12,50 naar €13,00. Het broodje in de kantine gaat in dezelfde tijd van €2,40 naar €2,58.",
          [("Bereken met hoeveel procent het uurloon van Sem stijgt.", D(4), "Uurloon", "%", "(13,00 − 12,50) : 12,50 × 100 = 4%"),
           ("Bereken met hoeveel procent de prijs van het broodje stijgt.", D("7.5"), "Broodje", "%", "(2,58 − 2,40) : 2,40 × 100 = 7,5%"),
           ("Een jaar later gaat het broodje van €2,58 naar €2,70. Bereken de stijging in procenten. Rond af op één decimaal.", rnd(D("0.12") / D("2.58") * 100, 1), "Een jaar later", "%", "(2,70 − 2,58) : 2,58 × 100 = 4,7%")])


maak("j3h1", "1", "Hoe welvarend ben jij?", PARS, ONDERWERPEN, vul)
