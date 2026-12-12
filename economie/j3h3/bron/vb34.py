# Vragenbank H3, paragraaf 3.4 Nog meer bankzaken? Onderwerpen: bank, beleggen, aandeel, valuta.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, eu, ek, pc, rnd, F_PCT, F_DEEL, F_NO
from vbhulp import personen, cent, heel

AANBOD = ["Aanbod van geld", "Vraag naar geld"]


def gv(x):
    """Vreemd geld: 118.500 of 20.137,50."""
    x = rnd(x, 2)
    return g(x, 0) if x == x.to_integral_value() else g(x, 2)


def vul(b):
    bank(b)
    beleggen(b)
    aandeel1(b)
    aandeel2(b)
    aandeel3(b)
    valuta1(b)
    valuta2(b)
    valuta3(b)


# ------------------------------------------------------------------ de bank: vraag en aanbod van geld, waar verdient de bank aan
def bank(b):
    b.mc("bank", 1, "Wat is het aanbod van geld?", "Geld dat spaarders op de bank zetten",
         ["Geld dat mensen bij de bank willen lenen", "Geld dat de bank aan winkels geeft", "Geld dat je in je portemonnee hebt"],
         "Spaarders bieden hun geld aan bij de bank. De bank mag het uitlenen.")
    b.mc("bank", 1, "Wie zorgt voor de vraag naar geld bij de bank?", "Een bedrijf dat geld leent voor een machine",
         ["Een spaarder die geld op de bank zet", "Een oma die geld vastzet op een deposito", "Een kind dat zakgeld in een spaarpot doet"],
         "Vraag naar geld: mensen en bedrijven die geld willen lenen.")
    b.indeel("bank", 1, "Vraag of aanbod?", "Kies bij elke situatie: aanbod van geld of vraag naar geld.", AANBOD, [
        ("Een garage leent €40.000 voor een nieuwe werkplaats.", 1),
        ("Zoë zet haar bijbaangeld op een spaarrekening.", 0),
        ("Een gezin leent geld voor een nieuwe auto.", 1),
        ("Opa zet €10.000 vast op een spaardeposito.", 0),
        ("Een webshop leent geld om meer voorraad te kopen.", 1),
        ("Hugo stort zijn verjaardagsgeld op zijn spaarrekening.", 0)],
        ["Spaarders bieden geld aan: aanbod van geld.", "Leners vragen geld: vraag naar geld."])

    b.gf("bank", 2, [("De rente voor leners is meestal hoger dan de rente voor spaarders.", True),
                     ("De bank verdient alleen aan rente.", False),
                     ("Als je geld wisselt, rekent de bank vaak provisie.", True),
                     ("Het geld van spaarders mag de bank uitlenen.", True)],
         ["De bank verdient aan het verschil in rente, aan provisie (bijvoorbeeld bij geld wisselen) en aan extra diensten zoals beleggen."])
    b.mc("bank", 2, "Kim wisselt bij de bank €300 om naar Britse ponden. Zij leent niets en spaart niets. Waaraan verdient de bank bij Kim?",
         "Aan de provisie die Kim betaalt",
         ["Aan de rente op een lening van Kim", "Aan het dividend dat Kim krijgt", "Aan de spaarrente die Kim krijgt"],
         "Een bank verdient aan rente op leningen, aan provisie en aan extra diensten. Bij het wisselen van geld rekent de bank provisie. Kim leent niets, dus rente speelt hier geen rol.")
    r = random.Random(361)
    r_extra, gezien = random.Random(3619), set()  # geen twee vragen met hetzelfde spaarbedrag (bank-2-03 en -05 waren bijna gelijk)
    for p in personen(3611, 3):
        S = heel(r, 10000, 50000, 5000)
        ps, pl = D(r.choice(["1", "1.5", "2"])), D(r.choice(["6", "7", "8"]))
        while S in gezien:
            S = heel(r_extra, 10000, 50000, 5000)
        gezien.add(S)
        a, v = S * ps / 100, S * pl / 100
        b.reken("bank", 2, "De bank in het midden", [
            deel("a", "Bereken hoeveel rente de bank per jaar aan de spaarders betaalt.",
                 [form(F_PCT + ", of (rentepercentage : 100) × bedrag", "Je berekent hoeveel euro rente er hoort bij een rentepercentage."),
                  ber("Spaarders zetten %s op de bank en krijgen %s rente per jaar. Bereken hoeveel rente de bank per jaar betaalt." % (ek(S), pc(ps)),
                      "(%s : 100) × %s = %s" % (g(ps), g(S), g(a, 2))),
                  num(a, "Rente aan spaarders")],
                 ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(ps), g(S), eu(a))]),
            deel("b", "Bereken hoeveel rente de bank per jaar van de lener krijgt.",
                 [ber("De bank leent %s uit tegen %s rente per jaar. Bereken hoeveel rente de lener per jaar betaalt." % (ek(S), pc(pl)),
                      "(%s : 100) × %s = %s" % (g(pl), g(S), g(v, 2))),
                  num(v, "Rente van de lener")],
                 ["(%s : 100) × %s = %s" % (g(pl), g(S), eu(v))]),
            deel("c", "Hoeveel verdient de bank per jaar aan dit geld?", [num(v - a, "De bank verdient")],
                 ["%s − %s = %s" % (g(v, 2), g(a, 2), eu(v - a))])],
            tekst="Spaarders zetten samen %s op de bank. De spaarders krijgen %s rente per jaar. De bank leent dit geld uit aan %s tegen %s rente per jaar."
                  % (ek(S), pc(ps), r.choice(["een bakkerij", "een garage", "een bouwbedrijf"]), pc(pl)))

    b.uitleg("bank", 3, "Hoe verdient de bank?",
             "Leg uit hoe de bank geld verdient aan het geld van spaarders. Gebruik de percentages 2% en 8%. Noem daarna nog één andere manier waarop een bank geld verdient.",
             "Uitleg en nog een manier",
             "De bank leent het geld van spaarders uit tegen 8% en geeft spaarders 2%. Het verschil van 6% is voor de bank. "
             "Een andere manier: provisie bij het wisselen van vreemd geld, of extra diensten zoals beleggen.",
             ["de bank leent spaargeld uit tegen 8% en betaalt spaarders 2%: het verschil is voor de bank",
              "nog een manier: provisie (bijvoorbeeld bij geld wisselen) of extra diensten zoals beleggen"],
             tekst="Een bank geeft 2% rente aan spaarders. Leners betalen de bank 8% rente.")
    b.gf("bank", 3, [("Ella spaart €5.000 tegen 1% rente. De bank leent dat geld uit tegen 7%. De bank verdient daar €300 per jaar aan.", True),
                     ("De bank geeft spaarders meer rente. De leenrente blijft gelijk. Dan verdient de bank meer.", False),
                     ("Jan wisselt €200. De bank rekent €4 provisie. Jan krijgt dan vreemd geld voor €196.", True),
                     ("Een bank verdient niets als iemand vreemd geld wisselt.", False)],
         ["Ella: de bank krijgt (7 : 100) × 5.000 = €350 en betaalt (1 : 100) × 5.000 = €50. Verschil: €300.",
          "Hogere spaarrente bij gelijke leenrente: het verschil wordt kleiner, de bank verdient minder.", "Bij wisselen verdient de bank aan provisie."])
    for p in personen(3621, 3):
        S = heel(r, 3000, 12000, 500)
        ps, pl = D(r.choice(["0.5", "1", "1.5"])), D(r.choice(["5.5", "6", "6.5", "7"]))
        a, v = S * ps / 100, S * pl / 100
        b.reken("bank", 3, "Het spaargeld van %s" % p.n, [
            deel("a", "Bereken hoeveel rente %s per jaar krijgt." % p.n,
                 [ber("%s zet %s op de bank tegen %s rente per jaar. Bereken de rente per jaar." % (p.n, ek(S), pc(ps)),
                      "(%s : 100) × %s = %s" % (g(ps), g(S), g(a, 2))), num(a, "Rente voor %s" % p.n)],
                 ["(%s : 100) × %s = %s" % (g(ps), g(S), eu(a))]),
            deel("b", "Bereken hoeveel de bank per jaar verdient aan het geld van %s." % p.n,
                 [ber("De bank leent %s uit tegen %s rente per jaar en betaalt de spaarder %s. Bereken hoeveel de bank per jaar verdient." % (ek(S), pc(pl), eu(a)),
                      "(%s : 100) × %s = %s, %s − %s = %s" % (g(pl), g(S), g(v, 2), g(v, 2), g(a, 2), g(v - a, 2))),
                  num(v - a, "De bank verdient")],
                 ["De lener betaalt (%s : 100) × %s = %s" % (g(pl), g(S), eu(v)), "%s − %s = %s" % (g(v, 2), g(a, 2), eu(v - a))]),
            deel("c", "Hoeveel procent van het spaargeld verdient de bank per jaar?",
                 [num(pl - ps, "De bank verdient", eenh="%", tol=0.05)],
                 ["%s − %s = %s (ook goed: (%s : %s) × 100 = %s)" % (pc(pl), pc(ps), pc(pl - ps), g(v - a, 2), g(S), pc(pl - ps))])],
            tekst="%s zet %s op een spaarrekening. %s krijgt %s rente per jaar. De bank leent het geld van %s uit tegen %s rente per jaar."
                  % (p.n, ek(S), p.Hij, pc(ps), p.n, pc(pl)))


# ------------------------------------------------------------------ beleggen, aandelen en dividend
def beleggen(b):
    b.mc("beleggen", 1, "Wat is een aandeel?", "Een stukje van een bedrijf", ["Een lening aan de bank", "Een deel van je spaargeld", "Een soort vreemd geld"],
         "Met een aandeel ben je voor een klein deel eigenaar van een bedrijf.")
    b.mc("beleggen", 1, "Wat is beleggen?", "Geld steken in iets wat meer waard kan worden",
         ["Geld lenen bij de bank om een huis te kopen", "Geld wisselen voor een vakantie in Amerika", "Geld van je betaalrekening naar je spaarrekening zetten"],
         "Bij beleggen steek je geld in iets waarvan je verwacht dat het meer waard wordt, zoals aandelen of een huis.")
    b.gf("beleggen", 1, [("Als je een aandeel koopt, word je voor een klein deel eigenaar van een bedrijf.", True),
                         ("De koers van een aandeel blijft altijd gelijk.", False),
                         ("Dividend is een deel van de winst van een bedrijf.", True),
                         ("Bij beleggen weet je vooraf precies hoeveel je verdient.", False)],
         ["De koers van een aandeel kan stijgen en dalen.", "Bij beleggen loop je risico: je weet niet vooraf wat het oplevert."])

    b.indeel("beleggen", 2, "Sparen of beleggen?", "Kies bij elke situatie: sparen of beleggen.", ["Sparen", "Beleggen"], [
        ("Rosa koopt 20 aandelen van een sportmerk.", 1),
        ("Emre zet €2.000 op een spaarrekening.", 0),
        ("Daan koopt een oude sportauto, omdat die later meer waard wordt.", 1),
        ("Zara zet haar geld 3 jaar vast op een spaardeposito.", 0),
        ("Iemand koopt een appartement om het later duurder te verkopen.", 1),
        ("Wout laat zijn geld op de bank staan voor een vaste rente.", 0)],
        ["Sparen: je geld staat veilig op de bank en je krijgt rente.", "Beleggen: je koopt iets wat meer waard kan worden, zoals aandelen, een huis of een sportauto."])
    b.mc("beleggen", 2, "Waarom is sparen veiliger dan beleggen?", "Een aandeel kan minder waard worden, spaargeld niet",
         ["Een spaarrekening levert meer op dan aandelen", "Bij sparen krijg je elk jaar ook dividend van de bank", "Aandelen kun je pas na een paar jaar verkopen"],
         "De koers van een aandeel kan stijgen en dalen. Daalt de koers, dan is je inleg minder waard. Het geld op je spaarrekening blijft staan, en je krijgt er rente over.")
    b.mc("beleggen", 2, "Een bedrijf keert €9.000 van de winst uit als dividend. Er zijn 600 aandelen. Hoeveel dividend is dat per aandeel?",
         "€15", ["€150", "€1,50", "€8.400"], "Dividend per aandeel: 9.000 : 600 = €15.")

    b.uitleg("beleggen", 3, "Verlies en dividend",
             "Wat gebeurt er waarschijnlijk met het dividend? Leg uit waarom.", "Dividend, met uitleg",
             "Het bedrijf keert dit jaar waarschijnlijk geen dividend uit. Dividend is een deel van de winst, en er is geen winst.",
             ["geen (of minder) dividend", "uitleg: dividend is een deel van de winst, en het bedrijf maakt verlies"],
             tekst="Mats heeft aandelen van een fietsenfabriek. De fabriek maakt dit jaar geen winst, maar verlies.")
    b.uitleg("beleggen", 3, "Advies voor opa",
             "Geef opa advies: sparen of beleggen? Leg uit waarom. Noem het risico van aandelen en wanneer opa het geld nodig heeft.", "Advies, met uitleg",
             "Sparen. Opa heeft het geld al over een jaar nodig. Aandelen kunnen in die tijd dalen. Dan heeft hij minder geld voor de auto. Spaargeld is veilig.",
             ["advies: sparen", "uitleg: aandelen kunnen dalen, en opa heeft het geld al over een jaar nodig (spaargeld is veilig)"],
             tekst="Opa heeft €8.000. Over een jaar wil hij met dit geld een nieuwe auto kopen. De buurman zegt: “Koop aandelen, dan wordt je geld meer.”")
    r = random.Random(371)
    for p in personen(3711, 3):
        n_aand = r.choice([10000, 12000, 15000, 20000, 25000])
        dpa = D(r.choice(["1.5", "2", "2.5", "3", "0.8", "1.2"]))
        tot = n_aand * dpa
        heeft = r.choice([30, 40, 50, 75, 120])
        b.reken("beleggen", 3, "Dividend voor %s" % p.n, [
            deel("a", "Bereken hoeveel dividend het bedrijf per aandeel uitkeert.",
                 [ber("Een bedrijf keert %s winst uit als dividend. Er zijn %s aandelen. Bereken het dividend per aandeel." % (ek(tot), g(n_aand)),
                      "%s : %s = %s" % (g(tot), g(n_aand), g(dpa, 2))), num(dpa, "Dividend per aandeel")],
                 ["%s : %s = %s per aandeel" % (g(tot), g(n_aand), eu(dpa))]),
            deel("b", "Hoeveel dividend krijgt %s in totaal?" % p.n,
                 [num(dpa * heeft, "Dividend voor %s" % p.n)], ["%d × %s = %s" % (heeft, g(dpa, 2), eu(dpa * heeft))])],
            tekst="Een bedrijf heeft %s aandelen. Het bedrijf keert %s van de winst uit aan de aandeelhouders. %s heeft %d aandelen van dit bedrijf."
                  % (g(n_aand), ek(tot), p.n, heeft))


# ------------------------------------------------------------------ winst op aandelen
MERKEN = ["een sportmerk", "een fietsenfabriek", "een gamebedrijf", "een supermarktketen", "een vliegtuigmaker", "een chipfabriek", "een zuivelfabriek", "een speelgoedmaker"]


def aandeel1(b):
    r = random.Random(381)
    for p in personen(3811, 8):
        n = r.choice([5, 8, 10, 12, 15, 20, 25])
        a = heel(r, 8, 40)
        v = a + heel(r, 2, 9)
        b.reken("aandeel", 1, "Aandelen van %s" % p.n, [
            deel("a", "Hoeveel betaalt %s voor de aandelen? Dat bedrag heet de inleg." % p.n,
                 [ber("%s koopt %d aandelen voor %s per aandeel. Bereken hoeveel %s betaalt." % (p.n, n, ek(a), p.hij), "%d × %s = %s" % (n, g(a), g(n * a))),
                  num(n * a, "Inleg")],
                 ["%d × %s = %s" % (n, g(a, 2), eu(n * a))]),
            deel("b", "Bereken de winst van %s." % p.n,
                 [ber("%s koopt %d aandelen voor %s per aandeel en verkoopt ze voor %s per aandeel. Bereken de winst." % (p.n, n, ek(a), ek(v)),
                      "(%s − %s) × %d = %s" % (g(v), g(a), n, g((v - a) * n))),
                  num((v - a) * n, "Winst")],
                 ["(verkoopprijs − aankoopprijs) × aantal aandelen", "(%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, eu((v - a) * n))])],
            tekst="%s koopt %d aandelen van %s voor %s per aandeel. Later verkoopt %s ze voor %s per aandeel." % (p.n, n, r.choice(MERKEN), ek(a), p.hij, ek(v)))


def aandeel2(b):
    r = random.Random(382)
    for i, p in enumerate(personen(3821, 8)):
        verlies = i in (3, 6)
        n = r.choice([16, 24, 30, 36, 40, 45, 60])
        a = cent(r, 12, 48, 5)
        d = cent(r, 1, 6, 5)
        v = a - d if verlies else a + d
        w = (v - a) * n
        P = rnd(abs(w) / (a * n) * 100, 1)
        woord = "verlies" if verlies else "winst"
        b.reken("aandeel", 2, "%s belegt" % p.n, [
            deel("a", "Bereken %s %s in euro's." % ("het verlies van" if verlies else "de winst van", p.n),
                 [ber("%s koopt %d aandelen voor %s per aandeel en verkoopt ze voor %s per aandeel. Bereken %s in euro's." % (p.n, n, eu(a), eu(v), "het verlies" if verlies else "de winst"),
                      "(%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, g(w, 2))),
                  num(abs(w), woord.capitalize(), abs_=verlies)],
                 ["(verkoopprijs − aankoopprijs) × aantal aandelen", "(%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, eu(w))]
                 + (["Een negatieve uitkomst is verlies: %s." % eu(abs(w))] if verlies else [])),
            deel("b", "Bereken hoeveel procent %s dat is van de inleg: het bedrag dat %s voor de aandelen betaalde. Rond af op 1 decimaal." % (woord, p.n),
                 [form("%s, of %s" % (F_DEEL, F_NO), "Je berekent hoeveel procent %s iemand maakt op het geld dat hij of zij heeft ingelegd." % woord),
                  ber("%s legt %d × %s = %s in en maakt %s %s. Bereken hoeveel procent %s dat is van de inleg." % (p.n, n, eu(a), eu(a * n), eu(abs(w)), woord, woord),
                      "(%s : %s) × 100 = %s (ook goed: (%s − %s) : %s × 100)" % (g(abs(w), 2), g(a * n, 2), g(P, 1), g(v, 2), g(a, 2), g(a, 2))),
                  num(P, "%s in procenten" % woord.capitalize(), eenh="%", tol=0.05, abs_=True)],
                 ["Inleg: %d × %s = %s" % (n, g(a, 2), eu(a * n)), "(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(abs(w), 2), g(a * n, 2), pc(P, 1))])],
            tekst="%s koopt %d aandelen van %s voor %s per aandeel. Een jaar later verkoopt %s ze voor %s per aandeel." % (p.n, n, r.choice(MERKEN), eu(a), p.hij, eu(v)))


def aandeel3(b):
    r = random.Random(383)
    for p in personen(3831, 6):
        while True:  # geen uitkomst van (bijna) €0 en geen gelijkspel tussen aandelen en sparen
            n = r.choice([40, 50, 60, 80, 100])
            a = cent(r, 15, 35, 10)
            v = a + cent(r, -2, 4, 10)
            dv = cent(r, 0.4, 1.5, 5)
            inleg = a * n
            opbr = (v - a) * n + dv * n
            sp = D(r.choice(["2", "2.5", "3"]))
            rente = rnd(inleg * sp / 100, 2)
            if abs(opbr) >= 5 and abs(opbr - rente) >= 5:
                break
        beter = 0 if opbr > rente else 1
        b.reken("aandeel", 3, "Aandelen of sparen?", [
            deel("a", "Bereken wat de aandelen in totaal opleveren voor %s. Neem de winst of het verlies bij de verkoop, plus het dividend. Vul het bedrag in zonder minteken. Kies daarna: winst of verlies." % p.n,
                 [ber("%s koopt %d aandelen voor %s per aandeel en verkoopt ze na een jaar voor %s per aandeel. %s krijgt %s dividend per aandeel. Bereken wat de aandelen in totaal opleveren."
                      % (p.n, n, eu(a), eu(v), p.Hij, eu(dv)),
                      "(%s − %s) × %d = %s, %d × %s = %s, samen %s" % (g(v, 2), g(a, 2), n, g((v - a) * n, 2), n, g(dv, 2), g(dv * n, 2), g(opbr, 2))),
                  num(abs(opbr), "Bedrag", abs_=True), keuze("Samen is het", ["winst", "verlies"], 0 if opbr > 0 else 1)],
                 ["Bij de verkoop: (%s − %s) × %d = %s" % (g(v, 2), g(a, 2), n, eu((v - a) * n)), "Dividend: %d × %s = %s" % (n, g(dv, 2), eu(dv * n)), "Samen: %s. Dat is %s." % (eu(opbr), "winst" if opbr > 0 else "verlies")]),
            deel("b", "Bereken hoeveel rente %s had gekregen als %s de inleg een jaar op de spaarrekening had gezet. De inleg is het bedrag dat %s voor de aandelen betaalde." % (p.n, p.hij, p.hij),
                 [ber("%s legt %s in. Op een spaarrekening krijgt %s %s rente per jaar. Bereken de rente na een jaar." % (p.n, eu(inleg), p.hij, pc(sp)),
                      "%d × %s = %s, (%s : 100) × %s = %s" % (n, g(a, 2), g(inleg, 2), g(sp), g(inleg, 2), g(rente, 2))),
                  num(rente, "Rente bij sparen")],
                 ["Inleg: %d × %s = %s" % (n, g(a, 2), eu(inleg)), "(%s : 100) × %s = %s" % (g(sp), g(inleg, 2), eu(rente))]),
            deel("c", "Wat leverde het meeste op: de aandelen of sparen? Hoeveel euro is het verschil?",
                 [keuze("Het meeste leverde op", ["de aandelen", "sparen"], beter), num(abs(opbr - rente), "Verschil")],
                 [("%s + %s = %s" % (g(rente, 2), g(-opbr, 2), eu(abs(opbr - rente)))) if opbr < 0 else ("%s − %s = %s" % (g(max(opbr, rente), 2), g(min(opbr, rente), 2), eu(abs(opbr - rente))))])],
            tekst="%s koopt %d aandelen van %s voor %s per aandeel. In dat jaar krijgt %s %s dividend per aandeel. Na een jaar verkoopt %s de aandelen voor %s per aandeel. %s had het geld ook op een spaarrekening kunnen zetten, tegen %s rente per jaar."
                  % (p.n, n, r.choice(MERKEN), eu(a), p.hij, eu(dv), p.hij, eu(v), p.Hij, pc(sp)))


# ------------------------------------------------------------------ vreemde valuta en wisselkoersen
VALUTA = [("Amerika", "Amerikaanse dollar", "dollar", ["1.08", "1.12", "1.15", "1.17"]),
          ("Engeland", "Britse pond", "pond", ["0.84", "0.86", "0.87", "0.88"]),
          ("Zwitserland", "Zwitserse frank", "frank", ["0.93", "0.94", "0.96"]),
          ("Denemarken", "Deense kroon", "Deense kronen", ["7.45", "7.46"]),
          ("Polen", "Poolse zloty", "zloty", ["4.24", "4.27", "4.31"]),
          ("Turkije", "Turkse lira", "lira", ["45", "47", "48.5"]),
          ("Noorwegen", "Noorse kroon", "Noorse kronen", ["11.62", "11.75", "11.84"]),
          ("Zweden", "Zweedse kroon", "Zweedse kronen", ["10.95", "11.08", "11.21"]),
          ("Tsjechië", "Tsjechische kroon", "Tsjechische kronen", ["24.6", "25.1"]),
          ("Hongarije", "Hongaarse forint", "forint", ["388", "395", "402"])]


def lw(naam):
    return "het" if naam.endswith("pond") else "de"


def valuta1(b):
    r = random.Random(391)
    for p, (land, naam, kort, koersen) in zip(personen(3911, 8), r.sample(VALUTA, 8)):
        k = D(r.choice(koersen))
        X, Y = heel(r, 100, 600, 50), heel(r, 20, 90, 10)
        b.reken("valuta", 1, "Op reis naar %s" % land, [
            deel("a", "Bereken hoeveel %s %s krijgt voor %s." % (kort, p.n, ek(X)),
                 [ber("%s wisselt %s. Voor €1 krijgt %s %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), p.hij, g(k), kort, kort, p.hij),
                      "%s × %s = %s" % (g(X), g(k), gv(X * k))), num(X * k, kort.capitalize(), eenh="")],
                 ["Euro's naar vreemd geld: keer de wisselkoers.", "%s × %s = %s %s" % (g(X), g(k), gv(X * k), kort)]),
            deel("b", "Later wisselt %s nog %s. Hoeveel %s krijgt %s daarvoor?" % (p.n, ek(Y), kort, p.hij), [num(Y * k, kort.capitalize(), eenh="")],
                 ["%s × %s = %s %s" % (g(Y), g(k), gv(Y * k), kort)])],
            tekst="%s gaat naar %s. Daar betaal je met %s %s. De bank gebruikt deze wisselkoers: €1 = %s %s." % (p.n, land, lw(naam), naam, g(k), kort))


def valuta2(b):
    r = random.Random(392)
    for p, (land, naam, kort, koersen) in zip(personen(3921, 8), r.sample(VALUTA, 8)):
        k = D(r.choice(koersen))
        X = heel(r, 150, 800, 50)
        rest = rnd(X * k * D(r.choice(["0.08", "0.12", "0.15", "0.2"])), 0)
        terug = rnd(rest / k, 2)
        b.reken("valuta", 2, "%s wisselt terug" % p.n, [
            deel("a", "%s wisselt %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), kort, p.hij),
                 [ber("%s wisselt %s. Voor €1 krijgt %s %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), p.hij, g(k), kort, kort, p.hij),
                      "%s × %s = %s" % (g(X), g(k), gv(X * k))), num(X * k, kort.capitalize(), eenh="")],
                 ["%s × %s = %s %s" % (g(X), g(k), gv(X * k), kort)]),
            deel("b", "Na de reis heeft %s nog %s %s over. Bereken hoeveel euro %s terugkrijgt. Rond af op 2 decimalen." % (p.n, g(rest), kort, p.hij),
                 [ber("%s heeft nog %s %s. De wisselkoers is €1 = %s %s. Bereken hoeveel euro %s terugkrijgt." % (p.n, g(rest), kort, g(k), kort, p.hij),
                      "%s : %s = %s" % (g(rest), g(k), g(terug, 2))), num(terug, "Terug in euro")],
                 ["Vreemd geld naar euro's: gedeeld door de wisselkoers.", "%s : %s = %s" % (g(rest), g(k), eu(terug))])],
            tekst="%s gaat naar %s. Daar betaal je met %s %s. De bank gebruikt deze wisselkoers: €1 = %s %s. Bij het terugwisselen is de wisselkoers hetzelfde." % (p.n, land, lw(naam), naam, g(k), kort))


def valuta3(b):
    r = random.Random(393)
    lijst = r.sample(VALUTA, 8)
    ps = personen(3931, 8)
    # soort 1: provisie, uitgeven en terugwisselen
    for p, (land, naam, kort, koersen) in zip(ps[:4], lijst[:4]):
        k = D(r.choice(koersen))
        X = heel(r, 300, 900, 50)
        prov = D(r.choice(["2.5", "3", "4", "5"]))
        kr = (X - prov) * k
        uit = rnd(kr * D(r.choice(["0.7", "0.8", "0.85"])), 0)
        rest = kr - uit
        terug = rnd(rest / k, 2)
        b.reken("valuta", 3, "Wisselen met provisie", [
            deel("a", "Bereken hoeveel %s %s krijgt.%s" % (kort, p.n, "" if kr == rnd(kr, 2) else " Rond af op 2 decimalen."),
                 [ber("%s wisselt %s. De bank houdt eerst %s provisie in. Voor €1 krijgt %s %s %s. Bereken hoeveel %s %s krijgt." % (p.n, ek(X), eu(prov), p.hij, g(k), kort, kort, p.hij),
                      "%s − %s = %s, %s × %s = %s" % (g(X), g(prov, 2), g(X - prov, 2), g(X - prov, 2), g(k), gv(kr))),
                  num(rnd(kr, 2), kort.capitalize(), eenh="", tol=0.01)],
                 ["Eerst de provisie eraf: %s − %s = %s" % (g(X, 2), g(prov, 2), eu(X - prov)), "%s × %s = %s %s" % (g(X - prov, 2), g(k), gv(kr), kort)]),
            deel("b", "%s geeft %s %s uit. De rest wisselt %s terug, zonder provisie en tegen dezelfde wisselkoers. Bereken hoeveel euro %s terugkrijgt. Reken verder met je antwoord van vraag a. Rond af op 2 decimalen." % (p.n, g(uit), kort, p.hij, p.hij),
                 [ber("%s heeft %s %s en geeft er %s uit. De wisselkoers is €1 = %s %s. Bereken hoeveel euro %s terugkrijgt voor de rest." % (p.n, gv(kr), kort, g(uit), g(k), kort, p.hij),
                      "%s − %s = %s, %s : %s = %s" % (gv(kr), g(uit), gv(rest), gv(rest), g(k), g(terug, 2))),
                  num(terug, "Terug in euro", tol=0.01)],
                 ["Over: %s − %s = %s %s" % (gv(kr), g(uit), gv(rest), kort), "%s : %s = %s" % (gv(rest), g(k), eu(terug))])],
            tekst="%s gaat naar %s. Daar betaal je met %s %s. %s wisselt %s. De bank houdt eerst %s provisie in en wisselt de rest. De wisselkoers is €1 = %s %s."
                  % (p.n, land, lw(naam), naam, p.Hij, ek(X), eu(prov), g(k), kort))
    # soort 2: waar is het goedkoper?
    dingen = [("een spijkerjas", "de spijkerjas", "is", "kost", 70, 130), ("een koptelefoon", "de koptelefoon", "is", "kost", 60, 160),
              ("sneakers", "de sneakers", "zijn", "kosten", 80, 150), ("een skateboard", "het skateboard", "is", "kost", 55, 120)]
    for p, (land, naam, kort, koersen), (ding, het, ww, kst, lo, hi) in zip(ps[4:], lijst[4:], dingen):
        k = D(r.choice(koersen))
        while True:
            nl = cent(r, lo, hi, 5)
            ver = D(r.choice(["0.88", "0.92", "1.06", "1.1"]))
            buiten = rnd(nl * ver * k, 0)
            inE = rnd(buiten / k, 2)
            if abs(inE - nl) >= 2:
                break
        goedk = 0 if inE < nl else 1
        b.reken("valuta", 3, "Waar is het goedkoper?", [
            deel("a", "Reken de prijs in %s om naar euro's. Rond af op 2 decimalen." % land,
                 [ber("%s %s in %s %s %s. De wisselkoers is €1 = %s %s. Reken de prijs om naar euro's." % (het.capitalize(), kst, land, g(buiten), kort, g(k), kort),
                      "%s : %s = %s" % (g(buiten), g(k), g(inE, 2))), num(inE, "Prijs in euro")],
                 ["%s : %s = %s" % (g(buiten), g(k), eu(inE))]),
            deel("b", "Waar %s %s goedkoper? Hoeveel euro is het verschil? Reken met je antwoord van vraag a." % (ww, het),
                 [keuze("Goedkoper in", [land, "Nederland"], goedk), num(abs(inE - nl), "Verschil")],
                 ["%s − %s = %s" % (g(max(inE, nl), 2), g(min(inE, nl), 2), eu(abs(inE - nl))), "Goedkoper in %s." % (land if goedk == 0 else "Nederland")])],
            tekst="%s ziet in %s %s voor %s %s. In Nederland kost hetzelfde product %s. De wisselkoers is €1 = %s %s." % (p.n, land, ding, g(buiten), kort, eu(nl), g(k), kort))
