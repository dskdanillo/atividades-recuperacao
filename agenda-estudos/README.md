# Atividade 1 — Agenda de Estudos

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w agenda-estudos`. Para compilar só esta atividade, execute `npm run build -w agenda-estudos`.

## Capturas de tela

- [Lista com prioridades e tarefa atrasada](capturas/01.png)
- [Filtro Concluídas](capturas/02.png)
- [Validação do formulário](capturas/03.png)

## Perguntas de reflexão

1. **`ref` e `computed`.** `tarefas` é um `ref` porque a lista muda quando eu adiciono, edito ou apago uma tarefa. `concluidas` é um `computed` porque seu valor vem da contagem das tarefas marcadas.

2. **Clique para concluir.** A caixa de `TarefaItem` emite `alternar` com o ID. O `App.vue` usa o ID para encontrar a tarefa e inverter `concluida`. O Vue renderiza de novo a caixa, o título riscado e o resumo. O componente que possui a lista é quem a altera.

3. **Chave do laço.** O `:key` ajuda o Vue a identificar a mesma tarefa depois de ordenar ou filtrar. Com o índice, a posição 1 pode passar a representar outra tarefa e o componente reutilizado pode carregar o rascunho da edição anterior.

4. **Persistência com `deep`.** Num teste com dois observadores, só o que tinha `deep: true` reagiu à troca de `concluida` dentro de um item. Um observador comum de `ref` só percebeu quando substituí o vetor inteiro. Sem `deep`, recarregar após apenas marcar a tarefa poderia restaurar a marcação antiga.

5. **Dificuldade.** A comparação de prazos precisava seguir o dia local. Separei ano, mês e dia da data do navegador e completei mês e dia com zeros. Com esse formato, pude comparar os prazos como texto.
