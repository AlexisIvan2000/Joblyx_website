# Joblyx - Showcase Website

Showcase website for **Joblyx**, a mobile job-search assistant app available on Android.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The site is available at `https://joblyx.com`.

## Production build

```bash
npm run build
```

Files are generated in the `dist/` folder.

## Preview the build

```bash
npm run preview
```

## Deployment (Cloudflare Pages)

1. Push the code to GitHub
2. Connect the repo in Cloudflare Pages
3. Configuration:
   - **Root directory**: `joblyx_web`
   - **Build command**: `npm run build`
   - **Build output**: `dist`

The `public/_redirects` file handles SPA routing.

## Project structure

```
src/
  components/    # Components (Header, Hero, About, Features, Download, Footer)
  screens/       # Pages (Home, Terms, Privacy, NotFound)
  hooks/         # Custom hooks
  App.jsx        # Routes
  App.css        # Component styles
  index.css      # Global styles and animations
public/
  assets/        # Images and icons
  _redirects     # Rewrite rules for the SPA
```

## Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/conditions-utilisation` | Terms of use |
| `/politiques-confidentialite` | Privacy policy |
| `/*` | 404 |

## License

Proprietary - (c) 2026 Joblyx. All rights reserved.
