# Pratik Sawant — Portfolio

React + Vite + Tailwind + GSAP (ScrollTrigger) + Motion for React + Lucide.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview

## Where things live
- `src/data/content.js` — all copy, links, projects, timeline (edit here only)
- `src/index.css` — design tokens (colors, spacing, easing) in `:root`
- `src/hooks/useSiteAnimations.js` — GSAP scroll choreography
- `src/hooks/useMotion.jsx` — Motion toggle (defaults OFF if the OS requests reduced motion)
- `public/assets/` — compressed demo videos, posters, frames, portrait

## Still needed
- RepoMind screenshots + demo video → `public/assets/repomind/`, then set `media` for RepoMind in `content.js` (a labelled placeholder shows until then)
- SpendSmart live URL, when deployed → replace the "Deployment coming soon" link in `content.js`
- Reference fonts/colors: tokens are provisional (Inter Tight + Instrument Serif, `#030303` base). Swap in `index.css` / fonts once measured from the reference.

## Deploy on Vercel
Push to GitHub, import the repo in Vercel (framework: Vite, build `npm run build`, output `dist`). No env vars needed.
