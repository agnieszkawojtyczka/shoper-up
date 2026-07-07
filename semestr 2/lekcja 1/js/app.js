//Zadania s02e05

//Zadanie 5.1 — Kalkulator napiwku

//console.log ('Zadanie 5.1 - Kalkulator napiwku');

//const bill = 187.50;
//const tipPercent = 10;
//const numberOfPeople = 3;

//const tipAmount = bill * tipPercent / 100;
//const totalCost = bill + tipAmount;
//const perPerson = totalCost / numberOfPeople;

//console.log ('Kwota napiwku', tipAmount);
//console.log ('Całkowity koszt', totalCost);
//console.log ('Koszt na osobę', perPerson);

//Zadanie 5.2 - Zadanie 2 — Czy mogę wejść do klubu?

//console.log ('Zadanie 5.2 — Czy mogę wejść do klubu?');

//let age1 = 25
//let hasId1 = true

//let age2 = 17
//let hasId2 = true

//let age3 = 20
//let hasId3 = false

//console.log ('Czy osoba 1 może wejść?', age1 >= 18 && hasId1 === true);
//console.log ('Czy osoba 2 może wejść?', age2 >= 18 && hasId2 === true);
//console.log ('Czy osoba 3 może wejść?', age3 >= 18 && hasId3 === true);

//Zadania s02e06

//Zadanie 6.1 

//console.log ('Zadanie 6.1 - Kalkulator biletów kinowych');
 
//function obliczCeneBiletu(wiek) {
//    if (wiek < 5) {
//        return ('bilet darmowy 0 zł');
//    } else if (wiek <= 18) {
//        return ('bilet ulgowy 15 zł');
//    } else if (wiek <= 64) {
//        return  ('bilet normalny 25 zł');
//    } else {
//        return ('bilet seniorski 10 zł');
//    }
//}

//console.log (obliczCeneBiletu(3));
//console.log (obliczCeneBiletu(12));
//console.log (obliczCeneBiletu(30));
//console.log (obliczCeneBiletu(70));

//Zadanie 6.2

///console.log ('Zadanie 6.2 - Odliczanie i filtrowanie liczb');

//function wypiszParzyste(max) {
//    for (let i = 1; i <= max; i++) {
//        if (i % 2 === 0) {
//            console.log(i);
//        }
//    }
//}

//wypiszParzyste(10);

//Zadanie 6.3

//console.log ('Zadanie 6.3 - Symulator oszczędzania')

//function ileMiesiecyNaCel(celOszczedzania, miesiecznaKwota) {
//    let sumaOszczednosci = 0;
//    let miesiace = 0;

//    while (sumaOszczednosci < celOszczedzania) {
//        sumaOszczednosci += miesiecznaKwota;
//        miesiace++;
//    } 

//    return miesiace;
//}

//console.log (ileMiesiecyNaCel (3000, 400));
//console.log(ileMiesiecyNaCel(1000, 500));

const mainTitle = document.querySelector("#main-title");
console.log(mainTitle.innerText);

mainTitle.innerText = "Tytuł został zmieniony!";
mainTitle.style.color = "tomato";

let counter = 0

const button = document.querySelector(".btn-action");
const box = document.querySelector(".box");

// console.log(button);
// console.log(box);

button.addEventListener("click", function() {
    counter++;
    box.innerText = "Liczba kliknięć: " + counter;
    mainTitle.classList.toggle("highlight");
});