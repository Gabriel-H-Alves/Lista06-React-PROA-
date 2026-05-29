class Carro {
  constructor(){
   this.velocidade = 0
  }
  acelerar(){
     this.velocidade += 10
    console.log("Velocidade:", this.velocidade)
  }
}
const carro1 = new Carro()

const intervalo = setInterval(() => {

  carro1.acelerar()

  if (carro1.velocidade >= 100){
    clearInterval(intervalo)
    console.log("Velocidade máxima atingida")
  }
}, 1000)
  
    
  

    
