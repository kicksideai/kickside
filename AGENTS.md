# Agent instructions

Instructions for AI coding agents (Claude Code, Codex and others) working in
this repository. People should start with [CONTRIBUTING.md](CONTRIBUTING.md).

KickSide is a Wippy application. `app/` composes the application and its web
interface, `core/` holds the foundation modules, and `platform/` holds the
application modules. Each module under `core/` and `platform/` is published to
the Wippy Hub on its own and has a `test/` application of its own.

## Toolchain

* The Wippy CLI. CI pins a version in `.github/workflows/ci.yml`
  (`setup-wippy` step). No Hub account or token is needed to install modules or
  run tests.
* Node.js 22 and npm, for module UIs and `app/`.
* Python 3 with PyYAML, for `tests/` and CI scripts.
* `jq` and Bash 4 or newer. macOS ships Bash 3.2, and harness scripts such as
  `platform/automation/test/run-tests.sh` fail on it with
  `extra_args[@]: unbound variable` unless `WIPPY_TEST_ARGS` is set (for
  example `WIPPY_TEST_ARGS=--silent`).
* PostgreSQL with pgvector, only for the `postgres` test profile.

## Commands

Run these from the repository root. `<module>` is a directory such as
`core/execution` or `platform/automation`; `<m>` is the UI name such as
`automation`, `app-main` or any `platform/<m>` with a `ui/` folder.

| Task | Command |
| --- | --- |
| Resolve a module's test dependencies (rewrites `test/wippy.lock`) | `make -C <module> lockrefresh` |
| Lint a module | `make -C <module> lint` |
| Test a module (SQLite) | `make -C <module> test` |
| Run test entries whose name matches | `cd <module>/test && wippy test <substring>` |
| Install, type-check, test and build a module UI | `make install MOD=<m>`, `make typecheck MOD=<m>`, `make test MOD=<m>`, `make build MOD=<m>` |
| Check generated facade CSS | `make facade-css-check` |
| CI module selection tests | `python3 -m unittest discover -s tests -p test_ci_matrix.py` |

The CI commands in `.github/module-matrix.json` are the reference for each
module and engine. Print them with:

```sh
jq -r '.include[] | select(.module=="platform/automation" and .engine=="sqlite") | .commands' .github/module-matrix.json
```

They set `TMPDIR` to `.scratch/`, lint and test with explicit SQLite or
PostgreSQL settings, and dry-run the publish. Some harness scripts, such as
`platform/automation/test/run-tests.sh`, always run the whole suite and ignore
name filters.
`tests/test_public_harnesses.py` expects `kicksideai/components`,
`kicksideai/converters` and `kicksideai/providers` checked out next to this
repository, as CI does.

`lockrefresh`, `wippy test` and `make ui-kit` can rewrite tracked
`test/wippy.lock`, `build-inputs/wippy.lock` and `ui/package-lock.json` files,
and runs leave untracked `wippy.lock.runtime.lock` files. Check `git status`
before committing and revert lock changes your change does not need.

## Conventions

* New source files, including `.md`, `.yml`, `.yaml`, `.lua`, `.ts`, `.vue`,
  `.py` and `.sh`, need an SPDX header in the first lines:
  `SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0`. The
  `legal-check` CI job fails without it.
* UI source changes and the regenerated served assets (`make build MOD=<m>`)
  go in the same change. Build through the Makefiles, not Vite directly.
* Persistence and migration changes must pass on SQLite and PostgreSQL.
* A change to npm dependencies must keep `THIRD_PARTY_NOTICES.md` in sync;
  `legal-check` compares them.
* Secrets stay out of Git. `pre-commit install` adds the gitleaks hook from
  `.pre-commit-config.yaml`; false positives go in `.gitleaks.toml`.

## Do not change unless a maintainer asks

* `.github/workflows/`, `.github/module-matrix.json`, `release-please-config.json`
  and the release scripts in `scripts/`.
* `THIRD_PARTY_NOTICES.md`, `LICENSE.md` and per-module `LICENSE` files.
* Committed `static/` bundles, except as output of a UI source change.

## Commits and pull requests

* Write each commit message and each pull request title in the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) format: `<type>[optional scope]: <description>`.
* Use one of these types: `feat`, `fix`, `perf`, `revert`, `docs`, `refactor`, `test`, `build`, `ci`, `chore`, `style`.
* Use the module directory name as the scope when the change is in one module. Example: `fix(<module>): keep the event order during replay`.
* For a breaking change, put `!` after the type or scope, or add a `BREAKING CHANGE:` footer.
* When you squash-merge a pull request, its title becomes the commit message. Keep the title in the same format.
* Put the commands you ran and their results in the PR description, including
  checks you could not run and why. Stage files by name.

## Releases

* [Release Please](https://github.com/googleapis/release-please) reads the commit messages on `main` to find the next version and to write the changelog. It opens one release pull request, and a merge of that pull request makes the tags and the GitHub releases.
* Do not change `CHANGELOG.md`, `version.txt`, or `.release-please-manifest.json` manually. Release Please changes them.

## License and CLA

* KickSide is source-available under the [KickSide Community License 1.0](LICENSE.md).
  It is not an OSI-approved open source license; do not describe the project
  as open source.
* Contributors outside the kicksideai organization must agree to the
  [KickSide Individual CLA](https://github.com/kicksideai/.github/blob/main/CLA.md)
  before a PR can merge. The CLA check comments on the PR with the exact text
  to post. An agent must not post that agreement for a person; the human
  contributor posts it.
