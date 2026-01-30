# Architecture & Game Flow

This project is intentionally built without frameworks (Vanilla JS) and keeps logic separated into small modules.

## Runtime modules

## 1) `constants.js`

Holds the shared constants used by CSS and JS:

- `COLORS`: button/input colors for states.
- `GAME_CONFIG`: animation durations, donut/box counts, and box inner layout.

The **box inner layout constants** exist so the fly-to-box animation targets the same slot positions used by CSS:

- `BOX_INNER_PADDING_X`
- `BOX_SLOT_WIDTH`
- `BOX_SLOT_GAP`
- `BOX_DONUTS_TOP`

## 2) `utils.js`

Provides small helper functions:

- DOM helpers: `createElement`, `addClass`, `removeClass`, etc.
- Animation helpers: `animate`, `fadeIn`, `fadeOut`
- Geometry:
  - `calculateBoxSlotPosition(donutEl, boxWrapperEl, slotIndex)`

`calculateBoxSlotPosition` is the key for consistent donut fly animations.

## 3) `game.js`

Owns the game state and transitions.

### State

- `PLAYING`: donuts clickable
- `ANIMATING`: clicking disabled while a donut flies or a new box appears
- `QUESTION`: input + button shown
- `ERROR`: wrong answer flow with red input/button and sequential numbers
- `SUCCESS`: correct answer flow

### Key invariants

- At most **2 donuts per box**.
- Clicking is disabled when `state.isAnimating === true`.

### Screen flow mapping

1. **Screen 1**
   - Title shown
   - One box visible
   - Donuts visible and clickable
   - Hover scales donut to 1.2

2. **Screen 2**
   - On second donut to a box:
     - Box becomes "closed" using overlay
     - New box fades in
     - Clicking blocked during animation

3. **Screen 3**
   - When all donuts are packed:
     - Title hidden
     - Donuts hidden
     - Question section shown

4. **Screen 4**
   - Input/button styles react to states (disabled, hover, error, success)

5. **Screen 5 (Error)**
   - Wrong answer:
     - Input turns red
     - Button turns red
     - Numbers appear sequentially above the boxes

6. **Screen 6 (Success)**
   - Correct answer:
     - Input border removed
     - Input text black
     - Button turns green

## Styling

All state colors are stored in CSS variables in `styles/main.css` and mirrored in `scripts/constants.js`.

- Scene size is 1024x560
- Background image is anchored at the bottom (the provided SVG is 280px tall)

## Extendability

To extend the game:

- Change donut count: update `GAME_CONFIG.TOTAL_DONUTS` and provide positions in `Utils.generateDonutPositions()`.
- Change donuts-per-box: update `GAME_CONFIG.DONUTS_PER_BOX` and slot sizing constants accordingly.
- Replace assets: swap SVGs in `assets/images/` without touching logic.
