
const timerdisplay = document.getElementById("timer")
const startPauseBtn = document.getElementById("start-pause")
const restBtn = document.getElementById("reset")
const min10 = document.querySelector(".time-10")
const min15 = document.querySelector(".time-15")
const min20 = document.querySelector(".time-20")
const min25 = document.querySelector(".time-25")
let timerRunning = false
let timeLeft = 1499; // 25min in seconds
let countdown 


function formatTime(seconds){
    const mins = Math.floor(seconds/60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateDisplay(){
    timerdisplay.textContent = formatTime(timeLeft)
}

function startTimer() {
  countdown = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(countdown);
      timerRunning = false;
      startPauseBtn.textContent = "Start";
      return;
    }
    timeLeft--;
    updateDisplay();
  }, 1000);
}
min10.addEventListener("click", function(){
    timeLeft = 600
    timerdisplay.textContent = "10:00"
})
min15.addEventListener("click", function(){
    timeLeft = 900
    timerdisplay.textContent = "15:00"
})
min20.addEventListener("click", function(){
    timeLeft = 1200
    timerdisplay.textContent = "20:00"
})
min25.addEventListener("click", function(){
    timeLeft = 1500
    timerdisplay.textContent = "25:00"
})


startPauseBtn.addEventListener("click", function(){
    if(!timerRunning){
        startTimer()
        timerRunning = true
        startPauseBtn.textContent = "Pause"

    }else {
        clearInterval(countdown)
        timerRunning = false
        startPauseBtn.textContent = "Start"
    }
})
// Reset
restBtn.addEventListener("click", function () {
  clearInterval(countdown);
  timeLeft = 1500;
  timerRunning = false;
  updateDisplay();
  startPauseBtn.textContent = "Start";
});

// Initial display
updateDisplay();