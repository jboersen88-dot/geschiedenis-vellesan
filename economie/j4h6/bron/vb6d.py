# Vragenbank H6, paragraaf 6.3 Eerlijk zullen we alles delen? en 6.4 Iedereen betaalt mee.
# Onderwerpen: herverdelen (theorie), nivel (rekenen) en beginselen (theorie).
# Bron: de dia's van 6.3 en 6.4 (2026), de invulopdracht, de herhalingsvragen en de nakijkbladen van de docent.
# Nieuw geschreven: andere situaties, namen en getallen dan de dia's, de werkbladen, de oefentoetsen en de lesapp.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, open_, g, ek, pc, rnd, F_NO
from vbhulp import personen

F_HL = "(hoog − laag) : laag × 100"
FORM_MODEL = "%s. Het hoge inkomen is nieuw en het lage inkomen is oud: %s" % (F_NO, F_HL)
FORM_WAT = "Je berekent hoeveel procent een hoog inkomen hoger is dan een laag inkomen."
NIV = ["Nivellering", "Denivellering"]
MAATREGEL = ["Nivellerend", "Denivellerend"]


def vul(b):
    herverdelen(b)
    nivel_begrip(b)
    nivel1(b)
    nivel2(b)
    nivel3(b)
    beginselen(b)


# ------------------------------------------------------------------ herverdeling, actieven, inactieven en vergrijzing
def ratio(inactief, actief):
    """I/a-ratio = aantal inactieven : aantal actieven. Moet op hoogstens 2 decimalen uitkomen."""
    x = D(inactief) / D(actief)
    assert x == rnd(x, 2), (inactief, actief)
    return x


def herverdelen(b):
    o = "herverdelen"
    p = personen(6301, 9)

    # ---------- 1 ster
    b.mc(o, 1, "Welke drie groepen horen bij de inactieven?", "Werklozen, arbeidsongeschikten en AOW'ers",
         ["Werklozen, werknemers en AOW'ers", "Werknemers, arbeidsongeschikten en AOW'ers", "Werklozen, arbeidsongeschikten en werknemers"],
         "Inactieven hebben geen betaald werk en krijgen een uitkering. Werknemers hebben betaald werk. Zij horen bij de actieven.")
    b.mc(o, 1, "Het aandeel ouderen in de bevolking wordt steeds groter. Hoe heet dat?", "Vergrijzing",
         ["Nivellering", "Herverdeling", "Denivellering"],
         "Bij vergrijzing neemt het aandeel ouderen in de bevolking toe. De gemiddelde leeftijd stijgt.")
    b.mc(o, 1, "Wie betalen de premie voor de AOW?", "De actieven",
         ["De AOW'ers zelf", "De gemeenten", "De banken"],
         "De actieven betalen premie. Van dat geld krijgen de AOW'ers hun uitkering.")
    b.mc(o, 1, "De overheid haalt belasting en premies op bij de actieven. Hoe komt een deel van dat geld bij de inactieven?",
         "Als uitkering", ["Als brutoloon", "Als lening", "Als spaarrente"],
         "Een deel van de belasting en premies gaat als uitkering naar de inactieven. Dat heet herverdeling van inkomens.")
    b.gf(o, 1, [("Actieven staan een deel van hun inkomen af aan belasting en premies.", True),
                ("Iemand met een WW-uitkering hoort bij de actieven.", False),
                ("De i/a-ratio is de verhouding tussen inactieven en actieven.", True),
                ("Bij vergrijzing daalt het aandeel ouderen in de bevolking.", False)],
         ["Wie werkloos is en een uitkering krijgt, hoort bij de inactieven.", "Bij vergrijzing stijgt het aandeel ouderen in de bevolking."])
    b.indeel(o, 1, "Actief of inactief?", "Kies bij elke persoon: actief of inactief.", ["Actief", "Inactief"], [
        ("%s werkt als kapper in een kapsalon." % p[0].n, 0),
        ("%s is ontslagen en krijgt een WW-uitkering." % p[1].n, 1),
        ("%s is vrachtwagenchauffeur bij een transportbedrijf." % p[2].n, 0),
        ("%s werkt niet meer en krijgt AOW." % p[3].n, 1),
        ("%s kan door een ongeluk niet meer werken en krijgt een uitkering." % p[4].n, 1),
        ("%s heeft een eigen bakkerij en werkt daar elke dag." % p[5].n, 0)],
        ["Actief: je hebt betaald werk.", "Inactief: je hebt geen betaald werk en je krijgt een uitkering, zoals WW of AOW."])

    # ---------- 2 sterren
    q = p[6]
    b.mc(o, 2, "%s verliest %s baan en krijgt een WW-uitkering. Wat verandert er?" % (q.n, q.zijn),
         "%s gaat van actief naar inactief" % q.Hij,
         ["%s gaat van inactief naar actief" % q.Hij, "%s blijft bij de actieven horen" % q.Hij, "%s blijft bij de inactieven horen" % q.Hij],
         "Met een baan was %s actief. Zonder betaald werk en met een uitkering is %s inactief." % (q.n, q.hij))
    b.mc(o, 2, "De i/a-ratio van een land daalt. Wat kan de oorzaak zijn?", "Meer werklozen vinden een betaalde baan",
         ["Meer werkenden gaan met pensioen", "Meer werkenden verliezen hun baan", "Meer werkenden raken arbeidsongeschikt"],
         "Als werklozen een baan vinden, komen er actieven bij en gaan er inactieven af. De i/a-ratio daalt dan.")
    b.mc(o, 2, "In land A is de i/a-ratio 0,3. In land B is de i/a-ratio 0,6. Wat klopt?",
         "In land B zijn er per actieve meer inactieven",
         ["In land B zijn er per actieve minder inactieven", "In land A zijn er meer inactieven dan actieven", "In land B zijn er meer inactieven dan actieven"],
         "Hoe hoger de i/a-ratio, hoe meer inactieven er zijn per actieve. In beide landen is de i/a-ratio lager dan 1. Er zijn dus meer actieven dan inactieven.")
    b.mc(o, 2, "Wat is een voorbeeld van herverdeling van inkomens door de overheid?",
         "Werkenden betalen premie en daarvan krijgen ouderen AOW",
         ["Een werkgever betaalt zijn werknemers elke maand loon", "Een bank betaalt spaarders elk jaar rente over hun geld",
          "Een winkel geeft vaste klanten korting op hun boodschappen"],
         "Bij herverdeling gaat er via belasting en premies geld van actieven naar inactieven. Bijvoorbeeld als AOW.")
    b.gf(o, 2, [("Door de vergrijzing krijgen steeds meer mensen AOW.", True),
                ("Door de vergrijzing wordt de AOW goedkoper.", False),
                ("De AOW-leeftijd groeit mee met de levensverwachting.", True),
                ("De overheid verhoogt de AOW-leeftijd om de AOW betaalbaar te houden.", True),
                ("Bij vergrijzing daalt de gemiddelde leeftijd van de bevolking.", False)],
         ["Vergrijzing: er komen meer AOW'ers en er zijn minder actieven per AOW'er. De AOW wordt duurder.",
          "Daarom gaat de AOW-leeftijd omhoog als mensen gemiddeld ouder worden.",
          "Bij vergrijzing stijgt de gemiddelde leeftijd van de bevolking."])
    b.indeel(o, 2, "Stijgt of daalt de i/a-ratio?", "Kies bij elke gebeurtenis wat er met de i/a-ratio gebeurt.",
             ["De i/a-ratio stijgt", "De i/a-ratio daalt"], [
                 ("Veel werkenden gaan met pensioen en krijgen AOW.", 0),
                 ("Veel werklozen vinden een baan.", 1),
                 ("Een grote fabriek sluit. De werknemers krijgen een WW-uitkering.", 0),
                 ("De AOW-leeftijd gaat omhoog. Mensen werken langer door.", 1),
                 ("Meer werkenden raken arbeidsongeschikt en krijgen een uitkering.", 0),
                 ("Mensen met een uitkering gaan weer aan het werk.", 1)],
             ["Komen er inactieven bij of gaan er actieven af? Dan stijgt de i/a-ratio.",
              "Komen er actieven bij of gaan er inactieven af? Dan daalt de i/a-ratio."])
    # een eenvoudige som: eerst de inactieven optellen, dan delen
    act = D(8)
    groepen = [("AOW'ers", D("2.4")), ("Werklozen met een uitkering", D("0.3")), ("Arbeidsongeschikten met een uitkering", D("0.5"))]
    inact = sum(x for _, x in groepen)
    ia = ratio(inact, act)
    per10 = ia * 10
    assert per10 == per10.to_integral_value()
    b.reken(o, 2, "De i/a-ratio van een land", [
        deel("a", "Hoeveel miljoen inactieven heeft dit land?", [num(inact, "Inactieven", eenh="miljoen")],
             ["Inactieven zijn de AOW'ers, de werklozen en de arbeidsongeschikten.",
              "%s = %s miljoen" % (" + ".join(g(x) for _, x in groepen), g(inact))]),
        deel("b", "Bereken de i/a-ratio van dit land.",
             [ber("Een land heeft %s miljoen inactieven en %s miljoen actieven. Bereken de i/a-ratio." % (g(inact), g(act)),
                  "%s : %s = %s" % (g(inact), g(act), g(ia))),
              num(ia, "I/a-ratio", eenh="")],
             ["i/a-ratio = aantal inactieven : aantal actieven", "%s : %s = %s" % (g(inact), g(act), g(ia))]),
        deel("c", "Wat betekent deze uitkomst?",
             [keuze("De uitkomst betekent", ["Per 10 actieven zijn er %s inactieven" % g(per10), "Per 10 inactieven zijn er %s actieven" % g(per10),
                                             "Van alle inwoners is %s%% inactief" % g(per10)], 0)],
             ["Een i/a-ratio van %s betekent: per actieve zijn er %s inactieven. Dat zijn %s inactieven per 10 actieven." % (g(ia), g(ia), g(per10))])],
        tekst="In een land wonen mensen met betaald werk en mensen met een uitkering. In de tabel staat hoeveel mensen er in elke groep zitten.",
        tabel=[["Groep", "Aantal mensen"], ["Mensen met betaald werk", "%s miljoen" % g(act)]] + [[n, "%s miljoen" % g(x)] for n, x in groepen])

    # ---------- 3 sterren
    b.uitleg(o, 3, "Minder actieven per AOW'er",
             "Moet elke actieve dan meer of minder premie betalen? Leg uit waarom.", "Meer of minder premie, met uitleg",
             "Meer premie. De actieven betalen de premie voor de AOW. Nu betalen 4 actieven samen voor 1 AOW'er. "
             "Over twintig jaar doen 2 actieven dat samen. De kosten worden dan over minder actieven verdeeld.",
             ["meer premie", "de actieven betalen de AOW en er zijn minder actieven per AOW'er, dus de kosten worden over minder mensen verdeeld"],
             tekst="In een land zijn er nu 4 actieven per AOW'er. Over twintig jaar zijn er nog maar 2 actieven per AOW'er. De AOW-uitkering blijft even hoog.")
    b.mc(o, 3, "De overheid verhoogt de AOW-leeftijd. Welke twee gevolgen heeft dat?",
         "Meer mensen betalen premie en minder mensen krijgen AOW",
         ["Minder mensen betalen premie en meer mensen krijgen AOW", "Meer mensen betalen premie en meer mensen krijgen AOW",
          "Minder mensen betalen premie en minder mensen krijgen AOW"],
         "Mensen werken langer door. Zij betalen langer premie en krijgen later AOW. Zo blijft de AOW betaalbaar.")
    b.mc(o, 3, "Mensen worden gemiddeld steeds ouder. Stel dat de AOW-leeftijd niet mee omhoog gaat. Wat gebeurt er dan?",
         "Mensen krijgen gemiddeld meer jaren AOW",
         ["Mensen krijgen gemiddeld minder jaren AOW", "Mensen betalen gemiddeld meer jaren premie", "Mensen werken gemiddeld meer jaren door"],
         "Wie ouder wordt en op dezelfde leeftijd stopt met werken, krijgt meer jaren AOW. Dat maakt de AOW duurder. "
         "Daarom groeit de AOW-leeftijd mee met de levensverwachting.")
    q = p[7]
    b.mc(o, 3, "%s krijgt AOW en werkt niet meer. Dan gaat %s toch weer drie dagen per week werken in een bouwmarkt. Wat klopt?" % (q.n, q.hij),
         "%s is nu actief en krijgt ook AOW" % q.Hij,
         ["%s is nu actief en krijgt geen AOW meer" % q.Hij, "%s blijft inactief en krijgt ook AOW" % q.Hij,
          "%s blijft inactief en krijgt geen AOW meer" % q.Hij],
         "Wie betaald werk heeft, is actief. De AOW krijgt %s daarnaast. Een AOW'er die werkt, betaalt weer mee aan belasting en premies." % q.n)
    b.gf(o, 3, [("Als meer werklozen een baan vinden, daalt de i/a-ratio.", True),
                ("Bij een i/a-ratio van 0,5 zijn er twee actieven per inactieve.", True),
                ("Hoe hoger de i/a-ratio, hoe makkelijker de sociale zekerheid te betalen is.", False),
                ("Een hogere AOW-leeftijd zorgt voor meer AOW'ers.", False),
                ("Bij herverdeling gaat er geld van inactieven naar actieven.", False)],
         ["Een i/a-ratio van 0,5 betekent: 1 inactieve per 2 actieven.",
          "Een hoge i/a-ratio betekent veel inactieven per actieve. Dan is de sociale zekerheid moeilijker te betalen.",
          "Bij een hogere AOW-leeftijd krijgen mensen later AOW. Er zijn dan minder AOW'ers.",
          "Bij herverdeling gaat er geld van actieven naar inactieven."])
    b.indeel(o, 3, "Oorzaak of gevolg?", "Kies bij elke zin: is dit een oorzaak van de stijging of een gevolg van de stijging?",
             ["Oorzaak", "Gevolg"], [
                 ("Er komen veel AOW'ers bij.", 0),
                 ("De actieven moeten meer premie betalen.", 1),
                 ("Veel werkenden verliezen hun baan.", 0),
                 ("De sociale zekerheid wordt moeilijker te betalen.", 1),
                 ("Mensen leven langer en krijgen langer AOW.", 0),
                 ("De overheid besluit de AOW-leeftijd te verhogen.", 1)],
             ["Oorzaak: er komen inactieven bij of er gaan actieven af.",
              "Gevolg: de actieven betalen meer en de overheid neemt maatregelen, zoals een hogere AOW-leeftijd."],
             tekst="De i/a-ratio van een land stijgt.")
    # twee landen vergelijken en terugrekenen
    aA, iA, aB, iB = D(12), D("4.8"), D(5), D("2.5")
    rA, rB = ratio(iA, aA), ratio(iB, aB)
    assert rB > rA and iA > iB
    aC, rC = D(10), D("0.3")
    iC = aC * rC
    b.reken(o, 3, "Drie landen vergelijken", [
        deel("a", "Bereken de i/a-ratio van land A.",
             [ber("Land A heeft %s miljoen actieven en %s miljoen inactieven. Bereken de i/a-ratio." % (g(aA), g(iA)), "%s : %s = %s" % (g(iA), g(aA), g(rA))),
              num(rA, "I/a-ratio land A", eenh="")],
             ["i/a-ratio = aantal inactieven : aantal actieven", "%s : %s = %s" % (g(iA), g(aA), g(rA))]),
        deel("b", "Bereken de i/a-ratio van land B.",
             [ber("Land B heeft %s miljoen actieven en %s miljoen inactieven. Bereken de i/a-ratio." % (g(aB), g(iB)), "%s : %s = %s" % (g(iB), g(aB), g(rB))),
              num(rB, "I/a-ratio land B", eenh="")],
             ["%s : %s = %s" % (g(iB), g(aB), g(rB))]),
        deel("c", "In welk land is de sociale zekerheid het moeilijkst te betalen?",
             [keuze("Het moeilijkst te betalen in", ["Land A", "Land B"], 1)],
             ["Land B heeft de hoogste i/a-ratio: %s is meer dan %s. Daar zijn per actieve de meeste inactieven." % (g(rB), g(rA)),
              "Land A heeft meer inactieven, maar ook veel meer actieven. Het gaat om de verhouding."]),
        deel("d", "Land C heeft %s miljoen actieven. De i/a-ratio van land C is %s. Bereken hoeveel miljoen inactieven land C heeft." % (g(aC), g(rC)),
             [ber("Land C heeft %s miljoen actieven en een i/a-ratio van %s. Bereken hoeveel miljoen inactieven land C heeft." % (g(aC), g(rC)),
                  "%s × %s = %s" % (g(rC), g(aC), g(iC))),
              num(iC, "Inactieven land C", eenh="miljoen")],
             ["aantal inactieven = i/a-ratio × aantal actieven", "%s × %s = %s miljoen" % (g(rC), g(aC), g(iC))])],
        tekst="In de tabel staan de actieven en de inactieven van twee landen.",
        tabel=[["Land", "Actieven", "Inactieven"], ["Land A", "%s miljoen" % g(aA), "%s miljoen" % g(iA)], ["Land B", "%s miljoen" % g(aB), "%s miljoen" % g(iB)]])


# ------------------------------------------------------------------ nivelleren en denivelleren: begrippen en maatregelen
def nivel_begrip(b):
    o = "nivel"
    # ---------- 1 ster
    b.mc(o, 1, "Wat gebeurt er bij nivellering?", "De inkomensverschillen worden kleiner",
         ["De inkomensverschillen worden groter", "De inkomensverschillen blijven gelijk", "Alle inkomens worden precies even hoog"],
         "Nivellering: de verschillen tussen de inkomens worden in verhouding kleiner. De inkomens worden niet precies gelijk.")
    b.indeel(o, 1, "Nivellerend of denivellerend?", "Kies bij elke maatregel: nivellerend of denivellerend.", MAATREGEL, [
        ("De overheid verhoogt het minimumloon.", 0),
        ("De overheid verlaagt de belasting voor hoge inkomens.", 1),
        ("Hoge inkomens gaan een hoger percentage belasting betalen.", 0),
        ("De overheid schaft de zorgtoeslag af.", 1),
        ("De overheid verhoogt de huurtoeslag.", 0),
        ("De overheid verlaagt de uitkeringen.", 1)],
        ["Nivellerend: lage inkomens krijgen meer of hoge inkomens betalen meer. De verschillen worden kleiner.",
         "Denivellerend: hoge inkomens houden meer over of lage inkomens krijgen minder. De verschillen worden groter."])
    b.gf(o, 1, [("Bij denivellering worden de inkomensverschillen groter.", True),
                ("Een progressief belastingtarief werkt nivellerend.", True),
                ("Bij nivellering verdient iedereen precies evenveel.", False),
                ("Toeslagen afschaffen is een nivellerende maatregel.", False)],
         ["Bij een progressief tarief betalen hoge inkomens een hoger percentage belasting. De verschillen worden kleiner.",
          "Toeslagen zijn er vooral voor lage inkomens. Afschaffen maakt de verschillen groter. Dat is denivellerend."])

    # ---------- 2 sterren
    b.mc(o, 2, "Vóór belasting is het verschil tussen twee inkomens 80%. Na belasting is het verschil 65%. Wat klopt?",
         "Nivellering, want het verschil wordt kleiner",
         ["Denivellering, want het verschil wordt kleiner", "Nivellering, want het verschil wordt groter", "Denivellering, want het verschil wordt groter"],
         "Het verschil in procenten gaat van 80% naar 65%. Het verschil wordt kleiner. Dat is nivellering.")
    b.mc(o, 2, "Welke maatregel werkt denivellerend?", "De belasting voor hoge inkomens verlagen",
         ["De huurtoeslag voor lage inkomens verhogen", "Het minimumloon voor werknemers verhogen", "De belasting voor hoge inkomens verhogen"],
         "Gaat de belasting voor hoge inkomens omlaag? Dan houden zij meer over. De verschillen worden groter.")
    b.indeel(o, 2, "Wat doet de maatregel met de verschillen?", "Kies bij elke maatregel: nivellerend of denivellerend.", MAATREGEL, [
        ("Het tarief van de hoogste belastingschijf gaat omhoog.", 0),
        ("De overheid verlaagt de bijstandsuitkering.", 1),
        ("Mensen met een laag inkomen krijgen meer zorgtoeslag.", 0),
        ("Het tarief van de hoogste belastingschijf gaat omlaag.", 1),
        ("De overheid voert een degressief belastingtarief in.", 1),
        ("De overheid betaalt een opleiding voor mensen met een laag inkomen.", 0)],
        ["Hoge inkomens betalen meer of lage inkomens krijgen meer hulp: nivellerend.",
         "Hoge inkomens betalen minder of lage inkomens krijgen minder hulp: denivellerend.",
         "Bij een degressief tarief betalen hoge inkomens een lager percentage belasting."])

    # ---------- 3 sterren
    b.uitleg(o, 3, "Het minimumloon gaat omhoog",
             "Werkt deze maatregel nivellerend of denivellerend? Leg uit waarom.", "Nivellerend of denivellerend, met uitleg",
             "Nivellerend. Mensen met de laagste lonen gaan meer verdienen. De hoge lonen veranderen niet. De inkomensverschillen worden kleiner.",
             ["nivellerend", "de laagste lonen stijgen (en de hoge lonen niet), dus de verschillen worden kleiner"],
             tekst="De overheid verhoogt het minimumloon. De hoge lonen veranderen niet.")
    # in euro's wordt het verschil groter, in procenten kleiner: het gaat om de procenten
    L0, L1, H0, H1 = D(2400), D(2500), D(6000), D(6150)
    v0, v1 = pct(H0, L0), pct(H1, L1)
    assert v1 < v0 and H1 - L1 > H0 - L0
    b.mc(o, 3, "Een laag inkomen stijgt van %s naar %s. Een hoog inkomen stijgt van %s naar %s. Is dit nivellering of denivellering?"
         % (ek(L0), ek(L1), ek(H0), ek(H1)),
         "Nivellering, want het verschil in procenten wordt kleiner",
         ["Denivellering, want het verschil in euro's wordt groter", "Denivellering, want het verschil in procenten wordt groter",
          "Nivellering, want het verschil in euro's wordt kleiner"],
         "Eerst: %s%%. Daarna: %s%%. Het verschil in procenten wordt kleiner. Dat is nivellering. "
         "In euro's wordt het verschil wel groter: van %s naar %s. Maar je kijkt naar het verschil in procenten."
         % (som(H0, L0), som(H1, L1), ek(H0 - L0), ek(H1 - L1)))
    b.gf(o, 3, [("Hoge inkomens hebben het meeste voordeel van de hypotheekrenteaftrek. Deze aftrekpost werkt dus denivellerend.", True),
                ("De huurtoeslag is er voor mensen met een laag inkomen. De huurtoeslag werkt dus nivellerend.", True),
                ("Bij een degressief tarief betalen hoge inkomens een lager percentage belasting. Dat werkt nivellerend.", False),
                ("Het verschil tussen twee inkomens gaat van 60% naar 45%. Dat is denivellering.", False)],
         ["Hebben vooral hoge inkomens voordeel van een maatregel? Dan worden de verschillen groter: denivellerend.",
          "Hebben vooral lage inkomens voordeel van een maatregel? Dan worden de verschillen kleiner: nivellerend.",
          "Van 60% naar 45%: het verschil in procenten wordt kleiner. Dat is nivellering."])


# ------------------------------------------------------------------ nivelleren: rekenen
def pct(hoog, laag):
    """Verschil in procenten: (hoog − laag) : laag × 100. De getallen zijn zo gekozen dat het op hoogstens 1 decimaal uitkomt."""
    x = (D(hoog) - D(laag)) / D(laag) * 100
    assert x == rnd(x, 1), ("komt niet op 1 decimaal uit", hoog, laag)
    return rnd(x, 1)


def som(hoog, laag):
    return "(%s − %s) : %s × 100 = %s" % (g(hoog), g(laag), g(laag), g(pct(hoog, laag)))


def besluit(voor, na, wat_voor, wat_na):
    if na < voor:
        return "%s is het verschil %s, %s is het verschil %s. Het verschil in procenten wordt kleiner. Dat is nivellering." % (wat_voor, pc(voor), wat_na, pc(na))
    return "%s is het verschil %s, %s is het verschil %s. Het verschil in procenten wordt groter. Dat is denivellering." % (wat_voor, pc(voor), wat_na, pc(na))


def verschil(id_, vraag, ai, hoog, laag, label, formule):
    """Een deelvraag: het verschil tussen twee inkomens in procenten. Bij 1 en 2 sterren schrijft de leerling eerst de formule op."""
    velden = ([form(FORM_MODEL, FORM_WAT)] if formule else []) + [ber(ai, som(hoog, laag)), num(pct(hoog, laag), label, eenh="%", tol=0.05)]
    return deel(id_, vraag, velden, [F_HL, som(hoog, laag) + "%"])


def nieuw(gebruikt, bedragen, procenten):
    """True als deze bedragen en procenten onderling verschillen en nog in geen andere opgave van deze ster staan.
    Dan worden ze onthouden. Zo krijgt elke opgave eigen getallen."""
    sleutels = {("€", D(x)) for x in bedragen} | {("%", D(x)) for x in procenten}
    if len(sleutels) < len(bedragen) + len(procenten) or sleutels & gebruikt:
        return False
    gebruikt |= sleutels
    return True


def kies1(pool, soorten, gebruikt=frozenset()):
    """1 ster: zoekt bij elke situatie een eigen stel getallen (True = nivellering, False = denivellering).
    Alle bedragen en alle procenten van de opgaven verschillen van elkaar."""
    if not soorten:
        return []
    for x in pool:
        pb, pn = pct(x[1], x[0]), pct(x[3], x[2])
        sleutels = {("€", v) for v in x} | {("%", pb), ("%", pn)}
        if (pn < pb) != soorten[0] or len(sleutels) < 6 or sleutels & gebruikt:
            continue
        rest = kies1(pool, soorten[1:], gebruikt | sleutels)
        if rest is not None:
            return [x] + rest
    return None


def nivel1(b):
    """1 ster: ronde bedragen en hele procenten. Bruto en netto staan in de tabel."""
    pool = []
    for Lb in (1600, 1800, 2000, 2200, 2400, 2500, 2800, 3000):
        for pb in (20, 25, 40, 50, 60, 75, 80, 100):
            Hb = D(Lb) * (100 + pb) / 100
            if Hb % 100 or (Lb, Hb) == (2000, 4000):  # niet de brutolonen van het voorbeeld uit de dia's
                continue
            for Ln in range(1200, 2600, 100):
                tl = D(Lb - Ln) / Lb  # het deel van het lage loon dat naar belasting gaat
                if not D("0.15") <= tl <= D("0.25"):
                    continue
                for pn in range(10, 130, 5):
                    Hn = D(Ln) * (100 + pn) / 100
                    th = (Hb - Hn) / Hb
                    if Hn % 50 or abs(pn - pb) < 10 or (pb, pn) == (50, 60):  # 50% en 60% is de exitvraag van de dia's
                        continue
                    if pn < pb and not tl < th <= D("0.36"):
                        continue
                    if pn > pb and not (D("0.10") <= th < tl and Hb - Hn > Lb - Ln):
                        continue  # in het andere land: een lager percentage, maar wel meer euro's belasting
                    pool.append((D(Lb), Hb, D(Ln), Hn))
    r = random.Random(631)
    r.shuffle(pool)
    ps = personen(6311, 6)
    # vier situaties: twee keer nivellering, twee keer denivellering (in een ander land)
    sit = [dict(niv=True, t="Twee lonen in de supermarkt", A=ps[0], B=ps[1],
                tekst="%(A)s en %(B)s werken in dezelfde supermarkt. %(A)s is verkoopmedewerker. %(B)s is bedrijfsleider. In de tabel staat wat zij per maand verdienen."),
           dict(niv=False, t="Lonen in een ander land", A=ps[2], B=ps[3],
                tekst="%(A)s en %(B)s wonen in een ander land. Daar gelden andere belastingregels dan in Nederland. In de tabel staat wat zij per maand verdienen."),
           dict(niv=True, t="Monteur en chef", A=ps[4], B=ps[5],
                tekst="%(A)s is net begonnen als monteur. %(B)s is chef van de werkplaats. In de tabel staat wat zij per maand verdienen."),
           dict(niv=False, t="Een laag en een hoog inkomen", A=None, B=None,
                tekst="Een krant vergelijkt in een ander land een laag inkomen en een hoog inkomen. In de tabel staan de bedragen per maand.")]
    keuzes = kies1(pool, [s["niv"] for s in sit])
    assert keuzes, "geen vier stellen getallen gevonden"
    for s, (Lb, Hb, Ln, Hn) in zip(sit, keuzes):
        pb, pn = pct(Hb, Lb), pct(Hn, Ln)
        if s["A"]:
            A, B = s["A"].n, s["B"].n
            kop, rijA, rijB = "Naam", A, B
            va = "Hoeveel procent verdient %s bruto meer dan %s? Gebruik %s." % (B, A, F_HL)
            vb = "Hoeveel procent verdient %s netto meer dan %s?" % (B, A)
            aia = "%s verdient %s bruto per maand. %s verdient %s bruto per maand. Bereken hoeveel procent %s bruto meer verdient dan %s." % (A, ek(Lb), B, ek(Hb), B, A)
            aib = "%s houdt %s netto per maand over. %s houdt %s netto per maand over. Bereken hoeveel procent %s netto meer verdient dan %s." % (A, ek(Ln), B, ek(Hn), B, A)
        else:
            A = B = ""
            kop, rijA, rijB = "Inkomen", "Laag inkomen", "Hoog inkomen"
            va = "Hoeveel procent is het hoge inkomen bruto hoger dan het lage inkomen? Gebruik %s." % F_HL
            vb = "Hoeveel procent is het hoge inkomen netto hoger dan het lage inkomen?"
            aia = "Een laag inkomen is %s bruto per maand. Een hoog inkomen is %s bruto per maand. Bereken hoeveel procent het hoge inkomen bruto hoger is." % (ek(Lb), ek(Hb))
            aib = "Een laag inkomen is %s netto per maand. Een hoog inkomen is %s netto per maand. Bereken hoeveel procent het hoge inkomen netto hoger is." % (ek(Ln), ek(Hn))
        b.reken("nivel", 1, s["t"], [
            verschil("a", va, aia, Hb, Lb, "Verschil bruto", True),
            verschil("b", vb, aib, Hn, Ln, "Verschil netto", False),
            deel("c", "Is dit nivellering of denivellering?", [keuze("Dit is", NIV, 0 if pn < pb else 1)], [besluit(pb, pn, "Bruto", "netto")])],
            tekst=s["tekst"] % dict(A=A, B=B),
            tabel=[[kop, "Bruto per maand", "Netto per maand"], [rijA, ek(Lb), ek(Ln)], [rijB, ek(Hb), ek(Hn)]])


def kies2(r, niv):
    """2 sterren: bedragen per maand in tientallen, procenten met 1 decimaal. Geeft (laag bruto, hoog bruto, laag netto, hoog netto)."""
    for _ in range(100000):
        Lb = D(r.choice((2000, 2200, 2400, 2500, 2800, 3000, 3200)))
        tl = D(r.choice((16, 18, 20, 22, 24, 25)))
        pb, pn = D(r.randrange(250, 951)) / 10, D(r.randrange(150, 1151)) / 10
        Ln = Lb * (100 - tl) / 100
        Hb, Hn = Lb * (100 + pb) / 100, Ln * (100 + pn) / 100
        if Ln % 10 or Hb % 10 or Hn % 10:
            continue
        if pb == pb.to_integral_value() and pn == pn.to_integral_value():
            continue  # minstens één uitkomst met een decimaal
        th = (Hb - Hn) / Hb
        if niv and pn <= pb - 5 and tl / 100 < th <= D("0.36"):
            return Lb, Hb, Ln, Hn
        if not niv and pn >= pb + 5 and D("0.08") <= th < tl / 100 and Hb - Hn > Lb - Ln:
            return Lb, Hb, Ln, Hn  # in het andere land: een lager percentage, maar wel meer euro's belasting
    raise AssertionError("geen getallen gevonden")


def nivel2(b):
    """2 sterren: eerst het nettoloon uitrekenen (bruto − loonheffing), dan de verschillen in procenten."""
    r = random.Random(632)
    ps = personen(6321, 6)
    sit = [dict(niv=True, jaar=False, t="Twee loonstroken", A=ps[0], B=ps[1], heffing="Loonheffing",
                tekst="%(A)s en %(B)s leggen hun loonstrook naast elkaar. In de tabel staan hun brutoloon en de loonheffing per maand."),
           dict(niv=False, jaar=True, t="Belasting in een ander land", A=ps[2], B=ps[3], heffing="Belasting",
                tekst="%(A)s en %(B)s wonen in een ander land. Daar gelden andere belastingregels dan in Nederland. In de tabel staan hun brutoloon en de belasting per jaar."),
           dict(niv=True, jaar=True, t="Een jaar werken in het magazijn", A=ps[4], B=ps[5], heffing="Loonheffing",
                tekst="%(A)s werkt in een magazijn. %(B)s is daar teamleider. In de tabel staan hun brutoloon en de loonheffing per jaar."),
           dict(niv=False, jaar=False, t="Twee inkomens in de krant", A=None, B=None, heffing="Belasting",
                tekst="Een krant in een ander land vergelijkt een laag inkomen en een hoog inkomen. In de tabel staan het bruto-inkomen en de belasting per maand.")]
    gebruikt = set()
    for s in sit:
        while True:
            Lb, Hb, Ln, Hn = kies2(r, s["niv"])
            if nieuw(gebruikt, (Lb, Hb, Ln, Hn), (pct(Hb, Lb), pct(Hn, Ln))):
                break
        if s["jaar"]:
            Lb, Hb, Ln, Hn = Lb * 12, Hb * 12, Ln * 12, Hn * 12
        per = "per jaar" if s["jaar"] else "per maand"
        pb, pn = pct(Hb, Lb), pct(Hn, Ln)
        hl, hh = Lb - Ln, Hb - Hn
        if s["A"]:
            A, B = s["A"].n, s["B"].n
            kop, rijA, rijB, wat = "Naam", A, B, "Brutoloon"
            v0 = "Bereken het nettoloon van %s en het nettoloon van %s." % (A, B)
            l0a, l0b = "Nettoloon %s" % A, "Nettoloon %s" % B
            va = "Hoeveel procent is het brutoloon van %s hoger dan het brutoloon van %s? Gebruik %s." % (B, A, F_HL)
            vb = "Hoeveel procent is het nettoloon van %s hoger dan het nettoloon van %s?" % (B, A)
            aia = "%s verdient %s bruto %s. %s verdient %s bruto %s. Bereken hoeveel procent het brutoloon van %s hoger is." % (A, ek(Lb), per, B, ek(Hb), per, B)
            aib = "%s houdt %s netto %s over. %s houdt %s netto %s over. Bereken hoeveel procent het nettoloon van %s hoger is." % (A, ek(Ln), per, B, ek(Hn), per, B)
            u0 = ["nettoloon = brutoloon − %s" % s["heffing"].lower(), "%s: %s − %s = %s" % (A, g(Lb), g(hl), ek(Ln)), "%s: %s − %s = %s" % (B, g(Hb), g(hh), ek(Hn))]
        else:
            A = B = ""
            kop, rijA, rijB, wat = "Inkomen", "Laag inkomen", "Hoog inkomen", "Bruto-inkomen"
            v0 = "Bereken het netto-inkomen van het lage inkomen en van het hoge inkomen."
            l0a, l0b = "Netto laag inkomen", "Netto hoog inkomen"
            va = "Hoeveel procent is het hoge bruto-inkomen hoger dan het lage bruto-inkomen? Gebruik %s." % F_HL
            vb = "Hoeveel procent is het hoge netto-inkomen hoger dan het lage netto-inkomen?"
            aia = "Een laag inkomen is %s bruto %s. Een hoog inkomen is %s bruto %s. Bereken hoeveel procent het hoge bruto-inkomen hoger is." % (ek(Lb), per, ek(Hb), per)
            aib = "Een laag inkomen is %s netto %s. Een hoog inkomen is %s netto %s. Bereken hoeveel procent het hoge netto-inkomen hoger is." % (ek(Ln), per, ek(Hn), per)
            u0 = ["netto-inkomen = bruto-inkomen − belasting", "Laag inkomen: %s − %s = %s" % (g(Lb), g(hl), ek(Ln)), "Hoog inkomen: %s − %s = %s" % (g(Hb), g(hh), ek(Hn))]
        b.reken("nivel", 2, s["t"], [
            deel("a", v0, [num(Ln, l0a), num(Hn, l0b)], u0),
            verschil("b", va, aia, Hb, Lb, "Verschil bruto", True),
            verschil("c", vb, aib, Hn, Ln, "Verschil netto", False),
            deel("d", "Is dit nivellering of denivellering?", [keuze("Dit is", NIV, 0 if pn < pb else 1)], [besluit(pb, pn, "Bruto", "netto")])],
            tekst=s["tekst"] % dict(A=A, B=B),
            tabel=[[kop, "%s %s" % (wat, per), "%s %s" % (s["heffing"], per)], [rijA, ek(Lb), ek(hl)], [rijB, ek(Hb), ek(hh)]])


def kies3a(r, niv):
    """3 sterren, soort 1: de heffing is een percentage van het brutoloon. Geeft (laag bruto, hoog bruto, percentage laag, percentage hoog)."""
    for _ in range(100000):
        Lb = D(r.choice((2000, 2200, 2400, 2500, 2800, 3000)))
        Hb = Lb + r.randrange(8, 31) * 100
        if niv:
            tl, th = D(r.choice((16, 18, 20, 22, 24, 25))), D(r.choice((28, 30, 32, 35, 36)))
        else:
            tl, th = D(r.choice((25, 28, 30, 32, 35))), D(r.choice((12, 15, 16, 18, 20)))
        Ln, Hn = Lb * (100 - tl) / 100, Hb * (100 - th) / 100
        if Ln % 10 or Hn % 10 or (Lb, Hb) == (2000, 4000):  # niet de brutolonen van het voorbeeld uit de dia's
            continue
        pb, pn = (Hb - Lb) / Lb * 100, (Hn - Ln) / Ln * 100
        if pb != rnd(pb, 1) or pn != rnd(pn, 1) or abs(pb - pn) < 5 or pn < 10 or Hb - Hn <= Lb - Ln:
            continue  # het hoge loon betaalt altijd meer euro's belasting dan het lage loon
        return Lb, Hb, tl, th
    raise AssertionError("geen getallen gevonden")


def kies3b(r, wie):
    """3 sterren, soort 2: door een maatregel krijgt één van de twee netto-inkomens een vast bedrag erbij.
    Geeft (laag vóór, hoog vóór, laag na, hoog na)."""
    for _ in range(100000):
        L0 = D(r.randrange(34, 51) * 50)
        H0 = D(r.randrange(450, 601) * 10)
        if wie == "laag":
            L1, H1 = L0 + r.choice((40, 50, 60, 75, 80)), H0
        else:
            L1, H1 = L0, H0 + r.choice((80, 100, 120, 150, 160))
        p0, p1 = (H0 - L0) / L0 * 100, (H1 - L1) / L1 * 100
        if p0 != rnd(p0, 1) or p1 != rnd(p1, 1) or abs(p0 - p1) < 3:
            continue
        return L0, H0, L1, H1
    raise AssertionError("geen getallen gevonden")


def nivel3(b):
    """3 sterren: twee stappen. Eerst het nettoloon of het nieuwe inkomen uitrekenen, dan de verschillen vergelijken."""
    r = random.Random(633)
    ps = personen(6331, 8)
    gebruikt = set()
    # soort 1: de heffing als percentage van het brutoloon
    sit = [dict(niv=True, t="Loonheffing in procenten", A=ps[0], B=ps[1], wat="loonheffing",
                tekst="%(A)s verdient %(Lb)s bruto per maand. %(HijA)s betaalt %(tl)s van %(zijnA)s brutoloon aan loonheffing. "
                      "%(B)s verdient %(Hb)s bruto per maand. %(HijB)s betaalt %(th)s van %(zijnB)s brutoloon aan loonheffing."),
           dict(niv=False, t="Een land met andere regels", A=ps[2], B=ps[3], wat="belasting",
                tekst="%(A)s en %(B)s wonen in een ander land. %(A)s verdient %(Lb)s bruto per maand en betaalt %(tl)s van %(zijnA)s brutoloon aan belasting. "
                      "%(B)s verdient %(Hb)s bruto per maand en betaalt %(th)s van %(zijnB)s brutoloon aan belasting.")]
    for s in sit:
        while True:
            Lb, Hb, tl, th = kies3a(r, s["niv"])
            bl, bh = tl * Lb / 100, th * Hb / 100
            Ln, Hn = Lb - bl, Hb - bh
            if nieuw(gebruikt, (Lb, Hb, Ln, Hn), (pct(Hb, Lb), pct(Hn, Ln))):
                break
        A, B, wat = s["A"], s["B"], s["wat"]
        pb, pn = pct(Hb, Lb), pct(Hn, Ln)
        b.reken("nivel", 3, s["t"], [
            deel("a", "Bereken het nettoloon van %s en het nettoloon van %s." % (A.n, B.n),
                 [ber("%s verdient %s bruto per maand en betaalt daarvan %s aan %s. %s verdient %s bruto per maand en betaalt daarvan %s aan %s. Bereken van allebei het nettoloon."
                      % (A.n, ek(Lb), pc(tl), wat, B.n, ek(Hb), pc(th), wat),
                      "%s: (%s : 100) × %s = %s, %s − %s = %s. %s: (%s : 100) × %s = %s, %s − %s = %s"
                      % (A.n, g(tl), g(Lb), g(bl), g(Lb), g(bl), g(Ln), B.n, g(th), g(Hb), g(bh), g(Hb), g(bh), g(Hn))),
                  num(Ln, "Nettoloon %s" % A.n), num(Hn, "Nettoloon %s" % B.n)],
                 ["%s: (%s : 100) × %s = %s %s. %s − %s = %s" % (A.n, g(tl), g(Lb), ek(bl), wat, g(Lb), g(bl), ek(Ln)),
                  "%s: (%s : 100) × %s = %s %s. %s − %s = %s" % (B.n, g(th), g(Hb), ek(bh), wat, g(Hb), g(bh), ek(Hn))]),
            verschil("b", "Hoeveel procent is het brutoloon van %s hoger dan het brutoloon van %s?" % (B.n, A.n),
                     "%s verdient %s bruto per maand. %s verdient %s bruto per maand. Bereken hoeveel procent het brutoloon van %s hoger is." % (A.n, ek(Lb), B.n, ek(Hb), B.n),
                     Hb, Lb, "Verschil bruto", False),
            verschil("c", "Hoeveel procent is het nettoloon van %s hoger dan het nettoloon van %s?" % (B.n, A.n),
                     "%s houdt %s netto per maand over. %s houdt %s netto per maand over. Bereken hoeveel procent het nettoloon van %s hoger is." % (A.n, ek(Ln), B.n, ek(Hn), B.n),
                     Hn, Ln, "Verschil netto", False),
            deel("d", "Is dit nivellering of denivellering? En welk belastingtarief zie je hier?",
                 [keuze("Dit is", NIV, 0 if pn < pb else 1), keuze("Het tarief is", ["Progressief", "Degressief"], 0 if th > tl else 1)],
                 [besluit(pb, pn, "Bruto", "netto"),
                  "%s verdient meer en betaalt een %s percentage %s (%s tegen %s). Dat is een %s tarief."
                  % (B.n, "hoger" if th > tl else "lager", wat, pc(th), pc(tl), "progressief" if th > tl else "degressief")])],
            tekst=s["tekst"] % dict(A=A.n, B=B.n, HijA=A.Hij, HijB=B.Hij, zijnA=A.zijn, zijnB=B.zijn, Lb=ek(Lb), Hb=ek(Hb), tl=pc(tl), th=pc(th)))
    # soort 2: door een maatregel van de overheid krijgt één van de twee er elke maand een bedrag bij
    sit = [dict(wie="laag", t="Meer huurtoeslag", A=ps[4], B=ps[5],
                tekst="De overheid verhoogt de huurtoeslag. %(A)s krijgt daardoor %(d)s per maand meer. Voor %(B)s verandert er niets, want %(hijB)s krijgt geen huurtoeslag."),
           dict(wie="hoog", t="De hoogste schijf gaat omlaag", A=ps[6], B=ps[7],
                tekst="De overheid verlaagt het tarief van de hoogste belastingschijf. %(B)s houdt daardoor %(d)s per maand meer over. Voor %(A)s verandert er niets.")]
    for s in sit:
        while True:
            L0, H0, L1, H1 = kies3b(r, s["wie"])
            if nieuw(gebruikt, {L0, H0, L1, H1}, (pct(H0, L0), pct(H1, L1))):
                break
        A, B = s["A"], s["B"]
        p0, p1 = pct(H0, L0), pct(H1, L1)
        wie, voor, na = (A, L0, L1) if s["wie"] == "laag" else (B, H0, H1)
        d = na - voor
        assert d > 0
        niv = p1 < p0
        b.reken("nivel", 3, s["t"], [
            verschil("a", "Hoeveel procent is het inkomen van %s hoger dan het inkomen van %s, vóór de maatregel?" % (B.n, A.n),
                     "%s heeft een netto-inkomen van %s per maand. %s heeft een netto-inkomen van %s per maand. Bereken hoeveel procent het inkomen van %s hoger is."
                     % (A.n, ek(L0), B.n, ek(H0), B.n), H0, L0, "Verschil vóór de maatregel", False),
            deel("b", "Bereken het nieuwe netto-inkomen van %s." % wie.n, [num(na, "Nieuw inkomen %s" % wie.n)],
                 ["%s + %s = %s" % (g(voor), g(d), ek(na))]),
            verschil("c", "Hoeveel procent is het inkomen van %s hoger dan het inkomen van %s, na de maatregel?" % (B.n, A.n),
                     "Na een maatregel heeft %s een netto-inkomen van %s per maand. %s heeft een netto-inkomen van %s per maand. Bereken hoeveel procent het inkomen van %s hoger is."
                     % (A.n, ek(L1), B.n, ek(H1), B.n), H1, L1, "Verschil na de maatregel", False),
            deel("d", "Werkt de maatregel nivellerend of denivellerend? Leg uit met de procenten.",
                 [keuze("De maatregel werkt", MAATREGEL, 0 if niv else 1),
                  open_("Vóór een maatregel van de overheid is het verschil tussen twee inkomens %s. Na de maatregel is het verschil %s. "
                        "Werkt de maatregel nivellerend of denivellerend? Leg uit met de procenten." % (pc(p0), pc(p1)),
                        "Leg uit met de procenten",
                        "%s. Het verschil in procenten wordt %s: van %s naar %s." % (MAATREGEL[0 if niv else 1], "kleiner" if niv else "groter", pc(p0), pc(p1)),
                        ["het verschil in procenten wordt %s (van %s naar %s)" % ("kleiner" if niv else "groter", pc(p0), pc(p1))])],
                 [besluit(p0, p1, "Vóór de maatregel", "na de maatregel")])],
            tekst=("%(A)s heeft een netto-inkomen van %(L0)s per maand. %(B)s heeft een netto-inkomen van %(H0)s per maand. " + s["tekst"])
                  % dict(A=A.n, B=B.n, hijB=B.hij, L0=ek(L0), H0=ek(H0), d=ek(d)))


# ------------------------------------------------------------------ draagkracht, profijt en belastingontduiking
def beginselen(b):
    o = "beginselen"
    p = personen(6401, 22)

    # ---------- 1 ster
    b.mc(o, 1, "De motorrijtuigenbelasting is een houderschapsbelasting. Wat betekent dat?", "Je betaalt voor het bezit van de auto",
         ["Je betaalt voor elke gereden kilometer", "Je betaalt voor elke liter brandstof", "Je betaalt bij de koop van de auto"],
         "Bij een houderschapsbelasting betaal je voor het bezit. Het maakt niet uit of je veel of weinig rijdt.")
    b.mc(o, 1, "Welke belasting betaal je bij de koop van een nieuwe auto?", "Bpm", ["Accijns", "Loonheffing", "Motorrijtuigenbelasting"],
         "Bpm is belasting op personenauto's en motorrijwielen. Je betaalt bpm als je een nieuwe auto of motor koopt.")
    b.mc(o, 1, "Wie heeft de meeste draagkracht?", "Iemand met een hoog inkomen",
         ["Iemand met een laag inkomen", "Iemand zonder betaald werk", "Iemand met een uitkering"],
         "Draagkracht is hoeveel je kunt betalen. Met een hoger inkomen is je draagkracht groter.")
    b.mc(o, 1, "Wat is een voorbeeld van belastingontduiking?", "Zwart werken en dat loon verzwijgen",
         ["Hypotheekrente aftrekken bij je aangifte", "Een heffingskorting krijgen op je belasting", "Een gift aan een goed doel aftrekken"],
         "Bij belastingontduiking geef je de overheid met opzet verkeerde informatie om minder belasting te betalen. Zwart werken is daar een voorbeeld van. Het is strafbaar.")
    b.gf(o, 1, [("Belastingontduiking is strafbaar.", True),
                ("Belastingfraude is een ander woord voor belastingontduiking.", True),
                ("Bij het profijtbeginsel betaal je meer omdat je meer verdient.", False),
                ("De motorrijtuigenbelasting heet ook wel wegenbelasting.", True),
                ("Bpm betaal je elk jaar opnieuw voor je auto.", False)],
         ["Profijtbeginsel: je betaalt omdat je iets gebruikt. Meer betalen omdat je meer verdient, hoort bij het draagkrachtbeginsel.",
          "Bpm betaal je één keer: bij de koop van een nieuwe auto of motor."])
    b.indeel(o, 1, "Draagkracht of profijt?", "Kies bij elke zin het beginsel dat erbij past.", ["Draagkrachtbeginsel", "Profijtbeginsel"], [
        ("Je betaalt bpm als je een nieuwe auto koopt.", 1),
        ("Bij een hoger inkomen betaal je een hoger percentage belasting.", 0),
        ("Je betaalt accijns als je benzine tankt.", 1),
        ("Wie weinig verdient, krijgt hulp van de overheid, zoals zorgtoeslag.", 0),
        ("Wie een auto heeft, betaalt motorrijtuigenbelasting.", 1),
        ("Wie veel verdient, draagt meer belasting af dan wie weinig verdient.", 0)],
        ["Draagkrachtbeginsel: wie veel kan betalen, betaalt in verhouding meer. Wie weinig heeft, krijgt hulp.",
         "Profijtbeginsel: je betaalt omdat je iets gebruikt, zoals de wegen."])

    # ---------- 2 sterren
    q = p[0]
    b.mc(o, 2, "%s verkoopt %s auto. Voortaan gaat %s met de trein. Wat hoeft %s niet meer te betalen?" % (q.n, q.zijn, q.hij, q.hij),
         "Motorrijtuigenbelasting", ["Premie volksverzekeringen", "Inkomstenbelasting", "Btw op boodschappen"],
         "De motorrijtuigenbelasting betaal je voor het bezit van een auto. Wie geen auto meer heeft, betaalt die belasting niet meer.")
    b.mc(o, 2, "Van welke belasting betaal je meer als je meer kilometers rijdt?", "Accijns op brandstof",
         ["Motorrijtuigenbelasting", "Bpm op een nieuwe auto", "Inkomstenbelasting"],
         "Wie meer rijdt, tankt meer. Over elke liter benzine of diesel betaal je accijns. De motorrijtuigenbelasting betaal je voor het bezit. Bpm betaal je alleen bij de koop.")
    A, B = p[1], p[2]
    iA, iB = D(28000), D(75000)
    assert iB > iA
    b.mc(o, 2, "%s verdient %s per jaar. %s verdient %s per jaar. Wat past bij het draagkrachtbeginsel?" % (A.n, ek(iA), B.n, ek(iB)),
         "%s betaalt een hoger percentage belasting dan %s" % (B.n, A.n),
         ["%s betaalt een hoger percentage belasting dan %s" % (A.n, B.n), "%s en %s betalen hetzelfde bedrag aan belasting" % (A.n, B.n),
          "%s betaalt minder euro's belasting dan %s" % (B.n, A.n)],
         "Draagkrachtbeginsel: wie veel kan betalen, betaalt in verhouding meer. %s verdient meer dan %s en betaalt dus een hoger percentage." % (B.n, A.n))
    A, B = p[5], p[6]
    b.mc(o, 2, "%s betaalt minder belasting en houdt zich daarbij aan de wet. %s betaalt minder belasting door te liegen in %s aangifte. Wat klopt?" % (A.n, B.n, B.zijn),
         "%s ontwijkt belasting, %s ontduikt belasting" % (A.n, B.n),
         ["%s ontduikt belasting, %s ontwijkt belasting" % (A.n, B.n), "%s en %s ontduiken allebei belasting" % (A.n, B.n),
          "%s en %s ontwijken allebei belasting" % (A.n, B.n)],
         "Belasting ontwijken: je betaalt minder, maar je houdt je aan de wet. Belasting ontduiken: je geeft met opzet verkeerde informatie. Dat is strafbaar.")
    b.gf(o, 2, [("Wie met opzet inkomsten verzwijgt, pleegt belastingontduiking.", True),
                ("Door belastingontduiking is er minder geld voor collectieve voorzieningen.", True),
                ("Een fout die je per ongeluk maakt in je aangifte, is belastingontduiking.", False),
                ("Wie zwart werkt, houdt zich aan de wet.", False)],
         ["Belastingontduiking doe je met opzet. Een vergissing is geen ontduiking.",
          "Zwart werken is belastingontduiking. Dat is strafbaar.",
          "Door ontduiking krijgt de overheid minder geld binnen, bijvoorbeeld voor scholen en wegen."])
    s = p[7:13]
    b.indeel(o, 2, "Welke belasting hoort erbij?", "Kies bij elke situatie de belasting die deze persoon betaalt.",
             ["Motorrijtuigenbelasting", "Bpm", "Accijns"], [
                 ("%s koopt een nieuwe auto. In de prijs zit een belasting." % s[0].n, 1),
                 ("%s tankt 40 liter benzine." % s[1].n, 2),
                 ("%s rijdt bijna nooit, maar moet toch betalen voor %s auto." % (s[2].n, s[2].zijn), 0),
                 ("%s koopt een nieuwe motor." % s[3].n, 1),
                 ("%s tankt diesel voor de bestelbus." % s[4].n, 2),
                 ("%s betaalt belasting voor het bezit van %s auto." % (s[5].n, s[5].zijn), 0)],
             ["Motorrijtuigenbelasting: voor het bezit van een auto, ook als je weinig rijdt.",
              "Bpm: bij de koop van een nieuwe auto of motor.", "Accijns: op benzine en diesel."])

    # ---------- 3 sterren
    q = p[13]
    b.uitleg(o, 3, "Heeft niemand er last van?",
             "%s heeft geen gelijk. Noem twee gevolgen van zwart werken voor de samenleving." % q.n, "Twee gevolgen voor de samenleving",
             "Zwart werken is belastingontduiking. De overheid krijgt daardoor minder belasting binnen. Er is dan minder geld voor collectieve voorzieningen, "
             "zoals scholen en wegen. Het is ook oneerlijk tegenover mensen die wel belasting betalen. Zij krijgen dan minder zin om zelf eerlijk te betalen.",
             ["er is minder geld voor collectieve voorzieningen", "het is oneerlijk tegenover mensen die wel betalen, of: anderen willen dan ook minder belasting betalen"],
             tekst="%s werkt elke zaterdag zwart als schilder. %s geeft dat loon niet op bij de Belastingdienst. %s zegt: “Daar heeft toch niemand last van.”" % (q.n, q.Hij, q.Hij))
    b.mc(o, 3, "Stel: de overheid voert een vlaktaks in. Iedereen betaalt dan hetzelfde percentage belasting. Past dat beter of slechter bij het draagkrachtbeginsel dan een progressief tarief?",
         "Slechter, want hoge inkomens betalen geen hoger percentage meer",
         ["Beter, want hoge inkomens betalen dan in verhouding nog meer", "Beter, want lage inkomens betalen dan een lager percentage",
          "Slechter, want lage inkomens betalen dan helemaal geen belasting"],
         "Draagkrachtbeginsel: wie veel kan betalen, betaalt in verhouding meer. Bij een vlaktaks betaalt iedereen hetzelfde percentage. "
         "Dat past dus slechter bij het draagkrachtbeginsel dan een progressief tarief.")
    A, B = p[3], p[4]
    b.mc(o, 3, "%s en %s zijn buren. Zij hebben precies dezelfde benzineauto. %s rijdt elk jaar veel meer kilometers dan %s. Wat betaalt %s, vergeleken met %s?"
         % (A.n, B.n, A.n, B.n, A.n, B.n),
         "Meer accijns, maar evenveel motorrijtuigenbelasting",
         ["Meer accijns en ook meer motorrijtuigenbelasting", "Evenveel accijns en evenveel motorrijtuigenbelasting",
          "Evenveel accijns, maar meer motorrijtuigenbelasting"],
         "Wie meer rijdt, tankt meer en betaalt dus meer accijns. De motorrijtuigenbelasting is een houderschapsbelasting. "
         "Je betaalt voor het bezit van de auto, niet voor hoeveel je rijdt.")
    A, B = p[14], p[15]
    iA, bA, iB, bB = D(30000), D(6000), D(90000), D(27000)
    pA, pB = bA / iA * 100, bB / iB * 100
    assert pA == rnd(pA, 0) and pB == rnd(pB, 0) and pB > pA
    b.mc(o, 3, "%s verdient %s per jaar en betaalt %s belasting. %s verdient %s per jaar en betaalt %s belasting. Past dit bij het draagkrachtbeginsel?"
         % (A.n, ek(iA), ek(bA), B.n, ek(iB), ek(bB)),
         "Ja, want %s betaalt een hoger percentage van %s inkomen" % (B.n, B.zijn),
         ["Nee, want %s betaalt een lager percentage van %s inkomen" % (B.n, B.zijn), "Ja, want %s en %s betalen hetzelfde percentage" % (A.n, B.n),
          "Nee, want %s betaalt een hoger percentage van %s inkomen" % (A.n, A.zijn)],
         "%s: (%s : %s) × 100 = %s. %s: (%s : %s) × 100 = %s. %s kan meer betalen en betaalt in verhouding ook meer. Dat past bij het draagkrachtbeginsel."
         % (A.n, g(bA), g(iA), pc(pA), B.n, g(bB), g(iB), pc(pB), B.n))
    A, B = p[16], p[17]
    b.gf(o, 3, [("Volgens het draagkrachtbeginsel betaalt %s in verhouding meer inkomstenbelasting dan %s." % (A.n, B.n), True),
                ("%s betaalt motorrijtuigenbelasting, omdat %s veel verdient." % (A.n, A.hij), False),
                ("%s betaalt motorrijtuigenbelasting, ook als %s weinig rijdt." % (B.n, B.hij), True),
                ("Dat %s motorrijtuigenbelasting betaalt, past bij het draagkrachtbeginsel." % B.n, False)],
         ["Inkomstenbelasting: draagkrachtbeginsel. Wie meer verdient, betaalt in verhouding meer.",
          "Motorrijtuigenbelasting: profijtbeginsel. Je betaalt voor het bezit van een auto, niet omdat je veel verdient."],
         tekst="%s verdient %s per jaar en heeft geen auto. %s verdient %s per jaar en heeft een auto." % (A.n, ek(78000), B.n, ek(31000)))
    s = p[18:22] + p[7:9]
    b.indeel(o, 3, "Belastingontduiking of niet?", "Kies bij elke situatie: is dit belastingontduiking of niet?",
             ["Belastingontduiking", "Geen belastingontduiking"], [
                 ("%s verdient elke week €200 met klussen en geeft dat met opzet niet op." % s[0].n, 0),
                 ("%s trekt %s hypotheekrente af, zoals de wet toestaat." % (s[1].n, s[1].zijn), 1),
                 ("%s vult met opzet een te laag inkomen in bij de aangifte." % s[2].n, 0),
                 ("%s krijgt arbeidskorting omdat %s werkt." % (s[3].n, s[3].hij), 1),
                 ("%s verzint een gift aan een goed doel om minder belasting te betalen." % s[4].n, 0),
                 ("%s maakt per ongeluk een fout in de aangifte en geeft die meteen door." % s[5].n, 1)],
             ["Belastingontduiking: je geeft de overheid met opzet verkeerde informatie om minder belasting te betalen. Dat is strafbaar.",
              "Aftrekposten en heffingskortingen gebruiken mag volgens de wet. Een vergissing die je meteen herstelt, is geen opzet."])
