/**
 * Recebe os relatos de bug da página do Snakes Neon 3D e envia para o e-mail do estúdio, com a imagem anexada.
 * Como instalar: veja o LEIA-ME.md desta pasta. Os relatos chegam no e-mail da conta que implantar o script.
 */
var LIMITE_POR_DIA = 60;               // protege a cota diária de e-mails da conta
var IMAGEM_MAX = 4 * 1024 * 1024;      // em bytes, depois de reduzida pela página

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.site) return resposta({ ok: true });            // campo invisível: só robô preenche
    var houve = limpar(d.houve, 800);
    if (!houve) return resposta({ ok: false, erro: 'vazio' });

    var anexos = [];
    if (d.imagem) {
      if (String(d.imagem).length > IMAGEM_MAX * 1.4) return resposta({ ok: false, erro: 'imagem grande' });
      var bytes = Utilities.base64Decode(d.imagem);
      if ((bytes[0] & 255) !== 0xFF || (bytes[1] & 255) !== 0xD8) return resposta({ ok: false, erro: 'imagem' });  // só JPEG
      anexos.push(Utilities.newBlob(bytes, 'image/jpeg', 'bug-snakes-neon.jpg'));
    }
    if (!dentroDoLimite()) return resposta({ ok: false, erro: 'limite do dia' });

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: 'Bug no Snakes Neon 3D: ' + houve.replace(/\s+/g, ' ').slice(0, 60),
      body: 'Aparelho: ' + (limpar(d.aparelho, 120) || 'não informado') +
        '\n\nO que estava fazendo: ' + (limpar(d.fez, 500) || 'não informado') +
        '\n\nO que aconteceu: ' + houve +
        '\n\nEnviado pela página https://alphaiatestudio.github.io/snakes-neon/',
      attachments: anexos
    });
    return resposta({ ok: true });
  } catch (erro) {
    console.error(erro);
    return resposta({ ok: false, erro: 'falha' });
  }
}

function limpar(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }

function dentroDoLimite() {
  var trava = LockService.getScriptLock();
  trava.waitLock(10000);
  try {
    var p = PropertiesService.getScriptProperties();
    var hoje = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd');
    var n = p.getProperty('dia') === hoje ? Number(p.getProperty('total')) : 0;
    if (n >= LIMITE_POR_DIA) return false;
    p.setProperties({ dia: hoje, total: String(n + 1) });
    return true;
  } finally { trava.releaseLock(); }
}

function resposta(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Rode uma vez para autorizar e conferir se o e-mail chega. */
function testar() {
  Logger.log(doPost({ postData: { contents: JSON.stringify({ aparelho: 'Teste', fez: 'Instalando o script', houve: 'Teste do envio de relatos' }) } }).getContent());
}
