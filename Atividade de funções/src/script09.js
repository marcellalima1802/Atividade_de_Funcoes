// Exercício 9: Desconto
alert("Calculando desconto");

let preco = parseFloat(prompt("Informe o preço do produto: "));

let percentual = parseFloat(prompt("Informe o percentual de desconto: "));

function calcularDesconto(preco, percentual) {
    let desconto = preco * percentual / 100;
    let valorFinal = preco - desconto;
    return valorFinal;
}

let resultado = calcularDesconto(preco, percentual);

alert("O valor final do produto é: R$ " + resultado);