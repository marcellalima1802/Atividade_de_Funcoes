//Exercício 4: Par ou ímpar
function ehPar(numero) {
    if (numero % 2 === 0) {
        return true;
    } else {
        return false;
    }  
}

let numero = parseInt(prompt("Digite um número"));

console.log(ehPar(numero));