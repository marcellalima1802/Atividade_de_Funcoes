// Exercício 8: Celsius para Fahrenheit
alert("Conversor de Celsius para Fahrenheit");

let celsius = parseFloat(prompt("Informe a temperatura em Celsius: "));

function celsiusParaFahrenheit(c) {
    let Fahrenheit = c * 1.8 + 32;
    return Fahrenheit;
}

let resultado = celsiusParaFahrenheit(celsius);

alert("A temperatura em Fahrenheit é: " + resultado);