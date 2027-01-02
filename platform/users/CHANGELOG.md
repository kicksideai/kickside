# Changelog

## [0.2.67](https://github.com/kicksideai/kickside/compare/users-v0.2.66...users-v0.2.67) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.66](https://github.com/kicksideai/kickside/compare/users-v0.2.65...users-v0.2.66) (2027-01-02)


### Features

* **app:** a profile page with tabs that modules can add to ([#1690](https://github.com/kicksideai/kickside/issues/1690)) ([dd3d538](https://github.com/kicksideai/kickside/commit/dd3d5382aefb4fa4d3bcab4b77d6a01c96ab24c6))


### Bug Fixes

* **users:** say why a password or name change is refused ([#1710](https://github.com/kicksideai/kickside/issues/1710)) ([9642459](https://github.com/kicksideai/kickside/commit/9642459598af35a09a82522aa6b4c5bb915e17ef))

## [0.2.65](https://github.com/kicksideai/kickside/compare/users-v0.2.64...users-v0.2.65) (2027-01-01)


### Bug Fixes

* **security,users:** role and module changes apply live and end no token or sign-in ([#1667](https://github.com/kicksideai/kickside/issues/1667)) ([bbdfd73](https://github.com/kicksideai/kickside/commit/bbdfd73b813065994c02e8764b7d0cd58e9c9d51))

## [0.2.64](https://github.com/kicksideai/kickside/compare/users-v0.2.63...users-v0.2.64) (2026-12-31)


### Bug Fixes

* **security:** apply permission changes live without ending sign-ins ([#1683](https://github.com/kicksideai/kickside/issues/1683)) ([dfc5afd](https://github.com/kicksideai/kickside/commit/dfc5afd84c30dbfb806c3c3f1b3f39cc34547454))
* **users:** a changed password leads to sign-in without a failed account request ([#1670](https://github.com/kicksideai/kickside/issues/1670)) ([fcd8951](https://github.com/kicksideai/kickside/commit/fcd895156ad91151fe457a0ddec2efb2b6104f88))
* **users:** saving a person keeps provider roles and sign-ins ([#1678](https://github.com/kicksideai/kickside/issues/1678)) ([5e9fe8e](https://github.com/kicksideai/kickside/commit/5e9fe8e045526f6aceeb38c57e443bcbc5e6098f))

## [0.2.63](https://github.com/kicksideai/kickside/compare/users-v0.2.62...users-v0.2.63) (2026-12-30)


### Bug Fixes

* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))

## [0.2.62](https://github.com/kicksideai/kickside/compare/users-v0.2.61...users-v0.2.62) (2026-12-28)


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.61](https://github.com/kicksideai/kickside/compare/users-v0.2.60...users-v0.2.61) (2026-12-27)


### Bug Fixes

* **users:** parse Go SQLite time.Time auth-token timestamps with O(log N) cursor retention ([#1622](https://github.com/kicksideai/kickside/issues/1622)) ([2fef18d](https://github.com/kicksideai/kickside/commit/2fef18d545bc59d6150b9659066c61723bc35b2b))

## [0.2.60](https://github.com/kicksideai/kickside/compare/users-v0.2.59...users-v0.2.60) (2026-12-27)


### Bug Fixes

* **retention:** SQLite WAL checkpoint, Users retention owner, and policy-driven MCP retention ([#1619](https://github.com/kicksideai/kickside/issues/1619)) ([d7ccb5e](https://github.com/kicksideai/kickside/commit/d7ccb5edb720037b60fb9938f0dc0e6ec6d674c9))

## [0.2.59](https://github.com/kicksideai/kickside/compare/users-v0.2.58...users-v0.2.59) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))
* **security:** narrow member runtime policies, harden webhook session scope, and redact 5xx errors ([#1591](https://github.com/kicksideai/kickside/issues/1591)) ([89b1e46](https://github.com/kicksideai/kickside/commit/89b1e46905af10b65db0b494d607a0e3ece1362e))

## [0.2.58](https://github.com/kicksideai/kickside/compare/users-v0.2.57...users-v0.2.58) (2026-12-25)


### Bug Fixes

* **contract:** redact internal messages and cause details on HTTP 5xx responses ([#1586](https://github.com/kicksideai/kickside/issues/1586)) ([884cce0](https://github.com/kicksideai/kickside/commit/884cce06fc8969f56d1599b9b8cbc5e25d2c9ce2))
* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.2.57](https://github.com/kicksideai/kickside/compare/users-v0.2.56...users-v0.2.57) (2026-12-25)


### Bug Fixes

* **security,users:** default Security process_host to app:processes and mark internal Users boot hosts private ([#1577](https://github.com/kicksideai/kickside/issues/1577)) ([f2432d2](https://github.com/kicksideai/kickside/commit/f2432d20a24e1e9e1f79d7d22f9b5b18ef83ab10))

## [0.2.56](https://github.com/kicksideai/kickside/compare/users-v0.2.55...users-v0.2.56) (2026-12-25)


### Bug Fixes

* **ui:** keep the tab row of the System pages at one height ([#1563](https://github.com/kicksideai/kickside/issues/1563)) ([61c72dc](https://github.com/kicksideai/kickside/commit/61c72dcc95eccaf708093939c9b90edc80df138f))
* **users:** align sharing popup permissions into single-line rows ([#1547](https://github.com/kicksideai/kickside/issues/1547)) ([b917f02](https://github.com/kicksideai/kickside/commit/b917f021770d4d1eaa4aab8250b9f6409c61c0a7))

## [0.2.55](https://github.com/kicksideai/kickside/compare/users-v0.2.54...users-v0.2.55) (2026-12-24)


### Bug Fixes

* **app,users:** gate app:db, app:processes, app:gateway, and web_server_check behind instance_check.service ([#1531](https://github.com/kicksideai/kickside/issues/1531)) ([fc3d8d3](https://github.com/kicksideai/kickside/commit/fc3d8d39a750f99af852108ed15518d126403789))

## [0.2.54](https://github.com/kicksideai/kickside/compare/users-v0.2.53...users-v0.2.54) (2026-12-24)


### Features

* **users:** let mint_session end a sign-in sooner with max_seconds ([#1262](https://github.com/kicksideai/kickside/issues/1262)) ([a818d2b](https://github.com/kicksideai/kickside/commit/a818d2bbbf0d0f7b7400c0d5329c260c59dabbd6))


### Bug Fixes

* **inbox,blocks,users:** deliver Inbox reviews from bot-executed runs to the authorizing user ([f7c5a21](https://github.com/kicksideai/kickside/commit/f7c5a21bef72d392cf784542b5749f7625ea63c9))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))
* **ui:** compact headers and eliminate sparse strips across knowledge, users, models, inbox, and uploads ([#1511](https://github.com/kicksideai/kickside/issues/1511)) ([5c68f19](https://github.com/kicksideai/kickside/commit/5c68f19884a20c56253c520a37219112f3a433f2))
* **users,app:** close account dialog on Escape and verify release pack & nav popup ([#1494](https://github.com/kicksideai/kickside/issues/1494)) ([4bca175](https://github.com/kicksideai/kickside/commit/4bca175232a4d55353b7ca9bbcd0e9a860bf5fbf))
* **users,knowledge:** refine Share popup visuals and remove Sync from an app button ([#1506](https://github.com/kicksideai/kickside/issues/1506)) ([65a3d5d](https://github.com/kicksideai/kickside/commit/65a3d5da9671a8786b84ee518926a0b5862e2cf6))
* **users:** enforce single KickSide instance per data folder ([2e4d1a1](https://github.com/kicksideai/kickside/commit/2e4d1a1610181186636b9c0bd5f33263957e036a))
* **users:** retry concurrent membership revisions and map exhaustion to 409 ([#1515](https://github.com/kicksideai/kickside/issues/1515)) ([2515ec6](https://github.com/kicksideai/kickside/commit/2515ec6b7940252320c3f2008cbfcefd98e9a0a5))
* **users:** the web server check runs on a process host of its own ([#1448](https://github.com/kicksideai/kickside/issues/1448)) ([e224d27](https://github.com/kicksideai/kickside/commit/e224d271885200e3ef673c4979810e7237a32b87))

## [0.2.53](https://github.com/kicksideai/kickside/compare/users-v0.2.52...users-v0.2.53) (2026-12-22)


### Bug Fixes

* **users:** the install scripts replace an old Wippy, know a KickSide folder, and name how to change the port ([#1438](https://github.com/kicksideai/kickside/issues/1438)) ([fda5f92](https://github.com/kicksideai/kickside/commit/fda5f925243bf674071e7ef04c4dbcdd3ed8970f))

## [0.2.52](https://github.com/kicksideai/kickside/compare/users-v0.2.51...users-v0.2.52) (2026-12-21)


### Bug Fixes

* **users, security, models, ui-kit:** cut text carries its full text; a model's chips stay on one line ([#1403](https://github.com/kicksideai/kickside/issues/1403)) ([b308acc](https://github.com/kicksideai/kickside/commit/b308accfe9f0ccc7b9ff2f44bbdaa3ab5fe05e41))
* **users,automation:** show the selected run-as account and dim disabled buttons ([#1419](https://github.com/kicksideai/kickside/issues/1419)) ([a19c033](https://github.com/kicksideai/kickside/commit/a19c033e3ca87e525f3d98a8c0f665eba80d5c1f))

## [0.2.51](https://github.com/kicksideai/kickside/compare/users-v0.2.50...users-v0.2.51) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.2.50](https://github.com/kicksideai/kickside/compare/users-v0.2.49...users-v0.2.50) (2026-12-21)


### Bug Fixes

* **ui:** one create action per screen; empty states keep icon and text ([#1348](https://github.com/kicksideai/kickside/issues/1348)) ([93d1f5c](https://github.com/kicksideai/kickside/commit/93d1f5cb3aabb76ccb771e1a1dcdb752948e290d))
* **users:** show the server's reason when saving an account is refused ([#1333](https://github.com/kicksideai/kickside/issues/1333)) ([6407d1e](https://github.com/kicksideai/kickside/commit/6407d1eae0eba2281f7ea7e4f324d3243ef4c3a2))

## [0.2.49](https://github.com/kicksideai/kickside/compare/users-v0.2.48...users-v0.2.49) (2026-12-19)


### Bug Fixes

* **platform:** services attach the migration caller policy and wait for slow migrations ([#1319](https://github.com/kicksideai/kickside/issues/1319)) ([ebd49ae](https://github.com/kicksideai/kickside/commit/ebd49ae225d4879d4b8dd248ac615d0d406c3edd))

## [0.2.48](https://github.com/kicksideai/kickside/compare/users-v0.2.47...users-v0.2.48) (2026-12-19)


### Bug Fixes

* **platform:** settings, users, security and channel services wait for their migrations ([#1307](https://github.com/kicksideai/kickside/issues/1307)) ([1dfbaa0](https://github.com/kicksideai/kickside/commit/1dfbaa0f9397d696a40861ad7e34863ddf4aed9a))
* **users:** one startup banner that waits for the web server ([#1276](https://github.com/kicksideai/kickside/issues/1276)) ([65f4912](https://github.com/kicksideai/kickside/commit/65f4912e1ce426e3d0d127df54de0fa9188c5238))
* **users:** own password change warns before it signs the person out, from both entry points ([#1273](https://github.com/kicksideai/kickside/issues/1273)) ([8934c41](https://github.com/kicksideai/kickside/commit/8934c41295a47d937f57516ff348b2ffb367a615))

## [0.2.47](https://github.com/kicksideai/kickside/compare/users-v0.2.46...users-v0.2.47) (2026-12-17)


### Bug Fixes

* **users:** only administrators manage administrator accounts ([#1239](https://github.com/kicksideai/kickside/issues/1239)) ([c757068](https://github.com/kicksideai/kickside/commit/c7570681f508dd482c7af8c1efbee2cda9a3af36))

## [0.2.46](https://github.com/kicksideai/kickside/compare/users-v0.2.45...users-v0.2.46) (2026-12-13)


### Bug Fixes

* persist and harden first-run setup state ([#1201](https://github.com/kicksideai/kickside/issues/1201)) ([a0fe82b](https://github.com/kicksideai/kickside/commit/a0fe82b578c090abb8d626c21114819373471adf))

## [0.2.45](https://github.com/kicksideai/kickside/compare/users-v0.2.44...users-v0.2.45) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.44](https://github.com/kicksideai/kickside/compare/users-v0.2.43...users-v0.2.44) (2026-12-13)


### Bug Fixes

* keep setup closed after credential provisioning ([#1193](https://github.com/kicksideai/kickside/issues/1193)) ([49a2060](https://github.com/kicksideai/kickside/commit/49a20600aa30bb02f70e2ca1c43d123dbabf0cc7))

## [0.2.43](https://github.com/kicksideai/kickside/compare/users-v0.2.42...users-v0.2.43) (2026-12-12)


### Bug Fixes

* **users:** clear obsolete bootstrap claims on upgrade ([#1188](https://github.com/kicksideai/kickside/issues/1188)) ([2d1d9c9](https://github.com/kicksideai/kickside/commit/2d1d9c957c9b6cbac6c59f24646c534272179992))

## [0.2.42](https://github.com/kicksideai/kickside/compare/users-v0.2.41...users-v0.2.42) (2026-12-12)


### Features

* one-page first-run setup from the account to the workspace ([#1146](https://github.com/kicksideai/kickside/issues/1146)) ([fbab783](https://github.com/kicksideai/kickside/commit/fbab783ff520ac913bbb2b3cb7bd990f017c6f39))

## [0.2.41](https://github.com/kicksideai/kickside/compare/users-v0.2.40...users-v0.2.41) (2026-12-10)


### Features

* **users:** ask for a new password after a handoff sign-in ([4881d3f](https://github.com/kicksideai/kickside/commit/4881d3f644262493cdaa93278d6641329f31f940))
* **users:** ask for a new password after a handoff sign-in ([3e9c782](https://github.com/kicksideai/kickside/commit/3e9c7829f5f37a1c2e14885083781cca8d5bf758))

## [0.2.40](https://github.com/kicksideai/kickside/compare/users-v0.2.39...users-v0.2.40) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.39](https://github.com/kicksideai/kickside/compare/users-v0.2.38...users-v0.2.39) (2026-12-08)


### Features

* **users:** let the first change of a generated admin password skip the current password ([#1070](https://github.com/kicksideai/kickside/issues/1070)) ([efdfd19](https://github.com/kicksideai/kickside/commit/efdfd19c3ada1ee74020f5f808e7801af2aa1368))

## [0.2.38](https://github.com/kicksideai/kickside/compare/users-v0.2.37...users-v0.2.38) (2026-12-08)


### Bug Fixes

* **users:** keep the implicit sign-in scope out of stored memberships ([#1121](https://github.com/kicksideai/kickside/issues/1121)) ([62f0d71](https://github.com/kicksideai/kickside/commit/62f0d718acde7888a5f95029b3a37ce7dd7b2a2d))

## [0.2.37](https://github.com/kicksideai/kickside/compare/users-v0.2.36...users-v0.2.37) (2026-12-08)


### Bug Fixes

* page Security role holders by selected role ([#1107](https://github.com/kicksideai/kickside/issues/1107)) ([f41da13](https://github.com/kicksideai/kickside/commit/f41da132147b30c63183c6299eabf38c25f634c2))
* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.2.36](https://github.com/kicksideai/kickside/compare/users-v0.2.35...users-v0.2.36) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))
* **users:** restore logout and clean up deleted accounts and roles ([#1098](https://github.com/kicksideai/kickside/issues/1098)) ([7c07915](https://github.com/kicksideai/kickside/commit/7c079158d0be57781123e0e5ec80fe215f2c6370))

## [0.2.35](https://github.com/kicksideai/kickside/compare/users-v0.2.34...users-v0.2.35) (2026-11-28)


### Features

* add signup handoff, first-boot modules and opt-in generation checks ([#978](https://github.com/kicksideai/kickside/issues/978)) ([34b1159](https://github.com/kicksideai/kickside/commit/34b115990df4bd9c37770a0b4c6df1f730fc8a2c))

## [0.2.34](https://github.com/kicksideai/kickside/compare/users-v0.2.33...users-v0.2.34) (2026-11-28)


### Bug Fixes

* **users:** keep SSO sign-in facts under session metadata ([#996](https://github.com/kicksideai/kickside/issues/996)) ([a280ad4](https://github.com/kicksideai/kickside/commit/a280ad4883e455d45177a034585ad677c509890d))

## [0.2.33](https://github.com/kicksideai/kickside/compare/users-v0.2.32...users-v0.2.33) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.32](https://github.com/kicksideai/kickside/compare/users-v0.2.31...users-v0.2.32) (2026-11-25)


### Bug Fixes

* **users:** align sharing permission choices in a row ([#985](https://github.com/kicksideai/kickside/issues/985)) ([aca8ddf](https://github.com/kicksideai/kickside/commit/aca8ddff3dbc8093fafb1db7c8ae9d200c65dccc))

## [0.2.31](https://github.com/kicksideai/kickside/compare/users-v0.2.30...users-v0.2.31) (2026-11-24)


### Bug Fixes

* restore frontend checks and Share focus styling ([#960](https://github.com/kicksideai/kickside/issues/960)) ([1ca06ea](https://github.com/kicksideai/kickside/commit/1ca06ea0d174bd0572373c15515cda026f2fbfe3))

## [0.2.30](https://github.com/kicksideai/kickside/compare/users-v0.2.29...users-v0.2.30) (2026-11-22)


### Bug Fixes

* **users:** show permission effects beside Share choices ([#912](https://github.com/kicksideai/kickside/issues/912)) ([6d2705a](https://github.com/kicksideai/kickside/commit/6d2705a5f1ffbae6da90b785b98aa5d1263e7536))

## [0.2.29](https://github.com/kicksideai/kickside/compare/users-v0.2.28...users-v0.2.29) (2026-11-21)


### Bug Fixes

* **users:** adopt retained authentication storage ([#877](https://github.com/kicksideai/kickside/issues/877)) ([4485692](https://github.com/kicksideai/kickside/commit/44856928c153e442ef6fa452329109c3fc9ff457))

## [0.2.28](https://github.com/kicksideai/kickside/compare/users-v0.2.27...users-v0.2.28) (2026-11-20)


### Bug Fixes

* **users:** retry execution when policy groups are unavailable ([#759](https://github.com/kicksideai/kickside/issues/759)) ([fc11ad1](https://github.com/kicksideai/kickside/commit/fc11ad14b11f629904d08943bfb9af139c8a6388))

## [0.2.27](https://github.com/kicksideai/kickside/compare/users-v0.2.26...users-v0.2.27) (2026-11-20)


### Bug Fixes

* **users:** keep Share usable in narrow dialogs ([eaa4040](https://github.com/kicksideai/kickside/commit/eaa404054d08055acf0453ddd264c4fc5d132f07))

## [0.2.26](https://github.com/kicksideai/kickside/compare/users-v0.2.25...users-v0.2.26) (2026-11-20)


### Bug Fixes

* **users:** confirm before revoking shared access ([#719](https://github.com/kicksideai/kickside/issues/719)) ([3d49ac8](https://github.com/kicksideai/kickside/commit/3d49ac820497b7e45692dce67287657f02c09deb))

## [0.2.25](https://github.com/kicksideai/kickside/compare/users-v0.2.24...users-v0.2.25) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.24](https://github.com/kicksideai/kickside/compare/users-v0.2.23...users-v0.2.24) (2026-11-17)


### Bug Fixes

* **core:** expose projection failures and restore active slot wakes ([#505](https://github.com/kicksideai/kickside/issues/505)) ([e44a75f](https://github.com/kicksideai/kickside/commit/e44a75f6edcbde07a5f4e9ed21aa1bc56b77baba))

## [0.2.23](https://github.com/kicksideai/kickside/compare/users-v0.2.22...users-v0.2.23) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.2.22](https://github.com/kicksideai/kickside/compare/users-v0.2.21...users-v0.2.22) (2026-11-13)


### Bug Fixes

* align System settings navigation and administration panes ([#449](https://github.com/kicksideai/kickside/issues/449)) ([f113972](https://github.com/kicksideai/kickside/commit/f113972709e065c17ecc112b61cc4bd141b75a87))

## [0.2.21](https://github.com/kicksideai/kickside/compare/users-v0.2.20...users-v0.2.21) (2026-11-12)


### Bug Fixes

* **inbox:** enforce addressed access and committed notifications ([#444](https://github.com/kicksideai/kickside/issues/444)) ([c4d3ba9](https://github.com/kicksideai/kickside/commit/c4d3ba96c758fb8b60304898cdfec4018e37fc12))
* **inbox:** restore personal inbox items ([#447](https://github.com/kicksideai/kickside/issues/447)) ([3b3d732](https://github.com/kicksideai/kickside/commit/3b3d7322a3d05f84798526598517a2557489065c))

## [0.2.20](https://github.com/kicksideai/kickside/compare/users-v0.2.19...users-v0.2.20) (2026-11-12)


### Features

* **inbox:** support private principal-addressed items ([#438](https://github.com/kicksideai/kickside/issues/438)) ([141ec96](https://github.com/kicksideai/kickside/commit/141ec9604b6361502646dda8dec05a0ed0f4e262))

## [0.2.19](https://github.com/kicksideai/kickside/compare/users-v0.2.18...users-v0.2.19) (2026-11-09)


### Bug Fixes

* preserve lifecycle upgrades and user directory snapshots ([#386](https://github.com/kicksideai/kickside/issues/386)) ([0a842c1](https://github.com/kicksideai/kickside/commit/0a842c16e53b4865771cad9be71680d5e189391d))

## [0.2.18](https://github.com/kicksideai/kickside/compare/users-v0.2.17...users-v0.2.18) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.17](https://github.com/kicksideai/kickside/compare/users-v0.2.16...users-v0.2.17) (2026-10-31)


### Performance Improvements

* **users:** batch memberships for a listed user page ([#271](https://github.com/kicksideai/kickside/issues/271)) ([73e0b19](https://github.com/kicksideai/kickside/commit/73e0b19cd693f5e19f4bc57e43a3ac63f3b33d3f))

## [0.2.16](https://github.com/kicksideai/kickside/compare/users-v0.2.15...users-v0.2.16) (2026-10-30)


### Bug Fixes

* **users:** keep per-login facts in the session block of actor metadata ([ea23ac2](https://github.com/kicksideai/kickside/commit/ea23ac223ad67b31e3076930223a5d77cd79b007))

## [0.2.15](https://github.com/kicksideai/kickside/compare/users-v0.2.14...users-v0.2.15) (2026-10-30)


### Bug Fixes

* **security:** resolve only live group authority ([402ec62](https://github.com/kicksideai/kickside/commit/402ec625779094efa1df0b57a83bedc0b3e32c55))

## [0.2.14](https://github.com/kicksideai/kickside/compare/users-v0.2.13...users-v0.2.14) (2026-10-29)


### Bug Fixes

* **security:** isolate role source reads from caller denials ([#233](https://github.com/kicksideai/kickside/issues/233)) ([3ab6915](https://github.com/kicksideai/kickside/commit/3ab6915c56448b63a525ddcf1f8e1f7c460b4d7a))

## [0.2.13](https://github.com/kicksideai/kickside/compare/users-v0.2.12...users-v0.2.13) (2026-10-29)


### Bug Fixes

* **security:** preserve native delegation through composed roles ([#218](https://github.com/kicksideai/kickside/issues/218)) ([80c8747](https://github.com/kicksideai/kickside/commit/80c87475c238d8782ad422aafef249ea24b12a2b))
* **users:** require canonical IDs for directory group lookup ([1a4b3ac](https://github.com/kicksideai/kickside/commit/1a4b3acd7ad729a2afa97bc3428fd3b381b7dad0))

## [0.2.12](https://github.com/kicksideai/kickside/compare/users-v0.2.11...users-v0.2.12) (2026-10-28)


### Bug Fixes

* align System account and permission administration ([#197](https://github.com/kicksideai/kickside/issues/197)) ([fb19352](https://github.com/kicksideai/kickside/commit/fb1935229cba380343c98b252e132cf7ecbce6f3))
* **users:** read profile membership configuration with owner authority ([#200](https://github.com/kicksideai/kickside/issues/200)) ([2c19801](https://github.com/kicksideai/kickside/commit/2c19801d06efc6975ccee28637f06a03d2e96ffd))

## [0.2.11](https://github.com/kicksideai/kickside/compare/users-v0.2.9...users-v0.2.11) (2026-10-28)


### Bug Fixes

* consolidate default account roles ([aafe19c](https://github.com/kicksideai/kickside/commit/aafe19cd2ac7d58ed04f4d035cef91995eab8dce))
* consolidate default account roles ([02b9f4b](https://github.com/kicksideai/kickside/commit/02b9f4bc47efb852b9f20c2f08edebb9c6d28972))
* **users:** preserve deferred sharing after role consolidation ([102c926](https://github.com/kicksideai/kickside/commit/102c926b2bea879ab25cbf540c364bb7579e7394))
* **users:** preserve deferred sharing identities after role consolidation ([1ec9d29](https://github.com/kicksideai/kickside/commit/1ec9d293ac22a9f07311ca3c8413cff376852e97))
* **users:** retain live ACL aliases without mint-time defaults ([488a15b](https://github.com/kicksideai/kickside/commit/488a15b31993452eb4b0a6aafd2de5122f1e2763))

## [0.2.9](https://github.com/kicksideai/kickside/compare/users-v0.2.8...users-v0.2.9) (2026-10-28)


### Bug Fixes

* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))
* **users:** map live authority to Runtime policies ([2dc0120](https://github.com/kicksideai/kickside/commit/2dc01208793ea8b3779a87b0497b06e70d1d00c2))
* **users:** omit configured bootstrap passwords from runtime logs ([9bf7a4f](https://github.com/kicksideai/kickside/commit/9bf7a4f34d9d5e8c66888f86fc6dfd9be6dec9c7))
* **users:** preserve saved login scope metadata during validation ([d7cc51e](https://github.com/kicksideai/kickside/commit/d7cc51e9573b9c6b1d39fcb7780e5b614d336b2e))
* **users:** preserve session projection resolver access ([#176](https://github.com/kicksideai/kickside/issues/176)) ([6a391ab](https://github.com/kicksideai/kickside/commit/6a391ab8abc3be5c9905f56484a3e2fac50e2d79))
* **users:** require released source-scope implementations ([a2d5271](https://github.com/kicksideai/kickside/commit/a2d52713ec37a6580dfc56da353532d57659670c))
* **users:** resolve live source-policy authority through Security ([e7b1fb1](https://github.com/kicksideai/kickside/commit/e7b1fb19655bcca882e71b523c229ac1223d2216))

## [0.2.8](https://github.com/kicksideai/kickside/compare/users-v0.2.7...users-v0.2.8) (2026-10-22)


### Bug Fixes

* preserve execution failure and session acquisition semantics ([#76](https://github.com/kicksideai/kickside/issues/76)) ([2df07e3](https://github.com/kicksideai/kickside/commit/2df07e32a36bb5cf2f20a2eaf030c7d12a4ccb08))
* return typed execution construction failures ([#73](https://github.com/kicksideai/kickside/issues/73)) ([1219db2](https://github.com/kicksideai/kickside/commit/1219db2e21623b8e578c2fb4bafe2bc199ea1968))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))
* **users:** restore modal account dialogs and align Users with system pages ([2d40caf](https://github.com/kicksideai/kickside/commit/2d40cafff8b6f677fe50f2939cf02af24059da9c))

## 0.2.7 (2026-10-17)

- Refresh packaged frontend assets and documentation.

## 0.2.6 (2026-10-16)

- Verify password hashes from earlier releases and upgrade them after successful authentication.

## 0.2.2 (2026-10-09)

- Keep the email-grant migration independent of later user schema, so updates from older installs apply (33436d34d).

## 0.2.1 (2026-10-09)

- fix(mcp): retain issuing authority and revoke reduced delegations (fd9953e90)
- Preserve native Users administrative failures and classify stable codes (013eede85)
- Build frontend assets with the current published UI Kit stylesheet.

## 0.2.0 (2026-10-08)

- test: guard user-visible issue behavior through the browser (dd2f3d834)
- fix(identity): include live group metadata in authorizer evaluation (259f008e3)
- fix(users): preserve the numeric group-update revocation result (7f9234a75)
- fix(identity): check reduction fences for every live group scope (0f79e3e9e)
- fix(users): preserve sessions for membership expansions and no-ops (62a385d25)
- fix: evaluate deferred delegation in live authorizer scope (9671d4ed6)
- Reserve session authority metadata and guard membership token retention (e5c4d8b8e)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- fix(users): enroll default groups under the account lock order (92f382bec)
- fix(users): order session invalidation on account row locks (38d7153e7)
- Remove session token-data rewrite; access expansions keep sessions, new access arrives at next login (d4c5e888d)
- Complete Users management: scoped System tabs, scope catalog and declared memberships (829cb91b7)
- Gate System navigation and settings tabs by their declared capabilities (c39276bbe)
- Preserve member tokens and refresh native grants on access expansions (9980e8ede)
- Declare selectable Users management and gate shell contributions by capability (ffc32f170)
- Default module member requirements to platform Members (a05332552)
- Issue sessions from current account generation after policy reconciliation (6eac2a9ac)
- Keep wildcard sessions whose excluded actions a change cannot grant (00465b116)
- Fence enrolled groups before native scope projection (d457201d1)
- Resolve the native group projector as a fresh Users dependency (e6561d734)
- Mint and recover one named scope for every membership set (80d837cbd)
- Enforce component module authority and preserve unchanged unrestricted sessions (072f7e01a)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- feat: project native policy groups and app membership defaults (bffdd401a)
- Execute registered API, transform, policy and picker test cases (e319c69c8)
- Keep cluster name and directory read authority in owning modules (97da56fd2)
- users: supply the member database selector grant through host scope (f330f0ad1)
- users: search the complete principal directory with continuation (6b8444608)
- users: preserve whole account membership at authentication boundaries (5b7e84f57)
- fix(users): own group member expansion runtime identity (2de942be0)
- Bind Keeper MCP authentication to live Users groups (7a2c5c9e6)

## 0.1.51

Current published Hub version.
