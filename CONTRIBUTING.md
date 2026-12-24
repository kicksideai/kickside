# Contributing to KickSide

Follow the [organization contribution guide](https://github.com/kicksideai/.github/blob/main/CONTRIBUTING.md),
[Code of Conduct](https://github.com/kicksideai/.github/blob/main/CODE_OF_CONDUCT.md), and
[CLA](https://github.com/kicksideai/.github/blob/main/CLA.md). The CLA check on your pull
request explains how to sign. If you work through an AI coding agent, point it
at [AGENTS.md](AGENTS.md); it has the exact commands and conventions.

## Pick something to work on

Issues labeled [`good first issue`](https://github.com/kicksideai/kickside/labels/good%20first%20issue)
are small and self-contained. Issues labeled
[`agent-ready`](https://github.com/kicksideai/kickside/labels/agent-ready) name
the files to read, the change to make and the command that must pass, so a
coding agent can finish them with a person reviewing. Comment on the issue to
say you are taking it. For larger changes, start in
[Discussions](https://github.com/kicksideai/kickside/discussions).

## Development and testing

Install Wippy, Node.js 22, npm, Make, and Python 3 with PyYAML. Follow the
[run instructions](README.md#run). Read the
[developer handbook](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
and [testing guide](https://github.com/kicksideai/docs/blob/main/building-modules/testing.md).

From the repository root, run the targets of the module you changed, for
example:

```sh
make -C platform/automation lockrefresh lint test
make install MOD=automation
make typecheck MOD=automation
make test MOD=automation
make build MOD=automation
```

No Hub token is needed. `.github/module-matrix.json` lists the exact commands
CI runs for each module; [AGENTS.md](AGENTS.md) shows how to print them. Some
harness scripts need Bash 4 or newer; on macOS install a newer Bash or set
`WIPPY_TEST_ARGS`. `lockrefresh` rewrites `test/wippy.lock`; do not commit that
unless your change needs it.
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

## Response times

[PENDING JD/JOHN] Maintainers aim to reply to issues within 24 hours and review
PRs within 48 hours.
