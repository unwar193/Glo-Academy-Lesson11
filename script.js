'use strict';


const btn = document.querySelector('#btn');
const text = document.querySelector('#text');
const square = document.querySelector('#square');
const circle = document.querySelector('#circle');
const rangeInput = document.getElementById('range');
const rangeSpan = document.getElementById('range-span');


const changeColor = function () {
     const colorValue = text.value.trim();
     square.style.backgroundColor = colorValue;
     circle.style.display = 'none';

};

btn.addEventListener('click', changeColor);


rangeInput.addEventListener('input', function() {
    const value = rangeInput.value;

    rangeSpan.textContent = value;
    
    circle.style.width = value + '%';
    circle.style.height = value + '%';
});


console.log(btn);
console.dir(text);
console.dir(square);
