# Vragenbank hoofdstuk 7 "De overheid voor ons allemaal" (boek 3 mavo) voor de toets op maat.
# Hoort bij het SE H5, H6 en H7 van 4 mavo (Joost, 15 dec 2026). Draai: python3 -I economie/j3h7/bron/vragen.py  ->  economie/j3h7/vragenbank.json
# Bron van de inhoud: de begrippen, leerdoelen en modelantwoorden van de leeromgeving (j3h7/data.json, bron/check.json)
# en de kant-en-klare oefentoetsen (bron/toetsen.py). Geen nieuwe feiten. De namen en bedragen in de situaties zijn verzonnen.
# Onderwerp-id's eindigen op 7: ze moeten anders zijn dan die van H5 en H6, want de toets op maat van het SE leest de drie banken samen.
import os, sys
from decimal import Decimal as D
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
sys.path.insert(0, os.path.join(HIER, "..", "..", "j4h5", "bron"))  # vbhulp (namen, nabewerken) is gedeeld met H5
from vragenbank import Bank, num, deel, eu, rnd
from vbhulp import personen, nabewerken

PARS = [dict(id="7.1", t="Wat doet de overheid?"), dict(id="7.2", t="Sociale zekerheid"),
        dict(id="7.3", t="Burgers, bedrijven en de overheid"), dict(id="7.4", t="Hoe komt het Rijk rond?")]
ONDERWERPEN = [
 dict(id="niv7", par="7.1", t="Rijk, provincie, gemeente en waterschap", tip="Rijk: wetten en veiligheid. Provincie: wegen en natuurbeheer. Gemeente: vuilnis en paspoorten. Waterschap: het water en de dijken."),
 dict(id="kamer7", par="7.1", t="Regering, Tweede en Eerste Kamer", tip="Regering: de koning en de ministers. De ministers bedenken wetten. Tweede Kamer (150 leden) keurt goed en controleert. Eerste Kamer (75 leden) stemt als laatste."),
 dict(id="stuur7", par="7.1", t="Gedrag sturen: subsidie, accijns en de ACM", tip="Subsidie moedigt aan. Accijns ontmoedigt. De ACM gaat kartelvorming tegen."),
 dict(id="groep7", par="7.2", t="Sociale zekerheid: de drie groepen", tip="Volksverzekeringen (AOW, Anw) en werknemersverzekeringen (WW, Ziektewet) uit premies. Sociale voorzieningen (bijstand, kinderbijslag) uit belastinggeld."),
 dict(id="ww7", par="7.2", t="De WW berekenen", tip="Eerste twee maanden 75% van je brutoloon, daarna 70%. Elk gewerkt jaar geeft 1 maand WW.", rek=True),
 dict(id="vangnet7", par="7.2", t="Ziektewet, WIA, bijstand en de verzorgingsstaat", tip="Ziektewet: maximaal 2 jaar, daarna de WIA. Bijstand is het laatste vangnet. In een verzorgingsstaat regelt de overheid zorg, huisvesting en onderwijs."),
 dict(id="coll7", par="7.3", t="Collectieve goederen en de twee sectoren", tip="Collectieve sector: geen winstoogmerk, weinig marktwerking, meer baanzekerheid. Particuliere sector: winst, veel concurrentie, makkelijker ontslag."),
 dict(id="gem7", par="7.3", t="Inkomsten van de gemeente en privatisering", tip="Gemeente: ozb, leges, rioolheffing en geld van het Rijk. Privatisering: een taak gaat van de collectieve naar de particuliere sector."),
 dict(id="ink7", par="7.4", t="Inkomsten van het Rijk", tip="Directe belasting, indirecte belasting, premies en niet-belastinginkomsten (zoals gas)."),
 dict(id="schuld7", par="7.4", t="Begrotingstekort en staatsschuld", tip="Geeft de overheid meer uit dan er binnenkomt, dan is er een tekort. Dat moet ze lenen: de staatsschuld stijgt en de rentelasten ook."),
 dict(id="begin7", par="7.4", t="Draagkrachtbeginsel en profijtbeginsel", tip="Draagkracht: hoe hoger je inkomen, hoe meer belasting. Profijt: je betaalt als je ergens gebruik van maakt."),
]
NIV = ["Rijk", "Provincie", "Gemeente", "Waterschap"]
GROEP = ["Volksverzekering", "Werknemersverzekering", "Sociale voorziening"]
SEC = ["Collectieve sector", "Particuliere sector"]
BEL = ["Directe belasting", "Indirecte belasting"]
BEG = ["Draagkrachtbeginsel", "Profijtbeginsel"]


def niveaus(b):
    b.mc("niv7", 1, "Welke drie niveaus heeft de overheid?", "Het Rijk, de provincies en de gemeenten",
         ["Het Rijk, de banken en de gemeenten", "De ministers, de bedrijven en de gemeenten", "Het Rijk, de provincies en de bedrijven"],
         "De overheid bestaat uit het Rijk, de provincies en de gemeenten.")
    b.mc("niv7", 1, "Wat doet een waterschap?", "Het beheert het water",
         ["Het maakt nieuwe wetten", "Het geeft paspoorten uit", "Het haalt het vuilnis op"],
         "Een waterschap beschermt tegen overstromingen en zuivert afvalwater. Het controleert bijvoorbeeld de dijken.")
    b.indeel("niv7", 1, "Wie doet wat?", "Kies bij elke taak wie die taak heeft.", NIV, [
        ("Nieuwe wetten maken", 0), ("Paspoorten uitgeven", 2), ("Natuurbeheer", 1), ("Vuilnis ophalen", 2),
        ("De dijken controleren", 3), ("De veiligheid van het land garanderen", 0)],
        ["Rijk: het land besturen, wetten maken en de veiligheid garanderen. Provincie: wegen aanleggen en natuurbeheer.",
         "Gemeente: vuilnis ophalen en paspoorten uitgeven. Waterschap: het water beheren, bijvoorbeeld de dijken."])
    b.mc("niv7", 2, "In jouw wijk komt een nieuw bestemmingsplan. Wie maakt dat?", "De gemeente",
         ["De provincie", "Het Rijk", "Het waterschap"], "De gemeente bepaalt waar in de stad of het dorp wat gebouwd wordt.")
    b.mc("niv7", 2, "Wat is infrastructuur?", "Voorzieningen voor vervoer en communicatie",
         ["Gebouwen voor onderwijs en zorg", "Belastingen voor vervoer en communicatie", "Bedrijven die winst maken met vervoer"],
         "Infrastructuur zijn alle voorzieningen voor vervoer en communicatie: wegen, havens, vliegvelden en internet.")
    b.gf("niv7", 2, [("De provincie haalt het vuilnis op.", False), ("Een waterschap zuivert afvalwater.", True),
                     ("Ook internet hoort bij de infrastructuur.", True), ("De gemeente maakt de wetten van Nederland.", False)],
         ["Vuilnis ophalen doet de gemeente. Wetten maken doet het Rijk.", "Een waterschap beheert het water. Infrastructuur: wegen, havens, vliegvelden en internet."])
    b.uitleg("niv7", 3, "Drie niveaus, zes taken", "Noem de drie niveaus van de overheid. Geef bij elk niveau twee taken.", "Niveaus en taken",
             "Rijk: wetten maken en de veiligheid garanderen. Provincie: wegen aanleggen en natuurbeheer. Gemeente: vuilnis ophalen en paspoorten uitgeven.",
             ["Rijk met twee juiste taken", "provincie met twee juiste taken", "gemeente met twee juiste taken"])


def kamers(b):
    b.mc("kamer7", 1, "Wie vormen samen de regering?", "De koning en de ministers",
         ["De koning en de Eerste Kamer", "De ministers en de Tweede Kamer", "De Eerste en de Tweede Kamer"],
         "De regering is de koning en de ministers samen.")
    b.mc("kamer7", 1, "Hoeveel leden heeft de Tweede Kamer?", "150", ["75", "100", "225"],
         "De Tweede Kamer heeft 150 leden. De Eerste Kamer heeft er 75.")
    b.mc("kamer7", 2, "De minister van Onderwijs bedenkt een nieuwe wet over scholen. Wie moet het voorstel als eerste goedkeuren?",
         "De Tweede Kamer", ["De Eerste Kamer", "De gemeenteraad", "De Provinciale Staten"],
         "Eerst keurt de Tweede Kamer het wetsvoorstel goed. Daarna stemt de Eerste Kamer er nog over.")
    b.mc("kamer7", 2, "Wat doet de Eerste Kamer?", "Ze controleert de Tweede Kamer en stemt over wetten",
         ["Ze bedenkt nieuwe wetten en voert ze zelf uit", "Ze bestuurt de provincies en de gemeenten", "Ze kiest de koning en de ministers"],
         "De Eerste Kamer (75 leden) controleert de Tweede Kamer en stemt over de wetsvoorstellen. Het is de laatste controle op een wet.")
    b.gf("kamer7", 2, [("De ministers bedenken nieuwe wetten.", True), ("De Eerste Kamer heeft 150 leden.", False),
                       ("De Tweede Kamer controleert de ministers.", True), ("Het bestuur van de provincie heet de Tweede Kamer.", False)],
         ["De Eerste Kamer heeft 75 leden, de Tweede Kamer 150.", "Het bestuur van de provincie heet de Provinciale Staten."])
    b.uitleg("kamer7", 3, "Van idee tot wet", "Leg uit wie een nieuwe wet bedenkt en wie hem daarna goedkeuren. Zet ze in de goede volgorde.", "De weg van een wet",
             "De ministers bedenken de wet. Dan keurt de Tweede Kamer het wetsvoorstel goed. Als laatste stemt de Eerste Kamer erover.",
             ["de ministers bedenken de wet", "de Tweede Kamer keurt het voorstel goed", "daarna stemt de Eerste Kamer (laatste controle)"])


def sturen(b):
    b.mc("stuur7", 1, "Wat is subsidie?", "Geld van de overheid voor goede projecten",
         ["Extra belasting op producten zoals tabak", "Een boete voor bedrijven die te veel vragen", "Een lening van de bank aan de gemeente"],
         "Subsidie is geld van de overheid voor 'goede' projecten, zoals groene energie.")
    b.mc("stuur7", 1, "Op welk product heft de overheid accijns?", "Benzine", ["Brood", "Schoolboeken", "Melk"],
         "Accijns is extra belasting op producten die de overheid wil ontmoedigen, zoals alcohol, tabak en benzine.")
    b.mc("stuur7", 2, "Drie bedrijven spreken stiekem af dezelfde hoge prijs te vragen. Wie houdt daar toezicht op?", "De ACM",
         ["De SER", "Het CBS", "Het waterschap"], "De ACM (Autoriteit Consument en Markt) gaat kartelvorming tegen.")
    b.indeel("stuur7", 2, "Aanmoedigen of ontmoedigen?", "Wil de overheid dit aanmoedigen of ontmoedigen?", ["Aanmoedigen", "Ontmoedigen"], [
        ("Geld voor een project met groene energie", 0), ("Extra belasting op een pakje sigaretten", 1), ("Accijns op een fles wijn", 1),
        ("Subsidie op zonnepanelen", 0), ("Extra belasting op een liter benzine", 1)],
        ["Met subsidie moedigt de overheid gewenst gedrag aan.", "Met accijns ontmoedigt de overheid het kopen van alcohol, tabak en benzine."])
    b.uitleg("stuur7", 3, "Sturen met geld", "Leg uit hoe de overheid gedrag kan aanmoedigen en hoe ze het kan ontmoedigen. Geef bij allebei een voorbeeld.", "Aanmoedigen en ontmoedigen",
             "Aanmoedigen met subsidie: geld voor goede projecten, zoals groene energie. Ontmoedigen met accijns: extra belasting op bijvoorbeeld alcohol, tabak of benzine.",
             ["aanmoedigen met subsidie", "voorbeeld bij subsidie (zoals groene energie)", "ontmoedigen met accijns", "voorbeeld bij accijns (alcohol, tabak of benzine)"])


def groepen(b):
    b.mc("groep7", 1, "Wat is het sociaal minimum?", "Wat je minimaal nodig hebt om van te leven",
         ["Het laagste loon dat een bedrijf mag betalen", "Het bedrag dat je per maand moet sparen", "Het bedrag dat je aan belasting betaalt"],
         "Het sociaal minimum is het bedrag dat je in Nederland minimaal nodig hebt om van te leven. Het heet ook bestaansminimum.")
    b.mc("groep7", 1, "Uit welk geld wordt de bijstand betaald?", "Algemeen belastinggeld",
         ["Premies van werknemers", "Winst van bedrijven", "Leges van gemeenten"], "De bijstand is een sociale voorziening. Die wordt betaald uit het algemene belastinggeld.")
    b.indeel("groep7", 1, "Welke groep?", "Kies bij elke regeling de groep van de sociale zekerheid.", GROEP, [
        ("AOW", 0), ("WW", 1), ("Bijstand", 2), ("Anw", 0), ("Ziektewet", 1), ("Kinderbijslag", 2)],
        ["Volksverzekeringen: AOW en Anw. Werknemersverzekeringen: WW en Ziektewet.", "Sociale voorzieningen: bijstand en kinderbijslag."])
    b.mc("groep7", 2, "Wie betalen de premies voor de volksverzekeringen?", "Alle mensen met een inkomen",
         ["Alleen de werkgevers", "Alleen de gemeenten", "Alleen mensen met een uitkering"],
         "Volksverzekeringen zijn verzekeringen waar iedereen recht op heeft. Ze worden betaald door premies van alle mensen met een inkomen.")
    b.gf("groep7", 2, [("De AOW is een sociale voorziening.", False), ("Sociale verzekeringen worden betaald uit premies.", True),
                       ("De WW is een werknemersverzekering.", True), ("Kinderbijslag wordt betaald uit premies.", False)],
         ["De AOW is een volksverzekering. Sociale verzekeringen (volks- en werknemersverzekeringen) worden betaald uit premies.",
          "Kinderbijslag is een sociale voorziening: die wordt betaald uit het algemene belastinggeld."])
    b.uitleg("groep7", 3, "Twee manieren van betalen", "Op welke twee manieren wordt de sociale zekerheid betaald? Geef bij elke manier één regeling als voorbeeld.", "Premies en belasting",
             "Sociale verzekeringen worden betaald uit premies, bijvoorbeeld de AOW of de WW. Sociale voorzieningen worden betaald uit het algemene belastinggeld, bijvoorbeeld de bijstand of de kinderbijslag.",
             ["sociale verzekeringen uit premies", "voorbeeld: AOW, Anw, WW of Ziektewet", "sociale voorzieningen uit belastinggeld", "voorbeeld: bijstand of kinderbijslag"])


def ww(b):
    ps = personen(7201, 6)
    b.mc("ww7", 1, "Hoeveel procent van je brutoloon krijg je de eerste twee maanden in de WW?", "75%", ["70%", "50%", "100%"],
         "De eerste twee maanden krijg je 75% van je brutoloon. Daarna krijg je 70%.")
    b.mc("ww7", 1, "Bram neemt zelf ontslag. Krijgt hij WW?", "Nee, want het ontslag is zijn eigen keuze",
         ["Ja, want hij heeft daarvoor gewerkt", "Ja, maar alleen de eerste twee maanden", "Nee, want hij is jonger dan 18 jaar"],
         "Je krijgt WW alleen als je buiten je schuld ontslagen bent.")
    # rekenen: bedragen verzonnen, regels uit de les (75% twee maanden, daarna 70%, 1 maand per gewerkt jaar)
    for i, (p, loon, jaren, s) in enumerate([(ps[0], D(2400), 6, 1), (ps[1], D(3150), 9, 2), (ps[2], D("2875.50"), 12, 2)]):
        w75, w70 = rnd(D(75) / 100 * loon), rnd(D(70) / 100 * loon)
        tekst = ("%s heeft %d jaar gewerkt en verdiende %s bruto per maand. %s wordt buiten %s schuld ontslagen. "
                 "De eerste twee maanden is de WW 75%% van het brutoloon, daarna 70%%.") % (p.n, jaren, eu(loon), p.Hij, p.zijn)
        delen = [deel("a", "Bereken de WW-uitkering van %s in de eerste maand." % p.n,
                      [num(w75, "Uitkering in maand 1")],
                      "(75 : 100) × %s = %s" % (eu(loon), eu(w75))),
                 deel("b", "Bereken de WW-uitkering van %s in de vierde maand." % p.n, [num(w70, "Uitkering in maand 4")],
                      "(70 : 100) × %s = %s" % (eu(loon), eu(w70))),
                 deel("c", "Hoeveel maanden heeft %s recht op WW?" % p.n, [num(jaren, "Aantal maanden", "", tol=0.1)],
                      "Elk gewerkt jaar geeft 1 maand WW: %d jaar is %d maanden." % (jaren, jaren))]
        b.reken("ww7", s, "Ontslagen", delen, tekst=tekst)
    # 3 sterren: twee stappen, alles samen
    p, loon, jaren = ps[3], D(2640), 5
    w75, w70 = rnd(D(75) / 100 * loon), rnd(D(70) / 100 * loon)
    tot = w75 * 2 + w70 * (jaren - 2)
    b.reken("ww7", 3, "Hoeveel WW in totaal?", [
        deel("a", "Bereken hoeveel WW %s in totaal krijgt, voor alle maanden samen." % p.n, [num(tot, "Uitkering in totaal")],
             ["%d jaar gewerkt: %d maanden WW." % (jaren, jaren),
              "Maand 1 en 2: (75 : 100) × %s = %s per maand, samen %s." % (eu(loon), eu(w75), eu(w75 * 2)),
              "Maand 3 tot en met %d: (70 : 100) × %s = %s per maand, %d maanden is %s." % (jaren, eu(loon), eu(w70), jaren - 2, eu(w70 * (jaren - 2))),
              "Totaal: %s + %s = %s" % (eu(w75 * 2), eu(w70 * (jaren - 2)), eu(tot))])],
        tekst=("%s heeft %d jaar gewerkt en verdiende %s bruto per maand. %s wordt buiten %s schuld ontslagen en vindt geen nieuw werk. "
               "De eerste twee maanden is de WW 75%% van het brutoloon, daarna 70%%. Elk gewerkt jaar geeft 1 maand WW.") % (p.n, jaren, eu(loon), p.Hij, p.zijn))
    p = ps[4]
    b.uitleg("ww7", 3, "En na de WW?", "Na de laatste maand WW heeft %s nog geen werk. Welke uitkering kan %s dan krijgen, en waaruit wordt die betaald?" % (p.n, p.hij),
             "Na de WW", "De bijstand, het laatste vangnet. Die wordt betaald uit het algemene belastinggeld.",
             ["de bijstand", "betaald uit het algemene belastinggeld"])


def vangnet(b):
    b.mc("vangnet7", 1, "Hoe lang krijg je maximaal een uitkering uit de Ziektewet?", "2 jaar", ["2 maanden", "6 maanden", "5 jaar"],
         "De Ziektewet duurt maximaal 2 jaar. Daarna volgt de WIA.")
    b.mc("vangnet7", 1, "Wat regelt de overheid in een verzorgingsstaat voor iedereen?", "Zorg, huisvesting en onderwijs",
         ["Werk, vakanties en vervoer", "Kleding, eten en internet", "Sport, muziek en uitjes"],
         "In een verzorgingsstaat regelt de overheid zorg, huisvesting en onderwijs voor iedereen.")
    b.mc("vangnet7", 2, "Esra is twee jaar ziek geweest en kan nog niet werken. Welke regeling volgt na de Ziektewet?", "WIA",
         ["WW", "AOW", "Anw"], "De Ziektewet duurt maximaal 2 jaar. Daarna volgt de WIA.")
    b.gf("vangnet7", 2, [("De bijstand is het laatste vangnet.", True), ("Na de Ziektewet volgt de WW.", False),
                         ("Nederland is een verzorgingsstaat.", True), ("Wie op staande voet ontslagen is, krijgt WW.", False)],
         ["Na twee jaar Ziektewet volgt de WIA. WW krijg je alleen als je buiten je schuld ontslagen bent.",
          "De bijstand is er voor wie geen recht (meer) heeft op een sociale verzekering."])
    b.uitleg("vangnet7", 3, "Ziektewet of WIA?", "Leg uit wat het verschil is tussen de Ziektewet en de WIA.", "Ziektewet en WIA",
             "De Ziektewet is een uitkering als je ziek bent, maximaal 2 jaar. Daarna volgt de WIA, voor wie blijvend minder of niet kan werken.",
             ["Ziektewet: uitkering bij ziekte, maximaal 2 jaar", "WIA: daarna, als je blijvend minder of niet kunt werken"])


def collectief(b):
    b.mc("coll7", 1, "Wat zijn collectieve goederen?", "Voorzieningen die de overheid regelt",
         ["Producten die je alleen in een winkel koopt", "Spullen die bedrijven samen maken", "Goederen die je van de bank leent"],
         "Collectieve goederen zijn voorzieningen die de overheid regelt, zoals dijken, straatverlichting en wegen.")
    b.indeel("coll7", 1, "Welke sector?", "Kies bij elk kenmerk de juiste sector.", SEC, [
        ("Geen winstoogmerk", 0), ("Veel concurrentie", 1), ("Veel baanzekerheid", 0), ("Ontslag is makkelijker", 1), ("Weinig marktwerking", 0)],
        ["Collectieve sector: geen winstoogmerk, weinig marktwerking en meer baanzekerheid.", "Particuliere sector: bedrijven willen winst maken, er is veel concurrentie en ontslag is makkelijker."])
    b.mc("coll7", 2, "Waarom is er in de collectieve sector weinig marktwerking?", "Er is weinig concurrentie",
         ["Er is te veel winst", "Er zijn te veel bedrijven", "Er werken geen ambtenaren"],
         "In de collectieve sector regelt de overheid de taken en is er geen winstoogmerk. Daarom is er weinig concurrentie.")
    b.mc("coll7", 2, "Waarom zorgt de overheid voor de rechtspraak?", "Om de kwaliteit te bewaken",
         ["Om er winst op te maken", "Om de concurrentie te vergroten", "Om de belasting te verlagen"],
         "De overheid zorgt voor collectieve goederen om de kosten te delen, om de kwaliteit te bewaken (rechtspraak) en om iets betaalbaar te houden.")
    b.uitleg("coll7", 3, "Waarom regelt de overheid dit?", "Noem drie redenen waarom de overheid voor collectieve goederen zorgt. Geef bij elke reden een voorbeeld.", "Drie redenen",
             "Om de kosten te delen, zoals bij dijken, straatverlichting en wegen. Om de kwaliteit te bewaken, zoals bij de rechtspraak. Om iets betaalbaar te houden, zoals onderwijs en zorg.",
             ["kosten delen, met voorbeeld", "kwaliteit bewaken, met voorbeeld", "betaalbaar houden, met voorbeeld"])


def gemeente(b):
    b.mc("gem7", 1, "Wat zijn leges?", "Wat je de gemeente betaalt voor een document",
         ["Belasting van de gemeente op een eigen huis", "Geld dat de gemeente van het Rijk krijgt", "Extra belasting op alcohol en tabak"],
         "Leges betaal je de gemeente voor een document of dienst, zoals een paspoort.")
    b.mc("gem7", 1, "Een gemeente verkoopt haar sporthal aan een bedrijf. Hoe heet dat?", "Privatisering",
         ["Subsidie", "Kartelvorming", "Marktwerking"], "Bij privatisering gaat een taak van de collectieve naar de particuliere sector.")
    b.mc("gem7", 2, "Wie betaalt onroerendezaakbelasting (ozb)?", "Iemand met een eigen koopwoning",
         ["Iemand die een woning huurt", "Iemand die een paspoort aanvraagt", "Iemand die een auto koopt"],
         "Ozb is belasting van de gemeente op een eigen woning. Alleen voor koopwoningen.")
    b.gf("gem7", 2, [("De gemeente krijgt ook geld van het Rijk.", True), ("Ozb betaal je ook als je een woning huurt.", False),
                     ("Rioolheffing is een inkomen van de gemeente.", True), ("Bij privatisering gaat een taak naar de overheid.", False)],
         ["Inkomsten van de gemeente: ozb (alleen bij koopwoningen), leges, rioolheffing en geld van het Rijk.",
          "Bij privatisering gaat een taak van de collectieve naar de particuliere sector."])
    b.uitleg("gem7", 3, "Waar haalt de gemeente haar geld vandaan?", "Noem drie inkomsten van de gemeente en leg bij één ervan uit wie die betaalt.", "Inkomsten van de gemeente",
             "Ozb, leges en rioolheffing; ook krijgt de gemeente geld van het Rijk. Ozb betaal je als je een eigen koopwoning hebt. Leges betaal je voor een document, zoals een paspoort.",
             ["drie juiste inkomsten (ozb, leges, rioolheffing of geld van het Rijk)", "bij één ervan juist uitgelegd wie betaalt"])


def inkomsten(b):
    b.mc("ink7", 1, "Je koopt een paar sneakers. Welke belasting betaal je via de winkel?", "Btw", ["Loonbelasting", "Ozb", "Leges"],
         "Btw is een indirecte belasting: het bedrijf brengt haar naar de overheid.")
    b.mc("ink7", 1, "Wat is de begroting van het Rijk?", "Het plan met de inkomsten en uitgaven",
         ["De lijst met alle nieuwe wetten van een jaar", "Het geld dat de gemeenten moeten betalen", "De schuld van de overheid bij de bank"],
         "De begroting is het plan van Nederland: de inkomsten en uitgaven van het Rijk.")
    b.indeel("ink7", 2, "Direct of indirect?", "Is dit een directe of een indirecte belasting?", BEL, [
        ("Loonbelasting", 0), ("Btw op een fiets", 1), ("Accijns op benzine", 1), ("Inkomstenbelasting", 0), ("Accijns op tabak", 1)],
        ["Directe belasting gaat rechtstreeks naar de overheid, zoals loonbelasting.", "Indirecte belasting betaal je als je iets koopt; het bedrijf brengt haar naar de overheid, zoals btw en accijns."])
    b.mc("ink7", 2, "Wat zijn de twee grootste uitgaven van de overheid?", "Zorg en sociale zekerheid",
         ["Straatverlichting en parken", "Leger en politie", "Subsidies en leges"], "Zorg en sociale zekerheid zijn de grootste uitgaven.")
    b.uitleg("ink7", 3, "Vier soorten inkomsten", "Noem de vier soorten inkomsten van het Rijk. Geef bij de niet-belastinginkomsten een voorbeeld.", "Inkomsten van het Rijk",
             "Directe belasting, indirecte belasting, premies en niet-belastinginkomsten, zoals de opbrengst van gas of winst uit bedrijven.",
             ["directe en indirecte belasting", "premies", "niet-belastinginkomsten met een voorbeeld (gas of winst uit bedrijven)"])


def schuld(b):
    b.mc("schuld7", 1, "Wanneer is er een begrotingstekort?", "De overheid geeft meer uit dan er binnenkomt",
         ["De overheid ontvangt meer dan ze uitgeeft", "De gemeenten krijgen te weinig van het Rijk", "De burgers betalen te weinig premie"],
         "Er is een begrotingstekort als de overheid meer uitgeeft dan er binnenkomt.")
    b.mc("schuld7", 2, "Wat gebeurt er met de staatsschuld bij een begrotingstekort?", "Die stijgt",
         ["Die daalt", "Die blijft gelijk", "Die verdwijnt"], "De overheid moet het tekort lenen. Daardoor loopt de staatsschuld op.")
    b.mc("schuld7", 2, "De overheid lost een deel van de staatsschuld af. Wat betekent dat voor de uitgaven?", "Minder rentelasten",
         ["Meer rentelasten", "Meer uitkeringen", "Minder subsidies"], "Over een kleinere schuld betaal je minder rente.")
    b.gf("schuld7", 2, [("De overheid betaalt rente over de staatsschuld.", True), ("Bij een tekort daalt de staatsschuld.", False),
                        ("Een tekort moet de overheid lenen.", True)],
         ["Bij een begrotingstekort moet de overheid lenen. De staatsschuld stijgt.", "Over de staatsschuld betaalt de overheid rente: de rentelasten."])
    b.uitleg("schuld7", 3, "Waarom een tekort duur is", "Leg uit waarom een begrotingstekort de overheid later extra geld kost.", "Tekort, schuld en rente",
             "Bij een tekort moet de overheid geld lenen. Dan stijgt de staatsschuld. Over die schuld betaalt de overheid rente: extra kosten.",
             ["de overheid moet het tekort lenen / de staatsschuld stijgt", "over de schuld betaalt de overheid rente (rentelasten)"])


def beginselen(b):
    b.mc("begin7", 1, "Wat is het draagkrachtbeginsel?", "Hoe hoger je inkomen, hoe meer belasting",
         ["Je betaalt als je ergens gebruik van maakt", "Iedereen betaalt precies hetzelfde bedrag", "Alleen bedrijven betalen belasting"],
         "Bij het draagkrachtbeginsel betaal je meer belasting als je inkomen hoger is.")
    b.mc("begin7", 1, "Wat is het profijtbeginsel?", "Je betaalt als je ergens gebruik van maakt",
         ["Hoe hoger je inkomen, hoe meer belasting", "Je krijgt geld terug als je weinig verdient", "Bedrijven betalen voor hun winst"],
         "Bij het profijtbeginsel betaal je als je ergens gebruik van maakt.")
    b.indeel("begin7", 2, "Welk beginsel?", "Welk beginsel past bij deze situatie?", BEG, [
        ("Wie meer verdient, betaalt meer loonbelasting", 0), ("Accijns op benzine, want je gebruikt de wegen", 1),
        ("Leges voor een nieuw paspoort", 1), ("Een hoger inkomen geeft meer inkomstenbelasting", 0), ("Rioolheffing voor wie het riool gebruikt", 1)],
        ["Draagkrachtbeginsel: hoe hoger je inkomen, hoe meer belasting.", "Profijtbeginsel: je betaalt omdat je ergens gebruik van maakt."])
    b.uitleg("begin7", 3, "Twee beginselen", "Leg het verschil uit tussen het draagkrachtbeginsel en het profijtbeginsel. Geef bij allebei een voorbeeld.", "Draagkracht en profijt",
             "Draagkrachtbeginsel: hoe hoger je inkomen, hoe meer belasting, bijvoorbeeld de loonbelasting. Profijtbeginsel: je betaalt als je ergens gebruik van maakt, bijvoorbeeld de accijns op benzine omdat je de wegen gebruikt.",
             ["draagkracht: meer inkomen, meer belasting", "voorbeeld bij draagkracht", "profijt: betalen voor wat je gebruikt", "voorbeeld bij profijt"])


b = Bank("j3h7", "7", "De overheid voor ons allemaal", PARS, ONDERWERPEN)
for f in (niveaus, kamers, sturen, groepen, ww, vangnet, collectief, gemeente, inkomsten, schuld, beginselen):
    f(b)
nabewerken(b)
b.schrijf(os.path.join(HIER, "..", "vragenbank.json"), sterren=os.path.join(HIER, "sterren.json"))  # 15 dec 2026: ook de oefentoetsen van 1, 2 en 3 sterren
