import { P } from './parametros.js';
// Áudio 100% sintetizado na hora (Web Audio): nenhum arquivo de som, nenhuma licença de terceiros (HIP-33).
// Só liga depois do primeiro toque. A trilha reage ao plano: cada rota tem escala própria,
// o combustível fecha o filtro, e a tensão sobe conforme a casca racha.

const SCALES = {
  curta: { root: 41, steps: [0, 1, 3, 7, 8, 10], bpm: 128 },      // tenso
  media: { root: 45, steps: [0, 3, 5, 7, 9, 10], bpm: 112 },  // neutro
  longa: { root: 40, steps: [0, 2, 4, 7, 9, 11], bpm: 96 },        // aberto
  aquecimento: { root: 45, steps: [0, 2, 4, 7, 9, 12], bpm: 100 },
};
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
// Padrões próprios do estúdio: índices na escala, por semicolcheia.
const BASS = [0, -1, 0, -1, 0, 0, -1, 2, 0, -1, 0, -1, 3, -1, 2, -1];
const ARP = [0, 2, 4, 2, 5, 4, 2, 4, 1, 3, 5, 3, 4, 2, 3, 1];

export class GameAudio {
  constructor() {
    this.ctx = null; this.muted = false; this.volume = 0.8; this.running = false;
    this.tension = 0; this.fuel = 1; this.speedN = 0.5; this.route = 'media'; this.step = 0; this.next = 0;
  }

  // Primeiro toque ou tecla.
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC({ latencyHint: 'interactive' });
    this.master = c.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5;
    this.master.connect(comp); comp.connect(c.destination);
    this.musicBus = c.createGain(); this.musicBus.gain.value = 0; this.musicBus.connect(this.master);
    this.musicLP = c.createBiquadFilter(); this.musicLP.type = 'lowpass'; this.musicLP.frequency.value = 2600;
    this.musicLP.connect(this.musicBus);
    this.fxBus = c.createGain(); this.fxBus.gain.value = 0.9; this.fxBus.connect(this.master);
    // Ruído reaproveitado
    const len = c.sampleRate * 1.2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let x = 12345;
    for (let i = 0; i < len; i++) { x = (x * 16807) % 2147483647; d[i] = x / 1073741823.5 - 1; }
    this.noise = buf;
    // Motor: duas serras levemente desafinadas por um filtro grave
    this.engineGain = c.createGain(); this.engineGain.gain.value = 0;
    this.engineLP = c.createBiquadFilter(); this.engineLP.type = 'lowpass'; this.engineLP.frequency.value = 300; this.engineLP.Q.value = 2;
    this.eng1 = c.createOscillator(); this.eng2 = c.createOscillator();
    this.eng1.type = 'sawtooth'; this.eng2.type = 'sawtooth';
    this.eng1.frequency.value = 44; this.eng2.frequency.value = 44.6;
    this.eng1.connect(this.engineLP); this.eng2.connect(this.engineLP);
    this.engineLP.connect(this.engineGain); this.engineGain.connect(this.master);
    this.eng1.start(); this.eng2.start();
    this.timer = setInterval(() => this._schedule(), 60);
  }

  setMuted(m) { this.muted = m; this._applyMaster(); }
  setVolume(v) { this.volume = v; this._applyMaster(); }
  _applyMaster() { if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03); }

  startRun(route) {
    this.route = route; this.running = true; this.step = 0;
    if (!this.ctx) return;
    this.next = this.ctx.currentTime + 0.05;
    this.musicBus.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.4);
    this.engineGain.gain.setTargetAtTime(0.085, this.ctx.currentTime, 0.4);
  }
  stopRun(soft = true) {
    this.running = false;
    if (!this.ctx) return;
    this.musicBus.gain.setTargetAtTime(0, this.ctx.currentTime, soft ? 0.7 : 0.1);
    this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, soft ? 0.5 : 0.1);
  }
  pause() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }

  // Por quadro, valores suaves: não cria nada.
  update(speed, fuelFrac, shieldFrac) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (this.running) { this.musicBus.gain.setTargetAtTime(0.55 * P.volMusica, t, 0.3); this.engineGain.gain.setTargetAtTime(0.085 * P.volMotor, t, 0.3); } this.fxBus.gain.setTargetAtTime(0.9 * P.volEfeitos, t, 0.1);
    this.speedN = Math.max(0, Math.min(1, (speed - 26) / 34));
    this.fuel = fuelFrac;
    this.tension = 1 - shieldFrac;
    const base = 36 + this.speedN * 26;
    this.eng1.frequency.setTargetAtTime(base, t, 0.15);
    this.eng2.frequency.setTargetAtTime(base * 1.013, t, 0.15);
    this.engineLP.frequency.setTargetAtTime(180 + this.speedN * 420 + fuelFrac * 180, t, 0.2);
    this.musicLP.frequency.setTargetAtTime(fuelFrac <= 0 ? 340 : 700 + 2400 * Math.min(1, fuelFrac * 1.4), t, 0.5);
  }

  _schedule() {
    if (!this.ctx || !this.running || this.ctx.state !== 'running') return;
    const S = SCALES[this.route] || SCALES.media;
    const spb = 60 / S.bpm / 4 / P.ritmo;
    const now = this.ctx.currentTime;
    if (this.next < now) this.next = now + 0.03;
    while (this.next < now + 0.2) {
      const i = this.step % 16, bar = Math.floor(this.step / 16) % 4;
      const shift = [0, 0, 3, -2][bar];
      const note = n => S.root + S.steps[((n % S.steps.length) + S.steps.length) % S.steps.length] + (n >= S.steps.length ? 12 : 0) + shift;
      if (BASS[i] >= 0) this._tone(hz(note(BASS[i])), this.next, spb * 1.5, 'triangle', 0.3, this.musicLP);
      // Camada de arpejo entra com a velocidade; a de tensão, com a casca rachada.
      if (i % 2 === 0 || this.speedN > 0.5) this._tone(hz(note(ARP[i]) + 24), this.next, spb * 0.8, 'square', 0.035 + 0.03 * this.speedN, this.musicLP);
      if (this.tension > 0.3 && i % 4 === 2) this._tone(hz(note(1) + 12), this.next, spb * 2.5, 'sawtooth', 0.03 + 0.06 * this.tension, this.musicLP);
      if (i % 4 === 0) this._noise(this.next, 0.05, 0.05 + 0.04 * this.speedN, 7000, 'highpass', this.musicLP);
      this.next += spb;
      this.step++;
    }
  }

  _tone(f, t, dur, type, gain, dest = this.fxBus, slideTo = 0) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
  }
  _noise(t, dur, gain, freq, type = 'bandpass', dest = this.fxBus, slideTo = 0) {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true;
    f.type = type; f.frequency.setValueAtTime(freq, t);
    if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  // Feixe contínuo: um zumbido que fica enquanto o laser estiver aceso.
  feixe(liga) {
    if (!this.ctx || (!liga && !this.fz)) return; const c = this.ctx, t = c.currentTime;
    if (!this.fz) { const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.2; g.gain.value = 0; for (const h of [220, 331, 443]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = h; o.connect(f); o.start(); } f.connect(g); g.connect(this.fxBus); this.fz = g; }
    this.fz.gain.setTargetAtTime(liga ? 0.16 * P.volLaser : 0, t, 0.03);
  }
  // ---------- Efeitos ----------
  sfx(name) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const L = P.volLaser;
    switch (name) {
      case 'rajada': this._tone(1500, t, 0.07, 'square', 0.07 * L + 1e-4, this.fxBus, 420); break;
      case 'duplo': this._tone(980, t, 0.11, 'sawtooth', 0.07 * L + 1e-4, this.fxBus, 240); this._tone(1240, t, 0.09, 'square', 0.035 * L + 1e-4, this.fxBus, 300); break;
      case 'teleguiado': this._tone(260, t, 0.3, 'triangle', 0.16 * L + 1e-4, this.fxBus, 880); this._noise(t, 0.2, 0.06 * L + 1e-4, 1800); break;
      case 'leque': for (const f of [700, 880, 1100]) this._tone(f, t, 0.13, 'sawtooth', 0.04 * L + 1e-4, this.fxBus, f / 4); break;
      case 'acertou': this._noise(t, 0.05, 0.12, 4200); break;
      case 'duro': this._tone(2300, t, 0.05, 'square', 0.03, this.fxBus, 1500); break;
      case 'destruiu': this._noise(t, 0.34, 0.4, 1500, 'lowpass', this.fxBus, 160); this._tone(210, t, 0.26, 'triangle', 0.3, this.fxBus, 50); break;
      case 'quente': this._tone(520, t, 0.14, 'square', 0.09); this._tone(390, t + 0.16, 0.2, 'square', 0.09); break;
      case 'sobe': this._tone(300, t, 0.13, 'triangle', 0.25, this.fxBus, 620); break;
      case 'desce': this._tone(560, t, 0.13, 'triangle', 0.25, this.fxBus, 270); break;
      case 'quebrou': // vidro: muitos sinos agudos caindo
        this._noise(t, 0.7, 0.5, 5200, 'highpass', this.fxBus, 1500); this._tone(170, t, 0.5, 'sawtooth', 0.4, this.fxBus, 34);
        for (let i = 0; i < 9; i++) this._tone(3400 - i * 210 + (i % 3) * 330, t + 0.02 + i * 0.045, 0.22, 'sine', 0.09); break;
      case 'pass': this._noise(t, 0.2, 0.09 + this.speedN * 0.05, 1600, 'bandpass', this.fxBus, 500); break;
      case 'near': this._noise(t, 0.16, 0.22, 3400, 'bandpass', this.fxBus, 900); this._tone(1320, t + 0.02, 0.1, 'sine', 0.12); this._tone(1760, t + 0.07, 0.14, 'sine', 0.1); break;
      case 'hit':
        this._tone(120, t, 0.32, 'sawtooth', 0.5, this.fxBus, 38);
        this._noise(t, 0.3, 0.45, 900, 'lowpass', this.fxBus, 200);
        // alerta: dois tons, nunca confundido com a raspada
        this._tone(494, t + 0.12, 0.13, 'square', 0.09); this._tone(370, t + 0.26, 0.17, 'square', 0.09);
        break;
      case 'cell': this._tone(880, t, 0.1, 'sine', 0.13); this._tone(1320, t + 0.07, 0.16, 'sine', 0.11); break;
      case 'fuelout': this._tone(330, t, 0.9, 'sawtooth', 0.12, this.fxBus, 80); break;
      case 'forkAhead': for (let i = 0; i < 3; i++) this._tone(740 * Math.pow(1.335, i), t + i * 0.09, 0.3, 'triangle', 0.08); break;
      case 'shortcut': this._noise(t, 0.6, 0.25, 500, 'bandpass', this.fxBus, 3800); this._tone(392, t, 0.6, 'triangle', 0.12, this.fxBus, 1568); break;
      case 'arrive': [0, 4, 7, 12].forEach((n, i) => this._tone(hz(64 + n), t + i * 0.09, 1.3, 'triangle', 0.12)); break;
      case 'lost': this._tone(220, t, 0.9, 'sawtooth', 0.22, this.fxBus, 50); this._noise(t, 0.8, 0.35, 700, 'lowpass', this.fxBus, 90); break;
      case 'ui': this._tone(620, t, 0.045, 'sine', 0.06); break;
      // 0.5 (sons sintetizados, sem arquivo e sem licença de terceiros)
      case 'laser1': this._tone(1500, t, 0.16, 'sine', 0.12 * (this.laserVol ?? 0.8), this.fxBus, 820); this._tone(2200, t, 0.08, 'triangle', 0.05 * (this.laserVol ?? 0.8)); break;
      case 'laser2': this._tone(240, t, 0.2, 'sawtooth', 0.12 * (this.laserVol ?? 0.8), this.fxBus, 110); this._noise(t, 0.16, 0.12 * (this.laserVol ?? 0.8), 900, 'lowpass', this.fxBus, 300); break;
      case 'laserHit': this._noise(t, 0.12, 0.14, 2400, 'bandpass', this.fxBus, 1200); break;
      case 'destroy': this._noise(t, 0.5, 0.26, 3000, 'bandpass', this.fxBus, 400); [0, 7, 12].forEach((n, i) => this._tone(hz(76 + n), t + i * 0.05, 0.35, 'triangle', 0.07)); break;
      case 'pierce': this._tone(600, t, 0.3, 'triangle', 0.06, this.fxBus, 1300); break;
      case 'denied': this._tone(170, t, 0.09, 'square', 0.06); break;
      case 'ion': [0, 4, 7].forEach((n, i) => this._tone(hz(67 + n), t + i * 0.06, 0.5, 'sine', 0.06)); break;
      case 'anomalyAhead': for (let i = 0; i < 5; i++) this._tone(hz(72 + [0, 4, 7, 11, 14][i]), t + i * 0.07, 0.5, 'triangle', 0.08); break;
      case 'anomalyIn': this._noise(t, 1.4, 0.18, 400, 'bandpass', this.fxBus, 5000); this._tone(330, t, 1.4, 'sine', 0.12, this.fxBus, 1320); break;
      case 'anomalyOut': [0, 4, 7, 11, 14].forEach((n, i) => this._tone(hz(67 + n), t + i * 0.08, 1.2, 'triangle', 0.08)); break;
      case 'bump': this._tone(440, t, 0.2, 'sine', 0.09, this.fxBus, 330); break;
      case 'level': this._tone(hz(76), t, 0.15, 'sine', 0.1); this._tone(hz(83), t + 0.1, 0.25, 'sine', 0.1); break;
      case 'brake': this._noise(t, 0.3, 0.12, 600, 'lowpass', this.fxBus, 150); break;
      case 'tick': this._tone(880, t, 0.07, 'sine', 0.09); break;
      case 'go': this._tone(1175, t, 0.22, 'sine', 0.13); break;
    }
  }
}
