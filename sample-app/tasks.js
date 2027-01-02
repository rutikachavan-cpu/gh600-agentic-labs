export function addTask(tasks, { id, title, notes = "" }) {
  const normalizedTitle = title.trim();
  if (!normalizedTitle) {
    throw new Error("Task title is required.");
  }
  if (!id) {
    throw new Error("Task id is required.");
  }

  return [
    ...tasks,
    {
      id,
      title: normalizedTitle,
      notes: notes.trim(),
      completed: false,
    },
  ];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (filter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}
