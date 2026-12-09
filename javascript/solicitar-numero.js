/*let numero = prompt("escribe un numero");

for (i=0; i < numero; i++ ) {
    numero = numero -1;
}
alert(numero);
*/

let numero = Number(prompt("Escribe un número"));
let resultado = "";

for (let i = numero; i >= 0; i--) {
  resultado =resultado +i + "\n";
}

alert(resultado);
