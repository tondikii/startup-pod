# Startup Pod

**Run your own startup. The team comes with the install.**

You are the founder. You bring the idea, make the calls and approve the work. A product manager, designers, a lead engineer, frontend and backend engineers and QA take it from there, inside the coding agent you already use.

```sh
npx skills add tondikii/startup-pod --skill '*'
```

[Meet your team](#meet-your-team) · [Your life as the founder](#your-life-as-the-founder) · [Why it works](#why-it-works) · [Quick start](#quick-start) · [How it works](#how-it-works) · [The skills](#the-skills)

## Meet your team

| | Role | What they do for you |
|---|---|---|
| 👑 | **You, the founder** | Set the vision, choose the look, approve the work |
| 🧭 | **Team lead** | Your one contact. Runs the team and brings you only the decisions that matter |
| 📋 | **Product manager** | Challenges your idea and turns it into a clear first version |
| 🗺️ | **UX designer** | Maps every screen and the shortest path through your app |
| 🎨 | **UI designer** | Brings real references, colors and a preview you can click |
| 🏗️ | **Lead engineer** | Chooses the stack, sets up the project and plans the build |
| 💻 | **Frontend engineer** | Turns the design you approved into the real app |
| ⚙️ | **Backend engineer** | Builds the data, business rules and access control |
| ☁️ | **DevOps engineer** | Finds the right hosting, with the monthly cost, and prepares the release |
| 🔍 | **QA engineer** | Tries to break the product before your users do |
| 🧐 | **Code reviewer** | Reads risky code with fresh eyes |

They are AI roles, each with its own job and working rules. Only the people a job needs show up: a small bug gets one engineer, a new product gets the team.

## Your life as the founder

1. **You pitch the idea.** One or two sentences are enough.
2. **Your PM interviews you.** One question at a time, at most five for a new product, each with options and a recommendation.
3. **Your designers show you directions.** Pick one, pick the colors, then click through the preview.
4. **Your engineers build it.** Frontend and backend work side by side while you follow the progress.
5. **QA goes after it.** What breaks is repaired and tested again.
6. **You make the final call.** Nothing is released until you say so.

A question from your PM looks like this:

> **When a customer pays, what does the money count toward?**
>
> 1. **Their total debt (recommended):** just type the amount, fastest when the shop is busy.
> 2. **One specific purchase:** you see which purchase is unpaid, but must pick it at every payment.
> 3. **Their total, clearing the oldest first:** still fast and shows how old a debt is, but the app gets more complex.

## Why it works

- **You lead, not babysit.** Questions come with a recommendation, and the small stuff becomes sensible defaults that you confirm once.
- **You see it before it is built.** Engineers copy the preview you approved. Have your own references? Send them and they lead.
- **The people who build it are not the ones who judge it.** In [a full test run](tests/evidence/r2/native-claude.md), QA found a failure that the builders had missed, and it was fixed before the final report.
- **No paperwork pile.** Documents are short and exist only when a teammate needs them. A bug fix creates none.
- **Nothing goes live by surprise.** "Looks great" is not permission to publish. Pushing, deploying and buying each need their own yes.

## Quick start

1. **Install.** With Node.js 22.20 or newer, run the command above in your project folder, pick your agent, then reload it.
2. **Say what you want**, in your own language:

   > Use startup-pod. I want an app where barbershop customers book a slot without chatting.

3. **Lead.** Answer, choose and approve. Your team stops whenever a decision is yours.

Came back later? Say `Use startup-pod. Continue.` Your team picks up from the status saved in your project.

## How it works

The process fits the size of the work, so a small bug never goes through a big process.

| Your request | You approve | Documents |
|---|---|---|
| **Bug or small change** | Nothing. One question if the right behavior is unclear | None |
| **Feature** in an existing product | The plan, then the result | One short file |
| **New product** | Scope, plan, working build, final result | A few short files |

A new look adds the design choices: direction, colors and a preview of the first screens. `startup-pod` leads the whole journey and brings in the other skills.

```mermaid
flowchart TB
    ask(["Your request"])
    ask -->|bug or small change| fix1["<b>pod-fix</b><br/>Failing test first"]
    ask -->|feature| feat1["<b>startup-pod</b><br/>Settle the scope"]
    ask -->|new product| disc["<b>pod-discover</b><br/>Interview and spec"]

    fix1 -.->|unclear| fixq(["One question"]) --> fix2["Fix and check"]
    fix1 --> fix2 --> fixdone(["Tested fix"])
    fix1 -.->|bigger than a fix| feat1

    feat1 --> fplan["<b>pod-build</b><br/>One-file plan"] --> fq(["Plan?"])
    feat1 -.->|new screen or flow| fdes["<b>pod-design</b><br/>See it first"] --> fplan
    fq --> fbuild["<b>pod-build</b><br/>Backend + frontend"] --> fship["<b>pod-ship</b><br/>QA, review, repairs"] --> fr(["Result?"])

    disc --> g1(["Scope?"])
    g1 --> base["<b>pod-build</b><br/>Running starter,<br/>architecture, hosting"]
    g1 --> flow["<b>pod-design</b><br/>Screen flow"] --> cases["<b>pod-build</b><br/>Test cases"]
    g1 --> refs["<b>pod-design</b><br/>References"] --> dir(["Direction?<br/>Colors?"]) --> prev["Clickable preview"] --> pq(["Preview?"]) --> screens["Remaining screens,<br/>first one ported to the app"]
    base --> plan["<b>pod-build</b><br/>Task plan"]
    cases --> plan
    screens --> plan
    plan --> g2(["Plan?"]) --> build["<b>pod-build</b><br/>Backend + frontend"] --> g3(["Working build?"]) --> ship["<b>pod-ship</b><br/>QA, review, repairs"] --> final(["Final?"])

    fr --> rel(["Release?"])
    final --> rel
    rel -->|separate yes| live["<b>pod-ship</b><br/>Release"]

    classDef you fill:#2438a6,stroke:#2438a6,color:#ffffff
    class fixq,fq,fr,g1,dir,pq,g2,g3,final,rel you
```

*Blue steps are your decisions. Say no and the pod revises only that part, then asks again. Direction, colors and preview are skipped when your product already has a design system.*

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
