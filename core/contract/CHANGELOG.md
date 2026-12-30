# Changelog

## [0.3.22](https://github.com/kicksideai/kickside/compare/contract-v0.3.21...contract-v0.3.22) (2026-12-30)


### Features

* **contract:** save one row, mark columns for people, and merge a load ([#1248](https://github.com/kicksideai/kickside/issues/1248)) ([f4cb3ec](https://github.com/kicksideai/kickside/commit/f4cb3eccb11a294b8f009dbf572c946ef2243817))

## [0.3.21](https://github.com/kicksideai/kickside/compare/contract-v0.3.20...contract-v0.3.21) (2026-12-25)


### Bug Fixes

* **contract:** redact internal messages and cause details on HTTP 5xx responses ([#1586](https://github.com/kicksideai/kickside/issues/1586)) ([884cce0](https://github.com/kicksideai/kickside/commit/884cce06fc8969f56d1599b9b8cbc5e25d2c9ce2))

## [0.3.20](https://github.com/kicksideai/kickside/compare/contract-v0.3.19...contract-v0.3.20) (2026-12-24)


### Bug Fixes

* **core:** enforce native error conventions across core modules ([b13811a](https://github.com/kicksideai/kickside/commit/b13811aaaa2aa0b6f2b942647c5a93ea69bf67c0))
* **execution,automation,contract:** a passing fault in loading an account's groups no longer stops its automations ([#1470](https://github.com/kicksideai/kickside/issues/1470)) ([450623f](https://github.com/kicksideai/kickside/commit/450623f066d56c4f08a200a576f6152fd79f1cba))
* **inbox,blocks,users:** deliver Inbox reviews from bot-executed runs to the authorizing user ([f7c5a21](https://github.com/kicksideai/kickside/commit/f7c5a21bef72d392cf784542b5749f7625ea63c9))

## [0.3.19](https://github.com/kicksideai/kickside/compare/contract-v0.3.18...contract-v0.3.19) (2026-12-22)


### Bug Fixes

* **uploads,knowledge:** audio without a transcriber is kept and says why it has no text ([#1461](https://github.com/kicksideai/kickside/issues/1461)) ([193bd43](https://github.com/kicksideai/kickside/commit/193bd430ab1a1dce74cdb05c97ed1d4001db6ed3))

## [0.3.18](https://github.com/kicksideai/kickside/compare/contract-v0.3.17...contract-v0.3.18) (2026-12-21)


### Features

* **security:** owning modules publish a consumer group for their runtime policies ([#1363](https://github.com/kicksideai/kickside/issues/1363)) ([a5d1805](https://github.com/kicksideai/kickside/commit/a5d1805e0b561c0d32fc0f84f63845267a6778e7))

## [0.3.17](https://github.com/kicksideai/kickside/compare/contract-v0.3.16...contract-v0.3.17) (2026-12-13)


### Bug Fixes

* address Models and Connection audit findings ([#1202](https://github.com/kicksideai/kickside/issues/1202)) ([2e90c90](https://github.com/kicksideai/kickside/commit/2e90c9060974407fa1f221ef84d60bba48139f70))

## [0.3.16](https://github.com/kicksideai/kickside/compare/contract-v0.3.15...contract-v0.3.16) (2026-12-12)


### Bug Fixes

* keep credentials out of platform reports and model snapshots ([#1169](https://github.com/kicksideai/kickside/issues/1169)) ([3d65017](https://github.com/kicksideai/kickside/commit/3d6501756558f8c88d3b3a300134da2643fe9342))

## [0.3.15](https://github.com/kicksideai/kickside/compare/contract-v0.3.14...contract-v0.3.15) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.3.14](https://github.com/kicksideai/kickside/compare/contract-v0.3.13...contract-v0.3.14) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.3.13](https://github.com/kicksideai/kickside/compare/contract-v0.3.12...contract-v0.3.13) (2026-11-22)


### Bug Fixes

* **contract:** share plugin schema resolution ([#936](https://github.com/kicksideai/kickside/issues/936)) ([a5d0741](https://github.com/kicksideai/kickside/commit/a5d07415aece4a41cc813f4ce5406727fb0a2704))

## [0.3.12](https://github.com/kicksideai/kickside/compare/contract-v0.3.11...contract-v0.3.12) (2026-11-19)


### Bug Fixes

* **contract:** describe resumable pending writable effects ([#682](https://github.com/kicksideai/kickside/issues/682)) ([b86456f](https://github.com/kicksideai/kickside/commit/b86456f7ebd2d8964c40ac10986b8ecc7a43c065))

## [0.3.11](https://github.com/kicksideai/kickside/compare/contract-v0.3.10...contract-v0.3.11) (2026-11-19)


### Bug Fixes

* **security:** list declared permissions in the role picker ([#558](https://github.com/kicksideai/kickside/issues/558)) ([b768118](https://github.com/kicksideai/kickside/commit/b7681183c3fe087165dbb9638b4a565ed0eb3e61))

## [0.3.10](https://github.com/kicksideai/kickside/compare/contract-v0.3.9...contract-v0.3.10) (2026-11-19)


### Bug Fixes

* **security:** declare infrastructure grants nonassignable ([#583](https://github.com/kicksideai/kickside/issues/583)) ([2df1d32](https://github.com/kicksideai/kickside/commit/2df1d32d3cdad285b1c854f3ca0c7d99e6624be9))

## [0.3.9](https://github.com/kicksideai/kickside/compare/contract-v0.3.8...contract-v0.3.9) (2026-11-19)


### Bug Fixes

* **contract:** trim text without pattern backtracking ([#578](https://github.com/kicksideai/kickside/issues/578)) ([991fbc9](https://github.com/kicksideai/kickside/commit/991fbc94471a080e33715003eb195330c7e03147))

## [0.3.8](https://github.com/kicksideai/kickside/compare/contract-v0.3.7...contract-v0.3.8) (2026-11-15)


### Bug Fixes

* **contract:** share authenticated secret encryption ([#453](https://github.com/kicksideai/kickside/issues/453)) ([74a4e8e](https://github.com/kicksideai/kickside/commit/74a4e8ea9368797763beaa3b876a8f1b490cd253))

## [0.3.7](https://github.com/kicksideai/kickside/compare/contract-v0.3.6...contract-v0.3.7) (2026-11-12)


### Bug Fixes

* **inbox:** restore personal inbox items ([#447](https://github.com/kicksideai/kickside/issues/447)) ([3b3d732](https://github.com/kicksideai/kickside/commit/3b3d7322a3d05f84798526598517a2557489065c))

## [0.3.6](https://github.com/kicksideai/kickside/compare/contract-v0.3.5...contract-v0.3.6) (2026-11-12)


### Features

* **inbox:** support private principal-addressed items ([#438](https://github.com/kicksideai/kickside/issues/438)) ([141ec96](https://github.com/kicksideai/kickside/commit/141ec9604b6361502646dda8dec05a0ed0f4e262))

## [0.3.5](https://github.com/kicksideai/kickside/compare/contract-v0.3.4...contract-v0.3.5) (2026-11-11)


### Bug Fixes

* **contract:** align data target access and schema guarantees ([#424](https://github.com/kicksideai/kickside/issues/424)) ([8b44d17](https://github.com/kicksideai/kickside/commit/8b44d17efda0414089c0cb7fbeff6dfc252d41fc))

## [0.3.4](https://github.com/kicksideai/kickside/compare/contract-v0.3.3...contract-v0.3.4) (2026-11-09)


### Bug Fixes

* rebuild six packages without baked default bindings ([#403](https://github.com/kicksideai/kickside/issues/403)) ([28bdfe1](https://github.com/kicksideai/kickside/commit/28bdfe1020d7c0ef35bc6b383f324a7c86d9042e))

## [0.3.3](https://github.com/kicksideai/kickside/compare/contract-v0.3.2...contract-v0.3.3) (2026-11-05)


### Bug Fixes

* **component:** execute deletion cleanup through Jobs ([c034b5c](https://github.com/kicksideai/kickside/commit/c034b5c8e5cc2c92a5ced4d8ae70107361f2e9d3))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))

## [0.3.2](https://github.com/kicksideai/kickside/compare/contract-v0.3.1...contract-v0.3.2) (2026-10-28)


### Bug Fixes

* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))

## [0.3.1](https://github.com/kicksideai/kickside/compare/contract-v0.3.0...contract-v0.3.1) (2026-10-22)


### Bug Fixes

* declare plain object roots for agent tool input schemas ([75fd0fe](https://github.com/kicksideai/kickside/commit/75fd0fed2a0c71206ae914c6ee497e1b37301a54))

## 0.2.2 (2026-10-09)

- Preserve committed native failure metadata through the shared contract helper.

## 0.2.1 (2026-10-09)

- Enforce the shared durable connection capacity floor (7331b32c7)
- fix(component): restore optional notification ownership and fresh harness closure (ea360e716)
- Retain native Contract cause metadata and query parameter errors (6ecd58f1f)
- fix(component): dispatch bounded notifications and preserve owner failures (7bc3d6e27)

## 0.2.0 (2026-10-08)

- fix(contract): preserve model retry metadata and verify durable JSON decoding (e91ce18bb)
- fix: preserve native result bounds and refresh selected model limits (528dd0e0b)
- fix: preserve native tool dispatch while applying result windows (db9d59037)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- fix(contract,knowledge): ask answer failures keep their classified kind through one shared model_failure library (6dad93d7a)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- feat: compose execution scopes from live group memberships (60bc8cf06)
- fix(contract): retain published HTTP status method contracts (aec7b8315)
- fix(contract): preserve published directory output requirements (3a0522a78)
- users: search the complete principal directory with continuation (6b8444608)
- feat(contract): declare definable loadable and readable data surfaces (79c673443)
- fix(sync): validate mappings against selected source payload schemas (eb00502df)

## 0.1.50

Current published Hub version.
