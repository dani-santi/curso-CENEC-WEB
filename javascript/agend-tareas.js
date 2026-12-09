
//agenfa tareas
//tarea y prioridades (alta, media, baja)

// Menu
// Alta
// Buscar
// Listar
// Salir

// Arrays para guardar tareas y sus prioridades en la misma posición


// Ejecuta esta aplicación por separado. Un mismo índice identifica una tarea.

const titulos = [];
const prioridades = [];
const hechas = [];
const ordenPrioridades = ["alta", "media", "baja"];

function pedirTexto(mensaje) {
  const entrada = prompt(mensaje);
  if (entrada === null) return null;
  const texto = entrada.trim();
  if (texto === "") { alert("El dato no puede estar vacío."); return null; }
  return texto;
}

function anadir() {
  const titulo = pedirTexto("Título de la tarea:");
  if (titulo === null) return;
  const entrada = pedirTexto("Prioridad: alta, media o baja.");
  if (entrada === null) return;
  const prioridad = entrada.toLowerCase();
  if (!ordenPrioridades.includes(prioridad)) return alert("Prioridad no válida.");
  titulos.push(titulo);
  prioridades.push(prioridad);
  hechas.push(0); // 0 significa pendiente; 1 significa terminada.
  alert("Tarea añadida.");
}

function linea(i) {
  const estado = hechas[i] === 1 ? "hecha" : "pendiente";
  return (i + 1) + ". " + titulos[i] + " · " + prioridades[i] + " · " + estado + "\n";
}

function buscar() {
  const texto = pedirTexto("Texto que buscas en el título:");
  if (texto === null) return;
  let salida = "";
  for (let i = 0; i < titulos.length; i++) {
    if (titulos[i].toLowerCase().includes(texto.toLowerCase())) salida += linea(i);
  }
  alert(salida || "No hay coincidencias.");
}

function listar() {
  let salida = "";
  // El array fija el ranking: primero alta, después media y por último baja.
  for (const prioridad of ordenPrioridades) {
    for (let i = 0; i < titulos.length; i++) {
      if (prioridades[i] === prioridad) salida += linea(i);
    }
  }
  alert(salida || "No hay tareas.");
}

function marcar() {
  if (titulos.length === 0) return alert("No hay tareas.");
  let salida = "";
  for (let i = 0; i < titulos.length; i++) salida += linea(i);
  const entrada = pedirTexto(salida + "\nNúmero de la tarea que has terminado:");
  if (entrada === null) return;
  const numero = Number(entrada);
  if (!Number.isInteger(numero) || numero < 1 || numero > titulos.length) {
    return alert("Número de tarea no válido.");
  }
  hechas[numero - 1] = 1;
  alert("Tarea marcada como hecha.");
}

let opcion;
do {
  opcion = prompt("TAREAS\n1. Añadir\n2. Buscar\n3. Listar por prioridad\n4. Marcar como hecha\n0. Salir");
  if (opcion === "1") anadir();
  else if (opcion === "2") buscar();
  else if (opcion === "3") listar();
  else if (opcion === "4") marcar();
  else if (opcion !== "0" && opcion !== null) alert("Opción no válida.");
} while (opcion !== "0" && opcion !== null);


/* CODIGO GOOGLE
// Arrays paralelos: la posición 'i' pertenece a la misma tarea en los tres
let tareas = [];
let prioridades = [];
let realizadas = []; // Guardará true (hecha) o false (pendiente)

let opcion;

do {
    opcion = Number(prompt(
        "TAREAS:\n" +
        "1.- Añadir\n" +
        "2.- Buscar\n" +
        "3.- Lista de prioridades\n" +
        "4.- Marcar como realizadas\n" +
        "0.- Salir"
    ));

    if (opcion === 1) {
        anadir();
    } else if (opcion === 2) {
        buscar();
    } else if (opcion === 3) {
        listaPrioridades();
    } else if (opcion === 4) {
        marcarRealizada();
    } else if (opcion !== 0) {
        alert("Opción no válida. Elige entre 0 y 4.");
    }

} while (opcion !== 0);


// 1.- AÑADIR
function anadir() {
    let nuevaTarea = prompt("Descripción de la tarea:");
    let nuevaPrioridad = prompt("Prioridad (alta, media, baja):").toLowerCase().trim();

    if (nuevaPrioridad === "alta" || nuevaPrioridad === "media" || nuevaPrioridad === "baja") {
        tareas.push(nuevaTarea);
        prioridades.push(nuevaPrioridad);
        realizadas.push(false); // Al crearse, siempre empieza como NO realizada
        alert("Tarea añadida correctamente.");
    } else {
        alert("Error: La prioridad debe ser alta, media o baja.");
    }
}

// 2.- BUSCAR
function buscar() {
    let texto = prompt("¿Qué tarea quieres buscar?:").toLowerCase().trim();
    let resultado = "";

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].toLowerCase().includes(texto)) {
            let estado = realizadas[i] ? "✅ Realizada" : "⏳ Pendiente";
            resultado += (i + 1) + ". " + tareas[i] + " [" + prioridades[i].toUpperCase() + "] - " + estado + "\n";
        }
    }

    if (resultado === "") {
        alert("No se encontraron tareas con ese texto.");
    } else {
        alert(resultado);
    }
}

// 3.- LISTA DE PRIORIDADES (Agrupadas o filtradas por prioridad)
function listaPrioridades() {
    if (tareas.length === 0) {
        alert("No hay tareas registradas.");
        return;
    }

    let filtro = prompt("¿Qué prioridad quieres ver? (alta, media, baja o todas):").toLowerCase().trim();
    let lista = "LISTADO DE TAREAS (" + filtro.toUpperCase() + "):\n";
    let encontradas = 0;

    for (let i = 0; i < tareas.length; i++) {
        if (filtro === "todas" || prioridades[i] === filtro) {
            let estado = realizadas[i] ? "[HECHA]" : "[PENDIENTE]";
            lista += (i + 1) + ". " + estado + " " + tareas[i] + " (" + prioridades[i].toUpperCase() + ")\n";
            encontradas++;
        }
    }

    if (encontradas === 0) {
        alert("No hay tareas con prioridad: " + filtro);
    } else {
        alert(lista);
    }
}

// 4.- MARCAR COMO REALIZADAS
function marcarRealizada() {
    if (tareas.length === 0) {
        alert("No hay tareas para marcar.");
        return;
    }

    // Mostramos las tareas numeradas para que el usuario sepa qué número elegir
    let mensaje = "Elige el número de la tarea realizada:\n";
    for (let i = 0; i < tareas.length; i++) {
        let estado = realizadas[i] ? "✅" : "⏳";
        mensaje += (i + 1) + ". " + estado + " " + tareas[i] + "\n";
    }

    let num = Number(prompt(mensaje));

    // Comprobamos que el número exista en el array (ajustando el -1 porque los arrays empiezan en 0)
    if (num >= 1 && num <= tareas.length) {
        realizadas[num - 1] = true;
        alert("¡Tarea '" + tareas[num - 1] + "' marcada como realizada!");
    } else {
        alert("Número de tarea no válido.");
    }
}
  */  
