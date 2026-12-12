# Vragenbank H6 (4 mavo), deel a: de twee rekenonderwerpen van 6.1 en 6.2.
# Onderwerpen: belastbaar (belastbaar inkomen berekenen) en box1 (belasting in box 1 met de schijven).
# Rekenafspraken van de docent (werkbladen 2026, belastingjaar 2025):
#   Belastbaar inkomen = inkomen + plusposten − aftrekposten. Alle tussenuitkomsten zijn hele euro's (heel() controleert dat).
#   Box 1: eerst schijf 1 vol, dan schijf 2, dan schijf 3. Per schijf naar beneden afronden op hele euro's.
#   De getallen zijn zo gekozen dat alleen de volle schijf 1 centen geeft: 13.747,20 → 13.747.
# Alle bedragen komen uit generators met een vaste seed. Een gegeven bedrag vanaf €1.000 (loon, WOZ-waarde, schuld, cataloguswaarde,
# belastbaar inkomen, aftrekpost) is nooit een bedrag dat al in de werkbladen, de dia's of de oefentoetsen staat: zie de lijst BEKEND.
import random
from decimal import Decimal as D, ROUND_FLOOR
from vragenbank import num, keuze, form, ber, open_, deel, g, ek, pc, rnd, F_PCT, F_DEEL
from vbhulp import personen, heel as trek

# Namen die al in de werkbladen, de dia's of de oefentoetsen van dit hoofdstuk staan: die gebruiken we niet.
VERMIJD = {"Lotte", "Milan", "Daan", "Sanne", "Sem", "Yara", "Yasin", "Kim", "Willem"}
# Ronde bedragen (veelvoud van 10, vanaf 1.000) uit de werkbladen, dia's en oefentoetsen van hoofdstuk 6 en uit de oefentoetsen op de site.
# Zo lijkt geen oefenvraag op een vraag van de docent met dezelfde getallen. De controlevoorbeelden 48.500 en 115.500 staan er ook in.
BEKEND = frozenset([
    1000, 1010, 1020, 1040, 1050, 1090, 1150, 1180, 1200, 1250, 1260, 1330, 1360, 1400, 1480, 1500, 1560, 1600, 1650, 1700, 1770, 1800, 1960, 2000, 2010,
    2020, 2030, 2100, 2120, 2250, 2300, 2400, 2450, 2500, 2600, 2700, 2800, 2900, 3000, 3200, 3350, 3360, 3450, 3500, 3620, 3850, 3920, 3950, 4000, 4020,
    4080, 4150, 4200, 4250, 4350, 4400, 4460, 4500, 4650, 4700, 4940, 5000, 5200, 5250, 5300, 5400, 5520, 5590, 5600, 5750, 6000, 6100, 6120, 6440, 6500,
    6560, 6650, 6720, 6750, 6850, 7000, 7020, 7150, 7200, 7240, 7280, 7420, 7500, 8000, 8200, 8320, 8400, 8680, 8760, 8790, 8890, 8950, 9170, 9230, 9600,
    9840, 9920, 10000, 10100, 10350, 10430, 10740, 11100, 11440, 11450, 11490, 11600, 11680, 12200, 12500, 12600, 13000, 13200, 13400, 14400, 14850,
    14860, 15000, 15120, 15800, 16900, 17000, 17250, 18780, 18900, 19500, 19800, 19840, 20000, 20900, 21400, 21450, 21790, 22000, 23200, 25000, 26000,
    27000, 30000, 30440, 31000, 31250, 33330, 34000, 34560, 34800, 37100, 37500, 38000, 38400, 38500, 38700, 39800, 39830, 40000, 40200, 40500, 41000,
    41200, 41400, 42000, 42570, 42620, 43440, 44000, 44800, 45000, 45100, 45220, 45360, 45600, 45900, 46200, 47700, 47800, 48000, 48240, 48500, 49800,
    50000, 50180, 50600, 52000, 52100, 53700, 55000, 56590, 57000, 57900, 60000, 62000, 62590, 63000, 64500, 65000, 70000, 71200, 72000, 75000, 75500,
    76800, 77000, 77900, 78000, 80000, 80300, 82000, 85000, 86000, 88000, 88700, 90000, 92600, 95700, 100000, 104040, 115500, 124500, 125000, 130500,
    162000, 165500, 172800, 178000, 198250, 200000, 210000, 214500, 228500, 240000, 251000, 255000, 270000, 280000, 289000, 294000, 300000, 301500,
    310000, 312000, 320000, 340000, 345000, 350000, 365000, 375000, 375400, 380000, 395000, 410000, 465000, 488000, 574000, 620000])
# Maandlonen (veelvoud van 25) uit hetzelfde materiaal die geen veelvoud van 10 zijn.
BEKEND = BEKEND | {2025, 2175, 2325, 2625, 3125, 3375, 4575}

EWF = D("0.35")   # eigenwoningforfait: 0,35% van de WOZ-waarde
VAK = D(8)        # vakantiegeld: 8% van het jaarloon (zonder de 13e maand)
G1, G2 = D(38400), D(76800)                      # grenzen van schijf 1 en schijf 2
T1, T2, T3 = D("35.8"), D("37.5"), D("49.5")     # tarieven van de drie schijven
SCHIJVEN = [["Schijf", "Belastbaar inkomen", "Tarief"],
            ["1", "t/m %s" % ek(G1), pc(T1)],
            ["2", "%s t/m %s" % (ek(G1), ek(G2)), pc(T2)],
            ["3", "boven %s" % ek(G2), pc(T3)]]
SCHIJFTEKST = "Schijf 1 loopt t/m %s (%s). Schijf 2 loopt van %s t/m %s (%s). Daarboven geldt schijf 3 (%s)." % (
    ek(G1), pc(T1), ek(G1), ek(G2), pc(T2), pc(T3))
AFRONDEN = "Rond de belasting per schijf naar beneden af op hele euro's."
OPAF = ["Optellen bij het inkomen", "Aftrekken van het inkomen"]
SCHEMA = "Belastbaar inkomen = inkomen + plusposten − aftrekposten"
FORM_VAK = "Je berekent het vakantiegeld: een percentage van het jaarloon."
FORM_EWF = "Je berekent het eigenwoningforfait: een percentage van de WOZ-waarde van een huis."
FORM_HYP = "Je berekent de hypotheekrente van een jaar: een percentage van de hypotheekschuld."
FORM_SCHIJF = "Je berekent de belasting in een schijf: een percentage van het bedrag in die schijf."


def vul(b):
    belastbaar1(b)
    belastbaar2(b)
    belastbaar3(b)
    belastbaar_begrip(b)
    box1_1(b)
    box1_2(b)
    box1_3(b)
    box1_begrip(b)


# ------------------------------------------------------------------ hulp
def mensen(seed, k):
    """k personen uit vbhulp, zonder de namen uit de werkbladen."""
    return [p for p in personen(seed, k + len(VERMIJD)) if p.n not in VERMIJD][:k]


def heel(x):
    """Een heel bedrag in euro's. Stopt als een tussenuitkomst centen heeft."""
    x = D(x)
    assert x == x.to_integral_value(), x
    return x


def kies(maak, verboden=(), gebruikt=None):
    """Trek een waarde die niet in de werkbladen staat en die in deze reeks nog niet gebruikt is."""
    while True:
        x = maak()
        if x in verboden or (gebruikt is not None and x in gebruikt):
            continue
        if gebruikt is not None:
            gebruikt.add(x)
        return x


def bedrag(x, label):
    """Antwoordveld voor een heel bedrag in euro's."""
    return num(heel(x), label, tol=0.5)


def procent(pct, totaal):
    """(percentage : 100) × totaal, in hele euro's."""
    return heel(D(pct) * D(totaal) / 100)


# Staat het eigenwoningforfait zelf als gegeven in de vraag, dan is dat ook geen bekend bedrag uit het materiaal.
WOZ_BEKEND = BEKEND | {w for w in range(100000, 700000, 20000) if procent(EWF, w) in BEKEND}


def som(xs):
    return " + ".join(g(x) for x in xs)


def omlaag(x):
    return x.to_integral_value(rounding=ROUND_FLOOR)


def verdeel(i):
    """Hoeveel euro van het belastbaar inkomen in schijf 1, 2 en 3 valt."""
    i = D(i)
    return [min(i, G1), max(D(0), min(i, G2) - G1), max(D(0), i - G2)]


def box1(i):
    """Belasting per schijf (naar beneden afgerond op hele euro's) en het totaal."""
    bel = [omlaag(s * t / 100) for s, t in zip(verdeel(i), (T1, T2, T3))]
    return bel, sum(bel)


# De controlevoorbeelden uit de werkbladen van de docent (alleen om de berekening te testen, geen oefenvraag).
assert box1(48500) == ([13747, 3787, 0], 17534)
assert box1(115500) == ([13747, 14400, 19156], 47303)
assert box1(44101) == ([13747, 2137, 0], 15884)
assert verdeel(31250) == [31250, 0, 0] and verdeel(57900) == [38400, 19500, 0] and verdeel(92600) == [38400, 38400, 15800]


def schijfregel(pct, s, euro=True):
    """(35,8 : 100) × 38.400 = 13.747,20 → €13.747 ; zonder centen: (37,5 : 100) × 14.000 = €5.250"""
    ruw = s * pct / 100
    e = ek if euro else g
    if ruw == omlaag(ruw):
        return "(%s : 100) × %s = %s" % (g(pct), g(s), e(ruw))
    return "(%s : 100) × %s = %s → %s" % (g(pct), g(s), g(ruw, 2), e(omlaag(ruw)))


def inkomen_schijf(r, schijf, gebruikt, lo=None, hi=None):
    """Een belastbaar inkomen in schijf 1 (veelvoud van €500), schijf 2 of schijf 3 (het deel boven de grens is een veelvoud van €200)."""
    if schijf == 1:
        return kies(lambda: trek(r, lo or 17000, hi or 38000, 500), BEKEND, gebruikt)
    grens = G1 if schijf == 2 else G2
    lo = lo or (40000 if schijf == 2 else 79000)
    hi = hi or (75800 if schijf == 2 else 118000)
    i = kies(lambda: grens + trek(r, int(lo - grens), int(hi - grens), 200), BEKEND, gebruikt)
    s = verdeel(i)
    assert s[schijf - 1] > 0 and all(x * t / 100 == omlaag(x * t / 100) for x, t in zip(s[1:], (T2, T3))), i
    return i


def box1_stappen(i):
    """Uitwerking en modelberekening van de belasting in box 1 bij belastbaar inkomen i."""
    s = verdeel(i)
    bel, tot = box1(i)
    n = 3 if s[2] else 2 if s[1] else 1
    uit = ["Schijf %d: %s" % (k + 1, schijfregel(t, s[k])) for k, t in enumerate((T1, T2, T3)[:n])]
    model = ", ".join(schijfregel(t, s[k], euro=False) for k, t in enumerate((T1, T2, T3)[:n]))
    if n > 1:
        uit.append("Samen: %s = %s" % (som(bel[:n]), ek(tot)))
        model += ", %s = %s" % (som(bel[:n]), g(tot))
    return s, bel, tot, uit, model


# ------------------------------------------------------------------ belastbaar inkomen, 1 ster: losse stappen
def belastbaar1(b):
    r = random.Random(611)
    ps = mensen(6111, 6)
    woz, schuld = set(), set()

    # 1. van maandloon naar jaarloon, met vakantiegeld
    p = ps[0]
    m = kies(lambda: trek(r, 2100, 3900, 50), BEKEND)
    J = 12 * m
    V = procent(VAK, J)
    b.reken("belastbaar", 1, "Het jaarloon van %s" % p.n, [
        deel("a", "Bereken het bruto jaarloon van %s." % p.n,
             [ber("%s verdient %s bruto per maand. Bereken het bruto jaarloon." % (p.n, ek(m)), "12 × %s = %s" % (g(m), g(J))),
              bedrag(J, "Jaarloon")],
             ["Een jaar heeft 12 maanden.", "12 × %s = %s" % (g(m), ek(J))]),
        deel("b", "Bereken het vakantiegeld van %s." % p.n,
             [form(F_PCT, FORM_VAK),
              ber("%s heeft een jaarloon van %s. %s krijgt 8%% vakantiegeld over het jaarloon. Bereken het vakantiegeld." % (p.n, ek(J), p.Hij),
                  "(%s : 100) × %s = %s" % (g(VAK), g(J), g(V))),
              bedrag(V, "Vakantiegeld")],
             [F_PCT, "(%s : 100) × %s = %s" % (g(VAK), g(J), ek(V))]),
        deel("c", "Hoeveel verdient %s dit jaar in totaal: het jaarloon en het vakantiegeld samen?" % p.n,
             [bedrag(J + V, "Jaarloon en vakantiegeld samen")],
             ["%s + %s = %s" % (g(J), g(V), ek(J + V))])],
        tekst="%s verdient %s bruto per maand. In mei krijgt %s 8%% vakantiegeld over %s jaarloon." % (p.n, ek(m), p.hij, p.zijn))

    # 2. eigenwoningforfait van twee huizen
    p = ps[1]
    W1 = kies(lambda: trek(r, 200000, 460000, 20000), BEKEND, woz)
    W2 = kies(lambda: trek(r, 200000, 460000, 20000), BEKEND, woz)
    E1, E2 = procent(EWF, W1), procent(EWF, W2)
    hoogst = 0 if E1 > E2 else 1
    b.reken("belastbaar", 1, "Twee koophuizen", [
        deel("a", "Bereken het eigenwoningforfait van huis A.",
             [form(F_PCT, FORM_EWF),
              ber("Een koophuis heeft een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Bereken het eigenwoningforfait." % ek(W1),
                  "(%s : 100) × %s = %s" % (g(EWF), g(W1), g(E1))),
              bedrag(E1, "Eigenwoningforfait huis A")],
             [F_PCT, "(%s : 100) × %s = %s" % (g(EWF), g(W1), ek(E1))]),
        deel("b", "Bereken het eigenwoningforfait van huis B.",
             [ber("Een koophuis heeft een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Bereken het eigenwoningforfait." % ek(W2),
                  "(%s : 100) × %s = %s" % (g(EWF), g(W2), g(E2))),
              bedrag(E2, "Eigenwoningforfait huis B")],
             ["(%s : 100) × %s = %s" % (g(EWF), g(W2), ek(E2))]),
        deel("c", "Bij welk huis moet %s het hoogste bedrag bij %s inkomen optellen?" % (p.n, p.zijn),
             [keuze("Het hoogste bedrag hoort bij", ["huis A", "huis B"], hoogst)],
             ["Het eigenwoningforfait tel je bij je inkomen op.",
              "Huis %s heeft de hoogste WOZ-waarde. Daar is het eigenwoningforfait ook het hoogst: %s." % ("AB"[hoogst], ek(max(E1, E2)))])],
        tekst="%s wil een huis kopen. %s twijfelt tussen twee koophuizen. Huis A heeft een WOZ-waarde van %s. Huis B heeft een WOZ-waarde van %s. "
              "Het eigenwoningforfait is 0,35%% van de WOZ-waarde." % (p.n, p.Hij, ek(W1), ek(W2)))

    # 3. hypotheekrente, ook bij een andere rente
    p = ps[2]
    S = kies(lambda: trek(r, 120000, 290000, 10000), BEKEND, schuld)
    r1 = D(r.choice(["3", "3.5", "4", "4.5"]))
    r2 = r1 - D(r.choice(["0.5", "1"]))
    H1, H2 = procent(r1, S), procent(r2, S)
    b.reken("belastbaar", 1, "De hypotheek van %s" % p.n, [
        deel("a", "Bereken hoeveel hypotheekrente %s in een jaar betaalt." % p.n,
             [form(F_PCT, FORM_HYP),
              ber("%s heeft een hypotheekschuld van %s en betaalt %s rente per jaar. Bereken de hypotheekrente van een jaar." % (p.n, ek(S), pc(r1)),
                  "(%s : 100) × %s = %s" % (g(r1), g(S), g(H1))),
              bedrag(H1, "Hypotheekrente per jaar")],
             [F_PCT, "(%s : 100) × %s = %s" % (g(r1), g(S), ek(H1))]),
        deel("b", "Later wordt de rente %s per jaar. De schuld is dan nog steeds %s. Bereken hoeveel hypotheekrente %s dan in een jaar betaalt." % (pc(r2), ek(S), p.n),
             [ber("%s heeft een hypotheekschuld van %s en betaalt %s rente per jaar. Bereken de hypotheekrente van een jaar." % (p.n, ek(S), pc(r2)),
                  "(%s : 100) × %s = %s" % (g(r2), g(S), g(H2))),
              bedrag(H2, "Hypotheekrente bij %s" % pc(r2))],
             ["(%s : 100) × %s = %s" % (g(r2), g(S), ek(H2))])],
        tekst="%s heeft een koophuis met een hypotheek. De hypotheekschuld is %s. %s betaalt %s rente per jaar." % (p.n, ek(S), p.n, pc(r1)))

    # 4. een koophuis: eigenwoningforfait en hypotheekrente
    p = ps[3]
    W = kies(lambda: trek(r, 220000, 460000, 20000), BEKEND, woz)
    S = kies(lambda: trek(r, int(W * D("0.5")), int(W * D("0.8")), 10000), BEKEND, schuld)
    rr = D(r.choice(["2", "2.5", "3", "3.5"]))
    E, H = procent(EWF, W), procent(rr, S)
    b.reken("belastbaar", 1, "Het koophuis van %s" % p.n, [
        deel("a", "Bereken het eigenwoningforfait van %s." % p.n,
             [form(F_PCT, FORM_EWF),
              ber("Het koophuis van %s heeft een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Bereken het eigenwoningforfait." % (p.n, ek(W)),
                  "(%s : 100) × %s = %s" % (g(EWF), g(W), g(E))),
              bedrag(E, "Eigenwoningforfait")],
             [F_PCT, "(%s : 100) × %s = %s" % (g(EWF), g(W), ek(E))]),
        deel("b", "Bereken hoeveel hypotheekrente %s in een jaar betaalt." % p.n,
             [ber("%s heeft een hypotheekschuld van %s en betaalt %s rente per jaar. Bereken de hypotheekrente van een jaar." % (p.n, ek(S), pc(rr)),
                  "(%s : 100) × %s = %s" % (g(rr), g(S), g(H))),
              bedrag(H, "Hypotheekrente per jaar")],
             ["(%s : 100) × %s = %s" % (g(rr), g(S), ek(H))]),
        deel("c", "Wat doet %s met deze bedragen als %s %s belastbaar inkomen berekent?" % (p.n, p.hij, p.zijn),
             [keuze("Het eigenwoningforfait", OPAF, 0), keuze("De hypotheekrente", OPAF, 1)],
             ["Het eigenwoningforfait is een pluspost: dat tel je bij het inkomen op.",
              "De hypotheekrente is een aftrekpost: die trek je van het inkomen af."])],
        tekst="%s heeft een koophuis. De WOZ-waarde is %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. De hypotheekschuld is %s. De rente is %s per jaar."
              % (p.n, ek(W), ek(S), pc(rr)))

    # 5. optellen en aftrekken met gegeven bedragen: koophuis
    p = ps[4]
    I = kies(lambda: trek(r, 28000, 46000, 100), BEKEND)
    E = procent(EWF, kies(lambda: trek(r, 220000, 460000, 20000), WOZ_BEKEND, woz))
    H = kies(lambda: trek(r, 3800, 7900, 100), BEKEND)
    G = trek(r, 100, 600, 50)
    A = H + G
    B = heel(I + E - A)
    b.reken("belastbaar", 1, "%s rekent het uit" % p.n, [
        deel("a", "Bereken de aftrekposten van %s samen." % p.n, [bedrag(A, "Aftrekposten samen")],
             ["De aftrekposten zijn de hypotheekrente en de giften.", "%s + %s = %s" % (g(H), g(G), ek(A))]),
        deel("b", "Bereken het belastbaar inkomen van %s." % p.n, [bedrag(B, "Belastbaar inkomen")],
             ["Inkomen: %s" % ek(I), "Pluspost: eigenwoningforfait %s" % ek(E), "Aftrekposten: %s" % ek(A), SCHEMA,
              "%s + %s − %s = %s" % (g(I), g(E), g(A), ek(B))])],
        tekst="%s heeft een koophuis. In de tabel staan de bedragen voor %s aangifte van dit jaar." % (p.n, p.zijn),
        tabel=[["Post", "Bedrag"], ["Loon en vakantiegeld", ek(I)], ["Eigenwoningforfait", ek(E)], ["Hypotheekrente", ek(H)], ["Giften aan goede doelen", ek(G)]])

    # 6. optellen en aftrekken met gegeven bedragen: huurhuis en auto van de zaak
    p = ps[5]
    I = kies(lambda: trek(r, 30000, 48000, 100), BEKEND)
    BT = kies(lambda: trek(r, 2800, 6800, 100), BEKEND)
    OV = kies(lambda: trek(r, 600, 1800, 50), BEKEND)
    G = trek(r, 100, 600, 50)
    A = OV + G
    B = heel(I + BT - A)
    b.reken("belastbaar", 1, "%s heeft een auto van de zaak" % p.n, [
        deel("a", "Bereken de aftrekposten van %s samen." % p.n, [bedrag(A, "Aftrekposten samen")],
             ["De aftrekposten zijn de reiskosten met het openbaar vervoer en de giften.", "%s + %s = %s" % (g(OV), g(G), ek(A))]),
        deel("b", "Bereken het belastbaar inkomen van %s." % p.n, [bedrag(B, "Belastbaar inkomen")],
             ["Inkomen: %s" % ek(I), "Pluspost: bijtelling %s" % ek(BT), "Aftrekposten: %s" % ek(A), SCHEMA,
              "%s + %s − %s = %s" % (g(I), g(BT), g(A), ek(B))])],
        tekst="%s woont in een huurhuis. %s rijdt in een auto van de zaak. Die gebruikt %s ook privé. In de tabel staan de bedragen voor %s aangifte van dit jaar."
              % (p.n, p.Hij, p.hij, p.zijn),
        tabel=[["Post", "Bedrag"], ["Loon en vakantiegeld", ek(I)], ["Bijtelling auto van de zaak", ek(BT)], ["Reiskosten openbaar vervoer naar het werk", ek(OV)], ["Giften aan goede doelen", ek(G)]])


# ------------------------------------------------------------------ belastbaar inkomen, 2 sterren: het hele schema
RENTES = ["2.2", "2.6", "2.9", "3.3", "3.4", "3.6", "3.7", "3.9", "4.1", "4.2"]


def belastbaar2(b):
    r = random.Random(612)
    lonen, woz, schuld, rentes = set(), set(), set(), set()
    for i, p in enumerate(mensen(6121, 6)):
        m = kies(lambda: trek(r, 2425, 4375, 25), BEKEND | set(range(2400, 4500, 100)), lonen)   # lastigere getallen: geen rond maandloon
        J = 12 * m
        V = procent(VAK, J)
        I = J + V
        W = kies(lambda: trek(r, 220000, 480000, 20000), BEKEND, woz)
        S = kies(lambda: trek(r, int(W * D("0.5")), int(W * D("0.85")), 5000), BEKEND, schuld)
        rr = D(kies(lambda: r.choice(RENTES), (), rentes))
        E, H = procent(EWF, W), procent(rr, S)
        G = trek(r, 160, 940, 10) if i % 3 != 1 else None
        OV = kies(lambda: trek(r, 640, 1680, 20), BEKEND) if i % 3 != 0 else None
        af = [H] + [x for x in (G, OV) if x is not None]
        A = sum(af)
        B = heel(I + E - A)
        extra = []
        if G is not None:
            extra.append("%s geeft dit jaar %s aan goede doelen." % (p.Hij, ek(G)))
        if OV is not None:
            extra.append("%s reist met het openbaar vervoer naar %s werk. Dat kost %s per jaar." % (p.Hij, p.zijn, ek(OV)))
        if i % 2 == 0:
            tekst = ("%s verdient %s bruto per maand. In mei krijgt %s 8%% vakantiegeld over %s jaarloon. %s heeft een koophuis met een WOZ-waarde van %s. "
                     "Het eigenwoningforfait is 0,35%% van de WOZ-waarde. De hypotheekschuld is %s. De rente is %s per jaar. "
                     % (p.n, ek(m), p.hij, p.zijn, p.n, ek(W), ek(S), pc(rr))) + " ".join(extra)
            tabel = None
        else:
            tekst = "%s wil %s belastbaar inkomen berekenen. In de tabel staan %s gegevens van dit jaar." % (p.n, p.zijn, p.zijn)
            tabel = [["Onderdeel", "Gegeven"], ["Brutoloon per maand", ek(m)], ["Vakantiegeld", "8% van het jaarloon"],
                     ["WOZ-waarde van het koophuis", ek(W)], ["Eigenwoningforfait", "0,35% van de WOZ-waarde"],
                     ["Hypotheekschuld", ek(S)], ["Rente op de hypotheek", "%s per jaar" % pc(rr)]]
            if G is not None:
                tabel.append(["Giften aan goede doelen", ek(G)])
            if OV is not None:
                tabel.append(["Reiskosten openbaar vervoer naar het werk", "%s per jaar" % ek(OV)])
        welke = "de hypotheekrente" + (", de giften en de reiskosten" if len(af) == 3 else " en de giften" if G is not None else " en de reiskosten")
        b.reken("belastbaar", 2, "Het belastbaar inkomen van %s" % p.n, [
            deel("a", "Bereken het jaarloon en het vakantiegeld van %s. Tel ze daarna bij elkaar op." % p.n,
                 [ber("%s verdient %s bruto per maand en krijgt 8%% vakantiegeld over het jaarloon. Bereken het jaarloon, het vakantiegeld en het totaal van die twee." % (p.n, ek(m)),
                      "12 × %s = %s, (%s : 100) × %s = %s, %s + %s = %s" % (g(m), g(J), g(VAK), g(J), g(V), g(J), g(V), g(I))),
                  bedrag(J, "Jaarloon"), bedrag(V, "Vakantiegeld"), bedrag(I, "Jaarloon en vakantiegeld samen")],
                 ["Jaarloon: 12 × %s = %s" % (g(m), ek(J)), "Vakantiegeld: (%s : 100) × %s = %s" % (g(VAK), g(J), ek(V)),
                  "Inkomen: %s + %s = %s" % (g(J), g(V), ek(I))]),
            deel("b", "Bereken het eigenwoningforfait van %s." % p.n,
                 [form(F_PCT, FORM_EWF),
                  ber("Het koophuis van %s heeft een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Bereken het eigenwoningforfait." % (p.n, ek(W)),
                      "(%s : 100) × %s = %s" % (g(EWF), g(W), g(E))),
                  bedrag(E, "Eigenwoningforfait")],
                 [F_PCT, "(%s : 100) × %s = %s" % (g(EWF), g(W), ek(E))]),
            deel("c", "Bereken de hypotheekrente van dit jaar. Bereken daarna de aftrekposten van %s samen." % p.n,
                 [ber("%s heeft een hypotheekschuld van %s en betaalt %s rente per jaar. Bereken de hypotheekrente van een jaar." % (p.n, ek(S), pc(rr)),
                      "(%s : 100) × %s = %s" % (g(rr), g(S), g(H))),
                  bedrag(H, "Hypotheekrente"), bedrag(A, "Aftrekposten samen")],
                 ["Hypotheekrente: (%s : 100) × %s = %s" % (g(rr), g(S), ek(H)),
                  "Aftrekposten (%s): %s = %s" % (welke, som(af), ek(A))]),
            deel("d", "Bereken het belastbaar inkomen van %s." % p.n, [bedrag(B, "Belastbaar inkomen")],
                 ["Inkomen: %s" % ek(I), "Pluspost: eigenwoningforfait %s" % ek(E), "Aftrekposten: %s" % ek(A), SCHEMA,
                  "%s + %s − %s = %s" % (g(I), g(E), g(A), ek(B))])],
            tekst=tekst.strip(), tabel=tabel)


# ------------------------------------------------------------------ belastbaar inkomen, 3 sterren: 13e maand, bijtelling, en wat er verandert
# Studiekosten zijn sinds 2022 geen aftrekpost meer; de docent koos op 12 dec 2026: studiekosten eruit, bijtelling blijft.
BIJTELLING = [12, 13, 14, 16, 22]   # percentages uit de werkbladen; het percentage staat altijd in de vraag


def belastbaar3(b):
    r = random.Random(613)
    ps = mensen(6131, 6)
    lonen, woz, schuld, autos, rentes, bijt, studies = set(), set(), set(), set(), set(), set(), set()

    # soort 1: het hele schema met een 13e maand, een auto van de zaak, giften en reiskosten
    for i, p in enumerate(ps[:3]):
        auto, studie, giften, ov = i != 1, False, i != 1, i != 0
        m = kies(lambda: trek(r, 2850, 4650, 25), BEKEND, lonen)
        J = 12 * m
        V = procent(VAK, J)
        I = J + V + m
        W = kies(lambda: trek(r, 240000, 560000, 20000), BEKEND, woz)
        S = kies(lambda: trek(r, int(W * D("0.5")), int(W * D("0.85")), 5000), BEKEND, schuld)
        rr = D(kies(lambda: r.choice(RENTES), (), rentes))
        E, H = procent(EWF, W), procent(rr, S)
        C = kies(lambda: trek(r, 28000, 51000, 100), BEKEND, autos) if auto else None
        bt = D(kies(lambda: r.choice(BIJTELLING), (), bijt)) if auto else None   # elke opgave een ander percentage
        BT = procent(bt, C) if auto else D(0)
        st = kies(lambda: trek(r, 60, 240, 5), {175}, studies) if studie else None
        ST = 12 * st if studie else D(0)
        G = trek(r, 160, 940, 10) if giften else D(0)
        OV = kies(lambda: trek(r, 640, 1680, 20), BEKEND) if ov else D(0)
        plus = E + BT
        af = [x for x in (H, ST, G, OV) if x]
        A = sum(af)
        B = heel(I + plus - A)
        z_auto = "%s rijdt in een auto van de zaak en gebruikt die ook privé. De cataloguswaarde van de auto is %s. De bijtelling is %s van de cataloguswaarde." % (p.n, ek(C), pc(bt)) if auto else ""
        z_studie = "%s volgt een opleiding. Die kost %s per maand, het hele jaar door." % (p.n, ek(st)) if studie else ""
        z_giften = "%s geeft dit jaar %s aan goede doelen." % (p.Hij, ek(G)) if giften else ""
        z_ov = "%s reist met het openbaar vervoer naar %s werk. Dat kost %s per jaar." % (p.Hij, p.zijn, ek(OV)) if ov else ""
        if i != 1:
            tekst = " ".join(z for z in [
                "%s verdient %s bruto per maand. In december krijgt %s een 13e maand. Dat is één extra maandloon. In mei krijgt %s 8%% vakantiegeld over %s jaarloon. "
                "De 13e maand telt niet mee voor het vakantiegeld." % (p.n, ek(m), p.hij, p.hij, p.zijn),
                "%s heeft een koophuis met een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. De hypotheekschuld is %s. De rente is %s per jaar."
                % (p.n, ek(W), ek(S), pc(rr)), z_auto, z_studie, z_giften, z_ov] if z)
            tabel = None
        else:
            tekst = "%s wil %s belastbaar inkomen berekenen. In de tabel staan %s gegevens van dit jaar." % (p.n, p.zijn, p.zijn)
            tabel = [["Onderdeel", "Gegeven"], ["Brutoloon per maand", ek(m)], ["13e maand", "één extra maandloon"],
                     ["Vakantiegeld", "8% van het jaarloon (zonder de 13e maand)"], ["WOZ-waarde van het koophuis", ek(W)],
                     ["Eigenwoningforfait", "0,35% van de WOZ-waarde"], ["Hypotheekschuld", ek(S)], ["Rente op de hypotheek", "%s per jaar" % pc(rr)]]
            if studie:
                tabel.append(["Studiekosten", "%s per maand, het hele jaar door" % ek(st)])
            if giften:
                tabel.append(["Giften aan goede doelen", ek(G)])
            if ov:
                tabel.append(["Reiskosten openbaar vervoer naar het werk", "%s per jaar" % ek(OV)])
        # b) plusposten
        if auto:
            deel_b = deel("b", "Bereken het eigenwoningforfait en de bijtelling van %s." % p.n,
                          [ber("%s heeft een koophuis met een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. %s heeft ook een auto van de zaak met een cataloguswaarde van %s. "
                               "De bijtelling is %s van de cataloguswaarde. Bereken het eigenwoningforfait en de bijtelling." % (p.n, ek(W), p.Hij, ek(C), pc(bt)),
                               "(%s : 100) × %s = %s, (%s : 100) × %s = %s" % (g(EWF), g(W), g(E), g(bt), g(C), g(BT))),
                           bedrag(E, "Eigenwoningforfait"), bedrag(BT, "Bijtelling")],
                          ["Eigenwoningforfait: (%s : 100) × %s = %s" % (g(EWF), g(W), ek(E)), "Bijtelling: (%s : 100) × %s = %s" % (g(bt), g(C), ek(BT)),
                           "Dit zijn de plusposten. Samen: %s + %s = %s" % (g(E), g(BT), ek(plus))])
            plusregel = "Plusposten: eigenwoningforfait en bijtelling, samen %s" % ek(plus)
        else:
            deel_b = deel("b", "Bereken het eigenwoningforfait van %s." % p.n,
                          [ber("Het koophuis van %s heeft een WOZ-waarde van %s. Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Bereken het eigenwoningforfait." % (p.n, ek(W)),
                               "(%s : 100) × %s = %s" % (g(EWF), g(W), g(E))),
                           bedrag(E, "Eigenwoningforfait")],
                          ["Eigenwoningforfait: (%s : 100) × %s = %s" % (g(EWF), g(W), ek(E)), "Dit is de pluspost: die tel je bij het inkomen op."])
            plusregel = "Pluspost: eigenwoningforfait %s" % ek(E)
        # c) aftrekposten
        c_vraag = "%s heeft een hypotheekschuld van %s en betaalt %s rente per jaar." % (p.n, ek(S), pc(rr))
        c_model = "(%s : 100) × %s = %s" % (g(rr), g(S), g(H))
        c_velden = [bedrag(H, "Hypotheekrente")]
        c_uit = ["Hypotheekrente: (%s : 100) × %s = %s" % (g(rr), g(S), ek(H))]
        namen = ["de hypotheekrente"]
        if studie:
            c_vraag += " %s betaalt ook %s studiekosten per maand, 12 maanden lang." % (p.Hij, ek(st))
            c_model += ", 12 × %s = %s" % (g(st), g(ST))
            c_velden.append(bedrag(ST, "Studiekosten per jaar"))
            c_uit.append("Studiekosten: 12 × %s = %s" % (g(st), ek(ST)))
            namen.append("de studiekosten")
        if giften:
            c_vraag += " %s geeft %s aan goede doelen." % (p.Hij, ek(G))
            namen.append("de giften")
        if ov:
            c_vraag += " %s betaalt %s reiskosten voor het openbaar vervoer naar het werk." % (p.Hij, ek(OV))
            namen.append("de reiskosten")
        c_model += ", %s = %s" % (som(af), g(A))
        c_velden.append(bedrag(A, "Aftrekposten samen"))
        c_uit.append("Aftrekposten (%s): %s = %s" % (" en ".join([", ".join(namen[:-1]), namen[-1]]), som(af), ek(A)))
        c_tekst = "Bereken de hypotheekrente en de studiekosten per jaar." if studie else "Bereken de hypotheekrente van dit jaar."
        b.reken("belastbaar", 3, "Alle bedragen van %s" % p.n, [
            deel("a", "Bereken het inkomen van %s in dit jaar: het jaarloon, het vakantiegeld en de 13e maand samen." % p.n,
                 [ber("%s verdient %s bruto per maand. %s krijgt een 13e maand (één extra maandloon) en 8%% vakantiegeld over het jaarloon. De 13e maand telt niet mee voor het vakantiegeld. "
                      "Bereken het inkomen in dit jaar." % (p.n, ek(m), p.Hij),
                      "12 × %s = %s, (%s : 100) × %s = %s, %s + %s + %s = %s" % (g(m), g(J), g(VAK), g(J), g(V), g(J), g(V), g(m), g(I))),
                  bedrag(V, "Vakantiegeld"), bedrag(I, "Inkomen in dit jaar")],
                 ["Jaarloon: 12 × %s = %s" % (g(m), ek(J)), "Vakantiegeld: (%s : 100) × %s = %s (zonder de 13e maand)" % (g(VAK), g(J), ek(V)),
                  "13e maand: %s" % ek(m), "Inkomen: %s + %s + %s = %s" % (g(J), g(V), g(m), ek(I))]),
            deel_b,
            deel("c", "%s Bereken daarna de aftrekposten van %s samen." % (c_tekst, p.n),
                 [ber(c_vraag + " Bereken de aftrekposten samen.", c_model)] + c_velden, c_uit),
            deel("d", "Bereken het belastbaar inkomen van %s." % p.n, [bedrag(B, "Belastbaar inkomen")],
                 ["Inkomen: %s" % ek(I), plusregel, "Aftrekposten: %s" % ek(A), SCHEMA, "%s + %s − %s = %s" % (g(I), g(plus), g(A), ek(B))])],
            tekst=tekst, tabel=tabel)

    # soort 2: er verandert iets. Wordt het belastbaar inkomen hoger of lager, en met hoeveel euro?
    HL = ["hoger", "lager"]
    # 2a. de WOZ-waarde stijgt
    p = ps[3]
    B0 = kies(lambda: trek(r, 36000, 58000, 10), BEKEND)
    W1 = kies(lambda: trek(r, 240000, 420000, 20000), BEKEND, woz)
    W2 = kies(lambda: W1 + trek(r, 20000, 60000, 20000), BEKEND, woz)
    E1, E2 = procent(EWF, W1), procent(EWF, W2)
    d = E2 - E1
    b.reken("belastbaar", 3, "De WOZ-waarde stijgt", [
        deel("a", "Bereken het eigenwoningforfait van dit jaar en van volgend jaar.",
             [ber("Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Dit jaar is de WOZ-waarde van een huis %s. Volgend jaar is de WOZ-waarde %s. "
                  "Bereken het eigenwoningforfait van dit jaar en van volgend jaar." % (ek(W1), ek(W2)),
                  "(%s : 100) × %s = %s, (%s : 100) × %s = %s" % (g(EWF), g(W1), g(E1), g(EWF), g(W2), g(E2))),
              bedrag(E1, "Eigenwoningforfait dit jaar"), bedrag(E2, "Eigenwoningforfait volgend jaar")],
             ["Dit jaar: (%s : 100) × %s = %s" % (g(EWF), g(W1), ek(E1)), "Volgend jaar: (%s : 100) × %s = %s" % (g(EWF), g(W2), ek(E2))]),
        deel("b", "Wordt het belastbaar inkomen van %s volgend jaar hoger of lager? Met hoeveel euro?" % p.n,
             [keuze("Het belastbaar inkomen wordt", HL, 0), bedrag(d, "Verschil")],
             ["Het eigenwoningforfait tel je bij het inkomen op.", "Het eigenwoningforfait stijgt: %s − %s = %s" % (g(E2), g(E1), ek(d)),
              "Het belastbaar inkomen wordt dus %s hoger." % ek(d)]),
        deel("c", "Bereken het belastbaar inkomen van %s van volgend jaar." % p.n, [bedrag(B0 + d, "Belastbaar inkomen volgend jaar")],
             ["%s + %s = %s" % (g(B0), g(d), ek(B0 + d))])],
        tekst="Het belastbaar inkomen van %s is dit jaar %s. %s heeft een koophuis. Dit jaar is de WOZ-waarde %s. Volgend jaar is de WOZ-waarde %s. "
              "Het eigenwoningforfait is 0,35%% van de WOZ-waarde. Verder verandert er niets." % (p.n, ek(B0), p.Hij, ek(W1), ek(W2)))

    # 2b. een deel van de hypotheek is afgelost
    p = ps[4]
    B0 = kies(lambda: trek(r, 36000, 58000, 10), BEKEND)
    rr = D(kies(lambda: r.choice(RENTES), (), rentes))
    while True:
        S1 = kies(lambda: trek(r, 180000, 330000, 10000), BEKEND)
        X = kies(lambda: trek(r, 12000, 48000, 2000), BEKEND)
        S2 = S1 - X
        if S2 not in BEKEND and S1 not in schuld and S2 not in schuld:
            break
    H1, H2 = procent(rr, S1), procent(rr, S2)
    d = H1 - H2
    assert d == procent(rr, X)
    b.reken("belastbaar", 3, "%s lost af" % p.n, [
        deel("a", "Bereken de hypotheekrente van dit jaar en van volgend jaar.",
             [ber("%s heeft dit jaar een hypotheekschuld van %s en betaalt %s rente per jaar. Aan het eind van het jaar lost %s %s af. De rente blijft %s. "
                  "Bereken de hypotheekrente van dit jaar en van volgend jaar." % (p.n, ek(S1), pc(rr), p.hij, ek(X), pc(rr)),
                  "(%s : 100) × %s = %s, %s − %s = %s, (%s : 100) × %s = %s" % (g(rr), g(S1), g(H1), g(S1), g(X), g(S2), g(rr), g(S2), g(H2))),
              bedrag(H1, "Hypotheekrente dit jaar"), bedrag(H2, "Hypotheekrente volgend jaar")],
             ["Dit jaar: (%s : 100) × %s = %s" % (g(rr), g(S1), ek(H1)), "Schuld volgend jaar: %s − %s = %s" % (g(S1), g(X), ek(S2)),
              "Volgend jaar: (%s : 100) × %s = %s" % (g(rr), g(S2), ek(H2))]),
        deel("b", "Wordt het belastbaar inkomen van %s volgend jaar hoger of lager? Met hoeveel euro?" % p.n,
             [keuze("Het belastbaar inkomen wordt", HL, 0), bedrag(d, "Verschil")],
             ["Hypotheekrente is een aftrekpost.", "%s betaalt volgend jaar minder rente: %s − %s = %s" % (p.n, g(H1), g(H2), ek(d)),
              "%s mag dus %s minder aftrekken. Het belastbaar inkomen wordt %s hoger." % (p.Hij, ek(d), ek(d))]),
        deel("c", "Bereken het belastbaar inkomen van %s van volgend jaar." % p.n, [bedrag(B0 + d, "Belastbaar inkomen volgend jaar")],
             ["%s + %s = %s" % (g(B0), g(d), ek(B0 + d))])],
        tekst="Het belastbaar inkomen van %s is dit jaar %s. %s heeft een hypotheekschuld van %s. De rente is %s per jaar. Aan het eind van dit jaar lost %s %s van de hypotheek af. "
              "De rente blijft %s. Verder verandert er niets." % (p.n, ek(B0), p.Hij, ek(S1), pc(rr), p.n, ek(X), pc(rr)))

    # 2c. de auto van de zaak gaat weg, daarna met het openbaar vervoer
    p = ps[5]
    B0 = kies(lambda: trek(r, 40000, 62000, 10), BEKEND)
    C = kies(lambda: trek(r, 26000, 48000, 100), BEKEND, autos)
    bt = D(kies(lambda: r.choice(BIJTELLING), (), bijt))
    BT = procent(bt, C)
    OV = kies(lambda: trek(r, 720, 1680, 20), BEKEND)
    d = BT + OV
    b.reken("belastbaar", 3, "%s levert de auto in" % p.n, [
        deel("a", "Bereken de bijtelling van dit jaar.",
             [ber("%s rijdt in een auto van de zaak met een cataloguswaarde van %s. De bijtelling is %s van de cataloguswaarde. Bereken de bijtelling." % (p.n, ek(C), pc(bt)),
                  "(%s : 100) × %s = %s" % (g(bt), g(C), g(BT))),
              bedrag(BT, "Bijtelling dit jaar")],
             ["(%s : 100) × %s = %s" % (g(bt), g(C), ek(BT))]),
        deel("b", "Wordt het belastbaar inkomen van %s volgend jaar hoger of lager? Met hoeveel euro?" % p.n,
             [keuze("Het belastbaar inkomen wordt", HL, 1), bedrag(d, "Verschil")],
             ["De bijtelling vervalt. Die telde %s bij het inkomen op. Het belastbaar inkomen wordt dus %s lager." % (p.n, ek(BT)),
              "De reiskosten zijn een nieuwe aftrekpost. Het belastbaar inkomen wordt nog eens %s lager." % ek(OV),
              "Samen: %s + %s = %s lager" % (g(BT), g(OV), ek(d))]),
        deel("c", "Bereken het belastbaar inkomen van %s van volgend jaar." % p.n, [bedrag(B0 - d, "Belastbaar inkomen volgend jaar")],
             ["%s − %s = %s" % (g(B0), g(d), ek(B0 - d))])],
        tekst="Het belastbaar inkomen van %s is dit jaar %s. %s rijdt dit jaar in een auto van de zaak en gebruikt die ook privé. De cataloguswaarde is %s. "
              "De bijtelling is %s van de cataloguswaarde. Volgend jaar levert %s de auto in. %s reist dan met het openbaar vervoer naar %s werk. Dat kost %s per jaar. "
              "Verder verandert er niets." % (p.n, ek(B0), p.Hij, ek(C), pc(bt), p.n, p.Hij, p.zijn, ek(OV)))


# ------------------------------------------------------------------ belastbaar inkomen: het begrip
def belastbaar_begrip(b):
    r = random.Random(619)
    q = mensen(6191, 5)

    # 1 ster
    b.indeel("belastbaar", 1, "Optellen of aftrekken?",
             "Je berekent het belastbaar inkomen. Kies bij elk bedrag: tel je het op of trek je het af?", ["Optellen", "Aftrekken"], [
                 ("Het vakantiegeld", 0),
                 ("De hypotheekrente", 1),
                 ("Het eigenwoningforfait", 0),
                 ("Giften aan goede doelen", 1),
                 ("De bijtelling van een auto van de zaak", 0),
                 ("Reiskosten met het openbaar vervoer naar je werk", 1)],
             ["Optellen: wat je verdient (loon en vakantiegeld) en de plusposten eigenwoningforfait en bijtelling.",
              "Aftrekken: de aftrekposten, zoals hypotheekrente, giften aan goede doelen en reiskosten met het openbaar vervoer naar je werk."])
    p = q[0]
    B = kies(lambda: trek(r, 36000, 46000, 100), BEKEND)
    b.mc("belastbaar", 1, "Het belastbaar inkomen van %s is %s. Wat betekent dat?" % (p.n, ek(B)),
         "Over %s wordt %s belasting berekend" % (ek(B), p.zijn),
         ["%s moet dit jaar %s belasting betalen" % (p.Hij, ek(B)), "%s houdt dit jaar netto %s over" % (p.Hij, ek(B)),
          "%s heeft dit jaar %s aan aftrekposten" % (p.Hij, ek(B))],
         "Het belastbaar inkomen is het inkomen waarover de belasting wordt berekend. Het is niet de belasting zelf.")

    # 2 sterren
    b.gf("belastbaar", 2, [("Het eigenwoningforfait bereken je over de WOZ-waarde van het huis.", True),
                           ("De hypotheekrente bereken je over de WOZ-waarde van het huis.", False),
                           ("Het vakantiegeld bereken je over het jaarloon.", True),
                           ("Reiskosten met het openbaar vervoer naar je werk tel je bij je inkomen op.", False)],
         ["Eigenwoningforfait: (0,35 : 100) × WOZ-waarde.", "Hypotheekrente: (rentepercentage : 100) × hypotheekschuld.",
          "Vakantiegeld: (8 : 100) × jaarloon.", "Reiskosten met het openbaar vervoer naar je werk zijn een aftrekpost. Die trek je af."])
    p = q[1]
    B = kies(lambda: trek(r, 34000, 52000, 10), BEKEND)
    G = trek(r, 250, 750, 50)
    b.mc("belastbaar", 2, "%s heeft %s belastbaar inkomen berekend: %s. Dan ziet %s dat %s een gift van %s aan een goed doel is vergeten. "
                          "Wat is het juiste belastbaar inkomen van %s?" % (p.n, p.zijn, ek(B), p.hij, p.hij, ek(G), p.n),
         ek(B - G), [ek(B + G), ek(B), ek(B - 2 * G)],
         "Een gift aan een goed doel is een aftrekpost. Die trek je af: %s − %s = %s." % (g(B), g(G), ek(B - G)))

    # 3 sterren
    st = kies(lambda: trek(r, 80, 220, 10), {x for x in range(80, 230, 10) if 12 * x in BEKEND})
    b.gf("belastbaar", 3, [("Een 13e maand maakt het belastbaar inkomen hoger.", True),
                           ("Als de WOZ-waarde van je huis stijgt, wordt je belastbaar inkomen lager.", False),
                           ("Reiskosten met het openbaar vervoer naar je werk maken je belastbaar inkomen lager.", True),
                           ("Wie minder hypotheekrente betaalt, krijgt een lager belastbaar inkomen.", False)],
         ["Een 13e maand is extra loon. Het inkomen wordt hoger.",
          "Een hogere WOZ-waarde geeft een hoger eigenwoningforfait. Dat tel je op. Het belastbaar inkomen wordt hoger.",
          "Reiskosten met het openbaar vervoer naar je werk zijn een aftrekpost. Die trek je af.",
          "Minder hypotheekrente betekent minder aftrek. Het belastbaar inkomen wordt hoger."],
         tekst="Bij elke stelling blijft de rest gelijk.")
    p = q[2]
    E = procent(EWF, kies(lambda: trek(r, 240000, 440000, 20000), WOZ_BEKEND))
    H = kies(lambda: trek(r, 5200, 8800, 100), BEKEND)
    d = heel(H - E)
    assert d > 0
    zin = "%s belastbaar inkomen wordt %%s %%s" % p.Zijn
    b.mc("belastbaar", 3, "%s verhuist van een huurhuis naar een koophuis. Bij het koophuis hoort een eigenwoningforfait van %s per jaar. "
                          "%s betaalt %s hypotheekrente per jaar. Verder verandert er niets. Wat gebeurt er met %s belastbaar inkomen?"
                          % (p.n, ek(E), p.Hij, ek(H), p.zijn),
         zin % (ek(d), "lager"), [zin % (ek(d), "hoger"), zin % (ek(H + E), "lager"), zin % (ek(E), "hoger")],
         "Het eigenwoningforfait telt %s op: %s. De hypotheekrente trekt %s af: %s. %s − %s = %s. %s belastbaar inkomen wordt dus %s lager."
         % (p.n, ek(E), p.hij, ek(H), g(H), g(E), ek(d), p.Zijn, ek(d)))


# ------------------------------------------------------------------ box 1, 1 ster: alles in schijf 1, of verdelen over schijf 1 en 2
def box1_1(b):
    r = random.Random(621)
    ps = mensen(6211, 6)
    gebruikt = set()
    for p in ps[:3]:
        I = inkomen_schijf(r, 1, gebruikt)
        T = procent(T1, I)
        assert box1(I) == ([T, 0, 0], T)
        b.reken("box1", 1, "Alles in schijf 1", [
            deel("a", "In welke schijven valt het inkomen van %s?" % p.n,
                 [keuze("Het inkomen valt", ["alleen in schijf 1", "in schijf 1 en 2", "in schijf 1, 2 en 3"], 0)],
                 ["%s is minder dan %s. Het hele inkomen valt in schijf 1." % (ek(I), ek(G1))]),
            deel("b", "Bereken de belasting van %s in box 1." % p.n,
                 [form(F_PCT, FORM_SCHIJF),
                  ber("%s heeft een belastbaar inkomen van %s. Alles valt in schijf 1. Het tarief van schijf 1 is %s. Bereken de belasting in box 1." % (p.n, ek(I), pc(T1)),
                      "(%s : 100) × %s = %s" % (g(T1), g(I), g(T))),
                  bedrag(T, "Belasting box 1")],
                 [F_PCT, "(%s : 100) × %s = %s" % (g(T1), g(I), ek(T))])],
            tekst="%s heeft dit jaar een belastbaar inkomen van %s. %s" % (p.n, ek(I), AFRONDEN), tabel=SCHIJVEN)
    for p in ps[3:]:
        I = inkomen_schijf(r, 2, gebruikt)
        s = verdeel(I)
        b.reken("box1", 1, "Hoeveel valt in schijf 2?", [
            deel("a", "Hoeveel euro van het inkomen valt in schijf 1? En hoeveel euro valt in schijf 2?",
                 [bedrag(s[0], "In schijf 1"), bedrag(s[1], "In schijf 2")],
                 ["Schijf 1 loopt eerst vol: %s." % ek(G1), "De rest valt in schijf 2: %s − %s = %s" % (g(I), g(G1), ek(s[1]))]),
            deel("b", "Welk percentage belasting betaalt %s over het deel in schijf 2?" % p.n,
                 [keuze("Over het deel in schijf 2 betaalt %s" % p.n, [pc(T1), pc(T2), pc(T3)], 1)],
                 ["In de tabel staat bij schijf 2: %s." % pc(T2), "Over de eerste %s betaalt %s %s." % (ek(G1), p.n, pc(T1))])],
            tekst="%s heeft dit jaar een belastbaar inkomen van %s." % (p.n, ek(I)), tabel=SCHIJVEN)


# ------------------------------------------------------------------ box 1, 2 sterren: verdelen, belasting per schijf, optellen
def box1_2(b):
    r = random.Random(622)
    gebruikt = set()
    for i, p in enumerate(mensen(6221, 6)):
        drie = i in (2, 5)
        I = inkomen_schijf(r, 3 if drie else 2, gebruikt)
        s, bel, tot, uit, model = box1_stappen(I)
        if drie:
            uit_a = ["Schijf 1 is vol: %s." % ek(G1), "Schijf 2 is vol: %s − %s = %s" % (g(G2), g(G1), ek(s[1])),
                     "Schijf 3: %s − %s = %s" % (g(I), g(G2), ek(s[2]))]
            vraag_b = "Bereken de belasting in schijf 1, in schijf 2 en in schijf 3."
            ai = "%s heeft %s in schijf 1 (tarief %s), %s in schijf 2 (tarief %s) en %s in schijf 3 (tarief %s)." % (p.n, ek(s[0]), pc(T1), ek(s[1]), pc(T2), ek(s[2]), pc(T3))
            velden_b = [bedrag(bel[0], "Belasting schijf 1"), bedrag(bel[1], "Belasting schijf 2"), bedrag(bel[2], "Belasting schijf 3")]
        else:
            uit_a = ["Schijf 1 is vol: %s." % ek(G1), "Schijf 2: %s − %s = %s" % (g(I), g(G1), ek(s[1])),
                     "Schijf 3: %s, want %s is minder dan %s." % (ek(0), ek(I), ek(G2))]
            vraag_b = "Bereken de belasting in schijf 1 en in schijf 2."
            ai = "%s heeft %s in schijf 1 (tarief %s) en %s in schijf 2 (tarief %s)." % (p.n, ek(s[0]), pc(T1), ek(s[1]), pc(T2))
            velden_b = [bedrag(bel[0], "Belasting schijf 1"), bedrag(bel[1], "Belasting schijf 2")]
        n = 3 if drie else 2
        b.reken("box1", 2, "De belasting van %s in box 1" % p.n, [
            deel("a", "Hoeveel euro van het inkomen valt in schijf 1, in schijf 2 en in schijf 3? Zit er niets in een schijf? Vul dan 0 in.",
                 [bedrag(s[0], "In schijf 1"), bedrag(s[1], "In schijf 2"), bedrag(s[2], "In schijf 3")], uit_a),
            deel("b", vraag_b,
                 [form(F_PCT, FORM_SCHIJF),
                  ber(ai + " Bereken de belasting in elke schijf. Rond per schijf naar beneden af op hele euro's.", model.rsplit(", ", 1)[0])] + velden_b,
                 [F_PCT] + uit[:n]),
            deel("c", "Bereken de totale belasting van %s in box 1." % p.n, [bedrag(tot, "Belasting box 1")],
                 ["%s = %s" % (som(bel[:n]), ek(tot))])],
            tekst="%s heeft dit jaar een belastbaar inkomen van %s. %s" % (p.n, ek(I), AFRONDEN), tabel=SCHIJVEN)


# ------------------------------------------------------------------ box 1, 3 sterren: schijf 3 met een extra denkstap
def duidelijk(deel_, geheel):
    """Is (deel : geheel) × 100 op 1 decimaal een duidelijke uitkomst? Niet op de rand van afronden en niet toevallig gelijk aan een tarief uit de tabel."""
    x = D(deel_) / D(geheel) * 100
    return abs((x * 10) % 1 - D("0.5")) > D("0.05") and rnd(x, 1) not in (T1, T2, T3)


def gemiddeld(deel_, geheel):
    """(deel : geheel) × 100 op 1 decimaal."""
    assert duidelijk(deel_, geheel), (deel_, geheel)
    return rnd(D(deel_) / D(geheel) * 100, 1)


def box1_3(b):
    r = random.Random(623)
    ps = mensen(6231, 9)
    gebruikt = set()

    # soort 1: het gemiddelde percentage
    for p in ps[:2]:
        while True:
            I = inkomen_schijf(r, 3, set())
            if I in gebruikt:
                continue
            s, bel, tot, uit, model = box1_stappen(I)
            if duidelijk(tot, I):
                gebruikt.add(I)
                break
        P = gemiddeld(tot, I)
        b.reken("box1", 3, "Hoeveel procent betaalt %s gemiddeld?" % p.n, [
            deel("a", "Hoeveel euro van het inkomen van %s valt in schijf 3?" % p.n, [bedrag(s[2], "In schijf 3")],
                 ["Schijf 1 en schijf 2 zijn vol. In elk zit %s." % ek(G1), "Schijf 3: %s − %s = %s" % (g(I), g(G2), ek(s[2]))]),
            deel("b", "Bereken de belasting in schijf 3. Bereken daarna de totale belasting van %s in box 1." % p.n,
                 [ber("%s heeft een belastbaar inkomen van %s. In schijf 1 (tarief %s) en schijf 2 (tarief %s) zit elk %s. In schijf 3 (tarief %s) zit %s. "
                      "Bereken de belasting per schijf, naar beneden afgerond op hele euro's, en de totale belasting in box 1." % (p.n, ek(I), pc(T1), pc(T2), ek(G1), pc(T3), ek(s[2])),
                      model),
                  bedrag(bel[2], "Belasting schijf 3"), bedrag(tot, "Belasting box 1")],
                 uit),
            deel("c", "Hoeveel procent van %s belastbaar inkomen betaalt %s gemiddeld aan belasting in box 1? Rond af op 1 decimaal." % (p.zijn, p.n),
                 [ber("%s betaalt %s belasting in box 1 over een belastbaar inkomen van %s. Bereken hoeveel procent van het belastbaar inkomen dat is. Rond af op 1 decimaal." % (p.n, ek(tot), ek(I)),
                      "(%s : %s) × 100 = %s" % (g(tot), g(I), g(P, 1))),
                  num(P, "Gemiddeld percentage", eenh="%", tol=0.05)],
                 [F_DEEL, "(%s : %s) × 100 = %s" % (g(tot), g(I), pc(P, 1)),
                  "Dat is veel minder dan %s. Alleen over het deel in schijf 3 betaalt %s %s." % (pc(T3), p.n, pc(T3))])],
            tekst="%s heeft dit jaar een belastbaar inkomen van %s. %s" % (p.n, ek(I), AFRONDEN), tabel=SCHIJVEN)

    # soort 2: een loonsverhoging, van schijf 2 naar schijf 3
    verhogingen = set()   # elke opgave een andere verhoging
    for p in ps[2:4]:
        while True:
            I1 = inkomen_schijf(r, 2, set(), lo=68000, hi=76400)
            V = kies(lambda: trek(r, 3600, 9800, 200), BEKEND)
            I2 = I1 + V
            d2, d3 = G2 - I1, I2 - G2
            if I2 in BEKEND or I1 in gebruikt or I2 in gebruikt or V in verhogingen or d3 < 1000 or d2 < 600:
                continue
            if duidelijk(d2 * T2 / 100 + d3 * T3 / 100, V):
                gebruikt.update((I1, I2))
                verhogingen.add(V)
                break
        t2, t3 = procent(T2, d2), procent(T3, d3)
        TV = t2 + t3
        assert box1(I2)[1] - box1(I1)[1] == TV and d2 + d3 == V
        P = gemiddeld(TV, V)
        b.reken("box1", 3, "Loonsverhoging voor %s" % p.n, [
            deel("a", "Hoeveel euro van de verhoging valt in schijf 2? En hoeveel euro valt in schijf 3?",
                 [bedrag(d2, "Van de verhoging in schijf 2"), bedrag(d3, "Van de verhoging in schijf 3")],
                 ["De verhoging is %s − %s = %s." % (g(I2), g(I1), ek(V)), "In schijf 2 kan nog bij: %s − %s = %s" % (g(G2), g(I1), ek(d2)),
                  "De rest valt in schijf 3: %s − %s = %s" % (g(I2), g(G2), ek(d3))]),
            deel("b", "Bereken hoeveel belasting %s in box 1 betaalt over de verhoging." % p.n,
                 [ber("Het belastbaar inkomen van %s stijgt van %s naar %s. Van de verhoging valt %s in schijf 2 (tarief %s) en %s in schijf 3 (tarief %s). "
                      "Bereken de belasting in box 1 over de verhoging." % (p.n, ek(I1), ek(I2), ek(d2), pc(T2), ek(d3), pc(T3)),
                      "(%s : 100) × %s = %s, (%s : 100) × %s = %s, %s + %s = %s" % (g(T2), g(d2), g(t2), g(T3), g(d3), g(t3), g(t2), g(t3), g(TV))),
                  bedrag(TV, "Belasting over de verhoging")],
                 ["Schijf 2: (%s : 100) × %s = %s" % (g(T2), g(d2), ek(t2)), "Schijf 3: (%s : 100) × %s = %s" % (g(T3), g(d3), ek(t3)),
                  "Samen: %s + %s = %s" % (g(t2), g(t3), ek(TV)),
                  "Controle: de belasting bij %s is %s. Bij %s is dat %s. Het verschil is %s." % (ek(I2), ek(box1(I2)[1]), ek(I1), ek(box1(I1)[1]), ek(TV))]),
            deel("c", "Hoeveel procent van de verhoging betaalt %s aan belasting in box 1? Rond af op 1 decimaal." % p.n,
                 [ber("%s krijgt %s loonsverhoging en betaalt daarover %s belasting in box 1. Bereken hoeveel procent van de verhoging dat is. Rond af op 1 decimaal." % (p.n, ek(V), ek(TV)),
                      "(%s : %s) × 100 = %s" % (g(TV), g(V), g(P, 1))),
                  num(P, "Percentage van de verhoging", eenh="%", tol=0.05)],
                 [F_DEEL, "(%s : %s) × 100 = %s" % (g(TV), g(V), pc(P, 1)),
                  "Dat ligt tussen %s en %s. Een deel van de verhoging valt in schijf 2 en een deel in schijf 3." % (pc(T2), pc(T3))])],
            tekst="%s krijgt een loonsverhoging. %s belastbaar inkomen stijgt daardoor van %s naar %s. %s" % (p.n, p.Zijn, ek(I1), ek(I2), AFRONDEN), tabel=SCHIJVEN)

    def paar(lo, hi):
        """Een inkomen in schijf 2 en het dubbele daarvan in schijf 3, allebei nog niet gebruikt."""
        while True:
            A = inkomen_schijf(r, 2, set(), lo=lo, hi=hi)
            if 2 * A in BEKEND or A in gebruikt or 2 * A in gebruikt:
                continue
            assert verdeel(2 * A)[2] > 0
            gebruikt.update((A, 2 * A))
            return A

    # soort 3: twee keer zo veel inkomen, ook twee keer zo veel belasting?
    p, q = ps[4], ps[5]
    A = paar(42000, 58000)
    sa, bela, ta, uita, modela = box1_stappen(A)
    sb, belb, tb, uitb, modelb = box1_stappen(2 * A)
    assert tb > 2 * ta
    b.reken("box1", 3, "Twee keer zo veel inkomen", [
        deel("a", "Bereken de belasting van %s in box 1." % p.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bereken met de schijven (t/m %s: %s, t/m %s: %s, daarboven %s) de belasting in box 1. Rond per schijf naar beneden af op hele euro's."
                  % (p.n, ek(A), ek(G1), pc(T1), ek(G2), pc(T2), pc(T3)), "%s − %s = %s, " % (g(A), g(G1), g(sa[1])) + modela),
              bedrag(ta, "Belasting van %s" % p.n)],
             ["In schijf 2: %s − %s = %s" % (g(A), g(G1), ek(sa[1]))] + uita),
        deel("b", "Bereken de belasting van %s in box 1." % q.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bereken met de schijven (t/m %s: %s, t/m %s: %s, daarboven %s) de belasting in box 1. Rond per schijf naar beneden af op hele euro's."
                  % (q.n, ek(2 * A), ek(G1), pc(T1), ek(G2), pc(T2), pc(T3)), "%s − %s = %s, " % (g(2 * A), g(G2), g(sb[2])) + modelb),
              bedrag(tb, "Belasting van %s" % q.n)],
             ["In schijf 3: %s − %s = %s" % (g(2 * A), g(G2), ek(sb[2]))] + uitb),
        deel("c", "Betaalt %s ook twee keer zo veel belasting als %s? Leg met de schijven uit hoe dat komt." % (q.n, p.n),
             [keuze("%s betaalt" % q.n, ["precies twee keer zo veel", "meer dan twee keer zo veel", "minder dan twee keer zo veel"], 1),
              open_("%s %s heeft een belastbaar inkomen van %s en betaalt %s belasting in box 1. %s heeft een belastbaar inkomen van %s en betaalt %s. Dat is meer dan twee keer zo veel belasting. "
                    "Leg met de schijven uit hoe dat komt." % (SCHIJFTEKST, p.n, ek(A), ek(ta), q.n, ek(2 * A), ek(tb)), "Hoe komt dat?",
                    "Bij %s valt een groter deel van het inkomen in schijf 2 en schijf 3. Daar zijn de percentages hoger: %s en %s. Bij %s valt het grootste deel in schijf 1 (%s)."
                    % (q.n, pc(T2), pc(T3), p.n, pc(T1)),
                    ["bij %s valt een groter deel van het inkomen in een hogere schijf (schijf 2 of schijf 3), en daar is het percentage hoger" % q.n])],
             ["Twee keer de belasting van %s: 2 × %s = %s" % (p.n, g(ta), ek(2 * ta)), "%s betaalt %s. Dat is meer dan twee keer zo veel." % (q.n, ek(tb)),
              "Bij %s valt een groter deel van het inkomen in schijf 2 en schijf 3. Daar zijn de percentages hoger: %s en %s." % (q.n, pc(T2), pc(T3))])],
        tekst="%s heeft een belastbaar inkomen van %s. %s heeft een belastbaar inkomen van %s. Dat is precies twee keer zo veel. %s" % (p.n, ek(A), q.n, ek(2 * A), AFRONDEN),
        tabel=SCHIJVEN)

    # soort 4: één inkomen of twee inkomens die samen even hoog zijn
    p, q, q2 = ps[6], ps[7], ps[8]
    A = paar(44000, 58000)
    sa, bela, ta, uita, modela = box1_stappen(A)
    sb, belb, tb, uitb, modelb = box1_stappen(2 * A)
    assert tb > 2 * ta
    b.reken("box1", 3, "Eén inkomen of twee inkomens?", [
        deel("a", "Bereken de belasting van %s in box 1." % p.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bereken met de schijven (t/m %s: %s, t/m %s: %s, daarboven %s) de belasting in box 1. Rond per schijf naar beneden af op hele euro's."
                  % (p.n, ek(2 * A), ek(G1), pc(T1), ek(G2), pc(T2), pc(T3)), "%s − %s = %s, " % (g(2 * A), g(G2), g(sb[2])) + modelb),
              bedrag(tb, "Belasting van %s" % p.n)],
             ["In schijf 3: %s − %s = %s" % (g(2 * A), g(G2), ek(sb[2]))] + uitb),
        deel("b", "Bereken de belasting van %s in box 1." % q.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bereken met de schijven (t/m %s: %s, t/m %s: %s, daarboven %s) de belasting in box 1. Rond per schijf naar beneden af op hele euro's."
                  % (q.n, ek(A), ek(G1), pc(T1), ek(G2), pc(T2), pc(T3)), "%s − %s = %s, " % (g(A), g(G1), g(sa[1])) + modela),
              bedrag(ta, "Belasting van %s" % q.n)],
             ["In schijf 2: %s − %s = %s" % (g(A), g(G1), ek(sa[1]))] + uita),
        deel("c", "%s betaalt evenveel belasting als %s. Wie betaalt de meeste belasting in box 1: %s alleen, of %s en %s samen? Hoeveel euro meer?" % (q2.n, q.n, p.n, q.n, q2.n),
             [keuze("De meeste belasting betaalt", ["%s alleen" % p.n, "%s en %s samen" % (q.n, q2.n)], 0),
              ber("%s betaalt %s belasting in box 1. %s en %s betalen elk %s. Bereken hoeveel euro %s meer betaalt dan %s en %s samen."
                  % (p.n, ek(tb), q.n, q2.n, ek(ta), p.n, q.n, q2.n),
                  "2 × %s = %s, %s − %s = %s" % (g(ta), g(2 * ta), g(tb), g(2 * ta), g(tb - 2 * ta))),
              bedrag(tb - 2 * ta, "Verschil")],
             ["%s en %s samen: 2 × %s = %s" % (q.n, q2.n, g(ta), ek(2 * ta)), "%s alleen: %s" % (p.n, ek(tb)),
              "Verschil: %s − %s = %s" % (g(tb), g(2 * ta), ek(tb - 2 * ta)),
              "%s en %s betalen elk %s over hun eerste %s. %s kan dat maar één keer. Bij %s valt meer in schijf 2 en schijf 3."
              % (q.n, q2.n, pc(T1), ek(G1), p.n, p.hem)])],
        tekst="%s heeft een belastbaar inkomen van %s. %s en %s hebben elk een belastbaar inkomen van %s. Samen is dat ook %s. %s"
              % (p.n, ek(2 * A), q.n, q2.n, ek(A), ek(2 * A), AFRONDEN),
        tabel=SCHIJVEN)


# ------------------------------------------------------------------ box 1: het begrip
def box1_begrip(b):
    r = random.Random(629)
    q = mensen(6291, 6)

    # 1 ster
    I = inkomen_schijf(r, 1, set(), lo=24000, hi=36000)
    b.gf("box1", 1, [("Je inkomen vult eerst schijf 1. Daarna komt schijf 2.", True),
                     ("Van een belastbaar inkomen van %s valt een deel in schijf 1 en een deel in schijf 2." % ek(G1 + 10000), True),
                     ("In schijf 3 betaal je het laagste percentage.", False),
                     ("Bij een belastbaar inkomen van %s betaal je ook belasting in schijf 2." % ek(I), False)],
         ["De schijven lopen van onder naar boven vol: eerst schijf 1, dan schijf 2, dan schijf 3. In schijf 1 past hooguit %s. Wat daarboven komt, valt in schijf 2." % ek(G1),
          "Schijf 3 heeft het hoogste percentage: %s." % pc(T3),
          "%s is minder dan %s. Dat inkomen valt helemaal in schijf 1." % (ek(I), ek(G1))],
         tekst=SCHIJFTEKST)
    b.mc("box1", 1, "In schijf 3 is het tarief %s. Over welk deel van je belastbaar inkomen betaal je dat percentage?" % pc(T3),
         "Over het deel boven %s" % ek(G2),
         ["Over je hele belastbaar inkomen", "Over het deel onder %s" % ek(G1), "Over het deel tot %s" % ek(G2)],
         "Alleen het deel van je inkomen boven %s valt in schijf 3. Over de rest betaal je %s en %s." % (ek(G2), pc(T1), pc(T2)))

    # 2 sterren
    b.mc("box1", 2, "Schijf 2 loopt van %s t/m %s. Hoeveel euro van je inkomen past er hooguit in schijf 2?" % (ek(G1), ek(G2)),
         ek(G2 - G1), [ek(G2), ek(G2 + G1), ek(T2 * 1000)],
         "%s − %s = %s. Meer past er niet in schijf 2." % (g(G2), g(G1), ek(G2 - G1)))
    p = q[0]
    while True:   # een bedrag in schijf 2 waarbij de belasting op ,75 eindigt: daar zie je het afronden goed
        s2 = trek(r, 6050, 24950, 50)
        ruw = s2 * T2 / 100
        if ruw % 1 == D("0.75") and s2 not in BEKEND and G1 + s2 not in BEKEND:
            break
    b.mc("box1", 2, "%s heeft %s in schijf 2. Op de rekenmachine staat voor de belasting in schijf 2: %s. Je rondt per schijf naar beneden af, in je eigen voordeel. Welk bedrag schrijft %s op?" % (p.n, ek(s2), g(ruw, 2), p.n),
         ek(omlaag(ruw)), [ek(omlaag(ruw) + 1), ek(rnd(ruw, -1)), ek(ruw)],
         "Je rondt de belasting per schijf naar beneden af op hele euro's. Dat is in je eigen voordeel: %s wordt %s." % (g(ruw, 2), ek(omlaag(ruw))))
    I = G1 + 21000
    assert I not in BEKEND and verdeel(I)[1] not in BEKEND
    b.gf("box1", 2, [("Bij een belastbaar inkomen van %s zit er %s in schijf 2." % (ek(I), ek(verdeel(I)[1])), True),
                     ("Iemand met een belastbaar inkomen van %s betaalt over het hele bedrag %s." % (ek(I), pc(T2)), False),
                     ("Over een volle schijf 2 betaal je %s belasting." % ek(procent(T2, G2 - G1)), True),
                     ("Bij een belastbaar inkomen van %s is schijf 1 nog niet vol." % ek(I), False)],
         ["Schijf 1 loopt eerst vol: %s. De rest valt in schijf 2: %s − %s = %s." % (ek(G1), g(I), g(G1), ek(verdeel(I)[1])),
          "Over het deel in schijf 1 betaal je %s. Alleen over het deel in schijf 2 betaal je %s." % (pc(T1), pc(T2)),
          "Volle schijf 2: (%s : 100) × %s = %s." % (g(T2), g(G2 - G1), ek(procent(T2, G2 - G1)))],
         tekst=SCHIJFTEKST)

    # 3 sterren
    p = q[1]
    I = inkomen_schijf(r, 3, set(), lo=88000, hi=99000)
    s3 = verdeel(I)[2]
    b.uitleg("box1", 3, "Betaalt %s %s over alles?" % (p.n, pc(T3)),
             "Leg uit waarom dat niet klopt. Schrijf op over welk bedrag %s %s betaalt. Schrijf ook op wat %s over de rest betaalt." % (p.n, pc(T3), p.hij),
             "Waarom klopt dat niet?",
             "%s betaalt alleen %s over het deel boven %s. Dat is %s − %s = %s. Over de eerste %s betaalt %s %s. Over de volgende %s betaalt %s %s."
             % (p.n, pc(T3), ek(G2), g(I), g(G2), ek(s3), ek(G1), p.hij, pc(T1), ek(G2 - G1), p.hij, pc(T2)),
             ["%s alleen over het deel boven %s (dat is %s)" % (pc(T3), ek(G2), ek(s3)),
              "over de rest betaalt %s minder: %s in schijf 1 en %s in schijf 2" % (p.hij, pc(T1), pc(T2))],
             tekst="%s %s heeft een belastbaar inkomen van %s. %s zegt: “Ik zit in schijf 3. Dus ik betaal %s belasting over mijn hele inkomen.”"
                   % (SCHIJFTEKST, p.n, ek(I), p.Hij, pc(T3)))
    while True:   # een inkomen net in schijf 3; ook het deel in schijf 3 is geen bedrag uit de dia's
        I = inkomen_schijf(r, 3, set(), lo=78000, hi=84000)
        if verdeel(I)[2] not in BEKEND:
            break
    vol = box1(G2)[1]
    b.gf("box1", 3, [("Iemand met een belastbaar inkomen van %s betaalt over %s het tarief van schijf 3." % (ek(I), ek(verdeel(I)[2])), True),
                     ("Bij een belastbaar inkomen van precies %s betaal je %s belasting in box 1." % (ek(G2), ek(vol)), True),
                     ("Iemand in schijf 3 betaalt gemiddeld meer dan %s belasting over het belastbaar inkomen." % pc(T3), False)],
         ["In schijf 3 zit alleen het deel boven %s: %s − %s = %s." % (ek(G2), g(I), g(G2), ek(verdeel(I)[2])),
          "Bij %s zijn schijf 1 en schijf 2 precies vol: %s = %s." % (ek(G2), som(box1(G2)[0][:2]), ek(vol)),
          "Het gemiddelde ligt altijd onder %s, want over een groot deel van het inkomen betaal je minder." % pc(T3)],
         tekst=SCHIJFTEKST + " " + AFRONDEN)
    w = q[2:6]
    lijst = [inkomen_schijf(r, 1, set(), lo=22000, hi=30000), G1, inkomen_schijf(r, 2, set(), lo=56000, hi=64000)]
    while True:   # het percentage in de uitleg ligt niet op de rand van afronden
        hoog = inkomen_schijf(r, 3, set(), lo=86000, hi=96000)
        if duidelijk(box1(hoog)[1], hoog):
            break
    lijst.append(hoog)
    pcts = [box1(x)[1] / x * 100 for x in lijst]
    assert pcts[3] > pcts[2] > pcts[1] and pcts[3] > pcts[0]
    opt = ["%s, met een belastbaar inkomen van %s" % (x.n, ek(i)) for x, i in zip(w, lijst)]
    b.mc("box1", 3, "Vier mensen betalen belasting in box 1. %s Wie betaalt gemiddeld het hoogste percentage belasting over het belastbaar inkomen?" % SCHIJFTEKST,
         opt[3], opt[:3],
         "Hoe hoger het inkomen, hoe groter het deel dat in schijf 2 en schijf 3 valt. Daar zijn de percentages hoger. %s betaalt gemiddeld %s, %s betaalt %s."
         % (w[3].n, pc(rnd(pcts[3], 1), 1), w[0].n, pc(rnd(pcts[0], 1), 1)))
