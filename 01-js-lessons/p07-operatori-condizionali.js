"use strict";
// operatori condizionali

// IF
//if (expr) codice;
/*
if (expr) {
  codice
}
*/
let temp = 28;
if (temp > 20) console.log("hot");

temp = 56;
if (temp > 50) {
    console.log("super hot");
}

// else
/*
if (expr) {
    cod
} else {
    cod
}
*/
temp = 40;
if (temp > 30) {
    console.log("caldo");
} else {
    console.log("freddo");
}

// else if
let voto = 0;
if (voto >= 8) {
    console.log("ottimo");
} else if (voto > 6) {
    console.log("bene");
} else if (voto > 4) {
    console.log("mmh");
} else {
    console.log("???");
}

//op ternario (expr) ? cod-true : cod-false
let eta = 12;
let login = (eta > 15) ? true : false;
console.log("accesso: " + login);

//operatori logici
// and &&
// or ||
// NOT !(expr)

let ora = 9;
if ( (ora <= 10) || (ora > 18) ) {
    console.log("CHIUSO");
}

ora = 13;
let minuti = 30;
if ((ora == 13) && (minuti == 30)) {
    console.log("fine pausa");
}

let piove = false;
if (!piove) {
    console.log("sole!");
} 

// nullish ??
let nome = "mario";
console.log( nome ?? "Anonimo" );

let nome2;
console.log( nome2 ?? "Anonimo" );
