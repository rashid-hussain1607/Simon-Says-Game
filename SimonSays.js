let gameSeq = [];
let userSeq = [];

let btns = ["red","yellow","purple","green"];

let start = false;
let level = 0;
let h2 = document.querySelector("h2");
let strtBtn = document.querySelector(".start")
let score = 0;
let highestScore = 0;
strtBtn.addEventListener("click",function(){
    if(start==false){
        start =true;
    }
    levelup();
    strtBtn.disabled = true;
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300);
}

function usesrFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },300);
}
function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn  = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx){
    
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        score = level-1;
        h2.innerHTML = `Game Over your score was : <b>${score}</b>`;
        if(highestScore<score) highestScore = score;
        let hScore = document.createElement("h3");
        hScore.innerHTML = `Your Highest Score was : ${highestScore}`;
        h2.append(hScore);
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
        strtBtn.disabled = false;
        strtBtn.innerText = "Restart"
    }
}

function btnPress(){
    if(start == false){
        return;
    }
    let btn = this;
    usesrFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn")

for(btn of allBtns){
    btn.addEventListener("click",btnPress);   
}

function reset(){
    gameSeq = [];
    userSeq = [];
    level = 0;
    start = false;

}