import test from "node:test";
import assert from "node:assert/strict";
import { addTask, filterTasks, removeTask, toggleTask } from "../tasks.js";

test("addTask trims text and creates an active task", () => {
  assert.deepEqual(addTask([], { id: "1", title: "  Write docs  ", notes: "  First draft " }), [
    { id: "1", title: "Write docs", notes: "First draft", completed: false },
  ]);
});

test("addTask rejects an empty title or missing id", () => {
  assert.throws(() => addTask([], { id: "1", title: "   " }), /title is required/);
  assert.throws(() => addTask([], { title: "Write docs" }), /id is required/);
});

test("toggleTask changes only the matching task", () => {
  const tasks = [
    { id: "1", title: "One", notes: "", completed: false },
    { id: "2", title: "Two", notes: "", completed: false },
  ];
  assert.deepEqual(toggleTask(tasks, "2"), [
    tasks[0],
    { ...tasks[1], completed: true },
  ]);
});

test("removeTask removes only the matching task", () => {
  const tasks = [
    { id: "1", title: "One", notes: "", completed: false },
    { id: "2", title: "Two", notes: "", completed: false },
  ];
  assert.deepEqual(removeTask(tasks, "1"), [tasks[1]]);
});

test("filterTasks returns all, active, or completed tasks", () => {
  const tasks = [
    { id: "1", title: "One", notes: "", completed: false },
    { id: "2", title: "Two", notes: "", completed: true },
  ];
  assert.deepEqual(filterTasks(tasks, "all"), tasks);
  assert.deepEqual(filterTasks(tasks, "active"), [tasks[0]]);
  assert.deepEqual(filterTasks(tasks, "completed"), [tasks[1]]);
});
