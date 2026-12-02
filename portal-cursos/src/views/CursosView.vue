<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cursos } from '../dados/cursos.js'
const route = useRoute()
const router = useRouter()
const busca = computed({
  get: () => typeof route.query.busca === 'string' ? route.query.busca : '',
  set: texto => router.replace({ query: { ...route.query, busca: texto || undefined } }),
})
const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
const filtrados = computed(() => cursos.filter(curso =>
  normalizar(curso.titulo + ' ' + curso.area).includes(normalizar(busca.value.trim()))))
</script>
<template>
  <section class="stack">
    <header class="hero"><h1>Cursos</h1><p>Busque por título ou área.</p></header>
    <label class="panel">Buscar cursos <input v-model="busca" type="search" placeholder="Ex. SQL" /></label>
    <p role="status">{{ filtrados.length }} de {{ cursos.length }} cursos</p>
    <div v-if="filtrados.length" class="grid">
      <article v-for="curso in filtrados" :key="curso.id" class="card stack">
        <span>{{ curso.area }}</span><h2>{{ curso.titulo }}</h2><p>{{ curso.horas }} h · {{ curso.nivel }}</p>
        <RouterLink :to="'/cursos/' + curso.id">Ver {{ curso.titulo }}</RouterLink>
      </article>
    </div>
    <p v-else class="panel">Nenhum curso encontrado.</p>
  </section>
</template>
