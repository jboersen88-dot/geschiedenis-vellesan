# Zet een oude lesapp (kopie van meneerboersen.nl in economie/apps/) om naar de nieuwe opzet:
#   economie/<naam>/data.json   lesstof per paragraaf voor de leeromgeving (h.html?p=...&par=2.1, gebouwd door economie.js)
#   economie/<naam>/oefen.html  de oefenomgeving: dezelfde app (oefenlab, quiz, games, oefentoetsen) in de huisstijl van de site
# Gebruik: python3 -I economie/bouw-oefen.py j2h2   (vanuit de root van de repo)
# Een nieuw hoofdstuk = een regel in CONFIG + een RIJK-regel in economie.js (kleuren en kaartfoto's komen daar vandaan).
# Werkt met de nieuwere apps (H2: GOALS/SEL, imgs, FILMS, MAT, VERS) en de oudere (H1: leerdoelen in PARS, filmpjes alleen in de HTML).
import json, re, os, sys

ECO = os.path.dirname(os.path.abspath(__file__))

CONFIG = {
    "j2h1": dict(
        bron="apps/jaar-2_mavo_hoofdstuk-1.html",
        pad="jaar-2/mavo/hoofdstuk-1",     # pagina in data/paginas.json
        hoofdstuk="Hoofdstuk 1",
        eyebrow="Economie · jaar 2 mavo · hoofdstuk 1",
        kop=["Wat heb je ", "nodig?"],
        nr="H1",
        beelden=["markt", "geld", "shoppen"],  # collage in de kop: img/<naam>/<beeld>.jpg
        # de oude app heeft geen foto's per paragraaf; deze staan in img/j2h1 (Unsplash, gratis licentie)
        imgs={"1.1": [["keuzes", "Kiezen wat je koopt, want je kunt niet alles hebben"], ["markt", "Goederen kopen op de markt"]],
              "1.2": [["geld", "Bankbiljetten: chartaal geld"], ["pinnen", "Betalen met je pas: giraal geld"]],
              "1.3": [["boodschappen", "Boodschappen doen: eten en drinken zijn primaire behoeften"], ["shoppen", "Kleding uitzoeken als consument"]],
              "1.4": [["reviews", "Informatie over een product opzoeken voordat je koopt"], ["kopen", "Na het winkelen: weet wat je hebt gekocht"]]},
        filmpar={"1EN_S_SEca6zPTW3gp4XepzGCes8qs4-y": "1.3", "16N5D3Uk7W3dtGwI9u8KE6zPuN2LAx5CF": "1.1"},
        toetsen=("§1.1 tot en met §1.4", [("oefentoets-h1-a.docx", "Versie A (Word)"), ("oefentoets-h1-b.docx", "Versie B (Word)")]),
    ),
    "j2h2": dict(
        bron="apps/jaar-2_mavo_hoofdstuk-2.html",
        pad="jaar-2/mavo/hoofdstuk-2",
        hoofdstuk="Hoofdstuk 2",
        eyebrow="Economie · jaar 2 mavo · hoofdstuk 2",
        kop=["Jij en je ", "geld"],
        nr="H2",
        beelden=["boodschappen", "lenen-vergelijken", "polis-tekenen"],
        toetsen=("§2.1 en §2.2", "h2"),     # oefentoetsen/oefentoets-<h2>-<n>-ster.docx
    ),
    # 3 vwo H2: geen oude lesapp; maak-lesapp.py maakt er een uit j3vh2/bron (lesapp.json, reken.js)
    "j3vh2": dict(
        bron="apps/jaar-3_havo-vwo_hoofdstuk-2.html",
        pad="jaar-3/havo-vwo/hoofdstuk-2-de-rol-van-geld",
        hoofdstuk="Hoofdstuk 2",
        eyebrow="Economie · jaar 3 vwo · hoofdstuk 2",
        kop=["De rol van ", "geld"],
        nr="H2",
        beelden=["ruilhandel", "water-venezuela", "prijsstijging"],
        toetsen=("§2.1 t/m §2.3", []),     # alleen de digitale toets, geen Word-versie
    ),
}
# jaar 4 mavo en 3 mavo H7 (18 nov 2026): maak-lesapp.py maakt de app uit <map>/bron; alleen digitale toetsen
for _m, _pad, _jr, _nr, _kop, _beelden in [
        ("j4h1", "jaar-4/hoofdstuk-1-verdien-je-genoeg", "jaar 4 mavo", 1, ["Verdien je ", "genoeg?"], ["inkomen", "welvaart", "prijzen"]),
        ("j4h2", "jaar-4/hoofdstuk-2-geld-moet-rollen", "jaar 4 mavo", 2, ["Geld moet ", "rollen"], ["budget", "sparen", "lenen"]),
        ("j4h3", "jaar-4/hoofdstuk-3", "jaar 4 mavo", 3, ["We gaan voor ", "winst"], ["winst", "productie", "markt"]),
        ("j4h4", "jaar-4/hoofdstuk-4-aan-het-werk", "jaar 4 mavo", 4, ["Aan het ", "werk"], ["werk", "vormen", "zoeken"]),
        ("j4h5", "jaar-4/hoofdstuk-5-kan-de-overheid-dat-regelen", "jaar 4 mavo", 5, ["Kan de overheid dat ", "regelen?"], ["overheid", "zekerheid", "begroting"]),
        ("j4h6", "jaar-4/hoofdstuk-6-de-overheid-en-ons-inkomen", "jaar 4 mavo", 6, ["De overheid en ons ", "inkomen"], ["belasting", "heffingskorting", "draagkracht"]),
        ("j4h7", "jaar-4/hoofdstuk-7", "jaar 4 mavo", 7, ["Nederland ", "handelsland"], ["handel", "euro", "wereld"]),
        ("j4h8", "jaar-4/hoofdstuk-8", "jaar 4 mavo", 8, ["Welvaart ", "wereldwijd"], ["welvaart", "ruilvoet", "fairtrade"]),
        ("j3h7", "jaar-3/mavo/hoofdstuk-7-de-overheid-voor-ons-allemaal", "jaar 3 mavo", 7, ["De overheid voor ons ", "allemaal"], ["bestuur", "zekerheid", "begroting"]),
        ("j3h1", "jaar-3/mavo/hoofdstuk-1-hoe-groot-is-jouw-welvaart", "jaar 3 mavo", 1, ["Hoe welvarend ", "ben jij?"], ["wensen", "vlogger", "begroting"]),
        ("j3h2", "jaar-3/mavo/hoofdstuk-2-wat-voor-consument-ben-jij", "jaar 3 mavo", 2, ["Wat voor consument ", "ben jij?"], ["winkel", "sleutels", "plantje"]),
        ("j3h3", "jaar-3/mavo/hoofdstuk-3-de-bank-en-jouw-geld", "jaar 3 mavo", 3, ["De bank en jouw ", "geld"], ["bank", "sparen", "lenen"]),
        ("j3h4", "jaar-3/mavo/hoofdstuk-4-ben-je-verzekerd", "jaar 3 mavo", 4, ["Kies je voor ", "zekerheid?"], ["verzekeren", "auto", "zorg"]),
        ("j3h5", "jaar-3/mavo/hoofdstuk-5-werkt-dat-zo", "jaar 3 mavo", 5, ["Is er werk ", "voor jou?"], ["loon", "bedrijf", "markt"]),
        ("j3h6", "jaar-3/mavo/hoofdstuk-6-productie-en-markt", "jaar 3 mavo", 6, ["Productie en ", "markt"], ["keten", "winst", "markt"]),
        ("j3h8", "jaar-3/mavo/hoofdstuk-8-over-economische-grenzen", "jaar 3 mavo", 8, ["Over de ", "grens"], ["haven", "europa", "welvaart"])]:
    CONFIG[_m] = dict(bron="apps/%s.html" % _m, pad=_pad, hoofdstuk="Hoofdstuk %d" % _nr, eyebrow="Economie · %s · hoofdstuk %d" % (_jr, _nr), kop=_kop, nr="H%d" % _nr,
                      beelden=_beelden, toetsen=("§%d.1 t/m §%d.4" % (_nr, _nr), []), pdf=(_nr == 5))

# jaar 2 mavo H3 t/m H6 (18 nov 2026). H3 en H4: de lesapps van de docent (apps/jaar-2_mavo_hoofdstuk-3/4), met eigen illustraties
# per paragraaf (imgs) en de oefentoetsen van de docent op papier (pdf=True: de Drive-bestanden uit VERS van de lesapp).
# H5 en H6: geen oude lesapp; maak-lesapp.py maakt de app uit <map>/bron.
CONFIG["j2h3"] = dict(bron="apps/jaar-2_mavo_hoofdstuk-3-aan-het-werk.html", pad="jaar-2/mavo/hoofdstuk-3-aan-het-werk", hoofdstuk="Hoofdstuk 3",
                      eyebrow="Economie · jaar 2 mavo · hoofdstuk 3", kop=["Aan het ", "werk?"], nr="H3", beelden=["contract", "sectoren", "veilig"],
                      imgs={"3.1": [["contract", "Werkgever en werknemer spreken af wat er in het contract staat"], ["loon", "Van brutoloon naar nettoloon"]],
                            "3.2": [["sectoren", "Drie sectoren: agrarisch, industrieel en dienstverlenend"], ["verdeling", "Arbeidsverdeling: ieder een eigen taak"]],
                            "3.3": [["veilig", "Veilig werken: de Arbowet"], ["robot", "Techniek verandert het werk"]],
                            "3.4": [["ontslag", "Ontslag: op zoek naar ander werk"], ["uitkering", "De WW-uitkering: een deel van je laatste loon"]]},
                      toetsen=("§3.1 t/m §3.4", []), pdf=True)
CONFIG["j2h4"] = dict(bron="apps/jaar-2_mavo_hoofdstuk-4.html", pad="jaar-2/mavo/hoofdstuk-4", hoofdstuk="Hoofdstuk 4",
                      eyebrow="Economie · jaar 2 mavo · hoofdstuk 4", kop=["Hoe maken we ", "het?"], nr="H4", beelden=["kolom", "kringloop", "winst"],
                      imgs={"4.1": [["kolom", "Van grondstof tot eindproduct: de bedrijfskolom"], ["factoren", "Natuur, arbeid en kapitaal"]],
                            "4.2": [["milieu", "Produceren kost ook iets voor het milieu"], ["kringloop", "Kringloopeconomie: afval wordt grondstof"]],
                            "4.3": [["investeren", "Investeren in kapitaalgoederen"], ["productiviteit", "Meer maken met dezelfde mensen"]],
                            "4.4": [["winst", "Omzet min kosten is winst"], ["ondernemer", "Je eigen bedrijf: zelf het risico"]]},
                      toetsen=("§4.1 t/m §4.4", []), pdf=True)
for _m, _nr, _kop, _beelden in [("j2h5", 5, ["Is handel iets voor ", "jou?"], ["markt", "prijs", "bon"]),
                                ("j2h6", 6, ["Wat doet de ", "overheid?"], ["bestuur", "zekerheid", "begroting"])]:
    CONFIG[_m] = dict(bron="apps/%s.html" % _m, pad="jaar-2/mavo/hoofdstuk-%d" % _nr, hoofdstuk="Hoofdstuk %d" % _nr, eyebrow="Economie · jaar 2 mavo · hoofdstuk %d" % _nr,
                      kop=_kop, nr="H%d" % _nr, beelden=_beelden, toetsen=("§%d.1 t/m §%d.4" % (_nr, _nr), []), pdf=(_nr == 5))

if len(sys.argv) != 2 or sys.argv[1] not in CONFIG:
    sys.exit("Gebruik: python3 -I economie/bouw-oefen.py <" + "|".join(CONFIG) + ">")
name = sys.argv[1]
C = CONFIG[name]
OUT = os.path.join(ECO, name)
s = open(os.path.join(ECO, C["bron"]), encoding="utf-8").read()
q = lambda t: t.replace("/", "%2F")
TERUG = "../h.html?p=" + q(C["pad"])
INFO = TERUG + "&par="


def jsobj(lit):
    """JS-objectliteral met kale sleutels -> Python; sleutels binnen strings blijven heel"""
    return json.loads(re.sub(r'"(?:[^"\\]|\\.)*"|([{,]\s*)(\w+)(\s*:)',
                             lambda m: m.group(0) if not m.group(2) else m.group(1) + '"' + m.group(2) + '"' + m.group(3), lit))


def grab(name, default=None):
    """waarde van `var NAME=...` uit de app; JSON of een JS-objectlijst met kale sleutels (FILMS, PARS van H1)"""
    m = re.search(r"var\s+" + name + r"\s*=\s*", s)
    if not m and default is not None:
        return default
    assert m, name
    try:
        return json.JSONDecoder().raw_decode(s, m.end())[0]
    except ValueError:
        return jsobj(s[m.end():s.index("];", m.end()) + 1])


def rep(t, old, new, n=1):
    assert t.count(old) == n, (t.count(old), old[:90])
    return t.replace(old, new)


def rex(t, pat, new, groepen=False):
    """groepen=True: \\g<1> in new verwijst naar de gevonden groepen"""
    out, k = re.subn(pat, new if groepen else (lambda m: new), t, count=1, flags=re.S)
    assert k == 1, pat[:90]
    return out


# kleuren en kaartfoto's per paragraaf staan in RIJK in economie.js (één bron voor leer- en oefenomgeving)
js = open(os.path.join(ECO, "economie.js"), encoding="utf-8").read()
m = re.search(r"^var RIJK=(.*?);\n(?=var |/\*)", js, re.M | re.S)
R = jsobj(re.sub(r"/\*.*?\*/", "", m.group(1), flags=re.S))[C["pad"]]


def beeld(f, klein=False):
    """Pad naar een beeld van dit hoofdstuk, vanuit economie/<map>/. Zelfde regel als rSrc in economie.js:
    met foto:1 in RIJK de AI-illustraties in img/foto/<map>/ (-h en -k wijzen naar dezelfde foto, -k of klein = de -s-versie)."""
    if not R.get("foto"):
        return "../img/%s/%s.jpg" % (name, f)
    return "../img/foto/%s/%s%s.webp" % (name, re.sub(r"-[hk]$", "", f), "-s" if klein or f.endswith("-k") else "")
assert R["map"] == name, R["map"]

# ---------- data voor de leeromgeving ----------
PARS = grab("PARS")
GOALS, SEL = grab("GOALS", {}), grab("SEL", {}) or {}  # H3: SEL=null
key = re.search(r'var KEY="([^"]+)"', s).group(1)
_cj = os.path.join(OUT, "bron", "check.json")
CHECK = json.load(open(_cj, encoding="utf-8")) if os.path.exists(_cj) else {}
pars = []
for p in PARS:
    goals = GOALS.get(p["id"]) or p["g"]
    gi = SEL.get(p["id"]) or list(range(len(goals)))  # zelfde selectie als de app, anders telt de voortgang anders
    imgs = [[os.path.basename(i[0])[:-4], i[1]] for i in p["imgs"]] if p.get("imgs") else C["imgs"][p["id"]]
    px = dict(id=p["id"], t=p["t"], sum=p["sum"], file=p["file"], x=p.get("x", []), q=p["q"], imgs=imgs, g=[goals[i] for i in gi], gi=gi)
    # antwoorden bij Check jezelf (12 dec 2026): <map>/bron/check.json {"6.1": ["antwoord vraag 1", ...]}, zelfde volgorde als de vragen
    if CHECK.get(p["id"]):
        assert len(CHECK[p["id"]]) == len(p["q"]), (p["id"], len(CHECK[p["id"]]), len(p["q"]))
        px["a"] = CHECK[p["id"]]
    pars.append(px)
films = grab("FILMS", [])
if not films and "filmpar" in C:  # oudere app: de filmpjes staan alleen als kaarten in het tabblad Filmpjes
    for f in re.finditer(r'data-film="([^"]+)".*?<div class="eyebrow">([^<]*)</div><h3>([^<]*)</h3><p[^>]*>([^<]*)</p>.*?data-golab="(\w+)"(?: data-mode="(\w+)")?>([^<]*)</button>', s):
        films.append(dict(par=C["filmpar"][f.group(1)], film=f.group(1), k=f.group(2), t=f.group(3), d=f.group(4), lab=f.group(5), btn=f.group(7), **({"mode": f.group(6)} if f.group(6) else {})))
    assert len(films) == len(C["filmpar"]), len(films)
# extra filmpjes per paragraaf voor de leeromgeving: <map>/bron/films.json (Drive-films met "film", of een uitleg in klikstappen met "stappen", zie uitlegKaart in economie.js)
uj = os.path.join(OUT, "bron", "films.json")
if os.path.exists(uj):
    films += json.load(open(uj, encoding="utf-8"))
    films.sort(key=lambda f: f.get("par", ""))  # stabiel: extra films komen achter de bestaande films van dezelfde paragraaf
# dia's als klikbare presentatie: slides/deck.json ({"2.1": aantal dia's}) en slides/steps.json (klikstappen), zie tools/dias/README.md
sl = lambda f: json.load(open(os.path.join(OUT, "slides", f), encoding="utf-8")) if os.path.exists(os.path.join(OUT, "slides", f)) else {}
cards = grab("CARDS")
data = dict(key=key, oefen=name + "/oefen.html", pars=pars, cards=cards, films=films, mat=grab("MAT", {}), deck=sl("deck.json"), steps=sl("steps.json"),
            route=os.path.exists(os.path.join(OUT, "route.json")))  # persoonlijke oefenroute (bouw-route.py eerst draaien)
os.makedirs(OUT, exist_ok=True)
json.dump(data, open(os.path.join(OUT, "data.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

# ---------- oefenomgeving ----------
FONT = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,600&family=Inter:wght@400;500;600;700;800&display=swap"
s = re.sub(r"https://fonts\.googleapis\.com/css2\?family=Plus\+Jakarta\+Sans[^\"]*", FONT, s)
s = rex(s, r"<title>[^<]*</title>", "<title>Oefenomgeving · %s · Economie</title>" % "".join(C["kop"]))

# formules altijd met haakjes, zoals de docent ze schrijft: (deel : geheel) × 100, (rentepercentage : 100) × spaarbedrag
for oud, nieuw in [('perc:"deel : geheel × 100"', 'perc:"(deel : geheel) × 100"'), ('rente:"rentepercentage : 100 × spaarbedrag"', 'rente:"(rentepercentage : 100) × spaarbedrag"'),
                   ("Percentage = deel : geheel × 100", "Percentage = (deel : geheel) × 100"),
                   ('maand:"weekbedrag × 52 : 12"', 'maand:"(weekbedrag × 52) : 12"'), ('week:"maandbedrag × 12 : 52"', 'week:"(maandbedrag × 12) : 52"'),
                   ('jeugd:"percentage : 100 × minimumloon"', 'jeugd:"(percentage : 100) × minimumloon"'), ('ww:"percentage : 100 × laatste brutoloon"', 'ww:"(percentage : 100) × laatste brutoloon"'),
                   ("Week → maand: × 52 : 12", "Week → maand: (weekbedrag × 52) : 12"), ("Maand → week: × 12 : 52", "Maand → week: (maandbedrag × 12) : 52"), ("Rentebedrag per jaar = rentepercentage : 100 × spaarbedrag", "Rentebedrag per jaar = (rentepercentage : 100) × spaarbedrag")]:
    s = s.replace(oud, nieuw)
# oude paars/roze kleuren -> groen, koraal en beige van de site (ook de vaste kleuren in games, munten en verloop)
KLEUR = {"#3b1534": "#123a30", "#5a1f4f": "#1f5f4e", "#6a2559": "#174a3d", "#2a0f26": "#0c241d", "#a01a58": "#b44147", "#e2457f": "#ff8d90",
         "#ffd6e8": "#ffc9c8", "#fbe8f0": "#ffe6e4", "#f1e8ec": "#efe6d6", "#fcf6f9": "#fbf6ee", "#fff9fc": "#fffdf9", "#f8f1f5": "#f9f3ea",
         "#f6eef2": "#f6efe4", "#f4ecf0": "#f4ecdf", "#d9c9d1": "#d8cbb5", "#e3c3d3": "#e3d3bb", "#e1cfd8": "#e0d2bc", "#8a7f88": "#8a7f6e",
         "#2f6fb0": "#2f8f86", "#1f4f86": "#1f5f4e", "#251b25": "#201a14", "#6d6270": "#6f6556", "#ece3e7": "#e6dac4", "#f7f3f1": "#f6f0e6",
         "rgba(59,21,52": "rgba(31,95,78"}
for oud, nieuw in KLEUR.items():
    s = re.sub(re.escape(oud) + (r"(?![0-9a-fA-F])" if oud[0] == "#" else ""), nieuw, s, flags=re.I)
# donkere modus (fase 1, 2026-11-10): vaste witte en beige vlakken in de CSS van de app worden variabelen; alleen in de eerste <style>,
# niet in het ingebedde spel (EDU_RACER_HTML)
kop, rest = s.split("</style>", 1)
kop = re.sub(r"background:#fff(?![0-9a-fA-F])", "background:var(--card)", kop)
kop = re.sub(r"background:(#fffdf9|#f9f3ea|#f4ecdf|#f6efe4|#fbf6ee|#efe6d6)(?![0-9a-fA-F])", "background:var(--soft)", kop)
kop = kop.replace("repeating-linear-gradient(45deg,var(--card),var(--card) 10px,#fbf6ee 10px,#fbf6ee 20px)", "repeating-linear-gradient(45deg,var(--card),var(--card) 10px,var(--soft) 10px,var(--soft) 20px)")
s = kop + "</style>" + rest

# kop van de app wordt nav + hero + tabbalk zoals op de site; Lesstof en Filmpjes staan nu in de leeromgeving
LES = INFO.replace("&", "&amp;") + pars[0]["id"]  # leeromgeving, eerste paragraaf
TABS = {"start": ("Overzicht", "Je voortgang en de %d paragrafen" % len(pars)), "lab": ("Oefenlab", "Begrippen, rekenen, quiz en games"),
        "toets": ("Oefentoetsen", "Met klok, direct nagekeken")}
tab = lambda t: re.search(r'<button role="tab" data-tab="%s".*?</button>' % t, s, re.S).group(0)
ROUTE = os.path.exists(os.path.join(OUT, "route.json"))  # persoonlijke oefenroute (bouw-route.py, route.js)
tabs = "".join(re.sub(r"<span>[^<]*</span>", "<span><b>%s</b><small>%s</small></span>" % TABS[t], tab(t)) for t in TABS)
if ROUTE:
    tabs = tabs.replace("</button>", '</button><button role="tab" data-tab="route" aria-selected="false"><svg class="i" viewBox="0 0 24 24"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg><span><b>Mijn route</b><small>Oefenen op jouw niveau</small></span></button>', 1)
s = rex(s, r'<div class="top">.*?</nav>\s*</div>',
        '<header class="onav"><div class="owrap"><a class="brand" href="%s" aria-label="MB, Meneer Boersen, terug naar het hoofdstuk"><b class="ofull">Meneer <span>Boersen</span></b><b class="oshort" aria-hidden="true">M<span>B</span></b></a>'
        '<nav class="olinks" aria-label="Menu"><a href="%s">%s</a><a href="%s">Leeromgeving</a><a class="cta" href="#" aria-current="page">Oefenomgeving</a></nav></div></header>\n'
        '<section class="otop"><div class="owrap"><div class="oeyebrow">Oefenomgeving · %s</div><div class="otop-in"><div>'
        '<div class="onum">%s</div><h1>%s<em>%s</em></h1><p>Begrippen, rekenen, quiz, games en oefentoetsen met nakijkblad. De PowerPoints en filmpjes staan in de <a href="%s">leeromgeving</a>.</p>'
        '<div class="prog"><div class="ring" id="ring"><span id="ringTxt">0%%</span></div><div>jouw voortgang<br><b id="progTxt">0 vragen</b></div></div></div>'
        '<div class="ogal" tabindex="0" role="region" aria-label="Beelden bij dit hoofdstuk">%s</div></div></div></section>\n'
        '<div class="otabs"><div class="owrap"><nav class="tabs" role="tablist">%s</nav></div></div>'
        % (TERUG, TERUG, C["hoofdstuk"], LES, C["eyebrow"], C["nr"], C["kop"][0], C["kop"][1], LES,
           "".join('<img src="%s" alt="" loading="lazy">' % beeld(b, True) for b in C["beelden"]), tabs))
s = rep(s, "</main>", '</main>\n<footer class="ofoot"><div class="owrap"><span>Meneer Boersen · Vellesan College · %s%s</span><span>Je voortgang wordt op dit apparaat bewaard, in deze browser.</span></div></footer>' % (C["eyebrow"], " · Beelden: AI-illustraties" if R.get("foto") else ""))
# de uitleg onder de tabbladen staat alleen op het overzicht; in het oefenlab en bij de toetsen is de balk compact en blijft hij staan
s = rep(s, "<body>", '<body class="ostart">')
# voortgang uit de leeromgeving (alleen qs/known, nog geen goals) werd niet ingelezen en daarna overschreven: elk object telt
s = rep(s, "if(s&&s.goals)S=Object.assign(S,s);", 'if(s&&typeof s==="object")S=Object.assign(S,s);')

# startpagina: teksten voor een oefenomgeving
# "jouw volgende stap": de kop, tekst en knop vult renderNext() op basis van de voortgang (begrippen, quizfouten, checklist)
s = rex(s, r'(<div class="card intro">\s*<div class="eyebrow">)[^<]*</div>\s*<h2>[^<]*<br>[^<]*</h2>',
        r'\g<1>Jouw volgende stap</div><h2 id="onextH">Ga aan de slag.</h2>', groepen=True)
s = rex(s, r'(<div class="card intro">.*?<p)>[^<]*(</p>)',
        r'\g<1> id="onextP">Kies hieronder wat je gaat doen.\g<2>', groepen=True)
s = rex(s, r'<button class="btn" data-go="les"(?: data-par="[\d.]+")?>(<svg.*?</svg>)Begin met [\d.]+</button>',
        r'<span id="onext"></span><button class="btn ghost" data-go="lab">Alle oefeningen</button><button class="btn ghost" data-go="les" data-par="%s">\g<1>Lees %s</button>' % (pars[0]["id"], pars[0]["id"]), groepen=True)
s = rex(s, r'<button class="btn ghost" data-go="toets">Naar de oefentoets(en)?</button>', "")  # H3 en H4: meervoud
s = rep(s, "function renderProgress(){", '''function renderNext(){var el=document.getElementById("onext");if(!el)return;
var nk=Object.keys(S.known||{}).length,nq=Object.keys(S.qwrong||{}).filter(function(i){return BANK[i];}).length,x=totals(),chk=typeof CHK==="undefined"?[]:CHK.map(function(c,i){return [c,i];}).filter(function(a){return !(S.check||{})[a[1]];}),h,p,b,p0=PARS[0].id,RS=window.EcoRouteApp?EcoRouteApp.stand():null;
if(RS&&!RS.gedaan){h="Start je oefenroute.";p="Een korte instaptoets kijkt wat jij al kunt. Daarna krijg je vragen op jouw niveau: van één naar drie sterren.";b='<button class="btn" data-go="route">Naar mijn route →</button>';}
else if(!x[0]&&!nk){h="Begin met de begrippen van "+p0+".";p="Lees eerst de lesstof in de leeromgeving. Oefen daarna hier de woorden van "+p0+".";b='<button class="btn" data-golab="begrippen" data-cpar="'+p0+'">Begrippen '+p0+' →</button>';}
else if(nk<CARDS.length*0.6){h="Oefen de begrippen.";p="Je kent "+nk+" van de "+CARDS.length+" begrippen. Draai de kaarten om en vink af wat je weet.";b='<button class="btn" data-golab="begrippen" data-cpar="oefenen">Naar de begrippen →</button>';}
else if(nq){h="Oefen je fouten.";p="Je had "+nq+" quizvra"+(nq>1?"gen":"ag")+" fout. Probeer "+(nq>1?"ze":"hem")+" nog een keer.";b='<button class="btn" data-golab="quiz" data-qmode="fouten">Oefen mijn fouten ('+nq+') →</button>';}
else if(RS&&RS.klaar<RS.n){h="Ga verder met je route.";p=RS.klaar+" van "+RS.n+" leerdoelen staan op drie sterren. Elke vraag is op jouw niveau.";b='<button class="btn" data-go="route">Verder met mijn route →</button>';}
else if(chk.length){var c=chk[0][0];h="Oefen: "+c[0].charAt(0).toLowerCase()+c[0].slice(1)+".";p="Nog "+chk.length+" van de "+CHK.length+" onderdelen van de checklist.";b='<button class="btn"'+(c[2]==="reken"?' data-golab="reken" data-mode="'+c[3]+'"':' data-golab="quiz" data-qpar="'+c[1]+'"')+'>Oefen '+c[1]+' →</button>';}
else{h="Maak een oefentoets.";p="Je hebt alles geoefend. Test jezelf met de klok.";b='<button class="btn" data-go="toets">Naar de oefentoetsen →</button>';}
document.getElementById("onextH").textContent=h;document.getElementById("onextP").textContent=p;el.innerHTML=b;
var lv=function(k,t){var e=document.querySelector('[data-olive="'+k+'"]');if(e)e.textContent=t;},ns=Object.keys(S.qseen||{}).length;
lv("begrippen",nk?nk+" van "+CARDS.length+" gekend":"");lv("quiz",nq?nq+" fout"+(nq>1?"en":"")+" om te oefenen":ns?ns+" vragen gezien":"");}
window.ecoRenderNext=renderNext;
function renderProgress(){renderNext();''')
s = rep(s, 'var l=e.target.closest("[data-golab]");if(l){show("lab");showLab(l.dataset.golab);',
        'var l=e.target.closest("[data-golab]");if(l){show("lab");showLab(l.dataset.golab);if(l.dataset.cpar){cardFilter=l.dataset.cpar;renderFlash();}if(l.dataset.qmode){startQuiz(l.dataset.qmode);}')
s = rex(s, r'(<button class="step" data-go="les">.*?<span>)[^<]*', r"\g<1>De lesstof per paragraaf, in de leeromgeving", groepen=True)

# voortgang telt de kernvragen die in de leeromgeving zijn afgevinkt (S.qs), niet meer de leerdoelen
s = rex(s, r"function goalCount\(id\)\{.*?return d;\}", 'function goalCount(id){var p=P(id),d=0;p.q.forEach(function(_,i){if(S.qs[id+"-"+i])d++;});return d;}')
s = rep(s, "t+=p.g.length;d+=goalCount(p.id);", "t+=p.q.length;d+=goalCount(p.id);")
s = rep(s, 'textContent=x[0]+" van "+x[1]+" leerdoelen";', 'textContent=x[0]+" van "+x[1]+" vragen";')
s = rex(s, r"var d=goalCount\(p\.id\),n=p\.g\.length(?:\|\|1)?;", "var d=goalCount(p.id),n=p.q.length||1;")
s = rep(s, "<span>'+d+' van '+n+' leerdoelen</span>", "<span>'+d+' van '+n+' vragen</span>")
s = s.replace('textContent=t[0]+" van "+t[1]+" leerdoelen";', 'textContent=t[0]+" van "+t[1]+" vragen";')  # alleen in apps met een hoofdstukkop

# paragraafkaarten op het overzicht: dezelfde foto en kleur als de kaarten op de hoofdstukpagina
OK = {p["id"]: [R["kleur"][p["id"]][0], beeld(R.get("kaart", {}).get(p["id"]) or p["imgs"][0][0], True), R["kleur"][p["id"]][1]] for p in pars}
s = rep(s, "function renderCards(){", "var OK=%s;\nfunction renderCards(){" % json.dumps(OK, ensure_ascii=False))
s = rep(s, """<div class="band" style="background:linear-gradient(135deg,'+p.c+',color-mix(in srgb,'+p.c+' 70%,#000))"><b>'+p.id+'</b></div>""",
        """<div class="band" style="--c:'+OK[p.id][0]+'"><img src="'+OK[p.id][1]+'" alt="" loading="lazy"><b>'+p.id+'</b></div>""")
s = rep(s, """<i style="width:'+(d/n*100)+'%;background:'+p.c+'"></i>""", """<i style="width:'+(d/n*100)+'%;background:'+OK[p.id][2]+'"></i>""")

# oefenlab opent neutraal: eerst een keuzemenu met de zes onderdelen, pas na een klik de flashcards, quiz enz.
LAB = [("begrippen", "Flashcards", "Begrippen", "Lees het begrip, bedenk wat het betekent en draai de kaart om. %d begrippen." % len(cards)),
       ("leguit", "Met AI-feedback", "Leg uit", "Leg een begrip uit in je eigen woorden. Je hoort wat goed is en wat er nog mist."),
       ("formule", "Rekenen", "Welke formule?", "Lees de rekenvraag en kies de formule die je nodig hebt."),
       ("reken", "Rekenen", "Rekentrainer", "Oefen de sommen van dit hoofdstuk, steeds met nieuwe getallen."),
       ("quiz", "Vraagbank", "Quiz", "Meerkeuzevragen per paragraaf. Je ziet meteen of je antwoord goed is."),
       ("games", "Spelen", "Games", "Speel met de begrippen en vragen van dit hoofdstuk.")]
KL = ["var(--berry)", "var(--p6)", "var(--p4)", "var(--p3)"]
s = rep(s, '<button data-lab="begrippen" aria-selected="true">', '<button data-lab="home" aria-selected="false">← Alle oefeningen</button><button data-lab="begrippen" aria-selected="false">')
s = rep(s, '<div class="lab" id="lab-begrippen">',
        '<div class="lab" id="lab-home"><p class="olabtx">Kies hieronder wat je wilt oefenen. Begin met de begrippen en ga daarna rekenen of een quiz maken. Met <b>← Alle oefeningen</b> kom je altijd terug op deze pagina.</p><div class="olab">%s</div></div>\n<div class="lab" id="lab-begrippen" hidden>'
        % "".join('<button class="otile" data-golab="%s" style="--c:%s"><span class="ok">%s</span><h3>%s</h3><p>%s</p><span class="olive" data-olive="%s"></span><span class="ogo">Start →</span></button>' % (k, KL[i % 4], e, t, d, k) for i, (k, e, t, d) in enumerate(LAB)))
s = rep(s, "function showLab(name){", 'function showLab(name){\ndocument.getElementById("labNav").hidden=name==="home";')

# naar "les" = naar de leeromgeving; deep links #lab, #lab/reken/<mode>, #lab/quiz/<par>, #lab/begrippen/<par>, #toets
s = rep(s, 'var g=e.target.closest("[data-go]");if(g){if(g.dataset.par)cur=g.dataset.par;show(g.dataset.go);}',
        'var g=e.target.closest("[data-go]");if(g){if(g.dataset.par)cur=g.dataset.par;if(g.dataset.go==="les"){location.href=%s+encodeURIComponent(cur);return;}show(g.dataset.go);}' % json.dumps(INFO))
s = rep(s, "main.scrollTop=0;", "toMain(false);")
# naar het begin van de inhoud, net onder de vaste nav en de tabbalk (alleen omhoog, tenzij altijd=true)
s = rep(s, "function show(name){", 'function toMain(altijd){var y=main.getBoundingClientRect().top+scrollY-document.querySelector(".otabs").offsetHeight-62;if(altijd||scrollY>y)scrollTo(0,y);}\n'
        'function show(name){\ndocument.body.classList.toggle("ostart",name==="start");if(name==="lab")showLab("home");')
s = rex(s, r"(renderFlash\(\);renderProgress\(\);(?:renderCheck\(\);)?)\n\}\)\(\);", r"""\g<1>
function route(){var h=location.hash.slice(1).split("/");
if(h[0]==="toets")show("toets");
else if(h[0]==="route"){show("route");if(window.EcoRouteApp){if(h[1]==="doel"&&h[2])EcoRouteApp.focus(h[2]);else EcoRouteApp.home();}}
else if(h[0]==="lab"){show("lab");
  if(h[1]==="reken"){showLab("reken");if(h[2]){if(RGEN[h[2]])mode=h[2];newR();}}
  else if(h[1]==="quiz"){showLab("quiz");if(h[2]==="fouten")startQuiz("fouten");else if(h[2]){quizPar=h[2];quizHome();}}
  else if(h[1]==="begrippen"){showLab("begrippen");if(h[2]){cardFilter=h[2];renderFlash();}}
  else if(h[1])showLab(h[1]);}
else return;
toMain(true);}
route();addEventListener("hashchange",route);
})();""", groepen=True)

# oefentoetsen zoals bij Geschiedenis: de digitale toetsen (toets.html, gebouwd door bouw-toets.py uit bron/toetsen.json) als kaarten,
# op papier de Word-versies en de oude PDF-toets met nakijkblad. Het oude tabblad (PDF, klok, nakijkblad) blijft verborgen staan: de app-code verwijst ernaar.
TJ = json.load(open(os.path.join(OUT, "bron", "toetsen.json"), encoding="utf-8"))
ov, docx = C["toetsen"]
blk = lambda t, k: TJ["blokken"][t[k]] if t.get(k) else []
kaart = lambda k, t: ('<a class="ovcard" href="toets.html?t=%s">%s<h3>%s</h3><p>%d punten · %d vragen · %d minuten</p><span class="btn">Maak de toets →</span></a>'
                      % (k, '<span class="ster">%s</span>' % ("★" * t.get("ster", t["n"])) if isinstance(docx, str) or t.get("ster") else "", t["t"][0].upper() + t["t"][1:],
                         len(blk(t, "mc")) + sum(o["p"] for o in blk(t, "open") + blk(t, "rek")), len(blk(t, "mc") + blk(t, "open") + blk(t, "rek")), t["min"]))
if isinstance(docx, str):
    papier = " · ".join('<a href="../oefentoetsen/oefentoets-%s-%d-ster.docx" download="Oefentoets %s %d-ster.docx">%d-ster %s (Word)</a>' % (docx, n, docx.upper(), n, n, ov) for n in (1, 2, 3))
    papier += "".join(' · <a target="_blank" rel="noopener" href="https://drive.google.com/file/d/%s/view">%s (PDF)</a> met <a target="_blank" rel="noopener" href="https://drive.google.com/file/d/%s/view">nakijkblad</a>' % (v["toets"], v["t"], v["nk"]) for v in grab("VERS") if v.get("nk"))
else:  # lijst van (bestand in oefentoetsen/, tekst)
    papier = " · ".join('<a href="../oefentoetsen/%s" download>%s</a>' % d for d in docx)
    if C.get("pdf"):  # de oefentoetsen van de docent op Drive, met nakijkblad
        papier = " · ".join('<a target="_blank" rel="noopener" href="https://drive.google.com/file/d/%s/view">%s</a> met <a target="_blank" rel="noopener" href="https://drive.google.com/file/d/%s/view">nakijkblad</a>' % (v["toets"], v["t"], v["nk"]) for v in grab("VERS") if v.get("nk"))
papier = '<p class="muted opapier">Liever op papier? %s</p>' % papier if papier else ""
_groepen = []
for k, x in TJ["toetsen"].items():
    g = x.get("groep", "")
    if not _groepen or _groepen[-1][0] != g:
        _groepen.append((g, []))
    _groepen[-1][1].append(kaart(k, x))
kaarten = "".join(('<h3 class="ogroep">%s</h3>' % g if g else "") + '<div class="ovgrid">%s</div>' % "".join(ks) for g, ks in _groepen)
if os.path.exists(os.path.join(OUT, "vragenbank.json")):  # toets op maat uit de vragenbank (15 dec 2026: bij elk hoofdstuk met een bank)
    _vb = json.load(open(os.path.join(OUT, "vragenbank.json"), encoding="utf-8"))
    kaarten += ('<div class="ovgrid"><a class="ovcard" href="toets.html#maat"><span class="ster">★ ★★ ★★★</span><h3>Toets op maat</h3>'
                '<p>Kies zelf je onderwerpen en je niveau. %d onderwerpen, %d vragen.</p><span class="btn">Stel je toets samen →</span></a></div>' % (len(_vb["onderwerpen"]), len(_vb["vragen"])))
over = "" if any(g for g, _ in _groepen) else " De toetsen gaan over %s." % ov
if ROUTE:
    s = rep(s, '<section class="panel" id="toets" hidden>', '<section class="panel" id="route" hidden><div class="card pad"><div id="routeApp"><p class="muted">De oefenroute laadt…</p></div></div></section>\n<section class="panel" id="toets" hidden>')
    s = rep(s, "</body>", '<script src="../../nakijker.js"></script>\n<script src="../route.js"></script>\n<script>EcoRoute.mount({el:document.getElementById("routeApp"),map:%s,url:"route.json",nk:window.GV_NK,onchange:function(){if(window.ecoRenderNext)ecoRenderNext();}});</script>\n</body>' % json.dumps(name))
s = rep(s, '<section class="panel" id="toets" hidden>',
        '<section class="panel" id="toets" hidden>\n<div class="card pad otoets"><div class="eyebrow">Oefentoetsen</div><h2>Maak de toets hier, met klok en automatisch nakijken</h2>'
        '<p class="muted">Maak de toets zonder boek en zonder hulp, je rekenmachine mag. Bedragen, procenten en keuzes worden direct nagekeken met het nakijkblad van je docent; bij de uitlegvragen kijkt de AI mee. %s Werkt ook op de iPad.%s</p>'
        '%s%s</div>\n<div hidden>'
        % ("Kies je niveau: 1, 2 of 3 sterren." if isinstance(docx, str) or any(t.get("ster") for t in TJ["toetsen"].values()) else "Er zijn %d versies, met andere vragen." % len(TJ["toetsen"]), over, kaarten, papier))
s = rex(s, r"</section>(\s*<!-- FILMPJES -->)", r"</div></section>\g<1>", groepen=True)
s = rep(s, 'if(name==="toets")loadToets();', "")

# huisstijl van de site: zelfde kleuren en letters als economie.css en boekje 1; de pagina scrolt als geheel
s = rep(s, "</style>", """
/* ---------- huisstijl van de site (bouw-oefen.py) ---------- */
:root{--plum:#1f5f4e;--plum-2:#123a30;--berry:#b44147;--berry-soft:#ffe6e4;--bg:#f6f0e6;--card:#fffdf9;--ink:#201a14;--muted:#6f6556;--line:#e6dac4;
  --p1:#b44147;--p2:#22716a;--p3:#1f5f4e;--p4:#9a6418;--p5:#b44147;--p6:#22716a;--coral:#ff8d90;--teal:#2f8f86;--ochre:#b97a1f;--green:#1f5f4e;--green-fg:#f3efe0;--green-mu:#b9d6cb;
  --soft:#f4ecdf;--shadow:0 1px 2px rgba(31,95,78,.06),0 10px 28px rgba(31,95,78,.08);--r:20px;--ease-out:cubic-bezier(.23,1,.32,1);color-scheme:light}
/* donkere modus: dezelfde kleuren als economie.css */
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#15120d;--card:#1f1a13;--soft:#2a2319;--ink:#f3ecdd;--muted:#b2a68d;--line:#352c20;--berry:#ff9a9d;--on-berry:#1f1a13;--berry-soft:#3b2322;--plum:#8fd3bd;--green:#8fd3bd;--ok-soft:#183a2b;--bad-soft:#44201c;--warn-soft:#3d2f10;--shadow:0 1px 2px rgba(0,0,0,.3),0 10px 28px rgba(0,0,0,.35);color-scheme:dark}}
:root[data-theme="dark"]{--bg:#15120d;--card:#1f1a13;--soft:#2a2319;--ink:#f3ecdd;--muted:#b2a68d;--line:#352c20;--berry:#ff9a9d;--on-berry:#1f1a13;--berry-soft:#3b2322;--plum:#8fd3bd;--green:#8fd3bd;--ok-soft:#183a2b;--bad-soft:#44201c;--warn-soft:#3d2f10;--shadow:0 1px 2px rgba(0,0,0,.3),0 10px 28px rgba(0,0,0,.35);color-scheme:dark}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .fb.ok,:root:not([data-theme="light"]) .lubox.goed{color:#bfe9d3}:root:not([data-theme="light"]) .fb.no,:root:not([data-theme="light"]) .lubox.nognietgoed{color:#ffb3a7}:root:not([data-theme="light"]) .fb.mid,:root:not([data-theme="light"]) .lubox.bijna{color:#f6d78a}
  :root:not([data-theme="light"]) .olinks a.cta,:root:not([data-theme="light"]) .btn:not(.ghost):not(.soft){color:#3a1412}}
/* zachte overgang als een tabblad of oefening verschijnt */
.panel:not([hidden]),.lab:not([hidden]),#qCard>*,#rCard>*,#fCard>*,#luCard>*{animation:ofade .4s var(--ease-out)}
@keyframes ofade{from{opacity:0;transform:translateY(8px)}}
.olive{display:inline-block;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--berry-soft);color:var(--berry);margin-bottom:8px}.olive:empty{display:none}
#onext:empty+.btn{margin-left:0}
html,body{height:auto;font-family:Inter,system-ui,-apple-system,sans-serif}
h1,h2,h3,.chh,.vbtn b{font-family:Fraunces,Georgia,serif;letter-spacing:-.015em;color:var(--ink)}
h2{font-size:clamp(24px,2.8vw,32px);font-weight:700;line-height:1.08}
/* panelen zonder witte kaders, net als de leeromgeving: grote zwarte koppen op de beige achtergrond */
#lab>.card,#toets>.card,#route>.card,.hero .intro,.checkcard{background:transparent;border:0;box-shadow:none;padding-left:0;padding-right:0}
#lab>.card>.row h2,#toets>.card h2,.hero .intro h2,.checkcard h2{font-size:clamp(30px,4.4vw,50px);font-weight:700;line-height:1.02;margin-top:8px}
.blob,.coins{display:none}
.sub button,.filters button{background:var(--card);color:var(--ink);padding:8px 15px;font-size:14px}
.sub button[aria-selected=true],.filters button.on{background:var(--berry);border-color:var(--berry);color:var(--on-berry,#fff)}
.sub button[data-lab=home]{border-color:var(--ink);font-weight:800}
.sub{margin-bottom:22px}#labNav[hidden]{display:none}
.app{height:auto;min-height:0;max-width:none;padding:0;display:block}
main{overflow:visible;max-width:1180px;margin:0 auto;padding:28px max(16px,env(safe-area-inset-left,0px)) 64px}
.owrap{max-width:1180px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-left,0px))}
.onav{position:fixed;top:0;left:0;right:0;z-index:30;background:color-mix(in srgb,var(--plum-2) 94%,transparent);backdrop-filter:blur(10px);padding-top:env(safe-area-inset-top,0px)}
.onav .owrap{display:flex;align-items:center;justify-content:space-between;height:62px;gap:10px}
.onav .brand{font:700 19px Fraunces,Georgia,serif;color:var(--green-fg);text-decoration:none;white-space:nowrap}.onav .brand span{color:var(--coral)}.oshort{display:none}
.olinks{display:flex;gap:4px}
.olinks a{color:var(--green-fg);text-decoration:none;font-size:14px;font-weight:600;padding:8px 12px;border-radius:10px;white-space:nowrap}
.olinks a:hover{background:rgba(255,255,255,.12)}.olinks a.cta{background:var(--coral);color:#3a1412}
/* kop: dezelfde lichte band als de paragraafpagina's van de leeromgeving (groot nummer, titel, collage) */
.otop{background:color-mix(in srgb,var(--line) 38%,var(--bg));padding:calc(62px + env(safe-area-inset-top,0px) + 26px) 0 clamp(36px,6vw,64px)}
.oeyebrow{font-size:12.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--berry)}
.otop-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(28px,5vw,72px);align-items:center;margin-top:clamp(18px,3vw,34px)}
.onum{font:900 clamp(72px,11vw,140px)/.9 Fraunces,Georgia,serif;color:var(--berry)}
.otop h1{font-size:clamp(34px,4.6vw,52px);font-weight:700;line-height:1.05;margin:10px 0 12px}
.otop h1 em{font-style:italic;font-weight:600;color:var(--berry)}
.otop p{max-width:46ch;color:var(--muted);margin:0 0 22px;font-size:17px}.otop p a{color:var(--ink)}
.otop .prog{display:inline-flex;font-size:14px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 16px;color:var(--ink)}
.ring{width:58px;height:58px;background:conic-gradient(var(--berry) calc(var(--v)*1%),color-mix(in srgb,var(--line) 70%,transparent) 0)}.ring span{width:46px;height:46px;font-size:13px;background:var(--card);color:var(--ink)}
.ogal{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ogal img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:20px;box-shadow:0 14px 40px -24px rgba(18,58,48,.6)}
.ogal img:first-child{grid-column:1/-1;aspect-ratio:16/10}
@media (max-width:860px){.otop-in{grid-template-columns:1fr;gap:18px;margin-top:14px}.otop{padding-bottom:22px}.onum{font-size:clamp(56px,14vw,80px)}.otop p{font-size:16px;margin-bottom:14px}
  .ogal{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -16px;padding:0 16px 4px}.ogal::-webkit-scrollbar{display:none}
  .ogal img,.ogal img:first-child{flex:0 0 min(60%,240px);width:auto;min-width:0;aspect-ratio:4/3;scroll-snap-align:start;grid-column:auto}}
/* tabbladen: grote knoppen; op het overzicht met uitleg en even breed, elders compact en vast onder de nav */
.otabs{position:sticky;top:calc(62px + env(safe-area-inset-top,0px));z-index:20;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);padding:12px 0}
.ostart .otabs{position:static;padding:22px 0}
.otabs nav.tabs{background:none;border:0;padding:0;gap:12px;flex-wrap:nowrap}
.otabs nav.tabs button{flex:none;justify-content:flex-start;gap:12px;color:var(--ink);border-radius:18px;border:1.5px solid var(--line);background:var(--card);padding:10px 22px 10px 10px;font-size:18px;font-weight:800;text-align:left;transition:border-color .16s,background .16s,transform .16s var(--ease-out)}
.ostart .otabs nav.tabs button{flex:1 1 0;min-width:0;padding:14px 18px 14px 14px;box-shadow:var(--shadow)}
.otabs nav.tabs button:hover{border-color:var(--berry);background:var(--card);color:var(--ink)}
.otabs nav.tabs button:active{transform:scale(.98)}
.otabs nav.tabs button[aria-selected=true]{background:var(--berry);border-color:var(--berry);color:var(--on-berry,#fff);box-shadow:none}
.otabs nav.tabs button .i{width:42px;height:42px;padding:10px;border-radius:13px;background:var(--berry-soft);color:var(--berry)}
.otabs nav.tabs button[aria-selected=true] .i{background:rgba(255,255,255,.2);color:#fff}
nav.tabs button span{display:flex!important;flex-direction:column;line-height:1.15;min-width:0}
.otabs small{display:none;font:500 14px/1.3 Inter,system-ui,sans-serif;color:var(--muted);margin-top:4px;white-space:normal}
.ostart .otabs small{display:block}
.otabs button[aria-selected=true] small{color:var(--on-berry,#fff);opacity:.9}
/* keuzemenu van het oefenlab */
.olabtx{max-width:640px;color:var(--muted);font-size:17px;margin:-4px 0 22px}
.olab{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
.otile{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;padding:22px 22px 20px;border:1.5px solid var(--line);border-top:6px solid var(--c);border-radius:22px;background:var(--card);color:var(--ink);box-shadow:var(--shadow);font:inherit;cursor:pointer;transition:border-color .16s,transform .16s var(--ease-out)}
.otile:hover{border-color:var(--c);transform:translateY(-2px)}.otile:active{transform:scale(.98)}
.otile .ok{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}
.otile h3{font-size:26px;font-weight:700;margin:0}.otile p{margin:0 0 10px;color:var(--muted);font-size:15px;flex:1}
.otile .ogo{font-weight:800;color:var(--c)}
/* paragraafkaarten: foto met donkere laag en gekleurd nummer, zoals op de hoofdstukpagina */
.pcard .band{height:130px;background:var(--plum-2);overflow:hidden;isolation:isolate}
.pcard .band img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .6s var(--ease-out)}
.pcard:hover .band img{transform:scale(1.06)}
.pcard .band:after{inset:0;width:auto;height:auto;border-radius:0;z-index:-1;background:linear-gradient(0deg,rgba(12,30,25,.88),rgba(12,30,25,.12) 75%)}
.pcard .band b{font:900 44px/1 Fraunces,Georgia,serif;color:var(--c)}
.pcard{background:var(--card)}.pcard .body h3{font-size:21px}
.btn{border-radius:999px;padding:11px 18px;background:var(--coral);color:#3a1412}
.btn.ghost{background:var(--card)}
.card{border-radius:var(--r)}
.otoets{margin-bottom:16px}.otoets>p{max-width:720px}
.ogroep{font-size:clamp(20px,2.6vw,26px);margin:26px 0 -4px}
.ovgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px;margin:18px 0 14px}
.ovcard{display:flex;flex-direction:column;gap:6px;padding:20px;border:1.5px solid var(--line);border-radius:22px;background:var(--card);text-decoration:none;color:var(--ink);transition:border-color .16s,transform .16s var(--ease-out)}
.ovcard:hover{border-color:var(--berry)}.ovcard:active{transform:scale(.98)}
.ovcard .ster{color:var(--p4);font-size:22px;letter-spacing:3px}.ovcard h3{font-size:24px;margin:0}.ovcard p{margin:0 0 12px;color:var(--muted);font-size:14px}
.ovcard .btn{margin-top:auto;align-self:flex-start}
.opapier{font-size:14px}.opapier a{color:var(--ink)}
.ofoot{background:var(--plum-2);color:var(--green-mu);font-size:13px;padding:22px 0 34px}
.ofoot .owrap{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
@media (max-width:900px){.ostart .otabs small{display:none}.ostart .otabs nav.tabs button{padding:10px 12px 10px 10px}}
@media (max-width:560px){.ofull,.olinks a:not(.cta):first-child{display:none}.oshort{display:inline}.olinks a{padding:8px 8px;font-size:13px}
  .otabs nav.tabs{gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}.otabs nav.tabs::-webkit-scrollbar{display:none}.otabs nav.tabs button,.ostart .otabs nav.tabs button{flex:1 0 auto;justify-content:center;padding:8px 10px;font-size:14px;gap:6px;border-radius:14px}
  .otabs nav.tabs button .i{width:30px;height:30px;padding:6px;border-radius:9px}}
@media (max-width:400px){.otabs nav.tabs button .i{display:none}}
</style>""")

# Edu-Racer: alleen bij hoofdstukken met een racer.html (gebouwd door bouw-racer.py) een tegel bij de games.
# Het spel draait als losse pagina in een iframe; uit beeld (ander tabblad, weggescrold) gaat het op pauze.
# Deep link #lab/racer opent het spel meteen.
if os.path.exists(os.path.join(OUT, "racer.html")) and 'data-game="racer"' not in s:
    RJ = os.path.join(OUT, "bron", "racer.json")
    RC = json.load(open(RJ, encoding="utf-8")) if os.path.exists(RJ) else {}
    doel = RC.get("instellingen", {}).get("doelTankstops", 7)
    em = "<em>Theorie + rekenen</em>" + ("<em>%s</em>" % RC["melding"] if RC.get("melding") else "")
    tegel = ("'<button class=\"gtile\" data-game=\"racer\"><span class=\"gico\" aria-hidden=\"true\">🏎️</span><b>Edu-Racer</b>"
             "<span>Race over de weg, ontwijk auto\\'s en overstekers, en tank bij met goede antwoorden. Haal jij alle %d tankstops?</span>%s</button>'+\n" % (doel, em))
    m = re.search(r"\n'<button class=\"gtile\" data-game=\"memory\">[^\n]*\n", s)
    assert m, "memory-tegel niet gevonden"
    s = s[:m.end()] + tegel + s[m.end():]
    s = rep(s, 'f.srcdoc=window.EDU_RACER_HTML||"<p>Het spel kon niet laden.</p>";',
            'f.src="racer.html";\n'
            '  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){\n'
            '    if(!f.isConnected){io.disconnect();return;}\n'
            '    if(!es[es.length-1].isIntersecting){try{var w=f.contentWindow;w.document.dispatchEvent(new w.KeyboardEvent("keydown",{key:"p"}));}catch(e){}}\n'
            '  });io.observe(f);}')
    s = rep(s, '  else if(h[1])showLab(h[1]);}', '  else if(h[1]==="racer"){showLab("games");startRacer();}\n  else if(h[1])showLab(h[1]);}')
    # donkere tekst op de lichte tegel (wit op geel/koraal is slecht leesbaar)
    s = rep(s, "</style>", ".gtile[data-game=racer]{color:#3a1412}.gtile em+em{margin-top:0}\n</style>")

# Vellesan Freeride 3D (snowboardgame, snowboard/nieuw/): een tegel bij de games van de hoofdstukken met een eigen vragenset
# (gebouwd door snowboard/bouw.py uit de vragenbank). Een link: het spel opent op een eigen pagina, met de vragen van dit hoofdstuk.
POEDERRIT = {"j2h3": "e2h3", "j3h3": "e3h3", "j4h5": "e4se2&h=H5", "j4h6": "e4se2&h=H6", "j3h7": "e4se2&h=H7", "j3vh2": "e3vh2"}
if name in POEDERRIT and 'class="gtile gsneeuw"' not in s:
    tegel = ("'<a class=\"gtile gsneeuw\" href=\"../../snowboard/nieuw/index.html?set=%s\"><span class=\"gico\" aria-hidden=\"true\">🏂</span><b>Vellesan Freeride 3D</b>"
             "<span>Snowboard over de berg. Na elke minuut 5 vragen over dit hoofdstuk, en onderweg de Super G en de lawine.</span><em>3D-game</em></a>'+\n" % POEDERRIT[name])
    m = re.search(r"\n'<button class=\"gtile\" data-game=\"memory\">[^\n]*\n", s)
    assert m, "memory-tegel niet gevonden"
    s = s[:m.end()] + tegel + s[m.end():]
    s = rep(s, "</style>", ".gtile.gsneeuw{background:linear-gradient(135deg,#173f73,#1f5f4e);text-decoration:none}\n</style>")

# Edu-Racer die in de pagina zelf zit (window.EDU_RACER_HTML, j2h1 en j2h2): de motor komt altijd uit racer/sjabloon.html,
# zodat dit spel dezelfde verbeteringen krijgt als de andere racers (3D-beeld uit racer3d/, schansen; 18 dec 2026).
# De vragen, sorteersets en instellingen bovenin het spel blijven zoals de docent ze maakte. Het 3D-beeld laadt met
# ../../racer3d/: een srcdoc-frame zoekt paden vanaf deze pagina (economie/<map>/oefen.html).
m = re.search(r'window\.EDU_RACER_HTML=("(?:[^"\\]|\\.)*")', s)
if m:
    spel = json.loads(m.group(1))
    sj = open(os.path.join(ECO, "racer", "sjabloon.html"), encoding="utf-8").read()
    MOTOR = "// ===== VANAF HIER NIETS AANPASSEN ====="
    i = spel.index(MOTOR); j = spel.index("</script>", i)
    a = sj.index(MOTOR); b = sj.index("</script>", a)
    spel = spel[:i] + sj[a:b] + spel[j:]
    MOD = re.compile(r'<script type="module" src="[^"]*racer3d/racer3d\.js[^"]*"></script>\n')
    spel = MOD.sub("", spel)
    k = spel.rindex("</body>")
    spel = spel[:k] + MOD.search(sj).group(0) + spel[k:]
    s = s[:m.start(1)] + json.dumps(spel, ensure_ascii=False).replace("<", "\\u003c") + s[m.end(1):]

for gone in ["Plus+Jakarta", 'data-tab="les"', 'data-tab="films"', 'class="top"']:
    assert gone not in s, gone
# onderdeel.js: vaste balk terug naar het Oefenlab als de leerling via een SE-pagina komt (?od= of ?vse=)
ODJS = '<script src="../onderdeel.js?v=20261212f"></script>\n'
k = s.rfind("</body>")
if "onderdeel.js" not in s and k >= 0:
    s = s[:k] + ODJS + s[k:]
open(os.path.join(OUT, "oefen.html"), "w", encoding="utf-8").write(s)
print("economie/%s/oefen.html" % name, len(s), "tekens; data.json:", len(pars), "paragrafen,", len(cards), "begrippen,", len(films), "filmpjes")
