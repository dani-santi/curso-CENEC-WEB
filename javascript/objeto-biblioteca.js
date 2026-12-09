// biblioteca
// libros (titulo, autor, disponible)
// metodo prestar libro (titulo)
// metodo mostrar disponibles / estado

let biblioteca = {
    libros: [
        {titulo: "Titulo1", autor: "Autor1", disponible: false},
        {titulo: "Titulo2", autor: "Autor2", disponible: true},
        {titulo: "Titulo3", autor: "Autor3", disponible: false},
        {titulo: "Titulo4", autor: "Autor4", disponible: true},
        {titulo: "Titulo5", autor: "Autor5", disponible: false},
        {titulo: "Titulo6", autor: "Autor6", disponible: true}
    ],

    mostrarDisponibles() {
        for (let libro of this.libros) {
            if (libro.disponible === true) {
                console.log("Disponible - Libro: " + libro.titulo + " Autor: " + libro.autor);
            } else {
                console.log("Prestado - Libro: " + libro.titulo + " Autor: " + libro.autor);
            }
        }
    },

    libroPrestado(titulo) {
        for (let libro of this.libros) {
            if (titulo === libro.titulo) {
                libro.disponible = false;
                console.log("Prestado ahora: " + libro.titulo + " Autor: " + libro.autor);
            }
        }
    }
};

biblioteca.mostrarDisponibles();
biblioteca.libroPrestado();
//biblioteca.mostrarDisponibles();