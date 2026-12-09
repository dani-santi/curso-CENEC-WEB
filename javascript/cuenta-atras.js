
/*
// iniciamos la variable fuera del bucle
let cuentaAtras = 10

// mientras la cuenta atrás sea mayor que 0
while (cuentaAtras > 0) {
  // mostramos el valor de la cuenta atrás en cada iteración
  console.log(cuentaAtras)
  // restamos 1 a la cuenta atrás
  cuentaAtras = cuentaAtras - 1
}

console.log('¡Despegue! 🚀')
*/


let numeros = prompt("escribe un numero del 1-10");
while (numeros >= 1 && numeros <= 10)  {

  numeros = numeros -1
  console.log(numeros);
  // alert(numeros); en cada alert sale la cuenta atras

}


/*function tabla(){  
  
  var num=prompt("introduce un numero");
    for (i=1;i<11;i++) {
    
    resultado=num*i
    document.write("el resultado es "+num+" por "+i+" es "+resultado);
    document.write("<br />");
    } 
  }
 */ 

 /*

  function tablaMultiplicar() {
  let numero = prompt("Escribe un numero 1-10");

  // Quitamos el ';' y abrimos llaves { } para meter lo que queremos repetir
  for (let i = 1; i < 11; i++) {
    let resultado = numero * i; // Calculamos dentro de cada vuelta
    console.log(numero + " x " + i + " = " + resultado); // Usamos 'resultado'
  }
}

tablaMultiplicar();
*/

/*
function tablalMultiplicar () {
  let numero = Number(prompt("escribe un numero 1-10"));

  if (numero >= 1 && numero <= 10 ) {

  
  for(let i= 1; i <=10 ; i++) {
    let resultado = numero * i;
    console.log(numero + " x "+ i + " = "+ resultado);
  }
  
} else {
    alert("Error");
  }

}

tablalMultiplicar();
*/