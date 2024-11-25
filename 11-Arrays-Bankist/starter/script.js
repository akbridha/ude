'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////


const user = 'Steven Thomas Williams';
const buatUserName = function(accObj){/*nerima nama object account, bukan string*/
  console.log(accObj);

  accObj.forEach(element => {
    
    element.userName = element.owner.toLowerCase().split(' ').map(word => word[0]).join('');
  });

}


// console.log(buatUserName(account1));


//buat ngecek isinya
console.log('Before');
accounts.map(function(akunKe){console.log(akunKe);});

// accounts.map(function(akun){buatUserName(akun)});
buatUserName(accounts);


// buatUserName(account1);


//cek after eksekusi
console.log('after');
accounts.map(function(akunKe){console.log(akunKe);});
// accounts.map(
//   function(acc){
//     console.log(buatUserName(acc.owner));
//   }
// );


// const contohReduce = movements.reduce((acc, curr)=> acc);



// const contohReduce = function reducce(arr){
//     return arr.reduce(function(acc, curr){
//         console.log(`akumulator : ${acc}`);
//         console.log(`Current : ${curr}`);
//         console.log(`totale ${acc+curr}`);
//         return acc+curr;
//       },0);
//     };
//     console.log(contohReduce(movements));
    
    const dataSatu =  [5, 2, 4, 1, 15, 8, 3];
    const dataDua = [16, 6, 10, 5, 6, 1, 4];

    const convertToHoomanAge = function(arr){
      return arr.map(element => element <= 2 ? element*2 : 16+element*4);
    }

    const filterPet = function(arr){
      // console.log(`Before filter : ${arr.length}`);
      return arr.filter(function(element){
        return element >= 18 ;
      });
    }
    
    const hitungMean = function (arrr){
      return arrr.reduce(function(acc, curr, i ,arr){
        // console.log(`arr ${arr}`);
        // console.log(`index ${i}`);
        return acc+curr;
      },0) / arrr.length;
    }

    const AIOChaining = function(array){
      // const hasil = array.map((arrs)=>arrs<=2? arrs*2:16+arrs*4).filter((arrs)=>{ return arrs >= 18;}).reduce((acc, curr, i, arr)=>{console.log(array.length);acc.sum += curr; acc.count = arr.length; return acc},{sum:0, count:0})
      // return hasil.sum/hasil.count };
      const hasil = array.map((arrs)=>arrs<=2? arrs*2:16+arrs*4).filter((arrs)=>{ return arrs >= 18;}).reduce((acc, curr, i, arr)=>{console.log(acc); return acc+curr/ arr.length;},0)
      return hasil };
    console.log(`Ini untuk hasil Chall #3 ${AIOChaining(dataDua)}`);
    console.log(...dataDua);
    
   const AIO = function(data){
     
     const humanAge = convertToHoomanAge(data);
     console.log(`humanAge : ${humanAge}`);
     
     const filteredPet = filterPet(humanAge);
     console.log(`filteredPet ${filteredPet}`);
    //  console.log(`After filter : ${filteredPet.length}`);
     
     const mean = hitungMean(filteredPet)
     console.log(`Rata-rata : ${mean}`);
    }

    AIO(dataDua);

    const UerToDollar = function(){

    }



    let sort = false;

  const showMovementRow = function(arrayAccount, sort){

    console.log(`Sort is ${sort}`);
    let CopyArrayAccount;
    console.log(...arrayAccount);
    if(sort){
      CopyArrayAccount = arrayAccount.slice().sort(function(a, b){
        console.log(` a : ${a}, b : ${b}`);
        return a > b ? 1 : -1;
      }
    );
    console.log(...CopyArrayAccount);
    }else{
    
     CopyArrayAccount = arrayAccount;
    }
    console.log(...CopyArrayAccount);
   
    containerMovements.innerHTML = '';
    // mengosongka baris yg sdh ada
    CopyArrayAccount.map(function(val, i, arr){
    // Buat elemen row baru
      const newRow = document.createElement('div');
      newRow.classList.add('movements__row');

      // Buat dan tambahkan kolom 'type'
      const newType = document.createElement('div');
      newType.classList.add('movements__type', `${val<0?'movements__type--withdrawal':'movements__type--deposit'}`);
      newType.textContent = `${i+1} ${ val>0 ? 'deposit':'withdrawal'}`;

      // Buat dan tambahkan kolom 'date'
      const newDate = document.createElement('div');
      newDate.classList.add('movements__date');
      newDate.textContent = '1 day ago';

      // Buat dan tambahkan kolom 'value'
      const newValue = document.createElement('div');
      newValue.classList.add('movements__value');
      newValue.textContent = `${val}€`;

      // Masukkan elemen-elemen baru ke dalam row baru
      newRow.appendChild(newType);
      newRow.appendChild(newDate);
      newRow.appendChild(newValue);
      
      // Tambahkan row baru ke dalam container
      containerMovements.appendChild(newRow);
    });
  }

    const EuroToDollar  = 1.1;

    console.log(
    movements.filter(function(oneMovement){
      return oneMovement > 0;

    }).map(function(oneMovement){return oneMovement*EuroToDollar}).reduce(function(acc, oneMovement){return acc+oneMovement},0)




    );

  const showTotalDepo = function(data){ return data.filter(data => data > 0).reduce((akumulator, current)=>akumulator+current);};

  const showTotalWithdrawal =  function(data){return Math.abs(data.filter(data => data < 0)
      .reduce(function(acc, curr, arr, rnadom){ return acc+curr},0)
    )};

  const showTotalInterest = function(akun){
    return akun.movements.filter(function(movement){return movement > 0}).map(function(mov){return mov*akun.interestRate/100}).reduce(function(acc, curr){return acc+curr},0);
  }
  const showBalance = (movements)=>movements.reduce((acc, curr)=>acc+curr);

  const temukanUser = function(us){ return accounts.find((anAccount)=> anAccount.userName === us) } ;
  
  const updateUi = function(){
    labelSumIn.textContent= `${showTotalDepo(userAcc.movements)}€`;
    labelSumOut.textContent = `${showTotalWithdrawal(userAcc.movements)}€`;
    labelSumInterest.textContent = `${showTotalInterest(userAcc)}€`;
   
    //mmasukkan balance ke dalam objeck
    userAcc.balance = showBalance(userAcc.movements);
    labelBalance.textContent = `${userAcc.balance}€`;
    containerApp.style.opacity = 100;

    labelWelcome.textContent = `Welcome Baccccc ${userAcc.owner}`;
    showMovementRow(userAcc.movements, sort);
    console.log(userAcc);
  }
  
  
  let userAcc;




  btnLogin.addEventListener('click',function(e){
    e.preventDefault();
    console.log("pressed");

    const us = inputLoginUsername.value;
    const pw = inputLoginPin.value;
    console.log(`UserName :${us}, Pin ${pw}`);
    userAcc = temukanUser(us,pw);
    alert(userAcc === undefined ? "Us or PIN salah": `Login Sebagai : ${userAcc.owner}`)  ;

    console.log(userAcc);
    if(userAcc){
    
      updateUi();

      }else{
        console.log('userAcc bernilai undefined sehingga proses menampilkan data skip');
      }



  });



const arrABC = ['a', 'b', 'c', 'z', 'y', 'g', 'f', 'e', 'r', 'k', 'p'];
  console.log(movements.sort());
  console.log(arrABC.sort());

  movements.sort(function (a, b){
    return a < b ?  1 : -1;
  });

  console.log(movements);


  // console.log(account1);

console.log(movements.find(function(el){return el < -400}));

const transferFund = function(){

  const amount = Number(inputTransferAmount.value);
  const akunPenerima = accounts.find(
    acc => acc.userName === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferAmount.value = '';
  inputTransferTo.value = inputTransferTo.value = '';
  if(amount > 0 && amount <= userAcc.balance && akunPenerima !== userAcc){
    alert(`Uang Sejumlah ${amount} ditransfer kepada ${akunPenerima.owner}`);
    akunPenerima.movements.push(amount);
    userAcc.movements.push(amount*-1);
    console.log(`Lagi login di siapa sih? -> ${userAcc}`);

    console.log(akunPenerima.movements);
  }else{
    
    alert(akunPenerima === undefined? 'Akun penerima tidak ditemukan' : `Jumlah transfer (${amount}) tidak cukup dengan salde yang ada (${userAcc.balance}) `);
  }

  updateUi();

}


const hapusAkun = function(){
  if(Number(inputClosePin.value) === userAcc.pin  && inputCloseUsername.value === userAcc.userName){
    const index = accounts.findIndex(function(el){return el.userName === userAcc.userName;});
    console.log("pin Benar");
    console.log(`Nomor index ${index}`);
    accounts.splice(index,1);
  }else{
    console.log("Pin Salah");
  }
  inputClosePin.value = inputClosePin.value = '';
  inputCloseUsername.value = inputCloseUsername.value='';

}

btnTransfer.addEventListener('click', (e)=>{
  e.preventDefault();
  // console.log(userAcc);
  transferFund();
}
);

btnClose.addEventListener('click', function(e){
  e.preventDefault();
  hapusAkun();

});


// flat and flatMap
const arr = [[1, 2, 3], [4, 5, 6], 7, 8];

console.log(arr.flat());

const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];

console.log(arrDeep.flat(2));
// flat
const overalBalance = accounts
  .map(acc => acc.movements)
  .flat()
  .reduce((acc, mov) => acc + mov, 0);

// flatMap
const overalBalance2 = accounts
  .flatMap(acc => acc.movements)
  .reduce((acc, mov) => acc + mov, 0);

  const owners = ['Jonas', 'Zach', 'Adam', 'Martha'];
  // owners.sort();
  console.log(...owners);


  btnSort.addEventListener('click', function(){

    showMovementRow(userAcc.movements, !sort);
    sort = !sort;
  })



const arrFill = new Array(7);
const arje = [1,2,3,4,5,6,7];

console.log(arje);
// arrFill.fill(2, 2, 6);
arrFill.fill(1,3, 5);
console.log(arrFill);
arje.fill(23, 1, 6);
console.log(arje);

const arform = Array.from({length:7},()=> 219);
console.log(arform);


const bankDepoSum = accounts
.map(function(el){return el.movements})
// .flat()
// .filter((l)=> l>0)
// .reduce((acc,curr)=>acc+curr)
;
  
  
  // ((el)=> el > 0)
  // .reduce((acc, curr)=> acc+curr);

  console.log(accounts);
  const danaBelow1000 = accounts.flatMap((satuAkun)=>satuAkun.movements).filter((f)=>f > 0);
  // const danaBelow1000 = accounts.flatMap((satuAkun)=>satuAkun.movements).filter((f)=>f > 0).reduce((count, current)=>current > 1000?  count + 1: count,0);
console.log(danaBelow1000);

let a = 10;

// console.log((a++));

console.log(...movements);
const {depo, tarik}  = movements.reduce((sum, cur)=>{
  cur > 0 ?  ++sum.depo :  ++sum.tarik;
//  sum['depo'] += 100;  
  // cur > 0 ? sum + 1 : sum;
  return sum;
},{depo : 0, tarik: 0});
console.log(`Menabung sebanyak ${depo} kali`);

const pengeculian = ['a', 'an', 'and', 'the', 'but', 'or', 'on', 'in', 'with'];
const bukanException = function(w){
  // console.log(`passsed param is ${w}`);
  for(let o = 0; o<pengeculian.length; o++){
    // console.log(`cheking the param ${pengeculian[o]}`);

    if(w === pengeculian[o]){
      // console.log(`w ${w} === ${pengeculian[o]}`);
      return false;
    }
  }
  return true;
}


const bukanExceptionJuga = function(word){

  return  pengeculian.includes(word)? false : true;
}
const titleWord = function(paragraph){
  const finale = function(){
    return paragraph.split(' ')
    .map(function(word){
      word = word.toLowerCase();
      
      if(bukanExceptionJuga(word)){

        const first = word[0].toUpperCase();
        
        
        const arr = word.split('');
        const rest = arr.slice(1);
        const restF = rest.join('');
        return `${first}${word.slice(1)}`
      }
      else{
        return word}
      }
    );
  }
  const arrword = finale();
  return arrword.join(' ');
}

// console.log(titleWord('this is A nice title'));
// console.log(titleWord('this is A LONG title but not too long'));
// console.log(titleWord('and here is another title with an EXAMPLE'));

// console.log(pengeculian.includes('and'));
const angkaTTl = ['1','9','6','07','2'];

const angkaUrutan = angkaTTl.sort();
console.log(angkaUrutan);
angkaTTl.splice(1,1);
console.log(angkaTTl);
console.log(angkaUrutan);


const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] }
];


// 1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion and add it to the object as a new property. Do NOT create a new array, simply loop over the array. Forumla: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)

const cariAjg = function(namaOwner){
  const ajgDitemukan = dogs.find((el)=>el.owners.includes(namaOwner)) ;
  return {
    owner : namaOwner,
    array : ajgDitemukan || 'Dog not Found'
  } ;
}

const cekPakan = function(ownerAndArray){
  if(ownerAndArray.array !== 'Dog not Found'){  const result =  kalkulasiPakan(ownerAndArray.array.recommendedFood, ownerAndArray.array.curFood);
    // const result = ? 'The dog eat less than recommended' :
    return `${ownerAndArray.owner}'s dog ${result}`;
  
  }else{
    return  `${ownerAndArray.owner}'s  ${ownerAndArray.array}`;
  }
}

const kalkulasiPakan = function(recommendedFood, actualFeeded){
  let result = 'empty';
  if(actualFeeded < recommendedFood){
    result = 'Food Is Less than Recommended';
  }else if(actualFeeded > recommendedFood){
    result = 'Food is Much than Recommended';
  }else if (actualFeeded === recommendedFood){
    result = 'Food is damn precise';
  }else{
    result = ' If else in anomaly';
  }

   return result;
}

 const masukanPropertiRecomObject = function (){
  const result = dogs.map(function(el){
    el.recommendedFood = el.weight*0.75*28;
    return el.hasOwnProperty('recommendedFood') ? 'Sukses' : 'Gagal nambah properti';
  });
  return result;
 }

let ownersEatTooLittle =[];
let ownersEatTooMuch = [];
function createArrayDogFoodStatus(){
  dogs.map(function(dogRow){
    if(kalkulasiPakan(dogRow.recommendedFood, dogRow.curFood) === 'Food Is Less than Recommended'){
      console.log('Kurang makan');
      dogRow.owners.map(function(nama){
        ownersEatTooLittle.push(nama);
      })
    }
    else if( kalkulasiPakan(dogRow.recommendedFood, dogRow.curFood) === 'Food is Much than Recommended'){
      console.log('Makan Berlebih');
      dogRow.owners.map(function(nama){
        ownersEatTooMuch.push(nama);
      })
    }
  });
}
console.log(masukanPropertiRecomObject());

createArrayDogFoodStatus();
console.log(ownersEatTooLittle);
console.log(ownersEatTooMuch);

console.log(cekPakan(cariAjg('Adul')));
console.log(cekPakan(cariAjg('Sarah')));





const dogsUrutan = dogs.sort(function(a,b){
  if (a.recommendedFood < b.recommendedFood) return 1;
  if (a.recommendedFood > b.recommendedFood) return -1;
});


console.log(dogs);
console.log(dogsUrutan);