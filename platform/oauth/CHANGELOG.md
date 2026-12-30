# Changelog

## [0.1.60](https://github.com/kicksideai/kickside/compare/oauth-v0.1.59...oauth-v0.1.60) (2026-12-30)


### Features

* **oauth:** support declarative oauth_callback_params allowlist ([#1645](https://github.com/kicksideai/kickside/issues/1645)) ([b741611](https://github.com/kicksideai/kickside/commit/b741611b1c686f7299896a30c0a236ead949f532))

## [0.1.59](https://github.com/kicksideai/kickside/compare/oauth-v0.1.58...oauth-v0.1.59) (2026-12-27)


### Bug Fixes

* **oauth:** bound callback lookup retries and cap concurrent retry-miss slots ([#1617](https://github.com/kicksideai/kickside/issues/1617)) ([eb481af](https://github.com/kicksideai/kickside/commit/eb481afab1ee07e64c27f7180569db9e8c57a788))

## [0.1.58](https://github.com/kicksideai/kickside/compare/oauth-v0.1.57...oauth-v0.1.58) (2026-12-27)


### Bug Fixes

* **oauth:** retry negotiator registry lookup during Raft replication in callback_waiter ([#1615](https://github.com/kicksideai/kickside/issues/1615)) ([549be55](https://github.com/kicksideai/kickside/commit/549be55d4070a0927c874cef76ba0650fc2864ca))

## [0.1.57](https://github.com/kicksideai/kickside/compare/oauth-v0.1.56...oauth-v0.1.57) (2026-12-26)


### Bug Fixes

* **security:** mark encryption_key env entries private and redact remaining platform HTTP 5xx errors ([#1595](https://github.com/kicksideai/kickside/issues/1595)) ([0178323](https://github.com/kicksideai/kickside/commit/01783233518539675248febbfd9a8d75cb60b802))

## [0.1.56](https://github.com/kicksideai/kickside/compare/oauth-v0.1.55...oauth-v0.1.56) (2026-12-25)


### Bug Fixes

* **transfer,oauth,core,jobs,security:** validate bundle part paths and handle ternary retryable errors ([#1585](https://github.com/kicksideai/kickside/issues/1585)) ([a89bb73](https://github.com/kicksideai/kickside/commit/a89bb731ac4f01a26126357e1496154e67ae2611))

## [0.1.55](https://github.com/kicksideai/kickside/compare/oauth-v0.1.54...oauth-v0.1.55) (2026-12-25)


### Bug Fixes

* **oauth,settings:** enforce component access checks, secret read defaults, and AAD binding ([#1559](https://github.com/kicksideai/kickside/issues/1559)) ([febb2b0](https://github.com/kicksideai/kickside/commit/febb2b0a77597a4f616935d6e3c54eb1604af280))

## [0.1.54](https://github.com/kicksideai/kickside/compare/oauth-v0.1.53...oauth-v0.1.54) (2026-12-24)


### Features

* **oauth:** a refused authorization shows the provider's declared reason ([55499de](https://github.com/kicksideai/kickside/commit/55499de5078cf5491d43010ee16bbea6837c1095))
* **oauth:** report the public callback address with the providers ([5d2fd8a](https://github.com/kicksideai/kickside/commit/5d2fd8a6d56e1cd6c2fe8ff212bfd3cedf204e0e))
* **oauth:** say in plain words that a service is not set up yet ([a3620eb](https://github.com/kicksideai/kickside/commit/a3620ebc845bdf5b6dff50738ad09d3ece5ec6d2))
* **oauth:** say when the service asks the person to confirm access again ([d9972b4](https://github.com/kicksideai/kickside/commit/d9972b4459041a1ca8074a25146e332a8f5376d7))
* **oauth:** tell the person in plain words why a connection needs a reconnect ([df1fe01](https://github.com/kicksideai/kickside/commit/df1fe0117b948e35307a4c9483d5b64f197e47dc))
* **oauth:** tenant endpoints, provider error texts and reconnection for interaction and consent codes ([ccd5877](https://github.com/kicksideai/kickside/commit/ccd5877132fb25fd4abde7dc594ee130993ff830))


### Bug Fixes

* **oauth:** a refresh releases its connection's name before it ends ([e2fd875](https://github.com/kicksideai/kickside/commit/e2fd8752e88a21e7bb444c0d9b25aead46ed2713))
* **oauth:** one refresh at a time per connection, declared token fields and idle keep-alive ([ef84017](https://github.com/kicksideai/kickside/commit/ef8401745da5678ed4d95f3264b93e8803251166))

## [0.1.53](https://github.com/kicksideai/kickside/compare/oauth-v0.1.52...oauth-v0.1.53) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.1.52](https://github.com/kicksideai/kickside/compare/oauth-v0.1.51...oauth-v0.1.52) (2026-12-19)


### Bug Fixes

* **platform:** oauth, models, hub and core retention wait for their migrations ([#1308](https://github.com/kicksideai/kickside/issues/1308)) ([6f10d84](https://github.com/kicksideai/kickside/commit/6f10d84d8f8b216b3a6896cf230c4f2ea3299033))

## [0.1.51](https://github.com/kicksideai/kickside/compare/oauth-v0.1.50...oauth-v0.1.51) (2026-12-15)


### Bug Fixes

* **identity:** restore upgrade steps for account links and OAuth refresh ([#1217](https://github.com/kicksideai/kickside/issues/1217)) ([36e11ad](https://github.com/kicksideai/kickside/commit/36e11ad833d376457a242f3586355b0f41db61f7))

## [0.1.50](https://github.com/kicksideai/kickside/compare/oauth-v0.1.49...oauth-v0.1.50) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.49](https://github.com/kicksideai/kickside/compare/oauth-v0.1.48...oauth-v0.1.49) (2026-12-12)


### Bug Fixes

* deny private egress from public URL fetchers ([#1166](https://github.com/kicksideai/kickside/issues/1166)) ([42c8994](https://github.com/kicksideai/kickside/commit/42c899471428966c3156e5a45899955c7f064e94))
* keep credentials out of platform reports and model snapshots ([#1169](https://github.com/kicksideai/kickside/issues/1169)) ([3d65017](https://github.com/kicksideai/kickside/commit/3d6501756558f8c88d3b3a300134da2643fe9342))

## [0.1.48](https://github.com/kicksideai/kickside/compare/oauth-v0.1.47...oauth-v0.1.48) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.47](https://github.com/kicksideai/kickside/compare/oauth-v0.1.46...oauth-v0.1.47) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.1.46](https://github.com/kicksideai/kickside/compare/oauth-v0.1.45...oauth-v0.1.46) (2026-11-28)


### Features

* connect accounts from the chat; nav fan-out, surface base-path and shell link fixes ([#998](https://github.com/kicksideai/kickside/issues/998)) ([ae4a7df](https://github.com/kicksideai/kickside/commit/ae4a7df5ee8fdc77a93d88b1d3834c9599d008ce))

## [0.1.45](https://github.com/kicksideai/kickside/compare/oauth-v0.1.44...oauth-v0.1.45) (2026-11-19)


### Bug Fixes

* keep secret operations in owning module frames ([#483](https://github.com/kicksideai/kickside/issues/483)) ([47f4f8a](https://github.com/kicksideai/kickside/commit/47f4f8af2dba69d4b8e818ab78530ec6fad12be9))

## [0.1.44](https://github.com/kicksideai/kickside/compare/oauth-v0.1.43...oauth-v0.1.44) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.1.43](https://github.com/kicksideai/kickside/compare/oauth-v0.1.42...oauth-v0.1.43) (2026-11-09)


### Bug Fixes

* rebuild six packages without baked default bindings ([#403](https://github.com/kicksideai/kickside/issues/403)) ([28bdfe1](https://github.com/kicksideai/kickside/commit/28bdfe1020d7c0ef35bc6b383f324a7c86d9042e))

## [0.1.42](https://github.com/kicksideai/kickside/compare/oauth-v0.1.41...oauth-v0.1.42) (2026-10-28)


### Bug Fixes

* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.1.41](https://github.com/kicksideai/kickside/compare/oauth-v0.1.40...oauth-v0.1.41) (2026-10-26)


### Bug Fixes

* **oauth:** complete cleanup when the connection row is already gone ([c4dc409](https://github.com/kicksideai/kickside/commit/c4dc409367add2ecd932a37e775648c4fe53b557))
* **oauth:** complete orphaned connection teardown ([160e05b](https://github.com/kicksideai/kickside/commit/160e05b5c069c253d5a4ea7920798f1979fe2eb9))

## [0.1.40](https://github.com/kicksideai/kickside/compare/oauth-v0.1.39...oauth-v0.1.40) (2026-10-22)


### Bug Fixes

* **oauth:** authorize runtime config and await callback readiness ([#89](https://github.com/kicksideai/kickside/issues/89)) ([54f96c6](https://github.com/kicksideai/kickside/commit/54f96c60e9ed316e9a87a80baad1c6222afbab26))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## [0.1.39](https://github.com/kicksideai/kickside/compare/oauth-v0.1.38...oauth-v0.1.39) (2026-10-21)


### Features

* **connection:** support native productivity provider adapters ([#43](https://github.com/kicksideai/kickside/issues/43)) ([1efcf58](https://github.com/kicksideai/kickside/commit/1efcf58af4a637bde446dcf2902ece5eb866c90c))

## [0.1.38](https://github.com/kicksideai/kickside/compare/oauth-v0.1.37...oauth-v0.1.38) (2026-10-20)


### Features

* **oauth:** support resource-specific provider options and issuer validation ([#37](https://github.com/kicksideai/kickside/issues/37)) ([fb172f1](https://github.com/kicksideai/kickside/commit/fb172f15dcc32688a520f2b90476a7374efc0121))

## 0.1.33 (2026-10-08)

- Deliver scope reconcile, OAuth, upload and profile signals under service identities (90ce38da7)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(http): retain published error library identities (ae7ddc9be)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)
- Reply to OAuth callbacks while preserving release and delivery errors (6be0da039)
- Preserve OAuth token input extensions and exact deadline assertions (1c9201c52)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- fix(oauth): honor offline grants and preserve automatic renewal (EE2-2445) (16fbe4248)

## 0.1.31

Current published Hub version.
