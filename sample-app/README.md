# Task Tracker sample app

A small, dependency-free JavaScript app used as the running project for the GH-600 labs. It lets you add tasks, mark them complete, delete them, and filter the list. Tasks persist in your browser's `localStorage`.

The app gives learners a concrete project to discuss in agent design exercises. Lab issue reports are synthetic examples about this app; no live GitHub issue integration is configured.

## Open the app

After GitHub Pages is enabled and the deployment workflow completes, use the hosted app in your browser: **<a href="https://rutikachavan-cpu.github.io/gh600-agentic-labs/" target="_blank" rel="noopener noreferrer">Open Task Tracker in a new tab</a>**.

No installation, Node.js, or GitHub account is required. Your tasks stay in this browser on this device; they are not uploaded or shared. Use the reset instructions below to clear them.

### One-time repository setup

After merging the Pages workflow, a repository administrator should open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow deploys the app on the next change to `sample-app/` on `main`; if needed, run **Actions → Deploy Task Tracker → Run workflow** to publish it. The README link works after that first successful deployment.

This is intentionally a local learning app, not a production service:

- Data stays in the current browser and device; there are no accounts, APIs, or server-side storage.
- The **Completed** filter shows only completed tasks. Changing the filter only changes which tasks are visible; it does not delete tasks.
- Clearing this site's browser storage deletes the tasks.
- No credentials or network integrations are needed.

## Optional local preview

For a local preview, use any static file server. For example, if Python is installed, run this from the repository root:

```bash
python3 -m http.server 4173 --directory sample-app
```

Open <http://127.0.0.1:4173>. Stop the server with `Ctrl+C`. No Node.js is needed to use the hosted app.

## Maintainer tests

The app's small unit-test suite uses Node.js 20 or newer. From this directory:

```bash
npm test
```

The tests cover task creation and input validation, completion, deletion, and filtering. Learners do not need to run these tests to use the browser app.

## Reset the app

Use your browser's site settings to clear data for the hosted app, or run this in the browser console:

```js
localStorage.removeItem("gh600-task-tracker.tasks");
location.reload();
```
