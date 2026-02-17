"use strict";
//OGGETTI
let obj1 = new Object();
let obj2 = {};
console.log(obj1);

let user = {
    nome: "Mario",
    cognome: "Rossi",
    eta: 27,
};

console.log(user);
console.log(user.nome);
console.log(user['cognome']);

user.color = "blue";
console.log(user);

delete user.color;
console.log(user);

if ("eta" in user) {
    console.log(user.eta);
}

// metodi
user.saluta = function() {
    console.log("ciao");
};
user.saluta();

function test() {
    console.log("test");
}
user.f1 = test;
user.f1();

user = {
    metodo1: function() {
        console.log("m1");
    }
};

user.metodo1();

// THIS
let user2 = {
    nome : "Luigi",
    eta : 30,
    m1() {
        console.log(this.nome);
        //console.log(user2.nome);
    },
};
user2.m1();

// costruttore
function Persona(nome, eta) {
    this.nome = nome;
    this.eta = eta;
    this.saluta = function() {
        console.log("ciao sono, "+ this.nome);
    }
}

let luigi = new Persona("luigi", 23);
let mario = new Persona("mario", 42);
luigi.saluta();
mario.saluta();

// ES6 - class
class Persona2 {
    constructor(nome, eta) {
        this.nome = nome;
        this.eta = eta;
    }

    saluta() {
        console.log("ciao sono, "+ this.nome + " " + this.eta);      
    }
};

let p = new Persona2("Anna", 23);
p.saluta();