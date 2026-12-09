/*VERSION RAFA*/

//FUNCION VALIDAR NOTA
function validar(nota){

    if (nota < 0 || nota > 10){

        alert("Nota no valida.")

        return "false"
    }
}


//FUNCION NOTA MEDIA
function notaMedia (a, b ,c){

    a = Number(prompt("Primera nota:"))
    b = Number(prompt("Segunda nota:"))
    c = Number(prompt("Tercera nota:"))

    if(validar(a) === "false" || validar(b) === "false" || validar(c) ==="false"){

        return
    }

    /* Anterio codigo 
    let total = (a + b + c)/3*/

    let total = Number(((a + b + c) / 3).toFixed(1)); // Ahora sí es el NÚMERO 8.7


    if(total >=9){

        alert("La nota final del alumno es: " + total + ". Tiene un sobresaliente.")
    }

    else if(total >=7){

        alert("La nota final del alumno es: " + total + ". Tiene un notable.")
    }

    else if(total >= 6){

        alert("La nota final del alumno es: " + total + ". Tiene un bien.")
    }

    else if(total >= 5){

        alert("La nota final del alumno es: " + total + ". Tiene un suficiente.")
    }

    else{

        alert("La nota final del alumno es: " + total + ". Esta suspenso.")
    }

}



notaMedia()