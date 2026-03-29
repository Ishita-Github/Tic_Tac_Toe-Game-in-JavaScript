let boxes=document.querySelectorAll(".Box");
let winnerMsg=document.querySelector("#winnermsg");
let resetBtn=document.querySelector("#Reset");
let turnO=true;
let count=0;
const winningPatterns=[
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
];
let drawGame=()=>{
    winnerMsg.innerText="Game is Draw";
    winnerMsg.classList.remove("hide");
}
const checkingWinner=()=>{
    for(pattern of winningPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if(pos1!=""&&pos2!=""&&pos3!=""){
            if((pos1===pos2)&&(pos1===pos3)){
                    for(let box of boxes){
                       box.disabled=true;
                    }
                winnerMsg.innerText="Winner is "+pos1;
                winnerMsg.classList.remove("hide");
                return true;
            }
        }
    }
    return false; 
}
function resetGame(){
    turnO=true;
    count=0;
    for(let box of boxes){
        box.innerText="";
        box.disabled=false;
    }
    winnerMsg.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if (turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        count++;
        checkingWinner();
        let isWinner=checkingWinner();
        if(count==9 && !isWinner){
            winnerMsg.innerText="Game is Draw";
            winnerMsg.classList.remove("hide");
        }
    });
});
resetBtn.addEventListener("click",resetGame);