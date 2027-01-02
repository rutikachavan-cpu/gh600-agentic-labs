# GH-600 Agentic Labs

Hands-on, exam-focused practice for engineers who already use GitHub Copilot and want to understand agentic workflow concepts by building them.

> **<a href="https://rutikachavan-cpu.github.io/gh600-agentic-labs/" target="_blank" rel="noopener noreferrer">Open the Task Tracker app in a new tab</a>** — after the first Pages deployment, try it in your browser; no install or account needed.

> **Planning draft:** The repository has a working sample app and an initial Domain 1 lab. The remaining labs and detailed exam-objective mapping still need to be developed and reviewed.

## Course design

- Six guided labs, one for each domain and its published exam weight.
- One small task-tracker project that grows throughout the course.
- A working browser-based task-tracker app is available in [`sample-app/`](sample-app/README.md); no local install is needed.
- GitHub Agentic Workflows and Copilot are the running workflow technology.
- The capstone triages GitHub issues, suggests labels and an assignee, drafts a response, and waits for human approval before changes.
- Each lab uses written instructions, expected results, and a completion checklist. GitHub Actions validation can be added later if useful.
- Start with local sample issues; connecting a disposable GitHub repository is an optional extension.
- Keep paid-plan-dependent execution optional. Check current Copilot and Agentic Workflows requirements before publishing setup instructions.

The learning flow takes inspiration from [`gh600-practice`](https://github.com/rutikachavan-cpu/gh600-practice): a self-paced scenario, small sequential steps, hands-on work, and clear completion evidence. This repository will expand that style to cover all six domains.

## Start here

1. Read the [six-domain lab outline](docs/lab-outline.md).
2. Work through [Lab 1: Architect an agentic triage workflow](labs/01-prepare-agent-architecture/README.md).
3. Confirm the exam identifier and refine the lab mapping against the current detailed skills-measured objectives.

## Prerequisites under consideration

- A GitHub account and a disposable practice repository.
- Familiarity with GitHub Copilot and basic GitHub workflows.
- A modern browser to use the hosted sample app. Node.js 20 or newer is only needed to run the optional local tests.
- GitHub Agentic Workflows tooling for the hands-on workflow labs. Live execution may require Copilot access and repository configuration; the core learning path should explain alternatives and never require learners to expose a token.

## Scope and safety

The domain headings and weights in the outline are based on the certification information shared during planning. Verify the certification name, exam code, percentages, and detailed objectives against the current official guide before treating this as a complete exam-preparation course.

Use synthetic issue data first. Live GitHub exercises should use a disposable repository, least-privilege permissions, human approval for writes, and documented cleanup steps. Never put credentials in source files, prompts, issues, or commits.
