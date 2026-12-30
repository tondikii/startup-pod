# Phase 2 · Foundation and design

Start only with explicit Gate 1 approval for this scope. Allow project setup, tooling, local configuration, schema definitions, contracts, interactive fixtures and test planning. Keep experiments isolated from existing production paths. Defer feature logic and live database/service integration until Gate 2 approval. Defer QA automation code until Phase 4.

## Schedule by readiness

- Start [Principal](../roles/principal.md) on architecture and [UX](../roles/ux.md) on interaction research together. Add [DevOps](../roles/devops.md) immediately for online delivery, infrastructure changes or hosting constraints. Resolve the stack and hosting pair before committing to a dependent scaffold. Continue independent setup and UX while that decision is open.
- Share technical limits and flow changes as soon as known. Reconcile conflicts before handing affected work downstream. If the proposed change alters agreed scope, return that decision to Gate 1.
- Once the application flow is usable, start [QA](../roles/qa.md) scenario planning and [Design](../roles/design.md) visual research in parallel. While waiting for the frontend starter, Design can prepare typography, component inventory, interaction patterns and direction options. Respect direction and preview approvals. Only their dependents wait.
- When no UI is affected, explain why UX, Design and their reviews are skipped. Use the applicable contract and reproduction or expected behavior as the flow for QA. Cover the actual API journey when it is the main path. Do not invent screens or skip a phase gate.

Before Gate 2, reconcile approved designs, flow, API states, error handling, expected results, starter evidence and the [implementation plan](plan.md). Identify what the founder can try, what is simulated and what remains unverified. Send the decision packet through the [gates](gates.md).
