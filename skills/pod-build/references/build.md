# Build loop

1. **Read** the assignment, contract, criteria, nearest code and tests. If something needed is missing, start what is possible with a fixture that matches the contract and say what you are waiting for.
2. **Test first where it pays.** For rules, calculations, state changes, boundaries and bugs, write the failing test, make it pass, tidy up. For styling, configuration and simple wiring, use a render, a start-up or a quick probe.
3. **Run narrow, then wide.** Repeat the focused test while working. Run consumers' tests when shared code changes. Run the full suite at integration, not after each edit.
4. **Check your own diff** before handing over: accidental files, scope, refused access, error handling, regressions. Report failed, blocked and unrun separately.
5. **Report each finished item at once** and tell anyone waiting for it.

## Shared code

Use the existing interface first. If it falls short, send its owner a failing example and continue behind a small adapter. One person registers shared routes and exports, one handles dependencies and migrations.

## Integrate early

As soon as both sides of a feature work, run them together without mocks, including one failure. Repeat when a remaining real consumer arrives. A feature is done only when its consumers work together.

Before G3 or Result run everything on one revision and list what is still simulated or unproven. Then show the real journey, not a document about it.
