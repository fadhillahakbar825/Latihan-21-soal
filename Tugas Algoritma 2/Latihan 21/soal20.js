const prompt = require("prompt-sync")({ sigint: true });

let huruf = prompt("Masukkan sebuah huruf (A-Z) : ").toUpperCase();
let vokal = ["A", "E", "I", "O", "U"];

if (huruf.length === 1 && huruf >= "A" && huruf <= "Z") {
  if (vokal.includes(huruf)) {
    console.log(huruf, "adalah huruf vokal");
  } else {
    console.log(huruf, "adalah huruf konsonan");
  }
} else {
  console.log(huruf, "bukan merupakan huruf");
}