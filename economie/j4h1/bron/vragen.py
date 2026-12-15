# Vragenbank hoofdstuk 1 "Verdien je genoeg?" (4 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h1/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h1.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties en getallen dan oefentoets A.
# De onderwerpen beginnen met "i": zo kan een oefen-SE deze bank later naast die van H2 leggen.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="1.1", t="Wat heb je te besteden?"), dict(id="1.2", t="Niet ieder inkomen is hetzelfde"), dict(id="1.3", t="Wil je welvaart of welzijn?"), dict(id="1.4", t="Help, de prijzen stijgen!")]
ONDERWERPEN = [
 dict(id="iink", par="1.1", t="Inkomen uit arbeid, bezit en overdrachten", tip="Arbeid: loon of winst. Bezit: huur, rente, dividend, pacht. Overdrachtsinkomen: zonder directe tegenprestatie (zakgeld, kinderbijslag, uitkering). Primair inkomen: verdiend met arbeid of bezit."),
 dict(id="ibest", par="1.1", t="Bestedingen en doelgroepen", tip="Bestedingen: het geld dat je uitgeeft aan goederen en diensten. Ze veranderen met je leeftijd en behoeften. Een doelgroep is de groep consumenten waar een bedrijf zich op richt."),
 dict(id="imark", par="1.1", t="De 6 P's en reclame", tip="Product, prijs, plaats, promotie, personeel en presentatie: de marketingmix. Merkreclame maakt een merk bekend; ideële reclame is voor een goed doel of idee."),
 dict(id="iduur", par="1.1", t="Duurzaam consumeren en maatschappelijke kosten", tip="Duurzaam consumeren: kopen met oog voor mens, dier en milieu. Maatschappelijke kosten: kosten voor de samenleving die niet in de prijs zitten."),
 dict(id="ibruto", par="1.2", t="Bruto, netto en besteedbaar inkomen", tip="Nettoloon = brutoloon − loonbelasting en premies. Besteedbaar inkomen: wat je vrij kunt uitgeven na verplichte uitgaven, zoals de zorgverzekering."),
 dict(id="igroei", par="1.2", rek=True, t="Rekenen met de groeifactor", tip="Groeifactor = 1 + (percentage : 100); bij een daling 1 − (percentage : 100). Nieuw bedrag = oud bedrag × groeifactor."),
 dict(id="iversch", par="1.2", t="Inkomensverschillen, modaal inkomen en sociaal minimum", tip="Oorzaken: opleiding, soort werk, verantwoordelijkheid, vraag en aanbod. Modaal: het inkomen dat het meest voorkomt. Sociaal minimum: het minimale inkomen om rond te komen."),
 dict(id="ilorenz", par="1.2", rek=True, t="De Lorenzcurve", tip="Hoe verder de curve van de diagonaal (de gelijkheidslijn), hoe ongelijker de inkomens verdeeld zijn. Deel van een groep = cumulatief % − vorig cumulatief %."),
 dict(id="ischaars", par="1.3", t="Schaarste en prioriteiten stellen", tip="Schaars goed: er zijn productiemiddelen (arbeid, kapitaal, natuur) nodig om het te maken, ook als het goedkoop of gratis is. Vrij goed: lucht, zonlicht, wind. Je middelen zijn beperkt, dus je stelt prioriteiten."),
 dict(id="iwelv", par="1.3", t="Welvaart en welzijn", tip="Welvaart: hoe goed je met je middelen in je behoeften kunt voorzien. Welzijn: de brede kwaliteit van je leven, zoals gezondheid, geluk en vrijheid."),
 dict(id="ibbp", par="1.3", rek=True, t="BBP en inkomen per inwoner", tip="BBP: de totale waarde van alle goederen en diensten die een land in een jaar maakt. BBP per inwoner = BBP : aantal inwoners."),
 dict(id="iproc", par="1.3", rek=True, t="Rekenen met procenten", tip="Percentage = (deel : geheel) × 100. Procentuele verandering = (nieuw − oud) : oud × 100."),
 dict(id="iindex", par="1.3", rek=True, t="Indexcijfers", tip="Indexcijfer = (nieuw getal : getal basisjaar) × 100. Terug naar het basisjaar: (prijs : indexcijfer) × 100. Vooruit: (prijs basisjaar × indexcijfer) : 100."),
 dict(id="iinfl", par="1.4", t="Inflatie en deflatie", tip="Inflatie: het algemeen prijspeil stijgt. Oorzaken: hogere grondstofprijzen, een hogere btw, hogere lonen. Deflatie: de prijzen dalen; mensen stellen aankopen uit."),
 dict(id="ikoop", par="1.4", rek=True, t="Koopkracht en reëel inkomen", tip="Reële verandering = nominale verandering − inflatie. Is de inflatie hoger dan je loonstijging, dan daalt je koopkracht."),
 dict(id="ispir", par="1.4", t="Prijscompensatie en de loon-prijsspiraal", tip="Prijscompensatie: een loonsverhoging om de inflatie goed te maken. Gevaar: hogere lonen, hogere kosten, hogere prijzen, nieuwe looneisen."),
 dict(id="icpi", par="1.4", rek=True, t="Het CPI en wegingsfactoren", tip="Het CBS berekent het CPI. Gewogen indexcijfer = som van (weging × indexcijfer) : totale weging. Producten waar je veel aan uitgeeft tellen zwaarder mee."),
]
SOORT = ["Inkomen uit arbeid", "Inkomen uit bezit", "Overdrachtsinkomen"]


def vul(b):
    quiz(b, "j4h1", [
        "iink", "iink", "iink", "iink", "iink", "ibest", "ibest", "ibest:2", "imark", "imark",                      # 0-9
        "imark", "imark", "imark", "imark", "iduur", "iduur", "iduur", "imark", "iink", "iink:2",                   # 10-19
        "iink", "iink:2", "iink:2", "ibest", "ibest:2", "ibest:2", "iduur", "iduur", "iduur:2", "iduur:2",          # 20-29
        "ibest", "imark:2", "ibest:2", "iduur:2", "imark:2", "imark:2", "ibruto", "ibruto", "igroei", "igroei",     # 30-39
        "igroei", "iversch", "iversch", "iversch", "ibbp", "ilorenz", "ilorenz", "ilorenz", "ilorenz:2", "ilorenz", # 40-49
        "ikoop", "ispir", "ibruto", "ibruto", "igroei", "igroei", "igroei:2", "igroei:2", "igroei", "igroei:2",     # 50-59
        "igroei:2", "igroei:2", "ibruto:2", "ibruto:2", "iversch", "iversch:2", "iversch:2", "ilorenz:2", "ilorenz:2", "iproc:2",  # 60-69
        "ibbp:2", "ilorenz", "iproc", "ibruto:2", "igroei:3", "ilorenz:2", "ikoop:2", "iwelv", "iwelv", "iwelv",    # 70-79
        "ischaars", "ischaars", "ischaars:2", "ischaars", "ibbp", "ibbp", "iwelv:2", "iwelv", "iindex", "iindex",   # 80-89
        "iindex:2", "iindex", "iindex:2", "iindex:2", "ischaars", "ischaars", "ischaars:2", "ischaars:2", "iwelv:2", "iindex",  # 90-99
        "iindex", "iproc:2", "iindex:2", "iindex:2", "iproc", "iproc:2", "ischaars:2", "ibbp:2", "iwelv:2", "iindex",  # 100-109
        "iindex:2", "ischaars", "iinfl", "iinfl", "iinfl:2", "iinfl", "iinfl:2", "ikoop", "ikoop", "ikoop",         # 110-119
        "ispir", "ispir", "ispir", "ispir:2", "icpi", "icpi", "icpi:2", "icpi", "ikoop:2", "iinfl",                 # 120-129
        "ikoop:2", "ikoop:2", "ikoop:3", "ikoop:3", "ikoop:3", "ispir", "iinfl", "ikoop", "icpi:2", "icpi:2",       # 130-139
        "icpi", "icpi:2", "iinfl:3", "ispir:3", "iinfl:2", "ikoop:2", "icpi:3", "ispir:2", "iinfl:2", "icpi:3"])    # 140-149
    p11(b)
    p12(b)
    p13(b)
    p14(b)


def p11(b):
    keuzes(b, "iink", 1, "Welk inkomen?", "Kies bij elk inkomen de juiste soort.", SOORT, [
        ("Het loon van een buschauffeur", 0), ("Dividend op aandelen", 1), ("Een AOW-uitkering", 2),
        ("Pacht die de eigenaar van een weiland van een boer krijgt", 1), ("Huurtoeslag van de overheid", 2), ("De winst van een zelfstandige kapper", 0)],
        ["Arbeid: loon of winst uit je eigen werk. Bezit: huur, rente, dividend, pacht. Overdracht: inkomen zonder directe tegenprestatie."])
    b.gf("iink", 2, [("Huur die je ontvangt voor een kamer is inkomen uit bezit.", True), ("Een WW-uitkering is een primair inkomen.", False),
                     ("Een primair inkomen verdien je door mee te doen aan de productie.", True), ("Rente op je spaargeld is inkomen uit arbeid.", False)],
         ["Een uitkering is een overdrachtsinkomen, geen primair inkomen.", "Rente krijg je omdat je geld bezit: inkomen uit bezit."])
    b.uitleg("iink", 3, "Primair of overdracht", "Leg uit wat het verschil is tussen een primair inkomen en een overdrachtsinkomen. Geef bij allebei een voorbeeld.", "Uitleg",
             "Een primair inkomen verdien je door mee te doen aan de productie, met arbeid of bezit, bijvoorbeeld loon, winst, huur of rente. Een overdrachtsinkomen krijg je zonder directe tegenprestatie, bijvoorbeeld kinderbijslag, zakgeld of een uitkering.",
             ["primair: verdiend met arbeid of bezit, met een juist voorbeeld", "overdrachtsinkomen: zonder directe tegenprestatie, met een juist voorbeeld"])

    b.mc("ibest", 1, "Welke uitgave is een besteding?", "Een jas kopen in de winkel", ["Geld op je spaarrekening zetten", "Loon krijgen van je werkgever", "Rente ontvangen van de bank"],
         "Bestedingen: het geld dat je uitgeeft aan goederen en diensten.")
    b.gf("ibest", 2, [("Je bestedingen veranderen als je ouder wordt.", True), ("Mensen van 25 tot 45 jaar hebben vaak veel vaste uitgaven.", True),
                      ("Ouderen zijn voor bedrijven geen interessante doelgroep.", False), ("Een doelgroep is iedereen die een winkel binnenloopt.", False)],
         ["Ouderen zijn met velen en hebben vaak geld en vrije tijd.", "Een doelgroep is de groep consumenten waar een bedrijf zich op richt."])
    b.uitleg("ibest", 3, "Een nieuwe streamingdienst", "Een bedrijf begint een streamingdienst met series voor tieners. Leg uit wie de doelgroep is en via welk medium het bedrijf die doelgroep het best bereikt.", "Uitleg",
             "De doelgroep is jongeren (tieners). Het bedrijf bereikt hen het best via sociale media zoals TikTok of Instagram, want daar zitten veel jongeren. Jongeren zijn ook makkelijk te beïnvloeden en blijven een merk vaak trouw.",
             ["doelgroep: jongeren of tieners", "medium: sociale media zoals TikTok of Instagram, omdat de doelgroep daar zit"])

    keuzes(b, "imark", 2, "Welke P?", "Bij welke P van de marketingmix hoort het?", ["Product", "Prijs", "Plaats", "Promotie", "Personeel", "Presentatie"], [
        ("Een supermarkt geeft 25% korting op alle frisdrank.", 1), ("Een telefoonmerk verkoopt zijn toestel alleen in eigen winkels en de eigen webshop.", 2),
        ("Een kledingzaak zet de nieuwe collectie mooi uitgelicht in de etalage.", 5), ("Een fietsenwinkel laat alleen ervaren monteurs de klanten adviseren.", 4),
        ("Een chipsmerk brengt een nieuwe smaak uit in een nieuwe verpakking.", 0), ("Een schoenenmerk betaalt een influencer om de schoenen te dragen.", 3)],
        ["Product: wat je verkoopt. Prijs: wat het kost. Plaats: waar je het verkoopt. Promotie: reclame en sponsoring. Personeel: wie de klanten helpt. Presentatie: hoe de producten in de winkel staan."])
    b.uitleg("imark", 3, "Gratis sneakers", "Een sneakermerk stuurt gratis schoenen naar een bekende influencer met veel jonge volgers. Leg uit waarom het merk dit doet en bij welke P het hoort.", "Uitleg",
             "Het merk wil jongeren bereiken, de doelgroep. De volgers zien de schoenen bij iemand die ze bewonderen en willen ze dan ook hebben. Zo probeert het merk hun koopgedrag te beïnvloeden. Het hoort bij promotie.",
             ["de influencer bereikt veel jongeren (de doelgroep) en beïnvloedt wat zij kopen", "het hoort bij de P van promotie"])

    b.gf("iduur", 1, [("Fairtrade koffie kopen is een voorbeeld van duurzaam consumeren.", True), ("Maatschappelijke kosten zitten altijd in de prijs van een product.", False),
                      ("Een tweedehands fiets kopen spaart grondstoffen.", True), ("Bij duurzaam consumeren let je alleen op de prijs.", False)],
         ["Maatschappelijke kosten zitten juist niet in de prijs: de samenleving betaalt ze.", "Bij duurzaam consumeren let je op mens, dier en milieu."])
    b.uitleg("iduur", 3, "Pakketjes", "Een pakketdienst bezorgt elke dag duizenden pakketjes met busjes op diesel. Leg uit wat maatschappelijke kosten zijn en noem twee maatschappelijke kosten van deze bezorging.", "Uitleg",
             "Maatschappelijke kosten zijn kosten voor de samenleving die niet in de prijs van het product zitten. Hier bijvoorbeeld luchtvervuiling en CO₂-uitstoot door de dieselbusjes, en drukte en lawaai in woonwijken.",
             ["maatschappelijke kosten: kosten voor de samenleving die niet in de prijs zitten", "twee passende voorbeelden (luchtvervuiling, CO₂-uitstoot, lawaai, drukte)"])


def p12(b):
    b.mc("ibruto", 1, "Wat trek je van het brutoloon af om het nettoloon te krijgen?", "Loonbelasting en premies", ["Zorgpremie en huurtoeslag", "Btw en gemeentelijke heffing", "Rente en kinderbijslag"],
         "Nettoloon = brutoloon − loonbelasting en premies.")
    b.mc("ibruto", 1, "Welk bedrag komt er elke maand op je bankrekening?", "Het nettoloon", ["Het brutoloon", "De loonbelasting", "Het reële loon"],
         "Het nettoloon is wat er na aftrek van belasting en premies op je rekening komt.")
    bruto, af = 2350, 395
    reken(b, "ibruto", 1, "Van bruto naar netto", "Yara verdient %s bruto per maand. Ze betaalt %s aan loonbelasting en premies." % (ek(bruto), ek(af)),
          [("Bereken haar nettoloon.", D(bruto - af), "Nettoloon", "€", "brutoloon − belasting en premies = %s − %s = %s" % (ek(bruto), ek(af), eu(bruto - af)))])
    bruto, af, zorg, gem = 3100, 682, 148, 42
    netto = bruto - af
    reken(b, "ibruto", 2, "Wat kan Ruben uitgeven?", "Ruben verdient %s bruto per maand en betaalt %s aan loonbelasting en premies. Hij betaalt %s voor zijn zorgverzekering en %s aan gemeentelijke heffingen." % (ek(bruto), ek(af), ek(zorg), ek(gem)),
          [("Bereken zijn nettoloon.", D(netto), "Nettoloon", "€", "%s − %s = %s" % (ek(bruto), ek(af), eu(netto))),
           ("Bereken zijn besteedbaar inkomen.", D(netto - zorg - gem), "Besteedbaar inkomen", "€", "%s − %s − %s = %s" % (ek(netto), ek(zorg), ek(gem), eu(netto - zorg - gem)))])
    bruto, pct, vast = D(2800), D(21), D(185)
    bel = rnd(pct / 100 * bruto)
    reken(b, "ibruto", 3, "Een procent van je loon", "Esra verdient %s bruto per maand. Ze betaalt %s van haar brutoloon aan loonbelasting en premies. Haar zorgverzekering en gemeentelijke heffingen zijn samen %s per maand." % (ek(bruto), pc(pct), ek(vast)),
          [("Bereken hoeveel ze aan loonbelasting en premies betaalt.", bel, "Belasting en premies", "€", "(percentage : 100) × totaal = (%s : 100) × %s = %s" % (g(pct), g(bruto), eu(bel))),
           ("Bereken haar nettoloon.", bruto - bel, "Nettoloon", "€", "%s − %s = %s" % (ek(bruto), ek(bel), eu(bruto - bel))),
           ("Bereken haar besteedbaar inkomen.", bruto - bel - vast, "Besteedbaar inkomen", "€", "%s − %s = %s" % (ek(bruto - bel), ek(vast), eu(bruto - bel - vast)))])

    b.mc("igroei", 1, "Een prijs daalt met 30%. Wat is de groeifactor?", "0,7", ["1,3", "0,3", "0,03"], "Groeifactor = 1 − (30 : 100) = 0,7.")
    oud = D(1850)
    reken(b, "igroei", 1, "Loonsverhoging", "Jesse verdient %s per maand. Hij krijgt 4%% loonsverhoging." % ek(oud),
          [("Bereken met de groeifactor zijn nieuwe loon.", oud * D("1.04"), "Nieuw loon", "€", "groeifactor = 1 + (4 : 100) = 1,04. %s × 1,04 = %s" % (g(oud), eu(oud * D("1.04"))))])
    p = D(460)
    p1, p2 = p * D("0.85"), p * D("0.85") * D("0.9")
    reken(b, "igroei", 2, "Uitverkoop", "Een spelcomputer kost %s. In de uitverkoop gaat er 15%% af. Bij de kassa krijg je daarna nog eens 10%% korting op de nieuwe prijs." % ek(p),
          [("Bereken de prijs na 15% korting.", p1, "Prijs na 15%", "€", "groeifactor = 1 − (15 : 100) = 0,85. %s × 0,85 = %s" % (g(p), eu(p1))),
           ("Bereken de prijs die je bij de kassa betaalt.", p2, "Prijs bij de kassa", "€", "groeifactor = 0,9. %s × 0,9 = %s" % (g(p1), eu(p2)))])
    l0 = D(2250)
    l1, l2 = l0 * D("1.03"), l0 * D("1.03") * D("1.02")
    tot = rnd((l2 - l0) / l0 * 100, 1)
    reken(b, "igroei", 3, "Twee jaar meer loon", "Mirte verdient %s per maand. In het eerste jaar stijgt haar loon met 3%%, in het tweede jaar met 2%%." % ek(l0),
          [("Bereken haar loon na het eerste jaar.", l1, "Na jaar 1", "€", "%s × 1,03 = %s" % (g(l0), eu(l1))),
           ("Bereken haar loon na het tweede jaar.", l2, "Na jaar 2", "€", "%s × 1,02 = %s" % (g(l1), eu(l2))),
           ("Met hoeveel procent is haar loon in twee jaar gestegen? Rond af op 1 decimaal.", tot, "Stijging", "%", "(nieuw − oud) : oud × 100 = (%s − %s) : %s × 100 = %s. Dus niet 3 + 2 = 5%%." % (g(l2), g(l0), g(l0), pc(tot)))])

    b.gf("iversch", 1, [("Het modaal inkomen is het inkomen dat het meest voorkomt.", True), ("Het sociaal minimum is het hoogste inkomen dat je mag verdienen.", False),
                        ("Opleiding is een oorzaak van inkomensverschillen.", True), ("Een bijstandsuitkering ligt op het niveau van het sociaal minimum.", True)],
         ["Het sociaal minimum is het minimale inkomen dat je volgens de overheid nodig hebt om rond te komen."])
    b.uitleg("iversch", 3, "Kleinere verschillen", "De overheid wil de inkomensverschillen kleiner maken. Leg uit hoe belastingen en uitkeringen daarvoor zorgen. Zeg ook wat er dan met de Lorenzcurve gebeurt.", "Uitleg",
             "Mensen met een hoog inkomen betalen meer belasting, mensen met een laag inkomen krijgen een uitkering of toeslag. Daardoor zijn de inkomens daarna gelijker verdeeld en komt de Lorenzcurve dichter bij de diagonaal.",
             ["hoge inkomens betalen meer belasting, lage inkomens krijgen een uitkering of toeslag", "de Lorenzcurve komt dichter bij de diagonaal"])

    cum = [5, 14, 28, 50, 100]
    tab = [["Bevolking", "Cumulatief % van het inkomen"]] + [["armste %d%%" % (20 * (i + 1)) if i < 4 else "alle 100%", "%d%%" % c] for i, c in enumerate(cum)]
    reken(b, "ilorenz", 1, "Wie verdient wat?", "De tabel laat zien welk deel van het totale inkomen de bevolking van land Y verdient, opgeteld van arm naar rijk.",
          [("Hoeveel procent van het inkomen verdient de rijkste 20%?", D(100 - cum[3]), "Rijkste 20%", "%", "100%% − %d%% = %d%%" % (cum[3], 100 - cum[3])),
           ("Hoeveel procent verdient de groep van 20% tot 40%?", D(cum[1] - cum[0]), "Tweede groep", "%", "cumulatief − vorig cumulatief = %d%% − %d%% = %d%%" % (cum[1], cum[0], cum[1] - cum[0]))], tabel=tab)
    grp = [7, 12, 17, 23, 41]
    assert sum(grp) == 100
    tab = [["Groep", "% van het inkomen"]] + [["%de 20%%" % (i + 1), "%d%%" % x] for i, x in enumerate(grp)]
    reken(b, "ilorenz", 2, "Van groep naar curve", "De tabel laat per groep van 20% zien welk deel van het inkomen die groep verdient, van arm (1e) naar rijk (5e). Voor de Lorenzcurve tel je op.",
          [("Bereken het cumulatieve percentage van de armste 60%.", D(sum(grp[:3])), "Armste 60%", "%", "%d%% + %d%% + %d%% = %d%%" % (grp[0], grp[1], grp[2], sum(grp[:3]))),
           ("Bereken het cumulatieve percentage van de armste 80%.", D(sum(grp[:4])), "Armste 80%", "%", "%d%% + %d%% = %d%%" % (sum(grp[:3]), grp[3], sum(grp[:4])))], tabel=tab)
    cum = [4, 11, 23, 42, 100]
    tab = [["Bevolking", "Cumulatief % van het inkomen"]] + [["armste %d%%" % (20 * (i + 1)) if i < 4 else "alle 100%", "%d%%" % c] for i, c in enumerate(cum)]
    reken(b, "ilorenz", 3, "Groep voor groep", "De tabel geeft de inkomensverdeling van land W, opgeteld van arm naar rijk.",
          [("Hoeveel procent verdient de middelste groep (40% tot 60%)?", D(cum[2] - cum[1]), "Middelste groep", "%", "%d%% − %d%% = %d%%" % (cum[2], cum[1], cum[2] - cum[1])),
           ("Hoeveel procent verdient de groep van 60% tot 80%?", D(cum[3] - cum[2]), "Groep 60-80%", "%", "%d%% − %d%% = %d%%" % (cum[3], cum[2], cum[3] - cum[2])),
           ("Hoeveel procent verdient de rijkste 20%?", D(100 - cum[3]), "Rijkste 20%", "%", "100%% − %d%% = %d%%" % (cum[3], 100 - cum[3]))], tabel=tab)
    b.uitleg("ilorenz", 3, "Twee landen", "In land P verdient de armste 40% samen 22% van het inkomen. In land Q verdient de armste 40% samen 10%. Leg uit van welk land de Lorenzcurve het verst van de diagonaal ligt en wat dat zegt.", "Uitleg",
             "Van land Q: de armste 40% heeft daar een veel kleiner deel van het inkomen. De curve ligt dus verder van de diagonaal (de gelijkheidslijn): de inkomens zijn in land Q ongelijker verdeeld.",
             ["land Q ligt het verst van de diagonaal", "de inkomens zijn in land Q ongelijker verdeeld"])


def p13(b):
    keuzes(b, "ischaars", 1, "Schaars of vrij?", "Is het een schaars goed of een vrij goed?", ["Schaars goed", "Vrij goed"], [
        ("Zonlicht op het strand", 1), ("Een gratis flesje water op een festival", 0), ("Een broodje kaas", 0),
        ("Regenwater dat in je tuin valt", 1), ("Een fiets die je gratis van de gemeente mag lenen", 0), ("De wind die een zeilboot vooruit duwt", 1)],
        ["Schaars: er zijn productiemiddelen nodig om het te maken, ook als het gratis is. Vrij: het is er vanzelf en in overvloed."])
    b.gf("ischaars", 2, [("Tijd is een schaars middel.", True), ("Een goed dat gratis is, is altijd een vrij goed.", False),
                         ("De drie productiemiddelen zijn arbeid, kapitaal en natuur.", True), ("Omdat je middelen beperkt zijn, moet je prioriteiten stellen.", True)],
         ["Ook een gratis goed is schaars als er productiemiddelen nodig zijn om het te maken."])
    b.uitleg("ischaars", 3, "Schaars is niet duur", "Lisa zegt: 'Kauwgom van €1 is niet schaars, want het is goedkoop.' Leg uit waarom Lisa ongelijk heeft.", "Uitleg",
             "Een goed is schaars als er productiemiddelen (arbeid, kapitaal of natuur) nodig zijn om het te maken. Dat geldt ook voor kauwgom, hoe goedkoop ook. Schaars betekent dus niet duur.",
             ["schaars: er zijn productiemiddelen nodig om het te maken", "dus ook een goedkoop goed is schaars; schaars is niet hetzelfde als duur"])

    keuzes(b, "iwelv", 1, "Welvaart of welzijn?", "Hoort het vooral bij welvaart of bij welzijn?", ["Welvaart", "Welzijn"], [
        ("Een hoger loon", 0), ("Goede vrienden hebben", 1), ("Een nieuwe auto kopen", 0), ("Je gezond voelen", 1), ("Een groter huis", 0), ("In vrijheid je mening mogen geven", 1)],
        ["Welvaart: wat je met je middelen kunt kopen. Welzijn: de brede kwaliteit van je leven."])
    b.mc("iwelv", 1, "Welke voorziening regelt de overheid voor iedereen?", "De politie", ["Een scooter", "Je mobiel", "Een vakantie"],
         "Collectieve voorzieningen regelt de overheid voor iedereen, zoals wegen, dijken en politie.")
    b.mc("iwelv", 1, "Welk voorbeeld van welzijn kun je niet met geld kopen?", "Vriendschap", ["Een fiets", "Een vakantie", "Een laptop"],
         "Vriendschap, gezondheid en vrijheid horen bij welzijn.")
    b.uitleg("iwelv", 3, "Rijk, maar niet gelukkig", "Land A heeft een hoger BBP per inwoner dan land B. Toch zeggen veel mensen dat ze in land B prettiger leven. Leg uit hoe dat kan. Gebruik de begrippen welvaart en welzijn.", "Uitleg",
             "Het BBP per inwoner zegt iets over de welvaart: hoeveel goederen en diensten er zijn. Het zegt niets over het welzijn, zoals gezondheid, veiligheid, vrijheid en vrienden. In land B kan het welzijn hoger zijn, ook al is de welvaart lager.",
             ["het BBP per inwoner meet de welvaart (goederen, diensten, geld)", "het welzijn (gezondheid, veiligheid, vrijheid) kan in land B hoger zijn"])

    bbp, inw = 264, 6
    reken(b, "ibbp", 1, "BBP per inwoner", "Land K heeft een BBP van €%d miljard en %d miljoen inwoners." % (bbp, inw),
          [("Bereken het BBP per inwoner.", D(bbp * 10**9 // (inw * 10**6)), "BBP per inwoner", "€", "BBP : aantal inwoners = %s : %s = %s" % (g(bbp * 10**9), g(inw * 10**6), ek(bbp * 10**9 // (inw * 10**6))))])
    reken(b, "ibbp", 2, "Twee landen", "Land R heeft een BBP van €1.200 miljard en 48 miljoen inwoners. Land S heeft een BBP van €390 miljard en 13 miljoen inwoners.",
          [("Bereken het BBP per inwoner van land R.", D(25000), "Land R", "€", "1.200.000.000.000 : 48.000.000 = €25.000"),
           ("Bereken het BBP per inwoner van land S.", D(30000), "Land S", "€", "390.000.000.000 : 13.000.000 = €30.000")])
    assert 1200 * 10**9 // (48 * 10**6) == 25000 and 390 * 10**9 // (13 * 10**6) == 30000
    bbp0, inw0 = D(510), D(17)
    bbp1, inw1 = bbp0 * D("1.02"), inw0 * D("1.01")
    pi = rnd(bbp1 * 10**9 / (inw1 * 10**6), 0)
    reken(b, "ibbp", 3, "Meer BBP, meer inwoners", "Een land heeft een BBP van €%s miljard en %s miljoen inwoners. Volgend jaar stijgt het BBP met 2%% en het aantal inwoners met 1%%." % (g(bbp0), g(inw0)),
          [("Bereken het BBP per inwoner van nu.", bbp0 * 10**9 / (inw0 * 10**6), "Nu", "€", "510.000.000.000 : 17.000.000 = €30.000"),
           ("Bereken het BBP van volgend jaar in miljarden euro's.", bbp1, "Het BBP volgend jaar", "miljard euro", "%s × 1,02 = %s miljard" % (g(bbp0), g(bbp1))),
           ("Bereken het BBP per inwoner van volgend jaar. Rond af op hele euro's.", pi, "Volgend jaar", "€", "aantal inwoners = 17 miljoen × 1,01 = %s miljoen. %s miljard : %s miljoen = %s" % (g(inw1), g(bbp1), g(inw1), ek(pi)))])

    reken(b, "iproc", 1, "Meer leerlingen", "Een school had 1.250 leerlingen. Nu zijn het er 1.400.",
          [("Bereken met hoeveel procent het aantal leerlingen is gestegen.", rnd(D(150) / 1250 * 100, 1), "Stijging", "%", "(nieuw − oud) : oud × 100 = (1.400 − 1.250) : 1.250 × 100 = 12%")])
    reken(b, "iproc", 2, "Met de fiets", "Van de 640 leerlingen komen er 208 met de fiets naar school. Vorig jaar waren dat er 260.",
          [("Bereken hoeveel procent van de leerlingen met de fiets komt.", rnd(D(208) / 640 * 100, 1), "Met de fiets", "%", "(deel : geheel) × 100 = (208 : 640) × 100 = 32,5%"),
           ("Met hoeveel procent is het aantal fietsers veranderd? Typ een min-teken bij een daling.", rnd(D(208 - 260) / 260 * 100, 1), "Verandering", "%", "(208 − 260) : 260 × 100 = −20%")])
    p0, p1, p2 = D(48), D("57.60"), D("54.72")
    assert p0 * D("1.2") == p1 and p1 * D("0.95") == p2
    tab = [["Jaar", "Prijs kaartje"], ["2022", eu(p0)], ["2024", eu(p1)], ["2025", eu(p2)]]
    reken(b, "iproc", 3, "Het concertkaartje", "De tabel laat de prijs van een concertkaartje zien.",
          [("Met hoeveel procent steeg de prijs van 2022 naar 2024?", D(20), "2022 naar 2024", "%", "(57,60 − 48) : 48 × 100 = 20%"),
           ("Met hoeveel procent veranderde de prijs van 2024 naar 2025? Typ een min-teken bij een daling.", D(-5), "2024 naar 2025", "%", "(54,72 − 57,60) : 57,60 × 100 = −5%"),
           ("Met hoeveel procent is de prijs van 2025 hoger dan in 2022?", D(14), "2022 naar 2025", "%", "(54,72 − 48) : 48 × 100 = 14%. Dus niet 20 − 5 = 15%.")], tabel=tab)
    assert rnd((p2 - p0) / p0 * 100, 1) == 14

    b.mc("iindex", 2, "Het indexcijfer is 93 (basisjaar = 100). Wat is er gebeurd?", "De prijs daalde 7%", ["De prijs steeg 7%", "De prijs daalde 93%", "De prijs steeg 93%"],
         "93 − 100 = −7: de prijs is 7% lager dan in het basisjaar.")
    reken(b, "iindex", 1, "Naar de bioscoop", "Een bioscoopkaartje kostte in het basisjaar €10,50. Nu kost het €12,60.",
          [("Bereken het indexcijfer van nu.", rnd(D("12.60") / D("10.50") * 100, 1), "Indexcijfer", "", "(nieuw getal : getal basisjaar) × 100 = (12,60 : 10,50) × 100 = 120"),
           ("Met hoeveel procent is de prijs gestegen sinds het basisjaar?", D(20), "Stijging", "%", "120 − 100 = 20%")])
    reken(b, "iindex", 2, "De fiets", "Een fiets kost nu €864. Het indexcijfer is 108 (basisjaar = 100).",
          [("Bereken de prijs van de fiets in het basisjaar.", D(864) / D(108) * 100, "Basisjaar", "€", "(prijs : indexcijfer) × 100 = (864 : 108) × 100 = €800,00"),
           ("Een jaar later is het indexcijfer 112,5. Bereken de prijs van de fiets dan.", D(800) * D("112.5") / 100, "Een jaar later", "€", "(prijs basisjaar × indexcijfer) : 100 = (800 × 112,5) : 100 = €900,00")])
    pr = [D(30), D("31.50"), D("33.60"), D(36)]
    tab = [["Jaar", "Prijs per maand"]] + [[str(2020 + i), eu(x)] for i, x in enumerate(pr)]
    reken(b, "iindex", 3, "De sportschool", "De tabel geeft de prijs van een abonnement op de sportschool. 2020 is het basisjaar.",
          [("Bereken het indexcijfer van 2022.", rnd(pr[2] / pr[0] * 100, 1), "Index 2022", "", "(33,60 : 30) × 100 = 112"),
           ("Bereken het indexcijfer van 2023.", rnd(pr[3] / pr[0] * 100, 1), "Index 2023", "", "(36 : 30) × 100 = 120"),
           ("Met hoeveel procent steeg de prijs van 2022 naar 2023? Rond af op 1 decimaal.", rnd((pr[3] - pr[2]) / pr[2] * 100, 1), "2022 naar 2023", "%",
            "(36 − 33,60) : 33,60 × 100 = %s. Dat is minder dan 120 − 112 = 8 punten, want je deelt door de prijs van 2022." % pc(rnd((pr[3] - pr[2]) / pr[2] * 100, 1)))], tabel=tab)


def p14(b):
    b.gf("iinfl", 1, [("Bij inflatie stijgt het algemeen prijspeil.", True), ("Bij deflatie stellen mensen grote aankopen vaak uit.", True),
                      ("Een lagere btw zorgt voor inflatie.", False), ("Hogere olieprijzen kunnen inflatie veroorzaken.", True)],
         ["Een hogere btw maakt producten duurder en kan inflatie veroorzaken; een lagere btw niet."])
    b.uitleg("iinfl", 3, "Waarom alles duurder wordt", "Noem twee oorzaken van inflatie. Leg bij één oorzaak uit hoe de prijzen daardoor stijgen.", "Uitleg",
             "Bijvoorbeeld hogere grondstofprijzen (zoals olie), een hogere btw of hogere lonen. Als de olie duurder wordt, worden vervoer en productie duurder. Bedrijven rekenen die hogere kosten door in hun prijzen.",
             ["twee juiste oorzaken (hogere grondstofprijzen, hogere btw, hogere lonen)", "uitleg: hogere kosten of belasting worden doorberekend in de prijzen"])

    reken(b, "ikoop", 1, "Meer loon", "Je loon stijgt met 3,5%. De inflatie is 2%.",
          [("Bereken met hoeveel procent je koopkracht verandert.", D("1.5"), "Koopkracht", "%", "nominale verandering − inflatie = 3,5% − 2% = 1,5%")])
    reken(b, "ikoop", 2, "Het loon van Kees", "Het loon van Kees stijgt van €2.500 naar €2.575. De inflatie is 4,5%.",
          [("Bereken met hoeveel procent zijn loon stijgt.", D(3), "Nominaal", "%", "(2.575 − 2.500) : 2.500 × 100 = 3%"),
           ("Bereken de reële verandering van zijn loon. Typ een min-teken bij een daling.", D("-1.5"), "Reëel", "%", "3% − 4,5% = −1,5%. Zijn koopkracht daalt.")])
    reken(b, "ikoop", 3, "Werken of pensioen", "Een werknemer krijgt 4,2% loonsverhoging. Een gepensioneerde krijgt 1,5% meer pensioen. De inflatie is 3,4%.",
          [("Bereken de verandering van de koopkracht van de werknemer.", D("0.8"), "Werknemer", "%", "4,2% − 3,4% = 0,8%"),
           ("Bereken de verandering van de koopkracht van de gepensioneerde. Typ een min-teken bij een daling.", D("-1.9"), "Gepensioneerde", "%", "1,5% − 3,4% = −1,9%"),
           ("Met hoeveel procent had het pensioen minstens moeten stijgen om de koopkracht gelijk te houden?", D("3.4"), "Nodig", "%", "Evenveel als de inflatie: 3,4%")])

    b.gf("ispir", 1, [("Prijscompensatie houdt de koopkracht ongeveer gelijk.", True), ("De vakbond onderhandelt over de lonen in de cao.", True),
                      ("Bij een loon-prijsspiraal dalen de prijzen steeds verder.", False), ("Prijscompensatie betekent korting op producten.", False)],
         ["Bij een loon-prijsspiraal stijgen lonen en prijzen steeds verder.", "Prijscompensatie is een loonsverhoging om de inflatie goed te maken."])
    b.mc("ispir", 1, "Wie eist bij hoge inflatie meestal prijscompensatie?", "De vakbond", ["De werkgever", "De consument", "De gemeente"],
         "De vakbond komt op voor de werknemers en wil dat hun koopkracht niet daalt.")
    loon = D(2650)
    reken(b, "ispir", 2, "Prijscompensatie", "De inflatie is 3,8%%. De werknemers in de bouw krijgen 3,8%% prijscompensatie. Bas verdient %s per maand." % ek(loon),
          [("Bereken het loon van Bas na de prijscompensatie.", loon * D("1.038"), "Nieuw loon", "€", "groeifactor = 1,038. %s × 1,038 = %s" % (g(loon), eu(loon * D("1.038")))),
           ("Met hoeveel procent verandert de koopkracht van Bas?", D(0), "Koopkracht", "%", "3,8% − 3,8% = 0%: zijn koopkracht blijft gelijk.")])
    b.uitleg("ispir", 3, "De spiraal doorbreken", "Leg uit hoe een lagere loonbelasting kan helpen om een loon-prijsspiraal te voorkomen.", "Uitleg",
             "Als de loonbelasting omlaag gaat, houden werknemers netto meer over. Dan eisen ze minder snel een hoger brutoloon. De kosten van bedrijven stijgen daardoor minder, dus hoeven ze hun prijzen minder te verhogen.",
             ["werknemers houden netto meer over, dus minder hoge looneisen", "de kosten van bedrijven stijgen minder, dus de prijzen stijgen minder"])

    reken(b, "icpi", 1, "Een klein mandje", "Een mandje heeft twee productgroepen: voeding (weging 40, indexcijfer 105) en wonen (weging 60, indexcijfer 110).",
          [("Bereken het cpi.", D(40 * 105 + 60 * 110) / 100, "Cpi", "", "(40 × 105 + 60 × 110) : 100 = (4.200 + 6.600) : 100 = 108")])
    w, ix = [25, 45, 30], [106, 104, 110]
    cpi = D(sum(a * c for a, c in zip(w, ix))) / sum(w)
    tab = [["Productgroep", "Weging", "Indexcijfer"], ["Voeding", "25", "106"], ["Wonen", "45", "104"], ["Vervoer", "30", "110"]]
    reken(b, "icpi", 2, "Drie productgroepen", "De tabel geeft de wegingen en de prijsindexcijfers van drie productgroepen (basisjaar = 100).",
          [("Bereken het cpi.", cpi, "Cpi", "", "(25 × 106 + 45 × 104 + 30 × 110) : 100 = (2.650 + 4.680 + 3.300) : 100 = %s" % g(cpi)),
           ("Met hoeveel procent zijn de prijzen gemiddeld gestegen sinds het basisjaar?", cpi - 100, "Stijging", "%", "%s − 100 = %s" % (g(cpi), pc(cpi - 100)))], tabel=tab)
    assert cpi == D("106.3")
    reken(b, "icpi", 3, "Inflatie uit het cpi", "Het cpi was in 2023 125,0 en in 2024 131,25 (basisjaar = 100). Het loon van Iris steeg in 2024 met 3,5%.",
          [("Bereken de inflatie in 2024.", rnd((D("131.25") - 125) / 125 * 100, 1), "Inflatie", "%", "(131,25 − 125) : 125 × 100 = 5%. Niet 131,25 − 125 = 6,25."),
           ("Bereken de verandering van de koopkracht van Iris. Typ een min-teken bij een daling.", D("-1.5"), "Koopkracht", "%", "3,5% − 5% = −1,5%")])


maak("j4h1", "1", "Verdien je genoeg?", PARS, ONDERWERPEN, vul)
