<script setup>
import { computed, ref, watch } from 'vue'
import { hoje } from '../formatar.js'
import { useFinancasStore } from '../stores/financas.js'
const financas = useFinancasStore()
const tipo = ref('entrada')
const descricao = ref('')
const valor = ref('')
const categoria = ref(financas.categorias.entrada[0])
const data = ref(hoje())
const erro = ref('')
const categorias = computed(() => financas.categorias[tipo.value])
watch(tipo, () => { categoria.value = categorias.value[0] }, { flush: 'sync' })

function carregar(t) {
  tipo.value = t?.tipo ?? 'entrada'
  descricao.value = t?.descricao ?? ''
  valor.value = t?.valor ?? ''
  categoria.value = t?.categoria ?? categorias.value[0]
  data.value = t?.data ?? hoje()
  erro.value = ''
}
watch(() => financas.transacaoEmEdicao, carregar)
function enviar() {
  const t = { tipo: tipo.value, descricao: descricao.value, valor: valor.value, categoria: categoria.value, data: data.value }
  const resultado = financas.transacaoEmEdicao ? financas.atualizar(t) : financas.adicionar(t)
  if (resultado) erro.value = resultado
  else carregar()
}
</script>
<template>
  <form class="panel stack" novalidate @submit.prevent="enviar">
    <h2>{{ financas.transacaoEmEdicao ? 'Editar transação' : 'Nova transação' }}</h2>
    <label>Tipo <select v-model="tipo"><option value="entrada">Entrada</option><option value="saida">Saída</option></select></label>
    <label>Descrição <input v-model="descricao" maxlength="100" /></label>
    <label>Valor em reais <input v-model.number="valor" type="number" min="0.01" step="0.01" /></label>
    <label>Categoria <select v-model="categoria"><option v-for="nome in categorias" :key="nome">{{ nome }}</option></select></label>
    <label>Data <input v-model="data" type="date" /></label>
    <p v-if="erro" class="error" role="alert">{{ erro }}</p>
    <div class="row"><button>{{ financas.transacaoEmEdicao ? 'Salvar alterações' : 'Adicionar transação' }}</button>
    <button v-if="financas.transacaoEmEdicao" type="button" class="secondary" @click="financas.cancelarEdicao">Cancelar</button></div>
  </form>
</template>
<style scoped>
h2 { margin: 0; }
</style>
