/* Missie Vellesan: zaklamp, tas pakken, achtervolging en snowboarden. Contract: GAMES.md */
(function () {
  "use strict";
  if (!window.Quest) return;
  function klem(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ================= Zaklamp: het licht is uit =================
     Schijn over de foto en zoek 4 lichtgevende cijfers. Elk cijfer heeft een vorm. Op het slot staan de vormen in de goede volgorde.
     Er hangen ook nepcijfers: met een vorm die niet op het slot staat. */
  var VORMEN = { rondje: "<circle cx='12' cy='12' r='8'/>", vierkant: "<rect x='4' y='4' width='16' height='16'/>", driehoek: "<path d='M12 3l10 18H2z'/>", ster: "<path d='M12 2l3 7 7 .6-5.4 4.7 1.7 7.200L12 17.6 5.7 21.500l1.7-7.200L2 9.6 9 9z'/>", hart: "<path d='M12 21C4 15 2 11 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 3-2 7-10 13z'/>", maan: "<path d='M16 3a9 9 0 1 0 5 13A8 8 0 0 1 16 3z'/>" };
  function vorm(n) { return "<svg viewBox='0 0 24 24' aria-hidden='true'>" + VORMEN[n] + "</svg>"; }
  Quest.game("licht", { titel: "Het licht is uit!", icoon: "🔦", render: function (host, o, api) {
    var el = api.el, namen = api.shuffle(Object.keys(VORMEN)), slot = namen.slice(0, 4), nep = namen.slice(4);
    var plekken = api.shuffle(o.plekken || [[16, 20], [82, 16], [30, 46], [66, 38], [14, 78], [50, 72], [84, 66], [44, 14]]);
    var cijfers = api.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), code = cijfers.slice(0, 4);
    var tekens = slot.concat(nep).map(function (v, i) { return { v: v, c: cijfers[i], x: plekken[i][0], y: plekken[i][1], echt: i < 4, tijd: 0 }; });
    var pos = [50, 50], gevonden = 0, invoer = [], fouten = 0, klaar = false, raf = 0, t0 = 0, aan = false;
    var kamer = el("div", { class: "zl-kamer", tabindex: "0", role: "application", "aria-label": "Donkere gang. Beweeg de zaklamp met je vinger of met de pijltjestoetsen." });
    kamer.appendChild(el("img", { src: o.beeld, alt: "", draggable: "false" }));
    tekens.forEach(function (t) { t.el = el("div", { class: "zl-teken", style: { left: t.x + "%", top: t.y + "%", "--r": (Math.random() * 40 - 20) + "deg" }, html: vorm(t.v) + "<b>" + t.c + "</b>" }); kamer.appendChild(t.el); });
    var donker = el("div", { class: "zl-donker", "aria-hidden": "true" }); kamer.appendChild(donker);
    var uitleg = el("div", { class: "zl-start" }, el("button", { type: "button", class: "btn big glow", onclick: begin }, "Zaklamp aan")); kamer.appendChild(uitleg);
    var rij = el("div", { class: "zl-slot", role: "group", "aria-label": "Het slot" }), vakken = slot.map(function (v) { var b = el("b", { text: "" }); rij.appendChild(el("span", { class: "zl-vak" }, el("span", { class: "sr", text: v }), el("i", { html: vorm(v) }), b)); return b; });
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Op de deur zit een slot met 4 vormen. Zoek bij elke vorm het cijfer." });
    var toetsen = el("div", { class: "zl-toetsen" });
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (n) { toetsen.appendChild(el("button", { type: "button", class: "btn ghost", onclick: function () { tik(n); } }, String(n))); });
    toetsen.appendChild(el("button", { type: "button", class: "btn ghost", "aria-label": "Laatste cijfer weg", onclick: function () { if (klaar) return; invoer.pop(); toon(); api.sfx("tick"); } }, "⌫"));
    [kamer, rij, msg, toetsen].forEach(function (n) { host.appendChild(n); });
    function zet() { donker.style.transform = "translate(" + (pos[0] - 50) / 3 + "%," + (pos[1] - 50) / 3 + "%)"; }
    function begin() { uitleg.remove(); aan = true; kamer.classList.add("aan"); api.sfx("tick"); msg.textContent = "Schijn rustig rond. Pas op: er hangen ook nepcijfers!"; kamer.focus({ preventScroll: true }); raf = requestAnimationFrame(kijk); }
    function kijk(t) {
      var dt = t0 ? Math.min(250, t - t0) : 0; t0 = t; var w = kamer.clientWidth, h = kamer.clientHeight;
      tekens.forEach(function (k) {
        if (k.zien) return;
        var d = Math.hypot((k.x - pos[0]) / 100 * w, (k.y - pos[1]) / 100 * h);
        k.tijd = d < w * 0.13 ? k.tijd + dt : 0;
        if (k.tijd > 350) { k.zien = true; k.el.classList.add("zien"); api.sfx("pop"); api.burst(k.el, 10); if (k.echt) gevonden++;
          msg.textContent = k.echt ? "Gevonden: " + k.v + " " + k.c + ". Nog " + (4 - gevonden) + "." : "Een " + k.v + "? Die staat niet op het slot. Nep!";
          if (gevonden === 4) msg.textContent = "Je hebt ze alle vier! Tik de code in."; }
      });
      if (!klaar) raf = requestAnimationFrame(kijk);
    }
    function richt(e) { if (!aan) return; var r = kamer.getBoundingClientRect(); pos = [klem((e.clientX - r.left) / r.width * 100, 0, 100), klem((e.clientY - r.top) / r.height * 100, 0, 100)]; zet(); }
    kamer.addEventListener("pointerdown", function (e) { if (!aan) return; try { kamer.setPointerCapture(e.pointerId); } catch (x) {} richt(e); });
    kamer.addEventListener("pointermove", richt);
    kamer.addEventListener("keydown", function (e) {
      var s = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (!s || !aan) return;
      e.preventDefault(); pos = [klem(pos[0] + s[0], 0, 100), klem(pos[1] + s[1], 0, 100)]; zet();
    });
    function toon() { vakken.forEach(function (b, i) { b.textContent = invoer[i] == null ? "" : invoer[i]; }); }
    function tik(n) {
      if (klaar || invoer.length > 3) return; invoer.push(n); toon(); api.sfx("tick"); if (invoer.length < 4) return;
      if (invoer.join("") === code.join("")) {
        klaar = true; cancelAnimationFrame(raf); kamer.classList.add("licht"); rij.classList.add("open"); api.sfx("unlock"); api.burst(rij, 30);
        msg.textContent = "Klik! Het licht gaat aan en de deur is open."; toetsen.remove(); api.done(fouten ? (fouten > 2 ? 1 : 2) : 3);
      } else {
        fouten++; api.sfx("bad"); rij.classList.remove("mis"); void rij.offsetWidth; rij.classList.add("mis");
        var goed = invoer.filter(function (c, i) { return c === code[i]; }).length;
        msg.textContent = goed + " van de 4 klopt. Kijk goed welke vorm bij welk cijfer hoort.";
        if (fouten >= 3) { tekens.forEach(function (k) { if (k.echt) k.el.classList.add("zien"); }); msg.textContent += " Tip: de goede cijfers lichten nu op."; }
        setTimeout(function () { if (!klaar) { invoer = []; toon(); } }, 700);
      }
    }
    return function () { klaar = true; cancelAnimationFrame(raf); };
  } });

  /* ================= Tas pakken: veeg naar rechts (in de tas) of naar links (thuis) ================= */
  Quest.game("tas", { titel: "Pak je tas!", icoon: "🎒", render: function (host, o, api) {
    var el = api.el, dagen = o.dagen, dag = -1, stapel = [], nu = null, van = null, bezig = false, uit = false, goed = 0, totaal = 0, reeks = 0, wacht = 0, raf = 0, t0 = 0, MAX = (o.seconden || 6) * 1000;
    var rooster = el("p", { class: "ts-rooster", "aria-live": "polite", text: "Kijk naar het rooster. Veeg naar rechts wat mee moet. Veeg de rest naar links." });
    var balk = el("div", { class: "gc-timer", "aria-hidden": "true" }, el("i"));
    var kaart = el("div", { class: "ts-kaart" }), tas = el("div", { class: "ts-tas", "aria-hidden": "true", text: "🎒" });
    var veld = el("div", { class: "ts-veld" }, tas, kaart);
    var links = el("button", { type: "button", class: "btn ghost", onclick: function () { kies(false); } }, "← Thuis laten"), rechts = el("button", { type: "button", class: "btn", onclick: function () { kies(true); } }, "In de tas →");
    var knoppen = el("div", { class: "gc-row ts-knoppen" }, links, rechts), msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); knoppen.classList.add("aan"); nieuweDag(); } }, "Start!");
    [rooster, balk, veld, knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    kaart.appendChild(el("span", { class: "ts-ic", "aria-hidden": "true", text: "👆" }));
    function nieuweDag() {
      dag++; if (dag >= dagen.length) return einde();
      var d = dagen[dag], mee = o.altijd.slice(), niet = o.nooit.slice();
      Object.keys(o.vakken).forEach(function (v) { if (d.vakken.indexOf(v) >= 0) mee = mee.concat(o.vakken[v]); else niet = niet.concat(o.vakken[v]); });
      stapel = api.shuffle(api.shuffle(mee).slice(0, 4).map(function (x) { return [x, true]; }).concat(api.shuffle(niet).slice(0, 3).map(function (x) { return [x, false]; })));
      rooster.textContent = ""; rooster.appendChild(el("strong", { text: d.naam + ": " })); rooster.appendChild(document.createTextNode(d.vakken.join(" en ")));
      rooster.classList.remove("nieuw"); void rooster.offsetWidth; rooster.classList.add("nieuw"); api.sfx("whoosh");
      volgende();
    }
    function volgende() {
      if (uit) return; if (!stapel.length) return nieuweDag();
      nu = stapel.pop(); bezig = false; totaal++; kaart.className = "ts-kaart"; kaart.style.transform = ""; kaart.textContent = "";
      kaart.appendChild(el("span", { class: "ts-ic", "aria-hidden": "true", text: nu[0][0] })); kaart.appendChild(el("strong", { "aria-live": "polite", text: nu[0][1] }));
      void kaart.offsetWidth; kaart.classList.add("in"); t0 = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tijd);
    }
    function tijd(t) {
      if (uit || bezig) return; if (!t0) t0 = t; var p = klem((t - t0) / (MAX - dag * 900), 0, 1);
      balk.firstChild.style.transform = "scaleX(" + (1 - p) + ")"; if (p >= 1) return kies(null); raf = requestAnimationFrame(tijd);
    }
    function kies(mee) {
      if (!nu || bezig || uit) return; bezig = true; cancelAnimationFrame(raf);
      var ok = mee === nu[1], kant = mee == null ? 0 : mee ? 1 : -1;
      if (ok) { goed++; reeks++; api.sfx(mee ? "coin" : "good"); } else { reeks = 0; api.sfx("bad"); }
      kaart.classList.add(ok ? "goed" : "fout"); if (kant) kaart.style.transform = mee ? "translate(38%,60%) scale(.15) rotate(30deg)" : "translate(-130%,10%) rotate(-30deg)";
      if (mee && !api.reduced) { tas.classList.remove("hap"); void tas.offsetWidth; tas.classList.add("hap"); }
      msg.textContent = ok ? (reeks >= 3 ? "🔥 " + reeks + " op een rij!" : "Goed!") : (mee == null ? "Te laat! " : "") + nu[0][1] + (nu[1] ? " moest mee." : " blijft thuis.");
      wacht = setTimeout(volgende, ok ? 420 : 1300);
    }
    function einde() {
      uit = true; nu = null; knoppen.classList.remove("aan"); links.disabled = rechts.disabled = true; kaart.className = "ts-kaart in"; kaart.style.transform = ""; kaart.textContent = "";
      kaart.appendChild(el("strong", { text: goed + " van " + totaal + " goed" })); var p = goed / totaal; msg.textContent = "Je tas is klaar voor de week."; api.done(p >= 0.85 ? 3 : p >= 0.6 ? 2 : 1);
    }
    kaart.addEventListener("pointerdown", function (e) { if (!nu || bezig || uit) return; van = e.clientX; kaart.classList.add("sleep"); try { kaart.setPointerCapture(e.pointerId); } catch (x) {} });
    kaart.addEventListener("pointermove", function (e) { if (van != null) { var dx = e.clientX - van; kaart.style.transform = "translate(" + dx + "px,0) rotate(" + dx / 14 + "deg)"; } });
    kaart.addEventListener("pointerup", function (e) { if (van == null) return; var dx = e.clientX - van; van = null; kaart.classList.remove("sleep"); if (Math.abs(dx) > 55) kies(dx > 0); else kaart.style.transform = ""; });
    kaart.addEventListener("pointercancel", function () { van = null; kaart.classList.remove("sleep"); if (!bezig) kaart.style.transform = ""; });
    host.addEventListener("keydown", function (e) { if (!nu || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return; e.preventDefault(); kies(e.key === "ArrowRight"); });
    return function () { uit = true; clearTimeout(wacht); cancelAnimationFrame(raf); };
  } });

  /* ================= Achtervolging: een kleine EduRacer =================
     Drie banen. De dief rijdt voorop met de schoolbel en gooit spullen op de weg. Bliksems geven turbo. */
  Quest.game("race", { titel: "De achtervolging", icoon: "🏎️", render: function (host, o, api) {
    var el = api.el, kort = !!api.reduced;
    var cv = el("canvas", { class: "rc-veld", role: "img", "aria-label": "Een weg met drie banen. Jij rijdt achter de dief aan." }), x = cv.getContext("2d");
    var pMij = el("i", { class: "rc-mij", text: api.dier }), baan2 = el("div", { class: "rc-stand", "aria-hidden": "true" }, pMij, el("i", { class: "rc-dief", text: "🔔" }));
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Ontwijk alles op de weg. Pak de bliksems voor turbo!" });
    var links = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar links", onclick: function () { stuur(-1); } }, "◀"), rechts = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar rechts", onclick: function () { stuur(1); } }, "▶");
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); knoppen.hidden = false; loopt = true; api.sfx("whoosh"); links.focus({ preventScroll: true }); } }, "Erachteraan!");
    var knoppen = el("div", { class: "gc-row" }, links, rechts); knoppen.hidden = true;
    [baan2, cv, knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    var W = 0, H = 0, START = 110, afst = START, snel = 30, weg = 0, tijd = 0, mijn = 1, mx = 1, dief = 1, dx = 1, dWacht = 1, werp = 1.2, turbo = 0, klap = 0, botsingen = 0, dingen = [], vonk = [], loopt = false, uit = false, raf = 0, tv = 0, telt = 0;
    var VAART = 0.62; function ver() { return 4 + afst * 0.22; }   // de dief lijkt dichterbij dan hij is, zo zie je hem steeds
    var SOORT = ["🍌", "🚧", "🎒", "🧹"];
    function maat() { var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    function stuur(r) { if (!loopt || uit) return; var n = klem(mijn + r, 0, 2); if (n !== mijn) { mijn = n; api.sfx("tick"); } }
    var bocht = 0;
    function P(z, baan) { var s = 1 / (1 + Math.max(-0.5, z) / 11), hor = H * 0.36, y = hor + (H * 1.02 - hor) * s, half = W * 0.5 * s; return { s: s, y: y, x: W / 2 + bocht * W * (1 - s) * (1 - s) + (baan - 1) * half * 0.62, h: half }; }
    function auto(p, kleur, donkerKl, lading, scheef) {
      var b = W * 0.2 * p.s * 1.15, h = b * 0.62; x.save(); x.translate(p.x, p.y); x.rotate(scheef || 0);
      x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(0, 0, b * 0.62, h * 0.16, 0, 0, 7); x.fill();
      x.fillStyle = "#0c101c"; x.fillRect(-b * 0.5, -h * 0.28, b * 0.2, h * 0.3); x.fillRect(b * 0.3, -h * 0.28, b * 0.2, h * 0.3);
      x.fillStyle = donkerKl; x.beginPath(); x.moveTo(-b * 0.36, -h * 0.55); x.lineTo(-b * 0.26, -h * 1.02); x.lineTo(b * 0.26, -h * 1.02); x.lineTo(b * 0.36, -h * 0.55); x.fill();
      x.fillStyle = "#9bd7ff"; x.beginPath(); x.moveTo(-b * 0.29, -h * 0.6); x.lineTo(-b * 0.22, -h * 0.94); x.lineTo(b * 0.22, -h * 0.94); x.lineTo(b * 0.29, -h * 0.6); x.fill();
      x.fillStyle = kleur; x.beginPath(); if (x.roundRect) x.roundRect(-b / 2, -h * 0.62, b, h * 0.46, b * 0.08); else x.rect(-b / 2, -h * 0.62, b, h * 0.46); x.fill();
      x.fillStyle = "#ff3355"; x.fillRect(-b * 0.45, -h * 0.5, b * 0.15, h * 0.13); x.fillRect(b * 0.3, -h * 0.5, b * 0.15, h * 0.13);
      x.fillStyle = "#fff"; x.fillRect(-b * 0.14, -h * 0.42, b * 0.28, h * 0.14);
      if (lading) { x.font = Math.max(8, b * 0.46) + "px serif"; x.textAlign = "center"; x.textBaseline = "bottom"; x.fillText(lading, 0, -h * 0.88); }
      x.restore();
    }
    function teken() {
      var hor = H * 0.36, g = x.createLinearGradient(0, 0, 0, hor), i, p, q;
      g.addColorStop(0, "#1a1446"); g.addColorStop(0.6, "#8a2f6b"); g.addColorStop(1, "#ff9a4a"); x.fillStyle = g; x.fillRect(0, 0, W, hor + 1);
      var schuif = -bocht * W * 0.35; x.fillStyle = "#ffd98a"; x.beginPath(); x.arc(W * 0.68 + schuif, hor * 0.72, H * 0.09, 0, 7); x.fill();
      /* de school aan de horizon: toren, lang dak en verlichte ramen */
      x.save(); x.translate(W * 0.3 + schuif, hor); var u = H * 0.012; x.fillStyle = "#1a1230"; x.fillRect(-16 * u, -7 * u, 34 * u, 7 * u); x.beginPath(); x.moveTo(-17 * u, -7 * u); x.lineTo(-14 * u, -10 * u); x.lineTo(16 * u, -10 * u); x.lineTo(19 * u, -7 * u); x.fill(); x.fillRect(-4 * u, -16 * u, 6 * u, 16 * u); x.beginPath(); x.moveTo(-5 * u, -16 * u); x.lineTo(-1 * u, -21 * u); x.lineTo(3 * u, -16 * u); x.fill();
      x.fillStyle = "#ffcf70"; for (i = 0; i < 9; i++) if (i !== 3 && i !== 4) x.fillRect((-14.5 + i * 3.5) * u, -5 * u, 1.8 * u, 2.4 * u); x.restore();
      x.fillStyle = "#14301f"; x.fillRect(0, hor, W, H - hor);
      /* weg in stroken, zodat de bocht en de vaart zichtbaar zijn */
      var N = 44, van = P(130, 1);
      for (i = N; i > 0; i--) {
        p = P(130 * Math.pow((i - 1) / N, 2.2), 1); p.y = Math.round(p.y); q = van; van = p; var z = 130 * Math.pow(i / N, 2.2), om = Math.floor((z + weg) / 7) % 2 === 0;
        x.fillStyle = om ? "#183a26" : "#14301f"; x.fillRect(0, q.y, W, p.y - q.y + 2);
        vlak(q, p, 1.12, om ? "#f4f1ea" : "#e50063"); vlak(q, p, 1, "#2c3149");
        if (om) { streep(q, p, -0.33); streep(q, p, 0.33); }
      }
      function vlak(a, b, m, k) { x.fillStyle = k; x.beginPath(); x.moveTo(a.x - a.h * m, a.y); x.lineTo(a.x + a.h * m, a.y); x.lineTo(b.x + b.h * m, b.y + 2); x.lineTo(b.x - b.h * m, b.y + 2); x.fill(); }
      function streep(a, b, f) { x.fillStyle = "rgba(255,255,255,.75)"; x.beginPath(); x.moveTo(a.x + a.h * (f - 0.012), a.y); x.lineTo(a.x + a.h * (f + 0.012), a.y); x.lineTo(b.x + b.h * (f + 0.012), b.y + 2); x.lineTo(b.x + b.h * (f - 0.012), b.y + 2); x.fill(); }
      var gezien = false, D = dingen.slice().sort(function (a, b) { return b.z - a.z; });
      D.forEach(function (d) { if (!gezien && d.z < ver()) { gezien = true; auto(P(ver(), dx), "#6d28d9", "#3b1186", "🔔", Math.sin(tijd * 9) * 0.02); }
        p = P(d.z, d.b); if (d.z < 0) return; x.textAlign = "center"; x.textBaseline = "bottom"; var gr = W * 0.17 * p.s * 1.15;
        if (d.t === "⚡") { x.fillStyle = "rgba(255,225,80," + (0.25 + 0.15 * Math.sin(tijd * 8)) + ")"; x.beginPath(); x.arc(p.x, p.y - gr * 0.55, gr * 0.8, 0, 7); x.fill(); }
        x.font = Math.max(6, gr) + "px serif"; x.fillStyle = "#fff"; x.fillText(d.t, p.x, p.y - (d.v || 0) * p.s); });
      if (!gezien) auto(P(ver(), dx), "#6d28d9", "#3b1186", "🔔", Math.sin(tijd * 9) * 0.02);
      if (turbo > 0 && !kort) { x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; for (i = 0; i < 14; i++) { var a = i * 0.449 + tijd * 3, r = W * (0.3 + (i * 37 % 20) / 60); x.beginPath(); x.moveTo(W / 2 + Math.cos(a) * r, H * 0.5 + Math.sin(a) * r); x.lineTo(W / 2 + Math.cos(a) * r * 1.5, H * 0.5 + Math.sin(a) * r * 1.5); x.stroke(); } }
      p = P(1.6, mx); if (turbo > 0) { x.font = W * 0.09 + "px serif"; x.textAlign = "center"; x.textBaseline = "top"; x.fillText("🔥", p.x - W * 0.05, p.y - W * 0.02); x.fillText("🔥", p.x + W * 0.05, p.y - W * 0.02); }
      if (!(klap > 0 && Math.floor(tijd * 12) % 2)) auto(p, "#f39200", "#a85f00", api.dier, (mijn - mx) * 0.12 + (klap > 0 ? Math.sin(tijd * 30) * 0.08 : 0));
      vonk.forEach(function (v) { x.fillStyle = v.k; x.globalAlpha = klem(v.l, 0, 1); x.fillRect(v.x, v.y, 5, 5); }); x.globalAlpha = 1;
    }
    function spetter(k) { if (kort) return; var p = P(1.6, mx); for (var i = 0; i < 16; i++) vonk.push({ x: p.x, y: p.y - W * 0.08, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 260, l: 1, k: k }); }
    function stap(dt) {
      tijd += dt; turbo = Math.max(0, turbo - dt); klap = Math.max(0, klap - dt);
      var doel = klap > 0 ? 17 : turbo > 0 ? 48 : 32; snel += (doel - snel) * Math.min(1, dt * 3); weg += snel * VAART * dt;
      if (!kort) bocht = Math.sin(weg / 190) * 0.42;
      afst = klem(afst - (snel - 30) * dt, 0, START); mx += (mijn - mx) * Math.min(1, dt * 12); dx += (dief - dx) * Math.min(1, dt * 5);
      dWacht -= dt; if (dWacht < 0) { dWacht = 0.9 + Math.random() * 1.2; dief = klem(dief + (Math.random() < 0.5 ? -1 : 1), 0, 2); }
      werp -= dt; if (werp < 0) {
        werp = Math.max(0.55, 1.05 - tijd * 0.008); var z = Math.max(28, ver()), b = Math.floor(Math.random() * 3); telt++;
        if (telt % 4 === 0) dingen.push({ z: z, b: b, t: "⚡", v: 0 }); else { dingen.push({ z: z, b: b, t: SOORT[telt % 4], v: 40 }); if (tijd > 12 && telt % 3 === 0) dingen.push({ z: z, b: (b + 1) % 3, t: SOORT[(telt + 1) % 4], v: 40 }); }
      }
      dingen.forEach(function (d) { var oud = d.z; d.z -= snel * VAART * dt; d.v = Math.max(0, d.v - 60 * dt);
        if (!d.weg && oud > 1.6 && d.z <= 3.2 && Math.abs(d.b - mx) < 0.55) { d.weg = true;
          if (d.t === "⚡") { turbo = 1.7; api.sfx("coin"); spetter("#ffe14f"); msg.textContent = "Turbo!"; }
          else if (turbo > 0) { api.sfx("pop"); spetter("#fff"); msg.textContent = "Je knalt er dwars doorheen!"; }
          else { klap = 0.9; botsingen++; api.sfx("bad"); spetter("#ff8d90"); msg.textContent = "Au! Pas op voor zijn rommel."; } } });
      dingen = dingen.filter(function (d) { return !d.weg && d.z > -1; });
      vonk = vonk.filter(function (v) { v.x += v.vx * dt; v.y += v.vy * dt; v.vy += 700 * dt; v.l -= dt * 1.6; return v.l > 0; });
      pMij.style.transform = "translateX(" + (1 - afst / START) * (baan2.clientWidth - 64) + "px)";
      if (afst < 7 || tijd > 80) einde();
    }
    function einde() {
      if (uit) return; uit = true; knoppen.remove(); spetter("#ffe14f"); teken(); api.sfx("unlock"); api.burst(cv, 50);
      msg.textContent = tijd > 80 ? "Zijn tank is leeg. Je hebt de dief!" : "Hebbes! Je hebt de dief in " + Math.round(tijd) + " seconden."; api.done(botsingen <= 2 ? 3 : botsingen <= 6 ? 2 : 1);
    }
    function lus(t) { if (uit) return; var dt = tv ? Math.min(0.05, (t - tv) / 1000) : 0; tv = t; if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (loopt) stap(dt); if (!uit) { teken(); raf = requestAnimationFrame(lus); } }
    var van = null;
    cv.addEventListener("pointerdown", function (e) { van = [e.clientX, false]; try { cv.setPointerCapture(e.pointerId); } catch (x2) {} });
    cv.addEventListener("pointermove", function (e) { if (van && Math.abs(e.clientX - van[0]) > 32) { stuur(e.clientX > van[0] ? 1 : -1); van = [e.clientX, true]; } });
    cv.addEventListener("pointerup", function (e) { if (van && !van[1]) { var r = cv.getBoundingClientRect(); stuur(e.clientX > r.left + r.width / 2 ? 1 : -1); } van = null; });
    cv.addEventListener("pointercancel", function () { van = null; });
    host.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); stuur(-1); } if (e.key === "ArrowRight") { e.preventDefault(); stuur(1); } });
    raf = requestAnimationFrame(lus);
    return function () { uit = true; cancelAnimationFrame(raf); };
  } });

  /* ================= LO: de echte Poederrit (snowboard/nieuw), in een kort ritje zonder vragen ================= */
  Quest.game("sneeuw", { titel: "Snowboarden", icoon: "🏂", render: function (host, o, api) {
    var el = api.el, SECS = o.seconden || 45, laag = null, klok = 0, klaar = false;
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Stuur met de pijlen. Spring over de schansen en doe tricks." });
    var start = el("button", { type: "button", class: "btn big glow", onclick: open }, "Naar de piste!");
    host.appendChild(el("div", { class: "sn-beeld", "aria-hidden": "true" }, el("span", { text: "🏔️" }), el("b", { text: "🏂" }))); host.appendChild(msg); host.appendChild(start);
    function weg() { clearInterval(klok); if (laag) { laag.remove(); laag = null; } }
    function stop(punten) {
      weg(); if (klaar) return; if (punten == null) { msg.textContent = "Het snowboarden doet het niet op dit apparaat. Kies een ander spelletje."; start.disabled = true; return; }
      klaar = true; start.remove(); msg.textContent = "Mooie rit! " + punten.toLocaleString("nl-NL") + " punten."; api.done(punten >= (o.goud || 3000) ? 3 : punten >= (o.zilver || 800) ? 2 : 1);
    }
    function open() {
      var f = el("iframe", { class: "sn-frame", title: "Poederrit: snowboarden", src: "../snowboard/nieuw/index.html?set=g1&vragen=0&kwaliteit=laag" }), t0 = Date.now(), reed = 0, punten = 0;
      var terug = el("button", { type: "button", class: "btn ghost small", onclick: function () { if (reed && Date.now() - reed > 15000) stop(punten); else weg(); } }, "← Stoppen");
      laag = el("div", { class: "sn-laag" }, el("div", { class: "sn-kop" }, terug, el("strong", { text: "Een rit van " + SECS + " seconden" })), f); (host.closest(".modal") || document.body).appendChild(laag);
      /* het spel staat op dezelfde site, dus we mogen meekijken: zelf starten, de klok korter zetten en stoppen als de rit klaar is */
      klok = setInterval(function () {
        var w, g; try { w = f.contentWindow; g = w && w.__poederrit; } catch (e) { return stop(null); }
        try {
          if (!g || !w.__klaar) { if (Date.now() - t0 > 40000 || (w && w.document && w.document.getElementById("oudLink") && !w.document.getElementById("oudLink").hidden)) stop(null); return; }
          var s = g.staat();
          if (!reed) { if (s === "start") { g.start(); g.spel().klok = SECS; reed = Date.now(); f.focus(); } return; }
          if (s === "spel") { punten = Math.round(g.spel().score || 0); if (Date.now() - reed > (SECS + 25) * 1000) stop(punten); }
          else if (s === "eind") stop(punten);
        } catch (e) { stop(reed ? punten : null); }
      }, 250);
    }
    return function () { klaar = true; weg(); };
  } });
})();
