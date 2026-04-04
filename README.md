# The Manhattan Project

Single-page site for the New York City Diamond Way Buddhist center. Built with **React 19**, **TypeScript**, and **Vite**.

## Requirements

- Node.js 18+ (or any environment that runs current Vite)

## Commands

```bash
npm install    # dependencies
npm run dev    # local dev server
npm run build  # typecheck + production bundle to dist/
npm run preview # serve dist/ locally
```

## Project layout

- `src/App.tsx` — page shell, full-page scroll container, anchor navigation
- `src/components/` — sections (hero, about, history carousel, signup, support) and header
- `src/data/` — nav items and history slide content
- `src/index.css` — global styles
- `public/` — static assets served as-is (e.g. images under `public/imgs/`)

Deploy the contents of `dist/` after `npm run build`; keep asset paths consistent with your hosting base URL.
