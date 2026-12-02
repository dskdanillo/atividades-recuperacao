<script setup>
import { moeda } from '../formatar.js'
defineProps({ produto: Object, quantidade: Number })
const emit = defineEmits(['adicionar'])
</script>
<template>
  <article class="card stack">
    <div v-if="$slots.selo"><slot name="selo" /></div>
    <div><h3>{{ produto.nome }}</h3><p class="muted">{{ produto.categoria }}</p></div>
    <strong>{{ moeda(produto.preco) }}</strong>
    <button @click="emit('adicionar', produto)">Adicionar <span v-show="quantidade">({{ quantidade }})</span></button>
  </article>
</template>
<style scoped>
article { grid-template-rows: auto 1fr auto; }
</style>
