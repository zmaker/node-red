"use strict";
// tipi di dati

// 1 - numeri
let n = 123;
let m = 3.14;

// Infinity
let a = 1 / 0;
console.log("a: " + a);

// NaN
let b = "ciao" / 2;
console.log("b: " + b);
b = b + 2;
console.log("b: " + b);

// 2 - BigInt
// 2^53 -1
let d = BigInt(123);
console.log("d: " + d);
const n1 = 123142341235123512312361523612315231523513n;
console.log("n1: " + n1);

// 3 - Stringhe
let nome = "Mario";
let cognome = 'Rossi';
let frase = `Ciao, ${nome}`; // BACKTICK ALT + 96
console.log(frase);

// 4 - Boolean
let piove = true;
let isReady = false;
let cond = (4 > 1);
console.log(`expr: ${cond} `);

// 5 - NULL
let persona = null;
console.log(persona);

// 6 - UNDEFINED
let temp;
console.log(temp);

// 7 - Simboli
// 8 - Oggetti
console.log(typeof Math);