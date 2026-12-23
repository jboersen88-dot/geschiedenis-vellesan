/* Missie Vellesan: korte uitlegfilmpjes vóór elk spel. Geen videobestanden: de scènes zijn getekend en bewegen in de app.
   films[type] = [[zin, [ding, ...]], ...]. Een ding is [inhoud, [[tijd, x, y, schaal, zicht, draai], ...], klasse].
   tijd 0 tot 1 binnen de scène; x en y in procenten van het beeld; schaal, zicht (0 of 1) en draai (graden) mogen weg.
   Inhoud: een emoji, "#tekst" (kaartje), "%bestand" (foto) of "<svg" (tekening). "DIER" wordt het dier van de speler. */
(function () {
  "use strict";
  var DUUR = 2900;
  function T(t, x, y, kl) { return ["#" + t, [[0, x, y]], kl || ""]; }                         // stilstaand kaartje
  function E(t, x, y, s) { return [t, [[0, x, y, s || 1]]]; }                                    // stilstaande emoji
  function in_(ding, t) { var k = ding[1][0]; ding[1] = [[0, k[1], k[2], 0.4, 0], [t, k[1], k[2], 0.4, 0], [t + 0.08, k[1], k[2], (k[3] || 1) * 1.15, 1], [t + 0.14, k[1], k[2], k[3] || 1, 1]]; return ding; }   // verschijnt op tijd t
  function uit(ding, t) { var k = ding[1][0]; ding[1] = [[0, k[1], k[2], k[3] || 1, 1], [t, k[1], k[2], k[3] || 1, 1], [t + 0.05, k[1], k[2], k[3] || 1, 0]]; return ding; }                                      // verdwijnt op tijd t
  /* de hand: [tijd, x, y] = daarheen; een vierde waarde 1 = daar tikken */
  function hand() {
    var k = []; [].forEach.call(arguments, function (p) { k.push([p[0], p[1] + 3, p[2] + 13]); if (p[3]) { k.push([p[0] + 0.05, p[1] + 3, p[2] + 9, 0.78]); k.push([p[0] + 0.11, p[1] + 3, p[2] + 13]); } });
    return ["👆", k];
  }
  var DRAAD = "<svg viewBox='0 0 64 64'><rect x='2' y='2' width='60' height='60' rx='12' fill='#22315f'/><path d='M2 32H62' stroke='#ffe14f' stroke-width='11'/></svg>";
  var V = "<svg viewBox='0 0 64 64'><path d='M12 8L32 56L52 8' fill='none' stroke='#fff' stroke-width='19' stroke-linejoin='round' stroke-linecap='round'/><path d='M12 8L32 56L52 8' fill='none' stroke='#f39200' stroke-width='12' stroke-linejoin='round' stroke-linecap='round'/></svg>";
  var LAMP = "<svg viewBox='0 0 64 64'><circle cx='32' cy='32' r='31' fill='#fff3b0' opacity='.35'/></svg>";
  var RING = "<svg viewBox='0 0 64 64'><circle cx='32' cy='32' r='28' fill='none' stroke='#fff' stroke-width='5'/></svg>";
  var LIJN = "<svg viewBox='0 0 64 64'><path d='M4 46C16 6 28 60 40 24S58 20 60 30' fill='none' stroke='#ff8d90' stroke-width='7' stroke-linecap='round'/></svg>";
  var RINGNET = "<svg viewBox='0 0 64 64'><rect x='6' y='2' width='52' height='34' rx='3' fill='#fff'/><rect x='22' y='14' width='20' height='15' fill='none' stroke='#e50063' stroke-width='3'/><path d='M16 36l6 22M48 36l-6 22M27 36l2 22M37 36l-2 22M18 44h28M21 52h22' stroke='#cbd5e1' stroke-width='2'/><rect x='13' y='33' width='38' height='5' rx='2.5' fill='#f39200'/></svg>";
  function danser(m) { return function () { var c = document.createElement("canvas"); c.width = 260; c.height = 260; c.style.cssText = "width:150px;height:150px;display:block"; if (window.Danser) Danser.teken(c.getContext("2d"), Danser.moves[m], 130, 245, 215, "🦊"); return c; }; }

  var films = {
    beeldquiz: (function () {   // Flits: de foto zit achter tegels die een voor een wegklappen
      function tegels(welke, van, tot) {   // de tegels die nog dicht zijn, te zien van tijd `van` tot tijd `tot`
        var s = "<svg viewBox='0 0 64 64'>" + welke.map(function (k) { return "<rect x='" + (-60 + (k % 3) * 61.4) + "' y='" + (-30 + Math.floor(k / 3) * 62) + "' width='61.4' height='62' fill='#18224a' stroke='#3a4a86' stroke-width='1.5'/>"; }).join("") + "</svg>";
        return [s, van ? [[0, 50, 45, 1, 0], [van, 50, 45, 1, 0], [van + 0.02, 50, 45, 1, 1], [tot, 50, 45, 1, 1], [tot + 0.04, 50, 45, 1, 0]] : [[0, 50, 45, 1, 1], [tot, 50, 45, 1, 1], [tot + 0.04, 50, 45, 1, 0]]];
      }
      var foto = ["%img/quiz/werkplaats.jpg", [[0, 50, 45]]];
      return [["De foto zit verstopt. Hij gaat stukje voor stukje open.", [foto, tegels([0, 1, 2, 3, 4, 5], 0, 0.2), tegels([1, 2, 3, 4], 0.2, 0.42), tegels([1, 4], 0.42, 0.64), tegels([4], 0.64, 0.84)]],
        ["Weet je wat het is? Tik snel! Dan krijg je meer punten.", [uit(T("100", 50, 20, "kleur"), 0.3), in_(uit(T("80", 50, 20, "kleur"), 0.62), 0.3), T("Aula", 27, 58), T("Werkplaats", 68, 58, "goed"), hand([0, 86, 92], [0.5, 68, 60, 1], [1, 68, 60]), in_(T("+80", 50, 20, "goed"), 0.64)]],
        ["Fout getikt? Dat kost punten.", [T("Aula", 34, 50, "mis"), in_(T("−40", 70, 40, "kleur"), 0.3), ["👆", [[0, 37, 63], [1, 37, 63]]]]]];
    })(),
    scherm: [["Zoek jouw klas en het uur op het scherm.", [T("1A  B05", 50, 22), T("1B  B03", 50, 48, "kleur"), T("1C  B16", 50, 74), ["👀", [[0, 18, 22], [0.5, 18, 48], [1, 18, 48]]]]],
      ["Tik op de goede deur. Snel, de bel gaat!", [E("🚪", 25, 45, 1.3), T("B05", 25, 80), E("🚪", 72, 45, 1.3), T("B03", 72, 80, "goed"), hand([0, 45, 70], [0.4, 72, 45, 1], [1, 72, 45]), ["DIER", [[0, 10, 60, 0.9], [0.55, 10, 60, 0.9], [0.9, 72, 48, 0.9]]]]]],
    kluisjacht: [["Zoek de kaarten op de echte kluisjes.", [E("🗄️", 30, 45, 1.3), E("🗄️", 70, 45, 1.3), ["DIER", [[0, 8, 78], [1, 88, 78]]], in_(T("?", 70, 40, "kleur"), 0.6)]],
      ["Pas op: sommige kaarten zijn nep!", [T("Klopt", 30, 40, "goed"), T("Nep", 70, 40, "mis"), ["🤥", [[0, 70, 74, 1, 1, -10], [0.5, 70, 74, 1, 1, 10], [1, 70, 74, 1, 1, -10]]], E("🕵️", 30, 74)]],
      ["Draai het slot open voor de tijd om is.", [uit(E("🔒", 50, 42, 1.6), 0.55), in_(E("🔓", 50, 42, 1.6), 0.55), hand([0, 80, 80], [0.4, 50, 48, 1], [1, 70, 60]), E("⏱️", 84, 20, 0.8)]]],
    piano: [["Luister en kijk welke toets oplicht.", [T("1", 22, 50), T("2", 41, 50), T("3", 60, 50), T("4", 79, 50), in_(T("2", 41, 50, "kleur"), 0.2), in_(T("4", 79, 50, "kleur"), 0.5), ["🎵", [[0, 41, 30, 0.6, 0], [0.2, 41, 30, 0.8, 1], [0.5, 79, 28, 0.8, 1], [0.9, 79, 10, 0.8, 0]]]]],
      ["Speel hem daarna precies na.", [T("1", 22, 50), T("2", 41, 50, "goed"), T("3", 60, 50), T("4", 79, 50, "goed"), hand([0, 60, 80], [0.25, 41, 50, 1], [0.6, 79, 50, 1], [1, 79, 50])]]],
    automaat: [["Kies iets te drinken en iets te eten.", [E("🥤", 28, 38, 1.2), E("🍎", 72, 38, 1.2), T("€ 1,20", 28, 74), T("€ 0,80", 72, 74), hand([0, 50, 80], [0.3, 28, 40, 1], [0.7, 72, 40, 1], [1, 72, 40])]],
      ["Blijf onder de 3 euro!", [E("🪙", 28, 45, 1.2), E("🪙", 50, 45, 1.2), E("🪙", 72, 45, 1.2), in_(T("€ 2,00: goed!", 50, 78, "goed"), 0.45)]]],
    schuif: [["Kijk goed naar de foto.", [["%img/quiz/werkplaats.jpg", [[0, 50, 45, 0.9], [1, 50, 45, 1.1]]]]],
      ["Tik op een stukje naast het lege vak.", [T("1", 34, 32), T("2", 50, 32), T("3", 66, 32), T("4", 34, 62), ["#5", [[0, 66, 62], [0.5, 66, 62], [0.7, 50, 62]], "kleur"], hand([0, 80, 85], [0.4, 66, 62, 1], [1, 80, 80])]],
      ["Maak zo de hele foto weer goed.", [["%img/quiz/werkplaats.jpg", [[0, 50, 45, 0.5, 0], [0.3, 50, 45, 1, 1]]], in_(E("⭐", 78, 20), 0.5)]]],
    koppel: [["Lees de kaart. Welke deur past erbij?", [E("🚪", 24, 24, 1.1), T("Duits", 24, 52), E("🚪", 76, 24, 1.1), T("Frans", 76, 52), in_(T("Bonjour", 50, 82, "kleur"), 0.15), ["👀", [[0, 50, 30, 0.7], [0.4, 30, 36, 0.7], [0.8, 70, 36, 0.7]]]]],
      ["Veeg de kaart naar die deur. Tikken op de deur mag ook.", [E("🚪", 24, 24, 1.1), T("Duits", 24, 52), E("🚪", 76, 24, 1.1), T("Frans", 76, 52), ["#Bonjour", [[0, 50, 82, 1, 1, 0], [0.3, 50, 82, 1, 1, 0], [0.62, 74, 30, 0.6, 1, 8], [0.7, 76, 24, 0.3, 0, 8]], "kleur"], ["👆", [[0, 80, 96], [0.3, 53, 95], [0.62, 77, 43], [1, 86, 70]]], in_(E("✅", 76, 22, 0.8), 0.72)]],
      ["Snel en zonder fouten? Dan krijg je extra punten.", [E("🚪", 50, 30, 1.2), in_(T("+10", 26, 62, "goed"), 0.15), in_(T("3 op rij!", 68, 62, "kleur"), 0.4), in_(E("⭐", 50, 84, 0.8), 0.65)]]],
    licht: [["Het is donker. Schijn met je zaklamp.", [E("🚪", 50, 45, 1.6), [LAMP, [[0, 25, 45, 1.6], [0.5, 60, 40, 1.6], [1, 45, 50, 1.6]]], ["🔦", [[0, 25, 82], [0.5, 60, 78], [1, 45, 84]]]]],
      ["Op je telefoon kan het met de camera. Draai rond!", [["📱", [[0, 50, 50, 1.6, 1, -24], [0.5, 50, 50, 1.6, 1, 24], [1, 50, 50, 1.6, 1, -24]]], ["#▲ 4", [[0, 105, 40], [0.5, 50, 40], [1, 10, 40]], "goed"], ["#● 7", [[0, 160, 60], [0.5, 105, 60], [1, 55, 60]], "goed"]]],
      ["Tik de cijfers in. Kijk naar de vormen!", [T("▲", 36, 26), T("●", 60, 26), in_(T("▲ 4", 36, 26, "goed"), 0.3), in_(T("● 7", 60, 26, "goed"), 0.65), T("4", 36, 66), T("7", 60, 66), hand([0, 84, 88], [0.24, 36, 66, 1], [0.6, 60, 66, 1], [1, 60, 66])]]],
    gang: [["Kijk naar welk lokaal je moet.", [T("Wiskunde: B03", 50, 40, "kleur"), ["DIER", [[0, 50, 78], [0.25, 50, 72], [0.5, 50, 78], [0.75, 50, 72], [1, 50, 78]]]]],
      ["Ga naar links of rechts. Ontwijk alles!", [["🎒", [[0, 50, 5, 0.4], [1, 50, 105, 1.3]]], ["DIER", [[0, 50, 78, 1.1], [0.4, 50, 78, 1.1], [0.55, 22, 78, 1.1], [1, 22, 78, 1.1]]], E("⬅️", 14, 40, 0.7), E("➡️", 86, 40, 0.7), hand([0, 40, 55], [0.38, 14, 40, 1], [1, 14, 40])]],
      ["Ren door het poortje met het goede nummer.", [["#B02", [[0, 30, 12, 0.5], [1, 14, 60, 1.2]]], ["#B03", [[0, 50, 12, 0.5], [1, 50, 60, 1.2]], "goed"], ["#B04", [[0, 70, 12, 0.5], [1, 86, 60, 1.2]]], ["DIER", [[0, 22, 84, 1.1], [0.4, 50, 84, 1.1], [1, 50, 84, 1.1]]]]]],
    skelet: [["Sleep elk bot naar de goede plek.", [E("💀", 66, 22), T("?", 66, 58), ["🦴", [[0, 22, 74], [0.25, 22, 74], [0.7, 66, 58]]], ["👆", [[0, 40, 92], [0.2, 25, 87], [0.7, 69, 71], [1, 80, 88]]]]],
      ["Is het skelet heel? Dan ben je klaar.", [E("💀", 50, 25, 1.2), E("🦴", 50, 58, 1.2), in_(E("⭐", 78, 30), 0.35)]]],
    lab: [["Zoek de kaarten bij het lab.", [T("Begin met...", 34, 36), T("Water komt...", 66, 62), ["🔍", [[0, 15, 60, 1.2], [0.5, 40, 42, 1.2], [1, 72, 68, 1.2]]]]],
      ["Geloof alleen Professor Bruis!", [E("👩‍🔬", 28, 42, 1.4), T("Bruis", 28, 78, "goed"), E("🤥", 72, 42, 1.4), T("Nep", 72, 78, "mis")]],
      ["Tik de stoffen in de goede volgorde. Dan schudden!", [E("⚗️", 50, 66, 1.4), ["🥄", [[0, 20, 25], [0.2, 20, 25], [0.4, 50, 50, 0.5], [0.45, 50, 50, 0.5, 0]]], ["🍋", [[0, 80, 25], [0.4, 80, 25], [0.6, 50, 50, 0.5], [0.65, 50, 50, 0.5, 0]]], ["🫧", [[0, 50, 45, 0.5, 0], [0.68, 50, 45, 0.5, 0], [0.8, 50, 26, 1.6, 1]]]]]],
    getal: [["Trek de bal naar achteren. Laat los!", [T("0", 16, 84), T("10", 50, 84), T("20", 84, 84), E("🚩", 66, 66, 0.9), ["🟡", [[0, 22, 60, 0.8], [0.35, 10, 70, 0.8], [0.5, 10, 70, 0.8], [0.72, 40, 18, 0.8], [0.95, 66, 70, 0.8]]], ["👆", [[0, 25, 73], [0.35, 13, 83], [0.5, 13, 83], [0.56, 13, 83, 1, 0]]]]],
      ["Mis? Kijk waar de bal landt. Schiet dan harder of zachter.", [T("0", 16, 84), T("10", 50, 84), T("20", 84, 84), E("🚩", 66, 66, 0.9), ["🟡", [[0, 16, 62, 0.8], [0.22, 28, 30, 0.8], [0.4, 40, 70, 0.8], [0.5, 40, 70, 0.8, 0], [0.55, 16, 62, 0.8, 1], [0.78, 42, 14, 0.8], [1, 66, 70, 0.8]]], uit(in_(T("Te kort!", 40, 46, "mis"), 0.4), 0.56)]],
      ["Soms staat er een som. Raak de uitkomst!", [T("7 + 6", 50, 26, "kleur"), T("10", 30, 78), in_(T("13", 52, 78, "goed"), 0.45), T("20", 80, 78), ["🟡", [[0, 10, 60, 0.8, 0], [0.5, 10, 60, 0.8, 1], [0.72, 32, 34, 0.8], [0.92, 52, 62, 0.8]]]]]],
    vang: [["Tik op de blaadjes. Snel!", [["🍃", [[0, 25, -10, 1, 1, 0], [0.45, 32, 45, 1, 1, 60], [0.5, 32, 45, 0.3, 0]]], ["🍂", [[0, 75, -20, 1, 1, 0], [1, 64, 100, 1, 1, 120]]], hand([0, 60, 85], [0.4, 32, 45, 1], [1, 50, 70])]],
      ["Een gouden blad is 3 punten.", [["🍁", [[0, 50, 0, 1.3], [0.5, 50, 45, 1.3], [0.56, 50, 45, 0.3, 0]]], in_(T("+3", 50, 40, "kleur"), 0.56), hand([0, 80, 88], [0.45, 50, 45, 1], [1, 70, 78])]]],
    stroom: [["Tik op een draad om hem te draaien.", [E("🔋", 16, 45), [DRAAD, [[0, 50, 45, 1, 1, 90], [0.45, 50, 45, 1, 1, 90], [0.6, 50, 45, 1, 1, 0]]], E("💡", 84, 45), hand([0, 75, 88], [0.4, 50, 47, 1], [1, 70, 84])]],
      ["Is de kring rond? Dan gaat de lamp aan!", [E("🔋", 16, 45), [DRAAD, [[0, 50, 45]]], [LAMP, [[0, 84, 45, 0.5, 0], [0.35, 84, 45, 0.5, 0], [0.5, 84, 45, 1.7, 1]]], E("💡", 84, 45), ["⚡", [[0, 16, 45, 0.7], [0.35, 84, 45, 0.7], [0.4, 84, 45, 0.7, 0]]]]]],
    typen: [["Er vallen woorden naar beneden.", [["#PAUZE", [[0, 50, 4], [1, 50, 52]], "kleur"], T("A", 24, 84), T("Z", 41, 84), T("P", 58, 84), T("U", 75, 84)]],
      ["Tik de letters in de goede volgorde. Gebruik de grote toetsen.", [T("PAUZE", 50, 26), T("A", 24, 76), T("Z", 41, 76), T("P", 58, 76), T("U", 75, 76), hand([0, 86, 92], [0.15, 58, 76, 1], [0.43, 24, 76, 1], [0.71, 75, 76, 1], [1, 75, 76]), in_(T("P", 34, 50, "goed"), 0.22), in_(T("A", 50, 50, "goed"), 0.5), in_(T("U", 66, 50, "goed"), 0.78)]],
      ["Maak het woord af voor het de grond raakt!", [["#MENTOR", [[0, 50, 30], [0.6, 50, 62], [0.66, 50, 62, 1.25], [0.74, 50, 62, 1.25, 0]], "goed"], T("- - - - - - - -", 50, 86, "mis"), in_(E("⭐", 50, 40, 1.3), 0.72)]]],
    tas: [["Kijk welke lessen je vandaag hebt.", [T("Maandag", 50, 26), T("Wiskunde en Gym", 50, 56, "kleur"), ["👀", [[0, 16, 26], [0.6, 14, 80], [1, 14, 80]]]]],
      ["Moet het mee? Veeg naar rechts.", [E("🎒", 84, 50, 1.4), ["👟", [[0, 42, 45, 1.2], [0.3, 42, 45, 1.2], [0.65, 84, 48, 0.4], [0.7, 84, 48, 0.4, 0]]], ["👆", [[0, 45, 66], [0.3, 45, 62], [0.65, 80, 62], [1, 80, 72]]]]],
      ["Blijft het thuis? Veeg naar links.", [E("🏠", 16, 50, 1.4), ["🧸", [[0, 58, 45, 1.2], [0.3, 58, 45, 1.2], [0.65, 16, 48, 0.4], [0.7, 16, 48, 0.4, 0]]], ["👆", [[0, 61, 66], [0.3, 61, 62], [0.65, 20, 62], [1, 20, 72]]]]]],
    lift: [["Houd de knop vast. De lift gaat omhoog.", [T("Zolder", 22, 20), T("1e etage", 22, 50), T("Beneden", 22, 80), ["🛗", [[0, 56, 80, 1.3], [0.12, 56, 80, 1.3], [0.85, 56, 34, 1.3], [1, 56, 34, 1.3]]], T("▲", 84, 62, "kleur"), ["👆", [[0, 92, 92], [0.1, 87, 75, 0.8], [0.85, 87, 75, 0.8], [1, 92, 90]]]]],
      ["Laat los: de lift remt. Stop gelijk met de vloer.", [T("1e etage", 22, 50), ["🛗", [[0, 56, 86, 1.3], [0.45, 56, 58, 1.3], [0.7, 56, 50, 1.3], [1, 56, 50, 1.3]]], T("▲", 84, 62), ["👆", [[0, 87, 75, 0.8], [0.4, 87, 75, 0.8], [0.5, 92, 90]]], in_(T("Precies!", 78, 30, "goed"), 0.72)]],
      ["De dieren zeggen waar ze heen willen. Breng ze weg!", [E("🛗", 40, 56, 1.4), ["DIER", [[0, 86, 60], [0.25, 74, 52], [0.5, 62, 60], [1, 62, 60]]], in_(T("Naar zolder!", 66, 26, "kleur"), 0.5)]]],
    teken: [["Kies een kleur.", [E("🔴", 25, 45), E("🟢", 50, 45), E("🔵", 75, 45), hand([0, 80, 88], [0.45, 25, 47, 1], [1, 25, 47])]],
      ["Teken met je vinger.", [[LIJN, [[0, 50, 42, 1.4, 0], [0.4, 50, 42, 1.8, 1], [1, 50, 42, 2.2, 1]]], ["✏️", [[0, 24, 50], [0.5, 50, 40], [1, 78, 34]]]]]],
    woord: [["Tik de letters in de goede volgorde.", [T("K", 30, 72), T("O", 50, 72), T("B", 70, 72), ["#B", [[0, 70, 72, 1, 0], [0.24, 70, 72, 1, 0], [0.25, 70, 72, 1, 1], [0.38, 34, 28]], "goed"], ["#O", [[0, 50, 72, 1, 0], [0.49, 50, 72, 1, 0], [0.5, 50, 72, 1, 1], [0.62, 45, 28]], "goed"], hand([0, 84, 92], [0.2, 70, 72, 1], [0.45, 50, 72, 1], [1, 50, 78])]],
      ["Zit je vast? Vraag een hint.", [T("Hint", 50, 45, "kleur"), hand([0, 80, 88], [0.4, 50, 47, 1], [1, 60, 60]), in_(E("💡", 50, 18), 0.55)]]],
    goedfout: [["Lees de zin. Klopt het?", [T("1 week = 7 dagen", 50, 40), ["🤔", [[0, 50, 76, 1, 1, -10], [0.5, 50, 76, 1, 1, 10], [1, 50, 76, 1, 1, -10]]]]],
      ["Goed? Veeg naar rechts. Fout? Veeg naar links.", [T("← Fout", 18, 82, "mis"), T("Goed →", 82, 82, "goed"), ["#1 week = 7 dagen", [[0, 50, 40], [0.35, 50, 40], [0.65, 82, 36, 0.9, 1, 14], [1, 82, 36, 0.9, 1, 14]]], hand([0, 50, 56], [0.35, 50, 52], [0.65, 82, 48], [1, 82, 48]), in_(E("⭐", 82, 12), 0.72)]]],
    memory: [["Draai twee kaarten om.", [T("?", 25, 45), T("?", 75, 45), in_(T("Biologie", 25, 45, "kleur"), 0.3), in_(T("🦴", 75, 45, "kleur"), 0.65), hand([0, 50, 90], [0.24, 25, 48, 1], [0.6, 75, 48, 1], [1, 75, 56])]],
      ["Horen ze bij elkaar? Dan heb je een paar!", [T("Biologie", 30, 45, "goed"), T("🦴", 70, 45, "goed"), in_(E("⭐", 50, 18), 0.3)]]],
    etage: [["Lees de vraag of kijk naar de foto.", [T("De bibliotheek", 50, 34), ["🤔", [[0, 50, 74, 1.1, 1, -10], [0.5, 50, 74, 1.1, 1, 10], [1, 50, 74, 1.1, 1, -10]]]]],
      ["Tik snel het goede antwoord aan.", [T("Zolder", 50, 22, "goed"), T("1e etage", 50, 50), T("Begane grond", 50, 78), hand([0, 84, 88], [0.45, 50, 22, 1], [1, 60, 30])]]],
    basket: [["De pijl beweegt heen en weer.", [E("🏀", 26, 76), ["⬆️", [[0, 40, 52, 1, 1, 0], [0.5, 40, 52, 1, 1, 80], [1, 40, 52, 1, 1, 0]]], [RINGNET, [[0, 80, 30]]]]],
      ["Tik als hij naar de basket wijst.", [[RINGNET, [[0, 80, 30]]], ["🏀", [[0, 26, 76], [0.4, 26, 76], [0.6, 52, 12], [0.8, 80, 26, 0.7]]], hand([0, 50, 92], [0.35, 40, 70, 1], [1, 44, 80]), in_(T("Raak!", 50, 50, "goed"), 0.82)]]],
    talenrace: [["Lees de zin.", [T("Wo ist die Bibliothek?", 50, 40), ["👀", [[0, 24, 70], [0.8, 76, 70]]]]],
      ["Welke taal is dit? Tik op de vlag.", [E("🇫🇷", 20, 45, 1.1), E("🇩🇪", 50, 45, 1.1), E("🇪🇸", 80, 45, 1.1), hand([0, 84, 90], [0.4, 50, 48, 1], [1, 50, 54]), in_(E("✅", 50, 16, 0.8), 0.55)]]],
    dans: [["Een tegel licht op.", [T("  ", 30, 50), T("  ", 50, 50), T("  ", 70, 50), in_(T("  ", 70, 50, "kleur"), 0.3), ["DIER", [[0, 30, 46], [0.25, 30, 40], [0.5, 30, 46], [0.75, 30, 40], [1, 30, 46]]]]],
      ["Tik als de ring precies dicht is.", [T("  ", 30, 50), T("  ", 50, 50), T("  ", 70, 50, "kleur"), [RING, [[0, 70, 50, 2.3, 0.4], [0.5, 70, 50, 0.8, 1], [0.6, 70, 50, 0.8, 0]]], ["DIER", [[0, 30, 46], [0.52, 30, 46], [0.64, 50, 22], [0.76, 70, 46]]], hand([0, 80, 92], [0.46, 70, 54, 1], [1, 84, 88])]]],
    dansmee: [["Kijk wat de danser doet.", [[danser("op"), [[0, 26, 50, 1, 1], [0.3, 26, 42, 1, 1], [0.6, 26, 50, 1, 1], [0.9, 26, 42, 1, 1]]], [danser("neer"), [[0, 50, 50, 1, 0], [0.33, 50, 50, 1, 0], [0.36, 50, 50, 1, 1]]], [danser("links"), [[0, 75, 50, 1, 0], [0.66, 75, 50, 1, 0], [0.69, 75, 50, 1, 1]]]]],
      ["Telefoon in je hand? Dans mee! Anders veeg je.", [["📱", [[0, 32, 65, 1.2, 1, 0], [0.25, 32, 28, 1.2, 1, 14], [0.5, 32, 65, 1.2, 1, 0], [0.75, 32, 28, 1.2, 1, 14], [1, 32, 65, 1.2, 1, 0]]], ["👆", [[0, 70, 75], [0.4, 70, 35], [0.5, 70, 75], [0.9, 70, 35]]], E("⬆️", 86, 45, 0.7)]],
      ["Bevries! Sta dan helemaal stil.", [[danser("stil"), [[0, 50, 50, 1.1]]], E("❄️", 20, 35, 0.8), E("❄️", 80, 32, 0.8), E("🤫", 82, 74, 0.8)]]],
    sneeuw: [["Stuur naar links en rechts.", [["🏂", [[0, 50, 55, 1.4, 1, 0], [0.3, 28, 58, 1.4, 1, -14], [0.7, 72, 58, 1.4, 1, 14], [1, 50, 55, 1.4]]], E("⬅️", 12, 82, 0.7), E("➡️", 88, 82, 0.7), E("🌲", 12, 25), E("🌲", 88, 25)]],
      ["Rijd door de V's van het Vellesan.", [[V, [[0, 50, 5, 0.4], [0.6, 50, 58, 1.2], [0.66, 50, 40, 1.8, 0]]], ["🏂", [[0, 26, 70, 1.4], [0.5, 50, 66, 1.4], [1, 50, 66, 1.4]]], in_(T("1 van 5", 50, 20, "goed"), 0.62)]],
      ["Pak er 5 voor de tijd om is!", [18, 34, 50, 66, 82].map(function (x, i) { return in_([V, [[0, x, 45, 0.8]]], 0.08 + i * 0.14); }).concat([E("⏱️", 50, 82, 0.8)])]],
    race: [["De dief gooit spullen op de weg.", [["🍌", [[0, 50, 15, 0.4], [1, 50, 105, 1.2]]], E("🔔", 50, 14, 0.8), ["🏎️", [[0, 50, 78, 1.2], [0.4, 50, 78, 1.2], [0.6, 80, 78, 1.2], [1, 80, 78, 1.2]]]]],
      ["Pak de bliksems. Dan ga je sneller!", [["⚡", [[0, 50, 5, 0.6], [0.55, 50, 70, 1.2], [0.6, 50, 70, 1.8, 0]]], ["🏎️", [[0, 24, 78, 1.2], [0.45, 50, 78, 1.2], [0.6, 50, 78, 1.2], [1, 50, 30, 0.8]]], E("🔔", 50, 12, 0.8)]]]
  };

  function speel(host, o, h) {
    var el = h.el, film = films[o.film || o.type], nr = -1, wacht = 0, anims = [], weg = false;
    var strepen = film.map(function () { return el("i", null, el("b")); }), beeld = el("div", { class: "uf-beeld", role: "img", "aria-label": "Uitlegfilmpje", onclick: function () { if (nr < film.length - 1) toon(nr + 1); } });
    var tekst = el("p", { class: "uf-tekst", "aria-live": "polite" }), opnieuw = el("button", { type: "button", class: "btn ghost", onclick: function () { toon(0); } }, "Nog een keer"), door = el("button", { type: "button", class: "btn big", onclick: function () { stop(); h.sfx("whoosh"); h.klaar(); } }, "Spelen!");
    opnieuw.hidden = true;
    host.appendChild(el("div", { class: "uf" }, el("div", { class: "uf-streep", "aria-hidden": "true" }, strepen), beeld, tekst, el("div", { class: "g-row center" }, opnieuw, door)));
    function ding(d) {
      var t = d[0], kl = d[2] ? " " + d[2] : "", sp;
      if (typeof t === "function") { sp = el("span"); sp.appendChild(t()); }
      else if (t[0] === "%") sp = el("span", null, el("img", { src: t.slice(1), alt: "" }));
      else if (t[0] === "<") sp = el("span", { html: t });
      else if (t[0] === "#" ) sp = el("span", { class: "uf-tegel" + kl, text: t.slice(1).replace(/ {2}/g, "\u00a0\u00a0") });
      else sp = el("span", { text: t === "DIER" ? h.dier : t });
      var laag = el("div", { class: "uf-laag", "aria-hidden": "true" }, sp), fr = d[1], laatst = fr[fr.length - 1];
      beeld.appendChild(laag);
      function a(f) { return { transform: "translate(" + f[1] + "%," + f[2] + "%)" }; }
      function b(f) { return { transform: "scale(" + (f[3] == null ? 1 : f[3]) + ") rotate(" + (f[5] || 0) + "deg)", opacity: f[4] == null ? 1 : f[4] }; }
      if (h.reduced || !laag.animate || fr.length === 1) {   // geen beweging: laat het laatste beeld zien waarin het ding te zien is
        var f = fr.filter(function (x) { return x[4] !== 0; }).pop() || laatst; laag.style.transform = a(f).transform; var s = b(f); sp.style.transform = s.transform; sp.style.opacity = s.opacity; return;
      }
      var alle = fr[0][0] > 0 ? [[0].concat(fr[0].slice(1))].concat(fr) : fr.slice(); if (laatst[0] < 1) alle.push([1].concat(laatst.slice(1)));
      [[laag, a], [sp, b]].forEach(function (p) { anims.push(p[0].animate(alle.map(function (f) { var k = p[1](f); k.offset = f[0]; k.easing = "ease-in-out"; return k; }), { duration: DUUR, fill: "both" })); });
    }
    function toon(n) {
      clearTimeout(wacht); anims.forEach(function (x) { x.cancel(); }); anims = []; nr = n; beeld.textContent = ""; tekst.textContent = film[n][0]; film[n][1].forEach(ding);
      door.classList.remove("glow"); opnieuw.hidden = true;
      strepen.forEach(function (s, k) { var b = s.firstChild; b.style.transform = k < n || (h.reduced && k === n) ? "none" : "scaleX(0)"; if (k === n && !h.reduced && b.animate) anims.push(b.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: DUUR, fill: "forwards" })); });
      if (n) h.sfx("tick");
      wacht = setTimeout(function () { if (weg) return; if (n < film.length - 1) toon(n + 1); else { door.classList.add("glow"); opnieuw.hidden = false; strepen[n].firstChild.style.transform = "none"; } }, DUUR + 250);
    }
    function stop() { weg = true; clearTimeout(wacht); anims.forEach(function (x) { x.cancel(); }); }
    toon(0); setTimeout(function () { if (!weg) door.focus({ preventScroll: true }); }, 60);
    return stop;
  }
  window.Uitleg = { films: films, heeft: function (o) { return !!films[o.film || o.type]; }, speel: speel };
})();
