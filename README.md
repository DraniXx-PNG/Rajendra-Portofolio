# RAJENDRA GHASIA DEMARCO — Game Creator Profile

A game-character-profile-style portfolio for a multidisciplinary game
creator (game development, 3D art, programming). Visual language: dark
monochrome UI, thin borders, sharp corners, section numbering, and a
restrained magenta "EGO/FLOW" atmosphere used only as an accent — not
a 3D tech demo.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Where things live

- **Your profile portrait** → `public/images/profile/portrait.webp`
  (referenced from `src/components/Hero.jsx`). Until it's added, the
  hero shows an intentional empty profile frame instead of breaking.
- **Your project images** → `public/images/projects/<project-slug>/`.
  A folder already exists for each sample project. Filenames referenced
  per project live in `src/data/projects.js` — missing files always
  fall back to a clean placeholder, never a broken image icon.
- **Your 3D models** (optional, shown on project detail pages only —
  the hero has no 3D viewer) → `public/models/`. Referenced via each
  project's `model` field. A missing/failed model falls back to a
  simple original placeholder shape.
- **Your project info** → `src/data/projects.js`. Each project has a
  `type` of `"3d"` (renders WIREFRAME / TOPOLOGY / UV / TEXTURE / IN
  ENGINE) or `"dev"` (renders SYSTEM / GAMEPLAY / IMPLEMENTATION —
  with a code snippet). `category` must be `GAME DEVELOPMENT`,
  `3D ART`, or `PROGRAMMING` to appear under that filter.
- **Contact links** → `src/components/Contact.jsx`.
- **Colors / type** → `tailwind.config.js` (`void`, `ink`, `ego`
  palette; `display` / `body` / `mono` font families).

## Structure

```
src/
  components/   Navbar, Hero, ProfileFrame, AuraBackground, FloatingNumbers,
                ProjectCard, ProjectGrid, ProjectFilter, Skills, About,
                Contact, Footer, SafeImage, ModelViewer
  pages/        Home.jsx, ProjectDetail.jsx
  data/         projects.js
public/
  images/       profile portrait + per-project image folders
  models/       optional .glb / .gltf files, used on project pages only
```

## Design notes

- No 3D object in the hero — it's a profile screen (name, role,
  specialization, status), not a technology demo.
- Color stays mostly black / white / gray; magenta (`#FF006F`) is
  reserved for active states, key labels, and small accents. Cyan
  (`#6DEBFF`) is used only as a rare secondary highlight.
- Reduced-motion is respected (`prefers-reduced-motion`).
- Every image, model, and empty filter state renders an intentional
  fallback instead of an error.
