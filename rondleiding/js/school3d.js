/* De bel boven de school: opening en slot in 3D */
/* Missie Vellesan · twee korte films in 3D: "opening" (de bel verdwijnt) en "finale" (de bel is terug).
   Dit bestand maakt de laag (canvas, tekstregel, knop Overslaan), het geluid en ruimt alles weer op.
   Het 3D-beeld zelf staat in school3d-scene.js en wordt pas geladen als een film start (of bij laad()).

   window.School3d = {
     kan()                  -> true als dit apparaat WebGL 2 heeft en de leerling niet om minder beweging vraagt
     laad()                 -> haalt het 3D-beeld alvast op (mag altijd, doet niets als kan() false is)
     speel(welke, opties)   -> start "opening" of "finale". Geeft een functie terug die de film meteen stopt en opruimt
   }                           (die functie roept klaar NIET aan: wie zelf stopt, weet dat al).
   opties: host    element om te vullen. Zonder host: een eigen laag over het hele scherm.
           dier    emoji van de speler, kleur: zijn kleur.
           geluid  functie die { ctx, uit } geeft (AudioContext en het knooppunt om op aan te sluiten), of null als het geluid uit staat.
           klaar   wordt precies één keer aangeroepen: film afgelopen, overgeslagen (knop of Escape), of het lukt niet
                   (geen WebGL, laden duurt langer dan 4 seconden, een fout, de grafische kaart valt weg).
           stil    alleen voor testen: de film loopt niet vanzelf. De teruggegeven functie heeft dan .zet(t) -> Promise met
                   tekencijfers; die tekent precies het beeld op seconde t. wacht = maximale laadtijd in ms (standaard 4000). */
(function () {
  "use strict";
  var VERSIE = "20261223d";
  var minder = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var kanWebgl = null, module = null, loopt = null;

  /* De tekstregels: [van, tot, zin]. Eén korte zin tegelijk, elk minstens 2,5 seconde in beeld. */
  var FILMS = {
    opening: {
      naam: "Film: de schoolbel verdwijnt",
      tekst: [[0.35, 3.0, "Het is nacht op school."], [3.3, 6.25, "Wie pakt daar de schoolbel?"], [6.5, 8.7, "Alles wordt donker."], [9.0, 12.1, "Jij gaat de bel zoeken!"]],
      geluid: [[0, "nacht"], [0.35, "bel", 0.9], [0.9, "krekel"], [1.75, "bel", 0.8], [2.6, "krekel"],
        [3.2, "veeg", 0.35, 300, 900, 0.1], [3.62, "plok", 147], [3.87, "plok", 139], [4.12, "plok", 131], [4.42, "belDof"], [4.6, "schrik"],
        [5.0, "veeg", 0.5, 500, 2400, 0.22], [5.08, "plok", 196], [5.24, "plok", 220], [5.4, "plok", 247], [5.56, "plok", 262], [5.72, "plok", 294], [5.95, "glij"],
        [6.6, "klik"], [6.82, "klik"], [6.98, "klik"], [7.16, "klik"], [7.3, "klik"], [7.46, "klik"], [7.6, "klik"], [7.74, "klik"], [7.9, "klik", 1.6], [7.95, "nachtUit"], [8.05, "donker"],
        [8.5, "veeg", 1.7, 180, 1500, 0.2], [9.95, "ping", 0], [10.12, "ping", 1], [10.29, "ping", 2], [10.46, "ping", 3], [10.63, "ping", 4], [10.8, "ping", 5], [10.97, "ping", 6], [11.14, "ping", 7],
        [10.3, "hup"], [10.55, "hup"], [10.8, "hup"], [11.05, "hup"], [11.3, "hup"], [11.55, "hup"], [11.75, "tada"]]
    },
    finale: {
      naam: "Film: de schoolbel is terug",
      tekst: [[0.25, 2.6, "De kluis is open!"], [2.9, 6.5, "De bel is terug!"], [6.8, 10.1, "Goed gedaan, speurder!"]],
      geluid: [[0.1, "rommel", 1.9], [0.5, "ping", 4, 0.25], [0.9, "ping", 6, 0.25], [1.3, "ping", 7, 0.3], [1.6, "ping", 9, 0.3],
        [1.86, "knal", 1.4], [1.9, "veeg", 0.95, 300, 3200, 0.3], [2.0, "glinster"], [2.9, "akkoord"],
        [2.5, "klik", 0.5], [2.8, "klik", 0.5], [3.05, "klik", 0.5], [3.3, "klik", 0.5], [3.5, "klik", 0.5], [3.75, "klik", 0.5], [4.0, "klik", 0.5], [4.3, "klik", 0.5],
        [4.68, "plok", 98], [4.8, "bel", 1], [5.0, "knal", 0.8], [5.3, "glinster"], [5.5, "hup"], [5.9, "bel", 0.95], [6.2, "hup"], [6.5, "knal", 0.8], [6.8, "hup"], [7.0, "bel", 0.9], [7.4, "hup"], [8.1, "bel", 0.85], [8.6, "hup"], [9.0, "glinster"]]
    }
  };

  function kan() {
    if (minder.matches) return false;
    if (kanWebgl === null) {
      try {
        var c = document.createElement("canvas"), gl = c.getContext("webgl2");
        kanWebgl = !!gl;
        if (gl) { var weg = gl.getExtension("WEBGL_lose_context"); if (weg) weg.loseContext(); }
      } catch (e) { kanWebgl = false; }
    }
    return kanWebgl;
  }
  function haal() {
    if (!module) { module = import("./school3d-scene.js?v=" + VERSIE); module.catch(function () { module = null; }); }
    return module;
  }
  function laad() { if (kan()) haal().catch(function () {}); }

  /* ================= geluid: alles met WebAudio gemaakt, geen bestanden ================= */
  function maakKlank(bron) {
    var g = null; try { g = bron ? bron() : null; } catch (e) { g = null; }
    if (!g || !g.ctx || !g.uit) return null;
    var a = g.ctx, bus = a.createGain(), nachtG = null, nachtBron = null, ruisBuf = null;
    bus.gain.value = 1; bus.connect(g.uit);
    var LADDER = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];
    function ruis() {
      if (!ruisBuf) { var n = Math.floor(a.sampleRate * 2), d; ruisBuf = a.createBuffer(1, n, a.sampleRate); d = ruisBuf.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
      var s = a.createBufferSource(); s.buffer = ruisBuf; s.loop = true; return s;
    }
    function omhul(vol, t, aan, duur) { var q = a.createGain(); q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + aan); q.gain.exponentialRampToValueAtTime(0.0001, t + duur); return q; }
    function toon(f, t, duur, vol, soort, naarF, aan) {
      var o = a.createOscillator(), q = omhul(vol, t, aan || 0.008, duur); o.type = soort || "sine"; o.frequency.setValueAtTime(f, t);
      if (naarF) o.frequency.exponentialRampToValueAtTime(naarF, t + duur);
      o.connect(q); q.connect(bus); o.start(t); o.stop(t + duur + 0.05); return q;
    }
    function ruisStoot(t, duur, vol, soort, f1, f2, q0) {
      var s = ruis(), f = a.createBiquadFilter(), q = omhul(vol, t, Math.min(0.4, duur * 0.4), duur);
      f.type = soort; f.Q.value = q0 || 0.9; f.frequency.setValueAtTime(f1, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + duur);
      s.connect(f); f.connect(q); q.connect(bus); s.start(t, Math.random()); s.stop(t + duur + 0.05);
    }
    /* een echte bel: boventonen die niet netjes op elkaar passen, lage tonen klinken het langst door */
    var DELEN = [[0.5, 0.55, 5.2], [1, 1, 4.2], [1.183, 0.6, 3.3], [1.506, 0.42, 2.7], [2, 0.6, 2.3], [2.514, 0.3, 1.7], [2.662, 0.22, 1.4], [3.011, 0.2, 1.1], [4.166, 0.13, 0.8], [5.433, 0.09, 0.55], [6.79, 0.05, 0.4]];
    function bel(t, vol, f0, kort) {
      DELEN.forEach(function (d, i) {
        var duur = d[2] * (kort || 1), v = 0.16 * vol * d[1];
        toon(f0 * d[0], t, duur, v, "sine", 0, 0.004);
        if (i < 3) toon(f0 * d[0] + 0.9 + i * 0.5, t, duur, v * 0.7, "sine", 0, 0.004);        // twee tonen vlak naast elkaar: de bel "zingt"
      });
      ruisStoot(t, 0.05, 0.12 * vol, "highpass", 2600, 0, 0.7);
    }
    var K = {
      nacht: function (t) {
        nachtBron = ruis(); nachtG = a.createGain(); var f = a.createBiquadFilter(), lfo = a.createOscillator(), diep = a.createGain();
        f.type = "lowpass"; f.frequency.value = 420; lfo.frequency.value = 0.13; diep.gain.value = 160; lfo.connect(diep); diep.connect(f.frequency);
        nachtG.gain.setValueAtTime(0.0001, t); nachtG.gain.exponentialRampToValueAtTime(0.11, t + 1.2);
        nachtBron.connect(f); f.connect(nachtG); nachtG.connect(bus); nachtBron.start(t); lfo.start(t); nachtBron.lfo = lfo;
      },
      nachtUit: function (t) { if (nachtG) { nachtG.gain.cancelScheduledValues(t); nachtG.gain.setValueAtTime(0.11, t); nachtG.gain.exponentialRampToValueAtTime(0.0001, t + 1.4); try { nachtBron.stop(t + 1.5); nachtBron.lfo.stop(t + 1.5); } catch (e) {} } },
      krekel: function (t) { for (var k = 0; k < 3; k++) for (var j = 0; j < 4; j++) toon(4300 + k * 40, t + k * 0.16 + j * 0.022, 0.018, 0.018, "sine"); },
      bel: function (t, vol) { bel(t, vol || 1, 587.3); },
      belDof: function (t) { bel(t, 0.7, 587.3, 0.16); toon(196, t, 0.25, 0.2, "triangle", 150); },
      schrik: function (t) { toon(740, t, 0.09, 0.07, "triangle", 1100); toon(1100, t + 0.1, 0.12, 0.07, "triangle", 1480); },
      veeg: function (t, duur, f1, f2, vol) { ruisStoot(t, duur, vol || 0.2, "bandpass", f1, f2, 1.3); },
      glij: function (t) { toon(880, t, 0.5, 0.09, "triangle", 180); ruisStoot(t, 0.5, 0.14, "bandpass", 2200, 400, 1.2); },
      plok: function (t, f) { toon(f, t, 0.2, 0.22, "triangle"); toon(f * 2, t, 0.07, 0.06, "sine"); },
      klik: function (t, vol) { var v = vol || 1; ruisStoot(t, 0.022, 0.16 * v, "highpass", 2400, 0, 0.7); toon(190, t, 0.07, 0.16 * v, "sine", 70, 0.003); },
      donker: function (t) { toon(55, t, 2.4, 0.16, "sine", 49, 0.5); },
      ping: function (t, i, vol) { var f = LADDER[i % LADDER.length]; toon(f, t, 0.5, (vol || 0.5) * 0.2, "sine", 0, 0.005); toon(f * 2.01, t, 0.25, (vol || 0.5) * 0.06, "sine", 0, 0.005); },
      hup: function (t) { toon(520, t, 0.09, 0.07, "sine", 820); },
      tada: function (t) { [392, 523.3, 659.3].forEach(function (f, i) { toon(f, t + i * 0.06, 1.3, 0.1, "triangle", 0, 0.02); toon(f * 2, t + i * 0.06, 0.9, 0.04, "sine", 0, 0.02); }); },
      rommel: function (t, duur) { toon(46, t, duur, 0.3, "sine", 62, duur * 0.7); ruisStoot(t, duur, 0.2, "lowpass", 90, 260, 0.8); },
      knal: function (t, vol) { var v = vol || 1; ruisStoot(t, 0.28, 0.3 * v, "lowpass", 2600, 300, 0.7); toon(150, t, 0.22, 0.3 * v, "sine", 48, 0.004); },
      glinster: function (t) { [5, 7, 8, 9, 8, 9].forEach(function (i, k) { K.ping(t + k * 0.075, i, 0.3); }); },
      /* warm akkoord bij de zonsopkomst: komt langzaam op en blijft liggen */
      akkoord: function (t) {
        var f = a.createBiquadFilter(), q = a.createGain(); f.type = "lowpass"; f.Q.value = 0.6; f.frequency.setValueAtTime(380, t); f.frequency.exponentialRampToValueAtTime(2600, t + 3.2);
        q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(0.16, t + 1.8); q.gain.setValueAtTime(0.16, t + 4.6); q.gain.exponentialRampToValueAtTime(0.0001, t + 8.5);
        [130.8, 196, 261.6, 329.6, 392, 587.3].forEach(function (fr, i) { [0, 0.6].forEach(function (ont) { var o = a.createOscillator(); o.type = i < 2 ? "triangle" : "sawtooth"; o.frequency.value = fr + ont; var og = a.createGain(); og.gain.value = i < 2 ? 0.5 : 0.16; o.connect(og); og.connect(f); o.start(t); o.stop(t + 8.6); }); });
        f.connect(q); q.connect(bus);
      }
    };
    return {
      doe: function (naam, p1, p2, p3, p4) { try { if (a.state === "running" && K[naam]) K[naam](a.currentTime + 0.02, p1, p2, p3, p4); } catch (e) { /* geluid mag nooit de film stoppen */ } },
      zacht: function (aan) { try { bus.gain.cancelScheduledValues(a.currentTime); bus.gain.setTargetAtTime(aan ? 1 : 0.0001, a.currentTime, 0.08); } catch (e) {} },
      weg: function (traag) {
        try { var t = a.currentTime, d = traag ? 1.6 : 0.12; bus.gain.cancelScheduledValues(t); bus.gain.setTargetAtTime(0.0001, t, d / 4); setTimeout(function () { try { if (nachtBron) { nachtBron.stop(); nachtBron.lfo.stop(); } } catch (e) {} try { bus.disconnect(); } catch (e) {} }, d * 1000 + 200); } catch (e) {}
      }
    };
  }

  function el(tag, cls, tekst) { var e = document.createElement(tag); if (cls) e.className = cls; if (tekst) e.textContent = tekst; return e; }

  function speel(welke, o) {
    o = o || {};
    var F = FILMS[welke], gedaan = false, af = false;
    function meld() { if (gedaan) return; gedaan = true; if (typeof o.klaar === "function") { try { o.klaar(); } catch (e) { if (window.console) console.error(e); } } }
    if (!F || !kan()) { Promise.resolve().then(meld); return function () { gedaan = true; }; }
    if (loopt) loopt();                                        // er speelt er nooit meer dan één

    var host = o.host || null, vorigFocus = document.activeElement;
    var laag = el("div", "s3d" + (host ? " s3d-in" : "")), cv = el("canvas", "s3d-cv"), regel = el("p", "s3d-tekst"), knop = el("button", "s3d-skip");
    laag.setAttribute("role", "dialog"); laag.setAttribute("aria-modal", "true"); laag.setAttribute("aria-label", F.naam);
    cv.setAttribute("aria-hidden", "true"); regel.setAttribute("aria-live", "polite"); regel.setAttribute("aria-atomic", "true");
    knop.type = "button"; knop.appendChild(el("span", "", "Overslaan"));
    knop.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 5l7 7-7 7M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    var wachtStip = el("span", "s3d-wacht"); wachtStip.setAttribute("aria-hidden", "true");
    laag.appendChild(cv); laag.appendChild(wachtStip); laag.appendChild(el("span", "s3d-rand")); laag.appendChild(regel); laag.appendChild(knop);
    (host || document.body).appendChild(laag);
    try { knop.focus({ preventScroll: true }); } catch (e) { knop.focus(); }

    var film = null, klank = null, t = 0, vorige = 0, raf = 0, klaarTimer = 0, tekstNu = -1, cue = 0, n = 0, som = 0, stil = !!o.stil;
    var gereed, lukt, mislukt; gereed = new Promise(function (ja, nee) { lukt = ja; mislukt = nee; }); gereed.catch(function () {});

    function zetTekst(nu) {
      var i = -1; for (var k = 0; k < F.tekst.length; k++) if (nu >= F.tekst[k][0] && nu < F.tekst[k][1]) i = k;
      if (i === tekstNu) return; tekstNu = i;
      if (i < 0) { regel.classList.remove("in"); return; }
      regel.classList.remove("in"); regel.textContent = F.tekst[i][2];
      if (stil) { regel.classList.add("in", "stil"); return; }
      void regel.offsetWidth; regel.classList.add("in");
    }
    function toets(e) {
      if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); e.stopPropagation(); einde("skip"); }
      else if (e.key === "Tab") { e.preventDefault(); knop.focus(); }                    // de focus blijft in de film
    }
    function zicht() { if (document.hidden) { if (klank) klank.zacht(false); } else { vorige = 0; if (klank) klank.zacht(true); } }
    function beeld(nu) {
      raf = requestAnimationFrame(beeld);
      if (document.hidden || !film) { vorige = 0; return; }
      var dt = vorige ? Math.min(0.1, (nu - vorige) / 1000) : 0; vorige = nu; t += dt;
      while (cue < F.geluid.length && F.geluid[cue][0] <= t) { var c = F.geluid[cue++]; if (klank && t - c[0] < 0.5) klank.doe(c[1], c[2], c[3], c[4], c[5]); }
      zetTekst(t);
      var goed = false; try { goed = film.teken(Math.min(t, film.duur)); } catch (e) { goed = false; }
      if (!goed) return einde("fout");
      if (dt > 0) { n++; som += dt; if (n >= 40) { if (som / n > 0.024) film.trager(); n = 0; som = 0; } }   // te traag: minder scherp tekenen
      if (t >= film.duur) einde("eind");
    }
    /* hoe: "eind" (film is af), "skip" (knop of Escape), "fout" (lukt niet), "stop" (de app stopt hem zelf) */
    function einde(hoe) {
      if (af) return; af = true; if (loopt === stop) loopt = null;
      cancelAnimationFrame(raf); clearTimeout(klaarTimer);
      document.removeEventListener("keydown", toets, true); document.removeEventListener("visibilitychange", zicht);
      if (klank) klank.weg(hoe === "eind");
      mislukt(new Error("school3d: " + hoe));
      laag.setAttribute("aria-hidden", "true"); laag.classList.add("s3d-uit");
      if (hoe !== "stop") meld(); else gedaan = true;
      if (laag.contains(document.activeElement) && vorigFocus && vorigFocus !== document.body && vorigFocus.isConnected && typeof vorigFocus.focus === "function") { try { vorigFocus.focus({ preventScroll: true }); } catch (e) {} }
      var ruim = function () { if (film) { film.weg(); film = null; } if (laag.parentNode) laag.parentNode.removeChild(laag); };
      if (hoe === "eind" || hoe === "skip") { laag.style.transitionDuration = hoe === "eind" ? "0.55s" : "0.2s"; laag.classList.add("s3d-weg"); setTimeout(ruim, hoe === "eind" ? 600 : 240); } else ruim();
    }
    function stop() { einde("stop"); }
    loopt = stop;

    knop.addEventListener("click", function () { einde("skip"); });
    document.addEventListener("keydown", toets, true);
    document.addEventListener("visibilitychange", zicht);
    klaarTimer = setTimeout(function () { if (!film) einde("fout"); }, o.wacht || 4000);     // laden duurt te lang: de app gaat gewoon verder

    haal().then(function (m) {
      if (af) return;
      film = m.maakFilm(cv, welke, window.RONDLEIDING, { dier: o.dier, kleur: o.kleur, pr: o.pr });
      cv.addEventListener("webglcontextlost", function () { einde("fout"); });
      if (!film.teken(0)) throw new Error("geen beeld");
      clearTimeout(klaarTimer); laag.classList.add("s3d-aan"); lukt(film);
      if (!stil) { klank = maakKlank(o.geluid); raf = requestAnimationFrame(beeld); }
    }).catch(function (e) { if (window.console && !af) console.warn("School3d: de film kan niet spelen.", e); einde("fout"); });

    /* alleen voor testen: teken precies seconde x */
    stop.zet = function (x) { return gereed.then(function (f) { cancelAnimationFrame(raf); stil = true; t = x; tekstNu = -2; zetTekst(x); f.teken(x); return f.info(); }); };
    stop.gereed = gereed;
    return stop;
  }

  window.School3d = { kan: kan, laad: laad, speel: speel };
})();
