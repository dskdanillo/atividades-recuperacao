import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
export const usePreferenciasStore = defineStore('preferencias', () => {
  const nome = ref(localStorage.getItem('meu-bolso-nome') ?? '')
  const tema = ref(localStorage.getItem('meu-bolso-tema') === 'escuro' ? 'escuro' : 'claro')
  watch(nome, valor => localStorage.setItem('meu-bolso-nome', valor))
  watch(tema, valor => localStorage.setItem('meu-bolso-tema', valor))
  return { nome, tema }
})
