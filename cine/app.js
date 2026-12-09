
//creamos array
let series = [];

let categorias = [];

let generos = [];

let seriesPorGeneros = []; // Guardamos aquí las series filtradas por género

let seriesRating = []; // Guardamos aquí las series filtradas por rating mínimo

let favoritos = [];

let vistaActual = "catalogo" //catalogo o favoritos

let filtroGeneros = document.getElementById("generos");

let filtroRating = document.getElementById("rating");

let buscador = document.getElementById("buscador");

let siguiente = document.getElementById("siguiente"); //boton paginador SIGUIENTE

let anterior = document.getElementById("anterior"); //boton paginador ANTERIOR

let abrirfavoritos  = document.getElementById("abrir-favoritos");

let verCatalogo = document.getElementById("ver-catalogo");

let tituloCatalogo = document.getElementById("titulo-catalogo");

let pagina = 0; //pagina actual

const limite = 12 //numero de series por pagina

let inicio = pagina * limite;

let fin = inicio * limite;

let totalPaginas;



// Realizamos la petición a la API
fetch("https://api.tvmaze.com/shows?page=0")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    series = datos; // Guardo el array de productos en la variable global productos

    totalPaginas = Math.ceil(series.length / limite);

    //crearTarjetas(series); // Llamo a la función para crear las tarjetas de productos
    mostrarpagina(series); //sustituimos  crearTarjet(series) por mostraPaginas(series) para el páginador 1- 12

    obtenerGeneros(series);

    construirFiltroGeneros(generos);

  });

  fetch("https://api.tvmaze.com/shows?page=0")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    categorias = datos; //guardo el array de gategorias en la varibale categorias
  });

//funcion crear tarjeta
  function crearTarjetas(lista) {

    let contenedor=document.getElementById("catalogo");
    // Eliminamos las tarjetas anteriores
    contenedor.innerHTML = "";

    //si favoritos está vacío
    if (lista.length === 0) {

      let mensaje= document.createElement("p"); //para mostrar mensaje en favoritos que NO HAY RESULTADOS
      mensaje.classList.add("eyebrow" , "catalogo-vacio");

      if (vistaActual === "favoritos") {
        mensaje.textContent = "Todavía no tienes series en favoritos";
      }

      else {
        mensaje.textContent="No se han encontrado series";
      }

      contenedor.appendChild(mensaje);

      document.getElementById("contador-series").textContent = "0 series";

      return;
    }

    //lo hemos comentado porque daba conflicto con crear p´ginas-solo mostraba 12, en vez de el total
    /*let contador = document.getElementById("contador-series");  //para mostrar cuantas series hay al buscar
    contador.textContent = lista.length + " series";*/
  
    for (let serie of lista) {

      // creamos article
      let tarjeta = document.createElement("article");
      tarjeta.classList.add("series-card");
      tarjeta.dataset.id = serie.id;
      contenedor.appendChild(tarjeta);

      // creamos poster-grad
      let posterWrap = document.createElement("div");
      posterWrap.classList.add("poster-wrap");
      tarjeta.appendChild(posterWrap);

      // creamos imagen-caratula
      let imagen = document.createElement("img");
      imagen.classList.add("series-image");
      imagen.src = serie.image.medium; //si ponemos .image.original se vera con mas definicion
      imagen.alt = serie.name;
      posterWrap.appendChild(imagen);

      // span del rating - valoraciones
      let rating = document.createElement("span");
      rating.classList.add("series-rating");
      rating.textContent=" ★ " + serie.rating.average;
      posterWrap.appendChild(rating);

      // boton agregar a favoritos
      let botonFavoritos = document.createElement("button");
      botonFavoritos.classList.add("favorite-button");
      // añadimos la funcion alternar favoritos botonFavoritos.textContent=" ♡ ";
      //para cuando activemos favoritos a una pagina y avanzar, al volver siga apareciendo como favorito
      //repetimos el código de añadir a favoritos
      let encontrada = favoritos.find((elemento) => elemento.id === serie.id);
        
        if (encontrada) {
          botonFavoritos.textContent = "♥";
          botonFavoritos.classList.add("activo");
        }

        else {
          botonFavoritos.textContent = "♡";
          botonFavoritos.classList.remove("activo");
        }
      posterWrap.appendChild(botonFavoritos);


      botonFavoritos.addEventListener("click", function () {
        alternarFavorito(serie);

        let encontrada = favoritos.find((elemento) => elemento.id === serie.id);
        
        if (encontrada) {
          botonFavoritos.textContent = "♥";
          botonFavoritos.classList.add("activo");
        }

        else {
          botonFavoritos.textContent = "♡";
          botonFavoritos.classList.remove("activo");
        }
        
      })


      // div de info
      let info = document.createElement("div");
      info.classList.add("series-info");
      tarjeta.appendChild(info);

      // p con los generos - categorias
      let generos = document.createElement("p");
      generos.classList.add("series-genres");
      generos.textContent = serie.genres.join("  -  ");
      info.appendChild(generos);

      // H3 con titulo
      let titulo = document.createElement("h3");
      titulo.classList.add("series-title");
      titulo.textContent = serie.name;
      info.appendChild(titulo);

      // p de los meta
      let meta = document.createElement("p");
      meta.classList.add("series-meta");

      let annio = serie.premiered.substring(0, 4);
      meta.innerHTML= annio + "<span>.</span>" + serie.averageRuntime +  " min <span>·</span> " + serie.status;
      info.appendChild(meta);

      //descripcion
      let descripcion = document.createElement("p");
      descripcion.classList.add("series-description");

      descripcion.classList.add("parrafo-limitado");
      descripcion.innerHTML = serie.summary;
      info.appendChild(descripcion);

      // Prueba con boton leer mas
      let leerMas = document.createElement("button");
      leerMas.classList.add("primary-button" , "ver-detalle");
      leerMas.textContent="Detalle → Leer más";
      info.appendChild(leerMas);

      leerMas.addEventListener("click", function() {
        //comprobamos que el parrafo tiene la clase parrafo-limitado (la hemos creado nosotros)
        if (descripcion.classList.contains("parrafo-limitado")) { 
           
           //si la tiene, se la quitamos, mostramos todo el texto
          leerMas.textContent="Ocultar";
          descripcion.classList.remove("parrafo-limitado");
        }

        //si NO la tiene, se la volvemos a poner, ocultando el parrafo entero
        else {
          descripcion.classList.add("parrafo-limitado"); 
          leerMas.textContent="Detalle → Leer más"
        }

      }) //fin prueba leer mas      
    }
    
}


//funcion mostrar página
function mostrarpagina(listaPersonalizada) {

  let lista; //creamos una variable sin asignar

  // Si le pasamos una lista (por ejemplo al filtrar por género), usamos esa;
  // si no, usamos la lista actual (catálogo o favoritos)
  if (listaPersonalizada) {
    lista = listaPersonalizada;
  
  } else {
    lista = obtenerListaActual();
  }

  let inicio = pagina * limite; // pagina de inicio = 0
  let fin = inicio + limite // fin 20 series por pagina
  
  // Actualizamos el contador con el total de la lista actual (todo el catálogo o el filtro)
  document.getElementById("contador-series").textContent = lista.length + " series";

  let resultado = lista.slice(inicio, fin); // empieza en el elemento de inico (incluido) y llega al indice fin (no incluido)

  crearTarjetas(resultado);

  //añadido para lista - resultado -total paginas----------------
  let totalPaginas = Math.ceil(lista.length / limite);

    if (lista.length === 0) {
      document.getElementById("pagina-actual").textContent = "Sin resultados";
    }

    else {
      document.getElementById("pagina-actual").textContent = "Página " + (pagina +1) + " de " + totalPaginas;
    }

    if (pagina === 0) { //controles para paginador
      anterior.disabled = true;
    }
    else {
      anterior.disabled = false;
    }


    if (pagina >= totalPaginas -1) {
      siguiente.disabled = true;
    } 
    else {
      siguiente.disabled = false;
    }

}

 //funcion agregar o quita series a favoritos -alternar favoritos
 function alternarFavorito (serie) {

    let encontrada = favoritos.find((elemento) => elemento.id === serie.id); //¿está la serie ya dentro de favoritos?

    if (encontrada) { 
      favoritos = favoritos.filter((elemento) => elemento.id !== serie.id); // la saco de favoritos
      
    } else {

      favoritos.push(serie);
    }

    if (vistaActual === "favoritos") {
      
      mostrarpagina();
    }

    //añadimos la funcion actualizarContadorFavoritos para que se muestre el nuúmero de series
    actualizarContadorFavoritos();
 

}

//funcion actualizar contador de favoritos
function actualizarContadorFavoritos () {
  document.getElementById("contador-favoritos").textContent = favoritos.length;
}

// funcion obtener lista actual
function obtenerListaActual () {

  if (vistaActual === "favoritos") {
    
    return favoritos;
  }

  else {
    
    return series;
  }
}


// funcion buscador de series
buscador.addEventListener("input", function() {
    let busqueda = buscador.value.toLowerCase();

    // Filtrar los productos según la búsqueda
    let seriesBuscadas = series.filter(serie => serie.name.toLowerCase().includes(busqueda));

    // Llamo a la funcion que crea las tarjetas con los productos filtrados
    mostrarpagina(seriesBuscadas);   

});


//funcion obtener géneros - buscamos todos los genereos las series
function obtenerGeneros (lista) {
  
  for (let serie of lista) {    
    for (let genero of serie.genres) {
      
      if (!generos.includes(genero)) { // ¿está el género dentro del array de géneros?        
        generos.push(genero);
      }
    }     
  }
  generos.sort();

}


//funcion construir filtros generos
function construirFiltroGeneros(lista) {
  for (let genero of lista) {

    let item = document.createElement("option");
    item.value = genero;
    item.textContent = genero;
    filtroGeneros.appendChild(item);
  }
}


//filtro por genero
filtroGeneros.addEventListener("change", () => {

  let generoSeleccionado = filtroGeneros.value;

  if (generoSeleccionado === "") {
      seriesPorGeneros = series;
  }

  else {
      seriesPorGeneros = series.filter(serie => serie.genres.includes(generoSeleccionado));
  }

  pagina = 0; // Empezamos siempre en la página 1 al filtrar
  mostrarpagina(seriesPorGeneros); // Mostramos de 12 en 12 con su total de páginas

})


// filtrado por rating-valoraciones
filtroRating.addEventListener("change", () => {

  let seriesRating = [];
  let ratingSeleccionadas = filtroRating.value;

  if (ratingSeleccionadas === "") {
      seriesRating = series;
  }

  else {
       seriesRating = series.filter(serie => serie.rating.average >= ratingSeleccionadas);
  }

  pagina = 0; // Empezamos siempre en la página 1 al filtrar
  mostrarpagina(seriesRating); // Mostramos de 12 en 12 con su total de páginas

})


//boton siguiente paginador
siguiente.addEventListener("click", function () {

  pagina++; // añade 1 pagina
  mostrarpagina(); // al hacer click muestra las series por pagina

})

//boton anterior paginador
anterior.addEventListener("click", function () {
  if (pagina > 0) { //si la página es positiva, lo resta

    pagina--; //si la pagina es positiva (pagina >0 ), lo resta
    mostrarpagina(); // al hacer click muestra las series por pagina

  }
})

// boton abrir favoritos
abrirfavoritos.addEventListener("click", function() {

  vistaActual = "favoritos";

  tituloCatalogo.textContent="Mis favoritos";

  pagina = 0;

  mostrarpagina();

}) 


//boton de ver catalogo
verCatalogo.addEventListener("click", function() {
  
  vistaActual = "catalogo";

  tituloCatalogo.textContent="Explora el catálogo";
  
  pagina = 0;

  mostrarpagina();

})