/* Raak het doel (getal), Liftbaas (lift) en Vallende woorden (typen). Contract: GAMES.md */
(function () {
  "use strict";
  if (!window.Quest) return;
  function klem(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function heel(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function uitBack(t) { var s = 1.70158; t -= 1; return t * t * ((s + 1) * t + s) + 1; }
  function uitKub(t) { return 1 - Math.pow(1 - t, 3); }
  /* het spel vult precies de ruimte die over is in het venster: nooit scrollen */
  function passend(host, wrap, min) {
    var weg = false, ro = null, box = host.closest ? host.closest(".modal-box") : null;
    function meet() { if (weg) return; wrap.style.height = "0px"; wrap.style.height = Math.max(min, host.clientHeight) + "px"; }
    meet(); var r1 = requestAnimationFrame(meet), t1 = setTimeout(meet, 400);
    window.addEventListener("resize", meet);
    if (window.ResizeObserver && box) { ro = new ResizeObserver(meet); ro.observe(box); }
    return function () { weg = true; cancelAnimationFrame(r1); clearTimeout(t1); window.removeEventListener("resize", meet); if (ro) ro.disconnect(); };
  }
  function klok() {
    var lijst = [], weg = false;
    return { later: function (f, ms) { lijst.push(setTimeout(function () { if (!weg) f(); }, ms)); }, stop: function () { weg = true; lijst.forEach(clearTimeout); } };
  }
  function rond(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  var KOP = "Fraunces, Georgia, serif", TXT = "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif";

  /* ================= Raak het doel: een katapult op de getallenlijn =================
     Trek naar achteren en laat los. De bal landt op de lijn. Je ziet waar: schiet dan harder of zachter. */
  Quest.game("getal", { titel: "Raak het doel", icoon: "🎯", render: function (host, o, api) {
    var el = api.el, kort = !!api.reduced, rk = api.reeks(), K = klok();
    var MAX = 20, BEREIK = 22, G = 26, HOEK = 50 * Math.PI / 180, COS = Math.cos(HOEK), SIN = Math.sin(HOEK), TAN = Math.tan(HOEK);
    var cv = el("canvas", { class: "rk-veld", role: "img", "aria-label": "Een schoolbord met een getallenlijn van 0 tot 20. Links staat een katapult." }), c = cv.getContext("2d");
    var schuif = el("input", { type: "range", min: "0", max: "100", step: "1", value: "0", class: "rk-schuif", "aria-label": "Kracht van 0 tot 100" });
    var vorigTik = el("i", { class: "rk-vorig", "aria-hidden": "true" });
    var knop = el("button", { type: "button", class: "btn rk-knop", onclick: function () { schiet(schuif.value / 100); } }, "Schiet!");
    var msg = el("p", { class: "g-msg rk-msg", "aria-live": "polite", text: "Trek naar achteren en laat los." });
    var wrap = el("div", { class: "rk" }, cv, msg, el("div", { class: "rk-bediening" }, el("label", { class: "rk-kracht" }, el("span", { text: "Kracht" }), el("span", { class: "rk-baan" }, schuif, vorigTik)), knop));
    host.appendChild(wrap);
    var stopPas = passend(host, wrap, 380);

    /* vijf doelen: eerst een getal, dan een som */
    function maakDoelen() {
      var d = [], vorig = -9;
      function kies(f) { var k, n = 0; do { k = f(); } while ((Math.abs(k.n - vorig) < 3 || k.n < 3 || k.n > 19) && ++n < 40); vorig = k.n; d.push(k); }
      kies(function () { return { n: heel(6, 10) }; });
      kies(function () { return { n: heel(13, 18) }; });
      kies(function () { var a = heel(4, 9), b = heel(3, 9); return { n: a + b, som: a + " + " + b }; });
      kies(function () { var a = heel(14, 20), b = heel(4, 9); return { n: a - b, som: a + " − " + b }; });
      kies(function () { var a = heel(2, 4), b = heel(3, 5); return { n: a * b, som: a + " × " + b }; });
      return d;
    }
    var doelen = maakDoelen(), ri = 0, doel = null, poging = 0, schoten = [], fase = "richt", score = 0, raak = 0, uit = false, raf = 0, tv = 0, tijd = 0;
    var W = 0, H = 0, u = 1, uy = 1, groot = 50, ty = 50, ox = 0, gy = 0, h0 = 3, rb = 8, bord = null, trekMax = 200;
    var sleep = null, trek = 0, richt = false, vl = null, bal = null, snap = 0, schok = 0, kijkX = 0, somIn = 0, vlagIn = 0, raakT = 9;
    var stof = [], plussen = [];

    function X(x) { return ox + x * u; } function Y(y) { return gy - y * uy; }
    function maat() {
      var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
      cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      ox = Math.max(58, W * 0.15); u = (W - ox - 28) / (MAX + 0.6); gy = H - 46; groot = klem(W * 0.15, 40, 76); ty = klem(H * 0.17, 58, 110);
      /* hoge schermen: de boog mag hoger, dan is het bord goed gevuld */
      uy = klem((gy - ty - groot * 0.62 - 44) / 9.4, u, u * 2.4); h0 = Math.max(2.2, 48 / uy); rb = klem(u * 0.5, 7.5, 13); trekMax = klem(W * 0.62, 170, 340);
      bord = document.createElement("canvas"); bord.width = W * d; bord.height = H * d; var b = bord.getContext("2d"); b.setTransform(d, 0, 0, d, 0, 0); tekenBord(b);
    }
    /* krijtstreep: een rechte lijn die net niet strak is */
    function krijt(b, x1, y1, x2, y2, dik, a) {
      b.lineCap = "round"; b.strokeStyle = "rgba(244,241,226," + (a || 0.92) + ")"; b.lineWidth = dik; b.beginPath(); b.moveTo(x1, y1); b.lineTo(x2, y2); b.stroke();
      b.strokeStyle = "rgba(29,74,62,.5)"; b.lineWidth = Math.max(0.6, dik * 0.3); b.setLineDash([1.5, rnd(4, 7)]); b.lineDashOffset = rnd(0, 9); b.beginPath(); b.moveTo(x1, y1); b.lineTo(x2, y2); b.stroke(); b.setLineDash([]);
    }
    function tekenBord(b) {
      var g = b.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2b6352"); g.addColorStop(0.55, "#225244"); g.addColorStop(1, "#1b4439"); b.fillStyle = g; b.fillRect(0, 0, W, H);
      /* veegsporen van de wisser */
      for (var i = 0; i < 16; i++) { var x = rnd(-40, W), y = rnd(0, H - 60), w = rnd(80, 240); var v = b.createLinearGradient(x, 0, x + w, 0); v.addColorStop(0, "rgba(255,255,255,0)"); v.addColorStop(0.5, "rgba(255,255,255," + rnd(0.015, 0.045) + ")"); v.addColorStop(1, "rgba(255,255,255,0)"); b.fillStyle = v; b.save(); b.translate(x, y); b.rotate(rnd(-0.18, 0.08)); b.fillRect(0, 0, w, rnd(18, 46)); b.restore(); }
      /* een geodriehoek, half uitgeveegd */
      var s = Math.min(W * 0.3, 150), gx = W - s - 14, gy2 = 20; b.save(); b.globalAlpha = 0.13; b.strokeStyle = "#f4f1e2"; b.lineWidth = 1.6; b.lineJoin = "round";
      b.beginPath(); b.moveTo(gx, gy2 + s * 0.5); b.lineTo(gx + s, gy2 + s * 0.5); b.lineTo(gx + s * 0.5, gy2); b.closePath(); b.stroke();
      for (i = 1; i < 12; i++) { b.beginPath(); b.moveTo(gx + s * i / 12, gy2 + s * 0.5); b.lineTo(gx + s * i / 12, gy2 + s * 0.5 - (i % 3 ? 5 : 9)); b.stroke(); }
      b.beginPath(); b.arc(gx + s * 0.5, gy2 + s * 0.5, s * 0.2, Math.PI, 0); b.stroke(); b.restore();
      /* ruitjes, heel vaag */
      b.strokeStyle = "rgba(244,241,226,.045)"; b.lineWidth = 1; for (i = 0; i <= MAX; i += 5) { b.beginPath(); b.moveTo(X(i), 64); b.lineTo(X(i), gy - 8); b.stroke(); }
      /* de getallenlijn */
      krijt(b, X(0) - 8, gy, X(MAX) + 9, gy, 3.4);
      b.fillStyle = "rgba(244,241,226,.92)"; b.beginPath(); b.moveTo(X(MAX) + 15, gy); b.lineTo(X(MAX) + 6, gy - 5); b.lineTo(X(MAX) + 6, gy + 5); b.fill();
      b.textAlign = "center"; b.textBaseline = "top";
      for (i = 0; i <= MAX; i++) {
        var vijf = i % 5 === 0; krijt(b, X(i), gy + (vijf ? -6 : 0), X(i) + rnd(-0.6, 0.6), gy + (vijf ? 12 : 7), vijf ? 2.6 : 1.6, vijf ? 0.95 : 0.7);
        if (vijf) { b.font = "800 18px " + TXT; b.fillStyle = "#f4f1e2"; b.fillText(String(i), X(i), gy + 17); }
        else if (u >= 21) { b.font = "600 13px " + TXT; b.fillStyle = "rgba(244,241,226,.72)"; b.fillText(String(i), X(i), gy + 14); }
      }
    }

    function zeg(t) { msg.textContent = t; }
    function nieuwDoel() {
      doel = doelen[ri]; doel.zicht = !doel.som; poging = 0; schoten = []; fase = "richt"; somIn = 0; vlagIn = doel.zicht ? 0 : -1; raakT = 9; vorigTik.style.opacity = "0";
      zeg(doel.som ? "Reken uit: " + doel.som + ". Raak de uitkomst!" : "Raak de " + doel.n + ". Trek naar achteren en laat los.");
      if (ri) api.sfx("tick");
    }
    function snelheid(L) { return Math.sqrt(G * L * L / (2 * COS * COS * (h0 + L * TAN))); }
    function schiet(p) {
      if (fase !== "richt" || uit) return;
      if (p < 0.06) { zeg("Trek verder naar achteren."); api.schud(knop, 4); return; }
      var L = p * BEREIK, v = snelheid(L); poging++; richt = false; snap = 1;
      vl = { t: 0, vx: v * COS, vy: v * SIN, L: L, p: p, pts: [] }; bal = { x: 0, y: h0, rot: 0, sx: 1 }; fase = "vlucht"; api.sfx("whoosh");
      vorigTik.style.left = "calc(15px + " + p.toFixed(3) + " * (100% - 30px))"; vorigTik.style.opacity = "1";
    }
    function wolk(x, y, n, kleur, kracht) { if (kort) n = Math.min(n, 4); for (var i = 0; i < n; i++) { var a = rnd(Math.PI, 2 * Math.PI); stof.push({ x: x + rnd(-4, 4), y: y, vx: Math.cos(a) * rnd(20, 90) * kracht, vy: Math.sin(a) * rnd(20, 120) * kracht, t: 0, d: rnd(0.4, 0.9), r: rnd(2, 5.5), k: kleur, z: 120 }); } }
    function sterren(x, y) { if (kort) return; for (var i = 0; i < 26; i++) { var a = rnd(-Math.PI, 0); stof.push({ x: x, y: y - 6, vx: Math.cos(a) * rnd(60, 240), vy: Math.sin(a) * rnd(120, 330), t: 0, d: rnd(0.7, 1.3), r: rnd(2.5, 5), k: ["#ffe14f", "#ff8d90", "#f4f1e2", "#8fe0d0"][i % 4], z: 520, ster: i % 3 === 0, rot: rnd(0, 6) }); } }
    function plus(x, y, t, k) { plussen.push({ x: klem(x, 40, W - 40), y: y, tekst: t, t: 0, k: k || "#ffe14f" }); }
    function uitslag(af) {
      var L = vl.L, n = Math.round(L), goed = !af && n === doel.n, s = { pts: vl.pts, L: L, n: n, af: af, goed: goed }; schoten.push(s);
      if (goed) {
        raak++; var p = [100, 70, 40][poging - 1], roos = Math.abs(L - doel.n) <= 0.15; if (roos) p += 20;
        var r = rk.goed(cv); if (r > 1) p += (r - 1) * 10; score += p; doel.zicht = true; doel.klaar = true; if (vlagIn < 0) vlagIn = 0; raakT = 0; schok = kort ? 0 : 9;
        sterren(X(doel.n), gy); plus(X(doel.n), gy - 54, "+" + p); if (roos) { api.sfx("coin"); plus(X(doel.n), gy - 86, "In de roos!", "#f4f1e2"); }
        zeg(roos ? "Midden in de roos! " + (doel.som ? doel.som + " = " + doel.n + "." : "") : "Raak! " + (doel.som ? doel.som + " = " + doel.n + "." : "Precies op de " + doel.n + "."));
        fase = "wacht"; K.later(volgende, 1500); return;
      }
      api.sfx("pop"); schok = kort ? 0 : 4;
      var kant = af || L > doel.n ? "Te ver! Schiet zachter." : "Te kort! Schiet harder.", waar = af ? "De bal vliegt van het bord. " : "Geland op de " + n + ". ";
      if (poging >= 3) {
        rk.fout(); doel.zicht = true; if (vlagIn < 0) vlagIn = 0; zeg((af ? "Te ver. " : "Net mis. ") + "Het doel was de " + doel.n + "."); fase = "wacht"; K.later(volgende, 1900);
      } else {
        if (poging === 2 && !doel.zicht) { doel.zicht = true; vlagIn = 0; api.sfx("tick"); zeg(waar + "Kijk: daar staat het doel."); } else zeg(waar + kant);
        fase = "wacht"; K.later(function () { fase = "richt"; bal = null; }, 750);
      }
    }
    function volgende() { ri++; bal = null; if (ri >= doelen.length) { fase = "klaar"; uit = true; zeg("Klaar! " + raak + " van de " + doelen.length + " doelen geraakt."); api.done(raak >= 4 ? 3 : raak >= 2 ? 2 : 1, { score: score }); teken(); return; } nieuwDoel(); }

    function stap(dt) {
      tijd += dt; somIn = Math.min(1, somIn + dt * 2.2); if (vlagIn >= 0) vlagIn = Math.min(1, vlagIn + dt * 2.6); raakT += dt; snap = Math.max(0, snap - dt * 3.2); schok *= Math.pow(0.002, dt);
      kijkX += ((fase === "vlucht" && !kort ? -(bal.x / MAX - 0.5) * 10 : 0) - kijkX) * Math.min(1, dt * 5);
      if (fase === "vlucht") {
        vl.t += dt; var t = vl.t, x = vl.vx * t, y = h0 + vl.vy * t - G * t * t / 2, vy = vl.vy - G * t;
        bal.rot += dt * 9; bal.hoek = Math.atan2(-vy * uy, vl.vx * u); bal.rek = 1 + Math.min(0.28, Math.hypot(vl.vx, vy) / 90);
        if (y <= 0 && vl.L <= MAX + 0.7) {
          bal.x = vl.L; bal.y = 0; bal.rek = 1; vl.pts.push([vl.L, 0]); bal.vy = Math.min(9, -vy * 0.34); bal.vx = vl.vx * 0.1; bal.n = 0; bal.plat = 1; fase = "stuit";
          wolk(X(vl.L), gy, 12, "244,241,226", 1); uitslag(false);
        } else if (y < -5) { bal.x = x; bal.y = y; uitslag(true); bal = null; }
        else { bal.x = x; bal.y = y; vl.pts.push([x, y]); }
      } else if (bal && bal.vy != null && !bal.rust) {
        bal.vy -= G * dt; bal.y += bal.vy * dt; bal.x += bal.vx * dt; bal.rot += bal.vx * dt * 2; bal.plat = Math.max(0, bal.plat - dt * 7);
        if (bal.y <= 0) { bal.y = 0; bal.n++; bal.plat = 0.6; if (bal.n >= 3 || bal.vy > -2) bal.rust = true; else { bal.vy = -bal.vy * 0.45; bal.vx *= 0.5; wolk(X(bal.x), gy, 4, "244,241,226", 0.5); } }
      }
      for (var i = stof.length - 1; i >= 0; i--) { var s = stof[i]; s.t += dt; if (s.t >= s.d) { stof.splice(i, 1); continue; } s.vy += s.z * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (!s.ster) { s.vx *= 0.94; s.vy *= 0.94; } }
      for (i = plussen.length - 1; i >= 0; i--) { plussen[i].t += dt; if (plussen[i].t > 1.3) plussen.splice(i, 1); }
    }

    function tekenBal(x, y, hoek, rek, plat, rot) {
      c.save(); c.translate(x, y); if (plat) { c.translate(0, rb * plat * 0.3); c.scale(1 + plat * 0.3, 1 - plat * 0.3); } else if (rek > 1) { c.rotate(hoek); c.scale(rek, 1 / rek); c.rotate(-hoek); }
      c.fillStyle = "#ffe14f"; c.beginPath(); c.arc(0, 0, rb, 0, 7); c.fill();
      c.rotate(rot); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = Math.max(1.4, rb * 0.17); c.beginPath(); c.arc(-rb * 0.95, 0, rb * 0.82, -0.9, 0.9); c.stroke(); c.beginPath(); c.arc(rb * 0.95, 0, rb * 0.82, Math.PI - 0.9, Math.PI + 0.9); c.stroke();
      c.rotate(-rot); c.fillStyle = "rgba(160,110,0,.28)"; c.beginPath(); c.arc(rb * 0.2, rb * 0.25, rb, 0.2, 2.2); c.arc(0, 0, rb, 2.4, 0, true); c.fill(); c.restore();
    }
    function tekenDoel() {
      if (!doel || vlagIn < 0) return;
      var x = X(doel.n), f = kort ? 1 : uitBack(vlagIn), puls = raakT < 0.6 && !kort ? 1 + Math.sin(raakT / 0.6 * Math.PI) * 0.5 : 1, rx = u * 0.5 * puls;
      c.save(); c.globalAlpha = Math.min(1, vlagIn * 3);
      [[1, "#ff8d90"], [0.66, "#f4f1e2"], [0.33, "#ff8d90"]].forEach(function (r) { c.fillStyle = r[1]; c.beginPath(); c.ellipse(x, gy, Math.max(4, rx * r[0] * 1.5), 5 * r[0] * puls, 0, 0, 7); c.fill(); });
      var hp = Math.min(u * 3.4, 62) * f; c.strokeStyle = "#f4f1e2"; c.lineWidth = 2.4; c.lineCap = "round"; c.beginPath(); c.moveTo(x, gy - 2); c.lineTo(x, gy - hp); c.stroke();
      var zwaai = kort ? 0 : Math.sin(tijd * 3.4) * 2.5; c.fillStyle = doel.klaar ? "#ffe14f" : "#ff8d90"; c.beginPath(); c.moveTo(x, gy - hp); c.quadraticCurveTo(x + 17, gy - hp + 2 + zwaai, x + 34 * f, gy - hp + 11 + zwaai * 0.4); c.quadraticCurveTo(x + 17, gy - hp + 15 + zwaai, x, gy - hp + 22); c.fill();
      c.fillStyle = "#3a1418"; if (doel.klaar) c.fillStyle = "#3a2c00"; c.font = "800 15px " + TXT; c.textAlign = "left"; c.textBaseline = "middle"; if (f > 0.7) c.fillText(String(doel.n), x + 5, gy - hp + 11.5 + zwaai * 0.3);
      c.restore();
    }
    function teken() {
      if (!W || !bord) return;
      c.save(); c.clearRect(0, 0, W, H);
      var sx = schok > 0.3 ? Math.sin(tijd * 71) * schok : 0, sy = schok > 0.3 ? Math.cos(tijd * 57) * schok * 0.7 : 0; c.translate(kijkX + sx, sy);
      c.drawImage(bord, 0, 0, W, H);
      /* de som, met krijt bovenaan het bord */
      if (doel) {
        var a = kort ? 1 : uitKub(somIn);
        c.save(); c.globalAlpha = a; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#f4f1e2"; c.font = "800 " + groot + "px " + KOP;
        var tekst = doel.som ? doel.som + (doel.klaar ? " = " + doel.n : "") : "Raak de " + doel.n; if (c.measureText(tekst).width > W - 40) c.font = "800 " + Math.floor(groot * (W - 40) / c.measureText(tekst).width) + "px " + KOP;
        c.fillText(tekst, W / 2, ty + (1 - a) * 10);
        if (doel.som && !doel.klaar) { c.font = "600 18px " + TXT; c.fillStyle = "rgba(244,241,226,.85)"; c.fillText("Raak de uitkomst", W / 2, ty + groot * 0.62 + 10); }
        c.restore();
      }
      /* stand: vijf doelen en de punten */
      c.textBaseline = "middle"; c.font = "800 18px " + TXT; c.fillStyle = "#f4f1e2"; c.textAlign = "right"; c.fillText(score + " punten", W - 14, 20);
      for (var i = 0; i < doelen.length; i++) { var px = 20 + i * 20; c.lineWidth = 2; c.strokeStyle = "rgba(244,241,226,.85)"; c.fillStyle = doelen[i].klaar ? "#ffe14f" : i === ri && fase !== "klaar" ? "rgba(244,241,226,.3)" : "rgba(0,0,0,0)"; c.beginPath(); c.arc(px, 20, 6.5, 0, 7); c.fill(); if (!doelen[i].klaar) c.stroke(); if (i < ri && !doelen[i].klaar) { c.beginPath(); c.moveTo(px - 3, 17); c.lineTo(px + 3, 23); c.moveTo(px + 3, 17); c.lineTo(px - 3, 23); c.stroke(); } }
      /* eerdere schoten bij dit doel: een vage boog en een kruisje met het getal */
      schoten.forEach(function (s, k) {
        var laatste = k === schoten.length - 1; c.save(); c.globalAlpha = laatste ? 0.5 : 0.24; c.strokeStyle = "#f4f1e2"; c.lineWidth = 2; c.setLineDash([3, 8]); c.lineCap = "round"; c.beginPath();
        for (var j = 0; j < s.pts.length; j += 2) { var p = s.pts[j]; if (j) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); } if (!s.af) c.lineTo(X(s.L), gy); c.stroke(); c.setLineDash([]);
        if (!s.af && !s.goed) { var mx = X(s.L); c.globalAlpha = laatste ? 1 : 0.45; c.lineWidth = 2.6; c.beginPath(); c.moveTo(mx - 5, gy - 5); c.lineTo(mx + 5, gy + 5); c.moveTo(mx + 5, gy - 5); c.lineTo(mx - 5, gy + 5); c.stroke();
          if (laatste) { c.font = "800 16px " + TXT; c.textAlign = "center"; var bw = c.measureText(String(s.n)).width + 14; c.fillStyle = "#f4f1e2"; rond(c, mx - bw / 2, gy - 36, bw, 24, 8); c.fill(); c.fillStyle = "#1b4439"; c.fillText(String(s.n), mx, gy - 23.5); } }
        c.restore();
      });
      tekenDoel();
      /* de krachtmeter links: het streepje is je vorige schot */
      var p = richt ? trek : 0, mh = klem(gy * 0.42, 90, 190), mx0 = 12, my = gy - 6;
      c.fillStyle = "rgba(0,0,0,.22)"; rond(c, mx0, my - mh, 12, mh, 6); c.fill(); c.strokeStyle = "rgba(244,241,226,.7)"; c.lineWidth = 1.6; rond(c, mx0, my - mh, 12, mh, 6); c.stroke();
      if (p > 0) { var mg = c.createLinearGradient(0, my, 0, my - mh); mg.addColorStop(0, "#8fe0d0"); mg.addColorStop(0.6, "#ffe14f"); mg.addColorStop(1, "#ff8d90"); c.fillStyle = mg; rond(c, mx0 + 2.5, my - mh * p + 1, 7, Math.max(2, mh * p - 3), 3.5); c.fill(); }
      schoten.forEach(function (s, k) { var yy = my - mh * (s.L / BEREIK); c.strokeStyle = k === schoten.length - 1 ? "#f4f1e2" : "rgba(244,241,226,.45)"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(mx0 - 4, yy); c.lineTo(mx0 + 18, yy); c.stroke(); });
      /* de katapult */
      var fx = X(0), fy = Y(h0), pv = Math.min(ox - 18, h0 * uy - 10, 64) * p, bx = fx - 0.74 * pv, by = fy + 0.67 * pv, tril = snap > 0 && !kort ? Math.sin(snap * 22) * snap * 7 : 0;
      c.lineCap = "round"; c.strokeStyle = "#ff8d90"; c.lineWidth = 3; c.beginPath(); c.moveTo(fx + 9, fy - 5); c.lineTo(bx + tril + 3, by); c.stroke();
      c.strokeStyle = "#7a4a22"; c.lineWidth = 8; c.lineJoin = "round"; c.beginPath(); c.moveTo(fx - 9, fy - 6); c.lineTo(fx - 5, fy + 14); c.lineTo(fx, fy + 22); c.lineTo(fx, gy - 1); c.moveTo(fx, fy + 22); c.lineTo(fx + 5, fy + 14); c.lineTo(fx + 9, fy - 6); c.stroke();
      c.strokeStyle = "#a9713d"; c.lineWidth = 3; c.beginPath(); c.moveTo(fx - 10, fy - 5); c.lineTo(fx - 6, fy + 13); c.lineTo(fx - 1.5, fy + 21); c.lineTo(fx - 1.5, gy - 2); c.stroke();
      c.fillStyle = "#7a4a22"; c.beginPath(); c.ellipse(fx, gy, 13, 4, 0, 0, 7); c.fill();
      /* richtstippen: alleen het begin van de boog */
      if (richt && p >= 0.06 && fase === "richt") { var v = snelheid(p * BEREIK); for (i = 1; i <= 6; i++) { var t = i * 0.055; c.fillStyle = "rgba(244,241,226," + (0.85 - i * 0.11) + ")"; c.beginPath(); c.arc(X(v * COS * t), Y(h0 + v * SIN * t - G * t * t / 2), 3.4 - i * 0.3, 0, 7); c.fill(); } }
      /* de bal en zijn spoor */
      if (fase === "vlucht" && vl) { var n = vl.pts.length; for (i = Math.max(0, n - 22); i < n; i++) { var q = vl.pts[i], f = (i - (n - 22)) / 22; c.fillStyle = "rgba(255,225,79," + f * 0.55 + ")"; c.beginPath(); c.arc(X(q[0]), Y(q[1]), rb * (0.25 + f * 0.55), 0, 7); c.fill(); } }
      if (bal) tekenBal(X(bal.x), Y(bal.y) - rb, bal.hoek || 0, fase === "vlucht" ? bal.rek : 1, fase === "vlucht" ? 0 : bal.plat || 0, bal.rot);
      else if (fase === "richt") tekenBal(bx, by, 0, 1, 0, 0);
      c.strokeStyle = "#ff8d90"; c.lineWidth = 3; c.beginPath(); c.moveTo(fx - 9, fy - 5); c.lineTo(bx + tril - 3, by); c.stroke();
      /* ballen die je nog hebt bij dit doel */
      for (i = 0; i < 3; i++) { var over = i < 3 - poging; c.fillStyle = over ? "#ffe14f" : "rgba(244,241,226,.22)"; c.beginPath(); c.arc(20 + i * 16, 44, 5.5, 0, 7); c.fill(); }
      /* stof en sterren */
      stof.forEach(function (s) { var f = 1 - s.t / s.d; if (s.ster) { c.save(); c.translate(s.x, s.y); c.rotate(s.rot + s.t * 5); c.fillStyle = s.k; c.globalAlpha = Math.min(1, f * 2); c.fillRect(-s.r, -s.r * 0.45, s.r * 2, s.r * 0.9); c.fillRect(-s.r * 0.45, -s.r, s.r * 0.9, s.r * 2); c.restore(); } else { c.fillStyle = s.k.charAt(0) === "#" ? s.k : "rgba(" + s.k + "," + f * 0.6 + ")"; c.globalAlpha = s.k.charAt(0) === "#" ? Math.min(1, f * 2) : 1; c.beginPath(); c.arc(s.x, s.y, s.r * (s.k.charAt(0) === "#" ? 1 : 1.6 - f * 0.6), 0, 7); c.fill(); c.globalAlpha = 1; } });
      plussen.forEach(function (q) { var f = q.t / 1.3, k = kort ? 1 : uitBack(Math.min(1, q.t * 5)); c.save(); c.globalAlpha = f > 0.7 ? (1 - f) / 0.3 : 1; c.translate(q.x, q.y - (kort ? 0 : f * 26)); c.scale(k, k); c.font = "800 24px " + KOP; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 5; c.strokeStyle = "#143328"; c.lineJoin = "round"; c.strokeText(q.tekst, 0, 0); c.fillStyle = q.k; c.fillText(q.tekst, 0, 0); c.restore(); });
      c.restore();
    }
    function lus(t) { if (uit) return; raf = requestAnimationFrame(lus); var dt = tv ? Math.min(0.05, (t - tv) / 1000) : 0; tv = t; if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (!W) return; stap(dt); teken(); }

    cv.addEventListener("pointerdown", function (e) { if (fase !== "richt" || uit) return; e.preventDefault(); sleep = [e.clientX, e.clientY]; trek = 0; richt = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener("pointermove", function (e) { if (!sleep) return; var dx = e.clientX - sleep[0], dy = e.clientY - sleep[1], oud = trek; trek = klem(Math.hypot(Math.min(dx, 0), Math.max(dy, 0)) / trekMax, 0, 1); schuif.value = Math.round(trek * 100); if (Math.floor(trek * 12) !== Math.floor(oud * 12)) api.sfx("tick"); });
    function los(e) { if (!sleep) return; sleep = null; if (e.type === "pointerup" && trek >= 0.06) schiet(trek); else { richt = false; if (e.type === "pointerup") zeg("Houd vast en trek naar links of naar beneden."); } }
    cv.addEventListener("pointerup", los); cv.addEventListener("pointercancel", los);
    schuif.addEventListener("input", function () { if (fase !== "richt") return; trek = schuif.value / 100; richt = true; });
    nieuwDoel(); raf = requestAnimationFrame(lus);
    return function () { uit = true; cancelAnimationFrame(raf); K.stop(); stopPas(); };
  } });
  /* ================= Liftbaas: jij bedient de lift =================
     Houd een knop vast om te rijden. Laat los om te remmen. Stop precies gelijk met de vloer. */
  Quest.game("lift", { titel: "Liftbaas", icoon: "🛗", render: function (host, o, api) {
    var el = api.el, kort = !!api.reduced, rk = api.reeks(), K = klok();
    var DUUR = o.seconden || 50, GAS = 1.9, REM = 2.7, VMAX = 1.3, ONDER = -0.2, BOVEN = 2.16;
    var ETAGE = [{ kort: "0", naam: "Beneden", roep: "Naar beneden!", zin: "naar beneden", k: "#ff9a9d", inkt: "#4a1216" }, { kort: "1", naam: "1e etage", roep: "Naar de 1e!", zin: "naar de 1e etage", k: "#7fd6c8", inkt: "#0b3b35" }, { kort: "Z", naam: "Zolder", roep: "Naar zolder!", zin: "naar zolder", k: "#ffd95a", inkt: "#4a3600" }];
    var DIEREN = api.shuffle([["🦊", "De vos"], ["🐼", "De panda"], ["🐸", "De kikker"], ["🐧", "De pinguïn"], ["🐨", "De koala"], ["🐷", "Het varken"], ["🦁", "De leeuw"], ["🐰", "Het konijn"], ["🐻", "De beer"], ["🐱", "De kat"]]), dierNr = 0;
    var cv = el("canvas", { class: "lb-veld", role: "img", "aria-label": "De school van opzij. In het midden de lift. Er zijn drie vloeren: beneden, de 1e etage en zolder." }), c = cv.getContext("2d");
    var balk = el("i"), tijdTxt = el("b", { text: String(DUUR) }), scoreTxt = el("strong", { class: "lb-score", text: "0" });
    var hud = el("div", { class: "lb-hud" }, el("span", { class: "lb-tijd", "aria-hidden": "true" }, tijdTxt, el("span", { class: "lb-balk" }, balk)), el("span", { class: "lb-punten" }, scoreTxt, " punten"));
    var op = el("button", { type: "button", class: "lb-knop", "aria-label": "Omhoog. Houd vast om te rijden." }, el("span", { class: "lb-pijl", "aria-hidden": "true", text: "▲" }), "Omhoog");
    var neer = el("button", { type: "button", class: "lb-knop", "aria-label": "Omlaag. Houd vast om te rijden." }, el("span", { class: "lb-pijl", "aria-hidden": "true", text: "▼" }), "Omlaag");
    var msg = el("p", { class: "g-msg lb-msg", "aria-live": "polite", text: "Houd een knop vast. Laat los om te remmen." });
    var wrap = el("div", { class: "lb" }, hud, cv, msg, el("div", { class: "lb-knoppen" }, neer, op));
    host.appendChild(wrap);
    var stopPas = passend(host, wrap, 420);

    var W = 0, H = 0, FH = 100, gy0 = 0, top = 0, dakH = 40, bl = 8, br = 0, sl = 0, sw = 100, cl = 0, cw = 80, ch = 60, ds = 32, wx = 0, huis = null;
    var pos = 0, v = 0, vOud = 0, duw = 0, dir = 0, fase = "wacht", deur = 0, deurDoel = 0, tijd = DUUR, score = 0, stil = 0, klaarHier = false, gezegd = false, eerste = true, geleverd = 0, uit = false, af = false, raf = 0, tv = 0, nu = 0, schok = 0, bel = 9, laatsteTik = 0;
    var rijders = [], wacht = [null, null, null], lopers = [], plussen = [], vonk = [];
    function fy(i) { return gy0 - i * FH; }
    function zeg(t) { msg.textContent = t; }
    function punten(n) { score += n; scoreTxt.textContent = String(score); }

    function maat() {
      var d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
      cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      dakH = klem(H * 0.1, 36, 78); top = 6 + dakH; FH = (H - top - 12) / 3.2; gy0 = H - 12 - 0.2 * FH; bl = 8; br = W - 8;
      sw = klem(W * 0.3, 100, 180); sl = Math.round((W - sw) / 2); cw = sw - 18; cl = sl + 9; ch = FH * 0.66; ds = klem(FH * 0.3, 28, 60); wx = sl + sw + (br - sl - sw) * 0.5;
      huis = document.createElement("canvas"); huis.width = W * d; huis.height = H * d; var b = huis.getContext("2d"); b.setTransform(d, 0, 0, d, 0, 0); tekenHuis(b);
      wacht.forEach(function (p, i) { if (p && !p.anim) { p.x = wx; p.y = fy(i); } });
    }
    function tekenHuis(b) {
      var i, g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#141b3a"); g.addColorStop(0.5, "#2b2f63"); g.addColorStop(1, "#4b3f6e"); b.fillStyle = g; b.fillRect(0, 0, W, H);
      b.fillStyle = "#fff"; for (i = 0; i < 14; i++) { b.globalAlpha = rnd(0.3, 0.9); b.beginPath(); b.arc(rnd(0, W), rnd(2, top), rnd(0.6, 1.5), 0, 7); b.fill(); } b.globalAlpha = 1;
      b.fillStyle = "#ffeeb8"; b.beginPath(); b.arc(W * 0.12, top * 0.42, Math.min(11, dakH * 0.2), 0, 7); b.fill(); b.fillStyle = "#1c2348"; b.beginPath(); b.arc(W * 0.12 + 5, top * 0.42 - 3, Math.min(10, dakH * 0.18), 0, 7); b.fill();
      /* het dak */
      b.fillStyle = "#39284a"; b.fillRect(W * 0.76, top - dakH * 0.72, 16, dakH * 0.6);
      b.fillStyle = "#2a3157"; b.beginPath(); b.moveTo(bl - 6, top + 2); b.lineTo(W / 2, top - dakH); b.lineTo(br + 6, top + 2); b.fill();
      b.strokeStyle = "#414b80"; b.lineWidth = 2; for (i = 1; i < 5; i++) { var f = i / 5; b.beginPath(); b.moveTo(bl - 6 + (W / 2 - bl + 6) * f, top + 2 - dakH * f - 1); b.lineTo(bl - 6 + (W / 2 - bl + 6) * f + 9, top + 2); b.moveTo(br + 6 - (br + 6 - W / 2) * f, top + 2 - dakH * f - 1); b.lineTo(br + 6 - (br + 6 - W / 2) * f - 9, top + 2); b.stroke(); }
      /* de grond en de fundering */
      b.fillStyle = "#231c33"; b.fillRect(0, gy0, W, H - gy0); b.fillStyle = "#2f2644"; for (i = 0; i < W; i += 26) { b.fillRect(i + 2, gy0 + 6, 22, 7); b.fillRect(i - 11, gy0 + 16, 22, 7); }
      /* drie kamers */
      var muur = ["#f3e4c7", "#d6e9e1", "#f2d3ad"], lambri = ["#e6d2ac", "#bcd9cf", "#e3bd90"];
      for (i = 0; i < 3; i++) {
        var y = fy(i); b.fillStyle = muur[i]; b.fillRect(bl, y - FH, br - bl, FH); b.fillStyle = lambri[i]; b.fillRect(bl, y - FH * 0.3, br - bl, FH * 0.3);
        b.fillStyle = "rgba(60,40,30,.18)"; b.fillRect(bl, y - FH * 0.3 - 2, br - bl, 2);
        b.fillStyle = "rgba(40,30,60,.12)"; b.fillRect(bl, y - FH, br - bl, 10);
      }
      /* zolder: schuine balken */
      b.strokeStyle = "#8b5a38"; b.lineWidth = 6; b.lineCap = "butt"; var zy = fy(2) - FH; b.beginPath(); b.moveTo(bl, zy + FH * 0.42); b.lineTo(bl + FH * 0.36, zy); b.moveTo(br, zy + FH * 0.42); b.lineTo(br - FH * 0.36, zy); b.stroke();
      /* lampen links, met een zachte gloed */
      for (i = 0; i < 3; i++) {
        var lx = bl + (sl - bl) * 0.56, ly = fy(i) - FH + FH * 0.16; var gl = b.createRadialGradient(lx, ly + 6, 2, lx, ly + 6, FH * 0.62); gl.addColorStop(0, "rgba(255,226,150,.5)"); gl.addColorStop(1, "rgba(255,226,150,0)"); b.fillStyle = gl; b.fillRect(bl, fy(i) - FH, sl - bl, FH);
        b.strokeStyle = "#4b3a35"; b.lineWidth = 1.6; b.beginPath(); b.moveTo(lx, fy(i) - FH); b.lineTo(lx, ly - 4); b.stroke(); b.fillStyle = "#d9a441"; b.beginPath(); b.moveTo(lx - 4, ly - 5); b.lineTo(lx + 4, ly - 5); b.lineTo(lx + 10, ly + 4); b.lineTo(lx - 10, ly + 4); b.fill(); b.fillStyle = "#fff6d6"; b.beginPath(); b.ellipse(lx, ly + 4, 6, 2.4, 0, 0, 7); b.fill();
      }
      /* beneden: de voordeur. 1e etage: kluisjes. zolder: een schildersezel */
      var dw = klem((sl - bl) * 0.34, 26, 54), dh = FH * 0.62, dx = bl + 10, y0 = fy(0);
      b.fillStyle = "#1f5f4e"; rond(b, dx, y0 - dh, dw, dh, 4); b.fill(); b.fillStyle = "#bfe6f0"; rond(b, dx + dw * 0.2, y0 - dh + dw * 0.2, dw * 0.6, dh * 0.3, 3); b.fill(); b.fillStyle = "#e0b04a"; b.beginPath(); b.arc(dx + dw * 0.82, y0 - dh * 0.45, 2.6, 0, 7); b.fill();
      var kw = klem((sl - bl - 20) / 3.3, 16, 34), kh = FH * 0.56, y1 = fy(1);
      ["#ff9a9d", "#ffd95a", "#7fd6c8"].forEach(function (k, n) { var kx = bl + 9 + n * (kw + 3); b.fillStyle = k; rond(b, kx, y1 - kh, kw, kh, 3); b.fill(); b.fillStyle = "rgba(0,0,0,.2)"; b.fillRect(kx + kw * 0.25, y1 - kh + 7, kw * 0.5, 2); b.fillRect(kx + kw * 0.25, y1 - kh + 12, kw * 0.5, 2); b.fillRect(kx, y1 - kh * 0.5, kw, 1.5); b.beginPath(); b.arc(kx + kw * 0.78, y1 - kh * 0.42, 1.8, 0, 7); b.fill(); });
      var ex = bl + (sl - bl) * 0.3, y2 = fy(2), eh = FH * 0.58; b.strokeStyle = "#7a4a22"; b.lineWidth = 3; b.lineCap = "round"; b.beginPath(); b.moveTo(ex, y2 - eh); b.lineTo(ex - eh * 0.26, y2 - 1); b.moveTo(ex, y2 - eh); b.lineTo(ex + eh * 0.26, y2 - 1); b.moveTo(ex, y2 - eh); b.lineTo(ex + 2, y2 - eh * 0.2); b.stroke();
      b.fillStyle = "#fffaf0"; b.fillRect(ex - eh * 0.27, y2 - eh * 0.92, eh * 0.54, eh * 0.5); b.fillStyle = "#ff9a9d"; b.beginPath(); b.arc(ex - eh * 0.08, y2 - eh * 0.7, eh * 0.09, 0, 7); b.fill(); b.fillStyle = "#2f8f86"; b.beginPath(); b.arc(ex + eh * 0.08, y2 - eh * 0.6, eh * 0.07, 0, 7); b.fill(); b.fillStyle = "#ffd95a"; b.beginPath(); b.arc(ex + eh * 0.02, y2 - eh * 0.78, eh * 0.05, 0, 7); b.fill();
      /* rechts: raam op elke etage */
      for (i = (br - sl - sw) < 150 ? 3 : 0; i < 3; i++) {
        var rx = br - klem((br - sl - sw) * 0.3, 22, 44) - 8, rw = klem((br - sl - sw) * 0.3, 22, 44), ry = fy(i) - FH * 0.62, rh = FH * 0.26; var rg = b.createLinearGradient(0, ry, 0, ry + rh); rg.addColorStop(0, "#232a5c"); rg.addColorStop(1, "#5a4d86"); b.fillStyle = rg;
        if (i === 2) { b.beginPath(); b.arc(rx + rw / 2, ry + rh / 2, rw * 0.46, 0, 7); b.fill(); b.strokeStyle = "#fffaf0"; b.lineWidth = 3; b.stroke(); b.lineWidth = 1.6; b.beginPath(); b.moveTo(rx + rw * 0.04, ry + rh / 2); b.lineTo(rx + rw * 0.96, ry + rh / 2); b.moveTo(rx + rw / 2, ry + rh / 2 - rw * 0.46); b.lineTo(rx + rw / 2, ry + rh / 2 + rw * 0.46); b.stroke(); }
        else { rond(b, rx, ry, rw, rh, 3); b.fill(); b.strokeStyle = "#fffaf0"; b.lineWidth = 3; b.stroke(); b.lineWidth = 1.6; b.beginPath(); b.moveTo(rx + rw / 2, ry); b.lineTo(rx + rw / 2, ry + rh); b.stroke(); }
      }
      /* de schacht */
      var sg = b.createLinearGradient(sl, 0, sl + sw, 0); sg.addColorStop(0, "#1a2040"); sg.addColorStop(0.5, "#283058"); sg.addColorStop(1, "#1a2040"); b.fillStyle = sg; b.fillRect(sl, top - dakH * 0.42, sw, H - top + dakH * 0.42);
      b.strokeStyle = "rgba(255,255,255,.07)"; b.lineWidth = 1; for (y = top; y < H; y += 14) { b.beginPath(); b.moveTo(sl + 4, y); b.lineTo(sl + sw - 4, y); b.stroke(); }
      b.fillStyle = "#515d94"; b.fillRect(sl + 3, top - dakH * 0.42, 3, H); b.fillRect(sl + sw - 6, top - dakH * 0.42, 3, H);
      /* vloeren, met een koperen drempel bij de lift */
      for (i = 0; i < 3; i++) { y = fy(i); b.fillStyle = "#5a3b2a"; b.fillRect(bl, y, sl - bl, 7); b.fillRect(sl + sw, y, br - sl - sw, 7); b.fillStyle = "#86603f"; b.fillRect(bl, y, sl - bl, 2); b.fillRect(sl + sw, y, br - sl - sw, 2); b.fillStyle = "#e0b04a"; b.fillRect(sl - 3, y, 6, 3); b.fillRect(sl + sw - 3, y, 6, 3); }
      b.fillStyle = "#5a3b2a"; b.fillRect(bl, top, sl - bl, 4); b.fillRect(sl + sw, top, br - sl - sw, 4);
      /* buitenmuren */
      b.fillStyle = "#a8503a"; b.fillRect(bl - 4, top, 5, gy0 - top + 7); b.fillRect(br - 1, top, 5, gy0 - top + 7);
      /* naambordjes rechts */
      b.textBaseline = "middle";
      for (i = 0; i < 3; i++) {
        var E = ETAGE[i], px = sl + sw + 10, py = fy(i) - FH + 26, fs = W < 420 ? 15 : 18; b.font = "800 " + fs + "px " + TXT; var tw = b.measureText(E.naam).width;
        b.fillStyle = "rgba(255,255,255,.82)"; rond(b, px, py - 14, tw + 44, 28, 14); b.fill(); b.fillStyle = E.k; b.beginPath(); b.arc(px + 14, py, 11, 0, 7); b.fill();
        b.fillStyle = E.inkt; b.textAlign = "center"; b.font = "800 14px " + TXT; b.fillText(E.kort, px + 14, py + 1); b.fillStyle = "#231c33"; b.textAlign = "left"; b.font = "800 " + fs + "px " + TXT; b.fillText(E.naam, px + 31, py + 1);
      }
    }

    /* ---- de dieren ---- */
    function spring(p, x, y, duur, hops, tuimel, na) { if (kort) { p.x = x; p.y = y; p.a = 1; p.anim = null; if (na) K.later(na, 60); return; } p.anim = { t: 0, d: duur, x0: p.x, y0: p.y, x1: x, y1: y, hops: hops, tuimel: tuimel, na: na }; }
    function nieuwDier() {
      if (af || uit) return; if (wacht.filter(Boolean).length >= 2) return;
      var hier = klem(Math.round(pos), 0, 2), vrij = [0, 1, 2].filter(function (f) { return !wacht[f] && f !== hier; }); if (!vrij.length) vrij = [0, 1, 2].filter(function (f) { return !wacht[f]; }); if (!vrij.length) return;
      zetDier(vrij[heel(0, vrij.length - 1)]);
    }
    function zetDier(f, naar) {
      var d = DIEREN[dierNr++ % DIEREN.length], doel = naar != null ? naar : api.shuffle([0, 1, 2].filter(function (n) { return n !== f; }))[0];
      var p = { e: d[0], naam: d[1], van: f, naar: doel, x: br + 24, y: fy(f), a: 0, rot: 0, bubbel: 0, duizel: 0 }; wacht[f] = p; spring(p, wx, fy(f), 0.55, 2, false); if (!kort && tijd < DUUR) api.sfx("tap");
    }
    function plus(x, y, t, k) { plussen.push({ x: klem(x, 46, W - 46), y: y, tekst: t, t: 0, k: k || "#ffd95a" }); }
    function slotX(n) { return cl + cw * (0.3 + 0.4 * n); }
    function open(i, q) {
      fase = "deur"; deurDoel = 1; bel = 0; dir = 0; op.classList.remove("aan"); neer.classList.remove("aan"); api.sfx("note:11"); K.later(function () { api.sfx("note:7"); }, 150);
      var py = gy0 - pos * FH;
      if (eerste) eerste = false;
      else if (q === 2) { var n = rk.goed(cv), b = 15 + Math.min(15, (n - 1) * 5); punten(b); plus(sl + sw / 2, py - ch - 26, "Precies! +" + b); }
      else if (q === 1) plus(sl + sw / 2, py - ch - 26, "Bijna recht", "#fffaf0");
      else { rk.fout(); schok = kort ? 0 : 6; plus(sl + sw / 2, py - ch - 26, "Scheef!", "#ff9a9d"); }
      var t = 300, eruit = rijders.filter(function (r) { return r.naar === i; }); rijders = rijders.filter(function (r) { return r.naar !== i; });
      if (eruit.length) { K.later(function () { eruit.forEach(function (r, k) { stapUit(r, i, q, k); }); }, t); t += 430 + (q ? 0 : 380); }
      var w = wacht[i];
      if (w && rijders.length < 2) { K.later(function () { stapIn(w, i, q); }, t); t += 640 + (q ? 0 : 380); }
      K.later(function () { deurDoel = 0; }, t);
      K.later(function () { klaarHier = true; fase = "rijd"; }, t + 260);
    }
    function stapUit(r, i, q, k) {
      r.in = false; r.bubbel = 0; lopers.push(r); var p = q ? 25 : 5;
      spring(r, sl - 14 - k * ds * 0.8, fy(i), q ? 0.34 : 0.6, 1, !q, function () {
        geleverd++; punten(p); plus(r.x, r.y - ds - 30, "+" + p); api.sfx(q ? "coin" : "pop"); if (!q) r.duizel = 0.7;
        zeg(q ? r.naam + " is er. Dank je!" : "Oeps! " + r.naam + " struikelt. Stop netter.");
        K.later(function () { spring(r, bl - 30, fy(i), 0.9, 3, false, function () { r.weg = true; }); r.verdwijn = true; }, q ? 120 : 520);
      });
    }
    function stapIn(w, i, q) {
      wacht[i] = null; w.slot = rijders.some(function (r) { return r.slot === 0; }) ? 1 : 0; rijders.push(w);
      spring(w, slotX(w.slot), gy0 - pos * FH, q ? 0.4 : 0.66, 1, !q, function () { w.in = true; w.bubbel = 1.9; api.sfx("pop"); if (!q) w.duizel = 0.7; zeg(w.naam + " wil " + ETAGE[w.naar].zin + "."); });
      K.later(nieuwDier, 1300);
    }
    function kijkStop() {
      var i = klem(Math.round(pos), 0, 2), mis = Math.abs(pos - i), blijft = rijders.filter(function (r) { return r.naar !== i; }).length;
      var werk = rijders.length > blijft || (wacht[i] && !wacht[i].anim && blijft < 2); if (!werk) return;
      if (mis > 0.32) { if (!gezegd) { gezegd = true; zeg("Net niet. Stop gelijk met de vloer."); } return; }
      open(i, mis <= 0.05 ? 2 : mis <= 0.14 ? 1 : 0);
    }
    function einde() {
      af = true; fase = "klaar"; dir = 0; brom(0); api.sfx("unlock"); zeg("De bel gaat! Je bracht " + geleverd + (geleverd === 1 ? " dier" : " dieren") + " weg.");
      K.later(function () { api.done(score >= 300 ? 3 : score >= 100 ? 2 : 1, { score: score }); K.later(function () { uit = true; }, 600); }, 900);
    }

    /* ---- zacht brommen van de motor ---- */
    var motor = null;
    function brom(sterk) {
      if (!motor) { if (!sterk) return; var g = api.geluid && api.geluid(); if (!g) return; try { var os = g.ctx.createOscillator(), ga = g.ctx.createGain(); os.type = "triangle"; os.frequency.value = 70; ga.gain.value = 0; os.connect(ga); ga.connect(g.uit); os.start(); motor = { os: os, ga: ga, ctx: g.ctx }; } catch (e) { return; } }
      try { motor.ga.gain.setTargetAtTime(sterk ? 0.05 : 0, motor.ctx.currentTime, 0.06); motor.os.frequency.setTargetAtTime(62 + sterk * 70, motor.ctx.currentTime, 0.08); } catch (e) {}
    }

    function stap(dt) {
      nu += dt; bel += dt; schok *= Math.pow(0.002, dt); deur += klem(deurDoel - deur, -dt * 4.5, dt * 4.5);
      if (fase === "rijd" || fase === "deur") { tijd = Math.max(0, tijd - dt); balk.style.transform = "scaleX(" + (tijd / DUUR).toFixed(3) + ")"; var s = Math.ceil(tijd); if (String(s) !== tijdTxt.textContent) { tijdTxt.textContent = String(s); if (s <= 5 && s > 0) { api.sfx("tick"); hud.classList.add("haast"); } } }
      if (fase === "rijd") {
        if (tijd <= 0) { einde(); return; }
        if (dir) v = klem(v + dir * (v * dir < 0 ? GAS + REM : GAS) * dt, -VMAX, VMAX); else if (v) { var r = REM * dt; v = Math.abs(v) <= r ? 0 : v - Math.sign(v) * r; }
        pos += v * dt;
        if (pos < ONDER || pos > BOVEN) { pos = klem(pos, ONDER, BOVEN); if (Math.abs(v) > 0.35) { schok = kort ? 0 : 5; api.sfx("pop"); if (!kort) for (var i = 0; i < 8; i++) vonk.push({ x: rnd(cl, cl + cw), y: gy0 - pos * FH - (v > 0 ? ch : 0), vx: rnd(-80, 80), vy: rnd(-60, 60), t: 0 }); } v = -v * 0.18; }
        if (Math.abs(v) > 0.05) { klaarHier = false; gezegd = false; }
        stil = !dir && Math.abs(v) < 0.01 ? stil + dt : 0;
        if (stil > 0.3 && !klaarHier) kijkStop();
        brom(Math.abs(v) / VMAX);
      } else brom(0);
      duw += (klem((v - vOud) / Math.max(dt, 0.001), -4, 4) - duw) * Math.min(1, dt * 10); vOud = v;
      var py = gy0 - pos * FH;
      rijders.concat(lopers, wacht.filter(Boolean)).forEach(function (p) {
        p.bubbel = Math.max(0, p.bubbel - dt); p.duizel = Math.max(0, p.duizel - dt); p.a = p.verdwijn && !p.anim ? 0 : Math.min(1, p.a + dt * 4);
        if (p.anim) { var a = p.anim; a.t += dt; var f = Math.min(1, a.t / a.d); p.x = a.x0 + (a.x1 - a.x0) * f; p.y = a.y0 + (a.y1 - a.y0) * f - Math.abs(Math.sin(f * a.hops * Math.PI)) * ds * 0.42; p.rot = a.tuimel ? f * Math.PI * 2 : 0; if (p.verdwijn) p.a = 1 - f * f; if (f >= 1) { p.anim = null; p.rot = 0; if (a.na) a.na(); } }
        else if (p.in) { p.x = slotX(p.slot); p.y = py; }
      });
      lopers = lopers.filter(function (p) { return !p.weg; });
      for (var k = plussen.length - 1; k >= 0; k--) { plussen[k].t += dt; if (plussen[k].t > 1.3) plussen.splice(k, 1); }
      for (k = vonk.length - 1; k >= 0; k--) { var q = vonk[k]; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 300 * dt; if (q.t > 0.4) vonk.splice(k, 1); }
    }

    function dier(p) {
      if (p.a <= 0) return; var veer = p.in && !p.anim ? klem(duw * 1.6, -5, 5) : 0;
      c.save(); c.globalAlpha = p.a; c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(p.x, (p.anim ? Math.max(p.anim.y0, p.anim.y1) : p.y) - 1, ds * 0.32, 3, 0, 0, 7); c.fill();
      c.translate(p.x, p.y - ds * 0.5 + veer * 0.4); if (p.duizel > 0 && !p.anim) c.rotate(Math.sin(nu * 14) * 0.16); c.rotate(p.rot); c.scale(1 + veer * 0.012, 1 - veer * 0.02);
      c.font = ds + "px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#000"; c.fillText(p.e, 0, ds * 0.06); c.restore();
      if (p.duizel > 0 && !p.anim) { c.font = ds * 0.5 + "px serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("💫", p.x + Math.cos(nu * 9) * ds * 0.3, p.y - ds * 1.05); }
    }
    function wens(p) {
      if (p.a < 0.6 || p.verdwijn || (p.anim && !p.in && p.anim.tuimel)) return; var E = ETAGE[p.naar], x = p.x, y = p.y - ds - 15 + (p.in && !p.anim ? klem(duw * 1.6, -5, 5) * 0.4 : 0);
      if (p.bubbel > 0) {
        var k = kort ? 1 : uitBack(Math.min(1, (1.9 - p.bubbel) * 5)) * Math.min(1, p.bubbel * 6); c.save(); c.font = "800 16px " + TXT; var tw = c.measureText(E.roep).width + 22; x = klem(x, tw / 2 + 4, W - tw / 2 - 4); c.translate(x, y + 12); c.scale(k, k);
        c.fillStyle = "#fffaf0"; c.strokeStyle = "#231c33"; c.lineWidth = 2; rond(c, -tw / 2, -44, tw, 32, 12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-6, -13); c.lineTo(p.x - x, -3); c.lineTo(6, -13); c.fill(); c.stroke(); c.fillRect(-7, -15, 14, 3);
        c.fillStyle = "#231c33"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(E.roep, 0, -27.5); c.restore(); return;
      }
      c.fillStyle = E.k; c.strokeStyle = "rgba(35,28,51,.55)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 5, y + 9); c.lineTo(x, y + 16); c.lineTo(x + 5, y + 9); c.fill(); c.beginPath(); c.arc(x, y, 12.5, 0, 7); c.fill(); c.stroke();
      c.fillStyle = E.inkt; c.font = "800 16px " + TXT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(E.kort, x, y + 1);
    }
    function teken() {
      if (!W || !huis) return; var i, py = gy0 - pos * FH, mid = sl + sw / 2;
      c.save(); c.clearRect(0, 0, W, H); if (schok > 0.3) c.translate(Math.sin(nu * 70) * schok * 0.5, Math.cos(nu * 61) * schok);
      c.drawImage(huis, 0, 0, W, H);
      /* contragewicht, kabels en het wiel */
      var gw = cw * 0.3, gyy = fy(2 - pos) - ch * 0.55, wy = top - dakH * 0.3;
      c.strokeStyle = "#8a93c4"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(mid + 7, wy); c.lineTo(mid + 7, gyy - ch * 0.2); c.moveTo(mid - 7, wy); c.lineTo(mid - 7, py - ch - 12); c.stroke();
      c.fillStyle = "#3b4573"; rond(c, mid + 7 - gw / 2, gyy - ch * 0.2, gw, ch * 0.4, 3); c.fill(); c.fillStyle = "#515d94"; for (i = 0; i < 3; i++) c.fillRect(mid + 7 - gw / 2 + 3, gyy - ch * 0.2 + 5 + i * (ch * 0.4 - 8) / 3, gw - 6, 2);
      c.save(); c.translate(mid, wy); c.rotate(pos * 5); c.fillStyle = "#e0b04a"; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.strokeStyle = "#6b4a12"; c.lineWidth = 2; c.beginPath(); for (i = 0; i < 3; i++) { c.moveTo(0, 0); c.lineTo(Math.cos(i * 2.094) * 8, Math.sin(i * 2.094) * 8); } c.stroke(); c.restore();
      /* lampjes bij elke vloer: groen als de lift precies goed staat */
      for (i = 0; i < 3; i++) { var mis = Math.abs(pos - i), k = mis <= 0.05 ? "#5dfc9d" : mis <= 0.14 ? "#ffd95a" : "#59628f"; [sl - 9, sl + sw + 9].forEach(function (x) { if (mis <= 0.05) { c.fillStyle = "rgba(93,252,157,.3)"; c.beginPath(); c.arc(x, fy(i) - 12, 9, 0, 7); c.fill(); } c.fillStyle = "#231c33"; c.beginPath(); c.arc(x, fy(i) - 12, 5.5, 0, 7); c.fill(); c.fillStyle = k; c.beginPath(); c.arc(x, fy(i) - 12, 3.8, 0, 7); c.fill(); }); }
      /* de liftkooi */
      var licht = c.createLinearGradient(0, py - ch, 0, py); licht.addColorStop(0, "#fff7df"); licht.addColorStop(1, "#f1dcae"); c.fillStyle = licht; rond(c, cl, py - ch, cw, ch, 7); c.fill();
      c.fillStyle = "rgba(120,80,30,.16)"; c.fillRect(cl, py - ch * 0.34, cw, 2); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(mid, py - ch + 5, cw * 0.2, 3, 0, 0, 7); c.fill();
      rijders.forEach(function (p) { if (p.in && !p.anim) dier(p); });
      /* glazen deuren */
      var dw = (cw / 2 - 3) * (1 - deur * 0.86); c.fillStyle = "rgba(170,225,240,.3)"; c.fillRect(cl + 3, py - ch + 3, dw, ch - 6); c.fillRect(cl + cw - 3 - dw, py - ch + 3, dw, ch - 6);
      c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1.5; c.strokeRect(cl + 3, py - ch + 3, dw, ch - 6); c.strokeRect(cl + cw - 3 - dw, py - ch + 3, dw, ch - 6);
      if (dw > 14) { c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cl + 8, py - ch * 0.55); c.lineTo(cl + 8 + Math.min(dw - 10, 16), py - ch + 8); c.stroke(); }
      c.strokeStyle = "#2f8f86"; c.lineWidth = 6; rond(c, cl, py - ch, cw, ch, 7); c.stroke(); c.strokeStyle = "#1f5f4e"; c.lineWidth = 1.5; rond(c, cl - 3, py - ch - 3, cw + 6, ch + 6, 9); c.stroke();
      c.fillStyle = "#e0b04a"; rond(c, cl - 5, py - 2, cw + 10, 5, 2.5); c.fill();
      /* het schermpje boven de deur */
      c.fillStyle = "#1f5f4e"; rond(c, mid - 24, py - ch - 16, 48, 16, 5); c.fill(); c.fillStyle = "#12241f"; rond(c, mid - 19, py - ch - 13.5, 38, 11, 3); c.fill();
      c.fillStyle = "#ffb347"; c.font = "800 11px " + TXT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText((v > 0.05 ? "▲ " : v < -0.05 ? "▼ " : "") + ETAGE[klem(Math.round(pos), 0, 2)].kort, mid, py - ch - 7.5);
      if (bel < 0.5 && !kort) { c.strokeStyle = "rgba(255,217,90," + (1 - bel * 2) + ")"; c.lineWidth = 3; c.beginPath(); c.arc(mid, py - ch - 8, 14 + bel * 60, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      /* dieren buiten de lift */
      wacht.forEach(function (p) { if (p) dier(p); }); lopers.forEach(dier); rijders.forEach(function (p) { if (!p.in || p.anim) dier(p); });
      wacht.forEach(function (p) { if (p) wens(p); }); rijders.forEach(wens);
      vonk.forEach(function (q) { c.fillStyle = "rgba(255,217,90," + (1 - q.t / 0.4) + ")"; c.fillRect(q.x, q.y, 3, 3); });
      plussen.forEach(function (q) { var f = q.t / 1.3, k = kort ? 1 : uitBack(Math.min(1, q.t * 5)); c.save(); c.globalAlpha = f > 0.7 ? (1 - f) / 0.3 : 1; c.translate(q.x, Math.max(18, q.y - (kort ? 0 : f * 22))); c.scale(k, k); c.font = "800 20px " + KOP; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 5; c.strokeStyle = "#231c33"; c.lineJoin = "round"; c.strokeText(q.tekst, 0, 0); c.fillStyle = q.k; c.fillText(q.tekst, 0, 0); c.restore(); });
      c.restore();
    }
    function lus(t) { if (uit) return; raf = requestAnimationFrame(lus); var dt = tv ? Math.min(0.05, (t - tv) / 1000) : 0; tv = t; if (cv.clientWidth !== W || cv.clientHeight !== H) maat(); if (!W) return; stap(dt); teken(); }

    /* ---- bediening: vasthouden is rijden, loslaten is remmen ---- */
    function zet(r, knop, aan) { if (aan) { if (fase !== "rijd") return; dir = r; knop.classList.add("aan"); (r > 0 ? neer : op).classList.remove("aan"); } else { if (dir === r) dir = 0; knop.classList.remove("aan"); } }
    function houd(knop, r) {
      knop.addEventListener("pointerdown", function (e) { e.preventDefault(); try { knop.setPointerCapture(e.pointerId); } catch (x) {} zet(r, knop, true); });
      ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach(function (n) { knop.addEventListener(n, function () { zet(r, knop, false); }); });
      knop.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) zet(r, knop, true); } });
      knop.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") zet(r, knop, false); });
      knop.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
    houd(op, 1); houd(neer, -1);
    function toets(e) { var r = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0; if (!r || uit) return; e.preventDefault(); if (e.type === "keydown") { if (!e.repeat) zet(r, r > 0 ? op : neer, true); } else zet(r, r > 0 ? op : neer, false); }
    document.addEventListener("keydown", toets); document.addEventListener("keyup", toets);

    maat(); zetDier(0); K.later(function () { zetDier(heel(1, 2)); }, 250);
    raf = requestAnimationFrame(lus);
    api.aftel(function () { if (uit) return; fase = "rijd"; zeg("Stop gelijk met de vloer. Dan stappen de dieren in en uit."); }, cv.parentNode);
    return function () { uit = true; cancelAnimationFrame(raf); K.stop(); stopPas(); document.removeEventListener("keydown", toets); document.removeEventListener("keyup", toets); if (motor) { try { motor.os.stop(); motor.os.disconnect(); motor.ga.disconnect(); } catch (e) {} motor = null; } };
  } });
  /* ================= Vallende woorden: een oude computer met grote toetsen =================
     Het woord valt. Tik de letters in de goede volgorde op de eigen toetsen. Er komt geen toetsenbord van de iPad in beeld. */
  Quest.game("typen", { titel: "Vallende woorden", icoon: "⌨️", render: function (host, o, api) {
    var el = api.el, kort = !!api.reduced, rk = api.reeks(), K = klok();
    var lijst = (o.woorden || ["school", "aula", "pauze", "mentor", "rooster", "lokaal"]).map(function (w) { return String(w).toLowerCase().replace(/[^a-z]/g, ""); }).filter(function (w) { return w.length > 1 && w.length < 11; });
    lijst = api.shuffle(lijst).sort(function (a, b) { return a.length - b.length; });
    var N = lijst.length, EXTRA = "etnrsoaidlkgmpubvhjwz";
    var teller = el("span", { class: "tp-teller", text: "Woord 1 van " + N }), scoreTxt = el("strong", { text: "0" }), led = el("i", { class: "tp-led", "aria-hidden": "true" });
    var scherm = el("div", { class: "tp-scherm" }, el("div", { class: "tp-hud" }, teller, el("span", { class: "tp-punten" }, scoreTxt, " punten")), el("div", { class: "tp-bodem", "aria-hidden": "true" }));
    var kast = el("div", { class: "tp-kast" }, scherm, el("div", { class: "tp-rand", "aria-hidden": "true" }, el("span", { text: "Vellesan 64" }), led));
    var toetsen = el("div", { class: "tp-toetsen", role: "group", "aria-label": "Letters" });
    var msg = el("p", { class: "g-msg tp-msg", "aria-live": "polite", text: "Tik de letters van het woord. Begin vooraan." });
    var wrap = el("div", { class: "tp" }, kast, msg, toetsen);
    host.appendChild(wrap);
    var stopPas = passend(host, wrap, 420);

    var vallend = [], actief = null, volgende = 0, klaar = 0, gemist = 0, fouten = 0, score = 0, slot = false, loopt = false, uit = false, af = false, raf = 0, tv = 0, wachtNieuw = 0, knoppen = {};
    function zeg(t) { msg.textContent = t; }
    function punten(n) { score += n; scoreTxt.textContent = String(score); }

    function nieuwWoord() {
      var tekst = lijst[volgende], nr = volgende++, w = { tekst: tekst, i: 0, f: 0, fout: 0, foutHier: 0, spans: [], x: 0 };
      w.duur = (6 + tekst.length * 1.25) * (1 - 0.22 * nr / Math.max(1, N - 1));
      w.el = el("div", { class: "tp-woord", role: "img", "aria-label": tekst }); tekst.split("").forEach(function (l) { var sp = el("span", { class: "tp-l", "aria-hidden": "true", text: l }); w.spans.push(sp); w.el.appendChild(sp); });
      scherm.appendChild(w.el); var ruim = scherm.clientWidth - w.el.offsetWidth - 16; w.x = 8 + Math.max(0, ruim) * (0.5 + rnd(-0.4, 0.4)); vallend.push(w); zetPlek(w);
      if (!kort) try { w.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); } catch (e) {}
    }
    function zetPlek(w) {
      var hoog = scherm.clientHeight - 44 - 14 - w.el.offsetHeight, f = kort ? Math.floor(w.f * 12) / 12 : w.f;
      w.el.style.transform = "translate3d(" + w.x.toFixed(1) + "px," + (44 + Math.max(0, hoog) * Math.min(1, f)).toFixed(1) + "px,0)";
    }
    /* de toetsen: de letters van het woord door elkaar, met een paar letters die er niet in zitten */
    function bouwToetsen(w) {
      knoppen = {}; toetsen.textContent = ""; if (!w) return;
      var uniek = []; w.tekst.split("").forEach(function (l) { if (uniek.indexOf(l) < 0) uniek.push(l); });
      var aantal = klem(Math.ceil((uniek.length + (volgende > N / 2 ? 3 : 2)) / 2) * 2, 6, 10), nep = api.shuffle(EXTRA.split("").filter(function (l) { return uniek.indexOf(l) < 0; })).slice(0, aantal - uniek.length);
      var letters = api.shuffle(uniek.concat(nep)); toetsen.style.setProperty("--kol", String(Math.ceil(letters.length / 2)));
      letters.forEach(function (l, n) {
        var b = el("button", { type: "button", class: "tp-toets", "aria-label": "Letter " + l }, el("span", { text: l })), raakte = false; knoppen[l] = b;
        b.addEventListener("pointerdown", function (e) { if (e.button) return; e.preventDefault(); raakte = true; druk(l); });
        b.addEventListener("click", function () { if (raakte) { raakte = false; return; } druk(l); });
        toetsen.appendChild(b);
        if (!kort) try { b.animate([{ transform: "translateY(10px) scale(.9)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, delay: n * 18, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }); } catch (e) {}
      });
      werkToetsen(w);
    }
    function werkToetsen(w) { var rest = w.tekst.slice(w.i); Object.keys(knoppen).forEach(function (l) { var op = w.tekst.indexOf(l) >= 0 && rest.indexOf(l) < 0; knoppen[l].classList.toggle("op", op); knoppen[l].classList.remove("tip"); }); }
    function kiesActief() {
      var best = null; vallend.forEach(function (w) { if (!w.weg && (!best || w.f > best.f)) best = w; });
      if (best === actief) return; if (actief && actief.el) actief.el.classList.remove("nu"); actief = best; if (actief) { actief.el.classList.add("nu"); wijs(actief); teller.textContent = "Woord " + Math.min(N, klaar + gemist + 1) + " van " + N; } bouwToetsen(actief);
    }
    function wijs(w) { w.spans.forEach(function (sp, n) { sp.classList.toggle("hier", n === w.i); }); }
    function vlieg(l, van, naar, na) {
      if (kort || !van || !van.animate) { na(); return; }
      var a = van.getBoundingClientRect(), b = naar.getBoundingClientRect(), v = el("div", { class: "tp-vlieg", "aria-hidden": "true", text: l }); document.body.appendChild(v);
      var x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
      var an = v.animate([{ transform: "translate(" + x0 + "px," + y0 + "px) translate(-50%,-50%) scale(1.2)", opacity: 1 }, { transform: "translate(" + x1 + "px," + y1 + "px) translate(-50%,-50%) scale(.8)", opacity: 1 }], { duration: 170, easing: "cubic-bezier(.3,.1,.3,1)" });
      an.onfinish = an.oncancel = function () { v.remove(); na(); };
    }
    function druk(l) {
      var w = actief; if (!loopt || af || !w || slot) return; var b = knoppen[l];
      if (l === w.tekst.charAt(w.i)) {
        var sp = w.spans[w.i], n = w.i; w.i++; w.foutHier = 0; punten(5); api.sfx("note:" + Math.min(11, n * 2)); if (b) api.plof(b);
        vlieg(l, b, sp, function () { sp.classList.add("aan"); if (!kort && sp.animate) try { sp.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 200, easing: "ease-out" }); } catch (e) {} });
        if (w.i >= w.tekst.length) { af_(w); return; } wijs(w); werkToetsen(w);
      } else {
        fouten++; w.fout++; w.foutHier++; w.f = Math.min(0.999, w.f + 0.05); slot = true; K.later(function () { slot = false; }, 320); rk.fout(b || toetsen);
        scherm.classList.remove("fout"); void scherm.offsetWidth; scherm.classList.add("fout");
        zeg("Die letter is het niet. Kijk naar het streepje.");
        if (w.foutHier >= 2 && knoppen[w.tekst.charAt(w.i)]) knoppen[w.tekst.charAt(w.i)].classList.add("tip");
      }
    }
    function af_(w) {
      w.weg = true; klaar++; var bonus = 20 + Math.round((1 - w.f) * 20), r = 0;
      if (!w.fout) { r = rk.goed(w.el); if (r > 1) bonus += Math.min(40, (r - 1) * 10); } else api.sfx("good");
      punten(bonus); K.later(function () { api.plus(w.el, "+" + bonus, r >= 3 ? "reeks" : ""); if (!kort) api.burst(w.el, 14); }, 150);
      w.el.classList.add("goed"); w.el.classList.remove("nu"); zeg(w.fout ? "Goed: " + w.tekst + "!" : "Foutloos: " + w.tekst + "!");
      ruim(w, [{ transform: w.el.style.transform + " scale(1)", opacity: 1 }, { transform: w.el.style.transform + " scale(1.25)", opacity: 1, offset: 0.4 }, { transform: w.el.style.transform + " scale(1.5)", opacity: 0 }], 620);
      kiesActief(); wachtNieuw = Math.min(wachtNieuw, 0.35);
    }
    function crash(w) {
      w.weg = true; gemist++; rk.fout(); if (!kort) api.schud(kast, 7); w.el.classList.add("mis"); w.el.classList.remove("nu"); zeg("Te laat: " + w.tekst + ". Op naar het volgende woord!");
      if (!kort) w.spans.forEach(function (sp, n) { try { sp.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + rnd(-26, 26) + "px," + rnd(6, 18) + "px) rotate(" + rnd(-70, 70) + "deg)", opacity: 0 }], { duration: 520, delay: n * 20, easing: "ease-in", fill: "forwards" }); } catch (e) {} });
      ruim(w, null, 640); kiesActief(); wachtNieuw = Math.min(wachtNieuw, 0.5);
    }
    function ruim(w, frames, ms) {
      if (frames && !kort && w.el.animate) try { w.el.animate(frames, { duration: ms, easing: "ease-out", fill: "forwards" }); } catch (e) {}
      K.later(function () { w.el.remove(); vallend = vallend.filter(function (v) { return v !== w; }); if (volgende >= N && !vallend.length) einde(); }, ms);
    }
    function einde() {
      if (af) return; af = true; loopt = false; toetsen.textContent = ""; knoppen = {}; led.classList.add("uit");
      zeg("Klaar! " + klaar + " van de " + N + " woorden gehaald.");
      K.later(function () { api.done(klaar >= N - 1 && fouten <= 4 ? 3 : klaar >= Math.ceil(N / 3) ? 2 : 1, { score: score }); uit = true; }, 500);
    }
    function lus(t) {
      if (uit) return; raf = requestAnimationFrame(lus); var dt = tv ? Math.min(0.05, (t - tv) / 1000) : 0; tv = t; if (!loopt) return;
      var levend = vallend.filter(function (w) { return !w.weg; });
      wachtNieuw -= dt;
      if (volgende < N && wachtNieuw <= 0 && (levend.length === 0 || (levend.length === 1 && levend[0].f > 0.6))) { nieuwWoord(); wachtNieuw = 1.2; }
      vallend.forEach(function (w) { if (w.weg) return; w.f += dt / w.duur; if (w.f >= 1) { w.f = 1; zetPlek(w); crash(w); } else zetPlek(w); });
      kiesActief();
    }
    function toets(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1 || !loopt) return; var l = e.key.toLowerCase(); if (l < "a" || l > "z") return;
      e.preventDefault(); if (!e.repeat) druk(l);
    }
    document.addEventListener("keydown", toets);
    raf = requestAnimationFrame(lus);
    api.aftel(function () { if (uit) return; loopt = true; }, scherm);
    return function () { uit = true; cancelAnimationFrame(raf); K.stop(); stopPas(); document.removeEventListener("keydown", toets); [].forEach.call(document.querySelectorAll(".tp-vlieg"), function (n) { n.remove(); }); };
  } });
})();
