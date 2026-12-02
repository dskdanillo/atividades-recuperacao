# Atividade 5 — Meu Bolso

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w meu-bolso`. Para compilar só esta atividade, execute `npm run build -w meu-bolso`.

## Capturas de tela

- [Transações, resumo e gráfico](capturas/01.png)
- [Mês sem transações](capturas/02.png)
- [Store aberto na aba Pinia](capturas/03.png)

## Perguntas de reflexão

1. **State, getters e actions.** `transacoes` é o state que guarda os lançamentos. `doMes` é um getter que filtra e ordena a lista. `adicionar` é uma action que valida os campos e insere uma transação.

2. **Por que Pinia.** Formulário, cartões, gráfico e lista conseguem consultar o mesmo mês e as mesmas transações. Sem o store, eu guardaria o estado no `App.vue`, passaria os dados por props e escutaria eventos de inclusão, edição e remoção.

3. **`storeToRefs`.** No teste, desestruturei `mesSelecionado` das duas formas. Depois de mudar o mês no store, a constante desestruturada diretamente manteve o valor antigo. A ref obtida com `storeToRefs` acompanhou a mudança e também permitiu que o `v-model` escrevesse no estado.

4. **Saldo como getter.** O saldo depende das entradas e das saídas do mês. O `computed` recalcula quando o mês ou os lançamentos mudam. Guardar um número separado exigiria atualizá-lo também em edição, remoção e troca de mês.

5. **Dificuldade.** Ao editar uma saída depois de cadastrar uma entrada, o observador do tipo podia sobrescrever a categoria que eu queria restaurar. Ajustei a ordem de preenchimento para aplicar a categoria da transação depois de trocar o tipo.

O desenvolvimento inclui o painel [Vue DevTools para Vite](https://devtools.vuejs.org/guide/vite-plugin), usado para inspecionar o store na aba Pinia.
