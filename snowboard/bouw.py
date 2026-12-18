#!/usr/bin/env python3
"""Bouwt de vragensets voor de snowboardgame (snowboard/vragen/*.js en sets.js).

De vragen komen uit de bestaande vragen van de site, zodat er maar één vragenbank per onderdeel is:
  racer.html, boekje-2/racer.html en de Edu-Racer in economie/<map>/oefen.html (SETS), en de
  meerkeuzevragen uit economie/<map>/vragenbank.json (BANKEN).
De stellingen voor de Super G en de lawine (goed of fout) komen uit de goed-of-fout-vragen van de docent:
  de vragenbanken van economie (soort "gf") en de doe-boeken van geschiedenis (soort "jo").
Pas de bestanden in snowboard/vragen/ nooit met de hand aan.

    python3 -I snowboard/bouw.py     (na elke wijziging aan een van die vragenbanken)
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UIT = os.path.join(ROOT, "snowboard", "vragen")

# id, vak, titel, bronbestand, ingebed (spel staat als tekst in oefen.html), gecontroleerd door de docent
SETS = [
    ("g1", "Geschiedenis 3", "De industriële samenleving", "racer.html", False, True),
    ("g2", "Geschiedenis 3", "Sociale zekerheid en verzorgingsstaat", "boekje-2/racer.html", False, True),
    ("e2h1", "Economie 2 mavo", "H1 Wat heb je nodig?", "economie/j2h1/oefen.html", True, False),
    ("e2h2", "Economie 2 mavo", "H2 Jij en je geld", "economie/j2h2/oefen.html", True, False),
]

# Waar de stellingen (goed of fout) van een set vandaan komen: vragenbanken van economie of doe-boeken
# van geschiedenis (bestand, hoofdstuk zoals in de set).
STELLING_BRON = {
    "g1": [("doeboek", "data/doeboek-b1-h1.js", "H1"), ("doeboek", "data/doeboek-b1-h2.js", "H2"), ("doeboek", "data/doeboek-b1-h3.js", "H3")],
    "g2": [("doeboek", "boekje-2/data/doeboek-h%d.js" % i, "H%d" % i) for i in range(1, 5)],
    "e2h1": [("bank", "j2h1", None)],
    "e2h2": [("bank", "j2h2", None)],
}

# Sets uit de vragenbanken van economie (alleen de meerkeuzevragen). id, vak, titel, mappen.
# Eén map: de keuze "Vragen over" gaat per paragraaf. Meer mappen: per hoofdstuk (H5, H6, H7).
BANKEN = [
    ("e2h3", "Economie 2 mavo", "H3 Aan het werk", ["j2h3"]),
    ("e3h3", "Economie 3 mavo", "SE 3.13: H3 De bank en jouw geld", ["j3h3"]),
    ("e4se2", "Economie 4 mavo", "SE H5, H6 en H7: overheid en belasting", ["j4h5", "j4h6", "j3h7"]),
    ("e3vh2", "Economie 3 havo/vwo", "H2 De rol van geld", ["j3vh2"]),
]


def uit_bank(mappen):
    vragen = []
    for m in mappen:
        bank = json.load(open(os.path.join(ROOT, "economie", m, "vragenbank.json"), encoding="utf-8"))
        par = {o["id"]: o["par"] for o in bank["onderwerpen"]}
        for v in bank["vragen"]:
            if v.get("soort") != "mc" or v["v"] in WEG:
                continue
            o = v["o"]
            assert len(o) == 4 and 0 <= v["j"] < 4, v["id"]
            h = par[v["ond"]] if len(mappen) == 1 else "H%s" % bank["hoofdstuk"]
            vragen.append({"h": h, "n": int(v.get("s", 1)), "vraag": v["v"], "goed": o[v["j"]],
                           "fout": [x for k, x in enumerate(o) if k != v["j"]], "uitleg": v.get("u", "")})
    return vragen


# Een stelling die naar een dia, bron, tabel of verhaal verwijst, kun je in het spel niet beantwoorden.
VERWIJST = re.compile(r"\b(dia|dia's|bron|tabel|figuur|grafiek|hierboven|hieronder|plaatje|afbeelding|verhaal|tekst)\b", re.I)
MAX_STELLING = 120                                    # langer lees je niet tijdens het rijden
GF = re.compile(r"\s*(goed of fout\??|kies bij elke zin\.?)\s*", re.I)


def kop_van(v):
    """De vraag boven een rijtje stellingen, zonder "Goed of fout?". Leeg als er niets overblijft."""
    k = GF.sub(" ", v or "").strip(" .:")
    return k


def stellingen_bank(mappen):
    uit = []
    for m in mappen:
        bank = json.load(open(os.path.join(ROOT, "economie", m, "vragenbank.json"), encoding="utf-8"))
        par = {o["id"]: o["par"] for o in bank["onderwerpen"]}
        for v in bank["vragen"]:
            if v.get("soort") != "gf":
                continue
            h = par[v["ond"]] if len(mappen) == 1 else "H%s" % bank["hoofdstuk"]
            tekst = (v.get("tekst") or "").strip()
            if len(tekst) > 90 or VERWIJST.search(tekst):
                continue                                  # te veel om te lezen tijdens het rijden
            for d in v["delen"]:
                kop = " ".join(x for x in (tekst, kop_van(d.get("v", ""))) if x)
                if VERWIJST.search(kop):
                    continue
                for f in d["velden"]:
                    if f.get("opties") != ["Goed", "Fout"] or VERWIJST.search(f["label"]) or len(f["label"]) > MAX_STELLING:
                        continue
                    st = {"h": h, "t": f["label"].strip(), "goed": f["j"] == 0, "n": int(v.get("s", 1))}
                    if kop:
                        st["kop"] = kop
                    uit.append(st)
    return uit


def stellingen_doeboek(pad, h):
    t = open(os.path.join(ROOT, pad), encoding="utf-8").read()
    uit = []
    for m in re.finditer(r't:"jo"', t):
        begin = t.rfind("{n:", 0, m.start())
        eind = t.find("]]", m.end())
        blok = t[begin:eind + 2]
        if 'ch:["Goed","Fout"]' not in blok:
            continue                                      # andere keuzes (groepen, partijen): niet in het spel
        vm = re.search(r'v:"((?:[^"\\]|\\.)*)"', blok)
        kop = kop_van(json.loads('"%s"' % vm.group(1))) if vm else ""
        if VERWIJST.search(kop):
            continue
        items = blok[blok.find("items:[") + 7:] if "items:[" in blok else ""
        for zin, oordeel in re.findall(r'\["((?:[^"\\]|\\.)*)","(Goed|Fout)"\]', items):
            zin = json.loads('"%s"' % zin)
            if VERWIJST.search(zin) or len(zin) > MAX_STELLING:
                continue
            st = {"h": h, "t": zin, "goed": oordeel == "Goed"}
            if kop:
                st["kop"] = kop
            uit.append(st)
    return uit


REKENEN = re.compile(r"€|%|\d+[.,]\d")


def snel_te_lezen(lijst):
    """Tijdens het rijden: geen rekensommen en geen 3-sterrenvragen, als er daarna nog genoeg overblijft."""
    kort = [st for st in lijst if not REKENEN.search(st["t"] + " " + st.get("kop", "")) and st.get("n", 1) <= 2]
    return kort if len(kort) >= 12 else lijst


def stellingen_van(sid, mappen=None):
    if mappen:
        return snel_te_lezen(stellingen_bank(mappen))
    uit = []
    for soort, bron, h in STELLING_BRON.get(sid, []):
        uit += stellingen_bank([bron]) if soort == "bank" else stellingen_doeboek(bron, h)
    return snel_te_lezen(uit)


def spelbron(pad, ingebed):
    t = open(os.path.join(ROOT, pad), encoding="utf-8").read()
    if not ingebed:
        return t
    m = re.search(r'EDU_RACER_HTML=("(?:[^"\\]|\\.)*")', t)
    assert m, pad
    return json.loads(m.group(1))


def vragen_uit(src):
    i = src.index("\nconst VRAGEN = [") + len("\nconst VRAGEN = ")
    j = src.index("\n];", i) + 2
    blok = src[i:j]
    blok = re.sub(r"^\s*//.*$", "", blok, flags=re.M)                 # commentaarregels
    blok = re.sub(r'(?m)^(\s*)(\w+):', r'\1"\2":', blok)               # sleutels zonder aanhalingstekens
    blok = re.sub(r'([{,]\s*)(\w+):(?=\s*["\[{\d])', r'\1"\2":', blok)  # ook midden op een regel
    blok = re.sub(r",(\s*[}\]])", r"\1", blok)                        # komma aan het eind
    return json.loads(blok)


# Alleen foute antwoorden iets langer of korter gemaakt, zodat de vier antwoorden ongeveer even lang zijn.
ANDERS = {
    "Hoeveel zakgeld jij krijgt": "Hoeveel zakgeld jij thuis krijgt",
    "Welke wetten er komen": "Welke wetten er in het land komen",
    "Wat jij thuis gaat eten": "Wat jij thuis vanavond gaat eten",
    "Consumenten maken alles zelf": "Consumenten maken alle spullen zelf",
    "Je merkt er niets van": "Je merkt er thuis niets van",
    "Bedrag dat je per maand verdient": "Loon dat je per maand krijgt",
}
# Geen meerkeuze voor een formule (regel van de docent): deze vraag doet niet mee.
WEG = {"Hoe bereken je het rentebedrag per jaar?"}


def uit_racer(pad, ingebed):
    vragen = []
    for v in vragen_uit(spelbron(pad, ingebed)):
        if v["vraag"] in WEG:
            continue
        v["fout"] = [ANDERS.get(f, f) for f in v["fout"]]
        assert len(v["fout"]) == 3 and v["goed"], v["vraag"]
        vragen.append({"h": str(v.get("hoofdstuk", "")), "n": int(v.get("niveau", 1)), "vraag": v["vraag"],
                       "goed": v["goed"], "fout": v["fout"], "uitleg": v.get("uitleg", "")})
    return vragen


def main():
    os.makedirs(UIT, exist_ok=True)
    lijst = []
    alle = [(sid, vak, titel, pad, ok, lambda pad=pad, ing=ingebed: uit_racer(pad, ing), lambda sid=sid: stellingen_van(sid))
            for sid, vak, titel, pad, ingebed, ok in SETS]
    alle += [(sid, vak, titel, ", ".join("economie/%s/vragenbank.json" % m for m in mappen), False,
              lambda mappen=mappen: uit_bank(mappen), lambda mappen=mappen: stellingen_van("", mappen))
             for sid, vak, titel, mappen in BANKEN]
    for sid, vak, titel, pad, ok, maak, maakSt in alle:
        vragen, stellingen = maak(), maakSt()
        data = {"id": sid, "vak": vak, "titel": titel, "gecontroleerd": ok, "vragen": vragen}
        kop = "// GEBOUWD door snowboard/bouw.py uit %s. Niet met de hand aanpassen.\n" % pad
        regels = ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in vragen)
        stRegels = ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in stellingen)
        kopdata = {k: data[k] for k in ("id", "vak", "titel", "gecontroleerd")}
        open(os.path.join(UIT, sid + ".js"), "w", encoding="utf-8").write(
            kop + "window.SNOW_SET = " + json.dumps(kopdata, ensure_ascii=False) + ";\nwindow.SNOW_SET.vragen = [\n" + regels + "\n];\n"
            + "// goed of fout (Super G en lawine): de stellingen van de docent\nwindow.SNOW_SET.stellingen = [\n" + stRegels + "\n];\n")
        lijst.append({"id": sid, "vak": vak, "titel": titel, "aantal": len(vragen), "stellingen": len(stellingen), "gecontroleerd": ok})
        print("snowboard/vragen/%s.js: %d vragen, %d stellingen" % (sid, len(vragen), len(stellingen)))
    open(os.path.join(UIT, "sets.js"), "w", encoding="utf-8").write(
        "// GEBOUWD door snowboard/bouw.py. Niet met de hand aanpassen.\nwindow.SNOW_SETS = " + json.dumps(lijst, ensure_ascii=False, indent=1) + ";\n")


if __name__ == "__main__":
    main()
