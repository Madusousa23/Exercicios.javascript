function mostrarBoasVindas() {

let nome = document.getElementById("nome").value;


if (nome === "") {
    alert("Por favor, digite seu nome!");
    return;
}


document.getElementById("mensagem").innerText =
    "Bem vindo ao mundo do JavaScript " + nome;
}
