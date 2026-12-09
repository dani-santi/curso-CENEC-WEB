//objeto libro

libro = {
    titulo: "Maleficio",
    autor: "Stephen King",
    páginas: 96,
    leido: false,


    mostrarInfo() {
        console.log(`${this.titulo},  ${this.autor}, ${this.paginas}`);
        if(this.leido === true) {
            console.log("Leido");
        }
        else {
            console.log("NO leido");
        }
    } ,

    marcarLeido() {
    this.leido = true;
    console.log(`Has marcado "${this.titulo}" como leído.`);
  }

};

libro.mostrarInfo();
libro.marcarLeido();


console.log(libro);
console.log(mostrarInfo);
console.log(marcarLeido);