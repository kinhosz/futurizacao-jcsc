# RELATÓRIO COMPLETO — Pega-Pega · Console (tema 15: o navegador como console)

> **Quem escreveu:** Claude Code (Claude Opus 5.5), em 10/12/2026, na mesma máquina e no mesmo projeto em que as sessões de 17/11, 08/12 e 10/12 aconteceram. Escrevi a partir do repositório inteiro, do `git log`, do `README.md`, do `REGISTRO.md` e das conversas em `conversas/`.
> **Para quem:** outro agente de IA (por exemplo, o assistente do professor) que não acompanhou nada.
> **Convenção:** **[comprovado]** = está num arquivo, commit ou conversa citado. **[suposição]** = inferência minha. **[não sei]** = não há registro.

---

## 1. O experimento, o tema, a tendência e a pergunta

**Disciplina:** Tendências em Mídia e Interação (CIN0055, CIn/UFPE), 2026.2, prof. Giordano Cabral. **Aluno:** login `jcsc`, repositório `kinhosz/futurizacao-jcsc` (GitHub, público). [comprovado: `README.md`, `git remote`]

**Tema 15: "O navegador como console: 3D e XR sem instalação."** É a hipótese de que jogo, visualização 3D e experiência imersiva passam a ser distribuídos como **link** e não como **app instalado**. O mapa de futuro do aluno (`tendencia-o-navegador-como-console-3d-e-xr-sem-instalacao.md`, 07/10, horizonte 2030, recorte Brasil, 62 fontes, confiança "média") identifica três disrupções-raiz:
1. a **WebGPU** chegando a todos os navegadores principais (com o WebAssembly 3.0);
2. a **distribuição**: o jogo sai da loja e vira link dentro de outras plataformas;
3. o **XR como modo de exibição** do mesmo link.

O mapa é cético em três pontos: o XR por link cresce num mercado de headsets que encolhe, o iPhone continua sem WebXR, e o "fim do gatekeeper" provavelmente só troca o gatekeeper de dono. [comprovado: seção 1 do mapa]

**O experimento** passou por duas versões:
- **Pinta Chão** (`experimento/`, testado pela turma em 17/11): um jogo 3D multiplayer que é só um link. Cada pessoa roda o 3D no próprio aparelho e anda com uma bolinha que pinta o chão. Os navegadores se conectam todos com todos por WebRTC, sem servidor de jogo, e um painel de observador mede a fricção.
- **Pega-Pega · Console** (`experimento/console/`, versão final, 08/12): um pega-pega 3D em que **a tela compartilhada é o console** (roda o 3D e decide tudo) e **o celular é o controle** (entra por QR code, manda a direção). É a "Ideia A" do `experimento/ideias.md`.

**A pergunta sobre o futuro** [comprovado: `README.md`, `REGISTRO.md`]:
> Se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, a fricção para jogar junto some, ou só muda de lugar (rede, aparelho, navegador)?

**Resposta provisória do aluno:** muda de lugar. Sai da loja e da instalação e vai para a rede de cada um e para as peças de terceiros.

---

## 2. Cronologia

Datas e horários dos commits no fuso do autor. O aluno estava na Bélgica, que fica 4h à frente de Recife (`apresentacao/notas-teste-17-11.md`).

| Data | Commit | O que aconteceu |
|---|---|---|
| 09/09 | `823df69` | Atividade 03: skill de futurização (`SKILL.md`), rodada de teste (`TESTE.md`), erro da IA anotado (`DUVIDAS.md`), estudo dos métodos (`ESTUDO.md`) |
| 08/10 | `b41f616` | Movimento 2: mapa de futuro do tema 15, `slides.html` e `slides.pdf`, `roteiro.md` |
| 08/10 | `1e13b27`, `7022acf`, `0391cca` | Ajustes nos slides (explicação por raiz, slide sobre XR, compute shader e ruptura) e no roteiro |
| 14/10 | `ced806d` | `experimento/ideias.md`: 9 candidatas, 3 escolhidas (A: projetor é o console; B: do plano ao imersivo; C: jogo gerado por IA) |
| 15/11 | `7f67323` | Pinta Chão: `experimento/index.html`, `jogo.js`, `README.md`, `.nojekyll` |
| 15/11 | `67fcc68`, `1e9fe88` | Painel: placar visível e botão "Mostrar painel" |
| 15/11 | `b8b04c3` | README: as 4 apostas e os testes prévios de 15/11 |
| 15/11 | `152aace`, `45d45ab` | Notas do dia do teste (`apresentacao/notas-teste-17-11.md`) |
| 17/11 | — | **Teste com a turma** (remoto). Conversa: `conversas/claude-code/2026-11-17_teste-pinta-chao.*` |
| 08/12 | `a152062` | Versão final: `experimento/console/` (Pega-Pega · Console) |
| 08/12 | `4e35c67`, `0382af2`, `39bb2ae` | `REGISTRO.md` (rascunho, reformatado e preenchido) e `apresentacao/roteiro-10-12.md` |
| 10/12 | `aae605b` | TURN opcional (`?turn`) em `tela.js` e `controle.js`, pouco antes da apresentação |
| 10/12 | — | **Apresentação de 5 min** (Meet), demo ao vivo com TURN. Conversa: `…/2026-12-10_rede-faculdade-turn.*` |
| 10/12 | `b5ebd36`, `1f980e7`, `07e28f8`, `35f34a4` e seguintes | Entrega final: `conversas/`, adendo no `REGISTRO.md`, PDF de 10/12, `divulgacao/`, `README.md`, `PROCESSO.md`, este relatório, `HANDOFF.md` (testado), `AGENTS.md`, `ferramentas/teste-headless.mjs` |

O calendário da disciplina marcava a **apresentação final de 30 minutos do aluno para 26/11** (online). Não há commit, arquivo, conversa nem slides entre 15/11 e 08/12. A conversa de 08/12 começa com "precisamos fazer o projeto final, mas eu não tenho nenhuma ideia": a versão final ainda não existia em 26/11. **[não sei]** o que foi mostrado nesse dia.

---

## 3. Arquitetura: cada pasta e cada arquivo

```
/
├── README.md                 visão geral, como rodar, mapa do repositório
├── REGISTRO.md               teste de 17/11: inesperado / mudanças / o que não mudou + adendo 10/12 + apostas
├── PROCESSO.md               passo a passo, com uso de IA, recusas, custo
├── RELATORIO-COMPLETO.md     este arquivo
├── HANDOFF.md, AGENTS.md     para outra IA continuar
├── SKILL.md, TESTE.md, DUVIDAS.md, ESTUDO.md      atividade 03 (skill de futurização)
├── tendencia-o-navegador-como-console-3d-e-xr-sem-instalacao.md   mapa de futuro (movimento 2)
├── .nojekyll                 faz o GitHub Pages servir os arquivos sem Jekyll
├── .gitignore                ignora apresentacao/preparacao-privada.md
├── experimento/
│   ├── README.md             Pinta Chão: o que é, pergunta, tecnologia, como usar, apostas
│   ├── ideias.md             brainstorming e 3 ideias (14/10)
│   ├── index.html            Pinta Chão: HTML, CSS, import map (three, trystero)
│   ├── jogo.js               Pinta Chão: 3D, rede, painel do observador (417 linhas)
│   └── console/              VERSÃO FINAL
│       ├── README.md         Pega-Pega · Console: o que é, comparação com o Pinta Chão, parâmetros, teste, limitações
│       ├── index.html        a TELA: arena, painel lateral com QR, placar, botões, modal de dados
│       ├── tela.js           a TELA: three.js, física, regras do pega, rede, dados (439 linhas)
│       ├── controle.html     o CONTROLE (celular): entrada de apelido, área de toque, CORRER, inclinação
│       └── controle.js       o CONTROLE: rede, toque/teclado/inclinação, vibração, wakeLock, diagnóstico (237 linhas)
├── apresentacao/
│   ├── slides.html, slides.pdf, roteiro.md     movimento 2 (08/10)
│   ├── notas-teste-17-11.md  roteiro e "cola técnica" do teste com a turma
│   ├── roteiro-10-12.md      roteiro de 5 min para 10/12
│   ├── tretas-10-12.md       linha do tempo dos problemas de rede de 10/12
│   ├── 10-12-sequencia-de-prints.pdf   reconstrução do que foi mostrado em 10/12 (sem slides no dia)
│   └── README.md             o que é cada arquivo
├── conversas/                sessões do Claude Code (.jsonl limpo + .md legível) e README
├── ferramentas/teste-headless.mjs   teste automático (tela + N controles em Chrome headless)
└── divulgacao/               TEXTO.md, capa.png, imagens/ (15 imagens + LEGENDAS.md)
```

### Como a versão final funciona por dentro [comprovado: código]

- **Sala:** `joinRoom({appId: 'tmi-ufpe-jcsc-pega-pega-console', turnConfig?}, sala)` do Trystero (estratégia Nostr). A sala vem de `?sala=` e o padrão é `aula`.
- **Mensagens** (`makeAction`):
  - `oi`: a tela se anuncia com `{tela:true}`, e o controle manda apelido e aparelho;
  - `mov`: do controle para a tela, com `[dx, dz]`, cerca de 15 vezes por segundo;
  - `corre`: o botão de correr;
  - `estado`: da tela para os controles, com `{fimEm, placar, pegador, final}`;
  - `diag`: do controle para a tela, com ping, falhas, relays, modo de controle e permissão do sensor.
- **Física e regras na tela:**
  - arena de 22×22 (`L = 11`), com 484 ladrilhos desenhados com `InstancedMesh`;
  - velocidade 5 para todos e 5,5 para o pegador;
  - correr multiplica a velocidade por 1,9 durante 450 ms, com 3 s de recarga;
  - quem é pego fica congelado 1,5 s e não pode devolver o pega a quem o pegou por 2,5 s;
  - a rodada dura 90 s por padrão (`?segundos=`) e ganha quem fica **menos** tempo com o pega;
  - colisão com caixas e muretas;
  - com 2 ou mais jogadores, alguém já começa com o pega (modo livre).
- **Bonecos:** feitos só com geometria (`CapsuleGeometry` para o corpo, esferas para os olhos, `ConeGeometry` para o chapéu e `TorusGeometry` para o aro). Há sombras de uma `DirectionalLight` e uma `HemisphereLight`. Não há modelo 3D baixado.
- **Controle:**
  - toque (arrastar), teclado (setas ou WASD, espaço para correr) e inclinação (`DeviceOrientationEvent`, que no iPhone exige `requestPermission`);
  - `navigator.vibrate` quando é pego (não funciona no iPhone) e `wakeLock` para a tela do celular não apagar;
  - o apelido fica em `localStorage` (chave `pinta-chao-apelido`, herdada do Pinta Chão).
- **Dados:** tecla P na tela. Mostra aparelho, tempo até achar a tela, tempo até jogar, toque × inclinação, sensor, ping e pegou/foi pego. "Baixar dados (JSON)" salva tudo, e uma cópia fica em `localStorage['pega-pega-console-<sala>']`.
- **TURN opcional:** `?turn` sozinho usa o Open Relay público (`openrelay.metered.ca`). `?turn=url1,url2&tu=…&tp=…` usa outro servidor. O QR repassa `turn`, `tu` e `tp` ao controle.

### Pinta Chão [comprovado: `experimento/README.md`, `jogo.js`]

- Arena de 20×20 ladrilhos e rodadas de 120 s.
- Mensagens `quem`, `pos`, `rodada`, `diag` e `chao`.
- O painel (`?painel`) é o árbitro: manda o chão oficial a cada 2 s.
- Mede WebGPU × WebGL, tempo até ver o primeiro colega, com quantos cada um está conectado, ping e fps.

---

## 4. Tecnologias, serviços e alternativas

| Peça | Por quê | Alternativas consideradas e descartadas |
|---|---|---|
| **three.js 0.186.1, `WebGPURenderer`** | WebGPU é a raiz 1 do mapa. Volta sozinho para WebGL, e cada volta é dado | **A biblioteca 3D do próprio aluno:** descartada, porque "ligar ela ao navegador seria complexo demais para o ganho" (`REGISTRO.md` §3, conversa de 08/12) |
| **Trystero 0.26.0 (WebRTC + Nostr)** | multiplayer sem servidor de jogo; sinalização por relays públicos | **Servidor de jogo próprio:** contraria a pergunta. Outras estratégias do Trystero (BitTorrent, MQTT, Firebase): **[não sei]** se foram consideradas |
| **STUN (Google, Cloudflare)** | padrão do Trystero; descobre o endereço público | — |
| **TURN** | só a partir de 10/12, e opcional | **Sem TURN:** a decisão original, para medir a falha (README, `REGISTRO.md` §3). **Open Relay público:** não respondeu em 10/12. **Cloudflare TURN:** cogitado em 10/12; descartado na hora porque exige gerar credenciais temporárias por API (conversa de 10/12). **Metered (grátis, 500 MB):** usado |
| **qrcode-generator 1.4.4** | QR gerado no próprio navegador, sem serviço externo | — |
| **GitHub Pages** | hospedagem estática, com HTTPS (necessário para `crypto.subtle`) | **Servidor local pelo IP:** não funciona no celular sem HTTPS (descoberto em 08/12) |
| **jsDelivr (CDN)** | bibliotecas com versão fixa, sem build | — |
| **Claude Code** | escrita de código e documentos, diagnóstico, testes headless | ver §10 |
| **puppeteer-core + Chrome headless** | testes automáticos (08/12) e prints da entrega (10/12) | — |

**Arquitetura do jogo:** a versão final trocou a malha completa (Pinta Chão, todos com todos, cada um com uma cópia do jogo) por **tela autoritativa** (uma cópia só). Motivo: ladrilhos sumindo e "teletransportes" no teste (`REGISTRO.md` §2). O Trystero continua ligando todos com todos, inclusive controle com controle, mas o controle ignora quem não é tela (`controle.js:63`).

---

## 5. Como foi feito, etapa por etapa

O passo a passo detalhado, com as provas, está no [`PROCESSO.md`](PROCESSO.md). Aqui vai o resumo do que a IA fez e do que o aluno decidiu.

1. **Skill (09/09).** A IA (Sonnet 5, segundo o `SKILL.md`) escreveu a skill e rodou um teste. **Correção do aluno:** prazos de 2031 e 2032 fora do horizonte de 2030 (`DUVIDAS.md`). A conversa não foi guardada.
2. **Mapa e slides (07–08/10).** Gerados com a skill e ajustados em três commits a pedido do aluno. A conversa não foi guardada.
3. **Ideias (14/10).** A IA gerou 9 candidatas. **O aluno escolheu as 3.** A conversa não foi guardada (o próprio `ideias.md` declara).
4. **Pinta Chão (15/11).** Os commits não têm linha de coautoria. O uso de IA nessa etapa é **[não sei]**, e a conversa não está nesta máquina. Testes prévios do aluno: Wi-Fi ok, Brasil–Bélgica ok, 4G falhou.
5. **Teste (17/11).** O aluno pediu à IA o passo a passo e perguntou se valia um PR para aumentar a arena. **A IA recomendou não mexer no dia do teste**, e o aluno não mexeu.
6. **Versão final (08/12).** O aluno pediu "qualquer projeto que case com a ideia". A IA propôs transformar o Pinta Chão na Ideia A e fez primeiro um "Pinta Chão · Console".
   - **O aluno recusou** ("não é meio simples?… pega-pega") e a IA refez como pega-pega.
   - **A IA se recusou a inventar** os resultados de 17/11 e deixou `[PREENCHER]`. Depois fez 14 perguntas.
   - A IA apontou que a troca para pega-pega **não** vinha do teste. A resposta do aluno trouxe o motivo real: gente parada na rodada longa.
   - A IA reformatou o `REGISTRO.md` depois de ler a página do movimento 3, onde estava o formato pedido.
   - Antes de cada commit e push, a IA pediu autorização ao aluno.
7. **10/12, antes da aula.** Diagnóstico da rede da faculdade.
   - A IA sugeriu o hotspot, que falhou.
   - Implementou o `?turn`; o Open Relay público falhou.
   - Guiou a conta na Metered e errou o caminho no painel ("Create Project" bloqueado).
   - **Tentou gravar a senha no código; o sistema de permissões bloqueou**, e a senha ficou só no link.
   - A demo funcionou.
8. **10/12, entrega final.** Esta sessão. O aluno **interrompeu um `rm`** que a IA ia rodar numa pasta temporária e pediu que não usasse `rm`.

---

## 6. Problemas, erros e becos sem saída

| Problema | Quando | Resolução |
|---|---|---|
| 4G não conecta (NAT de operadora) | 15/11 e 17/11 | **Não resolvido de propósito** (sem TURN). Virou dado |
| Ladrilhos sumindo e "teletransportes" (cada aparelho com a sua cópia) | 17/11 | Resolvido na arquitetura: tela autoritativa |
| Gente parada (o jogo não obrigava interação) | 17/11 | Resolvido trocando o jogo por pega-pega |
| JSON do painel de 17/11 não baixado | 17/11 | Não resolvido; números de memória |
| Tempo com o pega contado a menos quando a tela roda devagar | 08/12 (teste headless) | Corrigido: passou a usar o tempo real |
| Câmera cortando a arena | 08/12 | Corrigido |
| Celular não funciona pelo IP local (`crypto.subtle` exige HTTPS) | 08/12 | Contornado: testar pelo GitHub Pages; anotado no README |
| Alguns relays Nostr fora do ar ou limitando acesso | 08/12 | Conectou pelos que restaram; anotado |
| Rede da faculdade bloqueia até no mesmo Wi-Fi | 10/12 | TURN opcional |
| Hotspot do celular também falha | 10/12 | Beco sem saída |
| Tela aberta sem `?turn` (erro de uso ou cache) | 10/12 | Reabrir com o link certo e escanear o QR de novo |
| Open Relay público não responde | 10/12 | Beco sem saída; trocado pela Metered |
| "Create Project" bloqueado na Metered | 10/12 | A credencial fica em "TURN Credentials" |
| Senha do TURN no código bloqueada (repositório público) | 10/12 | Senha só no link; credencial apagada depois |
| Prints em branco (WebGPU do Chrome headless não aparece no print) | 10/12 (entrega) | Prints com `?webgl` |

---

## 7. Como foi testado

- **Testes do aluno (15/11):**
  - três aparelhos no mesmo Wi-Fi conectaram em 1 a 2 s;
  - o iPhone rodou em WebGPU e o Chrome no Ubuntu caiu para WebGL;
  - uma pessoa no Brasil conectou com o aluno na Bélgica;
  - o iPhone no 4G não conectou.

  [comprovado: `experimento/README.md`]
- **Teste com a turma (17/11, remoto, Pinta Chão).** Números de memória [comprovado: `REGISTRO.md`, conversa de 08/12]:
  - umas 5 a 7 pessoas, no computador e no celular, entraram sem dificuldade, exceto quem estava no 4G;
  - a maioria rodou em WebGPU e ninguém em WebGL;
  - houve ladrilhos sumindo, pequenos teletransportes e uma rodada longa com gente parada;
  - ninguém perguntou da tecnologia, porque o aluno explicou antes;
  - o professor gostou e perguntou qual seria a ideia do projeto a partir dali.
- **Apostas × resultado:** 1 confirmada (o 4G falha), 2 errada (meio a meio WebGPU/WebGL), 3 não testada (comentários sobre a tecnologia), 4 pela metade (a rede sim, o carregamento não).
- **O que mudou depois:** pega-pega, tela como console, QR code, inclinação opcional. **O que não mudou:** sem servidor de jogo, three.js, o Pinta Chão preservado e, até 10/12, sem TURN.
- **Testes automáticos (08/12):** Chrome headless com uma tela e três controles em perfis separados, pela rede real. Os controles acharam a tela em 2,6 a 5,5 s, o pega passou várias vezes e os tempos somaram a duração da rodada. [comprovado: `experimento/console/README.md`, conversa de 08/12]
- **Apresentação (10/12):** a demo ao vivo funcionou com TURN. Os números (quantas pessoas, de que redes, tempos) **se perderam**: o JSON da tela não foi salvo (busca no computador do aluno, 10/12).
- **Teste do handoff (10/12):** uma IA sem contexto rodou o projeto do zero com o `HANDOFF.md`. Dois controles headless acharam a tela em cerca de 4 s, a rodada terminou e o painel abriu. Detalhes no fim do `HANDOFF.md`.
- **Prints da entrega (10/12):** quatro controles simulados encontraram a tela em 1,0 a 2,3 s pelo link publicado (painel de dados, `divulgacao/imagens/06-…`). Isso é um teste de máquina, não de pessoas.

---

## 8. Resultados e o que se aprendeu

- **Sobre a pergunta:** a fricção **mudou de lugar**:
  - **o que saiu:** loja, instalação, conta e, na versão final, o carregamento do 3D no celular;
  - **o que apareceu:** a rede (4G, rede de instituição), peças de terceiros (relays Nostr, STUN, TURN, GitHub Pages), a permissão do sensor no iPhone e o atraso do vídeo da chamada.
- **O "sem servidor" tem limite:** para funcionar numa rede comum de instituição, foi preciso pôr de volta um intermediário (TURN), que é mais uma conta, mais uma cota e mais uma credencial. Sem um servidor próprio que gere credenciais temporárias, a senha acaba no link público.
- **Quem sofre a fricção é também quem hospeda a tela:** se a tela está numa rede fechada, ninguém entra.
- **Sobre a raiz 1 do mapa (WebGPU):** na turma, a WebGPU já era a regra, ao contrário do que o aluno apostou. Mas em computadores com Linux e Chrome o jogo caiu para WebGL, inclusive o do próprio aluno em 10/12 (o log da tela diz "3D em WebGL").
- **Pergunta nova levantada pelo aluno** (`REGISTRO.md`): e se o GitHub Pages sair do ar ou passar a ser pago? O aluno acredita que os relays públicos continuam, porque "fazem parte da internet descentralizada". **[suposição dele, não testada]**

---

## 9. Limitações, riscos e o que não funciona

- **Amostra:** pequena (5 a 7 pessoas), de uma turma de computação, com números de memória.
- **Rede:** sem `?turn`, o 4G e as redes de instituição falham. Com `?turn`, depende de credencial e cota de terceiros.
- **Escala:** a malha todos com todos do Trystero serve para uma turma (cerca de 20 pessoas), não para centenas.
- **Uma tela por sala.** Se duas telas abrirem a mesma sala, o painel avisa.
- **Latência:** numa chamada remota, a imagem chega com o atraso do Meet, mas o controle é direto. Num pega-pega isso se sente.
- **Privacidade:**
  - no WebRTC direto, os participantes podem ver o IP uns dos outros (`chrome://webrtc-internals`), e o painel não registra IP (`notas-teste-17-11.md`);
  - o controle registra, de forma anônima, o tipo de aparelho e o navegador (texto de consentimento em `controle.html`);
  - os apelidos ficam no JSON baixado.
- **Segurança:**
  - a senha do TURN fica visível no link e no QR;
  - qualquer pessoa com o link da sala pode entrar e qualquer navegador pode se declarar "tela". Não há autenticação **[suposição a partir do código]**.
- **Viés:** a turma sabia como o jogo funcionava. A aposta 3 não pôde ser testada.
- **Não funciona:** vibração no iPhone; celular por IP local sem HTTPS; Open Relay público (em 10/12).

---

## 10. Custos

- **Dinheiro:**
  - GitHub Pages, relays, STUN, bibliotecas e Metered (plano grátis, para quando acaba, sem cobrança) custaram R$ 0;
  - Claude: plano **Claude Pro** (assinatura mensal individual, segundo a configuração da conta). O valor exato da fatura não está registrado.
- **Cotas:**
  - Metered: 500 MB por mês; **[não sei]** quanto foi usado em 10/12. A estimativa da IA no dia era de "poucas dezenas de MB" para 10 jogadores por 10 minutos **[suposição]**;
  - Claude: nenhuma sessão guardada tem aviso de limite de uso, então a cota não acabou nelas. Nas sessões de setembro a novembro: **[não sei]**.
- **Tempo, pelas sessões registradas:**
  - 17/11: cerca de 10 min;
  - 08/12: cerca de 1h05 (12:18 a 13:25 UTC);
  - 10/12: cerca de 1h30 antes e logo depois da aula, mais a sessão da entrega final.

  O tempo das etapas de setembro a novembro é **[não sei]**.

---

## 11. O que ficou por fazer

1. Na próxima sessão com pessoas, salvar e versionar o JSON da tela. O de 10/12 se perdeu.
2. Mostrar no painel quem passa pelo TURN (via `getStats()`; viabilidade confirmada no teste do handoff).
3. Testar o pega-pega com muita gente, no 4G com TURN e com inclinação no Android.
4. Credenciais TURN temporárias sem expor a senha no link. Exigiria um servidor mínimo, o que contraria a premissa; é preciso decidir.
5. Trocar o padrão de `?turn` sem valor, que aponta para o Open Relay, que não funcionou.
6. Deixar o tamanho da arena configurável (`?tamanho=`), sugerido em 17/11 e não feito.
7. Ideias B (do plano ao imersivo pelo mesmo link, WebXR) e C (jogo gerado por IA) do `ideias.md`, não exploradas.
8. Repetir o teste com pessoas de fora da área de computação, porque a turma já sabia como o jogo funcionava.

---

## O que corrigi neste relatório

**Quem revisou:** o aluno pediu que a própria IA fizesse a revisão ("faça você, você já tem contexto"). **Ele não leu o relatório linha a linha.** A revisão foi feita pelo Claude Code em 10/12, conferindo cada número e cada data contra o `git log`, os arquivos, as conversas, o site da disciplina e o computador do aluno.

**O que estava errado, exagerado ou em aberto, e como ficou:**

1. **Cronologia, última linha:** dizia "(este commit)" para a entrega final. Na verdade foram quatro commits ou mais. → Agora lista os commits reais.
2. **Apresentação de 30 minutos:** o relatório dizia "não sei se o aluno apresentou". O calendário do site da disciplina mostra que ela estava marcada para 26/11. → Corrigido com a data. Continua sem material, e isso está dito.
3. **Custo do Claude:** estava "[não sei]". A configuração da conta mostra o plano Claude Pro, e as sessões guardadas não têm aviso de limite. → Corrigido. O valor exato da fatura continua sem registro.
4. **Dados de 10/12:** o rascunho supunha que o JSON da tela tinha sido "baixado, mas não analisado". Uma busca no computador não achou nenhum arquivo do jogo. → Os números de 10/12 estão declarados como **perdidos**, aqui, no `REGISTRO.md` e no `HANDOFF.md`.
5. **"O que ficou por fazer":** pedia para analisar um JSON que não existe e para recuperar conversas que não existem. → Trocado por passos possíveis.
6. **Exagero no `PROCESSO.md`:** dizia "eu testei no meu celular e achei que ficou pica". A conversa só mostra a aprovação ("ficou pica"), não o teste. → Reescrito.
7. **Contradição de formato em 10/12:** o site da disciplina diz que 10/12 foi presencial, mas o roteiro e as conversas mostram o aluno apresentando pelo Meet, da rede de uma faculdade, com a turma entrando pelo QR. → Mantive o que as provas do repositório mostram (Meet) e registro aqui a diferença.

**O que conferi e estava certo:**
- as datas e mensagens dos 17 commits até `aae605b`;
- as constantes do jogo em `tela.js` (L=11, velocidades 5 e 5,5, corrida 1,9× por 450 ms com 3 s de recarga, congelamento de 1,5 s, 2,5 s sem devolver, 90 s de rodada);
- os números do teste de 17/11 (iguais ao `REGISTRO.md` e às respostas do aluno na conversa de 08/12);
- os horários das sessões;
- os tempos de 1,0 a 2,3 s dos prints;
- os erros e as recusas citados, todos presentes nas conversas.
