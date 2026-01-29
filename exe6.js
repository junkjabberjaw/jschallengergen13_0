const leia = require("readline-sync")

let codigo = leia.questionInt(" Selecione o id do cargo: \n ");

let salario = 0;
let perReaj = 0;

switch (codigo) {
    case 1:
        nomeProdutor = "Gerente";
        salario =  11000.00;
        perReaj = 0.1
        break;
    case 2:
        nomeProdutor = "Vendedor";
        salario =  2100.00;
        perReaj = 0.07
        break;
    case 3:
        nomeProdutor = "Supervisor";
        salario = 1800.00;
        perReaj = 0.09
        break;
    case 4:
        nomeProdutor = "Motorista";
        salario = 2112.00;
        perReaj = 0.06
        break;
    case 5:
        nomeProdutor = "Estoquista";
        salario =  2100.00;
        perReaj = 0.05
        break;
    case 6:
        nomeProdutor = "Técnico de TI";
        salario = 10300.00;
        perReaj = 0.08
        break;
    default:
        console.log("Código inválido!");
}

let porcentagemGanha = perReaj * salario;


if (nomeProdutor !== "") {
    console.log("Salario do Produtor: " + nomeProdutor);
    console.log("Valor total: R$ " + porcentagemGanha.toFixed(2));
}