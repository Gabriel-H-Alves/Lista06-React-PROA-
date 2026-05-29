class Filme {
  constructor(titulo, anoLancamento) {
    this.titulo = titulo
    this.anoLancamento = anoLancamento
  }

  verificarIdade() {
    const anoAtual = new Date().getFullYear()

    if (anoAtual - this.anoLancamento > 10) {
      return "O filme tem mais de 10 anos."
    } else {
      return "O filme tem 10 anos ou menos."
    }
  }
}


const filme1 = new Filme("Vingadores", 2012)

console.log("Título:", filme1.titulo)
console.log("Ano:", filme1.anoLancamento)
console.log(filme1.verificarIdade())