# Changelog

## [0.3.87](https://github.com/kicksideai/kickside/compare/core-v0.3.86...core-v0.3.87) (2026-12-31)


### Bug Fixes

* **core:** a pin raise reports its failed retention notification ([#1676](https://github.com/kicksideai/kickside/issues/1676)) ([3cb6329](https://github.com/kicksideai/kickside/commit/3cb63294c36373d609063fbf0cb4f479317fbe78))
* **core:** answer a committed change as saved when its retention notification fails ([#1666](https://github.com/kicksideai/kickside/issues/1666)) ([6d54fdf](https://github.com/kicksideai/kickside/commit/6d54fdff9d109dda9bcae121c43344412d8285b8))

## [0.3.86](https://github.com/kicksideai/kickside/compare/core-v0.3.85...core-v0.3.86) (2026-12-30)


### Bug Fixes

* **threads,workflows:** consistent related-thread listings and reported store errors ([#1652](https://github.com/kicksideai/kickside/issues/1652)) ([5043ad0](https://github.com/kicksideai/kickside/commit/5043ad061774e631fdf805f04918a3f438742f77))

## [0.3.85](https://github.com/kicksideai/kickside/compare/core-v0.3.84...core-v0.3.85) (2026-12-28)


### Features

* **retention:** harden defaults, add per-workflow run cap, admin Settings UI, SQLite reclaim, and docs ([#1632](https://github.com/kicksideai/kickside/issues/1632)) ([91736c0](https://github.com/kicksideai/kickside/commit/91736c00e73b4867ac07b27293b74094a21e4dde))

## [0.3.84](https://github.com/kicksideai/kickside/compare/core-v0.3.83...core-v0.3.84) (2026-12-27)


### Bug Fixes

* **retention:** SQLite WAL checkpoint, Users retention owner, and policy-driven MCP retention ([#1619](https://github.com/kicksideai/kickside/issues/1619)) ([d7ccb5e](https://github.com/kicksideai/kickside/commit/d7ccb5edb720037b60fb9938f0dc0e6ec6d674c9))

## [0.3.83](https://github.com/kicksideai/kickside/compare/core-v0.3.82...core-v0.3.83) (2026-12-26)


### Bug Fixes

* **core:** enable SQLite incremental auto_vacuum via migration 26 and reap orphaned lifecycle.* threads ([#1608](https://github.com/kicksideai/kickside/issues/1608)) ([245e0e3](https://github.com/kicksideai/kickside/commit/245e0e3eb21b8785c4217ab7b2b4e7a024aecb68))

## [0.3.82](https://github.com/kicksideai/kickside/compare/core-v0.3.81...core-v0.3.82) (2026-12-26)


### Bug Fixes

* **core:** drain and coalesce burst wakeups in retention sweeper ([#1594](https://github.com/kicksideai/kickside/issues/1594)) ([129ade4](https://github.com/kicksideai/kickside/commit/129ade4d3f5aedd72b9a8316035681cfc21d058f))

## [0.3.81](https://github.com/kicksideai/kickside/compare/core-v0.3.80...core-v0.3.81) (2026-12-25)


### Bug Fixes

* **contract:** redact internal messages and cause details on HTTP 5xx responses ([#1586](https://github.com/kicksideai/kickside/issues/1586)) ([884cce0](https://github.com/kicksideai/kickside/commit/884cce06fc8969f56d1599b9b8cbc5e25d2c9ce2))
* **core:** keep rolled-back SQL driver failures retryable on projection apply ([#1587](https://github.com/kicksideai/kickside/issues/1587)) ([3b9a2a6](https://github.com/kicksideai/kickside/commit/3b9a2a6bde7131ff102939ee4b66f5d31dc98d6a))
* **transfer,oauth,core,jobs,security:** validate bundle part paths and handle ternary retryable errors ([#1585](https://github.com/kicksideai/kickside/issues/1585)) ([a89bb73](https://github.com/kicksideai/kickside/commit/a89bb731ac4f01a26126357e1496154e67ae2611))

## [0.3.80](https://github.com/kicksideai/kickside/compare/core-v0.3.79...core-v0.3.80) (2026-12-25)


### Bug Fixes

* **core:** invalidate projection cursor on non-retryable worker error ([#1575](https://github.com/kicksideai/kickside/issues/1575)) ([19eb181](https://github.com/kicksideai/kickside/commit/19eb181713b73c759bd117f76f638d7b0454e99c))

## [0.3.79](https://github.com/kicksideai/kickside/compare/core-v0.3.78...core-v0.3.79) (2026-12-25)


### Features

* **retention:** bound loop job runs, active receipts, abandoned uploads, undo history, and SQLite freelist ([#1549](https://github.com/kicksideai/kickside/issues/1549)) ([28372d2](https://github.com/kicksideai/kickside/commit/28372d260d57097df36f779fdf90fa2c003b41b2))


### Bug Fixes

* **core:** re-provision scope:system bindings on hot-install registry commit ([#1537](https://github.com/kicksideai/kickside/issues/1537)) ([03d43ab](https://github.com/kicksideai/kickside/commit/03d43ab5369414940a4c3b157f079ebab76114ee))

## [0.3.78](https://github.com/kicksideai/kickside/compare/core-v0.3.77...core-v0.3.78) (2026-12-24)


### Bug Fixes

* **core:** retry transient raft leadership errors during convergence exclusion ([#1533](https://github.com/kicksideai/kickside/issues/1533)) ([4c86ffa](https://github.com/kicksideai/kickside/commit/4c86fface244894eb75824f9df350c56fc370a90))

## [0.3.77](https://github.com/kicksideai/kickside/compare/core-v0.3.76...core-v0.3.77) (2026-12-24)


### Features

* **core:** a module update can change a projection's waiting times ([#1502](https://github.com/kicksideai/kickside/issues/1502)) ([562d6eb](https://github.com/kicksideai/kickside/commit/562d6eb65459e7bf51cc422ec9f4c6af51694714))


### Bug Fixes

* **cluster:** cluster-mode failover hardening, pg cache/scope sync, EVENTUAL policies, and --profile cluster ([#1513](https://github.com/kicksideai/kickside/issues/1513)) ([722f87b](https://github.com/kicksideai/kickside/commit/722f87bf715740ba6c061e06590eea6b9db5ce75))
* **core:** defer projection checkpoint notifications to advance privileged frame ([#1520](https://github.com/kicksideai/kickside/issues/1520)) ([1155684](https://github.com/kicksideai/kickside/commit/1155684c125fc7d22fa07771cdda39b740d900be))
* **core:** knowledge bases from earlier releases accept new content after an update ([#1446](https://github.com/kicksideai/kickside/issues/1446)) ([8b75a15](https://github.com/kicksideai/kickside/commit/8b75a15a6589bbf04d2e1791b0ab8762e5717f92))
* **core:** let retention sleep until something is due ([#1469](https://github.com/kicksideai/kickside/issues/1469)) ([e4c06c9](https://github.com/kicksideai/kickside/commit/e4c06c9f3d91f8286ea3b6c2bee0650e7b060db3))
* **core:** prune threads whose events start behind the boundary ([#1458](https://github.com/kicksideai/kickside/issues/1458)) ([56e6110](https://github.com/kicksideai/kickside/commit/56e6110b7b7bca5cc359dbdc4d8c80cdec90fa65))
* **core:** re-attach freshness waiters on LINK_DOWN and MONITOR_DOWN from broker ([#1527](https://github.com/kicksideai/kickside/issues/1527)) ([f3965a1](https://github.com/kicksideai/kickside/commit/f3965a155c6f2b5eb7fcd5b77ca016fae5b67287))


### Performance Improvements

* **core:** run retention owner hooks once per thread rotation ([#1517](https://github.com/kicksideai/kickside/issues/1517)) ([b894fdb](https://github.com/kicksideai/kickside/commit/b894fdba6e2c1addcfb12a18349c945cffd44855))

## [0.3.76](https://github.com/kicksideai/kickside/compare/core-v0.3.75...core-v0.3.76) (2026-12-22)


### Bug Fixes

* **uploads,knowledge,core:** a file can be deleted while its knowledge base is being deleted ([#1444](https://github.com/kicksideai/kickside/issues/1444)) ([91fa9b7](https://github.com/kicksideai/kickside/commit/91fa9b7c176de3585fca42145c825ad05ba7099d))

## [0.3.75](https://github.com/kicksideai/kickside/compare/core-v0.3.74...core-v0.3.75) (2026-12-21)


### Features

* **security:** owning modules publish a consumer group for their runtime policies ([#1363](https://github.com/kicksideai/kickside/issues/1363)) ([a5d1805](https://github.com/kicksideai/kickside/commit/a5d1805e0b561c0d32fc0f84f63845267a6778e7))

## [0.3.74](https://github.com/kicksideai/kickside/compare/core-v0.3.73...core-v0.3.74) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.3.73](https://github.com/kicksideai/kickside/compare/core-v0.3.72...core-v0.3.73) (2026-12-21)


### Bug Fixes

* **core:** a delete of a deleted thread answers denied access every time ([#1372](https://github.com/kicksideai/kickside/issues/1372)) ([d7098f7](https://github.com/kicksideai/kickside/commit/d7098f755ef8f2d0fac57f64684c1bfcfd25fac8))

## [0.3.72](https://github.com/kicksideai/kickside/compare/core-v0.3.71...core-v0.3.72) (2026-12-19)


### Bug Fixes

* **core:** jobs worker and lifecycle boot wait for migrations through wippy.migration:await ([#1314](https://github.com/kicksideai/kickside/issues/1314)) ([55acd11](https://github.com/kicksideai/kickside/commit/55acd11cf4808a22c8f8b5344685c75694e9447e))
* **platform:** services attach the migration caller policy and wait for slow migrations ([#1319](https://github.com/kicksideai/kickside/issues/1319)) ([ebd49ae](https://github.com/kicksideai/kickside/commit/ebd49ae225d4879d4b8dd248ac615d0d406c3edd))

## [0.3.71](https://github.com/kicksideai/kickside/compare/core-v0.3.70...core-v0.3.71) (2026-12-19)


### Bug Fixes

* **component:** store the new execution root for self-authorized creation ([#1226](https://github.com/kicksideai/kickside/issues/1226)) ([20197a2](https://github.com/kicksideai/kickside/commit/20197a2af9437526364d528272686be1068c25f4))
* honor stored execution roots during recovery ([#1227](https://github.com/kicksideai/kickside/issues/1227)) ([ebc73cb](https://github.com/kicksideai/kickside/commit/ebc73cb200396dc5e5794340fee47fb23bf1cc9b))
* **platform:** oauth, models, hub and core retention wait for their migrations ([#1308](https://github.com/kicksideai/kickside/issues/1308)) ([6f10d84](https://github.com/kicksideai/kickside/commit/6f10d84d8f8b216b3a6896cf230c4f2ea3299033))

## [0.3.70](https://github.com/kicksideai/kickside/compare/core-v0.3.69...core-v0.3.70) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.3.69](https://github.com/kicksideai/kickside/compare/core-v0.3.68...core-v0.3.69) (2026-12-12)


### Bug Fixes

* **core:** encrypt the freshness key at rest ([#1172](https://github.com/kicksideai/kickside/issues/1172)) ([475fb1b](https://github.com/kicksideai/kickside/commit/475fb1b2c3bfde9cc44fe06f6ee89a3995297329))
* replay retained history for thread-event automations ([#1165](https://github.com/kicksideai/kickside/issues/1165)) ([186b100](https://github.com/kicksideai/kickside/commit/186b10083d55a917ec1c5fb9fa08aec6ee6eaf0f))

## [0.3.68](https://github.com/kicksideai/kickside/compare/core-v0.3.67...core-v0.3.68) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.3.67](https://github.com/kicksideai/kickside/compare/core-v0.3.66...core-v0.3.67) (2026-12-08)


### Bug Fixes

* remove deprecated catch_up_projection ([#1116](https://github.com/kicksideai/kickside/issues/1116)) ([e62a5c0](https://github.com/kicksideai/kickside/commit/e62a5c086d1d64eed09b2947686e59699e6f9c8f))

## [0.3.66](https://github.com/kicksideai/kickside/compare/core-v0.3.65...core-v0.3.66) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.3.65](https://github.com/kicksideai/kickside/compare/core-v0.3.64...core-v0.3.65) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.3.64](https://github.com/kicksideai/kickside/compare/core-v0.3.63...core-v0.3.64) (2026-12-07)


### Bug Fixes

* **core:** cover the observed thread head through one waiter path ([#1090](https://github.com/kicksideai/kickside/issues/1090)) ([fffb7a6](https://github.com/kicksideai/kickside/commit/fffb7a6cee94e32785d8435578e2d1dbef23fbe2))

## [0.3.63](https://github.com/kicksideai/kickside/compare/core-v0.3.62...core-v0.3.63) (2026-12-07)


### Bug Fixes

* **core:** drain unused retention state ([#1083](https://github.com/kicksideai/kickside/issues/1083)) ([03bbbfc](https://github.com/kicksideai/kickside/commit/03bbbfcc53d3d4c2870065e060dad7e3a69ba685))

## [0.3.62](https://github.com/kicksideai/kickside/compare/core-v0.3.61...core-v0.3.62) (2026-12-06)


### Bug Fixes

* **core:** remove the superseded thread freshness methods ([ce393b1](https://github.com/kicksideai/kickside/commit/ce393b14a281413e5c981de948e778127e35105e))
* **core:** require the Jobs release that provides wake rows ([#1074](https://github.com/kicksideai/kickside/issues/1074)) ([bf30ef3](https://github.com/kicksideai/kickside/commit/bf30ef3b6dea0fbae26b1fac6f40c23249e5f694))

## [0.3.61](https://github.com/kicksideai/kickside/compare/core-v0.3.60...core-v0.3.61) (2026-12-05)


### Bug Fixes

* **core:** keep awaiting coverage after a wake offer hits its lock deadline ([#1064](https://github.com/kicksideai/kickside/issues/1064)) ([b43d6d8](https://github.com/kicksideai/kickside/commit/b43d6d87ed30bdbd13f2867ff82501f7cb807bdc))
* **core:** preserve validated freshness types through waits and handover ([#1061](https://github.com/kicksideai/kickside/issues/1061)) ([26a815d](https://github.com/kicksideai/kickside/commit/26a815d06e52622af1072cc079096511ca94c3f7))
* **core:** type the native SQL handles used by subject guards ([#1063](https://github.com/kicksideai/kickside/issues/1063)) ([ea20d56](https://github.com/kicksideai/kickside/commit/ea20d56dfbc3f9a21b2c5bccb03eb8b34577075c))

## [0.3.60](https://github.com/kicksideai/kickside/compare/core-v0.3.59...core-v0.3.60) (2026-12-05)


### Bug Fixes

* **core:** add durable thread projection freshness tokens ([#1053](https://github.com/kicksideai/kickside/issues/1053)) ([46f7ff4](https://github.com/kicksideai/kickside/commit/46f7ff4b257bec4f7dcc721d1c5158c241f53c92))

## [0.3.59](https://github.com/kicksideai/kickside/compare/core-v0.3.58...core-v0.3.59) (2026-12-04)


### Bug Fixes

* **core:** keep lifecycle reports pending during cleanup ([#1048](https://github.com/kicksideai/kickside/issues/1048)) ([c04d3b2](https://github.com/kicksideai/kickside/commit/c04d3b20ab0684f2ebc39bf8ac111e1cb24db266))

## [0.3.58](https://github.com/kicksideai/kickside/compare/core-v0.3.57...core-v0.3.58) (2026-12-04)


### Bug Fixes

* **core:** check compound subject expectations on thread append ([#1045](https://github.com/kicksideai/kickside/issues/1045)) ([5473b3f](https://github.com/kicksideai/kickside/commit/5473b3f0d61fba2361c44a28f2f4436cd76246cb))

## [0.3.57](https://github.com/kicksideai/kickside/compare/core-v0.3.56...core-v0.3.57) (2026-12-04)


### Bug Fixes

* **core:** expose authorized projection positions and subject versions ([#1041](https://github.com/kicksideai/kickside/issues/1041)) ([fa75c72](https://github.com/kicksideai/kickside/commit/fa75c728fd64f76c7749856f5506aac9b0d7954c))

## [0.3.56](https://github.com/kicksideai/kickside/compare/core-v0.3.55...core-v0.3.56) (2026-11-28)


### Bug Fixes

* **core:** reject mismatched subjects throughout guarded append batches ([#1009](https://github.com/kicksideai/kickside/issues/1009)) ([c247b4f](https://github.com/kicksideai/kickside/commit/c247b4f2cf9f7d02e91b7b37783432507c30d2eb))


### Performance Improvements

* **core:** bound append retries by full external identity ([#1008](https://github.com/kicksideai/kickside/issues/1008)) ([5440847](https://github.com/kicksideai/kickside/commit/54408476ef22f822ad199c805cb2c988a40f8bf5))

## [0.3.55](https://github.com/kicksideai/kickside/compare/core-v0.3.54...core-v0.3.55) (2026-11-24)


### Performance Improvements

* **core:** check member WRITE once for a primary-thread append ([#945](https://github.com/kicksideai/kickside/issues/945)) ([542b617](https://github.com/kicksideai/kickside/commit/542b617fea5779e9a981937dd3f6c06b9b37188e))
* **core:** normalize event payloads once per append ([#947](https://github.com/kicksideai/kickside/issues/947)) ([a8f209c](https://github.com/kicksideai/kickside/commit/a8f209cb6e376448e95891a980f2a1219b66300b))

## [0.3.54](https://github.com/kicksideai/kickside/compare/core-v0.3.53...core-v0.3.54) (2026-11-22)


### Bug Fixes

* **core:** honor completed primary thread reap before fallback ([#925](https://github.com/kicksideai/kickside/issues/925)) ([b3a4c71](https://github.com/kicksideai/kickside/commit/b3a4c716fef9215002d5aacb94c6ad40c875c0bd))

## [0.3.53](https://github.com/kicksideai/kickside/compare/core-v0.3.52...core-v0.3.53) (2026-11-22)


### Bug Fixes

* **core:** convey the watchdog outcome to ordinary projection workers ([#893](https://github.com/kicksideai/kickside/issues/893)) ([44c3e6f](https://github.com/kicksideai/kickside/commit/44c3e6fdc7fa4a029cfb0fc43157295259b3af78))

## [0.3.52](https://github.com/kicksideai/kickside/compare/core-v0.3.51...core-v0.3.52) (2026-11-22)


### Bug Fixes

* **core:** keep projection handoff cutoffs stable across aliases ([#890](https://github.com/kicksideai/kickside/issues/890)) ([d4a6a47](https://github.com/kicksideai/kickside/commit/d4a6a473d7f65240a0be33d2fbf98bdf2c6b1a6a))

## [0.3.51](https://github.com/kicksideai/kickside/compare/core-v0.3.50...core-v0.3.51) (2026-11-21)


### Bug Fixes

* **core:** forward the Jobs attempt number to checkpoint workers ([#887](https://github.com/kicksideai/kickside/issues/887)) ([5afbdb6](https://github.com/kicksideai/kickside/commit/5afbdb6edd0e9a934082c5ac5ae1332f39643652))
* **core:** report committed projection invalidations ([#886](https://github.com/kicksideai/kickside/issues/886)) ([8757364](https://github.com/kicksideai/kickside/commit/8757364b5943c5a42037be44bece3ee2d7275c65))

## [0.3.50](https://github.com/kicksideai/kickside/compare/core-v0.3.49...core-v0.3.50) (2026-11-21)


### Bug Fixes

* **core:** bridge historical thread and projection storage ([#859](https://github.com/kicksideai/kickside/issues/859)) ([005f1b5](https://github.com/kicksideai/kickside/commit/005f1b5c0602df110503fd86af2fbfe3dfa3674e))

## [0.3.49](https://github.com/kicksideai/kickside/compare/core-v0.3.48...core-v0.3.49) (2026-11-21)


### Bug Fixes

* **core:** publish registered filtered projections atomically ([b94fe22](https://github.com/kicksideai/kickside/commit/b94fe224f7388c476a15f033442ba238e014dd9c))

## [0.3.48](https://github.com/kicksideai/kickside/compare/core-v0.3.47...core-v0.3.48) (2026-11-21)


### Bug Fixes

* **core:** publish ensure in the projection registration contract ([#855](https://github.com/kicksideai/kickside/issues/855)) ([859994b](https://github.com/kicksideai/kickside/commit/859994b46cd463b19b0258bc567a6e19dce9798a))

## [0.3.47](https://github.com/kicksideai/kickside/compare/core-v0.3.46...core-v0.3.47) (2026-11-21)


### Features

* **core:** support a second subject expectation on append ([#851](https://github.com/kicksideai/kickside/issues/851)) ([ed0ef69](https://github.com/kicksideai/kickside/commit/ed0ef691b4bb9c40d7641973a63985c387fb5614))

## [0.3.46](https://github.com/kicksideai/kickside/compare/core-v0.3.45...core-v0.3.46) (2026-11-21)


### Features

* **core:** expose a read-only lifecycle custody inventory ([#848](https://github.com/kicksideai/kickside/issues/848)) ([4a75f8e](https://github.com/kicksideai/kickside/commit/4a75f8ece580a8cff779f2270fac4545a55d4678))

## [0.3.45](https://github.com/kicksideai/kickside/compare/core-v0.3.44...core-v0.3.45) (2026-11-21)


### Bug Fixes

* **core:** preserve owned worker admission across retries ([#817](https://github.com/kicksideai/kickside/issues/817)) ([f09ea58](https://github.com/kicksideai/kickside/commit/f09ea5878bf0f1ae48bbf63b44681fa62501843f))
* **core:** re-admit owned projections after a registry update ([#815](https://github.com/kicksideai/kickside/issues/815)) ([dc4328c](https://github.com/kicksideai/kickside/commit/dc4328c4b0c07a4caf281575479d517b714796bf))

## [0.3.44](https://github.com/kicksideai/kickside/compare/core-v0.3.43...core-v0.3.44) (2026-11-20)


### Bug Fixes

* **core:** preserve declaration drift for retained cursors ([#791](https://github.com/kicksideai/kickside/issues/791)) ([764ba43](https://github.com/kicksideai/kickside/commit/764ba431afe6f3be3241f02dbd9007ad30ea8d29))

## [0.3.43](https://github.com/kicksideai/kickside/compare/core-v0.3.42...core-v0.3.43) (2026-11-20)


### Bug Fixes

* **core:** type the projection revision check target ([#786](https://github.com/kicksideai/kickside/issues/786)) ([bff9f28](https://github.com/kicksideai/kickside/commit/bff9f287fd0306696efbb3a29b3fd33b2718c1e9))

## [0.3.42](https://github.com/kicksideai/kickside/compare/core-v0.3.41...core-v0.3.42) (2026-11-20)


### Bug Fixes

* **core:** run declared component projections with scoped worker permissions ([#784](https://github.com/kicksideai/kickside/issues/784)) ([63e15e3](https://github.com/kicksideai/kickside/commit/63e15e388de55743ae778e6d82b048bec9fd76d9))

## [0.3.41](https://github.com/kicksideai/kickside/compare/core-v0.3.40...core-v0.3.41) (2026-11-20)


### Bug Fixes

* **core:** preserve active filtered projections across Keeper updates ([#780](https://github.com/kicksideai/kickside/issues/780)) ([dc3775c](https://github.com/kicksideai/kickside/commit/dc3775c677512e733fb154e7ab42917253520509))

## [0.3.40](https://github.com/kicksideai/kickside/compare/core-v0.3.39...core-v0.3.40) (2026-11-20)


### Features

* **core:** checkpoint filtered projection ranges across cursor resets ([#768](https://github.com/kicksideai/kickside/issues/768)) ([d2ae1d8](https://github.com/kicksideai/kickside/commit/d2ae1d89668d4d2de7c493f3313fad512267da2d))

## [0.3.39](https://github.com/kicksideai/kickside/compare/core-v0.3.38...core-v0.3.39) (2026-11-20)


### Performance Improvements

* **core:** preserve projection body when a scan returns no events ([#755](https://github.com/kicksideai/kickside/issues/755)) ([9a2bc65](https://github.com/kicksideai/kickside/commit/9a2bc65fb8281bf958f6093ce0e263032f7f1996))

## [0.3.38](https://github.com/kicksideai/kickside/compare/core-v0.3.37...core-v0.3.38) (2026-11-20)


### Bug Fixes

* **core:** fence private checkpoints against owner identity changes ([#748](https://github.com/kicksideai/kickside/issues/748)) ([c959762](https://github.com/kicksideai/kickside/commit/c959762a7125982201d3acec01fe856f84a3e447))

## [0.3.37](https://github.com/kicksideai/kickside/compare/core-v0.3.36...core-v0.3.37) (2026-11-19)


### Bug Fixes

* **core:** wait for system component provisioning at startup ([ecf12e5](https://github.com/kicksideai/kickside/commit/ecf12e5c61d83e7eb414978faae7a8aa1f6afd27))

## [0.3.36](https://github.com/kicksideai/kickside/compare/core-v0.3.35...core-v0.3.36) (2026-11-19)


### Bug Fixes

* **core:** wait for a committed projection sequence ([e590e5c](https://github.com/kicksideai/kickside/commit/e590e5cac690061421217aaf15519e8ac1df95bc))

## [0.3.35](https://github.com/kicksideai/kickside/compare/core-v0.3.34...core-v0.3.35) (2026-11-19)


### Bug Fixes

* **core:** recover the lifecycle reaper after upgrade ([32774f8](https://github.com/kicksideai/kickside/commit/32774f80483f1986481892d5cefdc83f0af4d05d))

## [0.3.34](https://github.com/kicksideai/kickside/compare/core-v0.3.33...core-v0.3.34) (2026-11-19)


### Bug Fixes

* **core:** let retention stop under sustained wake load ([#675](https://github.com/kicksideai/kickside/issues/675)) ([b741a77](https://github.com/kicksideai/kickside/commit/b741a77e6437edd940c7f1c81dc568a1bb65b9c4))

## [0.3.33](https://github.com/kicksideai/kickside/compare/core-v0.3.32...core-v0.3.33) (2026-11-19)


### Bug Fixes

* **core:** enforce binding-declared event read access ([#305](https://github.com/kicksideai/kickside/issues/305)) ([8a53ce5](https://github.com/kicksideai/kickside/commit/8a53ce5030a515ea98552ce34e30417bd18f7a9a))

## [0.3.32](https://github.com/kicksideai/kickside/compare/core-v0.3.31...core-v0.3.32) (2026-11-19)


### Bug Fixes

* **core:** reprovision threads after completed cleanup ([#625](https://github.com/kicksideai/kickside/issues/625)) ([8d50a1f](https://github.com/kicksideai/kickside/commit/8d50a1f0e173191c078eab4007da2fbbdf857d3e))

## [0.3.31](https://github.com/kicksideai/kickside/compare/core-v0.3.30...core-v0.3.31) (2026-11-19)


### Bug Fixes

* **jobs:** deliver terminal outcomes and preserve upload retry ([#474](https://github.com/kicksideai/kickside/issues/474)) ([d1e19d1](https://github.com/kicksideai/kickside/commit/d1e19d1666c659f61779c87e2e02f5a65782106d))

## [0.3.30](https://github.com/kicksideai/kickside/compare/core-v0.3.29...core-v0.3.30) (2026-11-19)


### Features

* **core:** converge settled projection workers in place ([#615](https://github.com/kicksideai/kickside/issues/615)) ([b6ebc09](https://github.com/kicksideai/kickside/commit/b6ebc09a1a4885e65da978ddeb79e350b974365a))

## [0.3.29](https://github.com/kicksideai/kickside/compare/core-v0.3.28...core-v0.3.29) (2026-11-19)


### Features

* **core:** look up the latest retained external event ([#611](https://github.com/kicksideai/kickside/issues/611)) ([679d4bc](https://github.com/kicksideai/kickside/commit/679d4bcb90bdf4c062e97c7c4c3df25e0eed1e4b))

## [0.3.28](https://github.com/kicksideai/kickside/compare/core-v0.3.27...core-v0.3.28) (2026-11-19)


### Bug Fixes

* **core:** admit private checkpoints from their installed declarations ([#606](https://github.com/kicksideai/kickside/issues/606)) ([e541a15](https://github.com/kicksideai/kickside/commit/e541a1586a0f60f2706d2d4e901d6169c70a62e8))


### Performance Improvements

* **core:** index private checkpoint declarations by owner ([#607](https://github.com/kicksideai/kickside/issues/607)) ([c70b0fd](https://github.com/kicksideai/kickside/commit/c70b0fdfc668f246c70cea32c0c3f848e25bd804))

## [0.3.27](https://github.com/kicksideai/kickside/compare/core-v0.3.26...core-v0.3.27) (2026-11-19)


### Bug Fixes

* **core:** resume marked thread deletion after a missing Jobs page ([d0951cf](https://github.com/kicksideai/kickside/commit/d0951cf04a397e8e3bb6d16bc9a9593931cc56e0))
* **core:** resume marked thread deletion after a missing Jobs page ([c85392b](https://github.com/kicksideai/kickside/commit/c85392bd5c1c08177650f8dce692eccffd30de59))

## [0.3.26](https://github.com/kicksideai/kickside/compare/core-v0.3.25...core-v0.3.26) (2026-11-19)


### Bug Fixes

* **core:** commit thread teardown pages atomically ([#576](https://github.com/kicksideai/kickside/issues/576)) ([5f934f0](https://github.com/kicksideai/kickside/commit/5f934f05dc51d165db195168d75fe350ad701492))
* **core:** converge declared lifecycle projections ([#466](https://github.com/kicksideai/kickside/issues/466)) ([ebc59f8](https://github.com/kicksideai/kickside/commit/ebc59f83121a6c2a412e6d359ee1ca655d3264b7))

## [0.3.25](https://github.com/kicksideai/kickside/compare/core-v0.3.24...core-v0.3.25) (2026-11-19)


### Features

* **core:** checkpoint supervised projections under the Jobs lease ([#585](https://github.com/kicksideai/kickside/issues/585)) ([f6a586b](https://github.com/kicksideai/kickside/commit/f6a586b2bc5841078e076c4ef1fedd2e45d28af3))
* **core:** expose bounded pending source work from projection cursors ([#589](https://github.com/kicksideai/kickside/issues/589)) ([de1698a](https://github.com/kicksideai/kickside/commit/de1698a2d01e6d4b044bfd73930c540c3e42c177))


### Bug Fixes

* **core:** require the Jobs checkpoint lease API ([#592](https://github.com/kicksideai/kickside/issues/592)) ([49c7e08](https://github.com/kicksideai/kickside/commit/49c7e08bf3bca7604f899f9365951585567ba0f2))
* **core:** validate checkpoint position and writer types ([#594](https://github.com/kicksideai/kickside/issues/594)) ([cf0c736](https://github.com/kicksideai/kickside/commit/cf0c736152f7f8403c04bc413f06f35b99bd7ee0))

## [0.3.24](https://github.com/kicksideai/kickside/compare/core-v0.3.23...core-v0.3.24) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.3.23](https://github.com/kicksideai/kickside/compare/core-v0.3.22...core-v0.3.23) (2026-11-19)


### Bug Fixes

* **core:** expose projection attempt state to workers ([#550](https://github.com/kicksideai/kickside/issues/550)) ([87fa84d](https://github.com/kicksideai/kickside/commit/87fa84d40c2fc78d434844033d70d8df996d3e24))

## [0.3.22](https://github.com/kicksideai/kickside/compare/core-v0.3.21...core-v0.3.22) (2026-11-19)


### Features

* **core:** add a shared Unicode case-folding library ([#549](https://github.com/kicksideai/kickside/issues/549)) ([9804e84](https://github.com/kicksideai/kickside/commit/9804e848595bba63e9674fad4479388d55811fef))


### Bug Fixes

* **component:** encrypt declared credentials and mask external reads ([#469](https://github.com/kicksideai/kickside/issues/469)) ([03389bf](https://github.com/kicksideai/kickside/commit/03389bf0bdb5b5092883a061f40fed55ca78db37))
* **core:** derive retention wake-ups from bounded rotations ([#551](https://github.com/kicksideai/kickside/issues/551)) ([8a48065](https://github.com/kicksideai/kickside/commit/8a48065794355f2c303e94f41d1ce91c692871f0))
* **core:** preserve retention deadlines across scoped wakes ([#546](https://github.com/kicksideai/kickside/issues/546)) ([c9e1dc3](https://github.com/kicksideai/kickside/commit/c9e1dc324a88f26a2f2505c2d586dfcf2940e57e))
* **core:** release PostgreSQL prune locks before WAL flush ([#553](https://github.com/kicksideai/kickside/issues/553)) ([6c9cc67](https://github.com/kicksideai/kickside/commit/6c9cc67757bfdfe5f3a9d4a95c4a8323eec08ed6))
* **core:** rotate event retention across threads ([#545](https://github.com/kicksideai/kickside/issues/545)) ([084adc8](https://github.com/kicksideai/kickside/commit/084adc844c4fb911ffb72061146ff3d831305b09))
* **jobs:** close the run of a cancelled execution when cancellation settles ([#526](https://github.com/kicksideai/kickside/issues/526)) ([452a15e](https://github.com/kicksideai/kickside/commit/452a15e51c0268cf1f435b9393e19969bc1ee2d4))
* keep secret operations in owning module frames ([#483](https://github.com/kicksideai/kickside/issues/483)) ([47f4f8a](https://github.com/kicksideai/kickside/commit/47f4f8af2dba69d4b8e818ab78530ec6fad12be9))

## [0.3.21](https://github.com/kicksideai/kickside/compare/core-v0.3.20...core-v0.3.21) (2026-11-17)


### Bug Fixes

* **core:** expose projection failures and restore active slot wakes ([#505](https://github.com/kicksideai/kickside/issues/505)) ([e44a75f](https://github.com/kicksideai/kickside/commit/e44a75f6edcbde07a5f4e9ed21aa1bc56b77baba))
* **core:** isolate owner singleton roots and preserve delegation ([#515](https://github.com/kicksideai/kickside/issues/515)) ([21d1cce](https://github.com/kicksideai/kickside/commit/21d1cce619fcfe273037250fe56a1dad9d80ced2))

## [0.3.20](https://github.com/kicksideai/kickside/compare/core-v0.3.19...core-v0.3.20) (2026-11-16)


### Bug Fixes

* **core:** bound retention age checks to deletion window ([#494](https://github.com/kicksideai/kickside/issues/494)) ([cd50fb7](https://github.com/kicksideai/kickside/commit/cd50fb735bc7dc26f427fc8933a390462d09d633))

## [0.3.19](https://github.com/kicksideai/kickside/compare/core-v0.3.18...core-v0.3.19) (2026-11-15)


### Bug Fixes

* admit service-owned projection resource policies ([#477](https://github.com/kicksideai/kickside/issues/477)) ([78023d9](https://github.com/kicksideai/kickside/commit/78023d9b6d22dd666cd79e91b28bc2a726dc9226))
* **core:** notify cursor waiters when thread teardown removes cursors ([#495](https://github.com/kicksideai/kickside/issues/495)) ([95f63c4](https://github.com/kicksideai/kickside/commit/95f63c4b5b681aac090d713ac0e8601cd6c8c409))

## [0.3.18](https://github.com/kicksideai/kickside/compare/core-v0.3.17...core-v0.3.18) (2026-11-15)


### Bug Fixes

* **core:** retain readable policy data during hot updates ([#491](https://github.com/kicksideai/kickside/issues/491)) ([06f2ef2](https://github.com/kicksideai/kickside/commit/06f2ef20290781f6ebe13bb0a9eb3eecb4130368))

## [0.3.17](https://github.com/kicksideai/kickside/compare/core-v0.3.16...core-v0.3.17) (2026-11-14)


### Features

* **core:** add bounded owner subject retirement ([#488](https://github.com/kicksideai/kickside/issues/488)) ([480e2fd](https://github.com/kicksideai/kickside/commit/480e2fd192be0db6a65cbd79bb85f4cae806c4ed))

## [0.3.16](https://github.com/kicksideai/kickside/compare/core-v0.3.15...core-v0.3.16) (2026-11-14)


### Bug Fixes

* **core:** inherit a 30-day event retention default ([#457](https://github.com/kicksideai/kickside/issues/457)) ([0c03339](https://github.com/kicksideai/kickside/commit/0c033390702d185680672f93c8a148a1886fb09d))

## [0.3.15](https://github.com/kicksideai/kickside/compare/core-v0.3.14...core-v0.3.15) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.3.14](https://github.com/kicksideai/kickside/compare/core-v0.3.13...core-v0.3.14) (2026-11-09)


### Bug Fixes

* preserve lifecycle upgrades and user directory snapshots ([#386](https://github.com/kicksideai/kickside/issues/386)) ([0a842c1](https://github.com/kicksideai/kickside/commit/0a842c16e53b4865771cad9be71680d5e189391d))
* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))

## [0.3.13](https://github.com/kicksideai/kickside/compare/core-v0.3.12...core-v0.3.13) (2026-11-07)


### Bug Fixes

* **core:** converge the lifecycle boot once the install's migrations are applied ([#352](https://github.com/kicksideai/kickside/issues/352)) ([7652781](https://github.com/kicksideai/kickside/commit/7652781374b81a3be7604acdb08c8cf020a5158f))

## [0.3.12](https://github.com/kicksideai/kickside/compare/core-v0.3.11...core-v0.3.12) (2026-11-07)


### Bug Fixes

* carry the component deletion receipt through thread, skill, webhook, workflow and agent deletes ([#341](https://github.com/kicksideai/kickside/issues/341)) ([98e9d03](https://github.com/kicksideai/kickside/commit/98e9d03b522828d63b284dff4174ef7543bef2cb))

## [0.3.11](https://github.com/kicksideai/kickside/compare/core-v0.3.10...core-v0.3.11) (2026-11-07)


### Performance Improvements

* **automation:** resolve fixed registry entries once per round ([#335](https://github.com/kicksideai/kickside/issues/335)) ([cee0468](https://github.com/kicksideai/kickside/commit/cee0468266db65f6ee629082833e03afef87c387))

## [0.3.10](https://github.com/kicksideai/kickside/compare/core-v0.3.9...core-v0.3.10) (2026-11-05)


### Bug Fixes

* **component:** execute deletion cleanup through Jobs ([c034b5c](https://github.com/kicksideai/kickside/commit/c034b5c8e5cc2c92a5ced4d8ae70107361f2e9d3))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))

## [0.3.9](https://github.com/kicksideai/kickside/compare/core-v0.3.8...core-v0.3.9) (2026-11-01)


### Bug Fixes

* **core:** retry transient retention owner failures ([#279](https://github.com/kicksideai/kickside/issues/279)) ([f1bb3db](https://github.com/kicksideai/kickside/commit/f1bb3db4f3b0012be9e63d05baadcc32a5a22147))

## [0.3.8](https://github.com/kicksideai/kickside/compare/core-v0.3.7...core-v0.3.8) (2026-11-01)


### Bug Fixes

* **core:** schedule module-owned retention deadlines ([#277](https://github.com/kicksideai/kickside/issues/277)) ([1289a1c](https://github.com/kicksideai/kickside/commit/1289a1cf59ebb0aa67147c89079e9f601342434b))

## [0.3.7](https://github.com/kicksideai/kickside/compare/core-v0.3.6...core-v0.3.7) (2026-10-29)


### Bug Fixes

* **core:** converge thread declarations after concurrent creation ([#232](https://github.com/kicksideai/kickside/issues/232)) ([115401c](https://github.com/kicksideai/kickside/commit/115401c09445cbe8d806e89c45184340b2017f1f))
* scope automation source pickers to binding kinds ([#214](https://github.com/kicksideai/kickside/issues/214)) ([f9e2577](https://github.com/kicksideai/kickside/commit/f9e2577a4dabfb088925098a96e013792e617e21))

## [0.3.6](https://github.com/kicksideai/kickside/compare/core-v0.3.5...core-v0.3.6) (2026-10-28)


### Bug Fixes

* **core:** converge retained thread declarations ([#187](https://github.com/kicksideai/kickside/issues/187)) ([262c781](https://github.com/kicksideai/kickside/commit/262c7810cc7fe702e79d0bdf278ac7c1480693de))

## [0.3.5](https://github.com/kicksideai/kickside/compare/core-v0.3.4...core-v0.3.5) (2026-10-28)


### Bug Fixes

* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))

## [0.3.4](https://github.com/kicksideai/kickside/compare/core-v0.3.3...core-v0.3.4) (2026-10-23)


### Bug Fixes

* **core:** order projection output wakes with job completion ([#82](https://github.com/kicksideai/kickside/issues/82)) ([5550708](https://github.com/kicksideai/kickside/commit/5550708a2c80ee064cd5a6bab6fa48de0f73e313))
* **core:** require Jobs lock ordering for projection completion ([#116](https://github.com/kicksideai/kickside/issues/116)) ([80d8ce9](https://github.com/kicksideai/kickside/commit/80d8ce992efe2dc435c0364ef40ce10a75489a41))

## [0.3.3](https://github.com/kicksideai/kickside/compare/core-v0.3.2...core-v0.3.3) (2026-10-22)


### Bug Fixes

* **core:** accept event type on pull requests ([#70](https://github.com/kicksideai/kickside/issues/70)) ([51b1fe4](https://github.com/kicksideai/kickside/commit/51b1fe4429c6d7d5365794406561498fafe9e911))
* **core:** pin retained input for projections already blocked ([8cda891](https://github.com/kicksideai/kickside/commit/8cda891d18782217af915c38c73516ab3f001e11))
* **core:** retain unread projection input through deterministic blocks ([9a58fd5](https://github.com/kicksideai/kickside/commit/9a58fd56507ada47e6b29adb2f9a6823bb917a38))
* **core:** serialize projection failures with removal ([94d940e](https://github.com/kicksideai/kickside/commit/94d940e1bdab5bc78d3a2e3664a1512ab5562d11))
* **jobs:** park deterministic projection failures without wake demand ([#83](https://github.com/kicksideai/kickside/issues/83)) ([2351ec4](https://github.com/kicksideai/kickside/commit/2351ec43eb07c6667393a5bd6dadc7eb3e6cdfa2))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## 0.3.2 (2026-10-17)

- Remove retired retention metadata and refresh packaged documentation.

## 0.3.1 (2026-10-16)

- Preserve database errors when reporting unverifiable thread keys.

- Bind verified legacy thread natural keys during boot migrations and report unverifiable rows without changing them.

## 0.2.2 (2026-10-09)

- Retain projection control failure kinds and native cause metadata.
- Fence target references when authority-blocked work resumes.
- Preserve native projection, workspace and thread-port failure metadata.
- Classify projection uniqueness from the atomic insert result.
- Preserve native errors through Core endpoint backing dispatch (9f70ef807)
- Return native Core provenance validation errors with stable codes (dfae4a59f)
- Retain native Contract cause metadata and query parameter errors (6ecd58f1f)
- Preserve native Execution validation errors and migrate trace consumers (5fda907df)

## 0.2.1 (2026-10-08)

- Preserve thread identity and event history when natural keys contain ambiguous separators.
- Assign separate identities to true collisions through an additive natural-key migration.

## 0.2.0 (2026-10-08)

- fix(core): preserve source integrity and converge resident lifecycle state (6e537e2e2)
- fix: owner delete pages continue when a peer advances the same teardown (R3-P01, R3-P02) (20981d1a9)
- End failed one-shot jobs dead, record projection slot failures on their cursor, and reclaim leftover owned jobs (6b07e66b2)
- Close lost run history, mark caught-up projections valid, and surface unclaimed due work (a64a696c7)
- Resolve thread update audiences from the stored thread (92b5de373)
- Commit declared primary threads with their components (cf3164c57)
- Deliver cursor waiter signals and thread updates under the threads identity (3ce46fb93)
- Notify the job pool and retention sweeper under their service identities (f9e4c900c)
- Default module member requirements to platform Members (a05332552)
- Commit a thread component and its thread row in one transaction (ee4b9bbdc)
- Notify the job worker pool after committed component lifecycle work (52a62010c)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(core): preserve declared producer event authorization (ad3a39c96)
- fix(http): retain published error library identities (ae7ddc9be)
- fix(core): accept published projection outputs without continuation flags (24748c795)
- Preserve bounded cleanup outcomes and durable continuation through deletion (78a2aff1f)
- Reduce Core retention discovery and locked thread reads (d0ec644b7)
- fix(projections): preserve due jobs and coalesce dispatch wakes (202379795)
- Page authorized job history through current owners (7f0414e9d)
- Keep current projection catch-up from rescheduling its job slot (cd82ea7eb)
- Converge thread fencing after concurrent owner purge (79f6a2a16)
- Reject subject-changing event identity retries (4480be38f)
- fix(core): select catch-up cursors directly and upgrade their broker (1c17e541d)
- feat(core): continue projection and cursor listings independently (c3cddb8e0)
- fix(core): observe committed component lifecycle through declared projections (269e77f15)
- knowledge: address the source projection through the current threads contract (1d4e362b7)
- Consolidate singleton admission and stop cancelled maintenance standbys (0713f7173)
- Preserve caller process options when spawning projection workers (d49e58ff7)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- fix(core): supervise projection failures and expose owner-scoped job history (2e2f609c5)
- fix(core): preserve process projection error exits (edd064804)
- release: kickside/core 0.1.126 and kickside/component 0.1.66 (thread subject versions, context expectations) (efbbdc2e2)
- Add subject-scoped expectations to thread appends (b3d8315ac)
- fix(core): grant host administrators Lifecycle sharing controls (398697f14)
- Honor shared components and align smoke checks with declared contracts (93b4e34dd)

## 0.1.123

Current published Hub version.
