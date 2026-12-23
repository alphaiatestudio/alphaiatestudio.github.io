// Bateria, modos de voo, itens do caminho e a copiloto Lume. Simulação pura: roda no celular e no Node (testes).
// A regra em uma frase: motor, laser e escudo bebem da mesma bateria; o modo de voo diz quem bebe mais.
import { P } from './parametros.js';
import { TUNEL } from './dados.js';
import { guia, marchaVel, vale } from './travessia.js';

export const MODOS = {
  brisa: { nome: 'Brisa', diz: 'Gasta menos bateria', tecla: '1', cor: 'corBrisa' },
  abrigo: { nome: 'Abrigo', diz: 'O escudo volta mais rápido', tecla: '2', cor: 'corAbrigo' },
  lanca: { nome: 'Lança', diz: 'Laser forte e mais pontos', tecla: '3', cor: 'corLanca' },
};
// Itens fora da trilha de centelhas: pegar cada um é uma escolha.
export const ITENS = {
  ion: { nome: 'Íon', cor: 'corIon', diz: 'bateria' }, escama: { nome: 'Escama', cor: 'corEscama', diz: 'escudo' },
  prisma: { nome: 'Prisma', cor: 'corPrisma', diz: 'pinturas' }, nova: { nome: 'Nova', cor: 'corNova', diz: 'energia livre' },
};
const M = (S, k) => P[S.voo + k];
export const danoModo = S => M(S, 'Dano');
export const pontosModo = S => M(S, 'Pontos') * (S.apagao ? P.apagaoPontos : 1); // na reserva tudo vale menos: esvaziar a bateria nunca compensa
export const cheia = S => S.energia / S.bat;

export function iniciarEnergia(S, notas) {
  S.bat = Math.max(20, P.batCap + (3 - notas.motor) * P.batNave); // nave lenta carrega bateria maior
  Object.assign(S, { energia: S.bat, voo: 'brisa', apagao: false, nova: 0, gasto: 0, refazE: 0, sossego: 9, combo: 0, comboT: 0, melhorCombo: 0, itens: [], ii: 0, pegos: { ion: 0, escama: 0, prisma: 0, nova: 0 }, livre: false, tempoModo: { brisa: 0, abrigo: 0, lanca: 0 }, lume: { t: 0, dica: null, espera: {} } });
}
export function gastar(S, q) {
  if (S.livre || S.nova > 0 || q <= 0) return;
  q *= P.batGasto * (S.calmo ? P.batCalmo : 1); S.gasto += q; S.energia = Math.max(0, S.energia - q);
  if (!S.energia && !S.apagao) { S.apagao = true; S.marcha = Math.min(S.marcha, 2); S.ev.push({ e: 'apagao' }); }
}
export function carregarBat(S, q) { S.energia = Math.min(S.bat, S.energia + q); if (S.apagao && S.energia >= S.bat * P.apagaoVolta) { S.apagao = false; S.ev.push({ e: 'religou' }); } }
export function mudarModo(S, m) { if (!MODOS[m] || S.voo === m || S.fim) return false; S.voo = m; S.ev.push({ e: 'modo', m }); return true; }
export const gastoLaser = (S, calor) => gastar(S, calor * P.batLaser * M(S, 'Laser'));
// Quanto o motor bebe por segundo nesta marcha. Negativo: a marcha lenta recarrega.
export const gastoMotor = S => { const k = marchaVel(S) - P.batNeutro; return k > 0 ? P.batMotor * k * M(S, 'Motor') : P.batRecarga * k; };

export function passoEnergia(S, dt) {
  S.tempoModo[S.voo] += dt; S.sossego += dt;
  if (S.nova > 0 && (S.nova -= dt) <= 0) { S.nova = 0; S.ev.push({ e: 'novaFim' }); }
  const g = gastoMotor(S); if (g > 0) gastar(S, g * dt); else carregarBat(S, -g * dt);
  // O escudo se refaz com energia, depois de uns segundos sem batida.
  const v = M(S, 'Escudo');
  if (S.escudo < S.f.escudo && !S.apagao && S.sossego > P.escEspera && v > 0) {
    const k = dt * v / P.escTempo; gastar(S, k * P.escCusto); S.refazE += k; if (S.refazE >= 1) { S.refazE = 0; S.escudo++; S.ev.push({ e: 'escudo' }); }
  } else if (S.escudo >= S.f.escudo) S.refazE = 0;
  if (S.comboT > 0 && (S.comboT -= dt) <= 0) { S.combo = 0; S.comboT = 0; }
}
// Passar raspando: vale pontos, devolve energia e soma um multiplicador enquanto a sequência durar.
export function raspar(S, fio, th, d) {
  S.raspadas++; S.combo = Math.min(P.rasMax, S.combo + 1); S.comboT = P.rasTempo; S.melhorCombo = Math.max(S.melhorCombo, S.combo);
  const p = vale(S, P.ptRaspou * S.combo * (fio ? 2 : 1)); S.pontos += p; carregarBat(S, P.rasEnergia * (fio ? 1.5 : 1)); S.ev.push({ e: 'raspou', fio, combo: S.combo, pontos: p, th, d });
}

// Espalha os itens. Íon aparece em intervalo certo, para a viagem sempre ser possível; os outros, por sorteio.
export function espalhar(S, rnd) {
  let ultimo = 0; const pesos = [['escama', P.fqEscama], ['prisma', P.fqPrisma], ['nova', P.fqNova], [null, P.fqNada]], soma = pesos.reduce((a, x) => a + x[1], 0);
  for (let i = 1; i < S.obs.length; i++) {
    const a = S.obs[i - 1], b = S.obs[i], v = S.trechos.find(T => b.d < T.d1).v, sorte = rnd(), lado = rnd() < 0.5 ? -1 : 1, k = 0.3 + rnd() * 0.25;
    let tipo = null;
    if (P.ionCada > 0 && b.d - ultimo > P.ionCada * v) { tipo = 'ion'; ultimo = b.d; } else if (soma) { let r = sorte * soma; for (const [t, q] of pesos) if ((r -= q) < 0) { tipo = t; break; } }
    if (!tipo) continue;
    // Prisma mora ao lado da parede: pegar é quase raspar. Os outros pedem um desvio no espaço aberto.
    const d = tipo === 'prisma' ? b.d + 1 : a.d + (b.d - a.d) * k, th = tipo === 'prisma' ? b.c + lado * b.livre * 0.5 : guia(S, d) + lado * (tipo === 'ion' ? P.ionDesvio : P.itemDesvio);
    const n = tipo === 'ion' ? P.ionFila : 1; for (let q = 0; q < n; q++) S.itens.push({ tipo, d: d + q * 3.2, th, on: true });
  }
  S.itens.sort((a, b) => a.d - b.d);
}
export function pegarItens(S) {
  while (S.ii < S.itens.length && S.itens[S.ii].d <= S.s) {
    const q = S.itens[S.ii++]; if (!q.on) continue; const r = TUNEL.R * TUNEL.voo;
    if (Math.hypot(Math.sin(q.th) * r - S.x, -Math.cos(q.th) * r - S.y) > P.itemRaio * (S.calmo ? 1.3 : 1)) continue;
    q.on = false; S.pegos[q.tipo]++; S.pontos += vale(S, P.ptItem);
    if (q.tipo === 'ion') carregarBat(S, P.ionCarga);
    else if (q.tipo === 'escama') { if (S.escudo < S.f.escudo) { S.escudo++; S.refazE = 0; } else carregarBat(S, P.ionCarga / 2); }
    else if (q.tipo === 'nova') S.nova = P.novaTempo;
    S.ev.push({ e: 'item', q });
  }
}

/* ---------- Lume, a copiloto: olha os números e sugere um botão por vez ---------- */
// Quantos segundos a bateria ainda dura no ritmo atual (Infinity: está carregando).
export const autonomia = S => { const g = gastoMotor(S) * P.batGasto * (S.calmo ? P.batCalmo : 1); return g > 0 ? S.energia / g : Infinity; };
export function conselho(S) {
  const k = cheia(S), prox = S.trechos[S.trecho + 1], perto = prox && S.trechos[S.trecho].d1 - S.s < S.v * 7, falta = S.f.escudo - S.escudo, duro = perto && prox.haz > 0.5;
  if (S.nova > 0) return S.voo !== 'lanca' ? { id: 'nova', modo: 'lanca', txt: 'Energia livre!', sub: 'Aproveite: modo Lança.' } : null;
  if (S.apagao) return S.voo !== 'brisa' ? { id: 'vazia', modo: 'brisa', urg: true, txt: 'Bateria vazia', sub: 'Modo Brisa para recarregar.' } : { id: 'vazia2', urg: true, txt: 'Bateria vazia', sub: 'Pegue íons, os raios verdes.' };
  if (k < P.lumeBaixa) {
    if (S.voo !== 'brisa') return { id: 'baixa', modo: 'brisa', urg: true, txt: 'Bateria baixa', sub: 'Modo Brisa gasta menos.' };
    if (S.marcha > 2) return { id: 'reduz', marcha: -1, urg: true, txt: 'Bateria baixa', sub: 'Reduza: devagar ela recarrega.' };
    return null;
  }
  if (falta > 0 && k > P.lumeBaixa + 0.12 && S.voo !== 'abrigo' && (S.escudo <= S.f.escudo / 2 || duro)) return { id: 'escudo', modo: 'abrigo', urg: !S.escudo, txt: duro ? 'Trecho difícil à frente' : 'Escudo fraco', sub: 'Modo Abrigo refaz mais rápido.' };
  if (!falta && S.voo === 'abrigo') return { id: 'inteiro', modo: k > 0.6 ? 'lanca' : 'brisa', txt: 'Escudo inteiro', sub: k > 0.6 ? 'Hora do modo Lança.' : 'Volte ao modo Brisa.' };
  if (!falta && k > P.lumeCheia && S.voo === 'brisa' && !duro) return { id: 'cheia', modo: 'lanca', txt: 'Bateria cheia', sub: 'Modo Lança vale mais pontos.' };
  if (!falta && k > 0.92 && S.voo === 'lanca' && S.marcha < 4 && S.trechos[S.trecho].haz < 0.35 && !duro) return { id: 'acelera', marcha: 1, txt: 'Caminho tranquilo', sub: 'Acelere para valer mais.' };
  return null;
}
// Uma dica por vez: fica até ser atendida ou vencer, e a mesma dica demora a voltar.
export function passoLume(S, dt) {
  const L = S.lume; L.t += dt; for (const k in L.espera) L.espera[k] -= dt;
  const c = conselho(S);
  if (L.dica) { L.dica.t += dt; if (!c || c.id !== L.dica.id) { L.dica = null; L.t = 0; } else if (L.dica.t > P.lumeTempo) { L.espera[c.id] = c.urg ? P.lumeVolta * 0.5 : P.lumeVolta; L.dica = null; L.t = 0; } return; }
  if (!c || (L.espera[c.id] || 0) > 0 || (L.t < (c.urg ? 0.6 : 2.5))) return;
  L.dica = { ...c, t: 0 }; S.ev.push({ e: 'dica', dica: L.dica });
}
