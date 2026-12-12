#!/usr/bin/env python3
"""Bouwt boekje-2/racer.html: de Geschiedenis-Racer met de vragen van boekje 2.

Het spel zelf komt uit racer.html in de root (boekje 1). Dit script vervangt alleen
SPEL_INSTELLINGEN (spelId, ondertitel), VRAGEN en SORTEERSETS door de inhoud van
boekje-2/data-bron.py (BANK, CARDS, SORT). Pas boekje-2/racer.html nooit met de hand aan.

    python3 -I boekje-2/bouw-racer.py      (na elke wijziging aan racer.html of data-bron.py)
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ns = {}
exec(open(os.path.join(ROOT, "boekje-2", "data-bron.py"), encoding="utf-8").read(), ns)
BANK, CARDS, SORT = ns["BANK"], ns["CARDS"], ns["SORT"]

# Korte versies (1 tot 4 woorden) voor de minigames vallen, poorten en koppelen. Eigen woorden bij de begrippen uit CARDS.
KORT = {
 "Liefdadigheid": "Hulp uit giften", "Armenwet": "Kerk helpt de armen", "Sociale kwestie": "Ellende van arbeiders",
 "Nachtwakersstaat": "Alleen orde en veiligheid", "Vakbond": "Arbeiders staan samen sterk", "Algemeen kiesrecht": "Iedereen mag stemmen",
 "Beurskrach": "Aandelen niets meer waard", "Stempelen": "Dagelijkse controle van werklozen", "Werkverschaffing": "Werk voor werklozen",
 "Aanpassingspolitiek": "Lonen en uitgaven omlaag", "Plan van de Arbeid": "Overheid geeft geld uit",
 "Harmoniemodel": "Samen afspraken maken", "Geleide loonpolitiek": "Lonen bewust laag", "Marshallplan": "Amerikaans geld voor Europa",
 "WW": "Uitkering voor werklozen", "AOW": "Uitkering voor ouderen", "WAO": "Uitkering bij lange ziekte", "ABW": "Bijstand als laatste hulp",
 "Loongolf": "Lonen stijgen sterk", "Consumptiemaatschappij": "Veel luxe kopen",
 "Vergrijzing": "Steeds meer ouderen", "UWV": "Controleert aanvragen", "WIA": "Wat kun je nog wél?",
 "Participatiesamenleving": "Zelf en samen zorgen", "Flexwerker": "Geen vast contract",
}
GROEP = {"WW": "uitkering", "AOW": "uitkering", "WAO": "uitkering", "ABW": "uitkering", "WIA": "uitkering"}
namen = {c[1] for c in CARDS}
assert not (set(KORT) - namen), set(KORT) - namen

def q(s):  # het spel vraagt: geen " in teksten
    return s.replace('"', "'")

vragen = []
for i, b in enumerate(BANK):
    h, v, o, u = b[0], b[1], b[2], b[3]
    assert len(o) == 4, v
    situatie = bool(re.match(r"(Meneer|Mevrouw|Een |Vanaf|In de jaren)", v))
    vragen.append({"hoofdstuk": h, "niveau": 2 if situatie else 1, "vraag": q(v), "goed": q(o[0]), "fout": [q(x) for x in o[1:]], "uitleg": q(u)})

# begripsvragen: de omschrijving uit CARDS, met drie andere omschrijvingen van ongeveer dezelfde lengte als fout antwoord
kort_namen = list(KORT)
for n_i, c in enumerate(CARDS):
    h, naam, oms = c[0], c[1], c[2]
    if naam not in KORT:
        continue
    L = len(oms)
    andere = [x for x in CARDS if x[1] != naam and max(len(x[2]), L) <= 1.45 * min(len(x[2]), L)]
    andere.sort(key=lambda x: (x[0] != h, abs(len(x[2]) - L)))
    # liefst één langere erbij, zodat het goede antwoord niet steeds het langste is
    langer = [x for x in andere if len(x[2]) > L][:1]
    fout = (langer + [x for x in andere if x not in langer])[:3]
    assert len(fout) == 3, naam
    k_i = kort_namen.index(naam)
    kfout = [KORT[kort_namen[(k_i + d) % len(kort_namen)]] for d in (5, 11, 17)]
    kort = {"begrip": naam, "goed": KORT[naam], "fout": kfout}
    if naam in GROEP:
        kort["groep"] = GROEP[naam]
    vragen.append({"hoofdstuk": h, "niveau": 1, "vraag": "Wat betekent '%s'?" % naam, "goed": q(oms), "fout": [q(x[2]) for x in fout],
                   "uitleg": q("%s: %s" % (naam, oms)), "kort": kort})

SORT_H = ["H3", "H2", "H4", "H3"]
sets = []
for s_i, s in enumerate(SORT):
    kaartjes = [{"tekst": q(t[1]), "bak": "links", "uitleg": "Hoort bij: %s." % s["a"]} for t in s["A"]] + \
               [{"tekst": q(t[1]), "bak": "rechts", "uitleg": "Hoort bij: %s." % s["b"]} for t in s["B"]]
    sets.append({"hoofdstuk": SORT_H[s_i % len(SORT_H)], "links": s["a"], "rechts": s["b"], "kaartjes": kaartjes})

src = open(os.path.join(ROOT, "racer.html"), encoding="utf-8").read()

def vervang(tekst, start, nieuw):
    i = tekst.index("\n" + start) + 1   # aan het begin van een regel (de naam staat ook in de uitleg bovenin)
    j = tekst.index("\n];", i)
    return tekst[:i] + start + "\n" + nieuw + tekst[j:]

src = vervang(src, "const VRAGEN = [", ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in vragen))
src = vervang(src, "const SORTEERSETS = [", ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in sets))
for a, b in [('spelId: "gesch3-H1H4",', 'spelId: "gesch3-SZ",     '),
             ('ondertitel: "Geschiedenis 3 – De industriële samenleving",', 'ondertitel: "Geschiedenis 3 – Sociale zekerheid en verzorgingsstaat",'),
             ("<title>Geschiedenis-Racer · De industriële samenleving</title>", "<title>Geschiedenis-Racer · Sociale zekerheid en verzorgingsstaat</title>")]:
    assert src.count(a) == 1, a
    src = src.replace(a, b)
src = src.replace("<html lang=\"nl\">", "<!-- GEBOUWD door boekje-2/bouw-racer.py uit racer.html en boekje-2/data-bron.py. Niet met de hand aanpassen. -->\n<html lang=\"nl\">", 1)
open(os.path.join(ROOT, "boekje-2", "racer.html"), "w", encoding="utf-8").write(src)
print("boekje-2/racer.html: %d vragen (%d met korte versie), %d sorteersets" % (len(vragen), sum("kort" in v for v in vragen), len(sets)))
