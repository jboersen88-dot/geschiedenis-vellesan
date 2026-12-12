# Hulp voor de vragenbank van H5 (4 mavo): namen en bedragen. Zelfde opzet als economie/j3h3/bron/vbhulp.py.
import random
from decimal import Decimal as D

NAMEN = [("Aya", "zij"), ("Bram", "hij"), ("Chantal", "zij"), ("Daan", "hij"), ("Esra", "zij"), ("Finn", "hij"), ("Giulia", "zij"),
         ("Hamza", "hij"), ("Iris", "zij"), ("Jesse", "hij"), ("Kim", "zij"), ("Lars", "hij"), ("Merel", "zij"), ("Noor", "zij"),
         ("Olaf", "hij"), ("Priya", "zij"), ("Ruben", "hij"), ("Sanne", "zij"), ("Thijs", "hij"), ("Vince", "hij"), ("Wendy", "zij"),
         ("Yasin", "hij"), ("Zeynep", "zij"), ("Anna", "zij"), ("Boaz", "hij"), ("Dunya", "zij"), ("Eline", "zij"), ("Fedor", "hij"),
         ("Hanna", "zij"), ("Ivo", "hij"), ("Jill", "zij"), ("Koen", "hij"), ("Lotte", "zij"), ("Milan", "hij"), ("Naomi", "zij"),
         ("Otis", "hij"), ("Romy", "zij"), ("Sem", "hij"), ("Tess", "zij"), ("Vera", "zij"), ("Willem", "hij"), ("Yara", "zij")]


class P:
    """Een persoon in een opgave, met de goede voornaamwoorden."""
    def __init__(self, naam, vnw):
        self.n = naam
        self.hij = vnw
        self.Hij = vnw.capitalize()
        self.zijn = "zijn" if vnw == "hij" else "haar"
        self.Zijn = self.zijn.capitalize()
        self.hem = "hem" if vnw == "hij" else "haar"


def personen(seed, k):
    r = random.Random(seed)
    return [P(*x) for x in r.sample(NAMEN, k)]


def cent(r, lo, hi, stap=1):
    """Een bedrag tussen lo en hi euro, in centen (stap in centen)."""
    c = r.randrange(int(round(lo * 100)) // stap, int(round(hi * 100)) // stap + 1) * stap
    return D(c) / 100


def heel(r, lo, hi, stap=1):
    return D(r.randrange(lo // stap, hi // stap + 1) * stap)
