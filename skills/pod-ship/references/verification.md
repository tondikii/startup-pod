# Verification

## How much

Every candidate gets its critical journeys tested. Add an independent code review for a product, or for any change to access, money, stored data, migrations, shared contracts or concurrency. Low-risk local copy, spacing and component changes rely on the author's checks and QA.

## Repair

Merge findings that share a cause. Separate product defects, test or fixture faults, environment problems, flaky results and unclear requirements.

| The solution would change | Then |
|---|---|
| Nothing agreed, however severe the defect | The code's owner repairs it now |
| A requirement or the product promise, however small | Ask the founder, G1 or Plan |
| Agreed UX, look or major architecture | Ask the founder, G2 or Plan |
| Most of the implementation | Back to build, then G3 or Result |

For a repair: reproduce, capture it in a failing test, fix, run related checks. QA repeats the original case and the reviewer checks a risky change. Keep results from different revisions apart. Do not rewrite a criterion to match the output. After two attempts with no new evidence, stop and explain what is needed.

## Verdict

Test priority is not defect severity. A blocker prevents release at any priority. High should be fixed first. Judge medium by impact. Suggestions create no work by themselves.

- **Ready** — required criteria, build, checks, smoke on the target platforms and due reviews are proven on the final revision, with no blocker.
- **Your decision** — all required proof exists and one optional risk remains. State its effect and your recommendation.
- **Not ready** — a requirement fails, a serious finding is open, or critical proof is missing or blocked. Say what closes it.

Report the revision, platforms, counts of passed, failed, blocked and not run, open findings, what was only simulated, and links to evidence. Never call a failed obligation an accepted risk.
