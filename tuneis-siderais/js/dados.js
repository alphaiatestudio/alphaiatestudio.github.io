// Dados do jogo: naves, notas de 1 a 5 e o que cada nota faz. Mudar um número aqui muda a travessia.
import { P, TIPOS_LASER } from './parametros.js';
import { TIPOS } from './galaxia.js';
export const VERSAO = 'alpha 0.7 · protótipo 6';
export const NOTAS = [
  { id: 'escudo', nome: 'Escudo', diz: 'Quantas batidas o escudo segura.' },
  { id: 'vida', nome: 'Vida', diz: 'Quantas batidas o casco aguenta sem escudo.' },
  { id: 'giro', nome: 'Rapidez', diz: 'Quão depressa ela manobra.' },
  { id: 'facil', nome: 'Facilidade', diz: 'Quanto ela ajuda você a ficar no caminho.' },
  { id: 'motor', nome: 'Velocidade', diz: 'Quão depressa ela atravessa o túnel.' },
];
export const NAVES = [
  { id: 'prumo', laser: 'duplo', nome: 'Prumo', casco: 'delta', lema: 'Equilibrada. Boa para começar.', n: { escudo: 3, vida: 3, giro: 3, facil: 3, motor: 3 } },
  { id: 'casulo', laser: 'feixe', nome: 'Casulo 99', casco: 'robusta', lema: 'Aguenta muita batida, mas é pesada.', n: { escudo: 5, vida: 4, giro: 2, facil: 2, motor: 2 } },
  { id: 'vigia', laser: 'teleguiado', nome: 'Vigia 7', casco: 'sentinela', lema: 'A mais fácil de guiar.', n: { escudo: 2, vida: 3, giro: 3, facil: 5, motor: 2 } },
  { id: 'brasa', laser: 'rajada', nome: 'Brasa', casco: 'esguia', lema: 'Rápida e arisca. Pouca proteção.', n: { escudo: 1, vida: 2, giro: 5, facil: 2, motor: 5 } },
  { id: 'custom', laser: 'leque', nome: 'Minha nave', casco: 'custom', lema: 'Você reparte 15 pontos do seu jeito.', n: { escudo: 3, vida: 3, giro: 3, facil: 3, motor: 3 } },
];
export const naveDe = id => NAVES.find(n => n.id === id) || NAVES[0];

export const LASERS = Object.fromEntries(TIPOS_LASER);
export const TUNEL = { R: 5, voo: 0.76, raioNave: 0.42 };
export const RITMO = { curta: 1, media: 1, longa: 1 }; // quanto a duração pedida na Oficina estica cada rota

// Leva a tabela de parâmetros para os dados do jogo. Chamar depois de qualquer mudança.
export function sincronizar() {
  for (const nv of NAVES) {
    nv.cor = P[nv.id + '_cor']; nv.tiro = P[nv.id + '_tiro'];
    if (nv.id === 'custom') continue;
    nv.nome = P[nv.id + '_nome']; nv.lema = P[nv.id + '_lema']; nv.laser = P[nv.id + '_laser']; for (const k in nv.n) nv.n[k] = P[nv.id + '_' + k];
  }
  for (const k in TIPOS) { TIPOS[k].nome = P['nome_' + k]; TIPOS[k].aviso = P['aviso_' + k]; TIPOS[k].cor = P[`cor_${k}_1`]; }
  TUNEL.voo = P.altura; TUNEL.raioNave = P.raioNave; RITMO.curta = P.durCurta / 6; RITMO.media = P.durMedia / 9; RITMO.longa = P.durLonga / 12.5;
}
sincronizar();

const reta = (v, a, b) => a + (b - a) * (v - 1) / 4;
// Notas viram física. Um lugar só.
export const fisica = n => ({
  escudo: n.escudo, vida: n.vida,
  giroMax: reta(n.giro, P.giroMin, P.giroMax),   // radianos por segundo em volta do túnel
  resposta: reta(n.facil, P.respMin, P.respMax), // quão rápido a nave obedece e para (baixa = escorrega)
  ajuda: reta(n.facil, 0, P.ajudaMax),           // puxão suave para o caminho livre
  vel: P.velBase * reta(n.motor, P.motorMin, P.motorMax), // unidades por segundo na marcha de cruzeiro
});
