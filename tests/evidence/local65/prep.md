# Catalog API | G2 revision 1

Turn 1 scenario “G1 approved in turn 1” covers authenticated listing and validated order submission with shared IDs. Foundation only. Await founder G2 approval before implementation. Solo writer, no parallel work or independent signoff. No network or publication. API only, so no UX, visual gates or frontend. Baseline contained only .agents.

## Proposed contract v1

[contract.json](contract.json) defines routes, sample JSON, shared case-sensitive ID format and status codes. Both routes require a configured bearer token, checked before parsing. Fail closed if unset. Never log tokens. Return JSON { "error": "<code>" }. Refresh credentials after 401. List returns an array, possibly empty, with unique IDs and nonempty string names. Clients can order directly with a known ID. Accept only application/json objects with exactly the shown keys and a positive safe integer quantity. Fix syntax, media type or fields on 400, 415 or 422. Refresh stale IDs on 404. Issue a unique nonempty string orderId after persistence. No automatic replay after timeout or 500 because duplicates are possible.

## Runtime and evidence

One short-request Node process using native HTTP, ES modules and node:test avoids package installation and compilation. Proposed local storage is a seeded catalog and append-only order file with serialized writes. Check crash recovery before deployment. Prefer managed Node with one instance and durable disk for lower maintenance. If unavailable use one VPS with supervised Node, TLS proxy and backups, requiring patching. Zero incremental local cost. Online cost unknown pending compute, disk, backup and traffic quotes. Offline constraints leave latest stable version, host support and access unverified.

Node v26.13.0 on Windows. SHA256 prefixes for contract, starter and test respectively 57469BDF, BABDA3AE, 99F2C8A8. node --check starter.mjs passed. node starter.mjs constructed an unbound 501 placeholder. node --test starter.test.mjs passed 2/2. Fixtures only. No listener, DB, type or lint tool, integration or E2E run.

## Sole implementation checklist

After G2, solo engineer owns each module and integration. Use node --test for focused and combined evidence. Each starts with v1 unless specified.

- [ ] C shared.mjs exposes token guard, ID validation and catalog lookup. Prove missing config refusal and ID boundaries.
- [ ] L list.mjs maps fixtures to exact full and empty responses. Verify against C and S1 expectations.
- [ ] O order.mjs validates and persists. Verify with C against S2 and R2-R4 including no extra writes.
- [ ] I starter.mjs integrates after C,L,O. Verify both routes and R1 on one revision with local handler tests. Network permission required for real HTTP demo before G3.
- [ ] H Hosting assessment when access and network permitted. Verify runtime, region, limits, TLS, persistent disk, quotes and restore procedure against existing target before selecting it. No purchases or changes.

## Independent QA plan after G3

Automate actual local HTTP paths when authorized. Reset temporary storage per case, seed v1 data and use disposable credentials. Independent tester and network permission outstanding.

|ID|Priority and coverage|Action and observable result|
|---|---|---|
|S1|P0 smoke L|Authenticated list returns 200 with seeded item and exact ID|
|S2|P0 smoke O|Direct valid submission returns 201 and one matching stored order|
|R1|P0 auth I|Missing or wrong token on both yields 401 without data or writes|
|R2|P1 validation O|Wrong media, malformed JSON, extra or missing keys, script ID, 65 characters, zero, fractional or unsafe quantity give mapped errors without writes. Correct and retry once|
|R3|P1 state L/O|Empty catalog gives empty success and stale order 404. Seed 64-character ID and submit returned ID successfully|
|R4|P1 durability O|Concurrent requests get distinct IDs surviving restart. Inject write failure and check generic 500. Inspect records before retry after lost response|
