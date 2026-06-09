class ContaBancaria {
    constructor(saldo){
        this._saldo = saldo;
    }

    get saldo() { return this._saldo; }
    set saldo(valor) {
        if(valor >= 0){
            this._saldo = valor;
        } else {
            console.log("Saldo não pode ser negativo!");
        }
    }

    depositar(valor){ this._saldo += valor; }

    sacar(valor){
        if(valor > this._saldo){
            console.log("Saldo insuficiente!");
        } else {
            this._saldo -= valor;
        }
    }

    static converterParaDolarCanadense(reais){
        return reais * 0.25;
    }
}