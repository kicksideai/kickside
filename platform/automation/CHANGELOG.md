# Changelog

## [0.2.76](https://github.com/kicksideai/kickside/compare/automation-v0.2.75...automation-v0.2.76) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.75](https://github.com/kicksideai/kickside/compare/automation-v0.2.74...automation-v0.2.75) (2027-01-02)


### Bug Fixes

* **automation,sync:** keep a sync editable and its deletes held when the source withdraws its key listing ([#1709](https://github.com/kicksideai/kickside/issues/1709)) ([cf854c7](https://github.com/kicksideai/kickside/commit/cf854c75473217d38222974fe7779ee2bcd0b6a3))
* **automation:** keep a paused automation paused when its settings are saved ([#1712](https://github.com/kicksideai/kickside/issues/1712)) ([e1de2be](https://github.com/kicksideai/kickside/commit/e1de2beff2c28593790ad44e58d4a6ff500f9f3a))

## [0.2.74](https://github.com/kicksideai/kickside/compare/automation-v0.2.73...automation-v0.2.74) (2026-12-31)


### Bug Fixes

* **automation:** a retry waits its full delay ([#1681](https://github.com/kicksideai/kickside/issues/1681)) ([96f09cb](https://github.com/kicksideai/kickside/commit/96f09cba9ded2a90af74eb11af0926a2e135ee10))
* **automation:** read retention before a command takes its transaction ([#1687](https://github.com/kicksideai/kickside/issues/1687)) ([cc870ab](https://github.com/kicksideai/kickside/commit/cc870ab25fac72cee8ea09e009ae51ab83ebe708))
* **core:** a pin raise reports its failed retention notification ([#1676](https://github.com/kicksideai/kickside/issues/1676)) ([3cb6329](https://github.com/kicksideai/kickside/commit/3cb63294c36373d609063fbf0cb4f479317fbe78))

## [0.2.73](https://github.com/kicksideai/kickside/compare/automation-v0.2.72...automation-v0.2.73) (2026-12-30)


### Bug Fixes

* **automation:** skip concurrently vanished tasks in RecurringTasks list ([#1646](https://github.com/kicksideai/kickside/issues/1646)) ([6e7d836](https://github.com/kicksideai/kickside/commit/6e7d8369888ae7941b1063c2148f64a57b2182b0))
* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** rebuild interface bundles with the current shared styles ([#1648](https://github.com/kicksideai/kickside/issues/1648)) ([33b4594](https://github.com/kicksideai/kickside/commit/33b4594d991c1847f378b3c37d2a338845685c5e))

## [0.2.72](https://github.com/kicksideai/kickside/compare/automation-v0.2.71...automation-v0.2.72) (2026-12-29)


### Bug Fixes

* **retention,workflows:** harden policy fail-closed, count-cap pagination, settings sync, and UI ergonomics ([#1634](https://github.com/kicksideai/kickside/issues/1634)) ([9f92533](https://github.com/kicksideai/kickside/commit/9f9253306d0dbc44e2cf1849a19115bbbfb41fd6))

## [0.2.71](https://github.com/kicksideai/kickside/compare/automation-v0.2.70...automation-v0.2.71) (2026-12-28)


### Features

* **retention:** harden defaults, add per-workflow run cap, admin Settings UI, SQLite reclaim, and docs ([#1632](https://github.com/kicksideai/kickside/issues/1632)) ([91736c0](https://github.com/kicksideai/kickside/commit/91736c00e73b4867ac07b27293b74094a21e4dde))


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.70](https://github.com/kicksideai/kickside/compare/automation-v0.2.69...automation-v0.2.70) (2026-12-26)


### Bug Fixes

* **component,automation:** report and uninstall automations installed before drives ([#1606](https://github.com/kicksideai/kickside/issues/1606)) ([2d5a463](https://github.com/kicksideai/kickside/commit/2d5a463ba3a985cb7f25dfb8d6f27111b2a1363e))

## [0.2.69](https://github.com/kicksideai/kickside/compare/automation-v0.2.68...automation-v0.2.69) (2026-12-26)


### Bug Fixes

* **automation:** polish side panel editing, remove duplicate footer save, and fix drawer layout/styling ([#1603](https://github.com/kicksideai/kickside/issues/1603)) ([9b08caa](https://github.com/kicksideai/kickside/commit/9b08caa8400d83dbb2bb86eb5207f9645cd1f152))

## [0.2.68](https://github.com/kicksideai/kickside/compare/automation-v0.2.67...automation-v0.2.68) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))

## [0.2.67](https://github.com/kicksideai/kickside/compare/automation-v0.2.66...automation-v0.2.67) (2026-12-25)


### Bug Fixes

* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.2.66](https://github.com/kicksideai/kickside/compare/automation-v0.2.65...automation-v0.2.66) (2026-12-25)


### Bug Fixes

* **ui,automation:** fix MCP nav.changed broadcast isolation and declare preset meta.tool_ids ([#1576](https://github.com/kicksideai/kickside/issues/1576)) ([c168e08](https://github.com/kicksideai/kickside/commit/c168e0882b10530ae5cfd6c37ca8a09ceeb903f4))

## [0.2.65](https://github.com/kicksideai/kickside/compare/automation-v0.2.64...automation-v0.2.65) (2026-12-25)


### Features

* **retention:** bound loop job runs, active receipts, abandoned uploads, undo history, and SQLite freelist ([#1549](https://github.com/kicksideai/kickside/issues/1549)) ([28372d2](https://github.com/kicksideai/kickside/commit/28372d260d57097df36f779fdf90fa2c003b41b2))


### Bug Fixes

* **sessions,automation:** bundle host Tabler icons offline and fix 390px automation layout ([#1552](https://github.com/kicksideai/kickside/issues/1552)) ([4204185](https://github.com/kicksideai/kickside/commit/42041853257e91164dca516145a167d4747f9fdd))
* **workflows,automation:** align header heights, raise Draft/Run contrast, fix 1024px clipping and togglebutton aria-labels ([#1540](https://github.com/kicksideai/kickside/issues/1540)) ([cd0c204](https://github.com/kicksideai/kickside/commit/cd0c2040d7ed66ab0b481f9a733d0c2869764e6c))

## [0.2.64](https://github.com/kicksideai/kickside/compare/automation-v0.2.63...automation-v0.2.64) (2026-12-24)


### Features

* **automation:** overhaul automations list and unified manage drawer ([#1514](https://github.com/kicksideai/kickside/issues/1514)) ([faf5f77](https://github.com/kicksideai/kickside/commit/faf5f772bcf390e678719b7f6625b056edb33693))


### Bug Fixes

* **execution,automation,contract:** a passing fault in loading an account's groups no longer stops its automations ([#1470](https://github.com/kicksideai/kickside/issues/1470)) ([450623f](https://github.com/kicksideai/kickside/commit/450623f066d56c4f08a200a576f6152fd79f1cba))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))


### Performance Improvements

* **automation:** materialize drive rows in receipt retention and guard overdue spin ([#1518](https://github.com/kicksideai/kickside/issues/1518)) ([be45bf5](https://github.com/kicksideai/kickside/commit/be45bf58a2e327e1b97741c8956838ea8241bb9d))

## [0.2.63](https://github.com/kicksideai/kickside/compare/automation-v0.2.62...automation-v0.2.63) (2026-12-21)


### Bug Fixes

* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))
* **users,automation:** show the selected run-as account and dim disabled buttons ([#1419](https://github.com/kicksideai/kickside/issues/1419)) ([a19c033](https://github.com/kicksideai/kickside/commit/a19c033e3ca87e525f3d98a8c0f665eba80d5c1f))

## [0.2.62](https://github.com/kicksideai/kickside/compare/automation-v0.2.61...automation-v0.2.62) (2026-12-21)


### Bug Fixes

* **automation:** a delivery is uncertain for people and counters when its round loses the ability to commit ([#1387](https://github.com/kicksideai/kickside/issues/1387)) ([3bea5ea](https://github.com/kicksideai/kickside/commit/3bea5eacc3ccc8c9f88241c636f10dcdd9316127))

## [0.2.61](https://github.com/kicksideai/kickside/compare/automation-v0.2.60...automation-v0.2.61) (2026-12-21)


### Bug Fixes

* **automation,mcp,skills,webhooks:** lists and card grids use the full page width ([#1326](https://github.com/kicksideai/kickside/issues/1326)) ([bc7dbfe](https://github.com/kicksideai/kickside/commit/bc7dbfebb70c31910250bc6902fef21b889064ee))
* **automation:** a delivery left uncertain by a fenced round is counted, recorded in the history and offered Replay and Discard ([#1370](https://github.com/kicksideai/kickside/issues/1370)) ([027b036](https://github.com/kicksideai/kickside/commit/027b0363a3b8c34815a5f502f998dabca38fd256))
* **automation:** Activity names who requested each command and a dead delivery as Failed ([#1355](https://github.com/kicksideai/kickside/issues/1355)) ([9b4fa7b](https://github.com/kicksideai/kickside/commit/9b4fa7b0dfb97ee13e3563dece7eab6dcb4d866a))
* **component:** a component's delete takes the children it owns ([#1341](https://github.com/kicksideai/kickside/issues/1341)) ([87aab8b](https://github.com/kicksideai/kickside/commit/87aab8b74b4d45563b2adac62992d66c28a84175))
* **ui:** one create action per screen; empty states keep icon and text ([#1348](https://github.com/kicksideai/kickside/issues/1348)) ([93d1f5c](https://github.com/kicksideai/kickside/commit/93d1f5cb3aabb76ccb771e1a1dcdb752948e290d))


### Reverts

* "fix(automation): a delivery left uncertain by a fenced round is counted, recorded in the history and offered Replay and Discard" ([#1370](https://github.com/kicksideai/kickside/issues/1370)) ([#1383](https://github.com/kicksideai/kickside/issues/1383)) ([d163832](https://github.com/kicksideai/kickside/commit/d16383221d054263713fcba6ce9da345d9c5ed74))

## [0.2.60](https://github.com/kicksideai/kickside/compare/automation-v0.2.59...automation-v0.2.60) (2026-12-19)


### Bug Fixes

* **automation:** a selected install gives its executor write access to the new automation ([#1281](https://github.com/kicksideai/kickside/issues/1281)) ([5f37de8](https://github.com/kicksideai/kickside/commit/5f37de89bee87fc424d2be5120361ec4fcb5f637))
* **automation:** derive the public enabled field from the drives ([#1274](https://github.com/kicksideai/kickside/issues/1274)) ([e14448c](https://github.com/kicksideai/kickside/commit/e14448cfab4df59d7f6890eff2b85b96cb893a27))
* **automation:** selecting a run-as account requires its write access to the automation ([#1266](https://github.com/kicksideai/kickside/issues/1266)) ([013bc07](https://github.com/kicksideai/kickside/commit/013bc07d7efae1de165d179ac17c52d12cf07aac))
* **automation:** selecting an executor gives it write access to the automation ([#1288](https://github.com/kicksideai/kickside/issues/1288)) ([1702732](https://github.com/kicksideai/kickside/commit/1702732b8fb94a2570239143ad541836a2f3386d))
* **automation:** selecting an executor that cannot open the automation like a round is refused ([#1272](https://github.com/kicksideai/kickside/issues/1272)) ([e649567](https://github.com/kicksideai/kickside/commit/e649567b62456de2b4bf8af67d57eed479cdbc41))
* **automation:** the executor access probe checks the access every run starts from ([#1287](https://github.com/kicksideai/kickside/issues/1287)) ([a135cfc](https://github.com/kicksideai/kickside/commit/a135cfcb88c2ef55ee1160f3bcb0d51764ccd0d9))
* **automation:** the executor probe asks for the round's configuration read only on kinds driven by rounds ([#1296](https://github.com/kicksideai/kickside/issues/1296)) ([f34fa00](https://github.com/kicksideai/kickside/commit/f34fa0047ab9b54a5e453b770779c09953b2d7f6))
* honor stored execution roots during recovery ([#1227](https://github.com/kicksideai/kickside/issues/1227)) ([ebc73cb](https://github.com/kicksideai/kickside/commit/ebc73cb200396dc5e5794340fee47fb23bf1cc9b))

## [0.2.59](https://github.com/kicksideai/kickside/compare/automation-v0.2.58...automation-v0.2.59) (2026-12-17)


### Bug Fixes

* **workflows:** end a rejected approval as a completed run ([#1251](https://github.com/kicksideai/kickside/issues/1251)) ([7dd9411](https://github.com/kicksideai/kickside/commit/7dd94118d29d28da35279070cc57931288d44215))

## [0.2.58](https://github.com/kicksideai/kickside/compare/automation-v0.2.57...automation-v0.2.58) (2026-12-13)


### Bug Fixes

* use authoritative agent and module setup contracts ([#1199](https://github.com/kicksideai/kickside/issues/1199)) ([c734920](https://github.com/kicksideai/kickside/commit/c7349200410550475c19352ddcb144e1f532e17c))

## [0.2.57](https://github.com/kicksideai/kickside/compare/automation-v0.2.56...automation-v0.2.57) (2026-12-13)


### Features

* **automation:** support per-field port config editors ([#1151](https://github.com/kicksideai/kickside/issues/1151)) ([ccaa92b](https://github.com/kicksideai/kickside/commit/ccaa92bb897a682a4ad437d5e3afd8a80ffb253f))


### Bug Fixes

* **sync:** guard source scope edits and remove provider coupling ([#1149](https://github.com/kicksideai/kickside/issues/1149)) ([4ed2146](https://github.com/kicksideai/kickside/commit/4ed21465638dcc95e208002f4f82e033804eede8))

## [0.2.56](https://github.com/kicksideai/kickside/compare/automation-v0.2.55...automation-v0.2.56) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.55](https://github.com/kicksideai/kickside/compare/automation-v0.2.54...automation-v0.2.55) (2026-12-12)


### Bug Fixes

* **automation:** discover outcome readers and link delivery sources ([#1155](https://github.com/kicksideai/kickside/issues/1155)) ([65ded6b](https://github.com/kicksideai/kickside/commit/65ded6ba1c3836a538c86e1c8ec9222c6a4f1065))
* honor agent turn limits in scheduled tasks ([#1163](https://github.com/kicksideai/kickside/issues/1163)) ([136fd30](https://github.com/kicksideai/kickside/commit/136fd306018f91f6b8d3cddadea538dd0569252c))
* replay retained history for thread-event automations ([#1165](https://github.com/kicksideai/kickside/issues/1165)) ([186b100](https://github.com/kicksideai/kickside/commit/186b10083d55a917ec1c5fb9fa08aec6ee6eaf0f))

## [0.2.54](https://github.com/kicksideai/kickside/compare/automation-v0.2.53...automation-v0.2.54) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.53](https://github.com/kicksideai/kickside/compare/automation-v0.2.52...automation-v0.2.53) (2026-12-09)


### Bug Fixes

* bound and order stage run admission ([#1129](https://github.com/kicksideai/kickside/issues/1129)) ([b1cb17f](https://github.com/kicksideai/kickside/commit/b1cb17fa4d950481d890e367fb9261e7e09c6d9c))

## [0.2.52](https://github.com/kicksideai/kickside/compare/automation-v0.2.51...automation-v0.2.52) (2026-12-09)


### Features

* manage recursive Drive sync safely ([#1029](https://github.com/kicksideai/kickside/issues/1029)) ([98c65ac](https://github.com/kicksideai/kickside/commit/98c65acb0e5a07c7ac45b9a8b78a58a94c08748c))

## [0.2.51](https://github.com/kicksideai/kickside/compare/automation-v0.2.50...automation-v0.2.51) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.2.50](https://github.com/kicksideai/kickside/compare/automation-v0.2.49...automation-v0.2.50) (2026-12-07)


### Bug Fixes

* **automation:** drain expired delivery and recovery records ([#1082](https://github.com/kicksideai/kickside/issues/1082)) ([39c6b01](https://github.com/kicksideai/kickside/commit/39c6b016d6df39bc31b0fb4df25809d9055bfc29))

## [0.2.49](https://github.com/kicksideai/kickside/compare/automation-v0.2.48...automation-v0.2.49) (2026-12-06)


### Bug Fixes

* **automation:** accept inherited identity roots in delivery history ([#1077](https://github.com/kicksideai/kickside/issues/1077)) ([3692a85](https://github.com/kicksideai/kickside/commit/3692a85087a0b6d135f8c35d413b4d61d0f62326))

## [0.2.48](https://github.com/kicksideai/kickside/compare/automation-v0.2.47...automation-v0.2.48) (2026-11-28)


### Bug Fixes

* **app:** restore locked boot and correct foundation regressions ([#1004](https://github.com/kicksideai/kickside/issues/1004)) ([5186e31](https://github.com/kicksideai/kickside/commit/5186e3128bac9e920e168c93e7a3110fe57541fa))

## [0.2.47](https://github.com/kicksideai/kickside/compare/automation-v0.2.46...automation-v0.2.47) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.46](https://github.com/kicksideai/kickside/compare/automation-v0.2.45...automation-v0.2.46) (2026-11-24)


### Bug Fixes

* restore frontend checks and Share focus styling ([#960](https://github.com/kicksideai/kickside/issues/960)) ([1ca06ea](https://github.com/kicksideai/kickside/commit/1ca06ea0d174bd0572373c15515cda026f2fbfe3))

## [0.2.45](https://github.com/kicksideai/kickside/compare/automation-v0.2.44...automation-v0.2.45) (2026-11-22)


### Bug Fixes

* **automation:** report pending deliveries on retained pre-drive automations ([#929](https://github.com/kicksideai/kickside/issues/929)) ([671dcd7](https://github.com/kicksideai/kickside/commit/671dcd70ce53e1c3d39e089abf1677821cddd2cb))

## [0.2.44](https://github.com/kicksideai/kickside/compare/automation-v0.2.43...automation-v0.2.44) (2026-11-22)


### Bug Fixes

* **automation:** expose delivery attempt generation ([#924](https://github.com/kicksideai/kickside/issues/924)) ([3398c08](https://github.com/kicksideai/kickside/commit/3398c08c5d50a8b7f5099c78d821f06d4a89b4d4))
* **models:** preserve route options in the plain chat provider ([#916](https://github.com/kicksideai/kickside/issues/916)) ([3be9b20](https://github.com/kicksideai/kickside/commit/3be9b20354f26ea9161f369d380050bc7f0d9f9d))

## [0.2.43](https://github.com/kicksideai/kickside/compare/automation-v0.2.42...automation-v0.2.43) (2026-11-22)


### Bug Fixes

* **automation:** upgrade retained trigger ledger before eligibility indexes ([#857](https://github.com/kicksideai/kickside/issues/857)) ([ccb3991](https://github.com/kicksideai/kickside/commit/ccb39917eaaa4622cff1722280ca517338ac618b))

## [0.2.42](https://github.com/kicksideai/kickside/compare/automation-v0.2.41...automation-v0.2.42) (2026-11-21)


### Features

* show Knowledge indexing outcomes in Drive activity ([2556f47](https://github.com/kicksideai/kickside/commit/2556f477d90b1b9b2f085de01e279640440e4f25))

## [0.2.41](https://github.com/kicksideai/kickside/compare/automation-v0.2.40...automation-v0.2.41) (2026-11-20)


### Bug Fixes

* **automation:** finalize source changes before pin release ([#775](https://github.com/kicksideai/kickside/issues/775)) ([cef40db](https://github.com/kicksideai/kickside/commit/cef40db171ee1bd889f6a00e2da9872cab1c752b))
* **automation:** retain event receipt expiry after source changes ([#774](https://github.com/kicksideai/kickside/issues/774)) ([14a3244](https://github.com/kicksideai/kickside/commit/14a3244dac31448dcb0ae8bec0a5747091402bc4))
* **automation:** type the optional Workflow status reader ([#776](https://github.com/kicksideai/kickside/issues/776)) ([2816dd7](https://github.com/kicksideai/kickside/commit/2816dd78f4bfd206e3ec256bfdbd3679be3b0cf8))

## [0.2.40](https://github.com/kicksideai/kickside/compare/automation-v0.2.39...automation-v0.2.40) (2026-11-20)


### Features

* show the current Workflow failure in Automation status ([#772](https://github.com/kicksideai/kickside/issues/772)) ([61d1ed9](https://github.com/kicksideai/kickside/commit/61d1ed965ba413b47853d81566633134b67b7a50))

## [0.2.39](https://github.com/kicksideai/kickside/compare/automation-v0.2.38...automation-v0.2.39) (2026-11-20)


### Features

* **automation:** show Workflow outcomes alongside delivery history ([#766](https://github.com/kicksideai/kickside/issues/766)) ([6ff9c68](https://github.com/kicksideai/kickside/commit/6ff9c6847503bc2b32fd3b435b9cdd2164cf7290))

## [0.2.38](https://github.com/kicksideai/kickside/compare/automation-v0.2.37...automation-v0.2.38) (2026-11-20)


### Bug Fixes

* **automation:** return not found for missing public state ([#749](https://github.com/kicksideai/kickside/issues/749)) ([7419152](https://github.com/kicksideai/kickside/commit/741915284bb2f8e5cf0e5b9ee1d1c0bcae2b6cea))

## [0.2.37](https://github.com/kicksideai/kickside/compare/automation-v0.2.36...automation-v0.2.37) (2026-11-19)


### Bug Fixes

* **automation:** honor delays during key enumeration ([#694](https://github.com/kicksideai/kickside/issues/694)) ([8cd23d0](https://github.com/kicksideai/kickside/commit/8cd23d08f69dd4b0835825787cee77fc0d554b65))

## [0.2.36](https://github.com/kicksideai/kickside/compare/automation-v0.2.35...automation-v0.2.36) (2026-11-19)


### Bug Fixes

* **automation:** resume pending writable effects without spending delivery attempts ([#684](https://github.com/kicksideai/kickside/issues/684)) ([10e71ab](https://github.com/kicksideai/kickside/commit/10e71abf8ea8ae2e5ec3d43286edfe126b5f8760))

## [0.2.35](https://github.com/kicksideai/kickside/compare/automation-v0.2.34...automation-v0.2.35) (2026-11-19)


### Bug Fixes

* **automation:** show a refused delete inside the confirm dialog ([#676](https://github.com/kicksideai/kickside/issues/676)) ([84fc7b3](https://github.com/kicksideai/kickside/commit/84fc7b3599e853e06da1e9825d1101f462d7f4ba))

## [0.2.34](https://github.com/kicksideai/kickside/compare/automation-v0.2.33...automation-v0.2.34) (2026-11-19)


### Bug Fixes

* **automation:** distinguish reconciliation deletes after an item returns ([#655](https://github.com/kicksideai/kickside/issues/655)) ([c658539](https://github.com/kicksideai/kickside/commit/c65853959f51d6b7cb2f0c7b9e4bd901def0b67d))

## [0.2.33](https://github.com/kicksideai/kickside/compare/automation-v0.2.32...automation-v0.2.33) (2026-11-19)


### Bug Fixes

* **automation:** pull new events while an item waits for redelivery ([#562](https://github.com/kicksideai/kickside/issues/562)) ([212a2df](https://github.com/kicksideai/kickside/commit/212a2df202eeadaf920b769d318770e40937fb6e))

## [0.2.32](https://github.com/kicksideai/kickside/compare/automation-v0.2.31...automation-v0.2.32) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.31](https://github.com/kicksideai/kickside/compare/automation-v0.2.30...automation-v0.2.31) (2026-11-19)


### Bug Fixes

* **automation:** preserve internal whitespace when renaming ([#570](https://github.com/kicksideai/kickside/issues/570)) ([632d306](https://github.com/kicksideai/kickside/commit/632d306dad314d318210a84e9712c3b8e701423a))

## [0.2.30](https://github.com/kicksideai/kickside/compare/automation-v0.2.29...automation-v0.2.30) (2026-11-17)


### Bug Fixes

* **automation:** preserve inherited roots in selected installs ([#528](https://github.com/kicksideai/kickside/issues/528)) ([febfb40](https://github.com/kicksideai/kickside/commit/febfb407e3cd178f1b69fbd431e7828bd3e84879))
* **automation:** refuse deletion while launched runs are active ([#531](https://github.com/kicksideai/kickside/issues/531)) ([37d10c6](https://github.com/kicksideai/kickside/commit/37d10c6fdbbf13123c73a5b0ec7cd3ced83460a2))

## [0.2.29](https://github.com/kicksideai/kickside/compare/automation-v0.2.28...automation-v0.2.29) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))

## [0.2.28](https://github.com/kicksideai/kickside/compare/automation-v0.2.27...automation-v0.2.28) (2026-11-16)


### Bug Fixes

* resume automation deletion after rollback upgrades ([#465](https://github.com/kicksideai/kickside/issues/465)) ([9f3fb38](https://github.com/kicksideai/kickside/commit/9f3fb3896bfd78408a0838c382694d33376152a8))

## [0.2.27](https://github.com/kicksideai/kickside/compare/automation-v0.2.26...automation-v0.2.27) (2026-11-14)


### Features

* owner job listing and atomic automation reconfiguration ([#486](https://github.com/kicksideai/kickside/issues/486)) ([351f914](https://github.com/kicksideai/kickside/commit/351f914b54886ea28cbf24a1de7d6473e5385d2d))

## [0.2.26](https://github.com/kicksideai/kickside/compare/automation-v0.2.25...automation-v0.2.26) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.2.25](https://github.com/kicksideai/kickside/compare/automation-v0.2.24...automation-v0.2.25) (2026-11-12)


### Bug Fixes

* resolve assignment defaults and imported dependency APIs ([#437](https://github.com/kicksideai/kickside/issues/437)) ([89d16c3](https://github.com/kicksideai/kickside/commit/89d16c3b391318d79e5e194fc4b1062d0149a60c))

## [0.2.24](https://github.com/kicksideai/kickside/compare/automation-v0.2.23...automation-v0.2.24) (2026-11-10)


### Bug Fixes

* reserve round capacity without starving general jobs ([#401](https://github.com/kicksideai/kickside/issues/401)) ([b44ba27](https://github.com/kicksideai/kickside/commit/b44ba272f604a7d33685f7addc28351392a4ea15))

## [0.2.23](https://github.com/kicksideai/kickside/compare/automation-v0.2.22...automation-v0.2.23) (2026-11-09)


### Bug Fixes

* **automation:** advance delivery identity when delivery inputs change ([#392](https://github.com/kicksideai/kickside/issues/392)) ([013a3c1](https://github.com/kicksideai/kickside/commit/013a3c19b5cc15e949f65314eff42701728684a7))

## [0.2.22](https://github.com/kicksideai/kickside/compare/automation-v0.2.21...automation-v0.2.22) (2026-11-09)


### Bug Fixes

* **automation:** reclaim prepared references when admission settles ([#390](https://github.com/kicksideai/kickside/issues/390)) ([241a29d](https://github.com/kicksideai/kickside/commit/241a29d2cc1e6163adc1be13202b56905ddf9f95))

## [0.2.21](https://github.com/kicksideai/kickside/compare/automation-v0.2.20...automation-v0.2.21) (2026-11-09)


### Bug Fixes

* **automation:** simplify task details and history ([#385](https://github.com/kicksideai/kickside/issues/385)) ([6f35496](https://github.com/kicksideai/kickside/commit/6f3549694f6c8524651670d890c0f159dda32cd4))
* **automation:** suppress idle delivery history and bound retention ([5560614](https://github.com/kicksideai/kickside/commit/556061470e9ce9e982823a04040a60e00b988996))
* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))

## [0.2.20](https://github.com/kicksideai/kickside/compare/automation-v0.2.19...automation-v0.2.20) (2026-11-08)


### Bug Fixes

* **automation:** upgrade stored rollback steps of the retired trigger runtime on module update ([#367](https://github.com/kicksideai/kickside/issues/367)) ([26b9e6b](https://github.com/kicksideai/kickside/commit/26b9e6b3aefc32459cab739d74a44f881e03113f))

## [0.2.19](https://github.com/kicksideai/kickside/compare/automation-v0.2.18...automation-v0.2.19) (2026-11-08)


### Bug Fixes

* **automation:** re-prepare a replayed delivery after its declaration changes ([#362](https://github.com/kicksideai/kickside/issues/362)) ([17ddf5d](https://github.com/kicksideai/kickside/commit/17ddf5df2a034e835c992ad14815b02487e59fe2))
* **sync:** upgrade stored declarations to the current trigger spec on module update ([#361](https://github.com/kicksideai/kickside/issues/361)) ([cd6b101](https://github.com/kicksideai/kickside/commit/cd6b101aa994a3609709c1e293a808cb2d95f0d2))

## [0.2.18](https://github.com/kicksideai/kickside/compare/automation-v0.2.17...automation-v0.2.18) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.17](https://github.com/kicksideai/kickside/compare/automation-v0.2.16...automation-v0.2.17) (2026-11-07)


### Bug Fixes

* keep the typed access refusal of an event round's source pull ([#347](https://github.com/kicksideai/kickside/issues/347)) ([4b7a264](https://github.com/kicksideai/kickside/commit/4b7a2640d6593e7384764785e97aa4d6bdc3e4d7))

## [0.2.16](https://github.com/kicksideai/kickside/compare/automation-v0.2.15...automation-v0.2.16) (2026-11-07)


### Bug Fixes

* **widgets:** follow deletion events without racing the delete job ([#337](https://github.com/kicksideai/kickside/issues/337)) ([fdd6984](https://github.com/kicksideai/kickside/commit/fdd6984188d6f35cdaf4e40cd0ac8b9cd08928bc))

## [0.2.15](https://github.com/kicksideai/kickside/compare/automation-v0.2.14...automation-v0.2.15) (2026-11-07)


### Performance Improvements

* **automation:** resolve fixed registry entries once per round ([#335](https://github.com/kicksideai/kickside/issues/335)) ([cee0468](https://github.com/kicksideai/kickside/commit/cee0468266db65f6ee629082833e03afef87c387))

## [0.2.14](https://github.com/kicksideai/kickside/compare/automation-v0.2.13...automation-v0.2.14) (2026-11-07)


### Bug Fixes

* **automation:** retry a delivery whose call target is not registered ([#333](https://github.com/kicksideai/kickside/issues/333)) ([b964dc3](https://github.com/kicksideai/kickside/commit/b964dc30c7f740bf8721599da0b1457af80d2cd5))
* **automation:** style execution history inside the shadow root ([#331](https://github.com/kicksideai/kickside/issues/331)) ([de28143](https://github.com/kicksideai/kickside/commit/de2814359348cc2e0ae20ad059307e2159230b38))

## [0.2.13](https://github.com/kicksideai/kickside/compare/automation-v0.2.12...automation-v0.2.13) (2026-11-07)


### Bug Fixes

* **automation:** resolve round authority once per identity at round start ([#322](https://github.com/kicksideai/kickside/issues/322)) ([b798aec](https://github.com/kicksideai/kickside/commit/b798aec3a005d99017f84247931990fc42aa3cc5))

## [0.2.12](https://github.com/kicksideai/kickside/compare/automation-v0.2.11...automation-v0.2.12) (2026-11-05)


### Bug Fixes

* align consumer gates with asynchronous component deletion ([380f092](https://github.com/kicksideai/kickside/commit/380f092413fdaf4a5bdefaa8ce59fdd959f40202))
* **component:** expose asynchronous deletion progress ([e4ca4b7](https://github.com/kicksideai/kickside/commit/e4ca4b7ab5185ecc6ecf83b336ca3e6edf5aca6e))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))
* **component:** simplify deletion waiting and committed delivery ([584eae6](https://github.com/kicksideai/kickside/commit/584eae6145e5e9b4ea36bdbd6527ffe376e9f7fe))
* preserve deletion view state and bind notification authority ([2ea5cf1](https://github.com/kicksideai/kickside/commit/2ea5cf1a31352ba4ba1915daeca384d06d2e7b70))
* **widgets:** keep accepted deletion state across pages ([62c8e18](https://github.com/kicksideai/kickside/commit/62c8e181b0e1b60d0c3c6a80f6f9585dac6ef7cb))
* **widgets:** preserve deletion progress across refreshes ([cd607e1](https://github.com/kicksideai/kickside/commit/cd607e14462b8421d092612cb62dce73e57f5ed8))

## [0.2.11](https://github.com/kicksideai/kickside/compare/automation-v0.2.10...automation-v0.2.11) (2026-11-03)


### Bug Fixes

* **workflows:** create workflows from automation source contracts ([#213](https://github.com/kicksideai/kickside/issues/213)) ([a44c6f7](https://github.com/kicksideai/kickside/commit/a44c6f7b753bceeb9a39cb89784bfffc58b286b5))

## [0.2.10](https://github.com/kicksideai/kickside/compare/automation-v0.2.9...automation-v0.2.10) (2026-11-01)


### Bug Fixes

* **automation:** run drive repairs after Jobs schema upgrades ([#285](https://github.com/kicksideai/kickside/issues/285)) ([5b32173](https://github.com/kicksideai/kickside/commit/5b32173b6f95925c871a63cada5b02f9bbd259cf))

## [0.2.9](https://github.com/kicksideai/kickside/compare/automation-v0.2.8...automation-v0.2.9) (2026-10-30)


### Bug Fixes

* preserve knowledge ingestion authority across engines ([#257](https://github.com/kicksideai/kickside/issues/257)) ([023bbe8](https://github.com/kicksideai/kickside/commit/023bbe89f5fc80700007da189a7615a93d693078))

## [0.2.8](https://github.com/kicksideai/kickside/compare/automation-v0.2.7...automation-v0.2.8) (2026-10-30)


### Bug Fixes

* make direct grants atomic and select installed task providers ([#256](https://github.com/kicksideai/kickside/issues/256)) ([2e51908](https://github.com/kicksideai/kickside/commit/2e519081e032aabb2137ede2e5f3903e55012566))

## [0.2.7](https://github.com/kicksideai/kickside/compare/automation-v0.2.6...automation-v0.2.7) (2026-10-29)


### Bug Fixes

* scope automation source pickers to binding kinds ([#214](https://github.com/kicksideai/kickside/issues/214)) ([f9e2577](https://github.com/kicksideai/kickside/commit/f9e2577a4dabfb088925098a96e013792e617e21))

## [0.2.6](https://github.com/kicksideai/kickside/compare/automation-v0.2.5...automation-v0.2.6) (2026-10-28)


### Features

* **automation:** list automations by event source ([#184](https://github.com/kicksideai/kickside/issues/184)) ([742f652](https://github.com/kicksideai/kickside/commit/742f6522c05fc90bb08e3f91a8f3158825a3793b))


### Bug Fixes

* **automation:** select picker thread classes ([#186](https://github.com/kicksideai/kickside/issues/186)) ([edbd416](https://github.com/kicksideai/kickside/commit/edbd4164434a0041f2d577ca886172d40140332f))

## [0.2.5](https://github.com/kicksideai/kickside/compare/automation-v0.2.4...automation-v0.2.5) (2026-10-28)


### Bug Fixes

* **automation:** compose delivery execution scopes ([#183](https://github.com/kicksideai/kickside/issues/183)) ([7ca577b](https://github.com/kicksideai/kickside/commit/7ca577b2a22bdeae4a4cb5fb13f029840d22e77d))
* **automation:** reactivate blocked drives through controls ([#188](https://github.com/kicksideai/kickside/issues/188)) ([8673ccd](https://github.com/kicksideai/kickside/commit/8673ccda3133fc40ce909a5f1e459172c4079e2f))

## [0.2.4](https://github.com/kicksideai/kickside/compare/automation-v0.2.3...automation-v0.2.4) (2026-10-28)


### Bug Fixes

* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.2.3](https://github.com/kicksideai/kickside/compare/automation-v0.2.2...automation-v0.2.3) (2026-10-25)


### Bug Fixes

* **automation:** preserve legacy recurring agent inputs ([#134](https://github.com/kicksideai/kickside/issues/134)) ([c71eea2](https://github.com/kicksideai/kickside/commit/c71eea238abc29abe01b2b872e600557cbd7965d))
* **automation:** wake retention after round release ([#142](https://github.com/kicksideai/kickside/issues/142)) ([e4ef878](https://github.com/kicksideai/kickside/commit/e4ef8782c41889cd41b7a28a21a032f44e88090f))

## [0.2.2](https://github.com/kicksideai/kickside/compare/automation-v0.2.1...automation-v0.2.2) (2026-10-23)


### Bug Fixes

* **automation:** preserve denied configuration lookup errors ([e24cb7c](https://github.com/kicksideai/kickside/commit/e24cb7c5d42ea64c8426e8d4f64d501382877627))
* **automation:** prune prepared output only with settlement proof ([#79](https://github.com/kicksideai/kickside/issues/79)) ([6578982](https://github.com/kicksideai/kickside/commit/657898216c8f9c40f0c9a7d4ca6f7b360d0307a2))
* **automation:** repair stale job references on unserved wakes ([#127](https://github.com/kicksideai/kickside/issues/127)) ([7fb479a](https://github.com/kicksideai/kickside/commit/7fb479a83cedeefcb6cc7a55bcd0f4b22aa750cb))
* **automation:** restrict authority-bearing edits to the execution subject ([#68](https://github.com/kicksideai/kickside/issues/68)) ([aed8ab5](https://github.com/kicksideai/kickside/commit/aed8ab5ec044ff0cbe8fb1962a8c7caa44bd88b1))
* **automation:** retire direct agent launch controls without breaking saved tasks ([#95](https://github.com/kicksideai/kickside/issues/95)) ([86e687a](https://github.com/kicksideai/kickside/commit/86e687ad79c4d29d91c753d5e7d1ca9e7caf873a))

## [0.2.1](https://github.com/kicksideai/kickside/compare/automation-v0.2.0...automation-v0.2.1) (2026-10-23)


### Bug Fixes

* **automation:** delegate repair checkpoints to migration framework ([#114](https://github.com/kicksideai/kickside/issues/114)) ([de7b929](https://github.com/kicksideai/kickside/commit/de7b929b98da72bacf5d63ce031d6c628ae40c3f))
* **automation:** require the published tool-action contract ([#117](https://github.com/kicksideai/kickside/issues/117)) ([aa4589c](https://github.com/kicksideai/kickside/commit/aa4589cc2873628ba2bf9494bce90b38755c261c))
* **automation:** revalidate resync operator WRITE before applying ([#85](https://github.com/kicksideai/kickside/issues/85)) ([bdca99f](https://github.com/kicksideai/kickside/commit/bdca99ff5a3d5664000927fe54a444f097a43b00))

## [0.2.0](https://github.com/kicksideai/kickside/compare/automation-v0.1.133...automation-v0.2.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **workflows:** Post-processing S3 placement requires explicitly installing kickside/storage-s3 in the same module plan as this update. The base module no longer installs its S3 policy, controller, jobs, endpoints, or UI.

### Bug Fixes

* **automation:** acknowledge only served slot wakes ([f6f0e87](https://github.com/kicksideai/kickside/commit/f6f0e877c8629c07d67ca11161ec0157f8753d6d))
* **automation:** check every current reference on reconfigure ([04690ea](https://github.com/kicksideai/kickside/commit/04690ea7e5246dc4e53e16ab3d5550c7149ae084))
* **automation:** fence source pulls with the round lease ([#84](https://github.com/kicksideai/kickside/issues/84)) ([4ad30e7](https://github.com/kicksideai/kickside/commit/4ad30e71c5a406cd3884d3e46663977148a541c9))
* **automation:** keep an at-most-once item uncertain when its write call fails ([#87](https://github.com/kicksideai/kickside/issues/87)) ([105039a](https://github.com/kicksideai/kickside/commit/105039ae51cc40f4d1fb636d2e44b6587606ccae))
* **automation:** keep stranded repair outside migration transactions ([#113](https://github.com/kicksideai/kickside/issues/113)) ([90da7cd](https://github.com/kicksideai/kickside/commit/90da7cd633be99bc17f8b63017ece9e4825a8b0c))
* **automation:** preserve dead delivery evidence while its owner exists ([#71](https://github.com/kicksideai/kickside/issues/71)) ([309f1b6](https://github.com/kicksideai/kickside/commit/309f1b6ec6047bfc846dbeece92d93ffa6441693))
* **automation:** repair drives that reference finished slot jobs ([#103](https://github.com/kicksideai/kickside/issues/103)) ([2e85f34](https://github.com/kicksideai/kickside/commit/2e85f3405600ccde7d7636010dc7e521630719f1))
* **automation:** resume restored execution identities ([#75](https://github.com/kicksideai/kickside/issues/75)) ([47c34fa](https://github.com/kicksideai/kickside/commit/47c34fa752c3c673bcbe5bd47b76ba3009b9164e))
* **automation:** retain slots and commands until provisioning completes ([7f7f188](https://github.com/kicksideai/kickside/commit/7f7f18818cd1a9a6138d80f8b42b16e70f4dfe14))
* **automation:** retire settled event receipt mappings by age ([7f24385](https://github.com/kicksideai/kickside/commit/7f243850bc538566a3454e4bb760f4ff73a6d5b1))
* **component:** start new components with the creator's captured identity ([1a9b12e](https://github.com/kicksideai/kickside/commit/1a9b12ea4204a37235a5101fe25f25129eb2cfd1))
* declare plain object roots for agent tool input schemas ([75fd0fe](https://github.com/kicksideai/kickside/commit/75fd0fed2a0c71206ae914c6ee497e1b37301a54))
* preserve execution failure and session acquisition semantics ([#76](https://github.com/kicksideai/kickside/issues/76)) ([2df07e3](https://github.com/kicksideai/kickside/commit/2df07e32a36bb5cf2f20a2eaf030c7d12a4ccb08))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))
* **workflows:** route iteration inputs to body joins ([#46](https://github.com/kicksideai/kickside/issues/46)) ([efed521](https://github.com/kicksideai/kickside/commit/efed521d398ca78422f806d83bb09c3b24b609b3))

## [0.1.133](https://github.com/kicksideai/kickside/compare/automation-v0.1.132...automation-v0.1.133) (2026-10-21)


### Bug Fixes

* **automation:** show scheduled drives while waiting for a run ([#44](https://github.com/kicksideai/kickside/issues/44)) ([82a65d5](https://github.com/kicksideai/kickside/commit/82a65d5ed415a1d649607c0c8cc0cfbad1dfa994))

## [0.1.132](https://github.com/kicksideai/kickside/compare/automation-v0.1.131...automation-v0.1.132) (2026-10-20)


### Bug Fixes

* **automation:** add structured task setup forms and published workflow selection ([#33](https://github.com/kicksideai/kickside/issues/33)) ([52fb507](https://github.com/kicksideai/kickside/commit/52fb5074f8cc57ee6b9a5053092559774796315a))

## 0.1.131 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.130 (2026-10-17)

- Expose bounded source samples through the existing acquisition path.

## 0.1.126 (2026-10-09)

- Classify actor-source identity refusals with native errors before resolving a source instance (c885fef67).

## 0.1.125 (2026-10-09)

- Recover authority-blocked commands with higher-generation target fences.
- Preserve original delivery authority across retained work and legacy admission, with additive delivery-provenance storage.
- Refresh live authority before each automation effect and retain durable connection-capacity floors.
- Build frontend assets with the current published UI Kit stylesheet.

## 0.1.124 (2026-10-08)

- fix(automation): retain watcher name during upgrade (c1a770af9)
- fix(automation): evaluate selected native registry capabilities (36f59b106)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- fix: owner delete pages continue when a peer advances the same teardown (R3-P01, R3-P02) (20981d1a9)
- fix automation declaration identity authority (2311091a6)
- Close lost run history, mark caught-up projections valid, and surface unclaimed due work (a64a696c7)
- fix: authorize declared principals without actor construction (28d53869a)
- fix: resolve declared principal groups through Users authority (4b9fceb7d)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- Preserve Automation uninstall error authority (85c9d8c19)
- Retain unavailable automations across module removal and cover lifecycle gaps (4312ed163)
- Keep shared catalog picker options within the viewport (a8c8db7b5)
- fix(mcp): declare scoped automation capabilities and prove credential lifecycles (398dc7b32)
- fix(channel): publish admitted chat outputs and honor drive controls (59a95fed0)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- fix(sync): validate mappings against selected source payload schemas (eb00502df)
- fix(automation): show scheduler run times once in manager rows (5d3ea8890)
- Honor shared webhook access and align smoke flows with declared contracts (89359d612)

## 0.1.121

Current published Hub version.
