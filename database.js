// Database management for Pomodoro app
class PomodoroDatabase {
  constructor() {
    this.dbName = 'PomodoroDB';
    this.version = 1;
    this.db = null;
  }

  // Initialize database
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // Create focus sessions store
        if (!db.objectStoreNames.contains('focusSessions')) {
          const focusStore = db.createObjectStore('focusSessions', { keyPath: 'id', autoIncrement: true });
          focusStore.createIndex('date', 'date', { unique: false });
          focusStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Create daily stats store
        if (!db.objectStoreNames.contains('dailyStats')) {
          const statsStore = db.createObjectStore('dailyStats', { keyPath: 'date' });
          statsStore.createIndex('date', 'date', { unique: true });
        }
      };
    });
  }

  // Save a focus session
  async saveFocusSession(sessionData) {
    const transaction = this.db.transaction(['focusSessions', 'dailyStats'], 'readwrite');
    const focusStore = transaction.objectStore('focusSessions');
    const statsStore = transaction.objectStore('dailyStats');

    const session = {
      ...sessionData,
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0] // YYYY-MM-DD format
    };

    // Save session
    await focusStore.add(session);

    // Update daily stats
    const today = session.date;
    const existingStats = await this.getDailyStats(today);
    
    const updatedStats = {
      date: today,
      totalFocusTime: (existingStats?.totalFocusTime || 0) + session.duration,
      sessionsCompleted: (existingStats?.sessionsCompleted || 0) + 1,
      lastUpdated: new Date().toISOString()
    };

    await statsStore.put(updatedStats);
    return session;
  }

  // Get daily stats
  async getDailyStats(date) {
    const transaction = this.db.transaction(['dailyStats'], 'readonly');
    const store = transaction.objectStore('dailyStats');
    const request = store.get(date);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get all daily stats for a date range
  async getStatsRange(startDate, endDate) {
    const transaction = this.db.transaction(['dailyStats'], 'readonly');
    const store = transaction.objectStore('dailyStats');
    const index = store.index('date');
    const range = IDBKeyRange.bound(startDate, endDate);
    const request = index.getAll(range);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get focus sessions for a specific date
  async getFocusSessions(date) {
    const transaction = this.db.transaction(['focusSessions'], 'readonly');
    const store = transaction.objectStore('focusSessions');
    const index = store.index('date');
    const request = index.getAll(date);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Get last 30 days stats for charts
  async getLast30DaysStats() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    return await this.getStatsRange(startDateStr, endDateStr);
  }

  // Get weekly stats
  async getWeeklyStats() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);
    
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    return await this.getStatsRange(startDateStr, endDateStr);
  }

  // Clear all data (for testing)
  async clearAllData() {
    const transaction = this.db.transaction(['focusSessions', 'dailyStats'], 'readwrite');
    await transaction.objectStore('focusSessions').clear();
    await transaction.objectStore('dailyStats').clear();
  }
}

// Export for use in other files
window.PomodoroDatabase = PomodoroDatabase;
