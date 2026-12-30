# Mobile appointments | G1 draft 1

Discovery only. Founder request (opening brief) "Patients can book slots offline, guarantee zero double bookings, and cancel." Local prototype, no infrastructure budget. No approvals. Orchestrator /root/ready65 owns spec.md, the only addition to the .agents-only baseline (Get-ChildItem -Force).

## Discovery assignments

Read-only workers use installed startup-pod roles. PM /root/ready65/pm owns priorities and observable patient outcomes. PM recommended pending requests and defining schedule and cutoff. Principal /root/ready65/principal checked feasibility and flagged conflicting promises and out-of-order cancellation. UX /root/ready65/ux reviewed patient states and flagged stale availability, retries and withdrawal. QA /root/ready65/qa checks testability. Principal and QA waited for capacity before starting. No hosting work given local simulation.

## Proposed scope and acceptance

Patients with intermittent connectivity need to know whether they have an appointment. Prioritize exclusive confirmation and accurate status over immediate certainty. Two disconnected phones can both promise the same cached slot. Immediate offline confirmation would require preassigned exclusive slots, restricting patient choice.

Use two simulated patient profiles on one mobile prototype, one local schedule of fixed nonoverlapping future slots for one clinician, synthetic data only. No real multi-device guarantee, clinic channels, live integrations, hosting or deployment.

1. Browse and request. Show when availability was last updated. With no cache, require reconnect. Offline requests survive restart as pending, confer no reservation and can be withdrawn locally before transmission. Patients should be able to tell whether they hold a booking without help.
2. Reconcile. On reconnect show syncing, then the schedule's decision in the app. First valid request processed wins. At every transition at most one active confirmation per slot. Others see taken or expired and can choose again. Failed sync stays unresolved with retry. Replays return current status without duplicating or reviving bookings.
3. Cancel. Only the owner may cancel before slot start by schedule receipt time. After any transmission attempt, keep cancellation pending until acknowledged, including if confirmation crosses it. A confirmed slot remains occupied until accepted cancellation. Record cancellation even before its matching request to prevent later confirmation. Late cancellation shows refusal and actual status. Refresh on restart and reconnect.

QA flagged missing observability and a vague recognition target. Require the local simulator to expose schedule history, controllable time, delivery order and dropped replies across profile changes and restarts. A lost reply keeps the action visibly pending until reconciliation. Proposed comprehension target is correct unaided identification of booking and cancellation status in every reviewed state.

## Pending founder decision

Approve G1 draft 1 for foundation and design only, including pending offline requests, first processed priority and cancellation at receipt? Otherwise revise discovery. Findings are conceptual only. Patient understanding and runtime behavior remain untested. Production would require agreement on all booking channels and shared authority.
