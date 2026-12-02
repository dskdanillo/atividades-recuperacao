<script setup>
import { onMounted, ref } from 'vue'
const emit = defineEmits(['fechar'])
const modal = ref(null)
onMounted(() => modal.value.showModal())
</script>
<template>
  <dialog ref="modal" class="panel" aria-labelledby="modal-titulo" @click.self="emit('fechar')" @cancel.prevent="emit('fechar')">
    <div class="conteudo stack">
      <h2 id="modal-titulo"><slot name="titulo">Aviso</slot></h2>
      <div><slot /></div>
      <footer class="row"><slot name="rodape"><button @click="emit('fechar')">Fechar</button></slot></footer>
    </div>
  </dialog>
</template>
<style scoped>
dialog { width: min(90vw, 460px); padding: 0; }
dialog::backdrop { background: #0e192aa6; }
.conteudo { padding: 25px; }
</style>
