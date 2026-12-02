# Atividade 6 — Quiz Vue 3

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w quiz-vue`. Para compilar só esta atividade, execute `npm run build -w quiz-vue`.

## Capturas de tela

- [Início com ranking](capturas/01.png)
- [Resposta incorreta](capturas/02.png)
- [Tempo esgotado](capturas/03.png)
- [Resultado](capturas/04.png)

## Perguntas de reflexão

1. **Composable.** É uma função que reúne dados reativos e operações para um comportamento. `useQuiz` sabe registrar respostas, avançar e reiniciar. A interface só mostra o estado e avisa quando alguém interage.

2. **Composable e Pinia.** Cada chamada de `useQuiz` cria os próprios refs. Dois jogos podem evoluir separados. No Meu Bolso, os componentes usam o mesmo store Pinia e enxergam as mesmas transações.

3. **Limpeza do intervalo.** Se `onUnmounted` deixasse o temporizador ativo, a contagem continuaria depois que o componente fosse removido. O callback poderia registrar uma resposta atrasada, e várias montagens poderiam deixar vários intervalos ativos.

4. **Chave na transição.** Com uma chave diferente, o Vue reconhece dois cartões distintos. Ele pode animar o cartão antigo saindo e, com `mode="out-in"`, esperar para animar o novo entrando. Sem a chave, a mesma instância pode receber apenas novos dados.

5. **Dificuldade.** O cronômetro corria enquanto o cartão anterior ainda estava saindo. Passei a iniciá-lo quando a entrada do cartão seguinte termina e bloqueei respostas durante a troca.
