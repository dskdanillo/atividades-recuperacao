# Atividade 2 — Lanchonete Sabor Digital

Da raiz do repositório, execute `npm ci` e depois `npm run dev -w sabor-digital`. Para compilar só esta atividade, execute `npm run build -w sabor-digital`.

## Capturas de tela

- [Categoria filtrada e carrinho](capturas/01.png)
- [Cupom aplicado](capturas/02.png)
- [Pedido confirmado](capturas/03.png)

## Perguntas de reflexão

1. **Slots.** O slot recebe um pedaço de interface de quem usa o componente. No `JanelaModal`, coloquei o resumo no slot padrão. Usei `#titulo` e `#rodape` para escolher pontos específicos. Em `CartaoProduto`, o slot `#selo` recebe “Mais pedido” nos produtos em destaque.

2. **Totais calculados.** O subtotal depende dos preços e das quantidades. O total depende também do desconto e da entrega. Com `computed`, cada um muda junto com seus dados, inclusive quando o cliente digita um cupom ou escolhe retirada.

3. **Subtotal com `reduce`.** A soma começa em zero. Para cada item, converto o preço unitário em centavos, multiplico pela quantidade e adiciono ao acumulador. O valor final é convertido para reais na hora de exibir.

4. **`v-show` e `v-if`.** O contador do botão fica no DOM. `v-show` muda seu `display` conforme a quantidade. O `v-if` monta o `JanelaModal` quando existe um resumo e o desmonta quando a janela fecha.

5. **Dificuldade.** Calcular cupom, taxa e total com valores decimais criava risco de arredondamentos diferentes. Fiz as contas em centavos inteiros e arredondei o desconto antes de somar a taxa.
