/* Eén onderdeel tegelijk, met een vaste weg terug naar het Oefenlab (12 dec 2026).
   De SE-pagina (economie.js, seKies) bewaart bij elke klik in het Oefenlab de route in sessionStorage onder "eco-onderdeel-v1":
     {se:[link naar het Oefenlab, naam van het SE], r:[{t:naam van het onderdeel, k:[[tekst, link], ...]}, ...]}
   Een knop van een onderdeel krijgt ?od=<onderdeel>.<knop> in de link; een andere tegel uit het Oefenlab krijgt ?vse=1.
   Dit script staat op h.html, <map>/oefen.html en <map>/toets.html en doet dan:
     od:  een vaste balk bovenaan (terug naar het Oefenlab, de stappen van dit onderdeel), alleen dit onderdeel in beeld,
          en onderaan "Volgende onderdeel". Bij Oefenen en Toets komt er een vinkje bij het onderdeel (localStorage "eco-onderdeel-gedaan-v1").
     vse: alleen de balk met "Terug naar het Oefenlab".
   Zonder route in sessionStorage (bijvoorbeeld een gedeelde link) blijft de pagina zoals hij was. */
(function(){"use strict";
var q=new URLSearchParams(location.search),od=q.get("od"),vse=q.get("vse"),C=null;
if(!od&&!vse)return;
try{C=JSON.parse(sessionStorage.getItem("eco-onderdeel-v1"));}catch(e){}
if(!C||!C.se)return;
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
/* links in de route zijn gemaakt vanaf economie/; deze pagina staat daar of een map dieper */
var diep=/\/economie\/[^\/]+\/[^\/]+$/.test(location.pathname),pre=diep?"../":"";
var abs=function(u){return /^(https?:|\/|#)/.test(u)?u:pre+u;};
var met=function(u,par){var i=u.indexOf("#"),h=i<0?"":u.slice(i),b=i<0?u:u.slice(0,i);return b+(b.indexOf("?")<0?"?":"&")+par+h;};
var oi=-1,ki=-1;if(od){var p=od.split(".");oi=+p[0];ki=+p[1];if(!C.r||!C.r[oi])od=null;}
if(!od&&!vse)return;
var css='.odbar{position:sticky;top:0;z-index:60;background:#1f5f4e;color:#f6f0e6;font:500 15px/1.35 Inter,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.14)}'
 +'.odbar *{box-sizing:border-box}.odbar a{color:inherit;text-decoration:none}'
 +'.odin{max-width:1180px;margin:0 auto;padding:8px clamp(14px,4vw,34px);display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px}'
 +'.odterug{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px 0 10px;border-radius:99px;background:rgba(255,255,255,.12);font-weight:600;white-space:nowrap}'
 +'.odterug:hover{background:rgba(255,255,255,.2)}.odterug b{font-size:20px;line-height:1;margin-top:-2px}'
 +'.odwaar{flex:1 1 160px;min-width:0}.odwaar small{display:block;color:#cfe2db;font-size:12.5px}.odwaar strong{display:block;font:700 18px/1.15 Fraunces,Georgia,serif;overflow-wrap:anywhere}'
 +'.odstap{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(0,0,0,.18);flex:1 1 100%}'
 +'.odstap a{flex:1 1 0;min-width:0;min-height:40px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:10px;font-weight:600;font-size:14px;text-align:center;padding:4px 6px}'
 +'.odstap a i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.18);font-size:11.5px}'
 +'.odstap a[aria-current]{background:#f6f0e6;color:#17302a}.odstap a[aria-current] i{background:#ff8d90;color:#17302a}'
 +'.odbar a:focus-visible{outline:3px solid #ff8d90;outline-offset:2px}'
 +'@media(min-width:760px){.odstap{flex:0 1 auto}.odstap a{flex:0 0 auto;padding:4px 16px}}'
 +'.odeind{max-width:1180px;margin:28px auto 40px;padding:22px clamp(16px,4vw,34px);display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;border-radius:22px;background:#1f5f4e;color:#f6f0e6;font:500 16px/1.4 Inter,system-ui,sans-serif}'
 +'.odeind p{margin:0;flex:1 1 220px}.odeind b{font:700 20px/1.2 Fraunces,Georgia,serif;display:block}'
 +'.odeind a{display:inline-flex;align-items:center;min-height:48px;padding:0 20px;border-radius:99px;font-weight:700;text-decoration:none}'
 +'.odeind .v{background:#ff8d90;color:#17302a}.odeind .t{border:2px solid rgba(255,255,255,.5);color:#f6f0e6}'
 +'@media(max-width:600px){.odeind{margin:20px 10px 28px}.odeind a{flex:1 1 100%;justify-content:center}}'
 /* alleen dit onderdeel: de eigen kop en menu's van de pagina gaan weg */
 +'html.odf .onav,html.odf .otop,html.odf .otabs,html.odf #labNav,html.odf #rModes,html.odf .ofoot,html.odf .ttop,html.odf .rnav,html.odf .rfoot{display:none!important}'
 +'html.odf .thero{margin-top:14px}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var bar=document.createElement("div");bar.className="odbar";bar.setAttribute("role","navigation");bar.setAttribute("aria-label","Terug naar het Oefenlab");
var terug='<a class="odterug" href="'+esc(abs(C.se[0]))+'"><b aria-hidden="true">‹</b> Oefenlab<span class="odse"> '+esc(C.se[1])+'</span></a>';
if(od){var o=C.r[oi],n=C.r.length;
  document.documentElement.classList.add("odf");
  bar.innerHTML='<div class="odin">'+terug+'<div class="odwaar"><small>Onderdeel '+(oi+1)+' van '+n+'</small><strong>'+esc(o.t)+'</strong></div>'
   +'<nav class="odstap" aria-label="Stappen van dit onderdeel">'+o.k.map(function(k,j){return '<a href="'+esc(abs(met(k[1],"od="+oi+"."+j)))+'"'+(j===ki?' aria-current="page"':'')+'><i aria-hidden="true">'+(j+1)+'</i>'+esc(k[0])+'</a>';}).join("")+'</nav></div>';
  /* vinkje: wie oefent of de toets opent, heeft dit onderdeel gedaan */
  if(ki>0){try{var G=JSON.parse(localStorage.getItem("eco-onderdeel-gedaan-v1"))||{},sk=C.se[0].split("#")[0];G[sk]=G[sk]||{};G[sk][o.t]=1;localStorage.setItem("eco-onderdeel-gedaan-v1",JSON.stringify(G));}catch(e){}}
  var vol=C.r[oi+1],eind=document.createElement("div");eind.className="odeind";
  eind.innerHTML=vol?'<p><b>Klaar met '+esc(o.t.toLowerCase())+'?</b>Ga door met het volgende onderdeel.</p><a class="v" href="'+esc(abs(met(vol.k[0][1],"od="+(oi+1)+".0")))+'">Volgende: '+esc(vol.t)+' →</a><a class="t" href="'+esc(abs(C.se[0]))+'">Terug naar het Oefenlab</a>'
    :'<p><b>Dit was het laatste onderdeel.</b>Maak nu de oefentoets over alles, of kies zelf in het Oefenlab.</p><a class="v" href="'+esc(abs(C.se[0]))+'">Terug naar het Oefenlab</a>';
  /* terug naar het Oefenlab: de SE-pagina scrollt dan naar dit onderdeel */
  document.addEventListener("click",function(e){if(e.target.closest(".odterug,.odeind .t,.odeind a:only-of-type")){try{sessionStorage.setItem("eco-onderdeel-terug",(C.h||0)+"."+oi);}catch(x){}}},true);
  var zet=function(){document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(eind);};
  /* toets.html en h.html bouwen de pagina met script opnieuw op: daarna nog eens neerzetten */
  if(document.body)zet();else document.addEventListener("DOMContentLoaded",zet);
  new MutationObserver(function(){if(!bar.isConnected||!eind.isConnected)zet();}).observe(document.body||document.documentElement,{childList:true});
}else{
  bar.innerHTML='<div class="odin"><a class="odterug" href="'+esc(abs(C.se[0]))+'"><b aria-hidden="true">‹</b> Terug naar het Oefenlab van '+esc(C.se[1])+'</a></div>';
  var zet2=function(){if(!bar.isConnected)document.body.insertBefore(bar,document.body.firstChild);};
  if(document.body)zet2();else document.addEventListener("DOMContentLoaded",zet2);
  new MutationObserver(zet2).observe(document.body||document.documentElement,{childList:true});
}
})();
