// Inclinação do celular vira direção. A conta usa a gravidade no plano da tela, então vale em pé, deitado no sofá ou com a tela virada.
// Duas fontes: a orientação do aparelho e, para celulares sem giroscópio, a gravidade medida pelo acelerômetro.
// Sem sensor, ou se a pessoa preferir, os botões de seta da tela, as setas do teclado, A/D ou arrastar de lado movem a nave.
import { P } from './parametros.js';
export const FAIXAS = { leve: 'grauLeve', normal: 'grauNormal', ampla: 'grauAmpla' }; // graus para virar tudo, na tabela de parâmetros
const G = Math.PI / 180, lim = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
// beta/gamma do aparelho + ângulo da tela -> rolagem (direita +) e arfagem (graus)
export function angulos(beta, gamma, tela) {
  const b = beta * G, g = gamma * G; return deVetor(-Math.cos(b) * Math.sin(g), Math.sin(b), Math.cos(b) * Math.cos(g), tela);
}
// O mesmo, a partir da direção "para cima" nos eixos do aparelho (x direita, y topo, z para fora da tela).
export function deVetor(x, y, z, tela) {
  const a = tela * G, n = Math.hypot(x, y, z) || 1; x /= n; y /= n; z /= n;
  const lat = x * Math.cos(a) - y * Math.sin(a), up = x * Math.sin(a) + y * Math.cos(a);
  return { rol: Math.asin(lim(-lat)) / G, arf: Math.atan2(up, z) / G };
}
const tela = () => (screen.orientation && screen.orientation.angle) || window.orientation || 0;
export class Inclinacao {
  constructor(alvo) {
    this.fogo = false; this.usarSensor = true; this.dir = 0; this.grav = null; this.orient = 0;
    this.x = 0; this.rol = 0; this.z0 = 0; this.faixa = 'normal';
    this.ultimo = 0; this.ativo = false; this.tecla = {}; this.arrasto = null; this.ouvindo = false;
    addEventListener('keydown', e => { this.tecla[e.key.toLowerCase()] = 1; }); addEventListener('keyup', e => { this.tecla[e.key.toLowerCase()] = 0; }); addEventListener('blur', () => { this.tecla = {}; });
    alvo.addEventListener('pointerdown', e => { if (!this.temSensor()) this.arrasto = { x: e.clientX, dx: 0, id: e.pointerId }; });
    addEventListener('pointermove', e => { if (this.arrasto && e.pointerId === this.arrasto.id) { this.arrasto.dx = e.clientX - this.arrasto.x; } });
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (this.arrasto && e.pointerId === this.arrasto.id) this.arrasto = null; });
  }
  temSensor() { return this.usarSensor && this.ativo && performance.now() - this.ultimo < 1500; }
  // Chamar dentro de um toque. Devolve true se o sensor respondeu.
  async ligar() {
    try {
      if (window.claude && window.claude.use) {
        const p = await Promise.race([window.claude.use('permissions'), new Promise(r => setTimeout(() => r(null), 2500))]);
        if (p && p.request) await p.request(['motion']);
      }
    } catch (e) { /* segue para o pedido do navegador */ }
    // Os dois pedidos saem juntos, no mesmo toque: iPhone e Chrome recente só mostram a pergunta assim.
    this.negado = false; try { const r = await Promise.all([window.DeviceOrientationEvent, window.DeviceMotionEvent].filter(D => D && D.requestPermission).map(D => D.requestPermission().catch(() => 'erro'))); this.negado = r.length > 0 && !r.includes('granted'); } catch (e) { /* cai no modo sem sensor */ }
    if (!this.ouvindo) {
      this.ouvindo = true;
      addEventListener('deviceorientation', e => {
        if (e.beta === null || e.gamma === null) return;
        this.orient = performance.now(); this.mediu(angulos(e.beta, e.gamma, tela()).rol);
      });
      // No iPhone o eixo da gravidade vem com o sinal trocado.
      const sinal = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1) ? -1 : 1; // o Chrome também tem requestPermission: não serve para distinguir
      addEventListener('devicemotion', e => {
        const q = e.accelerationIncludingGravity; if (!q || q.x === null || q.z === null || performance.now() - this.orient < 1000) return;
        if (Math.hypot(q.x, q.y, q.z) < 1) return; const k = this.grav ? 0.18 : 1, g = this.grav = this.grav || { x: 0, y: 0, z: 0 }; for (const n of ['x', 'y', 'z']) g[n] += (q[n] * sinal - g[n]) * k;
        this.mediu(deVetor(g.x, g.y, g.z, tela()).rol);
      });
    }
    for (let i = 0; i < 12 && !this.temSensor(); i++) await new Promise(r => setTimeout(r, 100));
    return this.temSensor();
  }
  // Depois de um silêncio do sensor, a posição atual vira o centro.
  mediu(rol) { const t = performance.now(), voltou = !this.ativo || t - this.ultimo > 1500; this.rol = rol; this.ultimo = t; this.ativo = true; if (voltou) this.z0 = rol; }
  calibrar() { this.z0 = this.rol; this.x = 0; }
  // Uma vez por quadro: atualiza x (direita +), já suave, entre -1 e 1.
  ler(dt) {
    let x;
    if (this.dir) x = this.dir;
    else if (this.temSensor()) { const d = this.rol - this.z0, m = P.zonaMorta; x = Math.abs(d) < m ? 0 : (d - Math.sign(d) * m) / P[FAIXAS[this.faixa]]; }
    else if (this.arrasto) x = this.arrasto.dx / 90;
    else { const k = this.tecla; x = (k.arrowright || k.d || 0) - (k.arrowleft || k.a || 0); }
    this.x += (lim(x) - this.x) * Math.min(1, dt * (this.temSensor() && !this.dir ? P.suaveSensor : P.suaveTecla));
    return this;
  }
}
