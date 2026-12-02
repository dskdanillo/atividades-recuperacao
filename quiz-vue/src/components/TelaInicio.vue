<script setup>
import { ref } from 'vue'
import RankingQuiz from './RankingQuiz.vue'
defineProps({ ranking: Array })
const emit = defineEmits(['comecar'])
const nome = ref('')
const nivel = ref('todos')
const sortear = ref(false)
function enviar() {
  if (nome.value.trim()) emit('comecar', { nome: nome.value.trim(), nivel: nivel.value, sortear: sortear.value })
}
</script>
<template>
  <div class="split">
    <form class="panel stack" @submit.prevent="enviar">
      <h2>Começar uma partida</h2>
      <p>Você tem 20 segundos por pergunta. Cada acerto vale 100 pontos, com mais 5 por segundo restante. Use o mouse ou as teclas 1 a 4.</p>
      <label>Nome do jogador <input v-model="nome" maxlength="50" autocomplete="given-name" /></label>
      <label>Nível <select v-model="nivel"><option value="todos">Todos</option><option value="facil">Fácil</option><option value="media">Médio</option><option value="dificil">Difícil</option></select></label>
      <label class="inline"><input v-model="sortear" type="checkbox" /> Embaralhar perguntas e opções</label>
      <div><button :disabled="!nome.trim()">Começar</button></div>
    </form>
    <RankingQuiz :ranking="ranking" />
  </div>
</template>
<style scoped>
form h2, form p { margin: 0; }
</style>
