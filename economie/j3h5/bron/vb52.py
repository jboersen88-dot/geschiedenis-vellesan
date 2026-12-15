# Vragenbank H5, paragraaf 5.2 Wat voor ondernemingen? Onderwerpen: sectoren, verdeling, zelfst, vormen.
# Inhoud: de leeromgeving van H5 (data.json, uit de PowerPoints van de docent).
from vragenbank import keuze, deel

SECT = ["Primaire sector", "Secundaire sector", "Tertiaire sector", "Quartaire sector"]
WERK = ["Leidinggevend werk", "Uitvoerend werk"]
VORM = ["Eenmanszaak", "Vof", "Bv", "Nv"]


def vul(b):
    sectoren(b)
    verdeling(b)
    zelfst(b)
    vormen(b)


def sectoren(b):
    b.mc("sectoren", 1, "Welk bedrijf hoort bij de primaire sector?", "Een melkveehouder", ["Een meubelfabriek", "Een kledingwinkel", "Een basisschool"],
         "De primaire sector: landbouw, visserij en het winnen van delfstoffen.")
    b.mc("sectoren", 1, "Wat is de quartaire sector?", "Diensten zonder winstdoel", ["Diensten met een winstdoel", "Bedrijven die producten maken", "Landbouw en visserij"],
         "Quartair: niet-commerciële diensten, zonder winstdoel, vaak van de overheid. Zoals een school of de politie.")
    b.indeel("sectoren", 1, "Welke sector?", "Kies bij elk bedrijf de juiste productiesector.", SECT, [
        ("Een visser", 0), ("Een autofabriek", 1), ("Een kapsalon", 2), ("De brandweer", 3), ("Een bakker", 1), ("Een ziekenhuis", 3)],
        ["Primair: landbouw, visserij, delfstoffen.", "Secundair: maakt producten.", "Tertiair: diensten met winstdoel.", "Quartair: diensten zonder winstdoel."])

    b.indeel("sectoren", 2, "Bedrijven in de stad", "Kies bij elk bedrijf de juiste productiesector.", SECT, [
        ("Een tuinder die tomaten kweekt", 0), ("Een bank", 2), ("Een gemeentehuis", 3), ("Een bierbrouwerij", 1), ("Een reisbureau", 2), ("Een bedrijf dat gas uit de grond haalt", 0)],
        ["Primair: landbouw, visserij, delfstoffen (zoals gas).", "Secundair: maakt producten.", "Tertiair: diensten met winstdoel.", "Quartair: diensten zonder winstdoel."])
    b.mc("sectoren", 2, "Wat is het verschil tussen de tertiaire en de quartaire sector?", "Tertiair heeft een winstdoel, quartair niet",
         ["Quartair heeft een winstdoel, tertiair niet", "Tertiair maakt producten, quartair niet", "Quartair is landbouw, tertiair niet"],
         "Allebei leveren ze diensten. De tertiaire sector wil winst maken, de quartaire sector niet.")
    b.gf("sectoren", 2, [("Een kledingwinkel hoort bij de tertiaire sector.", True),
                         ("Een school wil winst maken.", False),
                         ("Een meubelmaker hoort bij de secundaire sector.", True),
                         ("De politie hoort bij de tertiaire sector.", False)],
         ["Tertiair: diensten met winstdoel, zoals een winkel.", "Quartair: diensten zonder winstdoel, zoals een school en de politie.", "Secundair: maakt producten."])

    b.indeel("sectoren", 3, "Van boom tot kast", "Kies bij elke stap de juiste productiesector.", SECT, [
        ("Een bosbouwer kapt bomen.", 0), ("Een zagerij maakt planken van de bomen.", 1), ("Een fabriek maakt kasten van de planken.", 1),
        ("Een woonwinkel verkoopt de kasten.", 2), ("Een transportbedrijf brengt de kasten naar de winkel.", 2)],
        ["Primair: de natuur levert de grondstof.", "Secundair: van grondstof een product maken.", "Tertiair: diensten met winstdoel, zoals vervoeren en verkopen."],
        tekst="Een kast gaat door veel handen voordat hij bij jou thuis staat.",
        waarom=("Leg uit waarom de woonwinkel bij de tertiaire sector hoort en niet bij de secundaire sector.", "Uitleg",
                "De woonwinkel maakt zelf geen producten. Hij levert een dienst: verkopen. Dat doet hij om winst te maken. Daarom tertiair.",
                ["de winkel maakt zelf geen producten, hij levert een dienst", "de winkel wil winst maken, dus tertiair"]))
    b.uitleg("sectoren", 3, "Zwembad of sportschool?",
             "Leg uit waarom de sportschool en het gemeentelijke zwembad in een andere sector horen. Noem beide sectoren.", "Twee sectoren, met uitleg",
             "De sportschool wil winst maken: tertiaire sector. Het zwembad van de gemeente heeft geen winstdoel: quartaire sector.",
             ["sportschool: tertiaire sector, want die wil winst maken", "zwembad van de gemeente: quartaire sector, want geen winstdoel"],
             tekst="In een stad kun je sporten bij een sportschool van een ondernemer of in het zwembad van de gemeente.")


def verdeling(b):
    b.mc("verdeling", 1, "Wat is specialisatie?", "Je doet één taak en wordt daar beter in", ["Je doet alle taken in een bedrijf zelf", "Je werkt voor een werkgever met contract", "Je bepaalt wat anderen moeten doen"],
         "Bij specialisatie doe je één taak. Daardoor word je er steeds beter en sneller in.")
    b.mc("verdeling", 1, "Welk werk is leidinggevend werk?", "Bedrijfsleider", ["Vrachtwagenchauffeur", "Vakkenvuller", "Schoonmaker"],
         "Bij leidinggevend werk bepaal je wat anderen moeten doen en ben je verantwoordelijk.")
    b.indeel("verdeling", 1, "Leidinggevend of uitvoerend?", "Kies bij elk beroep: leidinggevend werk of uitvoerend werk.", WERK, [
        ("Directeur van een school", 0), ("Monteur in een garage", 1), ("Teamleider in een supermarkt", 0), ("Buschauffeur", 1), ("Postbezorger", 1)],
        ["Leidinggevend: je bepaalt wat anderen doen.", "Uitvoerend: je doet het werk dat een ander heeft verdeeld."])

    b.mc("verdeling", 2, "In een garage wisselt Aziz alleen banden. Hij doet dat steeds sneller. Hoe heet dit?", "Specialisatie",
         ["Ondernemerschap", "Uitvoerend werk", "Deeltijdwerk"], "Aziz doet één taak en wordt er steeds beter en sneller in: specialisatie.")
    b.gf("verdeling", 2, [("Bij arbeidsverdeling is het werk verdeeld in taken.", True),
                          ("Door arbeidsverdeling ontstaat specialisatie.", True),
                          ("Een vrachtwagenchauffeur doet leidinggevend werk.", False),
                          ("Bij specialisatie doet iedereen alle taken.", False)],
         ["Arbeidsverdeling: het werk is verdeeld in taken. Iedereen doet een eigen taak: specialisatie.", "Een vrachtwagenchauffeur voert werk uit: uitvoerend werk."])

    b.uitleg("verdeling", 3, "Een restaurant verdeelt het werk",
             "Leg uit hoe arbeidsverdeling in dit restaurant leidt tot specialisatie.", "Uitleg",
             "Het werk is verdeeld in taken: koken, bedienen en afwassen. Iedereen doet één taak en wordt daar steeds beter en sneller in. Dat is specialisatie.",
             ["het werk is verdeeld in taken (arbeidsverdeling)", "iedereen doet één taak en wordt daar beter en sneller in (specialisatie)"],
             tekst="In een druk restaurant kookt de kok, de bediening loopt met de borden en een afwasser doet alleen de vaat.")
    b.mc("verdeling", 3, "Wat is een voordeel van specialisatie voor een bedrijf?", "Er kan sneller en beter geproduceerd worden",
         ["Iedere werknemer kan elke taak overnemen", "Het werk wordt voor iedereen afwisselender", "Er zijn geen leidinggevenden meer nodig"],
         "Wie één taak doet, wordt daar beter en sneller in. Het bedrijf kan dan meer en beter produceren.")


def zelfst(b):
    b.mc("zelfst", 1, "Wat is een zzp'er?", "Een zelfstandige zonder personeel", ["Een werknemer met een vast contract", "Een leidinggevende in een fabriek", "Een zelfstandige met veel personeel"],
         "Zzp'er betekent zelfstandige zonder personeel.")
    b.mc("zelfst", 1, "Wat is het inkomen van een zelfstandige?", "De winst van het bedrijf", ["Een vast loon van de werkgever", "Een uitkering van het UWV", "Het dividend van de aandelen"],
         "Een zelfstandige heeft een eigen bedrijf. Het inkomen is de winst.")
    b.gf("zelfst", 1, [("In loondienst werk je voor een werkgever.", True),
                       ("Een zelfstandige krijgt elke maand een vast loon.", False),
                       ("Een eigen bedrijf schrijf je in bij de Kamer van Koophandel.", True)],
         ["Loondienst: je werkt voor een werkgever en krijgt een vast loon.", "Zelfstandige: eigen bedrijf, inkomen is de winst. Je schrijft het bedrijf in bij de Kamer van Koophandel."])

    b.mc("zelfst", 2, "Elif begint een eigen bakkerij. Wat moet zij doen?", "Het bedrijf inschrijven bij de Kamer van Koophandel",
         ["Zich inschrijven als werkzoekende bij het UWV", "Een nieuwe cao afsluiten met de vakbond", "Een bijstandsuitkering aanvragen bij de gemeente"],
         "Wie een eigen bedrijf begint, schrijft het in bij de Kamer van Koophandel en kiest een ondernemingsvorm.")
    b.mc("zelfst", 2, "Waarom is het inkomen van een zelfstandige vaak onzeker?", "Het hangt af van de winst van het bedrijf",
         ["Het wordt elk jaar door de vakbond bepaald", "Hij krijgt pas loon na een jaar werken", "Hij mag maar 20 uur per week werken"],
         "Het inkomen van een zelfstandige is de winst. Verkoopt het bedrijf minder, dan is de winst lager.")
    b.uitleg("zelfst", 3, "Loondienst of voor jezelf?",
             "Noem een voordeel van werken in loondienst en een nadeel van werken als zelfstandige. Gebruik de situatie van Ruben.", "Voordeel en nadeel",
             "In loondienst krijgt Ruben elke maand een vast loon. Als zelfstandige is zijn inkomen de winst. Die is onzeker: zijn er weinig klussen, dan verdient hij weinig.",
             ["voordeel loondienst: elke maand een vast loon", "nadeel zelfstandige: het inkomen is de winst en die is onzeker"],
             tekst="Ruben is schilder in loondienst. Hij twijfelt of hij voor zichzelf begint als zzp'er.")
    b.mc("zelfst", 3, "Een zzp'er heeft in juni veel klussen en in december bijna geen. Wat betekent dit?", "Zijn inkomen verschilt per maand",
         ["Hij krijgt in december een WW-uitkering", "Hij moet in december personeel ontslaan", "Zijn cao zorgt voor een vast loon"],
         "Een zzp'er heeft geen vast loon. Zijn inkomen hangt af van de winst. Weinig klussen betekent weinig inkomen.")


def vormen(b):
    b.mc("vormen", 1, "Hoeveel eigenaren heeft een eenmanszaak?", "Eén", ["Twee", "Twee of meer", "Geen"],
         "Een eenmanszaak heeft één eigenaar. Die mag wel personeel hebben.")
    b.mc("vormen", 1, "Wat betekent: je bent met je privégeld aansprakelijk?", "Je betaalt de schulden van het bedrijf ook met eigen geld",
         ["Je mag het geld van het bedrijf zelf gebruiken", "Je krijgt een deel van de winst als dividend", "Je betaalt geen belasting over de winst"],
         "Je bent aansprakelijk met je privégeld: kan het bedrijf zijn schulden niet betalen, dan betaal jij ze met je eigen geld.")
    b.indeel("vormen", 1, "Welke ondernemingsvorm?", "Kies bij elke beschrijving de juiste ondernemingsvorm.", VORM, [
        ("Eén eigenaar, die met privégeld aansprakelijk is.", 0),
        ("Twee of meer vennoten, die met privégeld aansprakelijk zijn.", 1),
        ("Aandeelhouders, de aandelen zijn niet vrij te koop.", 2),
        ("Iedereen kan aandelen kopen op de beurs.", 3),
        ("Een kapper zonder compagnon met een eigen zaak.", 0)],
        ["Eenmanszaak: één eigenaar.", "Vof: twee of meer vennoten.", "Bv: aandelen niet vrij te koop.", "Nv: aandelen op de beurs."])

    b.mc("vormen", 2, "Wat is het belangrijkste verschil tussen een bv en een nv?", "Aandelen van een nv kan iedereen kopen",
         ["Een bv heeft maar één eigenaar", "Een nv betaalt geen dividend uit", "Aandelen van een bv staan op de beurs"],
         "Bij een nv kan iedereen aandelen kopen op de beurs. Bij een bv zijn de aandelen niet vrij te koop.")
    b.mc("vormen", 2, "Twee vrienden beginnen samen een fietsenwinkel. Ze delen de winst en zijn allebei met hun privégeld aansprakelijk. Welke vorm is dit?",
         "Vof", ["Eenmanszaak", "Bv", "Nv"], "Twee of meer eigenaren (vennoten) die met privégeld aansprakelijk zijn: een vof.")
    b.gf("vormen", 2, [("Bij een eenmanszaak en een vof zijn de eigenaren met hun privégeld aansprakelijk.", True),
                       ("De eigenaren van een nv heten aandeelhouders.", True),
                       ("Dividend is het deel van de winst dat de aandeelhouders krijgen.", True),
                       ("Een eenmanszaak mag geen personeel hebben.", False)],
         ["Eenmanszaak en vof: eigenaren betalen schulden ook met privégeld.", "Bv en nv: de eigenaren zijn aandeelhouders en krijgen dividend.", "Een eenmanszaak mag wel personeel hebben."])

    b.uitleg("vormen", 3, "Eenmanszaak of vof?",
             "Leg uit welke ondernemingsvorm Fatima en Joris kunnen kiezen als ze samen verdergaan. Noem ook wat hetzelfde blijft als bij de eenmanszaak.", "Vorm en wat hetzelfde blijft",
             "Ze kunnen een vof kiezen, want dan zijn er twee eigenaren (vennoten). Hetzelfde als bij een eenmanszaak: ze zijn met hun privégeld aansprakelijk voor de schulden van het bedrijf.",
             ["een vof, want er zijn nu twee eigenaren (vennoten)", "hetzelfde: ze betalen de schulden van het bedrijf ook met privégeld"],
             tekst="Fatima heeft een eenmanszaak: een cateringbedrijf. Haar vriend Joris wil meedoen als tweede eigenaar.")
    b.indeel("vormen", 3, "Vier bedrijven", "Kies bij elk bedrijf de juiste ondernemingsvorm.", VORM, [
        ("Een familiebedrijf met aandeelhouders. Alleen de familie mag aandelen hebben.", 2),
        ("Een supermarktketen waarvan je aandelen kunt kopen op de beurs.", 3),
        ("Drie broers hebben samen een bouwbedrijf en betalen schulden met hun eigen geld.", 1),
        ("Een webshop met één eigenaar en vijf mensen in dienst.", 0),
        ("Een grote bank waarvan de aandelen op de beurs worden verhandeld.", 3)],
        ["Eenmanszaak: één eigenaar, mag personeel hebben.", "Vof: twee of meer vennoten.", "Bv: aandelen niet vrij te koop.", "Nv: aandelen op de beurs."],
        waarom=("Leg uit waarom de webshop met vijf mensen in dienst toch een eenmanszaak kan zijn.", "Uitleg",
                "Een eenmanszaak heeft één eigenaar. De eigenaar mag wel personeel hebben. Het personeel is geen eigenaar.",
                ["een eenmanszaak heeft één eigenaar", "de eigenaar mag personeel hebben; de werknemers zijn geen eigenaar"]))
