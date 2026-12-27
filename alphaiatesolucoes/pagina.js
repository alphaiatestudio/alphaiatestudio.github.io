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
  var planilha = String(c.planilha || '').trim();
  function link(href, texto) {
    var a = document.createElement('a'); a.href = href; a.textContent = texto; $('#canais').appendChild(a);
  }
  if (c.instagram) link('https://www.instagram.com/' + encodeURIComponent(c.instagram) + '/', 'Instagram: @' + c.instagram);
  if (!zap && !email && !planilha) return;
  if (zap) link('https://wa.me/' + zap, 'Falar pelo WhatsApp');
  if (email) link('mailto:' + email, email);
  document.body.classList.add('com-contato');
  if (planilha) return ligaPlanilha();
  $('#enviar').textContent = zap ? 'Continuar no WhatsApp' : 'Continuar no e-mail';
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = 'Olá! Sou ' + $('#nome').value.trim() + ', da empresa ' + $('#empresa').value.trim() +
      '.\nQuero melhorar: ' + $('#problema').value.trim();
    location.href = zap ? 'https://wa.me/' + zap + '?text=' + encodeURIComponent(t)
      : 'mailto:' + email + '?subject=' + encodeURIComponent('Pedido de diagnóstico') + '&body=' + encodeURIComponent(t);
  });

  // Envio direto para a planilha (Apps Script)
  function ligaPlanilha() {
    var botao = $('#enviar'), retorno = $('#retorno'), contato = $('#contato-cliente'), id = novoId();
    $('#campo-contato').hidden = false; contato.required = true;
    botao.textContent = 'Enviar pedido';
    $('#aviso').textContent = 'Seus dados ficam em uma planilha privada da Alphaiate Soluções, no Google, e servem só para responder ao seu pedido.' +
      (email ? ' Para apagar, escreva para ' + email + '.' : '');
    contato.addEventListener('input', function () { contato.setCustomValidity(''); });
    botao.addEventListener('click', function () {
      contato.setCustomValidity(!contato.value.trim() || contatoValido(contato.value.trim()) ? '' : 'Escreva um e-mail ou um WhatsApp com DDD.');
    });
    $('#form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (botao.disabled) return;
      botao.disabled = true; botao.textContent = 'Enviando…'; retorno.textContent = '';
      var corte = window.AbortController ? new AbortController() : null;
      var relogio = setTimeout(function () { if (corte) corte.abort(); }, 30000);
      // text/plain evita a consulta prévia do navegador, que o Apps Script não responde
      fetch(planilha, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: corte ? corte.signal : undefined,
        body: JSON.stringify({ id: id, nome: $('#nome').value, empresa: $('#empresa').value, contato: contato.value, problema: $('#problema').value, site: $('#site').value })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) throw new Error(j.erro);
        $('#form').reset(); id = novoId();
        retorno.textContent = 'Pedido recebido. A resposta vai para o contato que você informou.';
      }).catch(function () {
        // O mesmo id segue na nova tentativa, então um envio que chegou não duplica
        retorno.textContent = 'Não consegui confirmar o envio. Confira a internet e tente de novo: seu texto continua aqui.' + (email ? ' Se preferir, escreva para ' + email + '.' : '');
      }).then(function () { clearTimeout(relogio); botao.disabled = false; botao.textContent = 'Enviar pedido'; });
    });
  }
  function novoId() {
    var s = ''; while (s.length < 20) s += Math.random().toString(36).slice(2);
    return s.slice(0, 20);
  }
  function contatoValido(v) {
    var n = v.replace(/\D/g, '').length;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || (/^[\d\s()+.\-]+$/.test(v) && n >= 10 && n <= 15);
  }
})();
