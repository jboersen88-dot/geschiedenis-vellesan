# Vragenbank H3, paragraaf 3.3 Geld lenen kost geld! Onderwerpen: lenen, kosten, vormen.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, open_, g, eu, ek, pc, rnd, F_DEEL
from vbhulp import personen

FORM_KK = "Je berekent hoeveel procent de kredietkosten zijn van het geleende bedrag."


def vul(b):
    lenen(b)
    kosten1(b)
    kosten2(b)
    kosten3(b)
    vormen(b)


# ------------------------------------------------------------------ lenen, aflossen, leenmotieven
def lenen(b):
    b.mc("lenen", 1, "Wat is aflossen?", "Het geleende bedrag terugbetalen",
         ["Rente krijgen over je spaargeld", "Geld lenen bij een andere bank", "Geld opnemen bij de pinautomaat"],
         "Aflossen is het geleende bedrag terugbetalen.")
    b.mc("lenen", 1, "Wat zijn kredietkosten?", "Wat je meer terugbetaalt dan je hebt geleend",
         ["Het bedrag dat je in één keer bij de bank leent", "Het geld dat je elke maand opzij zet voor later", "De kosten van een nieuwe pinpas bij je bank"],
         "Kredietkosten: alles wat je meer terugbetaalt dan je geleend hebt. Dat is vooral rente.")
    b.gf("lenen", 1, [("Krediet is een ander woord voor lening.", True),
                      ("Als je aflost, leen je extra geld bij de bank.", False),
                      ("Over een lening betaal je rente.", True),
                      ("Kredietkosten krijg je van de bank als je spaart.", False)],
         ["Aflossen is terugbetalen.", "Kredietkosten betaal je als je leent. Als je spaart, krijg je rente."])

    b.indeel("lenen", 2, "Waarom lenen zij?", "Kies bij elke situatie het leenmotief.", ["Tijdelijk geldtekort", "Dure aankoop", "Onverwachte tegenvaller", "Een huis kopen"], [
        ("Familie De Vries leent €280.000 voor een huis.", 3),
        ("Jens leent €1.800 voor een nieuwe zitbank.", 1),
        ("Puck staat aan het eind van de maand even rood. Haar loon komt over een week.", 0),
        ("Wout leent €6.000 voor een auto.", 1),
        ("De verwarmingsketel van gezin Aydin gaat plotseling kapot. Zij lenen €2.500 voor een nieuwe.", 2),
        ("Floor leent €100 van haar zus tot haar zakgeld binnenkomt.", 0)],
        ["Kort tekort tot er weer geld binnenkomt: tijdelijk geldtekort.", "Iets duurs wat lang meegaat, zoals een auto of zitbank: dure aankoop.",
         "Iets gaat plotseling kapot en moet meteen betaald worden: onverwachte tegenvaller.", "Geld lenen voor een huis: een huis kopen."])
    b.mc("lenen", 2, "Mees wil €2.000 lenen voor 24 maanden. Bank A vraagt 9% rente per jaar, een webwinkel 14%. Waar zijn de kredietkosten voor Mees het laagst?",
         "Bij bank A, want die vraagt minder rente",
         ["Bij de webwinkel, want die vraagt minder rente", "Het maakt niet uit, want het bedrag is hetzelfde", "Bij de webwinkel, want daar is het sneller geregeld"],
         "Mees leent hetzelfde bedrag even lang. Dan betaal je bij de laagste rente de minste kredietkosten: bij bank A.")
    b.mc("lenen", 2, "Mats leent €3.000. Hij betaalt in totaal €3.420 terug. Wat klopt?", "Hij betaalt €420 aan kredietkosten",
         ["Hij betaalt €3.420 aan kredietkosten", "Hij heeft €420 te weinig afgelost", "Hij krijgt €420 rente van de bank"],
         "Kredietkosten = wat je meer terugbetaalt: 3.420 − 3.000 = €420.")

    b.uitleg("lenen", 3, "Aflossen of kredietkosten?",
             "Klopt wat haar broer zegt? Leg uit wat het verschil is tussen aflossen en kredietkosten. Gebruik de bedragen.", "Klopt het? Met uitleg",
             "Nee. Lieke lost €6.000 af: dat is het geleende bedrag. De €1.140 die zij meer terugbetaalt, zijn de kredietkosten.",
             ["nee: aflossen is alleen het geleende bedrag terugbetalen, €6.000", "de €1.140 die zij meer terugbetaalt, zijn de kredietkosten"],
             tekst="Lieke leent €6.000 voor een auto. Zij betaalt in totaal €7.140 terug. Haar broer zegt: “Je lost €7.140 af.”")
    b.mc("lenen", 3, "Cas en Isa lenen allebei €4.000. Cas betaalt 24 maanden lang €180 per maand. Isa betaalt 48 maanden lang €98 per maand. Wie betaalt de laagste kredietkosten?",
         "Cas, want hij betaalt €384 minder kredietkosten",
         ["Isa, want zij betaalt €384 minder kredietkosten", "Isa, want zij betaalt per maand €82 minder", "Ze betalen allebei evenveel kredietkosten"],
         "Cas: 24 × 180 = 4.320, kredietkosten €320. Isa: 48 × 98 = 4.704, kredietkosten €704. Cas betaalt 704 − 320 = €384 minder.")
    b.gf("lenen", 3, [("Lisa leent €4.000 en betaalt in totaal €4.600 terug. Haar kredietkosten zijn €600.", True),
                      ("Je leent hetzelfde bedrag tegen dezelfde rente. Bij een langere looptijd zijn de kredietkosten dan hoger.", True),
                      ("Twee banken lenen allebei €2.000 uit voor 24 maanden. Dan zijn de kredietkosten altijd even hoog.", False),
                      ("Joep leent €3.000 en betaalt in totaal €3.300 terug. Hij heeft dan €3.300 afgelost.", False)],
         ["Kredietkosten = wat je meer terugbetaalt: 4.600 − 4.000 = €600.", "Hoe langer je leent, hoe langer je rente betaalt.", "Elke bank vraagt een eigen rente.",
          "Joep heeft €3.000 afgelost: het geleende bedrag. De €300 daarboven zijn de kredietkosten."])


# ------------------------------------------------------------------ kredietkosten berekenen (eigen tabellen, annuïteit)
def termijn(K, n, j):
    """Termijnbedrag per maand bij een effectieve rente j (bijv. D('0.089')) per jaar."""
    i = (1 + j) ** (D(1) / 12) - 1
    return rnd(K * i / (1 - (1 + i) ** (-n)), 2)


TABELLEN = [([1000, 2500, 5000], [12, 24, 36], D("0.089")), ([2000, 4000, 6000], [24, 36, 48], D("0.079")),
            ([3000, 6000, 9000], [12, 36, 60], D("0.095")), ([1500, 3000, 4500], [12, 24, 48], D("0.099")),
            ([5000, 10000, 15000], [24, 48, 72], D("0.075")), ([2500, 5000, 7500], [12, 36, 60], D("0.085"))]
# waarvoor iemand leent, met een bedrag dat erbij past (van, tot en met)
WAARVOOR = [("een scooter", 1000, 4000), ("een laptop", 500, 2500), ("een nieuwe zitbank", 1000, 3000), ("rijlessen", 1500, 3500),
            ("een tweedehands auto", 2500, 10000), ("een keuken", 4000, 15000), ("een e-bike", 1500, 4000), ("een verbouwing", 5000, 15000)]


def waarvoor(r, k):
    return r.choice([w for w, lo, hi in WAARVOOR if lo <= k <= hi])


def maaktabel(T):
    K, L, j = T
    rijen = [["Krediet"] + ["%d maanden" % n for n in L]]
    for k in K:
        rijen.append([ek(k)] + [eu(termijn(D(k), n, j)) for n in L])
    return rijen


def kosten1(b):
    r = random.Random(351)
    gehad = set()
    for p in personen(3511, 8):
        while True:  # geen twee keer dezelfde som met een andere naam
            T = r.choice(TABELLEN)
            K, L, j = T
            k, n = r.choice(K), r.choice(L)
            if (k, n, j) not in gehad:
                gehad.add((k, n, j))
                break
        t = termijn(D(k), n, j)
        tot = t * n
        b.reken("kosten", 1, "Lenen voor %s" % waarvoor(r, k), [
            deel("a", "Zoek in de tabel het termijnbedrag per maand voor %s." % p.n, [num(t, "Termijnbedrag")],
                 ["Rij %s, kolom %d maanden: %s." % (ek(k), n, eu(t))]),
            deel("b", "Bereken hoeveel %s in totaal terugbetaalt." % p.n,
                 [ber("%s leent %s en betaalt %d maanden lang %s per maand. Bereken hoeveel %s in totaal terugbetaalt." % (p.n, ek(k), n, eu(t), p.hij),
                      "%d × %s = %s" % (n, g(t, 2), g(tot, 2))), num(tot, "Totaal terugbetaald")],
                 ["termijnbedrag × aantal termijnen = %s × %d = %s" % (g(t, 2), n, eu(tot))]),
            deel("c", "Bereken de kredietkosten.", [num(tot - k, "Kredietkosten")],
                 ["Kredietkosten = totaal terugbetaald − krediet = %s − %s = %s" % (g(tot, 2), g(k, 2), eu(tot - k))])],
            tekst="%s leent %s. %s betaalt de lening in %d maanden terug. De bank gebruikt deze tabel met het termijnbedrag per maand." % (p.n, ek(k), p.Hij, n),
            tabel=maaktabel(T))


def kosten2(b):
    r = random.Random(352)
    gehad = set()
    for p in personen(3521, 8):
        while True:
            T = r.choice(TABELLEN)
            K, L, j = T
            k = r.choice(K)
            n1, n2 = sorted(r.sample(L, 2))
            if (k, n1, n2) not in gehad:
                gehad.add((k, n1, n2))
                break
        t1, t2 = termijn(D(k), n1, j), termijn(D(k), n2, j)
        kk1, kk2 = t1 * n1 - k, t2 * n2 - k
        P = rnd(kk1 / k * 100, 1)
        b.reken("kosten", 2, "Kort of lang lenen?", [
            deel("a", "Bereken de kredietkosten als %s de lening in %d maanden terugbetaalt." % (p.n, n1),
                 [ber("%s leent %s en betaalt %d maanden lang %s per maand. Bereken de kredietkosten." % (p.n, ek(k), n1, eu(t1)),
                      "%d × %s = %s, %s − %s = %s" % (n1, g(t1, 2), g(t1 * n1, 2), g(t1 * n1, 2), g(k), g(kk1, 2))),
                  num(kk1, "Kredietkosten bij %d maanden" % n1)],
                 ["%d × %s = %s" % (n1, g(t1, 2), eu(t1 * n1)), "%s − %s = %s" % (g(t1 * n1, 2), g(k, 2), eu(kk1))]),
            deel("b", "Bereken de kredietkosten als %s de lening in %d maanden terugbetaalt." % (p.n, n2),
                 [ber("%s leent %s en betaalt %d maanden lang %s per maand. Bereken de kredietkosten." % (p.n, ek(k), n2, eu(t2)),
                      "%d × %s = %s, %s − %s = %s" % (n2, g(t2, 2), g(t2 * n2, 2), g(t2 * n2, 2), g(k), g(kk2, 2))),
                  num(kk2, "Kredietkosten bij %d maanden" % n2)],
                 ["%d × %s = %s" % (n2, g(t2, 2), eu(t2 * n2)), "%s − %s = %s" % (g(t2 * n2, 2), g(k, 2), eu(kk2))]),
            deel("c", "Hoeveel euro minder kredietkosten betaalt %s als %s kiest voor %d maanden?" % (p.n, p.hij, n1), [num(kk2 - kk1, "Minder kredietkosten")],
                 ["%s − %s = %s" % (g(kk2, 2), g(kk1, 2), eu(kk2 - kk1))]),
            deel("d", "Hoeveel procent van het geleende bedrag zijn de kredietkosten bij %d maanden? Gebruik je antwoord van vraag a. Rond af op 1 decimaal." % n1,
                 [form(F_DEEL + ", of (kredietkosten : krediet) × 100", FORM_KK),
                  ber("%s leent %s en betaalt %s aan kredietkosten. Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn." % (p.n, ek(k), eu(kk1)),
                      "(%s : %s) × 100 = %s" % (g(kk1, 2), g(k), g(P, 1))),
                  num(P, "Kredietkosten in procenten", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(kk1, 2), g(k), pc(P, 1))])],
            tekst="%s wil %s lenen voor %s. %s twijfelt tussen %d en %d maanden. De bank gebruikt deze tabel met het termijnbedrag per maand."
                  % (p.n, ek(k), waarvoor(r, k), p.Hij, n1, n2),
            tabel=maaktabel(T))


def kosten3(b):
    r = random.Random(353)
    for p in personen(3531, 6):
        while True:
            T = r.choice(TABELLEN)
            K, L, j = T
            k = r.choice(K)
            ts = [termijn(D(k), n, j) for n in L]
            idx = r.randrange(1, len(L) - 1)  # de kortste looptijd die past is niet de eerste en niet de laatste: er passen er altijd twee
            M = rnd((ts[idx] + ts[idx - 1]) / 2, 0)
            if ts[idx] <= M < ts[idx - 1]:
                break
        n, t = L[idx], ts[idx]
        kk = t * n - k
        P = rnd(kk / k * 100, 1)
        b.reken("kosten", 3, "Wat past bij %s?" % p.n, [
            deel("a", "Welke looptijd kiest %s? Het bedrag per maand mag niet hoger zijn dan %s. Kies de looptijd met de laagste kredietkosten." % (p.n, ek(M)),
                 [keuze("%s kiest" % p.n, ["%d maanden" % x for x in L], idx)],
                 ["%d maanden: %s per maand. %s" % (x, eu(y), "Te hoog." if y > M else "Dat past.") for x, y in zip(L, ts)]
                 + ["Er passen %d looptijden. Hoe korter de looptijd, hoe lager de kredietkosten. Dus %d maanden." % (sum(1 for y in ts if y <= M), n)]),
            deel("b", "Bereken de kredietkosten bij die looptijd.",
                 [ber("%s leent %s en betaalt %d maanden lang %s per maand. Bereken de kredietkosten." % (p.n, ek(k), n, eu(t)),
                      "%d × %s = %s, %s − %s = %s" % (n, g(t, 2), g(t * n, 2), g(t * n, 2), g(k), g(kk, 2))),
                  num(kk, "Kredietkosten")],
                 ["%d × %s = %s" % (n, g(t, 2), eu(t * n)), "%s − %s = %s" % (g(t * n, 2), g(k, 2), eu(kk))]),
            deel("c", "Hoeveel procent van het geleende bedrag zijn de kredietkosten? Rond af op 1 decimaal.",
                 [ber("%s leent %s en betaalt %s aan kredietkosten. Bereken hoeveel procent van het geleende bedrag de kredietkosten zijn." % (p.n, ek(k), eu(kk)),
                      "(%s : %s) × 100 = %s" % (g(kk, 2), g(k), g(P, 1))),
                  num(P, "Kredietkosten in procenten", eenh="%", tol=0.05)],
                 ["(%s : %s) × 100 = %s" % (g(kk, 2), g(k), pc(P, 1))]),
            deel("d", "Leg uit waarom %s geen kortere looptijd kiest. Leg ook uit waarom %s geen langere looptijd kiest." % (p.n, p.hij),
                 [open_("%s kan per maand hooguit %s betalen en kiest een lening van %d maanden. Leg uit waarom %s geen kortere looptijd kiest. Leg ook uit waarom %s geen langere looptijd kiest." % (p.n, ek(M), n, p.hij, p.hij),
                        "Kortere en langere looptijd",
                        "Bij een kortere looptijd is het bedrag per maand hoger dan %s. Dat kan %s niet betalen. Bij een langere looptijd betaalt %s langer rente. Dan zijn de kredietkosten hoger." % (ek(M), p.n, p.hij),
                        ["kortere looptijd: het bedrag per maand is te hoog (hoger dan %s)" % ek(M),
                         "langere looptijd: je betaalt langer rente, dus hogere kredietkosten"])],
                 ["Korter: het bedrag per maand is hoger dan %s." % ek(M), "Langer: je betaalt langer rente, dus de kredietkosten zijn hoger."])],
            tekst="%s wil %s lenen voor %s. %s kan per maand hooguit %s betalen. De bank gebruikt deze tabel met het termijnbedrag per maand."
                  % (p.n, ek(k), waarvoor(r, k), p.Hij, ek(M)),
            tabel=maaktabel(T))


# ------------------------------------------------------------------ vormen van krediet
def vormen(b):
    b.mc("vormen", 1, "Wat is een hypothecaire lening?", "Een lening om een huis te kopen",
         ["Een lening om een auto te kopen", "Een lening via je betaalrekening", "Een lening bij de winkel waar je koopt"],
         "Een hypothecaire lening is een lening om een huis te kopen. Het huis is het onderpand.")
    b.mc("vormen", 1, "Wat is salariskrediet?", "Je mag rood staan op je betaalrekening",
         ["Je krijgt je salaris een maand eerder", "Je leent geld om een huis te kopen", "Je betaalt de winkel in termijnen"],
         "Bij salariskrediet mag je rood staan op je betaalrekening, tot een afgesproken bedrag.")
    b.indeel("vormen", 1, "Welke vorm van krediet?", "Kies bij elke situatie de vorm van krediet.", ["Persoonlijke lening", "Salariskrediet", "Hypothecaire lening"], [
        ("Je leent €250.000 om een huis te kopen.", 2),
        ("Je mag tot €500 rood staan op je betaalrekening.", 1),
        ("Je krijgt €5.000 in één keer en betaalt 60 maanden terug.", 0),
        ("De bank mag je huis verkopen als je niet terugbetaalt.", 2),
        ("Je staat €120 rood tot je loon binnenkomt.", 1),
        ("Je leent €3.000 voor een scooter en betaalt elke maand een vast bedrag.", 0)],
        ["Persoonlijke lening: in één keer, vast aantal maanden terugbetalen.", "Salariskrediet: rood staan op je betaalrekening.", "Hypothecaire lening: voor een huis, met het huis als onderpand."])

    b.indeel("vormen", 2, "Vier vormen van krediet", "Kies bij elke situatie de vorm van krediet.",
             ["Persoonlijke lening", "Doorlopend krediet", "Koop op afbetaling", "Salariskrediet"], [
                 ("Gijs koopt een zitbank in de meubelwinkel en betaalt de winkel in 12 maanden.", 2),
                 ("Tara mag tot €2.000 lenen. Wat zij heeft afgelost, mag zij opnieuw lenen.", 1),
                 ("Owen krijgt €4.000 in één keer en betaalt het in 48 maanden terug.", 0),
                 ("Esmee staat €80 rood op haar betaalrekening.", 3),
                 ("Rayan mag tot €1.500 lenen. Hij neemt €500 op en later nog eens €300.", 1),
                 ("Dewi koopt een telefoon en betaalt de webshop in 24 termijnen.", 2)],
             ["Koop op afbetaling: je betaalt de winkel in termijnen.", "Doorlopend krediet: een maximum, opnemen wanneer je wilt, afgelost mag je opnieuw lenen.",
              "Persoonlijke lening: alles in één keer, vast aantal maanden.", "Salariskrediet: rood staan op je betaalrekening."])
    b.mc("vormen", 2, "Wie heeft een lening met een onderpand?", "Anna, die €250.000 leent voor een huis",
         ["Bram, die €5.000 leent voor een keuken", "Chris, die €200 rood staat op zijn rekening", "Dina, die €2.000 opneemt van haar krediet"],
         "Een onderpand is bezit dat de bank mag verkopen als je de lening niet terugbetaalt. Bij een hypothecaire lening is dat het huis.")
    b.mc("vormen", 2, "Kai heeft een doorlopend krediet met een maximum van €5.000. Hij neemt €1.200 op. Later lost hij €400 af. Hoeveel mag Kai nu nog opnemen?",
         "€4.200", ["€3.800", "€4.600", "€800"],
         "Kai moet nog €1.200 − €400 = €800 terugbetalen. Wat hij heeft afgelost, mag hij opnieuw lenen. Hij mag dus nog €5.000 − €800 = €4.200 opnemen.")

    b.uitleg("vormen", 3, "Doorlopend krediet of persoonlijke lening?",
             "Noem een voordeel en een nadeel van een doorlopend krediet voor Nina. Denk bij het voordeel aan het opnemen van geld en bij het nadeel aan de rente.", "Een voordeel en een nadeel",
             "Voordeel: Nina kan geld opnemen als zij iets moet betalen, tot het maximum. Wat zij heeft afgelost, mag zij opnieuw lenen. "
             "Nadeel: de rente is vaak variabel. Die kan stijgen.",
             ["voordeel: opnemen wanneer zij wil, tot het maximum (wat zij heeft afgelost, mag zij opnieuw lenen)", "nadeel: de rente is vaak variabel, dus die kan stijgen"],
             tekst="Nina wil haar huis in stukjes verbouwen. De bank biedt haar een doorlopend krediet of een persoonlijke lening aan.")
    b.mc("vormen", 3, "Lotte leent €6.000 voor een keuken. Ze krijgt het hele bedrag in één keer en betaalt het terug in een vast aantal maanden. Wat ze heeft afgelost, kan ze niet opnieuw opnemen. Welke vorm van krediet heeft Lotte?",
         "Een persoonlijke lening",
         ["Een doorlopend krediet", "Een salariskrediet", "Een hypothecaire lening"],
         "Bij een persoonlijke lening krijg je het bedrag in één keer en betaal je het terug in een vast aantal maanden. Een hypothecaire lening is voor een huis, en bij een doorlopend krediet mag je afgeloste bedragen opnieuw opnemen.")
    b.indeel("vormen", 3, "Welke vorm past het best?", "Kies bij elke situatie de vorm van krediet die het best past.",
             ["Persoonlijke lening", "Doorlopend krediet", "Hypothecaire lening", "Salariskrediet"], [
                 ("Je wilt een appartement kopen en dertig jaar lang terugbetalen.", 2),
                 ("Je weet nog niet hoeveel je nodig hebt. Je wilt geld opnemen, aflossen en later opnieuw lenen.", 1),
                 ("Je wilt een auto van €9.000 kopen en vooraf weten wat je elke maand betaalt.", 0),
                 ("Je loon komt drie dagen later binnen en je moet nu boodschappen doen.", 3),
                 ("Je wilt een verbouwing in stukjes betalen, steeds als je iets moet betalen.", 1),
                 ("Je wilt voor een keuken een vaste looptijd en een vast bedrag per maand.", 0)],
             ["Huis: hypothecaire lening.", "Bedragen opnemen wanneer je wilt: doorlopend krediet.", "Vast bedrag en vaste looptijd: persoonlijke lening.",
              "Kort rood staan tot je loon komt: salariskrediet."])
