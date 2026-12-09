
//diseña un objeto personaje con propiedadews
//(nombre, energia, ataque) y metodos atacar(), descansar().

//cuando el personaje ataca, pierde energia
//cuando el perosnaje descansa, recupera energia

let = 

let persoanje = {
    nombre: "Guerrero",
    energia: 100,
    ataque: 25,

    atacar() {
        let gastoEnergia = 20;

        if (this.energia >= gastoEnergia) {
            this.energia -= gastoEnergia;
            console.log(this.nombre + "ataque cansado " + this.ataque + "de daño. Energia restante: " + this.energia)
        }
    }
}

atacar();

/*
let personaje = {
  nombre: "Guerrero",
  energia: 100,
  ataque: 25,

  atacar() {
    let gastoEnergia = 20;

    if (this.energia >= gastoEnergia) {
      this.energia -= gastoEnergia;
      console.log(this.nombre + " ataca causando " + this.ataque + " de daño. Energia restante: " + this.energia);
    } else {
      console.log(this.nombre + " no tiene suficiente energia para atacar. Necesita descansar.");
    }
  },

  descansar() {
    let recuperacion = 30;
    this.energia += recuperacion;

    if (this.energia > 100) {
      this.energia = 100;
    }

    console.log(this.nombre + " ha descansado. Energia actual: " + this.energia);
  }
};

// Pruebas de funcionamiento
personaje.atacar();
personaje.atacar();
personaje.descansar();
*/