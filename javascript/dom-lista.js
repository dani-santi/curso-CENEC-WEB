
let lista = document.getElementById("lista");
let boton = document.getElementById("agregar"); //agregamos un boton
let botonBorrar = document.createElement("button");
let contador = 1; //contador para el boton agregar
let contador2 = 1 //contador para el boton borrar

boton.addEventListener("click", () => {
    let nuevo = document.createElement("li");
    nuevo.style.color = "tomato";
    nuevo.textContent ="Elemento " + contador;
    contador++;
    lista.appendChild(nuevo);
})


document.body.appendChild(botonBorrar); //boton borrar creado del parent body
botonBorrar.textContent ="Borrar"; //texto del boton

botonBorrar.addEventListener('click', () => { //escuchador al hacer click
  if (lista.firstChild) { //de la ul los li que se han ido creando con la funcion de AGREGAR
    lista.removeChild(lista.firstChild); //eliminamos el li creado
    contador2 ++;  // para que al borrar li, al añadir li (AGREGAR) empiece por 1
  }
});


/*
Boton borrar Div
let botonBorrar = document.getElementById('btn-borrar');

botonBorrar.addEventListener('click', () => {
   let contenedor = document.getElementById('contenedor-dinamico');
   if (contenedor.firstChild) {
      contenedor.removeChild(contenedor.firstChild);
      contador=0; //para que al borrar div, al añadir empiece por div 1
   }
});

let lista = document.getElementById("lista");
let boton = document.getElementById("agregar");
let contador = 1;

boton.addEventListener("click", () => {
  let nuevo = document.createElement("li");
  nuevo.textContent = "Elemento " + contador;
  contador++;
  lista.appendChild(nuevo);

  // Al hacer clic sobre el elemento, se elimina
  nuevo.addEventListener("click", () => {
    nuevo.remove();
  });
});
*/