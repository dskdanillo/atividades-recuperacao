<script setup>
import { computed, ref, watch } from 'vue'
import TarefaForm from './components/TarefaForm.vue'
import TarefaItem from './components/TarefaItem.vue'
import ResumoProgresso from './components/ResumoProgresso.vue'
import FiltroTarefas from './components/FiltroTarefas.vue'

const disciplinas = ['Lógica', 'Banco de Dados', 'Frontend', 'Inglês']
const filtro = ref('Todas')
const busca = ref('')
const ordem = ref('data')
const pesos = { alta: 0, média: 1, baixa: 2 }

function carregar() {
  try {
    const salvas = JSON.parse(localStorage.getItem('agenda-estudos'))
    return Array.isArray(salvas) ? salvas : []
  } catch {
    return []
  }
}

const tarefas = ref(carregar())
watch(tarefas, novas => localStorage.setItem('agenda-estudos', JSON.stringify(novas)), { deep: true })

const concluidas = computed(() => tarefas.value.filter(tarefa => tarefa.concluida).length)
const pendentesPorDisciplina = computed(() => disciplinas.map(nome => ({
  nome, total: tarefas.value.filter(tarefa => tarefa.disciplina === nome && !tarefa.concluida).length,
})))
const lista = computed(() => tarefas.value
  .filter(tarefa => filtro.value === 'Todas' || tarefa.concluida === (filtro.value === 'Concluídas'))
  .filter(tarefa => tarefa.titulo.toLowerCase().includes(busca.value.trim().toLowerCase()))
  .sort((a, b) => (ordem.value === 'prioridade' ? pesos[a.prioridade] - pesos[b.prioridade] : 0)
    || a.data.localeCompare(b.data)))

function adicionar(nova) {
  const ultimo = tarefas.value.reduce((maior, tarefa) => Math.max(maior, tarefa.id), 0)
  tarefas.value.push({ ...nova, id: Math.max(Date.now(), ultimo + 1), concluida: false })
}
function alternar(id) {
  const tarefa = tarefas.value.find(item => item.id === id)
  if (tarefa) tarefa.concluida = !tarefa.concluida
}
function remover(id) {
  tarefas.value = tarefas.value.filter(tarefa => tarefa.id !== id)
}
function editar(id, titulo) {
  const tarefa = tarefas.value.find(item => item.id === id)
  if (tarefa) tarefa.titulo = titulo
}
function removerConcluidas() {
  tarefas.value = tarefas.value.filter(tarefa => !tarefa.concluida)
}
</script>

<template>
  <main>
    <header class="hero"><h1>Agenda de Estudos</h1><p>Organize prazos e acompanhe suas tarefas por disciplina.</p></header>
    <div class="split">
      <section class="stack" aria-label="Tarefas de estudo">
        <ResumoProgresso :total="tarefas.length" :concluidas="concluidas" />
        <section class="panel stack">
          <h2>Minhas tarefas</h2>
          <FiltroTarefas v-model:filtro="filtro" v-model:busca="busca" v-model:ordem="ordem" />
          <p v-if="!tarefas.length">Nenhuma tarefa cadastrada</p>
          <p v-else-if="!lista.length">Nenhuma tarefa encontrada com esse filtro</p>
          <ul v-else class="clean stack">
            <TarefaItem v-for="tarefa in lista" :key="tarefa.id" :tarefa="tarefa" @alternar="alternar" @remover="remover" @editar="editar" />
          </ul>
          <div v-if="concluidas"><button class="secondary" @click="removerConcluidas">Remover concluídas ({{ concluidas }})</button></div>
        </section>
      </section>
      <aside class="stack">
        <TarefaForm :disciplinas="disciplinas" @adicionar="adicionar" />
        <section class="panel"><h2>Pendentes por disciplina</h2>
          <ul class="clean"><li v-for="disciplina in pendentesPorDisciplina" :key="disciplina.nome" class="row between">{{ disciplina.nome }} <strong>{{ disciplina.total }}</strong></li></ul>
        </section>
      </aside>
    </div>
  </main>
</template>
