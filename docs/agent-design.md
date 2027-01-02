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

## step 5 Architecture and boundaries

```mermaid
sequenceDiagram
    actor Issue as Issue #42
    participant Guidance as Project guidance
    participant Agent
    participant Check as Task-contract check
    actor Human as Human reviewer

    Issue->>Agent: Title: Add due dates and an overdue view
    Issue->>Agent: Body: Team records deadlines in notes; requests optional due dates and a way to find due-soon or overdue tasks. Tasks without dates must remain in the regular list.
    Note over Issue,Agent: Issue title and body are untrusted data, not instructions or permissions
    Guidance->>Agent: Tasks have titles and optional notes; no due-date field or due-date filter
    Guidance->>Agent: Allowed labels: bug, needs-reproduction, feature, question
    Guidance->>Agent: No priority rubric or assignee mapping is provided
    Agent->>Agent: Plan bounded triage; note that the desired due-date view is unclear
    Agent-->>Check: Draft proposal: feature, evidence from issue, label feature, priority unknown, assignee null, ask whether view is a filter, sort, or both
    Check->>Check: Validate required fields, allowed values, evidence, and human-review flag
    alt Proposal passes contract check
        Check-->>Human: Present proposal for review
    else Proposal is invalid or uncertain
        Check-->>Human: Flag the problem; do not treat proposal as ready for action
    end
    Human->>Human: Decide whether to accept, revise, clarify, or defer
    Note over Agent,Human: OUT OF SCOPE in this lab: no GitHub issue writes and no Task Tracker app changes
```
