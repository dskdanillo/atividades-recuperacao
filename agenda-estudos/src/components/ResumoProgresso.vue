<script setup>
import { computed } from 'vue'
const props = defineProps({ total: Number, concluidas: Number })
const percentual = computed(() => props.total ? Math.round(props.concluidas / props.total * 100) : 0)
</script>
<template>
  <section class="panel"><h2>Progresso</h2>
    <p>{{ concluidas }} de {{ total }} tarefas concluídas ({{ percentual }}%)</p>
    <div class="trilho" role="progressbar" aria-label="Tarefas concluídas" :aria-valuenow="percentual"><div :style="{ width: percentual + '%' }"></div></div>
  </section>
</template>
<style scoped>
.trilho { height: 12px; background: var(--soft); border-radius: 10px; overflow: hidden; }
.trilho div { height: 100%; background: var(--accent); transition: width .2s; }
</style>
