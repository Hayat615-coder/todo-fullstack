import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const file = process.env.DATA_FILE;
const now = new Date().toISOString(); //creates the current date and time as a string and stores it in now

function day(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);

  const month = String(d.getMonth() + 1).padStart(2, "0");
  const date = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${date}`;
}
const lists = [
  ["Coursework", "violet"],
  ["Personal", "green"],
  ["Reading", "amber"],
].map(([name, color], i) => ({
  id: i + 1,
  name,
  color,
  createdAt: now,
}));
const todos = [
  [
    "Submit the Task Manager API",
    1,
    "high",
    day(-1),
    false,
    "Push the last fix and check the README first.",
  ],

  ["Review a classmate's pull request", 1, "medium", day(0), false, ""],

  [
    "Prepare questions for the mentor call",
    1,
    "high",
    day(0),
    false,
    "Ask when to invalidate and when to update the cache.",
  ],

  [
    "Buy groceries for the week",
    2,
    "medium",
    day(0),
    false,
    "Coffee, lentils, onions, berbere.",
  ],

  ["Write the README for the todo app", 1, "medium", day(1), false, ""],

  [
    "Read the TanStack Query guide on mutations",
    3,
    "medium",
    day(2),
    false,
    "",
  ],

  ["Call the dentist", 2, "low", day(3), false, ""],

  ["Move the validators into their own folder", 1, "low", day(5), false, ""],

  ["Renew the library card", 2, "low", null, false, ""],

  ["Set up the Express project", 1, "high", day(-3), true, ""],

  ["Read the Zustand introduction", 3, "medium", day(-2), true, ""],

  ["Pay the internet bill", 2, "high", day(-1), true, ""],
].map(([title, listId, priority, dueDate, completed, notes], i) => ({
  id: i + 1,
  title,
  notes,
  completed,
  priority,
  dueDate,
  listId,
  createdAt: now,
  updatedAt: now,
  completedAt: completed ? now : null,
}));
const db = {
  nextTodoId: todos.length + 1,
  nextListId: lists.length + 1,
  todos,
  lists,
};
await mkdir(path.dirname(file), { recursive: true });

await writeFile(file, JSON.stringify(db, null, 2));

console.log(`Seeded ${todos.length} todos and ${lists.length} lists`);
