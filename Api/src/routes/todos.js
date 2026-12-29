import { Router } from "express";
import { db } from "../db.js";
import { filterTodos, sortTodos } from "../lib/todos.js";
import { HttpError } from "../errors.js";
const router = Router();
router.get("/", (req, res) => {
  const { view = "all" } = req.query; //If the URL has no view, it defaults to "all".
  const allowedViews = ["all", "today", "upcoming", "completed"];

  if (!allowedViews.includes(view)) {
    throw new HttpError(400, "Validation failed", [
      {
        field: "view",
        message: "view must be all, today, upcoming or completed",
      },
    ]);
  }
  const filteredTodos = filterTodos(db.todos, view);
  res.json(sortTodos(filteredTodos));
});
export default router;
