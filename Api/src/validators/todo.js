import { HttpError } from "../errors.js";

export function validateNewTodo(body, lists) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "validation failed", [
      {
        field: "body",
        message: "Request body must be a JSON object",
      },
    ]);
  }
  const details = [];
  const {
    title,
    notes = "",
    priority = "medium",
    dueDate = null,
    listId = null,
  } = body;
  if (
    typeof title !== "string" ||
    title.trim().length < 1 ||
    title.trim().length > 100
  ) {
    details.push({
      field: "title",
      message: "title must be 1 to 100 characters",
    });
  }

  if (typeof notes !== "string" || notes.trim().length > 500) {
    details.push({
      field: "notes",
      message: "notes must be text, up to 500 characters",
    });
  }

  if (!["low", "medium", "high"].includes(priority)) {
    details.push({
      field: "priority",
      message: "priority must be low, medium or high",
    });
  }

  if (dueDate !== null && !isRealDate(dueDate)) {
    details.push({
      field: "dueDate",
      message: "dueDate must be a real date like 2026-12-31",
    });
  }

  if (listId !== null && !lists.some((list) => list.id === listId)) {
    details.push({
      field: "listId",
      message: "listId must be the id of an existing list",
    });
  }
  if (details.length > 0) {
    throw new HttpError(400, "validation failed", details);
  }
  return {
    title: title.trim(),
    notes: notes.trim(),
    priority,
    dueDate,
    listId,
  };
}
function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(value + "T00:00:00.000Z");

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
export function validateTodoPatch(body, list) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "validation failed", [
      {
        field: "body",
        message: "Request body must be a JSON object",
      },
    ]);
  }
  const allowedFields = [
    "title",
    "notes",
    "completed",
    "priority",
    "dueDate",
    "listId",
  ];
  const hasChanges = allowedFields.some((field) => Object.hasOwn(body, field));
  if (!hasChanges) {
    throw new HttpError(400, "Validation failed", [
      {
        field: "body",
        message: "send at least one field to change",
      },
    ]);
  }
  const details = [];
  const changes = {};

  if (Object.hasOwn(body, "title")) {
    if (
      typeof body.title !== "string" ||
      body.title.trim().length < 1 ||
      body.title.trim().length > 100
    ) {
      details.push({
        field: "title",
        message: "title must be 1 to 100 characters",
      });
    } else {
      changes.title = body.title.trim();
    }
  }

  if (Object.hasOwn(body, "notes")) {
    if (typeof body.notes !== "string" || body.notes.trim().length > 500) {
      details.push({
        field: "notes",
        message: "notes must be text, up to 500 characters",
      });
    } else {
      changes.notes = body.notes.trim();
    }
  }
  if (Object.hasOwn(body, "completed")) {
    if (typeof body.completed !== "boolean") {
      details.push({
        field: "completed",
        message: "completed must be true or false",
      });
    } else {
      changes.completed = body.completed;
    }
  }

  if (Object.hasOwn(body, "priority")) {
    if (!["low", "medium", "high"].includes(priority)) {
      details.push({
        field: "priority",
        message: "priority must be low, medium or high",
      });
    } else {
      changes.priority = body.priority;
    }
  }

  if (Object.hasOwn(body, "dueDate")) {
    if (body.dueDate !== null && !isRealDate(body.dueDate)) {
      details.push({
        field: "dueDate",
        message: "dueDate must be a real date like 2026-12-31",
      });
    } else {
      changes.dueDate = body.dueDate;
    }
  }

  if (Object.hasOwn(body, "listId")) {
    if (body.listId !== null && !list.some((item) => item.id === body.listId)) {
      details.push({
        field: "listId",
        message: "listId must be the id of an existing list",
      });
    } else {
      changes.listId = body.listId;
    }
  }

  if (details.length > 0) {
    throw new HttpError(400, "Validation failed", details);
  }

  return changes;
}
