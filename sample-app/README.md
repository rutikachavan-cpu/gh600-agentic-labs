# Task Tracker sample app

A small, dependency-free JavaScript app used as the running project for the GH-600 labs. It lets you add tasks, mark them complete, delete them, and filter the list. Tasks persist in your browser's `localStorage`.

The app gives learners a concrete project to discuss in agent design exercises. Lab issue reports are synthetic examples about this app; no live GitHub issue integration is configured.

This is intentionally a local learning app, not a production service:

- Data stays in the current browser and device; there are no accounts, APIs, or server-side storage.
- Clearing this site's browser storage deletes the tasks.
- No credentials or network integrations are needed.

## Run locally

Requires Node.js 20 or newer. From this directory:

```bash
npm start
```

Open <http://127.0.0.1:4173>. Stop the server with `Ctrl+C`.

## Run tests

```bash
npm test
```

The tests cover task creation and input validation, completion, deletion, and filtering.

## Reset the app

Use the browser's developer tools to clear local storage for `127.0.0.1`, or run this in the browser console:

```js
localStorage.removeItem("gh600-task-tracker.tasks");
location.reload();
```
