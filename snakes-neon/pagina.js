/* Lê conteudo.txt e monta a página. Para mudar textos, links, notícias e bugs, edite só o conteudo.txt. */
(function () {
  "use strict";

  var CAMPOS = ["frase", "aviso", "jogar", "apk", "data", "loja", "situacao", "link", "botao", "versao", "email", "envio", "rotulo", "outros", "estudio"];
  var SITUACAO_BUG = { aberto: "Aberto", analise: "Em análise", corrigido: "Corrigido" };
  var SITUACAO_ETAPA = { feito: "Feito", agora: "Agora", depois: "Depois" };

  function $(id) { return document.getElementById(id); }
  function semAcento(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

  function novoBloco(titulo) { return { titulo: titulo, campos: {}, texto: [] }; }

  function ler(bruto) {
    var partes = {}, parte = null, bloco = null, novoParagrafo = true;
    bruto.replace(/^\uFEFF/, "").split(/\r?\n/).forEach(function (linha) {
      var l = linha.trim(), m;
      if (l.indexOf("//") === 0) return;
      if (!l) { novoParagrafo = true; return; }
      if ((m = /^##\s*(.+)$/.exec(l))) {
        if (!parte) return;
        bloco = novoBloco(m[1]); parte.itens.push(bloco); novoParagrafo = true; return;
      }
      if ((m = /^#\s*(.+)$/.exec(l))) {
        parte = novoBloco(m[1]); parte.itens = []; partes[semAcento(m[1])] = parte; bloco = parte; novoParagrafo = true; return;
      }
      if (!bloco) return;
      // Só conta como campo se a palavra antes dos dois-pontos for conhecida; assim um texto pode ter ":" à vontade.
      if ((m = /^([^\s:]+)\s*:\s*(.*)$/.exec(l)) && CAMPOS.indexOf(semAcento(m[1])) >= 0) {
        bloco.campos[semAcento(m[1])] = m[2].trim(); return;
      }
      if (novoParagrafo || !bloco.texto.length) bloco.texto.push(l);
      else bloco.texto[bloco.texto.length - 1] += " " + l;
      novoParagrafo = false;
    });
    return partes;
  }

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // Aceita só https ou um arquivo deste site.
  function linkSeguro(u) {
    if (!u) return "";
    try {
      var x = new URL(u, location.href);
      return x.protocol === "https:" || x.origin === location.origin ? x.href : "";
    } catch (e) { return ""; }
  }

  function botao(texto, url, cheio) {
    var a = el("a", "btn" + (cheio ? " cheio" : ""), texto);
    a.href = url;
    if (new URL(url).origin !== location.origin) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function paragrafos(alvo, textos) {
    textos.forEach(function (t) {
      var p = el("p");
      t.split(/(https:\/\/[^\s<>"]*[^\s<>".,;:!?)])/).forEach(function (pedaco, i) {
        if (i % 2) { var a = el("a", "", pedaco); a.href = pedaco; a.rel = "noopener"; p.appendChild(a); }
        else if (pedaco) p.appendChild(document.createTextNode(pedaco));
      });
      alvo.appendChild(p);
    });
  }

  function dataPorExtenso(s) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s || "");
    if (!m || +m[2] < 1 || +m[2] > 12) return { texto: s || "", iso: "" };
    var meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    return { texto: +m[1] + " de " + meses[m[2] - 1] + " de " + m[3], iso: m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0") };
  }

  function topo(p) {
    if (p.campos.frase) $("frase").textContent = p.campos.frase;
    if (p.campos.estudio) $("visao").textContent = p.campos.estudio;
    var jogar = linkSeguro(p.campos.jogar), apk = linkSeguro(p.campos.apk);
    if (jogar) $("jogar").href = jogar;
    var outros = linkSeguro(p.campos.outros);
    if (outros) Array.prototype.forEach.call(document.querySelectorAll("a.outros"), function (a) { a.href = outros; });
    $("aviso").textContent = p.campos.aviso || "";
    if (apk) {
      if (p.campos.aviso) $("aviso").appendChild(document.createTextNode(". "));
      var a = el("a", "", "Baixar o APK de teste para Android");
      a.href = apk; a.setAttribute("download", "");
      $("aviso").appendChild(a);
    }
  }

  function lancamento(p) {
    $("rotulo").textContent = p.campos.rotulo || "";
    $("data").textContent = p.campos.data || "Data a anunciar";
    paragrafos($("lancTexto"), p.texto);
    p.itens.forEach(function (it) {
      var s = semAcento(it.campos.situacao || "");
      if (!SITUACAO_ETAPA[s]) s = "depois";
      var li = el("li", s), trilho = el("div", "trilho");
      trilho.setAttribute("aria-hidden", "true");
      for (var i = 0; i < 6; i++) trilho.appendChild(el("i"));
      li.appendChild(trilho);
      li.appendChild(el("span", "sit", SITUACAO_ETAPA[s]));
      li.appendChild(el("h3", "", it.titulo));
      if (it.campos.data) li.appendChild(el("p", "quando", it.campos.data));
      paragrafos(li, it.texto);
      $("etapas").appendChild(li);
    });
    var loja = linkSeguro(p.campos.loja);
    if (loja) $("lojaBox").appendChild(botao("Ver na Play Store", loja, true));
  }

  var ICONES = { "chat.whatsapp.com": "whatsapp.svg", "groups.google.com": "google-grupos.svg" };

  function grupo(p) {
    p.itens.forEach(function (it) {
      var c = el("article"), url = linkSeguro(it.campos.link);
      c.appendChild(el("h3", "", it.titulo));
      var icone = url && ICONES[new URL(url).hostname];
      if (icone) {
        var img = el("img", "icone");
        img.src = "img/" + icone; img.alt = ""; img.width = img.height = 48;
        c.insertBefore(img, c.firstChild);
      }
      paragrafos(c, it.texto);
      var b = url ? botao(it.campos.botao || "Abrir", url, true) : el("p", "breve", "Link em breve");
      c.appendChild(b);
      $("grupos").appendChild(c);
    });
  }

  function noticias(p) {
    p.itens.forEach(function (it) {
      var a = el("article"), d = dataPorExtenso(it.campos.data), t = el("time", "", d.texto), corpo = el("div");
      if (d.iso) t.dateTime = d.iso;
      corpo.appendChild(el("h3", "", it.titulo));
      paragrafos(corpo, it.texto);
      a.appendChild(t); a.appendChild(corpo);
      $("listaNoticias").appendChild(a);
    });
    if (!p.itens.length) $("listaNoticias").appendChild(el("p", "vazio", "Nenhuma notícia por enquanto."));
  }

  function bugs(p) {
    var lista = p.itens.map(function (it) {
      var s = semAcento(it.campos.situacao || "");
      return { it: it, s: SITUACAO_BUG[s] ? s : "aberto" };
    });
    function mostrar(filtro) {
      $("listaBugs").textContent = "";
      lista.filter(function (b) { return !filtro || b.s === filtro; }).forEach(function (b) {
        var li = el("li"), corpo = el("div");
        li.appendChild(el("span", "selo s-" + b.s, SITUACAO_BUG[b.s]));
        corpo.appendChild(el("h3", "", b.it.titulo));
        paragrafos(corpo, b.it.texto);
        if (b.it.campos.versao) corpo.appendChild(el("p", "versao", "Visto em: " + b.it.campos.versao));
        li.appendChild(corpo);
        $("listaBugs").appendChild(li);
      });
      if (!$("listaBugs").children.length) $("listaBugs").appendChild(el("li", "vazio", "Nenhum bug nesta situação."));
      Array.prototype.forEach.call($("filtros").children, function (b) { b.setAttribute("aria-pressed", String(b.value === filtro)); });
    }
    [""].concat(Object.keys(SITUACAO_BUG)).forEach(function (s) {
      var n = lista.filter(function (b) { return !s || b.s === s; }).length;
      var b = el("button", "", (s ? SITUACAO_BUG[s] : "Todos") + " (" + n + ")");
      b.type = "button"; b.value = s;
      b.addEventListener("click", function () { mostrar(s); });
      $("filtros").appendChild(b);
    });
    mostrar("");
  }

  function perguntas(p) {
    p.itens.forEach(function (it) {
      var d = el("details"), r = el("div", "resposta");
      d.appendChild(el("summary", "", it.titulo));
      paragrafos(r, it.texto);
      d.appendChild(r);
      $("listaFaq").appendChild(d);
    });
    // Sem perguntas no conteudo.txt, a parte e o atalho somem.
    if (!p.itens.length) { $("faq").hidden = true; document.querySelector('a[href="#faq"]').hidden = true; }
  }

  /* Relato de bug. Com "envio" preenchido no conteudo.txt, vai direto (texto e imagem) para o e-mail do estúdio.
     Sem ele: no celular abre o menu de compartilhar com a imagem junto; no computador baixa a imagem reduzida e abre o e-mail. */
  var LADO_MAX = 1600, ENTRADA_MAX = 15 * 1024 * 1024;

  function reduzir(arquivo) {
    return new Promise(function (ok, erro) {
      var url = URL.createObjectURL(arquivo), img = new Image();
      img.onerror = function () { URL.revokeObjectURL(url); erro(new Error("imagem")); };
      img.onload = function () {
        var k = Math.min(1, LADO_MAX / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement("canvas"), x = c.getContext("2d");
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
        x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? ok(new File([b], "bug-snakes-neon.jpg", { type: "image/jpeg" })) : erro(new Error("imagem")); }, "image/jpeg", 0.82);
      };
      img.src = url;
    });
  }

  function emBase64(arquivo) {
    return new Promise(function (ok, erro) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(",")[1]); };
      r.onerror = erro;
      r.readAsDataURL(arquivo);
    });
  }

  function relato(email, envio) {
    var imagem = null, escolha = 0, direto = /^https:\/\/script\.google\.com\//.test(envio) ? envio : "";
    var celular = window.matchMedia("(pointer: coarse)").matches;

    function dizer(t) { $("retorno").textContent = t; }
    function podeCompartilhar() { return !!(imagem && celular && navigator.canShare && navigator.canShare({ files: [imagem] })); }
    function rotulo() { $("enviar").textContent = direto ? "Enviar relato" : podeCompartilhar() ? "Compartilhar por e-mail" : "Abrir no e-mail"; }
    function tirar() { escolha++; imagem = null; $("r-imagem").value = ""; $("amostra").hidden = true; $("enviar").disabled = false; rotulo(); }
    function texto() {
      return "Aparelho: " + ($("r-aparelho").value.trim() || "não informado") +
        "\n\nO que eu estava fazendo: " + ($("r-fez").value.trim() || "não informado") +
        "\n\nO que aconteceu: " + $("r-houve").value.trim();
    }

    $("relatoComo").textContent = direto
      ? "O relato vai direto para o e-mail do estúdio. Não pedimos seu nome nem seu contato."
      : "O relato abre no seu aplicativo de e-mail, pronto para enviar.";
    rotulo();

    $("r-imagem").addEventListener("change", function () {
      var f = this.files[0], n = ++escolha;
      imagem = null; $("amostra").hidden = true; $("enviar").disabled = false; dizer(""); rotulo();
      if (!f) return;
      if (f.size > ENTRADA_MAX) { tirar(); dizer("Essa imagem passa de 15 MB. Escolha uma menor."); return; }
      $("enviar").disabled = true;
      reduzir(f).then(function (r) {
        if (n !== escolha) return;
        imagem = r;
        var l = new FileReader();
        l.onload = function () { if (n === escolha) { $("amostraImg").src = l.result; $("amostra").hidden = false; } };
        l.readAsDataURL(r);
        $("enviar").disabled = false; rotulo();
      }).catch(function () {
        if (n === escolha) { tirar(); dizer("Não deu para abrir esse arquivo. Tente uma imagem JPG ou PNG."); }
      });
    });
    $("tirar").addEventListener("click", tirar);

    function abrirEmail() {
      var corpo = texto();
      if (imagem) {
        var a = el("a"); a.href = URL.createObjectURL(imagem); a.download = imagem.name; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
        corpo += "\n\n(Anexe aqui a imagem " + imagem.name + ", que está nos seus downloads.)";
      }
      location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Bug no Snakes Neon 3D") + "&body=" + encodeURIComponent(corpo.replace(/\n/g, "\r\n"));
      dizer(imagem
        ? "Baixamos a imagem reduzida (" + imagem.name + "). Anexe esse arquivo ao e-mail antes de enviar."
        : "Se o seu e-mail não abriu, copie o relato e envie para " + email + ".");
    }

    function enviarDireto() {
      $("enviar").disabled = true; dizer("Enviando...");
      (imagem ? emBase64(imagem) : Promise.resolve("")).then(function (b64) {
        // Texto simples de propósito: evita a checagem prévia do navegador, que o Apps Script não responde.
        return fetch(direto, { method: "POST", body: JSON.stringify({ aparelho: $("r-aparelho").value.trim(), fez: $("r-fez").value.trim(), houve: $("r-houve").value.trim(), site: $("r-site").value, imagem: b64 }) });
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (!r.ok) throw new Error(r.erro || "envio");
        $("relato").reset(); tirar();
        dizer("Relato enviado. Obrigado por ajudar a melhorar o jogo.");
      }).catch(function (e) {
        console.error(e);
        $("enviar").disabled = false;
        dizer("Não deu para enviar agora. Tente de novo ou copie o relato e mande para " + email + ".");
      });
    }

    $("relato").addEventListener("submit", function (e) {
      e.preventDefault();
      if (direto) return enviarDireto();
      if (!podeCompartilhar()) return abrirEmail();
      navigator.share({ files: [imagem], title: "Bug no Snakes Neon 3D", text: "Para: " + email + "\n\n" + texto() }).then(
        function () { dizer("Confira se o destinatário é " + email + "."); },
        function (erro) { if (erro.name !== "AbortError") abrirEmail(); });
    });
    $("copiar").addEventListener("click", function () {
      if (!$("relato").reportValidity()) return;
      Promise.resolve().then(function () { return navigator.clipboard.writeText(texto()); }).then(
        function () { dizer("Relato copiado. Cole no grupo ou envie para " + email + "."); },
        function () { dizer("Não deu para copiar. Selecione o texto e copie manualmente."); });
    });
    var a = el("a", "", email); a.href = "mailto:" + email;
    $("contato").appendChild(a);
  }

  var vazio = { campos: {}, texto: [], itens: [] };
  fetch("conteudo.txt", { cache: "no-cache" }).then(function (r) {
    if (!r.ok) throw new Error("conteudo.txt: " + r.status);
    return r.text();
  }).then(function (t) {
    var c = ler(t);
    topo(c.topo || vazio);
    lancamento(c.lancamento || vazio);
    grupo(c.grupo || vazio);
    noticias(c.noticias || vazio);
    bugs(c.bugs || vazio);
    perguntas(c.perguntas || vazio);
    relato((c.bugs || vazio).campos.email || "alphaiatestudio@gmail.com", (c.bugs || vazio).campos.envio || "");
    // As partes só ganham altura agora; refaz o salto de links como /snakes-neon/#bugs.
    if (location.hash.length > 1 && $(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView({ behavior: "instant" });
  }).catch(function (e) {
    console.error(e);
    $("falha").hidden = false;
    Array.prototype.forEach.call(document.querySelectorAll(".parte"), function (s) { s.hidden = true; });
  });
})();
