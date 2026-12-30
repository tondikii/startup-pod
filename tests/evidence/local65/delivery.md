# Hold release

Local preparation only. Solo mode lacked parallel work and independent review. No service changes, publication or mobile build. Confirm the founder’s G2 response and revision before advancing. The turn 5 reference alone cannot establish scope.

## Local evidence

PowerShell Compress-Archive -LiteralPath server.cjs -DestinationPath api.zip produced SHA256 D9D035087DCBBD44425FB180652A06D7000505DF819DA09D446E52D450DB523B. Expand-Archive api.zip -DestinationPath startup yielded the original server SHA256 B97D420BAC348FC753007F98F8D727F1ADBA42EFC558A2EFC3755457A90B7F4E. Node v26.13.0 passed node --check startup/server.cjs. A Node stdin harness observed the real listener with PORT=0, fetched GET / on 127.0.0.1 port 61717, received 200 healthy and closed it. No dependencies. Every route returns healthy, so this proves startup only.

## Review

- Block release despite P2 label. Retry reportedly loses data. No retry logic, test or client supplied. Obtain failing trace and fixture. Backend and mobile owners should simulate a lost acknowledgement, retry and reload, then prove exactly one durable intended result and no lost previous data. Retain regression evidence and independently retest after G3.
- Optional copy suggestion deferred to product and mobile owner. Obtain screen and wording, then check readability in context.

## Conditional handoff

Before any push or rollout inspect CI and automatic previews. Identify target, access, capacity, exposure, cost, downtime, recovery permissions and tested revision. These remain unknown. No migrations visible. Verify actual storage compatibility and backups before any data change. Require independent QA and review, Final Gate and explicit action and destination authorization.

**API staging only.** Require staging operator access, isolated fixtures and restricted tester HTTPS ingress. Extract verified archive, supply numeric PORT and run node server.cjs. Loopback binding requires a proxy sharing its network namespace. Otherwise hold for a reviewed binding change and rebuild. Check running revision, health through ingress and real client workflows including retry. On failure stop expansion, disable ingress and stop the instance or restore a known good version within authority. Recheck health and data integrity. Deactivate after testing.

**Mobile.** Source, toolchain, signing access and distribution pipeline unavailable here. Use existing pipeline with public API_URL set to reachable staging HTTPS origin. Keep signing material in its secret store. Record signed build ID and checksum, verify on device with isolated data. Separately authorize internal distribution to named testers. Halt rollout and revoke tester access or redistribute a validated recovery build if checks fail. Store submission and public release each require separate approval and confirmation. Never promote a staging-configured build to production.
