# Jurnal Etapa 9 - Backend propriu (Node.js și Express)

- Creat proiectul backend în `backend/` cu `express`, `cors`, `"type": "module"`, `.gitignore` și `.env.example`.
- Separat `app.js` de `server.js`, adăugat validarea pe server și `parseId` în `src/validation.js`, și implementat rutele REST (`GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id`) în `src/routes/tasks.js` cu codurile HTTP `200`, `201`, `204`, `400` și `404`.
- Configurat `cors()`, `express.json()`, `/health`, ruta 404 și tratarea centralizată a erorilor în `src/app.js`.
- Actualizat `frontend/src/api.js` pentru a citi `body.error`, șters `frontend/db.json` și eliminat `json-server` din `frontend/package.json`.