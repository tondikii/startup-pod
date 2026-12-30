# Build the screens

## Preview

Use the project's real framework and the running starter. Pick the one or two screens that carry the core task and the hardest layout. Make the main interaction work on fixture data. If the starter is late, prepare tokens, type and components. Use a throwaway page only when the framework cannot run here, and say what it does not prove, especially for native apps.

Aim for the quality of the chosen references: deliberate hierarchy, confident type, real spacing rhythm, one memorable idea. Avoid stock card grids, default component styling, decorative gradients and icons with no job. Take ideas from references, not their assets or text.

## Code that survives

Follow the project's conventions. Keep views apart from their data. Fixtures and simulated actions sit behind replaceable inputs, clearly named, so production code never falls back to them. Extract a component when it is really reused. Give controls accessible names.

## Look before you show

Render and inspect the result yourself. Check:

- a narrow phone, and a wide screen if supported
- long names, long translations, large numbers, missing images, empty and full lists
- loading, empty, error, refused and partly available states that apply
- clipping, overflow, overlap, alignment, reachability of controls, keyboard focus
- text contrast of the palette in use, at least 4.5:1 for body text and 3:1 for large text and control edges

Fix what you find and look again. Run the lint, type check and build that apply. Save screenshots of the final state. Report only failures and what you could not check.

Before G2, or Plan in the Feature lane, confirm that every state shown can really come from the contract, and that tests expect the same outcome. When real data arrives later, review only screens with a visual risk, together, once.
