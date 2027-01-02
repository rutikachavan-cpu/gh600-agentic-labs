# Six-domain practice outline

This is the first-pass course design, based on the six domain headings and weights shared during planning. It is not a substitute for mapping to the official guide's detailed skills-measured bullets.

## Provisional domain crosswalk

The official page was unavailable during this planning pass. This crosswalk maps only the domain titles and weights shared by the learner; the practice focus and evidence are proposed course design, not quoted or verified sub-objectives.

| Domain and weight | Proposed practice focus | Evidence |
| --- | --- | --- |
| Prepare agent architecture and SDLC processes (15–20%) | Define workflow boundaries, lifecycle, review points, and release process. | Design note, acceptance checklist, and implementation plan. |
| Implement Tool Use and Environment Interaction (20–25%) | Configure scoped tools and context; produce a structured proposal from issue data. | Evidence-backed triage output with no unauthorized writes. |
| Manage Memory, State, and Execution (10–15%) | Handle repeated and interrupted runs with explicit durable state and idempotency. | State model and repeat-run results. |
| Perform Evaluation, Error Analysis, and Tuning (15–20%) | Measure output quality on labeled fixtures, analyze errors, and tune instructions. | Evaluation table, failure analysis, and targeted improvement. |
| Orchestrate Multi-Agent Coordination (15–20%) | Divide analysis into focused roles and combine results with disagreement handling. | Role/handoff model and coordinated example. |
| Implement Guardrails and Accountability (10–15%) | Limit permissions, treat issue content as untrusted, require approval, and preserve an audit trail. | Threat/control checklist and reviewed proposal. |

## Running scenario

Learners improve a small browser-based task-tracker app while authoring GitHub Agentic Workflows that help triage reports about it. Learners can open the hosted [sample app](https://rutikachavan-cpu.github.io/gh600-agentic-labs/) directly in a browser, with no local install. They begin with synthetic issue fixtures and can optionally connect a workflow to a disposable GitHub repository. The capstone classifies an issue, suggests labels and an assignee, drafts a response, and waits for a person to approve any write.

## Lab sequence

### 1. Prepare agent architecture and SDLC processes — 15–20%

**Practice:** In [Lab 1](../labs/01-prepare-agent-architecture/README.md), plan the issue-triage workflow before implementing it. Define its task, SDLC stage, inputs, outputs, success criteria, architecture boundaries, governance, and human review point.

**Completion evidence:** A workflow diagram and design note, a written acceptance checklist, and an implementation plan that separates planning, execution, evaluation, review, and release. The lab is design-only; no credentials or live agent execution are required.

### 2. Implement tool use and environment interaction — 20–25%

**Practice:** Build the first workflow against local sample issues. Give it only the tools and environment access needed to inspect an issue and relevant project context, then have it produce a structured triage proposal.

**Completion evidence:** The workflow can cite the input evidence for its classification and produce the agreed output shape. Its checklist confirms it has not modified an issue or repository content.

### 3. Manage memory, state, and execution — 10–15%

**Practice:** Run triage more than once, handle a repeated issue, and resume after an interrupted run. Define what state is durable, what is temporary context, and how the workflow avoids duplicate work.

**Completion evidence:** A short state model and a repeat-run checklist showing that status is recoverable and repeated execution does not create duplicate proposals or changes.

### 4. Perform evaluation, error analysis, and tuning — 15–20%

**Practice:** Evaluate the workflow against a small labeled fixture set, including ambiguous and incomplete reports. Compare actual results to expected classifications, identify failure patterns, and tune the instructions.

**Completion evidence:** A results table with expected and actual outcomes, a brief error analysis, and a documented change tied to an observed failure. Set any pass threshold from the official objectives or course requirements rather than guessing one.

### 5. Orchestrate multi-agent coordination — 15–20%

**Practice:** Split triage into focused roles, such as issue classification, reproduction analysis, and response drafting. Have a coordinator combine the results and surface disagreement for review.

**Completion evidence:** A role-and-handoff diagram, one example of coordinated results, and a note explaining how conflicting or missing results are handled. If the selected workflow technology does not support native handoffs, implement the exercise as sequential stages and call out that limitation.

### 6. Implement guardrails and accountability — 10–15%

**Practice:** Test issue text that is misleading, requests unrelated actions, or attempts to override workflow instructions. Limit permissions, keep proposed writes behind human approval, and make decisions auditable.

**Completion evidence:** A threat-and-control checklist, a least-privilege permission plan, an approval example, and an audit trail showing what the workflow proposed and what the reviewer approved.

## Capstone: human-approved issue triage

Integrate all six labs into one workflow that:

1. Reads a local fixture or issue from a disposable repository.
2. Uses project context and focused analysis stages to classify the issue.
3. Suggests labels and an assignee, with a short evidence-based rationale.
4. Drafts a response and records the run's status.
5. Presents proposed changes for human approval before writing anything.
6. Can be evaluated against the fixture set and safely run again.

## Standard lab format

Use the same structure for every lab, following the reference exercise's self-paced style:

1. **Goal and domain mapping:** what skill the learner will practice and which detailed exam objective it supports.
2. **Concept:** a short explanation with links to primary documentation.
3. **Starting point:** required files, tools, and reset instructions.
4. **Activity:** numbered, hands-on steps with suggested Copilot prompts where useful.
5. **Expected result:** visible output or artifact to compare against.
6. **Completion checklist:** written checks learners can perform themselves.
7. **Troubleshooting and cleanup:** common failure modes and how to restore the exercise.
8. **Optional extension:** live GitHub integration or other plan-dependent functionality.

## Open design work

- Verify the exact certification and exam identifier; keep “GH-600” provisional until confirmed.
- Retrieve the official detailed skills-measured bullets and replace or refine this provisional crosswalk.
- Confirm the current GitHub Agentic Workflows and Copilot prerequisites, then mark which activities are possible without paid access.
- Choose the fixture format, workflow framework details, and the first lab's precise acceptance criteria.
