# Vragenbank hoofdstuk 6 "Productie en markt" (3 mavo, SE 3.21) voor de toets op maat.
# Draai: python3 -I economie/j3h6/bron/vragen.py   ->  economie/j3h6/vragenbank.json
# Per onderwerp vragen op 1, 2 en 3 sterren. De vragen staan per paragraaf in vb61.py .. vb63.py.
# Bron van de inhoud: de leeromgeving van H6 (data.json: vragen, antwoorden en begrippen uit de PowerPoints van de docent),
# de formules van de rekentrainer (bron/reken.js) en de regels van de docent (CLAUDE.md). Nieuw geschreven, andere situaties dan de oefentoets.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from vragenbank import Bank  # economie/vragenbank.py
import vb61, vb62, vb63

PARS = [dict(id="6.1", t="Produceren maar!"), dict(id="6.2", t="Tel uit je winst!"), dict(id="6.3", t="Op de markt"), dict(id="6.4", t="Meer of minder productie?")]
ONDERWERPEN = [
 dict(id="factoren", par="6.1", t="Productiefactoren en hun beloning", tip="Natuur: pacht. Arbeid: loon. Kapitaal: huur of rente. Ondernemerschap: winst."),
 dict(id="kolom", par="6.1", t="De bedrijfskolom", tip="Alle bedrijven na elkaar die een product maken, van grondstof tot eindproduct."),
 dict(id="toegev", par="6.1", t="Toegevoegde waarde berekenen", tip="Toegevoegde waarde = verkoopwaarde − inkoopwaarde."),
 dict(id="intensief", par="6.1", t="Arbeids- en kapitaalintensief", tip="Arbeidsintensief: vooral mensen. Kapitaalintensief: vooral machines, minder arbeidskosten, lagere kostprijs."),
 dict(id="afschr", par="6.1", t="Afschrijving berekenen", tip="Afschrijving per jaar = (aanschafprijs − restwaarde) : aantal gebruiksjaren."),
 dict(id="omzet", par="6.2", t="Afzet, omzet en brutowinst", tip="Omzet = afzet × verkoopprijs. Inkoopwaarde = afzet × inkoopprijs. Brutowinst = omzet − inkoopwaarde."),
 dict(id="nettores", par="6.2", t="Bedrijfskosten en nettoresultaat", tip="Nettoresultaat = brutowinst − bedrijfskosten. Negatief: verlies."),
 dict(id="opslag", par="6.2", t="Brutowinstopslag en verkoopprijs", tip="Verkoopprijs = inkoopprijs + ((opslagpercentage : 100) × inkoopprijs)."),
 dict(id="btw", par="6.2", t="Btw en consumentenprijs", tip="Consumentenprijs = verkoopprijs + ((btw-percentage : 100) × verkoopprijs). Btw is 21% of 9%."),
 dict(id="markt", par="6.3", t="Concrete en abstracte markt", tip="Concreet: een plek die je kunt zien. Abstract: alle vraag en aanbod van een product bij elkaar."),
 dict(id="prijs", par="6.3", t="Vraag, aanbod en de evenwichtsprijs", tip="Meer vraag of minder aanbod: de prijs stijgt. Evenwichtsprijs: vraag en aanbod even groot."),
 dict(id="aandeel", par="6.3", t="Marktaandeel berekenen", tip="Marktaandeel = (afzet van het bedrijf : totale afzet) × 100."),
 dict(id="kosten", par="6.4", t="Vaste en variabele kosten", tip="Vaste kosten blijven gelijk, zoals huur. Variabele kosten stijgen als je meer maakt, zoals grondstoffen."),
 dict(id="kostprijs", par="6.4", t="Kostprijs berekenen", tip="Kostprijs = (vaste kosten + variabele kosten) : productie."),
 dict(id="capaciteit", par="6.4", t="Productiecapaciteit en bezetting", tip="Capaciteit: wat je maximaal kunt maken. Onderbezetting: minder maken dan je kunt. Overbezetting: meer vraag dan je kunt maken."),
 dict(id="product", par="6.4", t="Arbeidsproductiviteit", tip="Arbeidsproductiviteit = productie : aantal werknemers. Hoger door scholing, mechanisatie, arbeidsverdeling en prestatieloon."),
 dict(id="maatsch", par="6.4", t="Maatschappelijke kosten en mvo", tip="Maatschappelijke kosten: nadelen voor de samenleving. Opbrengsten: voordelen, zoals banen. Mvo: oog voor mens en milieu."),
]

b = Bank("j3h6", "6", "Productie en markt", PARS, ONDERWERPEN)
for m in (vb61, vb62, vb63):
    m.vul(b)
b.schrijf(os.path.join(HIER, "..", "vragenbank.json"), sterren=os.path.join(HIER, "sterren.json"))  # 15 dec 2026: ook de oefentoetsen van 1, 2 en 3 sterren
