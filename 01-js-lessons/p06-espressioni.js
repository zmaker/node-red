"use strict";
// comparazioni
/*
> < >= <= 
== 
!=
*/

let x1 = 2 > 1;
console.log("expr: " + x1);
x1 = 2 == 1;
console.log("expr: " + x1);
x1 = 2 != 1;
console.log("expr: " + x1);

let temp = 12;
let test = temp > 18;
console.log("test: " + test);

// stringhe - lessicografico
console.log(" z > a : " + ('z' > 'a'));
console.log('parte' > 'parco');
console.log('pertica' > 'per');
console.log('abaco' > 'zazza');
let nome = "Mario";
console.log(nome == 'Mario');

// === 
console.log(0 === false);
console.log(0 == false);