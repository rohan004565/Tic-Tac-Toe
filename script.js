let boxes = document.querySelectorAll(".box");
let rstBtn = document.querySelector("#rstBtn");
let newGameBtn = document.querySelector("#newBtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnX = true;

const winPatterns = [[0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7], [2, 5, 8], [2, 4, 6], [3, 4, 5], [6, 7, 8]];

const resetGame = () => {
  turnX = true;
  msgContainer.classList.add("hide");
  enableBoxes();
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if(turnX){
      box.innerHTML = "X";
      turnX = false;
    }else{
      box.innerHTML = "O";
      turnX = true;
    }
    box.disabled = true;

    checkWinner();
  });
});



const enableBoxes = () => {
  for (let box of boxes){
    box.disabled = false;
    box.innerText = "";
  }
}
const disableBoxes = () =>{
  for (let box of boxes){
    box.disabled = true;
  }
}
const showWinner= (winner) => {
  msg.innerHTML = `Congratulations , Winner is ${winner} !!`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for(let pattern of winPatterns){
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText
    let pos3 = boxes[pattern[2]].innerText
    
    if(pos1 != "" && pos2 != "" && pos3 != ""){ 
      if((pos1 == pos2) && (pos2 == pos3)){
  
        showWinner(pos1);
      }
    }
  }
}

newGameBtn.addEventListener("click", resetGame);
rstBtn.addEventListener("click", resetGame);