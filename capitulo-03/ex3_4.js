// Usando o Noda.js
// Código JavaScript do programa Veterinária
const prompt = require("prompt-sync")();
//  Entradas
const pesoKg = Number(prompt("Peso da Ração: "));
const consumo = Number(prompt("Consumo Diário: "));
//  Processamento
const pesoGr = pesoKg * 1000; // vai dar o valor em gramas
const duracao = Math.floor(pesoGr / consumo);
const sobra = pesoGr % consumo;
console.log(`Duração: ${duracao} dias`);
console.log(`Sobra: ${sobra + "gr"}`);
