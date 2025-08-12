/*
===========================================================
Exercícios Práticos - Variáveis (var, let, const)
===========================================================
*/

// 1. Declare uma variável com `var` e atribua uma string com seu nome. Exiba no console.
var nome = "Gustavo";
console.log( "tipo da variavel",typeof nome);
console.log("Meu nome e:", nome)

// 2. Declare uma variável com `let` contendo um número e depois altere esse número para outro valor.
let numero = "10";
console.log("Tipo de variavel", typeof numero);
console.log("Sua numerica e:", numero);

numero = "10";
console.log("Tipo de variavel", typeof numero);
console.log("Sua nova numerica e:", numero);

// 3. Declare uma constante `const` com um array vazio. Adicione três elementos a esse array e exiba.
const produto = [];
produto.push("Nome do carro: Honda civic"); 
produto.push("modelo: Touring");
produto.push("Ano: 2020");

console.log(produto);

// 4. Escreva um bloco `if` que declare uma variável `var` dentro dele. Exiba essa variável fora do bloco.
if (true) {
    var nome = "Gustavo"
}

console.log("Nome do Aluno:", nome);

// 5. Escreva um bloco `if` que declare uma variável `let` dentro dele. Tente exibir essa variável fora do bloco (comente a linha que causa erro).
if (true) {
    let idade = 20
}
console.log(idade);
// 6. Tente redeclarar uma variável usando `var` no mesmo escopo. Faça o mesmo com `let` e observe o erro.

// 7. Declare uma variável com `const` que contém um objeto com duas propriedades. Altere uma dessas propriedades e exiba o objeto.

// 8. Declare uma variável com `let` sem inicializá-la. Depois atribua um valor e exiba.

// 9. Demonstre hoisting declarando uma variável com `var` depois de usá-la (exiba antes da declaração).

// 10. Crie uma função que declare uma variável `var` dentro dela e tente acessar essa variável fora da função (explique o resultado).
