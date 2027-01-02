import { addTask, filterTasks, removeTask, toggleTask } from "./tasks.js";

const storageKey = "gh600-task-tracker.tasks";
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const notesInput = document.querySelector("#task-notes");
const filterSelect = document.querySelector("#task-filter");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const formMessage = document.querySelector("#form-message");
const storageError = document.querySelector("#storage-error");

let tasks;
let storageReady = true;
try {
  const saved = localStorage.getItem(storageKey);
  tasks = saved === null ? [] : JSON.parse(saved);
  if (!Array.isArray(tasks) || !tasks.every((task) =>
    task !== null
    && typeof task.id === "string"
    && typeof task.title === "string"
    && typeof task.notes === "string"
    && typeof task.completed === "boolean"
  )) {
    throw new Error("Saved task data has an invalid format.");
  }
} catch (error) {
  tasks = [];
  storageReady = false;
  storageError.hidden = false;
  storageError.textContent = `Could not load saved tasks: ${error.message} Clear this app's saved browser data to start fresh.`;
  form.querySelectorAll("input, textarea, button").forEach((control) => {
    control.disabled = true;
  });
}

function saveTasks() {
  if (!storageReady) {
    return false;
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    storageError.hidden = true;
    storageError.textContent = "";
    return true;
  } catch (error) {
    storageError.hidden = false;
    storageError.textContent = `Could not save tasks: ${error.message}`;
    return false;
  }
}

function makeTaskItem(task) {
  const item = document.createElement("li");
  item.className = "task-item";

  const content = document.createElement("div");
  content.className = "task-content";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as completed`);
  checkbox.addEventListener("change", () => {
    const previousTasks = tasks;
    tasks = toggleTask(tasks, task.id);
    if (!saveTasks()) {
      tasks = previousTasks;
    }
    render();
  });

  const text = document.createElement("div");
  const title = document.createElement("p");
  title.className = task.completed ? "task-title completed" : "task-title";
  title.textContent = task.title;
  text.append(title);

  if (task.notes) {
    const notes = document.createElement("p");
    notes.className = "task-notes";
    notes.textContent = task.notes;
    text.append(notes);
  }

  content.append(checkbox, text);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "secondary";
  removeButton.textContent = "Delete";
  removeButton.setAttribute("aria-label", `Delete "${task.title}"`);
  removeButton.addEventListener("click", () => {
    const previousTasks = tasks;
    tasks = removeTask(tasks, task.id);
    if (!saveTasks()) {
      tasks = previousTasks;
    }
    render();
  });

  item.append(content, removeButton);
  return item;
}

function render() {
  taskList.replaceChildren();
  const visible = filterTasks(tasks, filterSelect.value);
  for (const task of visible) {
    taskList.append(makeTaskItem(task));
  }

  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `(${remaining} active)`;
  emptyState.hidden = visible.length > 0;
  emptyState.textContent = tasks.length === 0
    ? "No tasks yet. Add one above to get started."
    : "No tasks match this filter.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const previousTasks = tasks;
    tasks = addTask(tasks, {
      id: crypto.randomUUID(),
      title: titleInput.value,
      notes: notesInput.value,
    });
    if (saveTasks()) {
      form.reset();
      titleInput.focus();
      formMessage.textContent = "Task added.";
    } else {
      tasks = previousTasks;
    }
    render();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

filterSelect.addEventListener("change", render);

render();
