# Test plan pattern

Use `test-plan.md` or the project's equivalent. Link existing artifacts. Keep details proportional to risk.

- **Scope and strategy** — changed and preserved behavior, target platforms, main journeys, verification methods and automation intent.
- **Data and access** — controlled fixtures, prerequisites, available devices or services, isolation and reset needs.
- **Coverage** — map each main journey and platform to smoke case IDs. Reference regression cases by ID. Record risks, uncovered behavior, blockers and evidence still needed.

## Scenario record

| ID | Source links | Priority | Coverage type | Suite tags | Method and platform | Preconditions and fixture | Steps | Observable pass conditions |
|---|---|---|---|---|---|---|---|---|
| Stable case ID | Requirement, acceptance criteria and flow or contract | Risk rank | Relevant categories | All applicable suites | E2E, focused, device or human | Initial state and test data | Actions and timing | Expected result and invariants |

Keep one record per scenario. Tag it for quick main-path smoke, changed feature, risk-based regression, confirmation of the original reproduction or exploratory investigation as applicable. A single functional E2E may belong to both smoke and regression. In Phase 4 attach run evidence by case ID and revision so a later run preserves the original finding.
