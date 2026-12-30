# Release

DevOps prepares, releases and hands over. Ongoing operations are not included.

## Readiness

Alongside testing check access, target, actual version, configuration, capacity, migration compatibility, cost, backup and recovery. If access is missing, finish what is possible locally and name the exact step the founder must take. Application quality and target readiness are separate verdicts.

Ask with the candidate, target, who can see it, cost, downtime, data changes and way back. A changed build, another target or wider exposure needs a new yes. Staging permission does not cover production.

| Result wanted | Deliver |
|---|---|
| Release-ready | Tested candidate, example configuration without secrets, release and recovery steps. Do not call it live |
| Preview or staging | Separate data, limited access, how to switch it off |
| Production | Verified rollout as below |
| Mobile | Build, internal distribution, store submission and public availability are four separate steps and permissions |

## Rollout, only when authorized

1. Confirm candidate, target, permission and current health. Before a risky migration confirm a backup and a tested way to restore the data, because reverting code does not revert data. A first release has no earlier version, so plan how to take it offline.
2. Apply migration and rollout in the compatible order. Release the artifact that was tested.
3. Confirm the version actually running, connections and health. QA runs safe smoke checks with permitted data on the target.
4. If a check fails, stop expanding. Recover only when it is safe and authorized, then check again. Otherwise report the impact and ask.
5. Report healthy, recovered, failed or unverified from what you observed. A finished pipeline is not proof. Include the address, version, checks, cost, where logs are, and how to redeploy, restore or switch off.

After an interruption inspect the target before repeating anything.
