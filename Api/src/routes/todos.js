import { Router } from "express";
import { db } from "../db.js";
import { filterTodos, sortTodos } from "../lib/todos.js";
const router = Router();
router.get("/", (req, res) => {
  const { view = "all" } = req.query; //If the URL has no view, it defaults to "all".
  const filteredTodos = filterTodos(db.todos, view);
  res.json(sortTodos(filteredTodos));
});
export default router;
