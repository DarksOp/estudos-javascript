// Cria a referencia ao form e aos h3
const frm = document.querySelector("form");
const resp = document.querySelector("#resp1");
const resp1 = document.querySelector("#resp2");

// Criar o ouvindo do click ao submit
frm.addEventListener("submit", (e) => {
  //  Entradas
  const medic = frm.inFarmaco.value;
  const valor = Number(frm.inPreco.value);

  //  Processamento
  const calculo = Math.floor(valor * 2);
  // Saídas
  resp.innerText = `Promoção de ${medic}`;
  resp1.innerText = `Leve 2 por apenas R$: ${calculo.toFixed(2)}`;

  //  Faz com que o form não envie
  e.preventDefault();
});
