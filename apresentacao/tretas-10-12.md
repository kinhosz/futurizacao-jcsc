# Problemas de 10/12/2026 — antes da apresentação final (Pega-Pega · Console)

Material bruto para o relatório. Horários aproximados (Bélgica), tirados dos logs da tela.

## Contexto

- Apresentação remota pelo Meet. A tela (console) roda no meu computador; a turma entra pelo QR code com o celular.
- Eu estava na **rede corporativa da faculdade** (Wi-Fi, faixa `172.22.64.0/20`).
- Versão publicada até então: só conexão direta WebRTC (Trystero + relays Nostr), **sem TURN**, de propósito (ver `REGISTRO.md`).

## Linha do tempo

### 1. Nem o meu celular, no mesmo Wi-Fi, conectava (≈13:37–13:40)

```
13:37:04  falha de conexão com R43Bt: could not connect to peer R43Bt… after exchanging SDP; configure T…
13:38:59  falha de conexão com UFVD7: could not connect to peer UFVD7… after exchanging SDP; configure T…
13:39:37  falha de conexão com k32Fr: could not connect to peer k32Fr… after exchanging SDP; configure T…
13:40:19  ▶ rodada iniciada (45s) com 0 jogadores
```

- **O que funcionou:** a sinalização. Os relays Nostr estavam no ar, o celular achou a tela e os dois trocaram SDP.
- **O que falhou:** a conexão direta (ICE) entre os dois aparelhos. É a mesma mensagem do 4G no teste de 17/11.
- **Diagnóstico:** rede corporativa com **isolamento de clientes** (aparelhos no mesmo Wi-Fi não se enxergam) e NAT fechado. Estar "no mesmo Wi-Fi" não adiantou.
- **Implicação:** se a tela ficasse nessa rede, **ninguém da turma conectaria**, nem quem estivesse em casa.

### 2. Hotspot do celular também falhou

- Liguei o computador no hotspot do celular: continuou sem conectar.
- Já era um risco esperado, porque o hotspot usa a rede da operadora, que falhou no 4G em 17/11.

### 3. TURN opcional no código (commit `aae605b`)

- Adicionei o parâmetro `?turn` em `experimento/console/tela.js` e `controle.js` (opção `turnConfig` do Trystero 0.26).
  - Sem `?turn`, nada muda: o experimento original continua sem TURN.
  - `?turn` puro usa o Open Relay público (sem conta).
  - `?turn=url1,url2&tu=usuario&tp=senha` usa outro servidor TURN.
  - O QR code repassa os parâmetros para o controle.

### 4. Erro de uso: tela aberta sem `?turn` (≈13:48)

```
13:48:17  tela abriu a sala "aula" · 3D em WebGL · id J6DAq
13:48:48  falha de conexão com XtvmL: … configure T…
```

- A mensagem ainda dizia **"configure TURN"**, sinal de que não havia TURN configurado: o link foi aberto sem `?turn` (ou a página estava em cache).
- **Lição:** o TURN só vale se a **tela** for aberta com `?turn`, e o QR precisa ser escaneado **de novo** depois disso. A mensagem de erro do Trystero mostra se o TURN está ativo ou não.

### 5. Open Relay público não respondeu (≈13:49)

```
13:49:09  tela abriu a sala "aula" · 3D em WebGL · id BGCN
13:49:26  falha de conexão com XtvmL: … check that …
13:49:56  falha de conexão com AiM52: … check that …
```

- Agora a mensagem era "check that TURN servers are reachable": o TURN estava ligado, mas o **Open Relay público (`openrelay.metered.ca`) não funcionou**. Ou saiu do ar, ou a rede bloqueia.
- Mais uma dependência de terceiros que falhou.

### 6. Conta grátis na Metered

- Plano **Free Trial Global: 500 MB/mês, $0, sem overage** (para quando acaba, não cobra). Não pediu cartão.
- Atritos no caminho:
  - Primeiro pede para criar um "app" com domínio `xxx.metered.live`.
  - "Create Project" estava **bloqueado (cadeado) no plano grátis**. Não precisava: a credencial avulsa fica na seção "TURN Credentials", mais abaixo.
  - O usuário e a senha ficam em "Show ICE Servers Array". A senha tem `/`, então no link vira `%2F`. No print havia risco de confundir `O` com `0`.
- Servidores: `turn:global.relay.metered.ca:80`, `:80?transport=tcp`, `:443`, `turns:global.relay.metered.ca:443?transport=tcp`.

### 7. Tentativa de gravar a senha no código foi bloqueada

- Tentei deixar a credencial fixa no código para o link ficar curto (`?turn`), mas o sistema de permissões do assistente bloqueou: o repositório é **público**, e a senha ficaria exposta no GitHub.
- Solução: a credencial vai **no link** (`turn`, `tu`, `tp`). O código publicado já aceitava isso, então nem precisou de outro push.
- Trade-off que continua: a senha aparece no link embaixo do QR, que é compartilhado no Meet.

### 8. Funcionou

- Com o link com TURN da Metered (sala "teste"), o celular entrou na arena ("KinhoAaa"). Status da tela: `sala "teste" · 1 controle · 3D em WebGL · 60 fps · relays 5`.
- Detalhe: nesse computador, o 3D rodou em **WebGL**, não WebGPU.

### 9. Demonstração ao vivo: funcionou

- A demo na apresentação correu bem, com a tela na rede da faculdade e o TURN da Metered ligado. Nas palavras do dia: "o TURN salvou demais".
- *(Completar: quantas pessoas conectaram, de que rede (casa/4G), tempo até achar a tela e consumo da cota na Metered. Os dados estão no JSON baixado da tela.)*

## O que isso diz sobre a pergunta do projeto

- **A fricção mudou de lugar de novo.** Ela não está mais na instalação nem no carregamento do 3D, mas na **rede** (faculdade = 4G = NAT fechado) e em **peças de terceiros** (relays Nostr, Open Relay que caiu, Metered com cota de 500 MB, GitHub Pages).
- **O "sem servidor" tem limite.** Para funcionar numa rede institucional comum, precisei pôr de volta um **intermediário** (TURN), justamente o que o experimento evitava de propósito. Ele não roda o jogo, só repassa pacotes, mas é mais uma conta, mais uma cota e mais uma credencial.
- **Quem sofre a fricção é quem hospeda a tela**, não só quem joga: se a tela está numa rede fechada, ninguém entra.
- **A credencial vira um problema de segurança:** sem servidor próprio para gerar credenciais temporárias, a senha do TURN vai no link público.
- **Diagnóstico exigiu conhecimento técnico:** distinguir "configure TURN" de "check that TURN servers are reachable" e entender NAT/isolamento de clientes. Um usuário comum não chegaria lá.

## Pendências

- [x] Credencial removida na Metered depois da aula (a senha tinha ficado visível no Meet). Os links com `tu/tp` desta data não funcionam mais.
- [x] Demonstração ao vivo funcionou com TURN.
- [ ] Completar os números da demo (JSON da tela e uso da cota na Metered).
- [ ] Levar isso para o `REGISTRO.md` e para o relatório.
