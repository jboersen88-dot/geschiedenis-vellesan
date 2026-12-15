# Vragenbank H6, paragraaf 6.2 Tel uit je winst! Onderwerpen: omzet, nettores, opslag, btw.
# Inhoud: de leeromgeving van H6 (data.json, uit de PowerPoints van de docent).
import random
from decimal import Decimal as D
from vragenbank import num, keuze, deel, g, eu, ek, rnd, pc
from vbhulp import cent, heel

# product, zaak en een inkoopprijs die past (van, tot)
PROD = [("zakken hondenvoer", "dierenwinkel", 8, 25), ("sneakers", "schoenenwinkel", 30, 70), ("fietslampen", "fietsenwinkel", 5, 18), ("bossen bloemen", "bloemenzaak", 4, 12),
        ("spelcomputers", "elektronicazaak", 180, 320), ("potten verf", "bouwmarkt", 10, 35), ("rugzakken", "sportwinkel", 15, 45), ("koptelefoons", "webshop", 20, 80)]
RES = ["Winst", "Verlies"]


def vul(b):
    omzet(b)
    nettores(b)
    opslag(b)
    btw(b)


def omzet(b):
    r = random.Random(621)
    for prod, zaak, lo, hi in r.sample(PROD, 6):
        af = heel(r, 200, 2400, 10)
        ip = cent(r, lo, hi, 10)
        vp = rnd(ip * D(r.randrange(150, 220)) / 100, 1)
        b.reken("omzet", 1, "Omzet en brutowinst van een %s" % zaak, [
            deel("a", "Bereken de omzet.", [num(af * vp, "Omzet")], ["Omzet = afzet × verkoopprijs = %s × %s = %s" % (g(af), eu(vp), eu(af * vp))]),
            deel("b", "Bereken de inkoopwaarde.", [num(af * ip, "Inkoopwaarde")], ["Inkoopwaarde = afzet × inkoopprijs = %s × %s = %s" % (g(af), eu(ip), eu(af * ip))]),
            deel("c", "Bereken de brutowinst.", [num(af * (vp - ip), "Brutowinst")], ["Brutowinst = omzet − inkoopwaarde = %s − %s = %s" % (eu(af * vp), eu(af * ip), eu(af * (vp - ip)))])],
            tekst="Een %s verkoopt in een maand %s %s. De verkoopprijs is %s per stuk, de inkoopprijs %s." % (zaak, g(af), prod, eu(vp), eu(ip)))
    for prod, zaak, lo, hi in r.sample(PROD, 5):
        af = heel(r, 300, 3000, 10)
        ip = cent(r, lo, hi, 10)
        vp = rnd(ip * D(r.randrange(150, 220)) / 100, 1)
        b.reken("omzet", 2, "Terugrekenen naar de afzet", [
            deel("a", "Bereken de afzet.", [num(af, "Afzet", eenh="stuks", tol=0)], ["Afzet = omzet : verkoopprijs = %s : %s = %s" % (eu(af * vp), eu(vp), g(af))]),
            deel("b", "Bereken de brutowinst.", [num(af * (vp - ip), "Brutowinst")], ["Inkoopwaarde = %s × %s = %s" % (g(af), eu(ip), eu(af * ip)), "Brutowinst = %s − %s = %s" % (eu(af * vp), eu(af * ip), eu(af * (vp - ip)))])],
            tekst="Een %s verkoopt %s voor %s per stuk. De omzet in een maand is %s. De inkoopprijs is %s per stuk." % (zaak, prod, eu(vp), eu(af * vp), eu(ip)))
    for prod, zaak, lo, hi in r.sample(PROD, 4):
        af = heel(r, 300, 2000, 10)
        ip = cent(r, lo, hi, 10)
        vp = rnd(ip * D(r.randrange(150, 220)) / 100, 1)
        bw = af * (vp - ip)
        b.reken("omzet", 3, "Brutowinst per stuk", [
            deel("a", "Bereken de brutowinst per stuk.", [num(vp - ip, "Brutowinst per stuk")], ["%s − %s = %s" % (eu(vp), eu(ip), eu(vp - ip))]),
            deel("b", "Bereken hoeveel %s de %s heeft verkocht." % (prod, zaak), [num(af, "Afzet", eenh="stuks", tol=0)], ["Afzet = brutowinst : brutowinst per stuk = %s : %s = %s" % (eu(bw), eu(vp - ip), g(af))])],
            tekst="Een %s koopt %s in voor %s per stuk en verkoopt ze voor %s. In een maand is de brutowinst %s." % (zaak, prod, eu(ip), eu(vp), eu(bw)))
    b.mc("omzet", 1, "Wat is de afzet?", "Het aantal verkochte producten", ["Het geld dat binnenkomt door verkoop", "De winst na aftrek van alle kosten", "De prijs van één product"],
         "De afzet is een aantal, geen bedrag.")
    b.gf("omzet", 2, [("De omzet is een bedrag, de afzet is een aantal.", True),
                      ("Brutowinst = omzet − inkoopwaarde.", True),
                      ("Inkoopwaarde = afzet × verkoopprijs.", False),
                      ("De brutowinst laat zien wat er echt overblijft voor de eigenaar.", False)],
         ["Inkoopwaarde = afzet × inkoopprijs.", "Van de brutowinst gaan nog de bedrijfskosten af. Pas het nettoresultaat laat zien wat er overblijft."])


def nettores(b):
    r = random.Random(622)
    for i, (prod, zaak, lo, hi) in enumerate(r.sample(PROD, 6)):
        oz = heel(r, 20000, 90000, 100)
        iw = rnd(oz * D(r.randrange(45, 65)) / 100, -2)
        lonen, huur, energie, afs = heel(r, 3000, 12000, 100), heel(r, 1000, 4000, 100), heel(r, 300, 1500, 50), heel(r, 200, 2000, 50)
        bk = lonen + huur + energie + afs
        nr = oz - iw - bk
        b.reken("nettores", 1 if i < 3 else 2, "Het nettoresultaat van een %s" % zaak, [
            deel("a", "Bereken de brutowinst.", [num(oz - iw, "Brutowinst")], ["%s − %s = %s" % (ek(oz), ek(iw), ek(oz - iw))]),
            deel("b", "Bereken de bedrijfskosten.", [num(bk, "Bedrijfskosten")], ["%s + %s + %s + %s = %s" % (ek(lonen), ek(huur), ek(energie), ek(afs), ek(bk))]),
            deel("c", "Bereken het nettoresultaat. Vul het bedrag in zonder minteken.", [num(abs(nr), "Nettoresultaat", abs_=True)],
                 ["Nettoresultaat = brutowinst − bedrijfskosten = %s − %s = %s" % (ek(oz - iw), ek(bk), ek(nr))]),
            deel("d", "Maakt de %s winst of verlies?" % zaak, [keuze("Het bedrijf maakt", RES, 0 if nr > 0 else 1)], ["Het nettoresultaat is %s: %s." % ("positief" if nr > 0 else "negatief", "winst" if nr > 0 else "verlies")])],
            tekst="Een %s heeft in een maand een omzet van %s. De inkoopwaarde is %s. De bedrijfskosten zijn: lonen %s, huur %s, energie %s en afschrijvingen %s." % (zaak, ek(oz), ek(iw), ek(lonen), ek(huur), ek(energie), ek(afs)))
    for prod, zaak, lo, hi in r.sample(PROD, 5):
        af = heel(r, 500, 3000, 10)
        ip = cent(r, lo, hi, 10)
        vp = rnd(ip * D(r.randrange(160, 230)) / 100, 1)
        bw = af * (vp - ip)
        bk = rnd(bw * D(r.randrange(55, 120)) / 100, -1)
        nr = bw - bk
        b.reken("nettores", 3, "Van afzet tot nettoresultaat", [
            deel("a", "Bereken de brutowinst.", [num(bw, "Brutowinst")], ["Omzet = %s × %s = %s" % (g(af), eu(vp), eu(af * vp)), "Inkoopwaarde = %s × %s = %s" % (g(af), eu(ip), eu(af * ip)), "Brutowinst = %s" % eu(bw)]),
            deel("b", "Bereken het nettoresultaat. Vul het bedrag in zonder minteken.", [num(abs(nr), "Nettoresultaat", abs_=True)], ["%s − %s = %s" % (eu(bw), ek(bk), eu(nr))]),
            deel("c", "Maakt de %s winst of verlies?" % zaak, [keuze("Het bedrijf maakt", RES, 0 if nr > 0 else 1)], ["Het nettoresultaat is %s." % ("positief: winst" if nr > 0 else "negatief: verlies")])],
            tekst="Een %s verkoopt in een maand %s %s voor %s per stuk. De inkoopprijs is %s per stuk. De bedrijfskosten zijn %s." % (zaak, g(af), prod, eu(vp), eu(ip), ek(bk)))
    b.mc("nettores", 1, "Welke kosten zijn bedrijfskosten?", "Lonen, huur en energie", ["Alleen de inkoop", "De btw van de klant", "Het dividend"],
         "Bedrijfskosten zijn alle kosten naast de inkoop, zoals lonen, huur, energie en afschrijvingen.")
    b.uitleg("nettores", 3, "Veel brutowinst, toch verlies?",
             "Leg uit hoe dit kan. Gebruik de woorden brutowinst, bedrijfskosten en nettoresultaat.", "Uitleg",
             "De brutowinst is de omzet min de inkoopwaarde. Daar gaan nog de bedrijfskosten af, zoals lonen en huur. Zijn de bedrijfskosten hoger dan de brutowinst, dan is het nettoresultaat negatief: verlies.",
             ["van de brutowinst gaan nog de bedrijfskosten af", "de bedrijfskosten zijn hoger dan de brutowinst, dus het nettoresultaat is negatief (verlies)"],
             tekst="Een kledingwinkel heeft een brutowinst van €30.000 per jaar. Toch maakt de winkel verlies.")


def opslag(b):
    r = random.Random(623)
    for prod, zaak, lo, hi in r.sample(PROD, 6):
        ip = cent(r, lo, hi, 10)
        p = r.choice([40, 50, 60, 75, 80, 85, 100, 120])
        ops = rnd(D(p) / 100 * ip, 2)
        b.reken("opslag", 1, "De verkoopprijs met de brutowinstopslag", [
            deel("a", "Bereken de brutowinstopslag in euro's.", [num(ops, "Brutowinstopslag")], ["(%d : 100) × %s = %s" % (p, g(ip, 2), eu(ops))]),
            deel("b", "Bereken de verkoopprijs.", [num(ip + ops, "Verkoopprijs")], ["Verkoopprijs = inkoopprijs + brutowinstopslag = %s + %s = %s" % (eu(ip), eu(ops), eu(ip + ops))])],
            tekst="Een %s koopt %s in voor %s per stuk. De winkel rekent een brutowinstopslag van %d%% van de inkoopprijs." % (zaak, prod, eu(ip), p))
    for prod, zaak, lo, hi in r.sample(PROD, 5):
        ip = cent(r, lo, hi, 10)
        p = r.choice([25, 40, 50, 60, 75, 80])
        vp = rnd(ip * (1 + D(p) / 100), 2)
        b.reken("opslag", 2, "Hoeveel procent opslag?", [
            deel("a", "Bereken de brutowinstopslag in euro's.", [num(vp - ip, "Brutowinstopslag")], ["%s − %s = %s" % (eu(vp), eu(ip), eu(vp - ip))]),
            deel("b", "Bereken de brutowinstopslag in procenten van de inkoopprijs. Rond af op 1 decimaal.", [num(rnd((vp - ip) / ip * 100, 1), "Opslag", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(vp - ip, 2), g(ip, 2), pc(rnd((vp - ip) / ip * 100, 1), 1))])],
            tekst="Een %s koopt %s in voor %s per stuk en verkoopt ze voor %s per stuk (zonder btw)." % (zaak, prod, eu(ip), eu(vp)))
    for prod, zaak, lo, hi in r.sample(PROD, 4):
        ip = cent(r, lo, hi, 10)
        p1, p2 = r.choice([50, 60, 75]), r.choice([80, 90, 100])
        v1, v2 = rnd(ip * (1 + D(p1) / 100), 2), rnd(ip * (1 + D(p2) / 100), 2)
        b.reken("opslag", 3, "Hogere opslag", [
            deel("a", "Bereken de verkoopprijs nu en de nieuwe verkoopprijs.", [num(v1, "Verkoopprijs nu"), num(v2, "Nieuwe verkoopprijs")],
                 ["Nu: %s + ((%d : 100) × %s) = %s" % (eu(ip), p1, g(ip, 2), eu(v1)), "Nieuw: %s + ((%d : 100) × %s) = %s" % (eu(ip), p2, g(ip, 2), eu(v2))]),
            deel("b", "Met hoeveel procent stijgt de verkoopprijs? Rond af op 1 decimaal.", [num(rnd((v2 - v1) / v1 * 100, 1), "Stijging", eenh="%", tol=0.05)],
                 ["(nieuw − oud) : oud × 100", "(%s − %s) : %s × 100 = %s" % (g(v2, 2), g(v1, 2), g(v1, 2), pc(rnd((v2 - v1) / v1 * 100, 1), 1))])],
            tekst="Een %s koopt %s in voor %s per stuk. De opslag is nu %d%% van de inkoopprijs. De eigenaar wil een opslag van %d%%." % (zaak, prod, eu(ip), p1, p2))
    b.mc("opslag", 1, "Wat is de brutowinstopslag?", "Het bedrag dat de winkel boven op de inkoopprijs zet", ["De belasting die de klant boven op de prijs betaalt",
         "Het geld dat overblijft na aftrek van alle kosten", "Het bedrag dat de winkel betaalt aan de leverancier"],
         "De brutowinstopslag zet de winkelier boven op de inkoopprijs, vaak als percentage van de inkoopprijs.")


def btw(b):
    r = random.Random(624)
    for prod, zaak, lo, hi in r.sample(PROD, 6):
        vp = cent(r, 5, 150, 5)
        t = r.choice([21, 21, 9])
        bt = rnd(D(t) / 100 * vp, 2)
        b.reken("btw", 1, "De consumentenprijs", [
            deel("a", "Bereken de btw per stuk.", [num(bt, "Btw")], ["(%d : 100) × %s = %s" % (t, g(vp, 2), eu(bt))]),
            deel("b", "Bereken de consumentenprijs.", [num(vp + bt, "Consumentenprijs")], ["Consumentenprijs = verkoopprijs + btw = %s + %s = %s" % (eu(vp), eu(bt), eu(vp + bt))])],
            tekst="Een %s verkoopt %s voor %s per stuk, zonder btw. Het btw-tarief is %d%%." % (zaak, prod, eu(vp), t))
    for prod, zaak, lo, hi in r.sample(PROD, 5):
        ip = cent(r, lo, hi, 10)
        p = r.choice([50, 60, 75, 80, 100])
        vp = rnd(ip * (1 + D(p) / 100), 2)
        bt = rnd(D("0.21") * vp, 2)
        b.reken("btw", 2, "Van inkoopprijs naar consumentenprijs", [
            deel("a", "Bereken de verkoopprijs.", [num(vp, "Verkoopprijs")], ["%s + ((%d : 100) × %s) = %s" % (eu(ip), p, g(ip, 2), eu(vp))]),
            deel("b", "Bereken de consumentenprijs.", [num(vp + bt, "Consumentenprijs")], ["Btw: (21 : 100) × %s = %s" % (g(vp, 2), eu(bt)), "%s + %s = %s" % (eu(vp), eu(bt), eu(vp + bt))])],
            tekst="Een %s koopt %s in voor %s per stuk. De brutowinstopslag is %d%% van de inkoopprijs. Het btw-tarief is 21%%." % (zaak, prod, eu(ip), p))
    ETEN = ["een taart", "een fruitmand", "een doos bonbons", "een kaasplank"]
    DING = ["een vaas", "een kaars", "een fotolijst", "een dienblad"]
    for i in range(4):
        e, d = r.choice(ETEN), r.choice(DING)
        v9, v21 = cent(r, 8, 40, 5), cent(r, 8, 40, 5)
        b9, b21 = rnd(D("0.09") * v9, 2), rnd(D("0.21") * v21, 2)
        b.reken("btw", 3, "Een bon met twee btw-tarieven", [
            deel("a", "Bereken de btw op %s en de btw op %s." % (e, d), [num(b9, "Btw op %s" % e), num(b21, "Btw op %s" % d)],
                 ["%s: (9 : 100) × %s = %s" % (e, g(v9, 2), eu(b9)), "%s: (21 : 100) × %s = %s" % (d, g(v21, 2), eu(b21))]),
            deel("b", "Bereken wat de klant in totaal betaalt.", [num(v9 + b9 + v21 + b21, "Totaal")],
                 ["%s + %s + %s + %s = %s" % (eu(v9), eu(b9), eu(v21), eu(b21), eu(v9 + b9 + v21 + b21))])],
            tekst="Een cadeauwinkel verkoopt %s voor %s en %s voor %s. Dit zijn de prijzen zonder btw. Op eten is de btw 9%%, op de andere producten 21%%." % (e, eu(v9), d, eu(v21)))
    b.mc("btw", 1, "Wat is het verschil tussen de verkoopprijs en de consumentenprijs?", "Bij de consumentenprijs zit de btw erbij",
         ["Bij de verkoopprijs zit de btw erbij", "Bij de consumentenprijs zit de opslag er niet bij", "Er is geen verschil, het is hetzelfde"],
         "Verkoopprijs: zonder btw. Consumentenprijs: wat de klant betaalt, met btw.")
    b.gf("btw", 2, [("Btw is belasting over de toegevoegde waarde.", True),
                    ("De consument betaalt de btw.", True),
                    ("Het btw-tarief is altijd 21%.", False),
                    ("De consumentenprijs is lager dan de verkoopprijs.", False)],
         ["Btw: belasting over de toegevoegde waarde. De consument betaalt die boven op de verkoopprijs: 21% of 9%.", "Daarom is de consumentenprijs hoger dan de verkoopprijs."])
