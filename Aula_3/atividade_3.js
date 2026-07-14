const prompt = require('prompt-sync')();

let numAleatorio = Math.round(Math.random() * 100 + 1);

let palpite = parseInt(prompt('Digite um numero: '));

while(palpite != numAleatorio) {
 palpite > numAleatorio ? console.log('O palpite é maior que o número') : console.log('O palpite é menor que o número');
 palpite = prompt('Digite um numero: ');
}

console.log('Parabéns! Você acertou!');