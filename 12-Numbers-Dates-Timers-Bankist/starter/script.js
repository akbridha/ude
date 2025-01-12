'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

/////////////////////////////////////////////////
// Data

// DIFFERENT DATA! Contains movement dates, currency and locale

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-12-11T07:42:02.383Z',
    '2024-01-28T09:15:04.904Z',
    '2024-04-01T10:17:24.185Z',
    '2024-05-08T14:11:59.604Z',
    '2024-10-27T17:01:17.194Z',
    '2024-11-19T23:36:17.929Z',
    '2024-11-24T10:51:36.790Z',
    '2024-11-25T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-12-11T13:15:33.035Z',
    '2024-01-28T09:15:04.904Z',
    '2024-04-01T10:17:24.185Z',
    '2024-11-25T14:11:59.604Z',
    '2024-11-22T17:01:17.194Z',
    '2024-11-20T23:36:17.929Z',
    '2024-11-12T10:51:36.790Z',
    '2024-11-24T10:51:36.790Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

/////////////////////////////////////////////////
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



let currentAccount;
const waktuAwal = 70;
let waktu = waktuAwal;
/////////////////////////////////////////////////
// Functions


const sesuaikanNegara = function (tgl ){  /*menerima format tttt/bb/hh*/
  if(tgl.includes('/'))
    {  const tglToCommaSep = new Date (tgl.replaceAll('/', ', '));
      const tglLocal = new Intl.DateTimeFormat(currentAccount.locale).format(tglToCommaSep);
      const objectWaktu = {
        hour : 'numeric',
        minute : 'numeric',
        day : 'numeric',
        month : 'long',
        year : 'numeric',
        weekday : 'long'
      }
      return  tglLocal;
    }else
    return tgl

}

const formatHariTerdekatDisplay = function(tgl){
  const konversiKeHari = function(intDate){
    return Math.floor((Math.abs(intDate - new Date())) / (1000 * 60 * 60 * 24));
  }
  console.log(`ini passed ke dalam hari dekat  ${tgl}`);
  const StrMod = tgl.replaceAll('/', ', ');
  console.log(`ini Hasil strMod ${StrMod}`);

  const hari = konversiKeHari(new Date(StrMod).getTime());

  if(hari >= 7){
    // return new Intl.DateTimeFormat('en-US').format(new Date(StrMod));
    return tgl;
  }else if(hari === 0){
    return 'Today';
  }else if(hari === 1){
    return 'Yesterday';
  }else if(hari <= 7){
    return `${hari} hari yang lalu.`;
  }else{
    return 'Perhitungan Error';
  }

}

const konversiTgl = function(arrayTgl, formatIso){ /**hanya menerima array dan format iso,, tidak dengan KonversiTgl(2001, 03, 03) */
  // console.log(`'ini arraytgl dari param' ${arrayTgl}`);
  const tgl = arrayTgl? new Date(arrayTgl) : new Date() ;
  // console.log(`'ini hasil dari assignment' ${tgl}`);
  
  if(formatIso){
    return tgl.toISOString();
  }else{
    const tahun =  tgl.getFullYear();
    const bulan = `${tgl.getMonth()+1}`;
    const hari = `${tgl.getDate()}`;
    const jam = `${tgl.getHours()}`;
    console.log(`'ini hasil dari get' ${tahun},${bulan},${hari},${jam}`);
    console.log('==========');
    return `${tahun}/${bulan}/${hari}`;
  }
  // return `${tahun},${bulan},${hari},${jam}`;
}

const displayMovements = function (akun, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? akun.movements.slice().sort((a, b) => a - b) : akun.movements;

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';
    const valueBaseUserLocale = new Intl.NumberFormat(
      currentAccount.locale,
      {style: 'currency',
        currency: currentAccount.currency
      }
    ).format(mov);
    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
        <div class="movements__date">${sesuaikanNegara(formatHariTerdekatDisplay(konversiTgl(akun.movementsDates[i], false)))}</div>
        <div class="movements__value">${valueBaseUserLocale}</div>
        </div>
        `;
        
        // <div class="movements__value">${mov.toFixed(1)}€</div>
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = new Intl.NumberFormat(currentAccount.locale,
    {style : "currency",
      currency : currentAccount.currency

    }
  ).format(acc.balance);
  // labelBalance.textContent = `${acc.balance.toFixed(2)}€`;
};

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
    labelSumIn.textContent = new Intl.NumberFormat(currentAccount.locale,
      {style : "currency",
        currency : currentAccount.currency
      }).format(incomes);
  // labelSumIn.textContent = `${incomes.toFixed(2)}€`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = new Intl.NumberFormat(currentAccount.locale,
    {style : "currency",
      currency : currentAccount.currency
    }).format(Math.abs(out));
  // labelSumOut.textContent = `${Math.abs(out).toFixed(2)}€`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      // console.log(arr);
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = new Intl.NumberFormat(currentAccount.locale,
    {style : "currency",
      currency : currentAccount.currency
    }).format(interest);
  // labelSumInterest.textContent = `${interest.toFixed(2)}€`;
};

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);

const updateUI = function (acc) {
  // Display movements
  displayMovements(acc);

  // Display balance
  calcDisplayBalance(acc);

  // Display summary
  calcDisplaySummary(acc);

  waktu = waktuAwal;
};
const logOut = function(){
  labelWelcome.textContent = 'Log in to get started';
  containerApp.style.opacity = 0;
  currentAccount = null;
  waktu = waktuAwal ;
}

const runData = function(regulerLogin){
  currentAccount = regulerLogin === undefined? account2 : accounts.find(
    acc => acc.username === inputLoginUsername.value 
  );
  console.log(currentAccount);

  // if (currentAccount?.pin === Number(inputLoginPin.value)) {

    // Display UI and message
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    // Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    // Update UI
    updateUI(currentAccount);
    // const tahun = new Date().getFullYear(); 
    // const bulan = `${new Date().getMonth()+1}`.padStart(2, 0);
    // const tgl = `${new Date().getDay()}`.padStart(2, 0); 

    labelDate.textContent = sesuaikanNegara(konversiTgl(null, false));

    // labelDate.textContent = new Intl.DateTimeFormat(currentAccount.locale).format(new Date());
  // } pair of 'IF'


  // Timer
  const hitungan =  setInterval(function(){
    waktu = waktu - 1;
  
    console.log(waktu);
    if(waktu === 0){
      clearInterval(hitungan)
      logOut();
      
    }
  
    labelTimer.textContent = `${Math.floor(waktu/60).toString().padStart(2, "0")}:${(waktu%60).toString().padStart(2, '0')}`;
  }, 1000);

}



///////////////////////////////////////
// Event handlers


btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();

  runData(true);
});




btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance >= amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // Doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);
    // add movement date
    receiverAcc.movementsDates.push(konversiTgl(null, true));
    currentAccount.movementsDates.push(konversiTgl(null, true));

    // Update UI
    updateUI(currentAccount);
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Number(inputLoanAmount.value);

  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    // Add movement
    currentAccount.movements.push(amount);

   // add movement date
  //  currentAccount.movementsDates.push(new Date(konversiTgl()).toISOString());
   currentAccount.movementsDates.push(konversiTgl(null, true));

    // Update UI
    updateUI(currentAccount);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );
    console.log(index);
    // .indexOf(23)

    // Delete account
    accounts.splice(index, 1);

    // Hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// runData();

// const tgl = new Date();
// const masaDepan = new Date(2332,3,4);
// console.log(+masaDepan);
// const hariIni = new Date(2332,0,0);

// const hariYangLewat = function (masaDepan , hariIni){
//   return (masaDepan - hariIni) / (1000 * 60 * 60 * 24);
// }

// console.log(`Ini hari yang lewat ${hariYangLewat(masaDepan , hariIni)}`);



// console.log(`Ini Round dari 33.333 => ${Math.round(33.333)}`);
// console.log(`Ini ceil dari 33.333 => ${Math.ceil(33.333)}`);
// console.log(`Ini floor dari 33.333 => ${Math.floor(33.333)}`);


// console.log(Number.MAX_SAFE_INTEGER);
// console.log(81*9);
// console.log(new Date());
// console.log(new Intl.DateTimeFormat('en-Us').format(new Date()));

console.log('halo/'.includes('/'));



// console.log(new Date().getFullYear());
// console.log(new Date().getMonth());
// console.log(new Date().getDate());
// console.log(new Date().getHours());
// console.log(new Date().getMinutes());
// console.log(new Date().getSeconds());
// console.log(new Date().getMilliseconds());
// console.log(new Date().getUTCFullYear());

function greet(hayan, hayawan){
  console.log(`'babyk' ${hayan} dan ${hayawan}`);
}
// setTimeout(greet, 5000, 'ajg', 'dogo');





setTimeout(function(){
  const now = new Date();
  console.log(now);
  // clearInterval(hitungan);
},10000);
