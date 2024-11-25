'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
};

console.log(restaurant.starterMenu);

let {openingHours, mainMenu} = restaurant;

console.log(openingHours);
console.log(mainMenu);
console.log(restaurant.categories);
console.log(openingHours);


const ambil = function(){
  const kalimat = buku.judul+ " ditulis oleh " + buku.penulis;
  return kalimat;
}
const buku = {judul :"Belajar JS",
              penulis : "john doe",
              tahun : 2021
}
const mobilOG = {
  merk: 'Toyota',
  model: 'Avanza',
  tahun: 2019
};

const mobilCP = {...mobilOG};
mobilCP.tahun = 2020;
mobilCP.warna = "irenkk";

console.log(mobilOG);
console.log(mobilCP);

// console.log(buku);
// console.log("ini judul");
// console.log(ambil());

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

console.log(game);

const{odds : ajege, date: tanggal}= game;
console.log(...restaurant.mainMenu);

const allMenu = [...restaurant.mainMenu,...restaurant.starterMenu];
for( const item of allMenu){
  console.log(item);
}

const proper = Object.keys(openingHours);
console.log(proper);

const arr = restaurant.categories;

console.log(arr);

for( const y of Object.keys(restaurant)){
  console.log(y);
}


const greet = (gret)=>(nama)=>
    
    console.log(`${gret} ${nama}` );
  



const higherGreet = greet('hey');

higherGreet("Bambank");

const lufthansa = {
  airlines : "Lufthansa",
  iataCode: "LF",
  bookings : [],
  book(flightsNum, passenger){
    console.log(`Nomor penerbangan ${flightsNum} atas nama ${passenger}`);
    this.bookings.push("")
    
    
    
  }

}
document.body.append(document.createElement('textarea'));
document.body.append(document.createElement('button'));


// function toUpperString (str) {return str.toUpperCase};

// function toUpperString (str) {
  //   const strUp = str.toUpperCase();
  //   return strUp
  // };
  function convertString(string){
    
    /*4 */
    
    /*3 */
    const toUpperString = str=> str[0].toUpperCase() + str.slice(1);
  
    
  /*1 */
  const splitted = (str)=> str.split("_");
  
  /*2 */
  const[firstWord, secondWord] = splitted(string);
  
  

  return `${firstWord}${toUpperString(secondWord)}`;
  
  // const toUpperString = str => str[0].toUpperCase(); 
  // const splitted = str => str.split("_"); 
  // const [firstWord, secondWord] = splitted(string); 
  // return `${toUpperString(firstWord)} ${toUpperString(secondWord)}`;
  
}


const proceed =  function (){
  
  const raw = document.querySelector('textarea').value;
  
  const arrStr =  raw.split('\n');
  console.log(...arrStr);
  
  arrStr.map(function(element, i)  {
    // console.log(`element ${element} i:${i} arr: ${arr}`)
    
    
    element = element.toLowerCase();
    element = (convertString(element));

    let cekSpasi = '';
    for(let x = 0 ; x < element.length ; x++)
    {
      if(element[x] !== " "){
      cekSpasi = `${cekSpasi}${element[x]}`;
      }
    }

    element = cekSpasi;

    // while(element[0] ===' '){
    //   element = element.slice(0);
    // }
    // if(element[0] ===' '){
    //   console.log('karakter pertama adalah spasi');
    // }
    
    
    const symbol = function(i) {
      let ceklis = '';
      for(let x = 0 ; x <=i; x ++){
        ceklis = `${ceklis}✅`;
      };
      return ceklis;
    };



    console.log(`${element} ${symbol(i)} `)

  } );




}
document.querySelector('button').addEventListener('click',function(){proceed();});