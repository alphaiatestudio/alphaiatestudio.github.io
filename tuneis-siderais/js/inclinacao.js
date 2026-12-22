// Inclinação do celular vira direção. A conta usa a gravidade no plano da tela, então vale em pé, deitado no sofá ou com a tela virada.
// Sem sensor (computador ou aparelho que não libera), setas, A/D ou arrastar de lado fazem o papel da inclinação.
import { P } from './parametros.js';
export const FAIXAS = { leve: 'grauLeve', normal: 'grauNormal', ampla: 'grauAmpla' }; // graus para virar tudo, na tabela de parâmetros
const G = Math.PI / 180, lim = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
// beta/gamma do aparelho + ângulo da tela -> rolagem (direita +) e arfagem (graus)
export function angulos(beta, gamma, tela) {
  const b = beta * G, g = gamma * G, a = tela * G, x = -Math.cos(b) * Math.sin(g), y = Math.sin(b), z = Math.cos(b) * Math.cos(g);
  const lat = x * Math.cos(a) - y * Math.sin(a), up = x * Math.sin(a) + y * Math.cos(a);
  return { rol: Math.asin(lim(-lat)) / G, arf: Math.atan2(up, z) / G };
}
export class Inclinacao {
  constructor(alvo) {
    this.fogo = false;
    this.x = 0; this.rol = 0; this.z0 = 0; this.faixa = 'normal';
    this.ultimo = 0; this.ativo = false; this.tecla = {}; this.arrasto = null; this.ouvindo = false;
    addEventListener('keydown', e => { this.tecla[e.key.toLowerCase()] = 1; }); addEventListener('keyup', e => { this.tecla[e.key.toLowerCase()] = 0; }); addEventListener('blur', () => { this.tecla = {}; });
    alvo.addEventListener('pointerdown', e => { if (!this.temSensor()) this.arrasto = { x: e.clientX, dx: 0, id: e.pointerId }; });
    addEventListener('pointermove', e => { if (this.arrasto && e.pointerId === this.arrasto.id) { this.arrasto.dx = e.clientX - this.arrasto.x; } });
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (this.arrasto && e.pointerId === this.arrasto.id) this.arrasto = null; });
  }
  temSensor() { return this.ativo && performance.now() - this.ultimo < 1500; }
  // Chamar dentro de um toque. Devolve true se o sensor respondeu.
  async ligar() {
    try {
      if (window.claude && window.claude.use) {
        const p = await Promise.race([window.claude.use('permissions'), new Promise(r => setTimeout(() => r(null), 2500))]);
        if (p && p.request) await p.request(['motion']);
      }
    } catch (e) { /* segue para o pedido do navegador */ }
    try { const D = window.DeviceOrientationEvent; if (D && D.requestPermission) await D.requestPermission(); } catch (e) { /* negado: cai no modo sem sensor */ }
    if (!this.ouvindo) {
      this.ouvindo = true;
      addEventListener('deviceorientation', e => {
        if (e.beta === null || e.gamma === null) return;
        const tela = (screen.orientation && screen.orientation.angle) || window.orientation || 0, a = angulos(e.beta, e.gamma, tela);
        this.rol = a.rol; this.ultimo = performance.now(); this.ativo = true;
      });
    }
    for (let i = 0; i < 12 && !this.temSensor(); i++) await new Promise(r => setTimeout(r, 100));
    return this.temSensor();
  }
  calibrar() { this.z0 = this.rol; this.x = 0; }
  // Uma vez por quadro: atualiza x (direita +), já suave, entre -1 e 1.
  ler(dt) {
    let x;
    if (this.temSensor()) { const d = this.rol - this.z0, m = P.zonaMorta; x = Math.abs(d) < m ? 0 : (d - Math.sign(d) * m) / P[FAIXAS[this.faixa]]; }
    else if (this.arrasto) x = this.arrasto.dx / 90;
    else { const k = this.tecla; x = (k.arrowright || k.d || 0) - (k.arrowleft || k.a || 0); }
    this.x += (lim(x) - this.x) * Math.min(1, dt * (this.temSensor() ? P.suaveSensor : P.suaveTecla));
    return this;
  }
}
