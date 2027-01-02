import { Router } from "express";
import { db } from "../db.js";
import { filterTodos, sortTodos } from "../lib/todos.js";
import { HttpError } from "../errors.js";
const router = Router();
router.get("/", (req, res) => {
  const { view = "all", priority } = req.query; //If the URL has no view, it defaults to "all".
  const details = [];
  const allowedViews = ["all", "today", "upcoming", "completed"];

  if (!allowedViews.includes(view)) {
    details.push({
      field: "view",
      message: "view must be all, today, upcoming or completed",
    });
  }
  if (priority !== undefined && !["low", "medium", "high"].includes(priority)) {
    details.push({
      field: "priority",
      message: "priority must be low, medium or high",
    });
  }
  if (details.length > 0) {
    throw new HttpError(400, "validation failed.", details);
  }
  const filteredTodos = filterTodos(db.todos, view);
  if (priority !== undefined) {
    filteredTodos = filteredTodos.filter(
      (todos) => todos.priority === priority,
    );
  }
  res.json(sortTodos(filteredTodos));
});
export default router;
