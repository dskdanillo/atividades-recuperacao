<script setup>
import { computed } from 'vue'
import { moeda } from '../formatar.js'
const props = defineProps({ itens: Array, cupons: Object })
const emit = defineEmits(['adicionar', 'diminuir', 'observar', 'finalizar'])
const entrega = defineModel('entrega', { type: Boolean })
const cupom = defineModel('cupom', { type: String })
const codigo = computed(() => cupom.value.trim().toUpperCase())
const percentual = computed(() => Object.hasOwn(props.cupons, codigo.value) ? props.cupons[codigo.value] : 0)
const quantidade = computed(() => props.itens.reduce((soma, item) => soma + item.quantidade, 0))
// Valores intermediários em centavos evitam erros de arredondamento.
const subtotal = computed(() => props.itens.reduce((soma, item) => soma + Math.round(item.preco * 100) * item.quantidade, 0))
const desconto = computed(() => Math.round(subtotal.value * percentual.value / 100))
const taxa = computed(() => entrega.value && subtotal.value > 0 && subtotal.value < 8000 ? 700 : 0)
const total = computed(() => subtotal.value - desconto.value + taxa.value)
function finalizar() {
  if (subtotal.value < 2000) return
  emit('finalizar', { quantidade: quantidade.value, total: total.value / 100, entrega: entrega.value, tempo: entrega.value ? 45 : 20 })
}
</script>
<template>
  <aside class="panel stack">
    <h2>Carrinho <span class="badge">{{ quantidade }}</span></h2>
    <p v-if="!itens.length">Seu carrinho está vazio.</p>
    <ul v-else class="clean stack">
      <li v-for="item in itens" :key="item.id">
        <strong>{{ item.nome }}</strong>
        <div class="row between"><span>{{ moeda(item.preco * item.quantidade) }}</span><div class="row">
          <button class="secondary" :aria-label="'Diminuir ' + item.nome" @click="emit('diminuir', item.id)">−</button><span>{{ item.quantidade }}</span>
          <button class="secondary" :aria-label="'Aumentar ' + item.nome" @click="emit('adicionar', item)">+</button>
        </div></div>
        <label>Observação de {{ item.nome }} <input :value="item.observacao" maxlength="100" placeholder="Ex. sem cebola" @input="emit('observar', item.id, $event.target.value)" /></label>
      </li>
    </ul>
    <label class="inline"><input v-model="entrega" type="checkbox" /> Entrega em casa</label>
    <label>Cupom <input v-model="cupom" autocomplete="off" /></label>
    <p v-if="codigo && !percentual" class="error" role="status">Cupom inválido</p>
    <p v-else-if="percentual" role="status">Cupom {{ codigo }} aplicado ({{ percentual }}%).</p>
    <dl>
      <div class="row between"><dt>Subtotal</dt><dd>{{ moeda(subtotal / 100) }}</dd></div>
      <div class="row between"><dt>Desconto</dt><dd>{{ moeda(desconto / 100) }}</dd></div>
      <div class="row between"><dt>Taxa de entrega</dt><dd>{{ moeda(taxa / 100) }}</dd></div>
      <div class="row between total"><dt>Total</dt><dd>{{ moeda(total / 100) }}</dd></div>
    </dl>
    <p v-if="subtotal < 2000" class="muted">Pedido mínimo de {{ moeda(20) }} em produtos.</p>
    <button :disabled="subtotal < 2000" @click="finalizar">Finalizar pedido</button>
  </aside>
</template>
<style scoped>
h2, dl, dd { margin: 0; }
li, .total { padding-top: 9px; border-top: 1px solid var(--border); }
.total { margin-top: 8px; font-weight: 750; }
li label { margin-top: 6px; font-size: .875rem; }
</style>
