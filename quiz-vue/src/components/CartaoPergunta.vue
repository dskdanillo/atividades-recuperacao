<script setup>
const props = defineProps({ pergunta: Object, numero: Number, total: Number, respondida: Boolean, escolhida: Number })
const emit = defineEmits(['responder'])
function classeDaOpcao(indice) {
  if (props.escolhida == null) return ''
  if (indice === props.pergunta.correta) return 'certa'
  if (indice === props.escolhida) return 'errada'
  return 'apagada'
}
</script>
<template>
  <article class="panel stack">
    <slot name="cabecalho" />
    <div><p class="muted">Pergunta {{ numero }} de {{ total }}</p><h2>{{ pergunta.enunciado }}</h2></div>
    <button v-for="(opcao, i) in pergunta.opcoes" :key="opcao" class="secondary opcao" :class="classeDaOpcao(i)" :disabled="respondida" @click="emit('responder', i)">
      <span>{{ i + 1 }}.</span> {{ opcao }}
      <span v-if="escolhida != null && i === pergunta.correta"> — correta</span>
      <span v-else-if="i === escolhida"> — sua resposta</span>
    </button>
  </article>
</template>
<style scoped>
.opcao { text-align: left; }
.opcao:disabled { opacity: 1; }
.certa { background: #d3f2dc; color: #125031; border-color: #34855b; }
.errada { background: #ffdfe1; color: #891b30; border-color: #bd4f61; }
.apagada { background: #f1f3f7; color: #526071; }
</style>
