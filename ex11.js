class Livro{
    constructor(titulo, autor){
        this.titulo = titulo;
        this.autor = autor;
    }

    toString(){
        return `Livro: ${this.titulo} - Autor: ${this.autor}`;
    }
}

class Filme{
    constructor(titulo, diretor){
        this.titulo = titulo;
        this.diretor = diretor;
    }

    toString(){
        return `Filme: ${this.titulo} - Diretor: ${this.diretor}`;
    }
}

class Musica{
    constructor(titulo, artista){
        this.titulo = titulo;
        this.artista = artista;
    }

    toString(){
        return `Música: ${this.titulo} - Artista: ${this.artista}`;
    }
}

const itens = [
    new Livro("Dom Casmurro", "Machado de Assis"),
    new Filme("Matrix", "Wachowski"),
    new Musica("Bohemian Rhapsody", "Queen")
];
itens.forEach(i => console.log(i.toString()));
