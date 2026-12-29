import { Router } from "express";
import { db } from "../db.js";
import { sortTodos } from "../lib/todos.js";
const router = Router();
router.get("/", (req, res) => {
  res.json(sortTodos(db.todos));
});
export default router;
