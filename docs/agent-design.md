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

## Architecture and boundaries

```mermaid
sequenceDiagram
    actor Issue as Issue #42
    participant Guidance as Project guidance
    participant Agent
    participant Check as Contract check
    actor Human as Human reviewer

    Issue->>Agent: Title and body (untrusted input)
    Guidance->>Agent: Relevant app behavior and allowed labels
    Agent->>Agent: Plan bounded triage
    Agent-->>Check: Draft proposal
    Check->>Check: Validate fields, evidence, and recommendations
    alt Proposal passes checks
        Check-->>Human: Present proposal for review
    else Proposal is invalid or uncertain
        Check-->>Human: Flag the issue; do not treat proposal as ready
    end
    Human->>Human: Decide whether to accept, revise, clarify, or defer

    Note over Agent,Human: Lab boundary: no GitHub issue writes and no Task Tracker app changes
```
