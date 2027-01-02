import { Router } from "express";
import { db } from "../db.js";
import { filterTodos, sortTodos } from "../lib/todos.js";
import { HttpError } from "../errors.js";
const router = Router();
router.get("/", (req, res) => {
  const { view = "all", priority, listId, q = "" } = req.query; //If the URL has no view, it defaults to "all".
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
    throw new HttpError(400, "validation failed", details);
  }
  let filteredTodos = filterTodos(db.todos, view);
  if (priority !== undefined) {
    filteredTodos = filteredTodos.filter((todo) => todo.priority === priority);
  }
  if (
    listId !== undefined &&
    (typeof listId !== "string" ||
      listId.trim() === "" ||
      !Number.isFinite(Number(listId)))
  ) {
    details.push({
      field: "listId",
      message: "listId must be a valid number",
    });
  }
  if (listId !== undefined) {
    filteredTodos = filteredTodos.filter(
      (todo) => todo.listId === Number(listId),
    );
  }

  if (q.trim()) {
    const search = q.trim().toLowerCase();

    filteredTodos = filteredTodos.filter(
      (todo) =>
        todo.title.toLowerCase().includes(search) ||
        todo.notes.toLowerCase().includes(search),
    );
  }
  res.json(sortTodos(filteredTodos));
});
export default router;
