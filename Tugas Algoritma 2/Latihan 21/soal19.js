const prompt = require("prompt-sync")({ sigint: true });

let x = Number(prompt("x : "));
let y = Number(prompt("y : "));
let z = Number(prompt("z : "));

let terbesar = Math.max(x, y, z);
let terkecil = Math.min(x, y, z);

console.log("Nilai terbesar :", terbesar);
console.log("Nilai terkecil :", terkecil);