# Vragenbank hoofdstuk 4 "Kies je voor zekerheid?" (3 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j3h4/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j3h4.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "z": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="4.1", t="Waarom verzeker je dat?"), dict(id="4.2", t="Wat is er thuis verzekerd?"), dict(id="4.3", t="Rij schadevrij!"), dict(id="4.4", t="Zorg voor een zorgverzekering!")]
ONDERWERPEN = [
 dict(id="zbasis", par="4.1", t="Premie, polis, dekking en eigen risico", tip="Verzekeren: je betaalt premie, en bij schade betaalt de verzekeraar. Polis: het bewijs met de afspraken. Dekking: wat de verzekering vergoedt en tot welk bedrag. Eigen risico: het deel van de schade dat je zelf betaalt. Een hoger eigen risico geeft een lagere premie."),
 dict(id="zrisico", par="4.1", t="Risico, onzeker voorval en de AVP", tip="Risico: de kans dat je schade krijgt. Hoe groter de kans, hoe hoger de premie. Je kunt je alleen verzekeren tegen een onzeker voorval; opzet telt niet. Aansprakelijk: je bent verantwoordelijk en moet de schade betalen. AVP: vergoedt schade die jij per ongeluk aan anderen toebrengt."),
 dict(id="zkosten", par="4.1", rek=True, t="Verzekeringskosten", tip="Verzekeringskosten = premie + poliskosten + assurantiebelasting. Poliskosten: eenmalig, voor het opmaken van de polis. Assurantiebelasting: een percentage van premie + poliskosten; die gaat naar het Rijk."),
 dict(id="zhuis", par="4.2", t="Inboedel en opstal", tip="Inboedel: alle losse spullen in je huis. Opstalverzekering: schade aan het huis zelf, zoals door brand of storm. Een huurder heeft alleen een inboedelverzekering nodig. Nieuwwaarde: wat dezelfde spullen nieuw kosten. Herbouwwaarde: wat nodig is om het huis opnieuw te bouwen; de grond telt niet mee. Indexering: het verzekerde bedrag gaat elk jaar mee met de prijzen."),
 dict(id="zkans", par="4.2", rek=True, t="Kans op schade en premie opstal", tip="Kans op schade = (aantal schades : aantal verzekerden) × 100. Premie opstalverzekering = (percentage : 100) × verzekerd bedrag."),
 dict(id="zonder", par="4.2", rek=True, t="Onderverzekerd", tip="Onderverzekerd: het verzekerde bedrag is lager dan de echte waarde. Je krijgt dan maar een deel van de schade. Uitkering = (verzekerd bedrag : werkelijke waarde) × schade."),
 dict(id="zauto", par="4.3", t="WA, casco en allrisk", tip="WA: verplicht voor elk motorvoertuig; vergoedt alleen schade aan anderen. Casco: schade aan je eigen auto, ook bij diefstal. Allrisk: WA en casco samen. De premie van de casco hangt af van de cataloguswaarde: de prijs van de auto toen hij nieuw was."),
 dict(id="zbonus", par="4.3", rek=True, t="No-claimkorting en de bonus-malusladder", tip="Schadevrije jaren: jaren zonder claim. No-claimkorting (bonus): korting op de premie. Zonder schade ga je een trede omhoog; na een claim zak je (malus is een toeslag). Nettopremie = brutopremie − ((kortingspercentage : 100) × brutopremie)."),
 dict(id="zzorg", par="4.4", t="Basisverzekering en aanvullende verzekering", tip="Basisverzekering: verplicht voor iedereen in Nederland, voor bijvoorbeeld huisarts, ziekenhuis en medicijnen. Aanvullende verzekering: extra zorg, zoals tandarts of fysiotherapie; niet verplicht. Eigen risico: het eerste deel van je zorgkosten per jaar betaal je zelf, behalve voor de huisarts."),
 dict(id="zsolid", par="4.4", t="Solidariteit, acceptatieplicht en zorgtoeslag", tip="Solidariteit: iedereen betaalt mee, ook wie weinig zorg nodig heeft. Acceptatieplicht: een verzekeraar moet iedereen aannemen voor de basisverzekering; voor een aanvullende verzekering mag hij weigeren. Zorgtoeslag: een bijdrage van de overheid in de zorgpremie, voor mensen met een lager inkomen."),
 dict(id="zzkost", par="4.4", rek=True, t="Zorgkosten per jaar", tip="Zorgkosten per jaar = (maandpremie × 12) + betaald eigen risico. Voor de huisarts betaal je geen eigen risico. Premie die je zelf betaalt = premie − zorgtoeslag."),
]
LADDER = [[0, 0], [1, 10], [2, 20], [3, 30], [4, 40], [5, 45], [6, 50], [7, 55], [8, 60], [9, 65], [10, 70]]  # dezelfde voorbeeldladder als reken.js


def ladder(van, tot):
    return [["Schadevrije jaren", "Korting op de brutopremie"]] + [[str(j), "%d%%" % k] for j, k in LADDER[van:tot + 1]]


def vul(b):
    quiz(b, "j3h4", [
        "zbasis", "zbasis", "zbasis", "zbasis", "zbasis:2", "zbasis:2", "zrisico:2", "zrisico", "zrisico", "zkosten",  # 0-9
        "zkosten", "zkosten:2", "zhuis", "zhuis", "zhuis:2", "zhuis", "zhuis:2", "zkans", "zonder", "zonder",         # 10-19
        "zonder:2", "zhuis:2", "zauto", "zauto", "zauto:2", "zauto", "zauto", "zauto:2", "zauto:2", "zbonus",          # 20-29
        "zbonus:2", "zbonus", "zbonus", "zbonus:2", "zzorg", "zzorg", "zzorg", "zzorg:2", "zzorg:2", "zsolid",          # 30-39
        "zsolid", "zsolid:2", "zsolid", "zsolid:2"])                                                                    # 40-43
    p41(b)
    p42(b)
    p43(b)
    p44(b)


def p41(b):
    keuzes(b, "zbasis", 1, "Welk begrip?", "Bij welk begrip hoort het?", ["Premie", "Polis", "Dekking", "Eigen risico"], [
        ("Je betaalt €9 per maand voor je reisverzekering.", 0), ("Hierin staat dat je fiets alleen verzekerd is als hij op slot stond.", 1),
        ("De verzekering vergoedt alleen diefstal, geen beschadiging.", 2), ("Van elke schade betaal je zelf de eerste €150.", 3),
        ("Het bewijs dat je verzekerd bent.", 1), ("Het bedrag dat je elk jaar aan de verzekeraar betaalt.", 0)],
        ["Premie: wat je betaalt om verzekerd te zijn. Polis: het bewijs met de afspraken. Dekking: wat er vergoed wordt. Eigen risico: wat je zelf betaalt van de schade."])
    b.gf("zbasis", 2, [("In de polis staan je rechten en plichten.", True), ("De premie is het deel van de schade dat je zelf betaalt.", False),
                       ("Schade €250, eigen risico €100: de verzekeraar betaalt €150.", True)],
         ["Het deel van de schade dat je zelf betaalt, is het eigen risico. De premie betaal je om verzekerd te zijn."])
    b.uitleg("zbasis", 3, "Een eigen risico kiezen", "Ilias kiest voor zijn inboedelverzekering een eigen risico van €250 in plaats van €0. Leg uit wat het voordeel en wat het nadeel hiervan is.", "Uitleg",
             "Voordeel: zijn premie wordt lager. Nadeel: bij schade betaalt hij zelf de eerste €250.",
             ["voordeel: een lagere premie", "nadeel: bij schade betaalt hij zelf de eerste €250"])

    b.mc("zrisico", 1, "Wat is een onzeker voorval?", "Iets waarvan je niet weet of het gebeurt", ["Iets wat elk jaar zeker gebeurt", "Schade die je met opzet maakt", "Een bedrag dat je elke maand betaalt"],
         "Je kunt je alleen verzekeren tegen een onzeker voorval: je weet niet of en wanneer het gebeurt.")
    b.gf("zrisico", 2, [("Je kunt je verzekeren tegen schade die je met opzet maakt.", False), ("Hoe groter de kans op schade, hoe hoger de premie.", True),
                        ("De AVP vergoedt schade aan je eigen spullen.", False), ("Als je aansprakelijk bent, moet je de schade betalen.", True)],
         ["Opzet telt niet: dat is geen onzeker voorval.", "De AVP vergoedt schade die jij per ongeluk aan anderen toebrengt."])
    b.uitleg("zrisico", 3, "Botsing met een skateboard", "Jens rijdt op zijn skateboard per ongeluk tegen de fiets van een voorbijganger. De fiets is kapot. Leg uit wie aansprakelijk is en welke verzekering de schade kan vergoeden.", "Uitleg",
             "Jens is aansprakelijk: hij heeft de schade veroorzaakt en is ervoor verantwoordelijk. De AVP vergoedt schade die je per ongeluk aan anderen toebrengt.",
             ["Jens is aansprakelijk, want hij heeft de schade veroorzaakt", "de AVP vergoedt schade die je per ongeluk aan anderen toebrengt"])

    reken(b, "zkosten", 1, "Een reisverzekering", "Je sluit een reisverzekering af. De premie is €40,00. De poliskosten zijn €5,00. De assurantiebelasting is 21%.",
          [("Bereken de assurantiebelasting.", D("9.45"), "Assurantiebelasting", "€", "(21 : 100) × (40 + 5) = €9,45"),
           ("Bereken de verzekeringskosten.", D("54.45"), "Verzekeringskosten", "€", "(premie + poliskosten) + assurantiebelasting = 45 + 9,45 = €54,45")])
    tab = [["Waarde van de fiets", "Regio 1", "Regio 2"], ["tot €500", "€28", "€36"], ["€500 tot €1.000", "€45", "€58"], ["€1.000 tot €1.500", "€62", "€80"]]
    reken(b, "zkosten", 2, "Een fietsverzekering", "Ayoub verzekert een fiets van €850. Hij woont in regio 2. In de tabel staat de premie per jaar. De poliskosten zijn eenmalig €4,00. De assurantiebelasting is 21%.",
          [("Bereken hoeveel premie Ayoub in 3 jaar betaalt.", D(174), "Premie in 3 jaar", "€", "jaarpremie uit de tabel × aantal jaren = 58 × 3 = €174,00"),
           ("Bereken de verzekeringskosten in het eerste jaar.", D("75.02"), "Eerste jaar", "€", "58 + 4 = 62. (21 : 100) × 62 = 13,02. 62 + 13,02 = €75,02")], tabel=tab)
    ab = rnd((D(222) + D("7.50")) * D("0.21"))
    reken(b, "zkosten", 3, "Een dierenverzekering", "Fleur verzekert haar hond. De premie is €18,50 per maand. De poliskosten zijn eenmalig €7,50. De assurantiebelasting is 21%.",
          [("Bereken de premie per jaar.", D(222), "Premie per jaar", "€", "18,50 × 12 = €222,00"),
           ("Bereken de assurantiebelasting over het eerste jaar.", ab, "Assurantiebelasting", "€", "(21 : 100) × (222 + 7,50) = €48,20"),
           ("Bereken de verzekeringskosten in het eerste jaar.", D("229.50") + ab, "Eerste jaar", "€", "222 + 7,50 + 48,20 = €277,70"),
           ("Bereken de verzekeringskosten in het tweede jaar.", D(222) * D("1.21"), "Tweede jaar", "€", "Geen poliskosten meer. 222 + (21 : 100) × 222 = €268,62")])


def p42(b):
    keuzes(b, "zhuis", 1, "Inboedel of opstal?", "Welke verzekering vergoedt de schade?", ["Inboedelverzekering", "Opstalverzekering"], [
        ("Na een waterlek is je bank kapot.", 0), ("Door een storm valt de schoorsteen van het huis om.", 1), ("Door brand zijn je kleren en je bed verloren.", 0),
        ("De bliksem slaat in en er zit een gat in de muur.", 1), ("Je fiets wordt uit de schuur gestolen.", 0), ("Bij een inbraak wordt de voordeur van je koophuis opengebroken.", 1)],
        ["Inboedel: de losse spullen in huis. Opstal: het huis zelf, zoals muren, dak en deuren."])
    b.uitleg("zhuis", 3, "Lager dan de verkoopprijs", "Een huis wordt verkocht voor €400.000. Het is verzekerd voor een herbouwwaarde van €280.000. Leg uit waarom de herbouwwaarde lager is dan de verkoopprijs.", "Uitleg",
             "De herbouwwaarde is wat nodig is om het huis opnieuw te bouwen. De grond brandt niet af, dus die telt niet mee. In de verkoopprijs zit de grond wel, daarom is de herbouwwaarde lager.",
             ["herbouwwaarde: wat nodig is om het huis opnieuw te bouwen", "de grond telt niet mee (die brandt niet af), maar zit wel in de verkoopprijs"])

    reken(b, "zkans", 1, "Hoe groot is de kans?", "Een verzekeraar heeft 4.000 klanten. Dit jaar hebben 60 klanten schade.",
          [("Bereken de kans op schade.", rnd(D(60) / 4000 * 100, 1), "Kans op schade", "%", "(aantal schades : aantal verzekerden) × 100 = (60 : 4.000) × 100 = 1,5%")])
    reken(b, "zkans", 1, "De opstalverzekering", "Een huis is verzekerd voor €250.000. De premie van de opstalverzekering is 0,08% per jaar.",
          [("Bereken de premie per jaar.", D(200), "Premie", "€", "(percentage : 100) × verzekerd bedrag = (0,08 : 100) × 250.000 = €200,00")])
    reken(b, "zkans", 2, "Fietsen en huizen", "Een verzekeraar heeft 18.000 klanten met een fietsverzekering. Er komen 540 claims binnen. Een huis is verzekerd voor €360.000; de premie van de opstalverzekering is 0,07% per jaar.",
          [("Bereken de kans op schade bij de fietsverzekering.", D(3), "Kans op schade", "%", "(540 : 18.000) × 100 = 3%"),
           ("Bereken de premie van de opstalverzekering per jaar.", D(252), "Premie opstal", "€", "(0,07 : 100) × 360.000 = €252,00")])
    reken(b, "zkans", 3, "Wat moet de premie zijn?", "Een verzekeraar heeft 25.000 klanten met een inboedelverzekering. In één jaar hebben 750 klanten schade. Een schade kost gemiddeld €1.200.",
          [("Bereken de kans op schade.", D(3), "Kans op schade", "%", "(750 : 25.000) × 100 = 3%"),
           ("Bereken hoeveel de verzekeraar in totaal aan schade betaalt.", D(900000), "Totale schade", "€", "750 × 1.200 = €900.000,00"),
           ("Bereken hoeveel premie elke klant minstens moet betalen om alle schade te betalen.", D(36), "Premie per klant", "€", "900.000 : 25.000 = €36,00")])

    b.mc("zonder", 2, "Je inboedel is €50.000 waard. Je bent verzekerd voor €40.000. De schade is €5.000. Wat keert de verzekeraar uit?", "€4.000", ["€5.000", "€1.000", "€10.000"],
         "(40.000 : 50.000) × 5.000 = €4.000")
    reken(b, "zonder", 1, "Te laag verzekerd", "De inboedel van Sara is €45.000 waard. Ze is verzekerd voor €36.000. Door een lekkage is er €2.500 schade.",
          [("Bereken hoeveel de verzekeraar uitkeert.", D(2000), "Uitkering", "€", "(verzekerd bedrag : werkelijke waarde) × schade = (36.000 : 45.000) × 2.500 = €2.000,00")])
    reken(b, "zonder", 2, "Inbraak bij familie Kok", "De inboedel van familie Kok is €72.000 waard. De familie is verzekerd voor €54.000. Na een inbraak is er €8.400 schade.",
          [("Bereken voor welk bedrag de familie onderverzekerd is.", D(18000), "Onderverzekerd", "€", "72.000 − 54.000 = €18.000,00"),
           ("Bereken hoeveel de verzekeraar uitkeert.", D(6300), "Uitkering", "€", "(54.000 : 72.000) × 8.400 = €6.300,00"),
           ("Bereken hoeveel de familie zelf betaalt.", D(2100), "Zelf betalen", "€", "8.400 − 6.300 = €2.100,00")])
    reken(b, "zonder", 3, "Ongemerkt onderverzekerd", "Twee jaar geleden verzekerde Thomas zijn inboedel voor €50.000. Dat was toen ook de waarde. Zijn verzekering heeft geen indexering. Nu is zijn inboedel €62.500 waard. Door een waterlek is er €7.500 schade.",
          [("Bereken met hoeveel procent de waarde van zijn inboedel is gestegen.", D(25), "Stijging", "%", "(62.500 − 50.000) : 50.000 × 100 = 25%"),
           ("Bereken hoeveel de verzekeraar uitkeert.", D(6000), "Uitkering", "€", "(50.000 : 62.500) × 7.500 = €6.000,00"),
           ("Bereken hoeveel Thomas zelf betaalt.", D(1500), "Zelf betalen", "€", "7.500 − 6.000 = €1.500,00. Met indexering was het verzekerde bedrag meegestegen.")])


def p43(b):
    keuzes(b, "zauto", 1, "WA of casco?", "Welke verzekering vergoedt deze schade: de WA-verzekering of de cascoverzekering?", ["WA-verzekering", "Cascoverzekering"], [
        ("Bij het inparkeren raak je een geparkeerde bus.", 0), ("Je rijdt zelf tegen een paal en je eigen bumper is kapot.", 1),
        ("Je opent je portier tegen een fietser en zijn fiets is beschadigd.", 0), ("Je rijdt met je auto de sloot in.", 1),
        ("Je rijdt de schutting van de buren omver.", 0), ("Een steen maakt een barst in je eigen voorruit.", 1)],
        ["WA: schade aan anderen. Casco: schade aan je eigen auto."])
    b.gf("zauto", 2, [("Allrisk is WA en casco samen.", True), ("Een cascoverzekering is wettelijk verplicht.", False),
                      ("De premie van de casco hangt af van de cataloguswaarde.", True), ("Met alleen WA krijg je schade aan je eigen auto vergoed.", False)],
         ["Alleen de WA-verzekering is verplicht.", "WA vergoedt alleen schade aan anderen."])
    b.uitleg("zauto", 3, "WA of allrisk?", "Noor koopt een oude tweedehands auto van €2.500. Ze twijfelt tussen alleen een WA-verzekering en een allriskverzekering. Leg uit wat het verschil is en welke keuze voor deze auto logisch is.", "Uitleg",
             "WA is verplicht en vergoedt alleen schade aan anderen. Allrisk is WA en casco samen: ook schade aan je eigen auto wordt vergoed, maar de premie is hoger. Voor een goedkope auto is alleen WA logisch: de schade aan de eigen auto kan nooit meer kosten dan de lage waarde van de auto.",
             ["WA: alleen schade aan anderen; allrisk: ook schade aan je eigen auto (hogere premie)", "alleen WA is logisch, omdat de auto weinig waard is"])

    reken(b, "zbonus", 1, "Vier jaar schadevrij", "De brutopremie van de autoverzekering van Ruben is €720,00 per jaar. Hij heeft 4 schadevrije jaren en krijgt daarom 40% korting.",
          [("Bereken de korting in euro's.", D(288), "Korting", "€", "(40 : 100) × 720 = €288,00"),
           ("Bereken de nettopremie.", D(432), "Nettopremie", "€", "brutopremie − korting = 720 − 288 = €432,00")])
    reken(b, "zbonus", 2, "De ladder van Bram", "De brutopremie van Bram is €1.080,00 per jaar. Bram heeft 7 schadevrije jaren. Gebruik de tabel.",
          [("Bereken de nettopremie van Bram.", D(486), "Nettopremie", "€", "Bij 7 jaar hoort 55% korting. 1.080 − (55 : 100) × 1.080 = 1.080 − 594 = €486,00"),
           ("Bram rijdt nog een jaar zonder schade. Bereken zijn nieuwe nettopremie.", D(432), "Volgend jaar", "€", "8 jaar: 60% korting. 1.080 − (60 : 100) × 1.080 = €432,00")], tabel=ladder(4, 9))
    reken(b, "zbonus", 3, "Claimen of niet?", "De brutopremie van Yara is €840,00 per jaar. Ze heeft 6 schadevrije jaren. Ze maakt een deuk van €300,00 in een andere auto. Als ze die schade claimt, zakt ze naar 2 schadevrije jaren. Gebruik de tabel.",
          [("Bereken de nettopremie van Yara nu.", D(420), "Nu", "€", "6 jaar: 50% korting. 840 − 420 = €420,00"),
           ("Bereken de nettopremie als ze de schade claimt.", D(672), "Na de claim", "€", "2 jaar: 20% korting. 840 − (20 : 100) × 840 = 840 − 168 = €672,00"),
           ("Bereken hoeveel premie ze door de claim het eerste jaar meer betaalt.", D(252), "Meer premie", "€", "672 − 420 = €252,00")], tabel=ladder(1, 7))


def p44(b):
    b.mc("zzorg", 1, "Welke zorg zit in de basisverzekering?", "Medicijnen", ["Fysiotherapie", "De tandarts", "Een fitnessabonnement"],
         "Basisverzekering: onder andere de huisarts, het ziekenhuis en medicijnen.")
    b.gf("zzorg", 2, [("Een aanvullende verzekering is niet verplicht.", True), ("Voor de huisarts betaal je eigen risico.", False),
                      ("Door het eigen risico gaan mensen bewuster om met zorg.", True), ("Iedereen in Nederland moet een aanvullende verzekering hebben.", False)],
         ["Voor de huisarts geldt het eigen risico niet.", "Alleen de basisverzekering is verplicht."])
    b.uitleg("zzorg", 3, "Eigen risico", "Leg uit waarom er een eigen risico is bij de zorgverzekering. Leg ook uit waarom het eigen risico niet geldt voor de huisarts.", "Uitleg",
             "Door het eigen risico betalen mensen zelf het eerste deel van hun zorgkosten. Zo gaan ze bewuster om met zorg. Voor de huisarts geldt het niet, zodat mensen met klachten gewoon naar de huisarts blijven gaan.",
             ["mensen gaan bewuster om met zorg, omdat ze het eerste deel zelf betalen", "voor de huisarts niet, zodat mensen met klachten wel naar de huisarts gaan"])

    b.gf("zsolid", 2, [("Iemand die jong en gezond is, betaalt dezelfde basispremie als iemand die oud en ziek is.", True), ("Zorgtoeslag krijg je van de zorgverzekeraar.", False),
                       ("De acceptatieplicht geldt voor de basisverzekering.", True)],
         ["Zorgtoeslag is een bijdrage van de overheid."])
    b.uitleg("zsolid", 3, "Wel of niet weigeren", "Een verzekeraar moet iemand met een ernstige ziekte aannemen voor de basisverzekering. Voor een aanvullende verzekering mag hij die persoon weigeren. Leg uit waarom dit verschil er is.", "Uitleg",
             "Voor de basisverzekering geldt de acceptatieplicht: iedereen moet verzekerd zijn, dus de verzekeraar moet iedereen aannemen. Een aanvullende verzekering is niet verplicht; daar geldt geen acceptatieplicht, dus de verzekeraar mag iemand weigeren.",
             ["basisverzekering: verplicht, met acceptatieplicht: iedereen aannemen", "aanvullende verzekering: niet verplicht, geen acceptatieplicht, weigeren mag"])

    reken(b, "zzkost", 1, "Premie per jaar", "Jamal betaalt €152,00 premie per maand voor zijn basisverzekering. Dit jaar heeft hij €120,00 eigen risico betaald.",
          [("Bereken de premie per jaar.", D(1824), "Premie per jaar", "€", "152 × 12 = €1.824,00"),
           ("Bereken zijn zorgkosten dit jaar.", D(1944), "Zorgkosten", "€", "(maandpremie × 12) + betaald eigen risico = 1.824 + 120 = €1.944,00")])
    reken(b, "zzkost", 2, "Een ziekenhuisbezoek", "Eva betaalt €148,75 premie per maand. Haar eigen risico is €385,00 per jaar. Dit jaar heeft ze €260,00 ziekenhuiskosten.",
          [("Bereken de premie per jaar.", D("148.75") * 12, "Premie per jaar", "€", "148,75 × 12 = €1.785,00"),
           ("Hoeveel eigen risico betaalt Eva dit jaar?", D(260), "Eigen risico", "€", "De kosten (€260) zijn lager dan het eigen risico (€385): ze betaalt €260,00."),
           ("Bereken haar zorgkosten dit jaar.", D(2045), "Zorgkosten", "€", "1.785 + 260 = €2.045,00")])
    reken(b, "zzkost", 3, "Basis, aanvullend en toeslag", "Meneer Smit betaalt €151,50 per maand voor de basisverzekering en €24,50 per maand voor een aanvullende verzekering. Hij krijgt €104,00 zorgtoeslag per maand. Zijn eigen risico is €385,00. Dit jaar heeft hij €1.450,00 ziekenhuiskosten en €90,00 huisartskosten.",
          [("Bereken de premie per jaar voor beide verzekeringen samen.", D(2112), "Premie per jaar", "€", "(151,50 + 24,50) × 12 = 176 × 12 = €2.112,00"),
           ("Bereken hoeveel premie hij per jaar zelf betaalt na de zorgtoeslag.", D(864), "Zelf premie", "€", "(176 − 104) × 12 = 72 × 12 = €864,00"),
           ("Hoeveel eigen risico betaalt hij dit jaar?", D(385), "Eigen risico", "€", "Voor de huisarts geldt het eigen risico niet. De ziekenhuiskosten (€1.450) zijn hoger dan €385, dus hij betaalt €385,00."),
           ("Bereken hoeveel hij dit jaar in totaal zelf betaalt aan premie en eigen risico.", D(1249), "Totaal", "€", "864 + 385 = €1.249,00")])


maak("j3h4", "4", "Kies je voor zekerheid?", PARS, ONDERWERPEN, vul)
