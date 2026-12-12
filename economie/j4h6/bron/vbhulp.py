# Hulp voor de vragenbank van H6 (4 mavo): namen en bedragen. Zelfde opzet als economie/j3h3/bron/vbhulp.py.
import random
from decimal import Decimal as D

NAMEN = [("Aya", "zij"), ("Bram", "hij"), ("Chantal", "zij"), ("Daan", "hij"), ("Esra", "zij"), ("Finn", "hij"), ("Giulia", "zij"),
         ("Hamza", "hij"), ("Iris", "zij"), ("Jesse", "hij"), ("Kim", "zij"), ("Lars", "hij"), ("Merel", "zij"), ("Noor", "zij"),
         ("Olaf", "hij"), ("Priya", "zij"), ("Ruben", "hij"), ("Sanne", "zij"), ("Thijs", "hij"), ("Vince", "hij"), ("Wendy", "zij"),
         ("Yasin", "hij"), ("Zeynep", "zij"), ("Anna", "zij"), ("Boaz", "hij"), ("Dunya", "zij"), ("Eline", "zij"), ("Fedor", "hij"),
         ("Hanna", "zij"), ("Ivo", "hij"), ("Jill", "zij"), ("Koen", "hij"), ("Lotte", "zij"), ("Milan", "hij"), ("Naomi", "zij"),
         ("Otis", "hij"), ("Romy", "zij"), ("Sem", "hij"), ("Tess", "zij"), ("Vera", "zij"), ("Willem", "hij"), ("Yara", "zij")]


class P:
    """Een persoon in een opgave, met de goede voornaamwoorden."""
    def __init__(self, naam, vnw):
        self.n = naam
        self.hij = vnw
        self.Hij = vnw.capitalize()
        self.zijn = "zijn" if vnw == "hij" else "haar"
        self.Zijn = self.zijn.capitalize()
        self.hem = "hem" if vnw == "hij" else "haar"


def personen(seed, k):
    r = random.Random(seed)
    return [P(*x) for x in r.sample(NAMEN, k)]


def cent(r, lo, hi, stap=1):
    """Een bedrag tussen lo en hi euro, in centen (stap in centen)."""
    c = r.randrange(int(round(lo * 100)) // stap, int(round(hi * 100)) // stap + 1) * stap
    return D(c) / 100


def heel(r, lo, hi, stap=1):
    return D(r.randrange(lo // stap, hi // stap + 1) * stap)


# ---------------------------------------------------------------- nabewerken (12 dec 2026)
# Twee stappen na het vullen van de bank en vóór het schrijven. Ze veranderen geen getal en geen antwoord.
# 1. Namen: de voornamen die ook in de voorbeelden van de docent staan, krijgen een andere naam (zelfde lengte,
#    zelfde voornaamwoord). NAMEN en de trekking blijven gelijk, dus alle bedragen blijven hetzelfde.
# 2. Volgorde: de stellingen van "Goed of fout?" en de situaties van een indeelvraag stonden in de volgorde waarin
#    ze geschreven zijn: vaak goed, fout, goed, fout, of per categorie bij elkaar. Ze krijgen een vaste, geschudde
#    volgorde. De seed komt uit het vraag-id: dezelfde vraag houdt dus bij elke bouw dezelfde volgorde.
import hashlib, re

ANDERE_NAAM = {"Daan": "Levi", "Kim": "Isa", "Lotte": "Femke", "Milan": "Jelle", "Sanne": "Julia", "Sem": "Pim",
               "Willem": "Jasper", "Yasin": "Samir", "Yara": "Elif"}
_LETTER = "A-Za-zÀ-ÿ"
_NAAM_RE = re.compile("(?<![%s])(%s)(?![%s])" % (_LETTER, "|".join(ANDERE_NAAM), _LETTER))
_BEZIT_RE = re.compile("(?<![%s])(%s)'?s(?![%s])" % (_LETTER, "|".join(ANDERE_NAAM), _LETTER))
_VASTE_VELDEN = ("id", "ond", "soort", "type", "eenh", "h", "nr")
_PLEK_RE = re.compile(r"\b(eerste|tweede|derde|vierde|vijfde|zesde|laatste|bovenste|onderste|hierboven|(stelling|situatie|zin|nummer)\s+\d)\b", re.I)


def _hernoem(x, tel):
    """Vervangt de namen in alle teksten van een vraag (ook in tabellen, opties, modellen en nakijkpunten)."""
    if isinstance(x, str):
        m = _BEZIT_RE.search(x)
        assert not m, "naam met een s erachter (%s): schrijf 'van %s'" % (m.group(0), m.group(1))
        y, n = _NAAM_RE.subn(lambda m: ANDERE_NAAM[m.group(1)], x)
        tel[0] += n
        return y
    if isinstance(x, list):
        return [_hernoem(v, tel) for v in x]
    if isinstance(x, tuple):
        return tuple(_hernoem(v, tel) for v in x)
    if isinstance(x, dict):
        return {k: (v if k in _VASTE_VELDEN else _hernoem(v, tel)) for k, v in x.items()}
    return x


def vast_patroon(js):
    """Heeft deze rij antwoorden een vast patroon? Allemaal gelijk, om en om (of een andere herhaling, zoals
    0 1 2 0 1 2), of bij vijf of meer velden: per antwoord bij elkaar (goed, goed, goed, fout, fout).
    Bij vier stellingen met twee keer goed en twee keer fout mag 'bij elkaar' wel: anders blijft alleen
    goed, fout, fout, goed over en dat is ook een patroon."""
    n = len(js)
    for p in range(1, n // 2 + 1):  # p = 1: allemaal gelijk; p = 2: om en om; p = 3: 0 1 2 0 1 2
        if all(js[i] == js[i + p] for i in range(n - p)):
            return True
    if n >= 5 and min(js.count(j) for j in set(js)) >= 2:
        return sum(1 for i in range(n - 1) if js[i] != js[i + 1]) == len(set(js)) - 1
    return False


def _genummerd(labels):
    """Land A, Land B, ... of 1, 2, 3: die volgorde blijft staan."""
    m = [re.match(r"^(?:[%s]+ )?([A-Z]|\d{1,2})(?=[:.) ])" % _LETTER, l) for l in labels]
    if not all(m):
        return False
    t = [x.group(1) for x in m]
    return t == [chr(65 + i) for i in range(len(t))] or t == [str(i + 1) for i in range(len(t))]


def _schud(q):
    """Schudt de keuzevelden van het eerste deel. Geeft 'geschud', 'gelijk' (de volgorde bleef toevallig zo) of de reden waarom niet."""
    d = q["delen"][0]
    velden = d["velden"]
    if len(velden) < 2 or any(f["type"] != "keuze" for f in velden):
        return "geen keuzevelden"
    if _genummerd([f["label"] for f in velden]):
        return "genummerd"
    if any(_PLEK_RE.search(d2["v"] + " " + " ".join(f.get("v", "") + " " + f.get("label", "") for f in d2["velden"])) for d2 in q["delen"][1:]):
        return "het tweede deel verwijst naar een plek"
    js = [f["j"] for f in velden]
    n = len(js)
    r = random.Random(int(hashlib.sha1(q["id"].encode()).hexdigest()[:8], 16))
    idx = list(range(n))
    for _ in range(400):
        r.shuffle(idx)
        if not vast_patroon([js[i] for i in idx]):
            break
    else:
        return "geen volgorde zonder patroon gevonden"
    mee = q["soort"] == "gf" and len(d["uitw"]) == n  # per stelling één regel uitwerking: die schuift mee
    d["velden"] = [velden[i] for i in idx]
    if mee:
        d["uitw"] = [d["uitw"][i] for i in idx]
    return "gelijk" if idx == list(range(n)) else "geschud"


def nabewerken(b):
    """Roep aan na het vullen van de bank en vóór b.schrijf()."""
    tel = [0]
    namen = 0
    for i, q in enumerate(b.vragen):
        voor = tel[0]
        b.vragen[i] = _hernoem(q, tel)
        namen += tel[0] > voor
    uit = {}
    for q in b.vragen:
        if q["soort"] in ("gf", "indeel"):
            uit.setdefault(_schud(q), []).append(q["id"])
    print("nabewerkt: %d keer een naam vervangen in %d vragen; volgorde geschud bij %d vragen" % (tel[0], namen, len(uit.get("geschud", []))))
    for reden, ids in sorted(uit.items()):
        if reden != "geschud":
            print("  volgorde niet veranderd (%s): %s" % (reden, ", ".join(ids)))
