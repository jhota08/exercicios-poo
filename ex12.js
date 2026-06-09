class Pagamento{
    constructor(valor){
        this.valor = valor;
    }

    processar(){
        console.log("Processando...");
    }
}

class CartaoCredito extends Pagamento{
    constructor(valor, parcelamento){
        super(valor);
        this.parcelamento = parcelamento;
    }

    processar(){
        console.log(`Cartão: ${this.valor} em ${this.parcelamento}x`);
    }
}

class Pix extends Pagamento{
    constructor(valor, chavePix){
        super(valor);
        this.chavePix = chavePix;
    }

    processar(){
        console.log(`Pix: ${this.valor} para chave ${this.chavePix}`);
    }
}

class Boleto extends Pagamento{
    constructor(valor, codigoDeBarras){
        super(valor);
        this.codigoDeBarras = codigoDeBarras;
    }

    processar(){
        console.log(`Boleto: ${this.valor} - código ${this.codigoDeBarras}`);
    }
}

function processarTodos(pagamentos){
    pagamentos.forEach(p => p.processar());
}