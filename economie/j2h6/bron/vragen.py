# Vragenbank hoofdstuk 6 "Wat doet de overheid?" (2 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j2h6/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j2h6.
# Inhoud: de begrippen, leerdoelen, quizvragen en formules van de lesapp (bron/lesapp.json). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "o": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="6.1", t="Wie is de overheid?"), dict(id="6.2", t="Waar zorgt de overheid voor?"), dict(id="6.3", t="Betalen aan de overheid"), dict(id="6.4", t="Is de schatkist goed gevuld?")]
ONDERWERPEN = [
 dict(id="olagen", par="6.1", t="Gemeente, provincie en Rijk", tip="De overheid heeft drie lagen. De gemeente regelt zaken in je woonplaats, zoals je identiteitskaart, het vuilnis en een sportveld; de gemeenteraad bestuurt met de burgemeester en de wethouders. De provincie zorgt voor wegen, natuurbeheer en drinkwater, beslist over de uitbreiding van steden en houdt toezicht op de gemeenten. Het Rijk bestuurt het hele land vanuit Den Haag en maakt wetten. De regering: de koning en de ministers. Ambtenaren werken bij de overheid. Infrastructuur: voorzieningen voor vervoer en communicatie."),
 dict(id="osector", par="6.2", t="Collectieve sector en voorzieningen", tip="Collectieve sector: de overheid en de instellingen van de sociale zekerheid. Particuliere sector: alle burgers en bedrijven; bedrijven proberen winst te maken. Collectieve voorzieningen zijn voor alle burgers; de overheid levert en betaalt ze, zoals wegen en sportvelden."),
 dict(id="ozeker", par="6.2", t="Sociale zekerheid", tip="Sociale zekerheid: een uitkering als je geen of te weinig inkomen hebt. WW als je werkloos wordt, AOW vanaf 67 jaar. Toeslagen voor een laag inkomen, zoals huurtoeslag en zorgtoeslag. Sociale premies worden ingehouden op je brutoloon; daarmee worden de uitkeringen betaald."),
 dict(id="obelast", par="6.3", t="Belastingen en subsidie", tip="Belasting: een verplichte bijdrage aan de overheid. Direct: je betaalt rechtstreeks, zoals inkomstenbelasting en vennootschapsbelasting (over de winst van een bv). Indirect: de belasting zit in de prijs, zoals btw en accijns (op alcohol, brandstof en tabak). Loonbelasting houdt je werkgever in. Niet-belastingontvangsten: boetes en winst van overheidsbedrijven. Subsidie: geld van de overheid om gedrag te stimuleren."),
 dict(id="obtw", par="6.3", rek=True, t="Btw en de consumentenprijs", tip="Btw: 21% voor de meeste producten, 9% voor onder andere eten en drinken. Btw = (percentage : 100) × prijs zonder btw. Consumentenprijs = prijs zonder btw + btw. Terugrekenen: (consumentenprijs : 121) × 100, of : 109."),
 dict(id="obegroot", par="6.4", t="Rijksbegroting, tekort en staatsschuld", tip="Rijksbegroting: de verwachte inkomsten en uitgaven van het Rijk voor het komende jaar. Miljoenennota: de uitleg van de keuzes. Tekort: de uitgaven zijn hoger dan de inkomsten; de staatsschuld stijgt. Overschot: de uitgaven zijn lager; de overheid kan schuld aflossen. Bezuinigen: minder uitgeven. Gaat het slecht met de economie, dan komt er minder belasting binnen en zijn er meer uitkeringen nodig."),
 dict(id="osaldo", par="6.4", rek=True, t="Saldo, miljoenen en miljarden", tip="Saldo = inkomsten − uitgaven; negatief is een tekort. Een miljard is 1.000 miljoen: miljoenen = miljarden × 1.000. Deel in procenten = (deel : geheel) × 100."),
]


def vul(b):
    quiz(b, "j2h6", [
        "olagen", "olagen", "olagen", "olagen", "olagen", "olagen", "olagen:2", "olagen", "olagen", "olagen",                          # 0-9
        "olagen", "olagen:2", "olagen:2", "osector:2", "osector", "osector", "osector", "osector", "osector", "ozeker",                 # 10-19
        "ozeker", "ozeker", "ozeker", "ozeker:2", "osector:2", "osector:2", "obelast", "obelast", "obelast", "obelast:2",               # 20-29
        "obelast", "obelast", "obelast:2", "obtw", "obtw", "obelast", "obelast", "obtw:2", "obtw:2", "obegroot",                        # 30-39
        "obegroot", "obegroot", "obegroot", "obegroot", "osaldo", "obegroot:2", "obegroot:2", "obegroot:2", "obegroot", "obegroot:2",  # 40-49
        "osaldo", "osaldo:2"])                                                                                                           # 50-51
    p61(b)
    p62(b)
    p63(b)
    p64(b)
    extra(b)


def p61(b):
    keuzes(b, "olagen", 1, "Welke laag?", "Welke laag van de overheid doet dit?", ["Gemeente", "Provincie", "Rijk"], [
        ("De gemeenteraad beslist over een nieuw sportveld.", 0), ("Een huwelijk regelen", 0), ("Zorgen voor drinkwater", 1),
        ("Beslissen over de uitbreiding van steden", 1), ("Zorgen voor de veiligheid in het hele land", 2), ("Het land besturen vanuit Den Haag", 2)],
        ["De gemeente regelt zaken in je woonplaats. De provincie bestuurt een deel van het land. Het Rijk bestuurt het hele land."])
    b.gf("olagen", 2, [("De regering bestaat uit de koning en de ministers.", True), ("Een ambtenaar werkt bij de overheid.", True),
                       ("Internet hoort niet bij de infrastructuur.", False), ("De provincie houdt toezicht op de gemeenten.", True)],
         ["Infrastructuur: alle voorzieningen voor vervoer en communicatie, dus ook internet."])
    b.uitleg("olagen", 3, "De nieuwe wijk", "Een stad groeit. Er moet een nieuwe woonwijk komen, met een sportveld voor de bewoners. Noem de drie lagen van de overheid. Leg uit welke laag beslist over de uitbreiding van de stad en welke over het sportveld.", "Uitleg",
             "De overheid bestaat uit de gemeente, de provincie en het Rijk. Over de uitbreiding van de stad beslist de provincie (Provinciale Staten). Over het sportveld beslist de gemeente (de gemeenteraad).",
             ["gemeente, provincie en Rijk", "uitbreiding van de stad: de provincie; sportveld: de gemeente"])


def p62(b):
    keuzes(b, "osector", 1, "Welke sector?", "Hoort het bij de collectieve of de particuliere sector?", ["Collectieve sector", "Particuliere sector"], [
        ("De rijksoverheid", 0), ("Een kapper", 1), ("De instelling die de uitkeringen betaalt", 0), ("Een gezin", 1), ("De provincie", 0), ("Een fietsenfabriek", 1)],
        ["Collectieve sector: de overheid en de instellingen van de sociale zekerheid. Particuliere sector: alle burgers en bedrijven."])
    b.gf("osector", 2, [("Collectieve voorzieningen zijn voor alle burgers.", True), ("Bedrijven in de particuliere sector proberen winst te maken.", True),
                        ("Een supermarkt hoort bij de collectieve sector.", False)],
         ["Een supermarkt is een bedrijf: die hoort bij de particuliere sector."])
    b.uitleg("osector", 3, "Het sportveld en de sportschool", "De gemeente legt een sportveld aan. Ernaast opent een ondernemer een sportschool. Leg uit bij welke sector de gemeente en de sportschool horen. Leg ook uit wat een collectieve voorziening is, met het sportveld als voorbeeld.", "Uitleg",
             "De gemeente hoort bij de collectieve sector, want die is van de overheid. De sportschool hoort bij de particuliere sector: het is een bedrijf dat winst wil maken. Een collectieve voorziening is er voor alle burgers en wordt geleverd en betaald door de overheid, zoals het sportveld.",
             ["gemeente: collectieve sector; sportschool: particuliere sector (wil winst)", "collectieve voorziening: voor alle burgers, de overheid levert en betaalt"])

    keuzes(b, "ozeker", 1, "Welke regeling?", "Welke uitkering of toeslag hoort erbij?", ["WW", "AOW", "Toeslag"], [
        ("Je wordt ontslagen en zoekt nieuw werk.", 0), ("Een fabriek sluit en de werknemers verliezen hun baan.", 0),
        ("Je buurvrouw van 80 krijgt elke maand geld van de overheid.", 1), ("Een man van 68 werkt niet meer.", 1),
        ("Een gezin met een laag inkomen krijgt hulp bij de zorgverzekering.", 2), ("Iemand met een laag inkomen krijgt hulp bij de huur.", 2)],
        ["WW: als je werkloos wordt. AOW: vanaf 67 jaar. Toeslag: hulp bij een laag inkomen, zoals huurtoeslag en zorgtoeslag."])
    b.gf("ozeker", 2, [("Je krijgt AOW vanaf 67 jaar.", True), ("Een sociale premie is een inhouding op je brutoloon.", True),
                       ("Met sociale premies worden wegen aangelegd.", False)],
         ["Met sociale premies worden de uitkeringen betaald."])
    b.uitleg("ozeker", 3, "Ontslagen", "Sanne werkt bij een fabriek. Op haar loonstrook ziet zij inhoudingen voor sociale premies. Na een paar jaar wordt zij ontslagen. Leg uit wat sociale zekerheid is en welke uitkering Sanne krijgt. Leg ook uit wat de sociale premies op haar loonstrook met die uitkering te maken hebben.", "Uitleg",
             "Sociale zekerheid: je krijgt een uitkering als je geen of te weinig inkomen hebt. Sanne krijgt WW, want zij is werkloos. Met de sociale premies, die op het brutoloon van werknemers worden ingehouden, worden de uitkeringen betaald.",
             ["sociale zekerheid: een uitkering bij geen of te weinig inkomen; Sanne krijgt WW", "met sociale premies (inhouding op het brutoloon) worden uitkeringen betaald"])


def p63(b):
    keuzes(b, "obelast", 1, "Direct of indirect?", "Is het een directe of een indirecte belasting?", ["Directe belasting", "Indirecte belasting"], [
        ("Een ondernemer betaalt belasting over zijn inkomen.", 0), ("Btw op een fiets", 1), ("Een bv betaalt belasting over haar winst.", 0),
        ("Accijns op benzine", 1), ("Iemand betaalt inkomstenbelasting.", 0), ("Btw op een brood", 1)],
        ["Een directe belasting betaal je rechtstreeks aan de overheid. Een indirecte belasting zit in de prijs: je betaalt haar via de verkoper."])
    keuzes(b, "obelast", 2, "Belasting of niet?", "Is het een belasting of een niet-belastingontvangst?", ["Belasting", "Niet-belastingontvangst"], [
        ("Loonbelasting", 0), ("Een boete voor door rood rijden", 1), ("Accijns op tabak", 0), ("Winst van een bedrijf van de overheid", 1),
        ("Btw op een laptop", 0), ("Een parkeerboete", 1)],
        ["Belasting is een verplichte bijdrage. Boetes en winst van overheidsbedrijven zijn inkomsten van de overheid, maar geen belasting."])
    b.uitleg("obelast", 3, "Goedkoper met de trein", "De overheid wil dat meer mensen met het openbaar vervoer reizen. Ze geeft daarom geld aan de vervoerders, zodat de kaartjes goedkoper worden. Leg uit wat een subsidie is en waarom de overheid hier subsidie geeft. Leg ook uit wat het verschil is tussen een belasting en een subsidie.", "Uitleg",
             "Een subsidie is een bijdrage in geld van de overheid om bepaald gedrag te stimuleren: hier wil de overheid dat meer mensen met het openbaar vervoer reizen. Belasting is een verplichte bijdrage van burgers en bedrijven aan de overheid; bij subsidie gaat het geld juist van de overheid naar burgers of bedrijven.",
             ["subsidie: geld van de overheid om gedrag te stimuleren (meer reizen met het ov)", "belasting: geld naar de overheid; subsidie: geld van de overheid"])

    reken(b, "obtw", 1, "Een spel", "Een bordspel kost €40 zonder btw. Het btw-tarief is 21%.",
          [("Bereken de consumentenprijs.", D("48.40"), "Consumentenprijs", "€", "btw: (21 : 100) × 40 = €8,40; consumentenprijs: 40 + 8,40 = €48,40")])
    reken(b, "obtw", 2, "Olijfolie en een jas", "Een fles olijfolie kost €8 zonder btw (9%). Een jas kost in de winkel €193,60, inclusief 21% btw.",
          [("Bereken de consumentenprijs van de olijfolie.", D("8.72"), "Olijfolie", "€", "(9 : 100) × 8 = €0,72; 8 + 0,72 = €8,72"),
           ("Bereken de prijs zonder btw van de jas.", D(160), "Jas", "€", "(193,60 : 121) × 100 = €160,00")])
    strikt(b, "obtw", 3, "Hoeveel btw?", "Een fiets kost in de winkel €786,50, inclusief 21% btw. Een zak chips kost €2,18, inclusief 9% btw.",
           [("Bereken de prijs zonder btw van de fiets.", D(650), "Fiets", "€", "(786,50 : 121) × 100 = €650,00"),
            ("Hoeveel btw zit er in de prijs van de fiets?", D("136.50"), "Btw fiets", "€", "786,50 − 650 = €136,50"),
            ("Hoeveel procent van de consumentenprijs van de fiets is btw? Rond af op één decimaal.", rnd(D("136.5") / D("786.5") * 100, 1), "Deel", "%", "136,50 : 786,50 × 100 = 17,4%"),
            ("Bereken de prijs zonder btw van de chips.", D(2), "Chips", "€", "(2,18 : 109) × 100 = €2,00")])


def p64(b):
    keuzes(b, "obegroot", 1, "Tekort of overschot?", "Past het bij een begrotingstekort of een begrotingsoverschot?", ["Begrotingstekort", "Begrotingsoverschot"], [
        ("Inkomsten €280 miljard, uitgaven €295 miljard", 0), ("Inkomsten €310 miljard, uitgaven €302 miljard", 1),
        ("Het saldo is negatief.", 0), ("Het saldo is positief.", 1), ("De staatsschuld stijgt.", 0), ("De overheid kan schuld aflossen.", 1)],
        ["Tekort: de uitgaven zijn hoger dan de inkomsten, de staatsschuld stijgt. Overschot: de uitgaven zijn lager, de overheid kan aflossen."])
    b.gf("obegroot", 2, [("De rijksbegroting gaat over het afgelopen jaar.", False), ("Bezuinigen is minder geld uitgeven.", True),
                         ("In de miljoenennota legt de regering haar keuzes uit.", True), ("Gaat het slecht met de economie, dan komt er minder belasting binnen.", True)],
         ["De rijksbegroting gaat over het komende jaar."])
    b.uitleg("obegroot", 3, "Een goed jaar", "Het gaat goed met de economie: meer mensen hebben werk. Leg uit wat er gebeurt met de inkomsten en met de uitgaven van de overheid. Leg ook uit wat de overheid kan doen als er een begrotingsoverschot is.", "Uitleg",
             "Als meer mensen werken, komt er meer belasting binnen: de inkomsten stijgen. Er zijn minder uitkeringen nodig: de uitgaven dalen. Met een begrotingsoverschot kan de overheid de staatsschuld aflossen.",
             ["meer belasting binnen en minder uitkeringen nodig", "bij een overschot: de staatsschuld aflossen"])

    reken(b, "osaldo", 1, "Het saldo", "De overheid verwacht €305 miljard aan inkomsten en €298 miljard aan uitgaven.",
          [("Bereken het saldo in miljarden euro's. Typ een min-teken bij een tekort.", D(7), "Saldo", "miljard euro", "inkomsten − uitgaven = 305 − 298 = €7 miljard: een overschot")])
    reken(b, "osaldo", 2, "Miljoenen en miljarden", "De overheid geeft €4,2 miljard uit aan een nieuwe spoorlijn en €850 miljoen aan fietspaden.",
          [("Hoeveel miljoen euro is €4,2 miljard?", D(4200), "Spoorlijn", "miljoen euro", "4,2 × 1.000 = €4.200 miljoen"),
           ("Hoeveel miljard euro is €850 miljoen?", D("0.85"), "Fietspaden", "miljard euro", "850 : 1.000 = €0,85 miljard")])
    strikt(b, "osaldo", 3, "De begroting van Noordland", "Noordland is een verzonnen land. De overheid verwacht volgend jaar €412 miljard aan inkomsten en €437 miljard aan uitgaven. Aan zorg geeft Noordland €92 miljard uit.",
           [("Bereken het saldo in miljarden euro's. Typ een min-teken bij een tekort.", D(-25), "Saldo", "miljard euro", "412 − 437 = −€25 miljard: een tekort"),
            ("Hoeveel procent van de uitgaven gaat naar zorg? Rond af op één decimaal.", rnd(D(92) / 437 * 100, 1), "Zorg", "%", "92 : 437 × 100 = 21,1%"),
            ("Noordland bezuinigt €9.500 miljoen. Hoeveel miljard euro is dat?", D("9.5"), "Bezuiniging", "miljard euro", "9.500 : 1.000 = €9,5 miljard"),
            ("Wat wordt het saldo na de bezuiniging, als de inkomsten gelijk blijven?", D("-15.5"), "Nieuw saldo", "miljard euro", "uitgaven: 437 − 9,5 = 427,5; saldo: 412 − 427,5 = −€15,5 miljard")])


def extra(b):
    # Een tweede 3-sterrenvraag per onderwerp, zodat de 3-sterrentoets (minimum=12) lang genoeg is.
    b.uitleg("olagen", 3, "Een fietsbrug en glasvezel", "De gemeente laat een nieuwe fietsbrug bouwen en zorgt dat er glasvezel voor snel internet komt. Leg uit wat infrastructuur is, met de twee voorbeelden uit deze tekst. Leg ook uit wat een ambtenaar is en geef een voorbeeld bij de gemeente.", "Uitleg",
             "Infrastructuur: alle voorzieningen voor vervoer en communicatie. De fietsbrug is voor vervoer, het internet voor communicatie. Een ambtenaar is een werknemer in dienst van de overheid, bijvoorbeeld iemand achter de balie van het gemeentehuis.",
             ["infrastructuur: voorzieningen voor vervoer (fietsbrug) en communicatie (internet)", "ambtenaar: werkt bij de overheid, zoals aan de balie van het gemeentehuis"])
    b.uitleg("obelast", 3, "Lisa betaalt belasting", "Ondernemer Lisa betaalt inkomstenbelasting over haar inkomen. Als zij tankt, betaalt zij btw en accijns. Leg uit wat het verschil is tussen een directe en een indirecte belasting, met deze voorbeelden. Leg ook uit wat accijns is.", "Uitleg",
             "Een directe belasting betaal je rechtstreeks aan de overheid, zoals de inkomstenbelasting van Lisa. Een indirecte belasting zit in de prijs en betaal je via de verkoper, zoals de btw en accijns op de benzine. Accijns is een extra belasting op alcohol, brandstof en tabak.",
             ["direct: rechtstreeks aan de overheid (inkomstenbelasting); indirect: via de prijs (btw, accijns)", "accijns: extra belasting op alcohol, brandstof en tabak"])
    strikt(b, "obtw", 3, "Shampoo en sap", "Een fles shampoo kost €6,05, inclusief 21% btw. Een pak sap kost €3,27, inclusief 9% btw.",
           [("Bereken de prijs zonder btw van de shampoo.", D(5), "Shampoo", "€", "(6,05 : 121) × 100 = €5,00"),
            ("Bereken de prijs zonder btw van het sap.", D(3), "Sap", "€", "(3,27 : 109) × 100 = €3,00"),
            ("Hoeveel btw betaal je voor de shampoo en het sap samen?", D("1.32"), "Btw samen", "€", "(6,05 − 5,00) + (3,27 − 3,00) = 1,05 + 0,27 = €1,32")])
    b.uitleg("obegroot", 3, "Begroting en miljoenennota", "Elk jaar maakt de regering een rijksbegroting en een miljoenennota. Leg uit wat de rijksbegroting is en over welk jaar die gaat. Leg ook uit wat er in de miljoenennota staat.", "Uitleg",
             "De rijksbegroting is een overzicht van de verwachte inkomsten en uitgaven van het Rijk voor het komende jaar. De miljoenennota is de toelichting bij de begroting: daarin legt de regering haar keuzes uit.",
             ["rijksbegroting: verwachte inkomsten en uitgaven voor het komende jaar", "miljoenennota: de regering legt haar keuzes uit"])
    strikt(b, "osaldo", 3, "Twee jaar Westland", "Westland is een verzonnen land. In jaar 1 zijn de inkomsten €360 miljard en de uitgaven €372 miljard. In jaar 2 stijgen de inkomsten met €18 miljard en de uitgaven met €4.000 miljoen.",
           [("Bereken het saldo in jaar 1 in miljarden euro's. Typ een min-teken bij een tekort.", D(-12), "Jaar 1", "miljard euro", "360 − 372 = −€12 miljard: een tekort"),
            ("Bereken het saldo in jaar 2 in miljarden euro's.", D(2), "Jaar 2", "miljard euro", "inkomsten 360 + 18 = 378; uitgaven 372 + 4 = 376; 378 − 376 = €2 miljard: een overschot"),
            ("Met hoeveel procent stijgen de inkomsten?", D(5), "Stijging", "%", "18 : 360 × 100 = 5%")])


maak("j2h6", "6", "Wat doet de overheid?", PARS, ONDERWERPEN, vul, minimum=12)
