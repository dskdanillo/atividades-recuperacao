<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { perguntas } from './dados/perguntas.js'
import { useQuiz } from './composables/useQuiz.js'
import { useTemporizador } from './composables/useTemporizador.js'
import { useRanking } from './composables/useRanking.js'
import TelaInicio from './components/TelaInicio.vue'
import CartaoPergunta from './components/CartaoPergunta.vue'
import BarraTempo from './components/BarraTempo.vue'
import TelaResultado from './components/TelaResultado.vue'

const fase = ref('inicio')
const tempo = 20
const { indice, pontos, historico, total, perguntaAtual, respondida, ultima, responder, proxima, reiniciar } = useQuiz(perguntas)
const { ranking, registrar } = useRanking()
const { restante, iniciar, parar } = useTemporizador(tempo, () => escolher(-1))
const jogador = ref({ nome: '', nivel: 'todos', sortear: false })
const visivel = ref(false)
const escolhida = computed(() => historico.value[indice.value]?.opcao)
const acertos = computed(() => historico.value.filter(registro => registro.acertou).length)

function comecar(opcoes) {
  jogador.value = opcoes
  reiniciar(opcoes)
  fase.value = 'jogo'
  iniciarPergunta()
}
function iniciarPergunta() {
  visivel.value = true
  iniciar()
}
function escolher(opcao) {
  if (!visivel.value || respondida.value) return
  responder(opcao, restante.value)
  parar()
}
function avancar() {
  if (!respondida.value) return
  if (ultima.value) {
    registrar({ nome: jogador.value.nome, nivel: jogador.value.nivel, pontos: pontos.value, acertos: acertos.value, total: total.value })
    visivel.value = false
    fase.value = 'fim'
    return
  }
  visivel.value = false
  proxima()
}
function teclado(evento) {
  if (fase.value === 'jogo' && !evento.repeat && /^[1-4]$/.test(evento.key)) escolher(Number(evento.key) - 1)
}
onMounted(() => window.addEventListener('keydown', teclado))
onUnmounted(() => window.removeEventListener('keydown', teclado))
</script>
<template>
  <main>
    <header class="hero"><h1>Quiz Vue 3</h1><p>Responda às perguntas e reveja os conceitos das cinco atividades.</p></header>
    <TelaInicio v-if="fase === 'inicio'" :ranking="ranking" @comecar="comecar" />
    <section v-else-if="fase === 'jogo'" class="stack jogo">
      <Transition name="desliza" mode="out-in" @after-enter="iniciarPergunta">
        <CartaoPergunta :key="indice" :pergunta="perguntaAtual" :numero="indice + 1" :total="total" :respondida="respondida || !visivel" :escolhida="escolhida" @responder="escolher">
          <template #cabecalho><BarraTempo :restante="restante" :total="tempo" /></template>
        </CartaoPergunta>
      </Transition>
      <div v-if="respondida" class="row between">
        <p role="status" :class="{ error: escolhida === -1 }">{{ escolhida === -1 ? 'O tempo acabou!' : historico[indice].acertou ? 'Resposta certa!' : 'Resposta incorreta.' }}</p>
        <button @click="avancar">{{ ultima ? 'Ver resultado' : 'Próxima pergunta' }}</button>
      </div>
    </section>
    <TelaResultado v-else :nome="jogador.nome" :acertos="acertos" :total="total" :pontos="pontos" :historico="historico" :ranking="ranking" @repetir="comecar(jogador)" @voltar="fase = 'inicio'" />
  </main>
</template>
<style scoped>
.jogo { max-width: 730px; margin: auto; }
.desliza-enter-active, .desliza-leave-active { transition: opacity .23s, transform .23s; }
.desliza-enter-from { opacity: 0; transform: translateX(35px); }
.desliza-leave-to { opacity: 0; transform: translateX(-35px); }
@media (prefers-reduced-motion: reduce) { .desliza-enter-active, .desliza-leave-active { transition: none; } }
</style>
