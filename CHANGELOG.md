# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.12.0](https://github.com/qlik-oss/picasso/compare/v2.11.7...v2.12.0) (2026-11-30)

### Bug Fixes

* **hammer:** do not mutate the gesture and settings objects passed to set() ([#1188](https://github.com/qlik-oss/picasso/issues/1188)) ([6413739](https://github.com/qlik-oss/picasso/commit/6413739388ba4ea4b41550bea55498e2a64fc985))
* **native:** reevaluate interaction enable ([#1210](https://github.com/qlik-oss/picasso/issues/1210)) ([2484e52](https://github.com/qlik-oss/picasso/commit/2484e52cd3d619815146dbb69362f35e6a14075b))

### Features

* migrate ESLint to oxlint with @qlik/oxlint-config ([#1078](https://github.com/qlik-oss/picasso/issues/1078)) ([26d1f6d](https://github.com/qlik-oss/picasso/commit/26d1f6dde9835656ba7311f9998721765bc69b45))
* provide picasso dev skills with the published package ([#1083](https://github.com/qlik-oss/picasso/issues/1083)) ([83f54f5](https://github.com/qlik-oss/picasso/commit/83f54f50cf0d4eca41e57dedcd67f96bb5240d52))


## [2.11.7](https://github.com/qlik-oss/picasso.js/compare/v2.11.6...v2.11.7) (2026-08-20)

**Note:** Version bump only for package picasso.js

## [2.11.6](https://github.com/qlik-oss/picasso.js/compare/v2.11.5...v2.11.6) (2026-08-20)

### Reverts

- undo lockfile maintenance from [#1071](https://github.com/qlik-oss/picasso.js/issues/1071) ([#1072](https://github.com/qlik-oss/picasso.js/issues/1072)) ([65afb56](https://github.com/qlik-oss/picasso.js/commit/65afb56f246a82f13ef857c6ee5b7918bcabf0e5))

## [2.11.5](https://github.com/qlik-oss/picasso.js/compare/v2.11.4...v2.11.5) (2026-05-12)

### Bug Fixes

- Revert PRs [#990](https://github.com/qlik-oss/picasso.js/issues/990), [#996](https://github.com/qlik-oss/picasso.js/issues/996), [#997](https://github.com/qlik-oss/picasso.js/issues/997), [#984](https://github.com/qlik-oss/picasso.js/issues/984) ([#1002](https://github.com/qlik-oss/picasso.js/issues/1002)) ([4409889](https://github.com/qlik-oss/picasso.js/commit/4409889adc88c8c3ca6357914676bb26321916fa))

## [2.11.4](https://github.com/qlik-oss/picasso.js/compare/v2.11.3...v2.11.4) (2026-05-11)

### Bug Fixes

- **renderer:** integer pixel alignment for edgeBleed translate ([#997](https://github.com/qlik-oss/picasso.js/issues/997)) ([37bc7b6](https://github.com/qlik-oss/picasso.js/commit/37bc7b6cd45d713179e010deb7aa01114f6def2c))
- use style instead translate for dom renderer ([#996](https://github.com/qlik-oss/picasso.js/issues/996)) ([e3f3000](https://github.com/qlik-oss/picasso.js/commit/e3f3000798a7f4ce0aadbe46d727ed06d7744694))

## [2.11.3](https://github.com/qlik-oss/picasso.js/compare/v2.11.2...v2.11.3) (2026-05-07)

### Bug Fixes

- **renderer:** use CSS transform instead of top/left for sub-pixel alignment ([#990](https://github.com/qlik-oss/picasso.js/issues/990)) ([359cb03](https://github.com/qlik-oss/picasso.js/commit/359cb0327dfa22b5c86a6d21f2c86e46a0bf1291))

## [2.11.2](https://github.com/qlik-oss/picasso.js/compare/v2.11.1...v2.11.2) (2026-05-06)

**Note:** Version bump only for package picasso.js

## [2.11.1](https://github.com/qlik-oss/picasso.js/compare/v2.11.0...v2.11.1) (2026-05-06)

**Note:** Version bump only for package picasso.js

# [2.11.0](https://github.com/qlik-oss/picasso.js/compare/v2.10.0...v2.11.0) (2026-05-04)

### Features

- add option to support centering end labels for vertical axis ([#984](https://github.com/qlik-oss/picasso.js/issues/984)) ([bae3e19](https://github.com/qlik-oss/picasso.js/commit/bae3e193b481df4bd74b1b970c46b76c784b187e))

# [2.10.0](https://github.com/qlik-oss/picasso.js/compare/v2.9.1...v2.10.0) (2025-10-22)

### Features

- add support to stack extracted data by key ([#922](https://github.com/qlik-oss/picasso.js/issues/922)) ([dadf73e](https://github.com/qlik-oss/picasso.js/commit/dadf73e248ec752ac5c93f2cc40614331f510f5c))

## [2.9.1](https://github.com/qlik-oss/picasso.js/compare/v2.9.0...v2.9.1) (2025-10-06)

### Bug Fixes

- image position and preserving image aspect ratio ([#919](https://github.com/qlik-oss/picasso.js/issues/919)) ([4c9805e](https://github.com/qlik-oss/picasso.js/commit/4c9805e7d17158ef80e9a2df366621e4406c4619))

# [2.9.0](https://github.com/qlik-oss/picasso.js/compare/v2.8.2...v2.9.0) (2025-09-12)

### Features

- add image shape to points ([#916](https://github.com/qlik-oss/picasso.js/issues/916)) ([b69156f](https://github.com/qlik-oss/picasso.js/commit/b69156fb4de7e85276f3618fefaabbc9c9633de5))

## [2.8.2](https://github.com/qlik-oss/picasso.js/compare/v2.8.1...v2.8.2) (2025-04-25)

### Bug Fixes

- bar label strategy dock right ([#907](https://github.com/qlik-oss/picasso.js/issues/907)) ([8a30656](https://github.com/qlik-oss/picasso.js/commit/8a3065698a4971de9c3eda0e27c6013ef8a5501e))

## [2.8.1](https://github.com/qlik-oss/picasso.js/compare/v2.8.0...v2.8.1) (2025-04-14)

**Note:** Version bump only for package picasso.js

# [2.8.0](https://github.com/qlik-oss/picasso.js/compare/v2.7.0...v2.8.0) (2025-03-12)

### Features

- support raw input ([#901](https://github.com/qlik-oss/picasso.js/issues/901)) ([6db8436](https://github.com/qlik-oss/picasso.js/commit/6db8436aa15251548f2be577ea82db20d0b5c113))

# [2.7.0](https://github.com/qlik-oss/picasso.js/compare/v2.6.0...v2.7.0) (2025-03-10)

### Bug Fixes

- animations improve tweening formatted label ([#896](https://github.com/qlik-oss/picasso.js/issues/896)) ([b818439](https://github.com/qlik-oss/picasso.js/commit/b81843968a991ea5fc7aab4ec55ad1f03805d407))
- animations move adjust tweened node to animations config ([#900](https://github.com/qlik-oss/picasso.js/issues/900)) ([63a8c8a](https://github.com/qlik-oss/picasso.js/commit/63a8c8aa5c2d66a17008bbe4a309711d3203e1e0))
- correct ellipsis property extraction logic ([#895](https://github.com/qlik-oss/picasso.js/issues/895)) ([81a8371](https://github.com/qlik-oss/picasso.js/commit/81a83712b58208a406edbd6898e4d0a9f9b61595))

### Features

- option to hide element from screen readers ([#898](https://github.com/qlik-oss/picasso.js/issues/898)) ([f0f2f55](https://github.com/qlik-oss/picasso.js/commit/f0f2f5575d9986aa12d86ba3ad0e3eb7a6071a28))

# [2.6.0](https://github.com/qlik-oss/picasso.js/compare/v2.5.0...v2.6.0) (2025-02-11)

### Bug Fixes

- allow padding function 2 ([#887](https://github.com/qlik-oss/picasso.js/issues/887)) ([f4ba42e](https://github.com/qlik-oss/picasso.js/commit/f4ba42e483ade7c11c08ea2ad30ac022739c0796))

### Features

- conic gradient ([#888](https://github.com/qlik-oss/picasso.js/issues/888)) ([3078e41](https://github.com/qlik-oss/picasso.js/commit/3078e41296534b03b308996f5da2efbe64389321))

# [2.5.0](https://github.com/qlik-oss/picasso.js/compare/v2.4.0...v2.5.0) (2024-11-20)

### Features

- added curved feature to axis component ([#883](https://github.com/qlik-oss/picasso.js/issues/883)) ([790a69e](https://github.com/qlik-oss/picasso.js/commit/790a69efff50e45f85e13231470f70d88a79c24f))

# [2.4.0](https://github.com/qlik-oss/picasso.js/compare/v2.3.1...v2.4.0) (2024-11-14)

### Features

- support measuring text with font weight ([#884](https://github.com/qlik-oss/picasso.js/issues/884)) ([3ac2af7](https://github.com/qlik-oss/picasso.js/commit/3ac2af75f3fb078f4e430a14390333efc8662cc5))

## [2.3.1](https://github.com/qlik-oss/picasso.js/compare/v2.3.0...v2.3.1) (2024-10-30)

### Bug Fixes

- allow padding functions ([#880](https://github.com/qlik-oss/picasso.js/issues/880)) ([9560658](https://github.com/qlik-oss/picasso.js/commit/956065888f8ba77ed6668a5a1567f0e9848cb6ed))
- fix slope line ([#879](https://github.com/qlik-oss/picasso.js/issues/879)) ([b8f62a4](https://github.com/qlik-oss/picasso.js/commit/b8f62a40d32083b06aa1f6371a9ccde4b5b733c0))
- navigating the negative slope for oob ([#878](https://github.com/qlik-oss/picasso.js/issues/878)) ([e41c4e7](https://github.com/qlik-oss/picasso.js/commit/e41c4e7caa5f12bbf9aa9f133e845cfa356c2065))

# [2.3.0](https://github.com/qlik-oss/picasso.js/compare/v2.2.8...v2.3.0) (2024-10-01)

### Features

- **slope-ref-line:** add slope to the reference line on y axis ([#854](https://github.com/qlik-oss/picasso.js/issues/854)) ([08bb0f4](https://github.com/qlik-oss/picasso.js/commit/08bb0f40d087b1f3aae5e809033344713a4641b2))

## [2.2.8](https://github.com/qlik-oss/picasso.js/compare/v2.2.7...v2.2.8) (2024-06-27)

### Bug Fixes

- fix floating error of toFixed ([#855](https://github.com/qlik-oss/picasso.js/issues/855)) ([8667aaf](https://github.com/qlik-oss/picasso.js/commit/8667aaf48eb70d3bff903a6c7c2fe51ecfa7bd1e))

## [2.2.7](https://github.com/qlik-oss/picasso.js/compare/v2.2.6...v2.2.7) (2024-01-12)

### Bug Fixes

- use correct transformation properties in dom- and svg-renderer ([#824](https://github.com/qlik-oss/picasso.js/issues/824)) ([a91fd0b](https://github.com/qlik-oss/picasso.js/commit/a91fd0b08392e3a043f9ffe8905d05b90f85adff))

## [2.2.6](https://github.com/qlik-oss/picasso.js/compare/v2.2.5...v2.2.6) (2024-01-10)

### Bug Fixes

- adjust tooltip when it is outside ([#818](https://github.com/qlik-oss/picasso.js/issues/818)) ([f2fbb86](https://github.com/qlik-oss/picasso.js/commit/f2fbb8683795557edfa6c4ad550c015f462452c7))
- downgrade preact ([#817](https://github.com/qlik-oss/picasso.js/issues/817)) ([2de3b5a](https://github.com/qlik-oss/picasso.js/commit/2de3b5a7a135f94c49844bc67b86b85073773a47))

## [2.2.5](https://github.com/qlik-oss/picasso.js/compare/v2.2.4...v2.2.5) (2023-08-30)

### Bug Fixes

- show the tooltip inside the object when its takes up the whole screen ([#792](https://github.com/qlik-oss/picasso.js/issues/792)) ([6fcd8f5](https://github.com/qlik-oss/picasso.js/commit/6fcd8f5f48886fc9c53f35e72b19ddfcf36f0a92))

## [2.2.4](https://github.com/qlik-oss/picasso.js/compare/v2.2.3...v2.2.4) (2023-06-13)

### Bug Fixes

- fix formatting issue caused by floating error ([#788](https://github.com/qlik-oss/picasso.js/issues/788)) ([5b76baa](https://github.com/qlik-oss/picasso.js/commit/5b76baac6c700d86fe3423450e70c14be7fdd73a))

## [2.2.3](https://github.com/qlik-oss/picasso.js/compare/v2.2.2...v2.2.3) (2023-05-01)

### Bug Fixes

- animations avoid interpolating color ([#774](https://github.com/qlik-oss/picasso.js/issues/774)) ([559ef62](https://github.com/qlik-oss/picasso.js/commit/559ef62cb1f34947a804b316970ec64e29d3e38e))
- enable color interpolation for fill and stroke ([#776](https://github.com/qlik-oss/picasso.js/issues/776)) ([82e00f2](https://github.com/qlik-oss/picasso.js/commit/82e00f2a158ee03aca2978d56279da25a632d1dc))
- get correct index when columnOrder is irregular ([#781](https://github.com/qlik-oss/picasso.js/issues/781)) ([167e527](https://github.com/qlik-oss/picasso.js/commit/167e5270e211258f3abacc1f8cf1c655c6d06b42))

## [2.2.2](https://github.com/qlik-oss/picasso.js/compare/v2.2.1...v2.2.2) (2023-03-02)

**Note:** Version bump only for package picasso.js

## [2.2.1](https://github.com/qlik-oss/picasso.js/compare/v2.2.0...v2.2.1) (2023-03-02)

**Note:** Version bump only for package picasso.js

# [2.2.0](https://github.com/qlik-oss/picasso.js/compare/v2.1.1...v2.2.0) (2023-03-02)

### Features

- line animations ([#766](https://github.com/qlik-oss/picasso.js/issues/766)) ([790a32c](https://github.com/qlik-oss/picasso.js/commit/790a32c47da5be9d3220f0535f5d7fbf3cfd5b5c))

## [2.1.1](https://github.com/qlik-oss/picasso.js/compare/v2.1.0...v2.1.1) (2023-02-16)

**Note:** Version bump only for package picasso.js

# [2.1.0](https://github.com/qlik-oss/picasso.js/compare/v2.0.0...v2.1.0) (2023-02-16)

### Features

- improve support for uneven hierarchy ([#762](https://github.com/qlik-oss/picasso.js/issues/762)) ([c3462fa](https://github.com/qlik-oss/picasso.js/commit/c3462facf30330a4564eef117cc82d6bb5cb74b1))

# [2.0.0](https://github.com/qlik-oss/picasso.js/compare/v1.10.0...v2.0.0) (2023-02-07)

- build!: end support for IE11 (#760) ([17f850b](https://github.com/qlik-oss/picasso.js/commit/17f850b5eb034bd48dba555317349424ef5e9d54)), closes [#760](https://github.com/qlik-oss/picasso.js/issues/760)

### BREAKING CHANGES

- end support for IE11

# [1.10.0](https://github.com/qlik-oss/picasso.js/compare/v1.9.10...v1.10.0) (2023-01-19)

### Bug Fixes

- provide more info for labels' background rect, to support chart animations ([#754](https://github.com/qlik-oss/picasso.js/issues/754)) ([e175339](https://github.com/qlik-oss/picasso.js/commit/e17533945e7ad57c7e1584d0ff133a35a8ec8b9e))

### Features

- add support formatting negative value with percentage ([#757](https://github.com/qlik-oss/picasso.js/issues/757)) ([ed86832](https://github.com/qlik-oss/picasso.js/commit/ed86832a1c24d5b9ffd97b44736aa9726237f158))

## [1.9.10](https://github.com/qlik-oss/picasso.js/compare/v1.9.9...v1.9.10) (2022-12-06)

### Bug Fixes

- fix max, min for big array ([#752](https://github.com/qlik-oss/picasso.js/issues/752)) ([451f33d](https://github.com/qlik-oss/picasso.js/commit/451f33d5ca23329431aed9d56c172705dd7e75b9))

## [1.9.9](https://github.com/qlik-oss/picasso.js/compare/v1.9.8...v1.9.9) (2022-11-21)

### Bug Fixes

- fix push(...) ([#744](https://github.com/qlik-oss/picasso.js/issues/744)) ([af9083f](https://github.com/qlik-oss/picasso.js/commit/af9083f2e99fd1c34c334f2d6686fda7b76a7f25))

## [1.9.8](https://github.com/qlik-oss/picasso.js/compare/v1.9.7...v1.9.8) (2022-11-21)

### Bug Fixes

- fix push(...) issue ([#743](https://github.com/qlik-oss/picasso.js/issues/743)) ([7c3a087](https://github.com/qlik-oss/picasso.js/commit/7c3a087ee16c79192852a0e43781cc8e3b2e6e21))
- replace push to support adding many items into an array ([#740](https://github.com/qlik-oss/picasso.js/issues/740)) ([4441fe4](https://github.com/qlik-oss/picasso.js/commit/4441fe4eb852392318dfcab6d54a31e8013eff58))

## [1.9.7](https://github.com/qlik-oss/picasso.js/compare/v1.9.6...v1.9.7) (2022-11-10)

### Bug Fixes

- **deps:** update dependency slug to v8 ([#710](https://github.com/qlik-oss/picasso.js/issues/710)) ([ae17400](https://github.com/qlik-oss/picasso.js/commit/ae17400af4467447b48786fc9b15d4768891db38))
- grid line value ([#738](https://github.com/qlik-oss/picasso.js/issues/738)) ([763e122](https://github.com/qlik-oss/picasso.js/commit/763e122d788ad21965a90cc50355aea2c732cbf1))
- improve tweening when removing updating stage ([#739](https://github.com/qlik-oss/picasso.js/issues/739)) ([10267c1](https://github.com/qlik-oss/picasso.js/commit/10267c14dadfc5ec01326ba025607793bc0d6ce2))
- set default strokeWidth for title to zero ([#734](https://github.com/qlik-oss/picasso.js/issues/734)) ([b1b03e3](https://github.com/qlik-oss/picasso.js/commit/b1b03e344df862543d32a9c5a18059e8c70721a9))
- should take excludeFromUpdate into account for update ([#730](https://github.com/qlik-oss/picasso.js/issues/730)) ([40cadd3](https://github.com/qlik-oss/picasso.js/commit/40cadd37ede39b840a7ffec2fb1ac6a6d250a369))
- support adding a large number of items to an array ([#729](https://github.com/qlik-oss/picasso.js/issues/729)) ([d95e235](https://github.com/qlik-oss/picasso.js/commit/d95e23514be11e5690ca1daa9b728d6eeb7197a2))

## [1.9.6](https://github.com/qlik-oss/picasso.js/compare/v1.9.5...v1.9.6) (2022-10-28)

### Bug Fixes

- animations remove updating stage if main component has empty updating stage ([#722](https://github.com/qlik-oss/picasso.js/issues/722)) ([20b132f](https://github.com/qlik-oss/picasso.js/commit/20b132fcb472e4d2ec73eb628fe8489de1619f85))

## [1.9.5](https://github.com/qlik-oss/picasso.js/compare/v1.9.4...v1.9.5) (2022-10-27)

**Note:** Version bump only for package picasso.js

## [1.9.4](https://github.com/qlik-oss/picasso.js/compare/v1.9.3...v1.9.4) (2022-10-27)

**Note:** Version bump only for package picasso.js

## [1.9.3](https://github.com/qlik-oss/picasso.js/compare/v1.9.2...v1.9.3) (2022-10-27)

**Note:** Version bump only for package picasso.js

## [1.9.2](https://github.com/qlik-oss/picasso.js/compare/v1.9.1...v1.9.2) (2022-10-27)

**Note:** Version bump only for package picasso.js

## [1.9.1](https://github.com/qlik-oss/picasso.js/compare/v1.9.0...v1.9.1) (2022-10-27)

**Note:** Version bump only for package picasso.js

# [1.9.0](https://github.com/qlik-oss/picasso.js/compare/v1.8.1...v1.9.0) (2022-10-27)

### Bug Fixes

- handle text component font-weight ([#717](https://github.com/qlik-oss/picasso.js/issues/717)) ([0b8a19e](https://github.com/qlik-oss/picasso.js/commit/0b8a19eb4a3a88cad078253c41eac4bf4d21174a))

### Features

- add stroke and font settings to text component ([#714](https://github.com/qlik-oss/picasso.js/issues/714)) ([9a13fe8](https://github.com/qlik-oss/picasso.js/commit/9a13fe8b75f14cae7f3489dc2f9f499beed7e3c7))

## [1.8.1](https://github.com/qlik-oss/picasso.js/compare/v1.8.0...v1.8.1) (2022-10-12)

### Bug Fixes

- **axis:** measure text correctly when checking overlapping labels ([#708](https://github.com/qlik-oss/picasso.js/issues/708)) ([d678cf5](https://github.com/qlik-oss/picasso.js/commit/d678cf58eb4800edd37ddeb5f36ac69ec0ebdc61))

# [1.8.0](https://github.com/qlik-oss/picasso.js/compare/v1.7.0...v1.8.0) (2022-09-15)

### Features

- support styling brushed nodes based on active nodes ([#707](https://github.com/qlik-oss/picasso.js/issues/707)) ([919c6e6](https://github.com/qlik-oss/picasso.js/commit/919c6e65218628e9041ea10992c85b47be1ef660))

# [1.7.0](https://github.com/qlik-oss/picasso.js/compare/v1.6.5...v1.7.0) (2022-09-13)

### Features

- support progressive rendering ([#700](https://github.com/qlik-oss/picasso.js/issues/700)) ([be239be](https://github.com/qlik-oss/picasso.js/commit/be239be3230b68ec86626d37dfa2688be17eb151))

## [1.6.5](https://github.com/qlik-oss/picasso.js/compare/v1.6.4...v1.6.5) (2022-09-05)

### Bug Fixes

- **animations:** improvements ([#692](https://github.com/qlik-oss/picasso.js/issues/692)) ([93c4b19](https://github.com/qlik-oss/picasso.js/commit/93c4b19d1f956a053bdfced40b0bad26012b1b2d))

## [1.6.4](https://github.com/qlik-oss/picasso.js/compare/v1.6.3...v1.6.4) (2022-08-22)

**Note:** Version bump only for package picasso.js

## [1.6.3](https://github.com/qlik-oss/picasso.js/compare/v1.6.2...v1.6.3) (2022-08-22)

**Note:** Version bump only for package picasso.js

## [1.6.2](https://github.com/qlik-oss/picasso.js/compare/v1.6.1...v1.6.2) (2022-08-22)

### Bug Fixes

- increase max width for slice label ([#691](https://github.com/qlik-oss/picasso.js/issues/691)) ([0dc788f](https://github.com/qlik-oss/picasso.js/commit/0dc788f6c19e5b704494d8e885ad13d94d07a627))

## [1.6.1](https://github.com/qlik-oss/picasso.js/compare/v1.6.0...v1.6.1) (2022-08-09)

### Bug Fixes

- range brush data key ([#682](https://github.com/qlik-oss/picasso.js/issues/682)) ([14293eb](https://github.com/qlik-oss/picasso.js/commit/14293eb0cd46de0ec33e8431453f59b1e1f8ae9c))
- same key issue when extract data ([#688](https://github.com/qlik-oss/picasso.js/issues/688)) ([1b2f5d8](https://github.com/qlik-oss/picasso.js/commit/1b2f5d89ebbd60cab28e67cbc1dfdf7fcdef3cfd))

# [1.6.0](https://github.com/qlik-oss/picasso.js/compare/v1.5.0...v1.6.0) (2022-02-10)

### Features

- add sortNodes function in brush config ([#678](https://github.com/qlik-oss/picasso.js/issues/678)) ([09a5df7](https://github.com/qlik-oss/picasso.js/commit/09a5df7515fbe9ef287c2862014e2f3af98ffecd))

# [1.5.0](https://github.com/qlik-oss/picasso.js/compare/v1.4.2...v1.5.0) (2022-01-19)

### Bug Fixes

- ignore api spec and checkin with scriptappy format ([#668](https://github.com/qlik-oss/picasso.js/issues/668)) ([9dd6838](https://github.com/qlik-oss/picasso.js/commit/9dd68381c1870127dce124efc1b9fda24c3a825e))
- support SI abbreviation only when format is auto or type is 'U' ([#663](https://github.com/qlik-oss/picasso.js/issues/663)) ([f1ea15e](https://github.com/qlik-oss/picasso.js/commit/f1ea15eea1fcf5ccbb2120aaf3a919022aafd669))

### Features

- **picasso.js:** add typescript definitions ([#670](https://github.com/qlik-oss/picasso.js/issues/670)) ([5a1458a](https://github.com/qlik-oss/picasso.js/commit/5a1458ac2aeef882d0f3812624a42a6a55533585))
- **to-dts:** include disclaimer in ts defs ([#672](https://github.com/qlik-oss/picasso.js/issues/672)) ([a3aa94f](https://github.com/qlik-oss/picasso.js/commit/a3aa94fc79e547fc4c0bb63acb82b0f11b95ae5d))

## [1.4.2](https://github.com/qlik-oss/picasso.js/compare/v1.4.1...v1.4.2) (2021-11-21)

### Bug Fixes

- disable animation during transformation ([#657](https://github.com/qlik-oss/picasso.js/issues/657)) ([e303c57](https://github.com/qlik-oss/picasso.js/commit/e303c57e3ab59f7513a6f64bf27001998ee94a94))

## [1.4.1](https://github.com/qlik-oss/picasso.js/compare/v1.4.0...v1.4.1) (2021-11-17)

### Bug Fixes

- **transformation:** update renderer settings after a component has changed ([#655](https://github.com/qlik-oss/picasso.js/issues/655)) ([add2e87](https://github.com/qlik-oss/picasso.js/commit/add2e87939046efa84730582bb9a2d60ac5ca78b))

# [1.4.0](https://github.com/qlik-oss/picasso.js/compare/v1.3.0...v1.4.0) (2021-11-09)

### Bug Fixes

- **animations:** compensate for layout changes and synchronize tween phases ([#641](https://github.com/qlik-oss/picasso.js/issues/641)) ([4859b9e](https://github.com/qlik-oss/picasso.js/commit/4859b9ea0cdf1b574740cc53da15d62885f345e6))
- consider offset when generating axis lines ([#636](https://github.com/qlik-oss/picasso.js/issues/636)) ([597ea4e](https://github.com/qlik-oss/picasso.js/commit/597ea4ecfc72c51de386b4e5ba9d3257d291d65a))
- **deps:** update dependency slug to v5 ([#606](https://github.com/qlik-oss/picasso.js/issues/606)) ([d29bd26](https://github.com/qlik-oss/picasso.js/commit/d29bd26ca7adc2541d73bb5c2b990b369de5efa6))
- node version dependent sorting ([#642](https://github.com/qlik-oss/picasso.js/issues/642)) ([81e0f69](https://github.com/qlik-oss/picasso.js/commit/81e0f69a9ed206b09f5d6333ff84518413e712ca))
- use correct scene nodes during animation ([#638](https://github.com/qlik-oss/picasso.js/issues/638)) ([32c71ec](https://github.com/qlik-oss/picasso.js/commit/32c71eceb7882b4406f463f8dc79c42f5991d9d7))

### Features

- extend point component to support rect shape ([#635](https://github.com/qlik-oss/picasso.js/issues/635)) ([a8edd53](https://github.com/qlik-oss/picasso.js/commit/a8edd53c8316e986a08711b0ef140f3387723d2a))

# [1.3.0](https://github.com/qlik-oss/picasso.js/compare/v1.2.2...v1.3.0) (2021-09-29)

### Features

- add orientation setting for bar strategy ([#633](https://github.com/qlik-oss/picasso.js/issues/633)) ([52db5b2](https://github.com/qlik-oss/picasso.js/commit/52db5b25e3adcc252eb39114ada4896fd213dc73))

## [1.2.2](https://github.com/qlik-oss/picasso.js/compare/v1.2.1...v1.2.2) (2021-08-24)

### Bug Fixes

- add sanity check for showing tooltip ([#610](https://github.com/qlik-oss/picasso.js/issues/610)) ([e3a8efc](https://github.com/qlik-oss/picasso.js/commit/e3a8efcbb66eee4570e0ae59a9e41f5635584d58))
- remove usage of Function constructor ([#625](https://github.com/qlik-oss/picasso.js/issues/625)) ([e348eed](https://github.com/qlik-oss/picasso.js/commit/e348eedd58ccddbb80510f244eed9a00aed7e4ed))

## [1.2.1](https://github.com/qlik-oss/picasso.js/compare/v1.2.0...v1.2.1) (2021-06-07)

**Note:** Version bump only for package picasso.js

# [1.2.0](https://github.com/qlik-oss/picasso.js/compare/v1.1.0...v1.2.0) (2021-05-25)

### Features

- allow to do layout before rendering ([#602](https://github.com/qlik-oss/picasso.js/issues/602)) ([01cdecd](https://github.com/qlik-oss/picasso.js/commit/01cdecdb853d9860fe4a80a005545702a0cf5ec7))

# [1.1.0](https://github.com/qlik-oss/picasso.js/compare/v1.0.0...v1.1.0) (2021-05-12)

### Bug Fixes

- place axis line to align with other axis and and grid lines ([#599](https://github.com/qlik-oss/picasso.js/issues/599)) ([c9dc788](https://github.com/qlik-oss/picasso.js/commit/c9dc7888604c3e7e23bcda99d805c96b8fd7b797))

### Features

- transformation setting for components ([#597](https://github.com/qlik-oss/picasso.js/issues/597)) ([eeabc09](https://github.com/qlik-oss/picasso.js/commit/eeabc09f9c71c7e54b1ddc36fe1417786004eb91))

# [1.0.0](https://github.com/qlik-oss/picasso.js/compare/v0.37.2...v1.0.0) (2021-04-21)

**Note:** Version bump only for package picasso.js

## [0.37.2](https://github.com/qlik-oss/picasso.js/compare/v0.37.1...v0.37.2) (2021-04-20)

**Note:** Version bump only for package picasso.js

## [0.37.1](https://github.com/qlik-oss/picasso.js/compare/v0.37.0...v0.37.1) (2021-04-19)

**Note:** Version bump only for package picasso.js

# [0.37.0](https://github.com/qlik-oss/picasso.js/compare/v0.35.1...v0.37.0) (2021-04-15)

### Features

- support AND/OR mode for range selections ([#577](https://github.com/qlik-oss/picasso.js/issues/577)) ([e3bcf63](https://github.com/qlik-oss/picasso.js/commit/e3bcf638e41c52f61ef9275e3be3ccc953433e77))

# [0.36.0](https://github.com/qlik-oss/picasso.js/compare/v0.35.1...v0.36.0) (2021-04-08)

### Features

- support AND/OR mode for range selections ([#577](https://github.com/qlik-oss/picasso.js/issues/577)) ([e3bcf63](https://github.com/qlik-oss/picasso.js/commit/e3bcf638e41c52f61ef9275e3be3ccc953433e77))

## [0.35.1](https://github.com/qlik-oss/picasso.js/compare/v0.35.0...v0.35.1) (2021-04-07)

**Note:** Version bump only for package picasso.js

# [0.35.0](https://github.com/qlik-oss/picasso.js/compare/v0.34.0...v0.35.0) (2021-03-29)

### Bug Fixes

- allow settings access data ([#571](https://github.com/qlik-oss/picasso.js/issues/571)) ([b26496c](https://github.com/qlik-oss/picasso.js/commit/b26496cfb5d8217c5a17be5df830fb24b77d9836))
- improve size used to detect tilted label overlap ([#567](https://github.com/qlik-oss/picasso.js/issues/567)) ([9050222](https://github.com/qlik-oss/picasso.js/commit/90502225bf070c62b19751a4b2cf79e0800bb4b4))
- **ref-line:** wrong line position when scale min/max are equal ([#566](https://github.com/qlik-oss/picasso.js/issues/566)) ([d4c5a79](https://github.com/qlik-oss/picasso.js/commit/d4c5a79f1dab16d9d836a8151369c159a0a711bd))
- handle NaN in svg renderer ([#557](https://github.com/qlik-oss/picasso.js/issues/557)) ([07a3306](https://github.com/qlik-oss/picasso.js/commit/07a330620b19beb4239e297e4152dc52718d550d))
- refline filtering ([#553](https://github.com/qlik-oss/picasso.js/issues/553)) ([8275519](https://github.com/qlik-oss/picasso.js/commit/8275519d2de402c07caf6828ee85eb9879c06460))
- **deps:** update dependency slug to v4 ([#539](https://github.com/qlik-oss/picasso.js/issues/539)) ([122fec1](https://github.com/qlik-oss/picasso.js/commit/122fec1faf4032869a520772ead13817083066e9))
- avoid problem during tree data extraction ([#542](https://github.com/qlik-oss/picasso.js/issues/542)) ([29bcdf4](https://github.com/qlik-oss/picasso.js/commit/29bcdf42f103503670f8ea06ae07de4a97ad1889))

### Features

- support connecting to Qlik engine to get Qlik apps ([#569](https://github.com/qlik-oss/picasso.js/issues/569)) ([f0340e7](https://github.com/qlik-oss/picasso.js/commit/f0340e773f9ab93a73f93c601b97001115473551))

# [0.34.0](https://github.com/qlik-oss/picasso.js/compare/v0.33.0...v0.34.0) (2020-08-20)

### Features

- **point:** resolve shape with custom properties ([#517](https://github.com/qlik-oss/picasso.js/issues/517)) ([2d5039a](https://github.com/qlik-oss/picasso.js/commit/2d5039ac447e96bb0dbb6128951475426278545d))

# [0.33.0](https://github.com/qlik-oss/picasso.js/compare/v0.32.1...v0.33.0) (2020-08-06)

### Features

- support show/hide ref-line value ([#510](https://github.com/qlik-oss/picasso.js/issues/510)) ([7d3a1b2](https://github.com/qlik-oss/picasso.js/commit/7d3a1b2bd50757c1edb3bba32ca8effca900e03e))

## [0.32.1](https://github.com/qlik-oss/picasso.js/compare/v0.32.0...v0.32.1) (2020-06-12)

**Note:** Version bump only for package picasso.js

# [0.32.0](https://github.com/qlik-oss/picasso.js/compare/v0.31.0...v0.32.0) (2020-06-02)

### Features

- support dash style for reference lines ([#495](https://github.com/qlik-oss/picasso.js/issues/495)) ([4bd99c1](https://github.com/qlik-oss/picasso.js/commit/4bd99c125353863ccd5146ddceb97ae622e2f177))

# [0.31.0](https://github.com/qlik-oss/picasso.js/compare/v0.30.0...v0.31.0) (2020-05-07)

### Features

- picasso studio ([#488](https://github.com/qlik-oss/picasso.js/issues/488)) ([df2ff4f](https://github.com/qlik-oss/picasso.js/commit/df2ff4f6165ae5599c7f1a711e89fb8eeededdb0))
- ref-line value as a function ([#492](https://github.com/qlik-oss/picasso.js/issues/492)) ([c4a4692](https://github.com/qlik-oss/picasso.js/commit/c4a469265fb6ae0b63f9fa0cd53f77c1b7c35ba6))

# [0.30.0](https://github.com/qlik-oss/picasso.js/compare/v0.29.2...v0.30.0) (2020-03-17)

### Features

- **brush:** suppress paint on brush.end() and brush.start() ([#482](https://github.com/qlik-oss/picasso.js/issues/482)) ([798df69](https://github.com/qlik-oss/picasso.js/commit/798df69))
- mouse radius property on brushing api ([#480](https://github.com/qlik-oss/picasso.js/issues/480)) ([4f5a83b](https://github.com/qlik-oss/picasso.js/commit/4f5a83b))
- **geometry:** add multipolygon ([#470](https://github.com/qlik-oss/picasso.js/issues/470)) ([74b9ee9](https://github.com/qlik-oss/picasso.js/commit/74b9ee9))
- **hammer-plugin:** provide Hammer instance ([#484](https://github.com/qlik-oss/picasso.js/issues/484)) ([238e27f](https://github.com/qlik-oss/picasso.js/commit/238e27f))
- **labels:** add label bounds to fill settings callback ([#485](https://github.com/qlik-oss/picasso.js/issues/485)) ([ed73ce7](https://github.com/qlik-oss/picasso.js/commit/ed73ce7))

## [0.29.2](https://github.com/qlik-oss/picasso.js/compare/v0.29.1...v0.29.2) (2020-01-22)

### Bug Fixes

- **legend:** fix calculating legend size ([#467](https://github.com/qlik-oss/picasso.js/issues/467)) ([d4b2870](https://github.com/qlik-oss/picasso.js/commit/d4b2870))
- **q-brush:** allow multi select pivot columns ([#476](https://github.com/qlik-oss/picasso.js/issues/476)) ([54ed2c4](https://github.com/qlik-oss/picasso.js/commit/54ed2c4))

## [0.29.1](https://github.com/qlik-oss/picasso.js/compare/v0.29.0...v0.29.1) (2019-12-05)

### Performance Improvements

- improve curve to points ([#466](https://github.com/qlik-oss/picasso.js/issues/466)) ([d5bb189](https://github.com/qlik-oss/picasso.js/commit/d5bb189))

# [0.29.0](https://github.com/qlik-oss/picasso.js/compare/v0.28.0...v0.29.0) (2019-12-02)

### Features

- **point:** add control to show/hide a point in a point component ([#464](https://github.com/qlik-oss/picasso.js/issues/464)) ([ff210d4](https://github.com/qlik-oss/picasso.js/commit/ff210d4))
- **point:** support setting point size as px ([#465](https://github.com/qlik-oss/picasso.js/issues/465)) ([d3de30a](https://github.com/qlik-oss/picasso.js/commit/d3de30a))

# [0.28.0](https://github.com/qlik-oss/picasso.js/compare/v0.27.1...v0.28.0) (2019-11-26)

### Bug Fixes

- **collision:** fix checking point inside polygon ([#463](https://github.com/qlik-oss/picasso.js/issues/463)) ([4e2474e](https://github.com/qlik-oss/picasso.js/commit/4e2474e))

### Features

- **axis:** allow setting paddingStart and paddingEnd as either a func or a number ([#453](https://github.com/qlik-oss/picasso.js/issues/453)) ([4cb3663](https://github.com/qlik-oss/picasso.js/commit/4cb3663))
- **line:** add option to hide minor0 line ([#460](https://github.com/qlik-oss/picasso.js/issues/460)) ([7987ce1](https://github.com/qlik-oss/picasso.js/commit/7987ce1))

## [0.27.1](https://github.com/qlik-oss/picasso.js/compare/v0.27.0...v0.27.1) (2019-11-04)

### Bug Fixes

- **bar-label:** take overflow into account when finding best placement for bar label ([#444](https://github.com/qlik-oss/picasso.js/issues/444)) ([ee408b9](https://github.com/qlik-oss/picasso.js/commit/ee408b9))
- **labels:** consider orientation when determining largest rect ([#447](https://github.com/qlik-oss/picasso.js/issues/447)) ([9255c1b](https://github.com/qlik-oss/picasso.js/commit/9255c1b))
- fix custom line sorting ([#452](https://github.com/qlik-oss/picasso.js/issues/452)) ([0e9d9fd](https://github.com/qlik-oss/picasso.js/commit/0e9d9fd))
- unable to use custom symbols ([#451](https://github.com/qlik-oss/picasso.js/issues/451)) ([fa621c0](https://github.com/qlik-oss/picasso.js/commit/fa621c0))

# [0.27.0](https://github.com/qlik-oss/picasso.js/compare/v0.26.1...v0.27.0) (2019-09-20)

### Bug Fixes

- **labels:** avoid rendering ellipsis only ([#442](https://github.com/qlik-oss/picasso.js/issues/442)) ([7c6c07f](https://github.com/qlik-oss/picasso.js/commit/7c6c07f))

### Features

- add style overrides in definition ([#432](https://github.com/qlik-oss/picasso.js/issues/432)) ([efd35b2](https://github.com/qlik-oss/picasso.js/commit/efd35b2))
- **gradient:** support custom gradient bounds ([#441](https://github.com/qlik-oss/picasso.js/issues/441)) ([c4a1cb6](https://github.com/qlik-oss/picasso.js/commit/c4a1cb6))
- **line:** add option to connect gaps in lines ([#430](https://github.com/qlik-oss/picasso.js/issues/430)) ([cdcecc3](https://github.com/qlik-oss/picasso.js/commit/cdcecc3))
- **line:** add points to collected layers ([#439](https://github.com/qlik-oss/picasso.js/issues/439)) ([cbbe821](https://github.com/qlik-oss/picasso.js/commit/cbbe821))
- **line:** disconnect lines ([#438](https://github.com/qlik-oss/picasso.js/issues/438)) ([5b931b1](https://github.com/qlik-oss/picasso.js/commit/5b931b1))
- **line:** use major prop if available ([#440](https://github.com/qlik-oss/picasso.js/issues/440)) ([d8f50b9](https://github.com/qlik-oss/picasso.js/commit/d8f50b9))

## [0.26.1](https://github.com/qlik-oss/picasso.js/compare/v0.26.0...v0.26.1) (2019-06-13)

**Note:** Version bump only for package picasso.js

# [0.26.0](https://github.com/qlik-oss/picasso.js/compare/v0.25.3...v0.26.0) (2019-06-13) [YANKED]

### Bug Fixes

- **box:** evaluate show per shape ([#412](https://github.com/qlik-oss/picasso.js/issues/412)) ([8ac0f53](https://github.com/qlik-oss/picasso.js/commit/8ac0f53))
- **labels:** require label contain at least first character ([#408](https://github.com/qlik-oss/picasso.js/issues/408)) ([5419983](https://github.com/qlik-oss/picasso.js/commit/5419983))
- **labels:** too few labels with horizontal inside slice strategy ([#407](https://github.com/qlik-oss/picasso.js/issues/407)) ([597ccb2](https://github.com/qlik-oss/picasso.js/commit/597ccb2))

### Features

- **line:** enable config of defined ([#410](https://github.com/qlik-oss/picasso.js/issues/410)) ([4e11f8f](https://github.com/qlik-oss/picasso.js/commit/4e11f8f))

## [0.25.3](https://github.com/qlik-oss/picasso.js/compare/v0.25.2...v0.25.3) (2019-05-23)

### Bug Fixes

- **bar-label:** update finding best placement in case of a label does not fit horizontally ([#395](https://github.com/qlik-oss/picasso.js/issues/395)) ([4f6b086](https://github.com/qlik-oss/picasso.js/commit/4f6b086))
- **formatting:** add sanity check ([#399](https://github.com/qlik-oss/picasso.js/issues/399)) ([e33d2c9](https://github.com/qlik-oss/picasso.js/commit/e33d2c9))

## [0.25.2](https://github.com/qlik-oss/picasso.js/compare/v0.25.1...v0.25.2) (2019-05-08)

### Bug Fixes

- brush based on the amount of components ([#390](https://github.com/qlik-oss/picasso.js/issues/390)) ([49977f2](https://github.com/qlik-oss/picasso.js/commit/49977f2))
- **axis:** ellipsing outer labels ([#361](https://github.com/qlik-oss/picasso.js/issues/361)) ([fccb33c](https://github.com/qlik-oss/picasso.js/commit/fccb33c))
- **bar-label:** update bar label position ([#392](https://github.com/qlik-oss/picasso.js/issues/392)) ([1932d63](https://github.com/qlik-oss/picasso.js/commit/1932d63))
- **box:** median rendered behind box ([#393](https://github.com/qlik-oss/picasso.js/issues/393)) ([7c1fd30](https://github.com/qlik-oss/picasso.js/commit/7c1fd30))

## [0.25.1](https://github.com/qlik-oss/picasso.js/compare/v0.25.0...v0.25.1) (2019-04-29)

### Bug Fixes

- **legend-cat:** improve text and shape alignment ([#387](https://github.com/qlik-oss/picasso.js/issues/387)) ([1064f4f](https://github.com/qlik-oss/picasso.js/commit/1064f4f))
- **legend-seq:** miss-aligned ticks ([#389](https://github.com/qlik-oss/picasso.js/issues/389)) ([c94c339](https://github.com/qlik-oss/picasso.js/commit/c94c339))
- **text-metrics:** computed line height ([#388](https://github.com/qlik-oss/picasso.js/issues/388)) ([0256e11](https://github.com/qlik-oss/picasso.js/commit/0256e11))

# [0.25.0](https://github.com/qlik-oss/picasso.js/compare/v0.24.0...v0.25.0) (2019-04-26)

### Bug Fixes

- **legend-cat:** add enabled/disabled state to navigation buttons ([#383](https://github.com/qlik-oss/picasso.js/issues/383)) ([ef0836f](https://github.com/qlik-oss/picasso.js/commit/ef0836f))
- **legend-cat:** fix setting initial legend scroll offset ([#379](https://github.com/qlik-oss/picasso.js/issues/379)) ([6f51024](https://github.com/qlik-oss/picasso.js/commit/6f51024))
- **legend-cat:** title baseline ([#380](https://github.com/qlik-oss/picasso.js/issues/380)) ([8051d6a](https://github.com/qlik-oss/picasso.js/commit/8051d6a))
- **q:** handle qMode: 'K' in q-brush ([#382](https://github.com/qlik-oss/picasso.js/issues/382)) ([081f582](https://github.com/qlik-oss/picasso.js/commit/081f582))
- **text-metrics:** condition for using line break when computing bounds ([#385](https://github.com/qlik-oss/picasso.js/issues/385)) ([37433fe](https://github.com/qlik-oss/picasso.js/commit/37433fe))
- **text-metrics:** height measurement ([#381](https://github.com/qlik-oss/picasso.js/issues/381)) ([a730064](https://github.com/qlik-oss/picasso.js/commit/a730064))

### Features

- dock layout for rects not in origin ([#375](https://github.com/qlik-oss/picasso.js/issues/375)) ([ed11dc1](https://github.com/qlik-oss/picasso.js/commit/ed11dc1))
- filter extracted data ([#376](https://github.com/qlik-oss/picasso.js/issues/376)) ([c84cb02](https://github.com/qlik-oss/picasso.js/commit/c84cb02))

### Performance Improvements

- text metrics ([#377](https://github.com/qlik-oss/picasso.js/issues/377)) ([aa42e27](https://github.com/qlik-oss/picasso.js/commit/aa42e27))

# [0.24.0](https://github.com/qlik-oss/picasso.js/compare/v0.23.2...v0.24.0) (2019-04-17)

### Bug Fixes

- computedInner and computerOuter rect is undefined ([#374](https://github.com/qlik-oss/picasso.js/issues/374)) ([e34683b](https://github.com/qlik-oss/picasso.js/commit/e34683b))

### Features

- log warning for unintentional registry use ([#369](https://github.com/qlik-oss/picasso.js/issues/369)) ([3e9621e](https://github.com/qlik-oss/picasso.js/commit/3e9621e))
- **brush:** configure brush instance ([#371](https://github.com/qlik-oss/picasso.js/issues/371)) ([b73a557](https://github.com/qlik-oss/picasso.js/commit/b73a557))

## [0.23.2](https://github.com/qlik-oss/picasso.js/compare/v0.23.1...v0.23.2) (2019-04-08)

### Bug Fixes

- **layout:** user logicalSize when determining component visibility ([#368](https://github.com/qlik-oss/picasso.js/issues/368)) ([dfb6a91](https://github.com/qlik-oss/picasso.js/commit/dfb6a91))

## [0.23.1](https://github.com/qlik-oss/picasso.js/compare/v0.23.0...v0.23.1) (2019-04-08)

### Bug Fixes

- **layout:** maintain display-order ([#366](https://github.com/qlik-oss/picasso.js/issues/366)) ([8c349bf](https://github.com/qlik-oss/picasso.js/commit/8c349bf))

# [0.23.0](https://github.com/qlik-oss/picasso.js/compare/v0.22.1...v0.23.0) (2019-04-05)

### Bug Fixes

- **bar-label:** add padding and background color to bar labels ([#355](https://github.com/qlik-oss/picasso.js/issues/355)) ([c412ae4](https://github.com/qlik-oss/picasso.js/commit/c412ae4))
- **scene-graph:** zero as default rx/ry ([#358](https://github.com/qlik-oss/picasso.js/issues/358)) ([411c13a](https://github.com/qlik-oss/picasso.js/commit/411c13a))
- text component issue ([#359](https://github.com/qlik-oss/picasso.js/issues/359)) ([da21220](https://github.com/qlik-oss/picasso.js/commit/da21220))

### Documentation

- update dockLayout references ([#362](https://github.com/qlik-oss/picasso.js/issues/362)) ([68c5251](https://github.com/qlik-oss/picasso.js/commit/68c5251))

### Features

- **bar-labels:** rounded background ([#360](https://github.com/qlik-oss/picasso.js/issues/360)) ([56ae3b6](https://github.com/qlik-oss/picasso.js/commit/56ae3b6))
- **brush-range:** add support for multiple fill targets ([#356](https://github.com/qlik-oss/picasso.js/issues/356)) ([9ad094f](https://github.com/qlik-oss/picasso.js/commit/9ad094f))
- **renderer:** rounded rectangle ([#357](https://github.com/qlik-oss/picasso.js/issues/357)) ([31a5dfd](https://github.com/qlik-oss/picasso.js/commit/31a5dfd))

### BREAKING CHANGES

- rect is now a reserved keyword for components

## [0.22.1](https://github.com/qlik-oss/picasso.js/compare/v0.22.0...v0.22.1) (2019-04-04)

### Bug Fixes

- **bar-labels:** fix the calculation of the bounds of a label when it is rotated -90 degree ([#351](https://github.com/qlik-oss/picasso.js/issues/351)) ([31a2347](https://github.com/qlik-oss/picasso.js/commit/31a2347))
- **grid-line:** broken for discrete scale ([#352](https://github.com/qlik-oss/picasso.js/issues/352)) ([bf5cb24](https://github.com/qlik-oss/picasso.js/commit/bf5cb24))
- **q-time-format:** floating precision ([#349](https://github.com/qlik-oss/picasso.js/issues/349)) ([5151022](https://github.com/qlik-oss/picasso.js/commit/5151022))
- **range-brush:** only render nodes from observed or active brush ([#350](https://github.com/qlik-oss/picasso.js/issues/350)) ([655c32c](https://github.com/qlik-oss/picasso.js/commit/655c32c))
- **range-brush:** show resize icon on bubble hover ([#353](https://github.com/qlik-oss/picasso.js/issues/353)) ([8523113](https://github.com/qlik-oss/picasso.js/commit/8523113))

### Performance Improvements

- **box:** improve performance for boxes ([#335](https://github.com/qlik-oss/picasso.js/issues/335)) ([037bef2](https://github.com/qlik-oss/picasso.js/commit/037bef2))

# [0.22.0](https://github.com/qlik-oss/picasso.js/compare/v0.21.0...v0.22.0) (2019-04-01)

### Bug Fixes

- only move elements that have new position ([#344](https://github.com/qlik-oss/picasso.js/issues/344)) ([0b2b5f6](https://github.com/qlik-oss/picasso.js/commit/0b2b5f6))
- **axis:** ellipsis threshold for continuous horizontal axis ([#347](https://github.com/qlik-oss/picasso.js/issues/347)) ([f921ade](https://github.com/qlik-oss/picasso.js/commit/f921ade))
- **bar-label:** require label to be fully inside a bar ([#343](https://github.com/qlik-oss/picasso.js/issues/343)) ([c0acb62](https://github.com/qlik-oss/picasso.js/commit/c0acb62))
- **dock-layout:** floor instead of ceil when rounding container values ([#345](https://github.com/qlik-oss/picasso.js/issues/345)) ([7f28718](https://github.com/qlik-oss/picasso.js/commit/7f28718))
- **tooltip:** scaling when using appendTo ([#341](https://github.com/qlik-oss/picasso.js/issues/341)) ([fd66ca2](https://github.com/qlik-oss/picasso.js/commit/fd66ca2))

### Features

- **axis:** add tiltThreshold ([#338](https://github.com/qlik-oss/picasso.js/issues/338)) ([8087912](https://github.com/qlik-oss/picasso.js/commit/8087912))
- **grid-lines:** support callbacks in grid-line settings ([#332](https://github.com/qlik-oss/picasso.js/issues/332)) ([e467375](https://github.com/qlik-oss/picasso.js/commit/e467375))
- **linear-scale:** allow custom minor tick values ([#339](https://github.com/qlik-oss/picasso.js/issues/339)) ([70daf2e](https://github.com/qlik-oss/picasso.js/commit/70daf2e))

### Performance Improvements

- **canvas-renderer:** set text context only when needed ([#328](https://github.com/qlik-oss/picasso.js/issues/328)) ([5a7b58d](https://github.com/qlik-oss/picasso.js/commit/5a7b58d))
- **q:** switch for each loops to for loops in extractor-t ([#340](https://github.com/qlik-oss/picasso.js/issues/340)) ([a56ca70](https://github.com/qlik-oss/picasso.js/commit/a56ca70))

# [0.21.0](https://github.com/qlik-oss/picasso.js/compare/v0.20.0...v0.21.0) (2019-03-14)

### Bug Fixes

- keep track of element order ([#323](https://github.com/qlik-oss/picasso.js/issues/323)) ([0d06be7](https://github.com/qlik-oss/picasso.js/commit/0d06be7))
- update component config ([#321](https://github.com/qlik-oss/picasso.js/issues/321)) ([900b02a](https://github.com/qlik-oss/picasso.js/commit/900b02a))
- **brush-area-dir:** render negative ranges ([#324](https://github.com/qlik-oss/picasso.js/issues/324)) ([cc22eda](https://github.com/qlik-oss/picasso.js/commit/cc22eda))
- **brush-range:** handle floating point ([#325](https://github.com/qlik-oss/picasso.js/issues/325)) ([b2b4fda](https://github.com/qlik-oss/picasso.js/commit/b2b4fda))
- **component-factory:** remove context event listeners on unmount ([#319](https://github.com/qlik-oss/picasso.js/issues/319)) ([a49dd62](https://github.com/qlik-oss/picasso.js/commit/a49dd62))
- **label:** take orientation into account when checking label visibility ([#313](https://github.com/qlik-oss/picasso.js/issues/313)) ([65f7247](https://github.com/qlik-oss/picasso.js/commit/65f7247))
- **tooltip:** clean up dispatcher events ([#318](https://github.com/qlik-oss/picasso.js/issues/318)) ([81f6f3b](https://github.com/qlik-oss/picasso.js/commit/81f6f3b))

### Features

- **brush-range:** editable bubbles ([#320](https://github.com/qlik-oss/picasso.js/issues/320)) ([44decb5](https://github.com/qlik-oss/picasso.js/commit/44decb5))

# [0.20.0](https://github.com/qlik-oss/picasso.js/compare/v0.19.0...v0.20.0) (2019-02-14)

### Bug Fixes

- **box:** remove Number.isNaN ([#296](https://github.com/qlik-oss/picasso.js/issues/296)) ([9f31c90](https://github.com/qlik-oss/picasso.js/commit/9f31c90))
- invert justify when bar direction is left ([#304](https://github.com/qlik-oss/picasso.js/issues/304)) ([88ecfd0](https://github.com/qlik-oss/picasso.js/commit/88ecfd0))
- setup emits on all components ([#300](https://github.com/qlik-oss/picasso.js/issues/300)) ([e9be4e1](https://github.com/qlik-oss/picasso.js/commit/e9be4e1))
- **dock-layout:** remove components docked at hidden components ([#310](https://github.com/qlik-oss/picasso.js/issues/310)) ([1ff1a59](https://github.com/qlik-oss/picasso.js/commit/1ff1a59))
- **scales:** fallback to default formatter ([#297](https://github.com/qlik-oss/picasso.js/issues/297)) ([62c7209](https://github.com/qlik-oss/picasso.js/commit/62c7209))
- **svg-renderer:** do not add undefined title attribute ([#305](https://github.com/qlik-oss/picasso.js/issues/305)) ([abaade7](https://github.com/qlik-oss/picasso.js/commit/abaade7))

### Features

- **brush-range:** add label settings ([#291](https://github.com/qlik-oss/picasso.js/issues/291)) ([ca8654f](https://github.com/qlik-oss/picasso.js/commit/ca8654f))
- **q:** add experimental virtual fields ([#309](https://github.com/qlik-oss/picasso.js/issues/309)) ([d2e5c41](https://github.com/qlik-oss/picasso.js/commit/d2e5c41))
- apply edgebleed on renderer container ([#308](https://github.com/qlik-oss/picasso.js/issues/308)) ([73d51b2](https://github.com/qlik-oss/picasso.js/commit/73d51b2))
- expose mode on brush consumer ([#301](https://github.com/qlik-oss/picasso.js/issues/301)) ([3253fd3](https://github.com/qlik-oss/picasso.js/commit/3253fd3))
- expose the visibility of a component ([#302](https://github.com/qlik-oss/picasso.js/issues/302)) ([d67e50d](https://github.com/qlik-oss/picasso.js/commit/d67e50d))
- set component key as attribute on renderer element ([#303](https://github.com/qlik-oss/picasso.js/issues/303)) ([d7713b8](https://github.com/qlik-oss/picasso.js/commit/d7713b8))
- **scene-node:** add boundsRelativeTo method ([#307](https://github.com/qlik-oss/picasso.js/issues/307)) ([541c8bf](https://github.com/qlik-oss/picasso.js/commit/541c8bf))

### Performance Improvements

- **q:** memoize q-number-formatter ([#284](https://github.com/qlik-oss/picasso.js/issues/284)) ([c857e10](https://github.com/qlik-oss/picasso.js/commit/c857e10))
- cache bounds calculations ([#290](https://github.com/qlik-oss/picasso.js/issues/290)) ([e4abc8f](https://github.com/qlik-oss/picasso.js/commit/e4abc8f))
- **q:** memoize time formatter ([#298](https://github.com/qlik-oss/picasso.js/issues/298)) ([1d71937](https://github.com/qlik-oss/picasso.js/commit/1d71937))

# [0.19.0](https://github.com/qlik-oss/picasso.js/compare/v0.18.2...v0.19.0) (2019-01-14)

### Bug Fixes

- **q:** add first or default check for empty qDataPages in extractor-t ([#276](https://github.com/qlik-oss/picasso.js/issues/276)) ([e5f3d82](https://github.com/qlik-oss/picasso.js/commit/e5f3d82))

### Features

- add support for patterns ([#283](https://github.com/qlik-oss/picasso.js/issues/283)) ([836c4a1](https://github.com/qlik-oss/picasso.js/commit/836c4a1))
- **labels:** allow text to overflow bars ([#280](https://github.com/qlik-oss/picasso.js/issues/280)) ([403f13c](https://github.com/qlik-oss/picasso.js/commit/403f13c))

### Performance Improvements

- lazy evaluation of scales and formatters ([#279](https://github.com/qlik-oss/picasso.js/issues/279)) ([33f0475](https://github.com/qlik-oss/picasso.js/commit/33f0475))
- remove unneeded indexOf in settings-resolver ([#282](https://github.com/qlik-oss/picasso.js/issues/282)) ([f28f167](https://github.com/qlik-oss/picasso.js/commit/f28f167))
- remove usage of concat ([#281](https://github.com/qlik-oss/picasso.js/issues/281)) ([a449b6e](https://github.com/qlik-oss/picasso.js/commit/a449b6e))

## [0.18.2](https://github.com/qlik-oss/picasso.js/compare/v0.18.1...v0.18.2) (2018-12-10)

### Reverts

- "fix(dock-layout): remove components that are docked at hidden components ([#261](https://github.com/qlik-oss/picasso.js/issues/261))" ([d923123](https://github.com/qlik-oss/picasso.js/commit/d923123))

## [0.18.1](https://github.com/qlik-oss/picasso.js/compare/v0.18.0...v0.18.1) (2018-12-04)

### Bug Fixes

- **event:** fix touch detection on hybrid ([#272](https://github.com/qlik-oss/picasso.js/issues/272)) ([09b0da0](https://github.com/qlik-oss/picasso.js/commit/09b0da0))

# [0.18.0](https://github.com/qlik-oss/picasso.js/compare/v0.17.0...v0.18.0) (2018-12-04)

### Bug Fixes

- **brush-area-dir:** remove targets without rect ([#271](https://github.com/qlik-oss/picasso.js/issues/271)) ([d1e205b](https://github.com/qlik-oss/picasso.js/commit/d1e205b))
- **dock-layout:** remove components that are docked at hidden components ([#261](https://github.com/qlik-oss/picasso.js/issues/261)) ([912f26a](https://github.com/qlik-oss/picasso.js/commit/912f26a))

### Features

- **brush-area-dir:** add support for multiple fill targets ([#266](https://github.com/qlik-oss/picasso.js/issues/266)) ([2800a95](https://github.com/qlik-oss/picasso.js/commit/2800a95))
- **data:** add support for reduce label ([#268](https://github.com/qlik-oss/picasso.js/issues/268)) ([dee01ba](https://github.com/qlik-oss/picasso.js/commit/dee01ba))

### Performance Improvements

- **data:** lazy evaluate collections ([#270](https://github.com/qlik-oss/picasso.js/issues/270)) ([3c706ba](https://github.com/qlik-oss/picasso.js/commit/3c706ba))
- **q:** use anonymous functions instead of Function constructor ([#269](https://github.com/qlik-oss/picasso.js/issues/269)) ([599d0f7](https://github.com/qlik-oss/picasso.js/commit/599d0f7))

# [0.17.0](https://github.com/qlik-oss/picasso.js/compare/v0.16.1...v0.17.0) (2018-11-27)

### Bug Fixes

- **box:** min/maxWidthPx doesnt work when scale is inverted ([#264](https://github.com/qlik-oss/picasso.js/issues/264)) ([ac729b9](https://github.com/qlik-oss/picasso.js/commit/ac729b9))
- **events:** turn off default event handlers ([#262](https://github.com/qlik-oss/picasso.js/issues/262)) ([db882b7](https://github.com/qlik-oss/picasso.js/commit/db882b7))
- **tooltip:** clamp position to component bounds ([#259](https://github.com/qlik-oss/picasso.js/issues/259)) ([2ecdf5d](https://github.com/qlik-oss/picasso.js/commit/2ecdf5d))

### Features

- **axis:** add filter overlapping labels setting ([#257](https://github.com/qlik-oss/picasso.js/issues/257)) ([d4a99cb](https://github.com/qlik-oss/picasso.js/commit/d4a99cb))
- **debug:** add support for components that use the outer rect ([#258](https://github.com/qlik-oss/picasso.js/issues/258)) ([1d04c8e](https://github.com/qlik-oss/picasso.js/commit/1d04c8e))
- dock settings as a function ([#260](https://github.com/qlik-oss/picasso.js/issues/260)) ([b923b37](https://github.com/qlik-oss/picasso.js/commit/b923b37))

## [0.16.1](https://github.com/qlik-oss/picasso.js/compare/v0.16.0...v0.16.1) (2018-11-13)

**Note:** Version bump only for package picasso.js

# [0.16.0](https://github.com/qlik-oss/picasso.js/compare/v0.15.0...v0.16.0) (2018-11-07)

### Bug Fixes

- **axis:** labels rendered outside the axis area ([#238](https://github.com/qlik-oss/picasso.js/issues/238)) ([e42f759](https://github.com/qlik-oss/picasso.js/commit/e42f759))
- **box:** out of bounds symbol arrow direction ([#245](https://github.com/qlik-oss/picasso.js/issues/245)) ([8993028](https://github.com/qlik-oss/picasso.js/commit/8993028))
- **brush:** brush only nodes with data ([#231](https://github.com/qlik-oss/picasso.js/issues/231)) ([38ce4a9](https://github.com/qlik-oss/picasso.js/commit/38ce4a9))
- **data:** undefined data source in field ([#243](https://github.com/qlik-oss/picasso.js/issues/243)) ([2ad225f](https://github.com/qlik-oss/picasso.js/commit/2ad225f))
- **layers:** preserve original index if equal ([#236](https://github.com/qlik-oss/picasso.js/issues/236)) ([a531a70](https://github.com/qlik-oss/picasso.js/commit/a531a70))
- **text:** text line height leading space ([#250](https://github.com/qlik-oss/picasso.js/issues/250)) ([707f707](https://github.com/qlik-oss/picasso.js/commit/707f707))

### Features

- expose symbol registry and factory ([#230](https://github.com/qlik-oss/picasso.js/issues/230)) ([bc9b248](https://github.com/qlik-oss/picasso.js/commit/bc9b248))
- **box-marker:** out of bounds feature for box marker ([#234](https://github.com/qlik-oss/picasso.js/issues/234)) ([31f8536](https://github.com/qlik-oss/picasso.js/commit/31f8536))
- **brush-range:** observe brush changes ([#246](https://github.com/qlik-oss/picasso.js/issues/246)) ([3b5cf0a](https://github.com/qlik-oss/picasso.js/commit/3b5cf0a))
- **scene-graph:** get parent and child nodes ([#241](https://github.com/qlik-oss/picasso.js/issues/241)) ([60615f7](https://github.com/qlik-oss/picasso.js/commit/60615f7))
- make it possible to exclude specific components from update ([#248](https://github.com/qlik-oss/picasso.js/issues/248)) ([b8c32f5](https://github.com/qlik-oss/picasso.js/commit/b8c32f5))

<a name="0.15.0"></a>

# [0.15.0](https://github.com/qlik-oss/picasso.js/compare/v0.14.0...v0.15.0) (2018-10-09)

### Bug Fixes

- **box:** add logic for minWidthPx ([#225](https://github.com/qlik-oss/picasso.js/issues/225)) ([567941e](https://github.com/qlik-oss/picasso.js/commit/567941e))

### Features

- **line:** add layer sort option ([#228](https://github.com/qlik-oss/picasso.js/issues/228)) ([b7d7e79](https://github.com/qlik-oss/picasso.js/commit/b7d7e79)), closes [#220](https://github.com/qlik-oss/picasso.js/issues/220)
- **range-brush:** add keys to dom elements ([#226](https://github.com/qlik-oss/picasso.js/issues/226)) ([f152ef6](https://github.com/qlik-oss/picasso.js/commit/f152ef6))

<a name="0.14.0"></a>

# [0.14.0](https://github.com/qlik-oss/picasso.js/compare/v0.13.3...v0.14.0) (2018-10-01)

### Bug Fixes

- update line settings ([#208](https://github.com/qlik-oss/picasso.js/issues/208)) ([8bd4619](https://github.com/qlik-oss/picasso.js/commit/8bd4619)), closes [#144](https://github.com/qlik-oss/picasso.js/issues/144)
- use utc seconds ([d364ca0](https://github.com/qlik-oss/picasso.js/commit/d364ca0))
- use UTC time ([#216](https://github.com/qlik-oss/picasso.js/issues/216)) ([15cbde1](https://github.com/qlik-oss/picasso.js/commit/15cbde1))

### Features

- add debug components ([#199](https://github.com/qlik-oss/picasso.js/issues/199)) ([cbca2f1](https://github.com/qlik-oss/picasso.js/commit/cbca2f1))
- add range option for band scale ([#219](https://github.com/qlik-oss/picasso.js/issues/219)) ([0bd6b81](https://github.com/qlik-oss/picasso.js/commit/0bd6b81))
- add support for visual collision on polyline ([#198](https://github.com/qlik-oss/picasso.js/issues/198)) ([54613bd](https://github.com/qlik-oss/picasso.js/commit/54613bd))

<a name="0.13.3"></a>

## [0.13.3](https://github.com/qlik-oss/picasso.js/compare/v0.13.2...v0.13.3) (2018-09-25)

**Note:** Version bump only for package picasso.js

<a name="0.13.2"></a>

## [0.13.2](https://github.com/qlik-oss/picasso.js/compare/v0.13.1...v0.13.2) (2018-09-24)

**Note:** Version bump only for package picasso.js

<a name="0.13.1"></a>

## [0.13.1](https://github.com/qlik-oss/picasso.js/compare/v0.13.0...v0.13.1) (2018-09-20)

### Bug Fixes

- **scrollbar:** class value as string ([2df93fe](https://github.com/qlik-oss/picasso.js/commit/2df93fe))

<a name="0.13.0"></a>

# [0.13.0](https://github.com/qlik-oss/picasso.js/compare/v0.12.2...v0.13.0) (2018-09-20)

### Bug Fixes

- **q:** handle qNoOfLeftDims = -1 for q-brush ([#175](https://github.com/qlik-oss/picasso.js/issues/175)) ([20c18db](https://github.com/qlik-oss/picasso.js/commit/20c18db))
- **q:** use fallback qColumnOrder if not set properly ([#185](https://github.com/qlik-oss/picasso.js/issues/185)) ([ebe7e48](https://github.com/qlik-oss/picasso.js/commit/ebe7e48))
- **scene-graph:** bounds collision with transform ([#191](https://github.com/qlik-oss/picasso.js/issues/191)) ([5fdfc7f](https://github.com/qlik-oss/picasso.js/commit/5fdfc7f))
- **scene-graph:** class selector partial match ([#190](https://github.com/qlik-oss/picasso.js/issues/190)) ([2f6bb62](https://github.com/qlik-oss/picasso.js/commit/2f6bb62))

### Features

- add filter for brush consumer ([#192](https://github.com/qlik-oss/picasso.js/issues/192)) ([62cbb74](https://github.com/qlik-oss/picasso.js/commit/62cbb74))
- check component existence before trying to create it ([#176](https://github.com/qlik-oss/picasso.js/issues/176)) ([8bda350](https://github.com/qlik-oss/picasso.js/commit/8bda350)), closes [#80](https://github.com/qlik-oss/picasso.js/issues/80)
- support functions in brush style props ([#194](https://github.com/qlik-oss/picasso.js/issues/194)) ([f776fe0](https://github.com/qlik-oss/picasso.js/commit/f776fe0))

<a name="0.12.2"></a>

## [0.12.2](https://github.com/qlik-oss/picasso.js/compare/v0.12.1...v0.12.2) (2018-08-23)

**Note:** Version bump only for package picasso.js

<a name="0.12.1"></a>

## [0.12.1](https://github.com/qlik-oss/picasso.js/compare/v0.12.0...v0.12.1) (2018-08-23)

### Bug Fixes

- use parentNode property instead of parentElement where applicable ([#173](https://github.com/qlik-oss/picasso.js/issues/173)) ([c8607fb](https://github.com/qlik-oss/picasso.js/commit/c8607fb))

<a name="0.12.0"></a>

# [0.12.0](https://github.com/qlik-oss/picasso.js/compare/v0.11.0...v0.12.0) (2018-08-22)

### Features

- **pie:** only show pie slices when outerRadius >= innerRadius ([#149](https://github.com/qlik-oss/picasso.js/issues/149)) ([fb9e93d](https://github.com/qlik-oss/picasso.js/commit/fb9e93d))
- **q:** add hierarchy support for qMode='S' ([#150](https://github.com/qlik-oss/picasso.js/issues/150)) ([9f9e33b](https://github.com/qlik-oss/picasso.js/commit/9f9e33b))
- **svg-renderer:** title attribute ([#138](https://github.com/qlik-oss/picasso.js/issues/138)) ([b35c2f8](https://github.com/qlik-oss/picasso.js/commit/b35c2f8))
- Enable selectPivotCells for brush ([#146](https://github.com/qlik-oss/picasso.js/issues/146)) ([f15c4ca](https://github.com/qlik-oss/picasso.js/commit/f15c4ca))
- grid-line ticks strokeDasharray support ([#143](https://github.com/qlik-oss/picasso.js/issues/143)) ([c720ee7](https://github.com/qlik-oss/picasso.js/commit/c720ee7))
- stroke-linejoin ([#148](https://github.com/qlik-oss/picasso.js/issues/148)) ([4ca749d](https://github.com/qlik-oss/picasso.js/commit/4ca749d))
- tooltip ([#147](https://github.com/qlik-oss/picasso.js/issues/147)) ([c09d726](https://github.com/qlik-oss/picasso.js/commit/c09d726))

<a name="0.11.0"></a>

# [0.11.0](https://github.com/qlik-oss/picasso.js/compare/v0.10.4...v0.11.0) (2018-07-14)

### Bug Fixes

- **q:** use abbreviation pattern when qNumFormat.qType is U ([#139](https://github.com/qlik-oss/picasso.js/issues/139)) ([f508c69](https://github.com/qlik-oss/picasso.js/commit/f508c69))
- **svg-renderer:** use quotation marks on gradient url ([#137](https://github.com/qlik-oss/picasso.js/issues/137)) ([366a687](https://github.com/qlik-oss/picasso.js/commit/366a687))

### Features

- **labels:** Change overlap handling for outside label strategy for pie slices ([#140](https://github.com/qlik-oss/picasso.js/issues/140)) ([a78328b](https://github.com/qlik-oss/picasso.js/commit/a78328b))

<a name="0.10.4"></a>

## [0.10.4](https://github.com/qlik-oss/picasso.js/compare/v0.10.3...v0.10.4) (2018-07-04)

### Bug Fixes

- **legend-cat:** Handle RTL using dir attribute ([#124](https://github.com/qlik-oss/picasso.js/issues/124)) ([0166ff3](https://github.com/qlik-oss/picasso.js/commit/0166ff3))
- **scenegraph:** allow small rounding errors in polygon detection ([#123](https://github.com/qlik-oss/picasso.js/issues/123)) ([d92f54d](https://github.com/qlik-oss/picasso.js/commit/d92f54d))

<a name="0.10.3"></a>

## [0.10.3](https://github.com/qlik-oss/picasso.js/compare/v0.10.2...v0.10.3) (2018-06-27)

### Bug Fixes

- **legend-cat:** fix disabled attribute in button ([#122](https://github.com/qlik-oss/picasso.js/issues/122)) ([0fbdf6b](https://github.com/qlik-oss/picasso.js/commit/0fbdf6b))

<a name="0.10.2"></a>

## [0.10.2](https://github.com/qlik-oss/picasso.js/compare/v0.10.1...v0.10.2) (2018-06-27)

**Note:** Version bump only for package undefined

<a name="0.10.1"></a>

## [0.10.1](https://github.com/qlik-oss/picasso.js/compare/0.10.0...0.10.1) (2018-06-27)

### Bug Fixes

- **labels:** Fix crash on empty labels in rows strategy ([#119](https://github.com/qlik-oss/picasso.js/issues/119)) ([e8c2b5a](https://github.com/qlik-oss/picasso.js/commit/e8c2b5a))

<a name="0.10.0"></a>

# [0.10.0](https://github.com/qlik-oss/picasso.js/compare/v0.9.0...v0.10.0) (2018-06-25)

### Bug Fixes

- **labels:** Fix label overlap in slice strategy ([#116](https://github.com/qlik-oss/picasso.js/issues/116)) ([ee5405e](https://github.com/qlik-oss/picasso.js/commit/ee5405e))
- **labels:** No rendering outside of parent rect ([#117](https://github.com/qlik-oss/picasso.js/issues/117)) ([02d773d](https://github.com/qlik-oss/picasso.js/commit/02d773d))
- **q:** fix q brush when layout is missing ([#118](https://github.com/qlik-oss/picasso.js/issues/118)) ([163da33](https://github.com/qlik-oss/picasso.js/commit/163da33))
- **render-order:** Render components in specified order ([#114](https://github.com/qlik-oss/picasso.js/issues/114)) ([96e5114](https://github.com/qlik-oss/picasso.js/commit/96e5114))
- **scene-graph:** bounds collision ([#115](https://github.com/qlik-oss/picasso.js/issues/115)) ([6623803](https://github.com/qlik-oss/picasso.js/commit/6623803))

### Features

- **scenegraph:** add default collider on text nodes ([#108](https://github.com/qlik-oss/picasso.js/issues/108)) ([90c8848](https://github.com/qlik-oss/picasso.js/commit/90c8848))

<a name="0.9.0"></a>

# [0.9.0](https://github.com/qlik-oss/picasso.js/compare/v0.8.0...v0.9.0) (2018-06-14)

### Bug Fixes

- **dom-renderer:** clear vnode on destory ([#89](https://github.com/qlik-oss/picasso.js/issues/89)) ([406780f](https://github.com/qlik-oss/picasso.js/commit/406780f))
- legend-cat formatter ([#97](https://github.com/qlik-oss/picasso.js/issues/97)) ([1612c82](https://github.com/qlik-oss/picasso.js/commit/1612c82))
- **label-strategy:** Fix error when using rows strategy on non circle slices ([#99](https://github.com/qlik-oss/picasso.js/issues/99)) ([e22a36c](https://github.com/qlik-oss/picasso.js/commit/e22a36c))
- **labels:** ellipsed text in bars strategy ([#87](https://github.com/qlik-oss/picasso.js/issues/87)) ([ff4e11d](https://github.com/qlik-oss/picasso.js/commit/ff4e11d))
- **layout:** do not re-position components on partial data update ([#104](https://github.com/qlik-oss/picasso.js/issues/104)) ([54ee8f2](https://github.com/qlik-oss/picasso.js/commit/54ee8f2))
- **legend-cat:** Remove commented import ([#96](https://github.com/qlik-oss/picasso.js/issues/96)) ([be21b18](https://github.com/qlik-oss/picasso.js/commit/be21b18))
- **q:** Register number & time formatter when using q plugin ([#98](https://github.com/qlik-oss/picasso.js/issues/98)) ([37831a3](https://github.com/qlik-oss/picasso.js/commit/37831a3))
- **q:** use auto formatter when qNumFormat is missing ([#91](https://github.com/qlik-oss/picasso.js/issues/91)) ([4f9c2a6](https://github.com/qlik-oss/picasso.js/commit/4f9c2a6))
- **scene-node:** append all component meta ([#105](https://github.com/qlik-oss/picasso.js/issues/105)) ([62d7fb0](https://github.com/qlik-oss/picasso.js/commit/62d7fb0))

### Features

- **brush-trigger:** Component level flag to disable brush triggers ([#90](https://github.com/qlik-oss/picasso.js/issues/90)) ([f398060](https://github.com/qlik-oss/picasso.js/commit/f398060))
- **label-strategy:** Rows label strategy ([#81](https://github.com/qlik-oss/picasso.js/issues/81)) ([ca35ece](https://github.com/qlik-oss/picasso.js/commit/ca35ece))
- **legend-cat:** legend cat expose scroll offset ([#93](https://github.com/qlik-oss/picasso.js/issues/93)) ([c38d284](https://github.com/qlik-oss/picasso.js/commit/c38d284))
- **q:** add support for qTreeData and qMode=K ([#88](https://github.com/qlik-oss/picasso.js/issues/88)) ([e43443d](https://github.com/qlik-oss/picasso.js/commit/e43443d))
- add strokeDasharray as option to line component ([#106](https://github.com/qlik-oss/picasso.js/issues/106)) ([fb60bd7](https://github.com/qlik-oss/picasso.js/commit/fb60bd7))
- expose theme on chart instance ([#94](https://github.com/qlik-oss/picasso.js/issues/94)) ([ddffb7f](https://github.com/qlik-oss/picasso.js/commit/ddffb7f))
- override categorical color range ([#100](https://github.com/qlik-oss/picasso.js/issues/100)) ([86fa437](https://github.com/qlik-oss/picasso.js/commit/86fa437))

<a name="0.8.0"></a>

# [0.8.0](https://github.com/qlik-oss/picasso.js/compare/v0.7.0...v0.8.0) (2018-05-15)

### Bug Fixes

- **legend-cat:** threshold legend wrong brush source bugfix ([#66](https://github.com/qlik-oss/picasso.js/issues/66)) ([2b3510c](https://github.com/qlik-oss/picasso.js/commit/2b3510c))

### Features

- share per pie slice ([#68](https://github.com/qlik-oss/picasso.js/issues/68)) ([9caaba5](https://github.com/qlik-oss/picasso.js/commit/9caaba5))
- **brush:** link brushes ([#72](https://github.com/qlik-oss/picasso.js/issues/72)) ([1fe6dd0](https://github.com/qlik-oss/picasso.js/commit/1fe6dd0))
- **data:** add parse config ([8c0b4b6](https://github.com/qlik-oss/picasso.js/commit/8c0b4b6))
- **data:** support DSV as input ([7ab9087](https://github.com/qlik-oss/picasso.js/commit/7ab9087))
- **data:** support object array input ([dd32291](https://github.com/qlik-oss/picasso.js/commit/dd32291))
- **label-strategy:** Outside labels for pie slices ([#75](https://github.com/qlik-oss/picasso.js/issues/75)) ([5537175](https://github.com/qlik-oss/picasso.js/commit/5537175))

<a name="0.7.0"></a>

# [0.7.0](https://github.com/qlik-oss/picasso.js/compare/v0.6.0...v0.7.0) (2018-04-05)

### Bug Fixes

- inactive all shapes on brush start ([#56](https://github.com/qlik-oss/picasso.js/issues/56)) ([4053e13](https://github.com/qlik-oss/picasso.js/commit/4053e13))
- **legend-cat:** threshold color rendering order ([#62](https://github.com/qlik-oss/picasso.js/issues/62)) ([333c98d](https://github.com/qlik-oss/picasso.js/commit/333c98d))
- **legend-seq:** Title use fallback from majorScale ([#55](https://github.com/qlik-oss/picasso.js/issues/55)) ([85d1983](https://github.com/qlik-oss/picasso.js/commit/85d1983))
- **q:** extracting data from empty K cubes throws error ([#60](https://github.com/qlik-oss/picasso.js/issues/60)) ([51419c3](https://github.com/qlik-oss/picasso.js/commit/51419c3))

### Chores

- simplify rollup ([#54](https://github.com/qlik-oss/picasso.js/issues/54)) ([39e4c09](https://github.com/qlik-oss/picasso.js/commit/39e4c09))

### Features

- sort extracted data ([#61](https://github.com/qlik-oss/picasso.js/issues/61)) ([6301c83](https://github.com/qlik-oss/picasso.js/commit/6301c83)), closes [#50](https://github.com/qlik-oss/picasso.js/issues/50)

### BREAKING CHANGES

- Now using `dist/picasso.js` as the only main file. `dist/picasso.min.js` does not exist any more and the published `dist/picasso.js` file is uglified & minifed, and has a sourcemap linked to it.

<a name="0.6.0"></a>

# [0.6.0](https://github.com/qlik-oss/picasso.js/compare/v0.5.3...v0.6.0) (2018-03-08)

### Bug Fixes

- **component-box:** fix scale sizing ([75d2cac](https://github.com/qlik-oss/picasso.js/commit/75d2cac))
- **legend-cat:** improve alignment of content ([#45](https://github.com/qlik-oss/picasso.js/issues/45)) ([58fd732](https://github.com/qlik-oss/picasso.js/commit/58fd732))
- **q:** take localeInfo into account when formatting ([e4151c5](https://github.com/qlik-oss/picasso.js/commit/e4151c5))
- **renderer:** reset scene when clearing render ([#47](https://github.com/qlik-oss/picasso.js/issues/47)) ([3793443](https://github.com/qlik-oss/picasso.js/commit/3793443))

### Code Refactoring

- callback argument on scale settings ([#36](https://github.com/qlik-oss/picasso.js/issues/36)) ([ce6b0f5](https://github.com/qlik-oss/picasso.js/commit/ce6b0f5))

### Features

- **q:** add support for custom number abbreviations ([dcc5fc0](https://github.com/qlik-oss/picasso.js/commit/dcc5fc0))
- brush area component ([#44](https://github.com/qlik-oss/picasso.js/issues/44)) ([97f859f](https://github.com/qlik-oss/picasso.js/commit/97f859f))

### BREAKING CHANGES

- Exposes similar callback argument as the component settings. Valid for scales defined under the `scales` property and directly in a component definition.

_All scales_ settings now supports a callback function. Those who had support previously have the their callback argument changed to an object.

<a name="0.5.3"></a>

## [0.5.3](https://github.com/qlik-oss/picasso.js/compare/v0.5.1...v0.5.3) (2018-02-23)

### Bug Fixes

- **data:** falsy fields are not included in data extraction ([12e0221](https://github.com/qlik-oss/picasso.js/commit/12e0221))
- add missing source to field ([#30](https://github.com/qlik-oss/picasso.js/issues/30)) ([fc8eea3](https://github.com/qlik-oss/picasso.js/commit/fc8eea3))
- band scale datum method returns undefined ([#38](https://github.com/qlik-oss/picasso.js/issues/38)) ([e9bb3a5](https://github.com/qlik-oss/picasso.js/commit/e9bb3a5))
- exception in label component when target node is outside render container ([#34](https://github.com/qlik-oss/picasso.js/issues/34)) ([1a62c6d](https://github.com/qlik-oss/picasso.js/commit/1a62c6d))
- getAffectedShapes should not return duplicates ([#33](https://github.com/qlik-oss/picasso.js/issues/33)) ([c7b8792](https://github.com/qlik-oss/picasso.js/commit/c7b8792))
- legend title is duplicated ([#35](https://github.com/qlik-oss/picasso.js/issues/35)) ([543aa06](https://github.com/qlik-oss/picasso.js/commit/543aa06))
