<script setup>
import { cursosInscritos, totalHoras } from '../sessao.js'
</script>
<template>
  <section class="panel"><h2>Cursos inscritos</h2><p><strong>{{ totalHoras }} horas no total</strong></p>
    <ul v-if="cursosInscritos.length" class="clean stack">
      <li v-for="curso in cursosInscritos" :key="curso.id" class="row between"><RouterLink :to="'/cursos/' + curso.id">{{ curso.titulo }}</RouterLink><span>{{ curso.horas }} h</span></li>
    </ul>
    <p v-else>Você ainda não está inscrito em cursos. <RouterLink to="/cursos">Explorar catálogo</RouterLink></p>
  </section>
</template>
