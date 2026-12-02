<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { entrar } from '../sessao.js'
const nome = ref('')
const route = useRoute()
const router = useRouter()
function enviar() {
  if (!nome.value.trim()) return
  entrar(nome.value)
  const voltar = route.query.voltar
  const interno = typeof voltar === 'string' && /^\/(?![\/\\])/.test(voltar) && !voltar.includes('\\')
  const destino = interno ? router.resolve(voltar) : null
  router.push(destino && destino.path !== '/login' && destino.name !== 'nao-encontrado' ? destino.fullPath : '/minha-area')
}
</script>
<template>
  <section class="stack"><header class="hero"><h1>Entrar no Portal</h1><p>Informe seu nome para acessar a área do aluno e fazer inscrições.</p></header>
    <form class="panel stack" @submit.prevent="enviar">
      <p v-if="route.query.voltar" class="muted">Depois de entrar, você volta à página que tentou abrir.</p>
      <label>Nome do aluno <input v-model="nome" autocomplete="name" maxlength="80" required /></label>
      <div><button :disabled="!nome.trim()">Entrar</button></div>
    </form>
  </section>
</template>
<style scoped>
form { max-width: 500px; }
</style>
