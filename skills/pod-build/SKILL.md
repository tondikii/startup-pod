---
name: pod-build
description: "Set up the technical foundation and build approved web or mobile features in parallel: running starter, architecture, hosting choice, task plan, backend, frontend and integration. Use once scope is agreed. For bugs use pod-fix, for independent testing and release use pod-ship."
---

# Build what was approved

Read [approvals](references/shared/record.md) and [delegation rules](references/shared/team.md) first, and [Git rules](references/shared/git.md) before changing files. Ask the founder only as described in [how to ask](references/shared/ask.md).

Find the approved scope. If there is none, use [pod-discover](../pod-discover/SKILL.md) for a product or settle a feature with at most three questions.

## Foundation, before G2 or Plan

Allowed now: setup, schema, contracts, fixture UI, planning. Not yet: feature logic, live services, end-to-end test code.

1. The [Principal](roles/principal.md) delivers a **running starter and the schema in code first**, then `architecture.md`. When the target is online and not already fixed, [DevOps](roles/devops.md) narrows hosting at the same time.
2. As soon as the flow is ready, or the contract when there is no UI, the [test planner](roles/qa-plan.md) writes the cases.
3. When the starter runs and Preview is approved, [frontend](roles/frontend.md) ports one approved screen on fixture data and compares it with the design.
4. The Principal turns the scope into [one task plan](references/plan.md).
5. Reconcile before asking: every acceptance criterion has a task and a case, every screen state exists in the contract, names match, open decisions are resolved or listed. Then move the status block from the spec to the top of the plan and leave a one-line pointer in the spec, so only one status exists.

For a feature in an existing product, skip setup and hosting and keep plan, contract changes and cases in the single feature file.

## Implementation, after G2 or Plan

Start [backend](roles/backend.md) and [frontend](roles/frontend.md) work together, feature by feature, following the [build loop](references/build.md). Use several workers of one specialty when modules are independent, and only one side when only one is affected. Integrate each feature as soon as both sides are ready.

**Keep the plan live.** Only you tick it, and the founder follows it. On every report, before anything else, tick each item whose proof arrived and update the status block. Give a worker one feature or a few items at a time, so results arrive while others still build. Never save the ticks for the end.

Finish with one combined run on a single revision. For a product show the working journey and ask for G3. For a feature go straight to [pod-ship](../pod-ship/SKILL.md) for the independent checks behind Result.
