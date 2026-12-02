<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
defineProps({ filme: Object })
const emit = defineEmits(['fechar'])
const painel = ref(null)
function fecharComEsc(evento) {
  if (evento.key === 'Escape') {
    evento.preventDefault()
    emit('fechar')
  }
}
onMounted(() => {
  painel.value.showModal()
  window.addEventListener('keydown', fecharComEsc)
})
onUnmounted(() => window.removeEventListener('keydown', fecharComEsc))
</script>
<template>
  <dialog ref="painel" aria-labelledby="titulo-filme" @click.self="emit('fechar')" @cancel.prevent="emit('fechar')">
    <div class="conteudo">
      <div class="row between"><span class="badge">{{ filme.ano }}</span><button class="secondary" aria-label="Fechar detalhes" @click="emit('fechar')">✕</button></div>
      <h2 id="titulo-filme">{{ filme.titulo }}</h2>
      <p>Direção de {{ filme.diretor }}</p><p>{{ filme.generos.join(' · ') }}</p>
      <h3>Sinopse</h3><p>{{ filme.sinopse }}</p>
      <template v-if="filme.contexto"><h3>Contexto</h3><p>{{ filme.contexto }}</p><a :href="'https://pt.wikipedia.org/wiki/' + encodeURIComponent(filme.titulo.replaceAll(' ', '_'))" target="_blank" rel="noopener">Ver na Wikipédia</a></template>
    </div>
  </dialog>
</template>
<style scoped>
dialog { position: fixed; inset: 0 0 0 auto; margin: 0; width: min(100%, 440px); height: 100%; max-height: none; max-width: none; padding: 0; border: 0; }
dialog::backdrop { background: #0e192aa6; }
.conteudo { min-height: 100%; padding: 26px; }
h2, h3 { margin-top: 20px; }
</style>
