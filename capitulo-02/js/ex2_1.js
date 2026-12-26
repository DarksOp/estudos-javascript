// cria referência ao form e ao elemento h3 (onde será exibida a resposta)
const formulário = document.querySelector("form");
const resp = document.querySelector("h3");

//  cria um ouvinte ao click, para quando o botão submit for clicado
formulário.addEventListener("submit", (e) => {
  const nome = formulário.inNome.value; // obtém o valor digitado
  resp.innerText = `Olá, ${nome}!😊`; // exibe a resposta do programa
  e.preventDefault(); // evita o envio do form novamente
});
