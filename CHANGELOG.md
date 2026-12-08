# Change Log

## 8.3.6

### Patch Changes

- print single-member unions without a leading `|` on `@babel/generator` 7.29.17 and later ([#197](https://github.com/sanity-io/codegen/pull/197)) ([c747a95](https://github.com/sanity-io/codegen/commit/c747a9537711c5a1ef7acf62bd28833c0ce0717d))

## 8.3.5

### Patch Changes

- **deps:** allow groq v7 alongside v6 ([#195](https://github.com/sanity-io/codegen/pull/195)) ([2750303](https://github.com/sanity-io/codegen/commit/2750303049877fce4808fb6ba25e020a44e64b1c))

## 8.3.4

### Patch Changes

- release with changesets and npm trusted publishing ([#192](https://github.com/sanity-io/codegen/pull/192)) ([3eaf6b0](https://github.com/sanity-io/codegen/commit/3eaf6b055f7af500a20569f11d0be54712ca95eb))

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.3.3](https://github.com/sanity-io/codegen/compare/codegen-v8.3.2...codegen-v8.3.3) (2026-11-20)


### Bug Fixes

* **deps:** update sanity-tooling ([#163](https://github.com/sanity-io/codegen/issues/163)) ([008fec8](https://github.com/sanity-io/codegen/commit/008fec8a068143bb4d3d2063dc55a20bf9d0423f))
* pick up groq-js select() typing ([#189](https://github.com/sanity-io/codegen/issues/189)) ([336e631](https://github.com/sanity-io/codegen/commit/336e631bdd819fddfd877ff218906bb0aa14b7c2))

## [8.3.2](https://github.com/sanity-io/codegen/compare/codegen-v8.3.1...codegen-v8.3.2) (2026-11-19)


### Bug Fixes

* pick up groq-js defined() filter narrowing ([#186](https://github.com/sanity-io/codegen/issues/186)) ([b7e426a](https://github.com/sanity-io/codegen/commit/b7e426ab26a40ef9b9232232ae17ab6543683fa8))

## [8.3.1](https://github.com/sanity-io/codegen/compare/codegen-v8.3.0...codegen-v8.3.1) (2026-11-11)


### Bug Fixes

* read multi-digit and spaced slice bounds when substituting slice params ([#179](https://github.com/sanity-io/codegen/issues/179)) ([aa03469](https://github.com/sanity-io/codegen/commit/aa03469b8f07db4d315e78b15ba28a3748c38e67))
* stop typegen looping on a template-literal helper argument ([#184](https://github.com/sanity-io/codegen/issues/184)) ([5c723fe](https://github.com/sanity-io/codegen/commit/5c723fe355db3e2e3734dd152e76184d0616034e))

## [8.3.0](https://github.com/sanity-io/codegen/compare/codegen-v8.2.0...codegen-v8.3.0) (2026-10-22)


### Features

* export SchemaTypeGenerator ([#176](https://github.com/sanity-io/codegen/issues/176)) ([9a52bd6](https://github.com/sanity-io/codegen/commit/9a52bd6dc61aba80f84fa6bbc1d08c5f2d709633))

## [8.2.0](https://github.com/sanity-io/codegen/compare/codegen-v8.1.1...codegen-v8.2.0) (2026-10-07)


### Features

* register schema and query types per resource ([#170](https://github.com/sanity-io/codegen/issues/170)) ([99f0192](https://github.com/sanity-io/codegen/commit/99f0192edae1ad183c24889570f457355287eaa4))
* type App SDK projections per resource ([#171](https://github.com/sanity-io/codegen/issues/171)) ([305875d](https://github.com/sanity-io/codegen/commit/305875dc44367725e80204a22684c613c2538048))

## [8.1.1](https://github.com/sanity-io/codegen/compare/codegen-v8.1.0...codegen-v8.1.1) (2026-09-18)


### Bug Fixes

* replace debug with obug ([#167](https://github.com/sanity-io/codegen/issues/167)) ([bc74869](https://github.com/sanity-io/codegen/commit/bc74869e70e9d16886eb9a32579f82b31ff1c061))

## [8.1.0](https://github.com/sanity-io/codegen/compare/codegen-v8.0.0...codegen-v8.1.0) (2026-09-03)


### Features

* register query result types globally and bridge older @sanity/client releases ([#161](https://github.com/sanity-io/codegen/issues/161)) ([e6ba729](https://github.com/sanity-io/codegen/commit/e6ba729bfc77556ffe79a68d7eece9082f88eebd))


### Performance Improvements

* replace Zod with Valibot for smaller install size ([#158](https://github.com/sanity-io/codegen/issues/158)) ([466edc7](https://github.com/sanity-io/codegen/commit/466edc782e19b65cbc0047f8d9a4c26104e5a2dd))

## [8.0.0](https://github.com/sanity-io/codegen/compare/codegen-v7.0.3...codegen-v8.0.0) (2026-07-27)


### ⚠ BREAKING CHANGES

* drop cli, expose library API methods, drop node 20 ([#148](https://github.com/sanity-io/codegen/issues/148))

### Features

* drop cli, expose library API methods, drop node 20 ([#148](https://github.com/sanity-io/codegen/issues/148)) ([e537087](https://github.com/sanity-io/codegen/commit/e53708731431c8e4299c514e5897e742d7cb812e))


### Bug Fixes

* **deps:** bump groq-js to ^2.0.0 ([#151](https://github.com/sanity-io/codegen/issues/151)) ([fe9b8e1](https://github.com/sanity-io/codegen/commit/fe9b8e1b1b8af70fbe685d7165668e186cc2b59d))

## [7.0.3](https://github.com/sanity-io/codegen/compare/codegen-v7.0.2...codegen-v7.0.3) (2026-06-15)


### Bug Fixes

* **deps:** update sanity-tooling ([#145](https://github.com/sanity-io/codegen/issues/145)) ([32043b6](https://github.com/sanity-io/codegen/commit/32043b6b8cb3d530d2b05e6dda19ef938f14793c))

## [7.0.2](https://github.com/sanity-io/codegen/compare/codegen-v7.0.1...codegen-v7.0.2) (2026-06-11)


### Bug Fixes

* **deps:** bump groq and sanity to ^6.0.0 ([#141](https://github.com/sanity-io/codegen/issues/141)) ([4438161](https://github.com/sanity-io/codegen/commit/443816106d89c2c069753a64e873a625efcf2311))

## [7.0.1](https://github.com/sanity-io/codegen/compare/codegen-v7.0.0...codegen-v7.0.1) (2026-06-04)


### Bug Fixes

* **deps:** update dependency reselect to ^5.2.0 ([#127](https://github.com/sanity-io/codegen/issues/127)) ([c1ef81e](https://github.com/sanity-io/codegen/commit/c1ef81e3cb81c29d0a8e180ee48f60939ac83d9d))
* **deps:** update dependency zod to ^4.4.3 ([#128](https://github.com/sanity-io/codegen/issues/128)) ([1d86369](https://github.com/sanity-io/codegen/commit/1d86369dde1b54bdd183c11d551ebd6bac989237))
* **deps:** update oclif-tooling to ^4.23.10 ([#129](https://github.com/sanity-io/codegen/issues/129)) ([c0f9935](https://github.com/sanity-io/codegen/commit/c0f99353342b180b585c9d7a899e3e4601208709))
* **deps:** update sanity-tooling ([#111](https://github.com/sanity-io/codegen/issues/111)) ([58fc593](https://github.com/sanity-io/codegen/commit/58fc59395ec5b745fd421841e18e66fb250f985b))

## [7.0.0](https://github.com/sanity-io/codegen/compare/codegen-v6.1.2...codegen-v7.0.0) (2026-06-04)


### ⚠ BREAKING CHANGES

* update @sanity/cli-core peer dep to ^2 for vite 8 support ([#120](https://github.com/sanity-io/codegen/issues/120))

### Features

* update @sanity/cli-core peer dep to ^2 for vite 8 support ([#120](https://github.com/sanity-io/codegen/issues/120)) ([d1f4956](https://github.com/sanity-io/codegen/commit/d1f4956ad4f1938393f195a02b020521128e7d5d))


### Bug Fixes

* **deps:** Update babel monorepo to ^7.29.7 ([#122](https://github.com/sanity-io/codegen/issues/122)) ([5db211e](https://github.com/sanity-io/codegen/commit/5db211ef80fcbdf77c4b3853974199e50a435fba))
* **deps:** Update linters to ^3.8.3 ([#123](https://github.com/sanity-io/codegen/issues/123)) ([7c05650](https://github.com/sanity-io/codegen/commit/7c05650a5669a0335f7cfeb6c68a430b9bdce0da))
* **deps:** update sanity-tooling to v2 ([#132](https://github.com/sanity-io/codegen/issues/132)) ([5a349f1](https://github.com/sanity-io/codegen/commit/5a349f17b953aaf2b295eabff56273d792c7d936))

## [6.1.2](https://github.com/sanity-io/codegen/compare/codegen-v6.1.1...codegen-v6.1.2) (2026-06-04)


### Bug Fixes

* move @sanity/telemetry from peerDependencies to dependencies ([#116](https://github.com/sanity-io/codegen/issues/116)) ([4697e9e](https://github.com/sanity-io/codegen/commit/4697e9ec095af7e18e948c620708692a5506f6f2))

## [6.1.1](https://github.com/sanity-io/codegen/compare/codegen-v6.1.0...codegen-v6.1.1) (2026-05-27)


### Bug Fixes

* **typegen:** emit ArrayOf helper when only queries reference it ([#114](https://github.com/sanity-io/codegen/issues/114)) ([ad09278](https://github.com/sanity-io/codegen/commit/ad092785aed793d28f0c8d694ada93bffa8f1633))

## [6.1.0](https://github.com/sanity-io/codegen/compare/codegen-v6.0.3...codegen-v6.1.0) (2026-05-08)


### Features

* add opt-in `oxfmt` formatter support for `formatGeneratedCode` ([#103](https://github.com/sanity-io/codegen/issues/103)) ([4e9da1c](https://github.com/sanity-io/codegen/commit/4e9da1c7bd5fb641b5899c37c18d498ba0ed0122))

## [6.0.3](https://github.com/sanity-io/codegen/compare/codegen-v6.0.2...codegen-v6.0.3) (2026-04-30)


### Bug Fixes

* **deps:** update dependency lodash-es to ^4.18.1 ([#106](https://github.com/sanity-io/codegen/issues/106)) ([b1ce484](https://github.com/sanity-io/codegen/commit/b1ce4840cfb373377abfc3b86be64b2f96c90dda))
* **deps:** update sanity-tooling ([#104](https://github.com/sanity-io/codegen/issues/104)) ([06f8e87](https://github.com/sanity-io/codegen/commit/06f8e876b3eed18d517934b5bde7ac4fb07c496e))
* **lockfile:** update dependency lodash-es to v4.18.1 [security] ([#100](https://github.com/sanity-io/codegen/issues/100)) ([f24aceb](https://github.com/sanity-io/codegen/commit/f24aceb71483b2bebec00ad551bbba7b845b9b9e))

## [6.0.2](https://github.com/sanity-io/codegen/compare/codegen-v6.0.1...codegen-v6.0.2) (2026-03-31)


### Bug Fixes

* **deps:** Update babel monorepo ([#72](https://github.com/sanity-io/codegen/issues/72)) ([21dedc5](https://github.com/sanity-io/codegen/commit/21dedc5f0b664b85b80229c2b38df2206f9804c8))
* **deps:** update sanity-tooling ([#89](https://github.com/sanity-io/codegen/issues/89)) ([0d7f0bf](https://github.com/sanity-io/codegen/commit/0d7f0bf0b852ae63cadb16b410cf346a5eff0260))
* **deps:** update sanity-tooling ([#97](https://github.com/sanity-io/codegen/issues/97)) ([e66e6fb](https://github.com/sanity-io/codegen/commit/e66e6fb3ef37d6918f00e20ff6767ef5b73aeebb))

## [6.0.1](https://github.com/sanity-io/codegen/compare/codegen-v6.0.0...codegen-v6.0.1) (2026-03-13)


### Bug Fixes

* fix ordering of generated output ([#78](https://github.com/sanity-io/codegen/issues/78)) ([f8d17ba](https://github.com/sanity-io/codegen/commit/f8d17ba56e9a0f4903b87e45b16bd5a785bd9b28))

## [6.0.0](https://github.com/sanity-io/codegen/compare/codegen-v5.10.1...codegen-v6.0.0) (2026-03-10)


### ⚠ BREAKING CHANGES

* Removes the standalone typegen cli command. use `sanity typegen` instead  ([#70](https://github.com/sanity-io/codegen/issues/70))

### Features

* Removes the standalone typegen cli command. use `sanity typegen` instead  ([#70](https://github.com/sanity-io/codegen/issues/70)) ([b789465](https://github.com/sanity-io/codegen/commit/b789465677c652e46e9738e6796a7b187af41266))


### Bug Fixes

* add release tags to public API symbols and fix incompatible release tags ([#67](https://github.com/sanity-io/codegen/issues/67)) ([93061d0](https://github.com/sanity-io/codegen/commit/93061d008b901ca95cc701f0bd11cd9e67646345))
* **deps:** update [@sanity](https://github.com/sanity) dependencies to latest versions ([#69](https://github.com/sanity-io/codegen/issues/69)) ([d64978b](https://github.com/sanity-io/codegen/commit/d64978b8ca91e6d51d0c1ac15ed5555e04ff04d2))
* **deps:** update oclif-tooling ([#73](https://github.com/sanity-io/codegen/issues/73)) ([e8f915d](https://github.com/sanity-io/codegen/commit/e8f915d0efc87498855aa33aa8e7dd722c1cb0fe))


### Documentation

* add CONTRIBUTING.md ([#71](https://github.com/sanity-io/codegen/issues/71)) ([6ad7538](https://github.com/sanity-io/codegen/commit/6ad7538dcbc0e162dd750d735801d7d973b0d3b6))

## [5.10.1](https://github.com/sanity-io/codegen/compare/codegen-v5.10.0...codegen-v5.10.1) (2026-02-24)


### Bug Fixes

* **deps:** update dependency prettier to ^3.8.1 ([#54](https://github.com/sanity-io/codegen/issues/54)) ([c8d5781](https://github.com/sanity-io/codegen/commit/c8d5781cc0557b1f54d591ff5975cb07d6f7bb89))
* **deps:** update oclif-tooling ([#55](https://github.com/sanity-io/codegen/issues/55)) ([2a61786](https://github.com/sanity-io/codegen/commit/2a61786fbc7eee28c8a80a133a7538fbf5b88e09))
* **deps:** update sanity-tooling ([#57](https://github.com/sanity-io/codegen/issues/57)) ([5898b53](https://github.com/sanity-io/codegen/commit/5898b5379d132e910211586995e6b975815c517f))

## [5.10.0](https://github.com/sanity-io/codegen/compare/codegen-v5.9.4...codegen-v5.10.0) (2026-02-23)


### Features

* **resolver:** resolve member expression when traversing query expressions ([709b251](https://github.com/sanity-io/codegen/commit/709b2519a54f15e70b8a70b2659a3ba5b3c4a070))

## [5.9.4](https://github.com/sanity-io/codegen/compare/codegen-v5.9.3...codegen-v5.9.4) (2026-02-19)


### Bug Fixes

* **deps:** update sanity-tooling ([4016498](https://github.com/sanity-io/codegen/commit/40164982dc535ddbcf0c440f89597b2fb1754de0))

## [5.9.3](https://github.com/sanity-io/codegen/compare/codegen-v5.9.2...codegen-v5.9.3) (2026-02-05)


### Bug Fixes

* **cli:** bump cli dependencies ([#43](https://github.com/sanity-io/codegen/issues/43)) ([efd7a95](https://github.com/sanity-io/codegen/commit/efd7a9502260a6218bf759852e5ffb0f4883dbce))

## [5.9.2](https://github.com/sanity-io/codegen/compare/codegen-v5.9.1...codegen-v5.9.2) (2026-02-03)


### Bug Fixes

* only generate ArrayOf helper when referenced ([#40](https://github.com/sanity-io/codegen/issues/40)) ([97b28e1](https://github.com/sanity-io/codegen/commit/97b28e12beaf228415693a061503e6513070f9ba))

## [5.9.1](https://github.com/sanity-io/codegen/compare/codegen-v5.9.0...codegen-v5.9.1) (2026-02-02)


### Bug Fixes

* absolute paths, error flow and debug info ([#38](https://github.com/sanity-io/codegen/issues/38)) ([12d9528](https://github.com/sanity-io/codegen/commit/12d9528f4b152b590ff032fee6ece9e38684740b))

## [5.9.0](https://github.com/sanity-io/codegen/compare/codegen-v5.8.0...codegen-v5.9.0) (2026-01-30)


### Features

* allow calling generation with partial or no typegen config ([#36](https://github.com/sanity-io/codegen/issues/36)) ([87e0e59](https://github.com/sanity-io/codegen/commit/87e0e5942297b5b9f47caff1f2e9b3715f9c9ddc))

## [5.8.0](https://github.com/sanity-io/codegen/compare/codegen-v5.7.2...codegen-v5.8.0) (2026-01-30)


### Features

* add watchmode to typegen generate ([#32](https://github.com/sanity-io/codegen/issues/32)) ([195c641](https://github.com/sanity-io/codegen/commit/195c64134868503d77e70006064c184d82ab0ea9))

## [5.7.2](https://github.com/sanity-io/codegen/compare/codegen-v5.7.1...codegen-v5.7.2) (2026-01-27)


### Bug Fixes

* **deps:** update zod to v4.3.6 ([#18](https://github.com/sanity-io/codegen/issues/18)) ([632c50c](https://github.com/sanity-io/codegen/commit/632c50ca002b2e63a2be9808135fa45006958e4b))
* export the typegen command for internal use ([#31](https://github.com/sanity-io/codegen/issues/31)) ([4b95575](https://github.com/sanity-io/codegen/commit/4b955757fe1a30718344a239a36a0fbbe3d7ce21))

## [5.7.1](https://github.com/sanity-io/codegen/compare/codegen-v5.7.0...codegen-v5.7.1) (2026-01-26)


### Bug Fixes

* **cli:** fixes issue with missing config file ([#14](https://github.com/sanity-io/codegen/issues/14)) ([2b1d105](https://github.com/sanity-io/codegen/commit/2b1d105568bbd93fdcc046d37f2546d445f976f4))

## [5.7.0](https://github.com/sanity-io/codegen/compare/codegen-v5.6.0...codegen-v5.7.0) (2026-01-26)


### Features

* add typegen generate command ([#3](https://github.com/sanity-io/codegen/issues/3)) ([5c27b4e](https://github.com/sanity-io/codegen/commit/5c27b4e152a68ae839d53af0134d4b700f5b4fcb))


### Bug Fixes

* use unix-style paths in output to minimize git diffs ([#9](https://github.com/sanity-io/codegen/issues/9)) ([87b17fe](https://github.com/sanity-io/codegen/commit/87b17fe208b9eaf9b56a80ecdb423dc5647b188a))

## [5.6.0](https://github.com/sanity-io/sanity/compare/v5.5.0...v5.6.0) (2026-01-22)

### Features

* **codegen:** type utilities for generated types ([#11733](https://github.com/sanity-io/sanity/issues/11733)) ([682b253](https://github.com/sanity-io/sanity/commit/682b253b5bdb4656ae72ade9e97e3be0d7b2bd15)) by Kristoffer Brabrand (kristoffer@brabrand.no)

### Bug Fixes

* **deps:** Update babel monorepo to ^7.28.6 ([#11876](https://github.com/sanity-io/sanity/issues/11876)) ([c86d4fb](https://github.com/sanity-io/sanity/commit/c86d4fb25421e864811dd09eae520d7d7d54a50f)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [5.5.0](https://github.com/sanity-io/sanity/compare/v5.4.0...v5.5.0) (2026-01-19)

**Note:** Version bump only for package @sanity/codegen

## [5.4.0](https://github.com/sanity-io/sanity/compare/v5.3.1...v5.4.0) (2026-01-15)

**Note:** Version bump only for package @sanity/codegen

## [5.3.1](https://github.com/sanity-io/sanity/compare/v5.3.0...v5.3.1) (2026-01-14)

**Note:** Version bump only for package @sanity/codegen

## [5.3.0](https://github.com/sanity-io/sanity/compare/v5.2.0...v5.3.0) (2026-01-13)

### Features

* **typegen:** add ArrayOf utility type for inline object array members ([#11698](https://github.com/sanity-io/sanity/issues/11698)) ([895b404](https://github.com/sanity-io/sanity/commit/895b404899446c0dec5c5e130cefaa645fccde3e)) by Kristoffer Brabrand (kristoffer@brabrand.no)

### Bug Fixes

* **typegen:** preserve non-identifier keys in generated types ([#11736](https://github.com/sanity-io/sanity/issues/11736)) ([eaccb7a](https://github.com/sanity-io/sanity/commit/eaccb7a9502e9d50b60dc77f08ecac99c4688270)) by Noah Gentile (nkgentile@users.noreply.github.com)

## [5.2.0](https://github.com/sanity-io/sanity/compare/v5.1.0...v5.2.0) (2026-01-07)

### Features

* add @sanity/sveltekit support to typegen query detection ([#11659](https://github.com/sanity-io/sanity/issues/11659)) ([7926a94](https://github.com/sanity-io/sanity/commit/7926a94242ae4d99cf51f0b6fbacb941aab34717)) by Copilot (198982749+Copilot@users.noreply.github.com)
* **codegen:** support `.svelte` files ([#11677](https://github.com/sanity-io/sanity/issues/11677)) ([268ce47](https://github.com/sanity-io/sanity/commit/268ce47759038e1fdbbc8ba6773932999fafb75f)) by Cody Olsen (81981+stipsan@users.noreply.github.com)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.24.1 ([#11679](https://github.com/sanity-io/sanity/issues/11679)) ([ce27be7](https://github.com/sanity-io/sanity/commit/ce27be7364e6d42bdff64d2477173f60d8274a62)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* **deps:** update dependency groq-js to ^1.25.0 ([#11697](https://github.com/sanity-io/sanity/issues/11697)) ([a58262b](https://github.com/sanity-io/sanity/commit/a58262bac5a0b7c97dad514910af6c9153a37426)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [5.1.0](https://github.com/sanity-io/sanity/compare/v5.0.1...v5.1.0) (2025-12-22)

**Note:** Version bump only for package @sanity/codegen

## [5.0.1](https://github.com/sanity-io/sanity/compare/v5.0.0...v5.0.1) (2025-12-17)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.24.0 ([#11534](https://github.com/sanity-io/sanity/issues/11534)) ([e1c46d5](https://github.com/sanity-io/sanity/commit/e1c46d572cf703090eb4fd224486ebab1e6b9b4b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [5.0.0](https://github.com/sanity-io/sanity/compare/v4.22.0...v5.0.0) (2025-12-16)

### ⚠ BREAKING CHANGES

* **typegen:** return same case when generating types (#11330)

### Features

* **typegen:** memoizations, refactoring add improved progress reporting ([#10294](https://github.com/sanity-io/sanity/issues/10294)) ([5d6ac17](https://github.com/sanity-io/sanity/commit/5d6ac171739442c4db418eed8176d1845cb8181a)), closes [#8950](https://github.com/sanity-io/sanity/issues/8950) by Kristoffer Brabrand (kristoffer@brabrand.no)
* **typegen:** return same case when generating types ([#11330](https://github.com/sanity-io/sanity/issues/11330)) ([0402647](https://github.com/sanity-io/sanity/commit/0402647eb06a4dde3d1c93ebf70192c47ee52e36)) by Sindre Gulseth (sgulseth@gmail.com)

## [4.22.0](https://github.com/sanity-io/sanity/compare/v4.21.1...v4.22.0) (2025-12-16)

**Note:** Version bump only for package @sanity/codegen

## [4.21.1](https://github.com/sanity-io/sanity/compare/v4.21.0...v4.21.1) (2025-12-11)

**Note:** Version bump only for package @sanity/codegen

## [4.21.0](https://github.com/sanity-io/sanity/compare/v4.20.3...v4.21.0) (2025-12-09)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.23.0 ([#11429](https://github.com/sanity-io/sanity/issues/11429)) ([b100ba4](https://github.com/sanity-io/sanity/commit/b100ba48cf49f31c0230c92095450aa0690e7d4b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.20.3](https://github.com/sanity-io/sanity/compare/v4.20.2...v4.20.3) (2025-12-04)

**Note:** Version bump only for package @sanity/codegen

## [4.20.2](https://github.com/sanity-io/sanity/compare/v4.20.1...v4.20.2) (2025-12-04)

### Bug Fixes

* `traverse is not a function` error ([#11391](https://github.com/sanity-io/sanity/issues/11391)) ([e4ea395](https://github.com/sanity-io/sanity/commit/e4ea395c228e4bebcdfe55eb7209c908951ae235)) by Cody Olsen (81981+stipsan@users.noreply.github.com)

## [4.20.1](https://github.com/sanity-io/sanity/compare/v4.20.0...v4.20.1) (2025-12-03)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.22.0 ([#11366](https://github.com/sanity-io/sanity/issues/11366)) ([6976b77](https://github.com/sanity-io/sanity/commit/6976b77295f0959abc588fe24dbd45e246d4b217)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* ERR_REQUIRE_CYCLE_MODULE on older node, and windows resolve regression ([#11385](https://github.com/sanity-io/sanity/issues/11385)) ([bfaa1c7](https://github.com/sanity-io/sanity/commit/bfaa1c7710e4d0c2f422689ca107a7f84c37c763)) by Cody Olsen (81981+stipsan@users.noreply.github.com)
* handle asset as array member with enforce required fields ([#11370](https://github.com/sanity-io/sanity/issues/11370)) ([6cb181b](https://github.com/sanity-io/sanity/commit/6cb181b4a9f0bc64ed0c4991a3b2eb9bc6c6054f)) by Kristoffer Brabrand (kristoffer@brabrand.no)

## [4.20.0](https://github.com/sanity-io/sanity/compare/v4.19.0...v4.20.0) (2025-12-02)

**Note:** Version bump only for package @sanity/codegen

## [4.19.0](https://github.com/sanity-io/sanity/compare/v4.18.0...v4.19.0) (2025-11-25)

### Features

* **cli:** add typegen configuration through cli config ([#11135](https://github.com/sanity-io/sanity/issues/11135)) ([cfd2d9c](https://github.com/sanity-io/sanity/commit/cfd2d9c26870a7dbfebfef97ac575507f7a0edbe)) by Kristoffer Brabrand (kristoffer@brabrand.no)

## [4.18.0](https://github.com/sanity-io/sanity/compare/v4.17.0...v4.18.0) (2025-11-21)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.21.0 ([#11216](https://github.com/sanity-io/sanity/issues/11216)) ([fc8f483](https://github.com/sanity-io/sanity/commit/fc8f4832c1a80162bdc54a229f66c3af911a3d21)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.17.0](https://github.com/sanity-io/sanity/compare/v4.16.0...v4.17.0) (2025-11-20)

**Note:** Version bump only for package @sanity/codegen

## [4.16.0](https://github.com/sanity-io/sanity/compare/v4.15.0...v4.16.0) (2025-11-18)

### Bug Fixes

* **deps:** Update babel monorepo to ^7.28.5 ([#11181](https://github.com/sanity-io/sanity/issues/11181)) ([08d6e66](https://github.com/sanity-io/sanity/commit/08d6e66c0aa5cc7103da8e734c4bb151d9b0a179)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.15.0](https://github.com/sanity-io/sanity/compare/v4.14.2...v4.15.0) (2025-11-11)

**Note:** Version bump only for package @sanity/codegen

## [4.14.2](https://github.com/sanity-io/sanity/compare/v4.14.1...v4.14.2) (2025-11-07)

**Note:** Version bump only for package @sanity/codegen

## [4.14.1](https://github.com/sanity-io/sanity/compare/v4.14.0...v4.14.1) (2025-11-06)

**Note:** Version bump only for package @sanity/codegen

## [4.14.0](https://github.com/sanity-io/sanity/compare/v4.13.0...v4.14.0) (2025-11-06)

**Note:** Version bump only for package @sanity/codegen

## [4.13.0](https://github.com/sanity-io/sanity/compare/v4.12.0...v4.13.0) (2025-11-03)

### Bug Fixes

* **codegen:** handle resolution of deeply nested imports using re-exports ([#10982](https://github.com/sanity-io/sanity/issues/10982)) ([16c45f5](https://github.com/sanity-io/sanity/commit/16c45f56c1a14ae2f90ab351e6d609094daa24e2)) by Ragnar Rognstad (rognstad.ragnar@gmail.com)
* **deps:** catalog vitest, jsdom add overrides ([a54467e](https://github.com/sanity-io/sanity/commit/a54467e2e5a2b6cd0fceb46b37f3143577cb45bc)) by Bjørge Næss (bjoerge@gmail.com)

## [4.12.0](https://github.com/sanity-io/sanity/compare/v4.11.0...v4.12.0) (2025-10-28)

**Note:** Version bump only for package @sanity/codegen

## [4.11.0](https://github.com/sanity-io/sanity/compare/v4.10.3...v4.11.0) (2025-10-21)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.20.0 ([#10852](https://github.com/sanity-io/sanity/issues/10852)) ([ae0f0c7](https://github.com/sanity-io/sanity/commit/ae0f0c78f89281b48f0dec0340ae55acf51c768b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.10.3](https://github.com/sanity-io/sanity/compare/v4.10.2...v4.10.3) (2025-10-14)

**Note:** Version bump only for package @sanity/codegen

## [4.10.2](https://github.com/sanity-io/sanity/compare/v4.10.1...v4.10.2) (2025-09-30)

**Note:** Version bump only for package @sanity/codegen

## [4.10.1](https://github.com/sanity-io/sanity/compare/v4.10.0...v4.10.1) (2025-09-25)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.19.0 ([#10751](https://github.com/sanity-io/sanity/issues/10751)) ([0e61cf3](https://github.com/sanity-io/sanity/commit/0e61cf345b61c49a2408c40210e60aa165ea8a97))

## [4.10.0](https://github.com/sanity-io/sanity/compare/v4.9.0...v4.10.0) (2025-09-23)

**Note:** Version bump only for package @sanity/codegen

## [4.9.0](https://github.com/sanity-io/sanity/compare/v4.8.1...v4.9.0) (2025-09-16)

**Note:** Version bump only for package @sanity/codegen

## [4.8.1](https://github.com/sanity-io/sanity/compare/v4.8.0...v4.8.1) (2025-09-10)

**Note:** Version bump only for package @sanity/codegen

## [4.8.0](https://github.com/sanity-io/sanity/compare/v4.7.0...v4.8.0) (2025-09-10)

### Bug Fixes

* **deps:** Update babel monorepo to ^7.28.4 ([#10601](https://github.com/sanity-io/sanity/issues/10601)) ([cd6611a](https://github.com/sanity-io/sanity/commit/cd6611a87fc6f003434bb72629effd31f21a0ab2))

## [4.7.0](https://github.com/sanity-io/sanity/compare/v4.6.1...v4.7.0) (2025-09-09)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.18.0 ([#10576](https://github.com/sanity-io/sanity/issues/10576)) ([176527f](https://github.com/sanity-io/sanity/commit/176527ff1aa281cb7a890e9abe00185a60263f2a))

## [4.6.1](https://github.com/sanity-io/sanity/compare/v4.6.0...v4.6.1) (2025-09-02)

**Note:** Version bump only for package @sanity/codegen

## [4.6.0](https://github.com/sanity-io/sanity/compare/v4.5.0...v4.6.0) (2025-08-26)

**Note:** Version bump only for package @sanity/codegen

## [4.5.0](https://github.com/sanity-io/sanity/compare/v4.4.1...v4.5.0) (2025-08-19)

### Bug Fixes

* **codegen:** import json5 via default to match ESM entry ([#10388](https://github.com/sanity-io/sanity/issues/10388)) ([35861c6](https://github.com/sanity-io/sanity/commit/35861c68d7eeb7bbb2719cda6828576423796255))
* **deps:** Update babel monorepo to ^7.28.3 ([#10301](https://github.com/sanity-io/sanity/issues/10301)) ([cb6718b](https://github.com/sanity-io/sanity/commit/cb6718b8ef05a003336aa0ac7bf42d092d8205ae))

## [4.4.1](https://github.com/sanity-io/sanity/compare/v4.4.0...v4.4.1) (2025-08-14)

### Bug Fixes

* allow v20 in node engines ([#10290](https://github.com/sanity-io/sanity/issues/10290)) ([73150e9](https://github.com/sanity-io/sanity/commit/73150e9befde5cb531279c9b206a08682df3ff38))

## [4.4.0](https://github.com/sanity-io/sanity/compare/v4.3.0...v4.4.0) (2025-08-13)

### Bug Fixes

* update engines to require node >=22.12.0 ([#10227](https://github.com/sanity-io/sanity/issues/10227)) ([c1b9fe2](https://github.com/sanity-io/sanity/commit/c1b9fe2b70ccbb9ff4bce0845dfaad25cafcd35a))

## [4.3.0](https://github.com/sanity-io/sanity/compare/v4.2.0...v4.3.0) (2025-08-05)

**Note:** Version bump only for package @sanity/codegen

## [4.2.0](https://github.com/sanity-io/sanity/compare/v4.1.1...v4.2.0) (2025-07-29)

### Bug Fixes

* **deps:** Update babel monorepo ([#10045](https://github.com/sanity-io/sanity/issues/10045)) ([a47ceea](https://github.com/sanity-io/sanity/commit/a47ceea64da2afd82133a16008cdfdb7890af782))
* **deps:** update dependency groq-js to ^1.17.3 ([#10069](https://github.com/sanity-io/sanity/issues/10069)) ([d74c4fb](https://github.com/sanity-io/sanity/commit/d74c4fb87eeae2bd18cd99a5df725c8469b8f8e7))

## [4.1.1](https://github.com/sanity-io/sanity/compare/v4.1.0...v4.1.1) (2025-07-22)

**Note:** Version bump only for package @sanity/codegen

## [4.1.0](https://github.com/sanity-io/sanity/compare/v4.0.1...v4.1.0) (2025-07-21)

### Features

* **typegen:** add support for vue ([#9979](https://github.com/sanity-io/sanity/issues/9979)) ([76a0022](https://github.com/sanity-io/sanity/commit/76a0022ff8447f8c254275a677880e9333a370ce))

### Bug Fixes

* **deps:** update dependency groq-js to ^1.17.2 ([#10020](https://github.com/sanity-io/sanity/issues/10020)) ([1c2dcb0](https://github.com/sanity-io/sanity/commit/1c2dcb096a8874e72bbc35e4a9fb7e1de7526eb0))

## [4.0.1](https://github.com/sanity-io/sanity/compare/v4.0.0...v4.0.1) (2025-07-16)

**Note:** Version bump only for package @sanity/codegen

## [4.0.0](https://github.com/sanity-io/sanity/compare/v3.99.0...v4.0.0) (2025-07-14)

### ⚠ BREAKING CHANGES

* remove node 18, make base 20 (#9804)

### Bug Fixes

* remove node 18, make base 20 ([#9804](https://github.com/sanity-io/sanity/issues/9804)) ([8fa2157](https://github.com/sanity-io/sanity/commit/8fa2157bf7d5f1390f0e1663cb32bb1ffd361188))

## [3.99.0](https://github.com/sanity-io/sanity/compare/v3.98.1...v3.99.0) (2025-07-11)

**Note:** Version bump only for package @sanity/codegen

## <small>3.98.1 (2025-07-09)</small>

**Note:** Version bump only for package @sanity/codegen

## [3.98.0](https://github.com/sanity-io/sanity/compare/v3.97.1...v3.98.0) (2025-07-07)

**Note:** Version bump only for package @sanity/codegen

## [3.97.1](https://github.com/sanity-io/sanity/compare/v3.97.0...v3.97.1) (2025-07-04)

**Note:** Version bump only for package @sanity/codegen

## [3.97.0](https://github.com/sanity-io/sanity/compare/v3.96.0...v3.97.0) (2025-07-04)

### Bug Fixes

* **codegen:** fix tsTypeOperator declaration ([#9882](https://github.com/sanity-io/sanity/issues/9882)) ([37d298d](https://github.com/sanity-io/sanity/commit/37d298d90e7595649fb6deb544c7bb2d74473a02)) by Sindre Gulseth (sgulseth@gmail.com)

## [3.96.0](https://github.com/sanity-io/sanity/compare/v3.95.0...v3.96.0) (2025-07-02)

**Note:** Version bump only for package @sanity/codegen

## [3.95.0](https://github.com/sanity-io/sanity/compare/v3.94.2...v3.95.0) (2025-06-25)

**Note:** Version bump only for package @sanity/codegen

## [3.94.2](https://github.com/sanity-io/sanity/compare/v3.94.1...v3.94.2) (2025-06-24)

**Note:** Version bump only for package @sanity/codegen

## [3.94.1](https://github.com/sanity-io/sanity/compare/v3.94.0...v3.94.1) (2025-06-24)

**Note:** Version bump only for package @sanity/codegen

## [3.94.0](https://github.com/sanity-io/sanity/compare/v3.93.0...v3.94.0) (2025-06-24)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.17.1 ([#9766](https://github.com/sanity-io/sanity/issues/9766)) ([f915231](https://github.com/sanity-io/sanity/commit/f915231339443a233f4ff981dc7632dc8a0106aa)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* stop publishing src folders to npm ([#9744](https://github.com/sanity-io/sanity/issues/9744)) ([e9296c1](https://github.com/sanity-io/sanity/commit/e9296c12d1c68ea912a309a6bfe6cb752172ba07)) by Cody Olsen (81981+stipsan@users.noreply.github.com)

## [3.93.0](https://github.com/sanity-io/sanity/compare/v3.92.0...v3.93.0) (2025-06-17)

### Bug Fixes

* **deps:** Update babel monorepo ([#9690](https://github.com/sanity-io/sanity/issues/9690)) ([6d52330](https://github.com/sanity-io/sanity/commit/6d523302ffa0232653baacde84bbf6244953f599)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [3.92.0](https://github.com/sanity-io/sanity/compare/v3.91.0...v3.92.0) (2025-06-10)

**Note:** Version bump only for package @sanity/codegen

## [3.91.0](https://github.com/sanity-io/sanity/compare/v3.90.0...v3.91.0) (2025-06-03)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.17.0 ([#9507](https://github.com/sanity-io/sanity/issues/9507)) ([ceb86ec](https://github.com/sanity-io/sanity/commit/ceb86ecd0d98f5028f81d2909a92c94ad15e89c5)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

### Reverts

* publish v3.91.0 ([#9546](https://github.com/sanity-io/sanity/issues/9546)) ([#9550](https://github.com/sanity-io/sanity/issues/9550)) ([d191e4c](https://github.com/sanity-io/sanity/commit/d191e4cdbccc68cda01f864c0290528df91d9571)) by Bjørge Næss (bjoerge@gmail.com)

# Changelog

## [3.86.1](https://github.com/sanity-io/sanity/compare/v3.86.0...v3.86.1) (2025-04-23)

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * groq bumped to 3.86.1

## [3.86.0](https://github.com/sanity-io/sanity/compare/codegen-v3.85.1...codegen-v3.86.0) (2025-04-22)

### Miscellaneous Chores

* **codegen:** Synchronize studio versions

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * groq bumped to 3.86.0
