
/*
let frutas = ["manzana", "pera"];
frutas.push("naranjas");
console.log(frutas);
*/
/*
let frutas = ["manzana", "pera"];

frutas.push("naranjas"); //añade al final

let frutaEliminada = frutas.pop(); //elimina el ultimo y se puede guardar en variabe
console.log(frutaEliminada);

frutas.unshift("kiwi");//lo coloca el primero
console.log(frutas); // ["kiwi", "manzana", "pera"]

let primera = frutas.shift(); //wlimina el primero
console.log(frutas); // ["manzana", "pera"]
console.log(primera); // "kiwi"


let colores = ["rojo", "azul"];

colores.push("naranja", "amarillo");
console.log(colores);

colores.pop();
console.log(colores);

colores.unshift("verde");
console.log(colores);

colores.shift();
console.log(colores);
*/
/*El reto: Buscar invitados en una lista
Imagina que tienes esta lista de invitados:
Haz estas tres comprobaciones en tu editor y muéstralas con console.log:

    Busca la posición de "Marta".

    Busca la posición de "Luis" (fíjate en qué índice te devuelve cuando está repetido).

    Busca la posición de "Carlos" (que no está en la lista).
*/

/*let invitados = ["Ana", "Luis", "Marta", "Luis", "Sofía"];

invitados.indexOf("Marta");
console.log(invitados.indexOf("Marta"));

invitados.indexOf("Luis");
console.log(invitados.indexOf("Luis"));

invitados.indexOf("Carlos");
console.log(invitados.indexOf("Carlos"));
*/

/*
let numeros = [10, 20, 30, 20];
console.log(numeros.includes(20)); // true
console.log(numeros.includes(99)); // false

/*METODO SPLICE
let tareas = ["despertar", "desayunar", "estudiar", "descansar"];

// 1. Borrar: empezamos en el índice 2 ("estudiar") y borramos 1 elemento
tareas.splice(2, 1);
console.log(tareas); // ["despertar", "desayunar", "descansar"]

// 2. Insertar sin borrar: empezamos en el índice 2, borramos 0 y añadimos "practicar JS"
tareas.splice(2, 0, "practicar JS");
console.log(tareas); // ["despertar", "desayunar", "practicar JS", "descansar"]
*/

//Metodo FOREACH()
let alumnos = ["Ana", "Luis", "María", "Carlos"];

alumnos.forEach(function (alumno) {
  console.log("Hola, " + alumno);
});
