
/*CREAR UN JUEGO RN QUE EL USUARIO TENHA QUE ADIVINAR UN MUERO SECRETO
EL PROGRAMA INDICARÁ SEL NUMERO ES MAYOR O MENOR*/
let secreto = 56;
let consulta ="";

do {
    consulta =Number (prompt("adivina el numero del 1 al 100"));
    if(consulta === secreto) {
        alert("has acertado");

        break
    }

    if(consulta > secreto) {
        alert("el numero es menor");
    }

    if(consulta < secreto) {
        alert("el numero es mayor");
    }
} while (consulta !== secreto);
