let a = 9.3;
let c = "4.2";
let cAngka = Number(c);

let tambah = a + cAngka;
let kurang = a - cAngka;
let kali = a * cAngka;
let bagi = a / cAngka;

let aInt = parseInt(a);
let cInt = parseInt(cAngka);
let mod = aInt % cInt;

console.log(`${a} + ${cAngka} = ${tambah}`);
console.log(`${a} - ${cAngka} = ${kurang}`);
console.log(`${a} x ${cAngka} = ${kali}`);
console.log(`${a} / ${cAngka} = ${bagi}`);
console.log(`${aInt} % ${cInt} = ${mod}`);