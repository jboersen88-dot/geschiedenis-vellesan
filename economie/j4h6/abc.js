/* Oefentoetsen A, B en C over 6.1, 6.2 en 6.3 (economie jaar 4 mavo). Inhoud: abc-vragen.js. Pagina: abc.html.
   A en B: toets met klok, één vraag per scherm, nakijken aan het eind (open vragen door de AI, anders zelf nakijken).
   C: rekenen, gaat open bij een 7 of hoger voor A of B. Elke stap kijkt de pagina meteen na.
   Opslag alleen op het apparaat (localStorage): "eco-j4h6-abc-v1" (beste cijfers), "eco-j4h6-abc-bezig-v1" (toets A of B die bezig is),
   "eco-j4h6-abc-c-v1" (versie C die bezig is) en "eco-j4h6-abc-uitslag-v1" (laatste uitslag van A en B).
   ?print=A of ?print=B (met &nakijk=1 voor het nakijkblad) geeft een versie om af te drukken. ?docent=1 zet versie C open (digibord). */
(function () {
  "use strict";
  var D = window.ABC, KEY = "eco-j4h6-abc-v1", BEZIG = "eco-j4h6-abc-bezig-v1", CBEZIG = "eco-j4h6-abc-c-v1", UITSLAG = "eco-j4h6-abc-uitslag-v1";
  var SE = "../h.html?p=jaar-4%2Fse-h5-en-h6#oefenen";
  var app = document.getElementById("app");
  var Q = new URLSearchParams(location.search);
  var DOCENT = Q.get("docent") === "1";
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hulpjes ---------- */
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }).replace(/€ /g, "€\u00a0").replace(/i\/a-ratio/g, "i/a\u2011ratio"); }
  function nl(x, d) {
    d = d || 0; var neg = x < 0, s = Math.abs(x).toFixed(d), p = s.split("."), h = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "−" : "") + h + (d ? "," + p[1] : "");
  }
  function eur(x, d) { return "€\u00a0" + nl(x, d); }
  function cijferTxt(c) { return c.toFixed(1).replace(".", ","); }
  function halve(x) { return Math.round(x * 2) / 2; }
  function ptTxt(x) { return String(halve(x)).replace(".", ","); }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var k = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  /* een toets die bezig is, per versie: {A: staat, B: staat} */
  function bezigAlle() { try { return JSON.parse(localStorage.getItem(BEZIG)) || {}; } catch (e) { return {}; } }
  function bezig(o) { var a = bezigAlle(); o.last = Date.now(); a[o.v] = o; try { localStorage.setItem(BEZIG, JSON.stringify(a)); } catch (e) {} }
  function uitslagen() { try { return JSON.parse(localStorage.getItem(UITSLAG)) || {}; } catch (e) { return {}; } }
  function bezigWeg(v) { var a = bezigAlle(); delete a[v]; try { localStorage.setItem(BEZIG, JSON.stringify(a)); } catch (e) {} }
  function bezigLees(v) { return bezigAlle()[v] || null; }
  function cBewaar() { try { localStorage.setItem(CBEZIG, JSON.stringify(C)); } catch (e) {} }
  function cOpen() { var r = load(); return DOCENT || (r.A && r.A.best >= 7) || (r.B && r.B.best >= 7); }
  function sterren(n) { return '<span class="ster" aria-hidden="true">' + "★★★".slice(0, n) + "</span>"; }
  /* "{tekst}" in een verhaal wordt gemarkeerd */
  function mark(t) { return esc(t).replace(/\{([^}]*)\}/g, "<mark>$1</mark>"); }
  /* getal uit wat de leerling typt: "13.747", "13747", "91,83", "€ 0,41", "0.41" */
  /* null = leeg, NaN = geen getal (tekst). d = aantal decimalen dat de vraag vraagt: bij 0 is "13.747" duizendtallen, bij 2 is "0.41" een decimaalpunt */
  function getal(s, d) {
    s = String(s || "").trim().replace(/[,.]\s*[=\-–−]+\s*$/, "");
    /* "berekening = antwoord" of "4.046,88 → 4.046": neem het laatste stuk */
    var stukken = s.split(/=|→|->/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (stukken.length) s = stukken[stukken.length - 1];
    s = s.replace(/[€\s\u00a0]/g, "").replace(/[−–]/g, "-");
    if (!s) return null;
    if (!/^-?[\d.,]+$/.test(s)) return NaN;
    if (s.indexOf(",") > -1) s = s.replace(/\./g, "").replace(",", ".");
    else if (!d && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    var x = Number(s); return isFinite(x) ? x : NaN;
  }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function maxPt(v) { return v.p || (v.t === "mm" ? v.m.length : v.t === "gf" ? v.s.length : v.t === "open" ? v.punten.length : 1); }
  function naarBoven() { window.scrollTo({top: 0, behavior: REDUCE ? "auto" : "smooth"}); }

  /* ---------- sleepkaartjes: tik een kaartje en dan een vak, of sleep het ---------- */
  /* opts: {kaart:[tekst], zones:[{id, html|label, enkel:bool}], plek:{kaartIndex: zoneId}, wijzig: fn, uit: bool (alleen kijken)} */
  function sleep(host, opts) {
    var sel = null;
    function teken() {
      var plek = opts.plek;
      host.querySelectorAll("[data-zone]").forEach(function (z) {
        var id = z.getAttribute("data-zone"), bak = z.querySelector(".bak") || z;
        bak.innerHTML = "";
        opts.kaart.forEach(function (t, i) {
          if ((plek[i] == null ? "pool" : plek[i]) !== id) return;
          var b = document.createElement("button");
          b.type = "button"; b.className = "kaartje" + (sel === i ? " sel" : ""); b.textContent = t.replace(/€ /g, "€\u00a0").replace(/i\/a-ratio/g, "i/a\u2011ratio");
          b.setAttribute("data-k", i); b.setAttribute("aria-pressed", sel === i ? "true" : "false");
          if (opts.uit) b.disabled = true;
          bak.appendChild(b);
        });
        var leeg = !bak.children.length;
        z.classList.toggle("leeg", leeg);
        if (z.classList.contains("slot") && leeg) bak.innerHTML = '<span class="slot-ph">' + (sel != null ? "Zet hier neer" : "Leeg vak") + "</span>";
      });
      var poolLeeg = !opts.kaart.some(function (t, i) { return plek[i] == null; });
      var pool = host.querySelector('[data-zone="pool"]');
      if (pool) pool.classList.toggle("op", poolLeeg);
      var hint = host.querySelector(".sleep-hint");
      if (hint) hint.textContent = sel != null ? "Tik nu op het vak waar “" + opts.kaart[sel] + "” hoort." : "Tik op een kaartje en daarna op een vak. Slepen mag ook.";
    }
    function zet(k, zone) {
      if (zone === "pool") delete opts.plek[k];
      else {
        var z = host.querySelector('[data-zone="' + zone + '"]');
        if (z && z.classList.contains("slot")) {
          for (var i in opts.plek) if (opts.plek[i] === zone && +i !== k) delete opts.plek[i];
        }
        opts.plek[k] = zone;
      }
      sel = null; teken(); if (opts.wijzig) opts.wijzig();
      var zz = host.querySelector('[data-zone="' + zone + '"]'); if (zz && document.activeElement === document.body) zz.focus({preventScroll: true});
    }
    if (!opts.uit) {
      host.addEventListener("click", function (e) {
        if (host._sleepNet) { host._sleepNet = false; return; }
        var k = e.target.closest(".kaartje");
        if (k && host.contains(k)) {
          var i = +k.getAttribute("data-k"), waar = opts.plek[i] == null ? "pool" : opts.plek[i];
          e.stopPropagation();
          /* er is al een kaartje gekozen en je tikt op een kaartje in een vak: zet het gekozen kaartje in dat vak */
          if (sel != null && sel !== i && waar !== "pool") { zet(sel, waar); return; }
          sel = sel === i ? null : i; teken();
          var kk = host.querySelector('.kaartje[data-k="' + i + '"]'); if (kk) kk.focus({preventScroll: true});
          return;
        }
        var z = e.target.closest("[data-zone]");
        if (z && sel != null) zet(sel, z.getAttribute("data-zone"));
      });
      host.addEventListener("keydown", function (e) {
        var z = e.target.closest("[data-zone]");
        if (z && !e.target.closest(".kaartje") && (e.key === "Enter" || e.key === " ") && sel != null) { e.preventDefault(); zet(sel, z.getAttribute("data-zone")); }
      });
      /* slepen met vinger of muis */
      var drag = null;
      host.addEventListener("pointerdown", function (e) {
        var k = e.target.closest(".kaartje"); if (!k || e.button > 0) return;
        drag = {k: +k.getAttribute("data-k"), el: k, x: e.clientX, y: e.clientY, aan: false, id: e.pointerId};
      });
      host.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.aan && Math.abs(dx) + Math.abs(dy) > 8) {
          drag.aan = true; drag.el.classList.add("sleept"); drag.sy = window.scrollY;
          try { drag.el.setPointerCapture(e.pointerId); } catch (er) {}
          /* scrol mee als je bij de rand van het scherm komt */
          drag.tik = setInterval(function () {
            if (!drag) return;
            var v = drag.cy < 70 ? -14 : drag.cy > window.innerHeight - 70 ? 14 : 0;
            if (v) { window.scrollBy(0, v); zetPos(); }
          }, 30);
        }
        if (drag.aan) {
          e.preventDefault();
          drag.cx = e.clientX; drag.cy = e.clientY; zetPos();
        }
      });
      function zetPos() {
        if (!drag) return;
        var dx = drag.cx - drag.x, dy = drag.cy - drag.y + (window.scrollY - drag.sy);
        drag.el.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.04)";
        host.querySelectorAll("[data-zone]").forEach(function (z) { z.classList.remove("over"); });
        var o = onder({clientX: drag.cx, clientY: drag.cy}); if (o) o.classList.add("over");
      }
      function onder(e) {
        drag.el.style.visibility = "hidden";
        var t = document.elementFromPoint(e.clientX, e.clientY);
        drag.el.style.visibility = "";
        var z = t && t.closest("[data-zone]");
        return z && host.contains(z) ? z : null;
      }
      function los(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var d = drag; drag = null;
        if (d.tik) clearInterval(d.tik);
        if (!d.aan) return;
        host._sleepNet = true; setTimeout(function () { host._sleepNet = false; }, 50);
        var z = onder2(e, d);
        host.querySelectorAll("[data-zone]").forEach(function (x) { x.classList.remove("over"); });
        d.el.style.transform = ""; d.el.classList.remove("sleept");
        if (z) zet(d.k, z.getAttribute("data-zone")); else teken();
      }
      function onder2(e, d) {
        d.el.style.visibility = "hidden";
        var t = document.elementFromPoint(e.clientX, e.clientY);
        d.el.style.visibility = "";
        var z = t && t.closest("[data-zone]");
        return z && host.contains(z) ? z : null;
      }
      host.addEventListener("pointerup", los);
      host.addEventListener("pointercancel", function () { if (drag) { if (drag.tik) clearInterval(drag.tik); drag.el.style.transform = ""; drag.el.classList.remove("sleept"); drag = null; teken(); } });
    }
    teken();
    return {teken: teken};
  }
  function poolHtml(uit) {
    return '<div class="pool" data-zone="pool" tabindex="0" role="group" aria-label="Stapel: kaartjes die nog niet op een plek staan"><div class="pool-kop">' + (uit ? "Over" : "Kaartjes") + '</div><div class="bak"></div></div>' + (uit ? "" : '<p class="sleep-hint" aria-live="polite"></p>');
  }

  /* ---------- weergave van één vraag (A en B, en de meerkeuze van C) ---------- */
  function vraagHtml(v, nr) {
    return '<div class="v-kop"><span class="par">' + esc(v.par) + '</span>' + (nr ? '<span class="nr">Vraag ' + nr + "</span>" : "") + '<span class="pt">' + ptTxt(maxPt(v)) + (maxPt(v) === 1 ? " punt" : " punten") + "</span></div>"
      + (v.c ? '<p class="v-ctx">' + esc(v.c) + "</p>" : "") + '<h2 class="v-tekst" id="vt">' + esc(v.v) + "</h2>";
  }
  /* toont de invulvorm; st = de staat van deze vraag; uit = alleen kijken (nakijken) */
  function vraagBody(v, st, wijzig) {
    var w = document.createElement("div"); w.className = "v-body";
    if (v.t === "mc" || v.t === "mm") {
      var meer = v.t === "mm";
      if (!st.ord) st.ord = shuffle(range(v.o.length));
      if (meer && !st.a) st.a = [];
      w.innerHTML = (meer ? '<p class="kies">Kies ' + v.m.length + " antwoorden. Een fout antwoord kost een punt.</p>" : "") + '<div class="opties" role="' + (meer ? "group" : "radiogroup") + '" aria-labelledby="vt"></div>';
      var box = w.querySelector(".opties");
      st.ord.forEach(function (oi) {
        var on = meer ? st.a.indexOf(oi) > -1 : st.a === oi;
        var b = el('<button type="button" class="optie' + (on ? " on" : "") + '" role="' + (meer ? "checkbox" : "radio") + '" aria-checked="' + on + '"><span class="bol" aria-hidden="true"></span><span>' + esc(v.o[oi]) + "</span></button>");
        b.addEventListener("click", function () {
          if (meer) { var k = st.a.indexOf(oi); if (k > -1) st.a.splice(k, 1); else st.a.push(oi); }
          else st.a = oi;
          box.querySelectorAll(".optie").forEach(function (x, j) { var o2 = st.ord[j], aan = meer ? st.a.indexOf(o2) > -1 : st.a === o2; x.classList.toggle("on", aan); x.setAttribute("aria-checked", aan); });
          wijzig();
        });
        box.appendChild(b);
      });
    } else if (v.t === "gf") {
      if (!st.a) st.a = v.s.map(function () { return null; });
      w.innerHTML = '<div class="gf"></div>';
      var g = w.querySelector(".gf");
      v.s.forEach(function (s, i) {
        var r = el('<div class="gf-rij"><p id="gf' + i + '">' + esc(s[0]) + '</p><div class="gf-k" role="radiogroup" aria-labelledby="gf' + i + '"></div></div>');
        [["Goed", true], ["Fout", false]].forEach(function (k) {
          var on = st.a[i] === k[1];
          var b = el('<button type="button" role="radio" aria-checked="' + on + '" class="' + (on ? "on" : "") + '">' + k[0] + "</button>");
          b.addEventListener("click", function () { st.a[i] = k[1]; r.querySelectorAll("button").forEach(function (x, j) { var aan = (j === 0) === k[1]; x.classList.toggle("on", aan); x.setAttribute("aria-checked", aan); }); wijzig(); });
          r.querySelector(".gf-k").appendChild(b);
        });
        g.appendChild(r);
      });
    } else if (v.t === "sort") {
      if (!st.ord) st.ord = shuffle(range(v.items.length));
      if (!st.a) st.a = {};
      var kaart = st.ord.map(function (i) { return v.items[i][0]; });
      w.innerHTML = '<div class="sort' + (v.vorm === "schema" ? " schema" : "") + ' n' + v.cats.length + '">' + v.cats.map(function (c, i) {
        return '<div class="vak" data-zone="c' + i + '" tabindex="0" role="group" aria-label="Vak: ' + esc(c) + '"><div class="vak-kop">' + esc(c) + '</div><div class="bak"></div></div>';
      }).join("") + "</div>" + poolHtml();
      sleep(w, {kaart: kaart, zones: [], plek: st.a, wijzig: wijzig});
    } else if (v.t === "rij") {
      if (!st.ord) st.ord = shuffle(range(v.kaart.length));
      if (!st.a) st.a = {};
      var kaart2 = st.ord.map(function (i) { return v.kaart[i]; }), n = 0;
      w.innerHTML = '<div class="rijtje">' + v.regels.map(function (r) {
        if (r.k) return '<div class="r-regel kopje"><span class="r-op"></span><span class="r-l">' + esc(r.k) + '</span><span class="r-na"></span></div>';
        if (r.l) return '<div class="r-regel vast' + (r.vet ? " vet" : "") + '"><span class="r-op">' + (r.vet ? "=" : "") + '</span><span class="r-l">' + esc(r.l) + '</span><span class="r-na"></span></div>';
        var id = "s" + (n++);
        return '<div class="r-regel' + (r.vet ? " vet" : "") + (r["in"] ? " in" : "") + '"><span class="r-op">' + (r.vet ? "=" : "") + '</span><div class="slot" data-zone="' + id + '" tabindex="0" role="group" aria-label="Plek ' + n + '"><div class="bak"></div></div><span class="r-na">' + esc(r.na || "") + "</span></div>";
      }).join("") + "</div>" + poolHtml();
      sleep(w, {kaart: kaart2, zones: [], plek: st.a, wijzig: wijzig});
    } else if (v.t === "open") {
      w.innerHTML = '<label class="open-l" for="open">Jouw antwoord</label><textarea id="open" rows="5" placeholder="Schrijf hier je antwoord in hele zinnen."></textarea><p class="klein">De AI kijkt je antwoord na als je de toets inlevert.</p>';
      var ta = w.querySelector("textarea"); ta.value = st.a || "";
      ta.addEventListener("input", function () { st.a = ta.value; wijzig(); });
    }
    return w;
  }
  function beantwoord(v, st) {
    if (!st || st.a == null) return false;
    if (v.t === "mc") return st.a != null;
    if (v.t === "mm") return st.a.length > 0;
    if (v.t === "gf") return st.a.every(function (x) { return x != null; });
    if (v.t === "sort") return Object.keys(st.a).length === v.items.length;
    if (v.t === "rij") return Object.keys(st.a).length === rijSlots(v).length;
    if (v.t === "open") return String(st.a).trim().length > 2;
    return false;
  }
  /* score van een vraag (open vragen: apart) */
  function score(v, st) {
    var p = maxPt(v), a = st && st.a;
    if (v.t === "mc") return a === v.j ? 1 : 0;
    if (v.t === "mm") { if (!a) return 0; var g = 0; a.forEach(function (x) { g += v.m.indexOf(x) > -1 ? 1 : -1; }); return Math.max(0, Math.min(p, g)); }
    if (v.t === "gf") return v.s.reduce(function (s, x, i) { return s + (a && a[i] === x[1] ? 1 : 0); }, 0);
    if (v.t === "sort") { var goed = sortGoed(v, st); return halve(p * goed.filter(Boolean).length / v.items.length); }
    if (v.t === "rij") { var gr = rijGoed(v, st); return halve(p * gr.filter(Boolean).length / gr.length); }
    return 0;
  }
  function sortGoed(v, st) { if (!st || !st.ord || !st.a) return v.items.map(function () { return false; }); return v.items.map(function (it, i) { var k = st.ord.indexOf(i); return st.a[k] === "c" + it[1]; }); }
  function rijSlots(v) { return v.regels.filter(function (r) { return r.s; }); }
  function rijGoed(v, st) {
    var slots = rijSlots(v);
    if (!st || !st.ord || !st.a) return slots.map(function () { return false; });
    return slots.map(function (r, n) {
      var k = null; for (var x in (st.a || {})) if (st.a[x] === "s" + n) k = +x;
      return k != null && r.s.indexOf(v.kaart[st.ord[k]]) > -1;
    });
  }

  /* ---------- startscherm ---------- */
  function start() {
    document.title = "Oefentoetsen 6.1 tot en met 6.3 · Economie jaar 4 mavo";
    var r = load(), open = cOpen(), bz = bezigAlle(), b = bz.A || bz.B;
    function kaart(k) {
      var V = D[k], res = r[k], n = k === "C" ? null : V.vragen.length, pts = k === "C" ? 0 : V.vragen.reduce(function (s, v) { return s + maxPt(v); }, 0);
      var dicht = k === "C" && !open;
      var stand = res ? (k === "C" ? "Beste score: " + Math.round(res.best) + "%" : "Beste cijfer: " + cijferTxt(res.best)) : "Nog niet gemaakt";
      var cb = null; if (k === "C") { try { cb = JSON.parse(localStorage.getItem(CBEZIG)); } catch (e) {} }
      var loopt = k === "C" ? cb && cb.i > 0 && cb.i < 20 : !!bz[k], cKlaar = k === "C" && cb && cb.i >= 20;
      if (loopt) stand = (k === "C" ? "Bezig: stap " + (cb.i + 1) + " van 20" : "Bezig: vraag " + Math.min(bz[k].i + 1, V.vragen.length) + " van " + V.vragen.length) + (res ? " · " + stand.toLowerCase() : "");
      var knoppen = dicht ? "" : '<div class="v-knop">' + (cKlaar ? '<button type="button" class="btn" data-nieuw="C">Opnieuw beginnen <span aria-hidden="true">→</span></button><a class="link" href="#C">Laatste uitslag bekijken</a>'
        : '<a class="btn" href="#' + k + '">' + (loopt ? "Ga verder" : "Start " + esc(V.naam.replace("Versie", "versie"))) + ' <span aria-hidden="true">→</span></a>')
        + (loopt ? '<button type="button" class="link" data-nieuw="' + k + '">Opnieuw beginnen</button>' : "")
        + (k !== "C" && uitslagen()[k] ? '<a class="link" href="#uitslag-' + k + '">Laatste uitslag bekijken</a>' : "") + "</div>";
      return '<article class="versie v' + k + (dicht ? " dicht" : "") + '">'
        + '<div class="v-ster">' + sterren(V.ster) + '<span class="sr">' + V.ster + (V.ster === 1 ? " ster" : " sterren") + "</span></div>"
        + '<div class="v-tx"><div class="eyebrow">' + esc(V.naam) + "</div><h3>" + esc(V.kort) + "</h3><p>" + esc(V.intro) + "</p>"
        + '<p class="meta">' + (n ? n + " vragen · " + ptTxt(pts) + " punten · " : "Stap voor stap · ") + "± " + V.min + " minuten</p>"
        + (dicht ? '<p class="slot-tx"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z"/></svg> Gaat open als je een 7 of hoger haalt voor versie A of B.</p>' : '<p class="stand">' + esc(stand) + "</p>")
        + "</div>"
        + knoppen + "</article>";
    }
    app.innerHTML = ''
      + '<header class="hero"><picture><source media="(max-width:600px)" srcset="../img/foto/j4h6/belasting-s.webp"><img src="../img/foto/j4h6/belasting.webp" alt="" width="1200" height="675"></picture>'
      + '<div class="in"><a class="terug" href="' + SE + '"><span aria-hidden="true">←</span> Terug naar het SE</a>'
      + '<div class="eyebrow">Economie · jaar 4 mavo · SE hoofdstuk 5, 6 en 7</div>'
      + "<h1>Oefentoetsen <em>6.1 tot en met 6.3</em></h1>"
      + "<p>Kies versie A of versie B. Haal je een 7 of hoger? Dan gaat versie C open. Daarin oefen je het rekenen.</p></div>"
      + '<span class="ai-l">AI-illustratie</span></header>'
      + '<div class="letop" role="note"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 13.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 6a1.2 1.2 0 0 0-1.2 1.2l.4 6a.8.8 0 0 0 1.6 0l.4-6A1.2 1.2 0 0 0 12 6Z"/></svg>'
      + "<div><b>Let op: dit is maar een klein deel van het SE.</b> Deze oefentoetsen gaan alleen over <b>paragraaf 6.1, 6.2 en 6.3</b>. Hoofdstuk 5, paragraaf 6.4 en hoofdstuk 7 zitten er niet in. Die oefen je in het Oefenlab van het SE.</div></div>"

      + '<section class="keuze"><div class="eyebrow">Kies je versie</div><h2>A, B of C?</h2><p class="muted">A en B gaan over dezelfde stof. Versie B gaat er dieper op in. Kies er één, of maak ze allebei.</p>'
      + '<div class="versies">' + kaart("A") + kaart("B") + kaart("C") + "</div>"
      + '<p class="papier">Liever op papier? Druk <a href="?print=A" target="_blank" rel="noopener">versie A</a> of <a href="?print=B" target="_blank" rel="noopener">versie B</a> af.' + (DOCENT ? ' Nakijkbladen: <a href="?print=A&amp;nakijk=1" target="_blank" rel="noopener">A</a> · <a href="?print=B&amp;nakijk=1" target="_blank" rel="noopener">B</a>.' : "") + "</p>"
      + "</section>";
    app.querySelectorAll("[data-nieuw]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-nieuw");
        if (k === "C") { C = null; try { localStorage.removeItem(CBEZIG); } catch (e) {} }
        else { bezigWeg(k); if (T && T.v === k) T = null; }
        location.hash = "#" + k;
      };
    });
    naarBoven();
  }

  /* ---------- toets A of B ---------- */
  var T = null, klok = null;
  function toets(k) {
    var V = D[k], b = bezigLees(k);
    if (T && T.R) T = null;
    if (!T || T.v !== k) T = b && b.v === k ? b : {v: k, i: 0, st: V.vragen.map(function () { return {}; }), t0: Date.now()};
    /* een pauze van meer dan 5 minuten (gestopt, app dicht) telt niet mee in de tijd */
    if (T.last && Date.now() - T.last > 300000) T.t0 += Date.now() - T.last;
    document.title = V.naam + " · oefentoets 6.1 tot en met 6.3";
    bezig(T);
    if (T.i >= V.vragen.length) return overzicht();
    var v = V.vragen[T.i], st = T.st[T.i];
    app.innerHTML = balk(V, T.i) + '<main class="vraag" id="vraag" tabindex="-1">' + vraagHtml(v, T.i + 1) + "</main>"
      + '<nav class="v-nav" aria-label="Vorige en volgende vraag">'
      + '<button type="button" class="btn ghost" id="vorige"' + (T.i ? "" : " disabled") + '><span aria-hidden="true">←</span> Vorige</button>'
      + '<button type="button" class="btn" id="volgende">' + (T.i === V.vragen.length - 1 ? "Naar inleveren" : "Volgende") + ' <span aria-hidden="true">→</span></button></nav>';
    var main = app.querySelector("#vraag");
    main.appendChild(vraagBody(v, st, function () { bezig(T); stip(); }));
    app.querySelector("#vorige").onclick = function () { T.i--; bezig(T); toets(k); naarBoven(); };
    app.querySelector("#volgende").onclick = function () { T.i++; bezig(T); toets(k); naarBoven(); };
    app.querySelectorAll("[data-ga]").forEach(function (x) { x.onclick = function () { T.i = +x.getAttribute("data-ga"); bezig(T); toets(k); }; });
    stip(); tik();
    main.focus({preventScroll: true});
  }
  function balk(V, i) {
    var n = V.vragen.length;
    return '<div class="balk"><a class="stop" href="#">Stoppen</a><div class="b-mid"><span class="b-naam">' + esc(V.naam) + " " + sterren(V.ster) + '</span><span class="b-tel">' + (i < n ? "Vraag " + (i + 1) + " van " + n : "Inleveren") + '</span></div><span class="klok" aria-label="Tijd">0:00</span></div>'
      + '<div class="voortgang" aria-hidden="true"><i style="transform:scaleX(' + Math.min(1, (i + (i < n ? 0 : 1)) / n).toFixed(3) + ')"></i></div>'
      + '<div class="stippen" role="navigation" aria-label="Naar een vraag">' + V.vragen.map(function (v, j) { return '<button type="button" data-ga="' + j + '" class="' + (j === i ? "nu " : "") + '" aria-label="Vraag ' + (j + 1) + '">' + (j + 1) + "</button>"; }).join("") + "</div>";
  }
  function stip() {
    var V = D[T.v];
    app.querySelectorAll(".stippen button").forEach(function (b, j) { b.classList.toggle("af", beantwoord(V.vragen[j], T.st[j])); });
  }
  function tik() {
    clearInterval(klok);
    var f = function () { var s = Math.floor((Date.now() - T.t0) / 1000), e = app.querySelector(".klok"); if (!e) return clearInterval(klok); e.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); };
    f(); klok = setInterval(f, 1000);
  }
  function overzicht() {
    var V = D[T.v], n = V.vragen.length, af = V.vragen.filter(function (v, j) { return beantwoord(v, T.st[j]); }).length;
    app.innerHTML = balk(V, n) + '<main class="vraag inl" id="vraag" tabindex="-1"><div class="eyebrow">Bijna klaar</div><h2 class="v-tekst">Inleveren</h2>'
      + "<p>Je hebt <b>" + af + " van de " + n + "</b> vragen beantwoord." + (af < n ? " Tik op een grijs nummer hierboven om een vraag nog te maken." : " Kijk ze nog één keer na, of lever meteen in.") + "</p>"
      + '<p class="klein">Na het inleveren kijkt de site alles na. De AI kijkt je uitleg bij de open vragen na. Dat duurt soms even.</p>'
      + '<div class="v-nav"><button type="button" class="btn ghost" id="vorige"><span aria-hidden="true">←</span> Terug naar vraag ' + n + '</button><button type="button" class="btn" id="inl">Inleveren en nakijken <span aria-hidden="true">→</span></button></div></main>';
    app.querySelector("#vorige").onclick = function () { T.i = n - 1; toets(T.v); };
    app.querySelector("#inl").onclick = nakijken;
    app.querySelectorAll("[data-ga]").forEach(function (x) { x.onclick = function () { T.i = +x.getAttribute("data-ga"); bezig(T); toets(T.v); }; });
    stip(); tik(); app.querySelector("#vraag").focus({preventScroll: true});
  }

  /* ---------- nakijken ---------- */
  function nakijken() {
    clearInterval(klok);
    var V = D[T.v], tijd = Math.round((Date.now() - T.t0) / 60000);
    var R = {v: T.v, tijd: tijd, rij: V.vragen.map(function (v, j) { return {got: v.t === "open" ? null : score(v, T.st[j]), max: maxPt(v)}; })};
    app.innerHTML = '<main class="vraag laden" aria-live="polite"><div class="spin" aria-hidden="true"></div><h2 class="v-tekst">Even nakijken…</h2><p>De AI leest je uitleg bij de open vragen. Dat duurt meestal minder dan een minuut.</p></main>';
    naarBoven();
    var opens = V.vragen.map(function (v, j) { return v.t === "open" ? j : -1; }).filter(function (j) { return j > -1; });
    Promise.all(opens.map(function (j) {
      var v = V.vragen[j], ans = String(T.st[j].a || "").trim();
      if (ans.length < 3) return Promise.resolve({j: j, f: {status: "leeg"}});
      if (!window.GV_NK || !GV_NK.enabled) return Promise.resolve({j: j, f: {status: "fout", melding: "De AI is nu niet bereikbaar."}});
      return GV_NK.check({h: [], vak: "economie", vraag: (v.c ? v.c + " " : "") + v.v, punten: v.punten.map(function (t) { return {t: t, p: 1}; }),
        bron: "ANTWOORDMODEL VAN DE DOCENT:\n" + v.model + "\nLET OP: alleen paragraaf " + v.par + " van hoofdstuk 6 (Pincode 4 vmbo-gt). Andere goede formuleringen tellen ook.", antwoord: ans.slice(0, 2000)})
        .then(function (f) { return {j: j, f: f}; });
    })).then(function (res) {
      res.forEach(function (x) {
        var r = R.rij[x.j];
        r.f = x.f;
        if (x.f.status === "ok") r.got = Math.max(0, Math.min(r.max, Number(x.f.punten) || 0));
        else if (x.f.status === "leeg") r.got = 0;
        else { r.zelf = true; r.vink = []; r.got = 0; }
      });
      T.R = R; bezigWeg(R.v);
      bewaar(R); bewaarUitslag();
      try { history.replaceState(null, "", "#uitslag-" + R.v); } catch (e) {}
      uitslag();
    });
  }
  /* de laatste uitslag per versie, zodat herladen (Safari op de iPad doet dat vaak) hem niet weggooit */
  function bewaarUitslag() { var u = uitslagen(); u[T.v] = {R: T.R, st: T.st}; try { localStorage.setItem(UITSLAG, JSON.stringify(u)); } catch (e) {} }
  function totaal(R) { var g = 0, m = 0; R.rij.forEach(function (r) { g += r.got || 0; m += r.max; }); return {g: g, m: m, c: Math.round((1 + 9 * g / m) * 10) / 10}; }
  function bewaar(R) {
    var t = totaal(R), r = load(), o = r[R.v] || {best: 0, keer: 0};
    o.keer = (o.keer || 0) + (R.telde ? 0 : 1); R.telde = true;
    o.laatst = t.c; o.best = Math.max(o.best || 0, t.c); o.datum = new Date().toISOString().slice(0, 10);
    r[R.v] = o; save(r);
  }
  function uitslag() {
    var R = T.R, V = D[R.v], t = totaal(R), open = cOpen();
    var per = {};
    V.vragen.forEach(function (v, j) { var p = per[v.par] || (per[v.par] = {g: 0, m: 0}); p.g += R.rij[j].got || 0; p.m += R.rij[j].max; });
    var zelf = R.rij.some(function (r) { return r.zelf; });
    app.innerHTML = '<main class="uitslag">'
      + '<div class="u-top"><div class="u-cijfer' + (t.c >= 7 ? " ok" : t.c >= 5.5 ? " mid" : "") + '"><span>Cijfer</span><b>' + cijferTxt(t.c) + "</b></div>"
      + '<div><div class="eyebrow">' + esc(V.naam) + " · " + esc(V.kort) + "</div><h1>" + (t.c >= 7 ? "Goed gedaan!" : t.c >= 5.5 ? "Voldoende. Net geen 7." : "Nog even oefenen.") + "</h1>"
      + "<p>Je hebt <b>" + ptTxt(t.g) + " van de " + t.m + "</b> punten. Je deed er " + (R.tijd <= 1 ? "1 minuut" : R.tijd + " minuten") + " over.</p></div></div>"
      + (zelf ? '<div class="letop zelf" role="note"><div><b>De AI kon niet alles nakijken.</b> Kijk je open vragen zelf na: vink hieronder aan welke punten in jouw antwoord staan. Je cijfer verandert dan mee.</div></div>' : "")
      + (t.c >= 7 ? '<div class="open-c"><div><b>Versie C is open.</b> Daarin oefen je het rekenen: het belastbaar inkomen, de emmer met de schijven, box 3 en de i/a-ratio.</div><a class="btn" href="#C">Naar versie C <span aria-hidden="true">→</span></a></div>'
        : (open ? "" : '<div class="open-c dicht"><div><b>Versie C is nog dicht.</b> Haal een 7 of hoger voor versie A of B. Kijk hieronder wat je nog fout had en probeer het opnieuw.</div></div>'))
      + '<section class="per"><h2>Per paragraaf</h2>' + Object.keys(per).sort().map(function (k) {
        var p = per[k], f = p.m ? p.g / p.m : 0;
        return '<div class="per-r"><span>' + k + '</span><div class="per-b" aria-hidden="true"><i style="transform:scaleX(' + f.toFixed(3) + ')"></i></div><b>' + Math.round(f * 100) + "%</b></div>";
      }).join("") + '<p class="klein">Lager dan 70%? Oefen die paragraaf in het <a href="' + SE + '">Oefenlab van het SE</a>.</p></section>'
      + '<section class="terugblik"><h2>Kijk je toets na</h2><ol class="tb">' + V.vragen.map(function (v, j) { return '<li class="tb-v" id="tb' + j + '">' + terugblik(v, T.st[j], R.rij[j], j) + "</li>"; }).join("") + "</ol></section>"
      + '<div class="v-nav eind"><a class="btn ghost" href="#">Terug naar de keuze</a><button type="button" class="btn" id="opnieuw">' + esc(V.naam) + " opnieuw maken</button></div></main>";
    app.querySelector("#opnieuw").onclick = function () { T = null; bezigWeg(R.v); location.hash = "#" + R.v; toets(R.v); };
    app.querySelectorAll("[data-vink]").forEach(function (c) {
      c.onchange = function () {
        var j = +c.getAttribute("data-vink"), r = R.rij[j];
        r.vink = Array.prototype.map.call(app.querySelectorAll('[data-vink="' + j + '"]'), function (x) { return x.checked; });
        r.got = r.vink.filter(Boolean).length;
        R.telde = true; bewaar(R); bewaarUitslag();
        var y = window.scrollY; uitslag(); window.scrollTo(0, y);
      };
    });
    naarBoven();
  }
  function status(r) { return r.got >= r.max ? "goed" : r.got > 0 ? "half" : "fout"; }
  function terugblik(v, st, r, j) {
    var s = status(r), kop = '<div class="tb-kop ' + s + '"><span class="tb-i" aria-hidden="true">' + (s === "goed" ? "✓" : s === "half" ? "½" : "✗") + '</span><span>Vraag ' + (j + 1) + " · " + esc(v.par) + '</span><b>' + ptTxt(r.got) + "/" + r.max + " p</b></div>";
    var h = (v.c ? '<p class="tb-ctx">' + esc(v.c) + "</p>" : "") + '<p class="tb-v-t">' + esc(v.v) + "</p>", a = st && st.a;
    if (v.t === "mc") {
      h += '<p class="jouw">Jouw antwoord: ' + (a == null ? "<i>niet ingevuld</i>" : esc(v.o[a])) + "</p>" + (a === v.j ? "" : '<p class="juist">Juiste antwoord: ' + esc(v.o[v.j]) + "</p>");
    } else if (v.t === "mm") {
      h += '<p class="jouw">Jouw antwoorden: ' + (a && a.length ? a.map(function (x) { return esc(v.o[x]); }).join(" · ") : "<i>niet ingevuld</i>") + "</p>";
      if (r.got < r.max) h += '<p class="juist">Juiste antwoorden: ' + v.m.map(function (x) { return esc(v.o[x]); }).join(" · ") + "</p>";
    } else if (v.t === "gf") {
      h += '<ul class="tb-l">' + v.s.map(function (x, i) { var ok = a && a[i] === x[1]; return '<li class="' + (ok ? "ok" : "nok") + '"><span aria-hidden="true">' + (ok ? "✓" : "✗") + "</span> " + esc(x[0]) + '<br><span class="tb-ja">Juiste antwoord: <b>' + (x[1] ? "Goed" : "Fout") + "</b>" + (ok ? "" : " · jij: " + (a && a[i] != null ? (a[i] ? "Goed" : "Fout") : "niets gekozen")) + "</span></li>"; }).join("") + "</ul>";
    } else if (v.t === "sort") {
      var goed = sortGoed(v, st);
      h += '<ul class="tb-l">' + v.items.map(function (it, i) { return '<li class="' + (goed[i] ? "ok" : "nok") + '"><span aria-hidden="true">' + (goed[i] ? "✓" : "✗") + "</span> " + esc(it[0]) + " → <b>" + esc(v.cats[it[1]]) + "</b></li>"; }).join("") + "</ul>";
    } else if (v.t === "rij") {
      var gr = rijGoed(v, st), n = 0;
      h += '<div class="tb-rij">' + v.regels.map(function (rg) {
        if (rg.k) return '<div class="vast">' + esc(rg.k) + "</div>";
        if (rg.l) return '<div class="vast">' + (rg.vet ? "= " : "") + esc(rg.l) + "</div>";
        var ok = gr[n++];
        return '<div class="' + (ok ? "ok" : "nok") + '"><span aria-hidden="true">' + (ok ? "✓" : "✗") + "</span> " + (rg.vet ? "= " : "") + esc(rg.s.join(" of ")) + " " + esc(rg.na || "") + "</div>";
      }).join("") + "</div>";
    } else if (v.t === "open") {
      h += '<p class="jouw">Jouw antwoord: ' + (a && String(a).trim() ? esc(a) : "<i>niet ingevuld</i>") + "</p>";
      if (r.f && r.f.status === "ok" && window.GV_NK) h += GV_NK.render(r.f);
      if (r.zelf) h += '<fieldset class="vink"><legend>Kijk zelf na: welke punten staan in jouw antwoord?</legend>' + v.punten.map(function (p, i) { return '<label><input type="checkbox" data-vink="' + j + '"' + (r.vink && r.vink[i] ? " checked" : "") + "> " + esc(p) + "</label>"; }).join("") + "</fieldset>";
      h += '<p class="juist">Modelantwoord: ' + esc(v.model) + "</p>";
    }
    return kop + h + (v.u ? '<p class="uitleg"><b>Uitleg:</b> ' + esc(v.u) + "</p>" : "");
  }

  /* ---------- versie C: rekenen, stap voor stap ---------- */
  var C = null;
  function cStappen() {
    var c = D.C, F = c.fatima, S = [];
    c.mc.forEach(function (v, i) { S.push({id: "mc" + i, deel: "Herhaling", titel: "Meerkeuzevraag " + (i + 1) + " van 10", max: 1, mc: v}); });
    S.push({id: "schema1", deel: "Belastbaar inkomen", titel: "Wat komt waar in het schema?", max: 3, f: stapSchema1});
    S.push({id: "schema2", deel: "Belastbaar inkomen", titel: "Reken het belastbaar inkomen uit", max: 9, f: stapSchema2});
    S.push({id: "emmer1", deel: "De schijven", titel: "De emmer van Fatima", max: 8, f: function (h, s) { stapEmmer(h, s, "Fatima", F.box1, "Het belastbaar inkomen van Fatima heb je net uitgerekend: € 56.196."); }});
    S.push({id: "emmer2", deel: "De schijven", titel: "De emmer van Jesse", max: 8, f: function (h, s) { stapEmmer(h, s, "Jesse", c.jesse, "Jesse is ingenieur. Zijn belastbaar inkomen is € 94.350."); }});
    S.push({id: "box3a", deel: "Box 3", titel: "Hoe reken je box 3 uit?", max: 2, f: stapBox3a});
    S.push({id: "box3b", deel: "Box 3", titel: "Wat hoort in box 3?", max: 2, f: stapBox3b});
    S.push({id: "box3c", deel: "Box 3", titel: "Reken box 3 uit", max: 4, f: stapBox3c});
    S.push({id: "hk1", deel: "Te betalen belasting", titel: "Welke heffingskortingen krijgt Fatima?", max: 3, f: stapHk1});
    S.push({id: "hk2", deel: "Te betalen belasting", titel: "Hoeveel moet Fatima betalen?", max: 4, f: stapHk2});
    S.push({id: "ia", deel: "De i/a-ratio", titel: "De i/a-ratio van Zuidmeer", max: 3, f: stapIa});
    return S;
  }
  function cScherm() {
    if (!cOpen()) {
      app.innerHTML = '<main class="vraag"><div class="eyebrow">Versie C · Rekenen</div><h2 class="v-tekst">Versie C is nog dicht</h2><p>Haal eerst een 7 of hoger voor versie A of versie B. Dan gaat versie C vanzelf open op dit apparaat.</p><div class="v-nav"><a class="btn" href="#">Kies versie A of B</a></div></main>';
      return;
    }
    document.title = "Versie C · rekenen 6.1 tot en met 6.3";
    var S = cStappen();
    if (!C) { try { C = JSON.parse(localStorage.getItem(CBEZIG)); } catch (e) { C = null; } }
    if (!C) C = {i: 0, sc: {}, st: {}};
    cBewaar();
    if (C.i >= S.length) return cEind(S);
    var s = S[C.i], stt = C.st[s.id] || (C.st[s.id] = {}), klaar = C.sc[s.id] != null;
    app.innerHTML = '<div class="balk"><a class="stop" href="#">Stoppen</a><div class="b-mid"><span class="b-naam">Versie C ' + sterren(3) + '</span><span class="b-tel">' + esc(s.deel) + " · stap " + (C.i + 1) + " van " + S.length + '</span></div><span class="klok c-pt">' + ptTxt(cPunten(S).g) + " p</span></div>"
      + '<div class="voortgang" aria-hidden="true"><i style="transform:scaleX(' + (C.i / S.length).toFixed(3) + ')"></i></div>'
      + '<main class="vraag c" id="vraag" tabindex="-1"><div class="v-kop"><span class="par">' + esc(s.mc ? s.mc.par : s.deel) + '</span><span class="pt">' + s.max + (s.max === 1 ? " punt" : " punten") + '</span></div><h2 class="v-tekst" id="vt">' + esc(s.mc ? s.mc.v : s.titel) + '</h2><div id="stap"></div><div class="fb" id="fb" aria-live="polite"></div></main>'
      + '<nav class="v-nav"><button type="button" class="btn ghost" id="vorige"' + (C.i ? "" : " disabled") + '><span aria-hidden="true">←</span> Vorige</button><button type="button" class="btn" id="check">' + (klaar ? "Volgende" : "Controleer") + ' <span aria-hidden="true">→</span></button></nav>';
    var host = app.querySelector("#stap"), knop = app.querySelector("#check");
    var ctx = {st: stt, klaar: klaar, fb: app.querySelector("#fb"), knop: knop, check: null};
    if (s.mc) stapMc(host, ctx, s.mc); else s.f(host, ctx);
    if (klaar && ctx.toon) ctx.toon();
    /* wat de leerling typt of sleept, meteen bewaren: ook na Vorige, Stoppen of herladen staat het er nog */
    host.addEventListener("input", function (e) { if (e.target.id && e.target.id.indexOf("f-") === 0 && C.sc[s.id] == null) { stt[e.target.id.slice(2)] = e.target.value; cBewaar(); } });
    host.addEventListener("click", function () { setTimeout(cBewaar, 0); });
    host.addEventListener("pointerup", function () { setTimeout(cBewaar, 0); });
    knop.onclick = function () {
      if (C.sc[s.id] != null) { C.i++; cBewaar(); cScherm(); naarBoven(); return; }
      var r = ctx.check();
      if (r == null) return;
      C.sc[s.id] = Math.min(s.max, r);
      cBewaar();
      knop.innerHTML = 'Volgende <span aria-hidden="true">→</span>';
      app.querySelector(".c-pt").textContent = ptTxt(cPunten(S).g) + " p";
    };
    app.querySelector("#vorige").onclick = function () { C.i--; cBewaar(); cScherm(); naarBoven(); };
    app.querySelector("#vraag").focus({preventScroll: true});
  }
  function cPunten(S) { var g = 0, m = 0; S.forEach(function (s) { m += s.max; g += C.sc[s.id] || 0; }); return {g: g, m: m}; }
  function cEind(S) {
    var p = cPunten(S), pct = Math.round(100 * p.g / p.m), r = load(), o = r.C || {best: 0};
    if (!C.opgeslagen) { o.best = Math.max(o.best || 0, pct); o.laatst = pct; o.datum = new Date().toISOString().slice(0, 10); r.C = o; save(r); C.opgeslagen = true; cBewaar(); }
    var delen = {};
    S.forEach(function (s) { var d = delen[s.deel] || (delen[s.deel] = {g: 0, m: 0}); d.g += C.sc[s.id] || 0; d.m += s.max; });
    app.innerHTML = '<main class="uitslag"><div class="u-top"><div class="u-cijfer' + (pct >= 70 ? " ok" : pct >= 55 ? " mid" : "") + '"><span>Score</span><b>' + pct + '%</b></div><div><div class="eyebrow">Versie C · Rekenen</div><h1>' + (pct >= 70 ? "Je kunt het rekenen!" : "Oefen nog wat sommen.") + "</h1><p>Je hebt <b>" + ptTxt(p.g) + " van de " + p.m + "</b> punten.</p></div></div>"
      + '<section class="per"><h2>Per onderdeel</h2>' + Object.keys(delen).map(function (k) { var d = delen[k], f = d.g / d.m; return '<div class="per-r"><span>' + esc(k) + '</span><div class="per-b" aria-hidden="true"><i style="transform:scaleX(' + f.toFixed(3) + ')"></i></div><b>' + Math.round(f * 100) + "%</b></div>"; }).join("")
      + '<p class="klein">Meer sommen nodig? In het <a href="' + SE + '">Oefenlab van het SE</a> staat bij hoofdstuk 6 een rekentrainer met steeds nieuwe getallen.</p></section>'
      + '<div class="v-nav eind"><a class="btn ghost" href="#">Terug naar de keuze</a><button type="button" class="btn" id="opnieuw">Versie C opnieuw</button></div></main>';
    app.querySelector("#opnieuw").onclick = function () { C = null; try { localStorage.removeItem(CBEZIG); } catch (e) {} cScherm(); naarBoven(); };
    naarBoven();
  }
  function fbZet(ctx, soort, html) { ctx.fb.className = "fb " + soort; ctx.fb.innerHTML = html; }
  function uitwHtml(regels) { return '<div class="uitw"><b>Zo reken je het uit</b><ul>' + regels.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul></div>"; }

  function stapMc(host, ctx, v) {
    var st = ctx.st, b = vraagBody(v, st, function () {});
    host.appendChild(b);
    ctx.toon = function () {
      host.querySelectorAll(".optie").forEach(function (x, j) { var oi = st.ord[j]; x.disabled = true; if (oi === v.j) x.classList.add("goed"); else if (oi === st.a) x.classList.add("fout"); });
      var ok = st.a === v.j;
      fbZet(ctx, ok ? "ok" : "nok", (ok ? "<b>Goed!</b> " : "<b>Niet goed.</b> Juiste antwoord: " + esc(v.o[v.j]) + ". ") + esc(v.u));
    };
    ctx.check = function () {
      if (st.a == null) { fbZet(ctx, "info", "Kies eerst een antwoord."); return null; }
      ctx.toon(); return st.a === v.j ? 1 : 0;
    };
  }
  /* invulvak voor een getal; na het nakijken groen, oranje of rood met het juiste antwoord */
  function veld(id, label, d, voor, na) {
    return '<div class="veld" data-veld="' + id + '"><label for="f-' + id + '">' + label + '</label><div class="in-w">' + (voor === "" ? "" : '<span class="pre">' + (voor || "€") + "</span>") + '<input id="f-' + id + '" inputmode="decimal" autocomplete="off" spellcheck="false">' + (na ? '<span class="post">' + na + "</span>" : "") + '</div><span class="mk" aria-live="polite"></span></div>';
  }
  /* kijkt één veld na. goed = juiste waarde; d = decimalen; eigen = waarde uit de eigen eerdere antwoorden (doorrekenen); ruw = niet afgerond */
  /* opts: leeg0 = een leeg vak telt als 0; ook = andere waarden die ook helemaal goed zijn */
  function keur(host, st, id, goed, d, eigen, ruw, afrTip, opts) {
    opts = opts || {};
    var w = host.querySelector('[data-veld="' + id + '"]'), inp = w.querySelector("input"), x = getal(inp.value, d), mk = w.querySelector(".mk");
    st[id] = inp.value;
    if (x === null && opts.leeg0) x = 0;
    var tekst = x !== null && isNaN(x);
    if (tekst) x = null;
    var eps = 0.000001, pt = 0, soort = "fout", tx = "";
    var same = function (a, b) { return a != null && b != null && Math.abs(a - b) < eps; };
    if (same(x, goed) || (opts.ook || []).some(function (o) { return same(x, o); })) { pt = 1; soort = "goed"; tx = opts.okTx || "Goed"; }
    else if (eigen != null && same(x, eigen)) { pt = 1; soort = "goed"; tx = "Goed doorgerekend met je eigen getallen"; }
    else if (x != null && ruw != null && same(x, ruw)) { pt = 0.5; soort = "bijna"; tx = afrTip || "Bijna: rond nog af"; }
    else if (x != null && !d && opts.afr && Math.abs(x - goed) <= 1) { pt = 0.5; soort = "bijna"; tx = afrTip || "Bijna: let op de afronding"; }
    else if (x != null && d && Math.abs(x - goed) <= 0.015) { pt = 0.5; soort = "bijna"; tx = afrTip || "Bijna: rond af op " + d + " decimalen"; }
    else { tx = tekst ? "Typ alleen het getal" : x == null ? "Niet ingevuld" : "Niet goed"; }
    w.className = "veld " + soort; inp.readOnly = true;
    var pre = w.querySelector(".pre") ? w.querySelector(".pre").textContent + "\u00a0" : "";
    mk.innerHTML = '<span aria-hidden="true">' + (soort === "goed" ? "✓" : soort === "bijna" ? "~" : "✗") + "</span> " + esc(tx) + (soort === "goed" ? "" : ' · juist: <b>' + pre + nl(goed, d) + "</b>");
    return {pt: pt, x: x};
  }
  /* heeft de leerling iets ingevuld? */
  function ietsIngevuld(host) { return Array.prototype.some.call(host.querySelectorAll("[data-veld] input"), function (i) { return i.value.trim() !== ""; }); }
  function leegMelding(ctx, tx) { fbZet(ctx, "info", tx || "Vul eerst de bedragen in. Daarna tik je op Controleer."); return null; }
  function vulTerug(host, st) { host.querySelectorAll("[data-veld]").forEach(function (w) { var id = w.getAttribute("data-veld"); if (st[id] != null) w.querySelector("input").value = st[id]; }); }

  function verhaalHtml(regels, open) {
    return '<details class="verhaal"' + (open ? " open" : "") + '><summary>Het verhaal van Fatima</summary>' + regels.map(function (r) { return "<p>" + mark(r) + "</p>"; }).join("") + "</details>";
  }
  function stapSchema1(host, ctx) {
    var F = D.C.fatima, S = F.schema, st = ctx.st;
    if (!st.ord) st.ord = shuffle(range(S.items.length + S.nep.length));
    if (!st.a) st.a = {};
    var alle = S.items.map(function (x) { return x[0]; }).concat(S.nep);
    var kaart = st.ord.map(function (i) { return alle[i]; });
    host.innerHTML = '<p class="opdr">Lees het verhaal. Zet daarna elk kaartje in het goede vak van het schema (zoals op blz. 183 van je boek). Twee kaartjes horen er niet in: die laat je liggen.</p>'
      + verhaalHtml(F.verhaal, true)
      + '<div class="sort schema n3">' + S.cats.map(function (c, i) { return '<div class="vak" data-zone="c' + i + '" tabindex="0" role="group" aria-label="Vak: ' + esc(c) + '"><div class="vak-kop">' + esc(c) + '</div><div class="bak"></div></div>'; }).join("") + "</div>" + poolHtml();
    var sl = sleep(host, {kaart: kaart, zones: [], plek: st.a, wijzig: cBewaar, uit: ctx.klaar});
    function goed() {
      return st.ord.map(function (i, k) { var want = i < S.items.length ? "c" + S.items[i][1] : undefined; return st.a[k] === want; });
    }
    function punten() {
      var echt = 0, nep = 0;
      st.ord.forEach(function (i, k) { if (i < S.items.length) { if (st.a[k] === "c" + S.items[i][1]) echt++; } else if (st.a[k] != null) nep++; });
      return Math.max(0, halve(3 * (echt - nep) / S.items.length));
    }
    ctx.toon = function () {
      var g = goed();
      host.querySelectorAll(".kaartje").forEach(function (b) { var k = +b.getAttribute("data-k"); b.classList.add(g[k] ? "goed" : "fout"); b.disabled = true; });
      var n = g.filter(Boolean).length;
      fbZet(ctx, n === g.length ? "ok" : "nok", "<b>" + n + " van de " + g.length + " goed.</b> Inkomsten: loon en vakantiegeld. Erbij: eigenwoningforfait en bijtelling. Eraf: hypotheekrente en giften. De WOZ-waarde en de hypotheek zelf staan niet in het schema: je rekent er alleen mee.");
    };
    ctx.check = function () {
      if (Object.keys(st.a).length < S.items.length) return leegMelding(ctx, "Zet eerst zes kaartjes in het schema. Twee kaartjes horen er niet bij. Daarna tik je op Controleer.");
      ctx.toon(); return punten();
    };
    void sl;
  }
  /* het schema van blz. 183, met de bijtelling erbij: 6 bedragen, het subtotaal, de aftrekposten en het belastbaar inkomen */
  function stapSchema2(host, ctx) {
    var F = D.C.fatima, S = F.schema, T2 = S.totalen, st = ctx.st, it = S.items;
    var rij = function (i, plus) { return '<div class="sch-r"><span class="sch-l">' + esc(it[i][0]) + '</span>' + veld("a" + i, '<span class="sr">' + esc(it[i][0]) + "</span>", 0) + '<span class="op o1">' + (plus ? "+" : "") + '</span><span class="sch-t"></span><span class="op o2"></span></div>'; };
    var tot = function (id, lab, op, groot) { return '<div class="sch-r tot' + (groot ? " groot" : "") + '"><span class="sch-l">' + esc(lab) + '</span><span class="sch-a"></span><span class="op o1">' + (op === "→" ? '<span aria-hidden="true">→</span>' : "") + '</span>' + veld(id, '<span class="sr">' + esc(lab) + "</span>", 0) + '<span class="op o2">' + (op === "−" ? "−" : "") + "</span></div>"; };
    host.innerHTML = '<p class="opdr">Bereken de bedragen en vul het schema in, zoals op blz. 183 van je boek. ' + esc(F.afronden) + "</p>" + verhaalHtml(F.verhaal, true)
      + '<div class="schema-f" role="group" aria-label="Schema inkomen box 1"><div class="sch-kop">Inkomen box 1 · Fatima</div>'
      + '<div class="sch-g">Inkomsten</div>' + rij(0) + rij(1)
      + '<div class="sch-g">Komt erbij</div>' + rij(2) + rij(3, true)
      + tot("t_sub", "Inkomsten + erbij", "")
      + '<div class="sch-g">Aftrekposten</div>' + rij(4) + rij(5, true) + tot("t_af", "Totaal aftrekposten", "−")
      + tot("t_bel", "Belastbaar inkomen", "", true) + "</div>";
    vulTerug(host, st);
    ctx.toon = ctx.check = function () {
      if (!ietsIngevuld(host)) return leegMelding(ctx);
      var p = 0, v = [];
      for (var i = 0; i < 6; i++) {
        var raw = [50586, 4046.88, 1277.5, 8415, 7827.75, 300][i], afr = raw % 1 !== 0;
        var r = keur(host, st, "a" + i, it[i][2], 0, null, afr ? raw : null, it[i][1] === 2 ? "Bijna: een aftrekpost rond je naar boven af" : "Bijna: inkomsten en wat erbij komt rond je naar beneden af", {afr: afr});
        p += r.pt; v.push(r.x);
      }
      var alle = function (xs) { return xs.every(function (x) { return x != null; }) ? xs.reduce(function (a, b) { return a + b; }, 0) : null; };
      var r3 = keur(host, st, "t_sub", T2.sub, 0, alle(v.slice(0, 4))); p += r3.pt;
      var r4 = keur(host, st, "t_af", T2.af, 0, alle(v.slice(4, 6))); p += r4.pt;
      var r5 = keur(host, st, "t_bel", T2.bel, 0, r3.x != null && r4.x != null ? r3.x - r4.x : null); p += r5.pt;
      fbZet(ctx, p >= 8 ? "ok" : "nok", "<b>" + ptTxt(p) + " van de 9 punten.</b>" + uitwHtml(it.map(function (x) { return x[0] + ": " + x[3]; }).concat(["Inkomsten + erbij: 50.586 + 4.046 + 1.277 + 8.415 = € 64.324", "Aftrekposten: 7.828 + 300 = € 8.128", "Belastbaar inkomen: 64.324 − 8.128 = € 56.196"])));
      return p;
    };
    if (!ctx.klaar) ctx.toon = null;
  }

  /* de emmer: eerst tikken tot waar hij vol zit, dan per schijf de euro's en de belasting */
  function stapEmmer(host, ctx, wie, B, intro) {
    var st = ctx.st, I = B.inkomen, wantSchijf = B.s[2] > 0 ? 3 : B.s[1] > 0 ? 2 : 1;
    var SCH = [["1", "t/m € 38.400", "35,8%", "Past erin: € 38.400"], ["2", "€ 38.400 t/m € 76.800", "37,5%", "Past erin: € 38.400"], ["3", "boven € 76.800", "49,5%", "Alles boven € 76.800"]].map(function (r) { return r.map(function (x) { return x.replace(/€ /g, "€\u00a0"); }); });
    var fill = [Math.min(1, B.s[0] / 38400), Math.min(1, B.s[1] / 38400), Math.min(1, B.s[2] / 38400)];
    host.innerHTML = '<p class="opdr">' + esc(intro) + " Bereken de belasting in box 1 met de emmer. Rond de belasting per schijf naar beneden af op hele euro's. Zit er niets in een schijf? Vul dan 0 in.</p>"
      + '<table class="schijf-t"><caption>Schijventarief (blz. 184 van je boek)</caption><thead><tr><th scope="col">Schijf</th><th scope="col">Belastbaar inkomen</th><th scope="col">Percentage</th></tr></thead><tbody>' + SCH.map(function (s) { return "<tr><td>" + s[0] + "</td><td>" + s[1] + "</td><td>" + s[2] + "</td></tr>"; }).join("") + "</tbody></table>"
      + '<p class="stap-n"><b>1.</b> Tot waar zit de emmer vol? Tik op de schijf waar het inkomen van ' + esc(wie) + ' (<b>' + eur(I) + '</b>) ophoudt.</p>'
      + '<div class="emmer-w"><div class="emmer" role="group" aria-label="Emmer met drie schijven"><div class="hengsel" aria-hidden="true"></div>'
      + [2, 1, 0].map(function (k) { return '<button type="button" class="band b' + (k + 1) + '" data-band="' + (k + 1) + '" aria-label="Schijf ' + (k + 1) + ", " + SCH[k][1] + ", " + SCH[k][2] + '"><i class="water" style="transform:scaleY(0)"></i><span class="bl"><b>Schijf ' + (k + 1) + "</b>" + SCH[k][2] + "</span></button>"; }).join("")
      + '<div class="niveau" aria-hidden="true" hidden><span>' + eur(I) + "</span></div></div>"
      + '<div class="emmer-r" hidden>' + [0, 1, 2].map(function (k) {
        return '<div class="e-rij r' + (k + 1) + '"><div class="e-kop"><b>Schijf ' + (k + 1) + "</b> · " + SCH[k][2] + ' <span>' + SCH[k][3] + "</span></div>"
          + veld("s" + k, "In schijf " + (k + 1) + " zit", 0) + veld("b" + k, "Belasting schijf " + (k + 1), 0) + "</div>";
      }).join("") + '<div class="e-rij tot">' + veld("tot", "Totale belasting box 1", 0) + "</div></div></div>";
    var bands = host.querySelectorAll(".band"), rechts = host.querySelector(".emmer-r");
    function vul() {
      host.querySelectorAll(".band").forEach(function (b) { var k = +b.getAttribute("data-band") - 1; b.querySelector(".water").style.transform = "scaleY(" + fill[k].toFixed(3) + ")"; b.disabled = true; b.classList.toggle("tot", k + 1 === wantSchijf); });
      var n = host.querySelector(".niveau"); n.hidden = false;
      var top = host.querySelector('.band[data-band="' + wantSchijf + '"]');
      n.style.transform = "translateY(" + (top.offsetTop + top.offsetHeight * (1 - fill[wantSchijf - 1])) + "px)";
      rechts.hidden = false;
    }
    if (st.gekozen != null) { vul(); vulTerug(host, st); }
    bands.forEach(function (b) {
      b.addEventListener("click", function () {
        if (st.gekozen != null) return;
        var k = +b.getAttribute("data-band");
        st.pogingen = (st.pogingen || 0) + 1;
        if (k === wantSchijf || st.pogingen >= 2) {
          st.gekozen = k; st.emmerPt = k === wantSchijf && st.pogingen === 1 ? 1 : 0;
          fbZet(ctx, k === wantSchijf ? "ok" : "nok", (k === wantSchijf ? "<b>Goed!</b> " : "<b>Niet goed.</b> ") + "Het inkomen komt tot in schijf " + wantSchijf + ". " + (wantSchijf === 1 ? "" : "De schijven eronder zijn helemaal vol.") + " <b>2.</b> Vul nu per schijf in hoeveel euro erin zit en hoeveel belasting dat is. Daarna de totale belasting.");
          vul(); var f = host.querySelector("#f-s0"); if (f) f.focus({preventScroll: true});
        } else {
          b.classList.add("mis");
          fbZet(ctx, "nok", "<b>Nog niet.</b> Is " + eur(I) + " meer dan €\u00a038.400? En meer dan €\u00a076.800? Probeer het nog een keer.");
        }
      });
    });
    ctx.check = function () {
      if (st.gekozen == null) { fbZet(ctx, "info", "Tik eerst op de schijf waar het inkomen ophoudt."); return null; }
      if (!ietsIngevuld(host)) return leegMelding(ctx);
      var p = st.emmerPt || 0, bs = [];
      var raw = [B.s[0] * 0.358, B.s[1] * 0.375, B.s[2] * 0.495];
      var gevuld = [0, 1, 2].filter(function (k) { return B.s[k] > 0; }).every(function (k) { return host.querySelector("#f-s" + k).value.trim() && host.querySelector("#f-b" + k).value.trim(); });
      for (var k = 0; k < 3; k++) {
        var r = keur(host, st, "s" + k, B.s[k], 0, null, null, null, {leeg0: B.s[k] === 0 && gevuld}); p += r.pt;
        var e = r.x != null ? Math.floor(r.x * [0.358, 0.375, 0.495][k] + 1e-9) : null;
        var rb = keur(host, st, "b" + k, B.b[k], 0, e, raw[k] % 1 ? raw[k] : null, "Bijna: rond naar beneden af op hele euro's", {leeg0: B.b[k] === 0 && gevuld, afr: raw[k] % 1 !== 0}); p += rb.pt; bs.push(rb.x);
      }
      var rt = keur(host, st, "tot", B.tot, 0, bs.every(function (x) { return x != null; }) ? bs[0] + bs[1] + bs[2] : null); p += rt.pt;
      p = Math.min(8, p);
      fbZet(ctx, p >= 7 ? "ok" : "nok", "<b>" + ptTxt(p) + " van de 8 punten.</b>" + uitwHtml(B.uitw));
      return p;
    };
    if (ctx.klaar) ctx.toon = function () { if (st.gekozen != null) ctx.check(); };
  }

  function stapBox3a(host, ctx) {
    var b = D.C.fatima.box3, st = ctx.st;
    if (!st.ord) st.ord = shuffle(range(4));
    if (!st.a) st.a = {};
    host.innerHTML = '<p class="opdr">In box 3 reken je in vier stappen. Zet de stappen in de goede volgorde.</p>'
      + '<div class="rijtje volg">' + [1, 2, 3, 4].map(function (n) { return '<div class="r-regel"><span class="r-op">' + n + '.</span><div class="slot" data-zone="s' + (n - 1) + '" tabindex="0" role="group" aria-label="Stap ' + n + '"><div class="bak"></div></div><span class="r-na"></span></div>'; }).join("") + "</div>" + poolHtml();
    sleep(host, {kaart: st.ord.map(function (i) { return b.stappen[i]; }), zones: [], plek: st.a, wijzig: cBewaar, uit: ctx.klaar});
    function goed() { return [0, 1, 2, 3].map(function (n) { for (var k in st.a) if (st.a[k] === "s" + n) return st.ord[k] === n; return false; }); }
    ctx.toon = function () {
      var g = goed(); host.querySelectorAll(".slot").forEach(function (s, n) { s.classList.add(g[n] ? "goed" : "fout"); });
      host.querySelectorAll(".kaartje").forEach(function (x) { x.disabled = true; });
      fbZet(ctx, g.every(Boolean) ? "ok" : "nok", "<b>" + g.filter(Boolean).length + " van de 4 goed.</b>" + uitwHtml(b.stappen.map(function (s, i) { return (i + 1) + ". " + s; })));
    };
    ctx.check = function () {
      if (!Object.keys(st.a).length) return leegMelding(ctx, "Zet eerst de stappen in de vakken. Daarna tik je op Controleer.");
      ctx.toon(); var n = goed().filter(Boolean).length; return n === 4 ? 2 : n >= 2 ? 1 : 0;
    };
  }
  function stapBox3b(host, ctx) {
    var b = D.C.fatima.box3, st = ctx.st;
    if (!st.ord) st.ord = shuffle(range(b.kaarten.length));
    if (!st.a) st.a = {};
    host.innerHTML = '<p class="opdr">Lees wat Fatima heeft. Zet elk bedrag in het goede vak.</p><div class="verhaal los"><p>' + mark(b.verhaal) + "</p></div>"
      + '<div class="sort n3">' + b.cats.map(function (c, i) { return '<div class="vak" data-zone="c' + i + '" tabindex="0" role="group" aria-label="Vak: ' + esc(c) + '"><div class="vak-kop">' + esc(c) + '</div><div class="bak"></div></div>'; }).join("") + "</div>" + poolHtml();
    sleep(host, {kaart: st.ord.map(function (i) { return b.kaarten[i][0]; }), zones: [], plek: st.a, wijzig: cBewaar, uit: ctx.klaar});
    function goed() { return st.ord.map(function (i, k) { return st.a[k] === "c" + b.kaarten[i][1]; }); }
    ctx.toon = function () {
      var g = goed(); host.querySelectorAll(".kaartje").forEach(function (x) { var k = +x.getAttribute("data-k"); x.classList.add(g[k] ? "goed" : "fout"); x.disabled = true; });
      fbZet(ctx, g.every(Boolean) ? "ok" : "nok", "<b>" + g.filter(Boolean).length + " van de " + g.length + " goed.</b> Spaargeld en beleggingen tellen erbij, de lening gaat eraf. Het eigen huis hoort in box 1 en het loon ook.");
    };
    ctx.check = function () {
      if (!Object.keys(st.a).length) return leegMelding(ctx, "Zet eerst de bedragen in de vakken. Daarna tik je op Controleer.");
      ctx.toon(); var g = goed(); return halve(2 * g.filter(Boolean).length / g.length);
    };
  }
  function stapBox3c(host, ctx) {
    var b = D.C.fatima.box3, st = ctx.st;
    host.innerHTML = '<p class="opdr">Reken de belasting van Fatima in box 3 uit. Rond het fictief rendement en de belasting af op 2 decimalen.</p>'
      + '<div class="gegeven"><div><span>Spaargeld</span><b>€\u00a048.320</b></div><div><span>Beleggingen</span><b>€\u00a031.750</b></div><div><span>Lening (schuld)</span><b>€\u00a04.850</b></div></div>'
      + '<div class="gegeven"><div><span>Heffingsvrij vermogen</span><b>€\u00a057.000</b></div><div><span>Fictief rendement</span><b>1,4%</b></div><div><span>Belasting in box 3</span><b>36%</b></div></div>'
      + '<div class="velden">' + veld("v", "1. Vermogen", 0) + veld("bv", "2. Belastbaar vermogen", 0) + veld("fr", "3. Fictief rendement", 2) + veld("bel", "4. Belasting box 3", 2) + "</div>";
    vulTerug(host, st);
    ctx.check = function () {
      if (!ietsIngevuld(host)) return leegMelding(ctx);
      var p = 0, r1 = keur(host, st, "v", b.vermogen, 0); p += r1.pt;
      var r2 = keur(host, st, "bv", b.bv, 0, r1.x != null ? r1.x - 57000 : null); p += r2.pt;
      var e3 = r2.x != null ? Math.round(r2.x * 1.4) / 100 : null;
      var r3 = keur(host, st, "fr", b.fr, 2, e3); p += r3.pt;
      var e4 = r3.x != null ? Math.round(r3.x * 36) / 100 : null;
      var r4 = keur(host, st, "bel", b.bel, 2, e4, 91.8288, "Bijna: rond af op 2 decimalen"); p += r4.pt;
      fbZet(ctx, p >= 3.5 ? "ok" : "nok", "<b>" + ptTxt(p) + " van de 4 punten.</b>" + uitwHtml(b.uitw));
      return p;
    };
    if (ctx.klaar) ctx.toon = ctx.check;
  }
  function stapHk1(host, ctx) {
    var K = D.C.fatima.kortingen, st = ctx.st;
    if (!st.ord) st.ord = shuffle(range(K.tabel.length));
    if (!st.a) st.a = {};
    host.innerHTML = '<p class="opdr">Fatima (41) werkt als teamleider. Ze woont met haar dochter Noa (6). Fatima verdient minder dan anderhalf keer modaal. Welke heffingskortingen krijgt zij? Sleep ze naar het rijtje. Twee kaartjes blijven over.</p>'
      + '<table class="hk-t"><caption>Heffingskortingen (bedragen van 2025). Krijg je een korting? Dan krijg je hier het hele bedrag.</caption><thead><tr><th scope="col">Korting en voor wie</th><th scope="col">Bedrag</th></tr></thead><tbody>' + K.tabel.map(function (k) { return "<tr><td><b>" + esc(k[0]) + '</b><span class="hk-wie">' + esc(k[1]) + "</span></td><td>" + eur(k[2]) + "</td></tr>"; }).join("") + "</tbody></table>"
      + '<div class="rijtje">' + [0, 1, 2].map(function (n) { return '<div class="r-regel"><span class="r-op"></span><div class="slot" data-zone="s' + n + '" tabindex="0" role="group" aria-label="Heffingskorting ' + (n + 1) + '"><div class="bak"></div></div><span class="r-na">' + (n === 2 ? "+" : "") + "</span></div>"; }).join("") + '<div class="r-regel vast vet"><span class="r-op">=</span><span class="r-l">Heffingskortingen van Fatima</span><span class="r-na"></span></div></div>' + poolHtml();
    sleep(host, {kaart: st.ord.map(function (i) { return K.tabel[i][0]; }), zones: [], plek: st.a, wijzig: cBewaar, uit: ctx.klaar});
    function goed() { return [0, 1, 2].map(function (n) { for (var k in st.a) if (st.a[k] === "s" + n) return K.goed.indexOf(st.ord[k]) > -1; return false; }); }
    ctx.toon = function () {
      var g = goed(); host.querySelectorAll(".slot").forEach(function (s, n) { s.classList.add(g[n] ? "goed" : "fout"); });
      host.querySelectorAll(".kaartje").forEach(function (x) { x.disabled = true; });
      fbZet(ctx, g.every(Boolean) ? "ok" : "nok", "<b>" + g.filter(Boolean).length + " van de 3 goed.</b> Fatima verdient minder dan anderhalf keer modaal: algemene heffingskorting. Ze werkt: arbeidskorting. Ze werkt en heeft een kind jonger dan 12: inkomensafhankelijke combinatiekorting. Ze is geen AOW'er, dus geen ouderenkorting en geen alleenstaande-ouderenkorting.");
    };
    ctx.check = function () {
      if (!Object.keys(st.a).length) return leegMelding(ctx, "Sleep eerst de heffingskortingen naar het rijtje. Daarna tik je op Controleer.");
      ctx.toon(); return goed().filter(Boolean).length;
    };
  }
  function stapHk2(host, ctx) {
    var K = D.C.fatima, Kk = K.kortingen, st = ctx.st;
    /* wat de leerling bij de vorige stappen deed: de gekozen kortingen en de eigen uitkomst van box 3 (voor doorrekenen) */
    var h1 = C.st.hk1 || {}, gekozen = [];
    for (var k in (h1.a || {})) if (/^s\d$/.test(h1.a[k])) gekozen.push(h1.ord[+k]);
    var b3c = C.st.box3c || {}, eigenB3 = getal(b3c.bel, 2), eigenB3heel = eigenB3 != null && !isNaN(eigenB3) ? Math.floor(eigenB3 + 1e-9) : null;
    var eigenHk = gekozen.length ? gekozen.reduce(function (s2, i) { return s2 + Kk.tabel[i][2]; }, 0) : null;
    host.innerHTML = '<p class="opdr">Bereken hoeveel inkomstenbelasting Fatima moet betalen. De belasting in box 1 staat al in het schema. Vul bij box 3 jouw uitkomst van box 3 in. De Belastingdienst rekent bij de aangifte met hele euro\'s. Rond daarom naar beneden af op hele euro\'s.</p>'
      + '<div class="gegeven">' + (eigenB3 != null && !isNaN(eigenB3) ? '<div><span>Jouw belasting box 3</span><b>' + eur(eigenB3, 2) + "</b></div>" : "")
      + (gekozen.length ? gekozen.map(function (i) { return "<div><span>" + esc(Kk.tabel[i][0]) + "</span><b>" + eur(Kk.tabel[i][2]) + "</b></div>"; }).join("") : '<div><span>Heffingskortingen</span><b>zie de vorige stap</b></div>') + "</div>"
      + '<div class="schema-f klein-s"><div class="sch-r vast"><span class="sch-l">Belasting box 1</span><span class="sch-a"></span><span class="op o1"></span><span class="sch-v">' + eur(Kk.b1) + '</span><span class="op o2"></span></div>'
      + '<div class="sch-r tot"><span class="sch-l">Belasting box 3</span><span class="sch-a"></span><span class="op o1"></span>' + veld("b3", '<span class="sr">Belasting box 3</span>', 0) + '<span class="op o2">+</span></div>'
      + '<div class="sch-r tot"><span class="sch-l">Samen</span><span class="sch-a"></span><span class="op o1"></span>' + veld("tot", '<span class="sr">Box 1 en box 3 samen</span>', 0) + '<span class="op o2"></span></div>'
      + '<div class="sch-r tot"><span class="sch-l">Heffingskortingen</span><span class="sch-a"></span><span class="op o1"></span>' + veld("hk", '<span class="sr">Heffingskortingen</span>', 0) + '<span class="op o2">−</span></div>'
      + '<div class="sch-r tot groot"><span class="sch-l">Verschuldigde inkomstenbelasting</span><span class="sch-a"></span><span class="op o1"></span>' + veld("vs", '<span class="sr">Verschuldigde inkomstenbelasting</span>', 0) + '<span class="op o2"></span></div></div>';
    vulTerug(host, st);
    ctx.check = function () {
      if (!ietsIngevuld(host)) return leegMelding(ctx);
      var p = 0, r0 = keur(host, st, "b3", Kk.b3, 0, eigenB3heel, eigenB3 != null && !isNaN(eigenB3) ? eigenB3 : K.box3.bel, "Bijna: rond naar beneden af op hele euro's", {afr: true}); p += r0.pt;
      var r1 = keur(host, st, "tot", Kk.tot, 0, r0.x != null ? Kk.b1 + r0.x : null); p += r1.pt;
      var r2 = keur(host, st, "hk", Kk.hk, 0, eigenHk); p += r2.pt;
      var r3 = keur(host, st, "vs", Kk.verschuldigd, 0, r1.x != null && r2.x != null ? r1.x - r2.x : null); p += r3.pt;
      fbZet(ctx, p >= 4 ? "ok" : "nok", "<b>" + ptTxt(p) + " van de 4 punten.</b>" + uitwHtml(["Belasting box 3: 91,83 → naar beneden: € 91"].concat(Kk.uitw)));
      return p;
    };
    if (ctx.klaar) ctx.toon = ctx.check;
  }
  function stapIa(host, ctx) {
    var I = D.C.ia, st = ctx.st, v = I.mc;
    host.innerHTML = '<p class="opdr">In het land ' + esc(I.land) + ' (een verzonnen land) worden steeds meer mensen ouder. Bereken de i/a-ratio. Rond af op 2 decimalen.</p>'
      + '<table class="schijf-t"><thead><tr><th scope="col">Jaar</th><th scope="col">Inactieven</th><th scope="col">Actieven</th></tr></thead><tbody>' + I.jaren.map(function (j) { return "<tr><td>" + j[0] + "</td><td>" + nl(j[1], 1) + " miljoen</td><td>" + nl(j[2], 1) + " miljoen</td></tr>"; }).join("") + "</tbody></table>"
      + '<div class="velden">' + I.jaren.map(function (j, n) { return veld("r" + n, "i/a-ratio in " + j[0], 2, ""); }).join("") + "</div>"
      + '<p class="stap-n" id="iavt"><b>' + esc(v.v) + '</b></p><div id="iamc"></div>';
    if (!st.mc) st.mc = {};
    host.querySelector("#iamc").appendChild(vraagBody(v, st.mc, function () {}));
    host.querySelector("#iamc .opties").setAttribute("aria-labelledby", "iavt");
    vulTerug(host, st);
    ctx.check = function () {
      if (!ctx.klaar && !ietsIngevuld(host)) return leegMelding(ctx);
      if (!ctx.klaar && st.mc.a == null) { fbZet(ctx, "info", "Kies ook een antwoord bij de laatste vraag."); return null; }
      var p = 0;
      I.jaren.forEach(function (j, n) { var r = keur(host, st, "r" + n, j[3], 2, null, j[1] / j[2], "Bijna: rond af op 2 decimalen"); p += r.pt; });
      host.querySelectorAll("#iamc .optie").forEach(function (x, k) { var oi = st.mc.ord[k]; x.disabled = true; if (oi === v.j) x.classList.add("goed"); else if (oi === st.mc.a) x.classList.add("fout"); });
      if (st.mc.a === v.j) p += 1;
      fbZet(ctx, p >= 3 ? "ok" : "nok", "<b>" + ptTxt(p) + " van de 3 punten.</b>" + uitwHtml(I.uitw.concat(["i/a-ratio = aantal inactieven : aantal actieven", v.u])));
      return p;
    };
    if (ctx.klaar) ctx.toon = ctx.check;
  }

  /* ---------- afdrukken: ?print=A of B, &nakijk=1 ---------- */
  function afdruk(k, nk) {
    var V = D[k]; if (!V || !V.vragen) { app.innerHTML = "<p>Kies versie A of B.</p>"; return; }
    document.body.classList.add("print");
    document.documentElement.setAttribute("data-theme", "light");
    document.title = (nk ? "Nakijkblad " : "") + V.naam + " · oefentoets 6.1 tot en met 6.3";
    var pts = V.vragen.reduce(function (s, v) { return s + maxPt(v); }, 0);
    var h = '<header class="p-kop"><div><div class="eyebrow">Economie · jaar 4 mavo · ' + (nk ? "nakijkblad" : "oefentoets") + "</div><h1>" + esc(V.naam) + " " + sterren(V.ster) + " · " + esc(V.kort) + "</h1><p>Alleen paragraaf 6.1, 6.2 en 6.3 · " + V.vragen.length + " vragen · " + ptTxt(pts) + " punten · ± " + V.min + " minuten</p></div>" + (nk ? "" : '<div class="p-naam">Naam: <span></span> Klas: <span class="kort"></span></div>') + '</header><button type="button" class="btn p-knop" onclick="window.print()">Afdrukken</button>';
    h += V.vragen.map(function (v, j) {
      var b = '<section class="p-v"><div class="p-vk"><b>' + (j + 1) + '</b><span>' + (v.c ? '<span class="p-ctx">' + esc(v.c) + "</span> " : "") + esc(v.v) + '</span><i>' + ptTxt(maxPt(v)) + "p</i></div>";
      if (v.t === "mc" || v.t === "mm") {
        var ord = shuffle(range(v.o.length), seeded(k + j));
        b += (v.t === "mm" ? '<p class="p-hint">Kruis ' + v.m.length + " antwoorden aan. Een fout kruisje kost een punt.</p>" : "") + '<ul class="p-opt">' + ord.map(function (oi) { var on = nk && (v.t === "mc" ? oi === v.j : v.m.indexOf(oi) > -1); return '<li class="' + (on ? "on" : "") + '"><span class="' + (v.t === "mm" ? "vk" : "rd") + '">' + (on ? "✓" : "") + "</span>" + esc(v.o[oi]) + "</li>"; }).join("") + "</ul>";
      } else if (v.t === "gf") {
        b += '<table class="p-t"><thead><tr><th>Stelling</th><th>Goed</th><th>Fout</th></tr></thead><tbody>' + v.s.map(function (s) { return "<tr><td>" + esc(s[0]) + '</td><td class="c">' + (nk && s[1] ? "✓" : "") + '</td><td class="c">' + (nk && !s[1] ? "✓" : "") + "</td></tr>"; }).join("") + "</tbody></table>";
      } else if (v.t === "sort") {
        b += '<p class="p-hint">Zet bij elk kaartje een kruisje in de goede kolom.</p><table class="p-t"><thead><tr><th></th>' + v.cats.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + shuffle(range(v.items.length), seeded("s" + k + j)).map(function (i) { var it = v.items[i]; return "<tr><td>" + esc(it[0]) + "</td>" + v.cats.map(function (c, ci) { return '<td class="c">' + (nk && it[1] === ci ? "✓" : "") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
      } else if (v.t === "rij") {
        b += '<p class="p-hint">Kies uit: ' + shuffle(v.kaart, seeded("r" + k + j)).map(esc).join(" · ") + '</p><div class="p-rij">' + v.regels.map(function (r) {
          if (r.k) return '<div><span class="op"></span><i class="p-kopje">' + esc(r.k) + '</i><span class="op"></span></div>';
          return '<div' + (r["in"] ? ' class="in"' : "") + '><span class="op">' + (r.vet ? "=" : "") + "</span>" + (r.l ? "<b>" + esc(r.l) + "</b>" : '<span class="lijn">' + (nk ? esc(r.s.join(" of ")) : "") + "</span>") + '<span class="op">' + esc(r.na || "") + "</span></div>";
        }).join("") + "</div>";
      } else if (v.t === "open") {
        b += nk ? '<div class="p-model"><b>Modelantwoord:</b> ' + esc(v.model) + '<ul>' + v.punten.map(function (p) { return "<li>1 punt: " + esc(p) + "</li>"; }).join("") + "</ul></div>" : '<div class="p-lijnen">' + "<i></i>".repeat(2 * v.punten.length) + "</div>";
      }
      if (nk && v.u) b += '<p class="p-u"><b>Uitleg:</b> ' + esc(v.u) + "</p>";
      return b + "</section>";
    }).join("");
    if (nk) h += '<section class="p-v p-regels"><div class="p-vk"><b>✓</b><span>Zo tel je de punten</span><i></i></div><ul>'
      + "<li>Meerkeuze: 1 punt als je het goede antwoord hebt.</li>"
      + "<li>Twee antwoorden kiezen: 1 punt per goed kruisje, 1 punt eraf per fout kruisje (nooit minder dan 0).</li>"
      + "<li>Goed of fout: 1 punt per stelling.</li>"
      + "<li>Kaartjes indelen of op de goede plek zetten: de punten naar verhouding van wat goed is, afgerond op halve punten. Voorbeeld: 4 van de 5 kaartjes goed bij 3 punten = 2,5 punt.</li>"
      + "<li>Open vragen: 1 punt per nakijkpunt. Andere woorden zijn goed als ze hetzelfde zeggen.</li>"
      + "<li>Cijfer = 1 + 9 × (jouw punten : " + ptTxt(pts) + "), afgerond op 1 decimaal.</li></ul></section>";
    app.innerHTML = '<div class="p-wrap">' + h + "</div>";
  }
  function seeded(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }

  /* ---------- router ---------- */
  function route() {
    clearInterval(klok);
    var h = location.hash.replace("#", "");
    if (h === "A" || h === "B") toets(h);
    else if (h === "C") cScherm();
    else if (/^uitslag-[AB]$/.test(h) && uitslagen()[h.slice(-1)]) { var u = uitslagen()[h.slice(-1)]; T = {v: h.slice(-1), st: u.st, R: u.R}; uitslag(); }
    else { if (T && T.R) T = null; start(); }
  }
  if (Q.get("print")) { afdruk(Q.get("print").toUpperCase(), Q.get("nakijk") === "1"); return; }
  window.addEventListener("hashchange", function () { route(); naarBoven(); });
  /* iPad op slot of Safari op de achtergrond: die pauze telt niet mee in de tijd */
  document.addEventListener("visibilitychange", function () {
    if (!T || T.R || !D[T.v] || !D[T.v].vragen) return;
    if (document.hidden) bezig(T);
    else if (T.last && Date.now() - T.last > 300000) { T.t0 += Date.now() - T.last; bezig(T); }
  });
  /* "Stoppen" bewaart de toets: bij Ga verder gaat de leerling door waar hij was */
  app.addEventListener("click", function (e) { var s = e.target.closest(".stop"); if (s) { e.preventDefault(); clearInterval(klok); location.hash = ""; } });
  route();
})();
