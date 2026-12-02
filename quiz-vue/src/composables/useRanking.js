import { ref, watch } from 'vue'
const chave = 'quiz-vue-ranking'
export function useRanking() {
  function ler() {
    try {
      const salvos = JSON.parse(localStorage.getItem(chave))
      return Array.isArray(salvos) ? salvos.slice(0, 5) : []
    } catch {
      return []
    }
  }
  const ranking = ref(ler())
  watch(ranking, itens => localStorage.setItem(chave, JSON.stringify(itens)))
  function registrar(jogador) {
    ranking.value = [...ranking.value, { ...jogador, id: crypto.randomUUID() }]
      .sort((a, b) => b.pontos - a.pontos || b.acertos - a.acertos).slice(0, 5)
  }
  return { ranking, registrar }
}
