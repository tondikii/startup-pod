# One task plan

Use the [template](../templates/implementation-plan.md), at most 150 lines, from foundation until G3 or Result. A feature keeps its tasks in the feature file.

## Shape

- Group by outcomes that can be proven separately. For a single outcome, list assignments directly. No milestone checkboxes, percentages or summaries.
- An assignment has one owner, one testable result, its files, what it needs to **start** and what it needs to be **verified**, and one check command.
- One checkbox per result that could pass while its neighbor still fails. Stable ID, behavior, proof. Join mechanical steps. Split when a part would unblock someone sooner.
- A new look gets a box per ported screen group, proven by comparison with `design/shots/`, and on mobile a box for the check on a device.
- Name one owner for each integration. Fixture checks and real integration checks are separate boxes.

## Before approval

Walk it once: every criterion and risk has a task and a proof, IDs are unique and exist, no cycles, no two writers on one file, commands and paths are real. Everything starts unchecked.

## While building

- A worker reports each item as soon as it passes: ID, revision, proof. The main agent ticks it right away, reading the file fresh, changing only that line and keeping other edits. Ignore duplicates. Refuse unclear or outdated reports.
- A failed, blocked or unrun check stays open. A failing test alone never closes a fix.
- When proof breaks, reopen that item and what depended on it, with a short reason. Local proof that still holds stays.
- If workers can report only at the end, say that ticks will lag. Workers never edit their own copies of the plan.
