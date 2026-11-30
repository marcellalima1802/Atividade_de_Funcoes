// Exercício 7: Área do retângulo 
alert("Calculando a área do retângulo");

let base = parseFloat(prompt("Informe a base do retângulo: "));

let altura = parseFloat(prompt("Informe a altura do retângulo: "));

function areaRetangulo(base, altura) {
    let area = base * altura;
    return area;
}

let resultado = areaRetangulo(base, altura);

alert("A Área do retângulo é: " + resultado);