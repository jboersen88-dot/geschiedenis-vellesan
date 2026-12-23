#!/usr/bin/env node
/*
 * Maakt qr/lab.html en qr/lab.pdf: de kaarten met aanwijzingen voor het lab (stop s16), uit data/stops.js.
 * Gebruik:  node tools/maak-labkaarten.js     (playwright op NODE_PATH; zonder playwright krijg je alleen de HTML)
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "stops.js"), "utf8"), sandbox);
const lab = sandbox.window.RONDLEIDING.stops.flatMap(s => s.opdrachten || []).find(o => o.type === "lab");
const NAAM = { soda: "soda", zuur: "citroenzuur", kleur: "kleurstof", geur: "geurtje", water: "water" };
const goed = lab.kaarten.filter(k => k[2]), nep = lab.kaarten.filter(k => !k[2]);
const kaarten = goed.flatMap((k, i) => [nep[i], k]).filter(Boolean);   // om en om
const vellen = []; for (let i = 0; i < kaarten.length; i += 4) vellen.push(kaarten.slice(i, i + 4));
// plaatje bij de eerste stof uit de zin (dezelfde als in de app) en bij de afzender
const STOF = [[/water/i, "💧"], [/zout/i, "🧂"], [/citroenzuur/i, "🍋"], [/kleurstof/i, "🎨"], [/geurtje/i, "🌸"], [/olie/i, "🫒"], [/soda/i, "🥄"]];
const WIE = { "Professor Bruis": "👩‍🔬", "Professor Bluf": "🤥", "Een onbekende": "🕵️", "Dat zei iemand op de gang": "🗣️", "Gezien op internet": "📱" };
const beeld = zin => STOF.map(([re, i]) => [zin.search(re), i]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).slice(0, 1).map(x => x[1]).join("");
const kaart = ([zin, van]) => `<section><i>${beeld(zin)}</i><p>Missie Vellesan · Het lab</p><h2>${zin}</h2><div><span>${WIE[van] || "✉️"}</span> Geschreven door: <b>${van}</b></div></section>`;
const html = `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Kaarten voor het lab</title>
<style>
@page{size:A4 portrait;margin:0}
*{box-sizing:border-box}body{margin:0;font-family:Inter,Helvetica,Arial,sans-serif;color:#0b1230}
.vel,.uitleg{width:210mm;height:292mm;page-break-after:always}
section{height:73mm;overflow:hidden;padding:9mm 16mm;border-bottom:.3mm dashed #999;display:flex;flex-direction:column;justify-content:space-between}
section p{margin:0;font-size:5mm;font-weight:700;color:#a34a00}
section h2{margin:0;font-size:10.5mm;line-height:1.15}
.vel,section{break-inside:avoid}section{display:grid;grid-template-columns:1fr 50mm;grid-template-rows:auto 1fr auto;column-gap:8mm;align-items:center}section p,section h2,section div{grid-column:1}section i{grid-column:2;grid-row:1/4;font:normal 38mm/1.1 "Noto Color Emoji",sans-serif;text-align:center}
section div{font-size:6mm}section span{font:normal 10mm/1 "Noto Color Emoji",sans-serif;vertical-align:middle;margin-right:2mm}
.uitleg{padding:14mm 18mm;font-size:4.4mm;line-height:1.5;page-break-after:auto}.uitleg h1{font-size:10mm;margin:0 0 6mm}
td,th{padding:1.2mm 6mm 2mm 0;text-align:left;border-bottom:.3mm solid #ccc}
</style></head><body>
${vellen.map(v => `<div class="vel">${v.map(kaart).join("")}</div>`).join("\n")}
<div class="uitleg"><h1>Het lab: zo hang je het op</h1>
<ol><li>Print de ${vellen.length} vellen en knip op de stippellijn.</li><li>Hang de ${kaarten.length} kaarten verspreid bij het lab, B06. Niet op volgorde, wel op ooghoogte van een kind.</li><li>Hang de QR-poster van het lab ernaast.</li></ol>
<p>Het kind zoekt de aanwijzingen en zet vijf stoffen in de goede volgorde in de kolf. Daarna schudt het de telefoon. Alleen de kaarten van Professor Bruis kloppen. De andere kaarten zijn nep: wie die gelooft, krijgt een vieze prut. Na twee mislukte pogingen kan het kind in de app om een tip vragen.</p>
<p><b>Goede volgorde:</b> ${lab.recept.map(r => NAAM[r]).join(", ")}.</p>
<table><thead><tr><th>Kaart</th><th>Afzender</th><th>Klopt</th></tr></thead><tbody>${lab.kaarten.map(k => `<tr><td>${k[0]}</td><td>${k[1]}</td><td>${k[2] ? "ja" : "nee"}</td></tr>`).join("")}</tbody></table></div>
</body></html>`;
const uit = path.join(root, "qr", "lab.html");
fs.writeFileSync(uit, html);
let pw; try { pw = require("playwright"); } catch (e) { console.log("Alleen HTML gemaakt (geen playwright)."); process.exit(0); }
(async () => {
  const b = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const p = await b.newPage(); await p.goto("file://" + uit, { waitUntil: "load" });
  await p.pdf({ path: uit.replace(".html", ".pdf"), preferCSSPageSize: true, printBackground: true });
  await b.close(); console.log("Klaar: qr/lab.pdf");
})();
