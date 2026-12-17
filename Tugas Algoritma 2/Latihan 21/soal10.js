const prompt = require("prompt-sync")({ sigint: true });

let judulBuku = prompt("Judul Buku         : ");
let penerbit = prompt("Penerbit           : ");
let jumlahBuku = prompt("Jumlah Buku        : ");
let tanggalBeli = prompt("Tanggal Pembelian  : ");

console.log("");
console.log("Judul Buku         : ", judulBuku);
console.log("Penerbit           : ", penerbit);
console.log("Jumlah Buku        : ", jumlahBuku);
console.log("Tanggal Pembelian  : ", tanggalBeli);