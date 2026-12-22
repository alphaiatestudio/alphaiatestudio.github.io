// Oficina: o modo low code. A tela inteira nasce da tabela em parametros.js.
import { GRUPOS, P, PRONTAS, TOTAL, carregar, def, definir, mudancas, padrao } from './parametros.js';
const el = (tag, props = {}, ...f) => { const e = Object.assign(document.createElement(tag), props); e.append(...f); return e; };
const sem = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fmt = (v, d) => String(+v.toFixed(d.passo < 0.01 ? 3 : d.passo < 0.1 ? 2 : d.passo < 1 ? 2 : 0)).replace('.', ',');

export function criarOficina(raiz, aoMudar) {
  let aberto = GRUPOS[0].id, busca = '', slots = {}; const q = s => raiz.querySelector(s);
  try { const g = JSON.parse(localStorage.getItem('ws_versoes') || '{}'); if (g && typeof g === 'object') slots = g; } catch (e) { /* sem memória */ }
  const gravar = () => { try { localStorage.setItem('ws_oficina', JSON.stringify(mudancas())); localStorage.setItem('ws_versoes', JSON.stringify(slots)); } catch (e) { /* idem */ } };
  const mudou = id => { gravar(); aoMudar(id); contar(); };
  const contar = () => {
    const m = mudancas(), n = Object.keys(m).length; q('#of-conta').textContent = n ? `${n} de ${TOTAL} mudados` : `${TOTAL} parâmetros, tudo no padrão`;
    for (const b of q('#of-grupos').children) { const g = GRUPOS.find(x => x.id === b.dataset.g), k = g.itens.filter(d => d.id in m).length; b.lastChild.textContent = k || ''; b.lastChild.hidden = !k; b.setAttribute('aria-pressed', !busca && g.id === aberto); }
  };
  function linha(d) {
    const id = 'p-' + d.id, L = el('div', { className: 'pl ' + d.tipo }), nome = el('label', { textContent: d.nome, htmlFor: id }), volta = el('button', { type: 'button', className: 'volta', textContent: 'Padrão', title: 'Voltar ao padrão' }); volta.setAttribute('aria-label', 'Voltar ao padrão: ' + d.nome);
    const topo = el('div', { className: 'pt' }, nome), pinta = () => { const m = P[d.id] !== d.pad; L.classList.toggle('mudado', m); volta.hidden = !m; }; let mostra;
    const poe = v => { definir(d.id, v); pinta(); mudou(d.id); };
    if (d.tipo === 'numero') {
      const r = el('input', { type: 'range', id, min: d.min, max: d.max, step: d.passo }), num = el('input', { type: 'text', inputMode: 'decimal', className: 'num' }); num.setAttribute('aria-label', d.nome + ', valor');
      mostra = () => { r.value = P[d.id]; num.value = fmt(P[d.id], d); }; r.oninput = () => { poe(r.value); num.value = fmt(P[d.id], d); }; num.onchange = () => { const v = num.value.trim().replace(',', '.'); if (v !== '' && Number.isFinite(+v)) poe(v); mostra(); };
      topo.append(volta, num); L.append(topo, r);
    } else if (d.tipo === 'cor') { const r = el('input', { type: 'color', id }); mostra = () => { r.value = P[d.id]; }; r.oninput = () => poe(r.value); topo.append(volta, r); L.append(topo); }
    else if (d.tipo === 'chave') { const r = el('input', { type: 'checkbox', id }); mostra = () => { r.checked = P[d.id]; }; r.onchange = () => poe(r.checked); topo.append(volta, r); L.append(topo); }
    else if (d.tipo === 'opcao') { const r = el('select', { id }, ...d.ops.map(([v, t]) => el('option', { value: v, textContent: t }))); mostra = () => { r.value = P[d.id]; }; r.onchange = () => poe(r.value); topo.append(volta); L.append(topo, r); }
    else { const r = el('input', { type: 'text', id, maxLength: d.max }); mostra = () => { r.value = P[d.id]; }; r.onchange = () => { poe(r.value); mostra(); }; topo.append(volta); L.append(topo, r); }
    volta.onclick = () => { poe(d.pad); mostra(); }; if (d.diz) L.append(el('small', { textContent: d.diz })); mostra(); pinta(); return L;
  }
  function lista() {
    const box = q('#of-lista'); box.textContent = ''; box.scrollTop = 0;
    if (busca) {
      const k = sem(busca); let n = 0;
      for (const g of GRUPOS) { const a = g.itens.filter(d => sem(g.nome + ' ' + d.nome + ' ' + (d.diz || '')).includes(k)); if (!a.length) continue; n += a.length; box.append(el('h3', { textContent: g.nome }), ...a.map(linha)); }
      if (!n) box.append(el('p', { textContent: `Nada com "${busca}". Tente outra palavra, como cor, laser ou névoa.` }));
    } else { const g = GRUPOS.find(x => x.id === aberto); box.append(el('p', { className: 'mini', textContent: g.diz }), ...g.itens.map(linha), el('button', { type: 'button', textContent: `Voltar "${g.nome}" ao padrão`, onclick: () => { padrao(g.itens.map(d => d.id)); mudou(null); lista(); } })); }
    contar();
  }
  function versoes() {
    const s = q('#of-versao'); s.textContent = ''; s.append(el('option', { value: '', textContent: 'Carregar uma versão' })); const a = el('optgroup', { label: 'Prontas' }), b = el('optgroup', { label: 'Minhas' });
    PRONTAS.forEach(([n], i) => a.append(el('option', { value: 'p' + i, textContent: n }))); Object.keys(slots).forEach(n => b.append(el('option', { value: 'm' + n, textContent: n }))); s.append(a); if (b.children.length) s.append(b);
  }
  const avisa = t => { q('#of-aviso').textContent = t; };
  for (const g of GRUPOS) { const b = el('button', { type: 'button', onclick: () => { aberto = g.id; busca = q('#of-busca').value = ''; lista(); b.scrollIntoView({ block: 'nearest', inline: 'center' }); } }, g.nome, el('i')); b.dataset.g = g.id; q('#of-grupos').append(b); }
  q('#of-busca').oninput = e => { busca = e.target.value.trim(); lista(); };
  q('#of-versao').onchange = e => { const v = e.target.value; if (!v) return; const m = v[0] === 'p' ? PRONTAS[+v.slice(1)][1] : slots[v.slice(1)]; carregar(m || {}); mudou(null); lista(); avisa(`Versão "${e.target.selectedOptions[0].textContent}" carregada.`); e.target.value = ''; };
  q('#of-guardar').onclick = () => { const n = q('#of-nome').value.trim().slice(0, 30); if (!n) { avisa('Escreva um nome para guardar esta versão.'); q('#of-nome').focus(); return; } slots = { ...slots, [n]: mudancas() }; gravar(); versoes(); q('#of-nome').value = ''; avisa(`"${n}" guardada neste aparelho.`); };
  q('#of-copiar').onclick = async () => { const t = JSON.stringify(mudancas()); q('#of-codigo').value = t; try { await navigator.clipboard.writeText(t); avisa('Código copiado. Cole na conversa ou em outro aparelho.'); } catch (e) { q('#of-codigo').select(); avisa('Copie o código da caixa abaixo.'); } };
  q('#of-aplicar').onclick = () => { try { const m = JSON.parse(q('#of-codigo').value); if (!m || typeof m !== 'object' || Array.isArray(m)) throw 0; const k = carregar(m); mudou(null); lista(); avisa(`${k} parâmetros aplicados.`); } catch (e) { avisa('Esse código não foi reconhecido. Ele começa com { e termina com }.'); } };
  q('#of-zerar').onclick = () => { slots = { ...slots, 'Antes de zerar': mudancas() }; padrao(); mudou(null); versoes(); lista(); avisa('Tudo no padrão. Para desfazer, carregue "Antes de zerar".'); };
  versoes(); contar(); return { abrir: lista };
}
export function lembrar() { try { carregar(JSON.parse(localStorage.getItem('ws_oficina') || '{}')); } catch (e) { padrao(); } }
