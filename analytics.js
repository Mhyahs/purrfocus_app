// Analytics page functionality
let db = null;

// Initialize analytics
async function initAnalytics() {
  try {
    db = new PomodoroDatabase();
    await db.init();
    await loadAnalytics();
  } catch (error) {
    console.error('Failed to initialize analytics:', error);
    showError('Failed to load analytics data');
  }
}

// Load and display analytics data
async function loadAnalytics() {
  try {
    // Get today's stats
    const today = new Date().toISOString().split('T')[0];
    const todayStats = await db.getDailyStats(today);
    
    // Get weekly stats
    const weeklyStats = await db.getWeeklyStats();
    
    // Get last 7 days for chart
    const last7Days = await getLast7DaysData();
    
    // Update stat cards
    updateStatCards(todayStats, weeklyStats);
    
    // Create charts
    createDailyChart(last7Days);
    createSessionsChart(weeklyStats);
    
  } catch (error) {
    console.error('Error loading analytics:', error);
    showError('Error loading analytics data');
  }
}

// Get last 7 days data
async function getLast7DaysData() {
  const data = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const stats = await db.getDailyStats(dateStr);
    data.push({
      date: dateStr,
      focusTime: stats?.totalFocusTime || 0,
      sessions: stats?.sessionsCompleted || 0
    });
  }
  
  return data;
}

// Update stat cards
function updateStatCards(todayStats, weeklyStats) {
  // Today's focus time
  const todayFocus = document.getElementById('todayFocus');
  todayFocus.textContent = todayStats?.totalFocusTime || 0;
  
  // Today's sessions
  const todaySessions = document.getElementById('todaySessions');
  todaySessions.textContent = todayStats?.sessionsCompleted || 0;
  
  // Weekly focus time
  const weekFocus = document.getElementById('weekFocus');
  const weekTotal = weeklyStats.reduce((sum, day) => sum + (day.totalFocusTime || 0), 0);
  weekFocus.textContent = weekTotal;
  
  // Total sessions
  const totalSessions = document.getElementById('totalSessions');
  const totalSessionsCount = weeklyStats.reduce((sum, day) => sum + (day.sessionsCompleted || 0), 0);
  totalSessions.textContent = totalSessionsCount;
}

// Create daily focus time chart
function createDailyChart(data) {
  const ctx = document.getElementById('dailyChart').getContext('2d');
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(day => {
        const date = new Date(day.date);
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      }),
      datasets: [{
        label: 'Focus Time (minutes)',
        data: data.map(day => day.focusTime),
        borderColor: 'rgba(255, 255, 255, 0.8)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: 'white',
            font: {
              size: 12
            }
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: 'white',
            maxRotation: 45,
            font: {
              size: 10
            }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        y: {
          ticks: {
            color: 'white',
            font: {
              size: 10
            }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

// Create sessions distribution chart
function createSessionsChart(data) {
  const ctx = document.getElementById('sessionsChart').getContext('2d');
  
  // Group sessions by time of day
  const timeSlots = {
    'Morning (6-12)': 0,
    'Afternoon (12-18)': 0,
    'Evening (18-24)': 0,
    'Night (0-6)': 0
  };
  
  // This is a simplified version - in a real app, you'd get session times from the database
  data.forEach(day => {
    const sessions = day.sessionsCompleted || 0;
    // Distribute sessions randomly for demo purposes
    const morning = Math.floor(sessions * 0.4);
    const afternoon = Math.floor(sessions * 0.4);
    const evening = Math.floor(sessions * 0.2);
    
    timeSlots['Morning (6-12)'] += morning;
    timeSlots['Afternoon (12-18)'] += afternoon;
    timeSlots['Evening (18-24)'] += evening;
  });
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(timeSlots),
      datasets: [{
        data: Object.values(timeSlots),
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)'
        ],
        borderColor: 'rgba(255, 255, 255, 0.8)',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: 'white',
            font: {
              size: 12
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

// Show error message
function showError(message) {
  const container = document.querySelector('.container');
  container.innerHTML = `
    <div class="header">
      <h1>❌ Error</h1>
      <p>${message}</p>
      <div class="navigation">
        <a href="index.html" class="nav-button">🏠 Back to Timer</a>
      </div>
    </div>
  `;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initAnalytics);
