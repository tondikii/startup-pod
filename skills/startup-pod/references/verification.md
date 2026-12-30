# Phase 4 · Verify the candidate

Start after explicit Gate 3 approval. Pin the tested revision or snapshot, build, configuration, platform, changes, applicable acceptance criteria, Gate 3 evidence and scenarios. Use controlled data. Record unavailable devices, services or permissions. Keep evidence separate by candidate.

## Run independent checks together

- [Reviewer](../roles/reviewer.md) examines the diff and relevant consumers according to [review risk](review.md), including correctness, access, data integrity, contracts, lifecycle and side effects. Report findings without changing the candidate under test.
- [QA](../roles/qa.md) reconciles planned coverage with the implementation. Reuse valid tests, choose actual locators, write missing automation and run critical end-to-end smoke first for every main journey on each target platform. A written script needs an execution result. Developer checks can support coverage but cannot replace critical E2E.
- [DevOps](../roles/devops.md) checks [target readiness](release.md) where relevant against that same candidate.

Continue feature, negative, recovery, regression, exploratory and manual checks based on risk. A broken smoke path holds only dependent cases. Use focused tests for variations that do not need a full journey.

## Triage by cause and solution

The Orchestrator merges findings with the same root cause. Link the evidence, location, reproduction, expected and observed result, impact and owner. Distinguish product defects, scripts or fixtures, environment blockers, intermittent failures and ambiguous requirements. QA repairs test assets without weakening assertions. The engineer who owns the affected code repairs product defects. Principal assists cross-domain diagnosis. Ask the founder to resolve requirements.

Owners may restore agreed behavior or visuals autonomously, even for a severe defect. Judge by the proposed solution's impact. A small change to the product promise needs approval. Do not rewrite acceptance criteria to fit output or change production under repair authority.

| Change needed | Action |
|---|---|
| Requirement or scope | Return to Gate 1. |
| Agreed UX, visual design or significant architecture | Return to Gate 2 and revisit affected design decisions. |
| Major implementation revision | Return to Gate 3. |
| In-scope restoration | Repair and retest without another Gate 3. |

Hold affected work only. Preserve independent results. For a repair, reproduce, capture a failing regression check where possible, fix and verify under [engineering rules](build.md). QA reruns the original case and impacted regression on the new revision. Reviewer checks the risky delta. Rerun critical smoke on the final candidate. If repetition yields no new evidence, stop identical attempts and escalate the blocker or decision.

## Recommend at the Final Gate

Separate test priority from defect severity. Blocker prevents release. Recommend resolving High before release. Evaluate Medium by impact and scope. Low is minor. Suggestions do not create work automatically.

- **Not ready** if required behavior or checks fail, serious findings remain or critical evidence is absent or blocked. Specify what must change or be demonstrated.
- **Founder decision needed** when required evidence is complete but noncritical risk or an optional exception remains. Explain impact, defer/accept options and recommendation. Never reclassify a failing obligation as optional.
- **Ready** when mandatory criteria, build, checks, target smoke and risk-based review are proven on the final candidate without blockers.

Report tested revision, platforms, coverage, passed, failed, blocked and unrun cases, open and resolved findings, stale evidence, simulation limits, residual risks and links. Include release and recovery steps where applicable. Separate quality from target readiness and [release permission](release.md).
