# Hulpjes om <map>/bron/toetsen.json leesbaar te schrijven (zie j4h5/bron/toetsen.py). Alleen standaardbibliotheek.
import json, os, random


def mc(seed, vragen):
    """vragen = [(vraag, [juist, fout, fout, fout], uitleg)]: schudt de opties (vast per toets) en zet j."""
    rnd, uit = random.Random(seed), []
    for v, o, u in vragen:
        assert len(o) == 4, v
        i = list(range(4)); rnd.shuffle(i)
        uit.append(dict(v=v, o=[o[k] for k in i], j=i.index(0), u=u))
    return uit


def num(ans, label, eenh="", tol=0.05, p=1):
    return dict(type="num", ans=[ans], p=p, eenh=eenh, tol=tol, label=label)


def keuze(label, opties, j, p=1):
    return dict(type="keuze", opties=opties, j=j, p=p, label=label)


def gf(label, goed):
    """Stelling: de leerling kiest Goed of Fout."""
    return keuze(label, ["Goed", "Fout"], 0 if goed else 1)


def open_(nr, vraag, label, model, punten):
    """punten = [tekst van elk scorepunt]; elk punt is 1 punt."""
    return dict(type="open", nr=nr, p=len(punten), label=label, model=model, g=[dict(t=t, p=1) for t in punten], v=vraag, h=[])


def deel(id_, v, velden, uitw):
    return dict(id=id_, v=v, velden=velden, uitw=uitw if isinstance(uitw, list) else [uitw])


def opgave(nr, titel, delen, tekst="", tabel=None):
    o = dict(nr=nr, titel=titel, tekst=tekst, p=sum(f["p"] for d in delen for f in d["velden"]), delen=delen)
    if tabel:
        o["tabel"] = tabel
    return o


def schrijf(pad, blokken, toetsen):
    """toetsen = {"t1": dict(n=1, t="oefentoets A", sub="Hoofdstuk 5", min=45, mc="mc_a", open=None, rek="rek_a")}"""
    vers = [dict(n=t["n"], min=t["min"], pts=len(blokken[t["mc"]]) + sum(o["p"] for o in blokken[t["rek"]])) for t in toetsen.values()]
    json.dump(dict(blokken=blokken, toetsen=toetsen, VERS=vers), open(os.path.join(os.path.dirname(os.path.abspath(pad)), "toetsen.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for v in vers:
        print("toets", v["n"], v["pts"], "punten,", v["min"], "minuten")


STER_NAAM = {1: "1-ster oefentoets · Basis", 2: "2-ster oefentoets · Toepassen", 3: "3-ster oefentoets · Uitdaging"}


def _qmin(q):
    """Zelfde schatting als qMin in de toets op maat (bouw-toets.py)."""
    if q["soort"] == "mc":
        return 1.5
    return sum(0.5 + sum((2 if f["type"] == "open" else 0.3 if f["type"] == "keuze" else 0.5) for f in d["velden"]) for d in q["delen"])


def sterren(pad, blokken, toetsen, wat):
    """Voegt de drie oefentoetsen uit bron/sterren.json toe (gemaakt door Bank.schrijf(..., sterren=...)).
    wat = "hoofdstuk 5": komt in de ondertitel. Geeft de onderwerpen van de bank terug (voor toetsen.json)."""
    bron = os.path.dirname(os.path.abspath(pad))
    S = json.load(open(os.path.join(bron, "sterren.json"), encoding="utf-8"))
    bank = json.load(open(os.path.join(bron, "..", "vragenbank.json"), encoding="utf-8"))
    n0 = max(t["n"] for t in toetsen.values())
    for s in (1, 2, 3):
        qs = S[str(s)]
        mcs, reks = [], []
        for q in qs:
            if q["soort"] == "mc":
                m = mc(100 + s * 31 + len(mcs), [(q["v"], q["o"], q["u"])])[0]
                m["ond"] = q["ond"]
                mcs.append(m)
            else:
                o = dict(nr=len(reks) + 1, titel=q["titel"], tekst=q.get("tekst", ""), p=q["p"], delen=q["delen"], ond=q["ond"])
                if q.get("tabel"):
                    o["tabel"] = q["tabel"]
                reks.append(o)
        blokken["mc_s%d" % s], blokken["rek_s%d" % s] = mcs, reks
        mn = max(20, min(70, int(-(-sum(_qmin(q) for q in qs) * 1.1 // 5) * 5)))
        toetsen["t%d" % (n0 + s)] = dict(n=n0 + s, t=STER_NAAM[s], sub="%d %s · alle onderwerpen van %s" % (s, "ster" if s == 1 else "sterren", wat),
                                         ster=s, min=mn, mc="mc_s%d" % s, open=None, rek="rek_s%d" % s)
    return {o["id"]: dict(t=o["t"], par=o["par"], tip=o["tip"]) for o in bank["onderwerpen"]}


def schrijf_met_onderwerpen(pad, blokken, toetsen, onderwerpen, eerst=None):
    """schrijf() en daarna de onderwerpen erbij. eerst = volgorde van de toetsen op het keuzescherm (bijvoorbeeld de sterren eerst)."""
    if eerst:
        toetsen = {k: toetsen[k] for k in eerst}
    schrijf(pad, blokken, toetsen)
    p = os.path.join(os.path.dirname(os.path.abspath(pad)), "toetsen.json")
    J = json.load(open(p, encoding="utf-8"))
    J["onderwerpen"] = onderwerpen
    json.dump(J, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
