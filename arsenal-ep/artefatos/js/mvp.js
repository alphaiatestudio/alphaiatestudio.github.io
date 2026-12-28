// Páginas MVP simplificado (5 passos) e MVP completo (12 áreas). As duas leem e gravam os mesmos dados.
(G => {
const A = G.AR, { EV, DEC, EX: EXEMPLO, VZ: VAZIO, AREAS, MODOS, TIPOS, chave } = G.ARMVP, P = '', CH = 'arsenal-mvp';
const IC = {
 problema: '<path d="M6 58h52" stroke="var(--d2)" stroke-width="3"/><rect x="34" y="8" width="24" height="50" fill="var(--d1)"/><path d="M46 16l-5 9 8 6-6 10" fill="none" stroke="var(--d3)" stroke-width="3"/><circle cx="19" cy="25" r="8" fill="var(--d3)"/><path d="M8 58V46a11 11 0 0 1 22 0v12z" fill="var(--d2)"/><path d="M27 43l10-7" stroke="var(--d2)" stroke-width="5" stroke-linecap="round"/>',
 hipotese: '<rect x="16" y="4" width="32" height="56" rx="6" fill="var(--d2)"/><rect x="20" y="10" width="24" height="42" fill="var(--d1)"/><path d="M24 21h9l3 3h5v6H24zM26 30v7h5v-7" fill="var(--d2)"/><rect x="24" y="42" width="16" height="6" rx="3" fill="var(--d3)"/><circle cx="32" cy="56" r="1.6" fill="var(--d1)"/>',
 teste: '<path d="M4 58h56" stroke="var(--d2)" stroke-width="3"/><path d="M8 58V32l10-9 10 9v26z" fill="var(--d1)"/><path d="M28 58V36l8-8 8 8v22z" fill="var(--d2)"/><rect x="33" y="46" width="6" height="12" fill="var(--d1)"/><rect x="15" y="44" width="6" height="14" fill="var(--d2)"/><path d="M51 58V8" stroke="var(--d2)" stroke-width="3"/><path d="M51 8L33 14l18 7z" fill="var(--d3)"/>',
 resultado: '<rect x="4" y="38" width="56" height="16" rx="3" fill="var(--d1)"/><path d="M12 38v7M20 38v5M28 38v7M36 38v5M44 38v7M52 38v5" stroke="var(--d2)" stroke-width="2.4"/><rect x="24" y="24" width="30" height="8" rx="4" fill="var(--d3)"/><circle cx="38" cy="28" r="6.5" fill="var(--d2)"/><path d="M21 8v30" stroke="var(--d2)" stroke-width="3" stroke-dasharray="4 3"/>',
 decisao: '<path d="M32 60V6" stroke="var(--d2)" stroke-width="5" stroke-linecap="round"/><path d="M32 10h20l8 7-8 7H32z" fill="var(--d3)"/><path d="M32 28H12l-8 7 8 7h20z" fill="var(--d1)" stroke="var(--d2)" stroke-width="2"/><path d="M16 60h32" stroke="var(--d2)" stroke-width="3"/>'
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], E = A.esc;
const clone = o => JSON.parse(JSON.stringify(o));
const nf = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const pc = v => nf(v * 100, 1) + '%', rs = v => 'R$ ' + nf(v, 2);
const Z = { 90: 1.6449, 95: 1.96, 99: 2.5758 };
const ico = k => `<svg viewBox="0 0 64 64" aria-hidden="true">${IC[k]}</svg>`;
const NOMES = { 'termo-de-abertura-tap': 'Termo de abertura', okr: 'OKR', 'funil-de-inovacao': 'Funil de inovação', 'voz-do-cliente': 'Voz do cliente', 'pesquisa-com-usuarios': 'Pesquisa com usuários', 'design-thinking': 'Design thinking', 'cinco-forcas-de-porter': 'Cinco forças', 'analise-de-produtos-concorrentes': 'Produtos concorrentes', 'matriz-swot': 'SWOT', 'canvas-da-proposta-de-valor': 'Canvas da proposta de valor', kano: 'Kano', 'canvas-do-modelo-de-negocio': 'Canvas do modelo de negócio', 'margem-de-contribuicao': 'Margem de contribuição', 'ponto-de-equilibrio': 'Ponto de equilíbrio', 'formacao-de-preco': 'Formação de preço', 'fluxo-de-caixa-projetado': 'Fluxo de caixa', 'analise-de-sensibilidade': 'Análise de sensibilidade', qfd: 'QFD', 'matriz-esforco-e-impacto': 'Esforço e impacto', 'matriz-de-decisao-ponderada': 'Decisão ponderada', 'teste-de-hipotese': 'Teste de hipótese', 'delineamento-de-experimentos-doe': 'DOE', 'projeto-piloto': 'Projeto-piloto', 'arvore-de-indicadores': 'Árvore de indicadores', 'estatistica-descritiva': 'Estatística descritiva', fmea: 'FMEA', 'analise-de-capacidade': 'Análise de capacidade', 'projeto-para-manufatura-e-montagem': 'Projeto para manufatura', 'mapa-de-servico-blueprint': 'Mapa de serviço', 'cronograma-e-caminho-critico': 'Cronograma', 'matriz-raci': 'Matriz RACI', 'matriz-de-riscos-do-projeto': 'Riscos do projeto', 'orcamento-anual': 'Orçamento', 'processo-por-portoes-stage-gate': 'Stage-Gate', 'ciclo-pdca': 'PDCA', 'relatorio-a3': 'Relatório A3' };

const campos = i => [...AREAS[i].c, ...(AREAS[i].t ? [AREAS[i].t[st.tipo]] : [])], comum = c => c[2][0] === '@' ? c[2].slice(1) : '';
const CADEX = {}; AREAS.forEach((a, i) => [...a.c, ...Object.values(a.t || {})].forEach(c => { if (!comum(c)) CADEX[chave(i, c)] = c[2] }));
let st = { e: clone(EXEMPLO), ex: true, cad: clone(CADEX), inv: {}, modo: 'Startup', tipo: 'Serviço', area: 1 }, volta = null, tudo = false;
const salva = () => { try { localStorage.setItem(CH, JSON.stringify(st)) } catch (e) {} };
const aviso = t => { const q = $('#avs'); q.textContent = t; q.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => q.hidden = true, 4500) };
const art = id => `<a href="${id}.html">${E(NOMES[id])}</a>`;

// ---- contas
const faixa = (v, a, z) => { const t = a / v, d = 1 + z * z / v, c = t + z * z / 2 / v, h = z * Math.sqrt(t * (1 - t) / v + z * z / 4 / v / v); return { t, li: Math.max(0, (c - h) / d), ls: Math.min(1, (c + h) / d) } };
const leitura = (f, m) => f.li >= m ? 'b' : f.ls < m ? 'r' : 'm';
const TX = { b: 'Os números passaram da meta', r: 'Os números ficaram abaixo da meta', m: 'Ainda não dá para saber' };
const conta = e => {
 if (e.v == null || e.a == null) return { falta: 'Preencha quantas pessoas viram e quantas agiram.' };
 if (e.v <= 0 || e.v % 1 || e.a < 0 || e.a % 1) return { falta: 'Use números inteiros. Pelo menos uma pessoa precisa ter visto a oferta.' };
 if (e.a > e.v) return { falta: 'Mais gente agiu do que viu a oferta. Confira os dois números.' };
 const f = faixa(e.v, e.a, Z[e.conf]);
 if (e.meta == null) return { f, falta: 'Falta a meta do teste. Sem ela, o resultado não diz se foi bom ou ruim.' };
 if (e.v < 30) return { f, k: 'm', out: [], pouca: true };
 const k = leitura(f, e.meta), out = Object.keys(Z).filter(c => c !== e.conf).map(c => [c, leitura(faixa(e.v, e.a, Z[c]), e.meta)]).filter(x => x[1] !== k);
 return { f, k, out };
};
const precisa = e => { const m = e.meta, p = e.esp; if (!(m > 0 && m < 1) || !(p > 0 && p < 1)) return ''; if (p <= m) return 'A conversão que você espera precisa ser maior que a meta.'; const z = Z[e.conf], n = ((z * Math.sqrt(m * (1 - m)) + .8416 * Math.sqrt(p * (1 - p))) / (p - m)) ** 2; return `Chame cerca de <b>${nf(Math.ceil(n), 0)} pessoas</b>. Com esse público, se a conversão real for ${pc(p)}, o teste confirma a meta em 8 de cada 10 vezes.` };

// ---- caminho em 5 passos
const fo = (k, r, d, extra = '') => `<div class="fo"><label for="c-${k}">${r}${d ? `<small>${d}</small>` : ''}</label><textarea id="c-${k}" data-k="${k}" rows="1">${E(st.e[k])}</textarea>${extra}</div>`;
const mos = (k, t) => { const v = st.e[k]; return v == null ? '' : t === '%' ? pc(v) : t === '$' ? rs(v) : nf(v, 0) };
const nu = (k, r, t, d = '') => `<div class="fo"><label for="c-${k}">${r}${d ? `<small>${d}</small>` : ''}</label><input class="n" id="c-${k}" data-n="${k}" data-t="${t}" inputmode="decimal" autocomplete="off" value="${E(mos(k, t))}"></div>`;
const PASSOS = [['problema', 'Problema', 'Alguém sofre com isso?', 'Antes da ideia, descreva a pessoa e a dificuldade.'], ['hipotese', 'Hipótese', 'No que você está apostando?', 'Escreva a aposta que derruba o negócio se for falsa. Depois, o mínimo para testá-la.'], ['teste', 'Teste', 'Combine a regra antes', 'A meta vem antes do resultado. Assim ninguém ajusta a régua depois.'], ['resultado', 'Resultado', 'O que aconteceu?', 'Uma amostra sempre tem acaso. Por isso o resultado é uma faixa, não um número só.'], ['decisao', 'Decisão', 'A escolha é sua', 'Os números ajudam. Quem decide é você, com tudo o que ouviu.']];
const fundo = (...ids) => `<details class="fundo"><summary>Para ir mais fundo no Arsenal</summary>${ids.map(art).join('')}</details>`;
// Blocos usados pelas duas versões
const bloco = {
 prova: () => `<div class="fo"><label for="c-prova">Como você sabe disso?<small>o que a pessoa faz costuma pesar mais do que o que ela diz</small></label><select id="c-prova" data-k="prova">${EV.map(x => `<option ${x === st.e.prova ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`,
 regra: () => `<div class="g2">${nu('meta', 'Meta de conversão', '%', 'de cada 100, quantas precisam agir')}${nu('custo', 'Custo do teste', '$')}<div class="fo"><label for="c-conf">Rigor<small>quanto maior, mais gente é preciso</small></label><select id="c-conf" data-k="conf">${[['90', 'Normal: 90% de confiança'], ['95', 'Alto: 95%'], ['99', 'Muito alto: 99%']].map(x => `<option value="${x[0]}" ${x[0] === st.e.conf ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div></div><div id="fixo"></div><p class="rot">O seu teste em uma frase</p><p class="frase" id="frase"></p><details><summary>Quantas pessoas chamar?</summary>${nu('esp', 'Conversão que você espera', '%', 'o seu melhor palpite')}<p id="prec"></p></details>`,
 result: () => `<div class="g2">${nu('v', 'Pessoas que viram a oferta', '0')}${nu('a', 'Pessoas que agiram', '0')}</div><div id="res" aria-live="polite"></div>`,
 decisao: () => `<div id="lem"></div><fieldset class="dec"><legend class="rot">O que você vai fazer?</legend>${DEC.map(x => `<label><input type="radio" name="dec" id="c-dec-${x[0].slice(0, 2)}" value="${x[0]}" ${st.e.dec === x[0] ? 'checked' : ''}>${x[0]}<small>${x[1]}</small></label>`).join('')}</fieldset>${fo('pq', 'Por quê?', 'escreva para quem não participou do teste')}<h3>O que aprendemos</h3><div id="apr">${st.e.apr.map((l, i) => `<div class="apr"><div><label class="rot" for="o${i}">O que vimos</label><textarea rows="1" id="o${i}" data-l="${i}.0">${E(l[0])}</textarea></div><div><label class="rot" for="m${i}">O que muda</label><textarea rows="1" id="m${i}" data-l="${i}.1">${E(l[1])}</textarea></div><button data-del="${i}" aria-label="Apagar o aprendizado ${i + 1}">×</button></div>`).join('')}</div><button id="mais">Novo aprendizado</button>`
};
const corpo = {
 problema: () => fo('quem', 'Quem tem o problema?') + fo('dor', 'Qual é o problema?', 'diga quando ele aparece') + fo('hoje', 'Como essa pessoa resolve hoje?', 'o seu maior concorrente costuma ser esse jeito') + bloco.prova() + fundo('pesquisa-com-usuarios', 'voz-do-cliente', 'canvas-da-proposta-de-valor'),
 hipotese: () => fo('hip', 'Hipótese mais arriscada', 'uma frase que o teste pode derrubar') + fo('ver', 'Versão mínima', 'o menor teste que responde; pode ser feito à mão') + fo('fora', 'O que fica de fora por enquanto') + fundo('canvas-do-modelo-de-negocio', 'matriz-esforco-e-impacto', 'kano'),
 teste: () => fo('publico', 'Quem participa e por quanto tempo?') + fo('acao', 'Que ação conta como sim?', 'de preferência, algo que custe tempo ou dinheiro à pessoa') + bloco.regra() + fundo('teste-de-hipotese', 'projeto-piloto'),
 resultado: () => bloco.result(),
 decisao: () => bloco.decisao()
};
// Régua do resultado: faixa provável, valor medido e meta. A página e a folha impressa usam a mesma.
const regua = (f, m, w) => { const mx = Math.min(1, Math.max(f.ls, m || 0) * 1.22) || .1, x = v => 6 + v / mx * (w - 12), cl = (v, t) => Math.max(t.length * 3.9, Math.min(w - t.length * 3.9, x(v))), tx = (v, y, t, c = '') => `<text x="${cl(v, t)}" y="${y}" text-anchor="middle" ${c}>${t}</text>`; const li = pc(f.li), ls = pc(f.ls), perto = x(f.ls) - x(f.li) < 100;
 return `<svg width="${w}" height="132" role="img" aria-label="Conversão medida ${pc(f.t)}, faixa provável de ${li} a ${ls}${m != null ? `, meta ${pc(m)}` : ''}"><rect x="6" y="54" width="${w - 12}" height="22" rx="11" fill="var(--d1)"/><rect x="${x(f.li)}" y="54" width="${Math.max(4, x(f.ls) - x(f.li))}" height="22" rx="${Math.min(11, (x(f.ls) - x(f.li)) / 2)}" fill="var(--d3)"/><circle cx="${x(f.t)}" cy="65" r="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>${m != null ? `<path d="M${x(m)} 20V84" stroke="var(--ink)" stroke-width="3" stroke-dasharray="5 4"/>${tx(m, 14, 'meta ' + pc(m))}` : ''}${tx(f.t, 44, 'medido ' + pc(f.t), m != null && Math.abs(x(m) - x(f.t)) < 52 ? 'style="paint-order:stroke;stroke:var(--bg);stroke-width:5px"' : '')}${perto ? tx((f.li + f.ls) / 2, 102, `de ${li} a ${ls}`) : tx(f.li, 102, li) + tx(f.ls, 102, ls)}<text x="${w / 2}" y="126" text-anchor="middle" style="fill:var(--soft);font-weight:400">faixa laranja: onde a conversão real deve estar</text></svg>` };
const pinta = () => {
 const e = st.e, r = conta(e), nome = k => E(/^[A-ZÀ-Ú][a-zà-ú]/.test(e[k]) ? e[k][0].toLowerCase() + e[k].slice(1) : e[k]) || '...';
 if ($('#frase')) $('#frase').innerHTML = `Apostamos que <b>${nome('hip')}</b>. Vamos mostrar <b>${nome('ver')}</b> para <b>${nome('publico')}</b>. A aposta passa se pelo menos <b>${e.meta != null ? pc(e.meta) : '...'}</b> fizerem isto: <b>${nome('acao')}</b>.`;
 if ($('#prec')) $('#prec').innerHTML = precisa(e) || 'Preencha a meta e a conversão que você espera.';
 const fx = e.fix, mud = fx && (fx.meta !== e.meta || fx.conf !== e.conf);
 if ($('#fixo')) $('#fixo').innerHTML = !fx ? `<p class="nota">Antes de começar, trave a meta. A página guarda a data. <button id="trava" ${e.meta == null ? 'disabled' : ''} style="margin-top:6px">Travar a meta</button></p>` : mud ? `<p class="nota m">A regra mudou depois de travada. Em ${E(fx.d)} era ${pc(fx.meta)}, com ${fx.conf}% de confiança. Se já viu os resultados, volte à regra original. <button id="destrava" style="margin-top:6px">Voltar à original</button></p>` : `<p class="nota b">Meta travada em ${E(fx.d)}: ${pc(fx.meta)}, com ${fx.conf}% de confiança.</p>`;
 let h = '';
 if (r.falta) h += `<p class="nota m">${r.falta}</p>`;
 if (r.f) {
  const n = Math.round(r.f.t * 100);
  if (r.pouca) h += `<p class="lei">Pouca gente para concluir</p><p>Com menos de 30 pessoas, use o resultado só como pista. O corte de 30 é uma regra prática desta página.</p>`;
  else if (r.k) h += `<p class="lei">${TX[r.k]}</p><p>${r.k === 'b' ? `Mesmo no pior caso provável, ${pc(r.f.li)}, a conversão alcança a meta de ${pc(e.meta)}.` : r.k === 'r' ? `Mesmo no melhor caso provável, ${pc(r.f.ls)}, a conversão não chega à meta de ${pc(e.meta)}.` : `A meta de ${pc(e.meta)} está dentro da faixa provável. Chame mais gente antes de concluir.`}</p>`;
  h += `<div id="regua"></div>`;
  if (r.out?.length) h += `<p class="nota m"><b>Resultado apertado.</b> Com ${r.out[0][0]}% de confiança, a leitura seria outra: “${TX[r.out[0][1]].toLowerCase()}”.</p>`;
  h += `<p class="rot" style="margin-top:18px">De cada 100 pessoas que viram, ${n === 0 && e.a ? 'menos de 1 agiu' : n === 1 ? 'cerca de 1 agiu' : `cerca de ${n} agiram`}</p><div class="gente" role="img" aria-label="${n} de 100 figuras destacadas">${Array.from({ length: 100 }, (_, i) => `<svg viewBox="0 0 10 18" class="${i < n ? 's' : ''}"><circle cx="5" cy="3.4" r="3"/><path d="M0 18v-6a5 5 0 0 1 10 0v6z"/></svg>`).join('')}</div>`;
  if (e.custo != null && e.a) h += `<p style="margin-top:12px">Cada ação custou <b>${rs(e.custo / e.a)}</b> no teste.</p>`;
 }
 if ($('#res')) { $('#res').innerHTML = h; const d = $('#regua'); if (d) d.innerHTML = regua(r.f, e.meta, d.clientWidth || 300) }
 if ($('#lem')) $('#lem').innerHTML = r.k ? `<p class="nota ${r.out.length ? 'm' : r.k}"><b>${r.pouca ? 'Pouca gente para concluir' : TX[r.k]}.</b> ${r.out?.length ? 'Resultado apertado: vale repetir com mais gente antes de gastar muito. ' : ''}${e.prova === EV[1] || !e.prova ? 'O problema ainda se apoia só em opinião.' : ''}</p>` : `<p class="nota">A leitura dos números aparece aqui depois que você preencher o resultado.</p>`;
 const ok = { problema: e.quem && e.dor, hipotese: e.hip && e.ver, teste: e.publico && e.acao && fx, resultado: !!r.k, decisao: e.dec && e.pq };
 $$('#trilha a').forEach(a => { const f = !!ok[a.dataset.s]; a.classList.toggle('feito', f); a.setAttribute('aria-label', PASSOS.find(p => p[0] === a.dataset.s)[1] + (f ? ', preenchido' : '')) });
 $('#b-ex').setAttribute('aria-pressed', st.ex); $('#exl').hidden = !st.ex; if (tudo) contaAreas();
};
const monta = () => { if (tudo) return caderno(); $('#trilha').innerHTML = PASSOS.map(p => `<li><a href="#p-${p[0]}" data-s="${p[0]}"><i>${ico(p[0])}</i>${p[1]}</a></li>`).join(''); $('#passos').innerHTML = PASSOS.map(p => `<section class="passo" id="p-${p[0]}"><div>${ico(p[0])}<h2>${p[2]}</h2><p>${p[3]}</p></div><div>${corpo[p[0]]()}</div></section>`).join(''); pinta(); marca(); ajusta() };
const marca = () => { if (tudo) return; let at = PASSOS[0][0]; for (const p of PASSOS) if ($('#p-' + p[0]).getBoundingClientRect().top < 220) at = p[0]; $$('#trilha a').forEach(a => a.dataset.s === at ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')) };
const ler = (s, t) => { s = s.replace(/R\$|%|\s/g, ''); if (!s) return null; if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); const n = Number(s); return !isFinite(n) || n < 0 || t === '%' && (n <= 0 || n > 100) ? undefined : t === '%' ? +(n / 100).toPrecision(12) : n };
const resumo = () => { const e = st.e, r = conta(e); return ['MVP: ' + (e.hip || 'sem hipótese'), e.quem && 'Para quem: ' + e.quem, e.dor && 'Problema: ' + e.dor, e.ver && 'Versão mínima: ' + e.ver, e.meta != null && `Meta: ${pc(e.meta)}${e.fix ? `, travada em ${e.fix.d} com ${pc(e.fix.meta)}` : ', não travada'}`, r.f && `Resultado: ${e.a} de ${e.v} (${pc(r.f.t)}), faixa de ${pc(r.f.li)} a ${pc(r.f.ls)} com ${e.conf}% de confiança`, r.k && 'Leitura: ' + (r.pouca ? 'pouca gente para concluir' : TX[r.k]) + (r.out.length ? ' (apertado)' : ''), e.dec && 'Decisão: ' + e.dec + (e.pq ? '. ' + e.pq : ''), ...e.apr.filter(l => l[0]).map(l => `Aprendizado: ${l[0]}${l[1] ? ' > ' + l[1] : ''}`)].filter(Boolean).join('\n') };


// ---- as 12 áreas
const feitos = i => { const e = st.e, a = AREAS[i], l = campos(i).map(c => comum(c) ? !!e[comum(c)] : !!(st.cad[chave(i, c)] || st.inv[chave(i, c)])); if (a.b === 'prova') l.push(!!e.prova); if (a.b === 'regra') l.push(e.meta != null); if (a.b === 'result') l.push(e.v != null, e.a != null); if (a.b === 'decisao') l.push(!!e.dec, !!e.pq); return `${l.filter(Boolean).length} de ${l.length}` };
const contaAreas = () => $$('#areas [data-area]').forEach(b => $(':scope>span', b).textContent = feitos(+b.dataset.area));
const caderno = () => {
 $('#modo').innerHTML = Object.keys(MODOS).map(m => `<button data-modo="${m}" aria-pressed="${m === st.modo}">${m}</button>`).join('');
 $('#tipo').innerHTML = TIPOS.map(m => `<button data-tipo="${m}" aria-pressed="${m === st.tipo}">${m}</button>`).join('');
 $('#areas').innerHTML = AREAS.map((a, i) => { const op = !MODOS[st.modo].includes(i); return `<button data-area="${i}" class="${op ? 'op' : ''}" ${i === st.area ? 'aria-current="true"' : ''}><b>${i + 1}</b><div>${a.n}${op ? ' <span>(opcional)</span>' : ''}</div><span></span></button>` }).join('');
 const i = st.area, a = AREAS[i], b = a.b ? bloco[a.b]() : '';
 const fs = campos(i).map((c, j) => { const k = comum(c); if (k) return fo(k, c[0], c[1]); const q = E(chave(i, c)); return `<div class="fo"><label for="k${i}-${j}">${c[0]}${c[1] ? `<small>${c[1]}</small>` : ''}</label><textarea id="k${i}-${j}" data-cad="${q}" rows="1">${E(st.cad[chave(i, c)])}</textarea>${st.ex ? '' : `<label class="inv"><input type="checkbox" id="q${i}-${j}" data-inv="${q}" ${st.inv[chave(i, c)] ? 'checked' : ''}>Ainda não sei, vou investigar</label>`}</div>` }).join('');
 $('#area').innerHTML = `<h2>${i + 1}. ${a.n}</h2><p>${a.o}</p><p><b>Você sai com:</b> ${a.s}.</p>${a.b === 'result' || a.b === 'decisao' ? b + fs : fs + b}<h3 style="margin-top:22px">Páginas do Arsenal para esta área</h3><p class="fundo">${a.p.map(art).join('')}</p><div class="sel">${i ? `<button data-area="${i - 1}">Anterior</button>` : ''}${i < 11 ? `<button data-area="${i + 1}">Próxima: ${AREAS[i + 1].n}</button>` : ''}</div>`;
 pinta(); ajusta();
};

// ---- folha para imprimir ou salvar em PDF: tudo o que foi preenchido, em texto
const folha = () => {
 const e = st.e, r = conta(e), ln = (t, v) => `<div class="ln"><dt>${E(t)}</dt><dd class="${v ? '' : 'vz'}">${v ? E(v) : 'Em branco'}</dd></div>`;
 const regra = () => ln('Meta de conversão', e.meta != null ? `${pc(e.meta)}${e.fix ? `, travada em ${e.fix.d}${e.fix.meta !== e.meta || e.fix.conf !== e.conf ? ` como ${pc(e.fix.meta)}, com ${e.fix.conf}% de confiança` : ''}` : ', sem trava'}` : '') + ln('Rigor', e.conf + '% de confiança') + ln('Custo do teste', e.custo != null ? rs(e.custo) : '');
 const res = () => ln('Pessoas que viram e que agiram', e.v != null && e.a != null ? `${nf(e.v, 0)} viram, ${nf(e.a, 0)} agiram` : '') + `<div class="ln"><dt>Leitura dos números</dt><dd>${r.falta || (r.pouca ? 'Pouca gente para concluir' : TX[r.k]) + (r.out.length ? '. Resultado apertado: com outro rigor, a leitura muda' : '')}</dd></div>` + (r.f ? regua(r.f, e.meta, 460) : '');
 const dec = () => ln('Decisão', e.dec) + ln('Por quê', e.pq) + e.apr.filter(l => l[0] || l[1]).map(l => ln('Aprendizado: ' + (l[0] || '...'), l[1])).join('');
 const sec = tudo ? AREAS.map((a, i) => { const f = campos(i).map(c => ln(c[0], comum(c) ? e[comum(c)] : st.cad[chave(i, c)] || (st.inv[chave(i, c)] ? 'A investigar' : ''))).join(''), b = a.b === 'prova' ? ln('Como você sabe disso', e.prova) : a.b === 'regra' ? regra() : a.b === 'result' ? res() : a.b === 'decisao' ? dec() : ''; return [`${i + 1}. ${a.n}`, a.b === 'result' || a.b === 'decisao' ? b + f : f + b] })
  : [['1. Problema', ln('Quem tem o problema', e.quem) + ln('Qual é o problema', e.dor) + ln('Como resolve hoje', e.hoje) + ln('Como você sabe disso', e.prova)], ['2. Hipótese', ln('Hipótese mais arriscada', e.hip) + ln('Versão mínima', e.ver) + ln('O que fica de fora', e.fora)], ['3. Teste', ln('Quem participa e por quanto tempo', e.publico) + ln('Ação que conta como sim', e.acao) + regra()], ['4. Resultado', res()], ['5. Decisão', dec()]];
 $('#folha').innerHTML = `<div class="cabf"><div><h1>${tudo ? 'MVP completo' : 'MVP simplificado'}</h1><p>${st.ex ? 'Exemplo fictício: aluguel de ferramentas entre vizinhos.' : ''}${tudo ? ` Tipo de produto: ${st.tipo.toLowerCase()}.` : ''} Impresso em ${new Date().toLocaleDateString('pt-BR')}.</p></div><img src="img/horizontal-grafite.svg" alt="Alphaiate Studio"></div>${sec.map(s => `<section><h2>${s[0]}</h2><dl>${s[1]}</dl></section>`).join('')}`;
};

// ---- navegação e eventos
const cresce = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px' }, ajusta = () => { if (!CSS.supports('field-sizing', 'content')) $$('textarea').forEach(cresce) };
const mexeu = () => { st.ex = false; pinta(); salva() };
const ouve = () => {
document.addEventListener('input', ev => { const q = ev.target, d = q.dataset; if (q.tagName === 'TEXTAREA' && !CSS.supports('field-sizing', 'content')) cresce(q); if (d.k) st.e[d.k] = q.value; else if (d.l) { const [i, j] = d.l.split('.'); st.e.apr[i][j] = q.value } else if (q.name === 'dec') st.e.dec = q.value; else if (d.n) { const v = ler(q.value, d.t); q.classList.toggle('erro', v === undefined); q.setAttribute('aria-invalid', v === undefined); if (v === undefined) return; st.e[d.n] = v } else if (d.cad) st.cad[d.cad] = q.value; else if (d.inv) st.inv[d.inv] = q.checked; else return; mexeu() });
document.addEventListener('focusin', ev => { const q = ev.target; if (q.dataset?.n && !q.classList.contains('erro')) { const v = st.e[q.dataset.n]; q.value = v == null ? '' : String(+(q.dataset.t === '%' ? v * 100 : v).toPrecision(10)).replace('.', ','); q.select() } });
document.addEventListener('focusout', ev => { const q = ev.target; if (q.dataset?.n && !q.classList.contains('erro')) q.value = mos(q.dataset.n, q.dataset.t) });
document.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
 if (b.id === 'b-ex' || b.id === 'b-br') { const ex = b.id === 'b-ex'; if (!st.ex) volta = clone({ e: st.e, cad: st.cad, inv: st.inv }); st.e = clone(ex ? EXEMPLO : VAZIO); st.cad = ex ? clone(CADEX) : {}; st.inv = {}; st.ex = ex; monta(); salva(); if (volta && !$('#b-de')) { const u = document.createElement('button'); u.id = 'b-de'; u.textContent = 'Desfazer'; $('.acoes').append(u) } }
 if (b.id === 'b-de') { Object.assign(st, volta); st.ex = false; volta = null; b.remove(); monta(); salva() }
 if (b.id === 'b-cp') navigator.clipboard.writeText(resumo()).then(() => aviso('Resumo copiado. É só colar no WhatsApp ou no e-mail.'), () => aviso('O navegador não deixou copiar.'));
 if (d.a) { const id = tudo ? 'mvp-completo' : 'mvp', s = A.specs[id]; if (d.a === 'xls') A.baixa(id + (st.ex ? '-exemplo' : '') + '.xlsx', A.xlsx(s, G.ARMVP.ficha(st, tudo))); if (d.a === 'mod') A.baixa(id + '-modelo.xlsx', A.xlsx(s)); if (d.a === 'imp') print() }
 if (b.id === 'trava') { st.e.fix = { meta: st.e.meta, conf: st.e.conf, d: new Date().toLocaleDateString('pt-BR') }; mexeu() }
 if (b.id === 'destrava') { st.e.meta = st.e.fix.meta; st.e.conf = st.e.fix.conf; $('#c-meta').value = mos('meta', '%'); $('#c-conf').value = st.e.conf; mexeu() }
 if (b.id === 'mais' || d.del != null) { if (d.del != null) { st.e.apr.splice(+d.del, 1); if (!st.e.apr.length) st.e.apr.push(['', '']) } else st.e.apr.push(['', '']); const y = scrollY; monta(); scrollTo({ top: y, behavior: 'instant' }); mexeu(); if (b.id === 'mais') $('#o' + (st.e.apr.length - 1)).focus() }
 if (d.modo) { st.modo = d.modo; caderno(); salva() } if (d.tipo) { st.tipo = d.tipo; caderno(); salva() }
 if (d.area) { st.area = +d.area; caderno(); salva(); $('#area').scrollIntoView({ block: 'start' }) }
});
addEventListener('beforeprint', folha); addEventListener('scroll', marca, { passive: true });
let w = innerWidth; new ResizeObserver(() => { if (innerWidth !== w) { w = innerWidth; pinta() } }).observe(document.documentElement);
};
const topo = m => `<header class="topo"><div class="lar">${A.marca.topo}<div class="mig"><a href="index.html">Todos os artefatos</a><span>${E(m.tema)} / ${E(m.sub)}</span><span class="selo">${A.niveis[m.fx || 3][0]}</span></div>
<h1>${tudo ? 'MVP completo' : 'MVP simplificado'}</h1><p>${tudo ? 'O plano do produto em 12 áreas, do problema à decisão. Preencha só o que já sabe.' : 'O menor teste que mostra se clientes reais querem a sua ideia, antes de gastar com o produto inteiro.'}</p>
<nav class="vers" aria-label="Versões do MVP"><a href="mvp.html" ${tudo ? '' : 'aria-current="page"'}>Simplificado<small>5 passos</small></a><a href="mvp-completo.html" ${tudo ? 'aria-current="page"' : ''}>Completo<small>12 áreas</small></a></nav>
<div class="acoes"><button id="b-ex">Ver exemplo</button><button id="b-br">Começar em branco</button><button class="pri" data-a="xls">Baixar em Excel</button><button data-a="mod">Baixar modelo vazio</button><button data-a="imp">Imprimir ou PDF</button><button id="b-cp">Copiar resumo</button></div><p class="ex" id="exl">Exemplo fictício: aluguel de ferramentas entre vizinhos. Troque os textos pelos seus.</p><p class="ex">O que você escreve fica só neste navegador e vale para as duas versões.</p></div></header>`;
const pe = m => `<div class="pe"><div class="lar"><div><h3>Palavras novas</h3><p><b>MVP:</b> versão mínima de uma solução, feita para aprender.</p><p><b>Hipótese:</b> frase que o teste pode mostrar que é falsa.</p><p><b>Conversão:</b> de cada 100 que viram, quantas agiram.</p><p><b>Pivotar:</b> trocar o público, o problema ou a solução e testar de novo.</p></div><div><h3>Limites e cuidados</h3><p>A faixa vem do intervalo de Wilson. Ela mede só o acaso da amostra. Não corrige público errado, pergunta que induz a resposta nem amigos que clicaram por gentileza.</p><p>Confiança de 90% não é 90% de chance de a hipótese ser verdadeira.</p><p>Olhar o resultado todo dia e parar quando ele agrada aumenta o erro. Escolha antes quando o teste acaba.</p></div><div><h3>De onde vem</h3><ul><li>Ries. A startup enxuta (2011)</li><li>Bland e Osterwalder. Testing Business Ideas (2019)</li><li>Wilson. Probable inference, the law of succession, and statistical inference. JASA (1927)</li></ul></div></div><div class="lar" style="margin-top:22px">${A.marca.pe}</div></div>`;
A.mvp = (raiz, completo) => {
 tudo = completo; const m = G.ARM.mvp; A.marca.fundo();
 // Quem já tinha preenchido a página MVP anterior não perde os dados
 try { const o = JSON.parse(localStorage.getItem('arsenal-art:mvp')); if (o?.p && !localStorage.getItem(CH)) { st.e = { ...clone(VAZIO), hip: o.f['0.0'] || '', ver: o.f['0.1'] || '', publico: o.f['0.2'] || '', v: o.p.v, a: o.p.a, meta: o.p.m, custo: o.p.c, apr: (o.t.l || []).map(l => [l.o || '', l.s || '']) }; st.cad = {}; st.ex = false; salva() } } catch (e) {}
 try { const s = JSON.parse(localStorage.getItem(CH)); if (s?.e) st = { ...st, ...s, e: { ...clone(VAZIO), ...s.e } } } catch (e) {}
 raiz.innerHTML = topo(m) + (tudo ? `<main class="lar"><div class="sozinho"><span class="rot">Como você trabalha</span><div class="sel" id="modo"></div><span class="rot">O que você faz</span><div class="sel" id="tipo"></div></div><div class="cad"><nav id="areas" aria-label="Áreas"></nav><div id="area"></div></div></main>` : '<nav class="trilha" aria-label="Passos"><ol class="lar" id="trilha"></ol></nav><main class="lar" id="passos"></main>') + pe(m) + '<div id="folha"></div><div id="avs" role="status" hidden></div>';
 monta(); ouve(); if (location.hash.startsWith('#p-')) $('#' + CSS.escape(location.hash.slice(1)))?.scrollIntoView();
};
})(globalThis);
