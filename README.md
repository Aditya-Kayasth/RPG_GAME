# Swarajya RPG

An educational, interactive 2D RPG built with Phaser 3 that teaches the history of Chhatrapati Shivaji Maharaj and the Maratha Empire through gamified learning, environment exploration, and dynamic quizzes.

## Play Now

**Live Demo:** [https://swarajyarpg.netlify.app](https://swarajyarpg.netlify.app)

---

## About the Game

Swarajya RPG is a browser-based action RPG designed to make history engaging for students. Players explore a world filled with historical context — from Maratha forts and battlefields to intelligence networks and naval strategy. Rather than passive reading, history is delivered through NPC dialogue, environmental storytelling, and quiz challenges that reward curiosity and knowledge.

The game covers the life and legacy of Chhatrapati Shivaji Maharaj, the founding of the Maratha Empire, key battles, and the principles of Swarajya (self-rule).

---

## Key Features

- **Interactive History Quizzes:** Defeating enemies triggers an educational quiz instead of a traditional loot drop. Answer correctly to earn rewards.
- **Educational Environment:** Books, signposts, and NPCs throughout the world share verified historical facts about the Maratha Empire.
- **20-Question Bank:** Questions are drawn randomly from a pool covering forts, battles, treaties, key figures, and Maratha governance.
- **Responsive Design:** Playable on both desktop and mobile browsers.

---

## Local Setup

**Prerequisites:** Node.js installed on your machine.

**Install dependencies:**
```bash
npm install
```

> If you encounter an OpenSSL error on newer versions of Node.js, run this before `npm start`:
> ```bash
> $env:NODE_OPTIONS="--openssl-legacy-provider"
> ```

**Run locally:**
```bash
npm start
```

**Build for production:**
```bash
npm run build
```

---

## Credits

- Built with [Phaser 3](https://phaser.io/)
- Based on the [Luminus RPG](https://github.com/Sky-Alpha/luminus-rpg) open-source template by SkyAlpha
- Historical content sourced from verified records on Chhatrapati Shivaji Maharaj and the Maratha Empire
