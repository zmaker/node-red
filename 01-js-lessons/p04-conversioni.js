"use strict";
// conversioni di tipo

let value = true;
console.log(typeof value);

value = String(value);
console.log(typeof value);

console.log( ("6" / "3") );

//esplicite
let str = "123";
console.log(typeof str);
let n = Number(str);
console.log(typeof n);

console.log(Number("    123    "));
console.log(Number("123x"));
console.log(Number(true));
console.log(Number(false));

let y = Number("nel mezzo dl cammin");
console.log(y);

//boolean
console.log( Boolean(1) );
console.log( Boolean(0) );
console.log( Boolean("hello") );
console.log( Boolean("") );