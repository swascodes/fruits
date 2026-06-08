# 🧱 BlockHarvest: Fruit Sorter

A Minecraft-themed endless runner fruit sorting arcade game built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🎮 How to Play

Fruits approach from the distant horizon. Sort them before they reach you! You must identify if the fruit is fresh or rotten based purely on its appearance.

- **⬅ Left Arrow** → Rotten Basket
- **➡ Right Arrow** → Fresh Basket
- **Mobile**: Tap the on-screen buttons

### Scoring & Rules
- ✅ Correct sort: **+10 points**
- ❌ Wrong sort: **-5 points**
- Starting score: **20 points**
- **Game Over Conditions:**
  - Score reaches **0**.
  - **3 consecutive wrong** at the very beginning (beginner protection).
  - **Missed Fruit**: Letting a fruit reach the bottom without sorting it results in an immediate Game Over.

### Difficulty
Speed increases every 100 points (capped at Level 10 for human playability).

## 🧠 Concepts & Workflow Applied

This game uses several advanced web development concepts to achieve a smooth arcade feel within the browser:

### 1. Pseudo-3D Approach System
The core mechanic relies on a CSS-driven pseudo-3D effect to simulate fruits flying towards the player from the horizon:
- A `requestAnimationFrame` game loop continuously updates a `progress` value (from 0 to 1) for the current fruit.
- This `progress` value directly interpolates CSS properties:
  - **Scale:** Grows from tiny (`0.15`) to full size (`1.0`).
  - **Position (Y):** Moves from the top horizon (`5%`) down towards the player (`60%`).
  - **Opacity:** Fades in from the distance (`0.3` to `1.0`).
- Because these properties (`transform` and `opacity`) are GPU-accelerated, the animation remains a smooth 60 FPS without needing a WebGL canvas.

### 2. State Machine Architecture
The application flow is managed as a simple finite state machine within `App.tsx`. 
- **Phases:** `menu` → `countdown` → `playing` → `gameover`
- This ensures clean transitions and prevents impossible states (like sorting a fruit while on the game over screen).

### 3. Audio Synthesis
Instead of relying on external `.mp3` or `.wav` files (which cost bandwidth and loading time), the game uses the browser's native **Web Audio API** to synthesize retro chiptune sounds dynamically using oscillators (square and sawtooth waves).

## 🚀 Development

```bash
npm install
npm run dev
```

## 📦 Production Build

```bash
npm run build
npm run preview
```

## 🌐 Deployment

### Render (Recommended Step-by-Step)
Render is an excellent platform for hosting static Vite applications.

1. **Push your code to GitHub:** Ensure your project is in a GitHub repository.
2. **Log into Render:** Go to [Render.com](https://render.com/) and sign in with GitHub.
3. **New Static Site:** Click the "New" button and select **Static Site**.
4. **Connect Repository:** Find your GitHub repository in the list and click "Connect".
5. **Configure Settings:**
   - **Name:** Choose a name for your site (e.g., `blockharvest-game`).
   - **Branch:** `main` (or your default branch).
   - **Build Command:** `npm run build`
   - **Publish directory:** `dist`
6. **Deploy:** Click "Create Static Site". Render will build and deploy your game automatically.

### Vercel
1. Connect your GitHub repo to [Vercel](https://vercel.com)
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Netlify
1. Connect your GitHub repo to [Netlify](https://netlify.com)
2. Build Command: `npm run build`
3. Publish Directory: `dist`

The `base: './'` in `vite.config.ts` ensures relative paths work on any subdirectory.

## 🛠 Tech Stack

- **React 19** — UI components
- **TypeScript** — Type safety
- **Tailwind CSS 3** — Utility-first styling
- **Framer Motion** — Animations
- **Vite** — Build tooling
- **Web Audio API** — Retro sound effects

## 📁 Project Structure

```
src/
├── components/        # React components
│   ├── Background.tsx # Minecraft pixel landscape
│   ├── Basket.tsx     # Sorting baskets
│   ├── Countdown.tsx  # 3-2-1-GO countdown
│   ├── FloatingScore.tsx # +10/-5 floating text
│   ├── Fruit.tsx      # Pseudo-3D fruit approach
│   ├── GameOver.tsx   # Game over stats screen
│   ├── HUD.tsx        # Score, level, high score
│   ├── LevelUp.tsx    # Level up overlay
│   ├── MobileControls.tsx # Touch buttons
│   ├── Particles.tsx  # Pixel particle effects
│   └── StartScreen.tsx # Title screen
├── data/
│   └── fruits.ts      # Pixel-art SVG fruit definitions
├── hooks/
│   ├── useGameLoop.ts # requestAnimationFrame loop
│   └── useKeyboard.ts # Arrow key handler
├── utils/
│   ├── levels.ts      # Difficulty scaling
│   ├── scoring.ts     # Score logic
│   └── sounds.ts      # Web Audio API sounds
├── types.ts           # TypeScript types
├── App.tsx            # Main game state machine
├── main.tsx           # React entry point
└── index.css          # Tailwind + custom styles
```
