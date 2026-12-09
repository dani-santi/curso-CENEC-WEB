let form = document.getElementById("registro");
let password = document.getElementById("pass");
let user = document.getElementById("user");
let info = document.getElementById("info");
let errorUsuario = document.getElementById("errorUsuario");
let errorPass = document.getElementById("errorPass")


form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // 1. Limpiamos TODOS los mensajes anteriores
  errorUsuario.textContent = "";
  errorPass.textContent = "";
  info.textContent = "";


   // 2. Validación del usuario (no debe estar vacío)
  if (user.value.trim() === "") {
    errorUsuario.textContent = "El campo usuario no debe estar vacio";
    return;
  }

    if (!isNaN(user.value.trim())) {
    errorUsuario.textContent = "El campo usuario no puede contener numeros";
    return;
  }


     // 2. Validación de la contraseña (no debe estar vacía)
    if (password.value.trim() === "") {
    errorPass.textContent ="la contraseña no debe estar vacia";
    return;
  }

   // 3. Validación de la contraseña (longitud mínima)
  if (password.value.length < 6) {
    errorPass.textContent = "La contraseña debe tener al menos 6 caracteres";
    return;
  }

  // Si pasa todas las validaciones:
  info.textContent = "¡Registro completado con éxito!";

});

//sin cambios vacios
//edad debe ser un numero
//password longitud minima 8
//edad minima para registrar 18 años
