# Handoff: Puzzle Game UI

## Overview
A casual brain-teaser puzzle game where the user looks at an image and types an English word or phrase that the image represents. The handoff covers three visual directions (mobile + desktop) for: **Home**, **Active Puzzle**, and **Progress / Stats**.

The product target:
- Audience: casual adults
- Vibe: clean, playful, minimal — soft pastels, rounded, friendly (Duolingo-ish)
- Platforms: mobile-first, with a responsive desktop layout

## About the Design Files
The files in this bundle are **design references created in HTML/JSX** — prototypes that show the intended look and behavior. They are **not production code to copy directly**. Recreate these designs in your target codebase using its existing framework, design system, and component patterns. If no environment exists yet, pick what's appropriate for the project (React + Tailwind, Next.js, etc.) and implement the designs there.

The JSX is plain Babel-in-the-browser — there's no build, no TypeScript, no real state management. Treat it as visual reference only.

## Fidelity
**High-fidelity (hifi)** — pixel-perfect mockups with final colors, typography, spacing, and rounded-corner / shadow language. Recreate pixel-perfectly. Imagery in the mocks is intentionally a striped placeholder (`PuzzlePlaceholder`) — replace with real puzzle images.

The user has not picked a final direction yet. Three are presented (A / B / C). Confirm with the user which direction is being built before starting.

## The three directions

### Direction A — Soft Pastel (default, Duolingo-ish)
- Cream background, peach primary, friendly chunky shadows
- Most approachable, most "game-y"

### Direction B — Editorial Pastel
- Refined magazine feel, lots of whitespace
- Fraunces serif display + Inter UI + JetBrains Mono metadata
- Calm, grown-up

### Direction C — Playful Mint
- Mint primary, sticker accents, hard 2-tone shadows
- Energetic, bold black borders, more visual personality

## Screens

Each direction has these screens. See the corresponding `direction-a.jsx` / `direction-b.jsx` / `direction-c.jsx` and `desktops-bc.jsx` / `app.jsx` for exact markup.

### 1. Home
- Greeting / streak strip at top
- "Today's puzzle" hero card with image preview + Start button
- Recent / archive list (3 entries)
- Bottom tab bar: Home · Browse · Today · Stats · Profile

### 2. Active puzzle (gameplay)
- Top bar: back · puzzle # / timer · pause
- Hero image (4:3 aspect)
- Letter slots — one per letter of the answer; partially-filled state shown
- Helper text: "{N} letters · type your guess"
- Action row: **Reveal a letter** (with remaining count, e.g. 2/3) + **Submit**
- (Direction A mobile also shows a row of greyed-out keyboard keys to suggest the input mechanism.)

### 3. Progress / Stats
- Streak hero card
- 7-day weekly bar chart
- Stat cards: solved count, average time, best streak, accuracy

## Interactions & Behavior
- **Typing**: User types directly. Each letter fills the next slot. Backspace removes from the end. Pressing Enter submits.
- **Submit**: validate guess against answer (case-insensitive, trim whitespace). On correct → success state with the full image revealed and stats; on wrong → shake animation on slots, add to "Past guesses" list, increment guess count.
- **Reveal a letter** (hint): consume one hint, fill in a random unfilled slot with the correct letter, mark that slot as locked (different color tint).
- **Pause**: stops the timer.
- **Tweaks panel** in the prototype is a designer-side knob for swapping answer length (3 / 4 / 6 letters) — **do not ship this**. It's purely so the user could preview different answer lengths.

## State Management (suggested)
- `puzzle`: { id, imageUrl, answer, hintsAllowed }
- `typed`: string — current guess
- `pastGuesses`: string[]
- `hintsUsed`: number
- `revealedIndices`: number[] — which letters were given by hints
- `startedAt`: timestamp · `elapsedMs`: number
- `status`: 'idle' | 'playing' | 'paused' | 'won' | 'lost'
- `streak`: number · `solvedToday`: boolean

Persist `streak`, `solvedToday`, history in localStorage (or backend if multi-device).

## Design Tokens

### Direction A · Soft Pastel
```
--a-bg:          #fbf6ee  (cream)
--a-surface:     #ffffff
--a-ink:         #2a2520
--a-ink-soft:    #7a6f64
--a-border:      #efe6d6
--a-primary:     #f6a17a  (peach)
--a-primary-deep:#e88858  (peach shadow / hover)
Accent tones (placeholders): peach, mint, lavender, cream, blush, sky
```
Type: **Nunito** display (700/800/900) + **Inter** UI + **JetBrains Mono** for small metadata.

### Direction B · Editorial Pastel
```
--b-bg:          #f6f1ea
--b-surface:     #fffdfa
--b-ink:         #2c2620
--b-ink-soft:    #857a6e
--b-border:      #e7ddcd
--b-accent:      #d68b7a  (dusty terracotta)
```
Type: **Fraunces** display (italic 500/600 for accents) + **Inter** UI + **JetBrains Mono** caps for metadata.

### Direction C · Playful Mint
```
--c-bg:          #eef6f1
--c-surface:     #ffffff
--c-ink:         #1f2a26  (near-black)
--c-ink-soft:    #5e6f6a
--c-border:      #dde8e2
--c-primary:     #7cc6a6  (mint)
--c-primary-deep:#4ea784
--c-pink:        #f6a8c1
--c-yellow:      #ffd76b
```
Type: **Nunito** display (800/900) + **Inter** UI.
Signature: 2px black borders + hard `0 4px 0 var(--c-ink)` shadows on cards/buttons.

### Shared
- Border radius: 10–24px (cards 22, buttons 16, slots 10–12)
- Phone artboard size: 390 × 844 (iPhone 14)
- Desktop artboard size: 1080 × 680
- Image aspect: 4:3 for the puzzle, 1:1 for thumbnails
- Hint icon: lightbulb · Submit primary · pause/back outline buttons

## Assets
- Puzzle imagery is mocked with `PuzzlePlaceholder` (striped diagonal pattern with a label). Replace with real puzzle images in production.
- Icons in `shared.jsx` (`Icon.home`, `Icon.bolt`, `Icon.bulb`, `Icon.flame`, `Icon.trophy`, etc.) are inline SVGs — use your icon library equivalents (Lucide, Phosphor, Tabler all have matches).
- Fonts: import from Google Fonts — `Nunito`, `Fraunces`, `Inter`, `JetBrains Mono`.

## Files in this bundle
- `Puzzle Game UI.html` — entry point; loads React + Babel + the JSX modules
- `shared.jsx` — `PuzzlePlaceholder`, `Icon` set, `StatusBar`, phone/desktop frames
- `direction-a.jsx` — Direction A mobile (Home / Game / Stats)
- `direction-b.jsx` — Direction B mobile
- `direction-c.jsx` — Direction C mobile
- `desktops-bc.jsx` — Direction B + C desktop layouts
- `app.jsx` — design-canvas wrapper, Direction A desktop, tweaks panel, README artboard
- `design-canvas.jsx` — the pan/zoom canvas component (presentation only — not part of the product)

## Build notes for the developer
1. Pick a direction with the user before starting.
2. The Tweaks panel and design canvas chrome (`design-canvas.jsx`, the `DCSection` / `DCArtboard` wrappers in `app.jsx`) are **presentation tooling only** — do not port them.
3. The actual gameplay screen needs a real text input. The mocks show letter-tile slots; in production wire those tiles to an `<input>` (visually-hidden, full-width, with `autoFocus`) so mobile keyboards open and physical keyboards work. The tiles are display-only — they reflect input state.
4. Animations to add: slot shake on wrong answer, slot flip / scale-in on hint reveal, confetti or check on win.
