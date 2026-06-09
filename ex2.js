class ContaBancaria{
    constructor(titular, saldo, numeroConta){
        this.titular = titular;
        this.saldo = saldo;
        this.numeroConta = numeroConta;
    }

    depositar(valor){
        this.saldo += valor;
        
    }

    sacar(valor){
        if(valor > this.saldo){
            console.log("Saldo insuficiente");
        } else{
            this.saldo -= valor;
        }

    }

    exibirSaldo(){
        console.log(this.saldo);

    }
}