# Vragenbank H6 (4 mavo), deel c: de vier theorie-onderwerpen van 6.1 en 6.2.
# Onderwerpen: loonheffing (loonheffing, brutoloon en nettoloon), aftrek (boxen, aftrekposten en eigenwoningforfait),
#              stelsel (progressief, proportioneel en degressief) en korting (heffingskortingen).
# Bron: de dia's, werkbladen, begrippen en nakijkbladen van de docent (versies 2026, belastingjaar 2025).
# Alles is nieuw geschreven: andere situaties, namen en getallen dan de werkbladen, de oefentoetsen en de quiz in de leeromgeving.
# Dit zijn theorie-onderwerpen. Het rekenwerk van belastbaar inkomen, box 1, box 3 en te betalen belasting staat in vb6a en vb6b.
# Waar hier toch een som staat, rekent het script alle bedragen en uitkomsten uit met Decimal en een vaste seed.
# Afspraken: box 1 per schijf naar beneden afronden op hele euro's; geld op 2 decimalen, procenten op 1 decimaal.
import random
from decimal import Decimal as D, ROUND_FLOOR
from vragenbank import num, keuze, form, ber, open_, deel, g, eu, ek, pc, rnd, F_DEEL
from vbhulp import personen, cent, heel

# Namen en bedragen die al in de werkbladen, de dia's of de oefentoetsen van dit hoofdstuk staan: die gebruiken we niet.
VERMIJD = {"Lotte", "Milan", "Daan", "Sanne", "Sem", "Yara", "Yasin", "Kim", "Willem"}
MIJD_INKOMEN = {D(x) for x in (25000, 30000, 31250, 34000, 40000, 44800, 45600, 48500, 50000, 50600, 57000, 57900, 70000, 72000,
                               75000, 75500, 78000, 80000, 82000, 85000, 86000, 90000, 92600, 100000, 115500)}
MIJD_RENTE = {D(x) for x in (4200, 5184, 5520, 6000, 6120, 6435, 6440, 6500, 8000, 8680)}
MIJD_EWF = {D(x) for x in (700, 1050, 1225, 1330, 1400, 1500, 1770, 1800)}

EWF = D("0.35")                                  # eigenwoningforfait: 0,35% van de WOZ-waarde
G1, G2 = D(38400), D(76800)                      # grenzen van schijf 1 en schijf 2
T1, T2, T3 = D("35.8"), D("37.5"), D("49.5")     # tarieven van de drie schijven
SCHIJVEN = [["Schijf", "Belastbaar inkomen", "Tarief"],
            ["1", "t/m %s" % ek(G1), pc(T1)],
            ["2", "%s t/m %s" % (ek(G1), ek(G2)), pc(T2)],
            ["3", "boven %s" % ek(G2), pc(T3)]]
SCHIJFTEKST = "Schijf 1 loopt t/m %s (%s). Schijf 2 loopt van %s t/m %s (%s). Daarboven geldt schijf 3 (%s)." % (
    ek(G1), pc(T1), ek(G1), ek(G2), pc(T2), pc(T3))
STELSELS = ["Progressief", "Proportioneel", "Degressief"]


def vul(b):
    loonheffing(b)
    aftrek(b)
    stelsel(b)
    korting(b)


# ------------------------------------------------------------------ hulp
def mensen(seed, k):
    """k personen uit vbhulp, zonder de namen uit het materiaal van de docent. Elk onderwerp heeft één lijst: geen naam komt er twee keer in voor."""
    q = [p for p in personen(seed, k + len(VERMIJD)) if p.n not in VERMIJD][:k]
    assert len(q) == k and len({p.n for p in q}) == k
    return q


def gb(x):
    """Getal in een som: 2.450 of 2.487,35."""
    x = D(x)
    return g(x) if x == x.to_integral_value() else g(x, 2)


def procent(pct, bedrag):
    """(percentage : 100) × bedrag. Stopt als de uitkomst geen heel bedrag is."""
    x = D(pct) * D(bedrag) / 100
    assert x == x.to_integral_value(), (pct, bedrag)
    return x.quantize(D(1))


def randgeval(deel_, geheel):
    """True als (deel : geheel) × 100 vlak bij een afrondgrens van 1 decimaal ligt."""
    x = D(deel_) / D(geheel) * 1000
    return abs(x % 1 - D("0.5")) <= D("0.05")


def aandeel(deel_, geheel):
    """(deel : geheel) × 100, afgerond op 1 decimaal."""
    assert not randgeval(deel_, geheel), (deel_, geheel)
    return rnd(D(deel_) / D(geheel) * 100, 1)


def omlaag(x):
    return x.to_integral_value(rounding=ROUND_FLOOR)


def box1(i):
    """Belasting in box 1: per schijf naar beneden afgerond op hele euro's."""
    i = D(i)
    s1, s2, s3 = min(i, G1), max(D(0), min(i, G2) - G1), max(D(0), i - G2)
    return omlaag(s1 * T1 / 100) + omlaag(s2 * T2 / 100) + omlaag(s3 * T3 / 100)


def soort_stelsel(p_laag, p_hoog):
    """Het stelsel bij het percentage van een laag en van een hoog inkomen."""
    return 0 if p_hoog > p_laag else 1 if p_hoog == p_laag else 2


# Controlevoorbeelden uit de werkbladen van de docent (alleen als controle, niet als vraag)
assert box1(48500) == 17534 and box1(115500) == 47303 and box1(44101) == 15884
assert procent(T1, 1000) == 358 and aandeel(35968, 92600) == D("38.8")


# ------------------------------------------------------------------ loonheffing, brutoloon en nettoloon (6.1)
def loonheffing(b):
    o = "loonheffing"
    r = random.Random(6310)
    q = mensen(6311, 13)

    # ---------- 1 ster
    b.mc(o, 1, "Wat is het brutoloon?", "Je loon voordat de inhoudingen eraf zijn gehaald",
         ["Het bedrag dat je op je bankrekening krijgt", "Het deel van je loon dat naar de Belastingdienst gaat",
          "Je loon nadat de loonheffing eraf is gehaald"],
         "Het brutoloon is je loon vóór de inhoudingen, zoals de loonheffing. Wat daarna overblijft, is je nettoloon.")
    b.mc(o, 1, "Wanneer doe je aangifte voor de inkomstenbelasting?", "Eén keer per jaar, na afloop van het jaar",
         ["Elke maand, op de dag dat je je loon krijgt", "Alleen als je werkgever daar om vraagt", "Vooraf, op de eerste dag van het nieuwe jaar"],
         "Na afloop van het jaar doe je één keer aangifte. Je geeft dan op wat je in dat jaar hebt verdiend.")
    b.mc(o, 1, "Wat staat er in een aanslag van de Belastingdienst?", "Hoeveel inkomstenbelasting je moet betalen",
         ["Hoeveel loon je het hele jaar hebt verdiend", "Hoeveel uur je het afgelopen jaar hebt gewerkt", "Hoeveel vakantiegeld je dit jaar nog krijgt"],
         "Een aanslag is een brief van de Belastingdienst. Je leest daarin welk bedrag aan inkomstenbelasting je over het jaar moet betalen.")
    b.gf(o, 1, [("Je nettoloon is hoger dan je brutoloon.", False),
                ("De loonheffing bestaat uit loonbelasting en premie volksverzekeringen.", True),
                ("Je werkgever houdt de loonheffing in op je brutoloon.", True),
                ("De loonheffing betaal je één keer per jaar, na je aangifte.", False)],
         ["Van je brutoloon gaat de loonheffing af. Wat overblijft, is je nettoloon. Dat is dus lager.",
          "Loonheffing = loonbelasting + premie volksverzekeringen.",
          "Je werkgever houdt de loonheffing elke maand in op je brutoloon. Zo betaal je elke maand een stukje en niet alles tegelijk na het jaar."])
    b.indeel(o, 1, "Bruto, loonheffing of netto?", "Kies bij elke zin het woord dat erbij past.", ["Brutoloon", "Loonheffing", "Nettoloon"], [
        ("Dit is je loon voordat er iets van af gaat.", 0),
        ("Dit bedrag draagt je werkgever af aan de Belastingdienst.", 1),
        ("Dit bedrag krijg je op je bankrekening.", 2),
        ("Dit bestaat uit loonbelasting en premie volksverzekeringen.", 1),
        ("Op dit bedrag houdt je werkgever belasting en premie in.", 0),
        ("Dit bedrag blijft over na de inhoudingen.", 2)],
        ["Brutoloon: je loon vóór de inhoudingen.",
         "Loonheffing: loonbelasting en premie volksverzekeringen. Je werkgever houdt die in en draagt die af aan de Belastingdienst.",
         "Nettoloon: wat er na de inhoudingen overblijft. Dat bedrag komt op je rekening."])
    p = q[0]
    while True:
        B = heel(r, 1900, 3100, 100)
        L = heel(r, 380, 760, 10)
        if D("0.17") <= L / B <= D("0.25"):
            break
    N, J = B - L, 12 * L
    b.reken(o, 1, "Het loon van %s" % p.n, [
        deel("a", "Bereken het nettoloon van %s per maand." % p.n, [num(N, "Nettoloon per maand")],
             ["Nettoloon = brutoloon − loonheffing", "%s − %s = %s" % (g(B), g(L), ek(N))]),
        deel("b", "Hoeveel loonheffing houdt de werkgever in een heel jaar in?",
             [ber("De werkgever van %s houdt elke maand %s loonheffing in. Bereken hoeveel loonheffing dat in een heel jaar is." % (p.n, ek(L)),
                  "12 × %s = %s" % (g(L), g(J))),
              num(J, "Loonheffing per jaar")],
             ["Een jaar heeft 12 maanden.", "12 × %s = %s" % (g(L), ek(J))])],
        tekst="%s werkt in een fietsenwinkel. Het brutoloon van %s is %s per maand. De werkgever houdt elke maand %s loonheffing in. "
              "Er zijn geen andere inhoudingen." % (p.n, p.n, ek(B), ek(L)))

    # ---------- 2 sterren
    p = q[1]
    X = heel(r, 1600, 3400, 200)
    while X in (2000, 2500, 3000):
        X = heel(r, 1600, 3400, 200)
    b.mc(o, 2, "%s werkt in loondienst bij een bakker. Daarnaast verdient %s %s met websites bouwen. Na het jaar krijgt %s een naheffing. Hoe komt dat?"
         % (p.n, p.hij, ek(X), p.n),
         "Over de %s is geen loonheffing ingehouden" % ek(X),
         ["De bakker heeft te veel loonheffing ingehouden", "Over een bijverdienste betaal je twee keer belasting",
          "Een naheffing is een boete voor te laat aangifte doen"],
         "Op het loon van de bakker is loonheffing ingehouden. Op de %s van de websites niet. "
         "Over dat geld betaalt %s na de aangifte nog inkomstenbelasting. Dat is de naheffing." % (ek(X), p.n))
    b.mc(o, 2, "Vier stappen bij de inkomstenbelasting. A: je krijgt een aanslag. B: je doet aangifte. C: je werkgever houdt loonheffing in. "
               "D: je betaalt bij of je krijgt geld terug. Wat is de goede volgorde?",
         "C, B, A, D", ["B, C, A, D", "C, A, B, D", "A, B, C, D"],
         "Tijdens het jaar houdt je werkgever loonheffing in (C). Na het jaar doe je aangifte (B). Daarna krijg je een aanslag (A). "
         "Dan betaal je bij of krijg je geld terug (D).")
    b.mc(o, 2, "Welke zin over loonheffing en aangifte klopt?", "Loonheffing houdt je werkgever in, aangifte doe je zelf",
         ["Loonheffing betaal je zelf, aangifte doet je werkgever", "Loonheffing en aangifte regelt je werkgever allebei",
          "Loonheffing en aangifte moet je allebei zelf regelen"],
         "De loonheffing gaat vanzelf: je werkgever houdt die in op je loon. De aangifte voor de inkomstenbelasting doe je na het jaar zelf.")
    b.gf(o, 2, [("Een naheffing betekent dat je geld terugkrijgt.", False),
                ("De premie werknemersverzekeringen hoort bij de loonheffing.", False),
                ("Uit de premie volksverzekeringen wordt onder andere de AOW betaald.", True),
                ("Je aangifte is voor een groot deel al ingevuld. Je controleert die zelf.", True),
                ("Met de loonheffing betaal je de inkomstenbelasting alvast vooruit.", True)],
         ["Een naheffing betekent dat je moet bijbetalen. Er is dan te weinig loonheffing ingehouden.",
          "In de loonheffing zitten alleen loonbelasting en premie volksverzekeringen. De premie werknemersverzekeringen zit er niet in. Die betaalt je werkgever.",
          "De premie volksverzekeringen is onder andere voor de AOW.",
          "De loonheffing is een vooruitbetaling van de inkomstenbelasting. Na het jaar controleer je de aangifte, die al grotendeels is ingevuld."])
    qi = q[7:13]
    soort = [0, 0, 1, 1, 2, 2]
    r.shuffle(soort)
    sit = []
    for x, k in zip(qi, soort):
        Lh = heel(r, 2600, 7800, 50)
        v = heel(r, 150, 650, 10)
        A = Lh - v if k == 0 else Lh + v if k == 1 else Lh
        j = 0 if Lh > A else 1 if Lh < A else 2
        assert j == k
        sit.append(("%s: %s loonheffing ingehouden, aanslag %s." % (x.n, ek(Lh), ek(A)), j))
    b.indeel(o, 2, "Geld terug of bijbetalen?",
             "Bij elke persoon zie je de loonheffing die in het hele jaar is ingehouden en het bedrag van de aanslag. Kies wat er gebeurt.",
             ["Geld terug", "Bijbetalen", "Niets betalen, niets terug"], sit,
             ["Is er meer loonheffing ingehouden dan het bedrag van de aanslag? Dan krijg je het verschil terug.",
              "Is er minder ingehouden? Dan betaal je het verschil bij. Dat heet een naheffing.",
              "Zijn de bedragen gelijk? Dan hoef je niets meer te betalen en krijg je niets terug."])
    p = q[2]
    while True:
        B = cent(r, 2150, 3350)
        L = cent(r, 420, 820)
        P = cent(r, 110, 240)
        if D("0.18") <= L / B <= D("0.26") and D("0.04") <= P / B <= D("0.08") and not randgeval(L, B):
            break
    inh = L + P
    N = B - inh
    pl = aandeel(L, B)
    b.reken(o, 2, "De loonstrook van %s" % p.n, [
        deel("a", "Bereken het totaal van de inhoudingen.", [num(inh, "Totaal inhoudingen")],
             ["%s + %s = %s" % (gb(L), gb(P), eu(inh))]),
        deel("b", "Bereken het nettoloon van %s." % p.n, [num(N, "Nettoloon")],
             ["Nettoloon = brutoloon − inhoudingen", "%s − %s = %s" % (gb(B), gb(inh), eu(N))]),
        deel("c", "Hoeveel procent van het brutoloon is de loonheffing? Rond af op 1 decimaal.",
             [form(F_DEEL, "Je berekent hoeveel procent de loonheffing van het brutoloon is."),
              ber("Het brutoloon van %s is %s. De loonheffing is %s. Bereken hoeveel procent van het brutoloon de loonheffing is. Rond af op 1 decimaal."
                  % (p.n, eu(B), eu(L)), "(%s : %s) × 100 = %s" % (gb(L), gb(B), g(pl, 1))),
              num(pl, "Loonheffing in procenten", eenh="%", tol=0.05)],
             [F_DEEL, "(%s : %s) × 100 = %s" % (gb(L), gb(B), pc(pl, 1))])],
        tekst="%s werkt als monteur in een garage. Hieronder zie je een deel van %s loonstrook." % (p.n, p.zijn),
        tabel=[["Loonstrook van %s" % p.n, "Per maand"], ["Brutoloon", eu(B)], ["Loonheffing", eu(L)], ["Pensioenpremie", eu(P)]])

    # ---------- 3 sterren
    p = q[3]
    b.uitleg(o, 3, "Twee keer belasting?",
             "Leg uit waarom dat niet klopt. Schrijf op wat de loonheffing is. Schrijf ook op wat er na de aangifte met de ingehouden loonheffing gebeurt.",
             "Waarom klopt dat niet?",
             "De loonheffing is een vooruitbetaling van de inkomstenbelasting. Na de aangifte berekent de Belastingdienst hoeveel inkomstenbelasting "
             "%s over het hele jaar moet betalen. Dat bedrag wordt vergeleken met de loonheffing die al is ingehouden. "
             "%s betaalt alleen het verschil bij als er te weinig is ingehouden. Is er te veel ingehouden, dan krijgt %s het verschil terug."
             % (p.n, p.n, p.hij),
             ["de loonheffing is een vooruitbetaling (voorheffing) van de inkomstenbelasting",
              "na de aangifte telt de ingehouden loonheffing mee: %s betaalt alleen het verschil bij of krijgt het verschil terug" % p.n],
             tekst="Op het loon van %s wordt elke maand loonheffing ingehouden. Na het jaar doet %s ook nog aangifte voor de inkomstenbelasting. "
                   "%s zegt: “Zo betaal ik twee keer belasting over hetzelfde loon.”" % (p.n, p.hij, p.n))
    b.mc(o, 3, "Stel: werkgevers houden geen loonheffing meer in. Wat verandert er dan voor werknemers?",
         "Zij moeten na het jaar alle belasting in één keer betalen",
         ["Zij hoeven dan geen inkomstenbelasting meer te betalen", "Zij krijgen elke maand een lager nettoloon op de bank",
          "Zij krijgen na het jaar altijd geld terug van de Belastingdienst"],
         "De loonheffing is een vooruitbetaling. Zonder loonheffing krijg je eerst meer loon op je rekening. "
         "Maar na het jaar moet je dan de belasting van het hele jaar in één keer betalen.")
    p = q[4]
    while True:
        Lm = heel(r, 390, 640, 10)
        d = heel(r, 140, 480, 20)
        Lj = 12 * Lm
        I = Lj - d
        if len({d, I - Lm, I}) == 3:
            break
    b.mc(o, 3, "De werkgever van %s houdt elke maand %s loonheffing in. In de aanslag van %s staat %s inkomstenbelasting voor het hele jaar. Wat klopt?"
         % (p.n, ek(Lm), p.n, ek(I)),
         "%s krijgt %s terug" % (p.n, ek(d)),
         ["%s betaalt %s bij" % (p.n, ek(d)), "%s betaalt %s bij" % (p.n, ek(I - Lm)), "%s betaalt %s bij" % (p.n, ek(I))],
         "In een jaar is er 12 × %s = %s loonheffing ingehouden. Dat is meer dan %s. %s krijgt het verschil terug: %s − %s = %s."
         % (g(Lm), ek(Lj), ek(I), p.n, g(Lj), g(I), ek(d)))
    b.mc(o, 3, "Bij wie is de kans het grootst dat de aanslag precies gelijk is aan de ingehouden loonheffing?",
         "Iemand met één baan en geen ander inkomen",
         ["Iemand met twee banen bij twee werkgevers", "Iemand met een baan en een bijverdienste", "Iemand met een baan en een eigen bedrijf"],
         "Heb je één bron van inkomen? Dan klopt de ingehouden loonheffing vaak precies. "
         "Bij een tweede baan, een bijverdienste of een eigen bedrijf is er vaak te weinig ingehouden.")
    p = q[5]
    while True:
        B = heel(r, 2400, 3600, 50)
        L = heel(r, 480, 820, 10)
        if D("0.18") <= L / B <= D("0.25"):
            break
    N = B - L
    b.gf(o, 3, [("In een heel jaar houdt de werkgever %s loonheffing in." % ek(12 * (B - N)), True),
                ("Is de aanslag lager dan de ingehouden loonheffing? Dan krijgt %s een naheffing." % p.n, False),
                ("Een naheffing betaalt de werkgever van %s." % p.n, False),
                ("Houdt de werkgever minder loonheffing in? Dan betaalt %s over het hele jaar ook minder inkomstenbelasting." % p.n, False),
                ("Krijgt %s geld terug? Dan is er te veel loonheffing ingehouden." % p.n, True)],
         ["Loonheffing per maand: %s − %s = %s. Per jaar: 12 × %s = %s." % (g(B), g(N), ek(L), g(L), ek(12 * L)),
          "Is de aanslag lager dan de ingehouden loonheffing? Dan is er te veel ingehouden en krijgt %s geld terug." % p.n,
          "Een naheffing betaal je zelf. Er is dan te weinig loonheffing ingehouden.",
          "De loonheffing is een vooruitbetaling. Hoeveel inkomstenbelasting je over het jaar betaalt, hangt af van je aangifte. "
          "Is er minder ingehouden, dan betaal je later meer bij."],
         tekst="%s werkt het hele jaar bij één werkgever. Het brutoloon is %s per maand. Het nettoloon is %s per maand. "
               "De loonheffing is de enige inhouding." % (p.n, ek(B), ek(N)))
    p = q[6]
    while True:
        N = cent(r, 1650, 2450)
        L = cent(r, 430, 760)
        P = cent(r, 120, 230)
        B = N + L + P
        inh = L + P
        if D("0.20") <= L / B <= D("0.27") and D("0.04") <= P / B <= D("0.08") and not randgeval(inh, B):
            break
    pi = aandeel(inh, B)
    b.reken(o, 3, "Van netto naar bruto", [
        deel("a", "Bereken het brutoloon van %s per maand." % p.n, [num(B, "Brutoloon per maand")],
             ["Brutoloon = nettoloon + inhoudingen", "%s + %s + %s = %s" % (gb(N), gb(L), gb(P), eu(B))]),
        deel("b", "Hoeveel procent van het brutoloon zijn de inhoudingen samen? Rond af op 1 decimaal.",
             [ber("Het brutoloon van %s is %s per maand. De inhoudingen zijn %s loonheffing en %s pensioenpremie. "
                  "Bereken hoeveel procent van het brutoloon de inhoudingen samen zijn. Rond af op 1 decimaal." % (p.n, eu(B), eu(L), eu(P)),
                  "%s + %s = %s, (%s : %s) × 100 = %s" % (gb(L), gb(P), gb(inh), gb(inh), gb(B), g(pi, 1))),
              num(pi, "Inhoudingen in procenten", eenh="%", tol=0.05)],
             ["Inhoudingen samen: %s + %s = %s" % (gb(L), gb(P), eu(inh)), F_DEEL,
              "(%s : %s) × 100 = %s" % (gb(inh), gb(B), pc(pi, 1))])],
        tekst="%s krijgt elke maand %s nettoloon op de bank. Op %s loonstrook staan twee inhoudingen: %s loonheffing en %s pensioenpremie."
              % (p.n, eu(N), p.zijn, eu(L), eu(P)))


# ------------------------------------------------------------------ boxen, aftrekposten en eigenwoningforfait (6.1)
def aftrek(b):
    o = "aftrek"
    r = random.Random(6320)
    q = mensen(6321, 27)

    # ---------- 1 ster
    b.mc(o, 1, "Wie moet het eigenwoningforfait bij het inkomen optellen?", "Iemand met een koophuis",
         ["Iemand met een huurhuis", "Iemand met een auto van de zaak", "Iemand met veel spaargeld"],
         "Het eigenwoningforfait geldt voor mensen met een koophuis. Zij tellen het bij hun inkomen op. Huurders hebben er niets mee te maken.")
    b.mc(o, 1, "Wanneer krijg je te maken met bijtelling?", "Als je ook privé rijdt in de auto van de zaak",
         ["Als je met je eigen auto elke dag naar je werk rijdt", "Als je elke dag met de trein naar je werk reist", "Als je een auto koopt bij een autobedrijf"],
         "Bijtelling hoort bij een auto van de zaak waarin je ook privé rijdt. Er komt dan een bedrag bij je inkomen. "
         "Hoe hoog dat bedrag is, hangt af van de waarde van de auto.")
    b.mc(o, 1, "Waar hangt de hoogte van het eigenwoningforfait van af?", "Van de WOZ-waarde van je huis",
         ["Van de hoogte van je hypotheek", "Van het aantal kamers in je huis", "Van de hoogte van je brutoloon"],
         "Het eigenwoningforfait is een percentage van de WOZ-waarde. Hoe meer je huis waard is, hoe hoger het eigenwoningforfait.")
    p = q[1]
    R = heel(r, 3600, 5800, 200)
    while R in MIJD_RENTE:
        R = heel(r, 3600, 5800, 200)
    b.mc(o, 1, "%s betaalt dit jaar %s rente over de hypotheek van %s huis. Wat mag %s met dat bedrag doen in de aangifte?" % (p.n, ek(R), p.zijn, p.hij),
         "Het bedrag van het inkomen aftrekken",
         ["Het bedrag bij het inkomen optellen", "Het bedrag van de WOZ-waarde aftrekken", "Het bedrag terugvragen bij de bank"],
         "Hypotheekrente is een aftrekpost. %s trekt de rente af van het inkomen. Het belastbaar inkomen wordt lager." % p.n)
    b.gf(o, 1, [("Door een aftrekpost betaal je minder belasting.", True),
                ("Box 1 gaat over inkomen uit werk en eigen woning.", True),
                ("Je loon hoort in box 3.", False),
                ("De huur van een huurhuis is een aftrekpost.", False),
                ("De bijtelling trek je van je inkomen af.", False)],
         ["Een aftrekpost maakt je belastbaar inkomen lager. Daardoor betaal je minder belasting.",
          "Box 1: werk en eigen woning. Box 3: vermogen, zoals spaargeld.",
          "Huur is geen aftrekpost.",
          "De bijtelling tel je bij je inkomen op."])
    b.indeel(o, 1, "Box 1 of box 3?", "Kies bij elk bedrag de box waarin het hoort.", ["Box 1", "Box 3"], [
        ("Het loon van een verpleegkundige", 0),
        ("Spaargeld op de bank", 1),
        ("Geld dat iemand heeft belegd", 1),
        ("De nettowinst van een bakker met een eigen zaak", 0),
        ("Het eigenwoningforfait van een koophuis", 0),
        ("Cryptomunten, zoals bitcoin", 1)],
        ["Box 1: wat je met werken verdient (loon, of nettowinst als je een eigen zaak hebt) en de eigen woning.",
         "Box 3: vermogen, zoals spaargeld, beleggingen en cryptomunten."])

    # ---------- 2 sterren
    a, c, d, e, f, h = q[10:16]
    b.indeel(o, 2, "Hoger of lager?", "Wat gebeurt er met het belastbaar inkomen in box 1? Kies bij elke situatie: hoger of lager.", ["Hoger", "Lager"], [
        ("%s gaat de auto van de zaak ook privé gebruiken." % a.n, 0),
        ("%s gaat met de trein naar het werk en betaalt de kaartjes zelf." % c.n, 1),
        ("%s geeft dit jaar geld aan een goed doel." % d.n, 1),
        ("%s verdient extra geld met bijles geven." % e.n, 0),
        ("%s betaalt dit jaar meer hypotheekrente dan vorig jaar." % f.n, 1),
        ("%s gaat meer uren werken en krijgt meer loon." % h.n, 0)],
        ["Hoger: alles wat je bij je inkomen optelt, zoals extra loon, een bijverdienste en de bijtelling.",
         "Lager: aftrekposten, zoals reiskosten met het openbaar vervoer naar je werk, giften aan goede doelen en hypotheekrente. "
         "Meer hypotheekrente betekent meer aftrek."],
        tekst="Bij elke situatie blijft de rest gelijk.")
    b.mc(o, 2, "Waarom moet je het eigenwoningforfait bij je inkomen optellen?", "Omdat een eigen huis telt als een soort inkomen",
         ["Omdat de overheid minder kopers van huizen wil", "Omdat de overheid het onderhoud van je huis betaalt",
          "Omdat je dan sneller je hypotheek gaat aflossen"],
         "Wie in een eigen huis woont, betaalt geen huur. Dat voordeel telt voor de belasting als een soort inkomen. "
         "Daarom komt er een bedrag bij je inkomen.")
    p = q[0]  # met opzet niet q[1]: die naam heeft in vb6a al een som over een WOZ-waarde die stijgt
    b.mc(o, 2, "De WOZ-waarde van het koophuis van %s gaat omhoog. Verder verandert er niets. Wat gebeurt er?" % p.n,
         "Het eigenwoningforfait stijgt, het belastbaar inkomen ook",
         ["Het eigenwoningforfait stijgt, het belastbaar inkomen daalt", "Het eigenwoningforfait daalt, het belastbaar inkomen ook",
          "Het eigenwoningforfait blijft gelijk, de hypotheekrente stijgt"],
         "Het eigenwoningforfait is een percentage van de WOZ-waarde. Een hogere WOZ-waarde geeft een hoger eigenwoningforfait. "
         "Dat tel je bij je inkomen op. Het belastbaar inkomen stijgt dus ook.")
    a, c, d, e = q[2], q[3], q[4], q[5]
    b.mc(o, 2, "Vier mensen reizen elke dag naar hun werk. Wie mag de reiskosten van het inkomen aftrekken?",
         "%s reist met de bus en betaalt de kaartjes zelf" % a.n,
         ["%s rijdt met de eigen auto en betaalt de benzine zelf" % c.n, "%s fietst elke dag twaalf kilometer naar het werk" % d.n,
          "%s reist met de trein, maar de werkgever betaalt alles" % e.n],
         "Alleen reiskosten met het openbaar vervoer naar je werk die je zelf betaalt, zijn een aftrekpost. "
         "Benzine voor je eigen auto is geen aftrekpost.")
    b.gf(o, 2, [("Een huurder telt het eigenwoningforfait bij het inkomen op.", False),
                ("Gebruik je de auto van de zaak alleen voor je werk? Dan krijg je geen bijtelling.", True),
                ("De nettowinst van een eigen bedrijf hoort in box 1.", True),
                ("Giften aan goede doelen tel je bij je inkomen op.", False)],
         ["Het eigenwoningforfait geldt alleen voor mensen met een koophuis.",
          "Bijtelling krijg je alleen als je ook privé in de auto van de zaak rijdt.",
          "In box 1 hoort wat je met werken verdient. Dat is loon, of nettowinst als je een eigen bedrijf hebt.",
          "Giften aan goede doelen zijn een aftrekpost. Die trek je van je inkomen af."])
    b.mc(o, 2, "Stel: de overheid schaft de hypotheekrenteaftrek af. Wat gebeurt er met mensen die hypotheekrente betalen?",
         "Hun belastbaar inkomen stijgt en zij betalen meer belasting",
         ["Hun belastbaar inkomen daalt en zij betalen minder belasting", "Hun belastbaar inkomen stijgt en zij betalen minder belasting",
          "Hun eigenwoningforfait vervalt en zij betalen minder belasting"],
         "Zonder de aftrek mogen zij de rente niet meer van hun inkomen aftrekken. Het belastbaar inkomen wordt hoger. "
         "Over een hoger belastbaar inkomen betaal je meer belasting.")
    b.mc(o, 2, "Waarom mag je de hypotheekrente van je inkomen aftrekken?", "De overheid wil het kopen van een huis aantrekkelijker maken",
         ["De overheid wil dat mensen langer in een huurhuis blijven", "De overheid wil dat banken een lagere rente gaan vragen",
          "De overheid wil dat huizen een lagere WOZ-waarde krijgen"],
         "Door de aftrek betaal je minder belasting als je een hypotheek hebt. Zo maakt de overheid het kopen van een huis aantrekkelijker.")

    # ---------- 3 sterren
    a, c = q[6], q[7]
    b.uitleg(o, 3, "Twee buren, hetzelfde huis",
             "Wie heeft het hoogste belastbaar inkomen? Leg uit. Gebruik de woorden eigenwoningforfait en hypotheekrente.",
             "Wie, met uitleg",
             "%s heeft het hoogste belastbaar inkomen. Allebei tellen ze hetzelfde eigenwoningforfait op, want de WOZ-waarde is gelijk. "
             "Alleen %s betaalt hypotheekrente en mag die aftrekken. Daardoor is het belastbaar inkomen van %s lager." % (c.n, a.n, a.n),
             ["%s heeft het hoogste belastbaar inkomen" % c.n,
              "het eigenwoningforfait is voor allebei even hoog (dezelfde WOZ-waarde)",
              "alleen %s mag hypotheekrente aftrekken, dus het belastbaar inkomen van %s is lager" % (a.n, a.n)],
             tekst="%s en %s zijn buren. Hun huizen hebben dezelfde WOZ-waarde. Ze verdienen hetzelfde loon. %s heeft een hypotheek en betaalt daar rente over. "
                   "%s heeft de hypotheek helemaal afgelost. Verder is alles gelijk." % (a.n, c.n, a.n, c.n))
    a, c = q[8], q[9]
    while True:
        R = heel(r, 3000, 8000, 1000)
        Ia = heel(r, 26000, 36500, 500)
        Ic = heel(r, 52000, 70000, 200)
        if R not in MIJD_RENTE and Ia not in MIJD_INKOMEN and Ic not in MIJD_INKOMEN and Ic - R >= G1 + 2000:
            break
    Va, Vc = procent(T1, R), procent(T2, R)
    assert Ia <= G1 < Ic - R and Ic <= G2 and box1(Ia) - box1(Ia - R) == Va and box1(Ic) - box1(Ic - R) == Vc and Vc > Va
    model = ("Bij %s gaat de aftrek af van inkomen in schijf 2. Daar is het tarief hoger (%s) dan in schijf 1 (%s). "
             "Dezelfde aftrek scheelt %s daardoor meer belasting." % (c.n, pc(T2), pc(T1), c.n))
    b.reken(o, 3, "Wie heeft het meeste voordeel van de aftrek?", [
        deel("a", "Hoeveel euro belasting scheelt de aftrek voor %s?" % a.n,
             [ber("%s trekt %s hypotheekrente af van het inkomen. Dat bedrag valt in schijf 1, met een tarief van %s. "
                  "Bereken hoeveel euro belasting %s daardoor minder betaalt." % (a.n, ek(R), pc(T1), a.n),
                  "(%s : 100) × %s = %s" % (g(T1), g(R), g(Va))),
              num(Va, "Voordeel van %s" % a.n, tol=0.5)],
             ["Door de aftrek wordt het belastbaar inkomen van %s %s lager." % (a.n, ek(R)),
              "Zonder de aftrek betaalt %s over dat bedrag het tarief van schijf 1: %s." % (a.n, pc(T1)),
              "(%s : 100) × %s = %s" % (g(T1), g(R), ek(Va))]),
        deel("b", "Hoeveel euro belasting scheelt de aftrek voor %s?" % c.n,
             [ber("%s trekt %s hypotheekrente af van het inkomen. Dat bedrag valt in schijf 2, met een tarief van %s. "
                  "Bereken hoeveel euro belasting %s daardoor minder betaalt." % (c.n, ek(R), pc(T2), c.n),
                  "(%s : 100) × %s = %s" % (g(T2), g(R), g(Vc))),
              num(Vc, "Voordeel van %s" % c.n, tol=0.5)],
             ["Door de aftrek wordt het belastbaar inkomen van %s %s lager." % (c.n, ek(R)),
              "Zonder de aftrek betaalt %s over dat bedrag het tarief van schijf 2: %s." % (c.n, pc(T2)),
              "(%s : 100) × %s = %s" % (g(T2), g(R), ek(Vc))]),
        deel("c", "Wie heeft het meeste voordeel van de aftrek? Leg uit hoe dat komt.",
             [keuze("Het meeste voordeel heeft", [a.n, c.n], 1),
              open_("%s en %s trekken allebei %s hypotheekrente af. Bij %s valt dat bedrag in schijf 1 (%s): dat scheelt %s belasting. "
                    "Bij %s valt dat bedrag in schijf 2 (%s): dat scheelt %s belasting. Leg uit hoe het komt dat %s meer voordeel heeft van dezelfde aftrek."
                    % (a.n, c.n, ek(R), a.n, pc(T1), ek(Va), c.n, pc(T2), ek(Vc), c.n), "Hoe komt dat?", model,
                    ["bij %s valt het bedrag in een hogere schijf, met een hoger tarief (%s tegen %s)" % (c.n, pc(T2), pc(T1))])],
             ["%s: %s is meer dan %s." % (c.n, ek(Vc), ek(Va)), model])],
        tekst="%s en %s betalen allebei %s hypotheekrente per jaar. Dat bedrag trekken ze af van hun inkomen. "
              "Zonder de aftrek is het belastbaar inkomen van %s %s. Dat valt helemaal in schijf 1. "
              "Zonder de aftrek is het belastbaar inkomen van %s %s. De bovenste %s daarvan valt in schijf 2."
              % (a.n, c.n, ek(R), a.n, ek(Ia), c.n, ek(Ic), ek(R)),
        tabel=SCHIJVEN)
    q3 = q[16:27]
    p = q3[0]
    b.mc(o, 3, "%s reist nu met de trein naar het werk en betaalt dat zelf. Volgend jaar krijgt %s een auto van de zaak. Die gebruikt %s ook privé. "
               "Met de trein reist %s dan niet meer. Wat gebeurt er met %s belastbaar inkomen?" % (p.n, p.hij, p.hij, p.hij, p.zijn),
         "Het stijgt: de bijtelling komt erbij en de aftrekpost vervalt",
         ["Het daalt: de bijtelling en de reiskosten trek je allebei af", "Het blijft gelijk: de bijtelling valt weg tegen de aftrekpost",
          "Het daalt: een auto van de zaak is een nieuwe aftrekpost"],
         "De reiskosten met de trein waren een aftrekpost. Die vervalt. De bijtelling van de auto van de zaak telt %s bij het inkomen op. "
         "Door allebei wordt het belastbaar inkomen hoger." % p.n)
    a, c, d = q3[1], q3[2], q3[3]
    while True:
        I = heel(r, 36000, 46000, 1000)
        E1 = procent(EWF, heel(r, 260000, 360000, 20000))
        H1 = heel(r, 4600, 7400, 200)
        E2 = procent(EWF, heel(r, 420000, 480000, 20000))
        H2 = heel(r, 500, 1100, 100)
        if I not in MIJD_INKOMEN and E1 not in MIJD_EWF and E2 not in MIJD_EWF and H1 not in MIJD_RENTE:
            break
    Ba, Bc, Bd = I, I + E1 - H1, I + E2 - H2
    assert Bd > Ba > Bc and E2 > H2
    b.mc(o, 3, "%s, %s en %s verdienen elk %s loon. %s woont in een huurhuis. %s heeft een koophuis: eigenwoningforfait %s, hypotheekrente %s. "
               "%s heeft een koophuis: eigenwoningforfait %s, hypotheekrente %s. Verder is alles gelijk. Wie heeft het hoogste belastbaar inkomen?"
         % (a.n, c.n, d.n, ek(I), a.n, c.n, ek(E1), ek(H1), d.n, ek(E2), ek(H2)),
         d.n, [a.n, c.n, "Alle drie evenveel"],
         "%s: %s. %s: %s + %s − %s = %s. %s: %s + %s − %s = %s. Bij %s is het eigenwoningforfait hoger dan de hypotheekrente. "
         "Daardoor is het belastbaar inkomen van %s het hoogst."
         % (a.n, ek(Ba), c.n, g(I), g(E1), g(H1), ek(Bc), d.n, g(I), g(E2), g(H2), ek(Bd), d.n, d.n))
    p = q3[4]
    b.gf(o, 3, [("Een huurder kan geen hypotheekrente aftrekken.", True),
                ("Twee huizen met dezelfde WOZ-waarde hebben hetzelfde eigenwoningforfait.", True),
                ("Een aftrekpost van %s betekent dat je %s minder belasting betaalt." % (ek(1000), ek(1000)), False),
                ("De werkgever van %s betaalt alle treinkaartjes naar het werk. Toch mag %s die kosten aftrekken." % (p.n, p.n), False),
                ("Spaargeld maakt het belastbaar inkomen in box 1 hoger.", False)],
         ["Alleen wie een hypotheek heeft, betaalt hypotheekrente en mag die aftrekken.",
          "Het eigenwoningforfait is een percentage van de WOZ-waarde. Dezelfde WOZ-waarde geeft hetzelfde bedrag.",
          "Een aftrekpost van %s maakt je belastbaar inkomen %s lager. Je bespaart alleen de belasting over dat bedrag. "
          "In schijf 1 is dat (%s : 100) × %s = %s." % (ek(1000), ek(1000), g(T1), g(1000), ek(procent(T1, 1000))),
          "Alleen reiskosten met het openbaar vervoer die je zelf betaalt, mag je aftrekken.",
          "Spaargeld hoort bij je vermogen. Dat valt in box 3, niet in box 1."])
    a, c, d, e, f, h = q3[5:11]
    b.indeel(o, 3, "Hoger, lager of gelijk?", "Wat gebeurt er met het belastbaar inkomen in box 1? Kies bij elke situatie.",
             ["Hoger", "Lager", "Blijft gelijk"], [
                 ("%s stopt met geld geven aan goede doelen." % a.n, 0),
                 ("%s krijgt een hogere arbeidskorting." % c.n, 2),
                 ("De WOZ-waarde van het koophuis van %s daalt." % d.n, 1),
                 ("%s mag de auto van de zaak niet meer privé gebruiken." % e.n, 1),
                 ("%s betaalt dit jaar minder hypotheekrente dan vorig jaar." % f.n, 0),
                 ("%s zet %s extra op een spaarrekening." % (h.n, ek(5000)), 2)],
             ["Hoger: een aftrekpost wordt kleiner of vervalt (giften, hypotheekrente).",
              "Lager: een bedrag dat je optelt wordt kleiner of vervalt (eigenwoningforfait, bijtelling).",
              "Gelijk: een heffingskorting gaat van de belasting af, niet van het inkomen. Spaargeld hoort in box 3."],
             tekst="Bij elke situatie blijft de rest gelijk.")


# ------------------------------------------------------------------ progressief, proportioneel en degressief (6.2)
def stelsel(b):
    o = "stelsel"
    r = random.Random(6330)
    q = mensen(6331, 14)

    # ---------- 1 ster
    b.mc(o, 1, "Wat is een gevolg van een progressief belastingstelsel?", "De verschillen tussen arm en rijk worden kleiner",
         ["De verschillen tussen arm en rijk worden groter", "Iedereen houdt na belasting precies evenveel over",
          "Mensen met een laag inkomen betalen de meeste belasting"],
         "Bij een progressief stelsel betaal je een hoger percentage belasting als je meer verdient. "
         "Hoge inkomens dragen dus in verhouding meer af. Daardoor worden de verschillen tussen arm en rijk kleiner.")
    b.mc(o, 1, "Wat is een ander woord voor een proportioneel belastingtarief?", "Vlaktaks", ["Schijventarief", "Heffingskorting", "Loonheffing"],
         "Bij een proportioneel tarief betaalt iedereen hetzelfde percentage. Dat heet ook wel vlaktaks.")
    b.mc(o, 1, "Je inkomen wordt in box 1 over de schijven verdeeld. Welke schijf loopt als eerste vol?", "Schijf 1, met het laagste percentage",
         ["Schijf 3, met het hoogste percentage", "Schijf 2, met het middelste percentage", "De drie schijven lopen tegelijk vol"],
         "Je inkomen vult de schijven van onder naar boven: eerst schijf 1, dan schijf 2 en dan schijf 3. In schijf 1 is het percentage het laagst.")
    b.mc(o, 1, "Waarom is het belastingstelsel in box 1 progressief?", "In een hogere schijf betaal je een hoger percentage",
         ["In een hogere schijf betaal je een lager percentage", "In elke schijf betaal je precies hetzelfde percentage",
          "In box 1 betaalt iedereen evenveel euro's belasting"],
         "Het percentage is in schijf 2 hoger dan in schijf 1, en in schijf 3 nog hoger. "
         "Hoe hoger je inkomen, hoe meer ervan in een schijf met een hoger percentage valt. Dat heet progressief.")
    b.gf(o, 1, [("Bij een progressief stelsel stijgt het percentage belasting als je inkomen stijgt.", True),
                ("Een degressief stelsel komt in bijna alle landen voor.", False),
                ("Bij een vlaktaks betaalt iemand met een hoog inkomen een hoger percentage.", False),
                ("In box 1 heeft elke schijf een eigen percentage.", True)],
         ["Progressief: hoe hoger het inkomen, hoe hoger het percentage.",
          "Degressief betekent: hoe hoger het inkomen, hoe lager het percentage. Dat komt bijna nergens voor.",
          "Vlaktaks: één percentage voor iedereen."])
    b.indeel(o, 1, "Welk stelsel?", "Kies bij elke zin het stelsel dat erbij past.", STELSELS, [
        ("Wie meer verdient, betaalt een hoger percentage belasting.", 0),
        ("Iedereen betaalt hetzelfde percentage belasting.", 1),
        ("Wie meer verdient, betaalt een lager percentage belasting.", 2),
        ("Dit stelsel heeft Nederland in box 1.", 0),
        ("Dit stelsel komt bijna nergens voor.", 2),
        ("Dit stelsel heet ook wel vlaktaks.", 1)],
        ["Progressief: hoe hoger het inkomen, hoe hoger het percentage. Nederland heeft dit stelsel in box 1.",
         "Proportioneel (vlaktaks): iedereen betaalt hetzelfde percentage.",
         "Degressief: hoe hoger het inkomen, hoe lager het percentage. Dat komt bijna nergens voor."])

    # ---------- 2 sterren
    landen = [("A", "bij een inkomen van %s betaal je %s belasting. Bij %s betaal je %s.", (20000, 20, 80000, 35)),
              ("B", "iedereen betaalt %s belasting over het hele inkomen.", (28,)),
              ("C", "bij een inkomen van %s betaal je %s belasting. Bij %s betaal je %s.", (20000, 30, 80000, 22)),
              ("D", "over de eerste %s van je inkomen betaal je %s. Over alles daarboven betaal je %s.", (30000, 40, 10)),
              ("E", "over de eerste %s van je inkomen betaal je %s. Over alles daarboven betaal je %s.", (30000, 25, 45)),
              ("F", "of je nu veel of weinig verdient, je betaalt %s van je inkomen.", (19,))]
    sit, bij = [], {0: [], 1: [], 2: []}
    for naam, zin, x in landen:
        if len(x) == 4:
            j, zin = soort_stelsel(x[1], x[3]), zin % (ek(x[0]), pc(x[1]), ek(x[2]), pc(x[3]))
        elif len(x) == 3:
            j, zin = soort_stelsel(x[1], x[2]), zin % (ek(x[0]), pc(x[1]), pc(x[2]))
        else:
            j, zin = 1, zin % pc(x[0])
        sit.append(("Land %s: %s" % (naam, zin), j))
        bij[j].append("land " + naam)
    assert [j for _, j in sit] == [0, 1, 2, 2, 0, 1]
    b.indeel(o, 2, "Welk stelsel heeft dit land?", "Kies bij elk land het stelsel dat erbij past.", STELSELS, sit,
             ["Stijgt het percentage als het inkomen stijgt? Dan is het stelsel progressief (%s)." % " en ".join(bij[0]),
              "Geldt er één percentage voor iedereen? Dan is het stelsel proportioneel (%s)." % " en ".join(bij[1]),
              "Daalt het percentage als het inkomen stijgt? Dan is het stelsel degressief (%s)." % " en ".join(bij[2])])
    a, c = q[0], q[1]
    while True:
        Ia = heel(r, 26000, 36000, 1000)
        Ic = heel(r, 52000, 69000, 1000)
        if Ia not in MIJD_INKOMEN and Ic not in MIJD_INKOMEN:
            break
    assert Ia < G1 < Ic < G2
    b.mc(o, 2, "%s heeft een belastbaar inkomen van %s. %s heeft een belastbaar inkomen van %s. Schijf 1 loopt t/m %s (%s). "
               "Daarboven begint schijf 2 (%s). Wat klopt?" % (a.n, ek(Ia), c.n, ek(Ic), ek(G1), pc(T1), pc(T2)),
         "Over het deel in schijf 1 betalen ze allebei %s" % pc(T1),
         ["%s betaalt over het hele inkomen %s" % (c.n, pc(T2)), "%s betaalt in schijf 1 minder procent dan %s" % (a.n, c.n),
          "%s betaalt alleen belasting over het deel in schijf 2" % c.n],
         "In schijf 1 betaalt iedereen hetzelfde percentage: %s. %s betaalt alleen over het deel boven %s het hogere percentage van schijf 2. "
         "Dat deel is %s − %s = %s." % (pc(T1), c.n, ek(G1), g(Ic), g(G1), ek(Ic - G1)))
    b.mc(o, 2, "Een land stapt over van een progressief stelsel op een vlaktaks. Wie heeft daar het meeste voordeel van?",
         "Mensen met een hoog inkomen", ["Mensen met een laag inkomen", "Mensen met een uitkering", "Iedereen heeft evenveel voordeel"],
         "Bij een progressief stelsel betalen hoge inkomens een hoger percentage. Bij een vlaktaks betaalt iedereen hetzelfde percentage. "
         "Mensen met een hoog inkomen houden dan meer over. De verschillen tussen arm en rijk worden groter.")
    a, c, d = q[2], q[3], q[4]
    while True:
        Ia = heel(r, 24000, 36000, 1000)
        Ic = heel(r, 52000, 68000, 1000)
        Id = heel(r, 88000, 99000, 1000)
        if not {Ia, Ic, Id} & MIJD_INKOMEN:
            break
    assert Ia < G1 < Ic < G2 < Id
    b.mc(o, 2, "De overheid verhoogt alleen het percentage van schijf 3. Schijf 3 begint boven %s. %s heeft een belastbaar inkomen van %s, "
               "%s van %s en %s van %s. Wie gaat meer belasting betalen?" % (ek(G2), a.n, ek(Ia), c.n, ek(Ic), d.n, ek(Id)),
         "Alleen %s" % d.n, ["%s en %s" % (c.n, d.n), "%s, %s en %s" % (a.n, c.n, d.n), "Alleen %s" % c.n],
         "Een hoger percentage in schijf 3 merk je alleen als je inkomen in schijf 3 hebt. Alleen het inkomen van %s komt boven %s. "
         "Voor %s en %s verandert er niets." % (d.n, ek(G2), a.n, c.n))
    b.gf(o, 2, [("Bij een proportioneel stelsel betaalt iemand met %s inkomen meer euro's belasting dan iemand met %s inkomen." % (ek(60000), ek(20000)), True),
                ("Door een degressief stelsel worden de verschillen tussen arm en rijk groter.", True),
                ("In Nederland betaal je over je hele inkomen het percentage van je hoogste schijf.", False),
                ("Een vlaktaks is een progressief stelsel.", False),
                ("Bij een degressief stelsel is het percentage voor hoge inkomens lager dan voor lage inkomens.", True)],
         ["Proportioneel: iedereen betaalt hetzelfde percentage, niet hetzelfde bedrag. Wie meer verdient, betaalt dus meer euro's.",
          "Degressief: hoge inkomens betalen een lager percentage. Zij houden meer over. De verschillen worden groter.",
          "In Nederland betaal je het percentage van een schijf alleen over het deel van je inkomen in die schijf.",
          "Een vlaktaks is een proportioneel stelsel: één percentage voor iedereen."])
    q2 = q[10:14]
    al = set()  # elk inkomen en elk percentage komt maar in één van de twee opgaven voor
    for nr, (a, c) in enumerate([(q2[0], q2[1]), (q2[2], q2[3])]):
        while True:
            Ia = heel(r, 18000, 30000, 2000)
            Ic = heel(r, 64000, 98000, 2000)
            laag, hoog = D(r.choice(["12.5", "15", "17.5"])), D(r.choice(["27.5", "30", "32.5"]))
            pa, pc_ = (laag, hoog) if nr == 0 else (hoog, laag)
            if Ia not in MIJD_INKOMEN and Ic not in MIJD_INKOMEN and not {Ia, Ic, laag, hoog} & al:
                break
        al.update((Ia, Ic, laag, hoog))
        Ba, Bc = procent(pa, Ia), procent(pc_, Ic)
        assert aandeel(Ba, Ia) == pa and aandeel(Bc, Ic) == pc_
        j = soort_stelsel(pa, pc_)
        assert j == (0, 2)[nr]
        slot = ["%s heeft het hoogste inkomen en betaalt een %s percentage: %s tegen %s." % (c.n, ("hoger", "", "lager")[j], pc(pc_), pc(pa)),
                ("Hoe hoger het inkomen, hoe hoger het percentage: progressief.", "", "Hoe hoger het inkomen, hoe lager het percentage: degressief.")[j]]
        if j == 2 and Bc > Ba:
            slot.append("Let op: %s betaalt wel meer euro's belasting dan %s, maar in verhouding minder." % (c.n, a.n))
        b.reken(o, 2, "Het land van %s en %s" % (a.n, c.n), [
            deel("a", "Hoeveel procent van het inkomen betaalt %s aan belasting?" % a.n,
                 [form(F_DEEL, "Je berekent hoeveel procent de belasting van het inkomen is."),
                  ber("%s heeft een inkomen van %s en betaalt %s belasting. Bereken hoeveel procent van het inkomen dat is." % (a.n, ek(Ia), ek(Ba)),
                      "(%s : %s) × 100 = %s" % (g(Ba), g(Ia), g(pa))),
                  num(pa, "Percentage van %s" % a.n, eenh="%", tol=0.05)],
                 [F_DEEL, "(%s : %s) × 100 = %s" % (g(Ba), g(Ia), pc(pa))]),
            deel("b", "Hoeveel procent van het inkomen betaalt %s aan belasting?" % c.n,
                 [ber("%s heeft een inkomen van %s en betaalt %s belasting. Bereken hoeveel procent van het inkomen dat is." % (c.n, ek(Ic), ek(Bc)),
                      "(%s : %s) × 100 = %s" % (g(Bc), g(Ic), g(pc_))),
                  num(pc_, "Percentage van %s" % c.n, eenh="%", tol=0.05)],
                 ["(%s : %s) × 100 = %s" % (g(Bc), g(Ic), pc(pc_))]),
            deel("c", "Welk belastingstelsel heeft dit land? Kijk naar de twee percentages.", [keuze("Het stelsel is", STELSELS, j)], slot)],
            tekst="%s en %s wonen in hetzelfde land. In de tabel zie je hun inkomen en de belasting die ze daarover betalen." % (a.n, c.n),
            tabel=[["Inwoner", "Inkomen per jaar", "Belasting per jaar"], [a.n, ek(Ia), ek(Ba)], [c.n, ek(Ic), ek(Bc)]])

    # ---------- 3 sterren
    a, c = q[5], q[6]
    while True:
        Ia = heel(r, 22000, 33000, 1000)
        Ic = G2 + heel(r, 24000, 44000, 2000)
        if Ia not in MIJD_INKOMEN and Ic not in MIJD_INKOMEN and not randgeval(box1(Ic), Ic):
            break
    gem_a, gem_c = aandeel(box1(Ia), Ia), aandeel(box1(Ic), Ic)
    assert gem_a == T1 and gem_c > gem_a
    al = {Ia, Ic}  # deze inkomens komen bij de vlaktaks hieronder niet nog een keer voor
    b.uitleg(o, 3, "Waarom betaalt %s gemiddeld meer?" % c.n,
             "Leg met de schijven uit waarom %s gemiddeld een hoger percentage belasting betaalt dan %s." % (c.n, a.n),
             "Uitleg met de schijven",
             "Het inkomen van %s valt helemaal in schijf 1. %s betaalt over alles %s. Bij %s valt een deel van het inkomen in schijf 2 en in schijf 3. "
             "Over die delen betaalt %s %s en %s. Gemiddeld komt %s daardoor hoger uit: %s tegen %s."
             % (a.n, a.Hij, pc(T1), c.n, c.hij, pc(T2), pc(T3), c.n, pc(gem_c, 1), pc(gem_a, 1)),
             ["het inkomen van %s valt helemaal in schijf 1 (%s)" % (a.n, pc(T1)),
              "bij %s valt een deel van het inkomen in schijf 2 en schijf 3, waar het percentage hoger is" % c.n],
             tekst="%s %s heeft een belastbaar inkomen van %s. %s heeft een belastbaar inkomen van %s." % (SCHIJFTEKST, a.n, ek(Ia), c.n, ek(Ic)))
    p = q[7]
    while True:
        grens = D(r.choice([20000, 30000, 40000]))
        p1, p2 = D(r.choice([10, 20])), D(r.choice([40, 50]))
        I = grens + D(r.choice([30000, 40000, 50000, 60000]))
        rest = I - grens
        x1, x2 = procent(p1, grens), procent(p2, rest)
        goed, f1, f2, f3 = x1 + x2, procent(p2, I), procent(p1, I), x2
        if len({goed, f1, f2, f3}) == 4 and I not in MIJD_INKOMEN:
            break
    b.mc(o, 3, "Stel: in een land betaal je %s belasting over de eerste %s van je inkomen. Over alles daarboven betaal je %s. "
               "%s verdient %s. Hoeveel belasting betaalt %s?" % (pc(p1), ek(grens), pc(p2), p.n, ek(I), p.n),
         ek(goed), [ek(f1), ek(f2), ek(f3)],
         "Eerste %s: (%s : 100) × %s = %s. Daarboven: %s − %s = %s en (%s : 100) × %s = %s. Samen: %s + %s = %s. "
         "Het hoge percentage betaal je alleen over het deel boven %s."
         % (ek(grens), g(p1), g(grens), ek(x1), g(I), g(grens), g(rest), g(p2), g(rest), ek(x2), g(x1), g(x2), ek(goed), ek(grens)))
    b.mc(o, 3, "De overheid verhoogt alleen het percentage van schijf 1. Wie gaat daardoor meer belasting betalen?",
         "Iedereen met inkomen in box 1, ook de hoge inkomens",
         ["Alleen mensen van wie alles in schijf 1 valt", "Alleen mensen met inkomen in schijf 2 of schijf 3",
          "Niemand: het percentage van schijf 3 blijft het hoogst"],
         "Elk inkomen vult eerst schijf 1. Ook mensen met een hoog inkomen betalen dus over het eerste deel het percentage van schijf 1. "
         "Een hoger percentage in schijf 1 raakt iedereen.")
    dl, dh, pl_, ph_ = D(20000), D(120000), D(30), D(15)
    bl, bh = procent(pl_, dl), procent(ph_, dh)
    assert bh > bl and soort_stelsel(pl_, ph_) == 2
    b.gf(o, 3, [("Bij een vlaktaks betaalt iemand met twee keer zoveel inkomen ook twee keer zoveel euro's belasting.", True),
                ("Bij een progressief stelsel betaalt iemand met een hoog inkomen een hoger percentage en ook meer euro's belasting.", True),
                ("Een land heeft een degressief stelsel. Bij een inkomen van %s betaal je %s belasting, bij %s betaal je %s. "
                 "Met %s betaal je in dat land dus minder euro's belasting dan met %s." % (ek(dl), pc(pl_), ek(dh), pc(ph_), ek(dh), ek(dl)), False),
                ("Hebben alle schijven hetzelfde percentage? Dan is het stelsel proportioneel.", True),
                ("De overheid verlaagt alleen het percentage van de hoogste schijf. De verschillen tussen arm en rijk worden dan kleiner.", False)],
         ["Vlaktaks: hetzelfde percentage voor iedereen. Twee keer zoveel inkomen geeft dan ook twee keer zoveel belasting.",
          "Progressief: een hoger percentage over een hoger inkomen. Dat zijn ook meer euro's.",
          "Degressief gaat over het percentage, niet over het bedrag. (%s : 100) × %s = %s en (%s : 100) × %s = %s. "
          "Het hoge inkomen betaalt een lager percentage, maar meer euro's." % (g(pl_), g(dl), ek(bl), g(ph_), g(dh), ek(bh)),
          "Met in elke schijf hetzelfde percentage betaalt iedereen hetzelfde percentage. Dat is proportioneel.",
          "Een lager percentage in de hoogste schijf is alleen gunstig voor hoge inkomens. De verschillen worden dan groter."])
    paren = [("A", 10000, 10, 50000, 20), ("B", 20000, 30, 80000, 20), ("C", 20000, 20, 60000, 20),
             ("D", 25000, 30, 75000, 30), ("E", 30000, 15, 90000, 25), ("F", 40000, 25, 100000, 15)]
    sit, uit = [], []
    for naam, i1, pr1, i2, pr2 in paren:
        t1, t2 = procent(pr1, i1), procent(pr2, i2)
        j = soort_stelsel(pr1, pr2)
        sit.append(("Land %s: bij een inkomen van %s betaal je %s belasting. Bij %s betaal je %s." % (naam, ek(i1), ek(t1), ek(i2), ek(t2)), j))
        uit.append("Land %s: (%s : %s) × 100 = %s en (%s : %s) × 100 = %s. %s."
                   % (naam, g(t1), g(i1), pc(pr1), g(t2), g(i2), pc(pr2),
                      ("Het percentage stijgt: progressief", "Het percentage blijft gelijk: proportioneel", "Het percentage daalt: degressief")[j]))
    assert sorted(j for _, j in sit) == [0, 0, 1, 1, 2, 2]
    b.indeel(o, 3, "Reken uit: welk stelsel?",
             "Reken bij elk land uit hoeveel procent van het inkomen je aan belasting betaalt. Kies daarna het stelsel.", STELSELS, sit,
             ["Bereken steeds: (belasting : inkomen) × 100."] + uit)
    a, c = q[8], q[9]
    while True:
        V = D(r.choice([37, 38, 39, 40]))
        Ia = heel(r, 24000, 36000, 1000)
        Ic = G2 + heel(r, 16000, 44000, 2000)
        if Ia in MIJD_INKOMEN or Ic in MIJD_INKOMEN or {Ia, Ic} & al:
            continue
        Ta, Tc = box1(Ia), box1(Ic)
        Na, Nc = procent(V, Ia), procent(V, Ic)
        if Na > Ta and Nc < Tc:
            break
    model = ("%s heeft het hoogste inkomen en houdt door de vlaktaks meer over. %s heeft het laagste inkomen en houdt minder over. "
             "Het verschil tussen hun inkomens na belasting wordt dus groter." % (c.n, a.n))
    b.reken(o, 3, "Van schijven naar een vlaktaks", [
        deel("a", "Bereken de belasting van %s bij de vlaktaks." % a.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bij de vlaktaks betaalt %s %s over het hele belastbaar inkomen. Bereken de belasting."
                  % (a.n, ek(Ia), a.hij, pc(V)), "(%s : 100) × %s = %s" % (g(V), g(Ia), g(Na))),
              num(Na, "Belasting van %s bij de vlaktaks" % a.n, tol=0.5)],
             ["(%s : 100) × %s = %s" % (g(V), g(Ia), ek(Na))]),
        deel("b", "Bereken de belasting van %s bij de vlaktaks." % c.n,
             [ber("%s heeft een belastbaar inkomen van %s. Bij de vlaktaks betaalt %s %s over het hele belastbaar inkomen. Bereken de belasting."
                  % (c.n, ek(Ic), c.hij, pc(V)), "(%s : 100) × %s = %s" % (g(V), g(Ic), g(Nc))),
              num(Nc, "Belasting van %s bij de vlaktaks" % c.n, tol=0.5)],
             ["(%s : 100) × %s = %s" % (g(V), g(Ic), ek(Nc))]),
        deel("c", "Wie betaalt door de vlaktaks minder belasting dan nu? Hoeveel euro minder?",
             [keuze("Minder belasting betaalt", [a.n, c.n], 1), num(Tc - Nc, "Verschil met nu", tol=0.5)],
             ["%s: %s − %s = %s meer dan nu." % (a.n, g(Na), g(Ta), ek(Na - Ta)),
              "%s: %s − %s = %s minder dan nu." % (c.n, g(Tc), g(Nc), ek(Tc - Nc))]),
        deel("d", "Wat gebeurt er door de vlaktaks met het verschil tussen hun inkomens na belasting? Leg uit.",
             [keuze("Het verschil wordt", ["groter", "kleiner", "niet groter of kleiner"], 0),
              open_("%s (belastbaar inkomen %s) betaalt door een vlaktaks %s meer belasting. %s (belastbaar inkomen %s) betaalt %s minder. "
                    "Leg uit wat er daardoor gebeurt met het verschil tussen hun inkomens na belasting."
                    % (a.n, ek(Ia), ek(Na - Ta), c.n, ek(Ic), ek(Tc - Nc)), "Uitleg", model,
                    ["het hoge inkomen houdt meer over en het lage inkomen houdt minder over, dus het verschil wordt groter"])],
             [model, "Bij een vlaktaks betaalt iedereen hetzelfde percentage. Dat is gunstig voor hoge inkomens."])],
        tekst="%s heeft een belastbaar inkomen van %s. Met de schijven van nu betaalt %s %s belasting in box 1. "
              "%s heeft een belastbaar inkomen van %s. Met de schijven van nu betaalt %s %s. "
              "Stel: de overheid vervangt de schijven door een vlaktaks van %s. Iedereen betaalt dan %s over het hele belastbaar inkomen."
              % (a.n, ek(Ia), a.hij, ek(Ta), c.n, ek(Ic), c.hij, ek(Tc), pc(V), pc(V)))


# ------------------------------------------------------------------ heffingskortingen (6.2)
def korting(b):
    o = "korting"
    r = random.Random(6340)
    q = mensen(6341, 17)

    # ---------- 1 ster
    b.mc(o, 1, "Waar gaat een heffingskorting van af?", "Van de belasting die je moet betalen",
         ["Van het brutoloon dat je per maand verdient", "Van de WOZ-waarde van je koophuis", "Van het spaargeld op je rekening"],
         "Een heffingskorting is een korting op de belasting zelf. Je loon blijft hetzelfde, maar je betaalt minder belasting.")
    b.mc(o, 1, "Welke heffingskorting krijgt bijna iedereen?", "De algemene heffingskorting",
         ["De arbeidskorting", "De ouderenkorting", "De jonggehandicaptenkorting"],
         "Bijna iedereen krijgt de algemene heffingskorting. De arbeidskorting is er alleen voor mensen die werken.")
    b.mc(o, 1, "Welke van deze vier is een heffingskorting?", "De ouderenkorting", ["De hypotheekrente", "De bijtelling", "Het eigenwoningforfait"],
         "De ouderenkorting is een heffingskorting: ze gaat van de belasting af. Hypotheekrente is een aftrekpost. "
         "De bijtelling en het eigenwoningforfait tel je bij je inkomen op.")
    b.mc(o, 1, "Waarom is er een arbeidskorting?", "Om werken aantrekkelijker te maken",
         ["Om sparen aantrekkelijker te maken", "Om een huis kopen goedkoper te maken", "Om mensen eerder te laten stoppen met werken"],
         "De arbeidskorting is er alleen voor mensen die werken. Zij betalen minder belasting en houden meer over van hun loon. "
         "Zo wordt werken aantrekkelijker.")
    b.gf(o, 1, [("Een heffingskorting is een korting op de belasting.", True),
                ("Door een heffingskorting wordt je brutoloon hoger.", False),
                ("De bedragen van de heffingskortingen zijn elk jaar hetzelfde.", False),
                ("De arbeidskorting is er voor mensen die werken.", True)],
         ["Een heffingskorting gaat van de belasting af. Je brutoloon verandert er niet door.",
          "De overheid past de bedragen van de heffingskortingen elk jaar aan.",
          "De arbeidskorting is er alleen voor wie werkt."])
    b.indeel(o, 1, "Van je inkomen of van je belasting?", "Gaat dit bedrag van je inkomen af of van je belasting?",
             ["Gaat van je inkomen af", "Gaat van je belasting af"], [
                 ("Hypotheekrente", 0),
                 ("Arbeidskorting", 1),
                 ("Giften aan goede doelen", 0),
                 ("Algemene heffingskorting", 1),
                 ("Ouderenkorting", 1),
                 ("Reiskosten met het openbaar vervoer naar je werk", 0)],
             ["Een aftrekpost gaat van je inkomen af. Je belastbaar inkomen wordt lager.",
              "Een heffingskorting gaat van de belasting zelf af."])

    # ---------- 2 sterren
    # De personen staan hier met opzet niet op volgorde: zo heeft niemand dezelfde situatie als iemand met die naam in vb6b.
    p = q[14]
    b.mc(o, 2, "%s is 30 jaar en werkt als kok in een restaurant. Op welke twee heffingskortingen heeft %s recht?" % (p.n, p.hij),
         "Algemene heffingskorting en arbeidskorting",
         ["Algemene heffingskorting en ouderenkorting", "Arbeidskorting en ouderenkorting", "Ouderenkorting en alleenstaande-ouderenkorting"],
         "%s werkt, dus %s krijgt de arbeidskorting. De algemene heffingskorting krijgt bijna iedereen. De ouderenkorting is er voor AOW'ers."
         % (p.n, p.hij))
    p = q[1]
    b.mc(o, 2, "%s zit op school en heeft een bijbaan in een bioscoop. Over het loon hoeft %s geen inkomstenbelasting te betalen. Hoe komt dat?"
         % (p.n, p.hij),
         "De heffingskortingen zijn hoger dan de belasting",
         ["Scholieren hoeven nooit belasting te betalen", "Over het loon van een bijbaan wordt geen belasting berekend",
          "De werkgever betaalt alle belasting voor scholieren"],
         "Over het loon van een bijbaan wordt gewoon belasting berekend. Maar de algemene heffingskorting en de arbeidskorting zijn samen hoger dan die belasting. "
         "Dan blijft er %s over." % ek(0))
    a, c = q[2], q[3]
    while True:
        Ia = heel(r, 21000, 27000, 1000)
        Ic = heel(r, 88000, 99000, 1000)
        if Ia not in MIJD_INKOMEN and Ic not in MIJD_INKOMEN:
            break
    b.mc(o, 2, "%s heeft een inkomen van %s. %s heeft een inkomen van %s. Wie krijgt de hoogste algemene heffingskorting?" % (a.n, ek(Ia), c.n, ek(Ic)),
         "%s: bij een hoger inkomen wordt de korting kleiner" % a.n,
         ["%s: bij een hoger inkomen wordt de korting groter" % c.n, "Allebei evenveel: de korting is voor iedereen gelijk",
          "%s: alleen wie veel belasting betaalt, krijgt korting" % c.n],
         "Bijna iedereen krijgt de algemene heffingskorting. Maar wie meer verdient, krijgt een kleinere korting. "
         "%s heeft het laagste inkomen en krijgt dus de hoogste korting." % a.n)
    b.mc(o, 2, "Waarom geeft de overheid heffingskortingen?", "Om sommige groepen minder belasting te laten betalen",
         ["Om alle mensen precies evenveel belasting te laten betalen", "Om de brutolonen van alle werknemers hoger te maken",
          "Om mensen met veel spaargeld extra te belonen"],
         "Met heffingskortingen laat de overheid sommige groepen minder belasting betalen, zoals werkenden en ouderen. "
         "Zo stimuleert de overheid ook gedrag, zoals werken.")
    b.gf(o, 2, [("Een heffingskorting maakt je belastbaar inkomen lager.", False),
                ("Door de arbeidskorting houd je meer over als je werkt.", True),
                ("Heb je recht op twee heffingskortingen? Dan gaan ze allebei van je belasting af.", True),
                ("Alleen mensen met een koophuis krijgen een heffingskorting.", False),
                ("AOW'ers krijgen een extra heffingskorting.", True)],
         ["Een heffingskorting verandert je belastbaar inkomen niet. Ze gaat van de belasting af.",
          "Wie werkt, krijgt de arbeidskorting. Je betaalt dan minder belasting en houdt meer over.",
          "Alle heffingskortingen waar je recht op hebt, tel je op. Samen gaan ze van je belasting af.",
          "Bijna iedereen krijgt de algemene heffingskorting, ook huurders. AOW'ers krijgen een extra heffingskorting."])
    a, c, d, e, f, h = q[10], q[11], q[15], q[13], q[5], q[0]
    b.indeel(o, 2, "Wat verandert er?", "Wat verandert er door dit bedrag: het belastbaar inkomen, of alleen de belasting die je moet betalen?",
             ["Het belastbaar inkomen verandert", "Alleen de belasting verandert"], [
                 ("%s krijgt de arbeidskorting." % a.n, 1),
                 ("%s trekt hypotheekrente af." % c.n, 0),
                 ("%s krijgt de ouderenkorting." % d.n, 1),
                 ("%s telt de bijtelling van een auto van de zaak op." % e.n, 0),
                 ("%s trekt een gift aan een goed doel af." % f.n, 0),
                 ("De algemene heffingskorting van %s gaat omhoog." % h.n, 1)],
             ["Aftrekposten en bedragen die je optelt, veranderen het belastbaar inkomen. Daardoor verandert ook de belasting.",
              "Een heffingskorting verandert het belastbaar inkomen niet. Ze gaat van de belasting zelf af."])

    # ---------- 3 sterren
    p = q[4]
    X = D(r.choice([1500, 2000, 2500]))
    V = procent(T1, X)
    b.uitleg(o, 3, "Aftrekpost of heffingskorting?",
             "Waarmee betaalt %s de minste belasting? Leg uit. Schrijf bij allebei op hoeveel euro belasting het scheelt." % p.n,
             "Keuze, met uitleg en bedragen",
             "Met de heffingskorting. Die gaat helemaal van de belasting af: %s betaalt %s minder belasting. "
             "De aftrekpost maakt het belastbaar inkomen %s lager. Dat scheelt (%s : 100) × %s = %s belasting."
             % (p.n, ek(X), ek(X), g(T1), g(X), ek(V)),
             ["de heffingskorting scheelt %s belasting, want die gaat van de belasting zelf af" % ek(X),
              "de aftrekpost scheelt %s: het belastbaar inkomen wordt %s lager en daarover betaal je %s" % (ek(V), ek(X), pc(T1))],
             tekst="Stel: %s mag kiezen tussen een aftrekpost van %s en een heffingskorting van %s. "
                   "Het belastbaar inkomen van %s valt helemaal in schijf 1. Daar is het tarief %s." % (p.n, ek(X), ek(X), p.n, pc(T1)))
    p = q[12]
    while True:
        loon = heel(r, 3500, 6500, 500)
        K = heel(r, 3200, 3900, 100)
        Lh = heel(r, 160, 420, 10)
        if loon not in (4000, 5000):
            break
    B = procent(T1, loon)
    assert K > B > Lh
    b.mc(o, 3, "%s zit op school en heeft een bijbaan. De belasting in box 1 over %s loon is %s. %s heffingskortingen zijn samen %s. "
               "De werkgever heeft dit jaar %s loonheffing ingehouden. Wat gebeurt er na de aangifte?" % (p.n, p.zijn, ek(B), p.Zijn, ek(K), ek(Lh)),
         "%s krijgt de loonheffing van %s terug" % (p.n, ek(Lh)),
         ["%s krijgt het verschil van %s terug" % (p.n, ek(K - B)), "%s betaalt nog %s belasting bij" % (p.n, ek(B - Lh)),
          "%s betaalt niets en krijgt niets terug" % p.n],
         "De heffingskortingen (%s) zijn hoger dan de belasting (%s). %s is dus %s inkomstenbelasting verschuldigd. "
         "Het verschil tussen de kortingen en de belasting krijg je niet uitbetaald. De ingehouden loonheffing van %s krijgt %s wel terug."
         % (ek(K), ek(B), p.n, ek(0), ek(Lh), p.n))
    a, c = q[6], q[7]
    B1 = heel(r, 7000, 12000, 500)
    b.mc(o, 3, "%s en %s hebben allebei %s belasting in box 1 en niets in box 3. %s werkt in loondienst. %s heeft een uitkering en werkt niet. "
               "Wie betaalt de minste inkomstenbelasting?" % (a.n, c.n, ek(B1), a.n, c.n),
         "%s, want %s krijgt ook de arbeidskorting" % (a.n, a.hij),
         ["%s, want een uitkering is vrij van belasting" % c.n, "%s, want %s krijgt een hogere arbeidskorting" % (c.n, c.hij),
          "Allebei evenveel, want de belasting in box 1 is gelijk"],
         "Allebei krijgen ze de algemene heffingskorting. Alleen %s werkt en krijgt daarom ook de arbeidskorting. "
         "Bij %s gaat er dus meer van de belasting af." % (a.n, a.n))
    b.mc(o, 3, "Mensen met een laag inkomen krijgen een hogere algemene heffingskorting dan mensen met een hoog inkomen. "
               "Wat is het gevolg voor de inkomens na belasting?",
         "De verschillen tussen de inkomens worden kleiner",
         ["De verschillen tussen de inkomens worden groter", "De verschillen tussen de inkomens blijven gelijk",
          "Iedereen houdt na belasting precies evenveel over"],
         "Lage inkomens krijgen meer korting. Zij betalen daardoor in verhouding minder belasting en houden meer over. "
         "De verschillen tussen de inkomens worden kleiner. Dat heet nivelleren.")
    a, c = q[8], q[9]
    Y = D(r.choice([300, 400, 600]))
    b.mc(o, 3, "Het inkomen van %s valt helemaal in schijf 1 (%s). Het inkomen van %s komt tot in schijf 3 (%s). "
               "Allebei krijgen ze een extra heffingskorting van %s. Wie heeft daar het meeste voordeel van?" % (a.n, pc(T1), c.n, pc(T3), ek(Y)),
         "Allebei evenveel: ze betalen %s minder belasting" % ek(Y),
         ["%s: in schijf 3 is een heffingskorting meer waard" % c.n, "%s: in schijf 1 is een heffingskorting meer waard" % a.n,
          "%s: wie het meeste verdient, krijgt de meeste korting" % c.n],
         "Een heffingskorting gaat van de belasting zelf af. Het maakt niet uit in welke schijf je inkomen valt. "
         "Allebei betalen ze %s minder belasting. Bij een aftrekpost is dat anders: hoeveel die scheelt, hangt af van het percentage van je schijf." % ek(Y))
    p = q[16]
    Bk = heel(r, 600, 1500, 100)
    Kk = heel(r, 3100, 3800, 100)
    b.gf(o, 3, [("%s heeft %s belasting in box 1 en box 3 samen. %s heffingskortingen zijn samen %s. %s krijgt het verschil van %s uitbetaald."
                 % (p.n, ek(Bk), p.Zijn, ek(Kk), p.n, ek(Kk - Bk)), False),
                ("Krijg je een heffingskorting? Dan verandert je belastbaar inkomen niet.", True),
                ("Door de algemene heffingskorting betaal je over de eerste euro's die je verdient eigenlijk geen belasting.", True),
                ("Wie niet werkt, krijgt geen enkele heffingskorting.", False)],
         ["Zijn de heffingskortingen hoger dan de belasting? Dan betaal je %s. Het verschil krijg je niet uitbetaald." % ek(0),
          "Een heffingskorting gaat van de belasting af, niet van het inkomen.",
          "De algemene heffingskorting haalt de belasting over het eerste stuk van je inkomen weg. Over dat stuk betaal je dus eigenlijk niets.",
          "De arbeidskorting is alleen voor werkenden. De algemene heffingskorting krijgt bijna iedereen, ook wie niet werkt."])
