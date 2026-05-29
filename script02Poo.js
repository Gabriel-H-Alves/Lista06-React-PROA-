class Pessoa {
 constructor(nome){
    this.nome = nome    
 }
 falar(){
   return `Olá, meu nome é ${this.nome}`
 }
}

const nome = new Pessoa ("Gabriel")

console.log(nome.falar())