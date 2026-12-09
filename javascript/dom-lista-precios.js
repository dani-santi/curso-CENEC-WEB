
let productos = document.querySelectorAll('.producto');
let btnTotal = document.getElementById('btnTotal');
let spanTotal = document.getElementById('total');

btnTotal.addEventListener("click", () => {
    let suma = 0;

    productos.forEach(producto => {
        let precioTexto = producto.dataset.price;
        let precioNumero = parseFloat(precioTexto);
        suma = suma + precioNumero;
    });

    spanTotal.textContent = suma.toFixed(2);
});






/*
btnTotal.addEventListener('click', function () {
  let suma = 0;

  productos.forEach(producto => {
    // Leemos el data-price (texto)
    const precioTexto = producto.dataset.price;
    // Lo convertimos a número
    const precioNumero = parseFloat(precioTexto);
    // Sumamos
    suma += precioNumero;
  });

  // Mostramos el total con dos decimales
  spanTotal.textContent = suma.toFixed(2);
});

*/