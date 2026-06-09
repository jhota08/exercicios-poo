class Forma {
    calcularArea(){
        return 0;
    }
}

class Circulo extends Forma {
    constructor(raio){
        super();
        this.raio = raio;
    }

    calcularArea(){
        return Math.PI * this.raio ** 2;
    }
}

class Retangulo extends Forma {
    constructor(largura, altura){
        super();
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea(){
        return this.largura * this.altura;
    }
}

class Triangulo extends Forma {
    constructor(base, altura){
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea(){
        return (this.base * this.altura) / 2;
    }
}

const formas = [new Circulo(5), new Retangulo(4, 6), new Triangulo(3, 8)];
formas.forEach(f => console.log(f.calcularArea()));

