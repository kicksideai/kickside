# Changelog

## [0.3.51](https://github.com/kicksideai/kickside/compare/component-v0.3.50...component-v0.3.51) (2026-12-31)


### Bug Fixes

* **component:** give the deletion of a large tree ten minutes ([#1673](https://github.com/kicksideai/kickside/issues/1673)) ([52ba6f1](https://github.com/kicksideai/kickside/commit/52ba6f1859781ee70c0e0b8675eb4aeb454e8c0d))

## [0.3.50](https://github.com/kicksideai/kickside/compare/component-v0.3.49...component-v0.3.50) (2026-12-30)


### Features

* **component:** remove the grants of a group in one call ([#1649](https://github.com/kicksideai/kickside/issues/1649)) ([8c540fb](https://github.com/kicksideai/kickside/commit/8c540fb9f8307812737bb575b8e8e794c7d5d92d))

## [0.3.49](https://github.com/kicksideai/kickside/compare/component-v0.3.48...component-v0.3.49) (2026-12-26)


### Bug Fixes

* **component,automation:** report and uninstall automations installed before drives ([#1606](https://github.com/kicksideai/kickside/issues/1606)) ([2d5a463](https://github.com/kicksideai/kickside/commit/2d5a463ba3a985cb7f25dfb8d6f27111b2a1363e))

## [0.3.48](https://github.com/kicksideai/kickside/compare/component-v0.3.47...component-v0.3.48) (2026-12-26)


### Bug Fixes

* **component,uploads:** remove remaining bare :retryable() traps and harden uploads API error responses ([#1589](https://github.com/kicksideai/kickside/issues/1589)) ([b273442](https://github.com/kicksideai/kickside/commit/b273442a2a6f15fda80efd85fab91d42e8b47ee7))

## [0.3.47](https://github.com/kicksideai/kickside/compare/component-v0.3.46...component-v0.3.47) (2026-12-25)


### Bug Fixes

* **contract:** redact internal messages and cause details on HTTP 5xx responses ([#1586](https://github.com/kicksideai/kickside/issues/1586)) ([884cce0](https://github.com/kicksideai/kickside/commit/884cce06fc8969f56d1599b9b8cbc5e25d2c9ce2))

## [0.3.46](https://github.com/kicksideai/kickside/compare/component-v0.3.45...component-v0.3.46) (2026-12-24)


### Bug Fixes

* **core:** enforce native error conventions across core modules ([b13811a](https://github.com/kicksideai/kickside/commit/b13811aaaa2aa0b6f2b942647c5a93ea69bf67c0))
* **core:** let retention sleep until something is due ([#1469](https://github.com/kicksideai/kickside/issues/1469)) ([e4c06c9](https://github.com/kicksideai/kickside/commit/e4c06c9f3d91f8286ea3b6c2bee0650e7b060db3))

## [0.3.45](https://github.com/kicksideai/kickside/compare/component-v0.3.44...component-v0.3.45) (2026-12-21)


### Features

* **security:** owning modules publish a consumer group for their runtime policies ([#1363](https://github.com/kicksideai/kickside/issues/1363)) ([a5d1805](https://github.com/kicksideai/kickside/commit/a5d1805e0b561c0d32fc0f84f63845267a6778e7))

## [0.3.44](https://github.com/kicksideai/kickside/compare/component-v0.3.43...component-v0.3.44) (2026-12-21)


### Bug Fixes

* **component:** a component's delete takes the children it owns ([#1341](https://github.com/kicksideai/kickside/issues/1341)) ([87aab8b](https://github.com/kicksideai/kickside/commit/87aab8b74b4d45563b2adac62992d66c28a84175))
* **component:** a runtime read that finds no component names it ([#1357](https://github.com/kicksideai/kickside/issues/1357)) ([2514c70](https://github.com/kicksideai/kickside/commit/2514c7081d7ff80df28e180dede9765b88424af7))
* **component:** an owned child that finishes deleting during the parent's admission does not refuse the parent ([#1358](https://github.com/kicksideai/kickside/issues/1358)) ([b0b6df2](https://github.com/kicksideai/kickside/commit/b0b6df21789f11dcb8b061fcee03ca60017819f1))
* **core:** a delete of a deleted thread answers denied access every time ([#1372](https://github.com/kicksideai/kickside/issues/1372)) ([d7098f7](https://github.com/kicksideai/kickside/commit/d7098f755ef8f2d0fac57f64684c1bfcfd25fac8))

## [0.3.43](https://github.com/kicksideai/kickside/compare/component-v0.3.42...component-v0.3.43) (2026-12-19)


### Bug Fixes

* **component:** store the new execution root for self-authorized creation ([#1226](https://github.com/kicksideai/kickside/issues/1226)) ([20197a2](https://github.com/kicksideai/kickside/commit/20197a2af9437526364d528272686be1068c25f4))

## [0.3.42](https://github.com/kicksideai/kickside/compare/component-v0.3.41...component-v0.3.42) (2026-12-13)


### Bug Fixes

* **sync:** guard source scope edits and remove provider coupling ([#1149](https://github.com/kicksideai/kickside/issues/1149)) ([4ed2146](https://github.com/kicksideai/kickside/commit/4ed21465638dcc95e208002f4f82e033804eede8))

## [0.3.41](https://github.com/kicksideai/kickside/compare/component-v0.3.40...component-v0.3.41) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.3.40](https://github.com/kicksideai/kickside/compare/component-v0.3.39...component-v0.3.40) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.3.39](https://github.com/kicksideai/kickside/compare/component-v0.3.38...component-v0.3.39) (2026-12-08)


### Bug Fixes

* restore green main for the workload identity release ([#1109](https://github.com/kicksideai/kickside/issues/1109)) ([eb3358c](https://github.com/kicksideai/kickside/commit/eb3358ce8675843bc974c10062026d8bbeece787))
* unblock legacy workload migrations and Automation CI ([#1112](https://github.com/kicksideai/kickside/issues/1112)) ([8f8137b](https://github.com/kicksideai/kickside/commit/8f8137bff20a3dd2dacf93cab4e17d4af3971fe4))

## [0.3.38](https://github.com/kicksideai/kickside/compare/component-v0.3.37...component-v0.3.38) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.3.37](https://github.com/kicksideai/kickside/compare/component-v0.3.36...component-v0.3.37) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.3.36](https://github.com/kicksideai/kickside/compare/component-v0.3.35...component-v0.3.36) (2026-12-04)


### Bug Fixes

* **core:** keep lifecycle reports pending during cleanup ([#1048](https://github.com/kicksideai/kickside/issues/1048)) ([c04d3b2](https://github.com/kicksideai/kickside/commit/c04d3b20ab0684f2ebc39bf8ac111e1cb24db266))

## [0.3.35](https://github.com/kicksideai/kickside/compare/component-v0.3.34...component-v0.3.35) (2026-11-23)


### Bug Fixes

* **component:** recognize retained grant keys by their columns ([#951](https://github.com/kicksideai/kickside/issues/951)) ([d53c908](https://github.com/kicksideai/kickside/commit/d53c908f7099000b92188c17a914bf114b77b5f0))

## [0.3.34](https://github.com/kicksideai/kickside/compare/component-v0.3.33...component-v0.3.34) (2026-11-22)


### Bug Fixes

* **component:** fence deferred lifecycle audit by incarnation ([1535dcd](https://github.com/kicksideai/kickside/commit/1535dcde889a0f9b965853226666ccd78d667cc5))

## [0.3.33](https://github.com/kicksideai/kickside/compare/component-v0.3.32...component-v0.3.33) (2026-11-22)


### Performance Improvements

* **component:** skip converged credential migrations ([#902](https://github.com/kicksideai/kickside/issues/902)) ([d584cc3](https://github.com/kicksideai/kickside/commit/d584cc3bba77402757b2e96dda127e580103eab1))

## [0.3.32](https://github.com/kicksideai/kickside/compare/component-v0.3.31...component-v0.3.32) (2026-11-21)


### Bug Fixes

* **component:** recover typed grants from retained access tables ([#879](https://github.com/kicksideai/kickside/issues/879)) ([889f872](https://github.com/kicksideai/kickside/commit/889f8728d4a4f9f99bf6973b3593fa42513d9716))

## [0.3.31](https://github.com/kicksideai/kickside/compare/component-v0.3.30...component-v0.3.31) (2026-11-21)


### Features

* **core:** expose a read-only lifecycle custody inventory ([#848](https://github.com/kicksideai/kickside/issues/848)) ([4a75f8e](https://github.com/kicksideai/kickside/commit/4a75f8ece580a8cff779f2270fac4545a55d4678))

## [0.3.30](https://github.com/kicksideai/kickside/compare/component-v0.3.29...component-v0.3.30) (2026-11-21)


### Features

* **component:** prepare typed custody storage ([#846](https://github.com/kicksideai/kickside/issues/846)) ([563f746](https://github.com/kicksideai/kickside/commit/563f74630b35080fef183a64613c17713af09904))

## [0.3.29](https://github.com/kicksideai/kickside/compare/component-v0.3.28...component-v0.3.29) (2026-11-20)


### Bug Fixes

* **component:** scope metadata matches before aggregating access ([a34f1c6](https://github.com/kicksideai/kickside/commit/a34f1c60446458a4d1fafa3c339ac60221f50ee0))

## [0.3.28](https://github.com/kicksideai/kickside/compare/component-v0.3.27...component-v0.3.28) (2026-11-20)


### Features

* **component:** register declared root plugin attachments under custody ([#746](https://github.com/kicksideai/kickside/issues/746)) ([7b48593](https://github.com/kicksideai/kickside/commit/7b4859308cb2e209a5c154acaae095f64e15ea5c))

## [0.3.27](https://github.com/kicksideai/kickside/compare/component-v0.3.26...component-v0.3.27) (2026-11-20)


### Features

* **component:** register children under declared parent custody ([#742](https://github.com/kicksideai/kickside/issues/742)) ([140f195](https://github.com/kicksideai/kickside/commit/140f195999286d4a282b3c0fb26e98822d9fa4d0))

## [0.3.26](https://github.com/kicksideai/kickside/compare/component-v0.3.25...component-v0.3.26) (2026-11-19)


### Bug Fixes

* **core:** wait for system component provisioning at startup ([ecf12e5](https://github.com/kicksideai/kickside/commit/ecf12e5c61d83e7eb414978faae7a8aa1f6afd27))

## [0.3.25](https://github.com/kicksideai/kickside/compare/component-v0.3.24...component-v0.3.25) (2026-11-19)


### Bug Fixes

* **component:** supply thread read access prerequisites ([#670](https://github.com/kicksideai/kickside/issues/670)) ([35e6725](https://github.com/kicksideai/kickside/commit/35e6725b83e684567bc4e1d7375713dafafab317))

## [0.3.24](https://github.com/kicksideai/kickside/compare/component-v0.3.23...component-v0.3.24) (2026-11-19)


### Bug Fixes

* **models:** probe first-party OpenAI generation through Responses ([#559](https://github.com/kicksideai/kickside/issues/559)) ([2e3eea9](https://github.com/kicksideai/kickside/commit/2e3eea93c4eddae321e27f8b34f87ae9d28e2ca8))

## [0.3.23](https://github.com/kicksideai/kickside/compare/component-v0.3.22...component-v0.3.23) (2026-11-19)


### Bug Fixes

* **component:** encrypt declared credentials and mask external reads ([#469](https://github.com/kicksideai/kickside/issues/469)) ([03389bf](https://github.com/kicksideai/kickside/commit/03389bf0bdb5b5092883a061f40fed55ca78db37))
* **component:** forward include.placement in list_system ([#522](https://github.com/kicksideai/kickside/issues/522)) ([7439f19](https://github.com/kicksideai/kickside/commit/7439f1998037966e7175330e9d061cd86138bc99))
* **component:** resolve an existing id before locking the parent on create ([#533](https://github.com/kicksideai/kickside/issues/533)) ([ebb14ef](https://github.com/kicksideai/kickside/commit/ebb14ef6cb0d39f3b702bcccf9013e72fd1525df))

## [0.3.22](https://github.com/kicksideai/kickside/compare/component-v0.3.21...component-v0.3.22) (2026-11-17)


### Bug Fixes

* **core:** expose projection failures and restore active slot wakes ([#505](https://github.com/kicksideai/kickside/issues/505)) ([e44a75f](https://github.com/kicksideai/kickside/commit/e44a75f6edcbde07a5f4e9ed21aa1bc56b77baba))
* **workflows:** refuse deletion while runs are active ([#512](https://github.com/kicksideai/kickside/issues/512)) ([b7a3e69](https://github.com/kicksideai/kickside/commit/b7a3e694fcb01cb0cad38d098189fc501ccc4b25))

## [0.3.21](https://github.com/kicksideai/kickside/compare/component-v0.3.20...component-v0.3.21) (2026-11-16)


### Bug Fixes

* resume automation deletion after rollback upgrades ([#465](https://github.com/kicksideai/kickside/issues/465)) ([9f3fb38](https://github.com/kicksideai/kickside/commit/9f3fb3896bfd78408a0838c382694d33376152a8))

## [0.3.20](https://github.com/kicksideai/kickside/compare/component-v0.3.19...component-v0.3.20) (2026-11-14)


### Features

* owner job listing and atomic automation reconfiguration ([#486](https://github.com/kicksideai/kickside/issues/486)) ([351f914](https://github.com/kicksideai/kickside/commit/351f914b54886ea28cbf24a1de7d6473e5385d2d))


### Bug Fixes

* **component:** separate kind mutation admission from placement ([#487](https://github.com/kicksideai/kickside/issues/487)) ([67f6d7c](https://github.com/kicksideai/kickside/commit/67f6d7cc041510677129434e5a81a73878c4271d))

## [0.3.19](https://github.com/kicksideai/kickside/compare/component-v0.3.18...component-v0.3.19) (2026-11-14)


### Bug Fixes

* **component:** preserve undeclared kinds and deduplicate tree admission ([#463](https://github.com/kicksideai/kickside/issues/463)) ([d3b83b8](https://github.com/kicksideai/kickside/commit/d3b83b82445464c5da3777522ea5a340622367a5))

## [0.3.18](https://github.com/kicksideai/kickside/compare/component-v0.3.17...component-v0.3.18) (2026-11-13)


### Bug Fixes

* **component:** read kind declarations under component authority ([#467](https://github.com/kicksideai/kickside/issues/467)) ([33afe0b](https://github.com/kicksideai/kickside/commit/33afe0baeb4be79b7a7956f7130ac75b262c8b79))

## [0.3.17](https://github.com/kicksideai/kickside/compare/component-v0.3.16...component-v0.3.17) (2026-11-13)


### Bug Fixes

* **component:** enforce kind-scoped mutation admission ([#458](https://github.com/kicksideai/kickside/issues/458)) ([601bda5](https://github.com/kicksideai/kickside/commit/601bda5224dbc9f1553fbfe07cca05b80ccb7995))
* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.3.16](https://github.com/kicksideai/kickside/compare/component-v0.3.15...component-v0.3.16) (2026-11-12)


### Bug Fixes

* resolve assignment defaults and imported dependency APIs ([#437](https://github.com/kicksideai/kickside/issues/437)) ([89d16c3](https://github.com/kicksideai/kickside/commit/89d16c3b391318d79e5e194fc4b1062d0149a60c))

## [0.3.15](https://github.com/kicksideai/kickside/compare/component-v0.3.14...component-v0.3.15) (2026-11-11)


### Bug Fixes

* **component:** separate principal authority from caller visibility ([#432](https://github.com/kicksideai/kickside/issues/432)) ([3eaf008](https://github.com/kicksideai/kickside/commit/3eaf00814af66fd56114f1d495ba5af60b9a9c81))

## [0.3.14](https://github.com/kicksideai/kickside/compare/component-v0.3.13...component-v0.3.14) (2026-11-11)


### Bug Fixes

* tear down knowledge base dependents before deletion ([#425](https://github.com/kicksideai/kickside/issues/425)) ([4e260f0](https://github.com/kicksideai/kickside/commit/4e260f0ce160f34ef099a79f511a4d025fd73c00))

## [0.3.13](https://github.com/kicksideai/kickside/compare/component-v0.3.12...component-v0.3.13) (2026-11-10)


### Bug Fixes

* **uploads:** authorize component reference assignments ([#418](https://github.com/kicksideai/kickside/issues/418)) ([08e59ef](https://github.com/kicksideai/kickside/commit/08e59ef254be2cbf91114dba3d2072ac1920aeea))

## [0.3.12](https://github.com/kicksideai/kickside/compare/component-v0.3.11...component-v0.3.12) (2026-11-09)


### Bug Fixes

* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))
* **retention:** preserve owner cleanup progress and committed writes ([#389](https://github.com/kicksideai/kickside/issues/389)) ([63f0e85](https://github.com/kicksideai/kickside/commit/63f0e859a1fef74704365e4a8f511f8b159198d4))

## [0.3.11](https://github.com/kicksideai/kickside/compare/component-v0.3.10...component-v0.3.11) (2026-11-08)


### Bug Fixes

* **automation:** upgrade stored rollback steps of the retired trigger runtime on module update ([#367](https://github.com/kicksideai/kickside/issues/367)) ([26b9e6b](https://github.com/kicksideai/kickside/commit/26b9e6b3aefc32459cab739d74a44f881e03113f))

## [0.3.10](https://github.com/kicksideai/kickside/compare/component-v0.3.9...component-v0.3.10) (2026-11-07)


### Bug Fixes

* keep the typed access refusal of an event round's source pull ([#347](https://github.com/kicksideai/kickside/issues/347)) ([4b7a264](https://github.com/kicksideai/kickside/commit/4b7a2640d6593e7384764785e97aa4d6bdc3e4d7))

## [0.3.9](https://github.com/kicksideai/kickside/compare/component-v0.3.8...component-v0.3.9) (2026-11-07)


### Performance Improvements

* **component:** read only the execution identity key for the identity receipt ([#334](https://github.com/kicksideai/kickside/issues/334)) ([d3e7670](https://github.com/kicksideai/kickside/commit/d3e767080d239d902359cf88440f9ed7628fae0d))

## [0.3.8](https://github.com/kicksideai/kickside/compare/component-v0.3.7...component-v0.3.8) (2026-11-07)


### Bug Fixes

* **component:** export deeply nested contexts without overflowing the call stack ([#326](https://github.com/kicksideai/kickside/issues/326)) ([56f765d](https://github.com/kicksideai/kickside/commit/56f765ddc8079d50544de76e426522087478d108))

## [0.3.7](https://github.com/kicksideai/kickside/compare/component-v0.3.6...component-v0.3.7) (2026-11-06)


### Bug Fixes

* **component:** authorize deletion dependencies and continue cleanup across error kinds ([f48c782](https://github.com/kicksideai/kickside/commit/f48c78267a60800793a40c46f8416c6ae8bb27f5))
* **component:** authorize deletion-owned job dependencies ([416f3ab](https://github.com/kicksideai/kickside/commit/416f3abd48e5a140885ccd3d042ee1dd4a2f8c1d))
* **component:** continue structured cleanup across error kinds ([784f8c4](https://github.com/kicksideai/kickside/commit/784f8c4502656381f588b6d040717d5935e31bc2))

## [0.3.6](https://github.com/kicksideai/kickside/compare/component-v0.3.5...component-v0.3.6) (2026-11-05)


### Bug Fixes

* **component:** execute deletion cleanup through Jobs ([c034b5c](https://github.com/kicksideai/kickside/commit/c034b5c8e5cc2c92a5ced4d8ae70107361f2e9d3))
* **component:** expose asynchronous deletion progress ([e4ca4b7](https://github.com/kicksideai/kickside/commit/e4ca4b7ab5185ecc6ecf83b336ca3e6edf5aca6e))
* **component:** preserve published notification access ([efcbc6e](https://github.com/kicksideai/kickside/commit/efcbc6e2e8a161a96e58958662c5816ba808e429))
* **component:** restore bounded final deletion pages ([cc5c7a5](https://github.com/kicksideai/kickside/commit/cc5c7a5ea54818c1d0a538842d1c2881a988b5b4))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))
* **component:** simplify deletion waiting and committed delivery ([584eae6](https://github.com/kicksideai/kickside/commit/584eae6145e5e9b4ea36bdbd6527ffe376e9f7fe))
* **component:** wait for authorized child deletion before teardown ([94ba45d](https://github.com/kicksideai/kickside/commit/94ba45df29f52d5f7b4766dd04bd335f92771752))
* preserve deletion view state and bind notification authority ([2ea5cf1](https://github.com/kicksideai/kickside/commit/2ea5cf1a31352ba4ba1915daeca384d06d2e7b70))

## [0.3.5](https://github.com/kicksideai/kickside/compare/component-v0.3.4...component-v0.3.5) (2026-10-30)


### Bug Fixes

* make direct grants atomic and select installed task providers ([#256](https://github.com/kicksideai/kickside/issues/256)) ([2e51908](https://github.com/kicksideai/kickside/commit/2e519081e032aabb2137ede2e5f3903e55012566))

## [0.3.4](https://github.com/kicksideai/kickside/compare/component-v0.3.3...component-v0.3.4) (2026-10-29)


### Bug Fixes

* **component:** keep trusted existence reads under owner authority ([#240](https://github.com/kicksideai/kickside/issues/240)) ([c998e6c](https://github.com/kicksideai/kickside/commit/c998e6c8da40b5ceacd71bfc9a9d415225977053))

## [0.3.3](https://github.com/kicksideai/kickside/compare/component-v0.3.2...component-v0.3.3) (2026-10-28)


### Bug Fixes

* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))

## [0.3.2](https://github.com/kicksideai/kickside/compare/component-v0.3.1...component-v0.3.2) (2026-10-22)


### Bug Fixes

* **component:** return recorded identity replay generation ([#74](https://github.com/kicksideai/kickside/issues/74)) ([9b21079](https://github.com/kicksideai/kickside/commit/9b210798934249f7eae25bb53e832dd95db13a57))
* **component:** start new components with the creator's captured identity ([1a9b12e](https://github.com/kicksideai/kickside/commit/1a9b12ea4204a37235a5101fe25f25129eb2cfd1))
* **component:** take the declaration fence before access rows ([71646b2](https://github.com/kicksideai/kickside/commit/71646b22d4331de71ac4ef62e8166939b70c9f7f))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## 0.3.1 (2026-10-17)

- Remove retired retention metadata from component autoinitialization.

## 0.2.5 (2026-10-13)

- Authorize only implementations selected by the caller’s SQL grant and query filters before pagination.

## 0.2.1 (2026-10-09)

- Retain declaration state and validate persisted execution identities.
- Retain canonical placement registration behavior and native failure metadata.
- Preserve native Component validation failures and service error metadata (cb9e09252)
- feat(component): protect owner metadata and persist monotonic floors (ba184200f)
- fix(component): restore optional notification ownership and fresh harness closure (ea360e716)
- fix(component): dispatch bounded notifications and preserve owner failures (7bc3d6e27)

## 0.2.0 (2026-10-08)

- fix(component): enforce portable stream integrity and guard ownership boundaries (3862b6c7f)
- fix: retain admitted execution identity restrictions (fe4935016)
- feat(component): audited operator adoption of unowned components (94f96e07b)
- fix(jobs,component): refuse components created by unattributed job targets (138993a82)
- fix: resolve declared principal groups through Users authority (4b9fceb7d)
- Reach realtime audiences without caller process or realtime authority (dd5a4cc5b)
- Default module member requirements to platform Members (a05332552)
- Commit a thread component and its thread row in one transaction (ee4b9bbdc)
- Notify the job worker pool after committed component lifecycle work (52a62010c)
- Enforce component module authority and preserve unchanged unrestricted sessions (072f7e01a)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(component): add metadata uniqueness through the database (3bde749f1)
- fix(component): retain unique metadata with explicit duplicate refusal (d147ca784)
- fix(http): retain published error library identities (ae7ddc9be)
- fix(component): preserve metadata rows through normal upgrades (b90a1438d)
- Preserve bounded cleanup outcomes and durable continuation through deletion (78a2aff1f)
- Enforce unique Component public metadata with bounded upserts (1b8048d7a)
- fix(component): batch public metadata field writes (5da976e59)
- Align component reader typing and trusted-call inventory with current owners (038f9b129)
- Retain unavailable automations across module removal and cover lifecycle gaps (4312ed163)
- Read context revisions independently and preserve unstructured failure envelopes (610168c7b)
- Authorize runtime metadata writes from declared component identity (5701efa1d)
- Scope runtime metadata grants to stored component implementations (05ba21847)
- fix(component): authorize runtime metadata against stored target attributes (8a869a69f)
- fix(core): observe committed component lifecycle through declared projections (269e77f15)
- Serialize component deletion with structural writers (1967690d7)
- fix(component): authorize trusted runtime meta writes against the target's public meta (b8b0b35c4)
- Name allowed parents in the placement message instead of an error-details array (c043da717)
- feat(component): enforce declarative placement rules (8b6f8e9d4)
- release: kickside/core 0.1.126 and kickside/component 0.1.66 (thread subject versions, context expectations) (efbbdc2e2)
- Check component context subject expectations under the row lock (1ea34411c)
- Reject undeclared component update request fields (c8a9c79ee)
- Store skill bundle bytes in the injected filesystem (07b3715dc)

## 0.1.63

Current published Hub version.
