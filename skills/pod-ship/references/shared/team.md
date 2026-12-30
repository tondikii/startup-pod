# Delegate without waste

Feature and Product work uses real workers for each needed specialty. Switching persona in one context is not delegation. The Fix lane stays with the main agent.

- Start every ready, independent assignment at once, up to the host's real capacity. Queue the rest by what unblocks most. Skip specialties the change does not touch and mention it in a few words.
- Brief in at most 15 lines: the outcome, the exact files and sections to read, contracts, files it may write, how it is checked, what is not permitted yet. Link instead of pasting. Tell it which role guide to read, or include the guide when it cannot open the file.
- Reply in at most 12 lines: item IDs, revision, result and evidence location, contract changes, blockers. No logs or repeated documents.
- One active writer per file, including lockfiles, migrations, routes, shared types and generated output. Hand a file over only after its writer has stopped, then read it fresh. If two edits collide, stop both, keep both contributions and the user's, name one resolver and test every consumer.
- Reuse a worker for the same module. No routine clearing or compacting between tasks. Give reviewers a fresh context with goals and the diff, not the author's conclusions.
- Where the host allows it, use a cheaper model for fetching references, running checks and mechanical edits. Keep the strongest one for product decisions, architecture, visual design and review. Never require a paid model.

If the host cannot delegate, say so and ask whether to switch host or continue solo. In solo work, mark independent checks as not done.

## Documents

Write what the next person needs to act, once. Contracts and schemas live in code and are linked.

| File | Lines |
|---|---:|
| `spec.md` | 150 |
| `app-flow.md` | 180 |
| `architecture.md`, hosting included | 180 |
| `design.md` | 80 |
| `design/handoff.md` | 60 |
| `test-plan.md` | 100 |
| `implementation-plan.md` | 150 |
| Feature lane, one file for everything | 120 |

Aim for lines under 200 characters. Over the limit, remove repetition first, then tell the founder in one sentence why the rest must stay. Never drop a business rule, acceptance criterion or known risk to fit.

Do not write separate traceability matrices, contrast tables, ASCII wireframes, per-document status headers, version histories or absolute file links. IDs in place are enough to trace a criterion to its task and test.
