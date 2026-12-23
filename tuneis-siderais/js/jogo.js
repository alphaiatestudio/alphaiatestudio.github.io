// Fluxo do jogo: início → rota → nave → posição do celular → túnel → resultado.
// A mesma página serve quatro artefatos: window.WS.parte = 'jogo' | 'rotas' | 'hangar' | 'tunel'.
import { LASERS, NAVES, NOTAS, VERSAO, naveDe, sincronizar } from './dados.js';
import { P, TIPOS_LASER } from './parametros.js';
import { criarOficina, lembrar } from './oficina.js';
import { TIPOS, encurtar, novaGalaxia } from './galaxia.js';
import { bater, criar, estrelas, guia, minutos, passo, retomar, trocar, volta as arco } from './travessia.js';
import { ALVOS } from './laser.js';
import { ITENS, MODOS, cheia, gastoMotor, mudarModo } from './energia.js';
import { Inclinacao } from './inclinacao.js';
import { TEXTURAS, Tunel } from './tunel.js';
import { criarMapa } from './mapa3d.js';
import { CORES, criarPalco } from './naves3d.js';
import { GameAudio } from './som.js';

const $ = id => document.getElementById(id), PARTE = window.WS.parte, LINKS = window.WS.links;
const el = (tag, props = {}, ...f) => { const e = Object.assign(document.createElement(tag), props); e.append(...f); return e; };
const svg = (vb, inner) => { const d = document.createElement('div'); d.innerHTML = `<svg viewBox="${vb}">${inner}</svg>`; return d.firstChild; };
const num = v => v.toFixed(1).replace('.', ',').replace(',0', '');

/* ---------- escolhas guardadas neste aparelho ---------- */
const E = { modo: 'aventura', rapido: false, faixa: 'normal', guia: 'auto', controle: 'inclinar', cabine: false, textura: 'placas', quieto: matchMedia('(prefers-reduced-motion: reduce)').matches, letras: false, voz: false, som: true, fps: false, rota: 'media', semente: 'ALPHA-7', nave: 'prumo', custom: { ...NAVES[4].n }, laserCustom: 'leque', tut: false, lume: 'auto', prismas: 0 };
lembrar(); sincronizar();
try { const g = JSON.parse(localStorage.getItem('ws_07') || '{}'); for (const k in g) if (k in E && typeof g[k] === typeof E[k]) E[k] = g[k]; } catch (e) { /* sem memória: começa do zero */ }
const guardar = () => { try { localStorage.setItem('ws_07', JSON.stringify(E)); } catch (e) { /* idem */ } };
// Os artefatos separados passam a escolha pelo endereço: #rota-curta-nave-casulo-gal-7
{
  const h = location.hash.slice(1), r = /rota-(curta|media|longa)/.exec(h), n = /nave-(prumo|casulo|vigia|brasa|custom)(?:-([1-5]{5}))?/.exec(h), g = /gal-([a-zA-Z0-9]+)/.exec(h), l = /laser-([a-z]+)/.exec(h);
  if (l && LASERS[l[1]]) E.laserCustom = l[1]; if (r) E.rota = r[1]; if (g) E.semente = 'G' + g[1];
  if (n) { E.nave = n[1]; if (n[2]) { const v = n[2].split('').map(Number); if (v.reduce((a, b) => a + b) <= P.pontosNave) NOTAS.forEach((x, i) => { E.custom[x.id] = v[i]; }); } }
}
const etiqueta = comNave => `#rota-${E.rota}${comNave ? `-nave-${E.nave}${E.nave === 'custom' ? '-' + NOTAS.map(n => E.custom[n.id]).join('') + '-laser-' + E.laserCustom : ''}` : ''}${E.semente[0] === 'G' ? '-gal-' + E.semente.slice(1) : ''}`;
const laserDe = () => { const l = E.nave === 'custom' ? E.laserCustom : naveDe(E.nave).laser; return LASERS[l] ? l : 'duplo'; };
const notasDe = () => (E.nave === 'custom' ? E.custom : naveDe(E.nave).n);

/* ---------- peças ---------- */
let G = null, mapa = null, palco = null, S = null, estado = 'inicio', demo = null, tut = null, acum = 0, conta = 0;
const som = new GameAudio(), inc = new Inclinacao($('arrasto')), T = new Tunel($('cv-tunel'));
const rotaAtual = () => (E.rapido ? encurtar(G.rotas[E.rota]) : G.rotas[E.rota]);

const TOQUE = matchMedia('(pointer: coarse)').matches; let comSetas = null, preparado = false, centrar = false;
// Os botões de seta aparecem sempre que a inclinação não estiver respondendo: a nave nunca fica sem comando.
function setas() { const v = TOQUE && !inc.temSensor(); if (v === comSetas) return; comSetas = v; $('jogo').classList.toggle('setas', v); if (!v) mover(null); if (S && S.tut && S.tut.i >= 0) textoLicao(); }
function mover(id, d) { if (id === null) dedos.clear(); else if (d) dedos.set(id, d); else dedos.delete(id); inc.dir = Math.sign([...dedos.values()].reduce((a, b) => a + b, 0)); $('b-esq').classList.toggle('on', [...dedos.values()].includes(-1)); $('b-dir').classList.toggle('on', [...dedos.values()].includes(1)); }
const dedos = new Map();
function aplicar() {
  const h = document.documentElement.classList; h.toggle('letras', E.letras); h.toggle('quieto', E.quieto);
  inc.usarSensor = E.controle !== 'botoes'; $('b-mover').textContent = E.controle === 'botoes' ? 'Mover: botões' : 'Mover: inclinando'; $('b-centro').hidden = !TOQUE || E.controle === 'botoes'; $('b-mover').hidden = !TOQUE; setas();
  T.calmo = E.quieto; if (!TEXTURAS.some(x => x[0] === E.textura)) E.textura = 'placas'; T.cabine = E.cabine; T.texturizar(E.textura); $('jogo').classList.toggle('cabine', E.cabine); $('b-tex').textContent = 'Túnel: ' + TEXTURAS.find(x => x[0] === E.textura)[1]; $('b-cam').textContent = E.cabine ? 'Câmera: dentro' : 'Câmera: atrás'; $('pv-textura').value = E.textura; inc.faixa = E.faixa; som.setMuted(!E.som); som.setVolume(P.volGeral); { const r = document.documentElement.style; r.setProperty('--tut', P.tutOpaco); r.setProperty('--av', P.avisoOpaco); r.setProperty('--bt', P.botaoTam); r.setProperty('--bo', P.botaoOpaco); $('jogo').classList.toggle('trocado', P.ladosTrocados); $('nivel').style.display = P.verNivel ? '' : 'none'; $('h-pontos').style.display = P.verPontos ? '' : 'none'; }
  document.querySelectorAll('[data-voo]').forEach(b => b.style.setProperty('--c', P[MODOS[b.dataset.voo].cor]));
  $('fps').hidden = !E.fps; if (mapa) mapa.calmo = E.quieto; if (palco) palco.calmo = E.quieto;
  document.querySelectorAll('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === E.modo)); $('k-rapido').checked = E.rapido;
  guardar();
}
function falar(t) { if (!E.voz || !window.speechSynthesis) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { /* aparelho sem voz */ } }

const TELAS = ['inicio', 'rota', 'nave', 'pronto', 'jogo', 'pausa', 'fim', 'ajustes', 'oficina'];
function ir(id) {
  if (estado === 'jogo' && id !== 'jogo') soltar(); document.body.classList.toggle('oficina', id === 'oficina'); if (document.activeElement) document.activeElement.blur();
  estado = id; T.resize(); const sobre = id === 'pausa' || id === 'fim';
  for (const t of TELAS) $(t).hidden = !(t === id || (sobre && t === 'jogo'));
  if (mapa && id !== 'rota') mapa.desligar(); if (palco && id !== 'nave') palco.desligar();
  $('cv-tunel').style.visibility = id === 'rota' || id === 'nave' ? 'hidden' : '';
  if (id === 'rota') telaRota(); if (id === 'nave') telaNave(); if (id === 'pronto') telaPronto();
  if (id === 'inicio' || id === 'pronto') iniciarDemo();
  const foco = $(id).querySelector('h1,h2'); if (foco && id !== 'jogo') { foco.tabIndex = -1; foco.focus({ preventScroll: true }); foco.style.outline = 'none'; }
}

/* ---------- 1. rota ---------- */
const FORMA = { calmo: 'M1 8Q15 -3 29 8', nebulosa: 'M1 8Q15 -3 29 8', detritos: 'M1 11L8 2 15 11 22 2 29 11', mare: 'M1 11L6 1 12 11 18 1 24 11 29 3', atalho: 'M1 12Q15 -10 29 12' };
const fita = r => { const f = el('span', { className: 'fita' }); for (const t of r.trechos) { const i = el('i'); const s = svg('0 0 30 13', `<path d="${FORMA[t.tipo]}" fill="none" stroke="${TIPOS[t.tipo].cor}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`); s.setAttribute('preserveAspectRatio', 'none'); i.append(s); f.append(i); } return f; };
const perigo = r => { const m = r.trechos.reduce((a, t) => a + t.haz, 0) / r.trechos.length; return m > 0.42 ? ['Perigo alto', '▲▲▲'] : m > 0.26 ? ['Perigo médio', '▲▲'] : ['Perigo baixo', '▲']; };
function lista(r) { const c = {}; r.trechos.forEach(t => { if (t.tipo !== 'calmo') c[t.tipo] = (c[t.tipo] || 0) + 1; }); const p = Object.entries(c).map(([k, n]) => `${TIPOS[k].nome.toLowerCase()}${n > 1 ? ` (${n})` : ''}`); return (p.length ? 'Tem ' + p.join(', ') + '. ' : 'Quase toda calma. ') + (r.postos ? `${r.postos === 1 ? 'Um posto conserta' : r.postos + ' postos consertam'} o casco.` : 'Nenhum posto de reparo.'); }
const quanto = (r, n) => (E.rapido ? '1 min e meio' : `cerca de ${Math.round(minutos(r, n))} min`);
function telaRota() {
  if (!mapa) mapa = criarMapa($('cv-mapa')); mapa.calmo = E.quieto;
  if (mapa.g !== G) { mapa.carregar(G, $('tags')); mapa.g = G; }
  $('historia').innerHTML = G.story.text.split('. ')[0] + '.'; // texto gerado pelo próprio jogo
  const box = $('rotas'); box.textContent = '';
  for (const r of Object.values(G.rotas)) {
    const p = perigo(r), b = el('button', { type: 'button' }, el('b', { textContent: r.nome }), el('span', { className: 'tempo', textContent: quanto(r, notasDe()) }), el('span', { className: 'lema2', textContent: r.lema }), el('span', { className: 'risco', textContent: `${p[1]} ${p[0]}` }), fita(r));
    b.setAttribute('aria-pressed', r.id === E.rota); if (r.id === E.rota) b.append(el('span', { className: 'vai', textContent: lista(r) }));
    b.onclick = () => { E.rota = r.id; som.sfx('ui'); guardar(); telaRota(); falar(`Rota ${r.nome}. ${r.lema}. ${p[0]}. ${quanto(r, notasDe())}.`); }; box.append(b);
  }
  mapa.escolher(E.rota); mapa.ligar(); enquadrar();
}
/* ---------- 2. nave ---------- */
const hex = c => parseInt(c.slice(1), 16);
function coresNave() { for (const x of NAVES) CORES[x.casco] = hex(x.cor); CORES.escudo = hex(P.corEscudo); CORES.chama = hex(P.corChama); }
const vestir = (x, n) => { coresNave(); T.vestir(x.casco, n, x.tiro); };
const COR = { escudo: '#3fd8ff', vida: '#ff7d9b', giro: '#ffb030', facil: '#5cf2b0', motor: '#c3a2ff' };
function dica() {
  const r = rotaAtual(), n = notasDe(), t = k => r.trechos.filter(x => x.tipo === k).length;
  if (E.modo === 'calmo') return `Sua viagem: ${quanto(r, n)}. No modo nunca morre, qualquer nave chega.`;
  let d = 'Esta nave combina com a rota.';
  if (t('detritos') + t('mare') >= 2 && n.escudo + n.vida < 5) d = 'Atenção: rota com muitos obstáculos e nave com pouca proteção.';
  else if (t('mare') && n.giro < 3) d = 'Atenção: a maré puxa a nave, e esta manobra devagar.';
  else if (t('nebulosa') && n.facil >= 4) d = 'Boa escolha: ela ajuda a achar o caminho na névoa.';
  else if (r.id === 'curta' && n.escudo >= 4) d = 'Boa escolha: o escudo segura os sustos da rota curta.';
  return `Sua viagem: ${quanto(r, n)}. ${d}`;
}
const FIG = { rajada: '<path d="M4 13h22M34 13h12M54 13h12"/>', duplo: '<path d="M4 7h20M34 7h20M4 19h20M34 19h20"/>', feixe: '<path d="M4 13h66" stroke-width="8"/>', teleguiado: '<path d="M4 20q30 4 40-6t26-9"/><circle cx="68" cy="6" r="3"/>', leque: '<path d="M4 13L66 3M4 13h66M4 13l62 10"/>' };
function escolheLaser(custom) {
  const box = $('nave-laser'), l = laserDe(), s = svg('0 0 74 26', FIG[l]); box.textContent = ''; s.setAttribute('fill', 'none'); s.setAttribute('stroke', naveDe(E.nave).tiro); s.setAttribute('stroke-width', 4); s.setAttribute('stroke-linecap', 'round');
  box.append(el('span', { textContent: 'Laser:' }), s); if (!custom) { box.append(el('span', { textContent: LASERS[l] })); return; }
  for (const [id, nome] of TIPOS_LASER) { const b = el('button', { type: 'button', textContent: id === 'duplo' ? 'Duplo' : nome.split(' ')[0], title: nome }); b.setAttribute('aria-pressed', id === l); b.onclick = () => { E.laserCustom = id; som.sfx('ui'); guardar(); telaNave(false); }; box.append(b); }
}
function telaNave(so3d = true) {
  if (!palco) palco = criarPalco($('cv-nave')); palco.calmo = E.quieto;
  const nv = naveDe(E.nave), n = notasDe(), custom = E.nave === 'custom', usados = NOTAS.reduce((a, x) => a + n[x.id], 0);
  const ab = $('naves'); ab.textContent = '';
  for (const x of NAVES) { const b = el('button', { type: 'button', textContent: x.nome }); b.setAttribute('aria-pressed', x.id === E.nave); b.onclick = () => { E.nave = x.id; som.sfx('ui'); guardar(); telaNave(); falar(`${x.nome}. ${x.lema}`); }; b.style.setProperty('--nv', x.cor); ab.append(b); }
  escolheLaser(custom);
  $('nave-lema').textContent = custom ? `Reparta ${P.pontosNave} pontos. ${P.pontosNave - usados ? `Faltam ${P.pontosNave - usados}.` : 'Todos usados: tire de um lado para pôr em outro.'}` : nv.lema;
  const box = $('notas'); box.textContent = '';
  for (const x of NOTAS) {
    const v = n[x.id], p = el('div', { className: 'pips' }); p.style.setProperty('--c', COR[x.id]); for (let i = 1; i <= 5; i++) p.append(el('i', { className: i <= v ? 'on' : '' }));
    p.setAttribute('role', 'img'); p.setAttribute('aria-label', `${v} de 5`); const li = el('div', { className: 'nota', title: x.diz }, el('b', { textContent: x.nome }), p);
    if (custom) { const mm = el('div', { className: 'mm' }); for (const [t, d, ok] of [['−', -1, v > 1], ['+', 1, v < 5 && usados < P.pontosNave]]) { const b = el('button', { type: 'button', textContent: t, disabled: !ok }); b.style.opacity = ok ? 1 : 0.35; b.setAttribute('aria-label', `${d > 0 ? 'Mais' : 'Menos'} ${x.nome}`); b.onclick = () => { E.custom[x.id] += d; som.sfx('ui'); guardar(); telaNave(); }; mm.append(b); } li.append(mm); }
    else li.append(el('span', { textContent: v }));
    box.append(li);
  }
  $('nave-dica').textContent = dica(); $('nave-prismas').textContent = `Bateria desta nave: ${Math.round(Math.max(20, P.batCap + (3 - n.motor) * P.batNave))}.${E.prismas ? ` Prismas guardados: ${E.prismas}, para pinturas que ainda vão chegar.` : ''}`;
  coresNave(); if (so3d) palco.mostrar(nv.casco, n); palco.ligar(); enquadrar();
}
function enquadrar() {
  const deitado = innerWidth > innerHeight; T.resize();
  if (mapa && estado === 'rota') mapa.enquadrar(deitado ? 0.26 : 0, deitado ? 0 : 0.3, deitado ? 1.15 : 1);
  if (palco && estado === 'nave') palco.enquadrar(deitado ? 0.26 : 0, deitado ? 0 : 0.3, deitado ? 1.35 : 1.05);
}
/* ---------- 3. posição do celular ---------- */
function telaPronto(msg) {
  $('pronto-plano').textContent = tut === 'antes' ? 'Tutorial' : `Rota ${G.rotas[E.rota].nome.toLowerCase()} com a nave ${naveDe(E.nave).nome}, ${quanto(rotaAtual(), notasDe())}. Modo ${E.modo === 'calmo' ? 'nunca morre' : 'aventura'}.`;
  $('pronto-tit').textContent = TOQUE ? 'Como você quer mover a nave?' : 'Pronto para voar?'; $('pronto-txt').textContent = TOQUE ? 'Inclinando, o celular vira um volante. Se ele pedir permissão, toque em Permitir.' : 'Use as setas para os lados, ou as teclas A e D.'; $('b-pronto').firstChild.textContent = TOQUE ? 'Inclinando' : 'Começar'; $('b-botoes').hidden = !TOQUE; $('pronto').classList.toggle('pc', !TOQUE);
  $('pronto-aviso').hidden = !msg; $('pronto-aviso').textContent = msg || '';
  falar(TOQUE ? 'Como você quer mover a nave? Inclinando o celular ou com botões.' : 'Pronto para voar?');
}
async function preparar(controle) {
  som.unlock(); E.controle = controle; aplicar(); const bs = [$('b-pronto'), $('b-botoes')]; bs.forEach(b => { b.disabled = true; });
  // O pedido do sensor vem antes de tudo: o iPhone só mostra a pergunta dentro do toque.
  const sensor = TOQUE && controle === 'botoes' ? false : inc.ligar();
  try { sessionStorage.setItem('ws_volta', JSON.stringify({ tut: tut === 'antes' })); } catch (e) { /* sem memória */ }
  if (TOQUE && !window.WS.app) { try { const o = screen.orientation; await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await o.lock(o.type); } catch (e) { /* o navegador pode não deixar travar a tela */ } }
  const ok = await sensor; bs.forEach(b => { b.disabled = false; });
  try { sessionStorage.removeItem('ws_volta'); } catch (e) { /* idem */ }
  inc.calibrar(); preparado = true; setas(); if (tut === 'antes') comecarTutorial(); else comecar();
  if (TOQUE && !ok && controle === 'inclinar') avisar('Este aparelho não liberou a inclinação', 'Use as setas da tela para mover a nave.', 4);
}
$('b-pronto').onclick = () => preparar('inclinar'); $('b-botoes').onclick = () => preparar('botoes');

/* ---------- túnel ---------- */
const HEX = c => `<path d="M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z" fill="${c}" stroke="#eaf8ff" stroke-width="1.6"/>`, COR_ = c => `<path d="M12 21S2.500 14.500 2.500 8.300A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.300C21.500 14.500 12 21 12 21z" fill="${c}" stroke="#ffe9ef" stroke-width="1.6"/>`;
function pintarHud() {
  const f = S.f, pôr = (id, n, m, d, nome) => { const b = $(id); b.textContent = ''; for (let i = 0; i < m; i++) b.append(svg('0 0 24 24', d(i < n))); b.setAttribute('aria-label', `${nome}: ${n} de ${m}`); };
  $('h-escudo').hidden = !!S.tut; $('h-vida').hidden = S.calmo || !!S.tut;
  if (!S.tut) { pôr('h-escudo', S.escudo, f.escudo, on => HEX(on ? '#1593bd' : 'rgba(10,20,50,.6)'), 'Escudo'); pôr('h-vida', S.vida, f.vida, on => COR_(on ? '#ff4d78' : 'rgba(40,12,30,.6)'), 'Vida'); }
  marcador(); pintarModo();
  if (S.tut) { $('h-trecho').textContent = 'Tutorial'; $('h-prog').textContent = ''; return; }
  $('h-trecho').textContent = `Trecho ${S.trecho + 1} de ${S.trechos.length}`;
  const p = $('h-prog'); if (p.children.length !== S.trechos.length) { p.textContent = ''; for (const t of S.trechos) { const i = el('i'); i.style.setProperty('--c', TIPOS[t.tipo].cor); p.append(i); } }
}
const CM = ['#35c9ff', '#2ff5a8', '#ffe04a', '#ff9a1f', '#ff3f7f', '#b45cff'];
function marcador() { const m = $('h-marcha'); m.textContent = ''; m.append(el('b', { textContent: S.marcha })); for (let i = 1; i <= P.marchas; i++) { const x = el('i', { className: i <= S.marcha ? 'on' : '' }); x.style.height = 8 + i * 22 / P.marchas + 'px'; x.style.setProperty('--c', CM[i - 1]); m.append(x); } m.setAttribute('aria-label', `Marcha ${S.marcha} de ${P.marchas}`); }
function pintarModo() { const m = MODOS[S.voo]; $('jogo').style.setProperty('--modo', P[m.cor]); document.querySelectorAll('[data-voo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.voo === S.voo)); }
// Bateria: barra, porcentagem e cor. Só mexe na tela quando o número muda.
let batAnt = '';
function pintarBateria() {
  const k = cheia(S), livre = S.nova > 0, pc = livre ? 'livre' : Math.round(k * 100) + '%', sobe = !livre && gastoMotor(S) < 0 && k < 1, chave = pc + sobe + S.apagao; $('h-bat').querySelector('.tubo i').style.transform = `scaleX(${livre ? 1 : k.toFixed(3)})`; if (chave === batAnt) return; batAnt = chave;
  const h = $('h-bat'); h.style.setProperty('--cb', livre ? P.corNova : k < P.lumeBaixa ? '#ff5a4a' : k < 0.5 ? '#ffd23c' : P.corIon); h.classList.toggle('baixa', !livre && k < P.lumeBaixa / 2); h.classList.toggle('sobe', sobe); h.lastChild.textContent = pc; h.setAttribute('aria-label', `Bateria ${pc}`);
}
// Ganhos que sobem perto da nave: raspão, itens.
function brotar(t, cor, grande) { const b = el('b', { textContent: t, className: grande ? 'g' : '' }), x = $('brotos'); b.style.setProperty('--c', cor); while (x.children.length > 2) x.firstChild.remove(); b.style.top = x.children.length * 30 + 'px'; x.append(b); setTimeout(() => b.remove(), 1100); }
/* ---------- Lume, a copiloto ---------- */
const lumeTroca = () => E.lume === 'troca' || (E.lume === 'auto' && S.calmo);
const botaoDica = d => (d.modo ? document.querySelector(`[data-voo=${d.modo}]`) : d.marcha ? $(d.marcha > 0 ? 'b-mais' : 'b-menos') : null);
let dicaNa = null;
function pintarLume() {
  const d = S.lume.dica; if (d !== dicaNa) {
    dicaNa = d; document.querySelectorAll('.pede').forEach(b => b.classList.remove('pede')); $('lume').hidden = !d || !!S.tut;
    if (d) { const b = botaoDica(d); if (b) b.classList.add('pede'); $('lume').classList.toggle('urg', !!d.urg); $('lume').querySelector('b').textContent = d.txt; $('lume').querySelector('small').textContent = lumeTroca() && d.modo ? `Lume trocou para ${MODOS[d.modo].nome}.` : d.sub + (TOQUE || !b ? '' : ' Tecla E.'); }
  }
  if (!d) return; $('lume').lastElementChild.style.transform = `scaleX(${Math.max(0, 1 - d.t / P.lumeTempo).toFixed(3)})`; if (!S.tut && lumeTroca() && d.t > 1.4) aceitarDica();
}
function aceitarDica() { const d = S && S.lume.dica; if (!d || estado !== 'jogo' || conta > 0) return; if (d.modo) mudarModo(S, d.modo); else if (d.marcha) trocar(S, d.marcha); }
let tAviso = 0;
function avisar(t, sub = '', s = 2) { const a = $('aviso'); a.textContent = t; if (sub) a.append(el('small', { textContent: sub })); a.classList.add('on'); tAviso = s * P.avisoTempo; }
const anunciar = () => { const t = S.trechos[S.trecho], x = TIPOS[t.tipo]; avisar(x.nome, x.aviso, 3.4); falar(`${x.nome}. ${x.aviso}`); };
function comecar() {
  tut = null; const nv = naveDe(E.nave), n = { ...notasDe() }; vestir(nv, n);
  S = criar({ rota: rotaAtual(), notas: n, modo: E.modo, semente: G.semente, laser: laserDe() }); S.roupa = [nv, n]; S.nome = nv.nome; S.t0 = 0; $('h-prog').textContent = ''; $('licao').hidden = true; $('jogo').classList.remove('lendo', 'parado', 'semlaser', 'semmodos', 'sembat');
  T.cab.acender(); contar();
}
let acordado = null, lenta = 0;
function contar(s = P.contagem) { ir('jogo'); if (S.roupa && T.dono !== S) { vestir(...S.roupa); T.dono = S; } $('b-laser').style.setProperty('--tiro', S.roupa ? S.roupa[0].tiro : '#ff4fd8'); lenta = 0; demo = null; conta = s; acum = 0; ultimoSeg = 9; $('aviso').classList.remove('on'); pintarHud(); if (navigator.wakeLock && !acordado) navigator.wakeLock.request('screen').then(w => { acordado = w; w.addEventListener('release', () => { acordado = null; }); }).catch(() => {}); }
let ultimoSeg = 9, tremeu = 0;
const CARINHO = ['Tudo bem! Siga o brilho verde.', 'Opa! A nave aguenta. Vamos em frente.', 'Quase! Incline mais cedo.', 'Sem problema. O túnel continua.'];
function flash(leve) { const j = $('jogo'); j.classList.toggle('leve', leve); j.classList.add('batida'); tremeu = 0.28; try { if (P.vibra && navigator.vibrate) navigator.vibrate(leve ? 30 : 80); } catch (e) { /* sem vibração */ } }
function eventos() {
  for (const v of S.ev) switch (v.e) {
    case 'marcha': som.sfx(v.d > 0 ? 'sobe' : 'desce'); marcador(); if (S.tut) S.tut[v.d > 0 ? 'subiu' : 'desceu'] = 1; break;
    case 'tiro': som.sfx(S.laser); break;
    case 'acertou': som.sfx(v.duro ? 'duro' : 'acertou'); T.estilhacar(v.th, S.r, S.s - v.d + 0.6, T.tiro, v.duro ? 5 : 12, 4, 0.4); break;
    case 'destruiu': som.sfx('destruiu'); T.estilhacar(v.th, S.r, S.s - v.d, T.corDe(v.tipo, v.alvo.id), P.ptcDestroi * (v.tipo === 'sentinela' || v.tipo === 'mina' ? 2 : 1), v.tipo === 'mina' ? 11 : 6, 1.1); if (S.tut) S.tut.abateu++; else if (v.pontos >= 200) avisar(`+${v.pontos}`, ALVOS[v.tipo] ? ALVOS[v.tipo].nome : '', 1.1); break;
    case 'modo': som.sfx('sobe'); pintarModo(); T.estilhacar(S.th, S.r, 0.5, T.cor(MODOS[v.m].cor), 70, 4, 0.7); if (!S.tut) brotar('Modo ' + MODOS[v.m].nome, P[MODOS[v.m].cor]); break;
    case 'dica': som.sfx(v.dica.urg ? 'quente' : 'tick'); if (!S.tut) falar(`${v.dica.txt}. ${v.dica.sub}`); break;
    case 'item': {
      const t = v.q.tipo, c = P[ITENS[t].cor]; som.sfx({ ion: 'cell', escama: 'level', prisma: 'anomalyAhead', nova: 'anomalyIn' }[t]); T.estilhacar(v.q.th, S.r, 0, T.cor(ITENS[t].cor), t === 'ion' ? 26 : 70, 4, 0.6);
      if (t === 'prisma') { E.prismas++; guardar(); } brotar(t === 'ion' ? `+${P.ionCarga} bateria` : t === 'escama' ? '+1 escudo' : t === 'prisma' ? `Prisma! ${E.prismas} guardados` : 'Nova: energia livre!', c, t === 'nova'); if (t === 'escama') pintarHud(); break;
    }
    case 'apagao': som.sfx('fuelout'); marcador(); break;
    case 'religou': som.sfx('ion'); break;
    case 'novaFim': som.sfx('desce'); break;
    case 'semcarga': som.sfx('denied'); avisar('Bateria vazia', 'Só a 1ª e a 2ª marcha até recarregar.', 1.6); break;
    case 'quente': som.sfx('quente'); avisar('Laser quente', 'Solte um instante para esfriar.', 1.4); break;
    case 'frio': break;
    case 'quebrou': som.sfx('quebrou'); T.quebrarEscudo(S); T.sacudir(1.35); if (!E.quieto) lenta = P.lenta; if (!S.tut) avisar('O escudo quebrou!', S.calmo ? 'Ele se refaz sozinho.' : 'A próxima batida pega no casco.', 1.8); pintarHud(); break;
    case 'passou': som.sfx('pass'); if (S.tut) S.tut.passou++; break;
    case 'raspou': som.sfx('near'); if (S.tut) S.tut.passou++; T.estilhacar(v.th, S.r + 0.3, S.s - v.d, T.cor('corGota'), v.fio ? 40 : 20, 6, 0.45); if (v.fio && !E.quieto) T.tremor = Math.max(T.tremor, 0.35); brotar(`${v.fio ? 'Por um fio!' : 'Raspão'}${v.combo > 1 ? ' ×' + v.combo : ''} +${v.pontos}`, v.fio ? '#ffe04a' : '#ffffff', v.fio || v.combo >= 3); break;
    case 'gota': som.sfx('cell'); break;
    case 'escudo': som.sfx('ion'); brotar('+1 escudo', P.corEscudo); pintarHud(); break;
    case 'posto': som.sfx('level'); avisar('Posto de reparo', v.casco ? 'Casco consertado e bateria recarregada.' : 'Bateria recarregada.', 2.4); pintarHud(); break;
    case 'trecho': som.sfx('shortcut'); anunciar(); pintarHud(); break;
    case 'esbarrou': som.sfx('bump'); T.sacudir(); T.quebrarEscudo(S, P.ptcBatida); flash(true); pintarHud(); avisar(CARINHO[Math.max(0, S.batidas - 1) % 4], '', 1.8); break;
    case 'bateu': som.sfx('hit'); T.sacudir(); T.quebrarEscudo(S, P.ptcBatida); flash(true); if (S.tut) avisar('O escudo segurou.', '', 1.5); else if (S.escudo) avisar('O escudo segurou', '', 1.8); pintarHud(); break;
    case 'casco': som.sfx('hit'); T.sacudir(); T.estilhacar(S.th, S.r, 0, T.cor('corChama'), P.ptcBatida, 5, 0.8); flash(false); if (S.vida > 0) avisar('Casco atingido!', '', 1.6); pintarHud(); break;
    case 'avariada': som.sfx('lost'); som.stopRun(); setTimeout(() => { if (S && S.fim === 'avariada') telaFim(); }, 700); break;
    case 'fim': som.sfx('arrive'); som.stopRun(); setTimeout(() => { if (S && S.fim === 'chegou') telaFim(); }, 900); break;
  }
  S.ev.length = 0;
}

/* ---------- tutorial: cada lição espera a pessoa conseguir ---------- */
const CEL = a => `<svg viewBox="0 0 110 74"><g transform="rotate(${a} 55 37)"><rect x="18" y="16" width="74" height="42" rx="7" fill="#18234f" stroke="#f2f5ff" stroke-width="3"/><path d="M55 25l10 22-10-5-10 5z" fill="#FFB030"/></g>${a ? `<path d="${a > 0 ? 'M80 8q18 6 22 24m-9-6 9 7 5-10' : 'M30 8Q12 14 8 32m9-6-9 7-5-10'}" fill="none" stroke="#5CF2B0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>`;
const lado = () => S.th - S.tut.th0;
const LICOES = [
  { txt: 'Isto é um buraco de minhoca: um atalho entre duas estrelas. A nave voa sozinha para a frente.', fig: '<svg viewBox="0 0 110 74"><g fill="none" stroke="#3cf0b0" stroke-width="3"><ellipse cx="55" cy="37" rx="34" ry="33"/><ellipse cx="55" cy="37" rx="22" ry="21" opacity=".7"/><ellipse cx="55" cy="37" rx="12" ry="11" opacity=".45"/></g><circle cx="55" cy="37" r="5" fill="#fff"/></svg>' },
  { txt: 'Incline o celular para a direita.', bt: 'Segure a seta da direita.', pc: 'Segure a seta para a direita.', fig: CEL(20), ini: () => { S.tut.th0 = S.th; }, p: () => lado() / 0.9 },
  { txt: 'Muito bem! Agora incline para a esquerda.', bt: 'Muito bem! Agora a seta da esquerda.', pc: 'Muito bem! Agora a seta para a esquerda.', fig: CEL(-20), ini: () => { S.tut.th0 = S.th; }, p: () => -lado() / 0.9 },
  { txt: 'Pegue 6 centelhas douradas. Elas mostram o caminho.', fig: '<svg viewBox="0 0 110 74"><g fill="#FFB030"><path d="M20 40l7-12 7 12-7 12zM48 32l8-13 8 13-8 13zM78 40l7-12 7 12-7 12z"/></g></svg>', ini: () => { S.colhidas = 0; const b = S.th; for (let i = 0; i < 160; i++) S.gotas.push({ d: S.s + 45 + i * 5.5, th: b + Math.sin(i * 0.12) * 1.1, on: true }); }, p: () => S.colhidas / 6 },
  { txt: 'Parede à frente! Passe pelo caminho verde, duas vezes.', fig: '<svg viewBox="0 0 110 74"><path d="M35 57A29 29 0 1 1 75 57" fill="none" stroke="#ff5c84" stroke-width="9"/><path d="M39 61A29 29 0 0 0 71 61" fill="none" stroke="#5CF2B0" stroke-width="9"/></svg>', ini: () => { S.gotas.length = 0; S.ig = 0; S.tut.passou = 0; let c = S.th; for (let i = 0; i < 40; i++) { c += (i % 2 ? -1 : 1) * 0.8; const livre = 0.85; S.obs.push({ id: i, d: S.s + 85 + i * 75, forma: 'portao', tipo: 'calmo', c, livre, amp: 0, w: 1, f: 0, arcos: [{ c: Math.PI, h: Math.PI - livre }], sem: 0.4, bateu: false }); } }, p: () => S.tut.passou / 2 },
  { txt: 'Troque a marcha: seta para cima acelera, seta para baixo reduz. Rápido vale mais pontos.', pc: 'Marcha: W ou seta para cima acelera. S ou seta para baixo reduz. Rápido vale mais pontos.', fig: '<svg viewBox="0 0 110 74"><g stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M14 40l14-16 14 16" stroke="#2ff5a8"/><path d="M68 28l14 16 14-16" stroke="#35c9ff"/></g></svg>', ini: () => { S.obs.length = S.io; S.gotas.length = 0; S.ig = 0; S.tut.subiu = S.tut.desceu = 0; }, p: () => ((S.tut.subiu || 0) + (S.tut.desceu || 0)) / 2 },
  { txt: 'Segure o botão do laser e destrua 3 alvos.', pc: 'Segure a barra de espaço e destrua 3 alvos.', fig: '<svg viewBox="0 0 110 74"><path d="M10 37h44" stroke="#ff4fd8" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 9"/><path d="M80 14l18 10 4 20-16 16-20-6-6-20z" fill="#ffa95a"/></svg>', ini: () => { S.tut.abateu = 0; S.alvos.length = 0; S.ia = 0; const b = S.th, k = ['asteroide', 'capsula', 'mina', 'drone']; for (let i = 0; i < 60; i++) S.alvos.push({ id: i, tipo: k[i % 4], d: S.s + 90 + i * 45, h: 0.24, amp: 0, w: 1, f: 0, th: b + (i % 3 - 1) * 0.45, hp: 1, vivo: true, golpe: 0, sem: i / 60 }); }, p: () => (S.tut.abateu || 0) / 3 },
  { txt: 'Laser, velocidade e escudo gastam bateria. Pegue 3 íons, os raios verdes, para recarregar.', fig: '<svg viewBox="0 0 110 74"><path d="M60 6L32 42h20l-6 26 32-38H58z" fill="#8dff2e"/></svg>', ini: () => { S.livre = false; S.voo = 'brisa'; S.energia = S.bat * 0.35; S.alvos.length = 0; S.ia = 0; S.pegos.ion = 0; const b = S.th; for (let i = 0; i < 80; i++) S.itens.push({ tipo: 'ion', d: S.s + 60 + i * 16, th: b + Math.sin(i * 0.35) * 0.8, on: true }); pintarModo(); }, p: () => S.pegos.ion / 3 },
  { txt: 'A Lume, sua copiloto, avisa a hora de mudar de modo. Bateria baixa: toque no botão que está piscando.', pc: 'A Lume, sua copiloto, avisa a hora de mudar de modo. Bateria baixa: tecla 1, ou E para aceitar.', fig: '<svg viewBox="0 0 110 74"><circle cx="55" cy="40" r="26" fill="#fff3cf" stroke="#ffb030" stroke-width="4"/><path d="M55 13V4" stroke="#ffb030" stroke-width="4" stroke-linecap="round"/><rect x="35" y="29" width="40" height="20" rx="10" fill="#101a3c"/><g fill="#5cf2b0"><circle cx="46" cy="39" r="5"/><circle cx="64" cy="39" r="5"/></g></svg>', ini: () => { S.itens.length = 0; S.ii = 0; S.livre = true; S.voo = 'lanca'; S.energia = S.bat * 0.2; S.lume.t = 9; S.lume.espera = {}; pintarModo(); }, p: () => (S.voo === 'brisa' ? 1 : 0) },
  { txt: 'Você já sabe voar! Batida gasta o escudo; sem escudo, gasta a vida. Passar raspando na parede vale pontos e bateria.', fig: `<svg viewBox="0 0 110 74"><g transform="translate(14 18) scale(1.6)">${HEX('#1593bd')}</g><g transform="translate(58 18) scale(1.6)">${COR_('#ff4d78')}</g></svg>`, ini: () => { S.obs.length = S.io; S.alvos.length = 0; S.ia = 0; }, fim: true },
];
function comecarTutorial() {
  const n = { ...NAVES[0].n };
  S = criar({ rota: { id: 'tut', trechos: [{ tipo: 'calmo', haz: 0, dur: 3600, nome: '', posto: false }] }, notas: n, laser: 'duplo' }); S.obs = []; S.gotas = []; S.alvos = []; S.roupa = [NAVES[0], n]; T.dono = null; S.itens = []; S.livre = true; S.f = { ...S.f, ajuda: 0 }; S.vida = 1e6; S.escudo = 3; S.tut = { i: -1, passou: 0, th0: 0, espera: 0 }; S.ev.length = 0;
  contar(1); $('licao').hidden = false; licao(0);
}
// Escreve a lição no comando que a pessoa está usando e encolhe a letra até caber: o cartão nunca precisa rolar.
function textoLicao(voz) {
  const L = LICOES[S.tut.i], t = comSetas && L.bt ? L.bt : L.pc && !TOQUE && !inc.temSensor() ? L.pc : L.txt, p = $('licao-txt'), c = $('licao'); p.textContent = t; $('licao-fig').innerHTML = comSetas && L.bt ? SETA(S.tut.i === 1) : L.fig; if (voz) falar(t);
  $('licao-fig').style.display = ''; p.style.fontSize = ''; const cabe = () => c.scrollHeight <= c.clientHeight + 1; if (!cabe()) $('licao-fig').style.display = 'none'; for (let k = parseFloat(getComputedStyle(p).fontSize); !cabe() && k > 12; k -= 1) p.style.fontSize = k + 'px';
}
const SETA = d => `<svg viewBox="0 0 110 74"><g fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M38 20L22 37l16 17" stroke="${d ? '#5a6a9c' : '#5CF2B0'}"/><path d="M72 20l16 17-16 17" stroke="${d ? '#5CF2B0' : '#5a6a9c'}"/></g></svg>`;
function licao(i) {
  const L = LICOES[i]; S.tut.i = i; S.tut.espera = 0; if (L.ini) L.ini();
  document.querySelector('.medidor').hidden = !L.p; $('b-seguir').hidden = !!L.p; $('b-seguir').textContent = L.fim ? 'Escolher a rota' : 'Continuar'; $('b-pular').hidden = !!L.fim; $('jogo').classList.toggle('lendo', i < 5 || !L.p); $('jogo').classList.toggle('parado', !L.p); $('jogo').classList.toggle('semlaser', i === 5); $('jogo').classList.toggle('semmodos', i < 8); $('jogo').classList.toggle('sembat', i < 7); textoLicao(true);
}
$('b-seguir').onclick = () => { som.sfx('ui'); if (LICOES[S.tut.i].fim) { E.tut = true; guardar(); tut = null; S = null; som.stopRun(); ir(PARTE === 'tunel' ? 'pronto' : 'rota'); } else licao(S.tut.i + 1); };
$('b-pular').onclick = () => { tut = null; S = null; som.stopRun(); ir('inicio'); };
function passoTutorial(dt) {
  const L = LICOES[S.tut.i]; if (!L.p) return; const p = Math.max(0, Math.min(1, L.p())); document.querySelector('.medidor i').style.width = p * 100 + '%';
  if (p >= 1) { if (!S.tut.espera) som.sfx('level'); S.tut.espera += dt; if (S.tut.espera > 0.6) licao(S.tut.i + 1); }
}

/* ---------- resultado: a escolha e o que ela causou ---------- */
const ESTRELA = on => `<path d="M12 1.800l3.100 6.600 7.200.9-5.300 5 1.400 7.100L12 17.900l-6.400 3.500L7 14.300l-5.300-5 7.200-.9z" fill="${on ? '#ffb030' : 'none'}" stroke="#ffb030" stroke-width="1.500"/>`;
function telaFim() {
  ir('fim'); const c = $('fim-corpo'), ok = S.fim === 'chegou', r = G.rotas[E.rota], n = estrelas(S); c.textContent = '';
  const bt = (t, f, cls = '') => el('button', { type: 'button', textContent: t, className: cls, onclick: f });
  if (!ok) {
    const t = S.trechos[S.trecho];
    c.append(el('h2', { textContent: 'A nave precisa de reparo' }), el('p', { textContent: `Foi no trecho ${S.trecho + 1} de ${S.trechos.length}: ${TIPOS[t.tipo].nome.toLowerCase()}. ${{ mare: 'A maré puxa para o lado: incline contra ela, devagar.', nebulosa: 'Na névoa, siga as centelhas douradas.', detritos: 'Olhe o segundo obstáculo, não só o primeiro.', atalho: 'No atalho tudo vem rápido: incline cedo.', calmo: 'Siga as centelhas douradas.' }[t.tipo]}` }),
      bt('Tentar de novo deste trecho', () => { retomar(S); inc.calibrar(); som.startRun(E.rota); contar(); }, 'ir grande'), bt('Continuar em "nunca morre"', () => { E.modo = 'calmo'; aplicar(); S.calmo = true; S.modo = 'calmo'; S.refaz = 0; S.obs.forEach(o => { o.bateu = false; }); retomar(S); inc.calibrar(); contar(); }));
    if (PARTE === 'jogo') c.append(bt('Trocar de nave', () => { S = null; ir('nave'); })); c.append(bt('Sair', () => { S = null; ir('inicio'); }, 'voltar')); falar('A nave precisa de reparo. Quer tentar de novo?'); return;
  }
  const real = S.t / 60, soma = S.batidas, pior = S.porTrecho.reduce((m, x, i) => (x.batidas > S.porTrecho[m].batidas ? i : m), 0), st = el('div', { className: 'estrelas' }); st.setAttribute('role', 'img'); st.setAttribute('aria-label', `${n} de 3 estrelas`); for (let i = 0; i < 3; i++) st.append(svg('0 0 24 24', ESTRELA(i < n)));
  const lin = (...t) => el('div', {}, ...t.map((x, i) => el(i ? 'span' : 'b', { textContent: x })));
  const licaoFim = !soma ? (E.rota === 'curta' ? 'Travessia limpa na rota mais perigosa!' : 'Travessia limpa. Que tal uma rota mais curta?') : E.rota === 'curta' ? `A rota curta economizou tempo e cobrou ${soma} ${soma === 1 ? 'batida' : 'batidas'}.` : notasDe().giro <= 2 ? 'Uma nave com mais rapidez desviaria com mais folga.' : `O trecho mais difícil foi ${TIPOS[S.trechos[pior].tipo].nome.toLowerCase()}.`;
  c.append(el('h2', { textContent: `Você chegou a ${S.trechos[S.trechos.length - 1].nome}!` }), st, el('p', { className: 'pontos', textContent: `${S.pontos.toLocaleString('pt-BR')} pontos` }),
    el('div', { className: 'comp' }, lin('', 'Você escolheu', 'Aconteceu'), lin('Rota', `${r.nome}, ${quanto(rotaAtual(), notasDe())}`, `${num(real)} min de voo`), lin('Perigo', perigo(rotaAtual())[0], `${soma} ${soma === 1 ? 'batida' : 'batidas'}${S.retomadas ? `, ${S.retomadas} ${S.retomadas === 1 ? 'retomada' : 'retomadas'}` : ''}`), lin('Nave', S.nome, `${S.abatidos} ${S.abatidos === 1 ? 'alvo destruído' : 'alvos destruídos'}, ${S.colhidas} centelhas`),
      lin('Bateria', `Mais tempo em ${MODOS[Object.entries(S.tempoModo).sort((a, b) => b[1] - a[1])[0][0]].nome}`, `sobrou ${S.sobra}%, +${S.bonusBat} pontos`), lin('Ousadia', S.melhorCombo > 1 ? `Sequência de ${S.melhorCombo}` : 'Passar raspando', `${S.raspadas} ${S.raspadas === 1 ? 'raspão' : 'raspões'}`), lin('Prismas', `${E.prismas} guardados`, `${S.pegos.prisma} nesta viagem`)));
  const m = Math.max(1, ...S.porTrecho.map(x => x.batidas)), bat = el('div', { className: 'bat' }); S.porTrecho.forEach((x, i) => { const b = el('i'); b.style.setProperty('--c', TIPOS[S.trechos[i].tipo].cor); b.style.height = x.batidas / m * 42 + 'px'; bat.append(el('span', {}, String(x.batidas), b)); });
  c.append(el('p', { className: 'mini', textContent: 'Batidas em cada trecho' }), bat, el('p', { textContent: licaoFim }), bt('Voar de novo', () => { inc.calibrar(); comecar(); som.startRun(E.rota); }, 'ir grande'));
  if (PARTE === 'jogo') { const par = el('div', { className: 'par' }, bt('Trocar de nave', () => { S = null; ir('nave'); }), bt('Trocar de rota', () => { S = null; ir('rota'); })); c.append(par); } else c.append(bt('Sair', () => { S = null; ir('inicio'); }, 'voltar'));
  falar(`Você chegou! ${licaoFim}`);
}

/* ---------- ajustes ---------- */
const AJ = [
  ...(TOQUE ? [['controle', 'Como mover a nave', [['inclinar', 'Inclinando'], ['botoes', 'Com botões']], 'Se a inclinação não responder, os botões aparecem sozinhos.']] : []),
  ['faixa', 'Quanto inclinar', [['leve', 'Pouco'], ['normal', 'Médio'], ['ampla', 'Muito']], 'Escolha "Pouco" se mexer os braços cansa.'],
  ['lume', 'Lume, a copiloto', [['auto', 'Automático'], ['avisa', 'Só avisa'], ['troca', 'Troca sozinha']], 'No automático ela troca o modo sozinha no nunca morre e só avisa na aventura.'],
  ['guia', 'Caminho verde', [['auto', 'Automático'], ['sim', 'Sempre'], ['nao', 'Nunca']], 'No automático ele aparece no modo nunca morre e no tutorial.'],
  ['textura', 'Textura do túnel', TEXTURAS, 'No computador, a tecla T troca durante o voo.'],
  ['cabine', 'Câmera', [[false, 'Atrás da nave'], [true, 'De dentro da nave']], 'No computador, a tecla C troca durante o voo.'],
  ['quieto', 'Movimento da tela', [[false, 'Completo'], [true, 'Reduzido']], 'O reduzido tira tremor e curvas fortes.'],
  ['letras', 'Letras', [[false, 'Normais'], [true, 'Grandes']]],
  ['voz', 'Ler em voz alta', [[false, 'Não'], [true, 'Sim']], 'Depende da voz instalada no aparelho.'],
  ['som', 'Som', [[true, 'Ligado'], [false, 'Desligado']]],
  ['fps', 'Medidor de desempenho', [[false, 'Escondido'], [true, 'Visível']]],
];
let deOnde = 'inicio';
function telaAjustes() {
  const b = $('lista-aj'); b.textContent = '';
  for (const [k, t, op, ex] of AJ) { const d = el('div'); for (const [v, n] of op) { const x = el('button', { type: 'button', textContent: n, onclick: () => { E[k] = v; aplicar(); telaAjustes(); if (k === 'controle' && v === 'inclinar') inc.ligar().then(() => { inc.calibrar(); setas(); }); } }); x.setAttribute('aria-pressed', E[k] === v); d.append(x); } const a = el('div', { className: 'aj' }, el('b', { textContent: t }), d); if (ex) a.append(el('small', { textContent: ex })); b.append(a); }
}
const abrirAjustes = o => { deOnde = o; ir('ajustes'); telaAjustes(); };
const trocarTextura = () => { E.textura = TEXTURAS[(TEXTURAS.findIndex(x => x[0] === E.textura) + 1) % TEXTURAS.length][0]; som.sfx('ui'); aplicar(); }, trocarCamera = () => { E.cabine = !E.cabine; if (E.cabine) T.cab.acender(); som.sfx('ui'); aplicar(); };
$('b-mover').onclick = async () => { E.controle = E.controle === 'botoes' ? 'inclinar' : 'botoes'; som.sfx('ui'); aplicar(); if (E.controle === 'inclinar') { await inc.ligar(); inc.calibrar(); setas(); } };
$('b-tex').onclick = trocarTextura; $('b-cam').onclick = trocarCamera; $('pv-textura').replaceChildren(...TEXTURAS.map(([v, t]) => el('option', { value: v, textContent: t }))); $('pv-textura').onchange = e => { E.textura = e.target.value; aplicar(); };
$('b-aj').onclick = () => abrirAjustes('inicio'); $('b-aj2').onclick = () => abrirAjustes('pausa'); $('b-fecha-aj').onclick = () => ir(deOnde);
$('b-copiar').onclick = async () => { const t = 'Meus ajustes no Túneis Siderais: ' + AJ.map(([k, n, op]) => `${n}: ${op.find(o => o[0] === E[k])[1]}`).join('; ') + `. Modo: ${E.modo === 'calmo' ? 'nunca morre' : 'aventura'}. Última rota: ${E.rota}, nave: ${naveDe(E.nave).nome}.`; let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (e) { /* sem permissão */ } $('b-copiar').textContent = ok ? 'Copiado. Cole na conversa.' : t; };

/* ---------- oficina (modo low code): muda e vê na hora ---------- */
let oficina = null, ofDe = 'inicio', prova = null, tProva = 0; const PV = { trecho: 'detritos', nave: 'prumo', laser: true };
function novaProva() {
  const nv = naveDe(PV.nave), n = { ...(nv.id === 'custom' ? E.custom : nv.n) }, tr = { tipo: PV.trecho, haz: 0.6, dur: 90, posto: false, nome: '' }, m = prova ? prova.marcha : 0;
  const voo = prova ? prova.voo : 'brisa'; prova = criar({ rota: { id: 'prova', rapido: true, trechos: [tr, tr, tr] }, notas: n, semente: 'prova', laser: nv.id === 'custom' ? E.laserCustom : nv.laser }); if (m) prova.marcha = Math.min(m, P.marchas); vestir(nv, n); T.dono = prova; prova.voo = voo;
}
const VISUAL = /^(cor|fundo|matiz|satura|parede|filetes|aneis|obst_|ptc|lenta|tremor|cab|riscos|balancoNave|chama|cam|fov|curvas|nevoa|escalaNave|grau|zona|suave|botao|tut|aviso|contagem|ver|vol|ritmo|vibra|m[1-6]$)/;
function abrirOficina(o) {
  ofDe = o; demo = null; som.unlock();
  if (!oficina) {
    oficina = criarOficina($('oficina'), id => { sincronizar(); aplicar(); $('pv-trecho').replaceChildren(...Object.keys(TIPOS).map(k => el('option', { value: k, textContent: TIPOS[k].nome }))); $('pv-trecho').value = PV.trecho; if (!id || !VISUAL.test(id) || /^cor(Escudo|Chama)$/.test(id)) tProva = 0.25; });
    for (const [id, l] of [['pv-trecho', Object.keys(TIPOS).map(k => [k, TIPOS[k].nome])], ['pv-nave', NAVES.map(x => [x.id, x.nome])]]) { $(id).replaceChildren(...l.map(([v, t]) => el('option', { value: v, textContent: t }))); $(id).onchange = e => { PV[id.slice(3)] = e.target.value; novaProva(); }; }
    $('pv-laser').onclick = () => { PV.laser = !PV.laser; $('pv-laser').textContent = PV.laser ? 'Laser ligado' : 'Laser desligado'; }; $('pv-escudo').onclick = () => { T.nave.escudo.visible = false; T.quebrarEscudo(prova); T.sacudir(1.35); som.sfx('quebrou'); lenta = E.quieto ? 0 : P.lenta; prova.escudo = 0; };
    $('pv-mais').onclick = () => trocar(prova, 1); $('pv-menos').onclick = () => trocar(prova, -1);
    $('of-fechar').onclick = () => { prova = null; som.feixe(false); T.dono = null; if (ofDe === 'pausa' && S && S.roupa) { S.roupa = [S.roupa[0], S.roupa[1]]; vestir(...S.roupa); T.dono = S; } demo = null; ir(ofDe); };
  }
  PV.nave = E.nave; $('pv-trecho').value = PV.trecho; $('pv-nave').value = PV.nave; ir('oficina'); novaProva(); oficina.abrir();
}
$('b-of').onclick = () => abrirOficina('inicio'); $('b-of2').onclick = () => abrirOficina('pausa');
const piloto = { x: 0, fogo: false };
function quadroProva(dt) {
  if (tProva > 0 && (tProva -= dt) <= 0) novaProva(); if (prova.fim || prova.s > prova.total - 200) novaProva();
  piloto.x = Math.max(-1, Math.min(1, arco(guia(prova, prova.s + prova.v * 0.55) - prova.th) * 3)); piloto.fogo = PV.laser && Math.sin(prova.t * 1.3) > -0.3; passo(prova, dt, piloto); prova.vida = prova.f.vida; if (!prova.escudo && prova.t % 3 < dt) prova.escudo = prova.f.escudo;
  for (const v of prova.ev) { if (v.e === 'destruiu') T.estilhacar(v.th, prova.r, prova.s - v.d, T.corDe(v.tipo, v.alvo.id), P.ptcDestroi, 6, 1.1); else if (v.e === 'bateu') T.quebrarEscudo(prova, P.ptcBatida); else if (v.e === 'quebrou') T.quebrarEscudo(prova); } prova.ev.length = 0;
}

/* ---------- botões ---------- */
document.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => { som.sfx('ui'); if (tut === 'antes') { tut = null; ir('inicio'); } else ir(PARTE === 'tunel' ? 'inicio' : b.dataset.ir); }; });
document.querySelectorAll('[data-modo]').forEach(b => { b.onclick = () => { som.unlock(); E.modo = b.dataset.modo; som.sfx('ui'); aplicar(); falar(b.innerText); }; });
$('k-rapido').onchange = e => { E.rapido = e.target.checked; aplicar(); };
$('b-jogar').onclick = () => { som.unlock(); if (!E.tut && PARTE !== 'rotas' && PARTE !== 'hangar') { tut = 'antes'; ir('pronto'); } else ir(PARTE === 'tunel' ? 'pronto' : 'rota'); };
$('b-tut').onclick = () => { som.unlock(); tut = 'antes'; ir('pronto'); };
$('b-galaxia').onclick = e => { e.target.disabled = true; e.target.textContent = 'Sorteando'; setTimeout(() => { E.semente = 'G' + ((Math.random() * 1e6) | 0); G = novaGalaxia(E.semente); guardar(); e.target.disabled = false; e.target.textContent = 'Outra galáxia'; telaRota(); }, 30); };
const seguir = (url, tag) => { const a = el('a', { href: url + tag, target: '_blank', rel: 'noopener' }); document.body.append(a); a.click(); a.remove(); };
$('b-rota').onclick = () => { som.sfx('ui'); if (PARTE === 'rotas') seguir(LINKS.hangar, etiqueta(false)); else ir('nave'); };
$('b-nave').onclick = () => { som.sfx('ui'); if (PARTE === 'hangar') seguir(LINKS.tunel, etiqueta(true)); else if (preparado) { inc.calibrar(); centrar = true; comecar(); } else ir('pronto'); };
function pausar() { if (estado !== 'jogo' || !S || S.fim) return; som.pause(); ir('pausa'); }
$('b-pausa').onclick = pausar; $('b-voltar').onclick = () => { som.resume(); contar(2); }; $('b-centro').onclick = () => { inc.calibrar(); som.resume(); contar(2); }; $('b-sair').onclick = () => { som.resume(); som.stopRun(); S = null; ir('inicio'); };
// Laser e marcha: teclado e botões grandes. O laser vale enquanto estiver apertado.
let apertos = new Set(); const fogo = () => { inc.fogo = apertos.size > 0; $('b-laser').classList.toggle('on', inc.fogo); };
function soltar() { mover(null); apertos.clear(); fogo(); som.feixe(false); }
const mudar = d => { if (estado === 'jogo' && S && conta <= 0) trocar(S, d); };
$('b-laser').addEventListener('pointerdown', e => { e.preventDefault(); apertos.add(e.pointerId); fogo(); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (apertos.delete(e.pointerId)) fogo(); }); $('b-laser').addEventListener('contextmenu', e => e.preventDefault());
for (const [id, d] of [['b-esq', -1], ['b-dir', 1]]) { $(id).addEventListener('pointerdown', e => { e.preventDefault(); mover(e.pointerId, d); }); $(id).addEventListener('contextmenu', e => e.preventDefault()); }
// O dedo pode escorregar de uma seta para a outra sem levantar.
addEventListener('pointermove', e => { if (!dedos.has(e.pointerId)) return; const a = $('b-esq').getBoundingClientRect(), b = $('b-dir').getBoundingClientRect(), d = e.clientX < (a.right + b.left) / 2 ? -1 : 1; if (dedos.get(e.pointerId) !== d) mover(e.pointerId, d); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (dedos.has(e.pointerId)) mover(e.pointerId, 0); });
$('b-mais').addEventListener('pointerdown', e => { e.preventDefault(); mudar(1); }); $('b-menos').addEventListener('pointerdown', e => { e.preventDefault(); mudar(-1); });
addEventListener('keydown', e => {
  if (estado !== 'jogo') return; const k = e.key.toLowerCase(); if (k === ' ') { e.preventDefault(); if (!e.repeat) { apertos.add('tecla'); fogo(); } } else if (k === 'w' || k === 'arrowup') { e.preventDefault(); if (!e.repeat) mudar(1); } else if (k === 's' || k === 'arrowdown') { e.preventDefault(); if (!e.repeat) mudar(-1); } else if (k === 't' && !e.repeat) { trocarTextura(); avisar('Túnel: ' + TEXTURAS.find(x => x[0] === E.textura)[1], '', 1.2); } else if (k === 'c' && !e.repeat && !e.ctrlKey && !e.metaKey) trocarCamera();
});
document.querySelectorAll('[data-voo]').forEach(b => { b.setAttribute('aria-label', `Modo ${MODOS[b.dataset.voo].nome}: ${MODOS[b.dataset.voo].diz}`); b.addEventListener('pointerdown', e => { e.preventDefault(); if (estado === 'jogo' && S && conta <= 0) mudarModo(S, b.dataset.voo); }); b.addEventListener('contextmenu', e => e.preventDefault()); });
$('lume').addEventListener('pointerdown', e => { e.preventDefault(); aceitarDica(); });
addEventListener('keydown', e => { if (estado !== 'jogo' || e.repeat || !S || conta > 0) return; const m = Object.keys(MODOS)[Number(e.key) - 1]; if (m) mudarModo(S, m); else if (e.key === 'e' || e.key === 'E') aceitarDica(); });
addEventListener('keyup', e => { if (e.key === ' ') { if (estado === 'jogo') e.preventDefault(); if (apertos.delete('tecla')) fogo(); } }); addEventListener('blur', () => soltar());
addEventListener('keydown', e => { if (e.target.matches && e.target.matches('input, textarea, select')) return; if (e.key === 'Escape' || e.key === 'p') { if (estado === 'jogo') pausar(); else if (estado === 'pausa') $('b-voltar').click(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pausar(); som.pause(); } else if (estado !== 'pausa') som.resume(); });
addEventListener('resize', enquadrar); addEventListener('orientationchange', () => setTimeout(enquadrar, 250));

/* ---------- laço ---------- */
function iniciarDemo() { if (demo) return; demo = criar({ rota: encurtar(G.rotas.media), notas: NAVES[0].n, modo: 'calmo', semente: 'demo' }); T.XX; }
let ant = 0, q = 0, qT = 0, fpsMed = 60;
const PASSO = 1 / 60;
function quadro(dt) {
  if (lenta > 0) { lenta -= dt; dt *= P.lentaForca; }
  if (estado === 'oficina') { quadroProva(dt); T.quadro(prova, dt, { guia: E.guia !== 'nao' }); return; }
  if ((estado === 'jogo' || estado === 'pausa' || estado === 'fim' || (estado === 'ajustes' && deOnde === 'pausa')) && S) {
    if (estado === 'jogo') {
      setas(); inc.ler(dt); $('nivel').firstChild.style.transform = `translateX(${(inc.x * 60).toFixed(1)}px)`;
      if (conta > 0) { conta -= dt; const s = Math.ceil(conta), c = $('conta'); if (s !== ultimoSeg) { ultimoSeg = s; c.hidden = s <= 0; c.textContent = s; som.sfx(s > 0 ? 'tick' : 'go'); if (s <= 0) { if (centrar) { centrar = false; inc.calibrar(); } if (!som.running) som.startRun(E.rota); if (!S.t && !S.tut) anunciar(); } } }
      else { acum = Math.min(acum + dt, 0.12); while (acum >= PASSO) { passo(S, PASSO, inc); acum -= PASSO; } eventos(); if (S.tut) passoTutorial(dt); else { const t = S.trechos[S.trecho], p = $('h-prog').children; for (let i = 0; i < p.length; i++) p[i].style.setProperty('--p', i < S.trecho ? '100%' : i > S.trecho ? '0%' : Math.min(100, (S.s - t.d0) / (t.d1 - t.d0) * 100).toFixed(1) + '%'); } { const pt = S.pontos.toLocaleString('pt-BR'); if ($('h-pontos').textContent !== pt) $('h-pontos').textContent = pt; } som.update(S.v * 1.6, 1, S.calmo ? 1 : (S.escudo + S.vida) / (S.f.escudo + S.f.vida)); }
      pintarBateria(); pintarLume(); som.feixe(!!S.feixe && conta <= 0); $('h-calor').setAttribute('stroke-dasharray', `${(S.calor * 276.5).toFixed(0)} 277`); $('b-laser').classList.toggle('quente', S.quente); if (S.tut) $('h-pontos').textContent = '';
      if (tAviso > 0 && (tAviso -= dt) <= 0) $('aviso').classList.remove('on');
      if (tremeu > 0 && (tremeu -= dt) <= 0) $('jogo').classList.remove('batida');
    }
    T.quadro(S, estado === 'jogo' ? dt : 0, { guia: E.guia === 'sim' || (E.guia === 'auto' && (S.calmo || !!S.tut)) });
  } else if (estado === 'inicio' || estado === 'pronto' || estado === 'ajustes') {
    if (!demo) iniciarDemo(); if (demo.fim) { demo = null; iniciarDemo(); } passo(demo, dt, { x: 0 }); demo.ev.length = 0; const c = T.cabine; T.cabine = false; T.quadro(demo, dt, { guia: false }); T.cabine = c;
  }
}
function laco(agora) {
  requestAnimationFrame(laco); if (document.hidden) { ant = agora; return; } const bruto = (agora - ant) / 1000; ant = agora; const dt = Math.min(bruto, 0.1); quadro(dt);
  q++; qT += bruto; if (qT > 1.5) { fpsMed = q / qT; if (E.fps) $('fps').textContent = `${Math.round(fpsMed)} fps, ${T.renderer.info.render.calls} desenhos, ${Math.round(T.renderer.info.render.triangles / 1000)} mil triângulos, nitidez ${T.pr.toFixed(2)}`;
    if (estado === 'jogo' && fpsMed < 42 && T.pr > 0.8) { T.pr = Math.max(0.8, T.pr * 0.82); T.resize(); } q = 0; qT = 0; } // qualidade adaptativa
}

/* ---------- partida ---------- */
$('versao').textContent = VERSAO; try { G = novaGalaxia(E.semente); } catch (e) { E.semente = 'ALPHA-7'; G = novaGalaxia(E.semente); }
aplicar(); T.resize();
if (PARTE === 'rotas') document.querySelector('#rota .voltar').hidden = true;
if (PARTE === 'hangar') document.querySelector('#nave .voltar').hidden = true;
if (PARTE === 'rotas') $('b-rota').textContent = 'Levar ao hangar'; if (PARTE === 'hangar') $('b-nave').textContent = 'Levar ao túnel';
let volta = null; try { volta = JSON.parse(sessionStorage.getItem('ws_volta')); sessionStorage.removeItem('ws_volta'); } catch (e) { /* sem memória */ }
if (volta && PARTE !== 'rotas' && PARTE !== 'hangar') { tut = volta.tut ? 'antes' : null; ir('pronto'); telaPronto('Sensor liberado. Toque em "Inclinando" para voar.'); } else ir({ rotas: 'rota', hangar: 'nave' }[PARTE] || 'inicio');
if (!window.WS.teste) requestAnimationFrame(t => { ant = t; laco(t); });
window.__ws = { E, inc, T, ir, quadro, comecar, comecarTutorial, licao, telaFim, aplicar, get S() { return S; }, set conta(v) { conta = v; }, get G() { return G; }, get mapa() { return mapa; }, get palco() { return palco; }, get estado() { return estado; }, get prova() { return prova; }, abrirOficina, novaProva, P, soltar };
