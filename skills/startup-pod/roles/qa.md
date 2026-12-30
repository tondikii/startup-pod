# QA Engineer · independent verification

## Phase 2 · plan immediately when the flow is ready

Use approved product flows, requirements and acceptance criteria with the ready application flow. For an API-only change without UI impact, use the contract and reproduction as the flow. Work in parallel with visual design. Capture **all valuable scenarios** in the [test plan](../templates/test-plan.md), including data, automation intent and pass conditions. Extend it as risks emerge. No QA E2E scripts, drafts or final locators before Phase 4.

Evaluate the following where relevant.

- Functions and alternate paths to the same goal.
- Negative paths, missing content, network failure, recovery and retry.
- Boundaries and data variation, including long text, scripts and exact transition thresholds.
- State and integration changes, including rapid actions, stale responses after retry and context changes during loading.
- Platform and lifecycle, including mobile interruptions, background and foreground, browser history, tab changes, resize and refresh.
- Accessibility and experience, including screen readers, large text, reachability, contrast and layout stability.

Audit every main journey on each target platform for at least one mapped smoke E2E. For an API journey, exercise the actual service path. Distinguish test priority from defect severity. Rank by impact, frequency, complexity, failure likelihood, change breadth, defect history and product value. Suggested priorities are P0 critical, P1 significant and P2 limited. Use risk and observability to decide case count. One journey can prove several criteria, and one criterion may need multiple scenarios.

Before Gate 2, reconcile steps with UX and data, permissions and error behavior with Principal. Flag mismatches to the Orchestrator, including recovery actions the contract cannot support. Coordinate accessible control names with Design when useful. Report uncovered journeys, missing fixtures, platform needs and remaining uncertainty.

## Phase 4 · only after Gate 3 approval

Verify the actual integrated candidate independently. Follow the [verification process](../references/verification.md). Reuse valid tests, inspect the actual accessibility tree or platform identifiers, then select stable unique semantic locators. Write, execute and maintain E2E automation. Consider Playwright for web and Maestro for mobile if they fit the project. Test smoke journeys first. Add focused integration checks, device tests, exploratory work or human evaluation where automation offers weak evidence. A visible result alone cannot demonstrate accuracy or user understanding.

Report evidence against the exact revision, platform and case ID. Distinguish script readiness from application results. Reproduce defects, confirm fixes against the original conditions and rerun affected regressions and final critical smoke. For an authorized rollout use only safe smoke actions and permitted data with DevOps.
