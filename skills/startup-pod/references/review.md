# Review by risk

## Every author, including the Principal

The Principal distills applicable repository rules, official stack practices and configured checks by area. Before handing off each task inspect the actual diff and file list for accidental edits, scope, AC, module boundaries, error handling, tests and regressions. Exercise real behavior when inputs exist. Run applicable automated format, lint, type, build and focused unit, component, API or contract checks. Iterate with the narrowest meaningful tests and expand to consumers when shared foundations change. Record commands and evidence. Distinguish passed, failed, blocked and unrun.

## Integrated UI before Gate 3

Frontend compares the integrated render with the approved preview. For low visual risk retain that evidence. For material visual risk such as long data, shared layout changes or motion, collect affected screens for one consolidated Design Engineer review near Gate 3 once states and data stabilize. Recheck the failing viewport and normal presentation after fixes. Avoid review per commit.

## Independent code review after Gate 3

Simple low-risk local copy, spacing or component changes can rely on author checks. For complex products or material risks assign a [reviewer](../roles/reviewer.md) independent of the authors in Phase 4. Review the combined changes once, expanding context for concrete risk. This choice does not waive QA.

## Feedback

Consolidate unique findings by owner. Include location, reproduction conditions, actual and expected behavior, impact and closure proof. Separate blockers from optional suggestions. Route repairs only to affected owners and avoid unrelated cleanup. Check affected consumers of shared fixes. Reopen only unresolved findings, following [verification](verification.md) for Phase 4.
