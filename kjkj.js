const prompt = require('prompt-sync')();

let n = parseInt(prompt("digite um numero:"));

do{
    console.log(n);
    n--;
}while(n >= 1);