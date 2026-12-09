

//mostrar animo
let estado = document.getElementById("estado");
let feliz = document.getElementById("feliz");
let triste = document.getElementById("triste");
let fiesta = document.getElementById("fiesta");



feliz.addEventListener("click", () => {
    document.body.style.backgroundColor="orange";
    estado.textContent = "Dia feliz";
})

triste.addEventListener("click", () => {
    document.body.style.backgroundColor="silver";
    estado.textContent = "Dia triste";
})

fiesta.addEventListener("click", () => {
    document.body.style.backgroundColor="tomato";
    estado.textContent = "Dia fiesta";
})