# Changelog

## [0.2.35](https://github.com/kicksideai/kickside/compare/mcp-v0.2.34...mcp-v0.2.35) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.34](https://github.com/kicksideai/kickside/compare/mcp-v0.2.33...mcp-v0.2.34) (2026-12-31)


### Bug Fixes

* **security:** apply permission changes live without ending sign-ins ([#1683](https://github.com/kicksideai/kickside/issues/1683)) ([dfc5afd](https://github.com/kicksideai/kickside/commit/dfc5afd84c30dbfb806c3c3f1b3f39cc34547454))

## [0.2.33](https://github.com/kicksideai/kickside/compare/mcp-v0.2.32...mcp-v0.2.33) (2026-12-30)


### Features

* **mcp:** close tool-trait discovery gap, deliver trait prompts, and cut hot-path catalog work ([#1560](https://github.com/kicksideai/kickside/issues/1560)) ([ba876b4](https://github.com/kicksideai/kickside/commit/ba876b439b5046543c9ccac80eafd0a3f41e0e20))


### Bug Fixes

* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))
* **ui:** rebuild interface bundles with the current shared styles ([#1648](https://github.com/kicksideai/kickside/issues/1648)) ([33b4594](https://github.com/kicksideai/kickside/commit/33b4594d991c1847f378b3c37d2a338845685c5e))

## [0.2.32](https://github.com/kicksideai/kickside/compare/mcp-v0.2.31...mcp-v0.2.32) (2026-12-28)


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.31](https://github.com/kicksideai/kickside/compare/mcp-v0.2.30...mcp-v0.2.31) (2026-12-27)


### Features

* **mcp,first-run,docs:** VS Code MCP setup, public documentation trait, initialize instructions, and call_tool ID/alias parity ([#1620](https://github.com/kicksideai/kickside/issues/1620)) ([2a1e7b0](https://github.com/kicksideai/kickside/commit/2a1e7b0e6a1ff8372b24a37fb574e42562bf5fe1))


### Bug Fixes

* **retention:** SQLite WAL checkpoint, Users retention owner, and policy-driven MCP retention ([#1619](https://github.com/kicksideai/kickside/issues/1619)) ([d7ccb5e](https://github.com/kicksideai/kickside/commit/d7ccb5edb720037b60fb9938f0dc0e6ec6d674c9))

## [0.2.30](https://github.com/kicksideai/kickside/compare/mcp-v0.2.29...mcp-v0.2.30) (2026-12-26)


### Bug Fixes

* **mcp:** retry serializable admission on PostgreSQL 40001 conflicts ([#1596](https://github.com/kicksideai/kickside/issues/1596)) ([f74662a](https://github.com/kicksideai/kickside/commit/f74662a11cea311c8a727f6c2168bfd2eef8bcfe))

## [0.2.29](https://github.com/kicksideai/kickside/compare/mcp-v0.2.28...mcp-v0.2.29) (2026-12-26)


### Bug Fixes

* **security:** mark encryption_key env entries private and redact remaining platform HTTP 5xx errors ([#1595](https://github.com/kicksideai/kickside/issues/1595)) ([0178323](https://github.com/kicksideai/kickside/commit/01783233518539675248febbfd9a8d75cb60b802))

## [0.2.28](https://github.com/kicksideai/kickside/compare/mcp-v0.2.27...mcp-v0.2.28) (2026-12-24)


### Bug Fixes

* **core:** let retention sleep until something is due ([#1469](https://github.com/kicksideai/kickside/issues/1469)) ([e4c06c9](https://github.com/kicksideai/kickside/commit/e4c06c9f3d91f8286ea3b6c2bee0650e7b060db3))
* **mcp:** send a failed tool's own MCP text and drop its marker fields ([#1504](https://github.com/kicksideai/kickside/issues/1504)) ([29e97bf](https://github.com/kicksideai/kickside/commit/29e97bfadd58e1c5214d8975353bc5b98438714e))
* **modules:** ship user-facing Hub READMEs and add contract guard ([#1522](https://github.com/kicksideai/kickside/issues/1522)) ([787696f](https://github.com/kicksideai/kickside/commit/787696f0be06ee0a2e5212ddaa94c4346493b133))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.2.27](https://github.com/kicksideai/kickside/compare/mcp-v0.2.26...mcp-v0.2.27) (2026-12-22)


### Bug Fixes

* **mcp,first-run:** say which AI tools reach KickSide on this computer ([#1437](https://github.com/kicksideai/kickside/issues/1437)) ([00f050f](https://github.com/kicksideai/kickside/commit/00f050f7f0a837abb94bc39bc07dcfe6cf1f4b1a))

## [0.2.26](https://github.com/kicksideai/kickside/compare/mcp-v0.2.25...mcp-v0.2.26) (2026-12-21)


### Bug Fixes

* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))

## [0.2.25](https://github.com/kicksideai/kickside/compare/mcp-v0.2.24...mcp-v0.2.25) (2026-12-21)


### Bug Fixes

* **automation,mcp,skills,webhooks:** lists and card grids use the full page width ([#1326](https://github.com/kicksideai/kickside/issues/1326)) ([bc7dbfe](https://github.com/kicksideai/kickside/commit/bc7dbfebb70c31910250bc6902fef21b889064ee))

## [0.2.24](https://github.com/kicksideai/kickside/compare/mcp-v0.2.23...mcp-v0.2.24) (2026-12-19)


### Bug Fixes

* **ui:** success ink on a success tint reaches 4.5:1 ([#1316](https://github.com/kicksideai/kickside/issues/1316)) ([47c9aac](https://github.com/kicksideai/kickside/commit/47c9aac511a094939c4b346dc6a0b8ff0b5820b5))

## [0.2.23](https://github.com/kicksideai/kickside/compare/mcp-v0.2.22...mcp-v0.2.23) (2026-12-19)


### Bug Fixes

* **mcp:** the credential list response is not cacheable ([#1271](https://github.com/kicksideai/kickside/issues/1271)) ([919f902](https://github.com/kicksideai/kickside/commit/919f902fc558a4747dab0498d199fbecfbc68266))

## [0.2.22](https://github.com/kicksideai/kickside/compare/mcp-v0.2.21...mcp-v0.2.22) (2026-12-17)


### Bug Fixes

* **mcp:** send visitors without a valid session to sign-in and back to the approval page ([#1234](https://github.com/kicksideai/kickside/issues/1234)) ([7e858fe](https://github.com/kicksideai/kickside/commit/7e858fee344eae508e961cedc5401da216902d27))

## [0.2.21](https://github.com/kicksideai/kickside/compare/mcp-v0.2.20...mcp-v0.2.21) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.20](https://github.com/kicksideai/kickside/compare/mcp-v0.2.19...mcp-v0.2.20) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.19](https://github.com/kicksideai/kickside/compare/mcp-v0.2.18...mcp-v0.2.19) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.2.18](https://github.com/kicksideai/kickside/compare/mcp-v0.2.17...mcp-v0.2.18) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.2.17](https://github.com/kicksideai/kickside/compare/mcp-v0.2.16...mcp-v0.2.17) (2026-12-04)


### Bug Fixes

* **core:** keep lifecycle reports pending during cleanup ([#1048](https://github.com/kicksideai/kickside/issues/1048)) ([c04d3b2](https://github.com/kicksideai/kickside/commit/c04d3b20ab0684f2ebc39bf8ac111e1cb24db266))

## [0.2.16](https://github.com/kicksideai/kickside/compare/mcp-v0.2.15...mcp-v0.2.16) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.15](https://github.com/kicksideai/kickside/compare/mcp-v0.2.14...mcp-v0.2.15) (2026-11-21)


### Bug Fixes

* **mcp:** return inline images as content blocks ([#806](https://github.com/kicksideai/kickside/issues/806)) ([3e7ad0b](https://github.com/kicksideai/kickside/commit/3e7ad0b6fe282975c578dd495a282beef9071368))

## [0.2.14](https://github.com/kicksideai/kickside/compare/mcp-v0.2.13...mcp-v0.2.14) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.13](https://github.com/kicksideai/kickside/compare/mcp-v0.2.12...mcp-v0.2.13) (2026-11-19)


### Bug Fixes

* keep secret operations in owning module frames ([#483](https://github.com/kicksideai/kickside/issues/483)) ([47f4f8a](https://github.com/kicksideai/kickside/commit/47f4f8af2dba69d4b8e818ab78530ec6fad12be9))
* **mcp:** return structured content for declared outputs ([#542](https://github.com/kicksideai/kickside/issues/542)) ([3d7c4df](https://github.com/kicksideai/kickside/commit/3d7c4df8399d20387a018f5d4960d4ba6a4bfbdb))

## [0.2.12](https://github.com/kicksideai/kickside/compare/mcp-v0.2.11...mcp-v0.2.12) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.2.11](https://github.com/kicksideai/kickside/compare/mcp-v0.2.10...mcp-v0.2.11) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.2.10](https://github.com/kicksideai/kickside/compare/mcp-v0.2.9...mcp-v0.2.10) (2026-11-09)


### Bug Fixes

* **retention:** preserve owner cleanup progress and committed writes ([#389](https://github.com/kicksideai/kickside/issues/389)) ([63f0e85](https://github.com/kicksideai/kickside/commit/63f0e859a1fef74704365e4a8f511f8b159198d4))

## [0.2.9](https://github.com/kicksideai/kickside/compare/mcp-v0.2.8...mcp-v0.2.9) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.8](https://github.com/kicksideai/kickside/compare/mcp-v0.2.7...mcp-v0.2.8) (2026-10-29)


### Bug Fixes

* **mcp:** retain credential tool context ([#211](https://github.com/kicksideai/kickside/issues/211)) ([22dc01b](https://github.com/kicksideai/kickside/commit/22dc01b15ef8cba8329c7973a0df6b0e8a039786))

## [0.2.7](https://github.com/kicksideai/kickside/compare/mcp-v0.2.6...mcp-v0.2.7) (2026-10-28)


### Bug Fixes

* **mcp:** keep credential badges inside cards ([#194](https://github.com/kicksideai/kickside/issues/194)) ([1cc3071](https://github.com/kicksideai/kickside/commit/1cc307141f19e97cb8bba98a75a7169038a43574))

## 0.2.6 (2026-10-17)

- Refresh packaged frontend assets and documentation.

## 0.2.5 (2026-10-16)

- Revoke active credentials that capture retired policy restrictions while preserving their authority and audit data.

## 0.2.1 (2026-10-09)

- fix(mcp): retain issuing authority and revoke reduced delegations (fd9953e90)
- fix(mcp): recheck native authority for result continuations (f27172da4)
- Bound anonymous OAuth registrations through serializable admission (1d2dfefbf)
- Validate MCP tool arguments against complete native schemas (902a7e7e4)
- Constrain new credential presets through shared grant expansion (67438ccd7)
- Propagate MCP preset discovery failures (e8135f238)
- Validate original MCP JSON before restriction decoding (3b742ac35)
- Validate MCP credential restrictions before mint and policy mutation (dc81929f3)
- Refuse corrupt credential restrictions at their shared trust boundary (19c7ced37)
- Reject unsupported stateless MCP transport methods (59c19908c)
- Preserve native MCP discovery and continuation failures (d24cf6803)
- Preserve native errors in MCP tool results (a8842f0b3)
- Validate stored OAuth callbacks at authorization (bceb15da9)
- Validate PKCE proof syntax and compare S256 in constant time (79fa6964d)
- Display the registered callback hostname during OAuth consent (178b5220a)
- Prevent caching of MCP credentials and OAuth responses (84a7d5931)
- Prevent framing of OAuth consent responses (d475b7d00)
- Validate OAuth requests before consent controls render (9b83bf82d)
- Keep MCP execution policies private in group composition (f702c344b)
- Seal OAuth grants without a deployment encryption key (1458ccf3f)
- Honor configured public MCP authority under endpoint security (a3b0de5ce)
- Add root OAuth discovery routes (0cf1ee20d)
- fix(mcp): bind OAuth credentials to their resource audience (ffb743328)
- fix(mcp): validate OAuth callback schemes and authorities (f8a088d97)
- fix(mcp): validate browser origins before transport dispatch (d63ac78b5)
- Build frontend assets with the current published UI Kit stylesheet.

## 0.2.0 (2026-10-08)

- fix(mcp): persist scoped results without ingestion and grant continuation explicitly (R4-I8) (fe4b91807)
- fix(mcp): scope result continuations to tool grants and sessions (R4-I10) (38b1e822e)
- test(smoke): recover complete paginated tool history and document continuation offsets (d8de5deee)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- feat(component): audited operator adoption of unowned components (94f96e07b)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Enforce MCP tool and discovery access through the credential owner scope (17cba77f9)
- Keep MCP transport session metadata separate from domain connection context (8000dd9cd)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)
- fix(mcp): point unavailable tool calls at session_info and find_traits (e8ff3a981)
- fix(mcp): declare scoped automation capabilities and prove credential lifecycles (398dc7b32)
- Restore retained trigger consolidation behavior through current modules (03eb36263)
- fix(frontend): consolidate retained rollout styles and sticky layer (884ee6454)

## 0.1.55

Current published Hub version.
