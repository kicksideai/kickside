# Changelog

## [0.1.51](https://github.com/kicksideai/kickside/compare/blocks-v0.1.50...blocks-v0.1.51) (2026-12-24)


### Features

* **workflows:** a run started from chat shows its state inline as a component ([#1367](https://github.com/kicksideai/kickside/issues/1367)) ([0d98ccf](https://github.com/kicksideai/kickside/commit/0d98ccf8eee6c0388c1adcce77807bb5470a83f8))


### Bug Fixes

* **blocks,workflows:** align agent retry_policy with wippy/dataflow 0.7.50 ([#1479](https://github.com/kicksideai/kickside/issues/1479)) ([5e02252](https://github.com/kicksideai/kickside/commit/5e022521b2c5827c0daa26b99c4c876e2d406c52))
* **blocks,workflows:** preserve array allocation for empty Flow artifact arrays ([a786be5](https://github.com/kicksideai/kickside/commit/a786be512795e083ddd06fd1ac840a3631f9cf4c))
* **inbox,blocks,users:** deliver Inbox reviews from bot-executed runs to the authorizing user ([f7c5a21](https://github.com/kicksideai/kickside/commit/f7c5a21bef72d392cf784542b5749f7625ea63c9))
* **workflows:** a run that waits for a person holds no run slot and closes its reviews when it ends ([#1473](https://github.com/kicksideai/kickside/issues/1473)) ([966eadc](https://github.com/kicksideai/kickside/commit/966eadc5ee273c506cbe93c5aa680f9e73a1db7f))

## [0.1.50](https://github.com/kicksideai/kickside/compare/blocks-v0.1.49...blocks-v0.1.50) (2026-12-21)


### Features

* **inbox:** an item that ends elsewhere stays open and says how; producers close items with a note; defaults for router, server and process host ([#1397](https://github.com/kicksideai/kickside/issues/1397)) ([f20c8fc](https://github.com/kicksideai/kickside/commit/f20c8fc6dc23218f15c556765c0b4d15fbc1530b))
* **workflows:** a wait says whether a person ends it, and where ([#1422](https://github.com/kicksideai/kickside/issues/1422)) ([bebeb55](https://github.com/kicksideai/kickside/commit/bebeb55c0a731f362727cba8c512202523a47a71))


### Bug Fixes

* **blocks:** one invalid block declaration no longer empties the catalog ([#1406](https://github.com/kicksideai/kickside/issues/1406)) ([a695cfc](https://github.com/kicksideai/kickside/commit/a695cfc0f022f7e244ac3d161ceabc8395496c4e))
* **workflows:** a run ends as failed when an unconnected error exit was taken ([#1405](https://github.com/kicksideai/kickside/issues/1405)) ([e3323a2](https://github.com/kicksideai/kickside/commit/e3323a28224e922dfeddcec6b17a8ca36d500aea))
* **workflows:** report the true engine status from the Run Workflow tool ([#1417](https://github.com/kicksideai/kickside/issues/1417)) ([e6f31ca](https://github.com/kicksideai/kickside/commit/e6f31ca73657ffd2307521fe1c5fccf842495935))

## [0.1.49](https://github.com/kicksideai/kickside/compare/blocks-v0.1.48...blocks-v0.1.49) (2026-12-16)


### Bug Fixes

* first workflow run with an empty agent model and the Finish step panel ([#1228](https://github.com/kicksideai/kickside/issues/1228)) ([9ac07ce](https://github.com/kicksideai/kickside/commit/9ac07ce2fc8e8a14e8ab25f0082820362c87b51b))

## [0.1.48](https://github.com/kicksideai/kickside/compare/blocks-v0.1.47...blocks-v0.1.48) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.47](https://github.com/kicksideai/kickside/compare/blocks-v0.1.46...blocks-v0.1.47) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.46](https://github.com/kicksideai/kickside/compare/blocks-v0.1.45...blocks-v0.1.46) (2026-11-22)


### Bug Fixes

* preserve the workflow arm in resume handoffs ([#914](https://github.com/kicksideai/kickside/issues/914)) ([4b09779](https://github.com/kicksideai/kickside/commit/4b097790959c2a43a50a80b2bd1cbc04ce898295))

## [0.1.45](https://github.com/kicksideai/kickside/compare/blocks-v0.1.44...blocks-v0.1.45) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.1.44](https://github.com/kicksideai/kickside/compare/blocks-v0.1.43...blocks-v0.1.44) (2026-11-16)


### Bug Fixes

* **blocks:** preserve connected tool input with fixed arguments ([#503](https://github.com/kicksideai/kickside/issues/503)) ([7bf864c](https://github.com/kicksideai/kickside/commit/7bf864c0b0698b383efe4c0d6e07022a48f1e8aa))

## [0.1.43](https://github.com/kicksideai/kickside/compare/blocks-v0.1.42...blocks-v0.1.43) (2026-10-29)


### Features

* **blocks:** support bounded native retries and execution timeouts ([#231](https://github.com/kicksideai/kickside/issues/231)) ([f71bd38](https://github.com/kicksideai/kickside/commit/f71bd38b1a94eb8549aa78d626976ce1a8523e9c))

## [0.1.42](https://github.com/kicksideai/kickside/compare/blocks-v0.1.41...blocks-v0.1.42) (2026-10-28)


### Bug Fixes

* **blocks:** preserve resume errors and validate arm ownership ([#168](https://github.com/kicksideai/kickside/issues/168)) ([81919a8](https://github.com/kicksideai/kickside/commit/81919a8c3c0220fb523f21e2c9965ea2402c0d17))

## [0.1.41](https://github.com/kicksideai/kickside/compare/blocks-v0.1.40...blocks-v0.1.41) (2026-10-28)


### Bug Fixes

* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.1.40](https://github.com/kicksideai/kickside/compare/blocks-v0.1.39...blocks-v0.1.40) (2026-10-25)


### Bug Fixes

* **blocks:** include Await execution in module access ([#135](https://github.com/kicksideai/kickside/issues/135)) ([6b8b2e4](https://github.com/kicksideai/kickside/commit/6b8b2e401676b9cf259431d99ebd7911e45f2692))

## [0.1.39](https://github.com/kicksideai/kickside/compare/blocks-v0.1.38...blocks-v0.1.39) (2026-10-23)


### Bug Fixes

* **workflows:** preserve empty object schemas through publication ([#110](https://github.com/kicksideai/kickside/issues/110)) ([06213cb](https://github.com/kicksideai/kickside/commit/06213cb3f2de773e5c83a894d810a81838b8cc3c))

## 0.1.37 (2026-10-14)

- Preserve declared empty object fields in new portable Flow artifacts and retain existing artifact checksums.

## 0.1.35 (2026-10-08)

- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- Run native PostgreSQL gates through isolated module targets (3ddb9c541)

## 0.1.33

Current published Hub version.
