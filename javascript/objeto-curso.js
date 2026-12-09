
// funcion curso listar alumnos
// funcion la nota media

let curso = {
    nombre: "Programacion",
    alumnos: [
        {nombre: "lucia", nota: 8},
        {nombre: "Carlos", nota: 4 },
        {nombre: "Marta", nota: 6 },
        {nombre: "Paco", nota: 7 },
        {nombre: "Pepe", nota: 3 },
        {nombre: "Maria", nota: 8 },
        {nombre: "Ana", nota:  9 },
        {nombre: "David", nota: 2 },
        {nombre: "Berta", nota: 4 }
    ],

    listarAlumnos() {    
    for (let alumno of this.alumnos) {
      console.log("- " + alumno.nombre + ": " + alumno.nota);
    }
  },

  calcularMedia() {
    let suma= 0;
    for (let alumno of this.alumnos) {
        suma = suma + alumno.nota
    }
    let media = suma / this.alumnos.length;
    console.log("la media es: " + media);
  }
};



curso.listarAlumnos();
curso.calcularMedia();
