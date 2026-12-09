
//let notas = [7, 4, 6,9, 5, 3, 10, 2];

//nota media
/*
let suma = 0;
for (let nota of notas) {
    suma= suma + nota;
}

let media = suma / notas.length;
console.log("la notas media es: " + media);
*/

/*
//aprobados y suspensos
// Filtra las notas mayores o iguales a 5
let aprobados = notas.filter(nota => nota >= 5);

// Filtra las notas menores que 5
let suspensos = notas.filter(nota => nota < 5);

console.log("Aprobados:", aprobados); // [7, 6, 9, 5, 10]
console.log("Suspensos:", suspensos); // [4, 3, 2]
*/


//Menu añadir -  buscar -  listar

//Agenda con nombre, telefono, email

//definir nuestro array

// Definir nuestros arrays (todos en plural para no confundirlos)
// Ejecuta esta aplicación por separado. Cada posición representa un contacto.
const nombres = [];
const telefonos = [];
const emails = [];

function pedirTexto(mensaje) {
  const entrada = prompt(mensaje);
  if (entrada === null) return null;
  const texto = entrada.trim();
  if (texto === "") { alert("El dato no puede estar vacío."); return null; }
  return texto;
}

function telefonoValido(telefono) {
  if (telefono.length !== 9) return false;
  for (const caracter of telefono) {
    if (caracter < "0" || caracter > "9") return false;
  }
  return true;
}

function emailBasicoValido(email) {
  // Regla de esta práctica: un @, texto a ambos lados y punto en el dominio.
  // No comprueba todos los formatos posibles ni que el buzón exista.
  const arroba = email.indexOf("@");
  const punto = email.lastIndexOf(".");
  return !email.includes(" ") && arroba > 0 &&
    arroba === email.lastIndexOf("@") && punto > arroba + 1 &&
    punto < email.length - 1;
}

function anadir() {
  const nombre = pedirTexto("Nombre y apellidos:");
  if (nombre === null) return;
  const telefono = pedirTexto("Teléfono: 9 cifras, sin espacios ni prefijo.");
  if (telefono === null) return;
  if (!telefonoValido(telefono)) return alert("Escribe exactamente 9 cifras.");
  const entradaEmail = pedirTexto("Email:");
  if (entradaEmail === null) return;
  const email = entradaEmail.toLowerCase();
  if (!emailBasicoValido(email)) return alert("El email no cumple la regla básica.");
  for (let i = 0; i < nombres.length; i++) {
    if (telefonos[i] === telefono || emails[i] === email) {
      return alert("Ya existe un contacto con ese teléfono o email.");
    }
  }
  // Añadimos los tres datos juntos para conservar su correspondencia.
  nombres.push(nombre);
  telefonos.push(telefono);
  emails.push(email);
  alert("Contacto añadido.");
}

function linea(i) {
  return nombres[i] + " · " + telefonos[i] + " · " + emails[i] + "\n";
}

function buscar() {
  const texto = pedirTexto("Parte del nombre o de los apellidos:");
  if (texto === null) return;
  const consulta = texto.toLowerCase();
  let salida = "";
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i].toLowerCase().includes(consulta)) salida += linea(i);
  }
  alert(salida || "No hay coincidencias.");
}

function listar() {
  const indices = [];
  for (let i = 0; i < nombres.length; i++) indices.push(i);
  // Ordenamos posiciones, no los nombres: los arrays originales siguen unidos.
  for (let i = 0; i < indices.length - 1; i++) {
    for (let j = i + 1; j < indices.length; j++) {
      // localeCompare devuelve un positivo si el primer nombre va después en español.
      if (nombres[indices[i]].toLowerCase().localeCompare(nombres[indices[j]].toLowerCase(), "es") > 0) {
        const temporal = indices[i];
        indices[i] = indices[j];
        indices[j] = temporal;
      }
    }
  }
  let salida = "";
  for (const i of indices) salida += linea(i);
  alert(salida || "La agenda está vacía.");
}

let opcion;
do {
  opcion = prompt("CONTACTOS\n1. Añadir\n2. Buscar\n3. Listar alfabéticamente\n0. Salir");
  if (opcion === "1") anadir();
  else if (opcion === "2") buscar();
  else if (opcion === "3") listar();
  else if (opcion !== "0" && opcion !== null) alert("Opción no válida.");
} while (opcion !== "0" && opcion !== null);
