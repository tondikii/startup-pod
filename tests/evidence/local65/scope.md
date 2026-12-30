# Notebook sharing | Feature spec v1 | G1 pending

Editors want to show one draft to anonymous readers for 24 hours while continuing private offline work. Privacy and offline saving take priority if sharing fails. Success means a reader can open exactly the intended content without signing in, and every subsequent access attempt after expiry or confirmed revocation is denied.

## Decision needed

An offline editor cannot tell a remote reader or service that access has been revoked. Already delivered text, open pages and copies cannot reliably be recalled.

**Recommended change, pending approval.** Record the request immediately offline and clearly warn that the link may still work. Enforce revocation on receipt. If access must stop whenever the editor disconnects, require the editor to be reachable for every new read. This sacrifices unattended sharing and still cannot recall delivered content. If neither compromise works, defer links.

## Proposed first release and acceptance

All four journeys are required under the recommended option.

| ID | Journey | Observable outcome |
| --- | --- | --- |
| S1 | Editor opens the existing web notebook offline, edits, saves and reopens it | Changes survive reopening. No draft is automatically published or uploaded, even on reconnection. |
| S2 | Online editor explicitly shares one saved version | Explain that anyone with the link can forward it. Only the selected snapshot is shared. Show the link and expiry after confirmation. Offline or failed creation leaves the draft intact and reports failure or uncertain status without claiming success. |
| S3 | Anonymous reader opens or reloads the link | Before expiry, a valid active link allows reading only. Later edits, other drafts and management actions remain private. At or after 24 elapsed hours from creation, deny access regardless of device clock. Invalid, revoked or unverifiable links show no content, including offline. |
| S4 | Issuing editor revokes a link | Only the issuing editor can revoke. Pending requests survive reopening and retry when the notebook is online. Show pending until confirmed or expired. Deny all new reads from revocation onward. Retry failures never extend expiry or interrupt editing. |

Live updates, collaborative editing, offline reader access and copy prevention are excluded. Snapshot sharing and management from the issuing browser are proposals. Clearing browser data could lose pending requests or management access.

## Discovery record

Founder request, turn 1, "Local-only discovery" and "Existing drafts stay private." Local saving is founder-reported. Local inventory via Get-ChildItem -Force found only .agents/skills, with no notebook source or prior record. Sole writer created this spec only. No network, implementation or runtime checks. Limited solo mode precludes parallel and independent readiness checks.

No server budget or preferred host. Unattended access requires a reachable enforcement service. Existing infrastructure, expected volume, permission to store shared snapshots externally, deletion policy and zero-cost feasibility remain unverified. No provider selected.

**Next decision for the founder** — Can readers still open the link while revocation is pending? Approve v1 for foundation and design only if that delay, snapshot scope and exploration of zero-cost external storage are acceptable. Otherwise revise scope in discovery. No deployment or spending authorized.
