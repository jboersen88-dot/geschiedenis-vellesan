/* Mini-games B: scherm, automaat, getal, vang, stroom, typen, sorteer, woord */
(function () {
  "use strict";

  /* ---------- hulpjes ---------- */
  function tracker() {
    var list = [];
    return {
      timeout: function (f, ms) { var id = setTimeout(f, ms); list.push(["t", id]); return id; },
      interval: function (f, ms) { var id = setInterval(f, ms); list.push(["i", id]); return id; },
      listen: function (t, ev, fn, opt) { t.addEventListener(ev, fn, opt); list.push(["l", t, ev, fn, opt]); },
      clear: function () {
        list.forEach(function (x) {
          if (x[0] === "t") clearTimeout(x[1]);
          else if (x[0] === "i") clearInterval(x[1]);
          else x[1].removeEventListener(x[2], x[3], x[4]);
        });
        list = [];
      }
    };
  }
  function money(c) { return "€ " + (c / 100).toFixed(2).replace(".", ","); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function setup(host, api, cls) {
    host.classList.add("gb", cls);
    if (api.reduced) host.classList.add("gb-red");
  }
  function shake(node, api, T) {
    node.classList.remove("gb-shake", "gb-flash");
    void node.offsetWidth;
    if (!api.reduced) node.classList.add("gb-shake");
    node.classList.add("gb-flash");
    T.timeout(function () { node.classList.remove("gb-shake", "gb-flash"); }, 520);
  }
  function msgEl(api) { return api.el("p", { class: "g-msg gb-msg", "aria-live": "polite" }); }
  function say(m, text, kind) {
    m.textContent = text || "";
    m.className = "g-msg gb-msg" + (kind ? " is-" + kind : "");
  }
  function once(fn) { var d = false; return function () { if (d) return; d = true; fn.apply(null, arguments); }; }

  /* =========================================================
     1. SCHERM
     ========================================================= */
  /* Je zit in klas 1B, zoekt je lokaal op het roosterscherm en rent met je dier naar de goede deur voor de bel gaat.
     Rondes en de slotvraag staan in o.rondes (data/stops.js): { v, rijen: [[uur, klas, vak, lokaal]], opties, goed, uitleg, tip }.
     Een ronde met rijen heeft deuren en een tijdbalk (sec): te laat kost een ster, meer niet. */
  Quest.game("scherm", {
    titel: "Kom op tijd!", icoon: "📺",
    render: function (host, o, api) {
      setup(host, api, "scherm");
      var T = tracker(), E = api.el;
      var rs = o.rondes || [], n = -1, strafpunten = 0, klok = 0, bezig = false, R = api.reeks(), punten = 0, over = 1, tik = 9;
      var list = E("div", { class: "scherm-list", role: "table", "aria-label": "Roosterscherm" });
      var screen = E("div", { class: "scherm-tv" },
        E("div", { class: "scherm-head" }, E("div", { class: "scherm-title" }, E("span", { class: "scherm-dot" }), E("span", { text: "Rooster van vandaag" }))), list);
      var stand = E("div", { class: "scherm-stand", "aria-hidden": "true" });
      var stap = E("p", { class: "scherm-stap" });
      var q = E("p", { class: "scherm-q", tabindex: "-1" });
      var vul = E("i"), balk = E("div", { class: "scherm-tijd", "aria-hidden": "true" }, vul);
      var tip = E("p", { class: "scherm-tip" });
      var loper = E("div", { class: "scherm-loper", "aria-hidden": "true" }, E("span", { text: api.dier || "🦊" }));
      var grid = E("div", { class: "scherm-opts" }), msg = msgEl(api), verder = E("div", { class: "g-row center" });
      [stap, screen, stand, balk, q, tip, grid, loper, msg, verder].forEach(function (x) { host.appendChild(x); });

      function rijen(r) {
        list.textContent = "";
        r.forEach(function (x) {
          list.appendChild(E("div", { class: "scherm-row", role: "row" },
            E("span", { class: "scherm-uur", role: "cell", text: x[0] }),
            E("span", { class: "scherm-les", role: "cell" }, E("b", { text: x[1] }), " " + x[2]),
            E("span", { class: "scherm-st", role: "cell", text: x[3] })));
        });
      }
      function stop() { if (klok) { clearInterval(klok); klok = 0; } balk.classList.remove("is-krap"); }
      /* het dier rent naar een deur; daarna pas klopt of klopt het niet */
      function ren(b, klaar) {
        if (!b) { loper.style.transform = "translateX(" + grid.clientWidth / 2 + "px)"; return; }
        api.sfx("whoosh");
        loper.style.transform = "translateX(" + (b.offsetLeft - grid.offsetLeft + b.offsetWidth / 2) + "px)";
        T.timeout(klaar, api.reduced ? 0 : 480);
      }
      function start(SEC) {
        var tot = Date.now() + SEC * 1000; tik = 9;
        klok = setInterval(function () {
          over = Math.max(0, (tot - Date.now()) / 1000 / SEC);
          vul.style.transform = "scaleX(" + over + ")";
          var sec = Math.ceil(over * SEC); if (sec <= 5 && sec < tik) { tik = sec; balk.classList.add("is-krap"); if (sec) api.sfx("tick"); }   // de laatste seconden tikken
          if (!over) { stop(); strafpunten++; api.sfx("bad"); api.schud(balk, 6); say(msg, "De bel is gegaan! Zoek rustig verder.", "bad"); }
        }, api.reduced ? 1000 : 100);
      }
      function ronde(focus) {
        var r = rs[n]; bezig = true;
        stap.textContent = "Vraag " + (n + 1) + " van " + rs.length;
        screen.hidden = stand.hidden = balk.hidden = loper.hidden = !r.rijen;
        grid.className = r.rijen ? "scherm-gang" : "scherm-opts";
        if (r.rijen) rijen(r.rijen);
        q.textContent = r.v; tip.textContent = r.tip || ""; say(msg, ""); verder.textContent = ""; grid.textContent = "";
        vul.style.transform = "scaleX(1)"; over = r.rijen ? 1 : 0; loper.classList.remove("is-binnen");
        api.shuffle(r.opties.map(function (t, i) { return i; })).forEach(function (k) {
          var b = E("button", { type: "button", class: r.rijen ? "scherm-deur" : "btn ghost scherm-opt" }, E("span", { text: r.opties[k] }));
          b.onclick = function () {
            if (!bezig) return;
            if (!r.rijen) { kies(); return; }
            bezig = false; ren(b, function () { bezig = true; kies(); });
          };
          function kies() {
            if (k !== r.goed) {
              strafpunten++; b.disabled = true; b.classList.add("is-wrong");
              R.fout(); shake(b, api, T); say(msg, r.fout || "Nee. Kijk nog eens goed.", "bad"); return;
            }
            bezig = false; stop();
            var p = 50 + Math.round(over * 50); punten += p;
            var rk = R.goed(); b.classList.add("is-right"); api.plus(b, (rk >= 3 ? rk + " op rij! " : "") + "+" + p, rk >= 3 ? "reeks" : ""); api.burst(b); say(msg, r.uitleg, "good");
            if (r.rijen) { loper.classList.add("is-binnen"); T.timeout(function () { loper.hidden = true; }, api.reduced ? 0 : 420); }   // het dier loopt het lokaal in
            Array.prototype.forEach.call(grid.children, function (x) { x.disabled = true; });
            if (n < rs.length - 1) {
              var nb = E("button", { type: "button", class: "btn glow", text: "Volgende", onclick: function () { n++; ronde(true); } });
              verder.appendChild(nb); nb.focus();
            } else T.timeout(function () { api.done(Math.max(1, 3 - strafpunten), { score: Math.max(0, punten - strafpunten * 20) }); }, 900);
          }
          grid.appendChild(b);
        });
        if (r.rijen) { ren(null); start(r.sec || 20); }
        if (focus) q.focus();
      }
      // eerst rustig lezen, dan pas de tijd
      if (rs.length) {
        rijen(rs[0].rijen || []); balk.hidden = loper.hidden = true;
        q.textContent = o.start || "Klaar?";
        verder.appendChild(E("button", { type: "button", class: "btn glow big", text: "Start", onclick: function (e) { e.currentTarget.remove(); api.aftel(function () { n = 0; ronde(true); }, screen); } }));
      }
      return function () { stop(); T.clear(); };
    }
  });

  /* =========================================================
     2. AUTOMAAT
     ========================================================= */
  Quest.game("automaat", {
    titel: "Koop iets lekkers", icoon: "🥤",
    render: function (host, o, api) {
      setup(host, api, "automaat");
      var T = tracker(), E = api.el, BUDGET = 300, finished = false;
      var items = [
        { id: "water", n: "Water", e: "💧", p: 100 },
        { id: "appelsap", n: "Appelsap", e: "🧃", p: 120 },
        { id: "choco", n: "Chocomelk", e: "🥛", p: 150 },
        { id: "banaan", n: "Banaan", e: "🍌", p: 60 },
        { id: "krent", n: "Krentenbol", e: "🍞", p: 80 },
        { id: "muesli", n: "Mueslireep", e: "🥜", p: 110 },
        { id: "chips", n: "Chips", e: "🍟", p: 140 },
        { id: "koek", n: "Koek", e: "🍪", p: 90 }
      ];
      var chosen = []; // ids
      var display = E("div", { class: "automaat-display", "aria-live": "polite" });
      var lblSmall = E("span", { class: "automaat-lbl", text: "Je hebt nog" });
      var dText = E("span", { class: "automaat-amount", text: money(BUDGET) });
      display.appendChild(lblSmall); display.appendChild(dText);
      var shelf = E("div", { class: "automaat-shelf" });
      var btns = {};
      items.forEach(function (it, i) {
        var b = E("button", { type: "button", class: "automaat-item", "aria-pressed": "false", "aria-label": it.n + " " + money(it.p) },
          E("span", { class: "automaat-code", text: "A" + (i + 1) }),
          E("span", { class: "automaat-emo", text: it.e }),
          E("span", { class: "automaat-name", text: it.n }),
          E("span", { class: "automaat-price", text: money(it.p) }));
        b.onclick = function () { toggle(it.id); };
        btns[it.id] = b; shelf.appendChild(b);
      });
      var glass = E("div", { class: "automaat-glass" }, shelf, E("div", { class: "automaat-reflect", "aria-hidden": "true" }));
      var tray = E("div", { class: "automaat-tray", "aria-label": "Jouw mandje" });
      var slot = E("div", { class: "automaat-slot" }, tray);
      var pay = E("button", { type: "button", class: "btn automaat-pay", text: "Betaal" });
      var msg = msgEl(api);
      var side = E("div", { class: "automaat-side" }, display, slot, pay);
      var body = E("div", { class: "automaat-body" }, glass, side);
      var machine = E("div", { class: "automaat-machine" }, E("div", { class: "automaat-top", "aria-hidden": "true" }, E("span", { text: "SNACK & DRINK" })), body);
      host.appendChild(machine); host.appendChild(msg);

      function total() { return chosen.reduce(function (s, id) { return s + find(id).p; }, 0); }
      function find(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; }
      function refresh() {
        var left = BUDGET - total();
        display.classList.toggle("is-over", left < 0);
        if (left < 0) { lblSmall.textContent = "Te veel"; dText.textContent = "- " + money(-left); }
        else { lblSmall.textContent = "Je hebt nog"; dText.textContent = money(left); }
        items.forEach(function (it) {
          var on = chosen.indexOf(it.id) >= 0;
          btns[it.id].classList.toggle("is-on", on);
          btns[it.id].setAttribute("aria-pressed", on ? "true" : "false");
        });
        tray.textContent = "";
        if (!chosen.length) tray.appendChild(E("span", { class: "automaat-empty", text: "Tik op iets lekkers" }));
        chosen.forEach(function (id) {
          var it = find(id);
          var c = E("button", { type: "button", class: "automaat-chip", "aria-label": it.n + " weghalen" }, E("span", { text: it.e }), E("small", { text: money(it.p) }));
          c.onclick = function () { if (!finished) toggle(id); };
          tray.appendChild(c);
        });
      }
      function toggle(id) {
        if (finished) return;
        var i = chosen.indexOf(id);
        if (i >= 0) { chosen.splice(i, 1); api.sfx("pop"); }
        else { chosen.push(id); api.sfx("tap"); }
        say(msg, "");
        refresh();
      }
      pay.onclick = function () {
        if (finished) return;
        var t = total();
        if (!chosen.length) { say(msg, "Kies eerst iets lekkers.", "bad"); api.sfx("bad"); return; }
        if (t > BUDGET) {
          api.sfx("bad");
          display.classList.remove("is-blink"); void display.offsetWidth; display.classList.add("is-blink");
          lblSmall.textContent = "Te weinig geld"; dText.textContent = "€ " + (BUDGET / 100).toFixed(2).replace(".", ",");
          say(msg, "Te weinig geld! Haal iets weg met een tik.", "bad");
          T.timeout(function () { display.classList.remove("is-blink"); refresh(); }, 1600);
          return;
        }
        finished = true;
        pay.disabled = true;
        Array.prototype.forEach.call(shelf.children, function (b) { b.disabled = true; });
        api.sfx("coin"); T.timeout(function () { api.sfx("coin"); }, 160);
        say(msg, "Betaald! Je krijgt " + money(BUDGET - t) + " terug.", "good");
        display.classList.add("is-paid");
        lblSmall.textContent = "Wisselgeld"; dText.textContent = money(BUDGET - t);
        Array.prototype.forEach.call(tray.children, function (c, i) {
          c.disabled = true;
          c.style.transitionDelay = (api.reduced ? 0 : i * 140) + "ms";
          c.classList.add("is-drop");
        });
        T.timeout(function () { api.sfx("unlock"); api.burst(slot); }, 500);
        T.timeout(function () { api.done(3); }, 1300);
      };
      refresh();
      return function () { T.clear(); };
    }
  });

  /* =========================================================
     3. GETAL
     ========================================================= */
  Quest.game("getal", {
    titel: "Raad het getal", icoon: "🔢",
    render: function (host, o, api) {
      setup(host, api, "getal");
      var T = tracker(), E = api.el, MAX = o.pogingen || 7, TOP = o.max || 50;
      var secret = 1 + Math.floor(Math.random() * TOP);
      var lo = 1, hi = TOP, tries = 0, entry = "", finished = false, seen = {};
      var counter = E("div", { class: "getal-count", text: "Poging 1 van " + MAX });
      var disp = E("div", { class: "getal-disp", "aria-live": "polite", text: "?" });
      var arrow = E("div", { class: "getal-arrow", "aria-hidden": "true", text: "🌡️" });
      var word = E("div", { class: "getal-word", text: "Begin maar!" });
      var hintEl = E("div", { class: "getal-hint", text: "Het getal ligt tussen 1 en " + TOP + "." });
      var range = E("div", { class: "getal-range" });
      var fill = E("div", { class: "getal-fill" });
      var mark = E("div", { class: "getal-mark" }, E("span", { class: "getal-pin" }));
      var track = E("div", { class: "getal-track", "aria-hidden": "true" }, fill, range, mark);
      var scale = E("div", { class: "getal-scale", "aria-hidden": "true" }, E("span", { text: "1" }), E("span", { text: String(TOP) }));
      var heat = E("div", { class: "getal-thermo" },
        E("div", { class: "getal-bulb", "aria-hidden": "true" }), E("div", { class: "getal-tube" }, track, scale));
      var top = E("div", { class: "getal-top" }, arrow, E("div", { class: "getal-fb" }, word, hintEl));
      var hist = E("div", { class: "getal-hist", "aria-label": "Je pogingen" });
      var msg = msgEl(api);
      var keys = E("div", { class: "getal-keys" });
      function key(label, cls, fn, aria) {
        var b = E("button", { type: "button", class: "getal-key " + (cls || ""), text: label });
        if (aria) b.setAttribute("aria-label", aria);
        b.onclick = function () { if (!finished) fn(); };
        keys.appendChild(b);
      }
      [7, 8, 9, 4, 5, 6, 1, 2, 3].forEach(function (n) { key(String(n), "", function () { digit(n); }); });
      key("Wis", "is-wis", function () { entry = entry.slice(0, -1); show(); api.sfx("tap"); }, "Wis");
      key("0", "", function () { digit(0); });
      key("Raad", "is-go", guess, "Raad");
      host.appendChild(counter); host.appendChild(top); host.appendChild(heat); host.appendChild(disp);
      host.appendChild(keys); host.appendChild(hist); host.appendChild(msg);

      function digit(n) {
        if (entry.length >= 3) return;
        entry += n; api.sfx("tap"); show();
      }
      function show() {
        disp.textContent = entry || "?";
        disp.classList.toggle("is-empty", !entry);
      }
      function setRange() {
        range.style.transform = "translateX(" + ((lo - 1) / TOP * 100) + "%) scaleX(" + ((hi - lo + 1) / TOP) + ")";
      }
      function pin(n) { mark.style.transform = "translateX(" + ((n - 0.5)) + "%)"; mark.classList.add("is-on"); }
      function heatInfo(d) {
        d = d * 100 / TOP;
        if (d <= 3) return ["Kokend heet!", "hot", 0.97];
        if (d <= 8) return ["Heel warm", "hot", 0.85];
        if (d <= 20) return ["Warm", "warm", 0.65];
        if (d <= 40) return ["Koud", "cool", 0.38];
        return ["IJskoud", "cold", 0.14];
      }
      function chip(n, dir) {
        hist.appendChild(E("span", { class: "getal-chip" + (dir === 0 ? " is-right" : ""), text: (dir > 0 ? "↑ " : dir < 0 ? "↓ " : "✓ ") + n }));
      }
      function guess() {
        if (!entry) { say(msg, "Tik eerst een getal.", "bad"); return; }
        var n = parseInt(entry, 10);
        if (n < 1 || n > TOP) { say(msg, "Kies een getal van 1 tot en met " + TOP + ".", "bad"); api.sfx("bad"); entry = ""; show(); return; }
        if (seen[n]) { say(msg, "Dat getal had je al.", "bad"); api.sfx("bad"); entry = ""; show(); return; }
        seen[n] = true; tries++; entry = ""; show();
        pin(n);
        var d = Math.abs(n - secret), h = heatInfo(d);
        fill.className = "getal-fill is-" + h[1];
        fill.style.transform = "scaleX(" + h[2] + ")";
        if (n === secret) {
          finished = true;
          chip(n, 0);
          arrow.textContent = "⭐"; arrow.className = "getal-arrow is-right";
          word.textContent = "Gevonden!"; word.className = "getal-word is-good";
          disp.textContent = String(n);
          fill.className = "getal-fill is-hot"; fill.style.transform = "scaleX(1)";
          api.sfx("win"); api.burst(disp);
          say(msg, "Super! Je had " + tries + " " + (tries === 1 ? "poging" : "pogingen") + " nodig.", "good");
          var stars = tries <= 4 ? 3 : tries <= 6 ? 2 : 1;
          T.timeout(function () { api.done(stars); }, 800);
          return;
        }
        var up = secret > n;
        if (up) lo = Math.max(lo, n + 1); else hi = Math.min(hi, n - 1);
        setRange(); hintEl.textContent = "Het getal ligt tussen " + lo + " en " + hi + ".";
        chip(n, up ? 1 : -1);
        arrow.textContent = up ? "⬆" : "⬇";
        arrow.className = "getal-arrow " + (up ? "is-up" : "is-down") + " is-" + h[1];
        void arrow.offsetWidth; arrow.classList.add("is-pop");
        word.textContent = (up ? "Hoger!" : "Lager!") + " " + h[0];
        word.className = "getal-word is-" + h[1];
        api.sfx(up ? "note:7" : "note:2");
        if (tries >= MAX) {
          finished = true;
          disp.textContent = String(secret);
          word.textContent = "Het getal was " + secret; word.className = "getal-word";
          say(msg, "Helaas, het was " + secret + ". Goed geprobeerd!", "bad");
          T.timeout(function () { api.done(1); }, 1400);
          return;
        }
        counter.textContent = "Poging " + (tries + 1) + " van " + MAX;
        say(msg, "");
      }
      setRange();
      return function () { T.clear(); };
    }
  });

  /* =========================================================
     4. VANG
     ========================================================= */
  Quest.game("vang", {
    titel: "Vang de blaadjes", icoon: "🍃",
    render: function (host, o, api) {
      setup(host, api, "vang");
      var T = tracker(), E = api.el, DUUR = 20000, reduced = !!api.reduced;
      var score = 0, running = false, raf = 0, leaves = [], last = 0, nextSpawn = 0, endAt = 0, startedOnce = false, doneCalled = false;
      var LEAF = ["🍃", "🍂", "🍁"];
      var scoreEl = E("span", { class: "vang-score", text: "0" });
      var timeEl = E("span", { class: "vang-time", text: "20" });
      var bar = E("div", { class: "vang-bar", "aria-live": "off" },
        E("div", { class: "vang-stat" }, E("small", { text: "Punten" }), scoreEl),
        E("div", { class: "vang-stat" }, E("small", { text: "Tijd" }), timeEl));
      var timebar = E("div", { class: "vang-timebar", "aria-hidden": "true" }, E("div", { class: "vang-timefill" }));
      var fillEl = timebar.firstChild;
      var arena = E("div", { class: "vang-arena" });
      var overlay = E("div", { class: "vang-overlay" });
      arena.appendChild(overlay);
      var msg = msgEl(api);
      host.appendChild(bar); host.appendChild(timebar); host.appendChild(arena); host.appendChild(msg);
      var sun = E("div", { class: "vang-sun", "aria-hidden": "true" }); arena.insertBefore(sun, overlay);

      var R = api.reeks(), traag = 0, tik = 9;
      function showStart(text, btnText) {
        overlay.textContent = "";
        overlay.appendChild(E("div", { class: "vang-big", text: text }));
        var b = E("button", { type: "button", class: "btn big glow vang-start", text: btnText });
        b.onclick = function () { overlay.style.display = "none"; api.aftel(begin, arena); };
        overlay.appendChild(b);
        overlay.style.display = "";
      }
      function clearLeaves() { leaves.forEach(function (l) { if (l.el.parentNode) l.el.parentNode.removeChild(l.el); }); leaves = []; }
      function begin() {
        clearLeaves();
        score = 0; scoreEl.textContent = "0"; running = true; startedOnce = true;
        last = 0; nextSpawn = 0; endAt = 0;
        say(msg, "Tik op de blaadjes. Niet ernaast!");
        raf = requestAnimationFrame(loop);
      }
      function place(l) {
        l.el.style.transform = "translate3d(" + l.x.toFixed(1) + "px," + l.y.toFixed(1) + "px,0) rotate(" + l.r.toFixed(0) + "deg)";
      }
      function spawn(now, W, H) {
        if (leaves.length >= 12) return;
        var size = 64;
        var gold = Math.random() < 0.12;
        var inner = E("span", { class: "vang-leaf-in", text: gold ? "🍁" : LEAF[Math.floor(Math.random() * LEAF.length)] });
        var el = E("button", { type: "button", class: "vang-leaf" + (gold ? " is-gold" : ""), "aria-label": gold ? "Gouden blad, 3 punten" : "Blaadje" }, inner);
        var l = { el: el, in_: inner, x: Math.random() * (W - size), y: reduced ? Math.random() * (H - size) : -size, r: Math.random() * 360,
          vy: (120 + Math.random() * 110) * Math.max(1, H / 340), vr: (Math.random() - 0.5) * 120, born: now, caught: false, sw: Math.random() * 6, amp: 10 + Math.random() * 20 };
        l.x0 = l.x;
        el.addEventListener("pointerdown", function (e) {
          e.preventDefault(); e.stopPropagation();
          if (l.caught || !running) return;
          var n = R.goed(), pts = (gold ? 3 : 1) + (n >= 5 ? 1 : 0);   // vanaf 5 op rij telt elk blad 1 extra
          l.caught = true; score += pts; scoreEl.textContent = String(score); api.plof(scoreEl);
          api.plus(el, (n >= 5 && n % 5 === 0 ? n + " op rij! " : "") + "+" + pts, gold || n >= 5 ? "reeks" : "");
          if (gold && !reduced) { traag = 0.18; api.burst(el, 10); }   // goud: de tijd staat heel even stil
          el.classList.add("is-caught");
          var i = leaves.indexOf(l); if (i >= 0) leaves.splice(i, 1);
          T.timeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
        });
        place(l); arena.appendChild(el); leaves.push(l);
      }
      /* naast een blad tikken breekt je reeks */
      T.listen(arena, "pointerdown", function (e) {
        if (!running) return;
        R.fout(); var r = arena.getBoundingClientRect(), mis = E("span", { class: "vang-mis", "aria-hidden": "true" });
        mis.style.left = (e.clientX - r.left) + "px"; mis.style.top = (e.clientY - r.top) + "px"; arena.appendChild(mis);
        T.timeout(function () { mis.remove(); }, 400);
      });
      function loop(ts) {
        if (!running) return;
        if (!last) { last = ts; endAt = ts + DUUR; nextSpawn = ts; tik = 9; }
        var echt = Math.min(0.05, (ts - last) / 1000), dt = echt; last = ts;
        if (traag > 0) { traag -= echt; dt *= 0.25; }
        var W = arena.clientWidth, H = arena.clientHeight;
        if (ts >= nextSpawn) { spawn(ts, W, H); nextSpawn = ts + (reduced ? 650 : 380 + Math.random() * 380); }
        for (var i = leaves.length - 1; i >= 0; i--) {
          var l = leaves[i];
          if (reduced) {
            if (ts - l.born > 1400) { l.el.parentNode && l.el.parentNode.removeChild(l.el); leaves.splice(i, 1); }
            continue;
          }
          l.y += l.vy * dt; l.r += l.vr * dt;
          l.x = Math.max(0, Math.min(W - 64, l.x0 + Math.sin(ts / 600 + l.sw) * l.amp));
          if (l.y > H) { l.el.parentNode && l.el.parentNode.removeChild(l.el); leaves.splice(i, 1); continue; }
          place(l);
        }
        var left = Math.max(0, endAt - ts), sec = Math.ceil(left / 1000);
        timeEl.textContent = String(sec);
        if (sec <= 5 && sec < tik) { tik = sec; host.classList.add("is-krap"); if (sec) { api.sfx("tick"); api.plof(timeEl); } }
        fillEl.style.transform = "scaleX(" + (left / DUUR).toFixed(3) + ")";
        if (left <= 0) { finish(); return; }
        raf = requestAnimationFrame(loop);
      }
      function finish() {
        running = false; cancelAnimationFrame(raf);
        leaves.forEach(function (l) { l.el.classList.add("is-weg"); }); T.timeout(clearLeaves, 400);
        timeEl.textContent = "0"; fillEl.style.transform = "scaleX(0)"; host.classList.remove("is-krap");
        var stars = score >= 18 ? 3 : score >= 9 ? 2 : 1;
        say(msg, "Tijd! " + score + " punten" + (R.best >= 5 ? ", " + R.best + " op rij." : "."), "good");
        if (!doneCalled) { doneCalled = true; T.timeout(function () { api.done(stars, { score: score }); }, 700); }
      }
      showStart("Tik de blaadjes weg voor ze vallen.", "Start");
      return function () { running = false; cancelAnimationFrame(raf); T.clear(); };
    }
  });

  /* =========================================================
     5. STROOM: draai de draden tot de stroom door alle apparaten rondgaat.
     Drie levels, elke keer een nieuwe puzzel. De batterij loopt leeg.
     ========================================================= */
  Quest.game("stroom", {
    titel: "Stroomkring", icoon: "💡",
    render: function (host, o, api) {
      setup(host, api, "stroom");
      var E = api.el, DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];
      var LEVELS = [
        { r: 3, c: 3, lang: 8, delen: ["L"], sec: 60 },
        { r: 4, c: 4, lang: 12, delen: ["L", "Z"], sec: 90 },
        { r: 5, c: 4, lang: 16, delen: ["L", "Z", "V"], sec: 120 }
      ];
      var NAAM = { L: ["💡", "lampje", "Het lampje brandt"], Z: ["🔔", "bel", "De bel gaat"], V: ["🌀", "ventilator", "De ventilator draait"] };
      var lv = 0, hulp = 0, leeg = 0, P = null, vol = 0, max = 0, klaar = false, weg = false, klok = 0, wacht = 0, punten = 0, lang = 0, piep = 0, later = [];
      function straks(f, ms) { later.push(setTimeout(function () { if (!weg) f(); }, ms)); }

      /* een gesloten rondje: begin met 4 vakjes en duw steeds een stukje naar buiten */
      function maakRing(R, C, lang) {
        for (var poging = 0; poging < 400; poging++) {
          var r = Math.floor(Math.random() * (R - 1)), c = Math.floor(Math.random() * (C - 1));
          var ring = [[r, c], [r, c + 1], [r + 1, c + 1], [r + 1, c]], stap = 0;
          while (ring.length < lang && stap++ < 80) {
            var k = Math.floor(Math.random() * ring.length), a = ring[k], b = ring[(k + 1) % ring.length];
            var kant = Math.random() < 0.5 ? 1 : -1, dr = (b[1] - a[1]) * kant, dc = (b[0] - a[0]) * kant;
            var a2 = [a[0] + dr, a[1] + dc], b2 = [b[0] + dr, b[1] + dc];
            var vrij = [a2, b2].every(function (v) { return v[0] >= 0 && v[1] >= 0 && v[0] < R && v[1] < C && !ring.some(function (q) { return q[0] === v[0] && q[1] === v[1]; }); });
            if (vrij) ring.splice(k + 1, 0, a2, b2);
          }
          if (ring.length >= lang) return ring;
        }
        return null;
      }
      function richting(a, b) { for (var d = 0; d < 4; d++) if (a[0] + DR[d] === b[0] && a[1] + DC[d] === b[1]) return d; }
      function maak(L) {
        for (;;) {
          var ring = maakRing(L.r, L.c, L.lang), cel = {}, recht = [], n = ring.length;
          ring.forEach(function (v, i) {
            var p = richting(v, ring[(i + n - 1) % n]), q = richting(v, ring[(i + 1) % n]), s = (p + 2) % 4 === q;
            var rot = s ? p % 2 : ((p + 1) % 4 === q ? p : q);
            cel[v[0] + "," + v[1]] = { soort: s ? "S" : "E", goed: rot, ring: true };
            if (s) recht.push(v[0] + "," + v[1]);
          });
          if (recht.length < L.delen.length + 1) continue;
          recht = api.shuffle(recht);
          cel[recht[0]].deel = "B"; cel[recht[0]].vast = true;
          L.delen.forEach(function (d, i) { cel[recht[i + 1]].deel = d; });
          for (var r = 0; r < L.r; r++) for (var c = 0; c < L.c; c++) if (!cel[r + "," + c]) cel[r + "," + c] = { soort: Math.random() < 0.6 ? "E" : "S", goed: 0 };
          Object.keys(cel).forEach(function (k) {
            var x = cel[k], m = x.soort === "S" ? 2 : 4;
            x.rot = x.vast ? x.goed : x.ring ? (x.goed + 1 + Math.floor(Math.random() * (m - 1))) % m : Math.floor(Math.random() * m);
          });
          return { cel: cel, batt: recht[0], L: L };
        }
      }
      function poorten(x) { return x.soort === "S" ? [x.rot % 2, x.rot % 2 + 2] : [x.rot % 4, (x.rot + 1) % 4]; }
      function volg(d) {
        var p = P.batt.split(",").map(Number), pad = [];
        for (;;) {
          p = [p[0] + DR[d], p[1] + DC[d]];
          var k = p.join(","), x = P.cel[k], in_ = (d + 2) % 4;
          if (!x) return { pad: pad, rond: false };
          var po = poorten(x);
          if (po.indexOf(in_) < 0) return { pad: pad, rond: false };
          if (k === P.batt) return { pad: pad, rond: true };
          pad.push(k); d = po[0] === in_ ? po[1] : po[0];
        }
      }

      var kop = E("div", { class: "st-kop" }), batt = E("div", { class: "st-batt", role: "img", "aria-label": "Batterij" }, E("i"));
      var lijst = E("p", { class: "st-delen" });
      var bord = E("div", { class: "stroom-grid", role: "group", "aria-label": "Bord met draden" });
      var msg = E("p", { class: "g-msg", "aria-live": "polite" });
      var hint = E("button", { type: "button", class: "btn ghost", onclick: help }, "Help mij");
      var titel = E("strong", { "aria-live": "polite" });
      kop.appendChild(titel); kop.appendChild(batt);
      [kop, lijst, E("div", { class: "st-doos" }, bord), msg, E("div", { class: "g-row center" }, hint)].forEach(function (n) { host.appendChild(n); });

      function teken(k) {
        var x = P.cel[k], rc = k.split(","), d = x.soort === "S" ? "M50 0V100" : "M50 0V34Q50 50 66 50H100";
        var W = " fill='none' stroke-linecap='butt' ", svg = "<svg viewBox='0 0 100 100' aria-hidden='true'><path class='stroom-wire' stroke-width='16'" + W + "d='" + d + "'/><path class='stroom-core' stroke-width='6'" + W + "d='" + d + "'/><path class='st-flow' stroke-width='6'" + W + "d='" + d + "'/></svg>";
        var naam = x.deel === "B" ? "Batterij, zit vast" : (x.deel ? "Draad met " + NAAM[x.deel][1] : x.soort === "S" ? "Rechte draad" : "Bocht") + ", rij " + (+rc[0] + 1) + ", kolom " + (+rc[1] + 1);
        var n = E(x.vast ? "div" : "button", { class: "stroom-cell" + (x.vast ? " is-fixed" : ""), "aria-label": naam });
        if (!x.vast) { n.type = "button"; n.addEventListener("click", function () { draai(k); }); } else n.setAttribute("role", "img");
        n.innerHTML = svg;
        if (x.deel) n.appendChild(E("span", { class: "st-deel st-" + x.deel, "aria-hidden": "true" }, x.deel === "B" ? E("b", { text: "+ −" }) : NAAM[x.deel][0]));
        x.hoek = x.rot * 90; x.n = n; zet(x);
        return n;
      }
      function zet(x) { x.n.firstChild.style.transform = "rotate(" + x.hoek + "deg)"; }
      function start(langer) {
        if (weg) return;
        var L = LEVELS[lv]; P = maak(L); klaar = false;
        max = vol = L.sec * (langer ? 1.5 : 1) * (api.reduced ? 1.5 : 1);
        titel.textContent = "Level " + (lv + 1) + " van " + LEVELS.length;
        lijst.textContent = ""; P.chips = {};
        L.delen.forEach(function (d) { lijst.appendChild(P.chips[d] = E("span", { class: "st-chip" }, NAAM[d][0] + " " + NAAM[d][1])); });
        bord.textContent = ""; bord.className = "stroom-grid st-r" + L.r; bord.style.gridTemplateColumns = "repeat(" + L.c + ",1fr)"; bord.style.setProperty("--v", L.c / L.r);
        void bord.offsetWidth; bord.classList.add("st-nieuw"); lang = 0;
        for (var r = 0; r < L.r; r++) for (var c = 0; c < L.c; c++) bord.appendChild(teken(r + "," + c));
        hint.disabled = false; kijk(); toonBatt();
        msg.textContent = lv === 0 ? "Tik op een draad om hem te draaien. Begin bij de batterij." : "De stroom moet door alle apparaten en terug naar de batterij.";
      }
      function kijk() {
        var b = poorten(P.cel[P.batt]), een = volg(b[0]), twee = volg(b[1]), aan = een.pad.concat(twee.pad);
        Object.keys(P.cel).forEach(function (k) { P.cel[k].n.classList.toggle("is-on", k === P.batt || aan.indexOf(k) >= 0); });
        P.groei = aan.length > lang; lang = aan.length;
        if (!een.rond) return false;
        var mist = P.L.delen.filter(function (d) { return !een.pad.some(function (k) { return P.cel[k].deel === d; }); });
        if (mist.length) { msg.textContent = "Het rondje is dicht, maar de " + NAAM[mist[0]][1] + " doet niet mee."; msg.textContent = msg.textContent.replace("de lampje", "het lampje"); api.sfx("bad"); api.schud(bord, 5); return false; }
        return true;
      }
      function draai(k) {
        if (klaar) return;
        var x = P.cel[k]; x.rot = (x.rot + 1) % (x.soort === "S" ? 2 : 4); x.hoek += 90; zet(x); x.n.classList.remove("is-tip");
        msg.textContent = "";
        var dicht = kijk(); api.sfx(P.groei ? "note:" + Math.min(11, lang) : "tick");   // de stroom komt verder: het klinkt hoger
        if (P.groei) api.plof(x.n);
        if (dicht) gelukt();
      }
      function help() {
        if (klaar) return;
        // eerst de draad die vanaf de batterij aan de beurt is
        var b = poorten(P.cel[P.batt]), d = b[0], p = P.batt.split(",").map(Number), k;
        do {
          p = [p[0] + DR[d], p[1] + DC[d]]; k = p.join(",");
          var x = P.cel[k], g = x.soort === "S" ? [x.goed % 2, x.goed % 2 + 2] : [x.goed, (x.goed + 1) % 4], in_ = (d + 2) % 4;
          d = g[0] === in_ ? g[1] : g[0];
          if (x.rot !== x.goed) {
            hulp++; vol = Math.max(3, vol - 5); toonBatt();
            var m = x.soort === "S" ? 2 : 4; x.hoek += 90 * ((x.goed - x.rot + m) % m); x.rot = x.goed; zet(x); x.n.classList.add("is-tip");
            msg.textContent = "Deze draad ligt nu goed. Dat kost wat stroom."; api.sfx("pop");
            if (kijk()) gelukt();
            return;
          }
        } while (k !== P.batt);
      }
      function gelukt() {
        klaar = true; hint.disabled = true; bord.classList.add("is-closed");
        var p = 100 + Math.round(100 * Math.max(0, vol / max)); punten += p; api.plus(batt, "+" + p);
        P.L.delen.forEach(function (d, i) { var c = P.chips[d]; straks(function () { c.classList.add("aan"); api.plof(c); api.sfx("note:" + [4, 7, 12][i]); }, 350 + i * 260); });   // de apparaten gaan een voor een aan
        msg.textContent = NAAM[P.L.delen[lv]][2] + "! De stroomkring is dicht.";
        api.sfx("unlock"); api.burst(bord, 30);
        lv++;
        wacht = setTimeout(function () {
          if (weg) return;
          if (lv < LEVELS.length) return start();
          clearInterval(klok); titel.textContent = "Alles werkt!";
          api.done(hulp + leeg * 2 === 0 ? 3 : hulp + leeg * 2 <= 4 ? 2 : 1, { score: Math.max(0, punten - hulp * 20) });
        }, 1900);
      }
      function toonBatt() {
        var d = Math.max(0, vol / max); batt.firstChild.style.transform = "scaleX(" + d + ")";
        if (d < 0.25 && d > 0 && !klaar && ++piep % 4 === 0) api.sfx("tick");   // bijna leeg: elke seconde een tik
        batt.classList.toggle("is-laag", d < 0.25); batt.setAttribute("aria-label", "Batterij " + Math.round(d * 100) + " procent");
      }
      klok = setInterval(function () {
        if (klaar || !P || document.hidden) return;
        vol -= 0.25; toonBatt();
        if (vol > 0) return;
        klaar = true; leeg++; hint.disabled = true; api.sfx("bad"); api.schud(batt, 6); msg.textContent = "De batterij is leeg. Je krijgt een nieuwe, met meer tijd.";
        wacht = setTimeout(function () { start(true); }, 2200);
      }, 250);
      start();
      return function () { weg = true; clearInterval(klok); clearTimeout(wacht); later.forEach(clearTimeout); };
    }
  });

  /* =========================================================
     6. TYPEN
     ========================================================= */
  Quest.game("typen", {
    titel: "Typ-race", icoon: "⌨️",
    render: function (host, o, api) {
      setup(host, api, "typen");
      var T = tracker(), E = api.el, finished = false, started = false;
      var pool = (o.woorden && o.woorden.length ? o.woorden : ["school", "pauze", "rooster"]);
      var words = api.shuffle(pool).slice(0, 4);
      var idx = 0, t0 = 0, tid = 0;
      var timeEl = E("span", { class: "typen-time", text: "0,0" });
      var idxEl = E("span", { class: "typen-idx", text: "Woord 1 van " + words.length });
      var bar = E("div", { class: "typen-bar", "aria-hidden": "true" }, E("div", { class: "typen-barfill" }));
      var barFill = bar.firstChild;
      var stat = E("div", { class: "typen-stat" }, idxEl, E("span", { class: "typen-clock" }, timeEl, E("small", { text: " s" })));
      var wordEl = E("div", { class: "typen-word", "aria-live": "polite" });
      var input = E("input", { class: "typen-input", type: "text", autocapitalize: "off", autocorrect: "off", autocomplete: "off", spellcheck: "false", "aria-label": "Typ het woord", placeholder: "Typ hier…", enterkeyhint: "go" });
      input.setAttribute("autocapitalize", "off"); input.setAttribute("autocorrect", "off"); input.spellcheck = false;
      var card = E("div", { class: "typen-card" }, wordEl, input);
      var start = E("button", { type: "button", class: "btn typen-start", text: "Start de race" });
      var msg = msgEl(api);
      input.disabled = true; card.classList.add("is-wait"); drawWord();
      host.appendChild(stat); host.appendChild(bar); host.appendChild(card); host.appendChild(start); host.appendChild(msg);

      function drawWord() {
        var w = words[idx], typed = input.value.toLowerCase();
        wordEl.textContent = "";
        for (var i = 0; i < w.length; i++) {
          var cls = "typen-ch";
          if (i < typed.length) cls += typed[i] === w[i].toLowerCase() ? " is-ok" : " is-no";
          else if (i === typed.length) cls += " is-next";
          wordEl.appendChild(E("span", { class: cls, text: w[i] }));
        }
        wordEl.setAttribute("aria-label", w);
      }
      function tick() { timeEl.textContent = ((Date.now() - t0) / 1000).toFixed(1).replace(".", ","); }
      start.onclick = function () {
        started = true; start.style.display = "none"; card.classList.remove("is-wait");
        input.disabled = false; input.focus();
        t0 = Date.now(); tid = T.interval(tick, 100);
        api.sfx("whoosh"); drawWord();
      };
      function next() {
        idx++;
        barFill.style.transform = "scaleX(" + (idx / words.length) + ")";
        input.value = "";
        if (idx >= words.length) { end(); return; }
        idxEl.textContent = "Woord " + (idx + 1) + " van " + words.length;
        wordEl.classList.remove("is-pop"); void wordEl.offsetWidth; wordEl.classList.add("is-pop");
        drawWord();
      }
      function end() {
        finished = true; clearInterval(tid); tick();
        var secs = (Date.now() - t0) / 1000;
        input.disabled = true; input.blur();
        var stars = secs < 25 ? 3 : secs < 45 ? 2 : 1;
        var txt = secs.toFixed(1).replace(".", ",");
        wordEl.textContent = "Klaar!";
        card.classList.add("is-done");
        say(msg, "Jouw tijd: " + txt + " seconden.", "good");
        api.sfx("win"); api.burst(card);
        T.timeout(function () { api.done(stars); }, 900);
      }
      input.addEventListener("input", function () {
        if (finished || !started) return;
        var w = words[idx], v = input.value.trim().toLowerCase();
        drawWord();
        if (v === w.toLowerCase()) { api.sfx("good"); next(); }
        else if (v.length >= w.length && v !== w.toLowerCase()) { card.classList.remove("gb-shake"); void card.offsetWidth; if (!api.reduced) card.classList.add("gb-shake"); }
      });
      return function () { clearInterval(tid); T.clear(); };
    }
  });

  /* =========================================================
     7. SORTEER
     ========================================================= */
  Quest.game("sorteer", {
    titel: "Sorteer de kaarten", icoon: "🗂️",
    render: function (host, o, api) {
      setup(host, api, "sorteer");
      var T = tracker(), E = api.el, mistakes = 0, finished = false, selected = false;
      var bakken = o.bakken || ["Links", "Rechts"];
      var items = api.shuffle(o.items || []);
      var total = items.length, sorted = 0, cardMiss = 0;
      var counts = [0, 0], need = [0, 0];
      items.forEach(function (it) { need[it[1]]++; });
      var msg = msgEl(api);
      var bucketEls = [], countEls = [];
      var bucketRow = E("div", { class: "sorteer-buckets" });
      bakken.forEach(function (name, i) {
        var cEl = E("span", { class: "sorteer-bcount", text: "0 / " + need[i] });
        var b = E("button", { type: "button", class: "sorteer-bucket b" + i, "aria-label": name }, E("span", { class: "sorteer-bicon", "aria-hidden": "true", text: i === 0 ? "🏛️" : "🏢" }), E("span", { class: "sorteer-bname", text: name }), cEl);
        b.onclick = function () { if (selected && !finished) place(i, null); };
        bucketEls.push(b); countEls.push(cEl); bucketRow.appendChild(b);
      });
      var stage = E("div", { class: "sorteer-stage" });
      var left = E("div", { class: "sorteer-left", "aria-live": "polite" });
      var cards = items.map(function (it, i) {
        var el = E("div", { class: "sorteer-card", tabindex: "0", role: "button", "aria-label": it[0] + ". Tik en kies een gebouw." }, E("span", { text: it[0] }));
        stage.appendChild(el);
        return { el: el, it: it };
      });
      host.appendChild(bucketRow); host.appendChild(stage); host.appendChild(left); host.appendChild(msg);

      function layout() {
        cards.forEach(function (c, i) {
          c.el.classList.toggle("is-top", i === 0);
          c.el.style.zIndex = String(50 - i);
          c.el.style.opacity = i > 2 ? "0" : String(1 - i * 0.25);
          c.el.style.transform = "translate3d(0," + (i * 9) + "px,0) scale(" + (1 - i * 0.05) + ")";
          c.el.tabIndex = i === 0 ? 0 : -1;
        });
        left.textContent = cards.length ? "Nog " + cards.length + (cards.length === 1 ? " kaart" : " kaarten") : "";
      }
      function setT(el, x, y, s, r) { el.style.transform = "translate3d(" + x + "px," + y + "px,0) rotate(" + (r || 0) + "deg) scale(" + (s || 1) + ")"; }
      function center(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

      function place(bi, from) {
        var c = cards[0]; if (!c) return;
        var el = c.el;
        selected = false; el.classList.remove("is-sel");
        if (c.it[1] === bi) {
          cards.shift();
          api.sfx("good");
          var bc = center(bucketEls[bi]), cc = center(el);
          var base = from || { x: 0, y: 0 };
          el.classList.add("is-fly"); el.style.zIndex = "99";
          if (api.reduced) { el.style.opacity = "0"; }
          else { setT(el, base.x + (bc.x - cc.x), base.y + (bc.y - cc.y), 0.25, 0); el.style.opacity = "0"; }
          T.timeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 520);
          counts[bi]++; sorted++;
          countEls[bi].textContent = counts[bi] + " / " + need[bi];
          bucketEls[bi].classList.remove("is-ok"); void bucketEls[bi].offsetWidth; bucketEls[bi].classList.add("is-ok");
          cardMiss = 0; say(msg, "");
          layout();
          if (sorted >= total) {
            finished = true;
            say(msg, "Alles gesorteerd!", "good");
            api.sfx("win"); api.burst(bucketRow);
            var stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
            T.timeout(function () { api.done(stars); }, 900);
          }
        } else {
          mistakes++; cardMiss++;
          api.sfx("bad");
          el.classList.add("is-back");
          el.classList.remove("is-drag");
          layout();
          shake(el.parentNode === stage ? bucketEls[bi] : bucketEls[bi], api, T);
          say(msg, "Nee, dat hoort daar niet. Probeer de andere.", "bad");
          if (cardMiss >= 3) bucketEls[1 - bi].classList.add("is-hint");
          T.timeout(function () { el.classList.remove("is-back"); }, 400);
        }
      }
      // slepen
      var drag = null;
      stage.addEventListener("pointerdown", function (e) {
        if (finished || !cards.length) return;
        var c = cards[0];
        if (!c.el.contains(e.target)) return;
        e.preventDefault();
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, c: c };
        try { c.el.setPointerCapture(e.pointerId); } catch (x) {}
        c.el.classList.add("is-drag");
      });
      T.listen(stage, "pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 8) drag.moved = true;
        if (drag.moved) {
          setT(drag.c.el, dx, dy, 1.05, dx / 18);
          var over = hit(e.clientX, e.clientY);
          bucketEls.forEach(function (b, i) { b.classList.toggle("is-over", i === over); });
        }
      });
      function endDrag(e, cancel) {
        if (!drag || e.pointerId !== drag.id) return;
        var d = drag; drag = null;
        d.c.el.classList.remove("is-drag");
        bucketEls.forEach(function (b) { b.classList.remove("is-over"); });
        if (cancel) { layout(); return; }
        if (!d.moved) {
          selected = !selected;
          d.c.el.classList.toggle("is-sel", selected);
          api.sfx("tap");
          say(msg, selected ? "Tik nu op het goede gebouw." : "");
          layout(); return;
        }
        var over = hit(e.clientX, e.clientY);
        if (over < 0) { d.c.el.classList.add("is-back"); layout(); T.timeout(function () { d.c.el.classList.remove("is-back"); }, 400); return; }
        place(over, { x: e.clientX - d.x, y: e.clientY - d.y });
      }
      T.listen(stage, "pointerup", function (e) { endDrag(e, false); });
      T.listen(stage, "pointercancel", function (e) { endDrag(e, true); });
      function hit(x, y) {
        for (var i = 0; i < bucketEls.length; i++) {
          var r = bucketEls[i].getBoundingClientRect();
          if (x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10) return i;
        }
        return -1;
      }
      T.listen(stage, "keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { if (cards.length && e.target === cards[0].el) { e.preventDefault(); selected = !selected; cards[0].el.classList.toggle("is-sel", selected); } }
      });
      layout();
      return function () { T.clear(); };
    }
  });

  /* =========================================================
     8. WOORD
     ========================================================= */
  Quest.game("woord", {
    titel: "Zet de letters goed", icoon: "🔤",
    render: function (host, o, api) {
      setup(host, api, "woord");
      var T = tracker(), E = api.el, finished = false;
      var words = (o.woorden && o.woorden.length ? o.woorden : ["SCHOOL"]).map(function (w) { return String(w).toUpperCase(); });
      var wi = 0, hints = 0, busy = false, R = api.reeks(), punten = 0, nieuw = -1, missers = 0;
      /* een letter vliegt van de ene plek naar de andere */
      function vlieg(el, van) {
        if (api.reduced || !el || !van || !el.animate) return; var naar = el.getBoundingClientRect();
        el.animate([{ transform: "translate(" + (van.left + van.width / 2 - naar.left - naar.width / 2) + "px," + (van.top + van.height / 2 - naar.top - naar.height / 2) + "px) scale(1.1)" }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.9,.3,1.2)" });
      }
      var wrap = E("div", { class: "woord-wrap" });
      var dots = E("div", { class: "woord-dots", "aria-hidden": "true" });
      var slotsEl = E("div", { class: "woord-slots", "aria-label": "Jouw woord" });
      var tilesEl = E("div", { class: "woord-tiles", "aria-label": "Letters" });
      var hintBtn = E("button", { type: "button", class: "btn ghost woord-hint", text: "💡 Hint (kost een ster)" });
      var msg = msgEl(api);
      var teller = E("p", { class: "woord-teller" }, "Woord ", E("b", { text: "1" }), " van " + words.length);
      host.appendChild(dots); host.appendChild(teller); host.appendChild(slotsEl); host.appendChild(tilesEl); host.appendChild(msg); host.appendChild(hintBtn);
      var word, slots, tiles, locked;

      function scramble(w) {
        var arr = w.split(""), out, n = 0;
        do { out = api.shuffle(arr); n++; } while (out.join("") === w && n < 30);
        return out;
      }
      function drawDots() {
        dots.textContent = "";
        words.forEach(function (_, i) { dots.appendChild(E("span", { class: "woord-dot" + (i < wi ? " is-done" : i === wi ? " is-cur" : "") })); });
      }
      function load() {
        word = words[wi]; busy = false;
        var letters = scramble(word);
        tiles = letters.map(function (l, i) { return { id: i, l: l, used: false }; });
        slots = word.split("").map(function () { return null; });
        locked = word.split("").map(function () { return false; });
        slotsEl.className = "woord-slots"; void slotsEl.offsetWidth; missers = 0;
        teller.querySelector("b").textContent = String(wi + 1); slotsEl.style.setProperty("--n", word.length);
        drawDots(); draw(); slotsEl.classList.add("is-nieuw"); tilesEl.classList.add("is-nieuw");
        T.timeout(function () { slotsEl.classList.remove("is-nieuw"); tilesEl.classList.remove("is-nieuw"); }, 600);
      }
      function draw() {
        slotsEl.textContent = ""; tilesEl.textContent = "";
        slots.forEach(function (tid, i) {
          var t = tid === null ? null : tiles[tid];
          var b = E("button", { type: "button", class: "woord-slot" + (t ? " is-filled" : "") + (locked[i] ? " is-locked" : "") + (i === nieuw ? " is-nieuw" : ""), "aria-label": t ? "Letter " + t.l + " terugzetten" : "Lege plek " + (i + 1) });
          if (t) b.appendChild(E("span", { text: t.l }));
          b.style.setProperty("--i", i);
          b.onclick = function () { if (busy || finished || !t || locked[i]) return; slots[i] = null; t.used = false; api.sfx("pop"); nieuw = -1; draw(); };
          slotsEl.appendChild(b);
        });
        tiles.forEach(function (t) {
          var b = E("button", { type: "button", class: "woord-tile" + (t.used ? " is-used" : ""), text: t.l, "aria-label": "Letter " + t.l });
          b.disabled = t.used; b.style.setProperty("--i", t.id);
          b.onclick = function () { put(t, b); };
          tilesEl.appendChild(b);
        });
      }
      function put(t, knop) {
        if (busy || finished || t.used) return;
        var i = slots.indexOf(null); if (i < 0) return;
        var van = knop && knop.getBoundingClientRect();
        slots[i] = t.id; t.used = true; api.sfx("note:" + Math.min(11, i * 2));   // elke letter klinkt een stapje hoger
        nieuw = i; draw(); nieuw = -1; vlieg(slotsEl.children[i], van); check();
      }
      function check() {
        if (slots.indexOf(null) >= 0) return;
        var s = slots.map(function (id) { return tiles[id].l; }).join("");
        busy = true;
        if (s === word) {
var p = Math.max(10, word.length * 10 - missers * 5); punten += p;
          var rk = R.goed(); api.plus(slotsEl, (rk >= 3 ? rk + " op rij! " : "") + "+" + p, rk >= 3 ? "reeks" : ""); slotsEl.classList.add("is-flip");
          slotsEl.classList.add("is-right");
          say(msg, "Goed! " + word.charAt(0) + word.slice(1).toLowerCase(), "good");
          T.timeout(function () {
            wi++;
            if (wi >= words.length) {
              finished = true; api.sfx("win"); api.burst(slotsEl);
              dots.textContent = ""; drawDots();
              T.timeout(function () { api.done(Math.max(1, 3 - hints), { score: Math.max(0, punten - hints * 15) }); }, 500);
            } else { say(msg, ""); load(); }
          }, api.reduced ? 700 : 1000);
        } else {
          missers++; R.fout(); shake(slotsEl, api, T);
          var goedN = slots.filter(function (id, i) { return tiles[id].l === word[i]; }).length;
          say(msg, "Nog niet goed. " + (goedN === 1 ? "1 letter staat" : goedN + " letters staan") + " al op de goede plek.", "bad");
          T.timeout(function () {
            slots.forEach(function (id, i) { if (!locked[i]) { tiles[id].used = false; slots[i] = null; } });
            busy = false; draw();
          }, 560);
        }
      }
      hintBtn.onclick = function () {
        if (busy || finished) return;
        var i = -1;
        for (var k = 0; k < word.length; k++) {
          if (locked[k]) continue;
          if (slots[k] === null || tiles[slots[k]].l !== word[k]) { i = k; break; }
        }
        if (i < 0) return;
        if (slots[i] !== null) { tiles[slots[i]].used = false; slots[i] = null; }
        var t = null;
        for (var j = 0; j < tiles.length; j++) if (!tiles[j].used && tiles[j].l === word[i]) { t = tiles[j]; break; }
        if (!t) {
          // letter zit elders in een foute plek: haal die weg
          for (var s = 0; s < slots.length; s++) if (!locked[s] && slots[s] !== null && tiles[slots[s]].l === word[i]) { tiles[slots[s]].used = false; slots[s] = null; break; }
          for (j = 0; j < tiles.length; j++) if (!tiles[j].used && tiles[j].l === word[i]) { t = tiles[j]; break; }
        }
        if (!t) return;
        slots[i] = t.id; t.used = true; locked[i] = true; hints++;
        api.sfx("pop");
        say(msg, "Hint! De letter " + word[i] + " staat vast. " + (hints < 3 ? "Dat kost een ster." : ""), "");
        draw(); check();
      };
      load();
      return function () { T.clear(); };
    }
  });
})();
