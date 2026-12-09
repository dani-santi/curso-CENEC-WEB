let series = [];

let generos = [];

let favoritos = [];

let vistaActual = "catalogo"; // catalogo o favoritos

let filtro_generos = document.getElementById("generos");

let filtro_rating = document.getElementById("rating");

let buscador = document.getElementById("buscador");

let siguiente = document.getElementById("siguiente");

let anterior = document.getElementById("anterior");

let contador_favoritos = document.getElementById("counter");

let abrir_favoritos = document.getElementById("abrir-favoritos")

let ver_catalogo = document.getElementById("ver-catalogo");

let titulo_catalogo = document.getElementById("titulo_catalogo");

let pagina = 0; // pagina actual

const limite = 16; // numero de series por pagina

let inicio = pagina * limite;

let fin = inicio + limite;


// Realizamos la petición a la API
fetch("https://api.tvmaze.com/shows?page=0")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    series = datos; // Guardo el array de series en la variable global series

    //crearTarjetas(series);

   
    mostrarPagina();

    obtenerGeneros(series);

    construir_filtro_generos(generos);
  });

// Buscamos todos los géneros de las peliculas
function obtenerGeneros(lista) {
  for (let serie of lista) {
    for (let genero of serie.genres) {
      if (!generos.includes(genero)) {
        // Está el género dentro del array de géneros????

        generos.push(genero);
      }
    }
  }

  generos.sort();
}

// COnstruimos el filtro de generos
function construir_filtro_generos(lista) {
  for (let genero of lista) {
    let item = document.createElement("option");

    item.value = genero;

    item.textContent = genero;

    filtro_generos.appendChild(item);
  }
}

// Crear tarjetas de series
function crearTarjetas(lista) {

  let contenedor = document.getElementById("catalogo");

  contenedor.innerHTML = "";


    // Si favoritos está vacia

    if (lista.length === 0) {

    let mensaje = document.createElement("p");

    mensaje.classList.add("catalogo-vacio");

    if (vistaActual === "favoritos") {

        mensaje.textContent = "Todavía no tienes series favoritas";

    } else {

        mensaje.textContent = "No se han encontrado series";

    }

    contenedor.appendChild(mensaje);

    document.getElementById("contador-series").textContent = "0 series";

    return;

}


  let contador = document.getElementById("contador-series");
  contador.textContent = lista.length + " series";

  for (let serie of lista) {
    // Creamos el article
    let tarjeta = document.createElement("article");
    tarjeta.classList.add("series-card");
    tarjeta.dataset.id = serie.id;
    contenedor.appendChild(tarjeta);

    // Creamos poster-wrap
    let poster_wrap = document.createElement("div");
    poster_wrap.classList.add("poster-wrap");
    tarjeta.appendChild(poster_wrap);

    // Creamos la imagen
    let imagen = document.createElement("img");
    imagen.classList.add("series-image");
    imagen.src = serie.image.medium;
    imagen.alt = serie.name;
    poster_wrap.appendChild(imagen);

    // Spam del rating
    let rating = document.createElement("span");
    rating.classList.add("series-rating");
    rating.textContent = "★ " + serie.rating.average;
    poster_wrap.appendChild(rating);

    // Boton de agregar a Favoritos
    let boton_favoritos = document.createElement("button");
    boton_favoritos.classList.add("favorite-button");


    // Está la serie dentro de favoritos
    let encontrada = favoritos.find(elemento => elemento.id === serie.id);

    if (encontrada) {

        boton_favoritos.textContent = "♥";

        boton_favoritos.classList.add("activo");

    } else {

        boton_favoritos.textContent = "♡";

    }

    poster_wrap.appendChild(boton_favoritos);

    boton_favoritos.addEventListener("click", function () {

      
        alternarFavorito(serie);

        let encontrada = favoritos.find((elemento) => elemento.id === serie.id); // La serie que estoy pulsando está en favoritos????

        if (encontrada) {

            boton_favoritos.textContent = "♥";

            boton_favoritos.classList.add("activo");

        } 
        
        else {

            boton_favoritos.textContent = "♡";

            boton_favoritos.classList.remove("activo");

        }
    });

    //Div info
    let info = document.createElement("div");
    info.classList.add("series-info");
    tarjeta.appendChild(info);

    // P con los géneros
    let generos = document.createElement("p");
    generos.classList.add("series-genres");
    generos.textContent = serie.genres.join(" · ");
    info.appendChild(generos);

    // H3 con el titulo
    let titulo = document.createElement("h3");
    titulo.classList.add("series-title");
    titulo.textContent = serie.name;
    info.appendChild(titulo);

    // P con los meta
    let meta = document.createElement("p");
    meta.classList.add("series-meta");

    let anno = serie.premiered.substring(0, 4);
    meta.innerHTML =
      anno +
      " <span>·</span> " +
      serie.averageRuntime +
      " min <span>·</span> " +
      serie.status;
    info.appendChild(meta);

    // p con la descripcion
    let descripcion = document.createElement("p");
    descripcion.classList.add("series-description");
    descripcion.style.display = "none";
    descripcion.innerHTML = serie.summary;
    info.appendChild(descripcion);

    // Boton de ver detalles
    let boton_detalles = document.createElement("button");
    boton_detalles.classList.add("primary-button");
    boton_detalles.classList.add("ver-detalles");
    boton_detalles.innerHTML = "Ver detalles <span aria-hidden='true'>→</span>";
    info.appendChild(boton_detalles);

    boton_detalles.addEventListener("click", () => {
      if (descripcion.style.display === "none") {
        descripcion.style.display = "block";
        boton_detalles.textContent = "Ocultar detalles";
      } else {
        descripcion.style.display = "none";
        boton_detalles.textContent = "Ver detalles";
      }
    });
  }
}

// Mostrar página

function mostrarPagina() {

    let lista = obtenerListaActual();
 

    let inicio = pagina * limite; // pagina =  0 inicio = 0

    let fin = inicio + limite; // fin = 20

    let resultado = lista.slice(inicio, fin); // empieza en el elemento de indice inicio (incluido) y llega hasta el indice fin (no incluido)

    crearTarjetas(resultado);


    let totalPaginas = Math.ceil(lista.length / limite);

    if (lista.length === 0) {

        document.getElementById("pagina-actual").textContent = "Sin resultados";

    } else {

        document.getElementById("pagina-actual").textContent = "Página " + (pagina + 1) + " de " + totalPaginas;

    }

    if (pagina === 0) {

            anterior.disabled = true;

    } 

    else {

        anterior.disabled = false;

    }

    if (pagina >= totalPaginas - 1) {

        siguiente.disabled = true;

    } 
  
    else {

        siguiente.disabled = false;

    }




}

// Funcion que agrega o quita serie a favoritos
function alternarFavorito(serie) {
  
    let encontrada = favoritos.find((elemento) => elemento.id === serie.id); // está mi serie en favoritos???

  if (encontrada) {
    favoritos = favoritos.filter((elemento) => elemento.id !== serie.id); // la saco de favoritos
  } else {
    favoritos.push(serie);
  }

  if (vistaActual === "favoritos") {

        mostrarPagina();

    }

  actualizarContadorFavoritos();

}

// Funcion que actualiza el contador de favoritos
function actualizarContadorFavoritos() {

    document.getElementById("contador-favoritos").textContent = favoritos.length;

}

function obtenerListaActual() {

    if (vistaActual === "favoritos") {

        return favoritos;

    } else {

        return series;

    }

}

// Buscador de series

buscador.addEventListener("input", function () {
  let busqueda = buscador.value.toLowerCase();

  // Filtrar los productos según la búsqueda

  let series_buscadas = series.filter((serie) => serie.name.toLowerCase().includes(busqueda), );

  // Llamo a la funcion que crea las tarjetas con los productos filtrados

  crearTarjetas(series_buscadas);
});

//Filtro por géneros

filtro_generos.addEventListener("change", () => {
  let genero_seleccionado = filtro_generos.value;

  let series_por_genero = [];

  if (genero_seleccionado === "") {
    series_por_genero = series;
  } else {
    series_por_genero = series.filter((serie) => serie.genres.includes(genero_seleccionado),
    );
  }

  crearTarjetas(series_por_genero);
});

// Filtrado por rating

filtro_rating.addEventListener("change", () => {
  let series_rating = [];

  let rating_seleccionado = filtro_rating.value;

  if (rating_seleccionado === "") {
    series_rating = series;
  } else {
    series_rating = series.filter( (serie) => serie.rating.average >= rating_seleccionado,
    );
  }

  crearTarjetas(series_rating);
});

// Boton siguiente del paginador

siguiente.addEventListener("click", function () {
  pagina++;

  mostrarPagina();
});

// Boton anterior del paginador

anterior.addEventListener("click", function () {
  if (pagina > 0) {
    pagina--;

    mostrarPagina();
  }
});


// Boton de abrir favoritos

abrir_favoritos.addEventListener("click", function() {

    vistaActual = "favoritos";

    titulo_catalogo.textContent = "Mis Favoritos";

    pagina = 0;

    mostrarPagina();

});

// Boton de ver catálogo

ver_catalogo.addEventListener("click", () => {

        //evento.preventDefault();

    vistaActual = "catalogo";

    titulo_catalogo.textContent = "Explora el catálogo";

    pagina = 0;

    mostrarPagina();

})