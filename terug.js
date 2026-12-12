/* Kleine hulp voor de hele site (12 dec 2026). Geen eigen opslag behalve "gv-laatst-v1".
   1. Laatst: <script src="terug.js" data-laatst data-t="Boekje 1" data-s="Geschiedenis"></script> onthoudt deze pagina voor
      "Verder waar je was" op de homepage (alleen op dit apparaat). Zonder data-t komt de titel uit document.title.
   2. Terug: elk element met data-terug krijgt als link de pagina van de lessite waar de leerling vandaan kwam
      (document.referrer, alleen van deze site), anders blijft de eigen href staan. data-terug-tx="..." zet dan ook de tekst.
      In de racer komt de knop in het start- en keuzescherm (data-terug-in="#s-start,#s-kies"). */
(function(){"use strict";
var me=document.currentScript,root=me?me.src.replace(/[^\/]*(\?.*)?$/,""):"";
var rel=function(u){return root&&u.indexOf(root)===0?u.slice(root.length):null;};
if(me&&me.hasAttribute("data-laatst")){try{var d=document.title.split(" · "),t=me.getAttribute("data-t")||d.reduce(function(a,b){return b.length>a.length?b:a;},""),
    u=rel(location.href.split("#")[0]);
  if(u)localStorage.setItem("gv-laatst-v1",JSON.stringify({u:u,t:t,s:me.getAttribute("data-s")||"Geschiedenis",d:Date.now()}));}catch(e){}}
var ref=null;try{if(document.referrer&&rel(document.referrer)!==null&&document.referrer.split("#")[0]!==location.href.split("#")[0])ref=document.referrer;}catch(e){}
var zet=function(a){if(ref){a.href=ref;var tx=a.getAttribute("data-terug-tx");if(tx)a.textContent=tx;}};
var alle=function(){document.querySelectorAll("a[data-terug]").forEach(zet);};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",alle);else alle();
/* racer: een knop "Terug naar de les" in de schermen die het spel zelf opbouwt */
var sel=me&&me.getAttribute("data-terug-in");
if(sel){var maak=function(s){if(s.querySelector(".gv-terug")||!s.firstElementChild)return;var a=document.createElement("a");a.className="gv-terug";a.href=me.getAttribute("data-terug-href")||"index.html";a.textContent="← Terug naar de les";if(ref)a.href=ref;var k=s.firstElementChild;k.insertBefore(a,k.firstChild);};
  var st=document.createElement("style");st.textContent=".gv-terug{display:inline-flex;align-self:flex-start;align-items:center;min-height:40px;margin:0 0 8px;padding:0 14px;border-radius:99px;background:#1f5f4e;color:#f6f0e6;font:600 14px/1 Inter,system-ui,sans-serif;text-decoration:none}.gv-terug:focus-visible{outline:3px solid #ff8d90;outline-offset:2px}";document.head.appendChild(st);
  var init=function(){document.querySelectorAll(sel).forEach(function(s){maak(s);new MutationObserver(function(){maak(s);}).observe(s,{childList:true});});};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();}
})();
