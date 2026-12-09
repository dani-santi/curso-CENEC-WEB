/*un aparcamiento establece las siguientes tarifas por horas
hasta 2 horas: 2€ la hora
más de 2 horas y menos de 5: 1,50€ la hora
mas de 5 horas: 1€ la hora

el programa me pide el numero de horas, 
me devuelve la tarifa por hora y el precio a pagar*/

let horas = parseFloat(prompt("Introduce el número de horas de estacionamiento:"));
let tarifa = 0;

if (isNaN(horas) || horas <= 0) {
    alert("Por favor, introduce un número de horas válido mayor a 0.");
} else {
    // Evaluamos 'true' para comprobar qué condición se cumple primero
    switch (true) {
        case (horas <= 2):
            tarifa = 2.00;
            break;
        case (horas <= 5):
            tarifa = 1.50;
            break;
        default:
            tarifa = 1.00;
            break;
    }

    let precioTotal = horas * tarifa;

    alert(
        "Tiempo estacionado: " + horas + " horas\n" +
        "Tarifa aplicada: " + tarifa.toFixed(2) + " €/hora\n" +
        "Precio total a pagar: " + precioTotal.toFixed(2) + " €"
    );
}


/* OTRA FORMA
// 1. Pedir el número de horas al usuario y convertirlo a número decimal
let horas = parseFloat(prompt("Introduce el número de horas de estacionamiento:"));
let tarifa = 0;

// 2. Validar que el dato sea correcto y calcular la tarifa
if (isNaN(horas) || horas <= 0) {
    alert("Por favor, introduce un número de horas válido mayor a 0.");
} else {
    if (horas <= 2) {
        tarifa = 2.00;
    } else if (horas <= 5) { // Más de 2 horas y hasta 5 horas
        tarifa = 1.50;
    } else { // Más de 5 horas
        tarifa = 1.00;
    }

    // 3. Calcular el precio total
    let precioTotal = horas * tarifa;

    // 4. Mostrar los resultados (usamos .toFixed(2) para mostrar 2 decimales)
    alert(
        "Tiempo estacionado: " + horas + " horas\n" +
        "Tarifa aplicada: " + tarifa.toFixed(2) + " €/hora\n" +
        "Precio total a pagar: " + precioTotal.toFixed(2) + " €"
    );
}

*/