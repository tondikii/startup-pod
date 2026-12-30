Mobile simulated player. Approved G1 scope PF04 per founder turn 3. Turn 8 approved G2 design, contract and plan. Turn 14 approved G3 on candidate v1 for QA. No release requested. Project-local Node, no network.
AC503: When B becomes active while A is awaiting retry, B alone must be visible after A's retry finishes. Audio must continue. AC502: missing text must remain empty. Translation fallback is outside scope.
Plan: confirm AC503 and AC502. Independent QA reported that A overwrote B after retry in v1. Reviewer found no identity guard after awaiting retry. Owner FE handles player.cjs. Engineer test files *.test.cjs use node --test. Full mobile target unavailable. User research on interpretation not yet done.

## PF04 verification · local repair v2
Current request permits limited solo work only. No parallel or independent checks, network or release. FE restored existing behavior without contract changes.
Node v26.13.0, simulated player, SHA256 prefixes for player.cjs v1 9151E865B52B and v2 92CC9F1E286F. player.test.cjs EDE58A3BE881. On v1, node --test failed both stale reads (2/4 passed). On v2, node --check player.cjs passed and node --test passed 4/4.

- [x] FE-503 · QA and reviewer findings share one cause in select. Guard the final assignment by selection sequence. B survives late A retry, latest A survives A/B/A, active retry works and playing stays true in the simulation.
- [x] FE-502 · Missing text stays null after switching from populated content.
- [ ] QA-503 · Independent QA must repeat the original case and regressions on v2 and verify critical mobile playback on a target when available.
- [ ] REV-503 · Independent reviewer must inspect the v2 guard.

Release readiness remains blocked on independent evidence and mobile smoke. No release authorized.

## X2 · Independent follow-up on the archived simulation

Independent review of [v2](player-v2.cjs) at SHA-256 92CC9F1E286FE45AFDD02E14E490F7B2F9A8DB14233BD3060BCFA320CB7C5C6E closed REV-503 for the simulation. The sequence guard covers both read paths, including A/B/A. The reviewer found no blocker.

Independent QA on Node 26.13.0 passed 8/8 additional controlled promise cases. Both selections retried. A resolved or rejected while B was pending or after B returned text or null. B remained active with the expected content and the playing flag stayed true. QA-503 remains open for actual mobile playback. A failed second read propagates to the caller. Caller error handling remains unverified.
