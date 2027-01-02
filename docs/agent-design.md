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

Add one example proposal based on Issue #42 or another synthetic issue. Check it against the contract above.

```json
{
  "issueId": 42,
  "category": "feature",
  "priority": "unknown",
  "evidence": [],
  "suggestedLabels": [],
  "suggestedAssignee": null,
  "responseDraft": "",
  "needsHumanReview": true
}
```

Replace the empty or worked values with your own proposal. At minimum, classify the issue, identify evidence, decide the allowed label or an empty list, preserve `null` where ownership is unknown, and keep the human-review flag enabled.

## Learnings from Step 3

Write two or three sentences about what you learned:

- How did defining inputs and outputs change the way you think about agent behavior?
- What uncertainty did the contract make explicit?
- Why must a human remain in control of the workflow?
