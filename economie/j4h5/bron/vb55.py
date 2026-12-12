# Vragenbank H5, aanvulling (12 dec 2026): nieuwe onderwerpen en meer vragen bij bestaande onderwerpen.
# Bron: de dia's van de docent. 5.2 (dia 9-16): economische crisis en conjuncturele werkloosheid, bij onderwerp groei.
# 5.3 (dia 3, 5, 6, 10): toeslagen en de bijstand. 5.4 (dia 3, 16, 17, 25 en de herhalingsvragen): Prinsjesdag, tekort aanpakken, koopkracht.
# Staatsschuld en tekort in procenten van het bbp: de bedragen zijn verzonnen (een land), behalve dat de formule (deel : geheel) × 100 uit 5.4 komt.
# De vragen van groei komen achter de bestaande vragen (vb52), zodat de bestaande id's niet verschuiven.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, pc, rnd, F_DEEL
from vbhulp import heel
from vb54 import pct1, echt, mrd, tiende, ME

FORM_SB = "Je berekent hoeveel procent van het bbp de staatsschuld van een land is."
FORM_TB = "Je berekent hoeveel procent van het bbp het begrotingstekort van een land is."


def vul(b):
    groei(b)
    toeslag(b)
    koopkracht(b)
    schuldbbp(b)


# ------------------------------------------------------------------ economische crisis (bij groei, 5.2 dia 13-15)
def groei(b):
    o = "groei"
    # 1 ster
    b.mc(o, 1, "Wat is een economische crisis?", "De economie krimpt langer dan twee kwartalen",
         ["De economie krimpt precies twee kwartalen", "De economie groeit langer dan twee kwartalen", "De werkloosheid daalt twee kwartalen lang"],
         "Een recessie is een daling van twee kwartalen achter elkaar. Duurt de krimp langer, dan is het een economische crisis.")
    b.mc(o, 1, "In een economische crisis hebben bedrijven minder werknemers nodig. Wat kan het gevolg zijn?", "Conjuncturele werkloosheid",
         ["Economische groei", "Meer vennootschapsbelasting", "Minder uitkeringen"],
         "Krimpt de economie, dan verliezen mensen hun baan. Dat heet conjuncturele werkloosheid.")
    b.gf(o, 1, [("Bij een economische crisis krimpt de economie langer dan twee kwartalen.", True),
                ("Conjuncturele werkloosheid hoort bij economische groei.", False),
                ("In een economische crisis hebben bedrijven minder werknemers nodig.", True),
                ("Bij een economische crisis betaalt de overheid minder uitkeringen.", False)],
         ["Een economische crisis is een krimp van langer dan twee kwartalen.",
          "Conjuncturele werkloosheid ontstaat bij krimp. Bij groei zijn er juist meer banen.",
          "Bij krimp verkopen bedrijven minder. Zij hebben minder werknemers nodig.",
          "Er zijn meer werklozen. De overheid betaalt dus meer uitkeringen."])
    b.indeel(o, 1, "Recessie of crisis?", "Kies bij elke situatie: recessie of economische crisis?", ["Recessie", "Economische crisis"], [
        ("De economie krimpt twee kwartalen achter elkaar.", 0),
        ("De economie krimpt drie kwartalen achter elkaar.", 1),
        ("De economie krimpt een heel jaar.", 1),
        ("De economie krimpt een half jaar.", 0),
        ("De economie krimpt zes kwartalen achter elkaar.", 1),
        ("De economie krimpt precies twee kwartalen. Daarna groeit zij weer.", 0)],
        ["Recessie: een daling van twee kwartalen achter elkaar.",
         "Economische crisis: een krimp van langer dan twee kwartalen. Een jaar is vier kwartalen. Een half jaar is twee kwartalen."])
    # 2 sterren
    b.mc(o, 2, "De economie van een land krimpt al vijf kwartalen achter elkaar. Wat klopt?",
         "Er is een economische crisis, want de krimp duurt langer dan twee kwartalen",
         ["Er is een recessie, want de krimp duurt langer dan twee kwartalen", "Er is een economische crisis, want de krimp duurt korter dan twee kwartalen",
          "Er is een economische crisis, want de economie groeit al vijf kwartalen"],
         "Vijf kwartalen is langer dan twee kwartalen. Dan is er een economische crisis.")
    b.mc(o, 2, "Door een economische crisis verliezen veel mensen hun baan. Wat merkt de overheid daarvan?",
         "Minder loonbelasting en meer uitkeringen",
         ["Meer loonbelasting en meer uitkeringen", "Meer loonbelasting en minder uitkeringen", "Minder loonbelasting en minder uitkeringen"],
         "Mensen zonder baan betalen geen loonbelasting en krijgen een uitkering. De inkomsten dalen en de uitgaven stijgen.")
    b.gf(o, 2, [("Conjuncturele werkloosheid ontstaat doordat het slecht gaat met de economie.", True),
                ("Een economische crisis duurt hoogstens twee kwartalen.", False),
                ("Krimpt de economie twee kwartalen achter elkaar, dan is er een recessie.", True),
                ("In een crisis kopen mensen meer. De overheid krijgt dan meer btw binnen.", False)],
         ["Bedrijven verkopen minder en hebben minder werknemers nodig. Dat is conjuncturele werkloosheid.",
          "Een crisis is een krimp van langer dan twee kwartalen.",
          "Een recessie is een daling van twee kwartalen achter elkaar.",
          "In een crisis kopen mensen minder. De overheid krijgt minder btw binnen."])
    b.indeel(o, 2, "Past dit bij groei of bij een crisis?", "Kies bij elke situatie: past dit bij economische groei of bij een economische crisis?",
             ["Economische groei", "Economische crisis"], [
                 ("Er is conjuncturele werkloosheid.", 1),
                 ("De overheid krijgt meer loonbelasting binnen.", 0),
                 ("De overheid betaalt meer uitkeringen.", 1),
                 ("De opbrengst van de vennootschapsbelasting stijgt.", 0),
                 ("Het bbp krimpt langer dan twee kwartalen.", 1),
                 ("Mensen houden meer geld over en kopen meer.", 0)],
             ["Groei: meer werk, meer winst en meer kopen.", "Crisis: krimp van langer dan twee kwartalen, meer werklozen en meer uitkeringen."])
    # 3 sterren
    b.uitleg(o, 3, "Een lange krimp",
             "Is dit een recessie of een economische crisis? Leg uit waarom. Noem ook één maatregel waarmee de overheid de economie kan stimuleren.",
             "Recessie of crisis, en een maatregel",
             "Een economische crisis, want de krimp duurt langer dan twee kwartalen. De overheid kan de economie stimuleren, bijvoorbeeld door meer te investeren in wegen en spoor, de inkomstenbelasting te verlagen, subsidie aan bedrijven te geven of te investeren in onderwijs.",
             ["economische crisis", "want de krimp duurt langer dan twee kwartalen (vijf kwartalen is meer dan twee)",
              "een maatregel: investeren in infrastructuur, de inkomstenbelasting verlagen, subsidie geven of investeren in onderwijs"],
             tekst="Het bbp van een land krimpt al vijf kwartalen achter elkaar. Veel mensen verliezen hun baan.")
    b.mc(o, 3, "In een crisis dalen de belastinginkomsten en stijgen de uitkeringen. Wat gebeurt er daardoor met het begrotingstekort, als de overheid niets verandert?",
         "Het tekort wordt waarschijnlijk groter",
         ["Het tekort wordt waarschijnlijk kleiner", "Het tekort blijft precies gelijk", "Er komt waarschijnlijk een overschot"],
         "De inkomsten dalen en de uitgaven stijgen. Het verschil tussen uitgaven en inkomsten wordt dus groter.")
    b.mc(o, 3, "De overheid wil de economie stimuleren tijdens een economische crisis. Welke maatregel past daar niet bij?",
         "De inkomstenbelasting verhogen",
         ["Investeren in onderwijs", "Meer wegen en bruggen aanleggen", "Subsidie geven aan bedrijven"],
         "Stimuleren is zorgen dat er meer gekocht wordt. Een hogere inkomstenbelasting laat mensen minder over: dat doet het omgekeerde.")
    b.gf(o, 3, [("Krimpt de economie drie kwartalen achter elkaar? Dan is er een economische crisis.", True),
                ("In een crisis stimuleert de overheid de economie door de inkomstenbelasting te verhogen.", False),
                ("Als de overheid meer in infrastructuur investeert, komt er meer werk. Dat helpt tegen conjuncturele werkloosheid.", True),
                ("In een crisis nemen bedrijven meer werknemers aan, want zij verkopen meer.", False)],
         ["Meer dan twee kwartalen krimp is een economische crisis.",
          "Een hogere inkomstenbelasting laat mensen minder geld over. Dat stimuleert niet.",
          "Bij de aanleg van wegen en spoor zijn werknemers nodig. Er komt meer werk.",
          "In een crisis verkopen bedrijven juist minder. Zij hebben minder werknemers nodig."])
    b.indeel(o, 3, "Recessie, crisis of geen van beide?", "Kies bij elke situatie wat past.", ["Recessie", "Economische crisis", "Geen van beide"], [
        ("Het bbp krimpt twee kwartalen achter elkaar. Daarna groeit het weer.", 0),
        ("Het bbp krimpt twee jaar achter elkaar.", 1),
        ("Het bbp krimpt één kwartaal. Daarna groeit het weer.", 2),
        ("Het bbp krimpt zeven kwartalen achter elkaar.", 1),
        ("Het bbp groeit al vier kwartalen achter elkaar.", 2),
        ("Het bbp krimpt in het tweede en derde kwartaal. In het vierde kwartaal groeit het weer.", 0)],
        ["Recessie: precies twee kwartalen daling achter elkaar.", "Economische crisis: krimp van langer dan twee kwartalen.",
         "Eén kwartaal krimp is geen recessie. Bij groei is er geen van beide."])


# ------------------------------------------------------------------ toeslagen en de bijstand (5.3 dia 3, 5, 6, 10)
def toeslag(b):
    o = "toeslag"
    # 1 ster
    b.mc(o, 1, "Hoe heet de wet voor de bijstand?", "De Participatiewet",
         ["De Werkloosheidswet", "De Ziektewet", "De Algemene ouderdomswet"],
         "De bijstand valt onder de Participatiewet. Dat is een sociale voorziening.")
    b.mc(o, 1, "Wat zijn de zorgtoeslag en de huurtoeslag?", "Inkomenssteun voor mensen met een laag inkomen",
         ["Een verzekering voor werknemers die ziek zijn", "Een uitkering voor mensen boven de 67", "Een belasting op het huis en de zorg"],
         "Zorgtoeslag en huurtoeslag zijn inkomenssteun voor mensen met een laag inkomen. Het zijn sociale voorzieningen.")
    b.mc(o, 1, "In welke situatie kun je bijstand krijgen?", "Als je geen recht hebt op een verzekering en niet kunt rondkomen",
         ["Als je langer dan een jaar werkloos bent en geen spaargeld hebt", "Als je ouder bent dan 67 jaar en nog een betaalde baan hebt", "Als je minder verdient dan je zelf graag zou willen"],
         "Eerst kijk je of je recht hebt op een sociale verzekering. Is dat niet zo en kun je niet rondkomen, dan kun je bijstand krijgen.")
    b.gf(o, 1, [("De bijstand is een sociale voorziening.", True),
                ("De huurtoeslag wordt betaald uit de premies van werknemers.", False),
                ("Een bijstandsuitkering is veel lager dan een uitkering van een sociale verzekering.", False),
                ("De Participatiewet is de wet voor de bijstand.", True)],
         ["Sociale voorzieningen, zoals de bijstand, worden betaald met belastinggeld.",
          "Toeslagen worden betaald uit algemeen belastinggeld, niet uit premies.",
          "De bijstand is veel lager dan een uitkering van een sociale verzekering.",
          "De bijstand valt onder de Participatiewet."])
    b.indeel(o, 1, "Verzekering of voorziening?", "Kies bij elke regeling: sociale verzekering of sociale voorziening?",
             ["Sociale verzekering", "Sociale voorziening"], [
                 ("De AOW", 0), ("De bijstand", 1), ("De zorgtoeslag", 1), ("De WW", 0), ("De huurtoeslag", 1), ("De Wlz", 0)],
             ["Sociale verzekeringen betaal je met premies: AOW, Wlz, WW.", "Sociale voorzieningen betaalt de overheid met belastinggeld: bijstand, zorgtoeslag, huurtoeslag."])
    # 2 sterren
    b.mc(o, 2, "Bram is zijn baan kwijt. Hij heeft recht op een WW-uitkering. Kan hij nu ook bijstand aanvragen?",
         "Nee, want hij heeft recht op de WW. Eerst komt de sociale verzekering",
         ["Ja, de bijstand is hoger dan de WW, dus die kiest hij liever", "Ja, de bijstand en de WW krijg je altijd allebei tegelijk",
          "Nee, want de bijstand is er alleen voor mensen die ouder zijn dan 67 jaar"],
         "Eerst komt de sociale verzekering, hier de WW. Bijstand is er pas als je daar geen recht op hebt.")
    b.mc(o, 2, "Wat past bij de bijstand?", "Een uitkering die lager is dan een uitkering van een sociale verzekering",
         ["Een uitkering die hoger is dan een uitkering van een sociale verzekering", "Een uitkering die alleen mensen krijgen die gewerkt hebben",
          "Een uitkering die betaald wordt met premies van alle werkenden"],
         "De bijstand is een sociale voorziening, betaald met belastinggeld. Die is veel lager dan een uitkering van een sociale verzekering.")
    b.mc(o, 2, "Een gezin met een laag inkomen krijgt zorgtoeslag en huurtoeslag. Waarom is dit een voorbeeld van solidariteit?",
         "Mensen met meer inkomen betalen belasting. Daarmee wordt dit gezin gesteund",
         ["Dit gezin betaalt eerst zelf premie. Daarna krijgt het gezin dat bedrag terug", "De werkgever van dit gezin betaalt de toeslag aan het gezin",
          "Iedereen in Nederland krijgt dezelfde toeslag van de overheid"],
         "Bij solidariteit helpen mensen met meer inkomen de mensen met een laag inkomen. Toeslagen komen uit het belastinggeld.")
    b.gf(o, 2, [("Een toeslag is een sociale voorziening.", True),
                ("Je kunt bijstand krijgen terwijl je nog recht hebt op een WW-uitkering.", False),
                ("De WW is bedoeld voor mensen die gewerkt hebben.", True),
                ("De Participatiewet is een sociale verzekering.", False),
                ("Voor de bijstand betaal je eerst premie.", False)],
         ["Zorgtoeslag en huurtoeslag zijn sociale voorzieningen.", "Eerst gebruik je de sociale verzekering. Bijstand is er alleen als je daar geen recht op hebt.",
          "De WW is een werknemersverzekering: voor mensen die gewerkt hebben.", "De Participatiewet is een sociale voorziening.",
          "De bijstand wordt betaald met belastinggeld, niet met premies."])
    b.indeel(o, 2, "Verzekering of bijstand?", "Kies bij elke situatie: krijgt deze persoon een uitkering van een sociale verzekering, of bijstand?",
             ["Sociale verzekering", "Bijstand"], [
                 ("Esra is ontslagen. Zij heeft recht op de WW.", 0),
                 ("Finn heeft nooit gewerkt. Hij heeft geen recht op een sociale verzekering en kan nergens van rondkomen.", 1),
                 ("Giulia is 68 jaar. Zij krijgt de AOW.", 0),
                 ("Hamza heeft geen recht op een sociale verzekering en geen andere manier om rond te komen.", 1),
                 ("Iris is ziek en heeft recht op de Ziektewet.", 0),
                 ("Jesse heeft geen werk, geen recht op een sociale verzekering en geen andere inkomsten.", 1)],
             ["Heb je recht op een sociale verzekering, zoals de WW, de Ziektewet of de AOW? Dan krijg je die uitkering.",
              "Geen recht op een verzekering en geen andere manier om rond te komen? Dan kun je bijstand krijgen."])
    # 3 sterren
    b.uitleg(o, 3, "Wie krijgt bijstand?", "Wie van de twee kan bijstand krijgen? Leg uit waarom. Zeg ook of de bijstand hoger of lager is dan de uitkering van een sociale verzekering.",
             "Wie krijgt bijstand, en hoe hoog is die?",
             "Finn kan bijstand krijgen. Hij heeft geen recht op een sociale verzekering en kan op geen andere manier rond komen. Chantal heeft recht op de WW, een sociale verzekering. De bijstand is veel lager dan een uitkering van een sociale verzekering.",
             ["Finn kan bijstand krijgen", "want hij heeft geen recht op een sociale verzekering en kan op geen andere manier rond komen (Chantal heeft recht op de WW)",
              "de bijstand is lager dan een uitkering van een sociale verzekering"],
             tekst="Chantal is ontslagen en heeft recht op de WW. Finn heeft nooit gewerkt. Hij heeft geen recht op een sociale verzekering en geen andere inkomsten.")
    b.uitleg(o, 3, "Toeslagen en solidariteit", "Leg uit waarom de zorgtoeslag en de huurtoeslag bij het solidariteitsbeginsel passen. Gebruik de woorden belasting en laag inkomen.",
             "Toeslagen en solidariteit",
             "Werkende mensen betalen belasting. Een deel daarvan gebruikt de overheid voor toeslagen. Zo steunen mensen met meer inkomen de mensen met een laag inkomen.",
             ["mensen met werk of meer inkomen betalen belasting (een deel van hun inkomen)", "met dat geld krijgen mensen met een laag inkomen steun (toeslagen)"])
    b.mc(o, 3, "Wat is het verschil tussen de WW en de huurtoeslag?",
         "De WW is een verzekering, betaald met premies. De huurtoeslag is een voorziening, betaald met belastinggeld",
         ["De WW is een voorziening, betaald met belastinggeld. De huurtoeslag is een verzekering, betaald met premies",
          "De WW en de huurtoeslag zijn allebei sociale verzekeringen, betaald met premies",
          "De WW en de huurtoeslag zijn allebei sociale voorzieningen, betaald met belastinggeld"],
         "De WW is een werknemersverzekering, betaald met premies. De huurtoeslag is een sociale voorziening, betaald met algemeen belastinggeld.")
    b.gf(o, 3, [("Wie recht heeft op een sociale verzekering, krijgt meestal geen bijstand.", True),
                ("De bijstand is een werknemersverzekering, want je betaalt er premie voor.", False),
                ("De huurtoeslag en de bijstand worden allebei betaald met belastinggeld.", True),
                ("Door de bijstand is het inkomen van iemand zonder werk even hoog als een WW-uitkering.", False)],
         ["Eerst de sociale verzekering. Bijstand is er alleen als je daar geen recht op hebt.", "De bijstand is een sociale voorziening en wordt met belastinggeld betaald, niet met premies.",
          "Beide zijn sociale voorzieningen. Zij worden betaald met algemeen belastinggeld.", "De bijstand is veel lager dan een uitkering van een sociale verzekering."])
    b.indeel(o, 3, "Verzekering, toeslag of bijstand?", "Kies bij elke situatie de regeling die past.", ["Sociale verzekering", "Toeslag", "Bijstand"], [
        ("Een gepensioneerde krijgt elke maand geld van de overheid omdat hij de AOW-leeftijd heeft.", 0),
        ("Een huishouden met een laag inkomen krijgt elke maand zorgtoeslag.", 1),
        ("Iemand heeft geen recht op een sociale verzekering en geen andere inkomsten. De Participatiewet geldt voor haar.", 2),
        ("Een werknemer raakt zijn baan kwijt en krijgt de WW.", 0),
        ("Een gezin met een laag inkomen krijgt elke maand huurtoeslag.", 1),
        ("Iemand krijgt een lage uitkering, omdat hij nergens anders recht op heeft.", 2)],
        ["AOW en WW zijn sociale verzekeringen: betaald met premies.", "Zorgtoeslag en huurtoeslag zijn toeslagen: inkomenssteun voor een laag inkomen.",
         "De bijstand (Participatiewet) is er als je geen recht hebt op een sociale verzekering. De uitkering is laag."])


# ------------------------------------------------------------------ Prinsjesdag, tekort aanpakken en koopkracht (5.4 dia 3, 16, 17, 25)
def koopkracht(b):
    o = "koopkracht"
    # 1 ster
    b.mc(o, 1, "Wie leest op Prinsjesdag de troonrede voor?", "De koning",
         ["De minister van Financiën", "De minister-president", "De voorzitter van de Tweede Kamer"],
         "De koning leest op Prinsjesdag de troonrede voor. Daarin staan de plannen van de regering.")
    b.mc(o, 1, "Wat is de miljoenennota bij de rijksbegroting?", "De toelichting op de rijksbegroting",
         ["De toespraak van de koning", "Het geleende bedrag van de overheid", "Een lijst van alle belastingen"],
         "De miljoenennota legt de keuzes van de regering uit. De minister van Financiën biedt de nota aan de Tweede Kamer aan.")
    b.mc(o, 1, "Wat betekent koopkracht?", "Hoeveel je kunt kopen met je inkomen",
         ["Hoeveel geld je maandelijks spaart", "Hoeveel belasting je over je loon betaalt", "Hoeveel geld de overheid per jaar uitgeeft"],
         "Koopkracht is hoeveel je met je inkomen kunt kopen. Daalt die met 0,1%, dan kun je iets minder kopen dan een jaar eerder.")
    b.gf(o, 1, [("Prinsjesdag is op de derde dinsdag van september.", True),
                ("In de troonrede staan de verwachte inkomsten en uitgaven van het Rijk.", False),
                ("De miljoenennota is de toelichting op de rijksbegroting.", True),
                ("De koning biedt de miljoenennota aan de Tweede Kamer aan.", False)],
         ["Prinsjesdag is elk jaar op de derde dinsdag van september.", "In de rijksbegroting staan de verwachte inkomsten en uitgaven. In de troonrede staan de plannen van de regering.",
          "De miljoenennota legt de keuzes uit die in de rijksbegroting zitten.", "De minister van Financiën biedt de miljoenennota aan. De koning leest de troonrede voor."])
    b.indeel(o, 1, "Troonrede, miljoenennota of rijksbegroting?", "Kies bij elke zin waar het over gaat.", ["Troonrede", "Miljoenennota", "Rijksbegroting"], [
        ("De koning leest dit voor op Prinsjesdag.", 0),
        ("Hierin staan de verwachte inkomsten en uitgaven voor het komende jaar.", 2),
        ("Hierin legt de regering haar keuzes uit.", 1),
        ("Hierin staan de plannen van de regering voor het nieuwe jaar.", 0),
        ("Hierin staat of de regering een tekort of een overschot verwacht.", 2),
        ("De minister van Financiën biedt dit aan de Tweede Kamer aan.", 1)],
        ["Troonrede: de plannen van de regering, voorgelezen door de koning.", "Miljoenennota: de toelichting op de rijksbegroting, aangeboden door de minister van Financiën.",
         "Rijksbegroting: de verwachte inkomsten en uitgaven voor het komende jaar."])
    # 2 sterren
    b.mc(o, 2, "De regering heeft een tekort. Zij wil niet bezuinigen en niet lenen. Wat blijft er over?", "De belastingen verhogen",
         ["Meer uitgeven aan onderwijs", "De accijns op benzine verlagen", "Meer subsidie geven aan bedrijven"],
         "Bij een tekort kan de overheid bezuinigen, de inkomsten verhogen of lenen. Zonder bezuinigen en lenen blijft alleen de belastingen verhogen over.")
    b.mc(o, 2, "Waarover betaalt de overheid rente?", "Over alle leningen samen, de staatsschuld",
         ["Over de belastinginkomsten van een jaar", "Over de uitgaven aan onderwijs en zorg", "Over het bbp van het hele land"],
         "Alle leningen samen zijn de staatsschuld. Daarover betaalt de overheid rente.")
    b.mc(o, 2, "De overheid verhoogt de inkomstenbelasting. Wat gebeurt er met de koopkracht van de bevolking?",
         "Die daalt, want mensen houden minder geld over",
         ["Die stijgt, want de overheid krijgt meer geld", "Die blijft gelijk, want de prijzen blijven gelijk", "Die stijgt, want mensen kopen dan minder"],
         "Bij een hogere inkomstenbelasting houden mensen minder over van hun inkomen. Zij kunnen minder kopen: de koopkracht daalt.")
    b.gf(o, 2, [("Een lagere inkomstenbelasting geeft mensen meer koopkracht.", True),
                ("Een hogere directe belasting geeft mensen meer koopkracht.", False),
                ("Btw zit in de prijs. Verhoogt de overheid de btw, dan worden producten duurder.", True),
                ("De koning biedt de miljoenennota aan de Tweede Kamer aan.", False)],
         ["Mensen houden meer over en kunnen meer kopen.", "Een hogere directe belasting laat mensen minder over: de koopkracht daalt.",
          "Indirecte belastingen zoals btw zitten in de prijs.", "De minister van Financiën biedt de miljoenennota aan."])
    b.indeel(o, 2, "Koopkracht omhoog of omlaag?", "Kies bij elke maatregel wat er met de koopkracht gebeurt.", ["De koopkracht stijgt", "De koopkracht daalt"], [
        ("De inkomstenbelasting gaat omlaag.", 0),
        ("De btw gaat omhoog. Producten worden duurder.", 1),
        ("De directe belastingen gaan omhoog.", 1),
        ("Mensen houden meer geld over van hun loon.", 0),
        ("De loonbelasting gaat omlaag.", 0),
        ("Het loon blijft gelijk, maar de prijzen stijgen.", 1)],
        ["Je houdt meer over of producten worden goedkoper: je kunt meer kopen.", "Je houdt minder over of producten worden duurder: je kunt minder kopen."])
    # 3 sterren
    b.uitleg(o, 3, "Twee belastingen omhoog", "Leg uit wat dit doet met de koopkracht van de bevolking. Schrijf over allebei de maatregelen.",
             "Gevolgen voor de koopkracht",
             "Door de hogere inkomstenbelasting houden mensen minder over van hun inkomen. Door de hogere btw worden producten duurder. Mensen kunnen daardoor minder kopen: de koopkracht daalt.",
             ["hogere inkomstenbelasting: mensen houden minder geld over", "hogere btw: producten worden duurder", "de koopkracht daalt (mensen kunnen minder kopen)"],
             tekst="De regering heeft een tekort. Zij verhoogt de inkomstenbelasting en de btw.")
    b.uitleg(o, 3, "Meer geld voor defensie", "Noem twee manieren om dit te betalen. Leg bij elke manier uit wat de mensen daarvan merken.",
             "Twee manieren en de gevolgen",
             "De overheid kan bezuinigen op andere uitgaven. Mensen merken dan dat er minder geld is voor bijvoorbeeld onderwijs of zorg. De overheid kan ook de belastingen verhogen. Mensen houden dan minder geld over en hun koopkracht daalt.",
             ["bezuinigen op andere uitgaven, en mensen merken dat er minder geld is voor bijvoorbeeld onderwijs of zorg",
              "belastingen verhogen, en mensen houden minder geld over (de koopkracht daalt)"],
             tekst="De regering wil volgend jaar meer geld uitgeven aan defensie. Er is al een tekort. De regering wil niet lenen.")
    b.mc(o, 3, "De overheid verhoogt de btw. Het loon van de mensen blijft gelijk. Waarom daalt de koopkracht toch?",
         "De prijzen in de winkel stijgen, dus mensen kunnen minder kopen",
         ["Mensen betalen de btw rechtstreeks aan de Belastingdienst", "Het loon van mensen wordt door de hogere btw automatisch lager", "Mensen gaan meer sparen en kopen daardoor veel minder"],
         "Btw zit in de prijs, dus producten worden duurder. Met hetzelfde loon kun je dan minder kopen.")
    b.gf(o, 3, [("Verhoogt de overheid de inkomstenbelasting en de btw, dan daalt de koopkracht.", True),
                ("Als de overheid leent, wordt de staatsschuld kleiner.", False),
                ("Een tekort dat nu ontstaat, komt bij de staatsschuld als de overheid daarvoor leent.", True),
                ("Als de overheid bezuinigt, gaat zij meer uitgeven.", False)],
         ["Mensen houden minder over en producten worden duurder.", "Lenen maakt de staatsschuld groter, niet kleiner.",
          "Alle leningen samen zijn de staatsschuld.", "Bezuinigen is minder uitgeven."])
    b.indeel(o, 3, "Wat doet de overheid?", "Een land heeft een tekort. Kies bij elk gevolg wat de overheid heeft gedaan.",
             ["Bezuinigen", "Inkomsten verhogen", "Lenen"], [
                 ("De staatsschuld wordt groter.", 2),
                 ("Producten worden duurder doordat de btw omhoog gaat.", 1),
                 ("Er is minder geld voor onderwijs.", 0),
                 ("De overheid betaalt later rente.", 2),
                 ("Mensen betalen meer inkomstenbelasting.", 1),
                 ("Er komt minder geld voor de zorg.", 0)],
             ["Bezuinigen: minder uitgeven.", "Inkomsten verhogen: de belastingen gaan omhoog.", "Lenen: de staatsschuld groeit en de overheid betaalt rente."])


# ------------------------------------------------------------------ staatsschuld en tekort in procenten van het bbp
def schuldbbp(b):
    o = "schuldbbp"
    r = random.Random(5431)

    def kies(lo_s, hi_s, tiend=True):
        """Een schuld (of tekort) en een bbp, met een percentage dat ver van een afrondgrens ligt."""
        while True:
            B = heel(r, 300, 900, 20)
            x = tiende(r, lo_s, hi_s) if tiend else D(r.randrange(lo_s, hi_s + 1))
            P, ok = pct1(x, B)
            if ok and B != D(600) and not echt(x, B, P) and x < B:
                return x, B, P

    # ---------- 1 ster
    S, B, P = kies(120, 520)
    b.reken(o, 1, "De staatsschuld en het bbp", [
        deel("a", "Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_SB),
              ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(S)),
                  "(%s : %s) × 100 = %s" % (g(S), g(B), g(P, 1))),
              num(P, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "De staatsschuld is het deel. Het bbp is het geheel.", "(%s : %s) × 100 = %s" % (g(S), g(B), pc(P, 1))])],
        tekst="Het bbp van een land is %s. De staatsschuld van dat land is %s." % (mrd(B), mrd(S)))
    T, B, P = kies(6, 38)
    b.reken(o, 1, "Het begrotingstekort en het bbp", [
        deel("a", "Bereken hoeveel procent van het bbp het begrotingstekort is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_TB),
              ber("Het bbp van een land is %s. Het begrotingstekort is %s. Bereken hoeveel procent van het bbp het tekort is. Rond af op 1 decimaal." % (mrd(B), mrd(T)),
                  "(%s : %s) × 100 = %s" % (g(T), g(B), g(P, 1))),
              num(P, "Tekort als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "Het tekort is het deel. Het bbp is het geheel.", "(%s : %s) × 100 = %s" % (g(T), g(B), pc(P, 1))])],
        tekst="Een land heeft een bbp van %s. Het begrotingstekort van dat land is %s." % (mrd(B), mrd(T)))
    while True:
        (Sa, Ba, Pa), (Sb, Bb, Pb) = kies(120, 520), kies(120, 520)
        if len({Sa, Sb, Ba, Bb, Pa, Pb}) == 6:
            break
    b.reken(o, 1, "Twee landen", [
        deel("a", "Bereken hoeveel procent van het bbp de staatsschuld van land A is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_SB),
              ber("Land A heeft een bbp van %s en een staatsschuld van %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(Ba), mrd(Sa)),
                  "(%s : %s) × 100 = %s" % (g(Sa), g(Ba), g(Pa, 1))),
              num(Pa, "Land A", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(Sa), g(Ba), pc(Pa, 1))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld van land B is. Rond af op 1 decimaal.",
             [ber("Land B heeft een bbp van %s en een staatsschuld van %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(Bb), mrd(Sb)),
                  "(%s : %s) × 100 = %s" % (g(Sb), g(Bb), g(Pb, 1))),
              num(Pb, "Land B", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(Sb), g(Bb), pc(Pb, 1))])],
        tekst="Je rekent de staatsschuld van twee landen om naar een percentage van het bbp.",
        tabel=[["Land", "Staatsschuld (miljard euro)", "Bbp (miljard euro)"], ["A", g(Sa), g(Ba)], ["B", g(Sb), g(Bb)]])
    b.mc(o, 1, "Je berekent hoeveel procent van het bbp de staatsschuld is. Wat is het geheel?", "Het bbp",
         ["De staatsschuld", "Het begrotingstekort", "De rente"],
         "De staatsschuld is het deel. Het bbp is het geheel: (staatsschuld : bbp) × 100.")
    b.gf(o, 1, [("De staatsschuld in procenten van het bbp reken je uit met (deel : geheel) × 100.", True),
                ("Bij het tekort in procenten van het bbp is het bbp het deel.", False),
                ("Het bbp is de totale productie in een land.", True),
                ("Bij de staatsschuld in procenten van het bbp deel je het bbp door de staatsschuld.", False)],
         ["Het deel is de staatsschuld en het geheel is het bbp.", "Het tekort is het deel en het bbp is het geheel.",
          "Bbp betekent bruto binnenlands product: de totale productie in een land.", "Je deelt de staatsschuld (het deel) door het bbp (het geheel)."])
    b.indeel(o, 1, "Deel of geheel?", "Je rekent uit hoeveel procent van het bbp de staatsschuld of het tekort is. Kies bij elk begrip: deel of geheel?",
             ["Deel", "Geheel"], [
                 ("De staatsschuld", 0), ("Het bbp", 1), ("Het begrotingstekort", 0),
                 ("De totale productie in een land", 1), ("Alle leningen van de overheid samen", 0), ("Het bruto binnenlands product", 1)],
             ["Het deel is de staatsschuld of het tekort.", "Het geheel is het bbp: de totale productie in een land."])

    # ---------- 2 sterren
    T, B, P = kies(8, 34)
    while True:
        S2 = tiende(r, 150, 480)
        Ps, ok = pct1(S2, B)
        if ok and not echt(S2, Ps) and S2 != B:
            break
    b.reken(o, 2, "Tekort en schuld vergeleken met het bbp", [
        deel("a", "Bereken hoeveel procent van het bbp het begrotingstekort is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_TB),
              ber("Een land heeft een bbp van %s. Het begrotingstekort is %s. Bereken hoeveel procent van het bbp het tekort is. Rond af op 1 decimaal." % (mrd(B), mrd(T)),
                  "(%s : %s) × 100 = %s" % (g(T), g(B), g(P, 1))),
              num(P, "Tekort als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(T), g(B), pc(P, 1))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal.",
             [ber("Een land heeft een bbp van %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(S2)),
                  "(%s : %s) × 100 = %s" % (g(S2), g(B), g(Ps, 1))),
              num(Ps, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(S2), g(B), pc(Ps, 1))])],
        tekst="Een land heeft een bbp van %s. Het begrotingstekort is %s. De staatsschuld is %s." % (mrd(B), mrd(T), mrd(S2)))
    while True:
        B = heel(r, 400, 900, 20)
        S0 = tiende(r, 150, 400)
        T = tiende(r, 8, 30)
        E = S0 + T
        P, ok = pct1(E, B)
        if ok and not echt(S0, T, E, P) and B != D(600) and E < B:
            break
    b.reken(o, 2, "De staatsschuld groeit", [
        deel("a", "Hoe groot is de staatsschuld aan het eind van het jaar?", [num(E, "Staatsschuld", eenh=ME)],
             ["Het land leent het tekort erbij.", "%s + %s = %s" % (g(S0), g(T), mrd(E))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_SB),
              ber("Een land heeft een bbp van %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(E)),
                  "(%s : %s) × 100 = %s" % (g(E), g(B), g(P, 1))),
              num(P, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(E), g(B), pc(P, 1))])],
        tekst="Een land heeft een bbp van %s. Aan het begin van het jaar is de staatsschuld %s. Dit jaar heeft het land een begrotingstekort van %s. Het land leent dat bedrag erbij." % (mrd(B), mrd(S0), mrd(T)))
    while True:
        S1, B1 = tiende(r, 200, 400), heel(r, 500, 800, 20)
        S2_, B2 = S1 + tiende(r, 10, 40), B1 + heel(r, 20, 80, 20)
        P1, ok1 = pct1(S1, B1)
        P2, ok2 = pct1(S2_, B2)
        if ok1 and ok2 and P1 != P2 and not echt(S1, S2_, P1, P2) and D(600) not in (B1, B2):
            break
    b.reken(o, 2, "De schuld in twee jaren", [
        deel("a", "Bereken hoeveel procent van het bbp de staatsschuld in het eerste jaar is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_SB),
              ber("In het eerste jaar is het bbp van een land %s en de staatsschuld %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B1), mrd(S1)),
                  "(%s : %s) × 100 = %s" % (g(S1), g(B1), g(P1, 1))),
              num(P1, "Eerste jaar", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(S1), g(B1), pc(P1, 1))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld in het tweede jaar is. Rond af op 1 decimaal.",
             [ber("In het tweede jaar is het bbp van een land %s en de staatsschuld %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B2), mrd(S2_)),
                  "(%s : %s) × 100 = %s" % (g(S2_), g(B2), g(P2, 1))),
              num(P2, "Tweede jaar", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(S2_), g(B2), pc(P2, 1))]),
        deel("c", "Wat is er met de staatsschuld als deel van het bbp gebeurd?",
             [keuze("De staatsschuld als deel van het bbp is", ["Gestegen", "Gedaald"], 0 if P2 > P1 else 1)],
             ["Eerste jaar: %s. Tweede jaar: %s." % (pc(P1, 1), pc(P2, 1))])],
        tekst="Je vergelijkt de staatsschuld van een land in twee jaren.",
        tabel=[["", "Staatsschuld (miljard euro)", "Bbp (miljard euro)"], ["Eerste jaar", g(S1), g(B1)], ["Tweede jaar", g(S2_), g(B2)]])
    b.mc(o, 2, "De staatsschuld van een land is 50% van het bbp. Wat betekent dit?", "De schuld is half zo groot als de totale productie van het land",
         ["De schuld is twee keer zo groot als de totale productie van het land", "Het land leent elk jaar de helft van de totale productie erbij",
          "De overheid betaalt de helft van de totale productie aan rente"],
         "De staatsschuld is het deel en het bbp het geheel. 50% is de helft: de schuld is half zo groot als het bbp.")
    b.mc(o, 2, "Land A heeft een staatsschuld van 40% van het bbp. Land B heeft een staatsschuld van 70% van het bbp. Wat klopt?",
         "Vergeleken met het bbp is de schuld van land B groter",
         ["Vergeleken met het bbp is de schuld van land A groter", "Vergeleken met het bbp is de schuld van beide landen even groot",
          "Je kunt dit niet vergelijken zonder de bedragen in euro's"],
         "Een percentage van het bbp laat zien hoe groot de schuld is ten opzichte van de productie. 70% is meer dan 40%.")
    T, B = D(20), D(500)
    assert rnd(T / B * 100, 1) == D("4.0")
    S, B2 = D(300), D(600)
    assert rnd(S / B2 * 100, 1) == D("50.0")
    b.gf(o, 2, [("Een tekort van %s bij een bbp van %s is %s van het bbp." % (mrd(T), mrd(B), pc(rnd(T / B * 100, 1), 1)), True),
                ("Een staatsschuld van %s bij een bbp van %s is %s van het bbp." % (mrd(S), mrd(B2), pc(20)), False),
                ("De staatsschuld in procenten van het bbp reken je uit met (staatsschuld : bbp) × 100.", True),
                ("Groeit het bbp en blijft de staatsschuld gelijk, dan stijgt de staatsschuld als percentage van het bbp.", False)],
         ["(%s : %s) × 100 = %s." % (g(T), g(B), pc(rnd(T / B * 100, 1), 1)), "(%s : %s) × 100 = %s, niet %s." % (g(S), g(B2), pc(50), pc(20)),
          "De staatsschuld is het deel en het bbp is het geheel.", "Het geheel wordt groter. Het percentage daalt."])

    # ---------- 3 sterren
    while True:
        B = heel(r, 500, 900, 20)
        S = tiende(r, 200, 380)
        gr = D(r.choice([2, 3, 4, 5, 6]))
        Bn = B * (100 + gr) / 100
        P1, ok1 = pct1(S, B)
        P2, ok2 = pct1(S, Bn)
        if ok1 and ok2 and P1 - P2 >= D("1.0") and not echt(S, P1, P2, Bn) and B != D(600):
            break
    b.reken(o, 3, "Het bbp groeit", [
        deel("a", "Hoe groot is het bbp aan het eind van het jaar?",
             [ber("Het bbp van een land is %s. Het groeit dit jaar met %s. Bereken het nieuwe bbp." % (mrd(B), pc(gr)), "(%s : 100) × %s = %s, %s + %s = %s" % (g(gr), g(B), g(B * gr / 100), g(B), g(B * gr / 100), g(Bn))),
              num(Bn, "Nieuw bbp", eenh=ME)],
             ["Groei: (%s : 100) × %s = %s" % (g(gr), g(B), g(B * gr / 100)), "%s + %s = %s" % (g(B), g(B * gr / 100), mrd(Bn))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld aan het begin van het jaar is. Rond af op 1 decimaal.",
             [ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(S)),
                  "(%s : %s) × 100 = %s" % (g(S), g(B), g(P1, 1))),
              num(P1, "Aan het begin van het jaar", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(S), g(B), pc(P1, 1))]),
        deel("c", "Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal.",
             [ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(Bn), mrd(S)),
                  "(%s : %s) × 100 = %s" % (g(S), g(Bn), g(P2, 1))),
              num(P2, "Aan het eind van het jaar", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(S), g(Bn), pc(P2, 1)), "De staatsschuld blijft gelijk en het bbp groeit. Het percentage wordt lager."]),
        ], tekst="Een land heeft een bbp van %s en een staatsschuld van %s. Het bbp groeit dit jaar met %s. De staatsschuld blijft gelijk." % (mrd(B), mrd(S), pc(gr)))
    while True:
        B = heel(r, 400, 900, 20)
        Pp = D(r.choice([40, 45, 50, 55, 60, 65, 70]))
        S0 = B * Pp / 100
        T = tiende(r, 8, 30)
        E = S0 + T
        P2, ok = pct1(E, B)
        if ok and S0 == rnd(S0, 1) and not echt(S0, T, E, P2) and B != D(600):
            break
    b.reken(o, 3, "Van percentage naar schuld", [
        deel("a", "Bereken hoeveel miljard euro de staatsschuld aan het begin van het jaar is.",
             [ber("Het bbp van een land is %s. De staatsschuld is %s van het bbp. Bereken de staatsschuld in miljard euro." % (mrd(B), pc(Pp)), "(%s : 100) × %s = %s" % (g(Pp), g(B), g(S0))),
              num(S0, "Staatsschuld", eenh=ME)],
             ["(%s : 100) × %s = %s" % (g(Pp), g(B), mrd(S0))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal.",
             [ber("Een land heeft een bbp van %s. De staatsschuld is %s en het land leent dit jaar %s erbij. Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal." % (mrd(B), mrd(S0), mrd(T)),
                  "%s + %s = %s, (%s : %s) × 100 = %s" % (g(S0), g(T), g(E), g(E), g(B), g(P2, 1))),
              num(P2, "Aan het eind van het jaar", eenh="%", tol=0.05)],
             ["%s + %s = %s" % (g(S0), g(T), mrd(E)), "(%s : %s) × 100 = %s" % (g(E), g(B), pc(P2, 1))])],
        tekst="Een land heeft een bbp van %s. De staatsschuld is %s van het bbp. Dit jaar heeft het land een begrotingstekort van %s. Het land leent dat bedrag erbij." % (mrd(B), pc(Pp), mrd(T)))
    while True:
        S = D(r.randrange(200, 561, 40))
        p = D(r.choice(["1.5", "2", "2.5", "3"]))
        R = S * p / 100
        B = heel(r, 600, 1000, 20)
        P, ok = pct1(R, B)
        if ok and R == rnd(R, 1) and not echt(R, P) and B != D(600):
            break
    b.reken(o, 3, "Rente en het bbp", [
        deel("a", "Bereken hoeveel miljard euro rente het land per jaar betaalt.",
             [ber("Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar. Bereken hoeveel miljard euro rente het land per jaar betaalt." % (mrd(S), pc(p)), "(%s : 100) × %s = %s" % (g(p), g(S), g(R))),
              num(R, "Rente per jaar", eenh=ME)],
             ["(%s : 100) × %s = %s" % (g(p), g(S), mrd(R))]),
        deel("b", "Bereken hoeveel procent van het bbp die rente is. Rond af op 1 decimaal.",
             [ber("Een land betaalt %s rente per jaar. Het bbp is %s. Bereken hoeveel procent van het bbp die rente is. Rond af op 1 decimaal." % (mrd(R), mrd(B)), "(%s : %s) × 100 = %s" % (g(R), g(B), g(P, 1))),
              num(P, "Rente als deel van het bbp", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(R), g(B), pc(P, 1))])],
        tekst="Een land heeft een staatsschuld van %s en een bbp van %s. Over de staatsschuld betaalt het land %s rente per jaar." % (mrd(S), mrd(B), pc(p)))
    b.uitleg(o, 3, "Wat betekent 55 procent?", "Leg uit wat dit betekent. Gebruik de woorden staatsschuld en bbp.", "Uitleg van het percentage",
             "De staatsschuld is 55% van het bbp. Het bbp is de totale productie in een land in een jaar. De schuld is dus iets meer dan de helft van die productie. Per 100 euro bbp is er 55 euro staatsschuld.",
             ["de staatsschuld is 55% van het bbp (55 euro schuld per 100 euro bbp)", "het bbp is de totale productie in een land"],
             tekst="De staatsschuld van een land is 55% van het bbp.")
    b.uitleg(o, 3, "Het bbp groeit", "Wordt de staatsschuld als deel van het bbp hoger, lager of blijft die gelijk? Leg uit waarom.", "Hoger, lager of gelijk, met uitleg",
             "Lager. De staatsschuld is het deel en blijft gelijk. Het bbp is het geheel en wordt groter. Je deelt dezelfde schuld door een groter getal. Het percentage wordt daardoor lager.",
             ["lager", "het bbp (het geheel) wordt groter terwijl de staatsschuld (het deel) gelijk blijft"],
             tekst="Een land heeft een staatsschuld van €400 miljard en een bbp van €800 miljard. Het jaar erna groeit het bbp. De staatsschuld blijft €400 miljard.")
    b.mc(o, 3, "Het bbp groeit en de staatsschuld blijft gelijk. Wat gebeurt er met de staatsschuld als percentage van het bbp?",
         "Het percentage daalt, want het geheel wordt groter",
         ["Het percentage stijgt, want het geheel wordt groter", "Het percentage daalt, want het deel wordt groter", "Het percentage blijft gelijk, want de schuld blijft gelijk"],
         "Het deel (de schuld) blijft gelijk en het geheel (het bbp) wordt groter. Dan wordt het percentage lager.")
    b.mc(o, 3, "Een land heeft een begrotingstekort en leent dat bedrag. Het bbp blijft gelijk. Wat gebeurt er met de staatsschuld als percentage van het bbp?",
         "Het percentage stijgt, want het tekort komt bij de schuld",
         ["Het percentage daalt, want het tekort komt bij de schuld", "Het percentage stijgt, want het bbp wordt kleiner", "Het percentage blijft gelijk, want het bbp blijft gelijk"],
         "Het tekort komt bij de staatsschuld: het deel wordt groter en het geheel blijft gelijk. Het percentage stijgt.")
    b.gf(o, 3, [("Heeft een land een overschot en blijft het bbp gelijk, dan daalt de staatsschuld als percentage van het bbp.", True),
                ("Een grotere staatsschuld in euro's betekent altijd een groter percentage van het bbp.", False),
                ("Groeien de staatsschuld en het bbp allebei met hetzelfde percentage, dan blijft het percentage van het bbp gelijk.", True),
                ("Bij het tekort in procenten van het bbp is het bbp het deel.", False)],
         ["Met het overschot lost het land schuld af. Het deel wordt kleiner.", "Groeit het bbp harder dan de schuld? Dan kan het percentage dalen.",
          "Deel en geheel worden even veel groter. De uitkomst blijft gelijk.", "Het tekort is het deel. Het bbp is het geheel."])
