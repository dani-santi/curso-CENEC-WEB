

// 1. PIEZA AYUDANTE: Solo dice true (válida) o false (inválida)
function esNotaValida(nota) {
  if (isNaN(nota) || nota < 0 || nota > 10) {
    return false;
  }
  return true;
}

// 2. FUNCIÓN PRINCIPAL: Orquesta todo usando la pieza de arriba
function calcularNotaMedia() {
  let a = Number(prompt("Primera nota:"));
  let b = Number(prompt("Segunda nota:"));
  let c = Number(prompt("Tercera nota:"));

  // Fíjate qué fácil se lee ahora: "Si NO es válida a, O NO es válida b, O NO es válida c..."
  if (!esNotaValida(a) || !esNotaValida(b) || !esNotaValida(c)) {
    alert("Alguna nota no es válida. Deben ser números entre 0 y 10.");
    return;
  }

  // asi nos lo dio Google let total = Number(((a + b + c) / 3).toFixed(1));
  let total = Number(((a + b + c) / 3)); //en algunos casos salen con muchos decimales
  alert("La nota media es: " + total);
}

calcularNotaMedia();
