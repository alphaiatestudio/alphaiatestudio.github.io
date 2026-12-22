// Mapa 3D da galáxia, vindo das Rotas Galácticas 0.1. A cena é a mesma; os controles viraram três cartões grandes.
import { R, rngFrom, gauss, edgeBetween, isKnown } from './galaxia.js';
export function criarMapa(cv) {
  'use strict';
  var G = null, ACT = [], RF = null, S = { ref: true, mode: '' };
  var renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x04060f, 1);
  var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, 0.5, 400);
  var timeU = { value: 0 }, scaleU = { value: 800 };
  var gal = new THREE.Group(); scene.add(gal);

  function blobCanvas(inner, mid) {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, inner); r.addColorStop(mid || 0.4, inner.replace(/[\d.]+\)$/, '0.25)')); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }
  var coreTex = blobCanvas('rgba(255,214,150,0.95)', 0.3), nebTexB = blobCanvas('rgba(80,120,255,0.55)'), nebTexP = blobCanvas('rgba(170,90,255,0.5)');
  var ringTex = (function () {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 80, 128, 128, 126);
    r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.55, 'rgba(255,240,210,0.9)'); r.addColorStop(0.62, 'rgba(255,170,90,0.45)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
  })();
  var markTex = (function () {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 46, 0, 7); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke(); return new THREE.CanvasTexture(c);
  })();

  var POINT_VS = 'attribute float aSize; attribute vec3 aColor; attribute float aGlow; uniform float uScale; varying vec3 vC; varying float vG;\nvoid main(){ vC = aColor; vG = aGlow; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }';
  var POINT_FS = [
    'uniform float uTime; varying vec3 vC; varying float vG;',
    'void main(){',
    '  vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0;',
    '  if (r > 1.0) discard;',
    '  float a = pow(smoothstep(1.0, 0.0, r), 2.2) + 0.5 * smoothstep(0.3, 0.0, r);',
    '  vec3 col = vC * a;',
    '  if (vG > 0.5) {',
    '    float ring = smoothstep(0.09, 0.0, abs(r - 0.78));',
    '    float dash = vG > 1.5 && vG < 2.5 ? step(0.0, sin(atan(d.y, d.x) * 5.0 + uTime * 1.5)) : 1.0;',
    '    vec3 rc = vG > 2.5 ? vec3(0.24, 0.94, 0.69) : (vG > 1.5 ? vec3(0.7, 0.45, 1.0) : vec3(0.7, 0.95, 1.0));',
    '    col += rc * ring * dash * 1.2; a = max(a, ring * dash);',
    '  }',
    '  gl_FragColor = vec4(col, a);',
    '}'
  ].join('\n');
  function pointsMat() {
    return new THREE.ShaderMaterial({ uniforms: { uScale: scaleU, uTime: timeU }, vertexShader: POINT_VS, fragmentShader: POINT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  }
  function disposeTree(o) { o.traverse(function (c) { if (c.geometry) c.geometry.dispose(); if (c.material && c.material.dispose) { if (c.material.map) { /* texturas compartilhadas */ } c.material.dispose(); } }); }

  var nodePts = null, edgeLines = null, bhGroup = null, routeGroup = null, abGroup = null, shipSprite = null, nodeAttrs = null;
  var STAR_COL = [[0.75, 0.85, 1.0], [0.95, 0.97, 1.0], [1.0, 0.9, 0.7], [1.0, 0.75, 0.55]];
  var KIND_COL = { calmo: [0.24, 0.94, 0.69], nebulosa: [0.29, 0.55, 1.0], detritos: [1.0, 0.6, 0.3], mare: [1.0, 0.24, 0.43], atalho: [0.7, 0.42, 1.0] };
  var KIND_NOME = { calmo: 'Trecho calmo', nebulosa: 'Nebulosa', detritos: 'Campo de detritos', mare: 'Maré do buraco negro', atalho: 'Atalho de minhoca' };

  function buildGalaxy() {
    while (gal.children.length) { var c = gal.children[0]; gal.remove(c); disposeTree(c); }
    var rnd = rngFrom(G.seed + '~poeira');
    // poeira de estrelas
    var n = 9000, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), sz = new Float32Array(n), gl = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var r, th, y;
      if (rnd() < 0.22) { r = R * 0.34 * Math.pow(rnd(), 1.1); th = rnd() * 6.283; y = gauss(rnd) * (0.4 + 1.8 * Math.exp(-r / 7)); }
      else { r = R * 1.02 * Math.pow(rnd(), 0.62); th = ((rnd() * 4) | 0) * Math.PI / 2 + 2.4 * Math.log(1 + r / 6) + gauss(rnd) * (0.62 - 0.3 * r / R); y = gauss(rnd) * (0.18 + 0.9 * Math.exp(-r / 10)); }
      pos[i * 3] = Math.cos(th) * r; pos[i * 3 + 1] = y; pos[i * 3 + 2] = Math.sin(th) * r;
      var sc = STAR_COL[(rnd() * 4) | 0], br = 0.25 + rnd() * 0.5 + (r < 12 ? 0.2 : 0);
      col[i * 3] = sc[0] * br; col[i * 3 + 1] = sc[1] * br; col[i * 3 + 2] = sc[2] * br; sz[i] = 0.12 + rnd() * 0.22;
    }
    var dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); dg.setAttribute('aColor', new THREE.BufferAttribute(col, 3)); dg.setAttribute('aSize', new THREE.BufferAttribute(sz, 1)); dg.setAttribute('aGlow', new THREE.BufferAttribute(gl, 1));
    gal.add(new THREE.Points(dg, pointsMat()));
    // brilho do núcleo e nebulosas
    var core = new THREE.Sprite(new THREE.SpriteMaterial({ map: coreTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 })); core.scale.set(30, 30, 1); gal.add(core);
    var nb = 0;
    for (var gx = -R; gx <= R && nb < 40; gx += 5) for (var gz = -R; gz <= R && nb < 40; gz += 5) {
      var rr = Math.hypot(gx, gz); if (rr > R || rr < 10) continue;
      var v = G.noise(gx, gz); if (v > 0.63) {
        var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: v > 0.7 ? nebTexP : nebTexB, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: Math.min(0.7, (v - 0.55) * 2.2) }));
        s.position.set(gx, 0, gz); s.scale.set(9 + v * 6, 9 + v * 6, 1); gal.add(s); nb++;
      }
    }
    // escala: círculos de distância
    [10, 20, 30, 40].forEach(function (rad) {
      var pts = []; for (var k = 0; k <= 128; k++) { var a = k / 128 * 6.283; pts.push(new THREE.Vector3(Math.cos(a) * rad, -0.3, Math.sin(a) * rad)); }
      gal.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x1f2b55, transparent: true, opacity: 0.55 })));
    });
    // buraco negro
    bhGroup = new THREE.Group();
    bhGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 16), new THREE.MeshBasicMaterial({ color: 0x000000 })));
    var disc = new THREE.Mesh(new THREE.RingGeometry(2.1, 9, 96, 1), new THREE.ShaderMaterial({
      uniforms: { uTime: timeU }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: ['uniform float uTime; varying vec2 vUv;', 'void main(){ vec2 p = (vUv - 0.5) * 2.0; float rr = length(p); float ang = atan(p.y, p.x);',
        'float swirl = sin(ang * 3.0 + rr * 16.0 - uTime * 1.6) * 0.5 + 0.5;',
        'float band = smoothstep(0.23, 0.3, rr) * smoothstep(1.0, 0.45, rr);',
        'float heat = pow(1.0 - smoothstep(0.23, 0.9, rr), 1.6);',
        'vec3 col = mix(vec3(1.0, 0.35, 0.12), vec3(1.0, 0.93, 0.72), heat) * (0.55 + 0.7 * swirl) * (1.0 + 0.45 * cos(ang));',
        'float a = band * (0.4 + 0.6 * heat) * (0.6 + 0.4 * swirl);', 'gl_FragColor = vec4(col * a, a); }'].join('\n')
    }));
    disc.rotation.x = -Math.PI / 2; bhGroup.add(disc);
    var tide = new THREE.Mesh(new THREE.CircleGeometry(11.5, 64), new THREE.ShaderMaterial({
      uniforms: { uTime: timeU }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uTime; varying vec2 vUv; void main(){ float rr = length(vUv - 0.5) * 2.0; float a = smoothstep(0.3, 0.92, rr) * (1.0 - smoothstep(0.92, 1.0, rr)) * (0.2 + 0.05 * sin(uTime * 1.3)); gl_FragColor = vec4(vec3(1.0, 0.24, 0.43) * a, a); }'
    }));
    tide.rotation.x = -Math.PI / 2; tide.position.y = -0.1; bhGroup.add(tide);
    var photon = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 })); photon.scale.set(7.4, 7.4, 1); bhGroup.add(photon);
    gal.add(bhGroup);
    // arestas
    var segs = [], cols = [];
    G.edges.forEach(function (e) {
      var kc = KIND_COL[e.kind], al = e.shortcut ? 0.8 : 0.3;
      for (var i = 0; i < e.pts.length - 1; i++) { var p = e.pts[i], q = e.pts[i + 1]; segs.push(p.x, p.y, p.z, q.x, q.y, q.z); cols.push(kc[0] * al, kc[1] * al, kc[2] * al, kc[0] * al, kc[1] * al, kc[2] * al); }
    });
    var eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3)); eg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    edgeLines = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    gal.add(edgeLines);
    // estrelas-sistema (nós)
    var m = G.nodes.length, np = new Float32Array(m * 3);
    nodeAttrs = { color: new Float32Array(m * 3), size: new Float32Array(m), glow: new Float32Array(m) };
    G.nodes.forEach(function (nd, i) { np[i * 3] = nd.x; np[i * 3 + 1] = nd.y; np[i * 3 + 2] = nd.z; });
    var ng = new THREE.BufferGeometry();
    ng.setAttribute('position', new THREE.BufferAttribute(np, 3)); ng.setAttribute('aColor', new THREE.BufferAttribute(nodeAttrs.color, 3)); ng.setAttribute('aSize', new THREE.BufferAttribute(nodeAttrs.size, 1)); ng.setAttribute('aGlow', new THREE.BufferAttribute(nodeAttrs.glow, 1));
    nodePts = new THREE.Points(ng, pointsMat()); nodePts.frustumCulled = false; gal.add(nodePts);
    // A e B
    abGroup = new THREE.Group();
    [[G.A, 0x3cf0b0], [G.B, 0xffd24a]].forEach(function (p) {
      var nd = G.nodes[p[0]], sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: markTex, color: p[1], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
      sp.position.set(nd.x, nd.y, nd.z); sp.scale.set(3.6, 3.6, 1); abGroup.add(sp);
      var ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(nd.x, nd.y, nd.z), new THREE.Vector3(nd.x, nd.y + 7, nd.z)]), new THREE.LineBasicMaterial({ color: p[1], transparent: true, opacity: 0.6 }));
      abGroup.add(ln);
    });
    gal.add(abGroup);
    shipSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: coreTex, color: 0xbff4ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); shipSprite.scale.set(2.2, 2.2, 1); shipSprite.visible = false; gal.add(shipSprite);
    routeGroup = new THREE.Group(); gal.add(routeGroup);
  }

  function ribbon(pts, w, hex, alpha, flow) {
    var pos = [], uv = [], idx = [], u = 0, L = pts.length;
    for (var i = 0; i < L; i++) {
      var p = pts[i], q = pts[Math.min(i + 1, L - 1)], pr = pts[Math.max(i - 1, 0)];
      var dx = q.x - pr.x, dz = q.z - pr.z, l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2;
      if (i > 0) u += p.distanceTo(pts[i - 1]);
      pos.push(p.x + nx, p.y + 0.05, p.z + nz, p.x - nx, p.y + 0.05, p.z - nz); uv.push(u, 0, u, 1);
      if (i < L - 1) { var k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    var c = new THREE.Color(hex);
    var mat = new THREE.ShaderMaterial({
      uniforms: { uTime: timeU, uColor: { value: c }, uAlpha: { value: alpha }, uFlow: { value: flow } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uTime; uniform vec3 uColor; uniform float uAlpha; uniform float uFlow; varying vec2 vUv; void main(){ float e = 1.0 - abs(vUv.y * 2.0 - 1.0); float f = mix(1.0, 0.55 + 0.45 * sin(vUv.x * 2.4 - uTime * 4.0), uFlow); float a = pow(e, 0.7) * f * uAlpha; gl_FragColor = vec4(uColor * a * 1.4, a); }',
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    var m = new THREE.Mesh(g, mat); m.renderOrder = 5; m.frustumCulled = false; return m;
  }
  function pathPoints(path) {
    var out = [];
    for (var i = 0; i < path.length - 1; i++) {
      var e = edgeBetween(path[i], path[i + 1]), pts = e.a === path[i] ? e.pts : e.pts.slice().reverse();
      for (var k = (i === 0 ? 0 : 1); k < pts.length; k++) out.push(pts[k]);
    }
    return out;
  }

  function styleNodes() {
    var onAct = {}; ACT.forEach(function (id) { onAct[id] = 1; });
    var onRef = {}; if (S.ref) { RF.fast.forEach(function (id) { onRef[id] = 1; }); RF.safe.forEach(function (id) { onRef[id] = 1; }); }
    G.nodes.forEach(function (nd, i) {
      var sc = STAR_COL[Math.min(3, (nd.temp * 4) | 0)], boost = onAct[i] ? 1.8 : (onRef[i] ? 1.25 : 1), br = onAct[i] ? 1.4 : 0.9;
      nodeAttrs.size[i] = (0.55 + nd.temp * 0.25) * boost + (nd.ev ? 0.35 : 0);
      var cc = onAct[i] ? [0.68, 0.94, 1.0] : sc;
      nodeAttrs.color[i * 3] = cc[0] * br; nodeAttrs.color[i * 3 + 1] = cc[1] * br; nodeAttrs.color[i * 3 + 2] = cc[2] * br;
      nodeAttrs.glow[i] = nd.ev ? (isKnown(nd) ? (nd.ev.k === 'posto' ? 3 : 1) : 2) : 0;
      if (i === G.A || i === G.B) nodeAttrs.size[i] = 1.2;
    });
    var geo = nodePts.geometry; geo.attributes.aSize.needsUpdate = true; geo.attributes.aColor.needsUpdate = true; geo.attributes.aGlow.needsUpdate = true;
  }
  /* ---------- alpha 0.7: câmera, etiquetas e laço enxutos ---------- */
  var tagsEl = null, tags = [], v = new THREE.Vector3(), yaw = 0.5, pitch = 0.95, aspect = 1, desvio = { x: 0, y: 0 }, vivo = false, drag = null, zoom = 1;
  function mkTag(txt, cls, x, y, z) { var d = document.createElement('div'); d.className = 'tag ' + cls; d.textContent = txt; tagsEl.appendChild(d); tags.push({ el: d, x: x, y: y, z: z }); }
  function resize() {
    var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); aspect = w / h; cam.aspect = aspect;
    // empurra a galáxia para a parte livre da tela (os cartões cobrem o resto)
    cam.setViewOffset(w, h, desvio.x * w, desvio.y * h, w, h); cam.updateProjectionMatrix();
    scaleU.value = renderer.domElement.height / (2 * Math.tan(cam.fov * Math.PI / 360));
  }
  cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* sem captura */ } });
  cv.addEventListener('pointermove', function (e) { if (!drag) return; yaw -= (e.clientX - drag.x) * 0.008; pitch = Math.min(1.5, Math.max(0.35, pitch + (e.clientY - drag.y) * 0.006)); drag = { x: e.clientX, y: e.clientY }; });
  ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drag = null; }); });
  var last = 0;
  function quadro(now) {
    if (!vivo) return;
    requestAnimationFrame(quadro);
    if (now - last < 30) return; // menu: 30 quadros bastam e poupam bateria
    var dt = Math.min((now - last) / 1000, 0.1); last = now; timeU.value += dt;
    if (!drag && !api.calmo) yaw += dt * 0.04;
    desenhar();
  }
  function desenhar() {
    var d = Math.max(84, 66 / Math.min(1, aspect)) * zoom, cp = Math.cos(pitch);
    cam.position.set(d * cp * Math.sin(yaw), d * Math.sin(pitch), d * cp * Math.cos(yaw)); cam.lookAt(0, 0, 0);
    renderer.render(scene, cam);
    var w = cv.clientWidth, h = cv.clientHeight;
    tags.forEach(function (t) { v.set(t.x, t.y, t.z).project(cam); t.el.style.transform = 'translate(-50%,-100%) translate(' + Math.max(70, Math.min(w - 70, (v.x * 0.5 + 0.5) * w)).toFixed(1) + 'px,' + Math.max(26, (-v.y * 0.5 + 0.5) * h).toFixed(1) + 'px)'; });
  }
  var api = {
    calmo: false,
    carregar: function (g, el) {
      G = g; RF = { fast: g.rotas.curta.caminho, safe: g.rotas.longa.caminho }; tagsEl = el; el.textContent = ''; tags = [];
      buildGalaxy();
      var a = G.nodes[G.A], b = G.nodes[G.B];
      mkTag('Partida: ' + a.name, 'a', a.x, a.y + 7.4, a.z); mkTag('Chegada: ' + b.name, 'b', b.x, b.y + 7.4, b.z); mkTag('Buraco negro', 'bh', 0, 6, 0);
    },
    escolher: function (id) {
      ACT = G.rotas[id].caminho; styleNodes();
      while (routeGroup.children.length) { var c = routeGroup.children[0]; routeGroup.remove(c); disposeTree(c); }
      var cor = { curta: 0xff3d6e, media: 0xffc24a, longa: 0x3cf0b0 };
      ['curta', 'media', 'longa'].forEach(function (k) { if (k !== id) routeGroup.add(ribbon(pathPoints(G.rotas[k].caminho), 0.5, cor[k], 0.45, 0)); });
      routeGroup.add(ribbon(pathPoints(ACT), 1.7, cor[id], 1, api.calmo ? 0 : 1));
      routeGroup.add(ribbon(pathPoints(ACT), 0.5, 0xffffff, 0.9, 0));
    },
    enquadrar: function (x, y, z) { desvio.x = x; desvio.y = y; zoom = z || 1; resize(); },
    ligar: function () { if (vivo) return; vivo = true; resize(); last = 0; requestAnimationFrame(quadro); },
    desligar: function () { vivo = false; }, resize: resize, desenhar: desenhar, info: function () { return renderer.info.render; },
  };
  return api;
}
