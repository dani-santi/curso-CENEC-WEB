
/*
let tarea = document.getElementById("tarea");
let addTarea = document.getElementById("addTarea");
let listaTareas = document.getElementById("listaTareas");
let contador = document.getElementById("contador");

addTarea.addEventListener("click", () => {
    let textoTarea = tarea.value;

    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = textoTarea;

    listaTareas.appendChild(nuevoLi);
});

*/

let tarea = document.getElementById("tarea");
let addTarea = document.getElementById("addTarea");
let listaTareas = document.getElementById("listaTareas");

addTarea.addEventListener("click", () => {
    let textoTarea = tarea.value;

    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = textoTarea;

    listaTareas.appendChild(nuevoLi);
    textoTarea.value ="";
});
