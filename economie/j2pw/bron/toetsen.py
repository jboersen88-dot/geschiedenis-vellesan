# Bron van toetsen.json. Draai: python3 -I economie/j2pw/bron/toetsen.py
# Proefwerkweek jaar 2 mavo (16 dec 2026): drie oefentoetsen rekenen (1, 2 en 3 sterren), samengesteld uit de rekenvragen
# van de vragenbanken van H1 t/m H6. Alleen de formules van de oude proefwerkweekpagina: procenten, btw, eigen bedrijf, week/maand en saldo.
import json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from toetshulp import STER_NAAM, _qmin, schrijf_met_onderwerpen

OND = [("j2h1", "eproc"), ("j2h2", "fpct"), ("j2h1", "eloon"), ("j2h2", "fomreken"), ("j2h1", "esaldo"), ("j2h5", "mopslag"),
       ("j2h5", "mcp"), ("j2h6", "obtw"), ("j2h5", "momzet"), ("j2h4", "pwinst"), ("j2h5", "mwinst"), ("j2h4", "pinvest")]
BANK = {m: json.load(open(os.path.join(HIER, "..", "..", m, "vragenbank.json"), encoding="utf-8")) for m in {m for m, _ in OND}}
blokken, toetsen, onderwerpen = {}, {}, {}
for s in (1, 2, 3):
    reks = []
    for m, o in OND:
        q = [x for x in BANK[m]["vragen"] if x["ond"] == o and x["s"] == s and x["soort"] == "reken"]
        assert q, (m, o, s)  # elk onderwerp heeft per niveau een rekenvraag
        q = q[0]
        d = dict(nr=len(reks) + 1, titel=q["titel"], tekst=q.get("tekst", ""), p=q["p"], delen=q["delen"], ond=o)
        if q.get("tabel"):
            d["tabel"] = q["tabel"]
        reks.append(d)
    blokken["mc_s%d" % s], blokken["rek_s%d" % s] = [], reks
    mn = max(20, min(70, int(-(-sum(_qmin(dict(q, soort="reken")) for q in reks) * 1.1 // 5) * 5)))
    toetsen["t%d" % s] = dict(n=s, t=STER_NAAM[s], sub="%d %s · alle formules van jaar 2" % (s, "ster" if s == 1 else "sterren"),
                              ster=s, min=mn, mc="mc_s%d" % s, open=None, rek="rek_s%d" % s)
for m, o in OND:
    x = [y for y in BANK[m]["onderwerpen"] if y["id"] == o][0]
    onderwerpen[o] = dict(t=x["t"], par=x["par"], tip=x["tip"])
schrijf_met_onderwerpen(__file__, blokken, toetsen, onderwerpen)
