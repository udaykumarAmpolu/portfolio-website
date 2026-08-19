# Uday Kumar Ampolu — Portfolio

Personal site for [Uday Kumar Ampolu](https://www.linkedin.com/in/udaykumar-ampolu), Staff Software Engineer. Layout is modeled on [Brittany Chiang’s portfolio](https://brittanychiang.com/).

## Tools used to build this project

| Tool | Role |
| --- | --- |
| [React](https://react.dev/) 19 | UI |
| [TypeScript](https://www.typescriptlang.org/) | Typing |
| [Vite](https://vite.dev/) 6 | Dev server and production build |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Styling (`@tailwindcss/vite`) |
| [React Router](https://reactrouter.com/) 7 | Home (`/`) and project archive (`/archive`) |
| [Inter](https://fonts.google.com/specimen/Inter) | Typeface (Google Fonts) |

Supporting libraries: `@vitejs/plugin-react`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

```bash
npm run build    # production bundle in dist/
npm run preview  # serve the production build
```

## Deploy

The live site is **[itsudaykumar.online](https://itsudaykumar.online)**, served with **GitHub Pages** from this repo (`main` → GitHub Actions). DNS already points at GitHub’s Pages IPs; the custom domain is set in Pages settings and `public/CNAME`.

Push to `main` to rebuild. Or run the **Deploy to GitHub Pages** workflow from the Actions tab.

## Résumé

The PDF is served from [`public/Uday_Ampolu_Staff_Engineer_Resume.pdf`](public/Uday_Ampolu_Staff_Engineer_Resume.pdf) and linked as **View Full Résumé** on the site.
