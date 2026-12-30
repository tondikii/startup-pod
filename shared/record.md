# Lanes, approvals and status

## Lane

| Lane | Use when | Founder approvals |
|---|---|---|
| **Fix** | Restoring agreed behavior, or a small change inside it | None when the right behavior is clear, one question when it is not |
| **Feature** | A new capability in an existing product | Plan, then Result |
| **Product** | A new product or a major change of direction | G1 scope, G2 foundation and plan, G3 working build, Final |

Pick the lightest lane that fits and say which in one line. Move Fix up to Feature when the work changes a requirement, agreed UX, a data schema or a contract between modules.

New visual language adds two choices inside the design work, **Direction** and **Preview**. They hold only the screens that depend on them. Work in an established design system needs neither.

| Approval | Show | Unlocks |
|---|---|---|
| G1 | Problem, first-version scope, exclusions, defaults | Foundation and design |
| Direction | Two or three directions with real references, or one built on the founder's | One to three preview screens |
| Preview | Those screens clickable, simulated parts named | The remaining screens, and porting them |
| G2, or Plan | Screens, running starter, contracts, hosting and cost, task plan, open risks | Production feature code |
| G3 | The integrated product, acceptance results, remaining mocks | Independent verification |
| Final, or Result | Evidence for one exact revision, open risks, readiness | Handoff only |

## What counts as approval

An explicit yes from the founder to a named object at its current revision. Praise, silence, a checkmark, a file or an agent's summary is not one. Never ask for two approvals in one question. A yes to quality never allows a push, merge, publication, purchase, deployment or change to a live service. Each needs its own yes naming the candidate, target and action.

After a change, reopen only the approval it touches: scope goes to G1, agreed UX or architecture to G2 or Plan, a major rebuild to G3. Keep independent results. Repairs that restore agreed behavior need no new approval.

## Status block

Keep one block of at most 12 lines at the top of the active document: the spec first, then the plan once it exists, leaving a one-line pointer behind. Only the main agent writes it. The Fix lane needs one only when work stops unfinished.

    Lane and phase · waiting for · next permitted action
    Approved: object, commit or hash without this block, founder's words, date
    Not permitted yet
    Last evidence: command, result, revision
    Blocked: cause, who or what clears it

**Before asking for an approval or choice, write it under "waiting for"** with links to what you show, so a new session can ask it again. Also update at each answer, blocker, contract change and handoff. Leave out secrets, transcripts and history. Never store project state inside an installed skill.

## Resume

Compare the block with the real files, diff, user edits, tests and running workers before acting. Trust the project over the summary. Reopen items whose proof no longer holds, with the reason, and keep the rest. If an approval is missing, unclear or bound to an older revision, ask that same question again. After an interrupted release, inspect the target first and never replay a change from memory.
