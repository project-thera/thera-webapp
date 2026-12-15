# Agent rules

This file is the rule for agents working here.

## Branch names

Name every branch in this repo with [Conventional Branch 1.1.0](https://conventionalbranch.org/). The specification is the source of truth.

### Name a branch

1. Choose one type from the list below. The type is the purpose of the branch, not the tool that opened it.
2. Write a description in lowercase `a-z`, digits, hyphens, and dots. Separate words with a single hyphen. Dots are for version numbers (`chore/upgrade-node-v20.11`).
3. The branch name is `<type>/<description>`.
4. The name is done when it matches the [1.1.0 grammar](https://conventionalbranch.org/): one type, a slash, then a description with no leading, trailing, or doubled hyphen or dot, and no uppercase, spaces, or underscores.

Trunk branches stay unprefixed: `main`, `master`, `develop`. This repo uses `main` and `develop`.

When the work has a ticket, put its id in the description in lowercase: `feature/issue-123-new-login`.

### Types

| Type | Use for |
| --- | --- |
| `feature/` or `feat/` | New behavior |
| `bugfix/` or `fix/` | A fix that is not urgent |
| `hotfix/` | An urgent fix |
| `release/` | Preparing a release, usually `release/v1.2.0` |
| `chore/` | Dependencies, tooling, docs, and other maintenance |
| `ai/`, `cursor/`, `copilot/`, `claude/`, `codex/` | A branch whose source is that agent |

Runtime and dependency upgrades are `chore/`. This branch is `chore/upgrade-runtime`.

This repo adds no types beyond the specification.

## Commits

Write every commit in [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). The specification is the source of truth.

The message is one line:

```
<type>[optional scope][!]: <description>
```

1. Use `feat` for new behavior, `fix` for a fix, and `chore` for dependencies, tooling, docs, and other maintenance.
2. Add a noun scope in parentheses when the description needs it: `fix(auth): reject expired tokens`.
3. Mark a breaking change with `!` before the colon: `feat(api)!: drop xml responses`.
4. Write the description as an imperative phrase.
5. The message is done when it is that single line. Put the summary and the test plan in the pull request, using `.github/PULL_REQUEST_TEMPLATE.md`.

Release Please on `main` reads these messages. `feat` bumps the minor version, `fix` bumps the patch version, and `!` bumps the major version. `chore` does not bump the version.
