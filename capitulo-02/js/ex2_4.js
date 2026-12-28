// Cria a referencia ao form e ao h3.
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

// Criar o ouvinte ao click no submit
frm.addEventListener("submit", (e) => {
  // Entradas
  const quilo = Number(frm.inQuilo.value);
  const consumo = Number(frm.inConsumo.value);
  // Processamento
  const valor = (quilo / 1000) * consumo; // Calcula
  // Saída
  resp.innerText = `Valor a pagar R$: ${valor.toFixed(2)}`; // Exibe na tela
  e.preventDefault();
  // Evita envio do form
});
