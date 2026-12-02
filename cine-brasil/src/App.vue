<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import BarraFerramentas from './components/BarraFerramentas.vue'
import CartaoFilme from './components/CartaoFilme.vue'
import PainelDetalhe from './components/PainelDetalhe.vue'

const filmes = ref([])
const carregando = ref(true)
const erro = ref('')
const erroApi = ref('')
const api = ref(false)
const buscaInicial = new URLSearchParams(location.search).get('busca') ?? ''
const busca = ref(buscaInicial)
const buscaAplicada = ref(buscaInicial)
const genero = ref('')
const ordem = ref('titulo')
const soFavoritos = ref(false)
const selecionado = ref(null)
const pagina = ref(1)
const porPagina = 6
const chave = 'cine-brasil-favoritos'

function carregarFavoritos() {
  try {
    const ids = JSON.parse(localStorage.getItem(chave))
    return Array.isArray(ids) ? ids : []
  } catch {
    return []
  }
}
const favoritos = ref(carregarFavoritos())
watch(favoritos, ids => localStorage.setItem(chave, JSON.stringify(ids)))

async function consultarAPI(catalogo) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', prop: 'extracts', exintro: '1',
    explaintext: '1', exsentences: '2', exlimit: 'max', redirects: '1', origin: '*',
    titles: catalogo.map(filme => filme.titulo).join('|'),
  })
  const resposta = await fetch('https://pt.wikipedia.org/w/api.php?' + params, { signal: AbortSignal.timeout(6000) })
  if (!resposta.ok) throw new Error('A API não respondeu.')
  const dados = await resposta.json()
  if (!dados.query?.pages) throw new Error('A API retornou dados inesperados.')
  const resumos = new Map(dados.query.pages.filter(pagina => pagina.extract).map(pagina => [normalizar(pagina.title), pagina.extract]))
  const nomes = new Map([...(dados.query.normalized ?? []), ...(dados.query.redirects ?? [])].map(item => [normalizar(item.from), normalizar(item.to)]))
  return catalogo.map(filme => {
    const titulo = normalizar(filme.titulo)
    return { ...filme, contexto: resumos.get(nomes.get(titulo) ?? titulo) }
  })
}

async function carregar() {
  carregando.value = true
  erro.value = ''
  erroApi.value = ''
  try {
    await new Promise(resolve => setTimeout(resolve, 800))
    const resposta = await fetch(import.meta.env.BASE_URL + 'filmes.json')
    if (!resposta.ok) throw new Error('Arquivo indisponível.')
    const catalogo = await resposta.json()
    if (!Array.isArray(catalogo)) throw new Error('Formato inesperado.')
    filmes.value = catalogo
    if (api.value) {
      try {
        filmes.value = await consultarAPI(catalogo)
      } catch {
        erroApi.value = 'A consulta à Wikipédia falhou. O catálogo local continua disponível.'
      }
    }
  } catch {
    erro.value = 'Não foi possível carregar os filmes.'
  } finally {
    carregando.value = false
  }
}
onMounted(carregar)

watch(busca, (texto, anterior, limpar) => {
  const timer = setTimeout(() => {
    buscaAplicada.value = texto
    const url = new URL(location.href)
    if (texto.trim()) url.searchParams.set('busca', texto.trim())
    else url.searchParams.delete('busca')
    history.replaceState(history.state, '', url)
  }, 400)
  limpar(() => clearTimeout(timer))
})

const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
const generos = computed(() => [...new Set(filmes.value.flatMap(filme => filme.generos))].sort())
const lista = computed(() => {
  const termo = normalizar(buscaAplicada.value.trim())
  return filmes.value.filter(filme =>
    (normalizar(filme.titulo).includes(termo) || normalizar(filme.diretor).includes(termo))
    && (!genero.value || filme.generos.includes(genero.value))
    && (!soFavoritos.value || favoritos.value.includes(filme.id)))
    .sort((a, b) => {
      if (ordem.value === 'recentes') return b.ano - a.ano
      if (ordem.value === 'antigos') return a.ano - b.ano
      return a.titulo.localeCompare(b.titulo, 'pt-BR')
    })
})
const paginas = computed(() => Math.ceil(lista.value.length / porPagina))
const visiveis = computed(() => lista.value.slice((pagina.value - 1) * porPagina, pagina.value * porPagina))
watch([buscaAplicada, genero, ordem, soFavoritos, favoritos, filmes], () => { pagina.value = 1 })

function favoritar(id) {
  favoritos.value = favoritos.value.includes(id)
    ? favoritos.value.filter(favorito => favorito !== id) : [...favoritos.value, id]
}
</script>
<template>
  <main>
    <header class="hero"><h1>Cine Brasil</h1><p>Explore o cinema brasileiro e guarde seus filmes favoritos.</p></header>
    <section v-if="carregando" class="panel stack" role="status">
      <strong>Carregando filmes...</strong>
      <div class="grid" aria-hidden="true"><div v-for="numero in 6" :key="numero" class="esqueleto"></div></div>
    </section>
    <section v-else-if="erro" class="panel" role="alert"><p class="error">{{ erro }}</p><button @click="carregar">Tentar novamente</button></section>
    <section v-else class="stack">
      <BarraFerramentas :generos="generos" v-model:busca="busca" v-model:genero="genero" v-model:ordem="ordem" v-model:so-favoritos="soFavoritos" />
      <div class="row between">
        <p role="status">{{ lista.length }} de {{ filmes.length }} filmes</p>
        <label class="inline"><input type="checkbox" v-model="api" @change="carregar" /> Consultar contexto na Wikipédia</label>
      </div>
      <p v-if="erroApi" class="error">{{ erroApi }} <button class="secondary" @click="carregar">Tentar novamente</button></p>
      <p v-if="!lista.length" class="panel">Nenhum filme encontrado com esses filtros.</p>
      <div v-else class="grid">
        <CartaoFilme v-for="filme in visiveis" :key="filme.id" :filme="filme" :favorito="favoritos.includes(filme.id)" @favoritar="favoritar" @abrir="selecionado = $event" />
      </div>
      <nav v-if="paginas > 1" class="row" aria-label="Páginas do catálogo">
        <button class="secondary" :disabled="pagina === 1" @click="pagina--">Anterior</button>
        <span>Página {{ pagina }} de {{ paginas }}</span>
        <button class="secondary" :disabled="pagina === paginas" @click="pagina++">Próxima</button>
      </nav>
    </section>
    <PainelDetalhe v-if="selecionado" :filme="selecionado" @fechar="selecionado = null" />
  </main>
</template>
<style scoped>
.esqueleto { height: 145px; border-radius: 12px; background: #dfe4ed; animation: pulsar .85s infinite alternate; }
@keyframes pulsar { to { opacity: .42; } }
@media (prefers-reduced-motion: reduce) { .esqueleto { animation: none; } }
</style>
