'use strict';


const lufthansa = {
    airline : 'lufthansa',
    iataCode : 'LH',
    bookings: [],
    book: function (flightNum, name){
        console.log(`Penerbangan dengan kode: ${this.iataCode} ${flightNum} atas nama ${name}`);
        console.log(this);
        this.bookings.push({flight: `${this.iataCode} ${flightNum}`, name});
    },
    printtt : function(){console.log("press");}

}

const garuda = {
    airline : 'garuda',
    iataCode : 'GA',
    bookings: [],


}

const qatarAir = {
    airline : 'qatarAir',
    iataCode : 'QT',
    bookings: [],


}
lufthansa.book(213, 'Jody');

const newbook = lufthansa.book; /*object baru, context this akan hilang*/
// newbook(331, 'adam');
newbook.call(lufthansa, 331, 'adam');

newbook.call(garuda, 737, "puteri");

newbook.call(qatarAir, 545, 'Emier');

newbook.apply(garuda, [777, 'Adit']);

console.log(qatarAir);
// console.log(this);
lufthansa.planes = 300;
lufthansa.buyPlanes = function(){
    this.planes++;
    console.log(this.planes);
};

newbook.bind(qatarAir)(111, "ahemda");

const buyPlanes = lufthansa.buyPlanes.bind(lufthansa);

document.querySelector('.buy').addEventListener('click',
    buyPlanes);

console.log(lufthansa);

const pajak = function(rate, value){
    return value+value*rate;
}
console.log(pajak(0.3, 200));

const pajakVat = pajak.bind(null, 0.23 );
console.log(pajakVat(200));

const pajakPort = function(rate){
    return function(value){
        console.log(`${rate} ${value}`)
        return value+value*rate;
    }
}


const poll = {
    question: ' What is Your favourite programming language?',
    options:['0: Javascript','1: Python', '2: Rust', '3: C++'],
    answers: new Array(4).fill(0),
}


// task 1
const registerAnswer = function(){

    let promptShow = true;
    console.log(promptShow);
    while(promptShow){

        let jawaban = Number( prompt (' 0: Javascript\n 1: Python\n 2: Rust\n 3: C++', 'angka'));
       
        promptShow = jawaban < 0 || jawaban > 3;

        console.log(jawaban);
    }

}


// task 2
document.querySelector('.poll').addEventListener('click', registerAnswer);