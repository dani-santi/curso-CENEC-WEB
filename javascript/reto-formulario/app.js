// ==========================================
// 1. VARIABLES (Capturar elementos del HTML)
// ==========================================
let form = document.getElementById("inscripcion");
let nombre = document.getElementById("nombre");
let errorNombre = document.getElementById("error-nombre");
let email = document.getElementById("correo");
let errorMail = document.getElementById("error-correo");
let telefono = document.getElementById("telefono");
let errorTelefono = document.getElementById("error-telefono");
let edad = document.getElementById("edad");
let errorEdad = document.getElementById("error-edad")
let password = document.getElementById("clave");
let errorPassword =document.getElementById("error-clave");
let fecha = document.getElementById("fecha");
let errorFecha = document.getElementById("error-fecha");
let curso = document.getElementById("curso");
let errorCurso = document.getElementById("error-curso");
let grupoModalidad = document.getElementById("grupo-modalidad");
let errorModalidad = document.getElementById("error-modalidad");
let grupoTecnologia = document.getElementById("grupo-tecnologias");
let errorTecnologia = document.getElementById("error-tecnologias");


// ==========================================
// 2. FUNCIONES (Las reglas de cada campo)
// ==========================================
//------------------------FUNCION VALIDAR NOMBRE
function validarNombre () {
    if (nombre.value.trim() === "") { 
    errorNombre.textContent="El campo NOMBRE no puede estar vacio";    
    //errorNombre.classList.remove("mensaje-error");
} 
else if (nombre.value.length < 3) {
    errorNombre.textContent="El número mínimo de letras son 3";

} 
else {
    errorNombre.textContent="Es correcto";
    errorNombre.classList.add("mensaje-correcto");
}
}

//------------------------FUNCION VALIDAR MAIL
function validarEmail () {
  if (email.value.trim() === "") {
      errorMail.textContent = "El campo EMAIL no puede estar vacío";
} 
else if (!email.value.includes("@")) {
      errorMail.textContent = "El MAIL debe contener una @";
} 
else if (!email.value.includes(".")) {
      errorMail.textContent = "El MAIL debe tener un punto .";
} 
else {
      errorMail.textContent = "Es correcto";
      errorMail.classList.add("mensaje-correcto");
}
}

//------------------------FUNCION VALIDAR TELEFONO
function validarTelefono () {
    let sinEspacios =telefono.value.split(" ").join("");

if (telefono.value.trim() === "") {
    errorTelefono.textContent="El campo TELEFONO no puede estar vacío";
}
else if (sinEspacios.length !==9) {
    errorTelefono.textContent ="El campo TELÉFONO debe tener 9 cifras";
}
else {
    errorTelefono.textContent=" Es correcto";
    errorTelefono.classList.add("mensaje-correcto");
}
}

//------------------------FUNCION VALIDAR EDAD
function validarEdad () {
let valorEdad = Number(edad.value);

if (edad.value.trim() === "") {
    errorEdad.textContent="El campo EDAD no debe estar vacío";
} 
else if (valorEdad < 16 || valorEdad > 99) {
    errorEdad.textContent ="El campo EDAD debe estar entre 16 y 99"
}
else {
    errorEdad.textContent="Es correcto";
    errorEdad.classList.add("mensaje-correcto");
}
}

//------------------------FUNCION VALIDAR PASSWORD
function validarPassword () {
if (password.value.trim() === "") {
    errorPassword.textContent="El campo CONTRASEÑA no debe estar vacío"
} 
else if (password.value.length < 8) {
    errorPassword.textContent="la CONTRASEÑA debe tener al menos 8 caracteres";
}
else {
    errorPassword.textContent="Es correcto";
    errorPassword.classList.add("mensaje-correcto");
}
}

//------------------------FUNCION VALIDAR FECHA
function validarFecha () {
if (fecha.value === "") {
    errorFecha.textContent="El campo FECHA DE INCORPORACIÓN es obligatoria";
}
else {
    errorFecha.textContent="Es correcto";
    errorFecha.classList.add("mensaje-correcto")
}
}

//------------------------FUNCION VALIDAR SELECT CURSO
function validarCurso () {
if (curso.value === "") {
    errorCurso.textContent="El campo CURSO es obligatorio";
}
else {
    errorCurso.textContent="Es correcto, has elegido curso: " + curso.value;
    errorCurso.classList.add("mensaje-correcto")
}
}

//------------------------FUNCION VALIDAR MODALIDAD (RADIO)
function validarModalidad() {
// Buscamos cuál está marcado EN ESTE MOMENTO
let modalidad = document.querySelector("input[name='modalidad']:checked");

if (modalidad === null) {
    errorModalidad.textContent = "Debes elegir una MODALIDAD.";
    errorModalidad.classList.remove("mensaje-correcto");
} 
else {
    errorModalidad.textContent = "Modalidad elegida: " + modalidad.value;
    errorModalidad.classList.add("mensaje-correcto");
}
}

//----------------------FUNCION VALIDAR TECNOLOGIAS CHECBOX
function validarTecnologias () {
// Buscamos TODAS las marcadas (devuelve una lista)
let tecnologia = document.querySelectorAll("input[name='tecnologia']:checked");

// Si la lista tiene 0 elementos, no ha marcado ninguna
if (tecnologia.length === null) {
    errorTecnologia.textContent = "Debes elegir una TECNOLOGÍA.";
    errorTecnologia.classList.remove("mensaje-correcto");
}
else {
    let elegidas = [];
    tecnologia.forEach(item => elegidas.push(item.value));
    
    errorTecnologia.textContent="Tecnología elegida: " + elegidas.join(", ");
    errorTecnologia.classList.add("mensaje-correcto");
}
}


// ==========================================
// 3. EVENTOS INDIVIDUALES (Al entrar en cada campo)
// ==========================================
nombre.addEventListener("focus", validarNombre);
email.addEventListener("focus", validarEmail);
telefono.addEventListener("focus", validarTelefono);
edad.addEventListener("focus", validarEdad);
password.addEventListener("focus", validarPassword);
fecha.addEventListener("focus", validarFecha);
curso.addEventListener("focus", validarCurso);
curso.addEventListener("change", validarCurso);
grupoModalidad.addEventListener("change", validarModalidad);
grupoTecnologia.addEventListener("change", validarTecnologias);



// ==========================================
// 4. EVENTO PRINCIPAL (Al pulsar Enviar)
// ==========================================
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  
  validarNombre();
  validarEmail();
  validarTelefono();
  validarEdad();
  validarPassword();
  validarFecha();
  validarCurso();
  validarModalidad();
  validarTecnologias();
  // ... resto de llamadas ...
});
/*
form.addEventListener("submit", (evento) => { //bloqueamos envio de fgormulario
  evento.preventDefault();

//------------------------VALIDAR NOMBRE
if (nombre.value.trim() === "") { 
    errorNombre.textContent="El campo NOMBRE no puede estar vacio";    
    //errorNombre.classList.remove("mensaje-error");
} 
else if (nombre.value.length < 3) {
    errorNombre.textContent="El número mínimo de letras son 3";

} 
else {
    errorNombre.textContent="Es correcto";
    errorNombre.classList.add("mensaje-correcto");
}


//-------------------------VALIDAR EMAIL
if (email.value.trim() === "") {
    errorMail.textContent="El campo EMAIL no puede estar vacío";
} 
else if (!email.value.includes("@")) {
    errorMail.textContent="El MAIL debe contener una @";
} 
else if (!email.value.includes(".")) {
    errorMail.textContent="El MAIL debe tener un punto ."
} 
else {
    errorMail.textContent="Es correcto";
    errorMail.classList.add("mensaje-correcto");
}

//-----------------------VALIDAR TELEFONO
let sinEspacios =telefono.value.split(" ").join("");

if (telefono.value.trim() === "") {
    errorTelefono.textContent="El campo TELEFONO no puede estar vacío";
}
else if (sinEspacios.length !==9) {
    errorTelefono.textContent ="El campo TELÉFONO debe tener 9 cifras";
}
else {
    errorTelefono.textContent=" Es correcto";
    errorTelefono.classList.add("mensaje-correcto");
}

//--------------------------VALIDAR EDAD
let valorEdad = Number(edad.value);

if (edad.value.trim() === "") {
    errorEdad.textContent="El campo EDAD no debe estar vacío";
} 
else if (valorEdad < 16 || valorEdad > 99) {
    errorEdad.textContent ="El campo EDAD debe estar entre 16 y 99"
}
else {
    errorEdad.textContent="Es correcto";
    errorEdad.classList.add("mensaje-correcto");
}

//--------------------------VALIDAR PASSWORD
if (password.value.trim() === "") {
    errorPassword.textContent="El campo CONTRASEÑA no debe estar vacío"
} 
else if (password.value.length < 8) {
    errorPassword.textContent="la CONTRASEÑA debe tener al menos 8 caracteres";
}
else {
    errorPassword.textContent="Es correcto";
    errorPassword.classList.add("mensaje-correcto");
}

//----------------------------VALIDAR FECHA
if (fecha.value === "") {
    errorFecha.textContent="El campo FECHA DE INCORPORACIÓN es obligatoria";
}
else {
    errorFecha.textContent="Es correcto";
    errorFecha.classList.add("mensaje-correcto")
}

//----------------------------validar select CURSOS
if (curso.value === "") {
    errorCurso.textContent="El campo CURSO es obligatorio";
}
else {
    errorCurso.textContent="Es correcto";
    errorCurso.classList.add("mensaje-correcto")
}

//----------------------------validar MODALIDAD .presencial-online
if (modalidad === null) {
    errorModalidad.textContent = "Debes elegir una MODALIDAD.";
  } 
else {
    errorModalidad.textContent ="Modalidad elegido: " + modalidad.value;
  }


}); //cierre de form

*/

//------------------------Ver y ocultar contraseña y ver el texto
let verContrasena = true;

function verPassword() {
    if (verContrasena == true) { //afirmamos que el campo PASSWORD es verdadero, si existe
        document.getElementById('clave').type = 'password';
        document.getElementById('ver-pass').src = 'imagenes/eye-oculto.png';
        verContrasena = false; //cambiamos a FALSE y si no es asi salte el IF

    } else {
        document.getElementById('clave').type = 'text';
        document.getElementById('ver-pass').src = 'imagenes/eye.png';
        verContrasena = true; //lo cambiamos de nuevo y vuelve a ser TRUE
    }
}

/*
//Para mostrar mensaje al hacer focus en el campo de texto
nombre.addEventListener("click", () => {
  if (nombre.value.trim() === "") { 
      errorNombre.textContent="El campo NOMBRE no puede estar vacio";    
  } 
  else if (nombre.value.length < 3) {
      errorNombre.textContent="El número mínimo de letras son 3";
  } 
  else {
      errorNombre.textContent="Es correcto";
      errorNombre.classList.add("mensaje-correcto");
  }

});
*/