// Break Timer variables
let timeLeft = 5 * 60; // 5 minutes in seconds
let timerInterval = null;
let isRunning = false;
let isPaused = false;

// Load break settings from localStorage
function loadBreakSettings() {
  const savedSettings = localStorage.getItem('pomodoroSettings');
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    timeLeft = settings.breakMinutes * 60;
    updateDisplay();
  }
}

// Get DOM elements
const timerDisplay = document.getElementById("timer");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resumeButton = document.getElementById("resume");
const resetButton = document.getElementById("reset");
const backToFocusButton = document.getElementById("backToFocus");
const cat = document.getElementById("cat");
const catMessage = document.getElementById("catMessage");

// Format time as MM:SS
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Update timer display
function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
}

// Cat animation functions for break
function setCatState(state) {
  // Remove all animation classes
  cat.classList.remove('celebrating');
  
  switch(state) {
    case 'waiting':
      cat.textContent = '😴';
      catMessage.textContent = 'Time to relax! You earned this break! 🎉';
      catMessage.classList.add('show');
      break;
    case 'relaxing':
      cat.textContent = '😌';
      catMessage.textContent = 'Enjoy your break! Take it easy! 😊';
      catMessage.classList.add('show');
      break;
    case 'paused':
      cat.textContent = '😑';
      catMessage.textContent = 'Break paused... Ready to continue relaxing?';
      catMessage.classList.add('show');
      break;
    case 'finished':
      cat.textContent = '💪';
      cat.classList.add('celebrating');
      catMessage.textContent = 'Break time over! Ready to focus again?';
      catMessage.classList.add('show');
      break;
    case 'reset':
      cat.textContent = '😴';
      catMessage.textContent = 'Ready for another break?';
      catMessage.classList.add('show');
      break;
  }
}

// Hide cat message after delay
function hideCatMessage() {
  setTimeout(() => {
    catMessage.classList.remove('show');
  }, 3000);
}

// Show/hide buttons based on state
function updateButtonStates() {
  if (!isRunning && !isPaused) {
    // Initial state - show Start and Back to Focus
    startButton.classList.remove('hidden');
    pauseButton.classList.add('hidden');
    resumeButton.classList.add('hidden');
    resetButton.classList.add('hidden');
    backToFocusButton.classList.remove('hidden');
  } else if (isRunning) {
    // Running state - show Pause, Reset, and Back to Focus
    startButton.classList.add('hidden');
    pauseButton.classList.remove('hidden');
    resumeButton.classList.add('hidden');
    resetButton.classList.remove('hidden');
    backToFocusButton.classList.remove('hidden');
  } else if (isPaused) {
    // Paused state - show Resume, Reset, and Back to Focus
    startButton.classList.add('hidden');
    pauseButton.classList.add('hidden');
    resumeButton.classList.remove('hidden');
    resetButton.classList.remove('hidden');
    backToFocusButton.classList.remove('hidden');
  }
}

// Start break timer
function startBreak() {
  isRunning = true;
  isPaused = false;
  updateButtonStates();
  setCatState('relaxing');
  hideCatMessage();
  
  timerInterval = setInterval(() => {
    timeLeft--;
    updateDisplay();
    
    if (timeLeft <= 0) {
      stopBreak();
      setCatState('finished');
      hideCatMessage();
      // Show option to go back to focus after a delay
      setTimeout(() => {
        if (confirm("Break time is over! Ready to start another focus session?")) {
          window.location.href = 'index.html';
        }
      }, 2000);
    }
  }, 1000);
}

// Pause break timer
function pauseBreak() {
  isRunning = false;
  isPaused = true;
  clearInterval(timerInterval);
  updateButtonStates();
  setCatState('paused');
  hideCatMessage();
}

// Resume break timer
function resumeBreak() {
  startBreak();
}

// Stop break timer
function stopBreak() {
  isRunning = false;
  isPaused = false;
  clearInterval(timerInterval);
  updateButtonStates();
}

// Reset break timer
function resetBreak() {
  stopBreak();
  // Load settings again to get the current break time
  loadBreakSettings();
  updateDisplay();
  updateButtonStates();
  setCatState('reset');
  hideCatMessage();
}

// Go back to focus session
function backToFocus() {
  if (confirm("Are you sure you want to skip your break and go back to focus?")) {
    window.location.href = 'index.html';
  }
}

// Event listeners
startButton.addEventListener("click", startBreak);
pauseButton.addEventListener("click", pauseBreak);
resumeButton.addEventListener("click", resumeBreak);
resetButton.addEventListener("click", resetBreak);
backToFocusButton.addEventListener("click", backToFocus);

// Initialize
loadBreakSettings();
updateDisplay();
updateButtonStates();
setCatState('waiting');
hideCatMessage();
