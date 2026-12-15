# Vragenbank H6, paragraaf 6.3 Op de markt en 6.4 Meer of minder productie?
# Onderwerpen: markt, prijs, aandeel, kosten, kostprijs, capaciteit, product, maatsch.
# Inhoud: de leeromgeving van H6 (data.json, uit de PowerPoints van de docent).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd, pc
from vbhulp import cent, heel

MARKT = ["Concrete markt", "Abstracte markt"]
PRIJS = ["De prijs stijgt", "De prijs daalt"]
KOST = ["Vaste kosten", "Variabele kosten"]
BEZ = ["Onderbezetting", "Overbezetting"]
MAAT = ["Maatschappelijke kosten", "Maatschappelijke opbrengsten"]


def vul(b):
    markt(b)
    prijs(b)
    aandeel(b)
    kosten(b)
    kostprijs(b)
    capaciteit(b)
    product(b)
    maatsch(b)


# ------------------------------------------------------------------ 6.3
def markt(b):
    b.mc("markt", 1, "Wat is een concrete markt?", "Een plek waar kopers en verkopers samenkomen",
         ["Alle vraag naar en alle aanbod van een product", "Een markt die je alleen online kunt vinden", "De markt voor alle diensten zonder winstdoel"],
         "Een concrete markt kun je zien: een plek waar kopers en verkopers bij elkaar komen, zoals de weekmarkt.")
    b.indeel("markt", 1, "Concreet of abstract?", "Kies bij elke markt: concrete markt of abstracte markt.", MARKT, [
        ("De weekmarkt op zaterdag", 0), ("De markt voor telefoons in Nederland", 1), ("Een rommelmarkt op Koningsdag", 0), ("De fietsenmarkt", 1), ("De markt voor energiedrankjes", 1)],
        ["Concreet: een plek die je kunt zien.", "Abstract: alle vraag en aanbod van een product bij elkaar, geen plek."])
    b.mc("markt", 2, "Van wie komt het aanbod op de telefoonmarkt?", "Van de producenten", ["Van de kopers", "Van de overheid",
         "Van de banken"], "Het aanbod komt van de producenten, de vraag van de kopers.")
    b.gf("markt", 2, [("De markt voor scooters is een abstracte markt.", True),
                      ("Een abstracte markt is een plek die je kunt bezoeken.", False),
                      ("De vraag op een markt komt van de kopers.", True)],
         ["Abstract: alle vraag en aanbod van een product, geen plek.", "Vraag komt van kopers, aanbod van producenten."])
    b.uitleg("markt", 3, "Twee soorten markt",
             "Leg uit waarom de kaasmarkt in Gouda een concrete markt is. Leg ook uit wat de abstracte markt voor kaas is.", "Concreet en abstract",
             "De kaasmarkt in Gouda is een plek die je kunt zien, waar kopers en verkopers samenkomen: concreet. De abstracte markt voor kaas is alle vraag naar en aanbod van kaas bij elkaar, ook in winkels en online.",
             ["de kaasmarkt is een plek waar kopers en verkopers samenkomen (concreet)", "de abstracte kaasmarkt is alle vraag naar en aanbod van kaas bij elkaar, geen plek"],
             tekst="In Gouda is in de zomer een kaasmarkt op het plein. Kaas wordt ook verkocht in supermarkten en webshops.")


def prijs(b):
    b.mc("prijs", 1, "De vraag naar een product is groter dan het aanbod. Wat gebeurt er met de prijs?", "De prijs stijgt", ["De prijs daalt", "De prijs blijft gelijk", "De prijs wordt nul"],
         "Kopers willen meer betalen om het product te krijgen. De prijs stijgt.")
    b.mc("prijs", 1, "Wat is de evenwichtsprijs?", "De prijs waarbij vraag en aanbod even groot zijn", ["De prijs waarbij de producent de meeste winst maakt",
         "De prijs waarbij de vraag het grootst is", "De laagste prijs die een producent vraagt"], "Bij de evenwichtsprijs zijn de vraag en het aanbod even groot.")
    b.indeel("prijs", 2, "Wat gebeurt er met de prijs?", "Kies bij elke situatie of de prijs stijgt of daalt.", PRIJS, [
        ("Na een slechte oogst zijn er minder aardbeien.", 0), ("Een nieuwe sneaker is een hype en iedereen wil hem.", 0),
        ("Er komen veel nieuwe merken elektrische fietsen op de markt.", 1), ("Na de zomer wil bijna niemand nog een zwembadje kopen.", 1),
        ("Door een storing in een fabriek zijn er weinig spelcomputers.", 0)],
        ["Minder aanbod of meer vraag: de prijs stijgt.", "Meer aanbod of minder vraag: de prijs daalt."])
    b.gf("prijs", 2, [("Bij een hogere prijs willen minder mensen het product kopen.", True),
                      ("Bij een hogere prijs willen producenten minder verkopen.", False),
                      ("De evenwichtshoeveelheid wordt verkocht bij de evenwichtsprijs.", True)],
         ["Vraag: hogere prijs, minder kopers. Aanbod: hogere prijs, producenten willen meer verkopen.", "Bij de evenwichtsprijs wordt de evenwichtshoeveelheid verkocht."])
    r = random.Random(631)
    for i in range(3):
        prijzen = [D("1.00"), D("1.50"), D("2.00"), D("2.50"), D("3.00")]
        e = r.randrange(1, 4)
        hv = heel(r, 30, 60, 5) * 1000
        stap = heel(r, 5, 12, 1) * 1000
        vraag = [hv + (e - k) * stap for k in range(5)]
        aanbod = [hv - (e - k) * stap for k in range(5)]
        tabel = [["Prijs per kg", "Vraag (kg)", "Aanbod (kg)"]] + [[eu(p), g(v), g(a)] for p, v, a in zip(prijzen, vraag, aanbod)]
        b.reken("prijs", 3, "Vraag en aanbod van appels", [
            deel("a", "Wat is de evenwichtsprijs?", [keuze("Evenwichtsprijs", [eu(p) for p in prijzen], e)], ["Bij %s zijn vraag en aanbod allebei %s kg." % (eu(prijzen[e]), g(hv))]),
            deel("b", "Wat is de evenwichtshoeveelheid in kg?", [num(hv, "Evenwichtshoeveelheid", eenh="kg", tol=0)], ["%s kg" % g(hv)]),
            deel("c", "De prijs is %s. Is de vraag dan groter of kleiner dan het aanbod? En wat gebeurt er dan met de prijs?" % eu(prijzen[e - 1]),
                 [keuze("De vraag is", ["groter dan het aanbod", "kleiner dan het aanbod"], 0), keuze("De prijs", ["stijgt", "daalt"], 0)],
                 ["Vraag %s kg, aanbod %s kg. De vraag is groter dan het aanbod. Kopers willen meer betalen: de prijs stijgt." % (g(vraag[e - 1]), g(aanbod[e - 1]))])],
            tekst="In de tabel zie je de vraag naar en het aanbod van appels op een markt, bij verschillende prijzen.", tabel=tabel)


def aandeel(b):
    r = random.Random(632)
    MERK = ["Een telefoonmerk", "Een frisdrankmerk", "Een fietsenmerk", "Een supermarktketen", "Een sportmerk", "Een koffiemerk"]
    for m in r.sample(MERK, 6):
        tot = heel(r, 20, 400, 1) * 1000
        eig = rnd(tot * D(r.randrange(5, 45)) / 100, -2)
        a = rnd(eig / tot * 100, 1)
        b.reken("aandeel", 1, "Marktaandeel", [
            deel("", "Bereken het marktaandeel. Rond af op 1 decimaal.", [num(a, "Marktaandeel", eenh="%", tol=0.05)],
                 ["Marktaandeel = (afzet van het bedrijf : totale afzet) × 100", "(%s : %s) × 100 = %s" % (g(eig), g(tot), pc(a, 1))])],
            tekst="%s verkocht vorig jaar %s stuks. Op de hele markt werden %s stuks verkocht." % (m, g(eig), g(tot)))
    for m in r.sample(MERK, 5):
        tot = heel(r, 50, 400, 1) * 1000
        p = D(r.randrange(80, 400)) / 10
        eig = rnd(p / 100 * tot, 0)
        b.reken("aandeel", 2, "Van marktaandeel naar afzet", [
            deel("", "Bereken hoeveel stuks dit bedrijf verkocht.", [num(eig, "Afzet", eenh="stuks", tol=1)],
                 ["Afzet = (marktaandeel : 100) × totale afzet", "(%s : 100) × %s = %s" % (g(p), g(tot), g(eig))])],
            tekst="Op een markt worden in een jaar %s stuks verkocht. %s heeft een marktaandeel van %s." % (g(tot), m, pc(p)))
    for i in range(4):
        t1 = heel(r, 100, 300, 1) * 1000
        t2 = t1 + heel(r, 10, 80, 1) * 1000
        e1 = rnd(t1 * D(r.randrange(10, 30)) / 100, -2)
        e2 = e1 + heel(r, 1, 20, 1) * 1000
        a1, a2 = rnd(e1 / t1 * 100, 1), rnd(e2 / t2 * 100, 1)
        if a1 == a2:
            continue
        b.reken("aandeel", 3, "Meer verkocht, groter marktaandeel?", [
            deel("a", "Bereken het marktaandeel in jaar 1 en in jaar 2. Rond af op 1 decimaal.", [num(a1, "Marktaandeel jaar 1", eenh="%", tol=0.05), num(a2, "Marktaandeel jaar 2", eenh="%", tol=0.05)],
                 ["Jaar 1: (%s : %s) × 100 = %s" % (g(e1), g(t1), pc(a1, 1)), "Jaar 2: (%s : %s) × 100 = %s" % (g(e2), g(t2), pc(a2, 1))]),
            deel("b", "Is het marktaandeel gestegen of gedaald?", [keuze("Het marktaandeel is", ["gestegen", "gedaald"], 0 if a2 > a1 else 1)],
                 ["Het bedrijf verkocht meer, maar de hele markt groeide ook. Alleen het percentage zegt of het marktaandeel steeg." if a2 < a1 else "Het bedrijf groeide harder dan de hele markt."])],
            tekst="Een merk scooters verkocht in jaar 1 %s scooters. Op de hele markt waren dat er %s. In jaar 2 verkocht het merk %s scooters, op de hele markt %s." % (g(e1), g(t1), g(e2), g(t2)))
    b.mc("aandeel", 1, "Wat zijn concurrenten?", "Bedrijven die hetzelfde verkopen aan dezelfde klanten", ["Bedrijven die samen in dezelfde bedrijfskolom zitten",
         "Klanten die allemaal hetzelfde product kopen", "Werknemers die allemaal dezelfde baan willen"], "Concurrenten verkopen hetzelfde soort product aan dezelfde klanten.")


# ------------------------------------------------------------------ 6.4
def kosten(b):
    b.mc("kosten", 1, "Welke kosten zijn vaste kosten?", "De huur van het pand", ["De grondstoffen", "De energie voor de machines", "Het verpakkingsmateriaal"],
         "Vaste kosten blijven gelijk als je meer of minder maakt, zoals de huur.")
    b.indeel("kosten", 1, "Vast of variabel?", "Kies bij elke kostenpost voor een bakkerij: vaste kosten of variabele kosten.", KOST, [
        ("De huur van de winkel", 0), ("Het meel voor het brood", 1), ("De afschrijving van de oven", 0), ("De verpakkingszakjes", 1), ("De verzekering van het pand", 0)],
        ["Vast: blijft gelijk als je meer of minder bakt.", "Variabel: stijgt als je meer bakt."])
    b.indeel("kosten", 2, "Een fietsenfabriek", "Kies bij elke kostenpost: vaste kosten of variabele kosten.", KOST, [
        ("Banden voor de fietsen", 1), ("De huur van de fabriekshal", 0), ("Staal voor de frames", 1), ("De afschrijving van de lasrobot", 0),
        ("Stroom voor de machines", 1), ("Het salaris van de directeur", 0)],
        ["Vast: blijft gelijk bij meer of minder productie.", "Variabel: stijgt als je meer maakt, zoals materialen en energie."])
    b.uitleg("kosten", 3, "Dubbel zoveel productie",
             "Worden de totale kosten ook twee keer zo hoog? Leg uit waarom niet, met de woorden vaste kosten en variabele kosten.", "Uitleg",
             "Nee. De variabele kosten worden ongeveer twee keer zo hoog, want er is meer materiaal nodig. De vaste kosten, zoals de huur, blijven gelijk. Daarom worden de totale kosten minder dan twee keer zo hoog.",
             ["nee, de vaste kosten blijven gelijk", "alleen de variabele kosten stijgen mee met de productie"],
             tekst="Een fabriek maakt deze maand twee keer zoveel stoelen als vorige maand.")


def kostprijs(b):
    r = random.Random(641)
    WAT = ["stoelen", "taarten", "fietsen", "lampen", "tassen", "kasten"]
    for w in r.sample(WAT, 6):
        n = heel(r, 100, 5000, 50)
        k = cent(r, 3, 120, 1)
        tk = n * k
        vk = rnd(tk * D(r.randrange(20, 60)) / 100, 0)
        b.reken("kostprijs", 1, "De kostprijs van %s" % w, [
            deel("", "Bereken de kostprijs per stuk.", [num(tk / n, "Kostprijs")],
                 ["Kostprijs = (vaste kosten + variabele kosten) : productie", "(%s + %s) : %s = %s" % (g(vk), g(tk - vk, 2), g(n), eu(tk / n))])],
            tekst="Een bedrijf maakt in een maand %s %s. De vaste kosten zijn %s en de variabele kosten %s." % (g(n), w, ek(vk), eu(tk - vk)))
    for w in r.sample(WAT, 5):
        vk = heel(r, 2000, 20000, 100)
        vpst = cent(r, 2, 40, 5)
        n1 = heel(r, 200, 1000, 50)
        n2 = n1 * 2
        k1, k2 = rnd((vk + vpst * n1) / n1, 2), rnd((vk + vpst * n2) / n2, 2)
        b.reken("kostprijs", 2, "Meer maken, lagere kostprijs", [
            deel("a", "Bereken de kostprijs per stuk bij %s stuks. Rond af op 2 decimalen." % g(n1), [num(k1, "Kostprijs bij %s" % g(n1), tol=0.015)],
                 ["Variabele kosten: %s × %s = %s" % (g(n1), eu(vpst), eu(vpst * n1)), "(%s + %s) : %s = %s" % (ek(vk), eu(vpst * n1), g(n1), eu(k1))]),
            deel("b", "Bereken de kostprijs per stuk bij %s stuks. Rond af op 2 decimalen." % g(n2), [num(k2, "Kostprijs bij %s" % g(n2), tol=0.015)],
                 ["Variabele kosten: %s × %s = %s" % (g(n2), eu(vpst), eu(vpst * n2)), "(%s + %s) : %s = %s" % (ek(vk), eu(vpst * n2), g(n2), eu(k2))])],
            tekst="Een bedrijf maakt %s. De vaste kosten zijn %s per maand. De variabele kosten zijn %s per stuk." % (w, ek(vk), eu(vpst)))
    for w in r.sample(WAT, 4):
        vk = heel(r, 3000, 15000, 100)
        vpst = cent(r, 4, 30, 5)
        n = heel(r, 300, 1500, 50)
        k = rnd((vk + vpst * n) / n, 2)
        vp = rnd(k * D(r.randrange(115, 160)) / 100, 1)
        b.reken("kostprijs", 3, "Winst per stuk", [
            deel("a", "Bereken de kostprijs per stuk. Rond af op 2 decimalen.", [num(k, "Kostprijs", tol=0.015)], ["(%s + (%s × %s)) : %s = %s" % (ek(vk), g(n), eu(vpst), g(n), eu(k))]),
            deel("b", "Bereken de winst op alle %s samen. Rond af op 2 decimalen." % w, [num(rnd((vp - k) * n, 2), "Winst", tol=float(n) * 0.01)],
                 ["Winst per stuk: %s − %s = %s" % (eu(vp), eu(k), eu(vp - k)), "%s × %s = %s" % (eu(vp - k), g(n), eu(rnd((vp - k) * n, 2)))])],
            tekst="Een bedrijf maakt en verkoopt in een maand %s %s voor %s per stuk. De vaste kosten zijn %s en de variabele kosten %s per stuk." % (g(n), w, eu(vp), ek(vk), eu(vpst)))


def capaciteit(b):
    b.mc("capaciteit", 1, "Wat is de productiecapaciteit?", "Wat een bedrijf maximaal kan maken", ["Wat een bedrijf echt heeft verkocht", "Het aantal werknemers van een bedrijf",
         "Wat een bedrijf per werknemer maakt"], "De productiecapaciteit is de hoeveelheid die een bedrijf maximaal kan maken.")
    b.indeel("capaciteit", 2, "Onder- of overbezetting?", "Kies bij elke situatie: onderbezetting of overbezetting.", BEZ, [
        ("Een restaurant heeft op maandag halflege tafels.", 0), ("Een bakker krijgt meer bestellingen dan hij kan bakken.", 1),
        ("Een fabriek gebruikt de helft van de machines niet.", 0), ("Klanten moeten maanden wachten op een nieuwe keuken.", 1),
        ("Een kapper zit de hele middag zonder klanten.", 0)],
        ["Onderbezetting: het bedrijf maakt minder dan het kan.", "Overbezetting: er is meer vraag dan het bedrijf kan maken."])
    b.gf("capaciteit", 2, [("De productiecapaciteit hangt af van de mensen, hun uren en de machines.", True),
                           ("Bij overbezetting worden de machines niet volledig gebruikt.", False),
                           ("Bij onderbezetting maakt een bedrijf minder dan het kan.", True)],
         ["Capaciteit: hangt af van mensen, uren en machines.", "Onderbezetting: machines niet volledig gebruikt. Overbezetting: meer vraag dan het bedrijf kan maken."])
    r = random.Random(642)
    for i in range(3):
        cap = heel(r, 2, 12, 1) * 1000
        pr = rnd(cap * D(r.randrange(40, 130)) / 100, -2)
        if pr == cap:
            continue
        p = rnd(pr / cap * 100, 1)
        b.reken("capaciteit", 3, "Hoe druk is de fabriek?", [
            deel("a", "Bereken hoeveel procent van de productiecapaciteit nodig is. Rond af op 1 decimaal.", [num(p, "Bezetting", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(pr), g(cap), pc(p, 1))]),
            deel("b", "Is er onderbezetting of overbezetting?", [keuze("Er is", BEZ, 0 if pr < cap else 1)],
                 ["Minder dan 100%: onderbezetting." if pr < cap else "Meer dan 100%: de vraag is groter dan wat de fabriek kan maken. Overbezetting."])],
            tekst="Een fabriek kan per week %s scooters maken. Deze week zijn er %s scooters besteld." % (g(cap), g(pr)))


def product(b):
    r = random.Random(643)
    WAT = ["T-shirts", "broden", "pakketten", "fietsen", "dozen", "pizza's"]
    for w in r.sample(WAT, 6):
        n = heel(r, 4, 40, 1)
        per = heel(r, 20, 300, 5)
        b.reken("product", 1, "Arbeidsproductiviteit", [
            deel("", "Bereken de arbeidsproductiviteit per werknemer per dag.", [num(per, "Arbeidsproductiviteit", eenh=w, tol=0)],
                 ["Arbeidsproductiviteit = productie : aantal werknemers", "%s : %d = %s %s" % (g(n * per), n, g(per), w)])],
            tekst="Een bedrijf maakt met %d werknemers %s %s per dag." % (n, g(n * per), w))
    for w in r.sample(WAT, 5):
        n = heel(r, 5, 30, 1)
        p1 = heel(r, 20, 200, 5)
        p2 = p1 + heel(r, 5, 60, 5)
        st = rnd((p2 - p1) / p1 * 100, 1)
        b.reken("product", 2, "Een nieuwe machine", [
            deel("a", "Bereken de arbeidsproductiviteit voor en na de nieuwe machine.", [num(p1, "Voor", eenh=w, tol=0), num(p2, "Na", eenh=w, tol=0)],
                 ["Voor: %s : %d = %s" % (g(n * p1), n, g(p1)), "Na: %s : %d = %s" % (g(n * p2), n, g(p2))]),
            deel("b", "Met hoeveel procent is de arbeidsproductiviteit gestegen? Rond af op 1 decimaal.", [num(st, "Stijging", eenh="%", tol=0.05)],
                 ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (g(p2), g(p1), g(p1), pc(st, 1))])],
            tekst="Een bedrijf met %d werknemers maakt %s %s per dag. Na de komst van een nieuwe machine maken dezelfde werknemers %s %s per dag." % (n, g(n * p1), w, g(n * p2), w))
    b.mc("product", 1, "Wat is mechanisatie?", "Machines nemen werk van mensen over", ["Werknemers volgen een opleiding", "Het bedrijf neemt meer mensen aan", "Het werk wordt verdeeld in taken"],
         "Bij mechanisatie nemen machines werk van mensen over. De arbeidsproductiviteit stijgt.")
    b.mc("product", 2, "Hoe kan een bedrijf de arbeidsproductiviteit verhogen?", "Het personeel scholen", ["Meer mensen aannemen voor hetzelfde werk", "Minder machines gebruiken", "De lonen verlagen"],
         "Door scholing, mechanisatie, arbeidsverdeling en prestatieloon stijgt de arbeidsproductiviteit.")
    b.uitleg("product", 3, "Waarom daalt de kostprijs?",
             "Leg uit waarom de kostprijs per broodje daalt als de arbeidsproductiviteit stijgt.", "Uitleg",
             "Dezelfde werknemers maken meer broodjes. De loonkosten worden dan over meer broodjes verdeeld. Daardoor daalt de kostprijs per broodje.",
             ["dezelfde werknemers maken meer broodjes", "de loonkosten worden over meer broodjes verdeeld, dus de kostprijs daalt"],
             tekst="Een broodfabriek krijgt een nieuwe machine. Met hetzelfde aantal werknemers maakt de fabriek nu meer broodjes per dag.")


def maatsch(b):
    b.mc("maatsch", 1, "Wat zijn maatschappelijke kosten?", "Nadelen van de productie voor de samenleving", ["De kosten die een bedrijf zelf moet betalen",
         "De belasting die een bedrijf aan de overheid betaalt", "De lonen van alle werknemers van een bedrijf"], "Maatschappelijke kosten zijn nadelen voor de samenleving, zoals milieuvervuiling, geluidsoverlast en stank.")
    b.indeel("maatsch", 1, "Kosten of opbrengsten voor de samenleving?", "Kies bij elk gevolg van een nieuwe fabriek.", MAAT, [
        ("Er komen 200 banen bij.", 1), ("Er is stank in de wijk.", 0), ("De rivier raakt vervuild.", 0), ("Er is veel lawaai van vrachtwagens.", 0), ("Lokale bedrijven krijgen meer klanten.", 1)],
        ["Maatschappelijke kosten: nadelen voor de samenleving.", "Maatschappelijke opbrengsten: voordelen, zoals werkgelegenheid."])
    b.mc("maatsch", 2, "Welk voorbeeld past bij maatschappelijk verantwoord ondernemen?", "Minder verpakking gebruiken en afval recyclen",
         ["Zo veel mogelijk winst maken voor de eigenaren", "Alle productie verplaatsen naar een lagelonenland", "Meer reclame maken voor de nieuwe producten"],
         "Mvo: ondernemen met oog voor mens en milieu, gericht op de toekomst.")
    b.gf("maatsch", 2, [("Werkgelegenheid is een maatschappelijke opbrengst.", True),
                        ("Geluidsoverlast is een maatschappelijke opbrengst.", False),
                        ("Bij mvo let een bedrijf op mens en milieu.", True)],
         ["Opbrengst: voordeel voor de samenleving, zoals banen. Kosten: nadelen, zoals lawaai.", "Mvo: oog voor mens en milieu."])
    b.uitleg("maatsch", 3, "Een nieuw distributiecentrum",
             "Noem een maatschappelijke opbrengst en een maatschappelijke kost van het distributiecentrum. Noem ook een manier waarop het bedrijf maatschappelijk verantwoord kan ondernemen.", "Opbrengst, kost en mvo",
             "Opbrengst: er komen 300 banen bij. Kost: veel vrachtwagens, dus lawaai en luchtvervuiling. Mvo: bijvoorbeeld elektrische vrachtwagens gebruiken of minder verpakking.",
             ["opbrengst: werkgelegenheid (300 banen)", "kost: bijvoorbeeld lawaai of luchtvervuiling door de vrachtwagens", "mvo: een passende maatregel voor mens of milieu, zoals elektrische vrachtwagens of minder verpakking"],
             tekst="Aan de rand van een dorp komt een groot distributiecentrum van een webwinkel. Er komen 300 banen bij. Elke dag rijden er 150 vrachtwagens af en aan.")
