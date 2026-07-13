# Casino web app

Single-page application for an online casino: game lobbies, live casino, sports, user account area, and REST API integration. Built with **React 19** and **Vite 6**.

## Features

- Home, lobby, and category-driven game browsing (slots, live casino, arcade, and related sections)
- Game search, launch in-page, promotional banners, and provider listings
- Personal area: profile, balance, transactions, and game history (paginated)
- Authentication flows, notifications, and multi-language UI
- Responsive layout with Material UI and Bootstrap

## Tech stack

| Area        | Choice |
|------------|--------|
| UI         | React 19, React Router 7 |
| Build      | Vite 6 |
| State      | Redux Toolkit, React Redux |
| Components | MUI (Material UI), Emotion, Bootstrap 5 |
| HTTP       | Axios |
| Tooling    | ESLint |

## Requirements

- [Node.js](https://nodejs.org/) 18+ (20+ recommended for Vite 6)

## Getting started

```bash
git clone <your-repo-url>
cd clonsaltalabanca
npm install
```

### Environment variables

Create a `.env` file in the project root. The app reads several variables (Vite exposes only names prefixed with `VITE_` unless you extend the config):

| Variable | Purpose |
|----------|---------|
| `VITE_API_URL` | Base URL for the backend API |
| `VITE_SERVICE_URL` | Secondary service URL (used in app context) |
| `VITE_CDN_URL` | CDN / static media base URL |
| `VITE_PAGE_TITLE` | Default page title |
| `VITE_APP_SITE_NAME` | Site name shown in the shell |
| `VITE_APP_ENVIRONMENT` | Environment label (e.g. affects notification polling behavior) |
| `VITE_APP_SITE_LABEL` | Site label (defaults to `main`) |

Some modules still reference legacy `REACT_APP_*` names; if those features misbehave, align them with your Vite setup or migrate them to `VITE_*` in code.

### Run locally

```bash
npm run dev
```

The dev server is configured to listen on `0.0.0.0` (see `vite.config.js`), which helps when testing from other devices on your network.

### Build for production

```bash
npm run build
npm run preview   # optional: serve the production build locally
```

### Lint

```bash
npm run lint
```

## Project layout (overview)

- `src/pages/` — route-level screens (home, casino, sports, personal area, static info pages, etc.)
- `src/components/` — shared UI (header, footer, menus, game cards, modals, tables)
- `src/features/` — Redux slices, API helpers, and domain hooks (user, games, transactions, banners, …)
- `src/utils/` — configuration, theme, and helpers

