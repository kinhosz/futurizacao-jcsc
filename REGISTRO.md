# REGISTRO.md — Pinta Chão → Pega-Pega · Console

**Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação
**Teste com a turma:** 17/11/2026 (remoto), com o Pinta Chão (`experimento/`)
**Versão final:** Pega-Pega · Console (`experimento/console/`) · https://kinhosz.github.io/futurizacao-jcsc/experimento/console/

**Pergunta:** se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, a fricção para jogar junto some ou só muda de lugar?

> ⚠️ **RASCUNHO.** Os trechos `[PREENCHER]` dependem do que aconteceu de fato em 17/11 (anotações do dia e JSON do painel). Nada foi inventado.

## 1. O que a turma fez que eu não esperava

[PREENCHER: fatos observados no teste, não opiniões. Exemplos do tipo de coisa que entra aqui: quem não conseguiu entrar e em que aparelho/rede; o que fizeram com o jogo que eu não tinha previsto; o que comentaram; onde travaram; se jogaram mais de uma rodada.]

- [PREENCHER]
- [PREENCHER]
- [PREENCHER]

## 2. O que eu mudei por causa disso

A versão final (`experimento/console/`) junta o experimento com a ideia A do meu `ideias.md` ("o projetor é o console, o celular é o controle"):

- **O celular não carrega mais 3D.** A tela compartilhada roda a arena, e o celular baixa só um controle de poucos KB, sem three.js. *Por causa de:* [PREENCHER: p.ex. gente esperando o 3D carregar, aparelhos lentos/com fps baixo, diferença WebGPU × WebGL].
- **A tela é a autoridade do jogo.** Ela move todo mundo e decide quem pegou quem. Acaba a conexão de todos com todos para saber o estado do jogo e a diferença de placar entre telas. *Por causa de:* [PREENCHER: p.ex. conexões parciais, placares diferentes entre aparelhos].
- **Entrada por QR code na tela.** *Por causa de:* [PREENCHER: p.ex. demora/confusão para achar o link no chat].
- **O jogo virou pega-pega 3D** (perseguir e fugir, com botão de correr), no lugar de pintar o chão. *Por causa de:* [PREENCHER: p.ex. a turma jogou pouco tempo, pintar o chão tinha pouca interação entre jogadores. Se a troca não veio do teste, dizer isso com honestidade: foi para tornar visível a latência da interação direta].
- **Inclinação do celular como controle opcional**, medindo quem consegue a permissão do sensor (no iPhone, ela exige um toque e aceitar um pedido). Fricção nova que a versão final passa a medir.

## 3. O que eu decidi não mudar, e por quê

- **Continua sem servidor TURN.** Quem está no 4G com NAT de operadora pode continuar sem conseguir entrar ([PREENCHER: quantos foram afetados em 17/11]). Pôr um TURN resolveria, mas esconderia exatamente o que a pergunta quer medir: a fricção que sai da loja e vai para a rede de cada um. Também custaria dinheiro e recolocaria um intermediário.
- **Continua sem servidor de jogo.** A "lógica do console" roda no navegador da tela. Os navegadores continuam se encontrando por relays públicos da rede Nostr. Nos testes de 08/12, alguns desses relays estavam fora do ar, bloqueando ou limitando acesso, e a conexão funcionou pelos que restaram. Essa dependência de terceiros fica visível de propósito.
- **Continua sendo só um link**, sem loja, sem instalação e sem conta.
- **O Pinta Chão original ficou intacto** em `experimento/`, porque é a versão que a turma testou.

**A pergunta ficou:** [PREENCHER — mais clara / mais confusa / mudou. Hipótese a confirmar com os dados: *mais clara: a fricção não some, muda de lugar. Sai da loja e da instalação e vai para a rede de cada um e para peças de terceiros. Tirar o 3D do celular resolve o carregamento, mas não resolve a rede.*]

---

## Anexo — apostas e dados

| # | Aposta (escrita antes do teste, no README) | Confirmou? |
|---|---|---|
| 1 | Uns poucos falham (2–3 pessoas, até ¼ da turma), principalmente no 4G | [PREENCHER] |
| 2 | Meio a meio entre WebGPU e WebGL | [PREENCHER] |
| 3 | A turma vai comentar a tecnologia (multiplayer sem servidor) | [PREENCHER] |
| 4 | A fricção aparece na rede/4G e no carregamento da página | [PREENCHER] |

Dados brutos do teste de 17/11: [PREENCHER: `experimento/dados/<arquivo>.json`]
