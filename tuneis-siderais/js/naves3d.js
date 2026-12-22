// Naves do Hangar Alphaiate 0.5 (mesmos cascos aprovados), agora fundidas por material: poucas chamadas de desenho no celular.
// Na nave "custom" as notas do jogador mudam a forma: asas = rapidez, blindagem = vida, antenas = facilidade, motores = velocidade.
let M = null;
function lin(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }
function materiais() {
  if (M) return M;
  const hull = new THREE.MeshStandardMaterial({ color: lin(0x8494b0), metalness: 0.62, roughness: 0.42, flatShading: true, side: THREE.DoubleSide, envMapIntensity: 1.25 });
  const plate = hull.clone(); plate.color.multiplyScalar(0.62);
  const glow = new THREE.MeshBasicMaterial({ color: lin(0x3cf0b0), toneMapped: false });
  M = {
    hull, plate, glow,
    canopy: new THREE.MeshStandardMaterial({ color: lin(0x101a38), metalness: 0.4, roughness: 0.1, flatShading: true }),
    body: new THREE.MeshStandardMaterial({ color: lin(0x2a3144), metalness: 0.8, roughness: 0.4, flatShading: true }),
    dark: new THREE.MeshStandardMaterial({ color: lin(0x0b1020), metalness: 0.5, roughness: 0.6, flatShading: true }),
    disc: new THREE.MeshBasicMaterial({ color: lin(0xffa040), toneMapped: false, side: THREE.DoubleSide }),
    ink: new THREE.LineBasicMaterial({ color: 0x050914, transparent: true, opacity: 0.6 }),
  };
  return M;
}
export const CORES = { delta: 0x3cf0b0, robusta: 0x22d3ee, sentinela: 0xc6ff3c, esguia: 0xff7a3d, custom: 0xb58cff, escudo: 0x3fb8ff, chama: 0xff8a1f };

// Reflexo procedural: o que faz o metal parecer metal.
export function ambiente(renderer, scene) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, '#5a72b8'); v.addColorStop(0.5, '#2a3560'); v.addColorStop(1, '#0d1226'); g.fillStyle = v; g.fillRect(0, 0, 512, 256);
  for (const [x, y, rx, ry, col] of [[110, 55, 95, 25, '#ffffff'], [350, 40, 75, 18, '#c9ecff'], [225, 140, 15, 65, '#ffd9a0'], [465, 110, 30, 75, '#a8bbff'], [30, 150, 35, 60, '#7fe9ff']]) {
    g.save(); g.translate(x, y); g.scale(rx, ry); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, col); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.restore();
  }
  const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
  const env = new THREE.Scene(); env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })));
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.02).texture; pm.dispose(); tex.dispose();
  scene.add(new THREE.HemisphereLight(0x9fb8ff, 0x242038, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fd8ff, 0.9); rim.position.set(-5, 2, -6); scene.add(rim);
}

/* ---------- ferramentas de construção (Hangar 0.5) ---------- */
let g, motores;
const add = m => { g.add(m); return m; };
const ink = m => m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 18), M.ink));
function geo(pos, mat) { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); const m = add(new THREE.Mesh(b, mat || M.hull)); ink(m); return m; }
function hull(V, tris) { const p = []; for (const t of tris) for (const k of t) p.push(...V[k]); return geo(p); }
const ring6 = (w, top, bot, s = 0.6) => [[-w * s, top], [w * s, top], [w, 0], [w * s, -bot], [-w * s, -bot], [-w, 0]];
function loft(secs) {
  const pos = [], k = secs[0][1].length, P = (i, j) => { const q = secs[i][1][j % k]; return [q[0], q[1], secs[i][0]]; };
  for (let i = 0; i < secs.length - 1; i++) for (let j = 0; j < k; j++) pos.push(...P(i, j), ...P(i, j + 1), ...P(i + 1, j), ...P(i, j + 1), ...P(i + 1, j + 1), ...P(i + 1, j));
  for (const i of [0, secs.length - 1]) { let x = 0, y = 0; for (const q of secs[i][1]) { x += q[0] / k; y += q[1] / k; } for (let j = 0; j < k; j++) pos.push(x, y, secs[i][0], ...P(i, j), ...P(i, j + 1)); }
  return geo(pos);
}
function prism(A, B, C, t, mat) {
  const p = v => [v[0] + t[0], v[1] + t[1], v[2] + t[2]], A2 = p(A), B2 = p(B), C2 = p(C), pos = [];
  for (const tr of [[A, B, C], [A2, C2, B2], [A, B, B2], [A, B2, A2], [B, C, C2], [B, C2, B2], [C, A, A2], [C, A2, C2]]) for (const v of tr) pos.push(...v);
  return geo(pos, mat);
}
function panel(a, b, c, shrink, h) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), C = new THREE.Vector3(...c), cen = A.clone().add(B).add(C).multiplyScalar(1 / 3);
  const n = B.clone().sub(A).cross(C.clone().sub(A)).normalize(); if (n.y < 0) n.negate();
  const q = P => P.clone().sub(cen).multiplyScalar(shrink).add(cen).add(n.clone().multiplyScalar(0.004)).toArray();
  return prism(q(A), q(B), q(C), [n.x * h, n.y * h, n.z * h], M.plate);
}
const panels = (V, s, h) => [['SR', 'R', 'T2'], ['SL', 'T2', 'L'], ['T1', 'SR', 'T2'], ['T1', 'T2', 'SL'], ['N', 'SR', 'T1'], ['N', 'T1', 'SL']].forEach(t => panel(V[t[0]], V[t[1]], V[t[2]], s, h));
function box(w, h, d, x, y, z, mat, semTinta) { const m = add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || M.hull)); m.position.set(x, y, z); if (!semTinta) ink(m); return m; }
function strip(a, b, w) { const pa = new THREE.Vector3(...a), pb = new THREE.Vector3(...b), m = add(new THREE.Mesh(new THREE.BoxGeometry(w, w * 0.65, pa.distanceTo(pb)), M.glow)); m.position.copy(pa).add(pb).multiplyScalar(0.5); m.lookAt(pb); }
function torus(r, tube, x, y, z, mat, arc = Math.PI * 2, rz = 0) { const m = add(new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 24, arc), mat)); m.position.set(x, y, z); m.rotation.z = rz; return m; }
function motor(x, y, zc, r, len, b = 1) {
  const c = add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, len, 12, 1), M.body)); c.rotation.x = Math.PI / 2; c.position.set(x, y, zc);
  const zd = zc - len / 2 - 0.01, d = add(new THREE.Mesh(new THREE.CircleGeometry(r * 0.78, 12), M.disc)); d.rotation.y = Math.PI; d.position.set(x, y, zd);
  motores.push([x, y, zd, r, b]);
}
const strips = (V, pares, w, up) => pares.forEach(([a, b]) => strip([V[a][0], V[a][1] + up, V[a][2]], [V[b][0], V[b][1] + up, V[b][2]], w));
const TRIS = 'N SR T1,N T1 SL,T1 SR T2,T1 T2 SL,SR R T2,SL T2 L,R TR T2,L T2 TL,T2 TR TL,N B1 SR,N SL B1,B1 B2 SR,B1 SL B2,SR B2 R,SL L B2,R B2 TR,L TL B2,B2 TL TR'.split(',').map(s => s.split(' '));
const lados = f => [-1, 1].forEach(f);
function cabine(sx, sy, sz, y, z) { const c = add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 6, 4), M.canopy)); c.scale.set(sx, sy, sz); c.position.set(0, y, z); }

const CASCOS = {
  delta() {
    const V = { N: [0, 0.05, 3], SL: [-0.75, 0.2, 0.4], SR: [0.75, 0.2, 0.4], L: [-2.5, 0.02, -1.7], R: [2.5, 0.02, -1.7], TL: [-0.95, 0.12, -2.3], TR: [0.95, 0.12, -2.3], T1: [0, 0.55, 0.5], T2: [0, 0.42, -1.9], B1: [0, -0.38, 0.5], B2: [0, -0.3, -2] };
    hull(V, TRIS); cabine(0.7, 0.42, 1.5, 0.42, 1); box(0.42, 0.12, 1, 0, 0.49, -0.6, M.plate); box(0.3, 0.1, 0.7, 0, 0.42, -1.5, M.plate);
    panels(V, 0.8, 0.03); strips(V, [['N', 'SR'], ['SR', 'R'], ['N', 'SL'], ['SL', 'L'], ['R', 'TR'], ['L', 'TL']], 0.07, 0); strips(V, [['N', 'T1'], ['T1', 'T2']], 0.07, 0.03);
    torus(0.95, 0.04, 0, 0.1, -3.05, M.glow, Math.PI * 1.35, Math.PI * 0.825);
    [[-0.6, 0.02], [-0.3, 0.2], [0, -0.02], [0.3, 0.2], [0.6, 0.02]].forEach(p => motor(p[0], p[1], -2.45, 0.16, 0.6));
    return { sd: [2.95, 1.25, 3.7, 0.05], fit: 1, c: 0 };
  },
  robusta() {
    loft([[3.2, ring6(0.15, 0.12, 0.1)], [2.2, ring6(0.8, 0.45, 0.35)], [0.8, ring6(1.05, 0.6, 0.45)], [-1.6, ring6(1.15, 0.62, 0.48)], [-2.2, ring6(1, 0.5, 0.4)]]);
    box(1.2, 0.16, 1.9, 0, 0.7, -0.4, M.plate); box(0.7, 0.1, 0.5, 0, 0.38, 2.3, M.glow); box(0.6, 0.08, 0.7, 0, 0.3, 2.6, M.plate);
    lados(s => {
      box(0.55, 0.55, 2, 1.4 * s, -0.05, -0.5); box(0.5, 0.1, 1.5, 1.4 * s, 0.26, -0.5, M.plate); prism([1.65 * s, -0.05, -0.2], [1.65 * s, -0.05, -1.5], [2.45 * s, -0.05, -1.7], [0, 0.12, 0]);
      strip([0.45 * s, 0.79, 0.5], [0.45 * s, 0.79, -1.3], 0.06); strip([1.68 * s, 0.12, 0.45], [1.68 * s, 0.12, -1.45], 0.07); strip([1.65 * s, 0.1, -0.2], [2.45 * s, 0.1, -1.7], 0.06);
      motor(0.55 * s, 0, -2.5, 0.36, 0.6, 1.5); torus(0.42, 0.05, 0.55 * s, 0, -2.22, M.body);
    });
    [0.3, -0.4, -1.1].forEach(z => strip([-0.65, 0.79, z], [0.65, 0.79, z], 0.07)); box(0.05, 0.5, 0.05, 0.5, 0.98, -1.2, M.plate, true); box(0.09, 0.07, 0.09, 0.5, 1.25, -1.2, M.glow, true);
    return { sd: [2.75, 1.25, 3.8, 0.4], fit: 1, c: 0.25 };
  },
  esguia() {
    loft([[3.8, ring6(0.03, 0.03, 0.03)], [3, ring6(0.12, 0.1, 0.08)], [1.5, ring6(0.38, 0.22, 0.16)], [-1.5, ring6(0.45, 0.26, 0.2)], [-3, ring6(0.38, 0.2, 0.16)]]);
    lados(s => { prism([0.4 * s, 0, -0.2], [0.4 * s, 0, -2.4], [1.35 * s, 0, -2.75], [0, 0.04, 0]); prism([0.28 * s, 0.03, 2.2], [0.28 * s, 0.03, 1.7], [0.78 * s, 0.03, 1.55], [0, 0.03, 0]); strip([0.42 * s, 0.05, -0.2], [1.35 * s, 0.05, -2.75], 0.05); });
    prism([-0.02, 0.26, -1.4], [-0.02, 0.26, -2.8], [-0.02, 0.9, -3], [0.04, 0, 0]);
    [[1.5, 0.76, 0.42], [-0.2, 0.84, 0.46], [-1.5, 0.92, 0.54], [-2.3, 0.84, 0.46]].forEach(c => box(c[1], c[2], 0.12, 0, 0.03, c[0], M.plate));
    const e = [[3, 0.12], [1.5, 0.24], [-1.5, 0.28], [-2.7, 0.23]]; for (let i = 0; i < 3; i++) strip([0, e[i][1], e[i][0]], [0, e[i + 1][1], e[i + 1][0]], 0.07);
    torus(0.3, 0.05, 0, 0.02, -3.02, M.body); strip([0.03, 0.27, -1.4], [0.03, 0.9, -3], 0.04); motor(0, 0.02, -3.3, 0.28, 0.6, 1.5);
    return { sd: [1.6, 0.9, 4.4, 0], fit: 1.1, c: -0.1 };
  },
  sentinela() {
    const V = { N: [0, 0.05, 2.6], SL: [-0.7, 0.2, 0.3], SR: [0.7, 0.2, 0.3], L: [-1.7, 0.02, -1], R: [1.7, 0.02, -1], TL: [-0.75, 0.12, -2.1], TR: [0.75, 0.12, -2.1], T1: [0, 0.6, 0.6], T2: [0, 0.45, -1.7], B1: [0, -0.4, 0.4], B2: [0, -0.3, -1.9] };
    hull(V, TRIS); box(0.5, 0.12, 1, 0, 0.6, -0.1, M.plate); box(0.8, 0.1, 0.7, 0, 0.46, -1.2, M.plate); box(0.12, 0.05, 0.16, 0, 0.24, 1.95, M.glow, true);
    lados(s => { box(0.16, 0.1, 0.55, s * 1.55, 0.08, -0.95, M.plate); box(0.09, 0.06, 0.1, s * 1.55, 0.08, -0.62, M.glow, true); motor(s * 0.5, 0, -2.3, 0.14, 0.4, 0.8); });
    panels(V, 0.72, 0.025); strips(V, [['N', 'SR'], ['SR', 'R'], ['N', 'SL'], ['SL', 'L']], 0.06, 0); strips(V, [['N', 'T1']], 0.06, 0.03);
    const mast = add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.7, 6), M.body)); mast.rotation.x = Math.PI / 2; mast.position.z = -3.45;
    [[0.55, -3], [0.42, -3.6], [0.3, -4.2], [0.2, -4.7]].forEach(q => { torus(q[0], 0.035, 0, 0, q[1], M.glow); box(q[0] * 2, 0.025, 0.025, 0, 0, q[1], M.body, true); box(0.025, q[0] * 2, 0.025, 0, 0, q[1], M.body, true); });
    motor(0, 0.3, -2.3, 0.14, 0.4, 0.8);
    return { sd: [2, 1, 5, -1], fit: 1.1, c: -1.1 };
  },
  custom(n) {
    const wing = 1 + (n.giro - 1) * 1.5, span = 1.2 + 0.3 * wing;
    loft([[3, ring6(0.08, 0.08, 0.06)], [2, ring6(0.5, 0.34, 0.26)], [0.2, ring6(0.72, 0.44, 0.34)], [-1.8, ring6(0.76, 0.44, 0.34)], [-2.3, ring6(0.62, 0.34, 0.26)]]);
    cabine(0.62, 0.38, 1.3, 0.38, 1.1); strip([0, 0.38, 1.9], [0, 0.47, 0.3], 0.05);
    lados(s => {
      prism([s * 0.6, 0, 0.9], [s * 0.6, 0, -1.9], [s * span, 0, -1.95], [0, 0.07, 0]); strip([s * 0.62, 0.08, 0.88], [s * span, 0.08, -1.93], 0.05);
      if (wing >= 4) { prism([s * span, 0.02, -1], [s * span, 0.02, -1.95], [s * span, 0.3 + 0.05 * wing, -1.95], [s * 0.05, 0, 0]); strip([s * span, 0.08, -1], [s * span, 0.08, -1.95], 0.06); }
      if (n.vida >= 2) box(0.35, 0.12, 0.9, s * 0.5, 0.38, 0.25, M.plate);
      if (n.vida >= 3) box(0.1, 0.22, 1.8, s * 0.8, 0, -0.6, M.plate);
      if (n.vida >= 5) { box(0.5, 0.3, 0.9, s * 0.95, 0.25, 0.5, M.plate); box(0.06, 0.05, 0.7, s, 0.42, 0.5, M.glow, true); }
      if (n.facil >= 3) { box(0.035, 0.55, 0.035, s * 0.5, 0.7, -1.35, M.body, true); box(0.07, 0.07, 0.07, s * 0.5, 1, -1.35, M.glow, true); }
      if (n.facil >= 5) { box(0.035, 0.75, 0.035, s * span * 0.9, 0.4, -1.7, M.body, true); box(0.08, 0.08, 0.08, s * span * 0.9, 0.82, -1.7, M.glow, true); }
    });
    if (n.vida >= 1) box(0.5, 0.1, 1.2, 0, 0.5, -0.5, M.plate);
    if (n.vida >= 4) box(0.3, 0.14, 0.8, 0, 0.2, 2.3, M.plate);
    const h = 0.4 + 0.14 * n.facil; box(0.045, h, 0.045, 0, 0.46 + h / 2, -0.9, M.body, true); box(0.09, 0.09, 0.09, 0, 0.5 + h, -0.9, M.glow, true);
    if (n.facil >= 4) torus(0.3, 0.03, 0, 0.46 + h * 0.55, -0.9, M.glow);
    const pos = n.motor >= 4 ? [-0.5, 0, 0.5] : [-0.38, 0.38], r = 0.18 + 0.025 * n.motor; pos.forEach(x => { motor(x, 0, -2.5, r, 0.6, 1.2); torus(r + 0.05, 0.04, x, 0, -2.2, M.body); });
    return { sd: [Math.max(2.2, span + 0.45), 1.35, 3.9, -0.15], fit: 1.15, c: -0.15 };
  },
};

// Junta tudo que usa o mesmo material em uma só malha.
function fundir(origem, cor) {
  const pil = new Map(); origem.updateMatrixWorld(true);
  origem.traverse(o => {
    if (!o.geometry) return;
    const b = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); b.applyMatrix4(o.matrixWorld);
    if (!pil.has(o.material)) pil.set(o.material, []); pil.get(o.material).push(b); o.geometry.dispose();
  });
  const out = new THREE.Group();
  for (const [mat, L] of pil) {
    const b = new THREE.BufferGeometry();
    for (const nome of mat.isLineBasicMaterial ? ['position'] : ['position', 'normal']) {
      const a = new Float32Array(L.reduce((s, x) => s + x.attributes[nome].array.length, 0)); let q = 0; for (const x of L) { a.set(x.attributes[nome].array, q); q += x.attributes[nome].array.length; }
      b.setAttribute(nome, new THREE.BufferAttribute(a, 3));
    }
    L.forEach(x => x.dispose());
    const mt = mat === M.glow ? new THREE.MeshBasicMaterial({ color: lin(cor), toneMapped: false }) : mat;
    out.add(mat.isLineBasicMaterial ? new THREE.LineSegments(b, mt) : new THREE.Mesh(b, mt));
  }
  return out;
}
let chamaTex = null;
function texChama() {
  if (chamaTex) return chamaTex;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return (chamaTex = new THREE.CanvasTexture(c));
}
// Devolve { grupo, escudo, motores, chama(k), descartar() }. O bico aponta para +z.
export function criarNave(casco, notas) {
  materiais(); g = new THREE.Group(); motores = [];
  const inf = CASCOS[casco](notas), grupo = fundir(g, CORES[casco]);
  const e = notas.escudo, gs = new THREE.IcosahedronGeometry(1, e < 3 ? 1 : 2), escudo = new THREE.Group();
  const arame = new THREE.LineSegments(new THREE.EdgesGeometry(gs, 1), new THREE.LineBasicMaterial({ color: lin(CORES.escudo), transparent: true, opacity: 0.16 + 0.07 * e, depthWrite: false }));
  const pele = new THREE.Mesh(gs, new THREE.MeshBasicMaterial({ color: lin(CORES.escudo), transparent: true, opacity: 0.03 + 0.014 * e, side: THREE.DoubleSide, depthWrite: false }));
  escudo.add(arame, pele); escudo.scale.set(inf.sd[0], inf.sd[1], inf.sd[2]); escudo.position.z = inf.sd[3]; grupo.add(escudo);
  const pos = new Float32Array(motores.flatMap(m => [m[0], m[1], m[2] - 0.15])), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pm = new THREE.PointsMaterial({ map: texChama(), color: lin(CORES.chama), size: 1, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); grupo.add(new THREE.Points(pg, pm));
  return {
    grupo, escudo, arame, pele, raio: inf.sd, fit: inf.fit, centro: inf.c, motores: motores.slice(), base: { a: arame.material.opacity, p: pele.material.opacity },
    chama(k) { pm.size = k; },
    descartar() { grupo.traverse(o => { if (o.geometry) o.geometry.dispose(); }); arame.material.dispose(); pele.material.dispose(); pm.dispose(); },
  };
}

// Palco do hangar: plataforma, portão e nave girando.
export function criarPalco(cv) {
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.1, 100); scene.background = lin(0x0a1230); scene.fog = new THREE.Fog(lin(0x0a1230), 16, 46); ambiente(renderer, scene);
  const mb = (c, o) => new THREE.MeshBasicMaterial({ color: lin(c), toneMapped: false, ...o }), pôr = (geo, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; scene.add(m); return m; };
  pôr(new THREE.PlaneGeometry(90, 40), mb(0x18244f), 0, 8, -18); pôr(new THREE.PlaneGeometry(14, 18), mb(0x060a1e), 0, 3.4, -17.9);
  for (const [w, h, x, y] of [[14.4, 0.2, 0, 12.4], [0.2, 18, -7.1, 3.4], [0.2, 18, 7.1, 3.4]]) pôr(new THREE.BoxGeometry(w, h, 0.1), mb(0xffb02e), x, y, -17.8);
  for (const x of [-20, -11.5, 11.5, 20]) { pôr(new THREE.BoxGeometry(1.6, 30, 1.2), mb(0x0e1636), x, 5, -17.2); pôr(new THREE.BoxGeometry(0.12, 30, 0.12), mb(0x4de3ff), x, 5, -16.5); }
  pôr(new THREE.PlaneGeometry(90, 60), mb(0x0c1536), 0, -2.6, -4, -Math.PI / 2); const gr = new THREE.GridHelper(80, 40, 0x24418c, 0x182a5e); gr.position.y = -2.58; scene.add(gr);
  pôr(new THREE.CircleGeometry(4.6, 48), mb(0x16245a), 0, -2.56, 0, -Math.PI / 2); pôr(new THREE.TorusGeometry(4.6, 0.06, 6, 64), mb(0x4de3ff), 0, -2.54, 0, Math.PI / 2);
  const giro = new THREE.Group(); scene.add(giro);
  let nave = null, yaw = Math.PI - 0.65, drag = null, vivo = false, last = 0, t = 0, fit = 1, asp = 1, off = [0, 0, 1];
  cv.addEventListener('pointerdown', e => { drag = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* sem captura */ } });
  cv.addEventListener('pointermove', e => { if (drag === null) return; yaw += (e.clientX - drag) * 0.01; drag = e.clientX; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { drag = null; });
  const api = {
    calmo: false,
    mostrar(casco, notas) { if (nave) { giro.remove(nave.grupo); nave.descartar(); } nave = criarNave(casco, notas); nave.grupo.position.z = -nave.centro; fit = nave.fit; giro.add(nave.grupo); },
    enquadrar(x, y, z = 1) { off = [x, y, z]; api.resize(); },
    resize() { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); asp = w / h; cam.aspect = asp; cam.setViewOffset(w, h, off[0] * w, off[1] * h, w, h); cam.updateProjectionMatrix(); },
    desenhar() {
      giro.rotation.y = yaw; giro.position.y = api.calmo ? 0 : Math.sin(t * 1.3) * 0.1; if (nave) nave.chama(1.1 + 0.1 * Math.sin(t * 18));
      const d = Math.max(12.5, 10.5 / asp) * off[2] * fit; cam.position.set(0, d * 0.32, d * 0.95); cam.lookAt(0, 0, 0); renderer.render(scene, cam);
    },
    ligar() { if (vivo) return; vivo = true; api.resize(); requestAnimationFrame(laço); }, desligar() { vivo = false; }, info: () => renderer.info.render,
  };
  function laço(now) { if (!vivo) return; requestAnimationFrame(laço); if (now - last < 30) return; const dt = Math.min(0.1, (now - last) / 1000); last = now; t += dt; if (drag === null && !api.calmo) yaw += dt * 0.45; api.desenhar(); }
  return api;
}
