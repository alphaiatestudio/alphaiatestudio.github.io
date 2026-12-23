// Desenho do túnel (base: motor "Luz de Plano" da 0.6). Um cilindro que rola por shader, obstáculos instanciados e a nave em terceira pessoa.
import { TUNEL } from './dados.js';
import { TIPOS } from './galaxia.js';
import { giroObs } from './travessia.js';
import { ambiente, criarNave } from './naves3d.js';
import { P } from './parametros.js';
import { anguloAlvo } from './laser.js';
import { Cabine } from './cabine.js';
const R = TUNEL.R, COMP = 150;
const col = h => new THREE.Color(h);
const DOBRA = `uniform vec2 uBend; vec4 dobra(vec4 mv) { mv.xy += uBend * mv.z * mv.z; return mv; }`;

const tunelVS = `${DOBRA}
  varying float vZ, vD; varying vec2 vP;
  void main() { vP = position.xy; vZ = position.z; vec4 mv = dobra(modelViewMatrix * vec4(position, 1.)); vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
// Três texturas de parede. Cada uma é uma variante do mesmo material (TEX), então só a escolhida custa.
export const TEXTURAS = [['placas', 'Placas'], ['colmeia', 'Colmeia'], ['plasma', 'Plasma']];
const tunelFS = `precision highp float;
  uniform float uS, uTime, uFog, uCalma; uniform vec3 uFundo, uPal[4], uPar[3]; uniform vec4 uK; varying float vZ, vD; varying vec2 vP;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  vec3 pal(float i) { i = mod(i, 4.); return i < 1. ? uPal[0] : i < 2. ? uPal[1] : i < 3. ? uPal[2] : uPal[3]; }
  vec3 parede(float onda) { onda = mod(onda, 3.); float ki = floor(onda), kf = smoothstep(.35, .65, fract(onda)); vec3 a = ki < 1. ? uPar[0] : ki < 2. ? uPar[1] : uPar[2], b = ki < 1. ? uPar[1] : ki < 2. ? uPar[2] : uPar[0]; return mix(a, b, kf); }
  vec3 fundo(vec3 tinta) { return mix(vec3(.035, .045, .10), tinta * .36, min(uK.x, 1.)) * max(1., uK.x); }
  #if TEX == 2
  // ruído que fecha em volta do túnel: px é quantas células cabem na volta
  float ru(vec2 p, float px) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); float a = mod(i.x, px), b = mod(i.x + 1., px), y = mod(i.y, 1024.), z = mod(i.y + 1., 1024.); return mix(mix(hash(vec2(a, y)), hash(vec2(b, y)), f.x), mix(hash(vec2(a, z)), hash(vec2(b, z)), f.x), f.y); }
  #endif
  void main() {
    float volta = atan(vP.x, -vP.y) / 6.2831853 + .5, w = uS - vZ, luz = exp(-vD * .02), forca = 1.; vec3 c;
  #if TEX == 0
    float ax = volta * 36., cel = floor(ax), fx = fract(ax), zc = w / 7., cz = floor(zc), fz = fract(zc), h = hash(vec2(mod(cel, 36.), mod(cz, 512.)));
    float wa = max(fwidth(ax), .001), wb = max(fwidth(zc), .001); if (wa > 2.) wa = .02;
    float junta = max(1. - smoothstep(0., .035 + wa * 1.4, min(fx, 1. - fx)), 1. - smoothstep(0., .025 + wb * 1.4, min(fz, 1. - fz)));
    // a cor passeia em volta e ao longo do túnel, com ladrilhos de cores vizinhas
    vec3 base = fundo(parede((volta - .5) * 3. + w * .014 * uK.w + (h - .5) * .7 + 3.));
    c = base * (.5 + .8 * h) * (.42 + 1.35 * luz); c = mix(c, base * .16, junta * .9);
    // filetes de plasma: cada linha tem a sua cor
    float faixa = step(mod(cel, 6.), .5), nucleo = faixa * (1. - smoothstep(.06, .06 + wa * 1.6, abs(fx - .5))), pulso = .5 + .5 * sin(w * .11 - uTime * 2.4 * uCalma);
    vec3 cf = pal(floor(cel / 6.) + floor(w * .02 * uK.w));
    c += (cf * nucleo * (.35 + .75 * pulso * pulso) + cf * faixa * exp(-abs(fx - .5) * 6.) * .12 * (.5 + pulso)) * uK.y;
  #elif TEX == 1
    // colmeia: células de vidro com borda de luz; algumas acendem e apagam
    vec2 p = vec2(volta * 24., w * YHEX), rr = vec2(1., 1.7320508), hh = rr * .5, ga = mod(p, rr) - hh, gb = mod(p - hh, rr) - hh, g = dot(ga, ga) < dot(gb, gb) ? ga : gb, id = p - g;
    id = vec2(mod(floor(id.x * 2. + .5), 48.), mod(floor(id.y / hh.y + .5), 4096.)); float h = hash(id), h2 = hash(id + 17.3); vec2 b = abs(g); float d = .5 - max(b.x, b.x * .5 + b.y * .8660254), e = max(fwidth(p.y), .001);
    vec3 base = fundo(parede((volta - .5) * 3. + w * .014 * uK.w + (h - .5) * .9 + 3.)); float relevo = .55 + 1.1 * smoothstep(.0, .5, d) + .5 * dot(g, vec2(.5, .8));
    c = base * (.45 + .75 * h) * relevo * (.42 + 1.35 * luz);
    vec3 cb = pal(floor(volta * 4. + w * .012 * uK.w + h * .8)); float onda = .5 + .5 * sin(w * .16 - uTime * 2.6 * uCalma + h * 1.5), fio = (1. - smoothstep(.018, .018 + e * 1.5, d)) / (1. + e * 6.);
    c = mix(c, base * .12, 1. - smoothstep(.05, .05 + e * 1.5, d)); c += cb * (fio * (.22 + .85 * onda * onda) + exp(-d * 16.) * .10 * onda) * uK.y;
    float acesa = smoothstep(.86, .9, h2) * (.35 + .65 * (.5 + .5 * sin(uTime * (1. + 2. * h) * uCalma + h * 40.))); c += pal(h * 4.) * acesa * smoothstep(.06, .2, d) * .42 * uK.y;
  #else
    // plasma: parede líquida, com veios de luz que escorrem e se torcem
    float tt = uTime * .35 * uCalma, x = volta * 8.; vec2 q = vec2(x + w * .03, w * .11);
    float n1 = ru(q + vec2(0., -tt), 8.), n2 = ru(vec2(q.x * 2., q.y * 2. + tt * .8) + vec2(n1 * 2., n1 * 1.6), 16.), n3 = ru(vec2(q.x * 4., q.y * 3.2 - tt) + n2 * 2.6, 32.);
    float m = n1 * .5 + n2 * .33 + n3 * .17, v1 = 1. - abs(n2 * 2. - 1.), v2 = 1. - abs((n1 * .6 + n3 * .4) * 2. - 1.); v1 = pow(v1, 9.); v2 = pow(v2, 14.);
    vec3 base = fundo(parede((volta - .5) * 3. + w * .012 * uK.w + m * 1.8 + 3.)); c = base * (.25 + 1.7 * m * m) * (.42 + 1.35 * luz);
    c += (pal(volta * 4. + n1 * 2. + w * .01 * uK.w) * v1 * .62 + pal(volta * 4. + 2. + n3) * v2 * .55) * (.35 + .9 * n3) * uK.y; forca = .7;
  #endif
    // anéis de luz: dão a sensação de velocidade e trocam de cor um a um
    float an = 14. - abs(fract(w / 28.) - .5) * 28., qi = floor(w / 28. + .5); vec3 ca = mod(qi, 2.) < .5 ? uPal[0] : pal(qi * .5 + 1.);
    c += (ca * (1. - smoothstep(.10, .24 + fwidth(w) * 1.2, an)) * .9 + ca * exp(-an * .9) * .18) * uK.z * forca;
    float f = exp(-pow(vD * uFog, 2.));
    gl_FragColor = vec4(mix(uFundo, c, f), 1.);
  }`;
const YHEX = Math.round(14336 * 24 / (2 * Math.PI * R * 1.08) / 1.7320508) * 1.7320508 / 14336; // hexágonos regulares e sem emenda quando a conta recomeça
const obsVS = `${DOBRA}
  attribute vec2 aFx; attribute vec3 aCor; varying vec3 vN, vV, vL, vC; varying float vD; varying vec2 vFx;
  void main() { vec4 mv = dobra(modelViewMatrix * instanceMatrix * vec4(position, 1.)); vD = -mv.z; vL = position; vFx = aFx; vC = aCor; vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const obsFS = `precision highp float; uniform vec3 uFundo; uniform float uFog, uTime; varying vec3 vN, vV, vL, vC; varying float vD; varying vec2 vFx;
  void main() {
    float fr = abs(dot(normalize(vN), vV)), borda = pow(1. - fr, 1.8);
    vec3 c = vC * (.30 + .62 * fr) * (1. + .55 * exp(-vD * .06));
    c += mix(vC, vec3(1.), .55) * (borda * .75 + .05 + .05 * sin(uTime * 2. + vFx.x * 6.3));
    c = mix(c, vec3(1.), vFx.y * .6);
    gl_FragColor = vec4(mix(uFundo, c, exp(-pow(vD * uFog * .85, 2.))), 1.);
  }`;
const luzFS = `precision highp float; uniform float uFog, uGanho; varying float vD; varying vec3 vL, vN, vV, vC; varying vec2 vFx;
  void main() { gl_FragColor = vec4(vC * uGanho * exp(-pow(vD * uFog, 2.)) * smoothstep(1., 5., vD) * (1. + vFx.y), 1.); }`;

function cunha(r0, r1, meia, prof) { // fatia de pizza apontando para o chão (-y), raio 1
  const p = [], q = (r, s, z) => [Math.sin(s * meia) * r, -Math.cos(s * meia) * r, z], z = prof / 2;
  const f = (a, b, c, d) => p.push(...a, ...b, ...c, ...a, ...c, ...d);
  f(q(r0, -1, z), q(r1, -1, z), q(r1, 1, z), q(r0, 1, z)); f(q(r0, 1, -z), q(r1, 1, -z), q(r1, -1, -z), q(r0, -1, -z));
  f(q(r0, 1, z), q(r1, 1, z), q(r1, 1, -z), q(r0, 1, -z)); f(q(r0, -1, -z), q(r1, -1, -z), q(r1, -1, z), q(r0, -1, z)); f(q(r0, -1, -z), q(r0, -1, z), q(r0, 1, z), q(r0, 1, -z));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
}

// Junta peças simples numa geometria só (um desenho por tipo de alvo).
function junta(gs) { const p = [], q = []; for (const g0 of gs) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); q.push(...g.attributes.normal.array); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q, 3)); return g; }
// Quatro cantos de mira, para marcar alvos vistos da cabine.
function colchetes() { const l = []; for (const x of [-1, 1]) for (const y of [-1, 1]) l.push(new THREE.BoxGeometry(0.5, 0.07, 0.02).translate(x * 0.78, y, 0), new THREE.BoxGeometry(0.07, 0.5, 0.02).translate(x, y * 0.78, 0)); return junta(l); }
// Itens: cada um tem silhueta própria, para reconhecer sem depender da cor.
function chapa(pts, prof = 0.34) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 1 }); g.translate(0, 0, -prof / 2); return g; }
const roda = (n, f) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI + Math.PI / 2, r = f(i); return [Math.cos(a) * r, Math.sin(a) * r]; });
const RAIO = [[0.15, 1], [-0.62, -0.12], [-0.08, -0.12], [-0.2, -1], [0.62, 0.2], [0.08, 0.2], [0.42, 1]];
function pedra() { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.86 + 0.24 * Math.sin(x * 5.1 + y * 3.7) * Math.cos(z * 4.3 - y * 2.2); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; }
function ourico() { const l = [new THREE.IcosahedronGeometry(0.62, 1)]; for (const v of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0], [-0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, -0.7, 0]]) { const g = new THREE.ConeGeometry(0.14, 0.6, 4); g.translate(0, 0.85, 0); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...v).normalize()))); l.push(g); } return junta(l); }

const NP = 4096; // partículas: um único desenho; quem anima é a placa de vídeo
const ptcVS = `${DOBRA}
  attribute vec3 aV; attribute vec4 aD; attribute vec3 aCor; uniform float uT, uTam, uAlt; varying vec3 vC; varying float vK, vG, vF;
  void main() {
    float k = (uT - aD.x) / aD.y; vK = k; vC = aCor; vF = aD.w;
    if (k < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
    float t = uT - aD.x, a = (1. - exp(-1.7 * t)) / 1.7; vec4 mv = dobra(modelViewMatrix * vec4(position + aV * a + vec3(0., 0., t * t * 2.), 1.));
    vG = aD.z * 6.283 + t * (3. + 9. * aD.z); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uTam * uAlt * (.35 + aD.z) * (aD.w > .5 ? 1.5 : .8) * (1. - .55 * k) * (.45 + .55 * smoothstep(0., .12, k)) / max(.6, -mv.z), 1., uAlt * .075);
  }`;
const ptcFS = `precision highp float; varying vec3 vC; varying float vK, vG, vF;
  void main() {
    vec2 q = gl_PointCoord * 2. - 1.; float a;
    if (vF > .5) { // caco: triângulo que gira e pisca ao virar
      float c = cos(vG), s = sin(vG); q = mat2(c, -s, s, c) * q; q.x /= .35 + .65 * abs(cos(vG * 1.3)); float d = max(abs(q.x) * .866 + q.y * .5, -q.y); if (d > .5) discard; a = d > .36 ? 1.25 : .55 + .5 * abs(sin(vG));
    } else a = exp(-dot(q, q) * 4.5) * 1.5;
    // cacos cobrem o que está atrás; faíscas somam luz
    float f = 1. - vK, op = min(1., f * 1.6); gl_FragColor = vF > .5 ? vec4(vC * min(a, 1.15) * op, op * .8) : vec4(vC * a * f * .6, 0.);
  }`;

export class Tunel {
  constructor(cv) {
    this.cv = cv; this.renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); this.renderer.info.autoReset = false; // o quadro soma túnel e cabine
    this.renderer.outputEncoding = THREE.sRGBEncoding; this.renderer.setClearColor(0x050816, 1);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(62, 1, 0.1, 220); ambiente(this.renderer, this.scene);
    this.prMax = 2; this.pr = Math.min(devicePixelRatio || 1, 2); this.t = 0; this.calmo = false; this.cabine = false; this.rolC = 0; this.tremor = 0; this.fov = 62;
    this.U = { uBend: { value: new THREE.Vector2() }, uFog: { value: 0.013 }, uFundo: { value: col(0x070b1a) }, uTime: { value: 0 }, uCor: { value: col(0x3cf0b0) } };
    this.pal = [0, 1, 2, 3].map(() => col(0x3cf0b0)); this.par = [0, 1, 2].map(() => col(0x0a8f86)); this.cache = {}; this.versao = 0;
    const g = new THREE.CylinderGeometry(R * 1.08, R * 1.08, COMP, 72, 60, true); g.rotateX(Math.PI / 2); g.translate(0, 0, -COMP / 2 + 12);
    this.parede = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: tunelVS, fragmentShader: tunelFS, defines: { TEX: 0, YHEX: YHEX.toFixed(7) }, extensions: { derivatives: true }, side: THREE.BackSide, uniforms: { ...this.U, uS: { value: 0 }, uCalma: { value: 1 }, uPal: { value: this.pal }, uPar: { value: this.par }, uK: { value: new THREE.Vector4(1, 1, 1, 0.35) } } })); this.parede.frustumCulled = false; this.scene.add(this.parede);
    // luz do outro lado
    this.luz = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...this.U, uF: { value: 0 } },
      vertexShader: `${DOBRA} varying vec2 q; void main() { q = uv * 2. - 1.; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(position, 1.)); }`,
      fragmentShader: `precision highp float; varying vec2 q; uniform vec3 uCor; uniform float uF; void main() { float r = length(q); vec3 c = mix(uCor, vec3(1.), .5 + .5 * uF); gl_FragColor = vec4(c * (exp(-r * r * 7.) * (.35 + uF) + exp(-r * r * 50.) * (.6 + 2. * uF)) * smoothstep(1., .7, r), 1.); }` }));
    this.luz.position.z = -128; this.luz.scale.set(46, 46, 1); this.luz.frustumCulled = false; this.scene.add(this.luz);
    const mat = () => new THREE.ShaderMaterial({ vertexShader: obsVS, fragmentShader: obsFS, side: THREE.DoubleSide, uniforms: { ...this.U } });
    const brilho = k => new THREE.ShaderMaterial({ vertexShader: obsVS, fragmentShader: luzFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...this.U, uGanho: { value: k } } });
    const cristal = new THREE.OctahedronGeometry(1, 0); cristal.scale(0.5, 1.5, 0.5);
    const raiz = new THREE.CylinderGeometry(0.42, 0.09, 1, 7, 6); { const p = raiz.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + Math.sin(y * 5) * 0.12); } raiz.rotateZ(Math.PI); raiz.translate(0, -0.5, 0); raiz.computeVertexNormals(); }
    this.m = {
      cristais: this.lote(cristal, mat(), 420), portao: this.lote(cunha(0.14, 1.06, 3.8 * Math.PI / 180, 0.12), mat(), 420),
      raizes: this.lote(raiz, mat(), 60), coral: this.lote(new THREE.IcosahedronGeometry(1, 1), mat(), 260),
      vao: this.lote(cunha(0.9, 1.04, 3.8 * Math.PI / 180, 0.05), brilho(0.34), 160), gotas: this.lote(new THREE.OctahedronGeometry(0.24, 0), brilho(0.62), 90),
      asteroide: this.lote(pedra(), mat(), 40), drone: this.lote(junta([new THREE.OctahedronGeometry(0.5, 0), new THREE.TorusGeometry(0.95, 0.13, 5, 14), new THREE.BoxGeometry(2.1, 0.12, 0.2)]), mat(), 40),
      mina: this.lote(ourico(), mat(), 40), capsula: this.lote(junta([new THREE.SphereGeometry(0.55, 10, 7), new THREE.TorusGeometry(0.95, 0.09, 5, 20), new THREE.BoxGeometry(0.24, 0.9, 1.2), new THREE.BoxGeometry(0.9, 0.24, 1.2)]), mat(), 40),
      sentinela: this.lote(junta([new THREE.OctahedronGeometry(0.75, 0), new THREE.TorusGeometry(1.15, 0.12, 4, 6), new THREE.ConeGeometry(0.2, 0.9, 4).translate(0, 1.3, 0), new THREE.ConeGeometry(0.2, 0.9, 4).rotateZ(Math.PI).translate(0, -1.3, 0), new THREE.ConeGeometry(0.2, 0.9, 4).rotateZ(-Math.PI / 2).translate(1.3, 0, 0), new THREE.ConeGeometry(0.2, 0.9, 4).rotateZ(Math.PI / 2).translate(-1.3, 0, 0)]), mat(), 20),
      ion: this.lote(chapa(RAIO), mat(), 60), escama: this.lote(junta([chapa(roda(6, () => 0.72)), chapa(roda(6, () => 1)).scale(1, 1, 0.3)]), mat(), 20), prisma: this.lote(junta([new THREE.OctahedronGeometry(0.62, 0).scale(1, 1.6, 1), chapa(roda(3, () => 1.15)).scale(1, 1, 0.22).translate(0, -0.05, -0.3)]), mat(), 20), nova: this.lote(chapa(roda(10, i => (i % 2 ? 0.5 : 1.1))), mat(), 20),
      mira: this.lote(colchetes(), brilho(0.8), 40),
      tiros: this.lote(new THREE.OctahedronGeometry(1, 0), brilho(1), 160),
    };
    // partículas
    const pg = new THREE.BufferGeometry(), dy = (k, d) => { const at = new THREE.BufferAttribute(new Float32Array(NP * k), k); at.setUsage(THREE.DynamicDrawUsage); pg.setAttribute(d, at); return at; };
    this.pt = { p: dy(3, 'position'), v: dy(3, 'aV'), d: dy(4, 'aD'), c: dy(3, 'aCor'), i: 0, ate: 0 }; this.pt.d.array.fill(-99);
    this.ptc = new THREE.Points(pg, new THREE.ShaderMaterial({ vertexShader: ptcVS, fragmentShader: ptcFS, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...this.U, uT: { value: 0 }, uTam: { value: 1 }, uAlt: { value: 400 } } })); this.ptc.frustumCulled = false; this.ptc.visible = false; this.scene.add(this.ptc);
    // riscos de velocidade
    const rg = new THREE.BufferGeometry(), ra = new Float32Array(400 * 2 * 4), rp = new Float32Array(400 * 2 * 3); for (let i = 0; i < 400; i++) { const a = Math.random() * 6.283, z = Math.random(), r = 0.5 + Math.random() * 0.45, k = (Math.random() * 4) | 0; ra.set([a, z, r, k, a, z, r, k + 0.5], i * 8); }
    rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setAttribute('aR', new THREE.BufferAttribute(ra, 4));
    this.risco = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...this.U, uPal: { value: this.pal }, uAnda: { value: 0 }, uComp: { value: 1 } },
      vertexShader: `${DOBRA} attribute vec4 aR; uniform float uAnda, uComp; uniform vec3 uPal[4]; varying vec3 vC; void main() { float k = floor(aR.w), fim = fract(aR.w) * 2., z = mod(aR.y * 130. + uAnda, 130.) - 124. - fim * uComp; vC = (k < 1. ? uPal[0] : k < 2. ? uPal[1] : k < 3. ? uPal[2] : uPal[3]) * (1. - fim) * smoothstep(-124., -70., z) * .8; gl_Position = projectionMatrix * dobra(modelViewMatrix * vec4(sin(aR.x) * aR.z * ${R}., -cos(aR.x) * aR.z * ${R}., z, 1.)); }`,
      fragmentShader: 'precision highp float; varying vec3 vC; void main() { gl_FragColor = vec4(vC, 1.); }' })); this.risco.frustumCulled = false; this.scene.add(this.risco); this.anda = 0;
    // feixe contínuo
    const fg = new THREE.CylinderGeometry(1, 1, 1, 8, 40, true); fg.rotateX(Math.PI / 2); fg.translate(0, 0, -0.5);
    this.feixe = new THREE.Mesh(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...this.U, uC: { value: col(0xffffff) } },
      vertexShader: `${DOBRA} varying float vZ, vF; void main() { vZ = -position.z; vec4 mv = modelViewMatrix * vec4(position, 1.); vec3 nn = normalize(normalMatrix * normal); vF = abs(dot(nn, normalize(-mv.xyz))); gl_Position = projectionMatrix * dobra(mv); }`,
      fragmentShader: 'precision highp float; uniform vec3 uC; uniform float uTime; varying float vZ, vF; void main() { float p = .75 + .25 * sin(vZ * 70. - uTime * 42.); gl_FragColor = vec4(mix(uC, vec3(1.), pow(vF, 3.) * .8) * p * (.25 + vF), 1.); }' })); this.feixe.frustumCulled = false; this.feixe.visible = false; this.scene.add(this.feixe);
    this.tiro = col(0xff4fd8); this.nave = null; this.cab = new Cabine(); this.porta = new THREE.Group(); this.scene.add(this.porta); this.resize();
  }
  lote(g, m, cap) {
    const i = new THREE.InstancedMesh(g, m, cap), fx = new THREE.InstancedBufferAttribute(new Float32Array(cap * 2), 2); i.instanceMatrix.setUsage(THREE.DynamicDrawUsage); fx.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aFx', fx); const cor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); cor.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aCor', cor);
    i.frustumCulled = false; i.count = 0; this.scene.add(i); return { i, fx, cor, n: 0, cap };
  }
  // Coloca uma peça no ângulo th, raio r, com escala e giro próprio.
  por(L, cor, th, r, z, sx, sy, sz, gira = 0, sem = 0, golpe = 0) {
    if (L.n >= L.cap) return; const c = Math.cos(th + gira), s = Math.sin(th + gira), a = L.i.instanceMatrix.array, o = L.n * 16;
    a[o] = c * sx; a[o + 1] = s * sx; a[o + 2] = 0; a[o + 3] = 0; a[o + 4] = -s * sy; a[o + 5] = c * sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = 0; a[o + 9] = 0; a[o + 10] = sz; a[o + 11] = 0;
    a[o + 12] = Math.sin(th) * r; a[o + 13] = -Math.cos(th) * r; a[o + 14] = z; a[o + 15] = 1; L.fx.array[L.n * 2] = sem; L.fx.array[L.n * 2 + 1] = golpe; L.cor.array[L.n * 3] = cor.r; L.cor.array[L.n * 3 + 1] = cor.g; L.cor.array[L.n * 3 + 2] = cor.b; L.n++;
  }
  // Cor da tabela, já com o giro de matiz e a intensidade da Oficina.
  cor(id) {
    const k = P[id] + P.matiz + '|' + P.satura; let x = this.cache[id]; if (x && x.k === k) return x.c;
    x = this.cache[id] = { k, c: (x && x.c) || col(0) }; x.c.set(P[id]); const h = { h: 0, s: 0, l: 0 }; x.c.getHSL(h); x.c.setHSL((h.h + P.matiz / 360 + 1) % 1, Math.min(1, h.s * P.satura), h.l); return x.c;
  }
  // Solta partículas. f(i) devolve [x, y, z, vx, vy, vz, cor]. Lado do caco é sorteado pela tabela.
  soltar(n, vida, f, cacos = P.ptcCaco) {
    n = Math.min(NP, Math.round(n * (this.calmo ? 0.5 : 1))); if (!n) return; const t = this.pt;
    for (let i = 0; i < n; i++) { const j = t.i, a = f(i), vd = vida * P.ptcVida * (0.5 + Math.random() * 0.7); t.i = (j + 1) % NP; t.p.array.set([a[0], a[1], a[2]], j * 3); t.v.array.set([a[3] * P.ptcVel, a[4] * P.ptcVel, a[5] * P.ptcVel], j * 3); t.d.array.set([this.t + (a[7] || 0), vd, Math.random(), Math.random() < cacos ? 1 : 0], j * 4); t.c.array.set([a[6].r, a[6].g, a[6].b], j * 3); }
    for (const k of ['p', 'v', 'd', 'c']) t[k].needsUpdate = true; t.ate = Math.max(t.ate, this.t + vida * P.ptcVida * 1.2 + 0.5);
  }
  // O escudo inteiro vira cacos: nascem na casca, voam para fora e a onda corre da frente para trás.
  quebrarEscudo(S, n = P.ptcQuebra) {
    const cs = P.ptcArco ? [this.cor('corEscudo'), this.cor('corEscudo'), ...this.pal, this.cor('obst_1')] : [this.cor('corEscudo')], b = (this.nave ? this.nave.raio : [4, 2, 4]).map(x => x * 0.27 * P.escalaNave), sn = Math.sin(this.porta.rotation.z), cs0 = Math.cos(this.porta.rotation.z);
    this.soltar(n, 1.9, () => { const u = Math.random() * 2 - 1, f = Math.random() * 6.283, q = Math.sqrt(1 - u * u), dx = q * Math.cos(f), dy = q * Math.sin(f), dz = u, v = 1.8 + Math.pow(Math.random(), 2) * 9, x = dx * b[0], y = dy * b[1]; const rx = cs0 * x - sn * y, ry = sn * x + cs0 * y; return [S.x + rx, S.y + ry, dz * b[2], rx * v / b[0] + (Math.random() - 0.5), ry * v / b[1] + (Math.random() - 0.5), dz * v * 0.55 - 1.5, cs[(Math.random() * cs.length) | 0], (1 - dz) * 0.05]; });
  }
  estilhacar(th, r, z, cor, n, forca = 5, vida = 0.9) { const x = Math.sin(th) * r, y = -Math.cos(th) * r, br = this.pal; this.soltar(n, vida, () => { const u = Math.random() * 2 - 1, f = Math.random() * 6.283, q = Math.sqrt(1 - u * u), v = forca * (0.25 + Math.random()); return [x + q * Math.cos(f) * 0.4, y + q * Math.sin(f) * 0.4, z + u * 0.4, q * Math.cos(f) * v, q * Math.sin(f) * v, u * v + this.vz * 0.35, Math.random() < 0.25 ? br[(Math.random() * 4) | 0] : cor]; }); }
  corDe(tipo, id = 0) { const m = { asteroide: 'corAsteroide', drone: 'corDrone', mina: 'corMina', capsula: 'corCapsula', sentinela: 'corSentinela' }[tipo]; return this.cor(m || 'obst_' + (1 + id % 6)); }
  vestir(casco, notas, tiro) { if (tiro) this.tiro.set(tiro); this.quem = casco; if (this.nave) { this.porta.remove(this.nave.grupo); this.nave.descartar(); } this.nave = criarNave(casco, notas); this.nave.grupo.rotation.y = Math.PI; this.nave.grupo.position.z = this.nave.centro; this.porta.add(this.nave.grupo); }
  resize() { const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; this.renderer.setPixelRatio(this.pr); this.renderer.setSize(w, h, false); this.asp = w / h; this.cam.aspect = this.asp; }
  // 'placas', 'colmeia' ou 'plasma'
  texturizar(id) { const k = Math.max(0, TEXTURAS.findIndex(x => x[0] === id)), m = this.parede.material; if (m.defines.TEX !== k) { m.defines.TEX = k; m.needsUpdate = true; } }
  sacudir(f = 1) { this.cab.erro = f; this.tremor = this.calmo ? 0 : f; }
  peca(o) { // sorteio visual fixo de cada obstáculo
    if (o.pecas) return o.pecas; const L = []; let s = (o.sem * 233280) | 0; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (const a of o.arcos) {
      if (o.forma === 'portao') { const n = Math.max(1, Math.round(2 * a.h / 0.1326)); for (let i = 0; i < n; i++) L.push([a.c - a.h + (i + 0.5) * 2 * a.h / n, 0, 0, R, R, 5, 0]); }
      else if (o.forma === 'raizes') L.push([a.c, R * 1.06, 0, 1.5, R * 0.95, 1.5, Math.PI], [a.c + 0.1, R * 1.06, 0.5, 0.9, R * 0.6, 0.9, Math.PI + 0.12], [a.c - 0.1, R * 1.06, -0.5, 0.9, R * 0.5, 0.9, Math.PI - 0.12]);
      else {
        const cr = o.forma === 'cristais';
        for (const [rr, tam] of [[0.95, 1], [0.68, 0.85], [0.42, 0.66], [0.22, 0.42]]) {
          const n = Math.max(1, Math.round(2 * a.h * rr * R / (cr ? 0.85 : 0.95) / tam)), m = Math.max(0, a.h - 0.35 * tam / (rr * R));
          for (let i = 0; i < n; i++) { const k = n === 1 ? 0 : -1 + 2 * i / (n - 1), e = tam * (0.85 + rnd() * 0.35); L.push([a.c + k * m, rr * R, (rnd() - 0.5) * 1.4, cr ? e * 1.05 : e * 0.72, cr ? e * 0.95 : e * 0.66, cr ? e : e * 0.72, cr ? (rnd() - 0.5) * 0.9 : rnd() * 6]); }
        }
      }
    }
    return (o.pecas = L);
  }
  // S = simulação; o = { guia: mostra o caminho livre, dt }
  quadro(S, dt, op = {}) {
    this.t += dt; const T = S.trechos[S.trecho], U = this.U, k = Math.min(1, dt * 1.6), c = this.calmo;
    U.uTime.value = this.t; for (let i = 0; i < 4; i++) this.pal[i].lerp(this.cor(`cor_${T.tipo}_${i + 1}`), k); for (let i = 0; i < 3; i++) this.par[i].lerp(this.cor(`fundo_${T.tipo}_${i + 1}`), k); U.uCor.value.copy(this.pal[0]); this.parede.material.uniforms.uK.value.set(P.parede, P.filetes, P.aneis, P.correCor); this.vz = S.v;
    this._f = this._f || col(0); this._f.copy(this.pal[0]).multiplyScalar(T.tipo === 'nebulosa' ? 0.16 : 0.055); this._f.b += 0.045; U.uFundo.value.lerp(this._f, k);
    U.uFog.value += ((T.tipo === 'nebulosa' ? 0.024 * P.nevoaNeb : 0.0125 * P.nevoa) - U.uFog.value) * k; this.parede.material.uniforms.uS.value = S.s % 14336; this.parede.material.uniforms.uCalma.value = c ? 0.3 : 1;
    const falta = S.total - S.s; this.luz.material.uniforms.uF.value = Math.max(0, 1 - falta / 160); this.luz.position.z = -Math.max(20, Math.min(128, falta + 6));
    // obstáculos e gotas à frente
    for (const n in this.m) this.m[n].n = 0;
    let vistos = 0; const longe = T.tipo === 'nebulosa' ? 95 : 135;
    for (let i = Math.max(0, S.io - 1); i < S.obs.length; i++) {
      const o = S.obs[i], z = S.s - o.d; if (z > 7) continue; if (-z > longe) break;
      if (o.golpe > 0) o.golpe = Math.max(0, o.golpe - dt * 6); const gi = giroObs(o, S.t), L = this.m[o.forma], cor = this.cor('obst_' + (1 + o.id % 6)), cor2 = this.cor('obst_' + (1 + (o.id + 1) % 6)), dois = o.forma !== 'portao'; let np = 0; for (const p of this.peca(o)) this.por(L, dois ? ((np++ * 7) % 5 < 2 ? cor2 : cor) : ((np++ >> 2) & 1 ? cor2 : cor), gi + p[0], p[1], z + p[2], p[3], p[4], p[5], p[6], o.sem, o.bateu ? 1 : (o.golpe || 0));
      if (op.guia && z < 0 && vistos++ < 3) { const n = Math.max(2, Math.round(2 * o.livre / 0.1326)); for (let q = 0; q < n; q++) this.por(this.m.vao, this.cor('corGuia'), gi - o.livre + (q + 0.5) * 2 * o.livre / n, 0, z + 0.4, R, R, 5); }
    }
    for (let i = Math.max(0, S.ig - 1); i < S.gotas.length; i++) { const q = S.gotas[i], z = S.s - q.d; if (z > 2 || !q.on) continue; if (-z > longe) break; this.por(this.m.gotas, this.cor('corGota'), q.th, R * TUNEL.voo, z, 1, 1.3, 1, this.t * (c ? 0 : 1.5)); }
    for (let i = Math.max(0, S.ia - 1); i < S.alvos.length; i++) {
      const q = S.alvos[i], z = S.s - q.d; if (z > 5 || !q.vivo) continue; if (-z > longe) break; if (q.golpe > 0) q.golpe = Math.max(0, q.golpe - dt * 6);
      const e = q.h * R * TUNEL.voo * (q.tipo === 'asteroide' || q.tipo === 'mina' ? 1.15 : 0.95) * (1 + (q.tipo === 'mina' ? 0.1 * Math.sin(this.t * 7) : 0)), cor = this.corDe(q.tipo); this.por(this.m[q.tipo], cor, anguloAlvo(q, S.t), R * TUNEL.voo, z, e, e, e, (c ? 0 : this.t * (q.tipo === 'capsula' ? 0.8 : 1.4)) + q.sem * 6, q.sem, q.golpe);
      if (this.cabine && P.cabMira && z < -3) { const g = 1.5 + 1.2 * Math.max(0, (-z - 60) / 60); this.por(this.m.mira, cor, anguloAlvo(q, S.t), R * TUNEL.voo, z, Math.max(e, 0.7) * g, Math.max(e, 0.7) * g, 1, this.rolC - anguloAlvo(q, S.t), q.sem, q.golpe); }
    }
    for (let i = Math.max(0, S.ii - 1); i < S.itens.length; i++) { const q = S.itens[i], z = S.s - q.d; if (z > 2 || !q.on) continue; if (-z > longe) break; const e = 0.5 * P.itemTam * (1 + (c ? 0 : 0.1 * Math.sin(this.t * 5 + q.d))); this.por(this.m[q.tipo], this.cor({ ion: 'corIon', escama: 'corEscama', prisma: 'corPrisma', nova: 'corNova' }[q.tipo]), q.th, R * TUNEL.voo, z, e, e, e, this.rolC - q.th + (c ? 0 : Math.sin(this.t * 3 + q.d) * 0.25), 0.2, 0.12); }
    for (const q of S.tiros) { const z = S.s - q.d, tl = q.tipo === 'teleguiado', g = q.tipo === 'rajada' ? 1.5 : 1; this.por(this.m.tiros, this.tiro, q.th, R * TUNEL.voo, z, tl ? 0.24 : 0.13 * g, tl ? 0.24 : 0.13 * g, tl ? 0.7 : 2 * g, tl ? this.t * 9 : 0, 0, 0); if (tl && !c && Math.random() < 0.7) this.soltar(1, 0.5, () => [Math.sin(q.th) * R * TUNEL.voo, -Math.cos(q.th) * R * TUNEL.voo, z, 0, 0, 6, this.tiro], 0); }
    const fx = this.feixe; fx.visible = !!S.feixe; if (S.feixe) { const l = P.feiLarg * 0.13 * (1 + (c ? 0 : 0.18 * Math.sin(this.t * 50))); fx.position.set(S.x, S.y, -0.9); fx.scale.set(l, l, Math.max(1, S.feixe.d - S.s - 0.9)); fx.material.uniforms.uC.value.copy(this.tiro); if (S.feixe.bate && dt) this.estilhacar(S.th, S.r, S.s - S.feixe.d + 0.5, this.tiro, 3, 6, 0.4); }
    this.anda += S.v * dt * 1.25; const ru = this.risco.material.uniforms; ru.uAnda.value = this.anda % 130; ru.uComp.value = 0.5 + S.v * 0.11; this.risco.geometry.setDrawRange(0, 2 * Math.round(P.riscos * (c ? 0.2 : 1))); this.risco.visible = P.riscos > 0;
    const pu = this.ptc.material.uniforms; pu.uT.value = this.t; pu.uTam.value = P.ptcTam * 0.17; pu.uAlt.value = this.cv.height * 0.6 / Math.tan(this.fov * Math.PI / 360); this.ptc.visible = this.t < this.pt.ate;
    for (const n in this.m) { const L = this.m[n]; L.i.count = L.n; L.i.visible = L.n > 0; L.i.instanceMatrix.needsUpdate = true; L.fx.needsUpdate = true; L.cor.needsUpdate = true; }
    // nave
    const N = this.porta, piscar = S.invul > 0 && !S.calmo && Math.sin(S.t * 12) > 0.55;
    N.scale.setScalar(0.27 * P.escalaNave);
    N.position.set(S.x, S.y + (c ? 0 : Math.sin(this.t * 1.7) * 0.05 * P.balancoNave), 0);
    const incl = Math.max(-0.7, Math.min(0.7, S.om / S.f.giroMax * 0.6)); this.incl = (this.incl || 0) + (incl - (this.incl || 0)) * Math.min(1, dt * 8);
    N.rotation.set(0, -this.incl * 0.35, S.th - this.incl); N.visible = !this.cabine && !piscar;
    if (this.nave) { const e = S.f.escudo ? S.escudo / S.f.escudo : 0, golpe = Math.max(0, S.invul - 0.9) / 0.7, liga = e; this.nave.chama(P.chama * (0.55 + 0.35 * S.v / 20) * (1 + (c ? 0 : 0.08 * Math.sin(this.t * 30)))); this.nave.arame.material.opacity = Math.min(0.9, this.nave.base.a * liga * 0.8 + golpe * 0.6); this.nave.pele.material.opacity = Math.min(0.4, this.nave.base.p * liga + golpe * 0.2); this.nave.escudo.visible = liga > 0 || golpe > 0; }
    // câmera
    this.tremor = Math.max(0, this.tremor - dt * 2.4); const tr = this.tremor * this.tremor * 0.16 * P.tremor, tx = Math.sin(this.t * 61) * tr, ty = Math.cos(this.t * 53) * tr, C = this.cam;
    this.rolC += (S.th - this.rolC) * Math.min(1, dt * P.camSuave); const r = this.cabine ? R * TUNEL.voo : R * P.camAltura; C.position.set(Math.sin(this.rolC) * r + tx, -Math.cos(this.rolC) * r + ty, this.cabine ? 0.2 : P.camDist); C.rotation.set(0, 0, this.rolC); if (!this.cabine) C.rotateX(P.camIncl);
    const alvo = (this.asp < 1 ? P.fovEmPe : P.fovDeitado) + (c ? 0 : Math.min(28, Math.max(0, S.v - 20) * P.fovVel)); this.fov += (alvo - this.fov) * Math.min(1, dt * 2); C.fov = this.fov; C.updateProjectionMatrix();
    // curvas do túnel, sempre no mesmo lado do mundo mesmo com a câmera girando
    const A = (c ? 0.0005 : 0.0017) * P.curvas * (T.tipo === 'mare' ? 1.35 : 1), bx = Math.sin(S.s * 0.0085 + 1.3) * A + Math.sin(S.s * 0.019) * A * 0.4, by = Math.sin(S.s * 0.0066 + 4.1) * A * 0.7, cs = Math.cos(this.rolC), sn = Math.sin(this.rolC); U.uBend.value.set(cs * bx + sn * by, -sn * bx + cs * by);
    const R3 = this.renderer; R3.info.reset(); R3.render(this.scene, C);
    if (this.cabine && this.asp) { this.cab.quadro(S, dt, { pal: this.pal, tiro: this.tiro, rolC: this.rolC, asp: this.asp, calmo: c, curva: U.uBend.value.x * 600, t: this.t }); R3.autoClear = false; R3.clearDepth(); R3.render(this.cab.cena, this.cab.cam); R3.autoClear = true; }
  }
}
