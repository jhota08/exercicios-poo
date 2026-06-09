class Usuario{
    #senha;

    constructor(nome, senha){
        this.nome = nome;
        this.#senha = senha;
    
    }

    autenticar(senha){
        return this.#senha === senha;

    }

    alterarSenha(senhaAtual, novaSenha){
        if(this.#senha === senhaAtual){
            this.#senha = novaSenha;
        } else{
            console.log("Senha atual incorreta")
        }

    }
}
