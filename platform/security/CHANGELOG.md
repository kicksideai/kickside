# Changelog

## [0.2.53](https://github.com/kicksideai/kickside/compare/security-v0.2.52...security-v0.2.53) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.52](https://github.com/kicksideai/kickside/compare/security-v0.2.51...security-v0.2.52) (2027-01-01)


### Bug Fixes

* **security,users:** role and module changes apply live and end no token or sign-in ([#1667](https://github.com/kicksideai/kickside/issues/1667)) ([bbdfd73](https://github.com/kicksideai/kickside/commit/bbdfd73b813065994c02e8764b7d0cd58e9c9d51))

## [0.2.51](https://github.com/kicksideai/kickside/compare/security-v0.2.50...security-v0.2.51) (2026-12-31)


### Bug Fixes

* **security:** apply permission changes live without ending sign-ins ([#1683](https://github.com/kicksideai/kickside/issues/1683)) ([dfc5afd](https://github.com/kicksideai/kickside/commit/dfc5afd84c30dbfb806c3c3f1b3f39cc34547454))

## [0.2.50](https://github.com/kicksideai/kickside/compare/security-v0.2.49...security-v0.2.50) (2026-12-30)


### Bug Fixes

* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))
* **ui:** rebuild interface bundles with the current shared styles ([#1648](https://github.com/kicksideai/kickside/issues/1648)) ([33b4594](https://github.com/kicksideai/kickside/commit/33b4594d991c1847f378b3c37d2a338845685c5e))

## [0.2.49](https://github.com/kicksideai/kickside/compare/security-v0.2.48...security-v0.2.49) (2026-12-25)


### Bug Fixes

* **transfer,oauth,core,jobs,security:** validate bundle part paths and handle ternary retryable errors ([#1585](https://github.com/kicksideai/kickside/issues/1585)) ([a89bb73](https://github.com/kicksideai/kickside/commit/a89bb731ac4f01a26126357e1496154e67ae2611))

## [0.2.48](https://github.com/kicksideai/kickside/compare/security-v0.2.47...security-v0.2.48) (2026-12-25)


### Bug Fixes

* **security,users:** default Security process_host to app:processes and mark internal Users boot hosts private ([#1577](https://github.com/kicksideai/kickside/issues/1577)) ([f2432d2](https://github.com/kicksideai/kickside/commit/f2432d20a24e1e9e1f79d7d22f9b5b18ef83ab10))

## [0.2.47](https://github.com/kicksideai/kickside/compare/security-v0.2.46...security-v0.2.47) (2026-12-25)


### Bug Fixes

* **ui:** keep the tab row of the System pages at one height ([#1563](https://github.com/kicksideai/kickside/issues/1563)) ([61c72dc](https://github.com/kicksideai/kickside/commit/61c72dcc95eccaf708093939c9b90edc80df138f))

## [0.2.46](https://github.com/kicksideai/kickside/compare/security-v0.2.45...security-v0.2.46) (2026-12-24)


### Bug Fixes

* **cluster:** cluster-mode failover hardening, pg cache/scope sync, EVENTUAL policies, and --profile cluster ([#1513](https://github.com/kicksideai/kickside/issues/1513)) ([722f87b](https://github.com/kicksideai/kickside/commit/722f87bf715740ba6c061e06590eea6b9db5ce75))
* **cluster:** standby backoff, scope reconcile conflict retry, and webhook 413 mapping ([#1524](https://github.com/kicksideai/kickside/issues/1524)) ([d1246df](https://github.com/kicksideai/kickside/commit/d1246dfa19974b4b8a2036adfb07a977284d096e))
* **security:** respect security.scope requirement bindings in dynamic group composition ([#1484](https://github.com/kicksideai/kickside/issues/1484)) ([3f6020b](https://github.com/kicksideai/kickside/commit/3f6020babdd0100bc46b3c304374c9817aa7f834))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.2.45](https://github.com/kicksideai/kickside/compare/security-v0.2.44...security-v0.2.45) (2026-12-22)


### Bug Fixes

* **hub,security,ui:** focus outlines follow the shared design ([#1443](https://github.com/kicksideai/kickside/issues/1443)) ([7119d3a](https://github.com/kicksideai/kickside/commit/7119d3a460eb6a2af3a84701b27692cc77e206d7))
* **ui-kit,jobs,security,ui,widgets:** dialogs close with Escape, settings scroll on phones and show Background jobs ([#1459](https://github.com/kicksideai/kickside/issues/1459)) ([b941c05](https://github.com/kicksideai/kickside/commit/b941c05246064bddd67d287fae460f8b8631bd3f))

## [0.2.44](https://github.com/kicksideai/kickside/compare/security-v0.2.43...security-v0.2.44) (2026-12-21)


### Bug Fixes

* **users, security, models, ui-kit:** cut text carries its full text; a model's chips stay on one line ([#1403](https://github.com/kicksideai/kickside/issues/1403)) ([b308acc](https://github.com/kicksideai/kickside/commit/b308accfe9f0ccc7b9ff2f44bbdaa3ab5fe05e41))

## [0.2.43](https://github.com/kicksideai/kickside/compare/security-v0.2.42...security-v0.2.43) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.2.42](https://github.com/kicksideai/kickside/compare/security-v0.2.41...security-v0.2.42) (2026-12-21)


### Bug Fixes

* **security:** name an unavailable permission by its id ([#1343](https://github.com/kicksideai/kickside/issues/1343)) ([b79e012](https://github.com/kicksideai/kickside/commit/b79e012813f8101bc4d8db03dcfdede781f88025))
* **ui:** phone shell top bar, surface header phone layout, faint text contrast ([#1336](https://github.com/kicksideai/kickside/issues/1336)) ([894b05d](https://github.com/kicksideai/kickside/commit/894b05d1f0b018835d113a1ecf32c369de5e8a34))

## [0.2.41](https://github.com/kicksideai/kickside/compare/security-v0.2.40...security-v0.2.41) (2026-12-19)


### Bug Fixes

* **platform:** settings, users, security and channel services wait for their migrations ([#1307](https://github.com/kicksideai/kickside/issues/1307)) ([1dfbaa0](https://github.com/kicksideai/kickside/commit/1dfbaa0f9397d696a40861ad7e34863ddf4aed9a))
* **security:** mark a group set current only after its caller fence completes ([#1304](https://github.com/kicksideai/kickside/issues/1304)) ([a757bba](https://github.com/kicksideai/kickside/commit/a757bba5c9c0cd97c61d686fcda4764d7bf89fe4))

## [0.2.40](https://github.com/kicksideai/kickside/compare/security-v0.2.39...security-v0.2.40) (2026-12-17)


### Bug Fixes

* **security:** keep queued scope requests across a hot update ([#1247](https://github.com/kicksideai/kickside/issues/1247)) ([6403e85](https://github.com/kicksideai/kickside/commit/6403e85f7d210ff6047d23b68a2f378e1a9c2a34))

## [0.2.39](https://github.com/kicksideai/kickside/compare/security-v0.2.38...security-v0.2.39) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.38](https://github.com/kicksideai/kickside/compare/security-v0.2.37...security-v0.2.38) (2026-12-11)


### Bug Fixes

* **security:** preserve user memberships when editing roles ([#1150](https://github.com/kicksideai/kickside/issues/1150)) ([a69846a](https://github.com/kicksideai/kickside/commit/a69846a2dad1b90e8f150dd95fcdf0c81da4c47c))

## [0.2.37](https://github.com/kicksideai/kickside/compare/security-v0.2.36...security-v0.2.37) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.36](https://github.com/kicksideai/kickside/compare/security-v0.2.35...security-v0.2.36) (2026-12-08)


### Bug Fixes

* page Security role holders by selected role ([#1107](https://github.com/kicksideai/kickside/issues/1107)) ([f41da13](https://github.com/kicksideai/kickside/commit/f41da132147b30c63183c6299eabf38c25f634c2))
* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.2.35](https://github.com/kicksideai/kickside/compare/security-v0.2.34...security-v0.2.35) (2026-12-07)


### Bug Fixes

* **users:** restore logout and clean up deleted accounts and roles ([#1098](https://github.com/kicksideai/kickside/issues/1098)) ([7c07915](https://github.com/kicksideai/kickside/commit/7c079158d0be57781123e0e5ec80fe215f2c6370))

## [0.2.34](https://github.com/kicksideai/kickside/compare/security-v0.2.33...security-v0.2.34) (2026-12-03)


### Bug Fixes

* **security:** budget large registry projection plans ([#1023](https://github.com/kicksideai/kickside/issues/1023)) ([ab16e55](https://github.com/kicksideai/kickside/commit/ab16e55e45f8bdf173280e12bb1bbaa2f47ca398))

## [0.2.33](https://github.com/kicksideai/kickside/compare/security-v0.2.32...security-v0.2.33) (2026-11-28)


### Bug Fixes

* **app:** restore locked boot and correct foundation regressions ([#1004](https://github.com/kicksideai/kickside/issues/1004)) ([5186e31](https://github.com/kicksideai/kickside/commit/5186e3128bac9e920e168c93e7a3110fe57541fa))

## [0.2.32](https://github.com/kicksideai/kickside/compare/security-v0.2.31...security-v0.2.32) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.31](https://github.com/kicksideai/kickside/compare/security-v0.2.30...security-v0.2.31) (2026-11-21)


### Bug Fixes

* **security:** distinguish assignable role permissions from technical policies ([#864](https://github.com/kicksideai/kickside/issues/864)) ([8eb5b90](https://github.com/kicksideai/kickside/commit/8eb5b90aa6a1dd4acfda93fd144537c353fcdfab))
* **security:** exclude restricted scopes from account assignments ([#863](https://github.com/kicksideai/kickside/issues/863)) ([5f0ea40](https://github.com/kicksideai/kickside/commit/5f0ea408a3d399327a23864df7e5c64289e97394))

## [0.2.30](https://github.com/kicksideai/kickside/compare/security-v0.2.29...security-v0.2.30) (2026-11-19)


### Bug Fixes

* **security:** list declared permissions in the role picker ([#558](https://github.com/kicksideai/kickside/issues/558)) ([b768118](https://github.com/kicksideai/kickside/commit/b7681183c3fe087165dbb9638b4a565ed0eb3e61))

## [0.2.29](https://github.com/kicksideai/kickside/compare/security-v0.2.28...security-v0.2.29) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))

## [0.2.28](https://github.com/kicksideai/kickside/compare/security-v0.2.27...security-v0.2.28) (2026-11-16)


### Bug Fixes

* **jobs:** bound operator health reads with existing indexes ([#478](https://github.com/kicksideai/kickside/issues/478)) ([f806c8c](https://github.com/kicksideai/kickside/commit/f806c8c02cacd2b1d3a1b679a187909c9a47aab7))

## [0.2.27](https://github.com/kicksideai/kickside/compare/security-v0.2.26...security-v0.2.27) (2026-11-13)


### Bug Fixes

* align System settings navigation and administration panes ([#449](https://github.com/kicksideai/kickside/issues/449)) ([f113972](https://github.com/kicksideai/kickside/commit/f113972709e065c17ecc112b61cc4bd141b75a87))

## [0.2.26](https://github.com/kicksideai/kickside/compare/security-v0.2.25...security-v0.2.26) (2026-11-09)


### Bug Fixes

* **security:** present role permissions and grant states clearly ([#381](https://github.com/kicksideai/kickside/issues/381)) ([274bc83](https://github.com/kicksideai/kickside/commit/274bc83fe92592c408eb479357a9c74c0dcef67d))

## [0.2.25](https://github.com/kicksideai/kickside/compare/security-v0.2.24...security-v0.2.25) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.24](https://github.com/kicksideai/kickside/compare/security-v0.2.23...security-v0.2.24) (2026-11-07)


### Bug Fixes

* **security:** read only what the requested groups reach ([#323](https://github.com/kicksideai/kickside/issues/323)) ([36676fd](https://github.com/kicksideai/kickside/commit/36676fd486d7485b343511388f9ac33a6be7ad26))

## [0.2.23](https://github.com/kicksideai/kickside/compare/security-v0.2.22...security-v0.2.23) (2026-10-30)


### Bug Fixes

* **users:** keep per-login facts in the session block of actor metadata ([ea23ac2](https://github.com/kicksideai/kickside/commit/ea23ac223ad67b31e3076930223a5d77cd79b007))

## [0.2.22](https://github.com/kicksideai/kickside/compare/security-v0.2.21...security-v0.2.22) (2026-10-30)


### Bug Fixes

* **security:** resolve only live group authority ([402ec62](https://github.com/kicksideai/kickside/commit/402ec625779094efa1df0b57a83bedc0b3e32c55))

## [0.2.21](https://github.com/kicksideai/kickside/compare/security-v0.2.20...security-v0.2.21) (2026-10-30)


### Bug Fixes

* **security:** resolve live compositions before projection ([#255](https://github.com/kicksideai/kickside/issues/255)) ([f2db3b4](https://github.com/kicksideai/kickside/commit/f2db3b47a6bc809c500e0d3127418286aa77fb42))

## [0.2.20](https://github.com/kicksideai/kickside/compare/security-v0.2.19...security-v0.2.20) (2026-10-30)


### Features

* **security:** simplify run-as permission management ([#175](https://github.com/kicksideai/kickside/issues/175)) ([42029e5](https://github.com/kicksideai/kickside/commit/42029e5d756361a8c42cfa8dc737138c2c3079c0))

## [0.2.19](https://github.com/kicksideai/kickside/compare/security-v0.2.18...security-v0.2.19) (2026-10-29)


### Bug Fixes

* **security:** isolate role source reads from caller denials ([#233](https://github.com/kicksideai/kickside/issues/233)) ([3ab6915](https://github.com/kicksideai/kickside/commit/3ab6915c56448b63a525ddcf1f8e1f7c460b4d7a))

## [0.2.18](https://github.com/kicksideai/kickside/compare/security-v0.2.17...security-v0.2.18) (2026-10-29)


### Bug Fixes

* **security:** preserve native delegation through composed roles ([#218](https://github.com/kicksideai/kickside/issues/218)) ([80c8747](https://github.com/kicksideai/kickside/commit/80c87475c238d8782ad422aafef249ea24b12a2b))

## [0.2.17](https://github.com/kicksideai/kickside/compare/security-v0.2.16...security-v0.2.17) (2026-10-28)


### Bug Fixes

* align System account and permission administration ([#197](https://github.com/kicksideai/kickside/issues/197)) ([fb19352](https://github.com/kicksideai/kickside/commit/fb1935229cba380343c98b252e132cf7ecbce6f3))

## [0.2.16](https://github.com/kicksideai/kickside/compare/security-v0.2.15...security-v0.2.16) (2026-10-28)


### Bug Fixes

* consolidate default account roles ([aafe19c](https://github.com/kicksideai/kickside/commit/aafe19cd2ac7d58ed04f4d035cef91995eab8dce))
* consolidate default account roles ([02b9f4b](https://github.com/kicksideai/kickside/commit/02b9f4bc47efb852b9f20c2f08edebb9c6d28972))

## [0.2.15](https://github.com/kicksideai/kickside/compare/security-v0.2.14...security-v0.2.15) (2026-10-28)


### Bug Fixes

* **security:** read projection readiness from native authority ([#178](https://github.com/kicksideai/kickside/issues/178)) ([ec25552](https://github.com/kicksideai/kickside/commit/ec255523e03a42f89eccb7871053c29724e7d3a5))

## [0.2.14](https://github.com/kicksideai/kickside/compare/security-v0.2.13...security-v0.2.14) (2026-10-28)


### Bug Fixes

* **security:** omit deleted policies from registry previews ([819712e](https://github.com/kicksideai/kickside/commit/819712e42935b0e8cc027add0dd32ba0ee1cd91d))
* **security:** project module access in the same registry version as an install ([20152e2](https://github.com/kicksideai/kickside/commit/20152e288a994e4c48e59b43ca1bd89b55444be0))
* **security:** project module access in the same registry version as an install ([049ff9e](https://github.com/kicksideai/kickside/commit/049ff9e6ccf9666d95274d0faebe669e2008c7e6))

## [0.2.13](https://github.com/kicksideai/kickside/compare/security-v0.2.12...security-v0.2.13) (2026-10-26)


### Bug Fixes

* **security:** expose live scope resolution during staged upgrades ([db3c54d](https://github.com/kicksideai/kickside/commit/db3c54d66cc2dfc17da33040357e1decee522bf8))
* **security:** expose live scope resolution during staged upgrades ([ed39a5e](https://github.com/kicksideai/kickside/commit/ed39a5e7f85a9a2f3669853dc63b508af5ebb9a3))
* **security:** preserve native scopes alongside source resolution ([39de48e](https://github.com/kicksideai/kickside/commit/39de48e1964617fad60b36873f78e0cbbe6d1584))

## [0.2.12](https://github.com/kicksideai/kickside/compare/security-v0.2.11...security-v0.2.12) (2026-10-26)


### Performance Improvements

* **security:** avoid hashing unchanged projection bindings ([3264022](https://github.com/kicksideai/kickside/commit/3264022b4becd082376f16dfd78be29103c35cca))
* **security:** skip hashes for equal projected bindings ([528a6e1](https://github.com/kicksideai/kickside/commit/528a6e1c9a9e317be198993e94bbce1f4491d0f5))

## [0.2.11](https://github.com/kicksideai/kickside/compare/security-v0.2.10...security-v0.2.11) (2026-10-25)


### Bug Fixes

* **security:** avoid duplicate registry projection passes ([#144](https://github.com/kicksideai/kickside/issues/144)) ([f5f0a03](https://github.com/kicksideai/kickside/commit/f5f0a030e85edcacb0cdca5e7469ee41e21f655e))

## [0.2.10](https://github.com/kicksideai/kickside/compare/security-v0.2.9...security-v0.2.10) (2026-10-22)


### Bug Fixes

* **security:** return a module install only after the scope projection applies ([595b4db](https://github.com/kicksideai/kickside/commit/595b4db248055aa304f5ecd2919329133dc5681c))
* **security:** return a module install only after the scope projection applies ([ed4c0e2](https://github.com/kicksideai/kickside/commit/ed4c0e28979c921e9a799e7e042f8e6d913ab16a))
* **security:** use shared tabs for administration ([74cd95a](https://github.com/kicksideai/kickside/commit/74cd95aa1590c84bf0d127150684a8f974bff155))

## 0.2.9 (2026-10-17)

- Refresh packaged frontend assets and documentation.

## 0.2.8 (2026-10-16)

- Project stored groups over available policies and expose the complete assignable scope catalog.

## 0.2.6 (2026-10-14)

- Complete pending delegation fences before taking the projection snapshot so ongoing registry changes permit scope projection completion and convergence.

## 0.2.5 (2026-10-13)

- Assign covering projected grants once, preserve captured binding identities and delegation fences, and prove resource-prefix coverage through the shared policy helper.

## 0.2.2 (2026-10-09)

- Preserve native HTTP failures and acknowledge committed scope and membership changes.

## 0.2.1 (2026-10-09)

- Preserve native persistence, membership, scope and materialization errors with their retryability and cause.
- Build frontend assets with the current published UI Kit stylesheet.

## 0.2.0 (2026-10-08)

- fix(security): scope reuse closes on reductions of composed source groups and ignores expansion-only fences (c5acea157)
- fix(users): revoke removed group ACL authority across membership writers (099d27cc2)
- fix(security): honor fences on materialized group sets (524deb0fd)
- fix(identity): check reduction fences for every live group scope (0f79e3e9e)
- fix(security): refuse group resolution while a reduction is pending (f54cf4ef1)
- fix(users): preserve sessions for membership expansions and no-ops (62a385d25)
- Add checked scope projection materialization (3ee1880d6)
- Grant the scope reconcile clients the reconcile request function (6ae9c85c5)
- Deliver scope reconcile, OAuth, upload and profile signals under service identities (90ce38da7)
- Fail a scope projection pass only against the registry it read (29754006c)
- Plan each scope projection pass against one registry snapshot (c99c81f93)
- Keep the scope projector serving under queued and departed callers (62a509745)
- fix: bind transitive Security requirements in hosts and Hub plans (235fdf804)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Remove session token-data rewrite; access expansions keep sessions, new access arrives at next login (d4c5e888d)
- Complete Users management: scoped System tabs, scope catalog and declared memberships (829cb91b7)
- Preserve member tokens and refresh native grants on access expansions (9980e8ede)
- Keep group policy projection canonical across restarts (a58bb51e7)
- Declare platform Members scope and installed module composition (d064a0121)
- Grant materializer transport on resolved process identities (1cc500075)
- Authorize scope projection transport inside the materializer (8e17d2209)
- Project deterministic native security groups for membership sets (a0ae17dcd)
- Complete module policies for SSO and dynamic scope resources (a694563bf)
- Enforce component module authority and preserve unchanged unrestricted sessions (072f7e01a)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(security): reserve producer capabilities for module services (59bede7cd)
- feat(security): compose application groups from module policies (0fc8b5e18)
- feat: project native policy groups and app membership defaults (bffdd401a)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)
- Await projector teardown between reconciliation cases (a3418a628)
- fix(frontend): consolidate retained rollout styles and sticky layer (884ee6454)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- fix(security): acknowledge scope reconciliation after admin writes (02809876d)

## 0.1.38

Current published Hub version.
