<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buscarCurso } from '../dados/cursos.js'
import { aluno, cursosInscritos, inscrever } from '../sessao.js'
const props = defineProps({ id: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const curso = computed(() => buscarCurso(props.id))
const inscrito = computed(() => cursosInscritos.value.some(item => item.id === curso.value?.id))
function solicitarInscricao() {
  if (!aluno.value) {
    router.push({ path: '/login', query: { voltar: route.fullPath } })
    return
  }
  inscrever(curso.value.id)
}
</script>
<template>
  <section v-if="curso" class="stack">
    <header class="hero"><h1>{{ curso.titulo }}</h1><p>{{ curso.area }} · {{ curso.horas }} horas · {{ curso.nivel }}</p></header>
    <div class="panel"><h2>Sobre o curso</h2><p>{{ curso.descricao }}</p>
      <p v-if="inscrito" role="status">Inscrição confirmada. <RouterLink to="/minha-area">Ver minha área</RouterLink></p>
      <button v-else @click="solicitarInscricao">Quero me inscrever</button>
    </div>
  </section>
  <section v-else class="panel"><h1>Curso não encontrado</h1><RouterLink to="/cursos">Voltar ao catálogo</RouterLink></section>
</template>
