# Vragenbank hoofdstuk 3 "We gaan voor winst" (4 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h3/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h3.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties dan oefentoets A.
# De onderwerpen beginnen met "k": zo kan het oefen-SE H3 en H4 deze bank naast die van H4 leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="3.1", t="Wat zijn de kosten?"), dict(id="3.2", t="Wat levert het op?"), dict(id="3.3", t="Vraag en aanbod"), dict(id="3.4", t="Macht op de markt?")]
ONDERWERPEN = [
 dict(id="kfactor", par="3.1", t="Toegevoegde waarde en productiefactoren", tip="Natuur (pacht), arbeid (loon), kapitaal (huur en rente) en ondernemerschap (winst). Toegevoegde waarde: de extra waarde door bewerking."),
 dict(id="kkosten", par="3.1", t="Vaste en variabele kosten, investeren", tip="Variabele kosten veranderen met de productie (grondstoffen). Vaste kosten niet meteen (huur). Investeren: geld besteden aan productiemiddelen."),
 dict(id="kafschr", par="3.1", t="Afschrijving", tip="Afschrijving per jaar = (aanschafprijs − restwaarde) : aantal gebruiksjaren."),
 dict(id="kkostprijs", par="3.1", t="Kostprijs per product", tip="Kostprijs = (vaste kosten + variabele kosten) : aantal producten. Meer produceren: de vaste kosten per product dalen."),
 dict(id="kprijs", par="3.1", t="Verkoopprijs, consumentenprijs en btw", tip="Verkoopprijs = (inkoopprijs : 100) × (100 + opslag). Consumentenprijs = (verkoopprijs : 100) × (100 + btw). Exclusief = (inclusief : 121) × 100, of : 109."),
 dict(id="kwinst", par="3.2", t="Omzet, brutowinst en nettoresultaat", tip="Omzet = afzet × verkoopprijs. Brutowinst = omzet − inkoopwaarde. Nettoresultaat = brutowinst − bedrijfskosten."),
 dict(id="kbtw", par="3.2", t="Btw voor de ondernemer", tip="Btw = (percentage : 100) × omzet exclusief btw. Ontvangen btw gaat naar de Belastingdienst, betaalde btw krijgt de ondernemer terug."),
 dict(id="kmarge", par="3.2", t="Brutowinstmarge", tip="Brutowinstmarge = (verkoopprijs − inkoopprijs) : inkoopprijs × 100."),
 dict(id="karbprod", par="3.2", t="Arbeidsproductiviteit", tip="Arbeidsproductiviteit = totale productie per periode : aantal werkenden. Hoger: de kostprijs per product daalt."),
 dict(id="kcap", par="3.2", t="Productiecapaciteit en mvo", tip="Productiecapaciteit: de maximale productie; hangt af van mensuren en kapitaalgoederen. Mvo: people, planet, profit."),
 dict(id="kmarkt", par="3.3", t="Markt, evenwicht en verschuivingen", tip="Evenwichtsprijs: gevraagd = aangeboden. Meer vraag: vraaglijn naar rechts, prijs stijgt. Meer aanbod: aanbodlijn naar rechts, prijs daalt."),
 dict(id="kmaxmin", par="3.3", t="Maximumprijs, minimumprijs en transparantie", tip="Maximumprijs (onder evenwicht): tekort. Minimumprijs (boven evenwicht): overschot. Transparante markt: je kunt prijzen goed vergelijken."),
 dict(id="kaandeel", par="3.4", t="Marktaandeel", tip="Marktaandeel = (eigen afzet : totale afzet) × 100. Ook met omzet."),
 dict(id="kvorm", par="3.4", t="Fusie en marktvormen", tip="Monopolie: één aanbieder. Volkomen concurrentie: veel aanbieders, homogeen. Monopolistische concurrentie: veel, heterogeen. Oligopolie: weinig aanbieders."),
 dict(id="kkartel", par="3.4", t="Kartels en de ACM", tip="Een kartel is een verboden afspraak om concurrentie te beperken. De ACM onderzoekt kartels en geeft boetes."),
]


def vul(b):
    quiz(b, "j4h3", ["kfactor", "kfactor", "kfactor", "kfactor", "kfactor", "kfactor:2", "kfactor", "kfactor", "kfactor", "kfactor:2",
                     "kkosten", "kkosten", "kkosten", "kkosten", "kkosten", "kkosten:2",
                     "kafschr", "kafschr", "kafschr:2", "kafschr:2",
                     "kkostprijs", "kkostprijs:2", "kkostprijs:2", "kkostprijs:2",
                     "kprijs", "kprijs", "kprijs", "kprijs:3", "kprijs:2", "kprijs:2", "kprijs:2", "kprijs", "kprijs", "kprijs:2",
                     "kwinst", "kwinst", "kwinst", "kwinst", "kwinst", "kwinst", "kwinst:2", "kwinst:2", "kwinst:2",
                     "kbtw:2", "kbtw:2", "kbtw", "kmarge", "kmarge:2", "kwinst",
                     "karbprod", "karbprod", "karbprod:3", "karbprod:2", "karbprod:2", "karbprod",
                     "kcap", "kcap", None, "kcap", "kcap", None, "kcap", "kcap:2",
                     "kmarkt", "kmarkt", "kmarkt", "kmarkt", "kmarkt:2", "kmarkt", "kmarkt", "kmarkt", "kmarkt", "kmarkt:2", "kmarkt:2", "kmarkt:2",
                     "kmaxmin", "kmaxmin:2", "kmaxmin", "kmaxmin", "kmaxmin:2", "kmaxmin:2", "kmaxmin:2", "kmaxmin", "kmaxmin:2",
                     "kmarkt:3",
                     None, "kaandeel", "kaandeel:2", "kaandeel:2",
                     "kvorm", "kvorm:2", "kvorm", "kvorm:2", "kvorm", "kvorm", "kvorm", "kvorm", "kvorm", "kvorm", "kvorm:2", "kvorm:2", "kvorm:2", "kvorm:2",
                     "kkartel", "kkartel", "kkartel", "kkartel:2", "kvorm:2", "kvorm:2"])
    p31(b)
    p32(b)
    p33(b)
    p34(b)


def p31(b):
    keuzes(b, "kfactor", 2, "Welke productiefactor?", "Bij welke productiefactor hoort het?", ["Natuur", "Arbeid", "Kapitaal", "Ondernemerschap"], [
        ("Een bakker die zijn eigen zaak leidt", 3), ("Klei waar stenen van worden gemaakt", 0), ("Een heftruck in een magazijn", 2),
        ("Een kassamedewerker", 1), ("Een stuk landbouwgrond", 0), ("Een computer op kantoor", 2)],
        ["Natuur: grond en grondstoffen. Arbeid: inspanning van mensen. Kapitaal: kapitaalgoederen. Ondernemerschap: de ondernemer die alles leidt."])
    b.mc("kfactor", 1, "Wat is de beloning voor kapitaal in de vorm van geld?", "Rente", ["Pacht", "Loon", "Winst"], "Geld lenen kost rente; een gebouw huren kost huur.")
    b.mc("kfactor", 2, "Een timmerman huurt een werkplaats. Welke beloning betaalt hij?", "Huur", ["Pacht", "Loon", "Winst"], "Een gebouw is kapitaal. De beloning voor een gebouw is huur.")
    b.uitleg("kfactor", 3, "Van boon naar koffie", "Een koffiebranderij koopt ruwe koffiebonen, brandt ze en verpakt ze. Leg uit wat toegevoegde waarde is, met dit voorbeeld.", "Uitleg",
             "Toegevoegde waarde is de extra waarde die ontstaat doordat een bedrijf een product bewerkt. Gebrande en verpakte koffie is meer waard dan de ruwe bonen; dat verschil is de toegevoegde waarde.",
             ["extra waarde door bewerking", "toegepast: gebrande, verpakte koffie is meer waard dan ruwe bonen"])

    keuzes(b, "kkosten", 1, "Vast of variabel?", "Een fietsenfabriek: zijn het vaste of variabele kosten?", ["Vaste kosten", "Variabele kosten"], [
        ("Huur van de fabriekshal", 0), ("Banden voor elke fiets", 1), ("Verzekering van het gebouw", 0), ("Verf voor de frames", 1), ("Dozen om de fietsen in te verpakken", 1)],
        ["Variabele kosten veranderen als je meer of minder produceert. Vaste kosten niet meteen."])
    b.uitleg("kkosten", 3, "Investeren", "Een bakkerij koopt een nieuwe, snellere oven. Leg uit wat investeren is en waarom de bakkerij dat doet.", "Uitleg",
             "Investeren is geld besteden aan productiemiddelen, zoals een nieuwe oven. De bakkerij doet dat om sneller (of schoner) te produceren, zodat ze meer kan maken of goedkoper kan werken.",
             ["geld besteden aan productiemiddelen (kapitaalgoederen)", "doel: sneller, meer of goedkoper produceren"])

    reken(b, "kafschr", 1, "Een bestelbus", "Een bloemist koopt een bestelbus voor €42.000. Na 6 jaar is de restwaarde €6.000.",
          [("Bereken de afschrijving per jaar.", D(6000), "Afschrijving per jaar", "€", "(aanschafprijs − restwaarde) : gebruiksjaren = (42.000 − 6.000) : 6 = €6.000")])
    reken(b, "kafschr", 2, "Terugrekenen", "Een drukkerij schrijft een printer 5 jaar lang €3.500 per jaar af. De restwaarde is €4.000.",
          [("Bereken de aanschafprijs van de printer.", D(21500), "Aanschafprijs", "€", "5 × 3.500 = 17.500 afschrijving in totaal. 17.500 + 4.000 = €21.500")])
    reken(b, "kafschr", 3, "Wat blijft er over?", "Een fabriek koopt een machine voor €64.800. Ze gebruikt hem 6 jaar en schrijft €9.700 per jaar af.",
          [("Bereken de totale afschrijving over 6 jaar.", D(58200), "Totale afschrijving", "€", "6 × 9.700 = €58.200"),
           ("Bereken de restwaarde.", D(6600), "Restwaarde", "€", "64.800 − 58.200 = €6.600")])
    b.uitleg("kafschr", 3, "Niet alles in één keer", "Leg uit waarom een bedrijf de aanschafprijs van een machine over de gebruiksjaren verdeelt.", "Uitleg",
             "De machine wordt meerdere jaren gebruikt. Daarom horen de kosten bij al die jaren. Als je alles in één jaar telt, lijkt dat jaar heel duur en de andere jaren te goedkoop.",
             ["de machine wordt meerdere jaren gebruikt", "de kosten horen bij al die jaren (anders klopt de kostprijs per jaar niet)"])

    reken(b, "kkostprijs", 1, "Kostprijs", "Een fabriek maakt 15.000 skateboards. De vaste kosten zijn €120.000 en de variabele kosten €60.000.",
          [("Bereken de kostprijs per skateboard.", D(12), "Kostprijs", "€", "(vaste kosten + variabele kosten) : aantal = (120.000 + 60.000) : 15.000 = €12")])
    reken(b, "kkostprijs", 2, "Meer maken", "Een fabriek van zonnebrillen heeft €240.000 vaste kosten. De variabele kosten zijn €5 per bril.",
          [("Bereken de kostprijs per bril bij 20.000 brillen.", D(17), "Bij 20.000", "€", "(240.000 + 20.000 × 5) : 20.000 = 340.000 : 20.000 = €17"),
           ("Bereken de kostprijs per bril bij 30.000 brillen.", D(13), "Bij 30.000", "€", "(240.000 + 30.000 × 5) : 30.000 = 390.000 : 30.000 = €13")])
    reken(b, "kkostprijs", 3, "Hoeveel moet je maken?", "Een bedrijf maakt lampen. De vaste kosten zijn €90.000 per jaar. De variabele kosten zijn €8 per lamp.",
          [("Bereken de kostprijs per lamp bij 6.000 lampen.", D(23), "Bij 6.000", "€", "(90.000 + 6.000 × 8) : 6.000 = 138.000 : 6.000 = €23"),
           ("Bereken met hoeveel procent de kostprijs daalt als het bedrijf 9.000 lampen maakt. Rond af op 1 decimaal. Typ een min-teken.", D("-21.7"), "Verandering", "%",
            "Bij 9.000: (90.000 + 72.000) : 9.000 = €18. (18 − 23) : 23 × 100 = −21,7%")])
    b.uitleg("kkostprijs", 3, "Goedkoper per stuk", "Leg uit waarom de kostprijs per product daalt als een fabriek meer produceert.", "Uitleg",
             "De vaste kosten blijven gelijk, maar worden over meer producten verdeeld. De vaste kosten per product dalen, dus de kostprijs daalt.",
             ["de vaste kosten blijven gelijk", "ze worden over meer producten verdeeld: per product lager"])

    reken(b, "kprijs", 1, "De verkoopprijs", "Een sportwinkel koopt een paar voetbalschoenen in voor €80. De brutowinstopslag is 35%.",
          [("Bereken de verkoopprijs.", D(108), "Verkoopprijs", "€", "(inkoopprijs : 100) × (100 + opslag) = (80 : 100) × 135 = €108")])
    reken(b, "kprijs", 2, "Van inkoop tot kassa", "Een winkel koopt een koffiezetapparaat in voor €240. De brutowinstopslag is 30%. De btw is 21%.",
          [("Bereken de verkoopprijs exclusief btw.", D(312), "Verkoopprijs", "€", "(240 : 100) × 130 = €312"),
           ("Bereken de consumentenprijs.", D("377.52"), "Consumentenprijs", "€", "(312 : 100) × 121 = €377,52")])
    reken(b, "kprijs", 3, "Terugrekenen", "Een kookboek kost in de winkel €54,50, inclusief 9% btw. De boekhandel rekent 25% brutowinstopslag.",
          [("Bereken de prijs exclusief btw.", D(50), "Exclusief btw", "€", "(54,50 : 109) × 100 = €50,00"),
           ("Bereken de inkoopprijs.", D(40), "Inkoopprijs", "€", "(50,00 : 125) × 100 = €40,00")])
    keuzes(b, "kprijs", 1, "9% of 21%?", "Welk btw-tarief hoort bij het product?", ["9%", "21%"], [
        ("Een brood", 0), ("Een spelcomputer", 1), ("Een stapel boeken", 0), ("Sneakers", 1), ("Een zak appels", 0)],
        ["9%: levensmiddelen en boeken. 21%: de meeste andere producten."])
    b.uitleg("kprijs", 3, "Niet optellen", "Een winkelier rekent 40% opslag en 21% btw. Zijn neef zegt: 'Dus de klant betaalt 61% meer dan de inkoopprijs.' Leg uit waarom dat niet klopt.", "Uitleg",
             "De btw wordt berekend over de verkoopprijs, niet over de inkoopprijs. De verkoopprijs is al hoger door de opslag. Daarom is de consumentenprijs meer dan 61% hoger (1,40 × 1,21 = 1,694: 69,4%).",
             ["de btw gaat over de verkoopprijs (inclusief opslag), niet over de inkoopprijs", "daarom mag je de percentages niet optellen (het wordt meer dan 61%)"])


def p32(b):
    reken(b, "kwinst", 1, "De omzet", "Een ijssalon verkoopt in een jaar 3.400 ijstaarten van €12,50.",
          [("Bereken de omzet.", D(42500), "Omzet", "€", "afzet × verkoopprijs = 3.400 × 12,50 = €42.500")])
    reken(b, "kwinst", 2, "Winst of verlies?", "Een broodjeszaak verkoopt 18.000 broodjes van €4,20. De inkoopwaarde is €27.000. De bedrijfskosten zijn €51.300.",
          [("Bereken de omzet.", D(75600), "Omzet", "€", "18.000 × 4,20 = €75.600"),
           ("Bereken de brutowinst.", D(48600), "Brutowinst", "€", "omzet − inkoopwaarde = 75.600 − 27.000 = €48.600"),
           ("Bereken het nettoresultaat. Typ een min-teken bij een verlies.", D(-2700), "Nettoresultaat", "€", "brutowinst − bedrijfskosten = 48.600 − 51.300 = −€2.700 (verlies)")])
    reken(b, "kwinst", 3, "Hoeveel moet je verkopen?", "Een fietsenmaker verkoopt e-bikes voor €2.400 (exclusief btw). De inkoopprijs is €1.650 per fiets. De bedrijfskosten zijn €60.000 per jaar.",
          [("Bereken de brutowinst per fiets.", D(750), "Brutowinst per fiets", "€", "2.400 − 1.650 = €750"),
           ("Hoeveel e-bikes moet hij minstens verkopen om geen verlies te maken?", D(80), "Aantal", "fietsen", "60.000 : 750 = 80 e-bikes")])
    b.uitleg("kwinst", 3, "Meer winst", "Noem twee manieren waarop een bedrijf meer winst kan maken. Geef bij elke manier een voorbeeld.", "Twee manieren",
             "De omzet vergroten, bijvoorbeeld door meer reclame of meer te verkopen. De kosten verlagen, bijvoorbeeld goedkoper inkopen of minder energie gebruiken.",
             ["omzet vergroten met voorbeeld", "kosten verlagen met voorbeeld"])

    reken(b, "kbtw", 1, "Btw ontvangen", "Een schilder heeft in een maand €8.500 omzet, exclusief 21% btw.",
          [("Bereken hoeveel btw hij die maand ontvangt.", D(1785), "Btw", "€", "(21 : 100) × 8.500 = €1.785")])
    reken(b, "kbtw", 2, "Afdragen", "Een kledingwinkel heeft in een kwartaal €24.000 omzet exclusief btw. Hij kocht voor €9.000 exclusief btw in. Over alles geldt 21% btw.",
          [("Bereken de btw die hij van klanten ontvangt.", D(5040), "Ontvangen btw", "€", "(21 : 100) × 24.000 = €5.040"),
           ("Bereken de btw die hij zelf bij de inkoop betaalde.", D(1890), "Betaalde btw", "€", "(21 : 100) × 9.000 = €1.890"),
           ("Bereken hoeveel btw hij afdraagt aan de Belastingdienst.", D(3150), "Afdragen", "€", "5.040 − 1.890 = €3.150")])
    reken(b, "kbtw", 3, "De bakker", "Een bakker heeft in een kwartaal €36.000 omzet exclusief btw en kocht voor €14.000 exclusief btw in. Hij rekent 9% btw en betaalt 9% btw over de inkoop.",
          [("Bereken hoeveel btw de bakker afdraagt aan de Belastingdienst.", D(1980), "Afdragen", "€", "Ontvangen: 0,09 × 36.000 = 3.240. Betaald: 0,09 × 14.000 = 1.260. 3.240 − 1.260 = €1.980")])
    b.uitleg("kbtw", 3, "Btw kost niets", "Leg uit waarom de btw een ondernemer eigenlijk niets kost, en waarom hij daarom met bedragen exclusief btw rekent.", "Uitleg",
             "De btw die hij van klanten ontvangt, gaat naar de Belastingdienst. De btw die hij zelf betaalt, krijgt hij terug. De btw is dus niet van hem: zijn echte omzet en kosten zijn de bedragen zonder btw.",
             ["ontvangen btw gaat naar de Belastingdienst en betaalde btw krijgt hij terug", "dus rekent hij met bedragen zonder btw (de btw is niet van hem)"])

    reken(b, "kmarge", 1, "De marge", "Een winkel koopt een rugzak in voor €60 en verkoopt hem voor €78 (exclusief btw).",
          [("Bereken de brutowinstmarge in procenten van de inkoopprijs.", D(30), "Brutowinstmarge", "%", "(verkoopprijs − inkoopprijs) : inkoopprijs × 100 = (78 − 60) : 60 × 100 = 30,0%")])
    reken(b, "kmarge", 2, "Bloemen", "Een bloemist koopt een bos tulpen in voor €2,40 en verkoopt hem voor €3,95 (exclusief btw).",
          [("Bereken de brutowinstmarge. Rond af op 1 decimaal.", D("64.6"), "Brutowinstmarge", "%", "(3,95 − 2,40) : 2,40 × 100 = 64,6%")])
    reken(b, "kmarge", 3, "Twee producten", "Een winkel verkoopt pet A (inkoop €12, verkoop €18) en jas B (inkoop €45, verkoop €63). Alle bedragen zijn exclusief btw.",
          [("Bereken de brutowinstmarge van pet A.", D(50), "Marge A", "%", "(18 − 12) : 12 × 100 = 50,0%"),
           ("Bereken de brutowinstmarge van jas B.", D(40), "Marge B", "%", "(63 − 45) : 45 × 100 = 40,0%"),
           ("Bereken de brutowinst als de winkel 30 petten en 10 jassen verkoopt.", D(360), "Brutowinst", "€", "30 × 6 + 10 × 18 = 180 + 180 = €360")])

    reken(b, "karbprod", 1, "Per werknemer", "Een fabriek maakt 2.400 stoelen per week met 16 werknemers.",
          [("Bereken de arbeidsproductiviteit per week.", D(150), "Arbeidsproductiviteit", "stoelen", "totale productie : aantal werkenden = 2.400 : 16 = 150 stoelen per werknemer")])
    reken(b, "karbprod", 2, "Een nieuwe machine", "Een werkplaats maakte met 6 werknemers 360 kozijnen per dag. Na de aankoop van een nieuwe machine maken 5 werknemers 400 kozijnen per dag.",
          [("Bereken de arbeidsproductiviteit per dag voor de machine.", D(60), "Voor", "kozijnen", "360 : 6 = 60"),
           ("Bereken de arbeidsproductiviteit per dag na de machine.", D(80), "Na", "kozijnen", "400 : 5 = 80"),
           ("Bereken met hoeveel procent de arbeidsproductiviteit is gestegen. Rond af op 1 decimaal.", D("33.3"), "Stijging", "%", "(80 − 60) : 60 × 100 = 33,3%")])
    b.uitleg("karbprod", 3, "Productiever werken", "Noem twee manieren waarop de arbeidsproductiviteit kan stijgen. Leg ook uit wat er dan met de kostprijs per product gebeurt.", "Uitleg",
             "Bijvoorbeeld automatisering (machines), scholing van het personeel of prestatiebeloning. Per werknemer wordt meer gemaakt, dus de loonkosten per product dalen: de kostprijs daalt.",
             ["twee juiste manieren (automatisering, scholing, prestatiebeloning)", "de kostprijs per product daalt"])

    keuzes(b, "kcap", 2, "Opbrengst of kosten?", "Is het een maatschappelijke opbrengst of een maatschappelijke kost van een nieuwe fabriek?", ["Maatschappelijke opbrengst", "Maatschappelijke kosten"], [
        ("Er komen 200 banen bij.", 0), ("Er rijden veel meer vrachtwagens door het dorp.", 1), ("De fabriek maakt 's nachts lawaai.", 1),
        ("Consumenten kunnen kiezen uit meer producten.", 0), ("Er komt vies water in de rivier.", 1)],
        ["Opbrengsten: werk, keuze, welvaart. Kosten: vervuiling, lawaai, files."])
    b.mc("kcap", 3, "Een fabriek draait op 100% van haar capaciteit. Wat kan ze niet zonder te investeren?", "Meer maken", ["Minder maken", "Prijzen verlagen", "Personeel scholen"],
         "Bij 100% werken alle mensen en machines al. Meer maken kan pas met extra machines of mensuren.")
    b.mc("kcap", 2, "Een bedrijf betaalt eerlijke lonen. Bij welke P van mvo hoort dat?", "People", ["Planet", "Profit", "Prijs"], "People: de mensen. Planet: het milieu. Profit: de winst.")
    b.uitleg("kcap", 3, "Vol benut", "Een fabriek benut haar productiecapaciteit voor 100%. Toch stijgt de vraag. Leg uit wat productiecapaciteit is en wat de fabriek kan doen.", "Uitleg",
             "Productiecapaciteit is de maximale hoeveelheid producten die een bedrijf kan maken. Bij 100% werken alle mensen en machines al. Om meer te maken moet de fabriek investeren in extra machines of meer mensen aannemen (meer mensuren).",
             ["productiecapaciteit: de maximale productie", "meer maken kan alleen met extra kapitaalgoederen of meer mensuren"])
    b.uitleg("kcap", 3, "Mvo", "Leg uit wat maatschappelijk verantwoord ondernemen is. Geef een voorbeeld bij 'people' en bij 'planet'.", "Uitleg",
             "Bij mvo houdt een bedrijf naast winst (profit) ook rekening met mensen (people) en het milieu (planet). People: eerlijke lonen of goede arbeidsomstandigheden. Planet: groene stroom of minder afval.",
             ["rekening houden met mens en milieu, niet alleen met winst", "juist voorbeeld bij people en bij planet"])


def p33(b):
    keuzes(b, "kmarkt", 2, "Welke lijn verschuift?", "Wat gebeurt er op de markt?", ["Vraaglijn naar rechts", "Vraaglijn naar links", "Aanbodlijn naar rechts", "Aanbodlijn naar links"], [
        ("De inkomens van consumenten stijgen.", 0), ("Door droogte mislukt de oogst.", 3), ("Er komen veel nieuwe producenten bij.", 2),
        ("Consumenten stappen over op een beter product.", 1), ("Er is een tekort aan grondstoffen.", 3)],
        ["Meer vraag: vraaglijn naar rechts. Minder aanbod: aanbodlijn naar links."])
    reken(b, "kmarkt", 2, "Het evenwicht", "Op de markt voor aardbeien geldt: bij €2 per bakje is de vraag 900 en het aanbod 300. Bij €3: vraag 700, aanbod 500. Bij €4: vraag 550, aanbod 550. Bij €5: vraag 400, aanbod 700.",
          [("Wat is de evenwichtsprijs?", D(4), "Evenwichtsprijs", "€", "Bij €4 is de vraag gelijk aan het aanbod: 550 = 550."),
           ("Wat is de evenwichtshoeveelheid?", D(550), "Evenwichtshoeveelheid", "bakjes", "550 bakjes")])
    reken(b, "kmarkt", 3, "Tekort of overschot", "Op de markt voor aardbeien geldt: bij €3 per bakje is de vraag 700 en het aanbod 500. Bij €4: vraag 550, aanbod 550. Bij €5: vraag 400, aanbod 700.",
          [("Hoe groot is het overschot bij een prijs van €5?", D(300), "Overschot bij €5", "bakjes", "aanbod − vraag = 700 − 400 = 300"),
           ("Hoe groot is het tekort bij een prijs van €3?", D(200), "Tekort bij €3", "bakjes", "vraag − aanbod = 700 − 500 = 200")])
    b.uitleg("kmarkt", 3, "Meer vraag", "Door een hittegolf willen veel meer mensen een ventilator kopen. Het aanbod blijft gelijk. Leg uit wat er gebeurt met de vraaglijn en met de prijs.", "Uitleg",
             "De vraag neemt toe: de vraaglijn verschuift naar rechts. Bij de oude prijs is er nu een tekort, dus de prijs stijgt.",
             ["de vraaglijn verschuift naar rechts", "de prijs stijgt (eerst een tekort)"])

    b.gf("kmaxmin", 1, [("Bij een maximumprijs mag de prijs niet hoger zijn dan de overheid vaststelt.", True), ("Een minimumprijs beschermt de consumenten.", False),
                        ("Op een transparante markt kun je prijzen goed vergelijken.", True), ("Bij vrije marktwerking bepaalt de overheid de prijs.", False)],
         ["Een minimumprijs beschermt de producenten.", "Bij vrije marktwerking bepalen vraag en aanbod de prijs."])
    keuzes(b, "kmaxmin", 2, "Tekort of overschot?", "Wat ontstaat er op de markt?", ["Tekort", "Overschot"], [
        ("Een maximumprijs onder de evenwichtsprijs", 0), ("Een minimumprijs boven de evenwichtsprijs", 1), ("Een maximumhuur voor sociale huurwoningen", 0),
        ("Vroeger een minimumprijs voor melk", 1), ("De vraag is groter dan het aanbod", 0)],
        ["Maximumprijs: de vraag is groter dan het aanbod (tekort). Minimumprijs: het aanbod is groter dan de vraag (overschot)."])
    b.uitleg("kmaxmin", 3, "Maximumhuur", "De overheid stelt een maximumhuur in voor sociale huurwoningen. Leg uit waarom de overheid dat doet en wat er op de woningmarkt ontstaat.", "Uitleg",
             "De vrije prijs is voor mensen met een laag inkomen te hoog. Met een maximumhuur blijft wonen betaalbaar. Maar bij die lagere prijs is de vraag groter dan het aanbod: er ontstaat een tekort (wachtlijsten).",
             ["doel: wonen betaalbaar houden voor mensen met een laag inkomen", "gevolg: een tekort (vraag groter dan aanbod)"])
    b.uitleg("kmaxmin", 3, "Vergelijken", "Leg uit wat een transparante markt is en waarom de markt daardoor beter werkt.", "Uitleg",
             "Op een transparante markt kun je producten en prijzen goed vergelijken, bijvoorbeeld met een vergelijkingssite. Bedrijven moeten dan scherpe prijzen vragen, anders gaan klanten naar een ander.",
             ["je kunt producten en prijzen goed vergelijken", "bedrijven moeten scherpe prijzen vragen (meer concurrentie)"])


def p34(b):
    reken(b, "kaandeel", 1, "Het marktaandeel", "Op een markt worden 18.000 elektrische steps verkocht. Bedrijf Zoef verkoopt er 2.250.",
          [("Bereken het marktaandeel van Zoef.", D("12.5"), "Marktaandeel", "%", "(eigen afzet : totale afzet) × 100 = (2.250 : 18.000) × 100 = 12,5%")])
    reken(b, "kaandeel", 2, "Groeit het?", "Vorig jaar had een bakkerijketen €4,2 miljoen omzet op een totale markt van €35 miljoen. Dit jaar is de omzet €5,1 miljoen op een markt van €37,5 miljoen.",
          [("Bereken het marktaandeel van vorig jaar.", D(12), "Vorig jaar", "%", "(4,2 : 35) × 100 = 12,0%"),
           ("Bereken het marktaandeel van dit jaar.", D("13.6"), "Dit jaar", "%", "(5,1 : 37,5) × 100 = 13,6%")])
    reken(b, "kaandeel", 3, "Na de fusie", "Op de markt voor sportdrank verkoopt A 14.000 flessen, B 9.500, C 6.500 en de rest van de aanbieders samen 10.000 flessen.",
          [("Bereken het marktaandeel van C. Rond af op 1 decimaal.", D("16.3"), "Marktaandeel C", "%", "Totaal: 14.000 + 9.500 + 6.500 + 10.000 = 40.000. (6.500 : 40.000) × 100 = 16,3%"),
           ("B en C fuseren. Bereken het marktaandeel van het nieuwe bedrijf.", D(40), "Na de fusie", "%", "(9.500 + 6.500) : 40.000 × 100 = 40,0%")])
    b.mc("kaandeel", 1, "Een bedrijf verkoopt 600 van de 4.000 producten op de markt. Wat is het marktaandeel?", "15%", ["6,7%", "66,7%", "1,5%"], "(600 : 4.000) × 100 = 15%.")
    b.mc("kaandeel", 2, "De totale markt groeit, maar jouw afzet blijft gelijk. Wat gebeurt er met je marktaandeel?", "Het daalt", ["Het stijgt", "Het blijft gelijk", "Het verdubbelt"],
         "Je verkoopt hetzelfde van een grotere markt: je deel wordt kleiner.")
    b.mc("kaandeel", 3, "Bedrijf A heeft 30% marktaandeel en neemt bedrijf B over, dat 12% heeft. Hoeveel marktaandeel hebben ze samen?", "42%", ["18%", "36%", "30%"], "30% + 12% = 42%.")
    b.uitleg("kaandeel", 3, "Groter worden", "Noem drie manieren waarop een bedrijf zijn marktaandeel kan vergroten.", "Drie manieren",
             "Met de marketinginstrumenten (bijvoorbeeld een lagere prijs, meer reclame of een beter product), door een concurrent over te nemen of door te fuseren.",
             ["eerste juiste manier", "tweede juiste manier", "derde juiste manier"])

    keuzes(b, "kvorm", 2, "Welke marktvorm?", "Kies de marktvorm.", ["Monopolie", "Oligopolie", "Monopolistische concurrentie", "Volkomen concurrentie"], [
        ("Het hoogspanningsnet in Nederland", 0), ("Een handvol merken smartphones", 1), ("Honderden kappers, elk met een eigen stijl", 2),
        ("Duizenden boeren die hetzelfde graan verkopen", 3), ("Drie grote energiebedrijven", 1)],
        ["Monopolie: één aanbieder. Oligopolie: weinig. Monopolistische concurrentie: veel, heterogeen. Volkomen concurrentie: veel, homogeen."])
    b.uitleg("kvorm", 3, "Prijzenoorlog", "Op de markt voor stroom zijn maar een paar aanbieders. Leg uit hoe hier een prijzenoorlog kan ontstaan.", "Uitleg",
             "Het is een oligopolie met een homogeen product: klanten kiezen vooral op prijs. Verlaagt één aanbieder zijn prijs, dan verliezen de anderen klanten. Zij verlagen hun prijs ook, en zo verder.",
             ["weinig aanbieders met een homogeen product: klanten kiezen op prijs", "één verlaagt de prijs en de anderen volgen"])
    b.uitleg("kvorm", 3, "Fuseren", "Twee supermarktketens fuseren. Leg uit wat een fusie is en waarop ze vooral besparen.", "Uitleg",
             "Bij een fusie vormen twee bedrijven samen één nieuw bedrijf. Ze besparen vooral op vaste kosten, bijvoorbeeld één hoofdkantoor en één administratie in plaats van twee.",
             ["twee bedrijven vormen samen één nieuw bedrijf", "besparing vooral op vaste kosten"])

    b.mc("kkartel", 2, "Drie bouwbedrijven spreken af wie welke opdracht krijgt. Wat is dit?", "Een kartel", ["Een fusie", "Een monopolie", "Een prijzenoorlog"],
         "Een afspraak om de concurrentie te beperken is een kartel. Dat is verboden.")
    b.mc("kkartel", 1, "Wie geeft boetes aan kartels?", "De ACM", ["De WTO", "Het CBS", "De ECB"], "De Autoriteit Consument en Markt onderzoekt kartels en geeft boetes.")
    b.mc("kkartel", 1, "Wat spreken bedrijven in een kartel vaak af?", "Een vaste prijs", ["Meer reclame", "Hogere lonen", "Lagere btw"], "In een kartel spreken bedrijven bijvoorbeeld samen één prijs af.")
    b.mc("kkartel", 2, "Waarom is een kartel slecht voor consumenten?", "Ze betalen meer", ["Ze krijgen meer keuze", "De btw gaat omlaag", "Er komen meer winkels"], "Zonder concurrentie kunnen de bedrijven een hogere prijs vragen.")
    b.uitleg("kkartel", 3, "Verboden afspraak", "Leg uit waarom kartels verboden zijn. Leg ook uit wat de ACM doet.", "Uitleg",
             "Bij een kartel beperken bedrijven de concurrentie, bijvoorbeeld met één hoge prijs. Consumenten betalen dan te veel. De ACM onderzoekt kartels en geeft boetes.",
             ["kartel beperkt de concurrentie: consumenten betalen te veel", "de ACM onderzoekt kartels en geeft boetes"])


maak("j4h3", "3", "We gaan voor winst", PARS, ONDERWERPEN, vul)
