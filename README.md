# 🧠 Memory Rush

A progressive memory card game built using HTML, CSS and vanilla JavaScript. Players must match identical cards before the countdown expires and complete three increasingly challenging levels.

## 🎮 Features

- Three progressive difficulty levels
- Randomized card arrangement using the Fisher–Yates shuffle algorithm
- Countdown timer for each level
- Real-time move counter
- Automatic level progression
- Different emoji themes for each level
- Increasing difficulty through shorter card reveal durations
- Game over, victory and restart functionality

## 📊 Difficulty Levels

| Level | Cards | Pairs | Time Limit |
|---|---:|---:|---:|
| Easy | 16 | 8 | 60 seconds |
| Medium | 24 | 12 | 75 seconds |
| Hard | 36 | 18 | 90 seconds |

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

## 🕹️ How to Play

1. Click **Start Game**.
2. Select two cards to reveal their emojis.
3. Match identical emojis to complete a pair.
4. Complete all pairs before the timer expires.
5. Progress through all three levels to win.
6. If time runs out, restart from Level 1.

## 📚 Concepts Implemented

- DOM manipulation
- Dynamic element creation
- Event listeners
- Fisher–Yates shuffle algorithm
- Asynchronous timers using `setTimeout()` and `setInterval()`
- Game-state management
- Reusable functions
- CSS Grid and Flexbox

## 🚀 How to Run Locally

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Click Start Game and enjoy!

## 📁 Project Structure

- `index.html` — Game structure
- `style.css` — Styling and layout
- `script.js` — Game logic and functionality

## 🔮 Future Improvements

- High-score tracking using localStorage
- Card flip animations
- Sound effects
- Improved mobile responsiveness

---

Built as a hands-on project to strengthen JavaScript and front-end development skills.