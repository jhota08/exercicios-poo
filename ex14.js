class Aluno{
    constructor(nome, nota){
        this._nome = nome;
        this._nota = nota;
    }

    get nota(){ return this._nota; }
    set nota(valor){
        if(valor >= 0 && valor <= 10){
            this._nota = valor;
        } else {
            console.log("Nota inválida!");
        }
    }

    static calcularMedia(nota1, nota2){
        return (nota1 + nota2) / 2;
    }
}