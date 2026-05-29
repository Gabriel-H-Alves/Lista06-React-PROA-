class Livro {
 constructor( titulo, autor){
    this.titulo = titulo
    this.autor = autor
 }
}

const livro = new Livro ("Principe Cruel", "Black Hole")

console.log(`Titulo: ${livro.titulo} | autor: ${livro.autor}`)