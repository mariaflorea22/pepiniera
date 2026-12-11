import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaTask } from "../validation.js";

const router = Router();

const SELECT_TASK = `
  SELECT t.id, t.titlu, t.gata, t.prioritate, t.categorie_id,
         c.nume AS categorie_nume, t.created_at
  FROM tasks t
  LEFT JOIN categorii c ON c.id = t.categorie_id
`;

function mapTask(row) {
  return { ...row, gata: Boolean(row.gata) };
}

async function getTask(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_TASK} WHERE t.id = ? AND t.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapTask(rows[0]) : null;
}

async function loadTask(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const task = await getTask(id, req.user.id);
  if (!task) {
    res.status(404).json({ error: "Task-ul nu există" });
    return null;
  }
  return task;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_TASK} WHERE t.user_id = ? ORDER BY t.gata ASC, t.created_at DESC, t.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapTask));
});

router.get("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (task) res.json(task);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaTask(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO tasks (user_id, categorie_id, titlu, gata, prioritate)
     VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, date.categorie_id, date.titlu, date.gata, date.prioritate]
  );
  res.status(201).json(await getTask(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (!task) return;
  const { erori, date } = valideazaTask(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }
  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE tasks SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), task.id, req.user.id]
  );
  res.json(await getTask(task.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
  const task = await loadTask(req, res);
  if (!task) return;
  await pool.query(
    "DELETE FROM tasks WHERE id = ? AND user_id = ?",
    [task.id, req.user.id]
  );
  res.status(204).end();
});

export default router;