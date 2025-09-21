// Settings page functionality
let settings = {
  focusMinutes: 25,
  breakMinutes: 5
};

// Load settings from localStorage
function loadSettings() {
  const savedSettings = localStorage.getItem('pomodoroSettings');
  if (savedSettings) {
    settings = JSON.parse(savedSettings);
  }
  
  // Update form inputs
  document.getElementById('focusMinutes').value = settings.focusMinutes;
  document.getElementById('breakMinutes').value = settings.breakMinutes;
  
  // Update preset button states
  updatePresetButtons();
}

// Save settings to localStorage
function saveSettings() {
  localStorage.setItem('pomodoroSettings', JSON.stringify(settings));
  showSuccessMessage();
}

// Update preset button states
function updatePresetButtons() {
  // Focus preset buttons
  document.querySelectorAll('[data-focus]').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.focus) === settings.focusMinutes) {
      btn.classList.add('active');
    }
  });
  
  // Break preset buttons
  document.querySelectorAll('[data-break]').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.break) === settings.breakMinutes) {
      btn.classList.add('active');
    }
  });
}

// Show success message
function showSuccessMessage() {
  const message = document.getElementById('successMessage');
  message.style.display = 'block';
  setTimeout(() => {
    message.style.display = 'none';
  }, 3000);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  loadSettings();
  
  // Focus time input
  const focusInput = document.getElementById('focusMinutes');
  focusInput.addEventListener('input', function() {
    settings.focusMinutes = parseInt(this.value) || 25;
    updatePresetButtons();
  });
  
  // Break time input
  const breakInput = document.getElementById('breakMinutes');
  breakInput.addEventListener('input', function() {
    settings.breakMinutes = parseInt(this.value) || 5;
    updatePresetButtons();
  });
  
  // Focus preset buttons
  document.querySelectorAll('[data-focus]').forEach(btn => {
    btn.addEventListener('click', function() {
      settings.focusMinutes = parseInt(this.dataset.focus);
      focusInput.value = settings.focusMinutes;
      updatePresetButtons();
    });
  });
  
  // Break preset buttons
  document.querySelectorAll('[data-break]').forEach(btn => {
    btn.addEventListener('click', function() {
      settings.breakMinutes = parseInt(this.dataset.break);
      breakInput.value = settings.breakMinutes;
      updatePresetButtons();
    });
  });
  
  // Save button
  document.getElementById('saveSettings').addEventListener('click', function() {
    // Validate inputs
    const focusMinutes = parseInt(focusInput.value);
    const breakMinutes = parseInt(breakInput.value);
    
    if (focusMinutes < 1 || focusMinutes > 60) {
      alert('Focus time must be between 1 and 60 minutes');
      return;
    }
    
    if (breakMinutes < 1 || breakMinutes > 30) {
      alert('Break time must be between 1 and 30 minutes');
      return;
    }
    
    settings.focusMinutes = focusMinutes;
    settings.breakMinutes = breakMinutes;
    
    saveSettings();
  });
});
