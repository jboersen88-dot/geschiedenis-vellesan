# Vragenbank hoofdstuk 1 "Wat heb je nodig?" (2 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j2h1/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j2h1.
# Inhoud: de begrippen, leerdoelen en quizvragen van de lesapp (apps/jaar-2_mavo_hoofdstuk-1.html). Nieuw geschreven, andere situaties en getallen dan oefentoets versie A en B.
# De onderwerpen beginnen met "e": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="1.1", t="Wat is economie?"), dict(id="1.2", t="Economie en geld"), dict(id="1.3", t="Weet wat je nodig hebt!"), dict(id="1.4", t="Weet wat je koopt")]
ONDERWERPEN = [
 dict(id="ekeuze", par="1.1", t="Schaarste en keuzes", tip="Economie gaat over keuzes maken. Schaarste: er is te weinig geld, tijd of spullen om al je behoeften te vervullen. Daardoor moet je kiezen. Ook bedrijven moeten keuzes maken."),
 dict(id="econj", par="1.1", t="Producenten, consumenten en de economie", tip="Producenten maken goederen en diensten. Een consument koopt goederen of diensten voor zichzelf; consumeren is kopen en gebruiken. Gaat het goed met de economie, dan verkopen bedrijven meer en is er meer werk. In een crisis verkopen bedrijven minder en kunnen mensen hun baan verliezen."),
 dict(id="egoed", par="1.1", t="Goederen en diensten", tip="Goederen kun je vastpakken. Bij een dienst doet iemand iets voor jou en jij betaalt daarvoor. Een gebruiksgoed gaat lang mee en raakt niet op. Een verbruiksgoed raakt op en moet je dan vervangen."),
 dict(id="eafrond", par="1.1", rek=True, t="Geldbedragen en procenten afronden", tip="Een geldbedrag: twee cijfers achter de komma. Kijk naar het 3e cijfer: 5 of hoger, dan omhoog. Een percentage: één cijfer achter de komma. Op je rekenmachine is een punt een komma."),
 dict(id="eloon", par="1.1", rek=True, t="Weekloon en maandloon", tip="Een weekloon reken je om naar een maandloon: keer 52 (weken in een jaar), gedeeld door 12 (maanden)."),
 dict(id="eruil", par="1.2", t="Ruilen en het ontstaan van geld", tip="Directe ruil (ruilhandel): ruilen zonder geld. Indirecte ruil: ruilen met geld. Bij ruilhandel moet je iemand vinden die precies wil wat jij aanbiedt; daarom is geld ontstaan. Eerst gouden en zilveren munten, daarna papiergeld en nu ook giraal geld."),
 dict(id="egeld", par="1.2", t="Chartaal en giraal geld", tip="Chartaal geld: munten en bankbiljetten, maar 10 tot 15% van al het geld. Giraal geld: geld op je bankrekening; dat kun je niet vastpakken. Pinnen bij een geldautomaat: giraal wordt chartaal. Contant betalen: je ziet hoeveel je nog hebt. Digitaal betalen: je hebt geen contant geld nodig, maar verliest makkelijker het overzicht."),
 dict(id="esaldo", par="1.2", rek=True, t="Je saldo uitrekenen", tip="Nieuw saldo = oud saldo + bij − af. Terugrekenen: oud saldo = nieuw saldo + af − bij. Een negatief saldo: je staat rood."),
 dict(id="ebeh", par="1.3", t="Soorten behoeften", tip="Primaire behoeften heb je echt nodig om te leven: eten, drinken, kleding, onderdak. Secundaire behoeften maken je leven leuker (luxe). Materiële behoeften kun je vastpakken of zien; immateriële niet, zoals vriendschap, veiligheid en respect."),
 dict(id="everschil", par="1.3", t="Waarom behoeften verschillen", tip="Behoeften verschillen door leeftijd, budget, hobby's en interesses en wat je vrienden doen. Je budget is het geld dat je kunt uitgeven."),
 dict(id="ezelf", par="1.3", t="Zelfvoorziening", tip="Zelfvoorziening: zelf iets maken of doen in plaats van het te kopen, zoals je band plakken of groente uit je moestuin. Een voordeel: het kost minder geld."),
 dict(id="eproc", par="1.3", rek=True, t="Rekenen met procenten en korting", tip="Percentage = (deel : geheel) × 100. Korting in euro's = (percentage : 100) × prijs. Verandering in procenten = (nieuw − oud) : oud × 100."),
 dict(id="einfo", par="1.4", t="Informatie over producten", tip="De Consumentenbond geeft onafhankelijke informatie: de merken betalen hen niet. Bij een vergelijkend warenonderzoek testen deskundigen producten van verschillende merken. 'Beste uit de test': hoogste score. 'Beste koop': goede kwaliteit voor een lage prijs. Niet elke review is eerlijk."),
 dict(id="egarantie", par="1.4", t="Deugdelijk product en garantie", tip="Een product moet deugdelijk zijn: bij normaal gebruik een redelijke tijd meegaan. Is het dat niet, dan heb je recht op reparatie, een nieuw product of je geld terug. Je haalt je recht bij de winkel. In de EU minstens 2 jaar op elektronica. Fabrieksgarantie is extra garantie van het merk."),
 dict(id="ewet", par="1.4", t="De Warenwet en de NVWA", tip="De Warenwet zorgt dat producten, zoals eten, veilig zijn. De NVWA (Nederlandse Voedsel- en Warenautoriteit) controleert of de Warenwet wordt nageleefd, bijvoorbeeld in restaurants en supermarkten."),
 dict(id="egem", par="1.4", rek=True, t="Gemiddelde en gewogen gemiddelde", tip="Gemiddelde: tel alle getallen op en deel door het aantal. Gewogen gemiddelde: sommige cijfers tellen zwaarder mee. Vermenigvuldig elk cijfer met hoe vaak het meetelt, tel op en deel door het totaal aantal keren."),
]


def vul(b):
    quiz(b, "j2h1", [
        "ekeuze", "ekeuze", "ekeuze", "ebeh", "ebeh", "ebeh", "egoed", "egoed", "egoed", "egoed",                          # 0-9
        "egoed", "egoed", "egoed", None, "eafrond", "eafrond:2", "eafrond:2", "eafrond", "eafrond:2", "eafrond:2",           # 10-19
        "eafrond", "eafrond:2", "econj", "econj", "econj", "econj", None, "ekeuze", "ekeuze", None,                          # 20-29
        "ekeuze", "ebeh", "eproc", "eloon", "eloon:2", "eruil", "eruil", "eruil", "eruil", "eruil",                          # 30-39
        "eruil:2", "eruil:2", "egeld", "egeld", "egeld", "egeld:2", "egeld:2", "egeld:2", "egeld", "egeld",                  # 40-49
        "egeld", "egeld", "esaldo", "esaldo", "esaldo", "esaldo", "esaldo:2", "esaldo:2", "esaldo:2", "esaldo",              # 50-59
        "esaldo", "egeld:2", "egeld", "egeld:2", "egeld:2", "egeld", "egeld", "eruil", "ebeh", "ebeh",                       # 60-69
        "ebeh", "ebeh", "ebeh", "ebeh", "ebeh", "everschil", "everschil:2", "everschil:2", "everschil:2", "everschil",       # 70-79
        "econj", "ezelf", "ezelf", "ezelf", "ezelf", "egoed:2", "egoed", "egoed", "ebeh:2", "ebeh:2",                        # 80-89
        "eproc:2", "eproc:2", "eproc", "eproc:2", "eproc:2", "eproc:2", "econj", "ezelf", "ebeh:2", "everschil",              # 90-99
        "einfo", "einfo", "einfo", "einfo", "einfo", "einfo", "einfo", "einfo", "einfo", "einfo",                            # 100-109
        "einfo", "egarantie", "egarantie", "egarantie", "egarantie", "egarantie", "egarantie", "egarantie:2", "ewet", "ewet",  # 110-119
        "ewet", "ewet", "ewet", "egem", "egem", "egem:2", "egem", "egem:2", "einfo", "einfo",                                # 120-129
        "ewet", "einfo:2"], app="jaar-2_mavo_hoofdstuk-1.html")                                                               # 130-131
    p11(b)
    p12(b)
    p13(b)
    p14(b)


def p11(b):
    b.gf("ekeuze", 2, [("Schaarste betekent dat je te weinig geld, tijd of spullen hebt voor al je behoeften.", True),
                       ("Alleen mensen met weinig geld hebben met schaarste te maken.", False), ("Ook bedrijven moeten keuzes maken.", True)],
         ["Geld en tijd zijn voor bijna iedereen schaars, ook voor mensen met veel geld."])
    b.uitleg("ekeuze", 3, "Een vrije zaterdag", "Noor heeft zaterdag €25 en 4 uur vrij. Ze wil naar de bioscoop (€12, 3 uur), gaan zwemmen (€6, 2 uur) en een hoodie kopen (€30). Leg uit wat schaarste is en waarom Noor moet kiezen.", "Uitleg",
             "Schaarste: je hebt te weinig geld, tijd of spullen om al je behoeften te vervullen. Alles samen kost €48 en 5 uur, maar Noor heeft maar €25 en 4 uur. Daarom moet ze kiezen.",
             ["schaarste: te weinig geld of tijd om al je behoeften te vervullen", "toegepast: alles samen kost meer geld en tijd dan Noor heeft, dus ze moet kiezen"])

    keuzes(b, "econj", 2, "Producent of consument?", "Is het een producent of een consument?", ["Producent", "Consument"], [
        ("Een garage repareert auto's.", 0), ("Je koopt een ijsje en eet het op.", 1), ("Een boer verkoopt aardappelen aan de supermarkt.", 0),
        ("Je ouders kopen een nieuwe bank voor in de kamer.", 1), ("Een fabriek maakt fietsen.", 0), ("Je betaalt een kaartje voor een pretpark.", 1)],
        ["Producenten maken goederen en diensten. Een consument koopt goederen of diensten voor zichzelf."])
    b.uitleg("econj", 3, "Het gaat goed", "Het gaat goed met de economie. Leg uit wat een fietsenwinkel daarvan merkt en wat dat betekent voor de mensen die er werken.", "Uitleg",
             "Als het goed gaat met de economie, verkopen bedrijven meer. De fietsenwinkel verkoopt meer fietsen. Er is dan meer werk: de medewerkers kunnen meer uren werken of de winkel neemt mensen erbij.",
             ["de winkel verkoopt meer fietsen", "er is meer werk: meer uren of nieuwe medewerkers"])

    keuzes(b, "egoed", 1, "Goed of dienst?", "Is het een goed of een dienst?", ["Goed", "Dienst"], [
        ("Een rit met de taxi", 1), ("Een schrift", 0), ("Een les bij de zwemschool", 1), ("Een pak melk", 0), ("De reparatie van je telefoonscherm", 1), ("Een voetbal", 0)],
        ["Goederen kun je vastpakken. Bij een dienst doet iemand iets voor jou."])
    keuzes(b, "egoed", 2, "Gebruiken of verbruiken?", "Is het een gebruiksgoed of een verbruiksgoed?", ["Gebruiksgoed", "Verbruiksgoed"], [
        ("Een koelkast", 0), ("Een pak hagelslag", 1), ("Een bureaustoel", 0), ("Een tube tandpasta", 1), ("Een televisie", 0), ("Een zak chips", 1)],
        ["Een gebruiksgoed gaat lang mee. Een verbruiksgoed raakt op."])
    b.uitleg("egoed", 3, "Een feest", "Mo koopt voor zijn verjaardag een speaker en drie zakken chips. Hij betaalt ook een dj die een avond muziek draait. Leg uit wat goederen en wat diensten zijn. Zeg ook welk goed een gebruiksgoed is en welk goed een verbruiksgoed.", "Uitleg",
             "De speaker en de chips zijn goederen: die kun je vastpakken. De dj levert een dienst: hij doet iets voor Mo en Mo betaalt daarvoor. De speaker is een gebruiksgoed, want die gaat lang mee. De chips zijn een verbruiksgoed, want die raken op.",
             ["goederen (speaker, chips) kun je vastpakken; de dj levert een dienst", "speaker: gebruiksgoed (gaat lang mee); chips: verbruiksgoed (raakt op)"])

    strikt(b, "eafrond", 1, "Afronden", "Je rekenmachine geeft deze uitkomsten. Rond af zoals je geleerd hebt.",
           [("Een bedrag: €8,4372. Hoe noteer je dit bedrag?", D("8.44"), "Bedrag", "€", "Twee cijfers achter de komma. Het 3e cijfer is een 7, dus omhoog: €8,44"),
            ("Een percentage: 23,46%. Hoe noteer je dit percentage?", D("23.5"), "Percentage", "%", "Eén cijfer achter de komma. Het 2e cijfer is een 6, dus omhoog: 23,5%")])
    strikt(b, "eafrond", 2, "Delen en afronden", "Rond af zoals je geleerd hebt.",
           [("Drie vrienden delen een rekening van €47,50 eerlijk. Hoeveel betaalt ieder?", D("15.83"), "Ieder", "€", "47,50 : 3 = 15,8333… Het 3e cijfer is een 3, dus niet omhoog: €15,83"),
            ("Je haalt 7 van de 9 vragen goed. Hoeveel procent is dat?", D("77.8"), "Goed", "%", "(7 : 9) × 100 = 77,777…% Afgerond: 77,8%")])
    assert D("58.90") + 3 * D("11.95") == D("94.75")
    strikt(b, "eafrond", 3, "Bowlen", "Vier vrienden huren een bowlingbaan voor €58,90. Ze kopen ook 3 pizza's van €11,95 per stuk. Ze delen alles eerlijk.",
           [("Hoeveel kost alles samen?", D("94.75"), "Samen", "€", "58,90 + 3 × 11,95 = €94,75"),
            ("Hoeveel betaalt ieder?", D("23.69"), "Ieder", "€", "94,75 : 4 = 23,6875. Het 3e cijfer is een 7, dus omhoog: €23,69"),
            ("Hoeveel procent van het totaal is de bowlingbaan?", D("62.2"), "Bowlingbaan", "%", "(58,90 : 94,75) × 100 = 62,16…% Afgerond: 62,2%")])

    reken(b, "eloon", 1, "Per maand", "Je verdient met een bijbaan €85 per week.",
          [("Hoeveel verdien je per maand?", rnd(D(85) * 52 / 12, 2), "Per maand", "€", "85 × 52 : 12 = €368,33")])
    reken(b, "eloon", 2, "Twee bijbanen", "Bij de supermarkt verdien je €62,40 per week. Bij de bakker krijg je €265 per maand.",
          [("Hoeveel verdien je bij de supermarkt per maand?", D("270.40"), "Supermarkt", "€", "62,40 × 52 : 12 = €270,40"),
           ("Hoeveel verdien je bij de supermarkt per maand meer dan bij de bakker?", D("5.40"), "Verschil", "€", "270,40 − 265 = €5,40")])
    reken(b, "eloon", 3, "Een zomerbaan", "Sara werkt in de zomer 6 weken op een camping en verdient €96,50 per week. Daarna krijgt ze een vaste bijbaan in een kledingwinkel voor €410 per maand.",
          [("Hoeveel verdient ze in de 6 weken op de camping?", D(579), "Camping", "€", "6 × 96,50 = €579,00"),
           ("Hoeveel verdient ze in de kledingwinkel per jaar?", D(4920), "Per jaar", "€", "12 × 410 = €4.920,00"),
           ("Hoeveel verdient ze in de kledingwinkel per week?", rnd(D(4920) / 52, 2), "Per week", "€", "4.920 : 52 = €94,62. Op de camping verdiende ze per week dus meer.")])


def p12(b):
    keuzes(b, "eruil", 1, "Direct of indirect?", "Is het directe of indirecte ruil?", ["Directe ruil", "Indirecte ruil"], [
        ("Je ruilt je voetbalplaatjes tegen een stripboek.", 0), ("Je koopt een kaartje voor het zwembad.", 1), ("Twee boeren ruilen een koe tegen tien schapen.", 0),
        ("Je verkoopt je oude fiets en koopt van het geld een skateboard.", 1), ("Je helpt de buurman in de tuin en krijgt daarvoor een taart.", 0), ("Je betaalt de fietsenmaker voor een nieuwe band.", 1)],
        ["Directe ruil: zonder geld. Indirecte ruil: met geld."])
    b.gf("eruil", 2, [("Geld is ontstaan omdat ruilen zonder geld lastig was.", True), ("Na de gouden en zilveren munten kwam eerst het giraal geld en daarna het papiergeld.", False),
                      ("Goud en zilver werden als geld gebruikt omdat ze zeldzaam en waardevol waren.", True)],
         ["Na de munten kwam eerst het papiergeld. Giraal geld is de nieuwste vorm van geld."])
    b.uitleg("eruil", 3, "Ruilen op een eiland", "Op een eiland ruilen mensen zonder geld. Visser Ravi wil brood, maar de bakker wil geen vis: hij wil melk. Leg uit welk probleem Ravi heeft en hoe geld dat probleem oplost.", "Uitleg",
             "Bij ruilhandel (directe ruil) moet je iemand vinden die precies wil wat jij aanbiedt. De bakker wil geen vis, dus Ravi krijgt geen brood. Met geld kan Ravi zijn vis verkopen aan iemand die vis wil en met dat geld brood kopen bij de bakker (indirecte ruil).",
             ["probleem: je moet iemand vinden die precies wil wat jij aanbiedt", "met geld: vis verkopen voor geld en met dat geld brood kopen (indirecte ruil)"])

    keuzes(b, "egeld", 1, "Chartaal of giraal?", "Welk soort geld wordt gebruikt?", ["Chartaal geld", "Giraal geld"], [
        ("Je betaalt met je telefoon bij de kassa.", 1), ("Je gooit muntjes in een parkeerautomaat.", 0), ("Je oma geeft je een briefje van €10.", 0),
        ("Je loon wordt op je bankrekening gestort.", 1), ("Je betaalt online met je bankapp.", 1), ("Je spaarpot zit vol munten van €1 en €2.", 0)],
        ["Chartaal: munten en biljetten. Giraal: geld op een bankrekening."])
    b.gf("egeld", 2, [("Als je geld pint bij een geldautomaat, wordt giraal geld chartaal geld.", True), ("Ongeveer de helft van al het geld is chartaal geld.", False),
                      ("Een nadeel van digitaal betalen is dat je makkelijker het overzicht verliest.", True), ("Bij contant betalen mag een winkel het bedrag afronden op 5 cent.", True)],
         ["Maar 10 tot 15% van al het geld is chartaal geld."])
    b.uitleg("egeld", 3, "Contant of digitaal?", "Opa betaalt alles contant. Zijn kleindochter betaalt alles met haar telefoon. Leg uit welk soort geld ze allebei gebruiken. Noem ook een voordeel van contant betalen en een voordeel van digitaal betalen.", "Uitleg",
             "Opa gebruikt chartaal geld: munten en biljetten. Zijn kleindochter gebruikt giraal geld: geld op haar bankrekening. Voordeel van contant betalen: je ziet precies hoeveel geld je nog hebt. Voordeel van digitaal betalen: je hoeft geen contant geld bij je te hebben.",
             ["opa: chartaal geld; kleindochter: giraal geld", "voordeel contant: je ziet hoeveel je nog hebt; voordeel digitaal: geen contant geld bij je nodig"])

    reken(b, "esaldo", 1, "Nieuw saldo", "Op je rekening staat €135,20. Er komt €40 bij en er gaat €58,75 af.",
          [("Bereken je nieuwe saldo.", D("116.45"), "Nieuw saldo", "€", "oud saldo + bij − af = 135,20 + 40 − 58,75 = €116,45")])
    reken(b, "esaldo", 2, "Terugrekenen", "Het nieuwe saldo van Yara is €72,30. Deze maand kwam er €150 bij en ging er €96,85 af.",
          [("Bereken het oude saldo van Yara.", D("19.15"), "Oud saldo", "€", "oud saldo = nieuw saldo + af − bij = 72,30 + 96,85 − 150 = €19,15"),
           ("Daarna betaalt ze nog een concertkaartje van €89,50. Bereken haar saldo. Typ een min-teken als het saldo negatief is.", D("-17.20"), "Saldo", "€", "72,30 − 89,50 = −€17,20: ze staat rood.")])
    tab = [["Wat", "Bij", "Af"], ["Zakgeld", "€30,00", ""], ["Oppasgeld", "€22,50", ""], ["Sportschool", "", "€19,95"], ["Kleding", "", "€54,99"], ["Snack", "", "€3,40"]]
    reken(b, "esaldo", 3, "Een week op de rekening", "Aan het begin van de week staat er €48,60 op de rekening van Mila. De tabel laat zien wat er die week bij kwam en af ging.",
          [("Hoeveel kwam er in totaal bij?", D("52.50"), "Bij", "€", "30,00 + 22,50 = €52,50"),
           ("Hoeveel ging er in totaal af?", D("78.34"), "Af", "€", "19,95 + 54,99 + 3,40 = €78,34"),
           ("Bereken het saldo aan het eind van de week.", D("22.76"), "Saldo", "€", "48,60 + 52,50 − 78,34 = €22,76"),
           ("Daarna koopt Mila met haar pinpas een game van €34,99. Bereken haar saldo. Typ een min-teken als het saldo negatief is.", D("-12.23"), "Na de game", "€", "22,76 − 34,99 = −€12,23: ze staat rood.")], tabel=tab)


def p13(b):
    keuzes(b, "ebeh", 1, "Primair of secundair?", "Is het een primaire of een secundaire behoefte?", ["Primaire behoefte", "Secundaire behoefte"], [
        ("Drinkwater", 0), ("Een dak boven je hoofd", 0), ("Een vakantie naar Turkije", 1), ("Een tweede paar sneakers", 1), ("Brood en groente", 0), ("Een abonnement op een muziekapp", 1)],
        ["Primair: heb je echt nodig om te leven. Secundair: maakt je leven leuker (luxe)."])
    keuzes(b, "ebeh", 2, "Materieel of immaterieel?", "Is het een materiële of een immateriële behoefte?", ["Materiële behoefte", "Immateriële behoefte"], [
        ("Een nieuwe fiets", 0), ("Je veilig voelen op straat", 1), ("Respect van je klasgenoten", 1), ("Een horloge", 0), ("Nieuwe meubels voor je kamer", 0), ("Erbij horen in je vriendengroep", 1)],
        ["Materieel: kun je vastpakken of zien. Immaterieel: niet zichtbaar, maar je hebt er wel behoefte aan."])
    b.uitleg("ebeh", 3, "Het lijstje van Lucas", "Lucas (15) heeft €80. Op zijn lijstje staan: lunch voor school, een winterjas omdat zijn oude te klein is, een hoesje voor zijn telefoon en een kaartje voor een festival. Hij kan niet alles kopen. Leg uit welke twee dingen primaire behoeften zijn en waarom hij die eerst koopt.", "Uitleg",
             "De lunch (eten) en de winterjas (kleding) zijn primaire behoeften: die heb je echt nodig om te leven. Het hoesje en het festival zijn secundaire behoeften: die maken je leven leuker. Lucas heeft te weinig geld voor alles, dus koopt hij eerst wat hij echt nodig heeft.",
             ["lunch en winterjas zijn primaire behoeften: nodig om te leven", "hoesje en festival zijn secundair; met te weinig geld koop je eerst wat je echt nodig hebt"])

    keuzes(b, "everschil", 2, "Waardoor verschillen ze?", "Waardoor verschillen de behoeften vooral?", ["Leeftijd", "Budget", "Hobby's en interesses", "Vrienden"], [
        ("Een peuter wil een knuffel, zijn vader een boormachine.", 0), ("Een man van 80 wil een rollator, zijn kleindochter een step.", 0),
        ("Iemand met een hoog inkomen koopt een dure auto.", 1), ("Een student met weinig geld koopt tweedehands kleding.", 1),
        ("Daan zit op voetbal en wil nieuwe voetbalschoenen.", 2), ("Omdat iedereen in haar groep die jas draagt, wil Fenna hem ook.", 3)],
        ["Behoeften verschillen door leeftijd, budget, hobby's en interesses en wat je vrienden doen."])
    b.uitleg("everschil", 3, "Twee broers", "Tim (8) en zijn broer Jesse (17) krijgen allebei €50. Tim koopt LEGO. Jesse spaart voor een scooter, want al zijn vrienden hebben er een. Leg met twee oorzaken uit waarom hun behoeften verschillen.", "Uitleg",
             "Leeftijd: een kind van 8 wil andere dingen dan iemand van 17. Vrienden: Jesse wil een scooter omdat zijn vrienden er een hebben.",
             ["leeftijd: Tim is 8 en Jesse 17, zij willen andere dingen", "vrienden: Jesse wil een scooter omdat zijn vrienden er een hebben"])

    b.gf("ezelf", 1, [("Zelf je band plakken is zelfvoorziening.", True), ("Bij zelfvoorziening koop je iets in een winkel.", False),
                      ("Een voordeel van zelfvoorziening is dat het minder geld kost.", True)],
         ["Bij zelfvoorziening maak of doe je iets zelf in plaats van het te kopen."])
    keuzes(b, "ezelf", 2, "Zelf doen of kopen?", "Is het zelfvoorziening of koop je een goed of dienst?", ["Zelfvoorziening", "Je koopt een goed of dienst"], [
        ("Je laat je fiets maken bij de fietsenmaker.", 1), ("Je verft zelf je kamer.", 0), ("Je bestelt een pizza.", 1),
        ("Je naait zelf een knoop aan je jas.", 0), ("Je laat je nagels doen in een salon.", 1), ("Je wast de auto zelf in plaats van naar de wasstraat te gaan.", 0)],
        ["Zelfvoorziening: zelf iets maken of doen in plaats van het te kopen."])
    b.uitleg("ezelf", 3, "Een moestuin", "De familie Janssen eet in de zomer groente uit hun eigen moestuin. In de winter kopen ze groente in de supermarkt. Leg uit wanneer ze aan zelfvoorziening doen en wanneer ze consument zijn. Noem ook een voordeel van de moestuin.", "Uitleg",
             "In de zomer doen ze aan zelfvoorziening: ze maken de groente zelf in plaats van die te kopen. In de winter zijn ze consument: ze kopen goederen voor zichzelf. Een voordeel van de moestuin: het kost minder geld.",
             ["zomer: zelfvoorziening (zelf maken in plaats van kopen); winter: consument (groente kopen)", "voordeel: het kost minder geld"])

    reken(b, "eproc", 1, "Korting", "Op een skateboard van €75 krijg je 20% korting.",
          [("Hoeveel euro korting krijg je?", D(15), "Korting", "€", "(20 : 100) × 75 = €15,00"),
           ("Wat is de nieuwe prijs?", D(60), "Nieuwe prijs", "€", "75 − 15 = €60,00")])
    reken(b, "eproc", 2, "Procenten", "Schrijf bij elke vraag je berekening op.",
          [("Van de 32 leerlingen in de bus zitten er 12 in klas 2. Hoeveel procent is dat?", D("37.5"), "Klas 2", "%", "(12 : 32) × 100 = 37,5%"),
           ("Een spelcomputer kostte €320 en kost nu €272. Met hoeveel procent is de prijs gedaald?", D(15), "Daling", "%", "(320 − 272) : 320 × 100 = 15%")])
    assert rnd(D("129.95") * D("0.35"), 2) == D("45.48") and rnd(D("84.47") * D("0.9"), 2) == D("76.02")
    reken(b, "eproc", 3, "Uitverkoop", "Een jas kost €129,95. In de uitverkoop krijg je 35% korting. Bij de kassa krijg je over de nieuwe prijs nog eens 10% extra korting.",
          [("Hoeveel euro is de korting van 35%?", D("45.48"), "Korting", "€", "(35 : 100) × 129,95 = €45,48"),
           ("Wat is de prijs na de korting van 35%?", D("84.47"), "Na 35%", "€", "129,95 − 45,48 = €84,47"),
           ("Wat betaal je na de extra korting van 10%?", D("76.02"), "Na 10% extra", "€", "84,47 − (10 : 100) × 84,47 = 84,47 − 8,45 = €76,02"),
           ("Hoeveel procent korting heb je in totaal gekregen? Rond af op één decimaal.", D("41.5"), "Totaal", "%", "(129,95 − 76,02) : 129,95 × 100 = 41,5%. Dus niet 35 + 10 = 45%.")])


def p14(b):
    keuzes(b, "einfo", 1, "Onafhankelijk?", "Is de informatie onafhankelijk of niet?", ["Onafhankelijk", "Niet onafhankelijk"], [
        ("De Consumentenbond test tien stofzuigers.", 0), ("Een influencer krijgt geld om een parfum aan te prijzen.", 1), ("Op de website van het merk staat dat hun speaker de beste is.", 1),
        ("Deskundigen vergelijken de accu van twintig telefoons.", 0), ("Een advertentie van een fietsmerk op Instagram.", 1), ("Een vergelijkend warenonderzoek naar fietshelmen.", 0)],
        ["Onafhankelijk: niet betaald door het merk. Reclame en betaalde reviews zijn dat niet."])
    b.gf("einfo", 2, [("'Beste koop' betekent: goede kwaliteit voor een lage prijs.", True), ("'Beste uit de test' betekent: het goedkoopste product.", False),
                      ("De Consumentenbond wordt betaald door de merken die ze testen.", False), ("Bij een vergelijkend warenonderzoek testen deskundigen producten van verschillende merken.", True)],
         ["'Beste uit de test': het product scoorde het hoogst in de test.", "De Consumentenbond wordt niet betaald door de merken; daarom is de informatie eerlijk."])
    b.uitleg("einfo", 3, "Twee keurmerken", "Bij een test van tien stofzuigers krijgt stofzuiger A het keurmerk 'Beste uit de test' en stofzuiger B het keurmerk 'Beste koop'. Lars heeft niet veel geld. Leg uit wat de twee keurmerken betekenen en welke stofzuiger het best bij Lars past.", "Uitleg",
             "'Beste uit de test': A scoorde het hoogst in de test. 'Beste koop': B heeft goede kwaliteit voor een lage prijs. Lars heeft niet veel geld, dus B past het best bij hem.",
             ["'Beste uit de test': hoogste score; 'Beste koop': goede kwaliteit voor een lage prijs", "Lars kiest B, want hij heeft niet veel geld"])

    b.gf("egarantie", 1, [("In de EU heb je minstens 2 jaar garantie op elektronica.", True), ("Fabrieksgarantie is extra garantie die het merk zelf geeft.", True),
                          ("Als je een product laat vallen, heb je altijd recht op een nieuw product.", False)],
         ["Laten vallen is geen normaal gebruik: dan heb je geen recht op een nieuw product."])
    keuzes(b, "egarantie", 2, "Recht op garantie?", "Heb je recht op reparatie, een nieuw product of je geld terug?", ["Wel recht", "Geen recht"], [
        ("Na 8 maanden gaat de rits van je nieuwe jas kapot, terwijl je hem normaal droeg.", 0), ("Je gooit je controller boos tegen de muur.", 1),
        ("Een nieuwe wasmachine lekt na drie weken.", 0), ("Je laat je koptelefoon in bad vallen.", 1),
        ("Een laptop gaat na een jaar niet meer aan, terwijl je hem normaal gebruikte.", 0), ("Je stapt per ongeluk op je zonnebril.", 1)],
        ["Recht heb je als het product bij normaal gebruik kapotgaat. Vallen, gooien en erop stappen is geen normaal gebruik."])
    b.uitleg("egarantie", 3, "Een kapotte speaker", "Lieke koopt in een winkel een speaker. Na 10 maanden doet hij het niet meer, terwijl ze hem normaal gebruikte. De winkel zegt: 'Daarvoor moet je bij het merk zijn.' Leg uit of de winkel gelijk heeft en waar Lieke recht op heeft.", "Uitleg",
             "De winkel heeft geen gelijk. Een product moet deugdelijk zijn: bij normaal gebruik een redelijke tijd meegaan. Lieke haalt haar recht bij de winkel waar ze de speaker kocht. Ze heeft recht op reparatie, een nieuwe speaker of haar geld terug.",
             ["geen gelijk: je haalt je recht bij de winkel waar je het kocht", "recht op reparatie, een nieuw product of je geld terug"])

    b.gf("ewet", 1, [("De NVWA controleert of de Warenwet wordt nageleefd.", True), ("De Warenwet zorgt ervoor dat producten, zoals eten, veilig zijn.", True),
                     ("De NVWA is een merk dat eten maakt.", False)],
         ["De NVWA is de Nederlandse Voedsel- en Warenautoriteit: zij controleert."])
    b.gf("ewet", 2, [("Een houdbaarheidsdatum laat zien tot wanneer eten veilig en goed is.", True), ("De NVWA controleert de hygiëne in restaurants.", True),
                     ("De Warenwet regelt hoeveel garantie je op een telefoon krijgt.", False)],
         ["De Warenwet gaat over veilige producten, zoals eten."])
    b.uitleg("ewet", 3, "Controle", "Een inspecteur controleert de keuken van een restaurant op hygiëne. Een andere inspecteur kijkt of eten in een supermarkt veilig is. Welke organisatie doet deze controles en welke wet hoort daarbij? Leg uit waarom dat belangrijk is voor consumenten.", "Uitleg",
             "De NVWA (Nederlandse Voedsel- en Warenautoriteit) doet de controles. Zij controleert of de Warenwet wordt nageleefd. Die wet zorgt dat producten, zoals eten, veilig zijn. Zo beschermt de overheid consumenten met wetten en controles.",
             ["de NVWA controleert of de Warenwet wordt nageleefd", "de Warenwet zorgt dat producten veilig zijn: zo worden consumenten beschermd"])

    reken(b, "egem", 1, "Gym", "Je cijfers voor gym zijn 6, 8, 7 en 9.",
          [("Bereken je gemiddelde.", D("7.5"), "Gemiddelde", "", "(6 + 8 + 7 + 9) : 4 = 30 : 4 = 7,5")])
    reken(b, "egem", 2, "Twee toetsen", "Je haalt een 4,5 voor een toets die 1 keer meetelt en een 7,5 voor een toets die 2 keer meetelt.",
          [("Bereken je gewogen gemiddelde.", D("6.5"), "Gewogen", "", "(1 × 4,5 + 2 × 7,5) : 3 = 19,5 : 3 = 6,5"),
           ("Wat was je gemiddelde als beide toetsen 1 keer meetelden?", D(6), "Gewoon", "", "(4,5 + 7,5) : 2 = 6,0")])
    tab = [["", "Geluid (telt 3×)", "Accu (telt 2×)", "Prijs (telt 1×)"], ["Koptelefoon A", "8", "6", "7"], ["Koptelefoon B", "7", "9", "5"]]
    reken(b, "egem", 3, "Twee koptelefoons", "Bij een test krijgen twee koptelefoons cijfers. Het geluid telt 3 keer, de accu 2 keer en de prijs 1 keer. Rond af op één decimaal.",
          [("Bereken het gewogen gemiddelde van koptelefoon A.", rnd(D(43) / 6, 1), "A", "", "(3 × 8 + 2 × 6 + 1 × 7) : 6 = 43 : 6 = 7,2"),
           ("Bereken het gewogen gemiddelde van koptelefoon B.", rnd(D(44) / 6, 1), "B", "", "(3 × 7 + 2 × 9 + 1 × 5) : 6 = 44 : 6 = 7,3"),
           ("Bereken het gewone gemiddelde van koptelefoon A.", D(7), "A gewoon", "", "(8 + 6 + 7) : 3 = 7,0. Gewogen scoort B hoger, maar gewoon gemiddeld scoren ze allebei 7,0.")], tabel=tab)


maak("j2h1", "1", "Wat heb je nodig?", PARS, ONDERWERPEN, vul)
