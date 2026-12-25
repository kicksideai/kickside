# Contributing to KickSide

Follow the [organization contribution guide](https://github.com/kicksideai/.github/blob/main/CONTRIBUTING.md),
[Code of Conduct](https://github.com/kicksideai/.github/blob/main/CODE_OF_CONDUCT.md), and
[CLA](https://github.com/kicksideai/.github/blob/main/CLA.md). The CLA check on your pull
request explains how to sign.

## Development and testing

Install Wippy, Node.js 22, npm, and Make. All repository scripts and checks are
pure Node.js (`.mjs`) and Lua (`0 .py` files). Follow the
[application quick start](README.md#quick-start). Read the
[canonical module handbook](https://github.com/kicksideai/docs/blob/main/building-modules/canonical-handbook.md),
[developer handbook](https://github.com/kicksideai/docs/blob/main/building-modules/index.md),
and [testing guide](https://github.com/kicksideai/docs/blob/main/building-modules/testing.md).

From the repository root, run contract, source-convention, and documentation checks:

```sh
node --test scripts/repo-contracts.test.mjs scripts/source-conventions.test.mjs
node --test app/test/documentation-sources.test.mjs
```

For a focused backend
change, run its module target, for example `make -C platform/automation test`.
Use the documented harness profiles for SQLite and PostgreSQL when persistence
or migrations change. Frontend source and generated served assets belong in the
same change; build through the checked-in Makefiles.

Release Please owns versions and release tags. Every tag in a release cohort
must point to the same commit. The release workflow checks out that commit for
both companion modules and the application. It builds each companion module,
prepares it with native `wippy pack --module`, then publishes
that exact file with `wippy publish --wapp`. Recovery must use the original tagged
source and the same Wippy build: pack metadata includes the builder's identity.
Existing versions are accepted only when their whole-file SHA-256 matches the
prepared artifact. Never replace an existing version or mix preparation commands
to resume a release.

### Secret scan before commit

Install the hook once per clone with [pre-commit](https://pre-commit.com):
`pre-commit install`. On each commit gitleaks scans the staged changes and
refuses a commit that carries a secret (an API key, a token, a password).
pre-commit builds gitleaks on the first commit, which takes about a minute once.

If gitleaks stops a commit, remove the secret and supply it through the
environment instead. A value that only looks like a secret, such as a test
fixture, goes into `.gitleaks.toml` as an exception for that file and that
value. A secret that already reached a commit is leaked: rotate it.

## Pull requests

Create a focused branch and submit a GitHub pull request to this repository.
Use a commit subject such as
`docs: clarify setup` or `fix: handle an empty result`. Explain the behavior and
validation in the PR; include relevant commands and outcomes. Maintainers review
and merge GitHub pull requests after the required checks and CLA confirmation.
