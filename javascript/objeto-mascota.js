
//creamos el objeto
let mascota = {
    nombre: "Luna",
    tipo: "gato",
    energia: 10
}

//añadimos método
mascota.jugar = function() {
    this.energia = this.energia -2;
    console.log( `${this.nombre} está jugando. Energia: ${this.energia}`);
};

mascota.comer = function() {
    this.energia = this.energia + 3;
    console.log( `${this.nombre} está comiendo. Energía: ${this.energia}`);

};

mascota.jugar();
mascota.comer();
mascota.jugar();
mascota.comer();
