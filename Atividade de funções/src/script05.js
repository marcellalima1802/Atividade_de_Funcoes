//Exercício 5: Maior de dois
alert("Maior de dois números");

let numero1 = parseFloat(prompt("Informe o primeiro número: "));

let numero2 = parseFloat(prompt("Informe o segundo número: "));

function maiorDeDois(a, b){
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

let resultado = maiorDeDois(numero1, numero2);

alert("O maior número é: " + resultado);