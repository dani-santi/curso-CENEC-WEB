

let pares = "Números pares:\n";
let impares = "Números impares:\n";

for (let i = 1; i <= 25; i++) {
  if (i % 2 === 0) {
    pares = pares + i + ", ";
  } else {
    impares = impares + i + ", ";
  }
}

alert(pares);
alert(impares);


