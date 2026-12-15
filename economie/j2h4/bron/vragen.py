# Vragenbank hoofdstuk 4 "Hoe maken we het?" (2 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j2h4/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j2h4.
# Inhoud: de begrippen, leerdoelen, quizvragen en formules van de lesapp (apps/jaar-2_mavo_hoofdstuk-4.html). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "p": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="4.1", t="Hoe produceren we?"), dict(id="4.2", t="Wat kost productie?"), dict(id="4.3", t="Kun je meer produceren?"), dict(id="4.4", t="Hoe maak je winst?")]
ONDERWERPEN = [
 dict(id="pkolom", par="4.1", t="Productiefasen en de bedrijfskolom", tip="Produceren: goederen maken en diensten leveren. Productiefasen: de stappen van grondstof tot eindproduct. De bedrijfskolom: alle bedrijven die na elkaar aan een product werken. Bovenaan het bedrijf dat de grondstof uit de natuur haalt, onderaan de winkel. De consument hoort er niet bij."),
 dict(id="ptoeg", par="4.1", rek=True, t="Toegevoegde waarde", tip="Toegevoegde waarde = verkoopprijs − inkoopprijs. Die bestaat uit de kosten van de bewerking en de winst."),
 dict(id="pfactor", par="4.1", t="Productiesectoren en productiefactoren", tip="Sectoren: agrarisch (landbouw, grondstoffen winnen), industrieel (van grondstoffen producten maken), dienstverlenend (diensten). Productiefactoren: natuur (grondstoffen, zonlicht, water), arbeid (het werk van mensen) en kapitaal (geld voor hulpmiddelen). Kapitaalgoederen: gebouwen, machines, gereedschap, voertuigen."),
 dict(id="pkost", par="4.1", rek=True, t="Productiekosten en kostprijs", tip="Productiekosten: alle kosten bij het produceren. Kostprijs per product = totale productiekosten : aantal producten. Een lage kostprijs: goedkoper verkopen of meer winst."),
 dict(id="pmilieu", par="4.2", t="Milieuschade en wie betaalt", tip="Milieuschade: schade aan onze leefomgeving. Bedrijfskosten betaalt het bedrijf, zoals huur, loon en energie. Maatschappelijke kosten: nadelen voor de samenleving, zoals belastinggeld om zwerfafval op te ruimen. De vervuiler betaalt: wie schade veroorzaakt, lost het op en betaalt. Negatieve externe effecten: nadelige gevolgen voor anderen."),
 dict(id="pduur", par="4.2", t="Duurzaam produceren en kringloopeconomie", tip="Te veel CO₂ zorgt voor klimaatverandering. Duurzaam produceren: met geen of minder schade voor mens en milieu. Recycling: van afval nieuwe materialen maken. Lineaire economie: grondstof → product → weggooien. Kringloopeconomie: afval is grondstof en producten gaan langer mee; er zijn minder grondstoffen nodig."),
 dict(id="pinvest", par="4.3", rek=True, t="Investeren en afschrijving", tip="Investeren: kapitaalgoederen kopen om meer, beter of goedkoper te produceren. Kapitaalgoederen slijten. Afschrijving per jaar = (aanschafprijs − restwaarde) : aantal gebruiksjaren. Restwaarde: wat het na gebruik nog oplevert. Afschrijving is een bedrijfskost."),
 dict(id="ptech", par="4.3", t="Mechanisering, automatisering en robotisering", tip="Mechanisering: machines nemen zwaar werk over. Automatisering: computers en programma's sturen de productie aan. Robotisering: een bijzondere vorm van automatisering waarbij robots het werk doen. Gevolg: sneller en beter produceren, lagere productiekosten. Nadeel: onderhouds- en afschrijvingskosten."),
 dict(id="pprod", par="4.3", rek=True, t="Arbeidsproductiviteit", tip="Arbeidsproductiviteit = totale productie : aantal werknemers. Die stijgt door betere machines, scholing en arbeidsverdeling. Stijgt de arbeidsproductiviteit, dan daalt de kostprijs: de arbeidskosten worden over meer producten verdeeld."),
 dict(id="pondern", par="4.4", t="Ondernemen: arbeidsintensief of kapitaalintensief", tip="Een ondernemer verdient een inkomen met een eigen bedrijf en heeft geen zeker inkomen. Een werknemer in loondienst krijgt een afgesproken loon. Arbeidsintensief: naar verhouding meer met mensen dan met machines, zoals de zorg. Kapitaalintensief: naar verhouding meer met kapitaalgoederen, zoals een staalfabriek."),
 dict(id="pwinst", par="4.4", rek=True, t="Afzet, omzet en winst", tip="Afzet: het aantal verkochte producten. Omzet = afzet × verkoopprijs. Winst = omzet − kosten; zijn de kosten hoger, dan is het verlies. Wie lang verlies lijdt en zijn schulden niet kan betalen, gaat failliet."),
]


def vul(b):
    quiz(b, "j2h4", [
        "pkolom", "pkolom", "pkolom", "pkolom", "pkolom", "pkolom", "pkolom", "pkolom", "pkolom:2", "ptoeg",                 # 0-9
        "ptoeg", "ptoeg:2", "ptoeg:2", "pfactor", "pfactor", "pfactor", "pfactor", "pfactor", "pfactor", "pfactor",          # 10-19
        "pfactor:2", "pfactor", "pkost", "pkost", "pkost:2", "pkost:2", "pkost:2", "pmilieu", "pmilieu", "pmilieu",           # 20-29
        "pmilieu", "pmilieu:2", "pmilieu", "pmilieu:2", "pmilieu", "pmilieu", "pduur", "pduur:2", "pduur", "pduur",          # 30-39
        "pduur:2", "pduur", "pduur", "pduur", "pduur", "pduur:2", "pduur", "pmilieu", "pmilieu", "pinvest",                  # 40-49
        "pinvest", "pinvest", "pinvest", "pinvest", "pinvest", "pinvest:2", "pinvest:2", "pinvest:2", "ptech", "ptech",      # 50-59
        "ptech", "ptech", "ptech:2", None, "pinvest:2", "pprod", "pprod", "pprod:2", "pprod:2", "pprod:2",                   # 60-69
        "pprod", "pprod:2", "pprod:2", None, "pondern", None, "pondern", "pondern", "pondern", "pondern",                     # 70-79
        "pondern", None, "pwinst", "pwinst", "pwinst", "pwinst:2", "pwinst:2", "pwinst", "pwinst:2", "pwinst",               # 80-89
        "pwinst", "pwinst:2", "pwinst:2", "pwinst", "pwinst", "pwinst:2", "pwinst:2", "pwinst", "pmilieu:2", "pmilieu",      # 90-99
        "pduur", "pduur", "pprod", "ptech", "pinvest:2"], app="jaar-2_mavo_hoofdstuk-4.html")                                # 100-104
    p41(b)
    p42(b)
    p43(b)
    p44(b)


def p41(b):
    b.gf("pkolom", 1, [("Een bedrijfskolom bestaat uit alle bedrijven die na elkaar aan een product werken.", True), ("Bovenaan de bedrijfskolom staat de winkel.", False),
                       ("Grondstoffen komen uit de natuur.", True)],
         ["Bovenaan staat het bedrijf dat de grondstof uit de natuur haalt; onderaan de winkel."])
    keuzes(b, "pkolom", 2, "Grondstof of eindproduct?", "Is het een grondstof of een eindproduct?", ["Grondstof", "Eindproduct"], [
        ("IJzererts", 0), ("Een fiets in de fietsenwinkel", 1), ("Hout uit het bos", 0), ("Een spijkerbroek in de kledingwinkel", 1), ("Olie", 0), ("Een pak hagelslag in de supermarkt", 1)],
        ["Grondstoffen komen uit de natuur. Het eindproduct wordt in de winkel aan de consument verkocht."])
    b.uitleg("pkolom", 3, "Van koe tot kaas", "Een boer melkt koeien. Een kaasfabriek maakt van de melk kaas. Een supermarkt verkoopt de kaas. Jij koopt een stuk kaas. Leg uit welke bedrijven in de bedrijfskolom staan en wie bovenaan staat. Leg ook uit waarom jij er niet bij hoort.", "Uitleg",
             "In de bedrijfskolom staan de boer, de kaasfabriek en de supermarkt: zij werken na elkaar aan het product. Bovenaan staat de boer, die de grondstof (melk) levert. Jij hoort er niet bij: je bent consument, geen bedrijf, en je bewerkt het product niet verder.",
             ["boer, kaasfabriek en supermarkt; bovenaan de boer (grondstof)", "de consument is geen bedrijf en bewerkt het product niet verder"])

    reken(b, "ptoeg", 1, "Een fiets", "Een fietsenwinkel koopt een fiets in voor €420 en verkoopt hem voor €699.",
          [("Bereken de toegevoegde waarde van de winkel.", D(279), "Toegevoegde waarde", "€", "verkoopprijs − inkoopprijs = 699 − 420 = €279,00")])
    reken(b, "ptoeg", 2, "Een brood", "Per brood: de boer verkoopt tarwe voor €0,30 aan een meelfabriek. De meelfabriek verkoopt het meel voor €0,85 aan de bakker. De bakker verkoopt het brood voor €3,10.",
          [("Bereken de toegevoegde waarde van de meelfabriek.", D("0.55"), "Meelfabriek", "€", "0,85 − 0,30 = €0,55"),
           ("Bereken de toegevoegde waarde van de bakker.", D("2.25"), "Bakker", "€", "3,10 − 0,85 = €2,25")])
    strikt(b, "ptoeg", 3, "Schoenen", "Een schoenmaker koopt leer voor €38 per paar. Hij verkoopt de schoenen voor €95 aan een winkel. De winkel verkoopt ze voor €149,95.",
          [("Bereken de toegevoegde waarde van de schoenmaker.", D(57), "Schoenmaker", "€", "95 − 38 = €57,00"),
           ("Bereken de toegevoegde waarde van de winkel.", D("54.95"), "Winkel", "€", "149,95 − 95 = €54,95"),
           ("De toegevoegde waarde bestaat uit de kosten van de bewerking en de winst. De schoenmaker heeft per paar €41 kosten voor loon en energie. Hoeveel winst maakt hij per paar?", D(16), "Winst", "€", "57 − 41 = €16,00"),
           ("Hoeveel procent van de verkoopprijs in de winkel is de toegevoegde waarde van de winkel? Rond af op één decimaal.", rnd(D("54.95") / D("149.95") * 100, 1), "Deel", "%", "54,95 : 149,95 × 100 = 36,6%")])

    keuzes(b, "pfactor", 1, "Welke productiefactor?", "Bij welke productiefactor hoort het?", ["Natuur", "Arbeid", "Kapitaal"], [
        ("Water voor een kwekerij", 0), ("De koks in een restaurant", 1), ("Een nieuwe heftruck voor het magazijn", 2),
        ("Grond voor een akker", 0), ("De monteur in een garage", 1), ("Een lening voor een nieuwe machine", 2)],
        ["Natuur: wat de natuur levert. Arbeid: het werk van mensen. Kapitaal: geld voor hulpmiddelen en de kapitaalgoederen zelf."])
    b.gf("pfactor", 2, [("Een visser hoort bij de agrarische sector.", True), ("Een taxibedrijf hoort bij de industriële sector.", False),
                        ("Gebouwen, machines en gereedschap zijn kapitaalgoederen.", True)],
         ["Een taxibedrijf levert een dienst: het hoort bij de dienstverlenende sector."])
    b.uitleg("pfactor", 3, "De fietsenmaker", "Fietsenmaker Ravi heeft een werkplaats, gereedschap en twee monteurs. Hij gebruikt ook water om fietsen schoon te maken. Leg met de drie productiefactoren uit wat Ravi nodig heeft om te produceren. Leg ook uit in welke sector zijn bedrijf hoort.", "Uitleg",
             "Natuur: het water. Arbeid: het werk van de twee monteurs (en van Ravi zelf). Kapitaal: de werkplaats en het gereedschap, dat zijn kapitaalgoederen. Ravi repareert fietsen: dat is een dienst, dus zijn bedrijf hoort bij de dienstverlenende sector.",
             ["natuur: water; arbeid: de monteurs; kapitaal: werkplaats en gereedschap", "dienstverlenende sector: hij levert een dienst (repareren)"])

    reken(b, "pkost", 1, "Taarten", "Een bakker maakt 400 taarten. De totale productiekosten zijn €3.600.",
          [("Bereken de kostprijs per taart.", D(9), "Kostprijs", "€", "totale productiekosten : aantal producten = 3.600 : 400 = €9,00")])
    reken(b, "pkost", 2, "Posters", "Een drukkerij maakt 2.500 posters. De kosten: papier €450, inkt €320, loon €980 en energie €250.",
          [("Bereken de totale productiekosten.", D(2000), "Totaal", "€", "450 + 320 + 980 + 250 = €2.000,00"),
           ("Bereken de kostprijs per poster.", D("0.80"), "Kostprijs", "€", "2.000 : 2.500 = €0,80")])
    strikt(b, "pkost", 3, "Kaarsen", "Een kaarsenmaker maakt 800 kaarsen per maand. Haar kosten per maand: huur €600, de machine €400 en was en lont €1.400.",
          [("Bereken de totale productiekosten per maand.", D(2400), "Totaal", "€", "600 + 400 + 1.400 = €2.400,00"),
           ("Bereken de kostprijs per kaars.", D(3), "Kostprijs", "€", "2.400 : 800 = €3,00"),
           ("De volgende maand maakt ze 1.200 kaarsen. Huur en machine blijven gelijk; was en lont kosten dan €2.000. Bereken de nieuwe kostprijs.", D("2.50"), "Nieuwe kostprijs", "€", "(600 + 400 + 2.000) : 1.200 = 3.000 : 1.200 = €2,50"),
           ("Met hoeveel procent is de kostprijs gedaald? Rond af op één decimaal.", rnd(D("0.5") / 3 * 100, 1), "Daling", "%", "(3,00 − 2,50) : 3,00 × 100 = 16,7%")])


def p42(b):
    keuzes(b, "pmilieu", 1, "Wie betaalt?", "Zijn het bedrijfskosten of maatschappelijke kosten?", ["Bedrijfskosten", "Maatschappelijke kosten"], [
        ("De huur van een fabriekshal", 0), ("Belastinggeld om zwerfafval op te ruimen", 1), ("Het loon van de medewerkers", 0),
        ("De gemeente ruimt plastic op het strand op", 1), ("De energierekening van een bakkerij", 0), ("Met belastinggeld wordt vervuilde grond schoongemaakt", 1)],
        ["Bedrijfskosten betaalt het bedrijf zelf. Maatschappelijke kosten betalen we samen."])
    b.gf("pmilieu", 2, [("'De vervuiler betaalt': wie milieuschade veroorzaakt, moet het zelf oplossen en betalen.", True), ("Als de vervuiler niet betaalt, betaalt niemand de schade.", False),
                        ("Overlast voor buren is een negatief extern effect.", True)],
         ["Betaalt de vervuiler niet, dan betalen we de kosten met z'n allen."])
    b.uitleg("pmilieu", 3, "Na het festival", "Na een festival ligt het strand vol afval. De gemeente laat het opruimen met belastinggeld. Leg uit wat voor kosten dit zijn. Leg ook uit hoe het zou gaan als 'de vervuiler betaalt'.", "Uitleg",
             "Het zijn maatschappelijke kosten: een nadeel voor de samenleving, betaald met belastinggeld, dus door ons allemaal. Als de vervuiler betaalt, moet het festival het afval zelf opruimen en de kosten zelf betalen.",
             ["maatschappelijke kosten: we betalen samen, met belastinggeld", "de vervuiler betaalt: het festival ruimt zelf op en betaalt zelf"])

    keuzes(b, "pduur", 1, "Lineair of kringloop?", "Past het bij een lineaire economie of bij een kringloopeconomie?", ["Lineaire economie", "Kringloopeconomie"], [
        ("Een wegwerpbeker", 0), ("Tweedehands kleding kopen", 1), ("Een plastic rietje na één keer weggooien", 0),
        ("Van oud papier nieuw karton maken", 1), ("Een telefoon na twee jaar weggooien", 0), ("Een kledingmerk neemt oude shirts in en maakt er nieuwe van", 1)],
        ["Lineair: grondstof, product, weggooien. Kringloop: afval wordt grondstof en producten gaan langer mee."])
    b.gf("pduur", 2, [("Te veel CO₂ in de lucht zorgt voor klimaatverandering.", True), ("Onze economie is nu al helemaal circulair.", False),
                      ("Met zonnepanelen en isoleren kunnen huishoudens minder energie gebruiken.", True),
                      ("In een kringloopeconomie hoeven er minder grondstoffen uit de natuur te worden gehaald.", True)],
         ["Onze economie is nog grotendeels lineair."])
    b.uitleg("pduur", 3, "Een spijkerbroek", "Een kledingmerk maakt spijkerbroeken. Oude broeken worden nu weggegooid. Het merk wil overstappen op een kringloopeconomie. Leg uit wat het verschil is tussen een lineaire economie en een kringloopeconomie. Noem ook een voordeel van de kringloopeconomie.", "Uitleg",
             "Lineaire economie: grondstoffen uit de natuur, een product maken en het na gebruik weggooien. Kringloopeconomie: afval is de grondstof voor nieuwe materialen en producten gaan langer mee, bijvoorbeeld oude broeken innemen en er nieuwe van maken. Voordeel: er hoeven minder grondstoffen uit de natuur gehaald te worden.",
             ["lineair: grondstof, product, weggooien; kringloop: afval wordt grondstof", "voordeel: minder grondstoffen uit de natuur nodig"])


def p43(b):
    reken(b, "pinvest", 1, "Een machine", "Een machine kost €12.000. Hij gaat 4 jaar mee en heeft dan een restwaarde van €2.000.",
          [("Bereken de afschrijving per jaar.", D(2500), "Afschrijving", "€", "(aanschafprijs − restwaarde) : gebruiksjaren = (12.000 − 2.000) : 4 = €2.500,00")])
    reken(b, "pinvest", 2, "Nieuwe stoelen", "Een kapper koopt kappersstoelen voor €4.800. Ze gaan 6 jaar mee en zijn daarna niets meer waard.",
          [("Bereken de afschrijving per jaar.", D(800), "Afschrijving", "€", "(4.800 − 0) : 6 = €800,00"),
           ("Hoeveel zijn de stoelen na 3 jaar nog waard?", D(2400), "Na 3 jaar", "€", "4.800 − 3 × 800 = €2.400,00")])
    strikt(b, "pinvest", 3, "De bestelbus", "Een hovenier koopt een bestelbus voor €34.600. Hij wil hem 5 jaar gebruiken en denkt hem dan voor €7.100 in te ruilen.",
          [("Bereken de afschrijving per jaar.", D(5500), "5 jaar", "€", "(34.600 − 7.100) : 5 = €5.500,00"),
           ("Hij gebruikt de bus toch 7 jaar en krijgt dan €3.100. Bereken de afschrijving per jaar.", D(4500), "7 jaar", "€", "(34.600 − 3.100) : 7 = €4.500,00"),
           ("Hoeveel euro per jaar is de afschrijving dan lager?", D(1000), "Lager", "€", "5.500 − 4.500 = €1.000,00"),
           ("Met hoeveel procent is de afschrijving per jaar lager? Rond af op één decimaal.", rnd(D(1000) / 5500 * 100, 1), "Lager", "%", "1.000 : 5.500 × 100 = 18,2%")])

    keuzes(b, "ptech", 1, "Welke ontwikkeling?", "Welke ontwikkeling zie je?", ["Mechanisering", "Automatisering", "Robotisering"], [
        ("Een graafmachine graaft een gat.", 0), ("Een computerprogramma bestelt zelf nieuwe voorraad.", 1), ("Lasrobots in een autofabriek", 2),
        ("Een tractor ploegt de akker.", 0), ("Een computer regelt de temperatuur in een kas.", 1), ("Een robotarm legt snoepjes in doosjes.", 2)],
        ["Mechanisering: machines doen zwaar werk. Automatisering: computers sturen de productie. Robotisering: robots doen het werk."])
    b.gf("ptech", 2, [("Door robotisering kunnen bedrijven sneller produceren en dalen de productiekosten.", True), ("Robotisering is een bijzondere vorm van mechanisering.", False),
                      ("Een nadeel van investeren in machines zijn de onderhouds- en afschrijvingskosten.", True)],
         ["Robotisering is een bijzondere vorm van automatisering."])
    b.uitleg("ptech", 3, "De tomatenkweker", "Een tomatenkweker laat de temperatuur in de kas regelen door een computer. De tomaten worden geplukt door een robot. Leg uit welke twee ontwikkelingen je hier ziet. Noem ook een voordeel en een nadeel voor het bedrijf.", "Uitleg",
             "Automatisering: een computer stuurt de productie aan (de temperatuur). Robotisering: een robot doet het werk (plukken); dat is een bijzondere vorm van automatisering. Voordeel: sneller en beter produceren en lagere productiekosten. Nadeel: onderhouds- en afschrijvingskosten van de machines.",
             ["automatisering (computer regelt) en robotisering (robot plukt)", "voordeel: sneller, beter, lagere kosten; nadeel: onderhouds- en afschrijvingskosten"])

    reken(b, "pprod", 1, "Stoelen", "In een fabriek maken 15 werknemers 3.000 stoelen per maand.",
          [("Bereken de arbeidsproductiviteit.", D(200), "Per werknemer", "stoelen", "totale productie : aantal werknemers = 3.000 : 15 = 200 stoelen per werknemer per maand")])
    reken(b, "pprod", 2, "Een nieuwe machine", "Een drukkerij maakt met 6 werknemers 7.200 boeken per week. Na de aankoop van een nieuwe machine maken 5 werknemers 7.500 boeken per week.",
          [("Bereken de arbeidsproductiviteit vóór de nieuwe machine.", D(1200), "Eerst", "boeken", "7.200 : 6 = 1.200 boeken per werknemer per week"),
           ("Bereken de arbeidsproductiviteit na de nieuwe machine.", D(1500), "Nu", "boeken", "7.500 : 5 = 1.500 boeken per werknemer per week"),
           ("Met hoeveel procent is de arbeidsproductiviteit gestegen?", D(25), "Stijging", "%", "(1.500 − 1.200) : 1.200 × 100 = 25%")])
    reken(b, "pprod", 3, "Een schoenenfabriek", "In een schoenenfabriek maken 8 werknemers 4.000 paar schoenen per week. De loonkosten zijn €6.400 per week.",
          [("Bereken de arbeidsproductiviteit.", D(500), "Per werknemer", "paar", "4.000 : 8 = 500 paar per werknemer per week"),
           ("Hoeveel loonkosten zitten er in één paar schoenen?", D("1.60"), "Loonkosten per paar", "€", "6.400 : 4.000 = €1,60"),
           ("Na een cursus maken dezelfde 8 werknemers 4.800 paar voor dezelfde loonkosten. Hoeveel loonkosten zitten er nu in één paar?", rnd(D(6400) / 4800, 2), "Nu per paar", "€", "6.400 : 4.800 = €1,33: de kostprijs daalt"),
           ("Met hoeveel procent is de arbeidsproductiviteit gestegen?", D(20), "Stijging", "%", "4.800 : 8 = 600; (600 − 500) : 500 × 100 = 20%")])


def p44(b):
    keuzes(b, "pondern", 1, "Mensen of machines?", "Produceert het bedrijf arbeidsintensief of kapitaalintensief?", ["Arbeidsintensief", "Kapitaalintensief"], [
        ("Een kinderopvang", 0), ("Een olieraffinaderij", 1), ("Een schoonmaakbedrijf", 0), ("Een elektriciteitscentrale", 1), ("Een school", 0), ("Een staalfabriek", 1)],
        ["Arbeidsintensief: naar verhouding meer met mensen. Kapitaalintensief: naar verhouding meer met kapitaalgoederen."])
    b.gf("pondern", 2, [("Een ondernemer krijgt elke maand een afgesproken loon.", False), ("Het inkomen van een ondernemer hangt af van de hoeveelheid werk en de prijzen die hij kan vragen.", True),
                        ("In de zorg en het onderwijs komt arbeidsintensief werk veel voor.", True)],
         ["Een werknemer in loondienst krijgt een afgesproken loon; een ondernemer heeft geen zeker inkomen."])
    b.uitleg("pondern", 3, "Twee bakkerijen", "Bakkerij A bakt met tien bakkers alles met de hand. Bakkerij B bakt met twee medewerkers en grote machines die per uur duizenden broden maken. Leg uit welke bakkerij arbeidsintensief en welke kapitaalintensief produceert. Noem ook een nadeel van de machines van bakkerij B.", "Uitleg",
             "Bakkerij A is arbeidsintensief: die produceert naar verhouding meer met mensen dan met machines. Bakkerij B is kapitaalintensief: die produceert naar verhouding meer met kapitaalgoederen. Nadeel van de machines: er zijn onderhouds- en afschrijvingskosten.",
             ["A arbeidsintensief (meer mensen), B kapitaalintensief (meer kapitaalgoederen)", "nadeel: onderhouds- en afschrijvingskosten"])

    reken(b, "pwinst", 1, "Bloemen", "Een kraam verkoopt 160 bossen bloemen voor €6,50 per bos.",
          [("Bereken de omzet.", D(1040), "Omzet", "€", "afzet × verkoopprijs = 160 × 6,50 = €1.040,00")])
    reken(b, "pwinst", 2, "De snackbar", "Een snackbar verkoopt in een week 850 patatjes voor €3,20 per stuk. De kosten: inkoop €780, loon €1.050, huur €400 en energie €210.",
          [("Bereken de omzet.", D(2720), "Omzet", "€", "850 × 3,20 = €2.720,00"),
           ("Bereken de totale kosten.", D(2440), "Kosten", "€", "780 + 1.050 + 400 + 210 = €2.440,00"),
           ("Bereken de winst.", D(280), "Winst", "€", "2.720 − 2.440 = €280,00")])
    strikt(b, "pwinst", 3, "Het zwembad", "Een zwembad verkoopt in juli 6.400 kaartjes voor €5,50 per stuk. In augustus is de omzet €29.700 bij dezelfde prijs. De kosten zijn elke maand €33.000.",
          [("Bereken de omzet in juli.", D(35200), "Omzet juli", "€", "6.400 × 5,50 = €35.200,00"),
           ("Bereken de winst in juli.", D(2200), "Winst juli", "€", "35.200 − 33.000 = €2.200,00"),
           ("Bereken het resultaat in augustus. Typ een min-teken bij verlies.", D(-3300), "Augustus", "€", "29.700 − 33.000 = −€3.300: verlies"),
           ("Bereken de afzet in augustus.", D(5400), "Afzet augustus", "kaartjes", "afzet = omzet : verkoopprijs = 29.700 : 5,50 = 5.400 kaartjes"),
           ("Met hoeveel procent is de afzet gedaald? Rond af op één decimaal.", rnd(D(1000) / 6400 * 100, 1), "Daling", "%", "(6.400 − 5.400) : 6.400 × 100 = 15,6%")])


maak("j2h4", "4", "Hoe maken we het?", PARS, ONDERWERPEN, vul)
