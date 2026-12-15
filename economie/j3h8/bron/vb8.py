# Vragenbank H8 "Over de grens" (3 mavo, SE 3.22), alle paragrafen.
# Inhoud: de leeromgeving van H8 (data.json: vragen, antwoorden en begrippen uit de PowerPoints van de docent) en de formules van de rekentrainer (reken.js).
# Landen en bedragen in de rekenvragen zijn verzonnen ("land A"); er staan geen echte cijfers in.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd, pc
from vbhulp import heel, cent

PROT = ["Invoerrechten", "Contingentering", "Invoerverbod", "Exportsubsidie"]
HULP = ["Noodhulp", "Structurele hulp", "Gebonden hulp"]
VV = ["Goederen en diensten", "Personen", "Kapitaal"]
LANDEN = ["land A", "land B", "land C", "land D", "land E", "land F", "land G", "land H"]


def mrd(x):
    return "€%s miljard" % g(x)


def vul(b):
    handel(b)
    weder(b)
    quote(b)
    balans(b)
    concur(b)
    protectie(b)
    invoer(b)
    vrij(b)
    eu_(b)
    euro(b)
    wissel(b)
    hoofd(b)
    ontw(b)
    hulp(b)


# ------------------------------------------------------------------ 8.1
def handel(b):
    b.mc("handel", 1, "Wat is import?", "Goederen en diensten kopen uit het buitenland", ["Goederen en diensten verkopen aan het buitenland",
         "Producten invoeren en weer uitvoeren", "Producten maken voor de eigen markt"], "Import (invoer) is kopen uit het buitenland. Export (uitvoer) is verkopen aan het buitenland.")
    b.mc("handel", 1, "Waarom importeert Nederland cacaobonen?", "Het klimaat is hier niet geschikt", ["Ze zijn hier te duur om te maken", "Consumenten willen geen Nederlandse",
         "De EU verbiedt het telen hier"], "Cacaobonen groeien hier niet: het klimaat is niet geschikt.")
    b.gf("handel", 1, [("Veel export zorgt voor meer werkgelegenheid.", True),
                       ("Een land importeert alleen producten die het zelf niet kan maken.", False),
                       ("Door import krijgen consumenten een ruimere keuze.", True)],
         ["Export: meer productie, meer banen en meer belasting voor de overheid.", "Redenen voor import: klimaat, goedkoper in het buitenland en meer keuze."])
    b.mc("handel", 2, "Waarom koopt Nederland veel kleding uit Bangladesh?", "De productie daar is goedkoper", ["Het klimaat is daar beter voor kleding",
         "Nederland mag zelf geen kleding maken", "Bangladesh heeft een open economie"], "Een reden om te importeren: de productie in een ander land is goedkoper.")
    b.indeel("handel", 2, "Waarom importeren?", "Kies bij elk product de reden voor de import.", ["Het klimaat", "Goedkoper in het buitenland", "Meer keuze"], [
        ("Bananen", 0), ("Goedkope T-shirts uit Azië", 1), ("Italiaanse kaas naast Nederlandse kaas", 2), ("Koffiebonen", 0), ("Speelgoed dat in China goedkoper wordt gemaakt", 1)],
        ["Klimaat: het groeit hier niet.", "Goedkoper: de productie in het buitenland kost minder.", "Meer keuze: er is hier al iets, maar consumenten willen meer soorten."])
    b.uitleg("handel", 3, "Een fabriek exporteert meer",
             "Noem twee voordelen voor Nederland als deze fabriek meer exporteert. Leg bij allebei uit waarom.", "Twee voordelen",
             "Meer werkgelegenheid: de fabriek maakt meer en heeft meer mensen nodig. De overheid krijgt meer belasting, want de fabriek verdient meer en er werken meer mensen.",
             ["meer werkgelegenheid, want er wordt meer geproduceerd", "meer belasting voor de overheid"],
             tekst="Een Nederlandse machinefabriek krijgt grote bestellingen uit Duitsland en Frankrijk.")


def weder(b):
    b.mc("weder", 1, "Wat is wederuitvoer?", "Invoeren en bijna onbewerkt weer uitvoeren", ["Producten maken en zelf in Nederland verkopen",
         "Producten uitvoeren en later weer terugkopen", "Producten invoeren en hier helemaal opmaken"], "Wederuitvoer: invoeren en daarna, bijna zonder bewerking, weer uitvoeren.")
    b.mc("weder", 2, "Waarom heeft wederuitvoer een kleine toegevoegde waarde?", "De producten worden hier nauwelijks bewerkt", ["De producten zijn in het buitenland goedkoper",
         "Er wordt geen belasting over betaald", "De producten blijven in Nederland"], "Er wordt bijna niets aan gedaan. Er komt dus weinig waarde bij.")
    b.uitleg("weder", 3, "Via Rotterdam",
             "Is dit wederuitvoer? Leg uit waarom. Leg ook uit waarom Nederland er toch iets aan verdient.", "Uitleg",
             "Ja: de schoenen worden ingevoerd en bijna zonder bewerking weer uitgevoerd. Nederland verdient aan het overslaan en vervoeren, maar de toegevoegde waarde is klein.",
             ["ja, invoeren en bijna onbewerkt weer uitvoeren", "Nederland verdient aan overslaan of vervoer, maar de toegevoegde waarde is klein"],
             tekst="Een schip met schoenen uit Vietnam komt aan in de haven van Rotterdam. De dozen gaan met vrachtwagens door naar Duitsland en Oostenrijk.")


def quote(b):
    r = random.Random(811)
    for i, land in enumerate(r.sample(LANDEN, 6)):
        ni = heel(r, 60, 950, 10)
        w = rnd(ni * D(r.randrange(18, 82)) / 100, 0)
        s = "export" if i % 2 == 0 else "import"
        a = rnd(w / ni * 100, 1)
        b.reken("quote", 1, "De %squote" % s, [
            deel("", "Bereken de %squote. Rond af op 1 decimaal." % s, [num(a, s.capitalize() + "quote", eenh="%", tol=0.05)],
                 ["%squote = (%s : nationaal inkomen) × 100" % (s.capitalize(), s), "(%s : %s) × 100 = %s" % (g(w), g(ni), pc(a, 1))])],
            tekst="Het nationaal inkomen van %s is %s. De %s is %s." % (land, mrd(ni), s, mrd(w)))
    for land in r.sample(LANDEN, 5):
        ni = heel(r, 200, 900, 10)
        q = r.randrange(25, 85)
        w = rnd(D(q) / 100 * ni, 1)
        b.reken("quote", 2, "Van quote naar exportwaarde", [
            deel("", "Bereken de waarde van de export in miljard euro. Rond af op 1 decimaal.", [num(w, "Export", eenh="miljard", tol=0.05)],
                 ["Export = (exportquote : 100) × nationaal inkomen", "(%d : 100) × %s = %s miljard" % (q, g(ni), g(w))])],
            tekst="Het nationaal inkomen van %s is %s. De exportquote is %d%%." % (land, mrd(ni), q))
    for i in range(4):
        n1, n2 = heel(r, 300, 900, 10), heel(r, 300, 900, 10)
        e1, e2 = rnd(n1 * D(r.randrange(15, 85)) / 100, 0), rnd(n2 * D(r.randrange(15, 85)) / 100, 0)
        q1, q2 = rnd(e1 / n1 * 100, 1), rnd(e2 / n2 * 100, 1)
        if abs(q1 - q2) < 5:
            continue
        b.reken("quote", 3, "Welk land heeft de meest open economie?", [
            deel("a", "Bereken de exportquote van land P en van land Q. Rond af op 1 decimaal.", [num(q1, "Exportquote P", eenh="%", tol=0.05), num(q2, "Exportquote Q", eenh="%", tol=0.05)],
                 ["P: (%s : %s) × 100 = %s" % (g(e1), g(n1), pc(q1, 1)), "Q: (%s : %s) × 100 = %s" % (g(e2), g(n2), pc(q2, 1))]),
            deel("b", "Welk land heeft de meest open economie?", [keuze("De meest open economie heeft", ["land P", "land Q"], 0 if q1 > q2 else 1)],
                 ["Een open economie heeft veel export en import in verhouding tot het nationaal inkomen: de hoogste exportquote."])],
            tekst="Land P heeft een nationaal inkomen van %s en een export van %s. Land Q heeft een nationaal inkomen van %s en een export van %s." % (mrd(n1), mrd(e1), mrd(n2), mrd(e2)))


def balans(b):
    r = random.Random(812)
    for i, land in enumerate(r.sample(LANDEN, 5)):
        ex = heel(r, 380, 720, 1)
        im = ex + r.choice([-64, -48, -35, -22, -9, 12, 27, 41, 56])
        s = ex - im
        b.reken("balans", 1 if i < 3 else 2, "Het handelssaldo van %s" % land, [
            deel("a", "Bereken het verschil tussen de export en de import, in miljard euro. Vul het getal in zonder minteken.", [num(abs(s), "Verschil", eenh="miljard", tol=0, abs_=True)],
                 ["Handelssaldo = export − import = %s − %s = %s miljard" % (g(ex), g(im), g(s))]),
            deel("b", "Heeft %s een overschot of een tekort op de handelsbalans?" % land, [keuze("Op de handelsbalans is er een", ["overschot", "tekort"], 0 if s > 0 else 1)],
                 ["De export is groter: een overschot." if s > 0 else "De import is groter: een tekort."])],
            tekst="%s exporteert in een jaar voor %s aan goederen. De import van goederen is %s." % (land.capitalize(), mrd(ex), mrd(im)))
    b.mc("balans", 1, "Wat staat er op de betalingsbalans?", "Alle ontvangsten uit en betalingen aan het buitenland", ["Alle inkomsten en uitgaven van de eigen overheid",
         "Alle schulden die een land heeft bij de banken", "Alle producten die een land zelf maakt en verkoopt"], "De betalingsbalans: alle ontvangsten uit en betalingen aan het buitenland in een jaar.")
    b.mc("balans", 1, "Wat is een open economie?", "Veel import en export vergeleken met het nationaal inkomen", ["Weinig import en export vergeleken met het nationaal inkomen",
         "Een economie zonder belastingen voor bedrijven", "Een economie waarin de overheid alles bepaalt"], "Een open economie heeft een hoge export- en importquote. Nederland is een handelsland.")
    b.gf("balans", 2, [("Export levert geld op, import kost geld.", True),
                       ("Nederland heeft een gesloten economie.", False),
                       ("Het nationaal inkomen heet ook bbp.", True),
                       ("Een land met weinig import en export heeft een open economie.", False)],
         ["Nederland heeft een open economie: veel import en export.", "Weinig import en export: een gesloten economie."])
    b.uitleg("balans", 3, "Open of gesloten?",
             "Heeft land K een open of een gesloten economie? Leg uit met de exportquote en de importquote.", "Uitleg",
             "Een open economie. De exportquote is (420 : 600) × 100 = 70% en de importquote (390 : 600) × 100 = 65%. Dat is veel import en export in verhouding tot het nationaal inkomen.",
             ["een open economie", "de export- en importquote zijn hoog (70% en 65%), dus veel handel in verhouding tot het nationaal inkomen"],
             tekst="Land K heeft een nationaal inkomen van €600 miljard. De export is €420 miljard en de import €390 miljard.")


# ------------------------------------------------------------------ 8.2
def concur(b):
    b.mc("concur", 1, "Wat is de internationale concurrentiepositie?", "Hoe goed bedrijven concurreren met buitenlandse bedrijven",
         ["Hoeveel bedrijven er in een land samen gevestigd zijn", "Hoeveel een land precies exporteert naar de andere EU-landen", "Hoe hoog de lonen in een land zijn vergeleken met vroeger"],
         "Het gaat om kwaliteit en prijs: hoe goed kunnen bedrijven uit een land concurreren met buitenlandse bedrijven?")
    b.mc("concur", 2, "Hoe kan een land zijn internationale concurrentiepositie versterken?", "Goedkoper produceren met automatisering", ["De lonen flink verhogen",
         "Minder exporteren", "Producten van lagere kwaliteit maken"], "Goedkoper produceren (lagere kostprijs) of goede kwaliteit voor een aantrekkelijke prijs.")
    b.uitleg("concur", 3, "Robots in de kaasfabriek",
             "Leg uit hoe de robots de internationale concurrentiepositie van de kaasfabriek versterken.", "Uitleg",
             "Met robots produceert de fabriek goedkoper: de kostprijs daalt. De fabriek kan de kaas in het buitenland goedkoper aanbieden dan concurrenten. Zo kan ze beter concurreren.",
             ["de kostprijs daalt door de robots", "de kaas kan goedkoper aan het buitenland verkocht worden, dus beter concurreren"],
             tekst="Een Nederlandse kaasfabriek verkoopt veel kaas aan het buitenland. De fabriek koopt robots die het werk sneller doen.")


def protectie(b):
    b.mc("protectie", 1, "Wat zijn protectiemaatregelen?", "Maatregelen om eigen bedrijven te beschermen", ["Regels om alle consumenten te beschermen",
         "Afspraken om vrij te kunnen handelen", "Regels voor veilige producten in de winkel"], "Protectiemaatregelen beschermen de eigen bedrijven tegen buitenlandse concurrentie.")
    b.indeel("protectie", 1, "Welke maatregel?", "Kies bij elke situatie de protectiemaatregel.", PROT, [
        ("Er komt 10% belasting op fietsen van buiten de EU.", 0), ("Er mag hoogstens 10.000 ton staal per jaar worden ingevoerd.", 1),
        ("Vlees dat niet aan de regels voldoet, mag het land niet in.", 2), ("Een boer krijgt geld van de overheid voor elke ton die hij uitvoert.", 3),
        ("Op auto's uit een ander werelddeel komt een extra heffing.", 0)],
        ["Invoerrechten: belasting op invoer.", "Contingentering: een maximale hoeveelheid.", "Invoerverbod: helemaal niet invoeren.", "Exportsubsidie: geld voor bedrijven die exporteren."])
    b.mc("protectie", 2, "Wat is een nadeel van protectiemaatregelen voor de consument?", "Producten worden duurder", ["Er komen meer buitenlandse producten",
         "Producten worden goedkoper", "De lonen dalen"], "Er is minder concurrentie uit het buitenland. Daardoor worden producten duurder.")
    b.gf("protectie", 2, [("Contingentering is een maximale hoeveelheid die mag worden ingevoerd.", True),
                          ("Door invoerrechten worden buitenlandse producten goedkoper.", False),
                          ("Met exportsubsidie kunnen bedrijven goedkoper aan het buitenland verkopen.", True),
                          ("Protectie zorgt voor meer concurrentie uit het buitenland.", False)],
         ["Invoerrechten maken buitenlandse producten duurder.", "Protectie zorgt voor minder concurrentie uit het buitenland."])
    b.uitleg("protectie", 3, "Staal beschermen",
             "Leg uit waarom de overheid dit doet. Noem ook een nadeel voor de bedrijven in dat land die staal gebruiken.", "Waarom en nadeel",
             "De overheid beschermt de eigen staalfabrieken en hun banen tegen goedkoop staal uit het buitenland. Nadeel: staal wordt duurder voor bedrijven die het gebruiken, zoals autofabrieken.",
             ["de eigen staalbedrijven (en banen) beschermen tegen buitenlandse concurrentie", "nadeel: staal wordt duurder voor bedrijven die staal gebruiken"],
             tekst="Een land legt een importheffing van 25% op staal uit het buitenland.")


def invoer(b):
    r = random.Random(821)
    WAT = [("Een fiets", 180, 450, 10), ("Een zonnepaneel", 120, 300, 10), ("Een scooter", 900, 1600, 10), ("Een paar sportschoenen", 30, 80, 1), ("Een partij staal", 4000, 9500, 100)]
    for wat, lo, hi, st in WAT:
        p = heel(r, lo, hi, st)
        pct = r.choice([4, 6, 8, 10, 12, 15, 25])
        h = rnd(D(pct) / 100 * p, 2)
        b.reken("invoer", 1, "Invoerrechten", [
            deel("a", "Bereken de invoerrechten.", [num(h, "Invoerrechten")], ["Invoerrechten = (percentage : 100) × prijs", "(%d : 100) × %s = %s" % (pct, g(p), eu(h))]),
            deel("b", "Bereken de prijs met invoerrechten.", [num(p + h, "Prijs met invoerrechten")], ["%s + %s = %s" % (ek(p), eu(h), eu(p + h))])],
            tekst="%s van buiten de EU kost %s. Daar komen %d%% invoerrechten bij." % (wat, ek(p), pct))
    for i in range(4):
        p_nl = heel(r, 300, 500, 5)
        p_bu = p_nl - heel(r, 30, 90, 5)
        pct = r.choice([10, 15, 20, 25])
        met = rnd(p_bu * (1 + D(pct) / 100), 2)
        b.reken("invoer", 2 if i < 2 else 3, "Beschermt de heffing de eigen fabriek?", [
            deel("a", "Bereken de prijs van de buitenlandse fiets met invoerrechten.", [num(met, "Prijs met invoerrechten")],
                 ["(%d : 100) × %s = %s" % (pct, g(p_bu), eu(rnd(D(pct) / 100 * p_bu, 2))), "%s + %s = %s" % (ek(p_bu), eu(rnd(D(pct) / 100 * p_bu, 2)), eu(met))]),
            deel("b", "Welke fiets is nu het goedkoopst voor de consument?", [keuze("Het goedkoopst is", ["de fiets uit eigen land", "de buitenlandse fiets"], 0 if p_nl < met else 1)],
                 ["Eigen fiets %s, buitenlandse fiets %s." % (ek(p_nl), eu(met)) + (" De heffing beschermt de eigen fabriek." if p_nl < met else " De heffing is niet hoog genoeg om de eigen fabriek te beschermen.")])],
            tekst="Een fiets uit eigen land kost %s. Een vergelijkbare fiets uit het buitenland kost %s. De overheid legt %d%% invoerrechten op buitenlandse fietsen." % (ek(p_nl), ek(p_bu), pct))


def vrij(b):
    b.mc("vrij", 1, "Wat is vrijhandel?", "Handel tussen landen zonder protectiemaatregelen", ["Handel waarbij je niets hoeft te betalen",
         "Handel die alleen binnen één land plaatsvindt", "Handel met een vaste prijs voor iedereen"], "Vrijhandel: geen importheffingen en geen invoerverboden.")
    b.mc("vrij", 1, "Wat wil de WTO?", "Vrijhandel en eerlijke concurrentie", ["Hogere invoerrechten voor iedereen", "Eén munt voor de hele wereld",
         "Hulp na rampen in arme landen"], "De WTO (Wereldhandelsorganisatie) wil vrijhandel en eerlijke concurrentie tussen landen.")
    b.mc("vrij", 2, "Wat is internationale arbeidsverdeling?", "Elk land maakt wat het het beste en goedkoopste kan", ["Elk land maakt alles wat het zelf nodig heeft",
         "Werknemers mogen in elk land van de wereld werken", "Bedrijven verdelen het werk tussen afdelingen"], "Bijvoorbeeld kleding uit Bangladesh en machines uit Nederland.")
    b.gf("vrij", 2, [("Globalisering betekent dat landen steeds meer met elkaar verbonden raken door handel.", True),
                     ("De WTO wil meer protectiemaatregelen.", False),
                     ("Bij internationale arbeidsverdeling maakt elk land alles zelf.", False),
                     ("De onderdelen van één telefoon kunnen uit veel landen komen.", True)],
         ["De WTO wil vrijhandel.", "Internationale arbeidsverdeling: elk land maakt wat het het beste en goedkoopste kan."])
    b.uitleg("vrij", 3, "Iedereen doet waar hij goed in is",
             "Leg uit waarom internationale arbeidsverdeling voor allebei de landen voordelig is.", "Uitleg",
             "Elk land maakt het product dat het het beste en goedkoopst kan maken: Nederland machines, land R kleding. Door te ruilen krijgen allebei de landen de producten goedkoper. Dat levert meer welvaart op.",
             ["elk land maakt wat het het beste en goedkoopst kan", "door handel krijgen beide landen de producten goedkoper (meer welvaart)"],
             tekst="Nederland maakt goede machines. In land R zijn de lonen laag en wordt goedkoop kleding gemaakt. Nederland koopt kleding uit land R, land R koopt machines uit Nederland.")


# ------------------------------------------------------------------ 8.3
def eu_(b):
    b.mc("eu", 1, "Welke drie soorten vrij verkeer zijn er binnen de EU?", "Goederen en diensten, personen en kapitaal", ["Goederen, belastingen en alle wetten van de EU",
         "Personen, auto's, huisdieren en vee", "Kapitaal, rente, lonen en prijzen"], "De interne markt: vrij verkeer van goederen en diensten, van personen en van kapitaal.")
    b.indeel("eu", 1, "Welk vrij verkeer?", "Kies bij elke situatie welk vrij verkeer het is.", VV, [
        ("Een Nederlander gaat in België werken.", 1), ("Je opent een spaarrekening bij een Duitse bank.", 2), ("Een Spaanse boer verkoopt tomaten in Nederland zonder invoerrechten.", 0),
        ("Een Pool verhuist naar Nederland om in de kassen te werken.", 1), ("Een Nederlands bedrijf investeert in een fabriek in Italië.", 2)],
        ["Goederen en diensten: producten zonder invoerrechten.", "Personen: wonen en werken in een ander EU-land.", "Kapitaal: sparen of investeren in een ander EU-land."])
    b.mc("eu", 2, "Wat is een voordeel van de open grenzen in de EU voor een Nederlands bedrijf?", "Geen invoerrechten bij handel met EU-landen", ["Hogere prijzen voor alle buitenlandse producten",
         "Minder concurrentie uit de andere EU-landen", "Meer belasting op export naar Duitsland"], "Binnen de EU zijn geen invoerrechten. Handelen met andere EU-landen is makkelijker en goedkoper.")
    b.uitleg("eu", 3, "Werken in Duitsland",
             "Welk vrij verkeer van de EU maakt dit mogelijk? Noem nog een voordeel van de open grenzen in Europa.", "Vrij verkeer en voordeel",
             "Vrij verkeer van personen: je mag in elk EU-land wonen en werken. Een ander voordeel: er zijn geen invoerrechten binnen de EU, dus handel is makkelijker en goedkoper.",
             ["vrij verkeer van personen", "nog een voordeel, bijvoorbeeld geen invoerrechten binnen de EU"],
             tekst="Hira woont in Enschede. Ze krijgt een baan in een ziekenhuis net over de grens in Duitsland.")


def euro(b):
    b.mc("euro", 1, "Wat is de EMU?", "De EU-landen die samen de euro hebben", ["Alle landen die in Europa liggen", "De bank die het eurogeld uitgeeft",
         "De organisatie voor vrijhandel"], "EMU: Economische en Monetaire Unie, de EU-landen met de euro.")
    b.mc("euro", 1, "Wat doet de ECB?", "De euro bewaken en de rente bepalen", ["De belastingen in alle eurolanden bepalen",
         "De lonen in alle eurolanden vaststellen", "Ontwikkelingshulp geven aan arme landen"], "De ECB bewaakt de waarde van de euro, bepaalt de rente en geeft de bankbiljetten uit.")
    b.gf("euro", 2, [("Met de euro hoef je in andere eurolanden geen geld te wisselen.", True),
                     ("Alle EU-landen hebben de euro.", False),
                     ("Met de euro kun je prijzen in eurolanden makkelijk vergelijken.", True),
                     ("De ECB geeft de bankbiljetten uit.", True)],
         ["Voordelen van de euro: geen geld wisselen en prijzen makkelijk vergelijken.", "Niet alle EU-landen hebben de euro; om mee te doen moet een land aan eisen voldoen."])
    b.uitleg("euro", 3, "Vakantie in Italië en Zweden",
             "Leg met de voordelen van de euro uit waarom het betalen in Italië makkelijker is dan in Zweden.", "Uitleg",
             "Italië heeft de euro, Zweden niet. In Italië hoeft Jade geen geld te wisselen en kan ze de prijzen makkelijk vergelijken met Nederland. In Zweden moet ze wisselen en omrekenen.",
             ["in Italië hoeft ze geen geld te wisselen", "in Italië kan ze prijzen makkelijk vergelijken (in Zweden moet ze omrekenen)"],
             tekst="Jade gaat op vakantie naar Italië en daarna naar Zweden. Italië hoort bij de eurolanden, Zweden heeft een eigen munt.")


def wissel(b):
    b.mc("wissel", 1, "Wat is een wisselkoers?", "De waarde van een munt in een andere munt", ["De rente die de ECB aan banken vraagt", "De prijs van een kilo goud in euro's",
         "De kosten van geld wisselen bij een bank"], "Een wisselkoers: hoeveel van de ene munt krijg je voor de andere? Bijvoorbeeld hoeveel pond voor één euro.")
    b.mc("wissel", 2, "Het pond daalt ten opzichte van de euro. Wat gebeurt er met Nederlandse producten in Engeland?", "Ze worden duurder", ["Ze worden goedkoper",
         "Ze blijven even duur", "Ze mogen niet meer worden verkocht"], "Het pond is minder waard. Engelsen moeten meer ponden betalen voor producten uit Nederland.")
    b.uitleg("wissel", 3, "Het pond daalt",
             "Wat betekent dit voor de import van Engeland uit Nederland? En wat betekent het voor Nederlanders die Engelse producten kopen? Leg allebei uit.", "Twee gevolgen",
             "Het pond is minder waard. Engelsen moeten meer ponden betalen voor Nederlandse producten, dus de import uit Nederland wordt duurder. Voor Nederlanders worden Engelse producten juist goedkoper.",
             ["Nederlandse producten worden in Engeland duurder (meer ponden nodig)", "Engelse producten worden voor Nederlanders goedkoper"],
             tekst="Het pond daalt ten opzichte van de euro.")


# ------------------------------------------------------------------ 8.4
def hoofd(b):
    r = random.Random(841)
    for land in r.sample(LANDEN, 6):
        inw = r.choice([4, 5, 8, 12, 16, 20, 25, 40, 50])
        ph = heel(r, 8, 420, 1) * 100
        ni = D(inw) * ph / 1000
        b.reken("hoofd", 1, "Inkomen per hoofd in %s" % land, [
            deel("", "Bereken het inkomen per hoofd van de bevolking in hele euro's.", [num(ph, "Inkomen per hoofd", tol=0.5)],
                 ["Inkomen per hoofd = nationaal inkomen : aantal inwoners", "€%s : %s = €%s" % (g(ni * 10 ** 9), g(inw * 10 ** 6), g(ph))])],
            tekst="Het nationaal inkomen van %s is %s. Er wonen %d miljoen mensen." % (land, mrd(ni), inw))
    for i in range(4):
        a, b_ = r.sample([4, 5, 8, 10, 20, 25, 40], 2)
        pa, pb = heel(r, 8, 400, 1) * 100, heel(r, 8, 400, 1) * 100
        if pa == pb:
            continue
        na, nb = D(a) * pa / 1000, D(b_) * pb / 1000
        b.reken("hoofd", 2, "Twee landen vergelijken", [
            deel("a", "Bereken het inkomen per hoofd in land S en in land T, in hele euro's.", [num(pa, "Inkomen per hoofd S", tol=0.5), num(pb, "Inkomen per hoofd T", tol=0.5)],
                 ["S: €%s : %s = €%s" % (g(na * 10 ** 9), g(a * 10 ** 6), g(pa)), "T: €%s : %s = €%s" % (g(nb * 10 ** 9), g(b_ * 10 ** 6), g(pb))]),
            deel("b", "In welk land is het inkomen per hoofd het hoogst?", [keuze("Het hoogst in", ["land S", "land T"], 0 if pa > pb else 1)],
                 ["Vergelijk het inkomen per hoofd, niet het nationaal inkomen."])],
            tekst="Land S heeft een nationaal inkomen van %s en %d miljoen inwoners. Land T heeft een nationaal inkomen van %s en %d miljoen inwoners." % (mrd(na), a, mrd(nb), b_))
    b.uitleg("hoofd", 3, "Rijk land?",
             "Betekent dit dat bijna iedereen in land V rijk is? Leg uit waarom het inkomen per hoofd niet alles zegt over de welvaart.", "Uitleg",
             "Nee. Het inkomen per hoofd is een gemiddelde. Je ziet de verdeling niet: een kleine groep kan heel veel verdienen en de rest weinig.",
             ["nee, het is een gemiddelde", "je ziet de verdeling niet: een kleine groep kan heel veel verdienen"],
             tekst="Land V verdient veel aan olie. Het inkomen per hoofd van de bevolking is hoog. De oliebedrijven zijn van een paar rijke families.")


def ontw(b):
    b.mc("ontw", 1, "Wat is een kenmerk van een ontwikkelingsland?", "Slechte gezondheidszorg", ["Een hoog inkomen per hoofd", "Een lage bevolkingsgroei", "Veel collectieve voorzieningen"],
         "Kenmerken: slechte gezondheidszorg, ondervoeding, snelle bevolkingsgroei en een laag inkomen per hoofd.")
    b.mc("ontw", 1, "Wat is monocultuur?", "Een land is afhankelijk van de export van één product", ["Een land maakt alle producten die het nodig heeft zelf",
         "Een land heeft maar één soort bedrijf in het hele land", "Een land importeert maar één product uit het buitenland"], "Monocultuur: afhankelijk van één of enkele exportproducten, zoals alleen cacao.")
    b.gf("ontw", 2, [("In een ontwikkelingsland is het inkomen per hoofd laag.", True),
                     ("Monocultuur maakt een land minder afhankelijk van de prijs van één product.", False),
                     ("Bij een vicieuze cirkel blijft een arm land arm.", True)],
         ["Monocultuur maakt een land juist afhankelijk: daalt de prijs van dat ene product, dan verdient het land veel minder.", "Vicieuze cirkel: het ene probleem veroorzaakt het andere."])
    b.mc("ontw", 2, "Een land exporteert alleen koffie. De koffieprijs daalt sterk. Wat is het gevolg?", "Het land verdient veel minder", ["Het land gaat meer koffie importeren",
         "Het land verdient juist meer", "Het land krijgt automatisch noodhulp"], "Bij monocultuur is een land afhankelijk van één product. Daalt de prijs, dan dalen de inkomsten.")
    b.uitleg("ontw", 3, "De vicieuze cirkel",
             "Leg met de vicieuze cirkel uit waarom de kinderen van Amina later waarschijnlijk ook arm zijn.", "Uitleg",
             "Het gezin is arm, dus de kinderen gaan niet naar school. Zonder opleiding vinden ze alleen ongeschoold werk met een laag loon. Dan blijven ze arm, en hun kinderen ook. Het ene probleem veroorzaakt het andere.",
             ["armoede: de kinderen gaan niet naar school (geen onderwijs)", "zonder opleiding alleen ongeschoold werk met een laag loon, dus weer armoede"],
             tekst="Amina woont in een arm land. Haar kinderen moeten op het land werken en gaan niet naar school.")


def hulp(b):
    b.mc("hulp", 1, "Wat is noodhulp?", "Snelle hulp na een ramp", ["Hulp voor de lange termijn", "Een eerlijke prijs voor boeren", "Geld voor nieuwe scholen"],
         "Noodhulp: snelle hulp na een ramp, zodat mensen overleven. Bijvoorbeeld voedsel, medicijnen en tenten.")
    b.indeel("hulp", 1, "Welke hulp?", "Kies bij elke situatie de soort hulp.", HULP, [
        ("Na een aardbeving worden tenten en medicijnen gestuurd.", 0), ("Een land krijgt geld om scholen te bouwen.", 1),
        ("Een land krijgt geld, maar moet daarvan Nederlandse producten kopen.", 2), ("Na een overstroming worden voedselpakketten uitgedeeld.", 0),
        ("Een land krijgt hulp bij de aanleg van wegen.", 1)],
        ["Noodhulp: snel, na een ramp.", "Structurele hulp: lange termijn, zodat een land zichzelf kan redden.", "Gebonden hulp: het geld moet worden besteed in het land dat helpt."])
    b.mc("hulp", 2, "Wat doet Fairtrade?", "Boeren een eerlijke prijs geven", ["Voedsel uitdelen na een ramp", "Scholen en wegen bouwen",
         "Leningen geven aan banken"], "Fairtrade geeft boeren in ontwikkelingslanden een eerlijke, gegarandeerde prijs.")
    b.uitleg("hulp", 3, "Welke hulp helpt het langst?",
             "Welke soort hulp is de put? Leg uit waarom deze hulp het dorp ook na jaren nog helpt.", "Soort hulp en uitleg",
             "De put is structurele hulp: hulp voor de lange termijn. Het dorp heeft dan zelf schoon water, ook als er geen hulp meer komt. Zo kan het dorp zichzelf redden.",
             ["structurele hulp", "het dorp kan zich daarna zelf redden: ook later nog schoon water"],
             tekst="Na een droogte krijgt een dorp eerst flessen water. Een jaar later betaalt een hulporganisatie een put met een pomp.")
