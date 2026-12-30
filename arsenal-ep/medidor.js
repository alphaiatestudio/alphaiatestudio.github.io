/* Medidor do Arsenal. Conta o uso sem identificar ninguém: não há código de pessoa, de aparelho nem de sessão.
   Só saem do navegador o nome de um evento da lista, o método ou tema a que ele se refere e o perfil que a pessoa escolheu.
   Nunca enviar: texto digitado, termos de busca, endereço da página, dados do aparelho. */
(function(w,d){'use strict';
var ENDERECO='https://arsenal-uso.alphaiate.workers.dev',SITIO='https://alphaiatestudio.github.io',AVISO=SITIO+'/arsenal-ep/como-medimos.html';
if(w.MEDIDOR_TESTE){ENDERECO=w.MEDIDOR_TESTE;AVISO='/arsenal-ep/como-medimos.html'}else if(location.origin!==SITIO)ENDERECO='';
var CH='arsenal-medicao',PERFIS={estudante:'Estudante',engenheiro:'Engenheiro(a)',professor:'Professor(a)',outros:'Outro'};
function ler(a,k){try{return JSON.parse(a().getItem(k))||{}}catch(e){return{}}}
function gravar(a,k,v){try{a().setItem(k,JSON.stringify(v))}catch(e){}}
var L=function(){return w.localStorage},S=function(){return w.sessionStorage};
var pref=ler(L,CH),aba=ler(S,CH),fila=[],mandados=0,relogio=0;
var naoRastreie=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
function ligado(){return /^http/.test(ENDERECO)&&!naoRastreie&&pref.aceito===1}
function envia(){clearTimeout(relogio);relogio=0;if(!fila.length||!ligado()){fila=[];return}
 var e=fila.splice(0,40);
 try{fetch(ENDERECO+'/e',{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({p:pref.perfil||'',e:e}),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(function(){})}catch(x){}
 if(fila.length)envia()}
function conta(ev,alvo){if(!ligado()||mandados>=300)return;mandados++;fila.push([ev,alvo||'']);if(fila.length>=40)envia();else if(!relogio)relogio=setTimeout(envia,8000)}
function slug(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}

/* visita: uma por aba. Página aberta a partir do próprio Arsenal não conta de novo. */
var cam=location.pathname,art=(cam.match(/\/artefatos\/([\w-]+)\.html$/)||[])[1]||(/\/artefatos\/$/.test(cam)?'index':''),onde=/\/arsenal-3d\//.test(cam)?'3d':art?'artefatos':'2d';
var deDentro=d.referrer.indexOf(location.origin+'/arsenal-')===0;
function visita(){if(!ligado()||aba.v)return;aba.v=1;if(!deDentro){aba.dono=1;conta('visita',onde)}gravar(S,CH,aba)}
aba.m=aba.m||[];visita();

/* um método aberto conta uma vez por aba; o terceiro diferente marca a visita como exploração */
function metodo(nome){if(!ligado())return;var s=slug(nome);if(aba.m.indexOf(s)>=0)return;aba.m.push(s);conta('metodo',s);if(aba.m.length===3&&aba.dono)conta('tres_metodos');gravar(S,CH,aba);if(aba.m.length===2)cartao()}
var vistos={};function uma(ev,alvo){if(!ligado())return;var k=ev+'|'+alvo;if(vistos[k])return;vistos[k]=1;conta(ev,alvo)}
var tb=0;function busca(achou){clearTimeout(tb);tb=setTimeout(function(){conta('busca',achou?'achou':'nada')},1500)}

/* tempo ativo: para de correr com a aba escondida ou após 60 s sem mexer */
var ativo=0,ult=Date.now(),mexeu=Date.now(),fechou=0;
setInterval(function(){var n=Date.now();if(!d.hidden&&n-mexeu<6e4)ativo+=Math.min(n-ult,2e3);ult=n},1e3);
['pointerdown','pointermove','keydown','scroll','wheel'].forEach(function(t){w.addEventListener(t,function(){mexeu=Date.now()},{passive:true,capture:true})});
w.addEventListener('pagehide',function(){if(!fechou){fechou=1;var m=ativo/6e4;conta('tempo',onde+(m<1?'-ate-1':m<5?'-1-a-5':m<15?'-5-a-15':'-mais-15'))}envia()});
d.addEventListener('visibilitychange',function(){if(d.hidden)envia()});

/* Aceite: nada é contado nem enviado antes dele. Depois, o cartão de perfil aparece uma vez por navegador. Nenhum dos dois bloqueia a tela. */
var CSS='#mdc{position:fixed;left:12px;bottom:12px;z-index:60;width:min(360px,calc(100vw - 24px));box-sizing:border-box;background:#0d322d;color:#f3efe2;border:1px solid #d9b45f;border-radius:14px;padding:14px 16px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 30px #0006}#mdc p{margin:0 28px 10px 0}#mdc a,#mda a{color:inherit;text-decoration:underline}#mdc .f,#mda .f{display:flex;flex-wrap:wrap;gap:8px}#mdc button,#mda button{min-height:44px;padding:6px 14px;border-radius:10px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;cursor:pointer}#mdc button:hover,#mda button:hover{background:#fff2}#mdc .mdx{position:absolute;right:4px;top:4px;border:0;min-width:44px;font-size:20px}#mdc small{display:block;margin-top:10px}#mda{background:#0d322d;color:#f3efe2;padding:22px 16px;font:16px/1.5 system-ui,sans-serif;text-align:center}#mda .f{justify-content:center;margin-top:10px}#mda p{margin:0}#mda small{display:block;margin-top:14px}@media print{#mdc,#mda{display:none!important}}';
function estilo(){if(d.getElementById('mds'))return;var s=d.createElement('style');s.id='mds';s.textContent=CSS;d.head.appendChild(s)}
function cartao(){if(!ligado()||pref.visto||d.getElementById('mdc'))return;estilo();var c=d.createElement('div');c.id='mdc';c.setAttribute('role','region');c.setAttribute('aria-label','Sobre a contagem de uso');
 c.innerHTML='<button class="mdx" data-mp="" aria-label="Fechar">×</button><p>Qual destes perfis é o seu? Ajuda a melhorar o Arsenal e não identifica você.</p><div class="f">'+Object.keys(PERFIS).map(function(k){return'<button data-mp="'+k+'">'+PERFIS[k]+'</button>'}).join('')+'</div><small>Contamos o uso sem saber quem você é. <a href="'+AVISO+'" target="_blank" rel="noopener">Como funciona e como desligar</a></small>';
 c.addEventListener('click',function(e){var b=e.target.closest('[data-mp]');if(!b)return;pref.visto=1;if(PERFIS[b.dataset.mp]){pref.perfil=b.dataset.mp;conta('perfil')}gravar(L,CH,pref);c.remove()});d.body.appendChild(c)}

function aceita(sim){pref.aceito=sim?1:0;if(!sim){fila=[];pref.perfil=''}gravar(L,CH,pref);if(sim){visita();modeloAberto()}}
function pede(){if(w.MEDIDOR_SEM_PEDIDO||!/^http/.test(ENDERECO)||naoRastreie||pref.aceito!==undefined||d.getElementById('mdc'))return;estilo();var c=d.createElement('div');c.id='mdc';c.setAttribute('role','region');c.setAttribute('aria-label','Pedido para contar o uso');
 c.innerHTML='<p style="margin-right:0"><b>Podemos contar como você usa o Arsenal?</b><br>Contamos quais métodos e modelos são abertos, para saber o que melhorar. Não identifica você.</p><div class="f"><button data-ac="1">Aceitar</button><button data-ac="0">Não aceitar</button></div><small>Nada é enviado antes do aceite. <a href="'+AVISO+'" target="_blank" rel="noopener">O que é contado</a></small>';
 c.addEventListener('click',function(e){var b=e.target.closest('[data-ac]');if(!b)return;c.remove();aceita(b.dataset.ac==='1')});d.body.appendChild(c)}

/* artefatos: abriu, começou (primeiro campo mexido), concluiu (exportou depois de mexer), baixou (qualquer exportação) */
var posto=0;function artefato(){if(posto)return;posto=1;uma('abriu',art);var mexeuCampo=0;
 d.addEventListener('input',function(e){if(!e.isTrusted||mexeuCampo||!e.target.closest('#app'))return;mexeuCampo=1;uma('comecou',art);cartao()},true);
 d.addEventListener('click',function(e){var b=e.target.closest('#app [data-a]');if(!e.isTrusted||!b||!/^(xls|pdf|imp|mod)$/.test(b.dataset.a))return;uma('baixou',art);if(mexeuCampo&&b.dataset.a!=='mod')uma('concluiu',art)},true);
 estilo();var q=d.createElement('div');q.id='mda';q.innerHTML='<div data-q><p>Este modelo ajudou você?</p><div class="f"><button data-r="sim">Ajudou</button><button data-r="nao">Não ajudou</button></div></div><small>Contamos o uso sem identificar você. <a href="'+AVISO+'" target="_blank" rel="noopener">Como funciona</a></small>';
 var z=q.querySelector('[data-q]'),passo=0;q.addEventListener('click',function(e){var r=e.target.closest('[data-r]');if(!r)return;r=r.dataset.r;
  if(!passo){passo=1;uma('ajudou_'+r,art);if(pref.salvar){z.innerHTML='<p>Obrigado!</p>';return}z.innerHTML='<p>Obrigado! Se existisse uma conta grátis para guardar seus trabalhos, você usaria?</p><div class="f"><button data-r="sim">Usaria</button><button data-r="nao">Não preciso</button></div>'}
  else{conta('salvar_'+r);pref.salvar=1;gravar(L,CH,pref);z.innerHTML='<p>Anotado. Obrigado!</p>'}});
 d.body.appendChild(q)}
function modeloAberto(){if(art&&art!=='index'&&ligado())artefato()}
function inicio(){pede();modeloAberto()}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',inicio);else inicio();

w.MED={tema:function(n){uma('tema',slug(n))},metodo:metodo,modelo:function(k){uma('modelo',k)},jornada:function(n){uma('jornada',slug(n))},busca:busca,baixou:function(n){uma('baixou',n)},ligado:ligado,impedido:naoRastreie,
 desliga:function(v){var c=d.getElementById('mdc');if(c)c.remove();aceita(!v)},fora:function(){return pref.aceito!==1}};
d.addEventListener('click',function(e){var a=e.isTrusted&&e.target.closest&&e.target.closest('a[href$=".xlsx"]');if(a)uma('baixou',a.getAttribute('href').replace(/^.*\/|\.xlsx$/g,''))},true);
})(window,document);
