let input = document.getElementById('inputtype');
let buttons = document.querySelectorAll('button');

let number = "";
let all = Array.from(buttons);
all.forEach((buttons) => {
    buttons.addEventListener('click', (t) => {
       if (t.target.innerHTML == '=') {
          number = eval(number);
          input.value = number;
       }else if (t.target.innerHTML == 'AC') {
          number = "";
          input.value = number;
       }else if (t.target.innerHTML == 'DEL') {
          number = number.substring(0, number.length-1);
          input.value = number;
       }else{
          number += t.target.innerHTML;
          input.value = number;
       }
    })
});