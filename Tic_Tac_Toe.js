let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn_O = true;  //player_X or player_O

// 2D Arrays:

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

// reset game function

const resetgame = () =>{
    turn_O = true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

// Adding event listener for each box for making it clickable

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn_O){                               //playerO prints o and then makes it false for playerx turn
            box.innerText = "O";
            turn_O = false;
        } else {                                   //playerx prints x and makes it true for playero turn
            box.innerText = "X";
            turn_O = true;
        }
        box.disabled = true;

        checkWinner();                             //function calling for checking winner
    })
})

// disabling boxes to stop after winning

const disablebox = () => {
    for (let box of boxes){
        box.disabled = true;
    }
}

const enableboxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations! The Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablebox();
}

const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText
        let pos2val = boxes[pattern[1]].innerText
        let pos3val = boxes[pattern[2]].innerText

        if (pos1val != "" && pos2val !="" && pos3val !=""){
            if (pos1val === pos2val && pos2val === pos3val){
                console.log("Winner", pos1val);

                showWinner(pos1val);
            }
        }
    }
}

// adding event listener on new and reset button:

newbtn.addEventListener("click", resetgame);
resetBtn.addEventListener("click", resetgame);