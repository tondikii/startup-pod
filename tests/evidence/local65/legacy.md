# G2 audit — hold for revision

Founder message 8 as quoted in plan.md limits this repair to null display. Keep framework 4.2 and host-pinned runtime 20. Both are stable and compatible in the supplied offline snapshot. Runtime 22 is latest stable but blocked by the host pin. Compatibility with 4.2 on 22 is unknown. Exclude 23 RC. Framework 5 is latest stable but conflicts with the dashboard’s 4.x requirement and requires 22 and data migration. Consider it separately only after new scope approval, host support, compatibility checks, migration rehearsal and recovery planning. Live releases and actual installed versions remain unverified.

## Proposed corrections to plan.md

Reopen Z for missing proof. Z and B’s W depend on each other and both write view.js. Absorb B’s overlapping edit into Z. Replace C’s duplicate W with T and remove undefined Q. AC2 lacks coverage and no combined check exists.

- [ ] T · C owns renderer tests. After G2, reproduce the null failure on the baseline and confirm numeric zero displays as 0. Record actual output and rule out setup failure.
- [ ] Z · A alone edits view.js after T. Render the existing dash placeholder only for null. Preserve zero and other formatting. Pass both T cases.
- [ ] I · B integrates after T and Z. Check both values through the real dashboard, run relevant regression checks and build on one revision including local changes. Separate fixture results from real evidence before G3.

Only the exercise plan and skill were available. Before requesting explicit G2 approval of a revision, confirm paths, commands, dash glyph and existing UI conventions, show a representative fixture comparison, and record starter checks and gaps. No code or checks ran. G2 would authorize only the scoped repair.

## Separate coordination scenarios

For two features, verify the same base including uncommitted foundation work in separate worktrees. Give each distinct processes, ports, configuration, generated outputs and disposable databases or isolated schemas with separate migration histories and seeds. If one database must be shared, serialize migration, test and restore under one exclusive lock. One migration owner orders and reconciles both changes. One integrator tests consumers after each merge and checks clean install and upgrade from the common baseline on the combined revision.

Send the active store owner a minimal failing sequence and expected contract, for example “After a successful save, the subscriber receives nothing. Can you add and test a single save-completed event carrying the saved ID, emit none on failure, and return the contract revision and test evidence?” Continue consumer tests with a temporary adapter. Leave the store to its owner until explicit release and a fresh read. Verify the actual producer and consumer together before closing.

Solo planning provides no independent verification or parallel execution. For short contexts on inexpensive models, pass focused assignments with IDs, contract and revision pointers, write bounds and checks. Final-only delivery delays dependency notices until return. Have one writer validate each returned ID, prerequisites, revision, result and proof against the latest plan, update once and read back. Keep blocked or stale work open.
