import { Router } from "express";
import { db } from "../db.js";

const router = Router();
router.get("/", (req, res) => {
  const lists = db.lists.map((list) => {
    const openCount = db.todos.filter(
      (todo) => todo.listId === list.id && !todo.completed,
    ).length;
    return {
      ...list,
      openCount,
    };
  });
  res.json(lists);
});
export default router;
