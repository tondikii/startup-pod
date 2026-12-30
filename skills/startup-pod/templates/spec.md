# Product specification pattern

Adapt to the existing repo or issue. Keep one focused spec for a small change. Split a complex product into linked brief, flows and requirements only as they grow or serve different readers. Use existing IDs where available. Omit unrelated sections.

## Product or feature

- **Brief** — vision, problem, differentiator, why now, primary and secondary goals, success signals. Identify priority users by context and job to accomplish.
- **Release boundary** — platforms, MVP, must-have features, deferrals, exclusions and change limits. For enhancements link current behavior, intended delta, compatibility and invariants.
- **Product flow** — ID, criticality, feature, actor, preconditions, trigger, user action, system response, important branches, outcome and requirement links.
- **Requirements and rules** — ID, capability, dependencies, preserved behavior, validation, access, data policy, failure behavior, precedence and exceptions. Record measurable constraints where known.
- **Acceptance criteria** — link each requirement to observable success and failure outcomes under stated conditions. Include what must remain true during transitions.

## Bug shortcut

Record symptom and impact, environment and prerequisites, reproduction, actual versus expected, evidence, confirmed cause or hypotheses, investigation and fix boundaries, affected flow or contract, acceptance criteria and regression risks. Skip market discovery for a narrow defect.

## Decisions and links

Separate verified evidence, founder experience, assumptions, decisions, risks and open questions. Record agreed exploration limits. Carry references forward from goal to feature, product flow, requirement or rule, acceptance criterion, application flow and screen if relevant, implementation task and code, test case and evidence. Check traversal both ways using IDs and links in the work itself. Avoid maintaining a duplicate matrix.
