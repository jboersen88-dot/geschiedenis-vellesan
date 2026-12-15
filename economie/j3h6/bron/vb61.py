# Vragenbank H6, paragraaf 6.1 Produceren maar! Onderwerpen: factoren, kolom, toegev, intensief, afschr.
# Inhoud: de leeromgeving van H6 (data.json: vragen, antwoorden en begrippen uit de PowerPoints van de docent).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd
from vbhulp import cent, heel

FAC = ["Natuur", "Arbeid", "Kapitaal", "Ondernemerschap"]
BEL = ["Pacht", "Loon", "Huur of rente", "Winst"]
INT = ["Arbeidsintensief", "Kapitaalintensief"]


def vul(b):
    factoren(b)
    kolom(b)
    toegev(b)
    intensief(b)
    afschr(b)


def factoren(b):
    b.mc("factoren", 1, "Welke beloning hoort bij de productiefactor arbeid?", "Loon", ["Pacht", "Winst", "Rente"],
         "Arbeid is het werk van mensen. De beloning is loon.")
    b.mc("factoren", 1, "Wat is ondernemerschap?", "De productiefactoren goed inzetten en risico nemen",
         ["Het werk van mensen met hun hoofd of met hun handen", "Alles wat de natuur levert om mee te produceren", "Machines en gebouwen waarmee een bedrijf produceert"],
         "De ondernemer beslist wat er wordt gemaakt, zet de productiefactoren in en neemt risico. De beloning is winst.")
    b.indeel("factoren", 1, "Welke productiefactor?", "Kies bij elk voorbeeld de juiste productiefactor.", FAC, [
        ("Een stuk landbouwgrond", 0), ("Een oven in de bakkerij", 2), ("De kok die het eten klaarmaakt", 1), ("De eigenaar die besluit een tweede zaak te openen", 3), ("Olie uit de grond", 0)],
        ["Natuur: grond, olie, gas, zonlicht.", "Arbeid: het werk van mensen.", "Kapitaal: machines, gereedschap, gebouwen.", "Ondernemerschap: beslissen en risico nemen."])

    b.indeel("factoren", 2, "Welke beloning?", "Kies bij elke situatie de beloning die erbij hoort.", BEL, [
        ("Een boer gebruikt de grond van een ander en betaalt daarvoor.", 0), ("Een bakker krijgt elke maand geld voor zijn werk.", 1),
        ("Een bedrijf betaalt de bank voor een lening voor een nieuwe machine.", 2), ("De eigenaar houdt aan het eind van het jaar geld over.", 3),
        ("Een bedrijf betaalt elke maand voor het pand waarin het zit.", 2)],
        ["Natuur: pacht.", "Arbeid: loon.", "Kapitaal: huur of rente.", "Ondernemerschap: winst."])
    b.gf("factoren", 2, [("Een vrachtwagen van een transportbedrijf is kapitaal.", True),
                         ("De beloning voor ondernemerschap is loon.", False),
                         ("Zonlicht voor een zonnepark is de productiefactor natuur.", True),
                         ("Pacht is de beloning voor kapitaal.", False)],
         ["Kapitaal: de hulpmiddelen, zoals een vrachtwagen. Beloning: huur of rente.", "Natuur: beloning pacht. Ondernemerschap: beloning winst."])

    b.uitleg("factoren", 3, "De vier productiefactoren in een pizzeria",
             "Noem bij elke productiefactor een voorbeeld uit deze pizzeria.", "Vier voorbeelden",
             "Natuur: het graan, de tomaten of het water. Arbeid: de pizzabakkers en de bezorgers. Kapitaal: de pizzaoven of de scooters. Ondernemerschap: Luca, die beslist en risico neemt.",
             ["natuur: bijvoorbeeld graan, tomaten of water", "arbeid: de pizzabakkers of de bezorgers", "kapitaal: de pizzaoven of de scooters", "ondernemerschap: Luca, de eigenaar die beslist en risico neemt"],
             tekst="Luca heeft een pizzeria. Hij heeft drie pizzabakkers en twee bezorgers in dienst. De pizza's gaan in een grote steenoven en worden bezorgd op scooters. Luca beslist welke pizza's op de kaart komen.")
    b.mc("factoren", 3, "Een ondernemer maakt dit jaar verlies. Welke beloning krijgt hij dan voor zijn ondernemerschap?", "Geen, want er is geen winst",
         ["Loon, want hij heeft gewerkt", "Pacht, want hij heeft grond gebruikt", "Rente, want hij heeft geld geleend"],
         "De beloning voor ondernemerschap is winst. Is er verlies, dan krijgt de ondernemer niets. Dat is het risico van ondernemen.")


def kolom(b):
    b.mc("kolom", 1, "Wat is een bedrijfskolom?", "Alle bedrijven na elkaar die samen een product maken",
         ["Alle bedrijven die in dezelfde straat of wijk zitten", "Alle afdelingen die er binnen één groot bedrijf zijn", "Alle winkels die precies hetzelfde product verkopen"],
         "Een bedrijfskolom: alle bedrijven na elkaar die een product maken, van grondstof tot eindproduct.")
    b.mc("kolom", 2, "Wat is de goede volgorde in de bedrijfskolom van brood?", "Graanboer, meelfabriek, bakkerij, supermarkt",
         ["Meelfabriek, graanboer, bakkerij, supermarkt", "Graanboer, bakkerij, meelfabriek, supermarkt", "Supermarkt, bakkerij, meelfabriek, graanboer"],
         "Van grondstof naar eindproduct: eerst het graan, dan het meel, dan het brood, dan de winkel.")
    b.mc("kolom", 2, "In de bedrijfskolom van melk: boer, zuivelfabriek, supermarkt. Welk bedrijf staat het dichtst bij de consument?", "De supermarkt",
         ["De boer", "De zuivelfabriek", "De vrachtwagen"], "De supermarkt verkoopt het eindproduct aan de consument.")
    b.uitleg("kolom", 3, "Van boom tot tafel",
             "Zet de bedrijven in de goede volgorde van de bedrijfskolom. Leg uit waarom de houthandel na de bosbouwer komt.", "Volgorde en uitleg",
             "Bosbouwer, houthandel, meubelfabriek, meubelwinkel. De houthandel koopt de bomen van de bosbouwer en maakt er planken van. Zonder grondstof kan de houthandel niets maken.",
             ["de volgorde bosbouwer, houthandel, meubelfabriek, meubelwinkel", "de houthandel gebruikt de bomen van de bosbouwer als grondstof"],
             tekst="Deze bedrijven maken samen een houten tafel: een meubelwinkel, een bosbouwer, een meubelfabriek en een houthandel die planken zaagt.")


def toegev(b):
    r = random.Random(611)
    for i in range(6):
        ink = heel(r, 20, 400, 5)
        ver = ink + heel(r, 30, 800, 5)
        b.reken("toegev", 1, "Toegevoegde waarde", [
            deel("", "Bereken de toegevoegde waarde van de meubelmaker per tafel.", [num(ver - ink, "Toegevoegde waarde")],
                 ["Toegevoegde waarde = verkoopwaarde − inkoopwaarde", "%s − %s = %s" % (ek(ver), ek(ink), ek(ver - ink))])],
            tekst="Een meubelmaker koopt voor %s hout en ander materiaal in. Hij verkoopt de tafel die hij ervan maakt voor %s." % (ek(ink), ek(ver)))
    for i in range(5):
        a = heel(r, 200, 600, 10)
        b_ = a + heel(r, 300, 900, 10)
        c = b_ + heel(r, 200, 800, 10)
        d = c + heel(r, 300, 1200, 10)
        b.reken("toegev", 2, "Een bedrijfskolom van gitaren", [
            deel("a", "Bereken de toegevoegde waarde van de gitarenfabriek.", [num(c - b_, "Toegevoegde waarde fabriek")], ["%s − %s = %s" % (ek(c), ek(b_), ek(c - b_))]),
            deel("b", "Bereken de toegevoegde waarde van de muziekwinkel.", [num(d - c, "Toegevoegde waarde winkel")], ["%s − %s = %s" % (ek(d), ek(c), ek(d - c))])],
            tekst="Een houthandel verkoopt hout voor 10 gitaren aan een gitarenfabriek voor %s. De houthandel kocht het hout zelf in voor %s. De fabriek verkoopt de 10 gitaren voor %s aan een muziekwinkel. De winkel verkoopt ze samen voor %s." % (ek(b_), ek(a), ek(c), ek(d)))
    for i in range(4):
        st = [heel(r, 100, 400, 10)]
        for _ in range(3):
            st.append(st[-1] + heel(r, 100, 900, 10))
        tv = [st[0]] + [st[k] - st[k - 1] for k in range(1, 4)]
        b.reken("toegev", 3, "Alle toegevoegde waarde bij elkaar", [
            deel("a", "Bereken de toegevoegde waarde van de bakkerij.", [num(tv[2], "Toegevoegde waarde bakkerij")], ["%s − %s = %s" % (ek(st[2]), ek(st[1]), ek(tv[2]))]),
            deel("b", "Bereken de toegevoegde waarde van de hele bedrijfskolom bij elkaar.", [num(st[3], "Totale toegevoegde waarde")],
                 ["%s + %s + %s + %s = %s" % tuple(ek(x) for x in tv + [st[3]]), "Dat is precies de prijs die de consumenten samen betalen: %s." % ek(st[3])]),
            deel("c", "Klopt het dat de totale toegevoegde waarde gelijk is aan wat de consumenten samen betalen?", [keuze("Dat klopt", ["Ja", "Nee"], 0)],
                 ["Ja. Elk bedrijf voegt een stukje waarde toe. Opgeteld is dat de verkoopwaarde van het eindproduct."])],
            tekst="De graanboer heeft geen inkoop en verkoopt graan voor %s aan de meelfabriek. De meelfabriek verkoopt het meel voor %s aan de bakkerij. De bakkerij verkoopt het brood voor %s aan de supermarkt. De supermarkt verkoopt het brood voor %s aan de consumenten." % tuple(ek(x) for x in st))
    b.mc("toegev", 1, "Hoe bereken je de toegevoegde waarde?", "Verkoopwaarde − inkoopwaarde", ["Inkoopwaarde − verkoopwaarde", "Verkoopwaarde + inkoopwaarde", "Omzet − bedrijfskosten"],
         "Toegevoegde waarde = verkoopwaarde − inkoopwaarde.")


def intensief(b):
    b.mc("intensief", 1, "Wat is een kapitaalintensief bedrijf?", "De productie hangt vooral af van machines",
         ["De productie hangt vooral af van mensen", "Het bedrijf heeft heel veel geld geleend", "Het bedrijf betaalt veel rente aan de bank"],
         "Kapitaalintensief: de productie hangt vooral af van machines, zoals een autofabriek met robots.")
    b.indeel("intensief", 1, "Arbeidsintensief of kapitaalintensief?", "Kies bij elk bedrijf.", INT, [
        ("Een verzorgingshuis", 0), ("Een autofabriek met robots", 1), ("Een school", 0), ("Een volautomatische flessenfabriek", 1), ("Een kapsalon", 0)],
        ["Arbeidsintensief: de productie hangt vooral af van mensen.", "Kapitaalintensief: de productie hangt vooral af van machines."])
    b.mc("intensief", 2, "Wat is een voordeel van een kapitaalintensief bedrijf?", "Minder arbeidskosten, dus een lagere kostprijs",
         ["Meer werknemers, dus meer werkgelegenheid", "Geen afschrijvingen, dus lagere kosten", "Geen machines nodig, dus minder investeren"],
         "Machines kunnen veel produceren met weinig mensen. De arbeidskosten zijn laag en de kostprijs daalt.")
    b.mc("intensief", 2, "Een drukkerij koopt een nieuwe drukpers. Hoe heet dit?", "Investeren", ["Afschrijven", "Specialiseren", "Sparen"],
         "Investeren is geld uitgeven aan kapitaalgoederen, zoals machines.")
    b.uitleg("intensief", 3, "Robots in de fabriek",
             "Wordt het bedrijf meer arbeidsintensief of meer kapitaalintensief? Leg uit wat er met de kostprijs van een fiets gebeurt.", "Uitleg",
             "Het bedrijf wordt meer kapitaalintensief: de productie hangt meer af van machines. De arbeidskosten dalen en er kan meer worden gemaakt. De kostprijs per fiets daalt.",
             ["meer kapitaalintensief, want machines doen meer van het werk", "de kostprijs daalt, want er zijn minder arbeidskosten en er wordt meer gemaakt"],
             tekst="Een fietsenfabriek koopt lasrobots. Daardoor zijn er 20 lassers minder nodig. De fabriek kan ook meer fietsen per dag maken.")


def afschr(b):
    r = random.Random(612)
    WAT = [("bestelbus", 6), ("koelcel", 10), ("drukpers", 8), ("graafmachine", 7), ("oven", 5), ("vrachtwagen", 6), ("heftruck", 8), ("printer", 4)]
    for wat, jr in r.sample(WAT, 6):
        rest = heel(r, 500, 6000, 100)
        aan = rest + heel(r, 4, 40, 1) * jr * 100
        a = (aan - rest) / jr
        b.reken("afschr", 1, "Afschrijving op een %s" % wat, [
            deel("", "Bereken de afschrijving per jaar.", [num(a, "Afschrijving per jaar")],
                 ["Afschrijving per jaar = (aanschafprijs − restwaarde) : aantal gebruiksjaren", "(%s − %s) : %d = %s" % (g(aan), g(rest), jr, ek(a))])],
            tekst="Een bedrijf koopt een %s voor %s. Het bedrijf gebruikt de %s %d jaar. Daarna is hij nog %s waard." % (wat, ek(aan), wat, jr, ek(rest)))
    for wat, jr in r.sample(WAT, 5):
        rest = heel(r, 500, 5000, 100)
        aan = rest + heel(r, 4, 40, 1) * jr * 100
        a = (aan - rest) / jr
        n = r.randrange(2, jr)
        b.reken("afschr", 2, "Wat is de %s nog waard?" % wat, [
            deel("a", "Bereken de afschrijving per jaar.", [num(a, "Afschrijving per jaar")], ["(%s − %s) : %d = %s" % (g(aan), g(rest), jr, ek(a))]),
            deel("b", "Bereken wat de %s na %d jaar nog waard is." % (wat, n), [num(aan - n * a, "Waarde na %d jaar" % n)],
                 ["%d × %s = %s afgeschreven" % (n, ek(a), ek(n * a)), "%s − %s = %s" % (ek(aan), ek(n * a), ek(aan - n * a))])],
            tekst="Een bedrijf koopt een %s voor %s. Na %d jaar gebruik is de restwaarde %s." % (wat, ek(aan), jr, ek(rest)))
    for wat, jr in r.sample(WAT, 4):
        rest = heel(r, 500, 4000, 100)
        a = heel(r, 4, 30, 1) * 100
        aan = rest + a * jr
        b.reken("afschr", 3, "Terugrekenen naar de aanschafprijs", [
            deel("", "Bereken de aanschafprijs van de %s." % wat, [num(aan, "Aanschafprijs")],
                 ["Totale afschrijving = %d × %s = %s" % (jr, ek(a), ek(a * jr)), "Aanschafprijs = totale afschrijving + restwaarde = %s + %s = %s" % (ek(a * jr), ek(rest), ek(aan))])],
            tekst="Een bedrijf schrijft op een %s elk jaar %s af. Het bedrijf gebruikt de %s %d jaar. De restwaarde is dan %s." % (wat, ek(a), wat, jr, ek(rest)))
    b.mc("afschr", 1, "Wat is afschrijving?", "De waardedaling van een kapitaalgoed", ["De prijs van een nieuwe machine", "De rente op een lening bij de bank", "Het loon van de werknemers"],
         "Afschrijving: een kapitaalgoed wordt minder waard, omdat het slijt of veroudert.")
    b.mc("afschr", 2, "Wat is de restwaarde?", "Wat een machine nog waard is als het bedrijf hem niet meer gebruikt",
         ["Wat een machine kost als het bedrijf hem helemaal nieuw koopt bij de leverancier", "Wat een machine elk jaar minder waard wordt door slijtage en veroudering", "Wat het bedrijf elk jaar aan onderhoud en reparaties voor de machine betaalt"],
         "Restwaarde: wat een kapitaalgoed nog waard is aan het eind van de gebruiksjaren.")
