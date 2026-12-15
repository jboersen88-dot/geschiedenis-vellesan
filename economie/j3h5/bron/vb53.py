# Vragenbank H5, paragraaf 5.3 Doe jij mee op de arbeidsmarkt? en 5.4 Als je zonder werk zit.
# Onderwerpen: arbmarkt, bbev, gelijk, flex, part, werkloos, soorten, wloos, ww.
# Inhoud: de leeromgeving van H5 (data.json, uit de PowerPoints van de docent) en de formules van de rekentrainer (reken.js).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd, pc
from vbhulp import personen, cent, heel

VA = ["Vraag naar arbeid", "Aanbod van arbeid"]
BB = ["Hoort bij de beroepsbevolking", "Hoort er niet bij"]
SOORT = ["Conjuncturele werkloosheid", "Structurele werkloosheid", "Frictiewerkloosheid", "Seizoenswerkloosheid"]


def vul(b):
    arbmarkt(b)
    bbev(b)
    gelijk(b)
    flex(b)
    part(b)
    werkloos(b)
    soorten(b)
    wloos(b)
    ww(b)


# ------------------------------------------------------------------ 5.3 vraag en aanbod van arbeid
def arbmarkt(b):
    b.mc("arbmarkt", 1, "Wie zorgen voor de vraag naar arbeid?", "De werkgevers", ["De werknemers", "De vakbonden", "Het UWV"],
         "Werkgevers, zoals bedrijven en de overheid, hebben mensen nodig. Zij vragen arbeid.")
    b.mc("arbmarkt", 1, "Wat is werkgelegenheid?", "Alle banen bij elkaar", ["Alle werklozen bij elkaar", "Alle mensen vanaf 15 jaar", "Alle vacatures bij elkaar"],
         "Werkgelegenheid is alle banen bij elkaar. Dat is de vraag naar arbeid.")
    b.indeel("arbmarkt", 1, "Vraag of aanbod?", "Kies bij elke situatie: vraag naar arbeid of aanbod van arbeid.", VA, [
        ("Een bouwbedrijf zet een vacature online.", 0), ("Noor solliciteert op een bijbaan.", 1), ("De gemeente zoekt tien nieuwe handhavers.", 0),
        ("Een student zoekt werk voor de zomer.", 1), ("Een ziekenhuis wil meer verpleegkundigen.", 0)],
        ["Vraag naar arbeid: werkgevers die mensen nodig hebben.", "Aanbod van arbeid: mensen die werken of werk zoeken."])

    b.mc("arbmarkt", 2, "Wat is een krappe arbeidsmarkt?", "Er is meer vraag naar arbeid dan aanbod", ["Er is meer aanbod van arbeid dan vraag",
         "Er zijn meer werklozen dan vacatures", "Er is evenveel vraag als aanbod van arbeid"],
         "Bij een krappe arbeidsmarkt hebben werkgevers meer mensen nodig dan er zijn. Er zijn veel vacatures.")
    b.mc("arbmarkt", 2, "In de zorg is de arbeidsmarkt krap. Wat gebeurt er waarschijnlijk met de lonen in de zorg?", "Ze stijgen",
         ["Ze dalen", "Ze blijven gelijk", "Ze worden nul"], "Werkgevers willen personeel lokken. Daarom gaan de lonen omhoog.")
    b.gf("arbmarkt", 2, [("Verkopen bedrijven meer, dan komen er vaak banen bij.", True),
                         ("Bij een krappe arbeidsmarkt zijn er weinig vacatures.", False),
                         ("Werknemers zorgen voor het aanbod van arbeid.", True),
                         ("De werkgelegenheid is het aanbod van arbeid.", False)],
         ["Werkgelegenheid is de vraag naar arbeid. Werknemers bieden arbeid aan.", "Krap: meer vraag dan aanbod, dus veel vacatures."])

    b.uitleg("arbmarkt", 3, "Vacatures in de bouw",
             "Is de arbeidsmarkt in de bouw krap? Leg uit waarom. Leg ook uit wat er waarschijnlijk met de lonen in de bouw gebeurt.", "Krap of niet, en de lonen",
             "Ja, de arbeidsmarkt is krap: er is meer vraag naar arbeid (vacatures) dan aanbod (mensen die werk zoeken). De lonen gaan waarschijnlijk omhoog, omdat werkgevers personeel willen lokken.",
             ["ja, krap: meer vraag naar arbeid dan aanbod", "de lonen stijgen, want werkgevers willen personeel lokken"],
             tekst="Bouwbedrijven in een provincie hebben samen 900 vacatures. Er zoeken maar 300 mensen werk in de bouw.")
    b.mc("arbmarkt", 3, "Een fabriek sluit en 400 mensen zoeken werk in dezelfde stad. Er komen geen banen bij. Wat gebeurt er met de arbeidsmarkt in die stad?",
         "Het aanbod van arbeid wordt groter dan de vraag", ["De vraag naar arbeid wordt groter dan het aanbod", "De arbeidsmarkt in de stad wordt krapper",
         "De werkgelegenheid in de stad stijgt met 400 banen"], "Er zijn meer mensen die werk zoeken (aanbod) dan er banen zijn (vraag).")


def bbev(b):
    b.mc("bbev", 1, "Wie hoort bij de beroepsbevolking?", "Iemand van 30 die werk zoekt", ["Een scholier van 14 met een bijbaan", "Een gepensioneerde van 72",
         "Iemand van 25 die geen werk wil"], "Beroepsbevolking: 15 jaar tot de pensioenleeftijd, en je werkt of je zoekt werk.")
    b.indeel("bbev", 1, "Hoort hij of zij erbij?", "Kies bij elke persoon of die bij de beroepsbevolking hoort.", BB, [
        ("Kai (16) heeft een bijbaan bij de bakker.", 0), ("Maud (45) werkt als lerares.", 0), ("Opa Henk (75) is met pensioen.", 1),
        ("Isa (13) gaat naar school en zoekt geen werk.", 1), ("Wout (38) is werkloos en solliciteert elke week.", 0)],
        ["Erbij: 15 jaar tot de pensioenleeftijd, en je werkt of zoekt werk.", "Niet: jonger dan 15, met pensioen, of je werkt niet en zoekt geen werk."])
    b.indeel("bbev", 2, "Wie telt mee?", "Kies bij elke persoon of die bij de beroepsbevolking hoort.", BB, [
        ("Amira (17) zit op school en heeft geen bijbaan. Ze zoekt ook geen werk.", 1), ("Owen (22) is net klaar met zijn opleiding en zoekt een baan.", 0),
        ("Zara (40) zorgt thuis voor haar kinderen en zoekt geen werk.", 1), ("Emre (15) vult twee avonden per week vakken.", 0),
        ("Teun (59) werkt fulltime als buschauffeur.", 0), ("Vera (14) bezorgt folders.", 1)],
        ["Erbij: 15 jaar tot de pensioenleeftijd, en je werkt of zoekt werk.", "Vera is 14: te jong. Amira en Zara zoeken geen werk."])
    b.uitleg("bbev", 3, "Werkloos, maar telt ze mee?",
             "Hoort Nadia bij de beroepsbevolking? En haar zus? Leg bij allebei uit waarom.", "Twee personen, met uitleg",
             "Nadia hoort erbij: ze is tussen 15 en de pensioenleeftijd en zoekt werk. Haar zus hoort er niet bij: ze werkt niet en zoekt ook geen werk.",
             ["Nadia hoort erbij, want ze zoekt werk (en is 15 jaar of ouder)", "de zus hoort er niet bij, want ze werkt niet en zoekt geen werk"],
             tekst="Nadia (27) is werkloos en solliciteert elke week. Haar zus (24) werkt niet en wil een jaar reizen. Ze zoekt geen werk.")


def gelijk(b):
    b.mc("gelijk", 1, "Wat verbiedt de Algemene wet gelijke behandeling?", "Onderscheid maken, zoals op afkomst", ["Werken zonder een geldig contract",
         "Werken als je jonger bent dan 15", "Een loon dat lager is dan in de cao"], "De wet verbiedt onderscheid maken, bijvoorbeeld op geslacht, afkomst of leeftijd.")
    b.gf("gelijk", 2, [("Een werkgever wijst iemand af om zijn afkomst. Dat mag niet.", True),
                       ("Een vrouw krijgt minder loon dan een man voor hetzelfde werk. Dat mag.", False),
                       ("Een sollicitant wordt afgewezen omdat hij het diploma mist dat voor de baan nodig is. Dat mag.", True),
                       ("Een bedrijf neemt bewust niemand boven de 50 aan. Dat mag.", False)],
         ["Onderscheid maken op geslacht, afkomst of leeftijd mag niet.", "Iemand afwijzen omdat een nodig diploma ontbreekt, is geen onderscheid op afkomst, geslacht of leeftijd."])
    b.uitleg("gelijk", 3, "Een vacature",
             "Overtreedt deze werkgever de Algemene wet gelijke behandeling? Leg uit waarom.", "Ja of nee, met uitleg",
             "Ja. De werkgever maakt onderscheid op geslacht: hij wil alleen mannen. Dat verbiedt de Algemene wet gelijke behandeling.",
             ["ja, de wet wordt overtreden", "er wordt onderscheid gemaakt op geslacht"],
             tekst="In een vacature voor magazijnmedewerker staat: “Wij zoeken een man.”")


def flex(b):
    b.mc("flex", 1, "Wat is een flexibele baan?", "Een baan zonder vaste uren of vast contract", ["Een baan met een vast contract en vaste uren",
         "Een baan bij de overheid met pensioen", "Een eigen bedrijf zonder personeel"], "Bij een flexibele baan heb je geen vast contract of geen vaste uren.")
    b.mc("flex", 2, "Lisa is oproepkracht bij een evenementenbedrijf. In de winter is het rustig. Wat betekent dit voor haar?", "Ze verdient in die maanden minder",
         ["Ze krijgt dan een hoger uurloon", "Ze krijgt dan een WW-uitkering", "Ze verdient dan precies hetzelfde"],
         "Een oproepkracht werkt alleen als het druk is. Is het rustig, dan word je niet opgeroepen en verdien je minder.")
    b.uitleg("flex", 3, "Flexibel werken",
             "Leg uit waarom een flexibele baan voor een werknemer onzeker is. Leg ook uit waarom een werkgever wel flexibele krachten wil.", "Werknemer en werkgever",
             "Voor de werknemer is het onzeker: hij weet niet hoeveel uur hij werkt en dus niet hoeveel hij verdient. De werkgever wil flexibele krachten, zodat hij alleen mensen inzet en betaalt als het druk is.",
             ["werknemer: geen vaste uren, dus hij weet niet zeker hoeveel hij verdient", "werkgever: hij zet alleen mensen in (en betaalt ze) als het druk is"],
             tekst="Een pakketbezorger werkt via een uitzendbureau. Rond de feestdagen werkt hij 50 uur per week, in januari soms maar 8.")


def part(b):
    r = random.Random(531)
    for i in range(6):
        bev = heel(r, 20000, 180000, 1000)
        bb = rnd(bev * D(r.randrange(62, 82)) / 100, -2)
        a = rnd(bb / bev * 100, 1)
        b.reken("part", 1, "Arbeidsparticipatie in een gemeente", [
            deel("", "Bereken de arbeidsparticipatie. Rond af op 1 decimaal.", [num(a, "Arbeidsparticipatie", eenh="%", tol=0.05)],
                 ["Arbeidsparticipatie = (beroepsbevolking : bevolking van 15 jaar tot pensioenleeftijd) × 100", "(%s : %s) × 100 = %s" % (g(bb), g(bev), pc(a, 1))])],
            tekst="In een gemeente wonen %s mensen van 15 jaar tot de pensioenleeftijd. De beroepsbevolking is %s mensen." % (g(bev), g(bb)))
    for i in range(5):
        bev = heel(r, 30000, 160000, 1000)
        bb = rnd(bev * D(r.randrange(64, 80)) / 100, -2)
        wl = rnd(bb * D(r.randrange(3, 8)) / 100, -2)
        a = rnd(bb / bev * 100, 1)
        b.reken("part", 2, "Werkenden en werklozen", [
            deel("a", "Bereken de beroepsbevolking.", [num(bb, "Beroepsbevolking", eenh="mensen", tol=0)], ["Beroepsbevolking = werkenden + werklozen = %s + %s = %s" % (g(bb - wl), g(wl), g(bb))]),
            deel("b", "Bereken de arbeidsparticipatie. Rond af op 1 decimaal.", [num(a, "Arbeidsparticipatie", eenh="%", tol=0.05)], ["(%s : %s) × 100 = %s" % (g(bb), g(bev), pc(a, 1))])],
            tekst="In een stad wonen %s mensen van 15 jaar tot de pensioenleeftijd. Daarvan werken er %s. Nog eens %s mensen zijn werkloos en zoeken werk." % (g(bev), g(bb - wl), g(wl)))
    for i in range(4):
        bev1 = heel(r, 40000, 90000, 1000)
        bev2 = heel(r, 40000, 90000, 1000)
        bb1 = rnd(bev1 * D(r.randrange(62, 80)) / 100, -2)
        bb2 = rnd(bev2 * D(r.randrange(62, 80)) / 100, -2)
        a1, a2 = rnd(bb1 / bev1 * 100, 1), rnd(bb2 / bev2 * 100, 1)
        if a1 == a2:
            continue
        b.reken("part", 3, "Twee gemeenten vergelijken", [
            deel("a", "Bereken de arbeidsparticipatie in Oostdam en in Westveen. Rond af op 1 decimaal.",
                 [num(a1, "Arbeidsparticipatie Oostdam", eenh="%", tol=0.05), num(a2, "Arbeidsparticipatie Westveen", eenh="%", tol=0.05)],
                 ["Oostdam: (%s : %s) × 100 = %s" % (g(bb1), g(bev1), pc(a1, 1)), "Westveen: (%s : %s) × 100 = %s" % (g(bb2), g(bev2), pc(a2, 1))]),
            deel("b", "In welke gemeente is de arbeidsparticipatie het hoogst?", [keuze("Het hoogst in", ["Oostdam", "Westveen"], 0 if a1 > a2 else 1)],
                 ["De gemeente met de grootste beroepsbevolking hoeft niet de hoogste arbeidsparticipatie te hebben. Je moet het percentage vergelijken."])],
            tekst="Oostdam heeft %s inwoners van 15 jaar tot de pensioenleeftijd, met een beroepsbevolking van %s. Westveen heeft %s inwoners van 15 jaar tot de pensioenleeftijd, met een beroepsbevolking van %s. (Oostdam en Westveen zijn verzonnen.)" % (g(bev1), g(bb1), g(bev2), g(bb2)))
    b.mc("part", 1, "Wat is arbeidsparticipatie?", "Het deel van de mensen van 15 tot de pensioenleeftijd dat werkt of werk zoekt",
         ["Het deel van de hele beroepsbevolking dat geen baan heeft en wel werk zoekt", "Het aantal banen dat er in een land is, in procenten van alle inwoners", "Het deel van alle werknemers in een land dat lid is van een vakbond"],
         "Arbeidsparticipatie = (beroepsbevolking : bevolking van 15 jaar tot pensioenleeftijd) × 100.")


# ------------------------------------------------------------------ 5.4 werkloosheid
def werkloos(b):
    b.mc("werkloos", 1, "Wanneer ben je werkloos?", "Je hebt geen baan en zoekt wel werk", ["Je hebt geen baan en je zoekt ook geen werk",
         "Je hebt een baan en zoekt een betere baan", "Je bent met pensioen en werkt niet meer"], "Werkloos: geen baan, wel werk zoeken. Je bent 15 jaar of ouder.")
    b.mc("werkloos", 1, "Wat doet het UWV?", "Helpen bij werk zoeken en de WW regelen", ["Cao's afsluiten met de werkgevers", "Nieuwe bedrijven inschrijven in een register",
         "Loonbelasting innen bij alle werkgevers"], "Het UWV helpt bij het zoeken naar werk en beoordeelt of je recht hebt op een WW-uitkering.")
    b.gf("werkloos", 1, [("Bij werkloosheid is het aanbod van arbeid groter dan de vraag.", True),
                         ("Een WW-uitkering krijg je je hele leven.", False),
                         ("Het UWV is een instelling van de overheid.", True)],
         ["Werkloosheid: niet iedereen die wil werken, heeft werk. Het aanbod is groter dan de vraag.", "De WW is tijdelijk."])
    b.mc("werkloos", 2, "Wat is verborgen werkloosheid?", "Je hebt geen baan, maar staat niet ingeschreven als werkzoekende",
         ["Je hebt een baan, maar je werkt minder uren dan je zou willen", "Je werkt zwart en je geeft dat niet op bij de Belastingdienst", "Je zoekt een nieuwe baan via een uitzendbureau in de buurt"],
         "Bij verborgen werkloosheid sta je niet ingeschreven als werkzoekende. Je telt niet mee en krijgt geen uitkering.")
    b.uitleg("werkloos", 3, "Telt Rosa mee?",
             "Is Rosa werkloos? Leg uit waarom het verborgen werkloosheid is en wat dat voor haar uitkering betekent.", "Uitleg",
             "Ja, ze heeft geen baan en wil werken. Ze staat niet ingeschreven als werkzoekende bij het UWV. Dat is verborgen werkloosheid. Daardoor krijgt ze geen uitkering.",
             ["ze heeft geen baan en wil wel werken", "ze staat niet ingeschreven, dus verborgen werkloosheid en geen uitkering"],
             tekst="Rosa (35) wil graag werken en kijkt soms naar vacatures. Ze heeft zich niet ingeschreven bij het UWV.")


def soorten(b):
    b.mc("soorten", 1, "Een strandtent is in de winter dicht. De medewerkers hebben dan geen werk. Welke soort werkloosheid is dit?", "Seizoenswerkloosheid",
         ["Frictiewerkloosheid", "Structurele werkloosheid", "Regionale werkloosheid"], "Het werk kan maar in een deel van het jaar: seizoenswerkloosheid.")
    b.mc("soorten", 1, "Wat is frictiewerkloosheid?", "Kort werkloos, want een nieuwe baan zoeken kost tijd", ["Werkloos, want robots nemen het werk over",
         "Werkloos, want mensen kopen veel minder", "Werkloos, want het werk kan alleen in de zomer"], "Frictiewerkloosheid is kort: je hebt even tijd nodig om een baan te vinden.")
    b.indeel("soorten", 1, "Welke soort werkloosheid?", "Kies bij elke situatie de soort werkloosheid.", SOORT, [
        ("Een ijsverkoper heeft in de winter geen werk.", 3), ("Een kassamedewerker wordt vervangen door zelfscankassa's.", 1),
        ("Jens heeft net zijn diploma en zoekt nog een baan.", 2), ("In een crisis kopen mensen minder en ontslaan winkels personeel.", 0),
        ("Een skileraar heeft in de zomer geen werk.", 3)],
        ["Conjunctureel: mensen kopen minder.", "Structureel: werk verdwijnt blijvend.", "Frictie: even zoeken naar een baan.", "Seizoen: werk in een deel van het jaar."])

    b.indeel("soorten", 2, "Werkloos in de stad", "Kies bij elke situatie de soort werkloosheid.", SOORT, [
        ("Een textielfabriek verplaatst de productie naar een lagelonenland.", 1), ("Door een crisis verkoopt een autodealer minder auto's en ontslaat hij twee verkopers.", 0),
        ("Een aardbeienplukker heeft na de zomer geen werk.", 3), ("Selin is verhuisd en zoekt in haar nieuwe stad een baan.", 2),
        ("Een fotozaak sluit, omdat iedereen foto's maakt met de telefoon.", 1), ("Het gaat slecht met de economie. Een reisbureau ontslaat personeel.", 0)],
        ["Conjunctureel: mensen kopen minder, banen komen terug.", "Structureel: werk verdwijnt blijvend (lagelonenlanden, robots, verouderde producten).",
         "Frictie: even zoeken.", "Seizoen: werk in een deel van het jaar."])
    b.mc("soorten", 2, "Wat is regionale werkloosheid?", "In een gebied is de werkloosheid hoger dan gemiddeld", ["In de winter is er minder werk in de bouw",
         "Er is werkloosheid door een crisis in heel Europa", "Mensen zijn kort werkloos na hun opleiding"],
         "Regionale werkloosheid: in een gebied is de werkloosheid hoger dan gemiddeld in het land, bijvoorbeeld als daar een grote fabriek sluit.")
    b.gf("soorten", 2, [("Bij conjuncturele werkloosheid komen de banen terug als het beter gaat.", True),
                        ("Bij structurele werkloosheid komen de banen terug na de crisis.", False),
                        ("Als robots het werk overnemen, is dat structurele werkloosheid.", True),
                        ("Frictiewerkloosheid duurt meestal heel lang.", False)],
         ["Conjunctureel is tijdelijk. Structureel is blijvend: het werk verdwijnt of verandert.", "Frictiewerkloosheid is kort."])

    b.uitleg("soorten", 3, "Conjunctureel of structureel?",
             "Welke soort werkloosheid is er bij de drukkerij en welke bij de meubelzaak? Leg bij allebei uit waarom.", "Twee soorten, met uitleg",
             "Drukkerij: structurele werkloosheid, want mensen lezen online en het werk komt niet terug. Meubelzaak: conjuncturele werkloosheid, want mensen kopen minder door de crisis en als het beter gaat komen de banen terug.",
             ["drukkerij: structureel, want het werk verdwijnt blijvend", "meubelzaak: conjunctureel, want mensen kopen minder; als het beter gaat komen de banen terug"],
             tekst="Een drukkerij van kranten ontslaat 50 mensen, omdat steeds meer mensen het nieuws online lezen. Een meubelzaak ontslaat 5 mensen, omdat mensen in een crisis minder meubels kopen.")
    b.uitleg("soorten", 3, "Een fabriek sluit",
             "Noem twee soorten werkloosheid die hier kunnen ontstaan. Leg bij allebei uit waarom.", "Twee soorten, met uitleg",
             "Regionale werkloosheid: in deze streek is de werkloosheid nu hoger dan gemiddeld. Structurele werkloosheid: de productie gaat naar een lagelonenland, dus het werk komt niet terug.",
             ["regionale werkloosheid: in die streek is de werkloosheid hoger dan gemiddeld", "structurele werkloosheid: het werk verhuist naar een lagelonenland en komt niet terug"],
             tekst="In een kleine streek sluit de grootste fabriek. De productie gaat naar een lagelonenland. Veel mensen in de streek raken hun baan kwijt.")
    b.mc("soorten", 3, "Wat kan iemand doen tegen structurele werkloosheid in zijn beroep?", "Een nieuwe opleiding volgen",
         ["Wachten tot de crisis voorbij is", "Wachten tot het weer zomer is", "Een paar weken extra solliciteren"],
         "Bij structurele werkloosheid komt het werk niet terug. Een nieuwe opleiding helpt om ander werk te vinden.")


def wloos(b):
    r = random.Random(541)
    for i in range(6):
        bb = heel(r, 30000, 950000, 1000)
        wl = rnd(bb * D(r.randrange(25, 95)) / 1000, -2)
        p = rnd(wl / bb * 100, 1)
        b.reken("wloos", 1, "Werkloosheid in procenten", [
            deel("", "Bereken het werkloosheidspercentage. Rond af op 1 decimaal.", [num(p, "Werkloosheid", eenh="%", tol=0.05)],
                 ["Werkloosheid = (werklozen : beroepsbevolking) × 100", "(%s : %s) × 100 = %s" % (g(wl), g(bb), pc(p, 1))])],
            tekst="De beroepsbevolking van een provincie is %s mensen. Daarvan zijn %s mensen werkloos." % (g(bb), g(wl)))
    for i in range(5):
        bb = heel(r, 40000, 600000, 1000)
        wl = rnd(bb * D(r.randrange(25, 95)) / 1000, -2)
        p = rnd(wl / bb * 100, 1)
        b.reken("wloos", 2, "Vraag en aanbod van arbeid", [
            deel("a", "Bereken het aantal werklozen.", [num(wl, "Werklozen", eenh="mensen", tol=0)], ["Werklozen = aanbod van arbeid − vraag naar arbeid = %s − %s = %s" % (g(bb), g(bb - wl), g(wl))]),
            deel("b", "Bereken het werkloosheidspercentage. Rond af op 1 decimaal.", [num(p, "Werkloosheid", eenh="%", tol=0.05)], ["(%s : %s) × 100 = %s" % (g(wl), g(bb), pc(p, 1))])],
            tekst="In een provincie is het aanbod van arbeid (de beroepsbevolking) %s mensen. De vraag naar arbeid (de werkgelegenheid) is %s banen." % (g(bb), g(bb - wl)))
    for i in range(4):
        bb = heel(r, 80000, 400000, 1000)
        p1 = D(r.randrange(35, 70)) / 10
        w1 = rnd(p1 / 100 * bb, 0)
        bij = heel(r, 1000, 6000, 100)
        p2 = rnd((w1 + bij) / bb * 100, 1)
        b.reken("wloos", 3, "Een fabriek sluit", [
            deel("a", "Bereken hoeveel mensen er eerst werkloos waren.", [num(w1, "Werklozen eerst", eenh="mensen", tol=0)],
                 ["Werklozen = (percentage : 100) × beroepsbevolking", "(%s : 100) × %s = %s" % (g(p1), g(bb), g(w1))]),
            deel("b", "Bereken het nieuwe werkloosheidspercentage. Rond af op 1 decimaal.", [num(p2, "Nieuwe werkloosheid", eenh="%", tol=0.05)],
                 ["Werklozen nu: %s + %s = %s" % (g(w1), g(bij), g(w1 + bij)), "(%s : %s) × 100 = %s" % (g(w1 + bij), g(bb), pc(p2, 1))])],
            tekst="In een regio is de beroepsbevolking %s mensen. De werkloosheid is %s. Dan sluit een grote fabriek: %s mensen worden werkloos. De beroepsbevolking blijft even groot." % (g(bb), pc(p1), g(bij)))


def ww(b):
    r = random.Random(542)
    tk = "De WW-uitkering is de eerste twee maanden 75% van het laatste loon. Daarna is het 70%."
    for p in personen(5421, 6):
        l = cent(r, 1500, 3200, 10)
        b.reken("ww", 1, "De WW-uitkering van %s" % p.n, [
            deel("", "Bereken de uitkering in de eerste maand.", [num(rnd(D("0.75") * l, 2), "Uitkering eerste maand")],
                 ["Uitkering = (percentage : 100) × laatste loon", "(75 : 100) × %s = %s" % (g(l, 2), eu(rnd(D("0.75") * l, 2)))])],
            tekst="%s wordt werkloos. Het laatste loon was %s per maand. %s" % (p.n, eu(l), tk))
    for p in personen(5422, 5):
        l = cent(r, 1600, 3400, 10)
        a75, a70 = rnd(D("0.75") * l, 2), rnd(D("0.70") * l, 2)
        b.reken("ww", 2, "Na twee maanden minder", [
            deel("a", "Bereken de uitkering in de vierde maand.", [num(a70, "Uitkering vierde maand")],
                 ["De vierde maand valt na de eerste twee maanden: 70%.", "(70 : 100) × %s = %s" % (g(l, 2), eu(a70))]),
            deel("b", "Bereken hoeveel euro de uitkering per maand omlaag gaat na twee maanden.", [num(a75 - a70, "Verschil per maand")],
                 ["Eerst: (75 : 100) × %s = %s" % (g(l, 2), eu(a75)), "%s − %s = %s" % (eu(a75), eu(a70), eu(a75 - a70))])],
            tekst="%s wordt werkloos. Het laatste loon was %s per maand. %s" % (p.n, eu(l), tk))
    for p in personen(5423, 4):
        l = cent(r, 1800, 3000, 10)
        a75, a70 = rnd(D("0.75") * l, 2), rnd(D("0.70") * l, 2)
        mnd = r.choice([5, 6, 8])
        tot = a75 * 2 + a70 * (mnd - 2)
        b.reken("ww", 3, "Een half jaar zonder werk", [
            deel("a", "Bereken hoeveel WW-uitkering %s in totaal krijgt in deze %d maanden." % (p.n, mnd), [num(tot, "Totaal WW", tol=0.02)],
                 ["2 maanden × %s = %s" % (eu(a75), eu(a75 * 2)), "%d maanden × %s = %s" % (mnd - 2, eu(a70), eu(a70 * (mnd - 2))), "Samen: %s" % eu(tot)]),
            deel("b", "Bereken hoeveel euro %s in deze %d maanden minder krijgt dan %s met %s loon had gekregen." % (p.n, mnd, p.hij, p.zijn), [num(l * mnd - tot, "Minder dan loon", tol=0.02)],
                 ["Loon: %d × %s = %s" % (mnd, eu(l), eu(l * mnd)), "%s − %s = %s" % (eu(l * mnd), eu(tot), eu(l * mnd - tot))])],
            tekst="%s wordt werkloos en vindt na %d maanden een nieuwe baan. Het laatste loon was %s per maand. %s" % (p.n, mnd, eu(l), tk))
    b.mc("ww", 1, "Hoeveel procent van het laatste loon krijg je de eerste twee maanden aan WW?", "75%", ["70%", "100%", "50%"],
         "De eerste twee maanden is de WW 75% van het laatste loon. Daarna 70%.")
