
let grid = document.getElementById("grid");

//crear 12 cuadros
for (let i = 0; i < 9; i++) {
    let div = document.createElement("div");
    div.classList.add("cuadro");
   /* div.textContent="?";
    div.style.cssText= "font-Size: 50px; text-align:center;";
    */
    grid.appendChild(div);
}

//funcion color aleatorio
function colorAleatorio () {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

grid.addEventListener("click", (event) => {
    if (event.target.classList.contains("cuadro")) {
        event.target.style.backgroundColor = colorAleatorio();
    }
})

//funcion color aleatorio
/*
//funcion color aleatorio
function colorAleatorio () {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
*/