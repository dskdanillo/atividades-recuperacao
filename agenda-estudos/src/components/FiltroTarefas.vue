<script setup>
const busca = defineModel('busca', { required: true })
const filtro = defineModel('filtro', { required: true })
const ordem = defineModel('ordem', { required: true })
</script>
<template>
  <div class="stack">
    <div class="row" aria-label="Situação da tarefa">
      <button v-for="opcao in ['Todas', 'Pendentes', 'Concluídas']" :key="opcao" :class="{ secondary: filtro !== opcao }" :aria-pressed="filtro === opcao" @click="filtro = opcao">{{ opcao }}</button>
    </div>
    <div class="grid">
      <label>Buscar por título <input v-model="busca" type="search" /></label>
      <label>Ordenar por <select v-model="ordem"><option value="data">Data de entrega</option><option value="prioridade">Prioridade</option></select></label>
    </div>
  </div>
</template>
<style scoped>
.grid { align-items: end; }
</style>
