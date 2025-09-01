function mostrarQuadrados() {

let numeros = [
    document.getElementById("num1").value,
    document.getElementById("num2").value,
    document.getElementById("num3").value,
    document.getElementById("num4").value,
    document.getElementById("num5").value,
];

let saida = "";


for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === "") {
    alert("Preencha todos os campos!");
    return;
    }

    let n = parseFloat(numeros[i]);
    let quadrado = n * n;

    saida += `${n}^2 : ${quadrado}<br>`;
}


document.getElementById("resultado").innerHTML = saida;
}
