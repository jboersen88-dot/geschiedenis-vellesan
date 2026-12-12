# Vragenbank H5, paragraaf 5.4 Geld genoeg? Onderwerpen: begroting, saldo, miljard, belastingen.
# Bron: de dia's van de docent bij 5.4 (versie 2026), zijn herhalingsvragen met nakijkmodel en de begrippen van de leeromgeving.
# Keuzes:
#   - op Prinsjesdag leest de koning de troonrede voor; de minister van Financiën biedt de miljoenennota aan (correctie in de dia's van 2026);
#   - de regels "tekort hoogstens 3%" en "staatsschuld hoogstens 60% van het bbp" staan niet in de dia's van 2026 en niet in lesapp.py: niet gebruikt;
#   - echte cijfers staan in precies één vraag (begroting, 2 sterren), met "volgens de Miljoenennota 2027" erbij;
#   - alle andere bedragen gaan over "een land" en zijn verzonnen. Het zijn geen cijfers van Nederland.
import random
from decimal import Decimal as D
from vragenbank import num, keuze, form, ber, deel, g, ek, pc, rnd, F_PCT, F_DEEL
from vbhulp import personen, heel

ME, MN = "miljard euro", "miljoen euro"
SOORT = ["Begrotingstekort", "Begrotingsoverschot"]
LENEN = "Bij een tekort leent het land dat bedrag erbij. Bij een overschot lost het land met dat bedrag schuld af."
FORM_RU = "Je berekent hoeveel procent van de uitgaven van een land naar rente gaat."
FORM_ZU = "Je berekent hoeveel procent van de uitgaven van een land naar de zorg gaat."
FORM_SB = "Je berekent hoeveel procent van het bbp de staatsschuld van een land is."
FORM_BI = "Je berekent hoeveel procent van de inkomsten van een land uit indirecte belastingen komt."
FORM_RENTE = "Je berekent hoeveel rente een land per jaar betaalt bij een rentepercentage."
# Deze getallen staan al in een toets van de docent, in een voorbeeld of op de site: niet opnieuw gebruiken.
VERBODEN = {(D(310), D(324)), (D(380), D(400)), (D(372), D(391))}
# Echte bedragen en percentages uit de dia's (Miljoenennota 2027): die mogen niet toevallig in een verzonnen opgave staan.
ECHT = {D("516.8"), D("481.2"), D("35.6"), D("12.9"), D("46.9"), D("28.9")}


def echt(*xs):
    return any(x in ECHT for x in xs)


def mrd(x):
    return "€%s miljard" % g(x)


def mln(x):
    return "€%s miljoen" % g(x)


def tiende(r, lo, hi):
    """Een getal met één decimaal tussen lo en hi."""
    return D(r.randrange(lo * 10, hi * 10 + 1)) / 10


def pct1(deel_, geheel):
    """Een percentage op 1 decimaal, en of de uitkomst ver genoeg van een afrondgrens ligt."""
    p = deel_ / geheel * 100
    P = rnd(p, 1)
    return P, abs(p - P) < D("0.04")


def som(xs):
    return " + ".join(g(x) for x in xs)


def d_saldo(id_, vraag, ink, uit):
    """Tekort of overschot kiezen en het bedrag invullen."""
    s = ink - uit
    assert s != 0
    if s < 0:
        slot = "Het saldo is negatief. De uitgaven zijn hoger: een begrotingstekort van %s." % mrd(-s)
    else:
        slot = "Het saldo is positief. De inkomsten zijn hoger: een begrotingsoverschot van %s." % mrd(s)
    return deel(id_, vraag, [keuze("Tekort of overschot?", SOORT, 0 if s < 0 else 1), num(abs(s), "Bedrag", eenh=ME)],
                ["Saldo = inkomsten − uitgaven", "%s − %s = %s" % (g(ink), g(uit), g(s)), slot])


def d_schuld(id_, vraag, S, ink, uit):
    """De staatsschuld na een tekort (erbij) of een overschot (eraf)."""
    s = ink - uit
    E = S - s
    if s < 0:
        uitw = ["Het land leent het tekort erbij. De staatsschuld wordt groter.", "%s + %s = %s" % (g(S), g(-s), mrd(E))]
    else:
        uitw = ["Het land lost met het overschot schuld af. De staatsschuld wordt kleiner.", "%s − %s = %s" % (g(S), g(s), mrd(E))]
    return deel(id_, vraag, [num(E, "Staatsschuld", eenh=ME)], uitw)


def vul(b):
    begroting(b)
    saldo1(b)
    saldo2(b)
    saldo3(b)
    saldo_begrip(b)
    miljard1(b)
    miljard2(b)
    miljard3(b)
    miljard_begrip(b)
    belastingen(b)


# ------------------------------------------------------------------ rijksbegroting, tekort en staatsschuld
def begroting(b):
    ps = personen(5401, 1)

    # 1 ster: de begrippen kennen
    b.mc("begroting", 1, "Wanneer is het Prinsjesdag?", "Op de derde dinsdag van september",
         ["Op de eerste dinsdag van september", "Op de derde dinsdag van november", "Op de derde donderdag van september"],
         "Prinsjesdag is elk jaar op de derde dinsdag van september.")
    b.mc("begroting", 1, "Op Prinsjesdag leest de koning de plannen van de regering voor. Hoe heet die toespraak?", "De troonrede",
         ["De miljoenennota", "De rijksbegroting", "De kersttoespraak"],
         "De koning leest op Prinsjesdag de troonrede voor. Daarin staan de plannen van de regering voor het nieuwe jaar.")
    b.mc("begroting", 1, "Wat is een begrotingsoverschot?", "De verwachte inkomsten zijn hoger dan de uitgaven",
         ["De verwachte uitgaven zijn hoger dan de inkomsten", "De inkomsten en de uitgaven zijn precies even hoog", "De overheid heeft al haar leningen terugbetaald"],
         "Bij een begrotingsoverschot verwacht de overheid meer inkomsten dan uitgaven. Er blijft geld over.")
    b.mc("begroting", 1, "Hoe noem je alle leningen van de overheid samen?", "De staatsschuld",
         ["Het begrotingstekort", "De rijksbegroting", "De miljoenennota"],
         "Alle leningen van de overheid samen zijn de staatsschuld. Een ander woord is overheidsschuld.")
    b.mc("begroting", 1, "De overheid heeft een begrotingstekort en moet lenen. Bij wie kan de overheid geld lenen?", "Bij banken en pensioenfondsen",
         ["Bij het CBS en het CPB", "Bij de Tweede Kamer en de koning", "Bij de Belastingdienst en de SER"],
         "De overheid leent bij burgers, banken, verzekeraars en pensioenfondsen. Dat kan ook in het buitenland.")
    b.gf("begroting", 1, [("In de rijksbegroting staan de verwachte inkomsten en uitgaven van het Rijk.", True),
                          ("De rijksbegroting gaat over het jaar dat al voorbij is.", False),
                          ("Op Prinsjesdag maakt de regering de plannen voor het nieuwe jaar bekend.", True),
                          ("Bij een begrotingstekort houdt de overheid geld over.", False),
                          ("Over de staatsschuld betaalt de overheid rente.", True)],
         ["De rijksbegroting gaat over het komende jaar: de verwachte inkomsten en uitgaven van het Rijk.",
          "Bij een begrotingstekort zijn de verwachte uitgaven hoger dan de verwachte inkomsten. De overheid komt geld tekort."])
    paren = [(D(410), D(395)), (D(300), D(320))]   # (inkomsten, uitgaven)
    zin = ["Inkomsten: %s. Uitgaven: %s." % (mrd(i), mrd(u)) for i, u in paren]
    cat = [0 if i < u else 1 for i, u in paren]
    assert cat == [1, 0]
    b.indeel("begroting", 1, "Tekort of overschot?", "Kies bij elke zin: hoort dit bij een begrotingstekort of bij een begrotingsoverschot?",
             SOORT, [
                 ("De verwachte uitgaven zijn hoger dan de verwachte inkomsten.", 0),
                 ("Er blijft geld over.", 1),
                 ("De overheid moet geld lenen.", 0),
                 (zin[0], cat[0]),
                 (zin[1], cat[1]),
                 ("De verwachte inkomsten zijn hoger dan de verwachte uitgaven.", 1)],
             ["Tekort: de uitgaven zijn hoger dan de inkomsten. De overheid moet lenen.",
              "Overschot: de inkomsten zijn hoger dan de uitgaven. Er blijft geld over."])

    # 2 sterren: toepassen
    U27, I27 = D("516.8"), D("481.2")   # Miljoenennota 2027: zo staan de bedragen in de dia's van de docent (2026)
    T27 = U27 - I27
    assert T27 == D("35.6")
    b.mc("begroting", 2, "Volgens de Miljoenennota 2027 verwacht het Rijk in 2027 %s aan uitgaven en %s aan inkomsten. Wat klopt?" % (mrd(U27), mrd(I27)),
         "Er is een begrotingstekort van %s" % mrd(T27),
         ["Er is een begrotingsoverschot van %s" % mrd(T27), "De staatsschuld wordt %s kleiner" % mrd(T27), "De staatsschuld is in totaal %s" % mrd(T27)],
         "De verwachte uitgaven zijn hoger dan de verwachte inkomsten: %s − %s = %s tekort. Dat is het tekort van één jaar, niet de hele staatsschuld."
         % (g(U27), g(I27), mrd(T27)))
    b.mc("begroting", 2, "De zorg kost de overheid volgend jaar meer geld. De inkomsten blijven gelijk. De regering wil de belastingen niet verhogen en wil ook niet lenen. Wat kan de regering dan doen?",
         "Bezuinigen op andere uitgaven",
         ["Meer uitgeven aan onderwijs", "De btw op producten verlagen", "Meer subsidie aan bedrijven geven"],
         "Bij een tekort kan de overheid drie dingen doen: bezuinigen, de inkomsten verhogen of lenen. Hier blijft alleen bezuinigen over.")
    b.mc("begroting", 2, "Een land geeft elk jaar €5 miljard meer uit dan er binnenkomt. Het land bezuinigt niet en verhoogt de belastingen niet. Wat gebeurt er elk jaar?",
         "Het land leent er elk jaar €5 miljard bij",
         ["De staatsschuld daalt elk jaar met €5 miljard", "Het land houdt elk jaar €5 miljard over", "Het land betaalt elk jaar €5 miljard rente"],
         "Meer uitgeven dan er binnenkomt is een tekort. Het land moet dat bedrag lenen. De staatsschuld groeit dus elk jaar.")
    b.mc("begroting", 2, "In september maakt de regering de rijksbegroting voor volgend jaar bekend. Waarom zijn de bedragen daarin nog niet zeker?",
         "Het zijn verwachtingen voor een jaar dat nog komt",
         ["Het CBS heeft de bedragen nog niet opgeteld", "De gemeenten moeten alle bedragen eerst goedkeuren", "De koning mag de bedragen later nog aanpassen"],
         "In de rijksbegroting staan de verwachte inkomsten en uitgaven voor het komende jaar. Het kan dus anders lopen.")
    b.gf("begroting", 2, [("De overheid leent alleen geld in Nederland.", False),
                          ("Een ander woord voor staatsschuld is overheidsschuld.", True),
                          ("Een begrotingsoverschot komt vaker voor dan een begrotingstekort.", False),
                          ("De minister van Financiën biedt de miljoenennota aan de Tweede Kamer aan.", True),
                          ("De koning leest op Prinsjesdag de miljoenennota voor.", False)],
         ["De overheid leent ook in het buitenland.", "Een begrotingstekort komt vaker voor dan een begrotingsoverschot.",
          "De koning leest de troonrede voor. De miljoenennota is de toelichting bij de rijksbegroting. De minister van Financiën biedt die aan de Tweede Kamer aan."])
    b.indeel("begroting", 2, "Wat doet de overheid aan het tekort?", "Kies bij elke zin wat de overheid doet.",
             ["Bezuinigen", "Inkomsten verhogen", "Lenen"], [
                 ("Er gaat minder geld naar onderwijs.", 0),
                 ("De btw gaat omhoog.", 1),
                 ("De overheid haalt geld op bij pensioenfondsen. Dat betaalt zij later terug.", 2),
                 ("De overheid geeft minder uit aan de zorg.", 0),
                 ("De accijns op benzine gaat omhoog.", 1),
                 ("Banken geven de overheid geld. De overheid betaalt daar rente over.", 2)],
             ["Bezuinigen: de overheid geeft minder uit.", "Inkomsten verhogen: de belastingen gaan omhoog.",
              "Lenen: de overheid krijgt geld dat zij later terugbetaalt, met rente."])

    # 3 sterren: combineren en uitleggen
    b.uitleg("begroting", 3, "Meer mensen aan het werk",
             "Leg uit waarom het begrotingstekort van dit land daardoor kleiner wordt. Gebruik de woorden belasting en uitkeringen.",
             "Waarom wordt het tekort kleiner?",
             "Meer mensen werken en verdienen loon. Zij betalen loonbelasting, dus de overheid krijgt meer belasting binnen. Er zijn minder werklozen, dus de overheid betaalt minder uitkeringen. De inkomsten stijgen en de uitgaven dalen. Het tekort wordt kleiner.",
             ["de overheid krijgt meer belasting binnen (de inkomsten stijgen)", "de overheid betaalt minder uitkeringen (de uitgaven dalen)"],
             tekst="De economie van een land groeit. Dit jaar hebben veel meer mensen werk dan vorig jaar. Het land heeft een begrotingstekort.")
    p = ps[0]
    b.uitleg("begroting", 3, "Is een hoge staatsschuld erg?",
             "Leg uit waarom een hoge staatsschuld een nadeel is voor de begroting. Gebruik het woord rente. Schrijf ook op wat dat betekent voor de andere uitgaven van de overheid.",
             "Waarom is een hoge staatsschuld een nadeel?",
             "Over de staatsschuld betaalt de overheid rente. Hoe hoger de schuld, hoe meer rente. Dat geld kan de overheid niet meer aan andere dingen uitgeven, zoals zorg of wegen.",
             ["hoe hoger de staatsschuld, hoe meer rente de overheid betaalt",
              "dat geld kan de overheid niet aan andere dingen uitgeven (er blijft minder over voor bijvoorbeeld zorg, onderwijs of wegen)"],
             tekst="%s zegt: “Een hoge staatsschuld is niet erg. De overheid kan toch altijd geld bijlenen.”" % p.n)
    b.mc("begroting", 3, "De overheid heeft een begrotingstekort. Zij bezuinigt niet en verhoogt de belastingen niet. Wat is het gevolg?",
         "De overheid leent en de staatsschuld groeit",
         ["De overheid leent en de staatsschuld daalt", "De overheid spaart en de staatsschuld groeit", "De overheid spaart en de staatsschuld daalt"],
         "Blijft er een tekort, dan moet de overheid lenen. Elke nieuwe lening komt bij de staatsschuld.")
    b.mc("begroting", 3, "Een land heeft dit jaar een begrotingsoverschot. Het land betaalt met dat geld leningen terug. Het rentepercentage blijft gelijk. Wat is het gevolg voor volgend jaar?",
         "Een lagere staatsschuld en minder rente",
         ["Een hogere staatsschuld en meer rente", "Een lagere staatsschuld en meer rente", "Een hogere staatsschuld en minder rente"],
         "Het land lost schuld af. De staatsschuld wordt lager. Over een lagere schuld betaalt het land minder rente.")
    b.mc("begroting", 3, "Een land heeft drie jaar achter elkaar een begrotingstekort. Het rentepercentage blijft gelijk. Wat gebeurt er met de rente die het land betaalt?",
         "Die stijgt, want de staatsschuld wordt groter",
         ["Die daalt, want de staatsschuld wordt kleiner", "Die blijft gelijk, want het percentage blijft gelijk", "Die stijgt, want het rentepercentage wordt hoger"],
         "Elk tekort komt bij de staatsschuld. Over een grotere schuld betaalt het land meer rente, ook als het percentage gelijk blijft.")
    # de stellingen gaan over de begroting zelf; welke belasting bij groei meer oplevert, staat al bij het onderwerp groei (5.2)
    b.gf("begroting", 3, [("Bij economische groei krijgt de overheid meer belasting binnen. Het begrotingstekort wordt daardoor groter.", False),
                          ("Een land kan een begrotingsoverschot hebben en toch een staatsschuld.", True),
                          ("Geld dat de overheid aan rente betaalt, kan zij niet aan de zorg uitgeven.", True),
                          ("Wordt de staatsschuld groter en blijft het rentepercentage gelijk, dan betaalt de overheid minder rente.", False),
                          ("Bij een begrotingstekort kan de overheid maar één ding doen: lenen.", False)],
         ["Bij economische groei krijgt de overheid meer belasting binnen en betaalt zij minder uitkeringen. Het tekort wordt dan kleiner.",
          "Een overschot gaat over één jaar. De staatsschuld is alles wat de overheid eerder heeft geleend en nog niet heeft terugbetaald.",
          "Over een grotere staatsschuld betaalt de overheid meer rente. Dat geld is er niet meer voor andere uitgaven.",
          "Bij een tekort kan de overheid ook bezuinigen of de belastingen verhogen."])
    b.indeel("begroting", 3, "Groter of kleiner tekort?", "Kies bij elke zin wat er met het begrotingstekort gebeurt.",
             ["Het tekort wordt kleiner", "Het tekort wordt groter"], [
                 ("De kosten van de zorg lopen op.", 1),
                 ("De overheid verhoogt de btw.", 0),
                 ("Er gaat meer geld naar defensie.", 1),
                 ("De economie groeit. Meer mensen hebben werk.", 0),
                 ("De overheid bezuinigt op wegen.", 0),
                 ("Het land moet meer rente betalen over de staatsschuld.", 1)],
             ["Kleiner: de inkomsten stijgen (hogere belasting, economische groei) of de uitgaven dalen (bezuinigen).",
              "Groter: de uitgaven stijgen (zorg, defensie, rente) en de inkomsten blijven gelijk."],
             tekst="Een land heeft een begrotingstekort. Bij elke zin verandert er één ding. De rest blijft gelijk.")


# ------------------------------------------------------------------ tekort, overschot en staatsschuld berekenen
def saldo1(b):
    r = random.Random(5421)
    # soort 1: tekort of overschot, daarna de staatsschuld (hele miljarden)
    for vorm, teken in ((0, -1), (1, 1), (2, -1)):
        while True:
            I = heel(r, 220, 480, 10)
            v = D(r.choice([6, 8, 9, 12, 14, 15, 18, 20]))
            U = I + v if teken < 0 else I - v
            S = heel(r, 250, 600, 10)
            if (I, U) not in VERBODEN:
                break
        tabel = None
        vraag_b = "Hoe groot is de staatsschuld aan het eind van het jaar?"
        if vorm == 0:
            titel = "Inkomsten en uitgaven van een land"
            tekst = "Een land krijgt dit jaar %s binnen aan belastingen en premies. Het land geeft %s uit. Aan het begin van het jaar is de staatsschuld %s. %s" % (mrd(I), mrd(U), mrd(S), LENEN)
        elif vorm == 1:
            titel = "De begroting voor volgend jaar"
            tekst = "De regering van een land maakt de begroting voor volgend jaar. Zij verwacht %s aan uitgaven en %s aan inkomsten. Aan het begin van volgend jaar is de staatsschuld %s. %s" % (mrd(U), mrd(I), mrd(S), LENEN)
            vraag_b = "De begroting komt precies uit. Hoe groot is de staatsschuld aan het eind van volgend jaar?"
        else:
            titel = "Een begroting in een tabel"
            tekst = LENEN
            tabel = [["Begroting van een land", "Bedrag"], ["Verwachte inkomsten", mrd(I)], ["Verwachte uitgaven", mrd(U)],
                     ["Staatsschuld aan het begin van het jaar", mrd(S)]]
        b.reken("saldo", 1, titel, [
            d_saldo("a", "Heeft het land een begrotingstekort of een begrotingsoverschot? Hoe groot is dat?", I, U),
            d_schuld("b", vraag_b, S, I, U)], tekst=tekst, tabel=tabel)

    # soort 2: rente als deel van de uitgaven
    U = heel(r, 200, 500, 50)
    P = D(r.choice([2, 3, 4, 5, 6]))
    R = U * P / 100
    b.reken("saldo", 1, "Hoeveel gaat er naar rente?", [
        deel("a", "Bereken hoeveel procent van de uitgaven naar rente gaat.",
             [form(F_DEEL, FORM_RU),
              ber("Een land geeft in totaal %s uit. Daarvan is %s rente over de staatsschuld. Bereken hoeveel procent van de uitgaven naar rente gaat." % (mrd(U), mrd(R)),
                  "(%s : %s) × 100 = %s" % (g(R), g(U), g(P))),
              num(P, "Deel van de uitgaven", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "De rente is het deel, de totale uitgaven zijn het geheel.", "(%s : %s) × 100 = %s" % (g(R), g(U), pc(P))]),
        deel("b", "Hoeveel miljard euro blijft er over voor alle andere uitgaven?", [num(U - R, "Andere uitgaven", eenh=ME)],
             ["%s − %s = %s" % (g(U), g(R), mrd(U - R)), "Geld dat naar rente gaat, kan het land niet aan iets anders uitgeven."])],
        tekst="Een land geeft dit jaar in totaal %s uit. Daarvan is %s rente over de staatsschuld." % (mrd(U), mrd(R)))

    # soort 3: de staatsschuld als deel van het bbp
    while True:
        B = heel(r, 400, 900, 100)
        P = D(r.choice([40, 45, 50, 55, 65, 70, 75, 80]))
        if (B, P) != (D(600), D(70)):   # staat al in een oefentoets van de docent
            break
    S = B * P / 100
    b.reken("saldo", 1, "De staatsschuld en het bbp", [
        deel("a", "Bereken hoeveel procent van het bbp de staatsschuld is.",
             [form(F_DEEL, FORM_SB),
              ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is." % (mrd(B), mrd(S)),
                  "(%s : %s) × 100 = %s" % (g(S), g(B), g(P))),
              num(P, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "De staatsschuld is het deel, het bbp is het geheel.", "(%s : %s) × 100 = %s" % (g(S), g(B), pc(P))])],
        tekst="Het bbp van een land is %s. De staatsschuld van dat land is %s." % (mrd(B), mrd(S)))

    # soort 4: rente over de staatsschuld
    S = heel(r, 200, 600, 100)
    p = D(r.choice([1, 2, 3, 4]))
    N = r.choice([3, 4, 5])
    R = S * p / 100
    b.reken("saldo", 1, "Rente over de staatsschuld", [
        deel("a", "Bereken hoeveel miljard euro rente het land per jaar betaalt.",
             [form(F_PCT, FORM_RENTE),
              ber("Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar. Bereken hoeveel miljard euro rente het land per jaar betaalt." % (mrd(S), pc(p)),
                  "(%s : 100) × %s = %s" % (g(p), g(S), g(R))),
              num(R, "Rente per jaar", eenh=ME)],
             ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(S), mrd(R))]),
        deel("b", "De schuld en het percentage blijven gelijk. Bereken hoeveel miljard euro rente het land in %d jaar betaalt." % N,
             [ber("Een land betaalt %s rente per jaar. Bereken hoeveel rente het land in %d jaar betaalt." % (mrd(R), N),
                  "%s × %d = %s" % (g(R), N, g(R * N))),
              num(R * N, "Rente in %d jaar" % N, eenh=ME)],
             ["%s × %d = %s" % (g(R), N, mrd(R * N))])],
        tekst="Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar over die schuld." % (mrd(S), pc(p)))


UITG = ["Zorg", "Sociale zekerheid", "Onderwijs", "Defensie", "Rente over de staatsschuld", "Overige uitgaven"]
INK2 = ["Directe belastingen", "Indirecte belastingen", "Sociale premies", "Niet-belastingontvangsten"]
INK3 = ["Loon- en inkomstenbelasting", "Vennootschapsbelasting", "Btw", "Accijns", "Sociale premies", "Overige inkomsten"]


def saldo2(b):
    r = random.Random(5422)
    # soort 1: een tabel met uitgaven
    for teken, rij, naar, wat, titel in ((-1, 4, "rente", FORM_RU, "Waaraan geeft een land geld uit?"), (1, 0, "de zorg", FORM_ZU, "De uitgaven van een land")):
        while True:
            x = [tiende(r, 62, 108), tiende(r, 70, 118), tiende(r, 31, 54), tiende(r, 11, 29), tiende(r, 6, 15), tiende(r, 64, 112)]
            U = sum(x)
            I = U + teken * tiende(r, 5, 19)
            S = tiende(r, 310, 590)
            P, ok = pct1(x[rij], U)
            if ok and len(set(x)) == len(x) and not echt(U, I, S, abs(I - U), S - (I - U), *x):
                break
        b.reken("saldo", 2, titel, [
            deel("a", "Bereken de totale uitgaven van het land.", [num(U, "Totale uitgaven", eenh=ME)],
                 ["%s = %s" % (som(x), mrd(U))]),
            d_saldo("b", "Het land krijgt dit jaar %s binnen. Heeft het land een begrotingstekort of een begrotingsoverschot? Hoe groot is dat?" % mrd(I), I, U),
            d_schuld("c", "Aan het begin van het jaar is de staatsschuld %s. Hoe groot is de staatsschuld aan het eind van het jaar?" % mrd(S), S, I, U),
            deel("d", "Bereken hoeveel procent van de uitgaven naar %s gaat. Rond af op 1 decimaal." % naar,
                 [form(F_DEEL, wat),
                  ber("Een land geeft in totaal %s uit. Daarvan gaat %s naar %s. Bereken hoeveel procent van de uitgaven naar %s gaat. Rond af op 1 decimaal." % (mrd(U), mrd(x[rij]), naar, naar),
                      "(%s : %s) × 100 = %s" % (g(x[rij]), g(U), g(P, 1))),
                  num(P, "Deel van de uitgaven", eenh="%", tol=0.05)],
                 ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(x[rij]), g(U), pc(P, 1))])],
            tekst="De tabel laat zien waaraan een land dit jaar geld uitgeeft. " + LENEN,
            tabel=[["Uitgaven", "Bedrag in miljard euro"]] + [[n, g(y)] for n, y in zip(UITG, x)])

    # soort 2: een tabel met inkomsten
    while True:
        x = [tiende(r, 95, 150), tiende(r, 70, 110), tiende(r, 60, 100), tiende(r, 12, 30)]
        I = sum(x)
        U = I + r.choice([-1, 1]) * tiende(r, 6, 21)
        P, ok = pct1(x[1], I)
        if ok and len(set(x)) == len(x) and not echt(U, I, abs(I - U), *x):
            break
    b.reken("saldo", 2, "Waar komt het geld vandaan?", [
        deel("a", "Bereken de totale inkomsten van het land.", [num(I, "Totale inkomsten", eenh=ME)],
             ["%s = %s" % (som(x), mrd(I))]),
        d_saldo("b", "Het land geeft dit jaar %s uit. Heeft het land een begrotingstekort of een begrotingsoverschot? Hoe groot is dat?" % mrd(U), I, U),
        deel("c", "Bereken hoeveel procent van de inkomsten uit indirecte belastingen komt. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_BI),
              ber("Een land krijgt in totaal %s binnen. Daarvan komt %s uit indirecte belastingen. Bereken hoeveel procent van de inkomsten uit indirecte belastingen komt. Rond af op 1 decimaal." % (mrd(I), mrd(x[1])),
                  "(%s : %s) × 100 = %s" % (g(x[1]), g(I), g(P, 1))),
              num(P, "Deel van de inkomsten", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(x[1]), g(I), pc(P, 1))])],
        tekst="De tabel laat zien hoe een land dit jaar aan geld komt.",
        tabel=[["Inkomsten", "Bedrag in miljard euro"]] + [[n, g(y)] for n, y in zip(INK2, x)])

    # soort 3: de staatsschuld groeit en wordt vergeleken met het bbp
    while True:
        B = heel(r, 520, 980, 5)
        S = tiende(r, 250, 560)
        T = tiende(r, 8, 30)
        E = S + T
        P, ok = pct1(E, B)
        if ok and E < B and not echt(S, T, E, P):
            break
    b.reken("saldo", 2, "De staatsschuld groeit", [
        deel("a", "Hoe groot is de staatsschuld aan het eind van het jaar?", [num(E, "Staatsschuld", eenh=ME)],
             ["Het land leent het tekort erbij.", "%s + %s = %s" % (g(S), g(T), mrd(E))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_SB),
              ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(E)),
                  "(%s : %s) × 100 = %s" % (g(E), g(B), g(P, 1))),
              num(P, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "De staatsschuld is het deel, het bbp is het geheel.", "(%s : %s) × 100 = %s" % (g(E), g(B), pc(P, 1))])],
        tekst="Het bbp van een land is %s. Aan het begin van het jaar is de staatsschuld %s. Dit jaar heeft het land een begrotingstekort van %s. Het land leent dat bedrag erbij."
              % (mrd(B), mrd(S), mrd(T)))

    # soort 4: eerst de rente, dan de rente als deel van de uitgaven
    while True:
        S = heel(r, 310, 690, 10)
        p = D(r.choice(["1.2", "1.4", "1.6", "1.8", "2.2", "2.4", "2.6", "2.8", "3.2"]))
        U = heel(r, 280, 520, 5)
        R = S * p / 100
        P, ok = pct1(R, U)
        if ok and R == rnd(R, 2) and not echt(R):
            break
    p_rente = p
    b.reken("saldo", 2, "Rente en uitgaven", [
        deel("a", "Bereken hoeveel miljard euro rente het land dit jaar betaalt.",
             [form(F_PCT, FORM_RENTE),
              ber("Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar. Bereken hoeveel miljard euro rente het land per jaar betaalt." % (mrd(S), pc(p)),
                  "(%s : 100) × %s = %s" % (g(p), g(S), g(R))),
              num(R, "Rente", eenh=ME)],
             ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(S), mrd(R))]),
        deel("b", "Bereken hoeveel procent van de uitgaven naar rente gaat. Rond af op 1 decimaal.",
             [form(F_DEEL, FORM_RU),
              ber("Een land geeft in totaal %s uit. Daarvan is %s rente over de staatsschuld. Bereken hoeveel procent van de uitgaven naar rente gaat. Rond af op 1 decimaal." % (mrd(U), mrd(R)),
                  "(%s : %s) × 100 = %s" % (g(R), g(U), g(P, 1))),
              num(P, "Deel van de uitgaven", eenh="%", tol=0.05)],
             ["(deel : geheel) × 100", "(%s : %s) × 100 = %s" % (g(R), g(U), pc(P, 1))])],
        tekst="Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar over die schuld. In totaal geeft het land dit jaar %s uit." % (mrd(S), pc(p), mrd(U)))

    # soort 5: meer schuld betekent meer rente
    while True:
        S = heel(r, 300, 600, 10)
        p = D(r.choice(["1.5", "2.5", "1.8", "2.2", "3.5"]))
        X = D(r.choice([10, 20, 30, 40]))
        R1, R2 = S * p / 100, (S + X) * p / 100
        if p != p_rente and not echt(R1, R2):   # een ander percentage dan in de opgave hiervoor
            break
    assert R1 == rnd(R1, 2) and R2 == rnd(R2, 2)
    b.reken("saldo", 2, "Meer schuld, meer rente", [
        deel("a", "Bereken hoeveel miljard euro rente het land per jaar betaalt over de schuld van %s." % mrd(S),
             [form(F_PCT, FORM_RENTE),
              ber("Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar. Bereken hoeveel miljard euro rente het land per jaar betaalt." % (mrd(S), pc(p)),
                  "(%s : 100) × %s = %s" % (g(p), g(S), g(R1))),
              num(R1, "Rente per jaar", eenh=ME)],
             ["(percentage : 100) × totaal", "(%s : 100) × %s = %s" % (g(p), g(S), mrd(R1))]),
        deel("b", "Hoe groot is de staatsschuld na het tekort?", [num(S + X, "Nieuwe staatsschuld", eenh=ME)],
             ["Het land leent het tekort erbij.", "%s + %s = %s" % (g(S), g(X), mrd(S + X))]),
        deel("c", "Bereken hoeveel miljard euro rente het land per jaar betaalt over de nieuwe schuld.",
             [ber("Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar. Bereken hoeveel miljard euro rente het land per jaar betaalt." % (mrd(S + X), pc(p)),
                  "(%s : 100) × %s = %s" % (g(p), g(S + X), g(R2))),
              num(R2, "Rente per jaar", eenh=ME)],
             ["(%s : 100) × %s = %s" % (g(p), g(S + X), mrd(R2))]),
        deel("d", "Hoeveel miljard euro rente betaalt het land per jaar meer dan eerst?", [num(R2 - R1, "Meer rente", eenh=ME)],
             ["%s − %s = %s" % (g(R2), g(R1), mrd(R2 - R1)), "Een hogere staatsschuld betekent meer rente."])],
        tekst="Een land heeft een staatsschuld van %s. Het land betaalt %s rente per jaar over de schuld. Dit jaar heeft het land een begrotingstekort van %s. Het land leent dat bedrag erbij. Het rentepercentage blijft gelijk."
              % (mrd(S), pc(p), mrd(X)))


def saldo3(b):
    r = random.Random(5423)
    # soort 1: directe en indirecte belastingen als deel van de inkomsten (eerst optellen, dan het percentage)
    while True:
        x = [tiende(r, 70, 110), tiende(r, 25, 45), tiende(r, 55, 85), tiende(r, 10, 20), tiende(r, 60, 95), tiende(r, 12, 30)]
        I = sum(x)
        ind, dir_ = x[2] + x[3], x[0] + x[1]
        Pi, ok1 = pct1(ind, I)
        Pd, ok2 = pct1(dir_, I)
        if ok1 and ok2 and len(set(x)) == len(x) and not echt(I, ind, dir_, *x):
            break
    lijst = "; ".join("%s %s" % (n.lower(), g(y)) for n, y in zip(INK3, x))   # de tabel in één zin, voor het nakijken van de berekening
    b.reken("saldo", 3, "Directe en indirecte belastingen", [
        deel("a", "Bereken de totale inkomsten van het land.", [num(I, "Totale inkomsten", eenh=ME)],
             ["%s = %s" % (som(x), mrd(I))]),
        deel("b", "Bereken hoeveel procent van de inkomsten uit indirecte belastingen komt. Rond af op 1 decimaal.",
             [ber("De inkomsten van een land in miljard euro: %s. Samen is dat %s. Bereken hoeveel procent van de inkomsten uit indirecte belastingen komt. Rond af op 1 decimaal." % (lijst, g(I)),
                  "%s + %s = %s, (%s : %s) × 100 = %s" % (g(x[2]), g(x[3]), g(ind), g(ind), g(I), g(Pi, 1))),
              num(Pi, "Indirecte belastingen", eenh="%", tol=0.05)],
             ["Indirecte belastingen zitten in de prijs: btw en accijns.", "%s + %s = %s" % (g(x[2]), g(x[3]), mrd(ind)),
              "(%s : %s) × 100 = %s" % (g(ind), g(I), pc(Pi, 1))]),
        deel("c", "Bereken hoeveel procent van de inkomsten uit directe belastingen komt. Rond af op 1 decimaal.",
             [ber("De inkomsten van een land in miljard euro: %s. Samen is dat %s. Bereken hoeveel procent van de inkomsten uit directe belastingen komt. Rond af op 1 decimaal." % (lijst, g(I)),
                  "%s + %s = %s, (%s : %s) × 100 = %s" % (g(x[0]), g(x[1]), g(dir_), g(dir_), g(I), g(Pd, 1))),
              num(Pd, "Directe belastingen", eenh="%", tol=0.05)],
             ["Directe belastingen: loon- en inkomstenbelasting en vennootschapsbelasting. Sociale premies zijn geen belasting.",
              "%s + %s = %s" % (g(x[0]), g(x[1]), mrd(dir_)),
              "(%s : %s) × 100 = %s" % (g(dir_), g(I), pc(Pd, 1))])],
        tekst="De tabel laat zien hoe een land dit jaar aan geld komt.",
        tabel=[["Inkomsten", "Bedrag in miljard euro"]] + [[n, g(y)] for n, y in zip(INK3, x)])

    # soort 2: het tekort of overschot en de staatsschuld, vergeleken met het bbp
    for teken in (-1, 1):
        while True:
            B = heel(r, 540, 960, 20)
            I = tiende(r, 230, 420)
            v = tiende(r, 7, 26)
            U = I - teken * v            # teken −1: de uitgaven zijn hoger, dus een tekort
            S = tiende(r, 260, 520)
            E = S - (I - U)
            P1, ok1 = pct1(v, B)
            P2, ok2 = pct1(E, B)
            if ok1 and ok2 and E < B and B != D(600) and not echt(I, U, v, S, E, P2):
                break
        woord = "begrotingstekort" if teken < 0 else "begrotingsoverschot"
        if teken < 0:
            stap_a = "%s − %s = %s" % (g(U), g(I), g(v))
            stap_b = "%s + %s = %s" % (g(S), g(v), g(E))
            doet = "Het land leent dat bedrag erbij."
        else:
            stap_a = "%s − %s = %s" % (g(I), g(U), g(v))
            stap_b = "%s − %s = %s" % (g(S), g(v), g(E))
            doet = "Het land lost met dat bedrag schuld af."
        tekst = "Een land heeft een bbp van %s. De overheid krijgt dit jaar %s binnen en geeft %s uit. Aan het begin van het jaar is de staatsschuld %s. %s" % (mrd(B), mrd(I), mrd(U), mrd(S), LENEN)
        b.reken("saldo", 3, "Tekort, schuld en bbp" if teken < 0 else "Overschot, schuld en bbp", [
            deel("a", "Bereken hoeveel procent van het bbp het %s is. Rond af op 1 decimaal." % woord,
                 [ber("Een land heeft een bbp van %s. De overheid krijgt %s binnen en geeft %s uit. Bereken hoeveel procent van het bbp het %s is. Rond af op 1 decimaal." % (mrd(B), mrd(I), mrd(U), woord),
                      "%s, (%s : %s) × 100 = %s" % (stap_a, g(v), g(B), g(P1, 1))),
                  num(P1, "Deel van het bbp", eenh="%", tol=0.05)],
                 ["Eerst het %s: %s miljard euro" % (woord, stap_a), "(%s : %s) × 100 = %s" % (g(v), g(B), pc(P1, 1))]),
            deel("b", "Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal.",
                 [ber("Een land heeft een bbp van %s. De staatsschuld is %s. Dit jaar is er een %s van %s. %s Bereken hoeveel procent van het bbp de staatsschuld aan het eind van het jaar is. Rond af op 1 decimaal."
                      % (mrd(B), mrd(S), woord, mrd(v), doet),
                      "%s, (%s : %s) × 100 = %s" % (stap_b, g(E), g(B), g(P2, 1))),
                  num(P2, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
                 ["Eerst de staatsschuld aan het eind van het jaar: %s miljard euro" % stap_b, "(%s : %s) × 100 = %s" % (g(E), g(B), pc(P2, 1))])],
            tekst=tekst)

    # soort 3: terugrekenen van de rente naar de staatsschuld
    while True:
        S = heel(r, 320, 680, 20)
        p = D(r.choice(["1.5", "2.5", "1.25", "2", "4"]))
        R = S * p / 100
        B = heel(r, 600, 980, 10)
        P, ok = pct1(S, B)
        if ok and R == rnd(R, 1) and S < B and B != D(600) and not echt(R, P):
            break
    b.reken("saldo", 3, "Van rente naar staatsschuld", [
        deel("a", "Bereken hoe groot de staatsschuld is.",
             [ber("Een land betaalt dit jaar %s rente over de staatsschuld. Dat is %s van de staatsschuld. Bereken hoe groot de staatsschuld is." % (mrd(R), pc(p)),
                  "(%s : %s) × 100 = %s" % (g(R), g(p), g(S))),
              num(S, "Staatsschuld", eenh=ME)],
             ["%s van de staatsschuld is %s." % (pc(p), mrd(R)), "1%% is %s : %s = %s" % (g(R), g(p), g(R / p)), "100%% is %s × 100 = %s" % (g(R / p), mrd(S))]),
        deel("b", "Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal.",
             [ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(S)),
                  "(%s : %s) × 100 = %s" % (g(S), g(B), g(P, 1))),
              num(P, "Staatsschuld als deel van het bbp", eenh="%", tol=0.05)],
             ["(%s : %s) × 100 = %s" % (g(S), g(B), pc(P, 1))])],
        tekst="Een land betaalt dit jaar %s rente over de staatsschuld. Dat is %s van de staatsschuld. Het bbp van het land is %s." % (mrd(R), pc(p), mrd(B)))

    # soort 4: terugrekenen van de rente naar de totale uitgaven
    while True:
        U = heel(r, 240, 520, 20)
        p = D(r.choice(["2.5", "4", "5", "3", "2"]))
        R = U * p / 100
        I = U + r.choice([-1, 1]) * tiende(r, 6, 24)
        if R == rnd(R, 1) and not echt(R, I, abs(I - U)):
            break
    b.reken("saldo", 3, "Van rente naar uitgaven", [
        deel("a", "Bereken de totale uitgaven van het land.",
             [ber("Een land betaalt dit jaar %s rente over de staatsschuld. Dat is %s van alle uitgaven van het land. Bereken de totale uitgaven." % (mrd(R), pc(p)),
                  "(%s : %s) × 100 = %s" % (g(R), g(p), g(U))),
              num(U, "Totale uitgaven", eenh=ME)],
             ["%s van de uitgaven is %s." % (pc(p), mrd(R)), "1%% is %s : %s = %s" % (g(R), g(p), g(R / p)), "100%% is %s × 100 = %s" % (g(R / p), mrd(U))]),
        d_saldo("b", "Heeft het land een begrotingstekort of een begrotingsoverschot? Hoe groot is dat?", I, U)],
        tekst="Een land betaalt dit jaar %s rente over de staatsschuld. Dat is %s van alle uitgaven van het land. De inkomsten van het land zijn %s." % (mrd(R), pc(p), mrd(I)))

    # soort 5: twee landen vergelijken
    while True:
        Bg, Bk = heel(r, 700, 960, 20), heel(r, 220, 420, 20)   # een groot en een klein land
        Sg, Sk = tiende(r, 330, 480), tiende(r, 180, 300)
        Pg, ok1 = pct1(Sg, Bg)
        Pk, ok2 = pct1(Sk, Bk)
        if ok1 and ok2 and Sg > Sk and Pk - Pg >= 5 and Sk < Bk and not echt(Sg, Sk, Pg, Pk):
            break
    land = [("A", Sg, Bg, Pg), ("B", Sk, Bk, Pk)]
    if r.random() < 0.5:
        land = [("A", Sk, Bk, Pk), ("B", Sg, Bg, Pg)]
    j = 0 if land[0][3] > land[1][3] else 1
    delen = []
    for id_, (naam, S, B, P) in zip("ab", land):
        delen.append(deel(id_, "Bereken voor land %s hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % naam,
                          [ber("Het bbp van een land is %s. De staatsschuld is %s. Bereken hoeveel procent van het bbp de staatsschuld is. Rond af op 1 decimaal." % (mrd(B), mrd(S)),
                               "(%s : %s) × 100 = %s" % (g(S), g(B), g(P, 1))),
                           num(P, "Land %s" % naam, eenh="%", tol=0.05)],
                          ["(%s : %s) × 100 = %s" % (g(S), g(B), pc(P, 1))]))
    delen.append(deel("c", "In welk land is de staatsschuld het grootst, vergeleken met het bbp?",
                      [keuze("De grootste schuld, vergeleken met het bbp", ["Land A", "Land B"], j)],
                      ["Land A: %s. Land B: %s." % (pc(land[0][3], 1), pc(land[1][3], 1)),
                       "Land %s heeft in euro's de grootste schuld. Maar vergeleken met het bbp is de schuld van land %s het grootst." % (land[1 - j][0], land[j][0])]))
    b.reken("saldo", 3, "Welk land heeft de grootste schuld?", delen,
            tekst="Je vergelijkt de staatsschuld van twee landen.",
            tabel=[["", "Land A", "Land B"], ["Staatsschuld", mrd(land[0][1]), mrd(land[1][1])], ["Bbp", mrd(land[0][2]), mrd(land[1][2])]])


def saldo_begrip(b):
    # 1 ster
    b.mc("saldo", 1, "Het saldo van de begroting is negatief. Wat betekent dat?", "Er is een begrotingstekort",
         ["Er is een begrotingsoverschot", "De staatsschuld is afgelost", "Er zijn meer inkomsten dan uitgaven"],
         "Saldo = inkomsten − uitgaven. Is het saldo negatief, dan zijn de uitgaven hoger: een begrotingstekort.")
    i1, u1, i2, u2 = D(300), D(310), D(280), D(270)
    assert u1 - i1 == i2 - u2 == D(10)
    b.gf("saldo", 1, [("Bij een positief saldo is er een begrotingstekort.", False),
                      ("Een tekort leent het land erbij. De staatsschuld wordt dan groter.", True),
                      ("Inkomsten %s en uitgaven %s: dat is een tekort van %s." % (mrd(i1), mrd(u1), mrd(u1 - i1)), True),
                      ("Inkomsten %s en uitgaven %s: dat is een tekort van %s." % (mrd(i2), mrd(u2), mrd(i2 - u2)), False)],
         ["Saldo = inkomsten − uitgaven. Een negatief saldo is een tekort, een positief saldo een overschot.",
          "%s − %s = %s: een tekort van %s." % (g(i1), g(u1), g(i1 - u1), mrd(u1 - i1)),
          "%s − %s = %s: een overschot van %s." % (g(i2), g(u2), g(i2 - u2), mrd(i2 - u2))])

    # 2 sterren
    b.mc("saldo", 2, "Wat is het verschil tussen een begrotingstekort en de staatsschuld?",
         "Het tekort is van één jaar, de schuld van alle jaren samen",
         ["Het tekort is van alle jaren samen, de schuld van één jaar", "Het tekort is van het Rijk, de schuld is van de gemeenten", "Er is geen verschil: het zijn twee woorden voor hetzelfde"],
         "Een begrotingstekort gaat over één jaar. De staatsschuld is alles wat de overheid in alle jaren samen heeft geleend.")
    S, T, O = D(450), D(18), D(12)
    Ug, Rg = D(200), D(8)
    Pg = Rg / Ug * 100
    Sr, pr = D(300), D(2)
    Rr = Sr * pr / 100
    assert Pg == D(4) and Rr == D(6)
    b.gf("saldo", 2, [("Een land heeft %s schuld en een tekort van %s. Na dat jaar is de schuld %s." % (mrd(S), mrd(T), mrd(S + T)), True),
                      ("Een land heeft %s schuld en een overschot van %s. Na dat jaar is de schuld %s." % (mrd(S), mrd(O), mrd(S + O)), False),
                      ("Een land geeft %s uit. Daarvan is %s rente. Dat is %s van de uitgaven." % (mrd(Ug), mrd(Rg), pc(Pg)), True),
                      ("Een land betaalt %s rente over een schuld van %s. Dat is %s rente per jaar." % (pc(pr), mrd(Sr), mrd(Rr * 10)), False)],
         ["Een tekort komt bij de schuld: %s + %s = %s." % (g(S), g(T), mrd(S + T)),
          "Een overschot gaat van de schuld af: %s − %s = %s." % (g(S), g(O), mrd(S - O)),
          "(%s : %s) × 100 = %s" % (g(Rg), g(Ug), pc(Pg)),
          "(%s : 100) × %s = %s" % (g(pr), g(Sr), mrd(Rr))])

    # 3 sterren
    S, T, O = D(400), D(15), D(5)
    goed = S + T - O
    fout = [S + T + O, S - T + O, S - T - O]
    assert len({goed, *fout}) == 4
    b.mc("saldo", 3, "Een land heeft een staatsschuld van %s. In jaar 1 is er een tekort van %s. In jaar 2 is er een overschot van %s. Hoe groot is de staatsschuld na jaar 2?" % (mrd(S), mrd(T), mrd(O)),
         mrd(goed), [mrd(x) for x in fout],
         "Een tekort komt erbij, een overschot gaat eraf: %s + %s − %s = %s." % (g(S), g(T), g(O), mrd(goed)))
    b.mc("saldo", 3, "De staatsschuld van een land wordt twee keer zo groot. Het rentepercentage blijft gelijk. Wat gebeurt er met de rente die het land per jaar betaalt?",
         "Die wordt twee keer zo groot", ["Die blijft precies even groot", "Die wordt twee keer zo klein", "Die wordt vier keer zo groot"],
         "De rente is een percentage van de schuld. Twee keer zoveel schuld betekent bij hetzelfde percentage twee keer zoveel rente.")


# ------------------------------------------------------------------ miljoenen en miljarden
def miljard1(b):
    r = random.Random(5431)
    # de voorbeelden uit de les en de getallen van het Oefenlab (2,6 en 1.400, 3,2, 850, 600 ...) staan niet in deze lijsten
    xs = sorted(D(x) for x in r.sample(["1.5", "2.4", "3.5", "4.2", "5.6", "6.5", "7.2", "8.4", "10.5", "15"], 6))
    ys = sorted(D(y) for y in r.sample([300, 500, 700, 900, 1200, 1800, 2500, 4500, 6400, 750], 6))
    ctx = [("nieuwe wegen", "fietspaden", "Geld voor wegen en fietspaden"), ("de politie", "de brandweer", "Geld voor politie en brandweer"),
           ("scholen", "sporthallen", "Geld voor scholen en sporthallen"), ("dijken", "bruggen", "Geld voor dijken en bruggen"),
           ("ziekenhuizen", "huisartsen", "Geld voor ziekenhuizen en huisartsen"), ("treinen", "bussen", "Geld voor treinen en bussen")]
    r.shuffle(ctx)
    for (groot, klein, titel), x, y in zip(ctx, xs, ys):
        mn, md = x * 1000, y / 1000
        assert y < mn
        b.reken("miljard", 1, titel, [
            deel("a", "Hoeveel miljoen euro is %s?" % mrd(x),
                 [ber("Reken %s om naar miljoen euro." % mrd(x), "%s × 1.000 = %s" % (g(x), g(mn))),
                  num(mn, "Bedrag", eenh=MN)],
                 ["1 miljard = 1.000 miljoen", "%s × 1.000 = %s" % (g(x), mln(mn))]),
            deel("b", "Hoeveel miljard euro is %s?" % mln(y),
                 [ber("Reken %s om naar miljard euro." % mln(y), "%s : 1.000 = %s" % (g(y), g(md))),
                  num(md, "Bedrag", eenh=ME, tol=0.0005)],
                 ["Van miljoen naar miljard: delen door 1.000", "%s : 1.000 = %s" % (g(y), mrd(md))])],
            tekst="Een land geeft dit jaar %s uit aan %s. Voor %s is er %s." % (mrd(x), groot, klein, mln(y)))


def miljard2(b):
    r = random.Random(5432)
    # soort 1: optellen met verschillende eenheden
    klein = [140, 260, 320, 380, 470, 530, 640, 710, 780, 860, 940]
    for vorm, (een, twee, titel) in enumerate([("basisscholen", "middelbare scholen", "Geld voor scholen"), ("snelwegen", "het spoor", "Geld voor wegen en spoor"),
                                               ("de politie", "de kustwacht", "Geld voor politie en kustwacht")]):
        if vorm == 2:
            x, y = tiende(r, 2, 9), D(r.choice([35, 45, 60, 75, 90]))
        else:
            x, y = D(r.randrange(115, 980)) / 100, D(r.choice(klein))
        tekst = "Een land geeft dit jaar %s uit aan %s en %s aan %s." % (mrd(x), een, mln(y), twee)
        if vorm == 1:   # het antwoord in miljoen euro
            mn = x * 1000
            delen = [
                deel("a", "Reken %s om naar miljoen euro." % mrd(x),
                     [ber("Reken %s om naar miljoen euro." % mrd(x), "%s × 1.000 = %s" % (g(x), g(mn))), num(mn, "Bedrag", eenh=MN)],
                     ["1 miljard = 1.000 miljoen", "%s × 1.000 = %s" % (g(x), mln(mn))]),
                deel("b", "Hoeveel miljoen euro geeft het land samen uit aan %s en %s?" % (een, twee), [num(mn + y, "Samen", eenh=MN)],
                     ["%s + %s = %s" % (g(mn), g(y), mln(mn + y))])]
        else:           # het antwoord in miljard euro
            md = y / 1000
            delen = [
                deel("a", "Reken %s om naar miljard euro." % mln(y),
                     [ber("Reken %s om naar miljard euro." % mln(y), "%s : 1.000 = %s" % (g(y), g(md))), num(md, "Bedrag", eenh=ME, tol=0.0005)],
                     ["Van miljoen naar miljard: delen door 1.000", "%s : 1.000 = %s" % (g(y), mrd(md))]),
                deel("b", "Hoeveel miljard euro geeft het land samen uit aan %s en %s?" % (een, twee), [num(x + md, "Samen", eenh=ME, tol=0.0005)],
                     ["%s + %s = %s" % (g(x), g(md), mrd(x + md))])]
        b.reken("miljard", 2, titel, delen, tekst=tekst)

    # soort 2: twee plannen vergelijken
    plannen = [("een nieuwe brug", "een nieuwe tunnel", "Brug of tunnel?"), ("nieuwe windmolens", "nieuwe zonneparken", "Windmolens of zonneparken?"),
               ("een nieuw ziekenhuis", "het opknappen van oude ziekenhuizen", "Nieuw bouwen of opknappen?")]
    verschil = r.sample([40, 60, 90, 120, 150, 180, 240], 3)
    for nr, ((pa, pb, titel), teken, v) in enumerate(zip(plannen, (1, -1, r.choice([-1, 1])), verschil)):
        x = D(r.randrange(60, 480)) / 100
        v = D(v)
        mn = x * 1000
        y = mn + teken * v
        j = 0 if mn > y else 1
        if nr < 2:   # plan A omrekenen naar miljoen, het verschil in miljoen euro
            delen = [
                deel("a", "Reken de kosten van plan A om naar miljoen euro.",
                     [ber("Reken %s om naar miljoen euro." % mrd(x), "%s × 1.000 = %s" % (g(x), g(mn))), num(mn, "Plan A", eenh=MN)],
                     ["1 miljard = 1.000 miljoen", "%s × 1.000 = %s" % (g(x), mln(mn))]),
                deel("b", "Welk plan is het duurst? Hoeveel miljoen euro is het verschil?",
                     [keuze("Het duurste plan", ["Plan A", "Plan B"], j), num(v, "Verschil", eenh=MN)],
                     ["Plan A: %s. Plan B: %s." % (mln(mn), mln(y)), "%s − %s = %s" % (g(max(mn, y)), g(min(mn, y)), mln(v))])]
        else:        # plan B omrekenen naar miljard, het verschil in miljard euro
            md = y / 1000
            delen = [
                deel("a", "Reken de kosten van plan B om naar miljard euro.",
                     [ber("Reken %s om naar miljard euro." % mln(y), "%s : 1.000 = %s" % (g(y), g(md))), num(md, "Plan B", eenh=ME, tol=0.0005)],
                     ["Van miljoen naar miljard: delen door 1.000", "%s : 1.000 = %s" % (g(y), mrd(md))]),
                deel("b", "Welk plan is het duurst? Hoeveel miljard euro is het verschil?",
                     [keuze("Het duurste plan", ["Plan A", "Plan B"], j), num(v / 1000, "Verschil", eenh=ME, tol=0.0005)],
                     ["Plan A: %s. Plan B: %s." % (mrd(x), mrd(md)), "%s − %s = %s" % (g(max(x, md)), g(min(x, md)), mrd(v / 1000))])]
        b.reken("miljard", 2, titel, delen,
                tekst="Een regering kiest tussen twee plannen. Plan A is %s. Dat kost %s. Plan B is %s. Dat kost %s." % (pa, mrd(x), pb, mln(y)))


def miljard3(b):
    r = random.Random(5433)
    # soort 1: uitgaven per inwoner, en terug van een bedrag per inwoner naar miljarden
    N = D(r.choice([8, 10, 12, 15, 16, 20]))
    k = D(r.choice([2500, 3000, 3500, 4000, 4500]))
    e = D(r.choice([150, 200, 250, 300]))
    x, extra = N * k / 1000, e * N / 1000
    b.reken("miljard", 3, "Onderwijs per inwoner", [
        deel("a", "Bereken hoeveel euro het land per inwoner uitgeeft aan onderwijs.",
             [ber("Een land heeft %s miljoen inwoners. Het land geeft %s uit aan onderwijs. Bereken hoeveel euro dat per inwoner is." % (g(N), mrd(x)),
                  "%s × 1.000 = %s, %s : %s = %s" % (g(x), g(x * 1000), g(x * 1000), g(N), g(k))),
              num(k, "Per inwoner")],
             ["%s = %s" % (mrd(x), mln(x * 1000)), "%s miljoen euro : %s miljoen inwoners = %s per inwoner" % (g(x * 1000), g(N), ek(k))]),
        deel("b", "De regering wil per inwoner %s extra uitgeven aan onderwijs. Bereken hoeveel miljard euro dat kost." % ek(e),
             [ber("Een land heeft %s miljoen inwoners. De regering wil per inwoner %s extra uitgeven. Bereken hoeveel miljard euro dat kost." % (g(N), ek(e)),
                  "%s × %s = %s, %s : 1.000 = %s" % (g(e), g(N), g(e * N), g(e * N), g(extra))),
              num(extra, "Extra kosten", eenh=ME, tol=0.0005)],
             ["%s × %s miljoen inwoners = %s" % (ek(e), g(N), mln(e * N)), "%s : 1.000 = %s" % (g(e * N), mrd(extra))])],
        tekst="Een land heeft %s miljoen inwoners. Het land geeft dit jaar %s uit aan onderwijs." % (g(N), mrd(x)))

    # soort 2: twee landen vergelijken per inwoner
    while True:
        Nk, Ng = tiende(r, 5, 12), tiende(r, 14, 26)     # inwoners in miljoenen: een klein en een groot land
        xk, xg = tiende(r, 18, 45), tiende(r, 50, 95)    # uitgaven aan zorg in miljard euro
        ek_, eg = xk * 1000 / Nk, xg * 1000 / Ng
        kk, kg = rnd(ek_, 2), rnd(eg, 2)
        if kk - kg > 150 and abs(ek_ - kk) < D("0.004") and abs(eg - kg) < D("0.004") and ek_ != kk and eg != kg:
            break
    land = [("A", Nk, xk, kk), ("B", Ng, xg, kg)]
    if r.random() < 0.5:
        land = [("A", Ng, xg, kg), ("B", Nk, xk, kk)]
    j = 0 if land[0][3] > land[1][3] else 1
    delen = []
    for id_, (naam, N, x, k) in zip("ab", land):
        delen.append(deel(id_, "Bereken hoeveel euro land %s per inwoner uitgeeft aan zorg. Rond af op 2 decimalen." % naam,
                          [ber("Een land heeft %s miljoen inwoners. Het land geeft %s uit aan zorg. Bereken hoeveel euro dat per inwoner is. Rond af op 2 decimalen." % (g(N), mrd(x)),
                               "%s × 1.000 = %s, %s : %s = %s" % (g(x), g(x * 1000), g(x * 1000), g(N), g(k, 2))),
                           num(k, "Land %s per inwoner" % naam)],
                          ["%s = %s" % (mrd(x), mln(x * 1000)), "%s miljoen euro : %s miljoen inwoners = %s per inwoner" % (g(x * 1000), g(N), ek(k))]))
    delen.append(deel("c", "Welk land geeft per inwoner het meest uit aan zorg?", [keuze("Het meest per inwoner", ["Land A", "Land B"], j)],
                      ["Land %s geeft in totaal het meest uit. Maar per inwoner geeft land %s meer uit: %s tegen %s."
                       % (land[1 - j][0], land[j][0], ek(land[j][3]), ek(land[1 - j][3]))]))
    b.reken("miljard", 3, "Zorg per inwoner in twee landen", delen,
            tekst="Je vergelijkt de uitgaven aan zorg van twee landen.",
            tabel=[["", "Land A", "Land B"], ["Inwoners", "%s miljoen" % g(land[0][1]), "%s miljoen" % g(land[1][1])],
                   ["Uitgaven aan zorg", mrd(land[0][2]), mrd(land[1][2])]])

    # soort 3: de staatsschuld per inwoner
    while True:
        N = D(r.choice([8, 10, 12, 16, 20, 25]))
        k = D(r.choice([22000, 24500, 27500, 31000, 35000]))
        t = D(r.choice([500, 750, 1250, 1500]))
        S, T = N * k / 1000, N * t / 1000
        if T == rnd(T, 1):
            break
    b.reken("miljard", 3, "De staatsschuld per inwoner", [
        deel("a", "Bereken de staatsschuld per inwoner.",
             [ber("Een land heeft %s miljoen inwoners. De staatsschuld is %s. Bereken de staatsschuld per inwoner." % (g(N), mrd(S)),
                  "%s × 1.000 = %s, %s : %s = %s" % (g(S), g(S * 1000), g(S * 1000), g(N), g(k))),
              num(k, "Schuld per inwoner")],
             ["%s = %s" % (mrd(S), mln(S * 1000)), "%s miljoen euro : %s miljoen inwoners = %s per inwoner" % (g(S * 1000), g(N), ek(k))]),
        deel("b", "Dit jaar heeft het land een begrotingstekort van %s. Het land leent dat bedrag erbij. Bereken met hoeveel euro de schuld per inwoner stijgt." % mrd(T),
             [ber("Een land heeft %s miljoen inwoners. De staatsschuld stijgt met %s. Bereken met hoeveel euro de schuld per inwoner stijgt." % (g(N), mrd(T)),
                  "%s × 1.000 = %s, %s : %s = %s" % (g(T), g(T * 1000), g(T * 1000), g(N), g(t))),
              num(t, "Stijging per inwoner")],
             ["%s = %s" % (mrd(T), mln(T * 1000)), "%s miljoen euro : %s miljoen inwoners = %s per inwoner" % (g(T * 1000), g(N), ek(t))])],
        tekst="Een land heeft %s miljoen inwoners. De staatsschuld van dat land is %s." % (g(N), mrd(S)))
    vorige = (N, T)

    # soort 4: het tekort in miljoenen en per inwoner
    while True:
        N = D(r.choice([8, 9, 12, 16]))
        q = D(r.choice([300, 450, 600, 750, 900]))
        T = N * q / 1000
        I = tiende(r, 180, 420)
        U = I + T
        if T == rnd(T, 1) and N != vorige[0] and T != vorige[1] and not echt(I, U, T):   # andere getallen dan in de opgave hiervoor
            break
    b.reken("miljard", 3, "Het tekort per inwoner", [
        deel("a", "Bereken het begrotingstekort in miljoen euro.",
             [ber("Een land krijgt %s binnen en geeft %s uit. Bereken het begrotingstekort in miljoen euro." % (mrd(I), mrd(U)),
                  "%s − %s = %s, %s × 1.000 = %s" % (g(U), g(I), g(T), g(T), g(T * 1000))),
              num(T * 1000, "Tekort", eenh=MN)],
             ["%s − %s = %s" % (g(U), g(I), mrd(T)), "%s × 1.000 = %s" % (g(T), mln(T * 1000))]),
        deel("b", "Bereken hoe groot het tekort per inwoner is.",
             [ber("Een land heeft %s miljoen inwoners. Het begrotingstekort is %s. Bereken hoe groot het tekort per inwoner is." % (g(N), mln(T * 1000)),
                  "%s : %s = %s" % (g(T * 1000), g(N), g(q))),
              num(q, "Tekort per inwoner")],
             ["%s miljoen euro : %s miljoen inwoners = %s per inwoner" % (g(T * 1000), g(N), ek(q))])],
        tekst="Een land heeft %s miljoen inwoners. Het land krijgt dit jaar %s binnen en geeft %s uit." % (g(N), mrd(I), mrd(U)))

    # soort 5: drie plannen en één bedrag
    while True:
        a = D(r.choice([240, 360, 480, 520, 640, 760]))
        m = tiende(r, 1, 3)
        c = D(r.choice([85, 95, 140, 175, 230, 310]))
        tot = a / 1000 + m + c / 1000
        Bd = tiende(r, 1, 5)
        v = (Bd - tot) * 1000
        if 40 <= abs(v) <= 600:
            break
    j = 0 if v > 0 else 1
    if v > 0:
        stap = "%s − %s = %s" % (g(Bd), g(tot), g(Bd - tot))
        slot = "De regering houdt %s over." % mln(v)
    else:
        stap = "%s − %s = %s" % (g(tot), g(Bd), g(tot - Bd))
        slot = "De regering komt %s tekort." % mln(-v)
    b.reken("miljard", 3, "Is er genoeg geld voor drie plannen?", [
        deel("a", "Bereken hoeveel miljard euro de drie plannen samen kosten.",
             [ber("Drie plannen kosten %s, %s en %s. Bereken hoeveel miljard euro de drie plannen samen kosten." % (mln(a), mrd(m), mln(c)),
                  "%s : 1.000 = %s, %s : 1.000 = %s, %s + %s + %s = %s" % (g(a), g(a / 1000), g(c), g(c / 1000), g(a / 1000), g(m), g(c / 1000), g(tot))),
              num(tot, "Samen", eenh=ME, tol=0.0005)],
             ["%s = %s" % (mln(a), mrd(a / 1000)), "%s = %s" % (mln(c), mrd(c / 1000)), "%s + %s + %s = %s" % (g(a / 1000), g(m), g(c / 1000), mrd(tot))]),
        deel("b", "Is %s genoeg voor de drie plannen? Bereken hoeveel miljoen euro de regering overhoudt of tekortkomt." % mrd(Bd),
             [keuze("Is het bedrag genoeg?", ["Ja, er blijft geld over", "Nee, er is te weinig geld"], j),
              ber("Een regering heeft %s. Drie plannen kosten samen %s. Bereken hoeveel miljoen euro de regering overhoudt of tekortkomt." % (mrd(Bd), mrd(tot)),
                  "%s, %s × 1.000 = %s" % (stap, g(abs(Bd - tot)), g(abs(v)))),
              num(abs(v), "Verschil", eenh=MN)],
             ["%s miljard euro" % stap, "%s × 1.000 = %s" % (g(abs(Bd - tot)), mln(abs(v))), slot])],
        tekst="Een regering heeft %s voor drie plannen. Een nieuw ziekenhuis kost %s. Nieuwe wegen kosten %s. Extra politie kost %s." % (mrd(Bd), mln(a), mrd(m), mln(c)))

    # soort 6: van een bedrag per inwoner naar de inkomsten van de overheid
    N = D(r.choice([8, 11, 12, 14, 18]))
    h = D(r.choice([12500, 13500, 14500, 15500, 16500]))
    I = h * N / 1000
    T = tiende(r, 3, 12)
    U = I + T
    b.reken("miljard", 3, "Belasting per inwoner", [
        deel("a", "Bereken hoeveel miljard euro de overheid dit jaar binnenkrijgt.",
             [ber("Een land heeft %s miljoen inwoners. Elke inwoner betaalt gemiddeld %s aan belastingen en premies. Bereken hoeveel miljard euro de overheid binnenkrijgt." % (g(N), ek(h)),
                  "%s × %s = %s, %s : 1.000 = %s" % (g(h), g(N), g(h * N), g(h * N), g(I))),
              num(I, "Inkomsten", eenh=ME)],
             ["%s × %s miljoen inwoners = %s" % (ek(h), g(N), mln(h * N)), "%s : 1.000 = %s" % (g(h * N), mrd(I))]),
        deel("b", "Bereken hoeveel miljoen euro de overheid dit jaar tekortkomt.",
             [ber("Een land krijgt %s binnen en geeft %s uit. Bereken hoeveel miljoen euro het land tekortkomt." % (mrd(I), mrd(U)),
                  "%s − %s = %s, %s × 1.000 = %s" % (g(U), g(I), g(T), g(T), g(T * 1000))),
              num(T * 1000, "Tekort", eenh=MN)],
             ["%s − %s = %s" % (g(U), g(I), mrd(T)), "%s × 1.000 = %s" % (g(T), mln(T * 1000))])],
        tekst="Een land heeft %s miljoen inwoners. Elke inwoner betaalt dit jaar gemiddeld %s aan belastingen en premies. Het land geeft dit jaar %s uit." % (g(N), ek(h), mrd(U)))


def miljard_begrip(b):
    D1000 = D(1000)
    # 1 ster
    half = D("0.5") * D1000
    b.mc("miljard", 1, "Hoeveel is een half miljard euro?", mln(half), [mln(half / 10), mln(half * 10), mln(half / 100)],
         "1 miljard = 1.000 miljoen. Een half miljard is 0,5 × 1.000 = %s miljoen." % g(half))
    a, c, d = D(3), D(7000), D(500)
    assert a * D1000 != a * 100 and c / D1000 == D(7) and d < D1000
    b.gf("miljard", 1, [("1 miljard is 1.000 miljoen.", True),
                        ("%s is %s." % (mrd(a), mln(a * 100)), False),
                        ("%s is %s." % (mln(c), mrd(c / D1000)), True),
                        ("%s is meer dan %s." % (mln(d), mrd(1)), False)],
         ["1 miljard = 1.000 miljoen.", "%s = %s × 1.000 = %s." % (mrd(a), g(a), mln(a * D1000)),
          "%s = %s : 1.000 = %s." % (mln(c), g(c), mrd(c / D1000)), "%s is minder dan %s, want %s = %s." % (mln(d), mrd(1), mrd(1), mln(D1000))])

    # 2 sterren
    opties = [(D("1.2"), "mrd"), (D(900), "mln"), (D("0.8"), "mrd"), (D(1100), "mln")]
    inmln = [x * D1000 if e == "mrd" else x for x, e in opties]
    assert inmln[0] == max(inmln) and len(set(inmln)) == 4
    tekst = [mrd(x) if e == "mrd" else mln(x) for x, e in opties]
    b.mc("miljard", 2, "Welk bedrag is het grootst?", tekst[0], tekst[1:],
         "Reken alles om naar miljoen: %s = %s en %s = %s. Dan is %s het grootst." % (tekst[0], mln(inmln[0]), tekst[2], mln(inmln[2]), tekst[0]))
    s1 = (D("0.4") * D1000 < D(480), "%s is minder dan %s." % (mrd(D("0.4")), mln(480)))
    s2 = (D(2300) + D("0.7") * D1000 == 3 * D1000, "%s en %s zijn samen %s." % (mln(2300), mrd(D("0.7")), mrd(3)))
    s3 = (D(65) / D1000 == D("0.65"), "%s is %s." % (mln(65), mrd(D("0.65"))))
    s4 = (D("1.05") * D1000 == D(1050), "%s is %s." % (mrd(D("1.05")), mln(1050)))
    s5 = (D("0.09") * D1000 > D(100), "%s is meer dan %s." % (mrd(D("0.09")), mln(100)))
    assert [s[0] for s in (s1, s2, s3, s4, s5)] == [True, True, False, True, False]
    b.gf("miljard", 2, [(z, w) for w, z in (s1, s2, s3, s4, s5)],
         ["%s = %s." % (mrd(D("0.4")), mln(D("0.4") * D1000)), "%s = %s. %s + %s = %s = %s." % (mrd(D("0.7")), mln(700), g(2300), g(700), mln(3000), mrd(3)),
          "%s = %s : 1.000 = %s." % (mln(65), g(65), mrd(D(65) / D1000)), "%s = %s." % (mrd(D("0.09")), mln(D("0.09") * D1000))])

    # 3 sterren
    N, S = D(5), D(100)
    k = S * D1000 / N
    fout = [k / 10, k * 10, k / 1000]
    b.mc("miljard", 3, "Een land heeft %s miljoen inwoners en een staatsschuld van %s. Hoe groot is de schuld per inwoner?" % (g(N), mrd(S)),
         ek(k), [ek(x) for x in fout],
         "%s = %s. %s miljoen euro : %s miljoen inwoners = %s per inwoner." % (mrd(S), mln(S * D1000), g(S * D1000), g(N), ek(k)))
    t1 = (D("2.5") * D1000 / 10 == D(250), "%s verdeeld over 10 miljoen inwoners is %s per inwoner." % (mrd(D("2.5")), ek(250)))
    t2 = (D(100) * 8 / D1000 == D(8), "Elke inwoner betaalt %s. Bij 8 miljoen inwoners is dat samen %s." % (ek(100), mrd(8)))
    t3 = (D("2.4") * D1000 - D(2050) == D(350), "Een plan kost %s. Er is %s. Dan is er %s te weinig." % (mrd(D("2.4")), mln(2050), mln(350)))
    t4 = (D("0.9") * D1000 / 12 == D(75), "Een tekort van %s bij 12 miljoen inwoners is %s per inwoner." % (mrd(D("0.9")), ek(75)))
    t5 = (D(45) * D1000 / 15 == D(300), "%s verdeeld over 15 miljoen inwoners is %s per inwoner." % (mrd(45), ek(300)))
    assert [t[0] for t in (t1, t2, t3, t4, t5)] == [True, False, True, True, False]
    b.gf("miljard", 3, [(z, w) for w, z in (t1, t2, t3, t4, t5)],
         ["%s = %s. %s : 10 = %s per inwoner." % (mrd(D("2.5")), mln(2500), g(2500), ek(D(2500) / 10)),
          "%s × 8 miljoen inwoners = %s. Dat is %s." % (ek(100), mln(800), mrd(D(800) / D1000)),
          "%s = %s. %s − %s = %s." % (mrd(D("2.4")), mln(D("2.4") * D1000), g(D("2.4") * D1000), g(2050), mln(D("2.4") * D1000 - D(2050))),
          "%s = %s. %s : 12 = %s per inwoner." % (mrd(D("0.9")), mln(900), g(900), ek(D(900) / 12)),
          "%s = %s. %s : 15 = %s per inwoner." % (mrd(45), mln(45000), g(45000), ek(D(45000) / 15))])


# ------------------------------------------------------------------ directe en indirecte belastingen, inkomsten van de gemeente
def belastingen(b):
    ps = personen(5402, 3)

    # 1 ster: de begrippen kennen
    b.mc("belastingen", 1, "Wat is een directe belasting?", "Belasting die je rechtstreeks aan de Belastingdienst betaalt",
         ["Belasting die in de prijs van elk product zit dat je koopt", "Belasting die de winkelier afdraagt aan de Belastingdienst", "Belasting die je alleen betaalt aan de gemeente waar je woont"],
         "Een directe belasting betaal je rechtstreeks aan de Belastingdienst. Het gaat om belasting over inkomen, winst of vermogen.")
    b.mc("belastingen", 1, "Over welke drie dingen betaal je directe belasting?", "Over inkomen, winst en vermogen",
         ["Over btw, accijns en leges", "Over boodschappen, kleding en benzine", "Over afval, riool en parkeren"],
         "Directe belastingen gaan over inkomen, winst of vermogen. Voorbeelden zijn loonbelasting, inkomstenbelasting en vennootschapsbelasting.")
    b.mc("belastingen", 1, "Een bedrijf maakt winst. Welke belasting betaalt het bedrijf over die winst?", "Vennootschapsbelasting",
         ["Loonbelasting", "Onroerendezaakbelasting", "Toeristenbelasting"],
         "Bedrijven betalen vennootschapsbelasting over hun winst. Dat is een directe belasting.")
    b.mc("belastingen", 1, "Waarvoor betaal je leges aan de gemeente?", "Voor een nieuw paspoort",
         ["Voor het ophalen van afval", "Voor een nacht in een hotel", "Voor het hebben van een hond"],
         "Leges betaal je aan de gemeente voor een document of een vergunning, zoals een paspoort.")
    b.gf("belastingen", 1, [("Btw zit in de prijs van een product.", True),
                            ("Accijns is een directe belasting.", False),
                            ("Loonbelasting is een directe belasting.", True),
                            ("Ozb betaal je aan het Rijk.", False),
                            ("Uit het Gemeentefonds krijgt de gemeente geld van het Rijk.", True)],
         ["Btw en accijns zitten in de prijs. Het zijn indirecte belastingen.", "Ozb is een belasting van de gemeente."])
    b.indeel("belastingen", 1, "Direct of indirect?", "Kies bij elke belasting of het een directe of een indirecte belasting is.",
             ["Directe belasting", "Indirecte belasting"], [
                 ("Belasting over je loon", 0),
                 ("Belasting die in de prijs van een broek zit", 1),
                 ("Belasting over de winst van een bedrijf", 0),
                 ("Extra belasting op een pakje sigaretten", 1),
                 ("Belasting over je vermogen", 0),
                 ("Belasting die de winkelier afdraagt aan de Belastingdienst", 1)],
             ["Direct: je betaalt rechtstreeks aan de Belastingdienst, over inkomen, winst of vermogen.",
              "Indirect: de belasting zit in de prijs, zoals btw en accijns. De winkelier draagt haar af."])

    # 2 sterren: toepassen
    p = ps[0]
    b.mc("belastingen", 2, "%s koopt een trui in een winkel. In de prijs zit btw. Wie draagt die btw af aan de Belastingdienst?" % p.n,
         "De winkelier", ["%s zelf" % p.n, "De gemeente", "De bank"],
         "Btw is een indirecte belasting. %s betaalt de btw in de prijs. De winkelier draagt haar af aan de Belastingdienst." % p.n)
    b.mc("belastingen", 2, "Waarom heten indirecte belastingen ook kostprijsverhogende belastingen?", "Ze maken de prijs van een product hoger",
         ["Ze maken de winst van de winkel hoger", "Ze maken het loon van de werknemer lager", "Ze maken de kosten van de overheid hoger"],
         "Btw en accijns komen boven op de prijs. Het product wordt daardoor duurder.")
    b.mc("belastingen", 2, "Een automobilist krijgt een boete voor te hard rijden. Bij welke inkomsten van het Rijk hoort die boete?",
         "Niet-belastingontvangsten", ["Kostprijsverhogende belastingen", "Directe belastingen", "Sociale premies"],
         "Een boete is geen belasting en geen premie. Boetes horen bij de niet-belastingontvangsten, net als de winst van overheidsbedrijven.")
    b.mc("belastingen", 2, "Welk rijtje bestaat alleen uit inkomsten van de gemeente?", "Ozb, rioolheffing en hondenbelasting",
         ["Ozb, btw en afvalstoffenheffing", "Leges, accijns en toeristenbelasting", "Loonbelasting, leges en rioolheffing"],
         "Ozb, rioolheffing en hondenbelasting zijn van de gemeente. Btw, accijns en loonbelasting gaan naar het Rijk.")
    b.gf("belastingen", 2, [("Wie een huis huurt, betaalt geen ozb.", True),
                            ("Rioolheffing en afvalstoffenheffing zijn inkomsten van de gemeente.", True),
                            ("Toeristenbelasting betaal je aan de gemeente waar je woont.", False),
                            ("Vennootschapsbelasting is een indirecte belasting.", False),
                            ("Met de sociale premies betaalt de overheid uitkeringen van de sociale verzekeringen.", True)],
         ["Ozb is een belasting voor eigenaren van een woning.",
          "Toeristenbelasting betaal je aan de gemeente waar je verblijft, bijvoorbeeld in een hotel of op een camping.",
          "Vennootschapsbelasting is een directe belasting over de winst van een bedrijf."])
    b.indeel("belastingen", 2, "Naar het Rijk of naar de gemeente?", "Kies bij elke situatie waar het geld naartoe gaat.",
             ["Het Rijk", "De gemeente"], [
                 ("Je koopt een telefoon. In de prijs zit btw.", 0),
                 ("Je ouders betalen ozb voor hun koophuis.", 1),
                 ("Een bedrijf betaalt vennootschapsbelasting over de winst.", 0),
                 ("Je betaalt leges voor een nieuw paspoort.", 1),
                 ("Een automobilist tankt benzine. In de prijs zit accijns.", 0),
                 ("Een gezin betaalt afvalstoffenheffing.", 1)],
             ["Het Rijk: btw, accijns, loonbelasting, inkomstenbelasting en vennootschapsbelasting.",
              "De gemeente: ozb, leges, rioolheffing en afvalstoffenheffing."])

    # 3 sterren: combineren en uitleggen
    b.uitleg("belastingen", 3, "Twee plannen van de regering",
             "Leg bij elk plan uit waarom mensen daardoor minder kunnen kopen.", "Uitleg bij plan A en bij plan B",
             "Plan A: mensen betalen meer belasting over hun inkomen. Zij houden minder geld over om uit te geven. Plan B: de btw zit in de prijs. Producten worden duurder, dus mensen kunnen met hetzelfde geld minder kopen.",
             ["plan A: mensen houden minder inkomen over (minder netto)", "plan B: producten worden duurder (de prijzen stijgen)"],
             tekst="De regering wil meer geld binnenhalen. Plan A: de inkomstenbelasting gaat omhoog. Plan B: de btw gaat omhoog.")
    p = ps[1]
    b.uitleg("belastingen", 3, "Betaalt %s belasting?" % p.n,
             "Leg uit waarom %s toch belasting betaalt. Schrijf ook op of dat een directe of een indirecte belasting is." % p.n,
             "Uitleg en soort belasting",
             "In de prijs van de broek zit btw. %s betaalt die btw aan de winkel. De winkelier draagt de btw af aan de Belastingdienst. Btw is een indirecte belasting." % p.n,
             ["in de prijs van de broek zit btw (belasting in de prijs)", "dat is een indirecte belasting"],
             tekst="%s zegt: “Ik heb geen baan, dus ik betaal geen belasting.” Gisteren kocht %s een nieuwe broek." % (p.n, p.hij))
    p = ps[2]
    b.mc("belastingen", 3, "De familie van %s verhuist van een koophuis naar een huurhuis in dezelfde gemeente. Welke belasting betaalt de familie daarna niet meer?" % p.n,
         "De ozb", ["De btw", "De loonbelasting", "De accijns"],
         "Ozb betaal je alleen als eigenaar van een woning. Een huurder betaalt geen ozb.")
    b.mc("belastingen", 3, "Een gemeente krijgt minder geld uit het Gemeentefonds. De gemeente wil zelf meer geld binnenhalen. Wat kan de gemeente doen?",
         "De ozb verhogen", ["De btw verhogen", "De accijns verhogen", "De loonbelasting verhogen"],
         "De ozb is een belasting van de gemeente. De btw, de accijns en de loonbelasting zijn van het Rijk.")
    b.mc("belastingen", 3, "De overheid verlaagt de loonbelasting en verhoogt de btw. Wat klopt?",
         "Mensen houden meer loon over, maar producten worden duurder",
         ["Mensen houden minder loon over en producten worden duurder", "Mensen houden meer loon over en producten worden goedkoper",
          "Mensen houden minder loon over, maar producten worden goedkoper"],
         "Minder loonbelasting: je houdt meer loon over. Meer btw: de prijzen in de winkel gaan omhoog.")
    b.indeel("belastingen", 3, "Welke inkomsten van de overheid?", "Kies bij elke situatie de juiste soort inkomsten van de overheid.",
             ["Belastingen", "Sociale premies", "Niet-belastingontvangsten"], [
                 ("Een automobilist betaalt een boete voor te hard rijden.", 2),
                 ("In de prijs van een fiets zit btw.", 0),
                 ("Werkenden betalen mee aan de AOW van ouderen.", 1),
                 ("Een bedrijf van de overheid maakt winst. Dat geld gaat naar het Rijk.", 2),
                 ("Een supermarkt betaalt een deel van de winst aan de Belastingdienst.", 0),
                 ("Een werkgever betaalt voor de WW van zijn personeel.", 1)],
             ["Belastingen: btw en vennootschapsbelasting.",
              "Sociale premies: daarmee betaalt de overheid de uitkeringen van de sociale verzekeringen, zoals de AOW en de WW.",
              "Niet-belastingontvangsten: boetes en de winst van overheidsbedrijven."])
    b.gf("belastingen", 3, [("Sociale premies zijn een indirecte belasting.", False),
                            ("Accijns op benzine is een directe belasting, want je betaalt zelf bij de pomp.", False),
                            ("Een boete is voor het Rijk wel een inkomst, maar geen belasting.", True),
                            ("Het meeste geld van een gemeente komt uit de hondenbelasting.", False),
                            ("Parkeerbelasting en leges zijn inkomsten van de gemeente.", True)],
         ["Sociale premies zijn geen belasting. Het zijn andere inkomsten van de overheid.",
          "Accijns zit in de prijs van de benzine. Het is een indirecte belasting.",
          "Boetes horen bij de niet-belastingontvangsten.",
          "Een gemeente krijgt het meeste geld uit het Gemeentefonds van het Rijk."])
