# Startup Pod

**Put a startup team in your pocket.**

Six skills that turn the coding agent you already use into a product team: discovery, design, engineering, QA and release for web and mobile apps. You are the founder. You click through short decisions, and the team does the rest.

## Install

With **Node.js 22.20 or newer**, run this in the root of your app and pick your coding agent.

```sh
npx skills add tondikii/startup-pod --skill '*'
```

Add `-a codex -y` (or `claude-code`, `antigravity`, `antigravity-cli`, `opencode`) to skip the prompts. Reload your agent afterwards.

**Already using the single-skill version?** Run the same command. Updating the old skill alone does not bring in the five new ones.

## The skills

| Skill | Use it to | Stops when |
|---|---|---|
| `startup-pod` | Take an idea or a feature all the way, or resume a project | You decide on each approval |
| `pod-discover` | Turn a rough idea into a short spec through a quick interview | You approve the scope |
| `pod-design` | Choose a look from real references, then click through an HTML preview that engineers copy exactly | You approve the screens |
| `pod-build` | Set up the project, plan it and build features in parallel | The feature works end to end |
| `pod-ship` | Test and review independently, then release if you allow it | You have a clear verdict |
| `pod-fix` | Fix a bug or make a small change, with proof | The fix is tested |

With smaller models, call a skill by name, because they may not pick one themselves: `/pod-fix` in Claude Code, `$pod-fix` in Codex, the skill picker in Antigravity, or ask OpenCode to load it.

## Try it

> Use startup-pod. I want an app where barbershop customers book a slot without chatting.

> Use pod-design. Show me directions for a barbershop booking site.

> Use pod-fix. Search filters disappear after I open an item and go back.

## What to expect

**The process fits the size of the work.**

| Work | Your approvals | Documents |
|---|---|---|
| Bug or small change | None, or one question if the right behavior is unclear | None |
| Feature in an existing product | Plan, Result | One short file |
| New product | Scope, foundation and plan, working build, final | Short files with fixed size limits |

A new look adds two choices, the direction and a preview of the first screens. Publishing, deploying or buying anything always needs its own permission.

**Questions you can click.** One question at a time with three options, a recommendation and room for your own answer. A new product needs at most five. The rest become defaults that you confirm once.

**References you can see.** You compare two or three directions, each with images from design galleries and live products, source links, the trade-off and a recommendation. If you already have references, send them: the designer reads them first, tells you what it will take from them and searches only for what is missing. After the direction, you pick from three color palettes shown on the same screen, with contrast checked and one recommended.

**A design that survives the build.** A new look is designed in plain HTML, CSS and JavaScript, so you can try it before the app exists. The frontend engineer ports it to your framework and compares both at the same screen sizes. Products with a design system are designed directly in the app.

**Proof over paperwork.** Bugs start with a failing test. A running starter comes before architecture documents. QA checks the integrated product independently.

```mermaid
flowchart LR
    idea([Idea]) --> discover["pod-discover"] --> g1{Scope}
    g1 --> base["pod-build<br/>starter and plan"]
    g1 --> look["pod-design<br/>direction and preview"]
    base --> g2{Plan}
    look --> g2
    g2 --> build["pod-build<br/>features"] --> g3{Working build}
    g3 --> ship["pod-ship<br/>QA and review"] --> final{Final}
    final -->|separate permission| live([Release])
    bug([Bug]) --> fix["pod-fix"] --> done([Tested fix])
```

## Depends on your agent

- **Clickable questions** use your agent's own question tool. Without one, questions appear in chat, still one at a time. In Codex outside Plan mode you may need `default_mode_request_user_input = true` under `[features]` in `~/.codex/config.toml`.
- **Images** show in agents that can draw them. A terminal gives you links and saved files instead.
- **Parallel work** needs an agent that can start workers. Without it, the pod says so and asks how to continue.

[What has been tested, and what has not](tests/evidence/r2/README.md), including [one product built from idea to final report](tests/evidence/r2/native-claude.md).

## Maintain

Shared guides live in `shared/` and are copied into each skill, so any skill also works when installed alone.

```sh
node scripts/sync.mjs
node tests/validate.mjs
node --test tests/refs.test.mjs
```

Check clean installs with the path to the Skills CLI entry file and a new folder outside this repository.

```text
node tests/install.mjs <path-to-cli.mjs> <new-folder-outside-repo>
```

## License

[MIT](LICENSE)
