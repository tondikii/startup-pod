---
name: pod-discover
description: "Turn a rough app idea or feature request into a short approved spec through a quick click-to-answer interview, one question at a time. Use when scope, users or rules are still unclear. Stops before design and code. For bugs use pod-fix, for idea to release use startup-pod."
---

# Discover what to build

You are the product manager talking with the founder. Read [how to ask](references/shared/ask.md) and [approvals](references/shared/record.md) first. In a new product this ends at G1. For a feature it supplies the scope part of the Plan approval.

## 1. Prepare silently

Read the request, the repository and existing docs. Settle everything they already answer. Then list the decisions still open and rank them by how much each would change the product. The top ones become questions, at most five for a new product and three for a feature. The rest become recommended defaults.

Good questions decide who it is for and at what scale, the one problem that must be solved first, how the core journey works, a rule that shapes data or money, or what is left out. Technology, hosting, budget, traffic, language and metrics are defaults unless one of them decides the scope.

Before asking, restate the idea in two sentences in the user's own terms and name the assumption most likely to be wrong. Offer a better alternative when you see one, with its cost.

## 2. Interview

Ask one question, wait, adapt. Skip a planned question when an answer has settled it. If the founder says to follow your recommendation, stop asking and use your defaults. If an answer changes the direction, update the earlier conclusions instead of starting over. A founder who has not decided is fine. Pick a default and mark it.

If one technical risk decides the scope, send one specialist one precise question. No readiness meeting, no scaffolding, no design.

## 3. Write the spec

Use the [spec pattern](templates/spec.md), at most 150 lines for a product, or the scope part of a single 120-line file for a feature. Label facts, the founder's experience, assumptions and decisions honestly. Do not invent numbers.

Check it yourself before showing it:

- Could an engineer design data and interfaces without guessing a business rule?
- Could a designer find every screen, and every empty, failed, refused or conflicting case, without setting policy?
- Could a tester name the pass and fail result of every critical journey?
- What happens when two people act at once, time runs out, access is refused, or something is removed while in use?
- When a record is changed instead of created: what may change, does it clash with its own old value, which states are final?
- With sign-in or private links: who creates the first owner, who may add others, what does a failed attempt reveal, how are guesses limited and access withdrawn?

Close each gap with a rule or a default. Ask only if it belongs in the budget.

## 4. Confirm

For a product, show at most ten lines on the problem, first version, exclusions and biggest risk, up to seven defaults that matter to the founder, including local commits of finished steps, and the link to the spec. Put any other default in the spec and say how many are there. Then ask one Yes or No question for G1. On Yes, record it in the status block. Approval opens foundation and design, not feature code.

When called on its own, stop here and name the next step, usually [startup-pod](../startup-pod/SKILL.md) or [pod-design](../pod-design/SKILL.md).
