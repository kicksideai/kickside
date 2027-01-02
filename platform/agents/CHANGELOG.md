# Changelog

## [0.2.47](https://github.com/kicksideai/kickside/compare/agents-v0.2.46...agents-v0.2.47) (2027-01-02)


### Bug Fixes

* **ui-kit:** one look for every checkbox ([#1657](https://github.com/kicksideai/kickside/issues/1657)) ([133282b](https://github.com/kicksideai/kickside/commit/133282b72b4126eab14f1c39ee3f7362c5a55715))

## [0.2.46](https://github.com/kicksideai/kickside/compare/agents-v0.2.45...agents-v0.2.46) (2026-12-30)


### Features

* **agents:** support atomic batch trait_ids in Capabilities activate/deactivate ([#1562](https://github.com/kicksideai/kickside/issues/1562)) ([d67920a](https://github.com/kicksideai/kickside/commit/d67920ae18e0af66d3559e74e6e1237f5145e030))


### Bug Fixes

* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))
* **ui:** rebuild interface bundles with the current shared styles ([#1648](https://github.com/kicksideai/kickside/issues/1648)) ([33b4594](https://github.com/kicksideai/kickside/commit/33b4594d991c1847f378b3c37d2a338845685c5e))

## [0.2.45](https://github.com/kicksideai/kickside/compare/agents-v0.2.44...agents-v0.2.45) (2026-12-28)


### Bug Fixes

* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.44](https://github.com/kicksideai/kickside/compare/agents-v0.2.43...agents-v0.2.44) (2026-12-26)


### Bug Fixes

* **agents,sessions,channel:** grant ENCRYPTION_KEY policy to start-token packers and return CONFLICT on duplicate channel responder ([#1598](https://github.com/kicksideai/kickside/issues/1598)) ([3483936](https://github.com/kicksideai/kickside/commit/3483936403f41c825acf3efad94c9adddef49a02))

## [0.2.43](https://github.com/kicksideai/kickside/compare/agents-v0.2.42...agents-v0.2.43) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))

## [0.2.42](https://github.com/kicksideai/kickside/compare/agents-v0.2.41...agents-v0.2.42) (2026-12-25)


### Bug Fixes

* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.2.41](https://github.com/kicksideai/kickside/compare/agents-v0.2.40...agents-v0.2.41) (2026-12-25)


### Bug Fixes

* **workflows,agents:** render kickside-run-state in tool-approval chats ([#1568](https://github.com/kicksideai/kickside/issues/1568)) ([e9ba33b](https://github.com/kicksideai/kickside/commit/e9ba33b30cb9b21e48a746351154e8196a248e89))

## [0.2.40](https://github.com/kicksideai/kickside/compare/agents-v0.2.39...agents-v0.2.40) (2026-12-25)


### Bug Fixes

* **agents:** grant artifacts metadata readers wippy.views:public_metadata_reader_runtime ([#1550](https://github.com/kicksideai/kickside/issues/1550)) ([e108738](https://github.com/kicksideai/kickside/commit/e10873876c608285cd7f01c697549994b6fc749c))
* **ui:** agent editor, past runs, workflow errors and small icon buttons ([#1546](https://github.com/kicksideai/kickside/issues/1546)) ([fb72f43](https://github.com/kicksideai/kickside/commit/fb72f43d4b64b51af9fa41ba15a7b077c2306788))

## [0.2.39](https://github.com/kicksideai/kickside/compare/agents-v0.2.38...agents-v0.2.39) (2026-12-24)


### Features

* **agents,connection:** capabilities that work with several providers ([#1456](https://github.com/kicksideai/kickside/issues/1456)) ([45ae061](https://github.com/kicksideai/kickside/commit/45ae0617850f3152bf0dccfe1cf9802a4544015f))
* **agents:** describe artifact components to the model and say when to use which form ([#1369](https://github.com/kicksideai/kickside/issues/1369)) ([cb20956](https://github.com/kicksideai/kickside/commit/cb2095607753d24e662d2fadd35a9204528f2411))
* **agents:** draw data charts from a chart spec in CreateArtifact ([#1368](https://github.com/kicksideai/kickside/issues/1368)) ([86d4913](https://github.com/kicksideai/kickside/commit/86d4913e1b4180d8a539463e726588498ba1317c))
* **agents:** every agent carries tool approval in its default mode ([#1360](https://github.com/kicksideai/kickside/issues/1360)) ([1fcef35](https://github.com/kicksideai/kickside/commit/1fcef3505b099c904e51e5194a23ce99c73da978))


### Bug Fixes

* **agents:** an agent whose model class has no model reports the class and the next step ([#1295](https://github.com/kicksideai/kickside/issues/1295)) ([de3d194](https://github.com/kicksideai/kickside/commit/de3d19474f79781cde1bcb1a4773d2bade6cd242))
* **agents:** extended thinking and the response cap clear when the editor turns them off ([#1268](https://github.com/kicksideai/kickside/issues/1268)) ([8291916](https://github.com/kicksideai/kickside/commit/829191698ec21489f83a05d80f33a2f7064e204f))
* **agents:** prevent system prompt footnote from overlapping textarea ([#1495](https://github.com/kicksideai/kickside/issues/1495)) ([183495e](https://github.com/kicksideai/kickside/commit/183495ee4db93ae70e810d8a0ad7109b44b6ac74))
* **ui-kit:** text in the primary colour is readable for any tone a person picks ([#1402](https://github.com/kicksideai/kickside/issues/1402)) ([3bcf8ce](https://github.com/kicksideai/kickside/commit/3bcf8ce5de78e973356012db800c73be754d965b))

## [0.2.38](https://github.com/kicksideai/kickside/compare/agents-v0.2.37...agents-v0.2.38) (2026-12-21)


### Bug Fixes

* **agents:** a saved agent that is gone answers a typed not-found error ([#1388](https://github.com/kicksideai/kickside/issues/1388)) ([8c1e048](https://github.com/kicksideai/kickside/commit/8c1e0486bf28dbe58ab10361a96606a1b830ef21))
* **agents:** creation readiness answers whether a person can create an agent that answers now ([#1375](https://github.com/kicksideai/kickside/issues/1375)) ([6a21694](https://github.com/kicksideai/kickside/commit/6a216948610a6ef181214d75ef0d4a9361967ec3))
* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))

## [0.2.37](https://github.com/kicksideai/kickside/compare/agents-v0.2.36...agents-v0.2.37) (2026-12-21)


### Bug Fixes

* **agents:** agents created with other capabilities keep the default ones ([#1379](https://github.com/kicksideai/kickside/issues/1379)) ([f310d60](https://github.com/kicksideai/kickside/commit/f310d600f1da4abed949b599d5929b93e0017d72))
* **ui:** long agent and model names stay on one line, and chat Markdown reads as a document ([#1380](https://github.com/kicksideai/kickside/issues/1380)) ([6f1a119](https://github.com/kicksideai/kickside/commit/6f1a1197e235fc8f71bf55cca3b6ce4fb8199bad))

## [0.2.36](https://github.com/kicksideai/kickside/compare/agents-v0.2.35...agents-v0.2.36) (2026-12-21)


### Bug Fixes

* **ui:** one create action per screen; empty states keep icon and text ([#1348](https://github.com/kicksideai/kickside/issues/1348)) ([93d1f5c](https://github.com/kicksideai/kickside/commit/93d1f5cb3aabb76ccb771e1a1dcdb752948e290d))

## [0.2.35](https://github.com/kicksideai/kickside/compare/agents-v0.2.34...agents-v0.2.35) (2026-12-19)


### Bug Fixes

* **agents:** a link to an agent opens that agent, or says it cannot be opened ([#1280](https://github.com/kicksideai/kickside/issues/1280)) ([eb460b1](https://github.com/kicksideai/kickside/commit/eb460b18c6c000933f47284680af16aec0374f22))
* **agents:** the agent resolver derives limits from the model the caller will run ([#1299](https://github.com/kicksideai/kickside/issues/1299)) ([914e244](https://github.com/kicksideai/kickside/commit/914e24469d21579e8aa953c98dd16093e0cb6cc9))

## [0.2.34](https://github.com/kicksideai/kickside/compare/agents-v0.2.33...agents-v0.2.34) (2026-12-17)


### Features

* **ui-kit:** ship IconField and the name row layout ([#1255](https://github.com/kicksideai/kickside/issues/1255)) ([7e3d08b](https://github.com/kicksideai/kickside/commit/7e3d08bd839f8150d906bad50e54f8ee98a46cfc))


### Bug Fixes

* **agents:** offer a delegate named by its canonical user_agent reference ([#1252](https://github.com/kicksideai/kickside/issues/1252)) ([58d2720](https://github.com/kicksideai/kickside/commit/58d2720f9fc8f5aed9fe21fb17ece6be85e0197a))
* **connection:** count only an explicit pass and report failed cleanup ([#1249](https://github.com/kicksideai/kickside/issues/1249)) ([f6811b2](https://github.com/kicksideai/kickside/commit/f6811b292ea0452d13a7c1c2bd048e81e733b3a0))

## [0.2.33](https://github.com/kicksideai/kickside/compare/agents-v0.2.32...agents-v0.2.33) (2026-12-17)


### Bug Fixes

* **agents:** keep the model on update and leave deleting agents out of new chats ([#1238](https://github.com/kicksideai/kickside/issues/1238)) ([95f81b8](https://github.com/kicksideai/kickside/commit/95f81b80be3792178a40b654d49e9967caaec4dc))

## [0.2.32](https://github.com/kicksideai/kickside/compare/agents-v0.2.31...agents-v0.2.32) (2026-12-14)


### Bug Fixes

* **agents:** update existing agents through Platform upsert ([#1210](https://github.com/kicksideai/kickside/issues/1210)) ([0bc1cf7](https://github.com/kicksideai/kickside/commit/0bc1cf7bd0601bd9f0a120b45233fbbb500b06d0))

## [0.2.31](https://github.com/kicksideai/kickside/compare/agents-v0.2.30...agents-v0.2.31) (2026-12-13)


### Bug Fixes

* use authoritative agent and module setup contracts ([#1199](https://github.com/kicksideai/kickside/issues/1199)) ([c734920](https://github.com/kicksideai/kickside/commit/c7349200410550475c19352ddcb144e1f532e17c))

## [0.2.30](https://github.com/kicksideai/kickside/compare/agents-v0.2.29...agents-v0.2.30) (2026-12-13)


### Features

* show what assignable permissions grant ([#1156](https://github.com/kicksideai/kickside/issues/1156)) ([627d60a](https://github.com/kicksideai/kickside/commit/627d60a31304b1a918feeb98cfc2e752026140a6))

## [0.2.29](https://github.com/kicksideai/kickside/compare/agents-v0.2.28...agents-v0.2.29) (2026-12-12)


### Bug Fixes

* **agents:** support detached delegation over MCP ([#1164](https://github.com/kicksideai/kickside/issues/1164)) ([8cfb41b](https://github.com/kicksideai/kickside/commit/8cfb41ba60ea22498f18e96cf42b6eeba6d6d425))
* honor agent turn limits in scheduled tasks ([#1163](https://github.com/kicksideai/kickside/issues/1163)) ([136fd30](https://github.com/kicksideai/kickside/commit/136fd306018f91f6b8d3cddadea538dd0569252c))

## [0.2.28](https://github.com/kicksideai/kickside/compare/agents-v0.2.27...agents-v0.2.28) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.27](https://github.com/kicksideai/kickside/compare/agents-v0.2.26...agents-v0.2.27) (2026-12-03)


### Bug Fixes

* **agents:** answer agent lookups for agents that are not listed ([#1018](https://github.com/kicksideai/kickside/issues/1018)) ([b5517f5](https://github.com/kicksideai/kickside/commit/b5517f52979a3b769c99294c0aac0ba517dc1580))

## [0.2.26](https://github.com/kicksideai/kickside/compare/agents-v0.2.25...agents-v0.2.26) (2026-11-26)


### Bug Fixes

* **agents:** distinguish lookup failures while preserving missing-agent responses ([#955](https://github.com/kicksideai/kickside/issues/955)) ([ef14039](https://github.com/kicksideai/kickside/commit/ef140393853559e5599f02226d632f515437fb0a))

## [0.2.25](https://github.com/kicksideai/kickside/compare/agents-v0.2.24...agents-v0.2.25) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.24](https://github.com/kicksideai/kickside/compare/agents-v0.2.23...agents-v0.2.24) (2026-11-21)


### Bug Fixes

* **agents:** keep requested response caps independent of model limits (EE2-2905) ([#823](https://github.com/kicksideai/kickside/issues/823)) ([818095c](https://github.com/kicksideai/kickside/commit/818095c5a30933be66f07cd7321fc57a3c04b46c))

## [0.2.23](https://github.com/kicksideai/kickside/compare/agents-v0.2.22...agents-v0.2.23) (2026-11-20)


### Features

* configure new chat appearance (EE2-2867) ([#735](https://github.com/kicksideai/kickside/issues/735)) ([7c070b2](https://github.com/kicksideai/kickside/commit/7c070b269e74339831ae25c34faa5a43631b423a))


### Bug Fixes

* **sessions:** update session and artifact inventory in real time (EE2-2887) ([#648](https://github.com/kicksideai/kickside/issues/648)) ([217f852](https://github.com/kicksideai/kickside/commit/217f8521daacab32432f3a55ee7a38887559ec00))

## [0.2.22](https://github.com/kicksideai/kickside/compare/agents-v0.2.21...agents-v0.2.22) (2026-11-19)


### Bug Fixes

* **agents:** match capability query words when a phrase misses ([#652](https://github.com/kicksideai/kickside/issues/652)) ([04a6135](https://github.com/kicksideai/kickside/commit/04a6135e3df35fff80fc784ad679c690ff1c99f2))

## [0.2.21](https://github.com/kicksideai/kickside/compare/agents-v0.2.20...agents-v0.2.21) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.20](https://github.com/kicksideai/kickside/compare/agents-v0.2.19...agents-v0.2.20) (2026-11-19)


### Bug Fixes

* **agents:** fit the default output budget to the selected model ([#572](https://github.com/kicksideai/kickside/issues/572)) ([428571c](https://github.com/kicksideai/kickside/commit/428571c9104a19aad80e36ba6dcce37fe5f78fc9))

## [0.2.19](https://github.com/kicksideai/kickside/compare/agents-v0.2.18...agents-v0.2.19) (2026-11-19)


### Bug Fixes

* **agents:** keep HTML artifact validation bounded to the prefix ([#568](https://github.com/kicksideai/kickside/issues/568)) ([2a3e46f](https://github.com/kicksideai/kickside/commit/2a3e46f915d2b203fb2c37f0def08ab9b6341238))
* **agents:** serve Web Host agent and tool details ([#577](https://github.com/kicksideai/kickside/issues/577)) ([ccbdcfe](https://github.com/kicksideai/kickside/commit/ccbdcfeafeaca5e7b3436caffe6bf5687500ca5d))

## [0.2.18](https://github.com/kicksideai/kickside/compare/agents-v0.2.17...agents-v0.2.18) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))
* **widgets:** reserve lazy control footprints ([27b59d6](https://github.com/kicksideai/kickside/commit/27b59d6a1243627f43f67b1d94a5f365abfc434a))

## [0.2.17](https://github.com/kicksideai/kickside/compare/agents-v0.2.16...agents-v0.2.17) (2026-11-12)


### Bug Fixes

* resolve assignment defaults and imported dependency APIs ([#437](https://github.com/kicksideai/kickside/issues/437)) ([89d16c3](https://github.com/kicksideai/kickside/commit/89d16c3b391318d79e5e194fc4b1062d0149a60c))

## [0.2.16](https://github.com/kicksideai/kickside/compare/agents-v0.2.15...agents-v0.2.16) (2026-11-10)


### Bug Fixes

* **agents:** collapse capability details and remove standalone tool selection ([#408](https://github.com/kicksideai/kickside/issues/408)) ([8e75d94](https://github.com/kicksideai/kickside/commit/8e75d94c0eb1af17d878e4fb8724042eda08f8a3))

## [0.2.15](https://github.com/kicksideai/kickside/compare/agents-v0.2.14...agents-v0.2.15) (2026-11-09)


### Bug Fixes

* **agents:** show capability details once in the editor ([#383](https://github.com/kicksideai/kickside/issues/383)) ([0d304be](https://github.com/kicksideai/kickside/commit/0d304bebcdc05f7a4e8a2aa91da7078765a218e9))
* read deletion progress from authorized lists ([#376](https://github.com/kicksideai/kickside/issues/376)) ([302fb90](https://github.com/kicksideai/kickside/commit/302fb90cd777cdf54b3565090b428bfcd8a9f67e))

## [0.2.14](https://github.com/kicksideai/kickside/compare/agents-v0.2.13...agents-v0.2.14) (2026-11-08)


### Bug Fixes

* UI artifacts in buttons, headings, dialogs and tables ([#371](https://github.com/kicksideai/kickside/issues/371)) ([ea55ea8](https://github.com/kicksideai/kickside/commit/ea55ea8a17ee5802cb73a4dbcf39878d7f56cd2e))

## [0.2.13](https://github.com/kicksideai/kickside/compare/agents-v0.2.12...agents-v0.2.13) (2026-11-07)


### Bug Fixes

* plain-text inbox previews; clear list errors after deletion; ship shared widget styles ([#346](https://github.com/kicksideai/kickside/issues/346)) ([2e72d66](https://github.com/kicksideai/kickside/commit/2e72d66e4b4c838d2aa792d810014ae9931ccb54))

## [0.2.12](https://github.com/kicksideai/kickside/compare/agents-v0.2.11...agents-v0.2.12) (2026-11-07)


### Bug Fixes

* **agents:** carry success on the agent deletion receipt ([#343](https://github.com/kicksideai/kickside/issues/343)) ([d33187a](https://github.com/kicksideai/kickside/commit/d33187ac2ce471efabb19c2ed9f25ee257e5c983))

## [0.2.11](https://github.com/kicksideai/kickside/compare/agents-v0.2.10...agents-v0.2.11) (2026-11-07)


### Bug Fixes

* carry the component deletion receipt through thread, skill, webhook, workflow and agent deletes ([#341](https://github.com/kicksideai/kickside/issues/341)) ([98e9d03](https://github.com/kicksideai/kickside/commit/98e9d03b522828d63b284dff4174ef7543bef2cb))

## [0.2.10](https://github.com/kicksideai/kickside/compare/agents-v0.2.9...agents-v0.2.10) (2026-11-07)


### Bug Fixes

* **widgets:** follow deletion events without racing the delete job ([#337](https://github.com/kicksideai/kickside/issues/337)) ([fdd6984](https://github.com/kicksideai/kickside/commit/fdd6984188d6f35cdaf4e40cd0ac8b9cd08928bc))

## [0.2.9](https://github.com/kicksideai/kickside/compare/agents-v0.2.8...agents-v0.2.9) (2026-11-05)


### Bug Fixes

* **component:** expose asynchronous deletion progress ([e4ca4b7](https://github.com/kicksideai/kickside/commit/e4ca4b7ab5185ecc6ecf83b336ca3e6edf5aca6e))
* **component:** run deletion cleanup through Jobs ([da3f7ae](https://github.com/kicksideai/kickside/commit/da3f7aee8dce4136a65d1c94bda6604820bc8355))
* **component:** simplify deletion waiting and committed delivery ([584eae6](https://github.com/kicksideai/kickside/commit/584eae6145e5e9b4ea36bdbd6527ffe376e9f7fe))
* preserve deletion view state and bind notification authority ([2ea5cf1](https://github.com/kicksideai/kickside/commit/2ea5cf1a31352ba4ba1915daeca384d06d2e7b70))
* **widgets:** keep accepted deletion state across pages ([62c8e18](https://github.com/kicksideai/kickside/commit/62c8e181b0e1b60d0c3c6a80f6f9585dac6ef7cb))
* **widgets:** preserve deletion progress across refreshes ([cd607e1](https://github.com/kicksideai/kickside/commit/cd607e14462b8421d092612cb62dce73e57f5ed8))

## [0.2.8](https://github.com/kicksideai/kickside/compare/agents-v0.2.7...agents-v0.2.8) (2026-10-30)


### Bug Fixes

* **agents:** preserve capability registry read errors ([#248](https://github.com/kicksideai/kickside/issues/248)) ([7c17773](https://github.com/kicksideai/kickside/commit/7c17773cf1b486c075aa9d59d8dba32978a75570))

## [0.2.7](https://github.com/kicksideai/kickside/compare/agents-v0.2.6...agents-v0.2.7) (2026-10-28)


### Bug Fixes

* **security:** preserve scope APIs through staged upgrades ([03c8fe8](https://github.com/kicksideai/kickside/commit/03c8fe8c14b79a8cb31cc9c37b2b2f3854a86e68))

## [0.2.6](https://github.com/kicksideai/kickside/compare/agents-v0.2.5...agents-v0.2.6) (2026-10-25)


### Bug Fixes

* **hub:** require typed recommender completion ([#145](https://github.com/kicksideai/kickside/issues/145)) ([b93bc77](https://github.com/kicksideai/kickside/commit/b93bc77a6f2835548592816a8e46591e7d72bbb1))

## [0.2.5](https://github.com/kicksideai/kickside/compare/agents-v0.2.4...agents-v0.2.5) (2026-10-23)


### Bug Fixes

* **agents:** clarify generated artifact tag instructions ([#130](https://github.com/kicksideai/kickside/issues/130)) ([17e539a](https://github.com/kicksideai/kickside/commit/17e539af8533a0b587378b2cccccf96a5048a5fd))
* **automation:** retire direct agent launch controls without breaking saved tasks ([#95](https://github.com/kicksideai/kickside/issues/95)) ([86e687a](https://github.com/kicksideai/kickside/commit/86e687ad79c4d29d91c753d5e7d1ca9e7caf873a))

## [0.2.4](https://github.com/kicksideai/kickside/compare/agents-v0.2.3...agents-v0.2.4) (2026-10-22)


### Bug Fixes

* **agents:** return invalid trait context as a typed resolver error ([b9851b1](https://github.com/kicksideai/kickside/commit/b9851b11b7c1fd46f6ba0e18262fdb427999700b))
* declare plain object roots for agent tool input schemas ([75fd0fe](https://github.com/kicksideai/kickside/commit/75fd0fed2a0c71206ae914c6ee497e1b37301a54))
* preserve typed LLM errors in agents and knowledge ([f56ef7f](https://github.com/kicksideai/kickside/commit/f56ef7fefcf00e51278751304fa88597382634b4))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## [0.2.3](https://github.com/kicksideai/kickside/compare/agents-v0.2.2...agents-v0.2.3) (2026-10-20)


### Bug Fixes

* honor agent picker configuration in data syncs ([#29](https://github.com/kicksideai/kickside/issues/29)) ([8764097](https://github.com/kicksideai/kickside/commit/87640977328f797c127bb54c40c6c6194a7fd188))

## 0.2.2 (2026-10-19)

- The Agent step documents its model field: a model class or exact model id, required with inline instructions unless the step input carries model.

## 0.2.1 (2026-10-17)

- Refresh packaged module descriptions and documentation.

## 0.1.61 (2026-10-09)

- Build frontend assets with the current published UI Kit stylesheet.

## 0.1.60 (2026-10-08)

- test(smoke): recover complete paginated tool history and document continuation offsets (d8de5deee)
- fix(agents): retain existing checkpoint caps when deriving model limits (68fd62f79)
- fix: preserve native result bounds and refresh selected model limits (528dd0e0b)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Default module member requirements to platform Members (a05332552)
- Declare module access bundles and invalidate changed group sessions (602c31f9d)
- fix(http): retain published error library identities (ae7ddc9be)
- fix(agents): retain the published Markdown artifact default (30aacef61)
- Preserve concurrent Agent context decisions with revision checks (8bb9024f6)
- Document every tool combination with its selection state (0e4c6c24c)
- Execute registered API, transform, policy and picker test cases (e319c69c8)
- Declare artifact text fields and the existing workflow layout command (22c2e36a6)
- Restore retained trigger consolidation behavior through current modules (03eb36263)
- Require explicit content type for text artifacts (246114bf8)
- Detach only the named agent memory KB and document its binding (cd562b452)

## 0.1.56

Current published Hub version.
