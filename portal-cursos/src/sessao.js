import { computed, ref, watch } from 'vue'
import { buscarCurso, cursos } from './dados/cursos.js'

function ler(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao
  } catch {
    return padrao
  }
}

const chaveAluno = 'portal-cursos-aluno'
const chaveInscricoes = 'portal-cursos-inscricoes'
export const aluno = ref(ler(chaveAluno, ''))
const inscricoes = ref(ler(chaveInscricoes, {}))
const chaveDoAluno = computed(() => aluno.value.toLocaleLowerCase('pt-BR'))
export const cursosInscritos = computed(() => {
  if (!aluno.value) return []
  const ids = Object.hasOwn(inscricoes.value, chaveDoAluno.value) ? inscricoes.value[chaveDoAluno.value] : []
  return cursos.filter(curso => ids.includes(curso.id))
})
export const totalHoras = computed(() => cursosInscritos.value.reduce((total, curso) => total + curso.horas, 0))
watch(aluno, nome => localStorage.setItem(chaveAluno, JSON.stringify(nome)))
watch(inscricoes, novas => localStorage.setItem(chaveInscricoes, JSON.stringify(novas)))

export function entrar(nome) {
  aluno.value = nome.trim()
}
export function sair() {
  aluno.value = ''
}
export function inscrever(id) {
  const curso = buscarCurso(id)
  if (!aluno.value || !curso || cursosInscritos.value.some(item => item.id === curso.id)) return
  inscricoes.value = { ...inscricoes.value, [chaveDoAluno.value]: [...cursosInscritos.value.map(item => item.id), curso.id] }
}
