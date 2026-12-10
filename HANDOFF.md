# HANDOFF.md — para outra IA continuar este projeto

Você vai continuar este projeto sem poder falar com o autor. Tudo o que você precisa está aqui e nos arquivos citados. O que não se sabe está marcado como **a confirmar**.

## 1. O que é o projeto

Experimento da disciplina Tendências em Mídia e Interação (CIn/UFPE, 2026.2), tema 15: **"o navegador como console: 3D e XR sem instalação"**.

**Pergunta sobre o futuro:** se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, a fricção para jogar junto **some** ou só **muda de lugar**? Resposta provisória: **muda de lugar**, para a rede e para peças de terceiros.

**Versão final:** *Pega-Pega · Console*. Uma tela (navegador num computador ou projetor) roda um pega-pega 3D, e cada pessoa entra escaneando o QR code: o celular vira controle. Ela está publicada em https://kinhosz.github.io/futurizacao-jcsc/experimento/console/ (GitHub Pages, ramo `main`, raiz do repositório).

## 2. O que é cada parte

| Caminho | Para que serve | Mexer? |
|---|---|---|
| `experimento/console/tela.js` + `index.html` | a **tela**: 3D (three.js), física, regras, rede, painel de dados | sim, é aqui que se trabalha |
| `experimento/console/controle.js` + `controle.html` | o **controle** no celular: toque, teclado, inclinação, CORRER | sim |
| `experimento/console/README.md` | documentação da versão final e parâmetros do link | atualize quando mudar algo |
| `experimento/index.html` + `jogo.js` + `README.md` | **Pinta Chão**, a versão testada pela turma em 17/11 | **não** (ver premissas) |
| `experimento/ideias.md` | as 3 ideias originais (A foi feita; B e C não) | só leitura |
| `REGISTRO.md` | teste com a turma e mudanças (avaliado) | acrescente, não reescreva |
| `PROCESSO.md`, `RELATORIO-COMPLETO.md` | histórico do trabalho e do uso de IA | acrescente |
| `tendencia-…-sem-instalacao.md` | mapa de futuro do tema (base teórica) | só leitura |
| `SKILL.md`, `TESTE.md`, `DUVIDAS.md`, `ESTUDO.md` | atividade 03, anterior ao experimento | só leitura |
| `apresentacao/` | slides, roteiros, notas e a linha do tempo de 10/12 (`tretas-10-12.md`) | só leitura |
| `conversas/` | conversas com IA, já sem senhas | só leitura; não adicione segredos |
| `divulgacao/` | texto, capa e imagens para o público | — |

O resumo técnico (mensagens de rede, constantes do jogo, regras) está no `RELATORIO-COMPLETO.md`, seção 3.

## 3. Premissas e decisões que não se deve desfazer

1. **Sem servidor de jogo.** A lógica roda no navegador da tela. Um servidor próprio anularia a pergunta do experimento.
2. **Sem TURN por padrão; TURN só com `?turn` no link.** Medir onde a conexão direta falha é dado do experimento. O TURN entrou em 10/12 só como saída opcional.
3. **Nenhuma senha ou chave no repositório.** O repositório é público. A credencial TURN vai **no link** (`tu`, `tp`). Em 10/12, o sistema de permissões do Claude Code bloqueou gravar a senha no código. Não tente de novo.
4. **O Pinta Chão (`experimento/` fora de `console/`) fica intacto.** É a versão que a turma testou e que o `REGISTRO.md` compara com a final.
5. **Sem passo de build.** São páginas estáticas, com bibliotecas por CDN em versões fixas (three.js 0.186.1, trystero 0.26.0, qrcode-generator 1.4.4, no import map dos `.html`). Atualizar versões pode quebrar a API `turnConfig` e o `WebGPURenderer`.
6. **A tela é autoritativa.** Ela decide posições e quem pegou quem, e o celular só manda a direção. Isso resolveu os ladrilhos sumindo do teste de 17/11.
7. **O mesmo `appId` (`tmi-ufpe-jcsc-pega-pega-console`) em `tela.js` e `controle.js`.** Se mudar num, mude no outro.
8. **Não invente dados de teste** no `REGISTRO.md`. O que não foi medido fica como "a confirmar".

## 4. Como instalar e rodar do zero

Pré-requisitos: `git`, Python 3 (ou qualquer servidor estático) e Chrome, Edge, Firefox ou Safari recentes. Não há `npm install`.

```bash
git clone https://github.com/kinhosz/futurizacao-jcsc.git
cd futurizacao-jcsc/experimento
python3 -m http.server 8000
```

1. Abra a tela: `http://localhost:8000/console/?sala=teste` (a porta 8000 é só um exemplo). Ela deve mostrar a arena, o QR e um status como `sala "teste" · 0 controles · 3D em WebGPU · 60 fps · relays 5`.
2. Abra 2 controles em **janelas anônimas separadas**: `http://localhost:8000/console/controle.html?sala=teste`. Digite um apelido e clique em Entrar.
3. Na tela deve aparecer "<apelido> entrou · achou a tela em X s". Com 2 controles, alguém fica com o pega.
4. Nos controles, use setas ou WASD para andar e espaço para correr. Na tela, **espaço** inicia a rodada e **P** abre os dados.

**Sem interface gráfica** (outra IA, CI): use o script pronto [`ferramentas/teste-headless.mjs`](ferramentas/teste-headless.mjs).
```bash
mkdir /tmp/t && cd /tmp/t && PUPPETEER_SKIP_DOWNLOAD=1 npm i puppeteer-core
cp <repo>/ferramentas/teste-headless.mjs . && node teste-headless.mjs http://localhost:8000/console/ 2
```
O que esperar: o status com `2 controles`, um controle com "VOCÊ ESTÁ COM O PEGA!" e o outro com "FUJA!", e no log "botN entrou · achou a tela em X s" e "fim da rodada". O script já resolve quatro detalhes:
- abre a tela com `?webgl`, porque o WebGPU headless sai em branco nos prints;
- usa um contexto de navegador por controle, o equivalente à janela anônima;
- abre a tela com `?debug`, que expõe `window.__jogo` (posições e pegador);
- usa teclas em minúsculas (`'arrowup'`), porque o `controle.js` aplica `toLowerCase()` em `e.key`.

**Em headless, 3 a 4 fps é normal** (swiftshader), e o único erro esperado no console é o 404 do `favicon.ico`.

**Atenção:** a conexão precisa de internet, mesmo localmente, porque os relays Nostr e o STUN são públicos. Sem internet, ninguém se encontra.

**Celular:** só pelo link publicado (HTTPS). Pelo IP local (`http://192.168.x.x`) o Trystero quebra (`crypto.subtle` indefinido).

**Publicar:** o push para `main` publica no GitHub Pages em 1 a 2 minutos. Peça autorização ao dono antes de qualquer push.

## 5. Estado atual

- **Git:** a entrega final de 10/12 foi feita em commits locais do dono. *A confirmar* se já foi enviada para o GitHub (`git log origin/main..main`). Se você clonou do GitHub e não vê este `HANDOFF.md`, ainda não foi.

- **Funciona:**
  - tela e controle pelo link publicado;
  - pega-pega com regras, CORRER, vibração (Android), inclinação (com permissão no iPhone), painel de dados e JSON;
  - `?turn` com credencial válida (testado em 10/12 na rede da faculdade);
  - o Pinta Chão.
- **Pela metade:**
  - dados de 10/12: o JSON da tela foi baixado (provavelmente), mas não analisado, **a confirmar**;
  - uso da cota TURN não anotado;
  - "O que corrigi neste relatório" no `RELATORIO-COMPLETO.md` depende do aluno.
- **Quebrado ou não confiável:**
  - `?turn` sem valor usa o Open Relay público (`openrelay.metered.ca`), que não respondeu em 10/12;
  - a vibração não funciona no iPhone (limitação do Safari);
  - alguns relays Nostr padrão do Trystero falham (404, limite de taxa), e a conexão depende dos que sobram.
- **Não testado:** muita gente ao mesmo tempo (mais de 10), 4G com TURN, inclinação no Android.

## 6. Próximos passos, em ordem

1. **Ler o JSON de 10/12 e completar o adendo do `REGISTRO.md`:** quantos jogaram, de que redes, tempo até achar a tela, toque × inclinação. **Hoje está bloqueado:** o JSON não está no repositório. Enquanto ele não aparecer, pule para o passo 2 e deixe o adendo como está, com "a confirmar".
2. **Mostrar no painel quem está usando TURN.** Isso mede diretamente "quantos precisaram do intermediário". Em `controle.js`, a cada envio de `diag` (a cada 2 s), mande `caminho` = `candidateType` do par selecionado: `getStats()`, depois `transport.selectedCandidatePairId`, depois o candidato local. Os valores são `host`, `srflx`, `prflx` ou `relay`. Em `tela.js`, crie a coluna "rede" (direto ou relay), o contador "x/y via TURN" e inclua isso no JSON. Para obter o `RTCPeerConnection`, veja se `sala.getPeers()` do Trystero 0.26 devolve as conexões; senão, intercepte o construtor (o teste do handoff confirmou que `getStats()` funciona assim). Valide com `ferramentas/teste-headless.mjs`, uma vez sem `?turn` (espera-se `host`/`prflx`) e outra com uma credencial TURN.
3. **Trocar o padrão de `?turn` sem valor:** tirar o Open Relay, que não funcionou, ou avisar na tela que é preciso uma credencial.
4. **Teste com mais gente**, incluindo 4G com e sem `?turn`, e anotar no `REGISTRO.md`.
5. Opcional: `?tamanho=` para a arena; explorar a Ideia B (mesmo link em WebXR) do `ideias.md`.

## 7. Armadilhas conhecidas

- **A tela precisa ser aberta com `?turn`.** O QR herda os parâmetros. Se a tela foi aberta sem eles, escaneie o QR **de novo** depois de reabrir.
- **Lendo o erro do Trystero:** "…configure TURN" quer dizer que não há TURN configurado. "…check that TURN servers are reachable" quer dizer que o TURN está configurado mas não responde.
- **Cache do GitHub Pages:** depois de publicar, recarregue com Ctrl+Shift+R.
- **Abas do mesmo navegador compartilham o apelido** (`localStorage`). Para testar vários controles, use janelas anônimas ou perfis separados.
- **A senha TURN tem `/`.** No link ela vira `%2F`, e ela aparece no QR e na tela compartilhada. Apague a credencial depois.
- **Rede de faculdade ou corporativa:** isolamento de clientes. Nem dois aparelhos no mesmo Wi-Fi conectam sem TURN.
- **Prints headless em WebGPU saem em branco:** use `?webgl`.
- **Fuso:** o autor esteve na Bélgica (4h à frente de Recife). Os horários de log são locais.
- **Não use `rm`** nos arquivos do usuário sem pedir. O dono pediu isso explicitamente.

## 8. Contas e chaves de que o projeto depende (sem as chaves)

| Serviço | Para quê | Conta |
|---|---|---|
| GitHub (`kinhosz/futurizacao-jcsc`) | código e GitHub Pages | do dono; push só com autorização |
| Relays Nostr públicos (padrão do Trystero) | sinalização | nenhuma |
| STUN do Google e da Cloudflare (padrão do Trystero) | descoberta de endereço | nenhuma |
| Metered (metered.ca) | TURN opcional; plano grátis de 500 MB por mês | do dono. A credencial de 10/12 **foi apagada**; para uma nova demo, criar outra em "TURN Credentials" |
| Cloudflare TURN | alternativa ao Metered, não usada | — |
| jsDelivr | CDN das bibliotecas | nenhuma |

Não existe `.env`: o projeto não lê variáveis de ambiente.

---

## Teste do handoff

**Quando e com qual IA:** 10/12/2026. Um subagente do Claude Code (Claude Opus 5.5), iniciado do zero, sem nada desta conversa. Ele recebeu só uma **cópia** do repositório e o pedido: "Leia o HANDOFF.md, rode o projeto e proponha o próximo passo." O teste não foi feito com outra empresa de IA nem numa conta separada. *A confirmar:* se o aluno quiser, repetir num chat novo de outra ferramenta.

**O que aconteceu:**
- A IA leu o HANDOFF, instalou `puppeteer-core` numa pasta própria e subiu `python3 -m http.server`.
- Abriu uma tela e dois controles em Chrome headless. Os controles acharam a tela em 4,1 e 4,5 s, pela rede real (5 relays). O pega funcionou ("VOCÊ ESTÁ COM O PEGA!" / "FUJA!"), a rodada terminou com ranking e o painel de dados abriu.
- Por conta própria, ela testou o próximo passo: confirmou que `getStats()` devolve o tipo de candidato do par (`host`/`prflx`), ou seja, dá para detectar `relay`.
- **Próximo passo proposto por ela:** mostrar no painel quem passa pelo TURN (o passo 2), porque o passo 1 estava bloqueado sem o JSON.

**Onde ela se perdeu, e o que eu corrigi no texto:**
1. *"Exemplo de uso: … e a sessão de entrega"* apontava para um `.md` sem o script e para um arquivo de conversa que ainda não existia. → Criei `ferramentas/teste-headless.mjs` e a §4 agora aponta para ele.
2. Faltavam as flags do Chrome, o contexto separado por controle, o `?debug` e a explicação de `'arrowup'` em minúsculas. → Estão na §4 e nos comentários do script.
3. O status esperado não tinha "· N fps", e não dizia que 3 fps em headless é normal. → Corrigido na §4.
4. O passo 1 dependia de um JSON que não está no repositório. → Agora diz que está bloqueado e que se deve seguir para o passo 2.
5. Os arquivos novos ainda não estavam no git quando ela leu (a cópia foi feita antes do commit). → A §5 agora explica como saber se a entrega já está no GitHub.
6. O passo 2 era vago. → Agora traz o roteiro que ela mesma validou (`selectedCandidatePairId` → `candidateType`).
