# 17/11/2026 — preparação do teste do Pinta Chão com a turma

Versão legível, gerada a partir do `.jsonl` (já sem senha, e-mails e imagens). Mostra as mensagens do aluno, as respostas da IA e, resumidas, as ferramentas que a IA chamou. Saídas de ferramentas foram omitidas; estão no `.jsonl`.

---

**Aluno** (2026-11-17 13:03 UTC):

preciso apresentar um teste agora que ta nesse repo dentro do experimento. qual passo a passo eu preciso seguir?

- `Bash`: List repo and find experiment folder

- `Bash`: Explore project structure and README

- `Bash`: Read experiment README, test notes and script

- `Bash`: Read full saved output

- `Bash`: Check git state and whether the game link is live

**IA** (2026-11-17 13:03 UTC):

O teste é o **Pinta Chão**, e o passo a passo já está em `apresentacao/notas-teste-17-11.md`. Conferi agora: o link está no ar e o repo está igual ao GitHub. Resumo do que fazer:

## 1. Antes de começar (uns 5 min)
1. Feche as outras abas, deixe o notebook na tomada e use um Wi-Fi bom.
2. **Teste se os relays estão funcionando hoje**, sem misturar com a turma:
   - No notebook: https://kinhosz.github.io/futurizacao-jcsc/experimento/?painel&sala=teste
   - No celular (no Wi-Fi): https://kinhosz.github.io/futurizacao-jcsc/experimento/?sala=teste
   - O celular tem que aparecer no painel. Se aparecer, está tudo certo.
3. Abra o painel de verdade: https://kinhosz.github.io/futurizacao-jcsc/experimento/?painel
   - Confira se a barra de status mostra "3D em WebGPU/WebGL".

## 2. Sua fala (5 min, sem slides)
- **O que é:** um jogo 3D multiplayer que é só um link, sem instalação e sem servidor de jogo.
- **A pergunta:** *a fricção para jogar junto some, ou só muda de lugar (rede, aparelho, navegador)?*
- **O que você vai observar:** quem consegue entrar, quanto tempo leva e se roda em WebGPU ou WebGL.
- **O pedido:** *"Se não conseguirem entrar ou não virem ninguém, digam no chat qual aparelho usam e se estão no Wi-Fi ou no 4G."*
- **Mande no chat:** https://kinhosz.github.io/futurizacao-jcsc/experimento/

## 3. A turma joga (25 min, você só observa)
- Quando a maioria tiver entrado, clique em **Iniciar rodada**. Ela dura 2 min. Depois, faça outras rodadas.
- Não conduza. Se algo quebrar, deixe quebrar: isso também é dado. Anote as falas e onde as pessoas travaram.
- A tecla **P** mostra ou esconde o painel.
- Se ninguém se encontrar, provavelmente os relays caíram. Tente `?sala=aula2` (no seu painel e no link da turma).

## 4. ⚠️ Antes de fechar a aba
- Clique em **Baixar dados (JSON)**. Esses dados vão servir de base para o `REGISTRO.md`.

## 5. Conversa (20 min)
- Pergunte o que surpreendeu, o que fariam diferente e o que o mapa não previa. O professor entra com as perguntas da §7.
- Confira suas 4 apostas, que estão no fim das notas.

Se perguntarem como funciona (WebRTC, STUN, TURN, Nostr, por que o 4G falha), a seção "Cola técnica" das notas tem as respostas. Boa apresentação!

---

**Aluno** (2026-11-17 13:09 UTC):

sera que vale a pena um pr para aumentar a quantidade de ladrilhos?

- `Bash`: Find how tile count is defined in game code

**IA** (2026-11-17 13:09 UTC):

**Agora não vale a pena.** Tecnicamente seria fácil, porque é uma linha: `const N = 20;` em `experimento/jogo.js:19`. O problema é o momento.

1. **O teste é hoje.** O que você testou em 15/11, e o que está descrito no README, é a versão com 20×20. Um merge agora iria direto para o GitHub Pages, sem tempo para testar de novo no celular e no 4G. Se algo quebrar, quebra na frente da turma.
2. **A rede pesaria mais, e é justamente ela que o experimento mede.** O painel manda o chão inteiro (`donos`, um id por ladrilho) para todo mundo a cada 2 s (`jogo.js:310`). Com 30×30, a mensagem fica cerca de 2,25 vezes maior, e com 40×40, 4 vezes. Isso pode piorar o ping e as conexões parciais. Aí você não saberia se a fricção veio da rede de cada um ou da sua mudança.
3. **Não é o que a pergunta mede.** O experimento é sobre entrar e se conectar, não sobre a jogabilidade. Uma arena maior não muda nenhuma das suas 4 apostas.
4. **Pode mudar o que as pessoas veem.** A câmera e o tamanho da arena provavelmente foram ajustados para 20×20. Mudar isso exige conferir a tela de novo, principalmente no celular.

**Se a arena ficar pequena com muita gente**, deixe isso acontecer e anote. É dado para a conversa, sobre o que fariam diferente.

**Depois do teste**, se quiser, posso fazer um PR que deixa o tamanho como parâmetro do link (`?tamanho=30`), igual a `?segundos`. O padrão continua 20 e a versão do teste fica reproduzível. Quer que eu prepare depois?

---

**Aluno** (2026-11-17 13:10 UTC):

antes a gente criava salas. e agora quando nao tem sala todo mundo entra na mesma?

- `Bash`: Inspect room logic and its git history

- `Bash`: Check if default room logic changed over history

**IA** (2026-11-17 13:10 UTC):

Sim, sem `?sala=` todo mundo entra na mesma sala, a **`aula`**. Mas isso sempre foi assim. Olhei o histórico do Git e essa regra não mudou desde o primeiro commit do jogo (`7f67323`):

```js
const SALA = (params.get('sala') || 'aula').toLowerCase();   // experimento/jogo.js:17
```

Ou seja, as salas continuam existindo. Você só precisava criá-las pelo link:

| Link | Sala |
|---|---|
| `.../experimento/` | `aula` (padrão) |
| `.../experimento/?sala=teste` | `teste` |
| `.../experimento/?painel&sala=teste` | painel da sala `teste` |

Para hoje isso é o que você quer: manda o link puro para a turma, todos caem em `aula`, e o seu `?painel` (que também usa `aula`) enxerga todo mundo.

Dois cuidados:
- **Painel e jogadores precisam estar na mesma sala.** Se você testou com `?painel&sala=teste`, lembre de abrir o painel de novo **sem** `&sala=teste` antes de a turma entrar. O nome da sala aparece na barra de status.
- **Se trocar de sala no meio** (por exemplo, `aula2` porque os relays caíram), mande o link novo no chat e abra o painel com o mesmo `?sala=aula2`.
