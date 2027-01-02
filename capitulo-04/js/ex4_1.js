// Cria a referência ao form e elementos de respostas
const frm = document.querySelector("form");
const resp1 = document.querySelector("#resp1");
const resp2 = document.querySelector("#resp2");

// Cria um ouvinte de evento para o envio do form
frm.addEventListener("submit", (e) => {
  // Evita o envio do form
  e.preventDefault();

  // Cria referência aos elementos do form
  const nome = frm.inNome.value;
  const nota1 = Number(frm.inNota1.value);
  const nota2 = Number(frm.inNota2.value);

  //   Calcula a média das notas
  const media = (nota1 + nota2) / 2;

  //   Exibe a média no elemento media
  resp1.innerText = `Média das notas: ${media.toFixed(2)}`;

  // Cria as condicões para exibir a situação do aluno
  if (media >= 7) {
    resp2.innerText = `Parabéns ${nome}! Você foi aprovado(a).`;
    resp2.style.color = "blue";
  } else {
    resp2.innerText = `Que pena ${nome}! Você foi reprovado(a).`;
    resp2.style.color = "red";
  }
});
