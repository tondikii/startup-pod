---
name: pod-design
description: "Design the UI of a web or mobile app from real, award-level references shown as images, then a running preview of one or two screens before the rest. Use for a new look, a redesign, screen flows or design inspiration. For a UI bug use pod-fix."
---

# Design from real references

Read [how to ask](references/shared/ask.md) and [approvals](references/shared/record.md) first, and [host notes](references/shared/hosts.md) before showing images. When working with others, follow [delegation rules](references/shared/team.md).

Start from the approved spec. Without one, read the project and settle audience, core task and platform with at most three questions. If the scope itself is unclear, use [pod-discover](../pod-discover/SKILL.md).

If the product already has a design system, reuse it. Skip Direction and Preview. A control or state added to an existing screen needs only words in the plan. A whole new screen or flow is built inside the app on fixture data and shown with the plan. Never make a separate mockup file.

## Order of work

1. **Two tracks at once.** One worker maps the [flow](references/ux.md). Another gathers [visual references](references/research.md). Neither waits for the other.
2. **Direction.** Show three directions made of real images in the conversation and ask the founder to choose. Stop there for screens. Flow, test planning and the starter continue.
3. **Preview.** When the direction is chosen and the starter runs, build one or two core screens in the real framework following [craft](references/craft.md). Ask Yes or No. On No, revise only those screens.
4. **Expand.** After Yes, settle tokens and components, then build the remaining screens on fixture data and inspect them all.

Hand over the screens, the way to open them, `design.md` and what is still simulated. Feature logic belongs to [pod-build](../pod-build/SKILL.md).

Record in `design.md`, at most 80 lines: chosen direction and what was mixed in, reference links with the idea taken from each, tokens, component rules that are not obvious from the code.
