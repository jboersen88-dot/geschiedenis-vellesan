/* Missie Vellesan: kern van de rondleiding (router, opslag, kaart, stops, scanner, effecten, geluid).
   Inhoud staat in data/stops.js, mini-games in js/games-*.js (contract: GAMES.md). */
(function () {
  "use strict";
  var KEY = "vellesan-missie-v2";          // nieuwe sleutel; v1 (oude rondleiding) blijft onaangeroerd
  var D = window.RONDLEIDING || {};
  /* stops en bonus-stops met uit: true doen niet mee (zie SCHEMA.md). De id's blijven bestaan voor de opslag. */
  function aan(x) { return !(x && x.uit); }
  /* stop met na: "s16" staat achteraan in de lijst (zo blijven #/stop/N-links kloppen), maar komt in de route na s16 */
  function opRoute(lijst) {
    var uit = lijst.filter(function (s) { return !s.na; });
    lijst.forEach(function (s) { if (s.na) uit.splice(uit.map(function (x) { return x.id; }).indexOf(s.na) + 1, 0, s); });
    return uit;
  }
  var etages = D.etages || [], stops = opRoute((D.stops || []).filter(aan)), bonus = (D.bonus || []).filter(aan);
  var uitCodes = {}, uitIds = {};
  (D.stops || []).concat(D.bonus || []).forEach(function (x) { if (x && x.uit) { uitIds[x.id] = true; if (x.code) uitCodes[String(x.code).toUpperCase()] = true; } });
  var UIT_MSG = "Deze plek doet dit jaar niet mee. Ga verder met je missie.";
  var QR = !!D.qrVerplicht;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.getElementById("main");
  var BASETITLE = document.title;

  /* ================= opslag ================= */
  function fresh() { return { agent: null, briefed: false, found: {}, secrets: {}, opd: {}, sterren: {}, done: {}, ans: {}, kluis: false, geluid: true, laatst: null, zaak: null, loper: null, uitleg: {} }; }
  var state = fresh();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var p = JSON.parse(raw); if (p && typeof p === "object") for (var k in state) if (p[k] !== undefined) state[k] = p[k]; }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var photoURLs = {};
  var pendingScan = null;                  // gescande code van een kind dat nog geen onderzoeker heeft gekozen

  /* ================= helpers ================= */
  function el(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "class") n.className = v;
      else if (k === "style" && typeof v === "object") { for (var s in v) n.style.setProperty(s, v[s]); }
      else if (k.indexOf("on") === 0 && typeof v === "function") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (var i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function add(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(n, x); }); return; }
    n.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function btn(label, cls, fn, aria) { return el("button", { type: "button", class: "btn " + (cls || ""), onclick: fn, "aria-label": aria || null }, label); }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  var SVG = {
    scan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>',
    locker: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 10h6M15 14v2"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',
    walk: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M8 12l2-4 4 1 2 3 2 1M12 9l-1 6"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="none"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4M6 5h12l-2.5 4L18 13H6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9a14 14 0 0 1 20 0M5 12.5a9.5 9.5 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/><path d="M4 4l16 16"/></svg>',
    film: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>'
  };
  function icon(name, cls) { return el("span", { class: "ic " + (cls || ""), html: SVG[name] }); }

  /* ================= geluid (WebAudio, geen bestanden) ================= */
  var AC = null, master = null;
  function audio() {
    if (!state.geluid) return null;
    if (!AC) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try {
        AC = new C(); master = AC.createGain(); master.gain.value = 0.35;
        /* zachte compressor en een kleine galm: klinkt voller dan losse piepjes */
        var comp = AC.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
        master.connect(comp); comp.connect(AC.destination);
        var len = Math.floor(AC.sampleRate * 1.1), ir = AC.createBuffer(2, len, AC.sampleRate);
        for (var ch = 0; ch < 2; ch++) { var dd = ir.getChannelData(ch); for (var k = 0; k < len; k++) dd[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3); }
        var rev = AC.createConvolver(), wet = AC.createGain(); rev.buffer = ir; wet.gain.value = 0.22;
        master.connect(rev); rev.connect(wet); wet.connect(comp);
      } catch (e) { return null; }
    }
    if (AC.state === "suspended") { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  function tone(f, t0, dur, type, vol, slideTo) {
    var a = audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + (t0 || 0);
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.5, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (type === "square" || type === "sawtooth") { var lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400; o.connect(lp); lp.connect(g); } else o.connect(g);
    g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  /* ruis die door een filter zwiept: een zachte "swoosh" bij het wisselen van scherm */
  function sweep(t0, dur, vol, f1, f2) {
    var a = audio(); if (!a) return;
    var len = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter(), t = a.currentTime + (t0 || 0);
    f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.buffer = b; s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  function noise(t0, dur, vol, hp) {
    var a = audio(); if (!a) return;
    var len = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
    f.type = "highpass"; f.frequency.value = hp || 1200;
    s.buffer = b; g.gain.value = vol || 0.3; s.connect(f); f.connect(g); g.connect(master);
    s.start(a.currentTime + (t0 || 0));
  }
  var lastSfx = 0, wissel = 1;               // wissel: elk geluid net iets anders, dan gaat het niet vervelen
  function sfx(name) {
    if (!state.geluid) return;
    var now = Date.now();
    if ((name === "zoomin" || name === "zoomout") && now - lastSfx < 250) return;
    lastSfx = now; wissel = 0.95 + Math.random() * 0.1;
    var tr = { good: 18, bad: [40, 40, 40], coin: 14, unlock: [20, 40, 60], boom: 200, klok: 60, stempel: 40, bel: [80, 60, 80] }[name];
    if (tr && navigator.vibrate && !reduced && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) { try { navigator.vibrate(tr); } catch (e) {} }
    var m = /^note:(\d+)$/.exec(name || "");
    if (m) { var f = 523.25 * Math.pow(2, +m[1] / 12); tone(f, 0, 0.5, "triangle", 0.5); tone(f * 2, 0, 0.25, "sine", 0.12); return; }
    switch (name) {
      case "tap": tone(880 * wissel, 0, 0.06, "sine", 0.25); break;
      case "pop": tone(500 * wissel, 0, 0.12, "sine", 0.4, 1100 * wissel); break;
      case "tick": tone(1500, 0, 0.03, "square", 0.08); break;
      case "good": tone(660 * wissel, 0, 0.12, "triangle", 0.4); tone(990 * wissel, 0.09, 0.22, "triangle", 0.4); break;
      case "bad": tone(220, 0, 0.22, "sawtooth", 0.18, 160); break;
      case "coin": tone(988 * wissel, 0, 0.08, "square", 0.15); tone(1319 * wissel, 0.08, 0.3, "square", 0.15); break;
      case "whoosh": noise(0, 0.45, 0.25, 600); break;
      case "fizz": noise(0, 1.4, 0.35, 2500); break;
      case "unlock": tone(392, 0, 0.1, "square", 0.15); tone(523, 0.08, 0.1, "square", 0.15); tone(784, 0.16, 0.35, "triangle", 0.4); noise(0, 0.08, 0.3, 3000); break;
      case "win": [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.4, "triangle", 0.35); }); tone(1568, 0.45, 0.6, "sine", 0.2); break;
      case "zoomin": sweep(0, 0.38, 0.16, 400, 2600); break;
      case "zoomout": sweep(0, 0.38, 0.14, 2200, 350); break;
      case "bel": [0, 0.5, 1].forEach(function (t) { [1318, 1661, 2637].forEach(function (f, i) { tone(f, t, 0.9, "sine", 0.3 / (i + 1)); }); }); break;
      case "klok": [[1, 0.42, 2.6], [2, 0.3, 2.1], [2.41, 0.2, 1.5], [3, 0.16, 1.2], [4.52, 0.1, 0.8], [6.3, 0.05, 0.4]].forEach(function (d) { tone(523 * d[0], 0, d[2], "sine", d[1]); }); noise(0, 0.05, 0.25, 2500); break;   // één slag op de schoolbel
      case "stempel": tone(150, 0, 0.16, "sine", 0.7, 60); noise(0, 0.09, 0.4, 500); break;
      case "boom": tone(110, 0, 0.6, "sine", 0.6, 40); noise(0, 0.5, 0.25, 200); break;
    }
  }
  function speak(t, lang) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t); u.lang = lang || "nl-NL"; u.rate = 0.9;
      var vs = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.replace("_", "-").toLowerCase().indexOf((lang || "nl").slice(0, 2).toLowerCase()) === 0; });
      if (vs.length) u.voice = vs[0];
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ================= effecten ================= */
  var COLORS = ["#f39200", "#ffb347", "#ff8d90", "#2f8f86", "#7dd3fc", "#ffffff", "#fde047"];
  function burst(target, n) {
    if (reduced) return;
    var r = target && target.getBoundingClientRect ? target.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var layer = el("div", { class: "fx-layer", "aria-hidden": "true" });
    document.body.appendChild(layer);
    n = n || 26;
    for (var i = 0; i < n; i++) {
      var p = el("i", { class: "fx-p" });
      var ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 120, sz = 5 + Math.random() * 8;
      p.style.left = cx + "px"; p.style.top = cy + "px"; p.style.width = sz + "px"; p.style.height = sz + "px";
      p.style.background = COLORS[i % COLORS.length];
      p.style.setProperty("--dx", Math.cos(ang) * dist + "px"); p.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      p.style.animationDelay = (Math.random() * 0.08) + "s";
      layer.appendChild(p);
    }
    setTimeout(function () { layer.remove(); }, 1200);
  }
  function confetti(ms) {
    if (reduced) return;
    var c = el("canvas", { class: "fx-confetti", "aria-hidden": "true" });
    document.body.appendChild(c);
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    var x = c.getContext("2d"); x.scale(dpr, dpr);
    var ps = [];
    for (var i = 0; i < 160; i++) ps.push({ x: W / 2 + (Math.random() - 0.5) * 80, y: H * 0.35, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, c: COLORS[i % COLORS.length] });
    var t0 = performance.now(), end = ms || 3200;
    (function f(t) {
      var dt = t - t0; x.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - dt / end); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      if (dt < end) requestAnimationFrame(f); else c.remove();
    })(t0);
  }
  function toast(html, kind) {
    var t = el("div", { class: "toast " + (kind || ""), role: "status", html: html });
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("in"); });
    setTimeout(function () { t.classList.remove("in"); setTimeout(function () { t.remove(); }, 500); }, 3200);
  }

  /* beweging (apparaat kantelen/schudden). iOS vraagt toestemming; moet vanuit een tik worden aangeroepen. */
  function askMotion() {
    var reqs = [];
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") reqs.push(DeviceOrientationEvent.requestPermission());
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === "function") reqs.push(DeviceMotionEvent.requestPermission());
    if (!reqs.length) return Promise.resolve(true);
    return Promise.all(reqs).then(function (r) { return r.every(function (x) { return x === "granted"; }); }).catch(function () { return false; });
  }
  function motion(cb) {
    var last = 0, stopped = false;
    function onM(e) {
      var a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
      var mag = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0), now = Date.now();
      var shake = Math.abs(mag - last) > 14; last = mag;
      cb({ x: a.x || 0, y: a.y || 0, z: a.z || 0, shake: shake, t: now });
    }
    askMotion().then(function (ok) { if (ok && !stopped) window.addEventListener("devicemotion", onM); });
    return function () { stopped = true; window.removeEventListener("devicemotion", onM); };
  }

  /* waar kijkt de camera heen? cb(richting 0-360, hoogte -90 tot 90). Geeft een stop-functie terug. */
  function kijk(cb) {
    var stopped = false;
    function onO(e) { if (e.alpha == null || e.beta == null) return; var r = Math.PI / 180; cb(camHeading(e.alpha, e.beta, e.gamma || 0), Math.asin(-Math.cos(e.beta * r) * Math.cos((e.gamma || 0) * r)) / r); }
    askMotion().then(function (ok) { if (ok && !stopped) window.addEventListener("deviceorientation", onO); });
    return function () { stopped = true; window.removeEventListener("deviceorientation", onO); };
  }

  /* ================= berekeningen ================= */
  /* sleutel "s05:0" telt alleen mee als de stop (of de speelhal) aanstaat */
  function actief(key) { var id = String(key).split(":")[0]; return id === "hal" || stops.some(function (s) { return s.id === id; }); }
  function isOpen(s) { return !QR || !!state.found[s.id] || !!state.done[s.id]; }
  function isDone(s) { return !!state.done[s.id]; }
  function doneCount() { return stops.filter(isDone).length; }
  function nextIdx() { for (var i = 0; i < stops.length; i++) if (!isDone(stops[i])) return i; return -1; }
  function totalStars() { var n = 0; for (var k in state.sterren) if (actief(k)) n += state.sterren[k] || 0; bonus.forEach(function (b) { if (state.secrets[b.id]) n += 2; }); return n; }
  function maxStars() { var n = 0; stops.forEach(function (s) { n += 3 * (s.opdrachten || []).length; }); return n + bonus.length * 2; }
  /* prijs: na een aantal gespeelde spelletjes (stops en speelhal samen) */
  var hal = D.speelhal || [];
  var HAL = { id: "hal", naam: "Speelhal", opdrachten: hal, arcade: true };
  function prizeGoal() { var n = (D.prijs && D.prijs.aantal) || 8; var max = hal.length; stops.forEach(function (s) { max += (s.opdrachten || []).length; }); return Math.max(1, Math.min(n, max)); }
  function playedCount() { var n = 0; for (var k in state.opd) if (state.opd[k] && actief(k)) n++; return n; }
  function prizeLeft() { return Math.max(0, prizeGoal() - playedCount()); }
  function prizeWon() { return prizeLeft() === 0; }
  /* korte stemfragmenten (ElevenLabs) en AI-illustraties; staan in stops.js onder stemmen en beelden */
  var voEl = null;
  function stem(k) {
    var f = D.stemmen && D.stemmen[k]; if (!f || !state.geluid) return;
    try { if (!voEl) voEl = new Audio(); voEl.pause(); voEl.src = f; var pr = voEl.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  function stemStop() { try { if (voEl) voEl.pause(); } catch (e) {} }
  /* plaatje van een kluisspul (Firefly), anders het emoji-teken */
  function itemArt(s, cls) {
    var dir = D.itemBeelden;
    if (dir && s.item) return el("img", { class: "item-img " + (cls || ""), src: dir + s.id + ".webp", alt: "", decoding: "async" });
    return el("span", { class: cls || "", text: s.item ? s.item[0] : "★" });
  }
  function aiBeeld(k, cls) {
    var f = D.beelden && D.beelden[k]; if (!f) return null;
    return el("figure", { class: "ai-art " + (cls || "") }, el("img", { src: f, alt: "", loading: "lazy", decoding: "async" }), el("figcaption", { text: "AI-illustratie" }));
  }
  function digits() { return stops.filter(function (s) { return s.cijfer != null; }); }
  /* #/stop/N en ?stop=N: N telt in de volledige lijst in stops.js, ook de stops die uit staan.
     Zo gaan oude links naar dezelfde plek als vroeger. Links in de app gebruiken de id (#/stop/s06). */
  function stopByNr(q) { return /^\d+$/.test(q) ? (D.stops || [])[parseInt(q, 10) - 1] || null : null; }
  function findStop(q) {
    if (!q) return -1;
    if (/^\d+$/.test(q)) { var o = stopByNr(q); return o ? stops.indexOf(o) : -1; }
    for (var i = 0; i < stops.length; i++) if (stops[i].id === q) return i;
    return -1;
  }
  function isUit(q) { var o = stopByNr(q); return !!(uitIds[q] || (o && o.uit)); }
  function stopLink(i) { return "#/stop/" + stops[i].id; }
  function stopNr(i) { return pad(i + 1); }

  /* ================= achtergrond ================= */
  function ambient() {
    if (document.querySelector(".ambient")) return;
    var a = el("div", { class: "ambient", "aria-hidden": "true" }, el("i", { class: "blob b1" }), el("i", { class: "blob b2" }), el("i", { class: "blob b3" }), el("i", { class: "grain" }));
    document.body.insertBefore(a, document.body.firstChild);
  }

  /* ================= scherm wisselen ================= */
  var cleanup = [];
  function onLeave(fn) { cleanup.push(fn); }
  function leave() { var c = cleanup; cleanup = []; c.forEach(function (f) { try { f(); } catch (e) {} }); }
  /* diepte per scherm: dieper = inzoomen, terug = uitzoomen */
  var DEPTH = { intro: 0, setup: 1, map: 2 }, lastDepth = -1;
  function show(view, cls) {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    var key = (cls || "x").split(" ")[0], d = key in DEPTH ? DEPTH[key] : 3;
    var dir = lastDepth < 0 ? "" : d > lastDepth ? "deeper" : d < lastDepth ? "back" : "side";
    lastDepth = d;
    if (dir === "deeper" || dir === "back") sfx(dir === "deeper" ? "zoomin" : "zoomout");
    var old = root.querySelector(".view");
    var r = old && !reduced && dir ? old.getBoundingClientRect() : null;
    root.textContent = "";
    if (r && r.height) {
      old.classList.remove("in", "deeper", "back", "side"); old.classList.add("out", dir);
      old.setAttribute("aria-hidden", "true"); old.inert = true;
      old.style.top = r.top + "px"; old.style.left = r.left + "px"; old.style.width = r.width + "px";
      root.appendChild(old);
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 450);
    }
    var v = el("div", { class: "view " + (cls || "") + (dir ? " " + dir : "") + (key !== "intro" ? " stag" : "") });
    add(v, view);
    root.appendChild(v);
    document.body.className = "on-" + (cls || "x").split(" ")[0];
    /* bij de start-schermen: de startfilm zacht en wazig op de achtergrond */
    var sbg = document.querySelector(".setup-bg");
    if (key === "setup" && D.intro && D.intro.poster) {
      if (!sbg) { sbg = el("div", { class: "setup-bg", "aria-hidden": "true", style: { backgroundImage: "url(" + D.intro.poster + ")" } }); document.body.insertBefore(sbg, root); }
    } else if (sbg) sbg.parentNode.removeChild(sbg);
    window.scrollTo(0, 0);
    /* schermlezers: de titel volgt het scherm, en de focus gaat naar het nieuwe scherm (niet bij het eerste laden) */
    var kop = v.querySelector("h1, h2"), kt = kop ? (kop.getAttribute("aria-label") || kop.textContent || "").trim() : "";
    document.title = kt && kt !== (D.titel || "Missie Vellesan") ? kt + " · " + BASETITLE : BASETITLE;
    if (dir) { try { root.focus({ preventScroll: true }); } catch (e) {} }
    requestAnimationFrame(function () { v.classList.add("in"); });
    return v;
  }
  function hud(extra) {
    var a = state.agent || {};
    return el("header", { class: "hud" },
      el("button", { type: "button", class: "hud-agent", onclick: function () { go("#/kluisje"); }, "aria-label": "Mijn kluisje bekijken" },
        el("span", { class: "avatar", style: { "--c": a.kleur || "#f39200" }, text: a.icoon || "🦊" }),
        el("span", { class: "hud-name" }, el("small", { text: "Onderzoeker" }), el("strong", { text: a.naam || "Nieuwkomer" }))),
      extra || null,
      el("div", { class: "hud-stats" },
        el("button", { type: "button", class: "pill btnpill prize-pill" + (prizeWon() ? " won" : ""), onclick: function () { go("#/speelhal"); }, "aria-label": prizeWon() ? "Prijs vrijgespeeld. Naar de speelhal" : Math.min(playedCount(), prizeGoal()) + " van " + prizeGoal() + " spelletjes voor je prijs. Naar de speelhal" },
          el("span", { "aria-hidden": "true", text: "🎁" }), prizeWon() ? icon("check") : Math.min(playedCount(), prizeGoal()) + "/" + prizeGoal()),
        el("span", { class: "pill star", "aria-label": totalStars() + " sterren" }, icon("star"), String(totalStars())),
        el("button", { type: "button", class: "pill btnpill", "aria-label": state.geluid ? "Geluid uit" : "Geluid aan", onclick: function (e) {
          state.geluid = !state.geluid; save(); var b = e.currentTarget; b.innerHTML = ""; add(b, icon(state.geluid ? "sound" : "mute"));
          b.setAttribute("aria-label", state.geluid ? "Geluid uit" : "Geluid aan"); if (state.geluid) sfx("tap");
        } }, icon(state.geluid ? "sound" : "mute"))));
  }

  /* ================= router ================= */
  var lastFloor = null, pendingBanner = "", pendingGame = false;
  function route() {
    leave();
    var qh = /^#\/?qr=([^&]+)/i.exec(location.hash);
    if (qh) { handleScanned(decodeURIComponent(qh[1]), true); return; }
    var h = location.hash.replace(/^#\/?/, ""), m;
    try {
      if (!state.agent && !/^(stop|bonus)/.test(h)) return renderIntro();
      if ((m = /^stop[=\/](.+)$/.exec(h))) { var q = decodeURIComponent(m[1]), i = findStop(q); if (i < 0) { if (isUit(q)) toast(UIT_MSG); return go("#/kaart"); } return renderStop(i); }
      if (h === "kaart") return renderMap();
      if (h === "kluisje") return renderLocker();
      if (h === "finale") return renderFinale();
      if (h === "dossier") return renderDossier();
      if (h === "bonus") { if (!bonus.length) { toast(UIT_MSG); return go("#/kaart"); } return renderBonus(); }
      if (h === "speelhal") return renderHall();
      if (h === "briefing") return renderBriefing();
      return renderIntro();
    } catch (e) {
      console.error(e);
      show(el("div", { class: "panel center" }, el("p", { text: "Oeps, er ging iets mis." }), btn("Naar de kaart", "", function () { go("#/kaart"); })));
    }
  }
  window.addEventListener("hashchange", route);

  /* ================= intro ================= */
  var AVATARS = ["🦊", "🐼", "🦉", "🐯", "🐙", "🦄", "🐸", "🦁", "🐧", "🐺", "🐲", "🐝"];
  var KLEUREN = ["#f39200", "#2f8f86", "#ff8d90", "#7c6cf0", "#3b82f6", "#22c55e"];
  var NAAM1 = ["Snelle", "Slimme", "Stille", "Dappere", "Vrolijke", "Gouden", "Nieuwsgierige", "Supersonische", "Razende", "Sterke"];
  var NAAM2 = ["Vos", "Panda", "Uil", "Tijger", "Octopus", "Eenhoorn", "Kikker", "Leeuw", "Pinguïn", "Wolf", "Draak", "Bij"];
  function renderIntro() {
    ambient();
    var heeftOnderzoeker = !!state.agent;
    var vid = null;
    if (D.intro && D.intro.clip) {
      /* breed scherm: drieluik van drie staande films, zodat niets uitvergroot hoeft te worden */
      var breed = D.intro.clipBreed && window.matchMedia && window.matchMedia("(min-aspect-ratio: 5/4)").matches;
      vid = el("video", { class: "intro-bg", src: breed ? D.intro.clipBreed : D.intro.clip, poster: breed ? D.intro.posterBreed : D.intro.poster, muted: true, autoplay: true, loop: true, playsinline: true, "aria-hidden": "true", preload: "metadata" });
      vid.muted = true; vid.setAttribute("webkit-playsinline", "");
      var zuinig = !!(navigator.connection && navigator.connection.saveData);   // databesparing aan: alleen de poster
      if (reduced || zuinig) vid.removeAttribute("autoplay");
      var pp = vid.play && !reduced && !zuinig ? vid.play() : null; if (pp && pp.catch) pp.catch(function () {});
    }
    var letters = el("h1", { class: "intro-title", "aria-label": D.titel || "Missie Vellesan" });
    (D.titel || "Missie Vellesan").split(" ").forEach(function (w, wi) {
      var wd = el("span", { class: "w", "aria-hidden": "true" });
      w.split("").forEach(function (ch, ci) { wd.appendChild(el("span", { class: "l", style: { "--d": (wi * 6 + ci) * 0.045 + 0.3 + "s" }, text: ch })); });
      letters.appendChild(wd);
    });
    var view = show([
      vid, el("div", { class: "intro-shade", "aria-hidden": "true" }),
      el("div", { class: "intro-wrap" },
        el("div", { class: "intro-badge" }, el("span", { class: "dot" }), "Open dag · Vellesan College"),
        letters,
        el("p", { class: "intro-lead", text: "Ontdek de school als een echte onderzoeker. Speel " + prizeGoal() + " korte spelletjes en win een prijs!" }),
        el("div", { class: "intro-stats" },
          el("div", null, el("strong", { text: String(stops.length) }), el("span", { text: "plekken" })),
          el("div", null, el("strong", { text: "3" }), el("span", { text: "etages" })),
          el("div", null, el("strong", { text: String(stops.reduce(function (n, s) { return n + (s.opdrachten || []).length; }, hal.length)) }), el("span", { text: "spelletjes" }))),
        heeftOnderzoeker
          ? el("div", { class: "intro-cta" }, btn(["Verder met je missie", icon("next")], "big glow", function () { sfx("whoosh"); go("#/kaart"); }),
              btn("Opnieuw beginnen", "ghost", function () { confirmReset(); }))
          : el("div", { class: "intro-cta" }, btn(["Start de missie", icon("next")], "big glow", function () { sfx("whoosh"); pendingScan = null; renderAgent(); }))
      )
    ], "intro");
    return view;
  }
  function confirmReset() {
    modal(function (close) {
      return [el("h2", { text: "Opnieuw beginnen?" }), el("p", { text: "Alles wat je hebt gevonden op dit apparaat wordt gewist. Doe dit alleen als een nieuw kind gaat beginnen." }),
        el("div", { class: "g-row end" }, btn("Nee", "ghost", close), btn("Ja, wis alles", "", function () {
          state = fresh(); save(); photoURLs = {}; pendingScan = null; close(); go("#/"); route();
        }))];
    });
  }
  function renderAgent() {
    ambient();
    var pick = { icoon: AVATARS[Math.floor(Math.random() * AVATARS.length)], kleur: KLEUREN[0], naam: "" };
    function roll() { pick.naam = NAAM1[Math.floor(Math.random() * NAAM1.length)] + " " + NAAM2[AVATARS.indexOf(pick.icoon) % NAAM2.length]; }
    roll();
    var big = el("div", { class: "agent-big" }), nameEl = el("div", { class: "agent-name", "aria-live": "polite" });
    function paint() {
      big.textContent = pick.icoon; big.style.setProperty("--c", pick.kleur); nameEl.textContent = "Onderzoeker " + pick.naam;
      big.classList.remove("pop"); void big.offsetWidth; big.classList.add("pop");
    }
    var grid = el("div", { class: "agent-grid", role: "group", "aria-label": "Kies je dier" });
    AVATARS.forEach(function (a) {
      grid.appendChild(el("button", { type: "button", class: "agent-opt", "aria-label": "Kies " + NAAM2[AVATARS.indexOf(a)], onclick: function () { pick.icoon = a; roll(); sfx("pop"); paint(); } }, a));
    });
    var kl = el("div", { class: "agent-colors", role: "group", "aria-label": "Kies je kleur" });
    KLEUREN.forEach(function (c, i) {
      kl.appendChild(el("button", { type: "button", class: "swatch", style: { "--c": c }, "aria-label": "Kleur " + (i + 1), onclick: function () { pick.kleur = c; sfx("tap"); paint(); } }));
    });
    show(el("div", { class: "agent panel glass" },
      el("p", { class: "eyebrow", text: "Stap 1 van 2" }),
      el("h2", { text: "Wie ben jij, onderzoeker?" }),
      pendingScan ? el("p", { class: "lead", role: "status", text: "Je hebt een poster gescand! Kies eerst wie je bent. Dan ga je meteen naar die plek." }) : null,
      el("div", { class: "agent-card" }, big, nameEl,
        btn("🎲 Andere naam", "ghost small", function () { roll(); sfx("tap"); paint(); })),
      grid, kl,
      el("p", { class: "fine", text: "Je echte naam hebben we niet nodig. Alles blijft op dit apparaat." }),
      btn(["Dit ben ik!", icon("next")], "big glow block", function () {
        state.agent = { icoon: pick.icoon, kleur: pick.kleur, naam: pick.naam }; save(); sfx("unlock"); burst(big, 30); setTimeout(function () { go("#/briefing"); }, reduced ? 0 : 450);
      })), "setup");
    paint();
  }
  /* na het kiezen van een onderzoeker: naar de plek die het kind al scande, anders naar de kaart */
  function afterSetup() {
    if (pendingScan) {
      var t = pendingScan; pendingScan = null;
      try { history.replaceState(null, "", location.pathname); } catch (e) {}
      if (applyCode(t, false)) return;
    }
    go("#/kaart");
  }
  function renderBriefing() {
    var steps = [
      { em: "🔔", t: "De schoolbel is weg!", p: "Iemand heeft de bel gepakt en in de grote kluis gestopt. Zonder bel is er geen pauze! Jij gaat de dader zoeken." },
      { ic: "scan", t: "Loop en scan", p: "Het filmpje wijst je de weg. Hangt er een poster met een QR-code? Scan hem. Dan gaat het spelletje open." },
      { ic: "lock", t: "Pak de dader", p: "Elk spelletje geeft een aanwijzing. Na " + prizeGoal() + " spelletjes weet je wie het was. Kraak de kluis en win een prijs!" }
    ];
    var i = 0, box = el("div", { class: "brief-card", "aria-live": "polite" }), dots = el("div", { class: "dots", "aria-hidden": "true" });
    steps.forEach(function () { dots.appendChild(el("i")); });
    var nextB = btn("Volgende", "big glow block", function () { if (i === 0) stem("welkom"); if (i < steps.length - 1) { i++; sfx("whoosh"); paint(); } else { state.briefed = true; save(); sfx("unlock"); afterSetup(); } });
    function paint() {
      var s = steps[i]; box.textContent = "";
      box.appendChild(el("div", { class: "brief-in" }, el("div", { class: "brief-ic" }, s.em ? el("span", { "aria-hidden": "true", text: s.em }) : icon(s.ic)), el("p", { class: "eyebrow", text: i ? "Zo werkt het " + i + "/" + (steps.length - 1) : "Alarm!" }), el("h2", { text: s.t }), el("p", { class: "lead", text: s.p })));
      Array.prototype.forEach.call(dots.children, function (d, k) { d.className = k === i ? "on" : ""; });
      nextB.textContent = i < steps.length - 1 ? "Volgende" : (pendingScan ? "Naar de plek!" : "Naar de kaart!");
    }
    show(el("div", { class: "brief panel glass" }, aiBeeld("briefing", "brief-art"), box, dots, nextB), "setup");
    onLeave(stemStop);
    paint();
    film3d("opening", function () { if (nextB.isConnected) try { nextB.focus({ preventScroll: true }); } catch (e) {} });
  }
  /* de korte films in 3D (js/school3d.js). Lukt het niet, dan gaat de app meteen door */
  function film3d(welke, klaar) {
    var F = window.School3d;
    if (!F || !F.kan()) { klaar(); return; }
    onLeave(F.speel(welke, { dier: (state.agent && state.agent.icoon) || "🦊", kleur: (state.agent && state.agent.kleur) || "#f39200", klaar: klaar,
      geluid: function () { var a = audio(); return a && state.geluid ? { ctx: a, uit: master } : null; } }));
  }

  /* ================= de zaak van de schoolbel (js/zaak.js) ================= */
  var Zaak = window.Zaak, naGame = null;
  function aanwijzingen() {
    if (!Zaak) return [];
    if (!state.zaak || !state.zaak.f) { state.zaak = Zaak.maak(prizeGoal()); save(); }
    return state.zaak ? state.zaak.f.slice(0, playedCount()) : [];
  }
  function zaakKaart() {
    var a = aanwijzingen(), z = state.zaak; if (!z) return null;
    var vol = a.length >= z.f.length;
    return el("button", { type: "button", class: "zk-kaart glass" + (z.los ? "" : " geheim"), onclick: function () { sfx("tap"); go("#/dossier"); } },
      el("i", { "aria-hidden": "true", html: Zaak.fig(z.los ? z.wie[z.d] : { k: 0, h: 2 }) }),
      el("span", null, el("strong", { text: z.los ? "Dader gepakt: " + z.wie[z.d].n : vol ? "Je weet genoeg. Wijs de dader aan!" : "Wie pakte de schoolbel?" }),
        el("small", { class: "muted", text: z.los ? "De bel ligt nog in de grote kluis." : a.length + " van " + z.f.length + " aanwijzingen. Elk spelletje geeft er een." })), icon("next"));
  }
  function renderDossier() {
    ambient();
    var a = aanwijzingen(), z = state.zaak; if (!z) return go("#/kaart");
    var vol = a.length >= z.f.length, wijs = false, bord = el("div", { class: "zk-bord", role: "group", "aria-label": "De verdachten" });
    var msg = el("p", { class: "g-msg center", "aria-live": "polite", text: a.length ? "Tik op wie het niet kan zijn. Die klapt om." : "Speel een spelletje voor je eerste aanwijzing." });
    if (z.los) {
      show([hud(), el("div", { class: "locker-head center" }, el("p", { class: "eyebrow", text: "Zaak opgelost" }), el("h1", { class: "h-display", text: z.wie[z.d].n + " heeft het gedaan!" }),
        el("p", { class: "lead", text: "Nu nog de bel. Die ligt in de grote kluis." })), el("div", { class: "zk-pak", html: Zaak.fig(z.wie[z.d]) }),
        el("div", { class: "g-row center" }, btn([icon("lock"), "Naar de grote kluis"], "glow", function () { go("#/finale"); }), btn([icon("map"), "Naar de kaart"], "ghost", function () { go("#/kaart"); }))], "locker");
      return;
    }
    var over = function () { return 12 - z.weg.length; };
    var tel = el("p", { class: "lead center", text: "" });
    var kaarten = z.wie.map(function (v, i) {
      var b = el("button", { type: "button", class: "zk-v", style: { "--d": i * 0.04 + "s" }, "aria-label": Zaak.beschrijf(v), onclick: function () { tik(i); } }, el("i", { html: Zaak.fig(v) }), v.n);
      bord.appendChild(b); return b;
    });
    function paint() { kaarten.forEach(function (b, i) { var w = z.weg.indexOf(i) >= 0; b.classList.toggle("weg", w); b.setAttribute("aria-pressed", w ? "true" : "false"); }); tel.textContent = "Nog " + over() + (over() === 1 ? " verdachte" : " verdachten"); }
    function tik(i) {
      if (wijs) return beschuldig(i);
      var k = z.weg.indexOf(i); if (k >= 0) z.weg.splice(k, 1); else z.weg.push(i);
      save(); sfx(k >= 0 ? "pop" : "whoosh"); paint();
    }
    function beschuldig(i) {
      if (i !== z.d) { sfx("bad"); msg.textContent = z.wie[i].n + " was het niet. Lees de aanwijzingen nog eens."; if (z.weg.indexOf(i) < 0) z.weg.push(i); save(); paint(); return; }
      wijs = false; kaarten[i].classList.add("kies"); sfx("boom"); burst(kaarten[i], 40); msg.textContent = "Ja! " + z.wie[i].n + " springt in een auto en rijdt weg!";
      var ri = hal.findIndex(function (o) { return o.type === "race"; });
      function los() { naGame = null; z.los = true; save(); sfx("unlock"); renderDossier(); confetti(2500); }
      acties.textContent = "";
      if (ri < 0) { setTimeout(los, 900); return; }
      add(acties, [btn("Erachteraan!", "big glow", function () { naGame = los; openGame(HAL, -1, ri); }), btn("Niet racen", "ghost", los)]);
      acties.firstChild.focus();
    }
    var acties = el("div", { class: "g-row center" });
    /* hulp is een duwtje: er klapt steeds één verdachte om die niet kan, en je ziet waarom */
    if (a.length) acties.appendChild(btn("Help mij", "ghost", function () {
      var fout = z.weg.filter(function (i) { return Zaak.past(z.wie[i], a); })[0];
      if (fout != null) { z.weg.splice(z.weg.indexOf(fout), 1); save(); sfx("pop"); paint(); msg.textContent = z.wie[fout].n + " kan het nog wel zijn. Kijk nog eens."; return; }
      var weg = z.wie.map(function (v, i) { return i; }).filter(function (i) { return z.weg.indexOf(i) < 0 && !Zaak.past(z.wie[i], a); })[0];
      if (weg == null) { sfx("tick"); msg.textContent = "Je hebt alles goed. " + (vol ? "Wijs de dader aan!" : "Speel verder voor de volgende aanwijzing."); return; }
      var zin = Zaak.zin(a.filter(function (f) { return !Zaak.past(z.wie[weg], [f]); })[0]);
      z.weg.push(weg); save(); sfx("whoosh"); paint(); msg.textContent = z.wie[weg].n + " kan het niet zijn. " + zin;
    }));
    if (vol) acties.appendChild(btn("Wijs de dader aan", "glow", function (e) { wijs = !wijs; e.currentTarget.textContent = wijs ? "Toch niet" : "Wijs de dader aan"; msg.textContent = wijs ? "Tik nu op de dader." : "Tik op wie het niet kan zijn. Die klapt om."; }));
    paint();
    var lijst = el("ul", { class: "zk-lijst" }, z.f.map(function (f, i) { return el("li", { class: i < a.length ? "" : "dicht", text: i < a.length ? Zaak.zin(f) : "Nog een spelletje spelen" }); }).slice(0, a.length + 1));
    show([hud(), el("div", { class: "locker-head" }, el("p", { class: "eyebrow", text: "Zaakdossier" }), el("h1", { class: "h-display", text: "Wie pakte de schoolbel?" })),
      el("section", { class: "panel glass" }, el("h2", { text: "Aanwijzingen" }), lijst), tel, bord, msg, acties,
      el("div", { class: "g-row center" }, btn([icon("map"), "Naar de kaart"], vol ? "ghost" : "", function () { go("#/kaart"); }))], "locker");
    onLeave(function () { naGame = null; });
  }

  /* gekleurde lokalen op de plattegrond: etages[].zones = [{ naam, kort, kleur, onder, zak, vlakken: [[x,y,...] in beeldpunten van "plan" (1400x682)] }] */
  function zoneSvg(e, plat) {
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", plat ? "0 0 100 100" : "0 0 1400 682"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("class", "m3-zones"); svg.setAttribute("aria-hidden", "true");
    var t = e.p3, det = t[0] * t[4] - t[1] * t[3];
    (e.zones || []).forEach(function (z) {
      z.vlakken.forEach(function (v, vi) {
        var p = [];
        for (var i = 0; i < v.length; i += 2) {
          var X = v[i], Y = v[i + 1];
          if (plat) { var a = X / 14 - t[2], b = Y / 6.82 - t[5]; X = (t[4] * a - t[1] * b) / det; Y = (t[0] * b - t[3] * a) / det; }
          p.push(X.toFixed(1) + "," + Y.toFixed(1));
        }
        var g = document.createElementNS(NS, "polygon"); g.setAttribute("points", p.join(" ")); g.setAttribute("fill", z.kleur); svg.appendChild(g);
        if (!plat) svg.appendChild(zoneTekst(NS, z.kort, (z.onder || [])[vi], v, z.zak || 0));
      });
    });
    return svg;
  }
  /* het woord ligt plat op de vloer: het volgt de bovenrand en de linkerrand van het lokaal */
  function zoneTekst(NS, kort, onder, v, zak) {
    var n = v.length, opp = 0, mx = 0, my = 0;
    for (var i = 0; i < n; i += 2) {
      var x1 = v[i], y1 = v[i + 1], x2 = v[(i + 2) % n], y2 = v[(i + 3) % n], k = x1 * y2 - x2 * y1;
      opp += k; mx += (x1 + x2) * k; my += (y1 + y2) * k;
    }
    mx /= 3 * opp; my /= 3 * opp;
    var bx = v[2] - v[0], by = v[3] - v[1], bl = Math.hypot(bx, by), lx = v[n - 2] - v[0], ly = v[n - 1] - v[1], ll = Math.hypot(lx, ly);
    mx += lx / ll * zak; my += ly / ll * zak;
    var g = document.createElementNS(NS, "g");
    g.setAttribute("transform", "matrix(" + [bx / bl, by / bl, lx / ll, ly / ll, mx, my].map(function (c) { return c.toFixed(4); }).join(" ") + ")");
    var maat = Math.min(44, bl * 0.8 / (kort.length * 0.7));
    function regel(tekst, y, m) { var tx = document.createElementNS(NS, "text"); tx.setAttribute("y", y.toFixed(1)); tx.setAttribute("style", "font-size:" + m.toFixed(1) + "px"); tx.textContent = tekst; g.appendChild(tx); }
    regel(kort, onder ? maat * 0.2 : maat * 0.36, maat);
    if (onder) regel(onder, maat * 0.2 + 25, 20);
    return g;
  }
  function zoneLegenda(naar) {
    var leg = el("div", { class: "zone-leg", role: "group", "aria-label": "Kleuren op de kaart" });
    etages.forEach(function (e, fi) { (e.zones || []).forEach(function (z) { leg.appendChild(el("button", { type: "button", onclick: function () { sfx("whoosh"); naar(fi); } }, el("i", { "aria-hidden": "true", style: { background: z.kleur } }), z.naam)); }); });
    return leg.firstChild ? leg : null;
  }
  /* je eigen dier loopt op de kaart van de vorige plek naar de volgende */
  function loper(ni) {
    if (!state.agent || ni < 0) return null;
    function punt(s) { var t = etages[s.etage].p3; return t && { fi: s.etage, x: t[0] * s.x + t[1] * s.y + t[2], y: t[3] * s.x + t[4] * s.y + t[5] }; }
    var oud = stops.filter(function (s) { return s.id === state.loper; })[0], naar = stops[ni];
    state.loper = naar.id; save();
    return { dier: state.agent.icoon, van: oud ? punt(oud) : null, naar: punt(naar) };
  }

  /* ================= kaart (3D) ================= */
  function renderMap() {
    ambient();
    var ni = nextIdx();
    var cur = lastFloor != null ? lastFloor : (ni >= 0 ? stops[ni].etage : 0);
    /* de plattegrond als echt 3D-model (js/map3d.js); zonder dat bestand de oude gestapelde kaart */
    var m3 = null, stage, tabBtns, mode = "stack", floors = [];
    var tabs = el("div", { class: "floor-tabs", role: "group", "aria-label": "Etages" });
    function pinInfo(s, si) {
      var st = isDone(s) ? "done" : si === ni ? "next" : isOpen(s) ? "open" : "todo";
      return { cls: st, dot: isDone(s) ? "✓" : String(si + 1), label: s.naam, aria: "Stop " + (si + 1) + ": " + s.naam + (isDone(s) ? ", klaar" : "") };
    }
    if (window.Map3D && etages.every(function (e) { return e.plan && e.p3; })) {
      m3 = window.Map3D({ el: el, etages: etages, reduced: reduced, sfx: sfx, zone: zoneSvg, loper: loper(ni),
        onFocus: function (fi) { cur = fi; paintTabs(); },
        pins: stops.map(function (s, si) {
          var t = etages[s.etage].p3, inf = pinInfo(s, si);
          inf.fi = s.etage; inf.x = t[0] * s.x + t[1] * s.y + t[2]; inf.y = t[3] * s.x + t[4] * s.y + t[5];
          inf.onPick = function () { sfx("tap"); go(stopLink(si)); };
          return inf;
        }) });
      stage = m3.el; onLeave(m3.destroy); cur = null;
      tabBtns = [btn("Alles", "tab", function () { cur = null; m3.focus(null); paintTabs(); sfx("whoosh"); }, "Alle etages")];
      etages.forEach(function (e, fi) { tabBtns.push(btn(e.naam, "tab", function () { cur = fi; lastFloor = fi; m3.focus(fi); paintTabs(); sfx("whoosh"); })); });
    } else {
      stage = el("div", { class: "map-stage" }); var world = el("div", { class: "map-world" }); stage.appendChild(world);
      etages.forEach(function (e, fi) {
        var f = el("div", { class: "floor", style: { "--i": fi, "--ar": (e.h / e.w) } });
        f.appendChild(el("img", { src: e.kaart, alt: "", draggable: "false" }));
        if (e.zones) f.appendChild(zoneSvg(e, true));
        f.appendChild(el("span", { class: "floor-tag", text: e.naam }));
        stops.forEach(function (s, si) {
          if (s.etage !== fi) return;
          var inf = pinInfo(s, si);
          f.appendChild(el("button", { type: "button", class: "pin " + inf.cls, style: { left: s.x + "%", top: s.y + "%" }, "aria-label": inf.aria,
            onclick: function (ev) { ev.stopPropagation(); if (mode === "stack") { setFloor(fi); return; } sfx("tap"); go(stopLink(si)); } },
            el("span", { class: "pin-dot", text: inf.dot }), el("span", { class: "pin-label", text: inf.label })));
        });
        f.addEventListener("click", function () { if (mode === "stack") setFloor(fi); });
        floors.push(f); world.appendChild(f);
      });
      tabBtns = [btn("3D", "tab", function () { setStack(); }, "Alle etages in 3D")];
      etages.forEach(function (e, fi) { tabBtns.push(btn(e.naam, "tab", function () { setFloor(fi); })); });
    }
    tabBtns.forEach(function (b) { tabs.appendChild(b); });
    function paintTabs() { tabBtns.forEach(function (b, k) { var on = m3 ? (k === 0 ? cur == null : k - 1 === cur) : ((k === 0 && mode === "stack") || (mode === "flat" && k - 1 === cur)); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
    function setStack() { mode = "stack"; stage.className = "map-stage stack"; floors.forEach(function (f) { f.classList.remove("active", "away"); }); paintTabs(); sfx("whoosh"); }
    function setFloor(fi) {
      cur = fi; lastFloor = fi; mode = "flat"; stage.className = "map-stage flat";
      floors.forEach(function (f, k) { f.classList.toggle("active", k === fi); f.classList.toggle("away", k !== fi); f.style.setProperty("--rel", k - fi); });
      paintTabs(); sfx("whoosh");
    }
    // volgende missie
    var next = null;
    if (ni >= 0) {
      var s = stops[ni];
      next = el("div", { class: "next-card glass" },
        el("div", { class: "next-thumb", style: { "background-image": "url(" + s.poster + ")" } }, el("span", { text: stopNr(ni) })),
        el("div", { class: "next-txt" }, el("p", { class: "eyebrow", text: "Volgende plek · " + etages[s.etage].naam }), el("h3", { text: s.naam }), el("p", { class: "muted", text: s.loop })),
        el("div", { class: "next-btns" },
          btn(["Ga", icon("next")], "glow", function () { sfx("tap"); go(stopLink(ni)); }, "Ga naar stop " + (ni + 1)),
          btn([icon("scan"), "Radar"], "ghost", function () { openScanner(); }, "Radar aan: zoek een QR-poster")));
    } else {
      next = el("div", { class: "next-card glass done" }, el("div", { class: "next-txt" }, el("p", { class: "eyebrow", text: "Alle plekken gedaan" }), el("h3", { text: "Tijd voor de grote kluis!" })),
        btn(["Kraak de kluis", icon("next")], "glow", function () { go("#/finale"); }));
    }
    var nDone = doneCount(), prog = nDone / stops.length;
    show([
      hud(),
      el("div", { class: "map-head" },
        el("div", null, el("p", { class: "eyebrow", text: "Plattegrond" }), el("h1", { class: "h-display", text: "Vellesan, Briniostraat" })),
        el("div", { class: "ring", style: { "--p": prog }, role: "img", "aria-label": nDone + " van " + stops.length + " plekken gedaan" }, el("span", null, el("b", { text: nDone + "/" + stops.length }), el("small", { text: "plekken" })))),
      tabs, stage, next, zoneLegenda(function (fi) { cur = fi; lastFloor = fi; if (m3) { m3.focus(fi); paintTabs(); } else setFloor(fi); }),
      el("p", { class: "fine center", text: m3 ? "Draai de school met je vinger. Tik op een bolletje voor de plek." : "Tik op een etage om in te zoomen. Tik op een bolletje voor de plek." }),
      zaakKaart(), prizeBar(),
      el("div", { class: "map-actions" },
        btn([icon("locker"), "Mijn kluisje"], "ghost", function () { go("#/kluisje"); }),
        bonus.length ? btn([icon("star"), "Geheime filmpjes"], "ghost", function () { go("#/bonus"); }) : null),
      ni >= 0 ? null : scanFab()
    ], "map");
    if (m3) { paintTabs(); return; }
    if (lastFloor != null) setFloor(cur); else setStack();
    // licht meebewegen met kantelen of muis (parallax)
    function tilt(x, y) { stage.style.setProperty("--tx", x.toFixed(3)); stage.style.setProperty("--ty", y.toFixed(3)); }
    if (!reduced) {
      var mm = function (e) { var r = stage.getBoundingClientRect(); tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5); };
      stage.addEventListener("pointermove", mm);
      var ori = function (e) { if (e.gamma == null) return; tilt(Math.max(-1, Math.min(1, e.gamma / 30)) / 2, Math.max(-1, Math.min(1, (e.beta - 45) / 30)) / 2); };
      window.addEventListener("deviceorientation", ori);
      onLeave(function () { window.removeEventListener("deviceorientation", ori); });
    }
  }
  function scanFab() {
    return el("button", { type: "button", class: "scan-fab", onclick: function () { openScanner(); }, "aria-label": "Radar aan: zoek een QR-poster" }, el("span", { class: "scan-fab-ring", "aria-hidden": "true" }), icon("scan"), el("span", { text: "Radar" }));
  }

  /* ================= stop ================= */
  /* na het scannen: een stempel die op het scherm ploft */
  function stempel(s) {
    var k = el("div", { class: "stempel", "aria-hidden": "true" }, el("div", null, el("small", { text: "Gevonden" }), el("strong", { text: s.kort || s.naam }), el("span", { text: "★ ★ ★" })));
    document.body.appendChild(k);
    var b = k.firstChild, klap = reduced ? 0 : 260;
    if (!reduced && b.animate) b.animate([{ transform: "rotate(-22deg) scale(3.2)", opacity: 0 }, { transform: "rotate(-9deg) scale(.94)", opacity: 1, offset: 0.22 }, { transform: "rotate(-9deg) scale(1)", opacity: 1, offset: 0.3 }, { transform: "rotate(-9deg) scale(1)", opacity: 1, offset: 0.82 }, { transform: "rotate(-9deg) scale(1.04)", opacity: 0 }], { duration: 1500, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" });
    setTimeout(function () { sfx("stempel"); burst(b, 24); }, klap);
    setTimeout(function () { k.remove(); }, 1500);
  }
  function renderStop(idx) {
    ambient();
    var s = stops[idx], open = isOpen(s);
    var banner = pendingBanner; pendingBanner = "";
    // film
    var scanned = pendingGame; pendingGame = false;       // net gescand: eerst het filmpje, dan het spelletje
    var media = el("div", { class: "cine" + (s.clip ? "" : " noclip") + (scanned ? " scanned" : "") });
    media.appendChild(el("div", { class: "cine-blur", style: { "background-image": "url(" + s.poster + ")" }, "aria-hidden": "true" }));
    var vid = null, vo = null, playing = false;
    var voEnded = true, vidEnded = false, ctaDone = false, left = false;
    onLeave(function () { left = true; });
    if (scanned) stempel(s);
    var ctaBox = el("div", { class: "cine-next", "aria-live": "polite" });
    var frame = el("div", { class: "cine-frame" });
    media.appendChild(frame);
    media.appendChild(ctaBox);
    /* grote knop onder de film: het eerste spelletje dat nog niet gespeeld is */
    function showGameCta() {
      if (left || ctaDone || !scanned) return;
      var first = -1; (s.opdrachten || []).forEach(function (o, k) { if (first < 0 && !state.opd[s.id + ":" + k]) first = k; });
      if (first < 0) return;
      ctaDone = true; ctaBox.textContent = "";
      var b = btn([icon("play"), "Speel het spelletje"], "big glow block", function () { ctaBox.textContent = ""; openGame(s, idx, first); });
      ctaBox.appendChild(b); sfx("pop");
      setTimeout(function () { try { b.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" }); } catch (e) {} }, 250);
    }
    if (s.clip) {
      vid = el("video", { src: s.clip, poster: s.poster, playsinline: true, preload: "metadata", "aria-label": "Filmpje: " + s.naam });
      vid.setAttribute("webkit-playsinline", "");
      frame.appendChild(vid);
      var cap = el("div", { class: "cine-cap", "aria-live": "off" }), lines = [], total = 0;
      if (D.voiceover) {
        vo = new Audio(); vo.preload = "auto"; vo.src = D.voiceover + s.id + ".mp3"; voEnded = false;
        vo.addEventListener("error", function () { if (left) return; vo = null; voEnded = true; cap.textContent = ""; if (!vid.paused) vid.muted = false; if (vidEnded) finish(); });
        // ondertitels: zinnen uit voiceover/<id>.txt, verdeeld naar lengte over de duur van de stem
        if (window.fetch) fetch(D.voiceover + s.id + ".txt").then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
          lines = (t || "").replace(/\s+/g, " ").trim().replace(/([.!?])\s+/g, "$1\n").split("\n").filter(Boolean); // geen lookbehind: die breekt Safari ouder dan 16.4
          total = lines.reduce(function (n, l) { return n + l.length + 8; }, 0);
        }).catch(function () {});
        vo.addEventListener("timeupdate", function () {
          if (vidEnded && vo.duration) bar.firstChild.style.transform = "scaleX(" + Math.min(1, vo.currentTime / vo.duration) + ")";   // na de film toont de balk de stem
          if (!s.ondertitels && (!lines.length || !vo.duration)) return;
          var pos = vo.currentTime / vo.duration * total, acc = 0, cur = "";
          if (s.ondertitels) s.ondertitels.forEach(function (z) { if (vo.currentTime >= z[0]) cur = z[1]; });
          else for (var i = 0; i < lines.length; i++) { acc += lines[i].length + 8; if (pos <= acc) { cur = lines[i]; break; } }
          if (cap.textContent !== cur) { cap.textContent = ""; if (cur) cap.appendChild(el("span", { text: cur })); cap.classList.remove("in"); void cap.offsetWidth; if (cur) cap.classList.add("in"); }
        });
        vo.addEventListener("ended", function () { voEnded = true; cap.textContent = ""; if (vidEnded) finish(); });
      }
      var bigPlay = el("button", { type: "button", class: "cine-play" + (scanned ? " wide" : ""), "aria-label": scanned ? "Bekijk eerst het filmpje" : "Speel het filmpje af" },
        icon("play"), scanned ? el("span", { text: "Bekijk eerst het filmpje" }) : null);
      var bar = el("div", { class: "cine-bar", "aria-hidden": "true" }, el("i"));
      var failBtn = btn("Probeer opnieuw", "small", function () { retry(); });
      var fail = el("div", { class: "cine-fail", role: "alert" }, icon("alert"), el("strong", { text: "Het filmpje start niet." }), el("span", { text: "Kijk of je wifi aan staat en probeer het opnieuw. Of lees de tekst hieronder." }), failBtn);
      frame.appendChild(cap); frame.appendChild(bigPlay); frame.appendChild(bar); frame.appendChild(fail);
      frame.appendChild(el("div", { class: "cine-tag" }, icon("film"), el("span", { text: "Een gewone schooldag" })));
      /* laadt de film niet (slechte wifi), dan een vriendelijke melding en het spelletje gewoon beschikbaar */
      var stall = 0;
      function stallStop() { if (stall) { clearTimeout(stall); stall = 0; } }
      function stallStart() { stallStop(); stall = setTimeout(function () { if (!vid.paused && vid.readyState < 3) fail_(); }, 12000); }
      function fail_() {
        stallStop();
        try { vid.pause(); } catch (e) {}
        if (vo) { try { vo.pause(); } catch (e) {} voEnded = true; }
        cap.textContent = ""; vidEnded = true; playing = false;
        media.classList.remove("playing"); media.classList.add("failed");
        if (!ctaDone) ctaBox.textContent = "";
        showGameCta();
      }
      function retry() {
        media.classList.remove("failed"); vidEnded = false; ctaDone = false;
        ctaBox.textContent = "";
        if (vo) { voEnded = false; try { vo.currentTime = 0; } catch (e) {} }
        try { vid.load(); } catch (e) {}
        toggle();
      }
      vid.addEventListener("error", function () { if (vid.getAttribute("src")) fail_(); });
      vid.addEventListener("waiting", function () { if (!vid.paused) stallStart(); });
      vid.addEventListener("playing", stallStop);
      onLeave(stallStop);
      /* film en stem zijn allebei klaar: nu mag het spelletje */
      function finish() { if (left) return; stallStop(); bar.firstChild.style.transform = "scaleX(1)"; if (!ctaDone) ctaBox.textContent = ""; media.classList.remove("playing"); media.classList.add("ended"); bigPlay.setAttribute("aria-label", "Speel het filmpje opnieuw af"); showGameCta(); }
      /* de film is af maar de stem praat nog: laatste beeld blijft staan, stem en ondertitels lopen door */
      function voiceTail() { return vidEnded && vo && !voEnded; }
      var toggle = function () {
        if (voiceTail()) {                                   // tik tijdens het staartje: stem pauzeren of hervatten
          if (vo.paused) { var pr = vo.play(); if (pr && pr.catch) pr.catch(function () {}); media.classList.add("playing"); bigPlay.setAttribute("aria-label", "Pauzeer het filmpje"); }
          else { vo.pause(); media.classList.remove("playing"); bigPlay.setAttribute("aria-label", "Ga verder met het filmpje"); }
          return;
        }
        if (vid.paused) {
          if (vid.ended || (vid.duration && vid.currentTime >= vid.duration - 0.2)) { vid.currentTime = 0; if (vo) try { vo.currentTime = 0; } catch (e) {} vidEnded = false; if (vo) voEnded = false; }
          if (vo) {
            vid.muted = true;
            try { if (vid.currentTime < 0.3) vo.currentTime = 0; } catch (e) {}
            if (!vo.duration || vo.currentTime < vo.duration - 0.1) { var pa = vo.play(); if (pa && pa.catch) pa.catch(function () {}); }
          } else vid.muted = false;
          var pv = vid.play(); if (pv && pv.catch) pv.catch(function () {}); stallStart();
        } else { vid.pause(); if (vo) vo.pause(); }
      };
      bigPlay.addEventListener("click", toggle);
      vid.addEventListener("click", toggle);
      vid.addEventListener("play", function () { media.classList.add("playing"); media.classList.remove("ended"); playing = true; vidEnded = false; bigPlay.classList.remove("wide"); var t = bigPlay.querySelector("span:not(.ic)"); if (t) t.remove(); bigPlay.setAttribute("aria-label", "Pauzeer het filmpje"); });
      vid.addEventListener("pause", function () { if (vid.ended) return; media.classList.remove("playing"); playing = false; bigPlay.setAttribute("aria-label", "Speel het filmpje af"); });
      vid.addEventListener("ended", function () {
        vidEnded = true; playing = false;
        bar.firstChild.style.transform = "scaleX(1)";
        if (voiceTail()) { media.classList.add("playing"); if (scanned && !ctaDone) { ctaBox.textContent = ""; ctaBox.appendChild(el("p", { class: "cine-wait", text: "Luister nog even. Dan mag je spelen." })); } if (vo.paused) { var pr2 = vo.play(); if (pr2 && pr2.catch) pr2.catch(function () { voEnded = true; finish(); }); } }   // stem loopt door; lukt afspelen niet, dan is het klaar
        else finish();
      });
      vid.addEventListener("timeupdate", function () { if (vid.duration && !vidEnded) bar.firstChild.style.transform = "scaleX(" + (vid.currentTime / vid.duration) + ")"; });
      if (s.bordjes) filmBordjes(frame, vid, s.bordjes);
      onLeave(function () { try { vid.pause(); vid.removeAttribute("src"); vid.load(); } catch (e) {} if (vo) { vo.pause(); vo.src = ""; } });
    } else {
      frame.appendChild(el("img", { src: s.poster, alt: "", class: "cine-still" }));
      frame.appendChild(el("div", { class: "cine-soon" }, icon("film"), el("strong", { text: "Film volgt" }), el("span", { text: "Meneer Boersen filmt deze plek binnenkort." })));
      setTimeout(showGameCta, 600);
    }
    frame.appendChild(el("div", { class: "cine-title", "aria-hidden": "true" },
      el("span", { class: "cine-nr", text: "STOP " + stopNr(idx) }), el("strong", { text: s.naam }), el("span", { class: "cine-sub", text: s.sub || etages[s.etage].naam })));
    // rondkijken
    var lookBtn = btn([icon("eye"), "Kijk rond"], "ghost small", function () { lookAround(s, vid); });
    // opdrachten
    var ops = s.opdrachten || [];
    var mission = el("section", { class: "missions", "aria-labelledby": "mtitle" });
    function paintMissions() {
      mission.textContent = "";
      mission.appendChild(el("div", { class: "sec-head" }, el("h2", { id: "mtitle", text: "Spelletjes" }),
        el("span", { class: "pill", text: ops.filter(function (o, i) { return state.opd[s.id + ":" + i]; }).length + "/" + ops.length })));
      if (!isOpen(s)) {
        mission.appendChild(el("div", { class: "locked glass" },
          el("div", { class: "lock-ic" }, icon("lock")),
          el("h3", { text: "Spelletjes op slot" }),
          el("p", { text: "Loop naar deze plek en scan de QR-poster die daar hangt." }),
          btn([icon("scan"), "Scan de QR-code"], "big glow block", function () { openScanner(); }),
          btn("Of typ de code van de poster", "ghost small", function () { typeCode(); })));
        return;
      }
      var list = el("div", { class: "mlist" });
      ops.forEach(function (o, i) {
        var key = s.id + ":" + i, ok = !!state.opd[key], g = Quest.games[o.type] || {};
        var st = state.sterren[key] || 0;
        list.appendChild(el("button", { type: "button", class: "mcard glass" + (ok ? " ok" : ""), style: { "--d": i * 0.08 + "s" }, onclick: function () { openGame(s, idx, i); } },
          el("span", { class: "mcard-ic", "aria-hidden": "true", text: g.icoon || "★" }),
          el("span", { class: "mcard-txt" }, el("strong", { text: g.titel || "Opdracht" }), el("span", { text: o.vraag })),
          el("span", { class: "mcard-stars", "aria-label": ok ? st + " sterren" : "nog niet gedaan" }, [0, 1, 2].map(function (k) { return el("i", { class: k < st ? "on" : "", html: SVG.star }); }))));
      });
      mission.appendChild(list);
      if (isDone(s)) {
        mission.appendChild(el("div", { class: "reward-mini glass" }, el("span", { class: "rm-ic", text: s.item ? s.item[0] : "★" }),
          el("span", null, el("strong", { text: "Stop voltooid" }), el("span", { text: s.item ? s.item[1] + " ligt in je kluisje." : "" }))));
      }
    }
    paintMissions();
    var prev = idx > 0 ? btn(icon("back"), "ghost round", function () { go(stopLink(idx - 1)); }, "Vorige stop") : el("span");
    var nextB = idx < stops.length - 1 ? btn(icon("next"), "ghost round", function () { go(stopLink(idx + 1)); }, "Volgende stop") : el("span");
    show([
      el("div", { class: "stop-top" },
        btn([icon("map"), "Kaart"], "ghost small", function () { go("#/kaart"); }),
        el("div", { class: "stop-step", text: "Stop " + (idx + 1) + " van " + stops.length }),
        scanMini()),
      banner ? el("div", { class: "banner", role: "status" }, el("span", { text: "🎉" }), banner) : null,
      el("div", { class: "stop-grid" },
        media,
        el("div", { class: "stop-info" },
          el("p", { class: "eyebrow", text: etages[s.etage].naam + (s.sub ? " · " + s.sub : "") }),
          el("h1", { class: "h-display", text: s.naam }),
          String(s.vandaag || "").trim() ? el("div", { class: "vandaag" }, el("span", { class: "vandaag-ic", "aria-hidden": "true" }, icon("flag")), el("h2", { class: "vandaag-k", text: "Vandaag hier" }), el("p", { text: String(s.vandaag).trim() })) : null,
          el("p", { class: "lead", text: s.uitleg }),
          el("div", { class: "route glass" }, icon("walk"), el("div", null, el("strong", { text: "Zo loop je hierheen" }), el("p", { text: s.loop }))),
          el("div", { class: "g-row" }, s.clip ? lookBtn : null),
          mission,
          el("nav", { class: "stop-nav", "aria-label": "Stops" }, prev, btn([el("span", { "aria-hidden": "true", text: "🕹️" }), "Speelhal"], "ghost", function () { go("#/speelhal"); }), nextB)))
    ], "stop");
    if (banner) { sfx("unlock"); setTimeout(function () { burst(document.querySelector(".banner"), 40); }, 150); }
    renderStop.repaint = paintMissions;
  }
  function scanMini() { return btn([icon("scan"), "Scan"], "ghost small", function () { openScanner(); }, "Scan een QR-code"); }

  /* Naambordjes die in de film meebewegen (veld bordjes in stops.js). De tekst staat ook in de uitleg. */
  function filmBordjes(frame, vid, lijst) {
    var raf = 0, items = lijst.map(function (b) {
      var n = el("div", { class: "cine-bord", "aria-hidden": "true" }, el("span", { text: b.tekst }));
      frame.appendChild(n); return { n: n, p: b.punten };
    });
    function teken() {
      var t = vid.currentTime;
      items.forEach(function (it) {
        var p = it.p, aan = t >= p[0][0] && t <= p[p.length - 1][0];
        it.n.classList.toggle("aan", aan);
        if (!aan) return;
        for (var i = 0; i < p.length - 2 && t > p[i + 1][0]; i++);
        var f = (t - p[i][0]) / (p[i + 1][0] - p[i][0]);
        it.n.style.transform = "translate(" + (p[i][1] + (p[i + 1][1] - p[i][1]) * f) * frame.clientWidth + "px," + (p[i][2] + (p[i + 1][2] - p[i][2]) * f) * frame.clientHeight + "px)";
      });
      raf = vid.paused ? 0 : requestAnimationFrame(teken);
    }
    function start() { if (!raf) raf = requestAnimationFrame(teken); }
    vid.addEventListener("play", start); vid.addEventListener("seeked", start);
    onLeave(function () { cancelAnimationFrame(raf); });
  }

  /* Kijk rond: de hele film groot in beeld, niet ingezoomd. Slepen of de pijltjes spoelt de film,
     zodat je zelf rondkijkt. Loslaten: de film loopt verder. */
  function lookAround(s, vid) {
    var v = el("video", { src: s.clip, poster: s.poster, playsinline: true, loop: true, class: "vr-media", "aria-hidden": "true" });
    v.muted = true; v.setAttribute("webkit-playsinline", "");
    var from = vid ? vid.currentTime : 0;
    if (vid) vid.pause();
    if (from && vid && !vid.ended) v.addEventListener("loadedmetadata", function () { v.currentTime = from; }, { once: true });
    var hint = el("p", { class: "vr-hint", text: "Sleep naar links of rechts om rond te kijken." });
    var ov = el("div", { class: "vr", role: "dialog", "aria-modal": "true", "aria-label": "Kijk rond: " + s.naam },
      el("div", { class: "vr-back", style: { "background-image": "url(" + s.poster + ")" }, "aria-hidden": "true" }), v,
      el("div", { class: "vr-hud" }, el("span", { class: "rec" }, s.naam), btn(icon("close"), "ghost round", function () { close(); }, "Sluiten")),
      hint);
    document.body.appendChild(ov);
    function speel() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    speel();
    var drag = null, doel = null;
    function spoel(t) {                                      // één sprong tegelijk, anders hapert de iPad
      if (!v.duration) return;
      doel = Math.max(0, Math.min(v.duration - 0.05, t));
      if (!v.seeking) { v.currentTime = doel; doel = null; }
    }
    v.addEventListener("seeked", function () { if (doel != null) { var t = doel; doel = null; v.currentTime = t; } });
    ov.addEventListener("pointerdown", function (e) { if (e.target.closest("button")) return; drag = { x: e.clientX, t: v.currentTime }; v.pause(); });
    ov.addEventListener("pointermove", function (e) { if (drag) spoel(drag.t - (e.clientX - drag.x) / 60); });
    window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    function up() { if (drag) { drag = null; speel(); } }
    function key(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") spoel(v.currentTime + 1);
      else if (e.key === "ArrowLeft") spoel(v.currentTime - 1);
      else if (e.key === "Tab") { e.preventDefault(); ov.querySelector(".vr-hud button").focus(); }
    }
    document.addEventListener("keydown", key);
    var hintT = setTimeout(function () { hint.classList.add("gone"); }, 4000);
    sfx("whoosh");
    var prevFocus = document.activeElement;
    function close() {
      clearTimeout(hintT); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); document.removeEventListener("keydown", key);
      try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} ov.remove();
      if (prevFocus && prevFocus.isConnected) prevFocus.focus();
    }
    onLeave(close);
    ov.querySelector(".vr-hud button").focus();
  }

  /* ================= prijs + speelhal ================= */
  function prizeBar(noBtn) {
    var goal = prizeGoal(), got = Math.min(playedCount(), goal), won = got >= goal;
    return el("div", { class: "prize-bar glass" + (won ? " won" : "") },
      el("span", { class: "prize-ic", "aria-hidden": "true", text: won ? "🏆" : "🎁" }),
      el("div", { class: "prize-txt" },
        el("strong", { text: won ? "Prijs vrijgespeeld!" : "Nog " + (goal - got) + (goal - got === 1 ? " spelletje" : " spelletjes") + " tot je prijs" }),
        el("div", { class: "prize-track", role: "img", "aria-label": got + " van " + goal + " spelletjes gespeeld" }, el("i", { style: { transform: "scaleX(" + (got / goal) + ")" } })),
        el("small", { class: "muted", text: won ? "Kraak nu de grote kluis. Spelen mag altijd nog." : got + " van " + goal + " gespeeld. Bij een stop of in de speelhal." })),
      won ? btn(["Kluis", icon("next")], "glow", function () { go("#/finale"); }, "Naar de grote kluis") : noBtn ? null : btn(["Speelhal"], "ghost", function () { go("#/speelhal"); }, "Naar de speelhal"));
  }
  function renderHall() {
    ambient();
    var grid = el("div", { class: "hall-grid" });
    function paint() {
      grid.textContent = "";
      hal.forEach(function (o, k) {
        var g = Quest.games[o.type] || {}, key = HAL.id + ":" + k, done = !!state.opd[key], st = state.sterren[key] || 0;
        grid.appendChild(el("button", { type: "button", class: "hall-card glass" + (done ? " done" : ""), style: { "--d": (k * 0.06) + "s" }, onclick: function () { sfx("tap"); openGame(HAL, -1, k); },
            "aria-label": (o.titel || g.titel || "Spel") + (done ? ", gespeeld, " + st + " sterren" : "") },
          el("span", { class: "hall-ic", "aria-hidden": "true", text: o.icoon || g.icoon || "★" }),
          el("strong", { text: o.titel || g.titel || "Spel" }),
          el("span", { class: "hall-stars", "aria-hidden": "true" }, [0, 1, 2].map(function (n) { return el("i", { class: n < st ? "on" : "", html: SVG.star }); }))));
      });
    }
    paint();
    var barBox = el("div", null, prizeBar(true));
    renderHall.repaint = function () { paint(); barBox.textContent = ""; barBox.appendChild(prizeBar(true)); };
    onLeave(function () { renderHall.repaint = null; });
    show([hud(),
      el("div", { class: "locker-head" }, el("p", { class: "eyebrow", text: "Overal te spelen" }), el("h1", { class: "h-display", text: "Speelhal" }),
        el("p", { class: "lead", text: "Korte spelletjes over de school. Elk spelletje telt mee voor je prijs." })),
      aiBeeld("speelhal", "hall-art"), barBox, grid,
      el("div", { class: "g-row center" }, btn([icon("map"), "Naar de kaart"], "glow", function () { go("#/kaart"); })), scanFab()], "hall");
  }

  /* ================= modal + game ================= */
  function modal(build, cls) {
    var prevFocus = document.activeElement;
    var box = el("div", { class: "modal-box glass " + (cls || ""), role: "dialog", "aria-modal": "true" });
    var ov = el("div", { class: "modal" }, box);
    function close() { ov.classList.remove("in"); document.removeEventListener("keydown", key); setTimeout(function () { ov.remove(); }, reduced ? 0 : 250); if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) {} if (box._cleanup) try { box._cleanup(); } catch (e) {} }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    add(box, build(close, box));
    var kop = box.querySelector("h1, h2"); if (kop) box.setAttribute("aria-label", kop.textContent);
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add("in"); });
    var f = box.querySelector("button, input, [tabindex]"); if (f) f.focus();
    onLeave(close);
    return close;
  }
  function openGame(s, idx, i, weerUitleg) {
    var o = s.opdrachten[i], g = Quest.games[o.type];
    var key = s.id + ":" + i;
    modal(function (close, box) {
      var host = el("div", { class: "g g-" + o.type });
      var finished = false, alreadyDone = !!state.opd[key];
      var reward = el("div", { class: "g-reward", "aria-live": "polite" });
      var api = {
        dier: (state.agent && state.agent.icoon) || "🦊",
        el: el, shuffle: shuffle, sfx: sfx, burst: burst, reduced: reduced, speak: speak, motion: motion, kijk: kijk,
        geluid: function () { var a = audio(); return a ? { ctx: a, uit: master } : null; },
        done: function (n, extra) {
          if (finished) return; finished = true;
          var wasWon = prizeWon(), aanw = aanwijzingen().length;
          n = Math.max(1, Math.min(3, Math.round(n || 1)));
          state.opd[key] = true; state.sterren[key] = Math.max(state.sterren[key] || 0, n);
          var allOps = (s.opdrachten || []).every(function (oo, k) { return state.opd[s.id + ":" + k]; });
          var stopNew = allOps && (!state.done[s.id] || s._beloning) && !s.arcade;
          if (allOps) state.done[s.id] = true;
          save();
          if (n === 3) confetti(1800);
          if (!wasWon && prizeWon()) setTimeout(function () { sfx("unlock"); toast("🏆 <strong>Prijs vrijgespeeld!</strong> Je mag nu de grote kluis kraken."); stem("prijs"); }, reduced ? 0 : 900);
          reward.textContent = "";
          var na = aanwijzingen(), nieuw = na.length > aanw && !state.zaak.los ? el("div", { class: "zk-aanw" }, el("small", { text: "Aanwijzing " + na.length + " van " + state.zaak.f.length }), el("strong", { text: Zaak.zin(na[na.length - 1]) })) : null;
          if (nieuw) setTimeout(function () { sfx("whoosh"); }, reduced ? 0 : 500);
          var starsEl = el("div", { class: "rw-stars" }, [0, 1, 2].map(function (k) { return el("i", { class: k < n ? "on" : "", style: { "--d": (0.2 + k * 0.32) + "s" }, html: SVG.star }); }));
          for (var st = 0; st < n; st++) setTimeout(sfx, reduced ? 0 : 330 + st * 320, "note:" + [0, 4, 7][st]);
          if (n === 3) setTimeout(sfx, reduced ? 0 : 1250, "win");
          var sc = extra && extra.score != null ? gevoel.record(extra.score) : null;
          var scEl = sc ? el("p", { class: "rw-score" }, el("b", { text: String(extra.score) }), " punten", el("small", { class: sc.nieuw ? "nieuw" : "", text: sc.nieuw ? "Nieuw record!" : sc.eerste ? "" : "Jouw record: " + sc.best })) : null;
          reward.appendChild(el("div", { class: "rw glass" }, starsEl,
            el("strong", { text: n === 3 ? "Perfect, onderzoeker!" : n === 2 ? "Goed gedaan!" : "Gelukt!" }),
            scEl, nieuw, el("p", { class: "rw-prize" + (prizeWon() ? " won" : "") }, el("span", { "aria-hidden": "true", text: prizeWon() ? "🏆 " : "🎁 " }),
              prizeWon() ? (wasWon ? "Je prijs heb je al. Spelen mag altijd!" : "Prijs vrijgespeeld! De grote kluis mag open.") : Math.min(playedCount(), prizeGoal()) + " van " + prizeGoal() + " spelletjes. Nog " + prizeLeft() + " tot je prijs!"),
            el("div", { class: "g-row center" }, btn("Nog een keer", "ghost", function () { s._beloning = stopNew; close(); setTimeout(function () { openGame(s, idx, i); }, reduced ? 0 : 280); }), btn(stopNew ? "Bekijk je beloning" : "Verder", "glow verder", function () { s._beloning = false; close(); var h0 = document.querySelector(".view .hud"); if (h0) h0.replaceWith(hud()); if (s.arcade) { if (renderHall.repaint) renderHall.repaint(); } else if (renderStop.repaint) renderStop.repaint(); if (naGame) { var f = naGame; naGame = null; f(); } else if (stopNew) setTimeout(function () { stopReward(s, idx); }, reduced ? 0 : 280); }))));
          box.scrollTop = 0; box.classList.add("klaar");
          var b = reward.querySelector(".verder"); if (b) b.focus();
        }
      };
      var gevoel = Gevoel.maak({ el: el, sfx: sfx, reduced: reduced, host: host, naam: o.type });
      ["aftel", "reeks", "plus", "schud", "plof"].forEach(function (k) { api[k] = gevoel[k]; });
      var film = window.Uitleg && Uitleg.heeft(o), eerst = film && (weerUitleg || !state.uitleg[o.type]);
      var head = el("div", { class: "g-head" },
        el("span", { class: "g-ic", "aria-hidden": "true", text: o.icoon || (g && g.icoon) || "★" }),
        el("div", null, el("p", { class: "eyebrow", text: s.naam }), el("h2", { text: o.titel || (g && g.titel) || "Opdracht" })),
        film ? btn("?", "ghost round", function () { close(); setTimeout(function () { openGame(s, idx, i, true); }, reduced ? 0 : 280); }, "Bekijk de uitleg") : null,
        btn(icon("close"), "ghost round", close, "Sluiten en overslaan"));
      var q = el("p", { class: "g-q", text: o.vraag });
      if (alreadyDone) q.appendChild(el("span", { class: "g-again", text: " Je hebt deze al gedaan. Nog een keer mag!" }));
      function begin() {
      if (!g) host.appendChild(el("p", { text: "Deze opdracht kan nu niet worden geladen." }));
      else try { var ruim = g.render(host, o, api); box._cleanup = function () { gevoel.stopAlles(); if (ruim) ruim(); }; } catch (e) { console.error(e); host.appendChild(el("p", { text: "Oeps, deze opdracht doet het even niet." })); host.appendChild(btn("Sla over", "", function () { api.done(1); })); }
      }
      /* eerst het uitlegfilmpje, dan pas het spel (het spel start zijn klok zelf) */
      if (eerst) {
        var stopFilm = Uitleg.speel(host, o, { el: el, sfx: sfx, reduced: reduced, dier: api.dier, klaar: function () {
          state.uitleg[o.type] = true; save(); host.textContent = ""; q.hidden = false; host.classList.remove("met-uitleg"); begin();
          var f = host.querySelector("button, input, [tabindex]"); if (f) f.focus({ preventScroll: true }); box.scrollTop = 0;
        } });
        box._cleanup = stopFilm; q.hidden = true; host.classList.add("met-uitleg");
      } else begin();
      return [head, q, host, reward];
    }, "game");
  }
  function stopReward(s, idx) {
    sfx("unlock");
    modal(function (close) {
      var item = el("div", { class: "reward-item" }, el("div", { class: "ri-glow", "aria-hidden": "true" }), itemArt(s, "ri-emoji"));
      setTimeout(function () { burst(item, 50); confetti(2600); }, reduced ? 0 : 350);
      var out = [el("p", { class: "eyebrow center", text: "Stop " + (idx + 1) + " voltooid" }), item,
        el("h2", { class: "center", text: s.item ? s.item[1] : "Beloning" }),
        el("p", { class: "center", text: "Dit gaat in je kluisje." }), D.itemBeelden ? el("p", { class: "ai-note", text: "AI-illustratie" }) : null];
      if (s.cijfer != null) out.push(el("div", { class: "digit-found" }, el("span", { text: "Cijfer gevonden" }), el("strong", { text: String(s.cijfer) }), el("small", { text: "Onthoud hem voor de grote kluis!" })));
      var ni = nextIdx();
      out.push(el("div", { class: "g-row center" },
        btn("Mijn kluisje", "ghost", function () { close(); go("#/kluisje"); }),
        ni >= 0 ? btn(["Volgende stop", icon("next")], "glow", function () { close(); go(stopLink(ni)); }) : btn(["Naar de grote kluis", icon("next")], "glow", function () { close(); go("#/finale"); })));
      return out;
    }, "reward");
  }

  /* draaiwiel op de kluisdeur: drie spaken met knoppen (bewust geen ring met kruis, dat leek op een vizier) */
  function vaultHandle() { return el("div", { class: "vault-handle", "aria-hidden": "true" }, el("i"), el("i"), el("i")); }

  /* ================= kluisje ================= */
  function renderLocker() {
    ambient();
    var got = stops.filter(isDone).length;
    var grid = el("div", { class: "locker-grid" });
    stops.forEach(function (s, i) {
      var have = isDone(s);
      grid.appendChild(el("button", { type: "button", class: "slot" + (have ? " have" : ""), style: { "--d": (i * 0.03) + "s" }, onclick: function () { go(stopLink(i)); }, "aria-label": have ? s.item[1] + ", van " + s.naam : "Nog leeg: " + s.naam },
        have ? itemArt(s, "slot-ic") : el("span", { class: "slot-ic", text: "?" }), el("span", { class: "slot-t", text: have ? s.item[1] : s.naam })));
    });
    var code = el("div", { class: "code-row", role: "img", "aria-label": "Cijfers voor de grote kluis: " + digits().map(function (s) { return isDone(s) ? String(s.cijfer) : "nog onbekend"; }).join(", ") });
    digits().forEach(function (s) { code.appendChild(el("span", { class: "code-d" + (isDone(s) ? " on" : ""), text: isDone(s) ? String(s.cijfer) : "?" })); });
    show([hud(),
      el("div", { class: "locker-head" }, el("p", { class: "eyebrow", text: "Onderzoeker " + ((state.agent && state.agent.naam) || "") }), el("h1", { class: "h-display", text: "Mijn kluisje" }),
        el("p", { class: "lead", text: got + " van " + stops.length + " spullen verzameld." })),
      el("div", { class: "locker-door glass" }, grid),
      D.itemBeelden ? el("p", { class: "ai-note", text: "De plaatjes van de spullen zijn AI-illustraties." }) : null,
      el("section", { class: "panel glass" }, el("h2", { text: "Cijfers voor de kluis" }), el("p", { class: "muted", text: "Bij vier stops vind je een cijfer. Samen openen ze de grote kluis." }), code),
      el("div", { class: "g-row center" }, btn([icon("map"), "Naar de kaart"], "glow", function () { go("#/kaart"); }), btn([icon("lock"), "De grote kluis"], "ghost", function () { go("#/finale"); }))
    ], "locker");
  }

  /* ================= finale ================= */
  function renderFinale() {
    if (state.kluis) return renderPass();        // de kluis is al open: meteen naar je pas
    ambient();
    if (prizeWon() && window.School3d) School3d.laad();
    if (!prizeWon()) {
      var left = prizeLeft();
      show([hud(),
        el("div", { class: "center finale-head" }, el("p", { class: "eyebrow", text: "De laatste missie" }), el("h1", { class: "h-display", text: "De grote kluis zit nog op slot" }),
          el("p", { class: "lead", text: "Speel nog " + left + (left === 1 ? " spelletje" : " spelletjes") + ". Dan mag je de kluis kraken en win je een prijs." })),
        aiBeeld("kluis", "vault-art") || el("div", { class: "vault locked-vault", "aria-hidden": "true" }, el("div", { class: "vault-door" }, vaultHandle(), el("div", { class: "vault-bolts" }))),
        prizeBar(true), zaakKaart(),
        el("div", { class: "g-row center" }, btn([el("span", { "aria-hidden": "true", text: "🕹️" }), "Naar de speelhal"], "glow", function () { go("#/speelhal"); }), btn([icon("map"), "Naar de kaart"], "ghost", function () { go("#/kaart"); }))
      ], "finale");
      return;
    }
    var target = String((D.kluis && D.kluis.code) || "1926");
    var vals = target.split("").map(function () { return 0; });
    var wheels = el("div", { class: "vault-wheels" });
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    vals.forEach(function (v, k) {
      var num = el("span", { class: "wheel-n", text: "0" });
      var w = el("div", { class: "wheel" },
        btn("▲", "ghost round small", function () { w.classList.remove("raak"); vals[k] = (vals[k] + 1) % 10; num.textContent = vals[k]; sfx("tick"); }, "Cijfer " + (k + 1) + " omhoog"),
        num,
        btn("▼", "ghost round small", function () { w.classList.remove("raak"); vals[k] = (vals[k] + 9) % 10; num.textContent = vals[k]; sfx("tick"); }, "Cijfer " + (k + 1) + " omlaag"));
      wheels.appendChild(w);
    });
    var known = digits().map(function (s) { return isDone(s) ? String(s.cijfer) : "?"; }).join(" ");
    var door = el("div", { class: "vault" }, el("div", { class: "vault-door" }, vaultHandle(), el("div", { class: "vault-bolts", "aria-hidden": "true" })), el("div", { class: "vault-inside", "aria-hidden": "true" }, el("span", { text: "🔔" })));
    show([hud(),
      el("div", { class: "center finale-head" }, el("p", { class: "eyebrow", text: "De laatste missie" }), el("h1", { class: "h-display", text: "Kraak de grote kluis" }),
        el("p", { class: "lead", text: "De schoolbel zit erin! Zet de vier cijfers in de goede volgorde." })),
      state.zaak && !state.zaak.los && aanwijzingen().length ? zaakKaart() : null, door,
      el("div", { class: "panel glass vault-panel" },
        el("p", { class: "muted center", text: "Jouw cijfers: " + known }),
        known.indexOf("?") >= 0 && D.kluis && D.kluis.hint ? el("p", { class: "center fine", text: "Mis je cijfers? Geeft niet. Tip: " + D.kluis.hint }) : null,
        wheels, msg,
        el("div", { class: "g-row center" }, btn("Open de kluis", "big glow", function (e) {
          if (vals.join("") === target) {
            state.kluis = true; save(); sfx("boom"); e.currentTarget.disabled = true;
            door.classList.add("open"); burst(door, 60);
            setTimeout(function () { if (!door.isConnected) return; film3d("finale", renderBel); }, reduced ? 200 : 1500);
          } else {
            /* zoals bij een echt kluisslot: wat al goed staat, licht groen op. Zo kom je er altijd */
            var goed = 0; vals.forEach(function (v, k) { var ok = String(v) === target[k]; if (ok) goed++; wheels.children[k].classList.toggle("raak", ok); });
            sfx("bad"); wheels.classList.remove("shake"); void wheels.offsetWidth; wheels.classList.add("shake");
            msg.textContent = goed ? (goed === 1 ? "Eén cijfer staat al goed. Dat is groen." : goed + " cijfers staan al goed. Die zijn groen.") : D.kluis && D.kluis.hint ? "Nog niet. Tip: " + D.kluis.hint : "Nog niet goed. Probeer een andere volgorde.";
          }
        }))),
      el("div", { class: "g-row center" }, btn([icon("map"), "Terug naar de kaart"], "ghost", function () { go("#/kaart"); }))
    ], "finale");
  }
  /* ================= de bel luiden: schud je telefoon of tik ================= */
  var BELSVG = "<svg viewBox='0 0 200 220' aria-hidden='true'><defs><linearGradient id='belg' x1='0' x2='1'><stop offset='0' stop-color='#a8640a'/><stop offset='.3' stop-color='#ffd75e'/><stop offset='.46' stop-color='#fff3bf'/><stop offset='.62' stop-color='#f0a81e'/><stop offset='1' stop-color='#8a4d06'/></linearGradient></defs>" +
    "<g class='bel-klepel'><path d='M100 60V176' stroke='#6b3a05' stroke-width='7'/><circle cx='100' cy='186' r='15' fill='#7d4406'/></g>" +
    "<circle cx='100' cy='24' r='14' fill='none' stroke='url(#belg)' stroke-width='9'/><path d='M100 36c36 0 48 26 50 62 2 34 8 52 32 70v10H18v-10c24-18 30-36 32-70 2-36 14-62 50-62z' fill='url(#belg)'/><path d='M46 128c30 9 78 9 108 0M30 160c42 11 98 11 140 0' fill='none' stroke='#8a4d06' stroke-opacity='.55' stroke-width='4'/></svg>";
  function renderBel() {
    ambient();
    var n = 0, stopM = null, laatst = 0;
    var bel = el("button", { type: "button", class: "bel", "aria-label": "Luid de schoolbel", html: BELSVG, onclick: luid });
    var ringen = el("div", { class: "bel-ringen", "aria-hidden": "true" });
    var tel = el("div", { class: "bel-tel", "aria-hidden": "true" }, el("i"), el("i"), el("i"));
    var uitleg = el("p", { class: "lead", "aria-live": "polite", text: "Tik drie keer op de bel. Dan is het pauze!" });
    function zwaai() {
      if (reduced || !bel.animate) return;
      bel.animate([0, 24, -20, 13, -8, 4, 0].map(function (g) { return { transform: "rotate(" + g + "deg)" }; }), { duration: 1100, easing: "ease-out" });
      var k = bel.querySelector(".bel-klepel"); if (k && k.animate) k.animate([0, -15, 17, -10, 6, -3, 0].map(function (g) { return { transform: "rotate(" + g + "deg)" }; }), { duration: 1100, easing: "ease-out" });
      var g = el("i"); ringen.appendChild(g);
      g.animate([{ transform: "scale(.4)", opacity: 0.8 }, { transform: "scale(2.2)", opacity: 0 }], { duration: 1000, easing: "ease-out" }).onfinish = function () { g.remove(); };
    }
    function luid() {
      var nu = Date.now(); if (n >= 3 || nu - laatst < 450) return; laatst = nu;
      sfx("klok"); zwaai(); tel.children[n].className = "on"; n++;
      if (n < 3) { uitleg.textContent = n === 1 ? "Nog twee keer!" : "Nog één keer!"; return; }
      uitleg.textContent = "Pauze! De hele school hoort het."; confetti(3500); stem("kluis");
      if (stopM) { stopM(); stopM = null; }
      setTimeout(function () { if (bel.isConnected) renderPass(); }, reduced ? 900 : 1900);
    }
    var telefoon = window.DeviceMotionEvent && window.matchMedia && matchMedia("(pointer: coarse)").matches;
    var schudBtn = telefoon ? btn("Of schud je telefoon", "ghost", function () {
      schudBtn.remove(); uitleg.textContent = "Schud je telefoon als een bel!";
      stopM = motion(function (m) { if (m.shake) luid(); });
    }) : null;
    onLeave(function () { if (stopM) stopM(); });
    show([hud(), el("div", { class: "center finale-head" }, el("p", { class: "eyebrow", text: "De bel hangt weer" }), el("h1", { class: "h-display", text: "Luid de schoolbel!" }), uitleg),
      el("div", { class: "bel-plek" }, ringen, bel), tel, schudBtn ? el("div", { class: "g-row center" }, schudBtn) : null], "finale");
    try { bel.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ================= de pas als plaatje: bewaren of delen. Alles gebeurt op het apparaat zelf ================= */
  function laadBeeld(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function pasBeeld(date) {
    var a = state.agent || {}, z = state.zaak && state.zaak.los ? state.zaak : null, W = 1080, H = 1350;
    var c = document.createElement("canvas"), x = c.getContext("2d"); c.width = W; c.height = H;
    var dader = z ? laadBeeld("data:image/svg+xml;charset=utf-8," + encodeURIComponent(Zaak.fig(z.wie[z.d]).replace("<svg ", "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' "))) : Promise.resolve(null);
    return Promise.all([dader, document.fonts ? document.fonts.ready : null]).then(function (uit) {
      function t(s, px, py, f, k, al, mw) { x.font = f; x.fillStyle = k; x.textAlign = al || "left"; x.fillText(s, px, py, mw || W); }
      function vak(px, py, w, h, r, k) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); x.fillStyle = k; x.fill(); }
      var K = "800 {}px Fraunces, Georgia, serif", I = "700 {}px Inter, Arial, sans-serif", f = function (b, n) { return b.replace("{}", n); };
      var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0b1730"); g.addColorStop(1, "#1d3a6b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      var o = x.createLinearGradient(60, 60, W - 60, H - 60); o.addColorStop(0, "#b4560a"); o.addColorStop(1, "#8f1d4c"); vak(60, 60, W - 120, H - 120, 60, o);
      x.save(); x.globalAlpha = 0.1; x.strokeStyle = "#fff"; x.lineWidth = 26; [220, 360, 500].forEach(function (r) { x.beginPath(); x.arc(W - 90, 130, r, 0, 7); x.stroke(); }); x.restore();
      t("Vellesan College", 120, 170, f(K, 58), "#fff"); t("Leerlingenpas · Open dag " + date, 120, 222, f(I, 32), "#fff");
      vak(120, 280, 250, 250, 60, a.kleur || "#f39200"); t(a.icoon || "🦊", 245, 460, "170px sans-serif", "#fff", "center");
      t("Onderzoeker", 410, 380, f(I, 34), "#fff"); t(a.naam || "", 410, 465, f(K, 84), "#fff", "left", 540);
      var st = [[playedCount(), "spelletjes"], [totalStars(), "sterren"]]; st.forEach(function (s, i) { vak(120 + i * 430, 580, 410, 150, 34, "rgba(0,0,0,.24)"); t(String(s[0]), 325 + i * 430, 655, f(K, 66), "#fff", "center"); t(s[1], 325 + i * 430, 704, f(I, 30), "#fff", "center"); });
      vak(120, 770, 840, 400, 44, "#fffaf0");
      if (uit[0]) { x.drawImage(uit[0], 150, 800, 340, 340); t("Dader gepakt!", 520, 910, f(I, 38), "#8f1d4c"); t(z.wie[z.d].n, 520, 1010, f(K, 100), "#10162a", "left", 400); t("stal de schoolbel", 520, 1070, f(I, 34), "#10162a"); }
      else { t("🔔", 540, 990, "190px sans-serif", "#000", "center"); t("De schoolbel is terug!", 540, 1100, f(K, 56), "#10162a", "center"); }
      x.save(); x.translate(850, 1165); x.rotate(-0.18); x.strokeStyle = "#fde047"; x.lineWidth = 8; vak(-165, -50, 330, 100, 20, "#8f1d4c"); x.stroke(); t("MISSIE GESLAAGD", 0, 13, f(I, 32), "#fde047", "center"); x.restore();
      return new Promise(function (ok, nee) { c.toBlob(function (b) { b ? ok(b) : nee(); }, "image/png"); });
    });
  }
  function renderPass() {
    var a = state.agent || {};
    var d = new Date(), date = d.getDate() + "-" + (d.getMonth() + 1) + "-" + d.getFullYear();
    var card = el("div", { class: "pass" },
      el("div", { class: "pass-shine", "aria-hidden": "true" }),
      el("div", { class: "pass-top" }, el("span", { class: "pass-logo", text: "V" }), el("div", null, el("strong", { text: "Vellesan College" }), el("small", { text: "Leerlingenpas · Open dag" }))),
      el("div", { class: "pass-mid" }, el("span", { class: "avatar xl", style: { "--c": a.kleur || "#f39200" }, text: a.icoon || "🦊" }),
        el("div", null, el("small", { text: "Onderzoeker" }), el("strong", { class: "pass-name", text: a.naam || "" }), el("small", { text: date }))),
      el("div", { class: "pass-stats" },
        el("div", null, el("strong", { text: String(playedCount()) }), el("span", { text: "spelletjes" })),
        el("div", null, el("strong", { text: String(totalStars()) }), el("span", { text: "sterren" })),
        bonus.length ? el("div", null, el("strong", { text: bonus.filter(function (b) { return state.secrets[b.id]; }).length + "/" + bonus.length }), el("span", { text: "geheimen" })) : null),
      el("div", { class: "pass-foot" },
        el("div", { class: "pass-items", role: "group", "aria-label": "Verzamelde spullen" }, stops.filter(isDone).map(function (s) { return itemArt(s, "pi"); })),
        state.zaak && state.zaak.los ? el("div", { class: "pass-dader" }, el("i", { html: Zaak.fig(state.zaak.wie[state.zaak.d]) }), el("small", { text: "Gepakt: " + state.zaak.wie[state.zaak.d].n })) : null,
        prizeWon() ? el("div", { class: "pass-stamp", role: "img", "aria-label": "Prijs gewonnen" }, el("span", { text: "Prijs" }), el("strong", { text: "gewonnen" })) : null));
    var blob = null; pasBeeld(date).then(function (b) { blob = b; }).catch(function () {});     // alvast klaarzetten: delen mag op een iPhone alleen meteen na een tik
    var bewaar = btn("Bewaar je pas", "glow", function () {
      if (!blob) { toast("Even wachten, je pas wordt gemaakt."); return; }
      var naam = "mijn-vellesan-pas.png", bestand = null; try { bestand = new File([blob], naam, { type: "image/png" }); } catch (e) {}
      if (bestand && navigator.canShare && navigator.canShare({ files: [bestand] }) && matchMedia("(pointer: coarse)").matches) { navigator.share({ files: [bestand] }).catch(function () {}); return; }
      var u = URL.createObjectURL(blob), l = el("a", { href: u, download: naam }); document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
    });
    show([
      el("div", { class: "center finale-head" }, el("p", { class: "eyebrow", text: "Missie geslaagd" }), el("h1", { class: "h-display", text: "Welkom op het Vellesan!" }),
        el("p", { class: "lead", text: "De schoolbel is terug. Dit is jouw leerlingenpas." }),
        prizeWon() ? el("p", { class: "prize-claim", text: "🏆 " + ((D.prijs && D.prijs.tekst) || "Laat je pas zien aan iemand van de school!") }) : null),
      card, D.itemBeelden ? el("p", { class: "ai-note", text: "Plaatjes van de spullen: AI-illustraties." }) : null,
      el("div", { class: "g-row center" }, bewaar),
      el("div", { class: "g-row center" }, btn([icon("map"), "Kaart"], "ghost", function () { go("#/kaart"); }), btn("Nog eens luiden", "ghost", renderBel), bonus.length ? btn([icon("star"), "Geheime filmpjes"], "ghost", function () { go("#/bonus"); }) : null)
    ], "pass-view");
    confetti(5000);
    if (!reduced) {
      var tilt = function (e) { var r = card.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; card.style.transform = "rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 16) + "deg)"; card.style.setProperty("--sx", (x + 0.5) * 100 + "%"); };
      card.addEventListener("pointermove", tilt);
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    }
  }

  /* ================= bonus ================= */
  function renderBonus() {
    ambient();
    var list = el("div", { class: "bonus-grid" });
    bonus.forEach(function (b) {
      var have = !QR || !!state.secrets[b.id];
      if (!have) { list.appendChild(el("div", { class: "bonus-card glass mystery" }, el("div", { class: "mystery-q", text: "?" }), el("h3", { text: "Geheim filmpje" }), el("p", { class: "muted", text: "Ergens in de school hangt een geheime QR-code. Vind hem!" }))); return; }
      var v = el("video", { src: b.clip, poster: b.poster, controls: true, playsinline: true, preload: "none" }); v.setAttribute("webkit-playsinline", "");
      list.appendChild(el("div", { class: "bonus-card glass" }, v, el("h3", { text: b.naam }), el("p", { text: b.uitleg })));
    });
    var banner = pendingBanner; pendingBanner = "";
    show([hud(), banner ? el("div", { class: "banner", role: "status" }, el("span", { text: "🎬" }), banner) : null,
      el("div", { class: "locker-head" }, el("p", { class: "eyebrow", text: bonus.filter(function (b) { return state.secrets[b.id]; }).length + " van " + bonus.length + " gevonden" }), el("h1", { class: "h-display", text: "Geheime filmpjes" }),
        el("p", { class: "lead", text: "Elke geheime QR-code is 2 sterren waard." })),
      list, el("div", { class: "g-row center" }, btn([icon("map"), "Naar de kaart"], "glow", function () { go("#/kaart"); })), scanFab()], "bonus");
    if (banner) { sfx("unlock"); confetti(2000); }
  }

  /* ================= QR ================= */
  function extractCode(text) {
    var t = String(text == null ? "" : text).trim();
    var m = /[?&#\/]qr=([^&#\s]+)/i.exec(t) || /^qr=([^&#\s]+)/i.exec(t);
    if (m) t = m[1];
    else if (/^[a-z]+:\/\//i.test(t) || /\s/.test(t)) return "";
    try { t = decodeURIComponent(t); } catch (e) {}
    return t.trim().toUpperCase();
  }
  function lookupCode(text) {
    var c = extractCode(text); if (!c) return null;
    for (var i = 0; i < stops.length; i++) if (String(stops[i].code || "").toUpperCase() === c) return { kind: "stop", idx: i, item: stops[i] };
    for (var j = 0; j < bonus.length; j++) if (String(bonus[j].code || "").toUpperCase() === c) return { kind: "bonus", idx: j, item: bonus[j] };
    if (uitCodes[c]) return { kind: "uit" };
    return null;
  }
  function navigate(h, replace) {
    if (replace) { try { history.replaceState(null, "", location.pathname + h); route(); return; } catch (e) {} }
    go(h);
  }
  function applyCode(text, replace) {
    var r = lookupCode(text); if (!r) return null;
    if (!state.agent) { var a = AVATARS[Math.floor(Math.random() * AVATARS.length)]; state.agent = { icoon: a, kleur: KLEUREN[0], naam: NAAM1[0] + " " + NAAM2[AVATARS.indexOf(a)] }; }
    if (r.kind === "uit") { toast(UIT_MSG); navigate("#/kaart", replace); return r; }
    if (r.kind === "stop") {
      var first = !state.found[r.item.id];
      state.found[r.item.id] = true; state.laatst = r.item.id; save(); pendingGame = true;
      pendingBanner = first ? ((r.item.opdrachten || []).length > 1 ? "Gevonden! De spelletjes van " + r.item.naam + " zijn open." : "Gevonden! Het spelletje van " + r.item.naam + " is open.") : "Je bent bij " + r.item.naam + ".";
      navigate(stopLink(r.idx), replace);
    } else {
      var f2 = !state.secrets[r.item.id];
      state.secrets[r.item.id] = true; save();
      pendingBanner = "Geheime QR gevonden!" + (f2 ? " Je krijgt 2 sterren." : "");
      navigate("#/bonus", replace);
    }
    return r;
  }
  function handleScanned(text, fromUrl) {
    /* nieuw kind zonder onderzoeker: eerst kiezen, dan vanzelf door naar de gescande plek */
    if (!state.agent && lookupCode(text)) { pendingScan = text; renderAgent(); return; }
    if (fromUrl) { try { history.replaceState(null, "", location.pathname); } catch (e) {} }
    if (!applyCode(text, fromUrl)) { toast("Deze QR-code ken ik niet. Probeer een poster van de rondleiding.", "bad"); navigate("#/kaart", fromUrl); }
  }
  function typeCode() {
    modal(function (close) {
      var inp = el("input", { type: "text", maxlength: "12", autocomplete: "off", autocapitalize: "characters", autocorrect: "off", spellcheck: "false", class: "codeinput", id: "codein" });
      var msg = el("p", { class: "g-msg bad", "aria-live": "polite" });
      var form = el("form", { class: "codeform", novalidate: true },
        el("label", { for: "codein", text: "Typ het woord dat op de poster staat" }), inp, msg,
        el("div", { class: "g-row end" }, btn("Annuleer", "ghost", close), el("button", { type: "submit", class: "btn glow" }, "Open")));
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (lookupCode(inp.value)) { close(); applyCode(inp.value, false); }
        else { sfx("bad"); msg.textContent = inp.value.trim() ? "Dat woord klopt niet. Kijk nog eens goed op de poster." : "Typ eerst het woord van de poster."; inp.focus(); }
      });
      setTimeout(function () { inp.focus(); }, 50);
      return [el("h2", { text: "Code typen" }), form];
    });
  }
  /* ================= heads-up display: pijlen in de radar =================
     Waar ben je? De laatst gescande poster (of de stop die open staat).
     Welke kant kijk je op? Het kompas van het apparaat (webkitCompassHeading), anders de draaisensor,
     anders slepen met de vinger. De plattegrond is schuin getekend; "assen" zet hem terug naar recht. */
  var HUDC = D.hud || {}, IJKKEY = "vellesan-hud-draai";
  function hudDraai() { try { var v = localStorage.getItem(IJKKEY); if (v != null && v !== "") return +v; } catch (e) {} return +HUDC.draai || 0; }
  function worldXY(s) {
    var e = etages[s.etage] || {}, A = (HUDC.assen || [])[0] || [0.94, -0.35], B = (HUDC.assen || [])[1] || [0.45, 0.89];
    var px = s.x / 100 * (e.w || 1000), py = s.y / 100 * (e.h || 700), det = A[0] * B[1] - A[1] * B[0];
    return { a: (px * B[1] - B[0] * py) / det, b: (A[0] * py - A[1] * px) / det };
  }
  function mapBearing(from, to) { var p = worldXY(from), q = worldXY(to); return (Math.atan2(q.a - p.a, -(q.b - p.b)) * 180 / Math.PI + 360) % 360; }
  function mapDist(from, to) { var p = worldXY(from), q = worldXY(to); return Math.hypot(q.a - p.a, q.b - p.b); }
  function norm180(d) { d = ((d % 360) + 540) % 360 - 180; return d; }
  function camHeading(alpha, beta, gamma) {
    var r = Math.PI / 180, cA = Math.cos(alpha * r), sA = Math.sin(alpha * r), sB = Math.sin(beta * r), cG = Math.cos(gamma * r), sG = Math.sin(gamma * r);
    var rA = -cA * sG - sA * sB * cG, rB = -sA * sG + cA * sB * cG, h = Math.atan(rA / rB);
    if (rB < 0) h += Math.PI; else if (rA < 0) h += 2 * Math.PI;
    return h * 180 / Math.PI;
  }
  function hereStop() {
    var m = /^#\/stop\/(\d+)/.exec(location.hash), i = m ? +m[1] - 1 : -1;
    if (i >= 0 && stops[i] && isOpen(stops[i]) && state.found[stops[i].id]) return stops[i];
    for (var k = 0; k < stops.length; k++) if (stops[k].id === state.laatst) return stops[k];
    return null;
  }
  function hudArrows(ov) {
    var here = hereStop(), heading = null, smooth = null, raf = 0, off = false, fov = HUDC.kijkhoek || 60, src = "";
    var layer = el("div", { class: "hud-layer" });
    var tags = [], floorsEl = el("div", { class: "hud-floors" }), where = el("div", { class: "hud-where" });
    var nextStop = null; for (var ni2 = 0; ni2 < stops.length && !nextStop; ni2++) if (!isDone(stops[ni2]) && stops[ni2] !== here) nextStop = stops[ni2];
    layer.appendChild(where); layer.appendChild(floorsEl);
    if (!here) {
      where.textContent = "Scan een poster. Dan weet de radar waar je bent en wijzen de pijlen de weg.";
      return { el: layer, stop: function () {} };
    }
    where.appendChild(el("span", { class: "hud-pin", "aria-hidden": "true", text: "📍" }));
    where.appendChild(document.createTextNode("Je bent bij " + (here.kort || here.naam)));
    // plekken op dezelfde etage: de volgende missie en de dichtstbijzijnde
    var same = stops.filter(function (s) { return s !== here && s.etage === here.etage; })
      .sort(function (p, q) { return mapDist(here, p) - mapDist(here, q); });
    var pickd = same.slice(0, 6);
    if (nextStop && nextStop.etage === here.etage && pickd.indexOf(nextStop) < 0) pickd.push(nextStop);
    var maxD = pickd.reduce(function (m, s) { return Math.max(m, mapDist(here, s)); }, 1);
    pickd.forEach(function (s, k) {
      var isNext = s === nextStop, done = isDone(s);
      var t = el("button", { type: "button", class: "hud-tag" + (isNext ? " next" : "") + (done ? " done" : ""), "aria-label": (isNext ? "Volgende plek: " : "") + (s.kort || s.naam), onclick: function () { stopAll(); go("#/stop/" + s.id); } },
        el("span", { class: "hud-arrow", "aria-hidden": "true" }),
        el("span", { class: "hud-label" }, isNext ? el("small", { text: "Volgende plek" }) : null, el("strong", { text: (s.kort || s.naam) + (done ? " ✓" : "") })));
      t._b = mapBearing(here, s); t._d = mapDist(here, s) / maxD; t._row = k % 3;
      tags.push(t); layer.appendChild(t);
    });
    // andere etages: de trap op of af
    [0, 1, 2].forEach(function (f) {
      if (f === here.etage || !etages[f]) return;
      var names = stops.filter(function (s) { return s.etage === f && !isDone(s); }).slice(0, 3).map(function (s) { return s.kort || s.naam; });
      if (!names.length) return;
      floorsEl.appendChild(el("div", { class: "hud-floor" }, el("b", { text: f > here.etage ? "⬆ Trap op" : "⬇ Trap af" }), " " + etages[f].naam + ": " + names.join(", ")));
    });
    var tip = el("p", { class: "hud-tip", text: "" });
    layer.appendChild(tip);
    function paint() {
      raf = requestAnimationFrame(paint);
      if (heading == null) return;
      smooth = smooth == null ? heading : (smooth + norm180(heading - smooth) * 0.18 + 360) % 360;
      var W = layer.clientWidth || window.innerWidth, edgeL = 0, edgeR = 0;
      tags.forEach(function (t) {
        var rel = norm180(t._b + hudDraai() - smooth), inView = Math.abs(rel) <= fov / 2;
        t.classList.toggle("edge", !inView);
        t.classList.toggle("left", !inView && rel < 0);
        t.classList.toggle("right", !inView && rel > 0);
        var x, y;
        if (inView) { x = W / 2 + rel / (fov / 2) * (W / 2 - 70); y = 28 + t._d * 18 + t._row * 9; }
        else if (rel < 0) { x = 10; y = 30 + (edgeL++) * 9; }
        else { x = W - 10; y = 30 + (edgeR++) * 9; }
        t.style.transform = "translate(" + Math.round(x) + "px," + y.toFixed(1) + "vh) translate(" + (inView ? "-50%" : rel < 0 ? "0" : "-100%") + ",-50%)";
        t.style.setProperty("--rot", inView ? "0deg" : rel < 0 ? "-90deg" : "90deg");
      });
    }
    function onIOS(e) { if (e.webkitCompassHeading != null && !isNaN(e.webkitCompassHeading)) { src = "kompas"; heading = e.webkitCompassHeading; } else if (!src && e.alpha != null) { src = "draai"; heading = camHeading(e.alpha, e.beta || 0, e.gamma || 0); } }
    function onAbs(e) { if (e.alpha == null) return; src = "kompas"; heading = camHeading(e.alpha, e.beta || 0, e.gamma || 0); }
    var drag = null;
    function down(e) { if (e.target.closest && e.target.closest(".hud-tag")) return; drag = { x: e.clientX, h: heading == null ? 0 : heading }; }
    function move(e) { if (!drag || src === "kompas") return; heading = (drag.h - (e.clientX - drag.x) * fov / (layer.clientWidth || 600) + 360) % 360; }
    function up() { drag = null; }
    function stopAll() { if (off) return; off = true; cancelAnimationFrame(raf); window.removeEventListener("deviceorientation", onIOS); window.removeEventListener("deviceorientationabsolute", onAbs); }
    askMotion().then(function (ok) {
      if (off) return;
      window.addEventListener("deviceorientationabsolute", onAbs);
      window.addEventListener("deviceorientation", onIOS);
      setTimeout(function () { if (off) return; if (heading == null) { heading = mapBearing(here, nextStop && nextStop.etage === here.etage ? nextStop : pickd[0] || here) + hudDraai(); tip.textContent = "Geen kompas. Sleep met je vinger om rond te kijken."; } }, 1200);
    });
    layer.addEventListener("pointerdown", down); layer.addEventListener("pointermove", move);
    layer.addEventListener("pointerup", up); layer.addEventListener("pointercancel", up);
    raf = requestAnimationFrame(paint);
    // docent: richting instellen met ?ijk=1
    if (/[?&]ijk=1/.test(location.search)) {
      var sel = el("select", { class: "hud-ijk-sel", "aria-label": "Plek waar je op richt" }, pickd.map(function (s, k) { return el("option", { value: String(k), text: s.kort || s.naam }); }));
      var out = el("span", { role: "status", text: "Richt het apparaat recht op een plek en tik op Instellen." });
      layer.appendChild(el("div", { class: "hud-ijk" }, el("strong", { text: "Richting instellen" }), sel,
        btn("Instellen", "small", function () {
          if (heading == null) { out.textContent = "Nog geen kompas."; return; }
          var d = Math.round((smooth - pickd[+sel.value]._b + 360) % 360);
          try { localStorage.setItem(IJKKEY, String(d)); } catch (e) {}
          out.textContent = "Klaar: draai = " + d + ". Stuur dit getal door, dan zet ik het vast.";
        }), out));
    }
    return { el: layer, stop: stopAll };
  }

  function openScanner() {
    var stream = null, raf = 0, closed = false, lastTick = 0;
    var video = el("video", { class: "scan-video", playsinline: true, muted: true, autoplay: true, "aria-label": "Camerabeeld" });
    video.muted = true; video.setAttribute("webkit-playsinline", "");
    var msg = el("p", { class: "scan-msg", role: "status", "aria-live": "polite", text: "Volg de pijlen. Zie je een QR-poster? Richt je camera erop." });
    var readout = el("div", { class: "scan-readout", "aria-hidden": "true" }, el("span", { text: "RADAR" }), el("span", { class: "blink", text: "● ZOEKEN" }));
    var ov = el("div", { class: "scanner", role: "dialog", "aria-modal": "true", "aria-label": "QR-code scannen" },
      video,
      el("div", { class: "scan-hud", "aria-hidden": "true" }, el("div", { class: "scan-box" }, el("i", { class: "c1" }), el("i", { class: "c2" }), el("i", { class: "c3" }), el("i", { class: "c4" }), el("b", { class: "scan-line" }))),
      el("div", { class: "scan-top" }, readout, btn(icon("close"), "ghost round", function () { stop(); }, "Sluiten")),
      el("div", { class: "scan-bottom" }, msg, btn("Typ de code", "ghost", function () { stop(); typeCode(); })));
    /* de regels "Trap op" staan altijd boven het vak onderaan, ook als de tekst daar langer wordt */
    var bottomEl = ov.querySelector(".scan-bottom"), ro = null;
    function fitBottom() { ov.style.setProperty("--sb", bottomEl.offsetHeight + "px"); }
    if (window.ResizeObserver) { ro = new ResizeObserver(fitBottom); ro.observe(bottomEl); }
    var prevFocus = document.activeElement;
    function onKey(e) { if (e.key === "Escape") stop(); }
    function stop() {
      if (closed) return; closed = true;
      cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); hudA.stop(); if (ro) ro.disconnect();
      if (stream) { stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} }); stream = null; }
      try { video.srcObject = null; } catch (e) {}
      ov.remove();
      if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) {}
    }
    var hudA = hudArrows(ov);
    ov.insertBefore(hudA.el, ov.querySelector(".scan-top"));
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov); fitBottom();
    ov.querySelector(".scan-top button").focus();
    sfx("whoosh"); onLeave(stop);                // ook dicht als je met de terugknop weggaat
    var md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { msg.textContent = "De camera werkt hier niet. Scan de poster met de camera-app van je telefoon, of typ de code."; return; }
    var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
    function tick(ts) {
      if (closed) return;
      raf = requestAnimationFrame(tick);
      if (ts - lastTick < 180 || video.readyState < 2 || !video.videoWidth) return;
      lastTick = ts;
      var w = video.videoWidth, h = video.videoHeight, sc = Math.min(1, 640 / Math.max(w, h));
      canvas.width = Math.round(w * sc); canvas.height = Math.round(h * sc);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      var code = window.jsQR(img.data, img.width, img.height, { inversionAttempts: "dontInvert" });
      if (code && code.data) {
        var hit = lookupCode(code.data);
        if (hit) {
          ov.classList.add("hit"); sfx("unlock"); cancelAnimationFrame(raf); closed = true;
          var d = code.data, it = hit.item;
          readout.lastChild.textContent = "● GEVONDEN";
          msg.textContent = (hit.kind === "stop" ? "Gevonden: " + it.naam : "Geheime code gevonden!");
          // portaal: de plek komt vanuit de poster tot leven
          var portal = el("div", { class: "portal", "aria-hidden": "true" }, el("div", { class: "portal-img", style: { "background-image": "url(" + it.poster + ")" } }), el("div", { class: "portal-ring" }));
          ov.appendChild(portal);
          setTimeout(function () { sfx("whoosh"); }, 200);
          setTimeout(function () { closed = false; stop(); applyCode(d, false); }, reduced ? 0 : 1300);
        }
        else msg.textContent = "Deze QR-code hoort niet bij de rondleiding.";
      }
    }
    /* de QR-lezer (jsQR, 257 kB) laden we pas als de scanner opengaat: de meeste gezinnen scannen met hun camera-app */
    loadQR(function (ok) {
      if (closed) return;
      if (!ok) { msg.textContent = "De scanner laadt niet. Scan de poster met de camera-app van je telefoon, of typ de code."; return; }
      md.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false }).then(function (s) {
        if (closed) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = s; video.srcObject = s;
        var p = video.play(); if (p && p.catch) p.catch(function () {});
        raf = requestAnimationFrame(tick);
      }).catch(function (err) {
        var denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
        msg.textContent = denied ? "De camera mag hier niet aan. Scan de poster met de camera-app van je telefoon, of typ de code." : "Geen camera gevonden. Scan de poster met de camera-app van je telefoon, of typ de code.";
      });
    });
  }
  var qrLaden = null;
  function loadQR(cb) {
    if (typeof window.jsQR === "function") return cb(true);
    if (!qrLaden) {
      qrLaden = [];
      var sc = document.createElement("script"); sc.src = "lib/jsQR.js"; sc.async = true;
      sc.onload = sc.onerror = function () { var ok = typeof window.jsQR === "function", l = qrLaden; if (!ok) { qrLaden = null; sc.remove(); } l.forEach(function (f) { f(ok); }); };
      document.head.appendChild(sc);
    }
    qrLaden.push(cb);
  }

  /* ================= ingebouwde opdrachten ================= */
  var Quest = window.Quest = window.Quest || { games: {} };
  Quest.games = Quest.games || {};
  Quest.game = function (t, d) { Quest.games[t] = d; };

  Quest.game("mc", { titel: "Quizvraag", icoon: "❓", render: function (host, o, api) {
    var wrong = 0, box = el("div", { class: "mc-opts" }), msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var order = shuffle(o.opties.map(function (t, i) { return i; }));
    order.forEach(function (k, n) {
      box.appendChild(el("button", { type: "button", class: "mc-opt", style: { "--d": n * 0.06 + "s" }, onclick: function (e) {
        var b = e.currentTarget; if (b.disabled) return;
        if (k === o.goed) {
          b.classList.add("good"); api.sfx("good"); api.burst(b, 20); msg.textContent = o.uitleg || "Goed!";
          Array.prototype.forEach.call(box.children, function (c) { c.disabled = true; });
          api.done(3 - Math.min(2, wrong));
        } else { wrong++; b.classList.add("bad"); b.disabled = true; api.sfx("bad"); msg.textContent = "Nog niet goed. Probeer het nog eens!"; }
      } }, el("span", { class: "mc-l", text: "ABCD"[n] }), el("span", { text: o.opties[k] })));
    });
    host.appendChild(box); host.appendChild(msg);
  } });
  /* beeldquiz: een paar vragen na elkaar, met foto's of tekst als antwoord.
     o.rondes: [{ v, beelden: [[src, alt], ...] of opties: [...], goed, uitleg }] */
  Quest.game("zoek", { titel: "Zoekopdracht", icoon: "🔍", render: function (host, o, api) {
    var b = btn("Gevonden!", "big glow", function () { b.disabled = true; api.sfx("good"); api.burst(b); api.done(3); });
    host.appendChild(el("div", { class: "zoek" }, el("div", { class: "radar", "aria-hidden": "true" }, el("i"), el("i"), el("i")), b));
  } });
  Quest.game("tel", { titel: "Tel-opdracht", icoon: "🔢", render: function (host, o, api) {
    var key = "tel:" + o.vraag, n = typeof state.ans[key] === "number" ? state.ans[key] : 0;
    var out = el("output", { class: "tel-n", "aria-live": "polite", text: String(n) });
    function set(v) { n = Math.max(0, Math.min(999, v)); out.textContent = n; out.classList.remove("bump"); void out.offsetWidth; out.classList.add("bump"); api.sfx("tick"); }
    host.appendChild(el("div", { class: "tel" }, btn("−", "round big ghost", function () { set(n - 1); }, "Eén minder"), out, btn("+", "round big glow", function () { set(n + 1); }, "Eén meer")));
    host.appendChild(el("div", { class: "g-row center" }, btn("Klaar met tellen", "", function () { state.ans[key] = n; save(); api.done(3); })));
  } });
  Quest.game("open", { titel: "Bedenk het zelf", icoon: "💭", render: function (host, o, api) {
    var key = "open:" + o.vraag;
    var ta = el("textarea", { rows: "3", maxlength: "200", class: "open-ta", "aria-label": o.vraag });
    ta.value = state.ans[key] || "";
    host.appendChild(ta);
    host.appendChild(el("div", { class: "g-row end" }, btn("Klaar", "glow", function () { if (!ta.value.trim()) { ta.focus(); return; } state.ans[key] = ta.value.trim(); save(); api.done(3); })));
  } });
  Quest.game("foto", { titel: "Fotomissie", icoon: "📸", render: function (host, o, api) {
    var key = "foto:" + o.vraag;
    var prev = el("div", { class: "foto-prev" });
    if (photoURLs[key]) prev.appendChild(el("img", { src: photoURLs[key], alt: "Jouw foto" }));
    var inp = el("input", { type: "file", accept: "image/*", capture: "environment", class: "sr", id: "foto-" + Math.random().toString(36).slice(2) });
    inp.addEventListener("change", function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var u = URL.createObjectURL(f); photoURLs[key] = u; prev.textContent = ""; prev.appendChild(el("img", { src: u, alt: "Jouw foto" }));
      prev.classList.add("flash"); api.sfx("pop"); api.done(3);
    });
    host.appendChild(el("div", { class: "foto" }, prev, el("label", { for: inp.id, class: "btn big glow" }, "📷 Maak een foto"), inp,
      el("p", { class: "fine", text: "De foto blijft alleen op dit apparaat." }),
      btn("Lukt niet? Sla over", "ghost small", function () { api.done(1); })));
  } });
  Quest.game("kluis", { titel: "Kraak het kluisje", icoon: "🔐", render: function (host, o, api) {
    var rs = o.raadsels || [], vals = rs.map(function () { return 0; }), wrong = 0;
    var dial = el("div", { class: "kl-dial" }), list = el("ol", { class: "kl-list" });
    rs.forEach(function (r, k) {
      var n = el("span", { class: "kl-n", text: "0" });
      list.appendChild(el("li", null, r.v));
      dial.appendChild(el("div", { class: "kl-wheel" },
        btn("▲", "ghost round small", function () { vals[k] = (vals[k] + 1) % 10; n.textContent = vals[k]; api.sfx("tick"); }, "Cijfer " + (k + 1) + " omhoog"), n,
        btn("▼", "ghost round small", function () { vals[k] = (vals[k] + 9) % 10; n.textContent = vals[k]; api.sfx("tick"); }, "Cijfer " + (k + 1) + " omlaag")));
    });
    var door = el("div", { class: "kl-locker" }, el("div", { class: "kl-door" }, el("i", { class: "kl-vent" }), el("i", { class: "kl-vent" }), el("i", { class: "kl-vent" }), el("span", { class: "kl-num", text: "214" })), el("div", { class: "kl-inside", "aria-hidden": "true", text: "🔑" }));
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    host.appendChild(el("div", { class: "kl" }, door, el("div", null, list, dial, msg,
      btn("Open het kluisje", "big glow", function () {
        var ok = rs.every(function (r, k) { return vals[k] === r.a; });
        if (ok) { door.classList.add("open"); api.sfx("unlock"); api.burst(door, 40); msg.textContent = "Klik! Het kluisje is open. Er ligt een sleutel in."; api.done(3 - Math.min(2, wrong)); }
        else {
          wrong++; api.sfx("bad"); dial.classList.remove("shake"); void dial.offsetWidth; dial.classList.add("shake");
          var good = rs.filter(function (r, k) { return vals[k] === r.a; }).length;
          msg.textContent = good + " van de " + rs.length + " cijfers kloppen. Probeer het nog eens.";
          if (wrong >= 4) { msg.textContent += " Tip: de code is " + rs.map(function (r) { return r.a; }).join("") + "."; }
        }
      }))));
  } });
  /* kluisjacht: de antwoorden hangen als kaart op de echte kluisjes. o.kaarten: [[item-id, vraag, cijfer, zin op de kaart]].
     Elk kind krijgt een eigen rijtje. Rijtje en eindtijd blijven bewaard tot het slot open is, ook als het scherm dicht gaat. */
  Quest.game("kluisjacht", { titel: "Kraak het kluisje", icoon: "🔐", render: function (host, o, api) {
    var S = o.kaarten || [], key = "jacht:kluisjes", tkey = "jacht:eind", TIJD = o.tijd || 180, tik = 0, wrong = 0, open = false, rij = state.ans[key];
    if (!Array.isArray(rij) || rij.length !== o.aantal || rij.some(function (i) { return !S[i]; })) {
      rij = shuffle(S.map(function (x, i) { return i; })).slice(0, o.aantal); state.ans[key] = rij; save();
    }
    var vals = rij.map(function () { return 0; });
    var slot = el("span", { class: "kl-num", text: vals.join(" ") });
    var door = el("div", { class: "kl-locker kj-kluis", "aria-hidden": "true" }, el("div", { class: "kl-door" }, el("i", { class: "kl-vent" }), el("i", { class: "kl-vent" }), slot), el("div", { class: "kl-inside", text: "🔑" }));
    var list = el("ol", { class: "kj-lijst" });
    rij.forEach(function (i, k) {
      var x = S[i], n = el("span", { class: "kl-n", "aria-live": "polite", text: "0" });
      function draai(d) { if (open) return; vals[k] = (vals[k] + d + 10) % 10; n.textContent = vals[k]; slot.textContent = vals.join(" "); api.sfx("tick"); }
      list.appendChild(el("li", { class: "kj-vak" },
        el("img", { src: D.itemBeelden + x[0] + ".webp", alt: "", width: "256", height: "256" }), el("strong", { text: x[1] }),
        el("div", { class: "kj-draai" }, btn("−", "ghost round small", function () { draai(-1); }, "Cijfer " + (k + 1) + " omlaag"), n,
          btn("+", "ghost round small", function () { draai(1); }, "Cijfer " + (k + 1) + " omhoog"))));
    });
    var msg = el("p", { class: "g-msg", "aria-live": "polite" });
    var klok = el("span", { class: "kj-klok", role: "timer", "aria-label": "Tijd over" });
    var start = btn("Start de tijd", "big glow", function () { state.ans[tkey] = Date.now() + TIJD * 1000; save(); msg.textContent = ""; api.sfx("whoosh"); loop(); });
    function mmss(t) { return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
    function toon(bezig) { list.hidden = ai.hidden = knop.hidden = !bezig; start.hidden = bezig; }
    function loop() {
      clearInterval(tik); toon(true); stap(); tik = setInterval(stap, 250);
      function stap() {
        var t = Math.max(0, Math.ceil((state.ans[tkey] - Date.now()) / 1000));
        if (klok.textContent !== mmss(t)) { klok.textContent = mmss(t); if (t && t <= 10) api.sfx("tick"); }
        klok.classList.toggle("bijna", t <= 30);
        if (!t) {
          clearInterval(tik); wrong++; delete state.ans[tkey]; save(); api.sfx("bad"); toon(false);
          start.textContent = "Nieuwe poging"; msg.textContent = "De tijd is om! Probeer het nog een keer. Je krijgt dezelfde vragen.";
        }
      }
    }
    var ai = el("p", { class: "fine kj-ai", text: "Plaatjes: AI-illustratie" });
    var knop = btn("Open het kluisje", "big glow", function () {
      if (open) return;
      var good = rij.filter(function (i, k) { return vals[k] === S[i][2]; }).length;
      if (good === rij.length) {
        open = true; clearInterval(tik); delete state.ans[tkey]; knop.disabled = true; door.classList.add("open"); api.sfx("unlock"); api.burst(door, 40);
        try { door.scrollIntoView({ block: "nearest" }); } catch (e) {}
        msg.textContent = "Klik! Het kluisje is open. Er ligt een sleutel in."; delete state.ans[key]; save(); api.done(3 - Math.min(2, wrong)); return;
      }
      wrong++; api.sfx("bad"); door.classList.remove("shake"); void door.offsetWidth; door.classList.add("shake");
      msg.textContent = good + " van de " + rij.length + " cijfers " + (good === 1 ? "klopt" : "kloppen") + ". Kijk nog eens op de kluisjes.";
      if (wrong >= 4) msg.textContent = "Tip: de code is " + rij.map(function (i) { return S[i][2]; }).join(" ") + ".";
    });
    [el("div", { class: "kj-top" }, door, klok), list, ai, msg, el("div", { class: "g-row center" }, start, knop)].forEach(function (x) { host.appendChild(x); });
    klok.textContent = mmss(TIJD);
    if (state.ans[tkey]) loop(); else toon(false);
    return function () { clearInterval(tik); };
  } });

  /* ================= start ================= */
  if (!stops.length) { root.textContent = "De rondleiding kon niet worden geladen."; return; }
  window.addEventListener("load", function () {
    var qq = /[?&]qr=([^&#]+)/i.exec(location.search) || /[#&]\/?qr=([^&#]+)/i.exec(location.hash);
    if (qq) { handleScanned(decodeURIComponent(qq[1]), true); return; }
    var qm = /[?&]stop=([^&#]+)/.exec(location.search);
    if (qm) { try { history.replaceState(null, "", location.pathname + "#/stop/" + qm[1]); } catch (e) { location.hash = "#/stop/" + qm[1]; } }
    route();
  });
  // eerste tik ontgrendelt geluid op iOS
  document.addEventListener("pointerdown", function un() { audio(); document.removeEventListener("pointerdown", un); });
})();
