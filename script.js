let boxes = document.querySelectorAll('.box');
let winMessage = document.querySelector('#win-message');
let displayWinner = document.querySelector('.display-winner');
let newBtn = document.querySelector('#new-game');
let resetBtn = document.querySelector('#reset-btn');

let turnX = true;
const WinPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

function showWinner(v) {
    winMessage.innerText = `Congratulation Winner is ${v}`;
    displayWinner.classList.remove('winner-none');
}

function checkWinner(){
    for(let pattern of WinPatterns){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
    if(val1=="X" && val2=="X" && val3=="X"){
        showWinner(val1);
    }
    if(val1=="O" && val2=="O" && val3=="O"){
        showWinner(val1);
    }}
}

boxes.forEach(function(box) {
    box.addEventListener("click", function() {
        if (box.innerText !== "") return; // prevent re-click
        if(turnX){
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

function resetgame(){
    for(let box of boxes){
        box.innerText="";
    }
    displayWinner.classList.add('winner-none');
}

newBtn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);
