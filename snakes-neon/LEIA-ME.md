# Página de lançamento do Snakes Neon 3D

Endereço: https://alphaiatestudio.github.io/snakes-neon/

## Como editar pelo navegador ou celular

1. Abra https://github.com/alphaiatestudio/alphaiatestudio.github.io/edit/main/snakes-neon/conteudo.txt (entre com a conta do estúdio).
2. Mude o texto. As instruções estão no próprio arquivo, nas linhas que começam com `//`.
3. Toque em **Commit changes**. A página costuma atualizar em alguns minutos.

| Quero... | O que fazer no `conteudo.txt` |
|---|---|
| Pôr o link do grupo | Parte `# GRUPO`, colar depois de `link:` |
| Anunciar a data | Parte `# LANÇAMENTO`, trocar o texto de `data:` |
| Publicar uma notícia | Parte `# NOTÍCIAS`, copiar um bloco `##` para cima dos outros e trocar o texto |
| Anotar um bug | Parte `# BUGS`, copiar um bloco `##` e trocar o texto |
| Marcar um bug como resolvido | Trocar para `situação: corrigido` |
| Mudar as datas previstas | Parte `# LANÇAMENTO`, trocar `data:` no topo da parte e dentro das etapas |
| Mudar o FAQ | Parte `# PERGUNTAS`, copiar um bloco `##` (pergunta) e escrever a resposta embaixo |
| Avançar uma etapa | Parte `# LANÇAMENTO`, trocar `situação:` para `feito`, `agora` ou `depois` |
| Trocar a versão do jogo | Parte `# TOPO`, trocar `aviso:`, `jogar:` e `apk:` |

Errou? Em **History**, no mesmo arquivo, dá para ver e recuperar a versão anterior.

## Receber os relatos de bug com imagem direto no e-mail

Sem esta etapa, o relato abre no e-mail do jogador: no celular a imagem vai junto pelo menu de compartilhar; no computador ele precisa anexar a imagem baixada. Para receber direto:

1. Entre em https://script.google.com com a conta do estúdio e crie um **Novo projeto**.
2. Apague o que estiver lá e cole o conteúdo de `receber-relatos.gs`.
3. Escolha a função `testar`, clique em **Executar** e autorize. Deve chegar um e-mail de teste.
4. **Implantar > Nova implantação > App da Web**. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**.
5. Copie o endereço que termina em `/exec` e cole em `envio:`, na parte `# BUGS` do `conteudo.txt`.

## Os outros arquivos

`index.html` (estrutura), `pagina.css` (visual) e `pagina.js` (leitura do conteúdo) não precisam ser mexidos no dia a dia. Fontes Rajdhani e Atkinson Hyperlegible, licença SIL Open Font License 1.1.
