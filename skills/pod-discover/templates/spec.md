# Spec pattern

Follow the project's existing format if it has one. Leave out sections that do not apply. State each rule once, where it belongs, and refer to it by ID.

1. **Status block** at the top.
2. **Problem and people** — who has it, when, how they cope today, why this approach. Two or three users at most, by the job they need done.
3. **First version** — what is in, what waits, what is excluded, platforms. One or two success signals tied to the user's goal.
4. **Critical journeys** — `PF-1`: who, trigger, steps in intent, result, important branches. No screens or widgets.
5. **Rules** — `R-1`: capability, validation, who may do it, data kept and for how long, limits, what happens on failure, conflict or simultaneous use.
6. **Acceptance** — `AC-1` (`R-1`, `PF-1`): given, when, then, for success and for the failures that matter. Include what must stay true.
7. **Quality needs** — only those that change the design: speed, load, offline, privacy, accessibility, languages, compatibility.
8. **Defaults, assumptions and risks** — one line each. Mark defaults the founder has not chosen personally.

For a change to an existing product, begin with current behavior, what changes and what must keep working.
