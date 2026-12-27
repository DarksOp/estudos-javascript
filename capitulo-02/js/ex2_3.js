// Cria a referência/pega os elementos do form e as respostas
const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

// Cria o ouvinte para o click
frm.addEventListener("submit", (e) => {
  // Entrada de dados
  const veiculo = frm.inVeiculo.value;
  const preco = Number(frm.inPreco.value);

  // Processamento de dados
  const entrada = preco * 0.5; // 50% do valor
  const parcela = (preco * 0.5) / 12; // parcela de 12x

  // Saída dos dados
  resp1.innerText = `Promoção: ${veiculo} `;
  resp2.innerText = `Entrada de R$: ${entrada.toFixed(2)}`;
  resp3.innerText = `+12x de R$: ${parcela.toFixed(2)}`;

  //    Evita o envio do form
  e.preventDefault();
});
