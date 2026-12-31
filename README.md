# Git Rebase & Merge Practice

Practised Git branching, rebasing, conflict resolution, and merging in a sample project.

## Concepts Covered

- **Rebase:** Replays commits onto another branch's latest commit to maintain linear history.
- **Conflict Resolution:** Identified and resolved conflicts using Git's conflict markers.
- **Fast-forward Merge:** Integrated a rebased feature branch into `main` without creating an additional merge commit.
- **Branch Management:** Created, switched, and deleted feature branches.
- **Commit History:** Inspected commit history using `git log --oneline --graph --all`.
- **Commit Dates:** Understood the difference between author date and committer date during rebasing.

## Commands Practised

```bash
git branch
git switch
git add .
git commit
git rebase main
git rebase --continue
git merge feature
git log --oneline --graph --all
git branch -d feature
git push origin main
```

## Key Takeaway

Rebase rewrites commit history by replaying commits onto a new base, whereas merge integrates branch histories. Rebasing helps maintain a linear commit history, while merging brings completed feature work into the target branch.