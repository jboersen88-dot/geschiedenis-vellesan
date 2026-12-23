/* Missie Vellesan: dansen. De muziek wordt hier zelf gemaakt met WebAudio: geen bestanden, geen rechten van anderen.
   Muziek(api, lied) speelt een lied op een vaste rij tellen; de spellen lezen dezelfde tellen, dus beeld en geluid lopen gelijk. */
(function () {
  "use strict";
  var Quest = window.Quest, klem = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* akkoorden en melodie in halve tonen vanaf de grondtoon; melodie: 8 achtsten per maat, null = rust */
  var LIED = {
    vloer: { grond: 220, akkoorden: [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], melodie: [
      [12, null, 12, 15, null, 14, 12, null], [12, null, 15, 19, null, 15, 12, null], [15, null, 15, 19, null, 22, 19, null], [17, 14, null, 14, 17, null, 19, 17]] },
    jacht: { grond: 164.8, akkoorden: [[0, 3, 7], [0, 3, 7], [-4, 0, 3], [-2, 2, 5]], melodie: [
      [12, 12, null, 15, 12, null, 10, 12], [12, 12, null, 17, 15, null, 12, 10], [8, 8, null, 12, 15, null, 12, 8], [10, 10, null, 14, 17, null, 14, 10]] },
    show: { grond: 196, akkoorden: [[0, 3, 7], [5, 8, 12], [-4, 0, 3], [-2, 2, 5]], melodie: [
      [19, null, 19, 17, 15, null, 12, null], [17, null, 20, 17, null, 15, 12, null], [15, 15, null, 12, 15, null, 19, null], [14, null, 17, null, 14, 10, 12, null]] }
  };

  /* tijden[n] = moment van tel n in seconden na de start. laag() geeft hoe vol de muziek klinkt (0 tot 1). */
  function Muziek(api, lied, tijden, laag) {
    var g = api.geluid(), L = LIED[lied], t0 = performance.now() + 250, n = 0, tik = 0, bus = null, ruis = null, uit = false;
    if (g) {
      var a = g.ctx; bus = a.createGain(); bus.gain.value = 0.85; bus.connect(g.uit);
      ruis = a.createBuffer(1, a.sampleRate / 2, a.sampleRate); var d = ruis.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var vertraging = g ? klem(g.ctx.outputLatency || g.ctx.baseLatency || 0, 0, 0.3) : 0;
    function toon(t, f, duur, soort, vol, filter, naar) {
      var o = g.ctx.createOscillator(), v = g.ctx.createGain(), lp = g.ctx.createBiquadFilter();
      o.type = soort; o.frequency.setValueAtTime(f, t); if (naar) o.frequency.exponentialRampToValueAtTime(naar, t + duur);
      lp.type = "lowpass"; lp.frequency.setValueAtTime(filter, t); lp.frequency.exponentialRampToValueAtTime(Math.max(120, filter * 0.35), t + duur);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t + duur);
      o.connect(lp); lp.connect(v); v.connect(bus); o.start(t); o.stop(t + duur + 0.03);
    }
    function tss(t, duur, vol, hoog) {
      var s = g.ctx.createBufferSource(), v = g.ctx.createGain(), f = g.ctx.createBiquadFilter(); s.buffer = ruis; f.type = hoog ? "highpass" : "bandpass"; f.frequency.value = hoog || 1700; f.Q.value = 0.8;
      v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + duur); s.connect(f); f.connect(v); v.connect(bus); s.start(t, Math.random() * 0.2, duur + 0.02);
    }
    function speelTel(k, t, dt) {   // alles wat in tel k klinkt; dt = duur van de tel
      var maat = Math.floor(k / 4), tel = k % 4, vol = laag ? laag() : 1, intro = maat === 0, slot = k >= tijden.length - 5;
      var ak = L.akkoorden[(maat + 3) % 4], f = function (h) { return L.grond * Math.pow(2, h / 12); };
      if (slot && tel) return;
      toon(t, 150, 0.24, "sine", 0.95, 900, 42);                                  // basdrum
      if (slot) { ak = L.akkoorden[0]; ak.concat([12]).forEach(function (h) { toon(t, f(h), 1.8, "sawtooth", 0.16, 2600); }); toon(t, f(-12), 1.6, "triangle", 0.5, 700); tss(t, 0.9, 0.25, 5000); return; }
      if (tel % 2) tss(t, 0.17, 0.5);                                             // klap
      tss(t + dt / 2, 0.06, 0.2, 7500); if (!intro) { tss(t, 0.03, 0.09, 8000); tss(t + dt * 0.75, 0.03, 0.08, 8000); }
      if (intro) { toon(t, f(tel === 3 ? 24 : 12), 0.09, "square", 0.1, 3000); return; }
      toon(t, f(ak[0] - 24), dt * 0.42, "sawtooth", 0.42, 620); toon(t + dt / 2, f(ak[0] - 12), dt * 0.36, "sawtooth", 0.3, 760);   // bas
      if (vol > 0.2) ak.forEach(function (h) { [0.997, 1.004].forEach(function (z) { toon(t + dt / 2, f(h) * z, dt * 0.42, "sawtooth", 0.075, 2400); }); });
      [0, 1].forEach(function (b) { var m = L.melodie[(maat + 3) % 4][tel * 2 + b]; if (m != null && vol > 0.45) { toon(t + b * dt / 2, f(m), dt * 0.44, "square", 0.13, 3200); toon(t + b * dt / 2 + dt * 0.75, f(m), dt * 0.3, "square", 0.035, 2000); } });
      if (vol > 0.8) [0, 1, 2, 3].forEach(function (b) { toon(t + b * dt / 4, f(ak[b % 3] + 24), dt * 0.2, "triangle", 0.09, 5000); });
    }
    function plan() {
      if (uit || !g) return; var nu = performance.now();
      while (n < tijden.length - 1 && t0 + tijden[n] * 1000 - nu < 320) {
        var over = (t0 + tijden[n] * 1000 - nu) / 1000; if (over > -0.05 && g.ctx.state === "running") speelTel(n, g.ctx.currentTime + Math.max(0, over), tijden[n + 1] - tijden[n]); n++;
      }
    }
    plan(); tik = setInterval(plan, 70);
    return {
      nu: function () { return (performance.now() - t0) / 1000 - vertraging; },
      stop: function () { if (uit) return; uit = true; clearInterval(tik); if (bus) { try { bus.gain.setTargetAtTime(0.0001, g.ctx.currentTime, 0.06); } catch (e) {} setTimeout(function () { bus.disconnect(); }, 500); } }
    };
  }
  function rijTellen(aantal, van, tot) { var t = [0]; for (var k = 0; k < aantal; k++) t.push(t[k] + 60 / (van + (tot - van) * k / aantal)); return t; }

  /* ================= Op de dansvloer =================
     Spring op de tegel die oplicht, precies als de ring dicht is. De ring is altijd dicht op de tel van de muziek. */
  Quest.game("dans", { titel: "Op de dansvloer", icoon: "💃", render: function (host, o, api) {
    var el = api.el, N = o.stappen || 24, waar = 4, aan = -1, i = 0, punten = 0, raak = 0, reeks = 0, licht0 = 0, dicht = 0, ended = false, wacht = 0, pols = 0, mz = null;
    var T = api.reduced ? rijTellen(N * 2 + 9, 84, 84) : rijTellen(N * 2 + 9, 100, 122);
    var count = el("p", { class: "gc-count", text: N + " danspassen op de maat" });
    var tegels = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return el("button", { type: "button", class: "dv-tegel", "aria-label": "Tegel rij " + (Math.floor(k / 3) + 1) + ", kolom " + (k % 3 + 1), onpointerdown: function (e) { e.preventDefault(); stap(k); }, onclick: function (e) { if (!e.detail) stap(k); } }, el("i", { "aria-hidden": "true" })); });
    var dier = el("b", { text: api.dier }), danser = el("span", { class: "dv-danser", "aria-hidden": "true" }, dier);
    var vloer = el("div", { class: "dv-vloer" }, tegels, danser);
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: "Een tegel licht op. Tik erop als de ring precies dicht is." });
    var start = el("button", { type: "button", class: "btn big glow", onclick: function () {
      start.remove(); msg.textContent = "Luister naar de beat..."; tegels[4].focus({ preventScroll: true });
      mz = Muziek(api, "vloer", T, function () { return reeks >= 5 ? 1 : reeks >= 1 || i < 3 ? 0.6 : 0.3; }); plan(volgende, T[2]); klop(0);
    } }, "Start de muziek!");
    [count, el("div", { class: "dv-doos" }, vloer), msg, start].forEach(function (n) { host.appendChild(n); });
    zet(4);
    function plan(f, t) { clearTimeout(wacht); wacht = setTimeout(f, Math.max(0, (t - mz.nu()) * 1000)); }
    function klop(k) { if (ended || api.reduced || k > N * 2 + 4) return; pols = setTimeout(function () { if (dier.animate) dier.animate([{ transform: "scale(1.14)" }, { transform: "none" }], { duration: 260, easing: "ease-out" }); klop(k + 1); }, Math.max(0, (T[k] - mz.nu()) * 1000)); }
    function zet(k) { waar = k; danser.style.transform = "translate(" + (k % 3) * 100 + "%," + Math.floor(k / 3) * 100 + "%)"; danser.classList.remove("hop"); void danser.offsetWidth; danser.classList.add("hop"); }
    function volgende() {
      if (ended) return;
      if (i >= N) return finish();
      var k; do { k = Math.floor(Math.random() * 9); } while (k === waar);
      licht0 = mz.nu(); dicht = T[4 + i * 2]; aan = k; i++;
      count.textContent = "Pas " + i + " van " + N + " · " + punten + " punten";
      tegels[k].style.setProperty("--duur", Math.max(200, (dicht - licht0) * 1000) + "ms"); tegels[k].classList.add("aan");
      plan(function () { af(k, "mis"); reeks = 0; msg.textContent = "Te laat!"; api.plus(tegels[k], "Te laat", "fout"); volgende(); }, dicht + 0.25);
    }
    function af(k, hoe) { aan = -1; tegels[k].classList.remove("aan"); tegels[k].classList.add(hoe); setTimeout(function () { tegels[k].classList.remove(hoe); }, 220); }
    function stap(k) {
      if (ended || aan < 0) return;
      if (k !== aan) { reeks = 0; api.sfx("bad"); api.schud(tegels[k], 5); msg.textContent = "Niet die! Kijk waar het licht is."; return; }
      var top = Math.abs(mz.nu() - dicht) < 0.17;
      punten += top ? 2 : 1; raak++; reeks++; zet(k); af(k, top ? "top" : "goed"); if (top) api.burst(tegels[k], 8);
      api.plus(tegels[k], reeks >= 5 && reeks % 5 === 0 ? reeks + " op rij!" : top ? "+2" : "+1", top || reeks % 5 === 0 ? "reeks" : ""); api.plof(dier);
      msg.textContent = top ? "Precies op de maat!" : "Goed! Wacht tot de ring dicht is.";
      plan(volgende, dicht + 0.26);
    }
    var pijl = { ArrowUp: -3, ArrowDown: 3, ArrowLeft: -1, ArrowRight: 1 };
    host.addEventListener("keydown", function (e) {
      var k = tegels.indexOf(document.activeElement), d = pijl[e.key]; if (k < 0 || !d) return;
      e.preventDefault(); if (Math.abs(d) === 1 && Math.floor((k + d) / 3) !== Math.floor(k / 3)) return;
      if (tegels[k + d]) tegels[k + d].focus();
    });
    function finish() {
      if (ended) return; ended = true; clearTimeout(pols);
      count.textContent = raak + " van " + N + " passen goed"; msg.textContent = "Applaus! Je hebt " + punten + " punten.";
      danser.classList.add("buig"); api.burst(vloer, 40);
      wacht = setTimeout(function () { mz.stop(); api.done(punten >= N * 1.4 ? 3 : raak >= N / 2 ? 2 : 1, { score: punten }); }, 1900);
    }
    return function () { ended = true; clearTimeout(wacht); clearTimeout(pols); if (mz) mz.stop(); };
  } });

  /* ================= Doe de danser na =================
     Een danser doet elke move één maat lang voor. Met de telefoon in je hand meten we hoe je beweegt:
     op en neer, opzij, of juist stil. Op een iPad, laptop of zonder sensor veeg je of druk je op een pijl. */
  // hoeken: 0 = naar beneden, plus = naar rechts op het scherm. a = armen [boven, onder], b = benen [boven, onder]
  var MOVES = {
    rust: { a: [[-38, 28], [38, -28]], b: [[-12, -4], [12, 4]], t: 0, x: 0, y: 0 },
    op: { woord: "Omhoog!", pijl: "⬆", a: [[-152, -172], [152, 172]], b: [[-9, -3], [9, 3]], t: 0, x: 0, y: -9 },
    neer: { woord: "Omlaag!", pijl: "⬇", a: [[-50, 12], [50, -12]], b: [[-68, 24], [68, -24]], t: 0, x: 0, y: 0 },
    links: { woord: "Naar links!", pijl: "⬅", a: [[-112, -100], [-62, -96]], b: [[-34, 2], [27, 24]], t: -13, x: -13, y: 0 },
    rechts: { woord: "Naar rechts!", pijl: "➡", a: [[62, 96], [112, 100]], b: [[-27, -24], [34, -2]], t: 13, x: 13, y: 0 },
    stil: { woord: "Bevries!", pijl: "✋", a: [[-48, 62], [142, 146]], b: [[-15, -5], [32, 16]], t: 7, x: 0, y: 0 }
  };
  function meng(p, q, k) {
    var f = function (u, v) { return u + (v - u) * k; }, r = function (u, v) { return [f(u[0], v[0]), f(u[1], v[1])]; };
    return { a: [r(p.a[0], q.a[0]), r(p.a[1], q.a[1])], b: [r(p.b[0], q.b[0]), r(p.b[1], q.b[1])], t: f(p.t, q.t), x: f(p.x, q.x), y: f(p.y, q.y) };
  }
  /* de danser: x, y = plek van de voeten, h = hoogte. plat = klein plaatje in één kleur */
  function danserTeken(c, P, x, y, h, dier, plat) {
    var u = h / 100, R = Math.PI / 180, punt = function (p, hoek, l) { return [p[0] + Math.sin(hoek * R) * l * u, p[1] + Math.cos(hoek * R) * l * u]; };
    var been = P.b.map(function (b) { return Math.cos(b[0] * R) * 19 + Math.cos(b[1] * R) * 19; }), heup = [x + P.x * u, y - (Math.max(been[0], been[1]) + 3) * u + P.y * u];
    var nek = punt(heup, 180 - P.t, 27), sch = [[nek[0] - 9 * u, nek[1] + 2 * u], [nek[0] + 9 * u, nek[1] + 2 * u]], hp = [[heup[0] - 5 * u, heup[1]], [heup[0] + 5 * u, heup[1]]];
    var armen = P.a.map(function (a, i) { var e = punt(sch[i], a[0], 14); return [sch[i], e, punt(e, a[1], 14)]; }), benen = P.b.map(function (b, i) { var k = punt(hp[i], b[0], 19); return [hp[i], k, punt(k, b[1], 19)]; });
    c.lineCap = c.lineJoin = "round";
    function lijn(l, kleur, br) { c.strokeStyle = kleur; c.lineWidth = br * u; c.beginPath(); l.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
    function lijf(kleur, extra) { c.fillStyle = c.strokeStyle = kleur; c.lineWidth = (7 + extra) * u; c.beginPath(); c.moveTo(sch[0][0], sch[0][1]); c.lineTo(sch[1][0], sch[1][1]); c.lineTo(hp[1][0], hp[1][1]); c.lineTo(hp[0][0], hp[0][1]); c.closePath(); c.fill(); c.stroke(); }
    var kop = punt(nek, 180 - P.t, 13);
    if (plat) { benen.concat(armen).forEach(function (l) { lijn(l, plat, 9); }); lijf(plat, 0); c.beginPath(); c.arc(kop[0], kop[1], 9 * u, 0, 7); c.fillStyle = plat; c.fill(); return; }
    benen.concat(armen).forEach(function (l) { lijn(l, "#fff", 13); }); lijf("#fff", 5);
    benen.forEach(function (l) { lijn(l, "#21409a", 8.5); lijn([l[2], [l[2][0] + (l === benen[0] ? -4 : 4) * u, l[2][1]]], "#ffe14f", 6.5); });
    lijf("#e50063", 0); armen.forEach(function (l) { lijn([l[0], l[1]], "#e50063", 8); lijn([l[1], l[2]], "#f7c9a3", 6.5); });
    var hand = armen[1][2]; c.beginPath(); c.arc(hand[0], hand[1], 6.5 * u, 0, 7); c.fillStyle = "#ffe14f"; c.fill();
    c.save(); c.translate(hand[0], hand[1]); c.rotate(-P.a[1][1] * R); c.fillStyle = "#111827"; c.fillRect(-3.5 * u, -3 * u, 7 * u, 13 * u); c.fillStyle = "#7dd3fc"; c.fillRect(-2.5 * u, -1.5 * u, 5 * u, 9 * u); c.restore();
    c.font = 25 * u + "px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(dier, kop[0], kop[1]);
  }

  Quest.game("dansmee", { titel: "Doe de danser na", icoon: "🕺", render: function (host, o, api) {
    var el = api.el, kort = !!api.reduced, ZIN = o.moves || ["op", "neer", "op", "stil", "links", "rechts", "links", "stil", "op", "links", "neer", "rechts", "stil", "rechts", "op", "stil"], N = ZIN.length;
    var T = rijTellen(N * 4 + 9, kort ? 92 : 108, kort ? 92 : 118);
    /* alleen een telefoon houd je in je hand. Een iPad is te groot om mee te zwaaien. */
    var vinger = window.matchMedia && matchMedia("(pointer:coarse)").matches, telefoon = vinger && Math.min(screen.width, screen.height) < 600 && !!window.DeviceMotionEvent, voelt = false;
    var cv = el("canvas", { class: "dm-veld", tabindex: "-1", role: "img", "aria-label": "Een danser op een podium. Onderin zie je de volgende moves." }), c = cv.getContext("2d");
    var msg = el("p", { class: "g-msg", "aria-live": "polite", text: telefoon ? "Hou je telefoon goed vast en dans mee. Bij Bevries sta je stil!" : (vinger ? "Veeg" : "Druk op de pijl") + " in de richting van de move, op de maat. Bij Bevries doe je niks!" });
    var knoppen = el("div", { class: "gc-row dm-pijlen" }, ["links", "op", "neer", "rechts"].map(function (m) { return el("button", { type: "button", class: "btn ghost", "aria-label": MOVES[m].woord.replace("!", ""), onpointerdown: function (e) { e.preventDefault(); doe(m); }, onclick: function (e) { if (!e.detail) doe(m); } }, MOVES[m].pijl + "\uFE0E"); }));
    knoppen.hidden = true;
    var start = el("button", { type: "button", class: "btn big glow", onclick: begin }, "Start de show!");
    [cv, knoppen, msg, start].forEach(function (n) { host.appendChild(n); });
    var W = 0, H = 0, mz = null, uit = false, raf = 0, klaar = false, nr = -1, punten = 0, reeks = 0, gedaan = null, fout = false, som = null, zw = null, stopSensor = null, geroepen = -1, uitslag = "", uitslagT = -9, van = null, laatste = 0;
    function maat() { var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); }
    function begin() {
      start.remove(); cv.focus({ preventScroll: true });
      if (telefoon) { stopSensor = api.motion(voel); setTimeout(function () { if (!uit && !voelt) zonder(); }, 1800); } else zonder();
      mz = Muziek(api, "show", T, function () { return reeks >= 4 ? 1 : reeks >= 1 || nr < 2 ? 0.6 : 0.3; });
    }
    function zonder() { telefoon = false; knoppen.hidden = false; msg.textContent = vinger ? "Veeg of tik op de pijl, precies op de maat." : "Druk op de pijltjes, precies op de maat."; }
    function maatNr(t) { for (var k = 0; k <= N; k++) if (t < T[(k + 1) * 4 + 4] - 0.12) return t < T[4] - 0.3 ? -1 : k; return N; }
    /* de sensor: haal de zwaartekracht eruit, dan blijft over hoe hard je op en neer of opzij beweegt */
    function voel(m) {
      voelt = true; if (!zw) { zw = [m.x, m.y, m.z]; return; }
      zw = [zw[0] * 0.92 + m.x * 0.08, zw[1] * 0.92 + m.y * 0.08, zw[2] * 0.92 + m.z * 0.08];
      var l = Math.hypot(zw[0], zw[1], zw[2]) || 1, d = [m.x - zw[0], m.y - zw[1], m.z - zw[2]], v = (d[0] * zw[0] + d[1] * zw[1] + d[2] * zw[2]) / l, alles = Math.hypot(d[0], d[1], d[2]);
      if (!som || !mz || nr < 0 || nr >= N) return;
      if (ZIN[nr] === "stil" && mz.nu() < T[4 + nr * 4 + 1] + 0.15) return;   // even tijd om stil te gaan staan
      som.n++; som.v += Math.abs(v); som.z += Math.sqrt(Math.max(0, alles * alles - v * v)); som.a += alles;
    }
    function doe(m) {
      if (uit || !mz || nr < 0 || nr >= N || gedaan != null) return; var wil = ZIN[nr], t = mz.nu(), b = 4 + nr * 4;
      if (m !== wil) { fout = true; toon("Oeps!", "#fb7185"); api.sfx("tick"); return; }
      gedaan = [0, 1, 2, 3].some(function (k) { return Math.abs(t - T[b + k]) < 0.16; }) && !fout ? 3 : 2; toon(gedaan === 3 ? "Perfect!" : "Goed!", gedaan === 3 ? "#ffe14f" : "#34d399"); api.burst(cv, gedaan === 3 ? 12 : 5);
    }
    function toon(w, kl) { uitslag = [w, kl]; uitslagT = mz ? mz.nu() : 0; msg.textContent = w; }
    function sluitMaat() {
      if (nr < 0 || nr >= N) return; var m = ZIN[nr], p = gedaan || 0;
      if (telefoon && voelt && som.n > 8) {
        var a = som.a / som.n, r = som.v / (som.v + som.z + 0.001), kan = m === "stil" ? (a < 1.3 ? 3 : a < 2.6 ? 2 : 0) : a < 2 ? 0 : a < 3 ? 1 : (m === "op" || m === "neer" ? r > 0.42 : r < 0.62) ? 3 : 2;
        p = Math.max(p, kan);
      } else if (m === "stil") p = fout ? 0 : 3;
      if (gedaan == null) toon(p === 3 ? "Perfect!" : p === 2 ? "Goed!" : p === 1 ? "Doe het groter!" : m === "stil" ? "Stil staan!" : "Gemist!", p === 3 ? "#ffe14f" : p ? "#34d399" : "#fb7185");
      punten += p; reeks = p >= 2 ? reeks + 1 : 0; if (p === 3 && gedaan == null) api.burst(cv, 10);
    }
    function einde() {
      if (klaar) return; klaar = true; knoppen.hidden = true; if (stopSensor) stopSensor(); var deel = punten / (N * 3); api.burst(cv, 40);
      msg.textContent = "Wat een show! " + punten + " van " + N * 3 + " punten."; setTimeout(function () { if (uit) return; mz.stop(); api.done(deel >= 0.75 ? 3 : deel >= 0.4 ? 2 : 1, { score: punten }); }, 1600);
    }
    function lus(ts) {
      if (uit) return; raf = requestAnimationFrame(lus); if (kort && ts - laatste < 60) return; laatste = ts;
      if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (!W) return;
      var t = mz ? mz.nu() : -1, m = mz ? maatNr(t) : -1;
      if (mz && m !== nr) { sluitMaat(); nr = m; gedaan = null; fout = false; som = { n: 0, v: 0, z: 0, a: 0 }; if (nr >= N) einde(); }
      /* de naam van de volgende move wordt vlak van tevoren geroepen: je kijkt niet steeds naar je telefoon */
      var vlg = Math.min(N, Math.max(0, nr + 1)); if (mz && vlg < N && geroepen < vlg && t > T[4 + vlg * 4] - 0.75) { geroepen = vlg; if (api.geluid()) api.speak(MOVES[ZIN[vlg]].woord); }
      teken(t);
    }
    function teken(t) {
      var k = 0; while (k < T.length - 2 && T[k + 1] < t) k++; var fase = mz && t > 0 ? k + (t - T[k]) / (T[k + 1] - T[k]) : 0, tel = fase - Math.floor(fase), puls = mz && !kort ? Math.pow(1 - tel, 3) : 0.3;
      var beat = fase - 4, b = Math.floor((beat + 0.6) / 4), in_ = beat - b * 4, M = mz && b >= 0 && b < N ? ZIN[b] : null, ijs = M === "stil" && in_ > -0.2 && in_ < 3.4, vloerY = H * 0.74;
      var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, ijs ? "#0c4a6e" : "#2a0a52"); bg.addColorStop(0.7, ijs ? "#0ea5e9" : "#8b1a7c"); bg.addColorStop(1, "#1a0733"); c.fillStyle = bg; c.fillRect(0, 0, W, H);
      ["#ffe14f", "#00c2ff", "#ff5fa8", "#34d399"].forEach(function (kl, i) {   // schijnwerpers
        var x = W * (0.12 + i * 0.253), dr = ijs || kort ? 0.15 * (i - 1.5) : Math.sin(fase * 0.8 + i * 1.7) * 0.32; c.globalAlpha = 0.13 + puls * 0.14; c.fillStyle = kl; c.beginPath(); c.moveTo(x, -4); c.lineTo(x + Math.tan(dr - 0.13) * vloerY, vloerY); c.lineTo(x + Math.tan(dr + 0.13) * vloerY, vloerY); c.fill(); });
      c.globalAlpha = 1;
      for (var v = 0; v < 8; v++) { c.fillStyle = (v + Math.floor(fase)) % 2 ? "#ff5fa8" : "#6d69ae"; c.globalAlpha = 0.35 + puls * 0.4; c.beginPath(); c.moveTo(W / 2 + (v - 4) * W * 0.13, vloerY - 6); c.lineTo(W / 2 + (v - 3) * W * 0.13, vloerY - 6); c.lineTo(W / 2 + (v - 3) * W * 0.19, vloerY + H * 0.05); c.lineTo(W / 2 + (v - 4) * W * 0.19, vloerY + H * 0.05); c.fill(); }
      c.globalAlpha = 1;
      /* de pose komt precies op tel 1 en tel 3; bij Bevries blijft de danser staan */
      var kr = 0; if (M) { var f = in_; if (M === "stil") kr = f < 0 ? klem(1 + f / 0.5, 0, 1) : f < 3.2 ? 1 : klem((3.6 - f) / 0.4, 0, 1); else { f = f < -0.6 ? 9 : f >= 1.4 ? f - 2 : f; kr = f < 0 ? klem(1 + f / 0.5, 0, 1) : f < 0.8 ? 1 : klem(1 - (f - 0.8) / 0.55, 0.12, 1); } kr = kr * kr * (3 - 2 * kr); }
      var P = meng(MOVES.rust, MOVES[M || "rust"], kr); if (!ijs && !kort) P.y += Math.abs(Math.sin(fase * Math.PI)) * -4 * (1 - kr * 0.6);
      c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(W / 2, vloerY + 3, H * 0.13, H * 0.018, 0, 0, 7); c.fill();
      danserTeken(c, P, W / 2, vloerY, H * 0.5, api.dier);
      if (ijs) { c.font = H * 0.07 + "px sans-serif"; c.textAlign = "center"; [[0.2, 0.3], [0.8, 0.26], [0.14, 0.58], [0.86, 0.55]].forEach(function (q) { c.fillText("❄️", W * q[0], H * q[1]); }); }
      /* onderbalk: de volgende moves schuiven naar de cirkel */
      var by = H * 0.8, bh = H - by, hx = bh * 0.72; c.fillStyle = "rgba(7,11,24,.72)"; c.fillRect(0, by, W, bh); c.lineWidth = 3; c.strokeStyle = "#ffe14f"; c.fillStyle = "rgba(255,225,79," + (0.12 + puls * 0.25) + ")"; c.beginPath(); c.arc(hx, by + bh / 2, bh * 0.46, 0, 7); c.fill(); c.stroke();
      var stapX = Math.max(bh * 1.35, W / 3.6);
      for (var j = Math.max(0, b); j < Math.min(N, Math.max(0, b) + 5); j++) { var px = hx + Math.max(0, j * 4 - beat) / 4 * stapX; if (px > W + bh) continue; danserTeken(c, MOVES[ZIN[j]], px, by + bh * 0.9, bh * 0.78, "", ZIN[j] === "stil" ? "#7dd3fc" : j === b ? "#ffe14f" : "#fff"); }
      c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
      function woord(w, y, gr, kl) { c.font = "800 " + gr + "px Inter, sans-serif"; c.lineWidth = gr * 0.2; c.strokeStyle = "rgba(7,11,24,.75)"; c.strokeText(w, W / 2, y); c.fillStyle = kl; c.fillText(w, W / 2, y); }
      if (mz && t < T[4] - 0.3 && t > 0) woord(String(Math.max(1, 4 - Math.floor(fase))), H * 0.11, H * 0.13, "#fff"); else if (M) woord(MOVES[M].woord, H * 0.09, H * 0.085, ijs ? "#e0f2fe" : "#fff");
      var oud = t - uitslagT; if (uitslag && oud >= 0 && oud < 0.8 && mz) { c.globalAlpha = klem((0.8 - oud) / 0.25, 0, 1); woord(uitslag[0], H * 0.19 - (kort ? 0 : oud * 10), H * 0.075 * (kort ? 1 : 1 + Math.max(0, 0.15 - oud)), uitslag[1]); c.globalAlpha = 1; }
    }
    cv.addEventListener("pointerdown", function (e) { van = [e.clientX, e.clientY]; });
    cv.addEventListener("pointermove", function (e) { if (!van) return; var dx = e.clientX - van[0], dy = e.clientY - van[1]; if (Math.max(Math.abs(dx), Math.abs(dy)) < 34) return; van = null; doe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "rechts" : "links") : dy > 0 ? "neer" : "op"); });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { van = null; }); });
    host.addEventListener("keydown", function (e) { var m = { ArrowUp: "op", ArrowDown: "neer", ArrowLeft: "links", ArrowRight: "rechts" }[e.key]; if (!m || !mz) return; e.preventDefault(); if (!e.repeat) doe(m); });
    raf = requestAnimationFrame(lus);
    return function () { uit = true; cancelAnimationFrame(raf); if (stopSensor) stopSensor(); if (mz) mz.stop(); if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {} };
  } });
  Muziek.tellen = rijTellen; window.Muziek = Muziek;
  window.Danser = { teken: danserTeken, moves: MOVES, meng: meng };
})();
