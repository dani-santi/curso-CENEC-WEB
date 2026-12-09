
/*version Paco*/
function validarNota(nota) {

  if(nota < 0 || nota > 10){

    alert("Nota no válida")

    return "no válida";

  }
}

function calculaMedia(n1, n2, n3){
  return (n1 + n2 + n3)/3;
}

function darCalificacion(nota){
   let calificacion = "";

  if(nota < 5){
    calificacion = "Suspenso"
  }

  else if(nota < 6){
    calificacion = "Suficiente"
  }

  else if( nota < 7){
    calificacion = "Bien"
  }

  else if(nota < 9){
    calificacion = "Notable"
  }

  else{
    calificacion = "Sobresaliente"
  }

  return calificacion;
}


function evaluarAlumno(n1, n2, n3){

  // validar las notas
  if(validarNota(n1) === "no válida" ||  validarNota(n2) === "no válida" ||  validarNota(n3) === "no válida"){

    return
  }


  // calcular la media
  let notaMedia = calculaMedia(n1, n2, n3);

  // calcular la calificacion 
  mi_calificacion = darCalificacion(notaMedia)

  // imprimir el resultado
  console.log("Tu nota media es " + notaMedia + " y tu calificacion es " + mi_calificacion);

}


evaluarAlumno(5, 5, 5);
//evaluarAlumno(-7, 42, 8);