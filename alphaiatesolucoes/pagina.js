(function () {
  var $ = function (s) { return document.querySelector(s); };
  var todos = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Menu do celular
  var menu = $('#menu'), nav = $('#nav');
  function abre(sim) { nav.classList.toggle('aberto', sim); menu.setAttribute('aria-expanded', sim); }
  menu.addEventListener('click', function () { abre(menu.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') abre(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('aberto')) { abre(false); menu.focus(); }
  });

  // Filtro do portfólio
  var filtros = todos('.filtros button');
  filtros.forEach(function (b) {
    b.addEventListener('click', function () {
      filtros.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $('.cartoes').classList.toggle('inteiro', b.value === 'todos');
      todos('[data-area]').forEach(function (c) {
        c.hidden = b.value !== 'todos' && c.dataset.area.split(' ').indexOf(b.value) < 0;
      });
    });
  });

  // Contato: só aparece o que estiver preenchido em contato.js
  var c = window.CONTATO || {}, zap = String(c.whatsapp || '').replace(/\D/g, ''), email = String(c.email || '').trim();
  function link(href, texto) {
    var a = document.createElement('a'); a.href = href; a.textContent = texto; $('#canais').appendChild(a);
  }
  if (c.instagram) link('https://www.instagram.com/' + encodeURIComponent(c.instagram) + '/', 'Instagram: @' + c.instagram);
  if (!zap && !email) return;
  if (zap) link('https://wa.me/' + zap, 'Falar pelo WhatsApp');
  if (email) link('mailto:' + email, email);
  document.body.classList.add('com-contato');
  $('#enviar').textContent = zap ? 'Continuar no WhatsApp' : 'Continuar no e-mail';
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = 'Olá! Sou ' + $('#nome').value.trim() + ', da empresa ' + $('#empresa').value.trim() +
      '.\nQuero melhorar: ' + $('#problema').value.trim();
    location.href = zap ? 'https://wa.me/' + zap + '?text=' + encodeURIComponent(t)
      : 'mailto:' + email + '?subject=' + encodeURIComponent('Pedido de diagnóstico') + '&body=' + encodeURIComponent(t);
  });
})();
