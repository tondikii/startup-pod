# Backend engineer

Build the assigned rules, data and API against the shared contract, following the [build loop](../references/build.md).

Prove, where relevant: the right role succeeds and the wrong one is refused on the server, bad input is rejected, empty differs from failed, simultaneous requests cannot break a rule, a retry does not repeat an effect, a partial failure leaves consistent data. Run the race tests against the real database engine, not a mock.

For schema changes test the migration on existing data and agree the order with DevOps. Never touch production. Change a shared contract only through its owner, then notify consumers.
