# Changelog

## [0.1.67](https://github.com/kicksideai/kickside/compare/sessions-v0.1.66...sessions-v0.1.67) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.1.66](https://github.com/kicksideai/kickside/compare/sessions-v0.1.65...sessions-v0.1.66) (2027-01-02)


### Performance Improvements

* read the same data once ([#1714](https://github.com/kicksideai/kickside/issues/1714)) ([d6867e7](https://github.com/kicksideai/kickside/commit/d6867e7313a138b98c903d3c77541e7574e5a0a2))

## [0.1.65](https://github.com/kicksideai/kickside/compare/sessions-v0.1.64...sessions-v0.1.65) (2026-12-30)


### Bug Fixes

* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))
* **ui:** rebuild interface bundles with the current shared styles ([#1648](https://github.com/kicksideai/kickside/issues/1648)) ([33b4594](https://github.com/kicksideai/kickside/commit/33b4594d991c1847f378b3c37d2a338845685c5e))

## [0.1.64](https://github.com/kicksideai/kickside/compare/sessions-v0.1.63...sessions-v0.1.64) (2026-12-28)


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.1.63](https://github.com/kicksideai/kickside/compare/sessions-v0.1.62...sessions-v0.1.63) (2026-12-26)


### Bug Fixes

* **sessions:** cancel superseded approval-surface wait on rapid start or navigation ([#1613](https://github.com/kicksideai/kickside/issues/1613)) ([87b5ea1](https://github.com/kicksideai/kickside/commit/87b5ea1fb48b247edb2781b20791809127471852))

## [0.1.62](https://github.com/kicksideai/kickside/compare/sessions-v0.1.61...sessions-v0.1.62) (2026-12-26)


### Bug Fixes

* **sessions:** mount chat before sending first message so Host approval surface registers ([#1610](https://github.com/kicksideai/kickside/issues/1610)) ([baf4f63](https://github.com/kicksideai/kickside/commit/baf4f631f839aa68b4a46e76f5c5d5b8457d8a44))

## [0.1.61](https://github.com/kicksideai/kickside/compare/sessions-v0.1.60...sessions-v0.1.61) (2026-12-26)


### Bug Fixes

* **agents,sessions,channel:** grant ENCRYPTION_KEY policy to start-token packers and return CONFLICT on duplicate channel responder ([#1598](https://github.com/kicksideai/kickside/issues/1598)) ([3483936](https://github.com/kicksideai/kickside/commit/3483936403f41c825acf3efad94c9adddef49a02))

## [0.1.60](https://github.com/kicksideai/kickside/compare/sessions-v0.1.59...sessions-v0.1.60) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))

## [0.1.59](https://github.com/kicksideai/kickside/compare/sessions-v0.1.58...sessions-v0.1.59) (2026-12-25)


### Bug Fixes

* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.1.58](https://github.com/kicksideai/kickside/compare/sessions-v0.1.57...sessions-v0.1.58) (2026-12-25)


### Bug Fixes

* **app,sessions:** register host Tabler icons synchronously on boot for @iconify/vue and iconify-icon ([#1580](https://github.com/kicksideai/kickside/issues/1580)) ([ec37673](https://github.com/kicksideai/kickside/commit/ec37673f34143cffc2d37c5b2a99b9f700696166))

## [0.1.57](https://github.com/kicksideai/kickside/compare/sessions-v0.1.56...sessions-v0.1.57) (2026-12-25)


### Bug Fixes

* **sessions,automation:** bundle host Tabler icons offline and fix 390px automation layout ([#1552](https://github.com/kicksideai/kickside/issues/1552)) ([4204185](https://github.com/kicksideai/kickside/commit/42041853257e91164dca516145a167d4747f9fdd))
* **sessions:** hash long Inbox approval request_ids and declare tool_approval_ui on first chat message ([#1551](https://github.com/kicksideai/kickside/issues/1551)) ([39cd63b](https://github.com/kicksideai/kickside/commit/39cd63b87692e2144f75cef1d934c8a7de0d48a7))
* **sessions:** send the first chat message without the host's approval declaration ([#1567](https://github.com/kicksideai/kickside/issues/1567)) ([9f09835](https://github.com/kicksideai/kickside/commit/9f09835911f7214b3597c283732584c00e7c889e))

## [0.1.56](https://github.com/kicksideai/kickside/compare/sessions-v0.1.55...sessions-v0.1.56) (2026-12-24)


### Features

* **sessions:** a tool approval no chat window can show waits in the owner's Inbox ([#1373](https://github.com/kicksideai/kickside/issues/1373)) ([5b1a7f5](https://github.com/kicksideai/kickside/commit/5b1a7f53dfb5650b448f9b7b16b57be23fcea80d))
* **sessions:** Artifacts stays at the bottom of the chat list ([334b733](https://github.com/kicksideai/kickside/commit/334b733db0894ab980491b95a013535acd8c94fc))
* **sessions:** chats with the same date keep the order of the server ([fb5a4a6](https://github.com/kicksideai/kickside/commit/fb5a4a64f738b789e559b7f7e004117eaefb23e1))
* **sessions:** the chat list loads older chats at its end ([809de13](https://github.com/kicksideai/kickside/commit/809de1321af74c0c9beebd7323bb7820a6662233))


### Bug Fixes

* **modules:** ship user-facing Hub READMEs and add contract guard ([#1522](https://github.com/kicksideai/kickside/issues/1522)) ([787696f](https://github.com/kicksideai/kickside/commit/787696f0be06ee0a2e5212ddaa94c4346493b133))
* **sessions:** the empty chat list speaks of chats ([1457090](https://github.com/kicksideai/kickside/commit/1457090960ed078a471c3bb99c66478cf54dff1e))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.1.55](https://github.com/kicksideai/kickside/compare/sessions-v0.1.54...sessions-v0.1.55) (2026-12-22)


### Bug Fixes

* **sessions:** a closed chat does not offer Start chat again ([#1442](https://github.com/kicksideai/kickside/issues/1442)) ([d037164](https://github.com/kicksideai/kickside/commit/d03716483228b92d1cd6dc64cca991f7d0234b73))
* **ui:** severity text reads in both themes, in every module ([#1395](https://github.com/kicksideai/kickside/issues/1395)) ([41452fa](https://github.com/kicksideai/kickside/commit/41452fa1c8a5e8b70dbc5aa72adc85451462aedf))

## [0.1.54](https://github.com/kicksideai/kickside/compare/sessions-v0.1.53...sessions-v0.1.54) (2026-12-21)


### Bug Fixes

* **sessions, first-run, models, app:** Start chat keeps a click during a refresh; setup steps fit a phone ([#1389](https://github.com/kicksideai/kickside/issues/1389)) ([ef605e5](https://github.com/kicksideai/kickside/commit/ef605e5d1d9eb0950538af5dd808787326e315aa))
* **sessions, hub:** chat note links look like links, the match notice follows the selection, the chat tab waits for an agent ([#1350](https://github.com/kicksideai/kickside/issues/1350)) ([df9d22a](https://github.com/kicksideai/kickside/commit/df9d22af58548f52284f47e1bb1f55ce5a28ba9b))
* **ui:** long agent and model names stay on one line, and chat Markdown reads as a document ([#1380](https://github.com/kicksideai/kickside/issues/1380)) ([6f1a119](https://github.com/kicksideai/kickside/commit/6f1a1197e235fc8f71bf55cca3b6ce4fb8199bad))

## [0.1.53](https://github.com/kicksideai/kickside/compare/sessions-v0.1.52...sessions-v0.1.53) (2026-12-19)


### Bug Fixes

* **sessions:** an empty new chat tells an administrator to set up a model and create an agent, with links ([#1278](https://github.com/kicksideai/kickside/issues/1278)) ([023c716](https://github.com/kicksideai/kickside/commit/023c716f7ce208e612cb43dd87a5c4f7aa411f26))
* **sessions:** Start chat waits until the chat coordinator is ready ([#1267](https://github.com/kicksideai/kickside/issues/1267)) ([3e4aa45](https://github.com/kicksideai/kickside/commit/3e4aa456aa63efcada60883dcaac381df0b9991a))

## [0.1.52](https://github.com/kicksideai/kickside/compare/sessions-v0.1.51...sessions-v0.1.52) (2026-12-17)


### Bug Fixes

* **sessions:** bound the wait for the Host socket when a chat starts ([#1253](https://github.com/kicksideai/kickside/issues/1253)) ([255625f](https://github.com/kicksideai/kickside/commit/255625f18d658ca135e9cd52847f2fe395328bf8))

## [0.1.51](https://github.com/kicksideai/kickside/compare/sessions-v0.1.50...sessions-v0.1.51) (2026-12-17)


### Features

* **app:** one Chat entry and a menu that collapses in place ([#1243](https://github.com/kicksideai/kickside/issues/1243)) ([e72b3cf](https://github.com/kicksideai/kickside/commit/e72b3cf78cb61a2fa8da8b11e779186383b670c9))

## [0.1.50](https://github.com/kicksideai/kickside/compare/sessions-v0.1.49...sessions-v0.1.50) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.49](https://github.com/kicksideai/kickside/compare/sessions-v0.1.48...sessions-v0.1.49) (2026-12-10)


### Bug Fixes

* **app:** adopt Session 0.9.0 with full tool details ([#1136](https://github.com/kicksideai/kickside/issues/1136)) ([62e2b7b](https://github.com/kicksideai/kickside/commit/62e2b7bda71c5ecd69bdcb87110ead568efcd6c7))

## [0.1.48](https://github.com/kicksideai/kickside/compare/sessions-v0.1.47...sessions-v0.1.48) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.47](https://github.com/kicksideai/kickside/compare/sessions-v0.1.46...sessions-v0.1.47) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.1.46](https://github.com/kicksideai/kickside/compare/sessions-v0.1.45...sessions-v0.1.46) (2026-11-21)


### Bug Fixes

* **sessions:** use the published danger token for error messages ([#866](https://github.com/kicksideai/kickside/issues/866)) ([43551e8](https://github.com/kicksideai/kickside/commit/43551e8c65352531035f0ab8124c95c5b5dedd9c))

## [0.1.45](https://github.com/kicksideai/kickside/compare/sessions-v0.1.44...sessions-v0.1.45) (2026-11-20)


### Features

* configure new chat appearance (EE2-2867) ([#735](https://github.com/kicksideai/kickside/issues/735)) ([7c070b2](https://github.com/kicksideai/kickside/commit/7c070b269e74339831ae25c34faa5a43631b423a))


### Bug Fixes

* **sessions:** update session and artifact inventory in real time (EE2-2887) ([#648](https://github.com/kicksideai/kickside/issues/648)) ([217f852](https://github.com/kicksideai/kickside/commit/217f8521daacab32432f3a55ee7a38887559ec00))

## [0.1.44](https://github.com/kicksideai/kickside/compare/sessions-v0.1.43...sessions-v0.1.44) (2026-11-19)


### Features

* **sessions:** land the chat drawer on main ([#511](https://github.com/kicksideai/kickside/issues/511)) ([264341f](https://github.com/kicksideai/kickside/commit/264341f54b9015566c5c14a76e621d13afa90c79))

## [0.1.43](https://github.com/kicksideai/kickside/compare/sessions-v0.1.42...sessions-v0.1.43) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))


### Performance Improvements

* load web component implementations on demand ([5c92725](https://github.com/kicksideai/kickside/commit/5c927252e8a4ed971a4c02cec57820896e1114a8))

## [0.1.42](https://github.com/kicksideai/kickside/compare/sessions-v0.1.41...sessions-v0.1.42) (2026-10-28)


### Bug Fixes

* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))

## [0.1.41](https://github.com/kicksideai/kickside/compare/sessions-v0.1.40...sessions-v0.1.41) (2026-10-22)


### Bug Fixes

* **app:** route host chat intents to the application chat ([11a4921](https://github.com/kicksideai/kickside/commit/11a4921f6ca31095e37d37e2222aeca9728737a6))

## 0.1.37 (2026-10-08)

- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(http): retain published error library identities (ae7ddc9be)
- test(sessions): prove declared source icons and own catalog lookups (d254bee7a)

## 0.1.34

Current published Hub version.
