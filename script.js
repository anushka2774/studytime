let time = 1500;
let timer;

function saveProfile(){

    let name = document.getElementById("name").value;
    let birthday = document.getElementById("birthday").value;

    document.getElementById("greeting").innerHTML =
        `Hello ${name} 🐰<br>Birthday: ${birthday} 🎂`;
}

function setTimer(){

    let mins = document.getElementById("minutes").value;

    if(mins > 0){
        time = mins * 60;
        updateDisplay();
    }
}

function updateDisplay(){

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerText =
        `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}

function startTimer(){

    clearInterval(timer);

    timer = setInterval(() => {

        if(time > 0){
            time--;
            updateDisplay();
        }

    },1000);
}

function pauseTimer(){
    clearInterval(timer);
}

function stopTimer(){

    clearInterval(timer);

    time = 1500;

    updateDisplay();
}

updateDisplay();