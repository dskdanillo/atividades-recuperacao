const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const moeda = valor => reais.format(valor)
export function hoje() {
  const data = new Date()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${data.getFullYear()}-${mes}-${dia}`
}
