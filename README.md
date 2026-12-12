# Sudarshan Pesingi — Portfolio

React + Vite. Plain CSS (`src/styles.css`), Lucide icons via `react-icons`.

    npm install
    npm run dev      # local preview
    npm run build    # production build in dist/

## Editing content
Everything is in `src/data/portfolio.js`.

- **Portrait:** `public/assets/portrait.jpg` (square). Replace that file to change the photo.
- **Resume link:** `profile.resume`.
- **CGPA:** set `profile.cgpa` once you have confirmed it (hidden while `null`).
- **Project covers:** drop a 16:9 image in `public/assets/projects/` and set the project's `image`.

## About the covers
- SARATHI AI: screenshot shipped in its repository (an earlier version of the interface).
- DSA Visualizer, Python Compiler: run locally from source with sample input.
- AI Interview Simulator: frontend run locally with one fallback question from `app.py`; no scores simulated.
- Gesture Monster Game: rendered by `main.py` with blank frames in place of the webcam.

## Motion
- Styles are in the "Motion and interaction" block at the end of `src/styles.css`.
- `components/Background.jsx`: background layers. `components/Effects.jsx`: mouse-only effects.
- Everything respects the visitor's reduced-motion setting. No animation library is used.
