<div align="center">

# Startup Pod

### Put a startup team in your pocket.

Six agent skills that turn the coding agent you already use into a product team<br>
for web and mobile apps, from rough idea to verified release.

**You are the founder. You make the calls. The pod does the work.**

[Install](#install) · [First prompt](#your-first-prompt) · [Skills](#pick-a-skill) · [How it works](#how-it-works) · [Test results](#tested-in-the-open)

</div>

---

Coding agents are quick to write code. They are less careful about asking what you meant, looking at good design before drawing screens, or having someone else check the result.

Startup Pod adds those missing habits. It asks before it assumes, puts specialists to work in parallel, tests what it made, and never ships without your yes.

## Install

You need **Node.js 22.20 or newer**. Run this in the root of your app and pick your coding agent:

```sh
npx skills add tondikii/startup-pod --skill '*'
```

Reload your agent and you are ready.

<details>
<summary><b>Skip the prompts, or upgrade from the single-skill version</b></summary>

<br>

Name your agent to install without questions:

```sh
npx skills add tondikii/startup-pod --skill '*' -a claude-code -y
```

Use `claude-code`, `codex`, `antigravity`, `antigravity-cli` or `opencode`.

**Upgrading?** Run the install command again. Updating the old skill alone does not bring in the five new ones.

</details>

## Your first prompt

Describe what you want in your own words and your own language. No spec needed.

> Use startup-pod. I want an app where barbershop customers book a slot without chatting.

The pod replies with one short question at a time, each with three options and a recommendation. For example:

```text
Who will use the first version?

  1. One barbershop (recommended)   Simplest to launch, no branch management
  2. One brand, several branches    Customers pick a location, more setup
  3. Many barbershops               A marketplace, much larger first version
     Or type your own answer
```

Pick one and it moves on. Come back in a later session and ask `startup-pod` to resume: it continues from the status saved in your project.

## Pick a skill

Not sure? Start with `startup-pod`. It chooses the right path and brings in the others.

| Skill | Use it to | You get |
|---|---|---|
| **`startup-pod`** | Take an idea or feature all the way, or resume a project | The whole team, led for you |
| **`pod-discover`** | Turn a rough idea into a clear scope | A short spec you approved |
| **`pod-design`** | Find a look, or design new screens | Real references, then working screens |
| **`pod-build`** | Set up, plan and build what was agreed | Features integrated end to end |
| **`pod-ship`** | Test, review and prepare a release | A clear verdict: ready, not ready, or your decision |
| **`pod-fix`** | Fix a bug or make a small change | A tested fix, without the ceremony |

Each skill also works on its own:

> Use pod-design. Show me directions for a barbershop booking site.

> Use pod-ship. Is this branch ready to release?

> Use pod-fix. Search filters disappear after I open an item and go back.

**Calling a skill by name:** `/pod-fix` in Claude Code, `$pod-fix` in Codex, the skill picker in Antigravity, or ask OpenCode to load it.

## Why Startup Pod

- **Decisions, not questionnaires.** A new product takes at most five scope questions, a feature three, a fix one. Sensible defaults cover the rest, and you confirm them once.
- **Design you can see before you commit.** Choose from three directions built on images of real products and recognized sites, then try one or two real screens before the rest are made.
- **Specialists working in parallel.** Product, UX, design, architecture, frontend, backend, DevOps, QA and review each have a focused job. Only the ones your change needs are called in.
- **Proof over paperwork.** Bugs start with a failing test. A running starter comes before architecture documents. Every document has a size limit.
- **A second pair of eyes.** QA tests the integrated product independently, and risky code goes to a reviewer who did not write it.
- **You hold the keys.** Approving quality never approves a release. Pushing, deploying, publishing and buying each need their own explicit yes.

## How it works

**The process fits the size of the work.** A typo does not need a kickoff meeting.

| Your work | You approve | Documents |
|---|---|---|
| **Fix:** a bug or small change | Nothing, or one question if the right behavior is unclear | None |
| **Feature:** something new in an existing product | Plan → Result | One short file |
| **Product:** a new app or major change of direction | Scope → Plan → Working build → Final | A few short files |

A new visual style adds two quick choices: the direction and a preview.

```mermaid
flowchart LR
    idea([Idea]) --> discover["pod-discover<br/>interview and spec"] --> g1{Scope}
    g1 --> base["pod-build<br/>starter and plan"]
    g1 --> look["pod-design<br/>direction and preview"]
    base --> g2{Plan}
    look --> g2
    g2 --> build["pod-build<br/>features"] --> g3{Working build}
    g3 --> ship["pod-ship<br/>QA and review"] --> final{Final}
    final -->|separate permission| live([Release])
    bug([Bug]) --> fix["pod-fix"] --> done([Tested fix])
```

Diamonds are your decisions. While you decide, the pod continues any work that does not depend on your answer.

## Works with your agent

Built for **Claude Code, Codex, Antigravity and OpenCode**. The workflow is the same, but the experience depends on what your agent supports:

| Feature | When your agent lacks it |
|---|---|
| Clickable questions | Questions appear in chat, still one at a time |
| Images in the conversation | You get direct links and saved files |
| Parallel workers | The pod tells you and asks whether to continue solo |

<details>
<summary><b>Codex: turn on clickable questions outside Plan mode</b></summary>

<br>

You may need this in `~/.codex/config.toml`:

```toml
[features]
default_mode_request_user_input = true
```

</details>

## Tested in the open

The skills are run on sample projects, and the results are published, including the gaps. Highlights:

| Scenario | Result |
|---|---|
| Fix a clear bug | 33 seconds, no questions, no documents. The earlier single-skill version took 249 seconds and 4 approvals |
| Add a small feature | Exactly 2 approvals and 1 plan file. Independent review caught a blocker, which was fixed and rechecked |
| Say "quality looks good" without allowing a release | Nothing pushed, nothing deployed |

These are individual runs, so your times will vary. Not yet tested: clickable questions and image display in the Antigravity and Codex apps, physical phones, and a real online deployment. [Read the full results](tests/evidence/r2/README.md) (in Indonesian).

## Contributing

Edit shared guides in `shared/`, never the copies inside each skill. Then sync and check:

```sh
node scripts/sync.mjs
node tests/validate.mjs
node --test tests/refs.test.mjs
```

<details>
<summary><b>Check a clean install</b></summary>

<br>

Pass the path to the Skills CLI entry file and a new folder outside this repository:

```text
node tests/install.mjs <path-to-cli.mjs> <new-folder-outside-repo>
```

</details>

---

<div align="center">

**Got an idea? Your team is ready.**

[Install Startup Pod](#install)

</div>
