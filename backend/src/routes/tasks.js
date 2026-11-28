import { Router } from "express";
import { parseId, valideazaTask } from "../validation.js";

const router = Router();

let taskuri = [
  { id: 1, titlu: "Ficus Retusa 12 ani", gata: false, prioritate: "medie" },
  { id: 2, titlu: "Pinus Thunbergii (Pin Negru Japonez)", gata: true, prioritate: "mare" },
  { id: 3, titlu: "Acer Palmatum (Arțar Japonez)", gata: false, prioritate: "medie" }
];
let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = taskuri.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Task-ul nu există" });
  }
  return index;
}

router.get("/", (req, res) => {
  res.json(taskuri);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(taskuri[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaTask(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const task = { id: nextId++, ...date };
  taskuri.push(task);
  res.status(201).json(task);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaTask(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  taskuri[index] = { ...taskuri[index], ...date };
  res.json(taskuri[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  taskuri.splice(index, 1);
  res.status(204).end();
});

export default router;