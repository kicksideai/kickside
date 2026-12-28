# Changelog

## [0.1.62](https://github.com/kicksideai/kickside/compare/transform-v0.1.61...transform-v0.1.62) (2026-12-28)


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.1.61](https://github.com/kicksideai/kickside/compare/transform-v0.1.60...transform-v0.1.61) (2026-12-25)


### Bug Fixes

* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.1.60](https://github.com/kicksideai/kickside/compare/transform-v0.1.59...transform-v0.1.60) (2026-12-24)


### Bug Fixes

* **modules:** ship user-facing Hub READMEs and add contract guard ([#1522](https://github.com/kicksideai/kickside/issues/1522)) ([787696f](https://github.com/kicksideai/kickside/commit/787696f0be06ee0a2e5212ddaa94c4346493b133))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.1.59](https://github.com/kicksideai/kickside/compare/transform-v0.1.58...transform-v0.1.59) (2026-12-22)


### Bug Fixes

* **ui:** severity text reads in both themes, in every module ([#1395](https://github.com/kicksideai/kickside/issues/1395)) ([41452fa](https://github.com/kicksideai/kickside/commit/41452fa1c8a5e8b70dbc5aa72adc85451462aedf))

## [0.1.58](https://github.com/kicksideai/kickside/compare/transform-v0.1.57...transform-v0.1.58) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.1.57](https://github.com/kicksideai/kickside/compare/transform-v0.1.56...transform-v0.1.57) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.1.56](https://github.com/kicksideai/kickside/compare/transform-v0.1.55...transform-v0.1.56) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.1.55](https://github.com/kicksideai/kickside/compare/transform-v0.1.54...transform-v0.1.55) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.1.54](https://github.com/kicksideai/kickside/compare/transform-v0.1.53...transform-v0.1.54) (2026-11-16)


### Bug Fixes

* hold loaded height in lazy loaders ([8e09a71](https://github.com/kicksideai/kickside/commit/8e09a7183e0522fbcc3d554827e523557083268f))
* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.1.53](https://github.com/kicksideai/kickside/compare/transform-v0.1.52...transform-v0.1.53) (2026-11-09)


### Bug Fixes

* **uploads,transform:** use plain file labels and code guidance ([#379](https://github.com/kicksideai/kickside/issues/379)) ([d00fad0](https://github.com/kicksideai/kickside/commit/d00fad038decbad7cb0c4f6705e12d48d4fd4591))

## [0.1.52](https://github.com/kicksideai/kickside/compare/transform-v0.1.51...transform-v0.1.52) (2026-11-07)


### Performance Improvements

* **automation:** resolve fixed registry entries once per round ([#335](https://github.com/kicksideai/kickside/issues/335)) ([cee0468](https://github.com/kicksideai/kickside/commit/cee0468266db65f6ee629082833e03afef87c387))

## 0.1.51 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.50 (2026-10-17)

- Add explicit skip reasons to transform outcomes and sample validation.

## 0.1.46 (2026-10-09)

- Preserve native snippet failures before registry writes and retain confirmed artifacts (0f3687962).

## 0.1.45 (2026-10-09)

- Return native request validation failures with their original metadata.

## 0.1.44 (2026-10-09)

- Build frontend assets with the current published UI Kit stylesheet.

## 0.1.43 (2026-10-08)

- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- Declare safe install validation on transform strategies (a396f71f6)
- Execute registered API, transform, policy and picker test cases (e319c69c8)
- fix(sync): validate mappings against selected source payload schemas (eb00502df)

## 0.1.41

Current published Hub version.
