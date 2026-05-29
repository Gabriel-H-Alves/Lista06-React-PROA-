class Retangulo {
  constructor(largura, altura){
   this.largura = largura
   this.altura = altura
  }
  calcularArea(){
  return this.largura * this.altura
  }
}
const calculo = new Retangulo(10, 30)

console.log(calculo.calcularArea())