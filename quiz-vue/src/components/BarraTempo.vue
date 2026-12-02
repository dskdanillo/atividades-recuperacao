<script setup>
defineProps({ restante: Number, total: Number })
</script>
<template>
  <div :class="{ urgente: restante <= 5 }">
    <p><strong>{{ restante }} s restantes</strong></p>
    <div class="trilho" role="progressbar" aria-label="Segundos restantes" :aria-valuemax="total" :aria-valuenow="restante"><div :style="{ width: (restante / total * 100) + '%' }"></div></div>
  </div>
</template>
<style scoped>
.trilho { height: 10px; background: var(--soft); border-radius: 8px; overflow: hidden; }
.trilho div { height: 100%; background: var(--accent); transition: width .2s; }
.urgente { color: #a62033; }
.urgente .trilho { background: #f6d9df; }
.urgente .trilho div { background: #b4233e; }
</style>
