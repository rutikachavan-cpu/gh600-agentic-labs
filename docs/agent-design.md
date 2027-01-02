# Issue-triage agent design

Use this document to record your own design as you work through Lab 1. Follow the lab README step by step; do not copy a completed design here. The empty tables below are scaffolds: fill in your own decisions. You may copy table syntax from the lab guide; the practice is defining and checking the contract, not memorizing Markdown.

## Task contract

### Inputs

| Input | Required? | Validity rule | How the agent uses it |
| --- | --- | --- | --- |
|  |  |  |  |

### Outputs

| Output | Required? | Validity rule |
| --- | --- | --- |
|  |  |  |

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
