// Conversa de qualificação em três abas (simplificada, estendida e setorial) com os dados em comum.
// Usa AR.pdf (pdf.js), AR.baixa (pagina.js) e AR.marca (marca.js). Fica tudo no navegador de quem preenche.
(G => {
const A = G.AR = G.AR || {};
const ROTEIRO = 'Roteiro 2 (dezembro de 2026)', ID = 'conversa-de-qualificacao';
const FONTES = ['Relato', 'Documento', 'Observação', 'Medição', 'Estimativa'];
const F = {}, f = (id, l, t = 'x', x = {}) => (F[id] = { id, l, t, ...x });

// ---------- campos em comum
f('empresa', 'Empresa', 'x'); f('contato', 'Contato principal'); f('cargo', 'Cargo ou papel');
f('segmento', 'Segmento ou ramo'); f('porte', 'Porte', 's', { o: ['Só o dono', 'Micro (até 9 pessoas)', 'Pequeno (10 a 49)', 'Médio (50 ou mais)'] });
f('funcionarios', 'Pessoas trabalhando', 'n'); f('unidades', 'Unidades ou lojas', 'n'); f('tempo_operacao', 'Tempo de operação'); f('descricao', 'O que a empresa faz', 'a'); f('canais', 'Canais de venda ou atendimento');
f('situacao', 'Situação atual', 'a', { h: 'Fatos, sem opinião. Ex.: quantos pedidos, para quem, como.', ev: 1 });
f('processo_etapas', 'Como o trabalho acontece, passo a passo', 'a'); f('volume_dia', 'Volume por dia', 'n'); f('unidade_volume', 'Unidade do volume', 'x', { h: 'pedidos, atendimentos, peças' }); f('dias_mes', 'Dias de operação por mês', 'n', { max: 31 }); f('sistemas', 'Sistemas, planilhas ou cadernos usados'); f('picos', 'Horários ou épocas de pico');
f('problema', 'Problema principal', 'a', { h: 'O que incomoda, nas palavras do cliente.', ev: 1 });
f('freq_pct', 'Frequência do problema (% do volume)', 'p', { ev: 1 }); f('ocorrencias_dia', 'Ocorrências por dia', 'n', { h: 'Vazio: calculamos pelo volume e pela frequência.' }); f('desde_quando', 'Desde quando acontece'); f('evidencia_desc', 'Que evidência existe', 'a'); f('hipoteses', 'Hipóteses de causa (ainda sem prova)', 'a');
f('implicacao', 'O que acontece se nada mudar', 'a', { ev: 1 });
f('custo_ocorrencia', 'Custo por ocorrência (R$)', 'r', { ev: 1 }); f('horas_extras_mes', 'Horas extras (R$ por mês)', 'r', { ev: 1 }); f('reclamacoes_mes', 'Reclamações por mês', 'n', { ev: 1 }); f('risco', 'Risco para o negócio', 'a');
f('necessidade', 'O que o cliente quer ganhar', 'a'); f('indicador', 'Indicador de sucesso', 'x', { h: 'Ex.: entregas no prazo (%)' }); f('valor_atual', 'Valor atual', 'x', { ev: 1 }); f('meta', 'Meta'); f('prazo_meta', 'Quando a meta deve valer');
f('prazo', 'Prazo desejado'); f('verba', 'Verba ou faixa'); f('verba_max', 'Verba máxima em número (R$)', 'r'); f('dados_disponiveis', 'Dados que o cliente consegue entregar', 'a'); f('restricoes', 'Restrições', 'a', { h: 'O que não pode mudar ou parar.' });
f('decisor', 'Quem decide e assina'); f('influencia', 'Quem influencia'); f('criterios', 'Como a decisão será tomada', 'a'); f('pagamento', 'Quem aprova o pagamento'); f('interessados', 'Outras pessoas afetadas');
f('proximo', 'Próximo passo', 'a', { h: 'Uma ação concreta.' }); f('dono', 'Responsável pelo próximo passo'); f('data', 'Data do próximo passo', 'd'); f('dados_pedir', 'Dados a pedir para o próximo passo', 'a');
const CRIT = ['O problema é claro e importante para quem decide', 'Falei com quem decide', 'Há verba ou disposição para pagar', 'Há prazo definido', 'Eu tenho competência para resolver'];
CRIT.forEach((l, i) => f('q' + i, l, 's', { o: ['Sim', 'Parcial', 'Não'], vazio: 'Ainda não sei' }));

const SIMPLES = [
 ['Empresa e contato', ['empresa', 'contato', 'cargo']],
 ['Quem decide', ['decisor', 'influencia']],
 ['Situação atual', ['situacao']],
 ['Problema', ['problema', 'implicacao']],
 ['Necessidade', ['necessidade']],
 ['Condições e encaminhamento', ['prazo', 'verba', 'proximo', 'dono', 'data']]];
const EST = [
 ['Cliente e contexto', ['empresa', 'contato', 'cargo', 'segmento', 'porte', 'funcionarios', 'unidades', 'tempo_operacao', 'canais', 'descricao']],
 ['Processo atual', ['situacao', 'processo_etapas', 'volume_dia', 'unidade_volume', 'dias_mes', 'picos', 'sistemas']],
 ['Problema e evidências', ['problema', 'freq_pct', 'ocorrencias_dia', 'desde_quando', 'evidencia_desc', 'hipoteses']],
 ['Impacto', ['implicacao', 'custo_ocorrencia', 'horas_extras_mes', 'reclamacoes_mes', 'risco'], 'calculo'],
 ['Necessidade e sucesso', ['necessidade', 'indicador', 'valor_atual', 'meta', 'prazo_meta']],
 ['Viabilidade', ['prazo', 'verba', 'verba_max', 'dados_disponiveis', 'restricoes']],
 ['Processo decisório', ['decisor', 'influencia', 'criterios', 'pagamento', 'interessados']],
 ['Plano de encaminhamento', ['proximo', 'dono', 'data', 'dados_pedir']]];

// ---------- setores
const MET = { 'curva-abc': 'Curva ABC', 'previsao-de-demanda': 'Previsão de demanda', 'ponto-de-pedido': 'Ponto de pedido', '5s': '5S', 'fluxograma-bpmn': 'Fluxograma e BPMN', 'diagrama-de-pareto': 'Diagrama de Pareto', 'mapa-de-fluxo-de-valor-vsm': 'Mapa de fluxo de valor (VSM)', 'diagrama-de-causa-e-efeito': 'Diagrama de causa e efeito', 'ciclo-pdca': 'Ciclo PDCA', 'peps-e-controle-de-validade': 'PEPS e controle de validade', 'kanban-de-reposicao': 'Kanban de reposição', 'procedimento-operacional-padrao': 'Procedimento operacional padrão', 'teoria-das-filas': 'Teoria das filas', 'folha-de-verificacao': 'Folha de verificação', 'troca-rapida-smed': 'Troca rápida (SMED)', 'tpm': 'TPM', 'carta-de-controle': 'Carta de controle', 'balanceamento-de-linha': 'Balanceamento de linha', 'teoria-das-restricoes': 'Teoria das restrições', 'roteirizacao': 'Roteirização', 'estoque-de-seguranca': 'Estoque de segurança', 'boas-praticas-e-appcc': 'Boas práticas e APPCC', 'analise-de-capacidade': 'Análise de capacidade', 'margem-de-contribuicao': 'Margem de contribuição', 'custo-por-quilometro': 'Custo por quilômetro', 'metodos-de-separacao': 'Métodos de separação', 'enderecamento': 'Endereçamento', 'plano-de-manutencao-preventiva': 'Plano de manutenção preventiva', 'sequenciamento': 'Sequenciamento', 'trabalho-padronizado': 'Trabalho padronizado', 'capacidade-do-processo-cp-e-cpk': 'Capacidade do processo' };
const SETORES = {};
// campos: 'id|rótulo|tipo|opções'. Tipos n, r, p são indicadores (vão para a etapa 4)
function setor(k, nome, tipos, campos, probs) {
 const c = campos.map(s => { const [id, l, t = 'x', o] = s.split('|'); const i = k + '.' + id; f(i, l, t, o ? { o: o.split('/') } : {}); return i });
 const pr = probs.map(([nome, pergunta, met]) => ({ nome, pergunta, met: met.split(' ') }));
 pr.forEach(p => f(k + '.t.' + p.nome, p.nome + ': ' + p.pergunta, 'a'));
 SETORES[k] = { nome, tipos: [...tipos.split(', '), 'Outro'], op: c.filter(i => !'nrp'.includes(F[i].t) || /(sku_count|daily_orders|production_batches|technicians|shifts|machines|orders_day|deliveries_day|routes_day|appointments_day|walkins_day)$/.test(i)), ind: [], pr };
 SETORES[k].ind = c.filter(i => !SETORES[k].op.includes(i));
}
setor('com', 'Pequeno comércio', 'Mercearia, Minimercado, Loja de roupas, Farmácia (sem dados clínicos), Papelaria, Material de construção', [
 'sku_count|Quantidade aproximada de itens (SKUs)|n', 'daily_transactions|Vendas por dia|n', 'average_ticket|Ticket médio (R$)|r', 'stockout_frequency|Frequência de falta de produto|s|Nunca/Mensal/Semanal/Diária', 'inventory_accuracy|Acuracidade do estoque (%)|p', 'inventory_turnover|Giro de estoque no período|n', 'shrinkage_value|Perdas, quebras e furtos por mês (R$)|r', 'supplier_lead_time|Prazo de reposição (dias)|n', 'queue_wait|Espera no atendimento (min)|n', 'gross_margin|Margem bruta (%)|p'], [
 ['Ruptura', 'que itens faltam, com que frequência e por quantos dias?', 'ponto-de-pedido estoque-de-seguranca curva-abc'],
 ['Excesso de estoque', 'quais itens param na prateleira e há quanto tempo?', 'curva-abc previsao-de-demanda'],
 ['Perdas', 'o que se perde, quanto e por quê?', 'folha-de-verificacao diagrama-de-pareto 5s'],
 ['Filas', 'em que horários, quantos clientes por hora e quanto esperam?', 'teoria-das-filas'],
 ['Baixa conversão', 'quantos entram ou pedem e quantos compram?', 'folha-de-verificacao'],
 ['Margem', 'quais custos, preços e descontos são conhecidos?', 'margem-de-contribuicao'],
 ['Compras', 'como se decide o quê e quanto comprar?', 'ponto-de-pedido previsao-de-demanda'],
 ['Sazonalidade', 'que meses sobem ou caem e quanto?', 'previsao-de-demanda']]);
setor('ali', 'Alimentação', 'Padaria, Restaurante, Lanchonete, Confeitaria, Delivery, Marmitaria ou cozinha industrial', [
 'own_production|Produção própria?|s|Sim/Não', 'food_channels|Canais atendidos|x', 'daily_orders|Pedidos por dia|n', 'production_batches|Lotes de produção por dia|n', 'production_capacity|Capacidade por dia|n', 'food_waste_kg|Descarte no mês (kg)|n', 'food_waste_cost|Custo do descarte no mês (R$)|r', 'on_time_delivery|Entregas no prazo (%)|p', 'delivery_delay_minutes|Atraso médio (min)|n', 'expiration_control|Controle de validade|s|Nenhum/Caderno/Planilha/Sistema', 'food_safety_notes|Condições e requisitos de segurança dos alimentos|a'], [
 ['Atraso', 'quantos pedidos, em que etapa começa, que rota e horário?', 'fluxograma-bpmn mapa-de-fluxo-de-valor-vsm diagrama-de-causa-e-efeito ciclo-pdca'],
 ['Desperdício', 'que categoria, quanto em peso ou R$, quando e por quê?', 'folha-de-verificacao diagrama-de-pareto previsao-de-demanda'],
 ['Validade', 'que lotes vencem e quanto é descartado?', 'peps-e-controle-de-validade'],
 ['Fila', 'quantos chegam, quanto demora o atendimento, qual o pico?', 'teoria-das-filas'],
 ['Capacidade', 'o que limita a produção e em que horário?', 'analise-de-capacidade teoria-das-restricoes'],
 ['Estoque', 'o que falta ou sobra?', 'kanban-de-reposicao estoque-de-seguranca'],
 ['Qualidade', 'que defeito, quantas vezes e como é percebido?', 'boas-praticas-e-appcc folha-de-verificacao'],
 ['Entrega', 'quem entrega, por que rota e em que janela?', 'roteirizacao'],
 ['Custo', 'que custo subiu e desde quando?', 'margem-de-contribuicao diagrama-de-pareto']]);
setor('ser', 'Serviços', 'Oficina, Assistência técnica, Salão ou barbearia, Limpeza, Manutenção predial, Escritório de serviços', [
 'service_type|Tipo de serviço principal|x', 'appointments_day|Atendimentos agendados por dia|n', 'walkins_day|Atendimentos sem hora marcada por dia|n', 'technicians|Profissionais que executam|n', 'avg_service_duration|Duração média (min)|n', 'lead_time_days|Prazo total de atendimento (dias)|n', 'rework_rate|Retrabalho (%)|p', 'no_show_rate|Faltas e cancelamentos (%)|p', 'schedule_utilization|Ocupação da agenda (%)|p', 'first_time_fix|Resolvido na primeira visita (%)|p'], [
 ['Atraso', 'quanto é espera e quanto é execução?', 'fluxograma-bpmn mapa-de-fluxo-de-valor-vsm'],
 ['Retrabalho', 'por qual motivo, em que serviço e com que frequência?', 'diagrama-de-causa-e-efeito procedimento-operacional-padrao folha-de-verificacao'],
 ['Agenda', 'como se marca, quanto dura e quais os picos?', 'sequenciamento'],
 ['Ociosidade', 'quando sobra gente e por quê?', 'analise-de-capacidade'],
 ['Sobrecarga', 'quando falta gente e o que fica para trás?', 'analise-de-capacidade trabalho-padronizado'],
 ['Cancelamentos', 'quem cancela, quando e com que aviso?', 'folha-de-verificacao ciclo-pdca'],
 ['Qualidade', 'que reclamação se repete?', 'diagrama-de-pareto ciclo-pdca'],
 ['Espera', 'quanto o cliente espera e onde?', 'teoria-das-filas']]);
setor('ind', 'Pequena indústria', 'Confecção, Metalmecânica, Móveis, Alimentos industrializados, Gráfica, Plásticos', [
 'production_mode|Modo de produção|s|Sob encomenda/Para estoque/Misto', 'shifts|Turnos por dia|n', 'machines|Máquinas críticas|n', 'units_day|Unidades produzidas por dia|n', 'capacity_day|Capacidade por dia (unidades)|n', 'scrap_rate|Refugo (%)|p', 'rework_rate|Retrabalho (%)|p', 'downtime_hours|Paradas não planejadas (h por mês)|n', 'setup_minutes|Tempo médio de troca (min)|n', 'on_time_orders|Pedidos no prazo (%)|p', 'bottleneck_station|Posto gargalo|x', 'maintenance_type|Manutenção atual|s|Predominantemente corretiva/Preventiva/Preditiva'], [
 ['Gargalo', 'qual a capacidade de cada etapa?', 'teoria-das-restricoes balanceamento-de-linha'],
 ['Refugo', 'que defeito, em que lote e máquina?', 'diagrama-de-pareto carta-de-controle'],
 ['Setup', 'quantas trocas por dia e quanto dura cada uma?', 'troca-rapida-smed'],
 ['Paradas', 'que equipamento, por quanto tempo e por quê?', 'tpm plano-de-manutencao-preventiva'],
 ['Atraso', 'que pedidos atrasam e em que etapa?', 'mapa-de-fluxo-de-valor-vsm sequenciamento'],
 ['Capacidade', 'quanto se vende além do que se produz?', 'analise-de-capacidade'],
 ['Manutenção', 'o que quebra e como é registrado?', 'plano-de-manutencao-preventiva tpm'],
 ['Qualidade', 'onde o defeito é criado e onde é percebido?', 'capacidade-do-processo-cp-e-cpk diagrama-de-causa-e-efeito']]);
setor('log', 'Logística', 'Distribuidora, Transportadora local, Centro de distribuição, E-commerce com operação própria, Operador logístico', [
 'orders_day|Pedidos expedidos por dia|n', 'deliveries_day|Entregas por dia|n', 'fleet_size|Veículos próprios e de terceiros|x', 'routes_day|Rotas por dia|n', 'on_time_rate|Entregas no prazo (%)|p', 'picking_errors|Erros de separação (%)|p', 'returns_rate|Devoluções (%)|p', 'avg_delivery_time|Tempo médio de entrega (h)|n', 'cost_per_delivery|Custo por entrega (R$)|r', 'inventory_accuracy|Acuracidade do estoque (%)|p', 'dock_wait_minutes|Espera na doca (min)|n', 'tracking_system|Sistema de rastreio|x'], [
 ['Atraso', 'em que rota e janela, por qual motivo e transportador?', 'roteirizacao diagrama-de-causa-e-efeito ciclo-pdca'],
 ['Roteirização', 'como as rotas são montadas hoje?', 'roteirizacao'],
 ['Erro de separação', 'que item, em que etapa e com que frequência?', 'metodos-de-separacao enderecamento diagrama-de-pareto'],
 ['Devolução', 'por qual motivo e categoria?', 'diagrama-de-pareto folha-de-verificacao'],
 ['Custo de transporte', 'combustível, pessoal, manutenção ou terceiros?', 'custo-por-quilometro'],
 ['Estoque', 'onde o saldo não bate?', 'curva-abc enderecamento'],
 ['Docas', 'quando forma fila e quanto espera?', 'teoria-das-filas teoria-das-restricoes']]);
f('outro_setor', 'Qual é o ramo?'); f('setor', 'Setor', 's', { o: [] }); f('tipo', 'Tipo de negócio', 's'); f('tipo_outro', 'Qual tipo?');
SETORES.out = { nome: 'Outro', tipos: [], op: [], ind: [], pr: [] };
F.setor.o = Object.entries(SETORES).map(([k, s]) => [k, s.nome]);

const EXEMPLO = {
 empresa: 'Padaria Aurora', contato: 'Marta', cargo: 'sócia', segmento: 'Alimentação, padaria', porte: 'Pequeno (10 a 49)', funcionarios: 12, unidades: 1, canais: 'Balcão, encomendas e entregas', descricao: 'Padaria com produção própria, entrega para mercados do bairro.',
 decisor: 'Marta', influencia: 'O irmão opina sobre dinheiro', situacao: 'Entrega 40 pedidos por dia para 12 mercados.', 'situacao@': 'Relato',
 problema: 'Um em cada cinco pedidos sai atrasado.', 'problema@': 'Relato', implicacao: 'Dois mercados ameaçaram trocar de fornecedor.', 'implicacao@': 'Relato',
 necessidade: 'Manter os contratos e gastar menos com hora extra.', prazo: 'Ver resultado antes da Páscoa', verba: 'Até R$ 8 mil no primeiro trabalho', verba_max: 8000,
 proximo: 'Visita técnica de 2 horas para ver pedidos, horários, rotas e ocorrências.', dono: 'Consultor', data: '2027-01-12',
 volume_dia: 40, unidade_volume: 'pedidos', dias_mes: 26, freq_pct: 20, 'freq_pct@': 'Relato', custo_ocorrencia: 35, 'custo_ocorrencia@': 'Estimativa', horas_extras_mes: 1200, 'horas_extras_mes@': 'Relato', reclamacoes_mes: 6, 'reclamacoes_mes@': 'Relato',
 hipoteses: 'Planejamento da produção e organização da expedição.', indicador: 'Entregas no prazo (%)', valor_atual: '80%', 'valor_atual@': 'Relato', meta: '95%', dados_pedir: 'Horários de saída dos últimos 30 dias, lista de pedidos, rotas e ocorrências.',
 q0: 'Sim', q1: 'Sim', q2: 'Parcial', q3: 'Sim', q4: 'Sim',
 setor: 'ali', tipo: 'Padaria', 'ali.own_production': 'Sim', 'ali.food_channels': 'Balcão, encomendas e entregas', 'ali.daily_orders': 40, 'ali.production_batches': 3, 'ali.production_capacity': 50, 'ali.on_time_delivery': 80, 'ali.on_time_delivery@': 'Relato', 'ali.on_time_delivery>': '95', 'ali.delivery_delay_minutes': 25, 'ali.delivery_delay_minutes@': 'Estimativa', 'ali.expiration_control': 'Planilha', 'ali.food_safety_notes': 'Conferir as normas aplicáveis.',
 'ali.tags': ['Atraso'], 'ali.t.Atraso': 'Cerca de 8 pedidos por dia; parece começar na expedição (a confirmar).' };

// ---------- contas
const nf = (v, d = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: d }).format(v);
const rs = v => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v).replace(/\u00a0/g, ' ');
// texto digitado para número. '' = não sei (null); inválido = undefined
const num = s => { if (s === '' || s == null) return null; if (typeof s === 'number') return s; let t = String(s).replace(/R\$|%|\s/g, ''); if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); const n = Number(t); return t === '' || !isFinite(n) ? undefined : n };
const erro = (id, v) => { const c = F[id]; if (!c || !'nrp'.includes(c.t) || v === '' || v == null) return ''; const n = num(v); return n === undefined ? 'Escreva só o número.' : n < 0 ? 'Não pode ser negativo.' : c.t === 'p' && n > 100 ? 'Use de 0 a 100.' : c.max && n > c.max ? `No máximo ${c.max}.` : '' };
const val = (d, id) => erro(id, d[id]) ? null : num(d[id]);
const tem = (d, id) => d[id] != null && String(d[id]).trim() !== '';
const mostra = (d, id) => { if (!tem(d, id)) return ''; const c = F[id]; if (erro(id, d[id])) return d[id] + ' (valor inválido)'; if (c.t === 'r') return rs(num(d[id])); if (c.t === 'p') return nf(num(d[id])) + '%'; if (c.t === 'n') return nf(num(d[id])); if (c.t === 'd') return String(d[id]).split('-').reverse().join('/'); if (id === 'setor') return SETORES[d[id]]?.nome || ''; return String(d[id]).trim() };

function calculo(d) {
 let oc = val(d, 'ocorrencias_dia'), como = 'informado';
 if (oc == null) { const v = val(d, 'volume_dia'), p = val(d, 'freq_pct'); if (v != null && p != null) { oc = v * p / 100; como = `${nf(v)} por dia × ${nf(p)}%` } }
 const c = val(d, 'custo_ocorrencia'), dias = val(d, 'dias_mes'), falta = [];
 if (oc == null) falta.push('ocorrências por dia (ou volume e frequência)'); if (c == null) falta.push('custo por ocorrência'); if (dias == null) falta.push('dias de operação por mês');
 return { oc, como, c, dias, falta, perda: falta.length ? null : oc * c * dias };
}
function nota(d) {
 const r = CRIT.map((_, i) => d['q' + i]), falta = r.filter(x => !x).length, p = r.reduce((s, x) => s + (x === 'Sim' ? 2 : x === 'Parcial' ? 1 : 0), 0);
 return falta ? { falta, texto: `Informação insuficiente: ${falta === 1 ? 'falta 1 resposta' : `faltam ${falta} respostas`}` } : { falta, p, texto: `${p} de 10. ${p >= 8 ? 'Seguir para a visita' : p >= 5 ? 'Esclarecer o que falta' : 'Agradecer e encerrar'}` };
}

// ---------- o que entra em cada modo: [título, [ids]]
const tagsDe = (d, k) => (d[k + '.tags'] || []).filter(t => SETORES[k].pr.some(p => p.nome === t));
function blocos(d, modo) {
 if (modo === 'simplificada') return SIMPLES.map(([t, c]) => [t, c]);
 if (modo === 'estendida') return EST.map(([t, c]) => [t, c]);
 const k = SETORES[d.setor] ? d.setor : null, s = k && SETORES[k];
 return [
  ['Negócio', ['empresa', 'contato', 'setor', ...(k === 'out' ? ['outro_setor'] : k ? ['tipo', ...(d.tipo === 'Outro' ? ['tipo_outro'] : [])] : []), 'funcionarios', 'unidades', 'canais']],
  ['Operação', ['situacao', 'volume_dia', 'unidade_volume', 'dias_mes', 'picos', 'sistemas', ...(s ? s.op : [])]],
  ['Problema', ['problema', 'freq_pct', ...(s ? tagsDe(d, k).map(t => k + '.t.' + t) : []), 'hipoteses']],
  ['Indicadores', s ? [...s.ind, ...(s.ind.length ? [] : ['indicador', 'valor_atual', 'meta'])] : []],
  ['Encaminhamento', ['necessidade', 'decisor', 'prazo', 'verba', 'proximo', 'dono', 'data']]];
}
function metodos(d, modo) {
 if (modo !== 'setorial' || !SETORES[d.setor]) return [];
 const m = {}; for (const t of tagsDe(d, d.setor)) for (const id of SETORES[d.setor].pr.find(p => p.nome === t).met) (m[id] ??= []).push(t);
 return Object.entries(m).map(([id, por]) => ({ id, nome: MET[id] || id, por, fonte: d['problema@'] || '' }));
}
const NECESSARIOS = { simplificada: ['empresa', 'decisor', 'situacao', 'problema', 'implicacao', 'necessidade', 'prazo', 'verba', 'proximo', 'dono', 'data'], estendida: ['empresa', 'situacao', 'volume_dia', 'problema', 'freq_pct', 'implicacao', 'custo_ocorrencia', 'necessidade', 'indicador', 'valor_atual', 'meta', 'prazo', 'verba', 'decisor', 'proximo', 'dono', 'data'], setorial: ['empresa', 'setor', 'volume_dia', 'problema', 'freq_pct', 'necessidade', 'decisor', 'prazo', 'verba', 'proximo', 'data'] };
function resumo(d, modo) {
 const ids = [...new Set(blocos(d, modo).flatMap(b => b[1]))], g = { conf: [], rel: [], est: [], sem: [] };
 for (const id of ids) { if (!F[id]?.ev && !/^(com|ali|ser|ind|log)\./.test(id)) continue; if (!tem(d, id) || id.includes('.t.')) continue; const e = d[id + '@'], x = `${F[id].l}: ${mostra(d, id)}${d[id + '>'] ? ` (meta: ${d[id + '>']})` : ''}`; if (['Documento', 'Observação', 'Medição'].includes(e)) g.conf.push(`${x} [${e.toLowerCase()}]`); else if (e === 'Relato') g.rel.push(x); else if (e === 'Estimativa') g.est.push(x); else if ('nrp'.includes(F[id].t) || F[id].ev) g.sem.push(x) }
 if (modo === 'estendida') { const c = calculo(d); if (c.perda != null) g.est.push(`Perda por mês: ${rs(c.perda)} = ${nf(c.oc)} ocorrências por dia (${c.como}) × ${rs(c.c)} × ${nf(c.dias)} dias. Não inclui horas extras.`) }
 const lac = NECESSARIOS[modo].filter(i => !tem(d, i) && !(i === 'freq_pct' && tem(d, 'ocorrencias_dia'))).map(i => F[i].l);
 if (modo === 'setorial') { const s = SETORES[d.setor]; if (s) lac.push(...s.ind.filter(i => !tem(d, i)).map(i => F[i].l)) }
 return { ...g, hip: tem(d, 'hipoteses') && modo !== 'simplificada' ? [mostra(d, 'hipoteses')] : [], lac, prox: [mostra(d, 'proximo'), mostra(d, 'dono') && 'Responsável: ' + mostra(d, 'dono'), mostra(d, 'data') && 'Data: ' + mostra(d, 'data')].filter(Boolean), nota: nota(d), metodos: metodos(d, modo) };
}
const GRUPOS = [['conf', 'Confirmado (documento, observação ou medição)'], ['rel', 'Relatado pelo cliente'], ['est', 'Estimado'], ['sem', 'Sem fonte indicada'], ['hip', 'Hipóteses (sem prova)'], ['lac', 'Ainda não sabemos'], ['prox', 'Próximo passo']];
const NOMES = { simplificada: 'Simplificada', estendida: 'Estendida', setorial: 'Setorial' };

function mensagem(d) { return `Olá${tem(d, 'contato') ? ', ' + d.contato : ''}! Obrigado pela conversa${tem(d, 'empresa') ? ' sobre a ' + d.empresa : ''}.\n${tem(d, 'proximo') ? '\nPróximo passo: ' + d.proximo : ''}${tem(d, 'data') ? '\nData proposta: ' + mostra(d, 'data') : ''}${tem(d, 'dados_pedir') ? '\n\nSe puder, separe antes: ' + d.dados_pedir : ''}\n\nPode confirmar?` }

// ---------- PDF
function documento(d, modo, hoje = new Date()) {
 const R = resumo(d, modo), s = [];
 const linhas = ids => { const L = []; for (const id of ids) { const v = mostra(d, id), e = d[id + '@'], meta = d[id + '>'], x = v ? v + (meta ? ` (meta: ${meta})` : '') + (e ? ` [${e.toLowerCase()}]` : '') : 'não informado';
   if (!v && id.includes('.t.')) { L.push({ r: F[id].l, v: x, vazio: 1 }); continue }
   const curto = x.length + F[id].l.length < 68 && !x.includes('\n'); L.push({ r: F[id].l, v: x, curto, vazio: !v }) } return L };
 // na simplificada os campos vêm logo abaixo: o resumo não os repete
 const res = []; for (const [k, t] of GRUPOS) if (R[k].length && (modo !== 'simplificada' || k === 'lac')) res.push({ r: t, v: k === 'lac' ? R[k].join('; ') + '.' : R[k].map(x => '• ' + x).join('\n') });
 res.push({ r: 'Vale seguir?', v: R.nota.texto });
 if (modo === 'simplificada') res.push({ r: 'Respostas', v: ['Problema importante', 'Falei com quem decide', 'Há verba', 'Há prazo', 'Sei resolver'].map((c, i) => `${c}: ${(d['q' + i] || 'não sei').toLowerCase()}`).join('; ') + '.' });
 s.push({ t: 'Resumo', linhas: res });
 // a simplificada sai como um cartão de uma folha: um item por bloco
 if (modo === 'simplificada') s.push({ t: 'Cartão da conversa', linhas: SIMPLES.map(([t, ids], i) => { const v = ids.map(id => { const x = mostra(d, id); return x && `${ids.length > 1 ? F[id].l + ': ' : ''}${x}${d[id + '@'] ? ` [${d[id + '@'].toLowerCase()}]` : ''}` }).filter(Boolean); return { r: `${i + 1}. ${t}`, v: v.join('\n') || 'não informado', vazio: !v.length } }) });
 else blocos(d, modo).forEach(([t, ids], i) => { if (ids.length) s.push({ t: `${i + 1}. ${t}`, linhas: linhas(ids), junta: ids.length <= 6 }) });
 if (modo !== 'simplificada') s.push({ t: 'Vale seguir?', junta: 1, linhas: [{ tab: { c: ['Critério', 'Resposta'], w: [4, 1], l: CRIT.map((c, i) => [c, d['q' + i] || 'Ainda não sei']) } }, { r: 'Como se lê', v: 'Sim vale 2, Parcial 1, Não 0. A partir de 8, seguir; de 5 a 7, esclarecer; abaixo de 5, encerrar. É uma sugestão desta página, não vem da literatura.' }] });
 if (R.metodos.length) s.push({ t: 'Métodos a investigar', junta: 1, linhas: [{ tab: { c: ['Método do Arsenal', 'Por causa de'], w: [3, 2], l: R.metodos.map(m => [m.nome, m.por.join(', ')]) } }, { r: 'Atenção', v: 'São candidatos, não prescrição. A causa ainda precisa de evidência.' }] });
 const k = modo === 'setorial' && SETORES[d.setor] ? ` · ${SETORES[d.setor].nome}` : '';
 return { titulo: 'Conversa de qualificação', sub: `Versão ${NOMES[modo].toLowerCase()}${k}${tem(d, 'empresa') ? ' · ' + d.empresa : ''} · ${hoje.toLocaleDateString('pt-BR')} · ${ROTEIRO}\nPré-qualificação: não é diagnóstico, proposta nem garantia de resultado.`, secoes: s };
}

// ---------- Excel (.xlsx escrito à mão: abas Resumo, Campos, Indicadores, Evidências e Métodos)
const X = s => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0 });
function zip(arqs) {
 const te = new TextEncoder(), partes = [], dir = []; let pos = 0;
 const u = (...v) => Uint8Array.from(v.flatMap(([n, b]) => Array.from({ length: b }, (_, i) => n / 256 ** i & 255)));
 for (const [nome, txt] of arqs) { const n = te.encode(nome), b = te.encode(txt); let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ c >>> 8; c = (c ^ -1) >>> 0;
  const com = [[20, 2], [2048, 2], [0, 2], [0, 2], [0x5b9e, 2], [c, 4], [b.length, 4], [b.length, 4], [n.length, 2], [0, 2]];
  const loc = u([0x04034b50, 4], ...com); partes.push(loc, n, b); dir.push(u([0x02014b50, 4], [20, 2], ...com, [0, 2], [0, 2], [0, 2], [0, 4], [pos, 4]), n); pos += loc.length + n.length + b.length }
 const tam = dir.reduce((s, x) => s + x.length, 0), fim = u([0x06054b50, 4], [0, 2], [0, 2], [arqs.length, 2], [arqs.length, 2], [tam, 4], [pos, 4], [0, 2]);
 const tudo = [...partes, ...dir, fim], out = new Uint8Array(tudo.reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of tudo) { out.set(x, o); o += x.length } return out;
}
const col = i => String.fromCharCode(65 + i);
// linha: [células]; número vira número, texto vira texto; 1ª linha é o cabeçalho
const folha = (linhas, larg) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>${larg.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${linhas.map((l, r) => `<row r="${r + 1}">${l.map((v, c) => { const a = `r="${col(c)}${r + 1}" s="${r ? 2 : 1}"`; return typeof v === 'number' ? `<c ${a}><v>${v}</v></c>` : `<c ${a} t="inlineStr"><is><t xml:space="preserve">${X(v ?? '')}</t></is></c>` }).join('')}</row>`).join('')}</sheetData><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/><headerFooter><oddFooter>&amp;LAlphaiate Studio&amp;R&amp;P de &amp;N</oddFooter></headerFooter></worksheet>`;
function excel(d, modo, vazio) {
 const dados = vazio ? (d.setor ? { setor: d.setor, tipo: d.tipo, [d.setor + '.tags']: d[d.setor + '.tags'] } : {}) : d, R = resumo(dados, modo);
 const bruto = id => { if (!tem(dados, id)) return ''; const c = F[id]; return 'nrp'.includes(c.t) && !erro(id, dados[id]) ? num(dados[id]) : mostra(dados, id) };
 const ids = blocos(vazio ? d : dados, modo);
 const res = [['Item', 'Conteúdo'], ['Versão', NOMES[modo]], ['Roteiro', ROTEIRO], ['Data', new Date().toLocaleDateString('pt-BR')], ['Aviso', 'Pré-qualificação: não é diagnóstico, proposta nem garantia de resultado.']];
 if (!vazio) { for (const [k, t] of GRUPOS) R[k].forEach(x => res.push([t, x])); res.push(['Vale seguir?', R.nota.texto]) }
 const campos = [['Bloco', 'ID', 'Campo', 'Valor', 'Unidade', 'Fonte']];
 for (const [t, l] of ids) for (const id of l) campos.push([t, id, F[id].l, bruto(id), F[id].t === 'p' ? '% (0 a 100)' : F[id].t === 'r' ? 'R$' : '', dados[id + '@'] || '']);
 CRIT.forEach((c, i) => campos.push(['Vale seguir?', 'q' + i, c, dados['q' + i] || '', 'Sim / Parcial / Não', '']));
 const ind = [['ID', 'Indicador', 'Valor atual', 'Meta', 'Fonte']];
 for (const id of new Set(ids.flatMap(b => b[1]))) if ('nrp'.includes(F[id].t) || id === 'valor_atual') ind.push([id, id === 'valor_atual' ? mostra(dados, 'indicador') || 'Indicador de sucesso' : F[id].l, bruto(id), id === 'valor_atual' ? dados.meta || '' : dados[id + '>'] || '', dados[id + '@'] || '']);
 const evi = [['ID', 'Campo', 'Conteúdo', 'Classificação']];
 for (const id of new Set(ids.flatMap(b => b[1]))) if (dados[id + '@'] && tem(dados, id)) evi.push([id, F[id].l, mostra(dados, id), dados[id + '@']]);
 const met = [['Método do Arsenal', 'Por causa de', 'Fonte do problema', 'Página'], ...R.metodos.map(m => [m.nome, m.por.join(', '), m.fonte || 'sem fonte', `https://alphaiatestudio.github.io/arsenal-ep/artefatos/${m.id}.html`])];
 const abas = [['Resumo', res, [34, 100]], ['Campos', campos, [26, 26, 56, 50, 18, 14]], ['Indicadores', ind, [28, 48, 16, 16, 16]], ['Evidências', evi, [28, 44, 60, 16]], ['Métodos sugeridos', met, [34, 30, 22, 78]]];
 const P = 'application/vnd.openxmlformats-officedocument.spreadsheetml', cab = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 return zip([
  ['[Content_Types].xml', `${cab}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${P}.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${P}.styles+xml"/>${abas.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${P}.worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels', `${cab}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml', `${cab}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${abas.map(([n], i) => `<sheet name="${n}" sheetId="${i + 1}" r:id="r${i + 1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels', `${cab}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${abas.map((_, i) => `<Relationship Id="r${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rs" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml', `${cab}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0D322D"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ...abas.map(([, l, w], i) => [`xl/worksheets/sheet${i + 1}.xml`, folha(l, w)])]);
}
A.quali = { F, SETORES, MET, SIMPLES, EST, EXEMPLO, CRIT, num, erro, calculo, nota, blocos, resumo, documento, excel, mensagem, ID };
if (typeof document === 'undefined') return;

// ---------- tela
const CSS = `.abas{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}.abas button{flex:1 1 150px;max-width:230px;text-align:left;line-height:1.25}.abas small{color:inherit;opacity:.8;font-size:13px}
.q{margin-top:22px;margin-bottom:40px}.bl{border:1px solid var(--line);border-radius:14px;background:var(--bg);margin:0 0 14px}.bl>summary,.bl>h2{display:flex;align-items:center;gap:12px;padding:14px 16px;margin:0;font:800 20px/1.25 "Red Hat Display",system-ui,sans-serif}.bl>summary{cursor:pointer;list-style:none}.bl>summary::-webkit-details-marker{display:none}
.bl i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:var(--faixa);color:#fff;display:grid;place-items:center;font-size:15px}.bl summary b{margin-left:auto;font-size:13px;font-weight:600;color:var(--soft)}
.cps{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px 18px;padding:0 16px 18px}.cp{display:flex;flex-direction:column;gap:4px}.cp.larga{grid-column:1/-1}.cp label,.cp legend{font-weight:700;font-size:15px;line-height:1.3;padding:0}
.cp input,.cp textarea,.cp select,.fonte{font:inherit;width:100%;min-height:44px;padding:8px 10px;border:1.5px solid var(--campol);border-radius:9px;background:var(--campo);color:var(--ink)}.cp textarea{min-height:76px;resize:vertical}.fonte{min-height:36px;font-size:14px;padding:4px 8px;background:var(--bg);border-color:var(--line)}.par{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.err{color:var(--ruimt);font-size:14px;font-weight:700}.cp fieldset{border:0;margin:0;padding:0}.tags{display:flex;flex-wrap:wrap;gap:8px}.tags button{font-weight:600}
.cx{border:1.5px solid var(--line);border-radius:14px;background:var(--panel);padding:16px;margin:0 0 14px}.cx h3{margin-bottom:8px}.cx ul{margin:0 0 12px;padding-left:20px}.cx h4{margin:10px 0 4px;font-size:15px}.acao{display:flex;flex-wrap:wrap;gap:10px}.acao .forte{background:var(--btn);border-color:var(--btn);color:#fff}
.nota{font-size:20px;font-weight:800;font-family:"Red Hat Display",system-ui,sans-serif}.aviso{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;z-index:70;max-width:92vw}#folha{display:none}
@media print{.topo,.q,.mpe,.aviso{display:none!important}#folha{display:block;color:#000;font-size:11pt}#folha h1{font-size:18pt}#folha h2{font-size:13pt;border-bottom:1.5pt solid #0d322d;margin:14pt 0 6pt;break-after:avoid}#folha p{margin:0 0 5pt;white-space:pre-line;max-width:none;break-inside:avoid}#folha table{width:100%;border-collapse:collapse}#folha td,#folha th{border:.5pt solid #999;padding:3pt 5pt;text-align:left}}`;
const E = X;
A.qualificacao = raiz => {
 const CH = 'arsenal-art:quali', VELHA = 'arsenal-art:' + ID;
 const ler = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
 let meu = ler(CH)?.d || null, temp = null, modoDado;
 if (!meu) { // traz o que a pessoa preencheu na versão anterior da página
  const v = ler(VELHA)?.f, mapa = { '0.0': 'empresa', '0.1': 'decisor', '1.0': 'situacao', '1.1': 'problema', '1.2': 'implicacao', '1.3': 'necessidade', '2.0': 'prazo', '2.1': 'verba', '2.2': 'proximo' };
  if (v) { const d = {}; for (const [k, id] of Object.entries(mapa)) if (v[k]) d[id] = v[k]; if (Object.keys(d).length) meu = d } }
 modoDado = meu ? 'meu' : 'ex';
 const dados = () => modoDado === 'meu' ? (meu ??= {}) : (temp ??= structuredClone(EXEMPLO));
 let aba = (location.hash.slice(1) in NOMES) ? location.hash.slice(1) : 'simplificada';
 const abertos = { estendida: new Set([0]) };
 let tAviso, apagar = 0;
 const aviso = t => { let a = document.querySelector('.aviso'); if (!a) { a = document.createElement('div'); a.className = 'aviso'; a.setAttribute('role', 'status'); document.body.appendChild(a) } a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 5000) };
 const salva = () => { if (modoDado !== 'meu') return; try { localStorage.setItem(CH, JSON.stringify({ d: meu })) } catch (e) { aviso('Este navegador não deixou salvar. Baixe o PDF ou o Excel antes de sair.') } };
 const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
 A.marca?.fundo();
 const larga = id => F[id].t === 'a';
 const campo = (id, comMeta) => { const d = dados(), c = F[id], v = d[id] ?? '', h = 'c-' + id.replace(/\W/g, '_'), er = erro(id, v);
  const ind = /^(com|ali|ser|ind|log)\./.test(id) && !id.includes('.t.') && 'nrp'.includes(c.t);
  let e;
  if (c.t === 'a') e = `<textarea id="${h}" data-f="${E(id)}" rows="2">${E(v)}</textarea>`;
  else if (c.t === 's') { let o = c.o; if (id === 'tipo') o = SETORES[d.setor]?.tipos || []; e = `<select id="${h}" data-f="${E(id)}"><option value="">${c.vazio || 'Não sei'}</option>${o.map(x => { const [k, n] = Array.isArray(x) ? x : [x, x]; return `<option value="${E(k)}"${k === v ? ' selected' : ''}>${E(n)}</option>` }).join('')}</select>` }
  else e = `<input id="${h}" data-f="${E(id)}" type="${c.t === 'd' ? 'date' : 'text'}"${'nrp'.includes(c.t) ? ' inputmode="decimal" autocomplete="off"' : ''} value="${E(v)}">`;
  if (ind && comMeta) e = `<div class="par">${e}<input aria-label="Meta: ${E(c.l)}" data-f="${E(id)}>" inputmode="decimal" placeholder="meta" value="${E(d[id + '>'] ?? '')}"></div>`;
  const fonte = c.ev || ind ? `<select class="fonte" aria-label="Fonte: ${E(c.l)}" data-f="${E(id)}@"><option value="">Fonte: não indicada</option>${FONTES.map(x => `<option value="${x}"${d[id + '@'] === x ? ' selected' : ''}>Fonte: ${x.toLowerCase()}</option>`).join('')}</select>` : '';
  return `<div class="cp${larga(id) ? ' larga' : ''}"><label for="${h}">${E(c.l)}</label>${c.h ? `<small>${E(c.h)}</small>` : ''}${e}<span class="err" data-err="${E(id)}"${er ? '' : ' hidden'}>${E(er)}</span>${fonte}</div>` };
 const conta = ids => `${ids.filter(i => tem(dados(), i)).length} de ${ids.length}`;
 const calcHtml = () => { const c = calculo(dados()); return c.perda != null ? `<b>Perda estimada: ${rs(c.perda)} por mês</b><small>${nf(c.oc)} ocorrências por dia (${E(c.como)}) × ${rs(c.c)} × ${nf(c.dias)} dias. Estimativa, não lucro perdido comprovado. Horas extras ficam fora para não contar duas vezes.</small>` : `<b>Perda por mês: ainda não dá para calcular</b><small>Falta: ${E(c.falta.join('; '))}.</small>` };
 const resumoHtml = () => { const d = dados(), R = resumo(d, aba); return `<h3>Resumo</h3><p class="nota">${E(R.nota.texto)}</p>${GRUPOS.map(([k, t]) => R[k].length ? `<h4>${E(t)}</h4>${k === 'lac' && R[k].length > 6 ? `<p>${E(R[k].slice(0, 6).join(', '))} e mais ${R[k].length - 6}.</p>` : `<ul>${R[k].map(x => `<li>${E(x)}</li>`).join('')}</ul>`}` : '').join('')}${R.metodos.length ? `<h4>Métodos a investigar (candidatos, não prescrição)</h4><ul>${R.metodos.map(m => `<li><a href="${m.id}.html">${E(m.nome)}</a> (${E(m.por.join(', ').toLowerCase())})</li>`).join('')}</ul>` : ''}` };
 const setorHtml = d => {
  const b = blocos(d, 'setorial'), s = SETORES[d.setor];
  const corpo = [b[0][1].map(i => campo(i)).join(''),
   b[1][1].map(i => campo(i)).join(''),
   campo('problema') + campo('freq_pct') + (s && s.pr.length ? `<div class="cp larga"><fieldset><legend>Quais destes problemas aparecem?</legend><div class="tags">${s.pr.map(p => `<button type="button" data-tag="${E(p.nome)}" aria-pressed="${tagsDe(d, d.setor).includes(p.nome)}">${E(p.nome)}</button>`).join('')}</div></fieldset></div>` + tagsDe(d, d.setor).map(t => campo(d.setor + '.t.' + t)).join('') : '') + campo('hipoteses'),
   s ? `<div class="cp larga"><small>Deixe vazio o que não souber. Zero é zero medido.</small></div>` + b[3][1].map(i => campo(i, 1)).join('') : `<div class="cp larga"><small>Escolha o setor na etapa 1 para ver os indicadores.</small></div>`,
   b[4][1].map(i => campo(i)).join('')];
  return b.map(([t], i) => `<section class="bl"><h2><i>${i + 1}</i>${t}</h2><div class="cps">${corpo[i]}</div></section>`).join('') };
 const desenha = (foco) => {
  const d = dados();
  let corpo;
  if (aba === 'simplificada') corpo = SIMPLES.map(([t, c], i) => `<section class="bl"><h2><i>${i + 1}</i>${t}</h2><div class="cps">${c.map(x => campo(x)).join('')}</div></section>`).join('');
  else if (aba === 'estendida') corpo = `<p class="acao" style="margin-bottom:12px"><button data-a="abre">Abrir todas as seções</button><button data-a="fecha">Fechar todas</button></p>` + EST.map(([t, c, extra], i) => `<details class="bl" data-s="${i}"${abertos.estendida.has(i) ? ' open' : ''}><summary><i>${i + 1}</i>${t}<b data-conta="${i}">${conta(c)}</b></summary><div class="cps">${c.map(x => campo(x)).join('')}${extra ? `<div class="cp larga cx" id="calc" style="margin:0">${calcHtml()}</div>` : ''}</div></details>`).join('');
  else corpo = setorHtml(d);
  raiz.innerHTML = `<header class="topo"><div class="lar">${A.marca?.topo || ''}<nav class="mig"><a href="index.html">Todos os artefatos</a></nav><h1>Conversa de qualificação</h1><p>Entenda o cliente, o problema e a oportunidade antes de propor qualquer coisa.</p>
  <div class="abas" role="group" aria-label="Versão">${[['simplificada', '5 a 10 min, 6 blocos'], ['estendida', '20 a 30 min, 8 seções'], ['setorial', 'perguntas do seu ramo']].map(([k, s]) => `<button data-aba="${k}" aria-pressed="${aba === k}">${NOMES[k]}<small>${s}</small></button>`).join('')}</div>
  <div class="acoes"><button data-m="ex" aria-pressed="${modoDado === 'ex'}">Ver exemplo</button><button data-m="meu" aria-pressed="${modoDado === 'meu'}">Meu preenchimento</button><button data-a="mod">Modelo vazio em Excel</button></div>
  <p class="ex">${modoDado === 'ex' ? 'Exemplo fictício: Padaria Aurora. O que você mudar aqui não é salvo. Para preencher o seu, toque em "Meu preenchimento".' : 'O que você escreve fica salvo só neste navegador e passa de uma versão para a outra.'}</p></div></header>
  <main class="lar q">${corpo}
  <section class="cx"><h3>Vale seguir?</h3><div class="cps" style="padding:0">${CRIT.map((_, i) => campo('q' + i)).join('')}</div><p style="margin-top:12px"><small>Sim vale 2, Parcial 1, Não 0. A partir de 8, seguir para a visita; de 5 a 7, esclarecer; abaixo de 5, encerrar. É uma sugestão desta página, não vem da literatura.</small></p></section>
  <section class="cx" id="resumo" aria-live="polite">${resumoHtml()}</section>
  <div class="acao"><button class="forte" data-a="pdf">Baixar PDF</button><button data-a="xls">Baixar Excel</button><button data-a="imp">Imprimir</button><button data-a="msg">Copiar mensagem ao cliente</button>${modoDado === 'meu' ? '<button data-a="apagar">Apagar meu preenchimento</button>' : ''}</div>
  <p style="margin-top:14px"><small>Anote só o necessário do contato. Não escreva dados sensíveis, como saúde ou documentos pessoais. ${ROTEIRO}.</small></p>${A.marca?.pe || ''}</main><div id="folha"></div>`;
  if (foco) raiz.querySelector(foco)?.focus({ preventScroll: true });
 };
 const pinta = () => { const r = raiz.querySelector('#resumo'); if (r) r.innerHTML = resumoHtml(); const c = raiz.querySelector('#calc'); if (c) c.innerHTML = calcHtml(); raiz.querySelectorAll('[data-conta]').forEach(e => e.textContent = conta(EST[e.dataset.conta][1])) };
 const grava = (el) => { const d = dados(), id = el.dataset.f; if (el.value === '') delete d[id]; else d[id] = el.value; salva(); const base = id.replace(/[@>]$/, ''), er = erro(base, d[base]), s = raiz.querySelector(`[data-err="${CSS_esc(base)}"]`); if (s) { s.textContent = er; s.hidden = !er } pinta() };
 const CSS_esc = s => G.CSS?.escape ? G.CSS.escape(s) : s;
 raiz.addEventListener('input', e => { if (e.target.dataset.f) grava(e.target) });
 raiz.addEventListener('change', e => { const id = e.target.dataset.f; if (!id) return; grava(e.target); if (id === 'setor' || id === 'tipo') desenha('#c-' + id) });
 raiz.addEventListener('toggle', e => { const s = e.target.dataset?.s; if (s != null) abertos.estendida[e.target.open ? 'add' : 'delete'](+s) }, true);
 const folhaPrint = () => { const doc = documento(dados(), aba); raiz.querySelector('#folha').innerHTML = `<h1>${E(doc.titulo)}</h1><p>${E(doc.sub)}</p>` + doc.secoes.map(s => `<h2>${E(s.t)}</h2>` + s.linhas.map(l => l.tab ? `<table><tr>${l.tab.c.map(c => `<th>${E(c)}</th>`).join('')}</tr>${l.tab.l.map(r => `<tr>${r.map(c => `<td>${E(c)}</td>`).join('')}</tr>`).join('')}</table>` : `<p><b>${E(l.r)}${l.curto ? ':' : ''}</b>${l.curto ? ' ' : '\n'}${E(l.v)}</p>`).join('')).join('') + '<p>© 2026 Alphaiate Studio · alphaiatestudio.github.io</p>' };
 G.addEventListener('beforeprint', folhaPrint);
 raiz.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const z = b.dataset;
  if (z.aba) { aba = z.aba; history.replaceState(null, '', '#' + aba); desenha(`[data-aba="${aba}"]`) }
  else if (z.m) { modoDado = z.m; temp = null; desenha(`[data-m="${z.m}"]`) }
  else if (z.tag) { const d = dados(), k = d.setor + '.tags', l = d[k] || []; d[k] = l.includes(z.tag) ? l.filter(x => x !== z.tag) : [...l, z.tag]; salva(); desenha(`[data-tag="${z.tag}"]`) }
  else if (z.a === 'abre' || z.a === 'fecha') { abertos.estendida = new Set(z.a === 'abre' ? EST.map((_, i) => i) : []); desenha(`[data-a="${z.a}"]`) }
  else if (z.a === 'pdf') A.baixa(`${ID}-${aba}${modoDado === 'ex' ? '-exemplo' : ''}.pdf`, A.pdf(documento(dados(), aba)));
  else if (z.a === 'xls') A.baixa(`${ID}-${aba}${modoDado === 'ex' ? '-exemplo' : ''}.xlsx`, excel(dados(), aba));
  else if (z.a === 'mod') A.baixa(`${ID}-${aba}-modelo.xlsx`, excel(aba === 'setorial' ? dados() : {}, aba, true));
  else if (z.a === 'imp') { folhaPrint(); G.print() }
  else if (z.a === 'msg') { const t = mensagem(dados()); try { await navigator.clipboard.writeText(t); aviso('Mensagem copiada. Revise antes de enviar.') } catch (x) { aviso('Não deu para copiar aqui.') } }
  else if (z.a === 'apagar') { if (Date.now() - apagar < 6000) { meu = {}; salva(); try { localStorage.removeItem(VELHA) } catch (x) { } apagar = 0; desenha() } else { apagar = Date.now(); b.textContent = 'Toque de novo para apagar' } }
 });
 G.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h in NOMES && h !== aba) { aba = h; desenha() } });
 desenha();
};
})(typeof globalThis !== 'undefined' ? globalThis : window);
