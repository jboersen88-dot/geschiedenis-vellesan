# Vragenbank hoofdstuk 5 "Kan de overheid dat regelen?" (4 mavo, SE H5 + H6) voor de toets op maat.
# Draai: python3 -I economie/j4h5/bron/vragen.py   ->  economie/j4h5/vragenbank.json
# Eén deel testen zonder het echte bestand te overschrijven:
#   python3 -I economie/j4h5/bron/vragen.py --alleen vb51 --uit /tmp/vb51.json
# Per onderwerp vragen op 1, 2 en 3 sterren. De vragen staan per paragraaf in vb51.py .. vb54.py. vb55.py heeft de aanvullingen van 12 dec 2026.
# Bron van de inhoud: de PowerPoints van de docent (5.1 t/m 5.4, versies 2026), zijn herhalingsvragen
# en de begrippen en leerdoelen van de leeromgeving. Nieuw geschreven: andere situaties dan de kant-en-klare oefentoetsen.
import importlib, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py

PARS = [dict(id="5.1", t="Overheid, burgers en bedrijven"), dict(id="5.2", t="De overheid en de economie"),
        dict(id="5.3", t="Zijn wij sociaal?"), dict(id="5.4", t="Geld genoeg?")]
ONDERWERPEN = [
 dict(id="sectoren", par="5.1", rek=False, t="Collectieve en particuliere sector",
      tip="Collectieve sector: de overheid en de instellingen van de sociale zekerheid. Die hoeven geen winst te maken. Particuliere sector: bedrijven die winst willen maken."),
 dict(id="goederen", par="5.1", rek=False, t="Collectieve goederen",
      tip="Collectieve goederen regelt de overheid voor iedereen, zoals politie, rechtspraak, straatverlichting en onderwijs. Ze worden betaald met belastinggeld."),
 dict(id="privatiseren", par="5.1", rek=False, t="Marktwerking, aanbesteden, privatiseren en nationaliseren",
      tip="Privatiseren: een taak gaat van de overheid naar een bedrijf. Nationaliseren: de overheid neemt een bedrijf over. Aanbesteden: bedrijven doen een aanbod, het beste aanbod krijgt de opdracht."),
 dict(id="sturen", par="5.1", rek=False, t="Aanmoedigen en ontmoedigen: subsidie en accijns",
      tip="Met subsidie moedigt de overheid gedrag aan. Met accijns ontmoedigt de overheid gedrag. Accijns is extra belasting op bijvoorbeeld alcohol, sigaretten en benzine."),
 dict(id="procent", par="5.1", rek=True, t="Rekenen met procenten",
      tip="Verandering in procenten: (nieuw − oud) : oud × 100. Deel van een geheel in procenten: (deel : geheel) × 100. Een percentage van een bedrag: (percentage : 100) × totaal."),
 dict(id="systemen", par="5.2", rek=False, t="Planeconomie, vrijemarkteconomie en sociale markteconomie",
      tip="Planeconomie: de overheid bepaalt alles. Vrijemarkteconomie: vraag en aanbod bepalen de prijs, de overheid stuurt weinig. Nederland is een sociale markteconomie: veel marktwerking, maar de overheid stuurt bij."),
 dict(id="advies", par="5.2", rek=False, t="CBS, CPB en SER",
      tip="Het CBS verzamelt cijfers. Het CPB rekent plannen door. In de SER geven werkgevers en werknemers samen advies aan de overheid."),
 dict(id="groei", par="5.2", rek=False, t="Economische groei, recessie, crisis en stimuleren",
      tip="Economische groei is groei van het bbp. Bij groei krijgt de overheid meer belasting binnen en betaalt zij minder uitkeringen. Krimpt de economie langer dan twee kwartalen, dan is er een economische crisis. Dan kan de overheid de economie stimuleren."),
 dict(id="bbp", par="5.2", rek=True, t="Rekenen met het bbp",
      tip="Groei in euro's: (percentage : 100) × het oude bbp. Nieuw bbp = oud bbp + groei. Bij krimp haal je het bedrag eraf."),
 dict(id="zekerheid", par="5.3", rek=False, t="Sociale verzekeringen en sociale voorzieningen",
      tip="Volksverzekeringen (AOW, Anw, Wlz) zijn er voor iedereen. Werknemersverzekeringen (WW, ZW, WIA) zijn er voor mensen in loondienst. Sociale voorzieningen, zoals de bijstand, worden betaald met belastinggeld."),
 dict(id="solidair", par="5.3", rek=False, t="Solidariteit, sociaal minimum en verzorgingsstaat",
      tip="Solidariteitsbeginsel: wie werkt, betaalt mee voor wie dat niet kan. Het sociaal minimum is het bedrag dat je minimaal nodig hebt om van te leven. In een verzorgingsstaat zorgt de overheid voor zorg, onderwijs en inkomen."),
 dict(id="toeslag", par="5.3", rek=False, t="Toeslagen en de bijstand",
      tip="Zorgtoeslag en huurtoeslag zijn inkomenssteun voor mensen met een laag inkomen. Eerst gebruik je een sociale verzekering. Heb je daar geen recht op? Dan kun je bijstand krijgen (Participatiewet). Die is veel lager."),
 dict(id="uitkering", par="5.3", rek=True, t="Premies en uitkeringen berekenen",
      tip="Een premie of een uitkering is vaak een percentage van het loon: (percentage : 100) × loon. Per maand: het bedrag per jaar gedeeld door 12."),
 dict(id="begroting", par="5.4", rek=False, t="Rijksbegroting, tekort en staatsschuld",
      tip="In de rijksbegroting staan de verwachte inkomsten en uitgaven van het Rijk. Zijn de uitgaven hoger? Dan is er een begrotingstekort en moet de overheid lenen. Alle leningen samen zijn de staatsschuld."),
 dict(id="koopkracht", par="5.4", rek=False, t="Prinsjesdag, tekort aanpakken en koopkracht",
      tip="Op Prinsjesdag leest de koning de troonrede voor. De miljoenennota legt de rijksbegroting uit. Bij een tekort kan de overheid bezuinigen, de belastingen verhogen of lenen. Hogere belastingen betekenen minder koopkracht."),
 dict(id="saldo", par="5.4", rek=True, t="Tekort, overschot en staatsschuld berekenen",
      tip="Saldo = inkomsten − uitgaven. Een negatief saldo is een tekort, een positief saldo een overschot. Een tekort komt bij de staatsschuld. Een deel in procenten: (deel : geheel) × 100."),
 dict(id="schuldbbp", par="5.4", rek=True, t="Staatsschuld en tekort in procenten van het bbp",
      tip="Staatsschuld of tekort in procenten van het bbp: (deel : geheel) × 100. De staatsschuld of het tekort is het deel. Het bbp is het geheel."),
 dict(id="miljard", par="5.4", rek=True, t="Miljoenen en miljarden",
      tip="1 miljard = 1.000 miljoen. Van miljard naar miljoen: keer 1.000. Van miljoen naar miljard: gedeeld door 1.000."),
 dict(id="belastingen", par="5.4", rek=False, t="Directe en indirecte belastingen, inkomsten van de gemeente",
      tip="Directe belasting betaal je zelf aan de Belastingdienst, zoals inkomstenbelasting. Indirecte belasting zit in de prijs, zoals btw en accijns. De gemeente krijgt geld uit het gemeentefonds en heft zelf belastingen, zoals de ozb."),
]
DELEN = ["vb51", "vb52", "vb53", "vb54", "vb55"]


def main(argv):
    alleen, uit = None, os.path.join(HIER, "..", "vragenbank.json")
    if "--alleen" in argv:
        alleen = argv[argv.index("--alleen") + 1].split(",")
    if "--uit" in argv:
        uit = argv[argv.index("--uit") + 1]
    b = Bank("j4h5", "5", "Kan de overheid dat regelen?", PARS, ONDERWERPEN)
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
