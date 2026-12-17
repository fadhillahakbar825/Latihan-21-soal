const prompt = require("prompt-sync")({ sigint: true });

let r = Number(prompt("Jari-jari : "));
let phi = Math.PI;

let volume = (4 / 3) * phi * Math.pow(r, 3);
let luasPermukaan = 4 * phi * Math.pow(r, 2);

console.log("Volume         :", volume.toFixed(2));
console.log("Luas Permukaan :", luasPermukaan.toFixed(2));