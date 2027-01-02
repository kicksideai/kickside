# Changelog

## [0.1.108](https://github.com/kicksideai/kickside/compare/hub-v0.1.107...hub-v0.1.108) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.1.107](https://github.com/kicksideai/kickside/compare/hub-v0.1.106...hub-v0.1.107) (2027-01-02)


### Bug Fixes

* **hub:** keep the icon of a hint beside its text ([#1707](https://github.com/kicksideai/kickside/issues/1707)) ([2a7168e](https://github.com/kicksideai/kickside/commit/2a7168eb42863b7508a5da4091fd33d9988f2e23))

## [0.1.106](https://github.com/kicksideai/kickside/compare/hub-v0.1.105...hub-v0.1.106) (2027-01-01)


### Bug Fixes

* **hub:** keep the update progress clear of the toolbar ([#1704](https://github.com/kicksideai/kickside/issues/1704)) ([ae19e3b](https://github.com/kicksideai/kickside/commit/ae19e3b9f363875da8cd8871a1382afc999e7c21))

## [0.1.105](https://github.com/kicksideai/kickside/compare/hub-v0.1.104...hub-v0.1.105) (2026-12-31)


### Bug Fixes

* **hub:** a started module install survives leaving the page ([#1677](https://github.com/kicksideai/kickside/issues/1677)) ([058c62e](https://github.com/kicksideai/kickside/commit/058c62eecd67360e83c084286feea7d1054a1bc8))
* **hub:** show installed updates as updated when a restart is needed ([#1661](https://github.com/kicksideai/kickside/issues/1661)) ([5bada72](https://github.com/kicksideai/kickside/commit/5bada72dc061bf996ebc41e7f1d1b3d2ff64bdb5))
* **hub:** start the module install with the click ([#1671](https://github.com/kicksideai/kickside/issues/1671)) ([de94ef4](https://github.com/kicksideai/kickside/commit/de94ef4be064234deda500e9da5dc83dc8268088))
* **hub:** wait for the installed modules before offering Install ([#1685](https://github.com/kicksideai/kickside/issues/1685)) ([5fd2bcf](https://github.com/kicksideai/kickside/commit/5fd2bcf37c0055e0a9b9beb7db570d5d35441f86))

## [0.1.104](https://github.com/kicksideai/kickside/compare/hub-v0.1.103...hub-v0.1.104) (2026-12-30)


### Bug Fixes

* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))

## [0.1.103](https://github.com/kicksideai/kickside/compare/hub-v0.1.102...hub-v0.1.103) (2026-12-29)


### Bug Fixes

* **ui-kit:** make the context menu work by keyboard ([#1636](https://github.com/kicksideai/kickside/issues/1636)) ([41fc633](https://github.com/kicksideai/kickside/commit/41fc633f3b992734162f6c9c80f634e6b3f166b7))

## [0.1.102](https://github.com/kicksideai/kickside/compare/hub-v0.1.101...hub-v0.1.102) (2026-12-27)


### Features

* **hub:** add unified step-by-step update progress UX for Scan, Update all, Update one, and InstallDialog ([#1625](https://github.com/kicksideai/kickside/issues/1625)) ([d7ad988](https://github.com/kicksideai/kickside/commit/d7ad98815715d8f73de77a4a97130bc28671c3a7))

## [0.1.101](https://github.com/kicksideai/kickside/compare/hub-v0.1.100...hub-v0.1.101) (2026-12-26)


### Bug Fixes

* **security:** mark encryption_key env entries private and redact remaining platform HTTP 5xx errors ([#1595](https://github.com/kicksideai/kickside/issues/1595)) ([0178323](https://github.com/kicksideai/kickside/commit/01783233518539675248febbfd9a8d75cb60b802))

## [0.1.100](https://github.com/kicksideai/kickside/compare/hub-v0.1.99...hub-v0.1.100) (2026-12-25)


### Features

* **hub:** parallelize update scan, show live stage progress, and handle concurrent conflicts cleanly ([#1553](https://github.com/kicksideai/kickside/issues/1553)) ([85d43bb](https://github.com/kicksideai/kickside/commit/85d43bb9d640bca11e0afd2ce53facf11b6ffac9))
* **onboarding:** tighten comprehension, move showcase above fold, add dashboards, clean tags & empty state ([e422aee](https://github.com/kicksideai/kickside/commit/e422aeecfd06c3c20ed9c1cfcc9342f31b9b8fc5))
* **onboarding:** visual feature showcase and tag-driven plugin picker ([#1539](https://github.com/kicksideai/kickside/issues/1539)) ([23969d8](https://github.com/kicksideai/kickside/commit/23969d83d0a0b4aa73e741c3fc62d73b2cec95b7))


### Bug Fixes

* **ui:** agent editor, past runs, workflow errors and small icon buttons ([#1546](https://github.com/kicksideai/kickside/issues/1546)) ([fb72f43](https://github.com/kicksideai/kickside/commit/fb72f43d4b64b51af9fa41ba15a7b077c2306788))

## [0.1.99](https://github.com/kicksideai/kickside/compare/hub-v0.1.98...hub-v0.1.99) (2026-12-24)


### Bug Fixes

* **hub,release:** register install_run worker CONSISTENT and sync first-run exclusions ([f46c96a](https://github.com/kicksideai/kickside/commit/f46c96afed93fbdc7b4bccdc9deeeb8fb1472aa6))
* **hub:** cancel in-flight first-boot steps and migration wait promptly on shutdown ([030d53f](https://github.com/kicksideai/kickside/commit/030d53f98fd0f47786cfa14be44b82600dc73af2))
* **hub:** guard skipScan and disable Skip scan until install plan is current ([4959dd5](https://github.com/kicksideai/kickside/commit/4959dd543fd67f1a17a4646dc7bef115bfca5e9c))
* **modules:** ship user-facing Hub READMEs and add contract guard ([#1522](https://github.com/kicksideai/kickside/issues/1522)) ([787696f](https://github.com/kicksideai/kickside/commit/787696f0be06ee0a2e5212ddaa94c4346493b133))
* **platform,app:** remove hardcoded host placeholders and bind explicit host defaults ([ee525e0](https://github.com/kicksideai/kickside/commit/ee525e0949f01d164c6152643ca7ccb6c112bf43))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.1.98](https://github.com/kicksideai/kickside/compare/hub-v0.1.97...hub-v0.1.98) (2026-12-22)


### Bug Fixes

* **hub,security,ui:** focus outlines follow the shared design ([#1443](https://github.com/kicksideai/kickside/issues/1443)) ([7119d3a](https://github.com/kicksideai/kickside/commit/7119d3a460eb6a2af3a84701b27692cc77e206d7))
* **renderers:** slides render with plain markup ([#1463](https://github.com/kicksideai/kickside/issues/1463)) ([a6fdbe2](https://github.com/kicksideai/kickside/commit/a6fdbe2135b93dddb1d14a6093d55777450ee5dd))

## [0.1.97](https://github.com/kicksideai/kickside/compare/hub-v0.1.96...hub-v0.1.97) (2026-12-21)


### Features

* **hub:** Modules is a compact list on a phone; the System header takes one row ([#1386](https://github.com/kicksideai/kickside/issues/1386)) ([aa704aa](https://github.com/kicksideai/kickside/commit/aa704aac3bb6dbdde0ad2b9b5662822948eec579))

## [0.1.96](https://github.com/kicksideai/kickside/compare/hub-v0.1.95...hub-v0.1.96) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.1.95](https://github.com/kicksideai/kickside/compare/hub-v0.1.94...hub-v0.1.95) (2026-12-21)


### Features

* **hub:** module installs run on the server and survive leaving setup ([#1346](https://github.com/kicksideai/kickside/issues/1346)) ([0ea00d0](https://github.com/kicksideai/kickside/commit/0ea00d0c5fe59c6776854325e362c0e614bc2c9c))


### Bug Fixes

* **first-run, hub, ui:** setup leaves no navigation entry, can be skipped and removes itself ([#1381](https://github.com/kicksideai/kickside/issues/1381)) ([4878d45](https://github.com/kicksideai/kickside/commit/4878d45a0ef6ad2fa52ba4536e41b81ec118638e))
* **hub:** the readiness probe may read the first-boot service state ([#1384](https://github.com/kicksideai/kickside/issues/1384)) ([ea02ec0](https://github.com/kicksideai/kickside/commit/ea02ec06ca9d06ab0e0afe69a9ff5e01716c919c))
* **sessions, first-run, models, app:** Start chat keeps a click during a refresh; setup steps fit a phone ([#1389](https://github.com/kicksideai/kickside/issues/1389)) ([ef605e5](https://github.com/kicksideai/kickside/commit/ef605e5d1d9eb0950538af5dd808787326e315aa))
* **sessions, hub:** chat note links look like links, the match notice follows the selection, the chat tab waits for an agent ([#1350](https://github.com/kicksideai/kickside/issues/1350)) ([df9d22a](https://github.com/kicksideai/kickside/commit/df9d22af58548f52284f47e1bb1f55ce5a28ba9b))

## [0.1.94](https://github.com/kicksideai/kickside/compare/hub-v0.1.93...hub-v0.1.94) (2026-12-21)


### Bug Fixes

* **hub:** removal dialog renders a blocked preview; an unreachable Hub shows as an unavailable catalog ([#1339](https://github.com/kicksideai/kickside/issues/1339)) ([2a41026](https://github.com/kicksideai/kickside/commit/2a410260707ac377530579061c8a917c089f054c))
* **ui:** phone shell top bar, surface header phone layout, faint text contrast ([#1336](https://github.com/kicksideai/kickside/issues/1336)) ([894b05d](https://github.com/kicksideai/kickside/commit/894b05d1f0b018835d113a1ecf32c369de5e8a34))
* **ui:** quiet text reads at 4.5:1 on every surface ([#1359](https://github.com/kicksideai/kickside/issues/1359)) ([6af1840](https://github.com/kicksideai/kickside/commit/6af1840c8f7732b218aa3caeff7b3468fb4b4bb3))

## [0.1.93](https://github.com/kicksideai/kickside/compare/hub-v0.1.92...hub-v0.1.93) (2026-12-19)


### Bug Fixes

* **hub:** setup offers only installable modules, review action stays in view, catalog match by name, install dialog shows a failed plan ([#1311](https://github.com/kicksideai/kickside/issues/1311)) ([883be11](https://github.com/kicksideai/kickside/commit/883be11ff3de2295cb2e70764428303dd2a287ed))
* **platform:** services attach the migration caller policy and wait for slow migrations ([#1319](https://github.com/kicksideai/kickside/issues/1319)) ([ebd49ae](https://github.com/kicksideai/kickside/commit/ebd49ae225d4879d4b8dd248ac615d0d406c3edd))

## [0.1.92](https://github.com/kicksideai/kickside/compare/hub-v0.1.91...hub-v0.1.92) (2026-12-19)


### Bug Fixes

* **first-run:** setup wizard names, modules check, agent step guidance and running note ([#1275](https://github.com/kicksideai/kickside/issues/1275)) ([0b9b081](https://github.com/kicksideai/kickside/commit/0b9b081f45d66b304f5f8b63ede0cabf52b0f926))
* **hub:** first-boot readiness waits for the first-boot service to finish ([#1270](https://github.com/kicksideai/kickside/issues/1270)) ([e9a4732](https://github.com/kicksideai/kickside/commit/e9a4732f88f41054e9365e676068833638810860))
* **hub:** rebuild static with the onboarding browse fix ([#1283](https://github.com/kicksideai/kickside/issues/1283)) ([e00d0ef](https://github.com/kicksideai/kickside/commit/e00d0ef9a02787006111b486486a25f33f7a7598))
* **platform:** oauth, models, hub and core retention wait for their migrations ([#1308](https://github.com/kicksideai/kickside/issues/1308)) ([6f10d84](https://github.com/kicksideai/kickside/commit/6f10d84d8f8b216b3a6896cf230c4f2ea3299033))

## [0.1.91](https://github.com/kicksideai/kickside/compare/hub-v0.1.90...hub-v0.1.91) (2026-12-16)


### Bug Fixes

* **hub:** install clean modules without acknowledging scan notes ([#1230](https://github.com/kicksideai/kickside/issues/1230)) ([f36a9db](https://github.com/kicksideai/kickside/commit/f36a9dbb8db3bbb52cdef63382428bcf12039938))

## [0.1.90](https://github.com/kicksideai/kickside/compare/hub-v0.1.89...hub-v0.1.90) (2026-12-14)


### Bug Fixes

* **hub:** validate Keeper’s first-run install receipt ([#1213](https://github.com/kicksideai/kickside/issues/1213)) ([a3c58b1](https://github.com/kicksideai/kickside/commit/a3c58b12202c57160bdf0053d4435c093511bbda))

## [0.1.89](https://github.com/kicksideai/kickside/compare/hub-v0.1.88...hub-v0.1.89) (2026-12-14)


### Bug Fixes

* install first-run only while workspace setup is open ([#1208](https://github.com/kicksideai/kickside/issues/1208)) ([d5e297b](https://github.com/kicksideai/kickside/commit/d5e297b83379434121a90468d4eddeac80d14666))

## [0.1.88](https://github.com/kicksideai/kickside/compare/hub-v0.1.87...hub-v0.1.88) (2026-12-13)


### Bug Fixes

* address Models and Connection audit findings ([#1202](https://github.com/kicksideai/kickside/issues/1202)) ([2e90c90](https://github.com/kicksideai/kickside/commit/2e90c9060974407fa1f221ef84d60bba48139f70))
* use authoritative agent and module setup contracts ([#1199](https://github.com/kicksideai/kickside/issues/1199)) ([c734920](https://github.com/kicksideai/kickside/commit/c7349200410550475c19352ddcb144e1f532e17c))

## [0.1.87](https://github.com/kicksideai/kickside/compare/hub-v0.1.86...hub-v0.1.87) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.86](https://github.com/kicksideai/kickside/compare/hub-v0.1.85...hub-v0.1.86) (2026-12-12)


### Features

* **app:** set up a fresh installation through first-run ([#1184](https://github.com/kicksideai/kickside/issues/1184)) ([bca492b](https://github.com/kicksideai/kickside/commit/bca492baff530fb2d293c1d48b27b48809c83452))
* **hub:** reorganize the setup Modules step into offers ([#1183](https://github.com/kicksideai/kickside/issues/1183)) ([5408db1](https://github.com/kicksideai/kickside/commit/5408db13c317ceeb3f6ea5f98e200e56b0fc1c69))
* one-page first-run setup from the account to the workspace ([#1146](https://github.com/kicksideai/kickside/issues/1146)) ([fbab783](https://github.com/kicksideai/kickside/commit/fbab783ff520ac913bbb2b3cb7bd990f017c6f39))
* refresh public onboarding bundles and gate Self Reflection ([#1181](https://github.com/kicksideai/kickside/issues/1181)) ([b8827ba](https://github.com/kicksideai/kickside/commit/b8827ba367a61ceffa3a0de60046013caa00f0e7))


### Bug Fixes

* **hub:** explain pending and failed security scans ([#1161](https://github.com/kicksideai/kickside/issues/1161)) ([e036a38](https://github.com/kicksideai/kickside/commit/e036a385bc8983dac105981b6384769f5a4d59cc))
* **hub:** explain security review timeouts ([#1174](https://github.com/kicksideai/kickside/issues/1174)) ([362eef9](https://github.com/kicksideai/kickside/commit/362eef97007dd36b38a28c51829e1e26bb5cc734))
* **hub:** gate each onboarding instrument on its own endpoint ([#1168](https://github.com/kicksideai/kickside/issues/1168)) ([528b853](https://github.com/kicksideai/kickside/commit/528b8537deb9dda3814bc4bb60408c51b1123df9))

## [0.1.85](https://github.com/kicksideai/kickside/compare/hub-v0.1.84...hub-v0.1.85) (2026-12-10)


### Bug Fixes

* **hub:** install the request Keeper plans ([#1141](https://github.com/kicksideai/kickside/issues/1141)) ([0b25d6c](https://github.com/kicksideai/kickside/commit/0b25d6c63e9c15f798720f2212261c0a97cd429c))

## [0.1.84](https://github.com/kicksideai/kickside/compare/hub-v0.1.83...hub-v0.1.84) (2026-12-10)


### Bug Fixes

* **hub:** recover interrupted first-boot installs and log each module ([#1139](https://github.com/kicksideai/kickside/issues/1139)) ([0283060](https://github.com/kicksideai/kickside/commit/0283060afea9e55523097ecd35aebbaa24dd35cf))
* **hub:** send dialog-supplied transitive bindings on install ([#1137](https://github.com/kicksideai/kickside/issues/1137)) ([9289f51](https://github.com/kicksideai/kickside/commit/9289f51a946ce9478a28de4a3b1ee7bd93b52c4d))

## [0.1.83](https://github.com/kicksideai/kickside/compare/hub-v0.1.82...hub-v0.1.83) (2026-12-10)


### Bug Fixes

* **hub:** recover first-boot installs from confirmed Keeper state ([#1066](https://github.com/kicksideai/kickside/issues/1066)) ([b410cfc](https://github.com/kicksideai/kickside/commit/b410cfcf876b7c84bf40d0bceb3570203509a372))

## [0.1.82](https://github.com/kicksideai/kickside/compare/hub-v0.1.81...hub-v0.1.82) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.81](https://github.com/kicksideai/kickside/compare/hub-v0.1.80...hub-v0.1.81) (2026-12-04)


### Bug Fixes

* **hub:** use published mono font token ([eb5f92d](https://github.com/kicksideai/kickside/commit/eb5f92de50c76f273beded76fef948e2b1b0772c))

## [0.1.80](https://github.com/kicksideai/kickside/compare/hub-v0.1.79...hub-v0.1.80) (2026-11-28)


### Features

* add signup handoff, first-boot modules and opt-in generation checks ([#978](https://github.com/kicksideai/kickside/issues/978)) ([34b1159](https://github.com/kicksideai/kickside/commit/34b115990df4bd9c37770a0b4c6df1f730fc8a2c))

## [0.1.79](https://github.com/kicksideai/kickside/compare/hub-v0.1.78...hub-v0.1.79) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.1.78](https://github.com/kicksideai/kickside/compare/hub-v0.1.77...hub-v0.1.78) (2026-11-24)


### Bug Fixes

* **hub:** list readable private modules in the module catalog ([#954](https://github.com/kicksideai/kickside/issues/954)) ([70ecfa3](https://github.com/kicksideai/kickside/commit/70ecfa3b564739157ee62dbcab9f4d2c4e1c5128))

## [0.1.77](https://github.com/kicksideai/kickside/compare/hub-v0.1.76...hub-v0.1.77) (2026-11-19)


### Bug Fixes

* **hub:** stage Keeper before updating KickSide ([#649](https://github.com/kicksideai/kickside/issues/649)) ([bf360a9](https://github.com/kicksideai/kickside/commit/bf360a996e307540f6bd08dfb55a60b3d94e6d58))

## [0.1.76](https://github.com/kicksideai/kickside/compare/hub-v0.1.75...hub-v0.1.76) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.1.75](https://github.com/kicksideai/kickside/compare/hub-v0.1.74...hub-v0.1.75) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.1.74](https://github.com/kicksideai/kickside/compare/hub-v0.1.73...hub-v0.1.74) (2026-11-12)


### Bug Fixes

* **app:** preselect MCP access during onboarding ([#435](https://github.com/kicksideai/kickside/issues/435)) ([52d7ae3](https://github.com/kicksideai/kickside/commit/52d7ae349886a02571d8d6b86e6077c36b51bf6a))

## [0.1.73](https://github.com/kicksideai/kickside/compare/hub-v0.1.72...hub-v0.1.73) (2026-11-09)


### Bug Fixes

* **hub:** use plain language in module management ([#377](https://github.com/kicksideai/kickside/issues/377)) ([5981f6d](https://github.com/kicksideai/kickside/commit/5981f6dbed35d7d0454cbfc950884e3bb47847b5))

## [0.1.72](https://github.com/kicksideai/kickside/compare/hub-v0.1.71...hub-v0.1.72) (2026-11-08)


### Bug Fixes

* UI artifacts in buttons, headings, dialogs and tables ([#371](https://github.com/kicksideai/kickside/issues/371)) ([ea55ea8](https://github.com/kicksideai/kickside/commit/ea55ea8a17ee5802cb73a4dbcf39878d7f56cd2e))

## [0.1.71](https://github.com/kicksideai/kickside/compare/hub-v0.1.70...hub-v0.1.71) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.1.70](https://github.com/kicksideai/kickside/compare/hub-v0.1.69...hub-v0.1.70) (2026-10-31)


### Bug Fixes

* **hub:** style the version and migration pickers in the install dialog ([#272](https://github.com/kicksideai/kickside/issues/272)) ([7d88cfb](https://github.com/kicksideai/kickside/commit/7d88cfb6cc9ca42e37240a39e502cb9f8931990b))

## [0.1.69](https://github.com/kicksideai/kickside/compare/hub-v0.1.68...hub-v0.1.69) (2026-10-28)


### Bug Fixes

* **hub:** retain scans for current plan artifacts ([#189](https://github.com/kicksideai/kickside/issues/189)) ([2800797](https://github.com/kicksideai/kickside/commit/2800797a860a01057ae91413e395b61963450c14))
* **hub:** show loading throughout initial module discovery ([#199](https://github.com/kicksideai/kickside/issues/199)) ([e30a0b0](https://github.com/kicksideai/kickside/commit/e30a0b00036f7a31e5c2866e9ad6c8c626faeddb))

## [0.1.68](https://github.com/kicksideai/kickside/compare/hub-v0.1.67...hub-v0.1.68) (2026-10-28)


### Bug Fixes

* **hub:** preflight all module updates as one batch ([#167](https://github.com/kicksideai/kickside/issues/167)) ([dff3e0a](https://github.com/kicksideai/kickside/commit/dff3e0a6c7963d2f1a2441171de44097d6d13da5))

## [0.1.67](https://github.com/kicksideai/kickside/compare/hub-v0.1.66...hub-v0.1.67) (2026-10-26)


### Bug Fixes

* **hub:** require released sequential-update planner ([0e7d001](https://github.com/kicksideai/kickside/commit/0e7d00102e5ae272ae8d5cfdf918af4304ea584b))
* **hub:** update modules one by one in dependency order ([98e5a49](https://github.com/kicksideai/kickside/commit/98e5a496080ea62e893d321d1a7b6214e6c3330f))

## [0.1.66](https://github.com/kicksideai/kickside/compare/hub-v0.1.65...hub-v0.1.66) (2026-10-25)


### Bug Fixes

* **hub:** require typed recommender completion ([#145](https://github.com/kicksideai/kickside/issues/145)) ([b93bc77](https://github.com/kicksideai/kickside/commit/b93bc77a6f2835548592816a8e46591e7d72bbb1))
* **hub:** resolve shared widget dependencies in clean builds ([#150](https://github.com/kicksideai/kickside/issues/150)) ([38ee765](https://github.com/kicksideai/kickside/commit/38ee7655adbce4ae32486381ccbf2e5ba7171e2c))

## [0.1.65](https://github.com/kicksideai/kickside/compare/hub-v0.1.64...hub-v0.1.65) (2026-10-23)


### Bug Fixes

* **hub:** display readable custom license references ([#118](https://github.com/kicksideai/kickside/issues/118)) ([252820d](https://github.com/kicksideai/kickside/commit/252820d476db7b6d9344e6c50bd1778d9ecf5b1b))

## [0.1.64](https://github.com/kicksideai/kickside/compare/hub-v0.1.63...hub-v0.1.64) (2026-10-22)


### Bug Fixes

* **hub:** resolve destinations for transitive module updates ([65ad359](https://github.com/kicksideai/kickside/commit/65ad359b52a1f1b0c0d79cdeb696e22394e99274))

## 0.1.63 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.59 (2026-10-09)

- Build frontend assets with the current published UI Kit stylesheet.

## 0.1.58 (2026-10-08)

- fix(hub): retain private catalog membership across search results (c757c7e7a)
- fix: preserve native result bounds and refresh selected model limits (528dd0e0b)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Complete Users management: scoped System tabs, scope catalog and declared memberships (829cb91b7)
- Complete module policies for SSO and dynamic scope resources (a694563bf)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- Refresh Hub harness dependencies through configurable local replacements (b873cd15e)
- Verify module-declared required setup before installation completes (6f3354b94)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)
- fix(hub): retry refused root updates as a complete batch (7810055d9)
- Honor shared components and align smoke checks with declared contracts (93b4e34dd)

## 0.1.57

Current published Hub version.
