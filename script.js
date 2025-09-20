// 1
let numero = -5;
if (numero > 0) {
  console.log("O número é positivo");
} else if (numero < 0) {
  console.log("O número é negativo");
} else {
  console.log("O número é zero");
}

// 2
let idade = 17;
if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

// 3
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 4
let numeroTabuada = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${numeroTabuada} x ${i} = ${numeroTabuada * i}`);
}

// 5
let contador = 10;
while (contador >= 1) {
  console.log(contador);
  contador--;
}

// 6
let senha = "";
do {
  senha = "1234";
} while (senha !== "1234");
console.log("Acesso permitido!");

// 7
function somar(a, b) {
  return a + b;
}
console.log("Soma:", somar(5, 7));

// 8
const ehPar = (num) => num % 2 === 0;
console.log("É par?", ehPar(10));
console.log("É par?", ehPar(7));

// 9
function somarAte(limite) {
  let soma = 0;
  for (let i = 1; i <= limite; i++) {
    soma += i;
  }
  return soma;
}
console.log("Soma até 5:", somarAte(5));

// 10
function ehPrimo(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log("7 é primo?", ehPrimo(7));
console.log("10 é primo?", ehPrimo(10));
