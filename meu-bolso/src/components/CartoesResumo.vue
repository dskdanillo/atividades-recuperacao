<script setup>
import { moeda } from '../formatar.js'
import { useFinancasStore } from '../stores/financas.js'
const financas = useFinancasStore()
</script>
<template>
  <section class="grid" aria-label="Resumo do mês">
    <article class="card"><h2>Entradas</h2><strong>{{ moeda(financas.totalEntradas) }}</strong></article>
    <article class="card"><h2>Saídas</h2><strong>{{ moeda(financas.totalSaidas) }}</strong></article>
    <article class="card"><h2>Saldo</h2><strong :class="{ error: financas.saldo < 0 }">{{ moeda(financas.saldo) }}</strong></article>
  </section>
</template>
<style scoped>
strong { font-size: 1.5rem; }
.grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr)); }
</style>
