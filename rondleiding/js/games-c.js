/* Missie Vellesan: snelle spelletjes voor de speelhal (overal te spelen). Contract: GAMES.md */
(function () {
  "use strict";
  if (!window.Quest) return;
  /* tijdbalk. De laatste 10 seconden kleurt hij rood, de laatste 5 tikt hij. over() = seconden die er nog zijn */
  function timerBar(api, secs, onEnd) {
    var bar = api.el("div", { class: "gc-timer", "aria-hidden": "true" }, api.el("i"));
    var t0 = 0, raf = 0, stopped = false, p = 0, tik = 99;
    function tick(t) {
      if (stopped) return;
      if (!t0) t0 = t;
      p = Math.min(1, (t - t0) / (secs * 1000));
      bar.firstChild.style.transform = "scaleX(" + (1 - p) + ")";
      var over = Math.ceil(secs * (1 - p));
      if (over <= 10 && secs > 15) bar.classList.add("krap");
      if (over < tik) { tik = over; if (over <= 5 && over > 0 && secs > 15) api.sfx("tick"); }
      if (p >= 1) { stopped = true; onEnd(); return; }
      raf = requestAnimationFrame(tick);
    }
    return { el: bar, start: function () { raf = requestAnimationFrame(tick); }, stop: function () { stopped = true; cancelAnimationFrame(raf); }, over: function () { return Math.round(secs * (1 - p)); } };
  }
  function standEl(api, tekst) { var b = api.el("b", { text: "0" }); return { el: api.el("p", { class: "gc-count" }, api.el("span", { text: tekst }), api.el("span", { class: "gc-pt" }, b, " punten")), tekst: function (t) { this.el.firstChild.textContent = t; }, punten: function (n) { b.textContent = n; }, b: b }; }

  /* Goed of fout? Veeg de zin naar rechts (goed) of naar links (fout). Gokken loont niet:
     een fout kost punten, breekt je reeks en je moet even wachten. */
  Quest.game("goedfout", { titel: "Goed of fout?", icoon: "⚡", render: function (host, o, api) {
    var el = api.el, items = api.shuffle(o.zinnen).slice(0, o.aantal || 8), SECS = o.seconden || 45;
    var i = 0, goed = 0, fout = 0, punten = 0, ended = false, busy = true, wacht = 0, van = null, R = api.reeks();
    var timer = timerBar(api, SECS, finish), stand = standEl(api, items.length + " zinnen in " + SECS + " seconden");
    var tekst = el("p", { class: "gc-big", text: "Klopt de zin? Veeg hem naar rechts. Klopt hij niet? Veeg naar links." });
    var stempel = el("b", { class: "gf-stempel", "aria-hidden": "true" });
    var card = el("div", { class: "gc-card gf-kaart", "aria-live": "polite" }, tekst, stempel), veld = el("div", { class: "gf-veld" }, card);
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var bFout = el("button", { type: "button", class: "btn big ghost gc-fout", onclick: function () { answer(false); } }, "← Fout");
    var bGoed = el("button", { type: "button", class: "btn big gc-goed", onclick: function () { answer(true); } }, "Goed →");
    var row = el("div", { class: "gc-row" }, bFout, bGoed); row.hidden = true;
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () {
      start.remove(); row.hidden = false; tekst.textContent = "Klaar?";
      api.aftel(function () { if (ended) return; timer.start(); show(); bGoed.focus({ preventScroll: true }); }, veld);
    } }, "Start!");
    [timer.el, stand.el, veld, msg, row, start].forEach(function (n) { host.appendChild(n); });
    function leg(x, hoek, zicht) { card.style.transform = x || hoek ? "translateX(" + x + "px) rotate(" + hoek + "deg)" : ""; card.style.opacity = zicht == null ? "" : zicht; }
    function stempelToon(v, sterk) { stempel.textContent = v ? "GOED" : "FOUT"; stempel.className = "gf-stempel " + (v ? "ja" : "nee"); stempel.style.opacity = sterk; }
    function show() {
      if (ended) return;
      busy = false; stand.tekst("Zin " + (i + 1) + " van " + items.length);
      card.classList.add("sleep"); leg(0, 0); stempel.style.opacity = 0; tekst.textContent = items[i][0];
      card.classList.remove("gc-in", "gc-ok", "gc-no"); void card.offsetWidth; card.classList.remove("sleep"); card.classList.add("gc-in");
    }
    function answer(v) {
      if (ended || busy) return; busy = true;
      var ok = v === items[i][1];
      stempelToon(items[i][1], 1); card.classList.add(ok ? "gc-ok" : "gc-no");
      if (ok) {
        goed++; var n = R.goed(card), p = 10 * Math.min(n, 3); punten += p; api.plus(stand.b, "+" + p, n >= 3 ? "reeks" : "");
        msg.textContent = n >= 3 ? "Goed! Reeks: elke zin telt nu 3 keer." : "Goed zo!";
        if (!api.reduced) leg((v ? 1 : -1) * Math.min(420, innerWidth), v ? 16 : -16, 0);
      } else {
        fout++; R.fout(card); leg(0, 0); if (punten) { punten = Math.max(0, punten - 5); api.plus(stand.b, "−5", "fout"); }
        msg.textContent = "Juiste antwoord: " + (items[i][1] ? "Goed" : "Fout") + ".";
      }
      stand.punten(punten); i++;
      wacht = setTimeout(i >= items.length ? finish : show, ok ? 420 : 1500);   // een fout kost tijd
    }
    function finish() {
      if (ended) return; ended = true; clearTimeout(wacht); timer.stop(); van = null;
      bGoed.disabled = bFout.disabled = true; card.classList.add("sleep"); leg(0, 0); stempel.style.opacity = 0; card.classList.remove("gc-ok", "gc-no");
      var af = i >= items.length, bonus = af ? timer.over() : 0;
      tekst.textContent = goed + " van de " + items.length + " goed!" + (bonus ? " Tijd over: +" + bonus : ""); msg.textContent = af ? "" : "De tijd is om.";
      api.burst(card, 30);
      api.done(goed >= items.length - 1 ? 3 : goed - fout >= items.length / 2 ? 2 : 1, { score: punten + bonus });
    }
    /* vegen: rechts is goed, links is fout */
    card.addEventListener("pointerdown", function (e) { if (ended || busy) return; van = e.clientX; card.classList.add("sleep"); try { card.setPointerCapture(e.pointerId); } catch (x) {} });
    card.addEventListener("pointermove", function (e) { if (van == null) return; var dx = e.clientX - van; leg(dx, dx / 16); stempelToon(dx > 0, Math.min(1, Math.abs(dx) / 64)); });
    function los(e, weg) {
      if (van == null) return; var dx = e.clientX - van; van = null; card.classList.remove("sleep");
      if (!weg && Math.abs(dx) > 64 && !busy && !ended) answer(dx > 0); else { leg(0, 0); stempel.style.opacity = 0; }
    }
    card.addEventListener("pointerup", function (e) { los(e, false); });
    card.addEventListener("pointercancel", function (e) { los(e, true); });
    host.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); answer(e.key === "ArrowRight"); } });
    return function () { ended = true; clearTimeout(wacht); timer.stop(); };
  } });

  /* Memory: vak en ding dat erbij hoort. */
  Quest.game("memory", { titel: "Vakken-memory", icoon: "🧠", render: function (host, o, api) {
    var el = api.el, cards = [], open = [], found = 0, moves = 0, lock = false, rij = 0, weg = false, klok = [], N = o.paren.length, punten = 0;
    o.paren.forEach(function (p, k) { cards.push({ k: k, t: p[0], ic: p[1] }); cards.push({ k: k, t: p[0], ic: p[1], vak: true }); });
    cards = api.shuffle(cards);
    var grid = el("div", { class: "gc-mem" }), msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Tik op twee kaarten." });
    var stand = standEl(api, "0 van " + N + " paren");
    grid.style.setProperty("--r3", Math.ceil(cards.length / 3)); grid.style.setProperty("--r4", Math.ceil(cards.length / 4));
    function later(f, ms) { klok.push(setTimeout(function () { if (!weg) f(); }, ms)); }
    function dicht(x) { x.b.classList.remove("up"); x.b.setAttribute("aria-label", "Verborgen kaart"); }
    cards.forEach(function (c, nr) {
      var binnen = el("span", { class: "gc-binnen" }, c.vak ? el("strong", { text: c.t }) : el("span", { class: "gc-ic", text: c.ic }));
      var b = el("button", { type: "button", class: "gc-tile", "aria-label": "Verborgen kaart", style: { "--d": (nr * 35) + "ms" } },
        el("span", { class: "gc-back", "aria-hidden": "true", text: "V" }), el("span", { class: "gc-front" }, binnen));
      b.addEventListener("click", function () {
        if (lock || b.classList.contains("up")) return;
        b.classList.add("up"); b.setAttribute("aria-label", c.vak ? c.t : c.ic); api.sfx("tap");
        open.push({ c: c, b: b, in_: binnen });
        if (open.length < 2) return;
        moves++; lock = true;
        var a = open[0], z = open[1]; open = [];
        if (a.c.k === z.c.k && a.c.vak !== z.c.vak) {
          found++; rij++; var p = 10 + (rij - 1) * 5; punten += p; stand.tekst(found + " van " + N + " paren"); stand.punten(punten);
          later(function () {   // eerst de kaart zien omdraaien, dan de beloning
            api.sfx("note:" + [0, 4, 7, 9, 12, 14][Math.min(rij, 6) - 1]); a.b.classList.add("got"); z.b.classList.add("got"); api.plof(a.in_); api.plof(z.in_);
            api.plus(z.b, "+" + p, rij >= 2 ? "reeks" : ""); lock = false;
            msg.textContent = found < N ? (rij >= 2 ? rij + " paren op rij! " : "") + a.c.t + " hoort bij " + a.c.ic + "." : "Alle paren gevonden in " + moves + " beurten!";
            if (found === N) { api.burst(grid, 40); later(function () { api.done(moves <= N + 3 ? 3 : moves <= N * 2 + 2 ? 2 : 1, { score: punten + Math.max(0, N * 2 + 4 - moves) * 10 }); }, 600); }
          }, api.reduced ? 0 : 320);
        } else {
          rij = 0; msg.textContent = "Geen paar. Onthoud waar ze liggen!";
          later(function () { api.sfx("tick"); api.schud(a.in_, 5); api.schud(z.in_, 5); }, api.reduced ? 0 : 420);
          later(function () { dicht(a); dicht(z); lock = false; }, api.reduced ? 700 : 1050);
        }
      });
      grid.appendChild(b);
    });
    host.appendChild(stand.el); host.appendChild(grid); host.appendChild(msg);
    return function () { weg = true; klok.forEach(clearTimeout); };
  } });

  /* Waar is het? Wijs het aan. Met `etages` zie je het gebouw en tik je op de goede etage: plekken [tekst, nummer].
     Zonder etages (Welk vak?): plekken { v, opties (de eerste is goed), beeld, alt }.
     Snel zijn geeft extra punten, maar te laat bestaat niet. */
  Quest.game("etage", { titel: "Waar is het?", icoon: "🧭", render: function (host, o, api) {
    var el = api.el, i = 0, score = 0, punten = 0, busy = false, ended = false, wacht = 0, raf = 0, t0 = 0, snel = 1, R = api.reeks(), huis = !!o.etages, TEMPO = 7000;
    var items = api.shuffle(o.plekken).map(function (p) {
      return Array.isArray(p) ? { v: p[0], goed: o.etages[p[1]], opties: o.etages } : { v: p.v, goed: p.opties[0], opties: api.shuffle(p.opties), beeld: p.beeld, alt: p.alt };
    });
    items.forEach(function (x) { if (x.beeld) new Image().src = x.beeld; });
    var vul = el("i"), balk = el("div", { class: "gc-timer et-balk", "aria-hidden": "true" }, vul);
    var card = el("div", { class: "gc-card" + (huis ? " et-kaartje" : ""), "aria-live": "polite" }), msg = el("p", { class: "g-msg", "aria-live": "polite", text: huis ? "Tik in het gebouw op de goede etage." : "" });
    var stand = standEl(api, "1 van " + items.length);
    var row = el("div", { class: huis ? "et-huis" : "gc-row et-opties" }), knop = {};
    if (huis) {   // het gebouw: zolder boven, begane grond onder
      row.appendChild(el("div", { class: "et-dak", "aria-hidden": "true" }));
      o.etages.slice().reverse().forEach(function (naam, k) {
        var bak = el("span", { class: "et-bak" }), b = el("button", { type: "button", class: "et-etage et-" + (o.etages.length - 1 - k), onclick: function () { pick(naam, b); } }, el("strong", { text: naam }), bak);
        b._bak = bak; knop[naam] = b; row.appendChild(b);
      });
    }
    function loop(t) {
      if (ended || busy) return; if (!t0) t0 = t;
      snel = Math.max(0, 1 - (t - t0) / TEMPO); vul.style.transform = "scaleX(" + snel + ")";
      if (snel > 0) raf = requestAnimationFrame(loop);
    }
    function show() {
      if (ended) return;
      var x = items[i]; busy = false;
      stand.tekst((i + 1) + " van " + items.length);
      card.textContent = ""; card.classList.toggle("met-foto", !!x.beeld);
      if (x.beeld) card.appendChild(el("img", { class: "gc-foto", src: x.beeld, alt: x.alt, width: "800", height: "600" }));
      card.appendChild(el("p", { class: "gc-big", text: x.v }));
      card.classList.remove("gc-in", "gc-ok", "gc-no"); void card.offsetWidth; card.classList.add("gc-in");
      if (huis) Object.keys(knop).forEach(function (n) { knop[n].classList.remove("gc-was", "gc-fout"); knop[n].disabled = false; });
      else {
        var had = row.contains(document.activeElement);
        row.textContent = "";
        x.opties.forEach(function (naam, k) { row.appendChild(knop[naam] = el("button", { type: "button", class: "btn ghost big", style: { "--d": (k * 50) + "ms" }, onclick: function (e) { pick(naam, e.currentTarget); } }, naam)); });
        if (had) row.firstChild.focus();
      }
      t0 = 0; snel = 1; vul.style.transform = ""; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    }
    /* het kaartje vliegt naar de etage en blijft daar hangen */
    function hang(x, ok) {
      var doel = knop[x.goed], chip = el("span", { class: "et-chip" + (ok ? "" : " mis"), text: x.v });
      var van = card.getBoundingClientRect(); doel._bak.appendChild(chip); var naar = chip.getBoundingClientRect();
      if (!api.reduced && chip.animate) chip.animate([{ transform: "translate(" + (van.left + van.width / 2 - naar.left - naar.width / 2) + "px," + (van.top + van.height / 2 - naar.top - naar.height / 2) + "px) scale(1.5)", opacity: 0.6 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1.15)" });
    }
    function pick(naam, b) {
      if (i >= items.length || busy || ended) return; busy = true; cancelAnimationFrame(raf);
      var x = items[i], ok = naam === x.goed;
      if (ok) {
        score++; var n = R.goed(b), p = 10 + Math.round(snel * 10) + (n >= 3 ? 5 : 0); punten += p; stand.punten(punten); api.plus(stand.b, "+" + p, n >= 3 ? "reeks" : ""); api.plof(b);
        msg.textContent = snel > 0.6 ? "Goed, en snel!" : "Goed!";
      } else { R.fout(b); msg.textContent = "Juiste antwoord: " + x.goed + "."; b.classList.add("gc-fout"); }
      knop[x.goed].classList.add("gc-was"); card.classList.add(ok ? "gc-ok" : "gc-no");
      if (huis) { hang(x, ok); card.textContent = ""; }
      i++;
      wacht = setTimeout(i >= items.length ? klaar : show, ok ? 650 : 1500);
    }
    function klaar() {
      if (ended) return; ended = true; cancelAnimationFrame(raf); balk.hidden = true;
      card.textContent = ""; card.classList.remove("met-foto", "gc-ok", "gc-no"); card.appendChild(el("p", { class: "gc-big", text: score + " van de " + items.length + " goed!" }));
      if (huis) { msg.textContent = "Zo ziet de school eruit."; Object.keys(knop).forEach(function (n) { knop[n].classList.remove("gc-was", "gc-fout"); knop[n].disabled = true; }); } else row.textContent = "";
      api.burst(huis ? row : card, 30);
      api.done(score >= items.length - 1 ? 3 : score >= items.length / 2 ? 2 : 1, { score: punten });
    }
    [stand.el, card, balk, row, msg].forEach(function (n) { host.appendChild(n); });
    show();
    return function () { ended = true; clearTimeout(wacht); cancelAnimationFrame(raf); };
  } });

  /* Talenrace: lees de zin en stuur hem naar de goede vlag. Tikken of vegen (links, omlaag, rechts), of de pijltjes. */
  Quest.game("talenrace", { titel: "Welke taal is dit?", icoon: "💬", render: function (host, o, api) {
    var el = api.el, talen = [["Frans", "fr"], ["Duits", "de"], ["Spaans", "es"]], SECS = o.seconden || 45, doel = o.doel || 10;
    var stapel = [], nu = null, score = 0, punten = 0, bezig = true, ended = false, wacht = 0, van = null, R = api.reeks();
    var timer = timerBar(api, SECS, finish), stand = standEl(api, "Doel: " + doel + " goed in " + SECS + " seconden");
    var card = el("div", { class: "gc-card tr-kaart" }, el("p", { class: "gc-big", text: "Veeg de zin naar de goede vlag. Of tik op de vlag." })), veld = el("div", { class: "tr-veld" }, card);
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var knoppen = talen.map(function (t, k) {
      return el("button", { type: "button", class: "tr-vlag", onclick: function () { kies(k); } }, el("i", { class: "tr-" + t[1], "aria-hidden": "true" }), el("span", { text: t[0] }));
    });
    var rij = el("div", { class: "tr-rij" }, knoppen);
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () {
      start.remove(); card.firstChild.textContent = "Klaar?";
      api.aftel(function () { if (ended) return; rij.classList.add("aan"); timer.start(); volgende(); knoppen[0].focus({ preventScroll: true }); }, veld);
    } }, "Start!");
    [timer.el, stand.el, veld, rij, msg, start].forEach(function (n) { host.appendChild(n); });
    function leg(t) { card.style.transform = t || ""; }
    function wijs(k) { knoppen.forEach(function (b, j) { b.classList.toggle("doel", j === k); }); }
    function volgende() {
      if (ended) return;
      if (!stapel.length) stapel = api.shuffle(o.zinnen);
      nu = stapel.pop(); bezig = false; stand.tekst(score + " van " + doel + " goed");
      knoppen.forEach(function (b) { b.classList.remove("gc-was"); });
      card.classList.add("sleep"); card.textContent = ""; leg(); card.style.opacity = "";
      card.appendChild(el("p", { class: "gc-big", lang: talen[nu[1]][1], "aria-live": "polite", text: nu[0] }));
      card.classList.remove("gc-ok", "gc-no", "gc-in"); void card.offsetWidth; card.classList.remove("sleep"); card.classList.add("gc-in");
    }
    function kies(k) {
      if (!nu || bezig || ended) return; bezig = true; wijs(-1);
      var ok = k === nu[1];
      if (ok) {
        score++; var n = R.goed(knoppen[k]), p = 10 * Math.min(n, 3); punten += p; stand.punten(punten); api.plof(knoppen[k]); api.plus(stand.b, "+" + p, n >= 3 ? "reeks" : "");
        if (!api.reduced) { var a = card.getBoundingClientRect(), b = knoppen[k].getBoundingClientRect(); leg("translate(" + (b.left + b.width / 2 - a.left - a.width / 2) + "px," + (b.top + b.height / 2 - a.top - a.height / 2) + "px) scale(.2)"); card.style.opacity = 0; }
      } else { R.fout(card); leg(); knoppen[nu[1]].classList.add("gc-was"); }
      card.classList.add(ok ? "gc-ok" : "gc-no");
      msg.textContent = (ok ? "Goed! " : "Dit is " + talen[nu[1]][0] + ". ") + "Het betekent: " + nu[2];
      stand.tekst(score + " van " + doel + " goed");
      wacht = setTimeout(volgende, ok ? 480 : 1500);
    }
    function finish() {
      if (ended) return; ended = true; clearTimeout(wacht); timer.stop(); van = null; wijs(-1);
      rij.classList.remove("aan"); knoppen.forEach(function (b) { b.disabled = true; b.classList.remove("gc-was"); });
      card.classList.add("sleep"); leg(); card.style.opacity = ""; card.classList.remove("gc-ok", "gc-no"); card.textContent = "";
      card.appendChild(el("p", { class: "gc-big", text: "Tijd om! " + score + " goed" + (R.best >= 3 ? ", " + R.best + " op rij." : ".") }));
      api.burst(card, 24);
      api.done(score >= doel ? 3 : score >= doel / 2 ? 2 : 1, { score: punten });
    }
    /* vegen: links is Frans, omlaag is Duits, rechts is Spaans */
    function richting(dx, dy) { return Math.abs(dx) > 50 && Math.abs(dx) > dy ? (dx < 0 ? 0 : 2) : dy > 45 ? 1 : -1; }
    card.addEventListener("pointerdown", function (e) { if (!nu || bezig || ended) return; van = [e.clientX, e.clientY]; card.classList.add("sleep"); try { card.setPointerCapture(e.pointerId); } catch (x) {} });
    card.addEventListener("pointermove", function (e) { if (!van) return; var dx = e.clientX - van[0], dy = Math.max(0, e.clientY - van[1]); leg("translate(" + dx + "px," + dy + "px) rotate(" + dx / 20 + "deg)"); wijs(richting(dx, dy)); });
    function los(e, weg) {
      if (!van) return; var k = richting(e.clientX - van[0], e.clientY - van[1]); van = null; card.classList.remove("sleep"); wijs(-1);
      if (!weg && k >= 0) kies(k); else if (!bezig) leg();
    }
    card.addEventListener("pointerup", function (e) { los(e, false); });
    card.addEventListener("pointercancel", function (e) { los(e, true); });
    host.addEventListener("keydown", function (e) { var k = { ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 }[e.key]; if (k != null && nu && !ended) { e.preventDefault(); kies(k); } });
    return function () { ended = true; clearTimeout(wacht); timer.stop(); };
  } });

  /* Gym: tik als de pijl naar de basket wijst. Vanaf 3 punten beweegt de basket.
     Raak: de tijd staat heel even stil, het net zwiept en de bal valt erdoor. Op de rand: de ring trilt. */
  Quest.game("basket", { titel: "Schiet op de basket", icoon: "🏀", render: function (host, o, api) {
    var el = api.el, SECS = o.seconden || 45, doel = o.doel || 8, BY = 350, RY = 118;
    var score = 0, punten = 0, bezig = false, ended = false, loopt = false, raf = 0, t0 = 0, hoek = 0, hx = 180, bal = null, vorig = 0, fase = 0, stil = 0, net = 0, tril = 0, nieuw = 1, R = api.reeks();
    var timer = timerBar(api, SECS, finish), stand = standEl(api, "Doel: " + doel + " keer raak in " + SECS + " seconden");
    var veld = el("div", { class: "bk-veld" }), doos = el("div", { class: "bk-doos" }, veld);
    veld.innerHTML = "<svg viewBox='0 0 360 400' aria-hidden='true'><rect width='360' height='400' fill='#f2dfc0'/><g stroke='#c79a5b' stroke-width='5'><path d='M22 40V250M82 40V250M22 60H82M22 88H82M22 116H82M22 144H82M22 172H82M22 200H82M22 228H82'/></g><rect y='262' width='360' height='138' fill='#cf8a45'/><path d='M0 262H360' stroke='#8a5526' stroke-width='4'/><path d='M70 400Q180 270 290 400' fill='none' stroke='#fff' stroke-width='5'/>" +
      "<g class='bk-b'><rect x='-52' y='-74' width='104' height='72' rx='6' fill='#fff' stroke='#24304f' stroke-width='4'/><rect x='-20' y='-44' width='40' height='30' fill='none' stroke='#e4572e' stroke-width='4'/><path class='bk-net' d='M-24 4L-15 38M24 4L15 38M-8 4L-5 38M8 4L5 38M-20 20H20' stroke='#56607a' stroke-width='2.5'/></g>" +
      "<g class='bk-pijl'><path d='M0 -40V-112' stroke='#24304f' stroke-width='9' stroke-linecap='round'/><path d='M-17 -104L0 -134L17 -104Z' fill='#24304f'/></g>" +
      "<ellipse class='bk-schaduw' cx='180' cy='378' rx='26' ry='6' fill='rgba(60,30,5,.35)'/>" +
      "<g class='bk-bal'><circle r='27' fill='#f07f1f' stroke='#5c2a06' stroke-width='3'/><path d='M-27 0H27M0 -27V27M-19 -19Q0 0 -19 19M19 -19Q0 0 19 19' fill='none' stroke='#5c2a06' stroke-width='3'/></g>" +
      "<ellipse class='bk-ring' rx='29' ry='7' fill='none' stroke='#e4572e' stroke-width='6'/></svg>";
    var gB = veld.querySelector(".bk-b"), gR = veld.querySelector(".bk-ring"), gP = veld.querySelector(".bk-pijl"), gBal = veld.querySelector(".bk-bal"), gNet = veld.querySelector(".bk-net"), gS = veld.querySelector(".bk-schaduw");
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Tik als de pijl naar de basket wijst." });
    var knop = el("button", { type: "button", class: "btn big glow bk-knop", onclick: function () {
      if (loopt) return gooi();
      if (knop.disabled) return; knop.disabled = true;
      api.aftel(function () { if (ended) return; loopt = true; knop.disabled = false; knop.textContent = "Gooi!"; timer.start(); toon(); }, veld);
    } }, "Start!");
    veld.addEventListener("pointerdown", function () { if (loopt) gooi(); });
    [timer.el, stand.el, doos, msg, knop].forEach(function (n) { host.appendChild(n); });
    function toon() { stand.tekst(score + " van " + doel + " raak"); stand.punten(punten); }
    function gooi() {
      if (bezig || ended) return; bezig = true;
      var x = 180 + Math.tan(hoek * Math.PI / 180) * (BY - RY), mis = x - hx;
      bal = { t: -0.12, x: x, raak: Math.abs(mis) < 25, rand: Math.abs(mis) < 48, kant: mis < 0 ? -1 : 1 };
      api.sfx("whoosh");
    }
    function klaar() {
      if (bal.raak) {
        score++; var n = R.goed(), p = 10 + Math.min(n - 1, 4) * 5; punten += p; api.plus(gR, (n >= 3 ? n + " op rij! " : "") + "+" + p, n >= 3 ? "reeks" : ""); api.burst(gR, 14);
        msg.textContent = n >= 3 ? "Wat een reeks!" : "Raak!"; if (!api.reduced) { stil = 0.16; net = 1; }
      } else { R.fout(); if (bal.rand && !api.reduced) tril = 1; msg.textContent = bal.rand ? "Bijna! Op de rand." : "Mis. Wacht op het goede moment."; }
      toon();
    }
    function teken(t) {
      if (ended) return;
      var dt = t0 ? Math.min(50, t - t0) / 1000 : 0; t0 = t;
      if (stil > 0) { stil -= dt; dt *= 0.12; }   // raak: heel even bijna stil
      fase += dt; net = Math.max(0, net - dt * 2.2); tril = Math.max(0, tril - dt * 3); nieuw = Math.min(1, nieuw + dt * 5);
      if (!bezig) hoek = Math.sin(fase * (api.reduced ? 1.1 : 1.7 + Math.min(score, 8) * 0.12)) * 34;
      if (score >= 3 && !api.reduced && !(bal && bal.t > 0)) { vorig += dt; hx = 180 + Math.sin(vorig * (0.7 + score * 0.05)) * 85; }
      var rx = hx + Math.sin(tril * 40) * tril * 5;
      gB.setAttribute("transform", "translate(" + hx + "," + RY + ")"); gR.setAttribute("transform", "translate(" + rx + "," + (RY + Math.sin(tril * 31) * tril * 2) + ")");
      gNet.setAttribute("transform", "skewX(" + (Math.sin(net * 14) * net * 14).toFixed(1) + ") scale(1," + (1 + Math.sin(net * Math.PI) * 0.45).toFixed(2) + ")");
      gP.setAttribute("transform", "translate(180," + BY + ") rotate(" + hoek + ")"); gP.style.opacity = bezig || !loopt ? 0 : 1;
      var bx = 180, by = BY, sx = nieuw, sy = nieuw, sch = 1;
      if (bal) {
        bal.t += dt / 0.62;
        if (bal.t < 0) { sx = 1.12; sy = 0.86; by = BY + 5; }   // even door de knieën
        else if (bal.t < 1) { var p = bal.t; bx = 180 + (bal.x - 180) * p; by = BY + (RY - 6 - BY) * p - Math.sin(p * Math.PI) * 60; sx = sy = 1 - 0.42 * p; sch = 0; }
        else {
          if (!bal.klaar) { bal.klaar = true; klaar(); }
          var q = (bal.t - 1) / 0.8; sx = sy = 0.58; sch = 0;
          bx = bal.raak ? hx : bal.x + bal.kant * (bal.rand ? 90 : 30) * q; by = RY - 6 + 190 * q * q + (bal.raak ? 20 * q : -40 * q);
          if (q >= 1) { bal = null; bezig = false; bx = 180; by = BY; nieuw = api.reduced ? 1 : 0.3; sx = sy = nieuw; sch = 1; }
        }
      }
      gS.style.opacity = sch * nieuw;
      // na de worp valt de bal achter de ring langs naar beneden, in het net
      gBal.setAttribute("transform", "translate(" + bx + "," + by + ") scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")");
      raf = requestAnimationFrame(teken);
    }
    function finish() {
      if (ended) return; ended = true; cancelAnimationFrame(raf); timer.stop(); knop.remove();
      msg.textContent = "Tijd om! " + score + " keer raak" + (R.best >= 3 ? ", " + R.best + " op rij." : "."); api.burst(veld, 30);
      api.done(score >= doel ? 3 : score >= doel / 2 ? 2 : 1, { score: punten });
    }
    raf = requestAnimationFrame(teken);
    return function () { ended = true; cancelAnimationFrame(raf); timer.stop(); };
  } });
})();
