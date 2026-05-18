let box = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");

let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");

let turn0 = true;
let winner = false;
let count = 0;

let winTurn = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

box.forEach((box)=>{
    box.addEventListener(("click"), ()=>{

        
        if (turn0){
            box.innerText = "O";
            box.classList.add("o");
            turn0 = false;
        }else{
            box.innerText = "X";
            box.classList.add("x");
            turn0 = true;
        }
        box.disabled = true;
        count++;
        checkWin();

    });
});

const resetGame = () =>{
    turn0 = true;
    count = 0;
    winner = false;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const checkWin =() => {
    for (let pattern of winTurn){
        let pos1Val = box[pattern[0]].innerText;
        let pos2Val = box[pattern[1]].innerText;
        let pos3Val = box[pattern[2]].innerText;

        if( pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                disableBoxes();
                showWinner(winner = pos1Val);   
            } 
        } 
    }
    if (count ===9 && !winner){
        Draw();
    }
};

const Draw = () => {
    msg.innerText = `It's a Draw! 🤝`;
    msgContainer.classList.remove("hide");
}

const showWinner = (winner) => {
    msg.innerText = `Player ${winner} Wins! 🎉`;
    msgContainer.classList.remove("hide");
}
const disableBoxes = ()=> {
    for(let boxes of box){
        boxes.disabled =true;
    }
}
const enableBoxes = ()=> {
    for(let boxes of box){
        boxes.disabled =false;
        boxes.innerText = "";
    }
}

 
reset.addEventListener(("click"), resetGame);

