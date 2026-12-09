

/*let nota = prompt("cual es tu nota:");

nota = Number(nota);

if (nota < 5 ) {
    alert("suspenso");
}

else if (nota < 6 ) {
    alert("suficiente")
}

else if (nota < 7) {
    alert("bien");
}

else if (nota < 9) {
    alert ("notable")
}

else {
    alert("sobresaliente")
}
*/

/*CANCELAR EN EL PROMPT
let color = prompt("¿Cuál es tu color favorito?");
if (color === null) {
  alert("Has cancelado la pregunta.");
} else {
  alert("Tu color favorito es " + color);
}
*/

/*CONFIRM
let respuesta = confirm("¿Quieres continuar con el ejercicio?");

if (respuesta) {
  alert("¡Genial! Seguimos adelante.");
} else {
  alert("Has decidido detenerte.");
}
*/

let nombre = prompt("Cual es tu nombre");
let edad = prompt("¿Cual es tu edad?");

if (edad <= 18) {
    alert(nombre + " eres menor de edad, tienes "+ edad + " anos");
}

else {
    alert(nombre + " eres mayor de edad");
}
