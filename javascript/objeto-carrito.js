
//imprime ticket de compra
let carrito = {
    productos: [
        {nombre: "teclado", precio: 25},
        {nombre: "raton", precio: 15},
        {nombre: "tarjeta gráfica", precio: 350},
        {nombre: "disco duro SSD", precio: 155},
        {nombre: "ventilador", precio: 79}
    ],

    imprimiTicket() {
        total = 0;
        
        for (let producto of this.productos) {
            console.log( `${producto.nombre} : ${producto.precio} €`);
            total = total +producto.precio;
        }
        console.log("---------------------");
        console.log(`total a pagar: ${total} €`)
    }
};


carrito.imprimiTicket();

/*let carrito = {
    productos: [
        {nombre: "teclado", precio: 25},
        {nombre: "ratón", precio: 15},
        {nombre: "tarjeta grafica", precio: 350},
        {nombre: "disco duro SSD", precio: 155},
        {nombre: "ventilador", precio: 79}
    ],


imprimirTicket() {
    let total = 0;

    for (let producto of this.productos) {
        console.log( `${producto.nombre}: ${producto.precio} €`);
        total = total + producto.precio;
    }

    console.log("-----------------------");
    console.log(` total a pagar: ${total} €`);
}

};

carrito.imprimirTicket();
*/


/*
imprimirTicket() {
    let total = 0;
    console.log("=== TICKET DE COMPRA ===");

    for (let producto of this.productos) {
      console.log(`- ${producto.nombre}: ${producto.precio} €`);
      total += producto.precio;
    }

    console.log("------------------------");
    console.log(`TOTAL A PAGAR: ${total} €`);
  }
};

// Se llama directamente desde el objeto
carrito.imprimirTicket();
*/