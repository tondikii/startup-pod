# Map the flow

Write `app-flow.md`, at most 180 lines, so designers, testers and engineers share one path. Hand it over as soon as the critical journeys are complete, because test planning waits for it.

Look at how two or three good products handle the same task, then choose the shortest clear path. Keep a confirmation only where a mistake is costly.

- **Structure** — areas, navigation, how each role enters.
- **Shared rules** — once for the whole product: loading, errors, retry, back, unsaved changes, sessions, and what happens when a slow answer arrives after the user has moved on.
- **On mobile** — tabs, stacks and sheets, what system back does, when each permission is asked and what a refusal leaves usable, offline and return after interruption, and entry from a notification or link when the product has them.
- **Screens and overlays** — one row each: ID, purpose, what must be visible in priority order, actions and where they lead. Add only the states that differ from the shared rules.
- **Critical flows** — numbered steps linked to the journey ID, with the decisions, refusals and recovery that matter.

Leave layout, type, color and motion to design. Do not repeat business rules, refer to their ID.

Example of a critical flow: customer, J1. Home → day and venue → open times with prices → summary → sign in if needed, keeping the choice → confirm. If the time was just taken, clear the choice, say so, reload and return focus to the times.

Walk every critical journey from each entry, including back, cancel, retry and a refused permission. Remove dead ends. Return a missing business rule to the main agent as a question with a recommended default. If a later change alters agreed behavior, name the affected IDs so tests and contracts follow.
