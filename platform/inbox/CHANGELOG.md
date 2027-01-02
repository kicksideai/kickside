# Changelog

## [0.1.99](https://github.com/kicksideai/kickside/compare/inbox-v0.1.98...inbox-v0.1.99) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.1.98](https://github.com/kicksideai/kickside/compare/inbox-v0.1.97...inbox-v0.1.98) (2027-01-01)


### Bug Fixes

* **inbox:** attachments follow the message without an empty screen between them ([#1695](https://github.com/kicksideai/kickside/issues/1695)) ([07f9669](https://github.com/kicksideai/kickside/commit/07f966997e092702b8d7a41f5c90f5067eeec04b))

## [0.1.97](https://github.com/kicksideai/kickside/compare/inbox-v0.1.96...inbox-v0.1.97) (2026-12-30)


### Features

* **inbox,knowledge:** notices as steps to tick off, knowledge base descriptions on hover ([#1302](https://github.com/kicksideai/kickside/issues/1302)) ([b56f859](https://github.com/kicksideai/kickside/commit/b56f859177e8b42fd21a2bc7362016941bf61c45))


### Bug Fixes

* **inbox:** a deleted item is gone from the list at once ([#1653](https://github.com/kicksideai/kickside/issues/1653)) ([cb11ccb](https://github.com/kicksideai/kickside/commit/cb11ccb4f28322c57cad9110031d6835a8b64fdb))

## [0.1.96](https://github.com/kicksideai/kickside/compare/inbox-v0.1.95...inbox-v0.1.96) (2026-12-26)


### Bug Fixes

* **inbox:** add deterministic id tie-breaker to inbox list ordering ([#1600](https://github.com/kicksideai/kickside/issues/1600)) ([65cc57e](https://github.com/kicksideai/kickside/commit/65cc57e0344d2e1f73a8d73482ee1e4e33975baa))

## [0.1.95](https://github.com/kicksideai/kickside/compare/inbox-v0.1.94...inbox-v0.1.95) (2026-12-26)


### Bug Fixes

* **inbox:** separate row button from selection checkbox for valid ARIA semantics ([#1593](https://github.com/kicksideai/kickside/issues/1593)) ([7fcc96e](https://github.com/kicksideai/kickside/commit/7fcc96e491d701824599c0f7f962d270e7f4c319))
* **security:** mark encryption_key env entries private and redact remaining platform HTTP 5xx errors ([#1595](https://github.com/kicksideai/kickside/issues/1595)) ([0178323](https://github.com/kicksideai/kickside/commit/01783233518539675248febbfd9a8d75cb60b802))

## [0.1.94](https://github.com/kicksideai/kickside/compare/inbox-v0.1.93...inbox-v0.1.94) (2026-12-25)


### Bug Fixes

* **inbox:** declutter search and filter bar into dedicated toolbar ([#1574](https://github.com/kicksideai/kickside/issues/1574)) ([1fa25ef](https://github.com/kicksideai/kickside/commit/1fa25ef23ecdfe299c98d27ae0a7b01045d1ca57))

## [0.1.93](https://github.com/kicksideai/kickside/compare/inbox-v0.1.92...inbox-v0.1.93) (2026-12-25)


### Features

* **inbox:** add read/unread/archive state, bulk actions, agent traits, formatting polish, and embedded WC host contract ([#1555](https://github.com/kicksideai/kickside/issues/1555)) ([306b2af](https://github.com/kicksideai/kickside/commit/306b2af499b30cd2f2c8b08a50cd7752f8470e5d))

## [0.1.92](https://github.com/kicksideai/kickside/compare/inbox-v0.1.91...inbox-v0.1.92) (2026-12-24)


### Bug Fixes

* **inbox,blocks,users:** deliver Inbox reviews from bot-executed runs to the authorizing user ([f7c5a21](https://github.com/kicksideai/kickside/commit/f7c5a21bef72d392cf784542b5749f7625ea63c9))
* **inbox:** the open item's page stays when the item is read again ([#1450](https://github.com/kicksideai/kickside/issues/1450)) ([a757efd](https://github.com/kicksideai/kickside/commit/a757efd9fd7687b547800fc5ef5757d6733cece5))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))
* **ui:** compact headers and eliminate sparse strips across knowledge, users, models, inbox, and uploads ([#1511](https://github.com/kicksideai/kickside/issues/1511)) ([5c68f19](https://github.com/kicksideai/kickside/commit/5c68f19884a20c56253c520a37219112f3a433f2))
* **workflows:** a run that waits for a person holds no run slot and closes its reviews when it ends ([#1473](https://github.com/kicksideai/kickside/issues/1473)) ([966eadc](https://github.com/kicksideai/kickside/commit/966eadc5ee273c506cbe93c5aa680f9e73a1db7f))

## [0.1.91](https://github.com/kicksideai/kickside/compare/inbox-v0.1.90...inbox-v0.1.91) (2026-12-22)


### Bug Fixes

* **ui-kit,jobs,security,ui,widgets:** dialogs close with Escape, settings scroll on phones and show Background jobs ([#1459](https://github.com/kicksideai/kickside/issues/1459)) ([b941c05](https://github.com/kicksideai/kickside/commit/b941c05246064bddd67d287fae460f8b8631bd3f))

## [0.1.90](https://github.com/kicksideai/kickside/compare/inbox-v0.1.89...inbox-v0.1.90) (2026-12-21)


### Features

* **inbox:** an item that ends elsewhere stays open and says how; producers close items with a note; defaults for router, server and process host ([#1397](https://github.com/kicksideai/kickside/issues/1397)) ([f20c8fc](https://github.com/kicksideai/kickside/commit/f20c8fc6dc23218f15c556765c0b4d15fbc1530b))
* **workflows:** a wait says whether a person ends it, and where ([#1422](https://github.com/kicksideai/kickside/issues/1422)) ([bebeb55](https://github.com/kicksideai/kickside/commit/bebeb55c0a731f362727cba8c512202523a47a71))


### Bug Fixes

* **inbox:** a decided item is gone from the pending list when the answer arrives ([#1400](https://github.com/kicksideai/kickside/issues/1400)) ([d2b3739](https://github.com/kicksideai/kickside/commit/d2b3739dbc93a59faf620ded615bf83ef5f4feb7))
* **inbox:** cut titles and previews in the list carry their full text ([#1385](https://github.com/kicksideai/kickside/issues/1385)) ([de39c72](https://github.com/kicksideai/kickside/commit/de39c72730bdb7aacdd6e889cfafc6117d0ebe7a))
* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))
* **workflows:** report the true engine status from the Run Workflow tool ([#1417](https://github.com/kicksideai/kickside/issues/1417)) ([e6f31ca](https://github.com/kicksideai/kickside/commit/e6f31ca73657ffd2307521fe1c5fccf842495935))

## [0.1.89](https://github.com/kicksideai/kickside/compare/inbox-v0.1.88...inbox-v0.1.89) (2026-12-21)


### Bug Fixes

* **renderers,inbox:** markdown and inbox details fill the space their pane gives them ([#1327](https://github.com/kicksideai/kickside/issues/1327)) ([a53b587](https://github.com/kicksideai/kickside/commit/a53b5879103b6e55c7612c797ec4781b8763d404))

## [0.1.88](https://github.com/kicksideai/kickside/compare/inbox-v0.1.87...inbox-v0.1.88) (2026-12-19)


### Bug Fixes

* **inbox:** a link to an item opens that item, or says it cannot be opened ([#1279](https://github.com/kicksideai/kickside/issues/1279)) ([4a570fa](https://github.com/kicksideai/kickside/commit/4a570fa902353bd8002a4dfc54357c9dafe2b3cf))

## [0.1.87](https://github.com/kicksideai/kickside/compare/inbox-v0.1.86...inbox-v0.1.87) (2026-12-17)


### Bug Fixes

* **workflows:** end a rejected approval as a completed run ([#1251](https://github.com/kicksideai/kickside/issues/1251)) ([7dd9411](https://github.com/kicksideai/kickside/commit/7dd94118d29d28da35279070cc57931288d44215))

## [0.1.86](https://github.com/kicksideai/kickside/compare/inbox-v0.1.85...inbox-v0.1.86) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.85](https://github.com/kicksideai/kickside/compare/inbox-v0.1.84...inbox-v0.1.85) (2026-12-12)


### Bug Fixes

* **inbox:** delete an item whose creation event has left the history window ([#1162](https://github.com/kicksideai/kickside/issues/1162)) ([78c5309](https://github.com/kicksideai/kickside/commit/78c5309e066364b329c8a7b4971fb34220f3ef67))

## [0.1.84](https://github.com/kicksideai/kickside/compare/inbox-v0.1.83...inbox-v0.1.84) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.83](https://github.com/kicksideai/kickside/compare/inbox-v0.1.82...inbox-v0.1.83) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.1.82](https://github.com/kicksideai/kickside/compare/inbox-v0.1.81...inbox-v0.1.82) (2026-11-24)


### Bug Fixes

* **inbox:** show unavailable folders with a retry action ([#959](https://github.com/kicksideai/kickside/issues/959)) ([e03a179](https://github.com/kicksideai/kickside/commit/e03a1796f98f108e414f5e6aa22ecb3d1500731e))

## [0.1.81](https://github.com/kicksideai/kickside/compare/inbox-v0.1.80...inbox-v0.1.81) (2026-11-22)


### Bug Fixes

* **inbox:** identify the review arm on completion ([#906](https://github.com/kicksideai/kickside/issues/906)) ([a98d7cb](https://github.com/kicksideai/kickside/commit/a98d7cb72004a18b6fb6a05cd2bb73bee0a56bbf))

## [0.1.80](https://github.com/kicksideai/kickside/compare/inbox-v0.1.79...inbox-v0.1.80) (2026-11-21)


### Bug Fixes

* **inbox:** send new reviews only to the Flow runner ([#869](https://github.com/kicksideai/kickside/issues/869)) ([69c8a47](https://github.com/kicksideai/kickside/commit/69c8a47927392b979a082d596d0991e71014def8))

## [0.1.79](https://github.com/kicksideai/kickside/compare/inbox-v0.1.78...inbox-v0.1.79) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.1.78](https://github.com/kicksideai/kickside/compare/inbox-v0.1.77...inbox-v0.1.78) (2026-11-13)


### Bug Fixes

* align System settings navigation and administration panes ([#449](https://github.com/kicksideai/kickside/issues/449)) ([f113972](https://github.com/kicksideai/kickside/commit/f113972709e065c17ecc112b61cc4bd141b75a87))

## [0.1.77](https://github.com/kicksideai/kickside/compare/inbox-v0.1.76...inbox-v0.1.77) (2026-11-12)


### Bug Fixes

* **inbox:** enforce addressed access and committed notifications ([#444](https://github.com/kicksideai/kickside/issues/444)) ([c4d3ba9](https://github.com/kicksideai/kickside/commit/c4d3ba96c758fb8b60304898cdfec4018e37fc12))
* **inbox:** restore personal inbox items ([#447](https://github.com/kicksideai/kickside/issues/447)) ([3b3d732](https://github.com/kicksideai/kickside/commit/3b3d7322a3d05f84798526598517a2557489065c))

## [0.1.76](https://github.com/kicksideai/kickside/compare/inbox-v0.1.75...inbox-v0.1.76) (2026-11-12)


### Features

* **inbox:** support private principal-addressed items ([#438](https://github.com/kicksideai/kickside/issues/438)) ([141ec96](https://github.com/kicksideai/kickside/commit/141ec9604b6361502646dda8dec05a0ed0f4e262))

## [0.1.75](https://github.com/kicksideai/kickside/compare/inbox-v0.1.74...inbox-v0.1.75) (2026-11-12)


### Bug Fixes

* resolve assignment defaults and imported dependency APIs ([#437](https://github.com/kicksideai/kickside/issues/437)) ([89d16c3](https://github.com/kicksideai/kickside/commit/89d16c3b391318d79e5e194fc4b1062d0149a60c))

## [0.1.74](https://github.com/kicksideai/kickside/compare/inbox-v0.1.73...inbox-v0.1.74) (2026-11-09)


### Bug Fixes

* rebuild six packages without baked default bindings ([#403](https://github.com/kicksideai/kickside/issues/403)) ([28bdfe1](https://github.com/kicksideai/kickside/commit/28bdfe1020d7c0ef35bc6b383f324a7c86d9042e))

## [0.1.73](https://github.com/kicksideai/kickside/compare/inbox-v0.1.72...inbox-v0.1.73) (2026-11-08)


### Bug Fixes

* UI artifacts in buttons, headings, dialogs and tables ([#371](https://github.com/kicksideai/kickside/issues/371)) ([ea55ea8](https://github.com/kicksideai/kickside/commit/ea55ea8a17ee5802cb73a4dbcf39878d7f56cd2e))

## [0.1.72](https://github.com/kicksideai/kickside/compare/inbox-v0.1.71...inbox-v0.1.72) (2026-11-08)


### Bug Fixes

* **inbox:** remove the New notice test button from the inbox header ([#365](https://github.com/kicksideai/kickside/issues/365)) ([af09fc6](https://github.com/kicksideai/kickside/commit/af09fc6442ab0fbf820e29f4aa7c757500eabd9c))

## [0.1.71](https://github.com/kicksideai/kickside/compare/inbox-v0.1.70...inbox-v0.1.71) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.1.70](https://github.com/kicksideai/kickside/compare/inbox-v0.1.69...inbox-v0.1.70) (2026-11-07)


### Bug Fixes

* **widgets:** follow deletion events without racing the delete job ([#337](https://github.com/kicksideai/kickside/issues/337)) ([fdd6984](https://github.com/kicksideai/kickside/commit/fdd6984188d6f35cdaf4e40cd0ac8b9cd08928bc))

## [0.1.69](https://github.com/kicksideai/kickside/compare/inbox-v0.1.68...inbox-v0.1.69) (2026-11-06)


### Features

* **inbox:** support file references with inline previews ([#173](https://github.com/kicksideai/kickside/issues/173)) ([2a19510](https://github.com/kicksideai/kickside/commit/2a195101fdf84e9246c5a39495d8fdbd3917c490))

## [0.1.68](https://github.com/kicksideai/kickside/compare/inbox-v0.1.67...inbox-v0.1.68) (2026-10-29)


### Features

* **inbox:** support source-owned aggregate item lifecycle ([#204](https://github.com/kicksideai/kickside/issues/204)) ([de81bc1](https://github.com/kicksideai/kickside/commit/de81bc1c7b8fce8c14b3030193534379b4c40fc9))


### Bug Fixes

* preserve composed scopes across chat and Inbox review ([#220](https://github.com/kicksideai/kickside/issues/220)) ([8c16715](https://github.com/kicksideai/kickside/commit/8c167155d4f77d81948b3148284d1f0bd34f30c2))

## [0.1.67](https://github.com/kicksideai/kickside/compare/inbox-v0.1.66...inbox-v0.1.67) (2026-10-28)


### Bug Fixes

* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.1.66](https://github.com/kicksideai/kickside/compare/inbox-v0.1.65...inbox-v0.1.66) (2026-10-25)


### Bug Fixes

* **inbox:** hide assignee existence before authorization ([#137](https://github.com/kicksideai/kickside/issues/137)) ([7caf6e5](https://github.com/kicksideai/kickside/commit/7caf6e57ebf509b9690dc4eb7530a1065b31cc1f))
* **inbox:** scope review assignee lookup to arm ([#136](https://github.com/kicksideai/kickside/issues/136)) ([9f2dc35](https://github.com/kicksideai/kickside/commit/9f2dc35ebb4c21be98e7f7e238478133be42c34c))

## [0.1.65](https://github.com/kicksideai/kickside/compare/inbox-v0.1.64...inbox-v0.1.65) (2026-10-22)


### Bug Fixes

* **inbox:** derive review titles and prefill editable drafts ([674ac87](https://github.com/kicksideai/kickside/commit/674ac877dd57bb38d97cb67a5a0a9fd7ddc6de73))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## [0.1.64](https://github.com/kicksideai/kickside/compare/inbox-v0.1.63...inbox-v0.1.64) (2026-10-20)


### Bug Fixes

* **inbox:** render notice content as Markdown ([#30](https://github.com/kicksideai/kickside/issues/30)) ([f54180e](https://github.com/kicksideai/kickside/commit/f54180e85834b4744d20f95d5dea17679d8706dd))

## 0.1.63 (2026-10-17)

- Remove retired retention metadata and refresh packaged documentation.

## 0.1.59 (2026-10-09)

- Build frontend assets with the current published UI Kit stylesheet.

## 0.1.58 (2026-10-08)

- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(producers): retain optional module event capabilities (65a6e1042)
- fix(security): reserve producer capabilities for module services (59bede7cd)
- fix(producers): restore published output capabilities (1830bf4d3)
- build: rebuild bundles from source (295cf85a1)
- Render mixed review keys in a stable order (d495f0ec3)
- Publish Inbox summaries with scoped runtime authority (9f78f1099)
- Preserve Inbox reviews across durable delivery versions (56a6dccc3)
- fix(inbox): reject empty title content through typed tool errors (47c822ede)
- Restore retained trigger consolidation behavior through current modules (03eb36263)
- fix(inbox): render reviewed data as Markdown blocks (5d877e67b)
- fix(inbox): initialize review controls from declared defaults (cfc5946b2)
- Honor shared components and align smoke checks with declared contracts (93b4e34dd)

## 0.1.55

Current published Hub version.
