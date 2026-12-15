# Vragenbank hoofdstuk 2 "De rol van geld" (3 havo/vwo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j3vh2/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j3vh2.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A en B.
# De onderwerpen beginnen met "v": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="2.1", t="Ontstaan van geld"), dict(id="2.2", t="De waarde van geld"), dict(id="2.3", t="Koopkracht")]
ONDERWERPEN = [
 dict(id="vruil", par="2.1", t="Directe en indirecte ruil", tip="Directe ruil (ruilhandel): product of dienst tegen product of dienst, zonder geld. Indirecte ruil: met geld als tussenstap; je verkoopt iets voor geld en koopt met dat geld iets anders. Het grootste probleem van ruilhandel is de waardebepaling."),
 dict(id="vgesch", par="2.1", t="De geschiedenis van het geld", tip="Eerst zout en schelpen, later goud en zilver: schaars, waardevol en duurzaam. Met een wisselbrief hoefde een koopman geen goud mee te nemen. Gouden standaard: geld gekoppeld aan de goudvoorraad, losgelaten in 1971. Fiduciair geld: geld dat zijn waarde alleen door vertrouwen heeft."),
 dict(id="vfunc", par="2.1", t="De drie geldfuncties", tip="Ruilmiddel: je ruilt geld tegen producten en diensten. Rekenmiddel: met geld druk je de waarde uit, zodat je kunt vergelijken en rekenen. Spaarmiddel: je bewaart geld om het later uit te geven."),
 dict(id="vgeldh", par="2.2", rek=True, t="De maatschappelijke geldhoeveelheid", tip="Chartaal geld: munten en biljetten. Giraal geld: het tegoed op betaalrekeningen. Geldhoeveelheid = chartaal geld + giraal geld. Spaargeld telt niet mee: daarmee kun je niet direct betalen. Verandering in procenten = (nieuw − oud) : oud × 100."),
 dict(id="vwaarde", par="2.2", rek=True, t="Extrinsieke en intrinsieke waarde", tip="Extrinsieke (nominale) waarde: wat er op het geld staat. Intrinsieke waarde: de waarde van het materiaal. Intrinsieke waarde in procenten = (intrinsieke waarde : nominale waarde) × 100. Slecht geld verdringt goed geld. Zonder vertrouwen verliest geld zijn waarde."),
 dict(id="veisen", par="2.2", t="Eisen aan geld en echtheidskenmerken", tip="Geld moet algemeen aanvaard, deelbaar, hanteerbaar en duurzaam zijn. Echtheidskenmerken controleer je door te voelen, kijken en kantelen: het watermerk zie je tegen het licht, het hologram door te kantelen."),
 dict(id="vinfl", par="2.3", t="Inflatie en de oorzaken", tip="Inflatie: de stijging van het gemiddelde prijspeil, in procenten ten opzichte van een jaar eerder. Het CBS meet de inflatie. Kosteninflatie: bedrijven krijgen hogere kosten en rekenen die door in hun prijs. Bestedingsinflatie: consumenten willen meer kopen dan bedrijven kunnen maken."),
 dict(id="vkoop", par="2.3", rek=True, t="Koopkracht en reëel inkomen", tip="Koopkracht: hoeveel je kunt kopen met je inkomen. Nominaal inkomen: wat je verdient in euro's. Reëel inkomen: gecorrigeerd voor inflatie. RIC = (NIC : PIC) × 100. Verandering van de koopkracht = RIC − 100."),
 dict(id="vindex", par="2.3", rek=True, t="Indexcijfers", tip="Indexcijfer = (getal gevraagd jaar : getal basisjaar) × 100. In het basisjaar is het indexcijfer 100. Indexcijfer 94: 6% lager dan in het basisjaar."),
 dict(id="vreeel", par="2.3", rek=True, t="De reële rente", tip="Reële rente = rente − inflatie. Is de inflatie hoger dan de spaarrente, dan verliest je spaargeld koopkracht."),
]


def vul(b):
    quiz(b, "j3vh2", [
        "vruil", "vruil", "vruil", "vgesch", "vgesch:2", "vgesch", "vgesch:2", "vgesch", "vgesch", "vgesch",           # 0-9
        "vfunc", "vfunc", "vfunc:2", "vfunc", "vfunc:2", "vgeldh", "vgeldh", "vgeldh", "vgeldh:2", "vgeldh:2",           # 10-19
        "vwaarde", "vwaarde", "vwaarde:2", "vwaarde:2", "vwaarde:2", "vwaarde:2", "vwaarde:2", "veisen", "veisen:2", "veisen",  # 20-29
        "veisen", "veisen", "vgeldh:2", "vinfl", "vinfl", "vinfl", "vinfl", "vkoop", "vkoop", "vkoop:2",                 # 30-39
        "vkoop", "vkoop:2", "vindex", "vindex:2", "vkoop:2", "vkoop:2", "vkoop:2", "vreeel", "vreeel:2"])                 # 40-48
    p21(b)
    p22(b)
    p23(b)


def p21(b):
    keuzes(b, "vruil", 1, "Direct of indirect?", "Is het directe of indirecte ruil?", ["Directe ruil", "Indirecte ruil"], [
        ("Je ruilt je oude spelcomputer tegen een skateboard.", 0), ("Je verkoopt je oude telefoon online en koopt van het geld een koptelefoon.", 1),
        ("Twee buren ruilen een middag oppassen tegen een middag tuinieren.", 0), ("Een bakker krijgt geld voor zijn brood en koopt daarmee meel.", 1),
        ("Je verdient loon en betaalt daarmee je sportclub.", 1), ("Een boer ruilt een zak graan tegen een paar schoenen.", 0)],
        ["Direct: zonder geld. Indirect: met geld als tussenstap."])
    b.gf("vruil", 2, [("Bij directe ruil is geld de tussenstap.", False), ("Bij indirecte ruil verkoop je iets voor geld en koop je met dat geld iets anders.", True),
                      ("Het grootste probleem van ruilhandel was de waardebepaling.", True)],
         ["Bij directe ruil ruil je zonder geld."])
    b.uitleg("vruil", 3, "Op de ruilbeurs", "Op een ruilbeurs wil Kim haar fiets ruilen tegen een tablet. Leg uit wat het verschil is tussen wat Kim doet en indirecte ruil. Leg ook uit welk probleem Kim tegenkomt.", "Uitleg",
             "Kim doet aan directe ruil: product tegen product, zonder geld. Bij indirecte ruil zou ze de fiets eerst voor geld verkopen en met dat geld een tablet kopen. Het probleem is de waardebepaling: hoeveel tablets is een fiets waard?",
             ["directe ruil zonder geld tegenover indirecte ruil met geld als tussenstap", "probleem: de waardebepaling, hoeveel is de fiets waard in tablets"])

    b.gf("vgesch", 1, [("Zout en schelpen werden vroeger als geld gebruikt.", True), ("Goud en zilver gaan snel kapot.", False),
                       ("De gouden standaard werd in 1971 losgelaten.", True), ("Met een wisselbrief moest een koopman zijn goud meenemen op reis.", False)],
         ["Goud en zilver vergaan niet: ze gaan lang mee.", "Met een wisselbrief hoefde de koopman geen goud mee te nemen."])
    keuzes(b, "vgesch", 2, "Welk begrip?", "Bij welk begrip hoort het?", ["Wisselbrief", "Gouden standaard", "Fiduciair geld"], [
        ("Een bank mocht niet meer geld uitgeven dan er goud tegenover stond.", 1), ("Een koopman reist zonder goud, met alleen een bewijs op papier.", 0),
        ("Een biljet van €20 is gemaakt van papier dat een paar cent waard is.", 2), ("In 1971 werd dit losgelaten.", 1),
        ("De eerste vorm van briefgeld.", 0), ("Geld dat zijn waarde heeft doordat mensen erop vertrouwen.", 2)],
        ["Wisselbrief: bewijs dat je geld hebt ingeleverd. Gouden standaard: geld gekoppeld aan goud, tot 1971. Fiduciair geld: waarde door vertrouwen."])
    b.uitleg("vgesch", 3, "Papier van €50", "Een biljet van €50 is gemaakt van papier van een paar cent. Leg uit waarom het toch €50 waard is.", "Uitleg",
             "Ons geld is fiduciair geld: het heeft zijn waarde door vertrouwen. Iedereen vertrouwt erop dat anderen het biljet aannemen voor €50. Het geld is niet meer gekoppeld aan goud en het materiaal is veel minder waard.",
             ["fiduciair geld: de waarde komt door vertrouwen", "mensen vertrouwen erop dat iedereen het biljet aanneemt voor €50; het materiaal zelf is weinig waard"])

    keuzes(b, "vfunc", 1, "Welke geldfunctie?", "Welke geldfunctie zie je?", ["Ruilmiddel", "Rekenmiddel", "Spaarmiddel"], [
        ("Je betaalt een kaartje voor de bioscoop.", 0), ("Je vergelijkt de prijs per maand van twee telefoonabonnementen.", 1),
        ("Je zet elke maand €20 apart voor je rijbewijs.", 2), ("Je koopt een tosti in de kantine.", 0),
        ("Een webshop zet bij elke trui de prijs in euro's.", 1), ("Je opa bewaart geld voor jouw studie.", 2)],
        ["Ruilmiddel: betalen. Rekenmiddel: de waarde uitdrukken en vergelijken. Spaarmiddel: bewaren voor later."])
    b.uitleg("vfunc", 3, "Een verjaardag", "Lisa krijgt €200 voor haar verjaardag. Ze vergelijkt de prijzen van drie koptelefoons, koopt er één van €80 en zet de rest op haar spaarrekening. Leg uit welke drie geldfuncties je hier ziet.", "Uitleg",
             "Rekenmiddel: ze vergelijkt de prijzen van de koptelefoons in euro's. Ruilmiddel: ze betaalt €80 voor de koptelefoon. Spaarmiddel: ze zet de rest op haar spaarrekening om later uit te geven.",
             ["rekenmiddel: prijzen vergelijken", "ruilmiddel: de koptelefoon betalen", "spaarmiddel: de rest bewaren op de spaarrekening"])


def p22(b):
    reken(b, "vgeldh", 1, "Hoeveel geld is er?", "In een land is €45 mld chartaal geld, €310 mld giraal geld en €420 mld spaargeld.",
          [("Bereken de maatschappelijke geldhoeveelheid in miljard euro.", D(355), "Geldhoeveelheid", "miljard euro", "chartaal geld + giraal geld = 45 + 310 = €355 mld. Spaargeld telt niet mee."),
           ("Een jaar later is de geldhoeveelheid €371 mld. Bereken met hoeveel procent die is gestegen. Rond af op één decimaal.", rnd(D(16) / 355 * 100, 1), "Stijging", "%", "(nieuw − oud) : oud × 100 = (371 − 355) : 355 × 100 = 4,5%")])
    tab = [["", "Jaar 1", "Jaar 2"], ["Chartaal geld", "€52 mld", "€50 mld"], ["Giraal geld", "€368 mld", "€391,2 mld"]]
    reken(b, "vgeldh", 2, "Twee jaren", "De tabel geeft het chartale en girale geld in een land.",
          [("Bereken de geldhoeveelheid in jaar 1 in miljard euro.", D(420), "Jaar 1", "miljard euro", "52 + 368 = €420 mld"),
           ("Bereken de geldhoeveelheid in jaar 2 in miljard euro.", D("441.2"), "Jaar 2", "miljard euro", "50 + 391,2 = €441,2 mld"),
           ("Bereken met hoeveel procent de geldhoeveelheid is veranderd. Rond af op één decimaal.", rnd(D("21.2") / 420 * 100, 1), "Verandering", "%", "(441,2 − 420) : 420 × 100 = 5,0%")], tabel=tab)
    reken(b, "vgeldh", 3, "Geld schuift", "In een land is €48 mld chartaal geld, €352 mld giraal geld en €610 mld spaargeld.",
          [("Bereken de geldhoeveelheid in miljard euro.", D(400), "Geldhoeveelheid", "miljard euro", "48 + 352 = €400 mld"),
           ("Mensen zetten €40 mld van hun betaalrekening op hun spaarrekening. Bereken de nieuwe geldhoeveelheid.", D(360), "Na het sparen", "miljard euro", "Het girale geld wordt 352 − 40 = 312. 48 + 312 = €360 mld"),
           ("Bereken met hoeveel procent de geldhoeveelheid daardoor verandert. Typ een min-teken bij een daling.", D(-10), "Verandering", "%", "(360 − 400) : 400 × 100 = −10%"),
           ("Daarna halen mensen €5 mld contant geld van hun betaalrekening. Bereken de geldhoeveelheid dan.", D(360), "Na het pinnen", "miljard euro", "Chartaal 48 + 5 = 53, giraal 312 − 5 = 307. 53 + 307 = €360 mld: de geldhoeveelheid verandert niet.")])

    reken(b, "vwaarde", 1, "Een munt van 50 cent", "Op een munt staat 50 cent. Het metaal in de munt is 4 cent waard.",
          [("Hoeveel procent van de nominale waarde is de intrinsieke waarde?", D(8), "Intrinsieke waarde", "%", "(intrinsieke waarde : nominale waarde) × 100 = (0,04 : 0,50) × 100 = 8%"),
           ("Op een biljet staat €10. Het papier en de inkt zijn €0,05 waard. Hoeveel procent van de nominale waarde is de intrinsieke waarde?", D("0.5"), "Biljet", "%", "(0,05 : 10) × 100 = 0,5%")])
    reken(b, "vwaarde", 2, "Munt en biljet", "Een biljet van €20 kost €0,06 aan papier en inkt. Op een munt staat 5 cent; het metaal in de munt is 3 cent waard.",
          [("Hoeveel procent van de nominale waarde is de intrinsieke waarde van het biljet?", D("0.3"), "Biljet", "%", "(0,06 : 20) × 100 = 0,3%"),
           ("Hoeveel procent van de nominale waarde is de intrinsieke waarde van de munt?", D(60), "Munt", "%", "(0,03 : 0,05) × 100 = 60%")])
    assert D("0.05") * D("1.6") == D("0.08")
    reken(b, "vwaarde", 3, "Duurder metaal", "Op een munt staat 10 cent. Het metaal in de munt is 5 cent waard. Daarna stijgt de prijs van het metaal met 60%.",
          [("Hoeveel procent van de nominale waarde is de intrinsieke waarde eerst?", D(50), "Eerst", "%", "(0,05 : 0,10) × 100 = 50%"),
           ("Bereken de intrinsieke waarde van de munt na de stijging in euro's.", D("0.08"), "Intrinsieke waarde", "€", "0,05 + (60 : 100) × 0,05 = €0,08"),
           ("Hoeveel procent van de nominale waarde is de intrinsieke waarde na de stijging?", D(80), "Daarna", "%", "(0,08 : 0,10) × 100 = 80%")])

    b.gf("veisen", 1, [("Het watermerk zie je als je het biljet tegen het licht houdt.", True), ("Het hologram controleer je door aan het biljet te ruiken.", False),
                       ("Geld moet algemeen aanvaard zijn.", True), ("Geld hoeft niet lang mee te gaan.", False)],
         ["Het hologram controleer je door het biljet te kantelen.", "Geld moet duurzaam zijn: het gaat lang mee."])
    keuzes(b, "veisen", 2, "Welke eis?", "Bij welke eis aan geld hoort de situatie?", ["Algemeen aanvaard", "Deelbaar", "Hanteerbaar", "Duurzaam"], [
        ("Er zijn munten van 1, 2, 5, 10, 20 en 50 cent.", 1), ("Een biljet gaat jaren mee, ook als het vaak gebruikt wordt.", 3),
        ("Een winkel weigert betaling met een zelfgemaakte munt.", 0), ("Een stapel biljetten past makkelijk in een kleine portemonnee.", 2),
        ("In elke winkel in Nederland kun je met euro's betalen.", 0), ("Met biljetten van €5 en €10 en munten kun je precies €17,50 betalen.", 1)],
        ["Algemeen aanvaard: iedereen neemt het aan. Deelbaar: je kunt precies betalen. Hanteerbaar: makkelijk mee te nemen. Duurzaam: gaat lang mee."])
    b.uitleg("veisen", 3, "Betalen met bonnen", "Een bedrijf wil zijn medewerkers betalen met cadeaubonnen van één winkel. Leg met twee eisen aan geld uit waarom dat geen goed geld is.", "Uitleg",
             "De bonnen zijn niet algemeen aanvaard: je kunt er alleen bij die ene winkel mee betalen. Ze zijn ook niet goed deelbaar: met bonnen van een vast bedrag kun je niet precies betalen.",
             ["niet algemeen aanvaard: je kunt er alleen bij die ene winkel mee betalen", "een tweede eis juist toegepast, bijvoorbeeld deelbaar: met bonnen van een vast bedrag kun je niet precies betalen"])


def p23(b):
    b.gf("vinfl", 1, [("Inflatie is een stijging van het gemiddelde prijspeil.", True), ("Het CBS meet de inflatie in Nederland.", True),
                      ("Bij hyperinflatie stijgen de prijzen heel langzaam.", False)],
         ["Hyperinflatie: een extreem snelle stijging van de prijzen."])
    keuzes(b, "vinfl", 2, "Kosten of bestedingen?", "Welke soort inflatie is het?", ["Kosteninflatie", "Bestedingsinflatie"], [
        ("Plastic wordt duurder, dus speelgoed wordt duurder.", 0), ("Iedereen wil dezelfde nieuwe sneakers, dus de winkel verhoogt de prijs.", 1),
        ("De lonen van buschauffeurs stijgen, dus een buskaartje wordt duurder.", 0), ("Iedereen wil in de zomer tegelijk op vakantie, dus vliegtickets worden duurder.", 1),
        ("De huur van winkelpanden stijgt, dus kappers verhogen hun prijzen.", 0), ("Mensen krijgen extra geld en kopen meer dan bedrijven kunnen maken.", 1)],
        ["Kosteninflatie: hogere kosten doorrekenen in de prijs. Bestedingsinflatie: consumenten willen meer kopen dan bedrijven kunnen maken."])
    b.uitleg("vinfl", 3, "De bakker en de fietsenmaker", "Een bakker zegt: 'Mijn brood wordt duurder, want gas en meel zijn duurder geworden.' Een fietsenmaker zegt: 'Ik verhoog mijn prijzen, want ik heb meer klanten dan fietsen.' Leg bij allebei uit welke soort inflatie het is en waarom.", "Uitleg",
             "De bakker: kosteninflatie, want zijn kosten (gas en meel) stijgen en die rekent hij door in de prijs. De fietsenmaker: bestedingsinflatie, want consumenten willen meer fietsen kopen dan hij heeft.",
             ["bakker: kosteninflatie, hogere kosten doorgerekend in de prijs", "fietsenmaker: bestedingsinflatie, de vraag is groter dan wat hij kan leveren"])

    reken(b, "vkoop", 1, "Meer of minder kopen?", "Het indexcijfer van het nominale inkomen (NIC) is 104. Het prijsindexcijfer (PIC) is 102.",
          [("Bereken het indexcijfer van het reële inkomen (RIC). Rond af op één decimaal.", rnd(D(104) / 102 * 100, 1), "RIC", "", "RIC = (NIC : PIC) × 100 = (104 : 102) × 100 = 102,0"),
           ("Met hoeveel procent verandert de koopkracht?", rnd(D(104) / 102 * 100, 1) - 100, "Koopkracht", "%", "RIC − 100 = 102,0 − 100 = 2,0%")])
    ric2 = rnd(D(104) / D("102.5") * 100, 1)
    reken(b, "vkoop", 2, "Het loon van Noah", "Het loon van Noah gaat van €2.200 naar €2.288 per maand. De prijzen stijgen met 2,5%.",
          [("Bereken het indexcijfer van zijn nominale inkomen (NIC).", D(104), "NIC", "", "(2.288 : 2.200) × 100 = 104"),
           ("Bereken het indexcijfer van zijn reële inkomen (RIC). Rond af op één decimaal.", ric2, "RIC", "", "PIC = 102,5. RIC = (104 : 102,5) × 100 = 101,5"),
           ("Met hoeveel procent verandert zijn koopkracht?", ric2 - 100, "Koopkracht", "%", "101,5 − 100 = 1,5%")])
    nic, ric3 = D("102.5"), rnd(D("102.5") / D("103.6") * 100, 1)
    assert D(3075) / 3000 * 100 == nic
    reken(b, "vkoop", 3, "Gelijk blijven", "Iemand verdient in 2025 €3.000 per maand en in 2026 €3.075. Het prijsindexcijfer van 2026 is 103,6 (2025 = 100).",
          [("Bereken het NIC van 2026.", nic, "NIC", "", "(3.075 : 3.000) × 100 = 102,5"),
           ("Bereken het RIC van 2026. Rond af op één decimaal.", ric3, "RIC", "", "(102,5 : 103,6) × 100 = 98,9"),
           ("Met hoeveel procent verandert de koopkracht? Typ een min-teken bij een daling.", ric3 - 100, "Koopkracht", "%", "98,9 − 100 = −1,1%"),
           ("Hoeveel euro had het loon in 2026 moeten zijn om de koopkracht gelijk te houden?", D(3000) * D("1.036"), "Loon nodig", "€", "Het loon moet even hard stijgen als de prijzen: 3.000 × 1,036 = €3.108,00")])

    reken(b, "vindex", 1, "Een broodje", "Een broodje kostte in het basisjaar €3,20. Nu kost het €3,52.",
          [("Bereken het indexcijfer.", D(110), "Indexcijfer", "", "(getal gevraagd jaar : getal basisjaar) × 100 = (3,52 : 3,20) × 100 = 110"),
           ("Met hoeveel procent is de prijs gestegen sinds het basisjaar?", D(10), "Stijging", "%", "110 − 100 = 10%")])
    tab = [["Jaar", "Prijs van een liter melk"], ["2023 (basisjaar)", "€1,20"], ["2024", "€1,26"], ["2025", "€1,14"]]
    reken(b, "vindex", 2, "Een liter melk", "De tabel laat de prijs van een liter melk zien. 2023 is het basisjaar.",
          [("Bereken het indexcijfer van 2024.", D(105), "2024", "", "(1,26 : 1,20) × 100 = 105"),
           ("Bereken het indexcijfer van 2025.", D(95), "2025", "", "(1,14 : 1,20) × 100 = 95"),
           ("Met hoeveel procent veranderde de prijs van 2024 naar 2025? Rond af op één decimaal en typ een min-teken bij een daling.", rnd(D("-0.12") / D("1.26") * 100, 1), "2024 naar 2025", "%", "(1,14 − 1,26) : 1,26 × 100 = −9,5%. Dus niet 95 − 105 = −10%.")], tabel=tab)
    assert D(15) * D("1.08") == D("16.20") and D(15) * D("1.134") == D("17.01") and D("22.68") / D("1.134") == 20
    reken(b, "vindex", 3, "Het treinkaartje", "Een treinkaartje kostte in 2022 €15,00. 2022 is het basisjaar. Het indexcijfer van de prijs is in 2024 108 en in 2025 113,4.",
          [("Bereken de prijs van het kaartje in 2024.", D("16.20"), "2024", "€", "(108 : 100) × 15 = €16,20"),
           ("Bereken de prijs van het kaartje in 2025.", D("17.01"), "2025", "€", "(113,4 : 100) × 15 = €17,01"),
           ("Met hoeveel procent steeg de prijs van 2024 naar 2025?", D(5), "2024 naar 2025", "%", "(113,4 − 108) : 108 × 100 = 5%. Dus niet 113,4 − 108 = 5,4%."),
           ("Een ander kaartje kost in 2025 €22,68, met hetzelfde indexcijfer. Bereken de prijs in 2022.", D(20), "2022", "€", "(22,68 : 113,4) × 100 = €20,00")])

    reken(b, "vreeel", 1, "Sparen", "De spaarrente is 2,4%. De inflatie is 1,5%.",
          [("Bereken de reële rente.", D("0.9"), "Reële rente", "%", "rente − inflatie = 2,4 − 1,5 = 0,9%"),
           ("Je hebt €2.000 op deze rekening. Bereken hoeveel rente je na een jaar krijgt.", D(48), "Rente", "€", "(2,4 : 100) × 2.000 = €48,00")])
    reken(b, "vreeel", 2, "€5.000 op de bank", "Je zet €5.000 op een spaarrekening. De rente is 1,5%. De inflatie is 3,2%.",
          [("Bereken de reële rente. Typ een min-teken als die negatief is.", D("-1.7"), "Reële rente", "%", "1,5 − 3,2 = −1,7%"),
           ("Bereken hoeveel rente je na een jaar krijgt.", D(75), "Rente", "€", "(1,5 : 100) × 5.000 = €75,00"),
           ("Bereken hoeveel er na een jaar op de rekening staat.", D(5075), "Na een jaar", "€", "5.000 + 75 = €5.075,00. Toch kun je er minder mee kopen, want de reële rente is negatief.")])
    reken(b, "vreeel", 3, "Vast of vrij", "Rekening A heeft een spaarrente van 1,8%; je kunt er altijd geld afhalen. Rekening B heeft 3,4% rente, maar je geld staat een jaar vast. De inflatie is 2,6%.",
          [("Bereken de reële rente van rekening A. Typ een min-teken als die negatief is.", D("-0.8"), "Rekening A", "%", "1,8 − 2,6 = −0,8%"),
           ("Bereken de reële rente van rekening B.", D("0.8"), "Rekening B", "%", "3,4 − 2,6 = 0,8%"),
           ("Je zet €8.000 op rekening B. Bereken hoeveel rente je na een jaar krijgt.", D(272), "Rente", "€", "(3,4 : 100) × 8.000 = €272,00")])


maak("j3vh2", "2", "De rol van geld", PARS, ONDERWERPEN, vul)
