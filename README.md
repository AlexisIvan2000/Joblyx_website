# Joblyx - Site Web Vitrine

Site web vitrine de **Joblyx**, une application mobile d'aide a la recherche d'emploi disponible sur Android.

## Prerequis

- [Node.js](https://nodejs.org/) (v18+)
- npm

## Installation

```bash
npm install
```

## Developpement

```bash
npm run dev
```

Le site est accessible sur `https://joblyx.com`.

## Build de production

```bash
npm run build
```

Les fichiers sont generes dans le dossier `dist/`.

## Previsualiser le build

```bash
npm run preview
```

## Deploiement (Cloudflare Pages)

1. Push le code sur GitHub
2. Connecter le repo dans Cloudflare Pages
3. Configuration :
   - **Root directory** : `joblyx_web`
   - **Build command** : `npm run build`
   - **Build output** : `dist`

Le fichier `public/_redirects` gere le routing SPA.

## Structure du projet

```
src/
  components/    # Composants (Header, Hero, About, Features, Download, Footer)
  screens/       # Pages (Home, Terms, Privacy, NotFound)
  hooks/         # Hooks personnalises
  App.jsx        # Routes
  App.css        # Styles des composants
  index.css      # Styles globaux et animations
public/
  assets/        # Images et icones
  _redirects     # Rewrite rules pour le SPA
```

## Routes

| URL | Page |
|-----|------|
| `/` | Accueil |
| `/conditions-utilisation` | Conditions generales d'utilisation |
| `/politiques-confidentialite` | Politique de confidentialite |
| `/*` | 404 |

## Licence

Proprietaire - (c) 2026 Joblyx. Tous droits reserves.
