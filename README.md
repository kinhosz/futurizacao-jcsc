# Pega-Pega · Console: o navegador como console

**Disciplina:** Tendências em Mídia e Interação (CIN0055, CIn/UFPE), 2026.2 · **Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação

**Jogar (versão final):** https://kinhosz.github.io/futurizacao-jcsc/experimento/console/. Abra num computador ou projetor e escaneie o QR code com o celular.
**Versão testada pela turma em 17/11 (Pinta Chão):** https://kinhosz.github.io/futurizacao-jcsc/experimento/

## O que é

Um pega-pega 3D para jogar em grupo, sem instalar nada. Uma tela compartilhada (projetor, TV ou o compartilhamento de tela de uma chamada) roda a arena 3D no navegador. Cada pessoa escaneia o QR code, e o próprio celular vira o controle. Não tem loja, conta nem servidor de jogo: a tela e os celulares se conectam direto, navegador com navegador.

## A pergunta sobre o futuro

> Se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, a fricção para jogar junto **some** ou só **muda de lugar**?

Resposta provisória, depois do teste com a turma (17/11) e da apresentação (10/12): **muda de lugar.** Ela sai da loja e da instalação e vai para a rede de cada um (4G, rede da faculdade) e para peças de terceiros (relays Nostr, STUN, TURN, GitHub Pages). Ver o [`REGISTRO.md`](REGISTRO.md).

## Tecnologia emergente

- **WebGPU** (three.js `WebGPURenderer`, com volta automática para WebGL): 3D no navegador.
- **WebRTC direto entre navegadores** com a biblioteca [Trystero](https://github.com/dmotz/trystero). Os navegadores se encontram por relays públicos da rede **Nostr**.
- **TURN opcional** (`?turn` no link) para redes que bloqueiam a conexão direta. Foi adicionado em 10/12.

## Como usar

| O quê | Link |
|---|---|
| Tela (console) | https://kinhosz.github.io/futurizacao-jcsc/experimento/console/ |
| Controle (celular) | o QR code da tela, ou `…/console/controle.html` |
| Sala separada para testar | `…/console/?sala=teste` |
| Rodada curta | `…/console/?segundos=45` |
| Rede fechada (TURN) | `…/console/?turn=turn:SERVIDOR:443&tu=USUARIO&tp=SENHA` |

Na tela, a **barra de espaço** inicia a rodada e **P** abre os dados. Para salvar os dados, use **Baixar dados (JSON)**. Detalhes em [`experimento/console/README.md`](experimento/console/README.md).

### Rodar em outra máquina

Não há nada para instalar nem compilar. As bibliotecas vêm de CDN com versões fixas: three.js 0.186.1, trystero 0.26.0 e qrcode-generator 1.4.4. Você só precisa de Python 3 (ou qualquer servidor estático) e de um navegador recente.

```bash
git clone https://github.com/kinhosz/futurizacao-jcsc.git
cd futurizacao-jcsc/experimento
python3 -m http.server 8000
# tela:      http://localhost:8000/console/?sala=teste
# controles: http://localhost:8000/console/controle.html?sala=teste  (abra em janelas anônimas; setas/WASD, espaço corre)
```

O celular **não** funciona pelo IP local (`http://192.168.x.x`). O Trystero usa `crypto.subtle`, que o navegador só libera em HTTPS ou em `localhost`. Para testar com celular, use o GitHub Pages ou um túnel HTTPS.

### Chaves e contas

O repositório **não guarda nenhuma senha nem chave**, e o projeto não precisa de nenhuma para funcionar. Por isso não há `.env.example`. O único segredo opcional é a credencial de um servidor TURN, para redes que bloqueiam a conexão direta. Ela vai **no link** (`tu`, `tp`), nunca no código. Para obter uma, crie uma conta grátis na Metered (metered.ca, seção "TURN Credentials") ou na Cloudflare. A senha fica visível no link e no QR, então apague a credencial depois de usar.

## Mapa do repositório

| Caminho | O que é |
|---|---|
| `experimento/console/` | **versão final**: Pega-Pega · Console (tela + controle) |
| `experimento/index.html`, `jogo.js` | Pinta Chão, a versão testada pela turma em 17/11 (mantida intacta) |
| `experimento/ideias.md` | brainstorming e as 3 ideias (14/10) |
| `REGISTRO.md` | o que a turma fez, o que mudou e o que não mudou |
| `PROCESSO.md` | como foi feito, passo a passo, com o uso de IA |
| `RELATORIO-COMPLETO.md` | relatório completo, escrito pela IA e revisado pelo aluno |
| `HANDOFF.md`, `AGENTS.md` | para outra IA continuar o projeto |
| `conversas/` | as conversas com IA (Claude Code), sem senhas nem dados pessoais |
| `ferramentas/teste-headless.mjs` | teste automático: uma tela + N controles em Chrome headless |
| `apresentacao/` | slides, roteiros e a sequência de prints de 10/12 |
| `divulgacao/` | texto para o grande público, capa e imagens |
| `tendencia-o-navegador-como-console-3d-e-xr-sem-instalacao.md` | mapa de futuro do tema (movimento 2) |
| `SKILL.md`, `TESTE.md`, `DUVIDAS.md`, `ESTUDO.md` | skill de futurização (atividade 03) |
