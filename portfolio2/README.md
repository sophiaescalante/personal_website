# sophia.os ✦ Sophia Escalante's portfolio

A cute retro-desktop portfolio, built with React + Vite (no backend).

- **Hello screen:** real 3D "hola!! I'm Sophia" balloon letters (Three.js) over a pink retro computer. It plays on every load. Click "come in", click anywhere, or press Enter.
- **Desktop:** the hello window plus five apps. Each app has its own link:
  - `/#/experience`
  - `/#/academics` (tabs: `/projects`, `/classes`, `/campus`)
  - `/#/about`
  - `/#/hobbies` (tabs: `/lifting`, `/travel`)
  - `/#/fun` (tabs: `/music`, `/food`, `/play`)
- **Getting home:** use the house button, drag the little barbell up, or press Enter.
- **Mini Sophia:** scrolling an app makes her lift. Click her to say hi.

## Run it

```bash
cd "portfolio 2"     # or wherever the folder lives now
npm install          # first time only (or after pulling new dependencies)
npm run dev          # opens on http://localhost:5173
```

## Edit your info

Almost everything lives in **`src/data.js`**. Anything in `[BRACKETS]` or marked `TODO` is a placeholder:

- `PROFILE`: blurb, roles for the typewriter, links. Add your GitHub link here and it shows up automatically.
- `WORK`, `PROJECTS`, `SCHOOL`, `CAMPUS`, `ABOUT`
- `LIFTING`: meets for the ticker, PRs in kg (lbs and total are calculated for you), timeline, brands, photos
- `TRAVEL`: map pins, postcards, Edinburgh arrival date (for the countdown)
- `MUSIC`, `FOODS`, `QUOTES`

To change photos, drop them in `public/images/` and update the paths in `data.js`.

To change colors, edit the design tokens at the top of `src/index.css`. The `pink`, `retro` and `cocoa` themes are defined there too.

## Publish (Vercel)

1. Push the folder to a GitHub repo.
2. On vercel.com, choose New Project → import the repo. It auto-detects Vite, so click Deploy.
3. Every later `git push` redeploys automatically.

Routing uses the URL hash, so no extra server config is needed.

## Where things are

| file | what |
| --- | --- |
| `src/App.jsx` | routing, theme, intro |
| `src/components/Intro.jsx` + `src/intro/hello3d.js` | hello screen and 3D letters |
| `src/components/Desktop.jsx` | home desktop |
| `src/components/AppWindow.jsx` | app window, tabs, house button |
| `src/components/LiftHome.jsx` | drag-up barbell |
| `src/components/MiniSophia.jsx` / `Buddy.jsx` | the mascot |
| `src/apps/*` | each app's pages |
| `public/icons/*` | app icons |
