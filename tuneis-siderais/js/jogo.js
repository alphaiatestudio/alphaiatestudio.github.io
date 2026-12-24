import{$ as Qd,A as zd,Aa as ro,B as Gd,Ba as Hs,C as Vd,Ca as Ea,D as xr,Da as Pa,E as oc,Ea as Yr,F as Qn,Fa as Zi,G as lc,Ga as pc,H as zs,Ha as so,I as Mr,Ia as qs,J as yr,Ja as no,K as eo,Ka as oo,L as Hd,La as cp,M as $r,Ma as hp,N as to,O as qd,Oa as up,P as Ce,Q as ao,R as jd,S as $i,T as Wd,U as Xd,V as Kd,W as Jd,X as $d,Y as Gs,Z as Yd,_ as Zd,a as R,aa as ep,b as Xr,ba as tp,c as Ud,ca as C,d as ac,da as ee,e as Id,ea as D,f as ui,fa as ke,g as $n,ga as xt,h as Yn,ha as ap,i as ic,ia as Vs,j as Zn,ja as S,k as _t,ka as ip,l as Fd,la as yt,m as rc,ma as Ci,n as Ji,na as Yi,o as sc,oa as O,p as Mt,pa as cc,q as nc,qa as rp,r as Od,ra as st,s as Si,sa as sp,t as Ri,ta as np,u as ga,ua as op,v as Kr,va as hc,w as _r,wa as lp,x as kd,xa as uc,y as Bd,ya as dc,z as Jr,za as io}from"./chunk-IQXJ66LQ.js";import{b as hv}from"./chunk-CSHSRXO6.js";var Et=(e,t={},...a)=>{let i=Object.assign(document.createElement(e),t);return i.append(...a),i},dp=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),pp=(e,t)=>String(+e.toFixed(t.passo<.01?3:t.passo<.1||t.passo<1?2:0)).replace(".",",");function fp(e,t){let a=Xr[0].id,i="",r={},s=p=>e.querySelector(p);try{let p=JSON.parse(localStorage.getItem("ts_versoes")||"{}");p&&typeof p=="object"&&(r=p)}catch{}let n=()=>{try{localStorage.setItem("ts_oficina",JSON.stringify(ui())),localStorage.setItem("ts_versoes",JSON.stringify(r))}catch{}},o=p=>{n(),t(p),l()},l=()=>{let p=ui(),m=Object.keys(p).length;s("#of-conta").textContent=m?`${m} de ${ac} mudados`:`${ac} par\xE2metros, tudo no padr\xE3o`;for(let v of s("#of-grupos").children){let g=Xr.find(_=>_.id===v.dataset.g),f=g.itens.filter(_=>_.id in p).length;v.lastChild.textContent=f||"",v.lastChild.hidden=!f,v.setAttribute("aria-pressed",!i&&g.id===a)}};function c(p){let m="p-"+p.id,v=Et("div",{className:"pl "+p.tipo}),g=Et("label",{textContent:p.nome,htmlFor:m}),f=Et("button",{type:"button",className:"volta",textContent:"Padr\xE3o",title:"Voltar ao padr\xE3o"});f.setAttribute("aria-label","Voltar ao padr\xE3o: "+p.nome);let _=Et("div",{className:"pt"},g),y=()=>{let T=R[p.id]!==p.pad;v.classList.toggle("mudado",T),f.hidden=!T},x,A=T=>{Id(p.id,T),y(),o(p.id)};if(p.tipo==="numero"){let T=Et("input",{type:"range",id:m,min:p.min,max:p.max,step:p.passo}),b=Et("input",{type:"text",inputMode:"decimal",className:"num"});b.setAttribute("aria-label",p.nome+", valor"),x=()=>{T.value=R[p.id],b.value=pp(R[p.id],p)},T.oninput=()=>{A(T.value),b.value=pp(R[p.id],p)},b.onchange=()=>{let M=b.value.trim().replace(",",".");M!==""&&Number.isFinite(+M)&&A(M),x()},_.append(f,b),v.append(_,T)}else if(p.tipo==="cor"){let T=Et("input",{type:"color",id:m});x=()=>{T.value=R[p.id]},T.oninput=()=>A(T.value),_.append(f,T),v.append(_)}else if(p.tipo==="chave"){let T=Et("input",{type:"checkbox",id:m});x=()=>{T.checked=R[p.id]},T.onchange=()=>A(T.checked),_.append(f,T),v.append(_)}else if(p.tipo==="opcao"){let T=Et("select",{id:m},...p.ops.map(([b,M])=>Et("option",{value:b,textContent:M})));x=()=>{T.value=R[p.id]},T.onchange=()=>A(T.value),_.append(f),v.append(_,T)}else{let T=Et("input",{type:"text",id:m,maxLength:p.max});x=()=>{T.value=R[p.id]},T.onchange=()=>{A(T.value),x()},_.append(f),v.append(_,T)}return f.onclick=()=>{A(p.pad),x()},p.diz&&v.append(Et("small",{textContent:p.diz})),x(),y(),v}function h(){let p=s("#of-lista");if(p.textContent="",p.scrollTop=0,i){let m=dp(i),v=0;for(let g of Xr){let f=g.itens.filter(_=>dp(g.nome+" "+_.nome+" "+(_.diz||"")).includes(m));f.length&&(v+=f.length,p.append(Et("h3",{textContent:g.nome}),...f.map(c)))}v||p.append(Et("p",{textContent:`Nada com "${i}". Tente outra palavra, como cor, laser ou n\xE9voa.`}))}else{let m=Xr.find(v=>v.id===a);p.append(Et("p",{className:"mini",textContent:m.diz}),...m.itens.map(c),Et("button",{type:"button",textContent:`Voltar "${m.nome}" ao padr\xE3o`,onclick:()=>{$n(m.itens.map(v=>v.id)),o(null),h()}}))}l()}function u(){let p=s("#of-versao");p.textContent="",p.append(Et("option",{value:"",textContent:"Carregar uma vers\xE3o"}));let m=Et("optgroup",{label:"Prontas"}),v=Et("optgroup",{label:"Minhas"});ic.forEach(([g],f)=>m.append(Et("option",{value:"p"+f,textContent:g}))),Object.keys(r).forEach(g=>v.append(Et("option",{value:"m"+g,textContent:g}))),p.append(m),v.children.length&&p.append(v)}let d=p=>{s("#of-aviso").textContent=p};for(let p of Xr){let m=Et("button",{type:"button",onclick:()=>{a=p.id,i=s("#of-busca").value="",h(),m.scrollIntoView({block:"nearest",inline:"center"})}},p.nome,Et("i"));m.dataset.g=p.id,s("#of-grupos").append(m)}return s("#of-busca").oninput=p=>{i=p.target.value.trim(),h()},s("#of-versao").onchange=p=>{let m=p.target.value;if(!m)return;let v=m[0]==="p"?ic[+m.slice(1)][1]:r[m.slice(1)];Yn(v||{}),o(null),h(),d(`Vers\xE3o "${p.target.selectedOptions[0].textContent}" carregada.`),p.target.value=""},s("#of-guardar").onclick=()=>{let p=s("#of-nome").value.trim().slice(0,30);if(!p){d("Escreva um nome para guardar esta vers\xE3o."),s("#of-nome").focus();return}r={...r,[p]:ui()},n(),u(),s("#of-nome").value="",d(`"${p}" guardada neste aparelho.`)},s("#of-copiar").onclick=async()=>{let p=JSON.stringify(ui());s("#of-codigo").value=p;try{await navigator.clipboard.writeText(p),d("C\xF3digo copiado. Cole na conversa ou em outro aparelho.")}catch{s("#of-codigo").select(),d("Copie o c\xF3digo da caixa abaixo.")}},s("#of-aplicar").onclick=()=>{try{let p=JSON.parse(s("#of-codigo").value);if(!p||typeof p!="object"||Array.isArray(p))throw 0;let m=Yn(p);o(null),h(),d(`${m} par\xE2metros aplicados.`)}catch{d("Esse c\xF3digo n\xE3o foi reconhecido. Ele come\xE7a com { e termina com }.")}},s("#of-zerar").onclick=()=>{r={...r,"Antes de zerar":ui()},$n(),o(null),u(),h(),d('Tudo no padr\xE3o. Para desfazer, carregue "Antes de zerar".')},u(),l(),{abrir:h}}function mp(){try{Yn(JSON.parse(localStorage.getItem("ts_oficina")||"{}"))}catch{$n()}}function uv(e){for(var t=1779033703^e.length,a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),3432918353),t=t<<13|t>>>19;return function(){return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^=t>>>16)>>>0}}function dv(e){return function(){e|=0,e=e+1831565813|0;var t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Li=e=>dv(uv(e)()),js=(e,t,a)=>e+(t-e)*a,Dt=e=>(e=(e+Math.PI)%(2*Math.PI),(e<0?e+2*Math.PI:e)-Math.PI),Wt=(e,t=0,a=1)=>Math.max(t,Math.min(a,e));var wr={brisa:{tecla:"1",cor:"corBrisa"},abrigo:{tecla:"2",cor:"corAbrigo"},lanca:{tecla:"3",cor:"corLanca"}},fc={ion:{cor:"corIon"},escama:{cor:"corEscama"},prisma:{cor:"corPrisma"},nova:{cor:"corNova"},dobra:{cor:"corDobra"}},Xs=(e,t)=>R[e.voo+t],vp=e=>Xs(e,"Dano"),bp=e=>Xs(e,"Pontos")*(e.apagao?R.apagaoPontos:1)*mc(e)*Qd(e),di=(e,t=e.voo)=>Math.min(R.marchas,R[t+"Marcha"],e.apagao?2:9),mc=e=>e.x5>0?R.faixaMult:e.seq>=R.seqMin?R.seqMult:1,gc=e=>e.energia/e.bat;function _p(e,t){e.bat=Math.max(20,R.batCap+(3-t.motor)*R.batNave),Object.assign(e,{energia:e.bat,voo:"brisa",apagao:!1,nova:0,gasto:0,refazE:0,sossego:9,combo:0,comboT:0,melhorCombo:0,itens:[],ii:0,pegos:{ion:0,escama:0,prisma:0,nova:0,dobra:0},seq:0,seqPts:0,seqT:0,seqErro:0,melhorSeq:0,x5:0,faixas:{},faixasOk:0,dobra:null,dobras:0,livre:!1,tempoModo:{brisa:0,abrigo:0,lanca:0},lume:{t:0,dica:null,espera:{}}})}function Ws(e,t){e.livre||e.nova>0||e.dobra||t<=0||(t*=R.batGasto*(e.calmo?R.batCalmo:1),e.gasto+=t,e.energia=Math.max(0,e.energia-t),!e.energia&&!e.apagao&&(e.apagao=!0,e.marcha=Math.min(e.marcha,2),e.ev.push({e:"apagao"})))}function Tr(e,t){e.energia=Math.min(e.bat,e.energia+t),e.apagao&&e.energia>=e.bat*R.apagaoVolta&&(e.apagao=!1,e.ev.push({e:"religou"}))}function lo(e,t){if(!wr[t]||e.voo===t||e.fim)return!1;e.voo=t;let a=e.marcha>di(e);return a&&(e.marcha=di(e)),e.ev.push({e:"modo",m:t,baixou:a}),!0}var vc=(e,t)=>Ws(e,t*R.batLaser*Xs(e,"Laser")),pv=e=>{let t=Ks(e)-R.batNeutro;return t>0?R.batMotor*t*Xs(e,"Motor"):R.batRecarga*t};function xp(e,t){e.tempoModo[e.voo]+=t,e.sossego+=t,e.nova>0&&(e.nova-=t)<=0&&(e.nova=0,e.ev.push({e:"novaFim"}));let a=pv(e);a>0?Ws(e,a*t):Tr(e,-a*t);let i=Xs(e,"Escudo");if(e.escudo<e.f.escudo&&!e.apagao&&e.sossego>R.escEspera&&i>0){let r=t*i*Zd(e)/R.escTempo;Ws(e,r*R.escCusto),e.refazE+=r,e.refazE>=1&&(e.refazE=0,e.escudo++,e.ev.push({e:"escudo"}))}else e.escudo>=e.f.escudo&&(e.refazE=0);e.x5>0&&(e.x5-=t)<=0&&(e.x5=0,e.ev.push({e:"x5Fim"})),e.seq&&!e.dobra&&(e.seqT-=t)<=0&&Mp(e),e.comboT>0&&(e.comboT-=t)<=0&&(e.combo=0,e.comboT=0)}function Mp(e){e.seq>=R.seqMin&&e.ev.push({e:"seqFim",n:e.seq,pontos:e.seqPts}),e.seq=e.seqPts=e.seqErro=0}function yp(e,t){e.colhidas++,e.seq++,e.seqErro=0,e.seqT=R.seqTempo,e.melhorSeq=Math.max(e.melhorSeq,e.seq),e.seq===R.seqMin&&e.ev.push({e:"x2"});let a=Er(e,R.ptGota);e.pontos+=a,e.seqPts+=a,e.ev.push({e:"gota",q:t,n:e.seq});let i=t.fx&&e.faixas[t.fx];i&&(i.tem++,!i.ok&&i.tem>=Math.ceil(i.n*R.faixaParte)&&(i.ok=!0,e.faixasOk++,e.x5=R.faixaTempo,e.energia=e.bat,e.apagao&&(e.apagao=!1),e.ev.push({e:"faixa",q:t})))}function Tp(e){e.seq&&++e.seqErro>R.seqPerdoa&&Mp(e)}function fv(e){e.dobras++,e.dobra={t:0,dur:R.dobTempo+(e.calmo?R.dobKids:0),k:.1,f:0},e.ev.push({e:"dobra"})}var gp=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function wp(e,t){let a=e.dobra;a.t+=t;let i=e.trechos[e.trecho],r=e.trechos[e.trecho+1];(!r||r.tipo==="memoria"||r.tipo==="encontro")&&i.d1-e.s<e.v*1.3&&(a.dur=Math.min(a.dur,a.t+1.1)),a.f=Math.min(gp(a.t/1.8),gp((a.dur-a.t)/1.1)),a.k=.1+(R.dobK-.1)*a.f*a.f*(.86+.14*Math.min(1,a.t/a.dur)),!a.luz&&a.k>1&&(a.luz=!0,e.ev.push({e:"luz"})),e.invul=Math.max(e.invul,.3),a.t>=a.dur&&(e.dobra=null,e.invul=R.dobPouso,e.ev.push({e:"dobraFim"}))}function mv(e,t){let a=e.trechos.find(s=>s.tipo==="memoria"||s.tipo==="encontro"),i=(a?a.d0:e.total)-e.f.vel*26,r=e.rotaId==="longa"?R.dobQuantas:Math.min(1,R.dobQuantas);if(!(e.regra||e.semDobra))for(let s=0;s<r;s++){let n=i*((s+.45+t()*.3)/r),o=e.obs.findIndex(u=>u.d>n);if(o<1)continue;let l=e.obs[o-1],c=e.obs[o],h=l.d+(c.d-l.d)*.45;e.itens.push({tipo:"dobra",d:h,th:za(e,h)+(t()<.5?-1:1)*.12,on:!0})}}function co(e,t,a,i){e.raspadas++,e.combo=Math.min(R.rasMax,e.combo+1),e.comboT=R.rasTempo,e.melhorCombo=Math.max(e.melhorCombo,e.combo);let r=Er(e,R.ptRaspou*e.combo*(t?2:1));e.pontos+=r,Tr(e,R.rasEnergia*(t?1.5:1)),e.ev.push({e:"raspou",fio:t,combo:e.combo,pontos:r,th:a,d:i})}function Ep(e,t){let a=0,i=[["escama",R.fqEscama],["prisma",R.fqPrisma],["nova",R.fqNova],[null,R.fqNada]],r=i.reduce((s,n)=>s+n[1],0);for(let s=1;s<e.obs.length;s++){let n=e.obs[s-1],o=e.obs[s],l=e.trechos.find(g=>o.d<g.d1).v,c=t(),h=t()<.5?-1:1,u=.3+t()*.25,d=null;if(R.ionCada>0&&o.d-a>R.ionCada*l)d="ion",a=o.d;else if(r){let g=c*r;for(let[f,_]of i)if((g-=_)<0){d=f;break}}if(!d)continue;let p=d==="prisma"?o.d+1:n.d+(o.d-n.d)*u,m=d==="prisma"?o.c+h*o.livre*.5:za(e,p)+h*(d==="ion"?R.ionDesvio:R.itemDesvio),v=d==="ion"?R.ionFila:1;for(let g=0;g<v;g++)e.itens.push({tipo:d,d:p+g*3.2,th:m,on:!0})}mv(e,t),e.itens.sort((s,n)=>s.d-n.d)}function Ap(e){for(;e.ii<e.itens.length&&e.itens[e.ii].d<=e.s;){let t=e.itens[e.ii++];if(!t.on)continue;let a=Mt.R*Mt.voo;Math.hypot(Math.sin(t.th)*a-e.x,-Math.cos(t.th)*a-e.y)>R.itemRaio*(e.calmo?1.3:1)*(t.tipo==="dobra"?1.25:1)&&!(e.dobra&&R.dobIma)||(t.on=!1,e.pegos[t.tipo]++,e.pontos+=Er(e,R.ptItem),t.tipo==="ion"?Tr(e,R.ionCarga):t.tipo==="escama"?e.escudo<e.f.escudo?(e.escudo++,e.refazE=0):Tr(e,R.ionCarga/2):t.tipo==="nova"?e.nova=R.novaTempo:t.tipo==="dobra"&&(e.dobra?e.dobra.dur+=2:fv(e)),e.ev.push({e:"item",q:t}))}}function gv(e){if(e.dobra)return null;if(e.enc||e.mem)return e.enc&&e.enc.dica&&e.voo!==e.enc.dica.modo?e.enc.dica:e.apagao&&e.voo!=="brisa"?{id:"vazia",modo:"brisa",urg:!0}:null;let t=gc(e),a=e.trechos[e.trecho+1],i=a&&e.trechos[e.trecho].d1-e.s<e.v*7,r=e.f.escudo-e.escudo,s=i&&a.haz>.5;return e.nova>0?e.voo!=="lanca"?{id:"nova",modo:"lanca"}:null:e.apagao?e.voo!=="brisa"?{id:"vazia",modo:"brisa",urg:!0}:{id:"vazia2",urg:!0}:t<R.lumeBaixa?e.voo!=="brisa"?{id:"baixa",modo:"brisa",urg:!0}:e.marcha>2?{id:"reduz",marcha:-1,urg:!0}:null:r>0&&t>R.lumeBaixa+.12&&e.voo!=="abrigo"&&(e.escudo<=e.f.escudo/2||s)?{id:s?"duro":"escudo",modo:"abrigo",urg:!e.escudo}:!r&&e.voo==="abrigo"?t>.6?{id:"inteiroL",modo:"lanca"}:{id:"inteiroB",modo:"brisa"}:!r&&t>R.lumeCheia&&e.voo==="brisa"&&!s?{id:"cheia",modo:"lanca"}:!r&&t>.92&&e.voo==="lanca"&&e.marcha<Math.min(4,di(e))&&e.trechos[e.trecho].haz<.35&&!s?{id:"acelera",marcha:1}:null}function Sp(e,t){let a=e.lume;a.t+=t;for(let r in a.espera)a.espera[r]-=t;let i=e.semLume?null:gv(e);if(a.dica){a.dica.t+=t,!i||i.id!==a.dica.id?(a.dica=null,a.t=0):a.dica.t>R.lumeTempo&&(a.espera[i.id]=i.urg?R.lumeVolta*.5:R.lumeVolta,a.dica=null,a.t=0);return}!i||(a.espera[i.id]||0)>0||a.t<(i.urg?.6:2.5)||(a.dica={...i,t:0},e.ev.push({e:"dica",dica:a.dica}))}var Rp={tranca:{id:"eTranca",modo:"lanca"},corrente:{id:"eCorrente",modo:"abrigo",urg:!0}};function Cp(e){let t=e.encId,a=e.enc={id:t,t:0,k:0,n:1,fase:"luta",dist:27,prox:e.s+70,alvo:null,dica:null,aviso:0,ajuda:0,som:0};t==="tranca"&&(a.n=3,a.giro=e.th,a.alvo=Lp(e,a,e.th),a.dica=Rp.tranca),t==="corrente"&&(a.n=R.correnteN,a.rel=0),t==="polipo"&&(a.n=R.polipoN,a.dist=130,xc(e,a)),t==="eco"&&(a.th=e.th,a.dist=0),e.lume.dica=null,e.ev.push({e:"encontro",id:t})}var Lp=(e,t,a)=>({th:a,h:.26,hp:R.trancaHp*(e.calmo?.7:1),max:R.trancaHp*(e.calmo?.7:1),golpe:0});function ho(e,t,a,i,r=1){if(e.s+120<t.prox)return;let s=e.trechos[e.trecho],n=s.passo*r,o=e.obs[e.obs.length-1],l=yc(e,{d:Math.max(t.prox,e.s+95),forma:a[e.rnd()*a.length|0],haz:i,passo:n,v:s.v,c:o?o.c:e.th,rnd:e.rnd,perigo:!1,parado:!1});if(e.obs.push(l),t.prox=l.d+n,e.rnd()<.5)for(let c=0;c<4;c++)e.gotas.push({d:l.d-14+c*6,th:l.c,on:!0});e.obs.length%3===0&&e.itens.push({tipo:"ion",d:l.d+8,th:l.c+(e.rnd()-.5)*.5,on:!0})}function _c(e){e.obs.length=Math.min(e.obs.length,e.io),e.gotas.length=Math.min(e.gotas.length,e.ig),e.itens.length=Math.min(e.itens.length,e.ii),e.alvos.length=Math.min(e.alvos.length,e.ia),e.enc&&(e.enc.prox=e.s+100,e.enc.id==="polipo"&&e.enc.fase==="luta"&&xc(e,e.enc))}function xc(e,t){let a=R.polipoPer;t.porta={d:e.s+130,per:a,on:Math.min(.85,R.polipoAbre+(e.calmo?.18:0)+t.ajuda),f:e.rnd()*a}}var Mc=(e,t)=>{let a=(t+e.f)/e.per%1,i=.09;return a<e.on?Math.min(1,a/i,(e.on-a)/i):0},vv=(e,t)=>{let a=e.t+(t.d-e.s)/Math.max(1,e.v),i=(a+t.f)/t.per%1;return i>.03&&i<t.on-.03};function Pp(e,t,a){let i=e.enc,r=e.trechos[e.trecho];if(i.fase==="fim")return;i.t+=t;let s=Wt(r.haz,.2,.75);if(i.fase==="escolha"){e.s>=i.d&&(e.final=Math.sin(e.th)<0?"acender":"seguir",i.fase="fim",r.d1=e.total=e.s+e.v*3,e.ev.push({e:"final",final:e.final}));return}if(i.fase==="memoria"){e.mem||(i.fase="escolha",i.d=e.s+e.v*9,r.d1=e.total=i.d+e.v*6,e.ev.push({e:"escolha"}));return}if(r.d1=e.total=Math.max(r.d1,e.s+e.v*8),i.t>30&&(i.ajuda=Math.min(.35,(i.t-30)*.012)),i.id==="tranca"){Tr(e,3.5*t),ho(e,i,["raizes","cristais"],s*.7,1.35);let n=i.alvo;n.golpe=Math.max(0,n.golpe-t*6),n.h=.26+i.ajuda,i.giro+=t*R.trancaGiro*(1+i.k*.5)*(i.k%2?-1:1)*(1-i.ajuda*2),n.th=i.giro,i.ajuda&&(i.giro+=Dt(e.th-i.giro)*t*i.ajuda),i.t>70&&(n.hp-=t*n.max*.07),n.hp<=0&&(bc(e,i),i.k<i.n?(i.giro+=(i.k%2?1:-1)*2*Math.PI/3,i.alvo=Lp(e,i,i.giro)):(i.alvo=null,Js(e,i)))}else if(i.id==="rainha"){ho(e,i,["coral","portao"],s*.8,1.15);let n=i.k;e.disparou<.12?(i.k=Math.max(0,i.k-t*.22),i.aviso=1):(i.k+=t/R.rainhaTempo*(e.sossego<1.5?.3:1)*(1+i.ajuda*3),i.aviso=Math.max(0,i.aviso-t)),Math.floor(i.k*4)>Math.floor(n*4)&&e.ev.push({e:"encAvanca",k:Math.floor(i.k*4),n:4}),i.k>=1&&Js(e,i)}else if(i.id==="corrente"){ho(e,i,["raizes","coral"],s*.65,1.4);let n=R.correntePer*(1-.08*i.k);i.rel+=t,e.voo==="abrigo"&&Ws(e,4*t),i.aviso=Wt((i.rel-n+2.6)/2.6),i.aviso>0&&!i.avisou&&(i.avisou=!0,e.ev.push({e:"pulsoVem"})),i.dica=i.aviso>0?Rp.corrente:null,i.rel>=n&&(i.rel=0,i.avisou=!1,i.dica=null,e.voo==="abrigo"||e.nova>0||e.dobra||i.ajuda>.3?(Tr(e,16),e.ev.push({e:"pulsoSegurou"}),bc(e,i),i.k>=i.n&&Js(e,i)):(e.ev.push({e:"pulsoPegou"}),e.invul<=0&&a(e,i)))}else if(i.id==="polipo"){let n=i.porta;if(i.dist=n.d-e.s,i.certo=vv(e,n),e.s>=n.d){if(Mc(n,e.t)>.12){if(bc(e,i),i.k>=i.n){i.porta=null,Js(e,i);return}}else if(i.ajuda=Math.min(.3,i.ajuda+.07),e.ev.push({e:"gargantaFechou"}),e.invul<=0&&a(e,i),e.fim)return;xc(e,i)}}else if(i.id==="eco"){ho(e,i,["raizes","cristais","coral"],s*.6,1.25);let n=za(e,e.s+e.v*.6)+Math.sin(i.t*.7)*.42;i.th+=Dt(n-i.th)*Math.min(1,t*2.4),i.perto=Math.abs(Dt(e.th-i.th))<R.ecoPerto+i.ajuda;let o=i.k;i.k=Math.max(0,i.k+t*(i.perto?1/R.ecoTempo:-.012)),Math.floor(i.k*4)>Math.floor(o*4)&&e.ev.push({e:"encAvanca",k:Math.floor(i.k*4),n:4}),i.k>=1&&Js(e,i)}}function bc(e,t){t.k++,e.pontos+=200,e.ev.push({e:"encAvanca",k:t.k,n:t.n})}function Js(e,t){let a=e.trechos[e.trecho];if(_c(e),t.dica=null,t.aviso=0,t.venceu=e.t,e.pontos+=1e3,e.ev.push({e:"encVenceu",id:t.id}),a.d1=e.total=e.s+e.f.vel*1.6*(R.memDur+60),e.memId)if(uo(e),t.id==="eco")t.fase="memoria";else{t.fase="fim";let i=e.v*(R.memDur+2.5);a.d1=e.total=e.s+i;for(let r=1;r<6;r++)Tc(e,r%2?"capsula":"asteroide",e.s+i*r/7+20,e.th+(r%3-1)*1.1)}else t.fase="fim",a.d1=e.total=e.s+e.v*3}var Np=e=>e.id==="rainha"||e.id==="eco"?Wt(e.k):(e.k+(e.alvo?1-Math.max(0,e.alvo.hp)/e.alvo.max:0))/e.n;var Zr={asteroide:{h:.24,amp:0,fq:"fqAsteroide",hp:"hpAsteroide",pt:"ptAsteroide"},drone:{h:.18,amp:.3,fq:"fqDrone",hp:"hpDrone",pt:"ptDrone"},mina:{h:.2,amp:0,fq:"fqMina",hp:"hpMina",pt:"ptMina"},capsula:{h:.2,amp:.1,fq:"fqCapsula",hp:"hpCapsula",pt:"ptCapsula"},sentinela:{h:.3,amp:.16,fq:"fqSentinela",hp:"hpSentinela",pt:"ptSentinela"}},Pi=(e,t)=>e.th+e.amp*Math.sin(e.w*t+e.f),Ys=e=>e.forma!=="portao"||R.portaoQuebra;function bv(e,t,a,i){let r=Ni(e,a);return e.arcos.findIndex(s=>Zs(s,a)&&Math.abs(Dt(t-r-s.c))<s.h+i)}function wc(e,t,a,i){let r=null;for(let n=e.ia;n<e.alvos.length&&e.alvos[n].d<=i;n++){let o=e.alvos[n];if(o.vivo&&o.d>a&&Math.abs(Dt(t-Pi(o,e.t)))<o.h+R.mira){r={d:o.d,q:o};break}}for(let n=e.io;n<e.obs.length&&e.obs[n].d<=i;n++){let o=e.obs[n];if(o.d<=a)continue;if(r&&o.d>r.d)break;let l=bv(o,t,e.t,Ys(o)?R.mira*.5:0);if(l>=0){r={d:o.d,o,k:l};break}}let s=e.enc&&e.enc.alvo;if(s){let n=e.s+e.enc.dist;n>a&&n<=i&&(!r||r.d>n)&&Math.abs(Dt(t-s.th))<s.h+R.mira&&(r={d:n,e:s})}return r}function $s(e,t,a,i,r){e.abatidos++;let s=Er(e,a*(e.mem?R.memPontos:1));e.pontos+=s,e.ev.push({e:"destruiu",tipo:i,d:t.d,th:r,pontos:s,alvo:t})}function po(e,t,a,i){if(t.e){t.e.hp-=a,t.e.golpe=1;return}if(t.q){let n=t.q;if(!n.vivo||(n.hp-=a,n.golpe=1,n.hp>1e-6))return;let o=Zr[n.tipo],l=Pi(n,e.t);if(n.vivo=!1,$s(e,n,R[o.pt],n.tipo,l),n.tipo==="capsula"&&Up(e),n.tipo==="mina"){for(let c of e.alvos)c.vivo&&Math.abs(c.d-n.d)<R.raioMina&&po(e,{q:c},99,l);for(let c of e.obs)c.d>e.s&&Math.abs(c.d-n.d)<R.raioMina&&Ys(c)&&c.arcos.length&&(c.arcos=[],c.pecas=null,$s(e,c,R.ptObst,c.forma,c.c+Math.PI))}return}let r=t.o;if(!Ys(r)||(r.hp-=a,r.golpe=1,r.hp>1e-6))return;let s=Ni(r,e.t)+(r.arcos[t.k]?r.arcos[t.k].c:0);r.forma==="raizes"?(r.arcos=r.arcos.filter((n,o)=>o!==t.k),r.hp=R.hpRaizes):r.arcos=[],r.pecas=null,$s(e,r,R.ptObst,r.forma,s)}function Dp(e,t){let a=e.s+R.dobAlcance*Math.max(.35,t);for(let i=e.ia;i<e.alvos.length&&e.alvos[i].d<=a;i++){let r=e.alvos[i];r.vivo&&po(e,{q:r},1e6,Pi(r,e.t))}for(let i=e.io;i<e.obs.length&&e.obs[i].d<=a;i++){let r=e.obs[i];if(!r.arcos.length)continue;let s=Ni(r,e.t)+r.arcos[0].c;r.arcos=[],r.pecas=null,$s(e,r,R.ptObst,r.forma,s)}}function Up(e){e.escudo<e.f.escudo?(e.escudo++,e.ev.push({e:"escudo"})):R.capsulaVida&&e.vida<e.f.vida&&(e.vida++,e.ev.push({e:"posto"}))}var _v={rajada:["raj",[0]],duplo:["dup",[-.09,.09]],teleguiado:["tel",[0]],leque:["leq",[-1,0,1]]};function Ip(e,t,a){if(e.recarga=Math.max(0,e.recarga-t),e.feixe=null,e.disparou+=t,(R.laserAuto||e.auto)&&!a&&!e.mem&&e.regra!=="semtiro"&&!(e.enc&&e.enc.id==="rainha")){let s=wc(e,e.th,e.s,e.s+R.alcance*.8);a=!!s&&(!!s.q||!!s.e||Ys(s.o))}let i=a&&!e.quente&&!e.fim&&!e.apagao,r=vp(e);if(e.laser==="feixe"){if(i){let s=wc(e,e.th,e.s,e.s+R.alcance);e.disparou=0,e.feixe={d:s?s.d:e.s+R.alcance,th:e.th,bate:!!s},e.calor+=R.feiCalor*t,vc(e,R.feiCalor*t),s&&po(e,s,R.feiDano*r*t,e.th)}}else{let[s,n]=_v[e.laser];if(i&&e.recarga<=0){e.recarga=1/R[s+"Cad"],e.disparou=0,e.calor+=R[s+"Calor"],vc(e,R[s+"Calor"]),e.ev.push({e:"tiro"});for(let o of n)e.tiros.push({d:e.s+1,d0:e.s,th:e.th+(e.laser==="leque"?o*R.leqAbre:o),v:R[s+"Vel"],dano:R[s+"Dano"]*r,tipo:e.laser})}}R.semCalor?(e.calor=0,e.quente=!1):(e.calor>=1&&(e.calor=1,e.quente||(e.quente=!0,e.ev.push({e:"quente"}))),(!i||e.laser!=="feixe")&&(e.calor=Math.max(0,e.calor-R.esfria*t)),e.quente&&e.calor<=R.travaQuente&&(e.quente=!1,e.ev.push({e:"frio"})));for(let s of e.tiros){if(s.tipo==="teleguiado"){if(!s.alvo||!s.alvo.vivo||s.alvo.d<s.d){s.alvo=null;for(let c=e.ia;c<e.alvos.length;c++){let h=e.alvos[c];if(h.vivo&&h.d>s.d+1){h.d<e.s+R.alcance&&(s.alvo=h);break}}}let l=e.enc&&e.enc.alvo;if(l||s.alvo){let c=Dt((l?l.th:Pi(s.alvo,e.t))-s.th),h=R.telCurva*t;s.th+=Math.max(-h,Math.min(h,c))}}let n=s.d;s.d+=(s.v+e.v)*t;let o=wc(e,s.th,n,s.d);o?(s.morto=!0,e.ev.push({e:"acertou",d:o.d,th:s.th,duro:!!o.o&&!Ys(o.o)}),po(e,o,s.dano,s.th)):s.d-e.s>R.alcance&&(s.morto=!0)}e.tiros.some(s=>s.morto)&&(e.tiros=e.tiros.filter(s=>!s.morto))}function Fp(e,t){let a=e.r<=Mt.raioNave?Math.PI:Math.asin(Mt.raioNave/e.r);for(;e.ia<e.alvos.length&&e.alvos[e.ia].d<=e.s;){let i=e.alvos[e.ia++];if(!i.vivo)continue;let r=Math.abs(Dt(e.th-Pi(i,e.t)))-i.h-a;if(r>0){i.tipo!=="capsula"&&r<R.rasFolga/e.r&&co(e,r<R.rasFolga*.4/e.r,e.th,i.d);continue}if(i.tipo==="capsula")i.vivo=!1,$s(e,i,R.ptCapsula,"capsula",Pi(i,e.t)),Up(e);else if(e.invul<=0&&(i.vivo=!1,e.ev.push({e:"destruiu",tipo:i.tipo,d:i.d,th:Pi(i,e.t),pontos:0,alvo:i}),t(e,i),e.fim))return}}var Op=e=>R["vel_"+e],xv={placas:["portao","cristais","portao","raizes"],colmeia:["coral","portao","cristais","coral"],plasma:["cristais","raizes","coral"],recife:["coral","raizes","cristais","raizes"],horizonte:["portao","raizes","cristais","coral"]},Mv={calmo:["cristais","cristais","portao"],corrida:["portao","portao","cristais"],memoria:["cristais","coral"]},yv={cristais:"hpCristais",portao:"hpCristais",coral:"hpCoral",raizes:"hpRaizes"},kp={cristais:"pesoCristais",portao:"pesoPortao",coral:"pesoCoral",raizes:"pesoRaizes"};function Ec(e,t,a){let i=e.map(n=>R[t[n]]),r=i.reduce((n,o)=>n+o,0),s=a()*r;if(!r)return e[a()*e.length|0];for(let n=0;n<e.length;n++)if((s-=i[n])<0)return e[n];return e[e.length-1]}var Zs=(e,t)=>!e.per||(t+e.f)/e.per%1<e.on,Bp=(e,t)=>{if(!e.per)return 0;let a=(t+e.f)/e.per%1;return a<e.on?0:(a-e.on)/(1-e.on)};function yc(e,{d:t,forma:a,haz:i,passo:r,v:s,c:n,rnd:o,perigo:l,parado:c}){let h=e.calmo,u=h?0:Math.max(0,Math.min(1,(i-.5)/.4)),d=e.f.giroMax*(r*.92/s)*(.42+.16*u),p=o()<.5?-1:1,m,v=js(R.vaoFacil,R.vaoDificil,i)*(h?R.vaoCalmo:1),g=o();if(a==="cristais"){let x=Math.max(.3,Math.min(d-v*.35,js(.45,1.1,i))),A=Math.min(d,x+v*.55+.2);n+=p*A,m=[{c:-p*(x+v),h:x}]}else if(n+=p*d*(.35+.65*o()),a==="portao")v=Math.max(v,.62),m=[{c:Math.PI,h:Math.PI-v}];else if(a==="raizes"){let x=i>.6?4:3,A=.17;v=Math.PI/x-A,m=[];for(let T=0;T<x;T++)m.push({c:Math.PI/x+T*2*Math.PI/x,h:A})}else m=[{c:v+.5,h:.5},{c:-v-.5,h:.5}];if(l&&!h&&a!=="portao"){let x=R.vivoPer,A=R.vivoOn,T=o()*x;if(a==="cristais")m.push({c:p*(v+.75),h:.34,per:x,on:A,f:T});else if(a==="raizes"){let b=m.length;for(let M=1;M<b;M+=2)m.push({c:M*2*Math.PI/b,h:.24,per:x,on:A,f:T})}else m.push({c:Math.PI,h:.55,per:x,on:A,f:T})}let f=l&&e.regiao==="placas"&&a==="portao"?R.comporta:1,_=c?0:Math.min(R.balanco*f*(1+u),v*(.35+.15*u))*(f>1||l?.6+.4*g:g),y={livre:v,amp:0,arcos:m.map(x=>({...x}))};return y.amp=Math.min(_,v*(.35+.15*u)),{base:y,id:e.obs.length,d:t,forma:a,c:n,livre:v,amp:Math.min(_,v*(.35+.15*u)),w:(.7+o()*.6)*(l?1.4:1),f:o()*6.28,arcos:m,sem:o(),bateu:!1,hp:R[yv[a]]}}function Qr({rota:e,notas:t,modo:a="aventura",semente:i="ALPHA-7",laser:r="duplo",regiao:s="placas",enc:n=null,mem:o=null,regra:l=null,semDobra:c=!1,toque:h=null,dif:u=null,noite:d=!1}){let p={...Od(t)},m=Li(i+"~"+e.id+"~tunel"),v=a==="calmo";h==="veloz"&&(p.vel*=R.tqVeloz);let g=R.faixaCada*(h==="trilhas"?R.tqTrilhas:1),f=Math.min(1,R.densAlvos*(h==="chuva"?R.tqChuva:1)),_={f:p,modo:a,calmo:v,regiao:s,regra:l,t:0,s:0,v:p.vel,trecho:0,obs:[],gotas:[],trechos:[],ev:[],rnd:Li(i+"~vivo"),th:0,om:0,r:Mt.R*Mt.voo,x:0,y:-Mt.R*Mt.voo,escudo:p.escudo,vida:p.vida,invul:0,lento:0,batidas:0,colhidas:0,raspadas:0,retomadas:0,fim:null,io:0,ig:0,ia:0,laser:r,alvos:[],tiros:[],calor:0,quente:!1,recarga:0,feixe:null,abatidos:0,quebras:0,disparou:9,marcha:Math.min(R.marchaIni,R.marchas),troca:0,pontos:0,refaz:0,ruido:0,rotaId:e.id,semDobra:c,toque:h,noite:d,encId:n,enc:null,memId:o,mem:null,memFeita:null,final:null};_p(_,t),Xd(_,{...u,noite:d});let y=_.maestro.nivel,x=0,A=0,T="";e.trechos.forEach((I,G)=>{let Z=p.vel*Op(I.tipo),q=I.dur*R.velBase*Op(I.tipo),ae={...I,i:G,d0:x,d1:x+q,v:Z};_.trechos.push(ae);let $=ae.haz=Kd(I.haz*R.perigoGeral,y,v),Q=js(R.passoFacil,R.passoDificil,$)*(v?R.passoCalmo:1)*Z*(.5+.5*R.velBase/p.vel);if(ae.passo=Q,x+=q,I.tipo==="encontro")return;let xe=Mv[I.tipo]||xv[s];for(let we=ae.d0+R.livreIni*Z;we<ae.d1-R.livreFim*Z;we+=Q*(.92+m()*.16)){let ie=Ec(xe,kp,m);ie===T&&m()<.5&&(ie=Ec(xe,kp,m)),T=ie;let ce=yc(_,{d:we,forma:ie,haz:$,passo:Q,v:Z,c:A,rnd:m,perigo:I.tipo==="perigo"||I.tipo==="corrida",parado:I.tipo==="calmo"});A=ce.c,_.obs.push(ce)}}),_.total=x;let b=0,M=0,L=g*.45*p.vel;for(let I=1;I<_.obs.length;I++){let G=_.obs[I-1],Z=_.obs[I],q=m();!b&&R.gotaChance&&G.d>L&&I+R.faixaVaos<=_.obs.length&&_.obs[I+R.faixaVaos-1].d-G.d<p.vel*5*R.faixaVaos&&(b=R.faixaVaos,M++,L=G.d+g*p.vel,_.faixas[M]={n:0,tem:0,ok:!1});let ae=b>0;if(ae)b--;else if(q>(v?Math.max(R.gotaChance,R.gotaChance?.9:0):R.gotaChance))continue;let $=G.d+7,Q=_.gotas[_.gotas.length-1];for(Q&&$-Q.d<R.gotaPasso*.8&&($=Q.d+R.gotaPasso);$<Z.d+6;$+=R.gotaPasso)_.gotas.push({d:$,th:za(_,$),on:!0,fx:ae?M:0}),ae&&_.faixas[M].n++}let F=Li(i+"~"+e.id+"~alvos"),k=Object.keys(Zr),H=Object.fromEntries(k.map(I=>[I,Zr[I].fq])),N=_.trechos.find(I=>I.tipo==="memoria");for(let I=1;I<_.obs.length;I++){let G=_.obs[I-1],Z=_.obs[I],q=F(),ae=h==="chuva"&&F()<.6?"asteroide":Ec(k,H,F),$=Zr[ae],Q=js(G.d,Z.d,.42+F()*.16),xe=F()*6.28,we=.8+F()*.8;if((N&&Q>N.d0?ae==="mina"||q>.95:q>f)||!R[$.fq])continue;let ce=$.h*R.tamAlvos,Se=$.amp,De=Math.sign(Z.c-G.c)||1,Ie=Math.asin(Math.min(1,Mt.raioNave/_.r));_.alvos.push({id:_.alvos.length,tipo:ae,d:Q,h:ce,amp:Se,w:we,f:xe,th:za(_,Q)-De*(ce+Ie+Se+.42),hp:R[$.hp],vivo:!0,golpe:0,sem:F()})}return Ep(_,Li(i+"~"+e.id+"~itens")),_.v=_.trechos[0].v*Ks(_),Gs(_),Rc(_),_}var Ks=e=>R["m"+e.marcha]||1;function Sc(e,t){let a=di(e),i=Math.max(1,Math.min(R.marchas,e.marcha+t));return e.apagao&&i>2?(e.ev.push({e:"semcarga"}),!1):t>0&&i>a?(e.ev.push({e:"teto",m:i,precisa:["abrigo","lanca"].find(r=>R[r+"Marcha"]>=i)}),!1):i===e.marcha||e.troca>0||e.fim?!1:(e.marcha=i,e.troca=R.trocaTempo,e.ev.push({e:"marcha",d:t}),!0)}var Er=(e,t)=>Math.round(t*Math.max(.1,1+(Ks(e)-1)*R.marchaPontos)*bp(e)),Ni=(e,t)=>e.c+e.amp*Math.sin(e.w*t+e.f);function Qs(e,t,a,i,r=Mt.raioNave){let s=a<=r?Math.PI:Math.asin(r/a),n=Ni(e,i);return e.arcos.some(o=>Zs(o,i)&&Math.abs(Dt(t-n-o.c))<o.h+s)}function za(e,t){let a=e.obs;if(!a.length)return 0;let i=0,r=a.length-1;if(t<=a[0].d)return a[0].c*Math.max(0,Math.min(1,1-(a[0].d-t)/60));if(t>=a[r].d)return a[r].c;for(;r-i>1;){let n=i+r>>1;a[n].d<=t?i=n:r=n}let s=Math.max(0,Math.min(1,(t-a[i].d-2)/Math.max(1,(a[r].d-a[i].d)*.8-2)));return a[i].c+(a[r].c-a[i].c)*s*s*(3-2*s)}function fo(e,t,a){if(e.fim)return;e.t+=t;let i=e.f,r=e.trechos[e.trecho],s=r.haz,n=Mt.R;e.invul=Math.max(0,e.invul-t),e.lento=Math.max(0,e.lento-t),e.troca=Math.max(0,e.troca-t),e.marcha>di(e)&&(e.marcha=di(e)),e.dobra&&wp(e,t);let o=e.dobra,l=(r.tipo==="perigo"||r.tipo==="corrida"?1:r.tipo==="encontro"?.5:.35)*(e.calmo?.25:1),c=e.t*.42,h=e.queda=e.regiao==="horizonte"?Math.max(0,Math.sin(c))*l:0,u=Ks(e),d=i.giroMax*Math.pow(u,R.marchaGiro),p=r.v*u*Yd(e)*(e.lento>0?R.freioBatida:1)*(1+h*R.puxao)*(o?1+(R.dobVel-1)*o.f:1);e.v+=(p-e.v)*Math.min(1,t*(o?7:e.v>r.v*2?4:R.acel)),e.calmo&&e.escudo<i.escudo&&(e.refaz+=t)>R.refazCalmo&&(e.refaz=0,e.escudo++,e.ev.push({e:"escudo"}));let m=i.ajuda+(e.calmo?R.ajudaCalmo:0),v=za(e,e.s+e.v*.75),g=Math.min(1,t*i.resposta),f=e.empurra=(e.regiao==="recife"?Math.sin(e.t*.45)*R.corrente*l:e.regiao==="horizonte"?-Math.sin(e.th)*h*R.gravidade:0)*i.giroMax,_=Math.max(-1,Math.min(1,Dt(v-e.th)*1.6))*m*(1-.6*Math.abs(a.x))+(o?Math.max(-1,Math.min(1,Dt(v-e.th)*1.2))*.35*o.f:0),y=(Math.max(-1,Math.min(1,a.x))+_)*d+f;if(e.om+=(y-e.om)*g,e.th+=e.om*t,e.r=n*Mt.voo,e.x=Math.sin(e.th)*e.r,e.y=-Math.cos(e.th)*e.r,e.s+=e.v*t,xp(e,t),Sp(e,t),Ap(e),e.regra==="brisa"&&e.voo!=="brisa"&&(e.voo="brisa"),o&&Dp(e,o.f),Ip(e,t,!o&&!!a.fogo&&e.regra!=="semtiro"),Fp(e,Ac),!e.fim&&(e.regiao==="colmeia"&&r.tipo!=="memoria"&&wv(e,t),!(e.enc&&(Pp(e,t,Ac),e.fim)))){for(e.mem&&Tv(e,t),Gs(e);e.io<e.obs.length&&e.obs[e.io].d<=e.s;){let x=e.obs[e.io++],A=e.batidas;if(Qs(x,e.th,e.r,e.t)){if(e.invul<=0&&Ac(e,x),e.fim)return}else Qs(x,e.th,e.r,e.t,Mt.raioNave+R.rasFolga)?co(e,Qs(x,e.th,e.r,e.t,Mt.raioNave+R.rasFolga*.4),e.th,x.d):(e.pontos+=Er(e,R.ptPassou),e.ev.push({e:"passou",o:x}));(x.arcos.length||e.batidas>A)&&Jd(e,e.batidas>A)}for(;e.ig<e.gotas.length&&e.gotas[e.ig].d<=e.s;){let x=e.gotas[e.ig++],A=Math.sin(x.th)*n*Mt.voo-e.x,T=-Math.cos(x.th)*n*Mt.voo-e.y;o&&R.dobIma||Math.hypot(A,T)<(e.calmo?R.gotaRaioCalmo:R.gotaRaio)?(x.on=!1,yp(e,x)):Tp(e)}if(e.s>=r.d1){if(e.pontos+=R.ptTrecho,r.posto){e.energia=Math.min(e.bat,e.energia+R.postoCarga),e.apagao=!1;let x=e.vida<i.vida;x&&e.vida++,e.ev.push({e:"posto",casco:x})}if(e.trecho===e.trechos.length-1){e.mem&&zp(e),e.sobra=Math.round(e.energia/e.bat*100),e.bonusBat=e.sobra*R.ptBateria,e.pontos+=e.bonusBat,e.fim="chegou",e.ev.push({e:"fim"});return}e.trecho++,e.ev.push({e:"trecho",i:e.trecho}),Rc(e)}}}function Rc(e){let t=e.trechos[e.trecho];e.dobra&&(t.tipo==="memoria"||t.tipo==="encontro")&&(e.dobra=null,e.invul=R.dobPouso,e.ev.push({e:"dobraFim"})),t.tipo==="memoria"&&uo(e),t.tipo==="encontro"&&!e.enc&&Cp(e)}function uo(e){e.mem||e.memFeita||!e.memId||(e.mem={id:e.memId,t:0,dur:R.memDur,fogo:0,linha:-1},e.lume.dica=null,e.ev.push({e:"memoria",id:e.memId}))}var en=e=>Math.min(1,e.fogo/R.memFogo);function Tv(e,t){let a=e.mem;if(a.t+=t,e.disparou<.12&&a.t>R.memFolga){let r=en(a);a.fogo+=t,r<1&&en(a)>=1&&e.ev.push({e:"memPerdeu"})}let i=Math.floor((a.t-1.2)/((a.dur-2)/4));i>a.linha&&i<4&&(a.linha=i,e.ev.push({e:"fala",l:i})),a.t>=a.dur&&zp(e)}function zp(e){let t=e.mem;e.mem=null,e.memFeita={id:t.id,inteira:en(t)<1},e.ev.push({e:"memoriaFim",...e.memFeita})}function wv(e,t){if(e.disparou<.12?e.ruido+=t/R.ruidoMax:e.ruido=Math.max(0,e.ruido-t*R.ruidoCai),!(e.ruido<1)){e.ruido=0,e.ev.push({e:"enxame"});for(let a=0;a<2;a++)Tc(e,"drone",e.s+70+a*16,e.th+(a?.55:-.55)*(e.rnd()<.5?1:-1))}}function Tc(e,t,a,i){let r=Zr[t],s={id:e.alvos.length,tipo:t,d:a,h:r.h*R.tamAlvos,amp:r.amp,w:1.1,f:e.rnd()*6.28,th:i,hp:R[r.hp],vivo:!0,golpe:0,sem:e.rnd()},n=e.alvos.length;for(;n>e.ia&&e.alvos[n-1].d>a;)n--;return e.alvos.splice(n,0,s),s}function Ac(e,t){if(e.batidas++,e.invul=R.invul,e.lento=e.calmo?1.2:.8,t.bateu=!0,e.refaz=0,e.sossego=0,e.combo=0,e.comboT=0,e.seq=e.seqPts=e.x5=0,R.marchaCai&&e.marcha>1&&e.marcha--,e.escudo>0){e.escudo--,e.ev.push({e:e.calmo?"esbarrou":"bateu",o:t}),e.escudo||(e.quebras++,e.ev.push({e:"quebrou"}));return}if(e.calmo){e.ev.push({e:"esbarrou",o:t});return}e.vida--,e.ev.push({e:"casco",o:t}),e.vida<=0&&(e.fim="avariada",e.ev.push({e:"avariada"}))}function Gp(e){for(let[t,a]of[["io",e.obs],["ig",e.gotas],["ia",e.alvos],["ii",e.itens]])e[t]=a.findIndex(i=>i.d>e.s),e[t]<0&&(e[t]=a.length)}var Vp=["trecho","t","escudo","vida","batidas","colhidas","raspadas","retomadas","abatidos","quebras","pontos","energia","voo","melhorCombo","melhorSeq","faixasOk","dobras"],Hp=e=>Object.fromEntries(Vp.map(t=>[t,typeof e[t]=="number"?+e[t].toFixed(2):e[t]]));function qp(e,t){if(!t||!(t.trecho>0)||t.trecho>=e.trechos.length)return!1;for(let i of Vp)typeof t[i]==typeof e[i]&&(e[i]=t[i]);let a=e.trechos[e.trecho];return Object.assign(e,{s:a.d0,v:a.v,invul:2,apagao:!1,energia:Math.max(e.energia,e.bat*.3),vida:Math.max(1,Math.min(e.vida,e.f.vida)),escudo:Math.min(e.escudo,e.f.escudo)}),Gp(e),e.maestro.olho=e.io,Gs(e),e.th=za(e,e.s),Rc(e),!0}function jp(e){$d(e);let t=e.trechos[e.trecho],a=e.f,i=!!e.enc;i&&_c(e),Object.assign(e,{s:i?e.s:t.d0,v:t.v,marcha:Math.min(R.marchaIni,R.marchas),calor:0,quente:!1,tiros:[],feixe:null,vida:a.vida,escudo:a.escudo,invul:2,lento:0,energia:Math.max(e.energia,e.bat*.6),apagao:!1,nova:0,dobra:null,seq:0,seqPts:0,x5:0,refazE:0,combo:0,comboT:0,om:0,fim:null,retomadas:e.retomadas+1}),Gp(e),e.maestro.olho=e.io,Gs(e),i||(e.th=za(e,e.s)),t.tipo==="memoria"&&(e.mem=null,uo(e))}var Cc=e=>Math.max(1,Math.round(e.trechos.length*.3));function Wp(e){return e.fim!=="chegou"?0:e.calmo?3:e.retomadas?1:e.batidas<=Cc(e)?3:2}var Xp=".bic:not(.mudo), [data-nome]",Ev=2,Ar=null,Lc=0,mo=!1,Kp=0,Jp=e=>e.dataset.nome||(e.querySelector(".rot")||{}).textContent||e.title||"",$p=e=>{let t=e.querySelector(".rot");return e.getClientRects().length>0&&!(t&&t.getClientRects().length)&&getComputedStyle(e).visibility!=="hidden"};function go(e,t=""){let a=Jp(e);if(!a)return null;let i=e.getBoundingClientRect(),r=D("span",{className:"balao "+t,textContent:a});ee("baloes").append(r);let s=r.offsetWidth,n=r.offsetHeight,o=i.top-n-5>2,l=o?i.top-n-3:Math.min(innerHeight-n-2,i.bottom+3);return r.classList.toggle("baixo",!o),r.style.transform=`translate(${Math.max(4,Math.min(innerWidth-s-4,i.left+i.width/2-s/2)).toFixed(0)}px, ${l.toFixed(0)}px)`,r}var tn=()=>{Ar&&(Ar.remove(),Ar=null)},Sr=()=>{clearTimeout(Kp),tn(),ee("baloes").replaceChildren()};function Yp(e,t,a=3400){if(Sr(),document.documentElement.classList.contains("nomes"))return;let i=[],r=0;for(let s of e.querySelectorAll(Xp)){let n=t+"."+(s.dataset.id||Jp(s));if((O.sabe[n]||0)>=Ev||!$p(s))continue;let o=go(s,"novo");if(!o)continue;let l=o.getBoundingClientRect();if(i.some(c=>l.left<c.right+3&&l.right>c.left-3&&l.top<c.bottom+1&&l.bottom>c.top-1)){o.remove();continue}i.push(l),o.style.animationDelay=r++*60+"ms",O.sabe[n]=(O.sabe[n]||0)+1}r&&(st(),Kp=setTimeout(Sr,a))}var Pc=e=>{let t=e.target.closest&&e.target.closest(Xp);return t&&$p(t)?t:null};addEventListener("pointerdown",e=>{if(mo=!1,clearTimeout(Lc),e.pointerType==="mouse")return;let t=Pc(e);!t||t.closest("#jogo")||(Lc=setTimeout(()=>{mo=!0,Sr(),Ar=go(t)},380))},!0);for(let e of["pointerup","pointercancel"])addEventListener(e,()=>{clearTimeout(Lc),Ar&&setTimeout(tn,900)},!0);addEventListener("click",e=>{mo&&e.detail?(mo=!1,e.preventDefault(),e.stopPropagation()):Sr()},!0);addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;tn();let t=Pc(e);t&&(Ar=go(t))});addEventListener("focusin",e=>{tn();let t=Pc(e);t&&t.matches(":focus-visible")&&(Ar=go(t))});addEventListener("focusout",tn);addEventListener("scroll",Sr,!0);var Av=299792.458,Zt=e=>`<i>${e}</i>`,es=e=>`<sup>${e}</sup>`,ts=null,Uc,Ic,Fc,Nc="",an=0,Dc=(e,t)=>e.toLocaleString(document.documentElement.lang,{minimumFractionDigits:t,maximumFractionDigits:t}).replace("-","\u2212");function Sv(){let e=ee("dobra"),t=D("div",{className:"mat"});ts=Array.from({length:16},()=>D("span")),t.append(...ts);let a=D("div",{className:"formulas"});a.innerHTML=`<p>${Zt("v")} = ${Zt("k")} \xB7 ${Zt("c")}</p><p>${Zt("ds")}${es(2)} = \u2212${Zt("c")}${es(2)}${Zt("dt")}${es(2)} + (${Zt("dz")} \u2212 ${Zt("k c f dt")})${es(2)} + ${Zt("dx")}${es(2)} + ${Zt("dy")}${es(2)}</p><p class="fr">${Zt("f")}(${Zt("r")}) = <span><u>tanh \u03C3(${Zt("r")}+${Zt("R")}) \u2212 tanh \u03C3(${Zt("r")}\u2212${Zt("R")})</u><b>2 tanh \u03C3${Zt("R")}</b></span></p>`;let i=D("div",{className:"curva"});i.innerHTML='<svg viewBox="0 0 160 34"><path class="g" d="M0 28H160M80 2V32"/><path class="f" d=""/></svg>',a.append(i),Uc=D("b"),Ic=D("span"),Fc=D("i"),e.replaceChildren(D("div",{className:"ks"},D("p",{},D("em",{textContent:"k"}),Uc,D("small",{textContent:"\xB7 c"})),D("div",{className:"reg"},Fc),Ic),D("div",{className:"lam a"},D("h4",{textContent:"g\u03BC\u03BD"}),t),D("div",{className:"lam b"},a)),e.setAttribute("aria-label",S("dob.metrica"))}function Zp(e,t){let a=ee("dobra"),i=!!e;if(a.hidden===i&&(a.hidden=!i,ee("jogo").classList.toggle("emdobra",i),i&&(ts||Sv(),Nc="",an=0)),!i)return;a.style.setProperty("--f",e.f.toFixed(3));let r=Dc(e.k,1);if(r===Nc&&t-an<.1||t-an<(O.quieto?.25:.05)&&t>an)return;Nc=r,an=t,Uc.textContent=r,Ic.textContent=`${Dc(e.k*Av,0)} km/s`,Fc.style.transform=`scaleX(${Math.min(1,e.k/9.9).toFixed(3)})`,a.classList.toggle("luz",e.k>1),a.classList.toggle("sok",!O.formulas);let s=e.k*e.f;[s*s-1,0,0,-s,0,1,0,0,0,0,1,0,-s,0,0,1].forEach((l,c)=>{let h=l===0?"0":l===1?"1":Dc(l,2);ts[c].textContent!==h&&(ts[c].textContent=h,ts[c].className=c===0||c===3||c===12?"viva":l?"um":"")});let o="";for(let l=0;l<=160;l+=4){let c=(l-80)/26,h=3.2,u=(Math.tanh(h*(c+1))-Math.tanh(h*(c-1)))/(2*Math.tanh(h));o+=`${l?"L":"M"}${l} ${(28-u*23*e.f).toFixed(1)}`}a.querySelector(".f").setAttribute("d",o)}var Qp={},vo={},ef=e=>Qp[e]||=fetch(`som/voz/${e}/lista.json`).then(t=>t.ok?t.json():{}).catch(()=>({})).then(t=>(Qp[e].pronta=t,t)),tf=()=>ef(O.idioma);function Qt(e,t,a=0,i=1,r=!1){let s=ef(O.idioma).pronta||{},n=C.som,o=s[e]||0;if(!o)return r||n.bipes(t,a,i),0;if(!n.ctx||!n.vol.lume)return o;let l=`${O.idioma}/${e.replace(/\./g,"-")}`;rn();let c=Qt.vez={};return(vo[l]||=fetch(`som/voz/${l}.mp3`).then(h=>h.arrayBuffer()).then(h=>n.ctx.decodeAudioData(h))).then(h=>{if(Qt.vez!==c)return;let u=Qt.fonte=n.ctx.createBufferSource(),d=n.ctx.createGain();d.gain.value=1.6*i,u.buffer=h,u.connect(d),d.connect(n.lm),u.start();let p=Object.keys(vo);p.length>12&&delete vo[p[0]]}).catch(()=>{delete vo[l],n.bipes(t,a,i)}),o}function rn(){if(Qt.vez=null,Qt.fonte){try{Qt.fonte.stop()}catch{}Qt.fonte=null}}var Rv={leve:"grauLeve",normal:"grauNormal",ampla:"grauAmpla"},sn=Math.PI/180,rf=(e,t=-1,a=1)=>Math.max(t,Math.min(a,e));function Cv(e,t,a){let i=e*sn,r=t*sn;return sf(-Math.cos(i)*Math.sin(r),Math.sin(i),Math.cos(i)*Math.cos(r),a)}function sf(e,t,a,i){let r=i*sn,s=Math.hypot(e,t,a)||1;e/=s,t/=s,a/=s;let n=e*Math.cos(r)-t*Math.sin(r),o=e*Math.sin(r)+t*Math.cos(r);return{rol:Math.asin(rf(-n))/sn,arf:Math.atan2(o,a)/sn}}var af=()=>screen.orientation&&screen.orientation.angle||window.orientation||0,bo=class{constructor(t){this.fogo=!1,this.usarSensor=!0,this.dir=0,this.grav=null,this.orient=0,this.x=0,this.rol=0,this.z0=0,this.faixa="normal",this.ultimo=0,this.ativo=!1,this.tecla={},this.arrasto=null,this.ouvindo=!1,addEventListener("keydown",a=>{this.tecla[a.key.toLowerCase()]=1}),addEventListener("keyup",a=>{this.tecla[a.key.toLowerCase()]=0}),addEventListener("blur",()=>{this.tecla={}}),t.addEventListener("pointerdown",a=>{this.temSensor()||(this.arrasto={x:a.clientX,dx:0,id:a.pointerId})}),addEventListener("pointermove",a=>{this.arrasto&&a.pointerId===this.arrasto.id&&(this.arrasto.dx=a.clientX-this.arrasto.x)});for(let a of["pointerup","pointercancel"])addEventListener(a,i=>{this.arrasto&&i.pointerId===this.arrasto.id&&(this.arrasto=null)})}temSensor(){return this.usarSensor&&this.ativo&&performance.now()-this.ultimo<1500}async ligar(){try{if(window.claude&&window.claude.use){let t=await Promise.race([window.claude.use("permissions"),new Promise(a=>setTimeout(()=>a(null),2500))]);t&&t.request&&await t.request(["motion"])}}catch{}this.negado=!1;try{let t=await Promise.all([window.DeviceOrientationEvent,window.DeviceMotionEvent].filter(a=>a&&a.requestPermission).map(a=>a.requestPermission().catch(()=>"erro")));this.negado=t.length>0&&!t.includes("granted")}catch{}if(!this.ouvindo){this.ouvindo=!0,addEventListener("deviceorientation",a=>{a.beta===null||a.gamma===null||(this.orient=performance.now(),this.mediu(Cv(a.beta,a.gamma,af()).rol))});let t=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1?-1:1;addEventListener("devicemotion",a=>{let i=a.accelerationIncludingGravity;if(!i||i.x===null||i.z===null||performance.now()-this.orient<1e3||Math.hypot(i.x,i.y,i.z)<1)return;let r=this.grav?.18:1,s=this.grav=this.grav||{x:0,y:0,z:0};for(let n of["x","y","z"])s[n]+=(i[n]*t-s[n])*r;this.mediu(sf(s.x,s.y,s.z,af()).rol)})}for(let t=0;t<12&&!this.temSensor();t++)await new Promise(a=>setTimeout(a,100));return this.temSensor()}mediu(t){let a=performance.now(),i=!this.ativo||a-this.ultimo>1500;this.rol=t,this.ultimo=a,this.ativo=!0,i&&(this.z0=t)}calibrar(){this.z0=this.rol,this.x=0}ler(t){let a;if(this.dir)a=this.dir;else if(this.temSensor()){let i=this.rol-this.z0,r=R.zonaMorta;a=Math.abs(i)<r?0:(i-Math.sign(i)*r)/R[Rv[this.faixa]]}else if(this.arrasto)a=this.arrasto.dx/90;else{let i=this.tecla;a=(i.arrowright||i.d||0)-(i.arrowleft||i.a||0)}return this.x+=(rf(a)-this.x)*Math.min(1,t*(this.temSensor()&&!this.dir?R.suaveSensor:R.suaveTecla)),this}};var K={};hv(K,{AdditiveBlending:()=>Tn,BackSide:()=>_a,BufferAttribute:()=>ta,BufferGeometry:()=>da,ClampToEdgeWrapping:()=>Sa,Color:()=>ze,ColorManagement:()=>Ye,CustomBlending:()=>Um,CylinderGeometry:()=>o_,DoubleSide:()=>Ua,DynamicDrawUsage:()=>vl,Float32BufferAttribute:()=>It,FrontSide:()=>Vi,GLTFLoader:()=>Nu,Group:()=>nr,HalfFloatType:()=>Oa,IcosahedronGeometry:()=>l_,InstancedBufferAttribute:()=>Or,InstancedMesh:()=>xl,LineSegments:()=>wg,LinearFilter:()=>Ut,LinearMipmapLinearFilter:()=>Hi,LinearSRGBColorSpace:()=>ua,Matrix4:()=>Je,Mesh:()=>Ra,MeshoptDecoder:()=>Du,NoBlending:()=>Ur,NoColorSpace:()=>Qa,NoToneMapping:()=>Ha,NormalBlending:()=>or,OctahedronGeometry:()=>c_,OneFactor:()=>Im,OneMinusSrcAlphaFactor:()=>ou,PerspectiveCamera:()=>ha,PlaneGeometry:()=>Dn,Points:()=>Ag,Quaternion:()=>yi,REVISION:()=>Lv,RawShaderMaterial:()=>Bg,RepeatWrapping:()=>_i,Scene:()=>_u,ShaderMaterial:()=>ii,SphereGeometry:()=>h_,Texture:()=>aa,TextureLoader:()=>Ml,UnsignedByteType:()=>Aa,Vector2:()=>qe,Vector3:()=>j,Vector4:()=>ct,WebGLRenderTarget:()=>Fa,WebGLRenderer:()=>Pu});var Lv="188",Pv=0,nf=1,Nv=2,Yo=1,Dv=2,vn=3,Vi=0,_a=1,Ua=2,Ur=0,or=1,Tn=2,of=3,lf=4,Um=5,gs=100,Uv=101,Iv=102,Fv=103,Ov=104,kv=200,Im=201,Bv=202,zv=203,Fm=204,ou=205,Gv=206,Vv=207,Hv=208,qv=209,jv=210,Wv=211,Xv=212,Kv=213,Jv=214,vh=0,bh=1,_h=2,wn=3,xh=4,Mh=5,yh=6,Th=7,Om=0,$v=1,Yv=2,Ha=0,km=1,Bm=2,zm=3,Gm=4,Vm=5,Hm=6,qm=7,cf="attached",Zv="detached",jm=300,lr=301,Ir=302,Zo=303,Qo=304,_i=1e3,Sa=1001,ol=1002,Tt=1003,el=1004,wh=1005,Ut=1006,Wm=1007,Hi=1008,Aa=1009,Xm=1010,Km=1011,En=1012,lu=1013,xi=1014,Ia=1015,Oa=1016,cu=1017,hu=1018,ys=1020,Jm=35902,$m=35899,Ym=1021,Zm=1022,ei=1023,qi=1026,Bi=1027,uu=1028,du=1029,Fr=1030,pu=1031,fu=1033,tl=33776,al=33777,il=33778,rl=33779,Eh=35840,Ah=35841,Sh=35842,Rh=35843,Ch=36196,Lh=37492,Ph=37496,Nh=37488,Dh=37489,ll=37490,Uh=37491,Ih=37808,Fh=37809,Oh=37810,kh=37811,Bh=37812,zh=37813,Gh=37814,Vh=37815,Hh=37816,qh=37817,jh=37818,Wh=37819,Xh=37820,Kh=37821,Jh=36492,$h=36494,Yh=36495,Zh=36283,Qh=36284,cl=36285,eu=36286,An=2300,Sn=2301,Oc=2302,hf=2303,uf=2400,df=2401,pf=2402,Qv=2500,eb=0,Qm=1,tu=2,tb=3200,au=0,ab=1,Qa="",ea="srgb",ua="srgb-linear",hl="linear",ht="srgb",kc=7680,ib=519,rb=512,sb=513,nb=514,eg=515,ob=516,lb=517,tg=518,ag=519,ig=35044,vl=35048,ff="300 es",ti=2e3,Rn=2001;function cb(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var hb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hb.Float16Array=Float16Array);function ub(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Cn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function db(){let e=Cn("canvas");return e.style.display="block",e}var mf={},Ts=null;function ul(...e){let t="THREE."+e.shift();Ts?Ts("log",t,...e):console.log(t,...e)}function rg(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let a=e[1];a&&a.isStackTrace?e[0]+=" "+a.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ne(...e){e=rg(e);let t="THREE."+e.shift();if(Ts)Ts("warn",t,...e);else{let a=e[0];a&&a.isStackTrace?console.warn(a.getError(t)):console.warn(t,...e)}}function He(...e){e=rg(e);let t="THREE."+e.shift();if(Ts)Ts("error",t,...e);else{let a=e[0];a&&a.isStackTrace?console.error(a.getError(t)):console.error(t,...e)}}function ai(...e){let t=e.join(" ");t in mf||(mf[t]=!0,Ne(...e))}function pb(e,t,a){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:i()}}setTimeout(s,a)})}var fb={[vh]:vh,[_h]:yh,[xh]:xh,[wn]:Mh,[bh]:bh,[yh]:_h,[Th]:Th,[Mh]:wn},kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let i=a[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let i=a.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},la=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,xn=Math.PI/180,ws=180/Math.PI;function Mi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(la[e&255]+la[e>>8&255]+la[e>>16&255]+la[e>>24&255]+"-"+la[t&255]+la[t>>8&255]+"-"+la[t>>16&15|64]+la[t>>24&255]+"-"+la[a&63|128]+la[a>>8&255]+"-"+la[a>>16&255]+la[a>>24&255]+la[i&255]+la[i>>8&255]+la[i>>16&255]+la[i>>24&255]).toLowerCase()}function et(e,t,a){return Math.max(t,Math.min(a,e))}function mu(e,t){return(e%t+t)%t}function mb(e,t,a,i,r){return i+(e-t)*(r-i)/(a-t)}function gb(e,t,a){return e!==t?(a-e)/(t-e):0}function Mn(e,t,a){return(1-a)*e+a*t}function vb(e,t,a,i){return Mn(e,t,1-Math.exp(-a*i))}function bb(e,t=1){return t-Math.abs(mu(e,t*2)-t)}function _b(e,t,a){return e<=t?0:e>=a?1:(e=(e-t)/(a-t),e*e*(3-2*e))}function xb(e,t,a){return e<=t?0:e>=a?1:(e=(e-t)/(a-t),e*e*e*(e*(e*6-15)+10))}function Mb(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yb(e,t){return e+Math.random()*(t-e)}function Tb(e){return e*(.5-Math.random())}function wb(e){e!==void 0&&(gf=e);let t=gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eb(e){return e*xn}function Ab(e){return e*ws}function Sb(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Rb(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function dl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Cb(e,t,a,i,r){let s=Math.cos,n=Math.sin,o=s(a/2),l=n(a/2),c=s((t+i)/2),h=n((t+i)/2),u=s((t-i)/2),d=n((t-i)/2),p=s((i-t)/2),m=n((i-t)/2);switch(r){case"XYX":e.set(o*h,l*u,l*d,o*c);break;case"YZY":e.set(l*d,o*h,l*u,o*c);break;case"ZXZ":e.set(l*u,l*d,o*h,o*c);break;case"XZX":e.set(o*h,l*m,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*m,o*c);break;case"ZYZ":e.set(l*m,l*p,o*h,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function bl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let a=bl(t);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/a,-1)}function vu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let a=bl(t);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*a)}var Lb={DEG2RAD:xn,RAD2DEG:ws,generateUUID:Mi,clamp:et,euclideanModulo:mu,mapLinear:mb,inverseLerp:gb,lerp:Mn,damp:vb,pingpong:bb,smoothstep:_b,smootherstep:xb,randInt:Mb,randFloat:yb,randFloatSpread:Tb,seededRandom:wb,degToRad:Eb,radToDeg:Ab,isPowerOfTwo:Sb,ceilPowerOfTwo:Rb,floorPowerOfTwo:dl,setQuaternionFromProperEuler:Cb,normalize:vu,denormalize:gu},sg=class{constructor(t=0,a=0){this.x=t,this.y=a}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,a){return this.x=t,this.y=a,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let a=this.x,i=this.y,r=t.elements;return this.x=r[0]*a+r[3]*i+r[6],this.y=r[1]*a+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,a){return this.x=et(this.x,t.x,a.x),this.y=et(this.y,t.y,a.y),this}clampScalar(t,a){return this.x=et(this.x,t,a),this.y=et(this.y,t,a),this}clampLength(t,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let i=this.dot(t)/a;return Math.acos(et(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,i=this.y-t.y;return a*a+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this}lerpVectors(t,a,i){return this.x=t.x+(a.x-t.x)*i,this.y=t.y+(a.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this}rotateAround(t,a){let i=Math.cos(a),r=Math.sin(a),s=this.x-t.x,n=this.y-t.y;return this.x=s*i-n*r+t.x,this.y=s*r+n*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sg.prototype.isVector2=!0;var qe=sg,yi=class{constructor(e=0,t=0,a=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=i}static slerpFlat(e,t,a,i,r,s,n){let o=a[i+0],l=a[i+1],c=a[i+2],h=a[i+3],u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(h!==m||o!==u||l!==d||c!==p){let v=o*u+l*d+c*p+h*m;v<0&&(u=-u,d=-d,p=-p,m=-m,v=-v);let g=1-n;if(v<.9995){let f=Math.acos(v),_=Math.sin(f);g=Math.sin(g*f)/_,n=Math.sin(n*f)/_,o=o*g+u*n,l=l*g+d*n,c=c*g+p*n,h=h*g+m*n}else{o=o*g+u*n,l=l*g+d*n,c=c*g+p*n,h=h*g+m*n;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,a,i,r,s){let n=a[i],o=a[i+1],l=a[i+2],c=a[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return e[t]=n*p+c*h+o*d-l*u,e[t+1]=o*p+c*u+l*h-n*d,e[t+2]=l*p+c*d+n*u-o*h,e[t+3]=c*p-n*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,i){return this._x=e,this._y=t,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,i=e._y,r=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(a/2),c=n(i/2),h=n(r/2),u=o(a/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,i=Math.sin(a);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],i=t[4],r=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=a+n+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(r-l)*d,this._z=(s-i)*d}else if(a>n&&a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+s)/d,this._z=(r+l)/d}else if(n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(r-l)/d,this._x=(i+s)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-a-n);this._w=(s-i)/d,this._x=(r+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let i=Math.min(1,t/a);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,n=t._x,o=t._y,l=t._z,c=t._w;return this._x=a*c+s*n+i*l-r*o,this._y=i*c+s*o+r*n-a*l,this._z=r*c+s*l+a*o-i*n,this._w=s*c-a*n-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,n=this.dot(e);n<0&&(a=-a,i=-i,r=-r,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+a*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+a*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ng=class{constructor(t=0,a=0,i=0){this.x=t,this.y=a,this.z=i}set(t,a,i){return i===void 0&&(i=this.z),this.x=t,this.y=a,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,a){return this.x=t.x*a.x,this.y=t.y*a.y,this.z=t.z*a.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,a){return this.applyQuaternion(vf.setFromAxisAngle(t,a))}applyMatrix3(t){let a=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*a+s[3]*i+s[6]*r,this.y=s[1]*a+s[4]*i+s[7]*r,this.z=s[2]*a+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let a=this.x,i=this.y,r=this.z,s=t.elements,n=1/(s[3]*a+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*a+s[4]*i+s[8]*r+s[12])*n,this.y=(s[1]*a+s[5]*i+s[9]*r+s[13])*n,this.z=(s[2]*a+s[6]*i+s[10]*r+s[14])*n,this}applyQuaternion(t){let a=this.x,i=this.y,r=this.z,s=t.x,n=t.y,o=t.z,l=t.w,c=2*(n*r-o*i),h=2*(o*a-s*r),u=2*(s*i-n*a);return this.x=a+l*c+n*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-n*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let a=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*a+s[4]*i+s[8]*r,this.y=s[1]*a+s[5]*i+s[9]*r,this.z=s[2]*a+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,a){return this.x=et(this.x,t.x,a.x),this.y=et(this.y,t.y,a.y),this.z=et(this.z,t.z,a.z),this}clampScalar(t,a){return this.x=et(this.x,t,a),this.y=et(this.y,t,a),this.z=et(this.z,t,a),this}clampLength(t,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this}lerpVectors(t,a,i){return this.x=t.x+(a.x-t.x)*i,this.y=t.y+(a.y-t.y)*i,this.z=t.z+(a.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,a){let i=t.x,r=t.y,s=t.z,n=a.x,o=a.y,l=a.z;return this.x=r*l-s*o,this.y=s*n-i*l,this.z=i*o-r*n,this}projectOnVector(t){let a=t.lengthSq();if(a===0)return this.set(0,0,0);let i=t.dot(this)/a;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;let i=this.dot(t)/a;return Math.acos(et(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let a=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return a*a+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,a,i){let r=Math.sin(a)*t;return this.x=r*Math.sin(i),this.y=Math.cos(a)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,a,i){return this.x=t*Math.sin(a),this.y=i,this.z=t*Math.cos(a),this}setFromMatrixPosition(t){let a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(t){let a=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=a,this.y=i,this.z=r,this}setFromMatrixColumn(t,a){return this.fromArray(t.elements,a*4)}setFromMatrix3Column(t,a){return this.fromArray(t.elements,a*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,a=Math.random()*2-1,i=Math.sqrt(1-a*a);return this.x=i*Math.cos(t),this.y=a,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ng.prototype.isVector3=!0;var j=ng,Bc=new j,vf=new yi,og=class{constructor(t,a,i,r,s,n,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,a,i,r,s,n,o,l,c)}set(t,a,i,r,s,n,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=a,h[4]=s,h[5]=l,h[6]=i,h[7]=n,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let a=this.elements,i=t.elements;return a[0]=i[0],a[1]=i[1],a[2]=i[2],a[3]=i[3],a[4]=i[4],a[5]=i[5],a[6]=i[6],a[7]=i[7],a[8]=i[8],this}extractBasis(t,a,i){return t.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let a=t.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let i=t.elements,r=a.elements,s=this.elements,n=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],g=r[3],f=r[6],_=r[1],y=r[4],x=r[7],A=r[2],T=r[5],b=r[8];return s[0]=n*v+o*_+l*A,s[3]=n*g+o*y+l*T,s[6]=n*f+o*x+l*b,s[1]=c*v+h*_+u*A,s[4]=c*g+h*y+u*T,s[7]=c*f+h*x+u*b,s[2]=d*v+p*_+m*A,s[5]=d*g+p*y+m*T,s[8]=d*f+p*x+m*b,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[3]*=t,a[6]*=t,a[1]*=t,a[4]*=t,a[7]*=t,a[2]*=t,a[5]*=t,a[8]*=t,this}determinant(){let t=this.elements,a=t[0],i=t[1],r=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return a*n*h-a*o*c-i*s*h+i*o*l+r*s*c-r*n*l}invert(){let t=this.elements,a=t[0],i=t[1],r=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*n-o*c,d=o*l-h*s,p=c*s-n*l,m=a*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(o*i-r*n)*v,t[3]=d*v,t[4]=(h*a-r*l)*v,t[5]=(r*s-o*a)*v,t[6]=p*v,t[7]=(i*l-c*a)*v,t[8]=(n*a-i*s)*v,this}transpose(){let t,a=this.elements;return t=a[1],a[1]=a[3],a[3]=t,t=a[2],a[2]=a[6],a[6]=t,t=a[5],a[5]=a[7],a[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let a=this.elements;return t[0]=a[0],t[1]=a[3],t[2]=a[6],t[3]=a[1],t[4]=a[4],t[5]=a[7],t[6]=a[2],t[7]=a[5],t[8]=a[8],this}setUvTransform(t,a,i,r,s,n,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*n+c*o)+n+t,-r*c,r*l,-r*(-c*n+l*o)+o+a,0,0,1),this}scale(t,a){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,a)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,a){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,a)),this}makeTranslation(t,a){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,a,0,0,1),this}makeRotation(t){let a=Math.cos(t),i=Math.sin(t);return this.set(a,-i,0,i,a,0,0,0,1),this}makeScale(t,a){return this.set(t,0,0,0,a,0,0,0,1),this}equals(t){let a=this.elements,i=t.elements;for(let r=0;r<9;r++)if(a[r]!==i[r])return!1;return!0}fromArray(t,a=0){for(let i=0;i<9;i++)this.elements[i]=t[i+a];return this}toArray(t=[],a=0){let i=this.elements;return t[a]=i[0],t[a+1]=i[1],t[a+2]=i[2],t[a+3]=i[3],t[a+4]=i[4],t[a+5]=i[5],t[a+6]=i[6],t[a+7]=i[7],t[a+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};og.prototype.isMatrix3=!0;var Xe=og,zc=new Xe,bf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pb(){let e={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(r,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===ht&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ht&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qa?hl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,n){return r.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ua]:{primaries:t,whitePoint:i,transfer:hl,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ea},outputColorSpaceConfig:{drawingBufferColorSpace:ea}},[ea]:{primaries:t,whitePoint:i,transfer:ht,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ea}}}),e}var Ye=Pb();function Gi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function xs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var as,Nb=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{as===void 0&&(as=Cn("canvas")),as.width=e.width,as.height=e.height;let i=as.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),a=as}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cn("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let i=a.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Gi(r[s]/255)*255;return a.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(Gi(t[a]/255)*255):t[a]=Gi(t[a]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Db=0,bu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,n=i.length;s<n;s++)i[s].isDataTexture?r.push(Gc(i[s].image)):r.push(Gc(i[s]))}else r=Gc(i);a.url=r}return t||(e.images[this.uuid]=a),a}};function Gc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Nb.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Ub=0,Vc=new j,aa=class sl extends kr{constructor(t=sl.DEFAULT_IMAGE,a=sl.DEFAULT_MAPPING,i=Sa,r=Sa,s=Ut,n=Hi,o=ei,l=Aa,c=sl.DEFAULT_ANISOTROPY,h=Qa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Mi(),this.name="",this.source=new bu(t),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=n,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let a in t){let i=t[a];if(i===void 0){Ne(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let r=this[a];if(r===void 0){Ne(`Texture.setValues(): property '${a}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[a]=i}}toJSON(t){let a=t===void 0||typeof t=="string";if(!a&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),a||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case Sa:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case Sa:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};aa.DEFAULT_IMAGE=null;aa.DEFAULT_MAPPING=jm;aa.DEFAULT_ANISOTROPY=1;var lg=class{constructor(t=0,a=0,i=0,r=1){this.x=t,this.y=a,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,a,i,r){return this.x=t,this.y=a,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this.w=t.w+a.w,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this.w+=t.w*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this.w=t.w-a.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let a=this.x,i=this.y,r=this.z,s=this.w,n=t.elements;return this.x=n[0]*a+n[4]*i+n[8]*r+n[12]*s,this.y=n[1]*a+n[5]*i+n[9]*r+n[13]*s,this.z=n[2]*a+n[6]*i+n[10]*r+n[14]*s,this.w=n[3]*a+n[7]*i+n[11]*r+n[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let a=et(t.w,-1,1);this.w=2*Math.acos(a);let i=Math.sqrt(1-a*a);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let a,i,r,s,n=t.elements,o=n[0],l=n[4],c=n[8],h=n[1],u=n[5],d=n[9],p=n[2],m=n[6],v=n[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+m)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let f=(o+1)/2,_=(u+1)/2,y=(v+1)/2,x=(l+h)/4,A=(c+p)/4,T=(d+m)/4;return f>_&&f>y?f<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(f),r=x/i,s=A/i):_>y?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=x/r,s=T/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=A/s,r=T/s),this.set(i,r,s,a),this}let g=Math.sqrt((m-d)*(m-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(m-d)/g,this.y=(c-p)/g,this.z=(h-l)/g,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,a){return this.x=et(this.x,t.x,a.x),this.y=et(this.y,t.y,a.y),this.z=et(this.z,t.z,a.z),this.w=et(this.w,t.w,a.w),this}clampScalar(t,a){return this.x=et(this.x,t,a),this.y=et(this.y,t,a),this.z=et(this.z,t,a),this.w=et(this.w,t,a),this}clampLength(t,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this.w+=(t.w-this.w)*a,this}lerpVectors(t,a,i){return this.x=t.x+(a.x-t.x)*i,this.y=t.y+(a.y-t.y)*i,this.z=t.z+(a.z-t.z)*i,this.w=t.w+(a.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this.w=t[a+3],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t[a+3]=this.w,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this.w=t.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lg.prototype.isVector4=!0;var ct=lg,Ib=class extends kr{constructor(e=1,t=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=a.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=a.count;for(let r=0;r<i;r++)this.textures[r]=new aa({width:e,height:t,depth:a.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let r=0,s=this.textures.length;r<s;r++){let n=this.textures[r],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=a,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=a),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,a=e.textures.length;t<a;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new bu(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class extends Ib{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}},cg=class extends aa{constructor(e=null,t=1,a=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fb=class extends aa{constructor(e=null,t=1,a=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hg=class ug{constructor(t,a,i,r,s,n,o,l,c,h,u,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,a,i,r,s,n,o,l,c,h,u,d,p,m,v,g)}set(t,a,i,r,s,n,o,l,c,h,u,d,p,m,v,g){let f=this.elements;return f[0]=t,f[4]=a,f[8]=i,f[12]=r,f[1]=s,f[5]=n,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ug().fromArray(this.elements)}copy(t){let a=this.elements,i=t.elements;return a[0]=i[0],a[1]=i[1],a[2]=i[2],a[3]=i[3],a[4]=i[4],a[5]=i[5],a[6]=i[6],a[7]=i[7],a[8]=i[8],a[9]=i[9],a[10]=i[10],a[11]=i[11],a[12]=i[12],a[13]=i[13],a[14]=i[14],a[15]=i[15],this}copyPosition(t){let a=this.elements,i=t.elements;return a[12]=i[12],a[13]=i[13],a[14]=i[14],this}setFromMatrix3(t){let a=t.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(t,a,i){return this.determinantAffine()===0?(t.set(1,0,0),a.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,a,i){return this.set(t.x,a.x,i.x,0,t.y,a.y,i.y,0,t.z,a.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let a=this.elements,i=t.elements,r=1/is.setFromMatrixColumn(t,0).length(),s=1/is.setFromMatrixColumn(t,1).length(),n=1/is.setFromMatrixColumn(t,2).length();return a[0]=i[0]*r,a[1]=i[1]*r,a[2]=i[2]*r,a[3]=0,a[4]=i[4]*s,a[5]=i[5]*s,a[6]=i[6]*s,a[7]=0,a[8]=i[8]*n,a[9]=i[9]*n,a[10]=i[10]*n,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(t){let a=this.elements,i=t.x,r=t.y,s=t.z,n=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=n*h,p=n*u,m=o*h,v=o*u;a[0]=l*h,a[4]=-l*u,a[8]=c,a[1]=p+m*c,a[5]=d-v*c,a[9]=-o*l,a[2]=v-d*c,a[6]=m+p*c,a[10]=n*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;a[0]=d+v*o,a[4]=m*o-p,a[8]=n*c,a[1]=n*u,a[5]=n*h,a[9]=-o,a[2]=p*o-m,a[6]=v+d*o,a[10]=n*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;a[0]=d-v*o,a[4]=-n*u,a[8]=m+p*o,a[1]=p+m*o,a[5]=n*h,a[9]=v-d*o,a[2]=-n*c,a[6]=o,a[10]=n*l}else if(t.order==="ZYX"){let d=n*h,p=n*u,m=o*h,v=o*u;a[0]=l*h,a[4]=m*c-p,a[8]=d*c+v,a[1]=l*u,a[5]=v*c+d,a[9]=p*c-m,a[2]=-c,a[6]=o*l,a[10]=n*l}else if(t.order==="YZX"){let d=n*l,p=n*c,m=o*l,v=o*c;a[0]=l*h,a[4]=v-d*u,a[8]=m*u+p,a[1]=u,a[5]=n*h,a[9]=-o*h,a[2]=-c*h,a[6]=p*u+m,a[10]=d-v*u}else if(t.order==="XZY"){let d=n*l,p=n*c,m=o*l,v=o*c;a[0]=l*h,a[4]=-u,a[8]=c*h,a[1]=d*u+v,a[5]=n*h,a[9]=p*u-m,a[2]=m*u-p,a[6]=o*h,a[10]=v*u+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ob,t,kb)}lookAt(t,a,i){let r=this.elements;return Na.subVectors(t,a),Na.lengthSq()===0&&(Na.z=1),Na.normalize(),Qi.crossVectors(i,Na),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Na.x+=1e-4:Na.z+=1e-4,Na.normalize(),Qi.crossVectors(i,Na)),Qi.normalize(),_o.crossVectors(Na,Qi),r[0]=Qi.x,r[4]=_o.x,r[8]=Na.x,r[1]=Qi.y,r[5]=_o.y,r[9]=Na.y,r[2]=Qi.z,r[6]=_o.z,r[10]=Na.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let i=t.elements,r=a.elements,s=this.elements,n=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],_=i[3],y=i[7],x=i[11],A=i[15],T=r[0],b=r[4],M=r[8],L=r[12],F=r[1],k=r[5],H=r[9],N=r[13],I=r[2],G=r[6],Z=r[10],q=r[14],ae=r[3],$=r[7],Q=r[11],xe=r[15];return s[0]=n*T+o*F+l*I+c*ae,s[4]=n*b+o*k+l*G+c*$,s[8]=n*M+o*H+l*Z+c*Q,s[12]=n*L+o*N+l*q+c*xe,s[1]=h*T+u*F+d*I+p*ae,s[5]=h*b+u*k+d*G+p*$,s[9]=h*M+u*H+d*Z+p*Q,s[13]=h*L+u*N+d*q+p*xe,s[2]=m*T+v*F+g*I+f*ae,s[6]=m*b+v*k+g*G+f*$,s[10]=m*M+v*H+g*Z+f*Q,s[14]=m*L+v*N+g*q+f*xe,s[3]=_*T+y*F+x*I+A*ae,s[7]=_*b+y*k+x*G+A*$,s[11]=_*M+y*H+x*Z+A*Q,s[15]=_*L+y*N+x*q+A*xe,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[4]*=t,a[8]*=t,a[12]*=t,a[1]*=t,a[5]*=t,a[9]*=t,a[13]*=t,a[2]*=t,a[6]*=t,a[10]*=t,a[14]*=t,a[3]*=t,a[7]*=t,a[11]*=t,a[15]*=t,this}determinant(){let t=this.elements,a=t[0],i=t[4],r=t[8],s=t[12],n=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15],_=l*p-c*d,y=o*p-c*u,x=o*d-l*u,A=n*p-c*h,T=n*d-l*h,b=n*u-o*h;return a*(v*_-g*y+f*x)-i*(m*_-g*A+f*T)+r*(m*y-v*A+f*b)-s*(m*x-v*T+g*b)}determinantAffine(){let t=this.elements,a=t[0],i=t[4],r=t[8],s=t[1],n=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return a*(n*h-o*c)-i*(s*h-o*l)+r*(s*c-n*l)}transpose(){let t=this.elements,a;return a=t[1],t[1]=t[4],t[4]=a,a=t[2],t[2]=t[8],t[8]=a,a=t[6],t[6]=t[9],t[9]=a,a=t[3],t[3]=t[12],t[12]=a,a=t[7],t[7]=t[13],t[13]=a,a=t[11],t[11]=t[14],t[14]=a,this}setPosition(t,a,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=a,r[14]=i),this}invert(){let t=this.elements,a=t[0],i=t[1],r=t[2],s=t[3],n=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],_=a*o-i*n,y=a*l-r*n,x=a*c-s*n,A=i*l-r*o,T=i*c-s*o,b=r*c-s*l,M=h*v-u*m,L=h*g-d*m,F=h*f-p*m,k=u*g-d*v,H=u*f-p*v,N=d*f-p*g,I=_*N-y*H+x*k+A*F-T*L+b*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return t[0]=(o*N-l*H+c*k)*G,t[1]=(r*H-i*N-s*k)*G,t[2]=(v*b-g*T+f*A)*G,t[3]=(d*T-u*b-p*A)*G,t[4]=(l*F-n*N-c*L)*G,t[5]=(a*N-r*F+s*L)*G,t[6]=(g*x-m*b-f*y)*G,t[7]=(h*b-d*x+p*y)*G,t[8]=(n*H-o*F+c*M)*G,t[9]=(i*F-a*H-s*M)*G,t[10]=(m*T-v*x+f*_)*G,t[11]=(u*x-h*T-p*_)*G,t[12]=(o*L-n*k-l*M)*G,t[13]=(a*k-i*L+r*M)*G,t[14]=(v*y-m*A-g*_)*G,t[15]=(h*A-u*y+d*_)*G,this}scale(t){let a=this.elements,i=t.x,r=t.y,s=t.z;return a[0]*=i,a[4]*=r,a[8]*=s,a[1]*=i,a[5]*=r,a[9]*=s,a[2]*=i,a[6]*=r,a[10]*=s,a[3]*=i,a[7]*=r,a[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(a,i,r))}makeTranslation(t,a,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,a,0,0,1,i,0,0,0,1),this}makeRotationX(t){let a=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,a,-i,0,0,i,a,0,0,0,0,1),this}makeRotationY(t){let a=Math.cos(t),i=Math.sin(t);return this.set(a,0,i,0,0,1,0,0,-i,0,a,0,0,0,0,1),this}makeRotationZ(t){let a=Math.cos(t),i=Math.sin(t);return this.set(a,-i,0,0,i,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,a){let i=Math.cos(a),r=Math.sin(a),s=1-i,n=t.x,o=t.y,l=t.z,c=s*n,h=s*o;return this.set(c*n+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*n,0,c*l-r*o,h*l+r*n,s*l*l+i,0,0,0,0,1),this}makeScale(t,a,i){return this.set(t,0,0,0,0,a,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,a,i,r,s,n){return this.set(1,i,s,0,t,1,n,0,a,r,1,0,0,0,0,1),this}compose(t,a,i){let r=this.elements,s=a._x,n=a._y,o=a._z,l=a._w,c=s+s,h=n+n,u=o+o,d=s*c,p=s*h,m=s*u,v=n*h,g=n*u,f=o*u,_=l*c,y=l*h,x=l*u,A=i.x,T=i.y,b=i.z;return r[0]=(1-(v+f))*A,r[1]=(p+x)*A,r[2]=(m-y)*A,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(d+f))*T,r[6]=(g+_)*T,r[7]=0,r[8]=(m+y)*b,r[9]=(g-_)*b,r[10]=(1-(d+v))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,a,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),a.identity(),this;let n=is.set(r[0],r[1],r[2]).length(),o=is.set(r[4],r[5],r[6]).length(),l=is.set(r[8],r[9],r[10]).length();s<0&&(n=-n),Ja.copy(this);let c=1/n,h=1/o,u=1/l;return Ja.elements[0]*=c,Ja.elements[1]*=c,Ja.elements[2]*=c,Ja.elements[4]*=h,Ja.elements[5]*=h,Ja.elements[6]*=h,Ja.elements[8]*=u,Ja.elements[9]*=u,Ja.elements[10]*=u,a.setFromRotationMatrix(Ja),i.x=n,i.y=o,i.z=l,this}makePerspective(t,a,i,r,s,n,o=ti,l=!1){let c=this.elements,h=2*s/(a-t),u=2*s/(i-r),d=(a+t)/(a-t),p=(i+r)/(i-r),m,v;if(l)m=s/(n-s),v=n*s/(n-s);else if(o===ti)m=-(n+s)/(n-s),v=-2*n*s/(n-s);else if(o===Rn)m=-n/(n-s),v=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,a,i,r,s,n,o=ti,l=!1){let c=this.elements,h=2/(a-t),u=2/(i-r),d=-(a+t)/(a-t),p=-(i+r)/(i-r),m,v;if(l)m=1/(n-s),v=n/(n-s);else if(o===ti)m=-2/(n-s),v=-(n+s)/(n-s);else if(o===Rn)m=-1/(n-s),v=-s/(n-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let a=this.elements,i=t.elements;for(let r=0;r<16;r++)if(a[r]!==i[r])return!1;return!0}fromArray(t,a=0){for(let i=0;i<16;i++)this.elements[i]=t[i+a];return this}toArray(t=[],a=0){let i=this.elements;return t[a]=i[0],t[a+1]=i[1],t[a+2]=i[2],t[a+3]=i[3],t[a+4]=i[4],t[a+5]=i[5],t[a+6]=i[6],t[a+7]=i[7],t[a+8]=i[8],t[a+9]=i[9],t[a+10]=i[10],t[a+11]=i[11],t[a+12]=i[12],t[a+13]=i[13],t[a+14]=i[14],t[a+15]=i[15],t}};hg.prototype.isMatrix4=!0;var Je=hg,is=new j,Ja=new Je,Ob=new j(0,0,0),kb=new j(1,1,1),Qi=new j,_o=new j,Na=new j,xf=new Je,Mf=new yi,Es=class dg{constructor(t=0,a=0,i=0,r=dg.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=a,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,a,i,r=this._order){return this._x=t,this._y=a,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,a=this._order,i=!0){let r=t.elements,s=r[0],n=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(a){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-n,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,a,i){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,a,i)}setFromVector3(t,a=this._order){return this.set(t.x,t.y,t.z,a)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var pg=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bb=0,yf=new j,rs=new yi,Di=new Je,xo=new j,nn=new j,zb=new j,Gb=new yi,Tf=new j(1,0,0),wf=new j(0,1,0),Ef=new j(0,0,1),Af={type:"added"},Vb={type:"removed"},ss={type:"childadded",child:null},Hc={type:"childremoved",child:null},qc=!0,jc=!0,ia=class fg extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fg.DEFAULT_UP.clone();let t=new j,a=new Es,i=new yi,r=new j(1,1,1);function s(){i.setFromEuler(a,!1)}function n(){a.setFromQuaternion(i,void 0,!1)}a._onChange(s),i._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Xe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=qc,this.matrixWorldAutoUpdate=jc,this.matrixWorldNeedsUpdate=!1,this.layers=new pg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,a){this.quaternion.setFromAxisAngle(t,a)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,a){return rs.setFromAxisAngle(t,a),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,a){return rs.setFromAxisAngle(t,a),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Ef,t)}translateOnAxis(t,a){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(a)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,a,i){t.isVector3?xo.copy(t):xo.set(t,a,i);let r=this.parent;this.updateWorldMatrix(!0,!1),nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(nn,xo,this.up):Di.lookAt(xo,nn,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(Di),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return t===this?(He("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),ss.child=t,this.dispatchEvent(ss),ss.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let a=this.children.indexOf(t);return a!==-1&&(t.parent=null,this.children.splice(a,1),t.dispatchEvent(Vb),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,a){if(this[t]===a)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(t,a);if(s!==void 0)return s}}getObjectsByProperty(t,a,i=[]){this[t]===a&&i.push(this);let r=this.children;for(let s=0,n=r.length;s<n;s++)r[s].getObjectsByProperty(t,a,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,t,zb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,Gb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return t.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].traverseVisible(t)}traverseAncestors(t){let a=this.parent;a!==null&&(t(a),a.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let a=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=a-s[0]*a-s[4]*i-s[8]*r,s[13]+=i-s[1]*a-s[5]*i-s[9]*r,s[14]+=r-s[2]*a-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].updateMatrixWorld(t)}updateWorldMatrix(t,a,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),a===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let a=t===void 0||typeof t=="string",i={};a&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(a){let o=n(t.geometries),l=n(t.materials),c=n(t.textures),h=n(t.images),u=n(t.shapes),d=n(t.skeletons),p=n(t.animations),m=n(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function n(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,a=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),a===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc=t}};ia.DEFAULT_UP=new j(0,1,0);var nr=class extends ia{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hb={type:"move"},Wc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let i=null,r=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,a),g=this._getHandJoint(l,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(i=t.getPose(e.targetRaySpace,a),i===null&&r!==null&&(i=r),i!==null&&(n.matrix.fromArray(i.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,i.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(i.linearVelocity)):n.hasLinearVelocity=!1,i.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(i.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Hb)))}return n!==null&&(n.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new nr;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$a={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Xc(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*6*(2/3-a):e}var ze=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ea){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,a,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=a,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,a,i=Ye.workingColorSpace){if(e=mu(e,1),t=et(t,0,1),a=et(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=Xc(s,r,e+1/3),this.g=Xc(s,r,e),this.b=Xc(s,r,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=ea){function a(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],n=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return a(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ea){let a=mg[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ea){return Ye.workingToColorSpace(ca.copy(this),e),Math.round(et(ca.r*255,0,255))*65536+Math.round(et(ca.g*255,0,255))*256+Math.round(et(ca.b*255,0,255))}getHexString(e=ea){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(ca.copy(this),t);let a=ca.r,i=ca.g,r=ca.b,s=Math.max(a,i,r),n=Math.min(a,i,r),o,l,c=(n+s)/2;if(n===s)o=0,l=0;else{let h=s-n;switch(l=c<=.5?h/(s+n):h/(2-s-n),s){case a:o=(i-r)/h+(i<r?6:0);break;case i:o=(r-a)/h+2;break;case r:o=(a-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=ea){Ye.workingToColorSpace(ca.copy(this),e);let t=ca.r,a=ca.g,i=ca.b;return e!==ea?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(e,t,a){return this.getHSL($a),this.setHSL($a.h+e,$a.s+t,$a.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL($a),e.getHSL(Rr),$a.s===0&&($a.h=Rr.h),Rr.s===0&&(Rr.h=$a.h);let a=Mn($a.h,Rr.h,t),i=Mn($a.s,Rr.s,t),r=Mn($a.l,Rr.l,t);return this.setHSL(a,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*i,this.g=r[1]*t+r[4]*a+r[7]*i,this.b=r[2]*t+r[5]*a+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new ze;ze.NAMES=mg;var _u=class extends ia{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=new j,Ui=new j,Kc=new j,Ii=new j,ns=new j,os=new j,Sf=new j,Jc=new j,$c=new j,Yc=new j,Zc=new ct,Qc=new ct,eh=new ct,Rf=class vs{constructor(t=new j,a=new j,i=new j){this.a=t,this.b=a,this.c=i}static getNormal(t,a,i,r){r.subVectors(i,a),Ya.subVectors(t,a),r.cross(Ya);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,a,i,r,s){Ya.subVectors(r,a),Ui.subVectors(i,a),Kc.subVectors(t,a);let n=Ya.dot(Ya),o=Ya.dot(Ui),l=Ya.dot(Kc),c=Ui.dot(Ui),h=Ui.dot(Kc),u=n*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(n*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(t,a,i,r){return this.getBarycoord(t,a,i,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,a,i,r,s,n,o,l){return this.getBarycoord(t,a,i,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(n,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,a,i,r,s,n){return Zc.setScalar(0),Qc.setScalar(0),eh.setScalar(0),Zc.fromBufferAttribute(t,a),Qc.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,r),n.setScalar(0),n.addScaledVector(Zc,s.x),n.addScaledVector(Qc,s.y),n.addScaledVector(eh,s.z),n}static isFrontFacing(t,a,i,r){return Ya.subVectors(i,a),Ui.subVectors(t,a),Ya.cross(Ui).dot(r)<0}set(t,a,i){return this.a.copy(t),this.b.copy(a),this.c.copy(i),this}setFromPointsAndIndices(t,a,i,r){return this.a.copy(t[a]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,a,i,r){return this.a.fromBufferAttribute(t,a),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ya.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),Ya.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,a){return vs.getBarycoord(t,this.a,this.b,this.c,a)}getInterpolation(t,a,i,r,s){return vs.getInterpolation(t,this.a,this.b,this.c,a,i,r,s)}containsPoint(t){return vs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,a){let i=this.a,r=this.b,s=this.c,n,o;ns.subVectors(r,i),os.subVectors(s,i),Jc.subVectors(t,i);let l=ns.dot(Jc),c=os.dot(Jc);if(l<=0&&c<=0)return a.copy(i);$c.subVectors(t,r);let h=ns.dot($c),u=os.dot($c);if(h>=0&&u<=h)return a.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return n=l/(l-h),a.copy(i).addScaledVector(ns,n);Yc.subVectors(t,s);let p=ns.dot(Yc),m=os.dot(Yc);if(m>=0&&p<=m)return a.copy(s);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),a.copy(i).addScaledVector(os,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Sf.subVectors(s,r),o=(u-h)/(u-h+(p-m)),a.copy(r).addScaledVector(Sf,o);let f=1/(g+v+d);return n=v*f,o=d*f,a.copy(i).addScaledVector(ns,n).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(Za.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(Za.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=Za.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=r.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Za):Za.fromBufferAttribute(r,s),Za.applyMatrix4(e.matrixWorld),this.expandByPoint(Za);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Mo.copy(a.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Za),Za.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(on),yo.subVectors(this.max,on),ls.subVectors(e.a,on),cs.subVectors(e.b,on),hs.subVectors(e.c,on),!th(qb,ls,cs,hs,yo)))return!1;er.subVectors(cs,ls),tr.subVectors(hs,cs),Cr.subVectors(ls,hs);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Cr.z,Cr.y,er.z,0,-er.x,tr.z,0,-tr.x,Cr.z,0,-Cr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Cr.y,Cr.x,0];return th(t,ls,cs,hs,yo)?(To.crossVectors(er,tr),t=[To.x,To.y,To.z],th(t,ls,cs,hs,yo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Za).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Za).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new j,new j,new j,new j,new j,new j,new j,new j],Za=new j,Mo=new ji,ls=new j,cs=new j,hs=new j,er=new j,tr=new j,Cr=new j,on=new j,yo=new j,To=new j,Lr=new j,qb=[1,0,0,0,1,0,0,0,1];function th(e,t,a,i,r){for(let s=0,n=e.length-3;s<=n;s+=3){Lr.fromArray(e,s);let o=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=t.dot(Lr),c=a.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new j,wo=new qe,jb=0,ta=class extends kr{constructor(e,t,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=ig,this.updateRanges=[],this.gpuType=Ia,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[a+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,t,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=i,this}setXYZW(e,t,a,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.array)}},gg=class extends ta{constructor(e,t,a){super(new Uint16Array(e),t,a)}},vg=class extends ta{constructor(e,t,a){super(new Uint32Array(e),t,a)}},It=class extends ta{constructor(e,t,a){super(new Float32Array(e),t,a)}},Wb=new ji,ln=new j,ah=new j,Ti=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):Wb.setFromPoints(e).getCenter(a);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ln.subVectors(e,this.center);let t=ln.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),i=(a-this.radius)*.5;this.center.addScaledVector(ln,i/a),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ln.copy(e.center).add(ah)),this.expandByPoint(ln.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xb=0,Ga=new Je,ih=new ia,us=new j,Da=new ji,cn=new ji,pi=new j,Eo=new j,Ao=new j,da=class bg extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cb(t)?vg:gg)(t,1):this.index=t,this}setIndirect(t,a=0){return this.indirect=t,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,a){return this.attributes[t]=a,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,a,i=0){this.groups.push({start:t,count:a,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,a){this.drawRange.start=t,this.drawRange.count=a}applyMatrix4(t){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(t),a.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ga.makeRotationFromQuaternion(t),this.applyMatrix4(Ga),this}rotateX(t){return Ga.makeRotationX(t),this.applyMatrix4(Ga),this}rotateY(t){return Ga.makeRotationY(t),this.applyMatrix4(Ga),this}rotateZ(t){return Ga.makeRotationZ(t),this.applyMatrix4(Ga),this}translate(t,a,i){return Ga.makeTranslation(t,a,i),this.applyMatrix4(Ga),this}scale(t,a,i){return Ga.makeScale(t,a,i),this.applyMatrix4(Ga),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let a=this.getAttribute("position");if(a===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let n=t[r];i.push(n.x,n.y,n.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(t.length,a.count);for(let r=0;r<i;r++){let s=t[r];a.setXYZ(r,s.x,s.y,s.z||0)}t.length>a.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),a)for(let i=0,r=a.length;i<r;i++){let s=a[i];Da.setFromBufferAttribute(s),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Da.min),Ao.addVectors(this.boundingBox.max,Da.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(Da.min),this.boundingBox.expandByPoint(Da.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(Da.setFromBufferAttribute(t),a)for(let s=0,n=a.length;s<n;s++){let o=a[s];cn.setFromBufferAttribute(o),this.morphTargetsRelative?(Eo.addVectors(Da.min,cn.min),Ao.addVectors(Da.max,cn.max),Da.expandByPoint(Eo),Da.expandByPoint(Ao)):(Da.expandByPoint(cn.min),Da.expandByPoint(cn.max))}Da.getCenter(i);let r=0;for(let s=0,n=t.count;s<n;s++)pi.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(pi));if(a)for(let s=0,n=a.length;s<n;s++){let o=a[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),pi.add(us)),r=Math.max(r,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,a=this.attributes;if(t===null||a.position===void 0||a.normal===void 0||a.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=a.position,r=a.normal,s=a.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==i.count)&&(n=new ta(new Float32Array(4*i.count),4),this.setAttribute("tangent",n));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new j,l[L]=new j;let h=new j,u=new j,d=new j,p=new qe,m=new qe,v=new qe,g=new j,f=new j;function _(L,F,k){c[L]=c[F]=c[k]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,k),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,F),v.fromBufferAttribute(s,k),u.sub(h),d.sub(h),m.sub(p),v.sub(p);let H=1/(m.x*v.y-v.x*m.y);isFinite(H)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(H),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(H),o[L].add(g),o[F].add(g),o[k].add(g),l[L].add(f),l[F].add(f),l[k].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,F=y.length;L<F;++L){let k=y[L],H=k.start,N=k.count;for(let I=H,G=Math.min(t.count,H+N);I<G;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new j,A=new j,T=new j,b=new j;function M(L){T.fromBufferAttribute(r,L),b.copy(T);let F=o[L];x.copy(F),x.sub(T.multiplyScalar(T.dot(F))).normalize(),x.lengthSq()===0&&(Math.abs(b.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(b,x).normalize()),A.crossVectors(b,F);let k=A.dot(l[L])<0?-1:1;n.setXYZW(L,x.x,x.y,x.z,k)}for(let L=0,F=i.count;L<F;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,a=this.getAttribute("position");if(a!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==a.count)i=new ta(new Float32Array(a.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new j,s=new j,n=new j,o=new j,l=new j,c=new j,h=new j,u=new j;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),n.fromBufferAttribute(a,g),h.subVectors(n,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=a.count;d<p;d+=3)r.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),n.fromBufferAttribute(a,d+2),h.subVectors(n,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let a=0,i=t.count;a<i;a++)pi.fromBufferAttribute(t,a),pi.normalize(),t.setXYZ(a,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new ta(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new bg,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);a.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let c=n[o];a.addGroup(c.start,c.count,c.materialIndex)}return a}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let a=this.index;a!==null&&(t.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(a))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(a));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let c=0,h=n.length;c<h;c++){let u=n[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kb=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ig,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[a+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let a=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(a,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function Cf(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Mi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var va=new j,Jb=class _g{constructor(t,a,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=a,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let a=0,i=this.data.count;a<i;a++)va.fromBufferAttribute(this,a),va.applyMatrix4(t),this.setXYZ(a,va.x,va.y,va.z);return this}applyNormalMatrix(t){for(let a=0,i=this.count;a<i;a++)va.fromBufferAttribute(this,a),va.applyNormalMatrix(t),this.setXYZ(a,va.x,va.y,va.z);return this}transformDirection(t){for(let a=0,i=this.count;a<i;a++)va.fromBufferAttribute(this,a),va.transformDirection(t),this.setXYZ(a,va.x,va.y,va.z);return this}getComponent(t,a){let i=this.array[t*this.data.stride+this.offset+a];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,a,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+a]=i,this}setX(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset]=a,this}setY(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+1]=a,this}setZ(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+2]=a,this}setW(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+3]=a,this}getX(t){let a=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(a=this._denormalize(a)),a}getY(t){let a=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(a=this._denormalize(a)),a}getZ(t){let a=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(a=this._denormalize(a)),a}getW(t){let a=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(a=this._denormalize(a)),a}setXY(t,a,i){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),i=this._normalize(i)),this.data.array[t+0]=a,this.data.array[t+1]=i,this}setXYZ(t,a,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=a,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,a,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=a,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[r+s])}return new ta(new this.array.constructor(a),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _g(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)a.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let a=this._normalizationScale;return a!==void 0?Math.max(t/a,-1):gu(t,this.data.array)}_normalize(t){let a=this._normalizationScale;return a!==void 0?Math.round(t*a):vu(t,this.data.array)}},rh=new j,$b=new j,Yb=new Xe,rr=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,i){return this.normal.set(e,t,a),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let i=rh.subVectors(a,t).cross($b.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let i=e.delta(rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||Yb.getNormalMatrix(e),i=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zb=0,bi=class extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=or,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fm,this.blendDst=ou,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ib,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let a=e[t];if(a===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(a):i&&i.isVector2&&a&&a.isVector2||i&&i.isEuler&&a&&a.isEuler||i&&i.isVector3&&a&&a.isVector3?i.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function i(r){let s=[];for(let n in r){let o=r[n];delete o.metadata,s.push(o)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(a.textures=r),s.length>0&&(a.images=s)}return a}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new rr().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new qe().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let i=t.length;a=new Array(i);for(let r=0;r!==i;++r)a[r]=t[r].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=new j,sh=new j,So=new j,Ro=new j,_l=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,a,i){sh.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Ro.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,s=-this.direction.dot(So),n=Ro.dot(this.direction),o=-Ro.dot(So),l=Ro.lengthSq(),c=Math.abs(1-s*s),h,u,d,p;if(c>0)if(h=s*o-n,u=s*n-o,p=r*c,h>=0)if(u>=-p)if(u<=p){let m=1/c;h*=m,u*=m,d=h*(h+s*u+2*n)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+n)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+n)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+n)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+n)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+n)),d=-h*h+u*(u+2*o)+l;return a&&a.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(sh).addScaledVector(So,u),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let a=Oi.dot(this.direction),i=Oi.dot(Oi)-a*a,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),n=a-s,o=a+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,i,r,s,n,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(a=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(a=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),c>=0?(r=(e.min.y-u.y)*c,s=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,s=(e.min.y-u.y)*c),a>s||r>i||((r>a||isNaN(a))&&(a=r),(s<i||isNaN(i))&&(i=s),h>=0?(n=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h):(n=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h),a>o||n>i)||((n>a||a!==a)&&(a=n),(o<i||i!==i)&&(i=o),i<0)?null:this.at(a>=0?a:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,a,i,r){let s=this.origin,n=this.direction,o=n.x,l=n.y,c=n.z,h=e.x-s.x,u=e.y-s.y,d=e.z-s.z,p=t.x-s.x,m=t.y-s.y,v=t.z-s.z,g=a.x-s.x,f=a.y-s.y,_=a.z-s.z,y=Math.abs(o),x=Math.abs(l),A=Math.abs(c),T,b,M,L,F,k,H,N,I,G,Z,q;if(y>=x&&y>=A?(M=o,k=h,I=p,q=g,o>=0?(T=l,b=c,L=u,F=d,H=m,N=v,G=f,Z=_):(T=c,b=l,L=d,F=u,H=v,N=m,G=_,Z=f)):x>=A?(M=l,k=u,I=m,q=f,l>=0?(T=c,b=o,L=d,F=h,H=v,N=p,G=_,Z=g):(T=o,b=c,L=h,F=d,H=p,N=v,G=g,Z=_)):(M=c,k=d,I=v,q=_,c>=0?(T=o,b=l,L=h,F=u,H=p,N=m,G=g,Z=f):(T=l,b=o,L=u,F=h,H=m,N=p,G=f,Z=g)),M===0)return null;let ae=T/M,$=b/M,Q=1/M,xe=L-ae*k,we=F-$*k,ie=H-ae*I,ce=N-$*I,Se=G-ae*q,De=Z-$*q,Ie=Se*ce-De*ie,me=xe*De-we*Se,Qe=ie*we-ce*xe;if(i){if(Ie<0||me<0||Qe<0)return null}else if((Ie<0||me<0||Qe<0)&&(Ie>0||me>0||Qe>0))return null;let nt=Ie+me+Qe;if(nt===0)return null;let Be=Q*(Ie*k+me*I+Qe*q);return(nt>0?Be<0:Be>0)?null:this.at(Be/nt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lf=new Je,Pr=new _l,Co=new Ti,Pf=new j,Lo=new j,Po=new j,No=new j,Nf=new j,Df=new j,Uf=new j,Do=new qe,Uo=new qe,Io=new qe,nh=new ct,Fo=new ct,If=new j,Oo=new j,Ra=class extends ia{constructor(e=new da,t=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let s=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,a){let i=this.geometry,r=i.attributes[e],s=i.morphAttributes[e],n=i.morphTargetsRelative;a.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Fo.setScalar(0);for(let l=0,c=s.length;l<c;l++){let h=o[l];h!==0&&(nh.fromBufferAttribute(s[l],t),n?Fo.addScaledVector(nh,h):Fo.addScaledVector(nh.sub(a),h))}a.add(Fo)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Co.copy(a.boundingSphere),Co.applyMatrix4(r),Pr.copy(e.ray).recast(e.near),!(Co.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Co,Pf)===null||Pr.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),Pr.copy(e.ray).applyMatrix4(Lf),!(a.boundingBox!==null&&Pr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,a){let i,r=this.geometry,s=this.material,n=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),_=Math.min(n.count,Math.min(v.start+v.count,d.start+d.count));for(let y=f,x=_;y<x;y+=3){let A=n.getX(y),T=n.getX(y+1),b=n.getX(y+2);i=ko(this,g,e,a,l,c,h,A,T,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(n.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=n.getX(v),_=n.getX(v+1),y=n.getX(v+2);i=ko(this,s,e,a,l,c,h,f,_,y),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let y=f,x=_;y<x;y+=3){let A=y,T=y+1,b=y+2;i=ko(this,g,e,a,l,c,h,A,T,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=v,_=v+1,y=v+2;i=ko(this,s,e,a,l,c,h,f,_,y),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};function Qb(e,t,a,i,r,s,n,o){let l;if(t.side===_a?l=i.intersectTriangle(n,s,r,!0,o):l=i.intersectTriangle(r,s,n,t.side===Vi,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(e.matrixWorld);let c=a.ray.origin.distanceTo(Oo);return c<a.near||c>a.far?null:{distance:c,point:Oo.clone(),object:e}}function ko(e,t,a,i,r,s,n,o,l,c){e.getVertexAttribute("position",o,Lo),e.getVertexAttribute("position",l,Po),e.getVertexAttribute("position",c,No);let h=Qb(e,t,a,i,Lo,Po,No,If);if(h){let u=new j;Rf.getBarycoord(If,Lo,Po,No,u),r&&(e.getVertexAttribute("uv",o,Do),e.getVertexAttribute("uv",l,Uo),e.getVertexAttribute("uv",c,Io),h.uv=new qe().addScaledVector(Do,u.x).addScaledVector(Uo,u.y).addScaledVector(Io,u.z)),s&&(e.getVertexAttribute("uv1",o,Do),e.getVertexAttribute("uv1",l,Uo),e.getVertexAttribute("uv1",c,Io),h.uv1=new qe().addScaledVector(Do,u.x).addScaledVector(Uo,u.y).addScaledVector(Io,u.z)),n&&(e.getVertexAttribute("normal",o,Nf),e.getVertexAttribute("normal",l,Df),e.getVertexAttribute("normal",c,Uf),h.normal=new j().addScaledVector(Nf,u.x).addScaledVector(Df,u.y).addScaledVector(Uf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};Rf.getNormal(Lo,Po,No,d.normal),h.face=d,h.barycoord=u}return h}var hn=new ct,Ff=new ct,Of=new ct,kf=new ct,un=new ct,Bo=new j,oh=new Ti,Bf=new Je,lh=new _l,e_=class extends Ra{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,Bo),this.boundingSphere.expandByPoint(Bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let a=this.material,i=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(i),e.ray.intersectsSphere(oh)!==!1&&(Bf.copy(i).invert(),lh.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexAttribute(e,t,a){return super.getVertexAttribute(e,t,a),e==="position"?this.applyBoneTransform(t,a):(e==="normal"||e==="tangent")&&(un.set(a.x,a.y,a.z,0),this.applyBoneTransform(t,un),a.x=un.x,a.y=un.y,a.z=un.z),a}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let a=0,i=t.count;a<i;a++){e.fromBufferAttribute(t,a);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let a=this.skeleton,i=this.geometry;Ff.fromBufferAttribute(i.attributes.skinIndex,e),Of.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(hn.copy(t),t.set(0,0,0,0)):(hn.set(t.x,t.y,t.z,1),t.set(0,0,0)),hn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let s=Of.getComponent(r);if(s!==0){let n=Ff.getComponent(r);kf.copy(hn).applyMatrix4(a.boneInverses[n]).applyMatrix4(a.bones[n].matrixWorld),t.addScaledVector(kf,s)}}return t.isVector4&&(t.w=hn.w),t.applyMatrix4(this.bindMatrixInverse)}},xg=class extends ia{constructor(){super(),this.isBone=!0,this.type="Bone"}},xu=class extends aa{constructor(e=null,t=1,a=1,i,r,s,n,o,l=Tt,c=Tt,h,u){super(null,s,n,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Je,t_=new Je,a_=class Mg{constructor(t=[],a=[]){this.uuid=Mi(),this.bones=t.slice(0),this.boneInverses=a,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,a=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),a.length===0)this.calculateInverses();else if(t.length!==a.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,a=this.bones.length;t<a;t++){let i=new Je;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,a=this.bones.length;t<a;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,a=this.bones.length;t<a;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,a=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,n=t.length;s<n;s++){let o=t[s]?t[s].matrixWorld:t_;zf.multiplyMatrices(o,a[s]),zf.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Mg(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let a=new Float32Array(t*t*4);a.set(this.boneMatrices);let i=new xu(a,t,t,ei,Ia);return i.needsUpdate=!0,this.boneMatrices=a,this.boneTexture=i,this}getBoneByName(t){for(let a=0,i=this.bones.length;a<i;a++){let r=this.bones[a];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,a){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],n=a[s];n===void 0&&(Ne("Skeleton: No bone found with UUID:",s),n=new xg),this.bones.push(n),this.boneInverses.push(new Je().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let a=this.bones,i=this.boneInverses;for(let r=0,s=a.length;r<s;r++){let n=a[r];t.bones.push(n.uuid);let o=i[r];t.boneInverses.push(o.toArray())}return t}},Or=class extends ta{constructor(e,t,a,i=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new Je,Gf=new Je,zo=[],Vf=new ji,i_=new Je,dn=new Ra,pn=new Ti,xl=class extends Ra{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<a;i++)this.setMatrixAt(i,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ds),Vf.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ds),pn.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(pn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let a=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=a.length+1,s=e*r+1;for(let n=0;n<a.length;n++)a[n]=i[s+n]}raycast(e,t){let a=this.matrixWorld,i=this.count;if(dn.geometry=this.geometry,dn.material=this.material,dn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pn.copy(this.boundingSphere),pn.applyMatrix4(a),e.ray.intersectsSphere(pn)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ds),Gf.multiplyMatrices(a,ds),dn.matrixWorld=Gf,dn.raycast(e,zo);for(let s=0,n=zo.length;s<n;s++){let o=zo[s];o.instanceId=r,o.object=this,t.push(o)}zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let a=t.morphTargetInfluences,i=a.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(i*this.count),i,this.count,uu,Ia));let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<a.length;l++)s+=a[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=i*e;return r[o]=n,r.set(a,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new Ti,r_=new qe(.5,.5),Go=new j,Ln=class{constructor(e=new rr,t=new rr,a=new rr,i=new rr,r=new rr,s=new rr){this.planes=[e,t,a,i,r,s]}set(e,t,a,i,r,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(a),n[3].copy(i),n[4].copy(r),n[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=ti,a=!1){let i=this.planes,r=e.elements,s=r[0],n=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],g=r[11],f=r[12],_=r[13],y=r[14],x=r[15];if(i[0].setComponents(l-s,d-c,g-p,x-f).normalize(),i[1].setComponents(l+s,d+c,g+p,x+f).normalize(),i[2].setComponents(l+n,d+h,g+m,x+_).normalize(),i[3].setComponents(l-n,d-h,g-m,x-_).normalize(),a)i[4].setComponents(o,u,v,y).normalize(),i[5].setComponents(l-o,d-u,g-v,x-y).normalize();else if(i[4].setComponents(l-o,d-u,g-v,x-y).normalize(),t===ti)i[5].setComponents(l+o,d+u,g+v,x+y).normalize();else if(t===Rn)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=r_.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,a=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let i=t[a];if(Go.x=i.normal.x>0?e.max.x:e.min.x,Go.y=i.normal.y>0?e.max.y:e.min.y,Go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new Je,s_=class yg{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let a=t.cameras,i=this._frustums;for(let r=0;r<a.length;r++){let s=a[r];Hf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ln),i[r].setFromProjectionMatrix(Hf,s.coordinateSystem,s.reversedDepth)}return this._count=a.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let a=this._frustums;for(let i=0;i<this._count;i++)if(a[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let a=this._frustums;for(let i=0;i<this._count;i++)if(a[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let a=this._frustums;for(let i=0;i<this._count;i++)if(a[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let a=this._frustums;for(let i=0;i<this._count;i++)if(a[i].intersectsBox(t))return!0;return!1}containsPoint(t){let a=this._frustums;for(let i=0;i<this._count;i++)if(a[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let a=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)a[r]===void 0&&(a[r]=new Ln),a[r].copy(i[r]);return this._count=t._count,this}clone(){return new yg().copy(this)}},Tg=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new j,fl=new j,qf=new Je,fn=new _l,Vo=new Ti,ch=new j,jf=new j,Mu=class extends ia{constructor(e=new da,t=new Tg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[0];for(let i=1,r=t.count;i<r;i++)pl.fromBufferAttribute(t,i-1),fl.fromBufferAttribute(t,i),a[i]=a[i-1],a[i]+=pl.distanceTo(fl);e.setAttribute("lineDistance",new It(a,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Vo.copy(a.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;qf.copy(i).invert(),fn.copy(e.ray).applyMatrix4(qf);let n=r/i.getMaxScaleOnAxis(),o=n*n,l=this.isLineSegments?2:1,c=a.index,h=a.attributes.position;if(c!==null){let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let p=u,m=d-1;p<m;p+=l){let v=c.getX(p),g=c.getX(p+1),f=Ho(this,e,fn,o,v,g,p);f&&t.push(f)}if(this.isLineLoop){let p=c.getX(d-1),m=c.getX(u),v=Ho(this,e,fn,o,p,m,d-1);v&&t.push(v)}}else{let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=u,m=d-1;p<m;p+=l){let v=Ho(this,e,fn,o,p,p+1,p);v&&t.push(v)}if(this.isLineLoop){let p=Ho(this,e,fn,o,d-1,u,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let s=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function Ho(e,t,a,i,r,s,n){let o=e.geometry.attributes.position;if(pl.fromBufferAttribute(o,r),fl.fromBufferAttribute(o,s),a.distanceSqToSegment(pl,fl,ch,jf)>i)return;ch.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(ch);if(!(l<t.near||l>t.far))return{distance:l,point:jf.clone().applyMatrix4(e.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:e}}var Wf=new j,Xf=new j,wg=class extends Mu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[];for(let i=0,r=t.count;i<r;i+=2)Wf.fromBufferAttribute(t,i),Xf.fromBufferAttribute(t,i+1),a[i]=i===0?0:a[i-1],a[i+1]=a[i]+Wf.distanceTo(Xf);e.setAttribute("lineDistance",new It(a,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},n_=class extends Mu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Eg=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kf=new Je,iu=new _l,qo=new Ti,jo=new j,Ag=class extends ia{constructor(e=new da,t=new Eg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),qo.copy(a.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Kf.copy(i).invert(),iu.copy(e.ray).applyMatrix4(Kf);let n=r/i.getMaxScaleOnAxis(),o=n*n,l=a.index,c=a.attributes.position;if(l!==null){let h=Math.max(0,s.start),u=Math.min(l.count,s.start+s.count);for(let d=h,p=u;d<p;d++){let m=l.getX(d);jo.fromBufferAttribute(c,m),Jf(jo,m,o,i,e,t,this)}}else{let h=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let d=h,p=u;d<p;d++)jo.fromBufferAttribute(c,d),Jf(jo,d,o,i,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let s=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function Jf(e,t,a,i,r,s,n){let o=iu.distanceSqToPoint(e);if(o<a){let l=new j;iu.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:n})}}var Sg=class extends aa{constructor(e=[],t=lr,a,i,r,s,n,o,l,c){super(e,t,a,i,r,s,n,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends aa{constructor(e,t,a=xi,i,r,s,n=Tt,o=Tt,l,c=qi,h=1){if(c!==qi&&c!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,r,s,n,o,c,a,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rg=class extends As{constructor(e,t=xi,a=lr,i,r,s=Tt,n=Tt,o,l=qi){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,a,i,r,s,n,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cg=class extends aa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yu=class Lg extends da{constructor(t=1,a=1,i=1,r=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:a,depth:i,widthSegments:r,heightSegments:s,depthSegments:n};let o=this;r=Math.floor(r),s=Math.floor(s),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,a,t,n,s,0),m("z","y","x",1,-1,i,a,-t,n,s,1),m("x","z","y",1,1,t,i,a,r,n,2),m("x","z","y",1,-1,t,i,-a,r,n,3),m("x","y","z",1,-1,t,a,i,r,s,4),m("x","y","z",-1,-1,t,a,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function m(v,g,f,_,y,x,A,T,b,M,L){let F=x/b,k=A/M,H=x/2,N=A/2,I=T/2,G=b+1,Z=M+1,q=0,ae=0,$=new j;for(let Q=0;Q<Z;Q++){let xe=Q*k-N;for(let we=0;we<G;we++){let ie=we*F-H;$[v]=ie*_,$[g]=xe*y,$[f]=I,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[f]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(we/b),u.push(1-Q/M),q+=1}}for(let Q=0;Q<M;Q++)for(let xe=0;xe<b;xe++){let we=d+xe+G*Q,ie=d+xe+G*(Q+1),ce=d+(xe+1)+G*(Q+1),Se=d+(xe+1)+G*Q;l.push(we,ie,Se),l.push(ie,ce,Se),ae+=6}o.addGroup(p,ae,L),p+=ae,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lg(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},o_=class Pg extends da{constructor(t=1,a=1,i=1,r=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:a,height:i,radialSegments:r,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,v=[],g=i/2,f=0;_(),n===!1&&(t>0&&y(!0),a>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function _(){let x=new j,A=new j,T=0,b=(a-t)/i;for(let M=0;M<=s;M++){let L=[],F=M/s,k=F*(a-t)+t;for(let H=0;H<=r;H++){let N=H/r,I=N*l+o,G=Math.sin(I),Z=Math.cos(I);A.x=k*G,A.y=-F*i+g,A.z=k*Z,u.push(A.x,A.y,A.z),x.set(G,b,Z).normalize(),d.push(x.x,x.y,x.z),p.push(N,1-F),L.push(m++)}v.push(L)}for(let M=0;M<r;M++)for(let L=0;L<s;L++){let F=v[L][M],k=v[L+1][M],H=v[L+1][M+1],N=v[L][M+1];(t>0||L!==0)&&(h.push(F,k,N),T+=3),(a>0||L!==s-1)&&(h.push(k,H,N),T+=3)}c.addGroup(f,T,0),f+=T}function y(x){let A=m,T=new qe,b=new j,M=0,L=x===!0?t:a,F=x===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,g*F,0),d.push(0,F,0),p.push(.5,.5),m++;let k=m;for(let H=0;H<=r;H++){let N=H/r*l+o,I=Math.cos(N),G=Math.sin(N);b.x=L*G,b.y=g*F,b.z=L*I,u.push(b.x,b.y,b.z),d.push(0,F,0),T.x=I*.5+.5,T.y=G*.5*F+.5,p.push(T.x,T.y),m++}for(let H=0;H<r;H++){let N=A+H,I=k+H;x===!0?h.push(I,I+1,N):h.push(I+1,I,N),M+=3}c.addGroup(f,M,x===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pg(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ng=class Dg extends da{constructor(t=[],a=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:a,radius:i,detail:r};let s=[],n=[];o(r),c(i),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(n,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new j,x=new j,A=new j;for(let T=0;T<a.length;T+=3)p(a[T+0],y),p(a[T+1],x),p(a[T+2],A),l(y,x,A,_)}function l(_,y,x,A){let T=A+1,b=[];for(let M=0;M<=T;M++){b[M]=[];let L=_.clone().lerp(x,M/T),F=y.clone().lerp(x,M/T),k=T-M;for(let H=0;H<=k;H++)H===0&&M===T?b[M][H]=L:b[M][H]=L.clone().lerp(F,H/k)}for(let M=0;M<T;M++)for(let L=0;L<2*(T-M)-1;L++){let F=Math.floor(L/2);L%2===0?(d(b[M][F+1]),d(b[M+1][F]),d(b[M][F])):(d(b[M][F+1]),d(b[M+1][F+1]),d(b[M+1][F]))}}function c(_){let y=new j;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let _=new j;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=g(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;n.push(x,1-A)}m(),u()}function u(){for(let _=0;_<n.length;_+=6){let y=n[_+0],x=n[_+2],A=n[_+4],T=Math.max(y,x,A),b=Math.min(y,x,A);T>.9&&b<.1&&(y<.2&&(n[_+0]+=1),x<.2&&(n[_+2]+=1),A<.2&&(n[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,y){let x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let _=new j,y=new j,x=new j,A=new j,T=new qe,b=new qe,M=new qe;for(let L=0,F=0;L<s.length;L+=9,F+=6){_.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),x.set(s[L+6],s[L+7],s[L+8]),T.set(n[F+0],n[F+1]),b.set(n[F+2],n[F+3]),M.set(n[F+4],n[F+5]),A.copy(_).add(y).add(x).divideScalar(3);let k=g(A);v(T,F+0,_,k),v(b,F+2,y,k),v(M,F+4,x,k)}}function v(_,y,x,A){A<0&&_.x===1&&(n[y]=_.x-1),x.x===0&&x.z===0&&(n[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dg(t.vertices,t.indices,t.radius,t.detail)}},l_=class Ug extends Ng{constructor(t=1,a=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,a),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:a}}static fromJSON(t){return new Ug(t.radius,t.detail)}},c_=class Ig extends Ng{constructor(t=1,a=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,a),this.type="OctahedronGeometry",this.parameters={radius:t,detail:a}}static fromJSON(t){return new Ig(t.radius,t.detail)}},Dn=class Fg extends da{constructor(t=1,a=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:a,widthSegments:i,heightSegments:r};let s=t/2,n=a/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=a/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){let _=f*d-n;for(let y=0;y<c;y++){let x=y*u-s;m.push(x,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let y=_+c*f,x=_+c*(f+1),A=_+1+c*(f+1),T=_+1+c*f;p.push(y,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fg(t.width,t.height,t.widthSegments,t.heightSegments)}},h_=class Og extends da{constructor(t=1,a=32,i=16,r=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:a,heightSegments:i,phiStart:r,phiLength:s,thetaStart:n,thetaLength:o},a=Math.max(3,Math.floor(a)),i=Math.max(2,Math.floor(i));let l=Math.min(n+o,Math.PI),c=0,h=[],u=new j,d=new j,p=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){let _=[],y=f/i,x=n+y*o,A=t*Math.cos(x),T=Math.sqrt(t*t-A*A),b=0;f===0&&n===0?b=.5/a:f===i&&l===Math.PI&&(b=-.5/a);for(let M=0;M<=a;M++){let L=M/a,F=r+L*s;u.x=-T*Math.cos(F),u.y=A,u.z=T*Math.sin(F),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(L+b,1-y),_.push(c++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<a;_++){let y=h[f][_+1],x=h[f][_],A=h[f+1][_],T=h[f+1][_+1];(f!==0||n>0)&&p.push(y,x,T),(f!==i-1||l<Math.PI)&&p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Og(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ss(e){let t={};for(let a in e){t[a]={};for(let i in e[a]){let r=e[a][i];if($f(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][i]=null):t[a][i]=r.clone();else if(Array.isArray(r))if($f(r[0])){let s=[];for(let n=0,o=r.length;n<o;n++)s[n]=r[n].clone();t[a][i]=s}else t[a][i]=r.slice();else t[a][i]=r}}return t}function ba(e){let t={};for(let a=0;a<e.length;a++){let i=Ss(e[a]);for(let r in i)t[r]=i[r]}return t}function $f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function u_(e){let t=[];for(let a=0;a<e.length;a++)t.push(e[a].clone());return t}function kg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var d_={clone:Ss,merge:ba},p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let i in this.extensions)this.extensions[i]===!0&&(a[i]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let a in e.uniforms){let i=e.uniforms[a];switch(this.uniforms[a]={},i.type){case"t":this.uniforms[a].value=t[i.value]||null;break;case"c":this.uniforms[a].value=new ze().setHex(i.value);break;case"v2":this.uniforms[a].value=new qe().fromArray(i.value);break;case"v3":this.uniforms[a].value=new j().fromArray(i.value);break;case"v4":this.uniforms[a].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[a].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[a].value=new Je().fromArray(i.value);break;default:this.uniforms[a].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bg=class extends ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tu=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends Tu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},m_=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},g_=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function bn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function v_(e){function t(r,s){return e[r]-e[s]}let a=e.length,i=new Array(a);for(let r=0;r!==a;++r)i[r]=r;return i.sort(t),i}function Yf(e,t,a){let i=e.length,r=new e.constructor(i);for(let s=0,n=0;n!==i;++s){let o=a[s]*t;for(let l=0;l!==t;++l)r[n++]=e[o+l]}return r}function b_(e,t,a,i){let r=1,s=e[0];for(;s!==void 0&&s[i]===void 0;)s=e[r++];if(s===void 0)return;let n=s[i];if(n!==void 0)if(Array.isArray(n))do n=s[i],n!==void 0&&(t.push(s.time),a.push(...n)),s=e[r++];while(s!==void 0);else if(n.toArray!==void 0)do n=s[i],n!==void 0&&(t.push(s.time),n.toArray(a,a.length)),s=e[r++];while(s!==void 0);else do n=s[i],n!==void 0&&(t.push(s.time),a.push(n)),s=e[r++];while(s!==void 0)}var Rs=class{constructor(e,t,a,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,i=t[a],r=t[a-1];a:{e:{let s;t:{i:if(!(e<i)){for(let n=a+2;;){if(i===void 0){if(e<r)break i;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===n)break;if(r=i,i=t[++a],e<i)break e}s=t.length;break t}if(!(e>=r)){let n=t[1];e<n&&(a=2,r=n);for(let o=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===o)break;if(i=r,r=t[--a-1],e>=r)break e}s=a,a=0;break t}break a}for(;a<s;){let n=a+s>>>1;e<t[n]?s=n:a=n+1}if(i=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,i)}return this.interpolate_(a,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},__=class extends Rs{constructor(e,t,a,i){super(e,t,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(e,t,a){let i=this.parameterPositions,r=e-2,s=e+1,n=i[r],o=i[s];if(n===void 0)switch(this.getSettings_().endingStart){case df:r=e,n=2*t-a;break;case pf:r=i.length-2,n=t+i[r]-i[r+1];break;default:r=e,n=a}if(o===void 0)switch(this.getSettings_().endingEnd){case df:s=e,o=2*a-t;break;case pf:s=1,o=a+i[1]-i[0];break;default:s=e-1,o=t}let l=(a-t)*.5,c=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-a),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(a-t)/(i-t),m=p*p,v=m*p,g=-u*v+2*u*m-u*p,f=(1+u)*v+(-1.5-2*u)*m+(-.5+u)*p+1,_=(-1-d)*v+(1.5+d)*m+.5*p,y=d*v-d*m;for(let x=0;x!==n;++x)r[x]=g*s[c+x]+f*s[l+x]+_*s[o+x]+y*s[h+x];return r}},x_=class extends Rs{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=(a-t)/(i-t),h=1-c;for(let u=0;u!==n;++u)r[u]=s[l+u]*h+s[o+u]*c;return r}},M_=class extends Rs{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e){return this.copySampleValue_(e-1)}},y_=class extends Rs{interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(a-t)/(i-t),m=1-p;for(let v=0;v!==n;++v)r[v]=s[l+v]*m+s[o+v]*p;return r}let u=n*2,d=e-1;for(let p=0;p!==n;++p){let m=s[l+p],v=s[o+p],g=d*u+p*2,f=h[g],_=h[g+1],y=e*u+p*2,x=c[y],A=c[y+1],T=w_(a,t,f,x,i);r[p]=zg(T,m,_,A,v)}return r}};function zg(e,t,a,i,r){let s=1-e;return s*s*s*t+3*s*s*e*a+3*s*e*e*i+e*e*e*r}function T_(e,t,a,i,r){let s=1-e;return 3*s*s*(a-t)+6*s*e*(i-a)+3*e*e*(r-i)}function w_(e,t,a,i,r){let s=(e-t)/(r-t);for(let n=0;n<8;n++){let o=zg(s,t,a,i,r)-e;if(Math.abs(o)<1e-10)break;let l=T_(s,t,a,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var si=class{constructor(e,t,a,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(a.interpolation=i),bn(e.settings)&&(a.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new M_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new x_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new __(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new y_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case An:t=this.InterpolantFactoryMethodDiscrete;break;case Sn:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break;case hf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Ne("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return An;case this.InterpolantFactoryMethodLinear:return Sn;case this.InterpolantFactoryMethodSmooth:return Oc;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]+=e;bn(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]*=e;bn(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,i=a.length,r=0,s=i-1;for(;r!==i&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let n=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,i=this.values,r=a.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==r;n++){let o=a[n];if(typeof o=="number"&&isNaN(o)){He("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){He("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(i!==void 0&&ub(i))for(let n=0,o=i.length;n!==o;++n){let l=i[n];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===Oc,r=e.length-1,s=1;for(let n=1;n<r;++n){let o=!1,l=e[n],c=e[n+1];if(l!==c&&(n!==1||l!==e[0]))if(i)o=!0;else{let h=n*a,u=h-a,d=h+a;for(let p=0;p!==a;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let h=n*a,u=s*a;for(let d=0;d!==a;++d)t[u+d]=t[h+d]}++s}}if(r>0){e[s]=e[r];for(let n=r*a,o=s*a,l=0;l!==a;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,i=new a(this.name,e,t);return i.createInterpolant=this.createInterpolant,bn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zf(e,t){for(let a=0,i=e.length;a!==i;a+=2)e[a]+=t}function Qf(e,t){for(let a=0,i=e.length;a!==i;a+=2)e[a]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Sn;var Cs=class extends si{constructor(e,t,a){super(e,t,a)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=An;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gg=class extends si{constructor(e,t,a,i){super(e,t,a,i)}};Gg.prototype.ValueTypeName="color";var Pn=class extends si{constructor(e,t,a,i){super(e,t,a,i)}};Pn.prototype.ValueTypeName="number";var E_=class extends Rs{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(a-t)/(i-t),l=e*n;for(let c=l+n;l!==c;l+=4)yi.slerpFlat(r,0,s,l-n,s,l,o);return r}},Nn=class extends si{constructor(e,t,a,i){super(e,t,a,i)}InterpolantFactoryMethodLinear(e){return new E_(this.times,this.values,this.getValueSize(),e)}};Nn.prototype.ValueTypeName="quaternion";Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends si{constructor(e,t,a){super(e,t,a)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=An;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends si{constructor(e,t,a,i){super(e,t,a,i)}};ml.prototype.ValueTypeName="vector";var A_=class{constructor(e="",t=-1,a=[],i=Qv){this.name=e,this.tracks=a,this.duration=t,this.blendMode=i,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],a=e.tracks,i=1/(e.fps||1);for(let s=0,n=a.length;s!==n;++s)t.push(R_(a[s]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],a=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,s=a.length;r!==s;++r)t.push(si.toJSON(a[r]));return i}static CreateFromMorphTargetSequence(e,t,a,i){let r=t.length,s=[];for(let n=0;n<r;n++){let o=[],l=[];o.push((n+r-1)%r,n,(n+1)%r),l.push(0,1,0);let c=v_(o);o=Yf(o,1,c),l=Yf(l,1,c),!i&&o[0]===0&&(o.push(r),l.push(l[0])),s.push(new Pn(".morphTargetInfluences["+t[n].name+"]",o,l).scale(1/a))}return new this(e,-1,s)}static findByName(e,t){let a=e;if(!Array.isArray(e)){let i=e;a=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<a.length;i++)if(a[i].name===t)return a[i];return null}static CreateClipsFromMorphTargetSequences(e,t,a){let i={},r=/^([\w-]*?)([\d]+)$/;for(let n=0,o=e.length;n<o;n++){let l=e[n],c=l.name.match(r);if(c&&c.length>1){let h=c[1],u=i[h];u||(i[h]=u=[]),u.push(l)}}let s=[];for(let n in i)s.push(this.CreateFromMorphTargetSequence(n,i[n],t,a));return s}resetDuration(){let e=this.tracks,t=0;for(let a=0,i=e.length;a!==i;++a){let r=this.tracks[a];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function S_(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pn;case"vector":case"vector2":case"vector3":case"vector4":return ml;case"color":return Gg;case"quaternion":return Nn;case"bool":case"boolean":return Cs;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function R_(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=S_(e.type);if(e.times===void 0){let i=[],r=[];b_(e.keys,i,r,"value"),e.times=i,e.values=r}let a;return t.parse!==void 0?a=t.parse(e):a=new t(e.name,e.times,e.values,e.interpolation),bn(e.settings)&&(a.settings={inTangents:sr(e.settings.inTangents,Float32Array),outTangents:sr(e.settings.outTangents,Float32Array)}),a}var zi={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(em(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!em(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function em(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var C_=class{constructor(e,t,a){let i=this,r=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(c){n++,r===!1&&i.onStart!==void 0&&i.onStart(c,s,n),r=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,n),s===n&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},L_=new C_,Ps=class{constructor(e){this.manager=e!==void 0?e:L_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(i,r){a.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},P_=class extends Error{constructor(e,t){super(e),this.response=t}},Vg=class extends Ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,a,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:a,onError:i});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:a,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),n=this.mimeType,o=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=ki[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,m=0,v=new ReadableStream({start(g){f();function f(){h.read().then(({done:_,value:y})=>{if(_)g.close();else{m+=y.byteLength;let x=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let A=0,T=c.length;A<T;A++){let b=c[A];b.onProgress&&b.onProgress(x)}g.enqueue(y),f()}},_=>{g.error(_)})}}});return new Response(v)}else throw new P_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,n));case"json":return l.json();default:if(n==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(n),h=c&&c[1]?c[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{zi.add(`file:${e}`,l);let c=ki[e];delete ki[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let c=ki[e];if(c===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ps=new WeakMap,N_=class extends Ps{constructor(e){super(e)}load(e,t,a,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=zi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let h=ps.get(s);h===void 0&&(h=[],ps.set(s,h)),h.push({onLoad:t,onError:i})}return s}let n=Cn("img");function o(){c(),t&&t(this);let h=ps.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function l(h){c(),i&&i(h),zi.remove(`image:${e}`);let u=ps.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){n.removeEventListener("load",o,!1),n.removeEventListener("error",l,!1)}return n.addEventListener("load",o,!1),n.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(n.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,n),r.manager.itemStart(e),n.fetchPriority=this.priority,n.src=e,n}},Ml=class extends Ps{constructor(e){super(e)}load(e,t,a,i){let r=new aa,s=new N_(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(n){r.image=n,r.needsUpdate=!0,t!==void 0&&t(r)},a,i),r}},wu=class extends ia{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hh=new Je,tm=new j,am=new j,Eu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Aa,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(tm),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,a,i){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=i?i.z/r.x:1,n=i?i.w/r.y:1,o=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Rn||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+l,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wo=new j,Xo=new yi,fi=new j,Hg=class extends ia{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wo,Xo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let i=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(Wo,Xo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,fi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ar=new j,im=new qe,rm=new qe,ha=class extends Hg{constructor(e=50,t=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(xn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,im,rm),t.subVectors(rm,im)}setViewOffset(e,t,a,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xn*.5*this.fov)/this.zoom,a=2*t,i=this.aspect*a,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/o,t-=s.offsetY*a/l,i*=s.width/o,a*=s.height/l}let n=this.filmOffset;n!==0&&(r+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},D_=class extends Eu{constructor(){super(new ha(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,a=ws*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(a!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=a,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},U_=class extends wu{constructor(e,t,a=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.target=new ia,this.distance=a,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new D_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},I_=class extends Eu{constructor(){super(new ha(90,1,.5,500)),this.isPointLightShadow=!0}},F_=class extends wu{constructor(e,t,a=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=i,this.shadow=new I_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Au=class extends Hg{constructor(e=-1,t=1,a=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=a-e,s=a+e,n=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,n-=c*this.view.offsetY,o=n-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},O_=class extends Eu{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},k_=class extends wu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.target=new ia,this.shadow=new O_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},uh=new WeakMap,B_=class extends Ps{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,a,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=zi.get(`image-bitmap:${e}`);if(s!==void 0){if(r.manager.itemStart(e),s.then){s.then(l=>{uh.has(s)===!0?(i&&i(uh.get(s)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);return}let n={};n.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",n.headers=this.requestHeader,n.priority=this.priority,n.cache=this.cache,n.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,n).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uh.set(o,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fs=-90,ms=1,Su=class extends ia{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ha(fs,ms,e,t);i.layers=this.layers,this.add(i);let r=new ha(fs,ms,e,t);r.layers=this.layers,this.add(r);let s=new ha(fs,ms,e,t);s.layers=this.layers,this.add(s);let n=new ha(fs,ms,e,t);n.layers=this.layers,this.add(n);let o=new ha(fs,ms,e,t);o.layers=this.layers,this.add(o);let l=new ha(fs,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,i,r,s,n,o]=t;for(let l of t)this.remove(l);if(e===ti)a.up.set(0,1,0),a.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Rn)a.up.set(0,-1,0),a.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,n,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(a,0,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(a,1,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(a,2,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(a,3,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(a,4,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),a.texture.mipmapsAutoUpdate=m,e.setRenderTarget(a,5,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=p,a.texture.needsPMREMUpdate=!0}},z_=class extends ha{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ru="\\[\\]\\.:\\/",G_=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",V_="[^"+Ru.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",Cu),q_=/(WCOD+)?/.source.replace("WCOD",V_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),W_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),X_=new RegExp("^"+H_+q_+j_+W_+"$"),K_=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],J_=class{constructor(e,t,a){let i=a||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=a.length;i!==r;++i)a[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},At=class bs{constructor(t,a,i){this.path=a,this.parsedPath=i||bs.parseTrackName(a),this.node=bs.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,a,i){return t&&t.isAnimationObjectGroup?new bs.Composite(t,a,i):new bs(t,a,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let a=X_.exec(t);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);K_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,a){if(a===void 0||a===""||a==="."||a===-1||a===t.name||a===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(a);if(i!==void 0)return i}if(t.children){let i=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===a||o.uuid===a)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,a){t[a]=this.targetObject[this.propertyName]}_getValue_array(t,a){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[a++]=i[r]}_getValue_arrayElement(t,a){t[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,a){this.resolvedProperty.toArray(t,a)}_setValue_direct(t,a){this.targetObject[this.propertyName]=t[a]}_setValue_direct_setNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,a){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[a++]}_setValue_array_setNeedsUpdate(t,a){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,a){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,a){this.resolvedProperty[this.propertyIndex]=t[a]}_setValue_arrayElement_setNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,a){this.resolvedProperty.fromArray(t,a)}_setValue_fromArray_setNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,a){this.bind(),this.getValue(t,a)}_setValue_unbound(t,a){this.bind(),this.setValue(t,a)}bind(){let t=this.node,a=this.parsedPath,i=a.objectName,r=a.propertyName,s=a.propertyIndex;if(t||(t=bs.findNode(this.rootNode,a.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(i)||Ko.includes(a.objectIndex)||Ko.includes(r)||Ko.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=a.objectIndex;switch(i){case"materials":if(!t.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let n=t[r];if(n===void 0){let c=a.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=J_;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EA=new Float32Array(1),$_=class{constructor(t,a,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,a,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,a=0){for(let i=0;i<4;i++)this.elements[i]=t[i+a];return this}set(t,a,i,r){let s=this.elements;return s[0]=t,s[2]=a,s[1]=i,s[3]=r,this}};$_.prototype.isMatrix2=!0;function sm(e,t,a,i){let r=Y_(i);switch(a){case Ym:return e*t;case uu:return e*t/r.components*r.byteLength;case du:return e*t/r.components*r.byteLength;case Fr:return e*t*2/r.components*r.byteLength;case pu:return e*t*2/r.components*r.byteLength;case Zm:return e*t*3/r.components*r.byteLength;case ei:return e*t*4/r.components*r.byteLength;case fu:return e*t*4/r.components*r.byteLength;case tl:case al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case il:case rl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ah:case Rh:return Math.max(e,16)*Math.max(t,8)/4;case Eh:case Sh:return Math.max(e,8)*Math.max(t,8)/2;case Ch:case Lh:case Nh:case Dh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ph:case ll:case Uh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case kh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case jh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Jh:case $h:case Yh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Zh:case Qh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case cl:case eu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function Y_(e){switch(e){case Aa:case Xm:return{byteLength:1,components:1};case En:case Km:case Oa:return{byteLength:2,components:1};case cu:case hu:return{byteLength:2,components:4};case xi:case lu:case Ia:return{byteLength:4,components:1};case Jm:case $m:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qg(){let e=null,t=!1,a=null,i=null;function r(s,n){i=e.requestAnimationFrame(r),a(s,n)}return{start:function(){t!==!0&&a!==null&&e!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){a=s},setContext:function(s){e=s}}}function Z_(e){let t=new WeakMap;function a(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(r);let p=0;for(let m=1;m<d.length;m++){let v=d[p],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];e.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,a(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:n,update:o}}var Q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,px=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$x=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Yx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,O1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_M=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,TM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,SM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:Q_,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:ax,alphatest_fragment:ix,alphatest_pars_fragment:rx,aomap_fragment:sx,aomap_pars_fragment:nx,batching_pars_vertex:ox,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:fx,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:vx,color_fragment:bx,color_pars_fragment:_x,color_pars_vertex:xx,color_vertex:Mx,common:yx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ex,emissivemap_fragment:Ax,emissivemap_pars_fragment:Sx,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Lx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Nx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:qx,envmap_vertex:Ux,fog_vertex:Ix,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:kx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:zx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Hx,lights_toon_fragment:jx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:$x,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:Qx,lightprobes_pars_fragment:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:r1,map_fragment:s1,map_pars_fragment:n1,map_particle_fragment:o1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:f1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:v1,normal_pars_fragment:b1,normal_pars_vertex:_1,normal_vertex:x1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:E1,opaque_fragment:A1,packing:S1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:L1,dithering_pars_fragment:P1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:I1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:k1,skinning_pars_vertex:B1,skinning_vertex:z1,skinnormal_vertex:G1,specularmap_fragment:V1,specularmap_pars_fragment:H1,tonemapping_fragment:q1,tonemapping_pars_fragment:j1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:K1,uv_pars_vertex:J1,uv_vertex:$1,worldpos_vertex:Y1,background_vert:Z1,background_frag:Q1,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:aM,cube_frag:iM,depth_vert:rM,depth_frag:sM,distance_vert:nM,distance_frag:oM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:hM,linedashed_frag:uM,meshbasic_vert:dM,meshbasic_frag:pM,meshlambert_vert:fM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:vM,meshnormal_vert:bM,meshnormal_frag:_M,meshphong_vert:xM,meshphong_frag:MM,meshphysical_vert:yM,meshphysical_frag:TM,meshtoon_vert:wM,meshtoon_frag:EM,points_vert:AM,points_frag:SM,shadow_vert:RM,shadow_frag:CM,sprite_vert:LM,sprite_frag:PM},Lu=class extends Fa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},i=[a,a,a,a,a,a];this.texture=new Sg(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new yu(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Ss(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:_a,blending:Ur});r.uniforms.tEquirect.value=t;let s=new Ra(i,r),n=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Ut),new Su(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,a=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,a,i);e.setRenderTarget(r)}},jg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Su(1,10,null),this._boxMesh=new Ra(new yu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let a;return e.mapping===lr||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=e,this.render(t,0,a),t}render(e,t,a){let i=this._boxMesh,r=this._cubeCamera;i.material=a,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gl(e,t,a){return new Lu(e,{minFilter:Hi,generateMipmaps:t,type:Oa,colorSpace:ua,depthBuffer:a})}function Ns(e,t,a){return new ii({name:e,uniforms:t,vertexShader:$e.cube_vert,fragmentShader:a,side:_a,blending:Ur,depthTest:!1,depthWrite:!1})}function nm(e){return Ns(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function om(e){return Ns(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var NM=256,lm=256,DM=512,UM=class{constructor(e){this._cubeMapGenerator=new jg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,a=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,s=Math.min(Math.max(dl(6/r),16),NM),n=Math.min(2*s,lm),o=2/n,l=2/s,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=gl(s,!1,!1),a.texture.minFilter=Ut);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=IM());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/n),u.sourceSize.value=n,u.radius.value=s>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===lr||e.mapping===Ir?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(dl(a),lm),DM);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gl(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function IM(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},vi={basic:{uniforms:ba([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ba([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ba([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ba([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ba([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ba([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ba([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ba([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ba([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ba([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ba([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ba([_e.common,_e.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ba([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};vi.physical={uniforms:ba([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Jo={r:0,b:0,g:0},FM=new Je,Wg=new Xe;Wg.set(-1,0,0,0,1,0,0,0,1);function OM(e,t,a,i,r,s){let n=new ze(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function v(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let b=T.mapping;(b===lr||b===Ir||b===Zo||b===Qo)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(A):T=t.get(T)}return T}function g(A){let T=A.background,b=p.get(A);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(A,b));let M=A.backgroundBlurriness;if(b.texture!==T||b.version!==T.pmremVersion||b.blurriness!==M){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new UM(e)),b.renderTarget=m.fromTexture(T,M,b.renderTarget),b.texture!==T&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),T.addEventListener("dispose",b.onTextureDispose),b.texture=T),b.version=T.pmremVersion,b.blurriness=M}return b.renderTarget.texture}function f(A){let T=!1,b=v(A);b===null?y(n,o):b&&b.isColor&&(y(b,1),T=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?a.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,s),(e.autoClear||T)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(A,T){let b=v(T);b&&b.isCubeTexture?(c===void 0&&(c=new Ra(new yu(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Ss(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:_a,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(FM.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wg),c.material.toneMapped=Ye.getTransfer(b.colorSpace)!==ht,(h!==b||u!==b.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=e.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ra(new Dn(2,2),new ii({name:"BackgroundMaterial",uniforms:Ss(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,T){A.getRGB(Jo,kg(e)),a.buffers.color.setClear(Jo.r,Jo.g,Jo.b,T,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return n},setClearColor:function(A,T=1){n.set(A),o=T,y(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(n,o)},render:f,addToRenderList:_,dispose:x}}function kM(e,t){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,n=!1;function o(k,H,N,I,G){let Z=!1,q=u(k,I,N,H);s!==q&&(s=q,c(s.object)),Z=p(k,I,N,G),Z&&m(k,I,N,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(Z||n)&&(n=!1,x(k,H,N,I),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(k){return e.bindVertexArray(k)}function h(k){return e.deleteVertexArray(k)}function u(k,H,N,I){let G=I.wireframe===!0,Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);let q=k.isInstancedMesh===!0?k.id:0,ae=Z[q];ae===void 0&&(ae={},Z[q]=ae);let $=ae[N.id];$===void 0&&($={},ae[N.id]=$);let Q=$[G];return Q===void 0&&(Q=d(l()),$[G]=Q),Q}function d(k){let H=[],N=[],I=[];for(let G=0;G<a;G++)H[G]=0,N[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:I,object:k,attributes:{},index:null}}function p(k,H,N,I){let G=s.attributes,Z=H.attributes,q=0,ae=N.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Q=G[$],xe=Z[$];if(xe===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(xe=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(xe=k.instanceColor)),Q===void 0||Q.attribute!==xe||xe&&Q.data!==xe.data)return!0;q++}return s.attributesNum!==q||s.index!==I}function m(k,H,N,I){let G={},Z=H.attributes,q=0,ae=N.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Q=Z[$];Q===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor));let xe={};xe.attribute=Q,Q&&Q.data&&(xe.data=Q.data),G[$]=xe,q++}s.attributes=G,s.attributesNum=q,s.index=I}function v(){let k=s.newAttributes;for(let H=0,N=k.length;H<N;H++)k[H]=0}function g(k){f(k,0)}function f(k,H){let N=s.newAttributes,I=s.enabledAttributes,G=s.attributeDivisors;N[k]=1,I[k]===0&&(e.enableVertexAttribArray(k),I[k]=1),G[k]!==H&&(e.vertexAttribDivisor(k,H),G[k]=H)}function _(){let k=s.newAttributes,H=s.enabledAttributes;for(let N=0,I=H.length;N<I;N++)H[N]!==k[N]&&(e.disableVertexAttribArray(N),H[N]=0)}function y(k,H,N,I,G,Z,q){q===!0?e.vertexAttribIPointer(k,H,N,G,Z):e.vertexAttribPointer(k,H,N,I,G,Z)}function x(k,H,N,I){v();let G=I.attributes,Z=N.getAttributes(),q=H.defaultAttributeValues;for(let ae in Z){let $=Z[ae];if($.location>=0){let Q=G[ae];if(Q===void 0&&(ae==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),ae==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor)),Q!==void 0){let xe=Q.normalized,we=Q.itemSize,ie=t.get(Q);if(ie===void 0)continue;let ce=ie.buffer,Se=ie.type,De=ie.bytesPerElement,Ie=Se===e.INT||Se===e.UNSIGNED_INT||Q.gpuType===lu;if(Q.isInterleavedBufferAttribute){let me=Q.data,Qe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,nt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)f($.location+Be,me.meshPerAttribute);k.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Be=0;Be<$.locationSize;Be++)g($.location+Be);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Be=0;Be<$.locationSize;Be++)y($.location+Be,we/$.locationSize,Se,xe,Qe*De,(nt+we/$.locationSize*Be)*De,Ie)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<$.locationSize;me++)f($.location+me,Q.meshPerAttribute);k.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<$.locationSize;me++)g($.location+me);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let me=0;me<$.locationSize;me++)y($.location+me,we/$.locationSize,Se,xe,we*De,we/$.locationSize*me*De,Ie)}}else if(q!==void 0){let xe=q[ae];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv($.location,xe);break;case 3:e.vertexAttrib3fv($.location,xe);break;case 4:e.vertexAttrib4fv($.location,xe);break;default:e.vertexAttrib1fv($.location,xe)}}}}_()}function A(){L();for(let k in i){let H=i[k];for(let N in H){let I=H[N];for(let G in I){let Z=I[G];for(let q in Z)h(Z[q].object),delete Z[q];delete I[G]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let H=i[k.id];for(let N in H){let I=H[N];for(let G in I){let Z=I[G];for(let q in Z)h(Z[q].object),delete Z[q];delete I[G]}}delete i[k.id]}function b(k){for(let H in i){let N=i[H];for(let I in N){let G=N[I];if(G[k.id]===void 0)continue;let Z=G[k.id];for(let q in Z)h(Z[q].object),delete Z[q];delete G[k.id]}}}function M(k){for(let H in i){let N=i[H],I=k.isInstancedMesh===!0?k.id:0,G=N[I];if(G!==void 0){for(let Z in G){let q=G[Z];for(let ae in q)h(q[ae].object),delete q[ae];delete G[Z]}delete N[I],Object.keys(N).length===0&&delete i[H]}}}function L(){F(),n=!0,s!==r&&(s=r,c(s.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:F,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function BM(e,t,a){let i;function r(l){i=l}function s(l,c){e.drawArrays(i,l,c),a.update(c,i,1)}function n(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),a.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];a.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function zM(e,t,a,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function n(b){return!(b!==ei&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Aa&&b!==Ia&&!M&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=a.precision!==void 0?a.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=a.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.logarithmicDepthBuffer===!0&&u===!1;a.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:A,samples:T}}function GM(e){let t=this,a=null,i=0,r=!1,s=!1,n=new rr,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){a=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=e.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,y=_*4,x=f.clippingState||null;l.value=x,x=h(m,d,y,p);for(let A=0;A!==y;++A)x[A]=a[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==a&&(l.value=a,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,x=p;y!==v;++y,x+=4)n.copy(u[y]).applyMatrix4(_,o),n.normal.toArray(g,x),g[x+3]=n.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var cm=256,VM=3,HM=20,Xg=256,Kg=16,qM=3,jM=new j,WM=new ze,hm=class Jg{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jg(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,a=0,i=.1,r=100,s={}){let{size:n=256,position:o=jM}=s,l=this._renderer;this._setSize(n);let c=this._allocateTarget(),h=this._getSourceTarget(!0);a>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(WM));let g=new Su(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,a>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,a)),this._applyPMREM(c),c}fromEquirectangular(t,a=null){return this._fromTexture(t,a)}fromCubemap(t,a=null){return this._fromTexture(t,a)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,a){return a>0?1-Math.sqrt(1-t/a):0}_setSize(t){this._cubeSize=Math.max(cm,dl(t))}_fromTexture(t,a){t.mapping===lr||t.mapping===Ir?this._setSize(t.image.length===0?cm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=a||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,a=gl(t,!1,!1),i=Math.log2(t)-VM;for(let r=0;r<=i;r++)a.texture.mipmaps.push({width:t>>r,height:t>>r});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(t=!1){let a=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==a||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gl(a,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=XM(),this._integrationMaterial=KM());let a=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(a/Kg);for(let n=0;n<=i;n++){let o=Jg.lodToRoughness(n,i);if(n>i-qM)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(a)+.5*Math.log2(6/(Xg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,a){this._blurMaterial===null&&(this._blurMaterial=JM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function XM(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function KM(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function JM(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $M(e){let t=new WeakMap,a=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?n(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Zo||p===Qo)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Lu(m.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function n(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Zo||p===Qo,v=p===lr||p===Ir;if(m||v){let g=a.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new hm(e)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,a.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new hm(e)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,a.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===Zo?d.mapping=lr:p===Qo&&(d.mapping=Ir),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=a.get(p);m!==void 0&&(a.delete(p),m.dispose())}function u(){t=new WeakMap,a=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function YM(e){let t={};function a(i){if(t[i]!==void 0)return t[i];let r=e.getExtension(i);return t[i]=r,r}return{has:function(i){return a(i)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(i){let r=a(i);return r===null&&ai("WebGLRenderer: "+i+" extension not supported."),r}}}function ZM(e,t,a,i){let r={},s=new WeakMap,n=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],n.unregister(m);let v=s.get(m);v&&(t.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,a.memory.geometries--}function c(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),n.register(v,v.id,v),a.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?vg:gg,x=new y(Math.ceil(_/3)*6,1),A=x.array;if(v!==null){let b=v.array;f=v.version;for(let M=0,L=0;M<_;M+=3){let F=b[M+0],k=b[M+1],H=b[M+2];A[L++]=F,A[L++]=k,A[L++]=k,A[L++]=H,A[L++]=H,A[L++]=F}}else{f=g.version;for(let b=0,M=0;b<_;b+=3){let L=b+0,F=b+1,k=b+2;A[M++]=L,A[M++]=F,A[M++]=F,A[M++]=k,A[M++]=k,A[M++]=L}}x.version=f;let T=s.get(m);T&&t.remove(T),s.set(m,x)}function d(m){let v=s.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return s.get(m)}function p(){for(let m in r){let v=r[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function QM(e,t,a){let i;function r(u){i=u}let s,n;function o(u){s=u.type,n=u.bytesPerElement}function l(u,d){e.drawElements(i,d,s,u*n),a.update(d,i,1)}function c(u,d,p){p!==0&&(e.drawElementsInstanced(i,d,s,u*n,p),a.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v];a.update(m,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ey(e){let t={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,n,o){switch(a.calls++,n){case e.TRIANGLES:a.triangles+=o*(s/3);break;case e.LINES:a.lines+=o*(s/2);break;case e.LINE_STRIP:a.lines+=o*(s-1);break;case e.LINE_LOOP:a.lines+=o*s;break;case e.POINTS:a.points+=o*s;break;default:He("WebGLInfo: Unknown draw mode:",n);break}}function r(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:t,render:a,programs:null,autoReset:!0,reset:r,update:i}}function ty(e,t,a){let i=new WeakMap,r=new ct;function s(n,o,l){let c=n.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let p=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let A=o.attributes.position.count*x,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*T*4*u),M=new cg(b,A,T,u);M.type=Ia,M.needsUpdate=!0;let L=x*4;for(let F=0;F<u;F++){let k=f[F],H=_[F],N=y[F],I=A*T*4*F;for(let G=0;G<k.count;G++){let Z=G*L;m===!0&&(r.fromBufferAttribute(k,G),b[I+Z+0]=r.x,b[I+Z+1]=r.y,b[I+Z+2]=r.z,b[I+Z+3]=0),v===!0&&(r.fromBufferAttribute(H,G),b[I+Z+4]=r.x,b[I+Z+5]=r.y,b[I+Z+6]=r.z,b[I+Z+7]=0),g===!0&&(r.fromBufferAttribute(N,G),b[I+Z+8]=r.x,b[I+Z+9]=r.y,b[I+Z+10]=r.z,b[I+Z+11]=N.itemSize===4?r.w:1)}}d={count:u,texture:M,size:new qe(A,T)},i.set(o,d),o.addEventListener("dispose",p)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,a);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function ay(e,t,a,i,r){let s=new WeakMap;function n(c){let h=r.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(a.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&a.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),a.remove(h.instanceMatrix),h.instanceColor!==null&&a.remove(h.instanceColor)}return{update:n,dispose:o}}var iy={[km]:"LINEAR_TONE_MAPPING",[Bm]:"REINHARD_TONE_MAPPING",[zm]:"CINEON_TONE_MAPPING",[Gm]:"ACES_FILMIC_TONE_MAPPING",[Hm]:"AGX_TONE_MAPPING",[qm]:"NEUTRAL_TONE_MAPPING",[Vm]:"CUSTOM_TONE_MAPPING"};function ry(e,t,a,i,r,s){let n=new Fa(t,a,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new da;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let u=new Bg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ra(h,u),p=new Au(-1,1,1,-1,0,1),m=null,v=null,g=!1,f,_=null,y=[],x=!1,A=performance.now();this.setSize=function(T,b){n.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let M=0;M<y.length;M++){let L=y[M];L.setSize&&L.setSize(T,b)}},this.setEffects=function(T){y=T,x=y.length>0&&y[0].isRenderPass===!0;let b=n.width,M=n.height;y.length>0&&o===null&&(o=new Fa(b,M,{type:Oa,depthBuffer:!1,stencilBuffer:!1}),l=new Fa(b,M,{type:Oa,depthBuffer:!1,stencilBuffer:!1}));let L=r===!0&&y.some(F=>F.needsDepthTexture===!0);L!==(n.depthTexture!==null)&&(L===!0&&c===null&&(c=new As(b,M),s===!0&&(c.format=Bi,c.type=ys)),n.dispose(),n.depthTexture=L?c:null,n.resolveDepthBuffer=L,n.storeMultisampledDepthBuffer=L);for(let F=0;F<y.length;F++){let k=y[F];k.setSize&&k.setSize(b,M),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===Ha&&y.length===0)return!1;if(_=b,b!==null){let M=b.width,L=b.height;(n.width!==M||n.height!==L)&&this.setSize(M,L)}return x===!1&&T.setRenderTarget(n),f=T.toneMapping,T.toneMapping=Ha,!0},this.hasRenderPass=function(){return x},this.end=function(T){T.toneMapping=f,g=!0;let b=performance.now(),M=(b-A)/1e3;A=b;let L=n,F=o;for(let k=0;k<y.length;k++){let H=y[k];H.enabled!==!1&&(H.render(T,F,L,M),H.needsSwap!==!1&&(L=F,F=F===o?l:o))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,u.defines={},Ye.getTransfer(m)===ht&&(u.defines.SRGB_TRANSFER="");let k=iy[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(_),T.render(d,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var $g=new aa,Yg=new As(1,1),Zg=new Rg(1),Qg=new cg,e0=new Fb,t0=new Sg,um=[],dm=[],pm=new Float32Array(16),fm=new Float32Array(9),mm=new Float32Array(4);function Ds(e,t,a){let i=e[0];if(i<=0||i>0)return e;let r=t*a,s=um[r];if(s===void 0&&(s=new Float32Array(r),um[r]=s),t!==0){i.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=a,e[n].toArray(s,o)}return s}function Gt(e,t){if(e.length!==t.length)return!1;for(let a=0,i=e.length;a<i;a++)if(e[a]!==t[a])return!1;return!0}function Vt(e,t){for(let a=0,i=t.length;a<i;a++)e[a]=t[a]}function yl(e,t){let a=dm[t];a===void 0&&(a=new Int32Array(t),dm[t]=a);for(let i=0;i!==t;++i)a[i]=e.allocateTextureUnit();return a}function sy(e,t){let a=this.cache;a[0]!==t&&(e.uniform1f(this.addr,t),a[0]=t)}function ny(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Gt(a,t))return;e.uniform2fv(this.addr,t),Vt(a,t)}}function oy(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else if(t.r!==void 0)(a[0]!==t.r||a[1]!==t.g||a[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),a[0]=t.r,a[1]=t.g,a[2]=t.b);else{if(Gt(a,t))return;e.uniform3fv(this.addr,t),Vt(a,t)}}function ly(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Gt(a,t))return;e.uniform4fv(this.addr,t),Vt(a,t)}}function cy(e,t){let a=this.cache,i=t.elements;if(i===void 0){if(Gt(a,t))return;e.uniformMatrix2fv(this.addr,!1,t),Vt(a,t)}else{if(Gt(a,i))return;mm.set(i),e.uniformMatrix2fv(this.addr,!1,mm),Vt(a,i)}}function hy(e,t){let a=this.cache,i=t.elements;if(i===void 0){if(Gt(a,t))return;e.uniformMatrix3fv(this.addr,!1,t),Vt(a,t)}else{if(Gt(a,i))return;fm.set(i),e.uniformMatrix3fv(this.addr,!1,fm),Vt(a,i)}}function uy(e,t){let a=this.cache,i=t.elements;if(i===void 0){if(Gt(a,t))return;e.uniformMatrix4fv(this.addr,!1,t),Vt(a,t)}else{if(Gt(a,i))return;pm.set(i),e.uniformMatrix4fv(this.addr,!1,pm),Vt(a,i)}}function dy(e,t){let a=this.cache;t=Number(t),a[0]!==t&&(e.uniform1i(this.addr,t),a[0]=t)}function py(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Gt(a,t))return;e.uniform2iv(this.addr,t),Vt(a,t)}}function fy(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(Gt(a,t))return;e.uniform3iv(this.addr,t),Vt(a,t)}}function my(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Gt(a,t))return;e.uniform4iv(this.addr,t),Vt(a,t)}}function gy(e,t){let a=this.cache;a[0]!==t&&(e.uniform1ui(this.addr,t),a[0]=t)}function vy(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(Gt(a,t))return;e.uniform2uiv(this.addr,t),Vt(a,t)}}function by(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(Gt(a,t))return;e.uniform3uiv(this.addr,t),Vt(a,t)}}function _y(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(Gt(a,t))return;e.uniform4uiv(this.addr,t),Vt(a,t)}}function Tl(e){return e.version===0&&(e.compareFunction=ag,e.needsUpdate=!0),e}function xy(e,t,a){let i=this.cache,r=a.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?s=Tl(Yg):s=$g,a.setTexture2D(t||s,r)}function My(e,t,a){let i=this.cache,r=a.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),a.setTexture3D(t||e0,r)}function yy(e,t,a){let i=this.cache,r=a.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Tl(Zg):s=t0,a.setTextureCube(t||s,r)}function Ty(e,t,a){let i=this.cache,r=a.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),a.setTexture2DArray(t||Qg,r)}function wy(e){switch(e){case 5126:return sy;case 35664:return ny;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return fy;case 35669:case 35673:return my;case 5125:return gy;case 36294:return vy;case 36295:return by;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ey(e,t){e.uniform1fv(this.addr,t)}function Ay(e,t){let a=Ds(t,this.size,2);e.uniform2fv(this.addr,a)}function Sy(e,t){let a=Ds(t,this.size,3);e.uniform3fv(this.addr,a)}function Ry(e,t){let a=Ds(t,this.size,4);e.uniform4fv(this.addr,a)}function Cy(e,t){let a=Ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,a)}function Ly(e,t){let a=Ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,a)}function Py(e,t){let a=Ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,a)}function Ny(e,t){e.uniform1iv(this.addr,t)}function Dy(e,t){e.uniform2iv(this.addr,t)}function Uy(e,t){e.uniform3iv(this.addr,t)}function Iy(e,t){e.uniform4iv(this.addr,t)}function Fy(e,t){e.uniform1uiv(this.addr,t)}function Oy(e,t){e.uniform2uiv(this.addr,t)}function ky(e,t){e.uniform3uiv(this.addr,t)}function By(e,t){e.uniform4uiv(this.addr,t)}function zy(e,t,a){let i=this.cache,r=t.length,s=yl(a,r);Gt(i,s)||(e.uniform1iv(this.addr,s),Vt(i,s));let n;this.type===e.SAMPLER_2D_SHADOW?n=Tl(Yg):n=$g;for(let o=0;o!==r;++o)a.setTexture2D(t[o]||n,s[o])}function Gy(e,t,a){let i=this.cache,r=t.length,s=yl(a,r);Gt(i,s)||(e.uniform1iv(this.addr,s),Vt(i,s));for(let n=0;n!==r;++n)a.setTexture3D(t[n]||e0,s[n])}function Vy(e,t,a){let i=this.cache,r=t.length,s=yl(a,r);Gt(i,s)||(e.uniform1iv(this.addr,s),Vt(i,s));let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Tl(Zg):n=t0;for(let o=0;o!==r;++o)a.setTextureCube(t[o]||n,s[o])}function Hy(e,t,a){let i=this.cache,r=t.length,s=yl(a,r);Gt(i,s)||(e.uniform1iv(this.addr,s),Vt(i,s));for(let n=0;n!==r;++n)a.setTexture2DArray(t[n]||Qg,s[n])}function qy(e){switch(e){case 5126:return Ey;case 35664:return Ay;case 35665:return Sy;case 35666:return Ry;case 35674:return Cy;case 35675:return Ly;case 35676:return Py;case 5124:case 35670:return Ny;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Iy;case 5125:return Fy;case 36294:return Oy;case 36295:return ky;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Hy}}var jy=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},Wy=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}},Xy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let n=i[r];n.setValue(e,t[n.id],a)}}},dh=/(\w+)(\])?(\[|\.)?/g;function gm(e,t){e.seq.push(t),e.map[t.id]=t}function Ky(e,t,a){let i=e.name,r=i.length;for(dh.lastIndex=0;;){let s=dh.exec(i),n=dh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&n+2===r){gm(a,c===void 0?new jy(o,e,t):new Wy(o,e,t));break}else{let h=a.map[o];h===void 0&&(h=new Xy(o),gm(a,h)),a=h}}}var nl=class{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let n=e.getActiveUniform(t,s),o=e.getUniformLocation(t,n.name);Ky(n,o,this)}let i=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(s):r.push(s);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,a,i){let r=this.map[t];r!==void 0&&r.setValue(e,a,i)}setOptional(e,t,a){let i=t[a];i!==void 0&&this.setValue(e,a,i)}static upload(e,t,a,i){for(let r=0,s=t.length;r!==s;++r){let n=t[r],o=a[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,i)}}static seqWithValue(e,t){let a=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&a.push(s)}return a}};function vm(e,t,a){let i=e.createShader(t);return e.shaderSource(i,a),e.compileShader(i),i}var Jy=37297,$y=0;function Yy(e,t){let a=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,a.length);for(let n=r;n<s;n++){let o=n+1;i.push(`${o===t?">":" "} ${o}: ${a[n]}`)}return i.join(`
`)}var bm=new Xe;function Zy(e){Ye._getMatrix(bm,Ye.workingColorSpace,e);let t=`mat3( ${bm.elements.map(a=>a.toFixed(4))} )`;switch(Ye.getTransfer(e)){case hl:return[t,"LinearTransferOETF"];case ht:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function _m(e,t,a){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let n=parseInt(s[1]);return a.toUpperCase()+`

`+r+`

`+Yy(e.getShaderSource(t),n)}else return r}function Qy(e,t){let a=Zy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eT={[km]:"Linear",[Bm]:"Reinhard",[zm]:"Cineon",[Gm]:"ACESFilmic",[Hm]:"AgX",[qm]:"Neutral",[Vm]:"Custom"};function tT(e,t){let a=eT[t];return a===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var $o=new j;function aT(){Ye.getLuminanceCoefficients($o);let e=$o.x.toFixed(4),t=$o.y.toFixed(4),a=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iT(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function rT(e){let t=[];for(let a in e){let i=e[a];i!==!1&&t.push("#define "+a+" "+i)}return t.join(`
`)}function sT(e,t){let a={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),a[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return a}function _n(e){return e!==""}function xm(e,t){let a=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(e){return e.replace(nT,oT)}function oT(e,t){let a=$e[t];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(a)}var lT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(e){return e.replace(lT,cT)}function cT(e,t,a,i){let r="";for(let s=parseInt(t);s<parseInt(a);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hT={[Yo]:"SHADOWMAP_TYPE_PCF",[vn]:"SHADOWMAP_TYPE_VSM"};function uT(e){return hT[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dT={[Ir]:"ENVMAP_MODE_REFRACTION"};function pT(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":dT[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fT={[Om]:"ENVMAP_BLENDING_MULTIPLY",[$v]:"ENVMAP_BLENDING_MIX",[Yv]:"ENVMAP_BLENDING_ADD"};function mT(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":fT[e.combine]||"ENVMAP_BLENDING_NONE"}function gT(e,t,a,i){let r=e.getContext(),s=a.defines,n=a.vertexShader,o=a.fragmentShader,l=uT(a),c=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pT(a),u=mT(a),d=iT(a),p=rT(s),m=r.createProgram(),v,g,f=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,p].filter(_n).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,p].filter(_n).join(`
`),g.length>0&&(g+=`
`)):(v=[Tm(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,p,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+h:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),g=[Tm(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,p,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.envMap?"#define "+h:"",a.envMap?"#define "+u:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ha?"#define TONE_MAPPING":"",a.toneMapping!==Ha?$e.tonemapping_pars_fragment:"",a.toneMapping!==Ha?tT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Qy("linearToOutputTexel",a.outputColorSpace),aT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(_n).join(`
`)),n=ru(n),n=xm(n,a),n=Mm(n,a),o=ru(o),o=xm(o,a),o=Mm(o,a),n=ym(n),o=ym(o),a.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",a.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+v+n,y=f+g+o,x=vm(r,r.VERTEX_SHADER,_),A=vm(r,r.FRAGMENT_SHADER,y);r.attachShader(m,x),r.attachShader(m,A),a.index0AttributeName!==void 0?r.bindAttribLocation(m,0,a.index0AttributeName):a.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(F){if(e.debug.checkShaderErrors){let k=r.getProgramInfoLog(m)||"",H=r.getShaderInfoLog(x)||"",N=r.getShaderInfoLog(A)||"",I=k.trim(),G=H.trim(),Z=N.trim(),q=!0,ae=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,m,x,A);else{let $=_m(r,x,"vertex"),Q=_m(r,A,"fragment");He("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+I+`
`+$+`
`+Q)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(G===""||Z==="")&&(ae=!1);ae&&(F.diagnostics={runnable:q,programLog:I,vertexShader:{log:G,prefix:v},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(x),r.deleteShader(A),b=new nl(r,m),M=sT(r,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let L=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(m,Jy)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=A,this}var vT=0,bT=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,a){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(a)===!1&&(i.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);return a===void 0&&(a=new _T(e),t.set(e,a)),a}},_T=class{constructor(e){this.id=vT++,this.code=e,this.usedTimes=0}};function xT(e){return e===Fr||e===ll||e===cl}function MT(e,t,a,i,r,s){let n=new pg,o=new bT,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,F,k,H){let N=F.fog,I=k.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=t.get(b.envMap||G,Z),ae=d[b.type],$=i.precision;b.precision!==null&&($=i.getMaxPrecision(b.precision),$!==b.precision&&Ne("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,xe=Q!==void 0?Q.length:0,we=0;I.morphAttributes.position!==void 0&&(we=1),I.morphAttributes.normal!==void 0&&(we=2),I.morphAttributes.color!==void 0&&(we=3);let ie,ce,Se,De;if(ae){let Te=vi[ae];ie=Te.vertexShader,ce=Te.fragmentShader}else{ie=b.vertexShader,ce=b.fragmentShader;let Te=o.getVertexShaderStage(b),at=o.getFragmentShaderStage(b);o.update(b,Te,at),Se=Te.id,De=at.id}let Ie=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),Qe=k.isInstancedMesh===!0,nt=k.isBatchedMesh===!0,Be=!!b.map,Kt=!!b.matcap,Ba=!!q,Jt=Ba&&q.isPMREMTexture===!0,kt=!!b.aoMap,$t=!!b.lightMap,ja=!!b.bumpMap&&b.wireframe===!1,Nt=!!b.normalMap,Yt=!!b.displacementMap,La=!!b.emissiveMap,fa=!!b.metalnessMap,Wa=!!b.roughnessMap,V=b.anisotropy>0,Xa=b.clearcoat>0,dt=b.diffuseRoughness>0,qt=b.dispersion>0,pe=b.retroreflectivity>0,vt=b.iridescence>0,Ge=b.sheen>0,je=b.transmission>0,sa=V&&!!b.anisotropyMap,P=Xa&&!!b.clearcoatMap,w=Xa&&!!b.clearcoatNormalMap,X=Xa&&!!b.clearcoatRoughnessMap,ne=dt&&!!b.diffuseRoughnessMap,te=vt&&!!b.iridescenceMap,ge=vt&&!!b.iridescenceThicknessMap,fe=Ge&&!!b.sheenColorMap,z=Ge&&!!b.sheenRoughnessMap,oe=!!b.specularMap,ye=!!b.specularColorMap,Ue=!!b.specularIntensityMap,U=je&&!!b.transmissionMap,le=je&&!!b.thicknessMap,re=!!b.gradientMap,ue=!!b.alphaMap,Ee=b.alphaTest>0,Me=!!b.alphaHash,se=!!b.extensions,Fe=Ha;b.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let tt=Jt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Oe={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:ce,defines:b.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:nt,batchingColor:nt&&k._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&k.instanceColor!==null,instancingMorph:Qe&&k.morphTexture!==null,outputColorSpace:Ie===null?e.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Be,matcap:Kt,envMap:Ba,envMapMode:Ba&&q.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?tt.length-1:null,envMapSize:Jt?tt[0].width:null,aoMap:kt,lightMap:$t,bumpMap:ja,normalMap:Nt,displacementMap:Yt,emissiveMap:La,normalMapObjectSpace:Nt&&b.normalMapType===ab,normalMapTangentSpace:Nt&&b.normalMapType===au,packedNormalMap:Nt&&b.normalMapType===au&&xT(b.normalMap.format),metalnessMap:fa,roughnessMap:Wa,anisotropy:V,anisotropyMap:sa,clearcoat:Xa,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:dt,diffuseRoughnessMap:ne,dispersion:qt,retroreflection:pe,iridescence:vt,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:Ge,sheenColorMap:fe,sheenRoughnessMap:z,specularMap:oe,specularColorMap:ye,specularIntensityMap:Ue,transmission:je,transmissionMap:U,thicknessMap:le,gradientMap:re,opaque:b.transparent===!1&&b.blending===or&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ee,alphaHash:Me,combine:b.combine,mapUv:Be&&p(b.map.channel),aoMapUv:kt&&p(b.aoMap.channel),lightMapUv:$t&&p(b.lightMap.channel),bumpMapUv:ja&&p(b.bumpMap.channel),normalMapUv:Nt&&p(b.normalMap.channel),displacementMapUv:Yt&&p(b.displacementMap.channel),emissiveMapUv:La&&p(b.emissiveMap.channel),metalnessMapUv:fa&&p(b.metalnessMap.channel),roughnessMapUv:Wa&&p(b.roughnessMap.channel),anisotropyMapUv:sa&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(b.sheenRoughnessMap.channel),specularMapUv:oe&&p(b.specularMap.channel),specularColorMapUv:ye&&p(b.specularColorMap.channel),specularIntensityMapUv:Ue&&p(b.specularIntensityMap.channel),transmissionMapUv:U&&p(b.transmissionMap.channel),thicknessMapUv:le&&p(b.thicknessMap.channel),alphaMapUv:ue&&p(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Nt||V),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!I.attributes.uv&&(Be||ue),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&Nt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:we,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Be&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:La&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ua,flipSided:b.side===_a,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:se&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&b.extensions.multiDraw===!0||nt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(g(M,b),f(M,b)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function f(b,M){n.disableAll(),M.instancing&&n.enable(0),M.instancingColor&&n.enable(1),M.instancingMorph&&n.enable(2),M.matcap&&n.enable(3),M.envMap&&n.enable(4),M.normalMapObjectSpace&&n.enable(5),M.normalMapTangentSpace&&n.enable(6),M.clearcoat&&n.enable(7),M.iridescence&&n.enable(8),M.alphaTest&&n.enable(9),M.vertexColors&&n.enable(10),M.vertexAlphas&&n.enable(11),M.vertexUv1s&&n.enable(12),M.vertexUv2s&&n.enable(13),M.vertexUv3s&&n.enable(14),M.vertexTangents&&n.enable(15),M.anisotropy&&n.enable(16),M.alphaHash&&n.enable(17),M.batching&&n.enable(18),M.dispersion&&n.enable(19),M.retroreflection&&n.enable(24),M.diffuseRoughness&&n.enable(25),M.batchingColor&&n.enable(20),M.gradientMap&&n.enable(21),M.packedNormalMap&&n.enable(22),M.vertexNormals&&n.enable(23),b.push(n.mask),n.disableAll(),M.fog&&n.enable(0),M.useFog&&n.enable(1),M.flatShading&&n.enable(2),M.logarithmicDepthBuffer&&n.enable(3),M.reversedDepthBuffer&&n.enable(4),M.skinning&&n.enable(5),M.morphTargets&&n.enable(6),M.morphNormals&&n.enable(7),M.morphColors&&n.enable(8),M.premultipliedAlpha&&n.enable(9),M.shadowMapEnabled&&n.enable(10),M.doubleSided&&n.enable(11),M.flipSided&&n.enable(12),M.useDepthPacking&&n.enable(13),M.dithering&&n.enable(14),M.transmission&&n.enable(15),M.sheen&&n.enable(16),M.opaque&&n.enable(17),M.pointsUvs&&n.enable(18),M.decodeVideoTexture&&n.enable(19),M.decodeVideoTextureEmissive&&n.enable(20),M.alphaToCoverage&&n.enable(21),M.numLightProbeGrids>0&&n.enable(22),M.hasPositionAttribute&&n.enable(23),b.push(n.mask)}function _(b){let M=d[b.type],L;if(M){let F=vi[M];L=d_.clone(F.uniforms)}else L=b.uniforms;return L}function y(b,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new gT(e,M,b,r),c.push(L),h.set(M,L)),L}function x(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:T}}function yT(){let e=new WeakMap;function t(n){return e.has(n)}function a(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function i(n){e.delete(n)}function r(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:a,remove:i,update:r,dispose:s}}function TT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function wm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Em(){let e=[],t=0,a=[],i=[],r=[];function s(){t=0,a.length=0,i.length=0,r.length=0}function n(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,g,f){let _=e[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:n(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:f},e[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=n(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=f),t++,_}function l(d,p,m,v,g,f,_){_.reversedDepth===!0&&(g=-g);let y=o(d,p,m,v,g,f);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):a.push(y)}function c(d,p,m,v,g,f){let _=o(d,p,m,v,g,f);m.transmission>0?i.unshift(_):m.transparent===!0?r.unshift(_):a.unshift(_)}function h(d,p){a.length>1&&a.sort(d||TT),i.length>1&&i.sort(p||wm),r.length>1&&r.sort(p||wm)}function u(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:a,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function wT(){let e=new WeakMap;function t(i,r){let s=e.get(i),n;return s===void 0?(n=new Em,e.set(i,[n])):r>=s.length?(n=new Em,s.push(n)):n=s[r],n}function a(){e=new WeakMap}return{get:t,dispose:a}}function ET(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"SunLight":case"DirectionalLight":a={direction:new j,color:new ze};break;case"SpotLight":a={position:new j,direction:new j,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new j,color:new ze,distance:0,decay:0};break;case"HemisphereLight":a={direction:new j,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":a={color:new ze,position:new j,halfWidth:new j,halfHeight:new j};break}return e[t.id]=a,a}}}function AT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=a,a}}}var ST=0;function RT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function CT(e){let t=new ET,a=AT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new Je,n=new Je;function o(c){let h=0,u=0,d=0,p=0,m=0,v=0,g=0,f=0,_=0,y=0,x=0,A=0,T=0,b=0,M=0,L=0;c.sort(RT);for(let k=0,H=c.length;k<H;k++){let N=c[k],I=N.color,G=N.intensity,Z=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fr?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=I.r*G,u+=I.g*G,d+=I.b*G;else if(N.isSunLight){let ae=t.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Q=a.get(N);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=q;let xe=$.getViewportCount();for(let we=0;we<xe;we++)i.sunShadowMatrix[v+we]=$.getMatrix(we),i.sunShadowCascade[v+we]=$._cascadeData[we];v+=xe,m++}i.sun[p]=ae,p++}else if(N.isDirectionalLight){let ae=t.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Q=a.get(N);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=N.shadow.matrix,A++}i.directional[g]=ae,g++}else if(N.isSpotLight){let ae=t.get(N);ae.position.setFromMatrixPosition(N.matrixWorld),ae.color.copy(I).multiplyScalar(G),ae.distance=Z,ae.coneCos=Math.cos(N.angle),ae.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ae.decay=N.decay,i.spot[_]=ae;let $=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,$.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[_]=$.matrix,N.castShadow){let Q=a.get(N);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=q,b++}_++}else if(N.isRectAreaLight){let ae=t.get(N);ae.color.copy(I).multiplyScalar(G),ae.halfWidth.set(N.width*.5,0,0),ae.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=ae,y++}else if(N.isPointLight){let ae=t.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),ae.distance=N.distance,ae.decay=N.decay,N.castShadow){let $=N.shadow,Q=a.get(N);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,i.pointShadow[f]=Q,i.pointShadowMap[f]=q,i.pointShadowMatrix[f]=N.shadow.matrix,T++}i.point[f]=ae,f++}else if(N.isHemisphereLight){let ae=t.get(N);ae.skyColor.copy(N.color).multiplyScalar(G),ae.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[x]=ae,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==f||F.spotLength!==_||F.rectAreaLength!==y||F.hemiLength!==x||F.numSunShadows!==m||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==b||F.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=f,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,F.sunLength=p,F.directionalLength=g,F.pointLength=f,F.spotLength=_,F.rectAreaLength=y,F.hemiLength=x,F.numSunShadows=m,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=b,F.numSpotMaps=M,i.version=ST++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0,g=0,f=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let x=c[_];if(x.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(f),u++}else if(x.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),d++}else if(x.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(f),n.identity(),s.copy(x.matrixWorld),s.premultiply(f),n.extractRotation(s),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(n),A.halfHeight.applyMatrix4(n),v++}else if(x.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function Am(e){let t=new CT(e),a=[],i=[],r=[];function s(u){h.camera=u,a.length=0,i.length=0,r.length=0}function n(u){u.isLightProbeGrid?r.push(u):a.push(u)}function o(u){i.push(u)}function l(){t.setup(a),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(a,u)}let h={lightsArray:a,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:n,pushShadow:o}}function LT(e){let t=new WeakMap;function a(r,s=0){let n=t.get(r),o;return n===void 0?(o=new Am(e),t.set(r,[o])):s>=n.length?(o=new Am(e),n.push(o)):o=n[s],o}function i(){t=new WeakMap}return{get:a,dispose:i}}var PT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DT=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],UT=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Sm=new Je,mn=new j,ph=new j;function IT(e,t,a){let i=new Ln,r=new qe,s=new qe,n=new ct,o=new m_,l=new g_,c={},h=a.maxTextureSize,u={[Vi]:_a,[_a]:Vi,[Ua]:Ua},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:PT,fragmentShader:NT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new da;m.setAttribute("position",new ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ra(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let f=this.type;this.render=function(T,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Dv&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let L=e.getRenderTarget(),F=e.getActiveCubeFace(),k=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Ur),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=f!==this.type;N&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=T.length;I<G;I++){let Z=T[I],q=Z.shadow;if(q===void 0){Ne("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ae=q.getFrameExtents();r.multiply(ae),s.copy(q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ae.x),r.x=s.x*ae.x,q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ae.y),r.y=s.y*ae.y,q.mapSize.y=s.y));let $=e.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===vn){if(Z.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Fa(r.x,r.y,{format:Fr,type:Oa,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new As(r.x,r.y,Ia),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=qi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Tt,q.map.depthTexture.magFilter=Tt}else Z.isPointLight?(q.map=new Lu(r.x),q.map.depthTexture=new Rg(r.x,xi)):(q.map=new Fa(r.x,r.y),q.map.depthTexture=new As(r.x,r.y,xi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=qi,this.type===Yo?(q.map.depthTexture.compareFunction=$?tg:eg,q.map.depthTexture.minFilter=Ut,q.map.depthTexture.magFilter=Ut):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Tt,q.map.depthTexture.magFilter=Tt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let Q=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,M);let xe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let we=0;we<Q;we++){let ie=q.getCamera(we);if(Z.isPointLight){let ce=q.camera,Se=q.matrix,De=Z.distance||ce.far;De!==ce.far&&(ce.far=De,ce.updateProjectionMatrix()),mn.setFromMatrixPosition(Z.matrixWorld),ce.position.copy(mn),ph.copy(ce.position),ph.add(DT[we]),ce.up.copy(UT[we]),ce.lookAt(ph),ce.updateMatrixWorld(),Se.makeTranslation(-mn.x,-mn.y,-mn.z),Sm.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Sm,ce.coordinateSystem,ce.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)e.setRenderTarget(q.map,we),e.clear();else{we===0&&(e.setRenderTarget(q.map),e.clear());let ce=q.getViewport(we);n.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),H.viewport(n)}i=q.getFrustum(we),x(b,M,ie,Z,xe,this.type)}q.isPointLightShadow!==!0&&this.type===vn&&_(q,M),q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(L,F,k)};function _(T,b){let M=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Fa(r.x,r.y,{format:Fr,type:Oa}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(b,null,M,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(b,null,M,p,v,null)}function y(T,b,M,L){let F=null,k=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)F=k;else if(F=M.isPointLight===!0?l:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let H=F.uuid,N=b.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let G=I[N];G===void 0&&(G=F.clone(),I[N]=G,b.addEventListener("dispose",A)),F=G}if(F.visible=b.visible,F.wireframe=b.wireframe,L===vn?F.side=b.shadowSide!==null?b.shadowSide:b.side:F.side=b.shadowSide!==null?b.shadowSide:u[b.side],F.alphaMap=b.alphaMap,F.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,F.map=b.map,F.clipShadows=b.clipShadows,F.clippingPlanes=b.clippingPlanes,F.clipIntersection=b.clipIntersection,F.displacementMap=b.displacementMap,F.displacementScale=b.displacementScale,F.displacementBias=b.displacementBias,F.wireframeLinewidth=b.wireframeLinewidth,F.linewidth=b.linewidth,M.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let H=e.properties.get(F);H.light=M}return F}function x(T,b,M,L,F,k){if(T.visible===!1)return;if(T.layers.test(F)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===vn)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let N=t.update(T),I=T.material;if(Array.isArray(I)){let G=N.groups;for(let Z=0,q=G.length;Z<q;Z++){let ae=G[Z],$=I[ae.materialIndex];if($&&$.visible){let Q=y(T,$,L,k);T.onBeforeShadow(e,T,b,M,N,Q,ae),e.renderBufferDirect(M,null,N,Q,T,ae),T.onAfterShadow(e,T,b,M,N,Q,ae)}}}else if(I.visible){let G=y(T,I,L,k);T.onBeforeShadow(e,T,b,M,N,G,null),e.renderBufferDirect(M,null,N,G,T,null),T.onAfterShadow(e,T,b,M,N,G,null)}}let H=T.children;for(let N=0,I=H.length;N<I;N++)x(H[N],b,M,L,F,k)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let M=c[b],L=T.target.uuid;L in M&&(M[L].dispose(),delete M[L])}}}function FT(e,t){function a(){let U=!1,le=new ct,re=null,ue=new ct(0,0,0,0);return{setMask:function(Ee){re!==Ee&&!U&&(e.colorMask(Ee,Ee,Ee,Ee),re=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,Me,se,Fe,tt){tt===!0&&(Ee*=Fe,Me*=Fe,se*=Fe),le.set(Ee,Me,se,Fe),ue.equals(le)===!1&&(e.clearColor(Ee,Me,se,Fe),ue.copy(le))},reset:function(){U=!1,re=null,ue.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,re=null,ue=null,Ee=null;return{setReversed:function(Me){if(le!==Me){let se=t.get("EXT_clip_control");Me?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),le=Me;let Fe=Ee;Ee=null,this.setClear(Fe)}},getReversed:function(){return le},setTest:function(Me){Me?me(e.DEPTH_TEST):Qe(e.DEPTH_TEST)},setMask:function(Me){re!==Me&&!U&&(e.depthMask(Me),re=Me)},setFunc:function(Me){if(le&&(Me=fb[Me]),ue!==Me){switch(Me){case vh:e.depthFunc(e.NEVER);break;case bh:e.depthFunc(e.ALWAYS);break;case _h:e.depthFunc(e.LESS);break;case wn:e.depthFunc(e.LEQUAL);break;case xh:e.depthFunc(e.EQUAL);break;case Mh:e.depthFunc(e.GEQUAL);break;case yh:e.depthFunc(e.GREATER);break;case Th:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Me}},setLocked:function(Me){U=Me},setClear:function(Me){Ee!==Me&&(Ee=Me,le&&(Me=1-Me),e.clearDepth(Me))},reset:function(){U=!1,re=null,ue=null,Ee=null,le=!1}}}function r(){let U=!1,le=null,re=null,ue=null,Ee=null,Me=null,se=null,Fe=null,tt=null;return{setTest:function(Oe){U||(Oe?me(e.STENCIL_TEST):Qe(e.STENCIL_TEST))},setMask:function(Oe){le!==Oe&&!U&&(e.stencilMask(Oe),le=Oe)},setFunc:function(Oe,Te,at){(re!==Oe||ue!==Te||Ee!==at)&&(e.stencilFunc(Oe,Te,at),re=Oe,ue=Te,Ee=at)},setOp:function(Oe,Te,at){(Me!==Oe||se!==Te||Fe!==at)&&(e.stencilOp(Oe,Te,at),Me=Oe,se=Te,Fe=at)},setLocked:function(Oe){U=Oe},setClear:function(Oe){tt!==Oe&&(e.clearStencil(Oe),tt=Oe)},reset:function(){U=!1,le=null,re=null,ue=null,Ee=null,Me=null,se=null,Fe=null,tt=null}}}let s=new a,n=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],v=null,g=!1,f=null,_=null,y=null,x=null,A=null,T=null,b=null,M=new ze(0,0,0),L=0,F=!1,k=null,H=null,N=null,I=null,G=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ae=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),q=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=ae>=2);let Q=null,xe={},we=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ce=new ct().fromArray(we),Se=new ct().fromArray(ie);function De(U,le,re,ue){let Ee=new Uint8Array(4),Me=e.createTexture();e.bindTexture(U,Me),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<re;se++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(le,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Ee):e.texImage2D(le+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Me}let Ie={};Ie[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),Ie[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ie[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),me(e.DEPTH_TEST),n.setFunc(wn),Nt(!1),Yt(nf),me(e.CULL_FACE),$t(Ur);function me(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function Qe(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function nt(U,le){return U===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===le&&d[e.READ_FRAMEBUFFER]===le?!1:(e.bindFramebuffer(e.FRAMEBUFFER,le),d[e.DRAW_FRAMEBUFFER]=le,d[e.READ_FRAMEBUFFER]=le,!0):d[U]===le?!1:(e.bindFramebuffer(U,le),d[U]=le,!0)}function Be(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),d[U]||null}function Kt(U,le){let re=m,ue=!1;if(U){re=p.get(le),re===void 0&&(re=[],p.set(le,re));let Ee=U.textures;if(re.length!==Ee.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,se=Ee.length;Me<se;Me++)re[Me]=e.COLOR_ATTACHMENT0+Me;re.length=Ee.length,ue=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,ue=!0);ue&&e.drawBuffers(re)}function Ba(U){return v!==U?(e.useProgram(U),v=U,!0):!1}let Jt={[gs]:e.FUNC_ADD,[Uv]:e.FUNC_SUBTRACT,[Iv]:e.FUNC_REVERSE_SUBTRACT};Jt[Fv]=e.MIN,Jt[Ov]=e.MAX;let kt={[kv]:e.ZERO,[Im]:e.ONE,[Bv]:e.SRC_COLOR,[Fm]:e.SRC_ALPHA,[jv]:e.SRC_ALPHA_SATURATE,[Hv]:e.DST_COLOR,[Gv]:e.DST_ALPHA,[zv]:e.ONE_MINUS_SRC_COLOR,[ou]:e.ONE_MINUS_SRC_ALPHA,[qv]:e.ONE_MINUS_DST_COLOR,[Vv]:e.ONE_MINUS_DST_ALPHA,[Wv]:e.CONSTANT_COLOR,[Xv]:e.ONE_MINUS_CONSTANT_COLOR,[Kv]:e.CONSTANT_ALPHA,[Jv]:e.ONE_MINUS_CONSTANT_ALPHA};function $t(U,le,re,ue,Ee,Me,se,Fe,tt,Oe){if(U===Ur){g===!0&&(Qe(e.BLEND),g=!1);return}if(g===!1&&(me(e.BLEND),g=!0),U!==Um){if(U!==f||Oe!==F){if((_!==gs||A!==gs)&&(e.blendEquation(e.FUNC_ADD),_=gs,A=gs),Oe)switch(U){case or:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tn:e.blendFunc(e.ONE,e.ONE);break;case of:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case lf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:He("WebGLState: Invalid blending: ",U);break}else switch(U){case or:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case of:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",U);break}y=null,x=null,T=null,b=null,M.set(0,0,0),L=0,f=U,F=Oe}return}Ee=Ee||le,Me=Me||re,se=se||ue,(le!==_||Ee!==A)&&(e.blendEquationSeparate(Jt[le],Jt[Ee]),_=le,A=Ee),(re!==y||ue!==x||Me!==T||se!==b)&&(e.blendFuncSeparate(kt[re],kt[ue],kt[Me],kt[se]),y=re,x=ue,T=Me,b=se),(Fe.equals(M)===!1||tt!==L)&&(e.blendColor(Fe.r,Fe.g,Fe.b,tt),M.copy(Fe),L=tt),f=U,F=!1}function ja(U,le){U.side===Ua?Qe(e.CULL_FACE):me(e.CULL_FACE);let re=U.side===_a;le&&(re=!re),Nt(re),U.blending===or&&U.transparent===!1?$t(Ur):$t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),n.setFunc(U.depthFunc),n.setTest(U.depthTest),n.setMask(U.depthWrite),s.setMask(U.colorWrite);let ue=U.stencilWrite;o.setTest(ue),ue&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fa(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){k!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),k=U)}function Yt(U){U!==Pv?(me(e.CULL_FACE),U!==H&&(U===nf?e.cullFace(e.BACK):U===Nv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Qe(e.CULL_FACE),H=U}function La(U){U!==N&&(q&&e.lineWidth(U),N=U)}function fa(U,le,re){U?(me(e.POLYGON_OFFSET_FILL),(I!==le||G!==re)&&(I=le,G=re,n.getReversed()&&(le=-le,re=-re),e.polygonOffset(le,re))):Qe(e.POLYGON_OFFSET_FILL)}function Wa(U){U?me(e.SCISSOR_TEST):Qe(e.SCISSOR_TEST)}function V(U){U===void 0&&(U=e.TEXTURE0+Z-1),Q!==U&&(e.activeTexture(U),Q=U)}function Xa(U,le,re){re===void 0&&(Q===null?re=e.TEXTURE0+Z-1:re=Q);let ue=xe[re];ue===void 0&&(ue={type:void 0,texture:void 0},xe[re]=ue),(ue.type!==U||ue.texture!==le)&&(Q!==re&&(e.activeTexture(re),Q=re),e.bindTexture(U,le||Ie[U]),ue.type=U,ue.texture=le)}function dt(){let U=xe[Q];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function qt(){try{e.compressedTexImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function pe(){try{e.compressedTexImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function vt(){try{e.texSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function Ge(){try{e.texSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function sa(){try{e.compressedTexSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function P(){try{e.texStorage2D(...arguments)}catch(U){He("WebGLState:",U)}}function w(){try{e.texStorage3D(...arguments)}catch(U){He("WebGLState:",U)}}function X(){try{e.texImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function ne(){try{e.texImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function te(U){return u[U]!==void 0?u[U]:e.getParameter(U)}function ge(U,le){u[U]!==le&&(e.pixelStorei(U,le),u[U]=le)}function fe(U){ce.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function z(U){Se.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function oe(U,le){let re=c.get(le);re===void 0&&(re=new WeakMap,c.set(le,re));let ue=re.get(U);ue===void 0&&(ue=e.getUniformBlockIndex(le,U.name),e.uniformBlockBinding(le,ue,ue),re.set(U,ue))}function ye(U,le,re){let ue=c.get(le).get(U);l[ue]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,re),l[ue]=re)}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,xe={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,f=null,_=null,y=null,x=null,A=null,T=null,b=null,M=new ze(0,0,0),L=0,F=!1,k=null,H=null,N=null,I=null,G=null,ce.set(0,0,e.canvas.width,e.canvas.height),Se.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:me,disable:Qe,bindFramebuffer:nt,getBoundFramebuffer:Be,drawBuffers:Kt,useProgram:Ba,setBlending:$t,setMaterial:ja,setFlipSided:Nt,setCullFace:Yt,setLineWidth:La,setPolygonOffset:fa,setScissorTest:Wa,activeTexture:V,bindTexture:Xa,unbindTexture:dt,compressedTexImage2D:qt,compressedTexImage3D:pe,texImage2D:X,texImage3D:ne,pixelStorei:ge,getParameter:te,updateUBOMapping:oe,uniformBlockBinding:ye,texStorage2D:P,texStorage3D:w,texSubImage2D:vt,texSubImage3D:Ge,compressedTexSubImage2D:je,compressedTexSubImage3D:sa,scissor:fe,viewport:z,reset:Ue}}function OT(e,t,a,i,r,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,w){return g?new OffscreenCanvas(P,w):Cn("canvas")}function _(P,w,X){let ne=1,te=sa(P);if((te.width>X||te.height>X)&&(ne=X/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(ne*te.width),fe=Math.floor(ne*te.height);d===void 0&&(d=f(ge,fe));let z=w?f(ge,fe):d;return z.width=ge,z.height=fe,z.getContext("2d").drawImage(P,0,0,ge,fe),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+fe+")."),z}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function y(P){return P.type===Ia&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function x(P){e.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(P,w,X,ne,te,ge=!1){if(P!==null){if(e[P]!==void 0)return e[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe;ne&&(fe=t.get("EXT_texture_norm16"),fe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=w;if(w===e.RED&&(X===e.FLOAT&&(z=e.R32F),X===e.HALF_FLOAT&&(z=e.R16F),X===e.UNSIGNED_BYTE&&(z=e.R8),X===e.UNSIGNED_SHORT&&fe&&(z=fe.R16_EXT),X===e.SHORT&&fe&&(z=fe.R16_SNORM_EXT)),w===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.R8UI),X===e.UNSIGNED_SHORT&&(z=e.R16UI),X===e.UNSIGNED_INT&&(z=e.R32UI),X===e.BYTE&&(z=e.R8I),X===e.SHORT&&(z=e.R16I),X===e.INT&&(z=e.R32I)),w===e.RG&&(X===e.FLOAT&&(z=e.RG32F),X===e.HALF_FLOAT&&(z=e.RG16F),X===e.UNSIGNED_BYTE&&(z=e.RG8),X===e.UNSIGNED_SHORT&&fe&&(z=fe.RG16_EXT),X===e.SHORT&&fe&&(z=fe.RG16_SNORM_EXT)),w===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RG8UI),X===e.UNSIGNED_SHORT&&(z=e.RG16UI),X===e.UNSIGNED_INT&&(z=e.RG32UI),X===e.BYTE&&(z=e.RG8I),X===e.SHORT&&(z=e.RG16I),X===e.INT&&(z=e.RG32I)),w===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RGB8UI),X===e.UNSIGNED_SHORT&&(z=e.RGB16UI),X===e.UNSIGNED_INT&&(z=e.RGB32UI),X===e.BYTE&&(z=e.RGB8I),X===e.SHORT&&(z=e.RGB16I),X===e.INT&&(z=e.RGB32I)),w===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),X===e.UNSIGNED_INT&&(z=e.RGBA32UI),X===e.BYTE&&(z=e.RGBA8I),X===e.SHORT&&(z=e.RGBA16I),X===e.INT&&(z=e.RGBA32I)),w===e.RGB&&(X===e.UNSIGNED_SHORT&&fe&&(z=fe.RGB16_EXT),X===e.SHORT&&fe&&(z=fe.RGB16_SNORM_EXT),X===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),w===e.RGBA){let oe=ge?hl:Ye.getTransfer(te);X===e.FLOAT&&(z=e.RGBA32F),X===e.HALF_FLOAT&&(z=e.RGBA16F),X===e.UNSIGNED_BYTE&&(z=oe===ht?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT&&fe&&(z=fe.RGBA16_EXT),X===e.SHORT&&fe&&(z=fe.RGBA16_SNORM_EXT),X===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function b(P,w){let X;return P?w===null||w===xi||w===ys?X=e.DEPTH24_STENCIL8:w===Ia?X=e.DEPTH32F_STENCIL8:w===En&&(X=e.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xi||w===ys?X=e.DEPTH_COMPONENT24:w===Ia?X=e.DEPTH_COMPONENT32F:w===En&&(X=e.DEPTH_COMPONENT16),X}function M(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tt&&P.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function L(P){let w=new WeakRef(P);i.get(P).__ref=w,m.add(w),v.register(P,w,w)}function F(P){let w=i.get(P).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function k(P){N(P.target)}function H(P){I(P.target)}function N(P){P.removeEventListener("dispose",k),F(P),Z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",H),F(P),ae(P)}function G(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):N(w))}m.clear(),u.clear()}function Z(P){let w=i.get(P);if(w.__webglInit===void 0)return;let X=P.source,ne=p.get(X);if(ne){let te=ne[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&q(P),Object.keys(ne).length===0&&p.delete(X)}i.remove(P)}function q(P){let w=i.get(P);e.deleteTexture(w.__webglTexture);let X=P.source,ne=p.get(X);delete ne[w.__cacheKey],n.memory.textures--}function ae(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&N(X),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ge=0;ge<w.__webglFramebuffer[te].length;ge++)e.deleteFramebuffer(w.__webglFramebuffer[te][ge]);else e.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)e.deleteFramebuffer(w.__webglFramebuffer[te]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=P.textures;for(let te=0,ge=ne.length;te<ge;te++){let fe=i.get(ne[te]);fe.__webglTexture&&(e.deleteTexture(fe.__webglTexture),n.memory.textures--),i.remove(ne[te])}i.remove(P)}let $=0;function Q(){$=0}function xe(){return $}function we(P){$=P}function ie(){let P=$;return P>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,P}function ce(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Se(P,w){let X=i.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ne=P.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(X,P,w);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);a.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+w)}function De(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){$t(X,P,w);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);a.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+w)}function Ie(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){$t(X,P,w);return}a.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+w)}function me(P,w){let X=i.get(P);if(P.version>0&&X.__version!==P.version){ja(X,P,w);return}a.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+w)}let Qe={[_i]:e.REPEAT,[Sa]:e.CLAMP_TO_EDGE,[ol]:e.MIRRORED_REPEAT},nt={[Tt]:e.NEAREST,[el]:e.NEAREST_MIPMAP_NEAREST,[wh]:e.NEAREST_MIPMAP_LINEAR,[Ut]:e.LINEAR,[Wm]:e.LINEAR_MIPMAP_NEAREST,[Hi]:e.LINEAR_MIPMAP_LINEAR},Be={[rb]:e.NEVER,[ag]:e.ALWAYS,[sb]:e.LESS,[eg]:e.LEQUAL,[nb]:e.EQUAL,[tg]:e.GEQUAL,[ob]:e.GREATER,[lb]:e.NOTEQUAL};function Kt(P,w){let X=w.magFilter,ne=w.minFilter;if(w.type===Ia&&w.format!==qi&&w.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((X!==Tt||ne!==Tt&&ne!==el)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Tt,ne=ne!==Tt&&ne!==Ut&&w.mipmaps.length>0?el:Tt),e.texParameteri(P,e.TEXTURE_WRAP_S,Qe[w.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,Qe[w.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,Qe[w.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,nt[X]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,nt[ne]),w.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tt||w.minFilter!==wh&&w.minFilter!==Hi||w.type===Ia&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ba(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",k),L(w));let ne=w.source,te=p.get(ne);te===void 0&&(te={},p.set(ne,te));let ge=ce(w);if(ge!==P.__cacheKey){te[ge]===void 0&&(te[ge]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,X=!0),te[ge].usedTimes++;let fe=te[P.__cacheKey];fe!==void 0&&(te[P.__cacheKey].usedTimes--,fe.usedTimes===0&&q(w)),P.__cacheKey=ge,P.__webglTexture=te[ge].texture}return X}function Jt(P,w,X){return Math.floor(Math.floor(P/X)/w)}function kt(P,w,X,ne){let te=P.updateRanges;if(te.length===0)a.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,X,ne,w.data);else{te.sort((ye,Ue)=>ye.start-Ue.start);let ge=0;for(let ye=1;ye<te.length;ye++){let Ue=te[ge],U=te[ye],le=Ue.start+Ue.count,re=Jt(U.start,w.width,4),ue=Jt(Ue.start,w.width,4);U.start<=le+1&&re===ue&&Jt(U.start+U.count-1,w.width,4)===re?Ue.count=Math.max(Ue.count,U.start+U.count-Ue.start):(++ge,te[ge]=U)}te.length=ge+1;let fe=a.getParameter(e.UNPACK_ROW_LENGTH),z=a.getParameter(e.UNPACK_SKIP_PIXELS),oe=a.getParameter(e.UNPACK_SKIP_ROWS);a.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let ye=0,Ue=te.length;ye<Ue;ye++){let U=te[ye],le=Math.floor(U.start/4),re=Math.ceil(U.count/4),ue=le%w.width,Ee=Math.floor(le/w.width),Me=re;a.pixelStorei(e.UNPACK_SKIP_PIXELS,ue),a.pixelStorei(e.UNPACK_SKIP_ROWS,Ee),a.texSubImage2D(e.TEXTURE_2D,0,ue,Ee,Me,1,X,ne,w.data)}P.clearUpdateRanges(),a.pixelStorei(e.UNPACK_ROW_LENGTH,fe),a.pixelStorei(e.UNPACK_SKIP_PIXELS,z),a.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function $t(P,w,X){let ne=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=e.TEXTURE_3D);let te=Ba(P,w),ge=w.source;a.bindTexture(ne,P.__webglTexture,e.TEXTURE0+X);let fe=i.get(ge);if(ge.version!==fe.__version||te===!0){if(a.activeTexture(e.TEXTURE0+X),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){let se=Ye.getPrimaries(Ye.workingColorSpace),Fe=w.colorSpace===Qa?null:Ye.getPrimaries(w.colorSpace),tt=w.colorSpace===Qa||se===Fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}a.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let z=_(w.image,!1,r.maxTextureSize);z=je(w,z);let oe=s.convert(w.format,w.colorSpace),ye=s.convert(w.type),Ue=T(w.internalFormat,oe,ye,w.normalized,w.colorSpace,w.isVideoTexture);Kt(ne,w);let U,le=w.mipmaps,re=w.isVideoTexture!==!0,ue=fe.__version===void 0||te===!0,Ee=ge.dataReady,Me=M(w,z);if(w.isDepthTexture)Ue=b(w.format===Bi,w.type),ue&&(re?a.texStorage2D(e.TEXTURE_2D,1,Ue,z.width,z.height):a.texImage2D(e.TEXTURE_2D,0,Ue,z.width,z.height,0,oe,ye,null));else if(w.isDataTexture)if(le.length>0){re&&ue&&a.texStorage2D(e.TEXTURE_2D,Me,Ue,le[0].width,le[0].height);for(let se=0,Fe=le.length;se<Fe;se++)U=le[se],re?Ee&&a.texSubImage2D(e.TEXTURE_2D,se,0,0,U.width,U.height,oe,ye,U.data):a.texImage2D(e.TEXTURE_2D,se,Ue,U.width,U.height,0,oe,ye,U.data);w.generateMipmaps=!1}else re?(ue&&a.texStorage2D(e.TEXTURE_2D,Me,Ue,z.width,z.height),Ee&&kt(w,z,oe,ye)):a.texImage2D(e.TEXTURE_2D,0,Ue,z.width,z.height,0,oe,ye,z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&ue&&a.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ue,le[0].width,le[0].height,z.depth);for(let se=0,Fe=le.length;se<Fe;se++)if(U=le[se],w.format!==ei)if(oe!==null)if(re){if(Ee)if(w.layerUpdates.size>0){let tt=sm(U.width,U.height,w.format,w.type);for(let Oe of w.layerUpdates){let Te=U.data.subarray(Oe*tt/U.data.BYTES_PER_ELEMENT,(Oe+1)*tt/U.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,Oe,U.width,U.height,1,oe,Te)}}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,U.width,U.height,z.depth,oe,U.data)}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,Ue,U.width,U.height,z.depth,0,U.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ee&&a.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,U.width,U.height,z.depth,oe,ye,U.data):a.texImage3D(e.TEXTURE_2D_ARRAY,se,Ue,U.width,U.height,z.depth,0,oe,ye,U.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&ue&&a.texStorage2D(e.TEXTURE_2D,Me,Ue,le[0].width,le[0].height);for(let se=0,Fe=le.length;se<Fe;se++)U=le[se],w.format!==ei?oe!==null?re?Ee&&a.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,U.width,U.height,oe,U.data):a.compressedTexImage2D(e.TEXTURE_2D,se,Ue,U.width,U.height,0,U.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ee&&a.texSubImage2D(e.TEXTURE_2D,se,0,0,U.width,U.height,oe,ye,U.data):a.texImage2D(e.TEXTURE_2D,se,Ue,U.width,U.height,0,oe,ye,U.data)}else if(w.isDataArrayTexture)if(re){if(ue&&a.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ue,z.width,z.height,z.depth),Ee)if(w.layerUpdates.size>0){let se=sm(z.width,z.height,w.format,w.type);for(let Fe of w.layerUpdates){let tt=z.data.subarray(Fe*se/z.data.BYTES_PER_ELEMENT,(Fe+1)*se/z.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Fe,z.width,z.height,1,oe,ye,tt)}w.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,oe,ye,z.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,Ue,z.width,z.height,z.depth,0,oe,ye,z.data);else if(w.isData3DTexture)re?(ue&&a.texStorage3D(e.TEXTURE_3D,Me,Ue,z.width,z.height,z.depth),Ee&&a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,oe,ye,z.data)):a.texImage3D(e.TEXTURE_3D,0,Ue,z.width,z.height,z.depth,0,oe,ye,z.data);else if(w.isFramebufferTexture){if(ue)if(re)a.texStorage2D(e.TEXTURE_2D,Me,Ue,z.width,z.height);else{let se=z.width,Fe=z.height;for(let tt=0;tt<Me;tt++)a.texImage2D(e.TEXTURE_2D,tt,Ue,se,Fe,0,oe,ye,null),se>>=1,Fe>>=1}}else if(w.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let se=e.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==se){se.appendChild(z),u.add(w),se.onpaint=Te=>{let at=Te.changedElements;for(let ft of u)at.includes(ft.image)&&(ft.needsUpdate=!0)},se.requestPaint();return}let Fe;try{Fe=se.getElementImageDefaultSize(z)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;se.requestPaint();return}let tt=Math.ceil(Fe.width),Oe=Math.ceil(Fe.height);if(tt===0||Oe===0)return;(ue||P.__width!==tt||P.__height!==Oe)&&(a.texImage2D(e.TEXTURE_2D,0,e.RGBA8,tt,Oe,0,e.RGBA,e.UNSIGNED_BYTE,null),P.__width=tt,P.__height=Oe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:tt,height:Oe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&ue){let se=sa(le[0]);a.texStorage2D(e.TEXTURE_2D,Me,Ue,se.width,se.height)}for(let se=0,Fe=le.length;se<Fe;se++)U=le[se],re?Ee&&a.texSubImage2D(e.TEXTURE_2D,se,0,0,oe,ye,U):a.texImage2D(e.TEXTURE_2D,se,Ue,oe,ye,U);w.generateMipmaps=!1}else if(re){if(ue){let se=sa(z);a.texStorage2D(e.TEXTURE_2D,Me,Ue,se.width,se.height)}Ee&&a.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,ye,z)}else a.texImage2D(e.TEXTURE_2D,0,Ue,oe,ye,z);y(w)&&w.mipmapsAutoUpdate===!0&&x(ne),fe.__version=ge.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ja(P,w,X){if(w.image.length!==6)return;let ne=Ba(P,w),te=w.source;a.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+X);let ge=i.get(te);if(te.version!==ge.__version||ne===!0){a.activeTexture(e.TEXTURE0+X);let fe=Ye.getPrimaries(Ye.workingColorSpace),z=w.colorSpace===Qa?null:Ye.getPrimaries(w.colorSpace),oe=w.colorSpace===Qa||fe===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Te=0;Te<6;Te++)!ye&&!Ue?U[Te]=_(w.image[Te],!0,r.maxCubemapSize):U[Te]=Ue?w.image[Te].image:w.image[Te],U[Te]=je(w,U[Te]);let le=U[0],re=s.convert(w.format,w.colorSpace),ue=s.convert(w.type),Ee=T(w.internalFormat,re,ue,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,se=ge.__version===void 0||ne===!0,Fe=te.dataReady,tt=M(w,le);Kt(e.TEXTURE_CUBE_MAP,w);let Oe;if(w.isDepthTexture){if(Ee=b(w.format===Bi,w.type),se)if(Me)a.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,le.width,le.height);else for(let Te=0;Te<6;Te++)a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,le.width,le.height,0,re,ue,null)}else if(ye){Me&&se&&a.texStorage2D(e.TEXTURE_CUBE_MAP,tt,Ee,le.width,le.height);for(let Te=0;Te<6;Te++){Oe=U[Te].mipmaps;for(let at=0;at<Oe.length;at++){let ft=Oe[at];w.format!==ei?re!==null?Me?Fe&&a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,ft.width,ft.height,re,ft.data):a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Ee,ft.width,ft.height,0,ft.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?Fe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,ft.width,ft.height,re,ue,ft.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,Ee,ft.width,ft.height,0,re,ue,ft.data)}}}else{if(Oe=w.mipmaps,Me&&se){Oe.length>0&&tt++;let Te=sa(U[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,tt,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ue){Me?Fe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,U[Te].width,U[Te].height,re,ue,U[Te].data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,U[Te].width,U[Te].height,0,re,ue,U[Te].data);for(let at=0;at<Oe.length;at++){let ft=Oe[at].image[Te].image;Me?Fe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,ft.width,ft.height,re,ue,ft.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Ee,ft.width,ft.height,0,re,ue,ft.data)}}else{Me?Fe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,ue,U[Te]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,re,ue,U[Te]);for(let at=0;at<Oe.length;at++){let ft=Oe[at];Me?Fe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,re,ue,ft.image[Te]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,Ee,re,ue,ft.image[Te])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ge.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Nt(P,w,X,ne,te,ge){let fe=s.convert(X.format,X.colorSpace),z=s.convert(X.type),oe=T(X.internalFormat,fe,z,X.normalized,X.colorSpace),ye=i.get(w),Ue=i.get(X);if(Ue.__renderTarget=w,!ye.__hasExternalTextures){let U=Math.max(1,w.width>>ge),le=Math.max(1,w.height>>ge);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?a.texImage3D(te,ge,oe,U,le,w.depth,0,fe,z,null):a.texImage2D(te,ge,oe,U,le,0,fe,z,null)}a.bindFramebuffer(e.FRAMEBUFFER,P),vt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,te,Ue.__webglTexture,0,pe(w)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,te,Ue.__webglTexture,ge),a.bindFramebuffer(e.FRAMEBUFFER,null)}function Yt(P,w,X){if(e.bindRenderbuffer(e.RENDERBUFFER,P),w.depthBuffer){let ne=w.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,ge=b(w.stencilBuffer,te),fe=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;vt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(w),ge,w.width,w.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(w),ge,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ge,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,P)}else{let ne=w.textures;for(let te=0;te<ne.length;te++){let ge=ne[te],fe=s.convert(ge.format,ge.colorSpace),z=s.convert(ge.type),oe=T(ge.internalFormat,fe,z,ge.normalized,ge.colorSpace);vt(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(w),oe,w.width,w.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(w),oe,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,oe,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function La(P,w,X){let ne=w.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(e.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let ge=ne?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),ne?me(w.depthTexture,0):Se(w.depthTexture,0);let fe=te.__webglTexture,z=pe(w),oe=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,ye=w.depthTexture.format===Bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===qi)vt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,oe,fe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,ye,oe,fe,0);else if(w.depthTexture.format===Bi)vt(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,oe,fe,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,ye,oe,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fa(P){let w=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ne}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ne=0;ne<6;ne++)La(w.__webglFramebuffer[ne],P,ne);else P.texture.mipmaps.length>0?La(w.__webglFramebuffer[0],P,0):La(w.__webglFramebuffer,P,0);else if(X){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(a.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=e.createRenderbuffer(),Yt(w.__webglDepthbuffer[ne],P,!1);else{let te=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ge)}}else if(P.texture.mipmaps.length>0?a.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]):a.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Yt(w.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,te)}a.bindFramebuffer(e.FRAMEBUFFER,null)}function Wa(P,w,X){let ne=i.get(P);w!==void 0&&Nt(ne.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&fa(P)}function V(P){let w=P.texture,X=i.get(P),ne=i.get(w);P.addEventListener("dispose",H),L(P);let te=P.textures,ge=P.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=w.version,n.memory.textures++),ge){X.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps.length>0){X.__webglFramebuffer[z]=[];for(let oe=0;oe<w.mipmaps.length;oe++)X.__webglFramebuffer[z][oe]=e.createFramebuffer()}else X.__webglFramebuffer[z]=e.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)X.__webglFramebuffer[z]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(fe)for(let z=0,oe=te.length;z<oe;z++){let ye=i.get(te[z]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),n.memory.textures++)}if(P.samples>0&&vt(P)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let z=0;z<te.length;z++){let oe=te[z];X.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[z]);let ye=s.convert(oe.format,oe.colorSpace),Ue=s.convert(oe.type),U=T(oe.internalFormat,ye,Ue,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),le=pe(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,le,U,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,X.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Yt(X.__webglDepthRenderbuffer,P,!0)),a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){a.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),Kt(e.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Nt(X.__webglFramebuffer[z][oe],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe);else Nt(X.__webglFramebuffer[z],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);y(w)?x(e.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),a.unbindTexture()}else if(fe){for(let z=0,oe=te.length;z<oe;z++){let ye=te[z],Ue=i.get(ye),U=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(U,Ue.__webglTexture),Kt(U,ye),Nt(X.__webglFramebuffer,P,ye,e.COLOR_ATTACHMENT0+z,U,0),y(ye)&&x(U)}a.unbindTexture()}else{let z=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(z,ne.__webglTexture),Kt(z,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Nt(X.__webglFramebuffer[oe],P,w,e.COLOR_ATTACHMENT0,z,oe);else Nt(X.__webglFramebuffer,P,w,e.COLOR_ATTACHMENT0,z,0);y(w)?x(z):w.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),a.unbindTexture()}P.depthBuffer&&fa(P)}function Xa(P){let w=P.textures;for(let X=0,ne=w.length;X<ne;X++){let te=w[X];if(y(te)&&te.mipmapsAutoUpdate===!0){let ge=A(P),fe=i.get(te).__webglTexture;a.bindTexture(ge,fe),x(ge),a.unbindTexture()}}}let dt=[];function qt(P){if(P.samples>0){if(vt(P)===!1){let w=P.textures,X=P.width,ne=P.height,te=e.COLOR_BUFFER_BIT,ge=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=i.get(P),z=w.length>1;if(z)for(let oe=0;oe<w.length;oe++)a.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);a.bindFramebuffer(e.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?a.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):a.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let oe=0;oe<w.length;oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);let ye=i.get(w[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,X,ne,0,0,X,ne,te,e.NEAREST),l===!0&&(dt.length=0,dt.push(e.COLOR_ATTACHMENT0+oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&dt.push(ge),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,dt))}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let oe=0;oe<w.length;oe++){a.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);let ye=i.get(w[oe]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,fe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,ye,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function pe(P){return Math.min(r.maxSamples,P.samples)}function vt(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(P){let w=n.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function je(P,w){let X=P.colorSpace,ne=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==ua&&X!==Qa&&(Ye.getTransfer(X)===ht?(ne!==ei||te!==Aa)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",X)),w}function sa(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=Q,this.getTextureUnits=xe,this.setTextureUnits=we,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=Ie,this.setTextureCube=me,this.rebindTextures=Wa,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Xa,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=fa,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=vt,this.dispose=G}function kT(e,t){function a(i,r=Qa){let s,n=Ye.getTransfer(r);if(i===Aa)return e.UNSIGNED_BYTE;if(i===cu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Jm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$m)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xm)return e.BYTE;if(i===Km)return e.SHORT;if(i===En)return e.UNSIGNED_SHORT;if(i===lu)return e.INT;if(i===xi)return e.UNSIGNED_INT;if(i===Ia)return e.FLOAT;if(i===Oa)return e.HALF_FLOAT;if(i===Ym)return e.ALPHA;if(i===Zm)return e.RGB;if(i===ei)return e.RGBA;if(i===qi)return e.DEPTH_COMPONENT;if(i===Bi)return e.DEPTH_STENCIL;if(i===uu)return e.RED;if(i===du)return e.RED_INTEGER;if(i===Fr)return e.RG;if(i===pu)return e.RG_INTEGER;if(i===fu)return e.RGBA_INTEGER;if(i===tl||i===al||i===il||i===rl)if(n===ht)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eh||i===Ah||i===Sh||i===Rh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ch||i===Lh||i===Ph||i===Nh||i===Dh||i===ll||i===Uh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ch||i===Lh)return n===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ph)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nh)return s.COMPRESSED_R11_EAC;if(i===Dh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return s.COMPRESSED_RG11_EAC;if(i===Uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ih||i===Fh||i===Oh||i===kh||i===Bh||i===zh||i===Gh||i===Vh||i===Hh||i===qh||i===jh||i===Wh||i===Xh||i===Kh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ih)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kh)return n===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jh||i===$h||i===Yh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Jh)return n===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zh||i===Qh||i===cl||i===eu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:a}}var BT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,GT=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let a=new Cg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,a=new ii({vertexShader:BT,fragmentShader:zT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ra(new Dn(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},VT=class extends kr{constructor(e,t){super();let a=this,i=null,r=1,s=null,n="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,m=typeof XRWebGLBinding<"u",v=new GT,g={},f=t.getContextAttributes(),_=null,y=null,x=[],A=[],T=new qe,b=null,M=null,L=new ha;L.viewport=new ct;let F=new ha;F.viewport=new ct;let k=[L,F],H=new z_,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=x[ie];return ce===void 0&&(ce=new Wc,x[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=x[ie];return ce===void 0&&(ce=new Wc,x[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=x[ie];return ce===void 0&&(ce=new Wc,x[ie]=ce),ce.getHandSpace()};function G(ie){let ce=A.indexOf(ie.inputSource);if(ce===-1)return;let Se=x[ce];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,l||s),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",q);for(let ie=0;ie<x.length;ie++){let ce=A[ie];ce!==null&&(A[ie]=null,x[ie].disconnect(ce))}N=null,I=null,v.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(_),d=null,u=null,h=null,i=null,y=null,we.stop(),a.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),M!==null){let ie=M.camera;ie.fov=M.fov,ie.zoom=M.zoom,ie.updateProjectionMatrix(),M=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,a.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){n=ie,a.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Se=null,De=null;f.depth&&(De=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=f.stencil?Bi:qi,Se=f.stencil?ys:xi);let Ie={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ie),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Fa(u.textureWidth,u.textureHeight,{format:ei,type:Aa,depthTexture:new As(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Fa(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(n),we.setContext(i),we.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(ie){for(let ce=0;ce<ie.removed.length;ce++){let Se=ie.removed[ce],De=A.indexOf(Se);De>=0&&(A[De]=null,x[De].disconnect(Se))}for(let ce=0;ce<ie.added.length;ce++){let Se=ie.added[ce],De=A.indexOf(Se);if(De===-1){for(let me=0;me<x.length;me++)if(me>=A.length){A.push(Se),De=me;break}else if(A[me]===null){A[me]=Se,De=me;break}if(De===-1)break}let Ie=x[De];Ie&&Ie.connect(Se)}}function ae(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let ce=ie.near,Se=ie.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),H.near=F.near=L.near=ce,H.far=F.far=L.far=Se,(N!==H.near||I!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,I=H.far),H.layers.mask=ie.layers.mask|6,L.layers.mask=H.layers.mask&-5,F.layers.mask=H.layers.mask&-3;let De=ie.parent,Ie=H.cameras;ae(H,De);for(let me=0;me<Ie.length;me++)ae(Ie[me],De);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),M===null&&ie.isPerspectiveCamera&&(M={camera:ie,fov:ie.fov,zoom:ie.zoom}),$(ie,H,De)};function $(ie,ce,Se){Se===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ws*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(ie){o=ie,u!==null&&(u.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(ie){return g[ie]};let Q=null;function xe(ie,ce){if(c=ce.getViewerPose(l||s),p=ce,c!==null){let Se=c.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let De=!1;Se.length!==H.cameras.length&&(H.cameras.length=0,De=!0);for(let me=0;me<Se.length;me++){let Qe=Se[me],nt=null;if(d!==null)nt=d.getViewport(Qe);else{let Kt=h.getViewSubImage(u,Qe);nt=Kt.viewport,me===0&&(e.setRenderTargetTextures(y,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(y))}let Be=k[me];Be===void 0&&(Be=new ha,Be.layers.enable(me),Be.viewport=new ct,k[me]=Be),Be.matrix.fromArray(Qe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Qe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(nt.x,nt.y,nt.width,nt.height),me===0&&(H.matrix.copy(Be.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),De===!0&&H.cameras.push(Be)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=a.getBinding();let me=h.getDepthInformation(Se[0]);me&&me.isValid&&me.texture&&v.init(me,i.renderState)}if(Ie&&Ie.includes("camera-access")&&m){e.state.unbindTexture(),h=a.getBinding();for(let me=0;me<Se.length;me++){let Qe=Se[me].camera;if(Qe){let nt=g[Qe];nt||(nt=new Cg,g[Qe]=nt);let Be=h.getCameraImage(Qe);nt.sourceTexture=Be}}}}for(let Se=0;Se<x.length;Se++){let De=A[Se],Ie=x[Se];De!==null&&Ie!==void 0&&Ie.update(De,ce,l||s)}Q&&Q(ie,ce),ce.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ce}),p=null}let we=new qg;we.setAnimationLoop(xe),this.setAnimationLoop=function(ie){Q=ie},this.dispose=function(){}}},HT=new Je,a0=new Xe;a0.set(-1,0,0,0,1,0,0,0,1);function qT(e,t){function a(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,kg(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,_,y,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(n(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,_,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,a(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===_a&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,a(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===_a&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,a(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,a(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(HT.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(a0),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,g.aoMapTransform))}function n(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=y*.5,f.map&&(g.map.value=f.map,a(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,a(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===_a&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jT(e,t,a,i){let r={},s={};function n(_,y){let x=y.program;i.uniformBlockBinding(_,x,r[_.id])}function o(_,y){let x=r[_.id];x===void 0&&(m(_),x=l(_),r[_.id]=x,_.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(_,A);let T=t.render.frame;s[_.id]!==T&&(c(_),s[_.id]=T)}function l(_){let y=e.createBuffer(),x=_.__size,A=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,A),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(_){let y=r[_.id],x=_.uniforms,A=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let T=0,b=x.length;T<b;T++){let M=x[T];if(Array.isArray(M))for(let L=0,F=M.length;L<F;L++)h(M[L],T,L,A);else h(M,T,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(_,y,x,A){if(d(_,y,x,A)===!0){let T=_.__offset,b=_.value;if(Array.isArray(b)){let M=0;for(let L=0;L<b.length;L++){let F=b[L],k=v(F,!0);u(F,_.__data,M),M+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,_.__data)}}function u(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function d(_,y,x,A){let T=_.value,b=y+"_"+x;if(Array.isArray(T)){A[b]===void 0&&(A[b]=[]);let M=A[b],L=!1;for(let F=0;F<T.length;F++)p(T[F],M,F)===!0&&(L=!0);return L}return p(T,A,b)}function p(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{let A=y[x];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let y=_.uniforms,x=0,A=16;for(let b=0,M=y.length;b<M;b++){let L=Array.isArray(y[b])?y[b]:[y[b]];for(let F=0,k=L.length;F<k;F++){let H=L[F],N=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(y[b])||Array.isArray(H.value),G=x;for(let q=0,ae=N.length;q<ae;q++){let $=N[q],Q=v($,I),xe=x%A,we=xe%Q.boundary,ie=xe+we;x+=we,ie!==0&&A-ie<Q.storage&&(x+=A-ie),q===0&&(G=x),x+=Q.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((x-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let T=x%A;return T>0&&(x+=A-T),_.__size=x,_.__cache={},this}function v(_,y){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(_){let y=_.target;y.removeEventListener("dispose",g),e.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let _ in r)e.deleteBuffer(r[_]);r={},s={}}return{bind:n,update:o,dispose:f}}var WT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function XT(){return mi===null&&(mi=new xu(WT,16,16,Fr,Oa),mi.name="DFG_LUT",mi.minFilter=Ut,mi.magFilter=Ut,mi.wrapS=Sa,mi.wrapT=Sa,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Pu=class{constructor(e={}){let{canvas:t=db(),context:a=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Aa}=e;this.isWebGLRenderer=!0;let p;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=a.getContextAttributes().alpha}else p=s;let m=d,v=new Set([fu,pu,du]),g=new Set([Aa,xi,En,ys,cu,hu]),f=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,A=null,T=[],b=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,k=null,H=null,N=null,I=null;this._outputColorSpace=ea;let G=0,Z=0,q=null,ae=-1,$=null,Q=new ct,xe=new ct,we=null,ie=new ze(0),ce=0,Se=t.width,De=t.height,Ie=1,me=null,Qe=null,nt=new ct(0,0,Se,De),Be=new ct(0,0,Se,De),Kt=!1,Ba=new Ln,Jt=new s_,kt=!1,$t=!1,ja=new Je,Nt=new j,Yt=new ct,La={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fa=!1;function Wa(){return q===null?Ie:1}let V=a;function Xa(E,B){return t.getContext(E,B)}let dt,qt,pe,vt,Ge,je,sa,P,w,X,ne,te,ge,fe,z,oe,ye,Ue,U,le,re,ue,Ee;try{let E={alpha:!0,depth:i,stencil:r,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let B="webgl2";if(V=Xa(B,E),V===null)throw Xa(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),He("WebGLRenderer: "+E.message),E}function Me(){dt=new YM(V),dt.init(),re=new kT(V,dt),qt=new zM(V,dt,e,re),pe=new FT(V,dt),qt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),H=V.createFramebuffer(),N=V.createFramebuffer(),I=V.createFramebuffer(),vt=new ey(V),Ge=new yT,je=new OT(V,dt,pe,Ge,qt,re,vt),sa=new $M(L),P=new Z_(V),ue=new kM(V,P),w=new ZM(V,P,vt,ue),X=new ay(V,w,P,ue,vt),Ue=new ty(V,qt,je),z=new GM(Ge),ne=new MT(L,sa,dt,qt,ue,z),te=new qT(L,Ge),ge=new wT,fe=new LT(dt),ye=new OM(L,sa,pe,X,p,o),oe=new IT(L,X,qt),Ee=new jT(V,vt,qt,pe),U=new BM(V,dt,vt),le=new QM(V,dt,vt),vt.programs=ne.programs,L.capabilities=qt,L.extensions=dt,L.properties=Ge,L.renderLists=ge,L.shadowMap=oe,L.state=pe,L.info=vt}m!==Aa&&(M=new ry(m,t.width,t.height,n,i,r));let se=new VT(L,V);this.xr=se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(E){E===void 0||E===Ie||(Ie=E,this.setSize(Se,De,!1))},this.getSize=function(E){return E.set(Se,De)},this.setSize=function(E,B,Y=!0){if(se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,De=B,t.width=Math.floor(E*Ie),t.height=Math.floor(B*Ie),Y===!0&&(t.style.width=E+"px",t.style.height=B+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Se*Ie,De*Ie).floor()},this.setDrawingBufferSize=function(E,B,Y){Se=E,De=B,Ie=Y,t.width=Math.floor(E*Y),t.height=Math.floor(B*Y),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(m===Aa){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(nt)},this.setViewport=function(E,B,Y,J){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,B,Y,J),pe.viewport(Q.copy(nt).multiplyScalar(Wa()).round())},this.getScissor=function(E){return E.copy(Be)},this.setScissor=function(E,B,Y,J){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,B,Y,J),pe.scissor(xe.copy(Be).multiplyScalar(Wa()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){pe.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){me=E},this.setTransparentSort=function(E){Qe=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Y=!0){let J=0;if(E){let W=!1;if(q!==null){let he=q.texture.format;W=v.has(he)}if(W){let he=q.texture.type,be=g.has(he),ve=ye.getClearColor(),Ae=ye.getClearAlpha(),Ve=ve.r,Ke=ve.g,it=ve.b;be?(f[0]=Ve,f[1]=Ke,f[2]=it,f[3]=Ae,V.clearBufferuiv(V.COLOR,0,f)):(_[0]=Ve,_[1]=Ke,_[2]=it,_[3]=Ae,V.clearBufferiv(V.COLOR,0,_))}else J|=V.COLOR_BUFFER_BIT}B&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),M!==null&&M.dispose(),ye.dispose(),ge.dispose(),fe.dispose(),je.dispose(),Ge.dispose(),sa.dispose(),X.dispose(),w.dispose(),ue.dispose(),Ee.dispose(),ne.dispose(),se.dispose(),se.removeEventListener("sessionstart",wd),se.removeEventListener("sessionend",Ed),mr.stop()};function Fe(E){E.preventDefault(),ul("WebGLRenderer: Context Lost."),F=!0}function tt(){ul("WebGLRenderer: Context Restored."),F=!1;let E=vt.autoReset,B=oe.enabled,Y=oe.autoUpdate,J=oe.needsUpdate,W=oe.type;Me(),vt.autoReset=E,oe.enabled=B,oe.autoUpdate=Y,oe.needsUpdate=J,oe.type=W}function Oe(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Te(E){let B=E.target;B.removeEventListener("dispose",Te),at(B)}function at(E){ft(E),Ge.remove(E)}function ft(E){let B=Ge.get(E).programs;B!==void 0&&(B.forEach(function(Y){ne.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,J,W,he){B===null&&(B=La);let be=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=ov(E,B,Y,J,W);pe.setMaterial(J,be);let Ae=Y.index,Ve=1;if(J.wireframe===!0){if(Ae=w.getWireframeAttribute(Y),Ae===void 0)return;Ve=2}let Ke=Y.drawRange,it=Y.attributes.position,Le=Ke.start*Ve,ot=(Ke.start+Ke.count)*Ve;he!==null&&(Le=Math.max(Le,he.start*Ve),ot=Math.min(ot,(he.start+he.count)*Ve)),Ae!==null?(Le=Math.max(Le,0),ot=Math.min(ot,Ae.count)):it!=null&&(Le=Math.max(Le,0),ot=Math.min(ot,it.count));let Ct=ot-Le;if(Ct<0||Ct===1/0)return;ue.setup(W,J,ve,Y,Ae);let mt,bt=U;if(Ae!==null&&(mt=P.get(Ae),bt=le,bt.setIndex(mt)),W.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*Wa()),bt.setMode(V.LINES)):bt.setMode(V.TRIANGLES);else if(W.isLine){let Lt=J.linewidth;Lt===void 0&&(Lt=1),pe.setLineWidth(Lt*Wa()),W.isLineSegments?bt.setMode(V.LINES):W.isLineLoop?bt.setMode(V.LINE_LOOP):bt.setMode(V.LINE_STRIP)}else W.isPoints?bt.setMode(V.POINTS):W.isSprite&&bt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,Pe=W._multiDrawCounts,ma=W._multiDrawCount,gr=Ae?P.get(Ae).bytesPerElement:1,vr=Ge.get(J).currentProgram.getUniforms();for(let na=0;na<ma;na++)vr.setValue(V,"_gl_DrawID",na),bt.render(Lt[na]/gr,Pe[na])}else if(W.isInstancedMesh)bt.renderInstances(Le,Ct,W.count);else if(Y.isInstancedBufferGeometry){let Lt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,Lt);bt.renderInstances(Le,Ct,Pe)}else bt.render(Le,Ct)};function Td(E,B,Y,J){k!==null&&E.isNodeMaterial&&k.setObject(J,E),kt===!0&&z.setState(E,Y,!1),E.transparent===!0&&E.side===Ua&&E.forceSinglePass===!1?(E.side=_a,E.needsUpdate=!0,Bs(E,B,J),E.side=Vi,E.needsUpdate=!0,Bs(E,B,J),E.side=Ua):Bs(E,B,J)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),k!==null&&k.renderStart(E,B,Y),A=fe.get(Y),A.init(B),b.push(A),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),$t=this.localClippingEnabled,kt=z.init(this.clippingPlanes,$t),kt===!0&&z.setGlobalState(this.clippingPlanes,B),k!==null&&oe.render(A.state.shadowsArray,Y,B);let J=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){let ve=he[be];Td(ve,Y,B,W),J.add(ve)}else Td(he,Y,B,W),J.add(he)}),A=b.pop(),k!==null&&k.renderEnd(),J},this.compileAsync=function(E,B,Y=null){let J=this.compile(E,B,Y);return new Promise(W=>{function he(){if(J.forEach(function(be){let ve=Ge.get(be).currentProgram;(ve===void 0||ve.isReady())&&J.delete(be)}),J.size===0){W(E);return}setTimeout(he,10)}dt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ec=null;function sv(E){ec&&ec(E)}function wd(){mr.stop()}function Ed(){mr.start()}let mr=new qg;mr.setAnimationLoop(sv),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(E){ec=E,se.setAnimationLoop(E),E===null?mr.stop():mr.start()},se.addEventListener("sessionstart",wd),se.addEventListener("sessionend",Ed),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(E,B);let Y=se.enabled===!0&&se.isPresenting===!0,J=M!==null&&(q===null||Y)&&M.begin(L,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,B,q),A=fe.get(E,b.length),A.init(B),A.state.textureUnits=je.getTextureUnits(),b.push(A),ja.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Jt.setFromArrayCamera(B):Ba.setFromProjectionMatrix(ja,ti,B.reversedDepth),$t=this.localClippingEnabled,kt=z.init(this.clippingPlanes,$t),x=ge.get(E,T.length),x.init(),T.push(x),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let he=L.xr.getDepthSensingMesh();he!==null&&tc(he,B,-1/0,L.sortObjects)}tc(E,B,0,L.sortObjects),x.finish(),k!==null&&k.updateLights(A.state.lightsArray),L.sortObjects===!0&&x.sort(me,Qe),fa=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,fa&&ye.addToRenderList(x,E),this.info.autoReset===!0&&this.info.reset(),kt===!0&&z.beginShadows();let W=A.state.shadowsArray;if(oe.render(W,E,B),kt===!0&&z.endShadows(),(J&&M.hasRenderPass())===!1){let he=x.opaque,be=x.transmissive;if(A.setupLights(),B.isArrayCamera){let ve=B.cameras;if(be.length>0)for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let Ke=ve[Ae];Sd(he,be,E,Ke)}fa&&ye.render(E);for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let Ke=ve[Ae];Ad(x,E,Ke,Ke.viewport)}}else be.length>0&&Sd(he,be,E,B),fa&&ye.render(E),Ad(x,E,B)}q!==null&&Z===0&&(je.updateMultisampleRenderTarget(q),je.updateRenderTargetMipmap(q)),J&&M.end(L),E.isScene===!0&&E.onAfterRender(L,E,B),ue.resetDefaultState(),ae=-1,$=null,b.pop(),b.length>0?(A=b[b.length-1],je.setTextureUnits(A.state.textureUnits),kt===!0&&z.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?x=T[T.length-1]:x=null,k!==null&&k.renderEnd()};function tc(E,B,Y,J){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let he=B.isArrayCamera?Jt:Ba;if(!E.frustumCulled||E.intersectsFrustum(he)){J&&Yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ja);let be=X.update(E),ve=E.material;ve.visible&&x.push(E,be,ve,Y,Yt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let he=B.isArrayCamera?Jt:Ba;if(!E.frustumCulled||E.intersectsFrustum(he)){let be=X.update(E),ve=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yt.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Yt.copy(be.boundingSphere.center)),Yt.applyMatrix4(E.matrixWorld).applyMatrix4(ja)),Array.isArray(ve)){let Ae=be.groups;for(let Ve=0,Ke=Ae.length;Ve<Ke;Ve++){let it=Ae[Ve],Le=ve[it.materialIndex];Le&&Le.visible&&x.push(E,be,Le,Y,Yt.z,it,B)}}else ve.visible&&x.push(E,be,ve,Y,Yt.z,null,B)}}}let W=E.children;for(let he=0,be=W.length;he<be;he++)tc(W[he],B,Y,J)}function Ad(E,B,Y,J){let{opaque:W,transmissive:he,transparent:be}=E;A.setupLightsView(Y),kt===!0&&z.setGlobalState(L.clippingPlanes,Y),J&&pe.viewport(Q.copy(J)),W.length>0&&Kn(W,B,Y),he.length>0&&Kn(he,B,Y),be.length>0&&Kn(be,B,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Sd(E,B,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){let it=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new Fa(1,1,{generateMipmaps:!0,type:it?Oa:Aa,minFilter:Hi,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let W=A.state.transmissionRenderTarget[J.id],he=J.viewport||Q;W.setSize(he.z*L.transmissionResolutionScale,he.w*L.transmissionResolutionScale);let be=L.getRenderTarget(),ve=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(W),L.getClearColor(ie),ce=L.getClearAlpha(),ce<1&&L.setClearColor(16777215,.5),L.clear(),fa&&ye.render(Y);let Ve=L.toneMapping;L.toneMapping=Ha;let Ke=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),kt===!0&&z.setGlobalState(L.clippingPlanes,J),Kn(E,Y,J),je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W),dt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Le=0,ot=B.length;Le<ot;Le++){let Ct=B[Le],{object:mt,geometry:bt,material:Lt,group:Pe}=Ct;if(Lt.side===Ua&&mt.layers.test(J.layers)){let ma=Lt.side;Lt.side=_a,Lt.needsUpdate=!0,Rd(mt,Y,J,bt,Lt,Pe),Lt.side=ma,Lt.needsUpdate=!0,it=!0}}it===!0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W))}L.setRenderTarget(be,ve,Ae),L.setClearColor(ie,ce),Ke!==void 0&&(J.viewport=Ke),L.toneMapping=Ve}function Kn(E,B,Y){let J=B.isScene===!0?B.overrideMaterial:null;for(let W=0,he=E.length;W<he;W++){let be=E[W],{object:ve,geometry:Ae,group:Ve}=be,Ke=be.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),ve.layers.test(Y.layers)&&Rd(ve,B,Y,Ae,Ke,Ve)}}function Rd(E,B,Y,J,W,he){k!==null&&W.isNodeMaterial&&k.setObject(E,W),E.onBeforeRender(L,B,Y,J,W,he),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(L,B,Y,J,E,he),W.transparent===!0&&W.side===Ua&&W.forceSinglePass===!1?(W.side=_a,W.needsUpdate=!0,L.renderBufferDirect(Y,B,J,W,E,he),W.side=Vi,W.needsUpdate=!0,L.renderBufferDirect(Y,B,J,W,E,he),W.side=Ua):L.renderBufferDirect(Y,B,J,W,E,he),E.onAfterRender(L,B,Y,J,W,he)}function Cd(E){let B=0;for(let Y of E)Y.texture!==null&&B++;return B}function Bs(E,B,Y){B.isScene!==!0&&(B=La);let J=Ge.get(E),W=A.state.lights,he=A.state.shadowsArray,be=W.state.version,ve=ne.getParameters(E,W.state,he,B,Y,A.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(ve),Ve=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let Ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=sa.get(E.envMap||J.environment,Ke),J.envMapRotation=J.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",Te),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let it=Ve.get(Ae);if(it!==void 0){if(J.currentProgram===it&&J.lightsStateVersion===be)return Pd(E,ve),it}else ve.uniforms=ne.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,Y,ve),E.onBeforeCompile(ve,L),it=ne.acquireProgram(ve,Ae),Ve.set(Ae,it),J.uniforms=ve.uniforms;let Le=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=z.uniform),Pd(E,ve),J.needsLights=cv(E),J.lightsStateVersion=be,J.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),J.numLightProbeGrids=Cd(A.state.lightProbeGridArray),J.currentProgram=it,J.uniformsList=null,it}function nv(E,B,Y,J,W){let he=Ge.get(E),be=he.currentProgram.id+","+J+","+W,ve=he.programVariants.get(be);return ve===void 0?(ve=Bs(E,B,Y),he.programVariants.set(be,ve)):(he.currentProgram=ve,he.uniformsList=null,he.outputColorSpace=J,he.toneMapping=W),ve}function Ld(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=nl.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Pd(E,B){let Y=Ge.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ov(E,B,Y,J,W){B.isScene!==!0&&(B=La),je.resetTextureUnits();let he=B.fog,be=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,ve=q===null?L.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ye.workingColorSpace,Ae=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=sa.get(J.envMap||be,Ae),Ke=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Le=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Ct=!!Y.morphAttributes.color,mt=Ha;J.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(mt=L.toneMapping);let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Lt=bt!==void 0?bt.length:0,Pe=Ge.get(J),ma=A.state.lights;if(kt===!0&&($t===!0||E!==$)){let gt=E===$&&J.id===ae;z.setState(J,E,gt)}let gr=!1,vr=!1;J.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==ma.state.version||W.isBatchedMesh&&Pe.batching===!1||!W.isBatchedMesh&&Pe.batching===!0||W.isBatchedMesh&&Pe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pe.instancing===!1||!W.isInstancedMesh&&Pe.instancing===!0||W.isSkinnedMesh&&Pe.skinning===!1||!W.isSkinnedMesh&&Pe.skinning===!0||W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null||Pe.envMap!==Ve||J.fog===!0&&Pe.fog!==he||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==z.numPlanes||Pe.numIntersection!==z.numIntersection)||Pe.vertexAlphas!==Ke||Pe.vertexTangents!==it||Pe.morphTargets!==Le||Pe.morphNormals!==ot||Pe.morphColors!==Ct||Pe.morphTargetsCount!==Lt||Pe.numLightProbeGrids!==Cd(A.state.lightProbeGridArray)?gr=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==mt)&&(vr=!0):(gr=!0,Pe.__version=J.version);let na=Pe.currentProgram;(gr===!0||vr===!0)&&(na=vr===!0?nv(J,B,W,ve,mt):Bs(J,B,W),k&&J.isNodeMaterial&&k.onUpdateProgram(J,na,Pe));let Jn=!1,Ki=!1,br=!1,rt=na.getUniforms(),jt=Pe.uniforms;if(pe.useProgram(na.program)&&(Jn=!0,Ki=!0,br=!0),J.id!==ae&&(ae=J.id,Ki=!0),Jn||$!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),rt.setValue(V,"projectionMatrix",E.projectionMatrix),rt.setValue(V,"viewMatrix",E.matrixWorldInverse);let gt=rt.map.cameraPosition;gt!==void 0&&gt.setValue(V,Nt.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&rt.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Ki=!0,br=!0)}if(Pe.needsLights&&(ma.state.sunShadowMap.length>0&&rt.setValue(V,"sunShadowMap",ma.state.sunShadowMap,je),ma.state.directionalShadowMap.length>0&&rt.setValue(V,"directionalShadowMap",ma.state.directionalShadowMap,je),ma.state.spotShadowMap.length>0&&rt.setValue(V,"spotShadowMap",ma.state.spotShadowMap,je),ma.state.pointShadowMap.length>0&&rt.setValue(V,"pointShadowMap",ma.state.pointShadowMap,je)),W.isSkinnedMesh){rt.setOptional(V,W,"bindMatrix"),rt.setOptional(V,W,"bindMatrixInverse");let gt=W.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(V,"boneTexture",gt.boneTexture,je))}W.isBatchedMesh&&(rt.setOptional(V,W,"batchingTexture"),rt.setValue(V,"batchingTexture",W._matricesTexture,je),rt.setOptional(V,W,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",W._indirectTexture,je),rt.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",W._colorsTexture,je));let Ka=Y.morphAttributes;if((Ka.position!==void 0||Ka.normal!==void 0||Ka.color!==void 0)&&Ue.update(W,Y,na),(Ki||Pe.receiveShadow!==W.receiveShadow)&&(Pe.receiveShadow=W.receiveShadow,rt.setValue(V,"receiveShadow",W.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(jt.envMapIntensity.value=B.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=XT()),Ki){if(rt.setValue(V,"toneMappingExposure",L.toneMappingExposure),Pe.needsLights&&lv(jt,br),he&&J.fog===!0&&te.refreshFogUniforms(jt,he),te.refreshMaterialUniforms(jt,J,Ie,De,A.state.transmissionRenderTarget[E.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let gt=y,oa=0;for(let hi of A.state.lightProbeGridArray)hi.texture!==null&&(gt.textures[oa]=hi.texture,gt.min[oa]=hi.boundingBox.min,gt.max[oa]=hi.boundingBox.max,gt.resolution[oa]=hi.resolution,gt.intensity[oa]=hi.intensity,oa++);for(let hi in gt)gt[hi].length=oa;jt.probesSH.value=gt.textures,jt.probesMin.value=gt.min,jt.probesMax.value=gt.max,jt.probesResolution.value=gt.resolution,jt.probesIntensity.value=gt.intensity}nl.upload(V,Ld(Pe),jt,je)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(nl.upload(V,Ld(Pe),jt,je),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&rt.setValue(V,"center",W.center),rt.setValue(V,"modelViewMatrix",W.modelViewMatrix),rt.setValue(V,"normalMatrix",W.normalMatrix),rt.setValue(V,"modelMatrix",W.matrixWorld),J.uniformsGroups!==void 0){let gt=J.uniformsGroups;for(let oa=0,hi=gt.length;oa<hi;oa++){let Dd=gt[oa];Ee.update(Dd,na),Ee.bind(Dd,na)}}return na}function lv(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function cv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,B,Y){let J=Ge.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=B,Ge.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Y,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Y=Ge.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){q=E,G=B,Z=Y;let J=null,W=!1,he=!1;if(E){let be=Ge.get(E);if(be.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),Q.copy(E.viewport),xe.copy(E.scissor),we=E.scissorTest,pe.viewport(Q),pe.scissor(xe),pe.setScissorTest(we),ae=-1;return}else if(be.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(be.__hasExternalTextures)je.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&Ge.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let ve=E.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);let Ae=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?J=Ae[B][Y]:J=Ae[B],W=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?J=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?J=Ae[Y]:J=Ae,Q.copy(E.viewport),xe.copy(E.scissor),we=E.scissorTest}else Q.copy(nt).multiplyScalar(Ie).round(),xe.copy(Be).multiplyScalar(Ie).round(),we=Kt;if(Y!==0&&(J=H),pe.bindFramebuffer(V.FRAMEBUFFER,J)&&pe.drawBuffers(E,J),pe.viewport(Q),pe.scissor(xe),pe.setScissorTest(we),W){let be=Ge.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Y)}else if(he){let be=B;for(let ve=0;ve<E.textures.length;ve++){let Ae=Ge.get(E.textures[ve]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ve,Ae.__webglTexture,Y,be)}}else if(E!==null&&Y!==0){let be=Ge.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,Y)}ae=-1};function Nd(E){let B=Ge.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=qt.textureFormatReadable(E.format),B.__typeReadable=qt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Y,J,W,he,be,ve=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ve=pe.getBoundFramebuffer(V.READ_FRAMEBUFFER);pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ae);try{let Ke=E.textures[ve],it=Ke.format,Le=Ke.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);let ot=Nd(Ke);if(ot.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-J&&Y>=0&&Y<=E.height-W&&V.readPixels(B,Y,J,W,re.convert(it),re.convert(Le),he)}finally{pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,J,W,he,be,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=E.width-J&&Y>=0&&Y<=E.height-W){let Ve=pe.getBoundFramebuffer(V.READ_FRAMEBUFFER);pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ae);let Ke=E.textures[ve],it=Ke.format,Le=Ke.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);let ot=Nd(Ke);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ct),V.bufferData(V.PIXEL_PACK_BUFFER,he.byteLength,V.STREAM_READ),V.readPixels(B,Y,J,W,re.convert(it),re.convert(Le),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);let mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pb(V,mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,he),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ct),V.deleteSync(mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Y=0){let J=Math.pow(2,-Y),W=Math.floor(E.image.width*J),he=Math.floor(E.image.height*J),be=B!==null?B.x:0,ve=B!==null?B.y:0;je.setTexture2D(E,0),pe.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,be,ve,W,he),pe.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,J=null,W=0,he=0){let be,ve,Ae,Ve,Ke,it,Le,ot,Ct,mt=E.isCompressedTexture?E.mipmaps[he]:E.image;if(Y!==null)be=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ke=Y.min.y,it=Y.isBox3?Y.min.z:0;else{let rt=Math.pow(2,-W);be=Math.floor(E.width*rt),ve=Math.floor(E.height*rt),E.isDataArrayTexture?Ae=mt.depth:E.isData3DTexture?Ae=Math.floor(mt.depth*rt):Ae=1,Ve=0,Ke=0,it=0}J!==null?(Le=J.x,ot=J.y,Ct=J.z):(Le=0,ot=0,Ct=0);let bt=re.convert(B.format),Lt=re.convert(B.type),Pe;B.isData3DTexture?(je.setTexture3D(B,0),Pe=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(je.setTexture2DArray(B,0),Pe=V.TEXTURE_2D_ARRAY):(je.setTexture2D(B,0),Pe=V.TEXTURE_2D),pe.activeTexture(V.TEXTURE0),pe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let ma=pe.getParameter(V.UNPACK_ROW_LENGTH),gr=pe.getParameter(V.UNPACK_IMAGE_HEIGHT),vr=pe.getParameter(V.UNPACK_SKIP_PIXELS),na=pe.getParameter(V.UNPACK_SKIP_ROWS),Jn=pe.getParameter(V.UNPACK_SKIP_IMAGES);pe.pixelStorei(V.UNPACK_ROW_LENGTH,mt.width),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mt.height),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(V.UNPACK_SKIP_ROWS,Ke),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,it);let Ki=E.isDataArrayTexture||E.isData3DTexture,br=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let rt=Ge.get(E),jt=Ge.get(B),Ka=Ge.get(rt.__renderTarget),gt=Ge.get(jt.__renderTarget);pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ka.__webglFramebuffer),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let oa=0;oa<Ae;oa++)Ki&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,W,it+oa),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,he,Ct+oa)),V.blitFramebuffer(Ve,Ke,Ve+be,Ke+ve,Le,ot,Le+be,ot+ve,V.DEPTH_BUFFER_BIT,V.NEAREST);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Ge.has(E)){let rt=Ge.get(E),jt=Ge.get(B);pe.bindFramebuffer(V.READ_FRAMEBUFFER,N),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,I);for(let Ka=0;Ka<Ae;Ka++)Ki?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.__webglTexture,W,it+Ka):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rt.__webglTexture,W),br?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,jt.__webglTexture,he,Ct+Ka):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,jt.__webglTexture,he),W!==0?V.blitFramebuffer(Ve,Ke,Ve+be,Ke+ve,Le,ot,Le+be,ot+ve,V.COLOR_BUFFER_BIT,V.NEAREST):br?V.copyTexSubImage3D(Pe,he,Le,ot,Ct+Ka,Ve,Ke,be,ve):V.copyTexSubImage2D(Pe,he,Le,ot,Ve,Ke,be,ve);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else br?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Pe,he,Le,ot,Ct,be,ve,Ae,bt,Lt,mt.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Pe,he,Le,ot,Ct,mt.width,mt.height,Ae,bt,mt.data):V.texSubImage3D(Pe,he,Le,ot,Ct,be,ve,Ae,bt,Lt,mt):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,he,Le,ot,be,ve,bt,Lt,mt.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,he,Le,ot,mt.width,mt.height,bt,mt.data):V.texSubImage2D(V.TEXTURE_2D,he,Le,ot,be,ve,bt,Lt,mt);pe.pixelStorei(V.UNPACK_ROW_LENGTH,ma),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gr),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,vr),pe.pixelStorei(V.UNPACK_SKIP_ROWS,na),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,Jn),he===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Pe),pe.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){G=0,Z=0,q=null,pe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}},KT=new Float64Array(1),SA=new Int32Array(KT.buffer);function Rm(e,t){if(t===eb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===tu||t===Qm){let a=e.getIndex();if(a===null){let s=[],n=e.getAttribute("position");if(n!==void 0){for(let o=0;o<n.count;o++)s.push(o);e.setIndex(s),a=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=a.count-2,r=[];if(t===tu)for(let s=1;s<=i;s++)r.push(a.getX(0)),r.push(a.getX(s)),r.push(a.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(a.getX(s)),r.push(a.getX(s+1)),r.push(a.getX(s+2))):(r.push(a.getX(s+2)),r.push(a.getX(s+1)),r.push(a.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function JT(e){let t=new Map,a=new Map,i=e.clone();return i0(e,i,function(r,s){t.set(s,r),a.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,n=t.get(r),o=n.skeleton.bones;s.skeleton=n.skeleton.clone(),s.bindMatrix.copy(n.bindMatrix),s.skeleton.bones=o.map(function(l){return a.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function i0(e,t,a){a(e,t);for(let i=0;i<e.children.length;i++)i0(e.children[i],t.children[i],a)}var Nu=class extends Ps{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ew(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new aw(t)}),this.register(function(t){return new uw(t)}),this.register(function(t){return new dw(t)}),this.register(function(t){return new pw(t)}),this.register(function(t){return new rw(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new ow(t)}),this.register(function(t){return new QT(t)}),this.register(function(t){return new lw(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new hw(t)}),this.register(function(t){return new cw(t)}),this.register(function(t){return new YT(t)}),this.register(function(t){return new Cm(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cm(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fw(t)})}load(e,t,a,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=yn.extractUrlBase(e);s=yn.resolveURL(l,this.path)}else s=yn.extractUrlBase(e);this.manager.itemStart(e);let n=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new Vg(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,s,function(c){t(c),r.manager.itemEnd(e)},n)}catch(c){n(c)}},a,n)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,a,i){let r,s={},n={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===r0){try{s[Ze.KHR_BINARY_GLTF]=new mw(e)}catch(c){i&&i(c);return}r=JSON.parse(s[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),n[h.name]=h,s[h.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let h=r.extensionsUsed[c],u=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:s[h]=new ZT;break;case Ze.KHR_DRACO_MESH_COMPRESSION:s[h]=new gw(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:s[h]=new vw;break;case Ze.KHR_MESH_QUANTIZATION:s[h]=new bw;break;default:u.indexOf(h)>=0&&n[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(s),l.setPlugins(n),l.parse(a,i)}parseAsync(e,t){let a=this;return new Promise(function(i,r){a.parse(e,t,i,r)})}};function $T(){let e={};return{get:function(t){return e[t]},add:function(t,a){e[t]=a},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function St(e,t,a){let i=e.json.materials[t];return i.extensions&&i.extensions[a]?i.extensions[a]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},YT=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let a=0,i=t.length;a<i;a++){let r=t[a];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,a="light:"+e,i=t.cache.get(a);if(i)return i;let r=t.json,s=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],n,o=new ze(16777215);s.color!==void 0&&o.setRGB(s.color[0],s.color[1],s.color[2],ua);let l=s.range!==void 0?s.range:0;switch(s.type){case"directional":n=new k_(o),n.target.position.set(0,0,-1),n.add(n.target);break;case"point":n=new F_(o),n.distance=l;break;case"spot":n=new U_(o),n.distance=l,s.spot=s.spot||{},s.spot.innerConeAngle=s.spot.innerConeAngle!==void 0?s.spot.innerConeAngle:0,s.spot.outerConeAngle=s.spot.outerConeAngle!==void 0?s.spot.outerConeAngle:Math.PI/4,n.angle=s.spot.outerConeAngle,n.penumbra=1-s.spot.innerConeAngle/s.spot.outerConeAngle,n.target.position.set(0,0,-1),n.add(n.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+s.type)}return n.position.set(0,0,0),gi(n,s),s.intensity!==void 0&&(n.intensity=s.intensity),n.name=t.createUniqueName(s.name||"light_"+e),i=Promise.resolve(n),t.cache.add(a,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,a=this.parser,i=a.json.nodes[e],r=(i.extensions&&i.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(s){return a._getNodeRef(t.cache,r,s)})}},ZT=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return _s}extendParams(e,t,a){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],ua),e.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(a.assignTexture(e,"map",r.baseColorTexture,ea))}return Promise.all(i)}},QT=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);return a===null||a.emissiveStrength!==void 0&&(t.emissiveIntensity=a.emissiveStrength),Promise.resolve()}},ew=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let r=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(r,r)}return Promise.all(i)}},tw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];return t.diffuseRoughness=a.diffuseRoughnessFactor!==void 0?a.diffuseRoughnessFactor:0,a.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",a.diffuseRoughnessTexture)),Promise.all(i)}},aw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);return a===null||(t.dispersion=a.dispersion!==void 0?a.dispersion:0),Promise.resolve()}},iw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(i)}},rw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,a.sheenColorFactor!==void 0){let r=a.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ua)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ea)),a.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(i)}},sw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(i)}},nw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let r=a.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],ua),Promise.all(i)}},ow=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);return a===null||(t.ior=a.ior!==void 0?a.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",a.specularTexture));let r=a.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],ua),a.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",a.specularColorTexture,ea)),Promise.all(i)}},cw=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(i)}},hw=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){let a=St(this.parser,e,this.name);if(a===null)return Promise.resolve();let i=[];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(i)}},uw=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,a=t.json,i=a.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},dw=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,a=this.parser,i=a.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],n=i.images[s.source],o=a.textureLoader;if(n.uri){let l=a.options.manager.getHandler(n.uri);l!==null&&(o=l)}return a.loadTextureImage(e,s.source,o)}},pw=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,a=this.parser,i=a.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],n=i.images[s.source],o=a.textureLoader;if(n.uri){let l=a.options.manager.getHandler(n.uri);l!==null&&(o=l)}return a.loadTextureImage(e,s.source,o)}},Cm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,a=t.bufferViews[e];if(a.extensions&&a.extensions[this.name]){let i=a.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(n){let o=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(n,o,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(c*h);return s.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}},fw=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,a=t.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let i=t.meshes[a.mesh];for(let o of i.primitives)if(o.mode!==Va.TRIANGLES&&o.mode!==Va.TRIANGLE_STRIP&&o.mode!==Va.TRIANGLE_FAN&&o.mode!==void 0)return null;let r=a.extensions[this.name].attributes,s=[],n={};for(let o in r)s.push(this.parser.getDependency("accessor",r[o]).then(l=>(n[o]=l,n[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(e)),Promise.all(s).then(o=>{let l=o.pop(),c=l.isGroup?l.children:[l],h=o[0].count,u=[];for(let d of c){let p=new Je,m=new j,v=new yi,g=new j(1,1,1),f=new xl(d.geometry,d.material,h);for(let y=0;y<h;y++)n.TRANSLATION&&m.fromBufferAttribute(n.TRANSLATION,y),n.ROTATION&&v.fromBufferAttribute(n.ROTATION,y),n.SCALE&&g.fromBufferAttribute(n.SCALE,y),f.setMatrixAt(y,p.compose(m,v,g));let _=null;for(let y in n)if(y==="_COLOR_0"){let x=n[y];f.instanceColor=new Or(x.array,x.itemSize,x.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(_===null){let A=f.geometry;_=new da,_.name=A.name;for(let T in A.attributes)_.setAttribute(T,A.attributes[T]);for(let T in A.morphAttributes)_.morphAttributes[T]=A.morphAttributes[T];A.index!==null&&_.setIndex(A.index),_.morphTargetsRelative=A.morphTargetsRelative;for(let T of A.groups)_.addGroup(T.start,T.count,T.materialIndex);A.boundingBox!==null&&(_.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(_.boundingSphere=A.boundingSphere.clone()),_.drawRange.start=A.drawRange.start,_.drawRange.count=A.drawRange.count,_.userData=Object.assign({},A.userData),f.geometry=_}let x=n[y];_.setAttribute(y,new Or(x.array,x.itemSize,x.normalized))}ia.prototype.copy.call(f,d),this.parser.assignFinalMaterial(f),u.push(f)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},r0="glTF",gn=12,Lm={JSON:1313821514,BIN:5130562},mw=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gn),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gn,r=new DataView(e,gn),s=0;for(;s<i;){let n=r.getUint32(s,!0);s+=4;let o=r.getUint32(s,!0);if(s+=4,o===Lm.JSON){let l=new Uint8Array(e,gn+s,n);this.content=a.decode(l)}else if(o===Lm.BIN){let l=gn+s;this.body=e.slice(l,l+n)}s+=n}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gw=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let a=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,n={},o={},l={};for(let c in s){let h=su[c]||c.toLowerCase();n[h]=s[c]}for(let c in e.attributes){let h=su[c]||c.toLowerCase();if(s[c]!==void 0){let u=a.accessors[e.attributes[c]],d=Ms[u.componentType];l[h]=d.name,o[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(let p in d.attributes){let m=d.attributes[p],v=o[p];v!==void 0&&(m.normalized=v)}h(d)},n,l,ua,u)})})}},vw=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let a=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*a,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*a,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bw=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},s0=class extends Rs{constructor(e,t,a,i){super(e,t,a,i)}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let s=0;s!==i;s++)t[s]=a[r+s];return t}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=n*2,l=n*3,c=i-t,h=(a-t)/c,u=h*h,d=u*h,p=e*l,m=p-l,v=-2*d+3*u,g=d-u,f=1-v,_=g-u+h;for(let y=0;y!==n;y++){let x=s[m+y+n],A=s[m+y+o]*c,T=s[p+y+n],b=s[p+y]*c;r[y]=f*x+_*A+v*T+g*b}return r}},_w=new yi,xw=class extends s0{interpolate_(e,t,a,i){let r=super.interpolate_(e,t,a,i);return _w.fromArray(r).normalize().toArray(r),r}},Va={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:Tt,9729:Ut,9984:el,9985:Wm,9986:wh,9987:Hi},Nm={33071:Sa,33648:ol,10497:_i},fh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mw={CUBICSPLINE:void 0,LINEAR:Sn,STEP:An},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yw(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Tu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),e.DefaultMaterial}function Dr(e,t,a){for(let i in a.extensions)e[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=a.extensions[i])}function gi(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Tw(e,t,a){let i=!1,r=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(e);let n=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(i){let d=u.POSITION!==void 0?a.getDependency("accessor",u.POSITION):e.attributes.position;n.push(d)}if(r){let d=u.NORMAL!==void 0?a.getDependency("accessor",u.NORMAL):e.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?a.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(n),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(e.morphAttributes.position=h),r&&(e.morphAttributes.normal=u),s&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function ww(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let a=0,i=t.weights.length;a<i;a++)e.morphTargetInfluences[a]=t.weights[a];if(t.extras&&Array.isArray(t.extras.targetNames)){let a=t.extras.targetNames;if(e.morphTargetInfluences.length===a.length){e.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++)e.morphTargetDictionary[a[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ew(e){let t,a=e.extensions&&e.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(a?t="draco:"+a.bufferView+":"+a.indices+":"+gh(a.attributes):t=e.indices+":"+gh(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)t+=":"+gh(e.targets[i]);return t}function gh(e){let t="",a=Object.keys(e).sort();for(let i=0,r=a.length;i<r;i++)t+=a[i]+":"+e[a[i]]+";";return t}function nu(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Aw(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sw=new Je,Rw=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $T,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let a=!1,i=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let n=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(n)===!0;let o=n.match(/Version\/(\d+)/);i=a&&o?parseInt(o[1],10):-1,r=n.indexOf("Firefox")>-1,s=r?n.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&i<17||r&&s<98?(this.textureLoader=new Ml(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new B_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let a=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(s){let n={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:a,userData:{}};return Dr(r,n,i),gi(n,i),Promise.all(a._invokeAll(function(o){return o.afterRoot&&o.afterRoot(n)})).then(function(){for(let o of n.scenes)o.updateMatrixWorld();e(n)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i].joints;for(let n=0,o=s.length;n<o;n++)e[s[n]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(a[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,a){if(e.refs[t]<=1)return a;let i=a.clone(),r=(s,n)=>{let o=this.associations.get(s);o!=null&&this.associations.set(n,o);for(let[l,c]of s.children.entries())r(c,n.children[l])};return r(a,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){let i=e(t[a]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let a=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&a.push(r)}return a}getDependency(e,t){let a=e+":"+t,i=this.cache.get(a);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(a,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let a=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,s){return a.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){a.load(yn.resolveURL(t.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(a){let i=t.byteLength||0,r=t.byteOffset||0;return a.slice(r,r+i)})}loadAccessor(e){let t=this,a=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=fh[i.type],n=Ms[i.componentType],o=i.normalized===!0,l=new n(i.count*s);return Promise.resolve(new ta(l,s,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let n=s[0],o=fh[i.type],l=Ms[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*o,u=i.byteOffset||0,d=i.bufferView!==void 0?a.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,v;if(d&&d!==h){let g=Math.floor(u/d),f="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,_=t.cache.get(f);_||(m=new l(n,g*d,i.count*d/c),_=new Kb(m,d/c),t.cache.add(f,_)),v=new Jb(_,o,u%d/c,p)}else n===null?m=new l(i.count*o):m=new l(n,u,i.count*o),v=new ta(m,o,p);if(i.sparse!==void 0){let g=fh.SCALAR,f=Ms[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,x=new f(s[1],_,i.sparse.count*g),A=new l(s[2],y,i.sparse.count*o);n!==null&&(v=new ta(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let T=0,b=x.length;T<b;T++){let M=x[T];if(v.setX(M,A[T*o]),o>=2&&v.setY(M,A[T*o+1]),o>=3&&v.setZ(M,A[T*o+2]),o>=4&&v.setW(M,A[T*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=p}return v})}loadTexture(e){let t=this.json,a=this.options,i=t.textures[e].source,r=t.images[i],s=this.textureLoader;if(r.uri){let n=a.manager.getHandler(r.uri);n!==null&&(s=n)}return this.loadTextureImage(e,i,s)}loadTextureImage(e,t,a){let i=this,r=this.json,s=r.textures[e],n=r.images[t],o=(n.uri||n.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,a).then(function(c){c.flipY=!1,c.name=s.name||n.name||"",c.name===""&&typeof n.uri=="string"&&n.uri.startsWith("data:image/")===!1&&(c.name=n.uri);let h=(r.samplers||{})[s.sampler]||{};return c.magFilter=Pm[h.magFilter]||Ut,c.minFilter=Pm[h.minFilter]||Hi,c.wrapS=Nm[h.wrapS]||_i,c.wrapT=Nm[h.wrapT]||_i,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Tt&&c.minFilter!==Ut,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let a=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=i.images[e],n=self.URL||self.webkitURL,o=s.uri||"",l=!1,c;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)c=a.getDependency("bufferView",s.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(s.bufferView!==void 0)o=a.getDependency("bufferView",s.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:s.mimeType});return o=n.createObjectURL(d),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(o).then(function(u){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){let g=new aa(v);g.needsUpdate=!0,d(g)}),t.load(yn.resolveURL(u,r.path),m,void 0,p)})})}let h=c.then(function(u){return l===!0&&n.revokeObjectURL(o),gi(u,s),u.userData.mimeType=s.mimeType||Aw(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=h,h}assignTexture(e,t,a,i){let r=this;return this.getDependency("texture",a.index).then(function(s){if(!s)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(s=s.clone(),s.channel=a.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let n=a.extensions!==void 0?a.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(n){let o=r.associations.get(s);s=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(s,n),r.associations.set(s,o)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,a=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let n="PointsMaterial:"+a.uuid,o=this.cache.get(n);o||(o=new Eg,bi.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,o.sizeAttenuation=!1,this.cache.add(n,o)),a=o}else if(e.isLine){let n="LineBasicMaterial:"+a.uuid,o=this.cache.get(n);o||(o=new Tg,bi.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,this.cache.add(n,o)),a=o}if(i||r||s){let n="ClonedMaterial:"+a.uuid+":";i&&(n+="derivative-tangents:"),r&&(n+="vertex-colors:"),s&&(n+="flat-shading:");let o=this.cache.get(n);o||(o=a.clone(),r&&(o.vertexColors=!0),s&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(n,o),this.associations.set(o,this.associations.get(a))),a=o}e.material=a}getMaterialType(){return Tu}loadMaterial(e){let t=this,a=this.json,i=this.extensions,r=a.materials[e],s,n={},o=r.extensions||{},l=[];if(o[Ze.KHR_MATERIALS_UNLIT]){let h=i[Ze.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),l.push(h.extendParams(n,r,t))}else{let h=r.pbrMetallicRoughness||{};if(n.color=new ze(1,1,1),n.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;n.color.setRGB(u[0],u[1],u[2],ua),n.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(n,"map",h.baseColorTexture,ea)),n.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,n.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(n,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(n,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,n)})))}r.doubleSided===!0&&(n.side=Ua);let c=r.alphaMode||mh.OPAQUE;if(c===mh.BLEND?(n.transparent=!0,n.depthWrite=!1):(n.transparent=!1,c===mh.MASK&&(n.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==_s&&(l.push(t.assignTexture(n,"normalMap",r.normalTexture)),n.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;n.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&s!==_s&&(l.push(t.assignTexture(n,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(n.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==_s){let h=r.emissiveFactor;n.emissive=new ze().setRGB(h[0],h[1],h[2],ua)}return r.emissiveTexture!==void 0&&s!==_s&&l.push(t.assignTexture(n,"emissiveMap",r.emissiveTexture,ea)),Promise.all(l).then(function(){let h=new s(n);return r.name&&(h.name=r.name),gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Dr(i,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let a=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,a),t+"_"+a}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,a=this.extensions,i=this.primitiveCache;function r(n){return a[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(n,t).then(function(o){return Dm(o,n,t)})}let s=[];for(let n=0,o=e.length;n<o;n++){let l=e[n],c=Ew(l),h=i[c];if(h)s.push(h.promise);else{let u;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Dm(new da,l,t),l.mode===Va.TRIANGLE_STRIP?u=u.then(d=>Rm(d,Qm)):l.mode===Va.TRIANGLE_FAN&&(u=u.then(d=>Rm(d,tu))),i[c]={primitive:l,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(e){let t=this,a=this.json,i=this.extensions,r=a.meshes[e],s=r.primitives,n=[];for(let o=0,l=s.length;o<l;o++){let c=s[o].material===void 0?yw(this.cache):this.getDependency("material",s[o].material);n.push(c)}return n.push(t.loadGeometries(s)),Promise.all(n).then(async function(o){let l=o.slice(0,o.length-1),c=o[o.length-1],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d],v=s[d],g,f=l[d];if(v.mode===Va.TRIANGLES||v.mode===Va.TRIANGLE_STRIP||v.mode===Va.TRIANGLE_FAN||v.mode===void 0){let _=r.isSkinnedMesh===!0,y=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&y?new e_(m,f):new Ra(m,f),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(v.mode===Va.LINES)g=new wg(m,f);else if(v.mode===Va.LINE_STRIP)g=new Mu(m,f);else if(v.mode===Va.LINE_LOOP)g=new n_(m,f);else if(v.mode===Va.POINTS)g=new Ag(m,f);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&ww(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),gi(g,r),v.extensions&&Dr(i,g,v),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Dr(i,h[0],r),h[0];let u=new nr;r.extensions&&Dr(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}loadCamera(e){let t,a=this.json.cameras[e],i=a[a.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?t=new ha(Lb.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):a.type==="orthographic"&&(t=new Au(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),a.name&&(t.name=this.createUniqueName(a.name)),gi(t,a),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],a=[];for(let i=0,r=t.joints.length;i<r;i++)a.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",t.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(i){let r=i.pop(),s=i,n=[],o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l];if(h){n.push(h);let u=new Je;r!==null&&u.fromArray(r.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new a_(n,o)})}loadAnimation(e){let t=this.json,a=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,s=[],n=[],o=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){let d=i.channels[h],p=i.samplers[d.sampler],m=d.target,v=m.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,f=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(s.push(this.getDependency("node",v)),n.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",f)),l.push(p),c.push(m))}return Promise.all([Promise.all(s),Promise.all(n),Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){let u=h[0],d=h[1],p=h[2],m=h[3],v=h[4],g=[];for(let _=0,y=u.length;_<y;_++){let x=u[_],A=d[_],T=p[_],b=m[_],M=v[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let L=a._createAnimationTracks(x,A,T,b,M);if(L)for(let F=0;F<L.length;F++)g.push(L[F])}let f=new A_(r,void 0,g);return gi(f,i),f})}createNodeMesh(e){let t=this.json,a=this,i=t.nodes[e];return i.mesh===void 0?null:a.getDependency("mesh",i.mesh).then(function(r){let s=a._getNodeRef(a.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(n){if(n.isMesh)for(let o=0,l=i.weights.length;o<l;o++)n.morphTargetInfluences[o]=i.weights[o]}),s})}loadNode(e){let t=this.json,a=this,i=t.nodes[e],r=a._loadNodeShallow(e),s=[],n=i.children||[];for(let l=0,c=n.length;l<c;l++)s.push(a.getDependency("node",n[l]));let o=i.skin===void 0?Promise.resolve(null):a.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),o]).then(function(l){let c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Sw)});for(let d=0,p=h.length;d<p;d++)c.add(h[d]);if(c.userData.pivot!==void 0&&h.length>0){let d=c.userData.pivot,p=h[0];c.pivot=new j().fromArray(d),c.position.x-=d[0],c.position.y-=d[1],c.position.z-=d[2],p.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,a=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?i.createUniqueName(r.name):"",n=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&n.push(o),r.camera!==void 0&&n.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){n.push(l)}),this.nodeCache[e]=Promise.all(n).then(function(l){let c;if(r.isBone===!0?c=new xg:l.length>1?c=new nr:l.length===1?c=l[0]:c=new ia,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(r.name&&(c.userData.name=r.name,c.name=s),gi(c,r),r.extensions&&Dr(a,c,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),c.applyMatrix4(h)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,a=this.json.scenes[e],i=this,r=new nr;a.name&&(r.name=i.createUniqueName(a.name)),gi(r,a),a.extensions&&Dr(t,r,a);let s=a.nodes||[],n=[];for(let o=0,l=s.length;o<l;o++)n.push(i.getDependency("node",s[o]));return Promise.all(n).then(function(o){for(let c=0,h=o.length;c<h;c++){let u=o[c];u.parent!==null?r.add(JT(u)):r.add(u)}let l=c=>{let h=new Map;for(let[u,d]of i.associations)(u instanceof bi||u instanceof aa)&&h.set(u,d);return c.traverse(u=>{let d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,a,i,r){let s=[],n=e.name?e.name:e.uuid,o=[];function l(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}ir[r.path]===ir.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(n);let c;switch(ir[r.path]){case ir.weights:c=Pn;break;case ir.rotation:c=Nn;break;case ir.translation:case ir.scale:c=ml;break;default:switch(a.itemSize){case 1:c=Pn;break;case 2:case 3:default:c=ml;break}break}let h=i.interpolation!==void 0?Mw[i.interpolation]:Sn,u=this._getArrayFromAccessor(a);for(let d=0,p=o.length;d<p;d++){let m=new c(o[d]+"."+ir[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let a=nu(t.constructor),i=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)i[r]=t[r]*a;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let a=this instanceof Nn?xw:s0;return new a(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cw(e,t,a){let i=t.attributes,r=new ji;if(i.POSITION!==void 0){let o=a.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new j(l[0],l[1],l[2]),new j(c[0],c[1],c[2])),o.normalized){let h=nu(Ms[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let o=new j,l=new j;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=a.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let v=nu(Ms[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}e.boundingBox=r;let n=new Ti;r.getCenter(n.center),n.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=n}function Dm(e,t,a){let i=t.attributes,r=[];function s(n,o){return a.getDependency("accessor",n).then(function(l){e.setAttribute(o,l)})}for(let n in i){let o=su[n]||n.toLowerCase();o in e.attributes||r.push(s(i[n],o))}if(t.indices!==void 0&&!e.index){let n=a.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});r.push(n)}return Ye.workingColorSpace!==ua&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),gi(e,t),Cw(e,t,a),Promise.all(r).then(function(){return t.targets!==void 0?Tw(e,t.targets,a):e})}var Du=(function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(a)?o(t):o(e),s,n=WebAssembly.instantiate(r,{}).then(function(f){s=f.instance,s.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),y=0;y<f.length;++y){var x=f.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var A=0,y=0;y<f.length;++y)_[A++]=_[y]<60?i[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,A)}function l(f,_,y,x,A,T,b){var M=f.exports.sbrk,L=x+3&-4,F=M(L*A),k=M(T.length),H=new Uint8Array(f.exports.memory.buffer);H.set(T,k);var N=_(F,x,A,k,T.length);if(N==0&&b&&b(F,L,A),y.set(H.subarray(F,F+x*A)),M(F-M(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function m(f){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),A=u.length;A<f;++A)u[A]=p(x);for(var A=f;A<u.length;++A)u[A].object.postMessage({});u.length=f,URL.revokeObjectURL(x)}function v(f,_,y,x,A){for(var T=u[0],b=1;b<u.length;++b)u[b].pending<T.pending&&(T=u[b]);return new Promise(function(M,L){var F=new Uint8Array(y),k=++d;T.pending+=f,T.requests[k]={resolve:M,reject:L},T.object.postMessage({id:k,count:f,size:_,source:F,mode:x,filter:A},[F.buffer])})}function g(f){var _=f.data;self.ready.then(function(y){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);l(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(A){self.postMessage({id:_.id,count:_.count,action:"reject",value:A})}})}return{ready:n,supported:!0,useWorkers:function(f){m(f)},decodeVertexBuffer:function(f,_,y,x,A){l(s,s.exports.meshopt_decodeVertexBuffer,f,_,y,x,s.exports[c[A]])},decodeIndexBuffer:function(f,_,y,x){l(s,s.exports.meshopt_decodeIndexBuffer,f,_,y,x)},decodeIndexSequence:function(f,_,y,x){l(s,s.exports.meshopt_decodeIndexSequence,f,_,y,x)},decodeGltfBuffer:function(f,_,y,x,A,T){l(s,s.exports[h[A]],f,_,y,x,s.exports[c[T]])},decodeGltfBufferAsync:function(f,_,y,x,A){return u.length>0?v(f,_,y,h[x],c[A]):n.then(function(){var T=new Uint8Array(f*_);return l(s,s.exports[h[x]],T,f,_,y,s.exports[c[A]]),T})}}})();Ye.enabled=!1;var pa=e=>new ze(e),Uu=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),We=(e,t=new ze)=>(t.set(e),t.r=Uu(t.r),t.g=Uu(t.g),t.b=Uu(t.b),t),Lw={baixa:{nitidez:.75,brilho:0,longe:85,relevo:0,enfeite:.35,ptc:.4,aniso:1},media:{nitidez:1.1,brilho:0,longe:115,relevo:1,enfeite:.7,ptc:.75,aniso:2},alta:{nitidez:1.6,brilho:1,longe:140,relevo:1,enfeite:1,ptc:1,aniso:8}},Rt=`
  uniform float uSaida;
  vec3 filme(vec3 c) { c *= .92; c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
  vec4 sai(vec3 c, float a) { return vec4(uSaida > .5 ? filme(c) : c, a); }`,Ca="uniform vec2 uBend; vec4 dobra(vec4 mv) { mv.xy += uBend * mv.z * mv.z; return mv; }",El=class{constructor(t){this.cv=t;let a=this.r=new Pu({canvas:t,antialias:!0,powerPreference:"high-performance"});a.info.autoReset=!1,a.outputColorSpace=ua,a.toneMapping=Ha,a.setClearColor(329229,1),this.U={uSaida:{value:1},uTime:{value:0},uBend:{value:new qe},uFog:{value:.012},uFundo:{value:pa(0)},uNevoa:{value:pa(0)},uDob:{value:0}},this.nivel="media",this.auto=!0,this.fator=1,this.modelos={},this.tex={},this.pend={},this.t=0,(this.gl=new Nu).setMeshoptDecoder(Du),this.tl=new Ml,this.bytes=0,t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.perdido=!0}),t.addEventListener("webglcontextrestored",()=>{this.perdido=!1}),this.criarBrilho()}get q(){return Lw[this.nivel]}modelo(t){return this.pend[t]||=new Promise((a,i)=>this.gl.load(`modelos/${t}.glb`,r=>{let s={};r.scene.updateMatrixWorld(!0),r.scene.traverse(n=>{if(!n.isMesh)return;let o=n.geometry,l=o.attributes.position.count,c=new Float32Array(l*3),h=new Int8Array(l*4),u=new Uint8Array(l*4),d=new j,p=new Je().copy(n.matrixWorld).invert().transpose(),m=o.attributes.color;for(let f=0;f<l;f++)d.fromBufferAttribute(o.attributes.position,f).applyMatrix4(n.matrixWorld).toArray(c,f*3),d.fromBufferAttribute(o.attributes.normal,f).transformDirection(p),h[f*4]=d.x*127,h[f*4+1]=d.y*127,h[f*4+2]=d.z*127,u[f*4]=m.getX(f)*255,u[f*4+1]=m.getY(f)*255,u[f*4+2]=m.getZ(f)*255;let v=new da;v.setAttribute("position",new ta(c,3)),v.setAttribute("normal",new ta(h,4,!0)),v.setAttribute("aMat",new ta(u,4,!0)),v.setIndex(o.index),v.computeBoundingSphere(),v.computeBoundingBox();let g=n;for(;g.parent&&g.parent!==r.scene;)g=g.parent;s[g.name.replace(/_\d+$/,"")]=v}),this.modelos[t]=s,a(s)},void 0,r=>{delete this.pend[t],i(r)}))}textura(t,a=!0){return this.pend["t:"+t]||=new Promise((i,r)=>this.tl.load(`texturas/${t}.webp`,s=>{s.colorSpace=Qa,s.wrapS=a?_i:Sa,s.wrapT=a?_i:Sa,s.anisotropy=Math.min(this.q.aniso,this.r.capabilities.getMaxAnisotropy()),s.flipY=!1,this.r.initTexture(s),this.tex[t]=s,i(s)},void 0,s=>{delete this.pend["t:"+t],r(s)}))}soltarTextura(t){this.tex[t]&&(this.tex[t].dispose(),delete this.tex[t],delete this.pend["t:"+t])}async regiao(t,a=t){for(let o of Object.keys(this.tex)){let l=/^((placas|colmeia|plasma|recife|horizonte)2?)-/.exec(o);l&&l[1]!==a&&this.soltarTextura(o)}let[i,r,s,n]=await Promise.all([this.modelo("regiao-"+t),...["cor","rel","luz"].map(o=>this.textura(`${a}-${o}`))]);return{m:i,c:r,r:s,l:n}}tamanho(){let t=this.cv.clientWidth,a=this.cv.clientHeight;if(!t||!a)return;let i=Math.min(devicePixelRatio||1,2,this.q.nitidez*this.fator*(a<500?1.15:1));this.r.setPixelRatio(i),this.r.setSize(t,a,!1),this.asp=t/a,this.pr=i;let r=Math.max(2,t*i|0),s=Math.max(2,a*i|0);this.q.brilho&&(this.rtA.setSize(r,s),this.rtB.setSize(r>>2,s>>2),this.rtC.setSize(r>>2,s>>2))}mudarNivel(t){if(t!==this.nivel){this.nivel=t,this.fator=1;for(let a in this.tex)this.tex[a].anisotropy=Math.min(this.q.aniso,this.r.capabilities.getMaxAnisotropy()),this.tex[a].needsUpdate=!0;this.tamanho()}}criarBrilho(){let t=(r=0)=>new Fa(4,4,{type:Oa,samples:r,depthBuffer:!!r,minFilter:Ut,magFilter:Ut});this.rtA=t(4),this.rtB=t(),this.rtC=t();let a="varying vec2 q; void main() { q = uv; gl_Position = vec4(position.xy, 0., 1.); }",i=(r,s)=>new ii({vertexShader:a,fragmentShader:"precision highp float; varying vec2 q; "+r,uniforms:s,depthTest:!1,depthWrite:!1});this.mE=i("uniform sampler2D t; uniform vec2 p; void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 x = min(texture2D(t, q + vec2(i, j) * p).rgb, vec3(6.)); c += x * smoothstep(.55, 1.6, max(x.r, max(x.g, x.b))); } gl_FragColor = vec4(c / 9., 1.); }",{t:{value:null},p:{value:new qe}}),this.mB=i("uniform sampler2D t; uniform vec2 p; void main() { vec3 c = texture2D(t, q).rgb * .16; float w = .16; for (int i = 1; i < 8; i++) { float k = exp(-float(i * i) * .045) * .15; c += (texture2D(t, q + p * float(i)).rgb + texture2D(t, q - p * float(i)).rgb) * k; w += 2. * k; } gl_FragColor = vec4(c / w, 1.); }",{t:{value:null},p:{value:new qe}}),this.mF=i(Rt+"uniform sampler2D t, b; uniform float k; void main() { vec2 v = q - .5; vec3 c = texture2D(t, q).rgb + texture2D(b, q).rgb * k; c *= 1. - dot(v, v) * .55; gl_FragColor = vec4(filme(c), 1.); }",{t:{value:null},b:{value:null},k:{value:.75},uSaida:{value:1}}),this.tela=new Ra(new Dn(2,2),this.mE),this.tela.frustumCulled=!1,this.cenaT=new _u,this.cenaT.add(this.tela),this.camT=new ha}passe(t,a){this.tela.material=t,this.r.setRenderTarget(a),this.r.render(this.cenaT,this.camT)}desenhar(t){if(this.perdido)return;let a=this.r,i=this.q.brilho;if(a.info.reset(),this.U.uSaida.value=i?0:1,a.setRenderTarget(i?this.rtA:null),a.autoClear=!0,t.forEach(([n,o],l)=>{l&&(a.autoClear=!1,a.clearDepth()),a.render(n,o)}),a.autoClear=!0,!i)return;let r=this.rtB,s=this.rtC;this.mE.uniforms.t.value=this.rtA.texture,this.mE.uniforms.p.value.set(1.3/this.rtA.width,1.3/this.rtA.height),this.passe(this.mE,r),this.mB.uniforms.t.value=r.texture,this.mB.uniforms.p.value.set(1.2/r.width,0),this.passe(this.mB,s),this.mB.uniforms.t.value=s.texture,this.mB.uniforms.p.value.set(0,1.2/r.height),this.passe(this.mB,r),this.mF.uniforms.t.value=this.rtA.texture,this.mF.uniforms.b.value=r.texture,this.passe(this.mF,null)}},Pw=`${Ca}
  attribute vec4 aMat; varying vec3 vN, vP, vL; varying vec4 vM; varying float vD;
  #ifdef USE_INSTANCING
  attribute vec3 aCor; attribute vec2 aFx; varying vec3 vC; varying vec2 vF;
  #endif
  void main() {
    vec4 p = vec4(position, 1.); vec3 n = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n; vC = aCor; vF = aFx;
  #endif
    vL = position; vM = aMat; vN = normalize(normalMatrix * n); vec4 mv = modelViewMatrix * p; vP = mv.xyz; vD = -mv.z; gl_Position = projectionMatrix * dobra(mv);
  }`,Nw=`
  uniform float uAc, uVivo; float verniz = 0., veu = .35; vec3 emis = vec3(0.);
  float al3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(al3(i), al3(i + vec3(1., 0., 0.)), f.x), mix(al3(i + vec3(0., 1., 0.)), al3(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(al3(i + vec3(0., 0., 1.)), al3(i + vec3(1., 0., 1.)), f.x), mix(al3(i + vec3(0., 1., 1.)), al3(i + vec3(1.)), f.x), f.y), f.z); }
  vec3 matiz(float h) { return .5 + .5 * cos(6.2832 * (h + vec3(0., .33, .67))); }
  vec3 gira(vec3 c, float a) { const vec3 k = vec3(.57735); float s = sin(a), o = cos(a); return max(c * o + cross(k, c) * s + k * dot(k, c) * (1. - o), 0.); }
  void acabar(inout vec3 alb, inout float bruto, inout float met, inout vec3 n, vec3 v, vec3 p, float t) {
    float nv = max(dot(n, v), 0.), mx = max(max(alb.r, alb.g), max(alb.b, .02)), cz = dot(alb, vec3(.3, .55, .15)); vec3 viva = alb / mx; viva = mix(vec3(dot(viva, vec3(.333))), viva, 1.35); viva = clamp(viva, 0., 1.);
    if (uAc < 1.5) { bruto = 1.; met = 0.; alb = mix(alb, vec3(cz + .03), .22) * 1.05; veu = 0.; }
    else if (uAc < 2.5) { bruto = .5; met = 0.; alb = pow(viva, vec3(1.25)) * mx * .92; verniz = 2.; veu = .06; }
    else if (uAc < 3.5) { vec3 g = floor(p * 38.); float s = al3(g); n = normalize(n + (vec3(al3(g + 7.), al3(g + 17.), al3(g + 31.)) - .5) * .55); met = .7; bruto = .36; alb = alb * (.8 + .5 * s) + vec3(.5) * step(.95, s) * nv; verniz = .7; }
    else if (uAc < 4.5) { float b = al3(vec3(floor(p.x * 70.), floor(p.y * 70.), floor(p.z * 1.2))), d = al3(vec3(floor(p.x * 23.), 3., floor(p.z * .7))); met = .95; bruto = .30 + .26 * b; alb = mix(alb, vec3(cz + .12), .15) * (.72 + .40 * b + .18 * d); }
    else if (uAc < 5.5) { met = 1.; bruto = .24; vec3 q = viva * (.25 + .75 * sqrt(mx)); alb = mix(q, gira(q, 1.1) * 1.15, pow(1. - nv, 1.6) * .8); emis = q * .05; }
    else if (uAc < 6.5) { met = 1.; bruto = .05; alb = mix(vec3(.94), viva, .30 + .35 * step(.08, mx - min(alb.r, min(alb.g, alb.b)))); float h = reflect(-v, n).y + sin(p.z * 1.7 + p.x * 2.6) * .16; veu = .1; emis = alb * (smoothstep(-.06, .02, h) * mix(.55, .10, smoothstep(.02, .7, h)) + .025) * .7; }
    else if (uAc < 7.5) { met = .2; bruto = .34; alb = mix(alb, vec3(.92, .90, .88), .16); alb *= .82 + .55 * matiz(nv * 1.3 + p.z * .05); verniz = .9; }
    else if (uAc < 8.5) { vec2 q = p.xz * 8. + p.y * 5.; float w = mod(floor(q.x) + floor(q.y), 2.), f = w > .5 ? fract(q.x) : fract(q.y), o = sin(f * 3.1416); vec3 tom = viva * .16 * sqrt(mx) + .012; n = normalize(n + (w > .5 ? vec3(f - .5, 0., 0.) : vec3(0., 0., f - .5)) * .7); alb = tom * (.35 + 1.1 * o) * (w > .5 ? 1.35 : .7); met = .55; bruto = .38; verniz = 1.; emis = viva * pow(1. - nv, 3.) * .10; }
    else if (uAc < 9.5) { float a = (1. - nv) * 3.4 + p.z * .12; vec3 q = viva * (.35 + .6 * sqrt(mx)); alb = mix(gira(q, a), matiz(a * .28 + .05) * .75, .35); met = .75; bruto = .26; verniz = .8; }
    else if (uAc < 10.5) { float h = nv * 2.4 + p.x * .55 + p.z * .28, l = .5 + .5 * sin((p.x + p.z * .35) * 60.); alb = mix(alb * .6 + .22, matiz(h), .62) * (.80 + .25 * l); met = .92; bruto = .16; emis = matiz(h + .2) * pow(max(sin(h * 9.), 0.), 6.) * .16; }
    else if (uAc < 11.5) { float s = t * uVivo, q = vn(p * 2.3 + vec3(0., s * .10, s * .22)) * .65 + vn(p * 5.1 - vec3(0., 0., s * .30)) * .35, w = smoothstep(.055, .0, abs(q - .5)), pulso = .85 + .25 * sin(s * 2.1 + p.z); vec3 g = mix(viva, vec3(.45, 1., .25), .28); alb *= .16; met = .3; bruto = .55; emis = g * (w * 1.9 + smoothstep(.16, .0, abs(q - .5)) * .30 + pow(1. - nv, 2.5) * .45) * pulso; }
    else if (uAc < 12.5) { float q = vn(p * 2.6) * .55 + vn(p * 7.7) * .30 + vn(p * 21.) * .15, k = smoothstep(.55, .60, q), z = smoothstep(.50, .55, q) - k, r = step(.985, al3(vec3(floor(p.x * 34. + p.z * 5.), floor(p.y * 9.), floor(p.z * .9)))); alb = mix(mix(alb * .86, alb * .32, z), vec3(.44, .42, .40), max(k, r * .8)); met = mix(.1, .9, max(k, r)); bruto = mix(.72, .42, k); }
    else if (uAc < 13.5) { float x = clamp((1.1 - p.z) / 3.6 + (vn(p * 3.) - .5) * .22, 0., 1.); vec3 q = mix(alb * .7 + .14, vec3(.86, .60, .24), smoothstep(.12, .42, x)); q = mix(q, vec3(.58, .20, .50), smoothstep(.42, .62, x)); q = mix(q, vec3(.12, .30, .80), smoothstep(.62, .86, x)); alb = q; met = .95; bruto = .27; }
    else { emis = vec3(0.); vec3 w = p + v * .35; float q = vn(w * 1.3) * .6 + vn(w * 3.1) * .4; emis = mix(viva * .6, vec3(.28, .22, .95), smoothstep(.40, .62, q)) * smoothstep(.36, .78, q) * .20; veu = .12; for (int i = 0; i < 2; i++) { float e = i == 0 ? 6. : 11.; vec3 c = w * e + float(i) * 9., g = floor(c); float s = al3(g); vec3 d = fract(c) - vec3(.25 + .5 * al3(g + 5.), .25 + .5 * al3(g + 11.), .25 + .5 * al3(g + 23.)); emis += step(.72, s) * smoothstep(.16, .0, length(d)) * (.7 + .5 * sin(t * uVivo * (1. + s) + s * 40.)) * 2.6; } alb *= .07; met = .1; bruto = .4; verniz = 1.; }
  }`,Dw=`precision highp float; ${Rt}
  #ifdef NAVE
  #define VEU veu
  #else
  #define VEU .35
  #endif
  uniform float uTime, uFog, uFor, uAlfa, uPad; uniform vec3 uFundo, uNevoa, uM0, uM1, uM2, uM3, uLz, uA, uB; uniform sampler2D uCasco; varying vec3 vN, vP, vL; varying vec4 vM; varying float vD;
  #ifdef USE_INSTANCING
  varying vec3 vC; varying vec2 vF;
  #endif
  #ifdef NAVE
  ${Nw}
  #endif
  void main() {
    vec3 n = normalize(vN), v = normalize(-vP); if (dot(n, v) < 0.) n = -n; vec3 n0 = n; float ao = vM.r, m = vM.b * 3.; vec3 luz = uLz; float acende = 1., golpe = 0.;
  #ifdef USE_INSTANCING
    luz = vC; acende = vF.x; golpe = vF.y;
  #endif
    vec3 alb = m < .5 ? uM0 : m < 1.5 ? uM1 : m < 2.5 ? uM2 : uM3; float bruto = m < .5 ? .42 : m < 1.5 ? .5 : m < 2.5 ? .3 : .08, met = m < .5 ? .35 : m < 1.5 ? .2 : m < 2.5 ? .85 : .1;
  #ifdef NAVE
    // pintura: desenho por cima do casco e das placas
    if (m < 1.5) { float d = 0.; if (uPad > 5.5) d = step(.5, fract(vL.z * 1.3 + sin(vL.x * 3.) * .3)); else if (uPad > 4.5) d = smoothstep(-2.6, 2.2, vL.z); else if (uPad > 3.5) d = step(.62, fract(sin(dot(floor(vL.xz * 3.4), vec2(12.9, 78.2))) * 43758.5)); else if (uPad > 2.5) d = step(abs(vL.x), .22) + step(abs(abs(vL.x) - .42), .05); else if (uPad > 1.5) d = step(.5, fract((vL.z + abs(vL.x) * .9) * .62)); else if (uPad > .5) d = step(0., vL.x); alb = mix(alb, m < .5 ? uM3 * 1.0 : uM3 * .55, clamp(d, 0., 1.) * step(.5, uPad)); }
    vec3 tx = texture2D(uCasco, vL.xz * .42 + vL.y * .17).rgb; bruto = clamp(bruto + (tx.r - .5) * .35, .05, 1.); alb *= .82 + .36 * tx.b; alb += vec3(.10) * smoothstep(.62, .85, tx.g) * (m < 1.5 ? 1. : .3); if (m > 2.5) alb = vec3(.012, .018, .035); else if (m < 1.5 && uAc > .5) acabar(alb, bruto, met, n, v, vL, uTime);
  #endif
    // luz principal do fim do t\xFAnel (\xE0 frente), contra-luz na cor da regi\xE3o e um reflexo de est\xFAdio simples
    vec3 r = reflect(-v, n); float f = pow(1. - max(dot(n, v), 0.), 4.); vec3 L1 = normalize(vec3(.35, .75, .45)), L2 = normalize(vec3(-.5, .1, -.85)), dif = uA * (.16 + .30 * max(n.y * .5 + .5, 0.)) + vec3(1., .97, .92) * max(dot(n, L1), 0.) * .85 + uB * max(dot(n, L2), 0.) * .8;
    float e = exp2(10. * (1. - bruto)) + 1.; vec3 F = mix(vec3(.04), alb, met); F += (1. - F) * f * (1. - bruto * .6);
    vec3 esp = (vec3(1., .97, .92) * pow(max(dot(r, L1), 0.), e) * (e + 2.) * .10 + uB * pow(max(dot(r, L2), 0.), e * .5) * (e + 2.) * .06);
    vec3 env = mix(uA * .10, uA * .55 + .12, smoothstep(-.3, .8, r.y)) + uB * .5 * smoothstep(.55, .95, -r.z) + vec3(.55) * smoothstep(.0, .06, .12 - abs(r.y - .55 - r.x * .2)) * (1. - bruto);
    vec3 c = alb * (1. - met) * dif * ao + F * (esp + env) * mix(ao, 1., .25);
  #ifdef NAVE
    if (verniz > 0.) { vec3 rv = reflect(-v, n0); float fv = .05 + .75 * pow(1. - max(dot(n0, v), 0.), 4.); c += verniz * ao * (vec3(1., .97, .92) * pow(max(dot(rv, L1), 0.), 420.) * 5. + uB * pow(max(dot(rv, L2), 0.), 160.) * 1.6 + fv * (uA * .8 * smoothstep(-.1, .5, rv.y) + vec3(.9) * smoothstep(.0, .03, .10 - abs(rv.y - .5 - rv.x * .25)))); }
    c += emis * mix(ao, 1., .5);
  #endif
    c += luz * vM.g * (.45 + 1.05 * acende) + luz * f * VEU * acende; c += golpe * vec3(1.2, 1., .8);
  #ifdef FANTASMA
    c = uLz * (.12 + 1.6 * f) + luz * vM.g;
  #endif
    float k = exp(-pow(vD * uFog, 2.)); c = mix(mix(uFundo, uNevoa, .35), c, k * uFor + (1. - uFor)); gl_FragColor = sai(c, uAlfa);
  }`,wl=null;function xa(e,t={}){if(!wl){let i=document.createElement("canvas");i.width=i.height=2;let r=i.getContext("2d");r.fillStyle="#808080",r.fillRect(0,0,2,2),wl=new aa(i),wl.needsUpdate=!0}let a=(i,r)=>({value:We(i||r)});return new ii({vertexShader:Pw,fragmentShader:Dw,side:Ua,defines:t.defs||{},transparent:!!t.transp,depthWrite:!t.transp,blending:t.soma?Tn:or,uniforms:{...e.U,uA:e.ambA||={value:We("#8fa6d8")},uB:e.ambB||={value:We("#ffb878")},uM0:a(t.m0,"#8b96ab"),uM1:a(t.m1,"#3c465c"),uM2:a(t.m2,"#8a7350"),uM3:a(t.m3,"#0a1020"),uLz:a(t.luz,"#ffb347"),uFor:{value:t.foraDoTunel?0:1},uAlfa:{value:t.alfa??1},uPad:{value:0},uAc:{value:0},uVivo:{value:1},uCasco:{value:wl}}})}var Xt=class{constructor(t,a,i,r){let s=new da;for(let o in a.attributes)s.setAttribute(o,a.attributes[o]);s.setIndex(a.index);let n=o=>{let l=new Or(new Float32Array(r*o),o);return l.setUsage(vl),l};s.setAttribute("aCor",this.cor=n(3)),s.setAttribute("aFx",this.fx=n(2)),this.i=new xl(s,i,r),this.i.instanceMatrix.setUsage(vl),this.i.frustumCulled=!1,this.i.count=0,this.n=0,this.cap=r,this.cena=t,t.add(this.i)}zera(){this.n=0}por(t,a,i,r,s,n,o,l=0,c=1,h=0,u=0){if(this.n>=this.cap)return;let d=Math.cos(a+l),p=Math.sin(a+l),m=this.i.instanceMatrix.array,v=this.n*16,g=Math.cos(u),f=Math.sin(u);m[v]=d*g*s,m[v+1]=p*g*s,m[v+2]=-f*s,m[v+3]=0,m[v+4]=-p*n,m[v+5]=d*n,m[v+6]=0,m[v+7]=0,m[v+8]=d*f*o,m[v+9]=p*f*o,m[v+10]=g*o,m[v+11]=0,m[v+12]=Math.sin(a)*i,m[v+13]=-Math.cos(a)*i,m[v+14]=r,m[v+15]=1;let _=this.n++;this.cor.array[_*3]=t.r,this.cor.array[_*3+1]=t.g,this.cor.array[_*3+2]=t.b,this.fx.array[_*2]=c,this.fx.array[_*2+1]=h}fecha(){let t=this.i;t.count=this.n,t.visible=this.n>0,this.n&&(t.instanceMatrix.needsUpdate=this.cor.needsUpdate=this.fx.needsUpdate=!0)}some(){this.cena.remove(this.i),this.i.geometry.dispose(),this.i.dispose()}};var Uw={prumo:[[-.6,.02,-2.76,.16],[-.3,.2,-2.76,.16],[0,-.02,-2.76,.16],[.3,.2,-2.76,.16],[.6,.02,-2.76,.16]],casulo:[[-.55,0,-2.81,.36],[.55,0,-2.81,.36]],vigia:[[-.5,0,-2.51,.14],[.5,0,-2.51,.14],[0,.3,-2.51,.14]],brasa:[[0,.02,-3.61,.28]],candeia:[[-.3,.1,-2.72,.17],[.3,.1,-2.72,.17],[0,.24,-2.72,.13]]},Iw={prumo:[3,1.35,3.6,0],casulo:[2.9,1.5,3.6,.1],vigia:[2.2,1.2,4.2,-1],brasa:[1.9,1.1,4.3,0],candeia:[3.1,1.4,3.5,.1]};function Fw(e,t){let a=[],i=(y,x,A,T,b=1,M=1,L=1,F=0,k=0)=>a.push([e[y],new K.Matrix4().compose(new K.Vector3(x,A,T),new K.Quaternion().setFromAxisAngle(new K.Vector3(0,0,1),k).multiply(new K.Quaternion().setFromAxisAngle(new K.Vector3(0,1,0),F)),new K.Vector3(b,M,L))]),r=.7+.42*(t.giro-1)*.9,s=.6+r;i("corpo",0,0,0);for(let y of[-1,1])i("asa",y*.58,0,0,y*r,1,1),t.giro>=4&&i("asa",y*s,.05,-.9,y*.5,1,.55,0,y*1.15),t.vida>=2&&i("placa",y*.42,.4,.1,.8,.7,.9),t.vida>=3&&i("placa",y*.8,.02,-.6,.5,1,1.7),t.vida>=5&&i("placa",y*1,.2,.5,1.1,1.3,.9),t.facil>=3&&i("antena",y*.5,.36,-1.35,.8,.6,.8),t.facil>=5&&i("antena",y*s*.86,.06,-1.7,.8,.75,.8);i("placa",0,.44,-.6,1.2,.6,1.1),t.vida>=4&&i("placa",0,.2,2.1,.7,.7,.8),i("antena",0,.44,-.95,1,.45+.13*t.facil,1);let n=t.motor>=4?[-.5,0,.5]:[-.38,.38],o=.18+.025*t.motor;for(let y of n)i("motor",y,0,-2.55,o/.25,o/.25,1.1);let l=0,c=0;for(let[y]of a)l+=y.attributes.position.count,c+=y.index.count;let h=new Float32Array(l*3),u=new Int8Array(l*4),d=new Uint8Array(l*4),p=new Uint32Array(c),m=new K.Vector3,v=new K.Matrix4,g=0,f=0;for(let[y,x]of a){let A=y.attributes.position,T=y.attributes.normal,b=x.determinant()<0;v.copy(x).invert().transpose();for(let L=0;L<A.count;L++)m.fromBufferAttribute(A,L).applyMatrix4(x).toArray(h,(g+L)*3),m.fromBufferAttribute(T,L).transformDirection(v),u.set([m.x*127,m.y*127,m.z*127,0],(g+L)*4);d.set(y.attributes.aMat.array,g*4);let M=y.index;for(let L=0;L<M.count;L+=3)p[f+L]=g+M.getX(L),p[f+L+1]=g+M.getX(L+(b?2:1)),p[f+L+2]=g+M.getX(L+(b?1:2));g+=A.count,f+=M.count}let _=new K.BufferGeometry;return _.setAttribute("position",new K.BufferAttribute(h,3)),_.setAttribute("normal",new K.BufferAttribute(u,4,!0)),_.setAttribute("aMat",new K.BufferAttribute(d,4,!0)),_.setIndex(new K.BufferAttribute(p,1)),_.computeBoundingSphere(),_.propria=!0,{g:_,mot:n.map(y=>[y,0,-2.6,o]),casca:[Math.max(2.1,s+.5),1.4,3.6,.1]}}var Ow=`${Ca} varying vec2 q; varying float vK; attribute float aK; void main() { q = uv; vK = aK; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(position, 1.)); }`,kw=`precision highp float; ${Rt} uniform vec3 uC1, uC2; uniform float uTime, uForca, uCalma; varying vec2 q; varying float vK; void main() { float x = abs(q.x * 2. - 1.), y = q.y, t = uTime * 26. * uCalma, o = .86 + .14 * sin(y * 24. - t + vK * 9.); float d = smoothstep(1. - y * .75, 0., x) * exp(-y * (3.2 - uForca * 1.2)) * o; vec3 c = mix(uC2, uC1, exp(-y * 5.) * (1. - x)) * d * (1.3 + 1.6 * uForca) + vec3(1.) * exp(-y * 14.) * smoothstep(.6, 0., x) * 1.2; gl_FragColor = sai(c, 1.); }`,Bw=`${Ca} varying vec3 vN, vP, vL; void main() { vL = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vP = mv.xyz; gl_Position = projectionMatrix * dobra(mv); }`,zw=`precision highp float; ${Rt} uniform vec3 uC; uniform float uTime, uForca, uGolpe; uniform vec3 uDe; varying vec3 vN, vP, vL;
  float hexa(vec2 p) { p.x *= 1.1547; p.y += mod(floor(p.x), 2.) * .5; p = abs(mod(p, 1.) - .5); return abs(max(p.x * 1.5 + p.y, p.y * 2.) - 1.); }
  void main() { float f = pow(1. - abs(dot(normalize(vN), normalize(-vP))), 2.2), h = 1. - smoothstep(.0, .12, hexa(vec2(atan(vL.x, vL.y) * 2.2, vL.z * 4.))), o = exp(-3.5 * distance(vL, uDe)) + .35 * smoothstep(.25, 0., abs(distance(vL, uDe) - (1. - uGolpe) * 2.2)); float a = f * .55 * uForca + h * f * .35 * uForca + uGolpe * o * (1.2 + h * 2.); gl_FragColor = sai(uC * a, 1.); }`;async function Br(e,t,a,i={}){let[r,s]=await Promise.all([e.modelo("nave-"+t),e.textura("casco")]),n=t==="custom"?Fw(r,a):{g:r.nave,mot:Uw[t],casca:Iw[t]},o=new K.Group,l=xa(e,{defs:i.fantasma?{NAVE:1,FANTASMA:1}:{NAVE:1},transp:i.fantasma,soma:i.fantasma,foraDoTunel:!0});l.uniforms.uCasco.value=s,o.add(new K.Mesh(n.g,l));let c=[],h=[],u=[],d=[];n.mot.forEach(([T,b,M,L],F)=>{for(let[k,H]of[[1,0],[0,1]]){let N=c.length/3;for(let[I,G]of[[-1,0],[1,0],[1,1],[-1,1]])c.push(T+k*I*L*1.35,b+H*I*L*1.35,M-G*L*9+.05),h.push((I+1)/2,G),u.push(F);d.push(N,N+1,N+2,N,N+2,N+3)}});let p=new K.BufferGeometry;p.setAttribute("position",new K.Float32BufferAttribute(c,3)),p.setAttribute("uv",new K.Float32BufferAttribute(h,2)),p.setAttribute("aK",new K.Float32BufferAttribute(u,1)),p.setIndex(d);let m=new K.ShaderMaterial({vertexShader:Ow,fragmentShader:kw,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,uniforms:{...e.U,uC1:{value:We("#ffd08a")},uC2:{value:We("#ff5a1f")},uForca:{value:.6},uCalma:{value:1}}}),v=new K.Mesh(p,m);o.add(v);let[g,f,_,y]=n.casca,x=new K.ShaderMaterial({vertexShader:Bw,fragmentShader:zw,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,uniforms:{...e.U,uC:{value:We("#3fb8ff")},uForca:{value:.5},uGolpe:{value:0},uDe:{value:new K.Vector3(0,0,1)}}}),A=new K.Mesh(new K.IcosahedronGeometry(1,4),x);return A.scale.set(g,f,_),A.position.z=y,i.fantasma||o.add(A),{grupo:o,id:t,mat:l,escudo:A,chama:v,em:x,cm:m,raio:n.casca,mot:n.mot,pintar(T,b){let M=l.uniforms;T&&(We(T.c[0],M.uM0.value),We(T.c[1],M.uM1.value),We(T.c[2],M.uM2.value),We(T.c[3],M.uM3.value),We(T.c[4],M.uLz.value),M.uPad.value=T.pad,M.uAc.value=T.ac||0,M.uVivo.value=T.vivo??1),b&&(We(b.c[0],m.uniforms.uC1.value),We(b.c[1],m.uniforms.uC2.value))},solta(){n.g.propria&&n.g.dispose(),l.dispose(),p.dispose(),m.dispose(),x.dispose(),A.geometry.dispose()}}}var Al=0,Sl=1,Iu=2,Fu=3,n0=4,Ou=5,o0=6,Gw={prumo:{luz:"#5fe3ff",tela:"#5fe3ff",pivo:[0,-.72,-.66],eixo:"z",giro:.7,telas:[[Al,0,-.355,-1.18,.62,.26,-.38,0],[Sl,-.92,-.455,-1.12,.46,.24,-.42,.12],[Ou,.92,-.455,-1.12,.46,.24,-.42,-.12]]},casulo:{luz:"#ff9d3c",tela:"#ffb060",pivo:[0,-.95,-.5],eixo:"x",giro:.35,telas:[[Ou,-.86,-.535,-1.02,.5,.22,-.6,0],[Fu,0,-.535,-1.02,.5,.22,-.6,0],[Iu,.86,-.535,-1.02,.5,.22,-.6,0]]},vigia:{luz:"#b6ff5a",tela:"#b6ff5a",pivo:[.62,-.78,-.66],eixo:"z",giro:.5,globo:[0,-.52,-1.02,.15],telas:[[Al,-1.02,-.6,-.894,.36,.22,-.45,.75],[n0,-.55,-.6,-1.044,.36,.22,-.45,.36],[o0,.55,-.6,-1.044,.36,.22,-.45,-.36],[Sl,1.02,-.6,-.894,.36,.22,-.45,-.75]]},brasa:{luz:"#ff4d3a",tela:"#ff6a4a",pivo:[0,-.5,-.78],eixo:"z",giro:1.15,telas:[[Fu,-1.18,-.6,-1.02,.4,.16,-.4,.35],[Iu,1.18,-.6,-1.02,.4,.16,-.4,-.35]],noManche:[[Sl,0,-.5,-.745,.34,.15,0,0]]},custom:{luz:"#ff63c8",tela:"#ff7ad2",pivo:[.3,-.95,-.6],eixo:"z",giro:.5,telas:[[n0,-1.12,-.5,-1.1,.36,.24,-.5,.25],[Fu,-.05,-.5,-1.22,.46,.2,-.45,0],[Al,1.42,.02,-1.22,.5,.34,-.05,-.45]]},candeia:{luz:"#ffb84d",tela:"#ffd08a",pivo:[0,-.7,-.76],eixo:"z",giro:1,telas:[[Iu,-1.02,-.6,-1.05,.26,.26,-.45,0,1],[Ou,-.6,-.6,-1.12,.32,.32,-.45,0,1],[Al,0,-.58,-1.16,.42,.42,-.45,0,1],[Sl,.6,-.6,-1.12,.32,.32,-.45,0,1],[o0,1.02,-.6,-1.05,.26,.26,-.45,0,1]]}},Vw="varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Hw=`precision highp float; ${Rt} varying vec2 q; uniform float uTime, uTipo, uAsp, uRed; uniform vec3 uC; uniform vec4 uV, uX, uB[6];
  float lin(float d, float w) { return smoothstep(w, w * .3, abs(d)); }
  float alea(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  // algarismo 3x5 desenhado por conta: nada de imagem
  float alg(vec2 p, float n) { p = floor(p * vec2(3., 5.)); if (p.x < 0. || p.x > 2. || p.y < 0. || p.y > 4.) return 0.; n = floor(mod(n, 10.)); float b = n < 1. ? 31599. : n < 2. ? 9362. : n < 3. ? 29671. : n < 4. ? 29647. : n < 5. ? 23497. : n < 6. ? 31183. : n < 7. ? 31215. : n < 8. ? 29257. : n < 9. ? 31727. : 31695.; float i = (4. - p.y) * 3. + p.x; return mod(floor(b / exp2(14. - i)), 2.); }
  void main() {
    vec2 p = (q - .5) * vec2(uAsp, 1.); float r = length(p), a = atan(p.x, p.y), v = 0.; vec3 c2 = vec3(0.);
    if (uTipo < .5) { // radar: de cima para baixo o que vem \xE0 frente; para os lados, o giro em volta do t\xFAnel
      v += lin(r - .44, .008) + lin(r - .28, .006) * .5 + lin(r - .13, .006) * .4 + lin(p.x, .004) * step(r, .44) * .3; float g = mod(a - uTime * 1.6, 6.2832); v += exp(-(6.2832 - g) * 1.6) * step(r, .44) * .5;
      for (int i = 0; i < 6; i++) { vec4 b = uB[i]; if (b.w < .5) continue; vec2 o = vec2(sin(b.x), cos(b.x)) * (.06 + b.y * .38); float d = length(p - o); vec3 cc = b.z > .5 ? vec3(1., .25, .18) : vec3(.4, 1., .55); c2 += cc * (smoothstep(.030, .018, d) * 1.6 + .25 * smoothstep(.07, .0, d)); }
    } else if (uTipo < 1.5) { // velocidade: arco e marcha
      vec2 o = p + vec2(0., .22); float R = length(o), A = (atan(o.x, o.y) + 1.35) / 2.7, k = step(0., A) * step(A, 1.); v += k * smoothstep(.03, .02, abs(R - .52)) * (step(A, uV.x) * 1.3 + .14) * step(.18, fract(A * 24.)); v += k * lin(R - .44, .007) * .6; float m = floor(A * 5.); v += k * smoothstep(.022, .014, abs(R - .36)) * step(.12, fract(A * 5.)) * (m < uX.x * 5. - .5 ? 1.2 : .12); v += alg((p - vec2(-.055, -.33)) / vec2(.11, .2), uX.x * 5. + .1) * 1.2;
    } else if (uTipo < 2.5) { // bateria e calor: duas colunas de c\xE9lulas
      vec2 o = p / vec2(uAsp, 1.) + .5; float cel = floor(o.x * 14.), k = step(.12, fract(o.x * 14.)); v += k * step(.42, o.y) * step(o.y, .84) * (cel / 14. < uV.y ? 1.1 : .12); c2 += vec3(1., .35, .15) * k * step(.16, o.y) * step(o.y, .32) * (cel / 14. < uV.z ? 1.2 : .1);
    } else if (uTipo < 3.5) { // onda do motor
      for (int i = 0; i < 3; i++) { float f = float(i), y = sin(p.x * (7. + f * 5.) + uTime * (3. + f * 2.)) * (.08 + .20 * uV.x) * cos(p.x * 2.2) * (1. - f * .25); v += lin(p.y - y, .016 - f * .003) * (1. - f * .3); } v += (lin(fract(p.x * 5.) - .5, .02) + lin(fract(p.y * 5.) - .5, .02)) * .10;
    } else if (uTipo < 4.5) { // c\xE1lculo: n\xFAmeros que correm
      vec2 g = vec2(9. * uAsp, 6.), i = floor(q * g), f = fract(q * g); float t = floor(uTime * (1.5 + 6. * uX.z) + alea(i) * 9.); v += alg((f - vec2(.18, .16)) / vec2(.6, .7), alea(i + t) * 10.) * (.25 + .9 * step(.72, alea(i.yx + floor(t * .3))));
    } else if (uTipo < 5.5) { // escudo: anel de gomos e a nave no meio
      float n = max(1., uX.w), k = fract(a / 6.2832 + .5) * n; v += smoothstep(.035, .025, abs(r - .38)) * step(.08, fract(k)) * step(fract(k), .92) * (floor(k) < uV.w - .01 ? 1.3 : .12); v += lin(r - .30, .006) * .4; vec2 o = abs(p); v += smoothstep(.01, .0, o.x * 1.6 + p.y - .16) * step(-.12, p.y) * (.45 + .25 * sin(uTime * 3.));
    } else { // rota: onde a nave est\xE1 na travessia
      float y = sin(p.x * 6.) * .13 + sin(p.x * 13.) * .05; v += lin(p.y - y, .014) * (q.x < uX.y ? 1.2 : .3); vec2 o = vec2((uX.y - .5) * uAsp, 0.); o.y = sin(o.x * 6.) * .13 + sin(o.x * 13.) * .05; float d = length(p - o); v += smoothstep(.05, .035, d) + lin(d - .08 - .03 * sin(uTime * 4.), .008); v += lin(fract(q.x * 6.) - .5, .02) * .15;
    }
    v *= .82 + .18 * sin(q.y * 260.); float b = uRed > .5 ? smoothstep(.5, .47, r) : smoothstep(0., .03, min(min(q.x, 1. - q.x), min(q.y, 1. - q.y) / 1.)); vec3 c = (uC * (v * .95 + .035 + .03 * alea(floor(q * 90.) + floor(uTime * 12.))) + c2) * b; gl_FragColor = sai(c, uRed > .5 ? b : 1.);
  }`,Rl=class{constructor(t){this.M=t,this.cena=new K.Scene,this.cam=new K.PerspectiveCamera(62,2,.05,12),this.cache={},this.id=null,this.gol=0,this.U={uV:{value:new K.Vector4},uX:{value:new K.Vector4},uB:{value:Array.from({length:6},()=>new K.Vector4)}}}async abrir(t){let i=await(this.cache[t]||=this.M.modelo("cabine-"+t).then(r=>this.montar(t,r)));if(this.quer===t){for(let r in this.cache)this.cache[r].then(s=>{s.g.visible=r===this.quer});this.id=t,this.c=i,this.pint&&this.pintar(this.pint)}}vestir(t,a){return this.quer=t,this.pint=a,this.abrir(t).catch(()=>{delete this.cache[t]})}montar(t,a){let i=Gw[t],r=new K.Group,s=xa(this.M,{luz:i.luz,foraDoTunel:!0});r.add(new K.Mesh(a.cabine,s));let n=new K.Group;n.position.set(...i.pivo);let o=new K.Mesh(a.manche,s);o.position.set(-i.pivo[0],-i.pivo[1],-i.pivo[2]),n.add(o),r.add(n);let l=([h,u,d,p,m,v,g,f,_],y)=>{let x=new K.Mesh(new K.PlaneGeometry(m,v),new K.ShaderMaterial({vertexShader:Vw,fragmentShader:Hw,transparent:!!_,side:K.DoubleSide,uniforms:{...this.M.U,...this.U,uTipo:{value:h},uAsp:{value:m/v},uRed:{value:_?1:0},uC:{value:We(i.tela)}}}));return x.rotation.order="YXZ",x.rotation.set(g,f,0),x.position.set(u,d,p),x.translateZ(-.012),y.add(x),x};for(let h of i.telas)l(h,r);for(let h of i.noManche||[])l(h,o);let c=null;if(i.globo){let[h,u,d,p]=i.globo;c=new K.Mesh(new K.IcosahedronGeometry(p,3),new K.ShaderMaterial({transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,uniforms:{...this.M.U,uC:{value:We(i.tela)}},vertexShader:"varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; ${Rt} varying vec3 p; uniform vec3 uC; void main() { vec3 n = normalize(p); float a = atan(n.x, n.z) * 3.8197, b = n.y * 6.; float v = smoothstep(.08, .0, abs(fract(a) - .5)) + smoothstep(.08, .0, abs(fract(b) - .5)); gl_FragColor = sai(uC * v * .5, 1.); }`})),c.position.set(h,u,d),r.add(c)}return r.visible=!1,this.cena.add(r),{g:r,mat:s,mg:n,J:i,globo:c}}pintar(t){let a=this.c&&this.c.mat.uniforms;if(!a)return;let i=(r,s,n)=>{We(r,n);let o=Math.max(n.r,n.g,n.b);n.multiplyScalar(s/Math.max(s,o)*.8)};i(t.c[0],.16,a.uM0.value),i(t.c[1],.06,a.uM1.value),We("#5d6676",a.uM2.value)}quadro(t,a,i){let r=this.c;if(!r)return;let s=this.cam,n=this.U,o=i.t,l=i.calmo,c=t.dobra?t.dobra.f:0,h=t.om/t.f.giroMax;this.incl=(this.incl||0)+(h-(this.incl||0))*Math.min(1,a*7),n.uV.value.set(Wt(t.v/46),t.energia/t.bat,t.calor,t.escudo),n.uX.value.set(t.marcha/5,Wt(t.s/t.total),c,t.f.escudo);let u=n.uB.value,d=0,p=(f,_,y)=>{d<6&&_>0&&_<110&&u[d++].set(Dt(f-t.th),_/110,y?1:0,1)};for(let f=t.ia;f<t.alvos.length&&d<4;f++){let _=t.alvos[f];if(_.d-t.s>110)break;_.vivo&&p(_.th,_.d-t.s,_.tipo!=="capsula")}for(let f=t.ii;f<t.itens.length&&d<6;f++){let _=t.itens[f];if(_.d-t.s>110)break;_.on&&p(_.th,_.d-t.s,!1)}for(;d<6;)u[d++].w=0;r.mg.rotation.set(r.J.eixo==="x"?-.3+t.marcha*.09:0,0,-this.incl*r.J.giro),r.globo&&(r.globo.rotation.y=l?0:o*.5);let m=i.tremor*i.tremor*.02+(l?0:c*.0022),v=l?0:1;s.aspect=this.M.asp||2,s.fov=60+(l?0:c*9);let g=r.J.olho||[0,.05,.24];s.position.set(g[0]+Math.sin(o*61)*m-this.incl*.03*v,g[1]+Math.cos(o*47)*m+Math.sin(o*1.3)*.004*v,g[2]-c*.05*v),s.rotation.set(-.02,0,-this.incl*.07*v),s.updateProjectionMatrix()}};var Ma=Mt.R,Un=Ma*1.08,l0=160,u0=10.5,c0=Math.PI/12,qw={placas:["#6f7f96","#2d3a52","#a5854f","#101a2c"],colmeia:["#b8792c","#5a3413","#d7b06a","#ffb52e"],plasma:["#3a2a5e","#1a1230","#7a6fb8","#7a2fd0"],recife:["#c8695e","#1f5a5e","#e2b48a","#2fa99a"],horizonte:["#2a2428","#141014","#c08a3a","#3a1c14"]},jw=`${Ca} varying float vZ, vD; varying vec2 vP, vU; varying vec3 vV; void main() { vP = position.xy; vZ = position.z; vU = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; vV = (cameraPosition - position); gl_Position = projectionMatrix * dobra(mv); }`,Ww=`precision highp float; ${Rt}
  uniform float uDob, uS, uEsc, uTime, uFog, uCalma, uRelevo, uAviso; uniform vec4 uK; uniform vec3 uFundo, uNevoa, uPal[4], uNave, uLuzNave; uniform sampler2D tCor, tRel, tLuz; varying float vZ, vD; varying vec2 vP, vU; varying vec3 vV;
  vec3 pal(float i) { i = mod(i, 4.); return i < 1. ? uPal[0] : i < 2. ? uPal[1] : i < 3. ? uPal[2] : uPal[3]; }
  void main() {
    float w = uS - vZ; vec2 q = vec2(vU.x * 3., w / ${u0.toFixed(1)}); vec3 N = vec3(-normalize(vP), 0.), T = vec3(-N.y, N.x, 0.), V = normalize(vV), al = texture2D(tCor, q).rgb, rl = texture2D(tRel, q).rgb, lz = texture2D(tLuz, q).rgb; al = pow(al, vec3(2.2)) * uK.x;
    vec2 d = (rl.rg * 2. - 1.) * uRelevo; vec3 n = normalize(N + T * d.x * 1.2 + vec3(0., 0., 1.) * d.y * 1.2); float ao = rl.b, bruto = clamp(lz.g, .12, 1.), e = exp2(8. * (1. - bruto)) + 1.;
    float qi = floor(w / 28. + .5), an = w - qi * 28.; vec3 ca = pal(qi); // an\xE9is de luz: velocidade que se v\xEA
    vec3 L1 = normalize(vec3(0., 0., -1.) + N * .55), L2 = normalize(vec3(0., 0., an) + N * 3.), dn = uNave - vec3(vP, vZ); float a2 = exp(-abs(an) * .16) * uK.z, a3 = 1. / (1. + dot(dn, dn) * .10);
    vec3 ln = normalize(dn), dif = uPal[0] * (.10 + .55 * max(dot(n, L1), 0.)) + ca * max(dot(n, L2), 0.) * a2 * 1.5 + uLuzNave * max(dot(n, ln), 0.) * a3 * 1.6;
    vec3 esp = uPal[0] * pow(max(dot(n, normalize(L1 + V)), 0.), e) * .5 + ca * pow(max(dot(n, normalize(L2 + V)), 0.), e) * a2 * .9 + uLuzNave * pow(max(dot(n, normalize(ln + V)), 0.), e) * a3 * .7;
    float pulso = .55 + .45 * sin(w * .12 - uTime * 2.2 * uCalma + lz.b * 4.); vec3 c = (al * dif * ao * .95 + esp * (1. - bruto) * ao * 1.3) * uEsc;
    c += pal(floor(vU.x * 3. + floor(w * .016 * (.2 + uK.w))) + step(.6, lz.b)) * lz.r * lz.r * (.3 + 1.0 * pulso) * uK.y * (.35 + .65 * uEsc); c += uAviso * uPal[1] * lz.r * .8;
    if (uDob > .001) { // dobra: a parede vira riscos de luz, azuis \xE0 frente, e ondas do espa\xE7o passam pela nave
      float fx = floor(vU.x * 220.), h = fract(sin(fx * 12.9898) * 43758.5), h2 = fract(sin(fx * 78.233) * 9631.7), rr = pow(h, 5.) * (.4 + .6 * step(.35, fract(w * (.004 + .006 * h2) + h * 7.))), on = pow(.5 + .5 * sin(w * .045 - uTime * 5. * uCalma), 14.);
      vec3 az = mix(vec3(.25, .85, 1.), vec3(.55, .45, 1.), h2); c = mix(c, c * .22 + az * (rr * 2.4 + on * .55) + vec3(.9, .97, 1.) * pow(h, 40.) * 2.5, uDob); }
    float f = exp(-pow(vD * uFog, 2.)); gl_FragColor = sai(mix(mix(uFundo, uNevoa, .5 + .5 * f), c, f), 1.);
  }`,Xw=`${Ca} attribute vec3 aCor; attribute vec2 aFx; varying vec3 vC; varying float vD; varying vec2 vF; void main() { vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.); vD = -mv.z; vC = aCor; vF = aFx; gl_Position = projectionMatrix * dobra(mv); }`,Kw=`precision highp float; ${Rt} uniform float uFog; varying vec3 vC; varying float vD; varying vec2 vF; void main() { gl_FragColor = sai(vC * vF.x * exp(-pow(vD * uFog, 2.)) * smoothstep(1., 5., vD), 1.); }`;function h0(e,t,a,i){let r=[],s=(c,h,u)=>[Math.sin(h*a)*c,-Math.cos(h*a)*c,u],n=i/2,o=(c,h,u,d)=>r.push(...c,...h,...u,...c,...u,...d);o(s(e,-1,n),s(t,-1,n),s(t,1,n),s(e,1,n)),o(s(e,-1,-n),s(e,-1,n),s(e,1,n),s(e,1,-n));let l=new K.BufferGeometry;return l.setAttribute("position",new K.Float32BufferAttribute(r,3)),l.computeVertexNormals(),l.setIndex([...Array(r.length/3).keys()]),l}function Jw(){let e=[],t=(i,r,s,n)=>{e.push(i-s,r-n,0,i+s,r-n,0,i+s,r+n,0,i-s,r-n,0,i+s,r+n,0,i-s,r+n,0)};for(let i of[-1,1])for(let r of[-1,1])t(i*.8,r,.2,.04),t(i,r*.8,.04,.2);let a=new K.BufferGeometry;return a.setAttribute("position",new K.Float32BufferAttribute(e,3)),a.setIndex([...Array(e.length/3).keys()]),a}var ku=4096,$w=`${Ca} attribute vec3 aV; attribute vec4 aD; attribute vec3 aCor; uniform float uT, uTam, uAlt; varying vec3 vC; varying float vK, vG, vF;
  void main() { float k = (uT - aD.x) / aD.y; vK = k; vC = aCor; vF = aD.w; if (k < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
    float t = uT - aD.x, a = (1. - exp(-1.7 * t)) / 1.7; vec4 mv = dobra(modelViewMatrix * vec4(position + aV * a + vec3(0., 0., t * t * 2.), 1.)); vG = aD.z * 6.283 + t * (3. + 9. * aD.z); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uTam * uAlt * (.35 + aD.z) * (aD.w > .5 ? 1.5 : .8) * (1. - .55 * k) * (.45 + .55 * smoothstep(0., .12, k)) / max(.6, -mv.z), 1., uAlt * .075); }`,Yw=`precision highp float; ${Rt} varying vec3 vC; varying float vK, vG, vF; void main() { vec2 q = gl_PointCoord * 2. - 1.; float a; if (vF > .5) { float c = cos(vG), s = sin(vG); q = mat2(c, -s, s, c) * q; q.x /= .35 + .65 * abs(cos(vG * 1.3)); float d = max(abs(q.x) * .866 + q.y * .5, -q.y); if (d > .5) discard; a = d > .36 ? 1.6 : .4 + .6 * abs(sin(vG)); } else a = exp(-dot(q, q) * 4.5) * 2.; float f = 1. - vK, op = min(1., f * 1.6); gl_FragColor = vF > .5 ? vec4(sai(vC * a, 1.).rgb * op, op * .8) : vec4(sai(vC * a * f, 1.).rgb * .9, 0.); }`,Zw=`${Ca} attribute vec3 aS; uniform float uK, uPerda, uTime, uAlt, uCalma, uEsc; varying float vA; void main() { vec3 p = position * uEsc; float a = aS.x * 6.283 + uTime * .5 * uCalma, r = 1.6 + aS.y * 3.; vec3 nuvem = vec3(cos(a) * r, sin(a * 1.0) * r, (aS.z - .5) * 14.); float k = smoothstep(aS.y * .5, aS.y * .5 + .5, uK) * (1. - uPerda * step(aS.z, .86)); p = mix(nuvem, p, k); p += .035 * uCalma * sin(uTime * 2.2 + aS * 40.); vec4 mv = dobra(modelViewMatrix * vec4(p, 1.)); vA = (.35 + .65 * k) * (1. - .75 * uPerda) * (.65 + .35 * sin(uTime * 3. * uCalma + aS.x * 60.)) * smoothstep(0., .15, uK); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uAlt * (.05 + .05 * aS.y) / max(1., -mv.z), 1.5, 26.); }`,Qw=`precision highp float; ${Rt} uniform vec3 uC; varying float vA; void main() { vec2 q = gl_PointCoord * 2. - 1.; float d = exp(-dot(q, q) * 4.); gl_FragColor = sai(mix(uC, vec3(1.), d * .5) * d * vA * 2.2, 1.); }`,Cl=class{constructor(t){this.M=t;let a=this.cena=new K.Scene;this.cam=new K.PerspectiveCamera(62,1,.1,240),this.t=0,this.calmo=!1,this.cabine=!1,this.rolC=0,this.tremor=0,this.fov=62,this.vz=20,this.cache={},this.regioes={},this.enc={},this.aviso=0,this.nav=[],this.pal=[0,1,2,3].map(()=>pa(0));let i=new K.CylinderGeometry(Un,Un,l0,64,56,!0);i.rotateX(Math.PI/2),i.translate(0,0,-l0/2+12),this.pm=new K.ShaderMaterial({vertexShader:jw,fragmentShader:Ww,side:K.BackSide,uniforms:{...t.U,uS:{value:0},uCalma:{value:1},uRelevo:{value:1},uAviso:{value:0},uEsc:{value:1},uPal:{value:this.pal},uK:{value:new K.Vector4(1,1,1,.35)},uNave:{value:new K.Vector3(0,-3.8,.4)},uLuzNave:{value:pa(0)},tCor:{value:null},tRel:{value:null},tLuz:{value:null}}}),this.parede=new K.Mesh(i,this.pm),this.parede.frustumCulled=!1,a.add(this.parede),this.luz=new K.Mesh(new K.PlaneGeometry(1,1),new K.ShaderMaterial({transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,uniforms:{...t.U,uF:{value:0},uC:{value:this.pal[0]}},vertexShader:`${Ca} varying vec2 q; void main() { q = uv * 2. - 1.; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(position, 1.)); }`,fragmentShader:`precision highp float; ${Rt} varying vec2 q; uniform vec3 uC; uniform float uF; void main() { float r = length(q); vec3 c = mix(uC, vec3(1.), .25 + .6 * uF); gl_FragColor = sai(c * (exp(-r * r * 7.) * (.30 + 1.4 * uF) + exp(-r * r * 60.) * (.7 + 4. * uF)) * smoothstep(1., .7, r), 1.); }`})),this.luz.scale.set(40,40,1),this.luz.frustumCulled=!1,a.add(this.luz);let r=()=>new K.ShaderMaterial({vertexShader:Xw,fragmentShader:Kw,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,side:K.DoubleSide,uniforms:{...t.U}}),s=new K.OctahedronGeometry(1,0);s.setIndex([...Array(s.attributes.position.count).keys()]),this.b={vao:new Xt(a,h0(.93,1.03,3.8*Math.PI/180,.05),r(),160),tiros:new Xt(a,s,r(),160),mira:new Xt(a,Jw(),r(),40),aro:new Xt(a,h0(.86,1.02,3.6*Math.PI/180,.02),r(),260)};let n=new K.BufferGeometry,o=(u,d)=>{let p=new K.BufferAttribute(new Float32Array(ku*u),u);return p.setUsage(K.DynamicDrawUsage),n.setAttribute(d,p),p};this.pt={p:o(3,"position"),v:o(3,"aV"),d:o(4,"aD"),c:o(3,"aCor"),i:0,ate:0},this.pt.d.array.fill(-99),this.ptc=new K.Points(n,new K.ShaderMaterial({vertexShader:$w,fragmentShader:Yw,transparent:!0,depthWrite:!1,blending:K.CustomBlending,blendSrc:K.OneFactor,blendDst:K.OneMinusSrcAlphaFactor,uniforms:{...t.U,uT:{value:0},uTam:{value:1},uAlt:{value:400}}})),this.ptc.frustumCulled=!1,a.add(this.ptc);let l=new K.BufferGeometry,c=new Float32Array(400*8);for(let u=0;u<400;u++){let d=Math.random()*6.283,p=Math.random(),m=.5+Math.random()*.45,v=Math.random()*4|0;c.set([d,p,m,v,d,p,m,v+.5],u*8)}l.setAttribute("position",new K.BufferAttribute(new Float32Array(400*6),3)),l.setAttribute("aR",new K.BufferAttribute(c,4)),this.risco=new K.LineSegments(l,new K.ShaderMaterial({transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,uniforms:{...t.U,uPal:{value:this.pal},uAnda:{value:0},uComp:{value:1}},vertexShader:`${Ca} attribute vec4 aR; uniform float uAnda, uComp; uniform vec3 uPal[4]; varying vec3 vC; void main() { float k = floor(aR.w), fim = fract(aR.w) * 2., z = mod(aR.y * 130. + uAnda, 130.) - 124. - fim * uComp; vC = (k < 1. ? uPal[0] : k < 2. ? uPal[1] : k < 3. ? uPal[2] : uPal[3]) * (1. - fim) * smoothstep(-124., -70., z) * .5; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(sin(aR.x) * aR.z * ${Ma}., -cos(aR.x) * aR.z * ${Ma}., z, 1.)); }`,fragmentShader:`precision highp float; ${Rt} varying vec3 vC; void main() { gl_FragColor = sai(vC, 1.); }`})),this.risco.frustumCulled=!1,a.add(this.risco),this.anda=0;let h=new K.CylinderGeometry(1,1,1,8,40,!0);h.rotateX(Math.PI/2),h.translate(0,0,-.5),this.feixe=new K.Mesh(h,new K.ShaderMaterial({transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,uniforms:{...t.U,uC:{value:pa(0)}},vertexShader:`${Ca} varying float vZ, vF; void main() { vZ = -position.z; vec4 mv = modelViewMatrix * vec4(position, 1.); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * dobra(mv); }`,fragmentShader:`precision highp float; ${Rt} uniform vec3 uC; uniform float uTime; varying float vZ, vF; void main() { float p = .75 + .25 * sin(vZ * 70. - uTime * 42.); gl_FragColor = sai(mix(uC, vec3(1.), pow(vF, 3.) * .8) * p * (.4 + 1.8 * vF), 1.); }`})),this.feixe.frustumCulled=!1,this.feixe.visible=!1,a.add(this.feixe),this.tiro=We("#ff4fd8"),this.porta=new K.Group,a.add(this.porta),this.gEnc=new K.Group,a.add(this.gEnc),this.criarRastro(),this.cab=new Rl(t)}async comum(){if(this.pronto)return;let t=this.M,[a,i,r]=await Promise.all([t.modelo("alvos"),t.modelo("itens"),fetch("modelos/memorias.bin").then(p=>p.arrayBuffer())]),s=this.cena,n=(p,m,v,g)=>xa(t,{m0:p,m1:m,m2:v,m3:g});this.a={};let o={asteroide:["#8a7260","#54463c","#a08a70","#ffb060"],drone:["#4a4650","#2a2830","#8c6a7c","#ff5aa8"],mina:["#4a3436","#2a1c1e","#8a5a54","#ff4a3a"],capsula:["#c6d2cc","#4a6a62","#9ab0a0","#5dffb5"],sentinela:["#4c4670","#262240","#8a80c0","#9a7bff"]};for(let p in o)this.a[p]=new Xt(s,a[p],n(...o[p]),40);this.it={};let l={ion:["#3a5a20","#2a4018","#9ae05a","#8dff2e"],escama:["#1e4a66","#14304a","#7ac0e6","#38c6ff"],prisma:["#6a2a5c","#401a3a","#e6a0d6","#ff5fd2"],nova:["#8a7a44","#5a4c22","#f0dc9a","#fff1b8"],centelha:["#6a4a1c","#4a3010","#f0c070","#ffb01f"],gota:["#5a6a7a","#3a4654","#b0c4d6","#dfeaff"]};this.portal=new K.Mesh(new K.PlaneGeometry(1,1),new K.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{...t.U,tP:{value:await t.textura("ui-dobra",!1)}},vertexShader:`${Ca} varying vec2 q; void main() { q = vec2(uv.x, 1. - uv.y); gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(position, 1.)); }`,fragmentShader:"precision highp float; uniform sampler2D tP; varying vec2 q; void main() { vec4 c = texture2D(tP, q); if (c.a < .02) discard; gl_FragColor = vec4(pow(c.rgb, vec3(1.7)) * 1.5, c.a); }"})),this.portal.visible=!1,this.portal.frustumCulled=!1,this.portal.renderOrder=4,s.add(this.portal);for(let p in l)this.it[p]=new Xt(s,i[p],n(...l[p]),p==="centelha"?90:60);let c=new Int8Array(r),h=1600;this.memG=Ri.map((p,m)=>{let v=new Float32Array(h*3),g=0;for(let f=0;f<h*3;f++)v[f]=c[m*h*3+f]/127;return v});let u=this.mg=new K.BufferGeometry,d=new Float32Array(h*3);for(let p=0;p<d.length;p++)d[p]=Math.random();u.setAttribute("position",new K.BufferAttribute(new Float32Array(this.memG[0]),3)),u.setAttribute("aS",new K.BufferAttribute(d,3)),this.mem=new K.Points(u,new K.ShaderMaterial({vertexShader:Zw,fragmentShader:Qw,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,uniforms:{...t.U,uK:{value:0},uPerda:{value:0},uAlt:{value:400},uCalma:{value:1},uEsc:{value:2.9},uC:{value:We("#ffb347")}}})),this.mem.frustumCulled=!1,this.mem.visible=!1,s.add(this.mem),this.pronto=!0}async regiao(t,a=t){let i=await this.M.regiao(t,a);if(!this.regioes[t]){let s=qw[t],n=xa(this.M,{m0:s[0],m1:s[1],m2:s[2],m3:s[3]}),o={lamina:200,blocoA:130,blocoB:130,viga:60,nervura:72,adorno:90};this.regioes[t]={};for(let l in o)this.regioes[t][l]=new Xt(this.cena,i.m[l],n,o[l])}for(let s in this.regioes)for(let n in this.regioes[s])this.regioes[s][n].zera(),this.regioes[s][n].fecha();this.reg=t,this.p=this.regioes[t];let r=this.pm.uniforms;r.tCor.value=i.c,r.tRel.value=i.r,r.tLuz.value=i.l,this.paleta(1)}async encontro(t){if(!t||this.enc[t])return;let a=this.M,i=t==="eco"?"farol":t,r=await a.modelo("encontro-"+i),s=this.cena,n=new K.Group,o=h=>xa(a,h),l={g:n};n.visible=!1,this.gEnc.add(n);let c=(h,u)=>{let d=new K.Mesh(r[h],u);return n.add(d),d};if(t==="tranca"){let h=o({m0:"#7a8aa2",m1:"#2c3850",m2:"#b08c50",luz:"#8fd3ff"});l.mat=h,l.aneis=["anel1","anel2","anel3","nucleo"].map(u=>c(u,h)),l.selo=new Xt(s,r.selo,o({m0:"#8a8f9c",m1:"#33384a",m2:"#c79a56"}),4)}if(t==="rainha"&&(l.mat=o({m0:"#c08a34",m1:"#3a2410",m2:"#e0be7a",m3:"#ffca5a",luz:"#ffb02e"}),l.corpo=c("corpo",l.mat),l.asas=[1,-1,1,-1].map((h,u)=>{let d=c("asa",o({m0:"#e6c98a",m1:"#a06a24",m2:"#ffe0a0",m3:"#ffe8b0",luz:"#ffc85a",transp:!0,alfa:.62}));return d.scale.set(h,1,1),d})),t==="corrente"&&(l.cabeca=new Xt(s,r.cabeca,o({m0:"#5a4a90",m1:"#241a44",m2:"#a89ae6",m3:"#ff5ab0"}),2),l.gomo=new Xt(s,r.gomo,l.cabeca.i.material,26)),t==="polipo"){let h=o({m0:"#e07a6a",m1:"#7a2f48",m2:"#f0c0a0",m3:"#ffb0a0"});l.garganta=new Xt(s,r.garganta,h,2),l.petala=new Xt(s,r.petala,h,20)}t==="eco"&&(l.farol=c("farol",o({m0:"#d8d0c0",m1:"#8a3226",m2:"#7a6a54",m3:"#fff0c0",luz:"#ffcf7a"})),l.portais=[0,1].map(h=>c("portal",o({m0:h?"#4f8fff":"#ffa030",m1:h?"#22408a":"#8a4c10",m2:h?"#a8ccff":"#ffd890",luz:h?"#8fb8ff":"#ffb347"})))),this.enc[t]=l}async vestir(t,a,i,r,s){let n=t+JSON.stringify(a);if(this.vest!==n){this.vest=n;let o=await Br(this.M,t,a);if(this.vest!==n){o.solta();return}this.nave&&(this.porta.remove(this.nave.grupo),this.nave.solta()),this.nave=o,o.grupo.rotation.y=Math.PI,this.porta.add(o.grupo)}if(this.nave&&this.nave.pintar(i,r),We(r.c[0],this.ru.uC1.value),We(r.c[1],this.ru.uC2.value),this.ru.uEst.value=r.estilo,We(i.ac===11?i.c[0]:i.c[4],this.pm.uniforms.uLuzNave.value),i.ac===11){let o=this.pm.uniforms.uLuzNave.value,l=Math.max(o.r,o.g,o.b,.02);o.multiplyScalar(1.7/l),o.g+=.5}this.lnB=this.pm.uniforms.uLuzNave.value.clone(),this.lnN=null,We(s,this.tiro),await this.cab.vestir(t,i)}async fantasma(t,a){let i=t+JSON.stringify(a);if(this.fk===i)return;this.fk=i,this.fan&&(this.cena.remove(this.fan.g),this.fan.n.solta());let r=await Br(this.M,t,a,{fantasma:!0}),s=new K.Group;r.grupo.rotation.y=Math.PI,s.add(r.grupo),s.visible=!1,We("#7f9cff",r.mat.uniforms.uLz.value),this.cena.add(s),this.fan={n:r,g:s}}criarRastro(){let a=new K.BufferGeometry,i=this.rp=new K.BufferAttribute(new Float32Array(312),3),r=new Float32Array(208),s=[];for(let n=0;n<26;n++){for(let o=0;o<4;o++)r.set([o%2,n/25],(n*4+o)*2);if(n)for(let o of[0,2]){let l=(n-1)*4+o,c=n*4+o;s.push(l,l+1,c+1,l,c+1,c)}}a.setAttribute("position",i),a.setAttribute("uv",new K.BufferAttribute(r,2)),a.setIndex(s),this.ru={...this.M.U,uC1:{value:pa(0)},uC2:{value:pa(0)},uEst:{value:0},uF:{value:1}},this.rastro=new K.Mesh(a,new K.ShaderMaterial({transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,uniforms:this.ru,vertexShader:`${Ca} varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(position, 1.)); }`,fragmentShader:`precision highp float; ${Rt} varying vec2 q; uniform vec3 uC1, uC2; uniform float uEst, uTime, uF; void main() { float x = abs(q.x * 2. - 1.), y = q.y, a = (1. - x * x) * (1. - y) * (1. - y); if (uEst > 2.5) a *= step(.55, fract(sin(dot(floor(vec2(q.x * 7., y * 26. - uTime * 14.)), vec2(12.9, 78.2))) * 43758.5)) * 2.; else if (uEst > 1.5) a *= smoothstep(.35, .0, abs(x - .7)) * 1.8; else if (uEst > .5) a *= .5 + .5 * sin(y * 26. - uTime * 20.); gl_FragColor = sai(mix(uC1, uC2, y) * a * .9 * uF, 1.); }`})),this.rastro.frustumCulled=!1,this.cena.add(this.rastro),this.hist=[]}cor(t){let a=R[t]+R.matiz+"|"+R.satura,i=this.cache[t];if(i&&i.k===a)return i.c;i=this.cache[t]={k:a,c:i&&i.c||pa(0)};let r={h:0,s:0,l:0},s=this._q||=pa(0);return s.set(R[t]),s.getHSL(r),s.setHSL((r.h+R.matiz/360+1)%1,Math.min(1,r.s*R.satura),r.l),We("#"+s.getHexString(),i.c),i.c}luzNave(t){this.lnN===!!t||!this.lnB||(this.lnN=!!t,this.escuro=t?.3:1,this.pm.uniforms.uLuzNave.value.copy(this.lnB).multiplyScalar(t?R.noFarol:1))}paleta(t){let a=this.reg,i=this.M.U,r=this.escuro||1;for(let n=0;n<4;n++)this.pal[n].lerp(this.cor(`cor_${a}_${n+1}`),t);let s=this._f||=pa(0);i.uFundo.value.lerp(s.copy(this.cor(`fundo_${a}_1`)).multiplyScalar(r),t),i.uNevoa.value.lerp(s.copy(this.cor(`fundo_${a}_2`)).multiplyScalar(r),t),this.M.ambA&&this.M.ambA.value.copy(this.pal[0]).lerp(this._w||=pa(16777215),.35),this.M.ambB&&this.M.ambB.value.copy(this.pal[1])}corDe(t){let a={asteroide:"corAsteroide",drone:"corDrone",mina:"corMina",capsula:"corCapsula",sentinela:"corSentinela"}[t];return a?this.cor(a):this.pal[1]}soltar(t,a,i,r=R.ptcCaco){if(t=Math.min(ku,Math.round(t*(this.calmo?.4:1)*this.M.q.ptc)),!t)return;let s=this.pt;for(let n=0;n<t;n++){let o=s.i,l=i(n),c=a*R.ptcVida*(.5+Math.random()*.7);s.i=(o+1)%ku,s.p.array.set([l[0],l[1],l[2]],o*3),s.v.array.set([l[3]*R.ptcVel,l[4]*R.ptcVel,l[5]*R.ptcVel],o*3),s.d.array.set([this.t+(l[7]||0),c,Math.random(),Math.random()<r?1:0],o*4),s.c.array.set([l[6].r,l[6].g,l[6].b],o*3)}for(let n of["p","v","d","c"])s[n].needsUpdate=!0;s.ate=Math.max(s.ate,this.t+a*R.ptcVida*1.2+.5)}quebrarEscudo(t,a=R.ptcQuebra){let i=this.cor("corEscudo"),r=R.ptcArco?[i,i,i,...this.pal]:[i],s=(this.nave?this.nave.raio:[3,1.4,3.6]).map(c=>c*.27*R.escalaNave),n=this.porta.rotation.z,o=Math.sin(n),l=Math.cos(n);this.soltar(a,1.9,()=>{let c=Math.random()*2-1,h=Math.random()*6.283,u=Math.sqrt(1-c*c),d=u*Math.cos(h),p=u*Math.sin(h),m=1.8+Math.pow(Math.random(),2)*9,v=d*s[0],g=p*s[1],f=l*v-o*g,_=o*v+l*g;return[t.x+f,t.y+_,c*s[2],f*m/s[0],_*m/s[1],c*m*.55-1.5,r[Math.random()*r.length|0],(1-c)*.05]})}estilhacar(t,a,i,r,s,n=5,o=.9){let l=Math.sin(t)*a,c=-Math.cos(t)*a;this.soltar(s,o,()=>{let h=Math.random()*2-1,u=Math.random()*6.283,d=Math.sqrt(1-h*h),p=n*(.25+Math.random());return[l+d*Math.cos(u)*.4,c+d*Math.sin(u)*.4,i+h*.4,d*Math.cos(u)*p,d*Math.sin(u)*p,h*p+this.vz*.35,Math.random()<.25?this.pal[Math.random()*4|0]:r]})}sacudir(t=1){this.golpe=1,this.tremor=this.calmo?0:t}peca(t){if(t.pecas)return t.pecas;let a=[],i=t.sem*233280|0,r=()=>(i=(i*9301+49297)%233280,i/233280);for(let s of t.arcos)if(t.forma==="portao"&&!s.per){let n=Math.max(1,Math.ceil(2*s.h/c0-.05)),o=2*s.h/n/c0;for(let l=0;l<n;l++)a.push(["lamina",s,s.c-s.h+(l+.5)*2*s.h/n,0,l%2*.12,o,1,1,0])}else if(t.forma==="raizes"&&!s.per)a.push(["viga",s,s.c,Un-.1,0,1.45,1,1.45,0]);else{let n=Math.max(1,Math.round(2*s.h*4.4/1.5)),o=Math.max(0,s.h-.16);for(let l=0;l<n;l++){let c=n===1?0:-1+2*l/(n-1),h=.95+r()*.25;a.push([r()<.5||t.forma==="coral"?"blocoB":"blocoA",s,s.c+c*o,Un-.12,(r()-.5)*.9,h*.92,h*(n>2&&Math.abs(c)>.8?.86:1.05),h*.92,r()*6.28])}}return t.pecas=a}obstaculos(t,a,i,r){let s=this.p,n=0;for(let h=Math.max(0,t.io-1);h<t.obs.length;h++){let u=t.obs[h],d=t.s-u.d;if(d>7)continue;if(-d>r)break;u.golpe>0&&(u.golpe=Math.max(0,u.golpe-a*6));let p=Ni(u,t.t),m=this.pal[1],v=this.pal[2];for(let g of this.peca(u)){let f=g[1],_=1,y=1;if(f.per){let x=Zs(f,t.t),A=Bp(f,t.t),T=x?1:.24+.2*A*A;f.y=f.y===void 0?T:f.y+(T-f.y)*Math.min(1,a*13),_=f.y,y=x?2.2:.3+1.6*A*A}s[g[0]].por(f.per||h%2?m:v,p+g[2],g[3],d+g[4],g[5],g[6]*_,g[7],0,y,u.bateu?.6:(u.golpe||0)*.5,g[8])}if(i.guia&&d<0&&n++<3){let g=Math.max(2,Math.round(2*u.livre/.1326));for(let f=0;f<g;f++)this.b.vao.por(this.cor("corGuia"),p-u.livre+(f+.5)*2*u.livre/g,0,d+.4,Ma,Ma,5,0,.5)}}let o=this.M.q,l=Math.floor((t.s-8)/28);for(let h=l;h<l+Math.ceil(r/28)+1;h++){let u=t.s-h*28;if(!(u>9||-u>r))for(let d=0;d<12;d++)s.nervura.por(this.pal[(h%4+4)%4],d*Math.PI/6+h%2*.26,0,u,1.01,1.01,1.2,0,1)}let c=Math.floor((t.s-8)/5);for(let h=c;h<c+r/5;h++){let u=Math.abs(Math.sin(h*127.1)*43758.5)%1,d=Math.abs(Math.sin(h*311.7)*23421.3)%1;if(d>o.enfeite)continue;let p=t.s-h*5;p>9||s.adorno.por(this.pal[(h%4+4)%4],u*6.283,Un-.03,p,.6+d*.3,.55+u*.2,.6+d*.3,0,0,0,d*6)}}desenharEnc(t,a){for(let c in this.enc){this.enc[c].g.visible=!1;for(let h in this.enc[c])this.enc[c][h]instanceof Xt&&this.enc[c][h].zera()}let i=t.enc,r=i&&this.enc[i.id];if(!r)return;let s=this.calmo?.35:1,n=this.t,o=i.venceu!==void 0?t.t-i.venceu:0,l=Ma*Mt.voo;if(r.g.visible=!0,r.g.position.set(0,0,-i.dist-o*0),i.id==="tranca"){let c=Math.min(1,o/1.6);if(r.g.position.z=-i.dist+o*t.v,r.g.position.z>14){r.g.visible=!1;return}if(r.aneis.forEach((h,u)=>{h.rotation.z+=a*s*[.12,-.2,.32,-.5][u]*(1+i.k*.6),h.scale.setScalar(1+c*[0,.27,.95,3][u]),h.position.z=c*u*-.4}),r.mat.uniforms.uLz.value.copy(this.pal[o?1:0]),i.alvo)for(let h=i.k;h<3;h++){let u=h===i.k,d=u?i.alvo.th:i.alvo.th+(h-i.k)*2*Math.PI/3,p=u?2.1+.18*Math.sin(n*6*s):1.4;r.selo.por(u?this.cor("corGota"):this.pal[2],d,l,r.g.position.z+1.2,p,p,p,n*(u?1.2:.2)*s,u?2:.15,u?i.alvo.golpe*.7:0),u&&this.b.mira.por(this.cor("corGota"),d,l,r.g.position.z+2,2.1,2.1,1,this.rolC-d,1.6)}}else if(i.id==="rainha"){let c=Wt(t.ruido+i.aviso*.6),h=-15-o*30;if(r.g.position.set(Math.sin(n*.5*s)*1.1*(1-c),.5+Math.cos(n*.7*s)*.5,h),o>3.4){r.g.visible=!1;return}r.g.rotation.set(.1+c*.25,Math.sin(n*.4*s)*.25,0),r.g.scale.setScalar(1.15),r.mat.uniforms.uLz.value.copy(this._rn||=pa(0)).lerp(this.cor("corMina"),1).lerp(this.pal[0],1-c),r.asas.forEach((p,m)=>{let v=m%2?-1:1,g=Math.sin(n*(this.calmo?6:16+c*14)+(m>1?1:0))*.45;p.rotation.set(0,v*(m>1?.55:.1),v*(.25+g*(m>1?.7:1))),p.position.set(0,.45,m>1?-.6:.3)});let u=40,d=Math.floor(Wt(i.k)*u);for(let p=0;p<u;p++)this.b.aro.por(p<d?this.pal[2]:this.pal[1],p/u*6.283+Math.PI,0,h+2,3.9,3.9,1,0,p<d?1.3:.12)}else if(i.id==="corrente"){let h=-20-o*26,u=i.aviso||0;if(o>4)return;for(let d=0;d<=20;d++){let p=n*.55*s-d*.34,m=2.75+.35*Math.sin(d*.9+n*1.3*s),v=u>0?eE(u*24-(20-d)):.25+.2*Math.sin(n*3*s-d*.6),g=u>0?this.cor("corNova"):this.pal[d%2?0:2],f=d?.85*(1-d/20*.55):.8;(d?r.gomo:r.cabeca).por(g,p,m,h-d*.75,f,f,f,Math.PI*.5,v*(u>0?3:1),0,d?.7:.5)}if(u>0)for(let d=0;d<40;d++)this.b.aro.por(this.cor("corEscudo"),d/40*6.283,0,-8-(1-u)*30,Ma,Ma,1,0,.2+u*.8)}else if(i.id==="polipo"){let c=i.porta;if(c){let h=t.s-c.d,u=Mc(c,t.t),d=u,p=i.certo,m=p?this.cor("corGuia"):this.pal[1];r.garganta.por(m,0,0,h,1.03,1.03,1.2,0,.6+d);for(let v=0;v<9;v++)r.petala.por(m,v*2*Math.PI/9,d*3.5,h+.3-d*.6,1.25,1+.06*Math.sin(n*2+v),1.2,Math.PI,.5+d*1.4);for(let v=0;v<40;v++)this.b.aro.por(m,v/40*6.283,0,h+1.6,Ma*1.02,Ma*1.02,1,0,p?1.1:v%4<2?.9:0)}}else if(i.id==="eco"){r.g.position.set(0,0,0);let c=i.fase==="escolha",h=r.farol,u=c?i.d-t.s:0,d=u>9?9+(u-9)*.05:u,p=Wt(i.k);if(h.scale.setScalar(.5),h.rotation.set(-Math.PI/2,0,0),h.position.set(0,-1.6,c?-d-1.5:-58+p*16),h.material.uniforms.uLz.value.copy(this.cor("corGota")).multiplyScalar(c||i.fase==="fim"?1.4:.05+.5*p),h.visible=i.fase!=="fim"||t.final==="acender",r.portais.forEach((m,v)=>{m.visible=c;let g=v?1:-1;m.position.set(g*2.75,0,-d),m.scale.setScalar(.5),m.rotation.z=n*.4*s*g,c&&m.material.uniforms.uLz.value.copy(v?this.cor("corEscudo"):this.cor("corGota")).multiplyScalar(Math.sin(t.th)>0==!!v?5:2)}),c&&(h.position.x=-2.75,h.scale.setScalar(.36),h.position.y=-1.1),this.fan){this.fan.g.visible=i.fase==="luta";let m=this.fan.g;m.position.set(Math.sin(i.th)*l,-Math.cos(i.th)*l,-2.2),m.rotation.set(0,0,i.th),m.scale.setScalar(.27*R.escalaNave),We(i.perto?"#ffb347":"#7f9cff",this.fan.n.mat.uniforms.uLz.value),this.fan.eco=!0}}}quadro(t,a,i={}){this.t+=a;let r=this.M,s=r.U,n=t.trechos[t.trecho],o=this.calmo,l=r.q,c=Ma*Mt.voo;if(this.vz=t.v,!this.p)return;s.uTime.value=this.t,this.paleta(Math.min(1,a*1.6));let h=this.pm.uniforms,u=t.noite?t.mem?.5:1:0;h.uK.value.set(R.parede,R.filetes*(1+u*(R.noLinhas-1)),R.aneis*(1-.45*u),R.correCor),h.uS.value=t.s%(u0*28*8*5),h.uCalma.value=o?.3:1,h.uRelevo.value=l.relevo*(this.reg==="horizonte"?.75:1),h.uEsc.value=(1-.62*(this.mk||0))*(this.reg==="horizonte"?.6:.88)*(t.toque==="escuro"&&!t.mem?R.tqEscuro:1)*(1-u*(1-R.noLuz)),this.luzNave(t.noite),h.uAviso.value+=(((t.queda||0)+(t.enc&&t.enc.id==="corrente"&&t.enc.aviso||0))*(o?.4:1)-h.uAviso.value)*Math.min(1,a*5);let d=l.longe,p=(t.mem?.02:.0125*R.nevoa)*(140/d)**.6;s.uFog.value+=(p-s.uFog.value)*Math.min(1,a*1.5);let m=t.total-t.s,v=this.dob=t.dobra?t.dobra.f:Math.max(0,(this.dob||0)-a*1.2);s.uDob.value=v*(o?.45:1),this.luz.material.uniforms.uF.value=Math.max(v*.55,1-m/160),this.luz.position.z=-Math.max(20,Math.min(132,m+6)),this.luz.visible=!(t.enc&&t.enc.fase==="luta"&&t.enc.id==="tranca");for(let N in this.b)this.b[N].zera();for(let N in this.p)this.p[N].zera();for(let N in this.a)this.a[N].zera();for(let N in this.it)this.it[N].zera();this.fan&&(this.fan.g.visible=!1),this.obstaculos(t,a,i,d);for(let N=Math.max(0,t.ig-1);N<t.gotas.length;N++){let I=t.gotas[N],G=t.s-I.d;if(G>(this.cabine?-5:2)||!I.on)continue;if(-G>d)break;let Z=I.fx&&!(t.faixas[I.fx]||{}).ok,q=Z?1.5:1.05;this.it.centelha.por(this.cor(Z?"corFaixa":"corGota"),I.th,c,G,q,q,q,0,Z?1.6:1.1,0,this.t*(o?.5:2.5)+I.d)}for(let N=Math.max(0,t.ia-1);N<t.alvos.length;N++){let I=t.alvos[N],G=t.s-I.d;if(G>5||!I.vivo)continue;if(-G>d)break;I.golpe>0&&(I.golpe=Math.max(0,I.golpe-a*6));let Z=I.h*c*(I.tipo==="asteroide"||I.tipo==="mina"?1.15:.95)*(1+(I.tipo==="mina"?.08*Math.sin(this.t*7):0)),q=Pi(I,t.t),ae=this.t*(o?.3:I.tipo==="drone"?0:.9)+I.sem*6;if(this.a[I.tipo].por(this.corDe(I.tipo),q,c,G,Z,Z,Z,I.tipo==="drone"||I.tipo==="sentinela"?Math.sin(this.t*2+I.sem*9)*.3:ae,1.1,I.golpe,I.tipo==="asteroide"?ae*.7:0),this.cabine&&G<-3){let $=1.5+1.2*Math.max(0,(-G-60)/60);this.b.mira.por(this.corDe(I.tipo),q,c,G,Math.max(Z,.7)*$,Math.max(Z,.7)*$,1,this.rolC-q,1)}}this.portal.visible=!1;for(let N=Math.max(0,t.ii-1);N<t.itens.length;N++){let I=t.itens[N],G=t.s-I.d;if(G>(this.cabine?-5:2)||!I.on)continue;if(-G>d)break;if(I.tipo==="dobra"){let q=this.portal,ae=2.9*R.itemTam*(1+(o?0:.05*Math.sin(this.t*4)));q.visible=!0,q.position.set(Math.sin(I.th)*c,-Math.cos(I.th)*c,G),q.scale.set(ae,ae,1),q.rotation.z=o?0:-this.t*.7;continue}let Z=.55*R.itemTam*(1+(o?0:.08*Math.sin(this.t*5+I.d)));this.it[I.tipo].por(this.cor({ion:"corIon",escama:"corEscama",prisma:"corPrisma",nova:"corNova",dobra:"corDobra"}[I.tipo]),I.th,c,G,Z,Z,Z,this.rolC-I.th,1.3,0,o?.3:Math.sin(this.t*2+I.d)*.7)}for(let N of t.tiros){let I=t.s-N.d,G=N.tipo==="teleguiado",Z=N.tipo==="rajada"?1.4:1;this.b.tiros.por(this.tiro,N.th,c,I,G?.2:.1*Z,G?.2:.1*Z,G?.6:1.9*Z,G?this.t*9:0,2.6),G&&!o&&Math.random()<.7&&this.soltar(1,.5,()=>[Math.sin(N.th)*c,-Math.cos(N.th)*c,I,0,0,6,this.tiro],0)}if(v>.02)for(let N=0;N<4;N++){let I=6-((N*26-this.t*(o?8:60))%104+104)%104,G=Wt((I+98)/60)*v;for(let Z=0;Z<40;Z++)this.b.aro.por(this.cor(N%2?"corDobra":"corPrisma"),Z/40*6.283+N,0,I,Ma*.98,Ma*.98,3,0,G*(Z%5?.9:0))}this.desenharEnc(t,a);for(let N of[this.b,this.p,this.a,this.it])for(let I in N)N[I].fecha();for(let N in this.enc)for(let I in this.enc[N])this.enc[N][I]instanceof Xt&&this.enc[N][I].fecha();let g=this.feixe;if(g.visible=!!t.feixe,t.feixe){let N=R.feiLarg*.1*(1+(o?0:.18*Math.sin(this.t*50)));g.position.set(t.x,t.y,-.9),g.scale.set(N,N,Math.max(1,t.feixe.d-t.s-.9)),g.material.uniforms.uC.value.copy(this.tiro),t.feixe.bate&&a&&this.estilhacar(t.th,t.r,t.s-t.feixe.d+.5,this.tiro,3,6,.4)}this.anda+=t.v*a*1.25;let f=this.risco.material.uniforms;f.uAnda.value=this.anda%130,f.uComp.value=.5+t.v*.11+v*18,this.risco.geometry.setDrawRange(0,2*Math.round(Math.min(400,R.riscos*(1+2*v))*(o?.15:1))),this.risco.visible=R.riscos>0;let _=r.cv.height*.6/Math.tan(this.fov*Math.PI/360),y=this.ptc.material.uniforms;y.uT.value=this.t,y.uTam.value=R.ptcTam*.17,y.uAlt.value=_,this.ptc.visible=this.t<this.pt.ate;let x=t.mem;if(this.mem){this.mem.visible=!!x||this.mk>.02,x&&this.mid!==x.id&&(this.mid=x.id,this.mg.attributes.position.array.set(this.memG[Ri.indexOf(x.id)]),this.mg.attributes.position.needsUpdate=!0,this.mk=0),this.mk=(this.mk||0)+((x?Wt(x.t/4)*(x.t>x.dur-1.5?.3:1):0)-(this.mk||0))*Math.min(1,a*2);let N=this.mem.material.uniforms;N.uK.value=this.mk,N.uPerda.value+=((x?en(x):0)-N.uPerda.value)*Math.min(1,a*4),N.uAlt.value=_,N.uCalma.value=o?.3:1,this.mem.position.set(-Math.sin(this.rolC)*.45,Math.cos(this.rolC)*.45,-9),this.mem.rotation.set(0,o?0:Math.sin(this.t*.35)*.45,this.rolC),!x&&this.mk<.03&&(this.mk=0,this.mid=null)}let A=this.porta,T=t.invul>0&&!t.calmo&&!o&&Math.sin(t.t*12)>.55;A.scale.setScalar(.27*R.escalaNave),A.position.set(t.x,t.y+(o?0:Math.sin(this.t*1.7)*.05*R.balancoNave),0);let b=Math.max(-.7,Math.min(.7,t.om/t.f.giroMax*.6));if(this.incl=(this.incl||0)+(b-(this.incl||0))*Math.min(1,a*8),A.rotation.set(0,-this.incl*.35,t.th-this.incl),A.visible=!this.cabine&&!T,h.uNave.value.set(t.x*.85,t.y*.85,-2.5),this.golpe=Math.max(0,(this.golpe||0)-a*1.8),this.nave){let N=t.f.escudo?t.escudo/t.f.escudo:0,I=this.nave.em.uniforms;I.uForca.value+=((N?.03+.09*N:0)*(t.voo==="abrigo"?1.7:1)+v*.5-I.uForca.value)*Math.min(1,a*4),I.uGolpe.value=this.golpe,We(v>.05?R.corDobra:R.corEscudo,I.uC.value),this.nave.escudo.visible=v>.05||N>0||this.golpe>0;let G=this.nave.cm.uniforms;G.uForca.value=R.chama*Wt(t.v/34,.15,1.2),G.uCalma.value=o?.2:1,this.golpe>.98&&I.uDe.value.set(Math.random()-.5,.4,-.8).normalize()}this.hS!==t&&(this.hS=t,this.hist.length=0,this.rolC=t.th);let M=this.hist;for(M.unshift([t.s,t.th]);M.length>90;)M.pop();let L=5.2,F=26,k=this.rp.array,H=0;for(let N=0;N<F;N++){let I=t.s-.75-N/(F-1)*L;for(;H<M.length-2&&M[H+1][0]>I;)H++;let G=M[H],Z=M[Math.min(M.length-1,H+1)],q=G[0]-Z[0]>1e-4?Wt((G[0]-I)/(G[0]-Z[0])):0,ae=G[1]+Dt(Z[1]-G[1])*q,$=Math.sin(ae),Q=-Math.cos(ae),xe=t.s-I,we=.1+.05*N/F;k.set([$*c-Q*-we,Q*c+$*-we,xe,$*c-Q*we,Q*c+$*we,xe,$*(c-we),Q*(c-we),xe,$*(c+we),Q*(c+we),xe],N*12)}if(this.rp.needsUpdate=!0,this.rastro.visible=!this.cabine,this.ru.uF.value=Wt(t.v/26,.2,1.3),i.fantasma&&this.fan){let N=i.fantasma;this.fan.g.visible=Math.abs(N.s-t.s)<60,this.fan.g.position.set(Math.sin(N.th)*c,-Math.cos(N.th)*c,t.s-N.s),this.fan.g.rotation.set(0,0,N.th),this.fan.g.scale.setScalar(.27*R.escalaNave)}this.camera(t,a,n),this.cabine&&this.cab.quadro(t,a,this)}camera(t,a,i){let r=this.calmo,s=this.cam,n=this.M.U;this.tremor=Math.max(0,this.tremor-a*2.4);let o=this.tremor*this.tremor*.16*R.tremor,l=Math.sin(this.t*61)*o,c=Math.cos(this.t*53)*o;this.rolC+=(t.th-this.rolC)*Math.min(1,a*R.camSuave);let h=this.cabine?Ma*Mt.voo:Ma*R.camAltura;s.position.set(Math.sin(this.rolC)*h+l,-Math.cos(this.rolC)*h+c,this.cabine?.2:R.camDist),s.rotation.set(0,0,this.rolC),this.cabine||s.rotateX(R.camIncl);let u=(this.M.asp<1?R.fovEmPe:R.fovDeitado)+(r?0:Math.min(28,Math.max(0,t.v/(1+(R.dobVel-1)*(t.dobra?t.dobra.f:0))-20)*R.fovVel)+(this.dob||0)*26);this.fov+=(u-this.fov)*Math.min(1,a*2),s.fov=this.fov,s.aspect=this.M.asp||2,s.updateProjectionMatrix();let d=(r?5e-4:.0017)*R.curvas*(t.mem||t.enc?.35:1);this.am=(this.am??d)+(d-(this.am??d))*Math.min(1,a);let p=Math.sin(t.s*.0085+1.3)*this.am+Math.sin(t.s*.019)*this.am*.4,m=Math.sin(t.s*.0066+4.1)*this.am*.7,v=Math.cos(this.rolC),g=Math.sin(this.rolC);n.uBend.value.set(v*p+g*m,-g*p+v*m)}cenas(){return this.cabine&&this.cab.c?[[this.cena,this.cam],[this.cab.cena,this.cab.cam]]:[[this.cena,this.cam]]}},eE=e=>(e=Wt(e),e*e*(3-2*e));function Nl(e,t,a){let i=new K.Mesh(new K.SphereGeometry(120,48,32),new K.ShaderMaterial({side:K.BackSide,depthWrite:!1,uniforms:{...e.U,t:{value:a},uK:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; ${Rt} uniform sampler2D t; uniform float uK; varying vec2 v; void main() { vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); float l = dot(c, vec3(.3, .5, .2)); c = mix(vec3(l) * vec3(.35, .5, 1.), c, .5) * (.10 + 1.6 * l); gl_FragColor = sai(c * uK, 1.); }`}));return i.frustumCulled=!1,t.add(i),i}var Bu="attribute float aT; attribute vec3 aCor; uniform float uAlt; varying vec3 c; void main() { c = aCor; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.5, aT * uAlt / -mv.z); }",zu=`precision highp float; ${Rt} varying vec3 c; void main() { vec2 q = gl_PointCoord * 2. - 1.; float d = dot(q, q); gl_FragColor = sai(c * (exp(-d * 5.) * 1.2 + exp(-d * 40.) * 2.) * max(0., 1. - d), 1.); }`;async function Gu(e){let t=await e.modelo("lume"),a=new K.Group,i=xa(e,{m0:"#f0e6d0",m1:"#a8865a",m2:"#e8c890",m3:"#0c1226",luz:"#ffb347",foraDoTunel:!0});a.add(new K.Mesh(t.lume,i));let r=[-1,1].map(n=>{let o=new K.Mesh(t.olho,xa(e,{luz:"#7dffcf",foraDoTunel:!0}));return o.position.set(n*.3,.06,1.02),a.add(o),o}),s=new K.Mesh(t.chama,xa(e,{luz:"#ffd98a",foraDoTunel:!0}));return s.position.set(0,1.52,-.16),a.add(s),{g:a,olhos:r,ch:s,mt:i,vive(n,o,l){let c=n%4.3<.13&&!o?.12:1;for(let h of r)h.scale.set(1,c,1);a.position.y=(this.y||0)+(o?0:Math.sin(n*1.4)*.12),s.scale.setScalar(1+(o?0:.12*Math.sin(n*9))+(l||0)*.5)}}}var Ll=class{constructor(t){this.M=t,this.cena=new K.Scene,this.cam=new K.PerspectiveCamera(38,1,.1,260),this.t=0,this.giro=.6,this.vg=0,this.lado=.2}async abrir(){if(this.ok)return;let t=this.M,[a,i,r]=await Promise.all([t.modelo("cais"),t.textura("ceu"),Gu(t)]);if(this.ok)return;Nl(t,this.cena,i);let s=xa(t,{m0:"#5a6478",m1:"#2a3348",m2:"#9a7a48",luz:"#ffb347",foraDoTunel:!0});this.plat=new K.Mesh(a.plataforma,s),this.plat.position.y=-1.25,this.arco=new K.Mesh(a.arco,s),this.arco.position.set(0,-1.25,-4.5),this.cena.add(this.plat,this.arco),this.lume=r,r.g.position.set(3.4,.7,1.2),r.y=.7,r.g.scale.setScalar(.42),this.cena.add(r.g),this.ok=!0}async mostrar(t,a,i,r){let s=t+JSON.stringify(a);if(this.k!==s){this.k=s;let n=await Br(this.M,t,a);if(this.k!==s){n.solta();return}this.nave&&(this.cena.remove(this.nave.grupo),this.nave.solta()),this.nave=n,this.cena.add(n.grupo)}this.nave&&(this.nave.pintar(i,r),this.pint=i)}quadro(t,a){if(!this.ok)return;this.t+=t;let i=this.M.U,r=this.cam;if(i.uTime.value=this.t,i.uBend.value.set(0,0),We("#8fa6d8",this.M.ambA.value),We("#ffb878",this.M.ambB.value),this.giro+=this.vg+(this.pega||a?0:t*.25),this.vg*=.92,this.nave){let s=this.nave;s.grupo.rotation.y=this.giro,s.grupo.position.y=a?.1:.1+Math.sin(this.t*1.1)*.06,s.cm.uniforms.uForca.value=.3,s.em.uniforms.uForca.value=.03}this.plat.rotation.y=this.giro,this.lume.vive(this.t,a),this.lume.g.rotation.y=-.5,r.aspect=this.M.asp||2,r.fov=34*Math.max(1,2.15/r.aspect),r.position.set(0,6.6,14.2),r.lookAt(0,.15,0),r.setViewOffset(1e3,1e3,this.lado*1e3,0,1e3,1e3),r.updateProjectionMatrix()}cenas(){return[[this.cena,this.cam]]}async bolas(t){let a=this.M,i=this.bol||={c:new K.Scene,cam:new K.PerspectiveCamera(4,1,1,400),L:[],url:{}};if(i.url[t.id])return i.url[t.id];let r=await a.textura("casco");if(!i.L.length){let d=new K.SphereGeometry(1.18,40,28),p=d.attributes.position.count,m=new Uint8Array(p*4);for(let v=0;v<p;v++)m[v*4]=255;d.setAttribute("aMat",new K.BufferAttribute(m,4,!0)),Qn.forEach((v,g)=>{let f=xa(a,{defs:{NAVE:1},foraDoTunel:!0});f.uniforms.uCasco.value=r,f.uniforms.uAc.value=v.ac;let _=new K.Mesh(d,f);_.position.set(g%5*2.4-4.8,2.4-(g/5|0)*2.4,0),i.c.add(_),i.L.push(f)})}for(let d of i.L){let p=d.uniforms;We(t.c[0],p.uM0.value),We(t.c[3],p.uM3.value),We(t.c[4],p.uLz.value),p.uPad.value=0}let s=a.asp||2,n=3.6*Math.max(1,5/3/s)/Math.tan(2*Math.PI/180);i.cam.aspect=s,i.cam.position.set(0,0,n),i.cam.updateProjectionMatrix(),a.U.uBend.value.set(0,0),We("#a9c4f0",a.ambA.value),We("#ffc890",a.ambB.value),a.desenhar([[i.c,i.cam]]);let o=document.createElement("canvas"),l=a.cv.height,c=l/7.2/Math.max(1,5/3/s),h=2.36*c;o.width=480,o.height=288;let u=o.getContext("2d");for(let d=0;d<15;d++)u.drawImage(a.cv,a.cv.width/2+(d%5*2.4-4.8)*c-h/2,l/2-(2.4-(d/5|0)*2.4)*c-h/2,h,h,d%5*96,(d/5|0)*96,96,96);return a.desenhar(this.cenas()),i.url[t.id]=o.toDataURL("image/webp",.9)}},zr=e=>[e*1.75,Math.sin(e*.62)*.75,Math.cos(e*.43)*1.6-e*.05];var Pl=class{constructor(t){this.M=t,this.cena=new K.Scene,this.cam=new K.PerspectiveCamera(42,1,.1,300),this.t=0,this.foco=0,this.alvo=0,this.arr=0}async abrir(){if(this.ok)return;let t=this.M,[a,i]=await Promise.all([t.modelo("marcos"),t.textura("ceu")]);if(this.ok)return;this.uCeu=Nl(t,this.cena,i).material.uniforms.uK;let r=[["#7f8fa6","#2d3a52","#b08c50"],["#c08a34","#5a3413","#e0be7a"],["#5a4a90","#241a44","#a89ae6"],["#d8786a","#1f5a5e","#f0c0a0"],["#4a3e3a","#1a1416","#c89a4a"]];this.marcos=Si.map((v,g)=>{let f=new K.Mesh(a["marco"+(g+1)],xa(t,{m0:r[g][0],m1:r[g][1],m2:r[g][2],luz:R[`cor_${v}_2`],foraDoTunel:!0})),_=zr(g*6+2.5);return f.position.set(_[0],2.75,-2.6),f.scale.setScalar(1.35),this.cena.add(f),f});let s=30,n=this.pg=new K.BufferGeometry,o=new Float32Array(s*3);for(let v=0;v<s;v++)o.set(zr(v),v*3);n.setAttribute("position",new K.BufferAttribute(o,3)),n.setAttribute("aCor",this.ac=new K.BufferAttribute(new Float32Array(s*3),3)),n.setAttribute("aT",this.at=new K.BufferAttribute(new Float32Array(s),1)),this.pm=new K.ShaderMaterial({vertexShader:Bu,fragmentShader:zu,uniforms:{...t.U,uAlt:{value:400}},transparent:!0,depthWrite:!1,blending:K.AdditiveBlending});let l=new K.Points(n,this.pm);l.frustumCulled=!1,this.cena.add(l);let c=new K.BufferGeometry,h=233,u=new Float32Array(h*3*2-6),d=new Float32Array(u.length),p=0;for(let v=0;v<h-1;v++)u.set(zr(v/8),p),u.set(zr((v+1)/8),p+3),p+=6;c.setAttribute("position",new K.BufferAttribute(u,3)),c.setAttribute("aCor",this.lc=new K.BufferAttribute(d,3));let m=new K.LineSegments(c,new K.ShaderMaterial({vertexShader:"attribute vec3 aCor; varying vec3 c; void main() { c = aCor; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; ${Rt} varying vec3 c; void main() { gl_FragColor = sai(c, 1.); }`,uniforms:{...t.U},transparent:!0,blending:K.AdditiveBlending,depthWrite:!1}));m.frustumCulled=!1,this.cena.add(m),this.ok=!0,this.est&&this.estado(this.est)}estado(t){if(this.est=t,!this.ok)return;let a=this.noite?["#1c2440","#39446c","#8f9cff","#cfd6ff","#f2f0ff"]:["#2a3350","#59648c","#ffffff","#ff9a3a","#ffc46a"],i=pa(0);t.forEach((s,n)=>{We(a[s],i),this.ac.array.set([i.r,i.g,i.b],n*3),this.at.array[n]=[.22,.3,.62,.55,.75][s]});let r=this.lc.array;for(let s=0;s<r.length/6;s++){let n=Math.min(t[Math.floor(s/8)],t[Math.min(29,Math.floor(s/8)+1)]),o=n>=3?1.1:.12;for(let l of[0,3])r.set([o,o*(n>=3?.55:1),o*(n>=3?.2:1.6)],s*6+l)}this.ac.needsUpdate=this.at.needsUpdate=this.lc.needsUpdate=!0}quadro(t,a){if(!this.ok)return;this.t+=t,this.uCeu.value=this.noite?.45:.8;let i=this.M.U,r=this.cam;i.uTime.value=this.t,i.uBend.value.set(0,0),We(this.noite?"#4a5a98":"#9fb0d8",this.M.ambA.value),We(this.noite?"#6a78c8":"#ffb878",this.M.ambB.value),this.foco+=(this.alvo-this.foco)*Math.min(1,t*(a?20:3.2));let s=zr(this.foco),n=zr(this.foco+1);r.aspect=this.M.asp||2,r.position.set(s[0]+.6,2.2,10.6),r.lookAt(s[0]+(n[0]-s[0])*.9,.95,0),r.updateProjectionMatrix(),this.marcos.forEach((l,c)=>{l.rotation.y=a?.5:this.t*.12+c}),this.pm.uniforms.uAlt.value=this.M.cv.height*1.25;let o=Math.round(this.alvo);this.at&&this.est&&(this.at.array[o]=(this.est[o]>1?.85:.45)*(a?1.2:1.15+.2*Math.sin(this.t*3.5)),this.at.needsUpdate=!0)}naTela(t,a,i){let r=this._v||=new K.Vector3;return r.set(...zr(t)).project(this.cam),{x:(r.x+1)/2*a,y:(1-r.y)/2*i,z:r.z}}cenas(){return[[this.cena,this.cam]]}};var pt=e=>440*Math.pow(2,(e-69)/12),Dl=class{constructor(){this.ctx=null,this.vol={geral:.8,musica:.8,efeitos:.9,perigos:1,lume:.45},this.buf={},this.tema=null,this.nota=.4,this.running=!1,this.info=null}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!this.preso&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let a=this.ctx=new t({latencyHint:"interactive"}),i=(c,h)=>{let u=a.createGain();return u.gain.value=c,u.connect(h),u},r=a.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=4,r.connect(a.destination),this.master=i(0,r),this.mus=i(0,this.master),this.abafa=a.createBiquadFilter(),this.abafa.type="lowpass",this.abafa.frequency.value=18e3,this.abafa.connect(this.mus),this.fxBus=i(0,this.master),this.pg=i(0,this.master),this.lm=i(0,this.master);let s=a.sampleRate*1.2,n=a.createBuffer(1,s,a.sampleRate),o=n.getChannelData(0),l=12345;for(let c=0;c<s;c++)l=l*16807%2147483647,o[c]=l/10737418235e-1-1;this.noise=n,this.engineGain=i(0,this.fxBus),this.engineLP=a.createBiquadFilter(),this.engineLP.type="lowpass",this.engineLP.frequency.value=300,this.engineLP.connect(this.engineGain),this.eng=[44,44.6].map(c=>{let h=a.createOscillator();return h.type="sawtooth",h.frequency.value=c,h.connect(this.engineLP),h.start(),h}),this.volumes(),this.quer&&this.tocar(this.quer)}volumes(){if(!this.ctx)return;let t=this.ctx.currentTime,a=this.vol,i=(r,s)=>r.gain.setTargetAtTime(s,t,.05);i(this.master,a.geral),i(this.mus,a.musica*.62*R.volMusica),i(this.fxBus,a.efeitos*R.volEfeitos),i(this.pg,a.perigos),i(this.lm,a.lume*.7)}async carregar(t){return this.buf[t]||=fetch(`som/${t}.mp3`).then(i=>i.arrayBuffer()).then(i=>this.ctx.decodeAudioData(i))}nomes(t,a){return(t.camadas[a]||1)===1?[a]:Array.from({length:t.camadas[a]},(i,r)=>`${a}-${r+1}`)}async prever(t){if(this.espera=t,!(!this.ctx||!t))try{let a=await(this.info||=fetch("som/som.json").then(i=>i.json()));await Promise.all(this.nomes(a,t).map(i=>this.carregar(i)))}catch{}}async tocar(t){if(this.quer=t,!this.ctx||this.tema===t)return;this.tema=t;let a=this.fontes;this.fontes=null;let i=this.ctx.currentTime;if(a&&(a.g.gain.setTargetAtTime(0,i,.5),setTimeout(()=>a.s.forEach(u=>{try{u.stop()}catch{}u.disconnect()}),2500)),!t)return;let r,s;try{s=await(this.info||=fetch("som/som.json").then(p=>p.json()));let u=this.nomes(s,t),d=new Set([...u,"lume",...this.espera?this.nomes(s,this.espera):[]]);for(let p of Object.keys(this.buf))d.has(p)||delete this.buf[p];r=await Promise.all(u.map(p=>this.carregar(p)))}catch{this.tema=null;return}if(this.tema!==t)return;let n=this.ctx,o=n.createGain(),l=n.currentTime+.06;o.gain.value=0,o.gain.setTargetAtTime(r.length===1&&t!=="lume"?1.4:1,l,.6),o.connect(this.abafa);let c=r.map((u,d)=>{let p=n.createGain();return p.gain.value=d?0:1,p.connect(o),p}),h=r.map((u,d)=>{let p=n.createBufferSource();return p.buffer=u,p.loop=!0,p.loopStart=s.borda,p.loopEnd=s.borda+s.lacos[t],p.playbackRate.value=R.ritmo,p.connect(c[d]),p.start(l,s.borda),p});this.fontes={g:o,cam:c,s:h}}forca(t,a=!1){if(!this.fontes||!this.ctx)return;let i=this.ctx.currentTime,r=this.fontes.cam;r.length>1&&(r[0].gain.setTargetAtTime(.95-.2*t,i,.6),r[1].gain.setTargetAtTime(Math.max(0,Math.min(1,t*2.6))*.95,i,.6),r[2].gain.setTargetAtTime(Math.max(0,Math.min(1,(t-.45)*2.4))*.9,i,.8)),this.abafa.frequency.setTargetAtTime(a?700:18e3,i,.4)}motor(t,a){if(!this.ctx)return;let i=this.ctx.currentTime,r=Math.max(0,Math.min(1,(t-12)/26));this.engineGain.gain.setTargetAtTime(a?.07*R.volMotor:0,i,.3),this.eng.forEach((s,n)=>s.frequency.setTargetAtTime((36+r*30)*(1+n*.013),i,.15)),this.engineLP.frequency.setTargetAtTime(200+r*520,i,.2)}pause(){this.preso=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.preso=!1,this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}bipes(t,a=0,i=1){if(!this.ctx||this.ctx.state!=="running"||!this.vol.lume)return;let r=this.ctx,s=Math.max(2,Math.min(4,Math.round(t.length/14))),n=[0,2,4,7,9,12],o=0;for(let c of t)o=o*31+c.charCodeAt(0)>>>0;let l=r.currentTime+.02;for(let c=0;c<s;c++){o=o*1103515245+12345>>>0;let h=a===2?4-c:a===1&&c===s-1?5:Math.min(5,c+(o>>>9)%2),u=pt(79+n[Math.max(0,h)]),d=a===2?.16:.075,p=r.createOscillator(),m=r.createGain(),v=r.createBiquadFilter();v.type="lowpass",v.frequency.value=2600,p.type="sine",p.frequency.value=u,m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(.15*i,l+.014),m.gain.setTargetAtTime(0,l+d*.5,d*.32),p.connect(v),v.connect(m),m.connect(this.lm),p.start(l),p.stop(l+d*3),l+=d+(a===2?.1:.05)}}dobra(t,a=0){if(!this.ctx||t===null&&!this.db)return;let i=this.ctx,r=i.currentTime;if(!this.db){let n=i.createGain(),o=i.createBiquadFilter();n.gain.value=0,o.type="lowpass",o.Q.value=.8,o.frequency.value=220;let l=[38,50,57,62,66,69,73,76].flatMap((d,p)=>[-4,4].map(m=>{let v=i.createOscillator(),g=i.createGain();return v.type=p<2?"sine":"triangle",v.frequency.value=pt(d),v.detune.value=m,g.gain.value=p<2?.16:.055,v.connect(g),g.connect(o),v.start(),v})),c=i.createBufferSource(),h=i.createBiquadFilter(),u=i.createGain();c.buffer=this.noise,c.loop=!0,h.type="bandpass",h.Q.value=1.4,h.frequency.value=900,u.gain.value=0,c.connect(h),h.connect(u),u.connect(n),c.start(),o.connect(n),n.connect(this.fxBus),this.db={g:n,lp:o,os:l,n:c,nf:h,ng:u}}let s=this.db;if(t===null){this.db=null,s.g.gain.setTargetAtTime(0,r,.5),setTimeout(()=>{[...s.os,s.n].forEach(n=>{n.stop(),n.disconnect()}),s.g.disconnect()},3e3);return}s.g.gain.setTargetAtTime(.1+.42*t,r,.12),s.lp.frequency.setTargetAtTime(240+3400*t*t,r,.15),s.os.forEach((n,o)=>n.detune.setTargetAtTime((o%2?5:-5)+(t-1)*500,r,.2)),s.nf.frequency.setTargetAtTime(700+420*a,r,.2),s.ng.gain.setTargetAtTime(.05*t,r,.2)}vidro(t){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx.currentTime,i=[0,2,4,7,9],r=74+i[t%5]+12*(Math.floor(t/5)%2);this._tone(pt(r),a,.9,"sine",.075),this._tone(pt(r+12),a+.01,.5,"sine",.03),this._noise(a,.12,.05,6500,"highpass")}conta(t){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx.currentTime,i=[0,2,4,7,9],r=Math.min(t-1,14),s=pt(69+i[r%5]+12*Math.floor(r/5));this._tone(s,a,.12,"sine",.1),this._tone(s*1.5,a+.05,.14,"sine",.05)}perigo(t,a){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx,r=i.currentTime,s=i.createOscillator(),n=i.createGain(),o=i.createStereoPanner?i.createStereoPanner():i.createGain();o.pan&&(o.pan.value=Math.max(-1,Math.min(1,t))),s.type="triangle",s.frequency.value=330+260*a,n.gain.setValueAtTime(1e-4,r),n.gain.exponentialRampToValueAtTime(.1+.12*a,r+.008),n.gain.exponentialRampToValueAtTime(1e-4,r+.11),s.connect(n),n.connect(o),o.connect(this.pg),s.start(r),s.stop(r+.13)}_tone(t,a,i,r,s,n=this.fxBus,o=0){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=r,c.frequency.setValueAtTime(t,a),o&&c.frequency.exponentialRampToValueAtTime(o,a+i),h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(s,a+.006),h.gain.exponentialRampToValueAtTime(1e-4,a+i),c.connect(h),h.connect(n),c.start(a),c.stop(a+i+.02)}_noise(t,a,i,r,s="bandpass",n=this.fxBus,o=0){let l=this.ctx,c=l.createBufferSource(),h=l.createBiquadFilter(),u=l.createGain();c.buffer=this.noise,c.loop=!0,h.type=s,h.frequency.setValueAtTime(r,t),o&&h.frequency.exponentialRampToValueAtTime(o,t+a),u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+.008),u.gain.exponentialRampToValueAtTime(1e-4,t+a),c.connect(h),h.connect(u),u.connect(n),c.start(t,Math.random()),c.stop(t+a+.02)}feixe(t){if(!this.ctx||!t&&!this.fz)return;let a=this.ctx,i=a.currentTime;if(!this.fz){let r=a.createGain(),s=a.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=1.2,r.gain.value=0;for(let n of[220,331,443]){let o=a.createOscillator();o.type="sawtooth",o.frequency.value=n,o.connect(s),o.start()}s.connect(r),r.connect(this.fxBus),this.fz=r}this.fz.gain.setTargetAtTime(t?.16*R.volLaser:0,i,.03)}sfx(t){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx.currentTime,i=R.volLaser;switch(t){case"rajada":this._tone(1500,a,.07,"square",.07*i+1e-4,this.fxBus,420);break;case"duplo":this._tone(980,a,.11,"sawtooth",.07*i+1e-4,this.fxBus,240),this._tone(1240,a,.09,"square",.035*i+1e-4,this.fxBus,300);break;case"teleguiado":this._tone(260,a,.3,"triangle",.16*i+1e-4,this.fxBus,880),this._noise(a,.2,.06*i+1e-4,1800);break;case"leque":for(let r of[700,880,1100])this._tone(r,a,.13,"sawtooth",.04*i+1e-4,this.fxBus,r/4);break;case"acertou":this._noise(a,.05,.12,4200);break;case"duro":this._tone(2300,a,.05,"square",.03,this.fxBus,1500);break;case"destruiu":this._noise(a,.34,.4,1500,"lowpass",this.fxBus,160),this._tone(210,a,.26,"triangle",.3,this.fxBus,50);break;case"quente":this._tone(520,a,.14,"square",.09),this._tone(390,a+.16,.2,"square",.09);break;case"sobe":this._tone(300,a,.13,"triangle",.25,this.fxBus,620);break;case"desce":this._tone(560,a,.13,"triangle",.25,this.fxBus,270);break;case"quebrou":this._noise(a,.7,.5,5200,"highpass",this.fxBus,1500),this._tone(170,a,.5,"sawtooth",.4,this.fxBus,34);for(let r=0;r<9;r++)this._tone(3400-r*210+r%3*330,a+.02+r*.045,.22,"sine",.09);break;case"pass":this._noise(a,.2,.09+.02,1600,"bandpass",this.fxBus,500);break;case"near":this._noise(a,.16,.22,3400,"bandpass",this.fxBus,900),this._tone(1320,a+.02,.1,"sine",.12),this._tone(1760,a+.07,.14,"sine",.1);break;case"hit":this._tone(120,a,.32,"sawtooth",.5,this.fxBus,38),this._noise(a,.3,.45,900,"lowpass",this.fxBus,200),this._tone(494,a+.12,.13,"square",.09),this._tone(370,a+.26,.17,"square",.09);break;case"cell":this._tone(880,a,.1,"sine",.13),this._tone(1320,a+.07,.16,"sine",.11);break;case"fuelout":this._tone(330,a,.9,"sawtooth",.12,this.fxBus,80);break;case"shortcut":this._noise(a,.6,.25,500,"bandpass",this.fxBus,3800),this._tone(392,a,.6,"triangle",.12,this.fxBus,1568);break;case"arrive":[0,4,7,12].forEach((r,s)=>this._tone(pt(64+r),a+s*.09,1.3,"triangle",.12));break;case"lost":this._tone(220,a,.9,"sawtooth",.22,this.fxBus,50),this._noise(a,.8,.35,700,"lowpass",this.fxBus,90);break;case"aviso":for(let r=0;r<3;r++)this._tone(620,a+r*.16,.1,"square",.07,this.pg);break;case"selo":this._tone(pt(62),a,.8,"triangle",.25),this._tone(pt(74),a+.08,1.1,"sine",.16),this._noise(a,.4,.2,800,"lowpass",this.fxBus,120);break;case"vence":[0,7,9,4,2,12].forEach((r,s)=>this._tone(pt(62+r),a+s*.14,1.4,"triangle",.12));break;case"memoria":[0,7,14,16].forEach((r,s)=>this._tone(pt(74+r),a+s*.16,2.2,"sine",.07,this.lm));break;case"perdeu":this._tone(pt(74),a,.7,"sine",.1,this.lm,pt(60)),this._noise(a,.6,.12,2400,"highpass");break;case"pulso":this._noise(a,.6,.4,3e3,"bandpass",this.fxBus,300),this._tone(70,a,.6,"sawtooth",.3,this.fxBus,40);break;case"x2":[0,4,7,12].forEach((r,s)=>this._tone(pt(72+r),a+s*.05,.3,"triangle",.1));break;case"x5":[0,4,7,12,16,19].forEach((r,s)=>this._tone(pt(67+r),a+s*.055,.8,"triangle",.1)),this._noise(a,.7,.08,2e3,"bandpass",this.fxBus,8e3);break;case"seqFim":this._tone(pt(76),a,.18,"sine",.08),this._tone(pt(71),a+.09,.3,"sine",.07);break;case"luz":this._tone(pt(38),a,1.8,"sine",.4,this.fxBus,pt(26)),[0,7,11,14,18].forEach((r,s)=>this._tone(pt(74+r),a+s*.04,1.6,"sine",.055)),this._noise(a,1.1,.16,800,"bandpass",this.fxBus,9e3);break;case"pousa":this._tone(pt(62),a,1.2,"triangle",.12,this.fxBus,pt(50)),this._noise(a,.9,.12,5e3,"bandpass",this.fxBus,300);break;case"teto":this._tone(330,a,.07,"sine",.09),this._tone(294,a+.08,.1,"sine",.08);break;case"pisca":this._tone(pt(81),a,1.1,"sine",.07,this.lm),this._tone(pt(88),a+.03,.9,"sine",.03,this.lm);break;case"batida":this._tone(210,a,.12,"sine",.34,this.fxBus,120),this._noise(a,.05,.16,1900),this._tone(1560,a,.3,"sine",.03);break;case"medalha":[0,7,12,16].forEach((r,s)=>this._tone(pt(74+r),a+.5+s*.09,.9,"triangle",.08));break;case"ui":this._tone(620,a,.045,"sine",.06);break;case"denied":this._tone(170,a,.09,"square",.06);break;case"ion":[0,4,7].forEach((r,s)=>this._tone(pt(67+r),a+s*.06,.5,"sine",.06));break;case"anomalyAhead":for(let r=0;r<5;r++)this._tone(pt(72+[0,4,7,11,14][r]),a+r*.07,.5,"triangle",.08);break;case"anomalyIn":this._noise(a,1.4,.18,400,"bandpass",this.fxBus,5e3),this._tone(330,a,1.4,"sine",.12,this.fxBus,1320);break;case"bump":this._tone(440,a,.2,"sine",.09,this.fxBus,330);break;case"level":this._tone(pt(76),a,.15,"sine",.1),this._tone(pt(83),a+.1,.25,"sine",.1);break;case"tick":this._tone(880,a,.07,"sine",.09);break;case"go":this._tone(1175,a,.22,"sine",.13);break}}};var d0=[[2,6.4],[6.9,11.6],[12.1,16.8],[17.6,21.4],[22.6,26],[26.6,29],[32.6,36],[36.6,41],[41.4,45],[45.4,49],[49.8,54.6]],p0=[23,24.2,25.4],f0=[31.2,32,32.8],Ul=51.6,Il=55,tE=61.5,wt=(e,t,a)=>{let i=Math.max(0,Math.min(1,(a-e)/(t-e)));return i*i*(3-2*i)},m0=(e,t,a)=>Math.exp(-(((e-t)/a)**2)),Fl=class{constructor(t){this.M=t,this.cena=new K.Scene,this.cam=new K.PerspectiveCamera(38,1,.1,400)}async abrir(){if(this.ok)return;let t=this.M,[a,i,r]=await Promise.all([t.textura("ceu"),Gu(t),Br(t,"prumo",{...Pa("prumo")})]);if(this.ok)return;this.fundo=Nl(t,this.cena,a),this.nave=r,r.pintar(zs("fabrica"),Mr("brasa")),this.janelas=r.mat.uniforms.uLz.value.clone(),this.lume=i,r.escudo.visible=!1,this.cena.add(r.grupo,i.g);let s=700,n=Li("abertura"),o=new K.BufferGeometry,l=new Float32Array(s*3),c=new Float32Array(s*2);for(let d=0;d<s;d++){let p=n()*Math.PI*2,m=n()*2-1,v=Math.sqrt(1-m*m);l.set([v*Math.cos(p)*100,m*100,v*Math.sin(p)*100],d*3),c.set([n(),.5+n()*n()*2],d*2)}o.setAttribute("position",new K.BufferAttribute(l,3)),o.setAttribute("aR",new K.BufferAttribute(c,2)),this.me=new K.ShaderMaterial({transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,uniforms:{...t.U,uAlt:{value:400},uAcesas:{value:1}},vertexShader:"attribute vec2 aR; uniform float uAlt, uAcesas; varying float k; void main() { k = smoothstep(aR.x - .08, aR.x, uAcesas * 1.08); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = max(1.5, aR.y * uAlt * .008); }",fragmentShader:`precision highp float; ${Rt} varying float k; void main() { vec2 q = gl_PointCoord * 2. - 1.; gl_FragColor = sai(vec3(.75, .86, 1.) * exp(-dot(q, q) * 4.) * k, 1.); }`});let h=new K.Points(o,this.me);h.frustumCulled=!1,this.cena.add(h);let u=new K.BufferGeometry;u.setAttribute("position",new K.BufferAttribute(new Float32Array(3),3)),u.setAttribute("aCor",new K.BufferAttribute(new Float32Array([1,.55,.16]),3)),u.setAttribute("aT",this.brilho=new K.BufferAttribute(new Float32Array(1),1)),this.mb=new K.ShaderMaterial({vertexShader:Bu,fragmentShader:zu,uniforms:{...t.U,uAlt:{value:400}},transparent:!0,depthWrite:!1,blending:K.AdditiveBlending}),this.ambar=new K.Points(u,this.mb),this.ambar.frustumCulled=!1,this.cena.add(this.ambar),this.ok=!0}comecar(t){this.t=0,this.i=-1,this.sons=0,this.presa=0,this.fim=t;let a=ee("abertura");this.leg=D("p",{className:"leg",aria:{role:"status",live:"polite"}}),this.veu=D("div",{className:"veu-ab"}),this.nome=D("div",{className:"nome-ab"},D("h1",{textContent:"T\xFAneis Siderais"})),a.replaceChildren(this.veu,this.nome,this.leg,ke([D("span",{textContent:S("ab.pular")}),Ce("proximo",2.2)],()=>this.sair(),"pular-ab")),a.onclick=()=>C.som.unlock()}sair(){if(!this.fim)return;rn();let t=this.fim;this.fim=null,t()}quadro(t){if(!this.fim)return!1;let a=d0[this.i+1];this.presa>0&&(this.presa-=t),this.t+=this.presa>0&&a&&this.t+t>=a[0]?0:t;let i=this.t,r=O.quieto,s=C.som;if(a&&i>=a[0]){this.i++;let c="ab."+(this.i+1);this.leg.textContent=S(c),this.leg.classList.add("on"),this.presa=Qt(c,S(c),0,1,!0)}this.i>=0&&i>d0[this.i][1]&&this.presa<=0&&this.leg.classList.remove("on");let n=[[7.4,"fuelout"],...p0.map(c=>[c,"pisca"]),...f0.map(c=>[c,"batida"]),[46.2,"luz"],[Ul-.6,"shortcut"],...[0,1,2].map(c=>[57+c*.9,"pisca"])];for(;this.sons<n.length&&i>=n[this.sons][0];)s.sfx(n[this.sons++][1]);i>36&&!this.tema&&(this.tema=1,s.tocar("emo_memoria"));let o=r?0:wt(Ul+1.4,Il,i)*(1-wt(Il+.4,56.6,i)),l=Math.max(1-wt(.2,2.6,i),wt(r?Ul+2:Il,r?Il:56.4,i));return this.veu.style.background=o>l?"#fff6e6":"#04080f",this.veu.style.opacity=Math.max(o,l),this.nome.classList.toggle("on",i>59.4),this.veu.classList.toggle("pisca",i>56.8&&[0,1,2].some(c=>Math.abs(i-57.2-c*.9)<.22)),i>tE?(this.sair(),!1):i>Ul&&C.demoPronta()?!0:(this.pintar(i,t,r),!1)}pintar(t,a,i){let r=this.M,s=r.U,n=this.cam,o=this.nave,l=this.lume;s.uTime.value=t,s.uBend.value.set(0,0);let c=t>3.4&&t<8?Math.sin(t*23)*Math.sin(t*7.3)>.1&&!i?.35:.9:1,h=(1-wt(7.2,8.6,t))*c+wt(49.6,51.4,t)*2.2,u=(1-wt(4,7,t))*c+wt(46,48.4,t),d=wt(30.2,33.5,t);We("#7f94c4",r.ambA.value).multiplyScalar(.18+.62*Math.max(1-wt(4,12,t),wt(46,50,t))+.12*d),We("#ffb878",r.ambB.value).multiplyScalar(.12+.75*Math.max(d,.5*(1-wt(4,9,t)))),this.fundo.material.uniforms.uK.value=.75*(1-wt(7,14,t))+.05+.4*wt(46,51,t),this.me.uniforms.uAcesas.value=Math.max(1-wt(8,15.5,t),wt(46.4,51,t)),this.mb.uniforms.uAlt.value=this.me.uniforms.uAlt.value=r.cv.height*1.2,o.mat.uniforms.uLz.value.copy(this.janelas).multiplyScalar(.03+u),o.cm.uniforms.uForca.value=.02+h*.5,o.chama.visible=h>.03,o.grupo.position.set(0,0,-60*wt(50.2,52.4,t)**2),o.grupo.rotation.set(i?0:.1*Math.sin(t*.21)*(1-wt(27,30,t)),Math.PI,i?0:.22*Math.sin(t*.17)*(1-wt(27,30,t)));let p=wt(26.4,30.8,t),m=i?0:f0.reduce((M,L)=>M+m0(t,L,.09),0),v=t<26?p0.reduce((M,L)=>M+m0(t,L+.15,.2),0):1;l.g.visible=t>28&&t<49.6,l.y=.8+(1-p)*9,l.vive(t,i,.4*m),l.g.scale.setScalar(.34),l.g.position.x=(1-p)*22*Math.cos(p*2)+.5,l.g.position.z=-4.4-(1-p)*62+.28*m,l.g.rotation.y=-.12+(1-p)*5,this.ambar.position.copy(l.g.position),this.ambar.position.z-=.2,this.brilho.array[0]=t<22.6?0:t<26?5*v:3.2*(1-.35*d)*(1-wt(49,49.6,t)),this.brilho.needsUpdate=!0;let g=[[-7+t*.16,2.2-t*.03,10.5-t*.07],[0,0,0]],f=[[-3.4,2.4,9.5],[4,.4,-20]],_=[[.1+(t-32)*.012,1.2,-.3-(t-32)*.03],[.42,.74,-4.4]],y=[[.2,2.1,9.8],[0,.4,-14]],x=wt(20.5,23,t),A=wt(29.4,33.2,t),T=wt(48.6,50.6,t),b=(M,L)=>{let F=g[M][L];return F+=(f[M][L]-F)*x,F+=(_[M][L]-F)*A,F+(y[M][L]-F)*T};n.position.set(b(0,0)+0,b(0,1),b(0,2)),n.lookAt(b(1,0),b(1,1),b(1,2)),n.fov=38,n.aspect=r.asp||2,n.updateProjectionMatrix(),r.desenhar([[this.cena,n]])}solta(){this.tema=0,ee("abertura").replaceChildren(),this.ok&&(this.ok=!1,this.nave.solta(),this.cena.traverse(t=>{t!==this.fundo&&t.material&&t.geometry&&(t===this.ambar||t.material===this.me)&&(t.geometry.dispose(),t.material.dispose())}),this.fundo.geometry.dispose(),this.fundo.material.dispose(),this.lume.mt.dispose(),this.cena.clear())}};var Us=(e,t)=>Object.values(e).filter(t).length,wi=()=>O.piloto,Ol=[["partida","voar",1,()=>Us(O.trav,e=>e.p>0)],["todas","mapa",ga.length,()=>Us(O.trav,e=>e.p>0)],["estrelas","pontos",10,()=>Us(O.trav,e=>e.e>=3)],["perfeito","recorde",ga.length,()=>Us(O.trav,e=>e.e>=3)],["memorias","memoria",Ri.length,()=>Ri.filter(e=>O.memorias[e]===2&&O.aventura[e]).length],["finais","farol",2,()=>O.finais.filter(e=>O.aventura[e]).length],["noites","noite",10,()=>Us(O.noites,e=>e.p>0)],["coruja","escuro",ga.length,()=>Us(O.noites,e=>e.p>0)],["dobras","dobra",30,()=>wi().dobras],["seq","gota",150,()=>wi().seq],["faixas","trilhas",100,()=>wi().faixas],["raspoes","raspao",300,()=>wi().raspadas],["ileso","escudo",20,()=>wi().ilesos],["alvos","laser",5e3,()=>wi().abatidos],["mestre","desafios",xr.length*3,()=>Object.values(O.estrelas).reduce((e,t)=>e+t,0)],["frota","naves",Ji.length,()=>wi().naves.length],["dias","dia",7,()=>wi().dias],["longe","longa",300,()=>Math.floor(wi().dist/1e3)]].map(([e,t,a,i])=>({id:e,ic:t,meta:a,tem:()=>Math.min(a,i())})),kl=()=>Ol.filter(e=>e.tem()>=e.meta);function g0(e,t){if(e.calmo||e.tut)return;let a=wi(),i=e.fim==="chegou";a.voos++,a.tempo+=e.t,a.dist+=e.s,a.batidas+=e.batidas,a.dobras+=e.dobras,a.faixas+=e.faixasOk,a.raspadas+=e.raspadas,a.abatidos+=e.abatidos,a.colhidas+=e.colhidas,a.seq=Math.max(a.seq,e.melhorSeq),i&&(!e.batidas&&!e.retomadas&&a.ilesos++,a.naves.includes(t.nave)||a.naves.push(t.nave),t.tipo==="dia"&&a.dia!==t.dia&&(a.dia=t.dia,a.dias++))}var Vu=window.Aparelho||null;function ra(e){if(O.vibra)try{navigator.vibrate&&navigator.vibrate(e)}catch{}}async function Bl(){if(Vu)return;let e=document.documentElement;try{document.fullscreenElement||await e.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock("landscape")}catch{}}var Is=null;async function ju(e){try{e&&!Is&&navigator.wakeLock?(Is=await navigator.wakeLock.request("screen"),Is.addEventListener("release",()=>{Is=null})):!e&&Is&&Is.release()}catch{}}async function v0(e,t){if(Vu){let a=new FileReader;return await new Promise(i=>{a.onload=i,a.readAsDataURL(e)}),Vu.compartilhar(a.result.split(",")[1],t)}try{let a=new File([e],"tuneis-siderais.jpg",{type:"image/jpeg"});if(navigator.canShare&&navigator.canShare({files:[a]}))return await navigator.share({files:[a],text:t}),!0}catch(a){if(a.name==="AbortError")return!0}return!1}var Gr=window.Loja||null,In={},b0={},Hu=e=>(e.endsWith("~")?"rastro_":e.endsWith("*")?"acab_":e==="pacote"?"":"pint_")+e.replace(/[~*]$/,""),qu=e=>e==="pacote"?e:e.startsWith("rastro_")?e.slice(7)+"~":e.startsWith("acab_")?e.slice(5)+"*":e.slice(5),Fs=e=>{O.compras.includes(e)||O.compras.push(e),e!=="pacote"&&!O.tem.includes(e)&&O.tem.push(e),st()},ni={demo:!Gr,preco:e=>b0[Hu(e)]||"",async comprar(e){if(!Gr)return Fs(e),"ok";let t=Hu(e),a=await new Promise(i=>{In[t]=i,Gr.comprar(t)});return delete In[t],a==="ok"&&Fs(e),a},async restaurar(){return Gr?(await new Promise(t=>{In.restaurar=t,Gr.restaurar()})).split(",").filter(Boolean).map(t=>Fs(qu(t))).length:(O.compras.forEach(Fs),O.compras.length)}};window.daLoja=(e,t)=>{e==="precos"?b0=JSON.parse(t):e==="tem"?t.split(",").filter(Boolean).forEach(a=>Fs(qu(a))):In[e]?In[e](t):t==="ok"&&Fs(qu(e))};Gr&&Gr.ligar([yr.id,...eo().map(to)].map(Hu).join(","));window.voltarDoAparelho=()=>C.voltar?C.voltar():!1;var Gl=new Float32Array(3600),aE=0,Xu=0,Ku=0,_0=60,Wu=0,zl=0,x0=()=>{Ku||(Ku=performance.now())};function M0(e){e<=0||e>.5||(Gl[aE++%Gl.length]=e,Xu++,Wu++,zl+=e,zl>1&&(_0=Wu/zl,Wu=zl=0))}var y0=()=>_0;function iE(){let e=Array.from(Gl.subarray(0,Math.min(Xu,Gl.length))).sort((n,o)=>o-n),t=e.length?e.length/e.reduce((n,o)=>n+o,0):0,a=e.slice(0,Math.max(1,e.length/100|0)),i=e.length?a.length/a.reduce((n,o)=>n+o,0):0,r=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null,s=C.M.r.info;return{versao:Zn,media:+t.toFixed(1),pior1:+i.toFixed(1),quadros:Xu,abrir:+(Ku/1e3).toFixed(2),memoriaJS:r,nivel:C.M.nivel,nitidez:+(C.M.pr||0).toFixed(2),desenhos:s.render.calls,triangulos:s.render.triangles,tela:`${innerWidth}x${innerHeight}@${devicePixelRatio}`}}var Ju=()=>{let e=iE();return`T\xFAneis Siderais, ${e.versao}
Quadros por segundo: m\xE9dia ${e.media}, piores 1%: ${e.pior1} (${e.quadros} quadros)
Abrir: ${e.abrir} s
Mem\xF3ria do JavaScript: ${e.memoriaJS===null?"n\xE3o informada":e.memoriaJS+" MB"}
Qualidade ${e.nivel}, nitidez ${e.nitidez}, ${e.desenhos} desenhos, ${e.triangulos} tri\xE2ngulos
Tela ${e.tela}
Aparelho: ${navigator.userAgent}`};var oi=-1,On=0,Vl=0,ka={},ya=()=>C.S,Fn=()=>{let e=ya();e.obs.length=e.io,e.gotas.length=e.ig,e.alvos.length=e.ia,e.itens.length=e.ii},$u=[{id:"dir",ctl:1,pede:["b-dir"],ini:()=>{Vl=ya().th},p:()=>(ya().th-Vl)/.8},{id:"esq",ctl:1,pede:["b-esq"],ini:()=>{Vl=ya().th},p:()=>(Vl-ya().th)/.8},{id:"gotas",ini:()=>{let e=ya();e.colhidas=0;for(let t=0;t<120;t++)e.gotas.push({d:e.s+40+t*5.5,th:e.th+Math.sin(t*.12)*1.1,on:!0})},p:()=>ya().colhidas/4},{id:"parede",ini:()=>{Fn();let e=ya();ka.passou=0;let t=e.th;for(let a=0;a<40;a++){t+=(a%2?-1:1)*.8;let i=.85;e.obs.push({id:a,d:e.s+80+a*70,forma:"portao",c:t,livre:i,amp:0,w:1,f:0,arcos:[{c:Math.PI,h:Math.PI-i}],sem:.4,bateu:!1,hp:1e6})}},p:()=>ka.passou||0},{id:"marcha",mostra:"c-marcha",pede:["b-mais","b-menos"],ini:()=>{Fn();let e=ya();e.marcha<2&&(e.marcha=2),C.pintar(),ka.sobe=ka.desce=0},p:()=>(Math.min(1,ka.sobe)+Math.min(1,ka.desce))/2},{id:"laser",mostra:"b-laser",pede:["b-laser"],ini:()=>{Fn();let e=ya(),t=["asteroide","capsula","drone"];ka.abateu=0;for(let a=0;a<60;a++)e.alvos.push({id:a,tipo:t[a%3],d:e.s+80+a*42,h:.26,amp:0,w:1,f:0,th:e.th+(a%3-1)*.4,hp:1,vivo:!0,golpe:0,sem:a/60})},p:()=>ka.abateu/2},{id:"bateria",mostra:"h-centro",ini:()=>{Fn();let e=ya();e.livre=!1,e.energia=e.bat*.35,e.pegos.ion=0;for(let t=0;t<60;t++)e.itens.push({tipo:"ion",d:e.s+60+t*18,th:e.th+Math.sin(t*.35)*.7,on:!0})},p:()=>ya().pegos.ion/2},{id:"modo",mostra:"c-modos",pede:["m-abrigo"],ini:()=>{Fn();let e=ya();e.escudo=1,e.voo="brisa",C.pintar()},p:()=>ya().voo==="abrigo"?1:0},{id:"fim",seg:3.4}],w0=["c-marcha","b-laser","h-centro","c-modos"];function E0(){let e={...Ji[0].n},t=C.S=Qr({rota:{id:"tut",trechos:[{tipo:"calmo",haz:0,dur:60,posto:!1}]},notas:e,laser:"duplo",regiao:"placas"});t.trechos[0].d1=t.total=1e9;for(let a of["obs","gotas","alvos","itens"])t[a].length=0;t.livre=!0,t.f={...t.f,ajuda:0},t.vida=1e6,t.semLume=!0,t.tut=!0,t.ev.length=0,ka={},oi=-1;for(let a of w0)ee(a).classList.add("falta");ee("jogo").classList.add("tut","semBat"),ee("tut").hidden=!1}function Yu(e){if(oi<0)return;let t=$u[oi],a=`t.${t.id}${t.ctl&&(C.comSetas||!C.TOQUE)?".b":""}`;ee("tut-txt").textContent=S(a),e&&Qt(a,S(a),0,.7)}function T0(e){oi=e,On=0;let t=$u[oi];document.querySelectorAll(".pede").forEach(a=>a.classList.remove("pede")),t.ini&&t.ini(),t.mostra&&(ee(t.mostra).classList.remove("falta"),t.mostra==="h-centro"&&ee("jogo").classList.remove("semBat"));for(let a of t.pede||[])(a==="m-abrigo"?document.querySelector("[data-voo=abrigo]"):ee(a)).classList.add("pede");Yu(!0)}function A0(e){e.e==="marcha"?ka[e.d>0?"sobe":"desce"]++:e.e==="destruiu"&&e.pontos?ka.abateu++:(e.e==="passou"||e.e==="raspou")&&(ka.passou=(ka.passou||0)+1)}function S0(e){oi<0&&T0(0);let t=$u[oi],a=ya();a.escudo<1&&(a.escudo=1),a.bat&&oi<6&&(a.energia=a.bat);let i=t.seg?(On+=e)/t.seg:Math.max(0,Math.min(1,t.p()));if(document.querySelector("#tut .medidor i").style.width=Math.min(1,i)*100+"%",t.seg){i>=1&&Hl(!0);return}i>=1&&(On||C.som.sfx("level"),On+=e,On>.55&&T0(oi+1))}function Hl(e){return oi=-1,ql(),O.tut=!0,st(),C.S=null,C.escolhida=null,C.ir("mapa"),e}function ql(){oi=-1,ee("tut").hidden=!0,ee("jogo").classList.remove("tut","semBat");for(let e of w0)ee(e).classList.remove("falta");document.querySelectorAll(".pede").forEach(e=>e.classList.remove("pede"))}var I0=(e,t)=>{let a=document.createElement("div");return a.innerHTML=`<svg viewBox="${e}" aria-hidden="true">${t}</svg>`,a.firstChild},F0=e=>I0("0 0 24 24",`<path d="M12 1.800l3.100 6.600 7.200.9-5.300 5 1.400 7.100L12 17.900l-6.400 3.500L7 14.300l-5.300-5 7.200-.9z" fill="${e?"currentColor":"none"}" stroke="currentColor" stroke-width="1.500"/>`),O0=e=>D("div",{className:"estr",aria:{role:"img",label:S("estrelas",{x:e})}},...[0,1,2].map(t=>F0(t<e))),k0=e=>ke([Ce("volta",2.6)],()=>C.ir(e),"volta",{label:S("voltar")}),Bn=(e,t,a,...i)=>D("div",{className:"topo"},a&&k0(a),Ce(e),D("h2",{textContent:t,tabIndex:-1}),...i),rE=(e,t,a,i)=>D("div",{className:e.length>2?"seg muitos":"seg",aria:{role:"group",label:i}},...e.map(([r,s])=>ke(s,()=>a(r),"",{pressed:String(r===t)}))),B0=(e,t)=>D("div",{className:"modos"+(t?" com":""),aria:{role:"group",label:S("modo.grupo")}},...["aventura","calmo"].map(a=>xt(a,S(a),()=>{O.modo=a,st(),e()},a==="calmo"?"kids":"",{pressed:String(O.modo===a),label:`${S(a)}. ${S(a+".d")}`}))),Ft=(e,t,a)=>D("li",{aria:{label:`${a}: ${t}`},title:a},Ce(e),D("b",{textContent:t}),D("span",{className:"rot",textContent:a})),Ei=(e,t,a)=>D("div",{className:"diz"},$i(t,a),typeof e=="string"?D("p",{textContent:e}):e);function Hr(...e){let t=ee("janela");return t.replaceChildren(D("div",{},...e)),t.open||t.showModal(),t}var li=()=>{ee("janela").open&&ee("janela").close()},sE=(e,t,a,i,r)=>[[e+r,t],[e+a-r,t],[e+a,t+r],[e+a,t+i-r],[e+a-r,t+i],[e+r,t+i],[e,t+i-r],[e,t+r]];function Zu(){let e=!O.tut,t=Hs(),a=ee("inicio"),i=O.ultima&&_r(O.ultima),r=i&&i.mem&&O.memorias[i.mem]&&Date.now()-O.ultimaVez>3*864e5,s=no(),n=s&&_r(s.id),o=s?[ke([Ce("voar",2.4),D("span",{textContent:S("voo.meio")})],()=>C.continuarVoo(),"ir nucleo",{label:`${S("voo.meio")}. ${S("voo.trecho",{x:Ea(n),a:s.S.trecho+1,b:Jr(n,s.rota,s.amostra,s.modo,s.noite).trechos.length})}`}),D("p",{className:"prox",aria:{hidden:!0}},Ce(n.regiao),D("b",{textContent:`${s.S.trecho+1}/${Jr(n,s.rota,s.amostra,s.modo,s.noite).trechos.length}`}),D("span",{textContent:Ea(n)})),ke([Ce("mapa",2.2),D("span",{textContent:S("mapa")})],()=>{C.escolhida=t.id,C.ir("mapa")},"nucleo2")]:e?C.TOQUE&&!_t?[ke([Ce("inclinar",2.2),D("span",{textContent:S("vi")})],()=>C.primeiroVoo("inclinar"),"ir nucleo"),ke([Ce("botoes",2.2),D("span",{textContent:S("vb")})],()=>C.primeiroVoo("botoes"),"nucleo2")]:[ke([Ce("voar",2.4),D("span",{textContent:S("voar")})],()=>C.primeiroVoo("botoes"),"ir nucleo")]:[ke([Ce("voar",2.4),D("span",{textContent:S("continuar")})],()=>{C.escolhida=t.id,C.ir("mapa")},"ir nucleo",{label:`${S("continuar")}. ${S("proxima",{x:Ea(t)})}`}),D("p",{className:"prox",aria:{hidden:!0}},Ce(t.regiao),D("b",{textContent:t.n+"/6"}),D("span",{textContent:Ea(t)}))],l=(c,h)=>D("nav",{className:c},...h.map(u=>xt(u,S(u),()=>C.ir(u))));a.replaceChildren(D("div",{className:"fundo"},D("i",{className:"luz"})),I0("0 0 10 10",""),D("header",{},$i(e||O.modo==="calmo"?"feliz":"calma",74),D("h1",{textContent:"T\xFAneis Siderais"}),_t&&D("b",{className:"dm",textContent:"DEMO"}),D("p",{className:"lema",textContent:r?S("recap",{x:S(`q.${i.mem}.0`)}):S("lema")})),l("esq",_t?["mapa","hangar"]:["mapa","hangar","diario"]),D("div",{className:"proc"+(e&&C.TOQUE&&!_t||s?" dois":"")},...o),l("dir",_t?["diario","ajustes"]:["desafios","dia","ajustes"]),D("footer",{},B0(Zu,!0),D("p",{className:"mini",textContent:S(O.modo+".d")}))),a.children[1].setAttribute("class","trilhos"),jl(),requestAnimationFrame(jl)}function jl(){let e=ee("inicio"),t=e.querySelector(".proc");if(e.hidden||!t)return;let a=innerWidth,i=innerHeight,r=t.getBoundingClientRect(),s=e.querySelector(".fundo"),n=e.querySelector(".trilhos"),o=Math.min(r.width,r.height)*.2,l=(m,v=o)=>sE(r.x-m,r.y-m,r.width+2*m,r.height+2*m,v),c=m=>m.map(v=>v.map(g=>g.toFixed(1)).join(" ")).join(", "),h=l(0);s.style.clipPath=`polygon(evenodd, 0 0, ${a}px 0, ${a}px ${i}px, 0 ${i}px, 0 0, ${[...h,h[0]].map(([m,v])=>`${m.toFixed(1)}px ${v.toFixed(1)}px`).join(", ")}, 0 0)`,n.setAttribute("viewBox",`0 0 ${a} ${i}`);let u="",d=[];for(let m of["esq","dir"])[...e.querySelectorAll(`.${m} button`)].forEach((v,g,f)=>{let _=v.getBoundingClientRect(),y=m==="esq",x=y?_.right+6:_.left-6,A=_.y+_.height/2,T=y?r.x-16:r.right+16,b=r.y+r.height*(.28+.44*g/Math.max(1,f.length-1)),M=y?1:-1;for(let L of[-7,0,7]){let F=A+L,k=b+L,H=k-F,N=x+M*Math.max(10,(Math.abs(T-x)-Math.abs(H))*(.35+.12*(L/7)*Math.sign(H)*-1)),I=N+M*Math.abs(H);u+=`<path class="t${L?"":" p"}" d="M${x} ${F}H${N}L${I} ${k}H${T}"/>${L?"":`<path class="v" style="animation-delay:${-g*.9-(y?0:.45)}s" d="M${x} ${F}H${N}L${I} ${k}H${T}"/>`}`,d.push([T,k,M])}});for(let m=r.x+o+10;m<r.right-o-6;m+=16)u+=`<path class="o" d="M${m} ${r.y-14}v-11M${m} ${r.bottom+14}v11"/>`;for(let[m,v,g]of d)u+=`<path class="o" d="M${m} ${v}h${g*8}"/>`;u+=`<polygon class="a1" points="${c(l(7,o*1.05))}"/><polygon class="a2" points="${c(l(1))}"/>`;let p=l(-9,o*.92);for(let m=0;m<8;m+=2){let[v,g]=[p[m],p[(m+7)%8]],f=p[m],_=p[(m+1)%8];u+=`<path class="a3" d="M${g[0]} ${g[1]}L${f[0]} ${f[1]}L${f[0]+(_[0]-f[0])*.18} ${f[1]+(_[1]-f[1])*.18}"/>`}n.innerHTML=u}var nE={calmo:4,denso:8,perigo:12,corrida:14,encontro:14,memoria:5},Os=0,R0="";function ur(){let e=_r(C.escolhida)||Hs(),t=ga.indexOf(e),a=io(),i=u=>a?O.noites[u.id]?4:2:uc(u),r=i(e),s=ee("nos"),n=C.mapa,o=(a?O.noites:O.trav)[e.id];C.escolhida=e.id,n.noite=a,ee("mapa").classList.toggle("noite",a),n.estado(ga.map(i)),n.alvo=t,R0!==e.id&&(R0=e.id,Os=0),s.children.length||ga.forEach((u,d)=>s.append(ke([D("b",{textContent:d+1})],()=>{C.escolhida=u.id,ur()},"nu"))),ga.forEach((u,d)=>{s.children[d].setAttribute("aria-pressed",u===e),s.children[d].setAttribute("aria-label",`${d+1}. ${Ea(u)}, ${S("r."+u.regiao)}`)}),ee("mapa").querySelector(".fora")||ee("mapa").append(D("div",{className:"fora"},k0("inicio"))),ee("mapa-reg").replaceChildren(...Si.map((u,d)=>xt(u,S("r."+u),()=>{C.escolhida=(Kr.filter(p=>p.regiao===u).find(lp)||ga[d*6]).id,ur()},"",{pressed:String(e.regiao===u)})),..._t?[]:[xt("noite",S("noite"),()=>{if(!dc())return Hr(D("h2",{textContent:S("noite"),tabIndex:-1}),Ei(S("noite.abre"),"atenta",84),ke(S("fechar"),li,"ir"));O.noite=!O.noite,st(),ur()},"lua"+(dc()?"":" sem"),{pressed:String(a)})]);let l=Pa(),c=[D("div",{className:"cab-trav"},$i(r===4?"feliz":r<2?"calma":"atenta",56),D("div",{},D("p",{className:"mini",textContent:`${S("r."+e.regiao)} ${e.n}/6`}),D("h2",{textContent:Ea(e),tabIndex:-1}),o&&o.p>0&&D("p",{className:"rec-trav",aria:{label:`${S("fim.recorde")}: ${yt(o.p)}. ${S("estrelas",{x:o.e})}`}},Ce("recorde",2.2),D("b",{textContent:yt(o.p)}),O0(o.e))))],h=[a?["noite",S("noite.d")]:["perigo",S("p."+e.regiao)]];if(e.toque&&h.push([e.toque,S("tq."+e.toque)]),e.enc&&h.push(["enc",S("enc",{x:S("e."+e.enc)})]),a){let u=ro(),d=[...oc,...lc].filter(p=>p.via.startsWith("noite:")).find(p=>u<+p.via.slice(6));h.push(d?[$r(d)==="pint"?"pinturas":"rastros",S("noite.premio",{x:Yi(d),a:u,b:d.via.slice(6)})]:["certo",S("noite.tudo")])}else h.push([r===4?"certo":"memoria",S(["c.nova","c.nova","c.nova",O.memorias[e.mem]?"c.parte":"c.nova","c.inteira"][r])]);Os=Math.min(Os,h.length-1),c.push(D("div",{className:"sinais"},...h.map(([u,d],p)=>xt(u,d,()=>{Os=p,ur()},"mudo",{pressed:String(p===Os)})),D("p",{textContent:h[Os][1],aria:{live:"polite"}}))),r<2?c.push(D("p",{className:"trancada"},Ce("cadeado"),D("span",{textContent:S(_t?"dm.trava":"c.fechada")}))):(c.push(D("div",{className:"rotas",aria:{role:"group",label:S("rota")}},...Bd.map(u=>{let d=Jr(e,u,O.amostra,O.modo,a),p=Vd(d),m=hp(Gd(d,l)*zd(u,O.amostra)),v=D("div",{className:"fita"},...d.trechos.map(f=>{let _=D("i");return _.style.flex=f.dur,_.style.height=nE[f.tipo]+"px",_})),g=ke([Ce(u,2.2),D("b",{textContent:m.replace(/^\D+/,"")}),D("span",{className:"per"},...[1,2,3].map(f=>{let _=Ce("perigo",2.6);return f>p&&_.classList.add("off"),_})),v,D("span",{className:"rot",textContent:S(u)})],()=>{O.rota=u,st(),ur()},"",{pressed:String(O.rota===u),label:`${S(u)}: ${m}, ${S("perigo"+p)}. ${S(u+".d")}`});return g.title=S(u+".d"),g}))),c.push(D("div",{className:"dupla"},xt(ao("nave",O.nave),Zi(O.nave),()=>{C.deOnde="mapa",C.ir("hangar")},"bnave",{label:`${S("nave")}: ${Zi(O.nave)}. ${S("trocar.nave")}`}),B0(ur)))),ee("mapa-painel").replaceChildren(D("div",{className:"rola"},...c),...r>1?[D("div",{className:"pe"},O.modo==="calmo"&&D("p",{className:"regra-kids",title:S("kids.regra")},D("span",{textContent:S("kids.curta")})),ke([Ce("voar",2.4),D("span",{textContent:S("partir")})],()=>C.voar({tipo:"trav",id:e.id,rota:O.rota}),"ir"))]:[])}function z0(){let e=innerWidth,t=innerHeight,a=ee("nos").children;for(let i=0;i<a.length;i++){let r=C.mapa.naTela(i,e,t),s=r.z<1&&r.x>20&&r.x<e*.53&&r.y>0&&r.y<t-90;a[i].style.visibility=s?"":"hidden",s&&(a[i].style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px)`)}}async function C0(e,t){let a=await ni.comprar(e);a==="ok"?(li(),t()):a!=="saiu"&&Hr(D("h2",{textContent:S("loja"),tabIndex:-1}),Ei(S(a==="espera"?"loja.espera":"loja.falhou"),a==="espera"?"calma":"triste",72),ke(S("fechar"),li,"ir"))}function G0(e,t,a,i,...r){if(!ni.demo&&!r.length)return C0(t,i);Hr(D("h2",{textContent:ni.demo?S("demo.t"):e,tabIndex:-1}),D("p",{textContent:`${e}, ${ni.preco(t)||Ci(a)}`}),...r,ni.demo&&Ei(S("demo.d"),"calma",r.length?44:72),D("div",{className:"par"},ke(S("fechar"),li),ke(ni.demo?S("demo.ok"):S("comprar",{x:ni.preco(t)||Ci(a)}),()=>C0(t,i),"ir")))}var oE=e=>{let t=eo();G0(S("pacote.t",{x:t.length}),yr.id,+yr.via.slice(5),e,D("p",{className:"mini",textContent:S("pacote.d",{x:Ci(Hd())})}),D("div",{className:"vitrine"},...t.map(a=>{let i=Qu(a);return i.title=Yi(a),$r(a)==="acab"&&C.hangar.bolas(zs(O.pintura)).then(r=>{i.style.backgroundImage=`url(${r})`}),i})))},cr="naves",Wi=null,L0=e=>{let[t,a]=e.via.split(":");return t==="prisma"?S("prismas",{x:a}):t==="loja"?Ci(+a):t==="mem"?S("via.mem",{x:S("c."+ga.find(i=>i.mem===a).id)}):t==="des"?S("via.des",{x:S("d."+a)}):t==="noite"?S("via.noite",{x:a,a:ro()}):t==="fim"?a==="qualquer"?S("via.qualquer"):S("via.fim",{x:S("p."+a)}):""},P0=e=>{let[t,a]=e.via.split(":");return D("span",{className:"selo "+t},Ce({prisma:"prisma",loja:"loja",mem:a,des:"desafios",fim:"final",noite:"noite"}[t]||"certo",2.2),t==="prisma"||t==="noite"?a:t==="loja"?Ci(+a).replace(/^\D+/,""):"")},Qu=e=>{let t=$r(e);if(t==="rastro")return jd(e);if(t==="pint")return ao("pint",e.id);let a=D("i",{className:"bola"});return a.style.backgroundPosition=`${e.ac%5*25}% ${(e.ac/5|0)*50}%`,a},lE=e=>!_t||["base","prisma"].includes(e.via.split(":")[0])||Kr.some(t=>e.via==="mem:"+t.mem),N0=e=>qd(e,O,O.tudo);function Vr(){let e=Wi&&$r(Wi),t=qs(e==="pint"?Wi:void 0,e==="acab"?Wi:void 0),a=e==="rastro"?Wi:Mr(O.rastro);C.hangar.mostrar(O.nave,{...Pa()},t,a)}function dr(){let e=ee("hangar-painel"),t=e.querySelector(".rola"),a=t&&t.dataset.aba===cr?t.scrollTop:0;ee("hangar").querySelector(".fora")||ee("hangar").append(D("div",{className:"fora"},ke([Ce("volta",2.6)],()=>C.ir(C.deOnde||"inicio"),"volta",{label:S("voltar")})));let i=D("div",{className:"abas",aria:{role:"tablist"}},...["naves","pinturas","acab","rastros"].map(c=>xt(c,S(c),()=>{cr=c,Wi=null,Vr(),dr()},"",{role:"tab",selected:String(cr===c)}))),r=D("p",{className:"carteira",aria:{label:S("prismas",{x:yt(O.prismas)})}},Ce("prisma",2.2),D("b",{textContent:yt(O.prismas)})),s=[],n=[],o;if(cr==="naves"){let c=Pa(),h=O.nave==="custom",u=rc.reduce((p,m)=>p+c[m],0),d=C.antes&&C.antes!==O.nave?Pa(C.antes):null;o=Zi(O.nave),s.push(D("div",{className:"escolhas"},...Ji.map(p=>xt(ao("nave",p.id),Zi(p.id),()=>{O.nave!==p.id&&(C.antes=O.nave),O.nave=p.id,st(),Vr(),dr()},"",{pressed:String(O.nave===p.id)})))),s.push(Ei(S("n."+O.nave,{x:R.pontosNave-u}),"calma",46)),s.push(D("div",{className:"notas"},...rc.map(p=>{let m=c[p],v=D("div",{className:"pips",aria:{role:"img",label:`${S("k."+p)}: ${S("de5",{x:m})}${d?`. ${Zi(C.antes)}: ${d[p]}`:""}`}},...[1,2,3,4,5].map(f=>D("i",{className:(f<=m?"on":"")+(d&&f===d[p]?" ant":"")}))),g=D("span",{className:"ni",title:S("k."+p)},Ce(p,2),D("span",{className:"rot",textContent:S("k."+p)}));return D("div",{className:"nota"},g,v,h?D("div",{className:"mm"},...[-1,1].map(f=>{let _=ke([Ce(f>0?"mais":"menos",2.6)],()=>{O.custom[p]+=f,st(),dr(),clearTimeout(C.tv),C.tv=setTimeout(Vr,250)},"",{label:`${S("k."+p)} ${f>0?"+":"\u2212"}`});return _.disabled=f>0?m>=5||u>=R.pontosNave:m<=1,_})):D("b",{textContent:m}))}))),h?s.push(D("div",{className:"escolhas cinco"},...Ud.map(([p])=>xt(p,S("l."+p),()=>{O.laserCustom=p,st(),dr()},"",{pressed:String(O.laserCustom===p)})))):s.push(D("p",{className:"ilaser"},Ce(Yr(),2.2),D("span",{textContent:S("l."+Yr())})))}else{let c={pinturas:oc,acab:Qn,rastros:lc}[cr].filter(lE),h={pinturas:"pintura",acab:"acab",rastros:"rastro"}[cr],u=Wi||c.find(p=>p.id===O[h])||c[0],d=zs(O.pintura);if(o=Yi(u),cr==="acab"&&C.hangar.bolas(d).then(p=>e.querySelectorAll(".bola").forEach(m=>{m.style.backgroundImage=`url(${p})`})),s.push(D("div",{className:"amostras"},...c.map(p=>{let m=N0(p),v=ke([Qu(p),m?p.id===O[h]?D("span",{className:"selo uso"},Ce("certo",3)):null:P0(p)],()=>{Wi=p,m&&(O[h]=p.id,st()),Vr(),dr()},"amostra"+(m?"":" sem"),{pressed:String(p===u),label:`${Yi(p)}${p.id===O[h]?`, ${S("emuso")}`:m?"":`, ${L0(p)}`}`});return v.title=Yi(p),v}))),!N0(u)){let[p,m]=u.via.split(":"),v=to(u),g=()=>{O[h]=u.id,st(),C.som.sfx("vence"),Vr(),dr()},f;p==="prisma"?(f=ke([Ce("prisma",2.2),D("span",{textContent:O.prismas>=+m?m:S("faltam",{x:m-O.prismas})})],()=>{O.prismas-=+m,O.tem.push(v),g()},"ir",{label:S("trocar.por",{x:m})}),f.disabled=O.prismas<+m):p==="loja"?f=D("div",{className:"par"},ke([Ce("loja",2.2),D("span",{textContent:ni.preco(v)||Ci(+m)})],()=>G0(Yi(u),v,+m,g),"ir",{label:S("comprar",{x:Ci(+m)})}),ke([Ce("pacote",2),D("span",{textContent:`${S("pacote")} ${ni.preco(yr.id)||Ci(+yr.via.slice(5))}`})],()=>oE(g),"pct")):f=D("p",{className:"trancada"},P0(u),D("span",{textContent:L0(u)})),n.push(D("div",{className:"preco"},f))}s.push(D("p",{className:"mini",textContent:S("soaparencia")}),!_t&&xt("restaurar",S("restaurar"),async p=>{let m=p.target.closest("button"),v=await ni.restaurar();m.querySelector(".rot").textContent=S("restaurado",{x:v})},"mudo com"))}let l=D("div",{className:"rola"},...s);l.dataset.aba=cr,e.replaceChildren(D("div",{className:"topo"},D("h2",{textContent:o,tabIndex:-1}),r),i,l,...n),l.scrollTop=a}var V0=()=>{Wi=null},hr=null;function ed(){let e=ee("diario");hr||(hr=C.verMem||O.ultima&&_r(O.ultima)||ga[0]),C.verMem&&(hr=C.verMem,C.verMem=null);let t=hr.mem,a=t&&O.memorias[t],i=D("div",{className:"rola memorias"},...Si.slice(0,_t?1:5).map((s,n)=>D("div",{},D("span",{title:S("r."+s),aria:{role:"img",label:S("r."+s)}},Ce(s)),...ga.slice(n*6,n*6+(_t?Fd:6)).map(o=>{let l=O.memorias[o.mem]?o.mem:null;return ke([Ce(l||".",l?1.7:4)],()=>{hr=o,ed()},`m${uc(o)}`,{pressed:String(o===hr),label:l?Ea(o):S("c.nova")})})))),r=D("div",{className:"rola vidro"},D("h3",{},Ce(a?t:"memoria",1.7),D("span",{textContent:a?Ea(hr):S("c.nova")}),a&&$i(O.memorias[t]===2?"feliz":"calma",56)));if(a){let s=O.memorias[t]===2;r.append(D("div",{className:"trecho-mem"},...[0,1,2,3].map(n=>s||n<2?D("p",{textContent:S(`q.${t}.${n}`)}):D("p",{className:"perdida",textContent:n===2?S("mem.perdida"):"\u2026"}))),ke([Ce("repetir",2.2),D("span",{textContent:S("mem.rever")})],()=>{C.escolhida=hr.id,C.ir("mapa")}))}else r.append(Ei(S("mem.dica"),"atenta",96));for(let s of O.finais)r.append(D("p",{className:"ganhou",textContent:S("final.t",{x:S("p."+s)})}));e.replaceChildren(Bn("diario",S("diario"),C.deOnde||"inicio",D("b",{className:"placar",textContent:`${Object.keys(O.memorias).length}/30`,aria:{label:S("mem.conta",{a:Object.keys(O.memorias).length})}})),D("div",{className:"duas"},i,r))}var cE=e=>{C.verMem=e,C.ir("diario")},hE={silencio:"calado",raspao:"raspao",leve:"brisa",cacada:"laser",quinta:"motor"},H0=(e,t)=>S("u."+(e.conta||"pontos"),{x:yt(t)}),Wl="desafios";function td(){if(Wl!=="desafios"){ee("desafios").replaceChildren(Bn("desafios",S("desafios"),"inicio",D0()),D("div",{className:"rola"},...Wl==="medalhas"?uE():pE()));return}let e=O.tudo||hc("p1");ee("desafios").replaceChildren(Bn("desafios",S("desafios"),"inicio",D0()),e?D("div",{className:"rola"},D("div",{className:"lista"},...xr.map(t=>{let a=O.desafios[t.id];return D("div",{className:"item vidro"},Ce(hE[t.id],1.7),D("div",{},D("h3",{textContent:S("d."+t.id)}),D("p",{textContent:S(`d.${t.id}.d`)}),D("div",{className:"metas",aria:{label:S("meta",{x:t.meta.map(yt).join(", ")})}},...t.meta.map((i,r)=>D("span",{className:r<(O.estrelas[t.id]||0)?"on":""},F0(r<(O.estrelas[t.id]||0)),yt(i)))),a!==void 0&&D("p",{className:"mini",textContent:H0(t,a)})),ke([Ce("voar",2.6)],()=>C.voar({tipo:"des",id:t.id}),"ir",{label:`${S("voar")}: ${S("d."+t.id)}`}))}))):Ei(S("d.abre"),"atenta",96))}var D0=()=>D("div",{className:"seg abas-d",aria:{role:"group",label:S("desafios")}},...[["desafios","desafios"],["medalhas","medalha"],["piloto","naves"]].map(([e,t])=>xt(t,S(e),()=>{Wl=e,td()},"",{pressed:String(Wl===e)}))),uE=()=>[D("p",{className:"mini",textContent:S("md.conta",{a:kl().length,b:Ol.length})}),D("ul",{className:"medalhas"},...Ol.map(e=>{let t=e.tem(),a=t>=e.meta;return D("li",{className:"vidro"+(a?" on":""),aria:{label:`${S("md."+e.id)}. ${S(`md.${e.id}.d`)} ${a?S("md.ganha"):`${yt(t)}/${yt(e.meta)}`}`}},D("div",{className:"md-i"},Ce(e.ic,1.8)),D("b",{textContent:S("md."+e.id)}),D("span",{textContent:S(`md.${e.id}.d`)}),a?Ce("certo",2.6):D("i",{className:"barra"},D("i",{style:`width:${100*t/e.meta}%`})),!a&&D("em",{textContent:`${yt(t)}/${yt(e.meta)}`}))}))],dE=e=>e<3600?`${Math.round(e/60)} min`:`${Math.floor(e/3600)} h ${Math.round(e%3600/60)}`,pE=()=>{let e=O.piloto;return[D("p",{className:"mini",textContent:S(e.voos?"pl.so":"pl.vazio")}),D("ul",{className:"dados vidro piloto"},Ft("voar",yt(e.voos),S("pl.voos")),Ft("tempo",dE(e.tempo),S("pl.tempo")),Ft("longa",`${yt(Math.round(e.dist/100)/10)} km`,S("pl.dist")),Ft("escudo",yt(e.ilesos),S("pl.ilesos")),Ft("batidas",yt(e.batidas),S("fim.batidas")),Ft("gota",yt(e.colhidas),S("gota")),Ft("trilhas",yt(e.seq),S("fim.seq")),Ft("raspao",yt(e.raspadas),S("pl.rasp")),Ft("laser",yt(e.abatidos),S("pl.alvos")),Ft("dobra",yt(e.dobras),S("fim.dobras")),Ft("noite",ro(),S("noite")),Ft("memoria",`${pc()}/${Ri.length}`,S("pl.mem")))]};function q0(){let e=cp(),t=oo(),a=O.dia&&O.dia.d===t?O.dia:null,i=Object.keys(ui()).length,r=new Date().toLocaleDateString(document.documentElement.lang,{day:"numeric",month:"long"});ee("dia").replaceChildren(Bn("dia",S("dia"),"inicio"),D("div",{className:"corpo vidro"},D("p",{className:"grande",textContent:r}),Ei(S("dia.d"),"",84),e?a?D("ul",{className:"dados"},Ft("pontos",yt(a.p),S("fim.pontos")),Ft("tempo",S("u.tempo",{x:Math.round(a.t)}),S("fim.tempo"))):D("p",{textContent:S("dia.nunca")}):D("p",{className:"trancada"},Ce("cadeado"),D("span",{textContent:S("dia.abre")})),i>0&&D("p",{className:"mini",textContent:S("dia.oficina")}),e&&ke([Ce("voar",2.4),D("span",{textContent:a?S("dia.fan"):S("partir")})],()=>C.voar({tipo:"dia"}),"ir")))}var U0=()=>D("div",{className:"op"},D("div",{},D("b",{textContent:S("j.medir")}),D("p",{className:"mini",textContent:S("j.medir.d")})),ke(S("j.medir.b"),async e=>{let t=e.target;try{await navigator.clipboard.writeText(Ju()),t.textContent=S("j.copiado")}catch{}})),kn="controle";function Xl(){let e=ee("ajustes"),t=h=>{st(),C.aplicar(h),Xl()},a=[[!0,S("sim")],[!1,S("nao")]],i=(h,u,d)=>D("div",{className:u.children.length>2?"op":"op lado"},D("div",{},D("b",{textContent:h}),d&&D("p",{className:"mini",textContent:d})),u),r=(h,u,d,p)=>i(u,rE(d,O[h],m=>{O[h]=m,t(h)},u),p),s=h=>{let u=D("input",{type:"range",min:0,max:1,step:.05,value:O.vol[h],aria:{label:S("j.v."+h)}});return u.oninput=()=>{O.vol[h]=+u.value,C.som.volumes(),st()},u.onchange=()=>{C.som.unlock(),h==="perigos"?C.som.perigo(0,.6):h==="lume"?Qt("t.fim",S("t.fim")):h!=="musica"&&C.som.sfx("cell")},i(S("j.v."+h),u)},n={controle:()=>[r("dif",S("j.dif"),Wd.map(h=>[h,S("j.dif."+h)]),!_t&&S("j.dif.d")),C.TOQUE&&!_t&&r("controle",S("j.mover"),[["inclinar",S("j.mover.i")],["botoes",S("j.mover.b")]]),C.TOQUE&&O.controle!=="botoes"&&r("faixa",S("j.faixa"),[["leve",S("j.leve")],["normal",S("j.normal")],["ampla",S("j.ampla")]]),r("auto",S("j.auto"),a),C.TOQUE&&r("lados",S("j.lados"),a),r("cabine",S("j.camera"),[[!1,S("j.fora")],[!0,S("j.dentro")]]),r("guia",S("j.guia"),[["auto",S("j.guia.a")],["sempre",S("sempre")],["nunca",S("nunca")]]),!C.TOQUE&&D("p",{className:"mini",textContent:S("t.teclas")}),C.deOnde!=="pausa"&&ke(S("j.tutorial"),()=>C.primeiroVoo(O.controle||"botoes"))],visao:()=>[i(S("j.idioma"),D("div",{className:"seg muitos"},...ap.map(h=>ke({pt:"Portugu\xEAs",en:"English",es:"Espa\xF1ol",zh:"\u4E2D\u6587"}[h],async()=>{O.idioma=h,await Vs(h),t("idioma")},"",{pressed:String(O.idioma===h)})))),r("nomes",S("j.nomes"),a,S("j.nomes.d")),r("letra",S("j.letra"),[[0,S("j.p")],[1,S("j.m")],[2,S("j.g")]]),r("quieto",S("j.quieto"),a),r("formulas",S("j.formulas"),[[!0,S("j.formulas.s")],[!1,S("j.formulas.n")]]),r("qualidade",S("j.qualidade"),[["auto",S("j.qa")],["baixa",S("j.baixa")],["media",S("j.medio")],["alta",S("j.alta")]])],som:()=>[...["geral","musica","efeitos","perigos","lume"].map(s),r("vibra",S("j.vibra"),a)],lume:()=>[r("dicas",S("j.dicas"),[["sugere",S("j.sugere")],["troca",S("j.troca")],["nao",S("j.desl")]],S("j.dicas.d")),Ei(S("quem"),"feliz",110)],dados:()=>{let h=D("textarea",{rows:2,placeholder:S("j.cola.d"),spellcheck:!1,aria:{label:S("j.cola")}}),u=D("p",{className:"mini",aria:{role:"status"}});return[D("p",{textContent:S("j.privado")}),..._t?[]:[D("div",{className:"par"},ke(S("j.copia"),async()=>{h.value=np();try{await navigator.clipboard.writeText(h.value),u.textContent=S("j.copiado")}catch{h.select()}}),ke(S("j.cola"),async()=>{let d=op(h.value);u.textContent=S(d?"j.trouxe":"j.invalido"),d&&(await Vs(O.idioma),C.aplicar())})),h,u,D("div",{className:"op"},D("div",{},D("b",{textContent:S("j.play")}),D("p",{className:"mini",textContent:S("j.play.d")})))],ke(S("j.apagar"),()=>Hr(D("h2",{textContent:S("j.apagar")}),D("p",{textContent:S("j.apagar.d")}),D("div",{className:"par"},ke(S("fechar"),li),ke(S("j.apagar.s"),()=>{sp(),li(),C.aplicar(),C.ir("inicio")})))),!rp&&D("p",{className:"mini",textContent:"localStorage \u2715"})]},avaliar:()=>[r("amostra",S("j.amostra"),[[!0,S("j.amostra.s")],[!1,S("j.amostra.n")]]),r("tudo",S("j.tudo"),a),i(S("j.oficina"),ke(S("j.oficina"),()=>C.ir("oficina")),S("j.oficina.d")),U0(),D("div",{className:"op"},D("pre",{textContent:Ju()}))],sobre:()=>[D("p",{textContent:S("cred")}),C.deOnde!=="pausa"&&ke(S("ab.rever"),()=>C.ir("abertura")),(cc||_t)&&U0(),D("p",{className:"mini",textContent:Zn+(_t?` \xB7 ${S("dm.t")}`:"")}),D("a",{href:"licencas.txt",target:"_blank",textContent:"licencas.txt"})]},o=e.querySelector(".rola"),l=o&&o.dataset.aba===kn?o.scrollTop:0,c=D("div",{className:"rola vidro"},...n[kn]());c.dataset.aba=kn,e.replaceChildren(Bn("ajustes",S("ajustes"),C.deOnde==="pausa"?"pausa":"inicio"),D("div",{className:"aj"},D("nav",{},...Object.keys(n).filter(h=>h!=="avaliar"||!(cc||_t)).map(h=>ke([Ce(h,2),D("span",{textContent:S("j."+h)})],()=>{kn=h,Xl()},"",{pressed:String(h===kn)}))),c)),c.scrollTop=l}var fE=()=>Hr(D("h2",{textContent:S("ajuda"),tabIndex:-1}),D("ul",{className:"glossario"},...[["escudo","k.escudo"],["vida","k.vida"],["bateria","bateria"],["motor","marcha"],["gota","gota"],["raspao","raspao"],["prisma","prisma"],["dobra","dobra"]].map(([e,t])=>D("li",{},Ce(e,2),D("div",{},D("b",{textContent:S(t)}),D("span",{textContent:S("aj."+(e==="motor"?"marcha":e))})))),...["brisa","abrigo","lanca"].map(e=>D("li",{},Ce(e,2),D("div",{},D("b",{textContent:S(e)}),D("span",{textContent:`${S(e+".d")}, ${S("ac.max",{x:R[e+"Marcha"]})}.`}))))),ke(S("fechar"),li,"ir"));function Kl(){let e=C.V||{},t=O.controle==="botoes";ee("pausa").replaceChildren(D("div",{className:"vidro"},D("div",{className:"diz"},$i("calma",72),D("h2",{textContent:S("pausa"),tabIndex:-1})),ke([Ce("voar",2.4),D("span",{textContent:S("retomar")})],()=>C.retomarVoo(),"ir"),D("div",{className:"grade"},C.TOQUE&&!_t&&!t&&xt("centro",S("centro"),()=>{C.inc.calibrar(),C.retomarVoo()}),C.TOQUE&&!_t&&xt(t?"botoes":"inclinar",S(t?"mover.b":"mover.i"),async()=>{O.controle=t?"inclinar":"botoes",st(),await C.aplicar("controle"),Kl()}),xt(O.cabine?"dentro":"fora",S("j.camera"),()=>{C.camera(),Kl()}),e.tipo==="des"||e.tipo==="dia"?xt("repetir",S("recomecar"),()=>C.voar(e)):null,xt("ajustes",S("ajustes"),()=>{C.deOnde="pausa",C.ir("ajustes")}),xt("sobre",S("ajuda"),fE),xt("sair",S("sair"),()=>C.sair()))))}var mE=()=>Hr(D("h2",{textContent:S("dm.fim"),tabIndex:-1}),Ei(S("dm.fim.d"),"feliz",92),D("div",{className:"par"},ke(S("hangar"),()=>{C.deOnde="mapa",C.ir("hangar")}),ke(S("mapa"),()=>C.ir("mapa"),"ir")));function ad(e){let{S:t,V:a,novas:i,recorde:r}=e,s=t.fim==="chegou",n=ee("fim");if(!s){n.replaceChildren(D("div",{className:"vidro"},D("h2",{textContent:S("fim.avaria"),tabIndex:-1}),Ei(S("fim.avaria.d"),"triste",92),ke([Ce("repetir",2.4),D("span",{textContent:S("fim.tentar")})],()=>C.tentarDeNovo(!1),"ir"),D("div",{className:"grade com"},a.tipo==="trav"&&xt("calmo",S("fim.calmo"),()=>C.tentarDeNovo(!0),"kids"),a.tipo!=="trav"&&xt("repetir",S("recomecar"),()=>C.voar(a)),xt("sair",S("sair"),()=>C.sair()))));return}let o=a.tv,l=Math.round(t.t),c=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`,h=a.tipo==="trav"&&(_t?Kr.find(d=>!hc(d.id)):Kr[Kr.indexOf(o)+1]),u=a.tipo!=="trav"?ke([Ce("repetir",2.4),D("span",{textContent:S("recomecar")})],()=>C.voar(a),"ir"):h?ke([Ce("proximo",2.4),D("span",{textContent:Ea(h)})],()=>{C.escolhida=h.id,C.ir("mapa")},"ir",{label:`${S("fim.proximo")}: ${Ea(h)}`}):_t?ke([Ce("final",2.2),D("span",{textContent:S("dm.fim")})],mE,"ir"):ke([Ce("mapa",2.2),D("span",{textContent:S("mapa")})],()=>C.ir("mapa"),"ir");n.replaceChildren(D("div",{className:"res vidro"},D("div",{className:"res-a"},D("h2",{textContent:a.titulo,tabIndex:-1}),D("div",{className:"diz"},$i(e.estrelas>1?"feliz":"calma",92),t.calmo?D("p",{className:"regra-kids"},Ce("calmo",2.2),D("span",{textContent:S("kids.fim")})):O0(e.estrelas)),a.tipo==="trav"&&!t.calmo&&e.estrelas<3&&D("p",{className:"mini",textContent:t.retomadas?S("falta.parou"):S("falta.batidas",{n:Cc(t),b:t.batidas})}),D("p",{className:"total"+(r?" rec":""),aria:{label:`${S(t.calmo?"kids.pts":"fim.pontos")}: ${yt(t.pontos)}${r?`, ${S("fim.recorde")}`:""}`}},yt(t.pontos),r&&Ce("recorde",2.4)),a.des&&D("p",{textContent:H0(a.des,e.valor)}),t.memFeita&&D("p",{className:"ouvida"},Ce(a.mem,1.9),D("span",{textContent:S(t.memFeita.inteira?"c.inteira":"c.parte")})),...gE(i,e.medalhas||[])),D("div",{className:"res-b"},D("ul",{className:"dados"},Ft("tempo",c,S("fim.tempo")),Ft("batidas",t.batidas,S("fim.batidas")),Ft("gota",t.melhorSeq,S("fim.seq")),Ft("raspao",t.melhorCombo>1?"\xD7"+t.melhorCombo:t.raspadas,S("fim.raspoes")),Ft("bateria",t.sobra+"%",S("fim.sobra")),Ft("dobra",t.dobras,S("fim.dobras")),a.tipo==="trav"&&!t.calmo&&Ft("adapta",tp(t.maestro.nivel)+"/5",S("fim.nivel"))),u,D("div",{className:"grade"},t.memFeita&&xt("diario",S("j.verdiario"),()=>{C.deOnde="inicio",cE(o)}),xt("compartilhar",S("compartilhar"),()=>vE(e)),a.tipo==="trav"&&xt("repetir",S("recomecar"),()=>C.voar(a)),xt(a.tipo==="trav"?"casa":"volta",S("voltar"),()=>C.ir(a.tipo==="des"?"desafios":a.tipo==="dia"?"dia":"inicio"))))))}var gE=(e,t)=>{let a=[...e.map(i=>[$r(i)==="acab"?Ce("acab",1.8):Qu(i),S("fim.liberou",{x:Yi(i)})]),...t.map(i=>[Ce(i.ic,1.8),S("md.nova",{x:S("md."+i.id)})])];return a.length<3?a.map(([i,r])=>D("p",{className:"ganhou"},i,D("span",{textContent:r}))):[D("ul",{className:"ganhos",aria:{label:S("fim.ganhos",{x:a.length})}},...a.map(([i,r])=>{let s=D("li",{tabIndex:0,aria:{label:r}},i);return s.dataset.nome=r,s})),D("p",{className:"ganhou",aria:{hidden:!0},textContent:S("fim.ganhos",{x:a.length})})]};async function vE(e){let{imagem:t}=await import("./compartilhar-S2AQ5XEM.js"),{S:a,V:i}=e,r=await t({titulo:i.titulo,linha:i.linha,pontos:a.pontos,estrelas:e.estrelas,cena:e.cena}),s=S("comp.texto",{x:i.titulo});if(await v0(r,s))return;let n=URL.createObjectURL(r);Hr(D("h2",{textContent:S("comp.salvo")}),D("img",{src:n,alt:s}),D("div",{className:"par"},ke(S("fechar"),()=>{li(),URL.revokeObjectURL(n)}),D("a",{href:n,download:"tuneis-siderais.jpg",textContent:S("comp.baixar")})))}function j0(e,t){let a=pc()===Ri.length,i=e==="acender"?"fa":"fs",r=[i+".0",i+(a?".1":".1p"),i+".2",i+".3"],s=ee("final"),n=C.vezFinal={};s.classList.remove("ja"),s.onclick=()=>s.classList.add("ja");let o=r.map(h=>D("p",{textContent:S(h)})),l=D("div",{className:"depois"},O.finais.length<2&&D("p",{className:"mini",textContent:S("final.outro")}),ke([Ce("voar",2.4),D("span",{textContent:S("continuar")})],()=>{C.vezFinal=null,ad(t),C.ir("fim")},"ir"));s.replaceChildren(D("div",{},D("div",{className:"diz"},$i(e==="acender"?"feliz":"calma",64),D("h2",{textContent:S("final.t",{x:S("p."+e)}),tabIndex:-1})),D("div",{className:"falas"},...o),l));let c=h=>{if(C.vezFinal!==n||ee("final").hidden)return;if(h>=r.length){l.classList.add("on");return}o[h].classList.add("on");let u=s.classList.contains("ja")?0:Qt(r[h],S(r[h]),2);setTimeout(()=>c(h+1),s.classList.contains("ja")?0:Math.max(3e3,u*1e3+700))};setTimeout(()=>c(0),300)}_t||mp();nc();C.TOQUE=matchMedia("(pointer: coarse)").matches;C.som=new Dl;C.som.vol=O.vol;C.inc=new bo(ee("arrasto"));C.M=new El(ee("cv"));C.T=new Cl(C.M);C.hangar=new Ll(C.M);C.mapa=new Pl(C.M);var{som:de,inc:Ht,M:Pt,T:Re}=C,bE=(e,t)=>{let a=document.createElement("div");return a.innerHTML=`<svg viewBox="${e}" aria-hidden="true">${t}</svg>`,a.firstChild},Hn=C.ab=new Fl(Pt),lt="",Ot=null,qa=0,ud=9,Gn=0,jn=0,dd=0,pd=0,fd=0;for(let e of document.querySelectorAll("[data-voo]"))e.append(Ce(e.dataset.voo,2.2),D("sup",{textContent:R[e.dataset.voo+"Marcha"]}),D("span",{className:"rot"}));ee("b-pausa").append(Ce("pausa",2.8));ee("h-bat").prepend(Ce("bateria",2));document.querySelector(".sq-i").append(Ce("gota",2.2));C.camera=()=>{O.cabine=!O.cabine,O.viuCabine=9,st(),C.aplicar(),C.som.sfx("sobe")};function _E(){ee("b-camera").replaceChildren(Ce(O.cabine?"fora":"dentro",2))}C.aplicar=async e=>{let t=document.documentElement.classList;t.toggle("letra1",O.letra===1),t.toggle("letra2",O.letra===2),t.toggle("quieto",O.quieto),t.toggle("nomes",O.nomes||O.letra===2),_E(),tf(),document.documentElement.style.setProperty("--bt",R.botaoTam),ee("jogo").style.setProperty("--bo",R.botaoOpaco),Ht.usarSensor=O.controle!=="botoes",Ht.faixa=O.faixa,Re.calmo=O.quieto,Re.cabine=O.cabine,de.vol=O.vol,de.volumes(),ee("jogo").classList.toggle("trocado",O.lados),ee("nivel").hidden=!R.verNivel,ee("h-pontos").hidden=!R.verPontos,document.querySelectorAll("[data-voo]").forEach(a=>{a.style.setProperty("--cm",R[wr[a.dataset.voo].cor]),a.querySelector(".rot").textContent=S(a.dataset.voo),a.querySelector("sup").textContent=R[a.dataset.voo+"Marcha"],a.setAttribute("aria-label",`${S("modo",{x:S(a.dataset.voo)})}: ${S(a.dataset.voo+".d")}, ${S("ac.max",{x:R[a.dataset.voo+"Marcha"]})}`)}),C.S&&(C.S.semLume=O.dicas==="nao"||!!C.S.tut,C.S.auto=O.auto);for(let[a,i]of[["h-escudo","k.escudo"],["h-vida","k.vida"],["h-bat","bateria"],["h-pontos","fim.pontos"],["h-marcha","marcha"],["b-laser","laser"],["b-camera","j.camera"],["b-pausa","pausa"]])ee(a).dataset.nome=S(i);document.querySelectorAll("[data-voo]").forEach(a=>{a.dataset.nome=S(a.dataset.voo)}),Pt.auto=O.qualidade==="auto",Pt.auto?e==="qualidade"&&Pt.mudarNivel("media"):Pt.mudarNivel(O.qualidade),Pt.tamanho(),Xn(),e==="controle"&&O.controle==="inclinar"&&(await Ht.ligar(),Ht.calibrar(),Xn())};var id={inicio:Zu,mapa:ur,hangar:dr,diario:ed,desafios:td,dia:q0,ajustes:Xl,pausa:Kl,fim:null,final:null,jogo:null,oficina:null,abertura:null};C.ir=async e=>{["inicio","mapa","hangar","diario","desafios","dia"].includes(e)&&(C.S=null);let t=lt;if(t==="jogo"&&e!=="jogo"&&Q0(),t==="hangar"&&V0(),li(),e==="inicio"&&(C.deOnde="inicio"),e==="mapa"&&!C.mapa.ok||e==="hangar"&&!C.hangar.ok)try{await Wn(C[e].abrir())}catch{return Yl(()=>C.ir(e))}if(e==="abertura")try{await Wn(Hn.abrir())}catch(i){return console.warn(i),C.ir("inicio")}t==="abertura"&&Hn.solta(),lt=e;for(let i in id)ee(i).hidden=!(i===e||i==="jogo"&&(e==="pausa"||e==="fim"));id[e]&&id[e](),ee("jogo").inert=e!=="jogo",ee("jogo").style.visibility=e==="fim"?"hidden":"",e==="mapa"&&(C.mapa.foco=t==="mapa"?C.mapa.foco:C.mapa.alvo),e==="hangar"&&Vr(),e==="oficina"&&UE(),e==="abertura"&&(O.abertura=!0,st(),Hn.comecar(()=>C.ir(t==="ajustes"?"ajustes":"inicio")),K0()),(e==="inicio"||e==="dia"||e==="desafios"||e==="diario")&&K0(),!C.S&&e!=="jogo"&&de.tocar(e==="hangar"?"emo_hangar":e==="abertura"?"emo_noite":"lume"),e!=="jogo"&&(de.dobra(null),de.motor(0,!1),de.feixe(!1),ju(!1)),Sr(),setTimeout(()=>{lt===e&&!ee(e).hidden&&!(e==="jogo"&&C.S&&C.S.tut)&&Yp(ee(e),e)},e==="jogo"?60:420),Pt.tamanho();let a=ee(e).querySelector("h2,h1");a&&e!=="jogo"&&(a.tabIndex=-1,a.focus({preventScroll:!0}))};C.voltar=()=>ee("janela").open?(li(),!0):lt==="abertura"?(Hn.sair(),!0):lt==="jogo"?(C.S&&C.S.tut?Hl(!1):xd(),!0):lt==="pausa"?(C.retomarVoo(),!0):lt==="ajustes"?(C.ir(C.deOnde==="pausa"?"pausa":"inicio"),!0):lt==="oficina"?(ee("of-fechar").click(),!0):lt==="fim"||lt==="final"?(C.sair(),!0):lt==="hangar"?(C.ir(C.deOnde||"inicio"),!0):lt!=="inicio"?(C.ir("inicio"),!0):!1;var ci=ee("espera"),W0=0;async function Wn(e){W0++;let t=setTimeout(()=>{ci.querySelector("p").textContent=S("carregando"),ci.classList.remove("fora")},160);try{return await e}finally{clearTimeout(t),--W0||ci.classList.add("fora")}}function Yl(e){var a;ci.classList.remove("fora");let t=ci.querySelector("p");t.textContent=S("erro.carrega")+" ",(a=ci.querySelector("button"))==null||a.remove(),ci.append(ke(S("tentar"),()=>{ci.querySelector("button").remove(),ci.classList.add("fora"),e()},"ir"))}var Zl=(e=O.nave)=>[e,{...Pa(e)},qs(),Mr(O.rastro),sc(e).tiro||R[e+"_tiro"]],xE=()=>"V"+(Math.random()*1e9|0),$0=e=>e==="calmo"?O.perfilKids:O.perfil,Y0=(e,t)=>{t.tipo==="trav"&&!e.maestro.fixo&&(O[e.calmo?"perfilKids":"perfil"]=ep(e))},_d=(e,t)=>e.tipo==="des"?"emo_desafio":e.tipo==="dia"?"emo_dia":t%2?e.toque?"perc_"+e.toque:e.regiao:e.noite?"emo_noite":e.regiao,ME=(e,t,a)=>{let i=e.trechos[a+1];return i?i.tipo==="encontro"?"enc_"+t.enc:i.tipo==="memoria"&&t.mem?"emo_memoria":_d(t,a+1):"emo_vitoria"},Z0=(e,t,a)=>{t.faixa=_d(t,a),de.tocar(t.faixa),de.prever(ME(e,t,a))};function yE(e){if(e.tipo==="des"){let i=e.des=xr.find(s=>s.id===e.id),r=xr.indexOf(i);return Object.assign(e,{regiao:Si[r],titulo:S("d."+i.id),linha:S("desafios"),nave:O.nave,modo:"aventura",dif:{jeito:"media"},R:{id:"des",trechos:i.rota.map(s=>({tipo:s,dur:28,haz:i.haz,posto:!1}))},semente:"desafio-"+i.id,regra:i.regra||null})}if(e.tipo==="dia"){let i=oo(),r=Li("dia~"+i),s=["denso","perigo","corrida","calmo"];return e.dia=i,Object.assign(e,{regiao:Si[r()*5|0],titulo:S("dia"),linha:i,nave:"prumo",modo:"aventura",R:{id:"dia",trechos:[0,1,2,3].map(()=>({tipo:s[r()*4|0],dur:26,haz:.22+r()*.3,posto:!1}))},semente:"dia-"+i,regra:null})}let t=e.tv=_r(e.id),a=e.noite=!!(e.noite??io());return Object.assign(e,{regiao:t.regiao,parede:kd(t,a),titulo:Ea(t)+(a?` \xB7 ${S("noite")}`:""),linha:`${S("r."+t.regiao)}, ${S(e.rota).toLowerCase()}, ${Zi(e.nave||O.nave)}`,nave:e.nave||O.nave,modo:e.modo||O.modo,amostra:e.amostra??O.amostra,R:Jr(t,e.rota,e.amostra??O.amostra,e.modo||O.modo,a),semente:e.semente||xE(),dif:{jeito:O.dif,perfil:e.ini!==void 0?{nivel:e.ini,vistos:0}:$0(e.modo||O.modo)},regra:null,enc:t.enc,mem:t.mem,toque:t.toque})}C.voar=async e=>{C.V=yE({...e,final:null});let t=C.V.nave,a=C.V.tipo==="dia"&&O.dia&&O.dia.d===C.V.dia?O.dia:null;Bl(),de.tocar(_d(C.V,0));try{await Wn(Promise.all([Re.comum().then(()=>Promise.all([Re.regiao(C.V.regiao,C.V.parede),Re.encontro(C.V.enc||null),Re.vestir(...Zl(t))])).then(()=>C.V.enc==="eco"||a?Re.fantasma(t,Pa(t)):null)]))}catch{return Yl(()=>C.voar(e))}let i=C.S=Qr({rota:C.V.R,notas:{...Pa(t)},modo:C.V.modo,semente:C.V.semente,laser:Yr(t),regiao:C.V.regiao,enc:C.V.enc||null,mem:C.V.mem||null,regra:C.V.regra,semDobra:C.V.tipo==="des",toque:C.V.toque||null,dif:C.V.dif||null,noite:!!C.V.noite});C.V.des&&C.V.des.voo&&(lo(i,C.V.des.voo),i.ev.length=0),i.semLume=O.dicas==="nao",i.auto=O.auto,C.V.fan=a,C.V.grav=[],C.V.oficina=Object.keys(ui()).length>0,C.V.antes=so().length?new Set(so()):new Set,ql(),Ai(),Ot=null,e.S?(qp(i,e.S),i.maestro.fixo||Object.assign(i.maestro,$0(C.V.modo))):e.tipo==="trav"&&(O.voo=null,st()),Z0(i,C.V,i.trecho),Ql(R.contagem,!0)};C.continuarVoo=()=>{let e=no();e&&C.voar({tipo:"trav",...e})};function TE(e){let t=C.V;t.tipo!=="trav"||e.fim||(O.voo={id:t.id,rota:t.rota,nave:t.nave,modo:t.modo,amostra:t.amostra,semente:t.semente,noite:t.noite,ini:e.maestro.ini,S:Hp(e)},Y0(e,t),st())}C.primeiroVoo=async e=>{de.unlock(),O.controle=e,st();let t=e==="inclinar"?Ht.ligar():null;Ht.usarSensor=e!=="botoes",Bl(),de.tocar("placas"),C.V={tipo:"tut",regiao:"placas"};try{await Wn(Re.comum().then(()=>Promise.all([Re.regiao("placas"),Re.encontro(null),Re.vestir(...Zl("prumo"))])))}catch{return Yl(()=>C.primeiroVoo(e))}let a=t?await t:!0;Ht.calibrar(),Ai(),Ot=null,E0(),Ql(1),a||zt(S("a.sensor"),4)};var md=!1;function Ql(e=R.contagem,t=!1){md=t,Re.cabine=O.cabine||t&&!C.S.tut,C.ir("jogo"),qa=e,ud=99,Gn=0,jn=0,ee("aviso").classList.remove("on"),ee("jogo").style.setProperty("--tiro",sc(C.S.tut?"prumo":C.V.nave).tiro||R.custom_tiro),Xn(),C.pintar(),ju(!0),de.resume(),!C.S.tut&&O.controle==="inclinar"&&!Ht.ouvindo&&C.TOQUE&&Ht.ligar().then(a=>{Ht.calibrar(),Xn(),a||zt(S("a.sensor"),4)})}C.retomarVoo=()=>{if(!C.S)return C.ir("inicio");de.resume(),Ql(R.contagem)};C.tentarDeNovo=e=>{let t=C.S;e&&(O.modo="calmo",st(),t.calmo=!0,t.modo="calmo",t.refaz=0,C.V.modo="calmo",O.voo&&(O.voo.modo="calmo",st())),jp(t),Ht.calibrar(),de.tocar(C.V.faixa),Ql(2)};C.sair=()=>{let e=C.V;C.S=null,de.resume(),Ai(),ql(),C.ir(e&&e.tipo==="des"?"desafios":e&&e.tipo==="dia"?"dia":e&&e.tipo==="trav"?"mapa":"inicio")};function xd(){lt!=="jogo"||!C.S||C.S.fim||(C.ir("pausa"),de.pause())}var qr=new Map,fr=new Set;function Xn(){let e=_t||C.TOQUE&&!Ht.temSensor();e!==C.comSetas&&(C.comSetas=e,ee("jogo").classList.toggle("setas",e),e||jr(null),Yu())}function jr(e,t){e===null?qr.clear():t?qr.set(e,t):qr.delete(e);let a=[...qr.values()];Ht.dir=Math.sign(a.reduce((i,r)=>i+r,0)),ee("b-esq").classList.toggle("on",a.includes(-1)),ee("b-dir").classList.toggle("on",a.includes(1))}var ks=()=>{Ht.fogo=fr.size>0,ee("b-laser").classList.toggle("on",Ht.fogo)};function Q0(){jr(null),fr.clear(),ks(),de.feixe(!1)}var Md=()=>lt==="jogo"&&C.S&&qa<=0&&!C.S.fim,Jl=e=>{Md()&&Sc(C.S,e)},ev=e=>{Md()&&lo(C.S,e)},Wr=(e,t)=>{e.addEventListener("pointerdown",a=>{a.preventDefault(),t(a)}),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("click",a=>{a.detail===0&&t(a)})};Wr(ee("b-laser"),e=>{e.pointerId===void 0||e.type==="click"?(fr.add("leitor"),setTimeout(()=>{fr.delete("leitor"),ks()},700)):fr.add(e.pointerId),ks()});for(let[e,t]of[["b-esq",-1],["b-dir",1]])Wr(ee(e),a=>{a.type==="click"?(jr("leitor",t),setTimeout(()=>jr("leitor",0),350)):jr(a.pointerId,t)});addEventListener("pointermove",e=>{if(!qr.has(e.pointerId))return;let t=ee("b-esq").getBoundingClientRect(),a=ee("b-dir").getBoundingClientRect(),i=e.clientX<(t.right+a.left)/2?-1:1;qr.get(e.pointerId)!==i&&jr(e.pointerId,i)});for(let e of["pointerup","pointercancel"])addEventListener(e,t=>{fr.delete(t.pointerId)&&ks(),qr.has(t.pointerId)&&jr(t.pointerId,0)});Wr(ee("b-mais"),()=>Jl(1));Wr(ee("b-menos"),()=>Jl(-1));document.querySelectorAll("[data-voo]").forEach(e=>Wr(e,()=>ev(e.dataset.voo)));Wr(ee("lume"),()=>yd());ee("b-pausa").onclick=xd;Wr(ee("b-camera"),()=>C.camera());ee("b-pular").onclick=()=>Hl(!1);ee("b-gire").onclick=()=>{de.unlock(),Bl()};addEventListener("keydown",e=>{if(e.target.matches&&e.target.matches("input, textarea, select"))return;let t=e.key.toLowerCase();if(t==="escape"||t==="p"){(lt==="jogo"||lt==="pausa"||t==="escape")&&C.voltar()&&e.preventDefault();return}lt==="jogo"&&(t===" "&&!(e.target.id&&e.target.id!=="b-laser"&&e.target.tagName==="BUTTON")?(e.preventDefault(),e.repeat||(fr.add("tecla"),ks())):t==="w"||t==="arrowup"?(e.preventDefault(),e.repeat||Jl(1)):t==="s"||t==="arrowdown"?(e.preventDefault(),e.repeat||Jl(-1)):e.repeat||(t>="1"&&t<="3"?ev(Object.keys(wr)[t-1]):t==="e"?yd():t==="c"&&!e.ctrlKey&&!e.metaKey&&C.camera()))});addEventListener("keyup",e=>{e.key===" "&&fr.delete("tecla")&&ks()});addEventListener("blur",Q0);document.addEventListener("visibilitychange",()=>{document.hidden?(xd(),de.pause(),st()):lt!=="pausa"&&de.resume()});addEventListener("pagehide",st);var tv=()=>{Pt.tamanho(),lt==="inicio"&&jl()};addEventListener("resize",tv);addEventListener("orientationchange",()=>setTimeout(tv,250));{let e=ee("girar"),t=null;e.addEventListener("pointerdown",a=>{t=a.clientX,C.hangar.pega=!0,C.hangar.vg=0,e.setPointerCapture(a.pointerId)}),e.addEventListener("pointermove",a=>{if(t===null)return;let i=(a.clientX-t)*.01;t=a.clientX,C.hangar.giro+=i,C.hangar.vg=i*.6});for(let a of["pointerup","pointercancel"])e.addEventListener(a,()=>{t=null,C.hangar.pega=!1})}{let e=ee("mapa"),t=null,a=0;e.addEventListener("pointerdown",i=>{i.target.closest(".painel, nav, .fora")||(t=i.clientX,a=C.mapa.alvo)}),addEventListener("pointermove",i=>{t!==null&&Math.abs(i.clientX-t)>6&&(C.mapa.alvo=Math.max(0,Math.min(ga.length-1,a-(i.clientX-t)/75)))});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{t=null})}var wE=e=>`<path d="M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z" fill="${e?"#2b9fd8":"rgba(13,11,22,.55)"}" stroke="#eaf8ff" stroke-width="1.6"/>`,EE=e=>`<path d="M12 21S2.500 14.500 2.500 8.300A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.300C21.500 14.500 12 21 12 21z" fill="${e?"#ff5f6e":"rgba(13,11,22,.55)"}" stroke="#ffe9ef" stroke-width="1.6"/>`;C.pintar=()=>{let e=C.S;if(!e)return;let t=(r,s,n,o,l)=>{let c=ee(r);c.replaceChildren(...Array.from({length:n},(h,u)=>bE("0 0 24 24",o(u<s)))),c.setAttribute("aria-label",`${l}: ${s} / ${n}`)};ee("h-vida").hidden=e.calmo,e.tut||(t("h-escudo",e.escudo,e.f.escudo,wE,S("k.escudo")),t("h-vida",e.vida,e.f.vida,EE,S("k.vida")));let a=ee("h-marcha");a.replaceChildren(D("b",{textContent:e.marcha}),...Array.from({length:R.marchas},(r,s)=>{let n=D("i",{className:s<e.marcha?"on":s>=di(e)?"nao":""});return n.style.height=7+s*19/R.marchas+"px",n})),a.setAttribute("aria-label",S("ac.marcha",{a:e.marcha,b:di(e)})),document.querySelectorAll("[data-voo]").forEach(r=>r.setAttribute("aria-pressed",r.dataset.voo===e.voo)),ee("jogo").style.setProperty("--modo",R[wr[e.voo].cor]);let i=ee("h-prog");i.dono!==e&&(i.dono=e,i.replaceChildren(...e.trechos.map(r=>{let s=D("i",{className:r.tipo==="encontro"||r.tipo==="memoria"&&e.memId?"m":""});return s.style.setProperty("--n",r.dur),s}))),gd=""};var gd="",vd="";function AE(e){let t=gc(e),a=e.nova>0,i=a?S("ac.livre"):Math.round(t*100)+"%",r=i+e.apagao;if(ee("h-bat").querySelector("i").style.transform=`scaleX(${a?1:t.toFixed(3)})`,r!==gd){gd=r;let u=ee("h-bat");u.style.setProperty("--cb",a?R.corNova:t<R.lumeBaixa?"#ff7a6b":t<.5?"#ffd23c":R.corIon),u.classList.toggle("baixa",!a&&t<R.lumeBaixa/2),u.lastElementChild.textContent=i,u.setAttribute("aria-label",a?`${S("bateria")}: ${i}`:S("ac.bateria",{x:Math.round(t*100)}))}if(ee("h-calor").setAttribute("stroke-dasharray",`${(e.calor*276.5).toFixed(0)} 277`),ee("b-laser").classList.toggle("quente",e.quente),ee("nivel").firstChild.style.transform=`translateX(${(Ht.x*54).toFixed(1)}px)`,ee("jogo").classList.toggle("lembra",!!e.mem),ee("jogo").classList.toggle("kids",e.calmo&&!e.tut),e.tut)return;let s=e.trechos[e.trecho],n=e.enc,o=n&&n.fase==="luta",[l,c]=o?["enc",S("er."+n.id)]:n&&n.fase==="escolha"?["final",S("rumo",{x:S(Math.sin(e.th)<0?"p.acender":"p.seguir")})]:e.mem?[e.mem.id,Ea(C.V.tv)]:[{calmo:"calmoT",denso:"densoT",corrida:"corridaT",memoria:e.memId?"memoria":"calmoT",encontro:"enc"}[s.tipo]||s.tipo,`${e.trecho+1}/${e.trechos.length}`];l+c!==vd&&(vd=l+c,ee("h-trecho").replaceChildren(Ce(l,2.2),D("span",{textContent:c})));let h=ee("h-prog").children;for(let u=0;u<h.length;u++)h[u].style.setProperty("--p",u<e.trecho?"100%":u>e.trecho?"0%":(o?Np(n)*100:Math.min(100,(e.s-s.d0)/(s.d1-s.d0)*100)).toFixed(1)+"%");ee("h-pontos").textContent=e.pontos.toLocaleString(document.documentElement.lang),SE(e)}var zn="";function SE(e){let t=ee("h-seq"),a=!e.mem&&!e.dobra&&(e.seq>=3||e.x5>0);if(t.hidden===a&&(t.hidden=!a),!a){zn="";return}let i=mc(e),r=`${e.seq}|${e.seqPts}|${i}`;if(t.lastElementChild.style.transform=`scaleX(${Math.max(0,e.x5>0?e.x5/R.faixaTempo:e.seq<R.seqMin?e.seq/R.seqMin:e.seqT/R.seqTempo).toFixed(3)})`,r===zn)return;let s=zn&&+zn.split("|")[2]<i;zn=r,t.children[1].textContent=e.seq,t.children[2].textContent=i>1?"\xD7"+i:"",t.children[3].textContent="+"+e.seqPts.toLocaleString(document.documentElement.lang),t.className="m"+i,t.setAttribute("aria-label",S("seq",{x:e.seq,p:e.seqPts})),s&&(t.classList.add("pulo"),setTimeout(()=>t.classList.remove("pulo"),400))}function zt(e,t=2){let a=ee("aviso");a.textContent=e,a.classList.add("on"),pd=t*R.avisoTempo}function Xi(e,t,a,i){let r=D("b",{className:a?"g":""},i&&Ce(i,2.6),e&&D("span",{textContent:e})),s=ee("brotos");for(r.style.setProperty("--c1",t);s.children.length>2;)s.firstChild.remove();s.append(r),setTimeout(()=>r.remove(),1100)}var $l=[],Ta=null,Vn=null;function pr(e,t=4,a=0){$l.push({id:e,x:S(e),s:t,jeito:a})}function Ai(){rn(),$l=[],Ta=null,Vn=null,ee("lume").hidden=!0,document.querySelectorAll(".pede").forEach(e=>e.classList.remove("pede")),vd=""}var RE=()=>O.dicas==="troca",CE=e=>e.modo?document.querySelector(`[data-voo=${e.modo}]`):e.marcha?ee(e.marcha>0?"b-mais":"b-menos"):null;function yd(){let e=C.S&&C.S.lume.dica;!e||Ta||!Md()||(e.modo?lo(C.S,e.modo):e.marcha&&Sc(C.S,e.marcha))}function LE(e,t){let a=ee("lume");if(Ta&&(Ta.s-=t,Ta.s<=0&&(Ta=null,a.hidden=!0)),!Ta&&$l.length&&(Ta=$l.shift(),Vn&&(Vn=null,document.querySelectorAll(".pede").forEach(r=>r.classList.remove("pede"))),a.hidden=!1,a.classList.add("calma"),ee("lume-cara").className="robo",ee("lume-txt").textContent=Ta.x,a.removeAttribute("aria-label"),Ta.s=Math.max(Ta.s,Qt(Ta.id,Ta.x,Ta.jeito)+.4),fd=1),Ta||e.tut)return;let i=e.lume.dica;if(i!==Vn&&(Vn=i,document.querySelectorAll(".pede").forEach(r=>r.classList.remove("pede")),a.hidden=!i,i)){let r=CE(i);r&&r.classList.add("pede"),a.classList.remove("calma"),ee("lume-cara").className="robo atenta",ee("lume-txt").textContent=S("o."+i.id),a.setAttribute("aria-label",`${S("o."+i.id)} ${S("aceitar")}`),de.sfx(i.urg?"aviso":"tick"),Qt("o."+i.id,S("o."+i.id),1,.7)}if(i&&(ee("lume-t").style.transform=`scaleX(${Math.max(0,1-i.t/R.lumeTempo).toFixed(3)})`,RE()&&i.t>1.4&&(i.modo||i.marcha))){let r=i.modo;yd(),r&&zt(S("o.trocou",{x:S(r)}),1.6)}}function rd(e){let t=ee("jogo");t.classList.toggle("leve",e),t.classList.add("batida"),dd=.28,ra(e?30:[70,40,70])}function PE(e){let t=i=>Re.cor(i),a=C.V;for(let i of e.ev)switch(e.tut&&A0(i),i.e){case"marcha":de.sfx(i.d>0?"sobe":"desce"),ra(12),C.pintar();break;case"tiro":de.sfx(e.laser);break;case"acertou":de.sfx(i.duro?"duro":"acertou"),Re.estilhacar(i.th,e.r,e.s-i.d+.6,Re.tiro,i.duro?5:12,4,.4);break;case"destruiu":e.dobra?de.vidro(a.vidros=(a.vidros||0)+1):de.sfx("destruiu"),Re.estilhacar(i.th,e.r,e.s-i.d,Re.corDe(i.tipo),R.ptcDestroi*(i.tipo==="sentinela"||i.tipo==="mina"?2:1),i.tipo==="mina"?11:6,1.1),i.pontos>=200&&Xi("+"+i.pontos,"#fff");break;case"modo":de.sfx("sobe"),ra(18),C.pintar(),Re.estilhacar(e.th,e.r,.5,t(wr[i.m].cor),70,4,.7),e.tut||Xi(i.baixou?`${e.marcha}`:"",R[wr[i.m].cor],!0,i.m);break;case"teto":de.sfx("teto"),zt(S("a.teto",{m:i.m,x:S(i.precisa)}),1.8);{let r=document.querySelector(`[data-voo=${i.precisa}]`);r&&!r.classList.contains("pede")&&(r.classList.add("pede"),setTimeout(()=>{e.tut||r.classList.remove("pede")},1800))}break;case"item":{let r=i.q.tipo;de.sfx({ion:"cell",escama:"level",prisma:"anomalyAhead",nova:"anomalyIn",dobra:"x5"}[r]),Re.estilhacar(i.q.th,e.r,0,t(fc[r].cor),r==="ion"?26:70,4,.6),r==="prisma"&&!e.calmo&&(O.prismas++,st()),Xi({ion:"+"+R.ionCarga,escama:"+1",prisma:"+1",nova:"\u221E",dobra:""}[r],R[fc[r].cor],r==="nova"||r==="dobra",{ion:"bateria",escama:"escudo",prisma:"prisma",nova:"bateria",dobra:"dobra"}[r]),r==="escama"&&C.pintar();break}case"apagao":de.sfx("fuelout"),ra([40,60,40]),C.pintar();break;case"religou":de.sfx("ion");break;case"novaFim":de.sfx("desce");break;case"semcarga":de.sfx("denied"),zt(S("a.semcarga"),1.6);break;case"quente":de.sfx("quente"),ra(40),zt(S("a.quente"),1.4);break;case"quebrou":de.sfx("quebrou"),Re.quebrarEscudo(e),Re.sacudir(1.35),O.quieto||(jn=R.lenta),zt(S("a.quebrou"),1.6),C.pintar();break;case"passou":de.sfx("pass");break;case"raspou":(i.combo>(a.fotoC||0)||i.fio&&!a.cena)&&(a.fotoC=i.combo,a.querFoto=!0),de.sfx("near"),ra(14),Re.estilhacar(i.th,e.r+.3,e.s-i.d,t("corGota"),i.fio?40:20,6,.45),e.tut||Xi(`${i.combo>1?"\xD7"+i.combo+" ":""}+${i.pontos}`,i.fio?"#ffe9a8":"#fff",i.fio||i.combo>=3,"raspao");break;case"gota":de.conta(i.n);break;case"x2":de.sfx("x2"),ra(20),zt(S("a.x2"),1.6);break;case"faixa":de.sfx("x5"),ra([20,30,40]),a.querFoto=!0,Re.estilhacar(e.th,e.r,0,t("corFaixa"),160,6,.9),Xi("\xD7"+R.faixaMult,R.corFaixa,!0,"bateria"),zt(S("a.faixa"),2.2);break;case"seqFim":de.sfx("seqFim"),Xi(`${i.n}  +${i.pontos}`,"#ffd98a",!1,"gota");break;case"x5Fim":de.sfx("desce");break;case"dobra":Ai(),pr("o.dobra",2.6),ra([30,40,60]);break;case"luz":de.sfx("luz"),ra(O.quieto?30:[40,30,90]),a.querFoto=!0,Re.estilhacar(e.th,e.r,-4,t("corDobra"),260,12,1),O.quieto||Re.sacudir(.8);break;case"dobraFim":de.sfx("pousa"),zt(S("dob.pousa"),1.6);break;case"escudo":de.sfx("ion"),Xi("+1",R.corEscudo,!1,"escudo"),C.pintar();break;case"posto":de.sfx("level"),zt(S("a.posto"),2.2),C.pintar();break;case"trecho":TE(e),["encontro","memoria"].includes(e.trechos[i.i].tipo)||Z0(e,a,i.i),de.sfx("shortcut"),e.trechos[i.i].tipo==="perigo"&&!a.disse&&a.tv&&(a.disse=1,pr("p."+e.regiao,4));break;case"esbarrou":de.sfx("bump"),Re.sacudir(),Re.quebrarEscudo(e,R.ptcBatida),rd(!0),C.pintar(),zt(S("a.calmo"),1.6);break;case"bateu":de.sfx("hit"),Re.sacudir(),Re.quebrarEscudo(e,R.ptcBatida),rd(!0),zt(S("a.escudo"),1.4),C.pintar();break;case"casco":de.sfx("hit"),Re.sacudir(),Re.estilhacar(e.th,e.r,0,t("corChama"),R.ptcBatida,5,.8),rd(!1),e.vida>0&&zt(S("a.casco"),1.6),C.pintar();break;case"enxame":de.sfx("aviso"),zt(S("a.enxame"),2);break;case"memoria":de.tocar("emo_memoria"),de.prever("emo_vitoria"),de.sfx("memoria"),ra([40,60,40]),Ai(),zt(S("mem.solta"),3.2),a.perdeu=!1;break;case"fala":if(!a.perdeu){let r=`q.${e.mem?e.mem.id:e.memId}.${i.l}`;ip(r)&&pr(r,R.memDur/4-.45,2)}break;case"memPerdeu":a.perdeu=!0,Ai(),de.sfx("perdeu"),pr("mem.perdeu",3.2,1);break;case"memoriaFim":O.memorias[i.id]=Math.max(O.memorias[i.id]||0,i.inteira?2:1),i.inteira&&!e.calmo&&(O.aventura[i.id]=1),st(),i.inteira&&Xi("","#ffc46a",!0,i.id);break;case"encontro":de.tocar("enc_"+i.id),de.sfx("aviso"),ra([30,50,30]),Ai(),zt(S("e."+i.id),3),pr("el."+i.id,3.8),pr("er."+i.id,3.6);break;case"encAvanca":de.sfx("selo"),ra(35),Xi(S("a.dupla",{a:i.k,b:i.n}),"#ffc46a",!0),e.encId==="tranca"&&Re.estilhacar(e.th,e.r-.6,-22,t("corGota"),220,9,1.2);break;case"encVenceu":de.tocar(a.regiao),de.prever("emo_memoria"),a.querFoto=!0,de.sfx("vence"),Ai(),pr("ev."+i.id,2.6,0);break;case"pulsoVem":de.sfx("aviso"),ra([25,60,25,60,25]);break;case"pulsoSegurou":de.sfx("pulso"),zt(S("a.pulso"),1.4),Re.quebrarEscudo(e,260);break;case"pulsoPegou":de.sfx("pulso"),zt(S("a.pulsoPegou"),1.8);break;case"gargantaFechou":zt(S("a.fechou"),2);break;case"escolha":de.sfx("memoria"),Ai(),pr("el.escolha",4.4,1);break;case"final":a.final=i.final,de.sfx("vence");break;case"avariada":de.sfx("lost"),ra(200),setTimeout(()=>{C.S===e&&e.fim==="avariada"&&X0(e)},700);break;case"fim":de.sfx("arrive"),setTimeout(()=>{C.S===e&&e.fim==="chegou"&&X0(e)},900);break}e.ev.length=0}function X0(e){let t=C.V,a={S:e,V:t,estrelas:Wp(e),novas:[],recorde:!1,cena:t.cena};if(Ai(),de.forca(0,!0),Y0(e,t),e.fim==="chegou"){if(t.tipo==="trav"){O.voo=null;let i=t.noite?O.noites:O.trav,r=i[t.id]||{n:0,p:0,e:0};a.recorde=!e.calmo&&r.p>0&&e.pontos>r.p,i[t.id]=e.calmo?{...r,n:r.n+1}:{n:r.n+1,p:Math.max(r.p,e.pontos),e:Math.max(r.e,a.estrelas)},t.noite||(O.ultima=t.id),O.ultimaVez=Date.now(),t.final&&!O.finais.includes(t.final)&&O.finais.push(t.final),t.final&&!e.calmo&&(O.aventura[t.final]=1)}if(t.tipo==="des"){let i=t.des,r=a.valor=i.conta==="tempo"?Math.round(e.t):i.conta?e[i.conta]:e.pontos,s=(n,o)=>i.menor?n<o:n>o;a.estrelas=i.meta.filter(n=>i.menor?r<=n:r>=n).length,a.recorde=O.desafios[i.id]!==void 0&&s(r,O.desafios[i.id]),(O.desafios[i.id]===void 0||a.recorde)&&(O.desafios[i.id]=r),O.estrelas[i.id]=Math.max(O.estrelas[i.id]||0,a.estrelas)}t.tipo==="dia"&&!t.oficina&&(!O.dia||O.dia.d!==t.dia||e.pontos>O.dia.p)&&(a.recorde=!!(O.dia&&O.dia.d===t.dia),O.dia={d:t.dia,p:e.pontos,t:e.t,g:t.grav}),a.novas=so().filter(i=>!t.antes.has(i))}g0(e,t),a.medalhas=_t?[]:kl().filter(i=>!O.medalhas.includes(i.id)),a.medalhas.length&&(O.medalhas.push(...a.medalhas.map(i=>i.id)),de.sfx("medalha")),st(),ad(a),t.final&&e.fim==="chegou"?(C.ir("final"),j0(t.final,a),de.tocar("fim_"+t.final)):(C.ir("fim"),de.tocar(e.fim==="chegou"?"emo_vitoria":"emo_consolo"))}var sd=0;function NE(e,t){sd-=t;let a=e.obs[e.io];if(!a||sd>0)return;let i=(a.d-e.s)/Math.max(1,e.v);if(i>1.7||i<.12||!Qs(a,e.th,e.r,e.t+i))return;let r=Math.sign(Dt(Ni(a,e.t)-e.th))||1,s=1-i/1.7;sd=.36-.2*s,de.perigo(-r*.85,s),s>.35&&ra(10)}function K0(){if(Ot||C.S)return;let e=Hs().regiao;Ot="vem",Re.comum().then(()=>Promise.all([Re.regiao(e),Re.encontro(null),Re.vestir(...Zl())])).then(()=>{Ot==="vem"&&av(e)}).catch(()=>{Ot=null})}function av(e){Ot=Qr({rota:{id:"demo",trechos:[{tipo:"calmo",haz:.1,dur:400,posto:!1}]},notas:{...Pa()},modo:"calmo",semente:"demo",regiao:e}),Ot.semLume=!0,Ot.alvos.length=0}var nd=null,ut=null,bd=0,wa={regiao:"placas",nave:"prumo",laser:!0},DE=/^(cor|fundo|matiz|satura|parede|filetes|aneis|ptc|lenta|tremor|riscos|balancoNave|cam|fov|curvas|nevoa|escalaNave|grau|zona|suave|botao|aviso|contagem|ver|vol|ritmo|m[1-6]$)/;async function qn(){let e={...Pa(wa.nave)},t={tipo:"perigo",haz:.6,dur:90,posto:!1};await Re.comum(),await Promise.all([Re.regiao(wa.regiao),Re.encontro(null),Re.vestir(wa.nave,e,qs(),Mr(O.rastro),R[wa.nave+"_tiro"])]),ut=Qr({rota:{id:"prova",trechos:[t,t]},notas:e,semente:"prova",laser:Yr(wa.nave),regiao:wa.regiao}),ut.semLume=!0}function UE(){Ot=null,nd||(nd=fp(ee("oficina"),e=>{nc(),C.aplicar(),(!e||!DE.test(e))&&(bd=.25)}),ee("pv-regiao").append(...Si.map(e=>D("option",{value:e,textContent:e[0].toUpperCase()+e.slice(1)}))),ee("pv-nave").append(...Ji.map(e=>D("option",{value:e.id,textContent:e.nome||"Minha nave"}))),ee("pv-regiao").onchange=e=>{wa.regiao=e.target.value,qn()},ee("pv-nave").onchange=e=>{wa.nave=e.target.value,qn()},ee("pv-laser").onclick=e=>{wa.laser=!wa.laser,e.target.textContent=wa.laser?"Laser ligado":"Laser desligado"},ee("pv-escudo").onclick=()=>{Re.quebrarEscudo(ut),Re.sacudir(1.35),de.sfx("quebrou"),jn=O.quieto?0:R.lenta,ut.escudo=0},ee("of-fechar").onclick=async()=>{ut=null,de.feixe(!1),C.S&&C.V&&C.V.regiao&&await Wn(Promise.all([Re.regiao(C.V.regiao,C.V.parede),Re.encontro(C.V.enc||null),Re.vestir(...Zl(C.V.nave||"prumo"))])),C.ir("ajustes")}),wa.nave=O.nave,ee("pv-nave").value=wa.nave,ee("pv-regiao").value=wa.regiao,qn(),nd.abrir()}function IE(e){if(bd>0&&(bd-=e)<=0&&qn(),!!ut){(ut.fim||ut.s>ut.total-200)&&(ut.s=0,qn()),fo(ut,e,{x:Math.max(-1,Math.min(1,Dt(za(ut,ut.s+ut.v*.55)-ut.th)*3)),fogo:wa.laser&&Math.sin(ut.t*1.3)>-.3}),ut.vida=ut.f.vida,!ut.escudo&&ut.t%3<e&&(ut.escudo=ut.f.escudo);for(let t of ut.ev)t.e==="destruiu"?Re.estilhacar(t.th,ut.r,ut.s-t.d,Re.corDe(t.tipo),R.ptcDestroi,6,1.1):t.e==="bateu"?Re.quebrarEscudo(ut,R.ptcBatida):t.e==="quebrou"&&Re.quebrarEscudo(ut);ut.ev.length=0,Re.quadro(ut,e,{guia:!1}),Pt.desenhar(Re.cenas())}}var od=1/60,FE={calmo:.22,denso:.5,perigo:.78,corrida:1,encontro:.9,memoria:.05};function OE(e){let t=C.V.fan;if(!t)return null;let a=e.t*10,i=Math.floor(a),r=t.g,s=r[i],n=r[i+1];if(!s||!n)return null;let o=a-i;return{s:(s[0]+(n[0]-s[0])*o)/10,th:(s[1]+(n[1]-s[1])*o)/100}}function kE(e,t){if(lt==="jogo"){if(Xn(),Ht.ler(t),qa>0){qa-=t;let i=Math.ceil(qa);i!==ud&&(ud=i,ee("conta").textContent=i>0?i:"",de.sfx(i>0?"tick":"go"),i<=0&&(Re.cabine!==O.cabine&&(Re.cabine=O.cabine,Re.sacudir(.3)),md&&(Ht.calibrar(),md=!1,O.viuCabine<3&&!O.cabine&&(O.viuCabine++,st(),ee("b-camera").classList.add("pede"),setTimeout(()=>ee("b-camera").classList.remove("pede"),5e3)))))}else{for(Gn=Math.min(Gn+t,.12);Gn>=od;)fo(e,od,Ht),Gn-=od,C.V.tipo==="dia"&&e.t*10>=C.V.grav.length&&C.V.grav.push([Math.round(e.s*10),Math.round(e.th*100)]);if(PE(e),e.tut?S0(t):e.fim||NE(e,t),C.S!==e)return}AE(e),LE(e,t),de.feixe(!!e.feixe&&qa<=0),de.motor(e.v,qa<=0&&!e.fim),de.dobra(e.dobra&&qa<=0?e.dobra.f:null,e.dobra?e.dobra.k:0),Zp(e.dobra&&qa<=0?e.dobra:null,e.t);let a=e.trechos[e.trecho];de.forca(e.mem?.05:e.enc&&e.enc.fase==="escolha"?.1:FE[a.tipo]??.3,e.apagao),pd>0&&(pd-=t)<=0&&ee("aviso").classList.remove("on"),dd>0&&(dd-=t)<=0&&ee("jogo").classList.remove("batida")}Re.quadro(e,lt==="jogo"?t:0,{guia:O.guia==="sempre"||O.guia==="auto"&&(e.calmo||!!e.tut),fantasma:C.V.fan?OE(e):null}),(lt==="fim"||lt==="final")&&(Re.luz.visible=!1),C.V.querFoto||!C.V.cena&&!e.tut&&e.s>e.total*.4?(C.V.querFoto=!1,C.V.cena=up()):Pt.desenhar(Re.cenas())}function iv(e){if(!Pt.perdido)if(jn>0&&(jn-=e,e*=R.lentaForca),fd=Math.max(0,fd-e),lt==="mapa")C.mapa.quadro(e,O.quieto),Pt.desenhar(C.mapa.cenas()),z0();else if(lt==="hangar")C.hangar.quadro(e,O.quieto),Pt.desenhar(C.hangar.cenas());else if(lt==="oficina")IE(e);else{if(lt==="abertura"&&!Hn.quadro(e))return;if(C.S)kE(C.S,e);else if(Ot&&Ot!=="vem"){(Ot.fim||Ot.s>Ot.total-300)&&av(Ot.regiao),fo(Ot,e,{x:0}),Ot.ev.length=0;let t=Re.cabine;Re.cabine=!1,Re.quadro(Ot,e,{guia:!1}),Re.cabine=t,lt==="inicio"&&Re.cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*.3,innerWidth,innerHeight),Pt.desenhar(Re.cenas()),Re.cam.clearViewOffset()}}}var J0=0,ld=0,cd=["baixa","media","alta"];function BE(e){if(!Pt.auto||lt!=="jogo"||(J0+=e)<1.6)return;J0=0;let t=y0(),a=cd.indexOf(Pt.nivel);t<46?(ld=0,Pt.fator>.75?(Pt.fator*=.86,Pt.tamanho()):a>0&&Pt.mudarNivel(cd[a-1])):t>57&&++ld>12&&qa>0&&a<2&&(ld=0,Pt.mudarNivel(cd[a+1]))}var hd=0;C.quadro=iv;C.estado=()=>lt;C.demoPronta=()=>Ot&&Ot!=="vem";C.falhou=Yl;C.contagem=e=>{qa=e};function rv(e){if(requestAnimationFrame(rv),document.hidden){hd=e;return}let t=(e-hd)/1e3;hd=e,!C.parado&&(lt==="jogo"&&qa<=0&&M0(t),iv(Math.min(t,.1)),BE(t))}window.J=C;(async()=>{try{await Vs(O.idioma),O.aberturas++,st(),await C.aplicar(),Pt.tamanho(),await C.ir(O.abertura||O.tut?"inicio":"abertura"),ci.classList.add("fora"),x0(),requestAnimationFrame(rv)}catch(e){console.error(e),ci.querySelector("p").textContent="Este aparelho n\xE3o conseguiu abrir o jogo. This device could not open the game."}})();
