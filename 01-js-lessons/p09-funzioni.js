"use strict";
// FUNZIONE

function saluto(){
    console.log("ciao");
}
saluto();
saluto();

function f1() {
    let msg = "Ciao Mario";
    console.log(msg);
}
f1();

let nome = "Mario";
function f2() {
    console.log("ciao, " + nome);
}
f2();

function sum(n1, n2){
    let s = n1 + n2;
    console.log("somma: " + s);
}
sum(12, 23);

function saluto(nome="John") {
    console.log("ciao, " + nome);
}
saluto("Luigi");
saluto();

function prod (a, b) {
    let p = a*b;
    return p;
}
console.log("prodotto: " + prod(10,20));

let prt = function(msg) {
    console.log(msg);
}
prt("test fun");
let func = prt;
func("call di func");