# Vragenbank hoofdstuk 3 "Aan het werk" (2 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j2h3/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j2h3.
# Inhoud: de begrippen, leerdoelen, quizvragen en formules van de lesapp (apps/jaar-2_mavo_hoofdstuk-3-aan-het-werk.html). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "h": zo kan een oefen-SE deze bank later naast die van andere hoofdstukken leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="3.1", t="Hoe ga jij geld verdienen?"), dict(id="3.2", t="Wat voor baan wil jij?"), dict(id="3.3", t="Hoe is het werk geregeld?"), dict(id="3.4", t="Wat als er geen werk is?")]
ONDERWERPEN = [
 dict(id="hwerk", par="3.1", t="Werkgever, werknemer en eigen bedrijf", tip="Een werkgever heeft mensen in dienst en betaalt hun loon. Een werknemer werkt in loondienst. Met een eigen bedrijf ben je je eigen baas: de winst is je inkomen. Voordeel: je bepaalt alles zelf. Risico: zonder opdrachten geen inkomen."),
 dict(id="hcontract", par="3.1", t="Solliciteren en de arbeidsovereenkomst", tip="Een vacature: een baan waarvoor een bedrijf iemand zoekt. Solliciteren: sollicitatiebrief en cv, dan een gesprek. Arbeidsovereenkomst: de afspraak dat je als werknemer bepaald werk komt doen. Arbeidsvoorwaarden: uren, loon, vakantiedagen. Proeftijd: maximaal twee maanden; beide mogen meteen stoppen."),
 dict(id="hcao", par="3.1", t="Bedrijfstak en cao", tip="Een bedrijfstak is een groep gelijksoortige bedrijven, zoals de bouw, de zorg of het onderwijs. Een cao (collectieve arbeidsovereenkomst) bevat gezamenlijke afspraken over arbeidsvoorwaarden voor een bedrijfstak. Een cao moet zich aan de wet houden."),
 dict(id="hloon", par="3.1", rek=True, t="Brutoloon, inhoudingen en nettoloon", tip="Nettoloon = brutoloon − inhoudingen. Inhoudingen: loonbelasting en sociale premies; de werkgever betaalt ze aan de overheid. Loon = uurloon × aantal uren. Week → maand: × 52 : 12."),
 dict(id="hbaan", par="3.2", t="Soorten banen", tip="Vaste baan: zonder einddatum, meer zekerheid over je inkomen. Tijdelijke baan: voor een afgesproken periode. Flexibel werk: je werkt als de werkgever je nodig heeft. Voltijd: meestal 36, 38 of 40 uur per week. Deeltijd: minder uren dan een volledige werkweek."),
 dict(id="hsector", par="3.2", t="Productiesectoren en arbeidsverdeling", tip="Agrarisch: grondstoffen met hulp van de natuur. Industrieel: goederen maken van grondstoffen en materialen. Dienstverlenend: diensten leveren. Arbeidsverdeling: het werk is verdeeld in banen met eigen taken. Specialiseren: je richt je op waar je goed in bent; dat gaat beter en sneller."),
 dict(id="hdiagram", par="3.2", rek=True, t="Diagrammen lezen", tip="Staafdiagram: aantallen of bedragen vergelijken. Cirkeldiagram: hoe een geheel in delen is verdeeld; de hele cirkel is 100%. Lijndiagram: hoe iets in de loop van de tijd stijgt of daalt. Verandering in procenten = (nieuw − oud) : oud × 100."),
 dict(id="hminimum", par="3.3", rek=True, t="Minimumloon en minimumjeugdloon", tip="Minimumloon: het brutoloon dat een werknemer van 21 jaar en ouder minstens per uur verdient; het staat in de wet. Minimumjeugdloon (15 tot 21 jaar): een percentage van het minimumloon, hoe jonger hoe lager. Minimumjeugdloon = percentage : 100 × minimumloon."),
 dict(id="hwet", par="3.3", t="Arbowet en Arbeidstijdenwet", tip="De Arbowet: regels voor veilige en gezonde arbeidsomstandigheden, zoals een helm of een goede bureaustoel. De Arbeidstijdenwet: regels voor werk- en rusttijden, met extra regels om jongeren te beschermen. Een cao is een aanvulling en moet zich aan de wet houden."),
 dict(id="htech", par="3.3", t="Technologie en scholing", tip="Technologische ontwikkelingen, zoals robots: het werk gaat sneller en goedkoper, sommige banen verdwijnen en nieuwe ontstaan. Ongeschoold werk: geen beroepsopleiding nodig. Geschoold werk: eerst een opleiding of cursus. Bijscholing: cursussen terwijl je al werkt, om bij te blijven."),
 dict(id="hontslag", par="3.4", t="Ontslag en opzegtermijn", tip="Ontslag: het einde van je arbeidsovereenkomst; je wordt ontslagen of je neemt zelf ontslag. Een tijdelijk contract stopt op de afgesproken einddatum. Opzegtermijn: de tijd tussen ontslag en de einddatum, meestal één of twee maanden. De werkgever zoekt een vervanger, de werknemer ander werk."),
 dict(id="hwerkloos", par="3.4", t="Werkloosheid en het UWV", tip="Werkloos: je hebt geen baan, bent tussen 15 jaar en de pensioenleeftijd, zoekt actief werk en kunt meteen beginnen. Werkloosheid stijgt vaak in een crisis. Gevolgen: minder geld, maar ook minder contact met collega's. Het UWV bepaalt of je recht hebt op WW en helpt je een baan te vinden."),
 dict(id="hww", par="3.4", rek=True, t="De WW-uitkering", tip="WW: de eerste twee maanden 75%, daarna 70% van je laatste brutoloon. Regels: ontslag niet je eigen schuld, minstens 26 weken gewerkt, binnen een week ingeschreven bij het UWV, direct kunnen beginnen."),
]


def vul(b):
    quiz(b, "j2h3", [
        "hwerk", "hwerk", "hwerk", "hwerk", "hwerk", "hwerk:2", "hwerk", "hcontract", "hcontract", "hcontract",                       # 0-9
        "hcontract", "hcontract", "hcontract:2", "hcontract", "hcontract", "hcontract:2", "hcao", "hcao", "hcao", "hcao",               # 10-19
        "hcao:2", "hloon", "hloon", "hloon", "hloon:2", "hloon:2", "hloon:2", "hloon", "hdiagram", "hbaan",                            # 20-29
        "hbaan", "hbaan:2", "hbaan:2", "hbaan", "hbaan", "hbaan", "hbaan", "hbaan", "hsector", "hsector",                              # 30-39
        "hsector", "hsector", "hsector", "hsector", "hsector", "hsector", "hsector:2", "hsector", "hsector", "hsector:2",               # 40-49
        "hsector", "hsector", "hsector", "hsector:2", "hdiagram", "hdiagram", "hdiagram:2", "hdiagram", "hminimum", "hminimum",        # 50-59
        "hminimum", "hminimum", "hminimum:2", "hminimum:2", "hminimum:2", "hwet", "hwet", "hwet", "hwet", "hwet",                      # 60-69
        "hwet:2", "hwet:2", "htech", "htech:2", "htech", "htech", "htech", "htech", "htech:2", "htech:2",                              # 70-79
        "hminimum:2", "hminimum", "hontslag", "hontslag", "hontslag", "hontslag:2", "hontslag:2", "hwerkloos", "hwerkloos", "hwerkloos",  # 80-89
        "hwerkloos:2", "hwerkloos", "hwerkloos:2", "hwerkloos", "hdiagram", "hwerkloos", "hwerkloos:2", "hwerkloos", "hwerkloos", "hww",  # 90-99
        "hww", "hww", "hww", "hww", "hww", "hww:2", "hww:2", "hontslag:2", "htech", "hwerkloos"],                                      # 100-109
        app="jaar-2_mavo_hoofdstuk-3-aan-het-werk.html")
    p31(b)
    p32(b)
    p33(b)
    p34(b)


def p31(b):
    keuzes(b, "hwerk", 1, "Werkgever of werknemer?", "Is het een werkgever of een werknemer?", ["Werkgever", "Werknemer"], [
        ("De eigenaar van een garage met 12 monteurs", 0), ("Een monteur in die garage", 1), ("Een kassamedewerker bij de bioscoop", 1),
        ("Een bakker met vijf mensen in dienst", 0), ("Een verpleegkundige in loondienst bij een ziekenhuis", 1), ("De directeur van een fabriek die het loon van 40 mensen betaalt", 0)],
        ["Een werkgever heeft mensen in dienst en betaalt hun loon. Een werknemer werkt in loondienst."])
    b.gf("hwerk", 2, [("Met een eigen bedrijf is de winst je inkomen.", True), ("Een zelfstandige schilder heeft ook zonder opdrachten elke maand een inkomen.", False),
                      ("De meeste mensen in Nederland verdienen hun inkomen als werknemer.", True)],
         ["Zonder opdrachten heeft een zelfstandige geen inkomen."])
    b.uitleg("hwerk", 3, "Een eigen foodtruck", "Jesse werkt als kok in loondienst bij een restaurant. Hij wil een eigen foodtruck beginnen. Leg uit hoe zijn inkomen verandert. Noem ook een voordeel en een risico van een eigen bedrijf.", "Uitleg",
             "Nu is Jesse werknemer en krijgt hij loon van zijn werkgever. Met een eigen bedrijf is de winst zijn inkomen. Voordeel: hij kan alles zelf bepalen. Risico: als hij geen klanten of opdrachten heeft, heeft hij geen inkomen.",
             ["nu loon als werknemer, straks winst met een eigen bedrijf", "voordeel: alles zelf bepalen; risico: zonder klanten of opdrachten geen inkomen"])

    b.gf("hcontract", 1, [("Een vacature is een baan waarvoor een bedrijf iemand zoekt.", True), ("Als je solliciteert, stuur je een sollicitatiebrief en je cv.", True),
                          ("Tijdens de proeftijd mag alleen de werknemer meteen stoppen.", False)],
         ["Tijdens de proeftijd mogen werkgever en werknemer allebei meteen stoppen."])
    keuzes(b, "hcontract", 2, "Welk begrip?", "Bij welk begrip hoort het?", ["Vacature", "Arbeidsovereenkomst", "Proeftijd"], [
        ("Gezocht: bezorger (15+), 10 uur per week.", 0), ("Je spreekt met je werkgever af dat je 24 uur per week komt werken.", 1), ("In de eerste maand kijken jij en je baas of het bevalt.", 2),
        ("De bibliotheek zoekt een medewerker voor de balie.", 0), ("Je tekent een afspraak over je werk, je loon en je vakantiedagen.", 1), ("In je eerste weken mag je meteen stoppen als het werk tegenvalt.", 2)],
        ["Vacature: een baan waarvoor iemand wordt gezocht. Arbeidsovereenkomst: de afspraak over je werk. Proeftijd: kijken of het bevalt."])
    b.uitleg("hcontract", 3, "De eerste baan van Fatima", "Fatima mag na een sollicitatiegesprek beginnen bij een kinderopvang. Ze krijgt een arbeidsovereenkomst met een proeftijd van een maand. Leg uit wat een arbeidsovereenkomst is. Leg ook uit waarom een proeftijd handig is voor Fatima én voor haar werkgever.", "Uitleg",
             "Een arbeidsovereenkomst is de afspraak dat Fatima als werknemer bepaald werk komt doen, met arbeidsvoorwaarden zoals haar uren, loon en vakantiedagen. In de proeftijd kunnen Fatima en haar werkgever kijken of het bevalt. Bevalt het niet, dan mogen ze allebei meteen stoppen.",
             ["arbeidsovereenkomst: afspraak dat je als werknemer bepaald werk doet, met arbeidsvoorwaarden", "proeftijd: allebei kijken of het bevalt en zo nodig meteen stoppen"])

    keuzes(b, "hcao", 1, "Welke bedrijfstak?", "Bij welke bedrijfstak hoort het werk?", ["De zorg", "De bouw", "Het onderwijs"], [
        ("Een verpleegkundige in een ziekenhuis", 0), ("Een metselaar", 1), ("Een docent op een mavo", 2),
        ("Een medewerker in een verzorgingshuis", 0), ("Een timmerman die huizen bouwt", 1), ("Een conciërge op een basisschool", 2)],
        ["Een bedrijfstak is een groep gelijksoortige bedrijven."])
    b.gf("hcao", 2, [("Cao betekent collectieve arbeidsovereenkomst.", True), ("Een cao geldt voor één werknemer.", False),
                     ("Een cao moet zich aan de wet houden.", True), ("In een cao staan afspraken over arbeidsvoorwaarden, zoals loon.", True)],
         ["Een cao geldt voor de werknemers in een bedrijfstak (of een groot bedrijf)."])
    b.uitleg("hcao", 3, "Twee metselaars", "Lisa en Bram werken allebei als metselaar, maar bij een ander bouwbedrijf. Toch hebben ze dezelfde afspraken over hun vakantiedagen. Leg uit hoe dat kan.", "Uitleg",
             "Ze werken in dezelfde bedrijfstak: de bouw. Voor een bedrijfstak geldt een cao: gezamenlijke afspraken over arbeidsvoorwaarden, zoals loon en vakantiedagen. Die afspraken gelden voor de werknemers in die bedrijfstak, dus voor allebei.",
             ["ze werken in dezelfde bedrijfstak (de bouw)", "de cao heeft afspraken over arbeidsvoorwaarden voor de hele bedrijfstak"])

    reken(b, "hloon", 1, "Nettoloon", "Het brutoloon van Mark is €1.850 per maand. Er wordt €296 ingehouden.",
          [("Bereken zijn nettoloon.", D(1554), "Nettoloon", "€", "brutoloon − inhoudingen = 1.850 − 296 = €1.554,00")])
    reken(b, "hloon", 2, "De bijbaan van Lotte", "Lotte (16) werkt 8 uur per week bij een pizzeria. Ze verdient €7,15 per uur.",
          [("Bereken haar loon per week.", D("57.20"), "Per week", "€", "uurloon × aantal uren = 7,15 × 8 = €57,20"),
           ("Bereken haar loon per maand.", rnd(D("57.20") * 52 / 12, 2), "Per maand", "€", "57,20 × 52 : 12 = €247,87")])
    reken(b, "hloon", 3, "Terugrekenen", "Het nettoloon van Iris is €1.712 per maand. Er wordt €428 ingehouden. Ze werkt 32 uur per week.",
          [("Bereken haar brutoloon per maand.", D(2140), "Brutoloon", "€", "brutoloon = nettoloon + inhoudingen = 1.712 + 428 = €2.140,00"),
           ("Hoeveel procent van haar brutoloon wordt ingehouden?", D(20), "Inhoudingen", "%", "428 : 2.140 × 100 = 20%"),
           ("Bereken haar brutoloon per week.", rnd(D(2140) * 12 / 52, 2), "Per week", "€", "2.140 × 12 : 52 = €493,85"),
           ("Bereken haar brutoloon per uur.", rnd(D(2140) * 12 / 52 / 32, 2), "Per uur", "€", "493,85 : 32 = €15,43")])


def p32(b):
    keuzes(b, "hbaan", 1, "Wat voor baan?", "Wat voor baan is het?", ["Vaste baan", "Tijdelijke baan", "Flexibel werk"], [
        ("Een buschauffeur met een contract zonder einddatum", 0), ("Een medewerker met een jaarcontract", 1), ("Een bezorger die alleen werkt als de baas belt", 2),
        ("Een verkoper met een contract voor onbepaalde tijd", 0), ("Vakantiewerk op een camping in de zomer", 1), ("Een invaller in een strandtent die werkt als het druk is", 2)],
        ["Vast: geen einddatum. Tijdelijk: een afgesproken periode. Flexibel: werken als de werkgever je nodig heeft."])
    keuzes(b, "hbaan", 2, "Voltijd of deeltijd?", "Bij elk bedrijf is een volledige werkweek 38 of 40 uur. Is het voltijd of deeltijd?", ["Voltijd", "Deeltijd"], [
        ("Mo werkt vijf dagen van acht uur.", 0), ("Lynn werkt drie dagen per week.", 1), ("Sanne werkt 38 uur per week.", 0),
        ("Kees werkt 16 uur per week.", 1), ("Fenna werkt een volledige werkweek.", 0), ("Daan werkt alleen op zaterdag.", 1)],
        ["Voltijd: een volledige werkweek, meestal 36, 38 of 40 uur. Deeltijd: minder uren."])
    b.uitleg("hbaan", 3, "Vast of tijdelijk?", "Een supermarkt neemt een nieuwe medewerker aan. De medewerker wil een vaste baan, maar de supermarkt biedt een contract van een jaar. Leg uit waarom de medewerker een vaste baan wil en waarom de werkgever twijfelt.", "Uitleg",
             "Met een vaste baan heeft de medewerker meer zekerheid over zijn inkomen, want de baan heeft geen einddatum. De werkgever twijfelt, want bij een vast contract is ontslag moeilijker en duurder.",
             ["werknemer: vaste baan geeft meer zekerheid over je inkomen", "werkgever: bij een vast contract is ontslag moeilijker en duurder"])

    keuzes(b, "hsector", 1, "Welke sector?", "In welke productiesector hoort het bedrijf?", ["Agrarisch", "Industrieel", "Dienstverlenend"], [
        ("Een appelboomgaard", 0), ("Een autofabriek", 1), ("Een tandarts", 2), ("Een bloembollenkweker", 0), ("Een fabriek die schoenen maakt", 1), ("Een bioscoop", 2)],
        ["Agrarisch: grondstoffen met de natuur. Industrieel: goederen maken. Dienstverlenend: diensten leveren."])
    b.gf("hsector", 2, [("Bij arbeidsverdeling heeft iedereen in een bedrijf precies dezelfde taak.", False), ("Een loodgieter die alleen cv-ketels repareert, is gespecialiseerd.", True),
                        ("Werk waar je goed in bent, doe je beter en sneller.", True)],
         ["Bij arbeidsverdeling is het werk verdeeld in verschillende banen met eigen taken."])
    b.uitleg("hsector", 3, "Een meubelmakerij", "In een meubelmakerij zaagt Ruud het hout, schuurt en lakt Ilse de planken en zet Ahmed de kasten in elkaar. Leg uit in welke sector dit bedrijf hoort. Leg ook uit wat arbeidsverdeling is en wat het voordeel ervan is.", "Uitleg",
             "Het bedrijf is industrieel: het maakt goederen (meubels) van grondstoffen en materialen. Arbeidsverdeling: het werk is verdeeld in verschillende banen met eigen taken, zoals zagen, schuren en in elkaar zetten. Voordeel: het werk gaat sneller en beter.",
             ["industrieel: maakt goederen van grondstoffen en materialen", "arbeidsverdeling: werk verdeeld in banen met eigen taken; het gaat sneller en beter"])

    reken(b, "hdiagram", 1, "Cirkeldiagram", "In een cirkeldiagram over de banen in een dorp is de zorg 22%, de handel 31% en de bouw 9%. De rest is 'overig'.",
          [("Hoeveel procent is 'overig'?", D(38), "Overig", "%", "100% − 22% − 31% − 9% = 38%")])
    reken(b, "hdiagram", 2, "Bijbanen", "Op een school hebben 600 leerlingen een bijbaan. Een cirkeldiagram laat zien waar: 45% in een winkel, 30% in de horeca en de rest bij een ander bedrijf.",
          [("Hoeveel procent werkt bij een ander bedrijf?", D(25), "Ander bedrijf", "%", "100% − 45% − 30% = 25%"),
           ("Hoeveel leerlingen werken in de horeca?", D(180), "Horeca", "leerlingen", "(30 : 100) × 600 = 180")])
    tab = [["Jaar", "2021", "2022", "2023", "2024"], ["Aantal werklozen", "840", "760", "700", "777"]]
    strikt(b, "hdiagram", 3, "Een lijndiagram", "Een lijndiagram laat het aantal werklozen in een gemeente zien. De tabel geeft de getallen bij de punten van de lijn.",
          [("Hoeveel werklozen waren er in 2023 minder dan in 2021?", D(140), "Minder", "werklozen", "840 − 700 = 140"),
           ("Met hoeveel procent daalde het aantal van 2021 tot 2023? Rond af op één decimaal.", rnd(D(140) / 840 * 100, 1), "Daling", "%", "(840 − 700) : 840 × 100 = 16,7%"),
           ("Met hoeveel procent steeg het aantal van 2023 naar 2024?", D(11), "Stijging", "%", "(777 − 700) : 700 × 100 = 11%")], tabel=tab)


def p33(b):
    reken(b, "hminimum", 1, "Minimumjeugdloon", "Stel: het minimumloon is €13,50 per uur. Een 19-jarige krijgt minstens 60% daarvan.",
          [("Bereken het minimumjeugdloon per uur voor een 19-jarige.", D("8.10"), "19 jaar", "€", "60 : 100 × 13,50 = €8,10")])
    reken(b, "hminimum", 2, "Het loon van Eva", "Stel: het minimumloon is €13,50 per uur. Eva is 19 jaar en krijgt het minimumjeugdloon van 60%. Ze werkt 12 uur per week.",
          [("Bereken haar uurloon.", D("8.10"), "Per uur", "€", "60 : 100 × 13,50 = €8,10"),
           ("Bereken wat ze minstens per week verdient.", D("97.20"), "Per week", "€", "8,10 × 12 = €97,20")])
    reken(b, "hminimum", 3, "Een jaar ouder", "Stel: het minimumloon is €13,80 per uur. Als 18-jarige kreeg Noah 50% daarvan. Nu is hij 19 en krijgt hij 60%. Hij werkt 10 uur per week.",
          [("Bereken zijn uurloon toen hij 18 was.", D("6.90"), "18 jaar", "€", "50 : 100 × 13,80 = €6,90"),
           ("Bereken zijn uurloon nu.", D("8.28"), "19 jaar", "€", "60 : 100 × 13,80 = €8,28"),
           ("Met hoeveel procent is zijn uurloon gestegen?", D(20), "Stijging", "%", "(8,28 − 6,90) : 6,90 × 100 = 20%"),
           ("Hoeveel verdient hij nu per maand meer dan eerst?", D("59.80"), "Per maand meer", "€", "(8,28 − 6,90) × 10 = €13,80 per week; 13,80 × 52 : 12 = €59,80")])

    keuzes(b, "hwet", 1, "Welke wet?", "Welke wet hoort erbij?", ["Arbowet", "Arbeidstijdenwet"], [
        ("Een bouwvakker draagt een helm.", 0), ("Na een paar uur werken krijg je pauze.", 1), ("Op kantoor krijg je een goede bureaustoel.", 0),
        ("Er is geregeld hoeveel uur je per week mag werken.", 1), ("Een werkgever zorgt voor veiligheidsschoenen.", 0), ("Na een lange dienst moet je eerst rusten.", 1)],
        ["Arbowet: veilig en gezond werken. Arbeidstijdenwet: werk- en rusttijden."])
    b.gf("hwet", 2, [("Arbo betekent arbeidsomstandigheden.", True), ("Een cao mag minder bescherming geven dan de Arbowet.", False),
                     ("Voor jongeren gelden in de Arbeidstijdenwet extra regels.", True)],
         ["Een cao is een aanvulling en moet zich aan de wet houden."])
    b.uitleg("hwet", 3, "In de keuken", "Fenna (15) werkt in de keuken van een restaurant. Ze krijgt snijhandschoenen om veilig met messen te werken. Ze mag ook minder lang werken dan haar collega's van 30. Leg uit welke wet bij elke regel hoort. Leg ook uit waarom er voor Fenna extra regels gelden.", "Uitleg",
             "De snijhandschoenen horen bij de Arbowet: regels voor veilige en gezonde arbeidsomstandigheden. Hoe lang ze mag werken, hoort bij de Arbeidstijdenwet: regels voor werk- en rusttijden. Voor jongeren zijn er extra regels om hen extra te beschermen.",
             ["handschoenen: Arbowet (veilig en gezond werken); werktijden: Arbeidstijdenwet", "extra regels voor jongeren om hen extra te beschermen"])

    keuzes(b, "htech", 1, "Geschoold of ongeschoold?", "Is het geschoold of ongeschoold werk?", ["Geschoold werk", "Ongeschoold werk"], [
        ("Kapper", 0), ("Folderbezorger", 1), ("Loodgieter", 0), ("Vakkenvuller", 1), ("Verpleegkundige", 0), ("Krantenbezorger", 1)],
        ["Geschoold: je doet eerst een beroepsopleiding of cursus. Ongeschoold: geen beroepsopleiding nodig."])
    b.gf("htech", 2, [("Door robots verdwijnen sommige banen.", True), ("Door nieuwe techniek ontstaan ook nieuwe banen, zoals dronepiloot.", True),
                      ("Bijscholing doe je voordat je ooit gewerkt hebt.", False)],
         ["Bijscholing: cursussen volgen terwijl je al werkt."])
    b.uitleg("htech", 3, "Robots in het magazijn", "Een webwinkel zet robots in die de pakketten inpakken. Leg uit wat dit betekent voor het werk in het magazijn. Leg ook uit waarom bijscholing belangrijk is voor de medewerkers.", "Uitleg",
             "Met robots gaat het werk sneller en goedkoper, maar sommige banen verdwijnen, zoals het inpakken. Er ontstaan ook nieuwe banen. Met bijscholing blijven de medewerkers op de hoogte van de nieuwste ontwikkelingen in hun beroep, zodat ze ander werk kunnen doen.",
             ["sneller en goedkoper, maar sommige banen verdwijnen (en nieuwe ontstaan)", "bijscholing: op de hoogte blijven van nieuwe ontwikkelingen in je beroep"])


def p34(b):
    b.gf("hontslag", 1, [("Ontslag is het einde van je arbeidsovereenkomst.", True), ("Je kunt ook zelf ontslag nemen.", True), ("Een opzegtermijn duurt meestal een jaar.", False)],
         ["Een opzegtermijn is meestal één of twee maanden."])
    keuzes(b, "hontslag", 2, "Hoe stopt het werk?", "Hoe stopt het werk?", ["Ontslagen", "Zelf ontslag genomen", "Contract loopt af"], [
        ("De fabriek sluit en heeft geen werk meer voor Ivo.", 0), ("Sanne heeft een nieuwe baan en stopt bij haar oude werkgever.", 1), ("Het jaarcontract van Tim stopt op de afgesproken einddatum.", 2),
        ("De winkel verkoopt minder en stuurt twee verkopers weg.", 0), ("Mo zegt zijn baan op, omdat hij wil verhuizen.", 1), ("Het vakantiewerk van Lisa stopt aan het eind van de zomer.", 2)],
        ["Ontslagen: de werkgever stopt. Zelf ontslag: de werknemer stopt. Een tijdelijk contract stopt op de afgesproken einddatum."])
    b.uitleg("hontslag", 3, "Nog een maand", "Kevin neemt ontslag bij een fietsenwinkel, want hij heeft een andere baan. Hij werkt nog een maand door. Leg uit hoe die periode heet en waarom die handig is voor zijn werkgever. Leg ook uit waarom die periode handig is als je zelf wordt ontslagen.", "Uitleg",
             "Die periode heet de opzegtermijn: de tijd tussen het moment van ontslag en de einddatum van je baan. De werkgever heeft dan tijd om een vervanger te zoeken. Word je zelf ontslagen, dan heb je tijd om ander werk te zoeken.",
             ["opzegtermijn: tijd tussen ontslag en einddatum; werkgever kan een vervanger zoeken", "wie ontslagen wordt, heeft tijd om ander werk te zoeken"])

    keuzes(b, "hwerkloos", 1, "Werkloos of niet?", "Is de persoon officieel werkloos?", ["Werkloos", "Niet werkloos"], [
        ("Ali (34) heeft geen baan, solliciteert elke week en kan meteen beginnen.", 0), ("Opa (75) is met pensioen.", 1), ("Lotte (19) studeert en zoekt geen werk.", 1),
        ("Petra (45) is ontslagen, zoekt werk en kan direct beginnen.", 0), ("Een kind van 12 heeft geen baan.", 1), ("Joris (28) zoekt actief werk, maar vindt nog geen baan.", 0)],
        ["Werkloos: geen baan, tussen 15 jaar en de pensioenleeftijd, actief op zoek en meteen beschikbaar."])
    b.gf("hwerkloos", 2, [("Bij een economische crisis stijgt de werkloosheid vaak.", True), ("Als werkgevers meer personeel nodig hebben, stijgt de werkloosheid.", False),
                          ("Werkloosheid heeft ook gevolgen die niet over geld gaan, zoals minder contact met collega's.", True), ("Het UWV helpt werklozen bij het solliciteren.", True)],
         ["Als werkgevers meer personeel nodig hebben, daalt de werkloosheid."])
    b.uitleg("hwerkloos", 3, "Kees is ontslagen", "Kees is ontslagen. Leg uit welke twee taken het UWV voor Kees heeft. Noem ook een financieel en een niet-financieel gevolg van werkloosheid voor Kees.", "Uitleg",
             "Het UWV bepaalt of Kees recht heeft op een WW-uitkering en helpt hem een baan te vinden, bijvoorbeeld met hulp bij solliciteren en vacatures. Financieel gevolg: hij heeft minder geld te besteden. Niet-financieel gevolg: hij mist het contact met collega's.",
             ["UWV: bepaalt of hij recht heeft op WW en helpt hem een baan te vinden", "financieel: minder geld; niet financieel: bijvoorbeeld minder contact met collega's"])

    reken(b, "hww", 1, "WW", "Het laatste brutoloon van Ron was €2.400 per maand. Hij krijgt WW.",
          [("Hoeveel WW krijgt hij per maand in de eerste twee maanden?", D(1800), "Eerste twee maanden", "€", "75 : 100 × 2.400 = €1.800,00")])
    reken(b, "hww", 2, "WW van Hanna", "Het laatste brutoloon van Hanna was €2.260 per maand. Ze krijgt WW.",
          [("Hoeveel WW krijgt ze per maand in de eerste twee maanden?", D(1695), "Eerste twee maanden", "€", "75 : 100 × 2.260 = €1.695,00"),
           ("Hoeveel WW krijgt ze per maand daarna?", D(1582), "Daarna", "€", "70 : 100 × 2.260 = €1.582,00"),
           ("Hoeveel krijgt ze daarna per maand minder dan haar oude brutoloon?", D(678), "Minder", "€", "2.260 − 1.582 = €678,00")])
    strikt(b, "hww", 3, "Een halfjaar WW", "Sevda verdiende €2.840 bruto per maand. Ze krijgt 6 maanden WW en vindt daarna een nieuwe baan.",
          [("Hoeveel WW krijgt ze per maand in de eerste twee maanden?", D(2130), "Eerste twee maanden", "€", "75 : 100 × 2.840 = €2.130,00"),
           ("Hoeveel WW krijgt ze per maand daarna?", D(1988), "Daarna", "€", "70 : 100 × 2.840 = €1.988,00"),
           ("Hoeveel WW krijgt ze in de zes maanden samen?", D(12212), "Samen", "€", "2 × 2.130 + 4 × 1.988 = 4.260 + 7.952 = €12.212,00"),
           ("Hoeveel procent van haar oude brutoloon kreeg ze gemiddeld per maand? Rond af op één decimaal.", rnd(D(12212) / 6 / 2840 * 100, 1), "Gemiddeld", "%", "12.212 : 6 = 2.035,33 per maand; 2.035,33 : 2.840 × 100 = 71,7%")])


maak("j2h3", "3", "Aan het werk", PARS, ONDERWERPEN, vul)
