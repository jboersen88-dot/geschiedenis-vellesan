# Gedeelde bouwstenen voor een vragenbank per hoofdstuk (toets op maat, 12 dec 2026).
# Een hoofdstuk schrijft zijn vragen in <map>/bron/vragenbank.py en roept schrijf() aan; dat maakt <map>/vragenbank.json.
# De toets op maat in <map>/toets.html (bouw-toets.py, instelling "bank") en het beoordelingsplatform lezen dat bestand.
#
# Vraagsoorten (veld "soort"):
#   mc      meerkeuze: 4 opties, de juiste staat eerst (j = 0); de toets schudt de volgorde
#   gf      "Goed of fout?": 3 tot 5 stellingen, elk 1 punt
#   indeel  indeelvraag: 5 of 6 situaties, elk 1 punt (regel van de docent: nooit één situatie per categorie)
#   reken   rekenopgave in delen: getallen, keuzes, de formule (alleen bij de drie procentformules, 1 en 2 sterren) en de berekening
#   uitleg  open vraag: de AI kijkt na met het antwoordmodel en de nakijkpunten; zonder AI kijkt de leerling zelf na
# Alle getallen rekent het script uit met Decimal (half naar boven afronden). Niets wordt overgetypt.
import hashlib, json, os, random, sys
from decimal import Decimal as D, ROUND_HALF_UP, getcontext

getcontext().prec = 40
VC = None  # regels van tools/vragencheck.py (meerkeuze)

F_PCT = "(percentage : 100) × totaal"
F_DEEL = "(deel : geheel) × 100"
F_NO = "(nieuw − oud) : oud × 100"
FORMULES = (F_PCT, F_DEEL, F_NO)


# ---------------------------------------------------------------- getallen
def dec(x):
    return x if isinstance(x, D) else D(str(x))


def rnd(x, d=2):
    return dec(x).quantize(D(1).scaleb(-d), rounding=ROUND_HALF_UP)


def _dz(n):
    s = str(n)
    uit = ""
    while len(s) > 3:
        uit = "." + s[-3:] + uit
        s = s[:-3]
    return s + uit


def g(x, d=None):
    """Nederlands getal: 1.234,5 ; d = vast aantal decimalen, None = zoveel als nodig (max 4)."""
    x = dec(x)
    if d is None:
        x = x.quantize(D("0.0001"), rounding=ROUND_HALF_UP).normalize()
        t = format(x, "f")
    else:
        t = format(rnd(x, d), "f")
    neg = t.startswith("-")
    t = t.lstrip("-")
    heel, _, frac = t.partition(".")
    return ("−" if neg else "") + _dz(int(heel)) + ("," + frac if frac else "")


def eu(x):
    """Bedrag: €1.234,50 (altijd 2 decimalen)."""
    x = rnd(x, 2)
    return ("−" if x < 0 else "") + "€" + g(abs(x), 2)


def ek(x):
    """Bedrag in een tekst: €3.000 als het een rond bedrag is, anders €3.000,50."""
    x = dec(x)
    return eu(x) if x != x.to_integral_value() else ("−" if x < 0 else "") + "€" + g(abs(x), 0)


def pc(x, d=None):
    return g(x, d) + "%"


def fl(x):
    return float(dec(x))


assert ek(3000) == "€3.000" and ek("12.5") == "€12,50"
assert g(1234.5, 2) == "1.234,50" and g(80) == "80" and g("0.0165") == "0,0165" and eu(-438.876) == "−€438,88" and pc(2.5) == "2,5%"
assert rnd("2.675", 2) == D("2.68") and rnd("1.005", 2) == D("1.01")


# ---------------------------------------------------------------- één vak voor berekening en antwoord
# Joost (12 dec 2026, beoordelingsplatform): "die formules hoeven ze niet op te schrijven. doe dit bij alle rekenvragen.
# Dit wil ik alleen bij het rekenen met de basisformules in het begin van het jaar. ze moeten de berekeningen opschrijven
# en het antwoord in hetzelfde vakje. Haiku kan dit ook gewoon nakijken."
# een_vak() haalt het formulevak weg en voegt een berekeningsvak en het getal erna samen tot één open veld.
def _nl(x, d):
    t = "{:,.{}f}".format(x, d)
    return t.replace(",", "#").replace(".", ",").replace("#", ".")


def _getal(f):
    uit = []
    for a in f["ans"]:
        if f["eenh"] == "€":
            uit.append("€" + _nl(a, 2))
        elif f["eenh"] == "%":
            uit.append(_nl(a, 1) + "%")
        else:
            d = 0 if round(a) == a else (2 if round(a, 2) == a else 4)
            uit.append(_nl(a, d) + (" " + f["eenh"] if f["eenh"] else ""))
    return " of ".join(uit)


def is_formule(f):
    return f["type"] == "open" and (f.get("form") or f.get("label", "").startswith("Schrijf hier de formule"))


def is_berekening(f):
    return f["type"] == "open" and (f.get("ber") or f.get("label") == "Schrijf hier je berekening")


def _extra(n):
    extra = ""
    if n.get("abs"):
        extra += " (met of zonder minteken)"
    if n["eenh"] == "€" and n.get("tol", 0) > 0.006:
        extra += " (een paar cent verschil door afronden is ook goed)"
    return extra


def rekendeel(v):
    return ("Bereken" in v or "Hoeveel" in v) and not v.startswith("Zoek")


def een_vak(velden, tekst=None, deel=None):
    """tekst: de tekst van de opgave; deel: het deel (v, uitw). Met deel worden ook losse getallen bij een rekenvraag één open vak."""
    vs = een_vak_basis(velden)
    nums = [f for f in vs if f["type"] == "num"]
    if deel is None or not nums or not rekendeel(deel["v"]):
        return vs
    labs = [n["label"][:1].lower() + n["label"][1:] for n in nums]
    vraag = ((tekst or "") + " " + deel["v"]).strip()
    m = dict(type="open", p=sum(n["p"] for n in nums), label="Berekening en antwoord: " + " en ".join(labs), ph="Schrijf je berekening en je antwoord",
             v=vraag + " Schrijf de berekening en het antwoord op.",
             model=" ".join(deel.get("uitw", [])).strip() or "; ".join(_getal(n) for n in nums),
             g=[dict(t="het juiste antwoord" + (" voor " + l if len(nums) > 1 else "") + ": " + _getal(n) + _extra(n) + ", met een berekening", p=n["p"]) for n, l in zip(nums, labs)],
             h=[], een=1)
    uit, gedaan = [], False
    for f in vs:
        if f["type"] == "num":
            if not gedaan:
                uit.append(m)
                gedaan = True
        else:
            uit.append(f)
    return uit


def een_vak_basis(velden):
    vs = [f for f in velden if not is_formule(f)]
    uit, i = [], 0
    while i < len(vs):
        f = vs[i]
        if is_berekening(f) and i + 1 < len(vs) and vs[i + 1]["type"] == "num":
            n = vs[i + 1]
            extra = _extra(n)
            lab = n["label"][:1].lower() + n["label"][1:]
            m = dict(type="open", p=f["p"] + n["p"], label="Berekening en antwoord: " + lab, ph="Schrijf je berekening en je antwoord",
                     v=f["v"].replace(" Schrijf de berekening op.", " Schrijf de berekening en het antwoord op."),
                     model=f["model"].rstrip(".") + ". Antwoord: " + _getal(n),
                     g=[dict(t="een juiste berekening met de goede getallen", p=f["p"]), dict(t="het juiste antwoord: " + _getal(n) + extra, p=n["p"])],
                     h=[], een=1)
            if "nr" in f:
                m["nr"] = f["nr"]
            uit.append(m)
            i += 2
        else:
            uit.append(f)
            i += 1
    return uit


def een_vak_opgaven(opgaven):
    """Voor kant-en-klare toetsen: pas een_vak toe op alle delen en tel de punten opnieuw."""
    for o in opgaven:
        for d in o.get("delen", []):
            d["velden"] = een_vak(d["velden"], o.get("tekst"), d)
        if "delen" in o:
            o["p"] = sum(f["p"] for d in o["delen"] for f in d["velden"])
    return opgaven


# ---------------------------------------------------------------- velden (zelfde vorm als de toetsen in bouw-toets.py)
def num(ans, label, eenh="€", tol=0.005, p=1, abs_=False):
    a = ans if isinstance(ans, (list, tuple)) else [ans]
    f = dict(type="num", ans=[fl(x) for x in a], p=p, eenh=eenh, tol=tol, label=label)
    if abs_:
        f["abs"] = True
    return f


def keuze(label, opties, j, p=1):
    assert 0 <= j < len(opties), (label, opties, j)
    return dict(type="keuze", opties=list(opties), j=j, p=p, label=label)


def open_(vraag, label, model, punten, ph="Typ hier je antwoord"):
    """Open veld: de AI kijkt na met het antwoordmodel en de nakijkpunten (elk punt 1 punt)."""
    return dict(type="open", p=len(punten), label=label, ph=ph, model=model, g=[dict(t=t, p=1) for t in punten], v=vraag, h=[])


def form(model, wat):
    """De formule opschrijven: alleen bij de drie procentformules, bij 1 en 2 sterren. De AI kijkt na."""
    return dict(type="open", p=1, label="Schrijf hier de formule die je gaat gebruiken", ph="Schrijf hier de formule", form=1,
                v=wat + " Schrijf de formule op die je gebruikt.", model=model, g=[dict(t="de juiste formule", p=1)], h=[])


def ber(vraag, model):
    """De berekening opschrijven (niet bij plus- en minsommen). De AI kijkt na."""
    return dict(type="open", p=1, label="Schrijf hier je berekening", ph="Schrijf hier je berekening", ber=1,
                v=vraag + " Schrijf de berekening op.", model=model, g=[dict(t="een juiste berekening met de goede getallen", p=1)], h=[])


def deel(id_, v, velden, uitw, tabel=None):
    d = dict(id=id_, v=v, velden=velden, uitw=uitw if isinstance(uitw, list) else [uitw])
    if tabel:
        d["tabel"] = tabel
    return d


# ---------------------------------------------------------------- vragen
class Bank:
    def __init__(self, map_, hoofdstuk, titel, pars, onderwerpen):
        self.map, self.hoofdstuk, self.titel, self.pars = map_, hoofdstuk, titel, pars
        self.ond = onderwerpen  # [dict(id, par, t, tip)]
        self.ids = {o["id"] for o in onderwerpen}
        self.vragen = []
        self.teller = {}

    def _id(self, ond, s):
        assert ond in self.ids, ond
        assert s in (1, 2, 3), s
        k = (ond, s)
        self.teller[k] = self.teller.get(k, 0) + 1
        return "%s-%d-%02d" % (ond, s, self.teller[k])

    def mc(self, ond, s, vraag, juist, fout, uitleg):
        assert len(fout) == 3, vraag
        self.vragen.append(dict(id=self._id(ond, s), ond=ond, s=s, soort="mc", v=vraag, o=[juist] + list(fout), j=0, u=uitleg))

    def opgave(self, ond, s, soort, titel, delen, tekst="", tabel=None):
        q = dict(id=self._id(ond, s), ond=ond, s=s, soort=soort, titel=titel, tekst=tekst, delen=delen)
        if tabel:
            q["tabel"] = tabel
        q["p"] = sum(f["p"] for d in delen for f in d["velden"])
        self.vragen.append(q)
        return q

    def gf(self, ond, s, stellingen, uitleg, tekst="", titel="Goed of fout?"):
        """stellingen = [(zin, True/False)]"""
        assert 3 <= len(stellingen) <= 5, stellingen
        velden = [keuze(z, ["Goed", "Fout"], 0 if w else 1) for z, w in stellingen]
        return self.opgave(ond, s, "gf", titel, [deel("", "Goed of fout?", velden, uitleg)], tekst=tekst)

    def indeel(self, ond, s, titel, opdracht, categorieen, situaties, uitleg, tekst="", waarom=None):
        """situaties = [(situatie, index van de juiste categorie)]; 5 of 6 situaties.
        waarom = (vraag, label, model, punten): een tweede deel waarin de leerling één keuze uitlegt (voor 3 sterren)."""
        assert 5 <= len(situaties) <= 6, (titel, len(situaties))
        velden = [keuze(z, categorieen, j) for z, j in situaties]
        delen = [deel("a" if waarom else "", opdracht, velden, uitleg)]
        if waarom:
            vraag, label, model, punten = waarom
            delen.append(deel("b", vraag, [open_((tekst + " " if tekst else "") + vraag, label, model, punten)], model))
        return self.opgave(ond, s, "indeel", titel, delen, tekst=tekst)

    def uitleg(self, ond, s, titel, vraag, label, model, punten, tekst="", ai_vraag=None):
        f = open_(ai_vraag or ((tekst + " " if tekst else "") + vraag), label, model, punten)
        return self.opgave(ond, s, "uitleg", titel, [deel("", vraag, [f], model)], tekst=tekst)

    def reken(self, ond, s, titel, delen, tekst="", tabel=None):
        return self.opgave(ond, s, "reken", titel, delen, tekst=tekst, tabel=tabel)

    # ------------------------------------------------------------ controle en schrijven
    def controleer(self):
        global VC
        fout = []
        if VC is None:
            pad = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "tools", "vragencheck.py")
            VC = {"__name__": "vragencheck", "__file__": pad}
            exec(open(pad, encoding="utf-8").read(), VC)
        ids = set()
        langste = {}
        for q in self.vragen:
            assert q["id"] not in ids, q["id"]
            ids.add(q["id"])
            if q["soort"] == "mc":
                probs, lang = VC["check_q"](q["o"], q["j"])
                fout += ["%s: %s" % (q["id"], p) for p in probs]
                langste.setdefault(q["ond"], []).append(lang)
                if any("alle antwoorden" in o.lower() for o in q["o"]):
                    fout.append(q["id"] + ": 'alle antwoorden' als optie")
                continue
            velden = [f for d in q["delen"] for f in d["velden"]]
            assert velden, q["id"]
            for f in velden:
                assert f["type"] in ("num", "keuze", "open"), q["id"]
                if f["type"] == "open":
                    assert f["model"].strip() and f["g"] and f["v"].strip(), q["id"]
                    if f.get("form"):
                        if q["s"] == 3:
                            fout.append(q["id"] + ": formule gevraagd bij 3 sterren")
                        if not any(F in f["model"] for F in FORMULES) and "(percentage : 100) × " not in f["model"]:
                            fout.append(q["id"] + ": formule is geen procentformule: " + f["model"])
                if f["type"] == "keuze" and f["opties"] == ["Goed", "Fout"]:
                    assert q["soort"] == "gf" or q["s"] >= 1, q["id"]
                if f["type"] == "num":
                    assert all(isinstance(a, float) for a in f["ans"]), q["id"]
            if q["soort"] == "gf":
                assert q["titel"] == "Goed of fout?" and all(f["opties"] == ["Goed", "Fout"] for f in velden), q["id"]
                # niet alles hetzelfde antwoord
                assert len({f["j"] for f in velden}) == 2, q["id"] + ": alle stellingen hetzelfde antwoord"
            if q["soort"] == "indeel":
                velden = [f for f in velden if f["type"] == "keuze"]  # een uitlegdeel (waarom) telt hier niet mee
                cats = velden[0]["opties"]
                gebruikt = {f["j"] for f in velden}
                if len(gebruikt) < 2:
                    fout.append(q["id"] + ": indeelvraag met maar één categorie als antwoord")
                if len(velden) < 5:
                    fout.append(q["id"] + ": minder dan 5 situaties")
        for ond, L in langste.items():
            if L and sum(L) / len(L) > VC["LANGSTE_DREMPEL"]:
                fout.append("%s: juiste antwoord is in %d%% van de meerkeuzevragen het langste" % (ond, round(100 * sum(L) / len(L))))
        return fout

    def _sterren(self, uit, seed=7, minimum=0):
        """De oefentoetsen van 1, 2 en 3 sterren (15 dec 2026): per onderwerp één vraag van dat niveau, alle onderwerpen.
        De gekozen vragen blijven in de bank met tk=1: de toets op maat geeft ze pas als de leerling de andere vragen al had.
        Rekenonderwerpen krijgen een opgave als die er is; anders afwisselend een opgave en meerkeuze. toetshulp.sterren() zet ze in toetsen.json."""
        r = random.Random(seed)
        uit_d = {}
        for s in (1, 2, 3):
            lijst = []
            for i, o in enumerate(self.ond):
                qs = [q for q in self.vragen if q["ond"] == o["id"] and q["s"] == s]
                if not qs:
                    continue
                opg = [q for q in qs if q["soort"] != "mc"]
                mcs = [q for q in qs if q["soort"] == "mc"]
                wil_opg = o.get("rek") or (i + s) % 2 == 0
                pool = (opg if wil_opg else mcs) or qs
                q = r.choice(pool)
                lijst.append(q)
                q["tk"] = 1
            # minimum: bij een hoofdstuk met weinig onderwerpen een tweede vraag per onderwerp, tot de toets minstens zoveel vragen heeft.
            while len(lijst) < minimum:
                erbij = False
                for i, o in enumerate(self.ond):
                    rest = [q for q in self.vragen if q["ond"] == o["id"] and q["s"] == s and q not in lijst]
                    if rest and len(lijst) < minimum:
                        q = r.choice(rest)
                        lijst.append(q)
                        q["tk"] = 1
                        erbij = True
                if not erbij:
                    break
            lijst.sort(key=lambda q: [o["id"] for o in self.ond].index(q["ond"]))
            uit_d[s] = lijst
        json.dump(uit_d, open(uit, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        print("sterren: %s (%s)" % (os.path.relpath(uit), ", ".join("%d★ %d vragen" % (s, len(L)) for s, L in uit_d.items())))

    def telling(self):
        t = {}
        for q in self.vragen:
            t.setdefault(q["ond"], {1: 0, 2: 0, 3: 0})[q["s"]] += 1
        return t

    def schrijf(self, uit, sterren=None, minimum=0):
        """sterren = pad van bron/sterren.json: dan kiest de bank ook de drie kant-en-klare oefentoetsen (1, 2 en 3 sterren), zie _sterren."""
        fout = self.controleer()
        if fout:
            print("\n".join("FOUT " + f for f in fout))
            sys.exit(1)
        # rek: rekenonderwerp (voor "Alleen rekenen" / "Alleen theorie" in de toets op maat). Niet opgegeven: minstens de helft van de vragen heeft een rekenveld.
        for o in self.ond:
            if "rek" not in o:
                qs = [q for q in self.vragen if q["ond"] == o["id"]]
                num = [q for q in qs if any(f["type"] == "num" for d in q.get("delen", []) for f in d["velden"])]
                o["rek"] = bool(qs) and 2 * len(num) >= len(qs)
        for q in self.vragen:  # één vak voor berekening en antwoord (Joost, 12 dec 2026)
            if "delen" in q:
                for d in q["delen"]:
                    d["velden"] = een_vak(d["velden"], q.get("tekst"), d if q.get("soort") == "reken" else None)
                q["p"] = sum(f["p"] for d in q["delen"] for f in d["velden"])
        for q in self.vragen:  # vingerafdruk: een oordeel van de docent hoort bij deze versie van de vraag
            q["h"] = hashlib.sha1(json.dumps({k: v for k, v in q.items() if k != "h"}, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:8]
            # open velden krijgen een vast nummer: nodig voor het nakijken in de toets
            n = 0
            for d in q.get("delen", []):
                for f in d["velden"]:
                    if f["type"] == "open":
                        n += 1
                        f["nr"] = "%s-%d" % (q["id"], n)
        if sterren:
            self._sterren(sterren, minimum=minimum)
        data = dict(map=self.map, hoofdstuk=self.hoofdstuk, titel=self.titel, pars=self.pars, onderwerpen=self.ond, vragen=self.vragen)
        json.dump(data, open(uit, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        t = self.telling()
        print("%s: %d vragen" % (os.path.relpath(uit), len(self.vragen)))
        for o in self.ond:
            x = t.get(o["id"], {1: 0, 2: 0, 3: 0})
            print("  %-10s %-50s 1★ %2d  2★ %2d  3★ %2d" % (o["id"], o["t"][:50], x[1], x[2], x[3]))
        leeg = [(o["id"], s) for o in self.ond for s in (1, 2, 3) if not t.get(o["id"], {}).get(s)]
        if leeg:
            print("LET OP: geen vragen bij", leeg)
