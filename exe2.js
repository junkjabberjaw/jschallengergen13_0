const leia = require("readline-sync")

let vetor = leia.questionFloat( " Ditige seu numero \n")

if ((vetor % 2 == 0 && vetor >=0 )){
    console.log("É par e positivo.")
}

else if((vetor % 2 !== 0 && vetor >=0 )){
console.log("É impar e positivo.")

} // (n1<=0 && n1 % 2 !== 0)
else if ((vetor< 0 && vetor %2 != 0)){
   console.log("Impar negativo.")
}

else if ((vetor < 0 && vetor %2 == 0)){
    console.log("Par negativo.")
}
