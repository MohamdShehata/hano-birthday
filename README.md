# For Hano 🎀

A birthday countdown and seven daily love letters, built with React, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run it locally

```bash
npm install      # installs into ./node_modules only
npm run dev      # http://localhost:5173
```

## Preview future days (development only)

Add `?now=` to the dev URL to pretend it's another day. Times are read as Egypt time.

- `http://localhost:5173/?now=2026-12-05`: letters 1–5 unlocked
- `http://localhost:5173/?now=2026-12-07T09:00`: birthday mode and the celebration
- `http://localhost:5173/?now=2026-12-06T23:59:30`: watch the countdown reach zero

The override only exists in development. It is removed from the production build, so Hano can't unlock anything early.
To reset which letters are marked as opened, run `localStorage.removeItem('hano-love-letters:opened')` in the browser console.

## Edit the letters

All the text lives in `src/data/letters.ts`. Swap in your own memories and inside jokes; they'll make it even more hers.

## Build and deploy

```bash
npm run build    # outputs static files to ./dist
```

Upload `dist/` to any static host (Netlify drop, Vercel, GitHub Pages, etc.).
