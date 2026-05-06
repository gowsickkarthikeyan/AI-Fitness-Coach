# ⚡ AI Fitness Coach v3

A full-featured React fitness dashboard with **user registration, login, Gemini AI chat, BMI tracking, workout plans, and weight progress logging**.

---

## 📁 File Structure

```
ai-fitness-coach/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                        # ReactDOM entry + AuthProvider wrapper
    ├── App.jsx                         # Root: auth gate → Login / Register / Dashboard
    │
    ├── styles/
    │   └── global.css                  # Google Fonts + resets + animations
    │
    ├── context/
    │   └── AuthContext.jsx             # Register / Login / Logout — stored in localStorage
    │
    ├── auth/
    │   ├── Register.jsx                # Multi-step registration form
    │   └── Login.jsx                   # Login form with session persistence
    │
    ├── data/
    │   └── mockData.js                 # WORKOUT_PLANS + KEYWORD_RESPONSES (fallback AI)
    │
    ├── utils/
    │   ├── bmi.js                      # calcBMI(), getBMICategory()
    │   └── gemini.js                   # askGemini() — Gemini 1.5 Flash API wrapper
    │
    ├── components/                     # Reusable UI primitives
    │   ├── Header.jsx
    │   ├── NavBar.jsx
    │   ├── BMIGauge.jsx
    │   ├── ChatBubble.jsx
    │   └── SparklineChart.jsx
    │
    └── tabs/
        ├── Dashboard.jsx               # Uses live user data from AuthContext
        ├── WorkoutPlan.jsx
        ├── AIChat.jsx                  # Gemini API + keyword fallback
        └── Progress.jsx
```

---

## 🛠️ Setup in VS Code

### Prerequisites
- **Node.js** v18+ → https://nodejs.org/
- **VS Code** → https://code.visualstudio.com/

### Steps

```bash
# 1. Unzip and enter the project folder
unzip ai-fitness-coach.zip
cd ai-fitness-coach

# 2. Open in VS Code
code .

# 3. Open the integrated terminal  (Ctrl + `)
# 4. Install dependencies
npm install

# 5. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔑 Gemini API Key Setup

1. Go to **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"** → copy the key (starts with `AIza…`)
4. **Register** in the app and paste your key into the **"Gemini API Key"** field
5. The AI Chat tab will now use real Gemini 1.5 Flash responses personalised to your profile

> **Without a key**: The AI Chat uses built-in keyword matching (still works, just simpler).

---

## 👤 How Auth Works

| Feature | Detail |
|---|---|
| Storage | `localStorage` (browser-local, no server needed) |
| Passwords | Stored in plain text — fine for local demo |
| Session | Persists across page refreshes via `localStorage` |
| Multi-user | Multiple accounts supported per browser |

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```

---

## 🔧 Recommended VS Code Extensions

| Extension | ID |
|---|---|
| ES7+ React Snippets | `dsznajder.es7-react-js-snippets` |
| Prettier | `esbenp.prettier-vscode` |
| ESLint | `dbaeumer.vscode-eslint` |
