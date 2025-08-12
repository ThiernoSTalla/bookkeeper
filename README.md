# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

--------------------------------------------------------

« BookKeeper » — une petite application de gestion de livres (CRUD) avec : liste de livres, page détail, ajout/édition, recherche, authentification basique simulée (mock), et sauvegarde via une API mock (json-server ou endpoints mock).

src/
├─ components/         # Composants réutilisables (boutons, formulaires, etc.)
├─ pages/              # Pages principales du site (listes, détails, etc.)
├─ layouts/            # Layouts globaux (barre de navigation, footer…)
├─ hooks/              # Hooks personnalisés (useFetch, etc.)
├─ context/            # Contexts React (auth, thème…)
├─ services/           # API calls, fonctions liées aux données
├─ assets/             # Images, logos, icônes statiques
├─ styles/             # Styles globaux ou fichiers CSS modules
├─ App.jsx             # Composant racine de l’application
└─ main.jsx            # Point d’entrée qui monte App dans le DOM
