var FORM={
netto:"brutoloon − inhoudingen",
belastbaar:"inkomen + plusposten − aftrekposten",
jaarloon:"(12 × maandloon) + vakantiegeld",
ewf:"(0,35 : 100) × WOZ-waarde",
hyp:"(rentepercentage : 100) × hypotheekschuld",
bijt:"(percentage : 100) × cataloguswaarde",
box1:"belasting schijf 1 + belasting schijf 2 + belasting schijf 3",
box3:"(36 : 100) × fictief rendement",
verschuldigd:"belasting box 1 + belasting box 3 − heffingskortingen",
terug:"ingehouden loonheffing − verschuldigde inkomstenbelasting",
bij:"verschuldigde inkomstenbelasting − ingehouden loonheffing",
nivel:"(nieuw − oud) : oud × 100",
verschil:"(hoog − laag) : laag × 100"
};
var MODES=[["netto","Nettoloon"],["belastbaar","Belastbaar inkomen"],["box1","Box 1: schijventarief"],["box3","Box 3: belasting over je vermogen"],["verschuldigd","Te betalen belasting"],["terug","Geld terug of bijbetalen"],["nivel","Nivelleren"]];

/* Cijfers van belastingjaar 2025, zoals in de werkbladen van de docent. */
var G1=38400,G2=76800,T1=35.8,T2=37.5,T3=49.5,VRIJ=57000,FR=1.4,B3=36;
var HK=[["Algemene heffingskorting",3068],["Arbeidskorting",5599],["Inkomensafhankelijke combinatiekorting",2986],["Ouderenkorting",2035],["Alleenstaande-ouderenkorting",531]];
var HKC=[[0,1],[0,1,2],[0,1,3,4]];
var NM=["Amira","Bas","Esmee","Fenna","Iris","Jelle","Lieke","Luuk","Nina","Roos","Stijn","Yara"];
var RENTE=[1.8,2.3,2.5,2.8,3.1,3.2,3.5,4],GIFT=[150,250,350,400,600,900],OVK=[850,1150,1400,1650],BOX3=[0,0,96,145,230,378,512,640,875,1120];
/* Getallen uit de voorbeelden van de les: die komen niet terug als oefensom. */
var NIET1=[25000,26000,30000,34000,40000,44800,45600,50000,50600,70000,71200,78000,82000,92600,100000];
var NIET3=[60000,64500,65000,70000,75000,76000,77000,82000,85000,88000,100000];
var NIETB=[23154,21059,15173,18504,17786,17195,9840,7420],NIETV=[15628,6633,5028,8890,8760,8507,4460,16858,10299,10978],NIETD=[239,300,1622,203,564,470,507,1181];
var NIETL=[3350,3450,3500,3850,3950,4150],NIETH=["2.3/280000","3.2/210000","2.3/240000","2.8/310000","3.1/320000"],NIETA=["13/38000","22/52000","16/41000","16/52000","14/37500"];

function e0(x){return "€"+num(x);}
function pv(p,x){return Math.round(p*100)*x/10000;}
function pf(p,x){return "("+num(p)+" : 100) × "+num(x);}
function som(a){var t=0,i;for(i=0;i<a.length;i++)t+=a[i];return t;}
function plus(a){return a.map(function(x){return num(x);}).join(" + ");}
function nietIn(lijst,f){var x;do{x=f();}while(lijst.indexOf(x)>-1);return x;}
var nf3=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:3});
function klein(t){return '<p class="muted" style="font-size:13px;margin:10px 0 0">'+t+'</p>';}

/* Box 1: de emmer. Per schijf naar beneden afronden op hele euro's. */
function schijven(i){
var s=[Math.min(i,G1),Math.max(0,Math.min(i,G2)-G1),Math.max(0,i-G2)],t=[T1,T2,T3],x=[],b=[],a=0,k,n;
for(k=0;k<3;k++){n=Math.round(t[k]*10)*s[k];x.push(n/1000);b.push((n-n%1000)/1000);a+=b[k];}
return{s:s,t:t,x:x,b:b,a:a};
}
/* Box 3: belastbaar vermogen, fictief rendement en belasting. */
function vermogen(v){var bv=Math.max(0,v-VRIJ),fr=pv(FR,bv);return{bv:bv,fr:fr,a:Math.round(B3*fr)/100};}
function recht(nm,c){var n=c.map(function(k){return "de "+HK[k][0].toLowerCase();});return nm+" heeft recht op "+n.slice(0,-1).join(", ")+" en "+n[n.length-1]+".";}
function hktabel(){return klein("Heffingskortingen 2025")+stmt(HK.map(function(x){return [x[0],e0(x[1])];}));}
function hksom(c){return som(c.map(function(k){return HK[k][1];}));}
function hkplus(c){return plus(c.map(function(k){return HK[k][1];}));}
function bel1(){return nietIn(NIETB,function(){return rnd(90,260)*100+rnd(1,99);});}

/* Belastbaar inkomen: alle tussenuitkomsten zijn hele euro's. */
function woz(){return nietIn([300000],function(){return rnd(11,24)*20000;});}
function loon(){return nietIn(NIETL,function(){return rnd(88,184)*25;});}
function hypo(max){var h,p;do{h=rnd(10,max)*10000;p=pick(RENTE);}while(NIETH.indexOf(p+"/"+h)>-1);return[h,p];}
function auto(){var c,p;do{c=rnd(52,110)*500;p=pick([12,13,14,16,22]);}while(NIETA.indexOf(p+"/"+c)>-1);return[c,p];}
function biSom(o){
var rows=[],c=["Belastbaar inkomen = inkomen + plusposten − aftrekposten"],ink=[],pl=[],af=[],noot="",J,x,I,P,A;
if(o.ml){J=12*o.ml;ink.push(J);rows.push(["Brutoloon per maand",e0(o.ml)]);c.push("Jaarloon: 12 × "+num(o.ml)+" = "+e0(J));
if(o.vak){x=pv(8,J);ink.push(x);rows.push(["Vakantiegeld","8% van het jaarloon"]);c.push("Vakantiegeld: "+pf(8,J)+" = "+e0(x));}
if(o.m13){ink.push(o.ml);rows.push(["13e maand","1 extra maandloon"]);c.push("13e maand: "+e0(o.ml));noot=klein("Het vakantiegeld reken je over het jaarloon, zonder de 13e maand.");}
c.push("Inkomen: "+plus(ink)+" = "+e0(som(ink)));}
else{ink.push(o.jl);rows.push(["Loon in een jaar",e0(o.jl)]);c.push("Inkomen: "+e0(o.jl));}
if(o.woz){x=pv(0.35,o.woz);pl.push(x);rows.push(["WOZ-waarde van het huis",e0(o.woz)]);rows.push(["Eigenwoningforfait","0,35% van de WOZ-waarde"]);c.push("Eigenwoningforfait: "+pf(0.35,o.woz)+" = "+e0(x));}
if(o.hs){rows.push(["Hypotheekschuld",e0(o.hs)]);rows.push(["Hypotheekrente",num(o.rp)+"% per jaar"]);}
else if(o.hy)rows.push(["Hypotheekrente per jaar",e0(o.hy)]);
if(o.cat){x=pv(o.bp,o.cat);pl.push(x);rows.push(["Cataloguswaarde auto van de zaak",e0(o.cat)]);rows.push(["Bijtelling",o.bp+"% van de cataloguswaarde"]);c.push("Bijtelling: "+pf(o.bp,o.cat)+" = "+e0(x));}
if(pl.length>1)c.push("Plusposten: "+plus(pl)+" = "+e0(som(pl)));
if(!pl.length)c.push("Plusposten: geen, dus €0");
if(o.hs){x=pv(o.rp,o.hs);af.push(x);c.push("Hypotheekrente: "+pf(o.rp,o.hs)+" = "+e0(x));}
else if(o.hy)af.push(o.hy);
if(o.gi){af.push(o.gi);rows.push(["Giften aan goede doelen per jaar",e0(o.gi)]);}
if(o.ov){af.push(o.ov);rows.push(["Reiskosten openbaar vervoer per jaar",e0(o.ov)]);}
if(o.stm){x=12*o.stm;af.push(x);rows.push(["Studiekosten per maand",e0(o.stm)]);c.push("Studiekosten: 12 × "+num(o.stm)+" = "+e0(x));}
if(af.length>1)c.push("Aftrekposten: "+plus(af)+" = "+e0(som(af)));
else if(!o.hs)c.push("Aftrekposten: "+e0(som(af)));
I=som(ink);P=som(pl);A=som(af);
c.push("Belastbaar inkomen: "+num(I)+" + "+num(P)+" − "+num(A)+" = "+e0(I+P-A));
return{f:"belastbaar",h:"Wat is het belastbaar inkomen in box 1? (hele euro's)",body:stmt(rows)+noot,a:I+P-A,d:0,u:"€",calc:c.join("\n")};
}
function biSimpel(){
var huis=Math.random()<0.6,o={jl:rnd(280,560)*100+rnd(1,9)*20,gi:pick([0,350,600,900])};
if(huis){o.woz=woz();o.hy=rnd(30,70)*100+35;}
if(!huis||Math.random()<0.4)o.ov=pick([850,1150,1400]);
return biSom(o);
}
function biSchema(drie){
var w=woz(),h=hypo(Math.min(30,w/10000-2)),o={ml:loon(),vak:1,woz:w,hs:h[0],rp:h[1]},t=rnd(1,3),a;
if(drie){a=auto();o.m13=1;o.cat=a[0];o.bp=a[1];o.stm=pick([40,50,60,75,90,120,150]);}
if(t===1)o.gi=pick(GIFT);
if(t===2)o.ov=pick(OVK);
return biSom(o);
}
function biStap(){
var t=rnd(1,4),m,J,V,w,h,a,x;
if(t===1){m=loon();J=12*m;V=pv(8,J);
return{f:"jaarloon",h:"Wat is het jaarloon met het vakantiegeld erbij? (hele euro's)",body:stmt([["Brutoloon per maand",e0(m)],["Vakantiegeld","8% van het jaarloon"]]),a:J+V,d:0,u:"€",calc:"Jaarloon: 12 × "+num(m)+" = "+e0(J)+"\nVakantiegeld: "+pf(8,J)+" = "+e0(V)+"\nSamen: "+num(J)+" + "+num(V)+" = "+e0(J+V)};}
if(t===2){w=woz();x=pv(0.35,w);
return{f:"ewf",h:"Hoe hoog is het eigenwoningforfait? (hele euro's)",body:stmt([["WOZ-waarde van het huis",e0(w)],["Eigenwoningforfait","0,35% van de WOZ-waarde"]]),a:x,d:0,u:"€",calc:"Eigenwoningforfait = (0,35 : 100) × WOZ-waarde\n"+pf(0.35,w)+" = "+e0(x)+"\nDit bedrag tel je op bij je inkomen."};}
if(t===3){h=hypo(36);x=pv(h[1],h[0]);
return{f:"hyp",h:"Hoeveel hypotheekrente betaal je in een jaar? (hele euro's)",body:stmt([["Hypotheekschuld",e0(h[0])],["Hypotheekrente",num(h[1])+"% per jaar"]]),a:x,d:0,u:"€",calc:"Hypotheekrente = (rentepercentage : 100) × hypotheekschuld\n"+pf(h[1],h[0])+" = "+e0(x)+"\nDit bedrag is een aftrekpost."};}
a=auto();x=pv(a[1],a[0]);
return{f:"bijt",h:"Hoe hoog is de bijtelling? (hele euro's)",body:stmt([["Cataloguswaarde auto van de zaak",e0(a[0])],["Bijtelling",a[1]+"% van de cataloguswaarde"]]),a:x,d:0,u:"€",calc:"Bijtelling = (percentage : 100) × cataloguswaarde\n"+pf(a[1],a[0])+" = "+e0(x)+"\nDit bedrag tel je op bij je inkomen."};
}
/* Nivelleren: het verschil in procenten voor en na belasting. */
function nivVerschil(){
var lb=pick([2400,2500,3000,3200]),pb=pick([50,60,75,80,100]),d=pick([5,10,15,20]),niv=Math.random()<0.65,pn=niv?pb-d:pb+d,hb=lb*(100+pb)/100,ln=lb*4/5,hn=ln*(100+pn)/100,net=Math.random()<0.6;
return{f:"verschil",h:"Hoeveel procent is het hoge inkomen "+(net?"netto":"bruto")+" hoger dan het lage inkomen? (1 decimaal)",body:stmt([["","Bruto","Netto"],["Laag inkomen",e0(lb),e0(ln)],["Hoog inkomen",e0(hb),e0(hn)]]),a:net?pn:pb,d:1,u:"%",calc:"(hoog − laag) : laag × 100\nBruto: ("+num(hb)+" − "+num(lb)+") : "+num(lb)+" × 100 = "+pc(pb)+"\nNetto: ("+num(hn)+" − "+num(ln)+") : "+num(ln)+" × 100 = "+pc(pn)+"\nNa belasting is het verschil "+(niv?"kleiner: nivellering.":"groter: denivellering.")};
}

var RGEN={
netto:function(){var b=r(rnd(1700,3400)+rnd(0,99)/100,2),l=r(b*rnd(20,28)/100,2),p=r(b*rnd(6,10)/100,2),a=r(b-l-p,2);
return{f:"netto",h:"Wat is het nettoloon? (2 decimalen)",body:stmt([["Brutoloon",eur(b)],["Loonheffing",eur(l)],["Pensioenpremie",eur(p)]]),a:a,d:2,u:"€",calc:"Nettoloon = brutoloon − inhoudingen\nInhoudingen: "+nf2.format(l)+" + "+nf2.format(p)+" = "+eur(r(l+p,2))+"\n"+nf2.format(b)+" − "+nf2.format(r(l+p,2))+" = "+eur(a)};},
belastbaar:function(){var k=rnd(1,10);return k<=3?biSimpel():k<=5?biStap():biSchema(k>8);},
box1:function(){
var k=rnd(1,3),i=nietIn(NIET1,function(){return k===1?rnd(48,76)*500:k===2?rnd(200,383)*200:rnd(386,560)*200;}),q=schijven(i),s=q.s,c=["Stap 1: verdeel het inkomen over de schijven"],n;
c.push("Schijf 1: "+e0(s[0])+(s[1]?" (vol)":" (alles)"));
if(s[1])c.push("Schijf 2: "+num(s[2]?G2:i)+" − "+num(G1)+" = "+e0(s[1])+(s[2]?" (vol)":""));
c.push(s[2]?"Schijf 3: "+num(i)+" − "+num(G2)+" = "+e0(s[2]):s[1]?"Schijf 3: niets":"Schijf 2 en 3: niets");
c.push("Stap 2: reken de belasting per schijf uit");
for(n=0;n<3;n++)if(s[n])c.push("Schijf "+(n+1)+": "+pf(q.t[n],s[n])+" = "+(q.x[n]===q.b[n]?"":nf3.format(q.x[n])+" → ")+e0(q.b[n]));
c.push("Stap 3: tel op");
c.push(s[1]?plus(q.b.filter(function(x){return x>0;}))+" = "+e0(q.a):"De belasting in box 1 is "+e0(q.a));
return{f:"box1",h:"Hoeveel belasting betaal je in box 1? Rond de belasting per schijf naar beneden af op hele euro's.",body:qp("Je belastbaar inkomen is "+e0(i)+".")+stmt([["Schijf 1: t/m "+e0(G1),num(T1)+"%"],["Schijf 2: "+e0(G1)+" t/m "+e0(G2),num(T2)+"%"],["Schijf 3: boven "+e0(G2),num(T3)+"%"]]),a:q.a,d:0,u:"€",calc:c.join("\n")};},
box3:function(){
var nm=pick(NM),v=nietIn(NIET3,function(){return Math.random()<0.2?rnd(36,114)*500:VRIJ+rnd(2,120)*500;}),q=vermogen(v),sc=0,bl=0,sp=v,c=[],t,body,regels=stmt([["Heffingsvrij vermogen",e0(VRIJ)],["Fictief rendement",num(FR)+"%"],["Belasting in box 3",B3+"%"]]);
if(Math.random()<0.55){t=rnd(1,3);if(t!==1)sc=rnd(2,20)*500;if(t!==2)bl=rnd(4,Math.floor((v+sc)/1250))*500;sp=v+sc-bl;
body=qp("Het vermogen van "+nm+":")+stmt([["Spaargeld",e0(sp)],["Beleggingen",e0(bl)],["Schulden",e0(sc)]])+klein("De cijfers van box 3")+regels;
c.push("Vermogen = spaargeld + beleggingen − schulden");c.push(num(sp)+" + "+num(bl)+" − "+num(sc)+" = "+e0(v));}
else body=qp("Het vermogen van "+nm+" is "+e0(v)+".")+regels;
if(q.bv>0){c.push("Belastbaar vermogen: "+num(v)+" − "+num(VRIJ)+" = "+e0(q.bv));c.push("Fictief rendement: "+pf(FR,q.bv)+" = "+e0(q.fr));c.push("Belasting box 3: "+pf(B3,q.fr)+" = "+eur(q.a));}
else{c.push("Het vermogen is niet hoger dan het heffingsvrij vermogen van "+e0(VRIJ)+".");c.push("Er is geen belastbaar vermogen. "+nm+" betaalt "+eur(0)+" in box 3.");}
return{f:"box3",h:"Hoeveel belasting betaalt "+nm+" in box 3? (2 decimalen)",body:body,a:q.a,d:2,u:"€",calc:c.join("\n")};},
verschuldigd:function(){
var k=rnd(1,10),nm=pick(NM),b3=pick(BOX3),h="Hoeveel inkomstenbelasting moet "+nm+" betalen? (hele euro's)",b1,hk,alg,arb,tot,c,nul;
if(k<=3){b1=bel1();hk=rnd(22,56)*100+rnd(1,99);
return{f:"verschuldigd",h:"Hoeveel inkomstenbelasting moet je betalen? (hele euro's)",body:stmt([["Belasting box 1",e0(b1)],["Belasting box 3",e0(b3)],["Heffingskortingen",e0(hk)]]),a:b1+b3-hk,d:0,u:"€",calc:"Verschuldigde inkomstenbelasting = belasting box 1 + belasting box 3 − heffingskortingen\n"+num(b1)+" + "+num(b3)+" − "+num(hk)+" = "+e0(b1+b3-hk)};}
if(k<=6){b1=bel1();do{alg=rnd(24,60)*50;arb=rnd(48,110)*50;}while(alg===1650&&arb===5200);tot=b1+b3;hk=alg+arb;
return{f:"verschuldigd",h:h,body:stmt([["Belasting box 1",e0(b1)],["Belasting box 3",e0(b3)],["Algemene heffingskorting",e0(alg)],["Arbeidskorting",e0(arb)]]),a:tot-hk,d:0,u:"€",calc:"Totale belasting: "+num(b1)+" + "+num(b3)+" = "+e0(tot)+"\nHeffingskortingen: "+num(alg)+" + "+num(arb)+" = "+e0(hk)+"\nVerschuldigde inkomstenbelasting: "+num(tot)+" − "+num(hk)+" = "+e0(tot-hk)};}
c=pick(HKC);hk=hksom(c);nul=Math.random()<0.3;
b1=nietIn(NIETB,function(){return hk-b3+(nul?-rnd(60,2900):rnd(300,14000));});tot=b1+b3;
return{f:"verschuldigd",h:h,body:qp(recht(nm,c))+stmt([["Belasting box 1",e0(b1)],["Belasting box 3",e0(b3)]])+hktabel(),a:nul?0:tot-hk,d:0,u:"€",calc:"Totale belasting: "+num(b1)+" + "+num(b3)+" = "+e0(tot)+"\nHeffingskortingen: "+hkplus(c)+" = "+e0(hk)+"\n"+(nul?"De heffingskortingen zijn hoger dan de belasting.\n"+nm+" betaalt €0. Het verschil krijgt "+nm+" niet terug.":"Verschuldigde inkomstenbelasting: "+num(tot)+" − "+num(hk)+" = "+e0(tot-hk))};},
terug:function(){
var k=rnd(1,10),nm=pick(NM),b3=pick(BOX3),tg=Math.random()<0.5,c=[],intro="",tabel="",rows,b1,hk,vs,cmb,tot,d,lh;
if(k<=3){vs=nietIn(NIETV,function(){return rnd(40,180)*100+rnd(1,99);});rows=[["Verschuldigde inkomstenbelasting",e0(vs)]];c.push("Verschuldigde inkomstenbelasting: "+e0(vs));}
else if(k<=6){b1=bel1();hk=rnd(22,56)*100+rnd(1,99);vs=b1+b3-hk;rows=[["Belasting box 1",e0(b1)],["Belasting box 3",e0(b3)],["Heffingskortingen",e0(hk)]];c.push("Verschuldigde inkomstenbelasting: "+num(b1)+" + "+num(b3)+" − "+num(hk)+" = "+e0(vs));}
else{cmb=HKC[rnd(0,1)];hk=hksom(cmb);do{vs=rnd(15,140)*100+rnd(1,99);b1=vs+hk-b3;}while(NIETB.indexOf(b1)>-1);tot=b1+b3;intro=qp(recht(nm,cmb));tabel=hktabel();rows=[["Belasting box 1",e0(b1)],["Belasting box 3",e0(b3)]];
c.push("Totale belasting: "+num(b1)+" + "+num(b3)+" = "+e0(tot));c.push("Heffingskortingen: "+hkplus(cmb)+" = "+e0(hk));c.push("Verschuldigde inkomstenbelasting: "+num(tot)+" − "+num(hk)+" = "+e0(vs));}
d=nietIn(NIETD,function(){return rnd(45,Math.min(2400,Math.floor(vs*0.4)));});lh=tg?vs+d:vs-d;rows.push(["Ingehouden loonheffing",e0(lh)]);
c.push("Ingehouden loonheffing: "+e0(lh)+". Dat is "+(tg?"meer":"minder")+" dan de verschuldigde belasting.");
c.push(tg?nm+" krijgt geld terug: "+num(lh)+" − "+num(vs)+" = "+e0(d):nm+" moet bijbetalen: "+num(vs)+" − "+num(lh)+" = "+e0(d));
return{f:tg?"terug":"bij",h:tg?"Hoeveel euro krijgt "+nm+" terug? (hele euro's)":"Hoeveel euro moet "+nm+" bijbetalen? (hele euro's)",body:intro+stmt(rows)+tabel,a:d,d:0,u:"€",abs:true,calc:c.join("\n")};},
nivel:function(){if(Math.random()<0.5)return nivVerschil();
var lo=rnd(18,24)*100,hi=rnd(48,70)*100,vast=Math.random()<0.5,dl,dh;if(vast){dl=dh=pick([50,80,100,120]);}else{dl=r(lo*pick([1,2,3,4])/100,0);dh=r(hi*pick([1,2,3,4])/100,0);}
var wie=Math.random()<0.5,o=wie?lo:hi,n=o+(wie?dl:dh),a=r((n-o)/o*100,1),pl=r(dl/lo*100,1),ph=r(dh/hi*100,1);
return{f:"nivel",h:"Met hoeveel procent stijgt het "+(wie?"lage":"hoge")+" inkomen? (1 decimaal)",body:stmt([["","Oud","Nieuw"],["Laag inkomen",e0(lo),e0(lo+dl)],["Hoog inkomen",e0(hi),e0(hi+dh)]]),a:a,d:1,u:"%",calc:"(nieuw − oud) : oud × 100\n("+num(n)+" − "+num(o)+") : "+num(o)+" × 100 = "+pc(a)+"\nLaag inkomen: +"+pc(pl)+", hoog inkomen: +"+pc(ph)+". "+(pl>ph?"De verschillen worden in verhouding kleiner: nivellering.":pl<ph?"De verschillen worden in verhouding groter: denivellering.":"De verhouding blijft gelijk.")};}
};
