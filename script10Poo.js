class Lampada {
  constructor() {
    this.ligada = false
  }

  ligar() {
    this.ligada = true
  }

  desligar() {
    this.ligada = false
  }
}
const lampada = new Lampada()

console.log("Lâmpada ligada?", lampada.ligada)

lampada.ligar()
console.log("Lâmpada ligada?", lampada.ligada)

lampada.desligar()
console.log("Lâmpada ligada?", lampada.ligada)