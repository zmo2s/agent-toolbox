export function addTodo(title) {
  if (title != null && typeof title !== "string") {
    throw new TypeError("Todo title must be a string");
  }

  const trimmed = title?.trim();
  if (!trimmed) {
    throw new Error("Todo title is required");
  }

  return {
    title: trimmed,
    completed: false,
  };
}
