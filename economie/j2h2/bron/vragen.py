# Vragenbank hoofdstuk 2 "Jij en je geld" (2 mavo) voor de toets op maat. De oefentoetsen van 1, 2 en 3 sterren heeft dit hoofdstuk al (de Word-toetsen van de docent).
# Draai: python3 -I economie/j2h2/bron/vragen.py, daarna bouw-toets.py j2h2.
# Inhoud: de begrippen, leerdoelen, quizvragen en formules van de lesapp (apps/jaar-2_mavo_hoofdstuk-2.html). Nieuw geschreven, andere situaties en getallen dan de zes oefentoetsen.
# De onderwerpen beginnen met "f": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="2.1", t="Jouw inkomen en uitgaven"), dict(id="2.2", t="Met geld kun je meer"), dict(id="2.3", t="Geld te kort?"), dict(id="2.4", t="Voor alle zekerheid")]
ONDERWERPEN = [
 dict(id="finkomen", par="2.1", t="Soorten inkomen", tip="Inkomen: het geld dat je als persoon of gezin ontvangt. Loon: als je in dienst bent bij een bedrijf. Winst: het inkomen van iemand met een eigen bedrijf. Uitkering: van de overheid, bijvoorbeeld WW als je werkloos bent, bijstand of kinderbijslag. Een bijbaantje mag vanaf 14 jaar."),
 dict(id="fuitgaven", par="2.1", t="Soorten uitgaven", tip="Vaste lasten: met een vaste regelmaat, zoals huur, een abonnement of contributie; hierop bespaar je moeilijk. Huishoudelijke uitgaven: dagelijks, zoals boodschappen, verzorging, uitgaan en cadeautjes; je bepaalt zelf hoeveel. Incidentele uitgaven: meestal groot en af en toe, zoals kleding, een nieuw apparaat of een vakantie."),
 dict(id="fbegroting", par="2.1", rek=True, t="Budget, begroting en saldo", tip="Budget: het bedrag dat je kunt uitgeven. Begroting: een overzicht van je verwachte inkomsten en uitgaven. Inkomsten − uitgaven: positief is een overschot, negatief een tekort. Nieuw saldo = oud saldo + bij − af."),
 dict(id="fomreken", par="2.1", rek=True, t="Van week naar maand rekenen", tip="Weekbedrag → maandbedrag: × 52 : 12. Maandbedrag → weekbedrag: × 12 : 52. Niet × 4: een maand is iets langer dan vier weken."),
 dict(id="ffunctie", par="2.2", t="Geldfuncties", tip="Ruilmiddel: je gebruikt geld om iets te kopen. Spaarmiddel: je bewaart geld om het later uit te geven. Rekenmiddel: je geeft de waarde van iets aan in geld, zodat je kunt vergelijken."),
 dict(id="fsparen", par="2.2", t="Sparen en spaarmotieven", tip="Sparen: nu een deel van je geld niet uitgeven, maar bewaren voor later. Spaarmotieven: sparen voor een doel, uit voorzorg en voor de rente. In een spaarpot krijg je geen rente. Vertrouwen in je bank: je wilt je geld terugkrijgen als je het nodig hebt."),
 dict(id="frente", par="2.2", rek=True, t="Rente bij sparen", tip="Rente: een vergoeding van de bank voor je spaargeld, in procenten per jaar. De bank kan jouw spaargeld uitlenen en verdient daaraan. Rentebedrag per jaar = rentepercentage : 100 × spaarbedrag."),
 dict(id="fpct", par="2.3", rek=True, t="Rekenen met procenten", tip="Hoeveel procent is het: deel : geheel × 100, afgerond op één decimaal. Een percentage van een bedrag: (percentage : 100) × totaal. Verandering in procenten: (nieuw − oud) : oud × 100."),
 dict(id="flenen", par="2.3", t="Lenen en de maandtermijn", tip="Lenen: geld gebruiken dat van een ander is. Bij een bank kan dat vanaf 18 jaar; de bank kijkt of je genoeg inkomen hebt. Bedenk altijd of je op tijd kunt terugbetalen. Een maandtermijn bestaat uit aflossing (terugbetalen) en rente (vergoeding voor de bank). Lenen van je ouders is meestal het goedkoopst."),
 dict(id="flening", par="2.3", rek=True, t="De kosten van een lening", tip="Totaal terugbetaald = maandtermijn × aantal maanden. Kosten van de lening = totaal terugbetaald − geleend bedrag. De kosten bestaan vooral uit rente. Hoe langer je over het terugbetalen doet, hoe hoger de kosten."),
 dict(id="fverzek", par="2.4", t="Verzekeren en risico", tip="Een verzekeraar betaalt de financiële gevolgen van schade. Risico: de kans dat je schade hebt. Of je iets verzekert hangt af van het risico, de hoogte van het bedrag en of je de schade zelf kunt betalen. Veel verzekerden betalen premie, maar weinig mensen hebben schade."),
 dict(id="fsoort", par="2.4", t="Verplichte en vrijwillige verzekeringen", tip="Verplicht: de zorgverzekering en de WA-verzekering voor een brommer, scooter of auto. WA vergoedt de schade die jij met je voertuig een ander toebrengt. Vrijwillig: bijvoorbeeld een fiets-, reis- of inboedelverzekering. Inboedel: schade aan spullen in huis door brand of diefstal."),
 dict(id="fbegrip", par="2.4", t="Premie, polis en eigen risico", tip="Verzekeraar: het bedrijf. Verzekerde: wie de verzekering afsluit. Premie: wat je betaalt voor de verzekering. Polis: het bewijs dat je verzekerd bent. Polisvoorwaarden: waar je wel of geen recht op hebt. Eigen risico: het deel van de schade dat je zelf betaalt; hoger eigen risico = lagere premie."),
 dict(id="fschade", par="2.4", rek=True, t="Schadevergoeding en premie uitrekenen", tip="Schadevergoeding = schade − eigen risico. Premie per jaar = premie per maand × 12."),
]


def vul(b):
    quiz(b, "j2h2", [
        "finkomen", "finkomen", "finkomen", "finkomen", "finkomen", "finkomen", "finkomen", "finkomen", "fbegroting", "fuitgaven",          # 0-9
        "fuitgaven", "fuitgaven", "fuitgaven", "fuitgaven", "fuitgaven:2", "fuitgaven:2", "fbegroting", "fbegroting", "fomreken", "fomreken",  # 10-19
        "fomreken", "fomreken:2", "fomreken:2", "fomreken:2", "fomreken:2", "fbegroting:2", "fbegroting", "fpct:2", "fpct", "fbegroting:2",   # 20-29
        "ffunctie", "ffunctie", "ffunctie", "ffunctie", "ffunctie:2", "fsparen", "fsparen", "fsparen", "fsparen", "fsparen",                 # 30-39
        "frente", "frente:2", "fsparen", "fsparen:2", "frente", "frente", "frente:2", "frente", "frente:2", "frente:2",                       # 40-49
        "frente:2", "frente:2", "frente", "frente", "frente:2", "frente", "fpct:2", "fpct", "frente:2", "flenen",                             # 50-59
        "flenen", "flenen", "flenen", "flenen", "flenen", "flenen", "flenen", "flenen", "flening", "flening",                                # 60-69
        "flenen", "flening", "flening:2", "flening:2", "flening:2", "fpct:2", "fpct", "fpct:2", "fpct:2", "fpct",                            # 70-79
        "fpct:2", "flening:2", "flening:2", "flening:2", "flening", "flenen", "fverzek", "fverzek", "fverzek", "fverzek",                     # 80-89
        "fsoort", "fsoort", "fsoort", "fsoort", "fsoort", "fbegrip", "fbegrip", "fbegrip", "fbegrip", "fbegrip",                             # 90-99
        "fbegrip", "fbegrip:2", "fverzek:2", "fschade", "fschade:2", "fschade:2", "fschade", "fschade", "fverzek:2", "fschade",              # 100-109
        "fverzek:2", "fsoort:2", "fbegrip:2"], app="jaar-2_mavo_hoofdstuk-2.html")                                                            # 110-112
    p21(b)
    p22(b)
    p23(b)
    p24(b)


def p21(b):
    b.gf("finkomen", 1, [("Kinderbijslag is een uitkering.", True), ("Iemand met een eigen kapperszaak krijgt loon.", False), ("Een uitkering krijg je van de overheid.", True)],
         ["Iemand met een eigen bedrijf heeft winst."])
    keuzes(b, "finkomen", 2, "Welk inkomen?", "Welke soort inkomen is het?", ["Loon", "Winst", "Uitkering"], [
        ("Sophie werkt bij een tuincentrum.", 0), ("Een loodgieter heeft een eigen bedrijf.", 1), ("Iemand is werkloos en krijgt WW.", 2),
        ("Een verpleegkundige werkt in een ziekenhuis.", 0), ("De eigenaar van een snackbar verdient aan zijn zaak.", 1), ("Iemand zonder werk en zonder ander inkomen krijgt bijstand.", 2)],
        ["Loon: in dienst bij een bedrijf. Winst: met een eigen bedrijf. Uitkering: van de overheid."])
    b.uitleg("finkomen", 3, "Het werk van Ricardo", "Ricardo werkte in een fabriek. De fabriek sluit en hij wordt werkloos. Een jaar later begint hij een eigen fietsenwinkel. Leg uit welke soort inkomen Ricardo in elke periode heeft.", "Uitleg",
             "In de fabriek kreeg hij loon: hij was in dienst bij een bedrijf. Toen hij werkloos was, kreeg hij een uitkering van de overheid (WW). Met zijn eigen fietsenwinkel heeft hij winst: het inkomen van iemand met een eigen bedrijf.",
             ["fabriek: loon; werkloos: een uitkering (WW) van de overheid", "eigen fietsenwinkel: winst"])

    keuzes(b, "fuitgaven", 2, "Welke soort uitgave?", "Welke soort uitgave is het?", ["Vaste lasten", "Huishoudelijke uitgaven", "Incidentele uitgaven"], [
        ("Het abonnement van een streamingdienst", 0), ("Shampoo en tandpasta", 1), ("Een vakantie naar Frankrijk", 2),
        ("De contributie van de muziekschool", 0), ("Een cadeautje voor een vriend", 1), ("Een nieuwe fiets", 2)],
        ["Vaste lasten: met een vaste regelmaat. Huishoudelijk: dagelijkse uitgaven. Incidenteel: groot en af en toe."])
    b.uitleg("fuitgaven", 3, "Besparen", "De familie Peters wil elke maand geld besparen. Moeder zegt: 'We doen goedkoper boodschappen en gaan minder uit eten.' Vader zegt: 'We gaan besparen op de huur.' Leg met de soorten uitgaven uit wie het makkelijkst kan besparen.", "Uitleg",
             "De huur is een vaste last: die betaal je met een vaste regelmaat en daarop kun je moeilijk besparen. Boodschappen en uit eten gaan zijn huishoudelijke uitgaven: daarbij bepaal je zelf hoeveel je uitgeeft. Moeder kan dus het makkelijkst besparen.",
             ["huur: vaste last, daarop bespaar je moeilijk", "boodschappen en uit eten: huishoudelijke uitgaven, je bepaalt zelf hoeveel; moeder heeft gelijk"])

    reken(b, "fbegroting", 1, "Overschot of tekort?", "Jens heeft deze maand €165 inkomsten en €189,50 uitgaven.",
          [("Bereken inkomsten − uitgaven. Typ een min-teken als de uitkomst negatief is.", D("-24.50"), "Verschil", "€", "165 − 189,50 = −€24,50: Jens heeft een tekort.")])
    tab = [["Inkomsten per maand", "", "Uitgaven per maand", ""], ["Zakgeld", "€40,00", "Telefoon", "€12,50"], ["Bijbaan", "€132,60", "Sportclub", "€18,75"],
           ["", "", "Kleding", "€45,00"], ["", "", "Uitgaan", "€35,00"]]
    reken(b, "fbegroting", 2, "De begroting van Sofie", "Sofie maakt een begroting voor de komende maand.",
          [("Bereken het totaal van de inkomsten.", D("172.60"), "Inkomsten", "€", "40,00 + 132,60 = €172,60"),
           ("Bereken het totaal van de uitgaven.", D("111.25"), "Uitgaven", "€", "12,50 + 18,75 + 45,00 + 35,00 = €111,25"),
           ("Bereken het overschot.", D("61.35"), "Overschot", "€", "172,60 − 111,25 = €61,35")], tabel=tab)
    tab = [["Inkomsten", "", "Uitgaven", ""], ["Bijbaan", "€48 per week", "Telefoon", "€15 per maand"], ["Zakgeld", "€25 per maand", "Sportclub", "€22,50 per maand"], ["", "", "Snacks", "€6 per week"]]
    reken(b, "fbegroting", 3, "De begroting van Teun", "Teun maakt een begroting per maand. Sommige bedragen zijn per week. Alles gaat via zijn bankrekening.",
          [("Hoeveel verdient Teun per maand met zijn bijbaan?", D(208), "Bijbaan", "€", "48 × 52 : 12 = €208,00"),
           ("Hoeveel geeft hij per maand uit aan snacks?", D(26), "Snacks", "€", "6 × 52 : 12 = €26,00"),
           ("Bereken inkomsten − uitgaven per maand.", D("169.50"), "Overschot", "€", "(208 + 25) − (15 + 22,50 + 26) = 233 − 63,50 = €169,50"),
           ("Aan het begin van de maand stond er €37,80 op zijn rekening. Bereken het saldo aan het eind van de maand.", D("207.30"), "Saldo", "€", "37,80 + 169,50 = €207,30")], tabel=tab)

    reken(b, "fomreken", 1, "Zakgeld", "Je krijgt €12,50 zakgeld per week.",
          [("Hoeveel is dat per maand?", rnd(D("12.5") * 52 / 12, 2), "Per maand", "€", "12,50 × 52 : 12 = €54,17")])
    reken(b, "fomreken", 2, "Week, maand en jaar", "Een jaar heeft 52 weken en 12 maanden.",
          [("Je sportschool kost €29,90 per maand. Hoeveel is dat per week?", D("6.90"), "Per week", "€", "29,90 × 12 : 52 = €6,90"),
           ("Je verdient €54 per week. Hoeveel is dat per jaar?", D(2808), "Per jaar", "€", "54 × 52 = €2.808,00")])
    reken(b, "fomreken", 3, "Het geld van Kim", "Kim krijgt €15 zakgeld per week. Ze verdient €176 per maand met oppassen. Van haar oma krijgt ze €120 per jaar.",
          [("Hoeveel zakgeld krijgt Kim per maand?", D(65), "Zakgeld", "€", "15 × 52 : 12 = €65,00"),
           ("Hoeveel krijgt ze per maand van haar oma?", D(10), "Oma", "€", "120 : 12 = €10,00"),
           ("Hoeveel krijgt Kim in totaal per maand?", D(251), "Totaal", "€", "65 + 176 + 10 = €251,00"),
           ("Hoeveel is dat per week?", rnd(D(251) * 12 / 52, 2), "Per week", "€", "251 × 12 : 52 = €57,92")])


def p22(b):
    keuzes(b, "ffunctie", 1, "Welke geldfunctie?", "Welke geldfunctie zie je?", ["Ruilmiddel", "Spaarmiddel", "Rekenmiddel"], [
        ("Je koopt een treinkaartje.", 0), ("Je zet je vakantiegeld op je spaarrekening.", 1), ("Je ziet dat een pizza bij de ene zaak €2 goedkoper is.", 2),
        ("Je betaalt een nieuwe band bij de fietsenmaker.", 0), ("Je bewaart €50 in een la voor later.", 1), ("Je rekent uit hoeveel twee pizza's samen kosten.", 2)],
        ["Ruilmiddel: kopen. Spaarmiddel: bewaren voor later. Rekenmiddel: de waarde in geld aangeven en vergelijken."])
    b.uitleg("ffunctie", 3, "Een nieuwe fiets", "Isa vergelijkt drie fietsen op prijs. Ze spaart een halfjaar voor de goedkoopste en betaalt die dan in de winkel. Leg uit welke drie geldfuncties je hier ziet.", "Uitleg",
             "Rekenmiddel: Isa vergelijkt de fietsen op prijs. Spaarmiddel: ze bewaart een halfjaar geld om het later uit te geven. Ruilmiddel: ze betaalt de fiets in de winkel.",
             ["rekenmiddel: prijzen vergelijken", "spaarmiddel: geld bewaren voor later; ruilmiddel: de fiets betalen"])

    keuzes(b, "fsparen", 2, "Waarom sparen ze?", "Welk spaarmotief is het?", ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor de rente"], [
        ("Noah spaart voor zijn rijbewijs.", 0), ("Fleur houdt €200 achter de hand voor als haar fiets kapotgaat.", 1), ("Opa zet zijn geld op de rekening met de hoogste rente.", 2),
        ("Kim spaart voor een schoolreis naar Londen.", 0), ("Je ouders sparen voor als de wasmachine onverwacht kapotgaat.", 1), ("Lars laat zijn geld op de bank staan, zodat er elk jaar geld bij komt.", 2)],
        ["Doel: voor iets wat je wilt kopen. Voorzorg: voor als er iets onverwachts gebeurt. Rente: omdat je er geld bij krijgt."])
    b.uitleg("fsparen", 3, "Een onbekende bank", "Een bank waar je nog nooit van hebt gehoord, belooft heel veel rente. Leg uit waarom een bank jou rente geeft over je spaargeld. Leg ook uit waarom het belangrijk is dat je de bank vertrouwt.", "Uitleg",
             "De bank kan jouw spaargeld uitlenen aan anderen en verdient daaraan. Daarom geeft de bank jou rente: een vergoeding voor je spaargeld. Je moet de bank vertrouwen, want je wilt zeker weten dat je je geld terugkrijgt als je het nodig hebt.",
             ["de bank leent jouw spaargeld uit aan anderen en verdient daaraan; jij krijgt een vergoeding", "vertrouwen: je wilt je geld terugkrijgen als je het nodig hebt"])

    reken(b, "frente", 1, "Rente", "Je hebt €750 op je spaarrekening. De bank geeft 1,2% rente per jaar.",
          [("Hoeveel rente krijg je na een jaar?", D(9), "Rente", "€", "1,2 : 100 × 750 = €9,00")])
    reken(b, "frente", 2, "Het spaargeld van Mees", "Mees heeft €1.840 op zijn spaarrekening. De bank geeft 1,35% rente per jaar.",
          [("Hoeveel rente krijgt Mees na een jaar?", D("24.84"), "Rente", "€", "1,35 : 100 × 1.840 = €24,84"),
           ("Hoeveel staat er dan op zijn rekening?", D("1864.84"), "Na een jaar", "€", "1.840 + 24,84 = €1.864,84"),
           ("Zijn zus heeft hetzelfde bedrag, maar haar geld staat maar een half jaar op de rekening. Hoeveel rente krijgt zij?", D("12.42"), "Half jaar", "€", "24,84 : 2 = €12,42")])
    reken(b, "frente", 3, "€30 rente", "Ayla wil elk jaar €30 rente krijgen. De bank geeft 1,5% rente per jaar.",
          [("Hoeveel geld moet Ayla op haar spaarrekening hebben?", D(2000), "Nodig", "€", "1,5% is €30, dus 1% is €20 en 100% is €2.000. Controle: 1,5 : 100 × 2.000 = €30"),
           ("Ayla heeft nu €1.200. Hoeveel rente krijgt ze daarover per jaar?", D(18), "Nu", "€", "1,5 : 100 × 1.200 = €18,00"),
           ("Hoeveel procent rente zou ze moeten krijgen om met €1.200 toch €30 rente te krijgen?", D("2.5"), "Rente nodig", "%", "deel : geheel × 100 = 30 : 1.200 × 100 = 2,5%")])


def p23(b):
    reken(b, "fpct", 1, "Het team", "In een team van 20 spelers zijn er 7 meisjes.",
          [("Hoeveel procent van het team is meisje?", D(35), "Meisjes", "%", "deel : geheel × 100 = 7 : 20 × 100 = 35%")])
    reken(b, "fpct", 2, "Procenten", "Rond procenten af op één decimaal.",
          [("Een fiets kostte €450 en kost nu €486. Met hoeveel procent is de prijs gestegen?", D(8), "Stijging", "%", "(486 − 450) : 450 × 100 = 8%"),
           ("Hoeveel is 15% van €84?", D("12.60"), "15%", "€", "(15 : 100) × 84 = €12,60")])
    reken(b, "fpct", 3, "Zakgeld in de klas", "In klas 2C zitten 27 leerlingen. 18 van hen krijgen zakgeld. Van die 18 leerlingen sparen er 6 iets van hun zakgeld. Rond af op één decimaal.",
          [("Hoeveel procent van de klas krijgt zakgeld?", D("66.7"), "Zakgeld", "%", "18 : 27 × 100 = 66,7%"),
           ("Hoeveel procent van de leerlingen met zakgeld spaart?", D("33.3"), "Van de 18", "%", "6 : 18 × 100 = 33,3%. Het geheel is hier 18, niet 27."),
           ("Hoeveel procent van de hele klas spaart van zijn zakgeld?", D("22.2"), "Van de klas", "%", "6 : 27 × 100 = 22,2%")])

    b.gf("flenen", 1, [("Bij een bank kun je geld lenen vanaf 18 jaar.", True), ("Voordat je mag lenen, kijkt een bank of je genoeg inkomen hebt.", True),
                       ("Lenen bij je ouders is meestal duurder dan lenen bij een bank.", False)],
         ["Geld lenen van je ouders is meestal het goedkoopst: je betaalt dan vaak alleen het geleende bedrag terug."])
    keuzes(b, "flenen", 2, "Aflossing of rente?", "Gaat het over aflossing of over rente?", ["Aflossing", "Rente"], [
        ("Je betaalt een deel van het geleende bedrag terug.", 0), ("De vergoeding die de bank krijgt voor het gebruik van haar geld.", 1), ("Hierdoor betaal je in totaal meer terug dan je hebt geleend.", 1),
        ("Na de laatste termijn heb je het hele geleende bedrag terugbetaald.", 0), ("Hieraan verdient de bank.", 1), ("Hierdoor wordt je schuld elke maand kleiner.", 0)],
        ["Aflossing: het geleende geld terugbetalen. Rente: de vergoeding voor de bank."])
    b.uitleg("flenen", 3, "Een scooter op afbetaling", "Robin (18) wil €2.000 lenen bij een bank voor een scooter. Hij heeft een bijbaan. Leg uit wat Robin moet bedenken voordat hij leent en waar de bank naar kijkt. Leg ook uit uit welke twee delen zijn maandtermijn bestaat.", "Uitleg",
             "Robin moet bedenken of hij het geld later op tijd kan terugbetalen. De bank kijkt of hij genoeg inkomen heeft. Zijn maandtermijn bestaat uit aflossing (een deel van het geleende geld terugbetalen) en rente (de vergoeding voor de bank).",
             ["Robin: kan hij op tijd terugbetalen; de bank: heeft hij genoeg inkomen", "maandtermijn = aflossing + rente"])

    reken(b, "flening", 1, "Een kleine lening", "Je leent €1.200 en betaalt 12 maanden lang €104,50 per maand.",
          [("Hoeveel betaal je in totaal terug?", D(1254), "Totaal", "€", "maandtermijn × aantal maanden = 104,50 × 12 = €1.254,00"),
           ("Wat zijn de kosten van de lening?", D(54), "Kosten", "€", "1.254 − 1.200 = €54,00")])
    assert 24 * D("181.40") == D("4353.60") and 36 * D("125.10") == D("4503.60")
    reken(b, "flening", 2, "Sneller aflossen", "Sam leent €4.000. Hij kan kiezen: 24 maanden lang €181,40 per maand, of 36 maanden lang €125,10 per maand.",
          [("Wat zijn de kosten bij 24 maanden?", D("353.60"), "24 maanden", "€", "24 × 181,40 = 4.353,60; 4.353,60 − 4.000 = €353,60"),
           ("Wat zijn de kosten bij 36 maanden?", D("503.60"), "36 maanden", "€", "36 × 125,10 = 4.503,60; 4.503,60 − 4.000 = €503,60"),
           ("Hoeveel bespaart Sam als hij in 24 maanden terugbetaalt?", D(150), "Besparing", "€", "503,60 − 353,60 = €150,00")])
    assert 48 * D("189.90") == D("9115.20")
    reken(b, "flening", 3, "Een auto", "Esra leent €8.000 voor een auto. Ze betaalt 48 maanden lang €189,90 per maand.",
          [("Hoeveel betaalt Esra in totaal terug?", D("9115.20"), "Totaal", "€", "48 × 189,90 = €9.115,20"),
           ("Wat zijn de kosten van de lening?", D("1115.20"), "Kosten", "€", "9.115,20 − 8.000 = €1.115,20"),
           ("Hoeveel procent van het geleende bedrag zijn de kosten? Rond af op één decimaal.", D("13.9"), "Kosten in %", "%", "1.115,20 : 8.000 × 100 = 13,9%"),
           ("Hoeveel kost de lening gemiddeld per maand?", rnd(D("1115.20") / 48, 2), "Per maand", "€", "1.115,20 : 48 = €23,23")])


def p24(b):
    b.gf("fverzek", 1, [("De verzekeraar betaalt de financiële gevolgen van schade.", True), ("Risico is de kans dat je schade hebt.", True),
                        ("Een verzekeraar kan alle schades betalen, omdat bijna iedereen elk jaar schade heeft.", False)],
         ["Veel verzekerden betalen premie, terwijl maar weinig mensen schade hebben."])
    keuzes(b, "fverzek", 2, "Verzekeren of niet?", "Is het slim om dit te verzekeren?", ["Slim om te verzekeren", "Niet slim om te verzekeren"], [
        ("Een nieuwe e-bike van €2.400 die je elke dag in de stad parkeert", 0), ("Een oude paraplu van €8", 1), ("Een dure laptop die je elke dag mee naar school neemt", 0),
        ("Een tandenborstel van €3", 1), ("Alle spullen in je huis, voor brand en diefstal", 0), ("Een pen van €2", 1)],
        ["Verzeker iets als het risico groot is, het om een hoog bedrag gaat en je de schade niet zelf kunt betalen."])
    b.uitleg("fverzek", 3, "300 gestolen fietsen", "Een verzekeraar heeft 10.000 klanten met een fietsverzekering. Ze betalen allemaal elke maand premie. Dit jaar worden er 300 fietsen gestolen. Leg uit hoe de verzekeraar al die schades kan betalen.", "Uitleg",
             "Veel verzekerden betalen premie, terwijl maar weinig mensen schade hebben. Hier betalen 10.000 klanten premie, maar maar 300 hebben schade. Met de premies van alle klanten samen kan de verzekeraar de schade betalen.",
             ["veel verzekerden betalen premie, weinig mensen hebben schade", "toegepast: 10.000 betalen premie, 300 hebben schade"])

    keuzes(b, "fsoort", 1, "Verplicht of vrijwillig?", "Is de verzekering verplicht of vrijwillig?", ["Verplicht", "Vrijwillig"], [
        ("De zorgverzekering van je moeder", 0), ("Een verzekering voor je telefoon", 1), ("De WA-verzekering voor de auto van je vader", 0),
        ("Een fietsverzekering", 1), ("Een reisverzekering voor een vakantie in Spanje", 1), ("De WA-verzekering voor een brommer", 0)],
        ["Verplicht: de zorgverzekering en de WA-verzekering voor een brommer, scooter of auto."])
    keuzes(b, "fsoort", 2, "Welke verzekering helpt?", "Welke verzekering betaalt de schade?", ["WA-verzekering", "Reisverzekering", "Inboedelverzekering"], [
        ("Je rijdt met je scooter tegen een geparkeerde auto.", 0), ("Je koffer wordt op het vliegveld van Rome gestolen.", 1), ("Door brand in de keuken zijn je meubels kapot.", 2),
        ("Met je brommer rijd je de spiegel van een auto eraf.", 0), ("Op vakantie in Italië raakt je tas kwijt.", 1), ("Bij een inbraak wordt jullie tv gestolen.", 2)],
        ["WA: schade die je met je voertuig een ander toebrengt. Reis: schade op vakantie. Inboedel: spullen in huis bij brand of diefstal."])
    b.uitleg("fsoort", 3, "Twee keer pech", "Sophie rijdt met haar scooter tegen de auto van de buurman: €900 schade. Een week later wordt haar fiets gestolen. Ze heeft alleen de verplichte verzekeringen. Leg uit welke schade wel wordt vergoed en welke niet.", "Uitleg",
             "De schade aan de auto van de buurman wordt vergoed door haar WA-verzekering: die vergoedt de schade die je met je voertuig een ander toebrengt, en voor een scooter is die verplicht. De gestolen fiets wordt niet vergoed: een fietsverzekering is vrijwillig en die heeft ze niet.",
             ["auto van de buurman: wel, via de verplichte WA-verzekering (schade die je een ander toebrengt)", "fiets: niet, een fietsverzekering is vrijwillig en die heeft ze niet"])

    keuzes(b, "fbegrip", 1, "Welk begrip?", "Bij welk begrip hoort het?", ["Premie", "Polis", "Eigen risico"], [
        ("Je betaalt elke maand €9 voor je telefoonverzekering.", 0), ("Het bewijs dat je een verzekering hebt afgesloten.", 1), ("Van de schade van €300 betaal je zelf €50.", 2),
        ("Het bedrag dat de verzekerde voor de verzekering betaalt.", 0), ("Hierop staan je gegevens, de soort verzekering en de premie.", 1), ("Het deel van de schade dat je zelf betaalt.", 2)],
        ["Premie: wat je betaalt. Polis: het bewijs. Eigen risico: wat je zelf van de schade betaalt."])
    b.gf("fbegrip", 2, [("Kies je een eigen risico van €250 in plaats van €0, dan betaal je minder premie.", True), ("In de polisvoorwaarden staat waar je wel of geen recht op hebt.", True),
                        ("De verzekerde is het bedrijf waar je een verzekering afsluit.", False), ("Een verzekering zonder eigen risico heeft een lagere premie.", False)],
         ["De verzekeraar is het bedrijf; de verzekerde is degene die de verzekering afsluit.", "Zonder eigen risico is de premie hoger."])
    b.uitleg("fbegrip", 3, "Telefoon kwijt", "Tom heeft een telefoonverzekering. Zijn telefoon raakt kwijt, maar de verzekeraar betaalt niets: bij deze verzekering is verlies niet verzekerd. Leg uit waar Tom dat had kunnen lezen. Leg ook uit wat het verschil is tussen de polis en de polisvoorwaarden.", "Uitleg",
             "In de polisvoorwaarden: daarin staat waar je wel of geen recht op hebt bij een verzekering. De polis is het bewijs dat je een verzekering hebt afgesloten, met je gegevens, de soort verzekering en de premie. De polisvoorwaarden zijn een bijlage bij de polis.",
             ["in de polisvoorwaarden staat waar je wel of geen recht op hebt", "polis: het bewijs dat je verzekerd bent (gegevens, soort verzekering, premie)"])

    reken(b, "fschade", 1, "Schadevergoeding", "Je hebt €260 schade. Je eigen risico is €50.",
          [("Hoeveel krijg je van de verzekeraar?", D(210), "Vergoeding", "€", "schade − eigen risico = 260 − 50 = €210,00")])
    reken(b, "fschade", 2, "Fiets gestolen", "Je betaalt €7,50 premie per maand voor je fietsverzekering. Je fiets van €680 wordt gestolen. Je eigen risico is €45.",
          [("Hoeveel premie betaal je per jaar?", D(90), "Premie", "€", "7,50 × 12 = €90,00"),
           ("Hoeveel krijg je van de verzekeraar?", D(635), "Vergoeding", "€", "680 − 45 = €635,00"),
           ("Hoeveel procent van de schade krijg je vergoed? Rond af op één decimaal.", D("93.4"), "Vergoed", "%", "635 : 680 × 100 = 93,4%")])
    reken(b, "fschade", 3, "Brand in de keuken", "Door brand in de keuken raken de magnetron (€289) en de keukentafel (€540) van Jesse beschadigd. Zijn inboedelverzekering heeft een eigen risico van €150. Hij betaalt €14,20 premie per maand.",
          [("Hoe groot is de schade?", D(829), "Schade", "€", "289 + 540 = €829,00"),
           ("Hoeveel krijgt Jesse van de verzekeraar?", D(679), "Vergoeding", "€", "829 − 150 = €679,00"),
           ("Hoeveel premie betaalt hij per jaar?", D("170.40"), "Premie", "€", "14,20 × 12 = €170,40"),
           ("Hoeveel heeft Jesse dit jaar in totaal zelf betaald aan premie en eigen risico?", D("320.40"), "Zelf betaald", "€", "170,40 + 150 = €320,40")])


maak("j2h2", "2", "Jij en je geld", PARS, ONDERWERPEN, vul, sterren=False)
