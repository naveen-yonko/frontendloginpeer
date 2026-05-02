# Auth App — Frontend

A React + Vite login/signup frontend with a modern UI, full light/dark theme support, and Google OAuth.

## Features

- **Login & Signup** pages with accessible, responsive forms
- **Google OAuth** via `Continue with Google` button
- **Protected route** — redirects unauthenticated users to `/login`
- **Light / Dark theme toggle** (see below)

## Theme Toggle

A **☀️ / 🌙 button** is fixed in the top-right corner of every page.

| Behaviour | Detail |
|-----------|--------|
| First load | Respects the OS/browser `prefers-color-scheme` setting |
| Persistence | Chosen theme is saved in `localStorage` under the key `theme` |
| Implementation | CSS variables on `:root` + `[data-theme="dark"]`; toggled by a `data-theme` attribute on `<html>` |

To override programmatically:
```js
// force dark
localStorage.setItem('theme', 'dark');
document.documentElement.setAttribute('data-theme', 'dark');
```

## Getting Started

```bash
npm install
npm run dev       # development server
npm run build     # production build
npm run preview   # preview production build
```

Copy `.env.example` to `.env` and fill in:

```
VITE_API_URL=https://your-backend.example.com
VITE_REDIRECT_URL=https://your-app.example.com/dashboard
```

## UI Changes (v2)

- All pages now use **CSS variables** instead of hard-coded colours — consistent theming across light and dark modes.
- Improved **typography**, **spacing**, and **card layout** for a modern look.
- Proper `<label>` elements on every input for accessibility.
- `aria-label` on the theme toggle button for screen-reader support.
- Error banners use a styled alert box with an icon instead of plain red text.

## File Cleanup

The following default Vite-template files were removed as they were not referenced by any component:

- `src/App.css`
- `src/assets/react.svg`
- `src/assets/vite.svg`
- `src/assets/hero.png`
- `public/icons.svg`
- `public/index.html` *(duplicate of root `index.html`)*

