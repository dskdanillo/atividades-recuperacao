<script setup>
defineProps({ ranking: Array })
const niveis = { todos: 'Todos os níveis', facil: 'Fácil', media: 'Médio', dificil: 'Difícil' }
</script>
<template>
  <section class="panel">
    <h2>Ranking</h2>
    <ol v-if="ranking.length" class="stack">
      <li v-for="item in ranking" :key="item.id"><strong>{{ item.nome }}</strong> · {{ item.pontos }} pts
        <div class="muted">{{ item.acertos }}/{{ item.total }} acertos · {{ niveis[item.nivel] }}</div>
      </li>
    </ol>
    <p v-else>Ainda não há partidas registradas.</p>
  </section>
</template>
<style scoped>
ol { padding-left: 24px; }
</style>
