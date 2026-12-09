

//regar planta

let planta = document.getElementById("planta");
let regar = document.getElementById("regar");

let contador = 100;

regar.addEventListener('click', () => { //no funciona
    planta.style.width= planta + contador(+10 + "px");

})