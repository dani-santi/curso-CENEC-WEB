

let colores = ["rojo", "verde", "azul"];

/*
console.log(colores[0]);
console.log(colores[1]);
console.log(colores[2]);
console.log(colores[5]);

let ultimo = colores[colores.length -1];
console.log(ultimo);

*/
//recorrer array
/*
for (let i = 0; i < colores.length; i ++) {
    console.log(colores[i]);
}
*/

//cambiar elementos
/*
let numeros = [10, 20, 30];
numeros[0] = 999;

console.log(numeros);
*/
/*
let alumnos = ["Ana", "Luis", "María", "Carlos"]; //array de alumnos

console.log("Numero de alumnos: " + alumnos.length); //numero de alumnos
console.log("primero: " , alumnos[0]); //mostrar primero
console.log("Mostrar el último: " + alumnos[alumnos.length -1]); //mostramos el ultimo
console.log(alumnos [1] = "Lucía");
console.log("lista actualizada: " + alumnos);
*/
/*
let datos = [1, 2, 3, 4, 5];
datos.length = 3; //recortar array
console.log (datos);
*/
/*
let letras = ["a", "b", "c"];
letras[letras.length] = "d";
console.log(letras);
*/

/*
let inventario = ["pan", "leche", "huevos"];
console.log("Inventario inicial: " + inventario);

inventario[1] = "queso"; //cambiar un producto
console.log("inventario actualizado; " + inventario);

inventario[inventario.length] = "yogurt"; //añadir un elemento al final
console.log("con producto nuevo: " + inventario);

// version dani delete inventario[inventario.length -1];
delete inventario[0]; //elimiar el primero
console.log("inventario con hueco: " + inventario)

console.log("total de posiciones: " + inventario.length);

*/
/*
let frutas = ["manzana", "pera", "kiwi"]; //se muestra posicion y nombre de la fruta

 for(let i = 0; i < frutas.length; i ++) {
    console.log("fruta en posicion " + i + ":" + frutas [i]);
 }


//let frutas = ["manzana", "pera", "kiwi"]; //solo muestra valores, no los indices
for (fruta of frutas) {
    console.log(fruta);
}

for (let i in frutas) {
    console.log("indice-posicion: " + i + " -valor: " + frutas[i]);
}
*/

/* codigo DANI
let nota1 = Number(prompt("nota 1"));
let nota2 = Number(prompt("nota 2"));
let nota3 = Number(prompt("nota 3"));

let notas = [nota1, nota2, nota3];
let suma = 0;

for (let i = 0; i < notas.length; i++) {
   // alert("Nota  " + (i +1) + " es: " + notas[i]);
    suma += notas[i];
}

let media = suma / notas.length;
alert("la nota media es: "+ media);
*/

//codigo GOOGLE
/*let nota1 = Number(prompt("nota 1"));
let nota2 = Number(prompt("nota 2"));
let nota3 = Number(prompt("nota 3"));

let notas = [nota1, nota2, nota3];
let suma = 0;

for (let i = 0; i < notas.length; i++) {
  alert("Nota  " + (i + 1) + " es: " + notas[i]);
  suma += notas[i];
}

let media = suma / notas.length;
alert("La nota media es: " + media);
*/

let notas = [7, 8, 5, 9, 6];
let suma = 0;

// Recorrer todas las notas
for (let i = 0; i < notas.length; i++) {
  console.log("Nota", i + 1, ":", notas[i]);
  suma += notas[i];
}

// Calcular media
let media = suma / notas.length;
console.log("La media es:", media);

