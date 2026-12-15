# Vragenbank hoofdstuk 7 "Nederland handelsland" (4 mavo; ook SE 3.22 van 3 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h7/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h7.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties dan oefentoets A.
# De onderwerpen beginnen met "n": SE 3.22 legt deze bank naast die van 3 mavo H8 en 4 mavo H8.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="7.1", t="Nederland handelsland"), dict(id="7.2", t="Kunnen we vrij handelen?"), dict(id="7.3", t="Nederland en de EU"), dict(id="7.4", t="De wereld wordt kleiner")]
ONDERWERPEN = [
 dict(id="nhandel", par="7.1", t="Export, import en wederuitvoer", tip="Export levert inkomen en werkgelegenheid op; de Nederlandse markt is voor veel bedrijven te klein. Import: grondstoffen die we niet hebben, lagere prijzen, meer keuze. Wederuitvoer: invoeren en bijna onbewerkt weer uitvoeren."),
 dict(id="nquote", par="7.1", t="Exportquote, importquote en open economie", tip="Exportquote = (exportwaarde : nationaal inkomen) × 100. Hoge quotes: een open economie."),
 dict(id="nbalans", par="7.1", t="Betalingsbalans en handelsoverschot", tip="Betalingsbalans: alle ontvangsten uit en betalingen aan het buitenland. Handelssaldo = export − import; positief is een overschot."),
 dict(id="nkoers", par="7.1", t="Wisselkoers, export en import", tip="Daalt de euro, dan worden onze producten goedkoper voor het buitenland (meer export) en buitenlandse producten duurder voor ons (minder import)."),
 dict(id="narb", par="7.2", t="Internationale arbeidsverdeling en specialisatie", tip="Landen maken wat zij het best en goedkoopst kunnen en importeren de rest. Dat levert meer welvaart op."),
 dict(id="nprot", par="7.2", t="Protectiemaatregelen", tip="Invoerrechten, contingentering, invoerverbod, exportsubsidie en exportverbod. Doel: eigen bedrijven en banen beschermen. Nadeel: hogere prijzen voor consumenten."),
 dict(id="ninvoer", par="7.2", t="Rekenen met invoerrechten", tip="Invoerrecht = (percentage : 100) × prijs. Prijs met invoerrecht = prijs + invoerrecht."),
 dict(id="nwto", par="7.2", t="Vrijhandel en de WTO", tip="Vrijhandel: handel zonder handelsbelemmeringen. De WTO wil de handel vrijer en eerlijker maken en controleert afspraken."),
 dict(id="neu", par="7.3", t="De EU, vrij verkeer en harmonisatie", tip="Interne markt: grenzen spelen geen rol. Vrij verkeer van goederen en diensten, personen en kapitaal. Harmonisatie: regels op elkaar afstemmen."),
 dict(id="neuro", par="7.3", t="De euro, de EMU en de ECB", tip="EMU: de EU-landen met de euro. De ECB bewaakt de waarde van de euro (ongeveer 2% inflatie) en bepaalt de rente. Hogere rente: minder lenen en kopen."),
 dict(id="nglob", par="7.4", t="Globalisering en handelsverdragen", tip="Globalisering: mensen en bedrijven wereldwijd steeds meer verbonden. Handelsverdrag: afspraken om de handel te bevorderen, zoals lagere invoerheffingen. De EU sluit ze voor Nederland."),
 dict(id="nconc", par="7.4", t="Concurrentiepositie en nadelen van wereldhandel", tip="Sterke concurrentiepositie: goed onderwijs, goede infrastructuur, innovatie. Nadelen: banen naar lagelonenlanden, milieuschade, achterblijvende landen."),
 dict(id="npct", par="7.4", t="Procentuele verandering van export en import", tip="Procentuele verandering = (nieuw − oud) : oud × 100."),
]
PROT = ["Invoerrechten", "Contingentering", "Invoerverbod", "Exportsubsidie", "Exportverbod"]
VV = ["Goederen en diensten", "Personen", "Kapitaal"]


def vul(b):
    quiz(b, "j4h7", ["nhandel", "nhandel", "nhandel", "nhandel:2", "nhandel", "nquote", "nquote:2", "nquote:2", "nbalans", "nbalans", "nbalans:2", "nkoers", "nkoers:2", "nkoers:2",
                     "narb", "narb", "nprot", "nprot", "nprot", "nprot", "nprot", "nprot", "nwto", "nwto", "nwto", "nprot:2",
                     "neu", "neu", "neu", "neu", "neu", "neu:2", "neu:2", "neuro", "neuro", "neuro:2", "neuro", "neuro", "neuro:2", "neuro:2",
                     "nglob", "nglob", "nglob", "nglob:2", "nconc", "nconc:2", "nconc", "nconc:2", "nglob:2", "nconc:2"])
    p71(b)
    p72(b)
    p73(b)
    p74(b)


def p71(b):
    b.gf("nhandel", 1, [("Export is verkopen aan het buitenland.", True), ("Wederuitvoer zijn producten die in Nederland zijn gemaakt.", False),
                        ("Export zorgt voor werkgelegenheid in Nederland.", True), ("Nederland importeert bananen omdat dat verplicht is.", False)],
         ["Wederuitvoer: eerst ingevoerd, daarna bijna onbewerkt weer uitgevoerd.", "Bananen groeien hier niet door het klimaat."])
    keuzes(b, "nhandel", 2, "Export, import of wederuitvoer?", "Kies bij elk voorbeeld.", ["Export", "Import", "Wederuitvoer"], [
        ("Tomaten uit het Westland gaan naar Zweden.", 0), ("Een fabriek koopt koper uit Chili.", 1), ("Sinaasappels uit Spanje komen in Venlo aan en gaan in nieuwe kratten door naar Polen.", 2),
        ("Een Nederlands bedrijf verkoopt chipmachines aan Taiwan.", 0), ("Een kledingwinkel koopt jassen uit Turkije.", 1)],
        ["Export: verkopen aan het buitenland. Import: kopen uit het buitenland. Wederuitvoer: alleen doorvoeren, bijna niet bewerkt."])
    b.uitleg("nhandel", 3, "Een kleine thuismarkt", "Leg uit waarom export voor een Nederlandse fabrikant van baggerschepen zo belangrijk is.", "Uitleg",
             "De Nederlandse markt is te klein: in Nederland worden maar weinig baggerschepen gekocht. Door export kan de fabrikant veel meer verkopen. Dat levert inkomen en werkgelegenheid op.",
             ["de Nederlandse markt is te klein", "door export meer verkopen: inkomen en banen"])
    b.uitleg("nhandel", 3, "Waarom importeren?", "Noem drie redenen waarom Nederland producten uit het buitenland importeert. Geef bij elke reden een voorbeeld.", "Drie redenen",
             "Grondstoffen of producten die hier niet zijn (bijvoorbeeld olie of koper), producten die hier niet groeien door het klimaat (bananen, koffie), producten die in het buitenland goedkoper zijn (kleding) en meer keuze voor consumenten (buitenlandse merken).",
             ["eerste juiste reden met voorbeeld", "tweede juiste reden met voorbeeld", "derde juiste reden met voorbeeld"])

    for s, ni, ex, im in [(1, "940", "780", None), (2, "1012", "836.4", "751.8")]:
        ni, ex = D(ni), D(ex)
        tekst = "Het nationaal inkomen van een land is %s miljard euro. De exportwaarde is %s miljard euro." % (g(ni), g(ex))
        delen = [("Bereken de exportquote. Rond af op 1 decimaal.", rnd(ex / ni * 100, 1), "Exportquote", "%", "(exportwaarde : nationaal inkomen) × 100 = (%s : %s) × 100 = %s" % (g(ex), g(ni), pc(rnd(ex / ni * 100, 1))))]
        if im:
            im = D(im)
            tekst += " De importwaarde is %s miljard euro." % g(im)
            delen.append(("Bereken de importquote. Rond af op 1 decimaal.", rnd(im / ni * 100, 1), "Importquote", "%", "(importwaarde : nationaal inkomen) × 100 = (%s : %s) × 100 = %s" % (g(im), g(ni), pc(rnd(im / ni * 100, 1)))))
        reken(b, "nquote", s, "De handel in cijfers", tekst, delen)
    reken(b, "nquote", 3, "Open of gesloten?", "Land K heeft een nationaal inkomen van 2.400 miljard euro en een export van 312 miljard euro. Land L heeft een nationaal inkomen van 95 miljard euro en een export van 71,25 miljard euro.",
          [("Bereken de exportquote van land K.", D(13), "Exportquote K", "%", "(312 : 2.400) × 100 = 13,0%"),
           ("Bereken de exportquote van land L.", D(75), "Exportquote L", "%", "(71,25 : 95) × 100 = 75,0%")])
    b.uitleg("nquote", 3, "Kwetsbaar", "Land L heeft een exportquote van 75%. Leg uit waarom zo'n open economie kwetsbaar is als het in de rest van de wereld slecht gaat.", "Uitleg",
             "Het land verdient veel aan export. Gaat het slecht in andere landen, dan kopen die minder. De export daalt, bedrijven verkopen minder en er kunnen banen verdwijnen.",
             ["het land is afhankelijk van export (andere landen kopen minder)", "export daalt, dus minder productie en banen"])

    for s, ex, im in [(1, "642", "598"), (2, "517.3", "534.8")]:
        ex, im = D(ex), D(im)
        reken(b, "nbalans", s, "Overschot of tekort?", "De exportwaarde van een land is %s miljard euro. De importwaarde is %s miljard euro." % (g(ex), g(im)),
              [("Bereken het handelssaldo in miljard euro. Typ een min-teken bij een tekort.", ex - im, "Handelssaldo", "miljard", "exportwaarde − importwaarde = %s − %s = %s (%s)" % (g(ex), g(im), g(ex - im), "overschot" if ex > im else "tekort"))])
    keuzes(b, "nbalans", 2, "Geld erin of eruit?", "Levert het Nederland geld op uit het buitenland, of gaat er geld naar het buitenland?", ["Ontvangst uit het buitenland", "Betaling aan het buitenland"], [
        ("Een Nederlands bedrijf verkoopt bloemen aan Italië.", 0), ("Nederlanders gaan op vakantie in Spanje.", 1), ("Duitse toeristen overnachten in Zeeland.", 0),
        ("Een Nederlands bedrijf koopt olie uit Noorwegen.", 1), ("Een Belg werkt in Nederland en stuurt zijn loon naar huis.", 1)],
        ["Export en buitenlandse toeristen hier leveren geld op.", "Import en onze toeristen in het buitenland kosten geld."])
    b.uitleg("nbalans", 3, "De betalingsbalans", "Leg uit wat een handelsoverschot is en waarom het goed is voor Nederland.", "Uitleg",
             "Bij een handelsoverschot is de exportwaarde hoger dan de importwaarde: er komt meer geld uit het buitenland binnen dan eruit gaat. Dat zorgt voor inkomen en werkgelegenheid.",
             ["exportwaarde hoger dan importwaarde (meer geld binnen dan eruit)", "goed voor inkomen of werkgelegenheid"])

    keuzes(b, "nkoers", 2, "De euro daalt", "De euro wordt minder waard ten opzichte van de dollar. Wat gebeurt er?", ["Stijgt", "Daalt"], [
        ("De prijs van Nederlandse kaas voor Amerikanen", 1), ("De export van Nederland naar de VS", 0), ("De prijs van Amerikaanse computers voor Nederlanders", 0),
        ("De import uit de VS", 1), ("Het aantal Amerikaanse toeristen in Nederland", 0)],
        ["Een goedkopere euro: onze producten goedkoper voor Amerikanen, Amerikaanse producten duurder voor ons."])
    b.mc("nkoers", 1, "Wat is een valuta?", "De geldsoort van een land", ["De belasting op import", "De rente van de ECB", "De prijs van een aandeel"],
         "Valuta: de euro, de dollar, het pond.")
    b.uitleg("nkoers", 3, "Een dure euro", "De euro stijgt in waarde ten opzichte van de dollar. Leg uit wat er gebeurt met de export van Nederlandse bloemen naar de VS.", "Uitleg",
             "Amerikanen moeten meer dollars betalen voor één euro. Nederlandse bloemen worden voor hen duurder. Ze kopen er minder van: de export daalt.",
             ["Nederlandse bloemen worden duurder voor Amerikanen (meer dollars per euro)", "de export naar de VS daalt"])
    b.mc("nkoers", 3, "De euro daalt ten opzichte van de dollar. Welk Nederlands bedrijf heeft daar last van?", "Een bedrijf dat veel grondstoffen uit de VS koopt",
         ["Een bedrijf dat veel machines naar de VS verkoopt", "Een hotel met veel Amerikaanse gasten", "Een bloemenkweker die exporteert naar de VS"],
         "Een goedkopere euro maakt producten uit de VS duurder. Een bedrijf dat daar inkoopt, betaalt meer.")


def p72(b):
    b.gf("narb", 1, [("Bij internationale arbeidsverdeling maakt elk land alle producten zelf.", False), ("Specialisatie levert meer welvaart op.", True),
                     ("Nederland exporteert veel bloemen en groenten.", True), ("Bij specialisatie importeert een land niets meer.", False)],
         ["Elk land maakt waar het het best en goedkoopst in is.", "Wat een land niet zelf maakt, importeert het."])
    b.mc("narb", 2, "Land A maakt goedkoop kleding, land B maakt goede machines. Wat is het slimst?", "A kleding en B machines, dan ruilen",
         ["A en B maken allebei alles zelf", "A en B maken allebei alleen kleding", "A maakt machines en B maakt kleding"],
         "Bij internationale arbeidsverdeling maakt elk land waar het het best en goedkoopst in is, en ruilt het met andere landen.")
    b.uitleg("narb", 3, "Specialiseren", "Leg uit waarom internationale arbeidsverdeling zorgt voor meer welvaart. Noem ook een nadeel voor een land.", "Voordeel en nadeel",
             "Elk land maakt waar het het best en goedkoopst in is. Er wordt meer en goedkoper geproduceerd: meer welvaart. Nadeel: een land wordt afhankelijk van andere landen, of er verdwijnen banen in sectoren die het niet meer zelf doet.",
             ["meer en goedkoper produceren omdat elk land doet waar het goed in is: meer welvaart", "een nadeel: afhankelijk van andere landen of banen verdwijnen"])

    keuzes(b, "nprot", 1, "Welke maatregel?", "Kies bij elk voorbeeld de protectiemaatregel.", PROT, [
        ("Op ingevoerde fietsen komt 12% belasting.", 0), ("Er mogen hooguit 8.000 ton aardappelen worden ingevoerd.", 1), ("Bedrijven krijgen geld voor elke machine die ze uitvoeren.", 3),
        ("Chipmachines mogen niet naar land Z.", 4), ("Kipfilet met verboden stoffen mag het land niet in.", 2), ("Er mogen per jaar hooguit 2 miljoen paar schoenen worden ingevoerd.", 1)],
        ["Invoerrechten: belasting. Contingentering: maximum. Invoerverbod: niets erin. Exportsubsidie: geld voor export. Exportverbod: niets eruit."])
    b.mc("nprot", 2, "De VS leggen invoerrechten op Europees staal. Wie heeft daar voordeel van?", "Staalbedrijven in de VS", ["Autofabrieken in de VS", "Staalbedrijven in Europa", "Consumenten in de VS"],
         "De invoerrechten beschermen de eigen staalbedrijven tegen buitenlandse concurrentie.")
    b.uitleg("nprot", 3, "Protectie", "Leg uit waarom een land protectiemaatregelen neemt. Noem ook een nadeel voor de consumenten in dat land.", "Doel en nadeel",
             "Het land wil de eigen productie en werkgelegenheid beschermen tegen concurrentie uit het buitenland. Nadeel: ingevoerde producten worden duurder of er is minder keuze.",
             ["doel: eigen bedrijven en banen beschermen", "nadeel: hogere prijzen of minder keuze voor consumenten"])
    b.uitleg("nprot", 3, "Terugslaan", "Land X legt invoerrechten op Nederlandse kaas. Nederland (de EU) legt daarna invoerrechten op auto's uit land X. Leg uit waarom zo'n handelsoorlog voor beide landen slecht is.", "Uitleg",
             "Beide landen verkopen minder aan elkaar: hun export daalt en er kunnen banen verdwijnen. Consumenten in beide landen betalen meer voor ingevoerde producten.",
             ["de export van beide landen daalt (banen verdwijnen)", "consumenten betalen meer (minder keuze)"])

    for s, wat, prijs, pct in [(1, "een e-bike uit China", "1450", 6), (2, "een partij zonnepanelen", "86400", "14.5")]:
        prijs, pct = D(prijs), D(pct)
        h = rnd(pct / 100 * prijs)
        reken(b, "ninvoer", s, "Invoerrechten", "Een importeur koopt %s voor %s. Daarop komt %s invoerrecht." % (wat, eu(prijs), pc(pct)),
              [("Bereken het invoerrecht.", h, "Invoerrecht", "€", "(percentage : 100) × totaal = (%s : 100) × %s = %s" % (g(pct), g(prijs, 2), eu(h))),
               ("Bereken de prijs met invoerrecht.", prijs + h, "Prijs met invoerrecht", "€", "%s + %s = %s" % (eu(prijs), eu(h), eu(prijs + h)))])
    reken(b, "ninvoer", 3, "Concurreren met de heffing", "Een Chinese fiets kost €380, een Nederlandse fiets €440. De EU legt 18% invoerrecht op Chinese fietsen.",
          [("Bereken de prijs van de Chinese fiets met invoerrecht.", D("448.40"), "Prijs Chinese fiets", "€", "380 + (0,18 × 380) = 380 + 68,40 = €448,40"),
           ("Bereken hoeveel procent invoerrecht er minstens nodig is, zodat de Chinese fiets niet goedkoper is dan de Nederlandse. Rond af op 1 decimaal.", D("15.8"), "Minimaal invoerrecht", "%",
            "Verschil: 440 − 380 = 60. (60 : 380) × 100 = 15,8%")])
    b.gf("nwto", 1, [("Vrijhandel is handel zonder handelsbelemmeringen.", True), ("De WTO wil de handel minder vrij maken.", False),
                     ("Tussen de EU-landen is er vrijhandel.", True), ("De WTO bewaakt de waarde van de euro.", False)],
         ["De WTO wil de handel vrijer en eerlijker maken.", "De ECB bewaakt de euro."])
    b.mc("nwto", 2, "Een land houdt zich niet aan de afspraken over invoerrechten. Welke organisatie controleert dat?", "De WTO", ["De ECB", "De EMU", "Het CBS"],
         "De WTO controleert of landen hun afspraken over handel nakomen.")
    b.uitleg("nwto", 3, "Waarom vrijhandel?", "Leg uit waarom vrijhandel goed is voor consumenten. Leg ook uit waarom sommige bedrijven er bang voor zijn.", "Uitleg",
             "Zonder invoerrechten zijn buitenlandse producten goedkoper en is er meer keuze. Bedrijven die duurder produceren, krijgen meer concurrentie en kunnen klanten en banen verliezen.",
             ["consumenten: lagere prijzen of meer keuze", "bedrijven: meer concurrentie, kans op verlies van klanten of banen"])


def p73(b):
    keuzes(b, "neu", 1, "Welk vrij verkeer?", "Kies bij elk voorbeeld.", VV, [
        ("Een Nederlandse kok gaat in Oostenrijk werken.", 1), ("Een Duits bedrijf verkoopt wasmachines in Nederland zonder invoerrecht.", 0),
        ("Een Nederlandse belegger koopt aandelen van een Frans bedrijf.", 2), ("Een Italiaanse studente studeert in Groningen.", 1), ("Een Belgische schilder schildert een huis in Breda.", 0)],
        ["Personen: wonen, werken, studeren.", "Goederen en diensten: producten en werk.", "Kapitaal: sparen, beleggen, investeren."])
    b.mc("neu", 2, "In alle EU-landen gelden dezelfde veiligheidseisen voor speelgoed. Wat is het voordeel voor een speelgoedfabriek?", "Hij kan overal hetzelfde speelgoed verkopen",
         ["Hij hoeft geen belasting te betalen", "Hij krijgt subsidie van de EU", "Hij heeft geen concurrenten meer"], "Door harmonisatie gelden overal dezelfde regels.")
    b.uitleg("neu", 3, "Meer concurrentie", "Leg uit hoe de interne markt van de EU zorgt voor meer concurrentie tussen bedrijven. Leg ook uit wat de consument daaraan heeft.", "Uitleg",
             "Bedrijven uit alle EU-landen kunnen zonder invoerrechten in Nederland verkopen. Nederlandse bedrijven krijgen dus meer concurrenten. Voor de consument: lagere prijzen, betere kwaliteit en meer keuze.",
             ["bedrijven uit andere EU-landen verkopen hier zonder invoerrechten: meer concurrenten", "consument: lagere prijzen, betere kwaliteit of meer keuze"])
    b.uitleg("neu", 3, "Harmonisatie", "Leg uit wat harmonisatie is en waarom het vaak lang duurt.", "Uitleg",
             "Harmonisatie is het op elkaar afstemmen van wetten en regels in de EU. Het duurt lang, omdat alle lidstaten het eens moeten zijn.",
             ["regels en wetten in de EU op elkaar afstemmen", "het duurt lang omdat alle lidstaten het eens moeten zijn"])
    b.gf("neuro", 1, [("De ECB bewaakt de waarde van de euro.", True), ("Alle EU-landen hebben de euro.", False),
                      ("Met de euro heb je geen kosten voor geld wisselen in andere eurolanden.", True), ("De ECB streeft naar 10% inflatie per jaar.", False)],
         ["Niet alle EU-landen hebben de euro.", "De ECB streeft naar ongeveer 2% inflatie."])
    b.mc("neuro", 2, "De inflatie in de eurolanden is 6%. Wat doet de ECB waarschijnlijk?", "De rente verhogen", ["De rente verlagen", "Meer geld bijdrukken", "De btw verhogen"],
         "Bij hoge inflatie verhoogt de ECB de rente. Mensen lenen dan minder en kopen minder; de prijzen stijgen minder hard.")
    b.uitleg("neuro", 3, "De rente gaat omlaag", "De ECB verlaagt de rente. Leg uit wat er gebeurt met het koopgedrag van consumenten. Leg ook uit waarom de rente van ING en Rabobank meegaat.", "Uitleg",
             "De rente van de banken is afgeleid van de rente van de ECB, dus die daalt ook. Lenen wordt goedkoper en sparen levert minder op. Consumenten lenen meer en kopen meer.",
             ["de rente van de banken is afgeleid van de ECB-rente", "lenen goedkoper of sparen levert minder op: consumenten kopen meer"])
    b.uitleg("neuro", 3, "Prijsstabiliteit", "Leg uit wat prijsstabiliteit is en waarom de ECB dat belangrijk vindt.", "Uitleg",
             "Prijsstabiliteit: de euro behoudt zijn koopkracht, de prijzen stijgen niet te veel (ongeveer 2% per jaar). Dan houden mensen hun koopkracht en kunnen bedrijven en consumenten vooruit plannen.",
             ["de prijzen stijgen niet te veel (ongeveer 2%): de euro houdt zijn koopkracht", "belang: mensen houden koopkracht (of je kunt vooruit plannen)"])


def p74(b):
    b.gf("nglob", 1, [("Door globalisering raken landen meer met elkaar verbonden.", True), ("Een handelsverdrag verbiedt handel tussen twee landen.", False),
                      ("De EU sluit handelsverdragen namens Nederland.", True), ("In een handelsverdrag staan vaak hogere invoerheffingen.", False)],
         ["Een handelsverdrag bevordert de handel.", "Er staan vaak lagere invoerheffingen in."])
    b.mc("nglob", 2, "Waardoor neemt de globalisering steeds meer toe?", "Internet en goedkoper vervoer", ["Hogere invoerheffingen overal", "Meer controles aan de grens", "Minder afspraken over handel"],
         "Door internet en goedkoop transport raken landen meer met elkaar verbonden.")
    b.uitleg("nglob", 3, "Een handelsverdrag", "Leg uit wat een handelsverdrag is. Noem een voordeel voor Nederlandse bedrijven.", "Uitleg",
             "Een handelsverdrag: afspraken tussen landen om de handel te bevorderen, bijvoorbeeld lagere invoerheffingen. Voordeel: Nederlandse bedrijven kunnen goedkoper en makkelijker exporteren naar dat land.",
             ["afspraken tussen landen om de handel te bevorderen (bijv. lagere invoerheffingen)", "voordeel: makkelijker of goedkoper exporteren, meer verkopen"],
             tekst="De EU sluit een handelsverdrag met Canada.")
    b.mc("nglob", 3, "Welk voorbeeld laat globalisering zien?", "Een broek uit Italië, gemaakt in India, verkocht hier",
         ["Een bakker in Utrecht verkoopt brood aan klanten in Utrecht", "Een boer in Friesland verkoopt melk aan een Friese zuivelfabriek", "Een gemeente bouwt een nieuwe school voor kinderen uit het dorp"],
         "Bij globalisering zijn mensen en bedrijven over de hele wereld met elkaar verbonden.")

    b.mc("nconc", 1, "Wat is innovatie?", "Vernieuwing van producten of productie", ["Een belasting op ingevoerde producten", "Het verhuizen van een fabriek", "Een afspraak tussen twee landen"],
         "Innovatie: nieuwe producten of nieuwe manieren van produceren.")
    b.mc("nconc", 1, "Wat hoort bij de infrastructuur?", "Wegen, spoorlijnen en havens", ["Scholen, universiteiten en musea", "Fabrieken, machines en robots", "Banken, verzekeraars en beurzen"],
         "Infrastructuur: wegen, spoorlijnen, havens en vliegvelden.")
    b.mc("nconc", 3, "Nederland heeft hoge lonen. Hoe kan het toch goed concurreren?", "Door slimme machines en innovatie", ["Door de lonen nog verder te verhogen", "Door minder te investeren in scholen", "Door de haven van Rotterdam te sluiten"],
         "Met innovatie en goede machines kan Nederland betere of goedkopere producten maken.")
    keuzes(b, "nconc", 2, "Sterker of zwakker?", "Wordt de concurrentiepositie van Nederland sterker of zwakker?", ["Sterker", "Zwakker"], [
        ("Er komt meer geld voor goed onderwijs.", 0), ("De lonen stijgen veel harder dan in andere landen.", 1), ("De haven van Rotterdam wordt uitgebreid.", 0),
        ("Bedrijven doen minder aan innovatie.", 1), ("Nederlandse bedrijven ontwikkelen slimme nieuwe machines.", 0)],
        ["Sterk: goed onderwijs, goede infrastructuur, innovatie.", "Zwak: hoge kosten, weinig vernieuwing."])
    b.uitleg("nconc", 3, "Productie verhuist", "Leg uit waarom de fabriek naar een lagelonenland gaat. Leg ook uit wie in Nederland daar vooral last van heeft.", "Uitleg",
             "In een lagelonenland zijn de lonen lager, dus de productie is goedkoper. Vooral laagopgeleide productiemedewerkers in Nederland verliezen hun baan.",
             ["de lonen zijn daar lager: goedkoper produceren", "laagopgeleide productiemedewerkers verliezen hun baan"],
             tekst="Een Nederlandse schoenenfabriek verhuist zijn productie naar een lagelonenland.")
    b.uitleg("nconc", 3, "Nadelen van wereldhandel", "Noem twee nadelen van de toenemende wereldhandel.", "Twee nadelen",
             "Bijvoorbeeld: banen verdwijnen naar lagelonenlanden, milieuschade (bossen gekapt, meer transport en vervuiling), en landen met een slechte concurrentiepositie raken verder achterop.",
             ["eerste juiste nadeel", "tweede juiste nadeel"])

    for s, wat, oud, nieuw in [(1, "De export van bloemen", "6.2", "6.82"), (2, "De import van olie", "48.5", "41.9")]:
        oud, nieuw = D(oud), D(nieuw)
        v = rnd((nieuw - oud) / oud * 100, 1)
        reken(b, "npct", s, "Meer of minder handel", "%s ging van %s miljard euro naar %s miljard euro." % (wat, g(oud), g(nieuw)),
              [("Bereken met hoeveel procent dat is veranderd. Rond af op 1 decimaal. Typ een min-teken bij een daling.", v, "Verandering", "%",
                "(nieuw − oud) : oud × 100 = (%s − %s) : %s × 100 = %s" % (g(nieuw), g(oud), g(oud), pc(v)))])
    reken(b, "npct", 2, "Export naar de VS", "De export van Nederland naar de VS was vorig jaar 38,4 miljard euro. Dit jaar is hij 4,5% gestegen.",
          [("Bereken de export van dit jaar in miljard euro. Rond af op 1 decimaal.", rnd(D("38.4") * D("1.045"), 1), "Export dit jaar", "miljard", "38,4 + ((4,5 : 100) × 38,4) = 38,4 + 1,728 = 40,1 miljard euro")])
    reken(b, "npct", 3, "Na het handelsverdrag", "Voor een handelsverdrag was de export naar land C 12,5 miljard euro en de import uit land C 9,8 miljard euro. Na het verdrag is de export 15,0 miljard en de import 11,27 miljard.",
          [("Bereken met hoeveel procent de export is gestegen.", D(20), "Stijging export", "%", "(15,0 − 12,5) : 12,5 × 100 = 20,0%"),
           ("Bereken met hoeveel procent de import is gestegen.", D(15), "Stijging import", "%", "(11,27 − 9,8) : 9,8 × 100 = 15,0%"),
           ("Bereken het handelssaldo met land C na het verdrag.", D("3.73"), "Handelssaldo", "miljard", "15,0 − 11,27 = 3,73 miljard euro (overschot)")])


maak("j4h7", "7", "Nederland handelsland", PARS, ONDERWERPEN, vul)
