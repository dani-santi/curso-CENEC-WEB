// Creamos un array global para almacenar los productos
let productos = [];

// Realizamos la petición a la API
fetch("https://dummyjson.com/products?limit=9")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    productos = datos.products; // Guardo el array de productos en la variable global productos
    crearTarjetas(productos); // Llamo a la función para crear las tarjetas de productos
  });


function crearTarjetas(lista) {
  const contenedor = document.getElementById("rejilla-productos");
  /*if(!contenedor) return; //para que no de error*/ 
  // Eliminamos las tarjetas anteriores 
  contenedor.innerHTML=""; 

  for (let producto of lista) {

    // Creo la tarjeta del producto
    let tarjeta = document.createElement("article"); // ficha principal
    tarjeta.classList.add("tarjeta-producto");
    contenedor.appendChild(tarjeta);

    // Creo la imagen del producto
    let cajaImagen = document.createElement("div"); // bloque imagen
    cajaImagen.classList.add("tarjeta-imagen");
    tarjeta.appendChild(cajaImagen); // <-- corregido: va dentro de tarjeta

    let imagen = document.createElement("img");
    imagen.src = `https://picsum.photos/800/600?random=${producto.id}`;
    cajaImagen.appendChild(imagen);

    // Ahora creamos el div con la información del producto
    let cajaInfo = document.createElement("div"); // bloque info
    cajaInfo.classList.add("tarjeta-info");
    tarjeta.appendChild(cajaInfo);

    //Creamos el h3 con el nombre del producto
    let titulo = document.createElement("h3");
    titulo.classList.add("titulo-producto");
    titulo.textContent = producto.title;
    cajaInfo.appendChild(titulo);

     // Creamos el párrafo con la descripción del producto
    let descripcion = document.createElement("p");
    descripcion.classList.add("descripcion");
    descripcion.textContent = producto.description;
    cajaInfo.appendChild(descripcion); // <-- corregido: en español igual que la variable

     // Creamos el div qque contendrá Precio y Comprar
    let pieTarjeta = document.createElement("div");
    pieTarjeta.classList.add("tarjeta-pie");
    cajaInfo.appendChild(pieTarjeta);

     // Creamos el span para el precio
    let precio = document.createElement("span");
    precio.classList.add("precio");
    precio.textContent = `${producto.price} €`;
    pieTarjeta.appendChild(precio);

    //creamos el botón de comprar-añadir al carrito
    let boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("boton-anadir");
    boton.textContent="Añadir al carrito";
    pieTarjeta.appendChild(boton);

  }
}

//BUSCADOR
let buscador = document.getElementById("buscador");

buscador.addEventListener("input", function () {
    let busqueda = buscador.value.toLowerCase();

    //filtrar los productos de busqueda
    let productosFiltrados = productos.filter(producto => 
        producto.title.toLowerCase().includes(busqueda))
    
    // Llamo a la funcion que crea las tarjetas con los productos filtrados
    crearTarjetas(productosFiltrados);
})