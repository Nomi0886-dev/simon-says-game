let gamSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let high = 0;

let h2 = document.querySelector("h2");
let btns = ["red", "yellow", "green", "purple", "voilet", "pink"];
let highest = document.querySelector(".highest");

document.addEventListener("keypress", function() {
    if (started == false) {
        console.log("Game Started");
        started = true;
        levelUp();
    }
});
document.addEventListener("touchstart", function () {
    if(!started){
        started= true;
        levelUp();
    }
})

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function() {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.textContent = `Level : ${level}`;


    let randomIdx = Math.floor(Math.random() * btns.length);
    let randomClr = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomClr}`);
    gamSeq.push(randomClr);

    gameFlash(randomBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gamSeq[idx]) {
        if (userSeq.length == gamSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over! Your current <span>score</span> is <span>${level}</span> <br>Press Key to Start`;
        document.body.style.backgroundColor = "red";
        setTimeout( function () {
            document.body.style.backgroundColor = "white";
        }, 500);

        if (level > high){
            high = level;
        };
            highest.innerHTML = `Your <span>highest</span> score is <span>${high}</span>`;
        reset();
    }
    
}
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userClr = btn.getAttribute("id");
    userSeq.push(userClr);
    console.log(gamSeq);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gamSeq = [];
    userSeq = [];
    level = 0;
}

function startGame(event) {
    if (!started){
        event.preventDefault();
        started = true;
        levelUp();
    }
}


