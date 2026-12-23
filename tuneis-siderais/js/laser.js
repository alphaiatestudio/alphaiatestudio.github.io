// Laser e alvos: simulação pura. Tiro anda pelo túnel no ângulo em que saiu; o primeiro que ele encontra leva o dano.
import { P } from './parametros.js';
import { TUNEL } from './dados.js';
import { giroObs, vale, volta } from './travessia.js';
import { danoModo, gastoLaser, raspar } from './energia.js';

// h: meia largura em radianos; amp: quanto anda de lado. fq/hp/pt apontam para a tabela de parâmetros.
export const ALVOS = {
  asteroide: { nome: 'Asteroide', h: 0.24, amp: 0, fq: 'fqAsteroide', hp: 'hpAsteroide', pt: 'ptAsteroide' },
  drone: { nome: 'Drone', h: 0.18, amp: 0.3, fq: 'fqDrone', hp: 'hpDrone', pt: 'ptDrone' },
  mina: { nome: 'Mina', h: 0.2, amp: 0, fq: 'fqMina', hp: 'hpMina', pt: 'ptMina' },
  capsula: { nome: 'Cápsula', h: 0.2, amp: 0.1, fq: 'fqCapsula', hp: 'hpCapsula', pt: 'ptCapsula' },
  sentinela: { nome: 'Sentinela', h: 0.3, amp: 0.16, fq: 'fqSentinela', hp: 'hpSentinela', pt: 'ptSentinela' },
};
export const anguloAlvo = (a, t) => a.th + a.amp * Math.sin(a.w * t + a.f);
const quebra = o => o.forma !== 'portao' || P.portaoQuebra;

// Índice da fatia atingida, ou -1.
function fatia(o, th, t, folga) { const g = giroObs(o, t); return o.arcos.findIndex(a => Math.abs(volta(th - g - a.c)) < a.h + folga); }
// O que um tiro no ângulo th encontra primeiro entre as distâncias a e b.
function primeiro(S, th, a, b) {
  let melhor = null;
  for (let i = S.ia; i < S.alvos.length && S.alvos[i].d <= b; i++) { const q = S.alvos[i]; if (q.vivo && q.d > a && Math.abs(volta(th - anguloAlvo(q, S.t))) < q.h + P.mira) { melhor = { d: q.d, q }; break; } }
  for (let i = S.io; i < S.obs.length && S.obs[i].d <= b; i++) { const o = S.obs[i]; if (o.d <= a) continue; if (melhor && o.d > melhor.d) break; const k = fatia(o, th, S.t, quebra(o) ? P.mira * 0.5 : 0); if (k >= 0) { melhor = { d: o.d, o, k }; break; } }
  return melhor;
}
function some(S, x, pts, tipo, th) { S.abatidos++; const p = vale(S, pts); S.pontos += p; S.ev.push({ e: 'destruiu', tipo, d: x.d, th, pontos: p, alvo: x }); }
export function ferir(S, x, dano, th) {
  if (x.q) {
    const q = x.q; if (!q.vivo) return; q.hp -= dano; q.golpe = 1; if (q.hp > 1e-6) return;
    const A = ALVOS[q.tipo], an = anguloAlvo(q, S.t); q.vivo = false; some(S, q, P[A.pt], q.tipo, an);
    if (q.tipo === 'capsula') premio(S);
    if (q.tipo === 'mina') { // a explosão leva junto o que estiver perto
      for (const z of S.alvos) if (z.vivo && Math.abs(z.d - q.d) < P.raioMina) ferir(S, { q: z }, 99, an);
      for (const z of S.obs) if (z.d > S.s && Math.abs(z.d - q.d) < P.raioMina && quebra(z) && z.arcos.length) { z.arcos = []; z.pecas = null; some(S, z, P.ptObst, z.forma, z.c + Math.PI); }
    }
    return;
  }
  const o = x.o; if (!quebra(o)) return; o.hp -= dano; o.golpe = 1; if (o.hp > 1e-6) return;
  const an = giroObs(o, S.t) + (o.arcos[x.k] ? o.arcos[x.k].c : 0);
  if (o.forma === 'raizes') { o.arcos = o.arcos.filter((_, i) => i !== x.k); o.hp = P.hpRaizes; } else o.arcos = [];
  o.pecas = null; some(S, o, P.ptObst, o.forma, an);
}
function premio(S) { if (S.escudo < S.f.escudo) { S.escudo++; S.ev.push({ e: 'escudo' }); } else if (P.capsulaVida && S.vida < S.f.vida) { S.vida++; S.ev.push({ e: 'posto' }); } }

const CANO = { rajada: ['raj', [0]], duplo: ['dup', [-0.09, 0.09]], teleguiado: ['tel', [0]], leque: ['leq', [-1, 0, 1]] };
export function atirar(S, dt, fogo) {
  S.recarga = Math.max(0, S.recarga - dt); S.feixe = null;
  if (P.laserAuto && !fogo) { const x = primeiro(S, S.th, S.s, S.s + P.alcance * 0.8); fogo = !!x && (!!x.q || quebra(x.o)); }
  const pode = fogo && !S.quente && !S.fim && !S.apagao, forca = danoModo(S);
  if (S.laser === 'feixe') {
    if (pode) {
      const x = primeiro(S, S.th, S.s, S.s + P.alcance); S.feixe = { d: x ? x.d : S.s + P.alcance, th: S.th, bate: !!x }; S.calor += P.feiCalor * dt; gastoLaser(S, P.feiCalor * dt);
      if (x) ferir(S, x, P.feiDano * forca * dt, S.th);
    }
  } else {
    const [k, canos] = CANO[S.laser];
    if (pode && S.recarga <= 0) {
      S.recarga = 1 / P[k + 'Cad']; S.calor += P[k + 'Calor']; gastoLaser(S, P[k + 'Calor']); S.ev.push({ e: 'tiro' });
      for (const c of canos) S.tiros.push({ d: S.s + 1, d0: S.s, th: S.th + (S.laser === 'leque' ? c * P.leqAbre : c), v: P[k + 'Vel'], dano: P[k + 'Dano'] * forca, tipo: S.laser });
    }
  }
  if (P.semCalor) { S.calor = 0; S.quente = false; }
  else { if (S.calor >= 1) { S.calor = 1; if (!S.quente) { S.quente = true; S.ev.push({ e: 'quente' }); } } if (!pode || S.laser !== 'feixe') S.calor = Math.max(0, S.calor - P.esfria * dt); if (S.quente && S.calor <= P.travaQuente) { S.quente = false; S.ev.push({ e: 'frio' }); } }
  for (const q of S.tiros) {
    if (q.tipo === 'teleguiado') { // vira para o alvo mais próximo
      if (!q.alvo || !q.alvo.vivo || q.alvo.d < q.d) { q.alvo = null; for (let i = S.ia; i < S.alvos.length; i++) { const z = S.alvos[i]; if (z.vivo && z.d > q.d + 1) { if (z.d < S.s + P.alcance) q.alvo = z; break; } } }
      if (q.alvo) { const e = volta(anguloAlvo(q.alvo, S.t) - q.th), m = P.telCurva * dt; q.th += Math.max(-m, Math.min(m, e)); }
    }
    const a = q.d; q.d += (q.v + S.v) * dt; const x = primeiro(S, q.th, a, q.d);
    if (x) { q.morto = true; S.ev.push({ e: 'acertou', d: x.d, th: q.th, duro: !!x.o && !quebra(x.o) }); ferir(S, x, q.dano, q.th); } else if (q.d - S.s > P.alcance) q.morto = true;
  }
  if (S.tiros.some(q => q.morto)) S.tiros = S.tiros.filter(q => !q.morto);
}
// Alvo que ficou para trás: se estava na frente da nave, bate. Cápsula é presente.
export function atualizarAlvos(S, bater) {
  const folga = S.r <= TUNEL.raioNave ? Math.PI : Math.asin(TUNEL.raioNave / S.r);
  while (S.ia < S.alvos.length && S.alvos[S.ia].d <= S.s) {
    const q = S.alvos[S.ia++]; if (!q.vivo) continue; const longe = Math.abs(volta(S.th - anguloAlvo(q, S.t))) - q.h - folga;
    if (longe > 0) { if (q.tipo !== 'capsula' && longe < P.rasFolga / S.r) raspar(S, longe < P.rasFolga * 0.4 / S.r, S.th, q.d); continue; }
    if (q.tipo === 'capsula') { q.vivo = false; some(S, q, P.ptCapsula, 'capsula', anguloAlvo(q, S.t)); premio(S); }
    else if (S.invul <= 0) { q.vivo = false; S.ev.push({ e: 'destruiu', tipo: q.tipo, d: q.d, th: anguloAlvo(q, S.t), pontos: 0, alvo: q }); bater(S, q); if (S.fim) return; }
  }
}
