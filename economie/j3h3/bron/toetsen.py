# Bron van toetsen.json. Draai: python3 -I economie/j3h3/bron/toetsen.py
# Nieuw geschreven: zelfde soort vragen als de toetsen van de docent, andere situaties. Niets overgenomen uit een proefwerk of SE.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
from toetshulp import *

FUNC = ["Ruilmiddel", "Rekenmiddel", "Spaarmiddel"]
GELD = ["Chartaal geld", "Giraal geld"]
mc_a = mc(33, [
 ("Een bakker geeft de kapper elke week brood. In ruil knipt de kapper zijn haar. Wat is dit?", ["Directe ruil", "Indirecte ruil", "Giraal betalen", "Koop op afbetaling"], "Er komt geen geld aan te pas."),
 ("Fleur betaalt in de kantine met haar telefoon. Met welk geld betaalt zij?", ["Giraal geld", "Chartaal geld", "Vreemd geld", "Geleend geld"], "Het geld gaat van haar betaalrekening af."),
 ("Op het rekeningoverzicht van Tim staat −€32,10. Wat klopt?", ["Tim heeft een debetsaldo", "Tim heeft een creditsaldo", "Tim heeft een spaardeposito", "Tim heeft een hypotheek"], "Een negatief saldo is een debetsaldo: Tim staat rood."),
 ("Welk geld hoort níét bij het girale geld?", ["Geld op je spaarrekening", "Geld waarmee je pint", "Geld op een lopende rekening", "Geld dat je online overmaakt"], "Giraal geld is geld op een betaalrekening (lopende rekening). Met geld op een spaarrekening kun je niet direct betalen."),
 ("Oma zet €8.000 op de bank. Zij kan het geld drie jaar niet opnemen. Zij krijgt elk jaar hetzelfde percentage. Wat heeft oma?", ["Een spaardeposito", "Een spaarrekening", "Een doorlopend krediet", "Een pakket aandelen"], "Bij een spaardeposito staat het geld een afgesproken tijd vast, tegen een vaste rente. Van een spaarrekening kun je je geld altijd opnemen."),
 ("Kim spaart voor een reis naar Spanje. Welk spaarmotief is dat?", ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor de rente", "Sparen voor dividend"], "Zij weet waarvoor zij spaart."),
 ("De rente is 2,4%. Met welke groeifactor reken je bij samengestelde rente?", ["1,024", "1,24", "0,024", "2,4"], "(2,4 : 100) + 1 = 1,024."),
 ("De spaarrente is 1,5%. De prijzen stijgen met 4%. Wat gebeurt er?", ["De koopkracht van het spaargeld daalt", "De koopkracht van het spaargeld stijgt", "Er staan minder euro's op de spaarrekening", "De bank verhoogt meteen de rente"], "De prijzen stijgen harder dan het spaargeld groeit."),
 ("Sven koopt een laptop en betaalt de winkel in 12 termijnen. Hoe heet dat?", ["Koop op afbetaling", "Salariskrediet", "Spaardeposito", "Directe ruil"], "Hij leent eigenlijk geld van de winkelier."),
 ("Waarom vraagt de bank bij een hypothecaire lening minder rente dan bij een persoonlijke lening?", ["Het huis is het onderpand", "Het bedrag is veel kleiner", "De looptijd is veel korter", "De lening is voor een auto"], "Met een onderpand loopt de bank minder risico."),
 ("Een bedrijf maakt winst en keert een deel uit aan de aandeelhouders. Hoe heet die uitkering?", ["Dividend", "Provisie", "Aflossing", "Rente"], "Dividend is winst per aandeel."),
 ("Je wisselt euro's voor Britse ponden. De bank rekent daar kosten voor. Hoe heten die kosten?", ["Provisie", "Dividend", "Aflossing", "Premie"], "Ook wel transactiekosten."),
])
rek_a = [
 opgave(1, "Goed of fout?", [deel("", "Goed of fout?", [
   gf("Bij indirecte ruil gebruik je geld.", True),
   gf("Bankbiljetten zijn giraal geld.", False),
   gf("Bij een variabele rente kan de bank het percentage veranderen.", True),
   gf("Bij enkelvoudige rente krijg je rente op rente.", False),
   gf("Beleggen is zonder risico.", False)],
   ["Bankbiljetten zijn chartaal geld.", "Rente op rente is samengestelde rente.", "Bij beleggen kan je inleg minder waard worden."])]),
 opgave(2, "Geld in het dagelijks leven", [
   deel("a", "Kies bij elke situatie de juiste geldfunctie.", [keuze("Je betaalt een ijsje", FUNC, 0), keuze("Je kijkt welke fiets het goedkoopst is", FUNC, 1), keuze("Je bewaart geld voor je rijbewijs", FUNC, 2), keuze("Je ziet dat een jas €60 kost", FUNC, 1)], "Betalen is ruilen. Waarde uitdrukken in geld is rekenen. Bewaren voor later is sparen."),
   deel("b", "Kies bij elk voorbeeld de juiste soort geld.", [keuze("Een briefje van €20", GELD, 0), keuze("Het saldo op je betaalrekening", GELD, 1), keuze("Muntgeld in een spaarpot", GELD, 0)], "Chartaal geld is contant geld. Giraal geld staat op een betaalrekening."),
  ]),
 opgave(3, "De rekening van Jip", [
   deel("a", "Bereken het totaal van de uitgaven.", [num(105.85, "Uitgaven", "€", tol=0.005)], "27,50 + 59,95 + 18,40 = €105,85"),
   deel("b", "Bereken het nieuwe saldo van Jip.", [num(306.75, "Nieuw saldo", "€", tol=0.005)], "Nieuw saldo = oud saldo + ontvangsten − uitgaven = 248,60 + 164,00 − 105,85 = €306,75"),
   deel("c", "Is het nieuwe saldo een creditsaldo of een debetsaldo?", [keuze("Het saldo is een", ["Creditsaldo", "Debetsaldo"], 0)], "Het saldo is positief: een creditsaldo."),
   deel("d", "Het nieuwe saldo van Tess is €412,30. Er kwam €85,00 bij en er ging €126,45 af. Bereken het oude saldo van Tess.", [num(453.75, "Oud saldo", "€", tol=0.005)], "Oud saldo = nieuw saldo − ontvangsten + uitgaven = 412,30 − 85,00 + 126,45 = €453,75"),
  ], tekst="Jip heeft een oud saldo van €248,60. Deze week komt het loon van zijn bijbaan binnen: €164,00. Hij betaalt €27,50 aan de sportschool, €59,95 aan een webshop en €18,40 in de supermarkt."),
 opgave(4, "Twee manieren van sparen", [
   deel("a", "Bereken hoeveel rente Omar per jaar krijgt.", [num(80, "Rente per jaar", "€", tol=0.005)], "(2,5 : 100) × 3.200 = €80"),
   deel("b", "Bereken hoeveel rente Omar in 5 jaar in totaal krijgt.", [num(400, "Totale rente", "€", tol=0.005)], "80 × 5 = €400"),
   deel("c", "Welke groeifactor gebruikt Lina?", [num(1.025, "Groeifactor", "", tol=0.0001)], "(2,5 : 100) + 1 = 1,025"),
   deel("d", "Bereken hoeveel er na 5 jaar op de rekening van Lina staat. Rond af op 2 decimalen.", [num(3620.51, "Eindbedrag", "€", tol=0.01)], "3.200 × (1,025 ^ 5) = €3.620,51"),
   deel("e", "Lina heeft na 5 jaar meer rente gekregen dan Omar. Leg uit hoe dat komt. Vertel wat er bij Lina met de rente gebeurt en wat bij Omar.", [open_("4e", "Lina heeft na 5 jaar meer rente gekregen dan Omar. Leg uit hoe dat komt. Vertel wat er bij Lina met de rente gebeurt en wat bij Omar.", "Uitleg", "Bij Lina komt de rente elk jaar bij het spaargeld. Zij krijgt daarna ook rente over die rente. Omar krijgt elk jaar rente over hetzelfde bedrag.", ["bij Lina wordt de rente bij het spaargeld opgeteld (rente op rente)", "Omar krijgt elk jaar rente over hetzelfde bedrag"])], "Samengestelde rente is rente op rente."),
  ], tekst="Omar zet €3.200 op een spaardeposito. Het geld staat 5 jaar vast tegen 2,5% enkelvoudige rente per jaar. Zijn zus Lina zet ook €3.200 op de bank, op een spaarrekening met 2,5% samengestelde rente per jaar. Ook zij laat het geld 5 jaar staan."),
 opgave(5, "Lenen voor een scooter", [
   deel("a", "Bereken hoeveel Roos in totaal terugbetaalt.", [num(2604, "Totaal terugbetaald", "€", tol=0.005)], "24 × 108,50 = €2.604"),
   deel("b", "Bereken de kredietkosten.", [num(204, "Kredietkosten", "€", tol=0.005)], "Kredietkosten = (termijnbedrag × aantal termijnen) − krediet = 2.604 − 2.400 = €204"),
   deel("c", "Bereken hoeveel procent de kredietkosten zijn van het geleende bedrag. Rond af op 1 decimaal.", [num(8.5, "Kredietkosten in procenten", "%")], "(kredietkosten : krediet) × 100 = (204 : 2.400) × 100 = 8,5%"),
   deel("d", "Welke vorm van krediet heeft Roos?", [keuze("Roos heeft een", ["Persoonlijke lening", "Doorlopend krediet", "Hypothecaire lening"], 0)], "Zij krijgt het bedrag in één keer en betaalt het in een vast aantal maanden terug."),
   deel("e", "Roos kan de lening ook in 36 maanden terugbetalen. Wat gebeurt er dan met de kredietkosten? Leg uit waarom. Je hoeft niets uit te rekenen.", [open_("5e", "Roos kan de lening ook in 36 maanden terugbetalen. Wat gebeurt er dan met de kredietkosten? Leg uit waarom. Je hoeft niets uit te rekenen.", "Langere looptijd", "De kredietkosten worden hoger, want Roos betaalt dan langer rente.", ["de kredietkosten worden hoger", "zij betaalt langer rente"])], "Hoe langer de looptijd, hoe meer rente je betaalt."),
  ], tekst="Roos leent €2.400 voor een scooter. Zij krijgt het hele bedrag in één keer. Zij betaalt 24 maanden lang €108,50 per maand terug."),
 opgave(6, "Aandelen en vreemd geld", [
   deel("a", "Bereken de winst van Bas in euro's.", [num(67.5, "Winst", "€", tol=0.005)], "(verkoopprijs − aankoopprijs) × aantal aandelen = (21,10 − 18,40) × 25 = €67,50"),
   deel("b", "Bereken hoeveel procent winst dat is van zijn inleg: het bedrag dat hij voor de aandelen betaalde. Rond af op 1 decimaal.", [num(14.7, "Winst in procenten", "%")], "Inleg: 25 × 18,40 = €460. (67,50 : 460) × 100 = 14,7%"),
   deel("c", "Bas had zijn geld ook op een spaarrekening kunnen zetten. Noem een nadeel van beleggen tegenover sparen.", [open_("6c", "Bas had zijn geld ook op een spaarrekening kunnen zetten. Noem een nadeel van beleggen tegenover sparen.", "Nadeel van beleggen", "Bij beleggen loop je risico: de aandelen kunnen minder waard worden, zodat je een deel van je inleg kwijt bent.", ["je loopt risico: de koers kan dalen, de inleg kan minder waard worden (ook goed: winst of dividend is niet zeker)"])], "Spaargeld is veilig, de koers van een aandeel kan dalen."),
   deel("d", "Bas gaat naar Zwitserland en wisselt €250. Voor €1 krijgt hij 0,95 Zwitserse frank. Bereken hoeveel frank hij krijgt.", [num(237.5, "Zwitserse frank", "", tol=0.005)], "250 × 0,95 = 237,50 frank"),
   deel("e", "Na de vakantie heeft Bas nog 38 frank over. Hij wisselt ze terug tegen dezelfde koers: €1 = 0,95 frank. De bank rekent geen kosten. Bereken hoeveel euro hij terugkrijgt.", [num(40, "Terug in euro", "€", tol=0.005)], "38 : 0,95 = €40,00"),
  ], tekst="Bas koopt 25 aandelen voor €18,40 per aandeel. Een jaar later verkoopt hij ze voor €21,10 per aandeel."),
 opgave(7, "De bank in het midden", [
   deel("a", "Kies bij elke situatie: is dit aanbod van geld of vraag naar geld bij de bank?", [keuze("Een gezin zet €5.000 op een spaarrekening", ["Aanbod van geld", "Vraag naar geld"], 0), keuze("Een bakker leent geld voor een nieuwe oven", ["Aanbod van geld", "Vraag naar geld"], 1), keuze("Een voetbalclub zet €2.000 op een spaarrekening", ["Aanbod van geld", "Vraag naar geld"], 0)], "Spaarders bieden geld aan. Leners vragen geld."),
   deel("b", "Leg uit hoe een bank geld verdient aan sparen en lenen. Zeg welke rente hoger is: die voor spaarders of die voor leners. Zeg ook wie het verschil in rente krijgt.", [open_("7b", "Leg uit hoe een bank geld verdient aan sparen en lenen. Zeg welke rente hoger is: die voor spaarders of die voor leners. Zeg ook wie het verschil in rente krijgt.", "Verdienen aan rente", "De bank leent het spaargeld uit. Leners betalen een hogere rente dan spaarders krijgen. Het verschil is voor de bank.", ["leners betalen meer rente dan spaarders krijgen", "het verschil in rente is voor de bank"])], "Lage rente voor spaarders, hogere rente voor leners."),
  ]),
]

# ====================================================================================================
# Drie oefentoetsen voor SE 3.13 (11 dec 2026): 1, 2 en 3 sterren, heel hoofdstuk 3.
# Nieuw geschreven naar het voorbeeld van de oefentoetsen van de docent (bronnen, deelvragen a/b/c, afronden),
# met andere situaties en getallen. Regels van de docent (27 nov 2026): formule alleen bij de procentformules,
# de berekening wordt nagekeken (AI), indeelvragen met 5 of 6 situaties, lenen met een tabel, 3 sterren zonder formule.
# Alle antwoorden worden hieronder uitgerekend en gecontroleerd, niet overgetypt.
# ====================================================================================================
def _dz(n):
    s = "%d" % n; uit = ""
    while len(s) > 3:
        uit = "." + s[-3:] + uit; s = s[:-3]
    return s + uit


def g(x, d=2):
    """Nederlands getal: 1.234,50 ; hele getallen zonder decimalen."""
    x = round(x + (1e-9 if x >= 0 else -1e-9), d)
    neg = x < 0; x = abs(x)
    heel = int(x); rest = round((x - heel) * 10 ** d)
    if rest == 10 ** d:
        heel += 1; rest = 0
    t = _dz(heel) + (("," + str(rest).zfill(d)) if rest else "")
    return ("−" if neg else "") + t


def eu(x):
    """Bedrag in euro, altijd met 2 decimalen."""
    t = g(abs(x))
    return ("−" if x < 0 else "") + "€" + (t if "," in t else t + ",00")


assert g(1234.5) == "1.234,50" and g(80) == "80" and g(-438.88) == "−438,88" and eu(17550.44) == "€17.550,44" and eu(60) == "€60,00" and g(39.3, 1) == "39,3" and g(0.6) == "0,60"

F_PCT = "(percentage : 100) × totaal"
F_DEEL = "(deel : geheel) × 100"
F_NO = "(nieuw − oud) : oud × 100"


def form(nr, model, wat):
    """Veld: de formule opschrijven (alleen bij de drie procentformules). Wordt nagekeken door de AI."""
    return dict(type="open", nr=nr, p=1, label="Schrijf hier de formule die je gaat gebruiken", ph="Schrijf hier de formule",
                v=wat + " Schrijf de formule op die je gebruikt.", model=model, g=[dict(t="de juiste formule", p=1)], h=[])


def ber(nr, vraag, model):
    """Veld: de berekening opschrijven. Wordt nagekeken door de AI."""
    return dict(type="open", nr=nr, p=1, label="Schrijf hier je berekening", ph="Schrijf hier je berekening",
                v=vraag + " Schrijf de berekening op.", model=model, g=[dict(t="een juiste berekening met de goede getallen", p=1)], h=[])


def numa(antw, label, eenh="", tol=0.005, p=1):
    """Getal met meer goede antwoorden (bijvoorbeeld doorrekenen met een afgerond tussenantwoord)."""
    return dict(type="num", ans=list(antw), p=p, eenh=eenh, tol=tol, label=label)


def op(nr, titel, ond, delen, tekst="", tabel=None):
    o = opgave(nr, titel, delen, tekst=tekst, tabel=tabel)
    o["ond"] = ond; o["kalc"] = False
    return o


FUNC = ["Ruilmiddel", "Rekenmiddel", "Spaarmiddel"]
SOORT = ["Chartaal geld", "Giraal geld", "Geen van beide"]
MOTIEF = ["Sparen voor een doel", "Sparen uit voorzorg", "Sparen voor de rente"]
VA = ["Aanbod van geld", "Vraag naar geld"]
KRED = ["Persoonlijke lening", "Doorlopend krediet", "Hypothecaire lening", "Koop op afbetaling"]
ONDERWERPEN = {
 "geld": dict(t="Ruilen, geldfuncties en soorten geld", par="3.1", tip="Leer directe en indirecte ruil, de drie geldfuncties en het verschil tussen chartaal en giraal geld. Oefen de begrippen van 3.1 in het Oefenlab."),
 "saldo": dict(t="Saldo berekenen", par="3.1", tip="Nieuw saldo = oud saldo + bij − af. Oefen ook het terugrekenen naar het oude saldo in de Rekentrainer. Een negatief saldo is een debetsaldo."),
 "sparen": dict(t="Sparen en spaarmotieven", par="3.2", tip="Leer de drie spaarmotieven en het verschil tussen een spaarrekening en een spaardeposito. Kijk de dia's van 3.2 nog eens."),
 "rente": dict(t="Rente berekenen", par="3.2", tip="Enkelvoudige rente: elk jaar hetzelfde bedrag. Samengestelde rente: beginbedrag × (groeifactor ^ aantal jaren). Oefen beide in de Rekentrainer."),
 "lenen": dict(t="Lenen en kredietkosten", par="3.3", tip="Kredietkosten = (termijnbedrag × aantal termijnen) − krediet. Leer ook de vormen van krediet. Oefen 3.3 in de Rekentrainer."),
 "bank": dict(t="De bank, beleggen en vreemd geld", par="3.4", tip="Leer vraag en aanbod van geld, aandelen en dividend. Oefen het wisselen: euro's × koers, en terug: vreemd geld : koers."),
}

# ---------------------------------------------------------------- 1 ster
r1_spaar, r1_pct, r1_jr = 2400, 2.5, 4
r1_rj = r1_pct / 100 * r1_spaar; r1_rt = r1_rj * r1_jr
assert (r1_rj, r1_rt) == (60, 240)
r1_s2 = round(1500 * 1.03 ** 2, 2); assert r1_s2 == 1591.35
r1_term = 90.45; r1_tot = round(24 * r1_term, 2); r1_kk = round(r1_tot - 2000, 2)
assert (r1_tot, r1_kk) == (2170.80, 170.80)
r1_saldo = round(215.40 + 148.00 - (19.95 + 32.50 + 45.00), 2); assert r1_saldo == 265.95
rek_1 = [
 op(1, "Goed of fout?", "geld", [deel("", "Goed of fout?", [
   gf("Bij directe ruil gebruik je geen geld.", True),
   gf("Munten en bankbiljetten zijn chartaal geld.", True),
   gf("Een negatief saldo heet een creditsaldo.", False),
   gf("Bij een spaardeposito staat je geld een afgesproken tijd vast.", True),
   gf("Dividend is de rente die je betaalt over een lening.", False)],
   ["Een negatief saldo is een debetsaldo.", "Dividend is een deel van de winst dat een aandeelhouder krijgt."])]),
 op(2, "Waarvoor gebruik je geld?", "geld", [
   deel("", "Kies bij elke situatie de juiste geldfunctie.", [
     keuze("Milan betaalt een broodje in de kantine", FUNC, 0),
     keuze("Sara kijkt welke koptelefoon het goedkoopst is", FUNC, 1),
     keuze("Tom bewaart zijn verjaardagsgeld voor de zomer", FUNC, 2),
     keuze("Op het prijskaartje van een jas staat €79", FUNC, 1),
     keuze("Eva rekent haar boodschappen af bij de kassa", FUNC, 0),
     keuze("Noah zet elke maand €20 opzij voor later", FUNC, 2)],
     ["Betalen is ruilen: ruilmiddel.", "De waarde in geld uitdrukken of prijzen vergelijken: rekenmiddel.", "Geld bewaren voor later: spaarmiddel."])]),
 op(3, "Chartaal of giraal?", "geld", [
   deel("", "Kies bij elk voorbeeld de juiste soort geld.", [
     keuze("Een briefje van €50 in je portemonnee", SOORT, 0),
     keuze("Het saldo op je betaalrekening", SOORT, 1),
     keuze("Het geld op je spaarrekening", SOORT, 2),
     keuze("De munten in een fooienpot", SOORT, 0),
     keuze("Je betaalt in de winkel met je pinpas", SOORT, 1)],
     ["Chartaal geld is contant geld: munten en bankbiljetten.", "Giraal geld is geld op een betaalrekening.", "Geld op een spaarrekening is geen giraal geld: je kunt er niet direct mee betalen."])]),
 op(4, "Het saldo van Noor", "saldo", [
   deel("a", "Bereken het totaal van de afschrijvingen.", [num(97.45, "Totaal af", "€", tol=0.005)], "19,95 + 32,50 + 45,00 = €97,45"),
   deel("b", "Bereken het nieuwe saldo van Noor.", [num(r1_saldo, "Nieuw saldo", "€", tol=0.005)], "Nieuw saldo = oud saldo + bij − af = 215,40 + 148,00 − 97,45 = " + eu(r1_saldo)),
   deel("c", "Is het nieuwe saldo een creditsaldo of een debetsaldo?", [keuze("Het saldo is een", ["Creditsaldo", "Debetsaldo"], 0)], "Het saldo is positief. Dat is een creditsaldo."),
  ], tekst="Noor heeft €215,40 op haar betaalrekening. In de tabel zie je wat er deze week bij komt en af gaat. Rond af op 2 decimalen.",
  tabel=[["Omschrijving", "Bij", "Af"], ["Loon bijbaan", "€148,00", ""], ["Telefoonabonnement", "", "€19,95"], ["Bioscoop en eten", "", "€32,50"], ["Kleding", "", "€45,00"]]),
 op(5, "Waarom sparen zij?", "sparen", [
   deel("", "Kies bij elke persoon het juiste spaarmotief.", [
     keuze("Ayoub spaart voor een scooter", MOTIEF, 0),
     keuze("Lotte zet geld opzij voor als haar fiets kapotgaat", MOTIEF, 1),
     keuze("Bram zet geld op de bank, want dan wordt het vanzelf meer", MOTIEF, 2),
     keuze("Fenna spaart voor haar rijbewijs", MOTIEF, 0),
     keuze("Daan spaart voor als zijn telefoon onverwacht stukgaat", MOTIEF, 1)],
     ["Je weet waarvoor je spaart: sparen voor een doel.", "Geld voor iets onverwachts: sparen uit voorzorg.", "Je wilt dat je geld groeit: sparen voor de rente."])]),
 op(6, "Enkelvoudige rente", "rente", [
   deel("a", "Bereken hoeveel rente Yara per jaar krijgt.", [
     form("1-6f", F_PCT, "Je berekent hoeveel euro rente iemand krijgt bij een rentepercentage."),
     ber("1-6b", "Yara zet €2.400 op een spaardeposito tegen 2,5% enkelvoudige rente per jaar. Bereken hoeveel rente Yara per jaar krijgt.", "(2,5 : 100) × 2.400 = 60"),
     num(r1_rj, "Rente per jaar", "€", tol=0.005)], [F_PCT, "(2,5 : 100) × 2.400 = €60,00"]),
   deel("b", "Bereken hoeveel rente Yara in 4 jaar in totaal krijgt.", [num(r1_rt, "Totale rente", "€", tol=0.005)], "Elk jaar dezelfde rente: 60 × 4 = €240,00"),
   deel("c", "Bereken hoeveel geld Yara na 4 jaar in totaal heeft: haar spaargeld plus de rente.", [num(r1_spaar + r1_rt, "Eindbedrag", "€", tol=0.005)], "2.400 + 240 = €2.640,00"),
  ], tekst="Yara zet €2.400 op een spaardeposito. Het geld staat 4 jaar vast. Zij krijgt 2,5% enkelvoudige rente per jaar."),
 op(7, "Samengestelde rente", "rente", [
   deel("a", "Welke groeifactor hoort bij 3% rente?", [num(1.03, "Groeifactor", "", tol=0.0001)], "(3 : 100) + 1 = 1,03"),
   deel("b", "Bereken hoeveel geld er na 2 jaar op de rekening van Jesse staat. Rond af op 2 decimalen.", [
     ber("1-7b", "Jesse zet €1.500 op een spaarrekening met 3% samengestelde rente per jaar. Bereken hoeveel geld er na 2 jaar op de rekening staat.", "1.500 × (1,03 ^ 2) = 1.591,35 (ook goed: 1.500 × 1,03 × 1,03)"),
     num(r1_s2, "Eindbedrag", "€", tol=0.005)], "beginbedrag × (groeifactor ^ aantal jaren) = 1.500 × (1,03 ^ 2) = " + eu(r1_s2)),
  ], tekst="Jesse zet €1.500 op een spaarrekening. Hij krijgt 3% samengestelde rente per jaar: de rente komt elk jaar bij zijn spaargeld."),
 op(8, "Lenen voor een laptop", "lenen", [
   deel("a", "Zoek in de tabel het termijnbedrag per maand voor Iris.", [num(r1_term, "Termijnbedrag", "€", tol=0.005)], "Rij €2.000, kolom 24 maanden: €90,45."),
   deel("b", "Bereken hoeveel Iris in totaal terugbetaalt.", [
     ber("1-8b", "Iris leent €2.000 en betaalt 24 maanden lang €90,45 per maand. Bereken hoeveel zij in totaal terugbetaalt.", "24 × 90,45 = 2.170,80"),
     num(r1_tot, "Totaal terugbetaald", "€", tol=0.005)], "termijnbedrag × aantal termijnen = 90,45 × 24 = " + eu(r1_tot)),
   deel("c", "Bereken de kredietkosten. Gebruik je antwoord van vraag b.", [num(r1_kk, "Kredietkosten", "€", tol=0.005)], "Kredietkosten = totaal terugbetaald − krediet = 2.170,80 − 2.000 = " + eu(r1_kk)),
   deel("d", "Iris betaalt elke maand een deel van de lening terug. Hoe heet het terugbetalen van een lening?", [keuze("Dat heet", ["Aflossen", "Beleggen", "Sparen", "Lenen"], 0)], "Aflossen is het terugbetalen van (een deel van) het geleende bedrag."),
  ], tekst="Iris leent €2.000 voor een laptop. Zij betaalt de lening in 24 maanden terug. De bank gebruikt deze tabel met het termijnbedrag per maand.",
  tabel=[["Krediet", "12 maanden", "24 maanden", "36 maanden"], ["€1.000", "€86,99", "€45,23", "€31,34"], ["€2.000", "€173,98", "€90,45", "€62,67"], ["€3.000", "€260,97", "€135,68", "€94,01"]]),
 op(9, "Sparen en lenen bij de bank", "bank", [
   deel("", "Kies bij elke situatie: is dit aanbod van geld of vraag naar geld bij de bank?", [
     keuze("Oma zet €3.000 op een spaarrekening", VA, 0),
     keuze("Een kapper leent geld voor nieuwe stoelen", VA, 1),
     keuze("Een gezin sluit een lening af voor een keuken", VA, 1),
     keuze("Sem stort zijn loon op een spaardeposito", VA, 0),
     keuze("Een student leent geld voor een scooter", VA, 1)],
     ["Spaarders bieden geld aan: aanbod van geld.", "Leners vragen geld: vraag naar geld."])]),
 op(10, "Aandelen en vreemd geld", "bank", [
   deel("a", "Bereken de winst van Lars op alle 10 aandelen samen.", [
     ber("1-10a", "Lars koopt 10 aandelen voor €12 per aandeel. Later verkoopt hij ze voor €15 per aandeel. Bereken zijn winst in euro's.", "(15 − 12) × 10 = 30"),
     num(30, "Winst", "€", tol=0.005)], "(verkoopprijs − aankoopprijs) × aantal aandelen = (15 − 12) × 10 = €30,00"),
   deel("b", "Noem een nadeel van beleggen in aandelen.", [open_("1-10b", "Noem een nadeel van beleggen in aandelen.", "Nadeel van beleggen", "Je loopt risico: de koers kan dalen. Dan zijn je aandelen minder waard en ben je een deel van je geld kwijt.", ["je loopt risico: de koers kan dalen, je kunt (een deel van) je geld kwijtraken (ook goed: winst of dividend is niet zeker)"])], "Bij beleggen loop je risico. De koers kan dalen."),
   deel("c", "Lars gaat naar Amerika. Hij wisselt €200. Voor €1 krijgt hij 1,10 dollar. Bereken hoeveel dollar hij krijgt.", [num(220, "Dollar", "", tol=0.005)], "200 × 1,10 = 220 dollar"),
  ], tekst="Lars koopt 10 aandelen voor €12 per aandeel. Later verkoopt hij ze voor €15 per aandeel."),
]

# ---------------------------------------------------------------- 2 sterren
r2_rj = round(2.15 / 100 * 6800, 2); r2_rt = round(r2_rj * 6, 2)
assert (r2_rj, r2_rt) == (146.20, 877.20)
r2_eind = round(4250 * 1.026 ** 8, 2); r2_rente = round(r2_eind - 4250, 2); r2_p = round(r2_rente / 4250 * 100, 1)
assert (r2_eind, r2_rente, r2_p) == (5218.77, 968.77, 22.8), (r2_eind, r2_rente, r2_p)
r2_t36, r2_t60 = 235.02, 152.07
r2_k36 = round(36 * r2_t36 - 7500, 2); r2_k60 = round(60 * r2_t60 - 7500, 2); r2_kp = round(r2_k60 / 7500 * 100, 1)
assert (r2_k36, r2_k60, r2_kp) == (960.72, 1624.20, 21.7), (r2_k36, r2_k60, r2_kp)
r2_w = round((26.15 - 22.40) * 36, 2); r2_inleg = round(22.40 * 36, 2); r2_wp = round(r2_w / r2_inleg * 100, 1)
assert (r2_w, r2_inleg, r2_wp) == (135.00, 806.40, 16.7), (r2_w, r2_inleg, r2_wp)
r2_a = round(1284.56 + 312.90 - 457.38, 2); r2_b = round(1102.73 - (965.40 - 288.15), 2); r2_c = round(987.25 - 64.50 + 318.75, 2)
assert (r2_a, r2_b, r2_c) == (1140.08, 425.48, 1241.50), (r2_a, r2_b, r2_c)
r2_pond = round(350 * 0.84, 2); r2_terug = round(45 / 0.88, 2); assert (r2_pond, r2_terug) == (294.0, 51.14)
rek_2 = [
 op(1, "Goed of fout?", "geld", [deel("", "Goed of fout?", [
   gf("Bij indirecte ruil gebruik je geld als ruilmiddel.", True),
   gf("Geld op je spaarrekening hoort bij het girale geld.", False),
   gf("Bij een vaste rente kan de bank het percentage elk moment veranderen.", False),
   gf("Bij samengestelde rente krijg je ook rente over de rente van eerdere jaren.", True),
   gf("Bij een hypothecaire lening is het huis het onderpand.", True)],
   ["Giraal geld is geld op een betaalrekening. Een spaarrekening hoort daar niet bij.", "Een vaste rente verandert niet tijdens de afgesproken tijd. Een variabele rente kan de bank wel veranderen."])]),
 op(2, "Een zaterdag in de stad", "geld", [
   deel("a", "Kies bij elk stukje uit de tekst de juiste geldfunctie.", [
     keuze("Jip ziet aan de prijzen welke pizzeria goedkoper is", FUNC, 1),
     keuze("Jip betaalt de pizza", FUNC, 0),
     keuze("Jip zet de rest van zijn loon opzij voor een fiets", FUNC, 2),
     keuze("De fiets kost in de winkel €350", FUNC, 1),
     keuze("Zijn zus bewaart haar zakgeld in een spaarpot", FUNC, 2)],
     ["Prijzen vergelijken of zien wat iets in euro's kost: rekenmiddel.", "Betalen: ruilmiddel.", "Bewaren voor later: spaarmiddel."]),
   deel("b", "Is de ruil tussen Mila en Sophie directe of indirecte ruil? Leg uit waarom.", [open_("2-2b", "Mila ruilt haar boek tegen de oortjes van een vriendin. Er komt geen geld aan te pas. Is dit directe of indirecte ruil? Leg uit waarom.", "Directe of indirecte ruil, met uitleg", "Directe ruil. Mila ruilt een product direct tegen een ander product. Er wordt geen geld gebruikt.", ["directe ruil", "uitleg: product tegen product, zonder geld"])], "Directe ruil: product tegen product, zonder geld ertussen."),
  ], tekst="Jip loopt door de stad. Bij de ene pizzeria kost een pizza €9,50, bij de andere €11,00. Hij ziet meteen welke goedkoper is. Hij koopt de pizza van €9,50 en betaalt met zijn pinpas. Wat hij overhoudt van zijn loon, zet hij opzij voor een nieuwe fiets. In de winkel kost die fiets €350. Zijn zus bewaart haar zakgeld in een spaarpot. Zijn vriendin Mila ruilt haar boek tegen de oortjes van Sophie."),
 op(3, "Vul het ontbrekende bedrag in", "saldo", [
   deel("a", "Bereken het nieuwe saldo in rij a.", [num(r2_a, "Nieuw saldo", "€", tol=0.005)], "1.284,56 + 312,90 − 457,38 = " + eu(r2_a)),
   deel("b", "Bereken het bedrag dat erbij kwam in rij b.", [num(r2_b, "Bij", "€", tol=0.005)], ["965,40 − 288,15 = 677,25", "1.102,73 − 677,25 = " + eu(r2_b)]),
   deel("c", "Bereken het oude saldo in rij c.", [num(r2_c, "Oud saldo", "€", tol=0.005)], "Oud saldo = nieuw saldo − bij + af = 987,25 − 64,50 + 318,75 = " + eu(r2_c)),
  ], tekst="Nieuw saldo = oud saldo + bij − af. In elke rij mist één bedrag. Rond af op 2 decimalen.",
  tabel=[["", "Oud saldo", "Bij", "Af", "Nieuw saldo"], ["a", "€1.284,56", "€312,90", "€457,38", "?"], ["b", "€965,40", "?", "€288,15", "€1.102,73"], ["c", "?", "€64,50", "€318,75", "€987,25"]]),
 op(4, "Sparen bij de bank", "sparen", [
   deel("a", "Kies bij elke persoon het juiste spaarmotief.", [
     keuze("Kim legt geld opzij voor een reis naar Spanje", MOTIEF, 0),
     keuze("Ravi zet geld opzij voor als de wasmachine stukgaat", MOTIEF, 1),
     keuze("Opa heeft het geld niet nodig en wil dat het groeit", MOTIEF, 2),
     keuze("Julia spaart elke maand €30 voor een laptop", MOTIEF, 0),
     keuze("Finn wil geld hebben voor een onverwachte rekening", MOTIEF, 1)],
     ["Een doel: je weet waarvoor je spaart.", "Voorzorg: geld voor iets onverwachts.", "Rente: je wilt dat het geld meer wordt."]),
   deel("b", "Noem twee verschillen tussen een spaarrekening en een spaardeposito: één over het opnemen van je geld en één over de rente.", [open_("2-4b", "Noem twee verschillen tussen een spaarrekening en een spaardeposito: één over het opnemen van je geld en één over de rente.", "Twee verschillen", "Bij een spaarrekening kun je je geld altijd opnemen, bij een spaardeposito staat het een afgesproken tijd vast. Een spaarrekening heeft een variabele rente, een spaardeposito een vaste rente.", ["opnemen: spaarrekening vrij opneembaar, spaardeposito staat een afgesproken tijd vast", "rente: spaarrekening variabele rente, spaardeposito vaste rente (ook goed: boete bij eerder opnemen van een deposito)"])], ["Spaarrekening: vrij opneembaar, variabele rente.", "Spaardeposito: geld staat vast, vaste rente."]),
  ]),
 op(5, "Het spaardeposito van Fatima", "rente", [
   deel("a", "Bereken hoeveel rente Fatima per jaar krijgt. Rond af op 2 decimalen.", [
     form("2-5f", F_PCT, "Je berekent hoeveel euro rente iemand krijgt bij een rentepercentage."),
     ber("2-5b", "Fatima zet €6.800 op een spaardeposito tegen 2,15% enkelvoudige rente per jaar. Bereken hoeveel rente zij per jaar krijgt.", "(2,15 : 100) × 6.800 = 146,20"),
     num(r2_rj, "Rente per jaar", "€", tol=0.005)], [F_PCT, "(2,15 : 100) × 6.800 = " + eu(r2_rj)]),
   deel("b", "Bereken hoeveel rente Fatima in 6 jaar in totaal krijgt.", [num(r2_rt, "Totale rente", "€", tol=0.005)], "146,20 × 6 = " + eu(r2_rt)),
   deel("c", "Bereken welk bedrag Fatima na 6 jaar heeft.", [num(6800 + r2_rt, "Eindbedrag", "€", tol=0.005)], "6.800 + 877,20 = " + eu(6800 + r2_rt)),
  ], tekst="Fatima zet €6.800 op een spaardeposito met een looptijd van 6 jaar. Zij krijgt 2,15% enkelvoudige rente per jaar."),
 op(6, "De spaarrekening van Mees", "rente", [
   deel("a", "Bereken de groeifactor.", [num(1.026, "Groeifactor", "", tol=0.0001)], "(2,6 : 100) + 1 = 1,026"),
   deel("b", "Bereken hoeveel geld er na 8 jaar op de rekening staat. Rond af op 2 decimalen.", [
     ber("2-6b", "Mees zet €4.250 op een spaarrekening met 2,6% samengestelde rente per jaar. Bereken hoeveel geld er na 8 jaar op de rekening staat.", "4.250 × (1,026 ^ 8) = 5.218,77"),
     num(r2_eind, "Eindbedrag", "€", tol=0.01)], "beginbedrag × (groeifactor ^ aantal jaren) = 4.250 × (1,026 ^ 8) = " + eu(r2_eind)),
   deel("c", "Bereken hoeveel euro rente Mees in 8 jaar heeft gekregen.", [num(r2_rente, "Rente in 8 jaar", "€", tol=0.01)], "5.218,77 − 4.250 = " + eu(r2_rente)),
   deel("d", "Bereken hoeveel procent die rente is van het bedrag dat Mees op de rekening zette. Rond af op 1 decimaal.", [
     form("2-6f", F_DEEL, "Je berekent hoeveel procent een deel is van een geheel."),
     ber("2-6d", "Mees zette €4.250 op de bank en kreeg in 8 jaar €968,77 rente. Bereken hoeveel procent de rente is van het bedrag dat hij op de rekening zette.", "(968,77 : 4.250) × 100 = 22,8"),
     num(r2_p, "Rente in procenten", "%")], [F_DEEL, "(968,77 : 4.250) × 100 = " + g(r2_p, 1) + "%"]),
  ], tekst="Mees zet €4.250 op een spaarrekening. Hij krijgt 2,6% samengestelde rente per jaar en laat het geld 8 jaar staan. Rond tussendoor niet af."),
 op(7, "Rente en inflatie", "sparen", [
   deel("", "De spaarrente is 1,5%. De inflatie is 3%. Wordt de koopkracht van je spaargeld groter of kleiner? Leg uit met de twee percentages.", [open_("2-7", "De spaarrente is 1,5%. De inflatie is 3%. Wordt de koopkracht van je spaargeld groter of kleiner? Leg uit met de twee percentages.", "Uitleg", "Kleiner. De prijzen stijgen met 3%, maar je spaargeld groeit maar met 1,5%. Je kunt met je spaargeld minder kopen: de koopkracht daalt.", ["de prijzen stijgen harder dan het spaargeld groeit (inflatie hoger dan de rente)", "de koopkracht daalt: je kunt minder kopen met je spaargeld"])], "De prijzen stijgen met 3%, je spaargeld groeit maar 1,5%. De koopkracht van je spaargeld daalt.")]),
 op(8, "Lenen voor een auto", "lenen", [
   deel("a", "Zoek in de tabel het termijnbedrag bij 36 maanden en bij 60 maanden.", [num(r2_t36, "Termijnbedrag 36 maanden", "€", tol=0.005), num(r2_t60, "Termijnbedrag 60 maanden", "€", tol=0.005)], "Rij €7.500: 36 maanden = €235,02 en 60 maanden = €152,07."),
   deel("b", "Bereken de kredietkosten bij 36 maanden.", [
     ber("2-8b", "Ruben leent €7.500. Hij betaalt 36 maanden lang €235,02 per maand. Bereken de kredietkosten.", "(36 × 235,02) − 7.500 = 8.460,72 − 7.500 = 960,72"),
     num(r2_k36, "Kredietkosten 36 maanden", "€", tol=0.005)], "(termijnbedrag × aantal termijnen) − krediet = (235,02 × 36) − 7.500 = " + eu(r2_k36)),
   deel("c", "Bereken de kredietkosten bij 60 maanden.", [num(r2_k60, "Kredietkosten 60 maanden", "€", tol=0.005)], "(152,07 × 60) − 7.500 = 9.124,20 − 7.500 = " + eu(r2_k60)),
   deel("d", "Ruben kiest 60 maanden. Bereken hoeveel procent de kredietkosten zijn van het geleende bedrag. Rond af op 1 decimaal.", [
     form("2-8f", F_DEEL, "Je berekent hoeveel procent een deel is van een geheel."),
     ber("2-8d", "Ruben leent €7.500. De kredietkosten zijn €1.624,20. Bereken hoeveel procent de kredietkosten zijn van het geleende bedrag.", "(1.624,20 : 7.500) × 100 = 21,7"),
     num(r2_kp, "Kredietkosten in procenten", "%")], [F_DEEL, "(1.624,20 : 7.500) × 100 = " + g(r2_kp, 1) + "%"]),
   deel("e", "Bij 60 maanden zijn de kredietkosten hoger dan bij 36 maanden. Leg uit hoe dat komt. Gebruik het woord rente.", [open_("2-8e", "Iemand leent €7.500. Bij een looptijd van 60 maanden zijn de kredietkosten hoger dan bij 36 maanden. Leg uit hoe dat komt. Gebruik het woord rente.", "Uitleg", "Bij 60 maanden duurt het terugbetalen langer. Je betaalt dan langer rente, dus in totaal meer rente.", ["de looptijd is langer / je doet langer over het terugbetalen", "je betaalt daardoor langer (en dus meer) rente"])], "Hoe langer de looptijd, hoe langer je rente betaalt."),
  ], tekst="Ruben wil €7.500 lenen voor een tweedehands auto. De bank gebruikt deze tabel met het termijnbedrag per maand.",
  tabel=[["Krediet", "36 maanden", "48 maanden", "60 maanden"], ["€5.000", "€156,68", "€122,06", "€101,38"], ["€7.500", "€235,02", "€183,10", "€152,07"], ["€10.000", "€313,36", "€244,13", "€202,76"]]),
 op(9, "Welke vorm van krediet?", "lenen", [
   deel("", "Kies bij elke situatie de juiste vorm van krediet.", [
     keuze("Tessa leent €4.000 bij de bank. Zij krijgt het in één keer en betaalt het terug in 36 vaste termijnen", KRED, 0),
     keuze("Familie Visser leent geld om een huis te kopen", KRED, 2),
     keuze("Joris koopt een tv en betaalt de winkel in 12 termijnen", KRED, 3),
     keuze("Emma mag tot €5.000 opnemen en wat zij aflost opnieuw opnemen", KRED, 1),
     keuze("Lucas leent €9.000 bij de bank voor een auto. Hij betaalt 60 maanden hetzelfde bedrag terug", KRED, 0)],
     ["Persoonlijke lening: bedrag in één keer, vaste termijnen.", "Doorlopend krediet: opnemen tot een maximum, afgelost geld opnieuw opnemen.", "Hypothecaire lening: lening voor een huis, het huis is het onderpand.", "Koop op afbetaling: je betaalt de winkel in termijnen."])]),
 op(10, "Beleggen en vreemd geld", "bank", [
   deel("a", "Bereken de winst van Sanne op alle 36 aandelen samen.", [
     ber("2-10a", "Sanne koopt 36 aandelen voor €22,40 per aandeel. Een jaar later verkoopt zij ze voor €26,15 per aandeel. Bereken haar winst in euro's.", "(26,15 − 22,40) × 36 = 135"),
     num(r2_w, "Winst", "€", tol=0.005)], "(verkoopprijs − aankoopprijs) × aantal aandelen = (26,15 − 22,40) × 36 = " + eu(r2_w)),
   deel("b", "Bereken hoeveel procent winst dat is van haar inleg: het bedrag dat zij voor de aandelen betaalde. Rond af op 1 decimaal.", [
     form("2-10f", F_DEEL + ", of " + F_NO, "Je berekent hoeveel procent de winst is van de inleg."),
     ber("2-10b", "Sanne legt 36 × €22,40 = €806,40 in en maakt €135 winst. Bereken hoeveel procent winst dat is van haar inleg.", "(135 : 806,40) × 100 = 16,7 (ook goed: (26,15 − 22,40) : 22,40 × 100 = 16,7)"),
     num(r2_wp, "Winst in procenten", "%")], ["Inleg: 36 × 22,40 = €806,40", F_DEEL, "(135 : 806,40) × 100 = " + g(r2_wp, 1) + "%"]),
   deel("c", "Sanne gaat naar Engeland en wisselt €350 om naar ponden. Zij koopt dus ponden van de bank. Bereken hoeveel pond zij krijgt.", [num(r2_pond, "Pond", "", tol=0.005)], "Zij koopt ponden: €1 = 0,84 pond. 350 × 0,84 = 294 pond"),
   deel("d", "Na de reis heeft Sanne nog 45 pond over. Zij verkoopt die ponden weer aan de bank. Bereken hoeveel euro zij terugkrijgt. Rond af op 2 decimalen.", [num(r2_terug, "Terug in euro", "€", tol=0.005)], "Zij verkoopt ponden: €1 = 0,88 pond. 45 : 0,88 = " + eu(r2_terug)),
  ], tekst="Sanne koopt 36 aandelen voor €22,40 per aandeel. Een jaar later verkoopt zij ze voor €26,15 per aandeel. Daarna gaat zij op reis. De bank gebruikt de koersen in de tabel.",
  tabel=[["Jij koopt ponden van de bank", "Jij verkoopt ponden aan de bank"], ["€1 = 0,84 pond", "€1 = 0,88 pond"]]),
]

# ---------------------------------------------------------------- 3 sterren
r3_bij = round(540.25 + 24.95, 2); r3_af = round(18.50 + 12.99 + 63.47 + 35.00, 2); r3_oud = round(96.30 - r3_bij + r3_af, 2)
assert (r3_bij, r3_af, r3_oud) == (565.20, 129.96, -338.94), (r3_bij, r3_af, r3_oud)
r3_l = 5000 + 3.2 / 100 * 5000 * 10; r3_o = round(5000 * 1.027 ** 10, 2); r3_v = round(r3_l - r3_o, 2)
assert (r3_l, r3_o, r3_v) == (6600, 6526.41, 73.59), (r3_l, r3_o, r3_v)
r3_e = round(9400 * 1.031 ** 12, 2); r3_r = round(r3_e - 9400, 2); r3_p = round(r3_r / 9400 * 100, 1)
assert (r3_e, r3_r, r3_p) == (13559.13, 4159.13, 44.2), (r3_e, r3_r, r3_p)
r3_ka = round(48 * 305.16 - 12500, 2); r3_kb = round(72 * 219.17 - 12500, 2); r3_kv = round(r3_kb - r3_ka, 2); r3_kp = round(r3_kb / 12500 * 100, 1)
assert (r3_ka, r3_kb, r3_kv, r3_kp) == (2147.68, 3280.24, 1132.56, 26.2), (r3_ka, r3_kb, r3_kv, r3_kp)
r3_kw = round((23.10 - 18.50) * 60, 2); r3_div = round(0.65 * 60, 2); r3_tot = round(r3_kw + r3_div, 2); r3_in = round(18.50 * 60, 2); r3_op = round(r3_tot / r3_in * 100, 1)
assert (r3_kw, r3_div, r3_tot, r3_in, r3_op) == (276.0, 39.0, 315.0, 1110.0, 28.4), (r3_kw, r3_div, r3_tot, r3_in, r3_op)
r3_d = round(600 * 1.06, 2); r3_rest = round(r3_d - 548, 2); r3_eur = round(r3_rest / 1.10, 2)
assert (r3_d, r3_rest, r3_eur) == (636.0, 88.0, 80.0), (r3_d, r3_rest, r3_eur)
rek_3 = [
 op(1, "Goed of fout?", "geld", [deel("", "Goed of fout?", [
   gf("Als je contant geld op je betaalrekening stort, wordt je chartale geld minder en je girale geld meer.", True),
   gf("Een debetsaldo betekent dat je geld op je rekening hebt.", False),
   gf("Is de inflatie hoger dan de spaarrente, dan daalt de koopkracht van je spaargeld.", True),
   gf("Bij een doorlopend krediet krijg je het hele bedrag in één keer en mag je niets opnieuw opnemen.", False),
   gf("Wissel je vreemd geld terug naar euro's, dan verkoop jij vreemd geld aan de bank.", True)],
   ["Bij een debetsaldo sta je rood: je hebt een schuld bij de bank.", "Bij een doorlopend krediet mag je tot een maximum opnemen en afgelost geld opnieuw opnemen. Een bedrag in één keer is een persoonlijke lening."])]),
 op(2, "Alleen nog pinnen", "geld", [
   deel("a", "Kies bij elk voorbeeld de juiste soort geld.", [
     keuze("Het briefje van €20 dat opa op de toonbank legt", SOORT, 0),
     keuze("Het bedrag dat een klant bij de kapper pint", SOORT, 1),
     keuze("De €1.200 op de spaarrekening van de kapsalon", SOORT, 2),
     keuze("De munten die vorig jaar nog in de kassa lagen", SOORT, 0),
     keuze("Het bedrag dat de kapper via de bank-app overmaakt", SOORT, 1),
     keuze("Het saldo op de betaalrekening van de kapsalon", SOORT, 1)],
     ["Chartaal geld: munten en bankbiljetten.", "Giraal geld: geld op een betaalrekening, bijvoorbeeld bij pinnen en overmaken.", "Geld op een spaarrekening is geen giraal geld."]),
   deel("b", "Noem één voordeel en één nadeel van alleen pinnen voor de kapper. Gebruik de tekst.", [open_("3-2b", "Een kapper neemt alleen nog pinbetalingen aan. Hij hoeft geen geld meer te tellen en naar de bank te brengen, en er ligt geen geld in de zaak dat gestolen kan worden. Een oudere klant betaalt liever contant. Vorige maand was er een storing en kon niemand betalen. Noem een voordeel van alleen pinnen voor de kapper en noem een nadeel van alleen pinnen.", "Een voordeel en een nadeel", "Voordeel: de kapper hoeft geen geld te tellen en weg te brengen, of er is minder kans op diefstal. Nadeel: bij een storing kan niemand betalen, of niet iedereen kan of wil pinnen.", ["voordeel voor de kapper: geen geld tellen en wegbrengen, of minder kans op diefstal", "nadeel: bij een storing kan niemand betalen, of niet iedere klant kan of wil pinnen"])], ["Voordeel: geen geld tellen en wegbrengen, minder kans op diefstal.", "Nadeel: bij een storing kan niemand betalen. Niet iedereen wil pinnen."]),
  ], tekst="Kapsalon Knip neemt alleen nog pinbetalingen aan. De kapper zegt: \"Ik hoef 's avonds geen geld meer te tellen en naar de bank te brengen. En er ligt geen geld meer in de zaak dat gestolen kan worden.\" Opa Henk betaalt liever contant. Vorige maand was er een storing bij het pinnen. Een uur lang kon niemand betalen."),
 op(3, "Het bankafschrift van Mila", "saldo", [
   deel("a", "Bereken het totaal van de bijschrijvingen. Bereken ook het totaal van de afschrijvingen.", [num(r3_bij, "Totaal bij", "€", tol=0.005), num(r3_af, "Totaal af", "€", tol=0.005)], ["Bij: 540,25 + 24,95 = " + eu(r3_bij), "Af: 18,50 + 12,99 + 63,47 + 35,00 = " + eu(r3_af)]),
   deel("b", "Mila stond rood vlak voordat haar loon op 25 oktober binnenkwam. Bereken hoeveel euro zij toen rood stond. Vul het bedrag in zonder minteken.", [dict(num(-r3_oud, "Rood vóór het loon", "€", tol=0.005), abs=True)], ["Oud saldo = nieuw saldo − bij + af", "96,30 − 565,20 + 129,96 = " + eu(r3_oud), "Mila stond " + eu(-r3_oud) + " rood."]),
   deel("c", "Hoe heet het saldo dat Mila had vlak voordat haar loon binnenkwam?", [keuze("Het saldo was een", ["Creditsaldo", "Debetsaldo"], 1)], "Het saldo was negatief: Mila stond rood. Dat is een debetsaldo."),
  ], tekst="Mila is 19 jaar. Zij kijkt op 31 oktober in haar bank-app. Haar saldo is dan €96,30. Dit zijn de bij- en afschrijvingen vanaf 25 oktober. Rond af op 2 decimalen.",
  tabel=[["Datum", "Omschrijving", "Bij", "Af"], ["25 okt", "Loon bijbaan", "€540,25", ""], ["26 okt", "Telefoonabonnement", "", "€18,50"], ["27 okt", "Muziek-app", "", "€12,99"], ["28 okt", "Terugbetaling webshop", "€24,95", ""], ["29 okt", "Supermarkt", "", "€63,47"], ["30 okt", "Sportschool", "", "€35,00"]]),
 op(4, "Lisa en Omar sparen", "rente", [
   deel("a", "Bereken hoeveel geld Lisa na 10 jaar heeft.", [
     ber("3-4a", "Lisa zet €5.000 op een spaardeposito tegen 3,2% enkelvoudige rente per jaar, voor 10 jaar. Bereken hoeveel geld zij na 10 jaar heeft.", "(3,2 : 100) × 5.000 = 160 per jaar; 160 × 10 = 1.600; 5.000 + 1.600 = 6.600"),
     num(r3_l, "Eindbedrag Lisa", "€", tol=0.005)], ["(3,2 : 100) × 5.000 = €160,00 per jaar", "160 × 10 = €1.600,00", "5.000 + 1.600 = " + eu(r3_l)]),
   deel("b", "Bereken hoeveel geld Omar na 10 jaar heeft. Rond af op 2 decimalen.", [
     ber("3-4b", "Omar zet €5.000 op een spaarrekening met 2,7% samengestelde rente per jaar, voor 10 jaar. Bereken hoeveel geld hij na 10 jaar heeft.", "5.000 × (1,027 ^ 10) = 6.526,41"),
     num(r3_o, "Eindbedrag Omar", "€", tol=0.01)], "5.000 × (1,027 ^ 10) = " + eu(r3_o)),
   deel("c", "Wie heeft na 10 jaar het meeste geld? Bereken ook het verschil. Reken met je antwoorden van vraag a en b.", [keuze("Het meeste geld heeft", ["Lisa", "Omar"], 0), num(r3_v, "Verschil", "€", tol=0.02)], "Lisa: 6.600,00 − 6.526,41 = " + eu(r3_v) + " meer."),
   deel("d", "Omar krijgt elk jaar meer rente dan het jaar ervoor. Lisa krijgt elk jaar hetzelfde bedrag aan rente. Leg uit hoe dat komt. Vertel wat er bij Omar gebeurt en wat bij Lisa.", [open_("3-4d", "Lisa krijgt enkelvoudige rente, Omar samengestelde rente. Omar krijgt elk jaar meer rente dan het jaar ervoor. Lisa krijgt elk jaar hetzelfde bedrag aan rente. Leg uit hoe dat komt. Vertel wat er bij Omar gebeurt en wat bij Lisa.", "Uitleg over Omar en over Lisa", "Bij Omar komt de rente elk jaar bij het spaargeld. Hij krijgt daarna ook rente over die rente, dus zijn rente wordt elk jaar hoger. Lisa krijgt elk jaar rente over alleen het beginbedrag.", ["Omar: de rente wordt bij het spaargeld opgeteld, hij krijgt rente op rente", "Lisa: zij krijgt elk jaar rente over alleen het beginbedrag"])], "Samengestelde rente is rente op rente. De rente van Omar groeit elk jaar, die van Lisa blijft gelijk."),
  ], tekst="Lisa en Omar krijgen allebei €5.000. Lisa zet het geld 10 jaar op een spaardeposito tegen 3,2% enkelvoudige rente per jaar. Omar zet het 10 jaar op een spaarrekening met 2,7% samengestelde rente per jaar. Rond tussendoor niet af."),
 op(5, "Twaalf jaar sparen", "rente", [
   deel("a", "Bereken hoeveel geld er na 12 jaar op de rekening staat. Rond af op 2 decimalen.", [
     ber("3-5a", "Noa zet €9.400 op een spaarrekening met 3,1% samengestelde rente per jaar. Bereken hoeveel geld er na 12 jaar op de rekening staat.", "9.400 × (1,031 ^ 12) = 13.559,13"),
     num(r3_e, "Eindbedrag", "€", tol=0.01)], ["Groeifactor: (3,1 : 100) + 1 = 1,031", "9.400 × (1,031 ^ 12) = " + eu(r3_e)]),
   deel("b", "Bereken hoeveel procent de rente van 12 jaar is van het bedrag dat Noa op de rekening zette. Rond af op 1 decimaal.", [
     ber("3-5b", "Noa zet €9.400 op de bank. Na 12 jaar staat er €13.559,13. Bereken hoeveel procent de rente van 12 jaar is van het bedrag dat zij op de rekening zette.", "13.559,13 − 9.400 = 4.159,13; (4.159,13 : 9.400) × 100 = 44,2"),
     num(r3_p, "Rente in procenten", "%")], ["Rente: 13.559,13 − 9.400 = " + eu(r3_r), "(4.159,13 : 9.400) × 100 = " + g(r3_p, 1) + "%"]),
   deel("c", "In die 12 jaar zijn de prijzen met 30% gestegen. Is de koopkracht van het spaargeld van Noa gestegen of gedaald? Leg uit met je antwoord van vraag b.", [open_("3-5c", "Het spaargeld van Noa is in 12 jaar met 44,2% gegroeid. In die 12 jaar zijn de prijzen met 30% gestegen. Is de koopkracht van haar spaargeld gestegen of gedaald? Leg uit.", "Gestegen of gedaald, met uitleg", "De koopkracht is gestegen. Het spaargeld is harder gegroeid (44,2%) dan de prijzen zijn gestegen (30%). Noa kan er dus meer mee kopen.", ["de koopkracht is gestegen", "uitleg: het spaargeld groeide harder (44,2%) dan de prijzen stegen (30%)"])], "Het spaargeld groeide met 44,2%, de prijzen stegen 30%. De koopkracht is gestegen."),
  ], tekst="Noa zet €9.400 op een spaarrekening. Zij krijgt 3,1% samengestelde rente per jaar en laat het geld 12 jaar staan. Rond tussendoor niet af."),
 op(6, "Een nieuwe keuken", "lenen", [
   deel("a", "Bereken de kredietkosten bij 48 maanden.", [
     ber("3-6a", "Familie Bakker leent €12.500. Zij betaalt 48 maanden lang €305,16 per maand. Bereken de kredietkosten.", "(48 × 305,16) − 12.500 = 14.647,68 − 12.500 = 2.147,68"),
     num(r3_ka, "Kredietkosten 48 maanden", "€", tol=0.005)], "(305,16 × 48) − 12.500 = 14.647,68 − 12.500 = " + eu(r3_ka)),
   deel("b", "Bereken hoeveel euro de familie meer aan kredietkosten betaalt als zij 72 maanden kiest in plaats van 48 maanden.", [
     ber("3-6b", "Familie Bakker leent €12.500. Bij 48 maanden zijn de kredietkosten €2.147,68. Bij 72 maanden is het termijnbedrag €219,17 per maand. Bereken hoeveel euro de familie meer aan kredietkosten betaalt bij 72 maanden.", "(72 × 219,17) − 12.500 = 3.280,24; 3.280,24 − 2.147,68 = 1.132,56"),
     num(r3_kv, "Meer kredietkosten", "€", tol=0.005)], ["72 maanden: (219,17 × 72) − 12.500 = " + eu(r3_kb), "Verschil: 3.280,24 − 2.147,68 = " + eu(r3_kv)]),
   deel("c", "Bereken hoeveel procent de kredietkosten bij 72 maanden zijn van het geleende bedrag. Rond af op 1 decimaal.", [
     ber("3-6c", "Familie Bakker leent €12.500. Bij 72 maanden zijn de kredietkosten €3.280,24. Bereken hoeveel procent de kredietkosten zijn van het geleende bedrag.", "(3.280,24 : 12.500) × 100 = 26,2"),
     num(r3_kp, "Kredietkosten in procenten", "%")], "(3.280,24 : 12.500) × 100 = " + g(r3_kp, 1) + "%"),
   deel("d", "De familie kiest toch voor 72 maanden. Geef een reden waarom iemand voor een langere looptijd kiest, ook al is dat duurder.", [open_("3-6d", "Een familie leent €12.500 en kiest voor 72 maanden in plaats van 48 maanden, ook al zijn de kredietkosten dan hoger. Geef een reden waarom iemand voor een langere looptijd kiest.", "Reden", "Bij een langere looptijd is het termijnbedrag per maand lager. De familie kan dat bedrag elke maand makkelijker betalen.", ["het termijnbedrag per maand is lager, dus elke maand beter te betalen"])], "Het termijnbedrag is lager (€219,17 in plaats van €305,16). Dat is per maand makkelijker te betalen."),
  ], tekst="Familie Bakker leent €12.500 voor een nieuwe keuken. De bank gebruikt deze tabel met het termijnbedrag per maand.",
  tabel=[["Krediet", "48 maanden", "60 maanden", "72 maanden"], ["€10.000", "€244,13", "€202,76", "€175,33"], ["€12.500", "€305,16", "€253,45", "€219,17"], ["€15.000", "€366,19", "€304,15", "€263,00"]]),
 op(7, "Lenen: de verschillen", "lenen", [
   deel("a", "Kies bij elke situatie de juiste vorm van krediet.", [
     keuze("Noor leent €6.000 in één keer voor een auto, met een vaste looptijd", KRED, 0),
     keuze("Daan mag tot €3.000 opnemen en afgelost geld opnieuw opnemen", KRED, 1),
     keuze("Eva leent €15.000 bij de bank. Zij krijgt het hele bedrag in één keer en lost het in 5 jaar af", KRED, 0),
     keuze("Sophie koopt een wasmachine en betaalt de winkel in 24 termijnen", KRED, 3),
     keuze("Familie De Wit leent geld voor een huis. Betaalt de familie niet terug, dan mag de bank het huis verkopen", KRED, 2)],
     ["Persoonlijke lening: bedrag in één keer, vaste looptijd.", "Doorlopend krediet: opnemen tot een maximum.", "Hypothecaire lening: voor een huis, met het huis als onderpand.", "Koop op afbetaling: betalen aan de winkel in termijnen."]),
   deel("b", "De rente op een hypothecaire lening is lager dan op een persoonlijke lening. Leg uit waarom.", [open_("3-7b", "De rente op een hypothecaire lening is lager dan de rente op een persoonlijke lening. Leg uit waarom.", "Uitleg", "Bij een hypothecaire lening is het huis het onderpand. Betaalt de lener niet, dan kan de bank het huis verkopen. De bank loopt minder risico en vraagt daarom minder rente.", ["het huis is het onderpand (de bank kan het huis verkopen als er niet betaald wordt)", "de bank loopt minder risico en vraagt daarom een lagere rente"])], "Het huis is het onderpand. De bank loopt minder risico en vraagt minder rente."),
  ]),
 op(8, "De bank in het midden", "bank", [
   deel("", "Spaarders krijgen bij een bank 1,5% rente. Leners betalen bij die bank 6% rente. Leg uit hoe de bank geld verdient aan sparen en lenen. Gebruik de twee percentages. Zeg ook wie het verschil in rente krijgt.", [open_("3-8", "Spaarders krijgen bij een bank 1,5% rente. Leners betalen bij die bank 6% rente. Leg uit hoe de bank geld verdient aan sparen en lenen. Gebruik de twee percentages. Zeg ook wie het verschil in rente krijgt.", "Uitleg met de twee percentages", "De bank leent het spaargeld van spaarders uit aan leners. Spaarders krijgen 1,5% rente, leners betalen 6% rente. Het verschil in rente is voor de bank.", ["de bank leent spaargeld uit: spaarders krijgen 1,5%, leners betalen 6% (leners betalen meer rente)", "het verschil in rente is voor de bank (daar verdient de bank aan)"])], "Spaarders krijgen 1,5%, leners betalen 6%. Het verschil in rente is voor de bank.")]),
 op(9, "Aandelen met dividend", "bank", [
   deel("a", "Ayoub verkoopt zijn aandelen duurder dan hij ze kocht. Die winst heet koerswinst. Bereken de koerswinst van Ayoub in euro's.", [
     ber("3-9a", "Ayoub koopt 60 aandelen voor €18,50 per aandeel en verkoopt ze een jaar later voor €23,10 per aandeel. Bereken zijn koerswinst in euro's.", "(23,10 − 18,50) × 60 = 276"),
     num(r3_kw, "Koerswinst", "€", tol=0.005)], "(23,10 − 18,50) × 60 = " + eu(r3_kw)),
   deel("b", "Bereken hoeveel Ayoub in totaal heeft verdiend: de koerswinst en het dividend van alle 60 aandelen samen.", [num(r3_tot, "Totaal verdiend", "€", tol=0.005)], ["Dividend: 0,65 × 60 = " + eu(r3_div), "276 + 39 = " + eu(r3_tot)]),
   deel("c", "Bereken hoeveel procent dat is van zijn inleg: het bedrag dat hij voor de aandelen betaalde. Rond af op 1 decimaal.", [
     ber("3-9c", "Ayoub koopt 60 aandelen voor €18,50 per aandeel. Hij verdient in totaal €315. Bereken hoeveel procent dat is van zijn inleg.", "60 × 18,50 = 1.110; (315 : 1.110) × 100 = 28,4"),
     num(r3_op, "Verdiend in procenten", "%")], ["Inleg: 60 × 18,50 = " + eu(r3_in), "(315 : 1.110) × 100 = " + g(r3_op, 1) + "%"]),
   deel("d", "Ayoub zegt: \"Met aandelen verdien je altijd meer dan met sparen.\" Leg uit waarom dat niet klopt.", [open_("3-9d", "Iemand zegt: \"Met aandelen verdien je altijd meer dan met sparen.\" Leg uit waarom dat niet klopt.", "Uitleg", "Bij beleggen loop je risico. De koers van een aandeel kan ook dalen. Dan maak je verlies en ben je een deel van je inleg kwijt. Bij sparen is dat niet zo.", ["beleggen heeft risico: de koers kan dalen, je kunt verlies maken (winst is niet zeker)"])], "De koers kan ook dalen. Dan maak je verlies. Beleggen heeft risico."),
  ], tekst="Ayoub koopt 60 aandelen voor €18,50 per aandeel. In dat jaar krijgt hij €0,65 dividend per aandeel. Na een jaar verkoopt hij de aandelen voor €23,10 per aandeel."),
 op(10, "Op reis naar Amerika", "bank", [
   deel("a", "Yasmin koopt dollars van de bank. Bereken hoeveel dollar zij krijgt voor €600.", [num(r3_d, "Dollar", "", tol=0.005)], "Zij koopt dollars: €1 = 1,06 dollar. 600 × 1,06 = 636 dollar"),
   deel("b", "Yasmin geeft op reis 548 dollar uit. De rest verkoopt zij weer aan de bank. Bereken hoeveel euro zij terugkrijgt. Rond af op 2 decimalen.", [
     ber("3-10b", "Yasmin heeft 636 dollar en geeft 548 dollar uit. De rest wisselt zij terug naar euro's. De bank rekent bij terugwisselen: €1 = 1,10 dollar. Bereken hoeveel euro zij terugkrijgt.", "636 − 548 = 88 dollar; 88 : 1,10 = 80"),
     num(r3_eur, "Terug in euro", "€", tol=0.005)], ["Over: 636 − 548 = 88 dollar", "Zij verkoopt dollars: €1 = 1,10 dollar. 88 : 1,10 = " + eu(r3_eur)]),
  ], tekst="Yasmin gaat naar Amerika. Zij wisselt €600 om naar dollars. De bank gebruikt de koersen in de tabel.",
  tabel=[["Jij koopt dollars van de bank", "Jij verkoopt dollars aan de bank"], ["€1 = 1,06 dollar", "€1 = 1,10 dollar"]]),
]

# ---------------------------------------------------------------- onderwerpen per vraag (12 dec 2026)
# Oefentoets A krijgt ook onderwerpen, zodat "Waar sta je?" en het advies voor de toets op maat ook na deze toets werken.
# Goed-of-fout-opgaven gaan over meer onderwerpen: daar telt elke stelling bij haar eigen onderwerp.
for _q, _k in zip(mc_a, ["geld", "geld", "saldo", "geld", "sparen", "sparen", "rente", "rente", "lenen", "lenen", "bank", "bank"]):
    _q["ond"] = _k
assert len(mc_a) == 12
for _o, _k in zip(rek_a, [None, "geld", "saldo", "rente", "lenen", "bank", "bank"]):
    if _k:
        _o["ond"] = _k
GF_OND = {
 "Bij indirecte ruil gebruik je geld.": "geld", "Bankbiljetten zijn giraal geld.": "geld",
 "Bij een variabele rente kan de bank het percentage veranderen.": "sparen", "Bij enkelvoudige rente krijg je rente op rente.": "rente",
 "Beleggen is zonder risico.": "bank",
 "Bij directe ruil gebruik je geen geld.": "geld", "Munten en bankbiljetten zijn chartaal geld.": "geld", "Een negatief saldo heet een creditsaldo.": "saldo",
 "Bij een spaardeposito staat je geld een afgesproken tijd vast.": "sparen", "Dividend is de rente die je betaalt over een lening.": "bank",
 "Bij indirecte ruil gebruik je geld als ruilmiddel.": "geld", "Geld op je spaarrekening hoort bij het girale geld.": "geld",
 "Bij een vaste rente kan de bank het percentage elk moment veranderen.": "sparen",
 "Bij samengestelde rente krijg je ook rente over de rente van eerdere jaren.": "rente", "Bij een hypothecaire lening is het huis het onderpand.": "lenen",
 "Als je contant geld op je betaalrekening stort, wordt je chartale geld minder en je girale geld meer.": "geld",
 "Een debetsaldo betekent dat je geld op je rekening hebt.": "saldo",
 "Is de inflatie hoger dan de spaarrente, dan daalt de koopkracht van je spaargeld.": "rente",
 "Bij een doorlopend krediet krijg je het hele bedrag in één keer en mag je niets opnieuw opnemen.": "lenen",
 "Wissel je vreemd geld terug naar euro's, dan verkoop jij vreemd geld aan de bank.": "bank"}
_gezien = set()
for _blok in (rek_a, rek_1, rek_2, rek_3):
    for _o in _blok:
        for _d in _o["delen"]:
            for _f in _d["velden"]:
                if _f["type"] == "keuze" and _f["opties"] == ["Goed", "Fout"]:
                    _f["ond"] = GF_OND[_f["label"]]
                    _gezien.add(_f["label"])
assert _gezien == set(GF_OND), set(GF_OND) - _gezien

# volgorde op het keuzescherm: eerst de drie oefentoetsen voor SE 3.13, daarna de eerdere oefentoets A (t1 houdt zijn sleutel)
BLOK = dict(mc_a=mc_a, rek_a=rek_a, mc_geen=[], rek_1=rek_1, rek_2=rek_2, rek_3=rek_3)
TOETSEN = dict(
 t2=dict(n=2, t="1-ster oefentoets · Basis", sub="1 ster · alle onderwerpen van hoofdstuk 3", ster=1, min=45, mc="mc_geen", open=None, rek="rek_1"),
 t3=dict(n=3, t="2-ster oefentoets · Toepassen", sub="2 sterren · alle onderwerpen van hoofdstuk 3", ster=2, min=60, mc="mc_geen", open=None, rek="rek_2"),
 t4=dict(n=4, t="3-ster oefentoets · Uitdaging", sub="3 sterren · alle onderwerpen van hoofdstuk 3", ster=3, min=60, mc="mc_geen", open=None, rek="rek_3"),
 t1=dict(n=1, t="oefentoets A", sub="Meerkeuze en opgaven", min=60, mc="mc_a", open=None, rek="rek_a"))
import vragenbank as _vb  # één vak voor berekening en antwoord, geen formulevak (Joost, 12 dec 2026)
for _k, _bl in BLOK.items():
    if _k.startswith("rek"):
        _vb.een_vak_opgaven(_bl)
schrijf(__file__, BLOK, TOETSEN)
_p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "toetsen.json")
_J = json.load(open(_p, encoding="utf-8")); _J["onderwerpen"] = ONDERWERPEN
json.dump(_J, open(_p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
