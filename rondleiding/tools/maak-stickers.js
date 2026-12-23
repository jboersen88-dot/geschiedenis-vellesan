#!/usr/bin/env node
/*
 * Maakt qr/kluisjes.html en qr/kluisjes.pdf: de kaarten voor de kluisjesjacht (stop 3), uit data/stops.js.
 * Gebruik:  node tools/maak-stickers.js     (playwright op NODE_PATH; zonder playwright krijg je alleen de HTML)
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "stops.js"), "utf8"), sandbox);
const D = sandbox.window.RONDLEIDING;
const jacht = D.stops.flatMap(s => s.opdrachten || []).find(o => o.type === "kluisjacht");
const cijfers = jacht.kaarten.map(s => s[2]);
if (new Set(cijfers).size !== cijfers.length) throw new Error("Twee kaarten hebben hetzelfde cijfer.");

const alle = jacht.kaarten.map(k => [k[0], k[2], k[3], "ja"]).concat((jacht.instinkers || []).map(k => [...k, "nee"]));
// om en om, zodat een vel niet alleen goede kaarten heeft
const n = jacht.kaarten.length, kaarten = jacht.kaarten.flatMap((_, i) => [alle[i], alle[n + (i + 3) % n]]).filter(Boolean);
const vellen = []; for (let i = 0; i < kaarten.length; i += 4) vellen.push(kaarten.slice(i, i + 4));
const sticker = ([id, cijfer, zin]) => `<section><img src="../${D.itemBeelden}${id}.webp" alt=""><div><p>Missie Vellesan</p><b>${cijfer}</b><h2>${zin}</h2></div><small>AI-illustratie</small></section>`;
const vel = x => `<div class="vel">${x.map(sticker).join("")}</div>`;
const html = `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Kaarten kluisjesjacht</title>
<style>
@page{size:A4 portrait;margin:0}
*{box-sizing:border-box}body{margin:0;font-family:Inter,Helvetica,Arial,sans-serif;color:#0b1230;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.vel,.uitleg{width:210mm;height:296mm;page-break-after:always}
.uitleg{padding:14mm 18mm;font-size:4.4mm;line-height:1.5;page-break-after:auto}.uitleg h1{font-size:10mm;margin:0 0 6mm}
td,th{padding:1.2mm 8mm 2mm 0;text-align:left;border-bottom:.3mm solid #ccc}
section{position:relative;height:74mm;display:flex;align-items:center;gap:12mm;padding:7mm 14mm;border-bottom:.3mm dashed #999}
section img{width:60mm;height:60mm;border-radius:6mm}
section p{margin:0;font-size:5mm;font-weight:700;color:#a34a00}
section b{display:block;font-size:34mm;line-height:.95}
section h2{margin:0;font-size:8mm}
section small{position:absolute;right:8mm;bottom:4mm;font-size:3mm;color:#555}
</style></head><body>
${vellen.map(vel).join("\n")}
<div class="uitleg"><h1>Kluisjesjacht: zo hang je hem op</h1>
<ol><li>Print de ${vellen.length} vellen en knip op de stippellijn.</li><li>Plak de ${kaarten.length} kaarten verspreid op de oranje kluisjes. Niet op volgorde, wel op ooghoogte van een kind.</li><li>Hang de QR-poster van de kluisjes ernaast.</li></ol>
<p>De app geeft elk kind ${jacht.aantal} vragen in een eigen volgorde. Het kind zoekt de kaarten met hetzelfde plaatje, leest het antwoord en opent het slot. De helft van de kaarten is een instinker: wel hetzelfde plaatje, maar een andere zin. Er is ${Math.round(jacht.tijd / 60)} minuten tijd. Hangt er een kaart niet meer? Na vier keer proberen geeft de app de code.</p>
<table><thead><tr><th>Kaart</th><th>Cijfer</th><th>Antwoord op een vraag?</th></tr></thead><tbody>${alle.map(s => `<tr><td>${s[2]}</td><td>${s[1]}</td><td>${s[3]}</td></tr>`).join("")}</tbody></table></div>
</body></html>`;
const uit = path.join(root, "qr", "kluisjes.html");
fs.writeFileSync(uit, html);
let pw; try { pw = require("playwright"); } catch (e) { console.log("Alleen HTML gemaakt (geen playwright)."); process.exit(0); }
(async () => {
  const b = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const p = await b.newPage(); await p.goto("file://" + uit, { waitUntil: "load" });
  await p.pdf({ path: uit.replace(".html", ".pdf"), preferCSSPageSize: true, printBackground: true });
  await b.close(); console.log("Klaar: qr/kluisjes.pdf");
})();
