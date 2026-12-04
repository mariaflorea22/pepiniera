# Pepinieră & Magazin de Bonsai și Plante Exotice

Proiect de semestru pentru disciplina Tehnologii Web.

## Stage 1: Static Mockup
- Created the static HTML and CSS layout for the Bonsai and Exotic Plant Nursery.

## Stage 2: Data Logic in JavaScript
- Implemented core data logic in JavaScript (`plante.js`) covering read, add, filter, delete, and validation features.

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw[cite: 23].

## How to run
```bash
cd frontend
npm install
npm run dev
```

## Stage 4: components
The list is rendered from the data, through two components:
- `TaskList` receives the whole array and renders one card per item
- `TaskCard` receives a single item through props and displays it

# Pepinieră & Magazin de Bonsai și Plante Exotice

Aplicație web interactivă pentru gestionarea stocului de bonsai și exemplare exotice de pepinieră, dezvoltată în cadrul disciplinei Tehnologii Web.

---

## Stage 5: Local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state.

### Rulare
Pentru a rula aplicația, pornește serverul și clientul în **două terminale separate** (în folderul `frontend/`)
```bash
# Terminal 1: Pornire API Mock
npm run api

# Terminal 2: Pornire aplicație React
npm run dev
```

## Stage 7: form and validation
Plants can be added from the page using a controlled and validated form (`TaskForm`). Every operation (add, toggle, delete) is sent to the API first and updates the state only after server confirmation.

## Stage 8: routing and detail page
The application is split into multiple pages using React Router: the main list view (`/`), a detail page for each item (`/tasks/:id`), an about page (`/despre`), and a 404 page for unknown routes. Component styles are migrated to CSS Modules (`*.module.css`).

## Stage 9: own backend with Express
`json-server` is removed. The API is an Express server in `backend/`, with REST routes, server-side validation, and CORS. Data is kept in memory and resets on restart.

### How to run
```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

| ID | Requirement | Where | How to check |
| --- | --- | --- | --- |
| S9-R1 | Express backend with REST routes and `/health` | `backend/src/app.js#L10-L15`, `backend/src/routes/tasks.js#L26-L62` | `GET /health`, `GET/POST/PATCH/DELETE /tasks` |
| S9-R2 | Server-side validation and `parseId` (400 / 404) | `backend/src/validation.js#L4-L43`, `backend/src/routes/tasks.js#L13-L24` | `POST /tasks` invalid body, `GET /tasks/abc` |
| S9-R3 | CORS enabled and `app.js` separated from `server.js` | `backend/src/app.js#L7`, `backend/src/server.js#L1-L7` | check headers & imports |
| S9-R4 | Frontend reads `body.error`, `json-server` and `db.json` removed | `frontend/src/api.js#L11-L14`, `frontend/package.json` | create invalid item from UI |
| S9-R5 | `.env` ignored by git, `.env.example` present | `backend/.gitignore`, `backend/.env.example` | `git ls-files` |
| S9-R6 | README Stage 9 section + AI log completed | `README.md`, `ai-log/etapa-09.md` | read |
| S9-R7 | Commit `Stage 9: ...` pushed to GitHub | Git history | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker (`mariadb:11.4`). Data lives in three tables (`users`, `categorii`, `tasks`) with foreign keys, parameterized queries (`?`), and a `LEFT JOIN` that brings the category name with every plant item. Editing and deleting are also available on the detail page.

### How to run
```bash
cp .env.example .env
cp backend/.env.example backend/.env
docker compose up -d

# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

| ID | Requirement | Where | How to check |
| --- | --- | --- | --- |
| S10-R1 | Three tables with primary and foreign keys | [database/schema.sql#L17-L43](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/database/schema.sql#L17-L43) | read |
| S10-R2 | Data survives server and container restart | [docker-compose.yml#L17-L29](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/docker-compose.yml#L17-L29) | restart, refresh |
| S10-R3 | List shows the category name via JOIN | [backend/src/routes/tasks.js#L11-L16](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/backend/src/routes/tasks.js#L11-L16) | open the list |
| S10-R4 | Add, edit, toggle, delete from the UI | [TaskDetaliuPage.jsx#L38-L135](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/frontend/src/pages/TaskDetaliuPage.jsx#L38-L135) | try each |
| S10-R5 | No SQL built from client values (all queries use `?`) | [backend/src/routes/tasks.js#L23-L109](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/backend/src/routes/tasks.js#L23-L109) | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | [.gitignore](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/.gitignore), [backend/.env.example](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/backend/.env.example) | repo file list |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | [docker-compose.yml](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/README.md), [ai-log/etapa-10.md](https://github.com/mariaflorea22/pepiniera/blob/8bda0490707f95f920949ebdb56a01ced2c7f763/ai-log/etapa-10.md) | read |
| S10-R9 | Commit `Stage 10` pushed | [8bda049](https://github.com/mariaflorea22/pepiniera/commit/8bda0490707f95f920949ebdb56a01ced2c7f763) | commit history |

## Status
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: authentication with JWT
