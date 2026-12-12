# Vragenbank H5, paragraaf 5.3 Zijn wij sociaal? Onderwerpen: zekerheid, solidair, uitkering.
# Bron: de dia's van de docent bij 5.3 (versie 2026), het invulschema van het sociale stelsel en de begrippen van de leeromgeving.
# Waar de bronnen elkaar tegenspreken, gaan de dia's van 2026 voor:
#   - de kinderbijslag (AKW) staat bij de sociale voorzieningen en wordt betaald uit belastinggeld;
#   - de werkgever betaalt de premie voor de werknemersverzekeringen (WW, ZW, WIA). Daarop rusten één meerkeuzevraag bij
#     zekerheid (2 sterren) en de rekenopgaven waarin de werkgever premie betaalt (uitk1, uitk2 en de terugrekenopgave in uitk3).
# Alle percentages en bedragen in de rekenopgaven zijn verzonnen ("Stel: ..."). Het zijn niet de wettelijke percentages.
# Alle getallen en uitwerkingen rekent het script uit (Decimal). De seeds staan vast: elke bouw geeft dezelfde vragen.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, ek, pc, rnd, dec, F_PCT
from vbhulp import personen, heel

SOORT = ["Volksverzekering", "Werknemersverzekering", "Sociale voorziening"]
FORM_PREMIE = "Je berekent hoeveel euro premie iemand betaalt als de premie een percentage van het loon of het inkomen is."
FORM_UITK = "Je berekent hoeveel euro uitkering iemand krijgt als de uitkering een percentage van het loon is."
BEDRIJF = ["een supermarkt", "een garage", "een bouwbedrijf", "een bakkerij", "een hotel", "een transportbedrijf", "een tuincentrum", "een fietsenwinkel"]
BEROEP = ["kok", "monteur", "schilder", "buschauffeur", "magazijnmedewerker", "bakker", "lasser", "elektricien"]
PERS = personen(5300, 40)  # één trekking voor het hele deel: elke naam komt maar bij één vraag voor


def m(x):
    """Bedrag in een berekening, zonder euroteken: 6.000 of 764,50."""
    x = dec(x)
    return g(x, 0) if x == x.to_integral_value() else g(x, 2)


def geen_twijfel(x, d=1):
    """Waar als x niet vlak bij een afrondgrens ligt (dan is er maar één goed afgerond antwoord)."""
    return abs(x - rnd(x, d)) < D("0.4") * D(1).scaleb(-d)


def vul(b):
    zekerheid(b)
    solidair(b)
    uitk1(b)
    uitk2(b)
    uitk3(b)
    uitk_begrip(b)


# ------------------------------------------------------------------ sociale verzekeringen en sociale voorzieningen
def zekerheid(b):
    ps = PERS[0:10]

    # 1 ster: het schema kennen
    b.mc("zekerheid", 1, "Uit welke twee delen bestaat de sociale zekerheid?",
         "Sociale verzekeringen en sociale voorzieningen",
         ["Volksverzekeringen en werknemersverzekeringen", "De belastingen en de sociale premies", "De collectieve en de particuliere sector"],
         "Sociale zekerheid = sociale verzekeringen + sociale voorzieningen. De volksverzekeringen en de werknemersverzekeringen zijn samen de sociale verzekeringen.")
    b.mc("zekerheid", 1, "Welke drie verzekeringen zijn volksverzekeringen?", "AOW, Anw en Wlz",
         ["WW, ZW en WIA", "AOW, WW en Wlz", "Anw, WIA en ZW"],
         "De volksverzekeringen zijn de AOW, de Anw en de Wlz. Iedereen heeft er recht op.")
    b.mc("zekerheid", 1, "Welke wet regelt de bijstand?", "De Participatiewet",
         ["De Werkloosheidswet", "De Ziektewet", "De Wet langdurige zorg"],
         "De bijstand staat in de Participatiewet. De bijstand is een sociale voorziening.")
    b.mc("zekerheid", 1, "Waaruit worden de sociale verzekeringen betaald?", "Uit de sociale premies",
         ["Uit de btw op producten", "Uit de winst van bedrijven", "Uit leningen van de overheid"],
         "Sociale verzekeringen worden betaald uit sociale premies. Sociale voorzieningen worden betaald uit belastinggeld.")
    p = ps[0]
    b.mc("zekerheid", 1, f"De partner van {p.n} overlijdt. Welke uitkering is er voor nabestaanden?", "Anw", ["AOW", "WIA", "WW"],
         "Anw betekent Algemene nabestaandenwet. Een nabestaande is iemand van wie de partner is overleden.")
    b.gf("zekerheid", 1, [("De AOW is een volksverzekering.", True),
                          ("De WW is er voor iedereen die in Nederland woont.", False),
                          ("De bijstand is een sociale voorziening.", True),
                          ("Sociale voorzieningen worden betaald uit premies.", False),
                          ("De WIA is een werknemersverzekering.", True)],
         ["De WW is een werknemersverzekering. Die is er alleen voor mensen in loondienst.", "Sociale voorzieningen worden betaald uit belastinggeld."])
    b.indeel("zekerheid", 1, "Welke soort regeling?", "Kies bij elke regeling de juiste soort.", SOORT, [
        ("Algemene nabestaandenwet (Anw)", 0),
        ("Ziektewet (ZW)", 1),
        ("Zorgtoeslag", 2),
        ("Wet langdurige zorg (Wlz)", 0),
        ("Werkloosheidswet (WW)", 1),
        ("Bijstand (Participatiewet)", 2)],
        ["Volksverzekeringen: AOW, Anw en Wlz.", "Werknemersverzekeringen: WW, ZW en WIA.", "Sociale voorzieningen: bijstand, kinderbijslag en toeslagen."])

    # 2 sterren: een situatie bij de juiste regeling zetten
    b.indeel("zekerheid", 2, "Welke volksverzekering past erbij?", "Kies bij elke situatie de juiste volksverzekering.", ["AOW", "Anw", "Wlz"], [
        ("Een vrouw van 78 werkt al jaren niet meer. Zij krijgt elke maand een uitkering voor ouderen.", 0),
        ("Een vrouw blijft na de dood van haar man achter met twee jonge kinderen.", 1),
        ("Een man heeft door een ziekte de rest van zijn leven dag en nacht zorg nodig.", 2),
        ("Een man van 75 was vroeger vrachtwagenchauffeur. Nu krijgt hij een uitkering voor ouderen.", 0),
        ("Een vrouw heeft na een zwaar ongeluk voor altijd elke dag veel zorg nodig.", 2),
        ("Een man krijgt een uitkering, omdat zijn vrouw is overleden.", 1)],
        ["AOW: je hebt de AOW-leeftijd bereikt. De AOW is de uitkering voor ouderen.", "Anw: je partner overlijdt. Je bent dan nabestaande.",
         "Wlz: je hebt lange tijd veel zorg nodig."])
    b.indeel("zekerheid", 2, "Welke werknemersverzekering past erbij?", "Kies bij elke situatie de juiste werknemersverzekering.", ["WW", "ZW", "WIA"], [
        ("Een fabriek sluit. Een lasser die daar in loondienst werkte, verliest zijn baan.", 0),
        ("Een uitzendkracht heeft griep. Zij krijgt die week geen loon.", 1),
        ("Een stratenmaker in loondienst kan door een ongeluk voor lange tijd niet meer werken.", 2),
        ("Een winkel heeft te weinig klanten. Een verkoper in loondienst wordt ontslagen.", 0),
        ("Een uitzendkracht breekt zijn been. Hij kan drie weken niet werken en krijgt geen loon.", 1),
        ("Een kok in loondienst is langdurig arbeidsongeschikt. Zij kan nog maar een paar uur per dag werken.", 2)],
        ["WW: je verliest je baan en je werkte in loondienst.", "ZW (Ziektewet): je bent ziek en je krijgt geen loon van een werkgever, bijvoorbeeld als uitzendkracht.",
         "WIA: je bent langdurig arbeidsongeschikt. Je kunt lange tijd niet of minder werken."])
    b.indeel("zekerheid", 2, "Premies of belastinggeld?", "Waarmee wordt deze uitkering betaald? Kies bij elke uitkering.", ["Uit premies", "Uit belastinggeld"], [
        ("De AOW van een vrouw van 80 jaar", 0),
        ("De bijstand van een man zonder werk en zonder geld", 1),
        ("De WW van een ontslagen magazijnmedewerker", 0),
        ("De huurtoeslag van een gezin met een laag inkomen", 1),
        ("De WIA van een arbeidsongeschikte schilder", 0),
        ("De kinderbijslag van een gezin met drie kinderen", 1)],
        ["Sociale verzekeringen, zoals de AOW, de WW en de WIA, worden betaald uit premies.",
         "Sociale voorzieningen, zoals de bijstand, de toeslagen en de kinderbijslag, worden betaald uit belastinggeld."])
    p = ps[1]
    b.mc("zekerheid", 2, f"{p.n} woont {p.zijn} hele leven in Nederland. {p.Hij} heeft nooit een betaalde baan gehad. Krijgt {p.hij} later toch AOW?",
         "Ja, de AOW is een volksverzekering",
         ["Nee, de AOW is alleen voor werknemers", "Ja, de AOW is een sociale voorziening", f"Nee, {p.hij} heeft daar nooit voor gewerkt"],
         "De AOW is een volksverzekering. Iedereen die in Nederland woont, heeft er recht op. Ook wie nooit heeft gewerkt.")
    p = ps[2]
    b.mc("zekerheid", 2, f"De WW van {p.n} is gestopt. {p.Hij} heeft nog geen werk en geen spaargeld. Nu krijgt {p.hij} bijstand. Waarom?",
         "Er is geen andere manier meer om rond te komen",
         ["De bijstand is een verzekering voor werknemers", "De bijstand krijgt iedereen die ontslagen is", "De bijstand krijg je vanaf de AOW-leeftijd"],
         "Bijstand krijg je als je geen recht (meer) hebt op een sociale verzekering en er geen andere manier is om rond te komen.")
    p = ps[3]
    b.mc("zekerheid", 2, f"{p.n} werkt in loondienst bij een bouwbedrijf. Wie betaalt de premie voor {p.zijn} werknemersverzekeringen, zoals de WW?",
         "Het bouwbedrijf, als werkgever",
         [f"De gemeente waar {p.n} woont", "De Belastingdienst, uit de btw", f"{p.n} zelf, van {p.zijn} spaargeld"],
         "De premies voor de werknemersverzekeringen (WW, ZW en WIA) betaalt de werkgever.")
    b.mc("zekerheid", 2, "Wie betalen de premies voor de volksverzekeringen?", "Alle mensen met een inkomen",
         ["De werkgevers van alle bedrijven", "Alleen mensen met een uitkering", "De gemeenten, uit belastinggeld"],
         "De volksverzekeringen worden betaald uit de premies van alle mensen met een inkomen.")
    b.gf("zekerheid", 2, [("Een uitzendkracht die ziek is en geen loon krijgt, kan een uitkering van de Ziektewet krijgen.", True),
                          ("Voor de AOW moet je in loondienst hebben gewerkt.", False),
                          ("Wie na jaren werken in loondienst wordt ontslagen, kan WW krijgen.", True),
                          ("De zorgtoeslag wordt betaald uit premies van werkgevers.", False)],
         ["De AOW is een volksverzekering: iedereen heeft er recht op.", "De zorgtoeslag is een sociale voorziening. Die wordt betaald uit belastinggeld."])

    # 3 sterren: twee dingen combineren, een situatie doorzien
    a, c = ps[4], ps[5]
    b.uitleg("zekerheid", 3, "Twee mensen, twee uitkeringen",
             f"Welke uitkering past bij {a.n} en welke bij {c.n}? Schrijf ook op waarmee elke uitkering wordt betaald.", "Twee uitkeringen, en waarmee ze betaald worden",
             f"{a.n} krijgt WW. Dat is een werknemersverzekering. Die wordt betaald uit premies. "
             f"{c.n} krijgt bijstand. Dat is een sociale voorziening. Die wordt betaald uit belastinggeld.",
             [f"{a.n}: WW", f"{c.n}: bijstand", "de WW wordt betaald uit premies, de bijstand uit belastinggeld"],
             tekst=f"{a.n} werkte tien jaar in loondienst bij een bakkerij. {a.Hij} wordt ontslagen. {c.n} heeft nooit gewerkt. {c.Hij} heeft geen inkomen en geen spaargeld.")
    p = ps[6]
    b.uitleg("zekerheid", 3, "Liever bijstand?",
             f"Leg uit waarom {p.n} geen bijstand krijgt. Schrijf op wanneer je bijstand krijgt en waarom dat bij {p.n} niet zo is.", "Waarom geen bijstand?",
             f"Bijstand krijg je alleen als je geen recht hebt op een sociale verzekering en er geen andere manier is om rond te komen. "
             f"{p.n} heeft recht op WW. Dat is een sociale verzekering.",
             ["bijstand krijg je alleen als je geen recht hebt op een sociale verzekering (en er geen andere manier is om rond te komen)",
              f"{p.n} heeft recht op WW, en dat is een sociale verzekering"],
             tekst=f"{p.n} is ontslagen en heeft recht op een WW-uitkering. {p.Zijn} buurman zegt: “Vraag liever bijstand aan in plaats van WW.”")
    a, c = ps[7], ps[8]
    b.mc("zekerheid", 3, f"{a.n} is kapper in loondienst. {c.n} heeft een eigen kapsalon. Allebei raken zij hun werk kwijt. Wie kan WW krijgen?",
         f"Alleen {a.n}, want {a.hij} werkte in loondienst",
         [f"Alleen {c.n}, want {c.hij} had een eigen bedrijf", "Allebei, want zij zijn allebei hun werk kwijt", "Allebei niet, want de WW is er alleen voor ouderen"],
         "De WW is een werknemersverzekering. Die is er alleen voor mensen die in loondienst werken of werkten. Wie een eigen bedrijf heeft, is niet in loondienst.")
    p = ps[9]
    b.mc("zekerheid", 3, f"{p.n} werkt al acht jaar in loondienst bij een drukkerij. De drukkerij sluit en {p.hij} verliest {p.zijn} baan. "
                         f"{p.Hij} heeft veel spaargeld. Welke uitkering kan {p.hij} krijgen?",
         f"WW, want {p.hij} werkte in loondienst",
         [f"Bijstand, want {p.hij} heeft geen werk meer", f"Geen uitkering, want {p.hij} heeft spaargeld", f"AOW, want {p.hij} heeft acht jaar gewerkt"],
         "De WW is een verzekering voor mensen in loondienst. Je krijgt WW als je je baan verliest. Of je spaargeld hebt, maakt daarbij niet uit. "
         "Bij de bijstand telt spaargeld wel mee.")
    b.gf("zekerheid", 3, [("De AOW en de WW zijn allebei sociale verzekeringen.", True),
                          ("De AOW en de WW zijn allebei volksverzekeringen.", False),
                          ("Iemand die nooit in loondienst werkte, kan toch AOW krijgen.", True),
                          ("Iemand die nooit in loondienst werkte, kan toch WW krijgen.", False),
                          ("De huurtoeslag en de bijstand worden allebei betaald uit belastinggeld.", True)],
         ["De AOW is een volksverzekering, de WW een werknemersverzekering. Samen heten ze sociale verzekeringen.",
          "De WW is er alleen voor mensen die in loondienst werken of werkten.",
          "De huurtoeslag en de bijstand zijn sociale voorzieningen. Die worden betaald uit belastinggeld."])
    b.indeel("zekerheid", 3, "Lees goed: welke soort regeling?", "Kies bij elke situatie de soort regeling waar de uitkering bij hoort.", SOORT, [
        ("Een kok in loondienst raakt door een ongeluk langdurig arbeidsongeschikt.", 1),
        ("Een vrouw die nooit een betaalde baan had, bereikt de AOW-leeftijd.", 0),
        ("Een zelfstandige schilder heeft geen opdrachten, geen inkomen en geen spaargeld meer.", 2),
        ("Een vrouw krijgt een uitkering, omdat haar man is overleden.", 0),
        ("Een man van 30 heeft nooit gewerkt. Hij heeft geen inkomen en geen spaargeld.", 2),
        ("Een magazijnmedewerker in loondienst wordt ontslagen omdat het bedrijf sluit.", 1)],
        ["Arbeidsongeschikt in loondienst: WIA. Ontslagen in loondienst: WW. Dat zijn werknemersverzekeringen.",
         "De AOW en de Anw zijn volksverzekeringen. Iedereen heeft er recht op.",
         "De zelfstandige en de man die nooit werkte, waren niet in loondienst. Zij krijgen geen WW. Zonder inkomen en spaargeld blijft de bijstand over. Dat is een sociale voorziening."])


# ------------------------------------------------------------------ solidariteit, sociaal minimum en verzorgingsstaat
def solidair(b):
    ps = PERS[10:17]

    # 1 ster: de begrippen kennen
    b.mc("solidair", 1, "Bij het solidariteitsbeginsel staan mensen een deel van hun inkomen af. Voor wie is dat geld bedoeld?",
         "Voor mensen met weinig of geen inkomen",
         ["Voor bedrijven die weinig winst maken", "Voor mensen die het meeste verdienen", "Voor mensen die veel belasting betalen"],
         "Solidariteitsbeginsel: wie een inkomen heeft, staat een deel af voor mensen zonder inkomen of met een laag inkomen.")
    b.mc("solidair", 1, "Hoe heet het bedrag dat je volgens de overheid minimaal nodig hebt om van te leven?", "Het sociaal minimum",
         ["Het minimumloon", "De zorgtoeslag", "De sociale premie"],
         "Het sociaal minimum (ook: bestaansminimum) is het bedrag dat je minimaal nodig hebt om van te leven.")
    b.mc("solidair", 1, "Hoe noem je een land waar de overheid zorgt voor sociale zekerheid, zorg, huisvesting en onderwijs?", "Een verzorgingsstaat",
         ["Een planeconomie", "Een vrijemarkteconomie", "Een staatsbedrijf"],
         "In een verzorgingsstaat zorgt de overheid voor sociale zekerheid, gezondheidszorg, huisvesting en onderwijs voor iedereen. Nederland is een verzorgingsstaat.")
    b.mc("solidair", 1, "Voor wie zijn de zorgtoeslag en de huurtoeslag bedoeld?", "Voor mensen met een laag inkomen",
         ["Voor mensen met een hoog inkomen", "Voor mensen met een eigen bedrijf", "Voor alle inwoners van Nederland"],
         "De zorgtoeslag en de huurtoeslag zijn inkomenssteun voor mensen met een laag inkomen.")
    b.gf("solidair", 1, [("Bij het solidariteitsbeginsel betalen werkende mensen mee voor mensen zonder werk.", True),
                         ("Het sociaal minimum is het hoogste loon dat je mag verdienen.", False),
                         ("Nederland is een verzorgingsstaat.", True),
                         ("In een verzorgingsstaat regelt de overheid niets voor zorg en onderwijs.", False)],
         ["Het sociaal minimum is het bedrag dat je minimaal nodig hebt om van te leven.",
          "In een verzorgingsstaat zorgt de overheid voor sociale zekerheid, zorg, huisvesting en onderwijs."])
    b.indeel("solidair", 1, "Welk begrip hoort erbij?", "Kies bij elke zin het begrip dat erbij hoort.", ["Solidariteitsbeginsel", "Sociaal minimum", "Verzorgingsstaat"], [
        ("Wie een inkomen heeft, staat een deel af voor wie weinig of niets heeft.", 0),
        ("Het bedrag dat je minimaal nodig hebt om van te leven.", 1),
        ("De overheid zorgt voor zorg, huisvesting en onderwijs voor iedereen.", 2),
        ("Werkende mensen betalen mee voor mensen zonder werk.", 0),
        ("De overheid heeft vastgesteld hoe hoog dit bedrag is.", 1),
        ("Zo noem je Nederland, omdat de overheid voor zoveel voorzieningen zorgt.", 2)],
        ["Solidariteitsbeginsel: wie een inkomen heeft, betaalt mee voor wie weinig of niets heeft.",
         "Sociaal minimum: het bedrag dat je minimaal nodig hebt om van te leven.",
         "Verzorgingsstaat: de overheid zorgt voor sociale zekerheid, zorg, huisvesting en onderwijs."])

    # 2 sterren: de begrippen herkennen in een situatie
    a, c = ps[0], ps[1]
    b.mc("solidair", 2, f"{a.n} verdient goed en betaalt veel belasting en premies. Van dat geld krijgt {c.n}, die geen werk heeft, een uitkering. Welk begrip past hierbij?",
         "Het solidariteitsbeginsel", ["Het profijtbeginsel", "Het begrotingsoverschot", "De vrijemarkteconomie"],
         "Wie een inkomen heeft, betaalt mee voor wie geen inkomen heeft. Dat is het solidariteitsbeginsel.")
    b.mc("solidair", 2, "Wat gebeurt er bij herverdeling van inkomens?", "Geld gaat van hogere naar lagere inkomens",
         ["Geld gaat van lagere naar hogere inkomens", "Iedereen krijgt precies hetzelfde inkomen", "De overheid houdt alle belasting zelf"],
         "Mensen met een inkomen betalen belasting en premies. Met dat geld betaalt de overheid uitkeringen en toeslagen. Zo gaat er geld van hogere naar lagere inkomens.")
    p = ps[2]
    b.mc("solidair", 2, f"{p.n} heeft geen inkomen en geen recht op een sociale verzekering. Hoe zorgt de overheid dat {p.hij} toch het sociaal minimum heeft?",
         "Met een bijstandsuitkering", ["Met een lening van de bank", "Met een hoger minimumloon", "Met een lagere btw"],
         "Wie geen recht heeft op een sociale verzekering en niet kan rondkomen, krijgt bijstand. Zo heeft iedereen het bedrag dat je minimaal nodig hebt.")
    p = ps[3]
    b.mc("solidair", 2, f"{p.n} heeft een laag inkomen. De premie van {p.zijn} zorgverzekering kan {p.hij} bijna niet betalen. Welke inkomenssteun past daarbij?",
         "Zorgtoeslag", ["Huurtoeslag", "Kinderbijslag", "AOW"],
         "De zorgtoeslag is inkomenssteun voor mensen met een laag inkomen. Zo blijft de zorgverzekering betaalbaar.")
    b.gf("solidair", 2, [("Een toeslag krijg je alleen als je inkomen onder een grens blijft.", True),
                         ("Iemand met een hoog inkomen krijgt de hoogste huurtoeslag.", False),
                         ("Dankzij het solidariteitsbeginsel krijgen ook mensen zonder werk een inkomen.", True),
                         ("In een verzorgingsstaat moet iedereen zijn zorg en onderwijs helemaal zelf regelen.", False)],
         ["Toeslagen zijn inkomenssteun voor mensen met een laag inkomen. Boven een grens krijg je geen toeslag.",
          "In een verzorgingsstaat zorgt de overheid voor sociale zekerheid, zorg, huisvesting en onderwijs."])
    b.indeel("solidair", 2, "Solidariteit of niet?", "Is dit een voorbeeld van het solidariteitsbeginsel? Kies bij elke situatie.", ["Wel solidariteit", "Geen solidariteit"], [
        ("Werkende mensen betalen premie. Daarvan krijgen ouderen AOW.", 0),
        ("Een bakker verhoogt de prijs van zijn brood om meer winst te maken.", 1),
        ("Een gezin met een laag inkomen krijgt huurtoeslag van de overheid.", 0),
        ("Twee supermarkten verlagen hun prijzen om klanten te trekken.", 1),
        ("Wie meer verdient, betaalt meer belasting. Daarvan worden uitkeringen betaald.", 0),
        ("Een man zet elke maand geld op zijn eigen spaarrekening.", 1)],
        ["Solidariteit: wie een inkomen heeft, betaalt mee voor wie weinig of niets heeft. Voorbeelden: premie voor de AOW, belasting voor uitkeringen en toeslagen.",
         "Winst maken, concurreren en sparen voor jezelf zijn geen solidariteit."])

    # 3 sterren: uitleggen en een situatie doorzien
    a, c = ps[4], ps[5]
    b.uitleg("solidair", 3, f"Van {a.n} naar {c.n}",
             "Leg met dit voorbeeld uit wat herverdeling van inkomens is. Schrijf op wie geld afstaat en wie geld krijgt.", "Herverdeling van inkomens",
             f"{a.n} staat via belasting en premies een deel van {a.zijn} inkomen af. Met dat geld betaalt de overheid de uitkering en de toeslag van {c.n}. "
             "Zo gaat er geld van mensen met een hoger inkomen naar mensen met een laag inkomen.",
             [f"{a.n} staat een deel van {a.zijn} inkomen af via belasting en premies",
              f"met dat geld worden de uitkering en de toeslag van {c.n} betaald: geld gaat van hogere naar lagere inkomens"],
             tekst=f"{a.n} heeft een hoog loon. {a.Hij} betaalt veel belasting en premies. {c.n} heeft geen werk. {c.Hij} krijgt een uitkering en huurtoeslag.")
    b.uitleg("solidair", 3, "Zorgtoeslag en solidariteit",
             "Leg uit waarom de zorgtoeslag een voorbeeld is van het solidariteitsbeginsel. Schrijf op wie de toeslag krijgt en wie ervoor betaalt.", "Wie krijgt de toeslag en wie betaalt?",
             "De zorgtoeslag is er voor mensen met een laag inkomen. De overheid betaalt de toeslag met belastinggeld. "
             "Dat belastinggeld komt van mensen met een inkomen. Zo betalen zij mee voor mensen die minder hebben.",
             ["de zorgtoeslag gaat naar mensen met een laag inkomen",
              "de toeslag wordt betaald met belastinggeld van mensen met een inkomen: zij betalen mee voor wie minder heeft"])
    p = ps[6]
    b.mc("solidair", 3, f"{p.n} heeft een goede baan. {p.Hij} was nog nooit werkloos. Toch gaat er elk jaar veel belasting en premie van {p.zijn} inkomen af. Waarom past dat bij het solidariteitsbeginsel?",
         f"{p.Hij} betaalt mee voor mensen zonder inkomen",
         [f"{p.Hij} krijgt al dat geld later zelf weer terug", f"{p.Hij} betaalt alleen voor wat {p.hij} zelf gebruikt", f"{p.Hij} betaalt zo een boete voor een hoog inkomen"],
         "Solidariteit betekent: wie een inkomen heeft, staat een deel af voor mensen zonder inkomen of met een laag inkomen. Ook als je zelf geen uitkering nodig hebt.")
    b.mc("solidair", 3, "Stel: de overheid verlaagt alle uitkeringen tot onder het sociaal minimum. Wat betekent dat voor mensen die alleen een uitkering hebben?",
         "Zij hebben te weinig geld om van te leven",
         ["Zij houden meer geld over om te sparen", "Zij gaan meer inkomstenbelasting betalen", "Zij hebben precies genoeg om van te leven"],
         "Het sociaal minimum is het bedrag dat je minimaal nodig hebt om van te leven. Krijg je minder, dan heb je te weinig.")
    b.mc("solidair", 3, "Een verzorgingsstaat kost veel geld. Wie betalen dat volgens het solidariteitsbeginsel?",
         "Mensen met een inkomen, via belasting en premies",
         ["Alleen de mensen die zelf een uitkering krijgen", "Alleen de mensen die naar school of de dokter gaan", "Andere landen, via leningen aan de Nederlandse staat"],
         "Mensen met een inkomen staan een deel af via belasting en sociale premies. Daarmee betaalt de overheid de sociale zekerheid, de zorg en het onderwijs.")
    b.gf("solidair", 3, [("Zonder solidariteit kan een verzorgingsstaat niet betaald worden.", True),
                         ("Door herverdeling worden de verschillen tussen inkomens groter.", False),
                         ("Wie premie en belasting betaalt, krijgt precies dat bedrag later zelf terug.", False),
                         ("De zorgtoeslag en de huurtoeslag zijn voorbeelden van inkomenssteun.", True),
                         ("Het sociaal minimum is een ander woord voor het minimumloon.", False)],
         ["Een verzorgingsstaat wordt betaald door mensen met een inkomen. Dat is solidariteit.",
          "Door herverdeling worden de verschillen tussen inkomens kleiner.",
          "Het minimumloon is het laagste loon voor wie werkt. Het sociaal minimum is het bedrag dat je minimaal nodig hebt om van te leven."])


# ------------------------------------------------------------------ premies en uitkeringen berekenen: 1 ster (ronde getallen)
def uitk1(b):
    r = random.Random(531)
    lonen, procenten = set(), set()  # elk loon en elk percentage komt bij 1 ster maar één keer voor
    for i, p in enumerate(PERS[17:23]):
        bedrijf = BEDRIJF[i]
        if i % 3 == 0:  # premie volksverzekeringen: per jaar, daarna per maand
            while True:
                L = heel(r, 24000, 54000, 6000)
                pct = D(r.choice(["10", "15", "20", "25", "30"]))
                if L not in lonen and pct not in procenten:
                    break
            lonen.add(L)
            procenten.add(pct)
            P = L * pct / 100
            M = P / 12
            assert P == rnd(P, 0) and M == rnd(M, 0)
            b.reken("uitkering", 1, f"De premie van {p.n}", [
                deel("a", f"Bereken hoeveel premie {p.n} per jaar betaalt.",
                     [form(F_PCT, FORM_PREMIE),
                      ber(f"{p.n} verdient {ek(L)} per jaar. {p.Hij} betaalt {pc(pct)} van dat inkomen aan premie. Bereken de premie per jaar.",
                          f"({g(pct)} : 100) × {g(L)} = {m(P)}"),
                      num(P, "Premie per jaar")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(P)}"]),
                deel("b", "Bereken hoeveel premie dat per maand is.",
                     [ber(f"{p.n} betaalt {ek(P)} premie per jaar. Bereken de premie per maand.", f"{m(P)} : 12 = {m(M)}"),
                      num(M, "Premie per maand")],
                     ["Een jaar heeft 12 maanden.", f"{m(P)} : 12 = {ek(M)}"])],
                tekst=f"{p.n} verdient {ek(L)} per jaar. Stel: {p.hij} betaalt {pc(pct)} van dat inkomen aan premie volksverzekeringen.")
        elif i % 3 == 1:  # uitkering per maand, daarna voor een aantal maanden
            while True:
                L = heel(r, 2000, 3800, 200)
                pct = D(r.choice(["70", "75", "80"]))
                if L not in lonen and pct not in procenten:
                    break
            lonen.add(L)
            procenten.add(pct)
            U = L * pct / 100
            assert U == rnd(U, 0)
            if i == 1:
                N = 12
                titel = f"{p.n} krijgt WW"
                tekst = f"{p.n} verdiende {ek(L)} per maand bij {bedrijf}. {p.Hij} wordt ontslagen en krijgt een WW-uitkering. Stel: de uitkering is {pc(pct)} van het laatste loon."
                vb = f"Stel dat {p.n} een heel jaar werkloos is. Bereken hoeveel uitkering {p.hij} dan in totaal krijgt."
                bv = f"{p.n} krijgt {ek(U)} uitkering per maand. Bereken hoeveel dat in een heel jaar is."
                stap = "Een jaar heeft 12 maanden."
                verdient = "verdiende"
            else:
                N = r.choice([2, 3, 4])
                titel = f"{p.n} is ziek"
                tekst = f"{p.n} is uitzendkracht en verdient {ek(L)} per maand. {p.Hij} wordt ziek en krijgt een uitkering van de Ziektewet. Stel: de uitkering is {pc(pct)} van het loon."
                vb = f"{p.n} is {N} maanden ziek. Bereken hoeveel uitkering {p.hij} in die tijd in totaal krijgt."
                bv = f"{p.n} krijgt {ek(U)} uitkering per maand en is {N} maanden ziek. Bereken hoeveel uitkering dat in totaal is."
                stap = f"{p.n} krijgt {N} keer de uitkering van een maand."
                verdient = "verdient"
            b.reken("uitkering", 1, titel, [
                deel("a", f"Bereken de uitkering van {p.n} per maand.",
                     [form(F_PCT, FORM_UITK),
                      ber(f"{p.n} {verdient} {ek(L)} per maand. De uitkering is {pc(pct)} van dat loon. Bereken de uitkering per maand.",
                          f"({g(pct)} : 100) × {g(L)} = {m(U)}"),
                      num(U, "Uitkering per maand")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(U)}"]),
                deel("b", vb,
                     [ber(bv, f"{N} × {m(U)} = {m(N * U)}"), num(N * U, "Uitkering in totaal")],
                     [stap, f"{N} × {m(U)} = {ek(N * U)}"])],
                tekst=tekst)
        else:  # premie werknemersverzekeringen, betaald door de werkgever
            while True:
                L = heel(r, 24000, 48000, 6000)
                pct = D(r.choice(["4", "5", "6", "8", "10"]))
                if L not in lonen and pct not in procenten:
                    break
            lonen.add(L)
            procenten.add(pct)
            P = L * pct / 100
            M = P / 12
            assert P == rnd(P, 0) and M == rnd(M, 0)
            b.reken("uitkering", 1, f"De werkgever van {p.n} betaalt premie", [
                deel("a", f"Bereken hoeveel premie de werkgever per jaar voor {p.n} betaalt.",
                     [form(F_PCT, FORM_PREMIE),
                      ber(f"{p.n} verdient {ek(L)} per jaar. De werkgever betaalt {pc(pct)} van dat loon aan premie. Bereken de premie per jaar.",
                          f"({g(pct)} : 100) × {g(L)} = {m(P)}"),
                      num(P, "Premie per jaar")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(P)}"]),
                deel("b", "Bereken hoeveel premie dat per maand is.",
                     [ber(f"De werkgever betaalt voor {p.n} {ek(P)} premie per jaar. Bereken de premie per maand.", f"{m(P)} : 12 = {m(M)}"),
                      num(M, "Premie per maand")],
                     ["Een jaar heeft 12 maanden.", f"{m(P)} : 12 = {ek(M)}"])],
                tekst=f"{p.n} werkt in loondienst bij {bedrijf} en verdient {ek(L)} per jaar. De werkgever betaalt de premie voor de werknemersverzekeringen. "
                      f"Stel: die premie is {pc(pct)} van het loon.")


# ------------------------------------------------------------------ premies en uitkeringen berekenen: 2 sterren (lastigere getallen)
def uitk2(b):
    r = random.Random(532)
    procenten = set()  # elk percentage komt bij 2 sterren maar één keer voor
    for i, p in enumerate(PERS[23:29]):
        bedrijf, beroep = BEDRIJF[(i + 3) % 8], BEROEP[i]
        if i % 3 == 0:  # premie volksverzekeringen: per jaar, per maand en wat er overblijft
            while True:
                L = heel(r, 26500, 47900, 50)
                pct = D(r.choice(["23.5", "24.8", "25.6", "26.4", "27.5", "28.2"]))
                P = L * pct / 100
                M = rnd(P / 12, 2)
                # de premie per jaar is precies op centen; het bedrag per maand is niet rond en ligt niet op een afrondgrens;
                # beide rekenroutes naar de maand geven hetzelfde bedrag
                if (pct not in procenten and L % 1000 and P == rnd(P, 2) and P / 12 != M and geen_twijfel(P / 12, 2)
                        and rnd(rnd(L / 12, 2) * pct / 100, 2) == M):
                    break
            procenten.add(pct)
            b.reken("uitkering", 2, f"{p.n} betaalt premie volksverzekeringen", [
                deel("a", f"Bereken hoeveel premie {p.n} per jaar betaalt.",
                     [form(F_PCT, FORM_PREMIE),
                      ber(f"{p.n} verdient {ek(L)} per jaar. De premie is {pc(pct)} van dat inkomen. Bereken de premie per jaar.",
                          f"({g(pct)} : 100) × {g(L)} = {m(P)}"),
                      num(P, "Premie per jaar")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(P)}"]),
                deel("b", "Bereken hoeveel premie dat per maand is. Rond af op 2 decimalen.",
                     [ber(f"{p.n} betaalt {ek(P)} premie per jaar. Bereken de premie per maand. Rond af op 2 decimalen.", f"{m(P)} : 12 = {m(M)}"),
                      num(M, "Premie per maand")],
                     ["Een jaar heeft 12 maanden.", f"{m(P)} : 12 = {ek(M)}"]),
                deel("c", f"Hoeveel euro van {p.zijn} inkomen houdt {p.n} per jaar over als deze premie eraf is?",
                     [num(L - P, "Over na de premie")],
                     [f"{m(L)} − {m(P)} = {ek(L - P)}"])],
                tekst=f"{p.n} verdient {ek(L)} per jaar. Stel: de premie volksverzekeringen is {pc(pct)} van het inkomen.")
        elif i % 3 == 1:  # uitkering uit het jaarloon: per jaar en per maand
            while True:
                L = heel(r, 27000, 46000, 10)
                pct = D(r.choice(["65", "70"]))  # bij 75% en 80% geven de twee rekenroutes naar de maand een cent verschil
                U = L * pct / 100
                Mu = rnd(U / 12, 2)
                if (pct not in procenten and L % 500 and U == rnd(U, 2) and U / 12 != Mu and geen_twijfel(U / 12, 2)
                        and rnd(rnd(L / 12, 2) * pct / 100, 2) == Mu):
                    break
            procenten.add(pct)
            if i == 1:
                titel = f"{p.n} raakt {p.zijn} baan kwijt"
                tekst = (f"{p.n} verdiende {ek(L)} per jaar als {beroep}. {p.Hij} raakt {p.zijn} baan kwijt en krijgt een WW-uitkering. "
                         f"Stel: de uitkering is {pc(pct)} van het laatste loon.")
            else:
                titel = f"{p.n} kan niet meer werken"
                tekst = (f"{p.n} verdiende {ek(L)} per jaar als {beroep}. Door een ongeluk is {p.hij} langdurig arbeidsongeschikt. {p.Hij} krijgt een WIA-uitkering. "
                         f"Stel: de uitkering is {pc(pct)} van het laatste loon.")
            b.reken("uitkering", 2, titel, [
                deel("a", f"Bereken de uitkering van {p.n} per jaar.",
                     [form(F_PCT, FORM_UITK),
                      ber(f"{p.n} verdiende {ek(L)} per jaar. De uitkering is {pc(pct)} van dat loon. Bereken de uitkering per jaar.",
                          f"({g(pct)} : 100) × {g(L)} = {m(U)}"),
                      num(U, "Uitkering per jaar")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(U)}"]),
                deel("b", "Bereken de uitkering per maand. Rond af op 2 decimalen.",
                     [ber(f"{p.n} krijgt {ek(U)} uitkering per jaar. Bereken de uitkering per maand. Rond af op 2 decimalen.", f"{m(U)} : 12 = {m(Mu)}"),
                      num(Mu, "Uitkering per maand")],
                     ["Een jaar heeft 12 maanden.", f"{m(U)} : 12 = {ek(Mu)}"])],
                tekst=tekst)
        else:  # premie werknemersverzekeringen uit het maandloon: per maand en per jaar
            while True:
                L = heel(r, 2150, 3650, 20)
                pct = D(r.choice(["4.5", "5.5", "6.5", "7.5", "8.5"]))
                Pm = L * pct / 100
                if pct not in procenten and L % 100 and Pm == rnd(Pm, 2) and Pm != rnd(Pm, 0):
                    break
            procenten.add(pct)
            b.reken("uitkering", 2, f"Wat betaalt de werkgever van {p.n}?", [
                deel("a", f"Bereken hoeveel premie de werkgever per maand voor {p.n} betaalt.",
                     [form(F_PCT, FORM_PREMIE),
                      ber(f"{p.n} verdient {ek(L)} per maand. De werkgever betaalt {pc(pct)} van dat loon aan premie. Bereken de premie per maand.",
                          f"({g(pct)} : 100) × {g(L)} = {m(Pm)}"),
                      num(Pm, "Premie per maand")],
                     ["(percentage : 100) × totaal", f"({g(pct)} : 100) × {g(L)} = {ek(Pm)}"]),
                deel("b", "Bereken hoeveel premie dat per jaar is.",
                     [ber(f"De werkgever betaalt voor {p.n} {ek(Pm)} premie per maand. Bereken de premie per jaar.", f"12 × {m(Pm)} = {m(12 * Pm)}"),
                      num(12 * Pm, "Premie per jaar")],
                     ["Een jaar heeft 12 maanden.", f"12 × {m(Pm)} = {ek(12 * Pm)}"])],
                tekst=f"{p.n} werkt in loondienst bij {bedrijf} en verdient {ek(L)} per maand. "
                      f"Stel: de werkgever betaalt {pc(pct)} van het loon aan premie voor de werknemersverzekeringen.")


# ------------------------------------------------------------------ premies en uitkeringen berekenen: 3 sterren (twee stappen)
def uitk3(b):
    r = random.Random(533)
    ps = PERS[29:36]

    # soort 1: de uitkering, het verschil met het loon en het totaal dat iemand mist
    p = ps[0]
    while True:
        L = heel(r, 2300, 3900, 20)
        pct = D(r.choice(["70", "75"]))
        U = L * pct / 100
        if L % 100 and U == rnd(U, 0):
            break
    N = r.randrange(4, 9)
    V = L - U
    b.reken("uitkering", 3, f"{p.n} heeft minder inkomen", [
        deel("a", "Bereken de uitkering per maand.",
             [ber(f"{p.n} verdiende {ek(L)} per maand. De uitkering is {pc(pct)} van dat loon. Bereken de uitkering per maand.",
                  f"({g(pct)} : 100) × {g(L)} = {m(U)}"),
              num(U, "Uitkering per maand")],
             [f"({g(pct)} : 100) × {g(L)} = {ek(U)}"]),
        deel("b", f"Hoeveel euro krijgt {p.n} per maand minder dan toen {p.hij} werkte?", [num(V, "Per maand minder")],
             [f"{m(L)} − {m(U)} = {ek(V)}"]),
        deel("c", f"{p.n} is {N} maanden werkloos. Hoeveel euro inkomen mist {p.hij} in die tijd in totaal?",
             [ber(f"{p.n} krijgt {N} maanden lang elke maand {ek(V)} minder dan {p.zijn} loon. Bereken hoeveel euro dat in totaal is.",
                  f"{N} × {m(V)} = {m(N * V)}"),
              num(N * V, "In totaal minder")],
             [f"{N} × {m(V)} = {ek(N * V)}"])],
        tekst=f"{p.n} verdiende {ek(L)} per maand als {BEROEP[6]}. {p.Hij} wordt ontslagen. Stel: de WW-uitkering is {pc(pct)} van het laatste loon.")

    # soort 2: twee periodes met een ander percentage
    p = ps[1]
    while True:
        L = heel(r, 2400, 3800, 20)
        if L % 100:
            break
    p1, p2 = [D(x) for x in r.choice([("75", "70"), ("80", "70"), ("75", "65")])]
    N = r.randrange(5, 10)
    U1, U2 = L * p1 / 100, L * p2 / 100
    assert U1 == rnd(U1, 0) and U2 == rnd(U2, 0)
    T = 2 * U1 + (N - 2) * U2
    b.reken("uitkering", 3, "Eerst meer, daarna minder", [
        deel("a", "Bereken de uitkering per maand in de eerste 2 maanden.",
             [ber(f"{p.n} verdiende {ek(L)} per maand. De eerste 2 maanden is de uitkering {pc(p1)} van dat loon. Bereken de uitkering per maand.",
                  f"({g(p1)} : 100) × {g(L)} = {m(U1)}"),
              num(U1, "Per maand, eerste 2 maanden")],
             [f"({g(p1)} : 100) × {g(L)} = {ek(U1)}"]),
        deel("b", "Bereken de uitkering per maand na de eerste 2 maanden.",
             [ber(f"{p.n} verdiende {ek(L)} per maand. Na de eerste 2 maanden is de uitkering {pc(p2)} van dat loon. Bereken de uitkering per maand.",
                  f"({g(p2)} : 100) × {g(L)} = {m(U2)}"),
              num(U2, "Per maand, daarna")],
             [f"({g(p2)} : 100) × {g(L)} = {ek(U2)}"]),
        deel("c", f"Bereken hoeveel uitkering {p.n} in de {N} maanden in totaal krijgt.",
             [ber(f"{p.n} krijgt 2 maanden {ek(U1)} per maand en daarna {N - 2} maanden {ek(U2)} per maand. Bereken hoeveel uitkering dat in totaal is.",
                  f"2 × {m(U1)} + {N - 2} × {m(U2)} = {m(T)}"),
              num(T, "Uitkering in totaal")],
             [f"Eerste 2 maanden: 2 × {m(U1)} = {ek(2 * U1)}", f"Daarna {N - 2} maanden: {N - 2} × {m(U2)} = {ek((N - 2) * U2)}",
              f"Samen: {m(2 * U1)} + {m((N - 2) * U2)} = {ek(T)}"])],
        tekst=f"{p.n} verdiende {ek(L)} per maand. {p.Hij} wordt werkloos. Stel: de eerste 2 maanden is de uitkering {pc(p1)} van het laatste loon. "
              f"Daarna is de uitkering {pc(p2)} van het laatste loon. {p.n} is {N} maanden werkloos.")

    # soort 3: het loon telt mee tot een grens, daarna de daling in procenten
    p = ps[2]
    while True:
        G = heel(r, 4200, 4800, 100)
        L = G + heel(r, 300, 1500, 50)
        pct = D(r.choice(["70", "75"]))
        U = G * pct / 100
        daling = (L - U) / L * 100
        if geen_twijfel(daling):
            break
    Pd = rnd(daling, 1)
    b.reken("uitkering", 3, f"De WIA-uitkering van {p.n}", [
        deel("a", "Bereken de uitkering per maand.",
             [ber(f"{p.n} verdiende {ek(L)} per maand. De uitkering is {pc(pct)} van het loon. Het loon telt mee tot hooguit {ek(G)} per maand. "
                  "Wat iemand meer verdiende, telt niet mee. Bereken de uitkering per maand.",
                  f"({g(pct)} : 100) × {g(G)} = {m(U)}"),
              num(U, "Uitkering per maand")],
             [f"Het loon van {p.n} is hoger dan {ek(G)}. Je rekent dus met {ek(G)}.", f"({g(pct)} : 100) × {g(G)} = {ek(U)}"]),
        deel("b", f"Met hoeveel procent daalt het inkomen van {p.n}? Rond af op 1 decimaal.",
             [ber(f"Het inkomen van {p.n} gaat van {ek(L)} naar {ek(U)} per maand. Bereken met hoeveel procent het inkomen daalt. Rond af op 1 decimaal.",
                  f"({m(U)} − {m(L)}) : {m(L)} × 100 = −{g(Pd, 1)} (ook goed: ({m(L)} − {m(U)}) : {m(L)} × 100 = {g(Pd, 1)})"),
              num(Pd, "Daling van het inkomen", eenh="%", tol=0.05, abs_=True)],
             ["(nieuw − oud) : oud × 100", f"({m(U)} − {m(L)}) : {m(L)} × 100 = −{pc(Pd, 1)}", f"Het inkomen daalt met {pc(Pd, 1)}."])],
        tekst=f"{p.n} verdiende {ek(L)} per maand. Door een ongeluk is {p.hij} langdurig arbeidsongeschikt. {p.Hij} krijgt een WIA-uitkering. "
              f"Stel: de uitkering is {pc(pct)} van het laatste loon. Het loon telt daarbij mee tot hooguit {ek(G)} per maand. "
              "Wat iemand meer verdiende, telt niet mee.")

    # soort 4: premie tot de premiegrens, daarna het deel van het hele inkomen
    p = ps[3]
    while True:
        G = heel(r, 36000, 42000, 1000)
        L = G + heel(r, 6000, 30000, 1000)
        pct = D(r.choice(["26", "27", "27.5", "28"]))
        P = G * pct / 100
        if geen_twijfel(P / L * 100):
            break
    Q = rnd(P / L * 100, 1)
    grens = (f"Stel: je betaalt {pc(pct)} premie volksverzekeringen over je inkomen tot {ek(G)} per jaar. Dat bedrag heet de premiegrens. "
             "Over het inkomen boven de premiegrens betaal je geen premie.")
    b.reken("uitkering", 3, f"{p.n} en de premiegrens", [
        deel("a", f"Bereken hoeveel premie {p.n} per jaar betaalt.",
             [ber(f"De premie is {pc(pct)} van het inkomen tot {ek(G)} per jaar. Over het inkomen daarboven betaal je geen premie. {p.n} verdient {ek(L)} per jaar. Bereken de premie per jaar.",
                  f"({g(pct)} : 100) × {g(G)} = {m(P)}"),
              num(P, "Premie per jaar")],
             [f"{p.n} verdient meer dan de premiegrens. {p.Hij} betaalt alleen premie over {ek(G)}.", f"({g(pct)} : 100) × {g(G)} = {ek(P)}"]),
        deel("b", f"Hoeveel procent van {p.zijn} hele inkomen betaalt {p.n} aan premie? Rond af op 1 decimaal.",
             [ber(f"{p.n} verdient {ek(L)} per jaar en betaalt {ek(P)} premie. Bereken hoeveel procent van het inkomen dat is. Rond af op 1 decimaal.",
                  f"({m(P)} : {g(L)}) × 100 = {g(Q, 1)}"),
              num(Q, "Deel van het inkomen", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", f"({m(P)} : {g(L)}) × 100 = {pc(Q, 1)}",
              f"Dat is minder dan {pc(pct)}. Over het inkomen boven de premiegrens betaalt {p.n} geen premie."])],
        tekst=f"{grens} {p.n} verdient {ek(L)} per jaar.")

    # soort 5: twee mensen, één onder en één boven de premiegrens
    a, c = ps[4], ps[5]
    while True:
        G = heel(r, 36000, 42000, 1000)
        pct = D(r.choice(["26", "27", "27.5", "28"]))
        La = G - heel(r, 4000, 12000, 500)
        Lc = G + heel(r, 8000, 40000, 1000)
        Pa, Pc = La * pct / 100, G * pct / 100
        if Pa == rnd(Pa, 2) and geen_twijfel(Pc / Lc * 100):
            break
    Qc = rnd(Pc / Lc * 100, 1)
    grens = (f"Stel: je betaalt {pc(pct)} premie volksverzekeringen over je inkomen tot {ek(G)} per jaar. Dat bedrag heet de premiegrens. "
             "Over het inkomen boven de premiegrens betaal je geen premie.")
    b.reken("uitkering", 3, f"{a.n} en {c.n} betalen premie", [
        deel("a", f"Bereken hoeveel premie {a.n} per jaar betaalt.",
             [ber(f"De premie is {pc(pct)} van het inkomen tot {ek(G)} per jaar. {a.n} verdient {ek(La)} per jaar. Bereken de premie per jaar.",
                  f"({g(pct)} : 100) × {g(La)} = {m(Pa)}"),
              num(Pa, f"Premie van {a.n}")],
             [f"{a.n} verdient minder dan de premiegrens. {a.Hij} betaalt premie over {a.zijn} hele inkomen.", f"({g(pct)} : 100) × {g(La)} = {ek(Pa)}"]),
        deel("b", f"Bereken hoeveel premie {c.n} per jaar betaalt.",
             [ber(f"De premie is {pc(pct)} van het inkomen tot {ek(G)} per jaar. Over het inkomen daarboven betaal je geen premie. {c.n} verdient {ek(Lc)} per jaar. Bereken de premie per jaar.",
                  f"({g(pct)} : 100) × {g(G)} = {m(Pc)}"),
              num(Pc, f"Premie van {c.n}")],
             [f"{c.n} verdient meer dan de premiegrens. {c.Hij} betaalt alleen premie over {ek(G)}.", f"({g(pct)} : 100) × {g(G)} = {ek(Pc)}"]),
        deel("c", f"Hoeveel euro premie betaalt {c.n} per jaar meer dan {a.n}?", [num(Pc - Pa, "Verschil in premie")],
             [f"{m(Pc)} − {m(Pa)} = {ek(Pc - Pa)}"]),
        deel("d", "Wie betaalt het grootste deel van het eigen inkomen aan premie?",
             [keuze("Het grootste deel van het eigen inkomen betaalt", [a.n, c.n], 0)],
             [f"{a.n} betaalt over {a.zijn} hele inkomen {pc(pct)} premie.",
              f"{c.n} betaalt over een deel van {c.zijn} inkomen geen premie. Van {c.zijn} hele inkomen is de premie ({m(Pc)} : {g(Lc)}) × 100 = {pc(Qc, 1)}.",
              f"Dat is minder dan {pc(pct)}. {a.n} betaalt dus het grootste deel."])],
        tekst=f"{grens} {a.n} verdient {ek(La)} per jaar. {c.n} verdient {ek(Lc)} per jaar.")

    # soort 6: terugrekenen van de premie naar het loon
    p = ps[6]
    while True:
        L = heel(r, 27600, 46800, 1200)
        pct = D(r.choice(["5", "6", "7.5", "8"]))
        P = L * pct / 100
        if L % 6000 and P == rnd(P, 0):
            break
    een = P / pct
    b.reken("uitkering", 3, f"Hoeveel verdient {p.n}?", [
        deel("a", f"Bereken het loon van {p.n} per jaar.",
             [ber(f"De werkgever betaalt voor {p.n} {ek(P)} premie per jaar. Dat is {pc(pct)} van het loon. Bereken het loon per jaar.",
                  f"({m(P)} : {g(pct)}) × 100 = {m(L)}"),
              num(L, "Loon per jaar")],
             [f"{pc(pct)} van het loon is {ek(P)}.", f"1% van het loon: {m(P)} : {g(pct)} = {ek(een)}", f"100% van het loon: {m(een)} × 100 = {ek(L)}"]),
        deel("b", f"Bereken het loon van {p.n} per maand.",
             [ber(f"{p.n} verdient {ek(L)} per jaar. Bereken het loon per maand.", f"{m(L)} : 12 = {m(L / 12)}"),
              num(L / 12, "Loon per maand")],
             ["Een jaar heeft 12 maanden.", f"{m(L)} : 12 = {ek(L / 12)}"])],
        tekst=f"{p.n} werkt in loondienst bij {BEDRIJF[7]}. De werkgever betaalt voor {p.hem} de premie voor de werknemersverzekeringen. "
              f"Stel: die premie is {pc(pct)} van het loon. De werkgever betaalt voor {p.n} {ek(P)} premie per jaar.")


# ------------------------------------------------------------------ premies en uitkeringen: het begrip (de getallen rekent het script uit)
def uitk_begrip(b):
    ps = PERS[36:40]

    # 1 ster
    b.mc("uitkering", 1, "Wat is een premie?", "Een bedrag dat je betaalt voor een verzekering",
         ["Een bedrag dat je krijgt als je werkloos bent", "Een bedrag dat je krijgt bij een laag inkomen", "Een bedrag dat je betaalt voor een vergunning"],
         "Voor een verzekering betaal je premie. Het geld dat je krijgt als je bijvoorbeeld werkloos bent, heet een uitkering.")
    L, pct = D(30000), D(10)
    P = L * pct / 100
    b.gf("uitkering", 1, [("Een uitkering van 70% van het loon is lager dan dat loon.", True),
                          ("Van een bedrag per jaar naar een bedrag per maand: je deelt door 12.", True),
                          (f"Een premie van {pc(pct)} van {ek(L)} is {ek(P / 10)}.", False),
                          ("Stel: de premie is 20% van het loon. Wie een hoger loon heeft, betaalt dan meer euro's premie.", True)],
         [f"({g(pct)} : 100) × {g(L)} = {ek(P)}, niet {ek(P / 10)}.", "Een percentage van een hoger loon is een hoger bedrag."])

    # 2 sterren
    a, c = ps[0], ps[1]
    b.mc("uitkering", 2, f"{a.n} en {c.n} krijgen allebei een uitkering van 70% van hun laatste loon. {a.n} verdiende meer dan {c.n}. Wat klopt?",
         f"{a.n} krijgt een hogere uitkering dan {c.n}",
         [f"{c.n} krijgt een hogere uitkering dan {a.n}", "Zij krijgen allebei precies dezelfde uitkering", "Zij krijgen allebei meer dan hun laatste loon"],
         "70% van een hoger loon is een hoger bedrag. Wie meer verdiende, krijgt dus een hogere uitkering.")
    Pj = D(9000)
    L1, p1 = D(3000), D(70)
    L2, p2 = D(40000), D(25)
    b.gf("uitkering", 2, [("Stel: de uitkering is 75% van het loon. Dan krijg je 25% minder dan je loon.", True),
                          (f"{ek(Pj)} premie per jaar is {ek(Pj / 10)} premie per maand.", False),
                          (f"Een uitkering van {pc(p1)} van {ek(L1)} is {ek(L1 * p1 / 100)}.", True),
                          (f"Een premie van {pc(p2)} van {ek(L2)} is {ek(L2 * p2 / 1000)}.", False)],
         [f"{m(Pj)} : 12 = {ek(Pj / 12)} per maand.", f"({g(p1)} : 100) × {g(L1)} = {ek(L1 * p1 / 100)}.", f"({g(p2)} : 100) × {g(L2)} = {ek(L2 * p2 / 100)}."])

    # 3 sterren
    a, c = ps[2], ps[3]
    G, pct = D(40000), D(25)
    P = G * pct / 100
    b.mc("uitkering", 3, f"Stel: je betaalt {pc(pct)} premie over je inkomen tot {ek(G)} per jaar. Over het inkomen daarboven betaal je geen premie. "
                         f"{a.n} verdient {ek(G)} per jaar. {c.n} verdient {ek(2 * G)} per jaar. Wat klopt?",
         f"Zij betalen allebei {ek(P)} premie per jaar",
         [f"{c.n} betaalt {ek(2 * P)} premie en {a.n} {ek(P)}", f"{c.n} betaalt geen premie, want {c.hij} verdient te veel", f"{a.n} betaalt geen premie, {c.n} betaalt {ek(P)}"],
         f"Allebei betalen zij premie over {ek(G)}. Dat is ({g(pct)} : 100) × {g(G)} = {ek(P)}. Over het inkomen boven de grens betaalt {c.n} geen premie.")
    L3, p3 = D(2400), D(70)
    U3 = L3 * p3 / 100
    U4, p4 = D(1500), D(75)
    U5, p5 = D(2450), D(70)
    fout5 = U5 * (100 + (100 - p5)) / 100  # veelgemaakte fout: 30% bij de uitkering optellen
    b.gf("uitkering", 3, [(f"Stel: een uitkering is {pc(p3)} van het loon. Bij een loon van {ek(L3)} per maand krijg je dan {ek(U3)} per maand minder.", False),
                          (f"Een uitkering van {ek(U4)} is {pc(p4)} van het loon. Het loon was dan {ek(U4 / p4 * 100)}.", True),
                          (f"Een uitkering van {ek(U5)} is {pc(p5)} van het loon. Het loon was dan {ek(fout5)}.", False),
                          ("Stel: de uitkering is 70% van het loon. Wie twee keer zoveel verdiende, krijgt dan ook een twee keer zo hoge uitkering.", True)],
         [f"({g(p3)} : 100) × {g(L3)} = {ek(U3)}. Dat is de uitkering. Je krijgt {m(L3)} − {m(U3)} = {ek(L3 - U3)} minder.",
          f"Terugrekenen: ({m(U4)} : {g(p4)}) × 100 = {ek(U4 / p4 * 100)}.",
          f"({m(U5)} : {g(p5)}) × 100 = {ek(U5 / p5 * 100)}, niet {ek(fout5)}.",
          "70% van een twee keer zo hoog loon is ook een twee keer zo hoog bedrag."])
