<script setup>
import { computed, ref, watch } from 'vue'
import { moeda } from '../formatar.js'
import { useFinancasStore } from '../stores/financas.js'
const financas = useFinancasStore()
const categoria = ref(financas.categorias.saida[0])
const limite = ref(0)
const maior = computed(() => financas.gastosPorCategoria[0]?.total ?? 0)
watch([categoria, () => financas.metasDoMes], () => { limite.value = financas.metasDoMes[categoria.value] ?? 0 }, { immediate: true })
</script>
<template>
  <section class="panel stack">
    <h2>Gastos por categoria</h2>
    <ul v-if="maior" class="clean stack">
      <li v-for="gasto in financas.gastosPorCategoria" :key="gasto.categoria">
        <div class="row between"><strong>{{ gasto.categoria }}</strong><span>{{ moeda(gasto.total) }}</span></div>
        <div class="trilho" aria-hidden="true"><div :style="{ width: (gasto.total / maior * 100) + '%' }"></div></div>
        <p v-if="financas.metasDoMes[gasto.categoria] && gasto.total > financas.metasDoMes[gasto.categoria]" class="error">Meta de {{ moeda(financas.metasDoMes[gasto.categoria]) }} ultrapassada.</p>
      </li>
    </ul>
    <p v-else>Nenhum gasto neste mês.</p>
    <details><summary>Meta mensal por categoria</summary>
      <form class="stack" @submit.prevent="financas.definirMeta(categoria, limite)">
        <label>Categoria da meta <select v-model="categoria"><option v-for="nome in financas.categorias.saida" :key="nome">{{ nome }}</option></select></label>
        <label>Limite em reais (0 remove a meta) <input v-model.number="limite" type="number" min="0" step=".01" required /></label>
        <div><button>Salvar meta</button></div>
      </form>
    </details>
  </section>
</template>
<style scoped>
h2 { margin: 0; }
.trilho { height: 11px; margin-top: 5px; border-radius: 9px; overflow: hidden; background: var(--soft); }
.trilho div { height: 100%; background: var(--accent); }
summary { cursor: pointer; font-weight: 650; }
form { margin-top: 10px; }
</style>
