<script setup>
import { watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useFinancasStore } from './stores/financas.js'
import { usePreferenciasStore } from './stores/preferencias.js'
import FormTransacao from './components/FormTransacao.vue'
import CartoesResumo from './components/CartoesResumo.vue'
import ListaTransacoes from './components/ListaTransacoes.vue'
import GraficoCategorias from './components/GraficoCategorias.vue'
const financas = useFinancasStore()
const { mesSelecionado } = storeToRefs(financas)
const preferencias = usePreferenciasStore()
watchEffect(() => { document.documentElement.dataset.tema = preferencias.tema })
</script>
<template>
  <main>
    <header class="hero"><h1>Meu Bolso</h1><p>{{ preferencias.nome.trim() ? 'Olá, ' + preferencias.nome.trim() + '! ' : '' }}Acompanhe suas entradas e saídas mês a mês.</p></header>
    <div class="split">
      <div class="stack">
        <label class="panel">Mês de referência <input v-model="mesSelecionado" type="month" /></label>
        <CartoesResumo /><ListaTransacoes /><GraficoCategorias />
      </div>
      <aside class="stack">
        <FormTransacao />
        <details class="panel"><summary>Preferências</summary><div class="stack">
          <label>Seu nome <input v-model="preferencias.nome" maxlength="60" /></label>
          <label>Tema <select v-model="preferencias.tema"><option value="claro">Claro</option><option value="escuro">Escuro</option></select></label>
        </div></details>
      </aside>
    </div>
  </main>
</template>
<style scoped>
summary { cursor: pointer; font-weight: 650; }
details .stack { margin-top: 12px; }
</style>
