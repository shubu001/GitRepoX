# GitRepoX

Cinematic marketing site + repository analyzer UI for **GitRepoX**, an AI-powered GitHub repository analyzer.
React 18 · Vite 5 · Tailwind CSS 3 · lucide-react (no other runtime dependencies).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project map

```
public/
  mascot.png         Hero mascot (800×800, transparent). Swap for a 3D render, see below
  favicon.svg
src/
  config.js           Links, nav items, example repos, MASCOT_SRC
  lib/repo.js         GitHub URL parsing + demo report generator
  lib/scroll.js       Smooth-scroll helper
  components/
    Navbar, Hero, Mascot, Analyzer, Features,
    HowItWorks, About, FinalCTA, Footer
    RepoInput, Reveal, SectionHeading, Logo, Icons
```

## Things to know

- **Analyzer is a front-end demo.** It validates the URL, runs an animated scan, then shows a *sample* report
  generated deterministically from the repo name (clearly labelled "demo data"). To go live, replace
  `generateReport` in `src/lib/repo.js` with a call to your analysis API returning the same shape.
- **Mascot.** `public/mascot.png` is a hand-built vector character with studio-style lighting (gradients, rim
  lights, glow). If you have a true 3D render, put it at `public/mascot.png` (or `.webp`, square, transparent
  background, subject centred like the SVG) and set `MASCOT_SRC` in `src/config.js`. The orbital rings, floating
  panels and parallax are drawn on top in the same 800×800 space and will keep working.
- **Placeholders to replace:** social links in `src/config.js`, and the copy/sample numbers in the hero panels.
- Fonts (Space Grotesk, Inter, Instrument Serif, JetBrains Mono) load from Google Fonts in `index.html`.
- Respects `prefers-reduced-motion`.
