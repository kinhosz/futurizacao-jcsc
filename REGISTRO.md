# REGISTRO.md — Pinta Chão → Pega-Pega · Console

**Aluno:** jcsc · **Tema 15:** O navegador como console: 3D e XR sem instalação
**Teste com a turma:** 17/11/2026 (remoto), com o Pinta Chão (`experimento/`)
**Versão final:** Pega-Pega · Console (`experimento/console/`) · https://kinhosz.github.io/futurizacao-jcsc/experimento/console/

**Pergunta:** se um jogo 3D multiplayer virar só um link, sem loja, sem instalação e sem servidor de jogo, a fricção para jogar junto some ou só muda de lugar?

*Os números abaixo são aproximados, anotados de memória depois do teste.*

## 1. O que a turma fez que eu não esperava

- **Ninguém travou para entrar, exceto no 4G.** Cerca de 5 a 7 pessoas jogaram, pelo computador ou pelo celular, e entraram sem dificuldade. Ninguém ficou esperando o 3D carregar, que era metade da minha aposta 4. Quem estava no 4G não conseguiu se conectar com os outros, como eu tinha previsto.
- **Quase todo mundo rodou em WebGPU.** Eu apostei em meio a meio entre WebGPU e WebGL. Na prática, a maioria caiu no WebGPU e, pelo que vi, ninguém no WebGL.
- **Ladrilhos sumiam e bolinhas "teletransportavam".** Alguns ladrilhos pintados sumiam depois que a pessoa passava por eles, e às vezes um jogador pulava de lugar. É o atraso entre os navegadores (P2P): cada aparelho tinha a sua versão do chão até o painel corrigir.
- **A turma jogou, mas sem animação.** Foi uma rodada longa, e **alguns jogadores ficaram parados**. Pintar o chão não obrigava ninguém a interagir com ninguém, então quem parava não atrapalhava nem era atrapalhado.
- **Ninguém precisou perguntar como funcionava sem servidor.** Eu já tinha explicado a tecnologia antes, então a aposta 3 ("a turma vai perguntar") não chegou a ser testada de verdade.
- **Na conversa,** o professor gostou e perguntou qual seria a ideia do projeto a partir dali.

## 2. O que eu mudei por causa disso

- **O jogo virou pega-pega 3D.** *Por causa de:* gente parada numa rodada sem animação. No pega-pega, quem fica parado é pego. O jogo obriga a perseguir ou fugir, e todo mundo participa sem estragar a experiência de quem está jogando. Também ganhou botão de correr, obstáculos para se esconder e bonecos com mais personalidade.
- **A tela compartilhada virou o console e o celular virou o controle.** *Por causa de:* duas coisas. Primeiro, os ladrilhos sumindo e os teletransportes, porque cada aparelho tinha a sua cópia do jogo. Agora só existe uma cópia: a tela move todo mundo e decide quem pegou quem, e o celular só manda a direção. Segundo, isso aproxima o experimento do foco das minhas apresentações: o celular como controle e a tela como console (a ideia A do `ideias.md`). Antes, cada pessoa via o jogo na própria tela.
- **Entrada por QR code na tela**, que é o jeito natural de entrar quando o jogo está numa tela compartilhada.
- **Inclinação do celular como controle opcional.** No iPhone ela exige tocar num botão e aceitar a permissão do sensor. Isso cria uma fricção nova, e a versão final passa a medir quem consegue.

## 3. O que eu decidi não mudar, e por quê

- **Continua sem servidor TURN por padrão.** O 4G continua podendo falhar. Um TURN resolveria, mas é pago e é um intermediário a mais. Prefiro deixar visível que essa é a fricção que sobra. *(Atualização de 10/12: o TURN virou **opcional**, ligado só com `?turn` no link. Ver o adendo abaixo.)*
- **Continua sem servidor de jogo.** A lógica do console roda no navegador da tela. Para os navegadores se encontrarem, continuo usando os relays públicos da rede Nostr. Nos meus testes de 08/12, alguns relays estavam fora do ar ou limitando acesso, e a conexão funcionou pelos que restaram.
- **Continuo usando a biblioteca 3D da web (three.js), e não a minha.** Cheguei a pensar em usar a minha própria biblioteca de 3D. Mas ligar ela ao navegador seria complexo demais para o ganho, e a da web saiu melhor.
- **O Pinta Chão original ficou intacto** em `experimento/`, porque é a versão que a turma testou.

**A pergunta ficou mais clara:** a fricção não some, muda de lugar. Saiu da loja e da instalação e foi para a rede de cada um (o 4G, porque não vou pagar TURN) e para peças de terceiros. E dela saiu uma pergunta nova: o "sem servidor" ainda depende de um mínimo de hospedagem (GitHub Pages). E se ele sair do ar ou passar a ser pago? Já os relays públicos, acredito que vão continuar existindo, porque fazem parte da internet descentralizada: um relay pode cair, mas a rede como um todo continua.

---

## Adendo — o que aconteceu na apresentação de 10/12

*Não faz parte do teste com a turma de 17/11. É o que a versão final encontrou no dia da apresentação. Linha do tempo completa em [`apresentacao/tretas-10-12.md`](apresentacao/tretas-10-12.md).*

- **A rede da faculdade bloqueou a conexão direta,** igual ao 4G em 17/11. Nem o meu celular, no mesmo Wi-Fi, conseguia falar com a tela ("could not connect to peer… configure TURN"). Os relays funcionavam, os aparelhos se achavam, mas a conexão não abria. O hotspot do celular também falhou.
- **O que eu mudei por causa disso:** o TURN virou **opcional**, por parâmetro no link (`?turn`, commit `aae605b`). Sem o parâmetro, o experimento continua igual, sem intermediário. O QR code leva o parâmetro junto para os celulares.
- **O TURN público e sem conta (Open Relay) não respondeu.** Funcionou com uma conta grátis da Metered (500 MB por mês, para quando acaba, sem cobrar). Com isso, a demonstração ao vivo funcionou.
- **O que eu decidi não mudar:** a senha do TURN **não** foi para o código, porque o repositório é público. Ela foi no link, e por isso apareceu no QR compartilhado no Meet. Apaguei a credencial na Metered depois da aula.
- **O que isso diz sobre a pergunta:** a fricção mudou de lugar de novo. Para funcionar numa rede comum de instituição, o "sem servidor" precisou de volta de um intermediário, que é mais uma conta, mais uma cota e mais uma credencial. E quem sofre é quem hospeda a tela: se ela está numa rede fechada, ninguém entra.
- *Não tenho os números de 10/12 (quantas pessoas, de que redes, quanto da cota foi usado). O JSON da tela não foi salvo: uma busca no meu computador não achou nenhum arquivo do jogo. O que sei é que a demo funcionou com o TURN.*

---

## Anexo — apostas (escritas antes do teste, no README) × o que aconteceu

| # | Aposta | O que aconteceu |
|---|---|---|
| 1 | Uns poucos falham, principalmente no 4G | **Confirmou.** Quem estava no 4G não conectou. |
| 2 | Meio a meio entre WebGPU e WebGL | **Errei.** A maioria rodou em WebGPU, e ninguém em WebGL, pelo que vi. |
| 3 | A turma vai comentar a tecnologia | **Não deu para testar.** Eu expliquei antes, então ninguém precisou perguntar. |
| 4 | A fricção aparece na rede/4G e no carregamento | **Metade.** A rede/4G sim. O carregamento não: ninguém ficou esperando. |
