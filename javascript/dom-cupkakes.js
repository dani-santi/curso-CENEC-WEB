let addCupcake = document.getElementById("addCupcake");
let limpiar = document.getElementById("limpiar");
let bandeja = document.getElementById("bandeja");

addCupcake.addEventListener("click", () => {
  const div = document.createElement("div");
  div.classList.add("cupcake");
  div.textContent = "🧁";
  bandeja.appendChild(div);
});

limpiar.addEventListener("click", () => {
 bandeja.innerHTML = "";

 //con la linea de abajo, vamos borrando uno a uno
 //bandeja.removeChild(bandeja.firstChild);
  
});

//lista.removeChild(lista.firstChild); //eliminamos el li creado