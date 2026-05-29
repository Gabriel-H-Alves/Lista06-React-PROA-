class Contador {
  constructor() {
    this.valor = 0
  }

  incrementar() {
    this.valor++
  }

  decrementar() {
    this.valor--
  }
}

const contador = new Contador()

contador.incrementar()
contador.incrementar()

console.log("Valor atual:", contador.valor)

contador.decrementar()

console.log("Valor após decrementar:", contador.valor)