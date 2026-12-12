# Vragenbank H6, paragraaf 6.2 (tweede deel). Onderwerpen: box3 (belasting over je vermogen) en tebetalen (te betalen belasting en de loonheffing).
# Allebei rekenonderwerpen: per ster rekenopgaven uit generators met vaste seeds, plus een paar korte begripsvragen.
# Rekenafspraken uit de dia's en werkbladen van de docent (versies 2026, belastingjaar 2025):
#   box 3       vermogen − heffingsvrij vermogen (€57.000) = belastbaar vermogen; fictief rendement 1,4%; belasting 36%, in euro's met 2 decimalen
#   te betalen  belasting box 1 + belasting box 3 − heffingskortingen (nooit lager dan €0); daarna vergelijken met de ingehouden loonheffing
#   box 1       per schijf (percentage : 100) × het bedrag in die schijf, per schijf naar beneden afgerond op hele euro's
# De voorbeelden van de docent staan hier alleen als controle (assert). Ze komen niet als oefenvraag in de bank: niet de getallen en niet de namen.
import random
from decimal import Decimal as D, ROUND_FLOOR
from vragenbank import num, keuze, form, ber, deel, g, eu, ek, pc, rnd, F_PCT
from vbhulp import personen, heel, NAMEN

VRIJ, REND, TAR3 = D(57000), D("1.4"), D(36)   # box 3: heffingsvrij vermogen, fictief rendement (%) en belasting (%)
G1, G2 = D(38400), D(76800)                     # box 1: einde van schijf 1 en van schijf 2
TAR1 = (D("35.8"), D("37.5"), D("49.5"))        # box 1: tarief per schijf (%)
HK = dict(alg=("algemene heffingskorting", D(3068)), arb=("arbeidskorting", D(5599)), comb=("inkomensafhankelijke combinatiekorting", D(2986)),
          oud=("ouderenkorting", D(2035)), alleen=("alleenstaande-ouderenkorting", D(531)))
HK_TABEL = [["Heffingskortingen 2025", "Bedrag"]] + [[t.capitalize(), ek(x)] for t, x in HK.values()]
SCHIJVEN = [["Schijf", "Belastbaar inkomen", "Tarief"], ["1", "t/m " + ek(G1), pc(TAR1[0])],
            ["2", "%s t/m %s" % (ek(G1), ek(G2)), pc(TAR1[1])], ["3", "boven " + ek(G2), pc(TAR1[2])]]
REGEL3 = "Het heffingsvrij vermogen is %s. Het fictief rendement is %s. De belasting in box 3 is %s van het fictief rendement." % (ek(VRIJ), pc(REND), pc(TAR3))
REGEL3P = REGEL3.replace(ek(VRIJ) + ".", ek(VRIJ) + " per persoon.")
FORM_REND = "Je berekent het fictief rendement. Dat is een percentage van het belastbaar vermogen."
DEC2 = "Geef je antwoord in euro's met 2 decimalen."
SCHIJF_AF = "Rond de belasting per schijf naar beneden af op hele euro's."
TERUG_BIJ = ["krijgt geld terug", "moet bijbetalen"]
V_MC = VRIJ + 50000  # het vermogen achter de meerkeuzevraag over het fictief rendement (belastbaar vermogen €50.000): staat in geen rekenopgave
# Getallen uit de dia's, werkbladen en oefentoetsen van de docent (en de bestaande toets op de site): die gebruikt de bank niet.
MIJD_V = {D(x) for x in (60000, 62000, 65000, 70000, 77000, 82000, 88000)}              # vermogens
MIJD_B = {D(x) for x in (3000, 8000, 10000, 13000, 15000, 20000, 25000, 31000)}         # belastbare vermogens
MIJD_I = {D(x) for x in (8000, 30000, 34000, 40000, 44800, 50000, 70000, 72000, 78000, 80000, 85000, 86000, 90000, 92600)}  # belastbare inkomens
# Namen uit de voorbeelden van de docent over de inkomstenbelasting (H6) en uit de toets die al op de site staat: die krijgen hier geen opgave.
MIJD_NAAM = {"Daan", "Kim", "Lotte", "Milan", "Sanne", "Sem", "Willem", "Yara", "Yasin"}


# ------------------------------------------------------------------ rekenregels
def b3(V):
    """Box 3: (belastbaar vermogen, fictief rendement, belasting). Niet afgerond: de belasting komt uit op centen."""
    B = max(D(V) - VRIJ, D(0))
    R = B * REND / 100
    return B, R, R * TAR3 / 100


def box1(I):
    """Box 1: (bedrag per schijf, belasting per schijf naar beneden afgerond op hele euro's, totale belasting)."""
    I = D(I)
    s = [min(I, G1), max(min(I, G2) - G1, D(0)), max(I - G2, D(0))]
    bel = [(x * t / 100).to_integral_value(rounding=ROUND_FLOOR) for x, t in zip(s, TAR1)]
    return s, bel, sum(bel)


def verschuldigd(b1, b3_, kortingen):
    """Belasting box 1 + belasting box 3 − heffingskortingen. Zijn de kortingen hoger, dan is het €0."""
    return max(b1 + b3_ - kortingen, D(0))


def terug(v, lh):
    """De verschuldigde inkomstenbelasting naast de ingehouden loonheffing: (0 = geld terug of 1 = bijbetalen, het bedrag)."""
    assert lh != v
    return (0 if lh > v else 1), abs(lh - v)


# Controlevoorbeelden uit de dia's en werkbladen van de docent
assert b3(77000) == (20000, 280, D("100.80")) and b3(70000) == (13000, 182, D("65.52")) and b3(88000) == (31000, 434, D("156.24"))
assert b3(57000)[2] == 0 and b3(50000) == (0, 0, 0)
assert box1(48500)[1:] == ([13747, 3787, 0], 17534) and box1(115500)[1:] == ([13747, 14400, 19156], 47303) and box1(44101)[1:] == ([13747, 2137, 0], 15884)
assert verschuldigd(D(23154), D(2325), HK["alg"][1] + HK["arb"][1]) == 16812 and verschuldigd(D(9840), D(1260), D(11233)) == 0
assert terug(D(15628), D(17250)) == (0, 1622) and terug(D(6633), D(6394)) == (1, 239)


# ------------------------------------------------------------------ hulp voor teksten en getallen
def mensen(seed, k):
    """k verschillende personen uit de namenlijst, zonder de namen uit de voorbeelden van de docent."""
    ps = [p for p in personen(seed, len(NAMEN)) if p.n not in MIJD_NAAM]
    assert len(ps) >= k and MIJD_NAAM <= {n for n, _ in NAMEN}
    return ps[:k]


def pd(p, **kw):
    """Naam en voornaamwoorden van een persoon, voor zinnen met %(n)s, %(hij)s, %(Hij)s, %(zijn)s en %(Zijn)s."""
    d = dict(n=p.n, hij=p.hij, Hij=p.Hij, zijn=p.zijn, Zijn=p.Zijn)
    d.update(kw)
    return d


def gb(x):
    """Getal in een som: 6.900 of 11.228,04."""
    return g(x) if x == x.to_integral_value() else g(x, 2)


def nieuw(gebruikt, kies):
    """Trek met kies() tot er een getal komt dat nog niet in een andere opgave staat."""
    while True:
        x = kies()
        if x not in gebruikt:
            gebruikt.add(x)
            return x


def mag_v(V, gebruikt, lastig=False):
    """Mag dit vermogen in een opgave? Niet als het in een voorbeeld van de docent staat, al in een andere opgave staat, of verwarring geeft."""
    B = V - VRIJ
    if V in MIJD_V or B in MIJD_B or B in MIJD_V or V in gebruikt:
        return False
    if V == 50000 or abs(B - VRIJ) <= 1000:  # €50.000 staat in de uitlegvraag; een belastbaar vermogen van (bijna) €57.000 lijkt te veel op het heffingsvrij vermogen
        return False
    return not (lastig and B % 5000 == 0)


def kies_v(r, lo, hi, gebruikt, lastig=False):
    """Een vermogen (veelvoud van €1.000). lastig: het belastbaar vermogen is geen veelvoud van €5.000."""
    while True:
        V = heel(r, lo, hi, 1000)
        if mag_v(V, gebruikt, lastig):
            gebruikt.add(V)
            return V


def kies_i(r, schijf, gebruikt):
    """Een belastbaar inkomen volgens de afspraken: helemaal in schijf 1 een veelvoud van €500, het deel in schijf 2 of 3 een veelvoud van €200.
    De inkomens in de opgaven liggen minstens €5.000 uit elkaar, en het bedrag in de hoogste schijf is elke keer anders."""
    def top(I):
        return I - G2 if I > G2 else I - G1 if I > G1 else I
    while True:
        I = heel(r, 27000, 37500, 500) if schijf == 1 else G1 + heel(r, 3600, 35600, 200) if schijf == 2 else G2 + heel(r, 2200, 41200, 200)
        if I in MIJD_I or any(abs(I - x) < 5000 or top(I) == top(x) for x in gebruikt):
            continue
        gebruikt.add(I)
        return I


def s_rend(B, R, euro=False):
    return "(%s : 100) × %s = %s" % (g(REND), g(B), ek(R) if euro else g(R))


def s_bel(R, T, euro=False):
    return "(%s : 100) × %s = %s" % (g(TAR3), g(R), eu(T) if euro else g(T, 2))


def box3_som(V):
    """De drie stappen van box 3 achter elkaar: (model voor de berekening, regels voor de uitwerking, belasting)."""
    B, R, T = b3(V)
    assert B > 0 and R == R.to_integral_value() and T == rnd(T, 2), V
    return ("%s − %s = %s, %s, %s" % (g(V), g(VRIJ), g(B), s_rend(B, R), s_bel(R, T)),
            ["Belastbaar vermogen: %s − %s = %s" % (g(V), g(VRIJ), ek(B)), "Fictief rendement: " + s_rend(B, R, True), "Belasting box 3: " + s_bel(R, T, True)], T)


def box3_vraag(wie, V, regel=REGEL3):
    return "%s heeft een vermogen van %s. %s Bereken de belasting in box 3." % (wie, ek(V), regel)


def box1_som(I):
    """De berekening van box 1: (model voor de berekening, regels voor de uitwerking, belasting)."""
    s, bel, tot = box1(I)

    def som(i, euro=False):  # (35,8 : 100) × 38.400 = 13.747,20 → 13.747
        ruw, uit = s[i] * TAR1[i] / 100, ek(bel[i]) if euro else g(bel[i])
        assert ruw == bel[i] or (i == 0 and s[0] == G1), I  # alleen de volle schijf 1 geeft centen
        return "(%s : 100) × %s = %s" % (g(TAR1[i]), g(s[i]), uit if ruw == bel[i] else "%s → %s" % (g(ruw, 2), uit))
    if I <= G1:
        return som(0), ["Het hele inkomen valt in schijf 1. Schijf 2 en 3 zijn leeg.", som(0, True)], tot
    if I <= G2:
        return ("%s, %s − %s = %s, %s, %s + %s = %s" % (som(0), g(I), g(G1), g(s[1]), som(1), g(bel[0]), g(bel[1]), g(tot)),
                ["Schijf 1 is vol: " + som(0, True), "In schijf 2 zit %s − %s = %s. %s" % (g(I), g(G1), ek(s[1]), som(1, True)), "Schijf 3 is leeg.",
                 "Belasting box 1: %s + %s = %s" % (g(bel[0]), g(bel[1]), ek(tot))], tot)
    return ("%s, %s, %s − %s = %s, %s, %s + %s + %s = %s" % (som(0), som(1), g(I), g(G2), g(s[2]), som(2), g(bel[0]), g(bel[1]), g(bel[2]), g(tot)),
            ["Schijf 1 is vol: " + som(0, True), "Schijf 2 is vol: %s − %s = %s. %s" % (g(G2), g(G1), ek(s[1]), som(1, True)),
             "In schijf 3 zit %s − %s = %s. %s" % (g(I), g(G2), ek(s[2]), som(2, True)),
             "Belasting box 1: %s + %s + %s = %s" % (g(bel[0]), g(bel[1]), g(bel[2]), ek(tot))], tot)


def recht(ks):
    """'de algemene heffingskorting, de arbeidskorting en de ouderenkorting'"""
    namen = ["de " + HK[k][0] for k in ks]
    return namen[0] if len(namen) == 1 else ", ".join(namen[:-1]) + " en " + namen[-1]


def ksom(ks):
    """De heffingskortingen bij elkaar: (bedrag, de optelsom als tekst)."""
    tot = sum(HK[k][1] for k in ks)
    return tot, "%s = %s" % (" + ".join(g(HK[k][1]) for k in ks), ek(tot))


def tb_uitw(p, v, lh):
    """Uitwerking van 'geld terug of bijbetalen'."""
    j, bedrag = terug(v, lh)
    if j == 0:
        return ["Er is meer loonheffing ingehouden (%s) dan %s verschuldigd is (%s)." % (ek(lh), p.n, ek(v)),
                "%s heeft te veel betaald en krijgt geld terug: %s − %s = %s" % (p.n, gb(lh), gb(v), ek(bedrag))]
    return ["Er is minder loonheffing ingehouden (%s) dan %s verschuldigd is (%s)." % (ek(lh), p.n, ek(v)),
            "%s heeft te weinig betaald en moet bijbetalen: %s − %s = %s" % (p.n, gb(v), gb(lh), ek(bedrag))]


def tb_deel(id_, p, v, lh, tol=0.005):
    """De laatste stap: de werkgever heeft loonheffing ingehouden. Geld terug of bijbetalen?"""
    j, bedrag = terug(v, lh)
    return deel(id_, "%s werkgever heeft dit jaar %s loonheffing ingehouden. Krijgt %s geld terug of moet %s bijbetalen? Bereken ook het bedrag."
                % (p.Zijn, ek(lh), p.n, p.hij), [keuze(p.n, TERUG_BIJ, j), num(bedrag, "Bedrag", tol=tol)], tb_uitw(p, v, lh))


def vul(b):
    gebruikt = {V_MC}            # de vermogens (en losse bedragen) die al in een opgave staan: elk vermogen komt maar één keer voor
    ps = mensen(62300, 25)       # box 3: in elke opgave een andere naam
    box3_1(b, ps[:7], gebruikt)
    box3_2(b, ps[7:13], gebruikt)
    box3_3(b, ps[13:21], gebruikt)
    box3_begrip(b, ps[21:])
    ps = mensen(62700, 25)       # te betalen: in elke opgave een andere naam
    tebetalen_1(b, ps[:6])
    tebetalen_2(b, ps[6:12])
    tebetalen_3(b, ps[12:18], gebruikt)
    tebetalen_begrip(b, ps[18:])


# ------------------------------------------------------------------ box 3, 1 ster: één stap
def box3_1(b, ps, gebruikt):
    r = random.Random(6231)
    # soort 1: betaal je belasting in box 3, en hoe groot is het belastbaar vermogen? Ook vermogens onder het heffingsvrij vermogen.
    zinnen = ["Het vermogen van %(n)s is %(V)s.", "%(n)s heeft %(V)s spaargeld. Dat is %(zijn)s hele vermogen.",
              "%(n)s heeft een vermogen van %(V)s.", "%(n)s spaart al jaren. %(Zijn)s vermogen is nu %(V)s."]
    for p, zin, wel in zip(ps[:4], zinnen, (True, False, True, False)):
        V = kies_v(r, 59000, 120000, gebruikt) if wel else kies_v(r, 21000, 55000, gebruikt)
        B = b3(V)[0]
        assert (B > 0) == wel
        b.reken("box3", 1, "Het vermogen van %s" % p.n, [
            deel("a", "Vergelijk het vermogen van %s met het heffingsvrij vermogen." % p.n,
                 [keuze("Betaalt %s belasting in box 3?" % p.n, ["Ja", "Nee"], 0 if wel else 1)],
                 ["Het vermogen (%s) is %s dan het heffingsvrij vermogen (%s). Dus %s betaalt %s belasting in box 3."
                  % (ek(V), "hoger" if wel else "lager", ek(VRIJ), p.n, "wel" if wel else "geen")]),
            deel("b", "Hoe groot is het belastbaar vermogen van %s?" % p.n, [num(B, "Belastbaar vermogen")],
                 ["Belastbaar vermogen = vermogen − heffingsvrij vermogen", "%s − %s = %s" % (g(V), g(VRIJ), ek(B))] if wel else
                 ["Alleen het deel van het vermogen boven %s is belastbaar vermogen." % ek(VRIJ),
                  "%s heeft niets boven %s. Het belastbaar vermogen is %s." % (p.n, ek(VRIJ), ek(B))])],
            tekst=zin % pd(p, V=ek(V)) + " " + REGEL3)
    # soort 2: het fictief rendement over het belastbaar vermogen
    zinnen = ["%(n)s heeft een vermogen van %(V)s. Het heffingsvrij vermogen is %(vrij)s. %(Zijn)s belastbaar vermogen is dus %(B)s.",
              "Het vermogen van %(n)s is %(V)s. Daarvan is %(vrij)s heffingsvrij vermogen. Het belastbaar vermogen is %(B)s.",
              "%(n)s heeft %(V)s spaargeld. Dat is %(zijn)s hele vermogen. Het heffingsvrij vermogen is %(vrij)s. Het belastbaar vermogen van %(n)s is %(B)s."]
    rest = "Het fictief rendement is %s. De belasting in box 3 is %s van het fictief rendement." % (pc(REND), pc(TAR3))
    for p, zin in zip(ps[4:], zinnen):
        V = nieuw(gebruikt, lambda: VRIJ + r.choice([30000, 35000, 40000, 45000, 75000, 80000, 85000]))
        B, R, T = b3(V)
        assert mag_v(V, set()) and R == R.to_integral_value()
        b.reken("box3", 1, "Het fictief rendement van %s" % p.n, [
            deel("", "Bereken het fictief rendement van %s." % p.n,
                 [form(F_PCT, FORM_REND),
                  ber("%s heeft een belastbaar vermogen van %s. Het fictief rendement is %s. Bereken het fictief rendement." % (p.n, ek(B), pc(REND)), s_rend(B, R)),
                  num(R, "Fictief rendement")],
                 [F_PCT, s_rend(B, R, True)])],
            tekst=zin % pd(p, V=ek(V), B=ek(B), vrij=ek(VRIJ)) + " " + rest)


# ------------------------------------------------------------------ box 3, 2 sterren: de drie stappen achter elkaar
def box3_2(b, ps, gebruikt):
    r = random.Random(6232)
    zinnen = ["%(n)s heeft een vermogen van %(V)s.",
              "%(n)s heeft %(V)s op een spaarrekening. %(Hij)s heeft geen beleggingen en geen schulden.",
              "%(n)s heeft jarenlang elke maand gespaard. %(Zijn)s vermogen is nu %(V)s.",
              "Het vermogen van %(n)s bestaat uit spaargeld en beleggingen. Samen is dat %(V)s. Schulden heeft %(hij)s niet.",
              "%(n)s is met pensioen. %(Hij)s heeft een vermogen van %(V)s.",
              "%(n)s heeft zuinig geleefd. %(Zijn)s vermogen is %(V)s."]
    for p, zin in zip(ps, zinnen):
        V = kies_v(r, 61000, 235000, gebruikt, lastig=True)
        B, R, T = b3(V)
        assert R == R.to_integral_value() and T == rnd(T, 2)
        b.reken("box3", 2, "Box 3: het vermogen van %s" % p.n, [
            deel("a", "Bereken het belastbaar vermogen van %s." % p.n, [num(B, "Belastbaar vermogen")],
                 ["Belastbaar vermogen = vermogen − heffingsvrij vermogen", "%s − %s = %s" % (g(V), g(VRIJ), ek(B))]),
            deel("b", "Bereken het fictief rendement.",
                 [form(F_PCT, FORM_REND),
                  ber("%s heeft een belastbaar vermogen van %s. Het fictief rendement is %s. Bereken het fictief rendement." % (p.n, ek(B), pc(REND)), s_rend(B, R)),
                  num(R, "Fictief rendement")],
                 [F_PCT, s_rend(B, R, True)]),
            deel("c", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (p.n, DEC2),
                 [ber("Het fictief rendement van %s is %s. De belasting in box 3 is %s van het fictief rendement. Bereken de belasting in box 3." % (p.n, ek(R), pc(TAR3)),
                      s_bel(R, T)),
                  num(T, "Belasting box 3")],
                 [s_bel(R, T, True)])],
            tekst=zin % pd(p, V=ek(V)) + " " + REGEL3)


# ------------------------------------------------------------------ box 3, 3 sterren: eerst het vermogen, vergelijken, extra sparen
def box3_3(b, ps, gebruikt):
    r = random.Random(6233)
    # soort 1: eerst het vermogen uitrekenen (spaargeld + beleggingen − schulden), dan de drie stappen
    zinnen = ["%(n)s heeft %(S)s spaargeld en %(E)s aan beleggingen. %(Hij)s heeft ook een schuld van %(K)s.",
              "%(n)s heeft %(S)s op een spaarrekening. %(Zijn)s beleggingen zijn %(E)s waard. %(Zijn)s schulden zijn samen %(K)s."]
    for p, zin in zip(ps[:2], zinnen):
        while True:
            S, E, K = heel(r, 34000, 92000, 1000), heel(r, 12000, 68000, 1000), heel(r, 6000, 29000, 1000)
            V = S + E - K
            if 61000 <= V <= 150000 and mag_v(V, gebruikt, lastig=True) and mag_v(S, gebruikt) and len({S, E, K, V} - gebruikt) == 4:
                break
        gebruikt.update((S, E, K, V))  # ook het spaargeld, de beleggingen en de schuld komen later niet terug als vermogen
        B, R, T = b3(V)
        assert R == R.to_integral_value() and T == rnd(T, 2)
        b.reken("box3", 3, "Spaargeld, beleggingen en schulden", [
            deel("a", "Bereken het vermogen van %s." % p.n, [num(V, "Vermogen")],
                 ["Vermogen = spaargeld + beleggingen − schulden", "%s + %s − %s = %s" % (g(S), g(E), g(K), ek(V))]),
            deel("b", "Bereken het belastbaar vermogen.", [num(B, "Belastbaar vermogen")], ["%s − %s = %s" % (g(V), g(VRIJ), ek(B))]),
            deel("c", "Bereken het fictief rendement.",
                 [ber("%s heeft een belastbaar vermogen van %s. Het fictief rendement is %s. Bereken het fictief rendement." % (p.n, ek(B), pc(REND)), s_rend(B, R)),
                  num(R, "Fictief rendement")],
                 [s_rend(B, R, True)]),
            deel("d", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (p.n, DEC2),
                 [ber("Het fictief rendement van %s is %s. De belasting in box 3 is %s van het fictief rendement. Bereken de belasting in box 3." % (p.n, ek(R), pc(TAR3)),
                      s_bel(R, T)),
                  num(T, "Belasting box 3")],
                 [s_bel(R, T, True)])],
            tekst=zin % pd(p, S=ek(S), E=ek(E), K=ek(K)) + " " + REGEL3)
    # soort 2: twee personen vergelijken
    a, c = ps[2], ps[3]
    Va = kies_v(r, 61000, 110000, gebruikt, lastig=True)
    while True:
        Vc = heel(r, 120000, 210000, 1000)
        if mag_v(Vc, gebruikt, lastig=True) and Vc != 2 * Va:
            break
    gebruikt.add(Vc)
    (ma, ua, Ta), (mc_, uc, Tc) = box3_som(Va), box3_som(Vc)
    b.reken("box3", 3, "Wie betaalt meer in box 3?", [
        deel("a", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (a.n, DEC2), [ber(box3_vraag(a.n, Va), ma), num(Ta, "Belasting box 3 van %s" % a.n)], ua),
        deel("b", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (c.n, DEC2), [ber(box3_vraag(c.n, Vc), mc_), num(Tc, "Belasting box 3 van %s" % c.n)], uc),
        deel("c", "Hoeveel euro belasting betaalt %s meer dan %s?" % (c.n, a.n), [num(Tc - Ta, "Verschil")],
             ["%s − %s = %s" % (g(Tc, 2), g(Ta, 2), eu(Tc - Ta))])],
        tekst="%s en %s zijn buren. %s heeft een vermogen van %s. %s heeft een vermogen van %s. %s" % (a.n, c.n, a.n, ek(Va), c.n, ek(Vc), REGEL3P))
    a, c = ps[4], ps[5]
    while True:
        Va = heel(r, 62000, 104000, 1000)
        Vc = 2 * Va
        if mag_v(Va, gebruikt, lastig=True) and mag_v(Vc, gebruikt):
            break
    gebruikt.update((Va, Vc))
    (ma, ua, Ta), (mc_, uc, Tc) = box3_som(Va), box3_som(Vc)
    assert Tc > 2 * Ta
    b.reken("box3", 3, "Twee keer zoveel vermogen", [
        deel("a", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (a.n, DEC2), [ber(box3_vraag(a.n, Va), ma), num(Ta, "Belasting box 3 van %s" % a.n)], ua),
        deel("b", "Bereken hoeveel belasting %s in box 3 betaalt. %s" % (c.n, DEC2), [ber(box3_vraag(c.n, Vc), mc_), num(Tc, "Belasting box 3 van %s" % c.n)], uc),
        deel("c", "%s heeft 2 keer zoveel vermogen als %s. Betaalt %s ook 2 keer zoveel belasting in box 3?" % (c.n, a.n, c.n),
             [keuze("%s betaalt" % c.n, ["precies 2 keer zoveel", "minder dan 2 keer zoveel", "meer dan 2 keer zoveel"], 2)],
             ["2 × %s = %s. %s betaalt %s. Dat is meer dan 2 keer zoveel." % (g(Ta, 2), eu(2 * Ta), c.n, eu(Tc)),
              "Allebei betalen ze niets over de eerste %s. Daardoor is het belastbaar vermogen van %s (%s) meer dan 2 keer zo groot als dat van %s (%s)."
              % (ek(VRIJ), c.n, ek(Vc - VRIJ), a.n, ek(Va - VRIJ))])],
        tekst="%s en %s zijn collega's. %s heeft een vermogen van %s. %s heeft 2 keer zoveel: %s. %s" % (a.n, c.n, a.n, ek(Va), c.n, ek(Vc), REGEL3P))
    # soort 3: hoeveel belasting betaal je extra als je vermogen groeit? Eerst iemand die al belasting betaalt in box 3.
    p = ps[6]
    while True:
        V0, X = heel(r, 63000, 125000, 1000), heel(r, 6000, 19000, 1000)
        V1 = V0 + X
        if X % 5000 and mag_v(V0, gebruikt, lastig=True) and mag_v(V1, gebruikt, lastig=True) and mag_v(VRIJ + X, gebruikt):
            break
    gebruikt.update((V0, V1, VRIJ + X))  # het extra spaargeld is ook nergens anders een belastbaar vermogen
    (m0, u0, T0), (m1, u1, T1) = box3_som(V0), box3_som(V1)
    RX = X * REND / 100
    assert RX * TAR3 / 100 == T1 - T0
    b.reken("box3", 3, "%s spaart extra" % p.n, [
        deel("a", "Bereken hoeveel belasting %s nu in box 3 betaalt. %s" % (p.n, DEC2), [ber(box3_vraag(p.n, V0), m0), num(T0, "Belasting box 3 nu")], u0),
        deel("b", "Stel: %s spaart er %s bij. Bereken hoeveel belasting %s dan in box 3 betaalt. %s" % (p.n, ek(X), p.hij, DEC2),
             [ber("%s heeft een vermogen van %s en spaart er %s bij. %s Bereken de belasting in box 3 over het nieuwe vermogen." % (p.n, ek(V0), ek(X), REGEL3),
                  "%s + %s = %s, %s" % (g(V0), g(X), g(V1), m1)),
              num(T1, "Belasting box 3 na het sparen")],
             ["Nieuw vermogen: %s + %s = %s" % (g(V0), g(X), ek(V1))] + u1),
        deel("c", "Hoeveel euro belasting betaalt %s dan extra?" % p.n, [num(T1 - T0, "Extra belasting")],
             ["%s − %s = %s" % (g(T1, 2), g(T0, 2), eu(T1 - T0)),
              "Het kan ook in één keer. Het belastbaar vermogen wordt %s hoger: %s, %s" % (ek(X), s_rend(X, RX), s_bel(RX, T1 - T0, True))])],
        tekst="%s heeft een vermogen van %s. %s" % (p.n, ek(V0), REGEL3))
    # Daarna iemand die nu nog onder het heffingsvrij vermogen zit: alleen het deel boven €57.000 telt mee.
    p = ps[7]
    while True:
        V0, X = heel(r, 36000, 54000, 1000), heel(r, 14000, 45000, 1000)
        V1 = V0 + X
        if 61000 <= V1 <= 95000 and mag_v(V0, gebruikt) and mag_v(V1, gebruikt, lastig=True) and mag_v(VRIJ + X, gebruikt):
            break
    gebruikt.update((V0, V1, VRIJ + X))  # het extra spaargeld is ook nergens anders een belastbaar vermogen
    B1, R1, T1 = b3(V1)
    assert b3(V0)[2] == 0 and R1 == R1.to_integral_value() and T1 == rnd(T1, 2) and 0 < B1 < X
    b.reken("box3", 3, "%s spaart extra" % p.n, [
        deel("a", "Vergelijk het vermogen van %s met het heffingsvrij vermogen." % p.n, [keuze("Betaalt %s nu belasting in box 3?" % p.n, ["Ja", "Nee"], 1)],
             ["Het vermogen (%s) is lager dan het heffingsvrij vermogen (%s). Dus %s betaalt nu geen belasting in box 3." % (ek(V0), ek(VRIJ), p.n)]),
        deel("b", "Stel: %s spaart er in de komende jaren %s bij. Hoe groot is %s belastbaar vermogen dan?" % (p.n, ek(X), p.zijn), [num(B1, "Belastbaar vermogen")],
             ["Nieuw vermogen: %s + %s = %s" % (g(V0), g(X), ek(V1)), "Belastbaar vermogen: %s − %s = %s" % (g(V1), g(VRIJ), ek(B1))]),
        deel("c", "Bereken hoeveel belasting %s dan in box 3 betaalt. %s" % (p.n, DEC2),
             [ber("%s heeft dan een belastbaar vermogen van %s. Het fictief rendement is %s. De belasting in box 3 is %s van het fictief rendement. Bereken de belasting in box 3."
                  % (p.n, ek(B1), pc(REND), pc(TAR3)), "%s, %s" % (s_rend(B1, R1), s_bel(R1, T1))),
              num(T1, "Belasting box 3")],
             ["Fictief rendement: " + s_rend(B1, R1, True), "Belasting box 3: " + s_bel(R1, T1, True),
              "Let op: alleen het deel boven %s telt mee, niet de hele %s." % (ek(VRIJ), ek(X))])],
        tekst="%s heeft %s spaargeld. Dat is %s hele vermogen. %s" % (p.n, ek(V0), p.zijn, REGEL3))


# ------------------------------------------------------------------ box 3: begripsvragen
def box3_begrip(b, q):
    b.mc("box3", 1, "Over welk deel van je vermogen betaal je belasting in box 3?", "Over het deel boven het heffingsvrij vermogen",
         ["Over het deel onder het heffingsvrij vermogen", "Over je hele vermogen, vanaf de eerste euro", "Alleen over je beleggingen, niet over spaargeld"],
         "Het heffingsvrij vermogen is vrij van belasting. Alleen het deel daarboven telt mee in box 3. Dat deel heet het belastbaar vermogen.")
    b.gf("box3", 1, [("Box 3 gaat over je vermogen.", True), ("Spaargeld hoort bij je vermogen.", True),
                     ("Je loon wordt belast in box 3.", False), ("Beleggingen tellen niet mee voor je vermogen.", False)],
         ["Box 3 gaat over je vermogen: spaargeld en beleggingen, min je schulden.", "Je loon hoort in box 1."])

    p, R = q[3], b3(V_MC)[1]  # het fictief rendement bij een belastbaar vermogen van €50.000 (dat bedrag staat in geen rekenopgave)
    b.mc("box3", 2, "Het fictief rendement van %s is %s. Wat betekent dat?" % (p.n, ek(R)),
         "Volgens de overheid verdient %s %s met %s vermogen" % (p.n, ek(R), p.zijn),
         ["De bank betaalt %s dit jaar precies %s aan rente" % (p.n, ek(R)), "%s moet dit jaar %s belasting betalen in box 3" % (p.n, ek(R)),
          "Over %s van %s vermogen hoeft %s geen belasting te betalen" % (ek(R), p.zijn, p.n)],
         "Het fictief rendement is wat je volgens de overheid met je vermogen verdient. Het is niet de rente die je echt krijgt. "
         "Het is ook niet de belasting zelf. De belasting bereken je daarna over het fictief rendement.")
    b.gf("box3", 2, [("Met een vermogen van %s betaal je geen belasting in box 3." % ek(VRIJ), True),
                     ("Om je vermogen te berekenen, tel je je schulden op bij je spaargeld.", False),
                     ("Het fictief rendement bereken je over het belastbaar vermogen.", True),
                     ("De belasting in box 3 is %s van je hele vermogen." % pc(TAR3), False)],
         ["Vermogen = spaargeld + beleggingen − schulden.", "Tot en met %s betaal je niets in box 3." % ek(VRIJ),
          "Het fictief rendement is %s van het belastbaar vermogen. Over dat rendement betaal je %s belasting." % (pc(REND), pc(TAR3))],
         tekst=REGEL3)

    p, rente = q[0], D("0.5")
    assert rente < REND
    b.mc("box3", 3, "%s heeft veel spaargeld en betaalt belasting in box 3. De overheid rekent met een fictief rendement van %s. %s krijgt van de bank maar %s rente. "
         "Stel: de overheid gaat rekenen met het werkelijke rendement. De andere regels blijven gelijk. Wat gebeurt er met de belasting van %s?"
         % (p.n, pc(REND), p.n, pc(rente), p.n),
         "Die wordt lager, want %s verdient minder dan %s" % (p.hij, pc(REND)),
         ["Die wordt hoger, want %s verdient minder dan %s" % (p.hij, pc(REND)), "Die blijft gelijk, want het tarief van %s blijft" % pc(TAR3),
          "Die blijft gelijk, want %s vermogen verandert niet" % p.zijn],
         "Nu betaalt %s belasting over een fictief rendement van %s. %s werkelijke rendement is %s. Dat is lager. Over een lager rendement betaal je minder belasting."
         % (p.n, pc(REND), p.Zijn, pc(rente)))
    p, S = q[1], D(50000)
    assert S < VRIJ
    b.uitleg("box3", 3, "Geen belasting in box 3",
             "Leg uit waarom %s geen belasting betaalt in box 3. Gebruik de bedragen." % p.n, "Uitleg met de bedragen",
             "Het vermogen van %s is %s. Dat is lager dan het heffingsvrij vermogen van %s. Over het heffingsvrij vermogen betaal je geen belasting. %s heeft dus geen belastbaar vermogen."
             % (p.n, ek(S), ek(VRIJ), p.n),
             ["het vermogen (%s) is lager dan het heffingsvrij vermogen (%s)" % (ek(S), ek(VRIJ)),
              "over het heffingsvrij vermogen betaal je geen belasting (er is geen belastbaar vermogen)"],
             tekst="%s heeft %s spaargeld. %s heeft geen beleggingen en geen schulden. %s" % (p.n, ek(S), p.Hij, REGEL3))
    p, rente = q[2], D("0.8")
    b.uitleg("box3", 3, "Fictief of werkelijk rendement?",
             "Leg het verschil uit tussen het fictief rendement en het werkelijke rendement van %s." % p.n, "Het verschil",
             "Het fictief rendement is wat %s volgens de overheid met %s vermogen verdient: %s. Het werkelijke rendement is wat %s echt verdient: de %s rente van de bank."
             % (p.n, p.zijn, pc(REND), p.hij, pc(rente)),
             ["fictief rendement: wat je volgens de overheid met je vermogen verdient (%s)" % pc(REND),
              "werkelijk rendement: wat je echt verdient (hier %s rente van de bank)" % pc(rente)],
             tekst="De overheid rekent in box 3 met een fictief rendement van %s. %s krijgt van de bank %s rente op %s spaargeld." % (pc(REND), p.n, pc(rente), p.zijn))


# ------------------------------------------------------------------ te betalen, 1 ster: de basisformule, en geld terug of bijbetalen
def tebetalen_1(b, ps):
    r = random.Random(6271)
    al = {D(5000), D(5300)}  # elk bedrag komt maar in één opgave voor; €5.000 en €5.300 staan in een voorbeeld van de docent
    # soort 1: belasting box 1 + belasting box 3 − heffingskortingen, met gegeven bedragen
    for p, b3_ in zip(ps[:3], r.sample([100, 150, 200, 250, 350, 500], 3)):
        b3_ = D(b3_)
        while True:
            b1, hk = heel(r, 9200, 23800, 100), heel(r, 3200, 8600, 100)
            tot, v = b1 + b3_, verschuldigd(b1, b3_, hk)
            if len({b1, hk, tot, v} - al) == 4:
                break
        al.update((b1, hk, tot, v))
        assert v > 0
        b.reken("tebetalen", 1, "De belasting van %s" % p.n, [
            deel("a", "Hoeveel belasting betaalt %s in box 1 en box 3 samen?" % p.n, [num(tot, "Totale belasting")],
                 ["%s + %s = %s" % (g(b1), g(b3_), ek(tot))]),
            deel("b", "Bereken de verschuldigde inkomstenbelasting van %s." % p.n, [num(v, "Verschuldigde inkomstenbelasting")],
                 ["Verschuldigde inkomstenbelasting = belasting box 1 + belasting box 3 − heffingskortingen", "%s − %s = %s" % (g(tot), g(hk), ek(v))])],
            tekst="%s heeft %s aangifte ingevuld. In de tabel staan de bedragen." % (p.n, p.zijn),
            tabel=[["Aangifte van %s" % p.n, "Bedrag"], ["Belasting box 1", ek(b1)], ["Belasting box 3", ek(b3_)], ["Heffingskortingen", ek(hk)]])
    # soort 2: de verschuldigde inkomstenbelasting naast de ingehouden loonheffing
    for p, soort, d in zip(ps[3:], (0, 1, 0), r.sample([400, 450, 550, 650, 700, 800], 3)):
        while True:
            v = heel(r, 4200, 15800, 100)
            lh = v + d if soort == 0 else v - d
            if v not in al and lh not in al:
                break
        al.update((v, lh))
        j, bedrag = terug(v, lh)
        assert j == soort and bedrag == d
        b.reken("tebetalen", 1, "Geld terug of bijbetalen?", [
            deel("", "Krijgt %s geld terug of moet %s bijbetalen? Bereken ook het bedrag." % (p.n, p.hij),
                 [keuze(p.n, TERUG_BIJ, j), num(bedrag, "Bedrag")], tb_uitw(p, v, lh))],
            tekst="De verschuldigde inkomstenbelasting van %s is %s. %s werkgever heeft dit jaar %s loonheffing ingehouden." % (p.n, ek(v), p.Zijn, ek(lh)))


# ------------------------------------------------------------------ te betalen, 2 sterren: kortingen uit de tabel, verschuldigd, loonheffing
def tebetalen_2(b, ps):
    r = random.Random(6272)
    al = set()  # elk bedrag komt maar in één opgave voor
    # (situatie, kortingen, 0 = geld terug / 1 = bijbetalen / 2 = de kortingen zijn hoger dan de belasting, betaalt belasting in box 3?,
    #  laagste en hoogste inkomen achter de belasting van box 1)
    gevallen = [
        ("%(n)s werkt vier dagen per week bij een garage.", ["alg", "arb"], 1, True, 40000, 60000),
        ("%(n)s werkt bij een bank. %(Hij)s zorgt ook voor %(zijn)s dochter van 6 jaar.", ["alg", "arb", "comb"], 0, False, 46000, 62000),
        ("%(n)s heeft de AOW-leeftijd bereikt. %(Hij)s werkt nog twee dagen per week in een boekwinkel. %(Hij)s woont samen met %(zijn)s partner.",
         ["alg", "arb", "oud"], 1, True, 39000, 52000),
        ("%(n)s werkt drie dagen per week in een apotheek. %(Hij)s zorgt ook voor %(zijn)s zoon van 5 jaar.", ["alg", "arb", "comb"], 2, False, 24000, 30500),
        ("%(n)s heeft de AOW-leeftijd bereikt en woont alleen. %(Hij)s werkt nog drie dagen per week in een fietsenwinkel.",
         ["alg", "arb", "oud", "alleen"], 1, True, 41000, 55000),
        ("%(n)s studeert. In het weekend werkt %(hij)s in een restaurant.", ["alg", "arb"], 2, False, 6000, 14000)]
    box3en = r.sample([126, 252, 378, 504, 630, 756], 3)  # belasting box 3 bij een belastbaar vermogen van €25.000, €50.000 enzovoort
    for p, (situatie, ks, soort, met3, lo, hi) in zip(ps, gevallen):
        while True:
            I = heel(r, lo, hi, 500) if hi <= G1 else G1 + heel(r, lo - int(G1), hi - int(G1), 200)
            if I not in MIJD_I and box1(I)[2] not in al:
                break
        b1 = box1(I)[2]
        b3_ = D(box3en.pop()) if met3 else D(0)
        K, ktekst = ksom(ks)
        tot, v = b1 + b3_, verschuldigd(b1, b3_, K)
        if soort == 2:
            assert v == 0 and K - tot > 50
            lh = nieuw(al, lambda: D(r.randrange(380, 1900)))
            uit_b = ["Totale belasting: %s + %s = %s" % (g(b1), g(b3_), ek(tot)), "De heffingskortingen (%s) zijn hoger dan de belasting (%s)." % (ek(K), ek(tot)),
                     "De verschuldigde inkomstenbelasting is dan %s. Het verschil van %s wordt niet uitbetaald." % (ek(v), ek(K - tot))]
        else:
            assert v > 2000
            while True:
                d = D(r.randrange(95, 1250))
                lh = v + d if soort == 0 else v - d
                if d not in al and lh not in al:
                    break
            al.update((d, lh, v))
            uit_b = ["Totale belasting: %s + %s = %s" % (g(b1), g(b3_), ek(tot)), "%s − %s = %s" % (g(tot), g(K), ek(v))]
        al.update((b1, tot))
        laatste = tb_deel("c", p, v, lh)
        if soort == 2:
            laatste["uitw"] = ["%s is %s verschuldigd. De ingehouden loonheffing (%s) is dus te veel betaald." % (p.n, ek(v), ek(lh)),
                               "%s krijgt de hele loonheffing terug: %s" % (p.n, ek(lh))]
        b.reken("tebetalen", 2, "De heffingskortingen van %s" % p.n, [
            deel("a", "%s heeft recht op %s. Tel deze heffingskortingen op." % (p.n, recht(ks)), [num(K, "Heffingskortingen samen")], [ktekst]),
            deel("b", "Bereken de verschuldigde inkomstenbelasting van %s." % p.n, [num(v, "Verschuldigde inkomstenbelasting")], uit_b),
            laatste],
            tekst=(situatie + " %(Zijn)s belasting in box 1 is %(b1)s." + (" %(Zijn)s belasting in box 3 is %(b3)s." if b3_ else " In box 3 betaalt %(hij)s niets."))
            % pd(p, b1=ek(b1), b3=ek(b3_)),
            tabel=HK_TABEL)


# ------------------------------------------------------------------ te betalen, 3 sterren: de hele keten in één opgave
def tebetalen_3(b, ps, gebruikt_v):
    r = random.Random(6273)
    gebruikt_i, al = set(), set()
    # (box 3 zelf uitrekenen?, extra zin, kortingen, 0 = geld terug / 1 = bijbetalen, schijf waarin het inkomen eindigt)
    gevallen = [(False, "", ["alg", "arb"], 0, 2), (False, "", ["alg", "arb"], 1, 3),
                (False, " %(Hij)s werkt en zorgt voor %(zijn)s zoon van 3 jaar.", ["alg", "arb", "comb"], 0, 2),
                (True, "", ["alg", "arb"], 1, 2), (True, "", ["alg", "arb"], 0, 1), (True, "", ["alg", "arb"], 1, 3)]
    box3en = r.sample([126, 252, 378, 504, 630, 756, 882], 3)
    for p, (zelf, extra, ks, soort, schijf) in zip(ps, gevallen):
        I = kies_i(r, schijf, gebruikt_i)
        m1, u1, b1 = box1_som(I)
        K, ktekst = ksom(ks)
        delen = [deel("a", "Bereken de belasting in box 1. " + SCHIJF_AF,
                      [ber("%s heeft een belastbaar inkomen van %s. Schijf 1 loopt t/m %s (%s). Schijf 2 loopt van %s t/m %s (%s). Daarboven geldt schijf 3 (%s). "
                           "Bereken de belasting in box 1. %s" % (p.n, ek(I), ek(G1), pc(TAR1[0]), ek(G1), ek(G2), pc(TAR1[1]), pc(TAR1[2]), SCHIJF_AF), m1),
                       num(b1, "Belasting box 1", tol=0.5)], u1, tabel=SCHIJVEN)]
        if zelf:
            # De centen van box 3 blijven onder de 50. Wie de belasting van box 3 toch op hele euro's afrondt, blijft dan in de volgende stappen binnen de marge van €0,50.
            while True:
                Vm = heel(r, 62000, 180000, 1000)
                if mag_v(Vm, gebruikt_v, lastig=True) and 0 < b3(Vm)[2] % 1 < D("0.5"):
                    break
            gebruikt_v.add(Vm)
            m3, u3, b3_ = box3_som(Vm)
            delen.append(deel("b", "%s Bereken de belasting in box 3. %s" % (REGEL3, DEC2), [ber(box3_vraag(p.n, Vm), m3), num(b3_, "Belasting box 3")], u3))
            tekst = "%(n)s vult de aangifte in. %(Zijn)s belastbaar inkomen is %(I)s. %(Zijn)s vermogen is %(V)s." % pd(p, I=ek(I), V=ek(Vm))
        else:
            b3_ = D(box3en.pop())
            tekst = ("%(n)s vult de aangifte in. %(Zijn)s belastbaar inkomen is %(I)s." + extra + " In box 3 betaalt %(hij)s %(b3)s belasting.") % pd(p, I=ek(I), b3=ek(b3_))
        tot, v = b1 + b3_, verschuldigd(b1, b3_, K)
        assert v > 900
        heel_v = v.to_integral_value(rounding=ROUND_FLOOR)
        while True:
            d = D(r.randrange(140, 1900))
            lh = heel_v + d if soort == 0 else heel_v - d
            if d not in al and lh not in al and lh > 0:
                break
        al.update((d, lh))
        assert terug(v, lh)[0] == soort
        delen.append(deel("bc"[len(delen) - 1], "%s heeft recht op %s. Tel de heffingskortingen op. Bereken daarna de verschuldigde inkomstenbelasting." % (p.n, recht(ks)),
                          [num(K, "Heffingskortingen samen"), num(v, "Verschuldigde inkomstenbelasting", tol=0.5)],
                          ["Heffingskortingen: " + ktekst, "Totale belasting: %s + %s = %s" % (gb(b1), gb(b3_), ek(tot)), "%s − %s = %s" % (gb(tot), g(K), ek(v))],
                          tabel=HK_TABEL))
        delen.append(tb_deel("cd"[len(delen) - 2], p, v, lh, tol=0.5))
        b.reken("tebetalen", 3, "De aangifte van %s" % p.n, delen, tekst=tekst)


# ------------------------------------------------------------------ te betalen: begripsvragen
def tebetalen_begrip(b, q):
    b.mc("tebetalen", 1, "Wat is de verschuldigde inkomstenbelasting?", "De belasting die je over het hele jaar moet betalen",
         ["Het bedrag dat je werkgever elke maand op je loon inhoudt", "Het bedrag dat je terugkrijgt van de Belastingdienst",
          "De korting die je krijgt op de belasting van box 1"],
         "De verschuldigde inkomstenbelasting is wat je over het hele jaar moet betalen: belasting box 1 + belasting box 3 − heffingskortingen.")
    b.gf("tebetalen", 1, [("Heffingskortingen trek je af van de belasting van box 1 en box 3 samen.", True),
                          ("Is er te veel loonheffing ingehouden, dan krijg je geld terug.", True),
                          ("Is er te weinig loonheffing ingehouden, dan krijg je geld terug.", False),
                          ("De belasting van box 3 trek je af van de belasting van box 1.", False)],
         ["Belasting box 1 + belasting box 3 − heffingskortingen = verschuldigde inkomstenbelasting.",
          "Te veel loonheffing ingehouden: geld terug. Te weinig ingehouden: bijbetalen."])

    p, bel, hk = q[0], D(9100), D(9900)
    v = verschuldigd(bel, D(0), hk)
    assert v == 0
    b.mc("tebetalen", 2, "%s heeft %s belasting in box 1 en box 3 samen. %s heeft recht op %s aan heffingskortingen. Hoeveel inkomstenbelasting is %s verschuldigd?"
         % (p.n, ek(bel), p.Hij, ek(hk), p.n), ek(v), [ek(hk - bel), ek(bel), ek(bel + hk)],
         "De heffingskortingen (%s) zijn hoger dan de belasting (%s). Dan is de verschuldigde inkomstenbelasting %s. Het verschil van %s wordt niet uitbetaald."
         % (ek(hk), ek(bel), ek(v), ek(hk - bel)))
    p, v, lh = q[1], D(7800), D(7350)
    j, bedrag = terug(v, lh)
    assert j == 1
    b.gf("tebetalen", 2, [("%s moet %s bijbetalen." % (p.n, ek(bedrag)), True),
                          ("De werkgever heeft te veel loonheffing ingehouden.", False),
                          ("%s krijgt een naheffing." % p.n, True),
                          ("%s krijgt %s terug van de Belastingdienst." % (p.n, ek(bedrag)), False)],
         ["Er is minder loonheffing ingehouden (%s) dan %s verschuldigd is (%s)." % (ek(lh), p.n, ek(v)),
          "%s moet het verschil bijbetalen: %s − %s = %s. Dat heet een naheffing." % (p.n, g(v), g(lh), ek(bedrag))],
         tekst="%s is %s inkomstenbelasting verschuldigd. %s werkgever heeft dit jaar %s loonheffing ingehouden." % (p.n, ek(v), p.Zijn, ek(lh)))

    a, c, v, lha, lhc = q[2], q[3], D(8000), D(8400), D(7300)
    (ja, ba), (jc, bc) = terug(v, lha), terug(v, lhc)
    assert (ja, jc) == (0, 1)
    b.mc("tebetalen", 3, "%s en %s zijn allebei %s inkomstenbelasting verschuldigd. Bij %s is %s loonheffing ingehouden. Bij %s is %s loonheffing ingehouden. Wat klopt?"
         % (a.n, c.n, ek(v), a.n, ek(lha), c.n, ek(lhc)),
         "%s krijgt %s terug, %s betaalt %s bij" % (a.n, ek(ba), c.n, ek(bc)),
         ["%s betaalt %s bij, %s krijgt %s terug" % (a.n, ek(ba), c.n, ek(bc)), "%s en %s krijgen allebei geld terug" % (a.n, c.n),
          "%s en %s moeten allebei bijbetalen" % (a.n, c.n)],
         "%s: %s − %s = %s te veel ingehouden, dus geld terug. %s: %s − %s = %s te weinig ingehouden, dus bijbetalen."
         % (a.n, g(lha), g(v), ek(ba), c.n, g(v), g(lhc), ek(bc)))
    p, v, lh = q[4], D(9300), D(9850)
    j, bedrag = terug(v, lh)
    assert j == 0
    b.uitleg("tebetalen", 3, "Waarom geld terug?",
             "Leg uit waarom %s geld terugkrijgt van de Belastingdienst. Bereken ook hoeveel euro %s terugkrijgt." % (p.n, p.hij), "Uitleg en bedrag",
             "De werkgever heeft meer loonheffing ingehouden (%s) dan %s aan inkomstenbelasting verschuldigd is (%s). %s heeft dus te veel betaald. %s krijgt %s − %s = %s terug."
             % (ek(lh), p.n, ek(v), p.n, p.Hij, g(lh), g(v), ek(bedrag)),
             ["er is meer loonheffing ingehouden dan %s verschuldigd is (%s heeft te veel betaald)" % (p.n, p.hij),
              "het bedrag: %s − %s = %s terug" % (g(lh), g(v), ek(bedrag))],
             tekst="%s is %s inkomstenbelasting verschuldigd. Op %s loon is dit jaar %s loonheffing ingehouden." % (p.n, ek(v), p.zijn, ek(lh)))
    p, bij = q[5], D(1800)
    b.uitleg("tebetalen", 3, "Bijbetalen na een bijverdienste",
             "Leg uit waarom %s moet bijbetalen. Gebruik het woord loonheffing." % p.n, "Uitleg",
             "De werkgever houdt alleen loonheffing in op het loon. Over de %s van de gitaarlessen is nog geen loonheffing ingehouden. "
             "Over dat geld moet %s nog wel inkomstenbelasting betalen. Daarom betaalt %s bij." % (ek(bij), p.n, p.hij),
             ["over de bijverdienste (%s) is nog geen loonheffing ingehouden, dus er is te weinig ingehouden" % ek(bij)],
             tekst="%s werkt bij een tuincentrum. Daarnaast verdient %s %s met gitaarles geven. Na het jaar moet %s inkomstenbelasting bijbetalen."
                   % (p.n, p.hij, ek(bij), p.n))
    p, I, ks = q[6], D(3000), ["alg", "arb"]
    b1 = box1(I)[2]
    K, ktekst = ksom(ks)
    assert verschuldigd(b1, D(0), K) == 0
    b.uitleg("tebetalen", 3, "Een bijbaan en toch geen belasting",
             "Leg uit waarom %s geen inkomstenbelasting hoeft te betalen. Gebruik de bedragen." % p.n, "Uitleg met de bedragen",
             "De heffingskortingen van %s zijn samen %s. Dat is meer dan de belasting in box 1 van %s. De kortingen zijn hoger dan de belasting. "
             "De verschuldigde inkomstenbelasting is daarom %s." % (p.n, ktekst, ek(b1), ek(0)),
             ["de heffingskortingen zijn samen %s" % ek(K), "dat is hoger dan de belasting in box 1 (%s), dus de verschuldigde inkomstenbelasting is %s" % (ek(b1), ek(0))],
             tekst="%s zit op school en werkt op zaterdag in een supermarkt. De belasting in box 1 over %s loon is %s. In box 3 betaalt %s niets. "
                   "%s heeft recht op de %s (%s) en de %s (%s)."
                   % (p.n, p.zijn, ek(b1), p.hij, p.n, HK["alg"][0], ek(HK["alg"][1]), HK["arb"][0], ek(HK["arb"][1])))
