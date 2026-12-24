/* Missie Vellesan: Flits (beeldquiz) en Stuur ze goed (koppel). Contract: GAMES.md
   Dit bestand laadt na quest.js en vervangt daar de oude fotoquiz en het oude koppelspel. De data in stops.js blijft gelijk. */
(function () {
  "use strict";
  if (!window.Quest) return;
  function klem(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /* hoeveel hoogte is er nog vrij onder het spel? Daarmee groeit het speelveld tot het scherm vol is. */
  function ruimte(host, wortel) {
    var s = host.getBoundingClientRect().bottom - wortel.getBoundingClientRect().bottom, box = host.closest && host.closest(".modal-box");
    if (box) { var m = parseFloat(getComputedStyle(box).maxHeight); if (m > 0) s += Math.max(0, Math.min(m, innerHeight * 0.96) - box.offsetHeight); }
    return Math.max(0, s - 2);
  }
  function nu() { return window.performance && performance.now ? performance.now() : Date.now(); }

  /* ================= Flits =================
     De foto zit achter tegels. Elke tel klapt er een tegel weg en de punten lopen terug van 100.
     Ronde met beelden: de foto van het goede antwoord komt tevoorschijn, de vier omschrijvingen zijn de antwoorden.
     Ronde met alleen tekst: een vervolgvraag bij de foto die al open ligt. Dan klappen de tegels juist weer dicht. */
  var FL_K = 4, FL_R = 3;
  Quest.game("beeldquiz", { titel: "Flits", icoon: "📸", render: function (host, o, api) {
    var el = api.el, rs = o.rondes || [], nr = -1, totaal = 0, fouten = 0, weg = false, klok = [], raf = 0;
    var reeks = api.reeks(), R = null;                       // R: de ronde die nu loopt
    function later(f, ms) { var t = setTimeout(function () { if (!weg) f(); }, ms); klok.push(t); return t; }

    var pips = el("div", { class: "fl-pips", "aria-hidden": "true" }, rs.map(function () { return el("i"); }));
    var ronde = el("span", { class: "fl-ronde" }), totEl = el("b", { text: "0" });
    var foto = el("img", { class: "fl-foto", alt: "", width: "560", height: "420", draggable: "false" });
    var tegels = [], rooster = el("div", { class: "fl-tegels", "aria-hidden": "true" });
    for (var i = 0; i < FL_K * FL_R; i++) {
      var kx = i % FL_K, ky = Math.floor(i / FL_K), t = el("i", { class: "fl-tegel" + ((kx + ky) % 2 ? " b" : "") }, el("u"));
      t._k = kx; t._r = ky; t._ver = Math.abs(kx - (FL_K - 1) / 2) / FL_K + Math.abs(ky - (FL_R - 1) / 2) / FL_R;
      tegels.push(t); rooster.appendChild(t);
    }
    var flits = el("div", { class: "fl-flits", "aria-hidden": "true" });
    var tellerB = el("b", { text: "100" }), teller = el("div", { class: "fl-teller", "aria-hidden": "true" }, tellerB, el("small", { text: "punten" }));
    var kader = el("div", { class: "fl-kader leeg" }, foto, el("div", { class: "fl-lens", "aria-hidden": "true" }), rooster, flits,
      el("i", { class: "fl-hoek a", "aria-hidden": "true" }), el("i", { class: "fl-hoek b", "aria-hidden": "true" }), el("i", { class: "fl-hoek c", "aria-hidden": "true" }), el("i", { class: "fl-hoek d", "aria-hidden": "true" }), teller);
    var balkIn = el("i"), balk = el("div", { class: "fl-balk", "aria-hidden": "true" }, balkIn);
    var vraag = el("h3", { class: "fl-v", tabindex: "-1" });
    var opties = el("div", { class: "fl-opties" }), uit = el("div", { class: "fl-uit" }), onder = el("div", { class: "fl-onder" }, opties, uit);
    var status = el("p", { class: "sr", "aria-live": "polite" });
    var toneel = el("div", { class: "fl-toneel" }, kader, balk);
    var wortel = el("div", { class: "fl" }, el("div", { class: "fl-hud" }, pips, ronde, el("span", { class: "fl-totaal" }, "Totaal ", totEl)), toneel, vraag, onder, status);
    host.appendChild(wortel); uit.hidden = true;
    /* de foto wordt zo groot als het scherm toelaat */
    function opMaat() {
      if (weg) return; toneel.style.width = "240px";
      toneel.style.width = Math.floor(klem((180 + ruimte(host, wortel)) * 4 / 3, 240, Math.min(wortel.clientWidth, 640))) + "px";
    }
    opMaat(); window.addEventListener("resize", opMaat); later(opMaat, 400);

    function dek(t, dicht, wacht) { t.style.transitionDelay = (wacht || 0) + "ms"; t.classList.toggle("weg", !dicht); }
    function waarde() { return R ? klem(Math.round(100 - 75 * Math.min(1, R.t / R.duur)) - 40 * R.mis, 5, 100) : 0; }
    function toonWaarde() {
      var w = waarde(); if (w === R.w) return; R.w = w; tellerB.textContent = String(w);
      teller.classList.toggle("laag", w <= 45);
    }
    function tik(ts) {
      raf = 0; if (weg || !R || R.klaar) return;
      var dt = R.vorig ? Math.min(120, ts - R.vorig) : 0; R.vorig = ts; R.t += dt / 1000;
      while (R.rij.length && R.t >= R.volgende) {
        var t = R.rij.shift(); dek(t, R.sluit, 0); R.volgende += R.stap;
        if (!R.open) { R.open = true; opties.classList.remove("slot"); [].forEach.call(opties.children, function (b) { b.disabled = false; }); }
        api.sfx("tick");
      }
      toonWaarde();
      if (!api.reduced) balkIn.style.transform = "scaleX(" + (1 - Math.min(1, R.t / R.duur)).toFixed(3) + ")";
      if (R.t < R.duur + 0.2) raf = requestAnimationFrame(tik);
    }

    function begin(n) {
      nr = n; var r = rs[n], metFoto = !!(r.beelden && r.beelden[r.goed]), lijst = metFoto ? r.beelden.map(function (b) { return b[1]; }) : (r.opties || []);
      R = { r: r, t: 0, vorig: 0, mis: 0, w: -1, klaar: false, open: false, sluit: !metFoto, lijst: lijst, foto: metFoto, duur: metFoto ? 10.5 : 15 };
      [].forEach.call(pips.children, function (p, k) { p.className = k < n ? "af" : k === n ? "nu" : ""; });
      ronde.textContent = (metFoto ? "Foto " : "Vraag ") + (n + 1) + " van " + rs.length;
      vraag.textContent = metFoto ? "Wat zie je op de foto?" : r.v;
      uit.hidden = true; uit.textContent = ""; opties.hidden = false; opties.textContent = ""; opties.classList.add("slot");
      teller.classList.remove("laag", "raak"); tellerB.textContent = "100"; balkIn.style.transform = "none";
      api.shuffle(lijst.map(function (x, k) { return k; })).forEach(function (k, m) {
        var b = el("button", { type: "button", class: "fl-opt", style: { "--d": m * 50 + "ms" }, onclick: function () { kies(k, b); } }, el("span", { text: lijst[k] }));
        b.disabled = true; opties.appendChild(b);
      });
      /* tegels: de rand gaat eerst, het midden het laatst. Dat houdt het spannend. */
      var volg = tegels.slice().sort(function (a, b) { return (b._ver + Math.random() * 0.22) - (a._ver + Math.random() * 0.22); });
      R.rij = volg; R.stap = R.duur / (volg.length + 0.6); R.volgende = metFoto ? 0.45 : 1.6;
      if (n) vraag.focus({ preventScroll: true });
      function go() {
        if (weg) return;
        status.textContent = metFoto ? "De foto gaat open. Tik zo snel als je kunt op het goede antwoord." : "De foto gaat dicht. Tik snel op het goede antwoord.";
        if (n === 0) api.aftel(function () { raf = requestAnimationFrame(tik); }, kader); else raf = requestAnimationFrame(tik);
      }
      if (!metFoto) {
        var geen = !foto.getAttribute("src"); kader.classList.toggle("leeg", geen);
        if (geen) tegels.forEach(function (t) { dek(t, false, 0); });
        go(); return;
      }
      /* eerst alles dicht, dan pas de nieuwe foto erachter */
      tegels.forEach(function (t) { dek(t, true, (t._k + t._r) * 28); });
      later(function () {
        var klaar = false, door = function () { if (klaar) return; klaar = true; go(); };
        foto.alt = ""; kader.classList.remove("leeg", "toon"); foto.onload = door; foto.onerror = door; foto.src = r.beelden[r.goed][0];
        if (foto.complete) door(); else later(door, 2500);
      }, n ? 420 : 0);
    }

    function kies(k, b) {
      if (!R || R.klaar || !R.open || b.disabled) return;
      var r = R.r;
      if (k !== r.goed) {
        R.mis++; fouten++; b.disabled = true; b.classList.add("mis"); reeks.fout(b); api.schud(kader, 10);
        api.plus(kader, "−40", "fout"); toonWaarde();
        status.textContent = "Nee, dat is het niet. Dat antwoord valt af.";
        return;
      }
      R.klaar = true; cancelAnimationFrame(raf); raf = 0;
      var punten = waarde(); totaal += punten; totEl.textContent = String(totaal);
      b.classList.add("goed"); [].forEach.call(opties.children, function (x) { x.disabled = true; });
      if (R.mis) api.sfx("good"); else reeks.goed(totEl);
      /* de hele foto klapt open, met een flits */
      tegels.forEach(function (t) { dek(t, false, api.reduced ? 0 : (t._k + t._r) * 45); });
      kader.classList.add("toon"); teller.classList.add("raak"); tellerB.textContent = "+" + punten;
      if (R.foto) foto.alt = R.lijst[r.goed];
      if (!api.reduced && flits.animate) flits.animate([{ opacity: 0 }, { opacity: 0.92, offset: 0.12 }, { opacity: 0 }], { duration: 620, easing: "ease-out" });
      api.sfx("whoosh"); api.plof(kader); api.burst(kader, 26); api.plus(kader, "+" + punten);
      [].forEach.call(pips.children, function (p, m) { if (m === nr) p.className = "af"; });
      var laatste = nr >= rs.length - 1, tekst = r.uitleg || "Goed gezien!";
      status.textContent = tekst + " Je krijgt " + punten + " punten.";
      later(function () {
        var knop = el("button", { type: "button", class: "btn glow fl-door", onclick: function () {
          knop.disabled = true;
          if (laatste) { api.done(sterren(), { score: totaal }); return; }
          api.sfx("tap"); begin(nr + 1);
        } }, laatste ? "Klaar!" : "Volgende");
        opties.hidden = true; uit.hidden = false;
        uit.appendChild(el("p", { class: "fl-goed" }, el("i", { "aria-hidden": "true", text: "✓" }), el("span", { text: R.lijst[r.goed] })));
        uit.appendChild(el("p", { class: "fl-uitleg", text: tekst }));
        uit.appendChild(knop); knop.focus({ preventScroll: true });
      }, api.reduced ? 250 : 950);
    }
    /* drie sterren alleen zonder fouten én op tijd: wild tikken levert ze niet op */
    function sterren() {
      var k = rs.length || 1;
      return fouten === 0 && totaal >= 50 * k ? 3 : fouten <= 2 && totaal >= 30 * k ? 2 : 1;
    }

    if (rs.length) begin(0); else api.done(1);
    return function () { weg = true; cancelAnimationFrame(raf); klok.forEach(clearTimeout); window.removeEventListener("resize", opMaat); foto.onload = foto.onerror = null; };
  } });

  /* ================= Stuur ze goed =================
     Eén kaart komt naar voren. Veeg of sleep hem naar de goede deur, of tik op de deur.
     Ronde 1: elke deur gaat één keer open. Daarna nieuwe kaarten uit o.meer, en het gaat sneller.
     Met o.wissel is er een ronde 3: dan wisselen de deuren na elk goed antwoord van plek.
     De kaart heeft gewicht: hij veert, kantelt mee met je vinger en deukt in als hij landt. */
  function vlag(lang) {                                       // "fr-FR" wordt de vlag van FR
    var m = /-([A-Za-z]{2})$/.exec(lang || ""); if (!m) return "";
    return m[1].toUpperCase().replace(/./g, function (c) { return String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 65); });
  }
  Quest.game("koppel", { titel: "Stuur ze goed", icoon: "🚪", render: function (host, o, api) {
    var el = api.el, L = o.links || [], Rt = o.rechts || [], N = Math.min(L.length, Rt.length), taal = !!o.spreek, talen = o.talen;
    var sets = [{ links: L, rechts: Rt, talen: talen }].concat(api.shuffle(o.meer || []).slice(0, o.wissel ? 2 : 1));
    var weg = false, klok = [], raf = 0, reeks = api.reeks(), score = 0, fouten = 0;
    function later(f, ms) { var t = setTimeout(function () { if (!weg) f(); }, ms); klok.push(t); return t; }
    /* de stapel: per ronde vier nieuwe kaarten, zodat er nooit iets dubbel komt */
    var stapel = [];
    sets.forEach(function (x, k) { api.shuffle(L.slice(0, N).map(function (y, i) { return i; })).forEach(function (i) { stapel.push({ i: i, ronde: k + 1 }); }); });
    function gat(k) { return k && k % N === 0 ? "gat " : ""; }
    var pos = 0, huidig = null, ronde = 1;

    var pips = el("div", { class: "sz-pips" + (stapel.length > 8 ? " veel" : ""), "aria-hidden": "true" }, stapel.map(function (s, k) { return el("i", { class: gat(k) }); }));
    var scoreB = el("b", { text: "0" }), rondeEl = el("span", { class: "sz-ronde", text: "Ronde 1" });
    var msg = el("p", { class: "g-msg sz-msg", "aria-live": "polite", text: taal ? "Veeg het zinnetje naar de goede taal. Tikken op de deur mag ook." : "Veeg de kaart naar de goede deur. Tikken op de deur mag ook." });
    var boven = el("div", { class: "sz-rij" }), beneden = el("div", { class: "sz-rij" });
    var deuren = Rt.slice(0, N).map(function (naam, i) {
      var bord = el("span", { class: "sz-bord" }, taal && talen && vlag(talen[i]) ? el("i", { class: "sz-vlag", "aria-hidden": "true", text: vlag(o.talen[i]) }) : null, el("span", { class: "sz-naam", text: naam }));
      var gat = el("span", { class: "sz-gat", "aria-hidden": "true" }, el("span", { class: "sz-blad l" }, el("i", { class: "sz-ruit" }), el("i", { class: "sz-klink" })), el("span", { class: "sz-blad r" }, el("i", { class: "sz-ruit" }), el("i", { class: "sz-klink" })));
      var d = el("button", { type: "button", class: "sz-deur k" + (i % 4), "aria-label": "Deur: " + naam, onclick: function () { if (magTik()) stuur(deur, 0, 0); } },
        gat, bord, el("i", { class: "sz-lamp", "aria-hidden": "true", text: "✓" }));
      var deur = { i: i, el: d, gat: gat, bord: bord, klaar: false, nee: false };
      return deur;
    });
    function zetNeer(volg) {
      var helft = Math.ceil(N / 2);
      volg.forEach(function (d, k) { (k < helft ? boven : beneden).appendChild(d.el); });
    }
    var plek = api.shuffle(deuren); zetNeer(plek);
    var tekst = el("span", { class: "sz-tekst" }), bonusB = el("b", { text: "+10" });
    var hoor = taal ? el("button", { type: "button", class: "sz-hoor", "aria-label": "Hoor het zinnetje", onclick: function () { zeg(); } }, el("span", { "aria-hidden": "true", text: "🔊" })) : null;
    var kaartIn = el("div", { class: "sz-kaart-in" }, tekst, hoor, el("span", { class: "sz-bonus", "aria-hidden": "true" }, "snel ", bonusB));
    var kaart = el("div", { class: "sz-kaart" }, kaartIn);
    var melding = el("div", { class: "sz-melding", "aria-hidden": "true" });
    var kaartSr = el("p", { class: "sr", "aria-live": "polite" });
    /* een deur gaat op slot terwijl hij de focus heeft: geef de focus door aan de volgende deur die nog open kan */
    function opSlot(d) {
      var had = document.activeElement === d.el; d.el.disabled = true;
      if (had) { var v = plek.filter(function (x) { return !x.el.disabled; })[0]; if (v) v.el.focus({ preventScroll: true }); }
    }
    var veld = el("div", { class: "sz-veld" }, boven, el("div", { class: "sz-midden" }), beneden, kaart, melding);
    var wortel = el("div", { class: "sz " + (taal ? "sz-taal" : "sz-hulp") },
      el("div", { class: "sz-hud" }, pips, rondeEl, el("span", { class: "sz-score" }, scoreB, " punten")), veld, msg, kaartSr);
    host.appendChild(wortel);

    /* naam past niet op het bordje? Dan een maatje kleiner. */
    function pasNamen() { deuren.forEach(function (d) { var n = d.bord, f = parseFloat(getComputedStyle(n).fontSize) || 18; n.style.fontSize = ""; while (f > 13 && n.scrollWidth > n.clientWidth + 1) { f--; n.style.fontSize = f + "px"; } }); }
    function zeg() { if (taal && huidig) api.speak(L[huidig.i], talen && talen[huidig.i]); }

    /* ---- de kaart: een veer met gewicht ---- */
    var p = { x: 0, y: 0, vx: 0, vy: 0, r: 0, s: 1, q: 0, qv: 0, o: 1 }, doel = { x: 0, y: 0, s: 1, o: 1 };
    var stand = "leeg", vorig = 0, sleep = null, doelDeur = null, vliegT = 0, kloktijd = 0, klokAan = false, eersteHulp = 0, geland = false, mikDeur = null;
    function teken() {
      kaart.style.transform = "translate(-50%,-50%) translate(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px) rotate(" + p.r.toFixed(2) + "deg) scale(" + (p.s * (1 + p.q)).toFixed(3) + "," + (p.s * (1 - p.q)).toFixed(3) + ")";
      kaart.style.opacity = p.o.toFixed(2);
    }
    function wek() { if (!raf && !weg) { vorig = 0; raf = requestAnimationFrame(stap); } }
    function midden(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
    function thuis() { var r = veld.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
    function naarDeur(d) { var a = midden(d.gat), h = thuis(); return [a[0] - h[0], a[1] - h[1]]; }
    function bonus() { var duur = !huidig || huidig.ronde === 1 ? 9 : huidig.ronde === 2 ? 6 : 7; return klem(Math.ceil(10 * (1 - kloktijd / duur)), 0, 10); }

    function stap(ts) {
      raf = 0; if (weg) return;
      var dt = vorig ? Math.min(0.05, (ts - vorig) / 1000) : 0.016; vorig = ts;
      var rust = true;
      if (klokAan) { kloktijd += dt; var bn = bonus(); if (bn !== stap.b) { stap.b = bn; bonusB.textContent = "+" + bn; kaartIn.classList.toggle("op", bn === 0); } if (bn > 0) rust = false; }
      if (stand === "sleep") {
        /* de vinger stuurt; de kaart kantelt mee met de snelheid */
        var tx = sleep.x, ty = sleep.y, nvx = (tx - p.x) / dt, nvy = (ty - p.y) / dt;
        p.vx += (nvx - p.vx) * 0.35; p.vy += (nvy - p.vy) * 0.35; p.x = tx; p.y = ty;
        p.r += (klem(p.vx * 0.016, -16, 16) - p.r) * 0.22; p.s += (1.06 - p.s) * 0.25; p.o += (1 - p.o) * 0.3; rust = false;
      } else if (stand !== "leeg") {
        var k = stand === "vlieg" ? 190 : 230, c = stand === "vlieg" ? 21 : 19;
        p.vx += (-k * (p.x - doel.x) - c * p.vx) * dt; p.vy += (-k * (p.y - doel.y) - c * p.vy) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.r += (klem(p.vx * 0.012, -14, 14) - p.r) * 0.18;
        p.s += (doel.s - p.s) * (stand === "in" ? 0.3 : 0.16); p.o += (doel.o - p.o) * (stand === "in" ? 0.34 : 0.25);
        var afst = Math.hypot(p.x - doel.x, p.y - doel.y), snel = Math.hypot(p.vx, p.vy);
        if (stand === "kom" && !geland && afst < 14) { geland = true; p.qv += 2.6; api.sfx("pop"); klokAan = true; }
        if (stand === "vlieg") { vliegT += dt; if (afst < 16 || vliegT > 0.75) aankomst(); }
        else if (stand === "in") { vliegT += dt; if (vliegT > 0.22) { stand = "leeg"; p.o = 0; binnen(); } }
        if (afst > 0.4 || snel > 4 || Math.abs(p.s - doel.s) > 0.004 || Math.abs(p.o - doel.o) > 0.01) rust = false;
      }
      /* indeuken en terugveren */
      p.qv += (-420 * p.q - 17 * p.qv) * dt; p.q += p.qv * dt; if (Math.abs(p.q) > 0.002 || Math.abs(p.qv) > 0.02) rust = false;
      teken();
      if (!rust && !raf) raf = requestAnimationFrame(stap);
    }

    function magTik() { return huidig && (stand === "kom" || stand === "thuis") && !sleep; }
    function mik(d) {
      if (mikDeur === d) return;
      if (mikDeur) mikDeur.el.classList.remove("kier");
      mikDeur = d; if (d) { d.el.classList.add("kier"); api.sfx("tick"); }
    }
    function vrij(d) { return d && !d.klaar && !d.nee; }
    /* welke deur ligt in deze richting? */
    function inRichting(dx, dy, ruimte) {
      var best = null, bh = ruimte, a = Math.atan2(dy, dx);
      deuren.forEach(function (d) { if (!vrij(d)) return; var v = naarDeur(d), h = Math.abs(Math.atan2(Math.sin(a - Math.atan2(v[1], v[0])), Math.cos(a - Math.atan2(v[1], v[0])))); if (h < bh) { bh = h; best = d; } });
      return best;
    }
    function onder(x, y) {
      var best = null;
      deuren.forEach(function (d) { var r = d.el.getBoundingClientRect(); if (x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6) best = d; });
      return best;
    }

    kaart.addEventListener("pointerdown", function (e) {
      if (!magTik() || (e.button && e.button !== 0) || (hoor && hoor.contains(e.target))) return;
      try { kaart.setPointerCapture(e.pointerId); } catch (x) {}
      sleep = { id: e.pointerId, sx: e.clientX - p.x, sy: e.clientY - p.y, x: p.x, y: p.y, t0: nu(), ver: 0, spoor: [[e.timeStamp, e.clientX, e.clientY]] };
      stand = "sleep"; kaart.classList.add("vast"); clearTimeout(eersteHulp); e.preventDefault(); wek();
    });
    kaart.addEventListener("pointermove", function (e) {
      if (!sleep || e.pointerId !== sleep.id) return;
      sleep.x = e.clientX - sleep.sx; sleep.y = e.clientY - sleep.sy; sleep.ver = Math.max(sleep.ver, Math.hypot(sleep.x, sleep.y));
      sleep.spoor.push([e.timeStamp, e.clientX, e.clientY]); if (sleep.spoor.length > 6) sleep.spoor.shift();
      if (api.reduced) { p.x = sleep.x; p.y = sleep.y; teken(); }
      var d = onder(e.clientX, e.clientY); if (!vrij(d)) d = Math.hypot(sleep.x, sleep.y) > 34 ? inRichting(sleep.x, sleep.y, 0.9) : null;
      mik(d);
    });
    function los(e) {
      if (!sleep || e.pointerId !== sleep.id) return;
      var s = sleep; sleep = null; kaart.classList.remove("vast");
      try { kaart.releasePointerCapture(e.pointerId); } catch (x) {}
      var a = s.spoor[0], b = s.spoor[s.spoor.length - 1], dt = Math.max(16, b[0] - a[0]), vx = (b[1] - a[1]) / dt * 1000, vy = (b[2] - a[2]) / dt * 1000;
      if (e.timeStamp - b[0] > 110) { vx = 0; vy = 0; }                   // stil gehouden: dat is geen veeg
      var snel = Math.hypot(vx, vy), d = null;
      if (e.type !== "pointercancel") {
        d = onder(e.clientX, e.clientY); if (!vrij(d)) d = null;
        if (!d && snel > 380) d = inRichting(vx, vy, 0.8);
        if (!d && mikDeur) { var v = naarDeur(mikDeur); if (Math.hypot(s.x, s.y) > 0.4 * Math.hypot(v[0], v[1])) d = mikDeur; }
      }
      mik(null);
      if (taal && s.ver < 8 && nu() - s.t0 < 350) zeg();           // kort tikken op het woord: nog een keer horen
      if (d) stuur(d, klem(vx, -2600, 2600), klem(vy, -2600, 2600));
      else { stand = "thuis"; doel.x = 0; doel.y = 0; doel.s = 1; if (api.reduced) { p.x = p.y = p.r = 0; p.s = 1; teken(); } wek(); }
    }
    kaart.addEventListener("pointerup", los); kaart.addEventListener("pointercancel", los);

    /* de kaart gaat op weg naar een deur */
    function stuur(d, vx, vy) {
      if (!huidig || !vrij(d)) return;
      clearTimeout(eersteHulp); klokAan = false; doelDeur = d; vliegT = 0;
      var v = naarDeur(d), goed = d.i === huidig.i;
      if (goed) { d.el.classList.add("open"); api.sfx("whoosh"); doel.x = v[0]; doel.y = v[1]; doel.s = 0.5; }
      else { doel.x = v[0] * 0.74; doel.y = v[1] * 0.74; doel.s = 0.78; }
      if (api.reduced) { stand = "leeg"; p.x = doel.x; p.y = doel.y; p.s = doel.s; p.r = 0; teken(); later(aankomst, 160); return; }
      p.vx = vx; p.vy = vy; stand = "vlieg"; wek();
    }
    function aankomst() {
      var d = doelDeur, k = huidig; if (!d || !k) return;
      if (d.i === k.i) {
        stand = "in"; vliegT = 0; doel.s = 0.16; doel.o = 0;
        if (api.reduced) { p.o = 0; teken(); stand = "leeg"; binnen(); }
        return;
      }
      /* dicht: de kaart botst tegen de deur en stuitert terug */
      fouten++; k.mis = (k.mis || 0) + 1; d.nee = true; d.el.classList.add("nee"); opSlot(d);
      reeks.fout(d.el); api.plus(d.el, "Dicht!", "fout");
      msg.textContent = "Die deur blijft dicht. Probeer een andere."; msg.classList.add("bad");
      var v = naarDeur(d), l = Math.hypot(v[0], v[1]) || 1;
      p.qv += 3.4; p.vx = -v[0] / l * 520; p.vy = -v[1] / l * 520;
      stand = "thuis"; doel.x = 0; doel.y = 0; doel.s = 1; doelDeur = null; klokAan = true;
      if (api.reduced) { p.x = p.y = p.r = p.q = p.qv = 0; p.s = 1; teken(); }
      wek();
    }
    function binnen() {
      var d = doelDeur, k = huidig; doelDeur = null; huidig = null;
      var n = k.mis ? 0 : reeks.goed(scoreB), punten = (k.mis ? 5 : 10) + bonus() + (n > 1 ? Math.min(10, 2 * (n - 1)) : 0);
      if (k.mis) api.sfx("good");
      score += punten; scoreB.textContent = String(score);
      d.el.classList.remove("open"); d.el.classList.add("raak"); api.plof(d.el); api.burst(d.gat, 16); api.plus(d.el, "+" + punten);
      if (k.ronde === 1) { d.klaar = true; d.el.classList.add("klaar"); opSlot(d); } else later(function () { d.el.classList.remove("raak"); }, 700);
      pips.children[pos].className = gat(pos) + (k.mis ? "half" : "af");
      msg.classList.remove("bad"); msg.textContent = n >= 3 ? "Goed! " + n + " op rij." : "Goed!";
      pos++;
      if (pos >= stapel.length) { later(function () { api.done(sterren(), { score: score }); }, api.reduced ? 500 : 900); return; }
      if (stapel[pos].ronde !== ronde) later(wissel, 650);
      else if (ronde === 3) later(function () { deuren.forEach(function (x) { x.el.classList.remove("raak"); }); draai(); later(volgende, api.reduced ? 300 : 640); }, 380);
      else later(volgende, 420);
    }
    function sterren() {
      var t = stapel.length;
      return fouten <= Math.max(1, Math.floor(t / 6)) ? 3 : fouten <= t / 2 ? 2 : 1;
    }

    /* de deuren wisselen van plek (FLIP: alleen transform). In ronde 3 staat elke deur daarna ergens anders */
    function draai() {
      var oud = deuren.map(function (d) { return d.el.getBoundingClientRect(); }), nieuw = plek, pogingen = 0, vast = ronde === 3 ? 0 : 1;
      do { nieuw = api.shuffle(plek); pogingen++; } while (pogingen < 40 && nieuw.filter(function (d, k) { return d === plek[k]; }).length > vast);
      plek = nieuw; zetNeer(plek);
      deuren.forEach(function (d, k) {
        var r = d.el.getBoundingClientRect(), dx = oud[k].left - r.left, dy = oud[k].top - r.top;
        if (!api.reduced && d.el.animate && (dx || dy)) d.el.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "translate(" + dx * 0.5 + "px," + dy * 0.5 + "px) scale(.9)", offset: 0.5 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,.9,.3,1)" });
      });
      api.sfx("whoosh");
    }
    /* nieuwe ronde: andere kaarten, soms ook andere namen op de deuren */
    function wissel() {
      ronde++; var S = sets[ronde - 1], zelfde = S.rechts.join() === Rt.join();
      var kop = "Ronde " + ronde, zin = ronde === 3 ? "De deuren wisselen steeds!" : zelfde ? "Nieuwe zinnetjes. Nu sneller!" : "Nieuwe deuren. Nu sneller!";
      rondeEl.textContent = kop; api.sfx("unlock");
      melding.textContent = ""; melding.appendChild(el("strong", { text: kop })); melding.appendChild(el("span", { text: zin }));
      melding.classList.add("aan"); msg.textContent = kop + ". " + zin;
      later(function () {
        deuren.forEach(function (d) { d.klaar = false; d.el.classList.remove("klaar", "raak", "nee"); d.el.disabled = false; });
        L = S.links; talen = S.talen || talen;
        deuren.forEach(function (d) { var naam = S.rechts[d.i]; d.el.setAttribute("aria-label", "Deur: " + naam); d.bord.querySelector(".sz-naam").textContent = naam; });
        draai(); pasNamen();
      }, api.reduced ? 0 : 500);
      later(function () { melding.classList.remove("aan"); volgende(); }, api.reduced ? 1400 : 1700);
    }

    function volgende() {
      var k = stapel[pos]; huidig = k; kloktijd = 0; klokAan = false; stap.b = -1; geland = false;
      deuren.forEach(function (d) { if (d.nee) { d.nee = false; d.el.classList.remove("nee"); if (!d.klaar) d.el.disabled = false; } });
      tekst.textContent = L[k.i]; kaartSr.textContent = "Nieuwe kaart: " + L[k.i]; bonusB.textContent = "+10"; kaartIn.classList.remove("op");
      kaartIn.style.setProperty("--kant", (pos % 2 ? 1.6 : -1.8) + "deg");
      pips.children[pos].className = gat(pos) + "nu";
      p.x = 0; p.y = api.reduced ? 0 : -70; p.vx = (Math.random() - 0.5) * 240; p.vy = 0; p.r = api.reduced ? 0 : (pos % 2 ? 9 : -9); p.s = api.reduced ? 1 : 0.55; p.o = 0; p.q = 0; p.qv = 0;
      doel.x = 0; doel.y = 0; doel.s = 1; doel.o = 1; stand = "kom";
      if (api.reduced) { p.o = 1; geland = true; klokAan = true; stand = "thuis"; teken(); }
      wek(); zeg();
      /* eerste kaart en er gebeurt niets? Dan wijst de kaart zelf even naar een deur. */
      if (pos === 0 && !api.reduced) eersteHulp = later(function duw() {
        if (!magTik() || !huidig) return; var d = plek[Math.floor(Math.random() * plek.length)], v = naarDeur(d), l = Math.hypot(v[0], v[1]) || 1;
        p.vx += v[0] / l * 620; p.vy += v[1] / l * 620; wek(); eersteHulp = later(duw, 3200);
      }, 4200);
    }

    function opMaat() {
      if (weg) return; veld.style.height = "312px";
      veld.style.height = Math.floor(klem(312 + ruimte(host, wortel), 312, 660)) + "px"; pasNamen();
    }
    window.addEventListener("resize", opMaat);
    teken(); opMaat(); later(function () { opMaat(); if (N) volgende(); else api.done(1); }, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!weg) pasNamen(); });
    return function () {
      weg = true; cancelAnimationFrame(raf); klok.forEach(clearTimeout); window.removeEventListener("resize", opMaat);
      try { if (taal && window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    };
  } });
})();
