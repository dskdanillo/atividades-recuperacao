<script setup>
import { computed, nextTick, ref } from 'vue'
const props = defineProps({ tarefa: { type: Object, required: true } })
const emit = defineEmits(['alternar', 'remover', 'editar'])
const editando = ref(false)
const rascunho = ref('')
const campo = ref(null)
const erro = ref('')
const atrasada = computed(() => {
  const hoje = new Date()
  const mes = String(hoje.getMonth() + 1).padStart(2, '0')
  const dia = String(hoje.getDate()).padStart(2, '0')
  return !props.tarefa.concluida && props.tarefa.data < `${hoje.getFullYear()}-${mes}-${dia}`
})
async function abrirEdicao() {
  rascunho.value = props.tarefa.titulo
  erro.value = ''
  editando.value = true
  await nextTick()
  campo.value.focus()
}
function salvar() {
  if ((rascunho.value.match(/\p{L}/gu) ?? []).length < 3) {
    erro.value = 'Digite pelo menos 3 letras.'
    return
  }
  emit('editar', props.tarefa.id, rascunho.value.trim())
  editando.value = false
}
</script>
<template>
  <li class="card tarefa" :class="{ concluida: tarefa.concluida, atrasada, alta: tarefa.prioridade === 'alta' }">
    <div class="row between">
      <div class="row"><input type="checkbox" :checked="tarefa.concluida" :aria-label="'Concluir ' + tarefa.titulo" @change="emit('alternar', tarefa.id)" /><strong class="titulo" @dblclick="abrirEdicao">{{ tarefa.titulo }}</strong></div>
      <div class="row"><button class="secondary" @click="abrirEdicao">Editar título</button><button class="secondary" :aria-label="'Remover ' + tarefa.titulo" @click="emit('remover', tarefa.id)">✕</button></div>
    </div>
    <form v-if="editando" class="stack" @submit.prevent="salvar" @keydown.esc.prevent="editando = false">
      <label>Novo título <input ref="campo" v-model="rascunho" maxlength="120" /></label>
      <p v-if="erro" class="error" role="alert">{{ erro }}</p>
      <div class="row"><button>Salvar título</button><button type="button" class="secondary" @click="editando = false">Cancelar</button></div>
    </form>
    <div class="row"><span>{{ tarefa.disciplina }}</span><time :datetime="tarefa.data">{{ tarefa.data.split('-').reverse().join('/') }}</time><span class="badge">Prioridade {{ tarefa.prioridade }}</span><span v-if="atrasada" class="error">Atrasada</span></div>
  </li>
</template>
<style scoped>
.tarefa { display: grid; gap: 8px; }
.alta { border-left: 5px solid #c46a19; }
.atrasada { background: #fff4f3; }
.concluida .titulo { text-decoration: line-through; }
</style>
