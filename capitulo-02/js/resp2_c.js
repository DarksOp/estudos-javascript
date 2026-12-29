// cria a referencia ao form e ao h3
const frm = document.querySelector("form");
const resp = document.querySelector("#titulo1");
const resp1 = document.querySelector("#titulo2");

// ouvinte ao click sobre o submit
frm.addEventListener("submit", (e) => {
  // Entrada
  const pro = frm.inProduto.value;
  const pre = Number(frm.inPreco.value);

  // Processamento
  const conta = pre * 0.5;
  const total = conta + pre + pre;
  // Saída
  resp.innerText = `${pro} - Promoção: Leve 3 por R$: ${total.toFixed(2)}`;
  resp1.innerText = `O 3 produto custa apenas R$: ${conta.toFixed(2)}`;

  // impede do form enviar
  e.preventDefault();
});
