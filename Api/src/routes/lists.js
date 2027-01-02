import { Router } from "express";
import { db, save } from "../db.js";
import { validateNewList } from "../validators/list.js";
import { HttpError } from "../errors.js";

const router = Router();

router.post("/", async (req, res) => {
  const data = validateNewList(req.body);
  const duplicate = db.lists.some(
    (list) => list.name.toLowerCase() === data.name.toLowerCase(),
  );

  if (duplicate) {
    throw new HttpError(409, "A list with this name already exists");
  }

  const list = {
    id: db.nextListId++,
    ...data,
    createdAt: new Date().toISOString(),
  };
  db.lists.push(list);
  await save();
  res
    .status(201)
    .location(`/api/lists/${list.id}`)
    .json({ ...list, openCount: 0 });
});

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
