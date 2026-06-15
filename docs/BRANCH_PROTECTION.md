# Branch protection for SecretLayer production

Apply these in **GitHub → Settings → Branches → Add branch ruleset** (or classic protection) for `main`.

## Required status checks

Enable **Require status checks to pass** and select:

| Check | Workflow |
|-------|----------|
| `scope` | Repo Scope Guard |
| `safety` | Safety Gate |
| `verify` | Deploy → verify job |

## Pull requests

- **Require a pull request before merging**
- **Do not allow bypassing the above settings** (optional, recommended for solo dev too)

## Block force push

- Disable force pushes to `main`
- Disable branch deletion for `main`

## CODEOWNERS

`.github/CODEOWNERS` is set — enable **Require review from Code Owners** when you add collaborators.

## What this prevents

- Merging family-testing or other forbidden folders (repo-scope CI fails)
- Merging without build + test + safety scan
- Direct pushes that skip CI (when PR required)

## Sandbox work

Never merge experimental client sites here. Use [SecretLayer-Lab](https://github.com/dustin497/SecretLayer-Lab) (create with `bash scripts/publish-secretlayer-lab.sh`).
