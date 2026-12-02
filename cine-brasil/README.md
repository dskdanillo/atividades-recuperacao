# Atividade 3 — Cine Brasil

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w cine-brasil`. Para compilar só esta atividade, execute `npm run build -w cine-brasil`.

## Capturas de tela

- [Carregamento](capturas/01.png)
- [Falha de carregamento e tentativa novamente](capturas/02.png)
- [Filtro por gênero](capturas/03.png)
- [Painel com detalhes](capturas/04.png)

## Perguntas de reflexão

1. **Status HTTP.** O `fetch` pode resolver a promessa mesmo quando o servidor responde com 404. Checar `resposta.ok` faz esse caso cair no tratamento de erro. Dependendo do servidor, tentar ler o corpo direto como JSON poderia falhar por receber uma página HTML.

2. **`finally`.** Ele encerra o estado de carregamento quando o catálogo chega e também quando há erro. Assim a interface consegue mostrar a grade ou liberar o botão de tentar novamente.

3. **Debounce.** Cada mudança cria uma espera de 400 ms. Quando outra letra chega, o callback de limpeza chama `clearTimeout` para cancelar a espera anterior. Sem isso, cada mudança agendaria seu próprio filtro com o texto daquele momento.

4. **Esc no painel.** O painel registra o evento no `window`, que continua existindo depois que o painel fecha. O `onUnmounted` remove a função da instância desmontada. Ao abrir e fechar várias vezes, fica ativo apenas o ouvinte do painel atual.

5. **Dificuldade.** Olhar apenas para a página atual fazia parecer que um filtro tinha removido todos os filmes. Passei a calcular primeiro a lista filtrada completa, voltar à página 1 quando um critério muda e só depois pegar os seis itens visíveis.

A consulta opcional à Wikipédia busca contexto adicional por título. O catálogo local continua disponível quando essa API está indisponível.
