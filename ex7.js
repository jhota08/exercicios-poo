class Animal{
    constructor(nome, som){
        this.nome = nome;
        this.som = som;
    }

    emitirSom(){
        console.log(`${this.som}`);
    }
}

class Cachorro extends Animal{
    constructor(nome, som, raca){
        super(nome, som);
        this.raca = raca;
    }

    emitirSom(){
        console.log(`${this.nome}: &{this.som}`);
    }
}

const Cachorro = new Cachorro("Thor", "Au au", "Pitbull");
Cachorro.emitirSom();

