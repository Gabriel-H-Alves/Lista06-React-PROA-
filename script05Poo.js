class Produto {
  constructor(nome, preco) {
    this.nome = nome
    this.preco = preco
  }

  aplicarDesconto(porcentagem) {
    const desconto = this.preco * (porcentagem / 100)
    this.preco -= desconto
  }
}

// Exemplo de uso
const produto1 = new Produto("Notebook", 3000)

console.log("Preço original:", produto1.preco)

produto1.aplicarDesconto(10)

console.log("Preço com desconto:", produto1.preco)