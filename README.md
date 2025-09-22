# ⏳ PurrFocus — Minimal, Playful Pomodoro Timer

[![Deployment Status](https://img.shields.io/badge/Deployed%20on-Vercel-24292e?style=for-the-badge&logo=vercel)](https://purrfocus.vercel.app/)

PurrFocus is a clean, lightweight Pomodoro timer with a playful cat companion. It helps you focus using structured focus/break cycles, keeps your daily stats, and looks great on any device.

Live app: **[purrfocus.vercel.app](https://purrfocus.vercel.app/)**

---

## ✨ Features

- **Focus + Break cycles**: 25–5 by default, fully editable in Settings
- **Start / Pause / Resume / Reset** controls with clear button states
- **Stateful UI**: cute emoji cat reacts to states (waiting, working, paused, finished)
- **Persistent settings**: your custom durations are saved via `localStorage`
- **Session logging**: focus sessions are saved locally using **IndexedDB**
- **Analytics dashboard**: daily/weekly stats and charts powered by **Chart.js**
- **Responsive design**: optimized for mobile, tablet, and desktop
- **Multi‑page flow**: `index.html` (focus), `break.html` (break), `settings.html`, `analytics.html`

---

## 🧭 App Structure

```
pomodoro/
├─ index.html        # Focus page (main timer)
├─ script.js         # Focus timer logic + DB save + UI state
├─ break.html        # Break timer page
├─ break.js          # Break timer logic
├─ settings.html     # Edit focus/break durations
├─ settings.js       # Settings persistence (localStorage)
├─ analytics.html    # Charts & stats dashboard
├─ analytics.js      # Chart.js setup + data aggregation
├─ database.js       # IndexedDB wrapper for sessions & daily stats
└─ README.md
```

---

## 🛠️ Tech Stack

- **HTML + CSS + Vanilla JavaScript** (no framework)
- **Chart.js** for charts
- **IndexedDB** for local session storage
- **localStorage** for user settings
- **Vercel** for deployment

---

## ⚙️ Local Setup

No build step is required. You can open the files directly or serve the folder with a simple static server.

### Option A) Open directly
- Open `index.html` in your browser

### Option B) Serve locally (recommended)
```bash
git clone https://github.com/Mhyahs/pomodoro-app.git
cd pomodoro-app

# Using Python 3
python3 -m http.server 5173
# or using Node (if you have it)
npx serve . -l 5173 --single
```
Then visit `http://localhost:5173/` in your browser.

---

## 🔧 Key Behaviors

- When you press Reset, the timer resets to your current Settings values (not hardcoded 25/5)
- On focus completion, you’re redirected to the Break page
- Sessions are saved to IndexedDB; Analytics aggregates daily/weekly totals
- Settings (focus/break durations) persist via localStorage

---

## 📸 Screens/Pages

- `index.html`: Focus timer with cat and controls
- `break.html`: Break timer with suggestions
- `settings.html`: Adjust durations and presets
- `analytics.html`: Charts for daily focus and session distribution

---

## 🧪 Troubleshooting

- Charts look too large or cause scrolling:
  - The app sets canvas max sizes and responsive rules. If you self‑host, ensure no extra CSS overrides.
- Data not appearing in Analytics:
  - Complete at least one focus session; data is stored locally (IndexedDB). Clear storage to reset.
- Custom durations didn’t reset properly:
  - Ensure you changed times in Settings; Reset reads from localStorage each time.

---

## 🚢 Deployment

The app is static — deploy to any static host. This repo uses **Vercel**.

- Preview/Production URL: `https://purrfocus.vercel.app/`

---

## 🤝 Contributing

Issues and PRs are welcome. Ideas:

- Better cat animations (SVG / Lottie)
- Long‑break cycles and auto‑advance
- PWA support (installable, offline)
- Export CSV for sessions

---

## 📄 License

MIT — do whatever you like, attribution appreciated.

