# Legendas das imagens

Os prints do jogo (01 a 09) foram feitos em 10/12/2026 com Chrome headless (automático), pelo link publicado no GitHub Pages, numa sala separada (`divulgacao`). Os jogadores "Ana", "Beto", "Caio" e "Duda" são controles simulados, não pessoas reais. A tela foi aberta com `?webgl`, porque o WebGPU headless não aparece em prints. Os esquemas (10 a 14) foram desenhados em HTML pelo Claude Code e convertidos em PNG. Nenhuma imagem foi gerada por modelo de imagem, e nenhuma pessoa aparece.

| Arquivo | O que mostra | Origem |
|---|---|---|
| `../capa.png` | Capa: a arena do pega-pega com dois celulares-controle e o título | montagem em HTML (Claude Code) a partir dos prints 01, 02 e 03 |
| `01-tela-arena-pega-pega.png` | A tela-console no meio de uma rodada: Beto, de chapéu vermelho, está com o pega; à direita, QR code e placar | print automático (Chrome headless) |
| `02-celular-com-o-pega.png` | O celular de quem está com o pega: fundo vermelho, "VOCÊ ESTÁ COM O PEGA!", tempo e botão CORRER | print automático (viewport de celular) |
| `03-celular-fuja.png` | O celular de quem foge: "FUJA!", quem está com o pega e o relógio | print automático (viewport de celular) |
| `04-celular-entrada.png` | A primeira tela do controle: apelido, botão Entrar e o aviso sobre os dados anônimos | print automático (viewport de celular) |
| `05-tela-esperando-qr.png` | A tela antes de alguém entrar: arena vazia e QR code | print automático |
| `06-tela-painel-de-dados.png` | O painel de dados (tecla P): tempo até achar a tela, aparelho, toque ou inclinação, ping | print automático (dados de controles simulados) |
| `07-celular-fim-da-rodada.png` | O ranking do fim da rodada no celular | print automático (resultado de controles simulados) |
| `08-pinta-chao-jogador.png` | Pinta Chão, a versão testada pela turma em 17/11, na visão de um jogador | print automático |
| `09-pinta-chao-painel-observador.png` | Pinta Chão: o painel do observador, que media WebGPU × WebGL e as conexões | print automático |
| `10-esquema-antes-e-depois.png` | Esquema: o que mudou entre o Pinta Chão (17/11) e o Pega-Pega · Console (10/12) | esquema em HTML (Claude Code) |
| `11-esquema-como-funciona.png` | Esquema: o celular manda a direção, a tela decide tudo, e os navegadores se encontram por relays públicos | esquema em HTML (Claude Code) |
| `12-esquema-onde-foi-a-friccao.png` | Esquema: o que saiu e o que apareceu de fricção | esquema em HTML (Claude Code) |
| `13-esquema-turn-10-12.png` | Esquema: em 10/12, sem TURN a conexão falhou na rede da faculdade; com TURN, funcionou | esquema em HTML (Claude Code) |
| `14-linha-do-tempo.png` | Linha do tempo de 09/09 a 10/12 | esquema em HTML (Claude Code) |
| `15-print-real-10-12-com-turn.png` | **Print real** da tela em 10/12, na rede da faculdade, com o TURN ligado: o celular do aluno ("KinhoAaa") entrou na arena. O QR e o link foram borrados porque continham a senha do TURN (já apagada) | print feito pelo aluno no dia, borrado com Python/PIL |
