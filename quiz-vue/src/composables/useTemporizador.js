import { onUnmounted, ref } from 'vue'
export function useTemporizador(segundos, aoTerminar) {
  const restante = ref(segundos)
  let intervalo = null
  function parar() {
    clearInterval(intervalo)
    intervalo = null
  }
  function iniciar() {
    parar()
    restante.value = segundos
    const fim = performance.now() + segundos * 1000
    intervalo = setInterval(() => {
      restante.value = Math.max(0, Math.ceil((fim - performance.now()) / 1000))
      if (!restante.value) {
        parar()
        aoTerminar()
      }
    }, 100)
  }
  onUnmounted(parar)
  return { restante, iniciar, parar }
}
