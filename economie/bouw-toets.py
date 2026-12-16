# Bouwt economie/<naam>/toets.html (de digitale oefentoetsen, ?t=t1 t/m t4) uit de toets.html van de root (Geschiedenis)
# met de Economie-inhoud uit <naam>/bron/toetsen.json.
# Gebruik: python3 -I economie/bouw-toets.py se3   (vanuit de root van de repo)
# toetsen.json = blokken (meerkeuze, open vragen, rekenopgaven; een blok kan in meer toetsen zitten) + toetsen (welke blokken).
# Meerkeuze en rekenopgaven kijkt de pagina zelf na (met het nakijkblad van de docent); open vragen kijkt de AI van de Worker na
# (vak "economie"; antwoordmodel en puntenverdeling gaan mee in de aanvraag, de Worker hoeft niet te veranderen).
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ECO = os.path.join(ROOT, "economie")

CONFIG = {
    "se3": dict(
        titel="Oefen-SE · Economie jaar 4 mavo · H1 en H2",
        key="gs-eco-se3-toets-v1",          # localStorage-sleutel (de Geschiedenis-toets gebruikt gv-toets-v1; zelfde domein)
        bron="se3/bron",
        data="se3/bron/data.json",           # VERS: n, min, pts moeten kloppen met toetsen.json
        lab="../h.html?p=jaar-4%2Fse-h1-h2-h8#oefenen", opg="Opgave", rek="Opgaven", terug=("../h.html?p=jaar-4%2Fse-h1-h2-h8", "Terug naar het SE"),
        # toets op maat (30 nov 2026, uit de oude leeromgeving): de leerling kiest onderwerpen, de Worker maakt de vragen uit de lesstof.
        # onderwerpen = [paragraaf, titel, nummer van het onderwerp in de Worker]; vak = de naam waaronder de Worker de lesstof kent.
        # eigen oefen-SE (1 dec 2026): de persoonlijke oefenvragen in economie/herkansing; code invullen of eerder geopende link
        persoonlijk=dict(map="../herkansing/", key="eco-mijn-oefen-se-v1", pre="eco-herkansing-h1h2-v1-"),
        maat=dict(vak="eco4", key="gs-eco-se3-maat-v1", onderwerpen=[
            ["1.1", "1.1 Soorten inkomen", 0],
            ["1.1", "1.1 Bestedingen, doelgroepen en marketing", 1],
            ["1.1", "1.1 Duurzaam consumeren en maatschappelijke kosten", 2],
            ["1.2", "1.2 Netto-inkomen, loonstijging en reëel inkomen", 3],
            ["1.2", "1.2 Inkomensverschillen, modaal inkomen en sociaal minimum", 4],
            ["1.2", "1.2 Nationaal inkomen en de Lorenzcurve", 5],
            ["1.3", "1.3 Welvaart en welzijn", 6],
            ["1.3", "1.3 Schaarste, behoeften en keuzes", 7],
            ["1.3", "1.3 Indexcijfers", 8],
            ["1.4", "1.4 Inflatie, deflatie en koopkracht", 9],
            ["1.4", "1.4 Loon-prijsspiraal en prijscompensatie", 10],
            ["1.4", "1.4 CPI en het CBS", 11],
            ["2.1", "2.1 Uitgaven indelen en reserveren", 12],
            ["2.1", "2.1 Budgetteren en een begroting maken", 13],
            ["2.1", "2.1 Omrekenen en de invloed van je uitgaven", 14],
            ["2.2", "2.2 Sparen, spaarmotieven en rente", 15],
            ["2.2", "2.2 Enkelvoudige en samengestelde rente", 16],
            ["2.2", "2.2 Beleggen: risico en rendement", 17],
            ["2.3", "2.3 Waarom mensen lenen", 18],
            ["2.3", "2.3 Kredietvormen", 19],
            ["2.3", "2.3 Kredietkosten berekenen", 20],
            ["2.4", "2.4 Geldfuncties en betalen", 21],
            ["2.4", "2.4 Rente: vraag en aanbod van geld", 22],
            ["2.4", "2.4 Banken en de ECB", 23],
        ]),
    ),
    # jaar 2 mavo H1: de twee Word-oefentoetsen (versie A en B, 40 minuten) met de antwoordenbladen van de docent; 15 meerkeuze + 8 opgaven
    "j2h1": dict(
        titel="Online oefentoets · Economie jaar 2 mavo · hoofdstuk 1",
        key="eco-j2h1-toets-v1",
        bron="j2h1/bron",
        data="j2h1/bron/toetsen.json",       # VERS staat in hetzelfde bestand
        lab="oefen.html#lab", opg="Opgave", rek="Opgaven", terug=("oefen.html#toets", "Terug naar de oefenomgeving"),
    ),
    # jaar 2 mavo H2: de drie Word-oefentoetsen (1-, 2- en 3-ster) met de nakijkbladen van de docent; geen meerkeuze, alles als opgaven
    "j2h2": dict(
        titel="Online oefentoets · Economie jaar 2 mavo · hoofdstuk 2",
        key="eco-j2h2-toets-v1",
        bron="j2h2/bron",
        data="j2h2/bron/toetsen.json",       # VERS staat in hetzelfde bestand
        lab="oefen.html#lab", opg="Vraag", terug=("oefen.html#toets", "Terug naar de oefenomgeving"),
    ),
    # 3 vwo H2: één oefentoets, gemaakt uit de wisbordvragen en rekenvoorbeelden van de PowerPoints van de docent (2026-11-13)
    "j3vh2": dict(
        titel="Online oefentoets · Economie 3 vwo · hoofdstuk 2",
        key="eco-j3vh2-toets-v1",
        bron="j3vh2/bron",
        data="j3vh2/bron/toetsen.json",
        lab="oefen.html#lab", opg="Opgave", rek="Opgaven", terug=("oefen.html#toets", "Terug naar de oefenomgeving"),
    ),
}
# jaar 4 mavo en 3 mavo H7 (18 nov 2026): nieuw geschreven oefentoetsen, zelfde soort vragen als de toetsen van de docent maar andere situaties
for _m, _t in [("j4h1", "jaar 4 mavo · hoofdstuk 1"), ("j4h2", "jaar 4 mavo · hoofdstuk 2"), ("j4h3", "jaar 4 mavo · hoofdstuk 3"), ("j4h4", "jaar 4 mavo · hoofdstuk 4"),
               ("j4h5", "jaar 4 mavo · hoofdstuk 5"), ("j4h6", "jaar 4 mavo · hoofdstuk 6"), ("j4h7", "jaar 4 mavo · hoofdstuk 7"), ("j4h8", "jaar 4 mavo · hoofdstuk 8"),
               ("j3h7", "jaar 3 mavo · hoofdstuk 7"), ("j3h1", "jaar 3 mavo · hoofdstuk 1"), ("j3h2", "jaar 3 mavo · hoofdstuk 2"), ("j3h3", "jaar 3 mavo · hoofdstuk 3"), ("j3h4", "jaar 3 mavo · hoofdstuk 4"),
               ("j3h5", "jaar 3 mavo · hoofdstuk 5"), ("j3h6", "jaar 3 mavo · hoofdstuk 6"), ("j3h8", "jaar 3 mavo · hoofdstuk 8")]:
    CONFIG[_m] = dict(titel="Online oefentoets · Economie " + _t, key="eco-%s-toets-v1" % _m, bron=_m + "/bron", data=_m + "/bron/toetsen.json",
                      lab="oefen.html#lab", opg="Opgave", rek="Opgaven", terug=("oefen.html#toets", "Terug naar de oefenomgeving"))
# jaar 2 mavo H3 t/m H6 (18 nov 2026): nieuw geschreven oefentoetsen bij de lesapps en PowerPoints van de docent
for _n in (3, 4, 5, 6):
    CONFIG["j2h%d" % _n] = dict(titel="Online oefentoets · Economie jaar 2 mavo · hoofdstuk %d" % _n, key="eco-j2h%d-toets-v1" % _n, bron="j2h%d/bron" % _n, data="j2h%d/bron/toetsen.json" % _n,
                                lab="oefen.html#lab", opg="Opgave", rek="Opgaven", terug=("oefen.html#toets", "Terug naar de oefenomgeving"))
# SE 3.13 (H3 jaar 3 mavo, 12 dec 2026): onder de kant-en-klare oefentoetsen een toets op maat uit de vragenbank j3h3/vragenbank.json
CONFIG["j3h3"]["img"] = "../img/foto/j3h3/toets"
CONFIG["j3h3"]["bank"] = dict(maps=["j3h3"], terug2=("../h.html?p=jaar-3%2Fmavo%2Fse-3-13-h3#oefenen", "Terug naar SE 3.13"), koppel={
    "geld": ["ruil", "functies", "soorten"], "saldo": ["saldo", "terug"], "sparen": ["motief", "spaarvorm", "rentehoogte"], "rente": ["enkel", "samen", "inflatie"],
    "lenen": ["lenen", "kosten", "kredpct", "vormen", "hypo"], "bank": ["bank", "verdient", "beleggen", "afweging", "aandeel", "aandpct", "valuta", "provisie"]})
# proefwerkweek jaar 2 mavo (16 dec 2026): drie oefentoetsen rekenen (bron/toetsen.py kiest uit de vragenbanken) en een toets op maat over H1 t/m H6
_PW = "../h.html?p=jaar-2%2Fmavo%2Fproefwerkweek-rekenvaardigheden-eindtoets"
CONFIG["j2pw"] = dict(titel="Oefentoetsen rekenen · Economie jaar 2 mavo · proefwerkweek", key="eco-j2pw-toets-v1", bron="j2pw/bron", data="j2pw/bron/toetsen.json",
                      lab=_PW + "#oefenen", opg="Opgave", rek="Opgaven", terug=(_PW, "Terug naar de proefwerkweek"),
                      bank=dict(maps=["j2h1", "j2h2", "j2h3", "j2h4", "j2h5", "j2h6"]))
# oefen-SE's van 4 mavo: één toets over alle hoofdstukken van het SE (se56 = H5 + H6 + H7 van 3 mavo)
CONFIG["se56"] = dict(titel="Oefen-SE · Economie jaar 4 mavo · H5, H6 en H7", key="eco-se56-toets-v1", bron="se56/bron", data="se56/bron/toetsen.json",
                      lab="../h.html?p=jaar-4%2Fse-h5-en-h6#oefenen", opg="Opgave", rek="Opgaven", terug=("../h.html?p=jaar-4%2Fse-h5-en-h6", "Terug naar het SE"))
# SE H5, H6 en H7 van 4 mavo (12 dec 2026, H7 erbij op 15 dec): toets op maat uit de vragenbanken van beide hoofdstukken; per hoofdstuk ook een toets op maat met alleen die bank.
# De SE-pagina linkt met ?van=se (terugknop naar het SE) en #maat&soort=rek|theorie&s=2&n=1 (de starttoets: alle onderwerpen van één soort, 1 vraag per onderwerp).
CONFIG["se56"]["img"] = "../img/foto/j4h5/se-overheid-belasting"
# 15 dec 2026: H7 uit het boek van 3 mavo (j3h7) hoort ook bij dit SE (Joost); de SE heet nu "SE H5, H6 en H7".
CONFIG["se56"]["bank"] = dict(maps=["j4h5", "j4h6", "j3h7"], terug2=("../h.html?p=jaar-4%2Fse-h5-en-h6#oefenen", "Terug naar het SE"))
for _m in ("j4h5", "j4h6", "j3h7"):
    CONFIG[_m]["bank"] = dict(maps=[_m], terug2=("../h.html?p=jaar-4%2Fse-h5-en-h6#oefenen", "Terug naar het SE"))
CONFIG["j4h5"]["img"] = "../img/foto/j4h5/overheid"
CONFIG["j4h6"]["img"] = "../img/foto/j4h6/belasting"
CONFIG["j4h4"]["img"] = "../img/foto/j4h4/werk"
CONFIG["j4h3"]["img"] = "../img/foto/j4h3/winst"
CONFIG["j4h7"]["img"] = "../img/foto/j4h7/handel"
CONFIG["j4h8"]["img"] = "../img/foto/j4h8/welvaart"
CONFIG["j4h1"]["img"] = "../img/foto/j4h1/inkomen"
CONFIG["j4h2"]["img"] = "../img/foto/j4h2/geld"
CONFIG["j3h4"]["img"] = "../img/foto/j3h4/verzekeren"
CONFIG["j3h5"]["img"] = "../img/foto/j3h5/werk"
CONFIG["j3h6"]["img"] = "../img/foto/j3h6/productie"
CONFIG["j3h7"]["img"] = "../img/foto/j3h7/bestuur"
CONFIG["j3h8"]["img"] = "../img/foto/j3h8/grens"
CONFIG["j2h3"]["img"] = "../img/foto/j2h3/werk"
CONFIG["j2h4"]["img"] = "../img/foto/j2h4/maken"
CONFIG["j2h5"]["img"] = "../img/foto/j2h5/markt"
CONFIG["j2h6"]["img"] = "../img/foto/j2h6/bestuur"
CONFIG["j3h1"]["img"] = "../img/foto/j3h1/welvaart"
CONFIG["j3h2"]["img"] = "../img/foto/j3h2/consument"
CONFIG["j2h1"]["img"] = "../img/foto/j2h1/markt"
# se13 (oefen-SE jaar 3 mavo H1 en H3) is op 11 dec 2026 vervallen; se13/toets.html is een doorverwijzing. De sleutel eco-se13-toets-v1 niet opnieuw gebruiken.
CONFIG["j3se56"] = dict(titel="Oefen-SE · Economie jaar 3 mavo · H5 en H6", key="eco-j3se56-toets-v1", bron="j3se56/bron", data="j3se56/bron/toetsen.json",
                      lab="../h.html?p=jaar-3%2Fmavo%2Fse-3-h5-h6#oefenen", opg="Opgave", rek="Opgaven", terug=("../h.html?p=jaar-3%2Fmavo%2Fse-3-h5-h6", "Terug naar het SE"))
CONFIG["j3se78"] = dict(titel="Oefen-SE · Economie jaar 3 mavo · H7 en H8", key="eco-j3se78-toets-v1", bron="j3se78/bron", data="j3se78/bron/toetsen.json",
                      lab="../h.html?p=jaar-3%2Fmavo%2Fse4-h7-h8#oefenen", opg="Opgave", rek="Opgaven", terug=("../h.html?p=jaar-3%2Fmavo%2Fse4-h7-h8", "Terug naar het SE"))
# SE 3.21 van 3 mavo (H5 + H6, 15 dec 2026): toets op maat uit de vragenbanken van beide hoofdstukken; per hoofdstuk ook een toets op maat met alleen die bank (zoals SE 2 van 4 mavo).
CONFIG["j3se56"]["bank"] = dict(maps=["j3h5", "j3h6"], terug2=("../h.html?p=jaar-3%2Fmavo%2Fse-3-h5-h6#oefenen", "Terug naar SE 3.21"))
for _m in ("j3h5", "j3h6"):
    CONFIG[_m]["bank"] = dict(maps=[_m], terug2=("../h.html?p=jaar-3%2Fmavo%2Fse-3-h5-h6#oefenen", "Terug naar SE 3.21"))
# SE 3.22 (15 dec 2026): toets op maat uit de vragenbank van 3 mavo H8; de vragenbanken van 4 mavo H7 en H8 volgen.
CONFIG["j3h8"]["bank"] = dict(maps=["j3h8"], terug2=("../h.html?p=jaar-3%2Fmavo%2Fse4-h7-h8#oefenen", "Terug naar SE 3.22"))
CONFIG["se34"] = dict(titel="Oefen-SE · Economie jaar 4 mavo · H3 en H4", key="eco-se34-toets-v1", bron="se34/bron", data="se34/bron/toetsen.json",
                      lab="../h.html?p=jaar-4%2Fse4#oefenen", opg="Opgave", rek="Opgaven", terug=("../h.html?p=jaar-4%2Fse4", "Terug naar het SE"))

# Oefen-SE H3 en H4 van 4 mavo (15 dec 2026): toets op maat uit de vragenbanken van beide hoofdstukken
CONFIG["se34"]["bank"] = dict(maps=["j4h3", "j4h4"], terug2=("../h.html?p=jaar-4%2Fse4#oefenen", "Terug naar het SE"))
# SE 3.22 van 3 mavo (4 mavo H7 en H8, 3 mavo H8; 15 dec 2026): onder het oefen-SE een toets op maat uit de drie vragenbanken
CONFIG["j3se78"]["bank"] = dict(maps=["j4h7", "j4h8", "j3h8"], terug2=("../h.html?p=jaar-3%2Fmavo%2Fse4-h7-h8#oefenen", "Terug naar het SE"))
# 2 mavo H2 (15 dec 2026): de zes Word-oefentoetsen hebben grove onderwerpen; koppel ze aan de fijne onderwerpen van de vragenbank
CONFIG["j2h2"]["bank"] = dict(maps=["j2h2"], koppel={"inkomen": ["finkomen", "fuitgaven"], "begroting": ["fbegroting", "fomreken"], "procent": ["fpct"],
    "sparen": ["ffunctie", "fsparen", "frente"], "lenen": ["flenen", "flening"], "verzekeren": ["fverzek", "fsoort", "fbegrip", "fschade"]})
# 15 dec 2026: elk hoofdstuk met een vragenbank krijgt de toets op maat (zonder koppeling: de sterrentoetsen gebruiken de onderwerpen van de bank zelf)
for _m in CONFIG:
    if "bank" not in CONFIG[_m] and os.path.exists(os.path.join(ECO, _m, "vragenbank.json")):
        CONFIG[_m]["bank"] = dict(maps=[_m])

if len(sys.argv) != 2 or sys.argv[1] not in CONFIG:
    sys.exit("Gebruik: python3 -I economie/bouw-toets.py <" + "|".join(CONFIG) + ">")
name = sys.argv[1]
C = CONFIG[name]
OUT = os.path.join(ECO, name)

s = open(os.path.join(ROOT, "toets.html"), encoding="utf-8").read()
J = json.load(open(os.path.join(ECO, C["bron"], "toetsen.json"), encoding="utf-8"))
VERS = json.load(open(os.path.join(ECO, C["data"]), encoding="utf-8"))["VERS"]
B, T = J["blokken"], J["toetsen"]


def rep(s, old, new, n=1):
    assert s.count(old) == n, (s.count(old), old[:90])
    return s.replace(old, new)


# ---------- controle van de inhoud ----------
def fields(o):
    return [f for d in o["delen"] for f in d["velden"]]


for k, t in T.items():
    v = [x for x in VERS if x["n"] == t["n"]][0]
    pts = len(B[t["mc"]]) + sum(o["p"] for o in (B[t["open"]] if t["open"] else [])) + sum(o["p"] for o in B[t["rek"]])
    assert (v["min"], v["pts"]) == (t["min"], pts), (k, v["min"], v["pts"], t["min"], pts)
blok = lambda pre: [o for k, v in B.items() if k.startswith(pre) for o in v]
for o in blok("rek"):
    assert o["p"] == sum(f["p"] for f in fields(o)), o["nr"]
    for f in fields(o):
        assert f["type"] in ("num", "keuze", "open")
        if f["type"] == "open":
            assert sum(g["p"] for g in f["g"]) == f["p"]
for o in blok("rek"):
    for d in o["delen"]:
        k = d.get("ond") or o.get("ond")
        assert not k or k in J.get("onderwerpen", {}), (o["nr"], k)
for o in blok("open"):
    assert sum(g["p"] for g in o["g"]) == o["p"], o["nr"]
for q in blok("mc"):
    assert len(q["o"]) == 4 and 0 <= q["j"] < 4

# meerkeuzeregels van de docent (tools/vragencheck.py): alleen waarschuwen, de inhoud blijft zoals de docent hem schreef
VCP = os.path.join(ROOT, "tools", "vragencheck.py")
vc = {"__name__": "vragencheck", "__file__": VCP}
exec(open(VCP, encoding="utf-8").read(), vc)
for blk in [k for k in B if k.startswith("mc") and B[k]]:
    langste = 0
    for i, q in enumerate(B[blk]):
        probs, lang = vc["check_q"](q["o"], q["j"])
        langste += lang
        for p in probs:
            print("WAARSCHUWING vragencheck %s vraag %d: %s" % (blk, i + 1, p))
    share = langste / len(B[blk])
    print("vragencheck %s: juiste antwoord is in %.0f%% van de vragen het langste (max %.0f%%)%s" % (
        blk, share * 100, vc["LANGSTE_DREMPEL"] * 100, "  <-- WAARSCHUWING" if share > vc["LANGSTE_DREMPEL"] else ""))

# ---------- data in de pagina: blokken eenmaal, toetsen verwijzen ernaar ----------
toetsjs = ",".join('"%s":{"t":%s,"th":"%s","rk":"%s","sub":%s,"min":%d,"mc":B.%s,"open":%s,"rek":B.%s}' % (
    k, json.dumps(t.get("t", "Oefentoets %d" % t["n"]), ensure_ascii=False), t.get("th", ""), t.get("rk", ""), json.dumps(t.get("sub", ""), ensure_ascii=False),
    t["min"], t["mc"], ("B." + t["open"]) if t["open"] else "[]", t["rek"]) for k, t in T.items())
data = "var OPG=%s,LAB=%s,REK=%s,ONDW=%s;\n" % (json.dumps(C["opg"]), json.dumps(C["lab"]), json.dumps(C.get("rek", "Rekenen")), json.dumps(J.get("onderwerpen", {}), ensure_ascii=False)) + "var B=" + json.dumps(B, ensure_ascii=False, separators=(",", ":")) + ";\nwindow.TOETSEN={" + toetsjs + "};"
assert "</script" not in data

s = rep(s, "<title>Online oefentoets · Geschiedenis</title>", "<title>%s</title>" % C["titel"])
s = rep(s, '<script src="data/toetsen.js"></script>', "<script>\n" + data + "\n</script>")
s = rep(s, '<script src="ai.js"></script>', '<script src="../../ai.js"></script>')
s = rep(s, '<script src="nakijker.js"></script>', '<script src="../../nakijker.js"></script>')
s = rep(s, 'var KEY="gv-toets-v1"', 'var KEY="%s"' % C["key"])
s = rep(s, '<a class="muted" href="app.html#toets">← Terug naar de leeromgeving</a>', '<a class="muted" href="%s">← %s</a>' % C["terug"])

CSS = r"""
.rk{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.rk .rl{font-weight:600;margin-bottom:8px}
.ans{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}
input.num{width:9.5em;max-width:100%;min-height:44px;border:2px solid var(--line);border-radius:12px;padding:8px 12px;font:16px Inter,sans-serif;background:var(--card);color:var(--ink);transition:border-color .16s}
input.num:focus{border-color:var(--teal);outline:none}
.stepper button.w{padding:0 16px}textarea.s{min-height:76px}
.rr{padding:8px 10px;border-radius:10px;margin:6px 0;border:1.5px solid var(--line)}.rr.ok{border-color:var(--ok);background:var(--ok-soft)}.rr.bad{border-color:var(--bad);background:var(--bad-soft)}
.bron th{border:1px solid var(--line);padding:5px 10px;text-align:left;background:color-mix(in srgb,var(--line) 40%,transparent)}
.bron .t{margin-bottom:6px}
.bron{overflow-x:auto}
@media(max-width:520px){.bron table{font-size:13px}.bron td,.bron th{padding:4px 5px;hyphens:auto}}
.ovz{margin-top:16px}.ovz h2{margin:4px 0 6px}.ovrows{display:grid;gap:12px;margin:14px 0 4px}
.ovr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center}
.ovr .ovt b{display:block}.ovr .ovt span{font-size:13px}.ovr .ovn{font-size:14px;font-weight:600;text-align:right;white-space:nowrap}
.ovbar{grid-column:1/-1;height:10px;border-radius:99px;background:color-mix(in srgb,var(--line) 70%,transparent);overflow:hidden}
.ovbar i{display:block;height:100%;border-radius:99px;transform-origin:left;transition:transform .6s cubic-bezier(.2,.7,.2,1);background:var(--bad)}
.ovr.s1 .ovbar i{background:#d39b2a}.ovr.s2 .ovbar i{background:var(--ok)}
.ovr .lab{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12.5px;margin-left:6px;background:var(--bad-soft)}.ovr.s1 .lab{background:color-mix(in srgb,#d39b2a 22%,transparent)}.ovr.s2 .lab{background:var(--ok-soft)}
.ovlist{margin:8px 0 0;padding-left:20px}.ovlist li{margin:6px 0}
.ovz h3{font-size:19px;margin:18px 0 4px}
.send{margin-top:18px;padding:16px;border:1.5px dashed var(--line);border-radius:16px}
.send .rowf{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}.send .rowf label{display:flex;flex-direction:column;gap:4px;font-size:13.5px;color:var(--muted);flex:1 1 160px}
.send input{min-height:44px;border:2px solid var(--line);border-radius:12px;padding:8px 12px;font:16px Inter,sans-serif;background:var(--card);color:var(--ink)}
.send input:focus{border-color:var(--teal);outline:none}#sendmsg{margin:10px 0 0;font-size:14px}
@media(prefers-reduced-motion:reduce){.ovbar i{transition:none}}
</style>"""
s = rep(s, "</style>", CSS.lstrip("\n"))

# ---------- toetsen klaarzetten: alle open vragen (ook die in een rekenopgave) in D[k].ao ----------
s = rep(s, "Object.keys(D).forEach(mcWarn);", r"""Object.keys(D).forEach(mcWarn);
Object.keys(D).forEach(function(k){var d=D[k];d.ao=d.open.slice();d.rek.forEach(function(r){r.delen.forEach(function(dl){dl.velden.forEach(function(f){if(f.type==="open")d.ao.push(f);});});});});""")
s = rep(s, 'var n=document.getElementById("gm");', 'ovzFill();var n=document.getElementById("gm");')
s = rep(s, "function maxPts(k){return D[k].mc.length+D[k].open.reduce(function(a,o){return a+o.p;},0);}",
        "function maxPts(k){return D[k].mc.length+D[k].open.reduce(function(a,o){return a+o.p;},0)+D[k].rek.reduce(function(a,r){return a+r.p;},0);}")

# ---------- keuzescherm ----------
s = rep(s, "Aan het einde kijkt de meerkeuze zichzelf na en kijk je de open vragen na met het nakijkblad. Je antwoorden blijven op dit apparaat bewaard.",
        "Aan het einde kijken de meerkeuze en de rekenopgaven zichzelf na, met het nakijkblad van je docent. De open vragen kijkt de AI na. Je antwoorden blijven op dit apparaat bewaard.")
s = rep(s, """sub=maxPts(k)+" punten · "+D[k].min+" minuten · "+D[k].mc.length+" meerkeuze + "+D[k].open.length+" open";""",
        """sub=maxPts(k)+" punten · "+D[k].min+" minuten · "+(D[k].sub?D[k].rek.length+" vragen · "+D[k].sub:D[k].mc.length+" meerkeuze"+(D[k].open.length?" + "+D[k].open.length+" open":"")+" + "+D[k].rek.length+" rekenopgaven · theorie "+D[k].th.toLowerCase()+", rekenen "+D[k].rk.toLowerCase());""")

# ---------- state, tellen ----------
s = rep(s, "st[k]={mc:{},open:{},self:{},perm:", "st[k]={mc:{},open:{},rek:{},calc:{},self:{},perm:")
s = rep(s, "D[cur].open.forEach(function(o){if(!(a.open[o.nr]||\"\").trim())n++;});return n;}",
        "D[cur].ao.forEach(function(o){if(!(a.open[o.nr]||\"\").trim())n++;});rekFields(cur).forEach(function(x){var v=((a.rek||{})[x[0]]||[])[x[1]];if(v==null||v===\"\")n++;});return n;}")
s = rep(s, "function total(){return D[cur].mc.length+D[cur].open.length;}", "function total(){return D[cur].mc.length+D[cur].ao.length+rekFields(cur).length;}")

# ---------- klikken en typen: keuzeknoppen en invulvelden van het rekenen, berekeningsstappen ----------
s = rep(s, """  var s=e.target.closest("[data-pt]");if(s){""", r"""  var rk=e.target.closest("[data-rk]");if(rk){var r1=st[cur].rek=st[cur].rek||{},ar=r1[rk.dataset.rk]=r1[rk.dataset.rk]||[];ar[+rk.dataset.f]=+rk.dataset.v;save();
    rk.parentNode.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===rk?"true":"false");});prog();return;}
  var xk=e.target.closest("[data-xk]");if(xk){st[cur].self["x"+xk.dataset.xk]=+xk.dataset.xp;save();
    xk.parentNode.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===xk?"true":"false");});score();return;}
  var s=e.target.closest("[data-pt]");if(s){""")
s = rep(s, """app.addEventListener("input",function(e){var t=e.target.closest("textarea[data-o]");""", r"""app.addEventListener("input",function(e){
  var ri=e.target.closest("input[data-r]");if(ri){var r1=st[cur].rek=st[cur].rek||{},ar=r1[ri.dataset.r]=r1[ri.dataset.r]||[];ar[+ri.dataset.f]=ri.value;save();prog();return;}
  var tc=e.target.closest("textarea[data-c]");if(tc){st[cur].calc=st[cur].calc||{};st[cur].calc[tc.dataset.c]=tc.value;save();return;}
  var t=e.target.closest("textarea[data-o]");""")
s = rep(s, "var o2=D[cur].open.filter(", "var o2=D[cur].ao.filter(")

# ---------- toets maken: Deel A meerkeuze, Deel B open vragen (alleen als die er zijn), Deel B/C rekenen ----------
EXAM = r"""/* ---------- rekenen ---------- */
function escA(s){return esc(s).replace(/"/g,"&quot;");}
function nl(x,dec){return x.toLocaleString("nl-NL",{minimumFractionDigits:dec,maximumFractionDigits:dec});}
/* Nederlands getal uit tekst: 1.892,55 | 1892.55 | € 13,33% | -0,22 ; bij meer getallen telt het laatste (het antwoord achter een =) */
function parseNL(s,klein){var t=String(s).match(/(?:[-−–]\s*)?\d[\d.]*(?:,\d+)?/g);if(!t)return NaN;t=t[t.length-1].replace(/\.+$/,"");var neg=/^[-−–]/.test(t);t=t.replace(/^[-−–]\s*/,"");
  if(t.indexOf(",")>-1)t=t.replace(/\./g,"").replace(",",".");else if(!klein&&/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,"");
  var x=parseFloat(t);return neg?-x:x;}
function fieldOk(f,v){if(v==null||v==="")return false;if(f.type==="keuze")return v===f.j;
  var x=parseNL(v,Math.max.apply(null,f.ans)<1000);if(isNaN(x))return false;if(f.abs)x=Math.abs(x);
  return f.ans.some(function(a){return Math.abs(x-a)<=(f.tol||0.005)+1e-9;});}
function dp(dl){return dl.velden.reduce(function(a,f){return a+f.p;},0);}
function rekFields(k){var a=[];D[k].rek.forEach(function(r){r.delen.forEach(function(dl){dl.velden.forEach(function(f,i){if(f.type!=="open")a.push([r.nr+dl.id,i,f]);});});});return a;}
/* punten van een deelvraag: goede velden + (als een rekenantwoord fout is) punten voor de berekening die de leerling zichzelf geeft, nooit het volle aantal */
function deelPts(r,dl){var a=((st[cur].rek||{})[r.nr+dl.id])||[],p=0,w=0;
  dl.velden.forEach(function(f,i){if(f.type==="open")return;if(fieldOk(f,a[i]))p+=f.p;else if(f.type==="num")w+=f.p;});
  var max=r.kalc===false?0:Math.max(w-1,0),ex=Math.min(max,+st[cur].self["x"+r.nr+dl.id]||0);return {p:p,ex:ex,max:max,ok:a};}
function rekScore(){var s=0;D[cur].rek.forEach(function(r){r.delen.forEach(function(dl){var q=deelPts(r,dl);s+=q.p+q.ex;});});return s;}
/* een tabel kan bij de hele opgave horen (r.tabel) of bij één deelvraag (dl.tabel, staat dan boven die deelvraag) */
function rtbl(r){return '<table>'+r.map(function(c,i){return '<tr>'+c.map(function(x){return i?'<td>'+esc(x)+'</td>':'<th scope="col">'+esc(x)+'</th>';}).join("")+'</tr>';}).join("")+'</table>';}
function rekBron(r){return r.tekst||r.tabel?'<div class="bron">'+(r.tekst?'<div class="t">'+esc(r.tekst)+'</div>':"")+(r.tabel?rtbl(r.tabel):"")+'</div>':"";}
function fieldEx(r,dl,f,i){var key=r.nr+dl.id,v=((st[cur].rek||{})[key]||[])[i],lab=OPG+" "+r.nr+" "+dl.id;
  if(f.type==="open")return '<label class="muted" style="font-size:13.5px" for="to-'+f.nr+'">'+esc(f.label)+'</label><textarea class="s" id="to-'+f.nr+'" data-o="'+f.nr+'" placeholder="'+escA(f.ph||"Typ hier je antwoord")+'">'+esc(st[cur].open[f.nr]||"")+'</textarea>';
  if(f.type==="keuze")return '<div class="stepper'+(f.label?' kz':'')+'" role="group" aria-label="'+escA(f.label||lab)+'">'+(f.label?'<span class="muted">'+esc(f.label)+(/[.?!]$/.test(f.label)?'':':')+'</span>':"")+f.opties.map(function(o,j){return '<button class="w" data-rk="'+key+'" data-f="'+i+'" data-v="'+j+'" aria-pressed="'+(v===j)+'">'+esc(o)+'</button>';}).join("")+'</div>';
  var pre=f.eenh==="€"?"€":"",post=f.eenh&&!pre?f.eenh:"";
  return '<div class="ans">'+(f.label?'<label class="muted" for="rk-'+key+i+'">'+esc(f.label)+(/[.?!]$/.test(f.label)?'':':')+'</label>':"")+(pre?'<span>€</span>':"")+'<input class="num" type="text" inputmode="decimal" autocomplete="off" id="rk-'+key+i+'" data-r="'+key+'" data-f="'+i+'" value="'+escA(v==null?"":v)+'" aria-label="Antwoord '+lab+'">'+(post?'<span class="muted">'+esc(post)+'</span>':"")+'</div>';}
function rlHtml(r,dl){return dl.v===r.titel&&r.delen.length===1?'':'<div class="rl">'+(dl.id?dl.id+') ':'')+esc(dl.v)+' <span class="muted">('+dp(dl)+'&nbsp;p)</span></div>';}
function rekEx(r){var h='<div class="card q"><div class="n">'+OPG+' '+r.nr+' · '+r.p+' punten</div><p>'+esc(r.titel)+'</p>'+rekBron(r);
  r.delen.forEach(function(dl){h+='<div class="rk">'+(dl.tabel?rekBron(dl):"")+rlHtml(r,dl);
    dl.velden.forEach(function(f,i){h+=fieldEx(r,dl,f,i);});h+='</div>';});
  if(r.kalc===false||!r.delen.some(function(dl){return dl.velden.some(function(f){return f.type==="num";});}))return h+'</div>';/* kalc:false = de berekening is een eigen veld dat wordt nagekeken, of er is geen berekening nodig *//* geen rekenantwoord: geen vak voor de berekening */
  return h+'<div class="rk"><label class="muted" style="font-size:13.5px" for="rc-'+r.nr+'">Je berekening (mag ook op papier; hier wordt niets mee nagekeken)</label><textarea class="s" id="rc-'+r.nr+'" data-c="'+r.nr+'">'+esc((st[cur].calc||{})[r.nr]||"")+'</textarea></div></div>';}
function exam(){
  var d=D[cur],a=st[cur],n=0;
  var h='<div class="bar"><span class="t" id="clk">--:--</span><div class="pr"><i id="pr"></i></div><small id="pn"></small></div><div class="eyebrow" style="margin-top:18px">Oefentoets</div><h1>'+esc(d.t.replace("Oefentoets ","Toets "))+'</h1><p class="muted">'+maxPts(cur)+' punten · '+d.min+' minuten · zonder boek, een rekenmachine mag.'+(d.mc.length?' Meerkeuze: kies één antwoord.':'')+(d.open.length?' Open vragen: schrijf in hele zinnen.':'')+(d.rek.length?(d.rek.some(function(r){return r.delen.some(function(dl){return dl.velden.some(function(f){return f.een;});});})?' Rekenen: schrijf je berekening en je antwoord samen in het vak. Moet je alleen een getal invullen, gebruik dan een komma (bijvoorbeeld 12,50).':(d.mc.length?' '+REK+': vul bij bedragen en procenten alleen je antwoord in':' Bedragen en procenten: vul alleen je antwoord in')+', met een komma (bijvoorbeeld 12,50).'):'')+(d.mc.length?'':' Uitlegvragen: schrijf in hele zinnen.')+'</p>'+(d.mc.length?'<h2>Deel A · Meerkeuze</h2>':'');
  d.mc.forEach(function(q,i){n++;h+='<div class="card q fade" style="animation-delay:'+Math.min(i,8)*30+'ms"><div class="n">Vraag '+n+' · 1 punt</div><p>'+esc(q.v)+'</p><div class="opts" role="radiogroup" aria-label="Antwoorden">';
    a.perm[i].forEach(function(oi,pos){h+='<button class="opt" role="radio" aria-checked="'+(a.mc[i]===oi)+'" data-q="'+i+'" data-i="'+oi+'"><span class="l">'+"ABCD"[pos]+'</span><span>'+esc(q.o[oi])+'</span></button>';});
    h+="</div></div>";});
  if(d.open.length){h+='<h2>Deel B · Open vragen</h2>';
    d.open.forEach(function(o){h+='<div class="card q"><div class="n">Vraag '+o.nr+' · '+o.p+' punt'+(o.p>1?"en":"")+'</div>'+(o.b?bronHtml(o.b):"")+'<p>'+qtext(o.v)+'</p><textarea data-o="'+o.nr+'" aria-label="Antwoord vraag '+o.nr+'" placeholder="Typ hier je antwoord">'+esc(a.open[o.nr]||"")+'</textarea></div>';});}
  if(d.mc.length&&d.rek.length)h+='<h2>Deel '+(d.open.length?"C":"B")+' · '+REK+'</h2>';
  d.rek.forEach(function(r){h+=rekEx(r);});
  h+='<div class="stick"><button class="btn" id="hand">Inleveren en nakijken</button></div>';
  app.innerHTML=h;prog();clearInterval(timer);tick();timer=setInterval(tick,1000);
}
function tick"""
s = rep(s, "/* ---------- toets maken ---------- */\n", "/* ---------- toets maken ---------- */\n")  # ankerpunt aanwezig
i0, i1 = s.index("function exam(){"), s.index("function tick(){")
s = s[:i0] + EXAM + s[i1 + len("function tick"):]

# ---------- nakijken: score met rekenen, antwoordmodel, bron voor de AI ----------
s = rep(s, "function openScore(){var a=st[cur],s=0;D[cur].open.forEach(function(o){var v=a.self[o.nr];", "function openScore(){var a=st[cur],s=0;D[cur].ao.forEach(function(o){var v=(a.open[o.nr]||\"\").trim()?a.self[o.nr]:null;")
s = rep(s, "var m=maxPts(cur),p=mcScore()+openScore(),g=gradeOf(p,m)", "var m=maxPts(cur),p=mcScore()+openScore()+rekScore(),g=gradeOf(p,m)")
s = rep(s, """function nkHtml(o){var a=st[cur],v=a.self[o.nr],h="";""",
        """function nkHtml(o){var a=st[cur],v=a.self[o.nr],h=o.model?'<div class="nk"><div class="chk" style="cursor:default"><span><b>Antwoordmodel:</b> '+esc(o.model)+'</span></div></div>':"";if(!(a.open[o.nr]||"").trim())return h+leegNk(o);""")
s = rep(s, "var HF={t1:[\"H1\",\"H2\"],t2:[\"H3\",\"H4\"],t3:[\"H1\",\"H2\",\"H3\",\"H4\"]},busy={},queue=[],running=0;",
        """var busy={},queue=[],running=0;
/* De Worker krijgt het antwoordmodel en de let-op-regel van de docent mee in bron (vraag en puntenverdeling gaan in vraag en nakijkpunten) */
function bronAI(o){return ((o.b||"")+(o.model?"ANTWOORDMODEL VAN DE DOCENT:\\n"+o.model:"")+(o.opm?"\\nLET OP: "+o.opm:"")).trim().slice(0,4000);}""")
s = rep(s, 'GV_NK.check({h:HF[k],vraag:o.v.slice(0,1500),punten:aiPunten(o),bron:(o.b||"").slice(0,4000),',
        'GV_NK.check({h:o.h,vak:"economie",vraag:o.v.slice(0,1500),punten:aiPunten(o),bron:bronAI(o),', 2)
s = rep(s, "D[k].open.forEach(function(o){var ans=", "D[k].ao.forEach(function(o){var ans=")
s = rep(s, 'if(cur)D[cur].open.forEach(function(o){var b=document.getElementById("ai-"', 'if(cur)D[cur].ao.forEach(function(o){var b=document.getElementById("ai-"')

RESULT = r"""/* niets ingevuld: de nakijkpunten wel laten zien (om van te leren), maar er zijn geen punten te geven */
function leegNk(o){return '<div class="nk">'+(boxed(o)?o.g.map(function(g){return '<div class="chk" style="cursor:default"><span>'+esc(g.t)+'</span><small>'+g.p+' p</small></div>';}):o.m.map(function(x){return '<div class="chk" style="cursor:default"><span>'+esc(x)+'</span></div>';})).join("")+'</div><p class="leeg">Je hebt hier niets ingevuld. Daarom krijg je 0 punten.</p>';}
function openRes(o){return '<div class="muted" style="font-size:13px">'+(o.form?"Jouw formule":o.ber?"Jouw berekening":"Jouw antwoord")+'</div><div class="mine" id="mine-'+o.nr+'">'+mineHtml(o)+'</div><div class="muted" style="font-size:13px;margin-top:12px">Zo kijk je het na</div><div id="nk-'+o.nr+'">'+nkHtml(o)+'</div>';}
function fieldShow(f,v){if(v==null||v==="")return "niet ingevuld";return f.type==="keuze"?f.opties[v]:String(v).trim();}
function fieldGoed(f){if(f.type==="keuze")return f.opties[f.j];var e=f.eenh||"",eu=/^€/.test(e),post=e.replace(/^€\s*/,"");
  return f.ans.map(function(x){return (eu?"€":"")+nl(x,eu?2:((String(x).split(".")[1]||"").length))+(post?(post==="%"?"":" ")+post:"");}).join(" of ");}
function rekRes(r){var a=st[cur],h='<div class="card q"><div class="n">'+OPG+' '+r.nr+' · '+r.p+' punten</div><p>'+esc(r.titel)+'</p>'+rekBron(r);
  r.delen.forEach(function(dl){var q=deelPts(r,dl),key=r.nr+dl.id;h+='<div class="rk">'+(dl.tabel?rekBron(dl):"")+rlHtml(r,dl);
    dl.velden.forEach(function(f,i){if(f.type==="open"){h+=openRes(f);return;}
      var ok=fieldOk(f,q.ok[i]);h+='<div class="rr '+(ok?"ok":"bad")+'"><b>'+(ok?"✓":"✗")+'</b> '+(f.label?esc(f.label)+(/[.?!]$/.test(f.label)?' ':': '):'')+'Jouw antwoord: <b>'+esc(fieldShow(f,q.ok[i]))+'</b>'+(ok?'':' · Juiste antwoord: <b>'+esc(fieldGoed(f))+'</b>')+' <span class="muted">('+(ok?f.p:0)+'/'+f.p+' p)</span></div>';});
    if(dl.uitw&&dl.uitw.length)h+='<div class="fb">'+dl.uitw.map(esc).join("<br>")+'</div>';
    if(q.max>0)h+='<div class="stepper" role="group" aria-label="Punten voor je berekening bij '+r.nr+dl.id+'"><span class="muted">Klopt je berekening? Punten voor je berekening:</span>'+Array.apply(null,Array(q.max+1)).map(function(_,p){return '<button data-xk="'+key+'" data-xp="'+p+'" aria-pressed="'+(q.ex===p)+'">'+p+'</button>';}).join("")+'</div>';
    h+='</div>';});
  var c=(a.calc||{})[r.nr];if(c&&c.trim())h+='<div class="rk"><div class="muted" style="font-size:13px">Jouw berekening</div><div class="mine">'+esc(c)+'</div></div>';
  return h+'</div>';}
/* ---------- overzicht per onderwerp en het bestand voor de docent (alleen als toetsen.json onderwerpen heeft) ---------- */
var LKEY="eco-leerling-v1",STL=["Nog oefenen","Bijna","Gaat goed"];
function oPts(o){var v=(st[cur].open[o.nr]||"").trim()?st[cur].self[o.nr]:null;if(boxed(o)){var s=0;if(Array.isArray(v))o.g.forEach(function(g,i){if(v[i])s+=g.p;});return s;}return typeof v==="number"?v:0;}
function rPts(r){var s=0;r.delen.forEach(function(dl){var q=deelPts(r,dl);s+=q.p+q.ex;dl.velden.forEach(function(f){if(f.type==="open")s+=oPts(f);});});return s;}
function ovzData(){var m={},W=OW(),a=st[cur];function nw(k){return m[k]=m[k]||{k:k,p:0,max:0,fout:[],fm:[]};}
  D[cur].mc.forEach(function(q,i){if(!q.ond||!W[q.ond])return;var x=nw(q.ond);x.max++;if(a.mc[i]===q.j)x.p++;else x.fm.push(i+1);});
  D[cur].rek.forEach(function(r){r.delen.forEach(function(dl){var k=dl.ond||r.ond,q=deelPts(r,dl),id=r.nr+(dl.id||"");
    /* een deelvraag met stellingen over verschillende onderwerpen: elk veld telt bij zijn eigen onderwerp (f.ond) */
    if(dl.velden.some(function(f){return f.ond;})){dl.velden.forEach(function(f,i){var kf=f.ond||k;if(!kf||!W[kf])return;
        var x=nw(kf),p=f.type==="open"?oPts(f):fieldOk(f,q.ok[i])?f.p:0;x.p+=p;x.max+=f.p;if(p<f.p&&x.fout.indexOf(id)<0)x.fout.push(id);});
      if(q.ex&&k&&W[k])nw(k).p+=q.ex;return;}
    if(!k||!W[k])return;
    var x=nw(k),p=q.p+q.ex,mx=dp(dl);dl.velden.forEach(function(f){if(f.type==="open")p+=oPts(f);});
    x.p+=p;x.max+=mx;if(p<mx)x.fout.push(id);});});
  return Object.keys(W).filter(function(k){return m[k]&&m[k].max;}).map(function(k){var x=m[k];x.pct=x.p/x.max;x.st=x.pct>=0.8?2:x.pct>=0.55?1:0;return x;});}
/* waar het fout ging: vraag 2, 5 en opgave 3a */
function foutTx(x){var a=[];if(x.fm.length)a.push("vraag "+x.fm.join(", "));if(x.fout.length)a.push(OPG.toLowerCase()+" "+x.fout.join(", "));return a.join(" en ");}
function pn(p){return p%1?p.toFixed(1).replace(".",","):String(p);}
function ovzFill(){var el=document.getElementById("ovzb");if(!el)return;var X=ovzData(),W=OW(),h='<div class="ovrows">';
  X.forEach(function(x){h+='<div class="ovr s'+x.st+'"><div class="ovt"><b>'+esc(W[x.k].t)+'</b><span class="muted">'+esc(W[x.k].par)+'</span></div><div class="ovn">'+pn(x.p)+' van '+x.max+'<span class="lab">'+STL[x.st]+'</span></div><div class="ovbar" aria-hidden="true"><i style="transform:scaleX('+x.pct.toFixed(3)+')"></i></div></div>';});
  h+='</div>';var goed=X.filter(function(x){return x.st===2;}),nog=X.filter(function(x){return x.st<2;}).sort(function(a,b){return a.pct-b.pct;});
  if(goed.length)h+='<h3>Dit kun je al</h3><ul class="ovlist">'+goed.map(function(x){return '<li>'+esc(W[x.k].t)+'</li>';}).join("")+'</ul>';
  h+='<h3>Dit moet je nog doen</h3>'+(nog.length?'<ul class="ovlist">'+nog.map(function(x){return '<li><b>'+esc(W[x.k].t)+'.</b> '+esc(W[x.k].tip)+' <span class="muted">(Kijk nog eens naar '+foutTx(x)+'.)</span></li>';}).join("")+'</ul>':'<p>Niets! Maak nu een toets met meer sterren.</p>')+bankCta(nog);
  el.innerHTML=h;}
function ovzHtml(){var d=D[cur];if(!Object.keys(OW()).length||!(d.rek.some(function(r){return r.ond||r.delen.some(function(dl){return dl.ond;});})||d.mc.some(function(q){return q.ond;})))return "";var L={};try{L=JSON.parse(localStorage.getItem(LKEY))||{};}catch(e){}
  return '<div class="card ovz fade"><div class="eyebrow">Jouw overzicht</div><h2>Waar sta je?</h2><p class="muted" style="margin:0">Per onderwerp zie je hoeveel punten je hebt. Kijk eerst de uitlegvragen na, dan klopt je overzicht.</p><div id="ovzb"></div>'+
    '<div class="send"><h3 style="margin-top:0">Stuur je resultaat naar meneer Boersen</h3><p class="muted" style="margin:0">Vul je naam en klas in en tik op de knop. Kies daarna <b>AirDrop</b> en stuur het bestand naar meneer Boersen. Je krijgt zelf ook het bestand: daarin staat wat je al kunt en wat je nog moet doen.</p>'+
    '<div class="rowf"><label>Je naam<input id="lnaam" autocomplete="name" value="'+escA(L.naam||"")+'"></label><label>Je klas<input id="lklas" value="'+escA(L.klas||"")+'"></label></div>'+
    '<button class="btn" id="mkfile">Maak je bestand en deel het</button><p id="sendmsg" class="muted" role="status"></p></div></div>';}
function bestand(){var naam=document.getElementById("lnaam").value.trim(),klas=document.getElementById("lklas").value.trim(),msg=document.getElementById("sendmsg");
  if(!naam){msg.textContent="Vul eerst je naam in.";document.getElementById("lnaam").focus();return;}
  try{localStorage.setItem(LKEY,JSON.stringify({naam:naam,klas:klas}));}catch(e){}
  var d=D[cur],m=maxPts(cur),p=mcScore()+openScore()+rekScore(),g=gradeOf(p,m),X=ovzData(),nu=new Date(),
    dat=nu.toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"})+" om "+nu.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),
    goed=X.filter(function(x){return x.st===2;}),nog=X.filter(function(x){return x.st<2;}).sort(function(a,b){return a.pct-b.pct;}),W=OW();
  var kl={0:"#b44147",1:"#b07a12",2:"#1d8a5a"},h='<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Resultaat '+esc(d.t)+' · '+esc(naam)+'</title><style>'+
    'body{font:16px/1.5 -apple-system,Inter,Arial,sans-serif;color:#201a14;background:#f6f0e6;margin:0;padding:24px}main{max-width:760px;margin:auto;background:#fffdf9;border:1px solid #e6dac4;border-radius:18px;padding:24px}'+
    'h1{font-family:Georgia,serif;color:#1f5f4e;margin:0 0 4px}h2{font-size:19px;color:#1f5f4e;margin:22px 0 6px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #e6dac4;padding:7px 6px;text-align:left;vertical-align:top}'+
    '.c{font-size:44px;font-weight:700;color:#1f5f4e}.t{display:inline-block;padding:1px 9px;border-radius:99px;color:#fff;font-size:13px}.m{color:#6f6556}li{margin:6px 0}</style></head><body><main>'+
    '<div class="m">Economie · resultaat oefentoets</div><h1>'+esc(d.t[0].toUpperCase()+d.t.slice(1))+'</h1>'+
    '<table><tr><th>Naam</th><td>'+esc(naam)+'</td></tr><tr><th>Klas</th><td>'+esc(klas||"-")+'</td></tr><tr><th>Gemaakt op</th><td>'+esc(dat)+'</td></tr><tr><th>Punten</th><td>'+pn(p)+' van '+m+'</td></tr></table>'+
    '<p style="margin:14px 0 0">Cijfer: <span class="c">'+g.toFixed(1).replace(".",",")+'</span></p>'+
    '<h2>Per onderwerp</h2><table><tr><th>Onderwerp</th><th>Punten</th><th>Stand</th></tr>'+X.map(function(x){return '<tr><td>'+esc(W[x.k].t)+' <span class="m">'+esc(W[x.k].par)+'</span></td><td>'+pn(x.p)+' van '+x.max+' ('+Math.round(x.pct*100)+'%)</td><td><span class="t" style="background:'+kl[x.st]+'">'+STL[x.st]+'</span></td></tr>';}).join("")+'</table>'+
    '<h2>Dit kan ik al</h2>'+(goed.length?'<ul>'+goed.map(function(x){return '<li>'+esc(W[x.k].t)+'</li>';}).join("")+'</ul>':'<p class="m">Nog geen onderwerp op "Gaat goed".</p>')+
    '<h2>Dit moet ik nog doen</h2>'+(nog.length?'<ul>'+nog.map(function(x){return '<li><b>'+esc(W[x.k].t)+'.</b> '+esc(W[x.k].tip)+' <span class="m">Fout of niet af: '+foutTx(x)+'.</span></li>';}).join("")+'</ul>':'<p>Alles gaat goed. Volgende stap: een toets met meer sterren.</p>')+
    '<h2>Per '+OPG.toLowerCase()+'</h2><table><tr><th>'+OPG+'</th><th>Punten</th></tr>'+d.rek.map(function(r){var q=rPts(r);return '<tr><td>'+r.nr+'. '+esc(r.titel)+'</td><td>'+pn(q)+' van '+r.p+(q<r.p?' ✗':' ✓')+'</td></tr>';}).join("")+'</table>'+
    '<p class="m" style="font-size:13px;margin-top:18px">Rekenen en keuzes zijn nagekeken met het nakijkblad. De uitlegvragen zijn nagekeken door de AI of door de leerling zelf.</p></main></body></html>';
  var fn=("Resultaat "+d.t+" - "+naam+(klas?" - "+klas:"")).replace(/[\\/:*?"<>|§]+/g,"").replace(/\s+/g," ").trim()+".html";
  var file;try{file=new File([h],fn,{type:"text/html"});}catch(e){file=new Blob([h],{type:"text/html"});}
  var url=URL.createObjectURL(file),dl='<a href="'+url+'" download="'+escA(fn)+'">het bestand downloaden</a>';
  if(navigator.canShare&&file instanceof File&&navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:"Resultaat oefentoets"}).then(function(){msg.innerHTML="Gedeeld. Lukt AirDrop niet? Dan kun je ook "+dl+".";},function(){msg.innerHTML="Delen gestopt. Tik opnieuw op de knop. Of je kunt "+dl+".";});
  }else{var a=document.createElement("a");a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();
    msg.innerHTML="Je bestand staat bij je downloads. Open het in Bestanden en deel het met AirDrop. Lukt het niet? Dan kun je ook hier "+dl+".";}}
app.addEventListener("click",function(e){if(e.target.closest("#mkfile"))bestand();});
function result(){
  var d=D[cur],a=st[cur],m=maxPts(cur);
  var h='<a class="muted" href="#" id="home">← Andere toets kiezen</a><div class="card res fade" style="margin-top:16px"><div class="eyebrow">Je cijfer'+(d.ao.length?' (voorlopig)':'')+'</div><div class="grade" id="gr">-</div><p><b id="pp">0</b> van <b>'+m+'</b> punten'+(d.mc.length?' · meerkeuze '+mcScore()+'/'+d.mc.length:'')+'</p><p class="muted" id="gm" style="margin:0"></p><p class="muted" style="font-size:14px;margin:10px 0 0">Cijfer = punten : '+m+' × 9 + 1.'+(d.maat?' De meerkeuze is nagekeken; bij de open vragen kijkt de AI mee en kun jij de vinkjes nog aanpassen.':d.mc.length?' Meerkeuze en rekenen zijn nagekeken met het nakijkblad'+(d.ao.length?'; bij de open vragen kijkt de AI mee en kun jij de vinkjes nog aanpassen':'')+'.':' Bedragen, procenten en keuzes zijn nagekeken met het nakijkblad van je docent; bij de uitlegvragen kijkt de AI mee en kun jij de vinkjes nog aanpassen.')+(d.rek.some(function(r){return r.delen.some(function(dl){return deelPts(r,dl).max>0;});})?' Foute rekenantwoorden: geef jezelf de punten die je berekening waard is.':'')+(d.maat?' De AI heeft deze vragen gemaakt. Klopt een vraag niet? Zeg het tegen je docent.':'')+'</p></div>'+ovzHtml()+(d.mc.length?'<h2>Meerkeuze nagekeken</h2>':'');
  d.mc.forEach(function(q,i){var ok=a.mc[i]===q.j;h+='<div class="card q"><div class="n">Vraag '+(i+1)+(ok?" · goed":(a.mc[i]==null?" · niet beantwoord":" · fout"))+'</div><p>'+esc(q.v)+'</p><div class="opts">';
    a.perm[i].forEach(function(oi,pos){var c=oi===q.j?" right":(a.mc[i]===oi?" wrong":"");h+='<div class="opt'+c+'" style="cursor:default"><span class="l">'+"ABCD"[pos]+'</span><span>'+esc(q.o[oi])+'</span></div>';});
    h+='</div>'+(q.u?'<div class="fb">'+esc(q.u)+'</div>':"")+'</div>';});
  if(d.open.length){h+='<h2>Open vragen nakijken</h2>';
    d.open.forEach(function(o){h+='<div class="card q"><div class="n">Vraag '+o.nr+' · '+o.p+' punt'+(o.p>1?"en":"")+'</div>'+(o.b?bronHtml(o.b):"")+'<p>'+qtext(o.v)+'</p>'+openRes(o)+'</div>';});}
  if(d.rek.length)h+='<h2>'+(d.mc.length?REK+' nagekeken':'Je antwoorden nagekeken')+'</h2>';
  d.rek.forEach(function(r){h+=rekRes(r);});
  h+='<div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" id="again">Deze toets opnieuw maken</button>'+(d.op?'<button class="btn" type="button" data-bnieuw="1">Nieuwe toets op maat</button>':'')+'<a class="btn'+(d.op?' ghost':'')+'" href="'+LAB+'">Oefen verder in het Oefenlab</a></div>';
  app.innerHTML=h;score();runAI();
}
load();maatLaad();bankLaad();"""
j0, j1 = s.index("function result(){"), s.index("load();\nvar m=")
s = s[:j0] + RESULT + s[j1 + len("load();"):]
s = rep(s, "/[?&]t=(t[123])/", "/[?&]t=(t[1-9])/")

# ---------- keuzescherm in de stijl van de site: één kaart per toets met niveau, omvang en waar de leerling staat ----------
SE_TOETS = C["titel"].startswith("Oefen-SE")
CTX = " · ".join(C["titel"].split(" · ")[1:])
HOME = r"""function cap(t){return t.charAt(0).toUpperCase()+t.slice(1);}
function cijferVan(k){var c=cur,g=null;try{cur=k;g=gradeOf(mcScore()+openScore()+rekScore(),maxPts(k));}catch(e){}cur=c;return g;}
/* de naam van een toets zoals de leerling hem kent: Oefen-SE 2, Oefentoets 1 ster */
function tNaam(k){var d=D[k];if(!d)return "";var nm=d.t.replace(/^\d-ster\s+/,"");return __SE__&&/^Oefentoets \d+$/.test(nm)?nm.replace("Oefentoets","Oefen-SE"):cap(nm);}
function tNiv(x){return '<em class="'+(x==="Verdieping"?"v":"b")+'">'+esc(x.toLowerCase())+'</em>';}
function home(){
  clearInterval(timer);cur=null;document.body.classList.remove("examen","ovz-open");
  var ks=Object.keys(D).filter(function(k){return k!=="maat"&&k!=="op";}),eerste=ks.filter(function(k){return !st[k];})[0],bezig=ks.filter(function(k){return st[k]&&!st[k].done;})[0],nu=bezig||eerste,mijn=persMijn();
  var h='<header class="thero"><div class="thero-img" aria-hidden="true"></div><div class="ttop"><a class="tbrand" href="../../index.html" aria-label="Meneer Boersen, naar de homepage">Meneer <span>Boersen</span></a><a class="tterug" href="__TERUG__">← __TERUGTX__</a></div>'
    +'<div class="thero-in"><div class="eyebrow">__CTX__</div><h1>__KOP__</h1><p>Maak de toets zonder boek. Je rekenmachine mag. De site kijkt meteen na.</p><ul class="tregels"><li>Zonder boek</li><li>Met klok</li><li>Direct nagekeken</li></ul>'
    +(nu?'<button class="tcta" type="button" data-k="'+nu+'">'+(bezig?"Ga verder met ":"Start ")+esc(tNaam(nu))+' <i aria-hidden="true">→</i></button>':'')+'</div></header>'
    +(mijn?persKaart(mijn):'')
    +'<section class="tsec" aria-labelledby="tkies"><div class="eyebrow">'+(ks.length>1?"Kies zelf":"De toets")+'</div><h2 id="tkies">'+(ks.length>1?(__SE__?"Alle oefen-SE's":"Alle oefentoetsen"):esc(tNaam(ks[0])))+'</h2><div class="pick">';
  ks.forEach(function(k,i){var d=D[k],a=st[k],ster=+(/^(\d)-ster/.exec(d.t)||[0,0])[1],nm=tNaam(k);
    var niv=d.th?'<span>Theorie '+tNiv(d.th)+'</span><span>Rekenen '+tNiv(d.rk)+'</span>'
      :String(d.sub||"").split(" · ").filter(function(x){return x&&!/^\d sterr?(en)?$/.test(x)&&nm.toLowerCase().indexOf(x.toLowerCase())<0;}).map(function(x){return '<span>'+esc(x)+'</span>';}).join("");
    var nv=d.mc.length+d.open.length+d.rek.length,g=a&&a.done?cijferVan(k):null,isNu=k===nu;
    var stand=a?(a.done?'<span class="tcijfer" aria-label="Je cijfer">'+(g==null?"✓":g.toFixed(1).replace(".",","))+'</span>':'<span class="tbezig">Bezig</span>'):"";
    h+='<button class="pk'+(isNu?" nu":"")+(a&&a.done?" af":"")+'" type="button" data-k="'+k+'"><span class="tnr'+(ster?" st":"")+'" aria-hidden="true">'+(ster?"★★★".slice(0,ster):(/\s([A-Z0-9])$/.exec(nm)||[0,i+1])[1])+'</span>'
      +'<span class="ttx">'+(isNu?'<span class="tnu">'+(bezig?"Ga hier verder":"Aan de beurt")+'</span>':'')+'<b>'+esc(nm)+'</b>'+(ster?'<span class="tster">'+ster+(ster>1?" sterren":" ster")+'</span>':"")+(niv?'<span class="tniv">'+niv+'</span>':"")
      +'<small>'+maxPts(k)+' punten · '+d.min+' minuten · '+nv+' vragen</small></span>'
      +'<span class="tkant">'+stand+'<span class="go">'+(a?(a.done?"Resultaat":"Verder"):"Start")+' <i aria-hidden="true">→</i></span></span></button>';});
  app.innerHTML=h+'</div></section>'+(mijn?'':persKaart(null))+maatKaart()+'<p class="tnoot">Je antwoorden blijven op dit apparaat bewaard. Foto: Unsplash.</p>';
}
app.addEventListener("click",function(e){var c=e.target.closest(".tcta");if(c){open(c.dataset.k);window.scrollTo(0,0);}});
"""
BANKCSS = r"""/* ---------- toets op maat uit de vragenbank (12 dec 2026) ---------- */
.tbintro{margin:-6px 0 16px;max-width:60ch;color:var(--muted)}
.tbank{margin-top:40px;padding:clamp(18px,3.6vw,30px);border-radius:26px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow)}
.tbank h2{font-size:clamp(26px,4.4vw,32px);margin:6px 0 16px}
.tblaatst{display:flex;align-items:center;gap:12px 16px;flex-wrap:wrap;margin:0 0 6px;padding:12px 14px;border-radius:16px;border:1px solid var(--line);background:var(--bg)}
.tbl-tx{display:flex;flex-direction:column;gap:2px;flex:1 1 200px;min-width:0}.tbl-tx small{color:var(--muted);font-size:13.5px}
.tbstap{margin-top:22px;padding-top:20px;border-top:1px solid var(--line)}
.tbstap h3{display:flex;align-items:center;gap:12px;margin:0 0 14px;font:700 21px/1.2 Fraunces,Georgia,serif;color:var(--green)}
.tbn{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--green-2);color:#f6f0e6;font:700 16px Inter,sans-serif}
.tbtip{margin:0 0 14px;font-size:15px;color:var(--muted)}
.tbadvies{display:flex;align-items:center;justify-content:space-between;gap:10px 14px;flex-wrap:wrap;margin:0 0 14px;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--coral) 13%,var(--card));border:1px solid color-mix(in srgb,var(--coral) 45%,var(--line))}
.tbadvies p{margin:0;flex:1 1 260px;font-size:15px}.tbadvies.goed{background:var(--ok-soft);border-color:color-mix(in srgb,var(--ok) 40%,var(--line))}
.tbsnel{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.tbsnel button{min-height:44px;padding:8px 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 14.5px Inter,sans-serif;cursor:pointer;transition:border-color .16s var(--ease-out)}
.tbsnel button:active{transform:scale(.97)}
.tbhk{margin:18px 0 10px;font:700 17px Inter,sans-serif;color:var(--ink)}
.tbpars{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px}
.tbpar{position:relative;margin:0;padding:10px 10px 8px;border:1px solid var(--line);border-radius:18px;min-width:0;background:var(--bg)}
.tbpar legend{padding:0 6px;font-weight:700;font-size:15px;color:var(--green)}
.tbpn{display:inline-block;margin-right:6px;padding:1px 8px;border-radius:99px;background:var(--green-2);color:#f6f0e6;font-size:12.5px;font-variant-numeric:tabular-nums}
.tbcnt{position:absolute;top:-10px;right:14px;padding:0 6px;background:var(--card);font-size:12.5px;font-weight:700;color:var(--teal)}.tbcnt:empty{display:none}
@media(max-width:900px){.tbcnt{display:none}}
.tbo{display:flex;align-items:center;gap:12px;min-height:46px;padding:6px 8px;border-radius:12px;cursor:pointer;font-size:15.5px;line-height:1.3}
.tbo input{flex:none;width:22px;height:22px;margin:0;accent-color:var(--green)}
.tbo em{margin-left:auto;padding:2px 8px;border-radius:99px;font-style:normal;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--teal);background:color-mix(in srgb,var(--teal) 12%,transparent);white-space:nowrap}
.tbo:has(input:checked){background:var(--sel)}
.tbniv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.tbs,.tba{position:relative;cursor:pointer;border:1.5px solid var(--line);background:var(--card);transition:border-color .16s var(--ease-out),background-color .16s var(--ease-out)}
.tbs{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:18px}
.tbs input,.tba input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.tbs.aan,.tba.aan{border-color:var(--green);background:var(--sel);box-shadow:inset 0 0 0 1px var(--green)}
.tbs:has(input:focus-visible),.tba:has(input:focus-visible){outline:3px solid var(--teal);outline-offset:2px}
.tbster{font-size:19px;letter-spacing:.12em;color:#d39b2a;line-height:1}.tbster i{font-style:normal;color:var(--line)}
.tbs b{font:700 18px Fraunces,Georgia,serif;color:var(--green)}.tbs small{font-size:13.5px;line-height:1.35;color:var(--muted)}
.tbaant{display:flex;gap:10px;flex-wrap:wrap}
.tba{display:flex;align-items:baseline;gap:6px;min-height:52px;padding:10px 20px;border-radius:16px;font-size:15px}
.tba b{font:700 24px/1 Fraunces,Georgia,serif;color:var(--green)}
.tbgo{display:flex;align-items:center;justify-content:space-between;gap:12px 16px;flex-wrap:wrap;margin-top:24px;padding:16px 18px;border-radius:20px;background:var(--green-2);color:#f6f0e6}
.tbgo p{margin:0;font-weight:600;flex:1 1 240px}.tbgo p.fout{color:#ffd0d1}
.tbgo .btn{background:var(--coral);color:#3a1412}
.tbfout{margin:14px 0 10px;font-weight:600;color:var(--bad)}
.tbcta{display:flex;flex-direction:column;gap:12px;margin-top:18px;padding:18px;border-radius:20px;background:var(--green-2);color:#f6f0e6;animation:in .3s var(--ease-out) both}
.tbc-kop{display:flex;flex-direction:column;gap:4px}.tbc-kop b{font:700 19px/1.25 Fraunces,Georgia,serif;color:#f6f0e6}.tbc-kop small{font-size:14px;color:rgba(246,240,230,.82)}
.tbc-rij{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.tbc-l{flex:0 0 62px;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#ffd0d1}
.tbc{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border-radius:999px;border:1.5px solid rgba(255,255,255,.3);color:#f6f0e6;font:600 14.5px Inter,sans-serif;cursor:pointer;transition:border-color .16s var(--ease-out),background-color .16s var(--ease-out)}
.tbc input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.tbc.aan{background:#f6f0e6;border-color:#f6f0e6;color:#173f34}.tbc .tbster{font-size:16px}.tbc .tbster i{color:rgba(255,255,255,.3)}.tbc.aan .tbster i{color:#cfc4b2}
.tbc:has(input:focus-visible){outline:3px solid var(--coral);outline-offset:2px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.tbc-go{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;margin-top:4px}.tbc-go .btn{background:var(--coral);color:#3a1412}
.tbc-zelf{min-height:44px;padding:8px 4px;border:0;background:none;color:#f6f0e6;font:600 14.5px Inter,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.tbc-zelf:focus-visible,.tbcta .btn:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.tbc-st{margin:0;font-size:14px;color:#ffd0d1}.tbc-st:empty{display:none}
.tbsoort{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.tbso{flex-direction:column;align-items:flex-start;justify-content:flex-start!important;gap:2px;padding:12px 14px}.tbso b{font:700 17px/1.2 Fraunces,Georgia,serif}.tbso span{font-size:13px;line-height:1.35;color:var(--muted)}
.tbank .btn i,.tbcta .btn i{font-style:normal}
.tbklaar{display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;margin:4px 0 0;padding:14px 16px;border-radius:18px;background:var(--green-2);color:#f6f0e6;animation:in .3s var(--ease-out) both}
.tbklaar p{margin:0;flex:1 1 240px;font-size:15.5px}.tbklaar b{color:#ffd0d1}.tbklaar .btn{background:var(--coral);color:#3a1412}
.tbklaar small{flex:1 1 100%;font-size:13.5px;color:rgba(246,240,230,.8)}
@media(hover:hover) and (pointer:fine){.tbsnel button:hover{border-color:var(--teal)}.tbo:hover{background:var(--sel)}.tbs:hover,.tba:hover{border-color:var(--teal)}}
@media(max-width:820px){.tbsoort{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){.tbc:hover{border-color:#f6f0e6}}
@media(max-width:600px){.tbc-l{flex:1 1 100%}.tbc-go .btn{flex:1 1 100%}.tbank{padding:18px;border-radius:22px}.tbcnt{display:none}.tba{flex:1 1 0;justify-content:center;padding:10px 8px}.tbniv{grid-template-columns:1fr}.tbs{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}.tbs small{grid-column:2}.tbgo .btn{flex:1 1 100%}}
@media(prefers-reduced-motion:reduce){.tbs,.tba,.tbc,.tbsnel button{transition:none}.tbklaar,.tbcta{animation:none}}
"""
BANKJS = r"""/* ---------- toets op maat uit de vragenbank (12 dec 2026): de leerling kiest onderwerpen, niveau en het aantal vragen per onderwerp.
   De vragen staan vast in <map>/vragenbank.json (economie/vragenbank.py: gecontroleerd en door de docent te beoordelen). De AI maakt hier geen vragen. ---------- */
var BKEY="__BKEY__",BMAPS=__BMAPS__,BKOP=__BKOP__,TERUGL=/[?&]van=se\b/.test(location.search)?__TERUG2__:__TERUG1__,
  BK=null,BKH=0,BKLAAR=0,bz={sel:[],s:1,n:2,soort:"alles",gezien:{},q:null},SNAAM=["","1 ster","2 sterren","3 sterren"],
  /* soort vragen (Joost, 12 dec 2026): gemengd, meerkeuze (ook goed/fout en indelen), open (uitleggen) of rekenen */
  SOORT=[["alles","Gemengd","Van alles wat."],["mc","Meerkeuze","Ook goed of fout en indelen."],["open","Open vragen","Leg het uit in je eigen woorden."],["rek","Rekenen","Berekening en antwoord."]],GEEN={mc:"meerkeuzevragen",open:"open vragen",rek:"rekenvragen"},SOK={alles:0,mc:{mc:1,gf:1,indeel:1},open:{uitleg:1},rek:{reken:1}},
  SUIT=["","Basis: begrippen en de basisformule.","Toepassen, met moeilijkere getallen.","Uitdaging: twee stappen combineren of uitleggen."];
function OW(){return cur&&D[cur]&&D[cur].ondw?D[cur].ondw:ONDW;}
function bzBewaar(){try{localStorage.setItem(BKEY,JSON.stringify(bz));}catch(e){}}
function bankBouw(q){var d={t:"Toets op maat",th:"",rk:"",sub:q.sub,op:1,s:q.s||0,min:q.min,mc:q.mc,open:[],rek:q.rek,ondw:q.ondw,ao:[]};
  d.rek.forEach(function(r){r.delen.forEach(function(dl){dl.velden.forEach(function(f){if(f.type==="open")d.ao.push(f);});});});D.op=d;}
function bankLaad(){try{var x=JSON.parse(localStorage.getItem(BKEY));if(x&&x.sel)bz=x;}catch(e){}bz.gezien=bz.gezien||{};if(!(bz.soort in SOK))bz.soort="alles";
  if(bz.q&&bz.q.mc&&bz.q.rek&&bz.q.mc.length+bz.q.rek.length)bankBouw(bz.q);else{bz.q=null;delete st.op;}}
/* de vragen worden pas opgehaald als het keuzescherm de toets op maat laat zien */
function bankHaal(){if(BK||BKH)return;BKH=1;
  Promise.all(BMAPS.map(function(m){return fetch("../"+m+"/vragenbank.json").then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});})).then(function(L){
    var b={kop:[],pars:[],ond:{},lijst:[],vr:[]};
    L.forEach(function(j,mi){b.kop.push({map:BMAPS[mi],h:j.hoofdstuk,t:j.titel});
      j.pars.forEach(function(p){b.pars.push({id:p.id,t:p.t,map:BMAPS[mi]});});
      j.onderwerpen.forEach(function(o){b.ond[o.id]={t:o.t,par:o.par,tip:o.tip,rek:!!o.rek,map:BMAPS[mi]};b.lijst.push(o.id);});
      j.vragen.forEach(function(q){if(b.ond[q.ond])b.vr.push(q);});});
    BK=b;BKH=0;bankPre();var na=BKNA;BKNA=null;if(na){na();return;}bankToon();},function(){BKH=0;var f=document.querySelector(".tbc-st");if(BKNA&&f)f.textContent="De vragen konden niet geladen worden. Kijk of je internet hebt en probeer opnieuw.";BKNA=null;bankToon(true);});}
function bankToon(fout){var el=document.getElementById("tbank");if(el)el.outerHTML=bankKaart(fout);}
function bankNaar(){var el=document.getElementById("tbank");if(el)el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
function soortOk(q,so){var m=SOK[so||"alles"];return !m||!!m[q.soort];}
function soortNaam(so){return SOORT.filter(function(x){return x[0]===so;})[0][1].toLowerCase();}
function bankPool(id,s,so){return BK.vr.filter(function(q){return q.ond===id&&q.s===s&&soortOk(q,so);});}
/* heeft dit onderwerp vragen van deze soort? zo niet, dan krijgt de leerling daar andere vragen */
function heeftSoort(id,so){return BK.vr.some(function(q){return q.ond===id&&soortOk(q,so);});}
/* geschatte minuten per vraag: lezen, rekenen, opschrijven */
function qMin(q){if(q.soort==="mc")return 1.5;var t=0;q.delen.forEach(function(dl){t+=0.5;dl.velden.forEach(function(f){t+=f.type==="open"?(f.form?0.5:f.ber?1:2):f.type==="keuze"?0.3:0.5;});});return t;}
function bankMin(t){return Math.max(10,Math.ceil(t*1.1/5)*5);}
function bankSel(){return BK?BK.lijst.filter(function(i){return bz.sel.indexOf(i)>=0;}):[];}
function bankInfo(){var sel=bankSel(),t=0,n=0;if(!sel.length)return "Kies eerst minstens één onderwerp.";
  var so=bz.soort,zonder=0;sel.forEach(function(id){var z=!heeftSoort(id,so),p=bankPool(id,bz.s,z?"alles":so);if(z)zonder++;if(!p.length)p=BK.vr.filter(function(q){return q.ond===id&&(z||soortOk(q,so));});
    t+=bz.n*p.reduce(function(a,q){return a+qMin(q);},0)/Math.max(p.length,1);n+=bz.n;});
  return sel.length+(sel.length>1?" onderwerpen":" onderwerp")+" · "+SNAAM[bz.s]+(so!=="alles"?" · "+soortNaam(so):"")+" · "+n+(n>1?" vragen":" vraag")+" · ongeveer "+bankMin(t)+" minuten"+(zonder?". Bij "+zonder+(zonder>1?" onderwerpen zijn":" onderwerp is")+" geen "+GEEN[so]+"; daar krijg je andere vragen.":"");}
/* hoe vaak de leerling de vraag al had; een vraag uit een kant-en-klare sterrentoets (tk) telt als één keer gehad */
function gz(q){return (bz.gezien[q.id]||0)+(q.tk?1:0);}
/* n vragen bij één onderwerp: eerst het gekozen niveau, dan het niveau ernaast; liefst vragen die de leerling nog niet had, en verschillende soorten */
function bankKies(id,s,n,so){var uit=[],soort={};if(!heeftSoort(id,so))so="alles";
  [s,s-1,s+1,s-2,s+2].filter(function(l){return l>=1&&l<=3;}).forEach(function(l){if(uit.length>=n)return;
    var pool=bankPool(id,l,so);for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=pool[i];pool[i]=pool[j];pool[j]=x;}
    pool.sort(function(a,b){return gz(a)-gz(b);});
    while(uit.length<n&&pool.length){var g0=gz(pool[0]),kand=pool.filter(function(q){return gz(q)===g0;}),
      k=kand.filter(function(q){return !soort[q.soort];})[0]||kand[0];pool.splice(pool.indexOf(k),1);soort[k.soort]=1;uit.push(k);}});
  return uit;}
function bankMaak(){var sel=bankSel(),f=document.getElementById("tbinfo");
  if(!sel.length){if(f){f.textContent="Kies eerst minstens één onderwerp.";f.classList.add("fout");}var c=document.querySelector("[data-bo]");if(c)c.focus();return;}
  if(st.op&&!st.op.done&&!confirm("Je toets op maat is nog niet af. Die verdwijnt als je een nieuwe maakt. Doorgaan?"))return;
  var mc=[],rek=[],ondw={},t=0;
  sel.forEach(function(id){ondw[id]={t:BK.ond[id].t,par:BK.ond[id].par,tip:BK.ond[id].tip};
    bankKies(id,bz.s,bz.n,bz.soort).forEach(function(q){t+=qMin(q);bz.gezien[q.id]=(bz.gezien[q.id]||0)+1;
      if(q.soort==="mc")mc.push({v:q.v,o:q.o,j:q.j,u:q.u||"",ond:id,id:q.id});
      else rek.push({nr:rek.length+1,titel:q.titel,tekst:q.tekst||"",tabel:q.tabel||null,p:q.p,delen:q.delen,ond:id,id:q.id,kalc:false});});});
  BKLAAR=0;bz.q={s:bz.s,sub:SNAAM[bz.s]+(bz.soort!=="alles"?" · "+soortNaam(bz.soort):"")+" · "+(sel.length===1?BK.ond[sel[0]].t:sel.length+" onderwerpen"),min:bankMin(t),mc:mc,rek:rek,ondw:ondw};
  bzBewaar();bankBouw(bz.q);start("op",true);}
/* advies uit de laatst gemaakte kant-en-klare toets: de onderwerpen die nog niet goed gingen */
function heeftOnd(k){var d=D[k];return d.mc.some(function(q){return q.ond;})||d.rek.some(function(r){return r.ond||r.delen.some(function(dl){return dl.ond||dl.velden.some(function(f){return f.ond;});});});}
function tAf(k){return st[k].af||st[k].end||0;}
function bankAdvies(){var best=null;Object.keys(D).forEach(function(k){if(k==="op"||k==="maat"||!st[k]||!st[k].done||!heeftOnd(k))return;if(!best||tAf(k)>tAf(best))best=k;});
  if(!best)return null;var c=cur,X=[];try{cur=best;X=ovzData();}catch(e){}cur=c;
  var nog=X.filter(function(x){return x.st<2;}).sort(function(a,b){return a.pct-b.pct;});
  return {k:best,v:bankVoorstel(best,nog),t:nog.map(function(x){return ONDW[x.k].t;}),leeg:!X.length};}
/* grof onderwerp van de kant-en-klare toetsen naar de onderwerpen van de vragenbank (koppel), of hetzelfde id */
function bankFijn(k){return (BKOP[k]||[k]).filter(function(i){return !BK||BK.ond[i];});}
/* na een toets: de zwakste onderwerpen (hooguit 6) klaarzetten, op het niveau van die toets; bij meer dan 3 onderwerpen 1 vraag per onderwerp */
function tSter(k){var d=D[k];return d.op?d.s:+(/^(\d)-ster/.exec(d.t)||[0,0])[1];}
function bankVoorstel(k,nog){var ids=[],d=D[k];nog.forEach(function(x){(d.op?[x.k]:bankFijn(x.k)).forEach(function(i){if(ids.indexOf(i)<0)ids.push(i);});});
  ids=ids.slice(0,6);return {ids:ids,s:tSter(k)||bz.s,n:ids.length>3?1:2};}
function bankKnop(v,tx){return '<button class="btn" type="button" data-bpre="'+escA(v.ids.join(","))+'" data-bs="'+v.s+'" data-bn="'+v.n+'">'+tx+' <i aria-hidden="true">→</i></button>';}
/* na de uitslag (Joost, 12 dec 2026): meteen een nieuwe oefentoets over de onderwerpen die nog niet goed gingen. De leerling kiest niveau en soort vragen; de vragen komen uit de vragenbank en worden weer nagekeken. Ging alles goed, dan alle onderwerpen een niveau hoger. */
var CTA=null,BKNA=null;
function bankCta(nog){var d=D[cur],v,alles=!nog.length;
  if(alles){var X=[];try{X=ovzData();}catch(e){}v=bankVoorstel(cur,X);v.s=Math.min(3,(v.s||1)+1);}else v=bankVoorstel(cur,nog);
  if(!v.ids.length)return "";CTA={ids:v.ids,n:v.n,s:v.s,soort:bz.soort||"alles"};
  var h='<div class="tbcta" id="tbcta"><div class="tbc-kop"><b>'+(alles?'Alles ging goed. Probeer een moeilijkere toets.':'Maak een nieuwe oefentoets over wat je nog moet oefenen')+'</b><small>'+v.ids.length+(v.ids.length>1?' onderwerpen':' onderwerp')+', '+v.n+(v.n>1?' vragen':' vraag')+' per onderwerp. De vragen zijn nieuw en worden weer nagekeken.</small></div>';
  h+='<div class="tbc-rij" role="radiogroup" aria-label="Niveau"><span class="tbc-l" aria-hidden="true">Niveau</span>'+[1,2,3].map(function(s){return '<label class="tbc'+(CTA.s===s?' aan':'')+'"><input type="radio" name="cs" value="'+s+'"'+(CTA.s===s?' checked':'')+'><span class="tbster" aria-hidden="true">'+"★★★".slice(0,s)+'<i>'+"★★★".slice(s)+'</i></span><span class="sr">'+SNAAM[s]+'</span></label>';}).join("")+'</div>';
  h+='<div class="tbc-rij" role="radiogroup" aria-label="Soort vragen"><span class="tbc-l" aria-hidden="true">Soort</span>'+SOORT.map(function(x){return '<label class="tbc'+(CTA.soort===x[0]?' aan':'')+'"><input type="radio" name="cso" value="'+x[0]+'"'+(CTA.soort===x[0]?' checked':'')+'>'+x[1]+'</label>';}).join("")+'</div>';
  return h+'<div class="tbc-go"><button class="btn" type="button" data-bcta="1">Maak mijn nieuwe oefentoets <i aria-hidden="true">→</i></button><button class="tbc-zelf" type="button" data-bpre="'+escA(v.ids.join(","))+'" data-bs="'+v.s+'" data-bn="'+v.n+'">Zelf onderwerpen kiezen</button></div><p class="tbc-st" role="status"></p></div>';}
function ctaMaak(){if(!CTA)return;bz.sel=CTA.ids.slice();bz.s=CTA.s;bz.soort=CTA.soort;bz.n=CTA.n;bzBewaar();
  if(BK){bz.sel=bz.sel.filter(function(i){return BK.ond[i];});bankMaak();return;}
  var f=document.querySelector(".tbc-st");if(f)f.textContent="Vragen laden…";BKNA=ctaMaak;bankHaal();}
/* diepe link: toets.html#maat&h=<map>&soort=rek|theorie&ond=a,b&s=2 (bijvoorbeeld vanaf de SE-pagina) */
var BPRE=null;
function bankLink(){var m=/^#maat(.*)$/.exec(location.hash);if(!m)return false;var p={};
  m[1].split("&").forEach(function(x){var i=x.indexOf("=");if(i>0)p[x.slice(0,i)]=decodeURIComponent(x.slice(i+1));});
  if(/^[123]$/.test(p.s||""))bz.s=+p.s;if(/^[123]$/.test(p.n||""))bz.n=+p.n;
  if(p.h||p.soort||p.ond){BPRE=p;bz.soort="alles";}bzBewaar();return true;}
function bankPre(){if(!BPRE||!BK)return;var p=BPRE,o=p.ond?p.ond.split(","):null;BPRE=null;
  bz.sel=BK.lijst.filter(function(i){var x=BK.ond[i];return (!o||o.indexOf(i)>=0)&&(!p.h||x.map===p.h)&&(p.soort!=="rek"||x.rek)&&(p.soort!=="theorie"||!x.rek);});BKLAAR=bz.sel.length?1:0;bzBewaar();}
function bankKaart(fout){var a=D.op&&st.op,g=a&&a.done?cijferVan("op"):null,
  h='<section class="tbank" id="tbank" aria-labelledby="tbk"><div class="eyebrow">Oefen wat jij nodig hebt</div><h2 id="tbk">Toets op maat</h2><p class="tbintro">Kies de onderwerpen die je nog lastig vindt en hoe moeilijk de vragen zijn. Je krijgt een toets met alleen die onderwerpen.</p>';
  if(a)h+='<div class="tblaatst"><span class="tbl-tx"><b>'+(a.done?"Je laatste toets op maat":"Je toets op maat is nog niet af")+'</b><small>'+esc(D.op.sub)+'</small></span>'+(g!=null?'<span class="tcijfer" aria-label="Je cijfer">'+g.toFixed(1).replace(".",",")+'</span>':'')+'<button class="btn ghost" type="button" data-bopen="1">'+(a.done?"Bekijk":"Ga verder")+' <i aria-hidden="true">→</i></button></div>';
  if(!BK){if(fout)return h+'<p class="tbfout" role="status">De vragen konden niet geladen worden. Kijk of je internet hebt.</p><button class="btn ghost" type="button" data-bhaal="1">Probeer opnieuw</button></section>';
    bankHaal();return h+'<p class="muted" role="status">Vragen laden…</p></section>';}
  var adv=BKLAAR&&bankSel().length?false:bankAdvies();
  if(adv===false)h+='<div class="tbklaar" id="tbklaar"><p><b>Klaargezet:</b> <span class="tbkt">'+esc(bankInfo())+'</span></p><button class="btn" type="button" data-bmaak="1">Maak deze toets <i aria-hidden="true">→</i></button><small>Of pas je keuze hieronder aan.</small></div>';
  h+='<div class="tbstap"><h3><span class="tbn" aria-hidden="true">1</span>Kies je onderwerpen</h3>';
  if(adv===false);else if(!adv)h+='<p class="tbtip">Tip: maak eerst een kant-en-klare oefentoets. Daarna zie je hier welke onderwerpen je nog moet oefenen.</p>';
  else if(adv.t.length)h+='<div class="tbadvies"><p><b>Uit je '+esc(D[adv.k].t.split(" · ")[0])+':</b> nog oefenen: '+adv.t.map(esc).join(", ")+'.</p>'+(adv.v.ids.length?bankKnop(adv.v,"Zet een toets klaar"):'')+'</div>';
  else if(!adv.leeg)h+='<div class="tbadvies goed"><p><b>Uit je '+esc(D[adv.k].t.split(" · ")[0])+':</b> alles ging goed. Kies hieronder een hoger niveau.</p></div>';
  h+='<div class="tbsnel" role="group" aria-label="Snel kiezen">'+[["alles","Alles"],["rek","Alleen rekenen"],["theorie","Alleen theorie"],["niets","Niets"]].map(function(x){return '<button type="button" data-bq="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
  BK.kop.forEach(function(k){
    if(BK.kop.length>1)h+='<h4 class="tbhk">Hoofdstuk '+esc(k.h)+' · '+esc(k.t)+'</h4>';
    h+='<div class="tbpars">';
    BK.pars.forEach(function(p){if(p.map!==k.map)return;var ids=BK.lijst.filter(function(i){return BK.ond[i].par===p.id&&BK.ond[i].map===k.map;}),n=ids.filter(function(i){return bz.sel.indexOf(i)>=0;}).length;if(!ids.length)return;
      h+='<fieldset class="tbpar"><legend><span class="tbpn">'+esc(p.id)+'</span>'+esc(p.t)+'</legend><span class="tbcnt" data-bt="1">'+(n?n+" gekozen":"")+'</span>'+ids.map(function(i){var o=BK.ond[i];
        return '<label class="tbo"><input type="checkbox" data-bo="'+escA(i)+'"'+(bz.sel.indexOf(i)>=0?" checked":"")+'><span>'+esc(o.t)+'</span>'+(o.rek?'<em>rekenen</em>':'')+'</label>';}).join("")+'</fieldset>';});
    h+='</div>';});
  h+='</div><div class="tbstap"><h3 id="tbsk"><span class="tbn" aria-hidden="true">2</span>Kies je niveau</h3><div class="tbniv" role="radiogroup" aria-labelledby="tbsk">'+[1,2,3].map(function(s){
      return '<label class="tbs'+(bz.s===s?" aan":"")+'"><input type="radio" name="bs" value="'+s+'"'+(bz.s===s?" checked":"")+'><span class="tbster" aria-hidden="true">'+"★★★".slice(0,s)+'<i>'+"★★★".slice(s)+'</i></span><b>'+SNAAM[s]+'</b><small>'+SUIT[s]+'</small></label>';}).join("")+'</div></div>';
  h+='<div class="tbstap"><h3 id="tbsok"><span class="tbn" aria-hidden="true">3</span>Welke soort vragen?</h3><div class="tbsoort" role="radiogroup" aria-labelledby="tbsok">'+SOORT.map(function(x){
      return '<label class="tba tbso'+(bz.soort===x[0]?" aan":"")+'"><input type="radio" name="bso" value="'+x[0]+'"'+(bz.soort===x[0]?" checked":"")+'><b>'+x[1]+'</b><span>'+x[2]+'</span></label>';}).join("")+'</div></div>';
  h+='<div class="tbstap"><h3 id="tbnk"><span class="tbn" aria-hidden="true">4</span>Hoeveel vragen per onderwerp?</h3><div class="tbaant" role="radiogroup" aria-labelledby="tbnk">'+[1,2,3].map(function(n){
      return '<label class="tba'+(bz.n===n?" aan":"")+'"><input type="radio" name="bn" value="'+n+'"'+(bz.n===n?" checked":"")+'><b>'+n+'</b><span>'+(n>1?"vragen":"vraag")+'</span></label>';}).join("")+'</div></div>';
  return h+'<div class="tbgo"><p id="tbinfo" role="status">'+esc(bankInfo())+'</p><button class="btn" type="button" id="tbmaak">Maak mijn toets <i aria-hidden="true">→</i></button></div></section>';}
function bankVinkjes(){var el=document.getElementById("tbank");if(!el)return;
  [].forEach.call(el.querySelectorAll("[data-bo]"),function(c){c.checked=bz.sel.indexOf(c.dataset.bo)>=0;});
  [].forEach.call(el.querySelectorAll(".tbs,.tba"),function(l){l.classList.toggle("aan",l.querySelector("input").checked);});
  [].forEach.call(el.querySelectorAll(".tbpar"),function(fs){var n=fs.querySelectorAll("input:checked").length;fs.querySelector("[data-bt]").textContent=n?n+" gekozen":"";});
  var f=document.getElementById("tbinfo");if(f){f.textContent=bankInfo();f.classList.remove("fout");}
  var kl=el.querySelector(".tbkt");if(kl)kl.textContent=bankInfo();}
app.addEventListener("change",function(e){var t=e.target;if(!CTA||!t.closest||!t.closest("#tbcta"))return;
  if(t.name==="cs")CTA.s=+t.value;else if(t.name==="cso"&&t.value in SOK)CTA.soort=t.value;else return;
  [].forEach.call(document.querySelectorAll("#tbcta .tbc"),function(l){l.classList.toggle("aan",l.querySelector("input").checked);});
  var f=document.querySelector(".tbc-st"),z=BK?CTA.ids.filter(function(i){return BK.ond[i]&&!heeftSoort(i,CTA.soort);}).length:0;
  if(f)f.textContent=z?"Bij "+z+(z>1?" van deze onderwerpen zijn":" van deze onderwerpen is")+" geen "+GEEN[CTA.soort]+". Daar krijg je een andere soort vraag.":"";});
app.addEventListener("click",function(e){var t=e.target.closest("[data-bq],[data-bpre],#tbmaak,[data-bmaak],[data-bopen],[data-bhaal],[data-bnieuw],[data-bcta]");if(!t)return;
  if(t.dataset.bcta){ctaMaak();return;}
  if(t.id==="tbmaak"||t.dataset.bmaak){bankMaak();return;}
  if(t.dataset.bopen){open("op");window.scrollTo(0,0);return;}
  if(t.dataset.bhaal){bankToon();return;}
  if(t.dataset.bnieuw){home();bankNaar();return;}
  if(t.dataset.bpre){bz.sel=t.dataset.bpre.split(",");if(/^[123]$/.test(t.dataset.bs||""))bz.s=+t.dataset.bs;if(/^[123]$/.test(t.dataset.bn||""))bz.n=+t.dataset.bn;BKLAAR=1;bzBewaar();
    if(cur||!document.getElementById("tbank"))home();else bankToon();bankNaar();return;}
  if(!BK)return;var q=t.dataset.bq;bz.sel=q==="niets"?[]:BK.lijst.filter(function(i){return q==="alles"||(q==="rek")===BK.ond[i].rek;});bzBewaar();bankVinkjes();});
app.addEventListener("change",function(e){var t=e.target;if(!t.closest||!t.closest("#tbank"))return;
  if(t.dataset.bo!=null){var i=bz.sel.indexOf(t.dataset.bo);if(t.checked&&i<0)bz.sel.push(t.dataset.bo);else if(!t.checked&&i>=0)bz.sel.splice(i,1);}
  else if(t.name==="bs")bz.s=+t.value;else if(t.name==="bn")bz.n=+t.value;else if(t.name==="bso"&&t.value in SOK)bz.soort=t.value;else return;
  bzBewaar();bankVinkjes();});
"""
MAAT = r"""/* ---------- toets op maat: de leerling kiest onderwerpen, de AI van de Worker maakt de vragen uit de lesstof ---------- */
var MKEY="__MKEY__",MVAK="__MVAK__",MT=__MT__,mz={sel:[],n:12,q:null},mBusy=0,mTm=null;
function maatAan(){return !!(window.GV_NK&&GV_NK.enabled&&GV_NK.maak);}
function maatBewaar(){try{localStorage.setItem(MKEY,JSON.stringify(mz));}catch(e){}}
function maatBouw(q){var d={t:"Toets op maat",th:"",rk:"",sub:"",maat:1,min:q.min,mc:q.mc,open:q.open,rek:[]};d.ao=d.open.slice();D.maat=d;}
function maatLaad(){try{var x=JSON.parse(localStorage.getItem(MKEY));if(x&&x.sel)mz=x;}catch(e){}if(mz.q&&mz.q.mc&&mz.q.mc.length)maatBouw(mz.q);else{mz.q=null;delete st.maat;}}
function maatKaart(){if(!maatAan())return "";
  var a=D.maat&&st.maat,hs={},g=a&&a.done?cijferVan("maat"):null;
  var h='<section class="card tmaat" aria-labelledby="tmk"><div class="eyebrow">Zelf kiezen</div><h2 id="tmk">Toets op maat</h2><p class="muted">Kies de onderwerpen die jij lastig vindt. De AI maakt daar een nieuwe toets over. Zo oefen je alleen wat jij nodig hebt.</p>';
  if(a)h+='<button class="btn ghost" data-mopen="1">'+(a.done?"Bekijk je laatste toets op maat"+(g==null?"":" (cijfer "+g.toFixed(1).replace(".",",")+")"):"Ga verder met je toets op maat")+' →</button>';
  MT.forEach(function(x,i){var k=x[0].split(".")[0];(hs[k]=hs[k]||[]).push(i);});
  h+='<div class="tmblokken">'+Object.keys(hs).map(function(k){var n=hs[k].filter(function(i){return mz.sel.indexOf(i)>=0;}).length;
    return '<details class="tmblok"'+(n?" open":"")+'><summary><b>Hoofdstuk '+k+'</b><span class="muted" data-cnt="1">'+n+' van '+hs[k].length+' gekozen</span></summary><div class="tmlijst">'+
      hs[k].map(function(i){return '<label><input type="checkbox" data-m="'+i+'"'+(mz.sel.indexOf(i)>=0?" checked":"")+'><span>'+esc(MT[i][1])+'</span></label>';}).join("")+'</div></details>';}).join("")+'</div>';
  return h+'<div class="tmrij"><label for="mN">Aantal meerkeuzevragen</label><select id="mN">'+[8,12,16].map(function(n){return '<option'+(mz.n===n?" selected":"")+'>'+n+'</option>';}).join("")+'</select><button class="btn" id="mGo">Maak mijn toets</button></div><p id="mFout" role="status"></p></section>';}
function maatMis(msg){home();var f=document.getElementById("mFout");if(!f)return;f.textContent=msg+" Je kunt wel een oefen-SE hierboven maken.";f.scrollIntoView({block:"center"});}
function maatStart(){if(mBusy)return;var f=document.getElementById("mFout");
  if(!mz.sel.length){f.textContent="Kies eerst minstens één onderwerp.";return;}
  if(st.maat&&!st.maat.done&&!confirm("Je hebt nog een toets op maat die niet af is. Die verdwijnt als je een nieuwe maakt. Doorgaan?"))return;
  var w={};mz.sel.forEach(function(i){w[MT[i][2]]=1;});w=Object.keys(w).map(Number).sort(function(a,b){return a-b;});
  var stap=0,tx=["De AI zoekt vragen bij je onderwerpen…","De vragen worden gecontroleerd met de lesstof…","Bijna klaar: een laatste controle…"];
  mBusy=1;clearInterval(timer);cur=null;
  app.innerHTML='<div class="card tmwacht" role="status" aria-live="polite"><div class="tmdots" aria-hidden="true"><i></i><i></i><i></i></div><h2>Je toets wordt gemaakt</h2><p id="mMsg" class="muted">'+tx[0]+'</p><p class="muted" style="font-size:13.5px">Dit duurt ongeveer een minuut. Laat deze pagina open.</p></div>';
  window.scrollTo(0,0);clearInterval(mTm);mTm=setInterval(function(){stap=Math.min(stap+1,2);var m=document.getElementById("mMsg");if(m)m.textContent=tx[stap];},18000);
  GV_NK.maak({onderwerpen:w,mc:mz.n,open:2,vak:MVAK}).then(function(r){mBusy=0;clearInterval(mTm);
    if(r.status!=="ok"){maatMis(r.melding||"De toets kon nu niet gemaakt worden.");return;}
    var mc=r.mc.filter(function(q){return q&&q.v&&q.j&&q.f&&q.f.length===3;}).map(function(q){return {v:q.v,o:[q.j].concat(q.f),j:0,u:q.u||"",h:q.h};});
    if(!mc.length){maatMis("De toets kon nu niet gemaakt worden.");return;}
    var op=(r.open||[]).filter(function(q){return q&&q.v&&q.punten&&q.punten.length;}).map(function(q,i){var g=q.punten.map(function(x){return {t:x.t,p:x.p};});
      return {nr:mc.length+i+1,p:g.reduce(function(a,x){return a+x.p;},0),v:q.v,g:g,h:[q.h]};});
    mz.q={mc:mc,open:op,min:Math.round(mc.length*1.25)+op.length*3};maatBewaar();maatBouw(mz.q);start("maat",true);});}
app.addEventListener("click",function(e){if(e.target.closest("#mGo")){maatStart();return;}if(e.target.closest("[data-mopen]")){open("maat");window.scrollTo(0,0);}});
app.addEventListener("change",function(e){var t=e.target;
  if(t.id==="mN"){mz.n=+t.value;maatBewaar();return;}
  if(!t.dataset||t.dataset.m==null)return;var i=+t.dataset.m,p=mz.sel.indexOf(i);
  if(t.checked&&p<0)mz.sel.push(i);else if(!t.checked&&p>=0)mz.sel.splice(p,1);maatBewaar();
  var d=t.closest("details");d.querySelector("[data-cnt]").textContent=d.querySelectorAll("input:checked").length+" van "+d.querySelectorAll("input").length+" gekozen";
  var f=document.getElementById("mFout");if(f)f.textContent="";});
"""
_M = C.get("maat")
MAAT = MAAT.replace("__MKEY__", _M["key"]).replace("__MVAK__", _M["vak"]).replace("__MT__", json.dumps(_M["onderwerpen"], ensure_ascii=False)) if _M else 'function maatKaart(){return "";}\nfunction maatLaad(){}\n'
HOME += MAAT
# ---------- toets op maat uit de vragenbank (12 dec 2026) ----------
# bank: lijst met mappen ["j3h3"], of dict(maps=[...], koppel={onderwerp van toetsen.json: [onderwerpen van de bank]}, terug2=(link, tekst) voor wie via ?van=se komt).
# De vragen staan in economie/<map>/vragenbank.json (gemaakt met economie/vragenbank.py). Sleutel: eco-maat-<naam>-v1. Diepe link: toets.html#maat&h=<map>&soort=rek|theorie&ond=a,b&s=1|2|3
_B = C.get("bank")
if _B:
    _B = dict(maps=_B) if isinstance(_B, list) else _B
    _ids = {}
    for _m in _B["maps"]:
        _vb = json.load(open(os.path.join(ECO, _m, "vragenbank.json"), encoding="utf-8"))
        assert _vb["vragen"], ("lege vragenbank", _m)
        for _o in _vb["onderwerpen"]:
            assert _o["id"] not in _ids, ("onderwerp staat in twee banken", _o["id"], _m, _ids.get(_o["id"]))
            _ids[_o["id"]] = _m
    _kop = _B.get("koppel", {})
    for _k, _v in _kop.items():
        assert _k in J.get("onderwerpen", {}), ("koppel: onbekend onderwerp van de toetsen", _k)
        for _i in _v:
            assert _i in _ids, ("koppel: onbekend onderwerp van de bank", _i)
    _los = [_i for _i in _ids if not any(_i in _v for _v in _kop.values()) and _i not in J.get("onderwerpen", {})]
    if _los:
        print("LET OP: bankonderwerpen zonder koppeling met de onderwerpen van de toetsen:", ", ".join(_los))
    BANK = BANKJS.replace("__BKEY__", "eco-maat-%s-v1" % name).replace("__BMAPS__", json.dumps(_B["maps"])).replace("__BKOP__", json.dumps(_kop, ensure_ascii=False))
    BANK = BANK.replace("__TERUG1__", json.dumps(list(C["terug"]), ensure_ascii=False)).replace("__TERUG2__", json.dumps(list(_B.get("terug2", C["terug"])), ensure_ascii=False))
    HOME += BANK
    HOME = rep(HOME, """'<section class="tsec" aria-labelledby="tkies"><div class="eyebrow">'+(ks.length>1?"Kies zelf":"De toets")+'</div><h2 id="tkies">'+(ks.length>1?(__SE__?"Alle oefen-SE's":"Alle oefentoetsen"):esc(tNaam(ks[0])))+'</h2><div class="pick">'""",
               """'<section class="tsec" aria-labelledby="tkies"><div class="eyebrow">Kijk waar je staat</div><h2 id="tkies">Kant-en-klare oefentoetsen</h2><p class="tbintro">Maak eerst een kant-en-klare oefentoets. Na het nakijken zie je per onderwerp wat je al kunt en wat je nog moet oefenen.</p><div class="pick">'""")
    HOME = rep(HOME, "app.innerHTML=h+'</div></section>'+(mijn?'':persKaart(null))", "app.innerHTML=h+'</div></section>'+bankKaart()+(mijn?'':persKaart(null))")
    HOME = rep(HOME, """<a class="tterug" href="__TERUG__">← __TERUGTX__</a>""", """<a class="tterug" href="'+escA(TERUGL[0])+'">← '+esc(TERUGL[1])+'</a>""")
else:
    HOME += 'function bankLaad(){}\nfunction bankCta(){return "";}\nfunction OW(){return ONDW;}\n'
_P = C.get("persoonlijk")
PERS = r"""/* ---------- eigen oefen-SE: persoonlijke oefenvragen die de docent voor één leerling maakte (economie/herkansing). Namen staan niet in de repo, alleen in de link van de docent en op het apparaat. ---------- */
var PK="__PKEY__",PURL="__PURL__",PPRE="__PPRE__";
function persMijn(){if(!PURL)return null;try{var x=JSON.parse(localStorage.getItem(PK));if(x&&/^[a-z0-9]{3,12}$/.test(x.l))return x;}catch(e){}
  /* wie zijn link al eerder opende, heeft wel voortgang maar nog geen naam op dit apparaat */
  try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(PPRE)===0&&/^[a-z0-9]{3,12}$/.test(k.slice(PPRE.length)))return {l:k.slice(PPRE.length)};}}catch(e){}return null;}
function persUrl(x){return PURL+"oefen.html?l="+encodeURIComponent(x.l)+(x.n?"&n="+encodeURIComponent(x.n):"");}
function persKaart(x){if(!PURL)return "";
  if(x)return '<a class="tpers mijn" href="'+escA(persUrl(x))+'"><span class="tpers-tx"><span class="eyebrow">Voor jou gemaakt</span><b>Jouw eigen oefen-SE</b><span>'+(x.n?'Gemaakt voor '+esc(x.n)+'. ':'')+'Vragen over wat jij nog lastig vindt. De AI kijkt je antwoorden na.</span></span><span class="go">Open <i aria-hidden="true">→</i></span></a>';
  return '<section class="tpers" aria-labelledby="tpk"><div class="eyebrow">Voor jou gemaakt</div><h2 id="tpk">Eigen oefen-SE</h2><p class="muted">Heeft meneer Boersen een oefen-SE voor jou gemaakt? Open de link die je van hem kreeg. Of vul hier je code in.</p>'
    +'<form class="tpcode" id="tpf" novalidate><label for="tpc">Jouw code</label><span class="tprij"><input id="tpc" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="12" placeholder="bijvoorbeeld a1b2c3"><button class="btn" type="submit">Open</button></span></form><p id="tpm" role="status"></p></section>';}
app.addEventListener("submit",function(e){if(e.target.id!=="tpf")return;e.preventDefault();
  var c=(document.getElementById("tpc").value||"").toLowerCase().replace(/[^a-z0-9]/g,""),m=document.getElementById("tpm");
  if(!c){m.textContent="Vul eerst je code in.";return;}
  function ga(){try{localStorage.setItem(PK,JSON.stringify({l:c}));}catch(x){}location.href=persUrl({l:c});}
  fetch(PURL+"data.json").then(function(r){return r.json();}).then(function(d){if(d&&d.leerlingen&&d.leerlingen[c])ga();else m.textContent="Deze code ken ik niet. Kijk of je hem goed hebt overgenomen, of vraag meneer Boersen.";}).catch(ga);});
"""
HOME += PERS.replace("__PKEY__", _P["key"] if _P else "").replace("__PURL__", _P["map"] if _P else "").replace("__PPRE__", _P["pre"] if _P else "")
PAGER = r"""/* ---------- één vraag tegelijk: Vorige, Volgende en een overzicht van alle vragen met Inleveren ---------- */
function pqs(){return [].slice.call(app.querySelectorAll(".card.q"));}
function pOpen(){return pqs().filter(function(c){return pAf(c)!=="af";}).length;}
function pAf(c){var v=[].slice.call(c.querySelectorAll("input.num,textarea[data-o]")),g=[].slice.call(c.querySelectorAll(".opts,.stepper")),n=v.length+g.length,
  k=v.filter(function(x){return x.value.trim();}).length+g.filter(function(x){return x.querySelector('[aria-checked=true],[aria-pressed=true]');}).length;
  return !n||k===n?"af":k?"half":"";}
function pager(){var qs=pqs(),deel="",a=st[cur];
  [].forEach.call(app.children,function(el){if(el.tagName==="H2"){deel=el.textContent;el.hidden=true;}else if(el.classList.contains("q"))el.dataset.deel=deel;});
  qs.forEach(function(c,i){c.tabIndex=-1;c.setAttribute("aria-label","Vraag "+(i+1)+" van "+qs.length);});
  var p=+a.pos||0;pGa(p>=0&&p<qs.length?p:0,true);}
function pGa(i,stil){var qs=pqs(),o=document.getElementById("tovz"),u=document.querySelector(".tuitleg");if(!qs.length)return;
  if(i>=qs.length){pOvz();return;}i=Math.max(0,i);st[cur].pos=i;save();o.hidden=true;document.body.classList.remove("ovz-open");
  qs.forEach(function(c,j){c.classList.toggle("toon",j===i);});
  var c=qs[i],d=document.getElementById("tdeel");if(d)d.textContent=c.dataset.deel||REK;if(u)u.hidden=i>0;
  document.getElementById("pv").disabled=i===0;document.getElementById("pnr").textContent="Vraag "+(i+1)+" van "+qs.length;
  var vo=document.getElementById("pvo");vo.innerHTML=i===qs.length-1?'Klaar <i aria-hidden="true">→</i>':'Volgende <i aria-hidden="true">→</i>';
  if(!stil){window.scrollTo(0,0);c.focus({preventScroll:true});}}
function pOvz(){var qs=pqs(),o=document.getElementById("tovz"),m=missing(),cur0=+st[cur].pos||0;
  qs.forEach(function(c){c.classList.remove("toon");});var u=document.querySelector(".tuitleg");if(u)u.hidden=true;
  var d=document.getElementById("tdeel");if(d)d.textContent="Overzicht";document.body.classList.add("ovz-open");
  o.querySelector(".tovz-grid").innerHTML=qs.map(function(c,j){var s=pAf(c);return '<button type="button" class="tq '+s+(j===cur0?" hier":"")+'" data-pq="'+j+'" aria-label="Vraag '+(j+1)+(s==="af"?", beantwoord":s==="half"?", half beantwoord":", nog niet beantwoord")+'">'+(j+1)+'</button>';}).join("");
  var vn=pOpen();o.querySelector(".tovz-st").textContent=m?(vn?"Nog niet af: "+vn+" van de "+qs.length+" vragen. Tik op een vraag om hem te maken.":"Er staat nog een antwoord open. Tik op een vraag om hem na te kijken."):"Je hebt alles beantwoord. Kijk het nog eens na, of lever in.";
  o.hidden=false;window.scrollTo(0,0);o.focus({preventScroll:true});}
app.addEventListener("click",function(e){if(!cur||!st[cur]||st[cur].done)return;
  var t=e.target.closest("#pv,#pvo,#pnr,[data-pq],#pterug");if(!t)return;var p=+st[cur].pos||0;
  if(t.id==="pv")pGa(p-1);else if(t.id==="pvo")pGa(p+1);else if(t.id==="pnr")pOvz();else if(t.id==="pterug")pGa(p);else pGa(+t.dataset.pq);});
"""
HOME += PAGER
HOME = HOME.replace("__TERUG__", C["terug"][0]).replace("__TERUGTX__", C["terug"][1]).replace("__CTX__", CTX).replace("__KOP__", "Oefen-SE" if SE_TOETS else "Oefentoetsen").replace("__SE__", "true" if SE_TOETS else "false")
h0, h1 = s.index("function home(){"), s.index('app.addEventListener("click",function(e){\n  var p=e.target.closest(".pk")')
s = s[:h0] + HOME + s[h1:]
_i = s.index("</style>")
s = s[:_i] + r"""/* ---------- keuzescherm (1 dec 2026): in de stijl van de SE-pagina's: foto-hero, rustige rijen, eigen oefen-SE, toets op maat als slotblok ---------- */
.thero{position:relative;isolation:isolate;overflow:hidden;border-radius:28px;margin:0 0 30px;color:#f6f0e6;background:var(--green-2);min-height:clamp(380px,56vw,470px);display:flex;flex-direction:column}
.thero-img{position:absolute;inset:0;z-index:-2;background:url(../img/toets.jpg) center 40%/cover;transform:scale(1.06);animation:thIn 1.4s var(--ease-out) forwards}
.thero:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(18,58,48,.62) 0%,rgba(18,58,48,.42) 30%,rgba(18,58,48,.86) 68%,rgba(18,58,48,.97) 100%)}
@keyframes thIn{to{transform:scale(1)}}
.ttop{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px clamp(18px,4vw,34px)}
.tbrand{font:700 19px Fraunces,Georgia,serif;color:#f6f0e6;text-decoration:none;white-space:nowrap}.tbrand span{color:var(--coral)}
.tterug{font-size:14.5px;font-weight:600;color:rgba(246,240,230,.82);text-decoration:none;padding:10px 0;text-align:right}.tterug:hover{color:#fff}
.thero-in{margin-top:auto;padding:0 clamp(18px,4vw,34px) clamp(22px,4vw,34px)}
.thero .eyebrow{color:var(--coral)}
.thero h1{font-size:clamp(46px,9vw,76px);font-weight:700;line-height:.95;margin-top:12px;color:#f6f0e6}
.thero p{margin:14px 0 0;max-width:42ch;font-size:17px;color:rgba(246,240,230,.86)}
.tregels{list-style:none;margin:16px 0 0;padding:0;display:flex;gap:8px;flex-wrap:wrap}
.tregels li{font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.26);background:rgba(255,255,255,.08);color:#f6f0e6;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.tcta{display:inline-flex;align-items:center;gap:10px;margin-top:22px;min-height:52px;padding:12px 22px;border:0;border-radius:999px;background:var(--coral);color:#3a1412;font:700 16px Inter,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(255,141,144,.28);transition:transform .2s var(--ease-out)}
.tcta i,.pk .go i,.tpers .go i,.tnav i{font-style:normal;transition:transform .2s var(--ease-out)}
.tcta:active{transform:scale(.97)}
@media(hover:hover) and (pointer:fine){.tcta:hover i,.pk:hover .go i,.tpers.mijn:hover .go i{transform:translateX(3px)}}
.tsec{margin-top:8px}.tsec h2,.tpers h2{font-size:clamp(26px,4.4vw,32px);margin:6px 0 16px}
.pick{display:grid;gap:10px;margin:0}
.pk{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 18px;align-items:center;width:100%;padding:16px 18px 16px 16px;border-radius:20px;background:var(--card);border:1px solid var(--line);box-shadow:none;text-align:left;font:inherit;color:inherit;cursor:pointer;transition:transform .2s var(--ease-out),border-color .2s var(--ease-out),box-shadow .2s var(--ease-out)}
.pk .tnr{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--green-2);color:#f6f0e6;font:700 28px/1 Fraunces,Georgia,serif}
.pk .tnr.st{font-size:13px;letter-spacing:.08em;color:#ffd36b}
.pk.nu{border-color:color-mix(in srgb,var(--coral) 70%,var(--line));box-shadow:var(--shadow)}.pk.nu .tnr{background:var(--coral);color:#3a1412}
.pk.af .tnr{background:var(--ok-soft);color:var(--ok)}
.pk .ttx{display:flex;flex-direction:column;gap:4px;min-width:0}
.pk b{font:700 21px/1.15 Fraunces,Georgia,serif;color:var(--green)}
.tnu{font-size:11.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--berry)}
.tster{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--berry)}
.tniv{display:flex;gap:4px 14px;flex-wrap:wrap;font-size:14px;color:var(--muted)}
.tniv em{font-style:normal;font-weight:700;color:var(--ink)}.tniv em:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 5px 1px 3px;background:var(--teal)}.tniv em.v:before{background:var(--berry);margin-left:13px;box-shadow:-10px 0 0 0 var(--berry)}
.pk small{font-size:13.5px;color:var(--muted)}
.tkant{display:flex;align-items:center;gap:14px}
.pk .go{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;padding:10px 16px;border-radius:999px;border:1.5px solid var(--line);font-weight:700;font-size:15px;color:var(--ink)}
.pk.nu .go{background:var(--coral);border-color:var(--coral);color:#3a1412}
.tcijfer{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;border:2px solid var(--ok);font:700 18px Inter,sans-serif;font-variant-numeric:tabular-nums;color:var(--ok)}
.tbezig{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--berry)}
.pk:active{transform:scale(.99)}
@media(hover:hover) and (pointer:fine){.pk:hover{transform:translateY(-2px);border-color:var(--coral);box-shadow:var(--shadow)}}
/* eigen oefen-SE */
.tpers{display:block;margin:34px 0 0;padding:22px;border-radius:22px;border:1px solid var(--line);background:var(--card)}
.tpers>p{max-width:52ch;margin:0 0 14px}
.tpcode label{display:block;font-weight:600;font-size:15px;margin-bottom:6px}
.tprij{display:flex;gap:10px;flex-wrap:wrap}
.tpcode input{flex:1 1 200px;max-width:320px;min-height:48px;border:2px solid var(--line);border-radius:12px;padding:8px 14px;font:17px Inter,sans-serif;letter-spacing:.06em;background:var(--card);color:var(--ink)}
.tpcode input:focus{border-color:var(--teal);outline:none}.tpcode .btn{min-height:48px;padding:0 24px}
#tpm{margin:10px 0 0;font-weight:600;color:var(--berry)}#tpm:empty{display:none}
.tpers.mijn{display:flex;align-items:center;gap:18px;margin:0 0 30px;text-decoration:none;color:#f6f0e6;background:linear-gradient(135deg,var(--teal),var(--green-2));border:0;box-shadow:var(--shadow);transition:transform .2s var(--ease-out)}
.tpers-tx{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.tpers.mijn .eyebrow{color:#ffd0d1}
.tpers.mijn b{font:700 clamp(22px,4vw,28px)/1.1 Fraunces,Georgia,serif}.tpers.mijn .tpers-tx>span:last-child{color:rgba(246,240,230,.86);font-size:15px}
.tpers .go{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;padding:12px 20px;border-radius:999px;background:var(--coral);color:#3a1412;font-weight:700}
.tpers.mijn:active{transform:scale(.99)}
/* toets op maat: slotblok zoals op de SE-pagina */
.tmaat{position:relative;overflow:hidden;isolation:isolate;margin-top:34px;padding:26px;border-radius:24px;background:var(--green-2);border:0;color:#f6f0e6}
.tmaat:before{content:"AI";position:absolute;right:-8px;top:-30px;z-index:-1;font:700 170px/1 Fraunces,Georgia,serif;color:rgba(255,255,255,.06)}
.tmaat .eyebrow{color:var(--coral)}.tmaat h2{margin:6px 0 8px;font-size:clamp(26px,4.4vw,32px);color:#f6f0e6}.tmaat>p{margin:0 0 16px;max-width:52ch;color:rgba(246,240,230,.82)!important}.tmaat>.btn{margin-bottom:14px;color:#f6f0e6;border-color:rgba(255,255,255,.3)}
.tmblokken{display:grid;gap:10px}.tmblok{border:1px solid rgba(255,255,255,.18);border-radius:16px;overflow:hidden;background:rgba(255,255,255,.05)}
.tmblok summary{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:52px;padding:8px 16px;cursor:pointer;list-style:none}.tmblok summary::-webkit-details-marker{display:none}
.tmblok summary b{font:700 18px Fraunces,Georgia,serif;color:#f6f0e6}.tmblok summary span{font-size:13.5px;margin-left:auto;color:rgba(246,240,230,.75)!important}
.tmblok summary:after{content:"+";font:700 20px Inter,sans-serif;color:rgba(246,240,230,.75)}.tmblok[open] summary:after{content:"−"}
.tmlijst{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:2px 14px;padding:4px 12px 12px}
.tmlijst label{display:flex;gap:10px;align-items:center;min-height:44px;padding:4px 6px;border-radius:10px;cursor:pointer;font-size:15px}
.tmlijst input{width:22px;height:22px;flex:none;accent-color:var(--coral)}
.tmrij{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:18px}.tmrij label{font-weight:600;font-size:15px}
.tmrij select{min-height:44px;border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:6px 12px;font:16px Inter,sans-serif;background:rgba(255,255,255,.08);color:#f6f0e6}.tmrij select option{color:#201a14}
.tmrij .btn{margin-left:auto;background:var(--coral);color:#3a1412}
#mFout{margin:10px 0 0;font-weight:600;color:#ffd0d1}#mFout:empty{display:none}
.tmaat :focus-visible{outline-color:var(--coral)}
.tmwacht{margin-top:40px;padding:40px 24px;text-align:center}.tmdots{display:flex;gap:8px;justify-content:center;margin-bottom:14px}
.tmdots i{width:12px;height:12px;border-radius:50%;background:var(--coral);animation:tmd 1.2s ease-in-out infinite}.tmdots i:nth-child(2){animation-delay:.15s}.tmdots i:nth-child(3){animation-delay:.3s}
@keyframes tmd{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}
.tnoot{margin:20px 2px 0;font-size:13.5px;color:var(--muted)}
.leeg{margin:8px 0 0;font-size:14px;font-weight:600;color:var(--bad)}
.mine,.rr b{overflow-wrap:anywhere}
/* ---------- toets maken: één vraag tegelijk ---------- */
.tkop{margin:22px 0 4px}.tkop h1{font-size:clamp(26px,5vw,36px);margin-top:4px}.tkop h1:empty{display:none}.tkop .tuitleg{margin:8px 0 0;font-size:15px;max-width:62ch}
body.examen .card.q{display:none}
body.examen .card.q.toon{display:block;animation:in .28s var(--ease-out) both!important;animation-delay:0s!important}
body.examen .card.q:focus{outline:none}
.tnav{justify-content:space-between;align-items:center;gap:10px}.tnav .btn{min-width:122px}
.tnr-k{min-height:44px;padding:6px 14px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 14.5px Inter,sans-serif;cursor:pointer;white-space:nowrap}
.tnr-k:after{content:" ▾";color:var(--muted)}
.tovz{margin-top:16px}.tovz-st{margin:0;font-weight:600}.tovz:focus{outline:none}
.tovz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:8px;margin:14px 0}
.tq{display:inline-grid;place-items:center;min-height:48px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:700 16px Inter,sans-serif;cursor:pointer;font-variant-numeric:tabular-nums}
.tq.af{background:var(--green-2);border-color:var(--green-2);color:#f6f0e6}.tq.half{border-color:var(--teal);background:var(--sel)}.tq.hier{box-shadow:0 0 0 3px var(--coral)}
.tovz-leg{display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap;font-size:13.5px}.tovz-leg .tq{width:18px;min-height:18px;height:18px;border-radius:5px;cursor:default;margin-left:8px}.tovz-leg .tq:first-child{margin-left:0}
.tovz-knop{display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;margin-top:16px}
body.ovz-open .tnav{display:none}
@media(prefers-reduced-motion:reduce){.thero-img{animation:none;transform:none}.tmdots i{animation:none}}
@media(max-width:600px){.thero{border-radius:22px;margin:0 -4px 24px}.ttop{padding:12px 18px}.tbrand{font-size:17px}.tterug{font-size:13px}.tmaat,.tpers{padding:18px}.tmrij .btn{margin-left:0;flex:1 1 100%}
  .pk{grid-template-columns:auto minmax(0,1fr);gap:4px 14px;padding:14px}.pk .tnr{width:48px;height:48px;font-size:24px;border-radius:14px}.pk .tnr.st{font-size:11px}
  .tkant{grid-column:1/-1;justify-content:space-between;flex-direction:row-reverse;margin-top:6px}.pk .go{flex:1;justify-content:center}.tcijfer{width:44px;height:44px;font-size:15px}
  .tpers.mijn{flex-direction:column;align-items:stretch}.tpers .go{justify-content:center}
  .tnav .btn{min-width:0;padding:10px 14px}.tovz-knop .btn{flex:1 1 100%}}
""" + s[_i:]

# eigen beeld in de hero (AI-illustratie van de docent, <pad>.webp 1600 px en <pad>-s.webp 800 px)
if C.get("img"):
    _i = s.index("</style>")
    s = s[:_i] + ".thero-img{background-image:url(%s.webp)}\n@media(max-width:600px){.thero-img{background-image:url(%s-s.webp)}}\n" % (C["img"], C["img"]) + s[_i:]
    s = rep(s, "Foto: Unsplash.", "Beeld: AI-illustratie.")
if C.get("bank"):
    _i = s.index("</style>")
    s = s[:_i] + BANKCSS + s[_i:]
    s = rep(s, "if(m&&D[m[1]])open(m[1]);else home();", "var bl=bankLink();if(m&&D[m[1]])open(m[1]);else{home();if(bl){setTimeout(bankNaar,60);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setTimeout(bankNaar,150);});}}")

# ---------- toets maken: één vraag tegelijk (1 dec 2026) ----------
s = rep(s, """<div class="eyebrow" style="margin-top:18px">Oefentoets</div><h1>'+esc(d.t.replace("Oefentoets ","Toets "))+'</h1><p class="muted">'""",
        """<header class="tkop"><div class="eyebrow">'+esc(tNaam(cur))+'</div><h1 id="tdeel"></h1><p class="muted tuitleg">'""")
s = rep(s, """'</p>'+(d.mc.length?'<h2>Deel A · Meerkeuze</h2>':'')""", """'</p></header>'+(d.mc.length?'<h2>Deel A · Meerkeuze</h2>':'')""")
s = rep(s, """h+='<div class="stick"><button class="btn" id="hand">Inleveren en nakijken</button></div>';""",
        """h+='<section class="card tovz" id="tovz" tabindex="-1" hidden aria-labelledby="tdeel"><p class="tovz-st"></p><div class="tovz-grid"></div><p class="tovz-leg muted"><span class="tq af"></span>beantwoord <span class="tq half"></span>half <span class="tq"></span>nog open</p><div class="tovz-knop"><button class="btn ghost" type="button" id="pterug">← Terug naar de vraag</button><button class="btn" type="button" id="hand">Inleveren en nakijken</button><button class="btn ghost" type="button" id="home">Stoppen, later verder</button></div></section>'
    +'<nav class="stick tnav" aria-label="Vragen"><button class="btn ghost" type="button" id="pv"><i aria-hidden="true">←</i> Vorige</button><button class="tnr-k" type="button" id="pnr" aria-haspopup="true" title="Alle vragen"></button><button class="btn" type="button" id="pvo"></button></nav>';""")
s = rep(s, "app.innerHTML=h;prog();clearInterval(timer);tick();timer=setInterval(tick,1000);",
        "app.innerHTML=h;document.body.classList.add(\"examen\");pager();prog();clearInterval(timer);tick();timer=setInterval(tick,1000);")
s = rep(s, "function finish(){clearInterval(timer);", "function finish(){document.body.classList.remove(\"examen\",\"ovz-open\");clearInterval(timer);if(st[cur]&&!st[cur].done)st[cur].af=Date.now();")
# melding bij inleveren (taalfout 'vraagen' uit het sjabloon)
s = rep(s, '"Je hebt "+miss+" vraag"+(miss>1?"en":"")+" nog niet beantwoord. Toch inleveren?"', '(pqs().length&&pOpen()?"Nog niet af: "+pOpen()+" van de "+pqs().length+" vragen. Toch inleveren?":"Er staat nog een antwoord open. Toch inleveren?")')

# donkere modus: kleine gekleurde tekst (labels, cijfer, meldingen) kreeg contrast van ongeveer 3:1. Lichtere tinten, alleen voor tekst.
_i = s.index("</style>")
s = s[:_i] + """/* tekstkleuren met genoeg contrast in licht en donker (12 dec 2026) */
:root{--berry-t:#b44147;--bad-t:#c0392b;--ok-t:#1d8a5a;--teal-t:#2f8f86}
:root[data-theme=dark]{--berry-t:#ff8d90;--bad-t:#ff8a80;--ok-t:#6fd39b;--teal-t:#5cc4b9}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--berry-t:#ff8d90;--bad-t:#ff8a80;--ok-t:#6fd39b;--teal-t:#5cc4b9}}
.eyebrow,.pk .go,.q .n,.tnu,.tster,.tbezig,#tpm{color:var(--berry-t)}
.bar .t.low,.grade.bad,.leeg,.tbfout{color:var(--bad-t)}
.pk.af .tnr,.tcijfer{color:var(--ok-t)}
.tbcnt,.tbo em{color:var(--teal-t)}
/* keuzerijen (situaties, stellingen): eerst de zin op een eigen regel, daaronder de knoppen; geen rafelige regels meer (12 dec 2026) */
.stepper.kz>span.muted{flex-basis:100%;color:var(--ink);line-height:1.45}
.stepper.kz+.stepper.kz{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
""" + s[_i:]

# ---------- controle ----------
for gone in ["Geschiedenis", "gv-toets", "HF[", "data/toetsen.js"]:
    assert gone not in s, gone
for need in ['vak:"economie"', C["key"], "../../ai.js", "../../nakijker.js", "t[1-9]"]:
    assert need in s, need

os.makedirs(OUT, exist_ok=True)
# onderdeel.js: vaste balk terug naar het Oefenlab als de leerling via een SE-pagina komt (?od= of ?vse=)
ODJS = '<script src="../onderdeel.js?v=20261212f"></script>\n'
k = s.rfind("</body>")
if "onderdeel.js" not in s and k >= 0:
    s = s[:k] + ODJS + s[k:]
open(os.path.join(OUT, "toets.html"), "w", encoding="utf-8").write(s)
print("economie/%s/toets.html" % name, len(s), "tekens;", ", ".join(T))
