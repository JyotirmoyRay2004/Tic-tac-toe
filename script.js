let boxes=document.querySelectorAll(".box")
let resetbtn=document.querySelector(".reset")
let newgamebtn=document.querySelector(".newbtn")
let msg=document.querySelector(".msg")
let winmsg=document.querySelector(".winmsg")
let turn=true;
const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame=()=>{
    turn=true;
    enableBoxes();
    msg.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if (box.innerText !== "") return;
        if(turn){
            box.innerText="O";
            turn=false;
        }
        else{
            box.innerText="X";
            turn=true;
        }
      checkwinner();
    });
});
const disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showwinner=(Winner)=>{
    winmsg.innerText=`Congrats winner is ${Winner}`;
    msg.classList.remove("hide");
    disabledBoxes();
}
const checkwinner=()=>{
    for(  patterns of win){
       let val1= boxes[patterns[0]].innerText;
          let val2=  boxes[patterns[1]].innerText;
           let val3= boxes[patterns[2]].innerText;
           if(val1!="" && val2!="" && val3!=""){
            if(val1==val2 && val2==val3){
               console.log("winner",val1);
                showwinner(val1);
            }
           }
    }
   
};
newgamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);