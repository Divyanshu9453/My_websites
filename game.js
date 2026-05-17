let btns = document.querySelectorAll(".btn");
let resbtns = document.querySelector("#resbtn");
let msg= document.querySelector("#msg");
let newbtns = document.querySelector("#newbtn");
let msgcont = document.querySelector(".msg-container");


let playerO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];



btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log("Baṭām ṭipal rahali ha' ");
        if(playerO){
            btn.innerText ="O";
            btn.classList.add("o-style");
            btn.classList.add("colorin");
            playerO = false;
        }
        else{
            btn.innerText = "X";
            btn.classList.remove("o-style");
            playerO = true;
            btn.classList.remove("colorin");
        }
        btn.disabled = true;
        checkWinner();
    })
});

const disablebtns = () => {
    for ( let btn of btns ) {
        btn.disabled=true;
    }
}

const enablebtns = () => {
    for ( let btn of btns ) {
        btn.disabled=false;
        btn.innerText="";
    }
}

const resetbtns = () => {
    playerO=true;
    enablebtns();
    msgcont.classList.add("hide");
}


const showWinner = (element) => {
    msg.innerText=`Congratulations! Winner is ${element}`;
    msgcont.classList.remove("hide");
    disablebtns();
}

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = btns[pattern[0]].innerText;
        let pos2val = btns[pattern[1]].innerText;
        let pos3val = btns[pattern[2]].innerText;
        if ( pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner " );
                showWinner(pos1val);
            }
        }
    }
}

newbtns.addEventListener("click", resetbtns);
resbtns.addEventListener("click", resetbtns);