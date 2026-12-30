# Startup Pod

**Put a startup team in your pocket.**

You have the idea. Startup Pod gives the coding agent you already use the rest of the team: product, design, engineering, QA and release for web and mobile apps. You make the founder's decisions. The pod does the work and shows you proof.

```sh
npx skills add tondikii/startup-pod --skill '*'
```

[Quick start](#quick-start) · [Why use it](#why-use-it) · [How it works](#how-it-works) · [The skills](#the-skills) · [Supported agents](#supported-agents)

![Three phone screens of a debt book app: customers with their balances, one customer's history, and a form to record a new debt](assets/debt-book.png)

*A debt book for a small neighborhood shop, built by the pod in a test run from a short request. It took two interview questions, a handful of approvals, about 42 minutes and US$7 of model usage. Names and amounts are sample data. [Read the full report](tests/evidence/r2/native-claude.md) (in Indonesian).*

## Quick start

1. **Install.** With Node.js 22.20 or newer, run the command above in your project folder, pick your agent, then reload it.
2. **Say what you want**, in your own language:

   > Use startup-pod. I want an app where barbershop customers book a slot without chatting.

3. **Answer and approve.** The pod asks one question at a time and stops whenever a decision is yours.

Came back later? Say `Use startup-pod. Continue.` It picks up from the status saved in your project.

## Why use it

- **You decide, it does the rest.** Every question has clear options, a recommendation and room for your own answer. A new product needs at most five. The rest become sensible defaults that you confirm once.
- **You see the design before the code.** Compare directions built on real references, pick a color palette, then click through a working preview. Engineers copy the preview you approved. Have your own references? Send them and they lead.
- **It works like a team.** Design and engineering run side by side, and backend and frontend build in parallel.
- **Someone else checks the work.** Bugs start with a failing test. Finished features go to a separate QA that did not write the code. In the test run above, QA found a failure that the builders had missed, and it was fixed before the final report.
- **No paperwork pile.** Documents are short, have fixed size limits and exist only when the next person needs them. A bug fix creates none.
- **Nothing goes live by surprise.** "Looks great" is not permission to publish. Pushing, deploying and buying each need their own yes.

## How it works

The process fits the size of the work, so a small bug never goes through a big process.

| Your request | You approve | Documents |
|---|---|---|
| **Bug or small change** | Nothing. One question if the right behavior is unclear | None |
| **Feature** in an existing product | The plan, then the result | One short file |
| **New product** | Scope, plan, working build, final result | A few short files |

A new look adds two choices: the design direction and a preview of the first screens.

```mermaid
%%{init: {"themeVariables": {"fontSize": "24px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 20, "padding": 8}}}%%
flowchart LR
    discover["Discover"] --> g1(["Scope?"])
    g1 --> base["Starter<br/>and plan"] --> g2(["Plan?"])
    g1 --> look["Design<br/>preview"] --> g2
    g2 --> build["Build"] --> g3(["Works?"])
    g3 --> ship["QA and<br/>review"] --> final(["Final?"])
    final --> live["Release, if<br/>you allow it"]
    classDef you fill:#2438a6,stroke:#2438a6,color:#ffffff
    class g1,g2,g3,final you
```

*Blue steps are your decisions.*

**A question looks like this**, translated from the test run:

> **When a customer pays, what does the money count toward?**
>
> 1. **Their total debt (recommended):** just type the amount, fastest when the shop is busy.
> 2. **One specific purchase:** you see which purchase is unpaid, but must pick it at every payment.
> 3. **Their total, clearing the oldest first:** still fast and shows how old a debt is, but the app gets more complex.
>
> Reply with a number, or type your own answer.

## The skills

Start with `startup-pod` when you are unsure. It brings in the others when they are needed. You can also call one directly:

| Skill | What you get | Try saying |
|---|---|---|
| **`startup-pod`** | An idea or feature taken all the way, or a project resumed | *Use startup-pod. Add favorites to my recipe app.* |
| **`pod-discover`** | A rough idea turned into a short, clear spec | *Use pod-discover. I want to help students split rent.* |
| **`pod-design`** | Directions, palettes, a clickable preview or a UI audit | *Use pod-design. Show me directions for a barbershop booking site.* |
| **`pod-build`** | Agreed scope planned, built and integrated | *Use pod-build. Build the scope in docs/spec.md.* |
| **`pod-ship`** | Independent testing, a clear verdict, and release if you allow it | *Use pod-ship. Is this branch ready to release?* |
| **`pod-fix`** | A bug fixed and proven with a test | *Use pod-fix. Search filters disappear when I go back.* |

## Supported agents

| Agent | Install without prompts, add | Call a skill |
|---|---|---|
| Claude Code | `-a claude-code -y` | `/startup-pod` |
| Codex | `-a codex -y` | `$startup-pod` |
| Antigravity | `-a antigravity -y` or `-a antigravity-cli -y` | Skill picker |
| OpenCode | `-a opencode -y` | Ask it to load `startup-pod` |

Installation is checked on all of them. The full journey from idea to final report has been run in Claude Code only. A real deployment and native apps on a device are not tested yet. [See what was tested](tests/evidence/r2/README.md) (in Indonesian).

**Good to know**

- **Use a capable model** for new products. Smaller models may not pick a skill on their own, so call it by name.
- **Clickable questions and images** depend on your agent. Without them you get questions in chat, and links or saved files for images.
- **Clickable questions in Codex** may need `default_mode_request_user_input = true` under `[features]` in `~/.codex/config.toml`.
- **Parallel work** needs an agent that can start workers. Without one, the pod tells you and asks how to continue.
- **Upgrading from the single-skill version?** Run the install command again to get all six.

## Contributing

Edit shared guides in `shared/`, never their copies inside each skill. Then run:

```sh
node scripts/sync.mjs
node tests/validate.mjs
node --test tests/refs.test.mjs
```

To check clean installs, pass the Skills CLI entry file and a new folder outside this repository:

```text
node tests/install.mjs <path-to-cli.mjs> <new-folder-outside-repo>
```

## License

[MIT](LICENSE)
