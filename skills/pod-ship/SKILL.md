---
name: pod-ship
description: "Independently test and review a finished web or mobile change, fix what breaks agreed behavior, judge readiness, and release only when authorized. Use before shipping a feature, branch or app, or to prepare a deployment. For one known bug use pod-fix."
---

# Prove it, then ship if allowed

Read [approvals](references/shared/record.md) and [delegation rules](references/shared/team.md) first. Read [Git rules](references/shared/git.md) before any commit or push, and ask through [how to ask](references/shared/ask.md).

A product needs G3 before this step. For a feature it runs right after the build. When called on its own on a branch, take the goal from the request, diff, spec or pull request. Asking for verification is permission to test and repair locally, never to release.

1. **Pin the candidate:** revision or snapshot, configuration, platforms, criteria, cases. Everyone tests the same one.
2. **Check independently, at the same time,** as described in [verification](references/verification.md): [QA](roles/qa.md) on behavior, a [reviewer](roles/reviewer.md) on code when the risk calls for it, and target readiness from [release](references/release.md) when a release is planned.
3. **Repair** what breaks agreed behavior without asking, then recheck.
4. **Report and ask** for Final or Result. Lead with ready, not ready, or the one decision needed.
5. **Release** only with a separate explicit yes for this candidate, target and action, following [release](references/release.md). Without it, hand over the tested candidate and the instructions, and stop.
