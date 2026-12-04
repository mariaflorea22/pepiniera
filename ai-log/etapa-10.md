# Jurnal Etapa 10 - Persistență și CRUD complet (MariaDB)

- Adăugat `docker-compose.yml`, `.env.example` și `.gitignore` în rădăcina repository-ului pentru rularea bazei de date MariaDB 11.4 în Docker cu volum persistent (`db_data`) și script de inițializare.
- Creat `database/schema.sql` cu `SET NAMES utf8mb4`, tabelele `users`, `categorii` și `tasks` (chei primare, chei străine `ON DELETE CASCADE` / `ON DELETE SET NULL`, `ENUM`, `BOOLEAN`) și date inițiale pentru pepinieră.
- Instalat `mysql2` și `dotenv` în `backend/`, adăugat `backend/.env.example`, creat pool-ul de conexiuni în `backend/src/db.js` și verificarea conexiunii la pornire (`SELECT 1`) în `backend/src/server.js`.
- Rescris `backend/src/routes/tasks.js` cu interogări parametrizate (`?`), `LEFT JOIN categorii` (`SELECT_TASK`) și maparea `Boolean(row.gata)`; adăugat `backend/src/routes/categorii.js`, validarea `categorie_id` în `backend/src/validation.js` și tratarea `ER_NO_REFERENCED_ROW_2` ca `400` în `backend/src/app.js`.
- Extins frontend-ul: `fetchCategorii` în `frontend/src/api.js`, formularul refolosibil `TaskForm.jsx` (categorie, status, editare/adăugare), eticheta de categorie în `TaskCard.jsx`, încărcarea în paralel în `TaskuriPage.jsx` și editarea/ștergerea din `TaskDetaliuPage.jsx`.
- Actualizat `tw.json` cu `"categorie_id": 1` și `"categories": "categorii"`.
