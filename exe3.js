const leia = require("readline-sync")

let nome = leia.questionFloat("Nome do doador. \n")
let idade = leia.questionInt("Idade do doador.\n")
let jaDoou = true
// Boolean = idade >= 18  || idade >= 69
if (idade >= 18 && idade <= 62) {
    console.log(`${nome} pode doar sangue.`)
} 
else if (idade >= 60 && !jaDoou){
    console.log(`${nome} não pode doar sangue.`)
}
else if (idade <= 18){
    console.log(`${nome} não pode doar sangue.`)
}
