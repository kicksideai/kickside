# Changelog

## [0.2.56](https://github.com/kicksideai/kickside/compare/workflows-v0.2.55...workflows-v0.2.56) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.55](https://github.com/kicksideai/kickside/compare/workflows-v0.2.54...workflows-v0.2.55) (2027-01-02)


### Performance Improvements

* read the same data once ([#1714](https://github.com/kicksideai/kickside/issues/1714)) ([d6867e7](https://github.com/kicksideai/kickside/commit/d6867e7313a138b98c903d3c77541e7574e5a0a2))

## [0.2.54](https://github.com/kicksideai/kickside/compare/workflows-v0.2.53...workflows-v0.2.54) (2027-01-01)


### Bug Fixes

* **workflows:** a restored draft carries the name of its workflow ([#1700](https://github.com/kicksideai/kickside/issues/1700)) ([fa91d1c](https://github.com/kicksideai/kickside/commit/fa91d1c6521eadc5466d8b73b42078d897e1887f))
* **workflows:** a restored version runs and publishes as its own draft ([#1699](https://github.com/kicksideai/kickside/issues/1699)) ([f7e27f7](https://github.com/kicksideai/kickside/commit/f7e27f7159f6e9c53cd63836ec77f19d6c001df8))
* **workflows:** Publish waits for the edits made before it ([#1701](https://github.com/kicksideai/kickside/issues/1701)) ([694fd79](https://github.com/kicksideai/kickside/commit/694fd79135ab054a345f855fbc54df16adb3129f))

## [0.2.53](https://github.com/kicksideai/kickside/compare/workflows-v0.2.52...workflows-v0.2.53) (2027-01-01)


### Bug Fixes

* **workflows:** say quietly that information about a run was not found ([#1698](https://github.com/kicksideai/kickside/issues/1698)) ([219e418](https://github.com/kicksideai/kickside/commit/219e41834ac26d11cb67b31ed14e61a75df113ce))

## [0.2.52](https://github.com/kicksideai/kickside/compare/workflows-v0.2.51...workflows-v0.2.52) (2026-12-31)


### Bug Fixes

* **workflows:** answer a cancelled run as cancelled ([#1674](https://github.com/kicksideai/kickside/issues/1674)) ([14ab5ea](https://github.com/kicksideai/kickside/commit/14ab5ea0125ec5a3f16c97f25221d58f48bd4f55))
* **workflows:** keep the selected run and offer the answer link only while a step waits ([#1689](https://github.com/kicksideai/kickside/issues/1689)) ([b9239a7](https://github.com/kicksideai/kickside/commit/b9239a717628d71e7d2156515876f6e1a5748b22))

## [0.2.51](https://github.com/kicksideai/kickside/compare/workflows-v0.2.50...workflows-v0.2.51) (2026-12-30)


### Features

* **workflows:** add read-only draft validate and filtered catalog discovery to WorkflowsRead ([#1561](https://github.com/kicksideai/kickside/issues/1561)) ([2e3c884](https://github.com/kicksideai/kickside/commit/2e3c884580e7125e658a6aa975bde49d31e1398d))


### Bug Fixes

* **threads,workflows:** consistent related-thread listings and reported store errors ([#1652](https://github.com/kicksideai/kickside/issues/1652)) ([5043ad0](https://github.com/kicksideai/kickside/commit/5043ad061774e631fdf805f04918a3f438742f77))
* **transfer,models,workflows:** service_only scratch boundary, ProviderRow tooltips, and Draft run origin ([#1639](https://github.com/kicksideai/kickside/issues/1639)) ([c0e90f1](https://github.com/kicksideai/kickside/commit/c0e90f145228bac80d5b76d5f5931f686fc15d19))
* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))

## [0.2.50](https://github.com/kicksideai/kickside/compare/workflows-v0.2.49...workflows-v0.2.50) (2026-12-29)


### Bug Fixes

* **retention,workflows:** harden policy fail-closed, count-cap pagination, settings sync, and UI ergonomics ([#1634](https://github.com/kicksideai/kickside/issues/1634)) ([9f92533](https://github.com/kicksideai/kickside/commit/9f9253306d0dbc44e2cf1849a19115bbbfb41fd6))

## [0.2.49](https://github.com/kicksideai/kickside/compare/workflows-v0.2.48...workflows-v0.2.49) (2026-12-28)


### Features

* **retention:** harden defaults, add per-workflow run cap, admin Settings UI, SQLite reclaim, and docs ([#1632](https://github.com/kicksideai/kickside/issues/1632)) ([91736c0](https://github.com/kicksideai/kickside/commit/91736c00e73b4867ac07b27293b74094a21e4dde))
* **workflows:** SOTA canvas ergonomics, truthful debugging, and geometry consistency ([#1630](https://github.com/kicksideai/kickside/issues/1630)) ([224686d](https://github.com/kicksideai/kickside/commit/224686dd21f04e2473f10bd736124cdd61c91eac))


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.48](https://github.com/kicksideai/kickside/compare/workflows-v0.2.47...workflows-v0.2.48) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))

## [0.2.47](https://github.com/kicksideai/kickside/compare/workflows-v0.2.46...workflows-v0.2.47) (2026-12-25)


### Bug Fixes

* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.2.46](https://github.com/kicksideai/kickside/compare/workflows-v0.2.45...workflows-v0.2.46) (2026-12-25)


### Bug Fixes

* **workflows,agents:** render kickside-run-state in tool-approval chats ([#1568](https://github.com/kicksideai/kickside/issues/1568)) ([e9ba33b](https://github.com/kicksideai/kickside/commit/e9ba33b30cb9b21e48a746351154e8196a248e89))
* **workflows:** defer post-commit maintenance wake during owner failover ([#1570](https://github.com/kicksideai/kickside/issues/1570)) ([bdd81b4](https://github.com/kicksideai/kickside/commit/bdd81b4d4920e7a52f29f7eff9c3c70e3e9893e9))

## [0.2.45](https://github.com/kicksideai/kickside/compare/workflows-v0.2.44...workflows-v0.2.45) (2026-12-25)


### Features

* **retention:** bound loop job runs, active receipts, abandoned uploads, undo history, and SQLite freelist ([#1549](https://github.com/kicksideai/kickside/issues/1549)) ([28372d2](https://github.com/kicksideai/kickside/commit/28372d260d57097df36f779fdf90fa2c003b41b2))


### Bug Fixes

* **ui:** agent editor, past runs, workflow errors and small icon buttons ([#1546](https://github.com/kicksideai/kickside/issues/1546)) ([fb72f43](https://github.com/kicksideai/kickside/commit/fb72f43d4b64b51af9fa41ba15a7b077c2306788))
* **workflows,automation:** align header heights, raise Draft/Run contrast, fix 1024px clipping and togglebutton aria-labels ([#1540](https://github.com/kicksideai/kickside/issues/1540)) ([cd0c204](https://github.com/kicksideai/kickside/commit/cd0c2040d7ed66ab0b481f9a733d0c2869764e6c))
* **workflows:** declutter Past runs dialog and keep normal edges on smooth curves ([#1548](https://github.com/kicksideai/kickside/issues/1548)) ([a4f2779](https://github.com/kicksideai/kickside/commit/a4f277931733e82abe2abcd24a70b5dcac149860))
* **workflows:** name the New Workflow button on phones and fit the search box ([#1558](https://github.com/kicksideai/kickside/issues/1558)) ([26518ee](https://github.com/kicksideai/kickside/commit/26518ee673f31be8ea030be0eb153446ecb5223f))

## [0.2.44](https://github.com/kicksideai/kickside/compare/workflows-v0.2.43...workflows-v0.2.44) (2026-12-24)


### Features

* **workflows:** a run started from chat shows its state inline as a component ([#1367](https://github.com/kicksideai/kickside/issues/1367)) ([0d98ccf](https://github.com/kicksideai/kickside/commit/0d98ccf8eee6c0388c1adcce77807bb5470a83f8))
* **workflows:** delegated and flow builder runs from a chat show the run state component ([#1382](https://github.com/kicksideai/kickside/issues/1382)) ([b7280f3](https://github.com/kicksideai/kickside/commit/b7280f3e4005d683bcca4dd872ee39172e8ab804))
* **workflows:** implement kickside.data:readable over published workflow outputs ([#1523](https://github.com/kicksideai/kickside/issues/1523)) ([2092f57](https://github.com/kicksideai/kickside/commit/2092f570de613ade853313e072abbd2c0a9b6ee3))
* **workflows:** overhaul list page with folders, labels popover, and Mini-DAG previews ([#1512](https://github.com/kicksideai/kickside/issues/1512)) ([d9a6feb](https://github.com/kicksideai/kickside/commit/d9a6feb47749af72a1c7a843cc3be23f89ee836d))
* **workflows:** overhaul workflow builder canvas cards, port tray, bus routing, and 4-tab inspector ([#1516](https://github.com/kicksideai/kickside/issues/1516)) ([97f2258](https://github.com/kicksideai/kickside/commit/97f2258609f09c570d2653edee29a63f9024dad9))


### Bug Fixes

* **blocks,workflows:** align agent retry_policy with wippy/dataflow 0.7.50 ([#1479](https://github.com/kicksideai/kickside/issues/1479)) ([5e02252](https://github.com/kicksideai/kickside/commit/5e022521b2c5827c0daa26b99c4c876e2d406c52))
* **blocks,workflows:** preserve array allocation for empty Flow artifact arrays ([a786be5](https://github.com/kicksideai/kickside/commit/a786be512795e083ddd06fd1ac840a3631f9cf4c))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))
* **workflows:** a run that waits for a person holds no run slot and closes its reviews when it ends ([#1473](https://github.com/kicksideai/kickside/issues/1473)) ([966eadc](https://github.com/kicksideai/kickside/commit/966eadc5ee273c506cbe93c5aa680f9e73a1db7f))
* **workflows:** keep headers, toolbar controls, labels and notices single-line ([#1509](https://github.com/kicksideai/kickside/issues/1509)) ([a003982](https://github.com/kicksideai/kickside/commit/a00398217b8b0ce38460e964057819b37211bbb3))

## [0.2.43](https://github.com/kicksideai/kickside/compare/workflows-v0.2.42...workflows-v0.2.43) (2026-12-22)


### Bug Fixes

* **workflows:** a synchronous run shows as running while its caller waits ([#1464](https://github.com/kicksideai/kickside/issues/1464)) ([6c59624](https://github.com/kicksideai/kickside/commit/6c596240aad8f1a402d9f51076b89d793e4651fd))
* **workflows:** edits made while a workflow is loading are kept ([#1460](https://github.com/kicksideai/kickside/issues/1460)) ([4a3dc07](https://github.com/kicksideai/kickside/commit/4a3dc07f66d1a6ba396e8c76e042f194e94114d1))

## [0.2.42](https://github.com/kicksideai/kickside/compare/workflows-v0.2.41...workflows-v0.2.42) (2026-12-21)


### Features

* **workflows:** a wait says whether a person ends it, and where ([#1422](https://github.com/kicksideai/kickside/issues/1422)) ([bebeb55](https://github.com/kicksideai/kickside/commit/bebeb55c0a731f362727cba8c512202523a47a71))


### Bug Fixes

* **blocks:** one invalid block declaration no longer empties the catalog ([#1406](https://github.com/kicksideai/kickside/issues/1406)) ([a695cfc](https://github.com/kicksideai/kickside/commit/a695cfc0f022f7e244ac3d161ceabc8395496c4e))
* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))
* **workflows:** a run ends as failed when an unconnected error exit was taken ([#1405](https://github.com/kicksideai/kickside/issues/1405)) ([e3323a2](https://github.com/kicksideai/kickside/commit/e3323a28224e922dfeddcec6b17a8ca36d500aea))
* **workflows:** report the true engine status from the Run Workflow tool ([#1417](https://github.com/kicksideai/kickside/issues/1417)) ([e6f31ca](https://github.com/kicksideai/kickside/commit/e6f31ca73657ffd2307521fe1c5fccf842495935))
* **workflows:** Run Workflow asks in a chat that asks before every tool ([#1404](https://github.com/kicksideai/kickside/issues/1404)) ([a9f5763](https://github.com/kicksideai/kickside/commit/a9f576363cfcedfdd68e46d4ffabbc8877edbbe7))

## [0.2.41](https://github.com/kicksideai/kickside/compare/workflows-v0.2.40...workflows-v0.2.41) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.2.40](https://github.com/kicksideai/kickside/compare/workflows-v0.2.39...workflows-v0.2.40) (2026-12-21)


### Bug Fixes

* **ui:** one create action per screen; empty states keep icon and text ([#1348](https://github.com/kicksideai/kickside/issues/1348)) ([93d1f5c](https://github.com/kicksideai/kickside/commit/93d1f5cb3aabb76ccb771e1a1dcdb752948e290d))
* **workflows:** name the run-view control for what it does ([#1334](https://github.com/kicksideai/kickside/issues/1334)) ([a4c5b7c](https://github.com/kicksideai/kickside/commit/a4c5b7c329f130466d3c6ba93d63cc1853fdfa38))

## [0.2.39](https://github.com/kicksideai/kickside/compare/workflows-v0.2.38...workflows-v0.2.39) (2026-12-19)


### Bug Fixes

* **workflows:** maintenance waits for its migrations before serving ([#1306](https://github.com/kicksideai/kickside/issues/1306)) ([af3dbad](https://github.com/kicksideai/kickside/commit/af3dbad34413fdc812af1ef23df52498922e7e3f))

## [0.2.38](https://github.com/kicksideai/kickside/compare/workflows-v0.2.37...workflows-v0.2.38) (2026-12-17)


### Bug Fixes

* **workflows:** end a rejected approval as a completed run ([#1251](https://github.com/kicksideai/kickside/issues/1251)) ([7dd9411](https://github.com/kicksideai/kickside/commit/7dd94118d29d28da35279070cc57931288d44215))

## [0.2.37](https://github.com/kicksideai/kickside/compare/workflows-v0.2.36...workflows-v0.2.37) (2026-12-16)


### Bug Fixes

* first workflow run with an empty agent model and the Finish step panel ([#1228](https://github.com/kicksideai/kickside/issues/1228)) ([9ac07ce](https://github.com/kicksideai/kickside/commit/9ac07ce2fc8e8a14e8ab25f0082820362c87b51b))

## [0.2.36](https://github.com/kicksideai/kickside/compare/workflows-v0.2.35...workflows-v0.2.36) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.35](https://github.com/kicksideai/kickside/compare/workflows-v0.2.34...workflows-v0.2.35) (2026-12-12)


### Bug Fixes

* **workflows:** grant catalog access to the flow trait build ([#1160](https://github.com/kicksideai/kickside/issues/1160)) ([a3a80c4](https://github.com/kicksideai/kickside/commit/a3a80c4b47dce50393ee8c2a5286392d44fb4b7f))

## [0.2.34](https://github.com/kicksideai/kickside/compare/workflows-v0.2.33...workflows-v0.2.34) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.33](https://github.com/kicksideai/kickside/compare/workflows-v0.2.32...workflows-v0.2.33) (2026-12-09)


### Bug Fixes

* bound and order stage run admission ([#1129](https://github.com/kicksideai/kickside/issues/1129)) ([b1cb17f](https://github.com/kicksideai/kickside/commit/b1cb17fa4d950481d890e367fb9261e7e09c6d9c))

## [0.2.32](https://github.com/kicksideai/kickside/compare/workflows-v0.2.31...workflows-v0.2.32) (2026-12-08)


### Bug Fixes

* sweep flows owned by the completion handler ([#1108](https://github.com/kicksideai/kickside/issues/1108)) ([6353956](https://github.com/kicksideai/kickside/commit/6353956faea5192d0630d8028511a6f4ed4e1fe6))

## [0.2.31](https://github.com/kicksideai/kickside/compare/workflows-v0.2.30...workflows-v0.2.31) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.2.30](https://github.com/kicksideai/kickside/compare/workflows-v0.2.29...workflows-v0.2.30) (2026-12-07)


### Bug Fixes

* **workflows:** drain expired unlinked runs and publish totals efficiently ([#1084](https://github.com/kicksideai/kickside/issues/1084)) ([065e577](https://github.com/kicksideai/kickside/commit/065e577e945ddf816ebb4e55b51730841cea468f))

## [0.2.29](https://github.com/kicksideai/kickside/compare/workflows-v0.2.28...workflows-v0.2.29) (2026-12-06)


### Features

* **workflows:** deliver final outputs to completion receivers ([#1078](https://github.com/kicksideai/kickside/issues/1078)) ([09a9727](https://github.com/kicksideai/kickside/commit/09a97274f53f32251ad4895092bf06e07d63d8a3))

## [0.2.28](https://github.com/kicksideai/kickside/compare/workflows-v0.2.27...workflows-v0.2.28) (2026-12-03)


### Bug Fixes

* **workflows:** improve active run tab contrast ([#1022](https://github.com/kicksideai/kickside/issues/1022)) ([dbe0d87](https://github.com/kicksideai/kickside/commit/dbe0d8709c5564a5c0eed78e49662a0eb4907e2b))

## [0.2.27](https://github.com/kicksideai/kickside/compare/workflows-v0.2.26...workflows-v0.2.27) (2026-11-28)


### Bug Fixes

* **app:** restore locked boot and correct foundation regressions ([#1004](https://github.com/kicksideai/kickside/issues/1004)) ([5186e31](https://github.com/kicksideai/kickside/commit/5186e3128bac9e920e168c93e7a3110fe57541fa))

## [0.2.26](https://github.com/kicksideai/kickside/compare/workflows-v0.2.25...workflows-v0.2.26) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.25](https://github.com/kicksideai/kickside/compare/workflows-v0.2.24...workflows-v0.2.25) (2026-11-24)


### Bug Fixes

* **widgets:** honor schema-owned component selections ([#982](https://github.com/kicksideai/kickside/issues/982)) ([2a03673](https://github.com/kicksideai/kickside/commit/2a03673caeaa5e1faec2e778bf9b89a8f10832cd))

## [0.2.24](https://github.com/kicksideai/kickside/compare/workflows-v0.2.23...workflows-v0.2.24) (2026-11-24)


### Bug Fixes

* **workflows:** name safe values in config validation errors ([#950](https://github.com/kicksideai/kickside/issues/950)) ([189bafd](https://github.com/kicksideai/kickside/commit/189bafdbf8b22127ddaef19d08e0a21fbd97d64c))

## [0.2.23](https://github.com/kicksideai/kickside/compare/workflows-v0.2.22...workflows-v0.2.23) (2026-11-22)


### Bug Fixes

* preserve the workflow arm in resume handoffs ([#914](https://github.com/kicksideai/kickside/issues/914)) ([4b09779](https://github.com/kicksideai/kickside/commit/4b097790959c2a43a50a80b2bd1cbc04ce898295))

## [0.2.22](https://github.com/kicksideai/kickside/compare/workflows-v0.2.21...workflows-v0.2.22) (2026-11-21)


### Bug Fixes

* **inbox:** send new reviews only to the Flow runner ([#869](https://github.com/kicksideai/kickside/issues/869)) ([69c8a47](https://github.com/kicksideai/kickside/commit/69c8a47927392b979a082d596d0991e71014def8))

## [0.2.21](https://github.com/kicksideai/kickside/compare/workflows-v0.2.20...workflows-v0.2.21) (2026-11-20)


### Features

* show the current Workflow failure in Automation status ([#772](https://github.com/kicksideai/kickside/issues/772)) ([61d1ed9](https://github.com/kicksideai/kickside/commit/61d1ed965ba413b47853d81566633134b67b7a50))

## [0.2.20](https://github.com/kicksideai/kickside/compare/workflows-v0.2.19...workflows-v0.2.20) (2026-11-20)


### Features

* **workflows:** resolve exact runs for Automation history ([#767](https://github.com/kicksideai/kickside/issues/767)) ([2da89d9](https://github.com/kicksideai/kickside/commit/2da89d9df4fc5be3fe52f6fbb36308198bcbabb6))

## [0.2.19](https://github.com/kicksideai/kickside/compare/workflows-v0.2.18...workflows-v0.2.19) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.18](https://github.com/kicksideai/kickside/compare/workflows-v0.2.17...workflows-v0.2.18) (2026-11-19)


### Bug Fixes

* **workflows:** fill the page and center loading and empty states ([#534](https://github.com/kicksideai/kickside/issues/534)) ([429c252](https://github.com/kicksideai/kickside/commit/429c252f59315b199b8699fd52b2b01e2f105289))

## [0.2.17](https://github.com/kicksideai/kickside/compare/workflows-v0.2.16...workflows-v0.2.17) (2026-11-17)


### Features

* **workflows:** deliver typed run completion callbacks ([#524](https://github.com/kicksideai/kickside/issues/524)) ([bea3c9a](https://github.com/kicksideai/kickside/commit/bea3c9a700ade32ab2d8be436b77b3245ebdbfb2))


### Bug Fixes

* **automation:** refuse deletion while launched runs are active ([#531](https://github.com/kicksideai/kickside/issues/531)) ([37d10c6](https://github.com/kicksideai/kickside/commit/37d10c6fdbbf13123c73a5b0ec7cd3ced83460a2))
* **workflows:** refuse deletion while runs are active ([#512](https://github.com/kicksideai/kickside/issues/512)) ([b7a3e69](https://github.com/kicksideai/kickside/commit/b7a3e694fcb01cb0cad38d098189fc501ccc4b25))

## [0.2.16](https://github.com/kicksideai/kickside/compare/workflows-v0.2.15...workflows-v0.2.16) (2026-11-16)


### Features

* **workflows:** preserve selected Start correlation in terminal events ([#510](https://github.com/kicksideai/kickside/issues/510)) ([fee4bb1](https://github.com/kicksideai/kickside/commit/fee4bb1f97840aa21c4056cc43807b6f489393b4))


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.2.15](https://github.com/kicksideai/kickside/compare/workflows-v0.2.14...workflows-v0.2.15) (2026-11-13)


### Bug Fixes

* **execution:** declare maintenance actors exactly and authorize thread completion ([#459](https://github.com/kicksideai/kickside/issues/459)) ([c86999c](https://github.com/kicksideai/kickside/commit/c86999c76f99724bd7eab62924dcb3d931f3bee8))

## [0.2.14](https://github.com/kicksideai/kickside/compare/workflows-v0.2.13...workflows-v0.2.14) (2026-11-12)


### Bug Fixes

* resolve assignment defaults and imported dependency APIs ([#437](https://github.com/kicksideai/kickside/issues/437)) ([89d16c3](https://github.com/kicksideai/kickside/commit/89d16c3b391318d79e5e194fc4b1062d0149a60c))

## [0.2.13](https://github.com/kicksideai/kickside/compare/workflows-v0.2.12...workflows-v0.2.13) (2026-11-11)


### Bug Fixes

* enable hourly dataflow retention and declare unavailable step data ([#428](https://github.com/kicksideai/kickside/issues/428)) ([e3bda38](https://github.com/kicksideai/kickside/commit/e3bda38c315352fdec2b5c71abb629a007ac23a4))

## [0.2.12](https://github.com/kicksideai/kickside/compare/workflows-v0.2.11...workflows-v0.2.12) (2026-11-09)


### Bug Fixes

* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))
* **workflows:** define migration teardown for module uninstall ([#374](https://github.com/kicksideai/kickside/issues/374)) ([05b0cc3](https://github.com/kicksideai/kickside/commit/05b0cc3c267926f5d2e64edd8678c8bb76dc4d28))
* **workflows:** simplify run inspection and knowledge summaries ([#378](https://github.com/kicksideai/kickside/issues/378)) ([d9cd391](https://github.com/kicksideai/kickside/commit/d9cd391d7ebf455f2dbde8e9dd4403253c8afb05))

## [0.2.11](https://github.com/kicksideai/kickside/compare/workflows-v0.2.10...workflows-v0.2.11) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.10](https://github.com/kicksideai/kickside/compare/workflows-v0.2.9...workflows-v0.2.10) (2026-11-07)


### Bug Fixes

* carry the component deletion receipt through thread, skill, webhook, workflow and agent deletes ([#341](https://github.com/kicksideai/kickside/issues/341)) ([98e9d03](https://github.com/kicksideai/kickside/commit/98e9d03b522828d63b284dff4174ef7543bef2cb))

## [0.2.9](https://github.com/kicksideai/kickside/compare/workflows-v0.2.8...workflows-v0.2.9) (2026-11-07)


### Bug Fixes

* **widgets:** follow deletion events without racing the delete job ([#337](https://github.com/kicksideai/kickside/issues/337)) ([fdd6984](https://github.com/kicksideai/kickside/commit/fdd6984188d6f35cdaf4e40cd0ac8b9cd08928bc))

## [0.2.8](https://github.com/kicksideai/kickside/compare/workflows-v0.2.7...workflows-v0.2.8) (2026-11-05)


### Bug Fixes

* **component:** expose asynchronous deletion progress ([e4ca4b7](https://github.com/kicksideai/kickside/commit/e4ca4b7ab5185ecc6ecf83b336ca3e6edf5aca6e))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))
* **component:** simplify deletion waiting and committed delivery ([584eae6](https://github.com/kicksideai/kickside/commit/584eae6145e5e9b4ea36bdbd6527ffe376e9f7fe))
* preserve deletion view state and bind notification authority ([2ea5cf1](https://github.com/kicksideai/kickside/commit/2ea5cf1a31352ba4ba1915daeca384d06d2e7b70))
* **widgets:** keep accepted deletion state across pages ([62c8e18](https://github.com/kicksideai/kickside/commit/62c8e181b0e1b60d0c3c6a80f6f9585dac6ef7cb))
* **widgets:** preserve deletion progress across refreshes ([cd607e1](https://github.com/kicksideai/kickside/commit/cd607e14462b8421d092612cb62dce73e57f5ed8))

## [0.2.7](https://github.com/kicksideai/kickside/compare/workflows-v0.2.6...workflows-v0.2.7) (2026-11-03)


### Bug Fixes

* **build:** restore the root make test target, release exclusions and the Workflows test clock ([#294](https://github.com/kicksideai/kickside/issues/294)) ([2b4bb19](https://github.com/kicksideai/kickside/commit/2b4bb195e01cdfdce8494e4e7cc51c5dc55dbb47))

## [0.2.6](https://github.com/kicksideai/kickside/compare/workflows-v0.2.5...workflows-v0.2.6) (2026-11-03)


### Bug Fixes

* **workflows:** create workflows from automation source contracts ([#213](https://github.com/kicksideai/kickside/issues/213)) ([a44c6f7](https://github.com/kicksideai/kickside/commit/a44c6f7b753bceeb9a39cb89784bfffc58b286b5))

## [0.2.5](https://github.com/kicksideai/kickside/compare/workflows-v0.2.4...workflows-v0.2.5) (2026-10-29)


### Features

* **workflows:** configure Block retries and execution timeouts ([#221](https://github.com/kicksideai/kickside/issues/221)) ([57cf0be](https://github.com/kicksideai/kickside/commit/57cf0be55dee41bf1b23a2333827554f015e158f))

## [0.2.4](https://github.com/kicksideai/kickside/compare/workflows-v0.2.3...workflows-v0.2.4) (2026-10-28)


### Bug Fixes

* consolidate default account roles ([aafe19c](https://github.com/kicksideai/kickside/commit/aafe19cd2ac7d58ed04f4d035cef91995eab8dce))
* **workflows:** grant maintenance its committed-change wake ([637f9aa](https://github.com/kicksideai/kickside/commit/637f9aa446222d318601e9ac594147c26efe41f8))

## [0.2.3](https://github.com/kicksideai/kickside/compare/workflows-v0.2.2...workflows-v0.2.3) (2026-10-26)


### Bug Fixes

* **workflows:** give the run notice and run list readable spacing ([e5802ac](https://github.com/kicksideai/kickside/commit/e5802ac565f191edee5b910ee8803fd78393a89e))
* **workflows:** style run controls through owned PT classes ([eb1259d](https://github.com/kicksideai/kickside/commit/eb1259db049c43c6397398883664815befe8994d))

## [0.2.2](https://github.com/kicksideai/kickside/compare/workflows-v0.2.1...workflows-v0.2.2) (2026-10-25)


### Bug Fixes

* **workflows:** recheck workflow access before resuming Await ([#132](https://github.com/kicksideai/kickside/issues/132)) ([43bd575](https://github.com/kicksideai/kickside/commit/43bd5758c8c42200875fe39c6b2f61bf4a0ecd89))

## [0.2.1](https://github.com/kicksideai/kickside/compare/workflows-v0.2.0...workflows-v0.2.1) (2026-10-23)


### Bug Fixes

* **workflows:** preserve empty object schemas through publication ([#110](https://github.com/kicksideai/kickside/issues/110)) ([06213cb](https://github.com/kicksideai/kickside/commit/06213cb3f2de773e5c83a894d810a81838b8cc3c))

## [0.2.0](https://github.com/kicksideai/kickside/compare/workflows-v0.1.120...workflows-v0.2.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **workflows:** Post-processing S3 placement requires explicitly installing kickside/storage-s3 in the same module plan as this update. The base module no longer installs its S3 policy, controller, jobs, endpoints, or UI.

### Bug Fixes

* declare plain object roots for agent tool input schemas ([75fd0fe](https://github.com/kicksideai/kickside/commit/75fd0fed2a0c71206ae914c6ee497e1b37301a54))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))
* **workflows:** acknowledge published terminal runs without reexecution authority ([ffc2dde](https://github.com/kicksideai/kickside/commit/ffc2dde5988ca5f0984b83e4cfc8a568fc2fedc8))
* **workflows:** fence admission marking by completion token ([421bc69](https://github.com/kicksideai/kickside/commit/421bc690f2f745a2628628152838843341d477e2))
* **workflows:** retain structured failure details ([a9e9f4c](https://github.com/kicksideai/kickside/commit/a9e9f4c071a8e51ce23e4205b4df416c71f0e78d))
* **workflows:** route iteration inputs to body joins ([#46](https://github.com/kicksideai/kickside/issues/46)) ([efed521](https://github.com/kicksideai/kickside/commit/efed521d398ca78422f806d83bb09c3b24b609b3))
* **workflows:** run deliveries under their persisted original identity ([1620989](https://github.com/kicksideai/kickside/commit/1620989285be27fbdf3ea33b1b28d60705542630))

## [0.1.120](https://github.com/kicksideai/kickside/compare/workflows-v0.1.119...workflows-v0.1.120) (2026-10-21)


### Bug Fixes

* **workflows:** preserve empty objects in block catalog schemas ([#40](https://github.com/kicksideai/kickside/issues/40)) ([1d0b93b](https://github.com/kicksideai/kickside/commit/1d0b93bd85c835fdb2926b0a19f18be9d563b4e6))

## [0.1.119](https://github.com/kicksideai/kickside/compare/workflows-v0.1.118...workflows-v0.1.119) (2026-10-20)


### Bug Fixes

* **automation:** add structured task setup forms and published workflow selection ([#33](https://github.com/kicksideai/kickside/issues/33)) ([52fb507](https://github.com/kicksideai/kickside/commit/52fb5074f8cc57ee6b9a5053092559774796315a))

## 0.1.118 (2026-10-19)

- WorkflowsManage runs a published version (action run) the way the Run button does: it returns the run_id at once and the run continues, including while it waits for an Inbox review.
- RunFlow reports a run that is waiting for a person as { status = waiting, run_id } instead of a failure.

## 0.1.117 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.116 (2026-10-16)

- Return boundary removal refusals as structured errors with their native cause.

## 0.1.112 (2026-10-08)

- fix(workflows): arm due maintenance deadlines with a positive timer (297dd8612)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- Run workflow undo messaging and maintenance wakes under workflows identities (d04a978ba)
- Commit declared primary threads with their components (cf3164c57)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Default module member requirements to platform Members (a05332552)
- Run workflow blocks in the workflow component context (cbbf5cc89)
- Show the recorded failure cause in workflow run lists (8baa80131)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(producers): retain optional module event capabilities (65a6e1042)
- build: rebuild bundles from source (295cf85a1)
- Reclaim Undo handoffs and share Workflow status and reader fixtures (0cdd1ccc7)
- Scope runtime metadata grants to stored component implementations (05ba21847)
- Exercise production runtime metadata grants against component targets (6c0f30ee3)
- Declare artifact text fields and the existing workflow layout command (22c2e36a6)
- Read workflow failures from the public engine error (91189ebf5)
- Consolidate singleton admission and stop cancelled maintenance standbys (0713f7173)
- workflows: list every accessible workflow with deterministic tied ordering (8e3ae8fd2)
- Restore retained trigger consolidation behavior through current modules (03eb36263)
- test(build): prove cloud-stage dependency and frontend contracts (aec8fe8d8)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- Test routed workflow step values in the API and output inspector (8c05e614c)
- Keep workflow past-run rows scrollable and retain parked status in run views (007a9bfb6)
- fix(workflows): record persisted runtime failure causes (475bb464c)
- Reject reserved workflow layout targets before no-op deduplication (636d44f7e)
- Persist workflow canvas layout direction across edits and portable source (b49ec5bff)
- Preserve Workflow deletion conflicts and await terminal publication (9431b5548)
- Honor shared webhook access and align smoke flows with declared contracts (89359d612)

## 0.1.109

Current published Hub version.
