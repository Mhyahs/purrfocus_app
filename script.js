// Timer variables
let timeLeft = 25 * 60; // 25 minutes in seconds
let timerInterval = null;
let isRunning = false;
let isPaused = false;
let focusStartTime = null;
let totalFocusTime = 0;

// Load settings from localStorage
function loadSettings() {
  const savedSettings = localStorage.getItem('pomodoroSettings');
  if (savedSettings) {
    const settings = JSON.parse(savedSettings);
    timeLeft = settings.focusMinutes * 60;
    updateDisplay();
  }
}

// Database
let db = null;

// Get DOM elements
const timerDisplay = document.getElementById("timer");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resumeButton = document.getElementById("resume");
const resetButton = document.getElementById("reset");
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

// Cat animation functions
function setCatState(state) {
  // Remove all animation classes
  cat.classList.remove('running', 'encouraging');
  
  switch(state) {
    case 'waiting':
      cat.textContent = '🐱';
      catMessage.textContent = 'Click Start to begin your focus session!';
      catMessage.classList.add('show');
      break;
    case 'working':
      cat.textContent = '😸';
      cat.classList.add('running');
      catMessage.textContent = 'Great job! Keep focusing! 💪';
      catMessage.classList.add('show');
      break;
    case 'paused':
      cat.textContent = '😿';
      catMessage.textContent = 'Paused... Ready to continue?';
      catMessage.classList.add('show');
      break;
    case 'encouraging':
      cat.textContent = '🎉';
      cat.classList.add('encouraging');
      catMessage.textContent = 'Amazing work! Time for a break!';
      catMessage.classList.add('show');
      break;
    case 'reset':
      cat.textContent = '🐱';
      catMessage.textContent = 'Ready for another focus session?';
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


// Initialize database
async function initDatabase() {
  try {
    db = new PomodoroDatabase();
    await db.init();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
}

// Save focus session to database
async function saveFocusSession() {
  if (!db || !focusStartTime) return;
  
  const sessionData = {
    duration: totalFocusTime,
    startTime: focusStartTime,
    endTime: new Date().toISOString(),
    completed: timeLeft === 0
  };
  
  try {
    await db.saveFocusSession(sessionData);
    console.log('Focus session saved to database');
  } catch (error) {
    console.error('Failed to save focus session:', error);
  }
}

// Show/hide buttons based on state
function updateButtonStates() {
  if (!isRunning && !isPaused) {
    // Initial state - only show Start
    startButton.classList.remove('hidden');
    pauseButton.classList.add('hidden');
    resumeButton.classList.add('hidden');
    resetButton.classList.add('hidden');
  } else if (isRunning) {
    // Running state - show Pause and Reset
    startButton.classList.add('hidden');
    pauseButton.classList.remove('hidden');
    resumeButton.classList.add('hidden');
    resetButton.classList.remove('hidden');
  } else if (isPaused) {
    // Paused state - show Resume and Reset
    startButton.classList.add('hidden');
    pauseButton.classList.add('hidden');
    resumeButton.classList.remove('hidden');
    resetButton.classList.remove('hidden');
  }
}

// Start timer
function startTimer() {
  isRunning = true;
  isPaused = false;
  focusStartTime = new Date().toISOString();
  totalFocusTime = 0;
  updateButtonStates();
  setCatState('working');
  hideCatMessage();
  
  timerInterval = setInterval(() => {
    timeLeft--;
    totalFocusTime++;
    updateDisplay();
    
    if (timeLeft <= 0) {
      stopTimer();
      setCatState('encouraging');
      hideCatMessage();
      // Save session to database
      saveFocusSession();
      // Show break page after a delay
      setTimeout(() => {
        window.location.href = 'break.html';
      }, 3000);
    }
  }, 1000);
}

// Pause timer
function pauseTimer() {
  isRunning = false;
  isPaused = true;
  clearInterval(timerInterval);
  updateButtonStates();
  setCatState('paused');
  hideCatMessage();
}

// Resume timer
function resumeTimer() {
  startTimer();
}

// Stop timer
function stopTimer() {
  isRunning = false;
  isPaused = false;
  clearInterval(timerInterval);
  updateButtonStates();
}

// Reset timer
function resetTimer() {
  stopTimer();
  // Load settings again to get the current focus time
  loadSettings();
  updateDisplay();
  updateButtonStates();
  setCatState('reset');
  hideCatMessage();
}

// Event listeners
startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resumeButton.addEventListener("click", resumeTimer);
resetButton.addEventListener("click", resetTimer);

// Initialize
async function initialize() {
  loadSettings();
  await initDatabase();
  updateDisplay();
  updateButtonStates();
  setCatState('waiting');
  hideCatMessage();
}

// Start initialization
initialize();
