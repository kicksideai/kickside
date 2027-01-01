# Changelog

## [0.2.17](https://github.com/kicksideai/kickside/compare/execution-v0.2.16...execution-v0.2.17) (2027-01-01)


### Bug Fixes

* **security,users:** role and module changes apply live and end no token or sign-in ([#1667](https://github.com/kicksideai/kickside/issues/1667)) ([bbdfd73](https://github.com/kicksideai/kickside/commit/bbdfd73b813065994c02e8764b7d0cd58e9c9d51))

## [0.2.16](https://github.com/kicksideai/kickside/compare/execution-v0.2.15...execution-v0.2.16) (2026-12-31)


### Bug Fixes

* **security:** apply permission changes live without ending sign-ins ([#1683](https://github.com/kicksideai/kickside/issues/1683)) ([dfc5afd](https://github.com/kicksideai/kickside/commit/dfc5afd84c30dbfb806c3c3f1b3f39cc34547454))

## [0.2.15](https://github.com/kicksideai/kickside/compare/execution-v0.2.14...execution-v0.2.15) (2026-12-24)


### Bug Fixes

* **execution,automation,contract:** a passing fault in loading an account's groups no longer stops its automations ([#1470](https://github.com/kicksideai/kickside/issues/1470)) ([450623f](https://github.com/kicksideai/kickside/commit/450623f066d56c4f08a200a576f6152fd79f1cba))

## [0.2.14](https://github.com/kicksideai/kickside/compare/execution-v0.2.13...execution-v0.2.14) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.13](https://github.com/kicksideai/kickside/compare/execution-v0.2.12...execution-v0.2.13) (2026-12-08)


### Bug Fixes

* restore green main for the workload identity release ([#1109](https://github.com/kicksideai/kickside/issues/1109)) ([eb3358c](https://github.com/kicksideai/kickside/commit/eb3358ce8675843bc974c10062026d8bbeece787))
* unblock legacy workload migrations and Automation CI ([#1112](https://github.com/kicksideai/kickside/issues/1112)) ([8f8137b](https://github.com/kicksideai/kickside/commit/8f8137bff20a3dd2dacf93cab4e17d4af3971fe4))

## [0.2.12](https://github.com/kicksideai/kickside/compare/execution-v0.2.11...execution-v0.2.12) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.2.11](https://github.com/kicksideai/kickside/compare/execution-v0.2.10...execution-v0.2.11) (2026-12-07)


### Features

* **execution:** capture durable workload scope independently of setup credentials ([#1094](https://github.com/kicksideai/kickside/issues/1094)) ([1558839](https://github.com/kicksideai/kickside/commit/1558839e9fd9a6c85a8e24e8ce299a78f81fa246))

## [0.2.10](https://github.com/kicksideai/kickside/compare/execution-v0.2.9...execution-v0.2.10) (2026-11-19)


### Bug Fixes

* **security:** list declared permissions in the role picker ([#558](https://github.com/kicksideai/kickside/issues/558)) ([b768118](https://github.com/kicksideai/kickside/commit/b7681183c3fe087165dbb9638b4a565ed0eb3e61))

## [0.2.9](https://github.com/kicksideai/kickside/compare/execution-v0.2.8...execution-v0.2.9) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))
* **security:** declare infrastructure grants nonassignable ([#583](https://github.com/kicksideai/kickside/issues/583)) ([2df1d32](https://github.com/kicksideai/kickside/commit/2df1d32d3cdad285b1c854f3ca0c7d99e6624be9))

## [0.2.8](https://github.com/kicksideai/kickside/compare/execution-v0.2.7...execution-v0.2.8) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.2.7](https://github.com/kicksideai/kickside/compare/execution-v0.2.6...execution-v0.2.7) (2026-10-26)


### Bug Fixes

* **security:** expose live scope resolution during staged upgrades ([db3c54d](https://github.com/kicksideai/kickside/commit/db3c54d66cc2dfc17da33040357e1decee522bf8))
* **security:** expose live scope resolution during staged upgrades ([ed39a5e](https://github.com/kicksideai/kickside/commit/ed39a5e7f85a9a2f3669853dc63b508af5ebb9a3))

## [0.2.6](https://github.com/kicksideai/kickside/compare/execution-v0.2.5...execution-v0.2.6) (2026-10-22)


### Bug Fixes

* return typed execution construction failures ([#73](https://github.com/kicksideai/kickside/issues/73)) ([1219db2](https://github.com/kicksideai/kickside/commit/1219db2e21623b8e578c2fb4bafe2bc199ea1968))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## 0.2.5 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.2.1 (2026-10-09)

- fix(mcp): retain issuing authority and revoke reduced delegations (fd9953e90)
- Preserve native Execution validation errors and migrate trace consumers (5fda907df)

## 0.2.0 (2026-10-08)

- fix(execution): preserve all correlation token parts across codec boundaries (c28217f2e)
- docs(execution): keep principal validation comment with its function (871fd8523)
- fix: evaluate deferred delegation in live authorizer scope (9671d4ed6)
- fix: retain admitted execution identity restrictions (fe4935016)
- fix: authorize declared principals without actor construction (28d53869a)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- feat: compose execution scopes from live group memberships (60bc8cf06)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)
- fix(execution): retain live owner groups for MCP credentials (7d6d892d4)

## 0.1.34

Current published Hub version.
