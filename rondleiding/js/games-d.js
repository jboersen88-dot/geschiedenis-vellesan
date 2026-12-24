/* Missie Vellesan: zaklamp, tas pakken, achtervolging en snowboarden. Contract: GAMES.md */
(function () {
  "use strict";
  if (!window.Quest) return;
  /* vegen of tikken op de linker- of rechterhelft: stuur(-1) of stuur(1) */
  function vegen(cv, stuur) {
    var van = null;
    cv.addEventListener("pointerdown", function (e) { van = [e.clientX, false]; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener("pointermove", function (e) { if (van && Math.abs(e.clientX - van[0]) > 32) { stuur(e.clientX > van[0] ? 1 : -1); van = [e.clientX, true]; } });
    cv.addEventListener("pointerup", function (e) { if (van && !van[1]) { var r = cv.getBoundingClientRect(); stuur(e.clientX > r.left + r.width / 2 ? 1 : -1); } van = null; });
    cv.addEventListener("pointercancel", function () { van = null; });
  }
  function klem(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ================= Zaklamp: het licht is uit =================
     Schijn over de foto en zoek 4 lichtgevende cijfers. Elk cijfer heeft een vorm. Op het slot staan de vormen in de goede volgorde.
     Er hangen ook nepcijfers: met een vorm die niet op het slot staat. */
  var VORMEN = { rondje: "<circle cx='12' cy='12' r='8'/>", vierkant: "<rect x='4' y='4' width='16' height='16'/>", driehoek: "<path d='M12 3l10 18H2z'/>", ster: "<path d='M12 2l3 7 7 .6-5.4 4.7 1.7 7.2L12 17.6 5.7 21.5l1.7-7.2L2 9.6 9 9z'/>", hart: "<path d='M12 21C4 15 2 11 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 3-2 7-10 13z'/>", maan: "<path d='M16 3a9 9 0 1 0 5 13A8 8 0 0 1 16 3z'/>" };
  function vorm(n) { return "<svg viewBox='0 0 24 24' aria-hidden='true'>" + VORMEN[n] + "</svg>"; }
  Quest.game("licht", { titel: "Het licht is uit!", icoon: "🔦", render: function (host, o, api) {
    var el = api.el, namen = api.shuffle(Object.keys(VORMEN)), slot = namen.slice(0, 4), nep = namen.slice(4);
    var plekken = api.shuffle(o.plekken || [[16, 20], [82, 16], [30, 46], [66, 38], [14, 78], [50, 72], [84, 66], [44, 14]]);
    var cijfers = api.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), code = cijfers.slice(0, 4);
    var tekens = slot.concat(nep).map(function (v, i) { return { v: v, c: cijfers[i], x: plekken[i][0], y: plekken[i][1], echt: i < 4, tijd: 0 }; });
    var pos = [50, 50], gevonden = 0, invoer = [], fouten = 0, klaar = false, raf = 0, t0 = 0, aan = false;
    var kamer = el("div", { class: "zl-kamer" + (o.deur ? " met-deur" : ""), tabindex: "0", role: "application", "aria-label": "Donkere school. Beweeg de zaklamp met je vinger of met de pijltjestoetsen." });
    kamer.appendChild(el("img", { src: o.beeld, alt: "", draggable: "false" }));
    /* deur: { vlak: [x, y, ...] in procenten, scharnier: x } = deze deur zwaait open als de code klopt */
    if (o.deur) {
      var pol = "polygon(" + o.deur.vlak.map(function (v, i) { return v + "%" + (i % 2 && i < 7 ? "," : ""); }).join(" ") + ")", knip = { "clip-path": pol, "-webkit-clip-path": pol };
      kamer.appendChild(el("div", { class: "zl-achter", style: knip }));
      kamer.appendChild(el("div", { class: "zl-blad", style: { "transform-origin": o.deur.scharnier + "% 50%" } }, el("img", { src: o.beeld, alt: "", draggable: "false", style: knip })));
    }
    tekens.forEach(function (t) { t.el = el("div", { class: "zl-teken", style: { left: t.x + "%", top: t.y + "%", "--r": (Math.random() * 40 - 20) + "deg" }, html: vorm(t.v) + "<b>" + t.c + "</b>" }); kamer.appendChild(t.el); });
    var donker = el("div", { class: "zl-donker", "aria-hidden": "true" }); kamer.appendChild(donker);
    /* met camera: de cijfers hangen om je heen. Alleen op een apparaat met een draaisensor en een aanraakscherm. Het beeld blijft op het apparaat. */
    var metCam = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.DeviceOrientationEvent && api.kijk && matchMedia("(pointer: coarse)").matches);
    var uitleg = el("div", { class: "zl-start" }, metCam ? el("button", { type: "button", class: "btn big glow", onclick: beginCam }, "📷 Zoek met je camera") : null,
      el("button", { type: "button", class: metCam ? "btn ghost" : "btn big glow", onclick: begin }, metCam ? "Zonder camera" : "Zaklamp aan")); kamer.appendChild(uitleg);
    var rij = el("div", { class: "zl-slot", role: "group", "aria-label": "Het slot" }), vakken = slot.map(function (v) { var b = el("b", { text: "" }); rij.appendChild(el("button", { type: "button", class: "zl-vak", "aria-label": v, onclick: function () { wisVanaf(slot.indexOf(v)); } }, el("i", { html: vorm(v) }), b)); return b; });
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Op de deur zit een slot met 4 vormen. Zoek bij elke vorm het cijfer." });
    var toetsen = el("div", { class: "zl-toetsen" });
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (n) { toetsen.appendChild(el("button", { type: "button", class: "btn ghost", onclick: function () { tik(n); } }, String(n))); });
    toetsen.appendChild(el("button", { type: "button", class: "btn", "aria-label": "Wis het laatste cijfer", onclick: function () { wisVanaf(invoer.length - 1); } }, "Wis"));
    [kamer, rij, msg, toetsen].forEach(function (n) { host.appendChild(n); });
    function wisVanaf(i) { if (klaar || bezig || i < 0 || i >= invoer.length) return; invoer = invoer.slice(0, i); toon(); api.sfx("pop"); msg.textContent = "Gewist. Tik het goede cijfer."; }

    /* ---- zoeken met de camera ---- */
    var cam = null, bezig = false;
    function beginCam() {
      var video = el("video", { playsinline: true, muted: true, autoplay: true, "aria-hidden": "true" }); video.muted = true; video.setAttribute("webkit-playsinline", "");
      var bak = el("div", { class: "zl-bak", "aria-label": "Gevonden cijfers" }), wijs = el("p", { class: "zl-wijs", "aria-hidden": "true" });
      var c = cam = { h: null, p: 0, sh: null, sp: 0, nul: 0, basis: Math.random() * 60, sensor: false, uit: false, stream: null, stopKijk: null, bak: bak, wijs: wijs };
      var terug = el("button", { type: "button", class: "btn ghost small", onclick: function () { stopCam(); aan = false; cancelAnimationFrame(raf); kamer.classList.remove("aan"); kamer.appendChild(uitleg); msg.textContent = "Kies hoe je wilt zoeken."; } }, "← Terug");
      c.laag = el("div", { class: "zl-cam" }, el("div", { class: "zl-camkop" }, terug, bak), kamer, el("div", { class: "zl-paneel" }, rij, msg, toetsen));
      uitleg.remove(); kamer.classList.add("cam", "aan"); kamer.insertBefore(video, kamer.firstChild); kamer.appendChild(wijs); (host.closest(".modal") || document.body).appendChild(c.laag);
      c.video = video; aan = true; t0 = 0;
      tekens.forEach(function (t, i) { t.h = c.basis + i * 60 + Math.random() * 20 - 10; t.p = Math.random() * 26 - 12; t.tijd = 0; });
      msg.textContent = "Blijf op je plek staan. Draai langzaam rond met je camera."; api.sfx("tick");
      /* iOS vraagt om toestemming: allebei meteen vanuit de tik */
      c.stopKijk = api.kijk(function (h, p) { if (c.h == null || !c.sensor) c.nul = h; c.sensor = true; c.h = ((h - c.nul) % 360 + 360) % 360; c.p = p; });
      navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false }).then(function (st) {
        if (c.uit) { st.getTracks().forEach(function (t) { t.stop(); }); return; }
        c.stream = st; video.srcObject = st; var q = video.play(); if (q && q.catch) q.catch(function () {});
      }).catch(function () { if (c.uit) return; stopCam(); msg.textContent = "De camera mag niet aan. Zoek op de foto."; begin(); msg.textContent = "De camera mag niet aan. Schijn met je vinger over de foto."; });
      setTimeout(function () { if (!c.uit && !c.sensor) { if (c.h == null) c.h = 0; msg.textContent = "Dit apparaat voelt het draaien niet. Veeg met je vinger om rond te kijken."; } }, 2500);
      cancelAnimationFrame(raf); raf = requestAnimationFrame(kijkCam);
    }
    function stopCam() {
      var c = cam; if (!c) return; cam = null; c.uit = true; if (c.stopKijk) c.stopKijk();
      if (c.stream) c.stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      c.video.remove(); c.wijs.remove(); kamer.classList.remove("cam");
      tekens.forEach(function (t) { t.el.style.transform = ""; t.el.style.visibility = ""; });
      [kamer, rij, msg, toetsen].forEach(function (n) { host.appendChild(n); }); c.laag.remove();
    }
    function verschil(a, b) { return ((a - b) % 360 + 540) % 360 - 180; }
    function kijkCam(t) {
      var c = cam; if (!c || klaar) return; raf = requestAnimationFrame(kijkCam);
      var dt = t0 ? Math.min(250, t - t0) : 0; t0 = t; if (c.h == null) return;
      c.sh = c.sh == null ? c.h : c.sh + verschil(c.h, c.sh) * Math.min(1, dt / 70); c.sp += (c.p - c.sp) * Math.min(1, dt / 70);
      var w = kamer.clientWidth, h = kamer.clientHeight, pg = Math.max(w, h) / 62, dicht = null;
      tekens.forEach(function (k) {
        var dh = verschil(k.h, c.sh), dp = k.p - klem(c.sp, -45, 45), x = dh * pg, y = -dp * pg, zicht = Math.abs(x) < w && Math.abs(y) < h;
        k.el.style.visibility = zicht ? "visible" : "hidden"; if (zicht) k.el.style.transform = "translate(" + (w / 2 + x).toFixed(1) + "px," + (h / 2 + y).toFixed(1) + "px) scale(1.5)";
        if (k.zien) return; if (!dicht || Math.abs(dh) < Math.abs(dicht)) dicht = dh;
        k.tijd = Math.hypot(x, y) < Math.min(w, h) * 0.24 ? k.tijd + dt : 0; if (k.tijd > 200) vind(k);
      });
      c.wijs.textContent = gevonden === 4 || dicht == null || Math.abs(dicht) < 14 ? "" : dicht < 0 ? "◀" : "▶"; c.wijs.className = "zl-wijs " + (dicht < 0 ? "l" : "r");
    }
    function vind(k) {
      k.zien = true; k.el.classList.add("zien"); api.sfx("pop"); if (k.echt) gevonden++; if (!cam) api.burst(k.el, 10);
      if (cam) cam.bak.appendChild(el("span", { class: k.echt ? "" : "nep", "aria-label": k.v + " " + k.c, html: vorm(k.v) + "<b>" + k.c + "</b>" }));
      msg.textContent = k.echt ? "Gevonden: " + k.v + " " + k.c + ". Nog " + (4 - gevonden) + "." : "Een " + k.v + "? Die staat niet op het slot. Nep!";
      if (gevonden === 4) msg.textContent = "Je hebt ze alle vier! Tik de code in.";
    }
    function zet() { donker.style.transform = "translate(" + (pos[0] - 50) / 3 + "%," + (pos[1] - 50) / 3 + "%)"; }
    function begin() { uitleg.remove(); aan = true; kamer.classList.add("aan"); api.sfx("tick"); msg.textContent = "Schijn rustig rond. Pas op: er hangen ook nepcijfers!"; kamer.focus({ preventScroll: true }); raf = requestAnimationFrame(kijk); }
    function kijk(t) {
      var dt = t0 ? Math.min(250, t - t0) : 0; t0 = t; var w = kamer.clientWidth, h = kamer.clientHeight;
      tekens.forEach(function (k) {
        if (k.zien) return;
        var d = Math.hypot((k.x - pos[0]) / 100 * w, (k.y - pos[1]) / 100 * h);
        k.tijd = d < w * 0.13 ? k.tijd + dt : 0;
        if (k.tijd > 350) vind(k);
      });
      if (!klaar) raf = requestAnimationFrame(kijk);
    }
    var sleep = null;
    function richt(e) {
      if (!aan) return;
      if (cam) { if (sleep && !cam.sensor && cam.h != null) { cam.h -= (e.clientX - sleep[0]) / 6; cam.p = klem(cam.p + (e.clientY - sleep[1]) / 6, -45, 45); sleep = [e.clientX, e.clientY]; } return; }
      var r = kamer.getBoundingClientRect(); pos = [klem((e.clientX - r.left) / r.width * 100, 0, 100), klem((e.clientY - r.top) / r.height * 100, 0, 100)]; zet(); }
    kamer.addEventListener("pointerdown", function (e) { if (!aan) return; try { kamer.setPointerCapture(e.pointerId); } catch (x) {} sleep = [e.clientX, e.clientY]; richt(e); });
    kamer.addEventListener("pointerup", function () { sleep = null; });
    kamer.addEventListener("pointermove", richt);
    kamer.addEventListener("keydown", function (e) {
      var s = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (!s || !aan) return;
      e.preventDefault(); pos = [klem(pos[0] + s[0], 0, 100), klem(pos[1] + s[1], 0, 100)]; zet();
    });
    function toon() { vakken.forEach(function (b, i) { b.textContent = invoer[i] == null ? "" : invoer[i]; }); }
    function tik(n) {
      if (klaar || bezig || invoer.length > 3) return; invoer.push(n); toon(); api.sfx("tick"); if (invoer.length < 4) return;
      if (invoer.join("") === code.join("")) {
        klaar = true; cancelAnimationFrame(raf); stopCam(); void kamer.offsetWidth; kamer.classList.add("licht"); rij.classList.add("open"); api.sfx("unlock"); api.burst(rij, 30);
        msg.textContent = "Klik! Het licht gaat aan en de deur is open."; toetsen.remove(); api.done(fouten ? (fouten > 2 ? 1 : 2) : 3);
      } else {
        fouten++; bezig = true; api.sfx("bad"); rij.classList.remove("mis"); void rij.offsetWidth; rij.classList.add("mis");
        var goed = invoer.filter(function (c, i) { return c === code[i]; }).length;
        msg.textContent = goed + " van de 4 klopt. Kijk goed welke vorm bij welk cijfer hoort.";
        if (fouten >= 3) { tekens.forEach(function (k) { if (k.echt && !k.zien) vind(k); }); msg.textContent = "Tip: alle goede cijfers lichten nu op."; }
        setTimeout(function () { bezig = false; if (!klaar) { invoer = []; toon(); } }, 700);
      }
    }
    return function () { klaar = true; cancelAnimationFrame(raf); stopCam(); };
  } });

  /* ================= Tas pakken: veeg naar rechts (in de tas) of naar links (thuis) ================= */
  /* eigen tekeningen, want de emoji lijken er niet op (het telraam is geen rekenmachine) */
  var TEKENING = {
    ipad: "<rect x='14' y='6' width='36' height='52' rx='5' fill='#1f2937'/><rect x='18' y='11' width='28' height='40' rx='2' fill='#7dd3fc'/><path d='M18 40l9-10 8 8 5-5 6 6v10a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2z' fill='#2f8f86'/><circle cx='39' cy='20' r='4' fill='#ffe14f'/><circle cx='32' cy='54.5' r='1.8' fill='#9ca3af'/>",
    oplader: "<path d='M32 34c0 16-18 6-18 18v6' fill='none' stroke='#9ca3af' stroke-width='4' stroke-linecap='round'/><rect x='18' y='14' width='28' height='22' rx='6' fill='#f8fafc' stroke='#374151' stroke-width='3'/><path d='M26 14V5M38 14V5' stroke='#374151' stroke-width='5' stroke-linecap='round'/><path d='M34 18l-7 8h5l-2 7 7-9h-5z' fill='#f39200'/>",
    reken: "<rect x='13' y='4' width='38' height='56' rx='6' fill='#1f2937'/><rect x='18' y='9' width='28' height='13' rx='2' fill='#c7e8c9'/><path d='M36 12h6v7h-6zM39 12v7' fill='none' stroke='#1f2937' stroke-width='1.6'/><g fill='#f8fafc'><rect x='18' y='27' width='7' height='6' rx='1.5'/><rect x='28.5' y='27' width='7' height='6' rx='1.5'/><rect x='18' y='37' width='7' height='6' rx='1.5'/><rect x='28.5' y='37' width='7' height='6' rx='1.5'/><rect x='18' y='47' width='7' height='6' rx='1.5'/><rect x='28.5' y='47' width='7' height='6' rx='1.5'/></g><g fill='#f39200'><rect x='39' y='27' width='7' height='6' rx='1.5'/><rect x='39' y='37' width='7' height='16' rx='1.5'/></g>",
    geo: "<path d='M3 46L32 14l29 32z' fill='#bfe6ff' stroke='#1d4ed8' stroke-width='3' stroke-linejoin='round'/><path d='M19 46a13 13 0 0 1 26 0' fill='none' stroke='#1d4ed8' stroke-width='2'/><path d='M32 46V20M10 46v-4M16 46v-4M22 46v-4M27 46v-4M37 46v-4M42 46v-4M48 46v-4M54 46v-4' stroke='#1d4ed8' stroke-width='1.6'/>",
    passer: "<path d='M31 14L14 54' stroke='#64748b' stroke-width='6' stroke-linecap='round'/><path d='M14 54l-2 6' stroke='#111827' stroke-width='3' stroke-linecap='round'/><path d='M33 14l14 34' stroke='#64748b' stroke-width='6' stroke-linecap='round'/><path d='M46 42l7 17' stroke='#f39200' stroke-width='6'/><path d='M53 58l1.5 4' stroke='#111827' stroke-width='3'/><circle cx='32' cy='13' r='7' fill='#1f2937'/><path d='M32 6V2' stroke='#1f2937' stroke-width='5' stroke-linecap='round'/>"
  };
  Quest.game("tas", { titel: "Pak je tas!", icoon: "🎒", render: function (host, o, api) {
    var el = api.el, dagen = o.dagen, dag = -1, stapel = [], nu = null, van = null, bezig = false, uit = false, goed = 0, totaal = 0, punten = 0, R = api.reeks(), wacht = 0, raf = 0, t0 = 0, MAX = (o.seconden || 6) * 1000;
    var rooster = el("p", { class: "ts-rooster", "aria-live": "polite", text: "Kijk naar het rooster. Veeg naar rechts wat mee moet. Veeg de rest naar links." });
    var balk = el("div", { class: "gc-timer", "aria-hidden": "true" }, el("i"));
    var kaart = el("div", { class: "ts-kaart" }), tas = el("div", { class: "ts-tas", "aria-hidden": "true", text: "🎒" });
    var veld = el("div", { class: "ts-veld", tabindex: "-1" }, tas, kaart);
    var links = el("button", { type: "button", class: "btn ghost", onclick: function () { kies(false); } }, "← Thuis laten"), rechts = el("button", { type: "button", class: "btn", onclick: function () { kies(true); } }, "In de tas →");
    var knoppen = el("div", { class: "gc-row ts-knoppen" }, links, rechts), msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); kaart.textContent = ""; api.aftel(function () { if (uit) return; knoppen.classList.add("aan"); veld.focus({ preventScroll: true }); nieuweDag(); }, veld); } }, "Start!");
    [rooster, balk, veld, knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    kaart.appendChild(el("span", { class: "ts-ic", "aria-hidden": "true", text: "👆" }));
    function nieuweDag() {
      dag++; if (dag >= dagen.length) return einde();
      var d = dagen[dag], mee = [], niet = o.nooit.slice();
      Object.keys(o.vakken).forEach(function (v) { if (d.vakken.indexOf(v) >= 0) mee = mee.concat(o.vakken[v]); else niet = niet.concat(o.vakken[v]); });
      stapel = api.shuffle(api.shuffle(mee).slice(0, 4).concat([0, 1].map(function (i) { return o.altijd[(dag * 2 + i) % o.altijd.length]; })).map(function (x) { return [x, true]; }).concat(api.shuffle(niet).slice(0, 3).map(function (x) { return [x, false]; })));
      rooster.textContent = ""; rooster.appendChild(el("strong", { text: d.naam + ": " })); rooster.appendChild(document.createTextNode(d.vakken.join(" en ")));
      rooster.classList.remove("nieuw"); void rooster.offsetWidth; rooster.classList.add("nieuw"); api.sfx("whoosh");
      volgende();
    }
    function volgende() {
      if (uit) return; if (!stapel.length) return nieuweDag();
      nu = stapel.pop(); bezig = false; totaal++; kaart.className = "ts-kaart"; kaart.style.transform = ""; kaart.textContent = "";
      var tk = TEKENING[nu[0][0].slice(1)]; kaart.appendChild(el("span", { class: "ts-ic", "aria-hidden": "true", html: tk ? "<svg viewBox='0 0 64 64'>" + tk + "</svg>" : nu[0][0] })); kaart.appendChild(el("strong", { "aria-live": "polite", text: nu[0][1] }));
      void kaart.offsetWidth; kaart.classList.add("in"); t0 = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(tijd);
    }
    function tijd(t) {
      if (uit || bezig) return; if (!t0) t0 = t; var p = klem((t - t0) / (MAX - dag * 900), 0, 1);
      balk.firstChild.style.transform = "scaleX(" + (1 - p) + ")"; balk.classList.toggle("krap", p > 0.7); if (p >= 1) return kies(null); raf = requestAnimationFrame(tijd);
    }
    function kies(mee) {
      if (!nu || bezig || uit) return; bezig = true; cancelAnimationFrame(raf);
      var ok = mee === nu[1], kant = mee == null ? 0 : mee ? 1 : -1;
      var n = 0, p = 0;
      if (ok) { goed++; n = R.goed(); p = 10 + Math.min(n - 1, 4) * 2; punten += p; api.plus(mee ? tas : links, (n >= 3 ? n + " op rij! " : "") + "+" + p, n >= 3 ? "reeks" : ""); } else R.fout(kant ? null : kaart);
      kaart.classList.add(ok ? "goed" : "fout"); if (kant) kaart.style.transform = mee ? "translate(38%,60%) scale(.15) rotate(30deg)" : "translate(-130%,10%) rotate(-30deg)";
      if (mee && !api.reduced) { tas.classList.remove("hap"); void tas.offsetWidth; tas.classList.add("hap"); }
      balk.classList.remove("krap"); msg.textContent = ok ? (mee ? "Goed, die gaat mee!" : "Goed, die blijft thuis!") : (mee == null ? "Te laat! " : "") + nu[0][1] + (nu[1] ? " moest mee." : " blijft thuis.");
      wacht = setTimeout(volgende, ok ? 420 : 1300);
    }
    function einde() {
      uit = true; nu = null; knoppen.classList.remove("aan"); links.disabled = rechts.disabled = true; kaart.className = "ts-kaart in"; kaart.style.transform = ""; kaart.textContent = "";
      kaart.appendChild(el("strong", { text: goed + " van " + totaal + " goed" })); var p = goed / totaal; msg.textContent = "Je tas is klaar voor de week."; api.burst(tas, 24); api.done(p >= 0.85 ? 3 : p >= 0.6 ? 2 : 1, { score: punten });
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
    var cv = el("canvas", { tabindex: "-1", class: "rc-veld", role: "img", "aria-label": "Een weg met drie banen. Jij rijdt achter de dief aan." }), x = cv.getContext("2d");
    var pMij = el("i", { class: "rc-mij", text: api.dier }), baan2 = el("div", { class: "rc-stand", "aria-hidden": "true" }, pMij, el("i", { class: "rc-dief", text: "🔔" }));
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Ontwijk alles op de weg. Pak de bliksems voor turbo!" });
    var links = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar links", onclick: function () { stuur(-1); } }, "◀"), rechts = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar rechts", onclick: function () { stuur(1); } }, "▶");
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); knoppen.hidden = false; cv.focus({ preventScroll: true });
      api.aftel(function () { if (uit) return; loopt = true; api.sfx("whoosh"); if (window.Muziek) mz = Muziek(api, "jacht", Muziek.tellen(200, 138, 152), function () { return turbo > 0 ? 1 : 0.6; }); }, doos); } }, "Erachteraan!");
    var knoppen = el("div", { class: "gc-row" }, links, rechts); knoppen.hidden = true;
    var doos = el("div", { class: "rc-doos" }, cv);
    [baan2, doos, knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    /* het mooie beeld komt uit de EduRacer. Lukt laden of 3D niet, dan blijft de tekening in 2D gewoon werken. */
    var drie = null, mz = null, vorig = 0;
    import("./race3d.js?v=20261223e").then(function (m) { if (uit) return; drie = m.maakRace(cv, api.dier, kort); doos.appendChild(drie.cv); }).catch(function () { drie = null; });
    function beeld(dt) {
      if (drie) { var ok = false; try { ok = drie.teken({ weg: weg, snel: snel, mx: mx, dx: dx, ver: ver(), afst: afst, turbo: turbo, klap: klap, dingen: dingen, loopt: loopt && !uit, klaar: uit, echt: vorig }, dt); } catch (e) { console.warn(e); } if (ok) return; drie.weg(); drie = null; }
      teken();
    }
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
          if (d.t === "⚡") { turbo = 1.7; api.sfx("coin"); spetter("#ffe14f"); msg.textContent = "Turbo!"; api.plus(pMij, "Turbo!", "reeks"); }
          else if (turbo > 0) { api.sfx("pop"); spetter("#fff"); msg.textContent = "Je knalt er dwars doorheen!"; }
          else { klap = 0.9; botsingen++; api.sfx("bad"); api.schud(doos, 9); spetter("#ff8d90"); msg.textContent = "Au! Pas op voor zijn rommel."; } } });
      dingen = dingen.filter(function (d) { return !d.weg && d.z > -1; });
      vonk = vonk.filter(function (v) { v.x += v.vx * dt; v.y += v.vy * dt; v.vy += 700 * dt; v.l -= dt * 1.6; return v.l > 0; });
      pMij.style.transform = "translateX(" + (1 - afst / START) * (baan2.clientWidth - 64) + "px)";
      if (afst < 7 || tijd > 80) einde();
    }
    function einde() {
      if (uit) return; uit = true; knoppen.remove(); spetter("#ffe14f"); if (mz) mz.stop(); if (drie) na(performance.now()); else teken(); api.sfx("unlock"); api.burst(cv, 50);
      msg.textContent = tijd > 80 ? "Zijn tank is leeg. Je hebt de dief!" : "Hebbes! Je hebt de dief in " + Math.round(tijd) + " seconden."; api.done(botsingen <= 2 ? 3 : botsingen <= 6 ? 2 : 1, { score: Math.max(10, Math.round((90 - tijd) * 10) - botsingen * 15) });
    }
    /* nog even uitrijden als hij gepakt is */
    function na(t0) { var v0 = t0; (function f(t) { if (!drie || t - t0 > 2500) return; var d = Math.min(0.05, Math.max(0, (t - v0) / 1000)); v0 = t; snel *= 1 - d; weg += snel * VAART * d; beeld(d); raf = requestAnimationFrame(f); })(t0); }
    function lus(t) { if (uit) return; vorig = tv ? (t - tv) / 1000 : 0; var dt = Math.min(0.05, vorig); tv = t; if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (loopt) stap(dt); if (!uit) { beeld(dt); raf = requestAnimationFrame(lus); } }
    vegen(cv, stuur);
    host.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); stuur(-1); } if (e.key === "ArrowRight") { e.preventDefault(); stuur(1); } });
    raf = requestAnimationFrame(lus);
    return function () { uit = true; cancelAnimationFrame(raf); if (mz) mz.stop(); if (drie) { drie.weg(); drie = null; } };
  } });

  /* ================= Ren door de gang: naar het goede lokaal voor de bel =================
     Een gang in perspectief, zoals de echte: oranje deuren rechts, zuilen links. o.lessen = [[vak, lokaal], ...] */
  Quest.game("gang", { titel: "Ren naar je les!", icoon: "🏃", render: function (host, o, api) {
    var el = api.el, lessen = o.lessen, kort = !!api.reduced, lokalen = o.lokalen || lessen.map(function (l) { return l[1]; });
    var les = el("p", { class: "gg-les", "aria-live": "polite", text: "Vier lessen, vier lokalen. Kijk naar het bord en ren door de goede poort." });
    var cv = el("canvas", { tabindex: "-1", class: "rc-veld", role: "img", "aria-label": "Een gang met drie banen. Je rent en ontwijkt spullen." }), x = cv.getContext("2d");
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Ontwijk tassen en bakken. Een schoen geeft vaart." });
    var links = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar links", onclick: function () { stuur(-1); } }, "◀"), rechts = el("button", { type: "button", class: "btn ghost", "aria-label": "Naar rechts", onclick: function () { stuur(1); } }, "▶");
    var knoppen = el("div", { class: "gc-row" }, links, rechts); knoppen.hidden = true;
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () { start.remove(); knoppen.hidden = false; toonLes(); cv.focus({ preventScroll: true }); api.aftel(function () { if (uit) return; loopt = true; api.sfx("whoosh"); }, cv.parentNode); } }, "Rennen!");
    [les, el("div", { class: "gg-doos" }, cv), knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    var R = api.reeks(), traag = 0, flits = 0, flitsKl = "", punten = 0;
    var W = 0, H = 0, n = 0, weg = 0, tijd = 0, snel = 13, mijn = 1, mx = 1, klap = 0, turbo = 0, fout = 0, bots = 0, dingen = [], poort = null, wacht = 1.6, werp = 0.6, loopt = false, uit = false, raf = 0, tv = 0, telt = 0, stapjes = 0;
    var ROMMEL = ["🎒", "🗑️", "🧹", "📚"], BL = 15;
    function maat() { var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    function stuur(r) { if (!loopt || uit) return; var b = klem(mijn + r, 0, 2); if (b !== mijn) { mijn = b; api.sfx("tick"); } }
    function toonLes() { les.textContent = ""; les.appendChild(document.createTextNode("Les " + (n + 1) + ": " + lessen[n][0] + " in ")); les.appendChild(el("strong", { text: lessen[n][1] })); les.classList.remove("nieuw"); void les.offsetWidth; les.classList.add("nieuw"); }
    function P(z) { var s = 1 / (1 + Math.max(-0.6, z) / 9), hor = H * 0.4; return { s: s, v: hor + H * 0.64 * s, p: hor - H * 0.62 * s, h: W * 0.52 * s }; }
    function bx(q, b) { return W / 2 + (b - 1) * q.h * 0.62; }
    /* vlak op een muur: van z1 tot z2, van hoogte a tot b (0 = vloer, 1 = plafond) */
    function muur(kant, z1, z2, a, b, kleur) {
      if (z2 < -4.5) return; var p = P(Math.max(z1, -4.5)), q = P(z2); x.fillStyle = kleur; x.beginPath();
      x.moveTo(W / 2 + kant * p.h * 1.12, p.v - a * (p.v - p.p)); x.lineTo(W / 2 + kant * q.h * 1.12, q.v - a * (q.v - q.p)); x.lineTo(W / 2 + kant * q.h * 1.12, q.v - b * (q.v - q.p)); x.lineTo(W / 2 + kant * p.h * 1.12, p.v - b * (p.v - p.p)); x.fill();
    }
    function vloer(z1, z2, a, b, kleur, boven) {
      if (z2 < -4.5) return; var p = P(Math.max(z1, -4.5)), q = P(z2), k = boven ? "p" : "v"; x.fillStyle = kleur; x.beginPath();
      x.moveTo(W / 2 + a * p.h, p[k]); x.lineTo(W / 2 + a * q.h, q[k]); x.lineTo(W / 2 + b * q.h, q[k]); x.lineTo(W / 2 + b * p.h, p[k]); x.fill();
    }
    function teken() {
      var VER = 95, q = P(VER), i, z; x.fillStyle = "#e9e7e0"; x.fillRect(0, 0, W, H);
      vloer(-4.5, VER, -1.12, 1.12, "#c9b48c"); vloer(-4.5, VER, -1.12, -0.98, "#e9dfc4"); vloer(-4.5, VER, 0.98, 1.12, "#e9dfc4"); vloer(-4.5, VER, -1.12, 1.12, "#f4f3ee", true);
      [-1, 1].forEach(function (k) { muur(k, -4.5, VER, 0.4, 1, k < 0 ? "#dcd9cf" : "#efede6"); muur(k, -4.5, VER, 0, 0.4, k < 0 ? "#8d8672" : "#a59d86"); muur(k, -4.5, VER, 0.36, 0.42, "#20242e"); muur(k, -4.5, VER, 0, 0.05, "#20242e"); });
      x.fillStyle = "#b8b3a5"; x.fillRect(W / 2 - q.h * 1.12, q.p, q.h * 2.24, q.v - q.p); x.fillStyle = "#c23a16"; x.fillRect(W / 2 - q.h * 0.5, q.v - (q.v - q.p) * 0.7, q.h, (q.v - q.p) * 0.7);
      var o0 = weg % BL;
      for (i = Math.floor(VER / BL); i >= -1; i--) {
        z = i * BL - o0;
        vloer(z + 4, z + 8, -0.16, 0.16, "#ffffff", true); vloer(z, z + 0.35, -0.98, 0.98, "rgba(90,70,30,.25)"); vloer(z + BL / 2, z + BL / 2 + 0.35, -0.98, 0.98, "rgba(90,70,30,.25)");
        muur(1, z + 1, z + 5, 0, 0.74, "#20242e"); muur(1, z + 1.35, z + 4.65, 0, 0.7, "#d9531e"); muur(1, z + 3.9, z + 4.25, 0.2, 0.62, "#20242e");
        muur(1, z + 6.3, z + 13.4, 0.47, 0.72, "#c79a34"); muur(1, z + 6.6, z + 13.1, 0.49, 0.7, "#6b2f22"); muur(1, z + 7.2, z + 9, 0.52, 0.67, "#7dd3fc"); muur(1, z + 9.8, z + 12.4, 0.52, 0.67, "#ffd98a");
        muur(-1, z + 9, z + 11, 0, 1, "#f6f4ee"); muur(-1, z + 9, z + 11, 0, 0.42, "#5d5847"); muur(-1, z + 1, z + 7, 0.1, 0.2, "#c79a5b");
      }
      var D = dingen.slice(); if (poort) D.push(poort); D.sort(function (a, b) { return b.z - a.z; });
      D.forEach(function (d) {
        if (d.z < -0.5) return; var p = P(d.z);
        if (d.poort) {
          var hg = (p.v - p.p); d.poort.forEach(function (t, b) {
            var m = bx(p, b), br = p.h * 0.58, y = p.v - hg * 0.78, ho = hg * 0.2; x.globalAlpha = d.z < 4 ? klem(d.z / 4, 0.15, 1) : 1;
            x.fillStyle = ["#2563eb", "#7c3aed", "#0f766e"][b]; x.fillRect(m - br / 2, y, br * 0.05, p.v - y); x.fillRect(m + br * 0.45, y, br * 0.05, p.v - y);
            x.beginPath(); if (x.roundRect) x.roundRect(m - br / 2, y, br, ho, br * 0.06); else x.rect(m - br / 2, y, br, ho); x.fill();
            var lt = Math.min(ho * 0.72, br * 0.9 / (0.68 * Math.max(3, t.length)));   // de tekst past altijd op het bord
            if (lt >= 7) { x.fillStyle = "#fff"; x.font = "800 " + lt + "px Inter, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, m, y + ho * 0.54); } x.globalAlpha = 1;
          }); return;
        }
        var g = p.h * 0.36, m2 = bx(p, d.b); x.fillStyle = d.goed ? "rgba(255,225,80,.6)" : "rgba(0,0,0,.25)"; x.beginPath(); x.ellipse(m2, p.v, g * 0.6, g * 0.16, 0, 0, 7); x.fill();
        x.font = Math.max(6, g) + "px serif"; x.textAlign = "center"; x.textBaseline = "bottom"; x.fillStyle = "#000"; x.fillText(d.t, m2, p.v + g * 0.05);
      });
      var me = P(1.2), hop = loopt && !kort ? Math.abs(Math.sin(stapjes)) * H * 0.035 : 0, mm = bx(me, mx), gr = Math.min(W * 0.2, H * 0.24);
      x.fillStyle = "rgba(0,0,0,.3)"; x.beginPath(); x.ellipse(mm, me.v - H * 0.02, gr * 0.42, gr * 0.1, 0, 0, 7); x.fill();
      x.save(); x.translate(mm, me.v - H * 0.02 - hop); x.rotate((mijn - mx) * 0.25 + (kort ? 0 : Math.sin(stapjes) * 0.07) + (klap > 0 ? Math.sin(tijd * 30) * 0.2 : 0)); x.font = gr + "px serif"; x.textAlign = "center"; x.textBaseline = "bottom"; x.fillStyle = "#000"; x.fillText(api.dier, 0, 0); x.restore();
      if (flits > 0) { x.globalAlpha = Math.min(1, flits) * 0.3; x.fillStyle = flitsKl; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      if (turbo > 0) { x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 3; for (i = 0; i < 6; i++) { var sy = me.v - gr * (0.2 + i * 0.13); x.beginPath(); x.moveTo(mm + (i % 2 ? 1 : -1) * gr * 0.6, sy); x.lineTo(mm + (i % 2 ? 1 : -1) * gr * (0.9 + (i * 7 % 5) / 10), sy + gr * 0.1); x.stroke(); } }
    }
    function maakPoort() { var goed = lessen[n][1], rest = api.shuffle(lokalen.filter(function (l) { return l !== goed; })).slice(0, 2); poort = { z: 62, poort: api.shuffle([goed].concat(rest)) }; dingen = dingen.filter(function (d) { return d.z < 50; }); }
    function stap(dt) {
      flits = Math.max(0, flits - dt * 3); if (traag > 0) { traag -= dt; dt *= 0.3; }   // door de goede poort: heel even langzaam
      tijd += dt; klap = Math.max(0, klap - dt); turbo = Math.max(0, turbo - dt);
      snel += ((klap > 0 ? 5 : (turbo > 0 ? 20 : 13 + n * 1.3)) - snel) * Math.min(1, dt * 4); var d0 = snel * dt; weg += d0; stapjes += d0 * 0.75; mx += (mijn - mx) * Math.min(1, dt * 12);
      if (!poort) { wacht -= dt; if (wacht < 0) maakPoort(); }
      werp -= dt; if (werp < 0 && (!poort || poort.z < 26)) { werp = 0.95; telt++; var b = Math.floor(Math.random() * 3); dingen.push(telt % 5 === 0 ? { z: 62, b: b, t: "👟", goed: true } : { z: 62, b: b, t: ROMMEL[telt % 4] }); }
      dingen.forEach(function (d) { var oud = d.z; d.z -= d0; if (d.weg || oud < 1 || d.z > 2.4 || Math.abs(d.b - mx) > 0.55) return; d.weg = true;
        if (d.goed) { turbo = 1.5; api.sfx("coin"); msg.textContent = "Snelle schoenen!"; flits = 0.6; flitsKl = "#ffe14f"; } else { klap = 0.7; bots++; api.sfx("bad"); msg.textContent = "Oeps, gestruikeld!"; if (!kort) { api.schud(cv, 7); flits = 1; flitsKl = "#fb7185"; } } });
      dingen = dingen.filter(function (d) { return !d.weg && d.z > -1; });
      if (poort) { poort.z -= d0; if (poort.z < 1.6) {
        var kies = poort.poort[Math.round(mx)]; poort = null; wacht = 1.6;
        if (kies === lessen[n][1]) { var rk = R.goed(); punten += 100; api.plus(les, (rk >= 3 ? rk + " op rij! " : "") + "+100", rk >= 3 ? "reeks" : ""); api.plof(les); api.burst(les, 16); if (!kort) { traag = 0.22; flits = 0.8; flitsKl = "#34d399"; } msg.textContent = "Op tijd bij " + lessen[n][0].toLowerCase() + "!"; n++; if (n >= lessen.length) return einde(); toonLes(); }
        else { fout++; R.fout(kort ? null : cv); klap = 0.5; flits = 1; flitsKl = "#fb7185"; msg.textContent = kies + " is het verkeerde lokaal. Je moet naar " + lessen[n][1] + "."; if (fout > 7) return einde(); }
      } }
    }
    function einde() {
      uit = true; knoppen.remove(); flits = 0; teken(); var alles = n >= lessen.length, p = fout * 2 + bots;
      les.textContent = alles ? "Alle lessen gehaald!" : "De bel is gegaan. Je haalde " + n + " van de " + lessen.length + " lessen.";
      msg.textContent = alles ? "Je was overal op tijd." : "Kijk goed naar het bord boven de poort.";
      if (alles) { api.sfx("unlock"); api.burst(cv, 40); }
      api.done(!alles ? 1 : p <= 2 ? 3 : p <= 7 ? 2 : 1, { score: Math.max(0, punten - fout * 25 - bots * 10 + (alles ? Math.max(0, Math.round(80 - tijd)) : 0)) });
    }
    function lus(t) { if (uit) return; var dt = tv ? Math.min(0.05, (t - tv) / 1000) : 0; tv = t; if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (loopt) stap(dt); if (!uit) { teken(); raf = requestAnimationFrame(lus); } }
    vegen(cv, stuur);
    host.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); stuur(-1); } if (e.key === "ArrowRight") { e.preventDefault(); stuur(1); } });
    raf = requestAnimationFrame(lus);
    return function () { uit = true; cancelAnimationFrame(raf); };
  } });

  /* ================= LO: de echte Vellesan Freeride (snowboard/nieuw), in een kort ritje zonder vragen ================= */
  Quest.game("sneeuw", { titel: "Vellesan Freeride", icoon: "🏂", render: function (host, o, api) {
    var el = api.el, SECS = o.seconden || 60, DOEL = o.doel || 5, laag = null, klok = 0, klaar = false;
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Rijd door de oranje V's. Pak er " + DOEL + " in " + SECS + " seconden!" });
    var start = el("button", { type: "button", class: "btn big glow", onclick: open }, "Naar de piste!");
    host.appendChild(el("div", { class: "sn-beeld", "aria-hidden": "true" }, el("span", { text: "🏔️" }), el("b", { text: "🏂" }))); host.appendChild(msg); host.appendChild(start);
    function weg() { clearInterval(klok); if (laag) { laag.remove(); laag = null; } }
    function stop(n) {
      weg(); if (klaar) return; if (n == null) { msg.textContent = "Het snowboarden doet het niet op dit apparaat. Kies een ander spelletje."; start.disabled = true; return; }
      klaar = true; start.remove(); msg.textContent = n >= DOEL ? "Alle " + DOEL + " V's gepakt!" : "De tijd is om. Je hebt " + n + " van de " + DOEL + " V's."; api.done(n >= DOEL ? 3 : n >= DOEL / 2 ? 2 : 1);
    }
    function open() {
      var f = el("iframe", { class: "sn-frame", title: "Vellesan Freeride: snowboarden", src: "../snowboard/nieuw/index.html?set=g1&vragen=0&kwaliteit=laag&letters=" + DOEL }), t0 = Date.now(), reed = 0, n = 0, vol = 0;
      var terug = el("button", { type: "button", class: "btn ghost small", onclick: function () { if (reed && Date.now() - reed > 15000) stop(n); else weg(); } }, "← Stoppen");
      var vs = []; for (var i = 0; i < DOEL; i++) vs.push(el("i", { text: "V" }));
      var stand = el("div", { class: "sn-vs", role: "img", "aria-label": "0 van " + DOEL + " V's gepakt" }, vs);
      var laad = el("div", { class: "sn-laad", role: "status" }, el("b", { "aria-hidden": "true", text: "🏂" }), el("strong", { text: "De piste wordt klaargemaakt..." }), el("span", { text: "Rijd zo door de oranje V's." }), el("i", { "aria-hidden": "true" }));
      laag = el("div", { class: "sn-laag" }, el("div", { class: "sn-kop" }, terug, stand), el("div", { class: "sn-vak" }, f, laad)); (host.closest(".modal") || document.body).appendChild(laag);
      /* het spel staat op dezelfde site, dus we mogen meekijken: zelf starten, de klok korter zetten en stoppen als alle V's gepakt zijn */
      klok = setInterval(function () {
        var w, g; try { w = f.contentWindow; g = w && w.__poederrit; } catch (e) { return stop(null); }
        try {
          if (!g || !w.__klaar) { if (Date.now() - t0 > 40000 || (w && w.document && w.document.getElementById("oudLink") && !w.document.getElementById("oudLink").hidden)) stop(null); return; }
          var s = g.staat();
          if (!reed) { if (s === "start") { g.start(); g.spel().klok = SECS; reed = Date.now(); f.focus(); laad.classList.add("weg"); setTimeout(function () { laad.remove(); }, 450); } return; }
          n = g.letters().pak; vs.forEach(function (v, k) { v.classList.toggle("aan", k < n); }); stand.setAttribute("aria-label", n + " van " + DOEL + " V's gepakt");
          if (n >= DOEL) { if (!vol) { vol = Date.now(); api.sfx("unlock"); } else if (Date.now() - vol > 1100) stop(n); return; }
          if (s === "spel") { if (Date.now() - reed > (SECS + 40) * 1000) stop(n); }
          else if (s === "eind") stop(n);
        } catch (e) { stop(reed ? n : null); }
      }, 200);
    }
    return function () { klaar = true; weg(); };
  } });
})();
