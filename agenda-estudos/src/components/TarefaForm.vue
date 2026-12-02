<script setup>
import { ref } from 'vue'
const props = defineProps({ disciplinas: { type: Array, required: true } })
const emit = defineEmits(['adicionar'])
const titulo = ref('')
const disciplina = ref(props.disciplinas[0])
const data = ref('')
const prioridade = ref('média')
const erro = ref('')

function enviar() {
  if ((titulo.value.match(/\p{L}/gu) ?? []).length < 3) {
    erro.value = 'Digite um título com pelo menos 3 letras.'
    return
  }
  if (!data.value) {
    erro.value = 'Informe a data de entrega.'
    return
  }
  emit('adicionar', { titulo: titulo.value.trim(), disciplina: disciplina.value, data: data.value, prioridade: prioridade.value })
  titulo.value = ''
  disciplina.value = props.disciplinas[0]
  data.value = ''
  prioridade.value = 'média'
  erro.value = ''
}
</script>
<template>
  <form class="panel stack" novalidate @submit.prevent="enviar">
    <h2>Nova tarefa</h2>
    <label>Título <input v-model="titulo" maxlength="120" placeholder="Ex. Revisar Vue" /></label>
    <label>Disciplina <select v-model="disciplina"><option v-for="nome in disciplinas" :key="nome">{{ nome }}</option></select></label>
    <label>Data de entrega <input v-model="data" type="date" /></label>
    <fieldset><legend>Prioridade</legend><div class="row">
      <label v-for="opcao in ['baixa', 'média', 'alta']" :key="opcao" class="inline"><input v-model="prioridade" type="radio" name="prioridade" :value="opcao" /> {{ opcao }}</label>
    </div></fieldset>
    <p v-if="erro" class="error" role="alert">{{ erro }}</p>
    <button type="submit">Adicionar tarefa</button>
  </form>
</template>
<style scoped>
h2 { margin: 0; }
</style>
