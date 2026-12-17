#!/usr/bin/env python3
"""Bouwt de vragensets voor de snowboardgame (snowboard/vragen/*.js en sets.js).

De vragen komen uit de bestaande vragen van de site, zodat er maar één vragenbank per onderdeel is:
  racer.html, boekje-2/racer.html en de Edu-Racer in economie/<map>/oefen.html (SETS), en de
  meerkeuzevragen uit economie/<map>/vragenbank.json (BANKEN).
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
    alle = [(sid, vak, titel, pad, ok, lambda pad=pad, ing=ingebed: uit_racer(pad, ing)) for sid, vak, titel, pad, ingebed, ok in SETS]
    alle += [(sid, vak, titel, ", ".join("economie/%s/vragenbank.json" % m for m in mappen), False, lambda mappen=mappen: uit_bank(mappen))
             for sid, vak, titel, mappen in BANKEN]
    for sid, vak, titel, pad, ok, maak in alle:
        vragen = maak()
        data = {"id": sid, "vak": vak, "titel": titel, "gecontroleerd": ok, "vragen": vragen}
        kop = "// GEBOUWD door snowboard/bouw.py uit %s. Niet met de hand aanpassen.\n" % pad
        regels = ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in vragen)
        kopdata = {k: data[k] for k in ("id", "vak", "titel", "gecontroleerd")}
        open(os.path.join(UIT, sid + ".js"), "w", encoding="utf-8").write(
            kop + "window.SNOW_SET = " + json.dumps(kopdata, ensure_ascii=False) + ";\nwindow.SNOW_SET.vragen = [\n" + regels + "\n];\n")
        lijst.append({"id": sid, "vak": vak, "titel": titel, "aantal": len(vragen), "gecontroleerd": ok})
        print("snowboard/vragen/%s.js: %d vragen" % (sid, len(vragen)))
    open(os.path.join(UIT, "sets.js"), "w", encoding="utf-8").write(
        "// GEBOUWD door snowboard/bouw.py. Niet met de hand aanpassen.\nwindow.SNOW_SETS = " + json.dumps(lijst, ensure_ascii=False, indent=1) + ";\n")


if __name__ == "__main__":
    main()
