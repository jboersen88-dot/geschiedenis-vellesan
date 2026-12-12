# Vragenbank H3: extra onderwerpen (12 dec 2026, na de vraag van de docent "volgens mij mis ik er nog wat").
# Vergeleken met de PowerPoints 3.1 t/m 3.4 ("Dit hoofdstuk", sparen, lenen, hypotheek, inkomen uit bezit, waar verdient de bank aan?).
# Onderwerpen: terug (3.1), rentehoogte (3.2), kredpct en hypo (3.3), verdient, afweging, aandpct en provisie (3.4).
# Alleen feiten uit de PowerPoints en de leeromgeving. Bedragen rekent het script uit.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, ber, deel, g, eu, ek, pc, rnd
from vbhulp import personen, cent, heel
from vb31 import AFN, BIJN, SALDO, som
from vb33 import TABELLEN, termijn, maaktabel, waarvoor
from vb34 import MERKEN, VALUTA, lw, gv


def vul(b):
    terug1(b)
    terug2(b)
    terug3(b)
    rentehoogte(b)
    kredpct1(b)
    kredpct2(b)
    kredpct3(b)
    hypo(b)
    verdient(b)
    afweging(b)
    aandpct1(b)
    aandpct2(b)
    aandpct3(b)
    provisie1(b)
    provisie2(b)
    provisie3(b)


# ------------------------------------------------------------------ 3.1 terugrekenen naar het oude saldo
def terug1(b):
    r = random.Random(3151)
    for p in personen(31511, 6):
        while True:
            nieuw, bij, af = cent(r, 60, 480), cent(r, 20, 180), cent(r, 10, 120)
            oud = nieuw - bij + af
            if oud > 10 and bij != af:
                break
        bn, an = r.choice(BIJN), r.choice(AFN)
        b.reken("terug", 1, "Terugrekenen met %s" % p.n, [
            deel("a", "Bereken hoeveel geld er aan het begin van de week op de rekening van %s stond." % p.n,
                 [ber("Op vrijdag staat er %s op de rekening van %s. Deze week kwam er %s bij en ging er %s af. Bereken het oude saldo." % (eu(nieuw), p.n, eu(bij), eu(af)),
                      "%s − %s + %s = %s" % (g(nieuw, 2), g(bij, 2), g(af, 2), g(oud, 2))),
                  num(oud, "Oud saldo")],
                 ["Oud saldo = nieuw saldo − bij + af", "%s − %s + %s = %s" % (g(nieuw, 2), g(bij, 2), g(af, 2), eu(oud))]),
            deel("b", "Stond er aan het begin van de week meer of minder geld op de rekening dan op vrijdag?",
                 [keuze("Aan het begin van de week stond er", ["meer geld", "minder geld"], 0 if oud > nieuw else 1)],
                 ["Er ging %s af en kwam %s bij. Het oude saldo (%s) is %s dan het nieuwe saldo (%s)." % (eu(af), eu(bij), eu(oud), "hoger" if oud > nieuw else "lager", eu(nieuw))])],
            tekst="Op vrijdag staat er %s op de betaalrekening van %s. Deze week kwam er %s bij (%s) en ging er %s af (%s)." % (eu(nieuw), p.n, eu(bij), bn.lower(), eu(af), an.lower()))


def terug2(b):
    r = random.Random(3152)
    for i, p in enumerate(personen(31521, 6)):
        neg = i in (1, 4)
        while True:
            bij = [cent(r, 40, 300), cent(r, 10, 80)]
            af = [cent(r, 10, 160) for _ in range(2)]
            nieuw = cent(r, 30, 400)
            oud = nieuw - sum(bij) + sum(af)
            if (oud < -5) if neg else (oud > 5):
                break
        bn, an = r.sample(BIJN, 2), r.sample(AFN, 2)
        rijen = [[bn[0], eu(bij[0]), ""], [an[0], "", eu(af[0])], [bn[1], eu(bij[1]), ""], [an[1], "", eu(af[1])]]
        b.reken("terug", 2, "Wat stond er eerst op de rekening van %s?" % p.n, [
            deel("a", "Bereken het saldo van %s vóór deze vier regels. Vul het bedrag in zonder minteken. Bij vraag b kies je of het een creditsaldo of een debetsaldo was." % p.n,
                 [ber("Na vier regels staat er %s op de rekening van %s. Er kwam %s en %s bij. Er ging %s en %s af. Bereken het oude saldo." % (eu(nieuw), p.n, eu(bij[0]), eu(bij[1]), eu(af[0]), eu(af[1])),
                      "%s − %s + %s = %s" % (g(nieuw, 2), g(sum(bij), 2), g(sum(af), 2), g(oud, 2))),
                  num(abs(oud), "Oud saldo", abs_=True)],
                 ["Bij: %s = %s. Af: %s = %s." % (som(bij), eu(sum(bij)), som(af), eu(sum(af))),
                  "Oud saldo = nieuw saldo − bij + af = %s − %s + %s = %s" % (g(nieuw, 2), g(sum(bij), 2), g(sum(af), 2), eu(oud))]),
            deel("b", "Was het oude saldo een creditsaldo of een debetsaldo?", [keuze("Het oude saldo was een", SALDO, 1 if neg else 0)],
                 ["Het oude saldo was negatief: %s stond rood. Dat is een debetsaldo." % p.n if neg else "Het oude saldo was positief. Dat is een creditsaldo."])],
            tekst="Nu staat er %s op de betaalrekening van %s. In de tabel zie je de laatste vier regels van %s rekeningoverzicht." % (eu(nieuw), p.n, p.zijn),
            tabel=[["Omschrijving", "Bij", "Af"]] + rijen)


def terug3(b):
    r = random.Random(3153)
    maanden = ["maart", "mei", "juni", "september", "oktober", "november"]
    for i, (p, maand) in enumerate(zip(personen(31531, 6), maanden)):
        neg = i in (0, 3)
        while True:
            soort = r.sample(["B", "A", "A", "A", "B"], 5)
            bedr = [cent(r, 150, 900) if c == "B" else cent(r, 9, 140) for c in soort]
            nieuw = cent(r, 200, 1400)
            tb = sum(x for c, x in zip(soort, bedr) if c == "B")
            ta = sum(x for c, x in zip(soort, bedr) if c == "A")
            oud = nieuw - tb + ta
            if ((oud < -10) if neg else (oud > 10)) and soort.count("B") == 2:
                break
        d0 = r.randrange(3, 20)
        bn, an = r.sample(BIJN, 2), r.sample(AFN, 3)
        ib, ia, rijen = 0, 0, []
        for k, c in enumerate(soort):
            datum = "%d %s" % (d0 + 5 - k, maand)
            if c == "B":
                rijen.append([datum, bn[ib], eu(bedr[k]) + " BIJ"]); ib += 1
            else:
                rijen.append([datum, an[ia], eu(bedr[k]) + " AF"]); ia += 1
        b.reken("terug", 3, "Het rekeningoverzicht van %s" % p.n, [
            deel("a", "Bereken het saldo van %s op %d %s, vóór de regels in het overzicht. Tel eerst alles bij en alles af op. Vul het bedrag in zonder minteken." % (p.n, d0, maand),
                 [ber("Op %d %s heeft %s %s op de rekening. Daarvoor kwam er in totaal %s bij en ging er %s af. Bereken het saldo van daarvoor." % (d0 + 5, maand, p.n, eu(nieuw), eu(tb), eu(ta)),
                      "bij: %s, af: %s, %s − %s + %s = %s" % (g(tb, 2), g(ta, 2), g(nieuw, 2), g(tb, 2), g(ta, 2), g(oud, 2))),
                  num(abs(oud), "Saldo op %d %s" % (d0, maand), abs_=True)],
                 ["Bij: %s. Af: %s." % (eu(tb), eu(ta)),
                  "Oud saldo = nieuw saldo − bij + af = %s − %s + %s = %s" % (g(nieuw, 2), g(tb, 2), g(ta, 2), eu(oud))]),
            deel("b", "Was dat een creditsaldo of een debetsaldo?", [keuze("Het saldo op %d %s was een" % (d0, maand), SALDO, 1 if neg else 0)],
                 ["Het saldo was negatief: een debetsaldo." if neg else "Het saldo was positief: een creditsaldo."]),
            deel("c", "Leg uit waarom je bij terugrekenen het geld dat eraf ging (AF) bij het saldo optelt.",
                 [dict(type="open", p=1, label="Uitleg", ph="Typ hier je antwoord",
                       v="Je rekent terug naar een oud saldo. Leg uit waarom je het geld dat eraf ging (AF) bij het saldo optelt.",
                       model="Het geld dat eraf ging, stond er eerst nog op. Vóór die afschrijvingen was het saldo dus hoger. Daarom tel je ze erbij op.",
                       g=[dict(t="het geld dat eraf ging, stond er eerst nog op (vroeger was het saldo hoger)", p=1)], h=[])],
                 ["Het geld dat eraf ging, stond er eerst nog op. Daarom tel je het erbij op. Wat erbij kwam, stond er eerst nog niet: dat haal je eraf."])],
            tekst="Op %d %s staat er %s op de betaalrekening van %s. Hieronder zie je de vijf regels daarvoor, de nieuwste bovenaan." % (d0 + 5, maand, eu(nieuw), p.n),
            tabel=[["Datum", "Omschrijving", "Bedrag"]] + rijen)


# ------------------------------------------------------------------ 3.2 waar hangt de rente van af?
FACTOR = ["Het rentepercentage", "Het spaarbedrag", "Hoe lang het geld erop staat"]


def rentehoogte(b):
    b.mc("rentehoogte", 1, "Hoeveel rente krijg je als je spaart? Daar hangen drie dingen van af. Welke drie?",
         "Rentepercentage, spaarbedrag en hoe lang je spaart",
         ["Rentepercentage, je leeftijd en je woonplaats", "Je inkomen, je spaarbedrag en je leeftijd", "De inflatie, je inkomen en de wisselkoers van de euro"],
         "De rente hangt af van het rentepercentage, de hoogte van het spaarbedrag en hoe lang het geld op de rekening staat.")
    b.mc("rentehoogte", 1, "Mila zet €500 op de bank en Joep €1.000. Ze krijgen hetzelfde rentepercentage, even lang. Wat klopt?",
         "Joep krijgt meer rente",
         ["Mila krijgt meer rente", "Ze krijgen evenveel rente", "Niemand krijgt rente"],
         "Hoe hoger het spaarbedrag, hoe meer rente je krijgt.")
    b.gf("rentehoogte", 1, [("Hoe hoger het rentepercentage, hoe meer rente je krijgt.", True),
                            ("Hoe langer je geld op de bank staat, hoe minder rente je krijgt.", False),
                            ("Over een groter spaarbedrag krijg je meer rente.", True),
                            ("Je leeftijd bepaalt hoeveel rente je krijgt.", False)],
         ["De rente hangt af van het rentepercentage, het spaarbedrag en hoe lang het geld erop staat."])

    b.indeel("rentehoogte", 2, "Waardoor meer rente?", "Kies bij elke situatie waardoor iemand meer rente krijgt.", FACTOR, [
        ("Sem en Lot sparen allebei €800, even lang. Sem krijgt 2% rente, Lot 1%.", 0),
        ("Fenna zet €3.000 op de bank, haar broer €300. Allebei tegen 1,5%.", 1),
        ("Ali laat zijn geld 5 jaar staan, Bo maar 1 jaar. Zelfde bedrag en percentage.", 2),
        ("Bank A geeft 1,2% rente, bank B 2,1%. Daan kiest bank B.", 0),
        ("Opa spaart €10.000, oma €2.000. Zelfde bank, zelfde tijd.", 1),
        ("Nora zet haar geld 10 jaar vast in plaats van 2 jaar.", 2)],
        ["Hoger percentage: meer rente. Groter spaarbedrag: meer rente. Langer sparen: meer rente."])
    b.mc("rentehoogte", 2, "Twee banken lenen €5.000 uit, allebei voor 36 maanden. Toch verschillen de kredietkosten. Hoe kan dat?",
         "Elke geldverstrekker vraagt een eigen rente",
         ["Bij de ene bank hoef je niet af te lossen", "De ene bank telt de maanden anders", "Kredietkosten zijn altijd een vast bedrag"],
         "Hoeveel rente je voor een lening betaalt, hangt af van de geldverstrekker, de tijdsduur en de stand van de economie.")
    b.gf("rentehoogte", 2, [("De rente op een lening hangt ook af van de stand van de economie.", True),
                            ("Leen je langer, dan betaal je langer rente.", True),
                            ("Alle banken vragen precies dezelfde rente voor een lening.", False),
                            ("Of je €100 of €1.000 spaart, maakt voor de rente niet uit.", False)],
         ["Lenen: de rente hangt af van de geldverstrekker, de tijdsduur en de stand van de economie.",
          "Sparen: de rente hangt af van het rentepercentage, het spaarbedrag en hoe lang het geld erop staat."])

    b.uitleg("rentehoogte", 3, "Wie krijgt meer rente?",
             "Bram en Esra krijgen allebei 2% rente per jaar. Bram spaart €2.000 voor 1 jaar. Esra spaart €1.000 voor 3 jaar. Wie krijgt de meeste rente? Leg uit welke twee dingen hier verschillen.",
             "Wie meer rente krijgt, met uitleg",
             "Esra krijgt de meeste rente: €60 (3 × €20), Bram €40. Bram heeft een groter spaarbedrag, maar Esra spaart langer.",
             ["Esra krijgt de meeste rente (€60 tegen €40)", "het spaarbedrag verschilt en de tijd dat het geld erop staat verschilt"])
    b.uitleg("rentehoogte", 3, "Rente op een lening",
             "Jesse wil geld lenen voor een scooter. Noem drie dingen waar de rente op zijn lening van afhangt.",
             "Drie dingen",
             "De geldverstrekker (elke bank vraagt een eigen rente), de tijdsduur van de lening en de stand van de economie.",
             ["de geldverstrekker", "de tijdsduur", "de stand van de economie"])
    b.indeel("rentehoogte", 3, "Sparen of lenen?", "Hoort het bij de rente als je spaart of bij de rente als je leent?", ["Rente bij sparen", "Rente bij lenen"], [
        ("Het hangt af van de geldverstrekker die je kiest.", 1),
        ("Je krijgt meer als je geld langer op je spaarrekening staat.", 0),
        ("Je krijgt de rente van de bank.", 0),
        ("Je betaalt de rente aan de bank.", 1),
        ("Het hangt af van de hoogte van je spaarbedrag.", 0),
        ("Het hangt af van de stand van de economie en de tijdsduur.", 1)],
        ["Sparen: je krijgt rente. Die hangt af van het percentage, het spaarbedrag en hoe lang je spaart.",
         "Lenen: je betaalt rente. Die hangt af van de geldverstrekker, de tijdsduur en de stand van de economie."],
        waarom=("Leg uit waarom je bij lenen rente betaalt en bij sparen rente krijgt.", "Uitleg",
                "Bij lenen gebruik je geld van de bank. Daarvoor betaal je rente aan de bank. Bij sparen mag de bank jouw geld gebruiken. Daarvoor krijg je rente.",
                ["bij lenen gebruik je geld van de bank, daarvoor betaal je rente"]))


# ------------------------------------------------------------------ 3.3 kredietkosten in procenten
def kredpct1(b):
    r = random.Random(3351)
    for p in personen(33511, 6):
        k = heel(r, 1000, 12000, 500)
        kk = cent(r, float(k) * 0.04, float(k) * 0.22, 100)
        P = rnd(kk / k * 100, 1)
        b.reken("kredpct", 1, "Hoe duur is de lening van %s?" % p.n, [
            deel("a", "Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn. Rond af op 1 decimaal.",
                 [ber("%s leent %s en betaalt %s aan kredietkosten. Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn." % (p.n, ek(k), eu(kk)),
                      "(%s : %s) × 100 = %s" % (g(kk, 2), g(k), g(P, 1))),
                  num(P, "Kredietkosten in procenten", eenh="%", tol=0.05)],
                 ["(kredietkosten : krediet) × 100", "(%s : %s) × 100 = %s" % (g(kk, 2), g(k), pc(P, 1))])],
            tekst="%s leent %s voor %s. In totaal betaalt %s %s aan kredietkosten." % (p.n, ek(k), waarvoor(r, k), p.hij, eu(kk)))


def kredpct2(b):
    r = random.Random(3352)
    gehad = set()
    for p in personen(33521, 6):
        while True:
            T = r.choice(TABELLEN)
            K, L, j = T
            k, n = r.choice(K), r.choice(L)
            if (k, n, j) not in gehad:
                gehad.add((k, n, j))
                break
        t = termijn(D(k), n, j)
        tot = t * n
        kk = tot - k
        P = rnd(kk / k * 100, 1)
        b.reken("kredpct", 2, "Lenen voor %s" % waarvoor(r, k), [
            deel("a", "Bereken de kredietkosten van %s." % p.n,
                 [ber("%s leent %s en betaalt %d maanden lang %s per maand. Bereken de kredietkosten." % (p.n, ek(k), n, eu(t)),
                      "%d × %s = %s, %s − %s = %s" % (n, g(t, 2), g(tot, 2), g(tot, 2), g(k), g(kk, 2))),
                  num(kk, "Kredietkosten")],
                 ["%d × %s = %s" % (n, g(t, 2), eu(tot)), "%s − %s = %s" % (g(tot, 2), g(k, 2), eu(kk))]),
            deel("b", "Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn. Gebruik je antwoord van vraag a. Rond af op 1 decimaal.",
                 [ber("%s leent %s en betaalt %s aan kredietkosten. Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn." % (p.n, ek(k), eu(kk)),
                      "(%s : %s) × 100 = %s" % (g(kk, 2), g(k), g(P, 1))),
                  num(P, "Kredietkosten in procenten", eenh="%", tol=0.05)],
                 ["(kredietkosten : krediet) × 100", "(%s : %s) × 100 = %s" % (g(kk, 2), g(k), pc(P, 1))])],
            tekst="%s leent %s en betaalt de lening in %d maanden terug. De bank gebruikt deze tabel met het termijnbedrag per maand." % (p.n, ek(k), n),
            tabel=maaktabel(T))


def kredpct3(b):
    r = random.Random(3353)
    for i, p in enumerate(personen(33531, 6)):
        while True:
            k = heel(r, 2000, 9000, 500)
            kkA = cent(r, float(k) * 0.05, float(k) * 0.2, 100)
            kB = k + heel(r, 1000, 4000, 500)
            kkB = cent(r, float(kB) * 0.05, float(kB) * 0.2, 100)
            PA, PB = rnd(kkA / k * 100, 1), rnd(kkB / kB * 100, 1)
            # bewust lastig: de lening met de hoogste kredietkosten in euro's is in procenten de goedkoopste
            if kkB > kkA and PB < PA and PA - PB >= D("0.5"):
                break
        if i % 2:  # om en om: de goedkoopste naar verhouding is A of B
            k, kkA, PA, kB, kkB, PB = kB, kkB, PB, k, kkA, PA
        X, Y = ("B", "A") if i % 2 else ("A", "B")  # X: laagste kosten in euro's, Y: naar verhouding goedkoper
        b.reken("kredpct", 3, "Welke lening is naar verhouding goedkoper?", [
            deel("a", "Bereken voor lening A hoeveel procent van het geleende bedrag de kredietkosten zijn. Rond af op 1 decimaal.",
                 [ber("Lening A: %s lenen, %s kredietkosten. Bereken de kredietkosten in procenten." % (ek(k), eu(kkA)),
                      "(%s : %s) × 100 = %s" % (g(kkA, 2), g(k), g(PA, 1))),
                  num(PA, "Lening A in procenten", eenh="%", tol=0.05)],
                 ["(%s : %s) × 100 = %s" % (g(kkA, 2), g(k), pc(PA, 1))]),
            deel("b", "Bereken hetzelfde voor lening B. Rond af op 1 decimaal.",
                 [ber("Lening B: %s lenen, %s kredietkosten. Bereken de kredietkosten in procenten." % (ek(kB), eu(kkB)),
                      "(%s : %s) × 100 = %s" % (g(kkB, 2), g(kB), g(PB, 1))),
                  num(PB, "Lening B in procenten", eenh="%", tol=0.05)],
                 ["(%s : %s) × 100 = %s" % (g(kkB, 2), g(kB), pc(PB, 1))]),
            deel("c", "%s zegt: \"Lening %s is goedkoper, want de kredietkosten zijn lager.\" Klopt dat naar verhouding? Leg uit met je antwoorden van vraag a en b." % (p.n, X),
                 [keuze("Naar verhouding is goedkoper", ["lening A", "lening B"], 1 if Y == "B" else 0),
                  dict(type="open", p=1, label="Uitleg", ph="Typ hier je antwoord",
                       v="Lening A: %s lenen, %s kredietkosten (%s). Lening B: %s lenen, %s kredietkosten (%s). Iemand zegt: lening %s is goedkoper, want de kredietkosten zijn lager. Leg uit of dat naar verhouding klopt." % (ek(k), eu(kkA), pc(PA, 1), ek(kB), eu(kkB), pc(PB, 1), X),
                       model="Nee. In euro's is %s goedkoper, maar bij %s leen je meer. Naar verhouding is %s goedkoper: %s tegen %s van het geleende bedrag." % (X, Y, Y, pc(min(PA, PB), 1), pc(max(PA, PB), 1)),
                       g=[dict(t="naar verhouding (in procenten) is lening %s goedkoper, omdat je bij %s meer leent" % (Y, Y), p=1)], h=[])],
                 ["In euro's zijn de kredietkosten van %s lager, maar bij %s leen je meer." % (X, Y), "Naar verhouding is %s goedkoper: %s tegen %s." % (Y, pc(min(PA, PB), 1), pc(max(PA, PB), 1))])],
            tekst="%s vergelijkt twee leningen. Lening A: %s lenen, in totaal %s kredietkosten. Lening B: %s lenen, in totaal %s kredietkosten." % (p.n, ek(k), eu(kkA), ek(kB), eu(kkB)))


# ------------------------------------------------------------------ 3.3 hypotheek en onderpand
def hypo(b):
    b.mc("hypo", 1, "Wat is een hypothecaire lening?", "Een lening om een huis te kopen",
         ["Een lening om een auto te kopen", "Een spaarrekening voor een huis", "Rood staan op je betaalrekening"],
         "Een hypothecaire lening (hypotheek) is een lening om een huis te kopen.")
    b.mc("hypo", 1, "Wat is een onderpand?", "Bezit dat de bank mag verkopen als je niet terugbetaalt",
         ["Het bedrag dat je elke maand aan de bank moet terugbetalen", "De rente die je aan het einde krijgt van de bank", "Het geld dat je op je spaarrekening hebt staan"],
         "Bij een hypotheek is het huis het onderpand. Betaal je niet terug, dan mag de bank het huis verkopen.")
    b.gf("hypo", 1, [("Bij een hypothecaire lening is het huis het onderpand.", True),
                     ("Een hypotheek is meestal een klein bedrag.", False),
                     ("Een hypotheek los je in een lange periode af.", True),
                     ("Met een hypotheek koop je een nieuwe telefoon.", False)],
         ["Hypotheek: een lening voor een huis, een groot bedrag, een lange periode, het huis is het onderpand."])

    b.indeel("hypo", 2, "Hypotheek of persoonlijke lening?", "Kies bij elke situatie de vorm van krediet.", ["Hypothecaire lening", "Persoonlijke lening"], [
        ("Familie Bakker leent €310.000 voor een rijtjeshuis.", 0),
        ("Sanne leent €6.000 voor een auto en betaalt in 48 maanden terug.", 1),
        ("De bank mag de woning verkopen als er niet wordt terugbetaald.", 0),
        ("Tim leent €3.500 in één keer voor een keuken.", 1),
        ("Een stel leent geld om een appartement te kopen.", 0),
        ("Fleur leent €2.000 en betaalt het in 24 maanden terug.", 1)],
        ["Voor een huis: hypothecaire lening. Een vast bedrag in één keer, terugbetalen in een vast aantal maanden: persoonlijke lening."])
    b.mc("hypo", 2, "Waarom is de rente op een hypotheek lager dan op een persoonlijke lening?", "Het huis is het onderpand",
         ["Het bedrag is veel kleiner", "Je betaalt het sneller terug", "De bank maakt geen kosten"],
         "Met het huis als onderpand loopt de bank minder risico. Daarom vraagt de bank een lagere rente.")
    b.gf("hypo", 2, [("Met een onderpand loopt de bank minder risico.", True),
                     ("Bij een persoonlijke lening is het huis het onderpand.", False),
                     ("Een hypotheek gaat over een groot bedrag en een lange periode.", True),
                     ("Betaal je de hypotheek niet terug, dan mag de bank niets doen.", False)],
         ["Betaal je niet terug, dan mag de bank het huis verkopen. Daardoor loopt de bank minder risico."])

    b.uitleg("hypo", 3, "Minder risico, lagere rente",
             "Leg uit waarom een bank bij een hypotheek een lagere rente vraagt dan bij een persoonlijke lening. Gebruik het woord onderpand.",
             "Uitleg met onderpand",
             "Bij een hypotheek is het huis het onderpand. Betaal je niet terug, dan mag de bank het huis verkopen. Zo krijgt de bank haar geld toch terug en loopt zij minder risico. Daarom is de rente lager.",
             ["het huis is het onderpand: de bank mag het huis verkopen als je niet terugbetaalt", "de bank loopt minder risico, daarom is de rente lager"])
    b.uitleg("hypo", 3, "Twee leningen vergelijken",
             "Noem twee verschillen tussen een hypothecaire lening en een persoonlijke lening.",
             "Twee verschillen",
             "Een hypotheek is voor een huis, een persoonlijke lening voor iets anders, zoals een auto. Een hypotheek is een groot bedrag over een lange periode. Bij een hypotheek is het huis het onderpand, daardoor is de rente lager.",
             ["een verschil, zoals: een hypotheek is voor een huis / een groter bedrag / een langere periode", "nog een verschil, zoals: het huis is het onderpand / de rente is lager"])
    b.indeel("hypo", 3, "Wat hoort bij een hypotheek?", "Hoort het bij een hypothecaire lening of bij een persoonlijke lening?", ["Hypothecaire lening", "Persoonlijke lening"], [
        ("Het huis is het onderpand.", 0),
        ("Je leent bijvoorbeeld €5.000 voor een scooter en een laptop.", 1),
        ("Je lost af over een heel lange periode.", 0),
        ("De rente is lager, omdat de bank minder risico loopt.", 0),
        ("Je krijgt €4.000 in één keer en betaalt in 36 maanden terug.", 1)],
        ["Hypotheek: voor een huis, groot bedrag, lange periode, huis als onderpand, lagere rente.",
         "Persoonlijke lening: een bedrag in één keer, terugbetalen in een vast aantal maanden."],
        waarom=("Leg uit waarom de rente van een hypotheek lager is dan van een persoonlijke lening.", "Uitleg",
                "De rente van een hypotheek is lager, want het huis is het onderpand. De bank loopt daardoor minder risico.",
                ["het huis is het onderpand, dus de bank loopt minder risico en vraagt minder rente"]))


# ------------------------------------------------------------------ 3.4 waar verdient de bank aan?
VERDIENT = ["Verschil in rente", "Provisie", "Extra diensten"]


def verdient(b):
    b.mc("verdient", 1, "Je wisselt bij de bank euro's om naar dollars. Waaraan verdient de bank dan?", "Aan provisie",
         ["Aan dividend", "Aan aflossing", "Aan inflatie"],
         "Bij het wisselen van vreemd geld rekent de bank provisie (ook wel transactiekosten).")
    b.mc("verdient", 1, "Welke rente is bij een bank hoger?", "De rente die leners betalen",
         ["De rente die spaarders krijgen", "Die zijn altijd precies gelijk", "Dat bepaalt de spaarder zelf"],
         "De bank leent geld uit tegen een hoge rente en geeft spaarders een lage rente. Het verschil is voor de bank.")
    b.gf("verdient", 1, [("Een bank verdient aan het uitlenen van geld.", True),
                         ("Provisie is geld dat de bank aan jou betaalt.", False),
                         ("Een bank kan ook verdienen aan beleggen voor klanten.", True),
                         ("Spaarders krijgen een hogere rente dan leners betalen.", False)],
         ["De bank verdient aan het verschil in rente, aan provisie (bijvoorbeeld bij geld wisselen) en aan extra diensten, zoals beleggen voor klanten."])

    b.indeel("verdient", 2, "Hoe verdient de bank hieraan?", "Kies bij elke situatie hoe de bank verdient.", VERDIENT, [
        ("Een bakker leent €20.000 tegen 7% rente. Spaarders krijgen 1,5%.", 0),
        ("Lisa wisselt €400 om naar Zwitserse franken.", 1),
        ("De bank belegt het geld van meneer Jansen voor hem.", 2),
        ("Een gezin leent geld voor een auto tegen 8% rente.", 0),
        ("Tom wisselt na zijn vakantie zijn ponden terug naar euro's.", 1),
        ("Een klant laat de bank aandelen voor haar kopen en beheren.", 2)],
        ["Uitlenen tegen een hogere rente dan spaarders krijgen: verschil in rente.", "Geld wisselen: provisie.", "Beleggen voor een klant: extra dienst."])
    b.mc("verdient", 2, "Spaarders krijgen bij een bank 2% rente. Leners betalen 7%. Waar verdient de bank hier aan?", "Aan het verschil in rente",
         ["Aan de provisie van spaarders", "Aan de inflatie van dat jaar", "Aan het dividend van de leners"],
         "De bank leent het spaargeld uit tegen 7% en betaalt spaarders 2%. Het verschil in rente is voor de bank.")
    b.gf("verdient", 2, [("Provisie heet ook wel transactiekosten.", True),
                         ("Provisie betaal je alleen als je geld leent.", False),
                         ("De bank mag het geld van spaarders uitlenen.", True),
                         ("Beleggen voor een klant levert de bank nooit iets op.", False)],
         ["Provisie betaal je voor een dienst, zoals geld wisselen.", "Beleggen voor een klant is een extra dienst waar de bank aan verdient."])

    b.uitleg("verdient", 3, "Drie manieren",
             "Noem drie manieren waarop een bank geld verdient. Geef bij elke manier een voorbeeld.",
             "Drie manieren met een voorbeeld",
             "Verschil in rente: de bank leent geld uit tegen een hogere rente dan spaarders krijgen. Provisie: bijvoorbeeld als je euro's omwisselt naar dollars. Extra diensten: bijvoorbeeld als de bank voor jou belegt.",
             ["verschil in rente, met voorbeeld", "provisie (transactiekosten), met voorbeeld", "extra diensten zoals beleggen voor een klant, met voorbeeld"])
    b.uitleg("verdient", 3, "Rente voor spaarders",
             "Kees zegt: \"De bank zou spaarders net zoveel rente moeten geven als leners betalen.\" Leg uit waarom de bank dat niet doet.",
             "Uitleg",
             "De bank verdient aan het verschil in rente. Leners betalen een hogere rente dan spaarders krijgen. Geeft de bank spaarders evenveel rente, dan verdient zij niets meer aan het uitlenen.",
             ["de bank verdient aan het verschil in rente", "bij evenveel rente verdient de bank niets aan het uitlenen"])
    b.indeel("verdient", 3, "Wie betaalt de bank?", "Kies bij elke situatie hoe de bank verdient.", VERDIENT, [
        ("Een student leent €2.000 en betaalt 9% rente. Zijn zus spaart tegen 1%.", 0),
        ("Na de reis wisselt een gezin 300 Noorse kronen terug.", 1),
        ("Een oma laat de bank haar spaargeld beleggen.", 2),
        ("Een garage leent geld voor een nieuwe brug om auto's op te tillen.", 0),
        ("Een scholier wisselt zijn zakgeld om naar Turkse lira.", 1)],
        ["Lenen: verschil in rente. Wisselen: provisie. Beleggen voor een klant: extra dienst."],
        waarom=("Kijk naar de student en zijn zus. Leg uit hoe de bank aan hen samen geld verdient.", "Uitleg",
                "De student betaalt 9% rente, zijn zus krijgt 1%. De bank leent spaargeld uit tegen een hogere rente. Het verschil in rente is voor de bank.",
                ["de lener betaalt meer rente dan de spaarder krijgt; het verschil in rente is voor de bank"]))


# ------------------------------------------------------------------ 3.4 sparen of beleggen?
def afweging(b):
    b.mc("afweging", 1, "Tot welk bedrag is spaargeld op een spaarrekening beschermd?", "€100.000",
         ["€10.000", "€1.000.000", "€50.000"],
         "Geld op een spaarrekening is veilig: het is beschermd tot €100.000.")
    b.mc("afweging", 1, "Wat is beleggen?", "Geld steken in iets wat meer waard kan worden",
         ["Geld op een spaarrekening vastzetten", "Geld lenen bij de bank voor het kopen van een huis", "Geld wisselen voor een reis naar Amerika"],
         "Beleggen: je investeert in iets waarvan je verwacht dat het meer waard wordt, zoals aandelen of vastgoed.")
    b.gf("afweging", 1, [("Geld op een spaarrekening is veilig.", True),
                         ("Bij beleggen weet je zeker dat je winst maakt.", False),
                         ("Je kunt ook beleggen in vastgoed.", True),
                         ("De spaarrente is altijd hoger dan de inflatie.", False)],
         ["Sparen is veilig, maar de spaarrente is laag. Beleggen kan meer opleveren, maar je loopt risico."])

    b.indeel("afweging", 2, "Sparen of beleggen?", "Past sparen of beleggen het best bij wat iemand wil?", ["Sparen", "Beleggen"], [
        ("Lotte wil zeker weten dat haar geld er volgend jaar nog is.", 0),
        ("Ruben heeft geld dat hij twintig jaar niet nodig heeft. Hij wil kans op meer.", 1),
        ("Noa spaart voor de rijlessen die ze over drie maanden begint.", 0),
        ("Meneer Smit koopt aandelen. Hij weet dat de koers kan dalen.", 1),
        ("Oma wil geen enkel risico lopen met haar geld.", 0),
        ("Fatih koopt een oude sportauto, omdat hij denkt dat die meer waard wordt.", 1)],
        ["Veilig en snel nodig: sparen. Lang niet nodig en risico is niet erg: beleggen."])
    b.mc("afweging", 2, "De spaarrente is 0,5%. De inflatie is 3%. Wat gebeurt er met het geld op een spaarrekening?", "Het wordt minder waard",
         ["Het wordt meer waard", "Het blijft precies evenveel waard", "Het is niet meer beschermd"],
         "De spaarrente is lager dan de inflatie. Je kunt met je spaargeld dan minder kopen: je geld wordt minder waard.")
    b.gf("afweging", 2, [("Is de spaarrente lager dan de inflatie, dan wordt je spaargeld minder waard.", True),
                         ("Bij beleggen kan je inleg minder waard worden.", True),
                         ("Spaargeld van €80.000 op een spaarrekening is niet beschermd.", False),
                         ("Aandelen zijn net zo veilig als een spaarrekening.", False)],
         ["Beschermd tot €100.000, dus €80.000 is beschermd.", "Bij aandelen kan de koers dalen. Dan is je inleg minder waard."])

    b.uitleg("afweging", 3, "Advies voor Ilse",
             "Ilse heeft €4.000. Over twee maanden wil ze daarvan een scooter kopen. Haar neef zegt: \"Koop aandelen, dan krijg je meer.\" Geef Ilse advies: sparen of beleggen? Leg uit waarom, en noem het risico van aandelen.",
             "Advies met uitleg",
             "Sparen. Ilse heeft het geld al over twee maanden nodig. Bij aandelen kan de koers dalen, dan heeft zij minder geld voor de scooter. Op een spaarrekening is haar geld veilig.",
             ["advies sparen, omdat zij het geld snel nodig heeft", "risico van aandelen: de koers kan dalen, dan is het geld minder waard"])
    b.uitleg("afweging", 3, "Veilig, maar toch minder waard",
             "Op een spaarrekening is je geld veilig. Toch zegt meneer Boersen: \"Je geld wordt minder waard.\" Leg uit hoe dat kan. Gebruik de woorden spaarrente en inflatie.",
             "Uitleg met spaarrente en inflatie",
             "De spaarrente is heel laag, lager dan de inflatie. De prijzen stijgen harder dan je spaargeld groeit. Je kunt met je spaargeld dan minder kopen: het wordt minder waard.",
             ["de spaarrente is lager dan de inflatie", "je kunt met je spaargeld minder kopen (het wordt minder waard)"])
    b.indeel("afweging", 3, "Voordeel of nadeel?", "Is het een voordeel of een nadeel van sparen op een spaarrekening?", ["Voordeel van sparen", "Nadeel van sparen"], [
        ("Je geld is beschermd tot €100.000.", 0),
        ("De spaarrente is vaak lager dan de inflatie.", 1),
        ("Je loopt geen risico dat je inleg minder waard wordt door een koers.", 0),
        ("Je geld groeit maar heel langzaam.", 1),
        ("Je kunt je geld van een gewone spaarrekening altijd opnemen.", 0)],
        ["Voordelen: veilig, beschermd, altijd op te nemen. Nadelen: lage rente, vaak lager dan de inflatie."],
        waarom=("Leg uit waarom het een nadeel is als de spaarrente lager is dan de inflatie.", "Uitleg",
                "Als de inflatie hoger is dan de spaarrente, stijgen de prijzen harder dan je spaargeld groeit. Je kunt er dan minder mee kopen.",
                ["de prijzen stijgen harder dan het spaargeld groeit, je kunt er minder mee kopen"]))


# ------------------------------------------------------------------ 3.4 winst op aandelen in procenten
def aandpct1(b):
    r = random.Random(3451)
    for p in personen(34511, 6):
        inleg = heel(r, 400, 3000, 50)
        w = cent(r, float(inleg) * 0.03, float(inleg) * 0.3, 100)
        P = rnd(w / inleg * 100, 1)
        b.reken("aandpct", 1, "Hoeveel procent winst?", [
            deel("a", "Bereken hoeveel procent winst %s heeft gemaakt op %s inleg. Rond af op 1 decimaal." % (p.n, p.zijn),
                 [ber("%s legt %s in en maakt %s winst. Bereken hoeveel procent winst dat is van de inleg." % (p.n, ek(inleg), eu(w)),
                      "(%s : %s) × 100 = %s" % (g(w, 2), g(inleg), g(P, 1))),
                  num(P, "Winst in procenten", eenh="%", tol=0.05)],
                 ["(winst : inleg) × 100", "(%s : %s) × 100 = %s" % (g(w, 2), g(inleg), pc(P, 1))])],
            tekst="%s koopt aandelen van %s voor %s. Dat bedrag is de inleg. Na een jaar verkoopt %s de aandelen en maakt %s winst." % (p.n, r.choice(MERKEN), ek(inleg), p.hij, eu(w)))


def aandpct2(b):
    r = random.Random(3452)
    for i, p in enumerate(personen(34521, 6)):
        verlies = i in (2, 5)
        n = r.choice([20, 25, 30, 40, 50, 60])
        a = cent(r, 10, 45, 5)
        d = cent(r, 1, 5, 5)
        v = a - d if verlies else a + d
        inleg = a * n
        w = (v - a) * n
        P = rnd(abs(w) / inleg * 100, 1)
        woord = "verlies" if verlies else "winst"
        b.reken("aandpct", 2, "%s in procenten" % woord.capitalize(), [
            deel("a", "Bereken de inleg van %s: het bedrag dat %s voor de aandelen betaalde." % (p.n, p.hij),
                 [ber("%s koopt %d aandelen voor %s per aandeel. Bereken de inleg." % (p.n, n, eu(a)), "%d × %s = %s" % (n, g(a, 2), g(inleg, 2))),
                  num(inleg, "Inleg")], ["%d × %s = %s" % (n, g(a, 2), eu(inleg))]),
            deel("b", "Bereken %s in euro's. Vul het bedrag in zonder minteken." % ("het verlies" if verlies else "de winst"),
                 [ber("%s koopt %d aandelen voor %s en verkoopt ze voor %s per aandeel. Bereken %s." % (p.n, n, eu(a), eu(v), "het verlies" if verlies else "de winst"),
                      "(%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, g(w, 2))),
                  num(abs(w), woord.capitalize(), abs_=verlies)],
                 ["(verkoopprijs − aankoopprijs) × aantal aandelen = (%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, eu(w))]),
            deel("c", "Bereken hoeveel procent %s dat is van de inleg. Gebruik je antwoorden van vraag a en b. Rond af op 1 decimaal." % woord,
                 [ber("%s legt %s in en maakt %s %s. Bereken hoeveel procent %s dat is van de inleg." % (p.n, eu(inleg), eu(abs(w)), woord, woord),
                      "(%s : %s) × 100 = %s" % (g(abs(w), 2), g(inleg, 2), g(P, 1))),
                  num(P, "%s in procenten" % woord.capitalize(), eenh="%", tol=0.05)],
                 ["(%s : inleg) × 100 = (%s : %s) × 100 = %s" % (woord, g(abs(w), 2), g(inleg, 2), pc(P, 1))])],
            tekst="%s koopt %d aandelen van %s voor %s per aandeel. Een jaar later verkoopt %s ze voor %s per aandeel." % (p.n, n, r.choice(MERKEN), eu(a), p.hij, eu(v)))


def dl(m):
    """'een gamebedrijf' -> 'het gamebedrijf', 'een chipfabriek' -> 'de chipfabriek'."""
    w = m[4:]
    return ("het " if w in ("sportmerk", "gamebedrijf") else "de ") + w


def aandpct3(b):
    r = random.Random(3453)
    for i, p in enumerate(personen(34531, 6)):
        while True:
            nA, nB = r.choice([10, 20, 25]), r.choice([40, 50, 80])
            aA, aB = cent(r, 40, 90, 50), cent(r, 8, 20, 10)
            wA, wB = cent(r, 2, 9, 10), cent(r, 0.5, 2.5, 10)
            WA, WB = wA * nA, wB * nB
            PA, PB = rnd(WA / (aA * nA) * 100, 1), rnd(WB / (aB * nB) * 100, 1)
            # de grootste winst in euro's is niet de grootste winst in procenten
            if WA > WB and PB > PA and PB - PA >= 1:
                break
        if i % 2:  # om en om: het beste aandeel naar verhouding is A of B
            nA, aA, wA, WA, PA, nB, aB, wB, WB, PB = nB, aB, wB, WB, PB, nA, aA, wA, WA, PA
        X, Y = ("B", "A") if i % 2 else ("A", "B")  # X: meeste euro's winst, Y: naar verhouding beter
        mA, mB = r.sample(MERKEN, 2)
        b.reken("aandpct", 3, "Welk aandeel deed het beter?", [
            deel("a", "Bereken de winst in procenten op de aandelen van %s. Rond af op 1 decimaal." % dl(mA),
                 [ber("%s koopt %d aandelen voor %s per aandeel en verkoopt ze voor %s per aandeel. Bereken de winst in procenten van de inleg." % (p.n, nA, eu(aA), eu(aA + wA)),
                      "inleg %d × %s = %s, winst %d × %s = %s, (%s : %s) × 100 = %s" % (nA, g(aA, 2), g(aA * nA, 2), nA, g(wA, 2), g(WA, 2), g(WA, 2), g(aA * nA, 2), g(PA, 1))),
                  num(PA, "Winst A in procenten", eenh="%", tol=0.05)],
                 ["Inleg: %d × %s = %s. Winst: %d × %s = %s." % (nA, g(aA, 2), eu(aA * nA), nA, g(wA, 2), eu(WA)), "(%s : %s) × 100 = %s" % (g(WA, 2), g(aA * nA, 2), pc(PA, 1))]),
            deel("b", "Bereken hetzelfde voor de aandelen van %s. Rond af op 1 decimaal." % dl(mB),
                 [ber("%s koopt %d aandelen voor %s per aandeel en verkoopt ze voor %s per aandeel. Bereken de winst in procenten van de inleg." % (p.n, nB, eu(aB), eu(aB + wB)),
                      "inleg %d × %s = %s, winst %d × %s = %s, (%s : %s) × 100 = %s" % (nB, g(aB, 2), g(aB * nB, 2), nB, g(wB, 2), g(WB, 2), g(WB, 2), g(aB * nB, 2), g(PB, 1))),
                  num(PB, "Winst B in procenten", eenh="%", tol=0.05)],
                 ["Inleg: %d × %s = %s. Winst: %d × %s = %s." % (nB, g(aB, 2), eu(aB * nB), nB, g(wB, 2), eu(WB)), "(%s : %s) × 100 = %s" % (g(WB, 2), g(aB * nB, 2), pc(PB, 1))]),
            deel("c", "Op welke aandelen maakte %s naar verhouding de meeste winst? Leg uit waarom dat niet de aandelen met de meeste euro's winst zijn." % p.n,
                 [keuze("Naar verhouding de meeste winst", ["aandelen A", "aandelen B"], 1 if Y == "B" else 0),
                  dict(type="open", p=1, label="Uitleg", ph="Typ hier je antwoord",
                       v="Aandelen A: %s winst op %s inleg (%s). Aandelen B: %s winst op %s inleg (%s). Leg uit waarom %s naar verhouding beter is, ook al is de winst in euro's lager." % (eu(WA), eu(aA * nA), pc(PA, 1), eu(WB), eu(aB * nB), pc(PB, 1), Y),
                       model="Bij %s is de winst in euro's hoger, maar daar is ook veel meer ingelegd. In procenten van de inleg is de winst bij %s hoger: %s tegen %s." % (X, Y, pc(max(PA, PB), 1), pc(min(PA, PB), 1)),
                       g=[dict(t="bij %s is ook veel meer ingelegd; in procenten van de inleg is %s beter" % (X, Y), p=1)], h=[])],
                 ["In euro's: A %s, B %s. In procenten: A %s, B %s." % (eu(WA), eu(WB), pc(PA, 1), pc(PB, 1)), "Naar verhouding deed %s het beter." % Y])],
            tekst="%s heeft twee soorten aandelen. A: %d aandelen van %s, gekocht voor %s en verkocht voor %s per aandeel. B: %d aandelen van %s, gekocht voor %s en verkocht voor %s per aandeel."
                  % (p.n, nA, mA, eu(aA), eu(aA + wA), nB, mB, eu(aB), eu(aB + wB)))


# ------------------------------------------------------------------ 3.4 geld wisselen met provisie
def provisie1(b):
    r = random.Random(3461)
    for p, (land, naam, kort, koersen) in zip(personen(34611, 6), r.sample(VALUTA, 6)):
        k = D(r.choice(koersen))
        X = heel(r, 100, 600, 50)
        prov = D(r.choice(["2", "2.5", "3", "4", "5"]))
        kr = (X - prov) * k
        b.reken("provisie", 1, "Wisselen voor %s" % land, [
            deel("a", "Hoeveel euro wisselt de bank om, nadat de provisie eraf is?",
                 [ber("%s geeft de bank %s. De bank houdt %s provisie in. Bereken hoeveel euro er overblijft om te wisselen." % (p.n, ek(X), eu(prov)),
                      "%s − %s = %s" % (g(X), g(prov, 2), g(X - prov, 2))),
                  num(X - prov, "Te wisselen")], ["%s − %s = %s" % (g(X, 2), g(prov, 2), eu(X - prov))]),
            deel("b", "Bereken hoeveel %s %s krijgt. Reken met je antwoord van vraag a.%s" % (kort, p.n, "" if kr == rnd(kr, 2) else " Rond af op 2 decimalen."),
                 [ber("%s wisselt %s om. De wisselkoers is €1 = %s %s. Bereken hoeveel %s %s krijgt." % (p.n, eu(X - prov), g(k), kort, kort, p.hij),
                      "%s × %s = %s" % (g(X - prov, 2), g(k), gv(kr))),
                  num(rnd(kr, 2), kort.capitalize(), eenh="", tol=0.01)],
                 ["Euro's naar vreemd geld: keer de wisselkoers.", "%s × %s = %s %s" % (g(X - prov, 2), g(k), gv(kr), kort)])],
            tekst="%s gaat naar %s. Daar betaal je met %s %s. %s wisselt %s bij de bank. De bank houdt eerst %s provisie in. De wisselkoers is €1 = %s %s."
                  % (p.n, land, lw(naam), naam, p.Hij, ek(X), eu(prov), g(k), kort))


def provisie2(b):
    r = random.Random(3462)
    for p, (land, naam, kort, koersen) in zip(personen(34621, 6), r.sample(VALUTA, 6)):
        while True:
            kA, kB = sorted(r.sample(koersen, 2), key=D) if len(koersen) > 1 else (koersen[0], koersen[0])
            kA, kB = D(kA), D(kB)
            X = heel(r, 200, 800, 50)
            pA, pB = D(r.choice(["2", "2.5", "3"])), D(r.choice(["6", "7.5", "9", "10"]))
            A, B = (X - pA) * kA, (X - pB) * kB
            if kA != kB and abs(A - B) >= kB:
                break
        beter = 0 if A > B else 1
        b.reken("provisie", 2, "Waar wissel je het voordeligst?", [
            deel("a", "Bereken hoeveel %s %s krijgt bij de bank. Rond af op 2 decimalen." % (kort, p.n),
                 [ber("%s wisselt %s. De bank houdt %s provisie in. De wisselkoers is €1 = %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), eu(pA), g(kA), kort, kort, p.hij),
                      "%s − %s = %s, %s × %s = %s" % (g(X), g(pA, 2), g(X - pA, 2), g(X - pA, 2), g(kA), gv(A))),
                  num(rnd(A, 2), "Bij de bank", eenh="", tol=0.01)],
                 ["%s − %s = %s, %s × %s = %s %s" % (g(X, 2), g(pA, 2), eu(X - pA), g(X - pA, 2), g(kA), gv(A), kort)]),
            deel("b", "Bereken hoeveel %s %s krijgt bij het wisselkantoor. Rond af op 2 decimalen." % (kort, p.n),
                 [ber("%s wisselt %s. Het wisselkantoor houdt %s provisie in. De wisselkoers is €1 = %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), eu(pB), g(kB), kort, kort, p.hij),
                      "%s − %s = %s, %s × %s = %s" % (g(X), g(pB, 2), g(X - pB, 2), g(X - pB, 2), g(kB), gv(B))),
                  num(rnd(B, 2), "Bij het wisselkantoor", eenh="", tol=0.01)],
                 ["%s − %s = %s, %s × %s = %s %s" % (g(X, 2), g(pB, 2), eu(X - pB), g(X - pB, 2), g(kB), gv(B), kort)]),
            deel("c", "Waar krijgt %s de meeste %s?" % (p.n, kort), [keuze("De meeste %s bij" % kort, ["de bank", "het wisselkantoor"], beter)],
                 ["Bank: %s %s. Wisselkantoor: %s %s." % (gv(A), kort, gv(B), kort)])],
            tekst="%s gaat naar %s en wil %s wisselen. De bank rekent %s provisie en een wisselkoers van €1 = %s %s. Een wisselkantoor rekent %s provisie en €1 = %s %s."
                  % (p.n, land, ek(X), eu(pA), g(kA), kort, eu(pB), g(kB), kort))


def provisie3(b):
    r = random.Random(3463)
    for p, (land, naam, kort, koersen) in zip(personen(34631, 6), r.sample(VALUTA, 6)):
        k = D(r.choice(koersen))
        X = heel(r, 300, 1000, 50)
        prov = D(r.choice(["3", "4", "5"]))
        kr = rnd((X - prov) * k, 2)
        terugkr = rnd(kr * D(r.choice(["0.2", "0.25", "0.3"])), 0)
        euro = rnd(terugkr / k, 2)
        netto = euro - prov
        b.reken("provisie", 3, "Heen en terug wisselen", [
            deel("a", "Bereken hoeveel %s %s krijgt. Rond af op 2 decimalen." % (kort, p.n),
                 [ber("%s wisselt %s. De bank houdt eerst %s provisie in. De wisselkoers is €1 = %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), eu(prov), g(k), kort, kort, p.hij),
                      "%s − %s = %s, %s × %s = %s" % (g(X), g(prov, 2), g(X - prov, 2), g(X - prov, 2), g(k), gv(kr))),
                  num(kr, kort.capitalize(), eenh="", tol=0.01)],
                 ["%s − %s = %s, %s × %s = %s %s" % (g(X, 2), g(prov, 2), eu(X - prov), g(X - prov, 2), g(k), gv(kr), kort)]),
            deel("b", "Na de reis heeft %s nog %s %s over. Die wisselt %s terug. De bank rekent eerst om naar euro's en houdt daarna %s provisie in. Bereken hoeveel euro %s terugkrijgt. Rond af op 2 decimalen." % (p.n, gv(terugkr), kort, p.hij, eu(prov), p.hij),
                 [ber("%s wisselt %s %s terug naar euro's. De wisselkoers is €1 = %s %s. Daarna gaat er %s provisie af. Bereken hoeveel euro %s krijgt." % (p.n, gv(terugkr), kort, g(k), kort, eu(prov), p.hij),
                      "%s : %s = %s, %s − %s = %s" % (gv(terugkr), g(k), g(euro, 2), g(euro, 2), g(prov, 2), g(netto, 2))),
                  num(netto, "Terug in euro", tol=0.01)],
                 ["Vreemd geld naar euro's: gedeeld door de wisselkoers. %s : %s = %s" % (gv(terugkr), g(k), eu(euro)), "Provisie eraf: %s − %s = %s" % (g(euro, 2), g(prov, 2), eu(netto))]),
            deel("c", "Hoeveel euro provisie heeft %s heen en terug samen betaald? Leg daarna uit waarom de bank aan provisie verdient." % p.n,
                 [num(2 * prov, "Totale provisie"),
                  dict(type="open", p=1, label="Uitleg", ph="Typ hier je antwoord",
                       v="Iemand wisselt geld om voor een reis en na de reis weer terug. Beide keren betaalt hij of zij %s provisie. Leg uit waarom de bank daaraan verdient." % eu(prov),
                       model="Provisie zijn de kosten die de bank rekent voor een dienst, zoals geld wisselen. Dat geld houdt de bank. Bij twee keer wisselen betaal je twee keer provisie.",
                       g=[dict(t="provisie zijn kosten voor een dienst (geld wisselen); dat geld houdt de bank", p=1)], h=[])],
                 ["2 × %s = %s" % (g(prov, 2), eu(2 * prov)), "Provisie zijn kosten voor een dienst, zoals geld wisselen. Daar verdient de bank aan."])],
            tekst="%s gaat naar %s. Daar betaal je met %s %s. Voor de reis wisselt %s %s. De bank houdt elke keer dat je wisselt %s provisie in. De wisselkoers is €1 = %s %s, heen en terug."
                  % (p.n, land, lw(naam), naam, p.hij, ek(X), eu(prov), g(k), kort))
