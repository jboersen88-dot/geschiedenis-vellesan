# Hulp voor de vragenbank van H3: namen (andere dan in de kant-en-klare toetsen) en bedragen.
import random
from decimal import Decimal as D

NAMEN = [("Anouk", "zij"), ("Bilal", "hij"), ("Chloé", "zij"), ("Dex", "hij"), ("Elif", "zij"), ("Gijs", "hij"), ("Hira", "zij"),
         ("Ilias", "hij"), ("Jade", "zij"), ("Kai", "hij"), ("Luuk", "hij"), ("Maud", "zij"), ("Nadia", "zij"), ("Owen", "hij"),
         ("Puck", "zij"), ("Quinten", "hij"), ("Rosa", "zij"), ("Stijn", "hij"), ("Tara", "zij"), ("Umut", "hij"), ("Vera", "zij"),
         ("Wout", "hij"), ("Youssef", "hij"), ("Zoë", "zij"), ("Amira", "zij"), ("Cas", "hij"), ("Dewi", "zij"), ("Emre", "hij"),
         ("Floor", "zij"), ("Hugo", "hij"), ("Isa", "zij"), ("Jens", "hij"), ("Lieke", "zij"), ("Nina", "zij"), ("Pim", "hij"),
         ("Rayan", "hij"), ("Selin", "zij"), ("Teun", "hij"), ("Yfke", "zij"), ("Zara", "zij"), ("Mats", "hij"), ("Esmee", "zij")]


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
