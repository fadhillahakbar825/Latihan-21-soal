const prompt = require("prompt-sync")({ sigint: true });

let harga = Number(prompt("Harga makanan : "));

let pajak = harga * 0.1;
let fee = harga * 0.05;
let hargaBayar = harga + pajak + fee;

console.log("Harga makanan :", harga);
console.log("Pajak         :", pajak);
console.log("Fee           :", fee);
console.log("Harga bayar   :", hargaBayar);