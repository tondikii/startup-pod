# Startup Pod — AI agent skill for software teams

Startup Pod is an agent skill for building web and mobile apps with a founder-led team of AI coding agents. It helps you turn an idea, feature request, or bug report into a scoped plan, working software, and independent QA. The founder controls scope, design decisions, and release authorization.

## Install with npx skills add

Run this in the root of the application you want to work on. Use Node.js 22.20 or newer for the current Skills CLI.

```sh
npx skills add tondikii/startup-pod --skill startup-pod
```

Select your coding agent when prompted. To install explicitly for Codex in the current project:

```sh
npx skills add tondikii/startup-pod --skill startup-pod -a codex -y
```

Reload your agent or start a fresh session. The install copies or links a Markdown skill and its supporting files. It has no app build step, service credentials, or required model. [Skills CLI reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)

| Coding agent | How to find or invoke the skill |
| --- | --- |
| Codex | Select or mention `$startup-pod` |
| Claude Code | Invoke `/startup-pod` |
| Antigravity app or CLI | Choose Startup Pod in the skill picker. CLI install targets are `antigravity` and `antigravity-cli`. |
| OpenCode | Ask OpenCode to load `startup-pod`. Use `opencode debug skill` to check discovery. |

## Try it on a project

**New app**

> Use startup-pod. I want to help local shops manage pickup orders on mobile. Start with discovery and help me decide what belongs in the first version.

**Feature or bug**

> Use startup-pod. Search filters disappear after I open an item and go back. Inspect the current behavior, agree on the expected result with me, and plan the fix.

**Resume an existing project**

> Use startup-pod. Resume from our active implementation plan, reconcile it with the working tree and saved test evidence, and tell me which decision is pending.

People can paste these prompts into their coding agent. Agents using this README should install into the target application, load [SKILL.md](skills/startup-pod/SKILL.md), then read the linked state and gate guides relative to that installed file. Reconcile the project's checkpoint before acting on an ongoing task.

## How Startup Pod works

| Phase | What happens | Founder decision |
| --- | --- | --- |
| 1. Discovery | Product management clarifies the problem, user flows, scope, and acceptance criteria. | Approve the scope and success criteria. |
| 2. Foundation and design | Engineering, UX, and QA prepare the technical foundation, an interactive preview when relevant, and a build and test plan. Visual direction and preview have their own reviews. | Approve the foundation and implementation plan. |
| 3. Implementation | Specialists work in parallel where dependencies and agent capacity allow. The orchestrator integrates the work and keeps one plan current. | Approve the integrated candidate for independent verification. |
| 4. Verification and release | QA and reviewers check the same candidate against the acceptance criteria. The team records evidence, gaps, and release readiness. | Decide whether the candidate meets the quality bar and separately authorize any release target. |

Startup Pod scales its documents and staffing to the work. A bug may need a short spec and checklist. A new app can draw on product management, UX design, frontend and backend engineering, QA, review, and DevOps. Shared checkpoints preserve decisions, permission boundaries, and valid test evidence across handoffs.

Delegation, permissions, and available tools depend on the host. If the host cannot run specialist workers, Startup Pod reports the limitation and asks you how to proceed. See the [local verification results and remaining gaps](tests/evidence/results.md).

## Maintainer checks

Run `node tests/validate.mjs` to verify the packaged skill and its relative references. Test clean project installs with `node tests/install.mjs <path-to-cli.mjs> <new-directory-outside-repo>`. For an offline install, copy the complete [skill directory](skills/startup-pod) into your agent's project skills directory.
