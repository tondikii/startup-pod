# Ask the founder

Ask through the host's own question tool so the founder can click. Look at the tools you actually have.

| Host | Tool | Note |
|---|---|---|
| Claude Code | `AskUserQuestion` | Adds the free-text answer itself |
| Antigravity | `ask_question` | Adds the write-in itself, so never add an "Other" option |
| Codex | `request_user_input` | Outside Plan mode it may need `default_mode_request_user_input = true` under `[features]` in the Codex config. Mention this once and let the founder change it |
| OpenCode | `question` | Free text is always available |
| No tool, or it failed once | Plain chat | One question per message, options 1 to 3, then "or type your own answer". Keep to chat for the rest of the session |

## Decisions

- **One question per call, then wait.** Shape the next question from the answer. Never send a numbered questionnaire.
- Give exactly three options, or two when choosing a design direction, that lead to different products or results. Put your recommendation first and mark it as recommended. State each option's consequence in one short sentence.
- Use the founder's language and everyday words. No internal IDs, no role names, no unexplained jargon.
- Ask only when the answer changes what gets built and the project cannot tell you. Budget: Product 5, Feature 3, Fix 1. Turn everything else into a recommended default and confirm the defaults together, once.
- Workers never address the founder. They return the question, why it matters, three options and a recommendation.

## Confirmations

Ask one question that names the thing being approved, with the options **Yes** and **No**. Above it show at most ten lines: what was made, how to open it, what is unproven, what a yes unlocks.

If the answer is No with a typed reason, act on the reason. If it is No without one, ask what should change, offering your three likeliest guesses plus free text. Revise only that part and ask again. Confirmations and this follow-up do not use the budget.

An empty, dismissed, timed-out or automatically approved answer is not an answer. Ask again in chat.

Known host faults: Antigravity desktop on Windows 2.40.0 to 2.41.1 can lose the answer on submit when a global `PreToolUse` hook matches `*`. Antigravity CLI 1.5.32 hangs on questions when tool permission is `always-proceed`.
