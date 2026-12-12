# Vragenbank H3, paragraaf 3.1 Hoe betaal je? Onderwerpen: ruil, functies, soorten, saldo.
import random
from vragenbank import num, keuze, deel, g, eu, ek
from vbhulp import personen, cent

FUNCTIES = ["Ruilmiddel", "Rekenmiddel", "Spaarmiddel"]
SOORTEN = ["Chartaal geld", "Giraal geld", "Geen van beide"]
RUIL = ["Directe ruil", "Indirecte ruil"]
SALDO = ["Creditsaldo", "Debetsaldo"]


def vul(b):
    ruil(b)
    functies(b)
    soorten(b)
    saldo1(b)
    saldo2(b)
    saldo3(b)


# ------------------------------------------------------------------ directe en indirecte ruil
def ruil(b):
    b.mc("ruil", 1, "Wat is directe ruil?", "Ruilen zonder geld, product tegen product",
         ["Betalen met munten en bankbiljetten", "Een product kopen en met je pinpas betalen", "Geld overmaken naar de rekening van een ander"],
         "Bij directe ruil gebruik je geen geld. Je ruilt een product tegen een product.")
    b.mc("ruil", 1, "Bilal koopt een broodje in de kantine. Hij betaalt €2,50. Welke ruil is dit?", "Indirecte ruil: een product voor geld",
         ["Directe ruil: een product voor geld", "Directe ruil: een product voor een product", "Indirecte ruil: een product voor een product"],
         "Bilal ruilt geld voor een broodje. Er zit geld tussen: indirecte ruil.")
    b.gf("ruil", 1, [("Twee mensen ruilen spullen zonder geld. Dat is directe ruil.", True),
                     ("Je koopt een spel en betaalt met je pinpas. Dat is directe ruil.", False),
                     ("Een product ruilen voor geld is indirecte ruil.", True),
                     ("Bij indirecte ruil gebruik je geen geld.", False)],
         ["Directe ruil: product tegen product, zonder geld.", "Indirecte ruil: je ruilt een product of dienst voor geld. Ook betalen met je pinpas is indirecte ruil."])

    b.mc("ruil", 2, "Welke situatie is indirecte ruil?", "Je krijgt €10 voor het uitlaten van de hond van de buren",
         ["Je ruilt een spelletje met je neef tegen een ander spelletje", "Je helpt je buurman verhuizen en hij repareert je fiets",
          "Je geeft je vriend een voetbal en krijgt zijn pet"],
         "Bij indirecte ruil krijg je geld voor een product of een dienst. De hond uitlaten is een dienst, je krijgt er geld voor.")
    b.mc("ruil", 2, "Anouk ruilt haar spelcomputer tegen de fiets van Cas. Allebei zijn ze ongeveer €50 waard. Ze betalen elkaar niets. Wat voor ruil is dit?",
         "Directe ruil, want er gaat geen geld heen en weer",
         ["Indirecte ruil, want de spullen zijn allebei €50 waard", "Indirecte ruil, want ze ruilen twee producten", "Geen ruil, want ze betalen elkaar niets"],
         "Anouk en Cas ruilen een product tegen een product, zonder geld. Dat is directe ruil. Dat de spullen €50 waard zijn, maakt niet uit: er wordt niet betaald.")
    b.indeel("ruil", 2, "Directe of indirecte ruil?", "Kies bij elke situatie: directe ruil of indirecte ruil.", RUIL, [
        ("Stijn verkoopt zijn oude skateboard voor €25.", 1),
        ("Twee vriendinnen ruilen een spijkerbroek tegen een trui.", 0),
        ("Je betaalt de kapper €18 voor het knippen.", 1),
        ("Een boer geeft de bakker een doos eieren. Daarvoor krijgt hij twee broden.", 0),
        ("Jade past op de kinderen van de buren en krijgt €12.", 1),
        ("Twee klasgenoten ruilen voetbalplaatjes.", 0)],
        ["Zonder geld: directe ruil.", "Een product of dienst voor geld: indirecte ruil."])

    b.uitleg("ruil", 3, "Een ruil in twee stappen",
             "Welke ruil is directe ruil en welke is indirecte ruil? Leg bij allebei uit waarom.", "Twee ruilen, met uitleg",
             "De ruil tussen Elif en Wout is directe ruil: zij ruilen een product tegen een product, zonder geld. "
             "De verkoop van Wout aan zijn neef is indirecte ruil: Wout ruilt de telefoon voor geld.",
             ["Elif en Wout: directe ruil, want ze ruilen product tegen product zonder geld",
              "Wout en zijn neef: indirecte ruil, want de telefoon wordt geruild voor geld"],
             tekst="Elif ruilt haar oude telefoon met Wout tegen zijn sneakers. Een week later verkoopt Wout de telefoon voor €80 aan zijn neef.")
    b.mc("ruil", 3, "Youssef repareert de fiets van zijn buurvrouw. Zij betaalt hem €15. Met dat geld koopt Youssef een pizza. Hoe vaak is er hier sprake van indirecte ruil?",
         "Twee keer: de fiets maken en de pizza kopen",
         ["Eén keer: alleen het kopen van de pizza", "Eén keer: alleen het maken van de fiets", "Drie keer: fiets maken, betalen en pizza kopen"],
         "Youssef ruilt een dienst (de fiets maken) voor geld. Daarna ruilt hij geld voor een product (de pizza). Twee keer zit er geld tussen.")
    b.indeel("ruil", 3, "Ruilen op de markt", "Kies bij elke ruil: directe ruil of indirecte ruil.", RUIL, [
        ("Hira geeft de groenteboer een tas zelfgebakken koekjes en krijgt een kilo appels.", 0),
        ("De groenteboer verkoopt de koekjes aan een klant voor €4.", 1),
        ("Hira koopt met haar eigen geld een bos bloemen voor €4.", 1),
        ("De bloemenman ruilt een bos tulpen tegen een zak kaas van de kaasboer.", 0),
        ("De kaasboer betaalt de marktmeester €30 voor zijn plek.", 1)],
        ["Product tegen product, zonder geld: directe ruil.", "Zit er geld tussen, dan is het indirecte ruil."],
        tekst="Op de markt wordt veel geruild. Lees elke situatie goed: gaat er geld heen en weer, of niet?",
        waarom=("Leg uit waarom de ruil tussen Hira en de groenteboer directe ruil is, en de verkoop van de koekjes aan de klant indirecte ruil.", "Twee ruilen, met uitleg",
                "Hira en de groenteboer ruilen koekjes tegen appels, zonder geld: directe ruil. De groenteboer verkoopt de koekjes voor €4: daar zit geld tussen, dus indirecte ruil.",
                ["Hira en de groenteboer: product tegen product, zonder geld, dus directe ruil",
                 "de verkoop aan de klant: de koekjes worden geruild voor geld, dus indirecte ruil"]))


# ------------------------------------------------------------------ de drie geldfuncties
def functies(b):
    b.mc("functies", 1, "Je vergelijkt in de supermarkt de prijzen van twee pakken hagelslag. Welke geldfunctie gebruik je?",
         "Rekenmiddel", ["Ruilmiddel", "Spaarmiddel", "Leenmiddel"],
         "Prijzen vergelijken is de waarde van iets in geld uitdrukken: geld als rekenmiddel.")
    b.mc("functies", 1, "Wat betekent: geld is een spaarmiddel?", "Je kunt geld bewaren om het later uit te geven",
         ["Je kunt met geld de waarde van iets uitdrukken", "Je kunt met geld betalen in een winkel", "Je kunt geld lenen bij een bank voor iets duurs"],
         "Spaarmiddel: je bewaart geld om het later te gebruiken.")
    b.indeel("functies", 1, "Welke geldfunctie?", "Kies bij elke situatie de juiste geldfunctie.", FUNCTIES, [
        ("Hugo betaalt €3,20 voor een tijdschrift.", 0),
        ("Isa zet elke week €5 opzij voor een nieuwe telefoon.", 2),
        ("Op de menukaart staat: friet €3,50.", 1),
        ("Teun legt zijn bijbaangeld weg voor de zomervakantie.", 2),
        ("Een tweedehands fiets is €180 waard.", 1),
        ("Dewi pint €25 bij de kapper.", 0)],
        ["Betalen: ruilmiddel.", "De waarde van iets in geld uitdrukken: rekenmiddel.", "Bewaren voor later: spaarmiddel."])

    b.indeel("functies", 2, "Geld in het dagelijks leven", "Kies bij elke situatie de juiste geldfunctie.", FUNCTIES, [
        ("Een makelaar zegt dat een huis €320.000 waard is.", 1),
        ("Floor legt haar zakgeld in een spaarpot voor een concertkaartje.", 2),
        ("Een webshop zet de prijzen van twee laptops naast elkaar.", 1),
        ("Opa geeft Jens €20. Jens koopt er een boek van.", 0),
        ("Een bedrijf zet winst opzij voor een nieuwe machine over drie jaar.", 2),
        ("Rayan betaalt de pizzabezorger met zijn telefoon.", 0)],
        ["Betalen: ruilmiddel.", "De waarde in geld uitdrukken of prijzen vergelijken: rekenmiddel.", "Bewaren voor later: spaarmiddel."])
    b.mc("functies", 2, "Bij welke situatie gebruik je geld als rekenmiddel?", "Je zegt dat je oude telefoon nog €90 waard is",
         ["Je betaalt de fietsenmaker voor een nieuwe band", "Je spaart elke maand €10 voor een nieuwe fiets", "Je pint €8 voor een fietsslot bij de winkel"],
         "Je drukt de waarde van de telefoon uit in geld. Dat is geld als rekenmiddel.")
    b.mc("functies", 2, "Een game kost €60. Selin rekent uit dat de game met 25% korting €45 kost. Welke geldfunctie gebruikt zij bij het uitrekenen?",
         "Rekenmiddel", ["Ruilmiddel", "Spaarmiddel", "Leenmiddel"],
         "Een korting uitrekenen is rekenen met de waarde in geld: rekenmiddel. Pas bij het betalen is geld een ruilmiddel.")

    b.uitleg("functies", 3, "Opzij in een la",
             "Klopt wat haar broer zegt? Leg uit welke geldfunctie Puck gebruikt en waarom.", "Klopt het? Met uitleg",
             "Nee, dat klopt niet. Puck betaalt nu niets met het geld, dus het is geen ruilmiddel. "
             "Zij gebruikt geld als spaarmiddel: zij bewaart het om het later uit te geven.",
             ["nee: het is geen ruilmiddel, want Puck betaalt er nu niet mee",
              "Puck gebruikt geld als spaarmiddel: zij bewaart het voor later"],
             tekst="Puck zet elke week €10 opzij in een la. Haar broer zegt: “Puck gebruikt geld nu als ruilmiddel.”")
    b.mc("functies", 3, "Pim ziet een game van €60 met 25% korting. Hij rekent uit dat hij €15 bespaart. Daarna spaart hij drie weken en koopt hij de game. Welke geldfuncties gebruikt Pim, in de goede volgorde?",
         "Rekenmiddel, dan spaarmiddel, dan ruilmiddel",
         ["Ruilmiddel, dan spaarmiddel, dan rekenmiddel", "Spaarmiddel, dan rekenmiddel, dan ruilmiddel", "Rekenmiddel, dan ruilmiddel, dan spaarmiddel"],
         "Eerst rekent hij (rekenmiddel), dan bewaart hij geld (spaarmiddel), dan betaalt hij (ruilmiddel).")
    b.indeel("functies", 3, "Ilias koopt een scooter", "Kies bij elk stukje uit het verhaal de juiste geldfunctie.", FUNCTIES, [
        ("Ilias zoekt op drie websites wat een scooter kost.", 1),
        ("Hij zet tien maanden lang elke maand €120 opzij.", 2),
        ("Hij ziet dat de scooter in de ene winkel €80 duurder is dan in de andere.", 1),
        ("Hij betaalt de scooter van €1.150 met zijn pinpas.", 0),
        ("De €50 die overblijft, houdt hij apart voor later.", 2),
        ("Hij betaalt een helm via de bank-app.", 0)],
        ["Prijzen zoeken en vergelijken: rekenmiddel.", "Geld opzij zetten voor later: spaarmiddel.", "Betalen: ruilmiddel."],
        tekst="Ilias wil een scooter. Hij zoekt uit wat die kost, spaart tien maanden en koopt hem dan. Lees elk stukje goed.",
        waarom=("Ilias zoekt op drie websites wat de scooter kost. Leg uit waarom hij geld dan als rekenmiddel gebruikt.", "Uitleg",
                "Hij drukt de waarde van de scooter uit in geld: de prijs in euro's. Zo kan hij de prijzen op de drie websites vergelijken.",
                ["hij drukt de waarde van de scooter uit in geld (de prijs)", "zo kan hij de prijzen met elkaar vergelijken"]))


# ------------------------------------------------------------------ chartaal en giraal geld
def soorten(b):
    b.mc("soorten", 1, "Wat is chartaal geld?", "Munten en bankbiljetten",
         ["Geld op je betaalrekening", "Geld op je spaarrekening", "Geld dat je bij de bank leent"],
         "Chartaal geld is contant geld: munten en bankbiljetten.")
    b.mc("soorten", 1, "Welke andere naam heeft een betaalrekening?", "Rekening-courant", ["Spaardeposito", "Spaarrekening", "Hypotheek"],
         "Een betaalrekening heet ook lopende rekening of rekening-courant.")
    b.indeel("soorten", 1, "Chartaal, giraal of geen van beide?", "Kies bij elk voorbeeld de juiste soort geld.", SOORTEN, [
        ("Een briefje van €10 in je jaszak", 0),
        ("Het saldo van je lopende rekening", 1),
        ("€300 op je spaarrekening", 2),
        ("Het wisselgeld in de kassa van de bakker", 0),
        ("Geld dat je overmaakt met de bank-app", 1),
        ("Een munt van 50 cent in je portemonnee", 0)],
        ["Chartaal geld: munten en bankbiljetten.", "Giraal geld: geld op een betaalrekening.", "Geld op een spaarrekening is geen giraal geld."])

    b.mc("soorten", 2, "Gijs neemt €40 op bij de pinautomaat. Wat gebeurt er met zijn geld?", "Giraal geld wordt chartaal geld",
         ["Chartaal geld wordt giraal geld", "Spaargeld wordt giraal geld", "Giraal geld wordt spaargeld"],
         "Het geld gaat van zijn betaalrekening (giraal) naar zijn portemonnee (chartaal).")
    b.mc("soorten", 2, "Welk bedrag is chartaal geld?", "De €35 in de portemonnee van Umut",
         ["De €35 op de betaalrekening van Umut", "De €35 die Umut met zijn telefoon betaalt", "De €35 op de spaarrekening van Umut"],
         "Chartaal geld is contant geld. Alleen het geld in de portemonnee is contant.")
    b.gf("soorten", 2, [("Als je pint, betaal je met giraal geld.", True),
                        ("Een lopende rekening is een andere naam voor een spaarrekening.", False),
                        ("Geld op je spaarrekening is giraal geld.", False),
                        ("Als je met je telefoon betaalt, gebruik je giraal geld.", True)],
         ["Een lopende rekening is een betaalrekening.", "Pinnen en betalen met je telefoon: je betaalt met giraal geld van je betaalrekening.",
          "Geld op een spaarrekening is geen giraal geld."])

    r = random.Random(313)
    for p in personen(3131, 4):
        contant = cent(r, 15, 45, 5)
        rek = cent(r, 150, 400, 500)
        op = r.choice((20, 30, 40, 50))
        uit = cent(r, 4, 15, 5)
        chart = contant + op - uit
        gir = rek - op
        b.reken("soorten", 3, "Pinnen en betalen", [
            deel("a", "Hoeveel chartaal geld heeft %s nu?" % p.n, [num(chart, "Chartaal geld")],
                 ["Contant: %s + %s − %s = %s" % (g(contant, 2), g(op, 2), g(uit, 2), eu(chart))]),
            deel("b", "Hoeveel giraal geld heeft %s nu?" % p.n, [num(gir, "Giraal geld")],
                 ["Op de betaalrekening: %s − %s = %s" % (g(rek, 2), g(op, 2), eu(gir))]),
            deel("c", "Heeft %s door het opnemen bij de pinautomaat meer, minder of evenveel geld in totaal?" % p.n,
                 [keuze("Door het opnemen heeft %s in totaal" % p.n, ["evenveel geld", "meer geld", "minder geld"], 0)],
                 ["Bij het opnemen wordt giraal geld chartaal geld. Het totaal blijft gelijk. Alleen het betalen bij de snackbar maakt het minder."])],
            tekst="%s heeft %s contant in %s portemonnee en %s op %s betaalrekening. %s neemt %s op bij de pinautomaat. Daarna betaalt %s %s contant bij de snackbar."
                  % (p.n, eu(contant), p.zijn, ek(rek), p.zijn, p.Hij, ek(op), p.hij, eu(uit)))
    b.uitleg("soorten", 3, "Pinnen met spaargeld?",
             "Waarom lukt het Vera niet om de fiets meteen te pinnen? Gebruik het begrip giraal geld. Wat moet zij eerst doen?", "Waarom niet, en wat moet zij doen?",
             "Geld op een spaarrekening is geen giraal geld. Daarmee kun je niet betalen. Vera moet eerst geld van haar spaarrekening naar haar betaalrekening overmaken.",
             ["met geld op een spaarrekening kun je niet betalen: het is geen giraal geld",
              "Vera moet het geld eerst overmaken naar haar betaalrekening"],
             tekst="Vera heeft €500 op haar spaarrekening en €20 op haar betaalrekening. Zij wil in een winkel een fiets van €400 pinnen.")
    b.gf("soorten", 3, [("Als je €50 opneemt bij de pinautomaat, wordt giraal geld chartaal geld.", True),
                        ("Als je contant geld op je betaalrekening stort, wordt chartaal geld giraal geld.", True),
                        ("Als iedereen alleen nog pint, is er meer chartaal geld nodig.", False),
                        ("Wie €30 opneemt en die €30 meteen weer stort, heeft daarna evenveel giraal geld als ervoor.", True),
                        ("Als je geld van je betaalrekening naar je spaarrekening zet, wordt het chartaal geld.", False)],
         ["Opnemen: giraal wordt chartaal. Storten: chartaal wordt giraal.", "Wie pint, gebruikt giraal geld. Dan is er minder chartaal geld nodig.",
          "Geld op een spaarrekening is geen chartaal en geen giraal geld."])


# ------------------------------------------------------------------ saldo (plus en min: geen veld voor de berekening)
AFN = ["Telefoonabonnement", "Sportschool", "Webshop", "Supermarkt", "Bioscoop", "Kleding", "Muziek-app", "Kapper", "Snackbar", "Busreis", "Concertkaartje"]
BIJN = ["Loon bijbaan", "Zakgeld", "Verkoop op Marktplaats", "Bijles gegeven", "Oppasgeld", "Terugbetaling webshop"]


def som(xs):
    return " + ".join(g(x, 2) for x in xs)


def saldo1(b):
    r = random.Random(311)
    for i, p in enumerate(personen(3111, 8)):
        neg = i in (2, 5, 7)
        while True:
            if neg:
                oud, bij, af = cent(r, 15, 70), cent(r, 20, 60), [cent(r, 25, 75) for _ in range(3)]
            else:
                oud, bij, af = cent(r, 120, 420), cent(r, 60, 220), [cent(r, 5, 80) for _ in range(3)]
            nieuw = oud + bij - sum(af)
            if (nieuw < -5) if neg else (nieuw > 5):
                break
        bn, afn = r.choice(BIJN), r.sample(AFN, 3)
        tabel = [["Omschrijving", "Bij", "Af"], [bn, eu(bij), ""]] + [[n, "", eu(x)] for n, x in zip(afn, af)]
        b.reken("saldo", 1, "Het saldo van %s" % p.n, [
            deel("a", "Bereken het totaal van alles wat eraf gaat (Af).", [num(sum(af), "Totaal af")], ["%s = %s" % (som(af), eu(sum(af)))]),
            deel("b", "Bereken het nieuwe saldo van %s. Is het saldo negatief? Vul het bedrag dan in zonder minteken." % p.n,
                 [num(abs(nieuw), "Nieuw saldo", abs_=True)],
                 ["Nieuw saldo = oud saldo + bij − af = %s + %s − %s = %s" % (g(oud, 2), g(bij, 2), g(sum(af), 2), eu(nieuw))]),
            deel("c", "Is het nieuwe saldo een creditsaldo of een debetsaldo?", [keuze("Het saldo is een", SALDO, 1 if neg else 0)],
                 ["Het saldo is negatief: %s staat rood. Dat is een debetsaldo." % p.n if neg else "Het saldo is positief. Dat is een creditsaldo."])],
            tekst="%s heeft %s op %s betaalrekening. In de tabel zie je wat er deze week bijkomt en afgaat." % (p.n, eu(oud), p.zijn), tabel=tabel)


def saldo2(b):
    r = random.Random(312)
    for p in personen(3121, 8):
        while True:
            bij = [cent(r, 30, 260), cent(r, 10, 90)]
            af = [cent(r, 8, 140) for _ in range(3)]
            nieuw = cent(r, 40, 900)
            oud = nieuw - sum(bij) + sum(af)
            if oud > 20 and abs(sum(bij) - sum(af)) > 5:
                break
        bn, afn = r.sample(BIJN, 2), r.sample(AFN, 3)
        rijen = [[bn[0], eu(bij[0]), ""], [afn[0], "", eu(af[0])], [bn[1], eu(bij[1]), ""], [afn[1], "", eu(af[1])], [afn[2], "", eu(af[2])]]
        verschil = sum(bij) - sum(af)
        b.reken("saldo", 2, "Terugrekenen met %s" % p.n, [
            deel("a", "Bereken het totaal van alles wat erbij kwam (Bij) en het totaal van alles wat eraf ging (Af).",
                 [num(sum(bij), "Totaal bij"), num(sum(af), "Totaal af")], ["Bij: %s = %s" % (som(bij), eu(sum(bij))), "Af: %s = %s" % (som(af), eu(sum(af)))]),
            deel("b", "Bereken het saldo aan het begin van de week.", [num(oud, "Oud saldo")],
                 ["Oud saldo = nieuw saldo − bij + af", "%s − %s + %s = %s" % (g(nieuw, 2), g(sum(bij), 2), g(sum(af), 2), eu(oud))]),
            deel("c", "Is het saldo deze week gestegen of gedaald? Bereken ook met hoeveel euro. Vul het bedrag in zonder minteken.",
                 [keuze("Het saldo is", ["gestegen", "gedaald"], 0 if verschil > 0 else 1), num(abs(verschil), "Verschil", abs_=True)],
                 ["Bij − af = %s − %s = %s" % (g(sum(bij), 2), g(sum(af), 2), eu(verschil)),
                  "Het saldo is %s %s." % (eu(abs(verschil)), "gestegen" if verschil > 0 else "gedaald")])],
            tekst="Op vrijdag staat er %s op de betaalrekening van %s. In de tabel zie je wat er die week bijkwam en afging." % (eu(nieuw), p.n),
            tabel=[["Omschrijving", "Bij", "Af"]] + rijen)


MAANDEN = ["maart", "april", "mei", "juni", "september", "oktober", "november"]
PATRONEN = ["BABAA", "ABABA", "BAABA", "ABBAA"]


def saldo3(b):
    r = random.Random(314)
    for p in personen(3141, 6):
        maand, d0 = r.choice(MAANDEN), r.randrange(2, 20)
        while True:
            pat = r.choice(PATRONEN)
            start = -cent(r, 80, 260)
            bedr = [cent(r, 40, 180) if c == "B" else cent(r, 8, 90) for c in pat]
            loop, s = [], start
            for c, x in zip(pat, bedr):
                s = s + x if c == "B" else s - x
                loop.append(s)
            bs = [k for k, c in enumerate(pat) if c == "B"]
            eerste = next((k for k, s in enumerate(loop) if s > 0), None)
            if eerste is None or eerste != bs[1] or any(abs(s) < 1 for s in loop) or loop[bs[0]] >= 0:
                continue
            break
        data = ["%d %s" % (d0 + k + 1, maand) for k in range(len(pat))]
        bn, afn = r.sample(BIJN, 2), r.sample(AFN, 3)
        ib, ia, rijen = 0, 0, []
        for k, c in enumerate(pat):
            if c == "B":
                rijen.append([data[k], bn[ib], eu(bedr[k]), ""]); ib += 1
            else:
                rijen.append([data[k], afn[ia], "", eu(bedr[k])]); ia += 1
        tb = sum(x for c, x in zip(pat, bedr) if c == "B")
        ta = sum(x for c, x in zip(pat, bedr) if c == "A")
        eind = loop[-1]
        stap = ["%s: %s %s %s = %s" % (data[k], g(start if k == 0 else loop[k - 1], 2), "+" if c == "B" else "−", g(bedr[k], 2), g(loop[k], 2))
                for k, c in enumerate(pat)]
        b.reken("saldo", 3, "%s staat rood" % p.n, [
            deel("a", "Bereken het totaal van alles wat erbij kwam (Bij) en het totaal van alles wat eraf ging (Af).",
                 [num(tb, "Totaal bij"), num(ta, "Totaal af")], ["Bij: %s" % eu(tb), "Af: %s" % eu(ta)]),
            deel("b", "Bereken het saldo aan het eind van de week. Vul het bedrag in zonder minteken. Is het een creditsaldo of een debetsaldo?",
                 [num(abs(eind), "Saldo aan het eind", abs_=True), keuze("Het saldo is een", SALDO, 0 if eind > 0 else 1)],
                 ["Nieuw saldo = oud saldo + bij − af = %s + %s − %s = %s" % (g(start, 2), g(tb, 2), g(ta, 2), eu(eind)),
                  "Dat is een %s." % ("creditsaldo" if eind > 0 else "debetsaldo")]),
            deel("c", "Op welke dag stond %s voor het eerst weer in de plus (een creditsaldo)?" % p.n, [keuze("Voor het eerst in de plus op", data, eerste)],
                 ["Reken het saldo na elke regel uit:"] + stap)],
            tekst="Op %d %s stond %s %s rood. In de tabel zie je wat er de dagen daarna bijkwam en afging." % (d0, maand, p.n, eu(-start)),
            tabel=[["Datum", "Omschrijving", "Bij", "Af"]] + rijen)
