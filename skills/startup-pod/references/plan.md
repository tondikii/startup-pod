# One technical checklist

During Phase 2 the Principal maps the approved scope to contracts, shared surfaces, project standards, integration order and evidence. Use the [plan template](../templates/implementation-plan.md) for a complex project. For a small change keep the checklist in the existing spec, architecture or issue tracker. Keep this one plan through Gate 3, including any deployment preparation. No agent copies, progress bars, duplicate summaries or repeated scope approval.

## Shape the work

- For a focused change go straight to assignments. For a large or complex scope group assignments by independently verifiable outcome. Drop a milestone heading if it just repeats the feature title. A milestone is proven by all its required checks. It has no parent checkbox and triggers no new gate, branch or agent.
- Give each assignment a module, owner, testable outcome and natural handoff. Split distinct risks, independent outputs and shared work that unblocks consumers. Combine steps with the same context, files and proof. Size by verification and total coordination cost, without file, line or response quotas.
- List shared inputs once. Give each separately acceptable result a Markdown checkbox, stable unique ID, action, observable behavior and passing evidence. Keep mechanical edits together. Separate red and green only when reproduction needs its own record. IDs survive reassignment.
- Distinguish prerequisites to **start** from prerequisites to **verify**. Name a producer once and reference its ID across milestones. For example, a direct route to a detail view can prove integration before search is wired. If that route disappears, record the real dependency and hold verification.
- Name one integration owner per boundary. Record local fixture checks separately from real integration checks, which can sit in the same assignment. Require combined checks on one revision before Gate 3.

## Before Gate 2

Trace each in-scope flow, acceptance criterion (AC) and risk to an owner and check. Walk dependencies from ready items to outcomes. Correct missing, duplicate, orphaned or circular IDs, inconsistent interface names, write overlaps, unreachable milestones and missing integration proof. Confirm paths and check commands against the actual project. Start unchecked except where existing evidence and prerequisites still hold.

After approval the Orchestrator reconciles the plan with the working tree and user edits. Assign instances, write areas and integration owners using [build rules](build.md). Confirm inputs, bounds, outcomes and pass conditions before dispatch. Engineers validate feasibility and manage local steps. Resolve mismatches directly between owners. Recall the Principal for unsettled cross-module decisions.

## Update on evidence

1. As soon as each item passes, send its ID, tested revision or identifiable snapshot, short result and evidence pointer to the Orchestrator. Notify waiting consumers immediately. A failed, blocked or unrun check stays open. A red reproduction alone cannot close the fix. Continue verifiable work, note the missing input and replan only affected items.
2. One writer, normally the Orchestrator, processes each event immediately and serially on the canonical plan. Read the latest version, require one matching ID, applicable revision, valid prerequisites and sufficient proof. Reject ambiguous or stale updates. Set the intended state explicitly, never toggle. Ignore duplicates. Patch only that entry, preserve concurrent edits and read back to verify. On drift reread and reconcile before retrying. Clear obsolete progress notes. A sole writer can update directly.
3. If workers only return on completion, use a supported progress channel or a coordinated helper with the same checks when needed. Never update independent worktree copies. Disclose any delay if live reporting is unavailable. No per-checkbox spawn, review, commit or context reset.
4. If proof breaks, reopen that item and any dependent checks invalidated by it, with the reason. Preserve valid local results when only integration failed. Reconcile against current evidence on [resume](state.md).
