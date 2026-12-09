
/*
let tabla = [
    [1, 2, 3],
    [4, 5, 6]
];

for (let fila of tabla) {
    for (let valor of fila) {
        console.log(valor)
    }
}
    */

//ARRAY apres e impares
/*
let numeros = [1, 2, 3, 4, 5, 6];

let pares = numeros.filter(valor => valor % 2 === 0);
let impares = numeros.filter(valor => valor % 2 === 1);

console.log(pares);
console.log(impares);
*/

let numeros = [1, 2, 3, 4, 5, 6];
let pares = [];
let impares =[];

for (let numerito of numeros) {
    if (numerito % 2 === 0) {
    pares.push(numerito);
    }

    else if (numerito % 2 === 1) {
    impares.push(numerito);
    }
}

console.log (pares);
console.log (impares);







/*codigo de google
let numeros =;

// Si el resto de dividir entre 2 es 0, es par
let pares = numeros.filter(num => num % 2 === 0);

// Si el resto de dividir entre 2 no es 0, es impar
let impares = numeros.filter(num => num % 2 !== 0);

console.log("Pares:", pares);     // [2, 4, 6]
console.log("Impares:", impares); // [1, 3, 5]
*/
