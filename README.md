# Startup Pod

**Put a startup team in your pocket.**

Install `tondikii/startup-pod` with one command and lead a team of AI coding agents from your editor or terminal. Get product management, a technical lead, UX, frontend, backend, and QA for your web or mobile app, right in the coding agent you already use.

## Install and invoke

With **Node.js 22.20 or newer**, run this from the root of the app you want to work on and select your coding agent when prompted.

```sh
npx skills add tondikii/startup-pod --skill startup-pod
```

To select Codex and skip the prompts, use the agent and auto-confirm flags.

```sh
npx skills add tondikii/startup-pod --skill startup-pod -a codex -y
```

Reload your agent or start a fresh session. The installer copies or links the Markdown skill and its supporting files. Startup Pod requires no build step, service credentials, or specific model. [Skills CLI reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)

| Coding agent | How to find or invoke Startup Pod |
| --- | --- |
| Codex | Select or mention `$startup-pod`. |
| Claude Code | Invoke `/startup-pod`. |
| Antigravity app or CLI | Choose Startup Pod in the skill picker. CLI install targets are `antigravity` and `antigravity-cli`. |
| OpenCode | Ask OpenCode to load `startup-pod`. Run `opencode debug skill` to check discovery. |

## Why Startup Pod?

A coding chat can jump straight from a prompt to a patch. Startup Pod gives you a team workflow around the code.

- **Agree on what to build.** A product manager turns your idea or bug report into a scope you can approve and acceptance criteria the team can test.
- **Give specialists room to work.** The technical lead and UX start in parallel, with QA planning joining once the user flow is ready. Frontend and backend can build concurrently when dependencies and worker capacity allow.
- **Review the evidence before you ship.** Independent QA checks the integrated candidate against the agreed criteria. You decide whether it clears the quality bar and separately authorize any release.

## Try it on a project

Paste one of these prompts into your coding agent.

**New app**

> Use startup-pod. I want to help local shops manage pickup orders on mobile. Start with discovery and help me decide what belongs in the first version.

**Feature or bug**

> Use startup-pod. Search filters disappear after I open an item and go back. Inspect the current behavior, agree on the expected result with me, and plan the fix.

**Resume an existing project**

> Use startup-pod. Resume from our active implementation plan, reconcile it with the working tree and saved test evidence, and tell me which decision is pending.

## How Startup Pod works

You’re the founder. Each phase ends with a decision only you can make.

```mermaid
flowchart TD
    subgraph discovery["1. Discovery"]
        scope["PM defines scope and acceptance criteria"]
    end
    scope --> g1{"Founder reviews<br/>Scope and success criteria"}
    g1 -->|Approved| foundationStart

    subgraph foundation["2. Foundation & design"]
        foundationStart["Start technical and design work"]
        foundationStart --> lead["Technical lead<br/>Architecture and contracts"]
        foundationStart --> ux["UX<br/>User flows and interactive preview"]
        ux -->|Flows ready| qaPlan["QA<br/>Test planning"]
        lead --> plan["Foundation and build plan"]
        ux --> plan
        qaPlan --> plan
    end
    plan --> g2{"Founder reviews<br/>Foundation and build plan"}
    g2 -->|Approved| buildStart

    subgraph implementation["3. Implementation"]
        buildStart["Build in parallel where dependencies allow"]
        buildStart --> backend["Backend"]
        buildStart --> frontend["Frontend"]
        backend --> candidate["Integrated candidate"]
        frontend --> candidate
    end
    candidate --> g3{"Founder reviews<br/>Candidate for verification"}
    g3 -->|Approved| verify

    subgraph release["4. Verification & release"]
        verify["Independent QA and review<br/>Check the same candidate"]
    end
    verify --> g4{"Founder reviews<br/>Evidence and release readiness"}
    g4 -->|Explicit release authorization| ship["Release to the approved target"]
```

When design work is in scope, you also review the visual direction and try an interactive preview before approving the foundation and build plan. Any release requires your explicit authorization for the specific candidate, destination, and action.

**The work scales.** A small bug may need only a short spec and checklist. A new app can use the full product, design, engineering, and QA workflow, with independent review and DevOps where relevant. The four founder decisions apply at either scale.

**Shared checkpoints make work resumable.** The orchestrator keeps one plan current and records decisions, permission boundaries, and valid test evidence across handoffs. On resume, the pod checks the saved state against the working tree before moving forward.

## Skill and host details

From the target application, load the installed skill and follow its relative links to the state and gate guides. [Startup Pod skill](skills/startup-pod/SKILL.md)

Delegation, concurrency, tools, and permissions depend on your host. If it can’t spawn specialist workers, Startup Pod reports the limitation, pauses affected work, and asks you to switch hosts or explicitly choose limited solo operation. [Local verification results and remaining gaps](tests/evidence/results.md)

## Maintainer checks

Verify the packaged skill and its relative links.

```sh
node tests/validate.mjs
```

Test clean project installs by passing the path to the Skills CLI entry file and a new directory outside this repo.

```text
node tests/install.mjs <path-to-cli.mjs> <new-directory-outside-repo>
```

For an **offline install**, copy the complete skill directory into your agent’s project skills directory. [Skill directory](skills/startup-pod)
