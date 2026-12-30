---
name: pod-design
description: "Design, extend, revise or audit the UI of a web or mobile app: user flow, two or three directions with real reference images, color palettes, then a clickable HTML preview engineers can copy exactly. Use for a new look, a redesign, screen flows or design inspiration. For a UI bug use pod-fix."
---

# Design the experience

Read [how to ask](references/shared/ask.md) and [approvals](references/shared/record.md) first, and [host notes](references/shared/hosts.md) before showing images. When working with others, follow [delegation rules](references/shared/team.md).

Start from the approved spec, the existing UI and any assets the founder supplied. Establish who uses it, on what device, where, how often, their main decision, what a mistake costs and the character of the product. Ask at most three questions, only for gaps that change the design. For a mobile product, take from the spec whether it is iOS, Android or both, and a native app or mobile web. If nothing says, that is one of the three questions, because it changes [what can be drawn](references/craft.md).

If the scope itself is unclear, use [pod-discover](../pod-discover/SKILL.md).

## Pick the job

- **New look or redesign** — follow the order below.
- **Existing design system** — reuse it and skip Direction, Colors and Preview. A control or state added to an existing screen needs only words in the plan. A whole new screen or flow is built inside the app on fixture data and shown with the plan. No separate HTML.
- **Revision** — change only what was asked. Decide whether the feedback concerns one spot, a shared style, the flow, the contract or a business rule, then update the affected screens and leave the rest.
- **Audit** — reproduce the current behavior first. List each finding as blocked task, friction or preference, with screen size, steps, evidence and correction. Change nothing unless asked.
- **Research only** — stop after the recommendation.

## Order of work

1. **Ask, then two tracks.** For an open look, first ask whether the founder has [references or an idea](references/research.md) of it, unless they already said. One worker maps the [flow](references/ux.md) right away. Another reads their references and gathers more for what is missing. Neither worker waits for the other.
2. **Direction.** Show two or three different directions with images, sources and one recommendation, or one direction when the founder's references already settle it. Stop there for screens. Flow, test planning and the starter continue.
3. **Colors.** Once the direction is chosen, offer three [color palettes](references/palette.md) on the same screen, with one recommended, unless the colors are already settled.
4. **Preview.** Build one to three representative screens as a clickable HTML, CSS and JavaScript preview following [craft](references/craft.md). It does not wait for the starter. Show it early and ask Yes or No. On No, revise only what the answer concerns.
5. **Expand.** After Yes, design the remaining screens and states the same way and inspect them all.
6. **Hand over.** Give the frontend engineer what [craft](references/craft.md) lists, answer their questions, and compare the ported screens with yours.

Tell the founder how to open the screens and what is still simulated. Product code belongs to [pod-build](../pod-build/SKILL.md).

Record in `design.md`, at most 80 lines: intent, chosen direction and what was mixed in, patterns to avoid, reference links with the idea taken from each, where tokens and screens live, component rules that are not obvious from the code, screens ready and open gaps.
