class comandosParquimetro {
    #valorInserido
    constructor() {
        this.#valorInserido = 0
    }

    inserirValor(valor) {
        this.#valorInserido = valor;
    }

    temValorMinimo(valor) {
        return valor >= 1;
    }

    get valorInserido() {
        return this.#valorInserido;
    }
}

class açõesParquimetro {
    constructor(valorUsuario) {
        this.valorUsuario = valorUsuario;
        this.troco = 0;
        this.tempo = 0;
    }


    inserirValor() {
        const valorPago = parseFloat(document.getElementById("valorPago").value);
        this.valorUsuario.inserirValor(valorPago);
    }

    definirTroco() {
        if (this.valorUsuario.valorInserido >= 1.75 && this.valorUsuario.valorInserido < 3) {
            this.troco = this.valorUsuario.valorInserido - 1.75;
        }
        else if(this.valorUsuario.valorInserido >= 3){
            this.troco = this.valorUsuario.valorInserido - 3;
        }
        else {
            this.troco = this.valorUsuario.valorInserido - 1;
        }
    }

    definirTempo() {
        if (this.valorUsuario.valorInserido >= 1 && this.valorUsuario.valorInserido < 1.75) {
            this.tempo = 30;
        }
        else if (this.valorUsuario.valorInserido >= 1.75 && this.valorUsuario.valorInserido < 3) {
            this.tempo = 60;
        }
        else if (this.valorUsuario.valorInserido >= 3) {
            this.tempo = 120;
        }
    }


    mostrarResultados() {
        if (this.valorUsuario.temValorMinimo(this.valorUsuario.valorInserido)) {
            document.getElementById("tempo").textContent = "O seu tempo é de " + this.tempo + " minutos!";
            document.getElementById("mensagemDeErro").textContent = " ";
            if (this.troco != 0) {
                document.getElementById("troco").textContent = "O seu troco é de " + (this.troco.toFixed(2)) + ". ";
            }
            else {
                document.getElementById("troco").textContent = "";
            }
        }
        else {
            document.getElementById("mensagemDeErro").textContent = "Valor inadequado! Insira um valor acima de R$1,00!";
            document.getElementById("tempo").textContent = " ";
            document.getElementById("troco").textContent = " ";
        }
    }

    executarAçõesParquimetro() {
        this.inserirValor();
        this.definirTroco();
        this.definirTempo();
        this.mostrarResultados();
    }
}

const comandos = new comandosParquimetro();
const acoes = new açõesParquimetro(comandos);
