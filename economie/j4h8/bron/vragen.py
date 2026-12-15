# Vragenbank hoofdstuk 8 "Welvaart wereldwijd" (4 mavo; ook SE 3.22 van 3 mavo) voor de toets op maat en de oefentoetsen van 1, 2 en 3 sterren.
# Draai: python3 -I economie/j4h8/bron/vragen.py, daarna bron/toetsen.py en bouw-toets.py j4h8.
# Inhoud: de begrippen, leerdoelen, quizvragen en rekensoorten van de leeromgeving (lesapp.json, reken.js). Nieuw geschreven, andere situaties dan oefentoets A.
# De onderwerpen beginnen met "w": SE 3.22 legt deze bank naast die van 3 mavo H8 en 4 mavo H7.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, "..", ".."))
from bankhulp import *

PARS = [dict(id="8.1", t="Verschillen in welvaart"), dict(id="8.2", t="Wat is een ontwikkelingsland?"), dict(id="8.3", t="Hoe boekt een land vooruitgang?"), dict(id="8.4", t="Hoe dragen we ons steentje bij?")]
ONDERWERPEN = [
 dict(id="wwelvaart", par="8.1", t="Welvaart en wat meetelt", tip="Welvaart: in veel behoeften kunnen voorzien. Behalve het inkomen per hoofd tellen ook de prijzen (koopkracht), informele productie en collectieve voorzieningen mee."),
 dict(id="whoofd", par="8.1", t="Rekenen met het inkomen per hoofd", tip="Inkomen per hoofd = nationaal inkomen : aantal inwoners. Let op: miljard = 1.000.000.000 en miljoen = 1.000.000."),
 dict(id="wverdeling", par="8.1", t="Inkomensverdeling en de Lorenzcurve", tip="In ontwikkelingslanden verdient een kleine groep vaak een groot deel. Groep = cumulatief % − vorig cumulatief %. Hoe boller de Lorenzcurve, hoe ongelijker."),
 dict(id="wcirkel", par="8.1", t="De vicieuze cirkel van armoede", tip="De oorzaak van het ene probleem is een gevolg van een ander probleem. Hulp van buitenaf kan de cirkel doorbreken."),
 dict(id="wkenmerk", par="8.2", t="Kenmerken van ontwikkelingslanden", tip="Laag inkomen per inwoner, ongelijke verdeling, werkloosheid, ondervoeding, analfabetisme, snelle bevolkingsgroei."),
 dict(id="wmono", par="8.2", t="Monocultuur en toegevoegde waarde", tip="Eenzijdige economische structuur: vooral landbouw. Monocultuur: afhankelijk van één of enkele exportproducten. Landbouwproducten hebben weinig toegevoegde waarde."),
 dict(id="woorzaak", par="8.2", t="Oorzaken van onderontwikkeling", tip="Hoge schulden en rentelasten, slechte infrastructuur, corruptie, protectie door rijke landen, snelle bevolkingsgroei."),
 dict(id="wruilvoet", par="8.2", t="De ruilvoet", tip="Ruilvoet: verhouding tussen exportprijzen en importprijzen. Slechter: je moet meer exporteren om dezelfde import te betalen. Procentuele verandering = (nieuw − oud) : oud × 100."),
 dict(id="wnood", par="8.3", t="Noodhulp, structurele hulp en gebonden hulp", tip="Noodhulp: snel na een ramp. Structurele hulp: het land wordt economisch zelfstandiger. Gebonden hulp: besteden in het gevende land. Ongebonden: zelf bepalen."),
 dict(id="wlenen", par="8.3", t="Wereldbank, IMF en microkrediet", tip="Bij de Wereldbank en het IMF lenen ontwikkelingslanden tegen gunstige voorwaarden. Microkrediet: een kleine lening voor kleine ondernemers."),
 dict(id="wgrond", par="8.3", t="Grondstoffenovereenkomst en buffervoorraad", tip="Afspraak om de prijs van een grondstof stabiel te houden. Overschot: opslaan in de buffervoorraad. Tekort: uit de voorraad verkopen."),
 dict(id="worg", par="8.4", t="De VN, goede doelen en de norm van 0,7%", tip="Landen spraken af ten minste 0,7% van het nationaal inkomen aan ontwikkelingssamenwerking te besteden. Bedrag = (percentage : 100) × nationaal inkomen."),
 dict(id="whandel", par="8.4", t="Hulp en handel, lagelonenlanden en mvo", tip="Subsidie voor bedrijven die in ontwikkelingslanden investeren. Bedrijven gaan naar lagelonenlanden voor lage kosten. Mvo: letten op arbeidsomstandigheden en milieu."),
 dict(id="wfair", par="8.4", t="Fairtrade en jouw koopgedrag", tip="Fairtradeprijs = minimumprijs + fairtradepremie. Boeren werken samen in een coöperatie."),
]


def vul(b):
    quiz(b, "j4h8", ["wwelvaart", "wwelvaart", "wwelvaart:2", "wwelvaart", "wwelvaart:2", "wwelvaart:2", "wverdeling", "wverdeling:2", "wverdeling", "wcirkel", "wcirkel", "wcirkel:2",
                     "wkenmerk", "wkenmerk", "wmono", "wmono", "wmono:2", "wkenmerk:2", "woorzaak", "woorzaak:2", "woorzaak", "woorzaak", "wruilvoet", "wruilvoet:2", "wruilvoet",
                     "wnood", "wnood", "wnood:2", "wnood", "wnood:2", "wnood", "wlenen", "wlenen", "wlenen", "wlenen:2", "wgrond", "wgrond:2", "wgrond:2",
                     "worg", "worg", "worg", "whandel:2", "whandel", "whandel:2", "whandel", "wfair", "wfair", "wfair:2", "wfair:2"])
    p81(b)
    p82(b)
    p83(b)
    p84(b)


def p81(b):
    b.gf("wwelvaart", 1, [("Het inkomen per hoofd is het gemiddelde inkomen per inwoner.", True), ("Zwart werk telt mee in het nationaal inkomen.", False),
                          ("Onderwijs en gezondheidszorg tellen mee voor de welvaart.", True), ("Met hetzelfde loon koop je in elk land evenveel.", False)],
         ["Zwart werk is informele productie: die wordt niet geregistreerd.", "Met hetzelfde loon koop je in een goedkoop land meer."])
    b.uitleg("wwelvaart", 3, "Hetzelfde inkomen per hoofd", "Land D en land E hebben hetzelfde inkomen per hoofd. Toch is de welvaart in land D hoger. Geef twee mogelijke verklaringen.", "Twee verklaringen",
             "Bijvoorbeeld: in land D zijn de prijzen lager, dus je kunt meer kopen (koopkracht). In land D is er meer informele productie die niet wordt geregistreerd. Land D heeft betere collectieve voorzieningen zoals onderwijs en zorg. In land D is het inkomen eerlijker verdeeld.",
             ["eerste juiste verklaring (koopkracht, informele productie, collectieve voorzieningen of verdeling)", "tweede juiste verklaring"])

    reken(b, "whoofd", 1, "Inkomen per hoofd", "Het nationaal inkomen van een land is 360 miljard euro. Er wonen 18 miljoen mensen.",
          [("Bereken het inkomen per hoofd van de bevolking.", D(20000), "Inkomen per hoofd", "€", "nationaal inkomen : aantal inwoners = 360.000.000.000 : 18.000.000 = €20.000")])
    reken(b, "whoofd", 2, "Twee landen", "Land P heeft een nationaal inkomen van 84 miljard euro en 35 miljoen inwoners. Land Q heeft een nationaal inkomen van 612 miljard euro en 12 miljoen inwoners.",
          [("Bereken het inkomen per hoofd van land P.", D(2400), "Inkomen per hoofd P", "€", "84.000.000.000 : 35.000.000 = €2.400"),
           ("Bereken het inkomen per hoofd van land Q.", D(51000), "Inkomen per hoofd Q", "€", "612.000.000.000 : 12.000.000 = €51.000"),
           ("Hoeveel keer zo hoog is het inkomen per hoofd in land Q? Rond af op 1 decimaal.", D("21.3"), "Keer zo hoog", "keer", "51.000 : 2.400 = 21,25, afgerond 21,3 keer")])
    reken(b, "whoofd", 3, "Groei per inwoner", "Vorig jaar had een land een nationaal inkomen van 48 miljard euro en 16 miljoen inwoners. Dit jaar is het nationaal inkomen 51,15 miljard euro en zijn er 16,5 miljoen inwoners.",
          [("Bereken het inkomen per hoofd van vorig jaar.", D(3000), "Vorig jaar", "€", "48.000.000.000 : 16.000.000 = €3.000"),
           ("Bereken het inkomen per hoofd van dit jaar.", D(3100), "Dit jaar", "€", "51.150.000.000 : 16.500.000 = €3.100"),
           ("Bereken met hoeveel procent het inkomen per hoofd is gestegen. Rond af op 1 decimaal.", D("3.3"), "Stijging", "%", "(nieuw − oud) : oud × 100 = (3.100 − 3.000) : 3.000 × 100 = 3,3%")])
    b.uitleg("whoofd", 3, "Gemiddeld rijker", "Het inkomen per hoofd van een land stijgt. Leg uit waarom dat niet betekent dat iedereen in dat land rijker wordt.", "Uitleg",
             "Het inkomen per hoofd is een gemiddelde. Als de stijging vooral bij een kleine rijke groep terechtkomt, merken de armen er weinig van. Je ziet de inkomensverdeling niet.",
             ["het is een gemiddelde", "de stijging kan bij een kleine (rijke) groep terechtkomen: je ziet de verdeling niet"])

    b.gf("wverdeling", 1, [("Hoe boller de Lorenzcurve, hoe ongelijker de verdeling.", True), ("In ontwikkelingslanden is het inkomen meestal heel gelijk verdeeld.", False),
                           ("Een Lorenzcurve laat zien hoe de inkomens verdeeld zijn.", True), ("Bij een gelijke verdeling verdient de armste 20% ook 20% van het inkomen.", True)],
         ["In ontwikkelingslanden verdient een kleine groep vaak een groot deel van het inkomen."])
    reken(b, "wverdeling", 2, "Wie verdient wat?", "In een land is het inkomen zo verdeeld (opgeteld van arm naar rijk): de armste 20% verdient 4%, de armste 40% samen 11%, de armste 60% samen 22% en de armste 80% samen 41% van het inkomen.",
          [("Hoeveel procent van het inkomen verdient de rijkste 20%?", D(59), "Rijkste 20%", "%", "100% − 41% = 59%"),
           ("Hoeveel procent van het inkomen verdient de groep tussen 60% en 80%?", D(19), "Groep 60-80%", "%", "cumulatief % − vorig cumulatief % = 41% − 22% = 19%")])
    reken(b, "wverdeling", 3, "Twee landen vergeleken", "In land R verdient de armste 40% samen 24% van het inkomen. In land S verdient de armste 40% samen 9% van het inkomen. In beide landen verdient de armste 20% 5%.",
          [("Hoeveel procent verdient de groep tussen 20% en 40% in land R?", D(19), "Land R", "%", "24% − 5% = 19%"),
           ("Hoeveel procent verdient de groep tussen 20% en 40% in land S?", D(4), "Land S", "%", "9% − 5% = 4%")])
    b.uitleg("wverdeling", 3, "De bolle curve", "Leg uit in welk land, R of S, de Lorenzcurve het boldst is. Leg ook uit wat dat zegt.", "Uitleg",
             "In land S: daar verdient de armste 40% maar 9% van het inkomen, veel minder dan in land R. De curve van S is dus boller. Dat betekent dat het inkomen in S ongelijker verdeeld is.",
             ["land S, want de armste 40% verdient daar veel minder (9% tegen 24%)", "boller betekent: ongelijkere inkomensverdeling"],
             tekst="In land R verdient de armste 40% samen 24% van het inkomen. In land S verdient de armste 40% samen 9%.")

    b.mc("wcirkel", 2, "Arme ouders kunnen het schoolgeld niet betalen. Wat volgt daaruit in de vicieuze cirkel?", "De kinderen vinden later slecht betaald werk",
         ["De kinderen worden later vanzelf rijk", "De ouders krijgen daardoor een veel hoger loon", "Het land krijgt een betere ruilvoet"],
         "Weinig onderwijs leidt tot slecht betaald werk, en dus weer tot armoede.")
    b.uitleg("wcirkel", 3, "Rond en rond", "Leg met een voorbeeld uit hoe een vicieuze cirkel van armoede werkt. Gebruik minstens drie stappen.", "Voorbeeld",
             "Bijvoorbeeld: een gezin heeft weinig inkomen, dus de kinderen gaan niet naar school. Zonder onderwijs vinden ze alleen slecht betaald werk. Daardoor hebben ze later zelf weer weinig inkomen. Zo begint de cirkel opnieuw.",
             ["een juiste eerste stap (bijv. weinig inkomen, dus geen onderwijs of slechte voeding)", "een juist gevolg dat weer een oorzaak is", "de cirkel sluit: het eindigt weer bij armoede"])
    b.mc("wcirkel", 1, "Wat kan een vicieuze cirkel van armoede doorbreken?", "Hulp van buitenaf", ["Een snellere bevolkingsgroei", "Meer monocultuur", "Een slechtere ruilvoet"],
         "Hulp van buitenaf, zoals geld voor onderwijs, kan één van de problemen aanpakken.")
    b.mc("wcirkel", 1, "Waardoor blijft een arm land vaak arm?", "Door een vicieuze cirkel", ["Door te veel goed onderwijs", "Door een te hoge exportquote", "Door een heel sterke munt"],
         "Het ene probleem veroorzaakt het andere, en zo blijft het land arm.")
    b.mc("wcirkel", 2, "Kinderen zijn ondervoed en worden vaak ziek. Wat is het gevolg in de vicieuze cirkel?", "Ze leren en werken minder", ["Ze verdienen later meer geld", "Ze krijgen een betere ruilvoet", "Ze gaan vaker naar school"],
         "Wie ziek is, leert en werkt minder. Dat geeft later weer een laag inkomen.")
    b.mc("wcirkel", 2, "Wat doorbreekt de cirkel het best op de lange termijn?", "Geld voor scholen", ["Meer monocultuur", "Hogere schulden", "Een slechtere ruilvoet"],
         "Met onderwijs vinden kinderen later beter betaald werk.")


def p82(b):
    keuzes(b, "wkenmerk", 2, "Arm of rijk land?", "Past het kenmerk bij een ontwikkelingsland of bij een rijk land?", ["Ontwikkelingsland", "Rijk land"], [
        ("Veel mensen kunnen niet lezen en schrijven.", 0), ("Een hoog inkomen per inwoner.", 1), ("De bevolking groeit heel snel.", 0),
        ("Veel kinderen zijn ondervoed.", 0), ("Bijna iedereen gaat naar school.", 1)],
        ["Kenmerken van ontwikkelingslanden: laag inkomen, analfabetisme, ondervoeding, werkloosheid, snelle bevolkingsgroei."])
    b.uitleg("wkenmerk", 3, "Kenmerken", "Noem drie kenmerken van een ontwikkelingsland.", "Drie kenmerken",
             "Bijvoorbeeld: een laag inkomen per inwoner, een ongelijke inkomensverdeling, veel werkloosheid, ondervoeding, analfabetisme, een snelle bevolkingsgroei, een eenzijdige economische structuur.",
             ["eerste juiste kenmerk", "tweede juiste kenmerk", "derde juiste kenmerk"])

    b.mc("wmono", 1, "Welk land heeft een monocultuur?", "Een land dat bijna alleen koffie exporteert", ["Een land dat honderden producten exporteert", "Een land dat zelf geen koffie drinkt", "Een land met heel veel fabrieken"],
         "Monocultuur: afhankelijk van één of enkele exportproducten.")
    b.uitleg("wmono", 3, "Alles op koffie", "Land K verdient bijna al zijn exportinkomsten met koffie. Leg uit waarom dat riskant is.", "Uitleg",
             "Het land is afhankelijk van één product. Daalt de wereldprijs van koffie of mislukt de oogst, dan dalen de exportinkomsten van het hele land sterk.",
             ["afhankelijk van één product", "bij een lage koffieprijs of mislukte oogst dalen de exportinkomsten sterk"])
    b.uitleg("wmono", 3, "Bonen of chocolade", "Een land exporteert cacaobonen. Leg uit waarom het meer zou verdienen als het zelf chocolade maakt.", "Uitleg",
             "Bij het maken van chocolade wordt veel waarde toegevoegd. Cacaobonen zijn een landbouwproduct met weinig toegevoegde waarde. Chocolade levert dus veel meer op dan de bonen.",
             ["bij chocolade wordt meer waarde toegevoegd", "landbouwproducten (bonen) leveren weinig op"])

    b.mc("woorzaak", 1, "Wat zijn rentelasten?", "De rente die een land over schulden betaalt", ["De rente die een land krijgt op zijn spaargeld", "De prijs van alle import en export samen", "De belasting op ingevoerde producten"],
         "Hoge schulden geven hoge rentelasten.")
    b.mc("woorzaak", 1, "Wat is corruptie?", "Machtsmisbruik door bestuurders", ["Een te hoge rente op leningen", "Een slechte oogst door droogte", "Een lage prijs voor grondstoffen"],
         "Bij corruptie gebruiken bestuurders hun macht voor zichzelf.")
    b.mc("woorzaak", 2, "Wat is een gevolg van een snelle bevolkingsgroei?", "Minder welvaart per persoon", ["Een betere ruilvoet voor het land", "Lagere rentelasten op schulden", "Meer toegevoegde waarde"],
         "De welvaart moet met meer mensen worden gedeeld.")
    b.mc("woorzaak", 2, "Waarom maakt protectie door rijke landen het arme landen moeilijk?", "Ze kunnen minder exporteren", ["Ze krijgen meer microkredieten", "Ze moeten meer importeren", "Hun ruilvoet wordt vanzelf beter"],
         "Door invoerrechten en quota kunnen arme landen minder verkopen aan rijke landen.")
    b.mc("woorzaak", 3, "Een land heeft slechte wegen. Wat is een gevolg voor de boeren?", "Ze krijgen hun oogst moeilijk naar de markt", ["Ze krijgen een hogere prijs voor hun oogst", "Ze hoeven geen rente meer te betalen", "Ze kunnen veel meer exporteren naar rijke landen"],
         "Slechte infrastructuur maakt vervoer en handel moeilijk.")
    b.uitleg("woorzaak", 3, "Geld voor rente", "Een ontwikkelingsland heeft hoge schulden. Leg uit waarom dat de ontwikkeling van het land tegenhoudt.", "Uitleg",
             "Het land moet veel rente betalen over zijn schulden. Dat geld kan het niet gebruiken voor onderwijs, zorg of infrastructuur. Zo blijft het land arm.",
             ["hoge schulden geven hoge rentelasten", "dat geld gaat niet naar onderwijs, zorg of infrastructuur"])
    b.uitleg("woorzaak", 3, "Corruptie", "Leg uit waarom corruptie een oorzaak is van onderontwikkeling.", "Uitleg",
             "Bij corruptie gebruiken bestuurders hun macht voor zichzelf. Het geld en de welvaart komen dan niet bij de armen terecht.",
             ["bestuurders gebruiken hun macht (en het geld) voor zichzelf", "de welvaart komt niet bij de armen terecht"])

    b.mc("wruilvoet", 1, "Wanneer wordt de ruilvoet van een land beter?", "Als de exportprijzen stijgen", ["Als de importprijzen hard stijgen", "Als de exportprijzen dalen", "Als het land minder exporteert"],
         "Hogere exportprijzen: je hoeft minder te exporteren voor dezelfde import.")
    b.mc("wruilvoet", 3, "De ruilvoet van een land wordt slechter. Wat betekent dat?", "Meer export nodig voor dezelfde import", ["Minder export nodig voor dezelfde import", "De import wordt voor het land goedkoper", "Het land hoeft minder rente te gaan betalen"],
         "Bij een slechtere ruilvoet moet een land meer exporteren om dezelfde import te betalen.")
    reken(b, "wruilvoet", 2, "De koffieprijs daalt", "De wereldprijs van koffie daalt van €3.400 naar €2.890 per ton.",
          [("Bereken met hoeveel procent de koffieprijs is gedaald. Rond af op 1 decimaal. Typ een min-teken.", D(-15), "Verandering", "%", "(nieuw − oud) : oud × 100 = (2.890 − 3.400) : 3.400 × 100 = −15,0%")])
    reken(b, "wruilvoet", 3, "Hoeveel cacao voor een tractor?", "Een land exporteert cacao en importeert tractoren. Vorig jaar kostte cacao €2.800 per ton en een tractor €40.000. Dit jaar kost cacao €2.380 per ton en een tractor €42.000.",
          [("Hoeveel ton cacao moest het land vorig jaar exporteren om één tractor te betalen? Rond af op 1 decimaal.", D("14.3"), "Vorig jaar", "ton", "40.000 : 2.800 = 14,3 ton"),
           ("Hoeveel ton cacao moet het dit jaar exporteren voor één tractor? Rond af op 1 decimaal.", D("17.6"), "Dit jaar", "ton", "42.000 : 2.380 = 17,6 ton. Er is meer export nodig voor dezelfde import: de ruilvoet is slechter.")])
    b.uitleg("wruilvoet", 3, "Slechtere ruilvoet", "De prijs van katoen daalt en de prijs van machines stijgt. Leg uit wat dat betekent voor een land dat katoen exporteert en machines importeert.", "Uitleg",
             "De ruilvoet wordt slechter: de exportprijzen dalen en de importprijzen stijgen. Het land moet meer katoen exporteren om dezelfde machines te kunnen betalen.",
             ["de ruilvoet wordt slechter", "het land moet meer exporteren voor dezelfde import"])


def p83(b):
    keuzes(b, "wnood", 1, "Welke hulp?", "Is het noodhulp of structurele hulp?", ["Noodhulp", "Structurele hulp"], [
        ("Na een overstroming worden tenten en dekens uitgedeeld.", 0), ("Er wordt een school gebouwd in een dorp.", 1), ("Na een aardbeving komen artsen met medicijnen.", 0),
        ("Boeren leren hoe ze een betere oogst krijgen.", 1), ("Er wordt een weg aangelegd naar de haven.", 1)],
        ["Noodhulp: snel, om te overleven. Structurele hulp: het land blijvend sterker maken."])
    b.uitleg("wnood", 3, "Niet alleen noodhulp", "Leg uit waarom noodhulp alleen een ontwikkelingsland niet uit de armoede helpt.", "Uitleg",
             "Noodhulp zorgt er alleen voor dat mensen na een ramp kunnen overleven. Voor economische groei is structurele hulp nodig, zoals geld voor onderwijs, wegen en werk. Dan wordt het land zelfstandiger.",
             ["noodhulp helpt alleen kort (overleven na een ramp)", "voor groei is structurele hulp nodig (onderwijs, infrastructuur, werk)"])
    b.uitleg("wnood", 3, "Gebonden hulp", "Nederland geeft gebonden hulp aan een ontwikkelingsland. Leg uit wat dat is en waarom Nederlandse bedrijven er voordeel van hebben.", "Uitleg",
             "Bij gebonden hulp moet het land het hulpgeld besteden aan goederen en diensten uit Nederland. Nederlandse bedrijven verkopen dan meer, dat levert omzet en werk op.",
             ["het geld moet besteed worden in Nederland (het gevende land)", "Nederlandse bedrijven verkopen meer (omzet, werk)"])

    b.mc("wlenen", 1, "Wie krijgt een microkrediet?", "Een kleine ondernemer", ["Een grote bank", "Een rijke regering", "De Wereldbank"],
         "Een microkrediet is een kleine lening voor kleine ondernemers.")
    b.mc("wlenen", 2, "Waarom lenen ontwikkelingslanden liever bij de Wereldbank dan bij een gewone bank?", "Door een lage rente of langer de tijd", ["Omdat ze het niet terug hoeven te betalen", "Omdat de rente daar juist hoger is", "Omdat de Wereldbank een goed doel is"],
         "De Wereldbank en het IMF lenen tegen gunstige voorwaarden: een lage rente of langer de tijd om terug te betalen.")
    b.uitleg("wlenen", 3, "Een kraam op de markt", "Fatou wil in haar dorp een kraam met groente en fruit beginnen. Ze kan niet lenen bij een grote bank. Leg uit hoe een microkrediet haar kan helpen.", "Uitleg",
             "Met een microkrediet krijgt ze een kleine lening, bijvoorbeeld via een hulporganisatie. Daarmee kan ze een kraam en de eerste voorraad kopen en een eigen bedrijfje beginnen. Met haar inkomsten betaalt ze de lening terug.",
             ["ze krijgt een kleine lening (via een hulporganisatie)", "daarmee begint ze een bedrijfje en verdient ze inkomen (en betaalt terug)"])

    b.mc("wgrond", 1, "Wat is het doel van een grondstoffenovereenkomst?", "Een stabiele prijs", ["Een zo hoog mogelijke prijs", "Een verbod op export", "Minder productie"],
         "Een grondstoffenovereenkomst moet de prijs van een grondstof stabiel houden.")
    keuzes(b, "wgrond", 2, "Opslaan of verkopen?", "Wat gebeurt er met de buffervoorraad?", ["Opslaan in de voorraad", "Verkopen uit de voorraad"], [
        ("De oogst is veel groter dan verwacht.", 0), ("Door droogte is er een tekort.", 1), ("De prijs dreigt sterk te dalen.", 0),
        ("De vraag is groter dan het aanbod.", 1), ("Er is een overschot op de wereldmarkt.", 0)],
        ["Overschot: opslaan, dan daalt de prijs niet te veel. Tekort: verkopen, dan stijgt de prijs niet te veel."])
    b.uitleg("wgrond", 3, "De buffervoorraad", "Leg uit hoe een buffervoorraad de prijs van een grondstof stabiel houdt. Leg ook uit waarom dat goed is voor een ontwikkelingsland.", "Uitleg",
             "Bij een overschot wordt grondstof opgeslagen, zodat de prijs niet te veel daalt. Bij een tekort wordt uit de voorraad verkocht, zodat de prijs niet te veel stijgt. Zo heeft het land meer zekerheid over zijn exportinkomsten.",
             ["overschot opslaan en tekort verkopen: het aanbod past beter bij de vraag", "meer zekerheid over de exportinkomsten"])


def p84(b):
    b.mc("worg", 2, "Een land besteedt 0,4% van zijn nationaal inkomen aan ontwikkelingssamenwerking. Wat klopt?", "Het haalt de norm niet", ["Het haalt de norm precies", "Het geeft meer dan de norm", "Er is geen norm"],
         "De afspraak is ten minste 0,7%. 0,4% is minder.")
    reken(b, "worg", 1, "De norm van 0,7%", "Het nationaal inkomen van een land is 1.050 miljard euro. Het land besteedt 0,7% daarvan aan ontwikkelingssamenwerking.",
          [("Bereken hoeveel miljard euro dat is.", D("7.35"), "Bedrag", "miljard", "(percentage : 100) × totaal = (0,7 : 100) × 1.050 = 7,35 miljard euro")])
    reken(b, "worg", 2, "Haalt het land de norm?", "Een land heeft een nationaal inkomen van 750 miljard euro. Het geeft 4,2 miljard euro aan ontwikkelingssamenwerking.",
          [("Bereken hoeveel procent van het nationaal inkomen dat is. Rond af op 2 decimalen.", D("0.56"), "Percentage", "%", "(deel : geheel) × 100 = (4,2 : 750) × 100 = 0,56%"),
           ("Hoeveel miljard euro had het land volgens de norm minstens moeten geven?", D("5.25"), "Volgens de norm", "miljard", "(0,7 : 100) × 750 = 5,25 miljard euro")])
    reken(b, "worg", 3, "Naar de norm", "Een land heeft een nationaal inkomen van 980 miljard euro. Het besteedt nu 0,5% aan ontwikkelingssamenwerking en wil naar de norm van 0,7%.",
          [("Bereken hoeveel miljard euro het land nu besteedt.", D("4.9"), "Nu", "miljard", "(0,5 : 100) × 980 = 4,9 miljard euro"),
           ("Bereken hoeveel miljard euro er extra nodig is om de norm te halen.", D("1.96"), "Extra", "miljard", "(0,7 : 100) × 980 = 6,86. 6,86 − 4,9 = 1,96 miljard euro")])
    b.uitleg("worg", 3, "Goede doelen", "Leg uit hoe goededoelenorganisaties zoals Cordaid aan hun geld komen en hoe ze in ontwikkelingslanden werken.", "Uitleg",
             "Ze zijn afhankelijk van giften van burgers. In ontwikkelingslanden werken ze samen met lokale hulporganisaties.",
             ["geld uit giften van burgers", "samenwerken met lokale hulporganisaties"])

    keuzes(b, "whandel", 2, "Verantwoord?", "Onderneemt het bedrijf maatschappelijk verantwoord?", ["Wel mvo", "Geen mvo"], [
        ("Een kledingbedrijf betaalt de naaisters een leefbaar loon.", 0), ("Een fabriek loost afvalwater in de rivier.", 1), ("Een bedrijf bouwt een school bij zijn fabriek.", 0),
        ("Kinderen werken twaalf uur per dag in de fabriek.", 1), ("Een bedrijf controleert de veiligheid in de fabrieken van zijn leveranciers.", 0)],
        ["Mvo: rekening houden met de arbeidsomstandigheden en het milieu."])
    b.mc("whandel", 1, "Wat is een lagelonenland?", "Een land met lage lonen", ["Een land zonder export", "Een land met hoge belastingen", "Een land in de EU"],
         "Bedrijven verplaatsen er hun productie naartoe, vooral bij arbeidsintensieve productie.")
    b.uitleg("whandel", 3, "Hulp en handel", "De Nederlandse overheid geeft subsidie aan een bedrijf dat een fabriek bouwt in een ontwikkelingsland. Leg uit wat het ontwikkelingsland en wat Nederland eraan heeft.", "Twee voordelen",
             "Het ontwikkelingsland: de fabriek geeft werk en inkomen. Nederland: het Nederlandse bedrijf verdient eraan, dat is goed voor de Nederlandse economie.",
             ["ontwikkelingsland: werk en inkomen", "Nederland: het Nederlandse bedrijf verdient eraan"])
    b.uitleg("whandel", 3, "Goedkope kleding", "Leg uit welke gevolgen de productie van goedkope kleding in een lagelonenland kan hebben voor de mensen daar.", "Uitleg",
             "Er is werk, maar vaak voor een laag loon waarvan je niet kunt leven. De arbeidsomstandigheden kunnen slecht zijn (lange dagen, onveilig) en het milieu kan vervuild raken.",
             ["werk, maar een laag loon (geen leefbaar loon)", "slechte arbeidsomstandigheden of milieuvervuiling"])

    reken(b, "wfair", 1, "Fairtrade cacao", "Een boer verkoopt cacao via Fairtrade. De minimumprijs is €2.300 per ton. De fairtradepremie is €220 per ton.",
          [("Bereken hoeveel de boer per ton krijgt.", D(2520), "Per ton", "€", "minimumprijs + fairtradepremie = 2.300 + 220 = €2.520")])
    reken(b, "wfair", 2, "De coöperatie", "Een coöperatie verkoopt 6 ton koffie via Fairtrade. De minimumprijs is €3.150 per ton. De fairtradepremie is €440 per ton.",
          [("Bereken de fairtradeprijs per ton.", D(3590), "Per ton", "€", "3.150 + 440 = €3.590"),
           ("Bereken hoeveel de coöperatie in totaal ontvangt.", D(21540), "Totaal", "€", "6 × 3.590 = €21.540")])
    reken(b, "wfair", 3, "Fairtrade of niet?", "Een coöperatie verkoopt 8 ton koffie. Via Fairtrade is de minimumprijs €3.100 per ton en de fairtradepremie €420 per ton. Een gewone handelaar betaalt €2.700 per ton.",
          [("Bereken hoeveel de coöperatie via Fairtrade meer ontvangt dan via de gewone handelaar.", D(6560), "Verschil", "€", "Fairtrade: 8 × (3.100 + 420) = €28.160. Handelaar: 8 × 2.700 = €21.600. 28.160 − 21.600 = €6.560"),
           ("Hoeveel procent is dat meer dan bij de gewone handelaar? Rond af op 1 decimaal.", D("30.4"), "Procent meer", "%", "(28.160 − 21.600) : 21.600 × 100 = 30,4%")])
    b.uitleg("wfair", 3, "Jouw koopgedrag", "Leg uit wat het voor een cacaoboer betekent als jij chocolade met het Fairtrade-keurmerk koopt.", "Uitleg",
             "De boer krijgt een gegarandeerde minimumprijs plus een fairtradepremie. Hij heeft meer zekerheid over zijn inkomen en kan beter rondkomen; de coöperatie beslist samen over de premie.",
             ["de boer krijgt een gegarandeerde (betere) prijs: minimumprijs plus premie", "meer zekerheid over zijn inkomen (beter rondkomen)"])


maak("j4h8", "8", "Welvaart wereldwijd", PARS, ONDERWERPEN, vul)
