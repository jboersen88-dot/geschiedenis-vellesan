# Bouwt boekje-2/app.html uit de leeromgeving van boekje 1 (../app.html) met de inhoud uit data-bron.py.
# Gebruik: python3 -I boekje-2/bouw.py   (vanuit de root van de repo)
import json, re, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, "app.html"), encoding="utf-8").read()
ns = {}
exec(open(os.path.join(ROOT, "boekje-2", "data-bron.py"), encoding="utf-8").read(), ns)

def set_var(s, name, value):
    m = re.search(r"var\s+" + name + r"\s*=\s*", s)
    assert m, name
    v, end = json.JSONDecoder().raw_decode(s, m.end())
    return s[:m.end()] + json.dumps(value, ensure_ascii=False) + s[end:]

s = src
for name in ["PARS", "GOALS", "CHK", "CARDS", "BANK", "TL", "CG", "SORT", "MAT"]:
    s = set_var(s, name, ns[name])
nv = {}
exec(open(os.path.join(ROOT, "tools", "niveau.py"), encoding="utf-8").read(), nv)
s = set_var(s, "BANKLV", nv["niveaus"](ns["BANK"]))  # Basis/Uitdaging per vraag
s = set_var(s, "NORIG", {k: len(v) for k, v in ns["GOALS"].items()})
s = set_var(s, "VERS", [])
s = set_var(s, "FILMS", [])
# dia's van boekje 2: slides/SZ<n>/ (hoofdstuk H<n>); aantallen en klikstappen staan in presenteer.html (DECK2, STEPS2)
pres = open(os.path.join(ROOT, "presenteer.html"), encoding="utf-8").read()
def get_var(s, name):
    m = re.search(r"var\s+" + name + r"\s*=\s*", s)
    assert m, name
    return json.JSONDecoder().raw_decode(s, m.end())[0]
s = set_var(s, "DECK", get_var(pres, "DECK2"))
s = set_var(s, "STEPS", get_var(pres, "STEPS2"))
s = s.replace("</style>", "@media (max-width:480px){.deck-bar{flex-wrap:wrap}.deck-prog{flex:1 1 40%}}\nbutton[data-tab=films]{display:none!important}\n</style>", 1)  # balk onder de dia past anders niet op een telefoon
for a, b in [('return "slides/"+h+"/"+nn', 'return "../slides/SZ"+h.slice(1)+"/"+nn'),
             ("presenteer.html?h='+h+'", "../presenteer.html?b=2&amp;h='+h+'"),
             ('"deck-"+h', '"deck2-"+h'), ('"deck-"+p.id', '"deck2-"+p.id')]:  # eigen sleutel: H1 van boekje 1 is een ander deck
    assert s.count(a) == 1, a
    s = s.replace(a, b)
s = re.sub(r"/\*SEL\*/var SEL=.*?;/\*ENDSEL\*/", "/*SEL*/var SEL={};/*ENDSEL*/", s, flags=re.S)
for a, b in [("Kies paragraaf", "Kies hoofdstuk")]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
s = s.replace('var KEY="gs3-ind-app-v1"', 'var KEY="gs3-szv-app-v1"')
assert "var BOEKJE=1;" in s
s = s.replace("var BOEKJE=1;", "var BOEKJE=2;", 1)  # voortgangscode: boekje 2
assert "var MAAT=1;" in s
s = s.replace("var MAAT=1;", "var MAAT=0;", 1)  # toets op maat bestaat alleen voor boekje 1 (de Worker kent alleen die lesstof)

# lokale beelden en pagina's naast Drive-ID's (THUMB en VIEW in app.html kennen lokale paden zelf)
s = s.replace('var LNK=function(x){', 'var LNK=function(x){if(/\\.html/.test(x))return x;', 1)
assert "/\\.html/.test(x)" in s and s.count("/[\\/.]/.test(id)") == 2

assert '["f1","f2","rb","st","db"].map(' in s
s = s.replace('["f1","f2","rb","st","db"].map(', 'Object.keys(MAT).map(')

# (VERS is leeg: loadToets verbergt de PDF-links zelf)

# geen PowerPoint (die maakt de docent zelf)
assert "Nog geen presentatie voor '+h+'." in s
s = s.replace("Nog geen presentatie voor '+h+'.", "📽️ De PowerPoint van dit hoofdstuk volgt.")
s = s.replace("</style>", "#lOpen[hidden]{display:none}#lViewer .ph{position:static;display:block;padding:34px 18px;text-align:center;border-radius:16px;background:color-mix(in srgb,var(--plum) 8%,var(--card));color:var(--muted);opacity:1;border:1.5px dashed var(--line)}\n</style>", 1)
s = s.replace('document.getElementById("lOpen").href=VIEW(p.file);',
              'document.getElementById("lOpen").href=VIEW(p.file);document.getElementById("lOpen").hidden=!p.file;')

# teksten
s = s.replace("<title>Leeromgeving · De industriële samenleving</title>", "<title>Leeromgeving · Sociale zekerheid en verzorgingsstaat</title>")
s = s.replace("Geschiedenis · jaar 3 · mavo · boekje 1", "Geschiedenis · jaar 3 · mavo · boekje 2")
s = s.replace("Van spinnewiel tot supermarkt.", "Van liefdadigheid tot verzorgingsstaat.")
s = s.replace("Engeland · Nederland · sociale kwestie · welvaart", "Armenzorg · crisis · verzorgingsstaat · toekomst")
s = s.replace("Boekje 1 · SE 1", "Boekje 2")
s = re.sub(r"Alles voor het boekje De industriële samenleving op één plek:[^<]*",
           "Alles voor het boekje Sociale zekerheid en verzorgingsstaat op één plek: leerdoelen om af te vinken, begrippen, een tijdlijn, oorzaak en gevolg, een vraagbank, games, de Kijkwijzer spotprenten, onderzoeksopdrachten, twee oefentoetsen en de examentraining.", s)
s = s.replace("De industriële samenleving", "Sociale zekerheid en verzorgingsstaat")
s = re.sub(r"background-image:url\(https://drive\.google\.com/thumbnail\?id=[^)]*\)", "background-image:url(../img/flow/arbeidsbeurs.jpg)", s, count=1)
s = s.replace('href="boekje-1.html"', 'href="index.html"')
assert s.count('<a class="brand" href="index.html"') == 1
s = s.replace('<a class="brand" href="index.html"', '<a class="brand" href="../index.html"')  # merk naar de startpagina van de site

# oefentoetsen van boekje 1 vervangen door die van boekje 2 plus de examentraining (kaarten zoals in de oefenomgeving van economie)
def tkaart(href, img, ey, t, meta, go="Maak de toets"):
    return ('        <a class="tcard" href="%s"><span class="timg"><img src="%s" alt="" loading="lazy"></span><span class="tbody"><span class="eyebrow">%s</span><b>%s</b><span class="tmeta">%s</span><span class="tgo">%s <svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></span></span></a>\n'
            % (href, img, ey, t, meta, go))
s, n_t = re.subn(r'      <div class="tgrid">\n.*?      </div>\n', lambda m: '      <div class="tgrid">\n'
           + tkaart("toets.html?t=a", "img/flow/sz-toets-bureau.jpg", "Oefentoets A", "H1 t/m H4", "25 vragen · 60 minuten")
           + tkaart("toets.html?t=b", "img/flow/sz-loongolf-s.webp", "Oefentoets B", "Andere vragen, met een bron", "21 vragen · 55 minuten")
           + tkaart("examentraining.html", "img/flow/sz-aow-1957.jpg", "Examentraining", "Vragen met bronnen", "11 vragen · één vraag tegelijk", "Begin")
           + '      </div>\n', s, flags=re.S)
assert n_t == 1
s = s.replace("<h2>Test jezelf met de klok</h2>", "<h2>Twee oefentoetsen en de examentraining</h2>")
s = s.replace("Maak de toets zonder boek en zonder hulp. Keuzevragen worden direct nagekeken. Bij open vragen kijkt de AI mee.",
              "Maak de toets zonder boek. Keuzevragen worden direct nagekeken. Bij open vragen kijkt de AI mee, of je kijkt zelf na.")

# games die alleen boekje 1-vragen hebben weglaten; kaart en beeldquiz passen bij H2
s = re.sub(r'<a class="gtile" href="nakijken\.html".*?</a>', "", s, flags=re.S)
# de racer blijft: boekje-2/racer.html wordt gebouwd door boekje-2/bouw-racer.py met de vragen van boekje 2
assert os.path.exists(os.path.join(ROOT, "boekje-2", "racer.html")), "draai eerst boekje-2/bouw-racer.py"
# de snowboardgame staat een map hoger en krijgt de vragen van boekje 2 (snowboard/bouw.py)
assert s.count('href="snowboard/index.html?set=g1"') == 1
s = s.replace('href="snowboard/index.html?set=g1"', 'href="../snowboard/index.html?set=g2"')
# Doe-boek H4 (boekje 1) wordt Doe-boek H1 t/m H4 van boekje 2 (boekje-2/doeboek.html?h=1|2|3|4, data in boekje-2/data/doeboek-hN.js)
def doeboek_tegel(h):
    d = open(os.path.join(ROOT, "boekje-2", "data", f"doeboek-h{h}.js"), encoding="utf-8").read()
    titel = re.search(r'titel:"([^"]+)"', d).group(1)
    n = len(re.findall(r"\{n:\d+,b:\d+,", d))
    blokken = len(re.findall(r"\{t:\"[^\"]+\",p:", d))
    return (f'<a class="gtile" href="doeboek.html?h={h}"><span class="gico">📘</span><b>Doe-boek H{h}: {titel}</b>'
            f'<span>Het hele doe-boek online: {n} vragen in {blokken} blokken, met controle en AI-feedback. Zonder downloaden.</span></a>')
s = re.sub(r'<a class="gtile" href="doeboek\.html".*?</a>', lambda m: "\n          ".join(doeboek_tegel(h) for h in (1, 2, 3, 4)), s, count=1, flags=re.S)
s = re.sub(r'<a class="gtile" href="verhaal\.html".*?</a>', "", s, flags=re.S)
s, n_b1 = re.subn(r'<a class="gtile" href="boekje-2/doeboek\.html\?b=1[^"]*".*?</a>\s*', "", s, flags=re.S)  # doe-boek H3 van boekje 1 hoort niet in boekje 2
assert n_b1 == 3
assert s.count("doeboek.html?h=") == 4
s = s.replace('href="kaart.html"', 'href="../kaart.html"').replace('href="beeldquiz.html"', 'href="../beeldquiz.html"')
assert s.count("toets.html?t=") == 2
for gone in ["nakijken.html", "toets.html?t=t"]:
    assert gone not in s, gone

# lokale paden van de root (scripts, pagina's, data) laten wijzen naar ../ als boekje 2 ze zelf niet heeft
B2 = os.path.join(ROOT, "boekje-2")
def fix_path(m):
    attr, path = m.group(1), m.group(2)
    bare = path.split("?")[0].split("#")[0]
    if (not bare or ":" in bare or "+" in bare or "'" in bare or bare.startswith(("../", "/", "#"))
            or os.path.exists(os.path.join(B2, bare)) or not os.path.exists(os.path.join(ROOT, bare))):
        return m.group(0)
    return f'{attr}="../{path}"'
s = re.sub(r'(src|href)="([^"]+)"', fix_path, s)

open(os.path.join(ROOT, "boekje-2", "app.html"), "w", encoding="utf-8").write(s)
print("boekje-2/app.html", len(s), "tekens")
