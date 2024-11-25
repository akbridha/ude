'use strict';

const tombolS = document.querySelector('.show-modal');
const tombolDua = document.querySelector('#tombol_2');
const tombolTiga = document.querySelector('#tombol_3');
const tombolH = document.querySelector('.hide-modal');
const closeBtn = document.querySelector('.close-modal')
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
function showModal(){

    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
    console.log('asid');
}
function hideModal(){

    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}
tombolS.addEventListener('click',showModal);
tombolDua.addEventListener('click', showModal);
tombolTiga.addEventListener('click',showModal);

tombolH.addEventListener('click', hideModal);
closeBtn.addEventListener('click', hideModal);
overlay.addEventListener('click',hideModal);