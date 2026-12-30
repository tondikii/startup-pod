# Delivery within the four phases

Use [DevOps](../roles/devops.md) for planning, preparation, authorized execution, verification and handoff. Agree on the desired outcome per component. Ongoing operations, monitoring and incident response are outside the default engagement.

## Before any potential publication

Inspect branch, push, merge, CI, preview and auto-deploy triggers **before the first action that could publish**. If an action could change a live service, publish a build, expose a preview or incur costs without matching authorization, hold that action and continue isolated local work. Never push as a test of an automatic release trigger. Keep secrets in a platform secret store. Document variable names only. Redact logs.

## Phase 3 · Prepare

DevOps owns pipeline configuration, packaging, start commands, environment, health checks and applicable domain/TLS setup. Backend owns health endpoint behavior and migrations. Frontend supplies public URLs and public configuration. Give QA a way to access the test build with isolated fixtures. Verify a clean build and startup in the available target runtime. Record actual commands, version and unavailable checks. Report each verified checklist item immediately through the [shared plan](plan.md).

## Phase 4 · Before the Final Gate

Check access, target, actual build version, capacity, configuration, migration compatibility, recovery and cost risk alongside QA and review. If access is missing, complete local work, name the specific permission or founder action needed and retain applicable QA evidence. Distinguish target readiness from application quality.

Present candidate, component, environment, public exposure, estimated costs, downtime, migration effects, required access and recovery options. Seek explicit authorization for the exact tested candidate and target. Quality approval alone grants no deployment authority. A changed build, new target or expanded exposure needs matching permission. Respect stricter user limits.

- **Release-ready only** — hand over the verified candidate, test results, limitations, example configuration without secrets, release and recovery instructions. Provide a package or PR only when requested and permitted. Stop without claiming it is live.
- **Preview or staging** — require explicit permission for that destination, separate test data, clear access boundaries and deactivation instructions. Never infer production permission.
- **Production** — require specific candidate and production target authorization. Check the approved recovery scope before starting.
- **Mobile** — separate building, internal distribution, store submission and confirmed public availability. Follow the existing pipeline and permissions for each action. The backend may ship separately.

## Phase 4 · Authorized target only

1. Recheck identity, permissions, target, health baseline and configuration. For risky migrations confirm backup and a viable data recovery path. Reverting code may leave changed schema or data. For a first release, plan containment without assuming a prior version. Hold if a prerequisite fails.
2. Apply the approved compatible order of migration and rollout for the tested artifact. DevOps verifies the version actually running, connectivity and service health. QA runs safe critical smoke with permitted data on that target.
3. On failed checks, halt expansion immediately. Recover only if safe and authorized, then recheck. If recovery needs a new decision, report actual impact and request that decision. Never infer success from a completed pipeline.
4. Report healthy, recovered, failed or unverified according to observed evidence. Include target URL or build, revision, check results, limitations, costs, sanitized log locations, recovery actions and how to redeploy, deactivate or restore as applicable. End with handoff.
