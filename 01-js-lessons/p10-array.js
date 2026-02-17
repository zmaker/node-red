"use strict";
// ARRAY

let arr1 = new Array();
let arr2 = [];
console.log(arr2);

let frutta = ["mela", "pera", "kiwi"];
console.log(frutta);
console.log(frutta[0]);
console.log(frutta[1]);

frutta[1] = "Pera";
console.log(frutta);
frutta[3] = "fragole";
console.log(frutta);
frutta.splice(2, 1);
console.log(frutta);

console.log( frutta.length );

// push e pop
frutta.push("banane");
console.log(frutta);
let el = frutta.pop();
console.log(frutta);
console.log(el);

// shift e unshift
let n = [1,2,3,4,5,6,7,8,9];
console.log(n);
el = n.shift();
console.log(n);
console.log(el);
n.unshift(0);
console.log(n);

// loop e array
console.log("for con array");
for (let i = 0; i < n.length; i++) {
    console.log(n[i]);
}

console.log("for con of");
for (let x of n) {
    console.log(x);
}
