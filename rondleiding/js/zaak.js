/* Missie Vellesan: de zaak van de verdwenen schoolbel.
   Elke speler krijgt een eigen zaak: 12 verzonnen verdachten en per gespeeld spelletje één aanwijzing.
   Na de laatste aanwijzing blijft er precies één verdachte over. Alleen rekenen en tekenen, geen opslag (die zit in quest.js). */
(function () {
  "use strict";
  var NAMEN = ["Bo", "Pip", "Zuma", "Kiki", "Momo", "Fip", "Lolo", "Taz", "Nox", "Juno", "Rik", "Dot"];
  var KLEUR = [["groen", "#3ecf8e"], ["paars", "#a78bfa"], ["oranje", "#ff9f43"]];
  var HOED = ["pet", "muts", "kale kop"];
  function kies(n) { return Math.floor(Math.random() * n); }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = kies(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* alles wat je over een verdachte kunt zeggen: [zin, klopt het voor v?] */
  var FEITEN = [];
  KLEUR.forEach(function (k, i) {
    FEITEN.push(["De dader is " + k[0] + ".", function (v) { return v.k === i; }]);
    FEITEN.push(["De dader is niet " + k[0] + ".", function (v) { return v.k !== i; }]);
  });
  ["De dader draagt een pet.", "De dader draagt een muts.", "De dader heeft niets op het hoofd."].forEach(function (z, i) { FEITEN.push([z, function (v) { return v.h === i; }]); });
  ["De dader draagt geen pet.", "De dader draagt geen muts.", "De dader heeft iets op het hoofd."].forEach(function (z, i) { FEITEN.push([z, function (v) { return v.h !== i; }]); });
  [["b", "De dader draagt een bril.", "De dader draagt geen bril."], ["s", "De dader draagt een sjaal.", "De dader draagt geen sjaal."], ["t", "De dader heeft een grote tand.", "De dader heeft geen grote tand."], ["o", "De dader heeft grote oren.", "De dader heeft geen grote oren."]].forEach(function (f) {
    FEITEN.push([f[1], function (v) { return !!v[f[0]]; }]);
    FEITEN.push([f[2], function (v) { return !v[f[0]]; }]);
  });

  /* zoekt een rij feiten die de 12 verdachten in "stappen" keer terugbrengt tot 1, met steeds een paar minder */
  function rij(wie, dader, stappen) {
    var over = wie.slice(), uit = [];
    for (var s = 0; s < stappen && over.length > 1; s++) {
      var doel = (over.length - 1) / (stappen - s), best = null;
      schud(FEITEN.map(function (f, i) { return i; })).forEach(function (i) {
        var f = FEITEN[i]; if (!f[1](dader)) return;
        var na = over.filter(f[1]), weg = over.length - na.length; if (!weg) return;
        var fout = Math.abs(weg - doel); if (!best || fout < best.fout) best = { i: i, na: na, fout: fout };
      });
      if (!best) return null;
      uit.push(best.i); over = best.na;
    }
    return over.length === 1 && over[0] === dader ? uit : null;
  }
  function maak(stappen) {
    for (var poging = 0; poging < 900; poging++) {
      var alle = [];
      for (var i = 0; i < 144; i++) alle.push({ k: i % 3, h: Math.floor(i / 3) % 3, b: Math.floor(i / 9) % 2, s: Math.floor(i / 18) % 2, t: Math.floor(i / 36) % 2, o: Math.floor(i / 72) % 2 });
      var wie = schud(alle).slice(0, 12), d = kies(12), namen = schud(NAMEN);
      wie.forEach(function (v, n) { v.n = namen[n]; });
      var feiten = rij(wie, wie[d], stappen);
      if (feiten && feiten.length >= Math.min(stappen, 4) && (feiten.length === stappen || poging > 800)) return { wie: wie, d: d, f: feiten, weg: [], los: false };
    }
    return null;
  }
  function past(v, feiten) { return feiten.every(function (i) { return FEITEN[i][1](v); }); }

  /* portret: vlakke vormen, zodat je de kenmerken in één oogopslag ziet */
  function fig(v) {
    var c = KLEUR[v.k][1];
    return "<svg viewBox='0 0 120 120' aria-hidden='true'>" +
      (v.o ? "<g fill='" + c + "'><circle cx='17' cy='60' r='15'/><circle cx='103' cy='60' r='15'/></g><g fill='#10162a' opacity='.28'><circle cx='15' cy='60' r='7.5'/><circle cx='105' cy='60' r='7.5'/></g>" : "") +
      "<path d='M18 120C18 96 38 88 60 88s42 8 42 32z' fill='" + c + "'/>" +
      "<path d='M26 56C26 32 40 20 60 20s34 12 34 36v14c0 18-15 28-34 28S26 88 26 70z' fill='" + c + "'/>" +
      "<path d='M26 62c0 22 14 36 34 36 8 0 15-2 20-5-34 0-46-16-46-49-5 4-8 10-8 18z' fill='#000' opacity='.14'/>" +
      "<circle cx='46' cy='58' r='10' fill='#fff'/><circle cx='76' cy='58' r='10' fill='#fff'/><circle cx='48' cy='59' r='4.6' fill='#10162a'/><circle cx='74' cy='59' r='4.6' fill='#10162a'/>" +
      "<path d='M46 78q15 11 30 0' fill='none' stroke='#10162a' stroke-width='4' stroke-linecap='round'/>" +
      (v.t ? "<path d='M55 82h11v13q-5.5 5-11 0z' fill='#fff' stroke='#10162a' stroke-width='2.5'/>" : "") +
      (v.b ? "<g fill='none' stroke='#10162a' stroke-width='5'><circle cx='46' cy='58' r='14'/><circle cx='76' cy='58' r='14'/><path d='M60 56h2M32 55l-7-4M90 55l5-4'/></g>" : "") +
      (v.s ? "<path d='M28 92q32 16 64 0v13q-32 15-64 0z' fill='#e50063'/><path d='M74 102l14-3 3 21H76z' fill='#b8004f'/>" : "") +
      (v.h === 0 ? "<path d='M27 42C27 20 42 12 60 12s33 8 33 30z' fill='#2563eb'/><path d='M60 36h50q4 9-6 10H60z' fill='#1e40af'/>" : "") +
      (v.h === 1 ? "<path d='M25 40C25 18 42 10 60 10s35 8 35 30z' fill='#f4f1ea'/><rect x='21' y='34' width='78' height='14' rx='7' fill='#cfd6e6'/><circle cx='60' cy='9' r='8' fill='#cfd6e6'/>" : "") +
      "</svg>";
  }
  function beschrijf(v) {
    return v.n + ": " + KLEUR[v.k][0] + ", " + ["met pet", "met muts", "niets op het hoofd"][v.h] + (v.b ? ", bril" : "") + (v.s ? ", sjaal" : "") + (v.t ? ", grote tand" : "") + (v.o ? ", grote oren" : "");
  }
  window.Zaak = { maak: maak, fig: fig, past: past, zin: function (i) { return FEITEN[i][0]; }, beschrijf: beschrijf };
})();
