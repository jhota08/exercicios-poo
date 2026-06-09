class Veiculo{
    constructor(marca, modelo, velocidade){
        this.marca = marca;
        this.modelo = modelo;
        this.velocidade = velocidade;
    }

    acelerar(){
        this.velocidade += 10;
    }

    frear(){
        this.velocidade -= 10;
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, velocidade, combustivel, litrosNoTanque){
        super(marca, modelo, velocidade);
        this.combustivel = combustivel;
        this.litrosNoTanque = litrosNoTanque;
    }
}

class CarroEletrico extends Carro {
    constructor(marca, modelo, velocidade, bateriaKwh){
        super(marca, modelo, velocidade, null, null);
        this.bateriaKwh = bateriaKwh;
    }

    acelerar(){
        this.bateriaKwh -= 1;
        super.acelerar();
    }
}
