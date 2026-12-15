# Bron van toetsen.json voor 3 havo/vwo H2. Draai: python3 -I economie/j3vh2/bron/toetsen.py
# Oefentoets A en B (13 nov 2026, gemaakt uit de wisbordvragen en rekenvoorbeelden van de docent) staan vast in toetsen.json; dit script laat ze staan.
# 15 dec 2026: daarnaast de oefentoetsen van 1, 2 en 3 sterren uit de vragenbank (bron/sterren.json, gemaakt door vragen.py).
import json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from toetshulp import *

J = json.load(open(os.path.join(HIER, "toetsen.json"), encoding="utf-8"))
BLOK = {k: v for k, v in J["blokken"].items() if not k.startswith(("mc_s", "rek_s"))}
TOETSEN = {k: v for k, v in J["toetsen"].items() if not v.get("ster")}
OND = sterren(__file__, BLOK, TOETSEN, "hoofdstuk 2")
schrijf_met_onderwerpen(__file__, BLOK, TOETSEN, OND, eerst=["t3", "t4", "t5", "t1", "t2"])
