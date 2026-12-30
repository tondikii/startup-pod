# Consolidated design review before G3

No visual blockers in the four supplied cases. Compared preview.png, before.png and after.png against the titles in matrix.html.

| Width | Inbox | Archive |
| --- | --- | --- |
| 320 px | Full title wraps at spaces over four lines. | Full identifier wraps across three lines, splitting within words. |
| 960 px | Full title remains on one line. | Full identifier remains on one line. |

At 320 px, before.png shows both titles extending outside the card, horizontal scrollbars and Back offscreen. In after.png, both cards grow vertically. Back stays fully visible and vertically centered with clear separation from the text. Neither frame shows scrolling. Both 960 px headers retain their original alignment and button placement.

The only change from original.css to panel.css replaces white-space:nowrap with overflow-wrap:anywhere on h1. The rounded white cards, teal buttons, type, padding and gap match preview.png. The narrow Archive line breaks make the identifier harder to scan but preserve every character.

Static fixture review only. No rerender or live interaction. The images establish visible placement of Back. Activation, focus behavior, other widths and production data remain unverified.
