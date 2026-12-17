const prompt = require("prompt-sync")({ sigint: true });

let kode = prompt("Masukkan kode (6 digit) : ");

if (kode === "012010") {
  console.log("You are authenticated");
} else {
  console.log("You have no access");
}