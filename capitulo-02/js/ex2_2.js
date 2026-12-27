// Pega o Id cada
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");

// Cria um evento de escuta, aciona o submit quando for clicado
frm.addEventListener("submit", (e) => {
  // obtêm o conteúdo dos campos
  const titulo = frm.inTitulo.value;
  const duracao = Number(frm.inDuracao.value);

  // Arredonda para baixo o resultado
  const horas = Math.floor(duracao / 60);
  // Obtén o resto da divisão
  const minutos = duracao % 60;

  // Imprime o resultado na tela
  resp1.innerText = titulo;
  resp2.innerText = `${horas} hora(s) e ${minutos} minuto(s)`;
  // evita recarregar o form
  e.preventDefault();
});
