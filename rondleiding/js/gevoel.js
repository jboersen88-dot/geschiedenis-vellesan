/* Het gevoel van een spel: aftellen, reeksen, punten, schudden en je eigen record.
   Elk spel krijgt dit via `api` (zie GAMES.md). Zonder beweging blijft alles leesbaar. */
(function () {
  "use strict";
  var KEY = "vellesan-missie-records";      // eigen sleutel, de voortgang blijft onaangeroerd
  function lees() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }

  function maak(c) {                        // c: el, sfx, reduced, host, naam
    var el = c.el, klok = [], weg = false;
    function later(f, ms) { klok.push(setTimeout(function () { if (!weg) f(); }, ms)); }
    function speel(n, frames, opt) { if (!c.reduced && n && n.animate) try { return n.animate(frames, opt); } catch (e) {} return null; }
    var g = {
      /* 3, 2, 1, start: over het speelveld heen, daarna begint het spel */
      aftel: function (klaar, veld) {
        var v = veld || c.host, n = 3, laag = el("div", { class: "gv-aftel", role: "status" }), t = el("strong");
        if (getComputedStyle(v).position === "static") v.style.position = "relative";
        laag.appendChild(t); v.appendChild(laag);
        (function stap() {
          t.textContent = n ? String(n) : "Start!";
          c.sfx(n ? "note:0" : "note:12");
          speel(t, [{ transform: "scale(1.7)", opacity: 0 }, { transform: "scale(1)", opacity: 1, offset: 0.3 }, { transform: "scale(.96)", opacity: 1 }], { duration: 560, easing: "cubic-bezier(.16,1,.3,1)" });
          if (n--) later(stap, 620); else later(function () { laag.remove(); klaar(); }, 380);
        })();
      },
      /* reeks goede antwoorden: het geluid klinkt steeds een stapje hoger */
      reeks: function () {
        var n = 0, best = 0, toon = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
        return {
          goed: function (bij) { n++; best = Math.max(best, n); c.sfx("note:" + toon[Math.min(n, toon.length) - 1]); if (n >= 3 && bij) g.plus(bij, n + " op rij!", "reeks"); return n; },
          fout: function (bij) { n = 0; c.sfx("bad"); if (bij) g.schud(bij); },
          get nu() { return n; }, get best() { return best; }
        };
      },
      /* een tekstje dat bij het doel omhoog zweeft, zoals +10 */
      plus: function (bij, tekst, soort) {
        if (!bij || !bij.getBoundingClientRect) return;
        var r = bij.getBoundingClientRect(), p = el("div", { class: "gv-plus" + (soort ? " " + soort : ""), "aria-hidden": "true", text: tekst });
        p.style.left = Math.max(50, Math.min(innerWidth - 50, r.left + r.width / 2)) + "px"; p.style.top = Math.max(40, r.top + Math.min(r.height / 2, 60)) + "px";
        document.body.appendChild(p);
        var a = speel(p, [{ transform: "translate(-50%,0) scale(.6)", opacity: 0 }, { transform: "translate(-50%,-24px) scale(1.12)", opacity: 1, offset: 0.25 }, { transform: "translate(-50%,-34px) scale(1)", opacity: 1, offset: 0.7 }, { transform: "translate(-50%,-64px) scale(1)", opacity: 0 }], { duration: 900, easing: "ease-out" });
        if (a) a.onfinish = function () { p.remove(); }; else setTimeout(function () { p.remove(); }, 800);
      },
      schud: function (n, kracht) {
        var k = kracht || 8;
        speel(n || c.host, [0, -1, 1, -0.6, 0.5, -0.2, 0].map(function (f) { return { transform: "translateX(" + f * k + "px)" }; }), { duration: 340, easing: "ease-out" });
      },
      plof: function (n) { speel(n, [{ transform: "scale(1)" }, { transform: "scale(1.14,.9)" }, { transform: "scale(.95,1.07)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" }); },
      /* true als dit een nieuw record is; de eerste keer telt niet als record */
      record: function (score) {
        var r = lees(), oud = r[c.naam], uit = { best: Math.max(score, oud || 0), nieuw: oud != null && score > oud, eerste: oud == null };
        if (oud == null || score > oud) { r[c.naam] = score; try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} }
        return uit;
      },
      stopAlles: function () { weg = true; klok.forEach(clearTimeout); }
    };
    return g;
  }
  window.Gevoel = { maak: maak };
})();
