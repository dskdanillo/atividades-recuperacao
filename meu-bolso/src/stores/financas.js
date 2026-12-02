import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { hoje } from '../formatar.js'

const chave = 'meu-bolso-transacoes'
const categorias = {
  entrada: ['Salário', 'Estágio', 'Freela', 'Outros'],
  saida: ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Estudos', 'Outros'],
}
function ler(chave, inicial) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? inicial
  } catch {
    return inicial
  }
}

export const useFinancasStore = defineStore('financas', () => {
  const transacoes = ref(ler(chave, []))
  const metas = ref(ler('meu-bolso-metas', {}))
  const mesSelecionado = ref(hoje().slice(0, 7))
  const idEmEdicao = ref(null)
  const doMes = computed(() => transacoes.value
    .filter(t => t.data.startsWith(mesSelecionado.value))
    .sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id))
  const entradas = computed(() => doMes.value.filter(t => t.tipo === 'entrada'))
  const saidas = computed(() => doMes.value.filter(t => t.tipo === 'saida'))
  const somar = lista => lista.reduce((total, t) => total + Math.round(t.valor * 100), 0)
  const totalEntradas = computed(() => somar(entradas.value) / 100)
  const totalSaidas = computed(() => somar(saidas.value) / 100)
  const saldo = computed(() => (somar(entradas.value) - somar(saidas.value)) / 100)
  const gastosPorCategoria = computed(() => {
    const grupos = new Map()
    for (const t of saidas.value) grupos.set(t.categoria, (grupos.get(t.categoria) ?? 0) + Math.round(t.valor * 100))
    return [...grupos].map(([categoria, centavos]) => ({ categoria, total: centavos / 100 })).sort((a, b) => b.total - a.total)
  })
  const metasDoMes = computed(() => metas.value[mesSelecionado.value] ?? {})
  const transacaoEmEdicao = computed(() => transacoes.value.find(t => t.id === idEmEdicao.value))

  function validar({ descricao, valor, tipo, categoria, data }) {
    if (!descricao.trim()) return 'Informe a descrição.'
    if (!Number.isFinite(valor) || Math.round(valor * 100) < 1 || !Number.isSafeInteger(Math.round(valor * 100))) return 'Informe um valor maior que zero, em reais e centavos.'
    if (!data || !categorias[tipo]?.includes(categoria)) return 'Confira a data e a categoria.'
    return ''
  }

  function adicionar(t) {
    const erro = validar(t)
    if (erro) return erro
    const ultimo = transacoes.value.reduce((maximo, item) => Math.max(maximo, item.id), 0)
    transacoes.value.push({ ...t, descricao: t.descricao.trim(), valor: Math.round(t.valor * 100) / 100, id: Math.max(Date.now(), ultimo + 1) })
    return ''
  }
  function atualizar(t) {
    const erro = validar(t)
    if (erro) return erro
    const original = transacaoEmEdicao.value
    if (!original) return 'Essa transação já foi removida.'
    Object.assign(original, t, { descricao: t.descricao.trim(), valor: Math.round(t.valor * 100) / 100 })
    cancelarEdicao()
    return ''
  }
  function editar(id) {
    idEmEdicao.value = id
  }
  function cancelarEdicao() {
    idEmEdicao.value = null
  }
  function remover(id) {
    transacoes.value = transacoes.value.filter(t => t.id !== id)
    if (idEmEdicao.value === id) cancelarEdicao()
  }
  function definirMeta(categoria, valor) {
    if (!categorias.saida.includes(categoria) || !Number.isFinite(valor) || valor < 0 || !mesSelecionado.value) return
    const limites = { ...metasDoMes.value }
    if (valor > 0) limites[categoria] = Math.round(valor * 100) / 100
    else delete limites[categoria]
    metas.value = { ...metas.value, [mesSelecionado.value]: limites }
  }
  function gerarCSV() {
    const campo = valor => '"' + String(valor).replaceAll('"', '""') + '"'
    const texto = valor => campo(/^\s*[=+@-]|^[\t\r\n]/.test(valor) ? "'" + valor : valor)
    return ['data;tipo;descricao;categoria;valor', ...doMes.value.map(t =>
      [t.data, t.tipo === 'saida' ? 'Saída' : 'Entrada', texto(t.descricao), campo(t.categoria), t.valor.toFixed(2).replace('.', ',')].join(';'),
    )].join('\r\n')
  }
  watch(transacoes, lista => localStorage.setItem(chave, JSON.stringify(lista)), { deep: true })
  watch(metas, valores => localStorage.setItem('meu-bolso-metas', JSON.stringify(valores)))
  return { transacoes, categorias, mesSelecionado, metas, doMes, totalEntradas, totalSaidas, saldo, gastosPorCategoria,
    metasDoMes, idEmEdicao, transacaoEmEdicao, adicionar, atualizar, remover, editar, cancelarEdicao, definirMeta, gerarCSV }
})
