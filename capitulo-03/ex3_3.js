// Usando o Node.js
// Código JavaScript do programa Quadriênios
// Entradas
const prompt = require("prompt-sync")();
const salario = Number(prompt("Salário R$: "));
const tempo = Number(prompt("Tempo (em anos): "));
// Processamento
const quadri = Math.floor(tempo / 4); // calcula os Quadriênios
const acresc = (salario * quadri) / 100; // Calcula o acréscimo
// Saídas
console.log(`Quadriênios: ${quadri}`);
console.log(`Salário Final R$: ${(salario + acresc).toFixed(2)}`);
