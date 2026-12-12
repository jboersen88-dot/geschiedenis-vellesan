# Vragenbank H3, paragraaf 3.2 Waarvoor zou je sparen? Onderwerpen: motief, spaarvorm, enkel, samen, inflatie.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, eu, ek, pc, rnd, F_PCT, F_DEEL, F_NO
from vbhulp import personen, cent, heel

MOTIEVEN = ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor de rente"]
FORM_RENTE = "Je berekent hoeveel euro rente iemand per jaar krijgt bij een rentepercentage."


def vul(b):
    motief(b)
    spaarvorm(b)
    enkel1(b)
    enkel2(b)
    enkel3(b)
    samen1(b)
    samen2(b)
    samen3(b)
    inflatie(b)


# ------------------------------------------------------------------ spaarmotieven
def motief(b):
    b.mc("motief", 1, "Wat is sparen?", "Een deel van je inkomen niet uitgeven",
         ["Geld lenen bij de bank voor iets duurs", "Geld uitgeven aan iets wat je nodig hebt", "Een deel van je inkomen aan een ander geven"],
         "Sparen is een deel van je inkomen niet uitgeven.")
    b.mc("motief", 1, "Luuk zet €200 opzij voor als de reparatie van zijn scooter duurder wordt. Welk spaarmotief is dat?",
         "Sparen uit voorzorg", ["Sparen voor een doel", "Sparen voor de rente", "Sparen voor een spaardeposito"],
         "Geld voor iets onverwachts: sparen uit voorzorg.")
    b.indeel("motief", 1, "Waarom sparen zij?", "Kies bij elke persoon het juiste spaarmotief.", MOTIEVEN, [
        ("Nina spaart voor een nieuwe gitaar.", 0),
        ("Owen heeft een potje voor als zijn fiets gestolen wordt.", 1),
        ("Oma zet haar geld op de bank, omdat het daar vanzelf meer wordt.", 2),
        ("Lieke spaart voor een schoolreis naar Parijs.", 0),
        ("Gezin Jansen zet geld opzij voor als de auto kapotgaat.", 1),
        ("Kai heeft het geld nu niet nodig en wil dat het groeit.", 2)],
        ["Je weet waarvoor je spaart: sparen voor een doel.", "Geld voor iets onverwachts: sparen uit voorzorg.", "Je wilt dat je geld meer wordt: sparen voor de rente."])

    b.gf("motief", 2, [("Hoeveel rente je krijgt, hangt af van het rentepercentage.", True),
                       ("Hoe langer je spaart, hoe minder rente je in totaal krijgt.", False),
                       ("Wie meer geld spaart, krijgt bij hetzelfde percentage meer rente.", True),
                       ("Sparen uit voorzorg is sparen voor iets wat je zeker wilt kopen.", False)],
         ["De rente hangt af van het percentage, het spaarbedrag en hoe lang je spaart.", "Sparen uit voorzorg is sparen voor iets onverwachts."])
    b.mc("motief", 2, "Dex heeft al €3.000 gespaard. Hij heeft het geld voorlopig niet nodig. Hij zoekt een rekening met een hoge rente. Welk spaarmotief past het best?",
         "Sparen voor de rente", ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor een spaardeposito"],
         "Dex wil dat zijn geld meer wordt. Dat is sparen voor de rente.")
    b.mc("motief", 2, "Lars en Noor sparen allebei een jaar bij dezelfde bank, tegen hetzelfde rentepercentage. Noor krijgt meer rente dan Lars. Hoe kan dat?",
         "Noor heeft een hoger spaarbedrag",
         ["Noor krijgt een hoger rentepercentage", "Noor spaart een paar maanden langer", "Noor spaart voor de rente, Lars voor een doel"],
         "De rente hangt af van het percentage, het bedrag en hoe lang je spaart. Percentage en spaartijd zijn gelijk, dus het bedrag maakt het verschil.")

    b.uitleg("motief", 3, "Welk motief past niet?",
             "Voor welk spaarmotief is een spaardeposito niet handig? Leg uit waarom.", "Spaarmotief, met uitleg",
             "Sparen uit voorzorg. Je weet niet wanneer je het geld nodig hebt. Bij een spaardeposito staat het geld vast, dus je kunt er niet meteen bij.",
             ["sparen uit voorzorg", "uitleg: je weet niet wanneer je het geld nodig hebt, en bij een spaardeposito staat het geld vast"],
             tekst="Bij een spaardeposito staat je geld een afgesproken tijd vast. Je krijgt er een vaste rente voor.")
    b.mc("motief", 3, "Mila spaart voor een wereldreis over 4 jaar. Tot die tijd heeft ze het geld niet nodig. Welke keuze past het best bij haar?",
         "Een spaardeposito van 4 jaar met een vaste rente",
         ["Een spaardeposito van 10 jaar met een vaste rente", "Een betaalrekening, daar staat het geld het veiligst", "Aandelen, dan weet ze zeker wat ze na 4 jaar heeft"],
         "Mila spaart voor een doel en weet wanneer ze het geld nodig heeft. Bij een spaardeposito van 4 jaar krijgt ze een vaste rente en komt het geld vrij als ze op reis gaat. Bij 10 jaar kan ze er dan nog niet bij.")
    b.indeel("motief", 3, "Lees goed: waarom sparen zij?", "Kies bij elke situatie het juiste spaarmotief.", MOTIEVEN, [
        ("Amira wil over twee jaar haar rijbewijs halen. Zij zet elke maand €40 opzij.", 0),
        ("Teun heeft €5.000 van zijn opa gekregen. Hij heeft het geld niet nodig en zoekt de bank met de hoogste rente.", 2),
        ("Een kapper houdt geld apart voor als zij een maand ziek is.", 1),
        ("Opa en oma sparen voor een cruise als ze 50 jaar getrouwd zijn.", 0),
        ("Hugo zet zijn geld bij een andere bank, omdat hij daar meer rente krijgt.", 2),
        ("Een bakker legt elke maand iets opzij voor als zijn oven onverwacht kapotgaat.", 1)],
        ["Een doel: je weet waarvoor je spaart.", "Voorzorg: geld voor iets onverwachts, zoals ziekte of een kapotte oven.", "Rente: je wilt dat je geld meer wordt."],
        waarom=("Teun heeft €5.000 van zijn opa gekregen. Hij heeft het geld niet nodig en zoekt de bank met de hoogste rente. Noem zijn spaarmotief en leg uit waarom de hoogste rente daarbij past.", "Spaarmotief, met uitleg",
                "Teun spaart voor de rente. Hij heeft het geld niet nodig en wil dat het zoveel mogelijk groeit. Bij de bank met de hoogste rente krijgt hij de meeste rente.",
                ["Teun spaart voor de rente", "hij heeft het geld niet nodig en wil dat het zoveel mogelijk groeit, dus kiest hij de hoogste rente"]))


# ------------------------------------------------------------------ vaste en variabele rente, spaardeposito
def spaarvorm(b):
    b.mc("spaarvorm", 1, "Wat is een spaardeposito?", "Je geld staat een afgesproken tijd vast",
         ["Je kunt je geld elke dag opnemen", "Je leent geld van de bank voor een huis", "Je koopt een stukje van een bedrijf"],
         "Bij een spaardeposito staat je geld een afgesproken tijd vast, tegen een vaste rente.")
    b.mc("spaarvorm", 1, "Wat is een variabele rente?", "De bank kan het percentage elk moment veranderen",
         ["Het percentage blijft de hele looptijd hetzelfde", "Je krijgt alleen rente als je het geld vastzet", "Je krijgt elk jaar precies hetzelfde bedrag rente"],
         "Bij een variabele rente kan de bank het rentepercentage op elk moment veranderen.")
    b.gf("spaarvorm", 1, [("Bij een vaste rente blijft het percentage de afgesproken tijd hetzelfde.", True),
                          ("Van een gewone spaarrekening kun je je geld opnemen wanneer je wilt.", True),
                          ("Een spaardeposito heeft meestal een variabele rente.", False),
                          ("De rente op een gewone spaarrekening is variabel.", True)],
         ["Spaarrekening: je kunt je geld opnemen, de rente is variabel.", "Spaardeposito: je geld staat vast, de rente is vast."])

    b.mc("spaarvorm", 2, "Owen wil zeker weten hoeveel rente hij krijgt. Het geld heeft hij de komende 5 jaar niet nodig. Wat past het best bij hem?",
         "Een spaardeposito met een vaste rente",
         ["Een spaarrekening met een variabele rente", "Een betaalrekening met een creditsaldo", "Een doorlopend krediet bij de bank"],
         "Bij een vaste rente weet Owen vooraf hoeveel rente hij krijgt. Hij kan het geld missen, dus het mag vaststaan.")
    b.mc("spaarvorm", 2, "De bank verlaagt de rente op spaarrekeningen van 2% naar 1,5%. Wie krijgt daardoor minder rente?",
         "Maud, met geld op een gewone spaarrekening",
         ["Wout, met geld op een spaardeposito met vaste rente", "Dewi, met al haar geld op haar betaalrekening", "Kai, die geld heeft geleend van de bank"],
         "Een gewone spaarrekening heeft een variabele rente: die kan de bank verlagen. Bij een spaardeposito staat de rente vast. Dewi heeft geen spaarrekening en Kai leent geld: zij krijgen geen spaarrente.")
    b.gf("spaarvorm", 2, [("Bij een spaardeposito weet je vooraf hoeveel rente je krijgt.", True),
                          ("Als de rente stijgt, krijg je bij een spaardeposito meteen meer rente.", False),
                          ("Bij een spaarrekening kan de bank de rente verlagen.", True),
                          ("Bij een spaardeposito kun je je geld elke dag opnemen.", False)],
         ["Bij een spaardeposito staan het geld en de rente vast.", "Bij een spaarrekening is de rente variabel: die kan omhoog en omlaag."])

    b.uitleg("spaarvorm", 3, "Advies voor Esmee",
             "Moet Esmee het geld op het spaardeposito zetten? Geef je advies en leg uit waarom.", "Advies, met uitleg",
             "Nee, beter niet. Bij een spaardeposito staat het geld 5 jaar vast. Esmee heeft het geld over drie maanden nodig. Een spaarrekening past beter: daar kan zij het geld opnemen.",
             ["advies: geen spaardeposito (wel een spaarrekening)", "uitleg: bij een spaardeposito staat het geld 5 jaar vast, en zij heeft het over drie maanden nodig"],
             tekst="Esmee spaart voor een vakantie over drie maanden. De bank biedt haar een spaardeposito van 5 jaar aan, met een hogere rente dan op haar spaarrekening.")
    b.mc("spaarvorm", 3, "Rosa heeft €5.000 en wil zoveel mogelijk rente. Iedereen verwacht dat de rente het komende jaar stijgt. Wat is voor haar slim?",
         "Een spaarrekening, dan stijgt haar rente mee",
         ["Een spaardeposito, dan staat haar rente vast", "Een spaarrekening, dan staat haar rente vast", "Een spaardeposito, dan stijgt haar rente mee"],
         "Bij een spaarrekening is de rente variabel. Stijgt de rente, dan krijgt Rosa ook meer. Bij een spaardeposito blijft de rente gelijk.")
    b.mc("spaarvorm", 3, "Iedereen verwacht dat de rente gaat dalen. Teun heeft zijn geld de komende 5 jaar niet nodig. Hij wil zoveel mogelijk rente. Wat is voor hem slim?",
         "Een spaardeposito, dan blijft zijn rente hoog",
         ["Een spaarrekening, dan blijft zijn rente hoog", "Een spaardeposito, dan daalt zijn rente mee", "Een spaarrekening, dan kan hij er altijd bij"],
         "Met een spaardeposito zet Teun de huidige, hogere rente vast. Op een spaarrekening zou zijn rente meedalen.")


# ------------------------------------------------------------------ enkelvoudige rente
WAAR = ["op een spaardeposito", "op een spaardeposito bij de bank"]
WIE = ["krijgt van opa %s", "verdient %s met een vakantiebaan", "spaart %s bij elkaar", "wint %s met een prijsvraag", "krijgt %s van oma"]


def enkel1(b):
    r = random.Random(321)
    for p in personen(3211, 8):
        B = heel(r, 1000, 6000, 100)
        pct = D(r.choice(["1", "1.5", "2", "2.5", "3", "3.5", "4"]))
        N = r.randrange(2, 7)
        R = B * pct / 100
        if R != rnd(R, 2):
            continue
        b.reken("enkel", 1, "Het spaardeposito van %s" % p.n, [
            deel("a", "Bereken hoeveel rente %s per jaar krijgt." % p.n,
                 [form(F_PCT + ", of (rentepercentage : 100) × spaarbedrag", FORM_RENTE),
                  ber("%s zet %s op een spaardeposito tegen %s enkelvoudige rente per jaar. Bereken hoeveel rente %s per jaar krijgt." % (p.n, ek(B), pc(pct), p.n),
                      "(%s : 100) × %s = %s" % (g(pct), g(B), g(R, 2))),
                  num(R, "Rente per jaar")],
                 ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(pct), g(B), eu(R))]),
            deel("b", "Bereken hoeveel rente %s in %d jaar in totaal krijgt." % (p.n, N), [num(R * N, "Totale rente")],
                 ["Elk jaar dezelfde rente: %s × %d = %s" % (g(R, 2), N, eu(R * N))]),
            deel("c", "Hoeveel geld heeft %s na %d jaar?" % (p.n, N), [num(B + R * N, "Eindbedrag")],
                 ["%s + %s = %s" % (g(B, 2), g(R * N, 2), eu(B + R * N))])],
            tekst="%s %s. %s zet het geld %d jaar vast %s. %s krijgt %s enkelvoudige rente per jaar."
                  % (p.n, r.choice(WIE) % ek(B), p.Hij, N, r.choice(WAAR), p.Hij, pc(pct)))


def enkel2(b):
    r = random.Random(322)
    for p in personen(3221, 8):
        B = heel(r, 2350, 18750, 50)
        pct = D(r.choice(["1.65", "2.15", "2.35", "1.85", "2.45", "3.15", "1.95", "2.85", "3.05", "2.65"]))
        N = r.randrange(3, 11)
        R = rnd(B * pct / 100, 2)
        b.reken("enkel", 2, "%s zet geld vast" % p.n, [
            deel("a", "Bereken hoeveel rente %s per jaar krijgt. Rond af op 2 decimalen." % p.n,
                 [form(F_PCT + ", of (rentepercentage : 100) × spaarbedrag", FORM_RENTE),
                  ber("%s zet %s op een spaardeposito tegen %s enkelvoudige rente per jaar. Bereken de rente per jaar." % (p.n, ek(B), pc(pct)),
                      "(%s : 100) × %s = %s" % (g(pct), g(B), g(R, 2))),
                  num(R, "Rente per jaar")],
                 ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(pct), g(B), eu(R))]),
            # ook goed: in één keer (percentage : 100) × bedrag × jaren, zonder de rente per jaar eerst af te ronden
            deel("b", "Bereken hoeveel rente %s in %d jaar in totaal krijgt. Reken verder met je antwoord van vraag a." % (p.n, N), [num(sorted({R * N, rnd(B * pct / 100 * N, 2)}), "Totale rente")],
                 ["%s × %d = %s" % (g(R, 2), N, ek(R * N))]),
            deel("c", "Hoeveel geld staat er aan het eind van de looptijd op het spaardeposito?", [num(sorted({B + R * N, B + rnd(B * pct / 100 * N, 2)}), "Eindbedrag")],
                 ["%s + %s = %s" % (g(B, 2), g(R * N, 2), eu(B + R * N))])],
            tekst="%s zet %s op een spaardeposito met een looptijd van %d jaar. %s krijgt %s enkelvoudige rente per jaar." % (p.n, ek(B), N, p.Hij, pc(pct)))


def enkel3(b):
    r = random.Random(323)
    ps = personen(3231, 8)
    # soort 1: eerst een deel uitgeven, dan de rest vastzetten
    for p in ps[:3]:
        while True:
            X = heel(r, 2000, 9000, 500)
            Y = r.choice([10, 15, 20, 25, 30, 40])
            rest = X * (100 - Y) / 100
            pct = D(r.choice(["2", "2.5", "3", "1.8", "2.2", "3.5"]))
            N = r.randrange(3, 8)
            R = rest * pct / 100
            if rest == rnd(rest, 2) and R == rnd(R, 2):
                break
        b.reken("enkel", 3, "Een prijs voor %s" % p.n, [
            deel("a", "Bereken hoeveel geld %s vastzet." % p.n,
                 [ber("%s wint %s en geeft %d%% daarvan uit. Bereken hoeveel geld er overblijft." % (p.n, ek(X), Y),
                      "%d − %d = %d%%, (%d : 100) × %s = %s (ook goed: %s − (%d : 100) × %s)" % (100, Y, 100 - Y, 100 - Y, g(X), g(rest, 2), g(X), Y, g(X))),
                  num(rest, "Vastgezet bedrag")],
                 ["%s geeft %d%% uit, dus %d%% blijft over." % (p.Hij, Y, 100 - Y), "(%d : 100) × %s = %s" % (100 - Y, g(X), eu(rest))]),
            deel("b", "Bereken hoeveel rente %s in totaal krijgt." % p.n,
                 [ber("%s zet %s %d jaar vast tegen %s enkelvoudige rente per jaar. Bereken de totale rente." % (p.n, eu(rest), N, pc(pct)),
                      "(%s : 100) × %s = %s per jaar, × %d = %s" % (g(pct), g(rest, 2), g(R, 2), N, g(R * N, 2))),
                  num(R * N, "Totale rente")],
                 ["Rente per jaar: (%s : 100) × %s = %s" % (g(pct), g(rest, 2), eu(R)), "In %d jaar: %s × %d = %s" % (N, g(R, 2), N, eu(R * N))]),
            deel("c", "Hoeveel geld heeft %s aan het eind van de looptijd op het spaardeposito?" % p.n, [num(rest + R * N, "Eindbedrag")],
                 ["%s + %s = %s" % (g(rest, 2), g(R * N, 2), eu(rest + R * N))])],
            tekst="%s wint %s. %s geeft %d%% daarvan uit aan een nieuwe laptop. De rest zet %s %d jaar vast op een spaardeposito, tegen %s enkelvoudige rente per jaar."
                  % (p.n, ek(X), p.Hij, Y, p.hij, N, pc(pct)))
    # soort 2: twee aanbiedingen vergelijken
    for p in ps[3:6]:
        while True:
            B = heel(r, 3000, 12000, 500)
            pa, pb = D(r.choice(["2.4", "2.1", "1.9", "2.6"])), D(r.choice(["2.9", "3.1", "2.8", "3.3"]))
            na, nb = r.randrange(5, 9), r.randrange(3, 5)
            ra, rb = rnd(B * pa / 100, 2) * na, rnd(B * pb / 100, 2) * nb
            if abs(ra - rb) > 10:
                break
        beter = 0 if ra > rb else 1
        b.reken("enkel", 3, "Welke bank kiest %s?" % p.n, [
            deel("a", "Bereken de totale rente bij bank A.",
                 [ber("Bij bank A staat %s %d jaar vast tegen %s enkelvoudige rente per jaar. Bereken de totale rente." % (ek(B), na, pc(pa)),
                      "(%s : 100) × %s × %d = %s" % (g(pa), g(B), na, g(ra, 2))), num(ra, "Totale rente bank A")],
                 ["(%s : 100) × %s = %s per jaar" % (g(pa), g(B), eu(B * pa / 100)), "%s × %d = %s" % (g(B * pa / 100, 2), na, eu(ra))]),
            deel("b", "Bereken de totale rente bij bank B.",
                 [ber("Bij bank B staat %s %d jaar vast tegen %s enkelvoudige rente per jaar. Bereken de totale rente." % (ek(B), nb, pc(pb)),
                      "(%s : 100) × %s × %d = %s" % (g(pb), g(B), nb, g(rb, 2))), num(rb, "Totale rente bank B")],
                 ["(%s : 100) × %s = %s per jaar" % (g(pb), g(B), eu(B * pb / 100)), "%s × %d = %s" % (g(B * pb / 100, 2), nb, eu(rb))]),
            deel("c", "Bij welke bank krijgt %s in totaal de meeste rente? Hoeveel euro rente is dat meer dan bij de andere bank?" % p.n,
                 [keuze("De meeste rente bij", ["bank A", "bank B"], beter), num(abs(ra - rb), "Verschil")],
                 ["%s − %s = %s" % (g(max(ra, rb), 2), g(min(ra, rb), 2), eu(abs(ra - rb))),
                  "Let op: bank %s heeft het hoogste percentage, maar het geld staat daar korter vast." % "B" if beter == 0 else "Bank B geeft de meeste rente."])],
            tekst="%s heeft %s en wil het vastzetten op een spaardeposito met enkelvoudige rente. Bank A: %s per jaar, %d jaar vast. Bank B: %s per jaar, %d jaar vast."
                  % (p.n, ek(B), pc(pa), na, pc(pb), nb))
    # soort 3: hoeveel jaar?
    for p in ps[6:8]:
        while True:
            B = heel(r, 2000, 10000, 1000)
            pct = D(r.choice(["2", "2.5", "3", "4"]))
            N = r.randrange(3, 9)
            R = B * pct / 100
            if R == rnd(R, 0):
                break
        b.reken("enkel", 3, "Hoe lang vastzetten?", [
            deel("a", "Bereken hoeveel rente %s per jaar krijgt." % p.n,
                 [ber("%s zet %s vast tegen %s enkelvoudige rente per jaar. Bereken de rente per jaar." % (p.n, ek(B), pc(pct)),
                      "(%s : 100) × %s = %s" % (g(pct), g(B), g(R, 2))), num(R, "Rente per jaar")],
                 ["(%s : 100) × %s = %s" % (g(pct), g(B), eu(R))]),
            deel("b", "Hoeveel jaar moet het geld vaststaan?",
                 [ber("%s krijgt %s rente per jaar en wil in totaal %s rente. Bereken hoeveel jaar het geld moet vaststaan." % (p.n, eu(R), ek(R * N)),
                      "%s : %s = %d" % (g(R * N), g(R), N)), num(N, "Aantal jaren", eenh="jaar", tol=0.001)],
                 ["%s : %s = %d jaar" % (g(R * N, 2), g(R, 2), N)])],
            tekst="%s wil met een spaardeposito %s rente verdienen. %s zet %s vast tegen %s enkelvoudige rente per jaar." % (p.n, ek(R * N), p.Hij, ek(B), pc(pct)))


# ------------------------------------------------------------------ samengestelde rente (de formule beginbedrag × groeifactor ^ jaren is geen procentformule)
def gf(pct):
    return pct / 100 + 1


def samen1(b):
    r = random.Random(331)
    gehad = set()
    for p in personen(3311, 8):
        while True:  # geen twee keer dezelfde som met een andere naam
            B = heel(r, 500, 4000, 100)
            pct = D(r.choice(["1", "1.5", "2", "2.5", "3", "3.5", "4", "5"]))
            N = r.choice([2, 3])
            if (B, pct, N) not in gehad:
                gehad.add((B, pct, N))
                break
        E = rnd(B * gf(pct) ** N, 2)
        b.reken("samen", 1, "Rente op rente voor %s" % p.n, [
            deel("a", "Welke groeifactor hoort bij %s rente?" % pc(pct), [num(gf(pct), "Groeifactor", eenh="", tol=0.0001)],
                 ["(%s : 100) + 1 = %s" % (g(pct), g(gf(pct)))]),
            deel("b", "Bereken hoeveel geld er na %d jaar op de rekening staat. Rond af op 2 decimalen." % N,
                 [ber("%s zet %s op een spaarrekening met %s samengestelde rente per jaar. Bereken hoeveel geld er na %d jaar op de rekening staat." % (p.n, ek(B), pc(pct), N),
                      "%s × (%s ^ %d) = %s (ook goed: %s)" % (g(B), g(gf(pct)), N, g(E, 2), g(B) + " × " + " × ".join([g(gf(pct))] * N))),
                  num(E, "Eindbedrag")],
                 ["beginbedrag × (groeifactor ^ aantal jaren)", "%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), N, eu(E))]),
            deel("c", "Hoeveel rente heeft %s in %d jaar in totaal gekregen?" % (p.n, N), [num(E - B, "Totale rente")],
                 ["%s − %s = %s" % (g(E, 2), g(B, 2), eu(E - B))])],
            tekst="%s zet %s op een spaarrekening. %s krijgt %s samengestelde rente per jaar: de rente komt elk jaar bij het spaargeld." % (p.n, ek(B), p.Hij, pc(pct)))


def samen2(b):
    r = random.Random(332)
    for i, p in enumerate(personen(3321, 8)):
        B = heel(r, 2000, 15000, 250)
        pct = D(r.choice(["1.8", "2.3", "2.65", "3.15", "1.45", "2.75", "3.4", "2.2"]))
        N = r.randrange(6, 16)
        E = rnd(B * gf(pct) ** N, 2)
        delen = [
            deel("a", "Welke groeifactor hoort bij %s rente?" % pc(pct), [num(gf(pct), "Groeifactor", eenh="", tol=0.0001)],
                 ["(%s : 100) + 1 = %s" % (g(pct), g(gf(pct)))]),
            deel("b", "Bereken hoeveel geld er na %d jaar op de rekening staat. Rond tussendoor niet af. Rond je antwoord af op 2 decimalen." % N,
                 [ber("%s zet %s op een spaarrekening met %s samengestelde rente per jaar en laat het %d jaar staan. Bereken het eindbedrag." % (p.n, ek(B), pc(pct), N),
                      "%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), N, g(E, 2))),
                  num(E, "Eindbedrag", tol=0.02)],
                 ["beginbedrag × (groeifactor ^ aantal jaren)", "%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), N, eu(E))]),
            deel("c", "Hoeveel rente heeft %s in totaal gekregen?" % p.n, [num(E - B, "Totale rente", tol=0.02)],
                 ["%s − %s = %s" % (g(E, 2), g(B, 2), eu(E - B))])]
        if i % 2 == 0:
            P = rnd((E - B) / B * 100, 1)
            delen.append(deel("d", "Met hoeveel procent is het spaargeld van %s in %d jaar in totaal gegroeid? Rond af op 1 decimaal." % (p.n, N),
                              [form("%s, of %s" % (F_NO, F_DEEL), "Je berekent met hoeveel procent een bedrag is gegroeid."),
                               ber("Het spaargeld van %s groeit van %s naar %s. Bereken met hoeveel procent het is gegroeid." % (p.n, ek(B), eu(E)),
                                   "(%s − %s) : %s × 100 = %s (ook goed: (%s : %s) × 100)" % (g(E, 2), g(B), g(B), g(P, 1), g(E - B, 2), g(B))),
                               num(P, "Gegroeid met", eenh="%", tol=0.05)],
                              ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (g(E, 2), g(B, 2), g(B, 2), pc(P, 1))]))
        b.reken("samen", 2, "%s laat het geld staan" % p.n, delen,
                tekst="%s zet %s op een spaarrekening. %s krijgt %s samengestelde rente per jaar en laat het geld %d jaar staan." % (p.n, ek(B), p.Hij, pc(pct), N))


def samen3(b):
    r = random.Random(333)
    ps = personen(3331, 8)
    # soort 1: enkelvoudig tegen samengesteld
    for p in ps[:3]:
        B = heel(r, 3000, 10000, 500)
        pct = D(r.choice(["2.5", "3", "3.2", "2.8", "3.5"]))
        N = r.randrange(8, 16)
        enk = rnd(B * pct / 100, 2) * N
        E = rnd(B * gf(pct) ** N, 2)
        b.reken("samen", 3, "Enkelvoudig of samengesteld?", [
            deel("a", "Bereken hoeveel rente %s in totaal krijgt bij bank A." % p.n,
                 [ber("Bij bank A krijgt %s %s enkelvoudige rente per jaar over %s, %d jaar lang. Bereken de totale rente." % (p.n, pc(pct), ek(B), N),
                      "(%s : 100) × %s × %d = %s" % (g(pct), g(B), N, g(enk, 2))), num(enk, "Rente bank A")],
                 ["(%s : 100) × %s = %s per jaar, × %d = %s" % (g(pct), g(B), g(B * pct / 100, 2), N, eu(enk))]),
            deel("b", "Bereken hoeveel rente %s in totaal krijgt bij bank B. Rond tussendoor niet af. Rond je antwoord af op 2 decimalen." % p.n,
                 [ber("Bij bank B krijgt %s %s samengestelde rente per jaar over %s, %d jaar lang. Bereken de totale rente." % (p.n, pc(pct), ek(B), N),
                      "%s × (%s ^ %d) = %s, %s − %s = %s" % (g(B), g(gf(pct)), N, g(E, 2), g(E, 2), g(B), g(E - B, 2))),
                  num(E - B, "Rente bank B", tol=0.02)],
                 ["%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), N, eu(E)), "Rente: %s − %s = %s" % (g(E, 2), g(B, 2), eu(E - B))]),
            deel("c", "Hoeveel euro rente krijgt %s meer bij bank B? Reken met je antwoorden van vraag a en b. Leg daarna uit waarom je bij bank B meer rente krijgt." % p.n,
                 [num(E - B - enk, "Meer rente bij bank B", tol=0.02),
                  dict(type="open", p=1, label="Waarom meer rente bij bank B?", ph="Typ hier je antwoord",
                       v="Bank A geeft %s enkelvoudige rente, bank B %s samengestelde rente over hetzelfde bedrag. Leg uit waarom je bij bank B meer rente krijgt." % (pc(pct), pc(pct)),
                       model="Bij bank B komt de rente elk jaar bij het spaargeld. Daarna krijg je ook rente over die rente (rente op rente). Bij bank A krijg je elk jaar rente over hetzelfde bedrag.",
                       g=[dict(t="bij samengestelde rente krijg je rente over de rente (de rente komt bij het spaargeld)", p=1)], h=[])],
                 ["%s − %s = %s" % (g(E - B, 2), g(enk, 2), eu(E - B - enk)), "Bij samengestelde rente krijg je rente op rente."])],
            tekst="%s heeft %s. Bank A geeft %s enkelvoudige rente per jaar. Bank B geeft %s samengestelde rente per jaar. %s laat het geld %d jaar staan."
                  % (p.n, ek(B), pc(pct), pc(pct), p.Hij, N))
    # soort 2: twee periodes met een ander percentage
    for p in ps[3:6]:
        B = heel(r, 2000, 9000, 500)
        p1, p2 = D(r.choice(["2", "1.5", "2.5"])), D(r.choice(["3", "3.5", "4"]))
        n1, n2 = r.randrange(2, 5), r.randrange(3, 7)
        M = B * gf(p1) ** n1
        E = rnd(M * gf(p2) ** n2, 2)
        b.reken("samen", 3, "De rente gaat omhoog", [
            deel("a", "Bereken hoeveel geld er na de eerste %d jaar op de rekening staat. Rond af op 2 decimalen." % n1,
                 [ber("%s zet %s op een spaarrekening met %s samengestelde rente per jaar. Bereken het bedrag na %d jaar." % (p.n, ek(B), pc(p1), n1),
                      "%s × (%s ^ %d) = %s" % (g(B), g(gf(p1)), n1, g(M, 2))), num(rnd(M, 2), "Na %d jaar" % n1, tol=0.01)],
                 ["%s × (%s ^ %d) = %s" % (g(B), g(gf(p1)), n1, eu(M))]),
            deel("b", "Bereken hoeveel geld er na %d jaar op de rekening staat. Reken verder met je antwoord van vraag a. Rond af op 2 decimalen." % (n1 + n2),
                 [ber("Er staat %s op een spaarrekening. Dat bedrag groeit nog %d jaar met %s samengestelde rente per jaar. Bereken het eindbedrag." % (eu(M), n2, pc(p2)),
                      "%s × (%s ^ %d) = %s" % (g(rnd(M, 2)), g(gf(p2)), n2, g(E, 2))), num(E, "Eindbedrag", tol=0.03)],
                 ["%s × (%s ^ %d) = %s" % (g(M, 2), g(gf(p2)), n2, eu(E))]),
            deel("c", "Hoeveel rente heeft %s in totaal gekregen?" % p.n, [num(E - B, "Totale rente", tol=0.03)],
                 ["%s − %s = %s" % (g(E, 2), g(B, 2), eu(E - B))])],
            tekst="%s zet %s op een spaarrekening met samengestelde rente. De eerste %d jaar krijgt %s %s rente per jaar. Daarna krijgt %s nog %d jaar %s rente per jaar."
                  % (p.n, ek(B), n1, p.hij, pc(p1), p.hij, n2, pc(p2)))
    # soort 3: halverwege geld opnemen
    for p in ps[6:8]:
        B = heel(r, 4000, 9000, 500)
        pct = D(r.choice(["2.5", "3", "2.2"]))
        n1, n2 = r.randrange(3, 6), r.randrange(2, 5)
        M = rnd(B * gf(pct) ** n1, 2)
        X = heel(r, 500, 1500, 250)
        E = rnd((M - X) * gf(pct) ** n2, 2)
        b.reken("samen", 3, "Geld opnemen voor een scooter", [
            deel("a", "Bereken hoeveel geld er na %d jaar op de rekening staat, vóór %s het geld voor de scooter opneemt. Rond af op 2 decimalen." % (n1, p.n),
                 [ber("%s zet %s op een spaarrekening met %s samengestelde rente per jaar. Bereken het bedrag na %d jaar." % (p.n, ek(B), pc(pct), n1),
                      "%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), n1, g(M, 2))), num(M, "Na %d jaar" % n1, tol=0.01)],
                 ["%s × (%s ^ %d) = %s" % (g(B), g(gf(pct)), n1, eu(M))]),
            deel("b", "Bereken hoeveel geld er na %d jaar op de rekening staat. Reken verder met je antwoord van vraag a. Rond af op 2 decimalen." % (n1 + n2),
                 [ber("Er staat %s op een spaarrekening. %s haalt er %s af. De rest groeit nog %d jaar met %s samengestelde rente per jaar. Bereken het eindbedrag." % (eu(M), p.n, ek(X), n2, pc(pct)),
                      "%s − %s = %s, %s × (%s ^ %d) = %s" % (g(M, 2), g(X), g(M - X, 2), g(M - X, 2), g(gf(pct)), n2, g(E, 2))),
                  num(E, "Eindbedrag", tol=0.02)],
                 ["%s − %s = %s" % (g(M, 2), g(X, 2), eu(M - X)), "%s × (%s ^ %d) = %s" % (g(M - X, 2), g(gf(pct)), n2, eu(E))])],
            tekst="%s zet %s op een spaarrekening met %s samengestelde rente per jaar. Na %d jaar neemt %s %s op voor een scooter. De rest laat %s nog %d jaar staan."
                  % (p.n, ek(B), pc(pct), n1, p.hij, ek(X), p.hij, n2))


# ------------------------------------------------------------------ inflatie
def inflatie(b):
    b.mc("inflatie", 1, "Wat is inflatie?", "De prijzen stijgen", ["De prijzen dalen", "De rente stijgt", "De lonen dalen"],
         "Inflatie: de prijzen stijgen. Met hetzelfde geld kun je minder kopen.")
    b.mc("inflatie", 1, "De inflatie is 4%. Wat betekent dat?", "Producten worden gemiddeld 4% duurder",
         ["Producten worden gemiddeld 4% goedkoper", "Je krijgt 4% rente op je spaargeld", "Je loon stijgt met 4% per jaar"],
         "Inflatie betekent dat de prijzen stijgen.")
    b.gf("inflatie", 1, [("Bij inflatie kun je met hetzelfde geld minder kopen.", True),
                         ("Bij inflatie worden producten goedkoper.", False),
                         ("Is de inflatie hoger dan de rente, dan daalt de koopkracht van je spaargeld.", True),
                         ("Inflatie is een ander woord voor rente.", False)],
         ["Inflatie: de prijzen stijgen. Met hetzelfde geld kun je dan minder kopen."])

    b.indeel("inflatie", 2, "Rente en inflatie", "Kies bij elke situatie wat er gebeurt met de koopkracht van het spaargeld.",
             ["De koopkracht stijgt", "De koopkracht daalt"], [
                 ("Rente 3%, inflatie 1%", 0), ("Rente 1,5%, inflatie 4%", 1), ("Rente 2%, inflatie 2,5%", 1),
                 ("Rente 0,5%, inflatie 0%", 0), ("Rente 2,8%, inflatie 1,9%", 0), ("Rente 1%, inflatie 3,2%", 1)],
             ["Rente hoger dan inflatie: je spaargeld groeit harder dan de prijzen. De koopkracht stijgt.",
              "Inflatie hoger dan rente: de prijzen stijgen harder. De koopkracht daalt."])
    b.mc("inflatie", 2, "Op de spaarrekening van Nadia staat €1.000. Zij krijgt 1% rente. De prijzen stijgen met 3%. Wat klopt na een jaar?",
         "Zij heeft meer euro's, maar kan er minder mee kopen",
         ["Zij heeft meer euro's en kan er ook meer mee kopen", "Zij heeft minder euro's, want de prijzen stijgen", "Zij heeft evenveel euro's en kan er evenveel mee kopen"],
         "Nadia krijgt rente, dus ze heeft meer euro's. Maar de prijzen stijgen harder dan haar spaargeld. Zij kan er minder mee kopen.")
    b.mc("inflatie", 2, "Bij welke situatie daalt de koopkracht van je spaargeld?", "Rente 1,2% en inflatie 2,6%",
         ["Rente 2,6% en inflatie 1,2%", "Rente 3,0% en inflatie 0,5%", "Rente 2,0% en inflatie 2,0%"],
         "De koopkracht daalt als de inflatie hoger is dan de rente.")

    r = random.Random(341)
    spullen = [("een e-bike", 1200), ("een tweedehands scooter", 1500), ("een laptop", 900), ("een gitaar", 800)]
    for p, (ding, prijs) in zip(personen(3411, 4), spullen):
        rente = D(r.choice(["1", "1.5", "0.5", "1.2"]))
        infl = D(r.choice(["3", "4", "3.5", "2.5"]))
        spaar = rnd(D(prijs) * (1 + rente / 100), 2)
        nieuw = rnd(D(prijs) * (1 + infl / 100), 2)
        b.reken("inflatie", 3, "Spaart %s genoeg?" % p.n, [
            deel("a", "Bereken hoeveel geld %s na een jaar heeft." % p.n,
                 [ber("%s heeft %s op een spaarrekening met %s rente per jaar. Bereken hoeveel geld er na een jaar op staat." % (p.n, ek(prijs), pc(rente)),
                      "(%s : 100) × %s = %s, %s + %s = %s" % (g(rente), g(prijs), g(spaar - prijs, 2), g(prijs), g(spaar - prijs, 2), g(spaar, 2))),
                  num(spaar, "Spaargeld na een jaar")],
                 ["Rente: (%s : 100) × %s = %s" % (g(rente), g(prijs), eu(spaar - prijs)), "%s + %s = %s" % (g(prijs, 2), g(spaar - prijs, 2), eu(spaar))]),
            deel("b", "Bereken wat %s na een jaar kost." % ding,
                 [ber("%s kost %s. De prijs stijgt in een jaar met %s. Bereken de nieuwe prijs." % (ding.capitalize(), ek(prijs), pc(infl)),
                      "(%s : 100) × %s = %s, %s + %s = %s" % (g(infl), g(prijs), g(nieuw - prijs, 2), g(prijs), g(nieuw - prijs, 2), g(nieuw, 2))),
                  num(nieuw, "Prijs na een jaar")],
                 ["Prijsstijging: (%s : 100) × %s = %s" % (g(infl), g(prijs), eu(nieuw - prijs)), "%s + %s = %s" % (g(prijs, 2), g(nieuw - prijs, 2), eu(nieuw))]),
            deel("c", "Kan %s na een jaar %s kopen van %s spaargeld? Bereken ook het verschil tussen de prijs en het spaargeld." % (p.n, ding, p.zijn),
                 [keuze("Kan %s het kopen?" % p.n, ["Ja", "Nee"], 1), num(nieuw - spaar, "Verschil")],
                 ["%s − %s = %s tekort" % (g(nieuw, 2), g(spaar, 2), eu(nieuw - spaar)),
                  "De prijs stijgt harder (%s) dan het spaargeld (%s). De koopkracht van het spaargeld daalt." % (pc(infl), pc(rente))])],
            tekst="%s spaart voor %s van %s. %s heeft precies %s op een spaarrekening met %s rente per jaar. In een jaar stijgt de prijs van %s met %s."
                  % (p.n, ding, ek(prijs), p.Hij, ek(prijs), pc(rente), ding, pc(infl)))
    b.uitleg("inflatie", 3, "Wordt opa rijker?",
             "Leg uit waarom opa geen gelijk heeft. Noem de rente en de inflatie. Zeg ook of opa met zijn geld meer of minder kan kopen.", "Waarom heeft opa geen gelijk?",
             "Opa heeft wel elk jaar meer euro's. Maar de prijzen stijgen harder (3%) dan zijn spaargeld (1%). Hij kan met zijn geld steeds minder kopen: de koopkracht van zijn spaargeld daalt.",
             ["de inflatie (3%) is hoger dan de rente (1%)", "opa kan met zijn geld minder kopen: de koopkracht daalt"],
             tekst="Opa zegt: “Mijn spaargeld wordt elk jaar meer, dus ik word steeds rijker.” Hij krijgt 1% rente. De inflatie is 3%.")
    b.mc("inflatie", 3, "Sanne heeft €2.000 op een spaarrekening met 1% rente. De inflatie is 3%. Een fiets kost nu €2.000. Na een jaar heeft Sanne €2.020 en kost de fiets €2.060. Wat klopt?",
         "Ze kan de fiets niet kopen: haar koopkracht is gedaald",
         ["Ze kan de fiets nog kopen: haar spaargeld is gegroeid", "Ze kan de fiets niet kopen: ze heeft minder euro's dan eerst", "Ze kan de fiets nog kopen: haar koopkracht is gestegen"],
         "Haar geld groeit met 1%: €2.020. De fiets wordt 3% duurder: €2.060. Ze komt €40 tekort. De prijzen stijgen harder dan haar spaargeld: de koopkracht daalt.")
