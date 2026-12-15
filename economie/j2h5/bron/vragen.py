# Vragenbank hoofdstuk 5 "Is handel iets voor jou?" (2 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j2h5/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j2h5.
# Inhoud: de begrippen, leerdoelen, quizvragen en formules van de lesapp (bron/lesapp.json). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "m": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="5.1", t="Hoe verkoop je een product?"), dict(id="5.2", t="Wat wordt de prijs?"), dict(id="5.3", t="Wat betaalt de consument?"), dict(id="5.4", t="Wat houd je echt over?")]
ONDERWERPEN = [
 dict(id="mvraag", par="5.1", t="Vraag, aanbod en markten", tip="Vraag: alles wat mensen willen kopen. Aanbod: alles wat producenten te koop aanbieden. Een concrete markt kun je bezoeken (winkel, webshop, weekmarkt); een abstracte markt is alle vraag en aanbod van een product samen (de woningmarkt). Tekort: de vraag stijgt meer dan het aanbod, de prijs stijgt. Overschot: het aanbod stijgt meer dan de vraag, de prijs daalt. Marktwerking: vraag en aanbod bepalen samen de prijs."),
 dict(id="minvloed", par="5.1", t="Invloed en marketing", tip="Sociale invloed: vrienden, familie en bekenden; zij willen niets aan je verdienen. Commerciële invloed: fabrikanten en winkeliers; zij willen eraan verdienen. Marketing: alles wat bedrijven doen om meer te verkopen. De vier P's: prijs, product, plaats en promotie."),
 dict(id="mhandel", par="5.2", t="Groothandel, detailhandel en webwinkel", tip="Een groothandel koopt grote hoeveelheden in bij fabrieken en verkoopt door aan winkels. De detailhandel verkoopt aan consumenten; een detaillist heet ook retailer. Concurrenten bieden dezelfde soort producten aan. Een fysieke winkel heeft hoge kosten (huur, inrichting, verwarming, personeel). Een webwinkel heeft minder kosten, wel verzendkosten en retouren, en is altijd open."),
 dict(id="mopslag", par="5.2", rek=True, t="Brutowinstopslag en verkoopprijs", tip="Brutowinstopslag = (percentage : 100) × inkoopprijs. Verkoopprijs = inkoopprijs + brutowinstopslag (zonder btw). Met de opslag betaalt de winkelier zijn kosten en maakt hij winst."),
 dict(id="mbtw", par="5.3", t="Btw en accijns", tip="Btw: belasting over de toegevoegde waarde, ook omzetbelasting. 21% voor de meeste producten, 9% voor eten en drinken, boeken en medicijnen. De btw is voor de overheid: de winkelier draagt haar af aan de Belastingdienst. Btw is een indirecte belasting: je betaalt haar via de verkoper. Accijns: extra belasting op alcohol, tabak en benzine."),
 dict(id="mcp", par="5.3", rek=True, t="Consumentenprijs en terugrekenen", tip="Btw = (percentage : 100) × verkoopprijs. Consumentenprijs = verkoopprijs + btw. Terugrekenen: verkoopprijs = (consumentenprijs : 121) × 100, of : 109 bij 9% btw."),
 dict(id="momzet", par="5.4", rek=True, t="Afzet en omzet", tip="Afzet: het aantal verkochte producten. Omzet = afzet × verkoopprijs. Afzet = omzet : verkoopprijs."),
 dict(id="mwinst", par="5.4", rek=True, t="Brutowinst en nettowinst", tip="Inkoopwaarde: het totale bedrag van de inkoop. Brutowinst = omzet − inkoopwaarde. Bedrijfskosten: alle overige kosten, zoals huur, loon, verzekering, energie en reclame. Nettowinst = brutowinst − bedrijfskosten: het inkomen van de ondernemer."),
]


def vul(b):
    quiz(b, "j2h5", [
        "mvraag", "mvraag", "mvraag", "mvraag:2", "mvraag", "mvraag", "mvraag", "mvraag:2", "mvraag:2", "mvraag:2",                     # 0-9
        "mvraag", "minvloed:2", "minvloed:2", "minvloed", "minvloed", "minvloed", "minvloed:2", "minvloed:2", "minvloed:2", "minvloed:2",  # 10-19
        "mhandel", "mhandel", "mhandel", "mhandel", "mhandel:2", "mopslag", "mopslag", "mopslag", "mopslag:2", "mopslag:2",            # 20-29
        "mopslag:2", "mopslag", "mhandel", "mhandel", "mhandel", "mhandel:2", "mhandel:2", "mhandel", "mbtw", "mbtw",                  # 30-39
        "mbtw", "mbtw", "mbtw", "mbtw:2", "mbtw", "mbtw", "mbtw", "mcp", "mcp:2", "mcp:2",                                              # 40-49
        "mcp:2", "mcp", "mcp", "mcp:2", "mcp:2", "mbtw", "mbtw:2", "mwinst", "momzet", "momzet",                                        # 50-59
        "momzet", "momzet:2", "momzet:2", "mwinst", "mwinst:2", "mwinst", "mwinst:2", "mwinst:2", "mwinst", "mwinst:2",                # 60-69
        "mwinst", "mwinst:2", "mwinst:2", "mwinst:2", "mopslag:2"])                                                                     # 70-74
    p51(b)
    p52(b)
    p53(b)
    p54(b)
    extra(b)


def p51(b):
    b.gf("mvraag", 1, [("Bij een overschot daalt de prijs.", True), ("Een abstracte markt kun je bezoeken.", False),
                       ("Marktwerking betekent dat vraag en aanbod samen de prijs bepalen.", True)],
         ["Een abstracte markt is alle vraag naar en aanbod van een product samen. Die kun je niet bezoeken."])
    keuzes(b, "mvraag", 2, "Concreet of abstract?", "Is het een concrete of een abstracte markt?", ["Concrete markt", "Abstracte markt"], [
        ("De weekmarkt op zaterdag", 0), ("De woningmarkt", 1), ("Een webshop met sneakers", 0), ("De graanmarkt", 1),
        ("Een fietsenwinkel in de stad", 0), ("Alle vraag naar en aanbod van smartphones in Nederland", 1)],
        ["Een concrete markt kun je bezoeken als koper of verkoper. Een abstracte markt is alle vraag en aanbod van een product samen."])
    b.uitleg("mvraag", 3, "Concertkaartjes", "Een bekende zangeres geeft één concert. Er zijn 5.000 kaartjes, maar 40.000 mensen willen er een. Leg uit of er een tekort of een overschot is en wat er met de prijs gebeurt. Leg ook uit wat marktwerking is.", "Uitleg",
             "Er is een tekort: de vraag (40.000) is veel groter dan het aanbod (5.000). Daardoor stijgt de prijs. Marktwerking betekent dat vraag en aanbod samen de prijs bepalen.",
             ["tekort: de vraag is groter dan het aanbod, dus de prijs stijgt", "marktwerking: vraag en aanbod bepalen samen de prijs"])

    keuzes(b, "minvloed", 1, "Welke invloed?", "Is het sociale of commerciële invloed?", ["Sociale invloed", "Commerciële invloed"], [
        ("Je beste vriendin raadt een boek aan.", 0), ("Een reclamespotje op tv", 1), ("Je opa vertelt over een goede fietsenmaker.", 0),
        ("Een influencer krijgt geld om een make-upmerk te laten zien.", 1), ("Je klasgenoten vinden een game geweldig.", 0), ("Een reclamefolder in de brievenbus", 1)],
        ["Sociale invloed komt van mensen die niets aan je willen verdienen. Commerciële invloed komt van bedrijven die er wel aan willen verdienen."])
    b.gf("minvloed", 2, [("Korting geven hoort bij de P van prijs.", True), ("Een mooie nieuwe verpakking hoort bij de P van promotie.", False),
                         ("Een winkel in een druk winkelcentrum hoort bij de P van plaats.", True), ("Een reclamefilmpje op sociale media hoort bij de P van promotie.", True)],
         ["Een verpakking hoort bij het product zelf: de P van product. Promotie is reclame."])
    b.uitleg("minvloed", 3, "Een nieuw sportdrankje", "Een bedrijf brengt een nieuw sportdrankje op de markt en wil er veel van verkopen. Leg uit wat marketing is. Noem de vier P's en geef bij twee P's een voorbeeld voor dit drankje.", "Uitleg",
             "Marketing is alles wat een bedrijf doet om meer te verkopen. De vier P's zijn prijs, product, plaats en promotie. Voorbeelden: prijs: een introductiekorting; product: een opvallende fles; plaats: verkopen in sportscholen; promotie: reclame op sociale media.",
             ["marketing: alles wat bedrijven doen om meer te verkopen", "prijs, product, plaats en promotie, met twee passende voorbeelden"])


def p52(b):
    b.gf("mhandel", 1, [("Een groothandel verkoopt vooral aan consumenten.", False), ("Een ander woord voor detaillist is retailer.", True),
                        ("Een webwinkel is 24 uur per dag open.", True)],
         ["Een groothandel verkoopt aan winkels; de detailhandel verkoopt aan consumenten."])
    keuzes(b, "mhandel", 2, "Welke winkel?", "Bij welke winkel horen deze kosten vooral?", ["Fysieke winkel", "Webwinkel"], [
        ("Hoge huur in de winkelstraat", 0), ("Verzendkosten", 1), ("De inrichting van de winkel", 0), ("Retouren", 1),
        ("Verwarming van de winkel", 0), ("Een goedkoop pand op een bedrijventerrein", 1)],
        ["Een fysieke winkel heeft hoge kosten voor huur, inrichting, verwarming en personeel. Een webwinkel heeft minder kosten, maar wel verzendkosten en retouren."])
    b.uitleg("mhandel", 3, "Van fabriek naar klant", "Een fabriek maakt 10.000 rugzakken. Een groothandel koopt ze allemaal en verkoopt ze in kleinere aantallen aan sportwinkels en webwinkels. Leg uit wat het verschil is tussen de groothandel en de detailhandel. Leg ook uit waarom een webwinkel de rugzak vaak goedkoper kan verkopen dan een fysieke winkel.", "Uitleg",
             "De groothandel koopt grote hoeveelheden bij de fabriek en verkoopt aan winkels. De detailhandel (de winkels) verkoopt per klant een klein aantal aan consumenten. Een webwinkel heeft lagere kosten, bijvoorbeeld geen dure huur in een winkelstraat, dus de brutowinstopslag kan lager.",
             ["groothandel: inkopen bij de fabriek, verkopen aan winkels; detailhandel: verkopen aan consumenten", "webwinkel: lagere kosten, dus een lagere opslag"])

    reken(b, "mopslag", 1, "Een skateboard", "Een winkel koopt een skateboard in voor €50. De brutowinstopslag is 70%.",
          [("Bereken de verkoopprijs.", D(85), "Verkoopprijs", "€", "opslag: (70 : 100) × 50 = €35; verkoopprijs: 50 + 35 = €85,00")])
    reken(b, "mopslag", 2, "Een koptelefoon", "Een winkel koopt een koptelefoon in voor €64. De brutowinstopslag is 45% van de inkoopprijs.",
          [("Bereken de brutowinstopslag in euro's.", D("28.80"), "Opslag", "€", "(45 : 100) × 64 = €28,80"),
           ("Bereken de verkoopprijs.", D("92.80"), "Verkoopprijs", "€", "64 + 28,80 = €92,80")])
    reken(b, "mopslag", 3, "Twee sportwinkels", "Twee sportwinkels kopen hetzelfde tennisracket in voor €72. Winkel A rekent een brutowinstopslag van 80%. Winkel B verkoopt het racket voor €118,80 (zonder btw).",
          [("Bereken de brutowinstopslag van winkel A in euro's.", D("57.60"), "Opslag A", "€", "(80 : 100) × 72 = €57,60"),
           ("Bereken de verkoopprijs van winkel A.", D("129.60"), "Verkoopprijs A", "€", "72 + 57,60 = €129,60"),
           ("Hoeveel procent van de inkoopprijs is de verkoopprijs van winkel A?", D(180), "Verkoopprijs A", "%", "100% + 80% = 180%"),
           ("Hoeveel procent brutowinstopslag rekent winkel B?", D(65), "Opslag B", "%", "118,80 − 72 = €46,80; 46,80 : 72 × 100 = 65%")])


def p53(b):
    keuzes(b, "mbtw", 1, "Welk tarief?", "Welk btw-tarief hoort bij het product?", ["21%", "9%"], [
        ("Een fiets", 0), ("Een brood", 1), ("Een spijkerbroek", 0), ("Een boek", 1), ("Een laptop", 0), ("Medicijnen", 1)],
        ["Voor de meeste producten is de btw 21%. Voor eten en drinken, boeken en medicijnen 9%."])
    b.gf("mbtw", 2, [("Btw is een indirecte belasting: je betaalt haar via de verkoper.", True), ("De winkelier mag de btw zelf houden.", False),
                     ("Op alcohol, tabak en benzine zit ook accijns.", True), ("Een andere naam voor btw is omzetbelasting.", True)],
         ["De winkelier draagt de btw af aan de Belastingdienst en verdient er niets aan."])
    b.uitleg("mbtw", 3, "De kassabon", "Op een kassabon staat: totaal €48,40, waarvan btw €8,40. Leg uit voor wie die €8,40 is en wat de winkelier ermee doet. Leg ook uit waarom btw een indirecte belasting is.", "Uitleg",
             "De btw is voor de overheid. De winkelier draagt de €8,40 af aan de Belastingdienst; hij verdient er zelf niets aan. Btw is een indirecte belasting: je betaalt haar niet zelf aan de overheid, maar via de verkoper.",
             ["de btw is voor de overheid: de winkelier draagt haar af aan de Belastingdienst", "indirect: je betaalt de belasting via de verkoper"])

    reken(b, "mcp", 1, "Een rugzak", "Een rugzak kost €60 zonder btw. Het btw-tarief is 21%.",
          [("Bereken de consumentenprijs.", D("72.60"), "Consumentenprijs", "€", "btw: (21 : 100) × 60 = €12,60; consumentenprijs: 60 + 12,60 = €72,60")])
    reken(b, "mcp", 2, "Taart en lamp", "Een taart kost €18 zonder btw (9%). Een lamp kost in de winkel €90,75, inclusief 21% btw.",
          [("Bereken de consumentenprijs van de taart.", D("19.62"), "Taart", "€", "(9 : 100) × 18 = €1,62; 18 + 1,62 = €19,62"),
           ("Bereken de verkoopprijs (zonder btw) van de lamp.", D(75), "Lamp", "€", "(90,75 : 121) × 100 = €75,00")])
    reken(b, "mcp", 3, "Terugrekenen", "Een spelcomputer kost in de winkel €544,50, inclusief 21% btw. Een stripboek kost €16,35, inclusief 9% btw.",
          [("Bereken de verkoopprijs van de spelcomputer.", D(450), "Spelcomputer", "€", "(544,50 : 121) × 100 = €450,00"),
           ("Hoeveel btw zit er in de prijs van de spelcomputer?", D("94.50"), "Btw spelcomputer", "€", "544,50 − 450 = €94,50"),
           ("Bereken de verkoopprijs van het stripboek.", D(15), "Stripboek", "€", "(16,35 : 109) × 100 = €15,00"),
           ("Hoeveel btw zit er in de prijs van het stripboek?", D("1.35"), "Btw stripboek", "€", "16,35 − 15 = €1,35")])


def p54(b):
    reken(b, "momzet", 1, "Croissants", "Een bakker verkoopt op zaterdag 420 croissants voor €1,80 per stuk.",
          [("Bereken de omzet.", D(756), "Omzet", "€", "afzet × verkoopprijs = 420 × 1,80 = €756,00")])
    reken(b, "momzet", 2, "Telefoonhoesjes", "Een webwinkel verkoopt in maart 85 telefoonhoesjes voor €12,50 per stuk. In april is de omzet €1.400 bij dezelfde prijs.",
          [("Bereken de omzet in maart.", D("1062.50"), "Omzet maart", "€", "85 × 12,50 = €1.062,50"),
           ("Bereken de afzet in april.", D(112), "Afzet april", "hoesjes", "omzet : verkoopprijs = 1.400 : 12,50 = 112 hoesjes")])
    reken(b, "momzet", 3, "De bloemenkraam", "Femke verkoopt op zaterdag 150 bossen tulpen voor €4,50 per bos en 60 bossen rozen voor €7,50 per bos. Een week later is de omzet van de tulpen €810, bij dezelfde prijs.",
          [("Bereken de omzet van de tulpen.", D(675), "Tulpen", "€", "150 × 4,50 = €675,00"),
           ("Bereken de omzet van de rozen.", D(450), "Rozen", "€", "60 × 7,50 = €450,00"),
           ("Bereken de totale omzet.", D(1125), "Totaal", "€", "675 + 450 = €1.125,00"),
           ("Bereken de afzet van de tulpen een week later.", D(180), "Afzet", "bossen", "810 : 4,50 = 180 bossen"),
           ("Met hoeveel procent is de afzet van de tulpen gestegen?", D(20), "Stijging", "%", "(180 − 150) : 150 × 100 = 20%")])

    b.gf("mwinst", 1, [("De nettowinst is het inkomen van de ondernemer.", True), ("De inkoopwaarde hoort bij de bedrijfskosten.", False),
                       ("Brutowinst = omzet − inkoopwaarde.", True)],
         ["De inkoopwaarde is geen bedrijfskost: je hebt je geld geruild voor producten."])
    reken(b, "mwinst", 1, "Brutowinst", "Een winkel heeft in een maand een omzet van €18.500. De inkoopwaarde is €7.400.",
          [("Bereken de brutowinst.", D(11100), "Brutowinst", "€", "omzet − inkoopwaarde = 18.500 − 7.400 = €11.100,00")])
    reken(b, "mwinst", 2, "De fietsenwinkel", "Een fietsenwinkel heeft in een kwartaal een omzet van €42.000. De inkoopwaarde is €16.800 en de bedrijfskosten zijn €19.300.",
          [("Bereken de brutowinst.", D(25200), "Brutowinst", "€", "42.000 − 16.800 = €25.200,00"),
           ("Bereken de nettowinst.", D(5900), "Nettowinst", "€", "25.200 − 19.300 = €5.900,00")])
    reken(b, "mwinst", 3, "De schoenenwinkel", "Daan verkoopt in een maand 380 paar schoenen voor €95 per paar (zonder btw). Hij koopt ze in voor €45 per paar. Zijn bedrijfskosten: huur €2.400, loon €6.800, energie €650 en reclame €1.150.",
          [("Bereken de omzet.", D(36100), "Omzet", "€", "380 × 95 = €36.100,00"),
           ("Bereken de inkoopwaarde.", D(17100), "Inkoopwaarde", "€", "380 × 45 = €17.100,00"),
           ("Bereken de brutowinst.", D(19000), "Brutowinst", "€", "36.100 − 17.100 = €19.000,00"),
           ("Bereken de bedrijfskosten.", D(11000), "Bedrijfskosten", "€", "2.400 + 6.800 + 650 + 1.150 = €11.000,00"),
           ("Bereken de nettowinst.", D(8000), "Nettowinst", "€", "19.000 − 11.000 = €8.000,00")])


def extra(b):
    # Een tweede 3-sterrenvraag per onderwerp, zodat de 3-sterrentoets (minimum=12) lang genoeg is.
    b.uitleg("minvloed", 3, "Een nieuwe game", "Een gamebedrijf betaalt influencers om een nieuwe game te spelen in hun video's. Jouw vrienden zijn ook enthousiast over de game. Leg uit welke twee soorten invloed je hier ziet. Leg ook uit wat het verschil tussen die twee is.", "Uitleg",
             "De influencers zijn commerciële invloed: zij krijgen geld van het bedrijf, dat aan de game wil verdienen. Je vrienden zijn sociale invloed: zij willen niets aan je verdienen.",
             ["influencers: commerciële invloed; vrienden: sociale invloed", "commercieel: wil eraan verdienen; sociaal: wil niets aan je verdienen"])
    strikt(b, "mopslag", 3, "De jas", "Een kledingwinkel koopt een jas in voor €70 en verkoopt hem voor €126 (zonder btw).",
           [("Bereken de brutowinstopslag in euro's.", D(56), "Opslag", "€", "126 − 70 = €56,00"),
            ("Hoeveel procent van de inkoopprijs is de brutowinstopslag?", D(80), "Opslag", "%", "56 : 70 × 100 = 80%"),
            ("De winkelier wil voortaan 95% opslag rekenen. Bereken de nieuwe verkoopprijs.", D("136.50"), "Nieuwe verkoopprijs", "€", "(95 : 100) × 70 = €66,50; 70 + 66,50 = €136,50")])
    strikt(b, "mcp", 3, "Winkel of webwinkel?", "Winkel A verkoopt een koptelefoon voor €145,20, inclusief 21% btw. Webwinkel B verkoopt dezelfde koptelefoon voor €118 zonder btw.",
           [("Bereken de verkoopprijs (zonder btw) bij winkel A.", D(120), "Winkel A", "€", "(145,20 : 121) × 100 = €120,00"),
            ("Bereken de consumentenprijs bij webwinkel B.", D("142.78"), "Webwinkel B", "€", "(21 : 100) × 118 = €24,78; 118 + 24,78 = €142,78"),
            ("Hoeveel euro is de koptelefoon voor de consument goedkoper bij webwinkel B?", D("2.42"), "Verschil", "€", "145,20 − 142,78 = €2,42")])
    b.uitleg("mwinst", 3, "Dure winkelstraat", "Een kledingwinkel in een dure winkelstraat had vorig jaar €31.000 brutowinst, maar maar €2.500 nettowinst. Leg uit hoe het kan dat de nettowinst zo laag is. Noem ook een manier om de nettowinst hoger te maken.", "Uitleg",
             "Van de brutowinst moeten nog alle bedrijfskosten af, zoals huur, loon en energie. In een dure winkelstraat is de huur hoog, dus de bedrijfskosten zijn hoog (hier €28.500). De winkelier kan de nettowinst hoger maken door de bedrijfskosten te verlagen.",
             ["nettowinst = brutowinst − bedrijfskosten; de bedrijfskosten (huur) zijn hoog", "de bedrijfskosten verlagen"])


maak("j2h5", "5", "Is handel iets voor jou?", PARS, ONDERWERPEN, vul, minimum=12)
