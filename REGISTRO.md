# REGISTRO.md — Experimento do tema 15

**Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação
**Experimento:** Pinta Chão (teste com a turma em 17/11/2026) → Pega-Pega · Console (versão final, 10/12/2026)

> ⚠️ **RASCUNHO.** Os trechos marcados com `[PREENCHER]` dependem dos dados reais do teste de 17/11 (JSON baixado do painel e anotações do dia). Nada aqui foi inventado: onde não há dado, está marcado.

## 1. A pergunta

Se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, **a fricção para jogar junto some, ou só muda de lugar** (rede, aparelho, navegador)?

## 2. O que foi feito

| Data | O quê |
|---|---|
| 14/10 | Brainstorming: 9 ideias, 3 selecionadas (`experimento/ideias.md`) |
| 15/11 | Testes prévios: 3 aparelhos no Wi-Fi conectaram em 1–2 s; iPhone em WebGPU, Chrome/Ubuntu em WebGL; iPhone no 4G **não** conectou |
| 17/11 | Teste com a turma (remoto), Pinta Chão v1 (`experimento/`) |
| 08/12 | Versão final: Pega-Pega · Console (`experimento/console/`) |
| 10/12 | Demonstração da versão final na última aula |

## 3. Teste de 17/11: o que aconteceu

**Dados brutos:** `[PREENCHER: nome do arquivo JSON baixado do painel, salvar em experimento/dados/]`

| Medida | Resultado |
|---|---|
| Pessoas que abriram o link | [PREENCHER] |
| Pessoas que conectaram com pelo menos um colega | [PREENCHER] |
| Pessoas que ficaram sozinhas ou com conexão parcial | [PREENCHER] |
| WebGPU × WebGL | [PREENCHER] |
| Mediana do tempo até ver o primeiro colega | [PREENCHER] |
| Rodadas jogadas | [PREENCHER] |
| Falhas de conexão registradas | [PREENCHER] |

**O que fizeram que eu não esperava:** [PREENCHER]

**O que disseram:** [PREENCHER]

**Onde travaram:** [PREENCHER]

## 4. Apostas × realidade

| # | Aposta (escrita antes, no README) | Confirmou? | Evidência |
|---|---|---|---|
| 1 | Uns poucos falham (2–3 pessoas, até ¼ da turma), principalmente no 4G | [PREENCHER] | [PREENCHER] |
| 2 | Meio a meio entre WebGPU e WebGL | [PREENCHER] | [PREENCHER] |
| 3 | A turma vai comentar a tecnologia (multiplayer sem servidor) | [PREENCHER] | [PREENCHER] |
| 4 | A fricção aparece na rede/4G e no carregamento da página | [PREENCHER] | [PREENCHER] |

## 5. O que mudou na versão final, e por quê

A versão final (`experimento/console/`) implementa a Ideia A do brainstorming: **a tela compartilhada é o console e o celular é o controle**, com entrada por QR code. O jogo passou de "pintar o chão" para um **pega-pega 3D**, com interação direta entre os jogadores (perseguir e fugir), o que deixa a latência e as falhas de conexão muito mais visíveis.

- **O celular não carrega mais 3D.** Isso ataca a fricção da aposta 4 ("carregamento da página") e a dependência de WebGPU no aparelho de cada um (aposta 2). Só a tela precisa de GPU.
- **A tela é a autoridade do jogo.** Ela move todo mundo e decide quem pegou quem. Acaba a diferença de placar entre telas que o v1 resolvia com o painel-árbitro.
- **Entrada por QR + inclinação opcional.** A inclinação no iPhone exige permissão explícita, uma fricção nova que a versão final passa a medir.
- **O que não mudou, de propósito:** continua sem servidor de jogo e sem TURN. Se o 4G falhou em 17/11, vai continuar falhando: é a parte da fricção que **não** sai do caminho só com uma arquitetura melhor no navegador.

Teste técnico de 08/12 (headless, 1 tela + 3 controles, rede real): os controles acharam a tela em 2,6 s a 5,5 s, o pega passou entre os jogadores várias vezes e a partida rodou do início ao fim. Nos logs, 4 dos relays Nostr padrão estavam com problema (404, tipo de evento bloqueado, limite de taxa). A conexão funcionou pelos restantes.

## 6. Resposta provisória à pergunta

[PREENCHER depois de conferir as apostas. Hipótese que o v1 sugeria: *a fricção não some, muda de lugar. Sai da loja e da instalação e vai para a rede de cada um (4G/NAT) e para peças de terceiros (relays de sinalização).* Confirmar ou derrubar com os dados da seção 3.]

## 7. Ligação com o mapa (§7, "Contra o próprio mapa")

- **Raiz 1 (WebGPU em todo lugar):** [PREENCHER com a proporção real WebGPU × WebGL]. A versão console contorna a questão: o WebGPU só importa no aparelho da tela.
- **Zero-rating no Brasil:** quem está no 4G paga os dados do link e, sem TURN, pode nem conectar.
- **Viés de dev web:** o experimento mostra onde a web **não** resolve sozinha: rede da operadora e relays de terceiros.
- **Sinal fraco "celular como controle" (§6):** a versão final é o teste direto desse sinal.

## 8. O que eu faria diferente

[PREENCHER]
