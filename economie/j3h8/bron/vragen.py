# Vragenbank hoofdstuk 8 "Over de grens" (3 mavo, SE 3.22) voor de toets op maat.
# Draai: python3 -I economie/j3h8/bron/vragen.py   ->  economie/j3h8/vragenbank.json
# Per onderwerp vragen op 1, 2 en 3 sterren (vb8.py). Bron: de leeromgeving van H8 (data.json, uit de PowerPoints van de docent),
# de formules van de rekentrainer (bron/reken.js) en de regels van de docent (CLAUDE.md). Nieuw geschreven, andere situaties dan de oefentoets.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py
import vb8

PARS = [dict(id="8.1", t="Waarom de grens over?"), dict(id="8.2", t="Wereldwijde handel"), dict(id="8.3", t="Samenwerken is slimmer"), dict(id="8.4", t="Is de welvaart eerlijk verdeeld?")]
ONDERWERPEN = [
 dict(id="handel", par="8.1", t="Export en import", tip="Export: verkopen aan het buitenland (meer banen, meer belasting). Import: om het klimaat, omdat het goedkoper is, of voor meer keuze."),
 dict(id="weder", par="8.1", t="Wederuitvoer", tip="Invoeren en bijna onbewerkt weer uitvoeren. De toegevoegde waarde is klein."),
 dict(id="quote", par="8.1", t="Export- en importquote berekenen", tip="Exportquote = (export : nationaal inkomen) × 100. Importquote = (import : nationaal inkomen) × 100."),
 dict(id="balans", par="8.1", t="Handelsbalans en open economie", tip="Handelssaldo = export − import. Open economie: veel import en export in verhouding tot het nationaal inkomen."),
 dict(id="concur", par="8.2", t="Internationale concurrentiepositie", tip="Hoe goed bedrijven concurreren met buitenlandse bedrijven: kwaliteit en prijs."),
 dict(id="protectie", par="8.2", t="Protectiemaatregelen", tip="Invoerrechten, contingentering, invoerverbod en exportsubsidie. Nadeel: producten worden duurder."),
 dict(id="invoer", par="8.2", t="Invoerrechten berekenen", tip="Invoerrechten = (percentage : 100) × prijs. Prijs met invoerrechten = prijs + invoerrechten."),
 dict(id="vrij", par="8.2", t="Vrijhandel, WTO en arbeidsverdeling", tip="Vrijhandel: geen protectie. De WTO wil vrijhandel. Internationale arbeidsverdeling: elk land maakt wat het het best en goedkoopst kan."),
 dict(id="eu", par="8.3", t="De EU en vrij verkeer", tip="Vrij verkeer van goederen en diensten, personen en kapitaal. Geen invoerrechten binnen de EU."),
 dict(id="euro", par="8.3", t="EMU, euro en ECB", tip="EMU: de landen met de euro. Geen geld wisselen, prijzen vergelijken. De ECB bewaakt de euro en bepaalt de rente."),
 dict(id="wissel", par="8.3", t="Wisselkoersen", tip="Daalt het pond, dan worden onze producten in Engeland duurder en Engelse producten voor ons goedkoper."),
 dict(id="hoofd", par="8.4", t="Inkomen per hoofd berekenen", tip="Inkomen per hoofd = nationaal inkomen : aantal inwoners. Het is een gemiddelde: je ziet de verdeling niet."),
 dict(id="ontw", par="8.4", t="Ontwikkelingslanden", tip="Slechte zorg, ondervoeding, snelle bevolkingsgroei. Monocultuur en de vicieuze cirkel houden een land arm."),
 dict(id="hulp", par="8.4", t="Ontwikkelingshulp en Fairtrade", tip="Noodhulp: snel na een ramp. Structurele hulp: lange termijn. Gebonden hulp: besteden in het gevende land. Fairtrade: eerlijke prijs."),
]

b = Bank("j3h8", "8", "Over de grens", PARS, ONDERWERPEN)
vb8.vul(b)
b.schrijf(os.path.join(HIER, "..", "vragenbank.json"), sterren=os.path.join(HIER, "sterren.json"))  # 15 dec 2026: ook de oefentoetsen van 1, 2 en 3 sterren
