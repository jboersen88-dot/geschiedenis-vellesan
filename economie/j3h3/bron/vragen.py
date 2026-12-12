# Vragenbank hoofdstuk 3 "De bank en jouw geld" (3 mavo, SE 3.13) voor de toets op maat.
# Draai: python3 -I economie/j3h3/bron/vragen.py   ->  economie/j3h3/vragenbank.json
# Per onderwerp vragen op 1, 2 en 3 sterren. De vragen staan per paragraaf in vb31.py .. vb34.py.
# Bron van de inhoud: de PowerPoints van de docent (3.1 t/m 3.4), de begrippen en leerdoelen van de leeromgeving
# en de regels van de docent (CLAUDE.md, 27 nov 2026). Nieuw geschreven: andere situaties dan de kant-en-klare oefentoetsen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py
import vb31, vb32, vb33, vb34

PARS = [dict(id="3.1", t="Hoe betaal je?"), dict(id="3.2", t="Waarvoor zou je sparen?"), dict(id="3.3", t="Geld lenen kost geld!"), dict(id="3.4", t="Nog meer bankzaken?")]
ONDERWERPEN = [
 dict(id="ruil", par="3.1", t="Directe en indirecte ruil", tip="Directe ruil: product voor product, zonder geld. Indirecte ruil: een product of dienst ruilen voor geld."),
 dict(id="functies", par="3.1", t="De drie geldfuncties", tip="Ruilmiddel: je betaalt ermee. Rekenmiddel: je drukt de waarde van iets uit in geld. Spaarmiddel: je bewaart geld voor later."),
 dict(id="soorten", par="3.1", t="Chartaal en giraal geld", tip="Chartaal geld is contant geld: munten en bankbiljetten. Giraal geld staat op een betaalrekening. Geld op een spaarrekening is geen giraal geld."),
 dict(id="saldo", par="3.1", t="Saldo berekenen", tip="Nieuw saldo = oud saldo + bij − af. Terugrekenen: oud saldo = nieuw saldo − bij + af. Negatief is een debetsaldo."),
 dict(id="motief", par="3.2", t="Sparen en spaarmotieven", tip="Je spaart voor een doel, uit voorzorg of voor de rente."),
 dict(id="spaarvorm", par="3.2", t="Vaste en variabele rente, spaardeposito", tip="Spaarrekening: je kunt je geld opnemen, de rente is variabel. Spaardeposito: je geld staat vast, de rente is vast."),
 dict(id="enkel", par="3.2", t="Enkelvoudige rente berekenen", tip="Rente per jaar = (percentage : 100) × spaarbedrag. Reken daarna keer het aantal jaren."),
 dict(id="samen", par="3.2", t="Samengestelde rente berekenen", tip="Groeifactor = (percentage : 100) + 1. Eindbedrag = beginbedrag × (groeifactor ^ aantal jaren)."),
 dict(id="inflatie", par="3.2", t="Inflatie en je spaargeld", tip="Is de inflatie hoger dan de rente, dan daalt de koopkracht van je spaargeld."),
 dict(id="lenen", par="3.3", t="Lenen, aflossen en leenmotieven", tip="Aflossen is het geleende bedrag terugbetalen. Daarbovenop betaal je rente: de kredietkosten."),
 dict(id="kosten", par="3.3", t="Kredietkosten berekenen", tip="Kredietkosten = (termijnbedrag × aantal termijnen) − krediet. In procenten: (kredietkosten : krediet) × 100."),
 dict(id="vormen", par="3.3", t="Vormen van krediet", tip="Persoonlijke lening, doorlopend krediet, salariskrediet, koop op afbetaling en de hypothecaire lening."),
 dict(id="bank", par="3.4", t="De bank: vraag en aanbod van geld", tip="Spaarders bieden geld aan, leners vragen geld. De bank verdient aan het verschil in rente, aan provisie en aan diensten."),
 dict(id="beleggen", par="3.4", t="Beleggen, aandelen en dividend", tip="Een aandeel is een stukje van een bedrijf. Dividend is een deel van de winst. Bij beleggen loop je risico."),
 dict(id="aandeel", par="3.4", t="Winst op aandelen berekenen", tip="Winst = (verkoopprijs − aankoopprijs) × aantal aandelen. In procenten: (winst : inleg) × 100."),
 dict(id="valuta", par="3.4", t="Vreemde valuta en wisselkoersen", tip="Euro's naar vreemd geld: keer de wisselkoers. Vreemd geld naar euro's: gedeeld door de wisselkoers."),
]

b = Bank("j3h3", "3", "De bank en jouw geld", PARS, ONDERWERPEN)
for m in (vb31, vb32, vb33, vb34):
    m.vul(b)
b.schrijf(os.path.join(HIER, "..", "vragenbank.json"))
