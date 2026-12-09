
/*let edad = prompt("¿que edad tienes");

if (edad >= 18) {
    alert("eres mayor de edad");
}
else {
    alert ("eres menor, no puedes pasar");
}*/

/*
let edad = prompt("edad");
let tienesCarnet = true;

if (edad >= 18 && tienesCarnet ) {    
    alert("puedes conducir");

} else {
    alert("NO puede conducir");

}
*/
 /*
let edad = prompt("edad");
let tienesCarnet = true;
let puedesConducir = edad >= 18 && tienesCarnet;

if (puedesConducir) {
    alert("puedes conducir");
}
else {
    alert("NO puedes conducir");
}

*/

/*
let numeroDia;

do {

    numeroDia = Number(prompt("Escribe un numero del 1 al 7"));

    switch (numeroDia) {
    case 1:
        alert("es lunes");
        break;
    case 2:
        alert("es martes");
        break;
    case 3:
        alert("es miercoles");
        break;
    case 4:
        alert("es jueves");
        break;
    case 5:
        alert("es viernes");
        break;
    case 6:
        alert("es sabado");
        break;
    case 7:
        alert("es domingo");
        break;

    default:
        alert("numero no valido");
}

}
while (numeroDia < 1 || numeroDia > 7 || isNaN(numeroDia));

*/

let nota = Number(prompt("escribe tu nota"));

switch (true) {
    case nota >= 0 && nota < 5:
        alert("suspenso");
        break;

    case nota >= 5 && nota < 7:
        alert("aprobado");
        break;

    case nota >= 7 && nota < 9:
        alert("notable");
        break;

    case nota >= 9 && nota <= 10:
        alert("sobresaliente");
        break;

    default:
        alert("Nota no valida");

}

