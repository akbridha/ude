'use strict';


const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNewgames = document.querySelector('.btn--newGames');
const displayScore01 = document.getElementById('score--0');
const displayScore02 = document.getElementById('score--1');
const displayCurrentScore01 = document.getElementById('current--0');
const displayCurrentScore02 = document.getElementById('current--1');
const dadu = document. querySelector('.dice');
let activePlayer = 1;
let Score01 = 0;
let Score02 = 0;
let currentScore01 = 0;
let currentScore02 = 0;

// hilangkan dadu
dadu.classList.add('hidden');

displayScore01.innerHTML = 0;
displayScore02.textContent = 0;
displayCurrentScore01.textContent = 0;
displayCurrentScore02.textContent = 0;

// main event handler
document.addEventListener('click', cetak);




function rollDice(){
    // trunc supaya bilangan bulaat ?
    // "+1" antisipasi supaya tidak menghasilkan 0
    return Math.trunc(Math.random()*6)+1;
}
function showDice(v){
    var img = `dice-${v}.png`;
    dadu.src = img;
    dadu.classList.remove('hidden');
}

function addCurrentScore(activePlayer, v){
    if(activePlayer == 1){       
        currentScore01 = currentScore01 + v;
        displayCurrentScore01.textContent = currentScore01;
    }else{
        currentScore02 = currentScore02 + v;
        displayCurrentScore02.textContent = currentScore02;
        
    }
    
}
function switchPlayer(){
    if(activePlayer == 1){
        Score01 = Score01 + currentScore01;
        displayScore01.textContent = Score01;
        currentScore01 = 0;
        displayCurrentScore01.textContent = currentScore01;
        activePlayer = 2;
    }else if(activePlayer == 2){
        Score02 = Score02 +currentScore02;
        displayScore02.textContent = Score02;
        currentScore02 = 0;
        displayCurrentScore02.textContent = currentScore02;
        activePlayer = 1;
    }
}
function addScoreToSum(activePlayer){

}

function cetak(e){
    console.log(e.target.classList.value);
    if(e.target.classList.value == "btn btn--roll"){
        console.log("roll");
        const val = rollDice();
        addCurrentScore(activePlayer,val);
        showDice(val); 
        if(val == 1){ 
            switchPlayer();
        }else{
        }
    }
    else if(e.target.classList.value == "btn btn--hold"){
        
        console.log("Hold");
        
    }
    else if(e.target.classList.value == "btn btn--new"){
        
        console.log("New game");
    }else{
        console.log("tombol tidak dikenali");
    }


}