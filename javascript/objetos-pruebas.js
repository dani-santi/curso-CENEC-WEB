
/*
let nombre = prompt("tu nombre");
let edad = prompt("edad");
let aficion = prompt("hobby");

let perfil = {
    nombre: nombre,
    edad: edad,
    aficion: aficion
}

console.log("Tu perfil es: ", perfil);
*/

/*
let perfil = {}
perfil.nombre = prompt("Tu nombre", perfil.nombre);
perfil.edad = prompt("Edad: ", perfil.edad);
perfil.aficion = prompt("Tu Hobby: ", perfil.aficion);
perfil.musica = prompt("tu musica favorita", perfil.musica);
//delete perfil.musica;

console.log(perfil); //esto funciona tambien, dudas NO objeto
*/

/*
let prop ="nivel";

let jugador = {
    nombre: "María",
    [prop] : 5
}

console.log(jugador);
*/
/*
let prop = "nivel juego";
let fuerza = "grado fuerza"

let jugador = {
    nombre: "Pepe",
    [prop]: 5,
    [fuerza]: 8
}
console.log(jugador);
*/

let alumno = {
    nombre: "Luci",
    edad: 34,
    saludar: function() {
        console.log("hola, soy "+ alumno.nombre + " tengo " + alumno.edad)
    }

};

alumno.saludar();