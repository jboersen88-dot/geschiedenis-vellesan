#!/usr/bin/env node
// Toegankelijkheidstest in een echte browser met axe-core (Deque, open source, MPL-2.0).
// Vult tools/a11ycheck.py aan: die kijkt naar de HTML zelf, deze test kijkt naar de pagina
// zoals de leerling hem ziet, nadat JavaScript alles heeft opgebouwd. Hij meet onder meer
// kleurcontrast, namen van knoppen en afbeeldingen, en knoppen in knoppen.
//
// Gebruik (vanuit de root van de repo):
//   npm install --no-save axe-core@4 playwright   (eenmalig; niet nodig als ze er al zijn)
//   node tools/axecheck.js
// Test elke pagina op 375 en 820 px, in licht en donker. Exit-code 1 bij fouten.
// Ook pagina's met een consolefout of horizontaal scrollen tellen als fout.
// Dit is een hulpmiddel voor de controle, geen onderdeel van de site: de site laadt niets hiervan.

const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.dirname(__dirname);
const PAGINAS = [
  "index.html",
  "geschiedenis.html",
  "boekje-1.html",
  "boekje-2/app.html",
  "economie/index.html",
  "economie/jaar.html?j=jaar-3&n=mavo&deel=informatie",
  "economie/h.html?p=jaar-2/mavo/hoofdstuk-2",
  "economie/h.html?p=jaar-2/mavo/hoofdstuk-2&par=2.1",
  "economie/j2h2/oefen.html",
  "economie/j4h6/abc.html",
  "economie/h.html?p=jaar-4/mavo/se-2",
  "snowboard/nieuw/klas.html",
];
// Bewust overgeslagen, met reden:
// .rnav: de menubalk staat boven een foto; axe kan contrast op een foto niet meten en meldt dan onterecht 1:1.
// [aria-label$="volgt later"]: kaarten van boekjes die nog niet bestaan, bewust vaag.
const OVERSLAAN = [".rnav", '[aria-label$="volgt later"]'];
const REGELS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

function axePad() {
  const kandidaten = [path.join(ROOT, "node_modules/axe-core/axe.min.js")];
  try { kandidaten.unshift(require.resolve("axe-core/axe.min.js")); } catch (e) {}
  for (const k of kandidaten) if (fs.existsSync(k)) return k;
  console.error("axe-core ontbreekt. Doe eerst: npm install --no-save axe-core@4 playwright");
  process.exit(2);
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".ico": "image/x-icon" };

function server() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(ROOT, path.normalize(p));
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => ok(s));
  });
}

(async () => {
  const axe = fs.readFileSync(axePad(), "utf8");
  const srv = await server();
  const basis = "http://127.0.0.1:" + srv.address().port + "/";
  const browser = await chromium.launch();
  let fouten = 0;
  for (const schema of ["light", "dark"]) {
    for (const breedte of [375, 820]) {
      const ctx = await browser.newContext({ viewport: { width: breedte, height: 900 }, colorScheme: schema });
      // Externe bronnen (YouTube, Drive, lettertypes) doen niet mee: de test gaat over de site zelf.
      await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
      for (const p of PAGINAS) {
        const pg = await ctx.newPage();
        const js = [];
        pg.on("pageerror", (e) => js.push(e.message));
        await pg.goto(basis + p, { waitUntil: "load", timeout: 30000 }).catch((e) => js.push("laden: " + e.message.split("\n")[0]));
        await pg.waitForTimeout(600);
        // Wacht tot de binnenkomst-animaties klaar zijn (bijvoorbeeld .rv op geschiedenis.html). Anders meet axe
        // een kleur halverwege een fade en geeft hij soms een vals contrast-alarm op een trage GitHub-runner.
        await pg.evaluate(() => Promise.race([
          Promise.all(document.getAnimations().filter((a) => { const t = a.effect && a.effect.getTiming(); return t && t.iterations !== Infinity; }).map((a) => a.finished.catch(() => 0))),
          new Promise((klaar) => setTimeout(klaar, 4000)),
        ])).catch(() => 0);
        await pg.addScriptTag({ content: axe });
        const res = await pg.evaluate(async ([uit, regels]) => {
          const r = await window.axe.run({ exclude: uit.map((s) => [s]) }, { runOnly: regels });
          return r.violations.map((v) => ({ id: v.id, n: v.nodes.length, voorbeeld: v.nodes[0].target.join(" "), uitleg: (v.nodes[0].failureSummary || "").split("\n")[1] || v.help }));
        }, [OVERSLAAN, REGELS]);
        const scroll = await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        const naam = `${schema} ${breedte}px ${p}`;
        if (!res.length && !js.length && !scroll) { console.log("ok   " + naam); }
        else {
          fouten += res.length + js.length + (scroll ? 1 : 0);
          console.log("FOUT " + naam);
          for (const v of res) console.log(`     ${v.id} (${v.n}x), bv. ${v.voorbeeld}: ${v.uitleg.trim()}`);
          for (const e of js) console.log("     consolefout: " + e);
          if (scroll) console.log("     pagina scrolt horizontaal");
        }
        await pg.close();
      }
      await ctx.close();
    }
  }
  await browser.close();
  srv.close();
  console.log(fouten ? `\n${fouten} fouten gevonden.` : "\nGeen fouten.");
  process.exit(fouten ? 1 : 0);
})();
