# Contributing

## Branches and pull requests

- The current epic branch (`epic/<NAME>`, now `epic/BOSTON`) is the default and release branch.
  The TrueTime apps install this library from it. It is protected: changes land only through a
  pull request with one approval and passing checks.
- Branch from the epic branch. Maintainers use `feature/<TICKET>` or `<TICKET>`, e.g. `TTS-123`.
- Merge with a merge commit. Do not force-push the epic branch.
- Label emergency fixes `hotfix`. They still need a review and passing checks.

## Commit messages

- Imperative mood, capitalized, no trailing period, about 72 characters, e.g.
  `Add small button`.
- Add a body after a blank line when the change is not obvious: what changed and why, not how.
- The pull request title follows the same format.

## Checks

Every pull request to an `epic/**` branch or `main` runs these GitHub Actions jobs. All must pass.

| Job             | What it runs                                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ci-typescript` | `npm ci`, `npm run typecheck` and `npm run build` on Node 24                                                                                     |
| `ci-test`       | `vitest run`                                                                                                                                     |
| `ci-lint`       | `npm run lint` (ESLint) and `npm run format:check` (Prettier)                                                                                    |
| `ci-yaml`       | `yamllint` with `.yamllint.yml`                                                                                                                  |
| `ci-actionlint` | `actionlint` on the workflows                                                                                                                    |
| `sast-trivy`    | `trivy fs` dependency (dev dependencies included), misconfiguration and secret scan, severity HIGH and CRITICAL, baseline in `.trivyignore.yaml` |
| `sast-gitleaks` | `gitleaks` on the commits of the pull request                                                                                                    |

Run them locally before you push:

```bash
npm ci --ignore-scripts
npm run typecheck && npm run build && npx vitest run && npm run lint && npm run format:check
docker run --rm -v "$PWD:/repo" -w /repo aquasec/trivy:0.77.0 fs --scanners vuln,misconfig,secret --severity HIGH,CRITICAL --include-dev-deps --ignorefile .trivyignore.yaml --skip-dirs node_modules --skip-dirs dist .
docker run --rm -v "$PWD:/repo" -w /repo zricethezav/gitleaks:v8.30.1 git --log-opts="origin/epic/BOSTON..HEAD" /repo
```

## Content rules

- Never commit secrets: tokens, credentials, `.env` or `*.local` files.
- No internal links, customer names or environment details in code, docs, commit messages or pull
  request text.
- Update the Exports table in `README.md` when the public API changes.
