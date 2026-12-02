export const perguntas = [
  {
    "enunciado": "Qual diretiva repete um elemento para cada item de uma lista?",
    "opcoes": [
      "v-if",
      "v-for",
      "v-show",
      "v-model"
    ],
    "correta": 1,
    "nivel": "facil"
  },
  {
    "enunciado": "Qual função do Vue representa um valor derivado com cache?",
    "opcoes": [
      "watch",
      "ref",
      "computed",
      "onMounted"
    ],
    "correta": 2,
    "nivel": "facil"
  },
  {
    "enunciado": "Como o pai entrega dados a um componente filho?",
    "opcoes": [
      "Props",
      "Eventos emitidos pelo filho",
      "Route guards",
      "Slots de rodapé"
    ],
    "correta": 0,
    "nivel": "facil"
  },
  {
    "enunciado": "Qual opção do watch observa alterações dentro dos objetos do vetor da Agenda?",
    "opcoes": [
      "once: true",
      "immediate: true",
      "flush: 'post'",
      "deep: true"
    ],
    "correta": 3,
    "nivel": "media"
  },
  {
    "enunciado": "Como preencher o slot nomeado rodape de um modal?",
    "opcoes": [
      "<template v-if='rodape'>",
      "<template #rodape>",
      "<slot v-model='rodape'>",
      "<template :key='rodape'>"
    ],
    "correta": 1,
    "nivel": "media"
  },
  {
    "enunciado": "No fetch, como você verifica se o status HTTP está na faixa de sucesso?",
    "opcoes": [
      "Checa resposta.ok",
      "Checa resposta.body.length",
      "Chama JSON.stringify",
      "Compara fetch com true"
    ],
    "correta": 0,
    "nivel": "media"
  },
  {
    "enunciado": "O que deve acontecer com o temporizador anterior de um debounce quando chega uma nova tecla?",
    "opcoes": [
      "Disparar imediatamente",
      "Esperar em paralelo",
      "Cancelar com clearTimeout",
      "Substituir por setInterval"
    ],
    "correta": 2,
    "nivel": "media"
  },
  {
    "enunciado": "Onde fica o 3 na rota /cursos/:id quando o endereço é /cursos/3?",
    "opcoes": [
      "route.query.id",
      "route.hash",
      "route.meta.id",
      "route.params.id"
    ],
    "correta": 3,
    "nivel": "facil"
  },
  {
    "enunciado": "Qual mecanismo pode impedir a entrada em uma rota protegida antes da troca de página?",
    "opcoes": [
      "Um getter de saldo",
      "Uma guarda beforeEach",
      "Uma key no RouterLink",
      "O atributo disabled"
    ],
    "correta": 1,
    "nivel": "dificil"
  },
  {
    "enunciado": "Qual chamada mantém refs reativos ao desestruturar state de um store?",
    "opcoes": [
      "storeToRefs(store)",
      "JSON.parse(store)",
      "Object.keys(store)",
      "defineProps(store)"
    ],
    "correta": 0,
    "nivel": "dificil"
  },
  {
    "enunciado": "No setup store do Pinia, qual elemento representa um getter?",
    "opcoes": [
      "Um emit",
      "Um v-model",
      "Um computed",
      "Um onUnmounted"
    ],
    "correta": 2,
    "nivel": "dificil"
  },
  {
    "enunciado": "Por que usar o ID como :key quando uma lista pode mudar de ordem?",
    "opcoes": [
      "Para escolher a cor do cartão",
      "Para salvar a lista no navegador",
      "Para evitar o uso de v-for",
      "Para preservar a identidade de cada item"
    ],
    "correta": 3,
    "nivel": "dificil"
  }
]
