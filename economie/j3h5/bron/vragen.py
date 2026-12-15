# Vragenbank hoofdstuk 5 "Is er werk voor jou?" (3 mavo, SE 3.21) voor de toets op maat.
# Draai: python3 -I economie/j3h5/bron/vragen.py   ->  economie/j3h5/vragenbank.json
# Per onderwerp vragen op 1, 2 en 3 sterren. De vragen staan per paragraaf in vb51.py .. vb53.py.
# Bron van de inhoud: de leeromgeving van H5 (data.json: vragen, antwoorden en begrippen uit de PowerPoints van de docent),
# de formules van de rekentrainer (bron/reken.js) en de regels van de docent (CLAUDE.md). Nieuw geschreven, andere situaties dan de oefentoets.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py
import vb51, vb52, vb53

PARS = [dict(id="5.1", t="Wat levert werken op?"), dict(id="5.2", t="Wat voor ondernemingen?"), dict(id="5.3", t="Doe jij mee op de arbeidsmarkt?"), dict(id="5.4", t="Als je zonder werk zit")]
ONDERWERPEN = [
 dict(id="motief", par="5.1", t="Arbeidsmotieven en de hoogte van je loon", tip="Je werkt voor geld, contact met collega's, nieuwe dingen leren en regelmaat. Je loon hangt af van opleiding, soort werk, uren, leeftijd en ervaring."),
 dict(id="cao", par="5.1", t="Cao en vakbond", tip="Een cao: afspraken over loon en werk voor een hele bedrijfstak. De vakbonden (voor de werknemers) en de werkgevers maken de afspraken."),
 dict(id="netto", par="5.1", t="Van brutoloon naar nettoloon", tip="Nettoloon = brutoloon − (loonbelasting + premies). Inhoudingen in procenten: (percentage : 100) × brutoloon."),
 dict(id="wgz", par="5.1", t="Wit, grijs en zwart werk", tip="Wit: betaald en geregistreerd. Grijs: onbetaald, mag wel. Zwart: betaald zonder belasting en premies, verboden."),
 dict(id="omreken", par="5.1", t="Maandloon, weekloon en uurloon", tip="Jaarloon = maandloon × 12. Weekloon = (maandloon × 12) : 52. Uurloon = weekloon : aantal uren per week."),
 dict(id="deeltijd", par="5.1", t="Deeltijd en minimumloon", tip="Loon bij deeltijd = (voltijdloon : uren voltijd) × uren deeltijd. Het minimumloon geldt vanaf 21 jaar."),
 dict(id="sectoren", par="5.2", t="De vier productiesectoren", tip="Primair: natuur. Secundair: producten maken. Tertiair: diensten met winstdoel. Quartair: diensten zonder winstdoel."),
 dict(id="verdeling", par="5.2", t="Arbeidsverdeling en specialisatie", tip="Arbeidsverdeling: het werk is verdeeld in taken. Specialisatie: één taak doen en daar beter in worden. Leidinggevend of uitvoerend werk."),
 dict(id="zelfst", par="5.2", t="Loondienst of zelfstandige", tip="Loondienst: werken voor een werkgever, vast loon. Zelfstandige: eigen bedrijf, het inkomen is de winst. Inschrijven bij de Kamer van Koophandel."),
 dict(id="vormen", par="5.2", t="Eenmanszaak, vof, bv en nv", tip="Eenmanszaak: één eigenaar. Vof: twee of meer vennoten. Allebei aansprakelijk met privégeld. Bv: aandelen niet vrij te koop. Nv: aandelen op de beurs."),
 dict(id="arbmarkt", par="5.3", t="Vraag en aanbod van arbeid", tip="Werkgevers vragen arbeid (werkgelegenheid), werknemers bieden arbeid aan. Krap: meer vraag dan aanbod, de lonen stijgen."),
 dict(id="bbev", par="5.3", t="De beroepsbevolking", tip="Beroepsbevolking: 15 jaar tot de pensioenleeftijd, en je werkt of zoekt werk."),
 dict(id="gelijk", par="5.3", t="Gelijke behandeling", tip="De Algemene wet gelijke behandeling verbiedt onderscheid, bijvoorbeeld op geslacht, afkomst of leeftijd."),
 dict(id="flex", par="5.3", t="Flexibel werk", tip="Een flexibele baan heeft geen vast contract of geen vaste uren. Je weet niet zeker hoeveel je verdient."),
 dict(id="part", par="5.3", t="Arbeidsparticipatie berekenen", tip="Arbeidsparticipatie = (beroepsbevolking : bevolking van 15 jaar tot pensioenleeftijd) × 100."),
 dict(id="werkloos", par="5.4", t="Werkloos, het UWV en verborgen werkloosheid", tip="Werkloos: geen baan, wel werk zoeken. Het UWV helpt zoeken en regelt de WW. Verborgen werkloos: niet ingeschreven."),
 dict(id="soorten", par="5.4", t="Soorten werkloosheid", tip="Conjunctureel: mensen kopen minder. Structureel: werk verdwijnt blijvend. Frictie: even zoeken. Seizoen: deel van het jaar. Regionaal: hoger in een gebied."),
 dict(id="wloos", par="5.4", t="Werkloosheid in procenten", tip="Werkloosheid = (werklozen : beroepsbevolking) × 100. Werklozen = aanbod van arbeid − vraag naar arbeid."),
 dict(id="ww", par="5.4", t="De WW-uitkering berekenen", tip="Eerste twee maanden 75% van het laatste loon, daarna 70%. Uitkering = (percentage : 100) × laatste loon."),
]

b = Bank("j3h5", "5", "Is er werk voor jou?", PARS, ONDERWERPEN)
for m in (vb51, vb52, vb53):
    m.vul(b)
b.schrijf(os.path.join(HIER, "..", "vragenbank.json"), sterren=os.path.join(HIER, "sterren.json"))  # 15 dec 2026: ook de oefentoetsen van 1, 2 en 3 sterren
