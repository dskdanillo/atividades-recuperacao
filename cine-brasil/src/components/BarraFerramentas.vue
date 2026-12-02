<script setup>
defineProps({ generos: Array })
const busca = defineModel('busca')
const genero = defineModel('genero')
const ordem = defineModel('ordem')
const soFavoritos = defineModel('soFavoritos')
</script>
<template>
  <div class="panel grid">
    <label>Buscar por título ou diretor <input v-model="busca" type="search" /></label>
    <label>Gênero <select v-model="genero"><option value="">Todos os gêneros</option><option v-for="nome in generos" :key="nome">{{ nome }}</option></select></label>
    <label>Ordenação <select v-model="ordem"><option value="titulo">Título</option><option value="recentes">Mais recentes</option><option value="antigos">Mais antigos</option></select></label>
    <label class="inline"><input v-model="soFavoritos" type="checkbox" /> Só favoritos</label>
  </div>
</template>
<style scoped>
.inline { align-self: end; min-height: 41px; }
</style>
