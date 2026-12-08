# Cipher of Vials

*The Alchemist's Trial*

Full game available at https://bottle-cipher.vercel.app/

A logic puzzle game built in React for my portfolio website. Six colored vials sit on a rack, and your job is to rearrange them to match a hidden formula. After each guess you get feedback on how close you are. Pick one of three difficulty modes, then work toward the solution through deduction and swaps.

## How to Play

1. Choose a difficulty on the welcome screen.
2. Click a vial to select it, then click another vial to swap their positions. Click the selected vial again to cancel.
3. When you're happy with the order, click **Submit Formula**.
4. Use the feedback to narrow down the right order.
5. Match all six positions to solve the formula. In Easy and Normal, running out of attempts reveals the hidden order.

## Difficulty Modes

| Mode | Attempts | Feedback | Attempt History |
|---|---|---|---|
| ◎ **Easy** | 7 | Shows **which** vials are in the correct position (✓ under each one) | Shown |
| ◈ **Normal** | 10 | Shows only **how many** vials are correctly placed | Shown |
| ◆ **Hard** | Unlimited | Shows how many are correct for your **most recent** guess only | Hidden |

Easy gives you more information but fewer tries. Hard gives you unlimited tries but no record of past guesses, so you have to remember them yourself.

## Features

- Randomized solution and starting arrangement for every game
- Click-to-swap mechanic with a visual lift-and-glow effect on the selected vial
- Hand-drawn SVG vials with glass highlights, liquid fill and colored glow
- Attempt tracker dots and a remaining-attempts counter (Easy/Normal)
- Attempt history log with match counts, newest first (Easy/Normal)
- Win and loss screens; a loss reveals the hidden formula
- **New Trial** and **Change Mode** options at any point

## Component Structure

All code lives in a single file, `BottleCipher.jsx`.

| Component | Responsibility |
|---|---|
| `App` | Root component. Tracks the selected difficulty and a `gameKey` used to remount (reset) the game |
| `WelcomeScreen` | Title screen with the difficulty selection cards |
| `Game` | Core game state and logic: solution, arrangement, selection, attempts, win/loss |
| `Bottle` | SVG vial in large (playable) or small (history/decorative) size |
| `AttemptRow` | One row in the attempt history: the arrangement plus its match count |
| `GhostButton` | Reusable outlined button with hover state |

### Key Logic

- **Shuffling:** a Fisher–Yates `shuffle()` builds both the hidden solution and the starting arrangement.
- **Scoring:** each submission compares the arrangement to the solution position by position, then counts the matches.
- **Resetting:** when `gameKey` changes, React unmounts and remounts `Game`, which clears all game state cleanly. No manual reset function is needed.
- **Mode config:** labels, glyphs, accent colors and descriptions live in a `MODES` object, so the UI renders from data instead of hard-coded branches.

## Tech & Concepts

- React functional components and `useState` hooks
- Lazy state initialization (`useState(() => shuffle(...))`) so the solution is generated only once
- Lifting state up, and passing callbacks down as props
- Using the `key` prop to reset a component
- Conditional rendering based on difficulty and game status
- Inline SVG illustration
- Inline styles with CSS transitions and transforms for animation
- Google Fonts: *Cinzel* and *Cormorant Garamond*

## Running Locally

The component's default export is `App`, so it can go straight into a React project:

```bash
npm create vite@latest cipher-of-vials -- --template react
cd cipher-of-vials
```

Replace the contents of `src/App.jsx` with `BottleCipher.jsx`, then run:

```bash
npm install
npm run dev
```

## Author

Alex Jones-Duffey. Built as an interactive feature for my portfolio website.
