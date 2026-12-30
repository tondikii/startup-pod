# Museum guide · flow v1

[Scope](spec.md) · [Archive evidence](research.md). Anonymous mobile visit. Donations excluded.

| View | Entry and information in reading order | Actions |
|---|---|---|
| S1 Scanner | Launch, return or switch from S2. Camera status, aim instruction, viewfinder when active. | Start camera → browser permission prompt P1 if needed. Enter code → S2 at any time. Match → L1. |
| P1 Permission | Browser requests camera access. | Allow → S1 active. Deny or dismiss → S1 explains the issue and offers Enter code first. |
| S2 Code | S1 fallback or voluntary switch. Reason if relevant, label code instruction, input, inline feedback. | Look up → L1. Cancel or Back → S1 without prompting. |
| L1 Lookup | Inline state on S1 or S2. Show pending code and progress. Pause capture and duplicate submissions. | Success → S3. Cancel or Back restores source. Retry same code, rescan or edit on failure. |
| S3 Exhibit | L1 success. Title, label identifier, language choice, complete available text. | Switch language in place. Persistent Scan again → S1. Back → originating mode, retaining typed code. |

## Journey checks

- PF1 · Start camera → allow → aim → match → read → Scan again. Resume with existing grant. If unreadable, keep aiming guidance and code option visible. On revocation or missing camera offer S2 and explicit camera retry.
- PF2 · Deny → Enter code → submit → read → Back to edit or Scan again. Never automatically repeat a denied prompt. Block blank submissions with inline guidance. Preserve leading zeros. Unknown exhibit returns to source with correction guidance. Network failure offers Retry.
- Keep language for the visit. Flag missing translation and offer available text. If both texts are missing, show known title and code with Retry and return controls. Wrap long labels and keep final lines clear of controls.
- Stop camera outside scanning. On backgrounding interrupt lookup, preserve input and offer explicit resume. Ignore late permission or lookup results after navigation or cancellation. Back at root exits normally. Announce status changes and focus the destination heading or invalid field.

Paper walkthrough only. Confirm code format, language names and camera restart behavior before implementation.
