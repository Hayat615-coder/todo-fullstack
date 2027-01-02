import { Router } from "express";
import { db, save } from "../db.js";
import { validateListPatch, validateNewList } from "../validators/list.js";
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

router.patch("/:id", async (req, res) => {
  const id = req.params.id;
  const list = /^\d+$/.test(id)
    ? db.lists.find((list) => list.id === Number(id))
    : undefined;

  if (!list) {
    throw new HttpError(404, "List not found");
  }
  const changes = validateListPatch(req.body);

  if (changes.name !== undefined) {
    const duplicate = db.lists.some((item) => {
      item.id !== list.id &&
        item.name.toLowerCase() === changes.name.toLowerCase();
    });
    if (duplicate) {
      throw new HttpError(409, "A list with this name already exists");
    }
  }
  Object.assign(list, changes);
  await save();
  const openCount = db.todos.filter(
    (todo) => todo.listId === list.id && !todo.completed,
  ).length;
  res.json({ ...list, openCount });
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const list = /^\d+$/.test(id)
    ? db.lists.find((list) => list.id === Number(id))
    : undefined;

  if (!list) {
    throw new HttpError(404, "List not found");
  }

  const now = new Date().toISOString();

  db.todos.forEach((todo) => {
    if (todo.listId === list.id) {
      todo.listId = null;
      todo.updatedAt = now;
    }
  });
  db.lists = db.lists.filter((item) => item.id !== list.id);

  await save();

  res.status(204).end();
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
