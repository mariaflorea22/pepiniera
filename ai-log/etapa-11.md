# Jurnal Etapa 11 - Autentificare (JWT)

- Actualizat `database/schema.sql` cu doi utilizatori demo (`Ana Demo` și `Bogdan Demo`, parola `parola123` salvată ca hash bcrypt) și elemente separate pentru fiecare, apoi resetat containerul cu `docker compose down -v && docker compose up -d`.
- Înlocuit `DEMO_USER_ID` cu `req.user.id` în toate interogările din `backend/src/routes/tasks.js`.
- Implementat în frontend `api.js` (stocare și trimitere automată `Authorization: Bearer`), `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx` și actualizat `App.jsx` și `Layout.jsx`.