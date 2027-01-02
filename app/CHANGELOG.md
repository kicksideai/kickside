# Changelog

## [0.2.127](https://github.com/kicksideai/kickside/compare/kickside-v0.2.126...kickside-v0.2.127) (2027-01-02)


### Features

* **app:** a profile page with tabs that modules can add to ([#1690](https://github.com/kicksideai/kickside/issues/1690)) ([dd3d538](https://github.com/kicksideai/kickside/commit/dd3d5382aefb4fa4d3bcab4b77d6a01c96ab24c6))

## [0.2.126](https://github.com/kicksideai/kickside/compare/kickside-v0.2.125...kickside-v0.2.126) (2027-01-01)


### Bug Fixes

* **app:** step details stay as long as their run ([#1697](https://github.com/kicksideai/kickside/issues/1697)) ([b82c048](https://github.com/kicksideai/kickside/commit/b82c04834372c1ef2b3809b674b3051450626389))

## [0.2.125](https://github.com/kicksideai/kickside/compare/kickside-v0.2.124...kickside-v0.2.125) (2026-12-31)


### Bug Fixes

* **app:** require Session 0.9.23, LLM 0.5.38 and Relay 0.3.24 ([#1691](https://github.com/kicksideai/kickside/issues/1691)) ([2ae4c72](https://github.com/kicksideai/kickside/commit/2ae4c72c032af7a4cd461ab4b40e45549b24b395))
* **app:** the configured chat start screen replaces the simple one when it loads late ([#1655](https://github.com/kicksideai/kickside/issues/1655)) ([99da2bb](https://github.com/kicksideai/kickside/commit/99da2bb9b3563db2ceeceee080ed273829bca91b))
* **models:** members reach local models and keys from the environment ([#1658](https://github.com/kicksideai/kickside/issues/1658)) ([c8b9cc9](https://github.com/kicksideai/kickside/commit/c8b9cc9936d5ff672251bcf9f6877a5ff1ce06ce))
* **ui:** keep the dialog's close button inside its header ([#1659](https://github.com/kicksideai/kickside/issues/1659)) ([c23f46f](https://github.com/kicksideai/kickside/commit/c23f46fc1af814e52a494637e0bee91d3dcc0246))

## [0.2.124](https://github.com/kicksideai/kickside/compare/kickside-v0.2.123...kickside-v0.2.124) (2026-12-30)


### Bug Fixes

* **ui:** matching fonts, dropdowns and labels in embedded forms ([#1654](https://github.com/kicksideai/kickside/issues/1654)) ([5d1d70e](https://github.com/kicksideai/kickside/commit/5d1d70ebdb8aee67a3c1625666621e7fdf99ba2c))
* **ui:** one look for every dialog and confirm window ([#1650](https://github.com/kicksideai/kickside/issues/1650)) ([b02cce0](https://github.com/kicksideai/kickside/commit/b02cce0bb1309da130c87fd9ec2544468adb4888))

## [0.2.123](https://github.com/kicksideai/kickside/compare/kickside-v0.2.122...kickside-v0.2.123) (2026-12-29)


### Bug Fixes

* **ui-kit,settings,transfer,first-run,app:** 2-col mobile settings rail grid, transfer atomicity & deleting filter, and dep floors ([#1635](https://github.com/kicksideai/kickside/issues/1635)) ([80adbdb](https://github.com/kicksideai/kickside/commit/80adbdbf5406d56f565cd438497429e183e83760))

## [0.2.122](https://github.com/kicksideai/kickside/compare/kickside-v0.2.121...kickside-v0.2.122) (2026-12-28)


### Features

* **retention:** harden defaults, add per-workflow run cap, admin Settings UI, SQLite reclaim, and docs ([#1632](https://github.com/kicksideai/kickside/issues/1632)) ([91736c0](https://github.com/kicksideai/kickside/commit/91736c00e73b4867ac07b27293b74094a21e4dde))


### Bug Fixes

* **app:** bump wippy/dataflow to 0.7.56 for commit payload stripping and SQLite reclaim ([#1633](https://github.com/kicksideai/kickside/issues/1633)) ([f58da75](https://github.com/kicksideai/kickside/commit/f58da75fc25ec1b5113a64c7d74905d73ffa4f14))
* **ui:** resolve static UI audit P1/P2 defects across shell and platform modules ([#1627](https://github.com/kicksideai/kickside/issues/1627)) ([43fe8b0](https://github.com/kicksideai/kickside/commit/43fe8b0a0b31e15a68402de0046a43cc7dedede0))

## [0.2.121](https://github.com/kicksideai/kickside/compare/kickside-v0.2.120...kickside-v0.2.121) (2026-12-27)


### Features

* **mcp,first-run,docs:** VS Code MCP setup, public documentation trait, initialize instructions, and call_tool ID/alias parity ([#1620](https://github.com/kicksideai/kickside/issues/1620)) ([2a1e7b0](https://github.com/kicksideai/kickside/commit/2a1e7b0e6a1ff8372b24a37fb574e42562bf5fe1))

## [0.2.120](https://github.com/kicksideai/kickside/compare/kickside-v0.2.119...kickside-v0.2.120) (2026-12-26)


### Bug Fixes

* **app:** match CSSOM-normalized rgba() Shiki punctuation inks for WCAG contrast ([#1611](https://github.com/kicksideai/kickside/issues/1611)) ([deac83b](https://github.com/kicksideai/kickside/commit/deac83b9dd0dc1541bfc800ae0d740920da69f89))

## [0.2.119](https://github.com/kicksideai/kickside/compare/kickside-v0.2.118...kickside-v0.2.119) (2026-12-26)


### Bug Fixes

* **app:** keep long chat names on one line with tooltips and fix chat contrast ([#1607](https://github.com/kicksideai/kickside/issues/1607)) ([0426ecc](https://github.com/kicksideai/kickside/commit/0426eccf99077397d9f52f546159fe4643456cb1))

## [0.2.118](https://github.com/kicksideai/kickside/compare/kickside-v0.2.117...kickside-v0.2.118) (2026-12-26)


### Bug Fixes

* **app:** use /api/v1 prefix and sync auto-registered components on mount ([#1604](https://github.com/kicksideai/kickside/issues/1604)) ([e321876](https://github.com/kicksideai/kickside/commit/e321876b1cabd31e4e9d2a4d6bdbb94387f00036))

## [0.2.117](https://github.com/kicksideai/kickside/compare/kickside-v0.2.116...kickside-v0.2.117) (2026-12-26)


### Bug Fixes

* **app:** sync auto-registered components after live module installs ([#1601](https://github.com/kicksideai/kickside/issues/1601)) ([42f8476](https://github.com/kicksideai/kickside/commit/42f84769f2a3b2886b6c115d94376670ec6c871f))

## [0.2.116](https://github.com/kicksideai/kickside/compare/kickside-v0.2.115...kickside-v0.2.116) (2026-12-26)


### Bug Fixes

* **app,platform:** bind explicit host requirements and redact HTTP 5xx API errors ([#1590](https://github.com/kicksideai/kickside/issues/1590)) ([4d61d07](https://github.com/kicksideai/kickside/commit/4d61d07b55fd33e8ecafe710775cc14f265397e0))
* **security:** narrow member runtime policies, harden webhook session scope, and redact 5xx errors ([#1591](https://github.com/kicksideai/kickside/issues/1591)) ([89b1e46](https://github.com/kicksideai/kickside/commit/89b1e46905af10b65db0b494d607a0e3ece1362e))

## [0.2.115](https://github.com/kicksideai/kickside/compare/kickside-v0.2.114...kickside-v0.2.115) (2026-12-25)


### Bug Fixes

* **app:** register host chrome Tabler icons via facade host_icon_sets ([#1582](https://github.com/kicksideai/kickside/issues/1582)) ([8b64f24](https://github.com/kicksideai/kickside/commit/8b64f240416f8a362c55c065a47d6405f7665639))
* **views:** move view.component props and events under meta ([#1583](https://github.com/kicksideai/kickside/issues/1583)) ([2a7d2e9](https://github.com/kicksideai/kickside/commit/2a7d2e904ba95bb16d3ff08f76923dd5be42b76c))

## [0.2.114](https://github.com/kicksideai/kickside/compare/kickside-v0.2.113...kickside-v0.2.114) (2026-12-25)


### Bug Fixes

* **app,sessions:** register host Tabler icons synchronously on boot for @iconify/vue and iconify-icon ([#1580](https://github.com/kicksideai/kickside/issues/1580)) ([ec37673](https://github.com/kicksideai/kickside/commit/ec37673f34143cffc2d37c5b2a99b9f700696166))
* **app:** return to the requested page after expired-session sign-in ([#1579](https://github.com/kicksideai/kickside/issues/1579)) ([9ef4577](https://github.com/kicksideai/kickside/commit/9ef4577d9ef075b97e4f8c376c3ccce6bb4be6b2))
* **app:** treat reverse-proxy 502/504 responses as connection lost ([#1571](https://github.com/kicksideai/kickside/issues/1571)) ([816b4c6](https://github.com/kicksideai/kickside/commit/816b4c6f8540b3081d7f7a7735a97b6d6295dc66))

## [0.2.113](https://github.com/kicksideai/kickside/compare/kickside-v0.2.112...kickside-v0.2.113) (2026-12-25)


### Features

* **connection:** offline kubernetes icon and advanced credential form UX ([#1557](https://github.com/kicksideai/kickside/issues/1557)) ([61c1346](https://github.com/kicksideai/kickside/commit/61c1346e1cc8d58d1f30df7c437ddf3bd7f6619c))
* **onboarding:** tighten comprehension, move showcase above fold, add dashboards, clean tags & empty state ([e422aee](https://github.com/kicksideai/kickside/commit/e422aeecfd06c3c20ed9c1cfcc9342f31b9b8fc5))
* **ui:** add admin-scoped Workspace Appearance agent trait, tools & MCP presets ([#1554](https://github.com/kicksideai/kickside/issues/1554)) ([e0f202a](https://github.com/kicksideai/kickside/commit/e0f202aece6e04392f804397d22de0a5d43d3456))


### Bug Fixes

* **app:** gate core host and storage boot via meta.depends_on for live updates ([#1565](https://github.com/kicksideai/kickside/issues/1565)) ([ff21108](https://github.com/kicksideai/kickside/commit/ff21108655c62b7c78b97d3d536bba32918c2c89))
* **app:** load @wippy-fe/proxy lazily inside ChatEmptyState ([a144ded](https://github.com/kicksideai/kickside/commit/a144ded850fcd32a033ce267ce17490a23b164b8))
* **plugin-template:** wire @kickside/ui-kit kx-tokens.css into starter UI ([#1544](https://github.com/kicksideai/kickside/issues/1544)) ([ee4274e](https://github.com/kicksideai/kickside/commit/ee4274e7d2e7bd3413b20226e3c5f788dacafea1))
* **ui:** agent editor, past runs, workflow errors and small icon buttons ([#1546](https://github.com/kicksideai/kickside/issues/1546)) ([fb72f43](https://github.com/kicksideai/kickside/commit/fb72f43d4b64b51af9fa41ba15a7b077c2306788))

## [0.2.112](https://github.com/kicksideai/kickside/compare/kickside-v0.2.111...kickside-v0.2.112) (2026-12-24)


### Features

* **app:** tool approvals from bots, channels and automations reach the owner's Inbox ([#1398](https://github.com/kicksideai/kickside/issues/1398)) ([e50b3cd](https://github.com/kicksideai/kickside/commit/e50b3cd784aa86479c8e466e06e3194f7d88131f))


### Bug Fixes

* **app,users:** gate app:db, app:processes, app:gateway, and web_server_check behind instance_check.service ([#1531](https://github.com/kicksideai/kickside/issues/1531)) ([fc3d8d3](https://github.com/kicksideai/kickside/commit/fc3d8d39a750f99af852108ed15518d126403789))

## [0.2.111](https://github.com/kicksideai/kickside/compare/kickside-v0.2.110...kickside-v0.2.111) (2026-12-24)


### Features

* **agents,connection:** capabilities that work with several providers ([#1456](https://github.com/kicksideai/kickside/issues/1456)) ([45ae061](https://github.com/kicksideai/kickside/commit/45ae0617850f3152bf0dccfe1cf9802a4544015f))
* **agents:** describe artifact components to the model and say when to use which form ([#1369](https://github.com/kicksideai/kickside/issues/1369)) ([cb20956](https://github.com/kicksideai/kickside/commit/cb2095607753d24e662d2fadd35a9204528f2411))
* **agents:** draw data charts from a chart spec in CreateArtifact ([#1368](https://github.com/kicksideai/kickside/issues/1368)) ([86d4913](https://github.com/kicksideai/kickside/commit/86d4913e1b4180d8a539463e726588498ba1317c))
* **agents:** every agent carries tool approval in its default mode ([#1360](https://github.com/kicksideai/kickside/issues/1360)) ([1fcef35](https://github.com/kicksideai/kickside/commit/1fcef3505b099c904e51e5194a23ce99c73da978))
* **app:** actualize documents and knowledge onboarding profiles for live collaborative editing ([#1497](https://github.com/kicksideai/kickside/issues/1497)) ([759841e](https://github.com/kicksideai/kickside/commit/759841ea429fb7f9b29b614eb85359b593ede5ce))
* **app:** include kickside/work-admin in the Work onboarding profile ([#1508](https://github.com/kicksideai/kickside/issues/1508)) ([8c4187b](https://github.com/kicksideai/kickside/commit/8c4187b022a65d32febfdaf3332475df153cf2e2))
* **uploads:** persist uploads, artifacts, and component assets to S3 when storage_s3 is configured ([#1519](https://github.com/kicksideai/kickside/issues/1519)) ([af7a5d5](https://github.com/kicksideai/kickside/commit/af7a5d59d5d7e2171bbf114ec2eafe0bfc4e873a))
* **workflows:** implement kickside.data:readable over published workflow outputs ([#1523](https://github.com/kicksideai/kickside/issues/1523)) ([2092f57](https://github.com/kicksideai/kickside/commit/2092f570de613ade853313e072abbd2c0a9b6ee3))


### Bug Fixes

* **app:** lock the hub that reports readiness, and start the application from its lock in CI ([#1454](https://github.com/kicksideai/kickside/issues/1454)) ([d2c4350](https://github.com/kicksideai/kickside/commit/d2c43500df1e778021f28c2ba7c122ee281fd589))
* **cluster:** cluster-mode failover hardening, pg cache/scope sync, EVENTUAL policies, and --profile cluster ([#1513](https://github.com/kicksideai/kickside/issues/1513)) ([722f87b](https://github.com/kicksideai/kickside/commit/722f87bf715740ba6c061e06590eea6b9db5ce75))
* **platform,app:** remove hardcoded host placeholders and bind explicit host defaults ([ee525e0](https://github.com/kicksideai/kickside/commit/ee525e0949f01d164c6152643ca7ccb6c112bf43))
* **ui:** the branding form's error box follows the theme ([#1455](https://github.com/kicksideai/kickside/issues/1455)) ([924ea5e](https://github.com/kicksideai/kickside/commit/924ea5eb638ce39f81682b3149815247fe8904d1))
* **users,app:** close account dialog on Escape and verify release pack & nav popup ([#1494](https://github.com/kicksideai/kickside/issues/1494)) ([4bca175](https://github.com/kicksideai/kickside/commit/4bca175232a4d55353b7ca9bbcd0e9a860bf5fbf))
* **workflows:** a run that waits for a person holds no run slot and closes its reviews when it ends ([#1473](https://github.com/kicksideai/kickside/issues/1473)) ([966eadc](https://github.com/kicksideai/kickside/commit/966eadc5ee273c506cbe93c5aa680f9e73a1db7f))

## [0.2.110](https://github.com/kicksideai/kickside/compare/kickside-v0.2.109...kickside-v0.2.110) (2026-12-22)


### Bug Fixes

* **hub,security,ui:** focus outlines follow the shared design ([#1443](https://github.com/kicksideai/kickside/issues/1443)) ([7119d3a](https://github.com/kicksideai/kickside/commit/7119d3a460eb6a2af3a84701b27692cc77e206d7))
* **ui-kit,jobs,security,ui,widgets:** dialogs close with Escape, settings scroll on phones and show Background jobs ([#1459](https://github.com/kicksideai/kickside/issues/1459)) ([b941c05](https://github.com/kicksideai/kickside/commit/b941c05246064bddd67d287fae460f8b8631bd3f))
* **workflows:** a synchronous run shows as running while its caller waits ([#1464](https://github.com/kicksideai/kickside/issues/1464)) ([6c59624](https://github.com/kicksideai/kickside/commit/6c596240aad8f1a402d9f51076b89d793e4651fd))

## [0.2.109](https://github.com/kicksideai/kickside/compare/kickside-v0.2.108...kickside-v0.2.109) (2026-12-21)


### Features

* **hub:** Modules is a compact list on a phone; the System header takes one row ([#1386](https://github.com/kicksideai/kickside/issues/1386)) ([aa704aa](https://github.com/kicksideai/kickside/commit/aa704aac3bb6dbdde0ad2b9b5662822948eec579))
* **security:** owning modules publish a consumer group for their runtime policies ([#1363](https://github.com/kicksideai/kickside/issues/1363)) ([a5d1805](https://github.com/kicksideai/kickside/commit/a5d1805e0b561c0d32fc0f84f63845267a6778e7))


### Bug Fixes

* **agents:** creation readiness answers whether a person can create an agent that answers now ([#1375](https://github.com/kicksideai/kickside/issues/1375)) ([6a21694](https://github.com/kicksideai/kickside/commit/6a216948610a6ef181214d75ef0d4a9361967ec3))
* **app:** a click on the knob of a switch works ([#1407](https://github.com/kicksideai/kickside/issues/1407)) ([fc57f9b](https://github.com/kicksideai/kickside/commit/fc57f9be0fac308a825d4ebfe5ae464f8b014c3e))
* **app:** an SVG drawing scales down to its chat message on a narrow screen ([#1413](https://github.com/kicksideai/kickside/issues/1413)) ([86fc5a4](https://github.com/kicksideai/kickside/commit/86fc5a42cd812479c41740c09ce5377686d88d84))
* **ui:** cut text shows in full, lists and headers fit a phone ([#1414](https://github.com/kicksideai/kickside/issues/1414)) ([227a6fa](https://github.com/kicksideai/kickside/commit/227a6fa89c90c529fbc811d9fc9c39d236cdb08f))
* **users,automation:** show the selected run-as account and dim disabled buttons ([#1419](https://github.com/kicksideai/kickside/issues/1419)) ([a19c033](https://github.com/kicksideai/kickside/commit/a19c033e3ca87e525f3d98a8c0f665eba80d5c1f))

## [0.2.108](https://github.com/kicksideai/kickside/compare/kickside-v0.2.107...kickside-v0.2.108) (2026-12-21)


### Bug Fixes

* modules declare the migration version their services wait with ([#1408](https://github.com/kicksideai/kickside/issues/1408)) ([56ab186](https://github.com/kicksideai/kickside/commit/56ab18673d71c470a9935ae6df7024c419aaad34))

## [0.2.107](https://github.com/kicksideai/kickside/compare/kickside-v0.2.106...kickside-v0.2.107) (2026-12-21)


### Bug Fixes

* **agents:** agents created with other capabilities keep the default ones ([#1379](https://github.com/kicksideai/kickside/issues/1379)) ([f310d60](https://github.com/kicksideai/kickside/commit/f310d600f1da4abed949b599d5929b93e0017d72))
* **app:** lock the modules released since 0.2.105 and ui-kit 1.8.1 ([#1392](https://github.com/kicksideai/kickside/issues/1392)) ([56a0330](https://github.com/kicksideai/kickside/commit/56a0330bed3995b2f21c7c4b06292044f3be41f9))
* **app:** the application frontend locks ui-kit 1.8.1 like its build input ([#1401](https://github.com/kicksideai/kickside/issues/1401)) ([0901c6d](https://github.com/kicksideai/kickside/commit/0901c6d9d6948f1e1d81c4500ec90831558876ba))
* **first-run, hub, ui:** setup leaves no navigation entry, can be skipped and removes itself ([#1381](https://github.com/kicksideai/kickside/issues/1381)) ([4878d45](https://github.com/kicksideai/kickside/commit/4878d45a0ef6ad2fa52ba4536e41b81ec118638e))
* **sessions, first-run, models, app:** Start chat keeps a click during a refresh; setup steps fit a phone ([#1389](https://github.com/kicksideai/kickside/issues/1389)) ([ef605e5](https://github.com/kicksideai/kickside/commit/ef605e5d1d9eb0950538af5dd808787326e315aa))
* **ui:** long agent and model names stay on one line, and chat Markdown reads as a document ([#1380](https://github.com/kicksideai/kickside/issues/1380)) ([6f1a119](https://github.com/kicksideai/kickside/commit/6f1a1197e235fc8f71bf55cca3b6ce4fb8199bad))

## [0.2.106](https://github.com/kicksideai/kickside/compare/kickside-v0.2.105...kickside-v0.2.106) (2026-12-21)


### Bug Fixes

* **app:** keep viewBox on SVG charts in the chat ([#1362](https://github.com/kicksideai/kickside/issues/1362)) ([3f15856](https://github.com/kicksideai/kickside/commit/3f15856cc9c4ddfdaf03959bf884989e1cfe113a))
* **app:** lock Keeper 0.5.132 ([#1351](https://github.com/kicksideai/kickside/issues/1351)) ([6285f76](https://github.com/kicksideai/kickside/commit/6285f766abc4c63cc89af3de031e586bf4a43185))
* **app:** lock Keeper 0.5.133 ([#1356](https://github.com/kicksideai/kickside/issues/1356)) ([3de8789](https://github.com/kicksideai/kickside/commit/3de8789201547dfb39da1a2fbd69bdb234f31db7))
* **app:** refresh the lock to the modules released since 0.2.104 ([#1347](https://github.com/kicksideai/kickside/issues/1347)) ([dc7f1d6](https://github.com/kicksideai/kickside/commit/dc7f1d687d5433dd58d3ab24fe6e3bcfa8e7cff9))
* **app:** secondary text buttons take the muted text colour ([#1371](https://github.com/kicksideai/kickside/issues/1371)) ([4844046](https://github.com/kicksideai/kickside/commit/4844046191b28489e312b0a485a258f1fb4c3855))
* **app:** Sign out revokes the session on the server ([#1335](https://github.com/kicksideai/kickside/issues/1335)) ([c1e5d12](https://github.com/kicksideai/kickside/commit/c1e5d127c98a6079f67290e89bb0de81cd766ef7))
* **app:** the light danger colour carries white text at 4.5:1 ([#1324](https://github.com/kicksideai/kickside/issues/1324)) ([c8dc17c](https://github.com/kicksideai/kickside/commit/c8dc17c3363216c406ae55a39a1f02b3475c00f6))
* **app:** the light warn Tag reads at 4.5:1 ([#1349](https://github.com/kicksideai/kickside/issues/1349)) ([a713341](https://github.com/kicksideai/kickside/commit/a7133411fc9f39354952e6547cc4ed7c1f382c3b))
* **component:** a component's delete takes the children it owns ([#1341](https://github.com/kicksideai/kickside/issues/1341)) ([87aab8b](https://github.com/kicksideai/kickside/commit/87aab8b74b4d45563b2adac62992d66c28a84175))
* **ui:** phone shell top bar, surface header phone layout, faint text contrast ([#1336](https://github.com/kicksideai/kickside/issues/1336)) ([894b05d](https://github.com/kicksideai/kickside/commit/894b05d1f0b018835d113a1ecf32c369de5e8a34))
* **ui:** quiet text reads at 4.5:1 on every surface ([#1359](https://github.com/kicksideai/kickside/issues/1359)) ([6af1840](https://github.com/kicksideai/kickside/commit/6af1840c8f7732b218aa3caeff7b3468fb4b4bb3))
* **ui:** sm shell layout for phones ([#1320](https://github.com/kicksideai/kickside/issues/1320)) ([cbfda29](https://github.com/kicksideai/kickside/commit/cbfda29c8f1a1b25c2a2dd0a33fa57bc7cea1edf))

## [0.2.105](https://github.com/kicksideai/kickside/compare/kickside-v0.2.104...kickside-v0.2.105) (2026-12-20)


### Bug Fixes

* **app:** lock Keeper 0.5.131 ([#1321](https://github.com/kicksideai/kickside/issues/1321)) ([a814901](https://github.com/kicksideai/kickside/commit/a814901687d46732a5b3b021b34757c440513ee7))

## [0.2.104](https://github.com/kicksideai/kickside/compare/kickside-v0.2.103...kickside-v0.2.104) (2026-12-19)


### Bug Fixes

* **platform:** services attach the migration caller policy and wait for slow migrations ([#1319](https://github.com/kicksideai/kickside/issues/1319)) ([ebd49ae](https://github.com/kicksideai/kickside/commit/ebd49ae225d4879d4b8dd248ac615d0d406c3edd))
* **ui:** success ink on a success tint reaches 4.5:1 ([#1316](https://github.com/kicksideai/kickside/issues/1316)) ([47c9aac](https://github.com/kicksideai/kickside/commit/47c9aac511a094939c4b346dc6a0b8ff0b5820b5))

## [0.2.103](https://github.com/kicksideai/kickside/compare/kickside-v0.2.102...kickside-v0.2.103) (2026-12-19)


### Features

* **app:** add silent start profile that stops log streaming to the event bus ([#1294](https://github.com/kicksideai/kickside/issues/1294)) ([d5f2d69](https://github.com/kicksideai/kickside/commit/d5f2d69f26066c92f4aaf20d11cef03616a8cec4))


### Bug Fixes

* **app:** declare the sm shell layout so narrow widths use it instead of a derived one ([#1269](https://github.com/kicksideai/kickside/issues/1269)) ([9c35555](https://github.com/kicksideai/kickside/commit/9c35555b432e2c0b5ea371a5b0813399bafda0f5))
* **app:** hold a new chat until its configured start screen attaches ([#1254](https://github.com/kicksideai/kickside/issues/1254)) ([345159a](https://github.com/kicksideai/kickside/commit/345159a706c38587f422e4eb786c033e4509dcd6))
* **app:** refresh the lock to migration 0.3.28 ([#1313](https://github.com/kicksideai/kickside/issues/1313)) ([55a0e8b](https://github.com/kicksideai/kickside/commit/55a0e8ba4a1fd9ab09693557587adad2b622fdb2))
* **app:** refresh the lock to session 0.9.4 ([#1312](https://github.com/kicksideai/kickside/issues/1312)) ([2445405](https://github.com/kicksideai/kickside/commit/2445405f715d15ca60f16f1b2616b4ca4f45585a))
* **app:** refresh the lock to the released framework modules ([#1309](https://github.com/kicksideai/kickside/issues/1309)) ([840d2fa](https://github.com/kicksideai/kickside/commit/840d2fa62df399b1c06b4954ab104e99d9c0bd0e))
* **users:** one startup banner that waits for the web server ([#1276](https://github.com/kicksideai/kickside/issues/1276)) ([65f4912](https://github.com/kicksideai/kickside/commit/65f4912e1ce426e3d0d127df54de0fa9188c5238))

## [0.2.102](https://github.com/kicksideai/kickside/compare/kickside-v0.2.101...kickside-v0.2.102) (2026-12-17)


### Bug Fixes

* **app:** lock the released Agents, Automation, Connection, Inbox, Knowledge, Models, Security, Sessions, UI and Widgets versions ([#1257](https://github.com/kicksideai/kickside/issues/1257)) ([b77dcc3](https://github.com/kicksideai/kickside/commit/b77dcc3454ba5428d91640ae3e716ee15d44b92d))

## [0.2.101](https://github.com/kicksideai/kickside/compare/kickside-v0.2.100...kickside-v0.2.101) (2026-12-17)


### Bug Fixes

* **app:** lock the released Sessions and UI versions ([#1245](https://github.com/kicksideai/kickside/issues/1245)) ([dd6afca](https://github.com/kicksideai/kickside/commit/dd6afca7de972d328a68d2cdf0d94133b4659adb))

## [0.2.100](https://github.com/kicksideai/kickside/compare/kickside-v0.2.99...kickside-v0.2.100) (2026-12-17)


### Features

* **app:** one Chat entry and a menu that collapses in place ([#1243](https://github.com/kicksideai/kickside/issues/1243)) ([e72b3cf](https://github.com/kicksideai/kickside/commit/e72b3cf78cb61a2fa8da8b11e779186383b670c9))

## [0.2.99](https://github.com/kicksideai/kickside/compare/kickside-v0.2.98...kickside-v0.2.99) (2026-12-17)


### Bug Fixes

* **app:** lock the released Agents, Knowledge, Memory and Users versions ([#1241](https://github.com/kicksideai/kickside/issues/1241)) ([9d78c21](https://github.com/kicksideai/kickside/commit/9d78c21fbb5218591e84d1a752790d80d1612657))

## [0.2.98](https://github.com/kicksideai/kickside/compare/kickside-v0.2.97...kickside-v0.2.98) (2026-12-17)


### Bug Fixes

* **app:** lock the released module versions ([#1231](https://github.com/kicksideai/kickside/issues/1231)) ([c4ae628](https://github.com/kicksideai/kickside/commit/c4ae628fd59ff3e3ad8a1043fbf9cc7be622dcc0))

## [0.2.97](https://github.com/kicksideai/kickside/compare/kickside-v0.2.96...kickside-v0.2.97) (2026-12-17)


### Bug Fixes

* **mcp:** send visitors without a valid session to sign-in and back to the approval page ([#1234](https://github.com/kicksideai/kickside/issues/1234)) ([7e858fe](https://github.com/kicksideai/kickside/commit/7e858fee344eae508e961cedc5401da216902d27))

## [0.2.96](https://github.com/kicksideai/kickside/compare/kickside-v0.2.95...kickside-v0.2.96) (2026-12-15)


### Bug Fixes

* **app:** require the module releases the app depends on ([#1221](https://github.com/kicksideai/kickside/issues/1221)) ([eb3cb73](https://github.com/kicksideai/kickside/commit/eb3cb7387833cb246494022911d5ad3d03416a4b))

## [0.2.95](https://github.com/kicksideai/kickside/compare/kickside-v0.2.94...kickside-v0.2.95) (2026-12-14)


### Bug Fixes

* **app:** lock Keeper 0.5.126 and the latest platform modules ([#1211](https://github.com/kicksideai/kickside/issues/1211)) ([c2347ab](https://github.com/kicksideai/kickside/commit/c2347ab6a69cc82af15f88bf7317420f2bf8f057))

## [0.2.94](https://github.com/kicksideai/kickside/compare/kickside-v0.2.93...kickside-v0.2.94) (2026-12-14)


### Bug Fixes

* explain missing knowledge models and restore the dashboard URL ([#1207](https://github.com/kicksideai/kickside/issues/1207)) ([dbd94b4](https://github.com/kicksideai/kickside/commit/dbd94b4e085a1f9f01a012114f205446b71eefe8))
* install first-run only while workspace setup is open ([#1208](https://github.com/kicksideai/kickside/issues/1208)) ([d5e297b](https://github.com/kicksideai/kickside/commit/d5e297b83379434121a90468d4eddeac80d14666))

## [0.2.93](https://github.com/kicksideai/kickside/compare/kickside-v0.2.92...kickside-v0.2.93) (2026-12-14)


### Bug Fixes

* **app:** lock the platform modules released today ([#1205](https://github.com/kicksideai/kickside/issues/1205)) ([4817291](https://github.com/kicksideai/kickside/commit/481729105f89d685192f1876eaf222237b3069f1))

## [0.2.92](https://github.com/kicksideai/kickside/compare/kickside-v0.2.91...kickside-v0.2.92) (2026-12-13)


### Bug Fixes

* persist and harden first-run setup state ([#1201](https://github.com/kicksideai/kickside/issues/1201)) ([a0fe82b](https://github.com/kicksideai/kickside/commit/a0fe82b578c090abb8d626c21114819373471adf))

## [0.2.91](https://github.com/kicksideai/kickside/compare/kickside-v0.2.90...kickside-v0.2.91) (2026-12-13)


### Bug Fixes

* **app:** lock the released Users and first-run setup fixes ([#1195](https://github.com/kicksideai/kickside/issues/1195)) ([68619ce](https://github.com/kicksideai/kickside/commit/68619cebf1e79cb717bead807c44d49ae8de9967))

## [0.2.90](https://github.com/kicksideai/kickside/compare/kickside-v0.2.89...kickside-v0.2.90) (2026-12-13)


### Bug Fixes

* **app:** lock the released Users and first-run setup fixes ([#1191](https://github.com/kicksideai/kickside/issues/1191)) ([fa5c460](https://github.com/kicksideai/kickside/commit/fa5c4604d0c286f6fa135e7321bd85a2ac04c062))

## [0.2.89](https://github.com/kicksideai/kickside/compare/kickside-v0.2.88...kickside-v0.2.89) (2026-12-12)


### Bug Fixes

* **users:** clear obsolete bootstrap claims on upgrade ([#1188](https://github.com/kicksideai/kickside/issues/1188)) ([2d1d9c9](https://github.com/kicksideai/kickside/commit/2d1d9c957c9b6cbac6c59f24646c534272179992))

## [0.2.88](https://github.com/kicksideai/kickside/compare/kickside-v0.2.87...kickside-v0.2.88) (2026-12-12)


### Bug Fixes

* **app:** adopt Session 0.9.3, agent 0.5.19 and llm 0.5.32 ([#1171](https://github.com/kicksideai/kickside/issues/1171)) ([3a16cf2](https://github.com/kicksideai/kickside/commit/3a16cf266a67e20267c6ff5259e4fc4205624633))
* **app:** lock first-run and the released platform modules ([#1185](https://github.com/kicksideai/kickside/issues/1185)) ([4d2a3b7](https://github.com/kicksideai/kickside/commit/4d2a3b7955b75968dc99c8eb18c7d128b50c9d3f))
* **onboarding:** drop install parameters Mail and Work no longer declare ([#1187](https://github.com/kicksideai/kickside/issues/1187)) ([d1fde74](https://github.com/kicksideai/kickside/commit/d1fde74cd033dfa1481a480f75a426978339e1f5))

## [0.2.87](https://github.com/kicksideai/kickside/compare/kickside-v0.2.86...kickside-v0.2.87) (2026-12-12)


### Features

* **app:** set up a fresh installation through first-run ([#1184](https://github.com/kicksideai/kickside/issues/1184)) ([bca492b](https://github.com/kicksideai/kickside/commit/bca492baff530fb2d293c1d48b27b48809c83452))
* **hub:** reorganize the setup Modules step into offers ([#1183](https://github.com/kicksideai/kickside/issues/1183)) ([5408db1](https://github.com/kicksideai/kickside/commit/5408db13c317ceeb3f6ea5f98e200e56b0fc1c69))
* one-page first-run setup from the account to the workspace ([#1146](https://github.com/kicksideai/kickside/issues/1146)) ([fbab783](https://github.com/kicksideai/kickside/commit/fbab783ff520ac913bbb2b3cb7bd990f017c6f39))
* refresh public onboarding bundles and gate Self Reflection ([#1181](https://github.com/kicksideai/kickside/issues/1181)) ([b8827ba](https://github.com/kicksideai/kickside/commit/b8827ba367a61ceffa3a0de60046013caa00f0e7))


### Bug Fixes

* **app:** remove the Landing Pages onboarding bundle ([#1180](https://github.com/kicksideai/kickside/issues/1180)) ([959f673](https://github.com/kicksideai/kickside/commit/959f673ae046219d8bb21ee45dc70a1dd8862a96))
* deny private egress from public URL fetchers ([#1166](https://github.com/kicksideai/kickside/issues/1166)) ([42c8994](https://github.com/kicksideai/kickside/commit/42c899471428966c3156e5a45899955c7f064e94))
* keep credentials out of platform reports and model snapshots ([#1169](https://github.com/kicksideai/kickside/issues/1169)) ([3d65017](https://github.com/kicksideai/kickside/commit/3d6501756558f8c88d3b3a300134da2643fe9342))

## [0.2.86](https://github.com/kicksideai/kickside/compare/kickside-v0.2.85...kickside-v0.2.86) (2026-12-10)


### Bug Fixes

* **login:** show the password form when the handoff answers before the page loads ([0290806](https://github.com/kicksideai/kickside/commit/0290806683bc862eb2222703cd3df9c24c2eb5da))
* **login:** show the password form when the handoff answers before the page loads ([b8f9bf9](https://github.com/kicksideai/kickside/commit/b8f9bf931eda3cde8c4dc1a8dc36eddfe52b54a6))

## [0.2.85](https://github.com/kicksideai/kickside/compare/kickside-v0.2.84...kickside-v0.2.85) (2026-12-10)


### Features

* **users:** ask for a new password after a handoff sign-in ([4881d3f](https://github.com/kicksideai/kickside/commit/4881d3f644262493cdaa93278d6641329f31f940))
* **users:** ask for a new password after a handoff sign-in ([3e9c782](https://github.com/kicksideai/kickside/commit/3e9c7829f5f37a1c2e14885083781cca8d5bf758))


### Bug Fixes

* **app:** adopt Session 0.9.0 with full tool details ([#1136](https://github.com/kicksideai/kickside/issues/1136)) ([62e2b7b](https://github.com/kicksideai/kickside/commit/62e2b7bda71c5ecd69bdcb87110ead568efcd6c7))

## [0.2.84](https://github.com/kicksideai/kickside/compare/kickside-v0.2.83...kickside-v0.2.84) (2026-12-09)


### Bug Fixes

* **license:** drop the trademark-policy references; point About at LICENSE.md ([#1104](https://github.com/kicksideai/kickside/issues/1104)) ([9900cb1](https://github.com/kicksideai/kickside/commit/9900cb1fad61b3c34e599184633a2b24081f7d5f))

## [0.2.83](https://github.com/kicksideai/kickside/compare/kickside-v0.2.82...kickside-v0.2.83) (2026-12-08)


### Bug Fixes

* **app:** point the connected apps profile to the env store ([#1101](https://github.com/kicksideai/kickside/issues/1101)) ([d13023d](https://github.com/kicksideai/kickside/commit/d13023d83c7b115bd6fd82573e2f9fbe60c13d92))

## [0.2.82](https://github.com/kicksideai/kickside/compare/kickside-v0.2.81...kickside-v0.2.82) (2026-12-08)


### Bug Fixes

* remove deprecated catch_up_projection ([#1116](https://github.com/kicksideai/kickside/issues/1116)) ([e62a5c0](https://github.com/kicksideai/kickside/commit/e62a5c086d1d64eed09b2947686e59699e6f9c8f))

## [0.2.81](https://github.com/kicksideai/kickside/compare/kickside-v0.2.80...kickside-v0.2.81) (2026-12-08)


### Bug Fixes

* **security:** group role permissions by module and show role holders and grants ([#1099](https://github.com/kicksideai/kickside/issues/1099)) ([ddab448](https://github.com/kicksideai/kickside/commit/ddab44813bfffd6fc436ed2860b6009b34d1795d))

## [0.2.80](https://github.com/kicksideai/kickside/compare/kickside-v0.2.79...kickside-v0.2.80) (2026-12-07)


### Bug Fixes

* keep durable workloads independent of setup credentials ([#1100](https://github.com/kicksideai/kickside/issues/1100)) ([dd0852f](https://github.com/kicksideai/kickside/commit/dd0852f9eb29a53536c5d997b9a0913e60781def))

## [0.2.79](https://github.com/kicksideai/kickside/compare/kickside-v0.2.78...kickside-v0.2.79) (2026-12-07)


### Features

* **app:** journey cards in the onboarding profiles ([#1088](https://github.com/kicksideai/kickside/issues/1088)) ([fe78016](https://github.com/kicksideai/kickside/commit/fe780164778554a0cadebda2c6a6cd17ad85cdb0))


### Bug Fixes

* **core:** cover the observed thread head through one waiter path ([#1090](https://github.com/kicksideai/kickside/issues/1090)) ([fffb7a6](https://github.com/kicksideai/kickside/commit/fffb7a6cee94e32785d8435578e2d1dbef23fbe2))

## [0.2.78](https://github.com/kicksideai/kickside/compare/kickside-v0.2.77...kickside-v0.2.78) (2026-12-07)


### Bug Fixes

* **app:** expire unowned Dataflows after 30 days ([#1087](https://github.com/kicksideai/kickside/issues/1087)) ([4de99f8](https://github.com/kicksideai/kickside/commit/4de99f84321da95a8c7835660862e4424c174117))

## [0.2.77](https://github.com/kicksideai/kickside/compare/kickside-v0.2.76...kickside-v0.2.77) (2026-12-07)


### Bug Fixes

* **workflows:** drain expired unlinked runs and publish totals efficiently ([#1084](https://github.com/kicksideai/kickside/issues/1084)) ([065e577](https://github.com/kicksideai/kickside/commit/065e577e945ddf816ebb4e55b51730841cea468f))

## [0.2.76](https://github.com/kicksideai/kickside/compare/kickside-v0.2.75...kickside-v0.2.76) (2026-12-06)


### Bug Fixes

* **core:** remove the superseded thread freshness methods ([ce393b1](https://github.com/kicksideai/kickside/commit/ce393b14a281413e5c981de948e778127e35105e))

## [0.2.75](https://github.com/kicksideai/kickside/compare/kickside-v0.2.74...kickside-v0.2.75) (2026-12-05)


### Bug Fixes

* **core:** add durable thread projection freshness tokens ([#1053](https://github.com/kicksideai/kickside/issues/1053)) ([46f7ff4](https://github.com/kicksideai/kickside/commit/46f7ff4b257bec4f7dcc721d1c5158c241f53c92))
* **settings:** preserve explicit selector fields on upgrade ([#1058](https://github.com/kicksideai/kickside/issues/1058)) ([e64804f](https://github.com/kicksideai/kickside/commit/e64804fedb7021c9d2cdd27e1b5f4122b0060b2d))
* **settings:** show editors only when their declared endpoint is accessible ([#1062](https://github.com/kicksideai/kickside/issues/1062)) ([35fed38](https://github.com/kicksideai/kickside/commit/35fed383339ea5d2e0c012c4e54426be0d50d318))

## [0.2.74](https://github.com/kicksideai/kickside/compare/kickside-v0.2.73...kickside-v0.2.74) (2026-12-05)


### Bug Fixes

* **settings:** scope registry claims for composite settings ([#1052](https://github.com/kicksideai/kickside/issues/1052)) ([f6df5e6](https://github.com/kicksideai/kickside/commit/f6df5e66bf411d9b2bda57c12a685ba10fe9329b))

## [0.2.73](https://github.com/kicksideai/kickside/compare/kickside-v0.2.72...kickside-v0.2.73) (2026-12-04)


### Features

* **settings:** claim plugin namespaces through registry selectors ([#1046](https://github.com/kicksideai/kickside/issues/1046)) ([47f207f](https://github.com/kicksideai/kickside/commit/47f207fff4f55755f4f7228692f142f20f696955))

## [0.2.72](https://github.com/kicksideai/kickside/compare/kickside-v0.2.71...kickside-v0.2.72) (2026-12-04)


### Bug Fixes

* **core:** check compound subject expectations on thread append ([#1045](https://github.com/kicksideai/kickside/issues/1045)) ([5473b3f](https://github.com/kicksideai/kickside/commit/5473b3f0d61fba2361c44a28f2f4436cd76246cb))

## [0.2.71](https://github.com/kicksideai/kickside/compare/kickside-v0.2.70...kickside-v0.2.71) (2026-12-04)


### Bug Fixes

* **core:** expose authorized projection positions and subject versions ([#1041](https://github.com/kicksideai/kickside/issues/1041)) ([fa75c72](https://github.com/kicksideai/kickside/commit/fa75c728fd64f76c7749856f5506aac9b0d7954c))

## [0.2.70](https://github.com/kicksideai/kickside/compare/kickside-v0.2.69...kickside-v0.2.70) (2026-12-03)


### Bug Fixes

* **app:** allow the verified Web Host 1.0.74 login stylesheet ([#1036](https://github.com/kicksideai/kickside/issues/1036)) ([c109cbd](https://github.com/kicksideai/kickside/commit/c109cbde25d8d3a4f7c400740095ad52f35bd4cc))

## [0.2.69](https://github.com/kicksideai/kickside/compare/kickside-v0.2.68...kickside-v0.2.69) (2026-12-03)


### Bug Fixes

* **deps:** update agent-onboarding to 0.1.16 ([#1034](https://github.com/kicksideai/kickside/issues/1034)) ([0f78d4b](https://github.com/kicksideai/kickside/commit/0f78d4b1254d6d8b10aab0d1e237b5e4c7fef927))

## [0.2.68](https://github.com/kicksideai/kickside/compare/kickside-v0.2.67...kickside-v0.2.68) (2026-12-03)


### Bug Fixes

* **build:** restore Docker dependency validation ([#1021](https://github.com/kicksideai/kickside/issues/1021)) ([e666c74](https://github.com/kicksideai/kickside/commit/e666c740176b13b0f9aee5d2ee0aab22ec61646e))

## [0.2.67](https://github.com/kicksideai/kickside/compare/kickside-v0.2.66...kickside-v0.2.67) (2026-11-28)


### Features

* add signup handoff, first-boot modules and opt-in generation checks ([#978](https://github.com/kicksideai/kickside/issues/978)) ([34b1159](https://github.com/kicksideai/kickside/commit/34b115990df4bd9c37770a0b4c6df1f730fc8a2c))

## [0.2.66](https://github.com/kicksideai/kickside/compare/kickside-v0.2.65...kickside-v0.2.66) (2026-11-28)


### Features

* connect accounts from the chat; nav fan-out, surface base-path and shell link fixes ([#998](https://github.com/kicksideai/kickside/issues/998)) ([ae4a7df](https://github.com/kicksideai/kickside/commit/ae4a7df5ee8fdc77a93d88b1d3834c9599d008ce))


### Bug Fixes

* **app:** restore locked boot and correct foundation regressions ([#1004](https://github.com/kicksideai/kickside/issues/1004)) ([5186e31](https://github.com/kicksideai/kickside/commit/5186e3128bac9e920e168c93e7a3110fe57541fa))
* **widgets:** restore catalog routing and theme tokens ([#999](https://github.com/kicksideai/kickside/issues/999)) ([a2bf952](https://github.com/kicksideai/kickside/commit/a2bf95249ffd97d0db94051a155afcd221d3923f))

## [0.2.65](https://github.com/kicksideai/kickside/compare/kickside-v0.2.64...kickside-v0.2.65) (2026-11-26)


### Bug Fixes

* **agents:** distinguish lookup failures while preserving missing-agent responses ([#955](https://github.com/kicksideai/kickside/issues/955)) ([ef14039](https://github.com/kicksideai/kickside/commit/ef140393853559e5599f02226d632f515437fb0a))

## [0.2.64](https://github.com/kicksideai/kickside/compare/kickside-v0.2.63...kickside-v0.2.64) (2026-11-25)


### Bug Fixes

* **frontend:** adopt Web Host 1.0.70 and mount readiness ([#537](https://github.com/kicksideai/kickside/issues/537)) ([5d36990](https://github.com/kicksideai/kickside/commit/5d369902003a72720e2008663a2a798e595fc0a2))

## [0.2.63](https://github.com/kicksideai/kickside/compare/kickside-v0.2.62...kickside-v0.2.63) (2026-11-24)


### Bug Fixes

* **frontend:** preserve modal and resource card keyboard access ([#962](https://github.com/kicksideai/kickside/issues/962)) ([a7267f6](https://github.com/kicksideai/kickside/commit/a7267f61db4d6f4598b25631810c1438f68a5361))
* **jobs:** commit run history with job outcomes and notify owners ([#956](https://github.com/kicksideai/kickside/issues/956)) ([a0c6c5c](https://github.com/kicksideai/kickside/commit/a0c6c5c73552d6bf0a07ef5e5f4aee6af377721b))

## [0.2.62](https://github.com/kicksideai/kickside/compare/kickside-v0.2.61...kickside-v0.2.62) (2026-11-22)


### Bug Fixes

* **app:** require the shared plugin schema resolver ([#939](https://github.com/kicksideai/kickside/issues/939)) ([138a227](https://github.com/kicksideai/kickside/commit/138a227d839405bcbc16236b26e694929352acef))

## [0.2.61](https://github.com/kicksideai/kickside/compare/kickside-v0.2.60...kickside-v0.2.61) (2026-11-22)


### Bug Fixes

* **app:** update the delivery runtime dependency ([#931](https://github.com/kicksideai/kickside/issues/931)) ([a8277bd](https://github.com/kicksideai/kickside/commit/a8277bd8cf32a161c70133d650c0cd5cdf087f33))

## [0.2.60](https://github.com/kicksideai/kickside/compare/kickside-v0.2.59...kickside-v0.2.60) (2026-11-22)


### Bug Fixes

* **app:** use one System dirty-state event ([#921](https://github.com/kicksideai/kickside/issues/921)) ([61c5260](https://github.com/kicksideai/kickside/commit/61c52606d459470414bd74f117e55c79932cdb07))
* **models:** preserve route options in the plain chat provider ([#916](https://github.com/kicksideai/kickside/issues/916)) ([3be9b20](https://github.com/kicksideai/kickside/commit/3be9b20354f26ea9161f369d380050bc7f0d9f9d))

## [0.2.59](https://github.com/kicksideai/kickside/compare/kickside-v0.2.58...kickside-v0.2.59) (2026-11-22)


### Bug Fixes

* **app:** preserve System admin routes and guard unsaved changes ([#904](https://github.com/kicksideai/kickside/issues/904)) ([9236833](https://github.com/kicksideai/kickside/commit/9236833392f1dea4373792a5139aed886667635a))

## [0.2.58](https://github.com/kicksideai/kickside/compare/kickside-v0.2.57...kickside-v0.2.58) (2026-11-21)


### Bug Fixes

* **inbox:** send new reviews only to the Flow runner ([#869](https://github.com/kicksideai/kickside/issues/869)) ([69c8a47](https://github.com/kicksideai/kickside/commit/69c8a47927392b979a082d596d0991e71014def8))

## [0.2.57](https://github.com/kicksideai/kickside/compare/kickside-v0.2.56...kickside-v0.2.57) (2026-11-21)


### Bug Fixes

* **app:** reserve Work command transitions for service policies ([7ed40b9](https://github.com/kicksideai/kickside/commit/7ed40b9e09daa436dac4f87780ceda995b55d832))

## [0.2.56](https://github.com/kicksideai/kickside/compare/kickside-v0.2.55...kickside-v0.2.56) (2026-11-21)


### Bug Fixes

* **app:** require the LLM fallback transport ([#839](https://github.com/kicksideai/kickside/issues/839)) ([106a415](https://github.com/kicksideai/kickside/commit/106a4154b21bb8a733e3454e3994330a1e7a291a))

## [0.2.55](https://github.com/kicksideai/kickside/compare/kickside-v0.2.54...kickside-v0.2.55) (2026-11-21)


### Bug Fixes

* **app:** use the Facade-selected Host for login styles ([#813](https://github.com/kicksideai/kickside/issues/813)) ([6d5344e](https://github.com/kicksideai/kickside/commit/6d5344ef4faca2e1d730082cb28a03b16de73418))

## [0.2.54](https://github.com/kicksideai/kickside/compare/kickside-v0.2.53...kickside-v0.2.54) (2026-11-20)


### Bug Fixes

* **app:** require released core and platform package floors ([#753](https://github.com/kicksideai/kickside/issues/753)) ([c5a014c](https://github.com/kicksideai/kickside/commit/c5a014c1b289a36a8af6771bbb3660f01eb38b6e))

## [0.2.53](https://github.com/kicksideai/kickside/compare/kickside-v0.2.52...kickside-v0.2.53) (2026-11-20)


### Features

* configure new chat appearance (EE2-2867) ([#735](https://github.com/kicksideai/kickside/issues/735)) ([7c070b2](https://github.com/kicksideai/kickside/commit/7c070b269e74339831ae25c34faa5a43631b423a))


### Bug Fixes

* **app:** require released chat appearance and session inventory packages ([#740](https://github.com/kicksideai/kickside/issues/740)) ([21ba733](https://github.com/kicksideai/kickside/commit/21ba7330e40bef414e72af0279096f04cd5ef420))
* **app:** require Sync with unchanged snapshot suppression ([515bee7](https://github.com/kicksideai/kickside/commit/515bee7801bb785b2af82b9fec1d253806099137))
* **sessions:** update session and artifact inventory in real time (EE2-2887) ([#648](https://github.com/kicksideai/kickside/issues/648)) ([217f852](https://github.com/kicksideai/kickside/commit/217f8521daacab32432f3a55ee7a38887559ec00))

## [0.2.52](https://github.com/kicksideai/kickside/compare/kickside-v0.2.51...kickside-v0.2.52) (2026-11-20)


### Bug Fixes

* **app:** share the Web Host PrimeVue runtime in the shell ([#733](https://github.com/kicksideai/kickside/issues/733)) ([aa27b1f](https://github.com/kicksideai/kickside/commit/aa27b1f031ff9d1c2dc95644786db9d2bc3057b2))

## [0.2.51](https://github.com/kicksideai/kickside/compare/kickside-v0.2.50...kickside-v0.2.51) (2026-11-20)


### Bug Fixes

* **users:** keep Share usable in narrow dialogs ([eaa4040](https://github.com/kicksideai/kickside/commit/eaa404054d08055acf0453ddd264c4fc5d132f07))

## [0.2.50](https://github.com/kicksideai/kickside/compare/kickside-v0.2.49...kickside-v0.2.50) (2026-11-19)


### Bug Fixes

* **app:** use locked dependencies for release builds ([#713](https://github.com/kicksideai/kickside/issues/713)) ([44aa3be](https://github.com/kicksideai/kickside/commit/44aa3be7d588d93d0b9a6a1d4c9aa0d044fba5e5))

## [0.2.49](https://github.com/kicksideai/kickside/compare/kickside-v0.2.48...kickside-v0.2.49) (2026-11-19)


### Features

* **knowledge:** admit versioned Drive attachment deliveries ([#669](https://github.com/kicksideai/kickside/issues/669)) ([cdc2589](https://github.com/kicksideai/kickside/commit/cdc25898a5c888d4304daf58578d9dd91f4f149d))

## [0.2.48](https://github.com/kicksideai/kickside/compare/kickside-v0.2.47...kickside-v0.2.48) (2026-11-19)


### Features

* **knowledge:** deliver completed uploads through Data Sync ([#662](https://github.com/kicksideai/kickside/issues/662)) ([a8d8d20](https://github.com/kicksideai/kickside/commit/a8d8d2019deba231c4d7a1f304b071ba303cd955))


### Bug Fixes

* **app:** require Core thread lifecycle recovery ([#703](https://github.com/kicksideai/kickside/issues/703)) ([18b9174](https://github.com/kicksideai/kickside/commit/18b91748a11101130071fd18181207cee04ac170))
* **core:** enforce binding-declared event read access ([#305](https://github.com/kicksideai/kickside/issues/305)) ([8a53ce5](https://github.com/kicksideai/kickside/commit/8a53ce5030a515ea98552ce34e30417bd18f7a9a))
* **core:** wait for a committed projection sequence ([e590e5c](https://github.com/kicksideai/kickside/commit/e590e5cac690061421217aaf15519e8ac1df95bc))
* **kickside:** clarify the Facade upgrade prerequisite ([#668](https://github.com/kicksideai/kickside/issues/668)) ([bd35945](https://github.com/kicksideai/kickside/commit/bd35945009a1d434fa8cbb4769d39840ae51b8d8))

## [0.2.47](https://github.com/kicksideai/kickside/compare/kickside-v0.2.46...kickside-v0.2.47) (2026-11-19)


### Bug Fixes

* **app:** require Keeper and Hub fixes for upgrades ([#651](https://github.com/kicksideai/kickside/issues/651)) ([9d508a2](https://github.com/kicksideai/kickside/commit/9d508a2842dae0e9113f22ee4fdd9710125644f4))
* **release:** select verified archive publication per release ([#605](https://github.com/kicksideai/kickside/issues/605)) ([10d2f2f](https://github.com/kicksideai/kickside/commit/10d2f2f1b68fde1967c8cd9920830ab0c1a532a1))

## [0.2.46](https://github.com/kicksideai/kickside/compare/kickside-v0.2.45...kickside-v0.2.46) (2026-11-19)


### Features

* **sessions:** land the chat drawer on main ([#511](https://github.com/kicksideai/kickside/issues/511)) ([264341f](https://github.com/kicksideai/kickside/commit/264341f54b9015566c5c14a76e621d13afa90c79))


### Bug Fixes

* **core:** converge declared lifecycle projections ([#466](https://github.com/kicksideai/kickside/issues/466)) ([ebc59f8](https://github.com/kicksideai/kickside/commit/ebc59f83121a6c2a412e6d359ee1ca655d3264b7))

## [0.2.45](https://github.com/kicksideai/kickside/compare/kickside-v0.2.44...kickside-v0.2.45) (2026-11-19)


### Bug Fixes

* **security:** list declared permissions in the role picker ([#558](https://github.com/kicksideai/kickside/issues/558)) ([b768118](https://github.com/kicksideai/kickside/commit/b7681183c3fe087165dbb9638b4a565ed0eb3e61))

## [0.2.44](https://github.com/kicksideai/kickside/compare/kickside-v0.2.43...kickside-v0.2.44) (2026-11-19)


### Bug Fixes

* preserve text with long internal whitespace ([#563](https://github.com/kicksideai/kickside/issues/563)) ([80ea34c](https://github.com/kicksideai/kickside/commit/80ea34cd57e9bd053d2874c2f7c98625db05c2f7))

## [0.2.43](https://github.com/kicksideai/kickside/compare/kickside-v0.2.42...kickside-v0.2.43) (2026-11-19)


### Bug Fixes

* **app:** share Host Vue and Iconify with web components ([9d382e7](https://github.com/kicksideai/kickside/commit/9d382e7e9ef7d088f2027e662dc9a9db656e729f))

## [0.2.42](https://github.com/kicksideai/kickside/compare/kickside-v0.2.41...kickside-v0.2.42) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([8bfd86d](https://github.com/kicksideai/kickside/commit/8bfd86dded87eea2c40294be136af1a66ab25765))
* preserve web component host contracts and eager bundles ([b68bfa0](https://github.com/kicksideai/kickside/commit/b68bfa020b6f8ba97a0c37c9b5a955030617d37a))

## [0.2.41](https://github.com/kicksideai/kickside/compare/kickside-v0.2.40...kickside-v0.2.41) (2026-11-13)


### Bug Fixes

* **app:** remove member creation of a system actor ([#455](https://github.com/kicksideai/kickside/issues/455)) ([77e3191](https://github.com/kicksideai/kickside/commit/77e3191adaae061c56463fb9e1290a879cb94a34))

## [0.2.40](https://github.com/kicksideai/kickside/compare/kickside-v0.2.39...kickside-v0.2.40) (2026-11-13)


### Bug Fixes

* align System settings navigation and administration panes ([#449](https://github.com/kicksideai/kickside/issues/449)) ([f113972](https://github.com/kicksideai/kickside/commit/f113972709e065c17ecc112b61cc4bd141b75a87))
* **ui:** use the website accent by default ([#451](https://github.com/kicksideai/kickside/issues/451)) ([3fff841](https://github.com/kicksideai/kickside/commit/3fff84187005155c49d2c96bb4f0184319668ac5))

## [0.2.39](https://github.com/kicksideai/kickside/compare/kickside-v0.2.38...kickside-v0.2.39) (2026-11-12)


### Bug Fixes

* **inbox:** restore personal inbox items ([#447](https://github.com/kicksideai/kickside/issues/447)) ([3b3d732](https://github.com/kicksideai/kickside/commit/3b3d7322a3d05f84798526598517a2557489065c))

## [0.2.38](https://github.com/kicksideai/kickside/compare/kickside-v0.2.37...kickside-v0.2.38) (2026-11-12)


### Features

* **inbox:** support private principal-addressed items ([#438](https://github.com/kicksideai/kickside/issues/438)) ([141ec96](https://github.com/kicksideai/kickside/commit/141ec9604b6361502646dda8dec05a0ed0f4e262))

## [0.2.37](https://github.com/kicksideai/kickside/compare/kickside-v0.2.36...kickside-v0.2.37) (2026-11-12)


### Bug Fixes

* **app:** preselect MCP access during onboarding ([#435](https://github.com/kicksideai/kickside/issues/435)) ([52d7ae3](https://github.com/kicksideai/kickside/commit/52d7ae349886a02571d8d6b86e6077c36b51bf6a))

## [0.2.36](https://github.com/kicksideai/kickside/compare/kickside-v0.2.35...kickside-v0.2.36) (2026-11-11)


### Bug Fixes

* enable hourly dataflow retention and declare unavailable step data ([#428](https://github.com/kicksideai/kickside/issues/428)) ([e3bda38](https://github.com/kicksideai/kickside/commit/e3bda38c315352fdec2b5c71abb629a007ac23a4))

## [0.2.35](https://github.com/kicksideai/kickside/compare/kickside-v0.2.34...kickside-v0.2.35) (2026-11-09)


### Bug Fixes

* **ui:** simplify model results and move setup replay ([#380](https://github.com/kicksideai/kickside/issues/380)) ([807df19](https://github.com/kicksideai/kickside/commit/807df195bbef3d6698a47ecaeeed4290b976e471))

## [0.2.34](https://github.com/kicksideai/kickside/compare/kickside-v0.2.33...kickside-v0.2.34) (2026-11-08)


### Bug Fixes

* UI artifacts in buttons, headings, dialogs and tables ([#371](https://github.com/kicksideai/kickside/issues/371)) ([ea55ea8](https://github.com/kicksideai/kickside/commit/ea55ea8a17ee5802cb73a4dbcf39878d7f56cd2e))

## [0.2.33](https://github.com/kicksideai/kickside/compare/kickside-v0.2.32...kickside-v0.2.33) (2026-11-08)


### Features

* **ui:** let a title-less component splash step own its heading ([#369](https://github.com/kicksideai/kickside/issues/369)) ([38c9439](https://github.com/kicksideai/kickside/commit/38c9439088a70e3a2e65a6d21ab1cfcc142de099))

## [0.2.32](https://github.com/kicksideai/kickside/compare/kickside-v0.2.31...kickside-v0.2.32) (2026-11-06)


### Bug Fixes

* **settings:** reload cold snapshots on reads ([#315](https://github.com/kicksideai/kickside/issues/315)) ([687e773](https://github.com/kicksideai/kickside/commit/687e7735155e61cc0d15767b709d32e137a49a48))

## [0.2.31](https://github.com/kicksideai/kickside/compare/kickside-v0.2.30...kickside-v0.2.31) (2026-11-03)


### Features

* **settings:** propagate committed changes to every node ([#297](https://github.com/kicksideai/kickside/issues/297)) ([c45b3c3](https://github.com/kicksideai/kickside/commit/c45b3c314fdedf53d5562f4ac64c24a4f0b168c4))

## [0.2.30](https://github.com/kicksideai/kickside/compare/kickside-v0.2.29...kickside-v0.2.30) (2026-10-30)


### Bug Fixes

* **users:** keep per-login facts in the session block of actor metadata ([ea23ac2](https://github.com/kicksideai/kickside/commit/ea23ac223ad67b31e3076930223a5d77cd79b007))

## [0.2.29](https://github.com/kicksideai/kickside/compare/kickside-v0.2.28...kickside-v0.2.29) (2026-10-30)


### Bug Fixes

* **app:** exclude Node dependencies from module trees ([#253](https://github.com/kicksideai/kickside/issues/253)) ([d4fbcfa](https://github.com/kicksideai/kickside/commit/d4fbcfafef20f127ac56ba72046e22b8b514b512))

## [0.2.28](https://github.com/kicksideai/kickside/compare/kickside-v0.2.27...kickside-v0.2.28) (2026-10-30)


### Bug Fixes

* **knowledge:** return nested views to their previous route ([#209](https://github.com/kicksideai/kickside/issues/209)) ([c62888e](https://github.com/kicksideai/kickside/commit/c62888e42bb0008e6fd512b86145653e2f835635))

## [0.2.27](https://github.com/kicksideai/kickside/compare/kickside-v0.2.26...kickside-v0.2.27) (2026-10-30)


### Bug Fixes

* **app:** remove the retired run-as validator and require Security 0.2.20 ([#243](https://github.com/kicksideai/kickside/issues/243)) ([8afbc98](https://github.com/kicksideai/kickside/commit/8afbc9850d3af3064baed5bdaf5ba738b32cff31))

## [0.2.26](https://github.com/kicksideai/kickside/compare/kickside-v0.2.25...kickside-v0.2.26) (2026-10-29)


### Bug Fixes

* **app:** require repaired security and update dependencies ([#238](https://github.com/kicksideai/kickside/issues/238)) ([c7966a4](https://github.com/kicksideai/kickside/commit/c7966a4b271157e544fb5c6251ae289c35f0717e))
* **release:** publish companion artifacts before the application ([#235](https://github.com/kicksideai/kickside/issues/235)) ([f489bbd](https://github.com/kicksideai/kickside/commit/f489bbde8e55aae216c30d82a15631659197dcbd))

## [0.2.25](https://github.com/kicksideai/kickside/compare/kickside-v0.2.24...kickside-v0.2.25) (2026-10-29)


### Bug Fixes

* **app:** allow canonical usage tracking for signed-in sessions ([#223](https://github.com/kicksideai/kickside/issues/223)) ([aef425c](https://github.com/kicksideai/kickside/commit/aef425c8d732615dcbfeb19e29c1b98074f16459))
* **app:** keep overflowing navigation and account menus usable ([#217](https://github.com/kicksideai/kickside/issues/217)) ([1d9c3c4](https://github.com/kicksideai/kickside/commit/1d9c3c4c2873c36c57be4ddba559557cba60351e))
* **app:** limit chat flap clicks to the visible tab ([#203](https://github.com/kicksideai/kickside/issues/203)) ([59cdc12](https://github.com/kicksideai/kickside/commit/59cdc12044d771ead56f529aeac011264314d900))
* preserve composed scopes across chat and Inbox review ([#220](https://github.com/kicksideai/kickside/issues/220)) ([8c16715](https://github.com/kicksideai/kickside/commit/8c167155d4f77d81948b3148284d1f0bd34f30c2))
* **release:** require companion artifacts before application publication ([#224](https://github.com/kicksideai/kickside/issues/224)) ([f76687b](https://github.com/kicksideai/kickside/commit/f76687bf122da7a913e1bfb5bc2402b8b6ca8d54))

## [0.2.24](https://github.com/kicksideai/kickside/compare/kickside-v0.2.23...kickside-v0.2.24) (2026-10-28)


### Bug Fixes

* **app:** require deferred sharing continuity in Users ([d09914e](https://github.com/kicksideai/kickside/commit/d09914efe05fc7057679cec19666a5a33d3c718d))
* consolidate default account roles ([aafe19c](https://github.com/kicksideai/kickside/commit/aafe19cd2ac7d58ed04f4d035cef91995eab8dce))
* consolidate default account roles ([02b9f4b](https://github.com/kicksideai/kickside/commit/02b9f4bc47efb852b9f20c2f08edebb9c6d28972))
* **ui:** derive primary action contrast ([#190](https://github.com/kicksideai/kickside/issues/190)) ([30058be](https://github.com/kicksideai/kickside/commit/30058be3701af2b5c6e9a47af1b111db22538f90))
* **users:** preserve deferred sharing after role consolidation ([102c926](https://github.com/kicksideai/kickside/commit/102c926b2bea879ab25cbf540c364bb7579e7394))

## [0.2.23](https://github.com/kicksideai/kickside/compare/kickside-v0.2.22...kickside-v0.2.23) (2026-10-28)


### Features

* **settings:** support shared picker value controls ([#177](https://github.com/kicksideai/kickside/issues/177)) ([8a883eb](https://github.com/kicksideai/kickside/commit/8a883eb7122f80e24c09c9f0ebce0f3b68cf4ced))


### Bug Fixes

* **app:** keep hosted surface controls clear of the chat handle ([#172](https://github.com/kicksideai/kickside/issues/172)) ([2c074da](https://github.com/kicksideai/kickside/commit/2c074da2adc3a97072043647aa800e535a9eec45))

## [0.2.22](https://github.com/kicksideai/kickside/compare/kickside-v0.2.21...kickside-v0.2.22) (2026-10-28)


### Bug Fixes

* **app:** check page stylesheet fonts before release ([#166](https://github.com/kicksideai/kickside/issues/166)) ([4812e02](https://github.com/kicksideai/kickside/commit/4812e020e47d4a9b590060e83b3319b2a63a6e27))
* **security:** resolve live scopes through Security-owned projections ([adad7ee](https://github.com/kicksideai/kickside/commit/adad7ee499f7dfbd1134c57c06368aa440a0ab07))

## [0.2.21](https://github.com/kicksideai/kickside/compare/kickside-v0.2.20...kickside-v0.2.21) (2026-10-23)


### Bug Fixes

* **app:** build and verify complete release packages ([#119](https://github.com/kicksideai/kickside/issues/119)) ([277f2b0](https://github.com/kicksideai/kickside/commit/277f2b0455bf68bc81187228e90dd1b54e42af70))

## [0.2.20](https://github.com/kicksideai/kickside/compare/kickside-v0.2.19...kickside-v0.2.20) (2026-10-23)


### Bug Fixes

* **automation:** delegate repair checkpoints to migration framework ([#114](https://github.com/kicksideai/kickside/issues/114)) ([de7b929](https://github.com/kicksideai/kickside/commit/de7b929b98da72bacf5d63ce031d6c628ae40c3f))
* **automation:** require the published tool-action contract ([#117](https://github.com/kicksideai/kickside/issues/117)) ([aa4589c](https://github.com/kicksideai/kickside/commit/aa4589cc2873628ba2bf9494bce90b38755c261c))
* **core:** require Jobs lock ordering for projection completion ([#116](https://github.com/kicksideai/kickside/issues/116)) ([80d8ce9](https://github.com/kicksideai/kickside/commit/80d8ce992efe2dc435c0364ef40ce10a75489a41))

## [0.2.19](https://github.com/kicksideai/kickside/compare/kickside-v0.2.18...kickside-v0.2.19) (2026-10-22)


### Bug Fixes

* **app:** restore dark tab highlights and separators ([48794e1](https://github.com/kicksideai/kickside/commit/48794e1dfc238126f3fb7ebf019587df51bbac6f))
* **app:** route host chat intents to the application chat ([11a4921](https://github.com/kicksideai/kickside/commit/11a4921f6ca31095e37d37e2222aeca9728737a6))
* **inbox:** derive review titles and prefill editable drafts ([674ac87](https://github.com/kicksideai/kickside/commit/674ac877dd57bb38d97cb67a5a0a9fd7ddc6de73))
* **settings:** use the published content radius token ([1560a1a](https://github.com/kicksideai/kickside/commit/1560a1a2e259d821d72c85fac8ed877050783637))
* **uploads:** preserve completion checkpoints and redact structured diagnostics ([518920e](https://github.com/kicksideai/kickside/commit/518920e63ef6f512949da0d0b79cf9cd7a03a161))

## [0.2.18](https://github.com/kicksideai/kickside/compare/kickside-v0.2.17...kickside-v0.2.18) (2026-10-21)


### Features

* **connection:** support native productivity provider adapters ([#43](https://github.com/kicksideai/kickside/issues/43)) ([1efcf58](https://github.com/kicksideai/kickside/commit/1efcf58af4a637bde446dcf2902ece5eb866c90c))


### Bug Fixes

* **workflows:** preserve empty objects in block catalog schemas ([#40](https://github.com/kicksideai/kickside/issues/40)) ([1d0b93b](https://github.com/kicksideai/kickside/commit/1d0b93bd85c835fdb2926b0a19f18be9d563b4e6))

## [0.2.17](https://github.com/kicksideai/kickside/compare/kickside-v0.2.16...kickside-v0.2.17) (2026-10-20)


### Features

* **oauth:** support resource-specific provider options and issuer validation ([#37](https://github.com/kicksideai/kickside/issues/37)) ([fb172f1](https://github.com/kicksideai/kickside/commit/fb172f15dcc32688a520f2b90476a7374efc0121))

## 0.2.16 (2026-10-19)

- The external-agent setup step issues an MCP client config with `"type": "http"`, so clients such as Claude Code load the pasted config.
- Refresh the application lock and the page app build inputs (`kickside/ui-kit` 1.5.7) to published releases.

## 0.2.15 (2026-10-17)

- Refresh published module dependencies, packaged documentation and application assets.

## 0.2.14 (2026-10-16)

- Include the developer handbook sources and refresh the application lock to published module releases.

## 0.2.11 (2026-10-13)

- Compose equivalent baseline runtime permissions into fewer policies and retain every legacy policy identity and rule.

## 0.2.4 (2026-10-09)

- Resolve the final wave dependencies, including Transform 0.1.46 and Automation 0.1.126.
- Install the verified module releases for authority preservation, durable capacity, native errors and command recovery.

## 0.2.3 (2026-10-08)

- Declares the Cloud deployment descriptors as string literals so Hub planning accepts their defaults (48ea59c5f).
- Resolves the security harness mcp-client dependency from its locked release.

## 0.2.2 (2026-10-08)

- Packages the built workspace application and rejects missing declared frontend entry points.

## 0.2.1 (2026-10-08)

- Restores every published runtime profile, including quickstart, SQLite and the larger PostgreSQL profiles.

## 0.2.0 (2026-10-08)

- docs(core): align handbook promises with current ownership and lifecycle (5fca9cd46)
- test(app): classify product endpoint authority from router declarations (1b8ab8506)
- fix: bound agent tool results and derive model checkpoint budgets (83caf17bc)
- chore: refresh locks to latest published dependencies (1b18de0ef)
- Deliver scope reconcile, OAuth, upload and profile signals under service identities (90ce38da7)
- Deliver cursor waiter signals and thread updates under the threads identity (3ce46fb93)
- build: rebuild bundles from source (6c884fef9)
- chore: refresh locks to latest published dependencies (243b4bdff)
- Remove session token-data rewrite; access expansions keep sessions, new access arrives at next login (d4c5e888d)
- Render System only for accounts whose navigation lists it (fa4360c95)
- Say System is not available to accounts without the System capability (060f7c126)
- Complete Users management: scoped System tabs, scope catalog and declared memberships (829cb91b7)
- Gate System navigation and settings tabs by their declared capabilities (c39276bbe)
- Preserve member tokens and refresh native grants on access expansions (9980e8ede)
- Declare selectable Users management and gate shell contributions by capability (ffc32f170)
- Declare chat agent selection and asynchronous jobs as signed-in core capabilities (aadf4557f)
- Exercise module groups with native policy projection and fresh harness bindings (836de5e03)
- Default module member requirements to platform Members (a05332552)
- fix: preserve the app branding filesystem across upgrades (774791dbb)
- build: refresh the app shell ui-kit resolution (fd93514d5)
- Keep thread output publication outside human administration (8844d4041)
- Disambiguate core and module security requirement bindings (4844627ac)
- Verify full catalogue default access and document optional capabilities (0085a27c7)
- Verify named group sets across module boundaries and published bindings (ae6c7fc74)
- Resolve composed login groups and retain core shell admission (ae828d962)
- Compose application module groups and exercise scoped access (016053b35)
- fix(app): preserve published history, catalog and deployment inputs (7f36dbe8b)
- fix(ui): retain the published branding filesystem by default (fd718dc93)
- Integrate Studio onboarding and focused browser acceptance (c9809a37c)
- Bind Self Reflection discovery to host scopes and execute native cases (383d6465d)
- fix(mcp): declare scoped automation capabilities and prove credential lifecycles (398dc7b32)
- Keep cluster name and directory read authority in owning modules (97da56fd2)
- fix(app): resolve published Keeper requirement ownership in the application graph (58da70002)
- fix(app): preserve locked validation and publish PostgreSQL profile (088d9b547)
- fix(app): complete registry documentation retirement across declarations (2b18e6bc0)
- docs(app): remove retired registry catalog RFC source (cfdc2a4c1)
- fix(app): validate built application assets before release packaging (d0922f255)
- fix(frontend): consolidate retained rollout styles and sticky layer (884ee6454)
- fix(cluster): scope durable actor ownership and retain standby contenders (1ec81dcb0)
- Name allowed parents in the placement message instead of an error-details array (c043da717)
- feat(component): enforce declarative placement rules (8b6f8e9d4)
- Require explicit content type for text artifacts (246114bf8)
- Check component context subject expectations under the row lock (1ea34411c)
- Add subject-scoped expectations to thread appends (b3d8315ac)
- Point conflict detection at component-owned stores, not thread appends (beaf39232)
- Describe component.update without the removed compare-and-set (5aff67688)
- Bind Keeper MCP authentication to live Users groups (7a2c5c9e6)
- Merge main and keep the splash presentation test precondition explicit (b61f4e9c6)
- Keep active splash mounted until its completion intent finishes (b71c692e0)
- Add dialog presentation for optional splash onboarding (7ef530a46)
- fix(core): grant host administrators Lifecycle sharing controls (398697f14)
- Honor shared components and align smoke checks with declared contracts (93b4e34dd)

## 0.1.143

Current published Hub version.
