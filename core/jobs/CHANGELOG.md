# Changelog

## [0.1.119](https://github.com/kicksideai/kickside/compare/jobs-v0.1.118...jobs-v0.1.119) (2027-01-02)


### Performance Improvements

* read the same data once ([#1714](https://github.com/kicksideai/kickside/issues/1714)) ([d6867e7](https://github.com/kicksideai/kickside/commit/d6867e7313a138b98c903d3c77541e7574e5a0a2))

## [0.1.118](https://github.com/kicksideai/kickside/compare/jobs-v0.1.117...jobs-v0.1.118) (2026-12-28)


### Features

* **retention:** harden defaults, add per-workflow run cap, admin Settings UI, SQLite reclaim, and docs ([#1632](https://github.com/kicksideai/kickside/issues/1632)) ([91736c0](https://github.com/kicksideai/kickside/commit/91736c00e73b4867ac07b27293b74094a21e4dde))

## [0.1.117](https://github.com/kicksideai/kickside/compare/jobs-v0.1.116...jobs-v0.1.117) (2026-12-25)


### Bug Fixes

* **transfer,oauth,core,jobs,security:** validate bundle part paths and handle ternary retryable errors ([#1585](https://github.com/kicksideai/kickside/issues/1585)) ([a89bb73](https://github.com/kicksideai/kickside/commit/a89bb731ac4f01a26126357e1496154e67ae2611))

## [0.1.116](https://github.com/kicksideai/kickside/compare/jobs-v0.1.115...jobs-v0.1.116) (2026-12-25)


### Features

* **retention:** bound loop job runs, active receipts, abandoned uploads, undo history, and SQLite freelist ([#1549](https://github.com/kicksideai/kickside/issues/1549)) ([28372d2](https://github.com/kicksideai/kickside/commit/28372d260d57097df36f779fdf90fa2c003b41b2))


### Bug Fixes

* **core/jobs:** do not trap parent pool link in coordinator so terminated pools never orphan it ([#1556](https://github.com/kicksideai/kickside/issues/1556)) ([3876914](https://github.com/kicksideai/kickside/commit/387691455ea083bf235bf7392a56d82e5940ef2f))
* **jobs:** retry transient raft errors during singleton claim ([#1538](https://github.com/kicksideai/kickside/issues/1538)) ([c5418dc](https://github.com/kicksideai/kickside/commit/c5418dc670b49ab06ca742323c6142bfa8037fe3))

## [0.1.115](https://github.com/kicksideai/kickside/compare/jobs-v0.1.114...jobs-v0.1.115) (2026-12-24)


### Bug Fixes

* **core/jobs:** wake local pool first in coordinator and add bounded due-backlog watchdog ([#1535](https://github.com/kicksideai/kickside/issues/1535)) ([7d82d2a](https://github.com/kicksideai/kickside/commit/7d82d2a861436d55387761e1593f515ab70de65c))

## [0.1.114](https://github.com/kicksideai/kickside/compare/jobs-v0.1.113...jobs-v0.1.114) (2026-12-24)


### Features

* **core/jobs:** distributed per-node worker pools, thin coordinator, and zero-Raft hot path ([#1521](https://github.com/kicksideai/kickside/issues/1521)) ([26044f2](https://github.com/kicksideai/kickside/commit/26044f26f46fe1b433b08b6eb5da576185a51c69))


### Bug Fixes

* **cluster:** cluster-mode failover hardening, pg cache/scope sync, EVENTUAL policies, and --profile cluster ([#1513](https://github.com/kicksideai/kickside/issues/1513)) ([722f87b](https://github.com/kicksideai/kickside/commit/722f87bf715740ba6c061e06590eea6b9db5ce75))
* **cluster:** standby backoff, scope reconcile conflict retry, and webhook 413 mapping ([#1524](https://github.com/kicksideai/kickside/issues/1524)) ([d1246df](https://github.com/kicksideai/kickside/commit/d1246dfa19974b4b8a2036adfb07a977284d096e))
* **core/jobs:** restore CONSISTENT lookup fallback and coordinator wakes on deferred/fenced retries ([#1530](https://github.com/kicksideai/kickside/issues/1530)) ([da807fa](https://github.com/kicksideai/kickside/commit/da807faf68bdd6d34c30a2e5fc7098e6db8b42bb))
* **core:** enforce native error conventions across core modules ([b13811a](https://github.com/kicksideai/kickside/commit/b13811aaaa2aa0b6f2b942647c5a93ea69bf67c0))
* **workflows:** a run that waits for a person holds no run slot and closes its reviews when it ends ([#1473](https://github.com/kicksideai/kickside/issues/1473)) ([966eadc](https://github.com/kicksideai/kickside/commit/966eadc5ee273c506cbe93c5aa680f9e73a1db7f))

## [0.1.113](https://github.com/kicksideai/kickside/compare/jobs-v0.1.112...jobs-v0.1.113) (2026-12-22)


### Bug Fixes

* **jobs:** unregister pool singleton on drain timeout and log configured loop count at debug ([#1445](https://github.com/kicksideai/kickside/issues/1445)) ([b7c6778](https://github.com/kicksideai/kickside/commit/b7c6778738f481a16c65cbba27573ee660a05d6a))
* **ui-kit,jobs,security,ui,widgets:** dialogs close with Escape, settings scroll on phones and show Background jobs ([#1459](https://github.com/kicksideai/kickside/issues/1459)) ([b941c05](https://github.com/kicksideai/kickside/commit/b941c05246064bddd67d287fae460f8b8631bd3f))

## [0.1.112](https://github.com/kicksideai/kickside/compare/jobs-v0.1.111...jobs-v0.1.112) (2026-12-21)


### Features

* **security:** owning modules publish a consumer group for their runtime policies ([#1363](https://github.com/kicksideai/kickside/issues/1363)) ([a5d1805](https://github.com/kicksideai/kickside/commit/a5d1805e0b561c0d32fc0f84f63845267a6778e7))

## [0.1.111](https://github.com/kicksideai/kickside/compare/jobs-v0.1.110...jobs-v0.1.111) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.1.110](https://github.com/kicksideai/kickside/compare/jobs-v0.1.109...jobs-v0.1.110) (2026-12-19)


### Bug Fixes

* **core:** jobs worker and lifecycle boot wait for migrations through wippy.migration:await ([#1314](https://github.com/kicksideai/kickside/issues/1314)) ([55acd11](https://github.com/kicksideai/kickside/commit/55acd11cf4808a22c8f8b5344685c75694e9447e))

## [0.1.109](https://github.com/kicksideai/kickside/compare/jobs-v0.1.108...jobs-v0.1.109) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.108](https://github.com/kicksideai/kickside/compare/jobs-v0.1.107...jobs-v0.1.108) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.107](https://github.com/kicksideai/kickside/compare/jobs-v0.1.106...jobs-v0.1.107) (2026-12-08)


### Bug Fixes

* restore green main for the workload identity release ([#1109](https://github.com/kicksideai/kickside/issues/1109)) ([eb3358c](https://github.com/kicksideai/kickside/commit/eb3358ce8675843bc974c10062026d8bbeece787))

## [0.1.106](https://github.com/kicksideai/kickside/compare/jobs-v0.1.105...jobs-v0.1.106) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.1.105](https://github.com/kicksideai/kickside/compare/jobs-v0.1.104...jobs-v0.1.105) (2026-12-07)


### Bug Fixes

* **core:** drain unused retention state ([#1083](https://github.com/kicksideai/kickside/issues/1083)) ([03bbbfc](https://github.com/kicksideai/kickside/commit/03bbbfcc53d3d4c2870065e060dad7e3a69ba685))

## [0.1.104](https://github.com/kicksideai/kickside/compare/jobs-v0.1.103...jobs-v0.1.104) (2026-11-28)


### Bug Fixes

* **jobs:** correct completion, worker retries and claim defaults ([#995](https://github.com/kicksideai/kickside/issues/995)) ([201c0ba](https://github.com/kicksideai/kickside/commit/201c0bab39c2c394782215cd17aa1a23360e1a52))
* **jobs:** lock wake rows before job rows for single-job writes ([#1000](https://github.com/kicksideai/kickside/issues/1000)) ([22b6435](https://github.com/kicksideai/kickside/commit/22b643513674acea0a18fb8f2fbdd9483c30f80f))

## [0.1.103](https://github.com/kicksideai/kickside/compare/jobs-v0.1.102...jobs-v0.1.103) (2026-11-24)


### Bug Fixes

* **jobs:** hold cancellation until the execution child exits ([#961](https://github.com/kicksideai/kickside/issues/961)) ([8600126](https://github.com/kicksideai/kickside/commit/8600126f308d5c5accf832fb043b87590f3c9cf7))

## [0.1.102](https://github.com/kicksideai/kickside/compare/jobs-v0.1.101...jobs-v0.1.102) (2026-11-24)


### Bug Fixes

* **jobs:** commit run history with job outcomes and notify owners ([#956](https://github.com/kicksideai/kickside/issues/956)) ([a0c6c5c](https://github.com/kicksideai/kickside/commit/a0c6c5c73552d6bf0a07ef5e5f4aee6af377721b))
* **jobs:** read override provenance from older Settings releases ([#958](https://github.com/kicksideai/kickside/issues/958)) ([9427266](https://github.com/kicksideai/kickside/commit/942726652171dacded7b7a46884fdeb1f0d73068))

## [0.1.101](https://github.com/kicksideai/kickside/compare/jobs-v0.1.100...jobs-v0.1.101) (2026-11-22)


### Bug Fixes

* **jobs:** expose the previous watchdog timeout to the next claim ([#892](https://github.com/kicksideai/kickside/issues/892)) ([578e216](https://github.com/kicksideai/kickside/commit/578e2163debd8beb98a59b2907c40e814a1e9cdc))

## [0.1.100](https://github.com/kicksideai/kickside/compare/jobs-v0.1.99...jobs-v0.1.100) (2026-11-21)


### Bug Fixes

* **jobs:** adopt retained queues and interrupted thread cleanup ([#870](https://github.com/kicksideai/kickside/issues/870)) ([c6e9273](https://github.com/kicksideai/kickside/commit/c6e927307291d14b8b2c347b227c718332ae805f))

## [0.1.99](https://github.com/kicksideai/kickside/compare/jobs-v0.1.98...jobs-v0.1.99) (2026-11-21)


### Bug Fixes

* **jobs:** keep dispatch stack depth bounded ([#831](https://github.com/kicksideai/kickside/issues/831)) ([eb0b289](https://github.com/kicksideai/kickside/commit/eb0b28989556e1837c5024fe7cb8ec8dba7eacf1))

## [0.1.98](https://github.com/kicksideai/kickside/compare/jobs-v0.1.97...jobs-v0.1.98) (2026-11-20)


### Bug Fixes

* **jobs:** bound wake fanout retention scans ([#792](https://github.com/kicksideai/kickside/issues/792)) ([96d28c9](https://github.com/kicksideai/kickside/commit/96d28c96a1b162c86eb8790d74e6480cda367943))

## [0.1.97](https://github.com/kicksideai/kickside/compare/jobs-v0.1.96...jobs-v0.1.97) (2026-11-20)


### Bug Fixes

* **jobs:** remove legacy thread foreign key cascades ([#789](https://github.com/kicksideai/kickside/issues/789)) ([b839854](https://github.com/kicksideai/kickside/commit/b839854dc37a4eb77937cd8c8246f94a0f9250a6))

## [0.1.96](https://github.com/kicksideai/kickside/compare/jobs-v0.1.95...jobs-v0.1.96) (2026-11-19)


### Bug Fixes

* **jobs:** keep expired leases scheduled for reclaim ([#671](https://github.com/kicksideai/kickside/issues/671)) ([e4d61ac](https://github.com/kicksideai/kickside/commit/e4d61acdc75d65ec283f3d30ee9de2884132fd1e))

## [0.1.95](https://github.com/kicksideai/kickside/compare/jobs-v0.1.94...jobs-v0.1.95) (2026-11-19)


### Bug Fixes

* **jobs:** recover singleton handoff after owner exit ([#657](https://github.com/kicksideai/kickside/issues/657)) ([b00a6ce](https://github.com/kicksideai/kickside/commit/b00a6ce35099d7f4e8b5aa9ba5c402dfd6a2c357))

## [0.1.94](https://github.com/kicksideai/kickside/compare/jobs-v0.1.93...jobs-v0.1.94) (2026-11-19)


### Bug Fixes

* **jobs:** bound completed fence expiry inspection ([#646](https://github.com/kicksideai/kickside/issues/646)) ([7548fcb](https://github.com/kicksideai/kickside/commit/7548fcbf7bd9e9109bf26705612aca2ee5e88df7))
* **jobs:** retire empty thread fences after slot purge ([#645](https://github.com/kicksideai/kickside/issues/645)) ([1f84bcf](https://github.com/kicksideai/kickside/commit/1f84bcfc15c11b6b3c36b9f09fd7fd98bdca1ddd))

## [0.1.93](https://github.com/kicksideai/kickside/compare/jobs-v0.1.92...jobs-v0.1.93) (2026-11-19)


### Bug Fixes

* **jobs:** bound completed fence retention inspection ([#637](https://github.com/kicksideai/kickside/issues/637)) ([9819572](https://github.com/kicksideai/kickside/commit/9819572532af56cd5d4fb70ab6cbd11af9822635))

## [0.1.92](https://github.com/kicksideai/kickside/compare/jobs-v0.1.91...jobs-v0.1.92) (2026-11-19)


### Bug Fixes

* **jobs:** detach independent links during thread cleanup ([#628](https://github.com/kicksideai/kickside/issues/628)) ([b44ab06](https://github.com/kicksideai/kickside/commit/b44ab064611734492311c4cda63f29cf20668321))

## [0.1.91](https://github.com/kicksideai/kickside/compare/jobs-v0.1.90...jobs-v0.1.91) (2026-11-19)


### Bug Fixes

* **jobs:** guard replacement thread cleanup sequences ([#624](https://github.com/kicksideai/kickside/issues/624)) ([8e715ed](https://github.com/kicksideai/kickside/commit/8e715ede1a265bab118732f658719c146871e0d3))

## [0.1.90](https://github.com/kicksideai/kickside/compare/jobs-v0.1.89...jobs-v0.1.90) (2026-11-19)


### Bug Fixes

* **jobs:** deliver terminal outcomes and preserve upload retry ([#474](https://github.com/kicksideai/kickside/issues/474)) ([d1e19d1](https://github.com/kicksideai/kickside/commit/d1e19d1666c659f61779c87e2e02f5a65782106d))

## [0.1.89](https://github.com/kicksideai/kickside/compare/jobs-v0.1.88...jobs-v0.1.89) (2026-11-19)


### Features

* **jobs:** enforce opt-in execution progress deadlines ([#596](https://github.com/kicksideai/kickside/issues/596)) ([7f8f7fa](https://github.com/kicksideai/kickside/commit/7f8f7fa8eeb10a1fe0bc2c797efb1eb56c4a0074))

## [0.1.88](https://github.com/kicksideai/kickside/compare/jobs-v0.1.87...jobs-v0.1.88) (2026-11-19)


### Features

* **jobs:** retain job history per job type ([#530](https://github.com/kicksideai/kickside/issues/530)) ([bd6e9e7](https://github.com/kicksideai/kickside/commit/bd6e9e7ccc8bb54b0db3b33225e1864e6f9835a8))


### Bug Fixes

* **core:** commit thread teardown pages atomically ([#576](https://github.com/kicksideai/kickside/issues/576)) ([5f934f0](https://github.com/kicksideai/kickside/commit/5f934f05dc51d165db195168d75fe350ad701492))

## [0.1.87](https://github.com/kicksideai/kickside/compare/jobs-v0.1.86...jobs-v0.1.87) (2026-11-19)


### Features

* **core:** checkpoint supervised projections under the Jobs lease ([#585](https://github.com/kicksideai/kickside/issues/585)) ([f6a586b](https://github.com/kicksideai/kickside/commit/f6a586b2bc5841078e076c4ef1fedd2e45d28af3))

## [0.1.86](https://github.com/kicksideai/kickside/compare/jobs-v0.1.85...jobs-v0.1.86) (2026-11-19)


### Bug Fixes

* **jobs:** bound thread cleanup and serialize run links ([#574](https://github.com/kicksideai/kickside/issues/574)) ([36390d3](https://github.com/kicksideai/kickside/commit/36390d30d730cbf98070cea7ac631c0ad953766e))

## [0.1.85](https://github.com/kicksideai/kickside/compare/jobs-v0.1.84...jobs-v0.1.85) (2026-11-19)


### Features

* **jobs:** allow demand to advance optional rearm deadlines ([#561](https://github.com/kicksideai/kickside/issues/561)) ([5bdfdbf](https://github.com/kicksideai/kickside/commit/5bdfdbf630afbc77405b42702a0d32908d67f137))


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.1.84](https://github.com/kicksideai/kickside/compare/jobs-v0.1.83...jobs-v0.1.84) (2026-11-19)


### Bug Fixes

* **jobs:** prune workers by lease liveness ([#525](https://github.com/kicksideai/kickside/issues/525)) ([5108208](https://github.com/kicksideai/kickside/commit/5108208556e4085cf25734a5f8d0eb24b76ca383))
* **models:** probe first-party OpenAI generation through Responses ([#559](https://github.com/kicksideai/kickside/issues/559)) ([2e3eea9](https://github.com/kicksideai/kickside/commit/2e3eea93c4eddae321e27f8b34f87ae9d28e2ca8))

## [0.1.83](https://github.com/kicksideai/kickside/compare/jobs-v0.1.82...jobs-v0.1.83) (2026-11-19)


### Bug Fixes

* **jobs:** bound pool shutdown without interrupting planned drains ([#552](https://github.com/kicksideai/kickside/issues/552)) ([d18abd2](https://github.com/kicksideai/kickside/commit/d18abd2fb96215dc025542ed232fd93ca1e2324e))
* **jobs:** bound retention pages across blocked history ([#517](https://github.com/kicksideai/kickside/issues/517)) ([286818c](https://github.com/kicksideai/kickside/commit/286818ca89dc00d3d645a469675f2aa867f7f370))
* **jobs:** close the run of a cancelled execution when cancellation settles ([#526](https://github.com/kicksideai/kickside/issues/526)) ([452a15e](https://github.com/kicksideai/kickside/commit/452a15e51c0268cf1f435b9393e19969bc1ee2d4))
* **jobs:** keep the runtime policy readable during live upgrades ([#567](https://github.com/kicksideai/kickside/issues/567)) ([201033d](https://github.com/kicksideai/kickside/commit/201033dd8305b502e46a88dd57fd29dcb9022048))
* **jobs:** preserve running executions on pool cancellation ([#564](https://github.com/kicksideai/kickside/issues/564)) ([f48642e](https://github.com/kicksideai/kickside/commit/f48642eb20431096508f754209b48e3ab84c67ae))

## [0.1.82](https://github.com/kicksideai/kickside/compare/jobs-v0.1.81...jobs-v0.1.82) (2026-11-17)


### Bug Fixes

* **core:** expose projection failures and restore active slot wakes ([#505](https://github.com/kicksideai/kickside/issues/505)) ([e44a75f](https://github.com/kicksideai/kickside/commit/e44a75f6edcbde07a5f4e9ed21aa1bc56b77baba))
* **jobs:** bound worker deadline lookups through existing indexes ([#520](https://github.com/kicksideai/kickside/issues/520)) ([85f689a](https://github.com/kicksideai/kickside/commit/85f689a65446f8ecd99091394711a261d071b98c))
* **jobs:** use runtime time for deadlines and due reads ([#514](https://github.com/kicksideai/kickside/issues/514)) ([9be2140](https://github.com/kicksideai/kickside/commit/9be214064d586735b4bb0dd1580c03c7088c15e0))

## [0.1.81](https://github.com/kicksideai/kickside/compare/jobs-v0.1.80...jobs-v0.1.81) (2026-11-16)


### Bug Fixes

* **jobs:** bound operator health reads with existing indexes ([#478](https://github.com/kicksideai/kickside/issues/478)) ([f806c8c](https://github.com/kicksideai/kickside/commit/f806c8c02cacd2b1d3a1b679a187909c9a47aab7))

## [0.1.80](https://github.com/kicksideai/kickside/compare/jobs-v0.1.79...jobs-v0.1.80) (2026-11-14)


### Bug Fixes

* **jobs:** allow owners to purge enumerated slots ([#490](https://github.com/kicksideai/kickside/issues/490)) ([4b4a250](https://github.com/kicksideai/kickside/commit/4b4a2509784a14d951f8fd599813744b940d1020))

## [0.1.79](https://github.com/kicksideai/kickside/compare/jobs-v0.1.78...jobs-v0.1.79) (2026-11-14)


### Features

* owner job listing and atomic automation reconfiguration ([#486](https://github.com/kicksideai/kickside/issues/486)) ([351f914](https://github.com/kicksideai/kickside/commit/351f914b54886ea28cbf24a1de7d6473e5385d2d))

## [0.1.78](https://github.com/kicksideai/kickside/compare/jobs-v0.1.77...jobs-v0.1.78) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.1.77](https://github.com/kicksideai/kickside/compare/jobs-v0.1.76...jobs-v0.1.77) (2026-11-13)


### Bug Fixes

* **jobs:** distinguish idle slots from due work on reads ([#454](https://github.com/kicksideai/kickside/issues/454)) ([26a3b89](https://github.com/kicksideai/kickside/commit/26a3b89cf66a721607ae29c30068f4ef626b27a1))

## [0.1.76](https://github.com/kicksideai/kickside/compare/jobs-v0.1.75...jobs-v0.1.76) (2026-11-10)


### Bug Fixes

* reserve round capacity without starving general jobs ([#401](https://github.com/kicksideai/kickside/issues/401)) ([b44ba27](https://github.com/kicksideai/kickside/commit/b44ba272f604a7d33685f7addc28351392a4ea15))

## [0.1.75](https://github.com/kicksideai/kickside/compare/jobs-v0.1.74...jobs-v0.1.75) (2026-11-09)


### Bug Fixes

* **jobs:** drain expired retention batches between dispatch turns ([#387](https://github.com/kicksideai/kickside/issues/387)) ([6cf2d65](https://github.com/kicksideai/kickside/commit/6cf2d65b4ae2ec5d597018d38e1da7906831794f))
* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))

## [0.1.74](https://github.com/kicksideai/kickside/compare/jobs-v0.1.73...jobs-v0.1.74) (2026-11-07)


### Bug Fixes

* **jobs:** keep the pool running while the Settings change scope is unavailable ([#349](https://github.com/kicksideai/kickside/issues/349)) ([a946d3e](https://github.com/kicksideai/kickside/commit/a946d3e209fa276408f5c2d79364021288481108))

## [0.1.73](https://github.com/kicksideai/kickside/compare/jobs-v0.1.72...jobs-v0.1.73) (2026-11-07)


### Bug Fixes

* **jobs:** treat a worker pool that exits before a nudge as absent ([#329](https://github.com/kicksideai/kickside/issues/329)) ([8b4f7d5](https://github.com/kicksideai/kickside/commit/8b4f7d532505478a8d9af8d6a364d5f69527bdf6))

## [0.1.72](https://github.com/kicksideai/kickside/compare/jobs-v0.1.71...jobs-v0.1.72) (2026-11-06)


### Bug Fixes

* **component:** authorize deletion dependencies and continue cleanup across error kinds ([f48c782](https://github.com/kicksideai/kickside/commit/f48c78267a60800793a40c46f8416c6ae8bb27f5))
* **jobs:** authorize Settings binding opens in policy readers ([7418606](https://github.com/kicksideai/kickside/commit/7418606521668f59cd3bb0a67b368c7f64ac0212))
* **jobs:** authorize Settings reads by method name ([a002d20](https://github.com/kicksideai/kickside/commit/a002d2045f7f28eec77c5c0f4c7b528cc0da87f5))

## [0.1.71](https://github.com/kicksideai/kickside/compare/jobs-v0.1.70...jobs-v0.1.71) (2026-11-05)


### Bug Fixes

* **jobs:** commit lease-loss history with the termination fence ([4a07c37](https://github.com/kicksideai/kickside/commit/4a07c372c1992449b39af4379952052483a9bc26))
* **jobs:** fence lease expiry and replace pending jobs atomically ([7304b94](https://github.com/kicksideai/kickside/commit/7304b94654503e4f566faf1dcad5ff261a2c4692))
* **jobs:** fence lease expiry and replace pending jobs atomically ([09fe7b8](https://github.com/kicksideai/kickside/commit/09fe7b830c5804c61a2139a0aa8193d0270abd3f))
* **jobs:** preserve termination intent and fenced lease ownership ([6ce13a2](https://github.com/kicksideai/kickside/commit/6ce13a2772d0bfb733524da5ffdff0877ac63bbe))
* **jobs:** preserve termination intent through worker failures ([caca58c](https://github.com/kicksideai/kickside/commit/caca58c3d337ef20fcfc6491914af456f9d5486b))
* **jobs:** settle supervisor lease loss before failure ([72bf2c4](https://github.com/kicksideai/kickside/commit/72bf2c4fe30a77aa133c02e0ba27c8a8313c97ab))

## [0.1.70](https://github.com/kicksideai/kickside/compare/jobs-v0.1.69...jobs-v0.1.70) (2026-11-03)


### Features

* **jobs:** apply live policy from Settings through the Jobs owner ([#215](https://github.com/kicksideai/kickside/issues/215)) ([879dad8](https://github.com/kicksideai/kickside/commit/879dad8215c9740fd0c8dcf782df9f7a01beea6c))

## [0.1.69](https://github.com/kicksideai/kickside/compare/jobs-v0.1.68...jobs-v0.1.69) (2026-11-03)


### Bug Fixes

* **jobs:** resume claims after registry-driven schema admission ([#290](https://github.com/kicksideai/kickside/issues/290)) ([86d3056](https://github.com/kicksideai/kickside/commit/86d30561c480b50b21e6e7e65947c5dd21bd45a7))

## [0.1.68](https://github.com/kicksideai/kickside/compare/jobs-v0.1.67...jobs-v0.1.68) (2026-11-02)


### Bug Fixes

* **jobs:** wait for schema before admitting upgraded claims ([1c030c0](https://github.com/kicksideai/kickside/commit/1c030c02e83c6fdf34ca6fb6b5aa674cd20f2fdc))

## [0.1.67](https://github.com/kicksideai/kickside/compare/jobs-v0.1.66...jobs-v0.1.67) (2026-10-30)


### Bug Fixes

* preserve knowledge ingestion authority across engines ([#257](https://github.com/kicksideai/kickside/issues/257)) ([023bbe8](https://github.com/kicksideai/kickside/commit/023bbe89f5fc80700007da189a7615a93d693078))

## [0.1.66](https://github.com/kicksideai/kickside/compare/jobs-v0.1.65...jobs-v0.1.66) (2026-10-30)


### Features

* **jobs:** add settings-backed worker capacity ([#210](https://github.com/kicksideai/kickside/issues/210)) ([d52aa4c](https://github.com/kicksideai/kickside/commit/d52aa4c51140f0cb5c1b5a4829e6207841ac2d12))

## [0.1.65](https://github.com/kicksideai/kickside/compare/jobs-v0.1.64...jobs-v0.1.65) (2026-10-29)


### Bug Fixes

* **jobs:** bootstrap PostgreSQL without Core migrations ([8abf7fb](https://github.com/kicksideai/kickside/commit/8abf7fbcb0582126311f0d79e268e059b08e20b1))
* **jobs:** own the updated_at trigger function ([#212](https://github.com/kicksideai/kickside/issues/212)) ([fd83397](https://github.com/kicksideai/kickside/commit/fd83397e6cda5c956f6362a77f4f7c565d226c5c))

## [0.1.64](https://github.com/kicksideai/kickside/compare/jobs-v0.1.63...jobs-v0.1.64) (2026-10-28)


### Features

* **jobs:** public post-commit nudge and slot purge on the facade ([#169](https://github.com/kicksideai/kickside/issues/169)) ([365567e](https://github.com/kicksideai/kickside/commit/365567eccb5bfc5abf03e52c1be1628493c25b24))

## [0.1.63](https://github.com/kicksideai/kickside/compare/jobs-v0.1.62...jobs-v0.1.63) (2026-10-28)


### Bug Fixes

* **jobs:** bound rows after database normalization ([38beea4](https://github.com/kicksideai/kickside/commit/38beea43703f3376779bbdefd28cf098bd421eab))
* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.1.62](https://github.com/kicksideai/kickside/compare/jobs-v0.1.61...jobs-v0.1.62) (2026-10-25)


### Bug Fixes

* **jobs:** fence thread-owned slot purges before locking jobs ([#139](https://github.com/kicksideai/kickside/issues/139)) ([f71f151](https://github.com/kicksideai/kickside/commit/f71f15129ef4023da645149c7902144e07ce40fe))
* **jobs:** serialize run retirement with thread cleanup ([#141](https://github.com/kicksideai/kickside/issues/141)) ([2eb0b69](https://github.com/kicksideai/kickside/commit/2eb0b6964d41141598964e99dd3e1e9a0b3fa460))

## [0.1.61](https://github.com/kicksideai/kickside/compare/jobs-v0.1.60...jobs-v0.1.61) (2026-10-23)


### Bug Fixes

* **core:** order projection output wakes with job completion ([#82](https://github.com/kicksideai/kickside/issues/82)) ([5550708](https://github.com/kicksideai/kickside/commit/5550708a2c80ee064cd5a6bab6fa48de0f73e313))

## [0.1.60](https://github.com/kicksideai/kickside/compare/jobs-v0.1.59...jobs-v0.1.60) (2026-10-22)


### Bug Fixes

* **automation:** repair drives that reference finished slot jobs ([#103](https://github.com/kicksideai/kickside/issues/103)) ([2e85f34](https://github.com/kicksideai/kickside/commit/2e85f3405600ccde7d7636010dc7e521630719f1))
* **jobs:** apply slot retry policy and structured retry floors ([#81](https://github.com/kicksideai/kickside/issues/81)) ([dfd3baa](https://github.com/kicksideai/kickside/commit/dfd3baa8d9e45c50119344f3786e1cd38b57ec3e))
* **jobs:** park deterministic projection failures without wake demand ([#83](https://github.com/kicksideai/kickside/issues/83)) ([2351ec4](https://github.com/kicksideai/kickside/commit/2351ec43eb07c6667393a5bd6dadc7eb3e6cdfa2))
* **jobs:** read child liveness before reclaim locks ([809fd16](https://github.com/kicksideai/kickside/commit/809fd162784cf380a17841214f186ccdf3b668eb))
* **jobs:** retry infrastructure failures independently of invocation policy ([#80](https://github.com/kicksideai/kickside/issues/80)) ([048967c](https://github.com/kicksideai/kickside/commit/048967c89552a9d95a287dd5a1089ca54cf02e1b))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## 0.1.59 (2026-10-17)

- Keep thread teardown consistent during concurrent lifecycle changes.

## 0.1.58 (2026-10-16)

- Cancel retired upload intent maintenance slots during boot migrations while preserving processing jobs and run history.

## 0.1.56 (2026-10-14)

- Measure unclaimed due work against the claim candidate cutoff and retain errors for work that remains unclaimed.

## 0.1.53 (2026-10-09)

- Preserve native Execution validation errors and migrate trace consumers (5fda907df)
- fix(jobs): preserve native failures and defer retries to durable scheduling (35bd3fc5b)
- fix(jobs): prioritize addressed projection catch-up (bb9802804)

## 0.1.52 (2026-10-08)

- test(jobs): guard live cancellation and every terminal retention state (bb6bc07b2)
- smoke: register HOT-UPDATE-INFLIGHT-EXACTLY-ONCE, JOBS-DUE-ALARM-EVIDENCE and JOBS-ASSIGN-EXITED-SLOT with their jobs harness guards; document the jobs upgrade drain bound (feb1ddff8)
- jobs: in-flight executions finish under their code across a hot upgrade; the pool upgrades in place with its slots; due-work alarm judged by evidence read before its claim (73e154776)
- fix(jobs): arm the dispatch deadline from the instant its claim judged (30dfa7b3e)
- fix(jobs): recycle a loop only when the registry moves past its version (7d9d70d77)
- fix(jobs,component): refuse components created by unattributed job targets (138993a82)
- End failed one-shot jobs dead, record projection slot failures on their cursor, and reclaim leftover owned jobs (6b07e66b2)
- Lease each claimed row past its recorded runs and refuse a bad row alone (0c2cd9dc4)
- Close lost run history, mark caught-up projections valid, and surface unclaimed due work (a64a696c7)
- Deliver lease releases and execution controls under Jobs identities (fef2b3f40)
- Notify the job pool and retention sweeper under their service identities (f9e4c900c)
- Default module member requirements to platform Members (a05332552)
- Notify the job worker pool after committed component lifecycle work (52a62010c)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(jobs): trap and settle linked child failures in supervision (ab79072e8)
- Reduce durable Jobs dispatch, wake, and completion work (22e13ca82)
- fix(jobs): reuse locked rows for complete byte checks (9c53d747b)
- fix(projections): preserve due jobs and coalesce dispatch wakes (202379795)
- Page authorized job history through current owners (7f0414e9d)
- Consolidate origin smoke setup, release scoping and dispatcher probes (b1a1e59f7)
- Share bounded slot purge commit handling (6215b368d)
- Normalize job deadlines and reclaim vanished singleton owners (c2da23b04)
- fix(jobs): validate exact lookup keys through the shared reader (fa7865b57)
- test: refresh harnesses and validate Jobs persistence fixtures (0fe1f9e44)
- fix(core): select catch-up cursors directly and upgrade their broker (1c17e541d)
- Read exact jobs through the owning query mechanism (a6fe6bb12)
- Consolidate singleton admission and stop cancelled maintenance standbys (0713f7173)
- Use canonical job ownership for scoped retention (c983c6a2b)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- fix(core): supervise projection failures and expose owner-scoped job history (2e2f609c5)
- Normalize job deadlines and settle concurrent slot cleanup (1d9304bd5)

## 0.1.49

Current published Hub version.
