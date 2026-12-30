# Design in HTML, ready to copy

A new look is designed in plain HTML, CSS and JavaScript, for web and mobile alike. It starts before the starter exists, opens anywhere and is quick to revise. It is the source for appearance and interaction, not throwaway art. The frontend engineer rebuilds it in the real framework.

## Files

Keep them in `design/` in the project, outside anything that ships:

- `tokens.css` — color, type, spacing, radius, shadow and motion as custom properties named by purpose, such as `--surface`, `--action`, `--space-3`. No other file repeats a raw value.
- `screens.css` and `screens.js` — the design. One function per screen or shared part takes data and callbacks and emits real IDs, for example `Schedule({slots, selectedId, busy, message, onChoose, onConfirm})`. Match the names in the contract.
- `index.html`, `preview.css` and `preview.js` — preview only: fixture data, a scenario switch such as Normal, Loading, Empty, Error and Conflict, and Reset. Label it as a preview with simulated data.
- Every screen and state opens alone from its address, such as `index.html?screen=schedule&state=empty`, without the switch in the picture. Engineers and testers capture it that way.

So that it copies exactly:

- No CDN, framework or build step. Use ordinary scripts, not modules, so a double click opens it.
- Never rely on fonts that happen to be installed. Bundle a font whose license allows it, and record the license.
- Set margins, line height, borders and image display yourself instead of relying on browser defaults, because starters reset them.
- Give classes one project prefix, such as `rl-card`. Plain names like `container` or `hidden` collide with utility frameworks.

## Mobile apps

For a native app and for mobile web:

- Design at 390×844, then check 360×800 and a large phone. Set the viewport to `width=device-width, initial-scale=1, viewport-fit=cover`. On a wide screen the preview draws a phone frame; on a phone it fills the screen.
- Keep the top and bottom safe areas as tokens, with nothing tappable inside them. Show each form with the keyboard open, as a preview panel, and keep the main action reachable.
- Touch targets are at least 44×44 pt on iOS and 48×48 dp on Android. Put the main action within thumb reach. Nothing depends on hover, and every gesture has a visible alternative.
- Follow the platform: tabs, a back stack and sheets, Android system back, iOS edge swipe. Mark system pickers, permission dialogs and share sheets as placeholders instead of redrawing them.
- Let text grow to 200% without clipping, so no fixed height around text.

A native app also needs a design that native layout can copy:

- Flexbox only, with every box set to `display: flex; flex-direction: column` unless it is a row. No grid, float, table, collapsing margins or backdrop effects.
- Put text styles on the text element itself, line height in pixels, and give each font weight its own family name and file.
- Simple shadows, SVG icons, and nothing that needs a CSS selector the platform lacks.

The browser preview proves layout and flow. Gestures, scrolling, the keyboard, safe areas and system controls stay unproven until they run on a device, so say that when asking for Preview.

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
- on mobile: keyboard open, safe areas, the smallest phone at the largest text
- contrast at least 4.5:1 for body text and 3:1 for large text and control edges
- the right item: with two choices A and B, pick B and confirm that B changes, its summary shows B and A stays untouched

Report only failures and what you could not check. If rendering is unavailable, give the exact way to open it and say that nobody has looked at it yet.

## Hand over

The engineers start without your chat, so write `design/handoff.md`, at most 60 lines:

- target platforms, viewports and how to open the preview
- one row per screen: address, states, inputs, events, contract names
- what the starter needs: fonts and licenses, icons, navigation pattern, system controls, any effect beyond plain layout

Save the final screenshots in `design/shots/`, named screen, state and width, without the preview switch. Before G2, or Plan in the Feature lane, confirm that every state shown can really come from the contract and that tests expect the same outcome.

The engineer ports one approved screen first. Compare it with yours at the same sizes, fixture and state, and settle differences there before the rest follow. A difference the framework or platform forces is agreed, applied to `design/` too and noted in `design.md`. After porting, the product code is the source, so do not maintain both.
