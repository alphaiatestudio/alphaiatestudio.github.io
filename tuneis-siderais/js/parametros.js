// Tabela única de parâmetros. O jogo inteiro lê daqui e a Oficina (modo low code) é desenhada a partir daqui.
// Para criar um parâmetro novo: acrescente uma linha e use P.nome no código.
export const P = {};
export const GRUPOS = [];
const TAB = new Map();
const grupo = (id, nome, diz, itens) => { GRUPOS.push({ id, nome, diz, itens }); for (const d of itens) { if (TAB.has(d.id)) throw new Error('repetido: ' + d.id); TAB.set(d.id, d); P[d.id] = d.pad; } };
const n = (id, nome, pad, min, max, passo, diz = '') => ({ id, nome, tipo: 'numero', pad, min, max, passo, diz });
const c = (id, nome, pad, diz = '') => ({ id, nome, tipo: 'cor', pad, diz });
const b = (id, nome, pad, diz = '') => ({ id, nome, tipo: 'chave', pad, diz });
const o = (id, nome, pad, ops, diz = '') => ({ id, nome, tipo: 'opcao', pad, ops, diz });
const t = (id, nome, pad, max = 60, diz = '') => ({ id, nome, tipo: 'texto', pad, max, diz });

export const TIPOS_LASER = [['rajada', 'Rajada única e rápida'], ['duplo', 'Tiro duplo'], ['feixe', 'Feixe contínuo'], ['teleguiado', 'Teleguiado'], ['leque', 'Leque de três']];

grupo('voo', 'Voo', 'Como a nave anda e responde.', [
  n('velBase', 'Velocidade de cruzeiro', 20, 8, 45, 0.5, 'Vale para todas as naves, na marcha de cruzeiro.'),
  n('motorMin', 'Velocidade com nota 1', 0.88, 0.4, 1, 0.01), n('motorMax', 'Velocidade com nota 5', 1.14, 1, 2, 0.01),
  n('acel', 'Aceleração', 2.2, 0.4, 8, 0.1, 'Quão rápido chega à velocidade da marcha.'),
  n('giroMin', 'Manobra com nota 1', 1.25, 0.5, 3, 0.05), n('giroMax', 'Manobra com nota 5', 2.5, 1, 5, 0.05),
  n('respMin', 'Firmeza com nota 1', 3.2, 1, 10, 0.1, 'Baixo: escorrega. Alto: obedece na hora.'), n('respMax', 'Firmeza com nota 5', 8, 2, 20, 0.1),
  n('ajudaMax', 'Ajuda para achar o caminho', 0.42, 0, 1, 0.02, 'Com a nota Facilidade em 5.'), n('ajudaCalmo', 'Ajuda extra no nunca morre', 0.5, 0, 1, 0.02),
  n('altura', 'Quanto a nave encosta na borda', 0.76, 0.6, 0.86, 0.01), n('raioNave', 'Tamanho da nave para bater', 0.42, 0.1, 1, 0.02),
  n('mare', 'Força da maré', 0.34, 0, 1, 0.02), n('freioBatida', 'Velocidade logo após bater', 0.55, 0.2, 1, 0.05), n('invul', 'Segundos protegida após bater', 1.6, 0.4, 5, 0.1), n('refazCalmo', 'Segundos para refazer o escudo no nunca morre', 8, 1, 60, 1),
]);
grupo('marcha', 'Marcha', 'Marcha alta vale mais pontos e dá menos tempo para reagir.', [
  n('marchas', 'Quantas marchas', 5, 2, 6, 1), n('marchaIni', 'Marcha de cruzeiro (ao começar)', 3, 1, 6, 1),
  n('m1', 'Velocidade da 1ª', 0.7, 0.3, 3, 0.05, '1 é a velocidade de cruzeiro.'), n('m2', 'Velocidade da 2ª', 0.85, 0.3, 3, 0.05), n('m3', 'Velocidade da 3ª', 1, 0.3, 3, 0.05), n('m4', 'Velocidade da 4ª', 1.25, 0.3, 3, 0.05), n('m5', 'Velocidade da 5ª', 1.55, 0.3, 3, 0.05), n('m6', 'Velocidade da 6ª', 1.9, 0.3, 3, 0.05),
  n('trocaTempo', 'Espera entre trocas', 0.18, 0, 1, 0.02, 'Em segundos.'), n('marchaGiro', 'Manobra acompanha a marcha', 0.5, 0, 1, 0.05, '0: não muda. 1: vira na mesma proporção.'),
  n('marchaPontos', 'Prêmio da marcha nos pontos', 0.8, 0, 3, 0.1), b('marchaCai', 'Bater derruba uma marcha', false),
]);
grupo('laser', 'Laser', 'Cada nave usa um tipo. A escolha de cada nave fica no grupo Naves.', [
  n('mira', 'Mira assistida', 0.16, 0, 0.8, 0.02, 'Quanto o tiro perdoa a pontaria.'), n('alcance', 'Alcance', 95, 30, 135, 5),
  n('esfria', 'Resfriamento por segundo', 0.34, 0.05, 2, 0.01), n('travaQuente', 'Destrava abaixo deste calor', 0.35, 0, 0.9, 0.05, 'Depois de superaquecer.'), b('semCalor', 'Laser sem limite de calor', false),
  n('rajCad', 'Rajada: tiros por segundo', 9, 1, 25, 0.5), n('rajDano', 'Rajada: dano', 1, 0.2, 10, 0.1), n('rajVel', 'Rajada: velocidade', 130, 30, 300, 5), n('rajCalor', 'Rajada: calor por tiro', 0.05, 0, 0.5, 0.005),
  n('dupCad', 'Duplo: tiros por segundo', 5, 1, 25, 0.5), n('dupDano', 'Duplo: dano de cada', 0.9, 0.2, 10, 0.1), n('dupVel', 'Duplo: velocidade', 105, 30, 300, 5), n('dupCalor', 'Duplo: calor por tiro', 0.075, 0, 0.5, 0.005),
  n('feiDano', 'Feixe: dano por segundo', 7, 0.5, 40, 0.5), n('feiCalor', 'Feixe: calor por segundo', 0.42, 0, 2, 0.02), n('feiLarg', 'Feixe: largura', 1, 0.3, 4, 0.1),
  n('telCad', 'Teleguiado: tiros por segundo', 2.6, 0.5, 15, 0.1), n('telDano', 'Teleguiado: dano', 1.6, 0.2, 10, 0.1), n('telVel', 'Teleguiado: velocidade', 62, 20, 200, 2), n('telCurva', 'Teleguiado: curva', 2.6, 0.2, 10, 0.1), n('telCalor', 'Teleguiado: calor por tiro', 0.12, 0, 0.5, 0.005),
  n('leqCad', 'Leque: disparos por segundo', 3.4, 0.5, 15, 0.1), n('leqDano', 'Leque: dano de cada', 0.9, 0.2, 10, 0.1), n('leqVel', 'Leque: velocidade', 95, 20, 300, 5), n('leqAbre', 'Leque: abertura', 0.34, 0.05, 1.2, 0.01), n('leqCalor', 'Leque: calor por disparo', 0.1, 0, 0.5, 0.005),
]);
grupo('alvos', 'Alvos', 'O que o laser destrói e quanto vale.', [
  n('densAlvos', 'Quantidade de alvos', 0.6, 0, 1, 0.05, 'Chance de haver um alvo entre dois obstáculos.'),
  n('fqAsteroide', 'Asteroide: frequência', 4, 0, 10, 1), n('fqDrone', 'Drone: frequência', 3, 0, 10, 1), n('fqMina', 'Mina: frequência', 2, 0, 10, 1), n('fqCapsula', 'Cápsula: frequência', 2, 0, 10, 1), n('fqSentinela', 'Sentinela: frequência', 1, 0, 10, 1),
  n('hpAsteroide', 'Asteroide: resistência', 2, 0.5, 30, 0.5), n('hpDrone', 'Drone: resistência', 1, 0.5, 30, 0.5), n('hpMina', 'Mina: resistência', 1, 0.5, 30, 0.5), n('hpCapsula', 'Cápsula: resistência', 1, 0.5, 30, 0.5), n('hpSentinela', 'Sentinela: resistência', 6, 0.5, 60, 0.5),
  n('ptAsteroide', 'Asteroide: pontos', 50, 0, 1000, 10), n('ptDrone', 'Drone: pontos', 80, 0, 1000, 10), n('ptMina', 'Mina: pontos', 60, 0, 1000, 10), n('ptCapsula', 'Cápsula: pontos', 30, 0, 1000, 10), n('ptSentinela', 'Sentinela: pontos', 300, 0, 3000, 10),
  n('tamAlvos', 'Tamanho dos alvos', 1, 0.4, 2, 0.05), n('raioMina', 'Alcance da explosão da mina', 16, 0, 60, 1), b('capsulaVida', 'Cápsula conserta a vida quando o escudo está cheio', true),
  n('hpCristais', 'Cristais: resistência', 5, 0.5, 60, 0.5, 'Destruir abre passagem.'), n('hpCoral', 'Coral: resistência', 4, 0.5, 60, 0.5), n('hpRaizes', 'Raiz: resistência de cada uma', 2.5, 0.5, 60, 0.5), n('ptObst', 'Obstáculo destruído: pontos', 100, 0, 1000, 10), b('portaoQuebra', 'Portão também quebra', false),
]);
grupo('obst', 'Obstáculos', 'O percurso é sempre possível: o jogo garante um caminho livre.', [
  n('passoFacil', 'Segundos entre obstáculos, fácil', 4.1, 1.5, 9, 0.1), n('passoDificil', 'Segundos entre obstáculos, difícil', 2.15, 1, 6, 0.05), n('passoCalmo', 'Mais espaço no nunca morre', 1.4, 1, 3, 0.05),
  n('vaoFacil', 'Largura do caminho, fácil', 1.15, 0.7, 1.4, 0.05), n('vaoDificil', 'Largura do caminho, difícil', 0.6, 0.5, 1.2, 0.05), n('vaoCalmo', 'Caminho mais largo no nunca morre', 1.25, 1, 1.6, 0.05),
  n('balanco', 'Balanço dos obstáculos', 0.3, 0, 0.6, 0.02), n('perigoGeral', 'Perigo geral', 1, 0, 2, 0.05, 'Multiplica o perigo de todas as rotas.'),
  n('pesoCristais', 'Cristais: frequência', 1, 0, 5, 0.5), n('pesoPortao', 'Portão: frequência', 1, 0, 5, 0.5), n('pesoCoral', 'Coral: frequência', 1, 0, 5, 0.5), n('pesoRaizes', 'Raízes: frequência', 1, 0, 5, 0.5),
  n('livreIni', 'Segundos livres no começo do trecho', 4, 1, 15, 0.5), n('livreFim', 'Segundos livres no fim do trecho', 3, 0, 15, 0.5),
]);
grupo('bateria', 'Bateria', 'Motor, laser e escudo bebem da mesma bateria.', [
  n('batCap', 'Tamanho da bateria', 100, 20, 400, 5), n('batNave', 'Diferença por nota de velocidade', 8, 0, 20, 1, 'Nave lenta carrega bateria maior.'), n('batGasto', 'Consumo geral', 1, 0, 3, 0.05, 'Multiplica todos os gastos. 0: bateria infinita.'), n('batCalmo', 'Consumo no nunca morre', 0.5, 0, 1, 0.05),
  n('batMotor', 'Motor: gasto na marcha alta', 3.4, 0, 12, 0.1), n('batNeutro', 'Motor: velocidade em que não gasta', 0.85, 0.3, 1.5, 0.05, 'Acima disso gasta; abaixo, recarrega.'), n('batRecarga', 'Motor: recarga na marcha lenta', 6, 0, 30, 0.5),
  n('batLaser', 'Laser: gasto', 9, 0, 40, 0.5), n('escCusto', 'Escudo: energia para refazer um', 12, 0, 60, 1), n('escTempo', 'Escudo: segundos para refazer um', 14, 1, 90, 1), n('escEspera', 'Escudo: segundos sem bater para começar', 3, 0, 20, 0.5),
  n('apagaoVolta', 'Bateria vazia: religa com', 0.25, 0.05, 0.9, 0.05), n('apagaoPontos', 'Bateria vazia: valor dos pontos', 0.25, 0, 1, 0.05),
  n('postoCarga', 'Posto de reparo: recarga', 40, 0, 200, 5), n('ptBateria', 'Pontos por 1% que sobrar na chegada', 10, 0, 100, 1),
]);
const modo = (id, nome, v, cor) => [...[['Motor', 'gasto do motor'], ['Laser', 'gasto do laser'], ['Dano', 'força do laser'], ['Escudo', 'rapidez do escudo'], ['Pontos', 'pontos']].map(([k, r], i) => n(id + k, `${nome}: ${r}`, v[i], 0, 4, 0.05)), c('cor' + id[0].toUpperCase() + id.slice(1), nome + ': cor', cor)];
grupo('modos', 'Modos de voo e Lume', 'Cada modo é bom numa coisa e fraco em outra. A Lume sugere quando trocar.', [
  ...modo('brisa', 'Brisa', [0.55, 0.7, 0.8, 0.6, 1], '#5cf2b0'), ...modo('abrigo', 'Abrigo', [1, 1, 0.8, 2.6, 0.9], '#3fd8ff'), ...modo('lanca', 'Lança', [1.5, 1, 1.7, 0.25, 1.4], '#ff6a3d'),
  n('lumeBaixa', 'Lume: avisa bateria baixa em', 0.28, 0.05, 0.8, 0.01), n('lumeCheia', 'Lume: avisa bateria cheia em', 0.75, 0.3, 1, 0.01), n('lumeTempo', 'Lume: segundos de cada dica', 6, 2, 20, 0.5), n('lumeVolta', 'Lume: segundos para repetir a dica', 18, 2, 90, 1),
]);
grupo('itens', 'Itens', 'Íon recarrega, escama refaz o escudo, prisma fica guardado, nova libera energia.', [
  n('itemRaio', 'Alcance para pegar', 1.5, 0.4, 5, 0.05), n('itemTam', 'Tamanho na tela', 1, 0.4, 2.5, 0.05), n('itemDesvio', 'Distância do caminho', 0.6, 0, 1.5, 0.05, 'Quanto a pessoa precisa desviar.'), n('ptItem', 'Pontos por item', 20, 0, 500, 5),
  n('ionCada', 'Íon: segundos entre um e outro', 15, 0, 90, 1), n('ionCarga', 'Íon: quanto recarrega', 7, 0, 100, 1), n('ionFila', 'Íon: quantos em fila', 3, 1, 8, 1), n('ionDesvio', 'Íon: distância do caminho', 0.45, 0, 1.5, 0.05),
  n('fqEscama', 'Escama: frequência', 2, 0, 10, 1), n('fqPrisma', 'Prisma: frequência', 2, 0, 10, 1), n('fqNova', 'Nova: frequência', 1, 0, 10, 1), n('fqNada', 'Sem item: frequência', 10, 0, 40, 1), n('novaTempo', 'Nova: segundos de energia livre', 7, 1, 30, 0.5),
  c('corIon', 'Íon', '#8dff2e'), c('corEscama', 'Escama', '#38c6ff'), c('corPrisma', 'Prisma', '#ff5fd2'), c('corNova', 'Nova', '#fff1b8'),
]);
grupo('gotas', 'Centelhas e pontos', 'As centelhas mostram o caminho e valem pontos.', [
  n('gotaChance', 'Quantidade de centelhas', 0.62, 0, 1, 0.02), n('gotaPasso', 'Distância entre centelhas', 6.5, 3, 25, 0.5), n('gotaRaio', 'Alcance para pegar', 1.35, 0.4, 5, 0.05), n('gotaRaioCalmo', 'Alcance no nunca morre', 1.9, 0.4, 5, 0.05),
  n('ptGota', 'Pontos por centelha', 5, 0, 200, 1), n('ptRaspou', 'Raspão: pontos', 40, 0, 1000, 5), n('rasFolga', 'Raspão: quão perto', 0.5, 0.1, 2, 0.05, 'Distância da parede que ainda conta.'), n('rasMax', 'Raspão: multiplicador máximo', 5, 1, 20, 1), n('rasTempo', 'Raspão: segundos para manter a sequência', 9, 1, 40, 0.5), n('rasEnergia', 'Raspão: energia que devolve', 3, 0, 40, 0.5), n('ptPassou', 'Pontos por obstáculo vencido', 10, 0, 500, 5), n('ptTrecho', 'Pontos por trecho completo', 250, 0, 5000, 10),
]);
const nota = (id, nome, v, laser, cor, nomeV, lema) => [t(id + '_nome', nome + ': nome', nomeV, 14), t(id + '_lema', nome + ': frase', lema, 70), ...[['escudo', 'escudo'], ['vida', 'vida'], ['giro', 'rapidez'], ['facil', 'facilidade'], ['motor', 'velocidade']].map(([k, r], i) => n(id + '_' + k, `${nome}: ${r}`, v[i], 1, 5, 1)), o(id + '_laser', nome + ': laser', laser, TIPOS_LASER), c(id + '_cor', nome + ': cor', cor), c(id + '_tiro', nome + ': cor do laser', { prumo: '#ff4fd8', casulo: '#2ef2ff', vigia: '#c6ff3c', brasa: '#ffd23c' }[id])];
grupo('naves', 'Naves', 'Notas de 1 a 5. Aqui o limite de 15 pontos não vale.', [
  ...nota('prumo', 'Prumo', [3, 3, 3, 3, 3], 'duplo', '#3cf0b0', 'Prumo', 'Equilibrada. Boa para começar.'), ...nota('casulo', 'Casulo', [5, 4, 2, 2, 2], 'feixe', '#22d3ee', 'Casulo 99', 'Aguenta muita batida, mas é pesada.'),
  ...nota('vigia', 'Vigia', [2, 3, 3, 5, 2], 'teleguiado', '#c6ff3c', 'Vigia 7', 'A mais fácil de guiar.'), ...nota('brasa', 'Brasa', [1, 2, 5, 2, 5], 'rajada', '#ff5a3d', 'Brasa', 'Rápida e arisca. Pouca proteção.'),
  c('custom_cor', 'Minha nave: cor', '#b58cff'), c('custom_tiro', 'Minha nave: cor do laser', '#ff7a3d'), n('pontosNave', 'Pontos para montar a sua nave', 15, 5, 25, 1),
]);
grupo('rotas', 'Rotas e trechos', 'Duração, velocidade e textos de cada trecho.', [
  n('durCurta', 'Rota curta: minutos', 6, 1, 20, 0.5), n('durMedia', 'Rota equilibrada: minutos', 9, 1, 25, 0.5), n('durLonga', 'Rota longa: minutos', 12.5, 1, 30, 0.5), n('durTeste', 'Viagem de teste: segundos por trecho', 28, 12, 90, 1),
  ...[['calmo', 'Calmo', 1, 'Trecho calmo', 'Túnel largo. Bom para respirar.'], ['nebulosa', 'Nebulosa', 0.94, 'Nebulosa', 'Névoa: você enxerga menos longe.'], ['detritos', 'Detritos', 1, 'Campo de detritos', 'Muitos obstáculos seguidos.'], ['mare', 'Maré', 1.04, 'Maré do buraco negro', 'O túnel puxa a nave para o lado.'], ['atalho', 'Atalho', 1.3, 'Atalho de minhoca', 'Curto e muito veloz.']]
    .flatMap(([k, r, v, nm, av]) => [n('vel_' + k, r + ': velocidade', v, 0.5, 2.5, 0.02), t('nome_' + k, r + ': nome', nm, 28), t('aviso_' + k, r + ': aviso', av, 60)]),
]);
const PAL = { calmo: ['#2ff5a8', '#35c9ff', '#ffe04a', '#ff72c6'], nebulosa: ['#4f8dff', '#b45cff', '#ff6ee0', '#46f0ff'], detritos: ['#ff8a2b', '#ff3f7f', '#ffe63d', '#27c4ff'], mare: ['#ff2f63', '#ff9a1f', '#a62bff', '#ffd84a'], atalho: ['#a95bff', '#1ff0ff', '#ff48d0', '#8dff4f'] };
const FUNDO = { calmo: ['#0a8f86', '#1d52d8', '#5a2fc4'], nebulosa: ['#2b3be0', '#8a24cf', '#0d7fc4'], detritos: ['#c22a78', '#4a2fd0', '#d0482a'], mare: ['#c4123f', '#6a17c9', '#c93a86'], atalho: ['#5a1fe0', '#0a86d6', '#c21fae'] };
grupo('cores', 'Cores', 'Cada trecho tem quatro cores de luz (a primeira domina) e três de parede.', [
  n('matiz', 'Girar todas as cores', 0, -180, 180, 5, 'Em graus. Muda a paleta inteira de uma vez.'), n('satura', 'Intensidade das cores', 1, 0, 1.6, 0.05), n('parede', 'Cor nas paredes', 1, 0, 2.5, 0.05), n('filetes', 'Brilho das linhas', 1, 0, 2.5, 0.05), n('aneis', 'Brilho dos anéis', 1, 0, 2.5, 0.05), n('correCor', 'Cores correndo pelo túnel', 0.35, 0, 2, 0.05),
  ...[['calmo', 'Calmo'], ['nebulosa', 'Nebulosa'], ['detritos', 'Detritos'], ['mare', 'Maré'], ['atalho', 'Atalho']].flatMap(([k, r]) => [...PAL[k].map((h, i) => c(`cor_${k}_${i + 1}`, `${r}: cor ${i + 1}`, h)), ...FUNDO[k].map((h, i) => c(`fundo_${k}_${i + 1}`, `${r}: parede ${i + 1}`, h))]),
  ...['#ff3f9a', '#8a4bff', '#2f8bff', '#ff6a2b', '#ff3344', '#15c8d8'].map((h, i) => c('obst_' + (i + 1), 'Obstáculo: cor ' + (i + 1), h)),
  c('corGota', 'Centelhas', '#ffb01f'), c('corGuia', 'Caminho livre', '#2ee68f'), c('corEscudo', 'Escudo', '#3fb8ff'), c('corChama', 'Fogo do motor', '#ff8a1f'),
  c('corAsteroide', 'Asteroide', '#ffa95a'), c('corDrone', 'Drone', '#ff3fae'), c('corMina', 'Mina', '#ff3030'), c('corCapsula', 'Cápsula', '#5dffb5'), c('corSentinela', 'Sentinela', '#9a6bff'),
]);
grupo('efeitos', 'Efeitos', 'Partículas, tremor e câmera lenta.', [
  n('ptcQuebra', 'Partículas quando o escudo quebra', 1400, 0, 3000, 50), n('ptcBatida', 'Partículas em cada batida', 220, 0, 1500, 10), n('ptcDestroi', 'Partículas ao destruir um alvo', 150, 0, 1000, 10),
  n('ptcTam', 'Tamanho das partículas', 1, 0.3, 3, 0.05), n('ptcVel', 'Velocidade das partículas', 1, 0.2, 3, 0.05), n('ptcVida', 'Duração das partículas', 1, 0.3, 3, 0.05), n('ptcCaco', 'Cacos e faíscas', 0.6, 0, 1, 0.05, '0: só faíscas. 1: só cacos.'), b('ptcArco', 'Cacos do escudo coloridos', true),
  n('lenta', 'Câmera lenta na quebra', 0.6, 0, 2, 0.05, 'Em segundos.'), n('lentaForca', 'Quão lenta', 0.3, 0.1, 1, 0.05), n('tremor', 'Tremor da tela', 1, 0, 3, 0.1), n('riscos', 'Riscos de velocidade', 140, 0, 400, 10), n('balancoNave', 'Balanço suave da nave', 1, 0, 4, 0.1), n('chama', 'Tamanho do fogo do motor', 1, 0, 3, 0.1),
]);
grupo('camera', 'Câmera', 'O que você enxerga do túnel.', [
  n('camDist', 'Distância atrás da nave', 5.4, 3, 11, 0.1), n('camAltura', 'Aproximação da parede', 0.36, 0, 0.6, 0.02), n('camSuave', 'Rapidez ao girar junto', 7, 1, 25, 0.5), n('camIncl', 'Olhar para baixo', -0.1, -0.5, 0.4, 0.01),
  n('fovDeitado', 'Abertura, celular deitado', 62, 40, 110, 1), n('fovEmPe', 'Abertura, celular em pé', 84, 50, 120, 1), n('fovVel', 'Abertura cresce com a velocidade', 0.9, 0, 3, 0.1),
  n('curvas', 'Curvas do túnel', 1, 0, 3, 0.05), n('nevoa', 'Névoa', 1, 0.3, 3, 0.05), n('nevoaNeb', 'Névoa na nebulosa', 1, 0.3, 3, 0.05), n('escalaNave', 'Tamanho da nave na tela', 1, 0.5, 2, 0.05),
]);
grupo('cabine', 'Cabine', 'A visão de dentro da nave. Ligue em Ajustes, Câmera, ou com a tecla C.', [
  n('cabBrilho', 'Brilho da projeção no vidro', 1, 0, 2, 0.05), c('corCabine', 'Cor da projeção', '#6fe9ff'), b('cabMoldura', 'Mostrar a moldura da nave', true), b('cabPainel', 'Mostrar o painel com radar', true), b('cabMira', 'Marcar os alvos do laser', true),
]);
grupo('toque', 'Inclinação e botões', 'Como o celular e os dedos comandam.', [
  n('grauLeve', 'Graus para virar tudo: pouco', 13, 5, 45, 1), n('grauNormal', 'Graus para virar tudo: médio', 21, 5, 60, 1), n('grauAmpla', 'Graus para virar tudo: muito', 32, 5, 75, 1), n('zonaMorta', 'Folga no centro', 1.5, 0, 10, 0.5, 'Em graus. Ajuda mãos que tremem.'),
  n('suaveSensor', 'Rapidez do sensor', 13, 2, 40, 1), n('suaveTecla', 'Rapidez do teclado', 7, 2, 40, 1), n('botaoTam', 'Tamanho dos botões', 1, 0.7, 1.8, 0.05), n('botaoOpaco', 'Opacidade dos botões', 0.6, 0.15, 1, 0.05), b('laserAuto', 'Laser atira sozinho', false, 'Atira quando há um alvo na frente. Ajuda quem não alcança o botão.'), b('ladosTrocados', 'Laser à esquerda, marcha à direita', false),
]);
grupo('tela', 'Janelas e avisos', 'Transparência e tempo dos textos.', [
  n('tutOpaco', 'Opacidade da janela do tutorial', 0.28, 0, 1, 0.02), n('avisoOpaco', 'Opacidade dos avisos', 0.5, 0, 1, 0.02), n('avisoTempo', 'Duração dos avisos', 1, 0.3, 3, 0.1), n('contagem', 'Contagem antes de voar', 3, 1, 9, 1), b('verPontos', 'Mostrar pontos', true), b('verNivel', 'Mostrar nível de inclinação', true),
]);
grupo('som', 'Som', 'Volumes e ritmo da trilha.', [
  n('volGeral', 'Volume geral', 0.8, 0, 1, 0.05), n('volMusica', 'Música', 1, 0, 2, 0.05), n('volMotor', 'Motor', 1, 0, 3, 0.05), n('volEfeitos', 'Efeitos', 1, 0, 2, 0.05), n('volLaser', 'Laser', 1, 0, 3, 0.05), n('ritmo', 'Ritmo da música', 1, 0.5, 2, 0.05), b('vibra', 'Vibrar nas batidas', true),
]);

export const def = id => TAB.get(id);
export const TOTAL = TAB.size;
// Só aceita o que a tabela permite: número dentro da faixa, cor válida, texto curto.
export function limpar(id, v) {
  const d = TAB.get(id); if (!d) return undefined;
  if (d.tipo === 'numero') { v = Number(v); return Number.isFinite(v) ? Math.max(d.min, Math.min(d.max, d.passo >= 1 && Number.isInteger(d.passo) ? Math.round(v) : v)) : d.pad; }
  if (d.tipo === 'cor') return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d.pad;
  if (d.tipo === 'chave') return typeof v === 'boolean' ? v : d.pad;
  if (d.tipo === 'opcao') return d.ops.some(x => x[0] === v) ? v : d.pad;
  return typeof v === 'string' && v.trim() ? v.slice(0, d.max) : d.pad;
}
export function definir(id, v) { const x = limpar(id, v); if (x !== undefined) P[id] = x; return x; }
export function mudancas() { const m = {}; for (const [id, d] of TAB) if (P[id] !== d.pad) m[id] = P[id]; return m; }
export function padrao(ids = [...TAB.keys()]) { for (const id of ids) P[id] = TAB.get(id).pad; }
export function carregar(m) { padrao(); let k = 0; for (const id in m) if (Object.prototype.hasOwnProperty.call(m, id) && definir(id, m[id]) !== undefined) k++; return k; }

export const PRONTAS = [
  ['Padrão', {}],
  ['Criança pequena', { velBase: 14, passoFacil: 6, passoDificil: 4, vaoFacil: 1.4, vaoDificil: 1.1, perigoGeral: 0.4, laserAuto: true, semCalor: true, batGasto: 0.3, mira: 0.4, tamAlvos: 1.5, gotaRaio: 2.4, botaoTam: 1.4, ajudaMax: 0.7, balanco: 0, invul: 3 }],
  ['Mãos sensíveis', { grauLeve: 8, grauNormal: 12, zonaMorta: 3.5, suaveSensor: 8, laserAuto: true, botaoTam: 1.5, botaoOpaco: 0.85, velBase: 16, tremor: 0, lenta: 0, ajudaMax: 0.6 }],
  ['Arcade', { velBase: 26, m4: 1.4, m5: 1.8, marchas: 6, m6: 2.2, densAlvos: 1, rajCad: 16, dupCad: 9, leqCad: 6, esfria: 0.7, ptcQuebra: 2600, ptcDestroi: 320, riscos: 300, perigoGeral: 1.3 }],
  ['Passeio colorido', { velBase: 15, perigoGeral: 0.2, densAlvos: 0.2, passoFacil: 7, correCor: 1.4, parede: 1.8, filetes: 1.5, aneis: 1.5, gotaChance: 1, curvas: 1.6, riscos: 40 }],
];
