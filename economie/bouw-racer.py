# Bouwt de Edu-Racer van een hoofdstuk als losse pagina: economie/<map>/racer.html
# Gebruik: python3 -I economie/bouw-racer.py j3h3   (vanuit de root van de repo)
#
# De motor is economie/racer/sjabloon.html (het spel van de docent, zonder vragen; niet aanpassen).
# Dit script zet de vragen op de plek van /*__DATA__*/, in de vorm van vragen/bouw.py van de docent:
#   - meerkeuzevragen (soort "mc") en indeelvragen met twee keuzes (sorteersets) uit <map>/vragenbank.json
#   - de quiz (BANK) en de sorteersets (SORT) uit <map>/bron/lesapp.json
#   - korte versies, nieuwe vragen bij begrippen en instellingen uit <map>/bron/racer.json
#   - rekenvragen die dit script maakt (vaste seed in racer.json: elke keer dezelfde vragen), met per fout antwoord de denkfout
# Daarna: verbeteringen die racer.json aanzet (alleen voor dat hoofdstuk; de motor zelf blijft gelijk), een knop terug naar de
# oefenomgeving, een HUD in twee rijen op smalle schermen (telefoon), rustige beweging bij prefers-reduced-motion en de
# melding van besluit 4.
# Het script controleert de regels van de docent (CLAUDE.md, vragen/controleer.py en tools/vragencheck.py) en stopt bij een fout.
import json, os, random, re, sys
from decimal import Decimal as D, ROUND_HALF_UP

ECO = os.path.dirname(os.path.abspath(__file__))
SJABLOON = os.path.join(ECO, "racer", "sjabloon.html")

if len(sys.argv) != 2 or not os.path.exists(os.path.join(ECO, sys.argv[1], "bron", "racer.json")):
    sys.exit("Gebruik: python3 -I economie/bouw-racer.py <map>   (de map heeft een bron/racer.json, bijv. j3h3)")
MAP = sys.argv[1]
DIR = os.path.join(ECO, MAP)
lees = lambda *p: json.load(open(os.path.join(DIR, *p), encoding="utf-8"))
CFG = lees("bron", "racer.json")
VB = lees("vragenbank.json")
LA = lees("bron", "lesapp.json")
FOUTEN, WAARSCHUWINGEN = [], []

# ---------------------------------------------------------------- instellingen (basis: de racer van economie jaar 2 H1)
INST = [  # (sleutel, waarde, uitleg) in de volgorde en met de uitleg van de docent
    ("spelId", "edu-racer", "unieke naam; gebruik een andere naam voor een ander hoofdstuk"),
    ("titel", "Edu-Racer", "titel op het startscherm"),
    ("ondertitel", "", ""),
    ("rijstroken", 5, "aantal rijstroken (5, 6 of 7)"),
    ("startSnelheidFactor", 1.15, "1 = normale startsnelheid; 1.15 = 15% sneller"),
    ("secondenTussenTankstops", 35, "seconden rijden tot het volgende tankstation"),
    ("benzineVerbruikPerSeconde", 2, "procent"),
    ("benzinePerGoedAntwoord", 14, "procent"),
    ("benzineKostBijBotsing", 10, "procent"),
    ("vragenPerTankstop", 5, "aantal vragen per tankstop"),
    ("minigameVolgorde", ["quiz", "swipen", "vallen", "poorten", "koppelen"], "volgorde van de minigames; ze komen telkens opnieuw terug"),
    ("quizSeconden", 11.5, "bedenktijd per quizvraag; lange vragen krijgen automatisch extra leestijd"),
    ("extraLeestijd", True, "true = extra tijd bij lange vragen en verhaalsommen"),
    ("valtijdPerNiveau", {1: 9.2, 2: 7.5, 3: 5.75}, "seconden voordat een vallend blok de grond raakt (per niveau)"),
    ("poortTijdPerNiveau", {1: 5.75, 2: 5.2, 3: 4.6}, "seconden voordat de poortjes bij je auto zijn (per niveau)"),
    ("snelheidsStijgingPerTankstop", 0.08, "0.08 = 8% sneller na elke tankstop"),
    ("maxSnelheidFactor", 1.8, "nooit sneller dan 1,8 keer de startsnelheid"),
    ("dwingSturen", True, "true = je kunt niet veilig op één rijstrook blijven staan"),
    ("muntenVerspreid", True, "true = munten liggen verspreid over links, midden en rechts"),
    ("benzinevaatjes", True, "true = er liggen soms benzinevaatjes op de weg"),
    ("benzinePerVaatje", 6, "procent extra benzine per vaatje"),
    ("zebrapaden", True, "true = soms een zebrapad met overstekende mensen"),
    ("benzineKostBijVoetganger", 10, "procent benzine die je kwijt bent als je een overstekend persoon raakt"),
    ("rekenOnderdeel", "Rekenen", 'de vragen met hoofdstuk "Rekenen" zijn de rekenvragen'),
    ("rekenAandeel", 0.10, "0.25 = 25% rekenvragen en 75% theorie (0 = geen vaste verhouding)"),
    ("doelTankstops", 7, "doel van het spel: zoveel tankstops halen (daarna mag je doorrijden; 0 = geen doel)"),
    ("spaarrentePerPotje", 0.02, "0.02 = 2% samengestelde rente per gespeeld potje"),
    ("geluidStandaardAan", False, "true = geluid staat meteen aan"),
]
_onbekend = set(CFG.get("instellingen", {})) - {k for k, _, _ in INST}
assert not _onbekend, "onbekende instelling in racer.json: %s" % _onbekend
INST = [(k, CFG.get("instellingen", {}).get(k, v), u) for k, v, u in INST]
REKEN = dict((k, v) for k, v, _ in INST)["rekenOnderdeel"]
VERB = set(CFG.get("verbeteringen", []))
assert not VERB - {"rekenAlleenQuizEnVallen", "uitlegBlijftStaan", "denkfout"}, VERB
if "rekenAlleenQuizEnVallen" in VERB:
    INST = [(k, v, "0.25 = 1 op de 4 vragen in de quiz en bij vallende blokken is een rekenvraag (poorten en koppelen: geen)" if k == "rekenAandeel" else u) for k, v, u in INST]


def js(x):
    if isinstance(x, bool):
        return "true" if x else "false"
    if isinstance(x, dict):
        return "{ " + ", ".join("%s: %s" % (k, js(v)) for k, v in x.items()) + " }"
    if isinstance(x, list):
        return "[" + ", ".join(js(v) for v in x) + "]"
    return json.dumps(x, ensure_ascii=False)


# ---------------------------------------------------------------- vragen uit de bronnen
PAR = {o["id"]: o["par"] for o in VB["onderwerpen"]}
PARNAAM = {p["id"]: p["t"] for p in VB["pars"]}
VRAGEN = []  # dicts: hoofdstuk, niveau, vraag, goed, fout, uitleg, kort, denkfout, bron


def vraag(**v):
    v.setdefault("kort", None)
    v.setdefault("denkfout", None)
    VRAGEN.append(v)


vbc = CFG.get("vragenbank", {})
gebruikt = set()
for q in VB["vragen"]:
    if q["soort"] != "mc" or q["id"] in vbc.get("weg", []):
        continue
    gebruikt.add(q["id"])
    vraag(hoofdstuk=PAR[q["ond"]], niveau=q["s"], vraag=q["v"], goed=q["o"][q["j"]], fout=[o for i, o in enumerate(q["o"]) if i != q["j"]],
          uitleg=vbc.get("uitleg", {}).get(q["id"], q["u"]), kort=vbc.get("kort", {}).get(q["id"]), bron="vragenbank " + q["id"])
for k in list(vbc.get("kort", {})) + list(vbc.get("uitleg", {})):
    assert k in gebruikt, "racer.json noemt %s, maar die meerkeuzevraag staat niet in de vragenbank" % k

lac = CFG.get("lesapp", {})
for i, (par, v, opties, u) in enumerate(LA["BANK"]):
    if i in lac.get("weg", []):
        continue
    s = str(i)
    vraag(hoofdstuk=REKEN if i in lac.get("rekenen", []) else par, niveau=2 if i in lac.get("niveau2", []) else 1, vraag=v, goed=opties[0], fout=opties[1:],
          uitleg=lac.get("uitleg", {}).get(s, u), kort=lac.get("kort", {}).get(s), denkfout=lac.get("denkfout", {}).get(s), bron="lesapp BANK %d" % i)
for v in CFG.get("nieuw", []):
    vraag(bron="nieuw (begrip)", **v)

# ---------------------------------------------------------------- rekenvragen (vaste seed)
def r2(x):
    return D(x).quantize(D("0.01"), rounding=ROUND_HALF_UP)


def nl(x, dec=2):
    q = D(x).quantize(D(1).scaleb(-dec), rounding=ROUND_HALF_UP)
    s = ("{:,.%df}" % dec).format(abs(q)).replace(",", "_").replace(".", ",").replace("_", ".")
    return ("−" if q < 0 else "") + s


def euro(x):    # antwoord: altijd op 2 decimalen, een min ervoor als het negatief is (−€141,03)
    q = r2(x)
    return ("−€" if q < 0 else "€") + nl(abs(q))


def bedrag(x):  # in de vraag: hele euro's zonder decimalen (€2.700), anders op 2 decimalen (€25,50)
    q = r2(x)
    return "€" + (nl(q, 0) if q == q.to_integral_value() else nl(q))


def getal(x):   # in een berekening: 2.700 of 447,50
    q = r2(x)
    return nl(q, 0) if q == q.to_integral_value() else nl(q)


def pct(x):     # procenten op 1 decimaal
    return nl(x, 1) + "%"


def kaal(x):    # percentage, koers of groeifactor zoals je hem schrijft: 2,5 / 1,025 / 395
    s = format(D(x).normalize(), "f")
    return s.replace(".", ",")


def dec(s):     # "11,21" -> Decimal
    return D(str(s).replace(".", "").replace(",", "."))


RC = CFG.get("rekenen")
if RC:
    rnd = random.Random(RC["seed"])
    NAMEN = RC["namen"]
    KOERSEN = RC["koersen"]
    # kredieten: (krediet, maanden, termijnbedrag) uit de tabellen bij de rekenvragen over kredietkosten in de vragenbank
    TABELLEN = []
    for q in VB["vragen"]:
        t = q.get("tabel")
        if t and t[0][0] == "Krediet" and t not in TABELLEN:
            TABELLEN.append(t)
    KREDIETEN = [[(dec(r[0][1:]), int(t[0][c].split()[0]), dec(r[c][1:])) for c in range(1, len(t[0]))] for t in TABELLEN for r in t[1:]]

    def wie():
        n, hij = rnd.choice(NAMEN)
        return n, hij, hij[0].upper() + hij[1:]

    def centen(lo, hi):
        return D(rnd.randint(lo * 100, hi * 100)) / 100

    def g_saldo(niv):
        n, hij, Hij = wie()
        if niv == 1:
            oud, bij, af = centen(120, 480), centen(20, 160), centen(15, 120)
            goed = oud + bij - af
            return dict(vraag="Op de betaalrekening van %s staat %s. Er komt %s bij en er gaat %s af. Wat is het nieuwe saldo?" % (n, euro(oud), euro(bij), euro(af)),
                        goed=goed, fout=[oud - bij + af, oud + bij + af, oud - bij - af],
                        denk=["Je hebt bij en af omgedraaid. Wat erbij komt, tel je op.", "Je telde het bedrag dat eraf gaat erbij op.", "Je trok het bedrag dat erbij komt ook af."],
                        uitleg="Nieuw saldo = oud saldo + bij − af. %s + %s − %s = %s." % (getal(oud), getal(bij), getal(af), euro(goed)), begrip="Nieuw saldo", ok=goed > 0)
        if niv == 2:
            nieuw, bij, af = centen(150, 480), centen(30, 260), centen(20, 200)
            goed = nieuw - bij + af
            return dict(vraag="Na een week staat er %s op de rekening van %s. Die week kwam er %s bij en ging er %s af. Wat was het saldo aan het begin van de week?" % (euro(nieuw), n, euro(bij), euro(af)),
                        goed=goed, fout=[nieuw + bij - af, nieuw - bij - af, nieuw + bij + af],
                        denk=["Je rekende vooruit. Bij terugrekenen haal je eraf wat erbij kwam.", "Wat eraf ging, tel je bij terugrekenen er weer bij.", "Wat erbij kwam, haal je bij terugrekenen er weer af."],
                        uitleg="Oud saldo = nieuw saldo − bij + af. %s − %s + %s = %s." % (getal(nieuw), getal(bij), getal(af), euro(goed)), begrip="Oud saldo terugrekenen", ok=goed > 0)
        d, bij, af = centen(40, 260), centen(60, 320), centen(30, 260)
        goed = -d + bij - af
        return dict(vraag="%s staat %s rood. Er komt %s bij en er gaat %s af. Wat is het nieuwe saldo?" % (n, euro(d), euro(bij), euro(af)),
                    goed=goed, fout=[d + bij - af, -d - bij + af, -d + bij + af],
                    denk=["Rood staan is een min. Begin met −%s." % getal(d), "Je hebt bij en af omgedraaid. Wat erbij komt, tel je op.", "Je telde het bedrag dat eraf gaat erbij op."],
                    uitleg="Rood staan is een negatief saldo: −%s. −%s + %s − %s = %s." % (getal(d), getal(d), getal(bij), getal(af), euro(goed)), begrip="Saldo na rood staan", ok=True)

    def g_enkel(niv):
        n, hij, Hij = wie()
        p = dec(rnd.choice(["1", "1,5", "2", "2,5", "3", "3,5", "4"]))
        if niv in (1, 2):
            K = D(rnd.choice([1000, 1200, 1500, 2000, 2400, 2500, 2700, 3000, 3100, 3600, 4000, 4500, 5000]))
            j = rnd.choice([2, 3, 4, 5] if niv == 1 else [3, 4, 5, 6])
            r1 = r2(K * p / 100)
            samen = r2(K * (1 + p / 100) ** j)
            kop = "%s zet %s vast op een spaardeposito. %s krijgt %s%% enkelvoudige rente per jaar." % (n, bedrag(K), Hij, kaal(p))
            if niv == 1:
                return dict(vraag=kop + " Hoeveel rente krijgt %s in totaal in %d jaar?" % (hij, j), goed=r1 * j, fout=[r1, samen - K, K + r1 * j],
                            denk=["Dat is de rente van 1 jaar. Doe nog keer %d jaar." % j, "Dat is samengestelde rente. Hier krijg je elk jaar rente over hetzelfde bedrag.", "Dat is het eindbedrag. De vraag is alleen de rente."],
                            uitleg="Rente per jaar: (%s : 100) × %s = %s. In %d jaar: %s × %d = %s." % (kaal(p), getal(K), euro(r1), j, getal(r1), j, euro(r1 * j)), begrip="Enkelvoudige rente", ok=True)
            return dict(vraag=kop + " Hoeveel staat er na %d jaar op het spaardeposito?" % j, goed=K + r1 * j, fout=[samen, K + r1, r1 * j],
                        denk=["Dat is samengestelde rente. Bij enkelvoudige rente krijg je elk jaar rente over hetzelfde bedrag.", "Je telde maar 1 jaar rente op. Doe de rente keer %d jaar." % j, "Dat is alleen de rente. Tel het spaarbedrag erbij op."],
                        uitleg="Rente: (%s : 100) × %s × %d = %s. Eindbedrag: %s + %s = %s." % (kaal(p), getal(K), j, euro(r1 * j), getal(K), getal(r1 * j), euro(K + r1 * j)), begrip="Eindbedrag enkelvoudige rente", ok=True)
        W = D(rnd.choice([5000, 6000, 7500, 8000, 10000]))
        u = rnd.choice([20, 25, 40])
        j = rnd.choice([3, 4, 5])
        rest = r2(W * (100 - u) / 100)
        goed = r2(rest * p / 100 * j)
        return dict(vraag="%s wint %s. %s geeft %d%% daarvan uit. De rest zet %s %d jaar vast tegen %s%% enkelvoudige rente per jaar. Hoeveel rente krijgt %s in totaal?" % (n, bedrag(W), Hij, u, hij, j, kaal(p), hij),
                    goed=goed, fout=[W * p / 100 * j, (W - rest) * p / 100 * j, rest * p / 100],
                    denk=["Je rekende met het hele bedrag. Alleen de rest staat vast.", "Je rekende met het deel dat %s uitgeeft. Reken met de rest." % hij, "Dat is de rente van 1 jaar. Doe nog keer %d jaar." % j],
                    uitleg="Vast: (%d : 100) × %s = %s. Rente: (%s : 100) × %s × %d = %s." % (100 - u, getal(W), euro(rest), kaal(p), getal(rest), j, euro(goed)), begrip="Rente over de rest", ok=True)

    def g_samen(niv):
        n, hij, Hij = wie()
        if niv in (1, 2):
            K = D(rnd.choice([1100, 1500, 2000, 2500, 2600, 3100, 4000]))
            p = dec(rnd.choice(["1", "1,5", "2", "2,5", "3", "4", "5"]))
            g = 1 + p / 100
            j = rnd.choice([2, 3] if niv == 1 else [4, 5, 6])
            E = r2(K * g ** j)
            kop = "%s zet %s op een spaarrekening. %s krijgt %s%% samengestelde rente per jaar." % (n, bedrag(K), Hij, kaal(p))
            if niv == 1:
                return dict(vraag=kop + " Hoeveel staat er na %d jaar op de rekening?" % j, goed=E, fout=[K + K * p / 100 * j, K * g, K * (1 + p / 10) ** j],
                            denk=["Dat is enkelvoudige rente. Bij samengestelde rente krijg je rente op rente.", "Dat is het bedrag na 1 jaar. Doe de groeifactor tot de macht %d." % j, "Je groeifactor klopt niet. Groeifactor = (%s : 100) + 1 = %s." % (kaal(p), kaal(g))],
                            uitleg="Groeifactor = (%s : 100) + 1 = %s. %s × (%s ^ %d) = %s." % (kaal(p), kaal(g), getal(K), kaal(g), j, euro(E)), begrip="Eindbedrag samengestelde rente", ok=True)
            return dict(vraag=kop + " Hoeveel rente krijgt %s in totaal in %d jaar?" % (hij, j), goed=E - K, fout=[E, K * p / 100 * j, K * g - K],
                        denk=["Dat is het eindbedrag. Trek het beginbedrag eraf.", "Dat is enkelvoudige rente. Hier krijg je rente op rente.", "Dat is de rente van 1 jaar. Doe de groeifactor tot de macht %d." % j],
                        uitleg="%s × (%s ^ %d) = %s. Rente: %s − %s = %s." % (getal(K), kaal(g), j, euro(E), getal(E), getal(K), euro(E - K)), begrip="Samengestelde rente", ok=True)
        K = D(rnd.choice([5000, 6000, 7000, 8000]))
        p = dec(rnd.choice(["2", "2,5", "3", "3,2", "4"]))
        g = 1 + p / 100
        j = rnd.choice([6, 8, 10, 12])
        A = r2(K * p / 100 * j)
        B = r2(K * g ** j) - K
        return dict(vraag="%s heeft %s. Bank A geeft %s%% enkelvoudige rente per jaar. Bank B geeft %s%% samengestelde rente per jaar. Hoeveel rente krijgt %s na %d jaar meer bij bank B?" % (n, bedrag(K), kaal(p), kaal(p), hij, j),
                    goed=B - A, fout=[B, A, B - K * p / 100],
                    denk=["Dat is alle rente bij bank B. Trek de rente van bank A eraf.", "Dat is de rente bij bank A.", "Bij bank A vergat je keer %d jaar." % j],
                    uitleg="Bank A: (%s : 100) × %s × %d = %s. Bank B: %s × (%s ^ %d) − %s = %s, dus %s meer." % (kaal(p), getal(K), j, euro(A), getal(K), kaal(g), j, getal(K), euro(B), euro(B - A)),
                    begrip="Verschil bank A en B", ok=True)

    def g_kosten(niv):
        n, hij, Hij = wie()
        rij = rnd.choice(KREDIETEN)
        if niv in (1, 2):
            L, m, t = rnd.choice(rij)
            kk = m * t - L
            kop = "%s leent %s. %s betaalt %d maanden lang %s per maand." % (n, bedrag(L), Hij, m, euro(t))
            if niv == 1:
                return dict(vraag=kop + " Hoeveel zijn de kredietkosten?", goed=kk, fout=[m * t, m * t + L, kk / m],
                            denk=["Dat is alles wat %s terugbetaalt. Trek het krediet eraf." % hij, "Je telde het krediet erbij op. Het krediet moet eraf.", "Dat zijn de kosten per maand. De vraag is de kosten in totaal."],
                            uitleg="Kredietkosten = (termijnbedrag × aantal termijnen) − krediet. (%s × %d) − %s = %s." % (getal(t), m, getal(L), euro(kk)), begrip="Kredietkosten", ok=True)
            return dict(vraag=kop + " Hoeveel procent van het krediet zijn de kredietkosten?", goed=kk / L * 100, fout=[kk / (m * t) * 100, m * t / L * 100, kk / L], soort="%",
                        denk=["Je deelde door alles wat %s terugbetaalt. Deel door het krediet." % hij, "Je vergat eerst de kredietkosten uit te rekenen.", "Je vergat × 100."],
                        uitleg="Kredietkosten: (%s × %d) − %s = %s. (%s : %s) × 100 = %s." % (getal(t), m, getal(L), euro(kk), getal(kk), getal(L), pct(kk / L * 100)), begrip="Kredietkosten in procenten", ok=kk / L >= D("0.05"))
        (L, m1, t1), (_, m2, t2) = sorted(rnd.sample(rij, 2), key=lambda x: x[1])
        k1, k2 = m1 * t1 - L, m2 * t2 - L
        return dict(vraag="%s leent %s. %s kan kiezen: %d maanden lang %s per maand, of %d maanden lang %s per maand. Hoeveel kredietkosten bespaart %s met %d maanden?" % (n, bedrag(L), Hij, m1, euro(t1), m2, euro(t2), hij, m1),
                    goed=k2 - k1, fout=[k2, t1 - t2, k1],
                    denk=["Dat zijn de kredietkosten bij %d maanden. Trek die bij %d maanden eraf." % (m2, m1), "Je vergeleek alleen de bedragen per maand.", "Dat zijn de kredietkosten bij %d maanden." % m1],
                    uitleg="%d maanden: (%s × %d) − %s = %s. %d maanden: (%s × %d) − %s = %s, dus %s minder." % (m1, getal(t1), m1, getal(L), euro(k1), m2, getal(t2), m2, getal(L), euro(k2), euro(k2 - k1)),
                    begrip="Kredietkosten vergelijken", ok=True)

    def g_valuta(niv):
        n, hij, Hij = wie()
        c = rnd.choice(KOERSEN)
        k = dec(c["koers"])
        munt = lambda x: "%s %s" % (nl(x), c["kort"])
        if niv == 1:
            E = D(rnd.choice([100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700]))
            goed = E * k
            return dict(vraag="%s gaat naar %s en wisselt %s. De bank gebruikt deze koers: €1 = %s %s. Hoeveel %s krijgt %s?" % (n, c["land"], bedrag(E), c["koers"], c["munt"], c["kort"], hij),
                        goed=goed, fout=[E / k, k / 100 * E, goed / 10], fmt=munt,
                        denk=["Je deelde door de koers. Euro's naar vreemd geld: keer de koers.", "Je rekende met de koers als een percentage.", "Je zette de komma op de verkeerde plek."],
                        uitleg="Euro's naar vreemd geld: keer de koers. %s × %s = %s." % (getal(E), c["koers"], munt(goed)), begrip="Euro's naar vreemd geld", ok=True)
        if niv == 2:
            F = (D(rnd.randint(15, 160)) * k).quantize(D(1), rounding=ROUND_HALF_UP) + rnd.randint(-3, 3)
            goed = F / k
            return dict(vraag="%s komt terug uit %s en heeft nog %s %s. De bank gebruikt deze koers: €1 = %s %s. Hoeveel euro krijgt %s terug?" % (n, c["land"], nl(F, 0), c["kort"], c["koers"], c["munt"], hij),
                        goed=goed, fout=[F * k, goed / 10, k / 100 * F],
                        denk=["Je deed keer de koers. Vreemd geld naar euro's: gedeeld door de koers.", "Je zette de komma op de verkeerde plek.", "Je rekende met de koers als een percentage."],
                        uitleg="Vreemd geld naar euro's: gedeeld door de koers. %s : %s = %s." % (nl(F, 0), c["koers"], euro(goed)), begrip="Vreemd geld naar euro's", ok=F > 0)
        E = D(rnd.choice([300, 350, 400, 450, 500, 600, 700, 800]))
        pv = dec(rnd.choice(RC["provisie"]))
        rest = E - pv
        goed = rest * k
        return dict(vraag="%s wisselt %s voor een reis naar %s. De bank houdt eerst %s provisie in en wisselt de rest. De koers is €1 = %s %s. Hoeveel %s krijgt %s?" % (n, bedrag(E), c["land"], euro(pv), c["koers"], c["munt"], c["kort"], hij),
                    goed=goed, fout=[E * k, E * k - pv, (E + pv) * k], fmt=munt,
                    denk=["Je vergat de provisie. Die gaat er eerst af.", "Je haalde de provisie van het vreemde geld af. Haal hem eerst van je euro's af.", "Je telde de provisie erbij op. Provisie gaat eraf."],
                    uitleg="Eerst de provisie eraf: %s − %s = %s. Dan keer de koers: %s × %s = %s." % (getal(E), getal(pv), euro(rest), getal(rest), c["koers"], munt(goed)), begrip="Wisselen met provisie", ok=True)

    def g_aandeel(niv):
        n, hij, Hij = wie()
        if niv in (1, 2):
            a = rnd.randint(5, 40)
            k = D(rnd.randint(1200, 6000)) / 100
            v = k + D(rnd.randint(int(k * 6), int(k * 40))) / 100  # 6% tot 40% winst per aandeel
            w, inleg = (v - k) * a, k * a
            kop = "%s koopt %d aandelen voor %s per aandeel. Later verkoopt %s ze voor %s per aandeel." % (n, a, euro(k), hij, euro(v))  # koersen altijd op 2 decimalen
            if niv == 1:
                return dict(vraag=kop + " Hoeveel winst maakt %s?" % hij, goed=w, fout=[v - k, v * a, inleg],
                            denk=["Dat is de winst op 1 aandeel. Doe keer %d aandelen." % a, "Dat krijgt %s bij het verkopen. Trek de aankoop eraf." % hij, "Dat is de inleg, niet de winst."],
                            uitleg="Winst = (verkoopprijs − aankoopprijs) × aantal aandelen. (%s − %s) × %d = %s." % (getal(v), getal(k), a, euro(w)), begrip="Winst op aandelen", ok=True)
            return dict(vraag=kop + " Hoeveel procent winst is dat van de inleg?", goed=w / inleg * 100, fout=[w / (v * a) * 100, v / k * 100, w / inleg], soort="%",
                        denk=["Je deelde door wat %s bij het verkopen kreeg. Deel door de inleg." % hij, "Je vergat eerst de winst uit te rekenen.", "Je vergat × 100."],
                        uitleg="Winst: (%s − %s) × %d = %s en inleg: %d × %s = %s. (%s : %s) × 100 = %s." % (getal(v), getal(k), a, euro(w), a, getal(k), euro(inleg), getal(w), getal(inleg), pct(w / inleg * 100)),
                        begrip="Winst in procenten", ok=True)
        a = rnd.choice([20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150])
        k = D(rnd.randint(1500, 4500)) / 100
        v = k + D(rnd.randint(20, 400)) / 100
        d = D(rnd.choice(range(40, 155, 5))) / 100
        kw, dv = (v - k) * a, d * a
        return dict(vraag="%s koopt %d aandelen voor %s per aandeel. %s krijgt %s dividend per aandeel. Daarna verkoopt %s ze voor %s per aandeel. Hoeveel verdient %s in totaal: de winst op de aandelen plus het dividend?" % (n, a, euro(k), Hij, euro(d), hij, euro(v), hij),
                    goed=kw + dv, fout=[kw, (v - k) + d, kw + d],
                    denk=["Je vergat het dividend.", "Je vergat keer %d aandelen." % a, "Het dividend krijgt %s per aandeel. Doe dividend × %d." % (hij, a)],
                    uitleg="Winst op de aandelen: (%s − %s) × %d = %s. Dividend: %d × %s = %s, samen %s." % (getal(v), getal(k), a, euro(kw), a, getal(d), euro(dv), euro(kw + dv)),
                    begrip="Winst en dividend", ok=True)

    GEN = dict(saldo=g_saldo, enkel=g_enkel, samen=g_samen, kosten=g_kosten, valuta=g_valuta, aandeel=g_aandeel)
    for soort in RC["soorten"]:
        for niv in (1, 2, 3):
            for _ in range(RC["perNiveau"]):
                for poging in range(200):
                    r = GEN[soort](niv)
                    fmt = r.get("fmt") or ((lambda x: pct(x)) if r.get("soort") == "%" else euro)
                    goed, fout = fmt(r["goed"]), [fmt(x) for x in r["fout"]]
                    L = [len(x) for x in [goed] + fout]
                    anders = sorted(L[1:], reverse=True)
                    langst = L[0] >= anders[0] * 1.08 and L[0] - anders[0] >= 5
                    if r["ok"] and len({x.lower() for x in [goed] + fout}) == 4 and not langst and "0,0%" not in fout and r["vraag"] not in [v["vraag"] for v in VRAGEN]:
                        break
                else:
                    sys.exit("Kon geen goede rekenvraag maken: %s niveau %d" % (soort, niv))
                vraag(hoofdstuk=REKEN, niveau=niv, vraag=r["vraag"], goed=goed, fout=fout, uitleg=r["uitleg"], denkfout=r["denk"],
                      kort=dict(begrip=r["begrip"], goed=goed, fout=fout), bron="rekenen " + soort, reken=soort)

# korte versie van een rekenvraag (zelfde getallen) alleen als de vallende blokken de hele som laten zien; anders alleen in de quiz.
# Het begrip van die korte versie zie je niet in het spel; het is een naam voor de docent (lesapp.rekenBegrip in racer.json).
for v in VRAGEN:
    if v["hoofdstuk"] != REKEN:
        continue
    if "rekenAlleenQuizEnVallen" not in VERB:
        v["kort"] = None
    elif not v["kort"]:
        nr = v["bron"].split()[-1]
        v["kort"] = dict(begrip=lac.get("rekenBegrip", {}).get(nr, "Rekenvraag"), goed=v["goed"], fout=list(v["fout"]))

# ---------------------------------------------------------------- sorteersets
VBQ = {q["id"]: q for q in VB["vragen"]}
SETS = []
for s in CFG.get("sorteersets", []):
    kaartjes = []
    for u in s["uit"]:
        if "lesapp" in u:
            sort = LA["SORT"][u["lesapp"]]
            assert (sort["a"], sort["b"]) == (s["links"], s["rechts"]), (sort["a"], sort["b"])
            kaartjes += [(t, "links") for _, t in sort["A"]] + [(t, "rechts") for _, t in sort["B"]]
        else:
            q = VBQ[u["vragenbank"]]
            assert q["soort"] == "indeel", u
            lab = {u.get("links", s["links"]): "links", u.get("rechts", s["rechts"]): "rechts"}
            for d in q["delen"]:
                for f in d["velden"]:
                    if f["type"] != "keuze":  # een uitlegdeel (waarom) hoort niet in een sorteerset
                        continue
                    bak = lab.get(f["opties"][f["j"]])
                    if bak:
                        kaartjes.append((f["label"], bak))
    for z in s.get("zonder", []):
        assert z in [k[0] for k in kaartjes], "zonder: kaartje '%s' staat niet in de bron van %s / %s" % (z, s["links"], s["rechts"])
    kaartjes = [k for k in kaartjes if k[0] not in s.get("zonder", [])] + [(k["tekst"], k["bak"]) for k in s.get("extra", [])]
    SETS.append(dict(hoofdstuk=s["hoofdstuk"], links=s["links"], rechts=s["rechts"],
                     kaartjes=[dict(tekst=t, bak=b, uitleg=s["uitleg"][b]) for t, b in kaartjes]))

# ---------------------------------------------------------------- controle (regels van de docent)
woorden = lambda t: len([w for w in t.split() if any(ch.isalpha() for ch in w)])
zinnen = lambda t: len([z for z in re.split(r"(?<=[.!?])\s+", t.strip()) if z])


def langste(opties):  # zelfde regel als tools/vragencheck.py: het juiste antwoord (index 0) is duidelijk het langst
    L = [len(o) for o in opties]
    anders = sorted(L[1:], reverse=True)
    return L[0] >= anders[0] * 1.08 and L[0] - anders[0] >= 5


n_mc = n_langst = 0
gezien = {}
for v in VRAGEN:
    tag = "%s (%s)" % (v["vraag"][:60], v["bron"])
    if v["vraag"].lower() in gezien:
        FOUTEN.append("dubbele vraag: " + tag)
    gezien[v["vraag"].lower()] = 1
    if v["niveau"] not in (1, 2, 3) or not v["hoofdstuk"]:
        FOUTEN.append("niveau of hoofdstuk ontbreekt: " + tag)
    if not v["uitleg"]:
        FOUTEN.append("uitleg ontbreekt: " + tag)
    elif zinnen(v["uitleg"]) > 2:
        FOUTEN.append("uitleg langer dan 2 zinnen: " + tag)
    if v["denkfout"] is not None and (len(v["denkfout"]) != 3 or any(d and zinnen(d) > 2 for d in v["denkfout"])):
        FOUTEN.append("denkfout: 3 teksten van hooguit 2 zinnen: " + tag)
    lijsten = [("", [v["goed"]] + list(v["fout"]))]
    if v["kort"]:
        k = v["kort"]
        lijsten.append(("kort ", [k["goed"]] + list(k["fout"])))
        if woorden(k["begrip"]) > 5:
            WAARSCHUWINGEN.append("kort-begrip lang (%d woorden): %s" % (woorden(k["begrip"]), k["begrip"]))
        for a in lijsten[1][1]:
            if woorden(a) > 4:
                FOUTEN.append("kort-antwoord langer dan 4 woorden: '%s' bij %s" % (a, tag))
    for wat, opties in lijsten:
        n_mc += 1
        if len(opties) != 4:
            FOUTEN.append("%sgeen 4 antwoorden: %s" % (wat, tag))
        if len({o.strip().lower() for o in opties}) != len(opties):
            FOUTEN.append("%sdubbel antwoord: %s" % (wat, tag))
        if any("alle antwoorden" in o.lower() for o in opties):
            FOUTEN.append("%s'alle antwoorden' als antwoord: %s" % (wat, tag))
        L = [len(o) for o in opties]
        if min(L) > 20 and max(L) / min(L) > 1.5:
            FOUTEN.append("%slengteverschil %.2f (max 1,5): %s" % (wat, max(L) / min(L), tag))
        if langste(opties):
            n_langst += 1
            WAARSCHUWINGEN.append("%sjuiste antwoord is het langst: %s" % (wat, tag))
aandeel_langst = n_langst / max(1, n_mc)
if aandeel_langst > 0.25:
    FOUTEN.append("het juiste antwoord is in %.0f%% van de vragen het langst (max 25%%)" % (aandeel_langst * 100))
for s in SETS:
    teksten = [k["tekst"] for k in s["kaartjes"]]
    nl_, nr_ = sum(k["bak"] == "links" for k in s["kaartjes"]), sum(k["bak"] == "rechts" for k in s["kaartjes"])
    if len(teksten) < 8 or min(nl_, nr_) < 3:
        FOUTEN.append("sorteerset %s / %s: %d kaartjes (%d links, %d rechts); minstens 8, en 3 per kant" % (s["links"], s["rechts"], len(teksten), nl_, nr_))
    if len(set(teksten)) != len(teksten):
        FOUTEN.append("sorteerset %s / %s: dubbel kaartje" % (s["links"], s["rechts"]))

# ---------------------------------------------------------------- data in de vorm van vragen/bouw.py
INSTELLINGEN = ["// ============================================================================",
                "//  1. SPEL_INSTELLINGEN  –  deze getallen mag je aanpassen",
                "//  Gebouwd door economie/bouw-racer.py uit economie/%s/bron/racer.json: pas dat bestand aan, niet dit." % MAP,
                "// ============================================================================",
                "const SPEL_INSTELLINGEN = {"]
for i, (k, v, u) in enumerate(INST):
    regel = "  %s: %s%s" % (k, js(v), "," if i < len(INST) - 1 else "")
    INSTELLINGEN.append(regel + (" " * max(1, 32 - len(regel)) + "// " + u if u else ""))
INSTELLINGEN.append("};")

UITLEG_VRAGEN = '''
// ============================================================================
//  2. VRAGEN  –  voor de quiz, vallende blokken, poortenrace en koppelen
// ============================================================================
//  Elke vraag ziet er zo uit:
//  {
//    hoofdstuk: "H1",                  // onderdeel voor de voortgangsbalk, bijv. "H1", "1.2" of "Rekenen"
//    niveau: 1,                        // 1 = makkelijk, 2 = gemiddeld, 3 = lastig
//    vraag: "...",
//    goed: "...",                      // het goede antwoord
//    fout: ["...", "...", "..."],      // precies 3 foute antwoorden
//    uitleg: "...",                    // korte uitleg (max. 2 zinnen), verschijnt na een fout antwoord
//    denkfout: ["...", "...", "..."],  // mag weg: bij elk fout antwoord de denkfout (zelfde volgorde als fout)
//    kort: { begrip: "...", goed: "...", fout: ["...", "...", "..."] }
//                                      // mag weg: korte versie (1 tot 4 woorden) voor vallen, poorten en koppelen
//                                      // groep: "..." (mag weg): korte versies met dezelfde groep komen niet samen in één koppelrondje
//  },
//  Laat de komma na } staan. Het spel husselt de antwoorden zelf.
// ============================================================================
'''
UITLEG_SETS = '''
// ============================================================================
//  3. SORTEERSETS  –  voor de minigame swipen
// ============================================================================
//  links / rechts: de namen van de twee bakken.
//  Elk kaartje: tekst, bak ("links" of "rechts") en een korte uitleg.
// ============================================================================
'''
VOLGORDE = sorted({v["hoofdstuk"] for v in VRAGEN} | {s["hoofdstuk"] for s in SETS})
regels = INSTELLINGEN + [UITLEG_VRAGEN, "const VRAGEN = ["]
for h in VOLGORDE:
    regels += ["", "  // ---------- %s ----------" % ("%s %s" % (h, PARNAAM[h]) if h in PARNAAM else h + " (vaste seed, gemaakt door bouw-racer.py)" if h == REKEN else h)]
    for v in [v for v in VRAGEN if v["hoofdstuk"] == h]:
        velden = [("hoofdstuk", js(v["hoofdstuk"])), ("niveau", str(v["niveau"])), ("vraag", js(v["vraag"])), ("goed", js(v["goed"])),
                  ("fout", js(list(v["fout"]))), ("uitleg", js(v["uitleg"]))]
        if v["denkfout"]:
            velden.append(("denkfout", js(list(v["denkfout"]))))
        if v["kort"]:
            k = v["kort"]
            velden.append(("kort", "{ begrip: %s, goed: %s, fout: %s%s }" % (js(k["begrip"]), js(k["goed"]), js(list(k["fout"])), ", groep: %s" % js(k["groep"]) if k.get("groep") else "")))
        regels += ["  {"] + ["    %s: %s%s" % (a, b, "," if i < len(velden) - 1 else "") for i, (a, b) in enumerate(velden)] + ["  },"]
regels += ["];", UITLEG_SETS, "const SORTEERSETS = ["]
for s in SETS:
    regels += ["  {", "    hoofdstuk: %s," % js(s["hoofdstuk"]), "    links: %s," % js(s["links"]), "    rechts: %s," % js(s["rechts"]), "    kaartjes: ["]
    regels += ["      { tekst: %s, bak: %s, uitleg: %s }," % (js(k["tekst"]), js(k["bak"]), js(k["uitleg"])) for k in s["kaartjes"]]
    regels += ["    ]", "  },"]
regels.append("];")
DATA = "\n".join(regels)


# ---------------------------------------------------------------- verbeteringen voor deze racer (de motor in racer/sjabloon.html blijft gelijk)
def vervang(t, oud, nieuw):
    assert t.count(oud) == 1, ("sjabloon veranderd? niet precies 1 keer gevonden:", oud[:80])
    return t.replace(oud, nieuw)


html = open(SJABLOON, encoding="utf-8").read()
assert html.count("/*__DATA__*/") == 1
html = html.replace("/*__DATA__*/", DATA)

if "rekenAlleenQuizEnVallen" in VERB:
    # rekenvragen niet in de poortenrace (te weinig tijd om te rekenen) en niet bij koppelen; bij vallende blokken de hele som tonen
    html = vervang(html, "    if (eis.kort && !v.kort) return false;\n",
                   "    if (eis.kort && !v.kort) return false;\n    if (eis.geenReken && isReken(v)) return false;\n")
    html = vervang(html, "else items = kiesVragen(N, { kort: type !== 'quiz', uniek: type === 'koppelen' });",
                   "else items = kiesVragen(N, { kort: type !== 'quiz', uniek: type === 'koppelen', geenReken: type === 'poorten' || type === 'koppelen' });")
    html = vervang(html, "    begrip.textContent = v.kort.begrip;\n",
                   "    var reken = isReken(v);\n    begrip.textContent = reken ? v.vraag : v.kort.begrip;\n"
                   "    begrip.classList.toggle('lang', reken); $('.val', l).classList.toggle('reken', reken);\n")
    html = vervang(html, "kop: k < 0 ? 'Te laat!' : 'Helaas!', goedTekst: goedHtml(esc(v.kort.begrip) + ':', v.kort.goed) });",
                   "kop: k < 0 ? 'Te laat!' : 'Helaas!', goedTekst: goedHtml(reken ? 'Het goede antwoord is:' : esc(v.kort.begrip) + ':', v.kort.goed) });")
    # rekenAandeel geldt dan voor de quiz en de vallende blokken samen; anders haalt de volgende quiz alles in
    # wat swipen, poorten en koppelen niet mochten (dan werd een quiz soms 4 van de 5 rekenvragen)
    html = vervang(html, "  sessie.teller++;\n  if (isReken(item)) sessie.reken++;\n",
                   "  sessie.teller++;\n  if (!stop || stop.type === 'quiz' || stop.type === 'vallen') sessie.rekenTeller = (sessie.rekenTeller || 0) + 1;\n"
                   "  if (isReken(item)) sessie.reken++;\n")
    html = vervang(html, "Math.round(INST.rekenAandeel * (sessie.teller + aantal)) - sessie.reken",
                   "Math.round(INST.rekenAandeel * ((sessie.rekenTeller || 0) + aantal)) - sessie.reken")
    html = vervang(html, "var rp = rekenPlekken(aantal), rk = 0, th = 0;", "var rp = eis.geenReken ? 0 : rekenPlekken(aantal), rk = 0, th = 0;")

if "denkfout" in VERB:
    # bij een fout antwoord op een rekenvraag: welke denkfout hoort bij jouw antwoord
    html = vervang(html, "uitleg: v.uitleg.trim(), kort: kort });",
                   "uitleg: v.uitleg.trim(), kort: kort,\n      denkfout: Array.isArray(v.denkfout) && v.denkfout.length === 3 ? v.denkfout.map(function (s) { return isTekst(s) ? s.trim() : ''; }) : null });")
    html = vervang(html, "toonUitleg(o.kop || 'Helaas!', o.goedTekst, item.uitleg, o.verder);",
                   "toonUitleg(o.kop || 'Helaas!', o.goedTekst, item.uitleg, o.verder, o.denk);")
    html = vervang(html, "function toonUitleg(kop, goedTekst, uitleg, verder) {\n  wacht(0.6, function () { toonUitlegNu(kop, goedTekst, uitleg, verder); });",
                   "function toonUitleg(kop, goedTekst, uitleg, verder, denk) {\n  wacht(0.6, function () { toonUitlegNu(kop, goedTekst, uitleg, verder, denk); });")
    html = vervang(html, "function goedHtml(label, tekst) { return label + ' <b>' + esc(tekst) + '</b>'; }",
                   "function goedHtml(label, tekst) { return label + ' <b>' + esc(tekst) + '</b>'; }\n"
                   "function denkVoor(v, keuze) {\n"
                   "  if (!v.denkfout || keuze == null) return null;\n"
                   "  var i = v.fout.indexOf(keuze);\n"
                   "  if (i < 0 && v.kort) i = v.kort.fout.indexOf(keuze);\n"
                   "  return i >= 0 && v.denkfout[i] ? { keuze: keuze, tekst: v.denkfout[i] } : null;\n"
                   "}")
    html = vervang(html, "kop: k < 0 ? 'Te laat!' : 'Helaas!', goedTekst: goedHtml('Het goede antwoord is:', v.goed) });",
                   "kop: k < 0 ? 'Te laat!' : 'Helaas!', goedTekst: goedHtml('Het goede antwoord is:', v.goed), denk: denkVoor(v, opties[k]) });")
    oud = "', v.kort.goed) });\n    }\n    blokken.forEach"
    html = vervang(html, oud, "', v.kort.goed), denk: denkVoor(v, opties[k]) });\n    }\n    blokken.forEach")

# de uitlegkaart na een fout antwoord
OUD_UITLEG = html[html.index("function toonUitlegNu("):html.index("function goedHtml(")]
if "uitlegBlijftStaan" in VERB or "denkfout" in VERB:
    blijf = "uitlegBlijftStaan" in VERB
    denk_html = ("(denk ? '<div class=\"uitleg-denk\"><b>Jij koos ' + esc(denk.keuze) + '.</b> ' + esc(denk.tekst) + '</div>' : '') +\n    "
                 if "denkfout" in VERB else "")
    nieuw = ("function toonUitlegNu(kop, goedTekst, uitleg, verder, denk) {\n"
             "  var laag = document.createElement('div'); laag.className = 'uitleg-laag';\n"
             "  laag.innerHTML = '<div class=\"uitleg-kaart\" role=\"dialog\" aria-label=\"Uitleg\"><div class=\"uitleg-kop\">' + esc(kop) + '</div>' +\n"
             "    '<div class=\"uitleg-goed\">' + goedTekst + '</div>' +\n    " + denk_html +
             "'<div class=\"uitleg-tekst\">' + esc(uitleg) + '</div>' +\n    ")
    if blijf:
        # blijft staan tot je op Verder tikt (eerst was dat 3 seconden): tijd om rustig te lezen
        nieuw += ("'<button class=\"knop groot uitleg-verder\" type=\"button\">Verder</button></div>';\n"
                  "  mgEl.appendChild(laag);\n"
                  "  var klaar = false, sinds = performance.now(), knop = $('.uitleg-verder', laag);\n"
                  "  function sluit() {\n"
                  "    if (klaar) return; klaar = true; laag.remove();\n"
                  "    if (mg) mg.uitlegTik = null;\n"
                  "    verder();\n"
                  "  }\n"
                  "  knop.addEventListener('click', function (e) { e.stopPropagation(); sluit(); });\n"
                  "  // ergens anders tikken mag ook, maar pas na een seconde: dan klik je hem niet per ongeluk weg\n"
                  "  laag.addEventListener('pointerup', function (e) { e.preventDefault(); e.stopPropagation(); if (performance.now() - sinds > 1000) sluit(); });\n"
                  "  try { knop.focus({ preventScroll: true }); } catch (x) {}\n"
                  "}\n")
    else:
        nieuw += ("'<div class=\"uitleg-balk\"><div></div></div><div class=\"uitleg-tik\">Tik om verder te gaan</div></div>';\n" +
                  OUD_UITLEG[OUD_UITLEG.index("  mgEl.appendChild(laag);"):])
    html = html.replace(OUD_UITLEG, nieuw)

# ---------------------------------------------------------------- de pagina op de site: terugknop, rustige beweging, melding
T = CFG["terug"]
MELD = CFG.get("melding", "")
CSS = """<style>
/* ---- toegevoegd door economie/bouw-racer.py ---- */
#terug{position:fixed;top:calc(10px + var(--vt));left:calc(10px + var(--vl));z-index:70;display:none;align-items:center;gap:8px;min-height:48px;padding:8px 18px;
  border:var(--rand);border-radius:999px;background:var(--wit);color:var(--inkt);font-weight:900;font-size:18px;text-decoration:none;box-shadow:0 5px 0 var(--inkt);}
#terug:active{transform:translateY(3px);box-shadow:0 2px 0 var(--inkt);}
body.los.met-terug #terug{display:inline-flex;}
body.los.met-terug .scherm{padding-top:calc(74px + var(--vt));}
a:focus-visible,button:focus-visible,input:focus-visible{outline:4px solid #2f8f86;outline-offset:3px;}
.uitleg-kaart{max-height:100%;overflow-y:auto;}
.uitleg-denk{font-size:clamp(16px,2.6vmin,23px);font-weight:700;line-height:1.35;background:#FFF1D6;border:3px solid var(--oranje);border-radius:14px;padding:10px 14px;}
.uitleg-verder{align-self:center;min-width:min(260px,100%);position:sticky;bottom:0;}
.val-begrip.lang{font-size:clamp(17px,2.9vmin,27px);line-height:1.3;}
.val.reken .val-veld{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px 12px 24px;align-content:start;}
.val.reken .blok{position:relative;left:auto !important;width:auto;word-break:normal;overflow-wrap:break-word;hyphens:none;}
/* smal scherm (telefoon): de HUD past niet op één rij en viel links en rechts buiten beeld; nu twee rijen */
@media (max-width:560px){:root{--hud:136px;}#hud.aan{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;}
  #hud .tank{grid-row:1;grid-column:1 / 4;}#hud #hud-geluid{grid-row:1;grid-column:4;justify-self:end;}#hud .hud-blok{min-width:0;padding:4px 6px;}#hud .hud-punten small{display:block;}}
{MELD}@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;scroll-behavior:auto !important;}}
</style>
""".replace("{MELD}", 'body.los #s-start .ondertitel::after{content:%s;display:block;margin-top:6px;font-size:clamp(13px,1.9vmin,16px);font-weight:700;opacity:.75;}\n' % json.dumps(MELD, ensure_ascii=False) if MELD else "")
SCRIPT = """<script>
/* toegevoegd door economie/bouw-racer.py: knop terug naar de oefenomgeving (alleen als het spel los openstaat, niet in de oefenomgeving zelf) */
(function () {
  var a = document.getElementById('terug'), los = true;
  try { los = window.top === window.self; } catch (e) { los = false; }
  if (!los) { if (a) a.remove(); return; }
  document.body.classList.add('los');
  if (/[?&]van=se(&|$)/.test(location.search)) a.href = %s;
  var ids = ['s-start', 's-eind', 's-kies', 's-fout'];
  function zet() {
    document.body.classList.toggle('met-terug', ids.some(function (id) { var s = document.getElementById(id); return s && s.classList.contains('aan'); }));
  }
  var mo = new MutationObserver(zet);
  ids.forEach(function (id) { var s = document.getElementById(id); if (s) mo.observe(s, { attributes: true, attributeFilter: ['class'] }); });
  zet();
})();
</script>
""" % json.dumps(T["se"])
html = vervang(html, "</head>", CSS + "</head>")
html = vervang(html, "<body>", '<body>\n<a id="terug" href="%s"><span aria-hidden="true">←</span> Terug</a>' % T["standaard"])
html = vervang(html, "</body>", SCRIPT + "</body>")

# ---------------------------------------------------------------- klaar: controleren en schrijven
for w in WAARSCHUWINGEN:
    print("let op:", w)
if FOUTEN:
    print("\n".join("FOUT: " + f for f in FOUTEN))
    sys.exit("racer.html is niet geschreven: los eerst de fouten op in economie/%s/bron/racer.json" % MAP)
UIT = os.path.join(DIR, "racer.html")
open(UIT, "w", encoding="utf-8").write(html)

print("economie/%s/racer.html  (%d kB)" % (MAP, len(html.encode("utf-8")) // 1024))
print("Vragen: %d  (met korte versie: %d)" % (len(VRAGEN), sum(1 for v in VRAGEN if v["kort"])))
for h in VOLGORDE:
    vs = [v for v in VRAGEN if v["hoofdstuk"] == h]
    if vs:
        print("  %-8s %3d vragen | niveau 1: %2d, 2: %2d, 3: %2d | met kort: %d" % (h, len(vs), *[sum(v["niveau"] == n for v in vs) for n in (1, 2, 3)], sum(1 for v in vs if v["kort"])))
rk = [v for v in VRAGEN if v["hoofdstuk"] == REKEN]
print("Rekenvragen: %d (%d uit de quiz van de lesapp, %d gemaakt: %s)" % (len(rk), sum(1 for v in rk if "reken" not in v), sum(1 for v in rk if "reken" in v),
      ", ".join("%s %d" % (s, sum(1 for v in rk if v.get("reken") == s)) for s in (RC or {}).get("soorten", []))))
print("Sorteersets: %d (%d kaartjes)" % (len(SETS), sum(len(s["kaartjes"]) for s in SETS)))
print("Juiste antwoord het langst: %d van %d (%.0f%%)" % (n_langst, n_mc, aandeel_langst * 100))
