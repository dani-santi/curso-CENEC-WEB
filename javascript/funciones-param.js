

/*
function saludar (nombre) {
    nombre = prompt("Escribe tu nombre");
   // alert("hola " + nombre);
   console.log('Hola ' + nombre)
}

saludar();
*/

let numero1 = Number(prompt("escribe un numero"));
let numero2 = Number(prompt("escribe otro numero"));

function multiplicar (a, b) {
    return a * b;
}

let resultado = multiplicar (numero1, numero2);
console.log("el resultado es: " + resultado);