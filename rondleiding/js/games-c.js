/* Missie Vellesan: snelle spelletjes voor de speelhal (overal te spelen). Contract: GAMES.md */
(function () {
  "use strict";
  if (!window.Quest) return;
  function timerBar(api, secs, onEnd) {
    var bar = api.el("div", { class: "gc-timer", "aria-hidden": "true" }, api.el("i"));
    var t0 = 0, raf = 0, stopped = false;
    function tick(t) {
      if (stopped) return;
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / (secs * 1000));
      bar.firstChild.style.transform = "scaleX(" + (1 - p) + ")";
      if (p >= 1) { stopped = true; onEnd(); return; }
      raf = requestAnimationFrame(tick);
    }
    return { el: bar, start: function () { raf = requestAnimationFrame(tick); }, stop: function () { stopped = true; cancelAnimationFrame(raf); } };
  }

  /* Goed of fout? Korte zinnen over de school, zo snel mogelijk. */
  Quest.game("goedfout", { titel: "Goed of fout?", icoon: "⚡", render: function (host, o, api) {
    var el = api.el, items = api.shuffle(o.zinnen).slice(0, o.aantal || 8), i = 0, score = 0, ended = false, busy = false;
    var card = el("div", { class: "gc-card", "aria-live": "polite" }), count = el("p", { class: "gc-count" });
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var timer = timerBar(api, o.seconden || 45, finish);
    var bGoed = el("button", { type: "button", class: "btn big gc-goed", onclick: function () { answer(true); } }, "Goed");
    var bFout = el("button", { type: "button", class: "btn big ghost gc-fout", onclick: function () { answer(false); } }, "Fout");
    var row = el("div", { class: "gc-row" }, bGoed, bFout);
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); host.appendChild(row); timer.start(); show(); } }, "Start!");
    host.appendChild(timer.el); host.appendChild(count); host.appendChild(card); host.appendChild(msg); host.appendChild(start);
    card.appendChild(el("p", { class: "gc-big", text: "Lees de zin en tik op Goed of Fout. Je hebt " + (o.seconden || 45) + " seconden." }));
    function show() {
      busy = false;
      count.textContent = "Vraag " + (i + 1) + " van " + items.length + " · " + score + " goed";
      card.textContent = ""; var p = el("p", { class: "gc-big", text: items[i][0] }); card.appendChild(p);
      card.classList.remove("gc-in"); void card.offsetWidth; card.classList.add("gc-in");
    }
    function answer(v) {
      if (ended || busy) return; busy = true;
      var ok = v === items[i][1];
      if (ok) { score++; api.sfx("good"); msg.textContent = "Goed zo!"; }
      else { api.sfx("bad"); msg.textContent = "Juiste antwoord: " + (items[i][1] ? "Goed" : "Fout") + "."; }
      card.classList.remove("gc-ok", "gc-no"); void card.offsetWidth; card.classList.add(ok ? "gc-ok" : "gc-no");
      i++;
      if (i >= items.length) finish(); else setTimeout(function () { if (!ended) show(); }, 350);
    }
    function finish() {
      if (ended) return; ended = true; timer.stop();
      bGoed.disabled = bFout.disabled = true;
      card.textContent = ""; card.appendChild(el("p", { class: "gc-big", text: score + " van de " + items.length + " goed!" }));
      api.burst(card, 30);
      api.done(score >= items.length - 1 ? 3 : score >= items.length / 2 ? 2 : 1);
    }
    return function () { ended = true; timer.stop(); };
  } });

  /* Memory: vak en ding dat erbij hoort. */
  Quest.game("memory", { titel: "Vakken-memory", icoon: "🧠", render: function (host, o, api) {
    var el = api.el, cards = [], open = [], found = 0, moves = 0, lock = false;
    o.paren.forEach(function (p, k) { cards.push({ k: k, t: p[0], ic: p[1] }); cards.push({ k: k, t: p[0], ic: p[1], vak: true }); });
    cards = api.shuffle(cards);
    var grid = el("div", { class: "gc-mem" }), msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Tik op twee kaarten." });
    cards.forEach(function (c) {
      var b = el("button", { type: "button", class: "gc-tile", "aria-label": "Verborgen kaart" },
        el("span", { class: "gc-back", "aria-hidden": "true", text: "V" }),
        el("span", { class: "gc-front" }, c.vak ? el("strong", { text: c.t }) : el("span", { class: "gc-ic", text: c.ic })));
      b.addEventListener("click", function () {
        if (lock || b.classList.contains("up")) return;
        b.classList.add("up"); b.setAttribute("aria-label", c.vak ? c.t : c.ic); api.sfx("tap");
        open.push({ c: c, b: b });
        if (open.length === 2) {
          moves++; lock = true;
          var a = open[0], z = open[1]; open = [];
          if (a.c.k === z.c.k && a.c.vak !== z.c.vak) {
            found++; api.sfx("good"); a.b.classList.add("got"); z.b.classList.add("got"); lock = false;
            msg.textContent = found < o.paren.length ? "Paar gevonden!" : "Alle paren gevonden!";
            if (found === o.paren.length) { api.burst(grid, 40); api.done(moves <= o.paren.length + 3 ? 3 : moves <= o.paren.length * 2 + 2 ? 2 : 1); }
          } else {
            api.sfx("bad");
            setTimeout(function () { a.b.classList.remove("up"); z.b.classList.remove("up"); a.b.setAttribute("aria-label", "Verborgen kaart"); z.b.setAttribute("aria-label", "Verborgen kaart"); lock = false; }, api.reduced ? 500 : 850);
          }
        }
      });
      grid.appendChild(b);
    });
    host.appendChild(grid); host.appendChild(msg);
  } });

  /* Waar is het? Op welke etage ligt deze plek. Vaste antwoorden: plekken [tekst, nummer] met `etages`.
     Eigen antwoorden per vraag (Welk vak?): plekken { v, opties (de eerste is goed), beeld, alt }. */
  Quest.game("etage", { titel: "Waar is het?", icoon: "🧭", render: function (host, o, api) {
    var el = api.el, i = 0, score = 0, busy = false, ended = false, wacht = 0;
    var items = api.shuffle(o.plekken).map(function (p) {
      return Array.isArray(p) ? { v: p[0], goed: o.etages[p[1]], opties: o.etages } : { v: p.v, goed: p.opties[0], opties: api.shuffle(p.opties), beeld: p.beeld, alt: p.alt };
    });
    items.forEach(function (x) { if (x.beeld) new Image().src = x.beeld; });
    var card = el("div", { class: "gc-card", "aria-live": "polite" }), msg = el("p", { class: "g-msg", "aria-live": "polite" }), count = el("p", { class: "gc-count" });
    var row = el("div", { class: "gc-row" + (o.etages ? " three" : "") });
    function show() {
      if (ended) return;
      var x = items[i]; busy = false;
      count.textContent = (i + 1) + " van " + items.length;
      card.textContent = ""; card.classList.toggle("met-foto", !!x.beeld);
      if (x.beeld) card.appendChild(el("img", { class: "gc-foto", src: x.beeld, alt: x.alt, width: "800", height: "600" }));
      card.appendChild(el("p", { class: "gc-big", text: x.v }));
      card.classList.remove("gc-in", "gc-ok", "gc-no"); void card.offsetWidth; card.classList.add("gc-in");
      var had = row.contains(document.activeElement);
      row.textContent = "";
      x.opties.forEach(function (naam) { row.appendChild(el("button", { type: "button", class: "btn ghost big", onclick: function (e) { pick(naam, e.currentTarget); } }, naam)); });
      if (had) row.firstChild.focus();
    }
    function pick(naam, knop) {
      if (i >= items.length || busy) return; busy = true;
      var x = items[i], ok = naam === x.goed;
      if (ok) { score++; api.sfx("good"); msg.textContent = "Goed!"; } else { api.sfx("bad"); msg.textContent = "Juiste antwoord: " + x.goed + "."; knop.classList.add("gc-fout"); }
      [].forEach.call(row.children, function (b) { if (b.textContent === x.goed) b.classList.add("gc-was"); });
      card.classList.add(ok ? "gc-ok" : "gc-no");
      i++;
      if (i >= items.length) { card.textContent = ""; card.classList.remove("met-foto"); card.appendChild(el("p", { class: "gc-big", text: score + " van de " + items.length + " goed!" })); api.done(score >= items.length - 1 ? 3 : score >= items.length / 2 ? 2 : 1); }
      else wacht = setTimeout(show, ok ? 600 : 1400);
    }
    host.appendChild(count); host.appendChild(card); host.appendChild(row); host.appendChild(msg);
    show();
    return function () { ended = true; clearTimeout(wacht); };
  } });

  /* Talenrace: lees de zin en stuur hem naar de goede vlag. Tikken of vegen (links, omlaag, rechts), of de pijltjes. */
  Quest.game("talenrace", { titel: "Welke taal is dit?", icoon: "💬", render: function (host, o, api) {
    var el = api.el, talen = [["Frans", "fr"], ["Duits", "de"], ["Spaans", "es"]], SECS = o.seconden || 45, doel = o.doel || 10;
    var stapel = [], nu = null, score = 0, reeks = 0, beste = 0, bezig = false, ended = false, wacht = 0, van = null;
    var timer = timerBar(api, SECS, finish);
    var count = el("p", { class: "gc-count", text: "Doel: " + doel + " goed in " + SECS + " seconden" });
    var card = el("div", { class: "gc-card tr-kaart" }, el("p", { class: "gc-big", text: "Veeg de zin naar de goede vlag. Of tik op de vlag." }));
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var knoppen = talen.map(function (t, k) {
      return el("button", { type: "button", class: "tr-vlag", onclick: function () { kies(k); } }, el("i", { class: "tr-" + t[1], "aria-hidden": "true" }), el("span", { text: t[0] }));
    });
    var rij = el("div", { class: "tr-rij" }, knoppen);
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); rij.classList.add("aan"); timer.start(); volgende(); knoppen[0].focus({ preventScroll: true }); } }, "Start!");
    host.appendChild(timer.el); host.appendChild(count); host.appendChild(card); host.appendChild(rij); host.appendChild(msg); host.appendChild(start);
    function stand() { count.textContent = score + " van " + doel + " goed" + (reeks >= 3 ? " · 🔥 " + reeks + " op een rij" : ""); }
    function volgende() {
      if (ended) return;
      if (!stapel.length) stapel = api.shuffle(o.zinnen);
      nu = stapel.pop(); bezig = false; stand();
      card.textContent = ""; card.style.transform = "";
      card.appendChild(el("p", { class: "gc-big", lang: talen[nu[1]][1], "aria-live": "polite", text: nu[0] }));
      card.classList.remove("gc-ok", "gc-no", "gc-in"); void card.offsetWidth; card.classList.add("gc-in");
    }
    function kies(k) {
      if (!nu || bezig || ended) return; bezig = true;
      var ok = k === nu[1];
      if (ok) { score++; reeks++; beste = Math.max(beste, reeks); api.sfx("good"); api.burst(knoppen[k], 10); } else { reeks = 0; api.sfx("bad"); }
      card.style.transform = ok && !api.reduced ? "translate(" + (k - 1) * 40 + "%,30%) scale(.5)" : "";
      card.classList.add(ok ? "gc-ok" : "gc-no");
      msg.textContent = (ok ? "Goed! " : "Dit is " + talen[nu[1]][0] + ". ") + "Het betekent: " + nu[2];
      stand();
      wacht = setTimeout(volgende, ok ? 500 : 1500);
    }
    function finish() {
      if (ended) return; ended = true; clearTimeout(wacht); timer.stop();
      rij.classList.remove("aan"); knoppen.forEach(function (b) { b.disabled = true; });
      card.style.transform = ""; card.classList.remove("gc-ok", "gc-no"); card.textContent = "";
      card.appendChild(el("p", { class: "gc-big", text: "Tijd om! " + score + " goed" + (beste >= 3 ? ", " + beste + " op een rij." : ".") }));
      api.done(score >= doel ? 3 : score >= doel / 2 ? 2 : 1);
    }
    /* vegen: links is Frans, omlaag is Duits, rechts is Spaans */
    card.addEventListener("pointerdown", function (e) { if (!nu || bezig || ended) return; van = [e.clientX, e.clientY]; try { card.setPointerCapture(e.pointerId); } catch (x) {} });
    card.addEventListener("pointermove", function (e) { if (van) card.style.transform = "translate(" + (e.clientX - van[0]) + "px," + Math.max(0, e.clientY - van[1]) + "px)"; });
    card.addEventListener("pointerup", function (e) {
      if (!van) return;
      var dx = e.clientX - van[0], dy = e.clientY - van[1]; van = null; card.style.transform = "";
      if (Math.abs(dx) > 50 && Math.abs(dx) > dy) kies(dx < 0 ? 0 : 2); else if (dy > 45) kies(1);
    });
    card.addEventListener("pointercancel", function () { van = null; if (!bezig) card.style.transform = ""; });
    function toets(e) { var k = { ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 }[e.key]; if (k != null && nu && !ended) { e.preventDefault(); kies(k); } }
    host.addEventListener("keydown", toets);
    return function () { ended = true; clearTimeout(wacht); timer.stop(); };
  } });

  /* Gym: tik als de pijl naar de basket wijst. Vanaf 3 punten beweegt de basket. */
  Quest.game("basket", { titel: "Schiet op de basket", icoon: "🏀", render: function (host, o, api) {
    var el = api.el, SECS = o.seconden || 45, doel = o.doel || 8, W = 360, H = 400, BY = 350, RY = 118;
    var score = 0, reeks = 0, bezig = false, ended = false, loopt = false, raf = 0, t0 = 0, hoek = 0, hx = 180, bal = null, vorig = 0, fase = 0;
    var timer = timerBar(api, SECS, finish);
    var count = el("p", { class: "gc-count", text: "Doel: " + doel + " keer raak in " + SECS + " seconden" });
    var veld = el("div", { class: "bk-veld" });
    veld.innerHTML = "<svg viewBox='0 0 360 400' aria-hidden='true'><rect width='360' height='400' fill='#f2dfc0'/><g stroke='#c79a5b' stroke-width='5'><path d='M22 40V250M82 40V250M22 60H82M22 88H82M22 116H82M22 144H82M22 172H82M22 200H82M22 228H82'/></g><rect y='262' width='360' height='138' fill='#cf8a45'/><path d='M0 262H360' stroke='#8a5526' stroke-width='4'/><path d='M70 400Q180 270 290 400' fill='none' stroke='#fff' stroke-width='5'/>" +
      "<g class='bk-b'><rect x='-52' y='-74' width='104' height='72' rx='6' fill='#fff' stroke='#24304f' stroke-width='4'/><rect x='-20' y='-44' width='40' height='30' fill='none' stroke='#e4572e' stroke-width='4'/><path d='M-24 4L-15 38M24 4L15 38M-8 4L-5 38M8 4L5 38M-20 20H20' stroke='#56607a' stroke-width='2.5'/></g>" +
      "<g class='bk-pijl'><path d='M0 -40V-112' stroke='#24304f' stroke-width='9' stroke-linecap='round'/><path d='M-17 -104L0 -134L17 -104Z' fill='#24304f'/></g>" +
      "<g class='bk-bal'><circle r='27' fill='#f07f1f' stroke='#5c2a06' stroke-width='3'/><path d='M-27 0H27M0 -27V27M-19 -19Q0 0 -19 19M19 -19Q0 0 19 19' fill='none' stroke='#5c2a06' stroke-width='3'/></g>" +
      "<ellipse class='bk-ring' rx='29' ry='7' fill='none' stroke='#e4572e' stroke-width='6'/></svg>";
    var gB = veld.querySelector(".bk-b"), gR = veld.querySelector(".bk-ring"), gP = veld.querySelector(".bk-pijl"), gBal = veld.querySelector(".bk-bal");
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Tik als de pijl naar de basket wijst." });
    var knop = el("button", { type: "button", class: "btn big glow bk-knop", onclick: function () { if (!loopt) { loopt = true; knop.textContent = "Gooi!"; timer.start(); stand(); } else gooi(); } }, "Start!");
    veld.addEventListener("pointerdown", function () { if (loopt) gooi(); });
    [timer.el, count, veld, msg, knop].forEach(function (n) { host.appendChild(n); });
    function stand() { count.textContent = score + " van " + doel + " raak" + (reeks >= 3 ? " · 🔥 " + reeks + " op een rij" : ""); }
    function gooi() {
      if (bezig || ended) return; bezig = true;
      var x = 180 + Math.tan(hoek * Math.PI / 180) * (BY - RY), mis = x - hx;
      bal = { t: 0, x: x, raak: Math.abs(mis) < 25, rand: Math.abs(mis) < 48, kant: mis < 0 ? -1 : 1 };
      api.sfx("whoosh");
    }
    function klaar() {
      if (bal.raak) { score++; reeks++; api.sfx("coin"); msg.textContent = reeks >= 3 ? "Wat een reeks!" : "Raak!"; api.burst(gR, 14); }
      else { reeks = 0; api.sfx("bad"); msg.textContent = bal.rand ? "Bijna! Op de rand." : "Mis. Wacht op het goede moment."; }
      stand();
    }
    function teken(t) {
      if (ended) return;
      var dt = t0 ? Math.min(50, t - t0) / 1000 : 0; t0 = t; fase += dt;
      if (!bezig) hoek = Math.sin(fase * (api.reduced ? 1.1 : 1.7 + Math.min(score, 8) * 0.12)) * 34;
      if (score >= 3 && !api.reduced && !(bal && bal.t > 0)) { vorig += dt; hx = 180 + Math.sin(vorig * (0.7 + score * 0.05)) * 85; }
      gB.setAttribute("transform", "translate(" + hx + "," + RY + ")"); gR.setAttribute("transform", "translate(" + hx + "," + RY + ")");
      gP.setAttribute("transform", "translate(180," + BY + ") rotate(" + hoek + ")"); gP.style.opacity = bezig ? 0 : 1;
      var bx = 180, by = BY, s = 1;
      if (bal) {
        bal.t += dt / 0.62;
        if (bal.t < 1) { var p = bal.t; bx = 180 + (bal.x - 180) * p; by = BY + (RY - 6 - BY) * p - Math.sin(p * Math.PI) * 60; s = 1 - 0.42 * p; }
        else {
          if (!bal.klaar) { bal.klaar = true; klaar(); }
          var q = (bal.t - 1) / 0.8; s = 0.58;
          bx = bal.raak ? hx : bal.x + bal.kant * (bal.rand ? 90 : 30) * q; by = RY - 6 + 190 * q * q + (bal.raak ? 20 * q : -40 * q);
          if (q >= 1) { bal = null; bezig = false; bx = 180; by = BY; s = 1; }
        }
      }
      // na de worp valt de bal achter de ring langs naar beneden, in het net
      gBal.setAttribute("transform", "translate(" + bx + "," + by + ") scale(" + s + ")");
      raf = requestAnimationFrame(teken);
    }
    function finish() {
      if (ended) return; ended = true; cancelAnimationFrame(raf); timer.stop(); knop.remove();
      msg.textContent = "Tijd om! " + score + " keer raak."; api.burst(veld, 30);
      api.done(score >= doel ? 3 : score >= doel / 2 ? 2 : 1);
    }
    raf = requestAnimationFrame(teken);
    return function () { ended = true; cancelAnimationFrame(raf); timer.stop(); };
  } });

  /* Dans: spring op de tegel die oplicht, precies als de ring dicht is. Het gaat steeds sneller. */
  Quest.game("dans", { titel: "Op de dansvloer", icoon: "💃", render: function (host, o, api) {
    var el = api.el, N = o.stappen || 24, LIED = [0, 4, 7, 4, 5, 9, 12, 9, 7, 11, 14, 11, 12, 7, 4, 0], waar = 4, aan = -1, i = 0, punten = 0, raak = 0, reeks = 0, t0 = 0, duur = 0, ended = false, wacht = 0;
    var count = el("p", { class: "gc-count", text: N + " danspassen op de maat" });
    var tegels = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return el("button", { type: "button", class: "dv-tegel", "aria-label": "Tegel rij " + (Math.floor(k / 3) + 1) + ", kolom " + (k % 3 + 1), onpointerdown: function (e) { e.preventDefault(); stap(k); }, onclick: function (e) { if (!e.detail) stap(k); } }, el("i", { "aria-hidden": "true" })); });
    var danser = el("span", { class: "dv-danser", "aria-hidden": "true" }, el("b", { text: api.dier }));
    var vloer = el("div", { class: "dv-vloer" }, tegels, danser);
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Een tegel licht op. Tik erop als de ring precies dicht is." });
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); msg.textContent = "Daar gaan we!"; wacht = setTimeout(volgende, 700); } }, "Start de muziek!");
    [count, vloer, msg, start].forEach(function (n) { host.appendChild(n); });
    zet(4);
    function zet(k) { waar = k; danser.style.transform = "translate(" + (k % 3) * 100 + "%," + Math.floor(k / 3) * 100 + "%)"; danser.classList.remove("hop"); void danser.offsetWidth; danser.classList.add("hop"); }
    function volgende() {
      if (ended) return;
      if (i >= N) return finish();
      var k; do { k = Math.floor(Math.random() * 9); } while (k === waar);
      duur = (1150 - i * 17) * (api.reduced ? 1.5 : 1); aan = k; t0 = performance.now(); i++;
      count.textContent = "Pas " + i + " van " + N + (reeks >= 5 ? " · 🔥 " + reeks + " op een rij" : "");
      tegels[k].style.setProperty("--duur", duur + "ms"); tegels[k].classList.add("aan"); api.sfx("tick");
      wacht = setTimeout(function () { af(k, "mis"); reeks = 0; msg.textContent = "Te laat!"; wacht = setTimeout(volgende, 220); }, duur + 260);
    }
    function af(k, hoe) { aan = -1; tegels[k].classList.remove("aan"); tegels[k].classList.add(hoe); setTimeout(function () { tegels[k].classList.remove(hoe); }, 260); }
    function stap(k) {
      if (ended || aan < 0) return;
      if (k !== aan) { reeks = 0; api.sfx("bad"); msg.textContent = "Niet die! Kijk waar het licht is."; return; }
      clearTimeout(wacht);
      var fout = Math.abs(performance.now() - t0 - duur), top = fout < 190;
      punten += top ? 2 : 1; raak++; reeks++; zet(k); af(k, top ? "top" : "goed");
      msg.textContent = top ? "Precies op de maat!" : "Goed! Wacht tot de ring dicht is.";
      api.sfx("note:" + LIED[(i - 1) % LIED.length]);
      wacht = setTimeout(volgende, Math.max(120, duur + 200 - (performance.now() - t0)));
    }
    var pijl = { ArrowUp: -3, ArrowDown: 3, ArrowLeft: -1, ArrowRight: 1 };
    host.addEventListener("keydown", function (e) {
      var k = tegels.indexOf(document.activeElement), d = pijl[e.key]; if (k < 0 || !d) return;
      e.preventDefault(); if (Math.abs(d) === 1 && Math.floor((k + d) / 3) !== Math.floor(k / 3)) return;
      if (tegels[k + d]) tegels[k + d].focus();
    });
    function finish() {
      if (ended) return; ended = true;
      count.textContent = raak + " van " + N + " passen goed"; msg.textContent = "Applaus! Je hebt " + punten + " punten.";
      danser.classList.add("buig"); api.burst(vloer, 40);
      api.done(punten >= N * 1.4 ? 3 : raak >= N / 2 ? 2 : 1);
    }
    return function () { ended = true; clearTimeout(wacht); };
  } });
})();
