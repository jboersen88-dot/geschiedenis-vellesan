# Vragenbank H5, paragraaf 5.1 Overheid, burgers en bedrijven. Onderwerpen: sectoren, goederen, privatiseren, sturen, procent.
# Bron: de PowerPoint 5.1 (2026) van de docent, zijn herhalingsvragen en nakijkbladen, en de begrippen van de leeromgeving (lesapp.py).
# De bedragen in de rekenopgaven zijn verzonnen, in verzonnen situaties. Alleen de kosten per leerling (2023) komen van dia 36.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, eu, ek, pc, rnd, F_PCT, F_DEEL, F_NO
from vbhulp import personen, heel

SECTOR = ["Collectieve sector", "Particuliere sector"]
PO_2023, VO_2023 = D(6600), D(7300)  # kosten voor de overheid per leerling per jaar (dia 36: basisonderwijs en voortgezet onderwijs, 2023)


def vul(b):
    sectoren(b)
    goederen(b)
    privatiseren(b)
    sturen(b)
    procent_begrip(b)
    procent1(b)
    procent2(b)
    procent3(b)


# ------------------------------------------------------------------ collectieve en particuliere sector
def sectoren(b):
    ps = personen(5101, 6)
    b.mc("sectoren", 1, "Hoe heet de collectieve sector ook wel?", "De publieke sector",
         ["De marktsector", "De dienstensector", "De particuliere sector"],
         "De collectieve sector heet ook de publieke sector. De particuliere sector heet ook de marktsector.")
    b.mc("sectoren", 1, "De overheid bestaat uit drie delen. Welke zijn dat?", "Het Rijk, de provincies en de gemeenten",
         ["Het Rijk, de bedrijven en de gemeenten", "De provincies, de banken en de gemeenten", "Het Rijk, de provincies en de bedrijven"],
         "De overheid bestaat uit het Rijk, de provincies en de gemeenten.")
    b.mc("sectoren", 1, "Hoe noem je mensen die bij de overheid werken?", "Ambtenaren",
         ["Ondernemers", "Winkeliers", "Consumenten"],
         "Wie bij de overheid werkt, is ambtenaar. Ambtenaren horen bij de collectieve sector.")
    b.mc("sectoren", 1, "Waarom moet een bedrijf in de particuliere sector winst maken?", "Anders kan het bedrijf niet blijven bestaan",
         ["Anders krijgt het bedrijf een boete van het Rijk", "Anders wordt het bedrijf vanzelf van de overheid", "Anders mag het bedrijf geen personeel aannemen"],
         "Een bedrijf kan alleen blijven bestaan als het winst maakt.")
    b.gf("sectoren", 1, [("Een supermarkt hoort bij de collectieve sector.", False),
                         ("In de collectieve sector is winst maken niet het doel.", True),
                         ("De gemeente hoort bij de collectieve sector.", True),
                         ("In de particuliere sector is weinig concurrentie.", False)],
         ["De collectieve sector is de overheid plus de instellingen van de sociale zekerheid. Die hoeven geen winst te maken.",
          "Een supermarkt is een bedrijf en hoort bij de particuliere sector. Daar is veel concurrentie."])
    b.indeel("sectoren", 1, "In welke sector werken zij?", "Kies bij elke persoon de sector waarin die werkt.", SECTOR, [
        ("Een ambtenaar op het gemeentehuis", 0),
        ("Een kapper met een eigen zaak", 1),
        ("Een militair in het leger", 0),
        ("Een rechter in de rechtbank", 0),
        ("De eigenaar van een webshop", 1),
        ("Een medewerker van de provincie", 0)],
        ["Collectieve sector: de overheid (Rijk, provincies, gemeenten) en wie daar werkt. Ook het leger en de rechtbank zijn van de overheid.",
         "Particuliere sector: burgers en bedrijven. Een kapper en een webshop zijn bedrijven. Zij willen winst maken."])

    p = ps[0]
    b.mc("sectoren", 2, "%s is agent bij de politie. In welke sector werkt %s?" % (p.n, p.hij),
         "In de collectieve sector, want de politie is van de overheid",
         ["In de particuliere sector, want de politie wil winst maken", "In de collectieve sector, want de politie wil winst maken",
          "In de particuliere sector, want de politie is van de overheid"],
         "De politie is van de overheid. De overheid hoort bij de collectieve sector en hoeft geen winst te maken.")
    b.mc("sectoren", 2, "Welke zin past bij de particuliere sector?", "Er is veel concurrentie",
         ["Er werken vooral ambtenaren", "Winst maken is niet nodig", "Het geld komt uit belastingen"],
         "In de particuliere sector concurreren bedrijven met elkaar om klanten. De andere zinnen passen bij de collectieve sector.")
    b.mc("sectoren", 2, "Wat past bij een baan in de collectieve sector?", "Veel baanzekerheid",
         ["Een deel van de winst", "Makkelijk ontslag", "Veel concurrentie"],
         "In de collectieve sector is veel baanzekerheid. In de particuliere sector kun je makkelijker ontslagen worden.")
    b.mc("sectoren", 2, "Een stad heeft twee ziekenhuizen. Ziekenhuis Noord is van de overheid. Ziekenhuis Zuid is van een bedrijf dat winst wil maken. Wat klopt?",
         "Noord is collectieve sector, Zuid is particuliere sector",
         ["Noord is particuliere sector, Zuid is collectieve sector", "Noord en Zuid zijn allebei collectieve sector", "Noord en Zuid zijn allebei particuliere sector"],
         "Wat van de overheid is, hoort bij de collectieve sector. Een bedrijf dat winst wil maken, hoort bij de particuliere sector.")
    b.gf("sectoren", 2, [("De instellingen van de sociale zekerheid horen bij de particuliere sector.", False),
                         ("Een bedrijf kan alleen blijven bestaan als het winst maakt.", True),
                         ("In de collectieve sector is veel marktwerking.", False),
                         ("De particuliere sector heet ook wel de publieke sector.", False),
                         ("Burgers en bedrijven vormen samen de particuliere sector.", True)],
         ["Collectieve sector (publieke sector): de overheid en de instellingen van de sociale zekerheid. Er is weinig marktwerking.",
          "Particuliere sector (marktsector): burgers en bedrijven."])
    b.indeel("sectoren", 2, "Kenmerken van de twee sectoren", "Kies bij elk kenmerk de sector waar het bij past.", SECTOR, [
        ("Veel concurrentie", 1),
        ("Hoeft geen winst te maken", 0),
        ("Weinig marktwerking", 0),
        ("Werkt vaak efficiënter", 1),
        ("Kan alleen bestaan als er winst is", 1),
        ("Wordt betaald uit belastingen en sociale premies", 0)],
        ["Collectieve sector: geen winst nodig, weinig concurrentie en weinig marktwerking, betaald uit belastingen en sociale premies.",
         "Particuliere sector: winst is nodig, veel concurrentie, vaak efficiënter."])

    p = ps[1]
    b.uitleg("sectoren", 3, "Moet de gemeente winst maken?",
             "Klopt dat? Leg uit wat het verschil is tussen de gemeente en een winkel als het om winst gaat.", "Klopt het? Met uitleg",
             "Nee. De gemeente hoort bij de collectieve sector. Die hoeft geen winst te maken. Een winkel hoort bij de particuliere sector. "
             "Een winkel kan alleen blijven bestaan als hij winst maakt.",
             ["nee: de gemeente (collectieve sector) hoeft geen winst te maken",
              "een winkel (particuliere sector) moet winst maken om te blijven bestaan"],
             tekst="%s zegt: “De gemeente moet net als een winkel elk jaar winst maken.”" % p.n)
    a, c = ps[2], ps[3]
    b.uitleg("sectoren", 3, "Twee banen, twee sectoren",
             "In welke sector werkt %s en in welke sector werkt %s? Noem daarna twee verschillen tussen die twee sectoren." % (a.n, c.n),
             "Twee sectoren en twee verschillen",
             "%s werkt in de collectieve sector, %s in de particuliere sector. Verschil 1: de collectieve sector hoeft geen winst te maken, "
             "een bedrijf in de particuliere sector wel. Verschil 2: in de collectieve sector is weinig concurrentie, in de particuliere sector veel. "
             "Ook goed: meer baanzekerheid in de collectieve sector, of hogere salarissen en efficiënter werken in de particuliere sector." % (a.n, c.n),
             ["de provincie hoort bij de collectieve sector en het bouwbedrijf bij de particuliere sector",
              "een juist verschil, bijvoorbeeld winst: in de collectieve sector niet nodig, in de particuliere sector wel",
              "een tweede juist verschil, bijvoorbeeld concurrentie, marktwerking, baanzekerheid, ontslag of salaris"],
             tekst="%s werkt bij de provincie. %s werkt bij een bouwbedrijf." % (a.n, c.n))
    a, c = ps[4], ps[5]
    b.mc("sectoren", 3, "%s werkt bij de provincie. %s werkt bij een supermarkt die al jaren verlies maakt. Wie loopt het meeste risico om ontslagen te worden?" % (a.n, c.n),
         "%s, want een bedrijf zonder winst kan niet blijven bestaan" % c.n,
         ["%s, want een supermarkt hoort bij de collectieve sector" % c.n, "%s, want de provincie moet elk jaar veel winst maken" % a.n,
          "%s, want bij de overheid is weinig baanzekerheid" % a.n],
         "Een bedrijf kan alleen blijven bestaan als het winst maakt. Bij de overheid is meer baanzekerheid.")
    b.mc("sectoren", 3, "De overheid en de sociale verzekeringen horen bij de collectieve sector. Waaruit worden ze vooral betaald?",
         "Overheid uit belastingen, sociale verzekeringen uit premies",
         ["Overheid uit premies, sociale verzekeringen uit belastingen", "Overheid uit winst, sociale verzekeringen uit belastingen",
          "Overheid uit belastingen, sociale verzekeringen uit winst"],
         "Het Rijk, de provincies en de gemeenten worden betaald uit belastingen. De sociale verzekeringen, zoals de AOW en de WW, worden betaald uit sociale premies.")
    b.mc("sectoren", 3, "De overheid verkoopt een ziekenhuis aan een bedrijf. Wat verandert er voor dat ziekenhuis?",
         "Het moet voortaan winst maken om te bestaan",
         ["Het krijgt voortaan al het geld uit de belastingen", "Het hoort voortaan bij de collectieve sector", "Het heeft voortaan geen concurrenten meer"],
         "Het ziekenhuis gaat van de collectieve naar de particuliere sector. Een bedrijf kan alleen blijven bestaan als het winst maakt.")
    b.gf("sectoren", 3, [("Wordt een ziekenhuis van de overheid verkocht aan een bedrijf? Dan gaat het naar de particuliere sector.", True),
                         ("De overheid heeft weinig concurrenten. Daarom is er in de collectieve sector weinig marktwerking.", True),
                         ("De AOW wordt betaald uit de winst van bedrijven.", False),
                         ("In de particuliere sector kun je makkelijker ontslagen worden dan bij de overheid.", True),
                         ("De collectieve sector bestaat alleen uit het Rijk.", False)],
         ["Van de overheid naar een bedrijf is van de collectieve naar de particuliere sector.",
          "Marktwerking betekent dat aanbieders concurreren. In de collectieve sector is weinig concurrentie.",
          "De AOW wordt betaald uit sociale premies.",
          "De collectieve sector is het Rijk, de provincies, de gemeenten en de instellingen van de sociale zekerheid."])
    b.indeel("sectoren", 3, "Overheid, sociale zekerheid of bedrijf?", "Kies bij elke situatie het deel dat erbij hoort.",
             ["Overheid", "Sociale zekerheid", "Particuliere sector"], [
                 ("Een rechter doet uitspraak in de rechtbank.", 0),
                 ("Ouderen krijgen elke maand AOW.", 1),
                 ("Agenten houden toezicht in de stad.", 0),
                 ("Iemand die werkloos is, krijgt een WW-uitkering.", 1),
                 ("Een bakker verkoopt brood om winst te maken.", 2),
                 ("Twee telefoonwinkels strijden om dezelfde klanten.", 2)],
             ["De overheid: het Rijk, de provincies en de gemeenten. Daar horen de rechtbank en de politie bij.",
              "De AOW en de WW horen bij de sociale zekerheid.", "Bedrijven horen bij de particuliere sector."],
             tekst="De collectieve sector heeft twee delen: de overheid en de instellingen van de sociale zekerheid. Daarnaast is er de particuliere sector.")


# ------------------------------------------------------------------ collectieve goederen
def goederen(b):
    p = personen(5107, 1)[0]
    b.mc("goederen", 1, "Wie zorgt er voor collectieve goederen?", "De overheid", ["De supermarkten", "De banken", "De vakbonden"],
         "Collectieve goederen zijn voorzieningen van de overheid, voor iedereen.")
    b.mc("goederen", 1, "De overheid zorgt voor de politie en het leger. Welke reden hoort daarbij?", "Veiligheid",
         ["Winst maken", "Concurrentie", "Marktwerking"],
         "De politie en het leger zijn er voor de veiligheid van iedereen.")
    b.mc("goederen", 1, "In welke rij staan alleen collectieve goederen?", "De rechtspraak, het leger en de dijken",
         ["De rechtspraak, de bakker en de dijken", "Het leger, de kapper en de bioscoop", "De dijken, het leger en de supermarkt"],
         "Voor de rechtspraak, het leger en de dijken zorgt de overheid. Een bakker, een kapper, een bioscoop en een supermarkt zijn bedrijven.")
    b.mc("goederen", 1, "Hoe betalen burgers mee aan collectieve goederen, zoals de politie?", "Via de belasting",
         ["Via een abonnement", "Via een rekening per keer", "Via de prijs in de winkel"],
         "Voor collectieve goederen betaal je niet apart. Iedereen betaalt mee via de belasting.")
    b.gf("goederen", 1, [("Collectieve goederen zijn voorzieningen van de overheid.", True),
                         ("Iedereen kan collectieve goederen gebruiken.", True),
                         ("Voor straatverlichting betaal je elke keer apart.", False),
                         ("De overheid hoeft geen winst te maken met collectieve goederen.", True)],
         ["De overheid zorgt voor collectieve goederen en betaalt ze. Iedereen kan ze gebruiken.",
          "Je betaalt er niet apart voor: ze worden betaald met belastinggeld. De overheid hoeft er geen winst mee te maken."])
    b.indeel("goederen", 1, "Collectief goed of niet?", "Kies bij elk voorbeeld: collectief goed of geen collectief goed.",
             ["Collectief goed", "Geen collectief goed"], [
                 ("Een nieuwe telefoon", 1),
                 ("De politie", 0),
                 ("De straatverlichting", 0),
                 ("De dijken", 0),
                 ("Een broodje van de bakker", 1),
                 ("Het onderwijs", 0)],
             ["Voor collectieve goederen zorgt de overheid, voor iedereen. Denk aan de politie, de straatverlichting, de dijken en het onderwijs.",
              "Een telefoon en een broodje koop je zelf bij een bedrijf."])

    b.mc("goederen", 2, "Een dijk beschermt een heel dorp tegen het water. Eén bewoner wil niet meebetalen aan de dijk. Wat klopt?",
         "Hij is toch beschermd: je kunt niemand buitensluiten",
         ["Hij is niet beschermd: de dijk werkt alleen voor betalers", "Hij is toch beschermd: de dijk is van een bedrijf",
          "Hij is niet beschermd: de overheid sluit hem buiten"],
         "Een dijk beschermt iedereen die erachter woont. Je kunt niemand buitensluiten. Daarom betaalt de overheid de dijk, met belastinggeld.")
    b.mc("goederen", 2, "De overheid regelt de rechtspraak zelf. Welke reden hoort daarbij?", "Kwaliteit behouden",
         ["Meer winst maken", "Meer concurrentie", "Minder belasting innen"],
         "De overheid wil dat de rechtspraak goed blijft. Iedereen moet eerlijk behandeld worden.")
    b.mc("goederen", 2, "Een leerling in het voortgezet onderwijs kostte de overheid in 2023 %s per jaar. Waarom betaalt de overheid dat?" % ek(VO_2023),
         "Zo blijft school voor iedereen betaalbaar",
         ["Zo maakt de overheid winst op elke leerling", "Zo krijgen scholen meer concurrentie", "Zo hoeven leraren geen loon te krijgen"],
         "Onderwijs moet voor iedereen betaalbaar blijven. Daarom betaalt de overheid het, met belastinggeld.")
    b.mc("goederen", 2, "Een collectief goed herken je aan twee dingen. Welke zijn dat?", "De overheid betaalt het en iedereen kan het gebruiken",
         ["Bedrijven betalen het en iedereen kan het gebruiken", "De overheid betaalt het en alleen rijke mensen gebruiken het",
          "Bedrijven betalen het en alleen klanten kunnen het gebruiken"],
         "De overheid zorgt voor een collectief goed en betaalt het. Iedereen kan het gebruiken.")
    b.gf("goederen", 2, [("De politie en het leger zijn er voor de veiligheid van iedereen.", True),
                         ("Collectieve goederen worden betaald uit de winst van de overheid.", False),
                         ("Onderwijs is een collectief goed omdat scholen winst moeten maken.", False),
                         ("De overheid regelt de rechtspraak zelf om de kwaliteit te behouden.", True),
                         ("Straatverlichting is er alleen voor mensen die ervoor betalen.", False)],
         ["Redenen voor collectieve goederen: veiligheid, kwaliteit behouden, wat iedereen gebruikt en betaalbaarheid.",
          "Collectieve goederen zijn er voor iedereen. Ze worden betaald met belastinggeld. De overheid hoeft er geen winst mee te maken."])
    b.indeel("goederen", 2, "Welke reden past erbij?", "Kies bij elke zin de reden die het best past.",
             ["Veiligheid", "Wat iedereen gebruikt", "Betaalbaarheid"], [
                 ("De lantaarnpalen in de straat geven iedereen licht.", 1),
                 ("De politie houdt toezicht op straat.", 0),
                 ("Het leger beschermt het land.", 0),
                 ("Elk kind kan naar school, ook als de ouders weinig geld hebben.", 2),
                 ("Over de brug in de stad mag iedereen rijden.", 1),
                 ("Ouders hoeven de leraar niet zelf te betalen.", 2)],
             ["Veiligheid: politie en leger.",
              "Wat iedereen gebruikt: straatverlichting, wegen en bruggen. Je kunt mensen er niet apart voor laten betalen.",
              "Betaalbaarheid: onderwijs moet voor iedereen te betalen zijn."])

    b.uitleg("goederen", 3, "Een abonnement op straatverlichting",
             "Leg uit waarom het bedrijf hiermee weinig geld zal verdienen. Schrijf ook op wie de straatverlichting daarom betaalt, en met welk geld.",
             "Uitleg, wie betaalt en met welk geld",
             "Wie geen abonnement neemt, heeft toch licht in de straat. Je kunt niemand buitensluiten. Dus betalen veel mensen niet en verdient het bedrijf weinig. "
             "Daarom betaalt de overheid de straatverlichting, met belastinggeld.",
             ["wie niet betaalt, heeft toch licht: je kunt niemand buitensluiten of apart laten betalen",
              "de overheid betaalt de straatverlichting", "met belastinggeld"],
             tekst="Een bedrijf wil de lantaarnpalen in een dorp overnemen. Alleen wie een abonnement neemt, betaalt voor het licht.")
    b.uitleg("goederen", 3, "Redenen voor collectieve goederen",
             "Noem twee redenen waarom de overheid collectieve goederen regelt. Geef bij elke reden een voorbeeld van een collectief goed.",
             "Twee redenen, elk met een voorbeeld",
             "Veiligheid: politie en leger. Kwaliteit behouden: de rechtspraak. Wat iedereen gebruikt: straatverlichting of dijken. Betaalbaarheid: onderwijs. Twee van deze vier is genoeg.",
             ["een juiste reden met een passend voorbeeld, bijvoorbeeld veiligheid: politie of leger",
              "een tweede juiste reden met een passend voorbeeld (kwaliteit: rechtspraak, wat iedereen gebruikt: straatverlichting of dijken, betaalbaarheid: onderwijs)"])
    b.mc("goederen", 3, "De overheid betaalt het onderwijs. De overheid regelt ook de rechtspraak zelf. Welke twee redenen horen daarbij?",
         "Betaalbaarheid en kwaliteit behouden",
         ["Veiligheid en meer winst maken", "Concurrentie en betaalbaarheid", "Marktwerking en kwaliteit behouden"],
         "Onderwijs moet voor iedereen betaalbaar blijven. Bij de rechtspraak wil de overheid de kwaliteit behouden.")
    b.mc("goederen", 3, "%s zegt: “Ik bel nooit de politie. Dus ik hoef er niet aan mee te betalen.” Wat klopt?" % p.n,
         "Nee, iedereen betaalt mee via de belasting",
         ["Ja, je betaalt alleen als je de politie belt", "Ja, alleen bedrijven betalen voor de politie", "Nee, de politie krijgt geld van een abonnement"],
         "De politie is een collectief goed. Je betaalt er niet apart voor. Iedereen betaalt mee via de belasting, ook wie de politie nooit nodig heeft.")
    gezin, half = 2 * PO_2023 + VO_2023, PO_2023 + VO_2023
    b.mc("goederen", 3, "In 2023 kostte een leerling op de basisschool de overheid %s per jaar. In het voortgezet onderwijs was dat %s. "
         "Een gezin heeft twee kinderen op de basisschool en één kind in het voortgezet onderwijs. Stel dat de overheid niets betaalt. "
         "Wat moet dit gezin dan per jaar betalen, en welke reden van de overheid zie je hier?" % (ek(PO_2023), ek(VO_2023)),
         "%s, de reden is betaalbaarheid" % ek(gezin),
         ["%s, de reden is betaalbaarheid" % ek(half), "%s, de reden is veiligheid" % ek(gezin), "%s, de reden is veiligheid" % ek(half)],
         "2 × %s + %s = %s. Dat is voor veel gezinnen te duur. De overheid betaalt onderwijs, zodat het voor iedereen betaalbaar blijft." % (g(PO_2023), g(VO_2023), ek(gezin)))
    b.gf("goederen", 3, [("Wie geen belasting betaalt, mag de straatverlichting niet gebruiken.", False),
                         ("Een bedrijf kan moeilijk geld verdienen met een dijk, omdat je niemand kunt buitensluiten.", True),
                         ("De overheid betaalt onderwijs, zodat ook kinderen van ouders met weinig geld naar school kunnen.", True),
                         ("Bij een collectief goed betaalt alleen de gebruiker.", False),
                         ("De overheid regelt de rechtspraak, zodat niet alleen rijke mensen hun gelijk krijgen.", True)],
         ["Collectieve goederen zijn er voor iedereen. Je kunt niemand buitensluiten, ook niet wie niet betaalt.",
          "Iedereen betaalt mee via de belasting, niet alleen de gebruiker.",
          "Onderwijs: betaalbaarheid. Rechtspraak: kwaliteit behouden. Iedereen wordt eerlijk behandeld."])
    b.indeel("goederen", 3, "Collectief goed of product van een bedrijf?", "Kies bij elk kenmerk waar het bij past.",
             ["Collectief goed", "Product van een bedrijf"], [
                 ("Iedereen betaalt mee via de belasting.", 0),
                 ("Je kunt niemand buitensluiten.", 0),
                 ("Je betaalt alleen als je het koopt.", 1),
                 ("Het is er voor iedereen, ook als je weinig geld hebt.", 0),
                 ("Wie niet betaalt, krijgt het niet.", 1),
                 ("De aanbieder wil er winst mee maken.", 1)],
             ["Collectief goed: betaald met belastinggeld en voor iedereen. Je kunt niemand buitensluiten.",
              "Product van een bedrijf: je betaalt zelf als je het koopt. Het bedrijf wil winst maken."])


# ------------------------------------------------------------------ marktwerking, aanbesteden, privatiseren en nationaliseren
def privatiseren(b):
    p = personen(5103, 1)[0]
    b.mc("privatiseren", 1, "Wat is nationaliseren?", "De overheid neemt een bedrijf over",
         ["De overheid verkoopt een bedrijf", "De overheid sluit een bedrijf", "De overheid geeft een bedrijf subsidie"],
         "Bij nationaliseren wordt een particulier bedrijf van de overheid. Het is het omgekeerde van privatiseren.")
    b.mc("privatiseren", 1, "De overheid privatiseert een taak. Wat betekent dat?", "De taak gaat van de overheid naar een bedrijf",
         ["De taak gaat van een bedrijf naar de overheid", "De overheid geeft elk jaar geld voor de taak", "De overheid heft extra belasting op de taak"],
         "Bij privatiseren geeft de overheid een taak uit handen. Een particulier bedrijf doet het voortaan: van de collectieve naar de particuliere sector.")
    b.mc("privatiseren", 1, "Wat gebeurt er bij een aanbesteding?", "Bedrijven doen een aanbod en het beste aanbod wint",
         ["De overheid koopt een bedrijf en wordt de eigenaar", "De overheid verkoopt een taak aan het duurste bedrijf", "Bedrijven spreken samen een vaste prijs af"],
         "De overheid wil een taak laten uitvoeren. Bedrijven doen een aanbod. Het bedrijf met het beste aanbod mag de taak doen.")
    b.mc("privatiseren", 1, "Waarop concurreren bedrijven bij marktwerking?", "Op prijs en op kwaliteit",
         ["Op subsidie en op belasting", "Op loon en op vakantiedagen", "Op het aantal ambtenaren"],
         "Bij marktwerking willen bedrijven klanten winnen. Dat doen ze met een lage prijs of een betere kwaliteit.")
    b.gf("privatiseren", 1, [("Bij marktwerking concurreren bedrijven met elkaar om klanten.", True),
                             ("Nationaliseren is het omgekeerde van privatiseren.", True),
                             ("Bij privatiseren neemt de overheid een bedrijf over.", False),
                             ("Bij een aanbesteding krijgt het beste aanbod de opdracht.", True),
                             ("Door marktwerking is er minder concurrentie.", False)],
         ["Privatiseren: een taak gaat van de overheid naar een bedrijf. Nationaliseren: de overheid neemt een bedrijf over.",
          "Marktwerking betekent juist dat bedrijven concurreren."])
    b.indeel("privatiseren", 1, "Privatiseren, nationaliseren of aanbesteden?", "Kies bij elke situatie het juiste begrip.",
             ["Privatiseren", "Nationaliseren", "Aanbesteden"], [
                 ("De overheid neemt een bank over.", 1),
                 ("Het treinvervoer gaat van de overheid naar een bedrijf.", 0),
                 ("De gemeente wil een nieuwe brug. Bouwbedrijven doen een aanbod. Het beste aanbod wint.", 2),
                 ("Drie bedrijven willen het park van de gemeente onderhouden. Het beste aanbod krijgt de opdracht.", 2),
                 ("Telefonie is geen taak van de overheid meer. Bedrijven nemen het over.", 0),
                 ("Een bedrijf dreigt te stoppen. De overheid neemt het bedrijf over.", 1)],
             ["Privatiseren: een taak gaat van de overheid naar een bedrijf.", "Nationaliseren: de overheid neemt een bedrijf over.",
              "Aanbesteden: bedrijven doen een aanbod, het beste aanbod krijgt de opdracht."])

    b.mc("privatiseren", 2, "Welke dienst is een voorbeeld van privatisering?", "De postbezorging", ["De rechtspraak", "De politie", "De straatverlichting"],
         "Voorbeelden van privatisering zijn de postbezorging, de telefonie en het treinvervoer. Voor de rechtspraak, de politie en de straatverlichting zorgt de overheid zelf.")
    b.mc("privatiseren", 2, "De telefonie is geprivatiseerd. Telefoonbedrijven strijden nu om klanten. Wat is daarvan waarschijnlijk het gevolg?",
         "Lagere prijzen, want de bedrijven concurreren",
         ["Hogere prijzen, want de bedrijven concurreren", "Lagere prijzen, want de overheid bepaalt de prijs", "Hogere prijzen, want er is maar één aanbieder"],
         "Bedrijven die concurreren, willen klanten winnen. Dat kan met een lagere prijs. De prijs kan dus dalen.")
    b.mc("privatiseren", 2, "Een postbedrijf is geprivatiseerd. Het bedrijf haalt de brievenbus weg in een klein dorp. Wat is de meest logische reden?",
         "Die brievenbus levert het bedrijf te weinig op",
         ["In dat dorp worden te veel brieven verstuurd", "De overheid heeft brievenbussen verboden", "Het bedrijf wil in dat dorp geen winst maken"],
         "Een bedrijf wil winst maken. Met wat te weinig oplevert, stopt het bedrijf. Dat is een nadeel van privatiseren.")
    b.mc("privatiseren", 2, "Welke gebeurtenis is een voorbeeld van nationaliseren?", "De overheid neemt spoorlijnen over van bedrijven",
         ["De overheid verkoopt een bank aan een bedrijf", "De gemeente besteedt het ophalen van afval aan", "De overheid geeft subsidie op een warmtepomp"],
         "In het Verenigd Koninkrijk nam de overheid spoorlijnen over. Dat is nationaliseren: van de particuliere sector naar de overheid. "
         "In Nederland gebeurde dat in 2008 met de bank ABN AMRO.")
    b.mc("privatiseren", 2, "Een bedrijf heeft geen enkele concurrent. Wat is daarvan het nadeel voor klanten?", "Het bedrijf hoeft minder zijn best te doen",
         ["Het bedrijf moet de prijs steeds weer verlagen", "Het bedrijf wordt vanzelf van de overheid", "Het bedrijf mag geen winst meer maken"],
         "Zonder concurrentie kunnen klanten nergens anders heen. Het bedrijf hoeft dan minder zijn best te doen. Bij marktwerking is dat anders.")
    b.gf("privatiseren", 2, [("Privatiseren kost de overheid meer belastinggeld.", False),
                             ("Na een privatisering moeten bedrijven met elkaar concurreren.", True),
                             ("Na een privatisering kan een dienst slechter en ook duurder worden.", True),
                             ("Door marktwerking gaat de verkoopprijs altijd omhoog.", False),
                             ("Bij een aanbesteding voert de overheid de taak zelf uit.", False)],
         ["Privatiseren kost de overheid minder belastinggeld en zorgt voor marktwerking. Door de concurrentie kan de prijs dalen.",
          "Het pakt niet altijd goed uit: de dienst kan slechter en ook duurder worden.",
          "Bij een aanbesteding doet een particulier bedrijf de taak, niet de overheid zelf."])
    b.indeel("privatiseren", 2, "Voordeel of nadeel van privatiseren?", "Kies bij elke zin: voordeel of nadeel van privatiseren.",
             ["Voordeel", "Nadeel"], [
                 ("De kwaliteit van de dienst kan dalen.", 1),
                 ("Het kost de overheid minder belastinggeld.", 0),
                 ("Bedrijven gaan efficiënter werken.", 0),
                 ("De overheid heeft minder controle op de kwaliteit.", 1),
                 ("De overheid hoeft minder te regelen.", 0),
                 ("De prijs kan juist stijgen.", 1)],
             ["Voordelen: minder belastinggeld, de overheid hoeft minder te regelen, door marktwerking gaan bedrijven efficiënter werken.",
              "Nadelen: de dienst kan slechter en duurder worden en de overheid heeft minder controle."])

    b.uitleg("privatiseren", 3, "Een ziekenhuis privatiseren",
             "Leg uit waardoor de prijs van de zorg na de privatisering kan dalen. Leg ook uit waardoor de prijs juist kan stijgen.",
             "Waarom dalen, en waarom stijgen?",
             "Dalen: er komt marktwerking. Het ziekenhuis moet concurreren en gaat efficiënter werken. Dan kan de prijs omlaag. "
             "Stijgen: een bedrijf wil winst maken. Daarom kan het de prijs verhogen.",
             ["dalen: door marktwerking of concurrentie gaat het ziekenhuis efficiënter werken of verlaagt het de prijs",
              "stijgen: het bedrijf wil winst maken en kan daarom de prijs verhogen"],
             tekst="De overheid wil een ziekenhuis privatiseren. Een bedrijf neemt het ziekenhuis over.")
    b.uitleg("privatiseren", 3, "Altijd goedkoper en beter?",
             "Klopt dat? Leg uit met een voordeel en een nadeel van privatiseren.", "Klopt het? Met een voordeel en een nadeel",
             "Nee, niet altijd. Voordeel: er komt marktwerking. Bedrijven concurreren, werken efficiënter en de prijs kan dalen. Ook kost het de overheid minder belastinggeld. "
             "Nadeel: soms mislukt het. Dan wordt de dienst slechter en duurder, omdat het bedrijf vooral winst wil maken.",
             ["nee, niet altijd: een privatisering kan mislukken",
              "een juist voordeel: marktwerking of concurrentie, efficiënter werken, een lagere prijs of minder belastinggeld",
              "een juist nadeel: de dienst wordt slechter of duurder, of het bedrijf stopt met wat geen winst oplevert"],
             tekst="%s zegt: “Na een privatisering wordt een dienst altijd goedkoper en beter.”" % p.n)
    b.mc("privatiseren", 3, "Waarom zorgt een aanbesteding voor marktwerking?", "Bedrijven moeten concurreren om de opdracht te krijgen",
         ["De overheid bepaalt welk bedrijf de meeste winst maakt", "Bedrijven spreken samen af wie de opdracht krijgt", "De overheid voert de opdracht daarna toch zelf uit"],
         "Bij een aanbesteding doen meer bedrijven een aanbod. Alleen het beste aanbod wint. Bedrijven moeten dus concurreren: dat is marktwerking.")
    b.mc("privatiseren", 3, "De overheid privatiseert een dienst. Welke rij laat zien hoe de prijs daardoor kan dalen?",
         "Meer concurrentie → efficiënter werken → lagere prijs",
         ["Minder concurrentie → efficiënter werken → lagere prijs", "Meer concurrentie → hogere kosten → lagere prijs",
          "Meer belastinggeld → meer ambtenaren → lagere prijs"],
         "Door privatiseren ontstaat marktwerking. Bedrijven concurreren en gaan efficiënter werken. Daardoor kan de verkoopprijs dalen.")
    b.mc("privatiseren", 3, "Een bank gaat van de particuliere sector naar de collectieve sector. Hoe heet dat, en wie is daarna de eigenaar?",
         "Nationaliseren, de overheid is eigenaar",
         ["Privatiseren, de overheid is eigenaar", "Nationaliseren, een bedrijf is eigenaar", "Privatiseren, een bedrijf is eigenaar"],
         "Van de particuliere sector naar de overheid is nationaliseren. De overheid neemt het bedrijf over en is dan de eigenaar.")
    b.gf("privatiseren", 3, [("Privatiseren is bedoeld om een dienst beter en goedkoper te maken.", True),
                             ("Na een privatisering kan een bedrijf stoppen met een dienst die geen winst oplevert.", True),
                             ("Een bedrijf dat winst wil maken, verlaagt daarom altijd de prijs.", False),
                             ("Als er maar één aanbieder is, is er veel marktwerking.", False),
                             ("Privatiseren kan voor de overheid goedkoper zijn, maar voor burgers duurder uitpakken.", True)],
         ["De overheid hoopt op een betere dienst voor minder geld. Dat lukt niet altijd.",
          "Een bedrijf wil winst maken. Het kan daarom de prijs verhogen of stoppen met wat geen winst oplevert.",
          "Marktwerking is er alleen als meer aanbieders concurreren om klanten."])
    b.indeel("privatiseren", 3, "Meer of minder marktwerking?", "Kies bij elke situatie: komt er meer of minder marktwerking?",
             ["Meer marktwerking", "Minder marktwerking"], [
                 ("De overheid neemt alle spoorlijnen over.", 1),
                 ("Er komt een tweede busbedrijf bij dat dezelfde klanten wil.", 0),
                 ("Een postbedrijf krijgt concurrentie van twee nieuwe bedrijven.", 0),
                 ("Twee telefoonbedrijven gaan samen verder als één bedrijf.", 1),
                 ("De overheid privatiseert een dienst. Meer bedrijven mogen die dienst aanbieden.", 0)],
             ["Marktwerking: aanbieders concurreren om klanten. Meer aanbieders betekent meer concurrentie.",
              "Minder aanbieders, of een overheid die alles zelf doet, betekent minder marktwerking."])


# ------------------------------------------------------------------ aanmoedigen en ontmoedigen: subsidie en accijns
def sturen(b):
    p = personen(5104, 1)[0]
    b.mc("sturen", 1, "Wat is accijns?", "Extra belasting op een product",
         ["Extra korting op een product", "Geld van de overheid voor een bedrijf", "Een boete voor een bedrijf"],
         "Accijns is extra belasting op een product, bijvoorbeeld op alcohol, sigaretten en benzine.")
    b.mc("sturen", 1, "Wat is subsidie?", "Geld van de overheid om gedrag aan te moedigen",
         ["Belasting voor de overheid om gedrag af te remmen", "Geld van de bank om een huis te kunnen kopen", "Een boete van de overheid voor slecht gedrag"],
         "Subsidie is geld van de overheid om gewenst gedrag aan te moedigen.")
    b.mc("sturen", 1, "Op welk product zit accijns?", "Benzine", ["Brood", "Melk", "Groente"],
         "Er zit accijns op alcohol, sigaretten, benzine en diesel.")
    b.mc("sturen", 1, "Wat gebeurt er met de prijs van een product als er accijns op komt?", "De prijs gaat omhoog",
         ["De prijs gaat omlaag", "De prijs blijft gelijk", "De prijs halveert"],
         "Accijns is extra belasting. Die komt boven op de prijs. Het product wordt dus duurder.")
    b.gf("sturen", 1, [("Met subsidie moedigt de overheid gedrag aan.", True),
                       ("Accijns maakt een product goedkoper.", False),
                       ("Met accijns wil de overheid dat mensen meer van een product kopen.", False),
                       ("Op sigaretten zit accijns.", True)],
         ["Subsidie: aanmoedigen. Accijns: ontmoedigen.", "Accijns maakt een product duurder. De overheid hoopt dat mensen er dan minder van kopen."])
    b.indeel("sturen", 1, "Aanmoedigen of ontmoedigen?", "Kies bij elke maatregel wat de overheid ermee wil.", ["Aanmoedigen", "Ontmoedigen"], [
        ("Accijns op benzine", 1),
        ("Subsidie op een warmtepomp", 0),
        ("Accijns op bier en wijn", 1),
        ("Accijns op diesel", 1),
        ("Subsidie om je huis duurzamer te maken", 0),
        ("Subsidie voor een bedrijf met een vernieuwend product", 0)],
        ["Met subsidie moedigt de overheid gedrag aan.", "Met accijns ontmoedigt de overheid gedrag."])

    b.mc("sturen", 2, "De overheid wil dat mensen minder alcohol drinken. Welke maatregel past daarbij?", "De accijns op alcohol verhogen",
         ["De accijns op alcohol verlagen", "Subsidie geven op alcohol", "De prijs van alcohol verlagen"],
         "Met een hogere accijns wordt alcohol duurder. De overheid hoopt dat mensen dan minder drinken.")
    b.mc("sturen", 2, "De overheid wil dat meer mensen hun huis duurzamer maken. Wat kan de overheid het best doen?", "Daar subsidie op geven",
         ["Daar accijns op heffen", "De subsidie daarop stoppen", "Het veel duurder maken"],
         "Met subsidie wordt het goedkoper om je huis duurzamer te maken. Zo moedigt de overheid dat aan.")
    b.mc("sturen", 2, "De overheid heft accijns op benzine. Hoe helpt dat het milieu?", "Benzine wordt duurder, dus mensen rijden minder",
         ["Benzine wordt goedkoper, dus mensen rijden minder", "Benzine wordt duurder, dus mensen rijden meer", "Benzine wordt schoner door de extra belasting"],
         "Door accijns is benzine duurder. Mensen pakken dan minder vaak de auto. Dat is beter voor het milieu.")
    b.mc("sturen", 2, "Wie een warmtepomp koopt, krijgt geld terug van de overheid. Wat wil de overheid daarmee bereiken?",
         "Dat meer mensen een warmtepomp kopen",
         ["Dat minder mensen een warmtepomp kopen", "Dat warmtepompen duurder worden", "Dat winkels meer belasting betalen"],
         "Geld terug van de overheid is subsidie. Daarmee moedigt de overheid aan dat mensen een warmtepomp kopen.")
    b.gf("sturen", 2, [("De overheid geeft subsidie op sigaretten.", False),
                       ("Accijns is geld dat je van de overheid krijgt.", False),
                       ("Subsidie maakt gewenst gedrag goedkoper.", True),
                       ("Door accijns wordt benzine duurder.", True),
                       ("Ook bedrijven kunnen subsidie krijgen, bijvoorbeeld voor innovaties.", True)],
         ["Subsidie is geld van de overheid, ook voor bedrijven: voor innovaties of om duurzamer te werken.",
          "Accijns is extra belasting die je betaalt. Op sigaretten zit accijns, geen subsidie."])
    b.indeel("sturen", 2, "Subsidie of accijns?", "Kies bij elk doel het middel dat de overheid gebruikt.", ["Subsidie", "Accijns"], [
        ("Meer huizen moeten zonnepanelen krijgen.", 0),
        ("Mensen moeten minder gaan roken.", 1),
        ("Bedrijven moeten duurzamer gaan werken.", 0),
        ("Bedrijven moeten meer nieuwe producten bedenken.", 0),
        ("Mensen moeten minder alcohol drinken.", 1),
        ("Mensen moeten minder benzine gebruiken.", 1)],
        ["Wil de overheid meer van iets? Dan geeft ze subsidie.", "Wil de overheid minder van iets? Dan heft ze accijns."])

    b.uitleg("sturen", 3, "De opbrengst valt tegen",
             "Leg in twee stappen uit hoe dat kan. Begin met wat er met de prijs van sigaretten gebeurt.", "Uitleg in twee stappen",
             "Door de hogere accijns worden sigaretten duurder. Daardoor kopen mensen minder sigaretten, of ze kopen ze in het buitenland. "
             "Er worden dus minder pakjes verkocht. Dan valt de opbrengst van de accijns tegen.",
             ["sigaretten worden duurder door de hogere accijns",
              "mensen kopen er minder (of kopen ze in het buitenland), dus er komt minder accijns binnen dan verwacht"],
             tekst="De overheid verhoogt de accijns op sigaretten. De overheid rekent op meer geld. Toch komt er minder geld binnen dan verwacht.")
    b.uitleg("sturen", 3, "Van benzine naar elektrisch",
             "Noem één maatregel om rijden op benzine te ontmoedigen en één maatregel om elektrisch rijden aan te moedigen. Leg bij elke maatregel uit hoe die werkt.",
             "Twee maatregelen, met uitleg",
             "Ontmoedigen: accijns op benzine, of die accijns verhogen. Benzine wordt dan duurder, dus mensen rijden er minder op. "
             "Aanmoedigen: subsidie of belastingvoordeel voor elektrisch rijden. Elektrisch rijden wordt dan goedkoper, dus meer mensen kiezen ervoor.",
             ["ontmoedigen: accijns op benzine, benzine wordt duurder",
              "aanmoedigen: subsidie of belastingvoordeel voor elektrisch rijden, dat wordt goedkoper"],
             tekst="De overheid wil dat mensen minder op benzine rijden en vaker elektrisch.")
    b.mc("sturen", 3, "De overheid verhoogt de accijns op alcohol. Mensen blijven evenveel alcohol kopen. Wat is het gevolg?",
         "De overheid krijgt meer geld, maar het gedrag verandert niet",
         ["De overheid krijgt minder geld en het gedrag verandert wel", "De overheid krijgt minder geld, maar alcohol wordt goedkoper",
          "De overheid krijgt evenveel geld en alcohol wordt goedkoper"],
         "Over elke fles komt meer accijns binnen. Mensen kopen evenveel, dus de overheid krijgt meer geld. Maar het doel, minder drinken, is niet gehaald.")
    b.mc("sturen", 3, "%s zegt: “Accijns is er alleen om geld op te halen voor de overheid.” Wat klopt?" % p.n,
         "Nee, de overheid wil er ook gedrag mee ontmoedigen",
         ["Ja, want accijns verandert het gedrag van mensen nooit", "Nee, want de overheid krijgt geen geld uit accijns", "Ja, want met accijns moedigt de overheid gedrag aan"],
         "Accijns levert de overheid geld op. Maar de overheid wil er ook gedrag mee ontmoedigen, zoals roken en alcohol drinken.")
    b.mc("sturen", 3, "De overheid verhoogt de accijns op sigaretten om roken te ontmoedigen. Waaraan zie je dat dit doel is gehaald?",
         "Er worden minder sigaretten verkocht",
         ["De overheid krijgt meer geld binnen", "Sigaretten worden duurder in de winkel", "Winkels verkopen meer sigaretten"],
         "Het doel is dat mensen minder roken. Dat zie je als er minder sigaretten worden verkocht. De hogere prijs is alleen het middel.")
    b.gf("sturen", 3, [("Subsidie en accijns zijn allebei belastingen.", False),
                       ("Accijns op benzine moedigt autorijden aan.", False),
                       ("Door een hogere accijns op benzine gaan sommige mensen in het buitenland tanken.", True),
                       ("Met subsidie wil de overheid gedrag ontmoedigen.", False),
                       ("Als de overheid een subsidie stopt, betaalt de koper daarna meer.", True)],
         ["Subsidie is geld dat de overheid geeft. Het maakt iets goedkoper: aanmoedigen.",
          "Accijns is extra belasting. Het maakt iets duurder: ontmoedigen.",
          "Wordt benzine in Nederland duurder, dan tanken sommige mensen over de grens.",
          "Zonder subsidie betaalt de koper de hele prijs zelf."])
    b.indeel("sturen", 3, "Meer of minder?", "De overheid verandert iets. Kies bij elke regel: doen mensen dit daarna meer of minder?", ["Meer", "Minder"], [
        ("Roken, na een hogere accijns op sigaretten", 1),
        ("Warmtepompen kopen, nadat de subsidie is gestopt", 1),
        ("Benzine tanken, na een lagere accijns op benzine", 0),
        ("Diesel tanken, na een hogere accijns op diesel", 1),
        ("Bier kopen, na een hogere accijns op bier", 1),
        ("Elektrisch rijden, nu het belastingvoordeel groter wordt", 0)],
        ["Wordt iets duurder, door een hogere accijns of een subsidie die stopt? Dan doen mensen het minder.",
         "Wordt iets goedkoper, door subsidie, belastingvoordeel of een lagere accijns? Dan doen mensen het meer."])


# ------------------------------------------------------------------ rekenen met procenten: begrip (alle getallen worden uitgerekend)
def proc(deel_, geheel):
    return deel_ / geheel * 100


def procent_begrip(b):
    oud, nieuw = D(50), D(60)
    b.mc("procent", 1, "Een prijs gaat van %s naar %s. Je gebruikt de formule %s. Welk bedrag is ‘oud’?" % (ek(oud), ek(nieuw), F_NO),
         ek(oud), [ek(nieuw), ek(nieuw - oud), ek(nieuw + oud)],
         "Oud is de prijs waarmee je begint: %s. Nieuw is %s. (%s − %s) : %s × 100 = %s." % (ek(oud), ek(nieuw), g(nieuw), g(oud), g(oud), pc(proc(nieuw - oud, oud))))
    p1, t1 = D(25), D(200)
    o2, n2 = D(40), D(50)
    d3, t3 = D(30), D(120)
    assert proc(d3, t3) != d3
    b.gf("procent", 1, [("%s van %s is %s." % (pc(p1), ek(t1), ek(p1 * t1 / 100)), True),
                        ("Van %s naar %s is een stijging van %s." % (ek(o2), ek(n2), pc(proc(n2 - o2, o2))), True),
                        ("%s van de %s is %s." % (ek(d3), ek(t3), pc(d3)), False),
                        ("Bij een stijging in procenten deel je door het nieuwe bedrag.", False)],
         ["(%s : 100) × %s = %s" % (g(p1), g(t1), ek(p1 * t1 / 100)),
          "(%s − %s) : %s × 100 = %s" % (g(n2), g(o2), g(o2), pc(proc(n2 - o2, o2))),
          "(%s : %s) × 100 = %s, dus niet %s" % (g(d3), g(t3), pc(proc(d3, t3)), pc(d3)),
          "Bij een verandering in procenten deel je door het oude bedrag: %s." % F_NO])

    sub = D(20)
    b.mc("procent", 2, "De gemeente geeft %s subsidie op zonnepanelen. Wat betekent dat?" % pc(sub), "De gemeente betaalt %s van de prijs" % pc(sub),
         ["De koper betaalt zelf %s van de prijs" % pc(sub), "De prijs gaat met %s omhoog" % pc(sub), "De koper krijgt %s korting" % ek(sub)],
         "%s subsidie betekent: de gemeente betaalt %s van de prijs. De koper betaalt zelf de andere %s." % (pc(sub), pc(sub), pc(100 - sub)))
    s1 = D(30)
    o2, n2, fout2 = D(80), D(100), D(20)
    d3, t3 = D(4), D(16)
    o4, n4 = D(200), D(150)
    p5, t5, fout5 = D(12), D(50), D(12)
    assert proc(n2 - o2, o2) != fout2 and p5 * t5 / 100 != fout5 and n4 < o4
    b.gf("procent", 2, [("Een subsidie van %s betekent: je betaalt zelf %s van de prijs." % (pc(s1), pc(100 - s1)), True),
                        ("Van %s naar %s is een stijging van %s." % (ek(o2), ek(n2), pc(fout2)), False),
                        ("Een krat bier kost %s. Daarvan is %s accijns. Dan is %s van de prijs accijns." % (ek(t3), ek(d3), pc(proc(d3, t3))), True),
                        ("Een aantal daalt van %s naar %s. Dat is een daling van %s." % (g(o4), g(n4), pc(-proc(n4 - o4, o4))), True),
                        ("%s van %s is %s." % (pc(p5), ek(t5), ek(fout5)), False)],
         ["100%% − %s = %s" % (pc(s1), pc(100 - s1)),
          "(%s − %s) : %s × 100 = %s, dus niet %s" % (g(n2), g(o2), g(o2), pc(proc(n2 - o2, o2)), pc(fout2)),
          "(%s : %s) × 100 = %s" % (g(d3), g(t3), pc(proc(d3, t3))),
          "(%s − %s) : %s × 100 = %s. Dat is een daling van %s." % (g(n4), g(o4), g(o4), pc(proc(n4 - o4, o4)), pc(-proc(n4 - o4, o4))),
          "(%s : 100) × %s = %s, dus niet %s" % (g(p5), g(t5), ek(p5 * t5 / 100), ek(fout5))])

    pa, ta, pb, tb = D(20), D(4000), D(25), D(3000)
    sa, sb = pa * ta / 100, pb * tb / 100
    assert sa > sb
    b.mc("procent", 3, "Wat is meer: %s subsidie op %s of %s subsidie op %s?" % (pc(pa), ek(ta), pc(pb), ek(tb)),
         "%s van %s, dat is %s meer" % (pc(pa), ek(ta), ek(sa - sb)),
         ["%s van %s, dat is %s meer" % (pc(pb), ek(tb), ek(sa - sb)), "%s van %s, dat is %s meer" % (pc(pb), ek(tb), ek(ta - tb)),
          "%s van %s, dat is %s meer" % (pc(pa), ek(ta), ek(ta - tb))],
         "(%s : 100) × %s = %s. (%s : 100) × %s = %s. Het verschil is %s − %s = %s." % (g(pa), g(ta), ek(sa), g(pb), g(tb), ek(sb), g(sa), g(sb), ek(sa - sb)))
    o1, n1 = D(200), D(250)
    p2, d2 = D(20), D(50)
    d3, t3, d3b, t3b = D(9), D(12), D(10), D(20)
    p4 = D(10)
    z5, b5 = D(60), D(3000)
    assert proc(n1 - o1, o1) != -proc(o1 - n1, n1) and proc(d3, t3) > proc(d3b, t3b) and d3 < d3b
    b.gf("procent", 3, [("Van %s naar %s is een stijging van %s. Van %s terug naar %s is dan ook een daling van %s."
                         % (g(o1), g(n1), pc(proc(n1 - o1, o1)), g(n1), g(o1), pc(proc(n1 - o1, o1))), False),
                        ("Als %s van een bedrag %s is, dan is het hele bedrag %s." % (pc(p2), ek(d2), ek(d2 / p2 * 100)), True),
                        ("%s accijns in een prijs van %s is een groter deel dan %s accijns in een prijs van %s." % (ek(d3), ek(t3), ek(d3b), ek(t3b)), True),
                        ("De accijns op een product stijgt met %s. Dan stijgt de prijs van het product ook altijd met %s." % (pc(p4), pc(p4)), False),
                        ("Je betaalt zelf %s van de kosten. Dat is %s. Dan zijn de totale kosten %s." % (pc(z5), ek(b5), ek(b5 / z5 * 100)), True)],
         ["Terug: (%s − %s) : %s × 100 = %s. Dat is een daling van %s, want je deelt nu door %s."
          % (g(o1), g(n1), g(n1), pc(proc(o1 - n1, n1)), pc(-proc(o1 - n1, n1)), g(n1)),
          "%s = %s, dus 1%% = %s : %s = %s en 100%% = %s × 100 = %s" % (pc(p2), ek(d2), g(d2), g(p2), eu(d2 / p2), g(d2 / p2, 2), ek(d2 / p2 * 100)),
          "(%s : %s) × 100 = %s en (%s : %s) × 100 = %s. Het eerste deel is groter."
          % (g(d3), g(t3), pc(proc(d3, t3)), g(d3b), g(t3b), pc(proc(d3b, t3b))),
          "Alleen de accijns stijgt met %s. De rest van de prijs blijft gelijk. De hele prijs stijgt dus met minder dan %s." % (pc(p4), pc(p4)),
          "%s = %s, dus 1%% = %s : %s = %s en 100%% = %s × 100 = %s" % (pc(z5), ek(b5), g(b5), g(z5), ek(b5 / z5), g(b5 / z5), ek(b5 / z5 * 100))])


# ------------------------------------------------------------------ rekenen met procenten: de opgaven
FORM_SUB = "Je berekent hoeveel euro subsidie er hoort bij een percentage van een bedrag."
FORM_ACC = "Je berekent hoeveel procent van de prijs van een product accijns is."
FORM_VER = "Je berekent met hoeveel procent een bedrag of een aantal is gestegen of gedaald."
BENZINE = ("een liter benzine", "Bij een tankstation kost een liter benzine %s.")
DIESEL = ("een liter diesel", "Bij een tankstation kost een liter diesel %s.")
SIGARET = ("een pakje sigaretten", "In een winkel kost een pakje sigaretten %s.")
BIER = ("een krat bier", "In een supermarkt kost een krat bier %s.")


def zeker(x, d=1):
    """Het afgeronde antwoord ligt niet vlak bij een afrondgrens (dan is er geen twijfel over 12,2 of 12,3)."""
    return abs(x - rnd(x, d)) < D(4) / 10 ** (d + 1)


def nietrond(x):
    return x != rnd(x, 0)


def subsidie(b, s, titel, tekst, wie, X, pct, waarvan="de prijs"):
    """Een percentage van een bedrag: (percentage : 100) × totaal."""
    S = X * pct / 100
    assert S == rnd(S, 2), (X, pct)
    delen = [
        deel("a", "Bereken hoeveel euro subsidie %s krijgt." % wie,
             [form(F_PCT, FORM_SUB),
              ber("%s Bereken hoeveel euro subsidie %s krijgt." % (tekst, wie), "(%s : 100) × %s = %s" % (g(pct), g(X), g(S, 2))),
              num(S, "Subsidie")],
             ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(pct), g(X), eu(S))]),
        deel("b", "Hoeveel euro betaalt %s zelf?" % wie, [num(X - S, "Zelf betalen")],
             ["%s − %s = %s" % (g(X, 2), g(S, 2), eu(X - S))])]
    if s == 2:
        delen.append(deel("c", "Hoeveel procent van %s betaalt %s zelf?" % (waarvan, wie), [num(100 - pct, "Zelf betalen in procenten", eenh="%", tol=0.05)],
                          ["100%% − %s = %s" % (pc(pct), pc(100 - pct))]))
    b.reken("procent", s, titel, delen, tekst=tekst)


def verandering(b, s, titel, tekst, wat, O, N, geld):
    """Stijging of daling in procenten: (nieuw − oud) : oud × 100. Bij 1 ster eerst het verschil."""
    stijgt = N > O
    woord = "gestegen" if stijgt else "gedaald"
    P = (N - O) / O * 100
    Pa = rnd(abs(P), 1)
    assert zeker(P), (O, N)
    f = (lambda x: g(x, 2)) if geld and (O != rnd(O, 0) or N != rnd(N, 0)) else g
    rond = "" if P == rnd(P, 0) else " Rond af op 1 decimaal."
    delen = []
    if s == 1:
        delen.append(deel("a", "Bereken met hoeveel euro %s is %s." % (wat, woord), [num(abs(N - O), "Verschil in euro's")],
                          ["%s − %s = %s" % (f(max(N, O)), f(min(N, O)), ek(abs(N - O)))]))
    uitw = ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (f(N), f(O), f(O), pc(rnd(P, 1), None if P == rnd(P, 0) else 1))]
    if not stijgt:
        uitw.append("De uitkomst is negatief. Het is dus een daling van %s." % pc(Pa, 1))
    delen.append(deel("b" if s == 1 else "a", "Bereken met hoeveel procent %s is %s.%s" % (wat, woord, rond),
                      [form(F_NO, FORM_VER),
                       ber("%s Bereken met hoeveel procent %s is %s." % (tekst, wat, woord),
                           "(%s − %s) : %s × 100 = %s" % (f(N), f(O), f(O), g(rnd(P, 1), None if P == rnd(P, 0) else 1))),
                       num(Pa, "Stijging" if stijgt else "Daling", eenh="%", tol=0.05, abs_=not stijgt)],
                      uitw))
    b.reken("procent", s, titel, delen, tekst=tekst)


def procent1(b):
    r = random.Random(5151)
    ps = personen(5152, 2)
    # soort 1: subsidie als percentage van de prijs
    for p, (ding, prijzen) in zip(ps, [("een warmtepomp", [4000, 5000, 6000, 8000]), ("een zonneboiler", [2000, 2500, 3000])]):
        X, pct = D(r.choice(prijzen)), D(r.choice([10, 20, 25, 30, 40]))
        subsidie(b, 1, "Subsidie voor %s" % p.n, "%s koopt %s van %s. De gemeente geeft %s subsidie op de prijs." % (p.n, ding, ek(X), pc(pct)), p.n, X, pct)
    # soort 2: accijns als deel van de prijs
    for (ding, zin), prijzen, pcts in [(BENZINE, ["1.90", "2.00", "2.10"], [40]), (BIER, ["14.00", "15.00", "16.00"], [15, 20])]:
        while True:
            P, pct = D(r.choice(prijzen)), D(r.choice(pcts))
            A = P * pct / 100
            if A == rnd(A, 2):
                break
        tekst = zin % eu(P) + " In die prijs zit %s accijns." % eu(A)
        b.reken("procent", 1, "Accijns in de prijs van %s" % ding, [
            deel("a", "Bereken hoeveel procent van de prijs accijns is.",
                 [form(F_DEEL, FORM_ACC),
                  ber("%s Bereken hoeveel procent van de prijs accijns is." % tekst, "(%s : %s) × 100 = %s" % (g(A, 2), g(P, 2), g(pct))),
                  num(pct, "Accijns", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(A, 2), g(P, 2), pc(pct))]),
            deel("b", "Hoeveel euro van de prijs is geen accijns?", [num(P - A, "Geen accijns")],
                 ["%s − %s = %s" % (g(P, 2), g(A, 2), eu(P - A))])],
            tekst=tekst)
    # soort 3: stijging in procenten (de twee opgaven hebben altijd een ander percentage)
    O = D(r.choice([40000, 50000, 60000, 80000]))
    N = O * (100 + r.choice([20, 25])) / 100
    verandering(b, 1, "Meer subsidie voor sportclubs",
                "Een gemeente gaf vorig jaar %s subsidie aan sportclubs. Dit jaar geeft de gemeente %s." % (ek(O), ek(N)), "de subsidie", O, N, True)
    O = D(r.choice([6000, 7000, 8000]))
    N = O * (100 + r.choice([5, 10])) / 100
    verandering(b, 1, "Geld per leerling",
                "Een school kreeg vorig jaar %s per leerling van de overheid. Dit jaar krijgt de school %s per leerling." % (ek(O), ek(N)),
                "het bedrag per leerling", O, N, True)


def procent2(b):
    r = random.Random(5153)
    p = personen(5154, 1)[0]
    # soort 1: subsidie met lastigere getallen
    pcts = ["12.5", "17.5", "22.5", "27.5", "32.5"]
    pa, pb = r.sample(pcts, 2)
    while True:
        X, pct = heel(r, 3200, 9800, 4), D(pa)
        if X * pct / 100 == rnd(X * pct / 100, 2) and nietrond(X * pct / 100):
            break
    subsidie(b, 2, "Zonnepanelen voor %s" % p.n,
             "%s laat zonnepanelen op %s dak leggen. De rekening is %s. De gemeente betaalt %s van de rekening als subsidie." % (p.n, p.zijn, ek(X), pc(pct)),
             p.n, X, pct, waarvan="de rekening")
    while True:
        X, pct = heel(r, 12400, 28600, 4), D(pb)
        if X * pct / 100 == rnd(X * pct / 100, 2) and nietrond(X * pct / 100):
            break
    subsidie(b, 2, "Een zuinige oven voor de bakkerij",
             "Een bakkerij koopt een zuinige oven van %s. De overheid geeft %s subsidie op de prijs, omdat de oven weinig energie verbruikt." % (ek(X), pc(pct)),
             "de bakkerij", X, pct)
    # soort 2: de prijs in een tabel, accijns als deel van de prijs (bedragen in centen: kaal, accijns)
    for (ding, _), winkel, (klo, khi), (alo, ahi) in [(SIGARET, "Een tabakswinkel verkoopt pakjes sigaretten.", (190, 260), (680, 790)),
                                                      (DIESEL, "Een tankstation verkoopt diesel.", (80, 98), (50, 58))]:
        while True:
            kaal = D(r.randrange(klo, khi + 1)) / 100
            acc = D(r.randrange(alo, ahi + 1)) / 100
            btw = rnd((kaal + acc) * 21 / 100, 2)
            P = kaal + acc + btw
            if zeker(acc / P * 100) and nietrond(acc / P * 100):
                break
        pct = rnd(acc / P * 100, 1)
        tekst = "%s In de prijs van %s zitten drie delen. Je ziet ze in de tabel." % (winkel, ding)
        b.reken("procent", 2, "Wat zit er in de prijs van %s?" % ding, [
            deel("a", "Bereken de prijs van %s." % ding, [num(P, "Prijs")],
                 ["%s + %s + %s = %s" % (g(kaal, 2), g(acc, 2), g(btw, 2), eu(P))]),
            deel("b", "Bereken hoeveel procent van die prijs accijns is. Rond af op 1 decimaal.",
                 [form(F_DEEL, FORM_ACC),
                  ber("De prijs van %s is %s. Daarvan is %s accijns. Bereken hoeveel procent van de prijs accijns is." % (ding, eu(P), eu(acc)),
                      "(%s : %s) × 100 = %s" % (g(acc, 2), g(P, 2), g(pct, 1))),
                  num(pct, "Accijns", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(acc, 2), g(P, 2), pc(pct, 1))])],
            tekst=tekst, tabel=[["Deel van de prijs", "Bedrag"], ["Prijs zonder belasting", eu(kaal)], ["Accijns", eu(acc)], ["Btw", eu(btw)]])
    # soort 3: daling en stijging met lastigere getallen
    while True:
        O = heel(r, 980, 1960, 5)
        N = O - heel(r, 85, 260, 5)
        if zeker((N - O) / O * 100) and nietrond((N - O) / O * 100):
            break
    verandering(b, 2, "Minder wijn verkocht",
                "Een slijterij verkocht vorig jaar %s flessen wijn. Dit jaar ging de accijns op wijn omhoog. De slijterij verkocht dit jaar %s flessen." % (g(O), g(N)),
                "de verkoop van wijn", O, N, False)
    while True:
        O = heel(r, 240, 520, 4)
        N = O + heel(r, 36, 148, 4)
        if zeker((N - O) / O * 100) and nietrond((N - O) / O * 100):
            break
    verandering(b, 2, "Meer warmtepompen met subsidie",
                "In een gemeente kregen vorig jaar %s huishoudens subsidie voor een warmtepomp. Dit jaar zijn het %s huishoudens." % (g(O), g(N)),
                "het aantal huishoudens met subsidie", O, N, False)


def procent3(b):
    r = random.Random(5155)
    p, p2 = personen(5159, 2)
    # soort 1: terugrekenen naar 100% vanuit het deel dat iemand zelf betaalt
    sub = D(r.choice([20, 30, 35, 40]))
    zelf = 100 - sub
    T = heel(r, 5200, 9600, 200)
    Z = T * zelf / 100
    assert Z == rnd(Z, 0)
    b.reken("procent", 3, "Hoe hoog was de rekening van %s?" % p.n, [
        deel("a", "Hoeveel procent van de rekening betaalt %s zelf?" % p.n, [num(zelf, "Zelf betalen in procenten", eenh="%", tol=0.05)],
             ["100%% − %s = %s" % (pc(sub), pc(zelf))]),
        deel("b", "Bereken hoe hoog de hele rekening is.",
             [ber("%s betaalt zelf %s. Dat is %s van de rekening. Bereken hoe hoog de hele rekening is." % (p.n, ek(Z), pc(zelf)),
                  "(%s : %s) × 100 = %s" % (g(Z), g(zelf), g(T))),
              num(T, "De hele rekening")],
             ["%s van de rekening is %s." % (pc(zelf), ek(Z)), "1%% is %s : %s = %s." % (g(Z), g(zelf), ek(Z / zelf)),
              "100%% is %s × 100 = %s." % (g(Z / zelf), ek(T))]),
        deel("c", "Bereken hoeveel euro subsidie %s krijgt." % p.n, [num(T - Z, "Subsidie")],
             ["%s − %s = %s" % (g(T), g(Z), ek(T - Z))])],
        tekst="%s laat een warmtepomp plaatsen. De gemeente betaalt %s van de rekening als subsidie. De rest betaalt %s zelf: %s."
              % (p.n, pc(sub), p.n, ek(Z)))
    # soort 2: terugrekenen naar 100% vanuit het bedrag van de subsidie
    sub = D(r.choice([15, 20, 25]))
    T = heel(r, 18000, 46000, 1000)
    S = T * sub / 100
    assert S == rnd(S, 0)
    b.reken("procent", 3, "Wat kostte de machine?", [
        deel("a", "Bereken de prijs van de machine.",
             [ber("Een bedrijf krijgt %s subsidie. Dat is %s van de prijs van een machine. Bereken de prijs van de machine." % (ek(S), pc(sub)),
                  "(%s : %s) × 100 = %s" % (g(S), g(sub), g(T))),
              num(T, "Prijs van de machine")],
             ["%s van de prijs is %s." % (pc(sub), ek(S)), "1%% is %s : %s = %s." % (g(S), g(sub), ek(S / sub)),
              "100%% is %s × 100 = %s." % (g(S / sub), ek(T))]),
        deel("b", "Hoeveel euro betaalt het bedrijf zelf?", [num(T - S, "Zelf betalen")],
             ["%s − %s = %s" % (g(T), g(S), ek(T - S))])],
        tekst="Een bedrijf koopt een nieuwe, zuinige machine. De overheid geeft %s subsidie op de prijs. Het bedrijf krijgt %s subsidie." % (pc(sub), ek(S)))
    # soort 3: de accijns gaat omhoog, wat doet de prijs?
    ding = BENZINE[0]
    while True:
        P, A, q = D(r.choice(["1.95", "2.00", "2.05", "2.10"])), D(r.choice(["0.76", "0.80", "0.84"])), D(r.choice([5, 10, 15, 20]))
        d = A * q / 100
        if d == rnd(d, 2) and zeker(d / P * 100) and nietrond(d / P * 100):
            break
    A2, P2, pr = A + d, P + d, rnd(d / P * 100, 1)
    b.reken("procent", 3, "Hogere accijns op benzine", [
        deel("a", "Bereken de nieuwe accijns op %s." % ding,
             [ber("In de prijs van %s zit %s accijns. De accijns gaat met %s omhoog. Bereken de nieuwe accijns." % (ding, eu(A), pc(q)),
                  "(%s : 100) × %s = %s en %s + %s = %s" % (g(q), g(A, 2), g(d, 2), g(A, 2), g(d, 2), g(A2, 2))),
              num(A2, "Nieuwe accijns")],
             ["Erbij: (%s : 100) × %s = %s" % (g(q), g(A, 2), eu(d)), "%s + %s = %s" % (g(A, 2), g(d, 2), eu(A2))]),
        deel("b", "Bereken de nieuwe prijs van %s." % ding, [num(P2, "Nieuwe prijs")],
             ["Alleen de accijns stijgt: %s + %s = %s" % (g(P, 2), g(d, 2), eu(P2))]),
        deel("c", "Bereken met hoeveel procent de prijs van %s stijgt. Rond af op 1 decimaal." % ding,
             [ber("De prijs van %s gaat van %s naar %s. Bereken met hoeveel procent de prijs stijgt." % (ding, eu(P), eu(P2)),
                  "(%s − %s) : %s × 100 = %s" % (g(P2, 2), g(P, 2), g(P, 2), g(pr, 1))),
              num(pr, "Stijging van de prijs", eenh="%", tol=0.05)],
             ["(%s − %s) : %s × 100 = %s" % (g(P2, 2), g(P, 2), g(P, 2), pc(pr, 1)),
              "De prijs stijgt minder dan %s, want alleen de accijns wordt hoger." % pc(q)])],
        tekst=BENZINE[1] % eu(P) + " In die prijs zit %s accijns. De overheid verhoogt de accijns met %s. De rest van de prijs blijft gelijk." % (eu(A), pc(q)))
    # soort 4: bij welk product is het deel accijns het grootst?
    while True:
        Pw, Aw = D(r.randrange(26, 39)) / 4, D(r.randrange(18, 33)) / 20  # fles wijn: prijs 6,50 tot 9,50, accijns 0,90 tot 1,60
        Pb, Ab = D(r.choice(["1.90", "1.95", "2.05", "2.10"])), D(r.choice(["0.78", "0.82", "0.86"]))
        dw, db = Aw / Pw * 100, Ab / Pb * 100
        if zeker(dw) and zeker(db) and nietrond(dw) and nietrond(db) and Aw > Ab and db > dw + 10:
            break
    qw, qb = rnd(dw, 1), rnd(db, 1)
    b.reken("procent", 3, "Waar is het deel accijns het grootst?", [
        deel("a", "Bereken hoeveel procent van de prijs van de fles wijn accijns is. Rond af op 1 decimaal.",
             [ber("Een fles wijn kost %s. In die prijs zit %s accijns. Bereken hoeveel procent van de prijs accijns is." % (eu(Pw), eu(Aw)),
                  "(%s : %s) × 100 = %s" % (g(Aw, 2), g(Pw, 2), g(qw, 1))),
              num(qw, "Accijns in de fles wijn", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(Aw, 2), g(Pw, 2), pc(qw, 1))]),
        deel("b", "Bereken hoeveel procent van de prijs van de liter benzine accijns is. Rond af op 1 decimaal.",
             [ber("Een liter benzine kost %s. In die prijs zit %s accijns. Bereken hoeveel procent van de prijs accijns is." % (eu(Pb), eu(Ab)),
                  "(%s : %s) × 100 = %s" % (g(Ab, 2), g(Pb, 2), g(qb, 1))),
              num(qb, "Accijns in de liter benzine", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(Ab, 2), g(Pb, 2), pc(qb, 1))]),
        deel("c", "Bij welk product is het deel accijns het grootst?", [keuze("Het grootste deel accijns", ["De fles wijn", "De liter benzine"], 1)],
             ["%s is meer dan %s. Het deel accijns is dus het grootst bij de liter benzine." % (pc(qb, 1), pc(qw, 1)),
              "In euro's is de accijns op de fles wijn hoger: %s tegen %s. Maar de fles wijn is ook veel duurder." % (eu(Aw), eu(Ab))])],
        tekst="Een slijterij verkoopt een fles wijn voor %s. In die prijs zit %s accijns. Bij een tankstation kost een liter benzine %s. In die prijs zit %s accijns."
              % (eu(Pw), eu(Aw), eu(Pb), eu(Ab)))
    # soort 5: twee scholen vergelijken
    while True:
        a, c = heel(r, 6200, 6900, 50), heel(r, 7100, 7900, 50)
        na, nc = heel(r, 160, 420, 10), heel(r, 600, 1200, 50)
        if (a, c) != (PO_2023, VO_2023) and zeker((c - a) / a * 100) and nietrond((c - a) / a * 100):
            break
    Ta, Tc, pv = a * na, c * nc, rnd((c - a) / a * 100, 1)
    b.reken("procent", 3, "Twee scholen vergelijken", [
        deel("a", "Bereken hoeveel euro de basisschool per leerling krijgt.",
             [ber("Een basisschool heeft %s leerlingen en krijgt %s van de overheid. Bereken het bedrag per leerling." % (g(na), ek(Ta)),
                  "%s : %s = %s" % (g(Ta), g(na), g(a))),
              num(a, "Basisschool, per leerling")],
             ["%s : %s = %s per leerling" % (g(Ta), g(na), ek(a))]),
        deel("b", "Bereken hoeveel euro de middelbare school per leerling krijgt.",
             [ber("Een middelbare school heeft %s leerlingen en krijgt %s van de overheid. Bereken het bedrag per leerling." % (g(nc), ek(Tc)),
                  "%s : %s = %s" % (g(Tc), g(nc), g(c))),
              num(c, "Middelbare school, per leerling")],
             ["%s : %s = %s per leerling" % (g(Tc), g(nc), ek(c))]),
        deel("c", "Hoeveel procent krijgt de middelbare school per leerling meer dan de basisschool? Rond af op 1 decimaal.",
             [ber("De basisschool krijgt %s per leerling. De middelbare school krijgt %s per leerling. Bereken hoeveel procent de middelbare school meer krijgt dan de basisschool." % (ek(a), ek(c)),
                  "(%s − %s) : %s × 100 = %s" % (g(c), g(a), g(a), g(pv, 1))),
              num(pv, "Meer per leerling", eenh="%", tol=0.05)],
             ["Je vergelijkt met de basisschool. Dat bedrag is ‘oud’.", "(%s − %s) : %s × 100 = %s" % (g(c), g(a), g(a), pc(pv, 1))])],
        tekst="In een stad staan twee scholen. De basisschool heeft %s leerlingen en krijgt dit jaar %s van de overheid. "
              "De middelbare school heeft %s leerlingen en krijgt dit jaar %s." % (g(na), ek(Ta), g(nc), ek(Tc)))
    # soort 6: subsidie met een maximum
    while True:
        X, pct, M = heel(r, 5200, 9800, 100), D(r.choice([25, 30, 35, 40])), D(r.choice([1250, 1500, 1750, 2000]))
        S = X * pct / 100
        if S >= M + 200 and zeker(M / X * 100) and nietrond(M / X * 100):
            break
    pm = rnd(M / X * 100, 1)
    b.reken("procent", 3, "Subsidie met een maximum", [
        deel("a", "Bereken %s van de kosten." % pc(pct),
             [ber("Het isoleren van een huis kost %s. Bereken %s van de kosten." % (ek(X), pc(pct)), "(%s : 100) × %s = %s" % (g(pct), g(X), g(S, 2))),
              num(S, "%s van de kosten" % pc(pct))],
             ["(%s : 100) × %s = %s" % (g(pct), g(X), eu(S))]),
        deel("b", "Hoeveel euro subsidie krijgt %s?" % p2.n, [num(M, "Subsidie")],
             ["%s is meer dan het maximum van %s." % (ek(S), ek(M)), "%s krijgt dus %s subsidie." % (p2.n, ek(M))]),
        deel("c", "Hoeveel procent van de kosten is de subsidie die %s krijgt? Rond af op 1 decimaal." % p2.n,
             [ber("Het isoleren van een huis kost %s. De subsidie is %s. Bereken hoeveel procent van de kosten de subsidie is." % (ek(X), ek(M)),
                  "(%s : %s) × 100 = %s" % (g(M), g(X), g(pm, 1))),
              num(pm, "Subsidie in procenten", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(M), g(X), pc(pm, 1))])],
        tekst="%s laat %s huis isoleren. Dat kost %s. De gemeente betaalt %s van de kosten als subsidie, maar nooit meer dan %s."
              % (p2.n, p2.zijn, ek(X), pc(pct), ek(M)))
