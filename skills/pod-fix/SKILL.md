---
name: pod-fix
description: "Fix a bug or make a small change inside behavior that is already agreed, with a failing test first and a short proof at the end. Use for defects, regressions and small tweaks in an existing app. For a new capability or a changed requirement use startup-pod."
---

# Fix it, prove it, stop

Work alone and directly. No spec, plan, status file, gate or team. This file is all you need.

1. **Look.** Read the report, the code involved, its nearest tests and any stated rule. Note the user's uncommitted edits and leave them alone.
2. **Reproduce.** Write the smallest automated test that fails because of this bug, and see it fail for that reason. A setup error is not a reproduction. If there is no test runner, use the platform's built-in one or a runnable check. If you cannot reproduce it, say what you tried and what is missing instead of guessing a fix. For a purely visual or wording change, a before and after check replaces the test.
3. **Settle the right behavior.** If the code, tests, docs or report make it clear, go on without asking. If two reasonable results remain, ask **one** question through the host's question tool (`AskUserQuestion`, `ask_question`, `request_user_input` or `question`, or plain chat if there is none). Give three options, your recommendation first, one short sentence of consequence each, in the user's language. Wait for the answer before changing product code.
4. **Fix the cause** with the smallest change that covers every path to it. Check the other callers of what you touched. Leave unrelated cleanup out and mention it only if it matters.
5. **Check.** Run the new test, then the related tests, then the type check, lint or build the project uses when your change can affect them. For UI, look at the rendered result. Never loosen an assertion to pass.
6. **Get a second pair of eyes only for real risk:** access rights, money, stored data or migrations, concurrency, or a contract other modules use. Give one fresh worker the goal and the diff, not your reasoning. If the host has no workers, say the independent check was not done. A pure calculation with full boundary tests does not need this.

## When it is not a fix

Stop before building if the repair needs a changed requirement, agreed UX, data schema or cross-module contract. Say so in two sentences and offer to continue with [startup-pod](../startup-pod/SKILL.md) in its Feature lane. Keep the failing test.

## Limits

Commit only if asked or if the repository's rules say so, with only your own paths. Never push, merge, deploy, publish or touch live data without explicit permission for that exact action. Check whether a push would trigger a deployment before offering one.

## Report

At most eight lines, in the user's language: the cause, what changed and where, the test that failed and now passes, other checks run, anything unproven or risky. If work stops unfinished, add the next step so another session can continue.
