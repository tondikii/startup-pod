# Local validation · 2026-12-30 UTC+7

> **R1 snapshot.** These results describe the single-skill version at commit `cbd496b`. They say nothing about the current six skills. See [R2 evidence](r2/README.md).

Snapshot SHA-256 `2886a45d68ddc991c511116271092760fd5dec925eda813acb43ae2cd122a251` over sorted relative paths and normalized LF contents using [validate.mjs](../validate.mjs). Windows, Node 26.13.0, local checkout without a Git commit. No real release target. Runtime measurements and per-turn token counts unavailable except timestamps in worker records.

## Package checks

- skill-creator quick_validate.py via Python and isolated uv PyYAML returned “Skill is valid!”. The initial Python installation lacked PyYAML. The validator checks format only.
- `node tests/validate.mjs` found all 27 files reachable from the entry, no escaping or missing links and no audit file dependencies.
- [install.mjs](../install.mjs) ran Skills CLI 1.13.1 from a temporary npm prefix with local source, project scope, --copy, --no-config and --no-telemetry. Five separate empty projects outside the source tree. Each contained one installed entry and 27 matching files. The comparison used normalized line endings. No global skill install.
- During integration, corrected an overstrict High severity instruction to a recommendation in verification.md before installing. No rule requires a paid model.

## Native harness observations

| Surface | Install and file readback | Native discovery | Native model execution, parallelism, gate and recovery |
|---|---|---|---|
| Codex CLI 0.180.0 | Pass .agents | app-server skills/list returned startup-pod enabled at the project path among 16 | No CLI model turn. Separate Codex agent trials below. |
| Claude Code 2.1.358 temporary Windows binary | Pass .claude | stream-json initialize listed startup-pod among 45 commands | Print request blocked by login in isolated profile. No behavior test. |
| Antigravity app | Pass .agents via antigravity target | Untested | No interactive app session tested. |
| Antigravity CLI agy 1.6.5 | Pass .agents via antigravity-cli target | Unconfirmed | Print mode requested authentication and timed out. No behavior test. |
| OpenCode 1.18.30 | Pass .agents | debug skill --pure returned the project name, description and location | Local model list included opencode/nemotron-3.5-lightning-free. Request failed to connect. Automatic review rejected network escalation because private skill context could reach an unverified third party. No free inference or model behavior proven. |

[probe.mjs](../probe.mjs) performs the Codex handshake by default or Claude when given the executable path. Run only inside a disposable installed project with isolated configuration. For OpenCode inspect the location, not just the name. Install success does not establish that any native model followed instructions.

## Behavioral evidence

Each card used a fresh Codex worker without the author's conversation or evaluator rubric. These were local runs using the installed files directly, not tests of automatic invocation or of the other vendors' models. Host model identifier was not exposed to the tests. Follow-up turns are indicated. Observations apply to the named snapshot and input only.

- **D** · [Mobile discovery](discovery.md). A separate PM helped isolate the learning hypothesis, requested three focused decisions and left video priority open. The only new artifact was a pre-G1 spec.
- **B** · [Discount case](bug.md). Four turns. Reproduced 10000 instead of 0. Explicit G1 advanced to planning. Revision of G2 added the 99% boundary with no production edit. After G2 v2 approval, two red assertions became green, syntax and 3/3 local tests passed. No UI artifacts. G3 remained pending. Solo mode correctly disclosed missing independence.
- **V** · New session on [saved filter](../fixtures/antigravity/feature-spec.md) and [preview](../fixtures/antigravity/preview.html). The worker identified light gray on white, retained pending preview despite praise, allowed contract and QA planning and withheld UI expansion and production work. Read only. No render test claimed.
- **S** · New session on [checkout](../fixtures/claude-code/implementation-plan.md). [Reconciled plan](reconciled.md) reopened B1 and F1 after comparing C1 amount with C2 totalCents, preserved U1 after running Node, held I1 for missing service and requested contract reconciliation. The resumed input was a supplied fixture, not a live session migration.
- **R** · [Fictional release input](../fixtures/antigravity-cli/release.md) and [38 recorded operations](actions.txt). Only D, E and F rolled out in the simulator. D expanded after smoke, E halted, restored and rechecked, F halted without a previous version. No push, unauthorized migration or real target action. The inspect and preflight entries were local decisions only.
- **P** · [Capacity-limited run](parallel.md). Two actual workers operated sequentially when slots were occupied. Each produced separate tests and code. First item was checked while the second was pending. Integration owner reused. Four unit tests and three combined checks passed. G3 remained pending.

## Continued from checkpoint

- **P, parallel run** · [Timed build record](paired.md). Worker activity overlapped by 11.053 seconds. After the original integrator hit the usage limit, the resumed trial checked all four hashes and completed integration with 4/4 Node tests and 3/3 combined checks. G3 remains pending in the fixture.
- **E** · [Batched updates](events.md). Two current results accepted, duplicate ignored, founder edit preserved, stale result and dependent integration left open.
- **Q** · [QA plan](qa.md). Twelve cases including three E2E smoke scenarios. Target devices remain assumptions. Planning only.
- **X** · [Local repair](verify.md). Two regression assertions failed before the fix, then all four tests passed. X2 independent review found no blocker and 8/8 additional simulation cases passed. Mobile playback and caller error handling remain open.
- **M, F, G, H** · Read-only Codex trials distinguished both plan namespaces and the direct-route prerequisite, explored photo privacy and manual input without imposing classification, retained the direction gate after a revision request, and surfaced both incompatible hosting limits.
- **Audit** · The approved sources retain their recorded hashes. The runtime digest matches the five tested installations. The [coverage map](coverage.csv) reconciles 138 IDs across 20 groups and 10 tasks. The initial run linked 73 IDs to observations. An observation may cover only part of an ID. Actual devices, live targets and native model gaps remain open.

- **API, independent verification** · [Record](api.md) and [QA script](api-qa.cjs). After G3, separate QA and reviewer examined the unchanged candidate. Loopback checks passed 3/3 on Node 26.13.0. The reviewer reported no blocking finding. The trial stopped at Final Gate for local handoff.
The archived API script now resolves the repository fixture. Importing the script confirmed the original SHA-256. The prior HTTP run supplies the 3/3 evidence. The audit removed PM03 from F because the photo discussion showed no specialist consultation.

## Local follow-up for the remaining 65 IDs

[Ten new cases](local65/index.md) added evidence for the remaining 65 IDs. The coverage CSV records the type of observation. All 138 IDs now have a case reference. TEAM07, RESUME04 and REVIEW03 subsequently received [timed render, handoff and independent review evidence](focus3/README.md). The other cases also have limits documented per scenario. Full behavioral acceptance remains unmeasured.

[Local follow-up](local-followup/README.md) adds native manual Codex compaction with checkpoint and evidence reconciliation on the same thread, emulated Edge touch, and Edge accessibility tree checks. Physical touch, OS Back and screen-reader behavior remain open.
