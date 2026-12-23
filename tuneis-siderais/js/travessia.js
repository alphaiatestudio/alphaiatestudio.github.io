// Travessia do túnel: simulação pura, sem tela. Roda no celular e no Node (testes).
// Ângulo 0 é o chão do túnel. Obstáculo é uma lista de fatias (arcos) que balançam devagar em volta de um centro.
import { rngFrom } from './galaxia.js';
import { RITMO, TUNEL, fisica } from './dados.js';
import { P } from './parametros.js';
import { ALVOS, atirar, atualizarAlvos } from './laser.js';
import { espalhar, iniciarEnergia, passoEnergia, passoLume, pegarItens, pontosModo, raspar } from './energia.js';

export const volta = a => { a = (a + Math.PI) % (2 * Math.PI); return (a < 0 ? a + 2 * Math.PI : a) - Math.PI; };
const mix = (a, b, k) => a + (b - a) * k;
const vel = t => P['vel_' + t];
const FORMAS = {
  calmo: ['cristais', 'cristais', 'portao'], nebulosa: ['portao', 'cristais', 'coral'], detritos: ['cristais', 'coral', 'raizes', 'cristais'],
  mare: ['raizes', 'portao', 'cristais'], atalho: ['portao', 'portao', 'cristais'],
};

const HP = { cristais: 'hpCristais', portao: 'hpCristais', coral: 'hpCoral', raizes: 'hpRaizes' };
const PESO = { cristais: 'pesoCristais', portao: 'pesoPortao', coral: 'pesoCoral', raizes: 'pesoRaizes' };
// Sorteio com peso; se todos os pesos forem zero, vale a lista original.
function sorteia(lista, peso, rnd) {
  const p = lista.map(x => P[peso[x]]), soma = p.reduce((a, b) => a + b, 0); let r = rnd() * soma; if (!soma) return lista[(rnd() * lista.length) | 0];
  for (let i = 0; i < lista.length; i++) if ((r -= p[i]) < 0) return lista[i]; return lista[lista.length - 1];
}
export function criar({ rota, notas, modo = 'aventura', semente = 'ALPHA-7', laser = 'duplo' }) {
  const f = fisica(notas), rnd = rngFrom(semente + '~' + rota.id + '~tunel'), calmo = modo === 'calmo';
  const S = {
    f, modo, calmo, t: 0, s: 0, v: f.vel, trecho: 0, obs: [], gotas: [], trechos: [], ev: [],
    th: 0, om: 0, r: TUNEL.R * TUNEL.voo, x: 0, y: -TUNEL.R * TUNEL.voo,
    escudo: f.escudo, vida: f.vida, invul: 0, lento: 0, batidas: 0, colhidas: 0, raspadas: 0, retomadas: 0, porTrecho: [], fim: null, io: 0, ig: 0, ia: 0,
    laser, alvos: [], tiros: [], calor: 0, quente: false, recarga: 0, feixe: null, abatidos: 0, quebras: 0,
    marcha: Math.min(P.marchaIni, P.marchas), troca: 0, pontos: 0, refaz: 0,
  };
  iniciarEnergia(S, notas);
  let d = 0, c = 0, ultimaForma = '';
  rota.trechos.forEach((tr, i) => {
    const v = f.vel * vel(tr.tipo), L = tr.dur * P.velBase * vel(tr.tipo) * (rota.rapido ? 1 : RITMO[rota.id] || 1); // a nave veloz chega antes: o comprimento não muda
    const T = { ...tr, i, d0: d, d1: d + L, v };
    S.trechos.push(T); S.porTrecho.push({ batidas: 0 });
    const haz = T.haz = Math.max(0, Math.min(1, tr.haz * P.perigoGeral)), passo = mix(P.passoFacil, P.passoDificil, haz) * (calmo ? P.passoCalmo : 1) * v * (0.5 + 0.5 * P.velBase / f.vel);
    for (let o = T.d0 + P.livreIni * v; o < T.d1 - P.livreFim * v; o += passo * (0.92 + rnd() * 0.16)) {
      let forma = sorteia(FORMAS[tr.tipo], PESO, rnd);
      if (forma === ultimaForma && rnd() < 0.5) forma = sorteia(FORMAS[tr.tipo], PESO, rnd);
      ultimaForma = forma;
      const dMax = f.giroMax * (passo * 0.92 / v) * 0.42;            // o próximo vão sempre dá tempo de alcançar
      let livre = mix(P.vaoFacil, P.vaoDificil, haz) * (calmo ? P.vaoCalmo : 1);           // meia largura do caminho livre
      const amp = tr.tipo === 'calmo' ? 0 : Math.min(P.balanco, livre * 0.3) * rnd();
      const lado = rnd() < 0.5 ? -1 : 1;
      let arcos;
      if (forma === 'cristais') {                                     // um bloco onde a nave está: tem de sair dali
        const h = Math.max(0.3, Math.min(dMax - livre * 0.35, mix(0.45, 1.1, haz)));
        const desl = Math.min(dMax, h + livre * 0.55 + 0.2);
        c += lado * desl; arcos = [{ c: -lado * (h + livre), h }];
      } else {
        c += lado * dMax * (0.35 + 0.65 * rnd());
        if (forma === 'portao') { livre = Math.max(livre, 0.62); arcos = [{ c: Math.PI, h: Math.PI - livre }]; }
        else if (forma === 'raizes') {
          const n = haz > 0.6 ? 4 : 3, h = 0.17; livre = Math.PI / n - h; arcos = [];
          for (let k = 0; k < n; k++) arcos.push({ c: Math.PI / n + k * 2 * Math.PI / n, h });
        } else { const h = 0.5; arcos = [{ c: livre + h, h }, { c: -livre - h, h }]; }
      }
      S.obs.push({ id: S.obs.length, d: o, forma, tipo: tr.tipo, c, livre, amp: Math.min(amp, livre * 0.35), w: 0.7 + rnd() * 0.6, f: rnd() * 6.28, arcos, sem: rnd(), bateu: false, hp: P[HP[forma]] });
    }
    d += L;
  });
  S.total = d;
  // Centelhas: marcam o caminho livre e valem pontos.
  for (let i = 1; i < S.obs.length; i++) {
    const a = S.obs[i - 1], b = S.obs[i];
    if (rnd() > (calmo ? Math.max(P.gotaChance, P.gotaChance ? 0.9 : 0) : P.gotaChance)) continue;
    for (let q = a.d + 7; q < b.d + 6; q += P.gotaPasso) S.gotas.push({ d: q, th: guia(S, q), on: true });
  }
  // Alvos do laser: ficam do lado de fora do caminho livre, nunca em cima dele.
  const ra = rngFrom(semente + '~' + rota.id + '~alvos'), tipos = Object.keys(ALVOS), pesos = Object.fromEntries(tipos.map(k => [k, ALVOS[k].fq]));
  for (let i = 1; i < S.obs.length; i++) {
    const a = S.obs[i - 1], b = S.obs[i], sorte = ra(), tipo = sorteia(tipos, pesos, ra), A = ALVOS[tipo], dd = mix(a.d, b.d, 0.42 + ra() * 0.16), fase = ra() * 6.28, w = 0.8 + ra() * 0.8;
    if (sorte > P.densAlvos || !P[A.fq]) continue;
    const h = A.h * P.tamAlvos, amp = A.amp, dir = Math.sign(b.c - a.c) || 1, folga = Math.asin(Math.min(1, TUNEL.raioNave / S.r));
    S.alvos.push({ id: S.alvos.length, tipo, d: dd, h, amp, w, f: fase, th: guia(S, dd) - dir * (h + folga + amp + 0.42), hp: P[A.hp], vivo: true, golpe: 0, sem: ra() });
  }
  espalhar(S, rngFrom(semente + '~' + rota.id + '~itens'));
  S.v = S.trechos[0].v * marchaVel(S);
  return S;
}

// Marcha: multiplica a velocidade do trecho. Trocar devolve true se mudou.
export const marchaVel = S => P['m' + S.marcha] || 1;
export function trocar(S, d) {
  const m = Math.max(1, Math.min(P.marchas, S.marcha + d)); if (S.apagao && m > 2) { S.ev.push({ e: 'semcarga' }); return false; } if (m === S.marcha || S.troca > 0 || S.fim) return false;
  S.marcha = m; S.troca = P.trocaTempo; S.ev.push({ e: 'marcha', d }); return true;
}
export const vale = (S, p) => Math.round(p * Math.max(0.1, 1 + (marchaVel(S) - 1) * P.marchaPontos) * pontosModo(S));

export const giroObs = (o, t) => o.c + o.amp * Math.sin(o.w * t + o.f);
export function bate(o, th, r, t, raio = TUNEL.raioNave) {
  const folga = r <= raio ? Math.PI : Math.asin(raio / r), g = giroObs(o, t);
  return o.arcos.some(a => Math.abs(volta(th - g - a.c)) < a.h + folga);
}
// Centro do caminho livre em qualquer ponto do túnel (contínuo).
export function guia(S, d) {
  const O = S.obs; if (!O.length) return 0;
  let a = 0, b = O.length - 1;
  if (d <= O[0].d) return O[0].c * Math.max(0, Math.min(1, 1 - (O[0].d - d) / 60));
  if (d >= O[b].d) return O[b].c;
  while (b - a > 1) { const m = (a + b) >> 1; if (O[m].d <= d) a = m; else b = m; }
  const k = Math.max(0, Math.min(1, (d - O[a].d - 2) / Math.max(1, (O[b].d - O[a].d) * 0.8 - 2)));
  return O[a].c + (O[b].c - O[a].c) * k * k * (3 - 2 * k);
}

// inclinação: {x: -1..1 (direita positiva), fogo: laser apertado}
export function passo(S, dt, inc) {
  if (S.fim) return;
  S.t += dt;
  const f = S.f, T = S.trechos[S.trecho], haz = T.haz, R = TUNEL.R;
  S.invul = Math.max(0, S.invul - dt); S.lento = Math.max(0, S.lento - dt); S.troca = Math.max(0, S.troca - dt);
  if (S.marcha > P.marchas) S.marcha = P.marchas;
  const mv = marchaVel(S), giroMax = f.giroMax * Math.pow(mv, P.marchaGiro), alvoV = T.v * mv * (S.lento > 0 ? P.freioBatida : 1);
  S.v += (alvoV - S.v) * Math.min(1, dt * P.acel);
  // No "nunca morre" o escudo se refaz sozinho.
  if (S.calmo && S.escudo < f.escudo && (S.refaz += dt) > P.refazCalmo) { S.refaz = 0; S.escudo++; S.ev.push({ e: 'escudo' }); }
  const ajuda = f.ajuda + (S.calmo ? P.ajudaCalmo : 0), g = guia(S, S.s + S.v * 0.75), k = Math.min(1, dt * f.resposta);
  // Maré: um puxão lento e contínuo, só em aventura.
  const mare = T.tipo === 'mare' && !S.calmo ? Math.sin(S.t * 0.45) * P.mare * f.giroMax * (0.4 + 0.6 * haz) : 0;
  // A nave só corre pela borda do túnel: a distância do centro é fixa, o que muda é o ângulo.
  const puxa = Math.max(-1, Math.min(1, volta(g - S.th) * 1.6)) * ajuda * (1 - 0.6 * Math.abs(inc.x));
  const alvo = (Math.max(-1, Math.min(1, inc.x)) + puxa) * giroMax + mare;
  S.om += (alvo - S.om) * k; S.th += S.om * dt;
  S.r = R * TUNEL.voo; S.x = Math.sin(S.th) * S.r; S.y = -Math.cos(S.th) * S.r;
  S.s += S.v * dt;
  passoEnergia(S, dt); passoLume(S, dt); pegarItens(S);
  atirar(S, dt, !!inc.fogo); atualizarAlvos(S, bater); if (S.fim) return;

  while (S.io < S.obs.length && S.obs[S.io].d <= S.s) {
    const o = S.obs[S.io++];
    if (bate(o, S.th, S.r, S.t)) { if (S.invul <= 0) bater(S, o); if (S.fim) return; }
    else if (bate(o, S.th, S.r, S.t, TUNEL.raioNave + P.rasFolga)) raspar(S, bate(o, S.th, S.r, S.t, TUNEL.raioNave + P.rasFolga * 0.4), S.th, o.d);
    else { S.pontos += vale(S, P.ptPassou); S.ev.push({ e: 'passou', o }); }
  }
  while (S.ig < S.gotas.length && S.gotas[S.ig].d <= S.s) {
    const q = S.gotas[S.ig++], dx = Math.sin(q.th) * R * TUNEL.voo - S.x, dy = -Math.cos(q.th) * R * TUNEL.voo - S.y;
    if (Math.hypot(dx, dy) < (S.calmo ? P.gotaRaioCalmo : P.gotaRaio)) {
      q.on = false; S.colhidas++; S.pontos += vale(S, P.ptGota); S.ev.push({ e: 'gota', q });
    }
  }
  if (S.s >= T.d1) {
    S.pontos += P.ptTrecho;
    if (T.posto) { S.energia = Math.min(S.bat, S.energia + P.postoCarga); S.apagao = false; const c = S.vida < f.vida; if (c) S.vida++; S.ev.push({ e: 'posto', casco: c }); }
    if (S.trecho === S.trechos.length - 1) { S.sobra = Math.round(S.energia / S.bat * 100); S.bonusBat = S.sobra * P.ptBateria; S.pontos += S.bonusBat; S.fim = 'chegou'; S.ev.push({ e: 'fim' }); return; }
    S.trecho++; S.ev.push({ e: 'trecho', i: S.trecho });
  }
}
export function bater(S, o) {
  S.batidas++; S.porTrecho[S.trecho].batidas++; S.invul = P.invul; S.lento = S.calmo ? 1.2 : 0.8; o.bateu = true; S.refaz = 0; S.sossego = 0; S.combo = 0; S.comboT = 0;
  if (P.marchaCai && S.marcha > 1) S.marcha--;
  if (S.escudo > 0) {
    S.escudo--; S.ev.push({ e: S.calmo ? 'esbarrou' : 'bateu', o });
    if (!S.escudo) { S.quebras++; S.ev.push({ e: 'quebrou' }); } // o último escudo se foi: hora dos cacos
    return;
  }
  if (S.calmo) { S.ev.push({ e: 'esbarrou', o }); return; }
  S.vida--; S.ev.push({ e: 'casco', o });
  if (S.vida <= 0) { S.fim = 'avariada'; S.ev.push({ e: 'avariada' }); }
}
// Tentar de novo: volta ao começo do trecho com a nave inteira.
export function retomar(S) {
  const T = S.trechos[S.trecho], f = S.f;
  Object.assign(S, { s: T.d0, v: T.v, marcha: Math.min(P.marchaIni, P.marchas), calor: 0, quente: false, tiros: [], feixe: null, vida: f.vida, escudo: f.escudo, invul: 2, lento: 0, energia: Math.max(S.energia, S.bat * 0.6), apagao: false, nova: 0, refazE: 0, combo: 0, comboT: 0, om: 0, fim: null, retomadas: S.retomadas + 1 });
  S.io = S.obs.findIndex(o => o.d > S.s); if (S.io < 0) S.io = S.obs.length;
  S.ig = S.gotas.findIndex(q => q.d > S.s); if (S.ig < 0) S.ig = S.gotas.length;
  S.ia = S.alvos.findIndex(q => q.d > S.s); if (S.ia < 0) S.ia = S.alvos.length;
  S.ii = S.itens.findIndex(q => q.d > S.s); if (S.ii < 0) S.ii = S.itens.length;
  S.th = guia(S, S.s);
}
export function estrelas(S) {
  if (S.fim !== 'chegou') return 0;
  if (S.calmo) return 3; // em "nunca morre" chegar já é tudo
  return S.retomadas ? 1 : S.batidas <= Math.ceil(S.trechos.length * 0.4) ? 3 : 2;
}
export const minutos = (rota, notas) => rota.trechos.reduce((a, t) => a + t.dur * P.velBase / fisica(notas).vel, 0) / 60 * (rota.rapido ? 1 : RITMO[rota.id] || 1);
