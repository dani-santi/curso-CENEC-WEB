

//crea un objeto videojuegos => titulo, genero, precio

// Pedir por teclado los valores de un videojuego

//el videojuego.......del genero......precio..€


let videojuego = {}
videojuego.nombre = prompt("nombre del videojuego");
videojuego.genero = prompt("genero del videojuego");
videojuego.precio = prompt("precio del videojuego: ");


console.log(videojuego.nombre + "  " 
    + videojuego.genero + " " 
    + videojuego.precio + 
    " €");