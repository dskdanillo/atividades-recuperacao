import { createRouter, createWebHistory } from 'vue-router'
import { aluno } from './sessao.js'
import InicioView from './views/InicioView.vue'
import CursosView from './views/CursosView.vue'
import CursoDetalheView from './views/CursoDetalheView.vue'
import LoginView from './views/LoginView.vue'
import MinhaAreaView from './views/MinhaAreaView.vue'
import InscricoesView from './views/InscricoesView.vue'
import PerfilView from './views/PerfilView.vue'
import NaoEncontradoView from './views/NaoEncontradoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: InicioView, meta: { titulo: 'Início' } },
    { path: '/cursos', component: CursosView, meta: { titulo: 'Cursos' } },
    { path: '/cursos/:id', component: CursoDetalheView, props: true, meta: { titulo: 'Detalhes do curso' } },
    { path: '/login', component: LoginView, meta: { titulo: 'Entrar' } },
    {
      path: '/minha-area', component: MinhaAreaView, meta: { exigeLogin: true, titulo: 'Minha área' },
      children: [
        { path: '', name: 'inscricoes', component: InscricoesView },
        { path: 'perfil', name: 'perfil', component: PerfilView, meta: { titulo: 'Perfil' } },
      ],
    },
    { path: '/:caminho(.*)*', name: 'nao-encontrado', component: NaoEncontradoView, meta: { titulo: 'Página não encontrada' } },
  ],
  scrollBehavior(to, from) {
    if (to.path !== from.path) return { top: 0 }
  },
})
router.beforeEach(to => {
  if (to.meta.exigeLogin && !aluno.value) return { path: '/login', query: { voltar: to.fullPath } }
})
router.afterEach(to => {
  document.title = to.meta.titulo + ' | Portal de Cursos'
})
export default router
