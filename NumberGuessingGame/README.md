# 🎯 Number Guessing Game

A visually dynamic and architecturally clean Number Guessing Game built using modern frontend engineering practices.

This project goes beyond a simple guessing game — it demonstrates private state management, accessibility support, persistent storage, and clean modular JavaScript structure.

---

## 🚀 Live Features

- 🎲 Random number generation (1–100)
- 🔁 Duplicate guess detection
- 🧠 Smart feedback (Too High / Too Low / Correct)
- 🏆 Best Score persistence using `localStorage`
- 🎉 Animated win feedback
- 📱 Fully responsive layout
- ♿ Accessibility support with `aria-live`
- 🔒 Encapsulated state using IIFE (no global pollution)

---

## 🧠 How It Works

1. A random secret number between 1 and 100 is generated.
2. User submits guesses via a form.
3. Each guess is validated:
   - Must be an integer
   - Must be between 1 and 100
   - Must not be previously guessed
4. Game provides instant feedback:
   - 📈 Too High
   - 📉 Too Low
   - 🏆 Correct
5. Attempts are tracked.
6. Best score is saved in `localStorage`.

---

## 🏗️ Technical Highlights

### ✅ Architecture
- JavaScript wrapped inside an **IIFE Module Pattern**
- No global scope pollution
- Private state variables
- Clean separation of structure (HTML), style (CSS), and behavior (JS)

### ✅ Accessibility (A11y)
- `aria-live="polite"` for dynamic feedback announcements
- Semantic `<form>` structure
- Proper input labeling
- Keyboard support (Enter key submission)

### ✅ Validation
- Strict RegEx validation (`^\d+$`)
- Prevents scientific notation (`1e2`)
- Blocks invalid characters
- Duplicate guess detection

### ✅ UI / UX
- Animated feedback cards
- Micro-interactions (shake, pop, transitions)
- Gradient animated background
- Glassmorphism card design
- Mobile-first responsive layout

---

## 📂 Project Structure

```
number-guessing-game/
│
├── index.html
├── style.css
└── script.js
```

---

## 💾 Local Storage Used

| Key | Purpose |
|------|----------|
| `guess_best_score` | Stores the user's best attempt count |

---

## 🛠️ Technologies Used

- HTML5
- CSS3 (Custom properties + animations)
- Vanilla JavaScript (ES6+)
- localStorage API

---

## 📈 Portfolio Level

**Architecture Level:** Senior-ready  
**UI Quality:** Production-grade  
**Project Scope:** Interactive Frontend Application  

---

## 🔮 Possible Future Improvements

- Difficulty modes (1–50, 1–500)
- Timer / Speed mode
- Leaderboard system
- Multiplayer mode (WebSockets)
- Unit testing with Vitest
- Build tooling (Vite)

---

## 👨‍💻 Author

Built as part of a frontend portfolio to demonstrate:
- Clean architecture
- State management
- Accessibility awareness
- Interactive UI engineering

© 2026 Number Guessing Game
