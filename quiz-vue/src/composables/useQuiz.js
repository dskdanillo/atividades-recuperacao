import { computed, ref } from 'vue'

function embaralhar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export function useQuiz(listaDePerguntas) {
  const rodada = ref(listaDePerguntas)
  const indice = ref(0)
  const pontos = ref(0)
  const historico = ref([])
  const total = computed(() => rodada.value.length)
  const perguntaAtual = computed(() => rodada.value[indice.value])
  const respondida = computed(() => historico.value.length > indice.value)
  const ultima = computed(() => indice.value === total.value - 1)

  function responder(opcao, segundosRestantes = 0) {
    if (respondida.value || !perguntaAtual.value || (opcao !== -1 && !perguntaAtual.value.opcoes[opcao])) return
    const pergunta = perguntaAtual.value
    const acertou = opcao === pergunta.correta
    if (acertou) pontos.value += 100 + Math.max(0, segundosRestantes) * 5
    historico.value.push({ pergunta, opcao, acertou })
  }

  function proxima() {
    if (respondida.value && !ultima.value) indice.value++
  }

  function reiniciar({ nivel = 'todos', sortear = false } = {}) {
    const selecionadas = listaDePerguntas.filter(pergunta => nivel === 'todos' || pergunta.nivel === nivel)
    rodada.value = sortear ? embaralhar(selecionadas).map(pergunta => {
      const indices = embaralhar(pergunta.opcoes.map((_, i) => i))
      return { ...pergunta, opcoes: indices.map(i => pergunta.opcoes[i]), correta: indices.indexOf(pergunta.correta) }
    }) : selecionadas
    indice.value = 0
    pontos.value = 0
    historico.value = []
  }
  return { indice, pontos, historico, total, perguntaAtual, respondida, ultima, responder, proxima, reiniciar }
}
