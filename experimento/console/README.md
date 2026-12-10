# Pega-Pega · Console — versão final do experimento

**Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação · **Apresentação:** 10/12/2026

**Tela (projetor ou tela compartilhada no Meet):** https://kinhosz.github.io/futurizacao-jcsc/experimento/console/
**Controle (celular):** é só escanear o QR code que aparece na tela.

## O que é

Um pega-pega 3D para a turma inteira. A tela compartilhada roda a arena: bonecos com a cor de cada pessoa, obstáculos para se esconder e um chapéu vermelho em quem está com o pega. Cada pessoa escaneia o QR code e o celular vira o controle: arrasta o dedo (ou inclina o celular) para andar e aperta **CORRER** para uma arrancada curta. Quem está com o pega encosta em alguém para passar. Ganha quem passar **menos tempo** com o pega na rodada.

Regras para o jogo não travar: quem acabou de ser pego fica parado 1,5 s, não pode devolver o pega na hora para quem o pegou (2,5 s) e o pegador é um pouco mais rápido. O celular de quem é pego vibra e fica vermelho.

## O que mudou em relação ao Pinta Chão de 17/11

No teste de 17/11, cada pessoa rodava o jogo 3D inteiro no próprio aparelho e todos os navegadores se conectavam com todos. A versão final junta o experimento com a **Ideia A** do `ideias.md` ("o projetor é o console, o celular é o controle") e troca o jogo por um com mais interação entre os jogadores:

| | Pinta Chão (17/11) | Pega-Pega · Console (final) |
|---|---|---|
| Quem desenha o 3D | todo mundo, cada um no seu aparelho | **só a tela** compartilhada |
| O que o celular baixa | three.js + cena 3D (≈2 MB) | só o controle (alguns KB, sem 3D) |
| Quem decide o placar | o painel do observador (árbitro) | a tela, que move todos e decide quem pegou quem |
| Como se entra | link no chat + apelido | **QR code** na tela + apelido |
| Controle | toque / teclado | toque, teclado, **inclinação** e botão de correr |
| Interação entre jogadores | indireta (disputar chão) | direta (perseguir e fugir) |
| O que se mede | conexão, WebGPU × WebGL, ping | conexão **com a tela**, tempo até jogar, permissão do sensor, ping, pegas |

A pergunta continua a mesma: **se o console virar uma tela compartilhada mais o celular de cada um, ligados só por um link, a fricção para jogar junto some ou só muda de lugar?** A versão final tira do caminho uma das fricções que eu apostei que apareceriam (o carregamento do 3D no celular) para ver o que sobra.

## Tecnologia

- **Tela:** three.js `WebGPURenderer` (WebGPU, com volta automática para WebGL), sombras em tempo real e um chão de 484 ladrilhos desenhado numa só chamada (`InstancedMesh`). Colisão com os obstáculos e detecção de "pegou" feitas na própria tela.
- **Rede:** WebRTC direto entre navegadores via [Trystero](https://github.com/dmotz/trystero), com sinalização por relays públicos da rede Nostr. Continua sem servidor de jogo: a "lógica do console" roda no navegador da tela.
- **Controle:** HTML + JS puro. Manda a direção cerca de 15 vezes por segundo, só para a tela. A inclinação usa `DeviceOrientationEvent` (no iPhone é preciso tocar num botão e aceitar a permissão, e isso também é medido). Usa `vibrate` e `wakeLock` onde existem.
- **QR code:** `qrcode-generator`, gerado no próprio navegador.

Bibliotecas por CDN, com versões fixas: three.js 0.186.1, trystero 0.26.0, qrcode-generator 1.4.4.

## Como usar

1. Abra a **tela** no computador que está compartilhando a tela no Meet (ou ligado ao projetor).
2. A turma escaneia o QR code (ou digita o link que aparece embaixo dele), põe um apelido e toca em **Entrar**. Com 2 pessoas, alguém já começa com o pega (modo livre).
3. **Iniciar rodada** (ou a barra de espaço) zera os tempos, espalha todo mundo e sorteia o pegador.
4. **Dados (P)** abre a tabela: aparelho, tempo até achar a tela, tempo até jogar, toque × inclinação, se o sensor foi liberado, ping e pegou/foi pego. **Baixar dados (JSON)** salva tudo (também fica guardado no `localStorage` da tela).

| Parâmetro (na tela) | O que faz |
|---|---|
| `?sala=nome` | Usa outra sala. O padrão é `aula`. O QR code já leva a sala junto. |
| `?segundos=60` | Duração da rodada. O padrão é 90. |
| `?webgl` | Força WebGL, para comparar. |
| `?turn` | Liga um TURN (intermediário) para redes que bloqueiam a conexão direta. Sozinho, usa o Open Relay público, que não funcionou em 10/12. Com servidor e credencial: `?turn=url1,url2&tu=usuario&tp=senha`. O QR leva os parâmetros para o controle. A senha fica visível no link. |

**Rodar localmente:** na pasta `experimento/`, `python3 -m http.server 8000` e abrir `http://localhost:8000/console/`. Os controles podem ser outras abas do mesmo computador (setas ou WASD para andar, espaço para correr). **O celular não funciona pelo IP local** (`http://192.168.x.x`): o Trystero usa `crypto.subtle`, que o navegador só libera em HTTPS ou `localhost`. Para testar com celular, use a versão publicada no GitHub Pages (ou um túnel HTTPS).

## Testado

Em 08/12/2026, com Chrome headless: uma tela e três controles (cada um num perfil separado, como celulares diferentes) na mesma sala, pela rede de verdade (relays Nostr públicos). Os controles acharam a tela em 2,6 s a 5,5 s. O pega passou de um para outro várias vezes, os tempos com o pega somaram a duração da rodada, e cada celular mostrou o papel certo ("VOCÊ ESTÁ COM O PEGA!" ou "FUJA!") e o ranking final. Ainda **não** foi testado com celulares de verdade e várias pessoas ao mesmo tempo: isso fica para a aula de 10/12.

Também vi uma coisa nos logs: alguns relays Nostr padrão do Trystero estavam com problema (um respondia 404, outro bloqueava o tipo de evento usado e outros limitavam a taxa). O jogo conectou mesmo assim, pelos que sobraram. É a dependência de terceiros que eu já tinha listado em "Limitações".

## Limitações

- Sem `?turn`, continua sem servidor TURN. Quem estiver num 4G com NAT de operadora, ou numa rede de faculdade, pode não achar a tela, como no teste de 17/11 e na apresentação de 10/12. Com `?turn`, é preciso uma credencial de TURN (ver o `README.md` da raiz).
- O Trystero conecta todos com todos, inclusive controle com controle, embora o controle só fale com a tela. Funciona para uma turma, não para centenas.
- Uma tela por sala. Se duas telas abrirem a mesma sala, o painel avisa.
- Na chamada remota, a tela compartilhada chega a cada um com o atraso do Meet (de uma fração de segundo a alguns segundos). O controle é direto, mas a imagem não é. Num pega-pega isso **se sente**: é dado sobre onde a latência está de verdade.
