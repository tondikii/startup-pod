# Founder decisions

Use the [active record](state.md). At each boundary summarize results with links or a working preview, reasons, changes since last review, evidence gaps, risks and the specific decision requested. Ask explicitly for approval of the identified output and revision. Stop the transition until the founder explicitly approves it. Do not chain approvals in advance. Record the response before releasing dependents.

| Decision | Present | Unlocks |
|---|---|---|
| G1 | Problem, users, goals, priorities, critical journeys, scope and exclusions, rules, acceptance, constraints, assumptions, unresolved risks and readiness | Foundation and design only |
| Direction, for design work | Distinct curated options with accessible references, recommendation, rationale, visual character and palette choices | After founder selection and starter readiness, implement only one or two representative screens |
| Preview, for design work | Actual interactive sample, clearly marked simulation, feedback and revisions | Consolidate design system, expand approved UI with fixture data and inspect all relevant screens |
| G2 | Tryable UI where applicable, flow and error consistency, real vs simulated, stack and versions with rationale, target pairing and costs, starter checks, schemas, contracts, task plan, smoke coverage, risks and missing evidence | Production feature work within scope only |
| G3 | Real integrated demo and revision, AC status, engineer tests and build, technical changes, UI fidelity, remaining mocks, issues and risks | Independent verification only |
| Final | Candidate identity, evidence and release recommendation, target readiness, costs, exposure, access, downtime, migrations and recovery per [release](release.md) | Handoff only unless the founder explicitly authorizes this candidate, destination and action |

Direction and preview hold only visual dependents. Continue independent Principal and QA work in the current phase. Skip both for no UI impact. Neither replaces G2. A request to revise, praise without a clear decision, silence or permission to verify never advances the workflow. Revise the affected result, show the impact and resubmit. Keep valid independent work.

Route changed business promises to G1, changed approved UX or significant architecture to G2 (repeat affected visual decisions), and major implementation changes to G3. Suspend affected downstream approvals until reconciled. Routine fixes restoring agreed behavior use [verification](verification.md) without another founder review. Quality approval alone never authorizes publication, a purchase, infrastructure mutation or deployment.
