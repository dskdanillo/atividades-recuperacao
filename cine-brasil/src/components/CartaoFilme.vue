<script setup>
defineProps({ filme: Object, favorito: Boolean })
const emit = defineEmits(['abrir', 'favoritar'])
</script>
<template>
  <article class="card" @click="emit('abrir', filme)">
    <div class="row between"><span class="badge">{{ filme.ano }}</span><button class="secondary estrela" :aria-label="'Favoritar ' + filme.titulo" :aria-pressed="favorito" @click.stop="emit('favoritar', filme.id)">{{ favorito ? '★' : '☆' }}</button></div>
    <h2><button class="titulo" @click.stop="emit('abrir', filme)">{{ filme.titulo }}</button></h2>
    <p class="muted">{{ filme.diretor }}</p>
    <p>{{ filme.generos.join(' · ') }}</p>
  </article>
</template>
<style scoped>
article { cursor: pointer; }
.titulo { text-align: left; min-height: auto; padding: 0; background: none; font-weight: 750; color: var(--accent); }
.estrela { min-height: 34px; padding: 0 10px; font-size: 1.25rem; }
</style>
