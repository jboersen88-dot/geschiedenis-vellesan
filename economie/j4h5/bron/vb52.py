# Vragenbank H5, paragraaf 5.2 De overheid en de economie. Onderwerpen: systemen, advies, groei, bbp.
# Bron: de PowerPoint 5.2 van de docent (2026), zijn herhalingsvragen en de begrippen van de leeromgeving (lesapp.py).
# Recessie en economische crisis staan hier zoals in de dia's van de docent:
#   recessie = een daling van twee kwartalen achter elkaar, economische crisis = een krimp van langer dan twee kwartalen.
# Rekenen met het bbp: altijd "een land" met verzonnen bedragen in miljarden euro's, geen echte cijfers van Nederland.
# De dia's rekenen het nieuwe bbp uit met de groeifactor. De bank vraagt de formule (percentage : 100) × totaal
# en rekent een berekening met de groeifactor ook goed (zie met_factor).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, pc, rnd, F_PCT, F_DEEL, F_NO
from vbhulp import personen, heel

SYS = ["Planeconomie", "Vrijemarkteconomie", "Sociale markteconomie"]
ADV = ["CBS", "CPB", "SER"]
OMH = ["Stijgt", "Daalt"]
STIM = ["Stimuleert de economie", "Stimuleert de economie niet"]
BEL = ["Loonbelasting", "Vennootschapsbelasting", "Btw en accijns"]
MAATR = ["Investeren in infrastructuur", "Inkomstenbelasting verlagen", "Subsidie aan bedrijven"]


def vul(b):
    systemen(b)
    advies(b)
    groei(b)
    bbp1(b)
    bbp2(b)
    bbp3(b)
    bbp_begrip(b)


# ------------------------------------------------------------------ planeconomie, vrijemarkteconomie, sociale markteconomie
def systemen(b):
    b.mc("systemen", 1, "Wat bepaalt de overheid in een planeconomie?",
         "Wat er gemaakt wordt, door wie en voor welke prijs",
         ["Bijna niets, want vraag en aanbod bepalen de prijs", "Vooral het minimumloon en de regels voor veilig werk",
          "Alleen de belasting die bedrijven moeten betalen"],
         "In een planeconomie bepaalt de overheid alles: wat er gemaakt wordt, wie het maakt en tegen welke prijs.")
    b.mc("systemen", 1, "Welke zin past bij een vrijemarkteconomie?",
         "De overheid stuurt weinig tot niets",
         ["De overheid maakt een vijfjarenplan", "De overheid bepaalt alle prijzen", "De overheid geeft iedereen hetzelfde inkomen"],
         "In een vrijemarkteconomie is er volledige marktwerking. Vraag en aanbod bepalen de prijs. De overheid stuurt weinig tot niets.")
    b.mc("systemen", 1, "Welk land wordt vaak genoemd als voorbeeld van een vrijemarkteconomie?",
         "Amerika", ["Cuba", "Noord-Korea", "De Sovjet-Unie"],
         "Amerika (de Verenigde Staten) wordt vaak genoemd als voorbeeld van een vrijemarkteconomie. Cuba, Noord-Korea en de Sovjet-Unie horen bij de planeconomie.")
    b.mc("systemen", 1, "Wat hoort bij het sociale vangnet in een sociale markteconomie?",
         "Uitkeringen", ["Vijfjarenplannen", "Concurrentie", "Winst van bedrijven"],
         "Het sociale vangnet is er voor mensen die hulp nodig hebben. De overheid zorgt bijvoorbeeld voor uitkeringen.")
    b.gf("systemen", 1, [("In een planeconomie bepalen vraag en aanbod de prijs.", False),
                         ("Nederland heeft een sociale markteconomie.", True),
                         ("In een vrijemarkteconomie is er veel concurrentie.", True),
                         ("Cuba is een voorbeeld van een vrijemarkteconomie.", False)],
         ["Nederland heeft een sociale markteconomie: veel marktwerking, maar de overheid stuurt bij.",
          "Planeconomie: de overheid bepaalt de prijs. Cuba is een voorbeeld van een planeconomie.",
          "Vrijemarkteconomie: veel concurrentie, vraag en aanbod bepalen de prijs."])
    b.indeel("systemen", 1, "Welke economie hoort erbij?", "Kies bij elk kenmerk de juiste soort economie.", SYS, [
        ("De overheid bepaalt alles.", 0),
        ("Volledige marktwerking. De overheid stuurt weinig tot niets.", 1),
        ("Veel marktwerking, maar de overheid stuurt bij.", 2),
        ("De overheid maakt een vijfjarenplan.", 0),
        ("Er is een minimumloon en een sociaal vangnet.", 2),
        ("Vraag en aanbod bepalen de prijs. De overheid heeft bijna geen regels.", 1)],
        ["Planeconomie: de overheid bepaalt alles, bijvoorbeeld met een vijfjarenplan.",
         "Vrijemarkteconomie: volledige marktwerking, de overheid stuurt weinig tot niets.",
         "Sociale markteconomie: veel marktwerking, maar de overheid stuurt bij met regels en een sociaal vangnet."])
    b.indeel("systemen", 1, "Planeconomie of niet?", "Kies bij elk land: is het in de les een voorbeeld van een planeconomie, of niet?",
             ["Planeconomie", "Geen planeconomie"], [
                 ("Cuba", 0), ("De Sovjet-Unie", 0), ("Amerika", 1), ("Noord-Korea", 0), ("Nederland", 1)],
             ["Cuba, de Sovjet-Unie en Noord-Korea zijn voorbeelden van een planeconomie.",
              "Amerika wordt genoemd als voorbeeld van een vrijemarkteconomie. Nederland heeft een sociale markteconomie."])

    b.mc("systemen", 2, "In een land kiezen bedrijven zelf wat ze maken. Er is veel concurrentie. De overheid heeft regels voor veilig werken en geeft uitkeringen. Welke economie is dit?",
         "Een sociale markteconomie, want de overheid stuurt bij",
         ["Een planeconomie, want de overheid maakt de regels", "Een vrijemarkteconomie, want er is veel concurrentie",
          "Een planeconomie, want bedrijven kiezen zelf wat ze maken"],
         "Bedrijven zijn vrij en er is marktwerking. Maar de overheid stuurt bij met regels en uitkeringen. Dat is een sociale markteconomie.")
    b.mc("systemen", 2, "Een boer in een planeconomie wil zijn aardappelen duurder verkopen. Kan dat zomaar?",
         "Nee, de overheid bepaalt de prijs",
         ["Ja, de boer bepaalt zelf de prijs", "Ja, als de klanten het willen betalen", "Nee, de andere boeren bepalen de prijs"],
         "In een planeconomie bepaalt de overheid wat er gemaakt wordt, door wie en tegen welke prijs.")
    b.mc("systemen", 2, "Waarom is Nederland geen vrijemarkteconomie?",
         "De overheid stuurt bij, bijvoorbeeld met het minimumloon",
         ["De overheid bepaalt de prijs van alle producten in de winkel", "Bedrijven mogen in Nederland niet met elkaar concurreren",
          "Vraag en aanbod hebben in Nederland geen invloed op de prijs"],
         "In een vrijemarkteconomie stuurt de overheid weinig tot niets. In Nederland stuurt de overheid wel bij, bijvoorbeeld met het minimumloon. Daarom heeft Nederland een sociale markteconomie.")
    b.mc("systemen", 2, "Een fabriek moet zorgen dat het werk veilig is voor de werknemers. Bij welke regels van de overheid hoort dat?",
         "Regels voor arbeidsomstandigheden",
         ["Regels voor het minimumloon", "Regels voor het vijfjarenplan", "Regels voor uitkeringen bij werkloosheid"],
         "Arbeidsomstandigheden gaan over hoe je werkt, bijvoorbeeld of het werk veilig is. In een sociale markteconomie maakt de overheid daar regels voor.")
    b.gf("systemen", 2, [("In een sociale markteconomie kiezen bedrijven zelf wat ze maken.", True),
                         ("Het minimumloon is een voorbeeld van sturing door de overheid.", True),
                         ("In een planeconomie concurreren bedrijven met elkaar om klanten.", False),
                         ("In een planeconomie heeft iedereen hetzelfde inkomen.", True),
                         ("In een vrijemarkteconomie bepaalt de overheid de prijzen.", False)],
         ["Sociale markteconomie: bedrijven zijn vrij in wat ze maken, maar de overheid stuurt bij, bijvoorbeeld met het minimumloon.",
          "Planeconomie: de overheid bepaalt wie wat maakt. Er is geen concurrentie. Iedereen heeft hetzelfde inkomen.",
          "Vrijemarkteconomie: vraag en aanbod bepalen de prijs."])
    b.indeel("systemen", 2, "Welke economie is dit?", "Kies bij elke situatie de soort economie die erbij past.", SYS, [
        ("Een winkel kiest zelf de prijs. De overheid heeft bijna geen regels voor bedrijven.", 1),
        ("De regering beslist hoeveel tractoren een fabriek dit jaar moet maken.", 0),
        ("Bedrijven concurreren met elkaar. Wie zijn baan verliest, krijgt een uitkering.", 2),
        ("Bedrijven kiezen zelf wat ze maken. Wel is er een minimumloon.", 2),
        ("De overheid bepaalt wat een fiets kost en wie hem maakt.", 0),
        ("Er is volledige marktwerking. De overheid helpt niemand met een uitkering.", 1)],
        ["De overheid bepaalt wat er gemaakt wordt, door wie en tegen welke prijs: planeconomie.",
         "Volledige marktwerking en bijna geen regels of hulp van de overheid: vrijemarkteconomie.",
         "Marktwerking, maar ook regels en een sociaal vangnet van de overheid: sociale markteconomie."])

    p = personen(5213, 1)[0]
    b.uitleg("systemen", 3, "Heeft %s gelijk?" % p.n,
             "Heeft %s gelijk? Leg uit waarom wel of niet. Noem in je uitleg een voorbeeld van een regel van de Nederlandse overheid." % p.n,
             "Gelijk of niet, met uitleg en een voorbeeld",
             "Nee. In Nederland is er veel marktwerking, maar de overheid stuurt bij. Een voorbeeld is het minimumloon "
             "(ook goed: regels voor arbeidsomstandigheden, of uitkeringen). Nederland heeft daarom een sociale markteconomie.",
             ["nee: in Nederland stuurt de overheid bij (Nederland heeft een sociale markteconomie)",
              "een juist voorbeeld: het minimumloon, regels voor arbeidsomstandigheden of uitkeringen"],
             tekst="%s zegt: “In Nederland bepalen vraag en aanbod de prijzen. Nederland is dus een vrijemarkteconomie.”" % p.n)
    b.uitleg("systemen", 3, "Twee schoenenfabrieken",
             "Leg voor elke fabriek uit wie bepaalt hoeveel schoenen er gemaakt worden en wat een paar schoenen kost.",
             "Fabriek A en fabriek B",
             "Fabriek A: de overheid bepaalt hoeveel schoenen de fabriek maakt en wat ze kosten. "
             "Fabriek B: de fabriek kiest zelf hoeveel schoenen zij maakt. De prijs wordt bepaald door vraag en aanbod.",
             ["fabriek A (planeconomie): de overheid bepaalt de hoeveelheid en de prijs",
              "fabriek B (vrijemarkteconomie): niet de overheid, maar de fabriek kiest zelf hoeveel zij maakt; de prijs komt door vraag en aanbod"],
             tekst="Fabriek A staat in een land met een planeconomie. Fabriek B staat in een land met een vrijemarkteconomie. Beide fabrieken maken schoenen.")
    b.mc("systemen", 3, "Een land schaft het minimumloon en alle uitkeringen af. Bedrijven mogen nog steeds zelf kiezen wat ze maken. Op welke soort economie gaat dit land meer lijken?",
         "Op een vrijemarkteconomie, want de overheid stuurt bijna niet meer",
         ["Op een planeconomie, want de overheid bepaalt nu bijna alles zelf", "Op een sociale markteconomie, want bedrijven kiezen nog steeds zelf",
          "Op een planeconomie, want er is geen sociaal vangnet meer"],
         "Het minimumloon en uitkeringen horen bij de sturing en het sociale vangnet van de overheid. Zonder die regels stuurt de overheid bijna niets meer. Dat past bij een vrijemarkteconomie.")
    b.mc("systemen", 3, "Stel: heel veel mensen zoeken werk als bezorger. Het aanbod van werknemers is dus groot. Toch kan het loon in Nederland niet steeds verder dalen. Hoe komt dat?",
         "De overheid heeft een minimumloon vastgesteld",
         ["De overheid bepaalt in Nederland alle lonen zelf", "Vraag en aanbod hebben nooit invloed op het loon",
          "De overheid betaalt het loon van alle bezorgers"],
         "Is het aanbod groot, dan daalt de prijs. Bij werk is dat het loon. Maar in een sociale markteconomie stuurt de overheid bij: het loon mag niet lager zijn dan het minimumloon.")
    b.mc("systemen", 3, "Amerika wordt vaak een vrijemarkteconomie genoemd. Toch heft de overheid daar belasting en geeft zij subsidies. Wat laat dat zien?",
         "Ook in Amerika stuurt de overheid de economie bij",
         ["Amerika heeft in het echt een volledige planeconomie", "In Amerika bepaalt de overheid de prijs van alles",
          "In Amerika is er helemaal geen marktwerking meer"],
         "Met belastingen en subsidies stuurt een overheid de economie bij. Een volledig vrije markteconomie bestaat nergens, ook niet in Amerika.")
    b.gf("systemen", 3, [("Veel marktwerking en ook een minimumloon: dat past bij een sociale markteconomie.", True),
                         ("In een vrijemarkteconomie zorgt de overheid voor een groot sociaal vangnet.", False),
                         ("Een land waar de overheid een minimumloon vaststelt, heeft altijd een planeconomie.", False),
                         ("In een planeconomie hoeft een fabriek niet te concurreren, want de overheid bepaalt wie wat maakt.", True)],
         ["Marktwerking en ook sturing van de overheid, zoals een minimumloon: sociale markteconomie. Nederland is daar een voorbeeld van.",
          "Een sociaal vangnet past bij een sociale markteconomie. In een vrijemarkteconomie stuurt de overheid weinig tot niets.",
          "In een planeconomie bepaalt de overheid wat er gemaakt wordt en door wie. Er is dus geen concurrentie."])
    b.indeel("systemen", 3, "Lees goed: welke economie?", "In elke situatie staan twee kenmerken. Kies de soort economie die bij allebei past.", SYS, [
        ("Bedrijven concurreren fel met elkaar. Wie ziek wordt, krijgt een uitkering van de overheid.", 2),
        ("Bedrijven concurreren fel met elkaar. Wie ziek wordt, krijgt niets van de overheid.", 1),
        ("De overheid maakt een plan voor vijf jaar. Daarin staat wat en hoeveel de fabrieken moeten maken.", 0),
        ("Een winkelier kiest zelf zijn prijzen. Hij moet zijn personeel wel minstens het minimumloon betalen.", 2),
        ("Iedereen krijgt hetzelfde inkomen. De overheid bepaalt wat er in de winkels ligt.", 0),
        ("Vraag en aanbod bepalen het loon. Er is geen minimumloon.", 1)],
        ["Concurrentie of eigen prijzen, en ook een uitkering of een minimumloon: sociale markteconomie.",
         "Concurrentie zonder sociaal vangnet of minimumloon: vrijemarkteconomie.",
         "Een vijfjarenplan, hetzelfde inkomen en een overheid die alles bepaalt: planeconomie."])


# ------------------------------------------------------------------ CBS, CPB en SER
def advies(b):
    b.mc("advies", 1, "Waar staat de afkorting CBS voor?",
         "Centraal Bureau voor de Statistiek",
         ["Centraal Bureau voor de Staatsschuld", "Centraal Bureau voor Belasting en Sparen", "Centrale Bank voor Sparen en Lenen"],
         "CBS betekent Centraal Bureau voor de Statistiek. Het CBS verzamelt cijfers.")
    b.mc("advies", 1, "De overheid wil weten met hoeveel mensen de bevolking vorig jaar is gegroeid. Welke instelling heeft dat geteld?",
         "Het CBS", ["Het CPB", "De SER", "De Tweede Kamer"],
         "Het CBS (Centraal Bureau voor de Statistiek) verzamelt cijfers, bijvoorbeeld over de bevolking en over de economie.")
    b.mc("advies", 1, "Aan wie geeft de SER advies?",
         "Aan de regering", ["Aan de banken", "Aan de rechters", "Aan het CBS"],
         "In de Sociaal-Economische Raad (SER) geven werkgevers, werknemers en deskundigen samen advies aan de regering.")
    b.mc("advies", 1, "Wat doet het Centraal Planbureau (CPB) met de verkiezingsbeloftes van politieke partijen?",
         "Doorrekenen wat de gevolgen zijn",
         ["Bepalen welke partij mag meedoen", "Uitvoeren na de verkiezingen", "Betalen met belastinggeld"],
         "Het CPB rekent verkiezingsbeloftes en plannen door. Zo zie je wat de gevolgen van een plan zijn.")
    b.gf("advies", 1, [("Het CBS verzamelt cijfers.", True),
                       ("In de SER zitten alleen ministers.", False),
                       ("Het CBS rekent verkiezingsbeloftes door.", False),
                       ("CPB betekent Centraal Planbureau.", True)],
         ["Het CBS verzamelt cijfers. Het CPB (Centraal Planbureau) rekent plannen en verkiezingsbeloftes door.",
          "In de SER zitten werkgevers, werknemers en deskundigen."])
    b.indeel("advies", 1, "Wie doet wat?", "Kies bij elke taak de juiste instelling.", ADV, [
        ("Verzamelt cijfers over de economie.", 0),
        ("Rekent verkiezingsbeloftes door.", 1),
        ("Werkgevers en werknemers geven hier samen advies.", 2),
        ("Onderzoekt de gevolgen van een plan.", 1),
        ("Wil een redelijke verdeling van de inkomens.", 2),
        ("Meet hoeveel de economie is gegroeid.", 0)],
        ["CBS: verzamelt cijfers, bijvoorbeeld over de groei van de economie.",
         "CPB: rekent plannen en verkiezingsbeloftes door en onderzoekt de gevolgen.",
         "SER: werkgevers en werknemers geven samen advies. De SER wil een redelijke verdeling van de inkomens."])

    b.mc("advies", 2, "Een politieke partij belooft vlak voor de verkiezingen: “Iedereen gaat minder belasting betalen.” Welke instelling rekent deze belofte door?",
         "Het CPB", ["Het CBS", "De SER", "De Belastingdienst"],
         "Het CPB rekent verkiezingsbeloftes door en onderzoekt de gevolgen van plannen.")
    b.mc("advies", 2, "De regering wil een advies over de lonen. Zij wil dat werkgevers en werknemers daar samen over nadenken. Welke instelling geeft dat advies?",
         "De SER", ["Het CBS", "Het CPB", "De Tweede Kamer"],
         "In de SER zitten werkgevers en werknemers. Zij geven samen advies aan de overheid, bijvoorbeeld over lonen.")
    b.mc("advies", 2, "Het CBS en het CPB werken allebei met cijfers. Wat doet alleen het CPB?",
         "Doorrekenen wat een plan gaat betekenen",
         ["Tellen hoeveel mensen werkloos zijn", "Meten hoeveel de economie vorig jaar groeide", "Advies geven namens de werkgevers"],
         "Het CBS verzamelt cijfers over wat er is gebeurd. Het CPB rekent door wat de gevolgen van een plan zijn.")
    b.mc("advies", 2, "In het nieuws hoor je met hoeveel procent de economie vorig jaar is gegroeid. Welke instelling heeft dat gemeten?",
         "Het CBS", ["Het CPB", "De SER", "De gemeente"],
         "Het CBS meet de groei van de economie. Dat is de groei van het bbp.")
    b.gf("advies", 2, [("Het CBS kijkt vooral naar wat er al is gebeurd.", True),
                       ("Het CPB onderzoekt wat een plan in de toekomst kan betekenen.", True),
                       ("De SER rekent de verkiezingsbeloftes van politieke partijen door.", False),
                       ("Het CPB bestaat uit werkgevers en werknemers.", False),
                       ("De SER wil een sterke en duurzame economie.", True)],
         ["Het CBS verzamelt cijfers over wat er is gebeurd. Het CPB rekent plannen en verkiezingsbeloftes door: wat zijn de gevolgen?",
          "In de SER zitten werkgevers en werknemers (en deskundigen). De SER wil een redelijke verdeling van de inkomens en een sterke en duurzame economie."])
    b.indeel("advies", 2, "Bij wie moet je zijn?", "Kies bij elke situatie de instelling die erbij past.", ADV, [
        ("Werkgevers en werknemers zijn het eens geworden over een advies over pensioenen.", 2),
        ("Een krant zoekt cijfers over de werkloosheid van vorig jaar.", 0),
        ("De Tweede Kamer wil weten wat een plan voor meer agenten gaat kosten.", 1),
        ("Een leerling zoekt voor een werkstuk hoeveel de economie vorig jaar groeide.", 0),
        ("Een partij wil vóór de verkiezingen laten zien wat de gevolgen van haar plannen zijn.", 1),
        ("De regering vraagt advies over een redelijke verdeling van de inkomens.", 2)],
        ["Cijfers over wat er is gebeurd: het CBS.", "Een plan of verkiezingsbelofte doorrekenen: het CPB.",
         "Advies van werkgevers en werknemers samen, bijvoorbeeld over pensioenen of inkomens: de SER."])

    b.uitleg("advies", 3, "Drie instellingen, één plan",
             "Leg bij elke instelling uit wat zij bij dit plan kan doen.", "CBS, CPB en SER",
             "Het CBS levert cijfers, bijvoorbeeld over de inkomens of over de belasting die nu binnenkomt. "
             "Het CPB rekent door wat de gevolgen van het plan zijn. In de SER geven werkgevers en werknemers samen advies over het plan.",
             ["CBS: levert cijfers", "CPB: rekent door wat de gevolgen van het plan zijn", "SER: werkgevers en werknemers geven (samen) advies"],
             tekst="De regering heeft een plan: de inkomstenbelasting gaat omlaag. Zij gebruikt daarbij het CBS, het CPB en de SER.")
    b.uitleg("advies", 3, "Luisteren naar de SER",
             "De overheid luistert vaak goed naar een advies van de SER. Leg uit waarom. Gebruik in je antwoord de woorden werkgevers en werknemers.",
             "Uitleg",
             "In de SER zitten werkgevers en werknemers samen (met deskundigen). Zijn zij het eens over een advies, dan weet de overheid dat beide groepen achter dat advies staan.",
             ["in de SER zitten werkgevers en werknemers samen", "een advies van de SER wordt dus door beide groepen gesteund"])
    b.mc("advies", 3, "De regering leest twee rapporten. Rapport 1: “Vorig jaar waren er meer werklozen dan het jaar ervoor.” Rapport 2: “Wij hebben het plan doorgerekend. Als de belasting omlaag gaat, komen er meer banen bij.” Van welke instellingen komen deze rapporten?",
         "Rapport 1 van het CBS, rapport 2 van het CPB",
         ["Rapport 1 van het CPB, rapport 2 van het CBS", "Rapport 1 van het CBS, rapport 2 van de SER", "Rapport 1 van de SER, rapport 2 van het CPB"],
         "Rapport 1 gaat over cijfers van wat er is gebeurd: het CBS. Rapport 2 gaat over de gevolgen van een plan: het CPB.")
    b.mc("advies", 3, "De regering wil eerst weten hoeveel leraren er nu zijn. Daarna wil zij weten wat een plan voor meer leraren kost. Welke instellingen heeft zij nodig, in deze volgorde?",
         "Eerst het CBS, dan het CPB", ["Eerst het CPB, dan het CBS", "Eerst de SER, dan het CBS", "Eerst het CPB, dan de SER"],
         "Het CBS heeft de cijfers: hoeveel leraren zijn er nu? Het CPB rekent het plan door: wat kost het en wat zijn de gevolgen?")
    b.gf("advies", 3, [("Het CPB beslist of een plan van de Tweede Kamer doorgaat.", False),
                       ("Het CBS en het CPB zijn instellingen van de overheid.", True),
                       ("De SER is onafhankelijk van de overheid.", True),
                       ("Het CBS rekent uit wat een verkiezingsbelofte gaat kosten.", False)],
         ["Het CBS en het CPB zijn overheidsinstellingen. De SER is onafhankelijk.",
          "Het CPB rekent plannen door, maar beslist niet. Verkiezingsbeloftes doorrekenen doet het CPB, niet het CBS."])
    b.indeel("advies", 3, "Lees goed: CBS, CPB of SER?", "Kies bij elke situatie de instelling die erbij past.", ADV, [
        ("Een partij belooft goedkopere treinkaartjes. Wat zijn daarvan de gevolgen?", 1),
        ("Hoeveel mensen hadden vorig jaar een uitkering?", 0),
        ("Werkgevers willen dat mensen langer doorwerken, werknemers niet. Zij zoeken samen naar één advies.", 2),
        ("Was het bbp vorig jaar groter of kleiner dan het jaar ervoor?", 0),
        ("Werkgevers, werknemers en deskundigen adviseren de regering over een sterke en duurzame economie.", 2),
        ("Wat gebeurt er met de werkloosheid als de overheid extra wegen aanlegt?", 1)],
        ["Cijfers over wat er is gebeurd (uitkeringen, het bbp): het CBS.",
         "De gevolgen van een plan of belofte doorrekenen: het CPB.",
         "Werkgevers en werknemers die samen advies geven: de SER."])


# ------------------------------------------------------------------ economische groei, recessie en stimuleren
def groei(b):
    b.mc("groei", 1, "Waar staat de afkorting bbp voor?",
         "Bruto binnenlands product",
         ["Bruto buitenlands product", "Belasting binnenlandse producten", "Begroting, belasting en premies"],
         "Bbp betekent bruto binnenlands product. Dat is de totale productie in een land.")
    b.mc("groei", 1, "De economie gaat een tijd achteruit. Na hoeveel kwartalen achter elkaar spreek je van een recessie?",
         "Na twee kwartalen", ["Na één kwartaal", "Na vier kwartalen", "Na acht kwartalen"],
         "Een recessie is een daling van twee kwartalen achter elkaar.")
    b.mc("groei", 1, "Door een economische crisis verliezen veel mensen hun baan. Hoe heet deze werkloosheid?",
         "Conjuncturele werkloosheid", ["Structurele werkloosheid", "Seizoenswerkloosheid", "Frictiewerkloosheid"],
         "In een crisis kopen mensen minder. Bedrijven hebben dan minder werknemers nodig. Dat heet conjuncturele werkloosheid.")
    b.mc("groei", 1, "Bij economische groei krijgt de overheid meer vennootschapsbelasting binnen. Hoe komt dat?",
         "Bedrijven maken meer winst",
         ["Meer mensen hebben een baan", "Er zijn minder uitkeringen nodig", "Mensen betalen meer accijns"],
         "Vennootschapsbelasting is belasting over de winst van bedrijven. Bij groei maken bedrijven meer winst.")
    b.gf("groei", 1, [("Het bbp is de totale productie in een land.", True),
                      ("Bij economische groei hebben meer mensen werk.", True),
                      ("Bij economische groei wordt het bbp kleiner.", False),
                      ("Bij economische groei betaalt de overheid meer uitkeringen.", False)],
         ["Economische groei is groei van het bbp: de totale productie in een land.",
          "Bij groei werken meer mensen. De overheid betaalt dan minder uitkeringen."])
    b.indeel("groei", 1, "De economie groeit", "De economie van een land groeit. Kies bij elk onderdeel: stijgt het of daalt het?", OMH, [
        ("Het aantal mensen met werk", 0),
        ("De winst van bedrijven", 0),
        ("Het aantal uitkeringen", 1),
        ("De opbrengst van de loonbelasting", 0),
        ("De werkloosheid", 1),
        ("De opbrengst van de btw", 0)],
        ["Bij groei werken meer mensen: minder werkloosheid, minder uitkeringen en meer loonbelasting.",
         "Bedrijven maken meer winst en mensen kopen meer. De overheid krijgt meer vennootschapsbelasting, btw en accijns binnen."])
    b.indeel("groei", 1, "Stimuleren of niet?", "Het gaat slecht met de economie. Kies bij elke maatregel: stimuleert de overheid zo de economie, of niet?", STIM, [
        ("Nieuwe wegen en bruggen laten aanleggen", 0),
        ("De inkomstenbelasting verhogen", 1),
        ("De inkomstenbelasting verlagen", 0),
        ("Subsidie geven aan bedrijven", 0),
        ("Stoppen met subsidies aan bedrijven", 1),
        ("Investeren in onderwijs", 0)],
        ["Zo stimuleert de overheid de economie: investeren in infrastructuur (zoals wegen en bruggen), de inkomstenbelasting verlagen, subsidie geven aan bedrijven en investeren in onderwijs.",
         "De belasting verhogen of stoppen met subsidies doet het omgekeerde."])

    b.mc("groei", 2, "Het gaat goed met de economie van een land. Er komen veel banen bij. Wat merkt de overheid daarvan?",
         "Meer belastinginkomsten en minder uitkeringen",
         ["Minder belastinginkomsten en meer uitkeringen", "Meer belastinginkomsten en meer uitkeringen",
          "Minder belastinginkomsten en minder uitkeringen"],
         "Bij groei werken meer mensen, maken bedrijven meer winst en kopen mensen meer. De overheid krijgt meer belasting binnen en hoeft minder uitkeringen te betalen.")
    b.mc("groei", 2, "Door de groei houden mensen meer geld over. Zij kopen meer producten. Waarom is dat goed voor de overheid?",
         "De overheid krijgt meer btw en accijns binnen",
         ["De overheid hoeft minder btw terug te betalen", "De overheid mag de prijzen dan zelf bepalen", "De overheid betaalt dan minder loonbelasting"],
         "Btw en accijns zitten in de prijs van producten. Kopen mensen meer, dan krijgt de overheid meer btw en accijns binnen.")
    b.mc("groei", 2, "Het is recessie. Winkels verkopen weinig. De overheid wil dat mensen meer geld overhouden om uit te geven. Welke maatregel past daarbij?",
         "De inkomstenbelasting verlagen",
         ["De inkomstenbelasting verhogen", "De accijns op benzine verhogen", "De subsidies aan bedrijven stoppen"],
         "Bij een lagere inkomstenbelasting houden mensen meer geld over. Hun koopkracht stijgt en zij kunnen meer kopen.")
    b.mc("groei", 2, "Wanneer wordt een recessie een economische crisis genoemd?",
         "Als de krimp langer dan twee kwartalen duurt",
         ["Als de krimp korter dan twee kwartalen duurt", "Als de prijzen twee kwartalen lang stijgen", "Als het bbp twee kwartalen lang groeit"],
         "Een recessie is een daling van twee kwartalen achter elkaar. Duurt de krimp langer dan twee kwartalen, dan spreek je van een economische crisis.")
    b.gf("groei", 2, [("Maken bedrijven meer winst, dan krijgt de overheid meer vennootschapsbelasting binnen.", True),
                      ("Hebben meer mensen werk, dan krijgt de overheid minder loonbelasting binnen.", False),
                      ("Kopen mensen meer, dan krijgt de overheid meer btw binnen.", True),
                      ("Een economische crisis kan leiden tot conjuncturele werkloosheid.", True),
                      ("Bij een recessie gaat het twee kwartalen achter elkaar beter met de economie.", False)],
         ["Meer winst: meer vennootschapsbelasting. Meer mensen met werk: meer loonbelasting. Meer kopen: meer btw en accijns.",
          "Een recessie is een daling van twee kwartalen achter elkaar. Een crisis kan leiden tot conjuncturele werkloosheid."])
    b.indeel("groei", 2, "Welke belasting levert meer op?",
             "Bij economische groei krijgt de overheid meer belasting binnen. Kies bij elke oorzaak de belasting die daardoor meer oplevert.", BEL, [
                 ("Bedrijven maken meer winst.", 1),
                 ("Meer mensen hebben een baan en verdienen loon.", 0),
                 ("Mensen kopen meer producten in de winkel.", 2),
                 ("Er wordt meer benzine getankt.", 2),
                 ("Een fabriek neemt 200 nieuwe werknemers aan. Zij krijgen loon.", 0),
                 ("De winst van een bouwbedrijf is hoger dan vorig jaar.", 1)],
             ["Meer mensen werken: meer loonbelasting.", "Meer winst voor bedrijven: meer vennootschapsbelasting.",
              "Meer kopen: meer btw en accijns. Op benzine zit accijns."])
    b.indeel("groei", 2, "Welke maatregel is dit?",
             "Het is recessie. De overheid stimuleert de economie. Kies bij elke situatie de maatregel die erbij past.", MAATR, [
                 ("Er komt een nieuwe brug over de rivier.", 0),
                 ("Een fabriek krijgt geld van de overheid voor een nieuwe machine.", 2),
                 ("Werknemers houden elke maand meer over van hun loon.", 1),
                 ("Mensen betalen minder belasting over hun inkomen en kunnen meer kopen.", 1),
                 ("De overheid laat het spoor tussen twee steden vernieuwen.", 0),
                 ("Een bedrijf dat investeert, krijgt een deel van de kosten terug van de overheid.", 2)],
             ["Bruggen, wegen en spoor zijn infrastructuur.", "Bij een lagere inkomstenbelasting houden mensen meer over: meer koopkracht.",
              "Geld van de overheid voor een bedrijf: subsidie."])

    b.uitleg("groei", 3, "Fabrieken sluiten",
             "Leg uit wat dit betekent voor de inkomsten van de overheid en voor de uitgaven van de overheid.",
             "Inkomsten en uitgaven",
             "De inkomsten dalen. Mensen zonder baan verdienen geen loon, dus de overheid krijgt minder loonbelasting. "
             "(Ook goed: bedrijven maken minder winst, dus minder vennootschapsbelasting. Of: mensen kopen minder, dus minder btw en accijns.) "
             "De uitgaven stijgen, want de overheid moet meer uitkeringen betalen.",
             ["inkomsten dalen: minder belasting (loonbelasting, vennootschapsbelasting, btw of accijns)", "uitgaven stijgen: meer uitkeringen"],
             tekst="In een land gaat het slecht met de economie. Veel fabrieken sluiten. Duizenden mensen verliezen hun baan.")
    b.uitleg("groei", 3, "Een nieuwe spoorlijn",
             "Leg in stappen uit hoe dit de economie stimuleert. Gebruik de woorden werk en kopen.",
             "Uitleg in stappen",
             "Voor de aanleg zijn veel werknemers nodig. Er komt dus meer werk en de werkloosheid daalt. "
             "Deze mensen verdienen loon en gaan meer kopen. Bedrijven verkopen meer en gaan meer produceren.",
             ["door de aanleg komt er meer werk (minder werkloosheid)",
              "die mensen verdienen loon en kopen meer, waardoor bedrijven meer gaan produceren"],
             tekst="Het is recessie. De overheid besluit een nieuwe spoorlijn aan te leggen.")
    b.mc("groei", 3, "In een recessie kopen mensen minder. Hoe leidt dat tot conjuncturele werkloosheid?",
         "Bedrijven verkopen minder en ontslaan mensen",
         ["Machines nemen het werk van werknemers over", "Werknemers zitten even tussen twee banen in", "In de winter is er buiten minder werk te doen"],
         "Kopen mensen minder, dan verkopen en maken bedrijven minder. Zij hebben minder werknemers nodig. Dat is conjuncturele werkloosheid.")
    b.mc("groei", 3, "De overheid verlaagt de inkomstenbelasting om de economie te stimuleren. Hier staan drie gevolgen. 1: Winkels verkopen meer. 2: Mensen houden meer geld over van hun loon. 3: Bedrijven gaan meer produceren. Wat is de goede volgorde?",
         "2, dan 1, dan 3", ["1, dan 2, dan 3", "3, dan 1, dan 2", "1, dan 3, dan 2"],
         "Door de lagere belasting houden mensen meer geld over (2). Zij kopen meer, dus winkels verkopen meer (1). Daardoor gaan bedrijven meer produceren (3).")
    b.mc("groei", 3, "De economie van een land krimpt al anderhalf jaar. Wat past daarbij?",
         "Een economische crisis en meer werkloosheid",
         ["Een economische crisis en minder werkloosheid", "Economische groei en meer werkloosheid", "Economische groei en minder werkloosheid"],
         "Anderhalf jaar is zes kwartalen. Een krimp van langer dan twee kwartalen is een economische crisis. Bedrijven hebben dan minder werknemers nodig: de conjuncturele werkloosheid stijgt.")
    b.gf("groei", 3, [("De overheid moet meer geld uitgeven aan uitkeringen.", False),
                      ("De overheid krijgt meer belasting binnen, ook als zij de belastingen niet verhoogt.", True),
                      ("De kans op conjuncturele werkloosheid wordt groter.", False),
                      ("Doordat mensen meer kopen, stijgt de opbrengst van de btw en de accijns.", True)],
         ["Bij groei werken meer mensen, maken bedrijven meer winst en kopen mensen meer. Daardoor komt er meer belasting binnen, ook zonder hogere belastingen.",
          "Er zijn minder uitkeringen nodig. Conjuncturele werkloosheid hoort juist bij een recessie of crisis."],
         tekst="De economie van een land groeit al een paar jaar.")
    b.indeel("groei", 3, "Lees goed: groei of krimp?", "Let op of de economie groeit of krimpt. Kies bij elke situatie: stijgt het of daalt het?", OMH, [
        ("De economie groeit. Wat doet de opbrengst van de vennootschapsbelasting?", 0),
        ("De economie krimpt. Wat doet het bedrag dat de overheid aan uitkeringen betaalt?", 0),
        ("De economie krimpt. Wat doet de opbrengst van de btw?", 1),
        ("De economie groeit. Wat doet het bedrag dat de overheid aan uitkeringen betaalt?", 1),
        ("De economie krimpt. Wat doet de opbrengst van de loonbelasting?", 1),
        ("De economie groeit. Wat doet de opbrengst van de accijns?", 0)],
        ["Groei: meer werk, meer winst en meer kopen. De belastingen leveren meer op en er zijn minder uitkeringen nodig.",
         "Krimp: het omgekeerde. De belastingen leveren minder op en de overheid betaalt meer uitkeringen."])


# ------------------------------------------------------------------ rekenen met het bbp
FORM_BBP = "Je berekent hoeveel miljard euro een percentage van het bbp is."
FORM_NO = "Je berekent met hoeveel procent het bbp tussen twee jaren is veranderd."
FM_PCT = F_PCT + " (het totaal is hier het oude bbp)"
FM_NO = "%s (ook goed: %s, met de groei of krimp als deel en het oude bbp als geheel)" % (F_NO, F_DEEL)


def mld(x):
    """Bedrag in miljarden in een tekst: €800 miljard of €1.123,1 miljard."""
    return "€" + g(x) + " miljard"


def mln(x):
    return "€" + g(x) + " miljoen"


def nm(x, label, **kw):
    """Antwoordveld in miljard euro."""
    return num(x, label, eenh="miljard €", tol=0.05, **kw)


def rond1(x):
    return x == rnd(x, 1)


def factor(p, krimp):
    """De groeifactor: 1,021 bij 2,1% groei en 0,99 bij 1% krimp."""
    return 1 - p / 100 if krimp else 1 + p / 100


def met_factor(B, p, krimp):
    """De dia's van de docent rekenen het nieuwe bbp met de groeifactor uit. Die berekening is ook goed."""
    N = B * factor(p, krimp)
    return "%s × %s = %s en %s" % (g(B), g(factor(p, krimp)), g(N),
                                    "%s − %s = %s" % ((g(B), g(N), g(B - N)) if krimp else (g(N), g(B), g(N - B))))


def bbp1(b):
    """1 ster: de basisformule met ronde getallen, daarna het nieuwe bbp."""
    r = random.Random(5241)
    zinnen = ["Het bbp van een land is %s. Het jaar daarna %s de economie met %s.",
              "Een land heeft een bbp van %s. In een jaar %s de economie met %s.",
              "Vorig jaar was het bbp van een land %s. Dit jaar %s de economie met %s."]
    krimpt = [False, False, True, False, True, False]
    while True:
        BS = r.sample([D(x) for x in (300, 400, 500, 600, 700, 800, 900, 1000, 1200)], 6)   # elke opgave een ander bbp
        pg, pk = r.sample([D(x) for x in (1, 2, 3, 4, 5)], 4), r.sample([D(x) for x in (1, 2, 3)], 2)
        PS = [pk.pop() if k else pg.pop() for k in krimpt]
        # 700 en 800 met 3% kunnen ook in de rekentrainer van de leeromgeving voorkomen
        if not any(B in (D(700), D(800)) and p == 3 for B, p in zip(BS, PS)):
            break
    for i, (krimp, B, p) in enumerate(zip(krimpt, BS, PS)):
        G = B * p / 100
        N = B - G if krimp else B + G
        ww, zn, teken = ("krimpt", "krimp", "−") if krimp else ("groeit", "groei", "+")
        b.reken("bbp", 1, "De economie %s" % ww, [
            deel("a", "Bereken met hoeveel miljard euro het bbp %s." % ww,
                 [form(FM_PCT, FORM_BBP),
                  ber("Het bbp van een land is %s. De economie %s met %s. Bereken met hoeveel miljard euro het bbp %s." % (mld(B), ww, pc(p), ww),
                      "(%s : 100) × %s = %s (ook goed: %s)" % (g(p), g(B), g(G), met_factor(B, p, krimp))),
                  nm(G, "%s van het bbp" % zn.capitalize(), abs_=krimp)],
                 ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(B), mld(G))]),
            deel("b", "Hoe groot is het bbp na de %s?" % zn, [nm(N, "Nieuw bbp")],
                 ["Nieuw bbp = oud bbp %s %s" % (teken, zn), "%s %s %s = %s" % (g(B), teken, g(G), mld(N))])],
            tekst=zinnen[i % 3] % (mld(B), ww, pc(p)))


def bbp2(b):
    """2 sterren: lastigere getallen, en de groei of krimp in procenten tussen twee jaren."""
    r = random.Random(5242)
    # geen bbp tussen 700 en 820: daarmee rekent de rekentrainer van de leeromgeving al
    BB = [425, 475, 525, 575, 640, 675, 825, 840, 850, 875, 925, 950, 960, 1050, 1125, 1150, 1250, 1350]
    PP = ["0.4", "0.6", "0.8", "1.2", "1.4", "1.5", "1.6", "1.8", "2.2", "2.4", "2.5", "2.6", "2.8", "3.2", "3.5"]
    gezien = set()
    # soort 1: een percentage van het bbp, daarna het nieuwe bbp
    for i, krimp in enumerate([False, True, False]):
        while True:
            B, p = D(r.choice(BB)), D(r.choice(PP))
            G = B * p / 100
            if rond1(G) and B not in gezien and (p <= D("2.5") or not krimp):
                gezien.add(B)
                break
        N = B - G if krimp else B + G
        if krimp:
            titel = "Het gaat slecht met de economie"
            tekst = "Het bbp van een land is %s. Het gaat slecht met de economie. In een jaar krimpt de economie met %s." % (mld(B), pc(p))
            va, vb, la = "Bereken met hoeveel miljard euro het bbp krimpt.", "Hoe groot is het bbp na de krimp?", "Krimp van het bbp"
            bv = "Het bbp van een land is %s. De economie krimpt met %s. Bereken met hoeveel miljard euro het bbp krimpt." % (mld(B), pc(p))
            ub = ["Nieuw bbp = oud bbp − krimp", "%s − %s = %s" % (g(B), g(G), mld(N))]
        else:
            titel = "De verwachting voor volgend jaar"
            tekst = "Het bbp van een land is dit jaar %s. De verwachting is dat de economie volgend jaar met %s groeit." % (mld(B), pc(p))
            va, vb, la = "Bereken de verwachte groei in miljard euro.", "Hoe groot is het bbp volgend jaar volgens de verwachting?", "Groei van het bbp"
            bv = "Het bbp van een land is %s. De economie groeit met %s. Bereken de groei in miljard euro." % (mld(B), pc(p))
            ub = ["Nieuw bbp = oud bbp + groei", "%s + %s = %s" % (g(B), g(G), mld(N))]
        b.reken("bbp", 2, titel, [
            deel("a", va, [form(FM_PCT, FORM_BBP),
                           ber(bv, "(%s : 100) × %s = %s (ook goed: %s)" % (g(p), g(B), g(G), met_factor(B, p, krimp))),
                           nm(G, la, abs_=krimp)],
                 ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(B), mld(G))]),
            deel("b", vb, [nm(N, "Nieuw bbp")], ub)],
            tekst=tekst)
    # soort 2: de groei of krimp in procenten tussen twee jaren
    zinnen = ["Vorig jaar was het bbp van een land %s. Dit jaar is het bbp %s.",
              "Een land had in het ene jaar een bbp van %s. Een jaar later was het bbp %s.",
              "Twee jaar geleden was het bbp van een land %s. Een jaar later was het bbp %s."]
    for i, krimp in enumerate([False, False, True]):
        while True:
            B, d = D(r.choice(BB)), D(r.randrange(7, 34))
            N = B - d if krimp else B + d
            ruw = (N - B) / B * 100
            P = rnd(ruw, 1)
            # de uitkomst is niet rond (afronden is dus nodig) en ligt niet vlak bij een afrondgrens:
            # ook het niet afgeronde antwoord valt zo binnen de marge van het antwoordveld
            if B not in gezien and D("0.8") <= abs(P) <= D("4.2") and P != rnd(P, 0) and D(0) < abs(ruw - P) <= D("0.035"):
                gezien.add(B)
                break
        if krimp:
            b.reken("bbp", 2, "Het bbp is kleiner geworden", [
                deel("a", "Met hoeveel miljard euro is het bbp gekrompen?", [nm(d, "Krimp van het bbp", abs_=True)],
                     ["oud − nieuw = %s − %s = %s" % (g(B), g(N), mld(d))]),
                deel("b", "Bereken met hoeveel procent het bbp is gekrompen. Rond af op 1 decimaal.",
                     [form(FM_NO, FORM_NO),
                      ber("Het bbp van een land gaat van %s naar %s. Bereken met hoeveel procent het bbp is gekrompen." % (mld(B), mld(N)),
                          "(%s − %s) : %s × 100 = %s, dus %s gekrompen (ook goed: (%s : %s) × 100)" % (g(N), g(B), g(B), g(P, 1), pc(abs(P), 1), g(d), g(B))),
                      num(abs(P), "Krimp van het bbp", eenh="%", tol=0.05, abs_=True)],
                     ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (g(N), g(B), g(B), pc(P, 1)),
                      "De uitkomst is negatief: het bbp is %s gekrompen." % pc(abs(P), 1)])],
                tekst=zinnen[i] % (mld(B), mld(N)))
        else:
            b.reken("bbp", 2, "Hoeveel procent groei?", [
                deel("a", "Met hoeveel miljard euro is het bbp gegroeid?", [nm(d, "Groei van het bbp")],
                     ["nieuw − oud = %s − %s = %s" % (g(N), g(B), mld(d))]),
                deel("b", "Bereken de groei van het bbp in procenten. Rond af op 1 decimaal.",
                     [form(FM_NO, FORM_NO),
                      ber("Het bbp van een land gaat van %s naar %s. Bereken de groei in procenten." % (mld(B), mld(N)),
                          "(%s − %s) : %s × 100 = %s (ook goed: (%s : %s) × 100)" % (g(N), g(B), g(B), g(P, 1), g(d), g(B))),
                      num(P, "Groei van het bbp", eenh="%", tol=0.05)],
                     ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (g(N), g(B), g(B), pc(P, 1))])],
                tekst=zinnen[i] % (mld(B), mld(N)))


def bbp3(b):
    """3 sterren: twee stappen. Twee jaren na elkaar, miljoen en miljard, twee landen vergelijken, terugrekenen."""
    r = random.Random(5243)
    # soort 1: twee jaren na elkaar (het tweede jaar reken je met het nieuwe bbp)
    gezien = set()
    for k1, k2 in [(False, False), (True, False)]:
        while True:
            B = D(r.choice([400, 500, 600, 900, 1000, 1200]))
            p1 = D(r.choice(["1.5", "2", "2.5", "3"] if not k1 else ["1", "2", "2.5"]))
            p2 = D(r.choice(["0.5", "1", "1.5", "2"]))
            G1 = B * p1 / 100
            N1 = B - G1 if k1 else B + G1
            G2 = N1 * p2 / 100
            N2 = N1 - G2 if k2 else N1 + G2
            # wie in het tweede jaar met het oude bbp rekent, moet buiten de marge van het antwoordveld vallen
            fout_oud = abs(G1 * p2 / 100)
            if B not in gezien and rond1(G1) and rond1(G2) and p1 != p2 and G2 != rnd(G2, 0) and fout_oud >= D("0.1"):
                gezien.add(B)
                break
        w1, t1 = ("krimpt", "−") if k1 else ("groeit", "+")
        w2, t2 = ("krimpt", "−") if k2 else ("groeit", "+")
        z1, z2 = ("Krimp" if k1 else "Groei"), ("Krimp" if k2 else "Groei")
        V = N2 - B
        if k1:
            slot = deel("c", "Is het bbp na deze twee jaar groter of kleiner dan aan het begin? Hoeveel miljard euro is het verschil?",
                        [keuze("Het bbp is nu", ["groter dan aan het begin", "kleiner dan aan het begin"], 0 if V > 0 else 1),
                         nm(abs(V), "Verschil", abs_=True)],
                        ["%s − %s = %s" % (g(max(N2, B)), g(min(N2, B)), mld(abs(V))),
                         "Het bbp is nu %s %s dan aan het begin." % (mld(abs(V)), "groter" if V > 0 else "kleiner")])
        else:
            slot = deel("c", "Met hoeveel miljard euro is het bbp in deze twee jaar samen gegroeid?", [nm(V, "Groei in twee jaar")],
                        ["%s − %s = %s" % (g(N2), g(B), mld(V)), "Of: %s + %s = %s" % (g(G1), g(G2), mld(G1 + G2))])
        b.reken("bbp", 3, "Eerst krimp, dan groei" if k1 else "Twee jaar groei", [
            deel("a", "Bereken het bbp na het eerste jaar.",
                 [ber("Het bbp van een land is %s. De economie %s met %s. Bereken het nieuwe bbp." % (mld(B), w1, pc(p1)),
                      "(%s : 100) × %s = %s, %s %s %s = %s (ook goed: %s × %s = %s)"
                      % (g(p1), g(B), g(G1), g(B), t1, g(G1), g(N1), g(B), g(factor(p1, k1)), g(N1))),
                  nm(N1, "Bbp na het eerste jaar")],
                 ["%s: (%s : 100) × %s = %s" % (z1, g(p1), g(B), mld(G1)), "%s %s %s = %s" % (g(B), t1, g(G1), mld(N1))]),
            deel("b", "Bereken het bbp na het tweede jaar.",
                 [ber("Het bbp van een land is %s. De economie %s met %s. Bereken het nieuwe bbp." % (mld(N1), w2, pc(p2)),
                      "(%s : 100) × %s = %s, %s %s %s = %s (ook goed: %s × %s = %s)"
                      % (g(p2), g(N1), g(G2), g(N1), t2, g(G2), g(N2), g(N1), g(factor(p2, k2)), g(N2))),
                  nm(N2, "Bbp na het tweede jaar")],
                 ["Let op: je rekent nu met het bbp van na het eerste jaar.",
                  "%s: (%s : 100) × %s = %s" % (z2, g(p2), g(N1), mld(G2)), "%s %s %s = %s" % (g(N1), t2, g(G2), mld(N2))]),
            slot],
            tekst="Het bbp van een land is %s. In het eerste jaar %s de economie met %s. In het tweede jaar %s de economie met %s."
                  % (mld(B), w1, pc(p1), w2, pc(p2)))
    # soort 2: rekenen met miljoen en miljard (1 miljard = 1.000 miljoen), in twee richtingen
    for naar_procent, krimp in ((True, False), (False, True)):
        while True:
            B = heel(r, 250, 950, 50)
            p = D(r.choice(["0.4", "0.6", "0.8", "1.2", "1.4", "1.6", "1.8", "2.4"]))
            G = B * p / 100
            # niet 700, 750 of 800: die staan al in de rekentrainer of in het pennenspel van de docent
            if B not in gezien and B not in (700, 750, 800) and rond1(G) and G != rnd(G, 0):
                gezien.add(B)
                break
        M = G * 1000
        ww, zn = ("krimpt", "krimp") if krimp else ("groeit", "groei")
        if naar_procent:
            # eerst van miljoen naar miljard, dan het percentage
            b.reken("bbp", 3, "Van miljoen naar procent", [
                deel("a", "Reken %s om naar miljard euro." % mln(M),
                     [ber("Reken %s om naar miljard euro." % mln(M), "%s : 1.000 = %s" % (g(M), g(G))),
                      nm(G, "%s van het bbp" % zn.capitalize(), abs_=krimp)],
                     ["1 miljard = 1.000 miljoen. Van miljoen naar miljard: gedeeld door 1.000.", "%s : 1.000 = %s" % (g(M), mld(G))]),
                deel("b", "Bereken de %s van het bbp in procenten." % zn,
                     [ber("Het bbp van een land is %s. Het bbp %s met %s. Bereken de %s in procenten." % (mld(B), ww, mld(G), zn),
                          "(%s : %s) × 100 = %s" % (g(G), g(B), g(p))),
                      num(p, "%s van het bbp" % zn.capitalize(), eenh="%", tol=0.05, abs_=krimp)],
                     ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(G), g(B), pc(p))])],
                tekst="Het bbp van een land is %s. In een jaar %s het bbp met %s." % (mld(B), ww, mln(M)))
        else:
            # eerst het percentage in miljard euro, dan van miljard naar miljoen
            b.reken("bbp", 3, "Van procent naar miljoen", [
                deel("a", "Bereken met hoeveel miljard euro het bbp %s." % ww,
                     [ber("Het bbp van een land is %s. De economie %s met %s. Bereken met hoeveel miljard euro het bbp %s." % (mld(B), ww, pc(p), ww),
                          "(%s : 100) × %s = %s (ook goed: %s)" % (g(p), g(B), g(G), met_factor(B, p, krimp))),
                      nm(G, "%s in miljard euro" % zn.capitalize(), abs_=krimp)],
                     ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(B), mld(G))]),
                deel("b", "Reken dit bedrag om naar miljoen euro.",
                     [ber("Reken %s om naar miljoen euro." % mld(G), "%s × 1.000 = %s" % (g(G), g(M))),
                      num(M, "%s in miljoen euro" % zn.capitalize(), eenh="miljoen €", tol=0.5, abs_=krimp)],
                     ["1 miljard = 1.000 miljoen. Van miljard naar miljoen: keer 1.000.", "%s × 1.000 = %s" % (g(G), mln(M))])],
                tekst="Het bbp van een land is %s. In een jaar %s de economie met %s." % (mld(B), ww, pc(p)))
    # soort 3: twee landen vergelijken (het hoogste percentage is niet de meeste euro's)
    while True:
        Bg, pg = D(r.choice([600, 900, 1000, 1200, 1300, 1400, 1500])), D(r.choice(["1", "1.5", "2"]))
        Bk, pk = heel(r, 150, 400, 50), D(r.choice(["2.5", "3", "3.5", "4"]))
        Gg, Gk = Bg * pg / 100, Bk * pk / 100
        if rond1(Gg) and rond1(Gk) and Gg - Gk >= 2 and Bg not in gezien and Bk not in gezien:
            gezien.update((Bg, Bk))
            break
    grootA = r.random() < 0.5
    (BA, pA, GA), (BB_, pB, GB) = ((Bg, pg, Gg), (Bk, pk, Gk)) if grootA else ((Bk, pk, Gk), (Bg, pg, Gg))
    b.reken("bbp", 3, "Twee landen vergelijken", [
        deel("a", "Bereken de groei van land A in miljard euro.",
             [ber("Het bbp van land A is %s. De economie groeit met %s. Bereken de groei in miljard euro." % (mld(BA), pc(pA)),
                  "(%s : 100) × %s = %s" % (g(pA), g(BA), g(GA))), nm(GA, "Groei land A")],
             ["(%s : 100) × %s = %s" % (g(pA), g(BA), mld(GA))]),
        deel("b", "Bereken de groei van land B in miljard euro.",
             [ber("Het bbp van land B is %s. De economie groeit met %s. Bereken de groei in miljard euro." % (mld(BB_), pc(pB)),
                  "(%s : 100) × %s = %s" % (g(pB), g(BB_), g(GB))), nm(GB, "Groei land B")],
             ["(%s : 100) × %s = %s" % (g(pB), g(BB_), mld(GB))]),
        deel("c", "In welk land groeit het bbp met de meeste euro's? Hoeveel miljard euro is het verschil?",
             [keuze("De meeste euro's groei in", ["land A", "land B"], 0 if GA > GB else 1), nm(abs(GA - GB), "Verschil")],
             ["%s − %s = %s" % (g(max(GA, GB)), g(min(GA, GB)), mld(abs(GA - GB))),
              "Land %s heeft het hoogste percentage. Toch groeit land %s met meer euro's, want het bbp van dat land is veel groter."
              % (("B", "A") if grootA else ("A", "B"))])],
        tekst="Land A heeft een bbp van %s. De economie groeit daar met %s. Land B heeft een bbp van %s. De economie groeit daar met %s."
              % (mld(BA), pc(pA), mld(BB_), pc(pB)))
    # soort 4: terugrekenen naar het bbp vóór de groei
    while True:
        B, p = heel(r, 350, 950, 50), D(r.choice(["2", "3", "4", "5"]))
        G = B * p / 100
        if rond1(G) and rond1(B / 100) and B not in gezien:
            break
    N = B + G
    b.reken("bbp", 3, "Terug naar het oude bbp", [
        deel("a", "Het bbp vóór de groei is 100%. Hoeveel procent is het bbp na de groei?", [num(100 + p, "Bbp na de groei", eenh="%", tol=0.05)],
             ["100 + %s = %s" % (g(p), pc(100 + p))]),
        deel("b", "Bereken het bbp vóór de groei.",
             [ber("Na een groei van %s is het bbp van een land %s. Bereken het bbp vóór de groei." % (pc(p), mld(N)),
                  "%s : %s × 100 = %s (ook goed: %s : %s = %s)" % (g(N), g(100 + p), g(B), g(N), g(factor(p, False)), g(B))),
              nm(B, "Bbp vóór de groei")],
             ["%s = %s" % (pc(100 + p), mld(N)), "1%% = %s : %s = %s" % (g(N), g(100 + p), mld(N / (100 + p))),
              "100%% = %s × 100 = %s" % (g(N / (100 + p)), mld(B))]),
        deel("c", "Met hoeveel miljard euro is het bbp gegroeid?", [nm(G, "Groei van het bbp")],
             ["%s − %s = %s" % (g(N), g(B), mld(G))])],
        tekst="De economie van een land is in een jaar met %s gegroeid. Na de groei is het bbp %s." % (pc(p), mld(N)))


def bbp_begrip(b):
    """Begripsvragen bij het rekenen. Ook hier rekent het script alle getallen uit."""
    b.mc("bbp", 1, "De economie van een land groeit met 2%. Wat betekent dat?",
         "Het bbp is 2% groter dan een jaar eerder",
         ["De prijzen zijn 2% hoger dan een jaar eerder", "De lonen zijn 2% hoger dan een jaar eerder", "De belastingen zijn 2% hoger dan een jaar eerder"],
         "Economische groei is groei van het bbp: de totale productie in een land.")
    B, p = D(500), D(2)
    een, G = B / 100, B * p / 100
    b.gf("bbp", 1, [("1%% van dit bbp is %s." % mld(een), True),
                    ("Bij %s krimp wordt het bbp %s." % (pc(p), mld(B + G)), False),
                    ("10%% van dit bbp is %s." % mld(een), False),
                    ("Bij %s groei wordt het bbp %s." % (pc(p), mld(B + G)), True)],
         ["1%% = %s : 100 = %s. Dan is %s gelijk aan %s." % (g(B), mld(een), pc(p), mld(G)),
          "Groei: %s + %s = %s. Krimp: %s − %s = %s." % (g(B), g(G), mld(B + G), g(B), g(G), mld(B - G)),
          "10%% = (10 : 100) × %s = %s." % (g(B), mld(B * 10 / 100))],
         tekst="Het bbp van een land is %s." % mld(B))

    B, p = D(700), D(1)
    G = B * p / 100
    b.mc("bbp", 2, "Het bbp van een land is %s. De economie krimpt met %s. Hoe groot is het bbp daarna?" % (mld(B), pc(p)),
         mld(B - G), [mld(B + G), mld(B - p), mld(B - G * 10)],
         "Krimp: (%s : 100) × %s = %s. Bij krimp haal je dat bedrag eraf: %s − %s = %s." % (g(p), g(B), mld(G), g(B), g(G), mld(B - G)))
    B, N = D(400), D(412)
    P = (N - B) / B * 100
    b.gf("bbp", 2, [("Het bbp is met %s gegroeid." % mld(N - B), True),
                    ("De groei is %s." % pc(P), True),
                    ("De groei is %s." % pc(N - B), False),
                    ("Om het percentage te berekenen, deel je door het oude bbp.", True)],
         ["%s − %s = %s groei." % (g(N), g(B), mld(N - B)),
          "(%s − %s) : %s × 100 = %s. Je deelt altijd door het oude bbp." % (g(N), g(B), g(B), pc(P))],
         tekst="Het bbp van een land gaat in een jaar van %s naar %s." % (mld(B), mld(N)))

    B, p = D(500), D(2)
    G1 = B * p / 100
    N1 = B + G1
    G2 = N1 * p / 100
    b.mc("bbp", 3, "Het bbp van een land groeit twee jaar achter elkaar met %s. Is het bbp dan in totaal precies %s gegroeid?" % (pc(p), pc(2 * p)),
         "Nee, iets meer: in jaar 2 reken je met een groter bbp",
         ["Ja, want %s plus %s is samen altijd precies %s" % (pc(p), pc(p), pc(2 * p)),
          "Nee, iets minder: in jaar 2 reken je met een kleiner bbp", "Ja, want het percentage is in beide jaren even groot"],
         "Voorbeeld met %s. In jaar 1 is de groei (%s : 100) × %s = %s. Het bbp wordt %s. In jaar 2 is de groei (%s : 100) × %s = %s. "
         "Samen: %s + %s = %s. Precies %s zou (%s : 100) × %s = %s zijn."
         % (mld(B), g(p), g(B), mld(G1), mld(N1), g(p), g(N1), mld(G2), g(G1), g(G2), mld(G1 + G2), pc(2 * p), g(2 * p), g(B), mld(B * 2 * p / 100)))
    BA, pA, BB_, pB = D(600), D(2), D(300), D(3)
    GA, GB = BA * pA / 100, BB_ * pB / 100
    B, M = D(1000), D(2500)
    K = B * (100 - D(1)) / 100
    T = K + K * D(1) / 100
    b.gf("bbp", 3, [("%s is hetzelfde als %s." % (mld(D("1.5")), mln(D("1.5") * 1000)), True),
                    ("%s is hetzelfde als %s." % (mln(M), mld(M / 100)), False),
                    ("Een groei van %s van %s is meer euro's dan een groei van %s van %s." % (pc(pA), mld(BA), pc(pB), mld(BB_)), GA > GB),
                    ("Het bbp krimpt eerst met 1% en groeit daarna met 1%. Dan is het bbp weer precies even groot als aan het begin.", T == B)],
         ["1 miljard = 1.000 miljoen. %s = %s : 1.000 = %s." % (mln(M), g(M), mld(M / 1000)),
          "(%s : 100) × %s = %s. (%s : 100) × %s = %s." % (g(pA), g(BA), mld(GA), g(pB), g(BB_), mld(GB)),
          "Voorbeeld met %s: na 1%% krimp is het bbp %s. Daarna 1%% groei van %s is %s. Het bbp wordt %s. Dat is net iets minder dan %s."
          % (mld(B), mld(K), g(K), mld(K * D(1) / 100), mld(T), mld(B))])
