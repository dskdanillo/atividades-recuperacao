# Atividade 4 — Portal de Cursos

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w portal-cursos`. Para compilar só esta atividade, execute `npm run build -w portal-cursos`.

## Capturas de tela

- [Busca com endereço visível](capturas/01.png)
- [Redirecionamento para login](capturas/02.png)
- [Minha área com inscrições](capturas/03.png)
- [Página 404](capturas/04.png)

## Perguntas de reflexão

1. **Parâmetro e consulta.** Em `/cursos/3`, `3` é o parâmetro `id` e seleciona um curso. Em `/cursos?busca=vue`, `busca` é um ajuste da página de catálogo e representa o termo digitado.

2. **Inscrição sem sessão.** `solicitarInscricao` confere `aluno` e leva a `/login` com o endereço do curso em `voltar`. A `LoginView` salva o nome com `entrar` e retorna ao detalhe usando o roteador. No detalhe, um novo clique chama `inscrever`, registra esse curso para o aluno e atualiza a mensagem.

3. **Rota 404.** `/:caminho(.*)*` aceita os segmentos que sobraram. O Vue Router dá preferência a padrões mais específicos, como `/cursos` e `/cursos/:id`. Um ID desconhecido ainda corresponde à rota de detalhes e exibe “Curso não encontrado” dentro dela.

4. **Busca na URL.** Ao abrir ou compartilhar `/cursos?busca=sql`, o filtro é aplicado a partir da query. O campo usa um `computed` que lê essa query e chama `router.replace` para atualizá-la, sem criar uma entrada do histórico para cada tecla.

5. **Dificuldade.** Era fácil voltar sempre à Minha área após o login e perder o curso que eu queria abrir. Usei o mesmo parâmetro `voltar` no detalhe e na guarda de rota. O formulário verifica se o destino pertence ao portal antes de navegar.

O login é uma simulação local pelo nome do aluno. Ao hospedar este projeto, configure o servidor para servir `index.html` nas rotas da aplicação.


As capturas de rota exibem o endereço que o navegador abriu em uma faixa no topo.
