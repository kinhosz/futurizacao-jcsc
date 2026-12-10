# conversas/

As conversas com IA que fizeram o projeto, exportadas do Claude Code (`~/.claude/projects/`, pasta do projeto).

| Data | Arquivos | Do que trata |
|---|---|---|
| 17/11/2026 | `claude-code/2026-11-17_teste-pinta-chao.{jsonl,md}` | passo a passo do teste com a turma; a IA desaconselha mudar a arena no dia |
| 08/12/2026 | `claude-code/2026-12-08_versao-final-pega-pega.{jsonl,md}` | versão final (Pega-Pega · Console), testes automáticos, `REGISTRO.md` |
| 10/12/2026 | `claude-code/2026-12-10_rede-faculdade-turn.{jsonl,md}` | rede da faculdade bloqueia, TURN opcional, conta na Metered, demo |
| 10/12/2026 | `claude-code/2026-12-10_entrega-final.{jsonl,md}` | esta entrega: conversas, prints, documentos, teste do handoff |

- **`.jsonl`:** o arquivo original do Claude Code, com tudo (mensagens, chamadas de ferramenta e saídas).
- **`.md`:** versão legível, só com as mensagens e um resumo das ferramentas.

## O que foi tirado antes de subir

- usuário e senha da credencial TURN da Metered (trocados por `[USUARIO-TURN-REMOVIDO]` e `[SENHA-TURN-REMOVIDA]`). A credencial já tinha sido apagada na Metered em 10/12;
- endereços de e-mail (`[EMAIL-REMOVIDO]`);
- o link da sala do Meet da aula;
- o IP local da rede de casa (`192.168.x.x`);
- **todas as imagens** coladas ou lidas na conversa (prints do painel da Metered, que mostravam a senha, e prints do jogo). No lugar, ficou a nota "[imagem removida na exportação]".

A limpeza foi feita com um script Python. Depois, uma busca confirmou que não sobrou senha, usuário TURN, e-mail nem imagem em base64.

## O que não está aqui

As conversas das etapas de **setembro a 15/11** (skill de futurização, mapa de futuro, ideias e a primeira versão do jogo, o Pinta Chão) **não foram guardadas**. Procurei em todas as pastas de sessões do Claude Code deste computador, e nenhuma menciona o projeto antes de 17/11. O `experimento/ideias.md` já declarava em 14/10 que a sessão das ideias não ficou registrada.
