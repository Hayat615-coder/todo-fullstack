import Router from "express";
import { db } from "../db.js";
import { today } from "../lib/today.js";

const router = Router();
router.get("/", (req, res) => {
  const currentDate = today();
  console.log("Current local date:", currentDate);
  const total = db.todos.length;
  const open = db.todos.filter((todo) => !todo.completed).length;
  const completed = db.todos.filter((todo) => todo.completed).length;
  const dueToday = db.todos.filter((todo) => {
    !todo.completed && todo.dueDate && todo.dueDate <= currentDate;
  }).length;
  const upcoming = db.todos.filter((todo) => {
    !todo.completed && todo.dueDate && todo.dueDate > currentDate;
  }).length;
  const overdue = db.todos.filter((todo) => {
    !todo.completed && todo.dueDate && todo.dueDate < currentDate;
  }).length;
  res.json({ total, open, completed, today: dueToday, upcoming, overdue });
});

export default router;
