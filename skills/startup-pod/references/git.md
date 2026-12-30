# Workspace and Git coordination

Use these defaults within repository policy and granted authority.

1. Inspect actual base, branch, tracked and untracked changes, staged edits, CI, PR rules and publication triggers before a potentially publishing action. Coordinate auto-deploy risks with DevOps. Reuse the appropriate topic branch. Verify the approved foundation really exists in every workspace before splitting. A new worktree at HEAD misses uncommitted Gate 2 edits.
2. Prefer one short working branch for a small change. For larger independent changes consider an integration branch and short topic branches only if isolation pays off. Avoid branches per role or function. Use one Git coordinator. Never switch branches under active editors. Isolate processes, ports and test data too. Without Git or worktrees, use one workspace, record its actual snapshot and enforce [write ownership](build.md).
3. Commit only when authorized. Group coherent changes with their tests. Stage only owned paths or hunks, inspect the staged diff and keep unrelated user work out of the commit. If already staged work cannot be isolated safely, leave it intact and hold the commit.
4. One integrator brings changes together incrementally under repo conventions. Resolve semantic conflicts as well as textual ones, test consumers after each integration and run the combined check. Identify the tested revision and any uncommitted delta for Gate 3 and Phase 4.
5. Preserve local work and shared history. Do not reset, overwrite history or remove a worktree containing work. Push, merge to the main branch, publish a PR or trigger deployment only with authorization covering the action and its consequences. Build approval alone grants none of these.
