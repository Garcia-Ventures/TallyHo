# Changelog

All notable changes to the TallyHo project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.9.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.8.0...tally-ho-v1.9.0) (2027-01-02)


### Features

* **adsense:** add approval-gated web advertising ([#116](https://github.com/Garcia-Ventures/TallyHo/issues/116)) ([def9c13](https://github.com/Garcia-Ventures/TallyHo/commit/def9c136975b56eabb2cc5733fdc5b5da1c93983))
* **branding:** generate launcher icons and splash assets from shared vector paths ([1bb8350](https://github.com/Garcia-Ventures/TallyHo/commit/1bb83501191db89d82ad4ef8797bbbadcd0a278b))
* **branding:** refresh Play Store artwork and lifetime product emblem ([e4a6297](https://github.com/Garcia-Ventures/TallyHo/commit/e4a629758d38590f26b79bc5574f6c23dc519ffa))
* **branding:** replace in-app raster logos with theme-aware SVG artwork ([faa4301](https://github.com/Garcia-Ventures/TallyHo/commit/faa43017bd143d1de548da43388a1b2df413ff16))
* **feedback:** accept game requests with rules from settings and library ([6e99ca3](https://github.com/Garcia-Ventures/TallyHo/commit/6e99ca392637e3ecb169eb922faf02513c206797))
* **games:** add a searchable library with categories and alternate names ([828724e](https://github.com/Garcia-Ventures/TallyHo/commit/828724e5ad7919cb9c66924770a901a8b719b13f))
* **games:** add offline play instructions and verified rule sources ([cfa295f](https://github.com/Garcia-Ventures/TallyHo/commit/cfa295f2da4ad714afc81f4841676718b28336db))
* **games:** open offline scoring guides from library setup and matches ([8b08d53](https://github.com/Garcia-Ventures/TallyHo/commit/8b08d53498a59a6e1a9fb50205fa3a73597b2dcf))
* **motion:** draw a marker underline on round advances and victory ([0d5019d](https://github.com/Garcia-Ventures/TallyHo/commit/0d5019d9b6e85a7ef2765dce620454d646dd87bd))
* **ui:** extend paper and ink styling to scoreboard and play mode ([c83be3f](https://github.com/Garcia-Ventures/TallyHo/commit/c83be3fd0986c157fb0a124a9cb1af28fa3c252d))
* **ui:** improve plan selection and restore dialog readability ([a51a389](https://github.com/Garcia-Ventures/TallyHo/commit/a51a38974afaebf82983db60094dd7cecce8ba31))
* **ui:** introduce paper and ink styling with reusable highlighter components ([141994a](https://github.com/Garcia-Ventures/TallyHo/commit/141994a8cdd9942caad1a3d89f84a8ac3a752f4d))
* **ui:** refresh game setup with stationery styling and highlighted rulebooks ([bd3c7d2](https://github.com/Garcia-Ventures/TallyHo/commit/bd3c7d2ad351908f8b1e0244dd81930ae5859b2b))
* **ui:** refresh home screen with stationery-inspired presets and match history ([d056dd9](https://github.com/Garcia-Ventures/TallyHo/commit/d056dd95ef4e6c1b2cf3c652020a691131168d40))
* **ui:** refresh privacy sections and simplify crash recovery ([00f1fe5](https://github.com/Garcia-Ventures/TallyHo/commit/00f1fe56875673e830b5ffcd629f9a291752a6dc))
* **ui:** refresh score entry and history with ruled paper layouts ([f7d09c5](https://github.com/Garcia-Ventures/TallyHo/commit/f7d09c5b1efc8707e78ce7c32f6c0f8264057f86))
* **ui:** refresh victory podium and match highlights with stationery styling ([640d244](https://github.com/Garcia-Ventures/TallyHo/commit/640d244985eed68412f8ebd9b692e9eee2767033))
* **ui:** restyle settings and unify theme selection controls ([987dbaf](https://github.com/Garcia-Ventures/TallyHo/commit/987dbaf8d95ba59552162349d13907af4f6445a8))


### Bug Fixes

* **branding:** prevent native accessibility props from leaking into SVG DOM ([7804d2a](https://github.com/Garcia-Ventures/TallyHo/commit/7804d2a95958089983aea410e098b962781f7a9a))
* **motion:** make scorecard flips interruptible and accessible ([7387a97](https://github.com/Garcia-Ventures/TallyHo/commit/7387a979e8ef28654319d4cf5f49e035c3a2280f))
* **motion:** prevent duplicate confetti and respect reduced motion ([5d740f0](https://github.com/Garcia-Ventures/TallyHo/commit/5d740f0f73f1554983102f0581c5606ae2f7afcd))
* **navigation:** fall back to a valid route when modal history is empty ([1de7adb](https://github.com/Garcia-Ventures/TallyHo/commit/1de7adbaed3bbd3464c89ebfe7d9904b8996b469))
* **theme:** follow GVTech theme overrides on web while preserving native Appearance ([030d66f](https://github.com/Garcia-Ventures/TallyHo/commit/030d66f98d24cfcea97cff25b59c71dbbd564ba5))
* update Uno game mechanics to reflect scoring changes and improve UI elements ([bda41b9](https://github.com/Garcia-Ventures/TallyHo/commit/bda41b9df8d5ad6b1f3aac629a855e5b42333968))
* **web:** restore layout utility precedence over React Native Web defaults ([236ae68](https://github.com/Garcia-Ventures/TallyHo/commit/236ae6840faac6b53b9098213890726b027634ab))


### Documentation

* add design implementation plan and concept images for TallyHo refresh ([67591ea](https://github.com/Garcia-Ventures/TallyHo/commit/67591ea241e27ebdd57875263696ccf77e6e0761))


### Code Refactoring

* **games:** extract setup state and roster validation from the modal ([5714e2f](https://github.com/Garcia-Ventures/TallyHo/commit/5714e2fdf7c89ecf88fdee30d5a8141164b06af8))
* **games:** isolate scoring and match completion from store effects ([2f6c77b](https://github.com/Garcia-Ventures/TallyHo/commit/2f6c77bfd3abfe0b294991be1f579c6fda0163f1))
* **games:** organize presets into a typed catalog with stable IDs ([bf75e6f](https://github.com/Garcia-Ventures/TallyHo/commit/bf75e6fccca86043399baf35146e98777dccb228))
* **games:** resolve scoring and play behavior from preset profiles ([ea95fde](https://github.com/Garcia-Ventures/TallyHo/commit/ea95fde563b266952ab74bad62bb88fc567f31f7))
* **games:** share match summaries across home and history ([482b965](https://github.com/Garcia-Ventures/TallyHo/commit/482b965e12bf8d4442bd388c199e1466e4e9469d))
* **theme:** centralize theme resolution across navigation and headers ([f276cff](https://github.com/Garcia-Ventures/TallyHo/commit/f276cffc51401d08bf1cce59f82b3bbf1401c108))


### Build System

* **deps:** update dependencies ([5c31360](https://github.com/Garcia-Ventures/TallyHo/commit/5c31360c13c8d30e832dc450d7d031f125ca16ee))
* **deps:** update expo and rn ([4ea912b](https://github.com/Garcia-Ventures/TallyHo/commit/4ea912b0c75286be15b5c88df82b4d9f763f27c5))

## [1.8.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.7.4...tally-ho-v1.8.0) (2026-12-23)


### Features

* reuse saved players and validate match setup ([f9b8970](https://github.com/Garcia-Ventures/TallyHo/commit/f9b8970afe9869a4a1207d99d9d71f95653c309a))


### Bug Fixes

* distinguish failed purchase checks from missing Pro access ([daca9b3](https://github.com/Garcia-Ventures/TallyHo/commit/daca9b3e0925bd539dea481b524170bd672e3cb4))
* ensure correct Metro env variable inlining and update ad slot impression tracking ([4d1b734](https://github.com/Garcia-Ventures/TallyHo/commit/4d1b734ad039fc93b3bc40da7b6585382b00dc10))


### Performance Improvements

* avoid redundant startup writes and preserve pending storage changes ([f2ff94f](https://github.com/Garcia-Ventures/TallyHo/commit/f2ff94f3dd7078b56dd772f6826ce7caeac5c48f))


### Tests

* limit local worker memory usage and accommodate cold Expo transforms ([bd3c124](https://github.com/Garcia-Ventures/TallyHo/commit/bd3c124850446df3114fec5800b6bb33752da4d8))


### Miscellaneous Chores

* bump dependencies in package.json and bun.lock ([dbe7664](https://github.com/Garcia-Ventures/TallyHo/commit/dbe76646041441730f11f523078d103b0c53c004))
* preserve locked installs and separate static flow checks from device tests ([b223a3e](https://github.com/Garcia-Ventures/TallyHo/commit/b223a3e025812fe8293c74eaecd8631478556ea9))

## [1.7.4](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.7.3...tally-ho-v1.7.4) (2026-12-14)


### Bug Fixes

* include EAS CLI stderr details in telemetry unavailable warning and summary ([7e8dd6a](https://github.com/Garcia-Ventures/TallyHo/commit/7e8dd6ab6aa34f5c09103d19c3d5b8d0e2a625be))


### Miscellaneous Chores

* update dependencies and bump project versions ([ad3b983](https://github.com/Garcia-Ventures/TallyHo/commit/ad3b98373bca6eaeb7abb9ecdf139b327cc5ebc9))

## [1.7.3](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.7.2...tally-ho-v1.7.3) (2026-12-02)


### Bug Fixes

* correct typo with wrong node version ([b4557ec](https://github.com/Garcia-Ventures/TallyHo/commit/b4557ecb8939661467a97d44b6784650e88f8791))

## [1.7.2](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.7.1...tally-ho-v1.7.2) (2026-12-01)


### Build System

* **deps-dev:** bump autoprefixer ([#98](https://github.com/Garcia-Ventures/TallyHo/issues/98)) ([6ec4316](https://github.com/Garcia-Ventures/TallyHo/commit/6ec4316944a94f24c86335a91000949b354f7908))
* **deps-dev:** bump vite from 8.3.8 to 8.4.0 ([#100](https://github.com/Garcia-Ventures/TallyHo/issues/100)) ([bde5ca8](https://github.com/Garcia-Ventures/TallyHo/commit/bde5ca838405293c134744f8b396f38047b06e72))
* **deps:** bump lucide-react from 1.74.0 to 1.82.0 ([#101](https://github.com/Garcia-Ventures/TallyHo/issues/101)) ([0a36067](https://github.com/Garcia-Ventures/TallyHo/commit/0a36067c0e9c78bfdd903c0069eb9e0328ae8981))
* **deps:** bump the other-bun-deps group across 1 directory with 3 updates ([#106](https://github.com/Garcia-Ventures/TallyHo/issues/106)) ([feef4a4](https://github.com/Garcia-Ventures/TallyHo/commit/feef4a4f4041d4fd27cb8baf99d1be181f3e4e28))


### Miscellaneous Chores

* bump dependencies in bun.lock and package.json ([4cbcafd](https://github.com/Garcia-Ventures/TallyHo/commit/4cbcafdeeae3b5774f676d7defa9e3f3b059b358))
* update grouping and update node ([84d9747](https://github.com/Garcia-Ventures/TallyHo/commit/84d97477b4c5ff44fd7c54865c13419e0a2c638d))
* upgrade RevenueCat SDK packages to v12 and add dependabot grouping ([1b62dd8](https://github.com/Garcia-Ventures/TallyHo/commit/1b62dd818ee0e75d76cb768a4e2e6bdadbdab9df))

## [1.7.1](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.7.0...tally-ho-v1.7.1) (2026-11-30)


### Build System

* **deps-dev:** bump the nativewind group with 2 updates ([#95](https://github.com/Garcia-Ventures/TallyHo/issues/95)) ([294270f](https://github.com/Garcia-Ventures/TallyHo/commit/294270f161fa7a3aa5d6df52ba718d48458f7df4))
* **deps-dev:** bump the testing group with 2 updates ([#97](https://github.com/Garcia-Ventures/TallyHo/issues/97)) ([0543c6d](https://github.com/Garcia-Ventures/TallyHo/commit/0543c6de92a148d6936e7842725a72359e962e54))
* **deps:** bump @sentry/react-native ([#96](https://github.com/Garcia-Ventures/TallyHo/issues/96)) ([b4bf60a](https://github.com/Garcia-Ventures/TallyHo/commit/b4bf60acc008b45f3a9fb7014d178c95cd8e95fd))
* **deps:** bump the expo-sdk group with 6 updates ([#93](https://github.com/Garcia-Ventures/TallyHo/issues/93)) ([38c6d15](https://github.com/Garcia-Ventures/TallyHo/commit/38c6d159950dc9682e90df4f4cca6062e6e6e1dc))
* **deps:** bump the react-native group across 1 directory with 2 updates ([#94](https://github.com/Garcia-Ventures/TallyHo/issues/94)) ([30a06a7](https://github.com/Garcia-Ventures/TallyHo/commit/30a06a7d79b0e0d9cd650ddcf3ba1cdbf292a147))


### Miscellaneous Chores

* configure dependabot dependency grouping for bun ecosystem ([74ff0b1](https://github.com/Garcia-Ventures/TallyHo/commit/74ff0b1a5b1ec5117a95fa7b7b51af06f80c6892))

## [1.7.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.6.1...tally-ho-v1.7.0) (2026-11-24)


### Features

* **android:** add optional Android hardware features for improved installation flexibility ([683dd3d](https://github.com/Garcia-Ventures/TallyHo/commit/683dd3d982ccadbc81fa77769d4ca3279bfc00a8))

## [1.6.1](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.6.0...tally-ho-v1.6.1) (2026-11-24)


### Code Refactoring

* **admob:** improve AdMob ID resolution logic and documentation ([db21b80](https://github.com/Garcia-Ventures/TallyHo/commit/db21b80cebe7ecf0b8f064b542276fe804cb63c7))

## [1.6.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.5.2...tally-ho-v1.6.0) (2026-11-22)


### Features

* **admob:** integrate Google AdMob for non-personalized ads and enhance privacy policy ([2dce37f](https://github.com/Garcia-Ventures/TallyHo/commit/2dce37f866f3b10ecbf736fcda8def593ef59d5e))
* **analytics:** prevent OpenPanel initialization on local hosts ([9a4a71c](https://github.com/Garcia-Ventures/TallyHo/commit/9a4a71c863e809021ec3178d65689745662ab382))
* enhance privacy policy with data deletion request details ([998270f](https://github.com/Garcia-Ventures/TallyHo/commit/998270f3f29f110a8e29a6028dd549f15f6ed3b1))


### Code Refactoring

* **admob:** centralize AdMob configuration in CommonJS module ([316495e](https://github.com/Garcia-Ventures/TallyHo/commit/316495eb80d757c3a7671d9e38bb95d19d3a9603))
* remove unused type imports and improve error handling ([e725201](https://github.com/Garcia-Ventures/TallyHo/commit/e7252012dcf9586f41d1d58157880b4b80fa02ab))


### Tests

* add StyleSheet flatten mock for improved testing of CustomHeader component ([a85cd91](https://github.com/Garcia-Ventures/TallyHo/commit/a85cd911150a01f537e0223f63e91ea82a33ed21))


### Miscellaneous Chores

* **dependencies:** update package versions and configuration ([464a102](https://github.com/Garcia-Ventures/TallyHo/commit/464a102a1d24ec7f2fb1b41fab661d44d1c31f2b))
* **dependencies:** update package versions and enhance configuration ([0a2f80b](https://github.com/Garcia-Ventures/TallyHo/commit/0a2f80b4017c221e5348134f1c3935b9491ee417))
* **dependencies:** update package versions in bun.lock and package.json ([8002f30](https://github.com/Garcia-Ventures/TallyHo/commit/8002f30e6a59f7a591b6277f351b5c86212af073))
* **dependencies:** update package versions in bun.lock and package.json ([16d15fb](https://github.com/Garcia-Ventures/TallyHo/commit/16d15fb7159e215116a7229ebccd2c13ae435d41))
* update privacy policy and observability documentation ([f85ece3](https://github.com/Garcia-Ventures/TallyHo/commit/f85ece372d4dc59a4a79ef02075cfdc5122f76ac))

## [1.5.2](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.5.1...tally-ho-v1.5.2) (2026-11-15)


### Miscellaneous Chores

* update project configuration and dependencies ([796236f](https://github.com/Garcia-Ventures/TallyHo/commit/796236f1f9a292d1749635e978dc1540cc29ea72))

## [1.5.1](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.5.0...tally-ho-v1.5.1) (2026-11-09)


### Miscellaneous Chores

* **dependencies:** update package versions in bun.lock and package.json ([97ad476](https://github.com/Garcia-Ventures/TallyHo/commit/97ad476e96e7acd952c92413faf4c97f7623b0aa))
* **prettier:** remove .prettierignore and update oxfmt.config.ts ([547b09c](https://github.com/Garcia-Ventures/TallyHo/commit/547b09ce43039bce9427c3f10c374e55285a5328))

## [1.5.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.6...tally-ho-v1.5.0) (2026-11-09)


### Features

* **config:** introduce app.config.ts for version management ([6740690](https://github.com/Garcia-Ventures/TallyHo/commit/6740690676410f601c9ce01d6d5cedcc07ace656))
* **eas:** add environment configuration to eas.json and update scripts ([ea03b64](https://github.com/Garcia-Ventures/TallyHo/commit/ea03b64e7589f032be27ffa8d9fd4ded325424fe))
* implement house ad rotation feature ([815a521](https://github.com/Garcia-Ventures/TallyHo/commit/815a521708b7d3739011b20ad4705f865687d7a2))
* **purchases:** enhance RevenueCat integration and error handling ([2a23a6e](https://github.com/Garcia-Ventures/TallyHo/commit/2a23a6ea14ce54c9e21dfa1915c66a5807aa6034))


### Documentation

* update house ads documentation and configuration ([67e0bd7](https://github.com/Garcia-Ventures/TallyHo/commit/67e0bd7150bab0188a68c3e3b20cb35b6492fe79))

## [1.4.6](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.5...tally-ho-v1.4.6) (2026-11-07)


### Bug Fixes

* improve type safety in RoundHistoryModal and optimize caching in scoring utility ([8002bb3](https://github.com/Garcia-Ventures/TallyHo/commit/8002bb3440762b12cc273f03933ce4ca5897ad1d))
* update error handling for expected billing states in purchases service ([f7056b9](https://github.com/Garcia-Ventures/TallyHo/commit/f7056b993e1faec7c41f456eeb50d6b5aa92b635))


### Code Refactoring

* **purchases:** separate PRO_ENTITLEMENT_ID into constants file ([36c7ebf](https://github.com/Garcia-Ventures/TallyHo/commit/36c7ebf834ad5dac7ba59a0dec207e09c5deaced))


### Build System

* **deps-dev:** bump postcss from 8.5.28 to 8.5.32 ([#78](https://github.com/Garcia-Ventures/TallyHo/issues/78)) ([c3bddd2](https://github.com/Garcia-Ventures/TallyHo/commit/c3bddd2b50b3944697fa38c5b7637bb5057c2513))
* **deps:** bump @openpanel/react-native from 1.4.1 to 1.4.3 ([#80](https://github.com/Garcia-Ventures/TallyHo/issues/80)) ([53bea1a](https://github.com/Garcia-Ventures/TallyHo/commit/53bea1ab357eed577b51af4d384abec894d2f981))
* **deps:** bump react-native-purchases-ui from 10.9.0 to 11.0.0 ([#79](https://github.com/Garcia-Ventures/TallyHo/issues/79)) ([32c2259](https://github.com/Garcia-Ventures/TallyHo/commit/32c2259d2569bb7b6e992ad734482236380f44f0))
* **deps:** bump react-native-reanimated from 4.5.1 to 4.7.1 ([#81](https://github.com/Garcia-Ventures/TallyHo/issues/81)) ([877ed5d](https://github.com/Garcia-Ventures/TallyHo/commit/877ed5d330e6566dc9e8f66a36d84f3aacf44a3e))
* **deps:** update @expo/config and @expo/env versions in bun.lock ([d667585](https://github.com/Garcia-Ventures/TallyHo/commit/d667585b593cb299531c52439d1976391039c64b))
* **deps:** update dependencies and improve type safety in components ([dea2c82](https://github.com/Garcia-Ventures/TallyHo/commit/dea2c821e139a699390dd83f7fd72223cf0250f9))
* **deps:** update react and related packages to latest versions ([e0cd1d1](https://github.com/Garcia-Ventures/TallyHo/commit/e0cd1d196eb65b164bf5cf267bb4409d6ef04f41))
* **deps:** update react-native-worklets to version 0.13.1 ([4327ac7](https://github.com/Garcia-Ventures/TallyHo/commit/4327ac7273b6d54410c06a75b4fe8067bbf622b5))
* **deps:** upgrade expo and related packages to version 58 ([ff30a64](https://github.com/Garcia-Ventures/TallyHo/commit/ff30a648d5d4a172a8f995a7e1c13ca2e1a9deaf))


### Miscellaneous Chores

* update @types/node and undici-types versions ([8e8d42f](https://github.com/Garcia-Ventures/TallyHo/commit/8e8d42f127f26e817e73159c9d1b6d34da25e9df))
* update wrangler schema URL and add previews section ([e7268bd](https://github.com/Garcia-Ventures/TallyHo/commit/e7268bda379356462486a6f02f94d2cb76bb2367))
* upgrade Node.js and TypeScript configurations ([5e95f1f](https://github.com/Garcia-Ventures/TallyHo/commit/5e95f1fa0714a0663eebf0f5261da522ae16f8db))

## [1.4.5](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.4...tally-ho-v1.4.5) (2026-10-06)


### Performance Improvements

* **index:** optimize recentMatches winner calculation ([#66](https://github.com/Garcia-Ventures/TallyHo/issues/66)) ([28c9b45](https://github.com/Garcia-Ventures/TallyHo/commit/28c9b45500a0ab96289a357ff7b96ef469c9ade5))


### Code Refactoring

* **logger:** inline environment checks for dead-code elimination ([#69](https://github.com/Garcia-Ventures/TallyHo/issues/69)) ([576b846](https://github.com/Garcia-Ventures/TallyHo/commit/576b8461ecaeba40732003be9807dd7a659a7604))
* **logger:** remove console.warn from logWarn ([#68](https://github.com/Garcia-Ventures/TallyHo/issues/68)) ([fcc1273](https://github.com/Garcia-Ventures/TallyHo/commit/fcc127375dad93f4dc2a021db2b75a5906c7cb67))


### Build System

* **deps:** bump @revenuecat/purchases-js from 1.59.0 to 1.65.0 ([#72](https://github.com/Garcia-Ventures/TallyHo/issues/72)) ([9fb3759](https://github.com/Garcia-Ventures/TallyHo/commit/9fb3759295b175fc05fc15f32e3e6b2dd154cfd1))
* **deps:** bump @sentry/react-native from 8.25.0 to 8.29.0 ([#74](https://github.com/Garcia-Ventures/TallyHo/issues/74)) ([e89470c](https://github.com/Garcia-Ventures/TallyHo/commit/e89470ca9312311f78f728c13ef5774dfb0a702a))
* **deps:** bump expo-haptics from 57.0.2 to 57.0.3 ([#75](https://github.com/Garcia-Ventures/TallyHo/issues/75)) ([d661b45](https://github.com/Garcia-Ventures/TallyHo/commit/d661b450c94148ee483530218103ebff5fabb74f))
* **deps:** bump expo-router from 57.0.20 to 57.0.24 ([#76](https://github.com/Garcia-Ventures/TallyHo/issues/76)) ([8a4e8dc](https://github.com/Garcia-Ventures/TallyHo/commit/8a4e8dc1ed4883ed2d015971a1892ca38305a0d5))
* **deps:** bump expo-updates from 57.0.21 to 57.0.24 ([#73](https://github.com/Garcia-Ventures/TallyHo/issues/73)) ([ce0b7f6](https://github.com/Garcia-Ventures/TallyHo/commit/ce0b7f657b8ef3690127de004fd2770aeb44ca48))

## [1.4.4](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.3...tally-ho-v1.4.4) (2026-09-18)


### Bug Fixes

* **lint:** update import ([88cb7ef](https://github.com/Garcia-Ventures/TallyHo/commit/88cb7eff4b17ab35de215c3812b6ac6e81d5303d))

## [1.4.3](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.2...tally-ho-v1.4.3) (2026-09-14)


### Bug Fixes

* recover already-owned purchases via restore and canonicalize Pro entitlement ([06a14b9](https://github.com/Garcia-Ventures/TallyHo/commit/06a14b9ba021e0766c7bcb5b1c3759b847bb738b))


### Performance Improvements

* Memoize `calculatePlayerTotals` ([#61](https://github.com/Garcia-Ventures/TallyHo/issues/61)) ([94f67ec](https://github.com/Garcia-Ventures/TallyHo/commit/94f67ec0fb2911431e3fec8b916ba08e84632282))
* memoize recent matches display in home screen ([#64](https://github.com/Garcia-Ventures/TallyHo/issues/64)) ([ad142d9](https://github.com/Garcia-Ventures/TallyHo/commit/ad142d9f92706d2ad80fb73af8c2118dcd67e198))


### Code Refactoring

* **analytics:** replace explicit 'any' with specific type OpenPanel ([#60](https://github.com/Garcia-Ventures/TallyHo/issues/60)) ([616b68d](https://github.com/Garcia-Ventures/TallyHo/commit/616b68d5165458484e017a684d9f89ee213afb7f))
* Replace explicit any with specific types in scoring tests ([#58](https://github.com/Garcia-Ventures/TallyHo/issues/58)) ([9dbed6f](https://github.com/Garcia-Ventures/TallyHo/commit/9dbed6fe6af4b5ff1ba7925adb9ec068066ad338))


### Tests

* add unit tests for game constants in src/types/game.test.ts ([#62](https://github.com/Garcia-Ventures/TallyHo/issues/62)) ([1970ab4](https://github.com/Garcia-Ventures/TallyHo/commit/1970ab43281776c41ef5b6ab2aaf848b648e5da3))
* replace `any` with specific types in scoring tests ([#63](https://github.com/Garcia-Ventures/TallyHo/issues/63)) ([bad616b](https://github.com/Garcia-Ventures/TallyHo/commit/bad616bd28c8d75a36861cd70f82ff477c3de033))
* replace explicit any with unknown assertion in scoring utility tests ([#52](https://github.com/Garcia-Ventures/TallyHo/issues/52)) ([175f9f3](https://github.com/Garcia-Ventures/TallyHo/commit/175f9f33eee784141e54ad0f394690bf6a28bda4))


### Miscellaneous Chores

* add explicit return type to dismissToast ([#53](https://github.com/Garcia-Ventures/TallyHo/issues/53)) ([fb3dcf5](https://github.com/Garcia-Ventures/TallyHo/commit/fb3dcf5ff4d27b1e7b0757ab9798ecf4b000e174))
* Add explicit return type to getCustomerInfo ([#55](https://github.com/Garcia-Ventures/TallyHo/issues/55)) ([a4db729](https://github.com/Garcia-Ventures/TallyHo/commit/a4db7294abe730f897fd5152ff8b64c7ecc97861))
* add explicit return type to useSafeRouter ([#54](https://github.com/Garcia-Ventures/TallyHo/issues/54)) ([1e14ecc](https://github.com/Garcia-Ventures/TallyHo/commit/1e14ecc71eb43bcdfa5cff799c6d785b2ce04832))
* add explicit return types to exported functions in toast.tsx ([#56](https://github.com/Garcia-Ventures/TallyHo/issues/56)) ([1efd1c3](https://github.com/Garcia-Ventures/TallyHo/commit/1efd1c3732e3aa5f4a50cceda987b24414dd4303))
* rename sentry project slug from react-native to tallyho ([9446854](https://github.com/Garcia-Ventures/TallyHo/commit/944685470611ff47bffcd30928bd92109e01883a))

## [1.4.2](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.1...tally-ho-v1.4.2) (2026-09-10)


### Bug Fixes

* resolve Sentry integration web incompatibility and add crypto fallback for Hermes environments ([79bebbf](https://github.com/Garcia-Ventures/TallyHo/commit/79bebbfffe362ca70f60fabb32317ce5fcffb751))


### Code Refactoring

* implement centralized logger utility and replace console statements across services ([9c43313](https://github.com/Garcia-Ventures/TallyHo/commit/9c43313e06eb70a39acf474ab3e42952f56b70ba))


### Miscellaneous Chores

* define custom changelog sections in release-please configuration ([523e9a8](https://github.com/Garcia-Ventures/TallyHo/commit/523e9a8fc525d74e2210dfe15e25294d42c76a25))

## [1.4.1](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.4.0...tally-ho-v1.4.1) (2026-09-08)


### Bug Fixes

* downgrade lightningcss to 1.30.1 to resolve native bundling issues and add dependabot ignore rule ([a0199eb](https://github.com/Garcia-Ventures/TallyHo/commit/a0199eb31039f3515654b45a34870183d29da351))
* remove API key from console log ([#46](https://github.com/Garcia-Ventures/TallyHo/issues/46)) ([e09ddcb](https://github.com/Garcia-Ventures/TallyHo/commit/e09ddcbfe8082458b05faedb507b354044f6de67))

## [1.4.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.3.1...tally-ho-v1.4.0) (2026-09-05)


### Features

* add EAS build quota monitoring script and CI integration to release workflow ([e52b1e4](https://github.com/Garcia-Ventures/TallyHo/commit/e52b1e4f3a72a4a1d235e6b305205207f9a3076b))
* implement fingerprint-based native change detection and integrate into CI workflows ([3b7e903](https://github.com/Garcia-Ventures/TallyHo/commit/3b7e903fc3ce795f7251bd426159d959c3a1e75e))
* implement weekly release train workflow to optimize EAS build quota usage via native change detection and OTA updates ([cd1d856](https://github.com/Garcia-Ventures/TallyHo/commit/cd1d856b7d449846be4758465e58497ea720f236))

## [1.3.1](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.3.0...tally-ho-v1.3.1) (2026-08-31)


### Performance Improvements

* memoize calculatePlayerTotals in ScoreboardView ([#24](https://github.com/Garcia-Ventures/TallyHo/issues/24)) ([9902f6f](https://github.com/Garcia-Ventures/TallyHo/commit/9902f6ffa8592261781046722a450f39fbe75f5e))

## [1.3.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.2.0...tally-ho-v1.3.0) (2026-08-25)


### Features

* add eas-build-safe wrapper to handle and report Expo build quota limits gracefully in CI ([f5d48e3](https://github.com/Garcia-Ventures/TallyHo/commit/f5d48e3eb7f5c63abfe3715252149873fef8a986))
* enhance validation script with Maestro syntax checks, build steps, and comprehensive CLI flags for CI/CD workflows ([3d852a5](https://github.com/Garcia-Ventures/TallyHo/commit/3d852a507611588d9658162c2858a031ad916428))


### Bug Fixes

* remove hardcoded default API key for RevenueCat on Android ([#21](https://github.com/Garcia-Ventures/TallyHo/issues/21)) ([0e016b3](https://github.com/Garcia-Ventures/TallyHo/commit/0e016b3be6e5b72ac22970f58d663f74229f0784))
* update hook permisions ([1780d73](https://github.com/Garcia-Ventures/TallyHo/commit/1780d735180060532a5009f0c9c85f7c2f30a128))


### Performance Improvements

* **playmodeview:** memoize calculatePlayerTotals ([#20](https://github.com/Garcia-Ventures/TallyHo/issues/20)) ([b43fd67](https://github.com/Garcia-Ventures/TallyHo/commit/b43fd675138a5bfe217585e8ec12502697cc0aca))

## [1.2.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.1.0...tally-ho-v1.2.0) (2026-08-23)


### Features

* add dark mode support for app assets and integrate custom branding across UI components ([957b384](https://github.com/Garcia-Ventures/TallyHo/commit/957b38463a55bf1b225a6b7849a43afde1e5f16d))
* add horizontal, stacked, and primary logo assets ([1bdf9b9](https://github.com/Garcia-Ventures/TallyHo/commit/1bdf9b96d13af48ae438da17b37a11a4c21eeedd))
* add local EAS build scripts and update documentation while removing redundant version tracking from app config ([7b91e2c](https://github.com/Garcia-Ventures/TallyHo/commit/7b91e2c3d47ab39240b413af6ea45f4dc62ef480))
* polyfill Array and String at methods and configure Sentry error ignore filters ([ed5e634](https://github.com/Garcia-Ventures/TallyHo/commit/ed5e63406bd53f39cc5a7c86f1fafb7aeca5cdeb))


### Bug Fixes

* local builds ([f28bf0a](https://github.com/Garcia-Ventures/TallyHo/commit/f28bf0a6cc831a88ea298f1c99e6a917c3237967))
* **styles:** correct button size rendering and ux ([9016079](https://github.com/Garcia-Ventures/TallyHo/commit/901607975485dcb85591a0b6113dd1c9ec4add19))
* update RevenueCat API key and add validation check for initialization ([40673db](https://github.com/Garcia-Ventures/TallyHo/commit/40673dbb32f930f80d4ba468b6db6e801d0e7ad7))

## [1.1.0](https://github.com/Garcia-Ventures/TallyHo/compare/tally-ho-v1.0.3...tally-ho-v1.1.0) (2026-08-19)


### Features

* add automated semver versioning script and update package.json commands ([e5bee50](https://github.com/Garcia-Ventures/TallyHo/commit/e5bee501057fdcfeb2028a9e626d35edf87cde9a))
* add CustomHeader component and integrate it into stack navigation for web, and update settings screen max width ([3eafac0](https://github.com/Garcia-Ventures/TallyHo/commit/3eafac047ef7adb6a74c0aa8230a6eb2a22e2c77))
* add dependabot configuration for bun package manager ([c320f1f](https://github.com/Garcia-Ventures/TallyHo/commit/c320f1fc4153c04717e28510af84298504be562a))
* add expo-application dependency ([2b609f8](https://github.com/Garcia-Ventures/TallyHo/commit/2b609f8cc5f5ce815e598ccb4a9d142873c37205))
* add native haptic, audio, and confetti celebration services for improved UX ([f76aaab](https://github.com/Garcia-Ventures/TallyHo/commit/f76aaab0728cfaf7bbe424fc75369daa5032665b))
* add optional email support to purchase flow, improve customer center status handling, and enhance web session management ([539f396](https://github.com/Garcia-Ventures/TallyHo/commit/539f3965d93c2c697754ea4c989b5835f423597d))
* add setup-ui-native agent skill for @gv-tech/ui-native configuration ([7f7b5a3](https://github.com/Garcia-Ventures/TallyHo/commit/7f7b5a3835ffc9a132be6dc1a3528ebedd16a875))
* add victory screenshot asset and update input field heights in GameSetupModal ([770fb8c](https://github.com/Garcia-Ventures/TallyHo/commit/770fb8ca46696cdf56e0dc4a89b5d281df4d3f18))
* add wrangler.jsonc configuration for Cloudflare Pages deployment ([b5617a4](https://github.com/Garcia-Ventures/TallyHo/commit/b5617a4ee0510dca5fa5bd031cd03822254dece6))
* automate versioning, changelog generation, and EAS distribution using Google release-please ([0d7f2e5](https://github.com/Garcia-Ventures/TallyHo/commit/0d7f2e54d415aa6824af9c53e597cbdad5bfe64b))
* configure Expo Updates with runtime versioning and required Android permissions ([d372cfd](https://github.com/Garcia-Ventures/TallyHo/commit/d372cfd5b2724677b0a05a73d18610799578dcc2))
* configure Vitest with coverage support and update dependencies ([5e10f42](https://github.com/Garcia-Ventures/TallyHo/commit/5e10f4263719780085b491cc1561f2e9f57d04d9))
* enhance RemoveAdsModal analytics with comprehensive tracking for impressions, interactions, and purchase events ([a9a2b16](https://github.com/Garcia-Ventures/TallyHo/commit/a9a2b16c65d2bb7906754cbce2fd98677bec9702))
* expand purchase options with tiered TallyHo Pro plans and add customer center support ([6439e09](https://github.com/Garcia-Ventures/TallyHo/commit/6439e093b26eecd8b8a5ae8d62fa1fa783a5b31b))
* implement automated changelog generation and GitHub release workflow with conventional commits support ([4caaed9](https://github.com/Garcia-Ventures/TallyHo/commit/4caaed9e898c963ad5f334bbfc1af0be2bbff45c))
* implement comprehensive haptic and sound effect service with global event triggers ([14b4a9f](https://github.com/Garcia-Ventures/TallyHo/commit/14b4a9f3812e65921a1f5bb85f223251353ed41c))
* implement cross-platform toast notifications and update restore purchase flow with email-based lookup support ([0703004](https://github.com/Garcia-Ventures/TallyHo/commit/07030046ae5b5a03fb16b149c7cc431c89d8202d))
* implement expo-router navigation and main UI screens for game management ([4cdeb9a](https://github.com/Garcia-Ventures/TallyHo/commit/4cdeb9ad4c6c023b34e0a616a5661236166ca293))
* implement in-app monetization with ad-free state management, configuration, and UI banners. ([72a1ba3](https://github.com/Garcia-Ventures/TallyHo/commit/72a1ba34b9969b59a8408c23f0154b32b5a105e8))
* implement multi-platform analytics service using OpenPanel for web and native targets ([410e3e9](https://github.com/Garcia-Ventures/TallyHo/commit/410e3e924066f68dc50b0d5057bc028f0a82ef5b))
* implement native ScoreboardView with animated flip transition and supporting modular components ([4e18648](https://github.com/Garcia-Ventures/TallyHo/commit/4e1864829f425241cf9097acb451376956e3b163))
* implement play mode state, sound effects, and enhanced game progression logic ([5e05b93](https://github.com/Garcia-Ventures/TallyHo/commit/5e05b93ffa352aceaff6c5b56ca9d06105a29d91))
* implement privacy policy screen, update store assets, and refactor settings UI for improved layout and feedback submission. ([2367bd1](https://github.com/Garcia-Ventures/TallyHo/commit/2367bd177d014e81d7941876b90a33deb69839ef))
* implement route-based modal navigation and redesign Game Over screen UI ([257f605](https://github.com/Garcia-Ventures/TallyHo/commit/257f6053a910bf8607e3bdc944750d515c11571c))
* implement settings modal, add UI dependencies, and document Google Play privacy compliance ([942f278](https://github.com/Garcia-Ventures/TallyHo/commit/942f278e469d1f2a5f36b624a80a052a3c279624))
* implement system-wide theme support with dynamic dark mode switching ([96e5f2b](https://github.com/Garcia-Ventures/TallyHo/commit/96e5f2b4167fc7f0ef5cf842164306250bcad4e1))
* improve subscription management flow by adding management URL support and cross-platform fallbacks ([bc9ef23](https://github.com/Garcia-Ventures/TallyHo/commit/bc9ef2308af2b01c99234063900720d38f074ab3))
* initialize Expo project configuration and EAS build profiles ([79ea27f](https://github.com/Garcia-Ventures/TallyHo/commit/79ea27fcbf62c11e827ac83df20ae3423b463274))
* initialize native project structures with Expo integration and Sentry configuration ([edfe11b](https://github.com/Garcia-Ventures/TallyHo/commit/edfe11bf2c29e0574254bcb707049d279d8a0550))
* initialize TallyHo project structure with scoreboard management and game UI components ([6c5498e](https://github.com/Garcia-Ventures/TallyHo/commit/6c5498e88b6d27791f60f41d370e14d581fc2da4))
* integrate live RevenueCat offerings and restrict developer settings to debug mode ([7d9f23a](https://github.com/Garcia-Ventures/TallyHo/commit/7d9f23a1ad8b22f279fb66cdc17793a64ca2f0b9))
* integrate NativeWind for styling and implement isomorphic storage layer ([8d60e0e](https://github.com/Garcia-Ventures/TallyHo/commit/8d60e0e7dc1bb908f461f962fbb0e07750c4016d))
* integrate OpenPanel analytics with tracking for game and settings events ([3565697](https://github.com/Garcia-Ventures/TallyHo/commit/3565697302150dc49c4c12b99dcf6c2de83d60c0))
* integrate RevenueCat for ad-free IAP and implement dynamic ad impression tracking ([5a43d40](https://github.com/Garcia-Ventures/TallyHo/commit/5a43d40ff06acb1998b2322751a93fb71aad26b6))
* integrate Sentry error tracking, add CI/CD pipelines, and document release and store procedures. ([c5f71d2](https://github.com/Garcia-Ventures/TallyHo/commit/c5f71d219f4a3904e591556380dcd5e3cf44a873))
* introduce ScreenContainer component and standardize layout across app screens and modals ([e471ad9](https://github.com/Garcia-Ventures/TallyHo/commit/e471ad91e2547d05ac4121372e4ed88335205877))
* migrate web payment services from Stripe to RevenueCat SDK ([ab2417c](https://github.com/Garcia-Ventures/TallyHo/commit/ab2417cbb296f6dff210311555ca414442a931b8))
* move AdBannerCard component to top of home screen layout ([7c1e824](https://github.com/Garcia-Ventures/TallyHo/commit/7c1e8241853feb2f15d1a8c1db7694b27f2d9081))
* transform repository from base template to Tally Ho scorekeeping application including assets and updated documentation ([008fa8e](https://github.com/Garcia-Ventures/TallyHo/commit/008fa8e1f78e15037d33b4a87a18eedcb1a5913f))


### Bug Fixes

* downgrade lightningcss to 1.30.1 and remove css layer syntax from global imports ([968efb6](https://github.com/Garcia-Ventures/TallyHo/commit/968efb69fcc8344d22f48ca294de5334c1fbaba1))
* remove fixed height from preset card to prevent content clipping ([b1aea14](https://github.com/Garcia-Ventures/TallyHo/commit/b1aea14a04942e80b97cddf4f2bec5bb4a75b1db))
* update RevenueCat API key resolution logic to support platform-specific keys and remove hardcoded test key ([0589593](https://github.com/Garcia-Ventures/TallyHo/commit/058959353765bf011f550176f8c77ed6a343b069))

## [1.0.3] - 2026-08-18

### Added
- integrate live RevenueCat offerings and restrict developer settings to debug mode
- enhance RemoveAdsModal analytics with comprehensive tracking for impressions, interactions, and purchase events
- expand purchase options with tiered TallyHo Pro plans and add customer center support
- integrate RevenueCat for ad-free IAP and implement dynamic ad impression tracking
- implement multi-platform analytics service using OpenPanel for web and native targets

### Fixed
- update RevenueCat API key resolution logic to support platform-specific keys and remove hardcoded test key

### Changed
- restructure documentation directory to improve organization and maintainability.

## [1.0.2] - 2026-08-13

### Added
- add expo-application dependency

### Changed
- simplify analytics initialization by replacing safeRequire with direct imports and inline error handling

## [1.0.1] - 2026-08-13

### Added
- add automated semver versioning script and update package.json commands
- integrate OpenPanel analytics with tracking for game and settings events
- implement automated changelog generation and GitHub release workflow with conventional commits support
- initialize native project structures with Expo integration and Sentry configuration
- configure Expo Updates with runtime versioning and required Android permissions
- move AdBannerCard component to top of home screen layout
- implement in-app monetization with ad-free state management, configuration, and UI banners.
- add CustomHeader component and integrate it into stack navigation for web, and update settings screen max width
- add victory screenshot asset and update input field heights in GameSetupModal
- implement privacy policy screen, update store assets, and refactor settings UI for improved layout and feedback submission.
- add dependabot configuration for bun package manager
- integrate Sentry error tracking, add CI/CD pipelines, and document release and store procedures.
- add setup-ui-native agent skill for @gv-tech/ui-native configuration
- implement comprehensive haptic and sound effect service with global event triggers
- introduce ScreenContainer component and standardize layout across app screens and modals
- add wrangler.jsonc configuration for Cloudflare Pages deployment
- implement system-wide theme support with dynamic dark mode switching
- implement settings modal, add UI dependencies, and document Google Play privacy compliance
- implement route-based modal navigation and redesign Game Over screen UI
- transform repository from base template to Tally Ho scorekeeping application including assets and updated documentation
- integrate NativeWind for styling and implement isomorphic storage layer
- initialize Expo project configuration and EAS build profiles
- implement expo-router navigation and main UI screens for game management
- add native haptic, audio, and confetti celebration services for improved UX
- implement native ScoreboardView with animated flip transition and supporting modular components
- implement play mode state, sound effects, and enhanced game progression logic
- initialize TallyHo project structure with scoreboard management and game UI components

### Fixed
- downgrade lightningcss to 1.30.1 and remove css layer syntax from global imports
- remove fixed height from preset card to prevent content clipping

### Changed
- centralize color theme configuration in a new palette constant and integrate across application components
- standardize modal navigation and headers using global Stack configuration with custom Back and Close buttons.
- standardize flex-1 layouts across scroll views and screen containers to improve responsiveness
- enhance game-over flow by adding support for historical matches, scrollable containers, and an improved victory podium layout.
- add full storage reset capability and consolidate settings management logic
- standardize keypad button height and text vertical alignment across modal and play view
- add optional header support to ScreenContainer and update components to utilize the new layout pattern
- update confetti animation logic and standardize modal layout structure across components
- wrap component content in a centered container for improved tablet and wide-screen responsiveness
- migrate ScoreboardView components to use consistent UI library primitives and design tokens
- remove web-specific components and assets to finalize transition to mobile-only codebase
- update component imports to use explicit .native file extensions
- migrate game state, player library, and settings management to dedicated Zustand stores

## [1.0.0] - 2026-08-11

### Added

- **Game Engine & Scoring**: Multi-player scoring engine supporting `RACE_HIGH`, `RACE_LOW`, and `FIXED_ROUNDS` target win conditions.
- **Game Presets**: Instant match templates for Rummy (500), Uno, Pass the Pigs, Qwirkle, and custom match creation.
- **Paper-Tactile UI Design**: Custom warm theme palette (`#FDFBF7`), card flip transitions, and accessible numeric keypad modal.
- **Victory Celebrations**: Winner podium modal with statistics summary and confetti canvas celebrations.
- **Audio & Haptic Feedback**: Custom sound effects (keypad entry, round submission, winner fanfares) and tactile haptics.
- **Privacy & Storage**: 100% offline local persistence using Zustand and AsyncStorage with zero tracking or mandatory accounts.
- **Monetization**: Non-intrusive ad placement (home bottom banner + game over card) with $1.99 lifetime "Remove Ads" unlock and ad-blocker fallback.
- **Sentry Observability**: Integrated `@sentry/react-native` for real-time error logging and performance tracing.
- **CI/CD & Native Builds**: Automated GitHub Actions workflows and EAS Build setup for production Android App Bundle (.aab) and iOS binaries.
