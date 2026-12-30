// Palco e interface: um só renderizador, um só estado (tema, subtema, método) e três cenas que se trocam.
import{ART,SEM,BASE,NIV}from'./artefatos.js';
import * as T from 'three';
import {OrbitControls} from '../vendor/controls/OrbitControls.js';
import {TEMAS,SUBS,METODOS,SITUACOES,ANEL} from './dados.js';
import {COR,TINTA,svg,v3,peso,U,limpa,NM,NS,NT,idS,idT} from './kit.js';
import {NOTAS,FINAIS} from './notas.js';

const $=s=>document.querySelector(s),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const par=new URLSearchParams(location.search),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>innerWidth<=820&&(innerHeight>500||innerHeight>=innerWidth);
const MODELOS={arvore:{n:'Árvore',ic:'tree-deciduous',d:'Suba pelos galhos e colha cada método como um fruto.',b:'#4d8b3a'},rede:{n:'Rede',ic:'orbit',d:'Voe por dentro das ideias e veja o que está perto e o que está longe.',b:'#13908a'},arquipelago:{n:'Arquipélago',ic:'sailboat',d:'Navegue de iate entre ilhas e siga a rota do seu cliente.',b:'#2272b0'}};
const ESF=['','Baixo','Médio','Alto'],CUS={g:['Começa sem pagar','Custo'],f:['Grátis com limite','Custo'],p:['Pago','Custo']},ETA={V:'Vender e preparar',D:'Diagnosticar',P:'Projetar',I:'Implantar',C:'Controlar'};
const tc=t=>`style="--c:${COR[t]};--k:${TINTA[t]}"`,bola=(t,ic)=>`<span class="bola" ${tc(t)}>${svg(ic)}</span>`;

// ---------- renderizador ----------
const palco=$('#palco');let qual=par.get('q')==='alta'?1:par.get('q')==='baixa'?0:mob()||(navigator.hardwareConcurrency||8)<=4?0:1;
let ren;try{ren=new T.WebGLRenderer({canvas:$('#tela'),antialias:true,powerPreference:'high-performance'})}catch{$('#abertura .cab p').textContent='Este navegador não abriu o WebGL 2, que o mapa 3D precisa. Tente atualizar o navegador ou ligar a aceleração por hardware.';throw new Error('sem WebGL')}
let dpr=Math.min(devicePixelRatio||1,qual?2:1.5);ren.setPixelRatio(dpr);ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.shadowMap.autoUpdate=false;ren.info.autoReset=false;
const cam=new T.PerspectiveCamera(42,1,.1,420),ctl=new OrbitControls(cam,palco);Object.assign(ctl,{enableDamping:!calmo,dampingFactor:.07,rotateSpeed:.55,zoomSpeed:.8,zoomToCursor:true,panSpeed:.7,autoRotateSpeed:.28});
let cena=null,W3=null,comp=null,modelo='',W=1,H=1;
const marg={x:0,y:0,ax:0,ay:0};
function mede(){W=innerWidth;H=innerHeight;ren.setSize(W,H,false);comp?.setPixelRatio(dpr);comp?.setSize(W,H);cam.aspect=W/H;cam.fov=W<H?56:42;margens()}
function margens(){const a=!$('#painel').hidden;marg.x=a&&!mob()?($('#painel').offsetWidth+16)/2:0;marg.y=a&&mob()?H*($('#painel').classList.contains('alto')?.3:.18):0}
addEventListener('resize',mede);

// ---------- estado ----------
const st={t:null,s:null,m:null,sit:null,passo:0};
const nivel=()=>st.m!=null?'m':st.s!=null?'s':st.t!=null?'t':'';
function pesa(){const a=peso.alvo,sit=st.sit!=null?new Set(SITUACOES[st.sit].m):null;
 METODOS.forEach((m,i)=>{a[i]=sit?(sit.has(i)?1.75:.1):st.t==null?1:m.t!==st.t?.38:st.s==null||m.u===st.s?1.12:.62;if(i===st.m)a[i]=2.3});
 SUBS.forEach((s,j)=>{a[idS(j)]=sit?(s.m.some(i=>sit.has(i))?1.1:.12):st.t==null?1:s.t!==st.t?.38:st.s==null||j===st.s?1.12:.62});
 TEMAS.forEach((_,t)=>{a[idT(t)]=sit?(METODOS.some((m,i)=>m.t===t&&sit.has(i))?1:.2):st.t==null||t===st.t?1.05:.42})}
function vai(n,i,op={}){
 if(n==='m'){st.m=i;st.s=METODOS[i].u;st.t=METODOS[i].t}else if(n==='s'){st.m=null;st.s=i;st.t=SUBS[i].t}else if(n==='t'){st.m=st.s=null;st.t=i}else st.m=st.s=st.t=null;
 if(st.sit!=null&&n==='m'){const k=SITUACOES[st.sit].m.indexOf(i);if(k>=0&&k!==st.passo){st.passo=k;W3?.passo?.(k)}}
 if(!op.t){if(n==='m')window.MED?.metodo(METODOS[i].n);else if(n==='t')window.MED?.tema(TEMAS[i].n)}
 pesa();painel();trilho();jornada();mapaSel();margens();ctl.autoRotate=!n&&!calmo;dica(null);sujo=1;
 if(!W3||op.parado)return;const v=n?W3.vista(n,i):W3.visao;voa(ajusta(v,n),op.t)}
const ajusta=(v,n)=>{const f=W<H?(n==='m'?1.25:n==='s'?1.45:n==='t'?1.45:W3.retrato||1.62):n&&W<1100?1.12:1;return{alvo:v.alvo.clone(),pos:v.pos.clone().sub(v.alvo).multiplyScalar(f).add(v.alvo)}};
const sobe=()=>{if(st.m!=null)vai('s',st.s);else if(st.s!=null)vai('t',st.t);else if(st.sit!=null)rota(null);else vai('')};

// ---------- voo da câmera: gira em torno do alvo em vez de atravessar a cena ----------
let voo=null;const sf=o=>new T.Spherical().setFromVector3(o);
function voa(v,dur){const a=sf(cam.position.clone().sub(ctl.target)),b=sf(v.pos.clone().sub(v.alvo));let d=b.theta-a.theta;d=((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const dist=ctl.target.distanceTo(v.alvo);
 voo={k:0,dur:calmo?.01:dur||Math.min(2.4,1.05+dist*.03+Math.abs(d)*.25),a,b,d,A:ctl.target.clone(),B:v.alvo,sobe:Math.min(14,dist*.22+Math.abs(d)*1.2)*(a.radius<20||b.radius<20?1:.3)}}
const pare=()=>{voo=null};palco.addEventListener('wheel',()=>{pare();ctl.autoRotate=false},{passive:true});
function passoVoo(dt){voo.k=Math.min(1,voo.k+dt/voo.dur);const x=voo.k,e=x<.5?4*x**3:1-(-2*x+2)**3/2,{a,b}=voo,s=new T.Spherical(a.radius+(b.radius-a.radius)*e+Math.sin(Math.PI*e)*voo.sobe,a.phi+(b.phi-a.phi)*e,a.theta+voo.d*e);s.makeSafe();ctl.target.lerpVectors(voo.A,voo.B,e);cam.position.setFromSpherical(s).add(ctl.target);cam.lookAt(ctl.target);if(x>=1)voo=null}

// ---------- rótulos ----------
const cx=$('#rotulos');let rots=[],sujo=1,trot=0;const pv=v3();
function montaRot(){cx.replaceChildren();rots=[];const faz=(n,i,t,h,no)=>{const d=document.createElement('div');d.className='rot rot-'+n;d.innerHTML=h;d.style.setProperty('--c',COR[t]||'#fff');d.style.setProperty('--k',TINTA[t]||'#000');d.dataset.n=n;d.dataset.i=i;cx.append(d);rots.push({n,i,t,d,no,on:0,dx:0,dy:0,w:0,h:0})};
 TEMAS.forEach((t,i)=>faz('t',i,i,svg(t.ic)+`<span>${E(t.n)}</span>`,W3.nos.t[i]));SUBS.forEach((s,j)=>faz('s',j,s.t,svg(s.ic)+E(s.n),W3.nos.s[j]));METODOS.forEach((m,i)=>faz('m',i,m.t,(ART[m.n]?TAB:'')+(NIV[m.n]?.[0]===1?'<i class="tri">▲</i>':'')+E(m.n),W3.nos.m[i]));if(W3.rotuloCentro)faz('c',0,0,E(W3.rotuloCentro.n),{p:W3.rotuloCentro.p,r:0,topo:0});
 rots.forEach(r=>{r.w=r.d.offsetWidth;r.h=r.d.offsetHeight});sujo=1}
const zonas=()=>['#topo .marca','#modelos','#busca','#painel','#mapa','#jornada','#trilho','#lente'].map(s=>$(s)).filter(e=>e&&!e.hidden&&e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]});
function rotula(){
 const sit=st.sit!=null?new Set(SITUACOES[st.sit].m):null,nv=nivel(),dc=cam.position.distanceTo(ctl.target);
 for(const r of rots){pv.copy(r.no.p);const d=cam.position.distanceTo(pv);r.dist=d;pv.y+=r.no.topo||0;pv.project(cam);r.x=(pv.x+1)*W/2;r.y=(1-pv.y)*H/2;r.f=pv.z<1&&Math.abs(pv.x)<1.02&&Math.abs(pv.y)<1.02;
  let p=0,mini=0;const meu=r.t===st.t;
  if(r.n==='t'){p=nv?(meu?(nv==='t'?0:0):52-d*.05):90-d*.1;mini=nv?1:W3.fundoIcone&&d>W3.fundoIcone;if(sit&&!SITUACOES[st.sit].m.some(m=>METODOS[m].t===r.i))mini=1;if(nv&&W3.semVizinho&&d>W3.semVizinho)p=0}
  else if(r.n==='s'){if(nv==='t'&&meu)p=100-d*.1;else if((nv==='s'||nv==='m')&&meu)p=r.i===st.s?80:46;else if(d<W3.d2&&!nv)p=60-d;else if(sit&&!nv)p=0}
  else if(r.n==='m'){const u=METODOS[r.i].u;if(r.i===st.m)p=200;else if(sit&&sit.has(r.i)&&(meu||d<W3.d2*1.5))p=88-d*.5;else if(nv==='s'&&u===st.s)p=95-d;else if(nv==='m'&&u===st.s)p=70-d;else if(!sit&&d<W3.d3)p=40-d}
  else p=nv?0:120;
  if(!r.f)p=0;r.p=p?p+(r.on?4:0):0;r.mini=mini;const s=r.n==='m'?1:Math.max(.78,Math.min(1.12,1+(dc-d)/dc*.35));r.s=r.i===st.m&&r.n==='m'?1.12:s}
 if(sujo||trot<=0){trot=.13;const oc=zonas(),ord=rots.filter(r=>r.p>0).sort((a,b)=>b.p-a.p);for(const r of rots)r.on=0;let n=0;const mx=mob()?26:48;
  for(const r of ord){if(n>=mx)break;let ok=0;for(const m of r.n==='t'&&!r.mini?[0,1]:[r.mini?1:0]){const w=(m&&r.n==='t'?36:r.w)*r.s,h=r.h*r.s,op=m?[[0,0]]:r.n==='m'?[[0,0],[0,h+16],[w/2+12,h/2+6],[-w/2-12,h/2+6]]:[[0,0],[0,-h*.8],[0,h*1.1]];
    for(const[ox,oy]of op){const x=Math.max(w/2+6,Math.min(W-w/2-6,r.x+ox)),y=r.y+oy,a=[x-w/2,y-h-3,x+w/2,y+1];if(a[1]<2||a[3]>H)continue;if(oc.some(o=>o[0]<a[2]&&o[2]>a[0]&&o[1]<a[3]&&o[3]>a[1]))continue;oc.push(a);r.on=1;r.dx=x-r.x;r.dy=oy;r.mm=m;ok=1;break}if(ok)break}
   if(ok)n++}
  for(const r of rots){r.d.classList.toggle('on',!!r.on);if(r.n==='t')r.d.classList.toggle('mini',!!r.mm&&!!r.on);r.d.classList.toggle('sel',r.n===nv&&(r.n==='m'?r.i===st.m:r.n==='s'&&r.i===st.s))}sujo=0}
 for(const r of rots)if(r.on)r.d.style.transform=`translate(${(r.x+r.dx).toFixed(1)}px,${(r.y+r.dy).toFixed(1)}px) translate(-50%,-100%) scale(${r.s.toFixed(3)})`}
function numera(){const l=st.sit!=null?SITUACOES[st.sit].m:[];rots.forEach(r=>{if(r.n!=='m')return;const k=l.indexOf(r.i);r.d.innerHTML=(k>=0?`<span class="np">${k+1}</span>`:'')+(ART[METODOS[r.i].n]?TAB:'')+(NIV[METODOS[r.i].n]?.[0]===1?'<i class="tri">▲</i>':'')+E(METODOS[r.i].n);r.w=r.d.offsetWidth})}

// ---------- escolha direta na cena ----------
function acha(x,y){let b=null,bv=1;const nv=nivel(),esc=H/(2*Math.tan(cam.fov*Math.PI/360));
 for(const r of rots){if(r.n==='c')continue;const d=cam.position.distanceTo(r.no.p);if(r.n==='m'&&!(r.i===st.m||METODOS[r.i].u===st.s||d<W3.d3||(r.t===st.t&&d<W3.d2)))continue;if(r.n==='s'&&!(r.t===st.t||d<W3.d2))continue;if(r.n==='t'&&(r.t===st.t||d<r.no.r))continue;
  pv.copy(r.no.p).project(cam);if(pv.z>1)continue;const R=Math.max(r.n==='m'?13:16,r.no.r*esc/d),v=Math.hypot((pv.x+1)*W/2-x,(1-pv.y)*H/2-y)/R;if(v<1){const q=v*.5+d/400+(r.n==='t'?.6:r.n==='s'?.25:0);if(q<bv){bv=q;b=r}}}return b}
let ap=null;palco.addEventListener('pointerdown',e=>{ap={x:e.clientX,y:e.clientY,r:e.target.closest?.('.rot'),t:performance.now()};pare();ctl.autoRotate=false;dica(null)},true);
palco.addEventListener('pointerup',e=>{if(!ap)return;const a=ap;ap=null;if(Math.hypot(e.clientX-a.x,e.clientY-a.y)>6||performance.now()-a.t>600)return;fechaJ();if(a.r&&a.r.dataset.n!=='c')return vai(a.r.dataset.n,+a.r.dataset.i);const r=acha(e.clientX,e.clientY);if(r)vai(r.n,r.i)});
let th=0;palco.addEventListener('pointermove',e=>{if(ap||e.pointerType==='touch'||performance.now()-th<60)return;th=performance.now();const lb=e.target.closest?.('.rot'),r=lb?rots.find(r=>r.d===lb):acha(e.clientX,e.clientY);palco.classList.toggle('alvo',!!r&&r.n!=='c');dica(r&&r.n!=='c'&&(!r.on||r.mm||r.n==='m')?r:null,e.clientX,e.clientY)});palco.addEventListener('pointerleave',()=>dica(null));
function dica(r,x,y){const d=$('#dica');if(!r){d.hidden=true;return}d.hidden=false;const c=r.n==='m'?METODOS[r.i]:0;d.innerHTML=r.n==='t'?E(TEMAS[r.i].n)+`<small>${E(TEMAS[r.i].d)}</small>`:r.n==='s'?E(SUBS[r.i].n)+`<small>${E(TEMAS[r.t].n)}</small>`:E(c.n)+`<small>${E(TEMAS[c.t].n)}, ${E(SUBS[c.u].n)}</small>`;d.style.left=Math.max(130,Math.min(W-130,x))+'px';d.style.top=Math.max(80,y)+'px'}

// ---------- painel ----------
const esf=e=>`<span class="esf" title="Esforço ${ESF[e].toLowerCase()}">${[1,2,3].map(i=>`<i class="${i<=e?'on':''}"></i>`).join('')}</span>`,ir=(n,i,h)=>`<button data-v="${n}" data-i="${i}">${h}</button>`;
const TAB='<svg class="ic tab" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/></svg>';
const DUO=i=>/^(mvp|canvas-da-proposta-de-valor|diagnostico-pago|proposta-tecnica-e-comercial|canvas-do-modelo-de-negocio|projeto-piloto|funil-de-inovacao)$/.test(i);
function artef(m){const i=ART[m.n];return i?`<div class="art"><a href="${BASE+i}.html" target="_blank" rel="noopener">${TAB}${DUO(i)?'Abrir versão simplificada':'Abrir modelo interativo'}</a>${DUO(i)?`<a href="${BASE+i}-estendido.html" target="_blank" rel="noopener">${TAB}Abrir versão estendida</a>`:''}<a class="ex" href="${BASE}modelos/${i}.xlsx" download>Baixar modelo em Excel</a>${NIV[m.n]?`<div class="nv n${NIV[m.n][0]}"><b>${NIV[m.n][0]===1?'▲ Revisão prioritária. Confira antes de usar.':'△ Precisa de revisão.'}</b> Ponto em aberto: ${E(NIV[m.n][1])}</div>`:'<small>Com exemplo preenchido. Aguardando revisão humana.</small>'}</div>`:SEM[m.n]?`<div class="art"><small><b>Sem modelo para baixar.</b> ${E(SEM[m.n])}</small></div>`:''}
function painel(){const p=$('#painel'),n=nivel();document.body.classList.toggle('aberto',!!n);if(!n){p.hidden=true;return}
 const t=TEMAS[st.t],s=st.s!=null?SUBS[st.s]:0,m=st.m!=null?METODOS[st.m]:0,su=SUBS.map((x,j)=>[x,j]).filter(x=>x[0].t===st.t);
 const nav=`<div class="nav"><button data-a="sobe" aria-label="Voltar um nível">${svg('arrow-left')}</button>${n==='t'?ir('','','Todos os temas'):n==='s'?ir('t',st.t,E(t.n)):ir('s',st.s,E(s.n))}<button class="fx" data-a="tudo" aria-label="Fechar e ver tudo">${svg('x')}</button></div>`;
 let cab,cor,pe='';
 if(n==='t'){cab=`<h2>${svg(t.ic)}${E(t.n)}</h2><p>${E(t.d)}</p>`;
  cor=`<section><h3>${svg('layers')}${su.length} subtemas</h3><div class="li">${su.map(([x,j])=>ir('s',j,bola(st.t,x.ic)+`<b>${E(x.n)}</b><small>${x.m.length} métodos</small>`)).join('')}</div></section><section><h3>${svg('link')}Temas mais próximos</h3><div class="fic">${t.viz.map(i=>ir('t',i,bola(i,TEMAS[i].ic)+E(TEMAS[i].n))).join('')}</div></section>`;
  const k=ANEL.indexOf(st.t);pe=pp('t',ANEL[(k+12)%13],ANEL[(k+1)%13],i=>TEMAS[i].n)}
 else if(n==='s'){cab=`<h2>${svg(s.ic)}${E(s.n)}</h2><p>${s.m.length} métodos de ${E(t.n)}</p>`;
  cor=`<section><h3>${svg('list')}Métodos<span style="margin-left:auto;font:400 13.5px var(--ft);color:var(--soft)">esforço</span></h3><div class="li">${s.m.map(i=>ir('m',i,`<b>${E(METODOS[i].n)}</b>`+esf(METODOS[i].e))).join('')}</div></section>`;
  const k=su.findIndex(x=>x[1]===st.s);pe=pp('s',su[(k+su.length-1)%su.length][1],su[(k+1)%su.length][1],i=>SUBS[i].n)}
 else{cab=`<h2>${E(m.n)}</h2><p>${E(m.w)}</p>`;const bl=(ic,h,c)=>`<section><h3>${svg(ic)}${h}</h3>${c}</section>`;
  cor=artef(m)+`<div class="fatos"><div>${svg('gauge')}<span>Esforço</span><b>${ESF[m.e]}</b></div><div>${svg('hand-coins')}<span>Custo</span><b>${CUS[m.c][0]}</b></div><div>${svg('clock')}<span>Etapa</span><b>${ETA[m.et]}</b></div></div>`
   +bl('mouse-pointer-click','Quando usar',`<p>${E(m.q)}</p>`)+bl('package-check','O que entregar',`<p>${E(m.o)}</p>`)+(m.k?bl('triangle-alert','Cuidado',`<p class="cuid">${E(m.k)}</p>`):'')
   +(m.p.length?bl('message-circle-question','Perguntas para o cliente',`<ul>${m.p.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`):'')+bl('app-window','Com o que fazer',`<div class="fic">${m.s.split(', ').map(x=>`<span>${E(x)}</span>`).join('')}</div>`)
   +(m.j.length?bl('link','Anda junto com',`<div class="fic">${m.j.map(i=>ir('m',i,bola(METODOS[i].t,SUBS[METODOS[i].u].ic)+E(METODOS[i].n))).join('')}</div>`):'')
   +(m.r.length?bl('book-open','Para estudar',`<ul>${m.r.map(b=>{const q=(b.a?b.a+'. ':'')+b.n+(b.y?` (${b.y})`:'');return`<li>${/^https:\/\//.test(b.u)?`<a href="${E(b.u)}" target="_blank" rel="noopener">${E(q)}</a>`:E(q)}</li>`}).join('')}</ul>`):'');
  const l=s.m,k=l.indexOf(st.m);pe=pp('m',l[(k+l.length-1)%l.length],l[(k+1)%l.length],i=>METODOS[i].n)}
 const novo=p.hidden;p.hidden=false;if(!novo)p.style.animation='none';else{p.style.animation='';p.classList.remove('alto')}p.setAttribute('style',`--c:${COR[st.t]};--k:${TINTA[st.t]};${novo?'':'animation:none'}`);p.innerHTML=`<div class="pc">${nav}${cab}</div><div class="pb">${cor}</div>${pe}`}
const pp=(n,a,b,f)=>a===b?'':`<div class="pp">${ir(n,a,svg('chevron-left')+E(f(a)))}${ir(n,b,E(f(b))+svg('chevron-right'))}</div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)return vai(b.dataset.v,+b.dataset.i);const a=e.target.closest('[data-a]')?.dataset.a;if(a==='sobe')sobe();else if(a==='tudo')vai('')});
$('#painel').addEventListener('pointerdown',e=>{if(mob()&&e.target.closest('.pc')&&!e.target.closest('button')){$('#painel').classList.toggle('alto');margens()}});

// ---------- trilho, mapa de proximidade, modelos ----------
const tri=$('#trilho');tri.innerHTML=ANEL.map(t=>`<button data-v="t" data-i="${t}" aria-label="${E(TEMAS[t].n)}">${bola(t,TEMAS[t].ic)}${E(TEMAS[t].n)}</button>`).join('');
function trilho(){tri.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',+b.dataset.i===st.t))}
const ms=$('#mapa svg');let me=1,mc=[0,0];const rm=i=>W3.raioMapa?+(W3.raioMapa(i)*me).toFixed(1):5.5;
function mapa(){const p=TEMAS.map((_,i)=>W3.mapa(i)),xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);mc=[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2];me=88/Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys));
 ms.innerHTML=`<path id="cone" fill="currentColor" opacity=".16"/>`+p.map((a,i)=>`<g class="pt" data-v="t" data-i="${i}"><title>${E(TEMAS[i].n)}</title><circle cx="${((a[0]-mc[0])*me).toFixed(1)}" cy="${((a[1]-mc[1])*me).toFixed(1)}" r="${rm(i)}" fill="${COR[i]}" stroke="#0003"/></g>`).join('')+'<circle id="olho" r="3.4" fill="currentColor"/>';mapaSel()}
function mapaSel(){ms.querySelectorAll('.pt circle').forEach((c,i)=>{c.setAttribute('r',i===st.t?rm(i)+2.5:rm(i))})}
function mapaCam(){const li=v=>Math.max(-56,Math.min(56,v)),x=li((cam.position.x-mc[0])*me),y=li((cam.position.z-mc[1])*me),a=Math.atan2(ctl.target.z-cam.position.z,ctl.target.x-cam.position.x),f=(d,r)=>`${(x+Math.cos(a+d)*r).toFixed(1)} ${(y+Math.sin(a+d)*r).toFixed(1)}`;$('#cone')?.setAttribute('d',`M${x.toFixed(1)} ${y.toFixed(1)}L${f(-.45,46)}L${f(.45,46)}Z`);const o=$('#olho');o?.setAttribute('cx',x);o?.setAttribute('cy',y)}
$('#modelos').innerHTML=Object.entries(MODELOS).map(([k,m])=>`<button data-m="${k}" aria-pressed="false" aria-label="${m.n}">${svg(m.ic)}<span>${m.n}</span></button>`).join('');$('#modelos').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)abre(b.dataset.m)});
$('#mundos').innerHTML=Object.entries(MODELOS).map(([k,m])=>`<button data-m="${k}"><img src="img/${k}.jpg" alt=""><div><h2>${svg(m.ic)}${m.n}</h2><p>${m.d}</p></div></button>`).join('');$('#mundos').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)abre(b.dataset.m)});
$('#b-inicio').onclick=()=>{$('#abertura').classList.remove('fora')};

// ---------- jornada do cliente ----------
let jm=0;const jo=$('#jornada'),fechaJ=()=>{if(jm){jm=0;jornada()}};
function rota(k,ir=1){if(k!=null)window.MED?.jornada(SITUACOES[k].n);st.sit=k;st.passo=0;W3?.jornada(k==null?null:SITUACOES[k].m);numera();jm=0;if(k!=null&&ir)vai('m',SITUACOES[k].m[0]);else if(ir)vai('');else{pesa();jornada()}}
function jornada(){if(jm){jo.innerHTML=`<div class="jm"><button class="fe" data-j="fecha" aria-label="Fechar">${svg('x')}</button><h2>Quem é o seu cliente?</h2><p>O mapa acende só os métodos daquele tipo de cliente e leva você por eles, em ordem.</p><div class="jg">${SITUACOES.map((s,i)=>`<button data-j="${i}">${svg(s.ic)}${E(s.n)}</button>`).join('')}</div></div>`}
 else if(st.sit==null)jo.innerHTML=`<button class="jb" data-j="abre">${svg('route')}Jornada do cliente</button>`;
 else{const s=SITUACOES[st.sit],k=st.passo;jo.innerHTML=`<div class="ja"><button data-j="ant" aria-label="Parada anterior"${k?'':' disabled'}>${svg('chevron-left')}</button><button class="t" style="width:auto;height:auto;place-items:start" data-j="aqui"><span>${svg(s.ic)}${E(s.n)}, parada ${k+1} de ${s.m.length}</span><b>${E(METODOS[s.m[k]].n)}</b></button><button class="p" data-j="prox" aria-label="Próxima parada"${k<s.m.length-1?'':' disabled'}>${svg('chevron-right')}</button><button data-j="sai" aria-label="Encerrar jornada">${svg('x')}</button></div>`}sujo=1}
function anda(d){const l=SITUACOES[st.sit].m,k=Math.max(0,Math.min(l.length-1,st.passo+d));st.passo=k;W3?.passo?.(k);vai('m',l[k])}
jo.addEventListener('click',e=>{const j=e.target.closest('[data-j]')?.dataset.j;if(j==null)return;if(j==='abre'){jm=1;jornada()}else if(j==='fecha')fechaJ();else if(j==='sai')rota(null);else if(j==='ant')anda(-1);else if(j==='prox')anda(1);else if(j==='aqui')anda(0);else rota(+j)});

// ---------- busca: nome, sigla, sinônimo, software e tolerância a erro de digitação ----------
const nm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),lev=(a,b)=>{if(Math.abs(a.length-b.length)>1)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const IDX=[...TEMAS.map((t,i)=>['t',i,nm(t.n),nm(t.sin),nm(t.d),6]),...SUBS.map((s,i)=>['s',i,nm(s.n),'',nm(TEMAS[s.t].n),3]),...METODOS.map((m,i)=>['m',i,nm(m.n),nm(m.sin),nm([m.w,m.s,m.q,m.arn].join(' ')),0])].map(x=>[...x,(x[2]+' '+x[3]).split(/[^a-z0-9]+/)]);
function procura(q){const p=nm(q).split(/[^a-z0-9]+/).filter(x=>x&&!/^(de|da|do|e|a|o|em|para|com)$/.test(x));if(!p.length)return[];const qq=nm(q).trim();return IDX.map(x=>{let s=x[5]+(x[2]===qq?80:x[2].startsWith(qq)?40:0)+(x[3].split(';').some(z=>z.trim()===qq)?60:0);for(const w of p){if(x[6].includes(w))s+=20;else if(x[6].some(z=>z.startsWith(w)))s+=14;else if(w.length>2&&x[2].includes(w))s+=9;else if(w.length>3&&x[6].some(z=>z.length>3&&lev(z,w)<2))s+=7;else if(w.length>2&&x[4].includes(w))s+=4;else return 0}return[s,x[0],x[1]]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,9)}
$('#busca').insertAdjacentHTML('beforeend',svg('search'));const qi=$('#q'),ac=$('#achados');let sel=0;
function lista(){const r=procura(qi.value);if(qi.value.trim().length>2)window.MED?.busca(r.length>0);sel=0;ac.hidden=!qi.value.trim();qi.setAttribute('aria-expanded',!ac.hidden);ac.innerHTML=r.length?r.map(([,n,i],k)=>{const t=n==='t'?i:n==='s'?SUBS[i].t:METODOS[i].t,ic=n==='t'?TEMAS[i].ic:n==='s'?SUBS[i].ic:SUBS[METODOS[i].u].ic,o=n==='t'?TEMAS[i]:n==='s'?SUBS[i]:METODOS[i];return`<button role="option" aria-selected="${!k}" data-n="${n}" data-i="${i}">${bola(t,ic)}<span><b>${E(o.n)}</b><small>${n==='t'?'Tema':n==='s'?'Subtema de '+E(TEMAS[t].n):E(TEMAS[t].n)+', '+E(SUBS[o.u].n)+(ART[o.n]?(NIV[o.n]?.[0]===1?' · modelo com revisão prioritária':' · com modelo'):'')}</small></span></button>`}).join(''):'<p>Nada com esse nome. Tente uma sigla ou o nome do software.</p>'}
const pega=b=>{if(!b)return;qi.value='';ac.hidden=true;qi.blur();if(st.sit!=null&&!(b.dataset.n==='m'&&SITUACOES[st.sit].m.includes(+b.dataset.i)))rota(null,0);vai(b.dataset.n,+b.dataset.i)};
qi.addEventListener('input',lista);qi.addEventListener('focus',()=>qi.value&&lista());qi.addEventListener('keydown',e=>{const o=[...ac.querySelectorAll('button')];if(e.key==='Enter'){e.preventDefault();pega(o[sel])}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!o.length)return;sel=(sel+(e.key==='ArrowDown'?1:-1)+o.length)%o.length;o.forEach((b,k)=>b.setAttribute('aria-selected',k===sel));o[sel].scrollIntoView({block:'nearest'})}else if(e.key==='Escape'){e.stopPropagation();qi.value='';ac.hidden=true;qi.blur()}});
ac.addEventListener('pointerdown',e=>{e.preventDefault();pega(e.target.closest('button'))});qi.addEventListener('blur',()=>setTimeout(()=>ac.hidden=true,150));

// ---------- ajuda, notas, lente e teclado ----------
const dlg=$('#dlg'),janela=(t,h)=>{dlg.innerHTML=`<div class="dh"><h2 id="dlg-t">${t}</h2><button aria-label="Fechar" data-f>${svg('x')}</button></div><div class="dc">${h}</div>`;dlg.showModal()};dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-f]'))dlg.close()});
$('#b-ajuda').innerHTML=svg('circle-help');$('#b-notas').innerHTML=svg('trophy');$('#z-tudo').innerHTML=svg('locate-fixed');
$('#b-ajuda').onclick=()=>janela(`Como ler e navegar: ${MODELOS[modelo].n}`,`<div class="aj">${W3.leitura.map(l=>`<p>${svg(l[0])}<span>${l[1]}</span></p>`).join('')}</div><div class="aj" style="border-top:1px solid var(--line);padding-top:12px"><p>${svg('move-3d')}<span>Arraste para girar. Com o botão direito, ou dois dedos, você desliza o mapa.</span></p><p>${svg('zoom-in')}<span>Role ou faça a pinça para chegar perto. Os nomes aparecem conforme a distância.</span></p><p>${svg('mouse-pointer-click')}<span>Toque em um tema, subtema ou método para voar até ele e abrir a ficha.</span></p><p>${svg('route')}<span>Em Jornada do cliente, escolha um tipo de empresa e siga os métodos em ordem.</span></p><p>${svg('map')}<span>O mapa pequeno mostra os 13 temas vistos de cima e para onde você olha.</span></p><p>${svg('search')}<span>Teclado: / busca, Esc volta um nível, setas trocam de tema, subtema ou parada.</span></p></div>`);
$('#b-notas').onclick=()=>janela('Notas dos três modelos',`<div class="fim">${Object.entries(MODELOS).map(([k,m],i)=>`<div style="background:${m.b}"><span>${svg(m.ic)}${m.n}</span><b>${FINAIS[i].toFixed(1).replace('.',',')}</b></div>`).join('')}</div><p>Notas de 0 a 10 dadas por quem construiu, com base em medições na página e em leitura crítica. A nota final é a média ponderada pelos pesos.</p><div>${NOTAS.map(n=>`<div class="nt"><h3>${E(n.c)}<small>peso ${n.p}</small></h3>${Object.values(MODELOS).map((m,i)=>`<div class="br"><span>${m.n}</span><i style="--v:${n.v[i]};--b:${m.b}"></i><b>${String(n.v[i]).replace('.',',')}</b></div>`).join('')}<p>${E(n.t)}</p></div>`).join('')}</div>`);
const zoom=f=>{ctl.autoRotate=false;const o=cam.position.clone().sub(ctl.target);o.setLength(Math.max(ctl.minDistance,Math.min(ctl.maxDistance,o.length()*f)));voa({alvo:ctl.target.clone(),pos:o.add(ctl.target)},.45)};
$('#z-mais').onclick=()=>zoom(.68);$('#z-menos').onclick=()=>zoom(1.45);$('#z-tudo').onclick=()=>vai('');
addEventListener('keydown',e=>{if(e.target.matches?.('input')||dlg.open||!$('#abertura').classList.contains('fora'))return;if(e.key==='/'){e.preventDefault();qi.focus()}else if(e.key==='Escape')jm?fechaJ():sobe();else if(e.key==='+'||e.key==='=')zoom(.68);else if(e.key==='-')zoom(1.45);else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1;e.preventDefault();if(st.sit!=null)anda(d);else if(!nivel())vai('t',ANEL[0]);else{const b=$('#painel .pp')?.children[d>0?1:0];b?.click()}}});

// ---------- troca de modelo ----------
let abrindo=0;
async function abre(k,op={}){if(!MODELOS[k]||abrindo)return;$('#abertura').classList.add('fora');if(k===modelo){return}abrindo=1;const veu=$('#veu');veu.classList.add('on');
 try{const mod=await import(`./${k}.js`);if(modelo&&!calmo)await new Promise(r=>setTimeout(r,430));
  if(W3){W3.jornada(null);W3.descarta?.();limpa(cena)}comp?.dispose();comp=null;cena=new T.Scene();modelo=k;window.MED?.modelo(k);document.body.dataset.modelo=k;U.noite.value=0;
  W3=mod.criar({cena,cam,ren,q:qual,parado:calmo,st});ren.toneMappingExposure=W3.exposicao;ren.shadowMap.needsUpdate=true;[ctl.minDistance,ctl.maxDistance,ctl.maxPolarAngle]=W3.lim;
  if(W3.brilho&&par.get('q')!=='baixa'){const[{EffectComposer},{RenderPass},{UnrealBloomPass},{OutputPass}]=await Promise.all(['EffectComposer','RenderPass','UnrealBloomPass','OutputPass'].map(f=>import(`../vendor/postprocessing/${f}.js`)));comp=new EffectComposer(ren,new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4}));comp.addPass(new RenderPass(cena,cam));comp.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),W3.brilho,.7,.72));comp.addPass(new OutputPass)}
  await document.fonts?.ready;mede();montaRot();mapa();document.querySelectorAll('#modelos button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===k));document.title=MODELOS[k].n+' · Arsenal 3D de Engenharia de Produção';try{history.replaceState(null,'','#'+k)}catch{}
  const n=nivel(),i=n?st[n]:0,ab=ajusta(W3.abre,'');ctl.target.copy(ab.alvo);cam.position.copy(ab.pos);cam.lookAt(ab.alvo);if(st.sit!=null){W3.jornada(SITUACOES[st.sit].m);W3.passo?.(st.passo,1);numera()}
  vai(n,i,{t:n?2:3.4});peso.agora.set(peso.alvo);medir=0;q0=0}
 catch(e){console.error(e);const p=$('#abertura');p.classList.remove('fora');p.querySelector('.cab p').textContent='Não consegui abrir este modelo agora. Recarregue a página e tente de novo.'}
 veu.classList.remove('on');abrindo=0}
addEventListener('hashchange',()=>abre(location.hash.slice(1)));

// ---------- laço ----------
let ant=0,medir=0,q0=0,tempo=0;const fixo=par.has('passo');
function quadro(dt){if(!W3)return;tempo+=dt;U.tempo.value=calmo?0:tempo;peso.passo(calmo?1:dt);const k=calmo?1:1-Math.exp(-dt*6);marg.ax+=(marg.x-marg.ax)*k;marg.ay+=(marg.y-marg.ay)*k;cam.setViewOffset(W,H,marg.ax,marg.ay,W,H);
 if(voo)passoVoo(dt);else ctl.update(dt);W3.piso?.(cam);cam.updateMatrixWorld();W3.atualiza(dt,U.tempo.value,st);trot-=dt;rotula();mapaCam();ren.info.reset();comp?comp.render(dt):ren.render(cena,cam)}
function laco(t){requestAnimationFrame(laco);if(document.hidden||$('#abertura').classList.contains('fora')===false&&!W3)return;const dt=Math.min(.05,(t-ant)/1000||.016),bruto=t-ant;ant=t;if(!$('#abertura').classList.contains('fora'))return;quadro(dt);
 // qualidade adaptativa: se o aparelho não dá conta, reduz a resolução e depois o brilho
 if(!par.has('q')&&bruto<400){medir+=bruto;if(++q0===70){const m=medir/70;medir=q0=0;if(m>26&&dpr>.8){dpr=Math.max(.75,dpr*.8);ren.setPixelRatio(dpr);mede()}else if(m>30&&comp){comp.dispose();comp=null}}}}
if(!fixo)requestAnimationFrame(laco);
window.arsenal={vai,rota,abre,anda,quadro,st,cam,ctl,ren,peso,rots:()=>rots,get cena(){return W3},voando:()=>!!voo};
mede();trilho();jornada();pesa();const h0=location.hash.slice(1);if(MODELOS[h0])abre(h0);
