# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Stage 7: form and validation
Tasks can be added from the page using a controlled and validated form. Every operation (add, toggle, delete) is sent to the API first and updates the state only after server confirmation.

### Rulare
Pentru a rula aplicația, pornește serverul și clientul în **două terminale separate** (în folderul `frontend/`):
```bash
# Terminal 1: Pornire API Mock
npm run api

# Terminal 2: Pornire aplicație React
npm run dev

## Stage 8: routing and detail page
The application is split into multiple pages using React Router: the main list view, a detail page for each item (`/tasks/:id`), an about page (`/despre`), and a 404 page for unknown routes[cite: 21, 22, 25]. Component styles have been migrated to CSS Modules, leaving only global variables and shared styles in `index.css`[cite: 21, 22, 24].

### Rulare
Pentru a rula aplicația, pornește serverul și clientul în **două terminale separate** (în folderul `frontend/`):
```bash
# Terminal 1: Pornire API Mock
npm run api

# Terminal 2: Pornire aplicație React
npm run dev

# Pepinieră & Magazin de Bonsai și Plante Exotice

## Stage 9: own backend
json-server is gone. The API is an Express server in backend/, with REST routes, server side validation and CORS. Data is still kept in memory and resets on restart.

## How to run
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev

## Status
- [x] Stage 9: own backend with Express

