const prompt = require("prompt-sync")({ sigint: true });

let harga = Number(prompt("Total harga barang : "));
let diskon = 3;

if (harga >= 200000) {
  diskon = harga * 0.075;
}

let totalBayar = harga - diskon;

console.log("Diskon       :", diskon);
console.log("Total Bayar  :", totalBayar);