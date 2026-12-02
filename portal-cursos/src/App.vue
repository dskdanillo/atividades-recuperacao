<script setup>
import { useRoute, useRouter } from 'vue-router'
import { aluno, sair } from './sessao.js'
const route = useRoute()
const router = useRouter()
function encerrar() {
  sair()
  if (route.meta.exigeLogin) router.push('/')
}
</script>
<template>
  <header class="topo">
    <nav class="row between" aria-label="Navegação principal">
      <strong>Portal de Cursos</strong>
      <div class="row">
        <RouterLink to="/" class="atalho" exact-active-class="ativo">Início</RouterLink>
        <RouterLink to="/cursos" class="atalho" :class="{ ativo: route.path.startsWith('/cursos/') }" exact-active-class="ativo">Cursos</RouterLink>
        <RouterLink to="/minha-area" class="atalho" :class="{ ativo: route.meta.exigeLogin }">Minha área</RouterLink>
      </div>
      <div v-if="aluno" class="row"><span>Olá, {{ aluno }}!</span><button class="secondary" @click="encerrar">Sair</button></div>
    </nav>
  </header>
  <main>
    <RouterView v-slot="{ Component, route: pagina }">
      <Transition name="pagina" mode="out-in"><component :is="Component" :key="pagina.path" /></Transition>
    </RouterView>
  </main>
</template>
<style scoped>
.topo { position: sticky; top: 0; z-index: 3; background: white; border-bottom: 1px solid var(--border); }
nav { max-width: 1140px; margin: auto; padding: 10px 24px; }
.atalho { padding: 7px 12px; border-radius: 8px; text-decoration: none; font-weight: 650; }
.ativo { background: var(--soft); }
.pagina-enter-active, .pagina-leave-active { transition: opacity .14s ease; }
.pagina-enter-from, .pagina-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .pagina-enter-active, .pagina-leave-active { transition: none; } }
</style>
