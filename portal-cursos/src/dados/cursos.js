export const cursos = [
  { id: 1, titulo: 'Lógica de Programação', area: 'Fundamentos', horas: 16, nivel: 'Iniciante', descricao: 'Resolva problemas usando variáveis, condições, repetições e funções.' },
  { id: 2, titulo: 'Frontend com HTML e CSS', area: 'Frontend', horas: 24, nivel: 'Iniciante', descricao: 'Construa páginas semânticas, acessíveis e responsivas com Grid e Flexbox.' },
  { id: 3, titulo: 'SQL na Prática', area: 'Banco de Dados', horas: 20, nivel: 'Iniciante', descricao: 'Modele tabelas, escreva consultas com filtros e relacione dados com JOIN.' },
  { id: 4, titulo: 'Vue.js 3 e Componentes', area: 'Frontend', horas: 30, nivel: 'Intermediário', descricao: 'Organize uma aplicação em componentes, gerencie estado reativo e implemente formulários.' },
  { id: 5, titulo: 'JavaScript Assíncrono', area: 'Programação', horas: 18, nivel: 'Intermediário', descricao: 'Trabalhe com promessas, requisições HTTP e os estados de erro e carregamento.' },
  { id: 6, titulo: 'Git e Colaboração', area: 'Ferramentas', horas: 12, nivel: 'Iniciante', descricao: 'Registre mudanças, trabalhe com branches e revise contribuições em equipe.' },
]
export const buscarCurso = id => cursos.find(curso => String(curso.id) === String(id))
