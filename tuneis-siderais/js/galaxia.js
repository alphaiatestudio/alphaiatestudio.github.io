import { P } from './parametros.js';
// Galáxia por semente, vinda das Rotas Galácticas 0.1 (mesma geração). Aqui sem Three.js: roda também no Node, para testar.
const R = 40, N_NODES = 250, RISK_K = 45;
const S = { tank: 100, sens: 2, wt: 5, wr: 5, wf: 3, ww: 3 };
class P3 { constructor(x, y, z) { this.x = x; this.y = y; this.z = z; } clone() { return new P3(this.x, this.y, this.z); } add(o) { this.x += o.x; this.y += o.y; this.z += o.z; return this; } multiplyScalar(k) { this.x *= k; this.y *= k; this.z *= k; return this; } distanceTo(o) { return Math.hypot(this.x - o.x, this.y - o.y, this.z - o.z); } }
const v3 = (x, y, z) => new P3(x, y, z);
/* ---------- sorteio por semente ---------- */
function xmur3(str) { var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^= h >>> 16) >>> 0; }; }
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rngFrom(seed) { return mulberry32(xmur3(seed)()); }
function makeNoise(rnd) {
  var p = new Uint8Array(512), g = [], i;
  for (i = 0; i < 256; i++) p[i] = i;
  for (i = 255; i > 0; i--) { var j = (rnd() * (i + 1)) | 0, t = p[i]; p[i] = p[j]; p[j] = t; }
  for (i = 0; i < 256; i++) { p[i + 256] = p[i]; g.push(rnd()); }
  function v(a, b) { return g[p[p[a & 255] + (b & 255)]]; }
  function n2(x, z) {
    var ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
    fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz);
    var a = v(ix, iz), b = v(ix + 1, iz), c = v(ix, iz + 1), d = v(ix + 1, iz + 1);
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
  }
  return function (x, z) { return 0.6 * n2(x * 0.12, z * 0.12) + 0.4 * n2(x * 0.27 + 9, z * 0.27 + 3); };
}
function gauss(rnd) { return (rnd() + rnd() + rnd() + rnd() - 2) / 2; }
var SYL = ['ka', 'el', 'or', 'vi', 'tha', 'zu', 'mel', 'ar', 'si', 'no', 'ra', 'dun', 'pe', 'lu', 'xi', 'ba', 'que', 'is', 'mo', 'ten'];
function makeName(rnd, used) {
  for (var k = 0; k < 20; k++) {
    var n = 2 + ((rnd() * 2) | 0), s = '';
    for (var i = 0; i < n; i++) s += SYL[(rnd() * SYL.length) | 0];
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (rnd() < 0.35) s += '-' + (1 + ((rnd() * 9) | 0));
    if (!used[s]) { used[s] = 1; return s; }
  }
  return 'Sem-nome-' + ((rnd() * 999) | 0);
}

/* ---------- eventos (texto da Iara) ---------- */
var EVENTS = {
  posto: { n: 'Posto de combustível', t: ['Um velho posto, ainda com a luz acesa. O tanque volta ao máximo.', 'Alguém deixou a bomba ligada. Dá para encher o tanque.'], dt: 0, dr: 0, dh: 0, refill: true },
  socorro: { n: 'Sinal de socorro', t: ['Uma nave à deriva pede ajuda. Atender custa 1,5 dia e rende gratidão (e antimatéria).', 'Um pedido de socorro em loop. Quem ajuda perde tempo e ganha uma recompensa.'], dt: 1.5, dr: 10, dh: 0 },
  mercado: { n: 'Mercado de antimatéria', t: ['Mercadores de passagem trocam antimatéria por notícias do caminho.', 'Uma feira flutuante. Há antimatéria sobrando para quem parar.'], dt: 0.5, dr: 7, dh: 0 },
  ruinas: { n: 'Ruínas de uma frota', t: ['Cascos partidos de uma frota antiga. Há antimatéria nos destroços, e destroços cortam.', 'Uma frota inteira parou aqui. Vale recolher o que sobrou, com cuidado.'], dt: 1, dr: 14, dh: 9 },
  farol: { n: 'Farol antigo', t: ['Um farol esquecido ainda emite. Os sensores agradecem.', 'Um marco de navegação de séculos atrás. O mapa fica mais nítido por perto.'], dt: 0, dr: 2, dh: -3 },
  emboscada: { n: 'Emboscada', t: ['Piratas escondidos no ruído do núcleo. O casco vai sentir.', 'Sombras demais para ser acaso. Alguém espera por quem corta caminho.'], dt: 0, dr: 6, dh: 16 },
  anomalia: { n: 'Anomalia de dobra', t: ['O espaço dobra de um jeito favorável por algumas horas. A viagem encurta 1,5 dia.', 'Uma dobra instável empurra a nave adiante. Sorte, desta vez.'], dt: -1.5, dr: 4, dh: 4 }
};
function pickEvent(rnd, rm) {
  var r = rnd(), k;
  if (rm > 0.55) k = r < 0.4 ? 'posto' : r < 0.62 ? 'socorro' : r < 0.84 ? 'mercado' : 'farol';
  else if (rm > 0.3) k = r < 0.2 ? 'posto' : r < 0.4 ? 'socorro' : r < 0.55 ? 'mercado' : r < 0.7 ? 'ruinas' : r < 0.85 ? 'anomalia' : 'emboscada';
  else k = r < 0.34 ? 'ruinas' : r < 0.68 ? 'emboscada' : r < 0.88 ? 'anomalia' : 'socorro';
  var def = EVENTS[k];
  return { k: k, n: def.n, text: def.t[(rnd() * def.t.length) | 0], dt: def.dt, dr: def.dr, dh: def.dh, refill: !!def.refill };
}

/* ---------- geração da galáxia ---------- */
  var G = null;
function dist3(a, b) { return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z); }

function genOnce(seed, attempt) {
  var rnd = rngFrom(seed + '#' + attempt), noise = makeNoise(rnd), used = {};
  var nodes = [], tries = 0;
  function armAngle(r, arm) { return arm * (Math.PI / 2) + 2.4 * Math.log(1 + r / 6); }
  while (nodes.length < N_NODES && tries < N_NODES * 40) {
    tries++;
    var x, z, y, r, th;
    if (rnd() < 0.24) { r = Math.max(4, R * 0.32 * Math.pow(rnd(), 0.8)); th = rnd() * Math.PI * 2; }
    else { r = R * (0.1 + 0.9 * Math.pow(rnd(), 0.7)); th = armAngle(r, (rnd() * 4) | 0) + gauss(rnd) * (0.55 - 0.25 * r / R); }
    if (r > R) continue;
    x = Math.cos(th) * r; z = Math.sin(th) * r; y = gauss(rnd) * (0.2 + 1.1 * Math.exp(-r / 9));
    var ok = true;
    for (var i = 0; i < nodes.length; i++) { if (Math.hypot(nodes[i].x - x, nodes[i].z - z) < 2.15) { ok = false; break; } }
    if (!ok) continue;
    nodes.push({ id: nodes.length, x: x, y: y, z: z, r: r, rm: r / R, name: makeName(rnd, used), temp: rnd(), ev: null, mapped: 1 });
  }
  // A e B em lados opostos
  var thA = rnd() * Math.PI * 2;
  function nearestTo(ang) {
    var tx = Math.cos(ang) * R * 0.88, tz = Math.sin(ang) * R * 0.88, best = -1, bd = 1e9;
    nodes.forEach(function (n) { if (n.rm > 0.68) { var d = Math.hypot(n.x - tx, n.z - tz); if (d < bd) { bd = d; best = n.id; } } });
    return best;
  }
  var A = nearestTo(thA), B = nearestTo(thA + Math.PI + (rnd() - 0.5) * 0.3);
  if (A === B || A < 0 || B < 0) return null;
  // arestas: candidatas por vizinhança + critério de Gabriel
  var edges = [], key = {}, adj = nodes.map(function () { return []; });
  function addEdge(a, b, extra) {
    var k = a < b ? a + ',' + b : b + ',' + a;
    if (key[k] !== undefined) return key[k];
    var e = { id: edges.length, a: Math.min(a, b), b: Math.max(a, b), kind: 'calmo', haz: 0, vis: 1, len: 0, fuel: 0, time: 0, reward: 0, pts: null, shortcut: false };
    for (var q in extra) e[q] = extra[q];
    key[k] = e.id; edges.push(e); adj[e.a].push(e); adj[e.b].push(e); return e.id;
  }
  nodes.forEach(function (n) {
    var near = nodes.filter(function (m) { return m !== n; }).map(function (m) { return { m: m, d: dist3(n, m) }; }).sort(function (p, q) { return p.d - q.d; }).slice(0, 5);
    near.forEach(function (o) {
      if (o.d > 11) return;
      var mx = (n.x + o.m.x) / 2, my = (n.y + o.m.y) / 2, mz = (n.z + o.m.z) / 2, rr = o.d / 2, gab = true;
      for (var i = 0; i < nodes.length; i++) {
        var c = nodes[i]; if (c === n || c === o.m) continue;
        if (Math.hypot(c.x - mx, c.y - my, c.z - mz) < rr * 0.98) { gab = false; break; }
      }
      if (gab) addEdge(n.id, o.m.id);
    });
  });
  // conectividade
  var comp = nodes.map(function (n) { return n.id; });
  function find(i) { while (comp[i] !== i) { comp[i] = comp[comp[i]]; i = comp[i]; } return i; }
  edges.forEach(function (e) { comp[find(e.a)] = find(e.b); });
  for (var guard = 0; guard < 60; guard++) {
    var roots = {}; nodes.forEach(function (n) { roots[find(n.id)] = 1; });
    if (Object.keys(roots).length === 1) break;
    var bd = 1e9, bp = null;
    for (var i1 = 0; i1 < nodes.length; i1++) for (var j1 = i1 + 1; j1 < nodes.length; j1++) {
      if (find(i1) !== find(j1)) { var d = dist3(nodes[i1], nodes[j1]); if (d < bd) { bd = d; bp = [i1, j1]; } }
    }
    addEdge(bp[0], bp[1]); comp[find(bp[0])] = find(bp[1]);
  }
  // atalhos de minhoca (instáveis)
  var sc = 0, st = 0;
  while (sc < 2 && st < 300) {
    st++;
    var na = nodes[(rnd() * nodes.length) | 0], nb = nodes[(rnd() * nodes.length) | 0];
    if (na === nb || na.rm < 0.3 || nb.rm < 0.3) continue;
    var dd = dist3(na, nb); if (dd < 22 || dd > 34) continue;
    var k = na.id < nb.id ? na.id + ',' + nb.id : nb.id + ',' + na.id; if (key[k] !== undefined) continue;
    addEdge(na.id, nb.id, { shortcut: true, kind: 'atalho' }); sc++;
  }
  // atributos
  edges.forEach(function (e) {
    var a = nodes[e.a], b = nodes[e.b], d = dist3(a, b);
    var mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, rm = Math.hypot(mx, mz) / R, core = Math.exp(-Math.pow(rm / 0.3, 2)), nb2 = noise(mx, mz);
    if (e.shortcut) { e.haz = 0.62; e.vis = 0.25; e.len = d * 0.3; e.kind = 'atalho'; }
    else {
      e.haz = Math.max(0, Math.min(1, 0.04 + 0.92 * core + 0.6 * Math.max(0, nb2 - 0.6) + rnd() * 0.1));
      e.vis = Math.max(0.12, Math.min(1, 1 - 1.1 * Math.max(0, nb2 - 0.5) - 0.45 * core + (rnd() - 0.5) * 0.1));
      e.len = d;
      e.kind = e.haz > 0.75 ? 'mare' : e.haz > 0.4 ? 'detritos' : (nb2 > 0.6 ? 'nebulosa' : 'calmo');
    }
    e.fuel = e.len * (0.55 + 0.7 * e.haz);
    e.time = e.len * 1.25 / 4.2 * (1 + 0.5 * e.haz);
    e.reward = e.haz * e.len * 0.35;
    e.sgn = rnd() < 0.5 ? -1 : 1;
    e.pts = edgePts(a, b, e);
  });
  nodes.forEach(function (n) {
    var s = 0, c = 0; adj[n.id].forEach(function (e) { if (!e.shortcut) { s += e.vis; c++; } }); n.mapped = c ? s / c : 1;
    if (n.id !== A && n.id !== B && rnd() < 0.2) n.ev = pickEvent(rnd, n.rm);
  });
  var bhNames = ['Olho de Aurora', 'Poço Mãe', 'Coração Negro', 'A Garganta', 'Ceifa-Luz'];
  var g = { seed: seed, attempt: attempt, rnd: rnd, noise: noise, nodes: nodes, edges: edges, adj: adj, key: key, A: A, B: B, bhName: bhNames[(rnd() * bhNames.length) | 0] };
  return g;
}
function edgePts(a, b, e) {
  var dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, px = -dz / d, pz = dx / d, pts = [], i, t;
  var A0 = v3(a.x, a.y, a.z), B0 = v3(b.x, b.y, b.z);
  if (e.shortcut) {
    var c = A0.clone().add(B0).multiplyScalar(0.5); c.y += Math.hypot(dx, dz) * 0.55;
    for (i = 0; i <= 24; i++) { t = i / 24; pts.push(v3((1 - t) * (1 - t) * A0.x + 2 * (1 - t) * t * c.x + t * t * B0.x, (1 - t) * (1 - t) * A0.y + 2 * (1 - t) * t * c.y + t * t * B0.y, (1 - t) * (1 - t) * A0.z + 2 * (1 - t) * t * c.z + t * t * B0.z)); }
  } else if (e.haz < 0.6) {
    var off = (e.haz < 0.35 ? 0.11 : 0.06) * e.len * e.sgn, cx = (a.x + b.x) / 2 + px * off * 2, cz = (a.z + b.z) / 2 + pz * off * 2, cy = (a.y + b.y) / 2;
    for (i = 0; i <= 12; i++) { t = i / 12; pts.push(v3((1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * cx + t * t * b.x, (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * cy + t * t * b.y, (1 - t) * (1 - t) * a.z + 2 * (1 - t) * t * cz + t * t * b.z)); }
  } else {
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (tt, k) {
      var o = (k === 0 || k === 5) ? 0 : (k % 2 ? 1 : -1) * 0.09 * e.len;
      pts.push(v3(a.x + dx * tt + px * o, a.y + (b.y - a.y) * tt, a.z + dz * tt + pz * o));
    });
  }
  return pts;
}
function edgeBetween(u, v) { var k = u < v ? u + ',' + v : v + ',' + u; return G.edges[G.key[k]]; }

/* ---------- rotas ---------- */
function dijkstra(src, dst, cost) {
  var N = G.nodes.length, d = new Array(N).fill(Infinity), prev = new Array(N).fill(-1), done = new Array(N).fill(false);
  d[src] = 0;
  for (;;) {
    var u = -1, b = Infinity;
    for (var i = 0; i < N; i++) if (!done[i] && d[i] < b) { b = d[i]; u = i; }
    if (u < 0 || u === dst) break;
    done[u] = true;
    G.adj[u].forEach(function (e) { var v = e.a === u ? e.b : e.a, c = d[u] + cost(e); if (c < d[v]) { d[v] = c; prev[v] = u; } });
  }
  if (d[dst] === Infinity) return null;
  var path = [], c = dst; while (c !== -1) { path.push(c); c = prev[c]; }
  return path.reverse();
}
function means() {
  var t = 0, f = 0, r = 0, w = 0, n = G.edges.length;
  G.edges.forEach(function (e) { t += e.time; f += e.fuel; r += e.haz * e.len; w += e.reward; });
  return { t: t / n, f: f / n, r: r / n, w: w / n };
}
var costFast = function (e) { return e.len; };
var costSafe = function (e) { var ea = G.nodes[e.a].ev, eb = G.nodes[e.b].ev; return e.len * (1 + 22 * Math.pow(e.haz, 1.2)) + (e.shortcut ? 60 : 0) + 1.5 * ((ea ? Math.max(0, ea.dh) : 0) + (eb ? Math.max(0, eb.dh) : 0)); };
function costEq() {
  var m = means(), wt = S.wt / 10, wr = S.wr / 10, wf = S.wf / 10, ww = S.ww / 10;
  return function (e) { return (wt * e.time / m.t + wf * e.fuel / m.f + wr * 1.5 * (e.haz * e.len) / m.r + 0.08 * e.time / m.t) / (1 + ww * 0.6 * e.reward / m.w); };
}
function isKnown(n) { return n.mapped + 0.12 * (S.sens - 1) >= 0.5; }
function metrics(path, real) {
  var m = { len: 0, time: 0, fuel: 0, riskSum: 0, reward: 0, visW: 0, known: [], unknown: [], dryAt: -1, steps: path.length - 1, complete: path[path.length - 1] === G.B };
  var fuel = S.tank, visB = 0;
  for (var i = 0; i < path.length - 1; i++) {
    var e = edgeBetween(path[i], path[i + 1]);
    m.len += e.len; m.time += e.time; m.fuel += e.fuel; m.riskSum += e.haz * e.len; m.reward += e.reward;
    m.visW += Math.min(1, e.vis + 0.08 * (S.sens - 1)) * e.len;
    fuel -= e.fuel; if (fuel < 0 && m.dryAt < 0) m.dryAt = i;
    var nd = G.nodes[path[i + 1]];
    if (nd.ev && path[i + 1] !== G.B) {
      var kn = isKnown(nd);
      (kn ? m.known : m.unknown).push({ i: i + 1, ev: nd.ev, node: nd });
      if (kn || real) { m.time += nd.ev.dt; m.reward += nd.ev.dr; m.riskSum += nd.ev.dh; if (nd.ev.refill && fuel >= 0) fuel = S.tank; if (nd.ev.k === 'farol') visB += 0.03; }
    }
  }
  m.vis = m.len ? Math.min(1, m.visW / m.len + visB) : 1;
  m.risk = 100 * (1 - Math.exp(-Math.max(0, m.riskSum) / RISK_K));
  m.time = Math.max(0, m.time);
  return m;
}
function refs() {
  var fast = dijkstra(G.A, G.B, costFast), safe = dijkstra(G.A, G.B, costSafe);
  return { fast: fast, safe: safe };
}
function gen(seed) {
  var best = null, bestScore = -1e9;
  for (var at = 0; at < 14; at++) {
    var g = genOnce(seed, at); if (!g) continue;
    G = g; var rf = refs(); if (!rf.fast || !rf.safe) continue;
    var mf = metrics(rf.fast, false), ms = metrics(rf.safe, false);
    var score = Math.min(ms.len / mf.len, 1.6) * 40 + Math.min(mf.risk - ms.risk, 60);
    if (score > bestScore) { bestScore = score; best = g; }
    if (ms.len >= mf.len * 1.18 && mf.risk >= ms.risk + 25) { best = g; break; }
  }
  G = best;
  var rf2 = refs(), mf2 = metrics(rf2.fast, false), ms2 = metrics(rf2.safe, false), rnd = G.rnd;
  var kindR = rnd(), kind = kindR < 0.4 ? 'urgente' : kindR < 0.6 ? 'medio' : 'folgado';
  var dl = kind === 'urgente' ? mf2.time * 1.12 : kind === 'medio' ? (mf2.time + ms2.time) / 2 : ms2.time * 1.12;
  var cargos = ['um lote de antimatéria estabilizada', 'a última semente do Jardim de Orla', 'o mapa de um buraco de minhoca ainda sem nome', 'uma vacina contra a febre do plasma', 'a tripulação de uma nave à deriva', 'o núcleo de uma estação que não pode esfriar'];
  var cargo = cargos[(rnd() * cargos.length) | 0];
  var nm = function (id) { return G.nodes[id].name; };
  var urg = { urgente: 'O relógio corre: depois de ' + Math.round(dl) + ' dias não haverá mais ninguém esperando. ' + G.bhName + ', o buraco negro do centro, corta o caminho: quem passa por ele ganha dias e arrisca o casco.',
    medio: 'Há prazo de ' + Math.round(dl) + ' dias, apertado mas honesto. ' + G.bhName + ', o buraco negro do centro, encurta a viagem, mas cobra caro de quem o atravessa.',
    folgado: 'Sem pressa: o prazo é de ' + Math.round(dl) + ' dias, e o que importa é chegar inteiro. ' + G.bhName + ', o buraco negro do centro, é a rota mais rápida e a mais cruel.' };
  G.story = { text: 'Levar <em>' + cargo + '</em> de <em>' + nm(G.A) + '</em> até <em>' + nm(G.B) + '</em>. ' + urg[kind], deadline: dl, kind: kind };
  return G;
}


/* ---------- alpha 0.7: da rota no mapa à lista de trechos do túnel ---------- */
export { R, rngFrom, gauss, edgeBetween, isKnown };
export const TIPOS = {
  calmo: { nome: 'Trecho calmo', aviso: 'Túnel largo. Bom para respirar.', cor: '#3cf0b0', forma: 'curva' },
  nebulosa: { nome: 'Nebulosa', aviso: 'Névoa: você enxerga menos longe.', cor: '#5a9bff', forma: 'curva' },
  detritos: { nome: 'Campo de detritos', aviso: 'Muitos obstáculos seguidos.', cor: '#ff9a4d', forma: 'quebrada' },
  mare: { nome: 'Maré do buraco negro', aviso: 'O túnel puxa a nave para o lado.', cor: '#ff3d6e', forma: 'quebrada' },
  atalho: { nome: 'Atalho de minhoca', aviso: 'Curto e muito veloz.', cor: '#b36bff', forma: 'arco' },
};
export const ROTAS = {
  curta: { nome: 'Curta', lema: 'Corta pelo buraco negro', min: 6 },
  media: { nome: 'Equilibrada', lema: 'Um pouco de cada', min: 9 },
  longa: { nome: 'Longa', lema: 'Contorna pelos braços', min: 12.5 },
};
const PERTO = { curta: 0.2, media: 0.06, longa: -0.04 }; // quanto a rota chega perto do buraco negro
const chave = p => p.join('-');

// Três caminhos diferentes no mapa: o mais curto, o mais seguro e um do meio.
function tresCaminhos() {
  const { fast, safe } = refs();
  let meio = null;
  for (const l of [2, 3, 1.4, 4, 5, 1, 7, 0.7, 9, 12]) {
    const p = dijkstra(G.A, G.B, e => e.len * (1 + l * Math.pow(e.haz, 1.2)) + (e.shortcut ? 60 : 0));
    if (p && chave(p) !== chave(fast) && chave(p) !== chave(safe)) { meio = p; break; }
  }
  return { curta: fast, media: meio, longa: safe };
}

// Divide o caminho em trechos de cerca de 1 minuto. O tipo e o perigo vêm das estradas do mapa.
function trechosDe(path, id, rnd) {
  const min = ROTAS[id].min, n = Math.round(min), edges = [], ev = [];
  let L = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const e = edgeBetween(path[i], path[i + 1]);
    edges.push({ a: L, b: L + e.len, e }); L += e.len;
    const nd = G.nodes[path[i + 1]];
    if (nd.ev && nd.id !== G.B) ev.push({ d: L, k: nd.ev.k });
  }
  const out = [];
  for (let j = 0; j < n; j++) {
    const a = L * j / n, b = L * (j + 1) / n, soma = {};
    let haz = 0, melhor = 'calmo', mv = -1;
    for (const x of edges) {
      const o = Math.min(b, x.b) - Math.max(a, x.a);
      if (o <= 0) continue;
      haz += x.e.haz * o / (b - a);
      soma[x.e.kind] = (soma[x.e.kind] || 0) + o * (x.e.kind === 'calmo' ? 0.7 : 1); // o que é raro aparece mais
      if (soma[x.e.kind] > mv) { mv = soma[x.e.kind]; melhor = x.e.kind; }
    }
    const fim = edges.find(x => x.b >= b - 1e-6) || edges[edges.length - 1];
    out.push({
      tipo: melhor, haz: Math.max(0.05, Math.min(1, haz * 0.92 + 0.1 * j / n + PERTO[id])), dur: min * 60 / n * (melhor === 'atalho' ? 0.8 : 1),
      posto: ev.some(v => v.k === 'posto' && v.d > a && v.d <= b), nome: G.nodes[j === n - 1 ? G.B : fim.e.b].name, sem: (rnd() * 1e9) | 0,
    });
  }
  // A rota curta sempre encosta no buraco negro: o pior trecho dela vira maré.
  if (id === 'curta' && !out.some(t => t.tipo === 'mare')) { const p = out.reduce((m, t) => (t.haz > m.haz ? t : m)); p.tipo = 'mare'; p.haz = Math.max(0.75, p.haz); }
  return out;
}

export function novaGalaxia(semente) {
  for (let t = 0; t < 12; t++) {
    const g = gen(t ? semente + '+' + t : semente);
    const c = tresCaminhos();
    if (!g || !c.media) continue;
    const rnd = rngFrom(semente + '~trechos');
    const rotas = {};
    for (const id of ['curta', 'media', 'longa']) {
      const m = metrics(c[id], false), trechos = trechosDe(c[id], id, rnd);
      rotas[id] = { id, ...ROTAS[id], caminho: c[id], risco: Math.round(m.risk), postos: trechos.filter(x => x.posto).length, trechos };
    }
    g.semente = semente; g.rotas = rotas;
    return g;
  }
  throw new Error('galáxia sem três rotas: ' + semente);
}
// Teste rápido: os mesmos perigos em cerca de 1 minuto e meio.
export function encurtar(rota) {
  const t = rota.trechos, k = [...new Set([0, t.length >> 1, t.length - 1])];
  const pior = t.reduce((m, x, i) => (x.haz > t[m].haz ? i : m), 0); k[1] = pior === 0 || pior === t.length - 1 ? k[1] : pior;
  return { ...rota, rapido: true, min: P.durTeste * k.length / 60, trechos: k.map(i => ({ ...t[i], dur: P.durTeste })) };
}
