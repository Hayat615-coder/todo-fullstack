import { HttpError } from "../errors.js";

export function validateNewList(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "validation failed", [
      {
        field: "body",
        message: "must be a valid object",
      },
    ]);
  }
  const { name, color = "violet" } = body;
  const details = [];

  if (
    typeof name !== "string" ||
    name.trim().length < 1 ||
    name.trim().length > 30
  ) {
    details.push({
      field: "name",
      message: "name must be 1 to 30 characters",
    });
  }

  if (!["violet", "blue", "green", "amber", "rose"].includes(color)) {
    details.push({
      field: "color",
      message: "color must be violet, blue, green, amber or rose",
    });
  }
  if (details.length > 0) {
    throw new HttpError(400, "Validation failed", details);
  }

  return {
    name: name.trim(),
    color,
  };
}

export function validateListPatch(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "Validation failed", [
      { field: "body", message: "body must be a JSON object" },
    ]);
  }
  const details = [];
  const changes = {};

  if (Object.hasOwn(body, "name")) {
    if (
      typeof body.name !== "string" ||
      body.name.trim().length < 1 ||
      body.name.trim().length > 30
    ) {
      details.push({
        field: "name",
        message: "name must be 1 to 30 characters",
      });
    } else {
      changes.name = body.name.trim();
    }
  }

  if (Object.hasOwn(body, "color")) {
    if (!["violet", "blue", "green", "amber", "rose"].includes(body.color)) {
      details.push({
        field: "color",
        message: "color must be violet, blue, green, amber or rose",
      });
    } else {
      changes.color = body.color;
    }
  }

  if (details.length > 0) {
    throw new HttpError(400, "Validation failed", details);
  }

  return changes;
}
