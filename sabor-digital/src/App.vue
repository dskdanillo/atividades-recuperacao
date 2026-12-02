<script setup>
import { computed, ref, watch } from 'vue'
import { categorias, produtos, cupons } from './dados/cardapio.js'
import { moeda } from './formatar.js'
import CartaoProduto from './components/CartaoProduto.vue'
import CarrinhoPedido from './components/CarrinhoPedido.vue'
import JanelaModal from './components/JanelaModal.vue'

const chave = 'sabor-digital-carrinho'
const categoria = ref('Todas')
const busca = ref('')
const entrega = ref(true)
const cupom = ref('')
const resumo = ref(null)
function carregar() {
  try {
    const itens = JSON.parse(localStorage.getItem(chave))
    return Array.isArray(itens) ? itens : []
  } catch {
    return []
  }
}
const carrinho = ref(carregar())
watch(carrinho, itens => localStorage.setItem(chave, JSON.stringify(itens)), { deep: true })
const filtrados = computed(() => produtos.filter(produto =>
  (categoria.value === 'Todas' || categoria.value === produto.categoria)
  && produto.nome.toLowerCase().includes(busca.value.trim().toLowerCase())))
function adicionar(produto) {
  const item = carrinho.value.find(item => item.id === produto.id)
  if (item) item.quantidade++
  else carrinho.value.push({ ...produto, quantidade: 1, observacao: '' })
}
function diminuir(id) {
  const item = carrinho.value.find(item => item.id === id)
  if (!item) return
  if (--item.quantidade === 0) carrinho.value = carrinho.value.filter(item => item.id !== id)
}
function observar(id, texto) {
  const item = carrinho.value.find(item => item.id === id)
  if (item) item.observacao = texto
}
function novoPedido() {
  carrinho.value = []
  entrega.value = true
  cupom.value = ''
  resumo.value = null
}
</script>
<template>
  <main>
    <header class="hero"><h1>Lanchonete Sabor Digital</h1><p>Escolha seus favoritos e monte seu pedido.</p></header>
    <div class="split">
      <section class="stack" aria-label="Cardápio">
        <div class="row"><button v-for="nome in categorias" :key="nome" :class="{ secondary: nome !== categoria }" :aria-pressed="nome === categoria" @click="categoria = nome">{{ nome }}</button></div>
        <label>Buscar no cardápio <input v-model="busca" type="search" /></label>
        <div v-if="filtrados.length" class="grid">
          <CartaoProduto v-for="produto in filtrados" :key="produto.id" :produto="produto" :quantidade="carrinho.find(item => item.id === produto.id)?.quantidade ?? 0" @adicionar="adicionar">
            <template v-if="produto.destaque" #selo><span class="badge">Mais pedido</span></template>
          </CartaoProduto>
        </div>
        <p v-else>Nenhum produto encontrado.</p>
      </section>
      <CarrinhoPedido :itens="carrinho" :cupons="cupons" v-model:entrega="entrega" v-model:cupom="cupom" @adicionar="adicionar" @diminuir="diminuir" @observar="observar" @finalizar="resumo = $event" />
    </div>
    <JanelaModal v-if="resumo" @fechar="resumo = null">
      <template #titulo>Pedido confirmado</template>
      <p>{{ resumo.quantidade }} unidade(s) no pedido</p><p>Total <strong>{{ moeda(resumo.total) }}</strong></p>
      <p>Tempo estimado de {{ resumo.tempo }} min para {{ resumo.entrega ? 'entrega' : 'retirada' }}.</p>
      <template #rodape><button @click="novoPedido">Fazer novo pedido</button><button class="secondary" @click="resumo = null">Fechar</button></template>
    </JanelaModal>
  </main>
</template>
