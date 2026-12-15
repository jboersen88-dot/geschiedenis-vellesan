# Vragenbank hoofdstuk 2 "Geld moet rollen" (4 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h2/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h2.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "g": zo kan een oefen-SE deze bank later naast die van H1 leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="2.1", t="Hoe geef jij je geld uit?"), dict(id="2.2", t="Ga je sparen of beleggen?"), dict(id="2.3", t="Wie leent, maakt schulden"), dict(id="2.4", t="Geld moet rollen!")]
ONDERWERPEN = [
 dict(id="guitgaven", par="2.1", t="Soorten uitgaven", tip="Dagelijkse uitgaven (boodschappen), vaste lasten (huur, abonnementen) en incidentele uitgaven (een wasmachine, een vakantie). Het Nibud geeft voorlichting over omgaan met geld."),
 dict(id="gbudget", par="2.1", rek=True, t="Budgetplan, tekort en overschot", tip="Een budgetplan (begroting) zet je verwachte inkomsten en uitgaven naast elkaar. Inkomsten − uitgaven: positief is een overschot, negatief een tekort."),
 dict(id="gweek", par="2.1", rek=True, t="Van week naar maand en terug", tip="Maandbedrag = (weekbedrag × 52) : 12. Weekbedrag = (maandbedrag × 12) : 52. Niet met 4 weken rekenen."),
 dict(id="greserve", par="2.1", rek=True, t="Reserveren", tip="Per maand opzij zetten = (benodigd bedrag − al gespaard) : aantal maanden."),
 dict(id="gmotief", par="2.2", t="Spaarmotieven, spaarrekening en spaardeposito", tip="Sparen voor een doel, uit voorzorg of voor de rente. Spaardeposito: je geld staat vast en de rente ligt vast. Spaarrekening: je kunt bij je geld, rente op rente."),
 dict(id="genkel", par="2.2", rek=True, t="Enkelvoudige rente", tip="Rente = (percentage : 100) × bedrag × aantal jaren. Het spaargeld zelf blijft gelijk."),
 dict(id="gsamen", par="2.2", rek=True, t="Samengestelde rente", tip="Eindbedrag = bedrag × groeifactor ^ aantal jaren. Je krijgt ook rente over de bijgeschreven rente."),
 dict(id="greeel", par="2.2", rek=True, t="Nominale en reële rente", tip="Reële rente = nominale rente − inflatie. Is de reële rente negatief, dan kun je met je spaargeld later minder kopen."),
 dict(id="gbeleg", par="2.2", t="Beleggen: aandelen, obligaties en dividend", tip="Beleggen: iets kopen waarvan je verwacht dat het meer waard wordt. Aandeel: een stukje van een bedrijf. Obligatie: geld uitlenen tegen een vaste rente. Voordeel: hoger rendement. Nadeel: risico."),
 dict(id="grend", par="2.2", rek=True, t="Het rendement van aandelen", tip="Koerswinst = verkoopkoers − aankoopkoers. Rendement = koerswinst + dividend; in procenten van je inleg."),
 dict(id="glenen", par="2.3", t="Leenmotieven en risico's van lenen", tip="Lenen bij een tijdelijk tekort, voor een dure aankoop die je niet wilt uitstellen, bij een onverwachte tegenvaller of voor een huis. Risico: extra kosten en schulden. Looptijd korter dan de levensduur van het product."),
 dict(id="gkrediet", par="2.3", rek=True, t="Kredietkosten berekenen", tip="Kredietkosten = (termijn × aantal termijnen) − krediet. In procenten: (kredietkosten : krediet) × 100."),
 dict(id="gvorm", par="2.3", t="Kredietvormen", tip="Persoonlijke lening (alles vast), doorlopend krediet (limiet, variabele rente), salariskrediet (rood staan), koop op afbetaling (meteen eigenaar), huurkoop (eigenaar na de laatste termijn), private lease (nooit eigenaar)."),
 dict(id="ghypo", par="2.3", t="Hypotheek en onderpand", tip="Een hypothecaire lening is voor de aankoop van een woning, meestal voor 30 jaar. Het huis is het onderpand: betaal je niet, dan mag de bank het verkopen."),
 dict(id="gfunctie", par="2.4", t="Geldfuncties, chartaal en giraal geld", tip="Ruilmiddel, spaarmiddel en rekenmiddel. Chartaal: munten en biljetten. Giraal: geld op een bankrekening."),
 dict(id="gsaldo", par="2.4", rek=True, t="Saldo, credit en debet", tip="Nieuw saldo = oud saldo + ontvangsten − betalingen. Credit: in de plus. Debet: in de min (rood staan, hoge rente)."),
 dict(id="gbank", par="2.4", t="Hoe banken werken", tip="Spaarders bieden geld aan, gezinnen en bedrijven vragen geld. Rente is de prijs van geld. De bank verdient aan het renteverschil."),
 dict(id="gecb", par="2.4", t="De ECB en de rente", tip="De ECB bepaalt de basisrente voor de eurolanden. Hoge inflatie: rente omhoog (minder lenen en besteden). Deflatie of weinig groei: rente omlaag."),
]


def vul(b):
    quiz(b, "j4h2", [
        "guitgaven", "guitgaven", "guitgaven", "guitgaven", "guitgaven", "gbudget", "gbudget", "gbudget", "gweek", "gweek",                    # 0-9
        "gweek", "gweek:2", "greserve", "greserve", "guitgaven:2", "gbudget:2", "gbudget", "gbudget", "gbudget", "guitgaven",                  # 10-19
        "guitgaven", "guitgaven:2", "guitgaven", "greserve:2", "greserve", "gweek", "gweek", "gbudget", "greserve", "gbudget:2",               # 20-29
        "greserve:2", "gbudget:3", "gbudget:2", "guitgaven:2", "gmotief", "gmotief", "gmotief", "gmotief:2", "genkel", "genkel",                # 30-39
        "gsamen", "gsamen", "gsamen", "gsamen:2", "gmotief", "gmotief", "greeel", "greeel", "greeel", "gbeleg",                                # 40-49
        "gbeleg", "gbeleg", "grend", "gbeleg", "gmotief:2", "genkel:2", "genkel:2", "gsamen:2", "genkel", "genkel",                            # 50-59
        "gsamen:2", "gsamen:3", "gsamen:2", "gsamen", "genkel", "gbeleg", "grend", "grend", "gbeleg", "greeel",                                # 60-69
        "greeel:2", "genkel", "genkel:2", "gsamen:2", "genkel:2", "gsamen:3", "greeel:2", "grend:3", "gbeleg:2", "glenen",                     # 70-79
        "gkrediet", "gkrediet", "gkrediet", "gkrediet", "glenen:2", "gvorm", "gvorm", "gvorm", "gvorm", "gvorm",                               # 80-89
        "gvorm", "gvorm:2", "ghypo", "ghypo", "ghypo", "glenen:2", "gkrediet:2", "gkrediet:2", "gkrediet:2", "gkrediet:2",                     # 90-99
        "gkrediet:3", "gkrediet:2", "gvorm:2", "gvorm:2", "gvorm", "gvorm:2", "ghypo", "ghypo:2", "glenen", "glenen",                          # 100-109
        "glenen", "gkrediet:2", "gkrediet:2", "gkrediet", "gvorm:2", "gvorm:2", "gvorm:2", "gfunctie", "gfunctie", "gfunctie",                 # 110-119
        "gfunctie", "gfunctie", "gfunctie", "gsaldo", "gsaldo", "gsaldo", "gbank", "gbank", "gbank", "gbank",                                  # 120-129
        "gecb", "gecb:2", "gecb:2", "gecb:2", "gbank:2", "gbank", "gsaldo:2", "gsaldo:2", "gsaldo", "gsaldo",                                  # 130-139
        "gfunctie", "gfunctie", "gfunctie", "gecb", "gecb", "gbank", "gecb", "gbank", "gsaldo:2", "gsaldo:2",                                  # 140-149
        "gsaldo:2", "gecb:2", "gecb:2", "gbank:2", "gfunctie:2"])                                                                              # 150-154
    p21(b)
    p22(b)
    p23(b)
    p24(b)


def wm(x):
    """weekbedrag naar maandbedrag"""
    return dec(x) * 52 / 12


def p21(b):
    keuzes(b, "guitgaven", 1, "Welke uitgave?", "Wat voor uitgave is het?", ["Dagelijkse uitgave", "Vaste last", "Incidentele uitgave"], [
        ("Brood en melk uit de supermarkt", 0), ("De huur van een appartement", 1), ("Een nieuwe koelkast", 2),
        ("Je abonnement op een streamingdienst", 1), ("Shampoo en tandpasta", 0), ("Rijlessen voor je rijbewijs", 2)],
        ["Dagelijks: alledaagse boodschappen. Vaste lasten: betaal je met vaste regelmaat. Incidenteel: grotere uitgaven die je niet vaak doet."])
    b.gf("guitgaven", 2, [("Huur is een vaste last.", True), ("Een vakantie is een dagelijkse uitgave.", False),
                          ("Het Nibud geeft voorlichting over omgaan met geld.", True), ("Op je vaste lasten kun je het snelst bezuinigen.", False)],
         ["Een vakantie is een incidentele uitgave.", "Vaste lasten liggen vast; op uitgaan of kleding bezuinig je sneller."])
    b.uitleg("guitgaven", 3, "Jouw geld, hun werk", "Leg uit hoe jouw uitgaven gevolgen kunnen hebben voor anderen. Geef een voorbeeld.", "Uitleg",
             "Je geld gaat naar een producent. Die kan goed of slecht omgaan met zijn werknemers en met het milieu. Koop je bijvoorbeeld heel goedkope kleding die met kinderarbeid is gemaakt, dan steun je dat. Koop je fairtrade, dan krijgen boeren een eerlijke prijs.",
             ["je geld gaat naar een producent, die goed of slecht omgaat met mensen of het milieu", "een passend voorbeeld (kinderarbeid, fairtrade, vervuiling)"])

    tab = [["Per maand", "Bedrag"], ["Inkomsten: salaris", "€1.620"], ["Inkomsten: zorgtoeslag", "€220"], ["Uitgaven: vaste lasten", "€1.150"], ["Uitgaven: huishoudelijke uitgaven", "€590"], ["Uitgaven: incidentele uitgaven", "€165"]]
    reken(b, "gbudget", 1, "Tekort of overschot?", "Het budgetplan van Kevin staat in de tabel.",
          [("Bereken het verschil tussen de inkomsten en de uitgaven. Typ een min-teken bij een tekort.", D(1840 - 1905), "Verschil", "€", "inkomsten − uitgaven = (1.620 + 220) − (1.150 + 590 + 165) = 1.840 − 1.905 = −€65,00: een tekort")], tabel=tab)
    tab = [["Per maand", "Bedrag"], ["Salaris", "€2.450"], ["Zorgtoeslag", "€115"], ["Vaste lasten", "€1.360"], ["Huishoudelijke uitgaven", "€780"], ["Incidentele uitgaven", "€230"], ["Sparen voor reserveringen", "€150"]]
    reken(b, "gbudget", 2, "Het budget van een gezin", "Een gezin maakt een budgetplan per maand.",
          [("Bereken de totale inkomsten.", D(2565), "Inkomsten", "€", "2.450 + 115 = €2.565,00"),
           ("Bereken de totale uitgaven.", D(2520), "Uitgaven", "€", "1.360 + 780 + 230 + 150 = €2.520,00"),
           ("Bereken het tekort of overschot. Typ een min-teken bij een tekort.", D(45), "Verschil", "€", "2.565 − 2.520 = €45,00: een overschot")], tabel=tab)
    ink, uit = wm(96) + 150, 310 + 45 + wm(54)
    assert ink == 566 and uit == 589
    reken(b, "gbudget", 3, "Het budget van Lotte", "Lotte (20) woont op kamers. Ze verdient €96 per week met haar bijbaan en krijgt €150 per maand van haar ouders. Per maand betaalt ze €310 kamerhuur en €45 voor telefoon en vervoer. Aan boodschappen geeft ze €54 per week uit.",
          [("Bereken haar inkomsten per maand.", ink, "Inkomsten", "€", "(96 × 52) : 12 = €416. 416 + 150 = €566,00"),
           ("Bereken haar uitgaven per maand.", uit, "Uitgaven", "€", "(54 × 52) : 12 = €234. 310 + 45 + 234 = €589,00"),
           ("Bereken haar tekort of overschot per maand. Typ een min-teken bij een tekort.", ink - uit, "Verschil", "€", "566 − 589 = −€23,00: een tekort")])

    reken(b, "gweek", 1, "Van week naar maand", "Daan verdient €84 per week met zijn bijbaan.",
          [("Bereken hoeveel hij per maand verdient.", wm(84), "Per maand", "€", "(weekbedrag × 52) : 12 = (84 × 52) : 12 = €364,00")])
    reken(b, "gweek", 2, "De sportschool", "Een abonnement op de sportschool kost €39 per maand.",
          [("Bereken hoeveel dat per week is.", D(39) * 12 / 52, "Per week", "€", "(maandbedrag × 12) : 52 = (39 × 12) : 52 = €9,00"),
           ("Bereken hoeveel het abonnement per jaar kost.", D(39 * 12), "Per jaar", "€", "39 × 12 = €468,00")])
    reken(b, "gweek", 3, "Welke bijbaan?", "Bijbaan A betaalt €105 per week. Bijbaan B betaalt €440 per maand.",
          [("Bereken hoeveel je met bijbaan A per maand verdient.", wm(105), "A per maand", "€", "(105 × 52) : 12 = €455,00"),
           ("Hoeveel verdien je met bijbaan A per maand meer dan met B?", wm(105) - 440, "Verschil per maand", "€", "455 − 440 = €15,00"),
           ("Hoeveel is dat verschil per jaar?", (wm(105) - 440) * 12, "Verschil per jaar", "€", "15 × 12 = €180,00 (of 105 × 52 − 440 × 12 = 5.460 − 5.280)")])

    reken(b, "greserve", 1, "Een laptop", "Je wilt over 8 maanden een laptop van €640 kopen. Je hebt nog niets gespaard.",
          [("Bereken hoeveel je per maand moet reserveren.", D(640) / 8, "Per maand", "€", "640 : 8 = €80,00")])
    reken(b, "greserve", 2, "Op vakantie", "Sara wil over 6 maanden op vakantie. De reis kost €950. Ze heeft al €290 gespaard.",
          [("Bereken hoeveel ze per maand moet reserveren.", D(950 - 290) / 6, "Per maand", "€", "(benodigd bedrag − al gespaard) : aantal maanden = (950 − 290) : 6 = €110,00")])
    pm = D(1820 - 260) / 12
    reken(b, "greserve", 3, "Een scooter", "Mo wil over 12 maanden een scooter van €1.820 kopen. Hij heeft al €260 gespaard. Hij krijgt zijn loon per week.",
          [("Bereken hoeveel hij per maand moet reserveren.", pm, "Per maand", "€", "(1.820 − 260) : 12 = €130,00"),
           ("Bereken hoeveel hij per week opzij moet zetten.", pm * 12 / 52, "Per week", "€", "(maandbedrag × 12) : 52 = (130 × 12) : 52 = €30,00")])


def p22(b):
    keuzes(b, "gmotief", 1, "Waarom sparen?", "Welk spaarmotief is het?", ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor de rente"], [
        ("Noah spaart voor een nieuwe gameconsole.", 0), ("Iris zet geld opzij voor als haar fiets gestolen wordt.", 1), ("Opa zet zijn geld vast omdat de bank een hoge rente geeft.", 2),
        ("Fatima spaart voor rijlessen.", 0), ("Een gezin houdt een buffer aan voor onverwachte rekeningen.", 1)],
        ["Doel: je spaart voor iets wat je wilt kopen. Voorzorg: een buffer voor onverwachte uitgaven. Rente: je spaart omdat het geld oplevert."])
    b.uitleg("gmotief", 3, "Vast of vrij?", "Kim heeft €3.000 en twijfelt tussen een spaardeposito en een gewone spaarrekening. Leg een voordeel en een nadeel van een spaardeposito uit.", "Voordeel en nadeel",
             "Voordeel: de rente ligt vast voor de hele looptijd, dus Kim weet vooraf hoeveel rente ze krijgt. Nadeel: het geld staat vast, ze kan er niet zomaar bij als ze het nodig heeft.",
             ["voordeel: de rente ligt vast, je weet vooraf wat je krijgt", "nadeel: je kunt niet zomaar bij je geld"])

    reken(b, "genkel", 1, "Rente per jaar", "Je zet €2.500 op een spaardeposito met 2% enkelvoudige rente.",
          [("Bereken hoeveel rente je per jaar krijgt.", D(2500) * 2 / 100, "Rente per jaar", "€", "(2 : 100) × 2.500 = €50,00")])
    r = D("2.5") / 100 * 6400 * 4
    reken(b, "genkel", 2, "Vier jaar vast", "Mees zet €6.400 voor 4 jaar op een spaardeposito met 2,5% enkelvoudige rente.",
          [("Bereken hoeveel rente hij in totaal krijgt.", r, "Rente", "€", "(percentage : 100) × bedrag × aantal jaren = (2,5 : 100) × 6.400 × 4 = %s" % eu(r)),
           ("Bereken hoeveel geld hij aan het einde heeft.", 6400 + r, "Eindbedrag", "€", "6.400 + %s = %s" % (g(r), eu(6400 + r)))])
    ra, rb = D("2.2") / 100 * 8000 * 5, D("2.6") / 100 * 8000 * 4
    reken(b, "genkel", 3, "Welke bank?", "Je hebt €8.000. Bank A geeft 2,2% enkelvoudige rente als je het geld 5 jaar vastzet. Bank B geeft 2,6% enkelvoudige rente voor 4 jaar.",
          [("Bereken hoeveel rente je in totaal krijgt bij bank A.", ra, "Bank A", "€", "(2,2 : 100) × 8.000 × 5 = %s" % eu(ra)),
           ("Bereken hoeveel rente je in totaal krijgt bij bank B.", rb, "Bank B", "€", "(2,6 : 100) × 8.000 × 4 = %s" % eu(rb)),
           ("Bij welke bank krijg je per jaar meer rente? Bereken de rente per jaar bij bank B.", rb / 4, "Bank B per jaar", "€", "%s : 4 = %s per jaar; bij bank A is dat %s : 5 = %s" % (g(rb), eu(rb / 4), g(ra), eu(ra / 5)))])

    e = rnd(D(1500) * D("1.02") ** 2)
    reken(b, "gsamen", 1, "Rente op rente", "Je zet €1.500 op een spaarrekening met 2% samengestelde rente.",
          [("Bereken het bedrag na 2 jaar.", e, "Na 2 jaar", "€", "bedrag × groeifactor ^ aantal jaren = 1.500 × 1,02² = %s" % eu(e))])
    e = rnd(D(4000) * D("1.03") ** 5)
    reken(b, "gsamen", 2, "Vijf jaar sparen", "Ilse zet €4.000 op een spaarrekening met 3% samengestelde rente.",
          [("Bereken het bedrag na 5 jaar.", e, "Na 5 jaar", "€", "4.000 × 1,03⁵ = %s" % eu(e)),
           ("Bereken hoeveel rente ze in totaal heeft gekregen.", e - 4000, "Rente", "€", "%s − 4.000 = %s" % (g(e, 2), eu(e - 4000)))])
    enk, sam = D("3.5") / 100 * 5000 * 4, rnd(D(5000) * D("1.035") ** 4)
    reken(b, "gsamen", 3, "Enkelvoudig of samengesteld?", "Je zet €5.000 vier jaar weg tegen 3,5% rente.",
          [("Bereken de rente in totaal bij enkelvoudige rente.", enk, "Enkelvoudig", "€", "(3,5 : 100) × 5.000 × 4 = %s" % eu(enk)),
           ("Bereken het eindbedrag bij samengestelde rente.", sam, "Samengesteld", "€", "5.000 × 1,035⁴ = %s" % eu(sam)),
           ("Hoeveel rente levert samengestelde rente meer op?", sam - 5000 - enk, "Verschil", "€", "(%s − 5.000) − %s = %s" % (g(sam), g(enk), eu(sam - 5000 - enk)))])

    reken(b, "greeel", 1, "Reële rente", "De bank geeft 2,8% rente op je spaarrekening. De inflatie is 1,3%.",
          [("Bereken de reële rente.", D("1.5"), "Reële rente", "%", "nominale rente − inflatie = 2,8% − 1,3% = 1,5%")])
    reken(b, "greeel", 2, "Minder waard", "Je spaargeld staat op een rekening met 1,2% rente. De inflatie is 3,5%.",
          [("Bereken de reële rente. Typ een min-teken als hij negatief is.", D("-2.3"), "Reële rente", "%", "1,2% − 3,5% = −2,3%"),
           ("Hoeveel procent rente moet de bank minstens geven om de koopkracht van je spaargeld gelijk te houden?", D("3.5"), "Nodig", "%", "Evenveel als de inflatie: 3,5%")])
    b.uitleg("greeel", 3, "Sparen bij inflatie", "Leg uit waarom je spaargeld minder waard kan worden, ook al krijg je rente. Gebruik de begrippen nominale rente, inflatie en reële rente.", "Uitleg",
             "De nominale rente is de rente van de bank. Is de inflatie hoger dan de nominale rente, dan is de reële rente negatief. Je hebt dan wel meer euro's, maar je kunt er minder van kopen: je koopkracht daalt.",
             ["is de inflatie hoger dan de nominale rente, dan is de reële rente negatief", "je kunt met je spaargeld minder kopen (koopkracht daalt)"])

    b.gf("gbeleg", 1, [("Een aandeel is een stukje eigendom van een bedrijf.", True), ("Met een obligatie leen je geld uit tegen een vaste rente.", True),
                       ("Bij beleggen loop je geen enkel risico.", False), ("Dividend is een deel van de winst voor de aandeelhouders.", True)],
         ["Bij beleggen kan de koers dalen: je kunt geld verliezen."])
    b.uitleg("gbeleg", 3, "Sparen of beleggen?", "Lars (16) heeft €1.000 die hij over twee jaar zeker nodig heeft voor een scooter. Een vriend zegt: 'Koop aandelen, dat levert veel meer op.' Noem een voordeel en een nadeel van beleggen en leg uit wat Lars beter kan doen.", "Uitleg",
             "Voordeel: het rendement kan hoger zijn dan de rente op een spaarrekening. Nadeel: de koers kan dalen, dan verlies je geld. Omdat Lars het geld over twee jaar zeker nodig heeft, kan hij het beter sparen.",
             ["voordeel: het rendement kan hoger zijn", "nadeel: risico, de koers kan dalen", "advies: sparen, want hij heeft het geld zeker nodig"])

    reken(b, "grend", 1, "Koerswinst", "Je koopt een aandeel voor €24 en verkoopt het een jaar later voor €30.",
          [("Bereken je koerswinst.", D(6), "Koerswinst", "€", "30 − 24 = €6,00"),
           ("Bereken je rendement in procenten van je inleg.", D(6) / 24 * 100, "Rendement", "%", "(6 : 24) × 100 = 25%")])
    reken(b, "grend", 2, "Met dividend", "Nina koopt 40 aandelen voor €15 per stuk. Na een jaar is de koers €17. Ze krijgt €0,75 dividend per aandeel.",
          [("Bereken haar koerswinst.", D(40 * 2), "Koerswinst", "€", "(17 − 15) × 40 = €80,00"),
           ("Bereken hoeveel dividend ze krijgt.", D("0.75") * 40, "Dividend", "€", "0,75 × 40 = €30,00"),
           ("Bereken haar rendement in euro's.", D(80) + 30, "Rendement", "€", "koerswinst + dividend = 80 + 30 = €110,00")])
    inleg, kw, dv = D(120 * 25), (D("27.40") - 25) * 120, D("1.10") * 120
    reken(b, "grend", 3, "Rendement in procenten", "Sem koopt 120 aandelen voor €25 per stuk. Hij krijgt €1,10 dividend per aandeel en verkoopt de aandelen na een jaar voor €27,40 per stuk.",
          [("Bereken zijn inleg.", inleg, "Inleg", "€", "120 × 25 = €3.000,00"),
           ("Bereken zijn rendement in euro's.", kw + dv, "Rendement", "€", "koerswinst (27,40 − 25) × 120 = %s, dividend 1,10 × 120 = %s. Samen %s" % (eu(kw), eu(dv), eu(kw + dv))),
           ("Bereken zijn rendement in procenten van zijn inleg.", (kw + dv) / inleg * 100, "Rendement", "%", "(%s : 3.000) × 100 = %s" % (g(kw + dv), pc((kw + dv) / inleg * 100)))])


def p23(b):
    keuzes(b, "glenen", 1, "Waarom lenen?", "Welk leenmotief is het?", ["Tijdelijk geldtekort", "Dure aankoop niet uitstellen", "Onverwachte tegenvaller", "Een huis kopen"], [
        ("Je loon komt pas over een week, maar de huur moet nu betaald worden.", 0), ("Je wilt nu een nieuwe auto en niet jaren sparen.", 1),
        ("De verwarmingsketel gaat midden in de winter kapot.", 2), ("Een stel koopt een appartement.", 3), ("Je wilt meteen een nieuwe keuken in plaats van eerst te sparen.", 1)],
        ["Lenen doe je bij een tijdelijk tekort, voor een dure aankoop die je niet wilt uitstellen, bij een onverwachte tegenvaller of voor een huis."])
    b.uitleg("glenen", 3, "Voorzichtig lenen", "Noem twee risico's van lenen. Leg ook uit waarom de looptijd van een lening korter moet zijn dan de levensduur van het product.", "Uitleg",
             "Risico's: je betaalt rente, dus het product wordt duurder; als je niet op tijd betaalt komen er extra kosten bij en kan er beslag worden gelegd; je kunt in de schulden raken. De looptijd moet korter zijn, anders betaal je nog af terwijl het product al kapot is.",
             ["twee juiste risico's (extra kosten of rente, schulden, beslag)", "anders betaal je nog af terwijl het product al kapot of weg is"])

    reken(b, "gkrediet", 1, "Kredietkosten", "Je leent €2.400 en betaalt 24 termijnen van €110.",
          [("Bereken de kredietkosten.", D(24 * 110 - 2400), "Kredietkosten", "€", "(termijn × aantal termijnen) − krediet = (110 × 24) − 2.400 = 2.640 − 2.400 = €240,00")])
    kk = 48 * 145 - 6000
    reken(b, "gkrediet", 2, "In procenten", "Tim leent €6.000 en betaalt 48 termijnen van €145.",
          [("Bereken de kredietkosten.", D(kk), "Kredietkosten", "€", "(145 × 48) − 6.000 = 6.960 − 6.000 = €960,00"),
           ("Bereken de kredietkosten in procenten van het krediet.", D(kk) / 6000 * 100, "Kredietkosten", "%", "(kredietkosten : krediet) × 100 = (960 : 6.000) × 100 = 16%")])
    k36, k60 = 36 * 285 - 9000, 60 * 182 - 9000
    tab = [["Looptijd", "Termijn per maand"], ["36 maanden", "€285"], ["60 maanden", "€182"]]
    reken(b, "gkrediet", 3, "Kort of lang lenen?", "Wendy leent €9.000 voor een auto. De tabel geeft de termijnen bij twee looptijden.",
          [("Bereken de kredietkosten bij 36 maanden.", D(k36), "36 maanden", "€", "(285 × 36) − 9.000 = 10.260 − 9.000 = €1.260,00"),
           ("Bereken de kredietkosten bij 60 maanden.", D(k60), "60 maanden", "€", "(182 × 60) − 9.000 = 10.920 − 9.000 = €1.920,00"),
           ("Bereken de kredietkosten bij 60 maanden in procenten van het krediet. Rond af op 1 decimaal.", rnd(D(k60) / 9000 * 100, 1), "60 maanden", "%", "(1.920 : 9.000) × 100 = %s" % pc(rnd(D(k60) / 9000 * 100, 1)))], tabel=tab)

    keuzes(b, "gvorm", 2, "Welke kredietvorm?", "Welke kredietvorm is het?", ["Persoonlijke lening", "Doorlopend krediet", "Salariskrediet", "Koop op afbetaling", "Huurkoop", "Private lease"], [
        ("Je mag tot €500 rood staan op je betaalrekening.", 2), ("Je koopt een laptop, neemt hem meteen mee als eigenaar en betaalt hem in 10 maanden af.", 3),
        ("Je huurt een auto voor €329 per maand, met onderhoud en verzekering erbij.", 5), ("Je koopt een wasmachine, bent meteen eigenaar en betaalt in 12 termijnen.", 3),
        ("Je betaalt een bankstel in termijnen en wordt pas eigenaar na de laatste termijn.", 4), ("Je mag tot €5.000 steeds opnieuw geld opnemen; de rente kan veranderen.", 1)],
        ["Persoonlijke lening: alles vast. Doorlopend krediet: limiet en variabele rente. Salariskrediet: rood staan. Koop op afbetaling: meteen eigenaar. Huurkoop: eigenaar na de laatste termijn. Private lease: nooit eigenaar."])
    b.uitleg("gvorm", 3, "Een motor", "Bas wil een motor van €7.500 kopen met geleend geld. Hij twijfelt tussen een persoonlijke lening en een doorlopend krediet. Leg uit welke kredietvorm het best past en waarom.", "Uitleg",
             "Een persoonlijke lening: die heeft een vaste looptijd, een vaste rente en vaste termijnen. Bas weet dan vooraf precies wat hij elke maand betaalt en wanneer de lening is afgelost. Bij een doorlopend krediet is de rente variabel en kun je steeds opnieuw geld opnemen.",
             ["een persoonlijke lening", "vaste rente, looptijd en termijnen: hij weet vooraf wat hij betaalt (bij een doorlopend krediet is de rente variabel)"])

    b.gf("ghypo", 1, [("Een hypotheek is een lening voor de aankoop van een woning.", True), ("Bij een hypotheek is het huis het onderpand.", True),
                      ("Een hypotheek loopt meestal 5 jaar.", False), ("Als je je hypotheek niet betaalt, mag de bank het huis verkopen.", True)],
         ["Een hypotheek loopt meestal 30 jaar."])
    b.uitleg("ghypo", 3, "Een onderpand", "Leg uit wat een onderpand is en waarom de bank bij een hypotheek een onderpand wil.", "Uitleg",
             "Een onderpand is zekerheid voor de bank; bij een hypotheek is dat het huis. Als je niet meer betaalt, mag de bank het huis verkopen en krijgt ze haar geld terug. Een hypotheek is een groot bedrag dat je lang leent, dus de bank wil die zekerheid.",
             ["onderpand: zekerheid voor de bank (het huis)", "betaal je niet, dan mag de bank het huis verkopen en krijgt ze haar geld terug"])


def p24(b):
    keuzes(b, "gfunctie", 1, "Welke geldfunctie?", "Welke functie van geld gebruik je?", ["Ruilmiddel", "Spaarmiddel", "Rekenmiddel"], [
        ("Je betaalt een bioscoopkaartje.", 0), ("Je zet elke week €5 apart in een spaarpot.", 1), ("Je zegt dat je telefoon €300 waard is.", 2),
        ("Je koopt een tijdschrift.", 0), ("Je bewaart je verjaardagsgeld voor de zomervakantie.", 1)],
        ["Ruilmiddel: iets kopen. Spaarmiddel: geld bewaren voor later. Rekenmiddel: de waarde van iets in geld uitdrukken."])
    keuzes(b, "gfunctie", 2, "Chartaal of giraal?", "Is het chartaal of giraal geld?", ["Chartaal geld", "Giraal geld"], [
        ("Een munt van €2", 0), ("Je spaargeld op een spaarrekening", 1), ("Betalen met iDEAL", 1), ("Een briefje van €50 in je portemonnee", 0), ("Contactloos betalen met je telefoon", 1)],
        ["Chartaal: munten en biljetten. Giraal: geld op een bankrekening, dat je niet kunt vastpakken."])
    b.uitleg("gfunctie", 3, "Drie functies", "Noem de drie functies van geld en geef bij elke functie een voorbeeld.", "Drie functies",
             "Ruilmiddel: je koopt iets met geld, bijvoorbeeld een broodje. Spaarmiddel: je bewaart geld om later uit te geven, bijvoorbeeld op een spaarrekening. Rekenmiddel: je drukt de waarde van iets uit in geld, bijvoorbeeld: deze fiets is €400 waard.",
             ["ruilmiddel met een juist voorbeeld", "spaarmiddel met een juist voorbeeld", "rekenmiddel met een juist voorbeeld"])

    reken(b, "gsaldo", 1, "Nieuw saldo", "Je oude saldo is €215,40. Je ontvangt €80 en betaalt €46,90.",
          [("Bereken je nieuwe saldo.", D("215.40") + 80 - D("46.90"), "Nieuw saldo", "€", "oud saldo + ontvangsten − betalingen = 215,40 + 80 − 46,90 = €248,50")])
    s = D("62.30") - D("89.95") + 15
    reken(b, "gsaldo", 2, "Rood staan", "Femke heeft €62,30 op haar rekening. Ze betaalt €89,95 voor schoenen en ontvangt €15 zakgeld.",
          [("Bereken haar nieuwe saldo. Typ een min-teken bij een debetsaldo.", s, "Nieuw saldo", "€", "62,30 − 89,95 + 15 = %s: een debetsaldo, ze staat rood" % eu(s))])
    ont, bet = D("412.50") + 25, 395 + D("86.40") + D("27.50")
    tab = [["Datum", "Omschrijving", "Bedrag"], ["1 mei", "Loon", "+ €412,50"], ["3 mei", "Huur", "− €395,00"], ["12 mei", "Supermarkt", "− €86,40"], ["20 mei", "Terugbetaling van een vriend", "+ €25,00"], ["28 mei", "Telefoon", "− €27,50"]]
    reken(b, "gsaldo", 3, "Een maand bankzaken", "Op 1 mei is het saldo van Jamal €340,25. De tabel geeft zijn bij- en afschrijvingen in mei.",
          [("Bereken zijn ontvangsten in mei.", ont, "Ontvangsten", "€", "412,50 + 25 = %s" % eu(ont)),
           ("Bereken zijn betalingen in mei.", bet, "Betalingen", "€", "395 + 86,40 + 27,50 = %s" % eu(bet)),
           ("Bereken zijn saldo aan het einde van mei.", D("340.25") + ont - bet, "Saldo", "€", "340,25 + %s − %s = %s" % (g(ont, 2), g(bet, 2), eu(D("340.25") + ont - bet)))], tabel=tab)

    b.gf("gbank", 2, [("Spaarders zorgen voor het aanbod van geld bij de bank.", True), ("De rente op leningen is lager dan de rente op spaargeld.", False),
                      ("Rente is de prijs van geld.", True), ("Een bank vraagt meer rente bij een risicovolle lening.", True)],
         ["De rente op leningen is hoger: daaraan verdient de bank."])
    rs, rl = D("1.5") / 100 * 40000000, D(5) / 100 * 40000000
    reken(b, "gbank", 2, "Het renteverschil", "Bank Spaarzaam heeft €40 miljoen spaargeld. Ze geeft spaarders 1,5% rente en leent het hele bedrag uit tegen 5% rente.",
          [("Bereken hoeveel rente de bank per jaar aan de spaarders betaalt.", rs, "Aan spaarders", "€", "(1,5 : 100) × 40.000.000 = %s" % ek(rs)),
           ("Bereken hoeveel rente de bank per jaar van de leners krijgt.", rl, "Van leners", "€", "(5 : 100) × 40.000.000 = %s" % ek(rl)),
           ("Bereken wat de bank verdient aan het renteverschil.", rl - rs, "Renteverschil", "€", "%s − %s = %s. Daarvan betaalt de bank ook personeel, gebouwen en computers." % (g(rl), g(rs), ek(rl - rs)))])
    b.uitleg("gbank", 3, "De bank als tussenpersoon", "Leg uit hoe een bank bemiddelt tussen spaarders en leners, en hoe de bank daaraan verdient.", "Uitleg",
             "Spaarders zetten hun geld bij de bank: het aanbod van geld. Gezinnen en bedrijven die willen lenen vragen geld: de vraag naar geld. De bank leent het spaargeld uit. Ze vraagt leners een hogere rente dan ze spaarders geeft en verdient aan het renteverschil.",
             ["spaarders bieden geld aan, leners vragen geld; de bank brengt ze samen", "de bank verdient aan het renteverschil (rente op leningen hoger dan op spaargeld)"])

    keuzes(b, "gecb", 2, "Rente omhoog of omlaag?", "Wat doet de ECB met de rente?", ["Rente omhoog", "Rente omlaag"], [
        ("De inflatie in de eurozone is 6%.", 0), ("De prijzen dalen al een jaar.", 1), ("De ECB wil de economie afremmen.", 0),
        ("De ECB wil dat er meer geleend en besteed wordt.", 1), ("Gezinnen en bedrijven besteden zoveel dat de prijzen snel stijgen.", 0)],
        ["Hoge inflatie: rente omhoog, zodat er minder geleend en besteed wordt. Deflatie of weinig groei: rente omlaag."])
    b.uitleg("gecb", 3, "Als de prijzen dalen", "De prijzen in de eurozone dalen al een tijd. Leg uit wat de ECB dan doet en waarom dat helpt.", "Uitleg",
             "De ECB verlaagt de basisrente. Lenen wordt goedkoper en sparen minder aantrekkelijk. Gezinnen en bedrijven gaan meer lenen en besteden, de vraag naar producten stijgt en de prijzen dalen niet verder.",
             ["de ECB verlaagt de (basis)rente", "meer lenen en besteden, de vraag stijgt, dus de prijzen dalen niet verder"])


maak("j4h2", "2", "Geld moet rollen", PARS, ONDERWERPEN, vul)
