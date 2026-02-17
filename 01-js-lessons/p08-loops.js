"use strict";
// LOOPS
// while
/*
while (expr) {
    //code
}
*/

console.log("WHILE");
let i = 0;
while (i < 5) {
    console.log("i: " + i);
    i++;
}

// do -while
console.log("DO-WHILE");
i = 0;
do {
    console.log("i: " + i);
    i++;
} while ( i < 5 );

// for
console.log("FOR");
for (let j = 0; j < 5; j++){
    console.log("j: " + j);
}
console.log("FOR - decremento");
for (i = 4; i >= 0; i--){
    console.log("i: " + i);
}

//break
console.log("FOR - break");
for (let j = 0; j < 5; j++){
    if (j == 3) break;
    console.log("j: " + j);
}

console.log("WHILE - break");
i = 0;
while (i < 5) {
    if (i == 3) break;
    console.log("i: " + i);
    i++;
}

// CONTINUE
console.log("FOR - continue");
for (let j = 0; j < 5; j++){
    if (j == 3) continue;
    console.log("j: " + j);
}

console.log("WHILE - continue");
i = 0;
while (i < 5) {
    if (i++ == 3) continue;
    console.log("i: " + i);
}

//SWITCH
let a = 4;
switch(a) {
    case 5:
        console.log("BENE");
    break;

    case 3:
    case 4:
        console.log("BENINO");        
    break;

    case 2:
        console.log("OK");        
    break;
    case 1:
        console.log("MALE");        
    break;
    default:
        console.log("???");        
}