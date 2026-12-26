# Alphaiate Studio · jogos

Jogos lançados pelo Alphaiate Studio. Cada jogo é um único arquivo HTML: abra no navegador e jogue.

Jogue online: https://alphaiatestudio.github.io/

| Jogo | Arquivo |
|---|---|
| Mining the Moon: Lunar Corps | `mining-the-moon/` (PWA: instala na tela inicial e abre offline) |
| SNAKES NEON 3D | `snakes-neon-3d-v2.9.html` |
| Tetris Neon 3D | `tetris-neon-3d.html` |

Página para clientes: [Alphaiate Soluções](https://alphaiatestudio.github.io/alphaiatesolucoes/), na pasta `alphaiatesolucoes/` (como editar: [LEIA-ME](alphaiatesolucoes/LEIA-ME.md)).

Documentação dos jogos: [README-snake.md](README-snake.md) e [README-tetris.md](README-tetris.md).

## Senha do navio

A página inicial tem o campo **SENHA DO NAVIO**, que abre uma demonstração do Alphaiate, o iate da tripulação do estúdio. O iate fica cifrado em `navio.json` e só abre com a senha. Para gerar de novo, rode no repositório `alpha-iate`:

```
node tools/gerar-demo.mjs <senha> <caminho deste repositório>/navio.json
```
