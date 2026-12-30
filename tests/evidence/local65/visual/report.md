# Reading list · G2 review R1

Phase 2 ends here pending founder approval. The [spec](spec.md) records G1 at turn 2, ink on ivory at turn 6 and preview expansion at turn 9. R1 adds fixture screens to the approved heading and search field.

Open [index.html](index.html) locally. Search for garden, activate either title, then use Back to list. The query and results remain. Full-row buttons support tap and keyboard without hover. Try the Fixture menu on either screen. Retryable offers Retry, which simulates success. Missing offers no retry. Use Back from detail or reset the menu on the list. This supersedes the earlier all-errors-retry assumption.

## Evidence

R1 SHA-256 prefixes for index.html, fixtures.js and preview.js are C4F13233, 78C2DF23 and 8191DB38 respectively. Node 26.13.0 passed node --check on both scripts. In-memory Node callback checks with DOM stubs passed filtering, detail, retry recovery, missing without retry, retained search and zero matches.

Edge headless renders show readable wrapping in [list](mobile.png) at 510px and [detail](detail.png) at 800px. The initial 390px capture clipped the browser layout. A [350px content simulation](narrow.png) wrapped cleanly. Actual mobile width, touch, focus, screen readers and error-state layouts remain unverified. Solo work lacks parallel and independent review.

## Proposed build after G2

Keep native HTML and JavaScript with Node for checks. This matches the starter without dependencies, build tooling or added local cost. Hosting, source API and operating costs remain unresolved. No publication or live integration.

Fixture contract v1 takes mode, query and optional numeric ID. Ready returns items or one book with ID, title and optional author and note. Missing metadata uses fallback copy. Loading, Empty, Retryable and Missing carry no data.

- [ ] A1 Data owner confirms the source and maps list and detail responses to v1. Check empty, partial and distinct error outcomes.
- [ ] F1 Frontend connects PF1 search and list to A1. Verify matches, no results and recovery.
- [ ] F2 Frontend connects PF2 detail and Back to A1. Verify tap and keyboard access, retained search and focus with F1.
- [ ] I1 Frontend owns combined smoke checks after F1 and F2 on one revision before G3. Independent QA follows G3.

Does the founder approve R1 and this plan for scoped production work at G2?
