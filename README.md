# Donut Packing Game (Vanilla JS)

A small interactive web mini-game built with **pure HTML/CSS/JavaScript** (no frameworks). The game matches the provided UI specs:

- Static scene: **1024 x 560**
- Donut hover: **scale 1.2**
- Click donuts to pack them into boxes (**2 donuts per box**)
- Donut “fly” animation to the box (**500ms**)
- After each box is filled:
  - The box visually closes (lid overlay)
  - A new box appears with **fade-in 1000ms**
  - Clicking is blocked during animations
- When all donuts are packed:
  - Title disappears
  - Question + input + button appear
- Button + input state styling:
  - Active: `#56C3EA`
  - Hover: `#52B9DE`
  - Error: `#F84E5D`
  - Success: `#8EBF80`
  - Disabled: `#D9D9D9`

## Run locally

Any static server works.

### Option 1: Python

```bash
python3 -m http.server 8080
```

Open:

- `http://localhost:8080`

### Option 2: VS Code Live Server

Right-click `index.html` -> **Open with Live Server**.

## Project structure

```text
math-app/
  index.html
  styles/
    main.css
  scripts/
    constants.js
    utils.js
    game.js
    main.js
  assets/
    fonts/
      NotoSans-Regular.ttf
    images/
      background.svg
      box.svg
      box_opacity.svg
      donut.svg
```

## Architecture overview

- `scripts/constants.js`
  - Central place for all configuration and color constants.
  - Also includes layout constants so JS animations match CSS layout.

- `scripts/utils.js`
  - Small DOM and animation helpers.
  - Includes `calculateBoxSlotPosition()` used for the donut fly animation.

- `scripts/game.js`
  - Main state machine (playing / animating / question / error / success).
  - Creates donuts + boxes.
  - Handles click locking during animations.

- `scripts/main.js`
  - Boots the game on DOM ready.

## Notes

- The UI is designed for a **fixed-size scene** (per requirements). A minimal scaling helper exists in CSS, but the game is primarily built for 1024x560.
- The project should run without console errors.

## Documentation

More detailed flow/state description:

- `docs/architecture.md`
