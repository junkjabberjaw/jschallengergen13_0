const leia = require("readline-sync")



console.log( 
    `================================================================\n
    \n
    =================================================================\n
    ---------------Escolha a operação que queira realizar: ----------\n
    =================================================================\n
    Somar esses numeros digite: 1.\n
    Subtrair digite: 2.\n
    Multiplicar digite: 3.\n
    Dividir digiter: 4.\n
    =================================================================\n

    `
)
let valor = leia.questionFloat("Digite a operação desejada:\n")


let numero1 = leia.questionInt(" Digite o primeiro numero.")
let numero2 = leia.questionInt(" Digite o segundo numero.")




switch (valor){

    case 1: 
    let soma = numero1 + numero2
    console.log ( ` O resultado da soma é: ${soma}`)
    break;

    case 2:
    let subtração = numero1 - numero2
    console.log ( ` O resultado da subtração é: ${subtração}`)
    break;

    case 3:
    let multiplicação = numero1 * numero2
    console.log ( ` O resultado da multiplicação é: ${multiplicação}`)
    break;
    
    case 4:
    let divisão = numero1 / numero2
    console.log ( ` O resultado da divisão é: ${divisão}`)
    break;
}
