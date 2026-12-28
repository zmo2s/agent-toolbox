import test from "node:test";
import assert from "node:assert/strict";
import { addTodo } from "../src/todo.js";

test("creates a todo", () => {
  assert.deepEqual(addTodo("Buy milk"), {
    title: "Buy milk",
    completed: false,
  });
});

test("trims the title", () => {
  assert.equal(addTodo("  Buy milk  ").title, "Buy milk");
});

test("rejects an empty title", () => {
  assert.throws(() => addTodo("   "), /Todo title is required/);
});

test("rejects an undefined title", () => {
  assert.throws(() => addTodo(undefined), /Todo title is required/);
});

test("rejects a null title", () => {
  assert.throws(() => addTodo(null), /Todo title is required/);
});

test("rejects an empty string title", () => {
  assert.throws(() => addTodo(""), /Todo title is required/);
});

test("rejects non-string titles before trimming", () => {
  for (const title of [42, false, {}, [], { trim: () => "not a string" }]) {
    assert.throws(() => addTodo(title), {
      name: "TypeError",
      message: "Todo title must be a string",
    });
  }
});
