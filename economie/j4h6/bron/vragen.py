# Vragenbank hoofdstuk 6 "De overheid en ons inkomen" (4 mavo, SE H5 + H6) voor de toets op maat.
# Draai: python3 -I economie/j4h6/bron/vragen.py   ->  economie/j4h6/vragenbank.json
# Eén deel testen zonder het echte bestand te overschrijven:
#   python3 -I economie/j4h6/bron/vragen.py --alleen vb6a --uit /tmp/vb6a.json
# Per onderwerp vragen op 1, 2 en 3 sterren. De vragen staan in vb6a.py .. vb6d.py. vb6e.py heeft de aanvullingen van 12 dec 2026.
# Bron van de inhoud: de PowerPoints en werkbladen van de docent (versies 2026, belastingjaar 2025) en de begrippen
# en leerdoelen van de leeromgeving. Nieuw geschreven: andere situaties en getallen dan de werkbladen en de oefentoetsen.
#
# De vijf onderdelen die de docent noemt (12 dec 2026): belastbaar inkomen, box 1, box 3,
# te betalen belasting met de loonheffing, en de theorie. De vier rekenonderdelen hebben rek=True.
import importlib, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py

PARS = [dict(id="6.1", t="Je inkomen wordt belast"), dict(id="6.2", t="Hoeveel belasting betaal je?"),
        dict(id="6.3", t="Eerlijk zullen we alles delen?"), dict(id="6.4", t="Iedereen betaalt mee")]
ONDERWERPEN = [
 dict(id="loonheffing", par="6.1", rek=False, t="Loonheffing, brutoloon en nettoloon",
      tip="Je werkgever houdt elke maand loonheffing in op je brutoloon en draagt die af aan de Belastingdienst. Wat overblijft is je nettoloon. Na het jaar doe je aangifte."),
 dict(id="aangifte", par="6.1", rek=False, t="Aangifte, aanslag en voorheffing",
      tip="Loonheffing is een voorheffing: je betaalt elke maand vooruit. Eén keer per jaar doe je aangifte. Daarna volgt de aanslag van de Belastingdienst: geld terug of bijbetalen."),
 dict(id="aftrek", par="6.1", rek=False, t="Boxen, plusposten en aftrekposten",
      tip="Box 1: inkomen uit werk en eigen woning. Box 3: vermogen. Een aftrekpost maakt je belastbaar inkomen lager. Het eigenwoningforfait en de bijtelling tel je bij je inkomen op."),
 dict(id="belastbaar", par="6.1", rek=True, t="Belastbaar inkomen berekenen",
      tip="Belastbaar inkomen = inkomen + plusposten − aftrekposten. Inkomen: loon, vakantiegeld en 13e maand. Plusposten: eigenwoningforfait en bijtelling. Aftrekposten: hypotheekrente, giften en reiskosten met het ov."),
 dict(id="box1", par="6.2", rek=True, t="Box 1: belasting berekenen met de schijven",
      tip="Vul eerst schijf 1, dan schijf 2 en dan schijf 3. Reken per schijf: (percentage : 100) × het bedrag in die schijf. Tel daarna de schijven op."),
 dict(id="stelsel", par="6.2", rek=False, t="Progressief, proportioneel en degressief",
      tip="Progressief: hoe hoger het inkomen, hoe hoger het percentage belasting. Proportioneel: iedereen betaalt hetzelfde percentage. Degressief: hoe hoger het inkomen, hoe lager het percentage."),
 dict(id="box3", par="6.2", rek=True, t="Box 3: belasting over je vermogen",
      tip="Vermogen − heffingsvrij vermogen = belastbaar vermogen. Daarover reken je het fictief rendement uit. Over dat rendement betaal je belasting."),
 dict(id="korting", par="6.2", rek=False, t="Heffingskortingen",
      tip="Een heffingskorting is een korting op de belasting die je moet betalen. Ze gaat van je belasting af, niet van je loon. Voorbeelden: de algemene heffingskorting en de arbeidskorting."),
 dict(id="tebetalen", par="6.2", rek=True, t="Te betalen belasting en de loonheffing",
      tip="Belasting box 1 + belasting box 3 − heffingskortingen = verschuldigde inkomstenbelasting. Is er meer loonheffing ingehouden? Dan krijg je geld terug. Is er minder ingehouden? Dan betaal je bij."),
 dict(id="herverdelen", par="6.3", rek=False, t="Herverdeling, actieven, inactieven en vergrijzing",
      tip="Actieven werken en betalen belasting en premies. Inactieven krijgen een uitkering of AOW. De i/a-ratio is het aantal inactieven gedeeld door het aantal actieven. Door vergrijzing komen er meer AOW'ers."),
 dict(id="nivel", par="6.3", rek=True, t="Nivelleren en denivelleren",
      tip="Nivelleren: de inkomensverschillen worden kleiner. Denivelleren: de verschillen worden groter. Vergelijk het verschil in procenten: (hoog − laag) : laag × 100."),
 dict(id="beginselen", par="6.4", rek=False, t="Draagkracht, profijt en belastingontduiking",
      tip="Draagkrachtbeginsel: wie meer verdient, betaalt meer. Profijtbeginsel: je betaalt omdat je iets gebruikt, zoals de wegen. Belastingontduiking is strafbaar."),
]
DELEN = ["vb6a", "vb6b", "vb6c", "vb6d", "vb6e"]


def main(argv):
    alleen, uit = None, os.path.join(HIER, "..", "vragenbank.json")
    if "--alleen" in argv:
        alleen = argv[argv.index("--alleen") + 1].split(",")
    if "--uit" in argv:
        uit = argv[argv.index("--uit") + 1]
    b = Bank("j4h6", "6", "De overheid en ons inkomen", PARS, ONDERWERPEN)
    for naam in DELEN:
        if alleen and naam not in alleen:
            continue
        if not os.path.exists(os.path.join(HIER, naam + ".py")):
            print("LET OP: %s.py bestaat nog niet" % naam)
            continue
        importlib.import_module(naam).vul(b)
    importlib.import_module("vbhulp").nabewerken(b)  # namen en de volgorde van stellingen en situaties
    b.schrijf(uit, sterren=None if alleen or "--uit" in argv else os.path.join(HIER, "sterren.json"))


if __name__ == "__main__":
    main(sys.argv[1:])
