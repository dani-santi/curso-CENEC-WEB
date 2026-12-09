let form = document.getElementById("inscripcion");
let nombre = document.getElementById("nombre");
let errorNombre = document.getElementById("error-nombre");



form.addEventListener("submit", (evento) => { //bloqueamos envio de fgormulario
  evento.preventDefault();

//------------------------validar nombre
if (nombre.value.trim() === "") {
    errorNombre.textContent="El campo NOMBRE no puede estar vacio";    
    errorNombre.classList.remove("mensaje-error");
}

else if (nombre.value.length <= 3) {
    errorNombre.textContent="El número mínimo de letras son 3";

} else {
    errorNombre.textContent="";
}


//-------------------------validar email





});