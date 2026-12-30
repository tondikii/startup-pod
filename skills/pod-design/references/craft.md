# Design in HTML, ready to copy

A new look is designed in plain HTML, CSS and JavaScript, for web and mobile alike. It starts before the starter exists, opens anywhere and is quick to revise. It is the source for appearance and interaction, not throwaway art. The frontend engineer rebuilds it in the real framework.

## Files

Keep them in `design/` in the project, outside anything that ships:

- `tokens.css` — color, type, spacing, radius, shadow and motion as custom properties named by purpose, such as `--surface`, `--action`, `--space-3`. No other file repeats a raw value.
- `screens.css` and `screens.js` — the design. One function per screen or shared part takes data and callbacks and emits real IDs, for example `Schedule({slots, selectedId, busy, message, onChoose, onConfirm})`. Match the names in the contract.
- `index.html`, `preview.css` and `preview.js` — preview only: fixture data, a scenario switch such as Normal, Loading, Empty, Error and Conflict, and Reset. Label it as a preview with simulated data.

So that it copies exactly:

- No CDN, framework or build step. Use ordinary scripts, not modules, so a double click opens it.
- Never rely on fonts that happen to be installed. Bundle a font whose license allows it, and record the license.
- Set margins, line height, borders and image display yourself instead of relying on browser defaults, because starters reset them.
- Give classes one project prefix, such as `rl-card`. Plain names like `container` or `hidden` collide with utility frameworks.
- For native apps, design at phone size with fonts, shadows and layouts the platform can draw. Avoid hover, CSS grid and backdrop effects. Say that gestures, keyboard, safe areas and system controls are unproven until they run on a device.

## Make it good

Work at actual size on the hardest screens of the core task.

- **First glance.** The main object, the fact that sets it apart and the next action read in that order. Keep price with duration and commitment. Put secondary details at lower emphasis.
- **Type and space.** Confident scale, readable line length, tabular figures for comparison, spacing from one rhythm. Group by proximity before adding borders.
- **Color.** Reserve the accent for meaningful actions. Separate status from selection by shape and words as well.
- **Character.** One memorable idea from the chosen direction, carried by original art, type or layout. Avoid stock card grids, default styling, decorative gradients and icons with no job. Take ideas from references, not their assets or text.
- **Motion** explains where something came from or what changed, keeps focus and respects reduced motion.

Promote a value to a token, or markup to a shared part, when the same intent repeats.

## Look before you show

Render it, operate it and fix what you find, then look at the same states again:

- phone, just before and after each layout change, and desktop if supported
- long names, long translations, large numbers, missing images, empty and full lists
- loading, empty, error, refused, offline, conflict and retry where they apply
- clipping, overflow, alignment, hidden sticky actions, layout jumps
- keyboard only, visible focus, focus after an error, touch targets, enlarged text
- contrast at least 4.5:1 for body text and 3:1 for large text and control edges
- the right item: with two choices A and B, pick B and confirm that B changes, its summary shows B and A stays untouched

Report only failures and what you could not check. If rendering is unavailable, give the exact way to open it and say that nobody has looked at it yet.

## Hand over

Give the frontend engineer the `design/` folder, how to open it, a list of screens with their states, inputs and events, and final screenshots with the viewport and fixture used for each. Before G2, or Plan in the Feature lane, confirm that every state shown can really come from the contract and that tests expect the same outcome.

The engineer ports one approved screen first. Compare it with yours at the same sizes, fixture and state, and settle differences there before the rest follow. A difference the framework or platform forces is agreed, applied to `design/` too and noted in `design.md`. After porting, the product code is the source, so do not maintain both.
