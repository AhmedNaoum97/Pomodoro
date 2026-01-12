// ----- POMODORO SETTINGS -----
const WORK_DURATION = 25 * 60;    // 25 minutes in seconds
const SHORT_BREAK_DURATION = 5 * 60; // 5 minutes in seconds
const LONG_BREAK_DURATION = 15 * 60; // 15 minutes in seconds

// ----- TIMER STATE -----
let currentDuration = WORK_DURATION;  // Current duration (work or break)


// ----- TIMER VARIABLES -----
let remainingTime = currentDuration;  // How many seconds left
let timerId = null;  // Id of our interval, so we can stop it later
let isRunning = false;  // Are we currently counting down?

// ----- DOM ELEMENTS -----
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const workBtn = document.getElementById("work-btn");
const shortBreakBtn = document.getElementById("short-break-btn");
const longBreakBtn = document.getElementById("long-break-btn");


// ----- FORMAT SECONDS INTO MM:SS -----
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const minutesStr = String(minutes).padStart(2, "0");
  const secondsStr = String(secs).padStart(2, "0");

  return `${minutesStr}:${secondsStr}`;
}

// ----- UPDATE DISPLAY -----
function updateDisplay() {
  timerDisplay.textContent = formatTime(remainingTime);
}

// Initialize the display when page loads
updateDisplay();

//  ----- COUNTDOWN LOGIC -----
function startTimer() {
  // If it is already running, do nothing
  if (isRunning) {
    return;
  }

  isRunning = true;

  timerId = setInterval(() => {
    // Decrease the remaining time by 1
    remainingTime--;

    // Update what the user sees
    updateDisplay();

    // If time is up, stop the timer
    if (remainingTime <= 0) {
      clearInterval(timerId);
      isRunning = false;
      remainingTime = 0;
      updateDisplay();
      alert("Time is up! Take a break or exit.");
    }
  }, 1000);
}

function pauseTimer() {
    // If it is not running, do nothing
    if (!isRunning) {
        return;
    }
    clearInterval(timerId);  // Stop the interval
    isRunning = false;  // Mark the timer as not running
}

function resetTimer(){
  // Stop any running timer
  clearInterval(timerId);
  isRunning = false; // Mark the timer as not running


  // Reset remaining time
  remainingTime = currentDuration;

  // Update the display to show the full time for current session
  updateDisplay();
}

//
function setSession(durationInSeconds) {
  // Stop any running timer
  clearInterval(timerId);
  isRunning = false; // Mark the timer as not running

  // Update current duration and remaining time
  currentDuration = durationInSeconds;
  remainingTime = currentDuration;

  // Update the display
  updateDisplay();

  // Remove "active" class from all session buttons
  workBtn.classList.remove("active-session");
  shortBreakBtn.classList.remove("active-session");
  longBreakBtn.classList.remove("active-session");

  // Add "active" class only to the selected session button
  if (durationInSeconds === WORK_DURATION) {
    workBtn.classList.add("active-session");
  } else if (durationInSeconds === SHORT_BREAK_DURATION) {
    shortBreakBtn.classList.add("active-session");
  } else if (durationInSeconds === LONG_BREAK_DURATION) {
    longBreakBtn.classList.add("active-session");
  }
}


// ----- EVENT LISTENERS -----
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

workBtn.addEventListener("click", () => {
  setSession(WORK_DURATION);
});

shortBreakBtn.addEventListener("click", () => {
  setSession(SHORT_BREAK_DURATION);
});

longBreakBtn.addEventListener("click", () => {
  setSession(LONG_BREAK_DURATION);
});