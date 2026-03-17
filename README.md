# FocusSphere — Immersive 3D Pomodoro Timer

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/react-18-61dafb)
![Vite](https://img.shields.io/badge/vite-5-646cff)

An interactive, 3D-powered Pomodoro timer PWA for deep focus work. Combines productivity techniques with immersive visualization to help you stay in flow state.

## ✨ Features

- **Immersive 3D Visualization** — Interactive 3D sphere with particle effects, powered by React Three Fiber
- **Pomodoro Timer** — Customizable focus (25m), short break (5m), and long break (15m) sessions
- **Gamification** — XP system, achievements, focus streaks, and productivity tracking
- **Task Management** — Organize tasks by priority and track progress through sessions
- **Stats Dashboard** — Visual activity heatmap, daily metrics, and performance insights
- **Achievements System** — 6 unlockable achievements to motivate progress
- **Offline Support** — PWA-capable; works as an installed app without internet
- **Mobile Responsive** — Fully responsive design (desktop sidebar + mobile tab bar)
- **Haptic Feedback** — Vibration API integration for tactile notifications
- **Custom Cursor** — Desktop-optimized pointer tracking effect
- **Persistent State** — Automatic save to localStorage via Zustand

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd focussphere-react

# Install dependencies (use --legacy-peer-deps for Node 18+)
npm install --legacy-peer-deps

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## 📁 Project Structure

```
focussphere-react/
├── index.html                     # App shell + PWA meta tags
├── vite.config.js                 # Vite + PWA plugin configuration
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                   # React entry point
    ├── styles/
    │   └── globals.css            # Design tokens, resets, animations
    ├── store/
    │   └── useStore.js            # Zustand store (localStorage persisted)
    │                              # ├─ Timer state (mode, running, timeLeft)
    │                              # ├─ User progress (XP, level, streak)
    │                              # ├─ Tasks & achievements
    │                              # └─ Settings & preferences
    ├── hooks/
    │   ├── useTimer.js            # Timer countdown + formatted time display
    │   └── useHaptics.js          # Vibration API wrapper
    └── components/
        ├── Layout.jsx             # Responsive shell (desktop/mobile)
        ├── Header.jsx             # Top bar: logo, streak, XP
        ├── TimerView.jsx          # Main timer UI + 3D canvas
        ├── Cursor.jsx             # Custom desktop cursor effect
        ├── MobileNav.jsx          # Mobile bottom tab bar
        ├── MobileContent.jsx      # Mobile panel renderer
        ├── three/
        │   ├── SceneCanvas.jsx    # React Three Fiber canvas + pointer tracking
        │   └── FocusSphere.jsx    # 3D sphere, particles, lights, animations
        └── sidebar/
            ├── Sidebar.jsx        # Desktop sidebar (4 tabs)
            ├── TasksTab.jsx       # Task list with add/delete/tracking
            ├── StatsTab.jsx       # Stats grid + activity heatmap
            ├── RewardsTab.jsx     # Achievements display
            └── SettingsTab.jsx    # Configuration & preferences
```

## 🛠 Tech Stack

| Layer         | Technology                       | Purpose                        |
|---------------|----------------------------------|--------------------------------|
| **UI**        | React 18                         | Component framework            |
| **Build**     | Vite 5                           | Fast dev server & bundling    |
| **3D**        | Three.js + React Three Fiber     | 3D graphics rendering         |
| **State**     | Zustand                          | Lightweight state management  |
| **Persist**   | localStorage (Zustand middleware)| Client-side data persistence  |
| **PWA**       | vite-plugin-pwa (Workbox)        | Service worker & installability |
| **Styling**   | CSS Modules + custom properties  | Scoped styles + design tokens  |
| **Routing**   | Single-page app (no router)      | Tab-based navigation          |
| **Linting**   | ESLint + React plugins           | Code quality                  |

## 🎮 Game Mechanics

### Timer Modes
- **Focus** (25 min, purple): Deep work session
- **Short Break** (5 min, cyan): Quick recovery
- **Long Break** (15 min, green): Extended rest

### Gamification
- **XP System** — Earn points for completed sessions
- **Leveling** — Unlock features as you level up
- **Streaks** — Maintain daily consistency
- **Achievements** — 6 badges to unlock:
  - 🔥 First Flame — 1 completed session
  - ⚡ Power Surge — 10 sessions
  - 🌙 Night Owl — 7-day streak
  - 🎯 Deep Focus — 100 sessions
  - 💎 Diamond Mind — 100 focus hours
  - 🚀 Velocity — 5 sessions in one day

### Task Tracking
- Add/edit/delete tasks
- Set session estimates
- Track completion progress
- Organize by priority and category

## 📱 PWA & Mobile Support

FocusSphere is a fully-featured Progressive Web App:

- **Installable** — Add to Home Screen on iOS (via Safari) and Android (via Chrome)
- **Offline Capable** — Works without internet via Workbox service worker
- **Responsive** — Desktop sidebar + mobile bottom tab navigation
- **Safe Areas** — Handles notched/bezel phones with safe-area-inset CSS
- **Haptic Feedback** — Vibration alerts on timer completion
- **Touch Optimized** — Custom cursor hidden on touch devices

### Install on Mobile
- **iOS**: Safari → Share → Add to Home Screen
- **Android**: Chrome → Menu → "Install app"

## 🔧 Configuration

### Timer Durations
Edit `src/store/useStore.js` to customize session lengths:
```javascript
export const MODES = {
  focus: { label: 'FOCUS',       dur: 25 * 60, ... },  // Adjust minutes
  short: { label: 'SHORT BREAK', dur:  5 * 60, ... },
  long:  { label: 'LONG BREAK',  dur: 15 * 60, ... },
};
```

### Theme Colors
Modify the `hex` and `gColor` values in `MODES` to change the 3D sphere colors.

### Default Tasks
Update `DEFAULT_TASKS` in `useStore.js` to customize initial task list.

## 🚀 Development

### Available Scripts

```bash
npm run dev       # Start Vite dev server (HMR enabled)
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
npm run lint      # Check code quality with ESLint
```

### Key Development Files

- **`vite.config.js`** — Vite config with PWA plugin
- **`index.html`** — Meta tags, PWA manifest link, viewport config
- **`src/styles/globals.css`** — Design tokens, animations, responsive utilities
- **`src/store/useStore.js`** — Full app state with localStorage persistence

### Hot Module Reloading (HMR)
Changes to components, styles, and store are automatically reflected in the browser.

## 📦 Extending FocusSphere

### Add Ambient Sounds
Implement in `TimerView.jsx` using Web Audio API:
```javascript
// Play background music on focus start
if (mode === 'focus' && running) {
  playAmbientSound('chillhop.mp3');
}
```

### Add Browser Notifications
Enhance `useTimer.js` to send push notifications on session complete:
```javascript
if (Notification.permission === 'granted') {
  new Notification('Focus session complete!');
}
```

### Integrate Backend
Replace localStorage with a backend API (Supabase, Firebase):
```javascript
// In useStore.js, swap persist middleware for API calls
const syncToBackend = async (state) => {
  await api.saveState(state);
};
```

### Add New Achievements
Extend `ACHIEVEMENTS` array in `useStore.js`:
```javascript
{ id: 'custom', icon: '🏆', name: 'Custom Badge', desc: '...', threshold: 50 }
```

### Custom Themes
Add theme objects to `MODES` with new colors and pass to `FocusSphere.jsx`.

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License — see the LICENSE file for details.
