# Vragenbank H5, paragraaf 5.1 Wat levert werken op? Onderwerpen: motief, cao, netto, wgz, omreken, deeltijd.
# Inhoud: de leeromgeving van H5 (data.json: vragen, antwoorden en begrippen uit de PowerPoints van de docent) en de formules van de rekentrainer (reken.js).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd, pc
from vbhulp import personen, cent, heel

WGZ = ["Wit werk", "Grijs werk", "Zwart werk"]
OPL = ["Geschoold werk", "Ongeschoold werk"]
BEROEP = ["verkoper", "monteur", "kok", "verpleegkundige", "timmerman", "buschauffeur", "kapper", "administratief medewerker", "magazijnmedewerker", "beveiliger"]


def vul(b):
    motief(b)
    cao(b)
    netto1(b)
    netto2(b)
    netto3(b)
    netto_theorie(b)
    wgz(b)
    omreken1(b)
    omreken2(b)
    omreken3(b)
    deeltijd1(b)
    deeltijd2(b)
    deeltijd3(b)


# ------------------------------------------------------------------ arbeidsmotieven en de hoogte van je loon
def motief(b):
    b.mc("motief", 1, "Wat zijn arbeidsmotieven?", "Redenen om te willen werken",
         ["Afspraken over loon in een bedrijfstak", "Regels voor werken onder de 21 jaar", "Bedragen die van je loon afgaan"],
         "Arbeidsmotieven zijn de redenen waarom mensen willen werken: geld verdienen, contact met collega's, nieuwe dingen leren en regelmaat.")
    b.mc("motief", 1, "Welk werk is geschoold werk?", "Elektricien", ["Vakken vullen", "Folders bezorgen", "Glazen ophalen"],
         "Voor geschoold werk heb je een beroepsopleiding nodig. Een elektricien heeft een opleiding gedaan.")
    b.gf("motief", 1, [("Contact met collega's is een arbeidsmotief.", True),
                       ("Geld verdienen is de enige reden om te werken.", False),
                       ("Voor ongeschoold werk heb je geen opleiding nodig.", True),
                       ("Een verpleegkundige doet ongeschoold werk.", False)],
         ["Mensen werken voor geld, maar ook voor contact met collega's, om nieuwe dingen te leren en voor regelmaat.",
          "Geschoold werk: je hebt een beroepsopleiding nodig, zoals een verpleegkundige. Ongeschoold werk: geen opleiding nodig."])

    b.indeel("motief", 2, "Geschoold of ongeschoold?", "Kies bij elk beroep: geschoold werk of ongeschoold werk.", OPL, [
        ("Tandarts", 0), ("Folders rondbrengen", 1), ("Loodgieter", 0), ("Winkelwagentjes terugzetten", 1), ("Leraar", 0), ("Glazen ophalen in een café", 1)],
        ["Voor geschoold werk heb je een beroepsopleiding nodig.", "Voor ongeschoold werk heb je geen opleiding nodig."])
    b.mc("motief", 2, "Mila werkt 20 uur per week en Bas 36 uur. Ze doen hetzelfde werk in hetzelfde bedrijf. Waarom verdient Bas meer per maand?",
         "Hij werkt meer uren", ["Hij heeft een andere cao", "Hij doet ongeschoold werk", "Hij betaalt minder premies"],
         "De hoogte van je loon hangt onder andere af van het aantal uren dat je werkt.")
    b.mc("motief", 2, "Welk rijtje noemt alleen dingen waar de hoogte van je loon van afhangt?", "Opleiding, leeftijd en ervaring",
         ["Opleiding, hobby's en woonplaats", "Leeftijd, haarkleur en ervaring", "Woonplaats, schoenmaat en uren"],
         "Je loon hangt af van je opleiding, het soort werk, het aantal uren, je leeftijd en je ervaring.")

    b.uitleg("motief", 3, "Werken zonder geld nodig te hebben",
             "Noem twee arbeidsmotieven die voor Tim kunnen gelden. Leg uit waarom het geen geld verdienen kan zijn.", "Twee motieven, met uitleg",
             "Tim kan werken voor contact met collega's, om nieuwe dingen te leren of voor regelmaat. Geld verdienen is niet zijn reden, want hij heeft genoeg geld.",
             ["twee juiste arbeidsmotieven, bijvoorbeeld contact met collega's, nieuwe dingen leren of regelmaat",
              "geld verdienen is het niet, want hij heeft al genoeg geld"],
             tekst="Tim heeft een grote prijs gewonnen. Hij heeft genoeg geld om nooit meer te werken. Toch blijft hij drie dagen per week in de fietsenwinkel werken.")
    b.uitleg("motief", 3, "Twee lonen vergelijken",
             "Noem twee dingen uit de tekst die verklaren waarom Sanne meer verdient dan Joep. Leg bij allebei uit waarom.", "Twee oorzaken, met uitleg",
             "Sanne heeft een opleiding gedaan en Joep niet: met een opleiding verdien je meer. Sanne is ouder en heeft meer ervaring: ook dat geeft een hoger loon.",
             ["opleiding: Sanne heeft een opleiding, met een opleiding verdien je meer", "leeftijd of ervaring: Sanne is ouder en werkt er al langer, dat geeft een hoger loon"],
             tekst="Sanne (34) is gediplomeerd kok en werkt al tien jaar in een restaurant. Joep (17) heeft geen opleiding en helpt sinds een maand in de keuken. Ze werken allebei 20 uur per week.")
    b.mc("motief", 3, "Lara werkt als schoonmaker en wordt verpleegkundige. Ze blijft even veel uren werken. Wat gebeurt er waarschijnlijk met haar loon, en waarom?",
         "Het stijgt, want het werk is nu geschoold", ["Het daalt, want ze heeft minder ervaring", "Het blijft gelijk, want ze werkt even veel uren", "Het stijgt, want ze gaat minder premie betalen"],
         "Voor verpleegkundige heb je een beroepsopleiding nodig: geschoold werk. Daarvoor krijg je meestal meer loon.")


# ------------------------------------------------------------------ cao en vakbond
def cao(b):
    b.mc("cao", 1, "Waar staat cao voor?", "Collectieve arbeidsovereenkomst", ["Centrale arbeidsorganisatie", "Collectieve afspraak over ontslag", "Centrale arbeidsovereenkomst"],
         "Cao betekent collectieve arbeidsovereenkomst: afspraken over loon en werk voor iedereen in een bedrijfstak.")
    b.mc("cao", 1, "Wie maken de afspraken in een cao?", "De vakbonden en de werkgevers", ["De overheid en de vakbonden", "Het UWV en de werkgevers", "De werknemers en het UWV"],
         "De vakbonden komen op voor de werknemers. Zij maken de afspraken in de cao samen met de werkgevers.")
    b.gf("cao", 1, [("Een cao geldt voor iedereen in een bedrijfstak.", True),
                    ("Een vakbond komt op voor de werkgevers.", False),
                    ("In een cao staan afspraken over loon en werk.", True)],
         ["Een cao: afspraken over loon en werk voor iedereen in een bedrijfstak.", "De vakbond komt op voor de werknemers."])

    b.mc("cao", 2, "Er komt een nieuwe cao voor de zorg. Voor wie gelden de afspraken?", "Voor alle werknemers in de zorg",
         ["Alleen voor leden van de vakbond", "Alleen voor werknemers met een opleiding", "Voor alle werknemers in Nederland"],
         "Een cao geldt voor iedereen in een bedrijfstak, hier dus voor de hele zorg.")
    b.mc("cao", 2, "De vakbond eist 5% meer loon. Wat doet de vakbond hier?", "Opkomen voor de werknemers", ["Opkomen voor de werkgevers", "De loonbelasting regelen", "Een uitkering geven"],
         "De vakbond komt op voor de werknemers. Daarom vraagt de vakbond om een hoger loon.")
    b.gf("cao", 2, [("Als de vakbond en de werkgevers het eens zijn, komt er een nieuwe cao.", True),
                    ("Een cao maakt één werknemer met zijn eigen baas.", False),
                    ("In de cao kan staan hoeveel vakantiedagen je krijgt.", True),
                    ("De overheid schrijft de cao voor alle bedrijven.", False)],
         ["De vakbonden en de werkgevers maken samen de cao. Die geldt voor een hele bedrijfstak.", "In de cao staan afspraken over loon en werk, zoals vakantiedagen."])

    b.uitleg("cao", 3, "Onderhandelen over loon",
             "Leg uit wie hier met elkaar praten en waarom ze het niet meteen eens zijn.", "Wie praten er en waarom",
             "De vakbond praat namens de werknemers met de werkgevers. De vakbond wil meer loon voor de werknemers. De werkgevers willen minder betalen, want loon is voor hen een kostenpost.",
             ["de vakbond (voor de werknemers) en de werkgevers praten met elkaar", "de vakbond wil meer loon, de werkgevers willen niet te veel betalen"],
             tekst="De vakbond van de supermarkten wil 6% meer loon. De werkgevers bieden 2%. Er is nog geen nieuwe cao.")
    b.mc("cao", 3, "Waarom is een cao handig voor een werkgever met 200 werknemers?", "Hij hoeft niet met iedereen apart over loon te praten",
         ["Hij hoeft geen loonbelasting meer in te houden", "Hij mag zijn werknemers minder dan het minimumloon geven", "Hij hoeft geen premies meer te betalen"],
         "Een cao geldt voor iedereen in de bedrijfstak. De afspraken over loon en werk zijn dan al gemaakt.")


# ------------------------------------------------------------------ van brutoloon naar nettoloon
def netto1(b):
    r = random.Random(511)
    for p in personen(5111, 6):
        bruto = heel(r, 1700, 3900, 10)
        lb = rnd(bruto * D(r.randrange(17, 26)) / 100, 2)
        pr = rnd(bruto * D(r.randrange(4, 11)) / 100, 2)
        n = bruto - (lb + pr)
        b.reken("netto", 1, "Het nettoloon van %s" % p.n, [
            deel("a", "Bereken hoeveel er in totaal wordt ingehouden.", [num(lb + pr, "Inhoudingen")], ["%s + %s = %s" % (eu(lb), eu(pr), eu(lb + pr))]),
            deel("b", "Bereken het nettoloon per maand.", [num(n, "Nettoloon")],
                 ["Nettoloon = brutoloon − (loonbelasting + premies)", "%s − %s = %s" % (eu(bruto), eu(lb + pr), eu(n))])],
            tekst="%s werkt als %s. Het brutoloon is %s per maand. De werkgever houdt %s loonbelasting in en %s premies." % (p.n, r.choice(BEROEP), ek(bruto), eu(lb), eu(pr)))


def netto2(b):
    r = random.Random(512)
    for p in personen(5121, 6):
        bruto = heel(r, 1800, 4200, 10)
        pct = D(r.randrange(240, 386)) / 10
        inh = rnd(pct / 100 * bruto, 2)
        b.reken("netto", 2, "Inhoudingen in procenten", [
            deel("a", "Bereken hoeveel euro er per maand wordt ingehouden.", [num(inh, "Inhoudingen")],
                 ["Inhoudingen = (percentage : 100) × brutoloon", "(%s : 100) × %s = %s" % (g(pct), g(bruto), eu(inh))]),
            deel("b", "Bereken het nettoloon per maand.", [num(bruto - inh, "Nettoloon")], ["%s − %s = %s" % (eu(bruto), eu(inh), eu(bruto - inh))])],
            tekst="%s verdient %s bruto per maand. Aan loonbelasting en premies wordt samen %s van het brutoloon ingehouden." % (p.n, ek(bruto), pc(pct)))


def netto3(b):
    r = random.Random(513)
    for p in personen(5131, 5):
        bruto = heel(r, 2200, 4200, 10)
        lb = rnd(bruto * D(r.randrange(18, 25)) / 100, 2)
        pr = rnd(bruto * D(r.randrange(5, 10)) / 100, 2)
        n = bruto - (lb + pr)
        pct = rnd((lb + pr) / bruto * 100, 1)
        b.reken("netto", 3, "Terugrekenen naar de inhoudingen", [
            deel("a", "Bereken hoeveel premies %s per maand betaalt." % p.n, [num(pr, "Premies")],
                 ["Inhoudingen = brutoloon − nettoloon = %s − %s = %s" % (eu(bruto), eu(n), eu(lb + pr)), "Premies = %s − %s = %s" % (eu(lb + pr), eu(lb), eu(pr))]),
            deel("b", "Bereken hoeveel procent van het brutoloon er in totaal wordt ingehouden. Rond af op 1 decimaal.", [num(pct, "Ingehouden", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(lb + pr, 2), g(bruto, 2), pc(pct, 1))])],
            tekst="Op de loonstrook van %s staat: brutoloon %s, nettoloon %s. Er is %s loonbelasting ingehouden. De rest van de inhoudingen zijn premies." % (p.n, eu(bruto), eu(n), eu(lb)))


def netto_theorie(b):
    b.mc("netto", 1, "Wat is brutoloon?", "Het loon waar nog niets van af is gehaald",
         ["Het loon dat elke maand op je rekening komt", "Het loon na aftrek van alleen de premies", "Het loon dat je per uur verdient"],
         "Brutoloon is het loon waar nog niets van af is. Het nettoloon komt op je rekening.")
    b.mc("netto", 1, "Waarvoor gebruikt de overheid de sociale premies?", "Voor uitkeringen, zoals bij werkloosheid", ["Voor de bouw van nieuwe wegen en bruggen", "Voor het loon van de mensen van de vakbond", "Voor een hogere winst van de werkgever"],
         "Van de sociale premies betaalt de overheid uitkeringen, bijvoorbeeld bij werkloosheid en ziekte, en de AOW.")
    b.gf("netto", 2, [("Het nettoloon is altijd lager dan het brutoloon.", True),
                      ("De werkgever houdt de loonbelasting in en betaalt die aan de Belastingdienst.", True),
                      ("Van de sociale premies wordt de AOW betaald.", True),
                      ("Nettoloon = brutoloon + loonbelasting + premies.", False)],
         ["Van het brutoloon gaan loonbelasting en premies af. Wat overblijft is het nettoloon.", "Nettoloon = brutoloon − (loonbelasting + premies)."])
    b.uitleg("netto", 3, "Een fout op de loonstrook?",
             "Leg uit welke fout Noah maakt.", "De fout, met uitleg",
             "Noah haalt bruto en netto door elkaar. €2.000 is zijn brutoloon. Daar gaan nog loonbelasting en premies af, dus op zijn rekening komt minder: het nettoloon.",
             ["€2.000 is het brutoloon, niet het nettoloon", "er gaan nog loonbelasting en premies af, dus er komt minder op zijn rekening"],
             tekst="Noah heeft een baan met een loon van €2.000 bruto per maand. Hij denkt: “Dan komt er elke maand €2.000 op mijn rekening.”")


# ------------------------------------------------------------------ wit, grijs en zwart werk
def wgz(b):
    b.mc("wgz", 1, "Wat is zwart werk?", "Betaald werk zonder belasting en premies", ["Onbetaald werk, zoals vrijwilligerswerk", "Betaald werk met een contract", "Werk in de nacht of het weekend"],
         "Zwart werk is betaald werk waarover geen belasting en premies worden betaald. Dat is verboden.")
    b.mc("wgz", 1, "Welk werk is grijs werk?", "Vrijwilligerswerk bij de voetbalclub", ["Een bijbaan met een contract", "Contant betaald werk zonder opgave", "Werken als verpleegkundige"],
         "Grijs werk is onbetaald werk. Het is niet geregistreerd, maar wel toegestaan, zoals vrijwilligerswerk.")
    b.indeel("wgz", 1, "Wit, grijs of zwart?", "Kies bij elke situatie: wit werk, grijs werk of zwart werk.", WGZ, [
        ("Je werkt met een contract bij de bakker.", 0),
        ("Je helpt thuis met de afwas.", 1),
        ("Een schilder krijgt €300 contant en geeft het niet op.", 2),
        ("Je bent vrijwilliger bij de dierenopvang.", 1),
        ("Een verkoper krijgt elke maand loon met een loonstrook.", 0)],
        ["Wit: betaald en geregistreerd.", "Grijs: onbetaald, mag wel.", "Zwart: betaald zonder belasting en premies, verboden."])

    b.indeel("wgz", 2, "Werk in de buurt", "Kies bij elke situatie: wit werk, grijs werk of zwart werk.", WGZ, [
        ("Opa past elke woensdag op zijn kleinkinderen.", 1),
        ("Een klusjesman bouwt een schuur en zegt: “Contant is goedkoper, dan geef ik het niet op.”", 2),
        ("Lieke heeft een bijbaan in de supermarkt en krijgt een loonstrook.", 0),
        ("Een buurvrouw leest gratis voor in de bibliotheek.", 1),
        ("Een kapper knipt thuis tegen betaling en verzwijgt dat voor de Belastingdienst.", 2),
        ("Een timmerman in loondienst bouwt een keuken.", 0)],
        ["Wit: betaald en geregistreerd.", "Grijs: onbetaald, mag wel.", "Zwart: betaald, maar geen belasting en premies betaald. Dat is verboden."])
    b.gf("wgz", 2, [("Grijs werk is verboden.", False),
                    ("Bij wit werk betaal je belasting en premies.", True),
                    ("Bij zwart werk krijgt de overheid geen belasting en premies.", True),
                    ("Vrijwilligerswerk is zwart werk.", False)],
         ["Grijs werk is onbetaald en mag wel. Zwart werk is verboden.", "Bij wit werk betaal je belasting en premies, bij zwart werk niet."])

    b.uitleg("wgz", 3, "Waarom is zwart werk verboden?",
             "Leg uit waarom de overheid zwart werk verbiedt. Gebruik in je antwoord de woorden belasting en premies.", "Uitleg",
             "Bij zwart werk worden geen belasting en premies betaald. Dan heeft de overheid minder geld voor uitkeringen en andere uitgaven. Ook betalen eerlijke werkers dan meer.",
             ["over zwart werk worden geen belasting en premies betaald", "de overheid mist dat geld, bijvoorbeeld voor uitkeringen"],
             tekst="Een tuinman doet klussen voor €25 per uur. Hij vraagt zijn klanten om contant te betalen en geeft dat geld niet op.")
    b.uitleg("wgz", 3, "Twee keer helpen",
             "Is dit grijs werk of zwart werk? Geef bij beide situaties het antwoord en leg uit waarom.", "Twee situaties, met uitleg",
             "Dex helpt zijn tante gratis: dat is onbetaald, dus grijs werk. De buurman betaalt Dex €40 contant en niemand geeft het op: dat is zwart werk.",
             ["bij zijn tante: grijs werk, want het is onbetaald", "bij de buurman: zwart werk, want hij krijgt geld en het wordt niet opgegeven"],
             tekst="Dex helpt zijn tante gratis met verhuizen. Een week later helpt hij zijn buurman met de tuin. De buurman geeft hem €40 contant. Niemand geeft dat op.")


# ------------------------------------------------------------------ maandloon, weekloon en uurloon
def omreken1(b):
    r = random.Random(514)
    for i, p in enumerate(personen(5141, 6)):
        m = cent(r, 1400, 3600, 100)
        j = m * 12
        w = rnd(j / 52, 2)
        b.reken("omreken", 1, "Het weekloon van %s" % p.n, [
            deel("a", "Bereken het jaarloon.", [num(j, "Jaarloon")], ["Jaarloon = maandloon × 12 = %s × 12 = %s" % (eu(m), eu(j))]),
            deel("b", "Bereken het weekloon. Rond af op 2 decimalen.", [num(w, "Weekloon")], ["Weekloon = (maandloon × 12) : 52", "%s : 52 = %s" % (eu(j), eu(w))])],
            tekst="%s verdient %s per maand." % (p.n, eu(m)))


def omreken2(b):
    r = random.Random(515)
    for p in personen(5151, 6):
        m = cent(r, 1900, 3600, 100)
        u = r.choice([32, 36, 38, 40])
        w = rnd(m * 12 / 52, 2)
        uur = rnd(w / u, 2)
        b.reken("omreken", 2, "Het uurloon van %s" % p.n, [
            deel("a", "Bereken het weekloon. Rond af op 2 decimalen.", [num(w, "Weekloon")], ["(%s × 12) : 52 = %s" % (g(m, 2), eu(w))]),
            deel("b", "Bereken het uurloon. Rond af op 2 decimalen.", [num(uur, "Uurloon", tol=0.015)],
                 ["Uurloon = weekloon : aantal uren per week", "%s : %d = %s" % (eu(w), u, eu(uur))])],
            tekst="%s verdient %s per maand en werkt %d uur per week." % (p.n, eu(m), u))


def omreken3(b):
    r = random.Random(516)
    for p, q in zip(personen(5161, 5), personen(5162, 5)):
        if p.n == q.n:
            continue
        u1, u2 = r.choice([36, 38, 40]), r.choice([32, 36, 38])
        uur1 = cent(r, 14, 22, 5)
        m2 = cent(r, 2100, 3400, 100)
        w1 = uur1 * u1
        m1 = rnd(w1 * 52 / 12, 2)
        uur2 = rnd(rnd(m2 * 12 / 52, 2) / u2, 2)
        hoger = 0 if uur1 > uur2 else 1
        b.reken("omreken", 3, "Wie verdient per uur het meest?", [
            deel("a", "Bereken het maandloon van %s. Rond af op 2 decimalen." % p.n, [num(m1, "Maandloon %s" % p.n, tol=0.015)],
                 ["Weekloon = %s × %d = %s" % (eu(uur1), u1, eu(w1)), "Maandloon = (weekloon × 52) : 12 = (%s × 52) : 12 = %s" % (g(w1, 2), eu(m1))]),
            deel("b", "Bereken het uurloon van %s. Rond af op 2 decimalen." % q.n, [num(uur2, "Uurloon %s" % q.n, tol=0.015)],
                 ["Weekloon = (%s × 12) : 52 = %s" % (g(m2, 2), eu(rnd(m2 * 12 / 52, 2))), "Uurloon = %s : %d = %s" % (eu(rnd(m2 * 12 / 52, 2)), u2, eu(uur2))]),
            deel("c", "Wie verdient per uur het meest?", [keuze("Per uur verdient het meest", [p.n, q.n], hoger)],
                 ["%s verdient %s per uur, %s verdient %s per uur." % (p.n, eu(uur1), q.n, eu(uur2))])],
            tekst="%s verdient %s per uur en werkt %d uur per week. %s verdient %s per maand en werkt %d uur per week." % (p.n, eu(uur1), u1, q.n, eu(m2), u2))
    b.mc("omreken", 1, "Hoe reken je een maandloon om naar een jaarloon?", "Maandloon × 12", ["Maandloon × 52", "Maandloon : 12", "Maandloon × 4"],
         "Een jaar heeft 12 maanden. Jaarloon = maandloon × 12.")
    b.mc("omreken", 2, "Waarom reken je een maandloon niet om naar een weekloon met : 4?", "Een maand is niet precies 4 weken",
         ["Een jaar heeft maar 48 weken", "Het weekloon is altijd netto", "Een maand heeft altijd 5 weken"],
         "Een jaar heeft 52 weken en 12 maanden. Een maand is dus iets meer dan 4 weken. Daarom: (maandloon × 12) : 52.")


# ------------------------------------------------------------------ deeltijd en minimumloon
def deeltijd1(b):
    r = random.Random(517)
    for p in personen(5171, 6):
        v = r.choice([36, 38, 40])
        d = r.choice([16, 20, 24, 28, 32])
        l = cent(r, 1800, 3300, 100)
        a = rnd(l / v * d, 2)
        b.reken("deeltijd", 1, "Werken in deeltijd", [
            deel("", "Bereken hoeveel %s per maand verdient. Rond af op 2 decimalen." % p.n, [num(a, "Loon per maand", tol=0.015)],
                 ["Loon bij deeltijd = (voltijdloon : uren voltijd) × uren deeltijd", "(%s : %d) × %d = %s" % (g(l, 2), v, d, eu(a))])],
            tekst="Bij een voltijdbaan van %d uur per week is het loon %s per maand. %s werkt %d uur per week." % (v, eu(l), p.n, d))


def deeltijd2(b):
    r = random.Random(518)
    for p in personen(5181, 5):
        v = r.choice([36, 38, 40])
        d = r.choice([20, 24, 28, 32])
        l = cent(r, 2100, 2600, 10)
        nu = rnd(l / v * d, 2)
        extra = r.choice([4, 8])
        straks = rnd(l / v * (d + extra), 2)
        b.reken("deeltijd", 2, "Meer uren werken", [
            deel("a", "Bereken het loon van %s per maand nu. Rond af op 2 decimalen." % p.n, [num(nu, "Loon nu", tol=0.015)], ["(%s : %d) × %d = %s" % (g(l, 2), v, d, eu(nu))]),
            deel("b", "Bereken hoeveel euro %s per maand meer verdient als %s %d uur extra gaat werken. Rond af op 2 decimalen." % (p.n, p.hij, extra), [num(straks - nu, "Meer per maand", tol=0.02)],
                 ["Straks: (%s : %d) × %d = %s" % (g(l, 2), v, d + extra, eu(straks)), "Verschil: %s − %s = %s" % (eu(straks), eu(nu), eu(straks - nu))])],
            tekst="In een bedrijf is het loon voor een volle werkweek van %d uur %s per maand. %s werkt daar %d uur per week." % (v, eu(l), p.n, d))
    b.mc("deeltijd", 1, "Vanaf welke leeftijd heb je recht op het volledige minimumloon?", "21 jaar", ["18 jaar", "16 jaar", "25 jaar"],
         "Vanaf 21 jaar krijg je minstens het minimumloon. Jongeren krijgen het lagere minimumjeugdloon.")
    b.gf("deeltijd", 1, [("Het minimumloon beschermt werknemers tegen een veel te laag loon.", True),
                         ("Een werknemer van 17 krijgt minstens het volledige minimumloon.", False),
                         ("Werk je minder uren, dan krijg je ook minder loon.", True)],
         ["Vanaf 21 jaar krijg je minstens het minimumloon. Jonger: het lagere minimumjeugdloon.", "Bij deeltijd krijg je loon voor de uren die je werkt."])


def deeltijd3(b):
    r = random.Random(519)
    for p in personen(5191, 4):
        v = 40
        l = cent(r, 2200, 2500, 10)
        doel = cent(r, 1500, 1900, 50)
        per_uur = l / v
        uren = int((doel / per_uur).to_integral_value(rounding="ROUND_CEILING"))
        b.reken("deeltijd", 3, "Hoeveel uur moet %s werken?" % p.n, [
            deel("a", "Bereken het loon per maand voor één uur per week. Rond af op 2 decimalen.", [num(rnd(per_uur, 2), "Loon voor 1 uur per week", tol=0.015)],
                 ["%s : %d = %s" % (eu(l), v, eu(rnd(per_uur, 2)))]),
            deel("b", "Hoeveel hele uren per week moet %s minstens werken om %s per maand te verdienen?" % (p.n, ek(doel)), [num(uren, "Aantal uren", eenh="uur", tol=0)],
                 ["%s : %s = %s" % (ek(doel), g(per_uur, 4), g(doel / per_uur, 2)), "Naar boven afronden: %d uur per week. Met %d uur verdien je %s, met %d uur %s." %
                  (uren, uren - 1, eu(rnd(per_uur * (uren - 1), 2)), uren, eu(rnd(per_uur * uren, 2)))])],
            tekst="Bij een volle werkweek van %d uur is het loon %s per maand. %s wil minstens %s per maand verdienen." % (v, eu(l), p.n, ek(doel)))
