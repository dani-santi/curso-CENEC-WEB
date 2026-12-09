/*

let alumnos = [
    {nombre: "Lucia", nota: 8},
    {nombre: "Carlos", nota: 4},
    {nombre: "Marta", nota: 9}
]

for (let alumno of alumnos) {
    if (alumno.nota >= 5 ) {
        console.log( `${alumno.nombre} ha aprobado con un ${alumno.nota}`)
    } else {
        console.log(`${alumno.nombre} ha suspendido`);
    }
}
*/

/*
en clase se ha usado FILTER al ser un array dentro de un objeto
*/

let alumnos = [
    {nombre: "Lucia", nota: 8},
    {nombre: "Carlos", nota: 4},
    {nombre: "Marta", nota: 9},
    {nombre: "Juan", nota: 3 }
]

let aprobados = alumnos.filter (alumno => alumno.nota >= 5);
console.log(aprobados);

let suspensos = alumnos.filter (alumno => alumno.nota < 5);
console.log(suspensos);


for (let alumno of alumnos) {
  if (alumno.nota >= 5) {
    console.log(`${alumno.nombre} ha aprobado con un ${alumno.nota}`);
  } else {
    console.log(`${alumno.nombre} ha suspendido con un ${alumno.nota}`);
  }
}