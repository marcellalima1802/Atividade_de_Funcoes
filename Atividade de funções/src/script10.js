// Exercício 10: Maioridade
alert("Verificando maioridade");

let idade = parseInt(prompt("Informe sua idade: "));

function verificarIdade(idade) {
    if (idade >= 18) {
        return "Maior de idade";
    } else {
        return "Menor de idade";
    }
}

let resultado = verificarIdade(idade);

alert(resultado);