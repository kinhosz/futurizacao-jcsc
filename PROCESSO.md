# PROCESSO.md — como eu fiz, passo a passo

**Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação

> Este arquivo foi redigido pelo Claude Code em 10/12/2026, em primeira pessoa, a partir do `git log`, dos arquivos do repositório e das conversas em [`conversas/`](conversas/). Cada afirmação aponta para a prova. O que não tem prova está dito como sem registro.

**Sobre o histórico:** o projeto nasceu no git. O repositório começa em 09/09/2026 (commit `823df69`) e tem 17 commits até 10/12, em 6 dias de trabalho diferentes, não um envio único.

**Sobre as conversas:** só as sessões do Claude Code de **17/11, 08/12 e 10/12** estão guardadas (em `conversas/claude-code/`). As conversas das etapas de setembro a 15/11 (skill, mapa, ideias e a primeira versão do jogo) **não estão nesta máquina**. O `experimento/ideias.md` já registrava em 14/10 que "a sessão em que essas ideias foram discutidas não ficou registrada". Para essas etapas, a prova é só o commit e o arquivo.

---

## Etapa 0 — Skill de futurização (09/09)

- **O que eu queria:** um método que gerasse um mapa de futuro de um tema, sem aceitar tecnologia já madura.
- **O que pedi à IA, e a qual:** Claude Code (Sonnet 5, segundo o `SKILL.md`). Pedi que escrevesse a skill e a rodasse num tema de teste (autenticação sem terceiros).
- **O que ela produziu:** `SKILL.md`, a rodada completa em `TESTE.md` e o `ESTUDO.md` sobre os métodos (commit `823df69`).
- **O que eu recusei ou corrigi:** a IA pôs prazos de 2031 e 2032 em quatro efeitos de 3ª ordem, embora eu tivesse pedido horizonte 2030. Percebi ao comparar o YAML com a entrevista e registrei em `DUVIDAS.md`. Mantive o `TESTE.md` sem edição para ele continuar fiel ao que a IA gerou.
- **Conversa:** não guardada.

## Etapa 1 — Mapa de futuro do tema 15 (06 a 08/10)

- **O que eu queria:** o mapa do tema "o navegador como console" e os slides da apresentação do movimento 2.
- **IA:** a skill da etapa 0, no Claude Code (o `skill_usada: futurizacao-jcsc` está no cabeçalho do mapa).
- **O que ela produziu:** `tendencia-o-navegador-como-console-3d-e-xr-sem-instalacao.md` (62 fontes, 3 disrupções-raiz), `apresentacao/slides.html` e `slides.pdf`, e o `roteiro.md` (commit `b41f616`).
- **O que eu mudei:** pedi um slide de explicação antes de cada roda (`1e13b27`) e um slide inicial explicando XR, compute shader e ruptura (`7022acf`). Também tirei do roteiro a parte de preparação pessoal (`0391cca`), que foi para um arquivo fora do git (`.gitignore`).
- **Conversa:** não guardada.

## Etapa 2 — Ideias do experimento (14/10)

- **O que eu queria:** 3 ideias de experimento ligadas ao mapa.
- **IA:** Claude Code. Ela gerou 9 candidatas, cada uma ligada a uma seção do mapa (`experimento/ideias.md`, commit `ced806d`).
- **O que eu aceitei e o que recusei:** **a escolha das 3 (A, B e C) foi minha.** A IA gerou e organizou, mas não escolheu. Deixei de fora a "três portas" que o próprio mapa sugeria.
- **O que ficou de fora:** o confronto com o mapa do professor não entrou de forma estruturada, e isso está declarado no próprio `ideias.md`.
- **Conversa:** não guardada (declarado no `ideias.md`).

## Etapa 3 — Pinta Chão, a versão do teste (15/11)

- **O que eu queria:** um jogo 3D multiplayer que fosse só um link, sem servidor de jogo, com um painel que medisse a fricção (tempo até entrar, WebGPU × WebGL, falhas de conexão).
- **O que foi feito:** `experimento/index.html` e `jogo.js` (commit `7f67323`), ajustes no painel (`67fcc68`, `1e9fe88`), as apostas e os testes prévios no README (`b8b04c3`) e as notas do dia do teste (`45d45ab`).
- **Uso de IA:** sem registro. Os commits dessa data não têm a linha `Co-Authored-By` da IA, e a conversa não foi guardada. Não dá para provar, nem num sentido nem no outro, quanto a IA participou.
- **Como conferi:** testes próprios em 15/11, registrados no `experimento/README.md`. Três aparelhos no mesmo Wi-Fi conectaram em 1 a 2 s. Uma pessoa no Brasil conectou comigo na Bélgica. O meu iPhone no 4G **não** conectou.
- **Decisão:** não pôr TURN. Medir a falha fazia parte da pergunta.

## Etapa 4 — O teste com a turma (17/11)

- **O que eu queria:** um passo a passo para conduzir o teste sem conduzir a turma.
- **O que pedi à IA:** o passo a passo, e se valia a pena um PR para aumentar o número de ladrilhos ([conversa de 17/11](conversas/claude-code/2026-11-17_teste-pinta-chao.md)).
- **O que a IA recusou, e eu aceitei:** a IA recomendou **não** mudar o tamanho da arena no dia do teste. Os motivos: o que estava testado era 20×20, a mensagem do chão ficaria até 4 vezes maior e pesaria na rede (justamente o que o experimento mede), e isso não mudava nenhuma das apostas. Não fiz a mudança.
- **Como conferi:** a IA checou no `git log -p` que a sala padrão `aula` existia desde o primeiro commit, quando eu achei que as salas tinham mudado.
- **Onde travei:** não baixei o JSON do painel. Os números do `REGISTRO.md` são de memória, e isso está dito no registro.

## Entre 15/11 e 08/12 — a apresentação final de 30 minutos

- O calendário da disciplina marcava a minha apresentação final de 30 minutos para **26/11** (online).
- Não há commit, arquivo nem conversa desse período, e não há slides dela. A conversa de 08/12 começa com "precisamos fazer o projeto final, mas eu não tenho nenhuma ideia". Ou seja, a versão final ainda não existia em 26/11.

## Etapa 5 — A versão final: Pega-Pega · Console (08/12)

[Conversa de 08/12](conversas/claude-code/2026-12-08_versao-final-pega-pega.md)

- **O que eu pedi:** "não tenho nenhuma ideia… só quero qualquer projeto que case com a ideia que eu apresentei", para apresentar no dia seguinte.
- **O que a IA fez primeiro:** em vez de um projeto novo, transformou o Pinta Chão na minha Ideia A ("o projetor é o console, o celular é o controle"). Também corrigiu a data: a entrega era 10/12, não "amanhã".
- **O que eu recusei:** a primeira versão era um **Pinta Chão · Console**. Achei simples demais e pedi "algo 3D mais legal… pega-pega". A IA refez como pega-pega 3D, com bonecos, obstáculos, botão de correr e vibração.
- **O que a IA recusou fazer:** inventar os dados do teste. O rascunho do `REGISTRO.md` saiu com `[PREENCHER]`, e ela me fez 14 perguntas. Também apontou que a troca para pega-pega **não** tinha vindo do teste, e que eu não devia inventar um motivo. Quando respondi, apareceu o motivo real: na rodada de 17/11, gente ficou parada.
- **O que eu aceitei, e por quê:** a arquitetura "tela é o console", porque resolve os ladrilhos sumindo (uma cópia só do jogo) e é o foco das minhas apresentações. Também a reescrita do `REGISTRO.md` no formato da página do movimento 3 (commit `0382af2`) e o preenchimento com as minhas respostas (`39bb2ae`).
- **O que a IA pediu para eu conferir:** ela reescreveu "algumas pessoas que estavam com 4G" como "quem estava no 4G não conseguiu se conectar" e pediu que eu confirmasse.
- **Como conferi:** a IA testou com Chrome headless, com uma tela e 2 e depois 3 controles pela rede real (relays Nostr). Nesse teste ela achou e corrigiu dois erros: o tempo com o pega era contado a menos quando a tela rodava devagar, e a câmera cortava a arena. Depois do push, testou de novo pelo link publicado. Depois do push, aprovei a versão ("ficou pica"). A conversa não registra os detalhes do meu teste no celular.
- **Onde travei:** o celular não funciona pelo IP local, porque o `crypto.subtle` exige HTTPS. Foi descoberto no teste e anotado no README do console. Por isso precisei autorizar o push para testar no celular.
- **Commits:** `a152062`, `4e35c67`, `0382af2`, `39bb2ae`. Todos com `Co-Authored-By: Claude Opus 5.5`, e todos feitos depois do meu "pode subir".

## Etapa 6 — A apresentação de 10/12 e a rede da faculdade

[Conversa de 10/12](conversas/claude-code/2026-12-10_rede-faculdade-turn.md) · linha do tempo em [`apresentacao/tretas-10-12.md`](apresentacao/tretas-10-12.md)

- **O que aconteceu:** uma hora antes, na rede da faculdade, nem o meu celular no mesmo Wi-Fi conectava.
- **Diagnóstico da IA:** a sinalização funcionava e a conexão direta (ICE) falhava. Ela apontou isolamento de clientes e NAT fechado na faixa `172.22.64.0/20`.
- **O que a IA sugeriu e não funcionou:** o hotspot do celular, que também falhou. Depois, o TURN público Open Relay, que não respondeu. A IA tinha avisado que não tinha certeza de que ele ainda funcionava.
- **O que eu aceitei:** o TURN **opcional** por parâmetro (`?turn`, commit `aae605b`). Sem o parâmetro, nada muda.
- **Onde a IA errou o caminho:** no painel da Metered, ela mandou criar um projeto, mas "Create Project" estava bloqueado no plano grátis. A credencial ficava em "TURN Credentials", mais abaixo. Fui achando com prints.
- **Bloqueio do sistema:** a IA tentou gravar a senha do TURN no código, para o link ficar curto. O sistema de permissões do Claude Code **bloqueou**, porque o repositório é público. Aceitei: a senha foi só no link, e o código publicado já aceitava isso.
- **Como conferi:** os logs da tela. A mensagem "configure TURN" mostrou que a tela tinha sido aberta sem `?turn`. Depois, "check that TURN servers are reachable" mostrou que o Open Relay não respondia. Por fim, o meu boneco "KinhoAaa" apareceu na arena (print em `divulgacao/imagens/15-…`).
- **Resultado:** a demo ao vivo funcionou ("o TURN salvou demais"). Depois da aula, apaguei a credencial na Metered.

## Etapa 7 — A entrega final (10/12)

[Conversa de 10/12, entrega](conversas/claude-code/2026-12-10_entrega-final.md)

- **O que eu pedi:** colei o aviso da entrega final no Claude Code.
- **O que ele fez:** leu a página de materiais da entrega final, limpou e copiou as conversas, tirou os prints do jogo (Chrome headless pelo link publicado, com controles simulados), desenhou os esquemas e a capa, montou o PDF de 10/12 e escreveu `README.md`, `PROCESSO.md`, `RELATORIO-COMPLETO.md`, `HANDOFF.md`, `AGENTS.md` e `divulgacao/`. Também completou o `REGISTRO.md` com o adendo de 10/12.
- **O que eu recusei:** um comando `rm ../shots/*`, para apagar prints antigos numa pasta temporária. Interrompi e pedi que não usasse `rm`. A IA passou a gravar em pastas novas.
- **Como conferi:** busca nas conversas exportadas por senha, usuário do TURN, e-mails e imagens (nenhum resultado), e o teste do handoff (no fim do `HANDOFF.md`).
- **Revisão do relatório:** pedi que a própria IA fizesse a revisão ("faça você, você já tem contexto"). Ela conferiu o relatório contra o repositório, o site da disciplina e o meu computador, e corrigiu o que estava errado ou em aberto. A lista está na seção final do `RELATORIO-COMPLETO.md`. **Eu não li o relatório linha a linha.**

---

## Ferramentas e custo

| Ferramenta | Para quê | Custo |
|---|---|---|
| Claude Code (Sonnet 5 em setembro, segundo o `SKILL.md`; Claude Opus 5.5 em dezembro, segundo os commits) | skill, mapa, ideias, versão final, TURN, entrega | plano **Claude Pro** (assinatura mensal individual, segundo a configuração da conta). O valor exato da fatura não está registrado. **A cota não acabou** em nenhuma das sessões guardadas: não há aviso de limite nelas |
| GitHub + GitHub Pages | repositório e hospedagem do jogo | grátis |
| Relays Nostr públicos, STUN do Google e da Cloudflare | os navegadores se encontrarem | grátis, de terceiros |
| Metered (TURN) | demo de 10/12 na rede da faculdade | grátis (plano de 500 MB por mês, sem cobrança extra). Uso da cota: não anotado; a credencial já foi apagada |
| three.js, Trystero, qrcode-generator (jsDelivr) | 3D, rede e QR | grátis, código aberto |

## O que não foi para a IA

- **Dados de quem testou:** não mandei nomes nem dados da turma. Mandei só contagens aproximadas ("umas 5 a 7"). O JSON do painel de 17/11 não foi baixado.
- **O que mandei e não devia, e como corrigi:** **mandei a senha da credencial TURN da Metered** na conversa de 10/12, colando o texto e prints do painel. Era o jeito de montar o link com pressa. A credencial foi apagada na Metered depois da aula, e a senha foi tirada das conversas exportadas e borrada no print.
- **Dados pessoais:** o Claude Code recebe automaticamente o e-mail da conta. Ele foi tirado das conversas exportadas.

## Desafios

- **O mais difícil:** a rede. A ideia central ("sem servidor") esbarrou duas vezes em redes que bloqueiam conexão direta: o 4G em 17/11 e a rede da faculdade em 10/12. O diagnóstico exigiu entender NAT, STUN e TURN, e distinguir duas mensagens de erro parecidas do Trystero.
- **O que eu faria diferente:**
  - testar na rede onde vou apresentar, um dia antes;
  - baixar o JSON do painel no fim do teste;
  - salvar as conversas desde o começo, porque as de setembro a novembro se perderam;
  - não deixar a versão final para a véspera.

## O que eu ainda não sei sobre o meu projeto

- **O que não testei:** o pega-pega com muita gente ao mesmo tempo e com o celular no 4G e com TURN. Também não testei a inclinação no Android.
- **Números que faltam:** quantas pessoas jogaram em 10/12 e quanto da cota do TURN foi usado. O JSON da tela não foi salvo, então esses números se perderam.
- **O que não sei por quê:** se o Open Relay público caiu de vez ou se foi bloqueado só pela rede da faculdade.
- **Quanto confio na resposta "a fricção muda de lugar":** confio na direção, mas com uma amostra pequena e anotada de memória, de uma turma de computação que já sabia como o jogo funcionava. Não sei se o mesmo vale para quem não é da área.
