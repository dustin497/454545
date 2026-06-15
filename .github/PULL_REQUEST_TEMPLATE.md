## Summary

<!-- What changed and why -->

## Scope check

- [ ] Changes are **only** for SecretLayer (`apps/web`, `apps/api`, `packages/*`)
- [ ] No unrelated client sites, deploy folders, or experiments
- [ ] Experiments go in [SecretLayer-Lab](https://github.com/dustin497/SecretLayer-Lab) instead

## Verification

```bash
pnpm install
pnpm build
pnpm test
bash scripts/verify-repo-scope.sh
```

- [ ] All commands pass locally or in CI
