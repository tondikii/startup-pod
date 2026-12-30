# Parallel build after Gate 2

## Dispatch by feature

Check [workspace safety](git.md) before edits. Reuse the approved foundation and UI. Start every ready independent assignment within actual capacity, including multiple instances of a specialty where useful. Connect [backend](../roles/backend.md) and [frontend](../roles/frontend.md) through the same contract. A one-sided fix needs only the affected side. Schedule by [plan](plan.md) dependencies and available owners, regardless of milestone order. Prioritize work that frees consumers or retires material risk.

Give each engineer the assignment, repo and stack rules, gate decisions, relevant contract and AC, nearby code and tests, revision, local edits and write boundary. Check what is needed now versus only for integration. Confirm feasibility before editing. Clarify conflicting interfaces with their owners while unrelated work proceeds.

## Coordinate writes

- Allow shared reads and one active writer per file. Check source, tests, registries, routes, shared types, lockfiles, migrations and generated output. This is a coordination agreement, not a filesystem lock. Combine or sequence heavily overlapping work. Appoint one registrar for shared entry points and one coordinator for dependency or migration changes.
- Prefer the existing interface. If insufficient, send a failing example or required behavior to its owner to extend and test. Continue independently with a test adapter. Transfer write access only after handoff, release by the prior owner and a fresh read.
- On collision, pause writes to that area, compare changes, preserve both contributions and user edits, and name one resolver. Test all affected consumers even after a clean textual merge. Have the Principal reconcile shared contract changes, update the plan and alert QA to changed behavior.

## Engineer loop

1. For a bug, reproduce it in a test and verify the failure is caused by the defect. An environment failure proves nothing about the bug. If reproduction is unavailable, document why and the missing evidence. Fix, confirm the original case passes and test related regressions.
2. For business rules, algorithms, state transitions and boundaries, first write a failing behavior test, implement until green, then refactor with tests green. For simple styling, configuration or wiring choose a relevant check such as rendering, startup or a focused integration probe.
3. Run [author checks](review.md) on each result. Report per-item proof immediately per the plan. Signal readiness to consumers while continuing other tasks. Send ID, revision or diff location, results and evidence, contract delta, blockers, residual risks and next action. The Orchestrator updates ownership and [checkpoint](state.md).
4. Integrate as soon as both sides are ready. Exercise the actual endpoint, then repeat with any remaining real consumers. Label fixtures and simulations. Do not close a feature until relevant consumers work together. Before Gate 3 run combined checks on a single identifiable revision, recheck stale results and present the real journey, gaps and remaining mocks. Independent QA automation waits for Phase 4.
