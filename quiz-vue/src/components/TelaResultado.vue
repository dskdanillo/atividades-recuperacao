<script setup>
import { computed } from 'vue'
import RankingQuiz from './RankingQuiz.vue'
const props = defineProps({ nome: String, acertos: Number, total: Number, pontos: Number, historico: Array, ranking: Array })
const emit = defineEmits(['repetir', 'voltar'])
const erros = computed(() => props.historico.filter(registro => !registro.acertou))
const mensagem = computed(() => {
  const taxa = props.acertos / props.total
  if (taxa === 1) return 'Você acertou todas as perguntas!'
  if (taxa >= .7) return 'Muito bem! Revise os detalhes que faltaram.'
  if (taxa >= .4) return 'Bom começo! Releia as questões em que errou.'
  return 'Vale revisar os conceitos e tentar mais uma vez.'
})
</script>
<template>
  <div class="split">
    <section class="panel stack">
      <h2>Resultado de {{ nome }}</h2>
      <p><strong>{{ acertos }} de {{ total }} acertos · {{ pontos }} pontos</strong></p>
      <p>{{ mensagem }}</p>
      <div class="row"><button @click="emit('repetir')">Jogar de novo</button><button class="secondary" @click="emit('voltar')">Voltar ao início</button></div>
      <section v-if="erros.length"><h3>Revise suas respostas</h3>
        <ol class="stack"><li v-for="registro in erros" :key="registro.pergunta.enunciado">
          <strong>{{ registro.pergunta.enunciado }}</strong>
          <div>{{ registro.opcao === -1 ? 'Tempo esgotado.' : 'Sua resposta: ' + registro.pergunta.opcoes[registro.opcao] }}</div>
          <div>Correta: {{ registro.pergunta.opcoes[registro.pergunta.correta] }}</div>
        </li></ol>
      </section>
    </section>
    <RankingQuiz :ranking="ranking" />
  </div>
</template>
<style scoped>
p, h2 { margin: 0; }
ol { padding-left: 21px; }
</style>
