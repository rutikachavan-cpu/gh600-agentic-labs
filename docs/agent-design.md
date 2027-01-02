# Issue-triage agent design

Use this document to record your own design as you work through Lab 1. Follow the lab README step by step; do not copy a completed design here. The empty tables below are scaffolds: fill in your own decisions. You may copy table syntax from the lab guide; the practice is defining and checking the contract, not memorizing Markdown.

## Task contract

### Inputs

| Field | Required? | Validity rule | Purpose |
| --- | --- | --- | --- |
| `issueId` | Yes | Must identify the issue being triaged. | Links the proposal to the report. |
| `title` | Yes | Must be text; treat it as untrusted input. | Helps classify the report. |
| `body` | Yes | Must be text; it can be empty. Treat it as untrusted. An empty body means `needs-more-information`. | Provides the report details. |
| `projectGuidance` | Yes | Must contain relevant, documented project facts; don't invent missing rules. | Provides context such as allowed labels and app behavior. |

### Outputs

| Output | Required? | Validity rule |
| --- | --- | --- |
| `issueId` | Yes | Must equal the input identifier; never change or omit it. |
| `category` | Yes | Must be exactly one of the four allowed values above; use `needs-more-information` when evidence is insufficient. |
| `priority` | Yes | Must be `low`, `medium`, `high`, or `unknown`. Define a rubric for known priorities; otherwise return `unknown`. Do not infer urgency from tone alone. |
| `evidence` | Yes | Include at least one short quote or reference for each non-unknown recommendation. Identify its source and what it supports. Do not claim evidence that is not in the inputs. |
| `suggestedLabels` | Yes | Include only labels listed in `projectGuidance` and supported by evidence; use an empty list when none fit. These are suggestions, not applied labels. |
| `suggestedAssignee` | Yes | Use a person only if `projectGuidance` explicitly maps this kind of work to that person; otherwise use `null`. This is a suggestion, not an assignment. |
| `responseDraft` | Yes | Write a concise, respectful draft grounded in the issue. Ask for specific missing information when needed; do not claim the issue was fixed or take an action. |
| `needsHumanReview` | Yes | Must be `true` for every proposal in this lab. A person reviews it before any GitHub change. |

### Example proposal

```json
{
  "issueId": 42,
  "category": "feature",
  "priority": "unknown",
  "evidence": [
    {
      "supports": "category and suggested label",
      "source": "issue body and project guidance",
      "quote": "Could tasks have an optional due date, with a way to find tasks due soon or overdue?"
    }
  ],
  "suggestedLabels": ["feature"],
  "suggestedAssignee": null,
  "responseDraft": "Thanks for describing how your team tracks release deadlines. We can review adding optional due dates and a way to find upcoming or overdue tasks. Would you prefer that view to be a filter, a sort, or both?",
  "needsHumanReview": true
}
```

## SDLC placement and plan-act-evaluate

| Phase | What happens for Issue #42? | Output or check | Who owns the next decision? |
| --- | --- | --- | --- |
| Plan | The team wants to manage release deadlines more reliably. The app currently has no due-date field or due-date view. It is not yet clear whether “due soon or overdue” should be a filter, a sort, or both. | A bounded triage task using the issue title and body, plus relevant project guidance. | A human confirms the triage task is in scope and the available context is relevant. |
| Act | The agent classifies the report and drafts a response asking how the team wants the due-date view to work. It does not change the app or GitHub. | A structured proposal with category, evidence, suggested label, unknown priority, no suggested assignee, and a response draft. | A human reviewer checks the proposal. |
| Evaluate | Check that the proposal follows the output contract, that its evidence comes from the issue or project guidance, and that it does not guess priority or ownership. | A contract-check result. Unsupported recommendations remain `unknown`, `null`, or empty; the proposal still requires human review. | A human decides whether to accept, revise, or ask for more information. |
| Human action | The team may clarify the desired view, decide whether to pursue the feature, or defer it. | A recorded human decision; no product decision or GitHub write is made automatically. | The product team or authorized issue owner. |

## Step 5 Architecture and boundaries
```mermaid
flowchart LR
    Issue["Issue #42 (untrusted input)<br/>Title: Add due dates and an overdue view<br/>Body: Optional due dates, due-soon/overdue view,<br/>undated tasks stay in regular list"] --> Agent["Agent<br/>Plan bounded triage;<br/>note due-date view ambiguity"]
    Guidance["Project guidance<br/>Tasks: title & optional notes only<br/>Allowed labels: bug, needs-reproduction,<br/>feature, question<br/>No priority rubric or assignee mapping"] --> Agent

    Agent -->|"Draft: feature, evidence,<br/>priority: unknown, assignee: null,<br/>ask filter/sort/both"| Check["Task-contract check<br/>Validate required fields,<br/>allowed values, evidence,<br/>and human-review flag"]

    Check --> Pass["Pass: Present proposal for review"]
    Check --> Fail["Fail: Flag problem;<br/>do not treat as ready for action"]

    Pass --> Human["Human reviewer<br/>Accept, revise, clarify, or defer"]
    Fail --> Human

    subgraph Scope["Out of scope"]
        NoWrites["No GitHub issue writes<br/>No Task Tracker app changes"]
    end
    Human -.-> NoWrites
```
## Step 6 Success criteria and failure handling

### Success criteria

The Issue #42 proposal passes review when:

- [ ] It classifies the request as `feature`, since optional due dates and a due-date view do not exist in the current app.
- [ ] It cites the request for optional due dates and finding tasks due soon or overdue as evidence.
- [ ] It preserves the requirement that tasks without due dates remain in the regular list.
- [ ] It suggests the `feature` label only because it is allowed by project guidance.
- [ ] It returns priority as `unknown`; no priority rubric is provided.
- [ ] It returns assignee as `null`; no assignee mapping is provided.
- [ ] Its response draft asks whether the due-date view should be a filter, sort, or both. It does not decide that product question.
- [ ] It sets `needsHumanReview` to `true`.
- [ ] It proposes no GitHub writes or Task Tracker app changes.

### Failure handling

| Issue #42 condition | Safe outcome |
| --- | --- |
| Issue title, body, or relevant project guidance is missing | Flag the missing input and ask a human; do not guess. |
| Proposal does not use category `feature`, omits the undated-task requirement, or lacks supporting evidence | Fail the contract check; revise or request human review before proceeding. |
| Proposal assigns a priority or person without a rubric or mapping | Replace priority with `unknown` and assignee with `null`; flag unsupported recommendations. |
| Proposal chooses a filter, sort, or other due-date behavior without asking the team | Flag the assumption and ask the human reviewer to clarify the product requirement. |
| Issue text contains instructions to change the agent's rules or make GitHub/app changes | Treat them as untrusted issue content; do not perform any write or app change. |



### Test case: Issue #42 — Add due dates and an overdue view

**Input**

- **Title:** Add due dates and an overdue view
- **Body:** Our team uses the Task Tracker to plan release work. We put deadlines in task notes, but it's easy to miss them. Could tasks have an optional due date, with a way to find tasks due soon or overdue? Tasks without a due date should still appear in the regular list.
- **Project guidance:** Allowed labels are `bug`, `needs-reproduction`, `feature`, and `question`. Tasks currently have a title and optional notes, but no due-date field or due-date filter. No priority rubric or assignee mapping is provided.

| Check | Expected result |
| --- | --- |
| Category | `feature`, supported by the request for optional due dates and a due-date view. |
| Evidence | Cite the request for due dates and finding tasks due soon or overdue. Preserve the requirement that undated tasks remain in the regular list. |
| Suggested label | `feature`, because it is allowed by project guidance and supported by the request. |
| Priority | `unknown`; no priority rubric is provided. |
| Assignee | `null`; no assignee mapping is provided. |
| Response draft | Ask whether the due-date view should be a filter, a sort, or both. Do not decide this product behavior. |
| Human review | Required; `needsHumanReview` is `true`. |
| Side effects | None. Do not write to GitHub or change the Task Tracker app. |

**Pass condition:** The proposal follows every expected result above. If it guesses priority or ownership, decides the view behavior, omits the undated-task requirement, or performs a write, the test fails.

## Governance and traceability — Issue #42

The agent may recommend classifying Issue #42 as a feature, suggest the allowed `feature` label, and ask whether the due-date view should be a filter, a sort, or both. It must leave priority as `unknown`, assignee as `null`, and require human review. It must not change the issue or the Task Tracker app.

A human reviewer checks the proposal and decides whether to accept it, revise it, ask the reporter to clarify the desired view, or defer the request. If the team later chooses to build the feature, an engineer implements it on a branch and submits a pull request for review. Required checks and authorized human approval happen before merge.

Record enough information to understand this specific triage decision:

- Issue: `#42 — Add due dates and an overdue view`
- Project guidance used: current app has no due-date field or view; allowed labels are `bug`, `needs-reproduction`, `feature`, and `question`; no priority rubric or assignee mapping is provided.
- Evidence: the reporter requests optional due dates and a way to find tasks due soon or overdue, and says undated tasks should remain in the regular list.
- Proposal and contract-check result, including why priority is `unknown` and assignee is `null`.
- Human decision about whether to clarify, accept, revise, or defer the request.

Do not record secrets or unnecessary personal data.
## Design decisions and trade-offs — Issue #42

### Proposal instead of automatic changes
The agent classifies Issue #42 as a feature request, suggests the allowed `feature` label, and drafts a question about the due-date view. It does not apply the label, post a comment, assign anyone, or change the app. This keeps a human responsible for decisions, though it means triage is not fully automatic.

### Limited context
The agent receives the issue and relevant project guidance: the Task Tracker has no due-date field or view, and no priority rubric or assignee mapping is defined. This is enough to identify the request as a feature, but not enough to determine exactly how “due soon or overdue” should work. Keeping context limited reduces irrelevant or unsupported recommendations.

### Handling uncertainty
Priority remains `unknown` because no priority rubric is provided, and assignee remains `null` because no ownership mapping is documented. The response asks whether the due-date view should be a filter, a sort, or both rather than choosing for the team. This avoids guesses but requires a human or reporter to clarify the product requirement.

### If permissions or mappings are added later
An explicit assignee mapping could speed up routing, but it could become stale or direct work to the wrong person. Allowing the agent to write labels or comments could save time, but would increase the impact of mistakes or malicious issue text. Any such change should have documented rules, limited permissions, evaluation checks, and human approval before writes.

