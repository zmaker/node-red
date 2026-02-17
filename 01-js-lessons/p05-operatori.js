"use strict";
// OPERATORI

let x = 1;
x = -x;
console.log("x: " + x);

// operatori binari matematici: + - * / % **
console.log("somma: " + (10 + 20));
console.log("resto: " + (123 % 2));
console.log("pow: " + (10**2));

// assegnazione = operatore
let v = 123;

let a = 1;
let b = 2;
let c = 100 - (a = b + 10);
console.log("a: " + a);
console.log("b: " + b);
console.log("c: " + c);

// modifica sul posto
let n = 10;
n += 1; // n = n + 1;
console.log("n: " , n);
n += 10;
console.log("n: " , n);
n *= 2; //n = n * 2;
console.log("n: " , n);

n++; // n = n + 1
console.log("n: " , n);
n++; // n = n + 1
console.log("n: " , n);
n--; // n = n - 1
console.log("n: " , n);

