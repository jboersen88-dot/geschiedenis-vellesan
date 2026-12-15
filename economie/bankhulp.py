# Hulp voor de vragenbanken die op 15 dec 2026 bij de overige hoofdstukken kwamen (toets op maat en de oefentoetsen van 1, 2 en 3 sterren).
# Een hoofdstuk schrijft <map>/bron/vragen.py met onderwerpen en vragen en roept maak() aan. Zie j4h7/bron/vragen.py.
import json, os, re, sys
from decimal import Decimal as D
from vragenbank import Bank, num, keuze, deel, open_, g, eu, ek, pc, rnd, dec

ECO = os.path.dirname(os.path.abspath(__file__))


def quiz(b, map_, ond, app=None):
    """De meerkeuzevragen van de quiz in de oefenomgeving (bron/lesapp.json, BANK) ook in de vragenbank.
    ond: per quizvraag het onderwerp ("netto", of "netto:2" voor 2 sterren), of None om hem over te slaan.
    app: bij een hoofdstuk zonder lesapp.json de oude lesapp in apps/ (var BANK=[...])."""
    if app:
        L = json.loads(re.search(r"var BANK=(\[.*?\]);\n", open(os.path.join(ECO, "apps", app), encoding="utf-8").read(), re.S).group(1))
    else:
        L = json.load(open(os.path.join(ECO, map_, "bron", "lesapp.json"), encoding="utf-8"))["BANK"]
    assert len(L) == len(ond), (len(L), len(ond))
    for (par, v, o, u), k in zip(L, ond):
        if k:
            k, _, s = k.partition(":")
            b.mc(k, int(s or 1), v, o[0], o[1:], u)


def reken(b, ond, s, titel, tekst, delen, tabel=None):
    """delen = [(vraag, antwoord, label, eenheid, uitwerking)]; antwoord als Decimal of getal. Eenheid "€", "%" of een woord."""
    ds = []
    for i, (v, a, lab, eenh, uitw) in enumerate(delen):
        tol = 0.005 if eenh == "€" else 0.05 if eenh == "%" else 0.5 if dec(a) == dec(a).to_integral_value() else 0.005
        ds.append(deel("abcdefgh"[i] if len(delen) > 1 else "", v, [num(a, lab, eenh, tol=tol)], uitw))
    return b.reken(ond, s, titel, ds, tekst=tekst, tabel=tabel)


def strikt(b, ond, s, titel, tekst, delen, tabel=None):
    """Als reken(), maar alleen het precies afgeronde antwoord is goed: voor vragen waarin het afronden zelf wordt getoetst."""
    ds = [deel("abcdefgh"[i] if len(delen) > 1 else "", v, [num(a, lab, eenh, tol=0.0001)], uitw) for i, (v, a, lab, eenh, uitw) in enumerate(delen)]
    return b.reken(ond, s, titel, ds, tekst=tekst, tabel=tabel)


def keuzes(b, ond, s, titel, opdracht, cats, sits, uitleg, tekst="", waarom=None):
    return b.indeel(ond, s, titel, opdracht, cats, sits, uitleg, tekst=tekst, waarom=waarom)


def maak(map_, hoofdstuk, titel, pars, onderwerpen, vul, sterren=True, minimum=0):
    """Bouwt <map>/vragenbank.json en <map>/bron/sterren.json (sterren=False: alleen de vragenbank, het hoofdstuk heeft al sterrentoetsen)."""
    b = Bank(map_, hoofdstuk, titel, pars, onderwerpen)
    vul(b)
    hier = os.path.join(ECO, map_)
    b.schrijf(os.path.join(hier, "vragenbank.json"), sterren=os.path.join(hier, "bron", "sterren.json") if sterren else None, minimum=minimum)
    return b
