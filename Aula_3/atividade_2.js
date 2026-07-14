let numero = 10;
let resultado = 1;

for (let x = numero; x > 1; x--) {
  resultado *= x;
}

console.log(`O fatorial de ${numero} é: ${resultado}`);