let gameseq = [];
let userseq = [];

let btns =['pink','orange','blue','purple'];

let started = false;
let level =0;

let highest = 0;

let h4 = document.querySelector('h4');
let keypressCounter = 0;
document.addEventListener("keypress",function(){
if(keypressCounter == 0){
    if(started == false)
    {
        console.log("game started");
        started = true;
    }
    levelUp();
    keypressCounter++;
}

else{
    flashwrong();
    h4.innerText = "you cannot press key twice\nPress any key to start again";
    reset();
    
}
    
});


function btnflash(btn){
    btn.classList.add('flash');
    setTimeout(function (){
        btn.classList.remove("flash");
    },300);
}

function btnflashuser(btn){
    btn.classList.add('userflash');
    setTimeout(function (){
        btn.classList.remove("userflash");
    },300);
}

function levelUp(){
    userseq=[];
    level++;
    h4.innerText = `level : ${level}`;
    let random = Math.floor(Math.random() * 4);
    let randomcolor = btns[random];
    let randombtn = document.querySelector(`#${randomcolor}`);
    btnflash(randombtn);
    gameseq.push(randomcolor);
    
}

function checkans(index){
 if(level>highest)
 {
    highest = level;
 }

    if(userseq[index] ==gameseq[index])
    {
        if(userseq.length == gameseq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h4.innerHTML = `Game over! Your score was <b>${level}</b><br><br>Highest score : ${highest}<br>press any key to start`;
        flashwrong();
        reset();
    }
}

function btnpress (){
    console.log(this);
    let btn = this;
    btnflashuser(btn);
    usercolor = btn.getAttribute('id');
    userseq.push(usercolor);
    checkans(userseq.length-1);
}

let allbtns = document.querySelectorAll('.innerbox');
    for(let btn of allbtns){
        btn.addEventListener("click",btnpress);
    }

function reset()
{
    gameseq = [];
    userseq = [];
    started = false;
    level = 0;
    keypressCounter = 0;
}

function flashwrong(){
    body = document.querySelector("body");
    body.style.backgroundColor = "red";
    setTimeout(() => {
        body.style.backgroundColor = "";
    }, 500);
}