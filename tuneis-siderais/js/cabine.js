// Cabine high tech da visão de dentro da nave: moldura 3D, painel com instrumentos vivos e projeção no vidro.
// Tem cena e câmera próprias, desenhadas por cima do túnel, para a abertura da câmera do jogo não deformar a moldura.
import { P } from './parametros.js';
import { giroObs } from './travessia.js';
const Q = 1024, A = 256, ALT = Math.tan(25 * Math.PI / 180); // painel de instrumentos em pixels; meia altura da tela a 1 de distância
const MARCHA = ['#35c9ff', '#2ff5a8', '#ffe04a', '#ff9a1f', '#ff3f7f', '#b45cff'], TINTA = '#eafcff';

const cascoVS = `varying vec3 vN, vP; void main() { vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix * p; }`;
// A moldura recebe a luz do túnel: cada anel que passa corre pelo casco, da frente para trás.
const cascoFS = `precision highp float; uniform vec3 uLuz, uLuz2; uniform float uAnel, uMeio; varying vec3 vN, vP;
  void main() {
    vec3 n = normalize(vN), v = normalize(-vP); float fr = pow(1. - abs(dot(n, v)), 3.), cima = .5 + .5 * n.y, lado = clamp(-n.x * sign(vP.x), 0., 1.);
    float corre = exp(-pow((fract(uAnel) - .5 - vP.y * .35) * 4., 2.));
    vec2 g = vP.xy / -vP.z * vec2(9., 14.), j = abs(fract(g) - .5); float sulco = smoothstep(.47, .5, max(j.x, j.y)), led = smoothstep(.10, .04, length((fract(g * vec2(1., 2.)) - vec2(.5, .5)) * vec2(1., .6))) * step(.86, fract(sin(dot(floor(g * vec2(1., 2.)), vec2(12.9, 78.2))) * 43758.5));
    vec3 c = (vec3(.022, .034, .075) + vec3(.045, .065, .13) * cima * cima) * (1. - .55 * sulco) * (.8 + .25 * fract(sin(dot(floor(g + .5), vec2(3.1, 7.7))) * 91.7));
    c += mix(uLuz, uLuz2, step(.5, fract(floor(g.x) * .5))) * led * .5;
    c += uLuz * (.05 + .30 * corre) * (.25 + lado + .5 * cima) * .5 + uLuz2 * fr * .28;
    gl_FragColor = vec4(c, 1.);
  }`;
const planoVS = 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const telaFS = `precision highp float; uniform sampler2D uTela; uniform vec3 uCor; uniform float uTime, uLiga, uErro; varying vec2 vU;
  void main() {
    vec2 u = vU; u.x += uErro * .010 * sin(u.y * 90. + uTime * 60.); vec4 t = texture2D(uTela, u);
    float linha = .90 + .10 * sin(u.y * 400.), varre = exp(-pow((fract(uTime * .22) - (1. - u.y)) * 14., 2.));
    float abre = step(abs(u.y - .5), .5 * uLiga);
    gl_FragColor = vec4((t.rgb * t.a * linha + uCor * varre * .06 * step(.02, t.a)) * abre, max(t.a * .8, .0) * abre);
  }`;
// Projeção no vidro: tudo por conta, sem textura, nítida em qualquer tela. q vai de -1 a 1 na altura.
const vidroFS = `precision highp float; uniform vec3 uCor, uTiro; uniform float uAsp, uTime, uGiro, uVel, uCalor, uEscudo, uLiga, uErro, uFogo, uCurva, uForca; varying vec2 vU;
  float anel(vec2 p, float r, float e, float f) { return 1. - smoothstep(e, e + f, abs(length(p) - r)); }
  float ret(vec2 p, vec2 c, vec2 t, float f) { vec2 d = abs(p - c) - t; return 1. - smoothstep(0., f, max(d.x, d.y)); }
  void main() {
    vec2 q = (vU * 2. - 1.) * vec2(uAsp, 1.); q.x += uErro * .05 * sin(floor(q.y * 26.) * 12.9 + uTime * 40.);
    float f = fwidth(q.y) * 1.5, m = min(1., uAsp * 1.25), c = cos(uGiro), s = sin(uGiro); vec2 z = (q - vec2(0., .0)) / m, g = mat2(c, -s, s, c) * z; f /= m;
    float a = atan(z.y, z.x), r = length(z), L = 0.;
    // mira: anel partido que gira devagar e se abre no tiro
    float ab = .085 + .02 * uFogo; L += anel(z, ab, .0042, f) * step(.35, abs(sin(a * 2. + .785 + uTime * .25))) * 1.3; L += (1. - smoothstep(.004, .004 + f, r)) * 1.2;
    // horizonte artificial: escada que inclina com a nave
    float hx = abs(g.x); L += (1. - smoothstep(.003, .003 + f, abs(g.y))) * step(.17, hx) * step(hx, .42) * 1.1;
    for (int i = 1; i < 3; i++) { float y = float(i) * .11; L += (1. - smoothstep(.0024, .0024 + f, abs(abs(g.y) - y))) * step(.17, hx) * step(hx, .27) * step(.3, fract(hx * 30.)) * .7; }
    // arcos: velocidade à esquerda, energia do escudo à direita
    float arco = smoothstep(.55, .56, abs(cos(a))), t = clamp(asin(clamp(z.y / max(r, .001), -1., 1.)) / 1.96 + .5, 0., 1.);
    float esq = step(z.x, 0.), nivel = mix(uEscudo, uVel, esq), cheio = step(t, nivel), tr = fract(t * 26.), seg = smoothstep(.0, .1, tr) * smoothstep(.72, .62, tr);
    L += arco * anel(z, .62, .013, f) * seg * mix(.13, .95, cheio); L += arco * anel(z, .66, .0012, f) * .5;
    float pont = arco * anel(z, .585, .012, f) * (1. - smoothstep(.004, .010, abs(t - nivel))); L += pont * 1.1;
    // réguas que correm com a curva do túnel, no alto
    vec2 k = q - vec2(0., .60); float rx = k.x * 9. + uCurva * 14., tk = abs(fract(rx) - .5); L += (1. - smoothstep(.02, .02 + f * 6., abs(tk - .5))) * step(abs(k.x), .34 * m) * step(0., k.y) * step(k.y, mod(floor(rx + .5), 5.) < .5 ? .035 : .018) * .7;
    // cantos do vidro
    vec2 b = vec2(uAsp * .80, .70), d = abs(vec2(q.x, q.y - .10)) - vec2(b.x, .62); float cant = max(1. - smoothstep(.002, .002 + f, abs(d.x)), 0.) * step(-.10, d.y) * step(d.y, 0.) + max(1. - smoothstep(.002, .002 + f, abs(d.y)), 0.) * step(-.10, d.x) * step(d.x, 0.); L += cant * step(0., q.y) * .8;
    // calor do laser: anel fino em volta da mira
    float h = step(fract(a / 6.2831853 + .25), uCalor); vec3 cor = uCor * L + mix(uTiro, vec3(1., .2, .15), smoothstep(.6, 1., uCalor)) * anel(z, .125, .004, f) * h * 1.2;
    float ondaLiga = smoothstep(0., .12, uLiga * 1.6 - r); cor *= ondaLiga * (.92 + .08 * sin(q.y * 260.));
    cor += uCor * exp(-pow((r - uLiga * 1.6) * 12., 2.)) * (1. - uLiga) * .7;
    // reflexo do vidro, bem leve, na borda
    cor += uCor * .035 * smoothstep(.7, 1.4, length(q / vec2(uAsp, 1.)));
    gl_FragColor = vec4(cor * uForca, 1.);
  }`;

export class Cabine {
  constructor() {
    const col = h => new THREE.Color(h); this.cena = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(50, 1, 0.05, 10); this.asp = 0; this.liga = 0; this.erro = 0; this.fogo = 0; this.relogio = 0; this.v = 0; this.esc = 1;
    this.U = { uLuz: { value: col(0x3cf0b0) }, uLuz2: { value: col(0x3cf0b0) }, uAnel: { value: 0 }, uMeio: { value: 0 }, uCor: { value: col(0x6fe9ff) }, uTiro: { value: col(0xff4fd8) }, uTime: { value: 0 }, uLiga: { value: 0 }, uErro: { value: 0 }, uAsp: { value: 1 }, uGiro: { value: 0 }, uVel: { value: 0 }, uCalor: { value: 0 }, uEscudo: { value: 1 }, uFogo: { value: 0 }, uCurva: { value: 0 }, uForca: { value: 1 }, uFio: { value: col(0xffffff) } };
    const c = document.createElement('canvas'); c.width = Q; c.height = A; this.x = c.getContext('2d'); this.tela = new THREE.CanvasTexture(c); this.tela.generateMipmaps = false; this.tela.minFilter = THREE.LinearFilter; this.U.uTela = { value: this.tela };
    const mat = (fs, op = {}) => new THREE.ShaderMaterial({ vertexShader: planoVS, fragmentShader: fs, uniforms: this.U, transparent: true, depthWrite: false, depthTest: false, extensions: { derivatives: true }, ...op });
    this.mCasco = new THREE.ShaderMaterial({ vertexShader: cascoVS, fragmentShader: cascoFS, uniforms: this.U, side: THREE.DoubleSide });
    this.mNeon = new THREE.ShaderMaterial({ vertexShader: cascoVS, fragmentShader: 'uniform vec3 uFio; void main() { gl_FragColor = vec4(uFio, 1.); }', uniforms: this.U }); this.mTela = mat(telaFS, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); this.mVidro = mat(vidroFS, { blending: THREE.AdditiveBlending });
    this.partes = new THREE.Group(); this.cena.add(this.partes);
  }
  // Refaz as peças para a proporção da tela: deitado, painel baixo e largo; em pé, painel alto acima dos botões.
  montar(asp) {
    this.asp = asp; this.cam.aspect = asp; this.cam.updateProjectionMatrix(); this.U.uAsp.value = asp;
    for (const m of [...this.partes.children]) { m.geometry.dispose(); this.partes.remove(m); }
    const H = ALT, W = ALT * asp, pe = asp < 1, topo = pe ? -0.33 * H : -0.44 * H, larg = pe ? W * 1.9 : Math.min(W * 1.12, H * 1.92), alt = larg / 4, m = larg / 2 + H * 0.03;
    const peca = (pts, z, prof, bis) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelThickness: bis, bevelSize: bis, bevelSegments: 2 }); g.translate(0, 0, z); return g; };
    const casco = [], neon = [], B = -H * 1.3, X = W * 1.3;
    const fio = (a, b, e = 0.0035) => { const dx = b[0] - a[0], dy = b[1] - a[1], g = new THREE.BoxGeometry(Math.hypot(dx, dy), e, e); g.rotateZ(Math.atan2(dy, dx)); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.93); neon.push(g); };
    if (P.cabMoldura) {
      // painel: mesa central alta, ombros em rampa
      const om = topo - H * (pe ? 0.10 : 0.09), lx = Math.min(m + H * 0.13, X * 0.98);
      casco.push(peca([[-X, B], [X, B], [X, om], [lx, om], [m, topo], [-m, topo], [-lx, om], [-X, om]], -1.02, 0.06, 0.012));
      fio([-m, topo + 0.012], [m, topo + 0.012]); if (!pe) { fio([m, topo + 0.012], [lx, om + 0.012]); fio([-m, topo + 0.012], [-lx, om + 0.012]); fio([lx, om + 0.012], [X, om + 0.012]); fio([-lx, om + 0.012], [-X, om + 0.012]); }
      // colunas e arco do vidro
      for (const l of [-1, 1]) {
        const e = pe ? 0.10 : 0.17, a = [l * W * 1.02, om], b = [l * W * (1 - e * 0.10), om], c2 = [l * W * (pe ? 0.99 : 0.93), H * 0.42], d = [l * W * (pe ? 0.80 : 0.74), H * 1.02], f = [l * W * 1.2, H * 1.1];
        casco.push(peca(l < 0 ? [a, b, c2, d, f] : [f, d, c2, b, a], -1.0, 0.03, 0.008)); fio([c2[0] - l * 0.012, c2[1]], [d[0] - l * 0.012, d[1]], 0.0028); fio([b[0] - l * 0.010, b[1]], [c2[0] - l * 0.012, c2[1]], 0.0028);
      }
    }
    const junta = gs => { const p = [], n = []; for (const g0 of gs) { const g = g0.index ? g0.toNonIndexed() : g0; for (const v of g.attributes.position.array) p.push(v); for (const v of g.attributes.normal.array) n.push(v); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return g; };
    const por = (g, mt, o) => { const x = new THREE.Mesh(g, mt); x.renderOrder = o; x.frustumCulled = false; this.partes.add(x); return x; };
    if (casco.length) { por(junta(casco), this.mCasco, 1); por(junta(neon), this.mNeon, 2); }
    if (P.cabPainel) { const g = new THREE.PlaneGeometry(larg * 0.9, alt * 0.9); g.translate(0, topo - H * 0.035 - alt * 0.45, -0.9); por(g, this.mTela, 4); }
    { const g = new THREE.PlaneGeometry(2 * W, 2 * H); g.translate(0, 0, -1); por(g, this.mVidro, 3); }
    this.chave = `${P.cabMoldura}${P.cabPainel}`;
  }
  acender() { this.liga = 0; }
  // Lê a simulação, nunca muda nada nela.
  quadro(S, dt, { pal, tiro, rolC, asp, calmo, curva, t }) {
    if (Math.abs(asp - this.asp) > 0.004 || this.chave !== `${P.cabMoldura}${P.cabPainel}`) this.montar(asp);
    const U = this.U, k = Math.min(1, dt * 8); this.liga = Math.min(1, this.liga + dt / 1.1); this.erro = Math.max(0, this.erro - dt * 2.2); this.fogo += ((S.feixe || S.tiros.length && S.tiros.some(q => q.d - S.s < 6) ? 1 : 0) - this.fogo) * Math.min(1, dt * 18);
    this.v += (Math.min(1, S.v / (P.velBase * 2.2)) - this.v) * k; this.esc += (S.escudo / Math.max(1, S.f.escudo) - this.esc) * k;
    U.uTime.value = t; U.uLiga.value = this.liga; U.uErro.value = calmo ? 0 : this.erro; U.uFogo.value = this.fogo; U.uVel.value = this.v; U.uEscudo.value = this.esc; U.uCalor.value = S.calor; U.uCurva.value = curva; U.uForca.value = P.cabBrilho * 0.62;
    U.uGiro.value = Math.max(-0.6, Math.min(0.6, S.om / S.f.giroMax * 0.5)); U.uLuz.value.copy(pal[0]); U.uLuz2.value.copy(pal[1]); U.uAnel.value = calmo ? 0.1 : S.s / 28; U.uCor.value.set(P.corCabine); U.uTiro.value.copy(tiro); U.uFio.value.copy(tiro).lerp(pal[0], 0.2).multiplyScalar(1.15);
    this.relogio -= dt; if (P.cabPainel && (this.relogio <= 0 || !dt)) { this.relogio = 1 / 15; this.pintar(S, tiro, rolC); }
  }
  pintar(S, tiro, rolC) {
    const x = this.x, cor = P.corCabine, tc = '#' + tiro.getHexString(), F = (p, s) => `${p} ${s}px Saira, system-ui, sans-serif`; x.clearRect(0, 0, Q, A);
    const caixa = (a, b, l, h, c = 26) => { x.beginPath(); x.moveTo(a + c, b); x.lineTo(a + l, b); x.lineTo(a + l, b + h - c); x.lineTo(a + l - c, b + h); x.lineTo(a, b + h); x.lineTo(a, b + c); x.closePath(); x.fillStyle = 'rgba(4,14,34,.86)'; x.fill(); x.lineWidth = 3; x.strokeStyle = cor; x.globalAlpha = 0.7; x.stroke(); x.globalAlpha = 1; };
    const txt = (s, a, b, f, c = TINTA, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.fillText(s, a, b); };
    // velocidade e marcha
    caixa(6, 8, 366, 240); txt('VELOCIDADE', 38, 58, F(600, 42), cor); txt(String(Math.round(S.v * 10)), 32, 160, F(700, 112)); txt('km/s', 356, 160, F(600, 42), cor, 'right');
    for (let i = 1; i <= P.marchas; i++) { const l = 316 / P.marchas; x.fillStyle = i <= S.marcha ? MARCHA[i - 1] : 'rgba(150,190,255,.18)'; x.fillRect(32 + (i - 1) * l, 218 - 6 - i * 34 / P.marchas, l - 8, 14 + i * 34 / P.marchas); }
    // laser e escudo
    const qz = S.quente; caixa(652, 8, 366, 240); const kb = S.nova > 0 ? 1 : S.energia / S.bat, cb = S.nova > 0 ? P.corNova : kb < P.lumeBaixa ? '#ff5a4a' : P.corIon, vz = 'rgba(150,190,255,.18)';
    txt(S.apagao ? 'SEM CARGA' : 'BATERIA', 684, 50, F(600, 36), S.apagao ? '#ff6a5c' : cor); txt(S.nova > 0 ? 'LIVRE' : Math.round(kb * 100) + '%', 994, 50, F(700, 38), cb, 'right'); for (let i = 0; i < 16; i++) { x.fillStyle = i / 16 < kb ? cb : vz; x.fillRect(678 + i * 20, 62, 14, 34); }
    txt(qz ? 'QUENTE' : 'LASER', 684, 146, F(600, 36), qz ? '#ff6a5c' : cor); for (let i = 0; i < 8; i++) { x.fillStyle = i / 8 < S.calor ? (i > 5 || qz ? '#ff4a3c' : tc) : vz; x.fillRect(838 + i * 20, 116, 14, 34); }
    txt('ESCUDO', 684, 212, F(600, 36), cor); const n = Math.max(1, S.f.escudo), le = 156 / n; for (let i = 0; i < n; i++) { x.fillStyle = i < S.escudo ? P.corEscudo : vz; x.fillRect(838 + i * le, 182, le - 6, 34); if (i === S.escudo && S.refazE > 0) { x.fillStyle = P.corEscudo; x.globalAlpha = 0.55; x.fillRect(838 + i * le, 182, (le - 6) * S.refazE, 34); x.globalAlpha = 1; } }
    // radar: o túnel visto de frente. A nave fica embaixo; o anel de fora é o obstáculo mais perto.
    const cx = 512, cy = 128, R0 = 114; x.fillStyle = 'rgba(4,14,34,.9)'; x.beginPath(); x.arc(cx, cy, R0 + 8, 0, 7); x.fill(); x.strokeStyle = cor; x.lineWidth = 3; x.stroke(); x.lineWidth = 1.5; x.globalAlpha = 0.3; for (const r of [0.33, 0.66]) { x.beginPath(); x.arc(cx, cy, R0 * r, 0, 7); x.stroke(); } x.globalAlpha = 1;
    const alc = 130, raio = z => 16 + (R0 - 20) * Math.pow(1 - z / alc, 1.6), ang = th => Math.PI / 2 - (th - rolC);
    for (let i = Math.max(0, S.io - 1); i < S.obs.length; i++) { const o = S.obs[i], z = o.d - S.s; if (z < 0) continue; if (z > alc) break; const r = raio(z), g = giroObs(o, S.t); x.lineWidth = 5 + 9 * (1 - z / alc); x.globalAlpha = 0.35 + 0.65 * (1 - z / alc); x.strokeStyle = '#ff4f6d'; for (const a of o.arcos) { x.beginPath(); x.arc(cx, cy, r, ang(g + a.c + a.h), ang(g + a.c - a.h)); x.stroke(); } }
    for (let i = Math.max(0, S.ia - 1); i < S.alvos.length; i++) { const q = S.alvos[i], z = q.d - S.s; if (z < 0 || !q.vivo) continue; if (z > alc) break; const r = raio(z), a = ang(q.th); x.globalAlpha = 1; x.fillStyle = tc; x.beginPath(); x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 7, 0, 7); x.fill(); }
    x.globalAlpha = 1; { const a = ang(S.th), r = R0 - 2; x.fillStyle = TINTA; x.beginPath(); for (const [d, k] of [[0, -22], [0.13, 4], [-0.13, 4]]) x.lineTo(cx + Math.cos(a + d) * (r + k), cy + Math.sin(a + d) * (r + k)); x.fill(); }
    this.tela.needsUpdate = true;
  }
}
