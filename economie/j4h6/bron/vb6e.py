# Vragenbank H6, aanvulling (12 dec 2026): onderwerp aangifte (nieuw) en meer vragen bij nivel.
# Bron: 6.1 (dia 10 en 11: loonheffing als voorheffing, aangifte, aanslag, naheffing, hele euro's), de dia's van 6.3 (dia 10-20:
# maatregelen die nivelleren of denivelleren). Alleen de maatregelen die in de dia's staan.
# De vragen van nivel komen achter de bestaande vragen (vb6d), zodat de bestaande id's niet verschuiven.
from decimal import Decimal as D
from vragenbank import ek, g

TERUG = ["Geld terug", "Bijbetalen"]
NIVEL = ["Nivellerend", "Denivellerend"]


def vul(b):
    aangifte(b)
    nivel(b)


# ------------------------------------------------------------------ aangifte, aanslag en voorheffing
def aangifte(b):
    o = "aangifte"
    # 1 ster
    b.mc(o, 1, "Hoe vaak doe je aangifte inkomstenbelasting?", "Eén keer per jaar",
         ["Elke maand", "Elke week", "Alleen als je verhuist"],
         "Je doet één keer per jaar aangifte bij de Belastingdienst. Grotendeels staat die al ingevuld en jij controleert.")
    b.mc(o, 1, "Wie houdt elke maand de loonheffing in op je loon?", "Je werkgever",
         ["De Belastingdienst", "Je bank", "De gemeente"],
         "Je baas regelt de loonheffing voor je. Elke maand houdt hij een deel van je loon in.")
    b.mc(o, 1, "Wat is een aanslag van de Belastingdienst?", "De uitkomst na je aangifte: geld terug of bijbetalen",
         ["Het formulier waarmee je aangifte doet bij de fiscus", "De belasting die je werkgever elke maand inhoudt", "Een korting op de loonheffing van je werkgever"],
         "Na je aangifte krijg je een aanslag. Daarop staat of je geld terugkrijgt of moet bijbetalen.")
    b.gf(o, 1, [("De loonheffing houdt je werkgever in.", True),
                ("Je doet elke maand aangifte inkomstenbelasting.", False),
                ("Na de aangifte krijg je een aanslag van de Belastingdienst.", True),
                ("De Belastingdienst heet ook wel de fiscus.", True),
                ("De aangifte doet je werkgever voor je.", False)],
         ["Je baas regelt de loonheffing: hij houdt die elke maand in.", "Je doet één keer per jaar aangifte.",
          "Na de aangifte volgt de aanslag: geld terug of bijbetalen.", "De fiscus is de Belastingdienst.",
          "De aangifte doe je zelf. Je controleert wat al is ingevuld."])
    b.indeel(o, 1, "Loonheffing of aangifte?", "Kies bij elke zin: hoort dit bij de loonheffing of bij de aangifte en de aanslag?",
             ["Loonheffing", "Aangifte of aanslag"], [
                 ("Je werkgever houdt dit elke maand in.", 0),
                 ("Je doet dit één keer per jaar bij de Belastingdienst.", 1),
                 ("Je betaalt dit vooruit.", 0),
                 ("Daarna krijg je geld terug of moet je bijbetalen.", 1),
                 ("Je baas regelt dit automatisch voor je.", 0),
                 ("Je controleert wat al is ingevuld.", 1)],
             ["Loonheffing: je baas houdt die elke maand in. Je betaalt vooruit.", "Aangifte en aanslag: één keer per jaar. Je controleert de aangifte. Daarna volgt de aanslag."])
    # 2 sterren
    b.mc(o, 2, "De loonheffing is een voorheffing. Wat betekent dat?", "Je betaalt elke maand vooruit, voordat de aanslag komt",
         ["Je betaalt alles in één keer na afloop van het jaar", "Je betaalt alleen belasting over je vakantiegeld", "Je werkgever betaalt de belasting uit zijn eigen zak"],
         "Een voorheffing is belasting die je vooraf betaalt: je baas houdt elke maand loonheffing in. Aan het einde van het jaar volgt de aanslag.")
    b.mc(o, 2, "Over het hele jaar is er meer loonheffing ingehouden dan je verschuldigd bent. Wat gebeurt er na je aangifte?",
         "Je krijgt geld terug van de Belastingdienst",
         ["Je moet bijbetalen aan de Belastingdienst", "Je krijgt een boete van de Belastingdienst", "Er verandert niets"],
         "Is er te veel ingehouden? Dan staat op de aanslag dat je geld terugkrijgt.")
    b.mc(o, 2, "In welke richting rondt de Belastingdienst af, in je eigen voordeel?", "Inkomsten naar beneden, aftrekposten naar boven",
         ["Inkomsten naar boven, aftrekposten naar boven", "Inkomsten naar boven, aftrekposten naar beneden", "Inkomsten naar beneden, aftrekposten naar beneden"],
         "De Belastingdienst rekent in hele euro's. Lagere inkomsten en hogere aftrekposten geven een lager belastbaar inkomen, in jouw voordeel.")
    b.gf(o, 2, [("Loonheffing en inkomstenbelasting zijn vaak ongeveer hetzelfde bedrag als je één bron van inkomsten hebt.", True),
                ("Een voorheffing betaal je pas na de aanslag.", False),
                ("De Belastingdienst rekent in hele euro's.", True),
                ("Op de aanslag kan staan dat je moet bijbetalen.", True),
                ("De loonheffing doe je zelf aan het einde van het jaar.", False)],
         ["Heb je één bron van inkomsten? Dan is de loonheffing vaak ongeveer gelijk aan de inkomstenbelasting.", "Een voorheffing betaal je vooraf, elke maand.",
          "De Belastingdienst rekent in hele euro's.", "Is er te weinig ingehouden? Dan moet je bijbetalen.", "De loonheffing regelt je werkgever. De aangifte doe je zelf."])
    b.indeel(o, 2, "Geld terug of bijbetalen?", "Kies bij elke situatie wat er na de aangifte gebeurt.", TERUG, [
        ("Er is meer loonheffing ingehouden dan je verschuldigd bent.", 0),
        ("Er is te weinig loonheffing ingehouden.", 1),
        ("De aanslag is lager dan wat je vooruit hebt betaald.", 0),
        ("De aanslag is hoger dan wat je vooruit hebt betaald.", 1),
        ("Je hebt vooruit meer betaald dan nodig was.", 0),
        ("Je hebt vooruit minder betaald dan nodig was.", 1)],
        ["Meer vooruit betaald dan nodig: geld terug.", "Minder vooruit betaald dan nodig: bijbetalen."])
    # 3 sterren
    b.uitleg(o, 3, "Loonheffing en aanslag", "Leg uit wat het verschil is tussen de loonheffing en de aanslag. Schrijf ook wie wat regelt.",
             "Verschil tussen loonheffing en aanslag",
             "De loonheffing is een voorheffing. De werkgever houdt die elke maand automatisch in, dus je betaalt vooruit. Na het jaar doet Bram zelf aangifte. Daarna krijgt hij een aanslag van de Belastingdienst. Daarop staat of hij geld terugkrijgt of moet bijbetalen.",
             ["loonheffing: elke maand vooruit betaald (voorheffing) en geregeld door de werkgever", "aangifte: Bram doet die zelf, één keer per jaar",
              "aanslag: de uitkomst van de Belastingdienst, geld terug of bijbetalen"],
             tekst="Bram werkt het hele jaar bij één werkgever. Zijn werkgever houdt elke maand loonheffing in. Aan het einde van het jaar doet Bram aangifte.")
    I = D("30100.40")
    A = D("1250.60")
    I2, A2 = I.to_integral_value(rounding="ROUND_FLOOR"), A.to_integral_value(rounding="ROUND_CEILING")
    assert (I2, A2) == (D(30100), D(1251))
    b.mc(o, 3, "Een inkomen is %s en een aftrekpost is %s. De Belastingdienst rekent in hele euro's en rondt in je eigen voordeel af. Met welke bedragen rekent zij?"
         % ("€" + g(I, 2), "€" + g(A, 2)),
         "Inkomen %s en aftrekpost %s" % (ek(I2), ek(A2)),
         ["Inkomen %s en aftrekpost %s" % (ek(I2 + 1), ek(A2 - 1)), "Inkomen %s en aftrekpost %s" % (ek(I2 + 1), ek(A2)), "Inkomen %s en aftrekpost %s" % (ek(I2), ek(A2 - 1))],
         "Inkomsten rond je naar beneden af (%s) en aftrekposten naar boven (%s). Dan is je belastbaar inkomen zo laag mogelijk." % (ek(I2), ek(A2)))
    b.mc(o, 3, "Esra heeft het hele jaar loonheffing betaald. Haar aanslag blijkt lager te zijn dan de loonheffing die zij al betaald heeft. Wat klopt?",
         "Esra heeft vooruit te veel betaald en krijgt geld terug",
         ["Esra heeft vooruit te weinig betaald en krijgt geld terug", "Esra heeft vooruit te veel betaald en moet bijbetalen", "Esra heeft vooruit te weinig betaald en moet bijbetalen"],
         "De aanslag is lager dan wat zij vooruit betaalde, dus zij betaalde te veel. Het verschil krijgt zij terug.")
    b.gf(o, 3, [("De loonheffing is een voorheffing en de aanslag komt daarna.", True),
                ("Na de aangifte kun je niet meer bijbetalen, alleen geld terugkrijgen.", False),
                ("Heeft een werknemer één bron van inkomsten, dan klopt de loonheffing vaak ongeveer met de aanslag.", True),
                ("De Belastingdienst rondt in je eigen voordeel af: aftrekposten naar beneden.", False)],
         ["Eerst betaal je vooruit. Daarna volgt de aanslag.", "Op de aanslag kan ook staan dat je moet bijbetalen.",
          "Met één bron van inkomsten is de loonheffing vaak ongeveer gelijk aan de belasting.", "Aftrekposten ga je naar boven afronden. Dat is in je voordeel."])
    b.indeel(o, 3, "Loonheffing, aangifte of aanslag?", "Kies bij elke zin waar het over gaat.", ["Loonheffing", "Aangifte", "Aanslag"], [
        ("Je werkgever houdt elke maand een deel van je loon in.", 0),
        ("Je controleert wat de Belastingdienst al heeft ingevuld.", 1),
        ("De Belastingdienst laat weten dat je moet bijbetalen.", 2),
        ("Je betaalt hiermee belasting vooruit.", 0),
        ("Je doet dit één keer per jaar bij de fiscus.", 1),
        ("Hierop staat dat je geld terugkrijgt.", 2)],
        ["Loonheffing: de voorheffing die je werkgever inhoudt.", "Aangifte: één keer per jaar, jij controleert.", "Aanslag: de uitkomst, geld terug of bijbetalen."])


# ------------------------------------------------------------------ nivellerende en denivellerende maatregelen (6.3 dia 12-20), achter de bestaande vragen
def nivel(b):
    o = "nivel"
    # 1 ster
    b.mc(o, 1, "De overheid investeert in onderwijs en training voor mensen met een laag inkomen. Wat past hierbij?",
         "Nivellerend: zij kunnen meer gaan verdienen",
         ["Denivellerend: zij kunnen meer gaan verdienen", "Nivellerend: zij gaan minder verdienen", "Denivellerend: zij gaan minder verdienen"],
         "Met onderwijs en training krijgen mensen met een laag inkomen betere kansen op werk en kunnen zij meer verdienen. De verschillen worden kleiner.")
    b.mc(o, 1, "Welke maatregel werkt nivellerend?", "Gelijke kansen op de arbeidsmarkt bevorderen",
         ["De toegang tot onderwijs beperken", "De belasting voor hoge inkomens verlagen", "Toeslagen afschaffen"],
         "Bij gelijke kansen krijgen mensen met een laag inkomen betere kansen op werk. De verschillen worden kleiner.")
    b.gf(o, 1, [("Kinderbijslag uitbreiden werkt nivellerend.", True),
                ("Minder toegang tot onderwijs voor lage inkomens werkt nivellerend.", False),
                ("Discriminatie op de arbeidsmarkt bestrijden werkt nivellerend.", True),
                ("De belasting voor hoge inkomens verlagen werkt nivellerend.", False)],
         ["Kinderbijslag is een sociale voorziening. Uitbreiden helpt mensen met een lager inkomen.", "Dan krijgen mensen met een laag inkomen minder kansen. Dat is denivellerend.",
          "Gelijke kansen maken de verschillen kleiner.", "Dan houden hoge inkomens meer over. De verschillen worden groter."])
    b.indeel(o, 1, "Welke maatregel is dit?", "Kies bij elke maatregel: nivellerend of denivellerend.", NIVEL, [
        ("De overheid investeert in onderwijs en training.", 0),
        ("De overheid beperkt de toegang tot onderwijs.", 1),
        ("De overheid bestrijdt discriminatie op de arbeidsmarkt.", 0),
        ("De overheid breidt de kinderbijslag uit.", 0),
        ("De overheid verlaagt de toeslagen.", 1),
        ("De overheid laat flexibele contracten toe zonder genoeg bescherming.", 1)],
        ["Nivellerend: mensen met een laag inkomen krijgen meer kansen of meer steun.", "Denivellerend: mensen met een laag inkomen krijgen minder kansen of minder steun."])
    # 2 sterren
    b.mc(o, 2, "De overheid beperkt de toegang tot onderwijs en training, vooral voor mensen met een laag inkomen. Waarom is dit denivellerend?",
         "Zij hebben minder kans op een hoger inkomen, dus de verschillen worden groter",
         ["Zij krijgen juist meer kans op een hoger inkomen, dus de verschillen worden groter", "Zij hebben minder kans op een hoger inkomen, dus de verschillen worden kleiner",
          "Zij betalen minder belasting, dus de verschillen worden kleiner"],
         "Onderwijs en training helpen om meer te verdienen, dus bij minder toegang worden de verschillen groter.")
    b.mc(o, 2, "De overheid laat flexibele contracten toe zonder genoeg bescherming voor werknemers. Waarom werkt dit denivellerend?",
         "Mensen met een vast contract zijn beter beschermd en verdienen vaak meer",
         ["Alle werknemers krijgen daardoor automatisch een hoger loon", "Mensen met een flexibel contract verdienen daardoor meer dan anderen", "Het minimumloon gaat daardoor omhoog voor alle werknemers"],
         "Mensen met een vast contract zijn beter beschermd en verdienen vaak meer dan mensen met een flexibel contract. De verschillen worden groter.")
    b.gf(o, 2, [("Verminderen van sociale voorzieningen maakt de verschillen groter, omdat lage inkomens daar meer van afhankelijk zijn.", True),
                ("Investeren in onderwijs en training geeft mensen met een laag inkomen betere kansen op werk.", True),
                ("Een vast contract geeft meestal minder bescherming dan een flexibel contract.", False),
                ("Gelijke kansen bevorderen werkt denivellerend.", False)],
         ["Uitkeringen, subsidies en toeslagen helpen vooral lage inkomens. Zonder die steun worden de verschillen groter.", "Zo kunnen zij meer gaan verdienen.",
          "Een vast contract geeft juist meer bescherming.", "Gelijke kansen maken de verschillen kleiner. Dat is nivellerend."])
    b.indeel(o, 2, "Nivellerend of denivellerend?", "Kies bij elke maatregel: nivellerend of denivellerend.", NIVEL, [
        ("De overheid maakt het makkelijker voor mensen met een laag inkomen om een opleiding te volgen.", 0),
        ("De overheid schaft toeslagen af. Mensen met een laag inkomen merken dat het meest.", 1),
        ("De overheid verbetert de toegang tot onderwijs voor iedereen.", 0),
        ("De overheid verlaagt het belastingtarief voor de hoge inkomens.", 1),
        ("De overheid breidt de huurtoeslag en de zorgtoeslag uit.", 0)],
        ["Meer kansen of meer steun voor lage inkomens: nivellerend.", "Minder steun voor lage inkomens of meer voordeel voor hoge inkomens: denivellerend."])
    # 3 sterren
    b.uitleg(o, 3, "Minder toegang tot onderwijs", "Werkt deze maatregel nivellerend of denivellerend? Leg uit waarom.", "Nivellerend of denivellerend, met uitleg",
             "Denivellerend. Onderwijs en training helpen om meer te verdienen. Als mensen met een laag inkomen daar minder toegang toe hebben, kunnen zij minder gaan verdienen. De verschillen worden groter.",
             ["denivellerend", "onderwijs en training zijn middelen om meer te verdienen, dus de lage inkomens kunnen minder verdienen en de verschillen worden groter"],
             tekst="De overheid beperkt de toegang tot onderwijs en training, vooral voor mensen met een laag inkomen.")
    b.uitleg(o, 3, "Twee maatregelen", "Leg van allebei de maatregelen uit waarom ze nivellerend werken.", "Twee maatregelen, nivellerend",
             "Met huurtoeslag krijgen mensen met een laag inkomen extra geld. Hun levensstandaard gaat omhoog. Door discriminatie te bestrijden krijgen mensen meer gelijke kansen op werk. Zij kunnen meer verdienen. In beide gevallen worden de verschillen kleiner.",
             ["huurtoeslag: mensen met een laag inkomen krijgen extra steun (hun levensstandaard gaat omhoog)", "discriminatie bestrijden: meer gelijke kansen op werk, dus meer verdienen"],
             tekst="De overheid breidt de huurtoeslag uit en bestrijdt discriminatie op de arbeidsmarkt.")
    b.mc(o, 3, "Een kabinet verlaagt de belasting voor hoge inkomens en schaft toeslagen af. Wat is het gevolg?",
         "De verschillen worden groter: denivellerend",
         ["De verschillen worden kleiner: nivellerend", "De verschillen blijven precies gelijk", "Alleen de hoge inkomens worden lager: nivellerend"],
         "Hoge inkomens houden meer over en lage inkomens krijgen minder steun. De verschillen worden groter: denivellerend.")
    b.gf(o, 3, [("Een maatregel die vooral de lage inkomens helpt, werkt nivellerend.", True),
                ("Beperken van onderwijs voor lage inkomens en flexibele contracten zonder bescherming werken allebei nivellerend.", False),
                ("Verlaagt de overheid de belasting voor hoge inkomens, dan profiteren die inkomens meer dan lage inkomens. Dat werkt denivellerend.", True),
                ("Kinderbijslag, huurtoeslag en zorgtoeslag afschaffen werkt nivellerend.", False)],
         ["Lage inkomens gaan er meer op vooruit: de verschillen worden kleiner.", "Beide maatregelen maken de verschillen groter. Zij werken denivellerend.",
          "Hoge inkomens houden meer over dan lage inkomens. De verschillen worden groter.", "Afschaffen maakt de verschillen groter: denivellerend."])
    b.indeel(o, 3, "Lees goed: welke maatregel?", "De overheid verandert iets. Kies bij elke situatie of de maatregel nivellerend of denivellerend werkt.", NIVEL, [
        ("Mensen met een laag inkomen krijgen betere kansen op een goede baan.", 0),
        ("Mensen met een laag inkomen krijgen minder kansen om een opleiding te volgen.", 1),
        ("Hoge inkomens betalen een lager percentage belasting.", 1),
        ("Hoge inkomens betalen een hoger percentage belasting.", 0),
        ("Een uitkering, subsidie of toeslag wordt kleiner of valt weg.", 1),
        ("De overheid verhoogt het minimumloon.", 0)],
        ["Nivellerend: de verschillen worden kleiner.", "Denivellerend: de verschillen worden groter."])
