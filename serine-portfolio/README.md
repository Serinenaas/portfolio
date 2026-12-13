# Serine Naas — Portfolio

Dark, Spider-Verse inspired portfolio built with **React + Vite**. Animated spider-web canvas background, neon purple glassmorphism UI, fully responsive.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # output in dist/
npm run preview    # serve the build locally
```

## Project structure

```
serine-portfolio/
├── index.html            ← page title, SEO + social meta tags
├── package.json
├── vite.config.js
├── public/
│   ├── serine.jpg        ← profile photo (circle in the hero)
│   └── hackathons/       ← put hackathon photos here
└── src/
    ├── main.jsx          ← entry point
    ├── App.jsx           ← all sections + DATA at the top
    └── index.css         ← theme colors, layout, animations
```

## Editing content

Everything lives in the **DATA** block at the top of `src/App.jsx`:

| What | Where |
|---|---|
| Hero job titles | `ROLES` |
| Social links + emails | `LINKS` |
| Projects (set `featured: true` for the top 4; `summary` = card text; `overview`, `steps`, `tags` = pop-up) | `PROJECTS` — set `demo: "https://..."` for a working Live Demo button; `demo: null` shows a dimmed "Demo · Soon" button |
| Experiences / internships | `EXPERIENCES` |
| Hackathons + photos (`win: true` counts in "Competitions Won") | `HACKATHONS` |
| Skills | `SKILLS` |

### Adding hackathon photos

1. Copy images into `public/hackathons/`, e.g. `energical-1.jpg`
2. In `HACKATHONS`, list them: `photos: ["/hackathons/energical-2.jpg"]`, or `{ src, pos: "50% 30%" }` to choose which part of the photo stays in frame
3. Up to 3 photos show per card; hovering one enlarges it.

### Changing the photo

Replace `public/serine.jpg` (square image works best).

### Colors

CSS variables at the top of `src/index.css`:
`--np` neon purple, `--lp` light purple, `--bg` background.

## Contact form

The form opens the visitor's email app with the message pre-filled, addressed to `serinenaas@gmail.com`. No backend needed. To receive messages directly instead, plug in a service like Formspree or EmailJS in the `send` function in `App.jsx`.

## Deploy

**Vercel:** push to GitHub → import the repo on vercel.com → Deploy (framework auto-detected as Vite).

**Netlify:** `npm run build`, then drag the `dist/` folder onto app.netlify.com/drop.

**GitHub Pages:** add `base: "/<repo-name>/"` to `vite.config.js`, then `npm run build && npx gh-pages -d dist`.
