class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar() {
        if (this.tipo === "Guerreiro") {
            return `${this.tipo} atacou usando espada!`;
        } else if (this.tipo === "Mago") {
            return `${this.tipo} atacou usando magia!`;
        } else if (this.tipo === "Monge") {
            return `${this.tipo} atacou usando artes marciais!`;
        } else if (this.tipo === "Ninja") {
            return `${this.tipo} atacou usando shurikens!`;
        } else {
            return `${this.tipo} não tem um tipo de ataque definido!`;
        }
}}

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise(resolve => rl.question(pergunta, resolve));
}

async function main() {
    const nomeHeroi = await perguntar("Digite o nome do herói: ");
    const idadeHeroi = parseInt(await perguntar("Digite a idade do herói: "));
    const tipoHeroi = await perguntar("Digite o tipo do herói (Guerreiro, Mago, Monge, Ninja): ");

    const heroi = new Heroi(nomeHeroi, idadeHeroi, tipoHeroi);
    console.log(heroi.atacar());
    rl.close();
}

main();