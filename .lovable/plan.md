

# Production Optimization Plan for Fatemold

## Overview
The app is already in solid shape -- well-typed, good component separation, and stable. This plan focuses on cleaning up dead code, fixing a React rules-of-hooks violation, extracting inline CSS to a stylesheet, adding `React.memo` where it matters, and removing unused dependencies to shrink the bundle.

---

## 1. Fix React Rules-of-Hooks Violation in CharacterCard

`CharacterCard.tsx` has `useState`/`useEffect` calls **after** an early return (line 26-45). This violates React's rules of hooks and can cause bugs.

**Fix:** Move the hooks above the early return and conditionally render the empty state inside the JSX instead.

---

## 2. Remove Dead / Boilerplate Files

- **`src/App.css`** -- Contains leftover Vite boilerplate (`.logo`, `.card`, `.read-the-docs`). Not imported or used anywhere. Delete it.
- **`src/assets/dice-roll.json`** -- The app uses `dice.lottie` (dotLottie format), not this JSON file. Confirm it's unused and delete.
- **`src/components/NavLink.tsx`** -- Not imported anywhere in the app. Delete it.

---

## 3. Move Inline `<style>` Keyframes to `index.css`

Both `FireBackground.tsx` and `LogoGlow.tsx` inject `<style>` tags with keyframe definitions into the DOM on every render. These are static animations that should live in the global stylesheet.

**Move to `index.css`:**
- `flame-edge-1` through `flame-edge-4`
- `glow-pulse`, `glow-pulse-slow`
- `rise-ember`, `rise-ember-alt`, `rise-ember-intense`, `rise-ember-intense-alt`
- `glow-breathe`

Then remove the `<style>` blocks from both components.

---

## 4. Add `React.memo` to Pure Components

These components receive stable props and don't need to re-render when the parent's `intensityLevel` state changes every 16ms:

- **`PixelCard`** -- Pure wrapper, children rarely change
- **`GameSelector`** -- Only changes on game selection
- **`LogoGlow`** -- Completely static, no props
- **`DetailItem`** (in CharacterCard) -- Simple display component

---

## 5. Memoize Ember Elements in FireBackground

The `embers.map()` in `FireBackground` runs on every `intensityLevel` tick (~60fps). Split embers into two groups:
- **Base embers** (always opacity 1) -- render once, memoized
- **Intense embers** (opacity tied to `intensityLevel`) -- only these need to re-render

This cuts re-rendered DOM nodes from 55 to 35 during the intensity animation.

---

## 6. Remove Unused CSS Keyframes

`index.css` contains keyframes that aren't referenced anywhere in the codebase:
- `float-spark`
- `float-dust`
- `float-ember`
- `fire-flicker` (the `@keyframes` version -- the `.fire-flicker` class uses `fireFlicker`)

Similarly in `tailwind.config.ts`, the `dice-roll` keyframe/animation is unused (the Lottie animation handles the dice).

---

## 7. Clean Up External Font Import

`index.css` line 9 imports `Cinzel Decorative` from Google Fonts CDN, but this font is never used anywhere in the app. Remove the `@import` to eliminate an unnecessary network request and improve load time.

---

## 8. Add `will-change` Hints for Animated Elements

Add `will-change: transform, opacity` to ember elements and flame edge divs. This promotes them to their own compositor layers, reducing main-thread paint work.

---

## 9. Remove Unused Dependencies

Several installed packages are never imported:
- `lottie-react` (the app uses `@lottiefiles/dotlottie-react` instead)
- `html2canvas` (export uses manual canvas rendering now)
- `next-themes` (no theme switching in this single-theme app)
- `react-day-picker`, `date-fns` (no date functionality)
- `embla-carousel-react` (no carousel)
- `react-resizable-panels` (no panels)
- `recharts` (no charts)
- `cmdk` (no command palette)
- `input-otp` (no OTP input)
- `react-hook-form`, `@hookform/resolvers`, `zod` (no forms)

Removing these will significantly reduce the production bundle size.

---

## Technical Summary

| Area | Change | Impact |
|------|--------|--------|
| Hooks violation | Move hooks above early return | Prevents potential crashes |
| Dead files | Delete 3 unused files | Cleaner project |
| Inline styles | Move keyframes to CSS | Eliminates repeated DOM injection |
| React.memo | Wrap 4 components | Fewer re-renders during animation |
| Ember split | Memoize base embers | ~36% fewer re-rendered nodes at 60fps |
| Unused CSS | Remove 4+ dead keyframes | Smaller stylesheet |
| Font import | Remove unused Google Fonts | Faster page load |
| Dependencies | Remove ~12 unused packages | Smaller bundle |
| will-change | Add compositor hints | Smoother animations |

