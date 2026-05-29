//Zadanie 1 — Kalkulator napiwku

console.log ('Zadanie 1 - Kalkulator napiwku');

const bill = 187.50;
const tipPercent = 10;
const numberOfPeople = 3;

const tipAmount = bill * tipPercent / 100;
const totalCost = bill + tipAmount;
const perPerson = totalCost / numberOfPeople;

console.log ('Kwota napiwku', tipAmount);
console.log ('Całkowity koszt', totalCost);
console.log ('Koszt na osobę', perPerson);

//Zadanie 2 - Zadanie 2 — Czy mogę wejść do klubu?

console.log ('Zadanie 2 — Czy mogę wejść do klubu?');

let age1 = 25
let hasId1 = true

let age2 = 17
let hasId2 = true

let age3 = 20
let hasId3 = false

console.log ('Czy osoba 1 może wejść?', age1 >= 18 && hasId1 === true);
console.log ('Czy osoba 2 może wejść?', age2 >= 18 && hasId2 === true);
console.log ('Czy osoba 3 może wejść?', age3 >= 18 && hasId3 === true);
