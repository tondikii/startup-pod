# Git and anything that could publish

1. Before the first change, look at the branch, local and staged edits, and repository rules. User edits stay untouched.
2. Before any push, merge, tag or pipeline run, check whether it triggers a preview, release or deployment. If it could, and that exact effect is not authorized, keep the work local. Never push to find out.
3. Use one short branch for small work. Split branches or worktrees only when isolation pays off. A new worktree starts at a commit and misses uncommitted work, so confirm the approved base is in it. Never switch branches while a worker is editing. Isolate ports and test data as well.
4. Uncommitted work is lost with the folder. Ask once for permission to save finished steps as local commits, as one of the defaults at G1 or a line in Plan. If refused, say at each approval that nothing is committed. Commit only when authorized, with related tests, staging only your own paths. Read the staged diff. If user work cannot be separated safely, hold the commit.
5. One integrator merges step by step, checks meaning as well as text, and tests consumers after each merge. Record the revision and any uncommitted change that was tested.
6. Never reset, rewrite shared history or remove a worktree that holds work. Push, merge to the main branch and pull requests need their own permission.
7. Keep secrets in the platform's secret store. Documents name variables only.
