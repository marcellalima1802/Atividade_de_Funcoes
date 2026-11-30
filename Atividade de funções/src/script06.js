// Exercício 6: Média de notas

alert("Calculando média de notas");

let nota1 = parseFloat(prompt("Informe a primeira nota: "));

let nota2 = parseFloat(prompt("Informe a segunda nota: "));

let nota3 = parseFloat(prompt("Informe a terceira nota: "));

function calcularMedia(n1, n2, n3) {
    let media = (n1 + n2 + n3) / 3;

    return media;
}

let resultado = calcularMedia(nota1, nota2, nota3);

alert("A média das notas é: " + resultado);