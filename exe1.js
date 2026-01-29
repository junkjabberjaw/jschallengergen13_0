const leia = require("readline-sync")

let A = leia.questionFloat("Digite seu A\n")

let B = leia.questionFloat("Digite seu B\n")

let C = leia.questionFloat("Digite seu C\n")


let soma = A + B

    console.log("\n--- Resultado ---")

if (soma > C) {
    console.log("A Soma de A + B é Maior do que C")
    } 
    
else if (soma < C) {
    console.log("A Soma de A + B é Menor do que C")
    } 
    
else if (soma == C) {
    console.log("A Soma de A + B é Igual a C")
    }