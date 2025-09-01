let contador = 0; 

function contarClique() {
  contador++;
  document.getElementById(
    "mensagem"
  ).innerText = `Você clicou ${contador} vezes no botão`;
}

function zerarContagem() {
  contador = 0;
  document.getElementById("mensagem").innerText =
    "Você clicou 0 vezes no botão";
}
