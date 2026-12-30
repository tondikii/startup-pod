# Choose the colors

Run this after the direction is chosen and before the preview, so colors are judged on the layout they will live in.

**Skip it** when an established brand or design system fixes the colors, or the founder already chose them, by name or with "use the colors of this reference". Say which colors you took and go on. If the brand gives only one or two colors, keep them in every option and vary the rest.

## Build three options

Start from the product, not from fashion: who uses it, where and in what light, what the category already trains people to expect, the character the founder described and the chosen references.

Each palette names, with hex values:

- background, surface, main text, muted text and border
- the action color and the text on it
- success, warning, error and selected, each recognizable apart from the action color

One color leads and takes little of the screen. Neutrals carry the rest.

**The three must be clearly different:** another hue family for the action color, and a different character such as warm or cool, quiet or bold, light or dark ground. Three shades of one blue is one option. Offer a dark ground only when the place of use or the brand supports it.

## Check before showing

Compute the contrast ratios, never judge them by eye: at least 4.5:1 for text, and 3:1 for large text, icons, focus and control edges. Look at every state, and check that status still reads without color through words or shape. Fix a failing color or replace the palette.

## Show

Render the same key screen three times with identical layout and content, changing only the tokens. Include the main action, a selected item and at least one status. Label them original studies and display them as the [host notes](shared/hosts.md) describe. A row of swatches alone is not enough.

For each: a short name, the feeling, why it fits this product and its main trade-off. Put the **recommended** one first and give the reason in terms of the users and where they use the product.

Ask one question with the three palettes as options, plus free text for changes or mixing. This is a design choice, not an approval, and does not use the question budget. If they want none, ask what feels wrong and offer three new ones.

Put the chosen values in `tokens.css` as described in [craft](craft.md) and record the palette name in `design.md`.
