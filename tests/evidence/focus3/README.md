# Focus3 · localized header regression

Local Codex workers used the installed skill and a new [Phase 3 exercise](plan.md). The data is synthetic. Edge rendered four frames per capture. The browser reported the right edge of Back in each frame's CSS pixels. [Geometry checker](check.mjs) checks the archived JSON without launching Edge.

| Capture | Inbox 320 | Archive 320 | Both 960 | Successful capture time |
|---|---:|---:|---:|---:|
| [Approved sample](preview.png) | 290 | 290 | 930 | 1614 ms |
| [Localized baseline](before.png) | 699 | 516 | 930 | 916 ms |
| [Candidate](after.png) | 290 | 290 | 930 | 1491 ms |

- **TEAM07** · One FE owner addressed both failures in a single shared heading rule. The first preview attempt timed out. Its retry succeeded. The resumed worker reused baseline captures and ran one four-frame candidate capture. Timings cover individual completed browser calls. No token telemetry, full wall-time comparison or causal savings estimate is available.
- **RESUME04** · Worker /root/fe3 captured baseline hashes, a hypothesis and the next permitted action in the [pause record](paused.md). The same worker resumed via follow-up after write clearance, checked hashes, edited the shared CSS and produced the [handoff](resumed.md). A separate reviewer received the three images, original and candidate CSS, matrix and goal in a clean directory without author conclusions. The pause was deliberate. Automatic compaction and recovery after model loss remain untested.
- **REVIEW03** · FE compared the approved sample with both localized screens, then rechecked the affected and normal widths. One independent Design review covered both screens together after stabilization. [Review record](review.md). The fixture exposes layout only. Actual Back navigation and device interaction remain outside this exercise.

Run `node tests/evidence/focus3/check.mjs` from the checkout to inspect recorded geometry. For a fresh run use a disposable copy with Edge at the path in render.cjs. Use original.css as panel.css for preview and before, then restore the candidate panel.css for after. The baseline is expected to exit 1.

## Interactive Back and keyboard follow-up

The existing Reading list preview supplies a Back handler. Automated Edge DevTools input exercised the actual page at 320 and 960 CSS pixels. Tab reached the fixture selector, search field and matching title. Keyboard focus was visible on the title and Back. Enter opened the detail, Space returned to the list, and a separate mouse pass exercised Back. Both restored focus to the prior title and preserved the search query. See [script](interaction.cjs) and [record](interaction.log). Earlier geometry captures were not rerun.

The initial DevTools pipe and page navigation attempts timed out. The working test opened the fixture directly and connected through a loopback WebSocket. The 960px run brought its fresh page to the foreground before keyboard input. The existing visual matrix remains a layout fixture. Physical touch, assistive technology and OS-level Back remain open.

Native context compaction was not exercised. The available collaboration controls expose worker follow-up, with no compaction control. The CLI help check did not establish a local offline compaction path. Earlier same-worker checkpoint recovery remains the applicable evidence.
