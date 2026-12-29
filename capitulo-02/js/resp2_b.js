// cria a referencia
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

//  adiciona o ouvinte
frm.addEventListener("submit", (e) => {
  //  Entrada
  const valor = Number(frm.inUso.value);
  const uso = Number(frm.inCliente.value);

  //  Processamento
  const calc = Math.ceil(uso / 15) * valor;
  //  Saída
  resp.innerText = `Valor a Pagar R$: ${calc.toFixed(2)}`;

  e.preventDefault();
});
