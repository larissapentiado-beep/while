
const prompt = require('prompt-sync')();

let contagem = parseInt(prompt("Digite um número : "));
do {
    console.log(contagem);
    contagem++;
} while (contagem <= 5);