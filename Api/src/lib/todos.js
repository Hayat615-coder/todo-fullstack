import { today } from "./today.js";
export function sortTodos(todos, sort = "dueDate") {
  const priorityOrder = {
    high: 0,
    medium: 1,
    low: 2,
  };
  return [...todos].sort((a, b) => {
    if (a.completed !== b.completed) {
      return Number(a.completed) - Number(b.completed);
    }
    let result = 0;
    if (sort === "priority") {
      result = priorityOrder[a.priority] - priorityOrder[b.priority];
    } else if (sort === "createdAt") {
      result = b.createdAt.localeCompare(a.createdAt);
    } else {
      const dateA = a.dueDate || "9999-12-31"; //This far-future date makes undated todos appear last within their completion group.
      const dateB = b.dueDate || "9999-12-31";
      result = dateA.localeCompare(dateB) || a.id - b.id; //This gives a consistent order when two todos have the same due date.
    }
    return result || a.id - b.id;
  });
}
export function filterTodos(todos, view = "all") {
  const currentDate = today();
  switch (view) {
    case "today":
      return todos.filter(
        (todo) => !todo.completed && todo.dueDate <= currentDate,
      );
    case "upcoming":
      return todos.filter(
        (todo) => !todo.completed && todo.dueDate > currentDate,
      );
    case "completed":
      return todos.filter((todo) => todo.completed);
  }
  return [...todos];
}
