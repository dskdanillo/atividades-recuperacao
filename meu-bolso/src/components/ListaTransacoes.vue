<script setup>
import { moeda } from '../formatar.js'
import { useFinancasStore } from '../stores/financas.js'
const financas = useFinancasStore()
function exportar() {
  const blob = new Blob(['\uFEFF', financas.gerarCSV()], { type: 'text/csv;charset=utf-8' })
  const origem = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = origem
  link.download = 'meu-bolso-' + financas.mesSelecionado + '.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(origem), 1000)
}
</script>
<template>
  <section class="panel stack">
    <div class="row between"><h2>Transações do mês</h2><button v-if="financas.doMes.length" class="secondary" @click="exportar">Exportar CSV</button></div>
    <ul v-if="financas.doMes.length" class="clean stack">
      <li v-for="t in financas.doMes" :key="t.id" class="row between">
        <div><strong>{{ t.descricao }}</strong><div class="muted">{{ t.categoria }} · {{ t.data.split('-').reverse().join('/') }}</div></div>
        <strong :class="{ error: t.tipo === 'saida' }">{{ moeda(t.tipo === 'saida' ? -t.valor : t.valor) }}</strong>
        <div class="row"><button class="secondary" :aria-label="'Editar ' + t.descricao" @click="financas.editar(t.id)">Editar</button>
          <button class="secondary" :aria-label="'Remover ' + t.descricao" @click="financas.remover(t.id)">Remover</button></div>
      </li>
    </ul>
    <p v-else>Nenhuma transação neste mês.</p>
  </section>
</template>
<style scoped>
h2 { margin: 0; }
li { border-bottom: 1px solid var(--border); padding-bottom: 8px; }
</style>
