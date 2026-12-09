
//calcular la media independientemente del array
let notas = [7, 8, 5, 9, 6]
/*
Codigo de ggogle:

let suma = 0;

for (let nota of notas) {
  suma += nota;
}

let media = suma / notas.length;

console.log("la nota media es; " + media);
*/

//CODIGO PACO
//let notas = [7, 8, 5, 9, 6];

//la media se calcula sumando todas las notas y dividirla por el numero de notas
//calcular la suma

let suma = 0;

for (let nota of notas) {
    suma = suma + nota;
}

let numeroNotas = notas.length;

let notaMedia = suma / numeroNotas;

alert ("la nota media es: " + notaMedia);
//console.log ("la nota media es: " + notaMedia)