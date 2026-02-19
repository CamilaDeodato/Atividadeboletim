function calcular() {
    let nota1 = parseFloat(document.getElementById('n1'). value);
    let nota2 = parseFloat(document.getElementById('n2'). value);
    let nota3 = parseFloat(document.getElementById('n3'). value);
    let campoResultado = document.getElementById('resultado');

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) ||
nota1 < 0 || nota1 >10 ||
nota2 < 0 || nota2 >10 ||
nota3 < 0 || nota3 >10) {
    campoResultado.innerHTML = "Erro: Insira notas válidas de 0a 10 em rodos os campos.";
    campoResultado.style.color = "red";
    return;
}

let media = (nota1 + nota2 + nota3) / 3;
let situacao = "";
let cor = "";

if (media >= 9){
    situacao = "Excelente";
    cor = "blue";
} else if (media >= 7) {
    situacao = "Aprovado";
    cor = "green";
} else if (media >= 5) {
    situacao = "Recuperação";
    cor = "orange";
} else {
    situacao = "Reprovado";
    cor = "red";
}

campoResultado.style.color = cor;
campoResultado.innerHTML = `Média: ${media.toFixed(1)} - <strong>Situação: ${situacao}</strong>`;

}