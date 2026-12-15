# Vragenbank hoofdstuk 2 "Wat voor consument ben jij?" (3 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j3h2/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j3h2.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "c": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="2.1", t="Samen sta je sterker"), dict(id="2.2", t="Waar heb je recht op?"), dict(id="2.3", t="Hoe wil je wonen?"), dict(id="2.4", t="Wat doe jij voor het milieu?")]
ONDERWERPEN = [
 dict(id="corg", par="2.1", t="Consumentenorganisaties en tests", tip="Een consumentenorganisatie, zoals de Consumentenbond, komt op voor consumenten: producten testen en actievoeren. Vergelijkend warenonderzoek: verschillende merken van hetzelfde product testen. Beste uit de test: de hoogste kwaliteit. Beste koop: de beste verhouding tussen prijs en kwaliteit. Een bedrijf met een commercieel belang test niet altijd eerlijk."),
 dict(id="cmacht", par="2.1", t="Consumer power en keurmerken", tip="Consumer power: de macht van consumenten als zij samenwerken, bijvoorbeeld door samen een product niet meer te kopen. Keurmerk: een logo dat laat zien dat een product aan bepaalde eisen voldoet."),
 dict(id="ceenh", par="2.1", rek=True, t="De prijs per 100 gram", tip="Prijs per 100 gram = (prijs : aantal gram) × 100. Zo kun je verpakkingen eerlijk vergelijken."),
 dict(id="cgar", par="2.2", t="Garantie en een deugdelijk product", tip="Garantie: gaat een product bij normaal gebruik te snel kapot, dan moet de verkoper het oplossen. Deugdelijk product: gaat bij normaal gebruik een redelijke tijd mee. Schade door je eigen schuld valt er niet onder. De consumentenwetten gelden als je iets van een bedrijf koopt, niet van een particulier."),
 dict(id="cwet", par="2.2", t="Wetten, toezicht en de Geschillencommissie", tip="Warenwet: producten moeten veilig zijn. NVWA: controleert voedsel, producten en dierenwelzijn. Wet productaansprakelijkheid: de fabrikant betaalt schade door een fout in zijn product. Geschillencommissie: beslist bij een ruzie tussen consument en bedrijf; de uitspraak is bindend. ACM: let erop dat bedrijven consumenten eerlijk behandelen."),
 dict(id="cbedenk", par="2.2", t="Bedenktijd", tip="Wet koop op afstand: koop je via internet of telefoon, dan mag je de koop binnen 14 dagen ongedaan maken. Colportagewet: bij ongevraagde verkoop aan de deur of op straat mag je de koop binnen 14 dagen terugdraaien. Voor een geboekte reis geldt de bedenktijd niet."),
 dict(id="chuur", par="2.3", t="Sociale huur en vrije sector", tip="Woningmarkt: de vraag naar en het aanbod van woningen. Sociale huurwoning: van een woningcorporatie, met een lagere huur, voor mensen met een lager inkomen. De huur hangt af van een puntensysteem. Vrije sector: huurwoningen van particuliere verhuurders; de huur is vaak hoger."),
 dict(id="chuurt", par="2.3", rek=True, t="Huurtoeslag en huurstijging", tip="Huurtoeslag: een bijdrage van de overheid in de huur, voor mensen met een lager inkomen. Zelf betalen = huur − huurtoeslag. Stijging in procenten = (nieuw − oud) : oud × 100."),
 dict(id="ckoop", par="2.3", t="Een huis kopen", tip="Eerst bezichtigen, dan een bod uitbrengen. Zijn koper en verkoper het eens, dan tekenen zij het voorlopig koopcontract, vaak met ontbindende voorwaarden. De notaris maakt de akte. Het kadaster houdt bij wie de eigenaar is. De makelaar helpt bij het kopen of verkopen."),
 dict(id="ckk", par="2.3", rek=True, t="Kosten koper, makelaar en ozb", tip="Kosten koper: kosten boven op de prijs van het huis, zoals overdrachtsbelasting en de notaris. Loon van de makelaar = (percentage : 100) × verkoopprijs. Ozb: belasting die de eigenaar aan de gemeente betaalt = (percentage : 100) × WOZ-waarde."),
 dict(id="cmilieu", par="2.4", t="Consuminderen en milieuschade", tip="Consuminderen: bewust minder kopen en gebruiken, zoals iets laten repareren. Milieuschade: vervuilde lucht, afval en het opraken van grondstoffen. Fossiele brandstoffen (aardolie, aardgas, steenkool) raken op en geven CO₂. Ecologische voetafdruk: de ruimte op aarde die nodig is voor alles wat jij gebruikt."),
 dict(id="clabel", par="2.4", t="Energielabel en subsidie", tip="Energielabel: laat zien hoe zuinig iets is met energie; verplicht in de hele EU, bijvoorbeeld op een koelkast, een auto of een woning. Subsidie: een bijdrage van de overheid om iets te stimuleren, zoals zonnepanelen."),
 dict(id="cmaats", par="2.4", t="Maatschappelijke kosten", tip="Maatschappelijke kosten: nadelen waar de hele samenleving last van heeft en aan meebetaalt, zoals het opruimen van afval en het beschermen van de natuur."),
 dict(id="cenergie", par="2.4", rek=True, t="Besparen met een zuinig apparaat", tip="Besparing per jaar = (verbruik oud − verbruik nieuw) × prijs per kWh. Terugverdiend na: extra prijs : besparing per jaar."),
]


def vul(b):
    quiz(b, "j3h2", [
        "corg", "corg", "corg", "corg:2", "corg", "corg:2", "ceenh", "ceenh", "cmacht", "cmacht:2",            # 0-9
        "cmacht", "cgar", "cgar", "cgar:2", "cwet", "cwet", "cbedenk", "cbedenk:2", "cbedenk", "cwet:2",         # 10-19
        "cwet", "cwet:2", "chuur", "chuur", "chuur", "chuurt", "chuur:2", "ckoop", "ckoop", "ckoop:2",          # 20-29
        "ckk", "ckoop", "ckk", "ckk:2", "cmilieu", "cmilieu", "cmilieu", "clabel", "clabel:2", "clabel",        # 30-39
        "cmaats", "cmaats:2", "cmilieu:2", "cmilieu:2", "clabel"])                                             # 40-44
    p21(b)
    p22(b)
    p23(b)
    p24(b)


def p21(b):
    b.mc("corg", 1, "Wat betekent 'beste uit de test'?", "Het product met de hoogste kwaliteit", ["Het product met de laagste prijs", "Het product dat het meest verkocht wordt", "Het product met de meeste reclame"],
         "Beste uit de test: het product met de hoogste kwaliteit, ook als het duur is.")
    b.mc("corg", 2, "Op de site van een webshop staat een test. Het eigen product van de webshop wint. Waarom moet je oppassen?", "De webshop heeft een commercieel belang",
         ["De webshop mag geen tests plaatsen", "De webshop test nooit zelf producten", "Tests worden altijd door de overheid gemaakt"],
         "De webshop verdient eraan als jij het product koopt. Zo'n test is niet altijd eerlijk.")
    b.gf("corg", 2, [("De Consumentenbond test producten.", True), ("Bij vergelijkend warenonderzoek test je één merk heel uitgebreid.", False),
                     ("De beste koop heeft de beste verhouding tussen prijs en kwaliteit.", True), ("Een consumentenorganisatie voert soms actie tegen een bedrijf.", True)],
         ["Bij vergelijkend warenonderzoek vergelijk je verschillende merken van hetzelfde product."])
    tab = [["Stofzuiger", "Cijfer", "Prijs"], ["A", "8,6", "€329"], ["B", "8,1", "€149"], ["C", "6,2", "€99"]]
    b.opgave("corg", 3, "uitleg", "Drie stofzuigers", [deel("", "Leg uit welke stofzuiger 'beste uit de test' is en welke de 'beste koop'.",
             [open_("De Consumentenbond test drie stofzuigers: A krijgt een 8,6 en kost €329, B krijgt een 8,1 en kost €149, C krijgt een 6,2 en kost €99. Leg uit welke stofzuiger 'beste uit de test' is en welke de 'beste koop'.", "Uitleg",
                    "A is beste uit de test, want die heeft het hoogste cijfer: de hoogste kwaliteit. B is de beste koop: bijna even goed als A, maar veel goedkoper. C is wel goedkoper, maar de kwaliteit is veel lager.",
                    ["A: beste uit de test, het hoogste cijfer (de hoogste kwaliteit)", "B: beste koop, de beste verhouding tussen prijs en kwaliteit"])],
             "A: hoogste cijfer. B: goed cijfer voor een veel lagere prijs.")], tekst="De Consumentenbond test drie stofzuigers.", tabel=tab)

    b.mc("cmacht", 1, "Wat laat een keurmerk zien?", "Dat een product aan eisen voldoet", ["Dat een product in de aanbieding is", "Dat een product uit het buitenland komt", "Dat een product het goedkoopst is"],
         "Een keurmerk is een logo dat laat zien dat een product aan bepaalde eisen voldoet.")
    b.gf("cmacht", 1, [("Consumer power is de macht van consumenten die samenwerken.", True), ("Een keurmerk is een logo op een product.", True),
                       ("Een keurmerk laat zien dat een product het goedkoopst is.", False)],
         ["Een keurmerk laat zien dat een product aan bepaalde eisen voldoet."])
    b.uitleg("cmacht", 3, "Samen sterk", "Een kledingmerk laat kleding maken in fabrieken met slechte werkomstandigheden. Duizenden jongeren spreken op sociale media af dat ze het merk niet meer kopen. Leg uit hoe zij zo invloed hebben op het bedrijf.", "Uitleg",
             "Dit is consumer power: consumenten werken samen. Als veel mensen het merk niet meer kopen, verkoopt het bedrijf minder en verdient het minder. Om weer te verkopen, moet het bedrijf de werkomstandigheden verbeteren.",
             ["consumer power: consumenten werken samen", "het bedrijf verkoopt minder en moet daarom iets veranderen"])

    b.mc("ceenh", 1, "Een zak van 250 gram kost €1,00. Wat kost 100 gram?", "€0,40", ["€0,25", "€2,50", "€4,00"], "(1,00 : 250) × 100 = €0,40")
    b.mc("ceenh", 2, "Een fles van 1,5 liter kost €1,20. Wat kost 1 liter?", "€0,80", ["€1,20", "€1,80", "€0,60"], "1,20 : 1,5 = €0,80 per liter")
    reken(b, "ceenh", 1, "Pindakaas", "Een pot pindakaas van 350 gram kost €2,45.",
          [("Bereken de prijs per 100 gram.", D("0.70"), "Per 100 gram", "€", "(prijs : aantal gram) × 100 = (2,45 : 350) × 100 = €0,70")])
    reken(b, "ceenh", 2, "Muesli", "Een pak muesli van 500 gram kost €2,75. Een pak van 750 gram kost €3,90.",
          [("Bereken de prijs per 100 gram van het pak van 500 gram.", D("0.55"), "Pak van 500 gram", "€", "(2,75 : 500) × 100 = €0,55"),
           ("Bereken de prijs per 100 gram van het pak van 750 gram.", D("0.52"), "Pak van 750 gram", "€", "(3,90 : 750) × 100 = €0,52"),
           ("Hoeveel euro is het goedkoopste pak per 100 gram goedkoper?", D("0.03"), "Verschil", "€", "0,55 − 0,52 = €0,03: het grote pak is goedkoper.")])
    tab = [["Pak hagelslag", "Prijs"], ["400 gram", "€1,96"], ["600 gram", "€2,70"], ["1.000 gram", "€4,80"]]
    reken(b, "ceenh", 3, "Hagelslag", "De supermarkt verkoopt hagelslag in drie maten.",
          [("Bereken de prijs per 100 gram van het pak van 400 gram.", D("0.49"), "400 gram", "€", "(1,96 : 400) × 100 = €0,49"),
           ("Bereken de prijs per 100 gram van het pak van 600 gram.", D("0.45"), "600 gram", "€", "(2,70 : 600) × 100 = €0,45"),
           ("Bereken de prijs per 100 gram van het pak van 1.000 gram.", D("0.48"), "1.000 gram", "€", "(4,80 : 1.000) × 100 = €0,48"),
           ("Je hebt 1.200 gram nodig en koopt twee pakken van 600 gram. Bereken hoeveel je betaalt.", D("5.40"), "Twee pakken", "€", "2 × 2,70 = €5,40. Het grootste pak is hier niet het goedkoopst per 100 gram.")], tabel=tab)


def p22(b):
    b.mc("cgar", 1, "Een product gaat bij normaal gebruik te snel kapot. Wie moet het oplossen?", "De verkoper", ["De koper zelf", "De gemeente", "De Consumentenbond"],
         "Garantie: de verkoper moet het oplossen als het product bij normaal gebruik te snel kapotgaat.")
    b.gf("cgar", 1, [("Garantie geldt ook als je iets zelf kapotmaakt.", False), ("Een wasmachine hoort jaren mee te gaan.", True),
                     ("Koop je iets van een particulier, dan gelden de consumentenwetten niet.", True)],
         ["Schade door je eigen schuld valt niet onder de garantie."])
    keuzes(b, "cgar", 2, "Recht op garantie?", "Heeft de koper recht op garantie?", ["Wel garantie", "Geen garantie"], [
        ("Je nieuwe wasmachine lekt na vier maanden, terwijl je hem normaal gebruikt.", 0), ("Je laat je tablet van de trap vallen en het scherm breekt.", 1),
        ("De rits van een nieuwe jas gaat na twee weken stuk.", 0), ("Je koopt een gebruikte telefoon van een klasgenoot. Na een week doet hij het niet meer.", 1),
        ("Je wast een wollen trui op 90 graden, terwijl er 30 graden op het label staat.", 1), ("Een nieuwe stofzuiger gaat na een maand zomaar niet meer aan.", 0)],
        ["Garantie: bij normaal gebruik te snel kapot. Geen garantie bij eigen schuld of als je van een particulier koopt."])
    b.uitleg("cgar", 3, "Een redelijke tijd", "Lotte koopt in een winkel een wasmachine. Na anderhalf jaar gaat hij bij normaal gebruik kapot. De winkel zegt: 'U heeft hem al langer dan een jaar, dus pech gehad.' Leg uit of Lotte toch recht heeft op een oplossing.", "Uitleg",
             "Ja. Een deugdelijk product gaat bij normaal gebruik een redelijke tijd mee, en een wasmachine hoort jaren mee te gaan. Anderhalf jaar is te kort, dus de winkel moet het oplossen.",
             ["een deugdelijk product gaat bij normaal gebruik een redelijke tijd mee (een wasmachine jaren)", "anderhalf jaar is te kort: de winkel moet het oplossen"])

    b.gf("cwet", 2, [("De NVWA controleert ook het welzijn van dieren.", True), ("Bij productaansprakelijkheid betaalt de winkel altijd de schade.", False),
                     ("Volgens de Warenwet moet op een pak melk staan tot wanneer het houdbaar is.", True), ("Een consument moet zich niet houden aan een bindende uitspraak.", False)],
         ["Bij productaansprakelijkheid betaalt de fabrikant de schade door een fout in zijn product.", "Een bindende uitspraak geldt voor beide partijen."])
    b.uitleg("cwet", 3, "De step van Daan", "Het stuur van de nieuwe step van Daan breekt zomaar af. Daan valt en breekt zijn pols. Leg uit wie de schade moet betalen en welke wet dat regelt.", "Uitleg",
             "De fabrikant moet de schade betalen. Dat regelt de Wet productaansprakelijkheid: de fabrikant betaalt de schade die ontstaat door een fout in zijn product.",
             ["de fabrikant betaalt de schade", "de Wet productaansprakelijkheid: schade door een fout in het product"])

    b.gf("cbedenk", 1, [("Koop je iets in een webshop, dan heb je 14 dagen bedenktijd.", True), ("Bij verkoop aan de deur heb je geen bedenktijd.", False),
                        ("Voor een geboekte reis geldt de bedenktijd niet.", True)],
         ["Colportagewet: bij ongevraagde verkoop aan de deur heb je ook 14 dagen bedenktijd."])
    keuzes(b, "cbedenk", 2, "Welke wet?", "Welke wet geeft de koper bedenktijd?", ["Wet koop op afstand", "Colportagewet"], [
        ("Je bestelt telefonisch een nieuwe bank.", 0), ("Op straat sluit je een abonnement af op een tijdschrift.", 1), ("Je koopt sneakers via een app.", 0),
        ("Een verkoper belt aan en verkoopt je zonnepanelen.", 1), ("Je bestelt boeken in een webshop.", 0), ("Bij de voordeur teken je voor een nieuw internetabonnement.", 1)],
        ["Koop op afstand: via internet of telefoon. Colportage: ongevraagde verkoop aan de deur of op straat."])
    b.uitleg("cbedenk", 3, "Te laat?", "Ayla bestelt op 3 mei een jurk in een webshop. Op 22 mei wil ze de jurk terugsturen, omdat ze hem toch niet mooi vindt. De webshop weigert. Leg uit of de webshop gelijk heeft.", "Uitleg",
             "De webshop heeft gelijk. Volgens de Wet koop op afstand mag je een aankoop via internet binnen 14 dagen ongedaan maken. Op 22 mei zijn er al 19 dagen voorbij, dus Ayla is te laat.",
             ["bij koop op afstand is de bedenktijd 14 dagen", "er zijn al 19 dagen voorbij, dus de webshop heeft gelijk"])


def p23(b):
    b.mc("chuur", 1, "Van wie huur je een woning in de vrije sector?", "Van een particuliere verhuurder", ["Van een woningcorporatie in je wijk", "Van de gemeente waar je woont", "Van de notaris die de akte maakt"],
         "Vrije sector: huurwoningen van particuliere verhuurders.")
    b.mc("chuur", 1, "Waar is de huur meestal het hoogst?", "In de vrije sector", ["Bij een sociale huurwoning", "Bij een woningcorporatie", "In een flat van de corporatie"],
         "In de vrije sector is de huur vaak hoger dan bij een sociale huurwoning.")
    b.mc("chuur", 2, "Veel mensen zoeken een huis, maar er staan er weinig te koop. Waar gaat dit over?", "De woningmarkt", ["Het kadaster", "De vrije sector", "Het puntensysteem"],
         "Woningmarkt: de vraag naar en het aanbod van woningen.")
    b.mc("chuur", 2, "Een sociale huurwoning krijgt meer punten. Wat gebeurt er met de huur?", "De huur wordt hoger", ["De huur wordt lager", "De huur blijft gelijk", "De huur vervalt"],
         "Puntensysteem: hoe meer punten, hoe hoger de huur.")
    b.uitleg("chuur", 3, "Joris zoekt een huis", "Joris verdient veel en zoekt een huurhuis. Hij wil een sociale huurwoning, omdat de huur daar lager is. Leg uit waarom dat niet de bedoeling is en waar hij beter kan zoeken.", "Uitleg",
             "Sociale huurwoningen zijn bedoeld voor mensen met een lager inkomen; daarom is de huur lager. Joris verdient veel, dus hij kan beter in de vrije sector zoeken, bij een particuliere verhuurder.",
             ["sociale huurwoningen zijn voor mensen met een lager inkomen", "Joris kan beter in de vrije sector zoeken"])

    b.mc("chuurt", 1, "Wie betaalt de huurtoeslag?", "De overheid", ["De verhuurder", "De woningcorporatie", "De makelaar"], "Huurtoeslag: een bijdrage van de overheid in de huur.")
    b.mc("chuurt", 1, "Je huur is €700. Je krijgt €150 huurtoeslag. Wat betaal je zelf?", "€550", ["€850", "€150", "€700"], "700 − 150 = €550")
    b.mc("chuurt", 2, "De huur stijgt van €500 naar €520. Met hoeveel procent stijgt de huur?", "4%", ["20%", "2%", "5%"], "(520 − 500) : 500 × 100 = 4%")
    reken(b, "chuurt", 1, "De huur van Rik", "Rik huurt een sociale huurwoning voor €595,00 per maand. Hij krijgt €145,00 huurtoeslag.",
          [("Bereken hoeveel huur Rik zelf betaalt.", D(450), "Zelf betalen", "€", "huur − huurtoeslag = 595 − 145 = €450,00")])
    reken(b, "chuurt", 2, "Duurder huren", "De huur van een appartement in de vrije sector gaat van €1.150,00 naar €1.219,00 per maand.",
          [("Bereken met hoeveel procent de huur stijgt.", D(6), "Stijging", "%", "(nieuw − oud) : oud × 100 = (1.219 − 1.150) : 1.150 × 100 = 6%"),
           ("Bereken hoeveel euro de huurder per jaar meer betaalt.", D(828), "Per jaar meer", "€", "(1.219 − 1.150) × 12 = 69 × 12 = €828,00")])
    nh = D(680) * D("1.05")
    assert nh == 714
    reken(b, "chuurt", 3, "Wat betaalt Nadia zelf?", "Nadia betaalt €680,00 huur per maand en krijgt €205,00 huurtoeslag. Volgend jaar stijgt de huur met 5%. Haar huurtoeslag wordt dan €210,00.",
          [("Bereken de huur van volgend jaar.", nh, "Nieuwe huur", "€", "680 + (5 : 100) × 680 = 680 + 34 = €714,00"),
           ("Bereken wat Nadia nu zelf betaalt.", D(475), "Zelf nu", "€", "680 − 205 = €475,00"),
           ("Bereken wat Nadia volgend jaar zelf betaalt.", D(504), "Zelf volgend jaar", "€", "714 − 210 = €504,00"),
           ("Bereken met hoeveel procent het bedrag stijgt dat Nadia zelf betaalt. Rond af op één decimaal.", rnd(D(29) / 475 * 100, 1), "Stijging", "%", "(504 − 475) : 475 × 100 = 6,1%. Dat is meer dan 5%.")])

    keuzes(b, "ckoop", 2, "Wie doet wat?", "Wie hoort erbij?", ["Makelaar", "Notaris", "Kadaster"], [
        ("Onderhandelt over de prijs van het huis", 0), ("Maakt de akte waarmee het huis van eigenaar wisselt", 1), ("Houdt bij wie de eigenaar is van elk huis", 2),
        ("Krijgt een percentage van de verkoopprijs", 0), ("Koper en verkoper tekenen bij deze persoon de akte", 1), ("Hier staat na de verkoop de nieuwe eigenaar ingeschreven", 2)],
        ["Makelaar: helpt bij kopen of verkopen. Notaris: maakt de akte. Kadaster: het register van eigenaren."])
    b.uitleg("ckoop", 3, "Geen hypotheek, geen huis", "Sven en Mo tekenen een voorlopig koopcontract. Daarin staat dat de koop niet doorgaat als zij geen hypotheek krijgen. Leg uit hoe zo'n afspraak heet en waarom die handig is voor Sven en Mo.", "Uitleg",
             "Dit is een ontbindende voorwaarde: een afspraak waardoor de koop nog niet door hoeft te gaan. Krijgen ze geen hypotheek, dan kunnen ze het huis niet betalen. Door deze voorwaarde zitten ze dan niet aan de koop vast.",
             ["een ontbindende voorwaarde", "zonder hypotheek kunnen ze het huis niet betalen en zitten ze niet aan de koop vast"])

    reken(b, "ckk", 1, "De makelaar", "Een huis wordt verkocht voor €350.000. De makelaar krijgt 1,2% van de verkoopprijs.",
          [("Bereken hoeveel de makelaar krijgt.", D(4200), "Makelaar", "€", "(percentage : 100) × verkoopprijs = (1,2 : 100) × 350.000 = €4.200,00")])
    reken(b, "ckk", 1, "De ozb", "De WOZ-waarde van een huis is €240.000. De gemeente rekent 0,12% ozb per jaar.",
          [("Bereken hoeveel ozb de eigenaar per jaar betaalt.", D(288), "Ozb", "€", "(percentage : 100) × WOZ-waarde = (0,12 : 100) × 240.000 = €288,00")])
    assert D(312500) * 5 / 100 == 15625
    reken(b, "ckk", 2, "Een appartement kopen", "Familie Bos koopt een appartement voor €312.500. De kosten koper zijn 5% van de koopprijs. De gemeente stelt de WOZ-waarde vast op €298.000 en rekent 0,1% ozb.",
          [("Bereken de kosten koper.", D(15625), "Kosten koper", "€", "(5 : 100) × 312.500 = €15.625,00"),
           ("Bereken wat familie Bos in totaal betaalt voor het appartement.", D(328125), "Totaal", "€", "312.500 + 15.625 = €328.125,00"),
           ("Bereken de ozb per jaar.", D(298), "Ozb", "€", "(0,1 : 100) × 298.000 = €298,00")])
    assert D(425000) * D("0.014") == 5950 and D(410000) * D("0.0009") == 369
    reken(b, "ckk", 3, "Kopen en verkopen", "Een huis wordt verkocht voor €425.000. De makelaar van de verkoper krijgt 1,4% van de verkoopprijs. De kosten koper zijn 4,5% van de koopprijs. De WOZ-waarde is €410.000 en de ozb is 0,09%.",
          [("Bereken hoeveel de makelaar krijgt.", D(5950), "Makelaar", "€", "(1,4 : 100) × 425.000 = €5.950,00"),
           ("Bereken hoeveel de verkoper overhoudt na het betalen van de makelaar.", D(419050), "Verkoper houdt over", "€", "425.000 − 5.950 = €419.050,00"),
           ("Bereken wat de koper in totaal betaalt, met de kosten koper.", D(444125), "Koper betaalt", "€", "(4,5 : 100) × 425.000 = 19.125. 425.000 + 19.125 = €444.125,00"),
           ("Bereken de ozb die de nieuwe eigenaar per jaar betaalt.", D(369), "Ozb", "€", "(0,09 : 100) × 410.000 = €369,00")])


def p24(b):
    keuzes(b, "cmilieu", 1, "Consumeren of consuminderen?", "Is het consumeren of consuminderen?", ["Consumeren", "Consuminderen"], [
        ("Je laat het scherm van je telefoon repareren in plaats van een nieuwe te kopen.", 1), ("Je koopt elk jaar de nieuwste telefoon.", 0),
        ("Je leent een boormachine van de buren in plaats van er een te kopen.", 1), ("Je koopt elke week nieuwe kleding online.", 0),
        ("Je ruilt kleding met vrienden in plaats van nieuwe te kopen.", 1), ("Je gooit een kapotte stoel weg en koopt een nieuwe.", 0)],
        ["Consuminderen: bewust minder kopen en gebruiken, bijvoorbeeld repareren, lenen of ruilen."])
    b.uitleg("cmilieu", 3, "Je ecologische voetafdruk", "Leg uit wat een ecologische voetafdruk is. Geef ook twee manieren om je voetafdruk kleiner te maken.", "Uitleg",
             "De ecologische voetafdruk is de ruimte op aarde die nodig is voor alles wat jij gebruikt. Je maakt hem kleiner door bijvoorbeeld minder te vliegen en minder vlees te eten. Ook goed: consuminderen, zoals spullen laten repareren.",
             ["de ruimte op aarde die nodig is voor alles wat jij gebruikt", "twee juiste manieren, zoals minder vliegen en minder vlees eten"])

    b.gf("clabel", 1, [("Een energielabel laat zien hoe lang je garantie hebt.", False), ("Ook een woning heeft een energielabel.", True),
                       ("Subsidie is een bijdrage van de overheid.", True)],
         ["Een energielabel laat zien hoe zuinig iets is met energie."])
    b.gf("clabel", 2, [("Een energielabel laat zien hoe zuinig iets is met energie.", True), ("Het energielabel is alleen in Nederland verplicht.", False),
                       ("Ook een auto kan een energielabel hebben.", True), ("Subsidie is geld dat je aan de overheid betaalt.", False)],
         ["Het energielabel is verplicht in de hele EU.", "Subsidie is een bijdrage van de overheid om iets te stimuleren."])
    b.uitleg("clabel", 3, "Geld voor zonnepanelen", "De overheid geeft geld aan mensen die zonnepanelen kopen. Leg uit hoe dit heet en waarom de overheid dat doet.", "Uitleg",
             "Dit is subsidie: zo stimuleert de overheid dat mensen zonnepanelen kopen. Zonnepanelen maken stroom zonder fossiele brandstoffen, dus er komt minder CO₂ vrij en er is minder milieuschade.",
             ["subsidie: de overheid stimuleert dat mensen zonnepanelen kopen", "minder fossiele brandstoffen en CO₂, dus minder milieuschade"])

    b.mc("cmaats", 1, "Wie betaalt mee aan maatschappelijke kosten?", "De hele samenleving", ["Alleen de fabrikant", "Alleen de consument", "Alleen de winkel"],
         "Maatschappelijke kosten: nadelen waar de hele samenleving last van heeft en aan meebetaalt.")
    b.gf("cmaats", 2, [("Het beschermen van de natuur kost de samenleving geld.", True), ("Maatschappelijke kosten betaalt alleen de fabrikant die vervuilt.", False),
                       ("Vervuilde lucht door verkeer kan maatschappelijke kosten geven.", True)],
         ["De hele samenleving heeft er last van en betaalt mee."])
    b.uitleg("cmaats", 3, "Vaker vliegen", "Steeds meer mensen vliegen op vakantie. Leg uit dat dit maatschappelijke kosten kan geven. Geef een voorbeeld.", "Uitleg",
             "Door vliegen komt er meer CO₂ en vervuiling in de lucht. Daar heeft de hele samenleving last van en de samenleving betaalt mee, bijvoorbeeld aan het beschermen van de natuur.",
             ["vliegen geeft CO₂ en vervuiling: de hele samenleving heeft er last van", "de samenleving betaalt mee, met een juist voorbeeld"])

    reken(b, "cenergie", 1, "Een nieuwe koelkast", "Een oude koelkast verbruikt 380 kWh per jaar. Een nieuwe koelkast verbruikt 180 kWh per jaar. Stroom kost €0,25 per kWh.",
          [("Bereken hoeveel euro de nieuwe koelkast per jaar bespaart.", D(50), "Besparing", "€", "(verbruik oud − verbruik nieuw) × prijs per kWh = (380 − 180) × 0,25 = €50,00")])
    reken(b, "cenergie", 2, "De wasmachine", "Een oude wasmachine verbruikt 290 kWh per jaar. Een nieuwe verbruikt 160 kWh per jaar. Stroom kost €0,32 per kWh.",
          [("Bereken hoeveel kWh de nieuwe wasmachine per jaar minder verbruikt.", D(130), "Minder verbruik", "kWh", "290 − 160 = 130 kWh"),
           ("Bereken hoeveel euro je per jaar bespaart.", D("41.60"), "Besparing per jaar", "€", "130 × 0,32 = €41,60"),
           ("Bereken hoeveel euro je in 5 jaar bespaart.", D(208), "In 5 jaar", "€", "5 × 41,60 = €208,00")])
    reken(b, "cenergie", 3, "Twee vriezers", "Vriezer A kost €399,00 en verbruikt 150 kWh per jaar. Vriezer B kost €299,00 en verbruikt 260 kWh per jaar. Stroom kost €0,30 per kWh.",
          [("Bereken de stroomkosten per jaar van vriezer A.", D(45), "Vriezer A", "€", "150 × 0,30 = €45,00"),
           ("Bereken de stroomkosten per jaar van vriezer B.", D(78), "Vriezer B", "€", "260 × 0,30 = €78,00"),
           ("Na hoeveel jaar heeft vriezer A zijn hogere prijs terugverdiend? Rond af op één decimaal.", rnd(D(100) / 33, 1), "Terugverdiend na", "jaar", "extra prijs: 399 − 299 = €100. Besparing per jaar: 78 − 45 = €33. 100 : 33 = 3,0 jaar")])


maak("j3h2", "2", "Wat voor consument ben jij?", PARS, ONDERWERPEN, vul)
