## [1.140.1](https://github.com/bamiyanapp/karuta/compare/v1.140.0...v1.140.1) (2027-01-01)

### Bug Fixes

* **infra:** 末尾に/の無い'/stable'・'/canary'にもindex.htmlを返す ([b6a1f61](https://github.com/bamiyanapp/karuta/commit/b6a1f61fe5a623d5f875e52becf94d0e289358ad)), closes [#2781](https://github.com/bamiyanapp/karuta/issues/2781)

# [1.140.0](https://github.com/bamiyanapp/karuta/compare/v1.139.3...v1.140.0) (2027-01-01)

### Features

* **frontend:** 読み上げ済みのリセットを足し、リロードしても読み上げ済みを6時間残す ([#2786](https://github.com/bamiyanapp/karuta/issues/2786)) ([7ee5c0b](https://github.com/bamiyanapp/karuta/commit/7ee5c0bc5baf38fef2dcb0a454863d4426523437)), closes [#2780](https://github.com/bamiyanapp/karuta/issues/2780)

## [1.139.3](https://github.com/bamiyanapp/karuta/compare/v1.139.2...v1.139.3) (2027-01-01)

### Bug Fixes

* **frontend:** 読み上げ履歴から音声データを外し、退避先URLの末尾に/を付ける ([#2782](https://github.com/bamiyanapp/karuta/issues/2782)) ([ee843d8](https://github.com/bamiyanapp/karuta/commit/ee843d8966a30885b31c0249d0e0d0907de195e7)), closes [#2781](https://github.com/bamiyanapp/karuta/issues/2781)

## [1.139.2](https://github.com/bamiyanapp/karuta/compare/v1.139.1...v1.139.2) (2026-12-31)

### Performance Improvements

* **frontend:** 準備完了画面の画像をWebPへ置き換える ([#2760](https://github.com/bamiyanapp/karuta/issues/2760)) ([82a1eda](https://github.com/bamiyanapp/karuta/commit/82a1eda4d82e9bd871dfbb7efdbcea96c927c707)), closes [#2186](https://github.com/bamiyanapp/karuta/issues/2186)

## [1.139.1](https://github.com/bamiyanapp/karuta/compare/v1.139.0...v1.139.1) (2026-12-27)

### Performance Improvements

* **frontend:** 準備完了画面の画像WebP化パッチをpendingに追加する（[#2186](https://github.com/bamiyanapp/karuta/issues/2186)） ([#2742](https://github.com/bamiyanapp/karuta/issues/2742)) ([8fe8161](https://github.com/bamiyanapp/karuta/commit/8fe81611ce5dd7bb9bba040687e4c385cb9cf0f7))

# [1.139.0](https://github.com/bamiyanapp/karuta/compare/v1.138.3...v1.139.0) (2026-12-24)

### Features

* **ci:** Claude自動着手（ready-for-auto・[@claude](https://github.com/claude)）を導入する ([#2724](https://github.com/bamiyanapp/karuta/issues/2724)) ([5750f3d](https://github.com/bamiyanapp/karuta/commit/5750f3dbdf97038dd10999b50e28e53aac7a98c0)), closes [#2723](https://github.com/bamiyanapp/karuta/issues/2723)

## [1.138.3](https://github.com/bamiyanapp/karuta/compare/v1.138.2...v1.138.3) (2026-12-18)

### Performance Improvements

* **frontend:** Bootstrapを部分読み込みにしてCSSを削減する（[#2186](https://github.com/bamiyanapp/karuta/issues/2186)、[#2608](https://github.com/bamiyanapp/karuta/issues/2608)の最新main載せ替え） ([a9f332b](https://github.com/bamiyanapp/karuta/commit/a9f332bcfec67008230ab4aff109ec8a5c2d64ff))

## [1.138.2](https://github.com/bamiyanapp/karuta/compare/v1.138.1...v1.138.2) (2026-12-17)

### Bug Fixes

* **infra:** OIDCの信頼ポリシーへenvironment:github-pagesを追加する ([#2622](https://github.com/bamiyanapp/karuta/issues/2622)) ([a7a82ab](https://github.com/bamiyanapp/karuta/commit/a7a82ab3b12226200ffad877707ba5659cbbab78)), closes [#2621](https://github.com/bamiyanapp/karuta/issues/2621)

## [1.138.2](https://github.com/bamiyanapp/karuta/compare/v1.138.1...v1.138.2) (2026-12-17)

### Bug Fixes

* **infra:** OIDCの信頼ポリシーへenvironment:github-pagesを追加する ([#2622](https://github.com/bamiyanapp/karuta/issues/2622)) ([a7a82ab](https://github.com/bamiyanapp/karuta/commit/a7a82ab3b12226200ffad877707ba5659cbbab78)), closes [#2621](https://github.com/bamiyanapp/karuta/issues/2621)

## [1.138.1](https://github.com/bamiyanapp/karuta/compare/v1.138.0...v1.138.1) (2026-12-17)

### Bug Fixes

* docs生成器の追随漏れを直して再生成する ([#2614](https://github.com/bamiyanapp/karuta/issues/2614)) ([4323c99](https://github.com/bamiyanapp/karuta/commit/4323c993b2a616256b9f131f2fe44968bcba58dd))

# [1.138.0](https://github.com/bamiyanapp/karuta/compare/v1.137.0...v1.138.0) (2026-12-17)

### Features

* **ci:** 不要ブランチの削除候補を判定するスクリプトを追加する ([#2609](https://github.com/bamiyanapp/karuta/issues/2609)) ([c868b7c](https://github.com/bamiyanapp/karuta/commit/c868b7c3d99b01f2c416d6dafdb69967872b5a5f)), closes [#2442](https://github.com/bamiyanapp/karuta/issues/2442)

### Performance Improvements

* **frontend:** フォントをサブセット化してCSSを削減する ([#2607](https://github.com/bamiyanapp/karuta/issues/2607)) ([818c20a](https://github.com/bamiyanapp/karuta/commit/818c20a1f625b6988c9fb1210fa4c397d1c47a20)), closes [#2186](https://github.com/bamiyanapp/karuta/issues/2186)

# [1.137.0](https://github.com/bamiyanapp/karuta/compare/v1.136.0...v1.137.0) (2026-11-28)

### Features

* **frontend:** fetch detail without audio and load audio on demand ([#2445](https://github.com/bamiyanapp/karuta/issues/2445)) ([ca74aaf](https://github.com/bamiyanapp/karuta/commit/ca74aaf05935b1053748c248ff10e3000d9daf31)), closes [#2191](https://github.com/bamiyanapp/karuta/issues/2191)

# [1.136.0](https://github.com/bamiyanapp/karuta/compare/v1.135.0...v1.136.0) (2026-11-27)

### Features

* **backend:** add phraseId GSI query and audio=false for the detail screen ([#2426](https://github.com/bamiyanapp/karuta/issues/2426)) ([47e7504](https://github.com/bamiyanapp/karuta/commit/47e7504c6f0b9eb1a4ae77828764b8a60b7d3396)), closes [#2191](https://github.com/bamiyanapp/karuta/issues/2191)

# [1.135.0](https://github.com/bamiyanapp/karuta/compare/v1.134.1...v1.135.0) (2026-11-27)

### Features

* **infra:** add Content-Security-Policy to the CloudFront headers policy ([#2425](https://github.com/bamiyanapp/karuta/issues/2425)) ([ab06fe8](https://github.com/bamiyanapp/karuta/commit/ab06fe8a0bffe46e746e96ee5eb9f2b62deec4a6)), closes [#2386](https://github.com/bamiyanapp/karuta/issues/2386)

## [1.134.1](https://github.com/bamiyanapp/karuta/compare/v1.134.0...v1.134.1) (2026-11-27)

### Bug Fixes

* **backend:** stop returning internal error messages in 500 responses ([#2421](https://github.com/bamiyanapp/karuta/issues/2421)) ([f7a9973](https://github.com/bamiyanapp/karuta/commit/f7a99731d0085cbdf0d8873407e03d94b86b0044)), closes [#2180](https://github.com/bamiyanapp/karuta/issues/2180)

# [1.134.0](https://github.com/bamiyanapp/karuta/compare/v1.133.0...v1.134.0) (2026-11-27)

### Features

* **frontend:** enable max-lines and add meta description ([#2412](https://github.com/bamiyanapp/karuta/issues/2412)) ([4f56abc](https://github.com/bamiyanapp/karuta/commit/4f56abc61e15088a34ed5a1814039bf4d9e7a72b)), closes [#2265](https://github.com/bamiyanapp/karuta/issues/2265) [#2184](https://github.com/bamiyanapp/karuta/issues/2184)

# [1.133.0](https://github.com/bamiyanapp/karuta/compare/v1.132.0...v1.133.0) (2026-11-27)

### Features

* **infra:** enable DynamoDB deletion protection and add data-stack update workflow ([#2411](https://github.com/bamiyanapp/karuta/issues/2411)) ([f625eb0](https://github.com/bamiyanapp/karuta/commit/f625eb012185610f385eccdb08ac8e1dd2867bee)), closes [#2264](https://github.com/bamiyanapp/karuta/issues/2264)

# [1.132.0](https://github.com/bamiyanapp/karuta/compare/v1.131.1...v1.132.0) (2026-11-27)

### Features

* **infra:** add security headers (HSTS, nosniff, Referrer-Policy, X-Frame-Options) to CloudFront ([#2404](https://github.com/bamiyanapp/karuta/issues/2404)) ([8fa8988](https://github.com/bamiyanapp/karuta/commit/8fa8988c49308c232e524255985ff945f1a9e0c4)), closes [#2386](https://github.com/bamiyanapp/karuta/issues/2386)

## [1.131.1](https://github.com/bamiyanapp/karuta/compare/v1.131.0...v1.131.1) (2026-11-26)

### Bug Fixes

* **cd:** run semantic-release v26 on Node 26 ([#2393](https://github.com/bamiyanapp/karuta/issues/2393)) ([ae22bcc](https://github.com/bamiyanapp/karuta/commit/ae22bccde69d833cac271925961256908953ea08)), closes [#2377](https://github.com/bamiyanapp/karuta/issues/2377)

# [1.131.0](https://github.com/bamiyanapp/karuta/compare/v1.130.0...v1.131.0) (2026-11-26)


### Features

* **ci:** Node.js 26へ全参照を揃える ([#2378](https://github.com/bamiyanapp/karuta/issues/2378)) ([dc7c416](https://github.com/bamiyanapp/karuta/commit/dc7c4165bee18b64f16c55473e14a7e3874b33ba)), closes [#2377](https://github.com/bamiyanapp/karuta/issues/2377)

# [1.130.0](https://github.com/bamiyanapp/karuta/compare/v1.129.0...v1.130.0) (2026-11-21)


### Features

* **infra:** GitHub Actions用のOIDCプロバイダとデプロイ用ロールを追加する ([#2332](https://github.com/bamiyanapp/karuta/issues/2332)) ([debd623](https://github.com/bamiyanapp/karuta/commit/debd6232f508b75aa9f190b4c72da9e8a6abfb53)), closes [#2331](https://github.com/bamiyanapp/karuta/issues/2331)

# [1.129.0](https://github.com/bamiyanapp/karuta/compare/v1.128.0...v1.129.0) (2026-11-20)


### Features

* **frontend:** 取得失敗時に、画面内のエラー表示と再試行ボタンを出す ([#2307](https://github.com/bamiyanapp/karuta/issues/2307)) ([4f5c5ca](https://github.com/bamiyanapp/karuta/commit/4f5c5ca78d755946183b58da5b004f2c3e3acf33)), closes [#2190](https://github.com/bamiyanapp/karuta/issues/2190)

# [1.128.0](https://github.com/bamiyanapp/karuta/compare/v1.127.5...v1.128.0) (2026-11-20)


### Features

* **frontend:** CSP対応の準備として、インラインスクリプトの外部化とE2Eの違反検知を入れる ([#2306](https://github.com/bamiyanapp/karuta/issues/2306)) ([74a7439](https://github.com/bamiyanapp/karuta/commit/74a74395b825ee2cf5456444945b2aba04b68089)), closes [#2189](https://github.com/bamiyanapp/karuta/issues/2189)

## [1.127.5](https://github.com/bamiyanapp/karuta/compare/v1.127.4...v1.127.5) (2026-11-20)


### Performance Improvements

* **frontend:** 最初の画面とゲーム画面以外を、画面を開くまで読み込まない ([#2303](https://github.com/bamiyanapp/karuta/issues/2303)) ([f843481](https://github.com/bamiyanapp/karuta/commit/f8434814c6de5df25d1608f379b6152ca78e2489)), closes [#2186](https://github.com/bamiyanapp/karuta/issues/2186)

## [1.127.4](https://github.com/bamiyanapp/karuta/compare/v1.127.3...v1.127.4) (2026-11-20)


### Bug Fixes

* **backend:** Pollyキャッシュの障害耐性・入力検証・クイズ大会の整合性を直す ([#2300](https://github.com/bamiyanapp/karuta/issues/2300)) ([10bf87d](https://github.com/bamiyanapp/karuta/commit/10bf87de64e873e379020aedef5e453ff783022c)), closes [#2181](https://github.com/bamiyanapp/karuta/issues/2181) [#2182](https://github.com/bamiyanapp/karuta/issues/2182) [#2183](https://github.com/bamiyanapp/karuta/issues/2183)

## [1.127.3](https://github.com/bamiyanapp/karuta/compare/v1.127.2...v1.127.3) (2026-11-20)


### Bug Fixes

* **backend:** DynamoDBのScan・Queryを全ページ取得し、1MB超でのデータ欠落を防ぐ ([#2296](https://github.com/bamiyanapp/karuta/issues/2296)) ([158dfc1](https://github.com/bamiyanapp/karuta/commit/158dfc18a57d0d7ec5a26f83370c9bb6fb8a564b)), closes [#2179](https://github.com/bamiyanapp/karuta/issues/2179)

## [1.127.2](https://github.com/bamiyanapp/karuta/compare/v1.127.1...v1.127.2) (2026-11-20)


### Bug Fixes

* **renovate:** managerFilePatternsの正規表現を/で囲む ([#2291](https://github.com/bamiyanapp/karuta/issues/2291)) ([276d828](https://github.com/bamiyanapp/karuta/commit/276d828cb67092f0b738155abc7c02646ddd50b9)), closes [#2290](https://github.com/bamiyanapp/karuta/issues/2290)

## [1.127.1](https://github.com/bamiyanapp/karuta/compare/v1.127.0...v1.127.1) (2026-11-19)


### Bug Fixes

* **ci:** カナリー定期実行のスキャン2種が毎日失敗する問題の、karuta側を直す ([#2273](https://github.com/bamiyanapp/karuta/issues/2273)) ([#2274](https://github.com/bamiyanapp/karuta/issues/2274)) ([7f51e8f](https://github.com/bamiyanapp/karuta/commit/7f51e8fc450b57ce64df3768f651b7f28e1dfa9b))

# [1.127.0](https://github.com/bamiyanapp/karuta/compare/v1.126.1...v1.127.0) (2026-11-18)


### Features

* window.confirmを共有のConfirmDialogへ置き換える ([#2242](https://github.com/bamiyanapp/karuta/issues/2242)) ([#2261](https://github.com/bamiyanapp/karuta/issues/2261)) ([f77d4b4](https://github.com/bamiyanapp/karuta/commit/f77d4b48e449959b0e41a48fea19009d2363e454))

## [1.126.1](https://github.com/bamiyanapp/karuta/compare/v1.126.0...v1.126.1) (2026-11-18)


### Bug Fixes

* **renovate:** self_refをタグ全体で抽出しusesと同時に更新させる ([#2240](https://github.com/bamiyanapp/karuta/issues/2240)) ([#2256](https://github.com/bamiyanapp/karuta/issues/2256)) ([a4b0e23](https://github.com/bamiyanapp/karuta/commit/a4b0e23accfd6e41f9454f0dcf85d700366d5db9))

# [1.126.0](https://github.com/bamiyanapp/karuta/compare/v1.125.0...v1.126.0) (2026-11-17)


### Features

* get-congratulation-audioの音声をPollyキャッシュの対象にする ([#2230](https://github.com/bamiyanapp/karuta/issues/2230)) ([1539a84](https://github.com/bamiyanapp/karuta/commit/1539a843092f15de7f0d5e667937726109096e50))

# [1.125.0](https://github.com/bamiyanapp/karuta/compare/v1.124.0...v1.125.0) (2026-11-17)


### Features

* 残りの公開APIにも送信元IP単位のレート制限を入れる ([#2229](https://github.com/bamiyanapp/karuta/issues/2229)) ([523c3e7](https://github.com/bamiyanapp/karuta/commit/523c3e7e3cee4dbc47fa56548b8e371b214b2c83))

# [1.124.0](https://github.com/bamiyanapp/karuta/compare/v1.123.6...v1.124.0) (2026-11-17)


### Features

* report-client-errorを送信元IP単位でレート制限し、LINE通知に総量上限を設ける ([#2227](https://github.com/bamiyanapp/karuta/issues/2227)) ([4da61b0](https://github.com/bamiyanapp/karuta/commit/4da61b005b3ffe0289cd9adabb313c5e4c18acda))

## [1.123.6](https://github.com/bamiyanapp/karuta/compare/v1.123.5...v1.123.6) (2026-11-17)


### Bug Fixes

* get-phraseのrepeatCount・speechRate・langを許可リストで正規化する ([#2224](https://github.com/bamiyanapp/karuta/issues/2224)) ([12049fb](https://github.com/bamiyanapp/karuta/commit/12049fb3a0abd2c0102c2f0d5bbae062bda7c0d8))

## [1.123.5](https://github.com/bamiyanapp/karuta/compare/v1.123.4...v1.123.5) (2026-11-13)


### Bug Fixes

* Lighthouse CIのnumberOfRunsを1から3へ増やす ([#2163](https://github.com/bamiyanapp/karuta/issues/2163)) ([0013e24](https://github.com/bamiyanapp/karuta/commit/0013e24446270b0c518627bc0f6a840177dbe27e))

## [1.123.4](https://github.com/bamiyanapp/karuta/compare/v1.123.3...v1.123.4) (2026-11-12)


### Bug Fixes

* マージ時にeslint-plugin-import-xが4.17.1へ巻き戻っていたのを修正する ([5b11304](https://github.com/bamiyanapp/karuta/commit/5b11304467393244d5ff33580c6a69fc98641e21))

## [1.123.3](https://github.com/bamiyanapp/karuta/compare/v1.123.2...v1.123.3) (2026-11-12)


### Bug Fixes

* frontendにtypescriptを追加しcapacitor.config.tsの読み込みを修復する ([#2155](https://github.com/bamiyanapp/karuta/issues/2155)) ([4df480e](https://github.com/bamiyanapp/karuta/commit/4df480e50e17212d8e30c294d6425086bc61de8f)), closes [#2154](https://github.com/bamiyanapp/karuta/issues/2154)

## [1.123.2](https://github.com/bamiyanapp/karuta/compare/v1.123.1...v1.123.2) (2026-11-12)


### Bug Fixes

* iOSビルドjobでdev-standards submoduleを取得する ([#2142](https://github.com/bamiyanapp/karuta/issues/2142)) ([5ab97f6](https://github.com/bamiyanapp/karuta/commit/5ab97f68cca02d95c325c8d30df68ab11bd8b70e)), closes [#2141](https://github.com/bamiyanapp/karuta/issues/2141)

## [1.123.1](https://github.com/bamiyanapp/karuta/compare/v1.123.0...v1.123.1) (2026-11-12)


### Bug Fixes

* useQuizRoomAdminのハンドシェイク中表示アサーションをwaitForに変更する ([#2140](https://github.com/bamiyanapp/karuta/issues/2140)) ([7289137](https://github.com/bamiyanapp/karuta/commit/7289137f33842358adea8323cd34e7e341089b47)), closes [#2139](https://github.com/bamiyanapp/karuta/issues/2139)

# [1.123.0](https://github.com/bamiyanapp/karuta/compare/v1.122.0...v1.123.0) (2026-11-08)


### Features

* **ci:** iOSシミュレータ用ビルドをCIアーティファクトとして保存する ([#2079](https://github.com/bamiyanapp/karuta/issues/2079)) ([95ddb19](https://github.com/bamiyanapp/karuta/commit/95ddb195e5dd8e490cd8a888176e6bcb9be46a4b))

# [1.122.0](https://github.com/bamiyanapp/karuta/compare/v1.121.0...v1.122.0) (2026-11-08)


### Features

* **ci:** PRで署名なしiOSビルドを検証するjobを追加する ([#2066](https://github.com/bamiyanapp/karuta/issues/2066)) ([29390d8](https://github.com/bamiyanapp/karuta/commit/29390d86ae8b2232bd4335605b3d115f93d0c9c4)), closes [#2065](https://github.com/bamiyanapp/karuta/issues/2065)

# [1.121.0](https://github.com/bamiyanapp/karuta/compare/v1.120.1...v1.121.0) (2026-11-08)


### Features

* **frontend:** CapacitorでiOSネイティブプロジェクトを追加する ([#2061](https://github.com/bamiyanapp/karuta/issues/2061)) ([75a18ab](https://github.com/bamiyanapp/karuta/commit/75a18ab56f8956abe283f4b9d7c913a1c9c4cf77))

## [1.120.1](https://github.com/bamiyanapp/karuta/compare/v1.120.0...v1.120.1) (2026-11-07)


### Bug Fixes

* **renovate:** self_refをRenovateの更新対象へ加える ([#2043](https://github.com/bamiyanapp/karuta/issues/2043)) ([caf8d6f](https://github.com/bamiyanapp/karuta/commit/caf8d6f5e6330fdf0f938c0c2564811a97105bdb))

# [1.120.0](https://github.com/bamiyanapp/karuta/compare/v1.119.7...v1.120.0) (2026-11-07)


### Features

* **ci/cd:** SBOM添付・secret scan機能を有効化し、self_refのズレを修正する ([#2041](https://github.com/bamiyanapp/karuta/issues/2041)) ([f81f7ab](https://github.com/bamiyanapp/karuta/commit/f81f7abef42c27009a5ebc8b9c809a9c9b70b287))

## [1.119.7](https://github.com/bamiyanapp/karuta/compare/v1.119.6...v1.119.7) (2026-11-07)


### Bug Fixes

* **renovate:** stylelintとstylelint-config-standardをグループ化する ([#2033](https://github.com/bamiyanapp/karuta/issues/2033)) ([bf81824](https://github.com/bamiyanapp/karuta/commit/bf81824c04b3ceaff3d1b092a3ed672e6f15dc34))

## [1.119.6](https://github.com/bamiyanapp/karuta/compare/v1.119.5...v1.119.6) (2026-11-03)


### Bug Fixes

* **canary:** canaryスタック未存在時もstableの配信中バージョンを表示する ([#2010](https://github.com/bamiyanapp/karuta/issues/2010)) ([2b2f09d](https://github.com/bamiyanapp/karuta/commit/2b2f09dc680d1f1961bcc031cdbeebd9d558ffb0))

## [1.119.5](https://github.com/bamiyanapp/karuta/compare/v1.119.4...v1.119.5) (2026-11-03)


### Bug Fixes

* self_refの取り残しを解消しdev-standards参照をv2.115.6へ統一する ([#2002](https://github.com/bamiyanapp/karuta/issues/2002)) ([0555e7b](https://github.com/bamiyanapp/karuta/commit/0555e7b4899d1c057b792cb628c44f97e24b9d6d))

## [1.119.4](https://github.com/bamiyanapp/karuta/compare/v1.119.3...v1.119.4) (2026-10-29)


### Bug Fixes

* **ci:** dev-standards参照をv2.114.2へ更新する ([#1954](https://github.com/bamiyanapp/karuta/issues/1954)) ([a963dcb](https://github.com/bamiyanapp/karuta/commit/a963dcbc6f7a687bd18eb1dbce72f849206474ac))

## [1.119.3](https://github.com/bamiyanapp/karuta/compare/v1.119.2...v1.119.3) (2026-10-27)


### Bug Fixes

* **ci:** promote-canary.ymlのdependency-full-scanジョブにpull-requests: readを追加する ([#1945](https://github.com/bamiyanapp/karuta/issues/1945)) ([3d36592](https://github.com/bamiyanapp/karuta/commit/3d36592b59a6a7b2f091c652bf7ac58189423dc6))

## [1.119.2](https://github.com/bamiyanapp/karuta/compare/v1.119.1...v1.119.2) (2026-10-25)


### Bug Fixes

* **frontend:** カテゴリ取得リトライを指数バックオフ化し、canaryのコールドスタートに耐えるようにする ([#1934](https://github.com/bamiyanapp/karuta/issues/1934)) ([2f50d06](https://github.com/bamiyanapp/karuta/commit/2f50d06c7c0fda8d48923230b6da09c6f0f1bb6d))

## [1.119.1](https://github.com/bamiyanapp/karuta/compare/v1.119.0...v1.119.1) (2026-10-25)


### Bug Fixes

* **ci:** dev-standards参照をv2.114.1へ更新する ([#1927](https://github.com/bamiyanapp/karuta/issues/1927)) ([d09374b](https://github.com/bamiyanapp/karuta/commit/d09374bccdbe2ac3709c75c1ce17be5b4cab1730))

# [1.119.0](https://github.com/bamiyanapp/karuta/compare/v1.118.2...v1.119.0) (2026-10-25)


### Features

* **ci:** canary-status.ymlをreusable-canary-status.yml呼び出しへ移行する ([#1924](https://github.com/bamiyanapp/karuta/issues/1924)) ([09dfd7c](https://github.com/bamiyanapp/karuta/commit/09dfd7c777771ad141dde62882e574aa784cc546)), closes [dev-standards#1196](https://github.com/dev-standards/issues/1196)

## [1.118.2](https://github.com/bamiyanapp/karuta/compare/v1.118.1...v1.118.2) (2026-10-24)


### Bug Fixes

* **ci:** README.mdのdev-standardsバージョン表示を自動追従させる ([#1915](https://github.com/bamiyanapp/karuta/issues/1915)) ([84525d9](https://github.com/bamiyanapp/karuta/commit/84525d908b97a466a42ffe4e266c61c47d6b0797)), closes [#1914](https://github.com/bamiyanapp/karuta/issues/1914)

## [1.118.1](https://github.com/bamiyanapp/karuta/compare/v1.118.0...v1.118.1) (2026-10-24)


### Bug Fixes

* **ci:** canary-status.ymlのCD完了トリガーを削除する ([#1903](https://github.com/bamiyanapp/karuta/issues/1903)) ([ccb83fc](https://github.com/bamiyanapp/karuta/commit/ccb83fcf9b43a49b20560d199bf872f993c9c5c4)), closes [#1902](https://github.com/bamiyanapp/karuta/issues/1902)

# [1.118.0](https://github.com/bamiyanapp/karuta/compare/v1.117.0...v1.118.0) (2026-10-22)


### Features

* **ci:** canary/stableのNode.jsランタイム遅延を定期検知する ([#1884](https://github.com/bamiyanapp/karuta/issues/1884)) ([2baf596](https://github.com/bamiyanapp/karuta/commit/2baf596663326fc1af5f2002dc70314683fd3268)), closes [#1883](https://github.com/bamiyanapp/karuta/issues/1883)

# [1.117.0](https://github.com/bamiyanapp/karuta/compare/v1.116.11...v1.117.0) (2026-10-22)


### Features

* **backend:** /get-versionでNode.jsの実行パッチバージョンを返す ([#1881](https://github.com/bamiyanapp/karuta/issues/1881)) ([b19e3a1](https://github.com/bamiyanapp/karuta/commit/b19e3a194ab508991e0330f81cf7a4a778648a8b)), closes [#1880](https://github.com/bamiyanapp/karuta/issues/1880)

## [1.116.11](https://github.com/bamiyanapp/karuta/compare/v1.116.10...v1.116.11) (2026-10-22)


### Bug Fixes

* **deps:** npm updateで解消可能な既知脆弱性を更新する ([42a34b9](https://github.com/bamiyanapp/karuta/commit/42a34b942e12d4a2fad006fbc5ba13c4dd014d34)), closes [#1855](https://github.com/bamiyanapp/karuta/issues/1855)

## [1.116.10](https://github.com/bamiyanapp/karuta/compare/v1.116.9...v1.116.10) (2026-10-22)


### Bug Fixes

* **ci:** dev-standardsをv2.105.7へ更新しself_refを追加する ([#1854](https://github.com/bamiyanapp/karuta/issues/1854)) ([e2b13d3](https://github.com/bamiyanapp/karuta/commit/e2b13d3cd49591c628d585f9e1539decdf93b954))
* **ci:** Lighthouse CIのPerformanceしきい値を65から60へ引き下げる ([#1849](https://github.com/bamiyanapp/karuta/issues/1849)) ([4d12540](https://github.com/bamiyanapp/karuta/commit/4d12540e0506e28c66105225e4609363a71478f0)), closes [#1848](https://github.com/bamiyanapp/karuta/issues/1848)

## [1.116.9](https://github.com/bamiyanapp/karuta/compare/v1.116.8...v1.116.9) (2026-10-21)


### Bug Fixes

* **ci:** dev-standards参照をv2.105.6へ更新する ([#1832](https://github.com/bamiyanapp/karuta/issues/1832)) ([9bba8d2](https://github.com/bamiyanapp/karuta/commit/9bba8d2029c902d0aab70f16aa8e3117da4e6d8d))

## [1.116.8](https://github.com/bamiyanapp/karuta/compare/v1.116.7...v1.116.8) (2026-10-21)


### Bug Fixes

* **ci:** dev-standards参照をv2.105.5へ更新し、self_ref入力を追加する ([#1828](https://github.com/bamiyanapp/karuta/issues/1828)) ([e7d5790](https://github.com/bamiyanapp/karuta/commit/e7d5790ca98088b91f925ab89d4069c08eb2a5e4))

## [1.116.7](https://github.com/bamiyanapp/karuta/compare/v1.116.6...v1.116.7) (2026-10-21)


### Bug Fixes

* **ci:** issue [#1668](https://github.com/bamiyanapp/karuta/issues/1668) verifyステップのCANARY/STABLEマーカー判定をversion.json比較方式へ修正する ([#1824](https://github.com/bamiyanapp/karuta/issues/1824)) ([419ecd7](https://github.com/bamiyanapp/karuta/commit/419ecd7b45547136fb3001e7b0dcc1fddb5c518f))

## [1.116.6](https://github.com/bamiyanapp/karuta/compare/v1.116.5...v1.116.6) (2026-10-19)


### Bug Fixes

* **frontend:** カテゴリ取得の一過性失敗によるfalse positiveエラーを解消 ([#1799](https://github.com/bamiyanapp/karuta/issues/1799)) ([4e8c1c7](https://github.com/bamiyanapp/karuta/commit/4e8c1c769cddcf837a7079a28f8d963fe0c315fc)), closes [#758](https://github.com/bamiyanapp/karuta/issues/758) [#1798](https://github.com/bamiyanapp/karuta/issues/1798)

## [1.116.5](https://github.com/bamiyanapp/karuta/compare/v1.116.4...v1.116.5) (2026-10-19)


### Bug Fixes

* **ci:** canary-status.mdの反映済みPR一覧をバージョンタグベースで算出する ([#1794](https://github.com/bamiyanapp/karuta/issues/1794)) ([45d2072](https://github.com/bamiyanapp/karuta/commit/45d207244b6781d60a8c9599744c445d444dacb0))

## [1.116.4](https://github.com/bamiyanapp/karuta/compare/v1.116.3...v1.116.4) (2026-10-18)


### Bug Fixes

* **ci:** canary-status.ymlをCD完了時にも再生成するようにする ([#1786](https://github.com/bamiyanapp/karuta/issues/1786)) ([558a184](https://github.com/bamiyanapp/karuta/commit/558a184179b38e11d2648dbebbe534c3757702c5))

## [1.116.3](https://github.com/bamiyanapp/karuta/compare/v1.116.2...v1.116.3) (2026-10-18)


### Bug Fixes

* **ci:** Lighthouse CIの閾値を70点から65点へ引き下げる ([#1770](https://github.com/bamiyanapp/karuta/issues/1770)) ([66df7f6](https://github.com/bamiyanapp/karuta/commit/66df7f6f426214db279764015a31eddf8caa4a82))

## [1.116.2](https://github.com/bamiyanapp/karuta/compare/v1.116.1...v1.116.2) (2026-10-18)


### Performance Improvements

* **frontend:** ヘッダーアイコン画像をWebP化・preload追加でLCPを改善する ([#1767](https://github.com/bamiyanapp/karuta/issues/1767)) ([cdf4859](https://github.com/bamiyanapp/karuta/commit/cdf4859931251c2856267453554c2dc2242a8d12))

## [1.116.1](https://github.com/bamiyanapp/karuta/compare/v1.116.0...v1.116.1) (2026-10-18)


### Performance Improvements

* **frontend:** Bootstrap・Google Fontsを外部CDNからnpmバンドルへ切り替える ([#1762](https://github.com/bamiyanapp/karuta/issues/1762)) ([b0a5082](https://github.com/bamiyanapp/karuta/commit/b0a50829e916aeeb2de157160cab476fc0eac979))

# [1.116.0](https://github.com/bamiyanapp/karuta/compare/v1.115.6...v1.116.0) (2026-10-18)


### Features

* **ci:** Lighthouse CIでPWAカテゴリも計測対象にする ([#1759](https://github.com/bamiyanapp/karuta/issues/1759)) ([fe88155](https://github.com/bamiyanapp/karuta/commit/fe8815512b496300b2139e58d93a3f7702b4202d))

## [1.115.6](https://github.com/bamiyanapp/karuta/compare/v1.115.5...v1.115.6) (2026-10-17)


### Bug Fixes

* **ci:** dev-standards参照をv2.97.3からv2.97.4へ更新する ([#1748](https://github.com/bamiyanapp/karuta/issues/1748)) ([33008e5](https://github.com/bamiyanapp/karuta/commit/33008e5cf9d07b8c6362a96d14c80bda47180414)), closes [#1747](https://github.com/bamiyanapp/karuta/issues/1747) [dev-standards#1033](https://github.com/dev-standards/issues/1033)

## [1.115.5](https://github.com/bamiyanapp/karuta/compare/v1.115.4...v1.115.5) (2026-10-17)


### Bug Fixes

* **ci:** dev-standards参照をv2.97.2からv2.97.3へ更新する ([#1745](https://github.com/bamiyanapp/karuta/issues/1745)) ([566ca91](https://github.com/bamiyanapp/karuta/commit/566ca919b8958b95542d286c0270d8deeb5940bc)), closes [#1744](https://github.com/bamiyanapp/karuta/issues/1744)

## [1.115.4](https://github.com/bamiyanapp/karuta/compare/v1.115.3...v1.115.4) (2026-10-17)


### Bug Fixes

* **ci:** dev-standards参照をv2.97.0からv2.97.2へ更新する ([#1739](https://github.com/bamiyanapp/karuta/issues/1739)) ([de26df1](https://github.com/bamiyanapp/karuta/commit/de26df128df8b43d6bf8edc5da633c8fb48b8245)), closes [#1738](https://github.com/bamiyanapp/karuta/issues/1738)

## [1.115.3](https://github.com/bamiyanapp/karuta/compare/v1.115.2...v1.115.3) (2026-10-17)


### Bug Fixes

* **docs:** dev-standards submoduleへの相対リンクを絶対URLへ修正する ([#1728](https://github.com/bamiyanapp/karuta/issues/1728)) ([17ce37b](https://github.com/bamiyanapp/karuta/commit/17ce37bae0a8c933d685613f55070c01da771ebe)), closes [#1727](https://github.com/bamiyanapp/karuta/issues/1727)

## [1.115.2](https://github.com/bamiyanapp/karuta/compare/v1.115.1...v1.115.2) (2026-10-17)


### Bug Fixes

* **ci:** startServerReadyPatternをANSIエスケープで分断されない形に修正する ([#1724](https://github.com/bamiyanapp/karuta/issues/1724)) ([927938e](https://github.com/bamiyanapp/karuta/commit/927938e5b7ae6f2fc911b927ce62e6f51a3b79a5)), closes [#1723](https://github.com/bamiyanapp/karuta/issues/1723)

## [1.115.1](https://github.com/bamiyanapp/karuta/compare/v1.115.0...v1.115.1) (2026-10-17)


### Bug Fixes

* **ci:** cd.ymlのdev-standards参照をv2.78.1→v2.97.0へ更新する ([#1720](https://github.com/bamiyanapp/karuta/issues/1720)) ([3a2cd3c](https://github.com/bamiyanapp/karuta/commit/3a2cd3c38c62d93ed612a475dee8fff72b7a1e03))

# [1.115.0](https://github.com/bamiyanapp/karuta/compare/v1.114.2...v1.115.0) (2026-10-17)


### Features

* **ci:** karuta自身のworkflowのジョブ名・ステップ名を日本語化する ([#1718](https://github.com/bamiyanapp/karuta/issues/1718)) ([548ba33](https://github.com/bamiyanapp/karuta/commit/548ba3356e6514fef3cc91f7e2a9bf4845f05b96)), closes [#1717](https://github.com/bamiyanapp/karuta/issues/1717)

## [1.114.2](https://github.com/bamiyanapp/karuta/compare/v1.114.1...v1.114.2) (2026-10-17)


### Bug Fixes

* **ci:** reusable-ci.ymlの参照をv2.87.0→v2.97.0へ更新する ([#1708](https://github.com/bamiyanapp/karuta/issues/1708)) ([22d636f](https://github.com/bamiyanapp/karuta/commit/22d636f798a0024ca79e40110b194f571906d5a5))

## [1.114.1](https://github.com/bamiyanapp/karuta/compare/v1.114.0...v1.114.1) (2026-10-17)


### Bug Fixes

* **ci:** 依存deprecated定期スキャンの不具合を修正する ([#1698](https://github.com/bamiyanapp/karuta/issues/1698)) ([7a6aadc](https://github.com/bamiyanapp/karuta/commit/7a6aadc820d70135319d43237480d4944bf03383))

# [1.114.0](https://github.com/bamiyanapp/karuta/compare/v1.113.5...v1.114.0) (2026-10-17)


### Features

* **ci:** 依存パッケージのdeprecated定期スキャンを導入する ([#1696](https://github.com/bamiyanapp/karuta/issues/1696)) ([e1214fd](https://github.com/bamiyanapp/karuta/commit/e1214fd4a0e5669e3b24f6e3b50e03ad2b1e042d))

## [1.113.5](https://github.com/bamiyanapp/karuta/compare/v1.113.4...v1.113.5) (2026-10-16)


### Bug Fixes

* **ci:** promote-canary.ymlの参照タグをv2.82.4へ更新する ([#1690](https://github.com/bamiyanapp/karuta/issues/1690)) ([a56dabf](https://github.com/bamiyanapp/karuta/commit/a56dabfeaad5436d249a524dac1ba2e98b5586fc)), closes [#1676](https://github.com/bamiyanapp/karuta/issues/1676)

## [1.113.4](https://github.com/bamiyanapp/karuta/compare/v1.113.3...v1.113.4) (2026-10-16)


### Bug Fixes

* **ci:** promote-canary.ymlの参照タグをv2.82.3へ更新する ([#1684](https://github.com/bamiyanapp/karuta/issues/1684)) ([ee6ce77](https://github.com/bamiyanapp/karuta/commit/ee6ce7732d489467740d800b2f64cc19d5f76864)), closes [#1676](https://github.com/bamiyanapp/karuta/issues/1676)

## [1.113.3](https://github.com/bamiyanapp/karuta/compare/v1.113.2...v1.113.3) (2026-10-16)


### Bug Fixes

* **ci:** dev-standardsをv2.82.3へ更新し壊れたcanaryスタック自動削除を取り込む ([#1681](https://github.com/bamiyanapp/karuta/issues/1681)) ([4901fa2](https://github.com/bamiyanapp/karuta/commit/4901fa227d1e88da39e14566d396f7d72f6425ff)), closes [#1676](https://github.com/bamiyanapp/karuta/issues/1676)

## [1.113.2](https://github.com/bamiyanapp/karuta/compare/v1.113.1...v1.113.2) (2026-10-16)


### Bug Fixes

* **ci:** dev-standardsをv2.82.2へ更新しIAMロール伝播待ちリトライを取り込む ([#1678](https://github.com/bamiyanapp/karuta/issues/1678)) ([1d96d54](https://github.com/bamiyanapp/karuta/commit/1d96d54bf013444a2a73b2f22bdc1107a56d006c)), closes [#1676](https://github.com/bamiyanapp/karuta/issues/1676)

## [1.113.1](https://github.com/bamiyanapp/karuta/compare/v1.113.0...v1.113.1) (2026-10-16)


### Bug Fixes

* **ci:** dev-standardsをv2.82.1へ更新しstaleness誤検知を修正する ([#1672](https://github.com/bamiyanapp/karuta/issues/1672)) ([0f7f1df](https://github.com/bamiyanapp/karuta/commit/0f7f1dfcda89945de23b0720418ebaf7b89c9975)), closes [#1666](https://github.com/bamiyanapp/karuta/issues/1666)

# [1.113.0](https://github.com/bamiyanapp/karuta/compare/v1.112.0...v1.113.0) (2026-10-15)


### Features

* **ci:** force_stableの戻し忘れをcanary-status.ymlで検知する ([#1669](https://github.com/bamiyanapp/karuta/issues/1669)) ([fba95d2](https://github.com/bamiyanapp/karuta/commit/fba95d2011457fc3109498b88e15b4a4f1daa082)), closes [#1666](https://github.com/bamiyanapp/karuta/issues/1666)

# [1.112.0](https://github.com/bamiyanapp/karuta/compare/v1.111.3...v1.112.0) (2026-10-15)


### Features

* **ci:** force_stableをfalseへ戻す専用workflowを追加する ([#1664](https://github.com/bamiyanapp/karuta/issues/1664)) ([28571b2](https://github.com/bamiyanapp/karuta/commit/28571b2e7ef40b1f52b189ca0b21b50d42c879fb)), closes [#1662](https://github.com/bamiyanapp/karuta/issues/1662)

## [1.111.3](https://github.com/bamiyanapp/karuta/compare/v1.111.2...v1.111.3) (2026-10-15)


### Bug Fixes

* **ci:** canary-status.ymlの猶予期間表示を20時間に揃える ([5f5531c](https://github.com/bamiyanapp/karuta/commit/5f5531c585d2ce4b48244a52291c34b2584015de)), closes [#1652](https://github.com/bamiyanapp/karuta/issues/1652)
* **ci:** canary関連workflowの定期実行時刻を0時JSTへ変更し、canary-status.ymlの独自scheduleを廃止する ([ba8aea6](https://github.com/bamiyanapp/karuta/commit/ba8aea6c2d4130f372ab1489be69f299bf1e18ee)), closes [#1655](https://github.com/bamiyanapp/karuta/issues/1655)
* **deps:** oslsをv4系へ更新しaws-sdk(v2系、EOL)依存を解消する ([d684627](https://github.com/bamiyanapp/karuta/commit/d684627726e4833fa2d2ea75a78b38c3bb2f39ed)), closes [#1658](https://github.com/bamiyanapp/karuta/issues/1658)

## [1.111.2](https://github.com/bamiyanapp/karuta/compare/v1.111.1...v1.111.2) (2026-10-15)


### Bug Fixes

* **ci:** canary-status.ymlの猶予期間表示を揃え、定期実行時刻を0時JSTへ変更する ([#1653](https://github.com/bamiyanapp/karuta/issues/1653)) ([b8ea446](https://github.com/bamiyanapp/karuta/commit/b8ea446d7821e0ce74064551ea24b42dc4c683cc)), closes [#1652](https://github.com/bamiyanapp/karuta/issues/1652) [#1655](https://github.com/bamiyanapp/karuta/issues/1655)

## [1.111.1](https://github.com/bamiyanapp/karuta/compare/v1.111.0...v1.111.1) (2026-10-15)


### Bug Fixes

* **frontend:** axe既存違反（region・label・landmark-one-main）を解消する ([#1650](https://github.com/bamiyanapp/karuta/issues/1650)) ([6d81a10](https://github.com/bamiyanapp/karuta/commit/6d81a103cfb63d7fc59cfc5cf485e38ab0cc168c)), closes [#1646](https://github.com/bamiyanapp/karuta/issues/1646)

# [1.111.0](https://github.com/bamiyanapp/karuta/compare/v1.110.1...v1.111.0) (2026-10-15)


### Features

* **ci:** Lighthouse CIによるパフォーマンス・アクセシビリティスコア監視を導入する ([#1643](https://github.com/bamiyanapp/karuta/issues/1643)) ([5d21633](https://github.com/bamiyanapp/karuta/commit/5d21633a15a3a9d74bd0ed0c3d5b07ba3021251a))

## [1.110.1](https://github.com/bamiyanapp/karuta/compare/v1.110.0...v1.110.1) (2026-10-15)


### Bug Fixes

* **frontend:** DivisionSelectViewの重複main landmarkを解消する ([#1645](https://github.com/bamiyanapp/karuta/issues/1645)) ([6b3be9c](https://github.com/bamiyanapp/karuta/commit/6b3be9c6a324b697bad55239ada0b5a73e646668)), closes [#1640](https://github.com/bamiyanapp/karuta/issues/1640)

# [1.110.0](https://github.com/bamiyanapp/karuta/compare/v1.109.1...v1.110.0) (2026-10-15)


### Features

* トップ画面UI調整([#1581](https://github.com/bamiyanapp/karuta/issues/1581))・E2Eアクセシビリティ検査追加([#1561](https://github.com/bamiyanapp/karuta/issues/1561)) ([#1641](https://github.com/bamiyanapp/karuta/issues/1641)) ([bdb6b28](https://github.com/bamiyanapp/karuta/commit/bdb6b28f73f186fad3e0066e3be4818b7eb7b645))

## [1.109.1](https://github.com/bamiyanapp/karuta/compare/v1.109.0...v1.109.1) (2026-10-15)


### Bug Fixes

* **docs:** canary-status.mdのキューイング中の変更から非リリース対象PRを除外する ([#1637](https://github.com/bamiyanapp/karuta/issues/1637)) ([f5caa56](https://github.com/bamiyanapp/karuta/commit/f5caa56a82e86e7206f9d475a6a08d6b7c6d36b6)), closes [#1622](https://github.com/bamiyanapp/karuta/issues/1622)

# [1.109.0](https://github.com/bamiyanapp/karuta/compare/v1.108.9...v1.109.0) (2026-10-15)


### Features

* **ci:** canary-status.ymlをpromote-canary.yml完了時に自動実行する ([#1634](https://github.com/bamiyanapp/karuta/issues/1634)) ([9db0719](https://github.com/bamiyanapp/karuta/commit/9db0719505267f272093f7a9c2b7b0945bd520cc)), closes [#1633](https://github.com/bamiyanapp/karuta/issues/1633)

## [1.108.9](https://github.com/bamiyanapp/karuta/compare/v1.108.8...v1.108.9) (2026-10-15)


### Bug Fixes

* **ci:** promote-canary.ymlが参照するdev-standardsタグをv2.78.2へ更新する ([#1629](https://github.com/bamiyanapp/karuta/issues/1629)) ([81a995a](https://github.com/bamiyanapp/karuta/commit/81a995a9e128c4203572371847d06fd877e51557))

## [1.108.8](https://github.com/bamiyanapp/karuta/compare/v1.108.7...v1.108.8) (2026-10-14)


### Bug Fixes

* **docs:** canary-status.mdのバージョン表示をbackend/frontend個別表示から1行に統合する ([#1624](https://github.com/bamiyanapp/karuta/issues/1624)) ([f8f51a7](https://github.com/bamiyanapp/karuta/commit/f8f51a778e4fb0989c3938919b671352ab323fe1)), closes [#1623](https://github.com/bamiyanapp/karuta/issues/1623)

## [1.108.7](https://github.com/bamiyanapp/karuta/compare/v1.108.6...v1.108.7) (2026-10-13)


### Bug Fixes

* **ci:** canaryが実際に検証したコミットのみをstableへ昇格する ([#1616](https://github.com/bamiyanapp/karuta/issues/1616)) ([64f099b](https://github.com/bamiyanapp/karuta/commit/64f099b60dfd08d07f5615ca6263bbabb8914df3)), closes [#919](https://github.com/bamiyanapp/karuta/issues/919)

## [1.108.6](https://github.com/bamiyanapp/karuta/compare/v1.108.5...v1.108.6) (2026-10-13)


### Bug Fixes

* **ci:** canary昇格の猶予期間を1日(24時間)から20時間に変更する ([#1611](https://github.com/bamiyanapp/karuta/issues/1611)) ([b499340](https://github.com/bamiyanapp/karuta/commit/b4993403445473033f1f9caaa8a96db80bc1302d)), closes [#1610](https://github.com/bamiyanapp/karuta/issues/1610)
* **docs:** canary-status.mdに直近のpromote-canary.yml実行への参照を追加する ([#1612](https://github.com/bamiyanapp/karuta/issues/1612)) ([42e1de2](https://github.com/bamiyanapp/karuta/commit/42e1de2af5a8435ada522d8677fdd36a64e7fd0c)), closes [#1609](https://github.com/bamiyanapp/karuta/issues/1609)

## [1.108.5](https://github.com/bamiyanapp/karuta/compare/v1.108.4...v1.108.5) (2026-10-13)


### Bug Fixes

* **ci:** canary-status.ymlのnpm ciをリポジトリルートで1回に統合する ([#1602](https://github.com/bamiyanapp/karuta/issues/1602)) ([ac6c1dd](https://github.com/bamiyanapp/karuta/commit/ac6c1dd29a6a3a06686979b4eab4cdbc92c540be)), closes [#1601](https://github.com/bamiyanapp/karuta/issues/1601)

## [1.108.4](https://github.com/bamiyanapp/karuta/compare/v1.108.3...v1.108.4) (2026-10-13)


### Bug Fixes

* **ci:** canary-status.ymlの実行頻度を1時間おきから1日1回に減らす ([#1598](https://github.com/bamiyanapp/karuta/issues/1598)) ([042496b](https://github.com/bamiyanapp/karuta/commit/042496b075807b831d446bcaa0c1b771d81664ee)), closes [#1597](https://github.com/bamiyanapp/karuta/issues/1597)

## [1.108.3](https://github.com/bamiyanapp/karuta/compare/v1.108.2...v1.108.3) (2026-10-13)


### Bug Fixes

* **ci:** canary-status.ymlのbackendバージョン取得もosls infoから動的解決する ([#1596](https://github.com/bamiyanapp/karuta/issues/1596)) ([5a74c0c](https://github.com/bamiyanapp/karuta/commit/5a74c0c5891b2ab0e8e53fce8e34ac5bf07771e5)), closes [#1595](https://github.com/bamiyanapp/karuta/issues/1595)

## [1.108.2](https://github.com/bamiyanapp/karuta/compare/v1.108.1...v1.108.2) (2026-10-13)


### Bug Fixes

* **ci:** stable/canaryのAPIベースURLをデプロイ時にosls infoから動的解決する ([#1592](https://github.com/bamiyanapp/karuta/issues/1592)) ([5db77c8](https://github.com/bamiyanapp/karuta/commit/5db77c8cc4fd9b239b8516c639438f73428a255d)), closes [#1591](https://github.com/bamiyanapp/karuta/issues/1591)

## [1.108.1](https://github.com/bamiyanapp/karuta/compare/v1.108.0...v1.108.1) (2026-10-11)


### Bug Fixes

* **ci:** canary-status.ymlのフロントバージョン取得失敗時にHTTPステータス等を診断ログへ出力する ([#1577](https://github.com/bamiyanapp/karuta/issues/1577)) ([770467f](https://github.com/bamiyanapp/karuta/commit/770467f58341af5fdebe38bc3d447ed311d8030f)), closes [#1576](https://github.com/bamiyanapp/karuta/issues/1576)
* **ci:** dev-standards submoduleを更新しcommit-via-prのaction.yml読み込み失敗を解消する ([#1571](https://github.com/bamiyanapp/karuta/issues/1571)) ([16333c2](https://github.com/bamiyanapp/karuta/commit/16333c24e14a6b380bf57da4ce7e734a446e65fd)), closes [#1570](https://github.com/bamiyanapp/karuta/issues/1570)

# [1.108.0](https://github.com/bamiyanapp/karuta/compare/v1.107.0...v1.108.0) (2026-10-11)


### Features

* **ci:** canary-status.mdへフロントエンドの配信中バージョンを追加する ([#1566](https://github.com/bamiyanapp/karuta/issues/1566)) ([8a06132](https://github.com/bamiyanapp/karuta/commit/8a06132d67077c100a1e0ea5a0552529d5f5ff37))

# [1.107.0](https://github.com/bamiyanapp/karuta/compare/v1.106.2...v1.107.0) (2026-10-11)


### Features

* **frontend:** トップ画面「みんなで遊ぶ」セクションのラベル・デザインを改善する ([#1564](https://github.com/bamiyanapp/karuta/issues/1564)) ([810f92f](https://github.com/bamiyanapp/karuta/commit/810f92fba970b02c4143705124c7bbd0437a88a3))

## [1.106.2](https://github.com/bamiyanapp/karuta/compare/v1.106.1...v1.106.2) (2026-10-11)


### Bug Fixes

* **frontend:** StableSwitchLinkのタップ時エラー修正・配置改善・表記簡潔化 ([#1563](https://github.com/bamiyanapp/karuta/issues/1563)) ([a6ce7af](https://github.com/bamiyanapp/karuta/commit/a6ce7af82f7dbe6ff6ded99621aa14d93d5495ea))

## [1.106.1](https://github.com/bamiyanapp/karuta/compare/v1.106.0...v1.106.1) (2026-10-11)


### Bug Fixes

* **deps:** package-lock.jsonを実際の依存解決結果と再同期する ([#1560](https://github.com/bamiyanapp/karuta/issues/1560)) ([19d42c0](https://github.com/bamiyanapp/karuta/commit/19d42c0667ea4ea392593155c2198839243ec394))

# [1.106.0](https://github.com/bamiyanapp/karuta/compare/v1.105.0...v1.106.0) (2026-10-11)


### Features

* **frontend:** アプリタイトル表記を「かるた読み上げ」へ統一する ([#1559](https://github.com/bamiyanapp/karuta/issues/1559)) ([cdd12bf](https://github.com/bamiyanapp/karuta/commit/cdd12bf03b0ad5d326d8e100ac74282c0a9a423e))

# [1.105.0](https://github.com/bamiyanapp/karuta/compare/v1.104.2...v1.105.0) (2026-10-11)


### Features

* **ci:** dev-standards側で提供されているが未有効化だった品質チェックを有効化する ([#1556](https://github.com/bamiyanapp/karuta/issues/1556)) ([8691aa6](https://github.com/bamiyanapp/karuta/commit/8691aa6c49344802b90ae0764f98632454f01120)), closes [#1548](https://github.com/bamiyanapp/karuta/issues/1548) [dev-standards#880](https://github.com/dev-standards/issues/880)

## [1.104.2](https://github.com/bamiyanapp/karuta/compare/v1.104.1...v1.104.2) (2026-10-10)


### Bug Fixes

* **frontend:** 全札一覧の指摘内容確認リンクをスクロールで画面外へ流れるようにする ([#1544](https://github.com/bamiyanapp/karuta/issues/1544)) ([4572f2b](https://github.com/bamiyanapp/karuta/commit/4572f2b649fae7cfb280e8ae3eb11834cf56f931)), closes [#1542](https://github.com/bamiyanapp/karuta/issues/1542)

## [1.104.1](https://github.com/bamiyanapp/karuta/compare/v1.104.0...v1.104.1) (2026-10-10)


### Bug Fixes

* **ci:** deploy-backend-stage.ymlにcanary占有中の誤デプロイを防ぐガードを追加する ([#1539](https://github.com/bamiyanapp/karuta/issues/1539)) ([9cc9021](https://github.com/bamiyanapp/karuta/commit/9cc9021403f8be76af942bf564e45a4adec432b9)), closes [#1538](https://github.com/bamiyanapp/karuta/issues/1538)

# [1.104.0](https://github.com/bamiyanapp/karuta/compare/v1.103.0...v1.104.0) (2026-10-10)


### Features

* **ci:** canary-status.mdにcanary/stableの配信中バージョンを追記する ([#1532](https://github.com/bamiyanapp/karuta/issues/1532)) ([118013b](https://github.com/bamiyanapp/karuta/commit/118013b1ec0e89a64100e04a550a843078b613aa)), closes [#1523](https://github.com/bamiyanapp/karuta/issues/1523)

# [1.103.0](https://github.com/bamiyanapp/karuta/compare/v1.102.5...v1.103.0) (2026-10-10)


### Features

* **frontend:** トップ画面にcanary/stable相互切り替えボタンを追加する ([#1524](https://github.com/bamiyanapp/karuta/issues/1524)) ([713f1c2](https://github.com/bamiyanapp/karuta/commit/713f1c2edf88faa58494e764535f337abf903cdb))

## [1.102.5](https://github.com/bamiyanapp/karuta/compare/v1.102.4...v1.102.5) (2026-10-10)


### Bug Fixes

* **canary:** KVSのcanary_existsをtrueへ修正し、/canary/明示アクセスを修復する ([#1516](https://github.com/bamiyanapp/karuta/issues/1516)) ([4e0018a](https://github.com/bamiyanapp/karuta/commit/4e0018af6e75832e02edf178800b8f2de9b4bf86))

## [1.102.4](https://github.com/bamiyanapp/karuta/compare/v1.102.3...v1.102.4) (2026-10-10)


### Bug Fixes

* **ci:** canary-status.ymlのmain pushを新ブランチ+PR squash merge方式に変更する ([#1508](https://github.com/bamiyanapp/karuta/issues/1508)) ([a666c75](https://github.com/bamiyanapp/karuta/commit/a666c75ead3702250c6bdf5d97de29cf4204627d))

## [1.102.3](https://github.com/bamiyanapp/karuta/compare/v1.102.2...v1.102.3) (2026-10-10)


### Bug Fixes

* **deps:** package-lock.jsonをbackend/package.jsonの依存バージョン宣言に同期させる ([#1504](https://github.com/bamiyanapp/karuta/issues/1504)) ([a021433](https://github.com/bamiyanapp/karuta/commit/a021433f94d5d032807f849e17a975e2d80612f9)), closes [#1503](https://github.com/bamiyanapp/karuta/issues/1503)

## [1.102.2](https://github.com/bamiyanapp/karuta/compare/v1.102.1...v1.102.2) (2026-10-10)


### Bug Fixes

* **ci:** canary-status.ymlのpush失敗時にmainを取り込んでリトライする ([#1502](https://github.com/bamiyanapp/karuta/issues/1502)) ([9969c74](https://github.com/bamiyanapp/karuta/commit/9969c747a7ec09d06a6cb2b2f7e041d1716b960f)), closes [#1501](https://github.com/bamiyanapp/karuta/issues/1501)

## [1.102.1](https://github.com/bamiyanapp/karuta/compare/v1.102.0...v1.102.1) (2026-10-10)


### Bug Fixes

* **canary:** canaryスタックが存在しない状態での/canary/明示アクセスをstableへフォールバックする ([#1491](https://github.com/bamiyanapp/karuta/issues/1491)) ([7091df4](https://github.com/bamiyanapp/karuta/commit/7091df4d5fb5f4f5d59b1fee9c4af0dd815e8450)), closes [#1489](https://github.com/bamiyanapp/karuta/issues/1489)

# [1.102.0](https://github.com/bamiyanapp/karuta/compare/v1.101.0...v1.102.0) (2026-10-10)


### Features

* **canary:** canary-status.mdのPRリンクをタイトル付きで表示する ([#1482](https://github.com/bamiyanapp/karuta/issues/1482)) ([6b43ba5](https://github.com/bamiyanapp/karuta/commit/6b43ba5f0116ccca058bfc322cc228527302d2a5)), closes [#1234](https://github.com/bamiyanapp/karuta/issues/1234) [#1234](https://github.com/bamiyanapp/karuta/issues/1234) [#1481](https://github.com/bamiyanapp/karuta/issues/1481)

# [1.101.0](https://github.com/bamiyanapp/karuta/compare/v1.100.0...v1.101.0) (2026-10-10)


### Features

* **canary:** canary反映済み・stable昇格待ちのPR一覧を追加し時刻表示をJSTに統一する ([#1479](https://github.com/bamiyanapp/karuta/issues/1479)) ([322eb0e](https://github.com/bamiyanapp/karuta/commit/322eb0e5a0693ead26fe06817beea8891c092b78)), closes [#1478](https://github.com/bamiyanapp/karuta/issues/1478)

# [1.100.0](https://github.com/bamiyanapp/karuta/compare/v1.99.0...v1.100.0) (2026-10-10)


### Features

* **canary:** キューイング中の変更をPRリンクで表示する ([#1476](https://github.com/bamiyanapp/karuta/issues/1476)) ([8334b00](https://github.com/bamiyanapp/karuta/commit/8334b00c3f070d232ecd3be5b9ff33916a537e39)), closes [#1234](https://github.com/bamiyanapp/karuta/issues/1234) [#1475](https://github.com/bamiyanapp/karuta/issues/1475)

# [1.99.0](https://github.com/bamiyanapp/karuta/compare/v1.98.0...v1.99.0) (2026-10-10)


### Features

* **canary:** canary運用状態をGitから可視化できるようにする ([#1473](https://github.com/bamiyanapp/karuta/issues/1473)) ([71bb5a0](https://github.com/bamiyanapp/karuta/commit/71bb5a03ea6b13603ddd5dad287071aa20917894)), closes [#1472](https://github.com/bamiyanapp/karuta/issues/1472)

# [1.98.0](https://github.com/bamiyanapp/karuta/compare/v1.97.4...v1.98.0) (2026-10-09)


### Features

* **canary:** canary/stableの運用可視性を改善する ([#1463](https://github.com/bamiyanapp/karuta/issues/1463)) ([1f38dcc](https://github.com/bamiyanapp/karuta/commit/1f38dcccf5862dd1d9df1956f1167eed0ef613ce))

## [1.97.4](https://github.com/bamiyanapp/karuta/compare/v1.97.3...v1.97.4) (2026-10-09)


### Bug Fixes

* **ci:** dependency-risk自動クローズ機能を有効化する ([#1460](https://github.com/bamiyanapp/karuta/issues/1460)) ([5284cfc](https://github.com/bamiyanapp/karuta/commit/5284cfc58e082855ac855cce34582dc10b4bcc60))

## [1.97.3](https://github.com/bamiyanapp/karuta/compare/v1.97.2...v1.97.3) (2026-10-08)


### Bug Fixes

* **data:** Git大ピンチのkanaデータ3件を修正し、かな整合チェック対象にする ([#1454](https://github.com/bamiyanapp/karuta/issues/1454)) ([5bd04f6](https://github.com/bamiyanapp/karuta/commit/5bd04f6c2c723194af32928fcc58f46bda2b8997))

## [1.97.2](https://github.com/bamiyanapp/karuta/compare/v1.97.1...v1.97.2) (2026-10-08)


### Bug Fixes

* **ci:** canaryの渋滞を解消し、デプロイを日次バッチ化する ([#1450](https://github.com/bamiyanapp/karuta/issues/1450)) ([e04dbae](https://github.com/bamiyanapp/karuta/commit/e04dbaee581f3069e5223366e26994f9a65e44ae))

## [1.97.1](https://github.com/bamiyanapp/karuta/compare/v1.97.0...v1.97.1) (2026-10-08)


### Bug Fixes

* **ci:** 自動昇格の猶予期間を1週間から1日へ短縮する ([#1443](https://github.com/bamiyanapp/karuta/issues/1443)) ([3af8bde](https://github.com/bamiyanapp/karuta/commit/3af8bdebc80302b28d7c366b4753648fdbe625cd))

# [1.97.0](https://github.com/bamiyanapp/karuta/compare/v1.96.2...v1.97.0) (2026-10-07)


### Features

* **frontend:** UI改善(共有画面・トップデザイン・リンク移設) ([#1430](https://github.com/bamiyanapp/karuta/issues/1430)) ([fa998b3](https://github.com/bamiyanapp/karuta/commit/fa998b334383abea3d1edddb69599f5f91f0cd9f))

## [1.96.2](https://github.com/bamiyanapp/karuta/compare/v1.96.1...v1.96.2) (2026-10-07)


### Bug Fixes

* **ci:** stableがcanaryを追い越している場合は自動昇格をスキップする ([#1431](https://github.com/bamiyanapp/karuta/issues/1431)) ([752b86d](https://github.com/bamiyanapp/karuta/commit/752b86d68a70390f9308ef37e58ea64d2f47a086))

## [1.96.1](https://github.com/bamiyanapp/karuta/compare/v1.96.0...v1.96.1) (2026-10-05)


### Bug Fixes

* **backend:** CORS許可オリジンへ本番CloudFrontドメインを追加する ([#1408](https://github.com/bamiyanapp/karuta/issues/1408)) ([cf8336a](https://github.com/bamiyanapp/karuta/commit/cf8336afa0b8c10393b7fe3852fb815ff482fa13))

# [1.96.0](https://github.com/bamiyanapp/karuta/compare/v1.95.0...v1.96.0) (2026-10-04)


### Features

* **cd:** GitHub Pagesを旧URL移行ページへ切り替える ([#1387](https://github.com/bamiyanapp/karuta/issues/1387)) ([85926d4](https://github.com/bamiyanapp/karuta/commit/85926d442f8ef6ec253efedcf2c31408c2278458))

# [1.95.0](https://github.com/bamiyanapp/karuta/compare/v1.94.0...v1.95.0) (2026-10-04)


### Features

* **ci:** stable/canaryプレフィックス単体更新用workflowを新設する ([#1384](https://github.com/bamiyanapp/karuta/issues/1384)) ([11fbea8](https://github.com/bamiyanapp/karuta/commit/11fbea8b15fb9502bee026d6974224017f337a5c))

# [1.94.0](https://github.com/bamiyanapp/karuta/compare/v1.93.1...v1.94.0) (2026-10-04)


### Features

* **frontend:** canary版向けに手動stable切り替えリンクを追加する ([#1382](https://github.com/bamiyanapp/karuta/issues/1382)) ([97acca0](https://github.com/bamiyanapp/karuta/commit/97acca09145a22cf0be90f54beaa2fcdc931400c))

## [1.93.1](https://github.com/bamiyanapp/karuta/compare/v1.93.0...v1.93.1) (2026-10-04)


### Bug Fixes

* **ci:** verify-stable-fallback.ymlにAWS認証情報を渡す ([#1380](https://github.com/bamiyanapp/karuta/issues/1380)) ([a104c8e](https://github.com/bamiyanapp/karuta/commit/a104c8ecf22c85d37ce2d7ef8c0adc93969761f9))

# [1.93.0](https://github.com/bamiyanapp/karuta/compare/v1.92.0...v1.93.0) (2026-10-04)


### Features

* **frontend:** ErrorBoundaryの自動フォールバック先をstableへ設定する ([#1377](https://github.com/bamiyanapp/karuta/issues/1377)) ([a30e8d5](https://github.com/bamiyanapp/karuta/commit/a30e8d5ea742659a3c34e5595be26ef98c58b537))

# [1.92.0](https://github.com/bamiyanapp/karuta/compare/v1.91.0...v1.92.0) (2026-10-04)


### Features

* **ci:** カナリアの直列化（同時1件・キュー待ち）を実装する ([#1374](https://github.com/bamiyanapp/karuta/issues/1374)) ([d84781b](https://github.com/bamiyanapp/karuta/commit/d84781b5811731fc786df46216c478c35a1c27ff))

# [1.91.0](https://github.com/bamiyanapp/karuta/compare/v1.90.0...v1.91.0) (2026-10-04)


### Features

* **ci:** canaryからstableへの1週間後自動昇格workflowを新設する ([#1372](https://github.com/bamiyanapp/karuta/issues/1372)) ([24dd5c7](https://github.com/bamiyanapp/karuta/commit/24dd5c7bb707fb5992e1cbd4a2a907a944d19d96)), closes [#1331](https://github.com/bamiyanapp/karuta/issues/1331)

# [1.90.0](https://github.com/bamiyanapp/karuta/compare/v1.89.0...v1.90.0) (2026-10-04)


### Features

* **ci:** 管理者ロールバック（force_stable）workflowを新設する ([#1370](https://github.com/bamiyanapp/karuta/issues/1370)) ([aeb0729](https://github.com/bamiyanapp/karuta/commit/aeb07292eaaa818e0b775a9ec41e281a8043dee1))

# [1.89.0](https://github.com/bamiyanapp/karuta/compare/v1.88.0...v1.89.0) (2026-10-04)


### Features

* **ci:** CDワークフローへcanaryステージへの自動デプロイを追加する ([#1368](https://github.com/bamiyanapp/karuta/issues/1368)) ([85b1a99](https://github.com/bamiyanapp/karuta/commit/85b1a99ecd20b0af6f042b5b650d5f6c402d1870))

# [1.88.0](https://github.com/bamiyanapp/karuta/compare/v1.87.0...v1.88.0) (2026-10-04)


### Features

* **frontend:** stable/canaryステージ別のAPIベースURLビルドに対応する ([#1365](https://github.com/bamiyanapp/karuta/issues/1365)) ([d5dd685](https://github.com/bamiyanapp/karuta/commit/d5dd6857b9ff263ea12e9d55cb6418e540721f7f))

# [1.87.0](https://github.com/bamiyanapp/karuta/compare/v1.86.2...v1.87.0) (2026-10-04)


### Features

* **backend:** stable/canary並行stageデプロイに対応する ([#1363](https://github.com/bamiyanapp/karuta/issues/1363)) ([15e366d](https://github.com/bamiyanapp/karuta/commit/15e366d0ae03edc10ea34e7550fe9ca137f75428)), closes [#1323](https://github.com/bamiyanapp/karuta/issues/1323)

## [1.86.2](https://github.com/bamiyanapp/karuta/compare/v1.86.1...v1.86.2) (2026-10-04)


### Bug Fixes

* **ci:** verify-bg-routing.ymlのKVS伝播待ちとサンプル数を見直す ([#1361](https://github.com/bamiyanapp/karuta/issues/1361)) ([e6406ca](https://github.com/bamiyanapp/karuta/commit/e6406cad3fd43994000e4f35e932c354a70c0283)), closes [#1322](https://github.com/bamiyanapp/karuta/issues/1322)

## [1.86.1](https://github.com/bamiyanapp/karuta/compare/v1.86.0...v1.86.1) (2026-10-04)


### Bug Fixes

* **infra:** 明示的な/stable//canaryパスへの直接アクセスを修正する ([#1358](https://github.com/bamiyanapp/karuta/issues/1358)) ([030918d](https://github.com/bamiyanapp/karuta/commit/030918d933d48a501241067b30194a0adb9e7e69)), closes [#1322](https://github.com/bamiyanapp/karuta/issues/1322)

# [1.86.0](https://github.com/bamiyanapp/karuta/compare/v1.85.3...v1.86.0) (2026-10-04)


### Features

* **ci:** deploy-infra.ymlへ検証用プレースホルダー配置オプションを追加する ([#1356](https://github.com/bamiyanapp/karuta/issues/1356)) ([17f772c](https://github.com/bamiyanapp/karuta/commit/17f772c4c7978ce2a7075701e8a9835e045d16e1)), closes [#1321](https://github.com/bamiyanapp/karuta/issues/1321)

## [1.85.3](https://github.com/bamiyanapp/karuta/compare/v1.85.2...v1.85.3) (2026-10-04)


### Bug Fixes

* **infra:** viewer-request関数でルートパスのindex.html補完を追加する ([#1354](https://github.com/bamiyanapp/karuta/issues/1354)) ([d281cce](https://github.com/bamiyanapp/karuta/commit/d281cce259c1959892c9084906c72c7cbd22f896)), closes [#1322](https://github.com/bamiyanapp/karuta/issues/1322)

## [1.85.2](https://github.com/bamiyanapp/karuta/compare/v1.85.1...v1.85.2) (2026-10-04)


### Bug Fixes

* **ci:** deploy-infra.ymlのARN抽出でgreedy sedによる破損を修正する ([#1352](https://github.com/bamiyanapp/karuta/issues/1352)) ([b02c419](https://github.com/bamiyanapp/karuta/commit/b02c4190cb4e4c143bbad19b15aad4060a4f1e66)), closes [#1322](https://github.com/bamiyanapp/karuta/issues/1322)

## [1.85.1](https://github.com/bamiyanapp/karuta/compare/v1.85.0...v1.85.1) (2026-10-04)


### Bug Fixes

* **infra:** serverless.ymlのoutputsをresources.Outputsへ修正する ([#1350](https://github.com/bamiyanapp/karuta/issues/1350)) ([918e9a3](https://github.com/bamiyanapp/karuta/commit/918e9a390b939a85dece5ecd0e4ab8c35906a0d4)), closes [#1321](https://github.com/bamiyanapp/karuta/issues/1321)

# [1.85.0](https://github.com/bamiyanapp/karuta/compare/v1.84.0...v1.85.0) (2026-10-04)


### Features

* **infra:** CloudFront Functionsによる重み付けルーティング＋KVSを追加する ([#1348](https://github.com/bamiyanapp/karuta/issues/1348)) ([e3b64c8](https://github.com/bamiyanapp/karuta/commit/e3b64c873778f65caf0a2e13ff23495b0e9c3971)), closes [#1322](https://github.com/bamiyanapp/karuta/issues/1322)

# [1.84.0](https://github.com/bamiyanapp/karuta/compare/v1.83.2...v1.84.0) (2026-10-04)


### Features

* **infra:** S3+CloudFront最小インフラを構築する ([795b66c](https://github.com/bamiyanapp/karuta/commit/795b66c7d8307172674152f695f39cd35f341bb7)), closes [#1321](https://github.com/bamiyanapp/karuta/issues/1321)

## [1.83.2](https://github.com/bamiyanapp/karuta/compare/v1.83.1...v1.83.2) (2026-10-03)


### Bug Fixes

* **ci:** IMPORT change setの結果を標準出力にも出す ([#1344](https://github.com/bamiyanapp/karuta/issues/1344)) ([98454e8](https://github.com/bamiyanapp/karuta/commit/98454e80ab744aaf034ba1a7097fcd0448964ab0)), closes [#1320](https://github.com/bamiyanapp/karuta/issues/1320)

## [1.83.1](https://github.com/bamiyanapp/karuta/compare/v1.83.0...v1.83.1) (2026-10-03)


### Bug Fixes

* **backend:** verify-data-resources.jsのキー順序依存比較を修正する ([#1342](https://github.com/bamiyanapp/karuta/issues/1342)) ([d017752](https://github.com/bamiyanapp/karuta/commit/d01775293063aed07b63963291a182eca8a80b05)), closes [#1320](https://github.com/bamiyanapp/karuta/issues/1320)

# [1.83.0](https://github.com/bamiyanapp/karuta/compare/v1.82.0...v1.83.0) (2026-10-03)


### Features

* **backend:** ステートフルリソースをserverless-data.ymlへ分離する ([#1339](https://github.com/bamiyanapp/karuta/issues/1339)) ([b9da543](https://github.com/bamiyanapp/karuta/commit/b9da543ccc848120f07eb66f8b6e907db0857c7f)), closes [#1320](https://github.com/bamiyanapp/karuta/issues/1320)

# [1.82.0](https://github.com/bamiyanapp/karuta/compare/v1.81.1...v1.82.0) (2026-10-03)


### Features

* **ci:** DynamoDBオンデマンドバックアップの手動ワークフローを追加する ([#1337](https://github.com/bamiyanapp/karuta/issues/1337)) ([6097fe3](https://github.com/bamiyanapp/karuta/commit/6097fe3bb0ffca11e31ad4c96badd3c80d80a34c)), closes [#1320](https://github.com/bamiyanapp/karuta/issues/1320)

## [1.81.1](https://github.com/bamiyanapp/karuta/compare/v1.81.0...v1.81.1) (2026-10-03)


### Bug Fixes

* **backend:** DynamoDB/S3リソースにDeletionPolicy: Retainを設定する ([#1335](https://github.com/bamiyanapp/karuta/issues/1335)) ([455b583](https://github.com/bamiyanapp/karuta/commit/455b5833c2dbd1fe3669e46df883e9a405787a35)), closes [#1320](https://github.com/bamiyanapp/karuta/issues/1320)

# [1.81.0](https://github.com/bamiyanapp/karuta/compare/v1.80.0...v1.81.0) (2026-10-03)


### Features

* **ci:** dependency-risk-summary機能を有効化する ([#1316](https://github.com/bamiyanapp/karuta/issues/1316)) ([5f24656](https://github.com/bamiyanapp/karuta/commit/5f24656b7f15de46b47fe8b6786906a4c2d9652f)), closes [#1313](https://github.com/bamiyanapp/karuta/issues/1313)

# [1.80.0](https://github.com/bamiyanapp/karuta/compare/v1.79.0...v1.80.0) (2026-10-03)


### Features

* 依存更新Risk判定の業務影響度向けに重要パスを宣言する ([#1314](https://github.com/bamiyanapp/karuta/issues/1314)) ([c466ba5](https://github.com/bamiyanapp/karuta/commit/c466ba537931cf933fca6f7f9dbfdc437bf0ae69)), closes [#1312](https://github.com/bamiyanapp/karuta/issues/1312)

# [1.79.0](https://github.com/bamiyanapp/karuta/compare/v1.78.1...v1.79.0) (2026-10-02)


### Features

* **renovate:** minimumReleaseAgeで依存更新PRの猶予期間を設ける ([#1309](https://github.com/bamiyanapp/karuta/issues/1309)) ([8d5a178](https://github.com/bamiyanapp/karuta/commit/8d5a1788987409c51216a3f704317fb1ef112c18))

## [1.78.1](https://github.com/bamiyanapp/karuta/compare/v1.78.0...v1.78.1) (2026-09-28)


### Bug Fixes

* **frontend:** 結果表示の解説・所要時間が札の枠からはみ出す不具合を修正する ([#1290](https://github.com/bamiyanapp/karuta/issues/1290)) ([df2f1b3](https://github.com/bamiyanapp/karuta/commit/df2f1b3d586582f764845f05254f803183fe6f14)), closes [#1289](https://github.com/bamiyanapp/karuta/issues/1289) [#1289](https://github.com/bamiyanapp/karuta/issues/1289)

# [1.78.0](https://github.com/bamiyanapp/karuta/compare/v1.77.1...v1.78.0) (2026-09-26)


### Features

* **ci:** frontend/backendいずれか一方のみの変更時にpath filteringでジョブを省略する ([#1284](https://github.com/bamiyanapp/karuta/issues/1284)) ([b1a499f](https://github.com/bamiyanapp/karuta/commit/b1a499f3ca04ec93109edab5f70ea89d277701f0)), closes [#1188](https://github.com/bamiyanapp/karuta/issues/1188)

## [1.77.1](https://github.com/bamiyanapp/karuta/compare/v1.77.0...v1.77.1) (2026-09-26)


### Bug Fixes

* **ci:** デプロイジョブがバージョン更新前のコミットをcheckoutしていた問題を修正する ([#1280](https://github.com/bamiyanapp/karuta/issues/1280)) ([ee73685](https://github.com/bamiyanapp/karuta/commit/ee73685f620b5b24b240bb965631bada1d399822)), closes [#1274](https://github.com/bamiyanapp/karuta/issues/1274)

# [1.77.0](https://github.com/bamiyanapp/karuta/compare/v1.76.5...v1.77.0) (2026-09-26)


### Features

* **version-info:** 主要画面へAppVersionInfoを追加する ([#1278](https://github.com/bamiyanapp/karuta/issues/1278)) ([d4d064d](https://github.com/bamiyanapp/karuta/commit/d4d064d1ca4b7d77ee51414a15d18d9029426405)), closes [#1263](https://github.com/bamiyanapp/karuta/issues/1263)

## [1.76.5](https://github.com/bamiyanapp/karuta/compare/v1.76.4...v1.76.5) (2026-09-26)


### Bug Fixes

* **pwa:** PWA固定トーストの重複CSSをfixed-toast共通クラスへ統合する ([#1275](https://github.com/bamiyanapp/karuta/issues/1275)) ([73dbaff](https://github.com/bamiyanapp/karuta/commit/73dbaffb5702ebb1613448e3ff9876228f1978a9)), closes [#1167](https://github.com/bamiyanapp/karuta/issues/1167)

## [1.76.4](https://github.com/bamiyanapp/karuta/compare/v1.76.3...v1.76.4) (2026-09-26)


### Bug Fixes

* **e2e:** app-flows.spec.jsの「← 戻る」クリックが更新履歴のchangelog文言と衝突する問題を修正する ([#1272](https://github.com/bamiyanapp/karuta/issues/1272)) ([58f0e97](https://github.com/bamiyanapp/karuta/commit/58f0e973182cbf6cbb0912331cef5aed3eea5c27)), closes [#1271](https://github.com/bamiyanapp/karuta/issues/1271)

## [1.76.3](https://github.com/bamiyanapp/karuta/compare/v1.76.2...v1.76.3) (2026-09-26)


### Bug Fixes

* **quiz-room:** 「← 戻る」と「かるたを再開する」の役割を分離する ([#1268](https://github.com/bamiyanapp/karuta/issues/1268)) ([7b080cc](https://github.com/bamiyanapp/karuta/commit/7b080cc121e6c552bef7fa21569c03fa417d9a5b)), closes [#1267](https://github.com/bamiyanapp/karuta/issues/1267)

## [1.76.2](https://github.com/bamiyanapp/karuta/compare/v1.76.1...v1.76.2) (2026-09-26)


### Bug Fixes

* **quiz-room:** 管理者セッション復帰後にかるた読み上げ画面へ戻れるようにする ([#1264](https://github.com/bamiyanapp/karuta/issues/1264)) ([0095a53](https://github.com/bamiyanapp/karuta/commit/0095a53efbb565646178cf6f966dbc6cf2f63ac0)), closes [#1262](https://github.com/bamiyanapp/karuta/issues/1262) [#1262](https://github.com/bamiyanapp/karuta/issues/1262)

## [1.76.1](https://github.com/bamiyanapp/karuta/compare/v1.76.0...v1.76.1) (2026-09-26)


### Bug Fixes

* **ci:** textlint-rulesを個別ファイルsymlink方式へ修正する ([#1260](https://github.com/bamiyanapp/karuta/issues/1260)) ([effe890](https://github.com/bamiyanapp/karuta/commit/effe8905788cf241716cec72fd5ad65593011f8d)), closes [#1257](https://github.com/bamiyanapp/karuta/issues/1257)

# [1.76.0](https://github.com/bamiyanapp/karuta/compare/v1.75.1...v1.76.0) (2026-09-26)


### Features

* **frontend,backend:** 大会モードのルーム一覧のユーザビリティを改善する ([#1258](https://github.com/bamiyanapp/karuta/issues/1258)) ([b099597](https://github.com/bamiyanapp/karuta/commit/b09959741dd34d08734ad150bec1c1b28237c0e6)), closes [#1256](https://github.com/bamiyanapp/karuta/issues/1256)

## [1.75.1](https://github.com/bamiyanapp/karuta/compare/v1.75.0...v1.75.1) (2026-09-19)


### Bug Fixes

* **ci:** textlint-rulesディレクトリのsymlinkを追加する ([#1230](https://github.com/bamiyanapp/karuta/issues/1230)) ([cb42231](https://github.com/bamiyanapp/karuta/commit/cb422315b695234be2e92c50048149cc45007c69)), closes [#1228](https://github.com/bamiyanapp/karuta/issues/1228)

# [1.75.0](https://github.com/bamiyanapp/karuta/compare/v1.74.0...v1.75.0) (2026-09-17)


### Features

* **ci:** architecture-checkを有効化する ([#1217](https://github.com/bamiyanapp/karuta/issues/1217)) ([e912bb7](https://github.com/bamiyanapp/karuta/commit/e912bb7702ff799ebef2c96bb5ea8d88b7724fd4)), closes [#1216](https://github.com/bamiyanapp/karuta/issues/1216) [#1216](https://github.com/bamiyanapp/karuta/issues/1216)

# [1.74.0](https://github.com/bamiyanapp/karuta/compare/v1.73.0...v1.74.0) (2026-09-17)


### Features

* **frontend:** トップページにビルドバージョン・更新日時を表示する ([#1212](https://github.com/bamiyanapp/karuta/issues/1212)) ([12c2a3b](https://github.com/bamiyanapp/karuta/commit/12c2a3b62afadcf7cd1979064a1ee8555838a05d)), closes [#1186](https://github.com/bamiyanapp/karuta/issues/1186)

# [1.73.0](https://github.com/bamiyanapp/karuta/compare/v1.72.2...v1.73.0) (2026-09-14)


### Bug Fixes

* **ci:** dev-standardsのtextlint.config.cjs symlink欠落を解消しtext-lintを有効化する ([#1180](https://github.com/bamiyanapp/karuta/issues/1180)) ([070c434](https://github.com/bamiyanapp/karuta/commit/070c434b9689a11741b105ee03d34dfc3cc2e93e)), closes [#1179](https://github.com/bamiyanapp/karuta/issues/1179)


### Features

* **frontend:** stylelintを導入する ([#1175](https://github.com/bamiyanapp/karuta/issues/1175)) ([89e4503](https://github.com/bamiyanapp/karuta/commit/89e4503282b2c66feda05e8a44b723d746ece4f3)), closes [bamiyanapp/dev-standards#429](https://github.com/bamiyanapp/dev-standards/issues/429)

## [1.72.2](https://github.com/bamiyanapp/karuta/compare/v1.72.1...v1.72.2) (2026-09-11)


### Bug Fixes

* **deps:** update dependency @sparticuz/chromium to v153 ([#1159](https://github.com/bamiyanapp/karuta/issues/1159)) ([f2fdebe](https://github.com/bamiyanapp/karuta/commit/f2fdebeb1560de7917aa5b1a6f201413b3766c4e))

## [1.72.1](https://github.com/bamiyanapp/karuta/compare/v1.72.0...v1.72.1) (2026-09-10)


### Bug Fixes

* **ci:** CDのcheckoutでsubmoduleを初期化し、dev-standards symlinkのビルド失敗を修正する ([#1150](https://github.com/bamiyanapp/karuta/issues/1150)) ([194327b](https://github.com/bamiyanapp/karuta/commit/194327b34bf4f77bc370079d395a900834ec6863)), closes [#1149](https://github.com/bamiyanapp/karuta/issues/1149)

# [1.72.0](https://github.com/bamiyanapp/karuta/compare/v1.71.1...v1.72.0) (2026-09-10)


### Features

* **backend:** フロントエンドエラーを運用監視LINE Botへも通知する ([#1145](https://github.com/bamiyanapp/karuta/issues/1145)) ([846e727](https://github.com/bamiyanapp/karuta/commit/846e727df96ab1a5631f6a1fd0109e9290a3adbb)), closes [#1144](https://github.com/bamiyanapp/karuta/issues/1144) [bamiyanapp/dev-standards#387](https://github.com/bamiyanapp/dev-standards/issues/387)

## [1.71.1](https://github.com/bamiyanapp/karuta/compare/v1.71.0...v1.71.1) (2026-09-10)


### Bug Fixes

* **frontend:** PWAのバージョンが更新されない事象を修正する ([#1142](https://github.com/bamiyanapp/karuta/issues/1142)) ([f8203c1](https://github.com/bamiyanapp/karuta/commit/f8203c17b4770547327afb88bc26d8eccccd6506)), closes [#1138](https://github.com/bamiyanapp/karuta/issues/1138)

# [1.71.0](https://github.com/bamiyanapp/karuta/compare/v1.70.3...v1.71.0) (2026-09-10)


### Features

* **frontend:** 横長画面で読み札と設定/履歴を左右2ペイン表示にする ([#1140](https://github.com/bamiyanapp/karuta/issues/1140)) ([52125e4](https://github.com/bamiyanapp/karuta/commit/52125e48f352ac1a9debf5b574e99d46ec0f5f55)), closes [#472](https://github.com/bamiyanapp/karuta/issues/472)

## [1.70.3](https://github.com/bamiyanapp/karuta/compare/v1.70.2...v1.70.3) (2026-09-09)


### Bug Fixes

* **frontend:** こども向け（kids）分類の読み札でもレベルを右下に表示する ([#1134](https://github.com/bamiyanapp/karuta/issues/1134)) ([47ea02c](https://github.com/bamiyanapp/karuta/commit/47ea02c33c6b4b9f6a62438529aa9271e31ae50b))

## [1.70.2](https://github.com/bamiyanapp/karuta/compare/v1.70.1...v1.70.2) (2026-09-08)


### Bug Fixes

* **deps:** update dependency @sparticuz/chromium to v152 ([#1124](https://github.com/bamiyanapp/karuta/issues/1124)) ([7a2fdcf](https://github.com/bamiyanapp/karuta/commit/7a2fdcf55d0d3ee39629cd3a740ed6e990c01f51))

## [1.70.1](https://github.com/bamiyanapp/karuta/compare/v1.70.0...v1.70.1) (2026-09-06)


### Bug Fixes

* **settings:** 旧speechRate(70%)のlocalStorage保存値を75%へ移行する ([#1117](https://github.com/bamiyanapp/karuta/issues/1117)) ([496a7b8](https://github.com/bamiyanapp/karuta/commit/496a7b869f364d2a427ad566018eb8137bb82bad))

# [1.70.0](https://github.com/bamiyanapp/karuta/compare/v1.69.1...v1.70.0) (2026-09-06)


### Features

* **error-reporting:** ErrorBoundaryが捕捉した例外をサーバーサイドにも記録する ([#1111](https://github.com/bamiyanapp/karuta/issues/1111)) ([9d4ff87](https://github.com/bamiyanapp/karuta/commit/9d4ff878a708ca782f61c28b5dd6d7f1ba4b3caf))

## [1.69.1](https://github.com/bamiyanapp/karuta/compare/v1.69.0...v1.69.1) (2026-09-06)


### Bug Fixes

* **frontend:** アプリ全体をError Boundaryで包み白画面クラッシュを防ぐ ([#1108](https://github.com/bamiyanapp/karuta/issues/1108)) ([2a37025](https://github.com/bamiyanapp/karuta/commit/2a3702579ee46585ba2eb253fa2b9b500472e856))

# [1.69.0](https://github.com/bamiyanapp/karuta/compare/v1.68.3...v1.69.0) (2026-08-28)


### Features

* **sfx:** 太鼓の効果音をdev-standardsの共有アセットへ切り替える ([#1065](https://github.com/bamiyanapp/karuta/issues/1065)) ([a83a9ac](https://github.com/bamiyanapp/karuta/commit/a83a9acdbab0e6645fe73dc1fea3eba2ab4cd891))

## [1.68.3](https://github.com/bamiyanapp/karuta/compare/v1.68.2...v1.68.3) (2026-08-16)


### Bug Fixes

* **e2e:** Pollyコールドキャッシュ起因の既知flakyを条件付きskipで無効化する ([#1017](https://github.com/bamiyanapp/karuta/issues/1017)) ([d8f6ef2](https://github.com/bamiyanapp/karuta/commit/d8f6ef23a831a9880b8822ac18fc8afd8116f239)), closes [#972](https://github.com/bamiyanapp/karuta/issues/972) [#576](https://github.com/bamiyanapp/karuta/issues/576)

## [1.68.2](https://github.com/bamiyanapp/karuta/compare/v1.68.1...v1.68.2) (2026-08-16)


### Bug Fixes

* **pwa:** プレイ中はPWA更新プロンプトを保留し、ゲーム中断を防ぐ ([#1012](https://github.com/bamiyanapp/karuta/issues/1012)) ([ace47f0](https://github.com/bamiyanapp/karuta/commit/ace47f0154a47317851aee3f2ed1a2c9e66b4fca))

## [1.68.1](https://github.com/bamiyanapp/karuta/compare/v1.68.0...v1.68.1) (2026-08-16)


### Bug Fixes

* **quiz-room:** 管理者の本編読み上げが太鼓の音だけで無音になる不具合を修正 ([#999](https://github.com/bamiyanapp/karuta/issues/999)) ([785798c](https://github.com/bamiyanapp/karuta/commit/785798cf5ec2b983847c1b44711c3e067419ed50))

# [1.68.0](https://github.com/bamiyanapp/karuta/compare/v1.67.0...v1.68.0) (2026-08-16)


### Features

* **theme:** 共有Bootstrapテーマ（bootstrap-theme.css）へ切り替える ([#1006](https://github.com/bamiyanapp/karuta/issues/1006)) ([9060e66](https://github.com/bamiyanapp/karuta/commit/9060e66d379bbb81316be0debc70a1f653507c07)), closes [bamiyanapp/dev-standards#232](https://github.com/bamiyanapp/dev-standards/issues/232)

# [1.67.0](https://github.com/bamiyanapp/karuta/compare/v1.66.0...v1.67.0) (2026-08-16)


### Features

* **settings:** 読み上げスピード「ゆっくり」をふつうとの中間速度へ引き上げる ([#1002](https://github.com/bamiyanapp/karuta/issues/1002)) ([8bc2b17](https://github.com/bamiyanapp/karuta/commit/8bc2b17636e088608c95249d424aac803452774e))

# [1.66.0](https://github.com/bamiyanapp/karuta/compare/v1.65.1...v1.66.0) (2026-08-16)


### Features

* **ci:** push時CIの軽量化（skip_verification_on_push）を有効化する ([#996](https://github.com/bamiyanapp/karuta/issues/996)) ([f606df1](https://github.com/bamiyanapp/karuta/commit/f606df1d7b79f10c6d891d1c4dbd4a9b3e2d9f61)), closes [#973](https://github.com/bamiyanapp/karuta/issues/973)

## [1.65.1](https://github.com/bamiyanapp/karuta/compare/v1.65.0...v1.65.1) (2026-08-16)


### Bug Fixes

* **skills:** dev-standards新規Skill（planning-and-task-breakdown）のsymlinkを追加 ([#993](https://github.com/bamiyanapp/karuta/issues/993)) ([6291b10](https://github.com/bamiyanapp/karuta/commit/6291b10586f9e42b74d2a0c669bba1413a3491e2)), closes [#992](https://github.com/bamiyanapp/karuta/issues/992)

# [1.65.0](https://github.com/bamiyanapp/karuta/compare/v1.64.1...v1.65.0) (2026-08-12)


### Features

* **frontend:** 札の表示までの待ち時間を設定可能にする ([#967](https://github.com/bamiyanapp/karuta/issues/967)) ([d0ca991](https://github.com/bamiyanapp/karuta/commit/d0ca991e921b1e2b9a5b4762d15777753c8ef067)), closes [#471](https://github.com/bamiyanapp/karuta/issues/471)

## [1.64.1](https://github.com/bamiyanapp/karuta/compare/v1.64.0...v1.64.1) (2026-08-12)


### Bug Fixes

* **quiz-room:** 参加者側の結果画面に難易度レベルを表示する ([#966](https://github.com/bamiyanapp/karuta/issues/966)) ([534ad34](https://github.com/bamiyanapp/karuta/commit/534ad34b4bf8c3b8ab2f9d9377fd08fcc89a0594)), closes [#513](https://github.com/bamiyanapp/karuta/issues/513)

# [1.64.0](https://github.com/bamiyanapp/karuta/compare/v1.63.1...v1.64.0) (2026-08-09)


### Features

* **ci:** ドキュメント重複排除とCI/CD共通化・高速化をまとめて反映 ([#920](https://github.com/bamiyanapp/karuta/issues/920)) ([807a42c](https://github.com/bamiyanapp/karuta/commit/807a42c0af7353eb41dffc0d6bcec0bea2665ee1)), closes [#608](https://github.com/bamiyanapp/karuta/issues/608)

## [1.63.1](https://github.com/bamiyanapp/karuta/compare/v1.63.0...v1.63.1) (2026-08-01)


### Bug Fixes

* **docs:** 生成ドキュメントのMermaid図を画像として埋め込む ([#917](https://github.com/bamiyanapp/karuta/issues/917)) ([82a64fd](https://github.com/bamiyanapp/karuta/commit/82a64fd6ed182de77994ad7c57231fb29ece1d7a))

# [1.63.0](https://github.com/bamiyanapp/karuta/compare/v1.62.0...v1.63.0) (2026-07-31)


### Features

* **docs:** ライブラリ一覧・外部サービス一覧・環境変数一覧を生成 ([#915](https://github.com/bamiyanapp/karuta/issues/915)) ([1b178a4](https://github.com/bamiyanapp/karuta/commit/1b178a49b2d1bbaf99db9b703a0e43fc93c4a69e))

# [1.62.0](https://github.com/bamiyanapp/karuta/compare/v1.61.0...v1.62.0) (2026-07-31)


### Features

* **docs:** 静的解析ドキュメントにMermaid図式化を追加 ([#913](https://github.com/bamiyanapp/karuta/issues/913)) ([0998d90](https://github.com/bamiyanapp/karuta/commit/0998d90dae15df22cd23c1de6563175e239801f0)), closes [#903](https://github.com/bamiyanapp/karuta/issues/903)

# [1.61.0](https://github.com/bamiyanapp/karuta/compare/v1.60.0...v1.61.0) (2026-07-31)


### Features

* **docs:** serverless.yml/frontend静的解析によるドキュメント自動生成 ([#910](https://github.com/bamiyanapp/karuta/issues/910)) ([cb95ce3](https://github.com/bamiyanapp/karuta/commit/cb95ce3024f28c1f0028cc88ce1860c37ee6495c))

# [1.60.0](https://github.com/bamiyanapp/karuta/compare/v1.59.2...v1.60.0) (2026-07-29)


### Features

* **ci:** E2Eカバレッジ閾値をラチェットダウン方式で有効化する ([#887](https://github.com/bamiyanapp/karuta/issues/887)) ([315110b](https://github.com/bamiyanapp/karuta/commit/315110b16c6dc8d370989e99d8ebb8c29cd9cc26))

## [1.59.2](https://github.com/bamiyanapp/karuta/compare/v1.59.1...v1.59.2) (2026-07-28)


### Bug Fixes

* **pwa:** 更新通知にセーフエリア（ノッチ）対応を追加する ([#881](https://github.com/bamiyanapp/karuta/issues/881)) ([6c034d0](https://github.com/bamiyanapp/karuta/commit/6c034d0b47845db0f55af85383e93ac754a85d95))

## [1.59.1](https://github.com/bamiyanapp/karuta/compare/v1.59.0...v1.59.1) (2026-07-28)


### Bug Fixes

* **ci:** jscpdのテストファイル除外に合わせduplication_thresholdを引き下げる ([#878](https://github.com/bamiyanapp/karuta/issues/878)) ([4b476ac](https://github.com/bamiyanapp/karuta/commit/4b476ac3ae5b337c8175e665bd60a414ba729cf1))

# [1.59.0](https://github.com/bamiyanapp/karuta/compare/v1.58.6...v1.59.0) (2026-07-26)


### Features

* **eslint:** jsx-a11y・import・n系ルールを追加し実指摘を解消する ([#868](https://github.com/bamiyanapp/karuta/issues/868)) ([805ebcf](https://github.com/bamiyanapp/karuta/commit/805ebcfaffb1c98bc000012d4f287993c99ef2cf)), closes [#857](https://github.com/bamiyanapp/karuta/issues/857) [#858](https://github.com/bamiyanapp/karuta/issues/858)

## [1.58.6](https://github.com/bamiyanapp/karuta/compare/v1.58.5...v1.58.6) (2026-07-26)


### Bug Fixes

* **eslint:** sonarjs/complexityルールのseverityをwarnからerrorへ揃える ([#866](https://github.com/bamiyanapp/karuta/issues/866)) ([0375adb](https://github.com/bamiyanapp/karuta/commit/0375adbaf6da0fc487bd27bad0bfd5f7592e8c01))

## [1.58.5](https://github.com/bamiyanapp/karuta/compare/v1.58.4...v1.58.5) (2026-07-26)


### Bug Fixes

* **quiz-room:** 早押しタイミングの読み上げ体験を改善する（issue [#861](https://github.com/bamiyanapp/karuta/issues/861), [#860](https://github.com/bamiyanapp/karuta/issues/860)） ([#864](https://github.com/bamiyanapp/karuta/issues/864)) ([1839b81](https://github.com/bamiyanapp/karuta/commit/1839b81275e03c5c6b84102c5e3807af78de4d0d))

## [1.58.4](https://github.com/bamiyanapp/karuta/compare/v1.58.3...v1.58.4) (2026-07-26)


### Bug Fixes

* **ci:** dev-standards参照タグをv1.12.4へ更新する（issue [#849](https://github.com/bamiyanapp/karuta/issues/849)） ([#852](https://github.com/bamiyanapp/karuta/issues/852)) ([c3711e4](https://github.com/bamiyanapp/karuta/commit/c3711e48190189452f98f92cf414f85557e6f361))

## [1.58.3](https://github.com/bamiyanapp/karuta/compare/v1.58.2...v1.58.3) (2026-07-26)


### Bug Fixes

* **ci:** mermaid埋め込み画像をPNGへ切り替える（issue [#837](https://github.com/bamiyanapp/karuta/issues/837)） ([#845](https://github.com/bamiyanapp/karuta/issues/845)) ([68f408f](https://github.com/bamiyanapp/karuta/commit/68f408fb2365297414874435c1f2af39418313a5)), closes [dev-standards#122](https://github.com/dev-standards/issues/122)

## [1.58.2](https://github.com/bamiyanapp/karuta/compare/v1.58.1...v1.58.2) (2026-07-26)


### Bug Fixes

* **deps:** npm auditで検出された安全に修正可能な脆弱性を解消する（issue [#831](https://github.com/bamiyanapp/karuta/issues/831)） ([#841](https://github.com/bamiyanapp/karuta/issues/841)) ([b812849](https://github.com/bamiyanapp/karuta/commit/b812849225c762331eb53905c4ab9c4a06d2500c))

## [1.58.1](https://github.com/bamiyanapp/karuta/compare/v1.58.0...v1.58.1) (2026-07-26)


### Bug Fixes

* **quality:** issue [#806](https://github.com/bamiyanapp/karuta/issues/806)の静的解析指摘・重複を解消しゲートを引き下げる（issue [#833](https://github.com/bamiyanapp/karuta/issues/833)） ([#838](https://github.com/bamiyanapp/karuta/issues/838)) ([257647d](https://github.com/bamiyanapp/karuta/commit/257647de9576b1be5be16a7f87a0cbaec900a084))

# [1.58.0](https://github.com/bamiyanapp/karuta/compare/v1.57.0...v1.58.0) (2026-07-25)


### Features

* **ci:** mermaid図の対象拡張とcomplexity/sonarjs/jscpdのゲート化 ([#832](https://github.com/bamiyanapp/karuta/issues/832)) ([ecb269f](https://github.com/bamiyanapp/karuta/commit/ecb269fdb2b824ccc3c3dca79b2c6bafc2aba8e5)), closes [#833](https://github.com/bamiyanapp/karuta/issues/833)

# [1.57.0](https://github.com/bamiyanapp/karuta/compare/v1.56.1...v1.57.0) (2026-07-25)


### Features

* **ci:** docs内のmermaid図をSVG事前レンダリングして常時確認できるようにする（issue [#824](https://github.com/bamiyanapp/karuta/issues/824)） ([#829](https://github.com/bamiyanapp/karuta/issues/829)) ([a29da41](https://github.com/bamiyanapp/karuta/commit/a29da4187eab857e359ad8432b8141ba171965b1)), closes [bamiyanapp/dev-standards#116](https://github.com/bamiyanapp/dev-standards/issues/116) [#117](https://github.com/bamiyanapp/karuta/issues/117)

## [1.56.1](https://github.com/bamiyanapp/karuta/compare/v1.56.0...v1.56.1) (2026-07-25)


### Bug Fixes

* **e2e:** Pollyコールドキャッシュ起因のE2E断続的失敗を緩和する（issue [#820](https://github.com/bamiyanapp/karuta/issues/820)） ([#822](https://github.com/bamiyanapp/karuta/issues/822)) ([7439c70](https://github.com/bamiyanapp/karuta/commit/7439c7066762d99bb5c4f5b02b0e37c68ea997e5))

# [1.56.0](https://github.com/bamiyanapp/karuta/compare/v1.55.0...v1.56.0) (2026-07-25)


### Features

* **lint:** ESLintのcomplexityルール・eslint-plugin-sonarjsを導入する（issue [#806](https://github.com/bamiyanapp/karuta/issues/806)） ([#813](https://github.com/bamiyanapp/karuta/issues/813)) ([29ff6b0](https://github.com/bamiyanapp/karuta/commit/29ff6b031dd9f108edcda49f361e220ae2dae0ba)), closes [bamiyanapp/dev-standards#113](https://github.com/bamiyanapp/dev-standards/issues/113)

# [1.55.0](https://github.com/bamiyanapp/karuta/compare/v1.54.8...v1.55.0) (2026-07-25)


### Features

* **ci:** CodeQLによる静的解析を導入する（issue [#808](https://github.com/bamiyanapp/karuta/issues/808)） ([#809](https://github.com/bamiyanapp/karuta/issues/809)) ([4101ac4](https://github.com/bamiyanapp/karuta/commit/4101ac4c5bffed2e11f4d0eaeb65bb01f3f97729))

## [1.54.8](https://github.com/bamiyanapp/karuta/compare/v1.54.7...v1.54.8) (2026-07-25)


### Bug Fixes

* **frontend:** E2Eの更新履歴画面スクリーンショットが長くなりすぎる問題を修正する（issue [#795](https://github.com/bamiyanapp/karuta/issues/795)） ([#802](https://github.com/bamiyanapp/karuta/issues/802)) ([d20bdad](https://github.com/bamiyanapp/karuta/commit/d20bdad2988bc2c54bdbc5f6396bc9d297cb5b15))

## [1.54.7](https://github.com/bamiyanapp/karuta/compare/v1.54.6...v1.54.7) (2026-07-24)


### Bug Fixes

* **frontend:** 参加者側で太鼓の音と読み上げが重ならないよう、太鼓の後に読み上げを開始する（issue [#796](https://github.com/bamiyanapp/karuta/issues/796)） ([#797](https://github.com/bamiyanapp/karuta/issues/797)) ([0f20c71](https://github.com/bamiyanapp/karuta/commit/0f20c7126b1b20917ae9261453c124a2d04f45b4))

## [1.54.6](https://github.com/bamiyanapp/karuta/compare/v1.54.5...v1.54.6) (2026-07-24)


### Bug Fixes

* **frontend:** クイズ大会モードで早押し発生時に管理者自身の読み上げを止める（issue [#788](https://github.com/bamiyanapp/karuta/issues/788)） ([#791](https://github.com/bamiyanapp/karuta/issues/791)) ([f5ef897](https://github.com/bamiyanapp/karuta/commit/f5ef8977a71bd4edc6891c4a7f97f5340d28c459))

## [1.54.5](https://github.com/bamiyanapp/karuta/compare/v1.54.4...v1.54.5) (2026-07-24)


### Bug Fixes

* **frontend:** クイズ大会モードの参加者側で最初の太鼓の音を再生する（issue [#786](https://github.com/bamiyanapp/karuta/issues/786)） ([#789](https://github.com/bamiyanapp/karuta/issues/789)) ([ec7e36e](https://github.com/bamiyanapp/karuta/commit/ec7e36e6931818b171e0980963c9df03d4fab0c1))

## [1.54.4](https://github.com/bamiyanapp/karuta/compare/v1.54.3...v1.54.4) (2026-07-24)


### Bug Fixes

* **frontend:** 早押し判定モーダルの解説がはみ出る不具合を修正する（issue [#782](https://github.com/bamiyanapp/karuta/issues/782)） ([#785](https://github.com/bamiyanapp/karuta/issues/785)) ([5d3925a](https://github.com/bamiyanapp/karuta/commit/5d3925a205387b89b6e6da5d864726b1a980c2dd))

## [1.54.3](https://github.com/bamiyanapp/karuta/compare/v1.54.2...v1.54.3) (2026-07-24)


### Bug Fixes

* **frontend:** クイズ大会モードの札めくりブロードキャストを早める（issue [#781](https://github.com/bamiyanapp/karuta/issues/781)） ([#783](https://github.com/bamiyanapp/karuta/issues/783)) ([80707f7](https://github.com/bamiyanapp/karuta/commit/80707f7bfc7369f4939f03edee44c658659a57ba)), closes [#600](https://github.com/bamiyanapp/karuta/issues/600) [#501](https://github.com/bamiyanapp/karuta/issues/501) [#695](https://github.com/bamiyanapp/karuta/issues/695)

## [1.54.2](https://github.com/bamiyanapp/karuta/compare/v1.54.1...v1.54.2) (2026-07-24)


### Bug Fixes

* **frontend:** PWA更新通知の表示位置を画面最上部へ変更する（issue [#776](https://github.com/bamiyanapp/karuta/issues/776)） ([#777](https://github.com/bamiyanapp/karuta/issues/777)) ([1ca9e48](https://github.com/bamiyanapp/karuta/commit/1ca9e4880b2a1ae153ed6181675c4a9cbac6f035))

## [1.54.1](https://github.com/bamiyanapp/karuta/compare/v1.54.0...v1.54.1) (2026-07-24)


### Bug Fixes

* **backend:** oslsのバージョン固定ルールに下限を明示する（issue [#611](https://github.com/bamiyanapp/karuta/issues/611)） ([#775](https://github.com/bamiyanapp/karuta/issues/775)) ([fa1fabe](https://github.com/bamiyanapp/karuta/commit/fa1fabea3994b74df607fbef619b4f83ad33721c))

# [1.54.0](https://github.com/bamiyanapp/karuta/compare/v1.53.0...v1.54.0) (2026-07-24)


### Features

* **frontend:** 自動読み上げモード（自動で次へ）を廃止する（issue [#729](https://github.com/bamiyanapp/karuta/issues/729)） ([#769](https://github.com/bamiyanapp/karuta/issues/769)) ([5c5c21b](https://github.com/bamiyanapp/karuta/commit/5c5c21b2e29f236136d830b0ea228d81775c8a3f))

# [1.53.0](https://github.com/bamiyanapp/karuta/compare/v1.52.3...v1.53.0) (2026-07-24)


### Features

* セキュリティ・Webアプリ・Java・Gitのかるたに解説データを追加する（issue [#764](https://github.com/bamiyanapp/karuta/issues/764)） ([#767](https://github.com/bamiyanapp/karuta/issues/767)) ([112b3aa](https://github.com/bamiyanapp/karuta/commit/112b3aa7980edaa9f0f4365c211c4b3804d126c1))

## [1.52.3](https://github.com/bamiyanapp/karuta/compare/v1.52.2...v1.52.3) (2026-07-24)


### Bug Fixes

* /get-phraseのexplanation欠落を修正し、全札一覧の解説列を削除する（issue [#763](https://github.com/bamiyanapp/karuta/issues/763)） ([#765](https://github.com/bamiyanapp/karuta/issues/765)) ([dc9fdda](https://github.com/bamiyanapp/karuta/commit/dc9fddaf8fc1c0ef1be100f59d9a926ce12cd059))

## [1.52.2](https://github.com/bamiyanapp/karuta/compare/v1.52.1...v1.52.2) (2026-07-24)


### Bug Fixes

* **frontend:** カテゴリ取得の自動リトライとPWA更新プロンプトの表示位置を修正する ([#760](https://github.com/bamiyanapp/karuta/issues/760)) ([58d0aba](https://github.com/bamiyanapp/karuta/commit/58d0abafd3406a7a68461a9c3ea291040e2058dc))

## [1.52.1](https://github.com/bamiyanapp/karuta/compare/v1.52.0...v1.52.1) (2026-07-24)


### Bug Fixes

* **frontend:** 停止ボタン押下時に画面を準備完了画面へ強制的に戻さないようにする（issue [#755](https://github.com/bamiyanapp/karuta/issues/755)） ([#756](https://github.com/bamiyanapp/karuta/issues/756)) ([1b522e4](https://github.com/bamiyanapp/karuta/commit/1b522e44310d224c657255470b9fcee32b6b8ab3))

# [1.52.0](https://github.com/bamiyanapp/karuta/compare/v1.51.0...v1.52.0) (2026-07-23)


### Features

* 再開可能な場合は新規作成ボタンを隠し、ルームを閉じる機能を追加する（issue [#748](https://github.com/bamiyanapp/karuta/issues/748)） ([#749](https://github.com/bamiyanapp/karuta/issues/749)) ([3c1284f](https://github.com/bamiyanapp/karuta/commit/3c1284f47cdf625e7312db576b2e4dc321b7786c))

# [1.51.0](https://github.com/bamiyanapp/karuta/compare/v1.50.1...v1.51.0) (2026-07-23)


### Features

* **frontend:** 読み上げ画面から管理者セッションを再開できるようにする（issue [#744](https://github.com/bamiyanapp/karuta/issues/744)） ([#746](https://github.com/bamiyanapp/karuta/issues/746)) ([bc26a19](https://github.com/bamiyanapp/karuta/commit/bc26a198d6f52a54d089a0eebc62bccd12cca693))

## [1.50.1](https://github.com/bamiyanapp/karuta/compare/v1.50.0...v1.50.1) (2026-07-23)


### Bug Fixes

* **frontend:** 読み上げ進行の永久停止対策 & ci: カバレッジゲート部分有効化（issue [#729](https://github.com/bamiyanapp/karuta/issues/729), [#459](https://github.com/bamiyanapp/karuta/issues/459)） ([#743](https://github.com/bamiyanapp/karuta/issues/743)) ([eea0eb6](https://github.com/bamiyanapp/karuta/commit/eea0eb612d1d983c88bbc24c581e8da726858b9e))

# [1.50.0](https://github.com/bamiyanapp/karuta/compare/v1.49.3...v1.50.0) (2026-07-23)


### Features

* **frontend:** 全札一覧の種別絞り込みをこども向け/エンジニア向けで先に絞り込めるようにする（issue [#730](https://github.com/bamiyanapp/karuta/issues/730)） ([#738](https://github.com/bamiyanapp/karuta/issues/738)) ([ab8547f](https://github.com/bamiyanapp/karuta/commit/ab8547f4f0e550776330e6f65d56564c6e1938bc))

## [1.49.3](https://github.com/bamiyanapp/karuta/compare/v1.49.2...v1.49.3) (2026-07-23)


### Bug Fixes

* **frontend:** 最後の1枚読み上げ中は「次の札」を無効化する（issue [#721](https://github.com/bamiyanapp/karuta/issues/721)） ([#727](https://github.com/bamiyanapp/karuta/issues/727)) ([57279f0](https://github.com/bamiyanapp/karuta/commit/57279f02c0ba455d5742f0c751f2b03b52d09ebf)), closes [#590](https://github.com/bamiyanapp/karuta/issues/590) [#590](https://github.com/bamiyanapp/karuta/issues/590)

## [1.49.2](https://github.com/bamiyanapp/karuta/compare/v1.49.1...v1.49.2) (2026-07-23)


### Bug Fixes

* **frontend:** 全カテゴリ選択時のかるたデータ取得失敗を部分的に許容する（issue [#474](https://github.com/bamiyanapp/karuta/issues/474)） ([#723](https://github.com/bamiyanapp/karuta/issues/723)) ([a4cde54](https://github.com/bamiyanapp/karuta/commit/a4cde54e5dc0292fdcff90e4019dd7d63463ec70))

## [1.49.1](https://github.com/bamiyanapp/karuta/compare/v1.49.0...v1.49.1) (2026-07-23)


### Bug Fixes

* **e2e:** CIでE2E失敗の詳細をジョブログへ出力する（issue [#711](https://github.com/bamiyanapp/karuta/issues/711)） ([#713](https://github.com/bamiyanapp/karuta/issues/713)) ([861a3c8](https://github.com/bamiyanapp/karuta/commit/861a3c8ee0b8688509dd4385a277baee496da701))

# [1.49.0](https://github.com/bamiyanapp/karuta/compare/v1.48.5...v1.49.0) (2026-07-19)


### Features

* **backend:** モダン開発かるた・法則と効果かるたを大ピンチ系に変更 ([#691](https://github.com/bamiyanapp/karuta/issues/691)) ([e21ca88](https://github.com/bamiyanapp/karuta/commit/e21ca8894e49153a111677f0c591d4c931707b74))

## [1.48.5](https://github.com/bamiyanapp/karuta/compare/v1.48.4...v1.48.5) (2026-07-19)


### Performance Improvements

* **frontend:** クイズ大会syncポーリングの間隔を延長し非表示タブで停止する ([#688](https://github.com/bamiyanapp/karuta/issues/688)) ([ec755d6](https://github.com/bamiyanapp/karuta/commit/ec755d6c6866053e3e106799af4f987ad220413f))

## [1.48.4](https://github.com/bamiyanapp/karuta/compare/v1.48.3...v1.48.4) (2026-07-19)


### Bug Fixes

* **frontend:** 不正解時に誤答者へ明確なフィードバックを表示する ([#686](https://github.com/bamiyanapp/karuta/issues/686)) ([bffc252](https://github.com/bamiyanapp/karuta/commit/bffc2525d52f39fa31aecc8808cbe7445bb81b21))

## [1.48.3](https://github.com/bamiyanapp/karuta/compare/v1.48.2...v1.48.3) (2026-07-18)


### Bug Fixes

* **frontend:** クイズ大会効果音の絶対パスをbase設定に合わせ相対化する ([#683](https://github.com/bamiyanapp/karuta/issues/683)) ([8468afa](https://github.com/bamiyanapp/karuta/commit/8468afabfdbae07e5b1b791ca91a7125f7c51a78))

## [1.48.2](https://github.com/bamiyanapp/karuta/compare/v1.48.1...v1.48.2) (2026-07-18)


### Bug Fixes

* **frontend:** クイズ大会モードの効果音再生エラーを診断表示する ([#681](https://github.com/bamiyanapp/karuta/issues/681)) ([9e1e3ea](https://github.com/bamiyanapp/karuta/commit/9e1e3ea07c7acd12e0ad62b404d2b4b785f489b0))

## [1.48.1](https://github.com/bamiyanapp/karuta/compare/v1.48.0...v1.48.1) (2026-07-18)


### Bug Fixes

* **ci:** RenovateによるNode.jsバージョンの巻き戻しを修正し再発を防止する ([#676](https://github.com/bamiyanapp/karuta/issues/676)) ([9a6fce9](https://github.com/bamiyanapp/karuta/commit/9a6fce9f921b3d8e07a3c359093cb0bcd4196b43))

# [1.48.0](https://github.com/bamiyanapp/karuta/compare/v1.47.4...v1.48.0) (2026-07-18)


### Features

* **frontend:** カテゴリ確定と絵札印刷の導線を統合する ([#675](https://github.com/bamiyanapp/karuta/issues/675)) ([0c9a911](https://github.com/bamiyanapp/karuta/commit/0c9a91179cd72433b7349b7673079960f48bfb9a)), closes [#642](https://github.com/bamiyanapp/karuta/issues/642)

## [1.47.4](https://github.com/bamiyanapp/karuta/compare/v1.47.3...v1.47.4) (2026-07-18)


### Bug Fixes

* **ci:** CI/CDのNode.jsバージョンをbackend Lambdaランタイムに合わせて統一する ([#672](https://github.com/bamiyanapp/karuta/issues/672)) ([8ae035f](https://github.com/bamiyanapp/karuta/commit/8ae035fd1f1e79945b7730b8dc7da29105836338))

## [1.47.3](https://github.com/bamiyanapp/karuta/compare/v1.47.2...v1.47.3) (2026-07-18)


### Bug Fixes

* **backend:** Lambda関数をesbuildでバンドルしEMFILEを解消 ([#670](https://github.com/bamiyanapp/karuta/issues/670)) ([6e0db77](https://github.com/bamiyanapp/karuta/commit/6e0db77d4a779eebfe6e57e2b27f9413ab3c7e19))

## [1.47.2](https://github.com/bamiyanapp/karuta/compare/v1.47.1...v1.47.2) (2026-07-18)


### Bug Fixes

* **ci:** backendデプロイのファイルディスクリプタ上限をハードリミットまで引き上げる ([#667](https://github.com/bamiyanapp/karuta/issues/667)) ([f0265ce](https://github.com/bamiyanapp/karuta/commit/f0265ce2b95cfe77e07d0438519fabccd0baf220))

## [1.47.1](https://github.com/bamiyanapp/karuta/compare/v1.47.0...v1.47.1) (2026-07-18)


### Bug Fixes

* **ci:** backendデプロイのEMFILE(too many open files)エラーを回避する ([#663](https://github.com/bamiyanapp/karuta/issues/663)) ([5d73d76](https://github.com/bamiyanapp/karuta/commit/5d73d76eda72480149428e051d9fbfe9c6bdecfa)), closes [#661](https://github.com/bamiyanapp/karuta/issues/661)

# [1.47.0](https://github.com/bamiyanapp/karuta/compare/v1.46.2...v1.47.0) (2026-07-18)


### Bug Fixes

* **deps:** CD releaseジョブがsemantic-releaseのプリセット解決で失敗する問題を修正する ([#661](https://github.com/bamiyanapp/karuta/issues/661)) ([01d2138](https://github.com/bamiyanapp/karuta/commit/01d2138910e411ead4b964d5ffb7da4b6f3bb69c)), closes [#654](https://github.com/bamiyanapp/karuta/issues/654)


### Features

* **deps:** npm workspaces構成へ移行し、lockfile・依存インストールを一元化する ([#654](https://github.com/bamiyanapp/karuta/issues/654)) ([b32841a](https://github.com/bamiyanapp/karuta/commit/b32841aa990074f06559374db08975e3dae95eee))
* **e2e:** captureScreenshot()とspec-source-map.jsonをテストケース単位に対応させる ([#660](https://github.com/bamiyanapp/karuta/issues/660)) ([343e3d4](https://github.com/bamiyanapp/karuta/commit/343e3d4da5194250840e722ae896602c4c627d29)), closes [#651](https://github.com/bamiyanapp/karuta/issues/651)

## [1.46.2](https://github.com/bamiyanapp/karuta/compare/v1.46.1...v1.46.2) (2026-07-18)


### Bug Fixes

* **quiz-room:** 誤ったルームコードの即時エラー表示と開設中ルーム一覧の絞り込みを実装する ([#653](https://github.com/bamiyanapp/karuta/issues/653)) ([901be7c](https://github.com/bamiyanapp/karuta/commit/901be7cd94f1bb05ecd734807ed93ee610907954))

## [1.46.1](https://github.com/bamiyanapp/karuta/compare/v1.46.0...v1.46.1) (2026-07-18)


### Bug Fixes

* **quiz-room:** ルーム情報画面でも早押し判定モーダルを表示し、効果音を追加する ([#647](https://github.com/bamiyanapp/karuta/issues/647)) ([9cc178d](https://github.com/bamiyanapp/karuta/commit/9cc178d440a4f1aefd348f65fe5627d7ccefbc28)), closes [#613](https://github.com/bamiyanapp/karuta/issues/613)

# [1.46.0](https://github.com/bamiyanapp/karuta/compare/v1.45.0...v1.46.0) (2026-07-18)


### Bug Fixes

* **deps:** ルート直下のpackage-lock.jsonの不整合を解消する ([#645](https://github.com/bamiyanapp/karuta/issues/645)) ([618a425](https://github.com/bamiyanapp/karuta/commit/618a425c8b326f38574095fa608aadaa99ee42a8)), closes [#340](https://github.com/bamiyanapp/karuta/issues/340)
* **quiz-room:** 画面ロック・バックグラウンド復帰後にWebSocketを再接続する ([#637](https://github.com/bamiyanapp/karuta/issues/637)) ([539c77d](https://github.com/bamiyanapp/karuta/commit/539c77dc730172745aefe26f52575c129815537a)), closes [#614](https://github.com/bamiyanapp/karuta/issues/614) [#614](https://github.com/bamiyanapp/karuta/issues/614)


### Features

* **quiz-room:** 管理者がポイントを明示的にリセットできるようにする ([#644](https://github.com/bamiyanapp/karuta/issues/644)) ([20c9a9c](https://github.com/bamiyanapp/karuta/commit/20c9a9ca5b759ea35629e092533ea0c25dd5dd4b)), closes [#615](https://github.com/bamiyanapp/karuta/issues/615)

# [1.45.0](https://github.com/bamiyanapp/karuta/compare/v1.44.1...v1.45.0) (2026-07-17)


### Features

* **e2e:** PRの変更と無関係なE2Eスクリーンショットを折りたたむ ([#634](https://github.com/bamiyanapp/karuta/issues/634)) ([60c3132](https://github.com/bamiyanapp/karuta/commit/60c31324cbfadf6efd09a730ab26370f0270caeb)), closes [#628](https://github.com/bamiyanapp/karuta/issues/628)

## [1.44.1](https://github.com/bamiyanapp/karuta/compare/v1.44.0...v1.44.1) (2026-07-17)


### Bug Fixes

* **deps:** update dependency puppeteer-core to v25 ([#632](https://github.com/bamiyanapp/karuta/issues/632)) ([3ff8805](https://github.com/bamiyanapp/karuta/commit/3ff8805517150bd400b85b13c3b42a777fd782ff))

# [1.44.0](https://github.com/bamiyanapp/karuta/compare/v1.43.0...v1.44.0) (2026-07-17)


### Features

* **quiz-room:** 参加者画面の参加者一覧を表形式にし、接続ステータスを表示する ([#629](https://github.com/bamiyanapp/karuta/issues/629)) ([17e5fb0](https://github.com/bamiyanapp/karuta/commit/17e5fb043493ff0c9b20aec153c472e7467c7dc5)), closes [#599](https://github.com/bamiyanapp/karuta/issues/599)

# [1.43.0](https://github.com/bamiyanapp/karuta/compare/v1.42.1...v1.43.0) (2026-07-17)


### Features

* **quiz-room:** 早押し正解時に即座に結果画面へ切り替え、参加者に紙吹雪演出を出す ([#625](https://github.com/bamiyanapp/karuta/issues/625)) ([04e7441](https://github.com/bamiyanapp/karuta/commit/04e74413331524c2d0e159e25d5a19b8ee8523b3)), closes [#600](https://github.com/bamiyanapp/karuta/issues/600)

## [1.42.1](https://github.com/bamiyanapp/karuta/compare/v1.42.0...v1.42.1) (2026-07-17)


### Bug Fixes

* **e2e:** スクリーンショットに日本語キャプションを付けられるようにする ([#603](https://github.com/bamiyanapp/karuta/issues/603)) ([e9c149d](https://github.com/bamiyanapp/karuta/commit/e9c149d1d18b9232f2169c18317e6186fa9cc201)), closes [#601](https://github.com/bamiyanapp/karuta/issues/601)

# [1.42.0](https://github.com/bamiyanapp/karuta/compare/v1.41.2...v1.42.0) (2026-07-17)


### Features

* **quiz-room:** 参加者一覧をルーム情報画面の下部に表形式で表示する ([#597](https://github.com/bamiyanapp/karuta/issues/597)) ([89fc5e4](https://github.com/bamiyanapp/karuta/commit/89fc5e4d7d8cd56f9f180de20572f9d00ed7cf66)), closes [#587](https://github.com/bamiyanapp/karuta/issues/587)

## [1.41.2](https://github.com/bamiyanapp/karuta/compare/v1.41.1...v1.41.2) (2026-07-17)


### Bug Fixes

* **quiz-room:** 早押し判定の正解表示・回答ボタン非活性化・連打対策を修正する ([#595](https://github.com/bamiyanapp/karuta/issues/595)) ([be3dbec](https://github.com/bamiyanapp/karuta/commit/be3dbec65817f85fe818b4d242da98e236e03099)), closes [#586](https://github.com/bamiyanapp/karuta/issues/586) [#588](https://github.com/bamiyanapp/karuta/issues/588) [#589](https://github.com/bamiyanapp/karuta/issues/589) [#590](https://github.com/bamiyanapp/karuta/issues/590)

## [1.41.1](https://github.com/bamiyanapp/karuta/compare/v1.41.0...v1.41.1) (2026-07-17)


### Bug Fixes

* **ci:** dev-standardsの参照バージョンをv1.2.3へ更新する ([#591](https://github.com/bamiyanapp/karuta/issues/591)) ([93fb4de](https://github.com/bamiyanapp/karuta/commit/93fb4de22f5d067835606fff948147ddbd833192)), closes [bamiyanapp/karuta#583](https://github.com/bamiyanapp/karuta/issues/583)

# [1.41.0](https://github.com/bamiyanapp/karuta/compare/v1.40.0...v1.41.0) (2026-07-17)


### Features

* **quiz-room:** 管理者のルーム情報表示をインラインパネルから別画面への遷移に変更する ([#580](https://github.com/bamiyanapp/karuta/issues/580)) ([53b8ee0](https://github.com/bamiyanapp/karuta/commit/53b8ee0e855d46f37179b4880fcb5173e8594e49)), closes [#547](https://github.com/bamiyanapp/karuta/issues/547) [#558](https://github.com/bamiyanapp/karuta/issues/558)

# [1.40.0](https://github.com/bamiyanapp/karuta/compare/v1.39.1...v1.40.0) (2026-07-17)


### Features

* **quiz-room:** これまでに読み上げた札一覧を開閉式にし、参加者画面にも表示する ([#578](https://github.com/bamiyanapp/karuta/issues/578)) ([908de83](https://github.com/bamiyanapp/karuta/commit/908de838ab7e6918fd5f2f157e3225c65ee0491a)), closes [#state](https://github.com/bamiyanapp/karuta/issues/state) [#548](https://github.com/bamiyanapp/karuta/issues/548)

## [1.39.1](https://github.com/bamiyanapp/karuta/compare/v1.39.0...v1.39.1) (2026-07-17)


### Bug Fixes

* **ci:** CI実行一覧でPR時点とpush-to-main時点の実行を判別できるようにする ([#572](https://github.com/bamiyanapp/karuta/issues/572)) ([7a80cd7](https://github.com/bamiyanapp/karuta/commit/7a80cd7452edbbce0162576d862d5050876e66a4)), closes [bamiyanapp/dev-standards#66](https://github.com/bamiyanapp/dev-standards/issues/66) [#558](https://github.com/bamiyanapp/karuta/issues/558)

# [1.39.0](https://github.com/bamiyanapp/karuta/compare/v1.38.0...v1.39.0) (2026-07-17)


### Features

* **e2e:** E2Eスクリーンショットを専用ブランチへ公開し確認しやすくする ([#570](https://github.com/bamiyanapp/karuta/issues/570)) ([46a82ac](https://github.com/bamiyanapp/karuta/commit/46a82ac2f1969261a4e95c52259222e5e118edf9)), closes [peaceiris/actions-#pages](https://github.com/peaceiris/actions-/issues/pages) [#541](https://github.com/bamiyanapp/karuta/issues/541) [#568](https://github.com/bamiyanapp/karuta/issues/568)

# [1.38.0](https://github.com/bamiyanapp/karuta/compare/v1.37.1...v1.38.0) (2026-07-17)


### Features

* **e2e:** PlaywrightのJSカバレッジ算出結果をログへ出力する ([#566](https://github.com/bamiyanapp/karuta/issues/566)) ([f0face1](https://github.com/bamiyanapp/karuta/commit/f0face11f57dfc6d2f6c2b61fbfbd79595897107)), closes [#541](https://github.com/bamiyanapp/karuta/issues/541)

## [1.37.1](https://github.com/bamiyanapp/karuta/compare/v1.37.0...v1.37.1) (2026-07-17)


### Bug Fixes

* **ci:** dev-standardsの参照バージョンをv1.0.2へ更新する ([#562](https://github.com/bamiyanapp/karuta/issues/562)) ([f9a99b0](https://github.com/bamiyanapp/karuta/commit/f9a99b0ae7f3b18fc47952df8b94e122136ba166)), closes [#556](https://github.com/bamiyanapp/karuta/issues/556)

# [1.37.0](https://github.com/bamiyanapp/karuta/compare/v1.36.0...v1.37.0) (2026-07-17)


### Bug Fixes

* **deps:** ルート直下のpackage-lock.json同期 + E2Eテストのロール別拡充 ([#557](https://github.com/bamiyanapp/karuta/issues/557)) ([77e4b73](https://github.com/bamiyanapp/karuta/commit/77e4b730bbca0a2771b4d79605a6cffcc456e7e1)), closes [#559](https://github.com/bamiyanapp/karuta/issues/559)


### Features

* **quiz-room:** move player-registration button next to the room button ([#556](https://github.com/bamiyanapp/karuta/issues/556)) ([d2eff4d](https://github.com/bamiyanapp/karuta/commit/d2eff4d111e1f0ae43cb330305210027001672ec)), closes [#549](https://github.com/bamiyanapp/karuta/issues/549)

# [1.36.0](https://github.com/bamiyanapp/karuta/compare/v1.35.0...v1.36.0) (2026-07-16)


### Features

* **quiz-room:** add real-time participant roster for admin and participant screens ([#553](https://github.com/bamiyanapp/karuta/issues/553)) ([2fca8e1](https://github.com/bamiyanapp/karuta/commit/2fca8e1ccd211199731f7029947d416173a86765)), closes [#545](https://github.com/bamiyanapp/karuta/issues/545)

# [1.35.0](https://github.com/bamiyanapp/karuta/compare/v1.34.5...v1.35.0) (2026-07-16)


### Features

* **quiz-room:** add admin buzz judgment modal with point award and retry exclusion ([#550](https://github.com/bamiyanapp/karuta/issues/550)) ([81dc809](https://github.com/bamiyanapp/karuta/commit/81dc8098d3d40bf23a0ae5bbe285f6f80f32bcb2)), closes [#546](https://github.com/bamiyanapp/karuta/issues/546)

## [1.34.5](https://github.com/bamiyanapp/karuta/compare/v1.34.4...v1.34.5) (2026-07-16)


### Bug Fixes

* **app:** fetchOpenQuizRoomsでresponse.okを確認してからjsonを読む ([#542](https://github.com/bamiyanapp/karuta/issues/542)) ([cee750b](https://github.com/bamiyanapp/karuta/commit/cee750b5ae5491971f520b438255b9e3ca945c01))

## [1.34.4](https://github.com/bamiyanapp/karuta/compare/v1.34.3...v1.34.4) (2026-07-16)


### Bug Fixes

* **quiz-room:** 「戻る」で離脱時にURLの?roomId=を除去する ([#539](https://github.com/bamiyanapp/karuta/issues/539)) ([cb07fac](https://github.com/bamiyanapp/karuta/commit/cb07fac27dfb9b065e2c2161509d64d7b3148f26)), closes [#532](https://github.com/bamiyanapp/karuta/issues/532)

## [1.34.3](https://github.com/bamiyanapp/karuta/compare/v1.34.2...v1.34.3) (2026-07-16)


### Bug Fixes

* **quiz-room:** 名前入力画面の間は参加者に読み上げ音声を再生しない ([#537](https://github.com/bamiyanapp/karuta/issues/537)) ([107090d](https://github.com/bamiyanapp/karuta/commit/107090d8a37bdf0600365344b673602d5138446b)), closes [#530](https://github.com/bamiyanapp/karuta/issues/530)

## [1.34.2](https://github.com/bamiyanapp/karuta/compare/v1.34.1...v1.34.2) (2026-07-16)


### Bug Fixes

* **quiz-room:** トップページに戻るたび開設中ルーム一覧を再取得する ([#535](https://github.com/bamiyanapp/karuta/issues/535)) ([302f893](https://github.com/bamiyanapp/karuta/commit/302f8931d0f93597b5c5f0f4cb63f4eabeb1378e)), closes [#531](https://github.com/bamiyanapp/karuta/issues/531)

## [1.34.1](https://github.com/bamiyanapp/karuta/compare/v1.34.0...v1.34.1) (2026-07-16)


### Bug Fixes

* **pwa:** 絵札PDF印刷画面を開いている間はオフライン利用可能メッセージを抑制する ([#529](https://github.com/bamiyanapp/karuta/issues/529)) ([90a6ca8](https://github.com/bamiyanapp/karuta/commit/90a6ca89fb15e628ab00b0e94dfe623e2d604154)), closes [#473](https://github.com/bamiyanapp/karuta/issues/473)

# [1.34.0](https://github.com/bamiyanapp/karuta/compare/v1.33.2...v1.34.0) (2026-07-16)


### Features

* **quiz-room:** 早押し機能にポイント制を追加する ([#527](https://github.com/bamiyanapp/karuta/issues/527)) ([54da304](https://github.com/bamiyanapp/karuta/commit/54da304004967ee3e0fe8186212a67cdda08ceeb)), closes [#519](https://github.com/bamiyanapp/karuta/issues/519)

## [1.33.2](https://github.com/bamiyanapp/karuta/compare/v1.33.1...v1.33.2) (2026-07-16)


### Bug Fixes

* **pwa:** PDF生成中はオフライン利用可能メッセージを抑制する ([#524](https://github.com/bamiyanapp/karuta/issues/524)) ([bd0094a](https://github.com/bamiyanapp/karuta/commit/bd0094a0cd28d43d51a2757194388de981a89115)), closes [#473](https://github.com/bamiyanapp/karuta/issues/473)

## [1.33.1](https://github.com/bamiyanapp/karuta/compare/v1.33.0...v1.33.1) (2026-07-16)


### Bug Fixes

* **quiz-room:** 開設中ルーム一覧を最新5件に制限する ([#522](https://github.com/bamiyanapp/karuta/issues/522)) ([9acf581](https://github.com/bamiyanapp/karuta/commit/9acf5811bda7429d5ba358c79842154301f9206c)), closes [#500](https://github.com/bamiyanapp/karuta/issues/500)

# [1.33.0](https://github.com/bamiyanapp/karuta/compare/v1.32.0...v1.33.0) (2026-07-16)


### Features

* **ui:** 参加者登録UIを確定モーダルから読み札画面の任意ボタンへ移動する ([#520](https://github.com/bamiyanapp/karuta/issues/520)) ([1b32b33](https://github.com/bamiyanapp/karuta/commit/1b32b33dcc9c68ac3e636723963ba7d9d99469e4)), closes [#518](https://github.com/bamiyanapp/karuta/issues/518)

# [1.32.0](https://github.com/bamiyanapp/karuta/compare/v1.31.0...v1.32.0) (2026-07-16)


### Features

* **content:** 新規カテゴリ「法則と効果かるた」を追加する ([#516](https://github.com/bamiyanapp/karuta/issues/516)) ([ee39388](https://github.com/bamiyanapp/karuta/commit/ee393880a67a32cc6966b7339863f429bea4579d))

# [1.31.0](https://github.com/bamiyanapp/karuta/compare/v1.30.2...v1.31.0) (2026-07-16)


### Features

* **quiz-room:** 早押し機能を追加する ([#511](https://github.com/bamiyanapp/karuta/issues/511)) ([863812a](https://github.com/bamiyanapp/karuta/commit/863812a19ed1c5f408c095af0cf0582949b81493))

## [1.30.2](https://github.com/bamiyanapp/karuta/compare/v1.30.1...v1.30.2) (2026-07-16)


### Bug Fixes

* **quiz-room:** 参加者側の「音声を有効にする」ボタンを廃止し、自動再生の解錠で対応する ([#508](https://github.com/bamiyanapp/karuta/issues/508)) ([a0cd206](https://github.com/bamiyanapp/karuta/commit/a0cd206b270d125f1c1781f84ade834badef3c23))

## [1.30.1](https://github.com/bamiyanapp/karuta/compare/v1.30.0...v1.30.1) (2026-07-16)


### Bug Fixes

* **quiz-room:** 管理者の設定変更が読み上げ中の音声配信とズレる競合状態を修正する ([#506](https://github.com/bamiyanapp/karuta/issues/506)) ([f0022f8](https://github.com/bamiyanapp/karuta/commit/f0022f8855dcca9ba614442a293ac701d44440c8))

# [1.30.0](https://github.com/bamiyanapp/karuta/compare/v1.29.0...v1.30.0) (2026-07-16)


### Features

* **quiz-room:** 参加者側の音声を常時オンにし、管理者の読み上げ設定に合わせる ([#504](https://github.com/bamiyanapp/karuta/issues/504)) ([866150e](https://github.com/bamiyanapp/karuta/commit/866150ecdbf067ae33d72071168b4c3aa95fe4ac))

# [1.29.0](https://github.com/bamiyanapp/karuta/compare/v1.28.0...v1.29.0) (2026-07-16)


### Features

* **quiz-room:** 参加者側でも読み上げ音声を再生できるようにする ([#495](https://github.com/bamiyanapp/karuta/issues/495)) ([dcfd304](https://github.com/bamiyanapp/karuta/commit/dcfd304e5dae0aaa5a0f5899cd75e825b539329a))

# [1.28.0](https://github.com/bamiyanapp/karuta/compare/v1.27.1...v1.28.0) (2026-07-16)


### Features

* **quiz-room:** トップページに開設中のクイズ大会ルーム一覧を表示する ([#493](https://github.com/bamiyanapp/karuta/issues/493)) ([8e6332b](https://github.com/bamiyanapp/karuta/commit/8e6332b2b7279ff75a7db619f2214781300f8719))

## [1.27.1](https://github.com/bamiyanapp/karuta/compare/v1.27.0...v1.27.1) (2026-07-16)


### Bug Fixes

* **quiz-room:** 参加者モードに「戻る」ボタンを追加する ([#491](https://github.com/bamiyanapp/karuta/issues/491)) ([015e986](https://github.com/bamiyanapp/karuta/commit/015e986bdd8fb8a8ba2729d27283a9c0641a9699))

# [1.27.0](https://github.com/bamiyanapp/karuta/compare/v1.26.2...v1.27.0) (2026-07-16)


### Features

* **e2e:** Playwright E2Eテストを導入し、CIで有効化する ([#487](https://github.com/bamiyanapp/karuta/issues/487)) ([6c668b8](https://github.com/bamiyanapp/karuta/commit/6c668b8edd046844d49998dbfb875a4cbf3cc1f6)), closes [#483](https://github.com/bamiyanapp/karuta/issues/483)

## [1.26.2](https://github.com/bamiyanapp/karuta/compare/v1.26.1...v1.26.2) (2026-07-16)


### Bug Fixes

* **quiz-room:** 参加者側の自己修復ポーリングと動線の見直し ([#485](https://github.com/bamiyanapp/karuta/issues/485)) ([7a61dfe](https://github.com/bamiyanapp/karuta/commit/7a61dfe2a843c74f085bd7e592e9cb2a95f47e38)), closes [#483](https://github.com/bamiyanapp/karuta/issues/483)

## [1.26.1](https://github.com/bamiyanapp/karuta/compare/v1.26.0...v1.26.1) (2026-07-16)


### Bug Fixes

* **quiz-room:** 接続確立前後のbroadcastStateが失われないようにする ([#483](https://github.com/bamiyanapp/karuta/issues/483)) ([b567386](https://github.com/bamiyanapp/karuta/commit/b5673865d519988fa20e621b55cb61b1ff593190))

# [1.26.0](https://github.com/bamiyanapp/karuta/compare/v1.25.1...v1.26.0) (2026-07-16)


### Features

* **quiz-room:** 通常のゲーム画面を流用し、招待URL・コピー機能を追加する ([#481](https://github.com/bamiyanapp/karuta/issues/481)) ([a174046](https://github.com/bamiyanapp/karuta/commit/a174046ccf4f512f2b508b1234a9fa1e097b8e0c))

## [1.25.1](https://github.com/bamiyanapp/karuta/compare/v1.25.0...v1.25.1) (2026-07-16)


### Bug Fixes

* **frontend:** クイズ大会モードのWebSocketエンドポイントを設定する ([#479](https://github.com/bamiyanapp/karuta/issues/479)) ([d4295bc](https://github.com/bamiyanapp/karuta/commit/d4295bc318c1a3efee5b66f7e283b45d214031f7))

# [1.25.0](https://github.com/bamiyanapp/karuta/compare/v1.24.0...v1.25.0) (2026-07-16)


### Features

* クイズ大会モード（最小構成）を追加する ([#477](https://github.com/bamiyanapp/karuta/issues/477)) ([ed95417](https://github.com/bamiyanapp/karuta/commit/ed9541796ae3058a7eb58763df7ff0a4f2764088))

# [1.24.0](https://github.com/bamiyanapp/karuta/compare/v1.23.2...v1.24.0) (2026-07-16)


### Features

* **voice:** 試験的な音声認識機能を撤去する ([#475](https://github.com/bamiyanapp/karuta/issues/475)) ([ae5142b](https://github.com/bamiyanapp/karuta/commit/ae5142b1cc6a362ca9f3f81d9b0a59e6d1a456f7))

## [1.23.2](https://github.com/bamiyanapp/karuta/compare/v1.23.1...v1.23.2) (2026-07-15)


### Bug Fixes

* **backend:** CloudFormationの循環依存でbackendデプロイが失敗するのを修正する ([#465](https://github.com/bamiyanapp/karuta/issues/465)) ([2b6ed07](https://github.com/bamiyanapp/karuta/commit/2b6ed073a46ab3b2e201f796c9946050a01443e3)), closes [#463](https://github.com/bamiyanapp/karuta/issues/463)

## [1.23.1](https://github.com/bamiyanapp/karuta/compare/v1.23.0...v1.23.1) (2026-07-14)


### Bug Fixes

* **deps:** update dependency puppeteer-core to v25 ([#463](https://github.com/bamiyanapp/karuta/issues/463)) ([8f12bdb](https://github.com/bamiyanapp/karuta/commit/8f12bdb258165a1b848cdf144fe65ab6e9b5104b))

# [1.23.0](https://github.com/bamiyanapp/karuta/compare/v1.22.9...v1.23.0) (2026-07-14)


### Features

* 絵札PDF生成をバックエンド（ヘッドレスChromium）に移行する ([#458](https://github.com/bamiyanapp/karuta/issues/458)) ([7e5fa4e](https://github.com/bamiyanapp/karuta/commit/7e5fa4e47efd30a207353996ade74e0ac9c60889))

## [1.22.9](https://github.com/bamiyanapp/karuta/compare/v1.22.8...v1.22.9) (2026-07-14)


### Bug Fixes

* **frontend:** 両面印刷時に裏面が表面と左右反転した位置になるようにする ([#455](https://github.com/bamiyanapp/karuta/issues/455)) ([2440366](https://github.com/bamiyanapp/karuta/commit/2440366e1e65081f2c58d2fefaa4b79be493fbd8))

## [1.22.8](https://github.com/bamiyanapp/karuta/compare/v1.22.7...v1.22.8) (2026-07-14)


### Bug Fixes

* **frontend:** 絵札の種別カラーを表裏・枠線を含めて統一する ([#453](https://github.com/bamiyanapp/karuta/issues/453)) ([7053828](https://github.com/bamiyanapp/karuta/commit/7053828dc257ca00c73366613ccea6d47ebcecbe)), closes [#e44d26](https://github.com/bamiyanapp/karuta/issues/e44d26)

## [1.22.7](https://github.com/bamiyanapp/karuta/compare/v1.22.6...v1.22.7) (2026-07-13)


### Bug Fixes

* **frontend:** スマートフォンでは絵札の印刷ボタンを表示しないようにする ([#449](https://github.com/bamiyanapp/karuta/issues/449)) ([2c3dbc3](https://github.com/bamiyanapp/karuta/commit/2c3dbc36dc1a49a4bed88102afda348dec84b54f))

## [1.22.6](https://github.com/bamiyanapp/karuta/compare/v1.22.5...v1.22.6) (2026-07-13)


### Bug Fixes

* **frontend:** 印刷ボタンで1ページ目しか印刷されない不具合と、PDF出力エラーの再発を修正する ([#447](https://github.com/bamiyanapp/karuta/issues/447)) ([6adc852](https://github.com/bamiyanapp/karuta/commit/6adc852978c7baee3a4c4ec830a1273c0e94820f)), closes [#442](https://github.com/bamiyanapp/karuta/issues/442) [#443](https://github.com/bamiyanapp/karuta/issues/443) [#442](https://github.com/bamiyanapp/karuta/issues/442) [#443](https://github.com/bamiyanapp/karuta/issues/443)

## [1.22.5](https://github.com/bamiyanapp/karuta/compare/v1.22.4...v1.22.5) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札裏面の種別バッジの枠線を柄の色に統一する ([#439](https://github.com/bamiyanapp/karuta/issues/439)) ([efed10c](https://github.com/bamiyanapp/karuta/commit/efed10c5c6c71578275983eb1189024a4ed2c855))

## [1.22.4](https://github.com/bamiyanapp/karuta/compare/v1.22.3...v1.22.4) (2026-07-13)


### Bug Fixes

* **frontend:** 複数種別選択時に絵札裏面の柄が重複しないようにする ([#437](https://github.com/bamiyanapp/karuta/issues/437)) ([687636b](https://github.com/bamiyanapp/karuta/commit/687636b60b378d5b7753fa7b818116cfb2ef183a))

## [1.22.3](https://github.com/bamiyanapp/karuta/compare/v1.22.2...v1.22.3) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札表面の読み札テキストが単語の途中で改行されるのを防ぐ ([#435](https://github.com/bamiyanapp/karuta/issues/435)) ([59894cd](https://github.com/bamiyanapp/karuta/commit/59894cdd143a0575d6ca94682aa7d1c5ae36bd8d))

## [1.22.2](https://github.com/bamiyanapp/karuta/compare/v1.22.1...v1.22.2) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札裏面のレベル数値をさらに下へ・フォントを大きくする ([#433](https://github.com/bamiyanapp/karuta/issues/433)) ([c3f0764](https://github.com/bamiyanapp/karuta/commit/c3f07646486cd081a6dae2444559c9128075f904))

## [1.22.1](https://github.com/bamiyanapp/karuta/compare/v1.22.0...v1.22.1) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札裏面のレベル数値をメダルの円中央寄りに大きく表示する ([#431](https://github.com/bamiyanapp/karuta/issues/431)) ([3e993b0](https://github.com/bamiyanapp/karuta/commit/3e993b0450a47afe902313d5ac1e8babf088142c))

# [1.22.0](https://github.com/bamiyanapp/karuta/compare/v1.21.0...v1.22.0) (2026-07-13)


### Features

* **frontend:** 絵札裏面のレベルバッジを🏅絵文字＋オーバーラップ数値表示に変更する ([#429](https://github.com/bamiyanapp/karuta/issues/429)) ([4bbfaa1](https://github.com/bamiyanapp/karuta/commit/4bbfaa11bfc1159d51f41baad5b0e4ffea484970))

# [1.21.0](https://github.com/bamiyanapp/karuta/compare/v1.20.8...v1.21.0) (2026-07-13)


### Features

* **frontend:** 絵札裏面のレベルバッジをコイン風デザインに変更する ([#427](https://github.com/bamiyanapp/karuta/issues/427)) ([a920774](https://github.com/bamiyanapp/karuta/commit/a9207742faea088aba936aa875db740dc6088f5d))

## [1.20.8](https://github.com/bamiyanapp/karuta/compare/v1.20.7...v1.20.8) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札印刷画面の画面プレビュー縮小をzoomからtransform: scale()方式に変更する ([#423](https://github.com/bamiyanapp/karuta/issues/423)) ([e65a373](https://github.com/bamiyanapp/karuta/commit/e65a37348f9c69bc3ff86e7b3409d837568dc4ec)), closes [#414](https://github.com/bamiyanapp/karuta/issues/414) [#416](https://github.com/bamiyanapp/karuta/issues/416)

## [1.20.7](https://github.com/bamiyanapp/karuta/compare/v1.20.6...v1.20.7) (2026-07-13)


### Bug Fixes

* **frontend:** 絵札印刷画面の文字サイズをpx指定にし、画面プレビューの縮小に確実に追従させる ([#421](https://github.com/bamiyanapp/karuta/issues/421)) ([8ac7b69](https://github.com/bamiyanapp/karuta/commit/8ac7b69619c4f47b1f74fce7ebb0aff84e74e90c))

## [1.20.6](https://github.com/bamiyanapp/karuta/compare/v1.20.5...v1.20.6) (2026-07-13)


### Bug Fixes

* **frontend:** ゲーム画面の読み札で、かな丸・レベル表示の文字サイズも画面幅に応じて縮小する ([#419](https://github.com/bamiyanapp/karuta/issues/419)) ([7f02a58](https://github.com/bamiyanapp/karuta/commit/7f02a58849a4b75da32ddef1307ba98c4959f5be))

## [1.20.5](https://github.com/bamiyanapp/karuta/compare/v1.20.4...v1.20.5) (2026-07-13)


### Bug Fixes

* **frontend:** スマートフォンでの文字自動拡大を無効化する ([#416](https://github.com/bamiyanapp/karuta/issues/416)) ([2bb24c7](https://github.com/bamiyanapp/karuta/commit/2bb24c785d7ad3d319cfebf91cbb240cb9c9b74b))

## [1.20.4](https://github.com/bamiyanapp/karuta/compare/v1.20.3...v1.20.4) (2026-07-12)


### Bug Fixes

* **frontend:** 絵札印刷画面の画面プレビュー（表面）の文字サイズを抑える ([#414](https://github.com/bamiyanapp/karuta/issues/414)) ([7ff6c1e](https://github.com/bamiyanapp/karuta/commit/7ff6c1e6a3fc8f9f4870be9948b636aa80de95e7))

## [1.20.3](https://github.com/bamiyanapp/karuta/compare/v1.20.2...v1.20.3) (2026-07-12)


### Bug Fixes

* **backend:** 「モダンソフトウェア開発かるた」を「モダン開発かるた」に短縮する ([#412](https://github.com/bamiyanapp/karuta/issues/412)) ([0c50c30](https://github.com/bamiyanapp/karuta/commit/0c50c30e46a93ccdafdf9f31066a8a1cbda220d6))

## [1.20.2](https://github.com/bamiyanapp/karuta/compare/v1.20.1...v1.20.2) (2026-07-12)


### Bug Fixes

* **frontend:** 裏面の柄と外枠の間の隙間をなくす ([#410](https://github.com/bamiyanapp/karuta/issues/410)) ([a8f2da0](https://github.com/bamiyanapp/karuta/commit/a8f2da0bc300109fea46c0ec7cf3bae00b891795))

## [1.20.1](https://github.com/bamiyanapp/karuta/compare/v1.20.0...v1.20.1) (2026-07-12)


### Bug Fixes

* **frontend:** 裏面の和柄をPDFキャプチャ対応の画像方式に変更し、種別単位のランダム選択・二重枠線を修正する ([#408](https://github.com/bamiyanapp/karuta/issues/408)) ([e5b89d3](https://github.com/bamiyanapp/karuta/commit/e5b89d31687b397d9d083632ab557d7af1ea662b))

# [1.20.0](https://github.com/bamiyanapp/karuta/compare/v1.19.0...v1.20.0) (2026-07-12)


### Features

* **frontend:** 絵札裏面の和柄を5種のランダム柄に差し替え、フォントを一回り小さくする ([#406](https://github.com/bamiyanapp/karuta/issues/406)) ([ca47b1e](https://github.com/bamiyanapp/karuta/commit/ca47b1e48f402106f78a2d357784d4220231e3d6))

# [1.19.0](https://github.com/bamiyanapp/karuta/compare/v1.18.5...v1.19.0) (2026-07-12)


### Features

* **frontend:** 絵札裏面に和柄背景とメダル風レベルバッジを追加する ([#404](https://github.com/bamiyanapp/karuta/issues/404)) ([e5ccf84](https://github.com/bamiyanapp/karuta/commit/e5ccf84d11ff6830c50e61519cbfc61cd7c234b8))

## [1.18.5](https://github.com/bamiyanapp/karuta/compare/v1.18.4...v1.18.5) (2026-07-12)


### Bug Fixes

* **frontend:** 絵札PDF表面のかるた種別の文字色を黒にする ([#402](https://github.com/bamiyanapp/karuta/issues/402)) ([33243e9](https://github.com/bamiyanapp/karuta/commit/33243e9733f8517a54f796abfef61ee7eed21c65))

## [1.18.4](https://github.com/bamiyanapp/karuta/compare/v1.18.3...v1.18.4) (2026-07-12)


### Bug Fixes

* 絵札PDFダウンロードにかるた種別を表示し、Renovate PRのstale化を防ぐ ([#400](https://github.com/bamiyanapp/karuta/issues/400)) ([663eb24](https://github.com/bamiyanapp/karuta/commit/663eb24edd8c1b96494a5a4027b8667c2d965b84)), closes [#300](https://github.com/bamiyanapp/karuta/issues/300) [#303](https://github.com/bamiyanapp/karuta/issues/303) [#313](https://github.com/bamiyanapp/karuta/issues/313) [#318](https://github.com/bamiyanapp/karuta/issues/318) [#319](https://github.com/bamiyanapp/karuta/issues/319) [#322](https://github.com/bamiyanapp/karuta/issues/322) [#345](https://github.com/bamiyanapp/karuta/issues/345)

## [1.18.3](https://github.com/bamiyanapp/karuta/compare/v1.18.2...v1.18.3) (2026-07-12)


### Bug Fixes

* **cd:** dev-standards参照をタグ固定([@v1](https://github.com/v1).0.0)に変更する ([#395](https://github.com/bamiyanapp/karuta/issues/395)) ([8053116](https://github.com/bamiyanapp/karuta/commit/805311638ad3d796e9d81dc21d5ccb3907a5e1a5))

## [1.18.2](https://github.com/bamiyanapp/karuta/compare/v1.18.1...v1.18.2) (2026-07-11)


### Bug Fixes

* **frontend:** PDFダウンロード時に文字サイズが崩れる不具合を修正する ([#393](https://github.com/bamiyanapp/karuta/issues/393)) ([c2bf9ef](https://github.com/bamiyanapp/karuta/commit/c2bf9efc59769a237356c600de12a62a5b650ab5)), closes [#392](https://github.com/bamiyanapp/karuta/issues/392)

## [1.18.1](https://github.com/bamiyanapp/karuta/compare/v1.18.0...v1.18.1) (2026-07-11)


### Bug Fixes

* **frontend:** 絵札印刷プレビューが狭い画面で左側フレームアウトする問題を修正する ([#389](https://github.com/bamiyanapp/karuta/issues/389)) ([4aa45d6](https://github.com/bamiyanapp/karuta/commit/4aa45d6c3d77310d0a2844e4087bc3e177e6315b)), closes [#387](https://github.com/bamiyanapp/karuta/issues/387)

# [1.18.0](https://github.com/bamiyanapp/karuta/compare/v1.17.4...v1.18.0) (2026-07-11)


### Features

* **voice:** 音声認識で回答を判定する機能を追加する ([#386](https://github.com/bamiyanapp/karuta/issues/386)) ([e2bb53b](https://github.com/bamiyanapp/karuta/commit/e2bb53b19c910a9d29919918ef3e5b506ba8fe78)), closes [#382](https://github.com/bamiyanapp/karuta/issues/382)

## [1.17.4](https://github.com/bamiyanapp/karuta/compare/v1.17.3...v1.17.4) (2026-07-11)


### Bug Fixes

* **backend:** Renovateが再度serverlessをv4へ更新しないようにする ([#379](https://github.com/bamiyanapp/karuta/issues/379)) ([5f77862](https://github.com/bamiyanapp/karuta/commit/5f778627e8060f29f39c2a0e043692bd95d1a786)), closes [#378](https://github.com/bamiyanapp/karuta/issues/378)

## [1.17.3](https://github.com/bamiyanapp/karuta/compare/v1.17.2...v1.17.3) (2026-07-11)


### Bug Fixes

* **backend:** serverlessパッケージ自体をサインイン不要なv3系に固定する ([#376](https://github.com/bamiyanapp/karuta/issues/376)) ([c34f877](https://github.com/bamiyanapp/karuta/commit/c34f877a2e829345004ca7dbeb619ccf20e521d7)), closes [#371](https://github.com/bamiyanapp/karuta/issues/371)

## [1.17.2](https://github.com/bamiyanapp/karuta/compare/v1.17.1...v1.17.2) (2026-07-11)


### Bug Fixes

* **backend:** frameworkVersionの指定形式をバージョン解決エラーから修正する ([#374](https://github.com/bamiyanapp/karuta/issues/374)) ([ac0c7ae](https://github.com/bamiyanapp/karuta/commit/ac0c7ae47bbef96f37170ae671ab446b005290f5))

## [1.17.1](https://github.com/bamiyanapp/karuta/compare/v1.17.0...v1.17.1) (2026-07-11)


### Bug Fixes

* **backend:** Serverless FrameworkをCIでサインイン不要なv3系に固定する ([#371](https://github.com/bamiyanapp/karuta/issues/371)) ([a4fa721](https://github.com/bamiyanapp/karuta/commit/a4fa721dbddef8c31554d8f16ed3a31160f95563))

# [1.17.0](https://github.com/bamiyanapp/karuta/compare/v1.16.0...v1.17.0) (2026-07-11)


### Features

* **print:** 絵札印刷画面に裏面印刷を追加する ([#370](https://github.com/bamiyanapp/karuta/issues/370)) ([57010e6](https://github.com/bamiyanapp/karuta/commit/57010e61d4f4a0ba31a2605e790cc69da60b1f71))

# [1.16.0](https://github.com/bamiyanapp/karuta/compare/v1.15.0...v1.16.0) (2026-07-11)


### Features

* **print:** 絵札の文字サイズをさらに拡大する ([#367](https://github.com/bamiyanapp/karuta/issues/367)) ([02afa1a](https://github.com/bamiyanapp/karuta/commit/02afa1a0c91446413e35e5bd5b0ec61810343a08))

# [1.15.0](https://github.com/bamiyanapp/karuta/compare/v1.14.0...v1.15.0) (2026-07-11)


### Features

* **print:** 用紙案内にインクジェット用品番を追記する ([#366](https://github.com/bamiyanapp/karuta/issues/366)) ([347a7ad](https://github.com/bamiyanapp/karuta/commit/347a7ad9d7f2fbe780948094e370ada7c776ca84))

# [1.14.0](https://github.com/bamiyanapp/karuta/compare/v1.13.0...v1.14.0) (2026-07-11)


### Bug Fixes

* **all-phrases:** 種別フィルタも表と一緒にスクロールさせヘッダのみ固定 ([#170](https://github.com/bamiyanapp/karuta/issues/170)) ([093a1df](https://github.com/bamiyanapp/karuta/commit/093a1df279990a31cc782550b8547d3c15b385c5))
* **app:** record-time送信失敗時にエラーハンドリングを追加 ([#224](https://github.com/bamiyanapp/karuta/issues/224)) ([a897469](https://github.com/bamiyanapp/karuta/commit/a89746963b8d0aa663d919a6157aabf13bed474c))
* **backend:** かるた札のかな表記を修正 ([#150](https://github.com/bamiyanapp/karuta/issues/150)) ([e95a97a](https://github.com/bamiyanapp/karuta/commit/e95a97a4f2b7133318118cfff5557a6e02f09037))
* **backend:** 読み札変更時にPolly音声キャッシュを自動再生成する ([#156](https://github.com/bamiyanapp/karuta/issues/156)) ([31dec24](https://github.com/bamiyanapp/karuta/commit/31dec2422c8f668a5fbb3c7476871de4f71ed796))
* **cd:** changelog変換のsubmodule依存解消 ([#286](https://github.com/bamiyanapp/karuta/issues/286)) ([652fe6c](https://github.com/bamiyanapp/karuta/commit/652fe6c052982209eb9a76c392cd5e2a2203f0f0))
* **cd:** semantic-release関連inputをci.ymlからcd.ymlへ移す ([#353](https://github.com/bamiyanapp/karuta/issues/353)) ([6f4da56](https://github.com/bamiyanapp/karuta/commit/6f4da56e35af2f169ceb916117724425fe1bfc8e))
* **ci:** CDジョブの冗長ステップを削減しリリース競合を解消 ([#160](https://github.com/bamiyanapp/karuta/issues/160)) ([3a292f2](https://github.com/bamiyanapp/karuta/commit/3a292f2976400521297a6ddd4014d236de9df114)), closes [#157](https://github.com/bamiyanapp/karuta/issues/157) [#157](https://github.com/bamiyanapp/karuta/issues/157)
* **ci:** releaseブランチへのpushでCIジョブを起動しないように変更 ([#158](https://github.com/bamiyanapp/karuta/issues/158)) ([409e78d](https://github.com/bamiyanapp/karuta/commit/409e78ddc69c8828fdb865e0315cc9da451baeee))
* **ci:** releaseブランチ同期とバージョン自動リリースの不具合を修正 ([#157](https://github.com/bamiyanapp/karuta/issues/157)) ([fea6cd0](https://github.com/bamiyanapp/karuta/commit/fea6cd04fb4d6a68e6de26c7ca8b0cf01dc1f0bf)), closes [#130](https://github.com/bamiyanapp/karuta/issues/130)
* **ci:** release同期時の無駄なCI再実行と無条件デプロイを解消 ([#272](https://github.com/bamiyanapp/karuta/issues/272)) ([97c76c0](https://github.com/bamiyanapp/karuta/commit/97c76c0e881fb78a6bb46ff181e39505e2a04c6e))
* **ci:** sync-releaseジョブのchangelog.jsonマージコンフリクトを解消 ([#211](https://github.com/bamiyanapp/karuta/issues/211)) ([38bd921](https://github.com/bamiyanapp/karuta/commit/38bd9211855d6f5965d89a09df6888b1a57cf3b2))
* **deploy:** LambdaランタイムをEOL間近のnodejs18.xからnodejs20.xへ更新 ([#255](https://github.com/bamiyanapp/karuta/issues/255)) ([1703855](https://github.com/bamiyanapp/karuta/commit/1703855b915ecd2568c1db120c53d29c61660a7c))
* **deps:** update dependency csv-parse to v7 ([#323](https://github.com/bamiyanapp/karuta/issues/323)) ([28552dc](https://github.com/bamiyanapp/karuta/commit/28552dcef949a1169cf9a4fe9d08323b910d4f4c))
* **efuda:** 選択が1種別のみでも絵札印刷画面に種別名を表示 ([#179](https://github.com/bamiyanapp/karuta/issues/179)) ([b141ab5](https://github.com/bamiyanapp/karuta/commit/b141ab552a36759014ae3896706685d0f6d14648))
* **frontend:** frontend-testの慢性的なタイムアウトFlakinessを緩和 ([#268](https://github.com/bamiyanapp/karuta/issues/268)) ([3c02c8c](https://github.com/bamiyanapp/karuta/commit/3c02c8c0128b51e84d2fa5a125622bb42fd64e99)), closes [#264](https://github.com/bamiyanapp/karuta/issues/264)
* **frontend:** 低優先度issue5件をまとめて解消 ([#331](https://github.com/bamiyanapp/karuta/issues/331)) ([ca389f6](https://github.com/bamiyanapp/karuta/commit/ca389f69992553bfd1a675b02b5b2ca6ec10ad02))
* **frontend:** 停止操作後にisReadingが固定され読み上げ不能になる不具合を修正 ([#270](https://github.com/bamiyanapp/karuta/issues/270)) ([0fb6c47](https://github.com/bamiyanapp/karuta/commit/0fb6c47cea038998888a82f0c71a3482ca3f581c))
* **frontend:** 絵札印刷カードの角丸を拡大し内側の角も丸くする ([#149](https://github.com/bamiyanapp/karuta/issues/149)) ([297ae14](https://github.com/bamiyanapp/karuta/commit/297ae143ba6ece910094b7bb75aa17628b0c66d2))
* **frontend:** 絵札印刷のページ詰めとテストかるた削除 ([#148](https://github.com/bamiyanapp/karuta/issues/148)) ([5b6f584](https://github.com/bamiyanapp/karuta/commit/5b6f584c9b6b7b631234c6ed16df63bd9173d10f))
* **frontend:** 絵札印刷の用紙寸法を実測値に修正 ([#142](https://github.com/bamiyanapp/karuta/issues/142)) ([0397fab](https://github.com/bamiyanapp/karuta/commit/0397fab7113df7a3e990457bc101286fbbb813ec))
* **frontend:** 読み札カードのiOS Safariでの下端見切れを修正 ([#181](https://github.com/bamiyanapp/karuta/issues/181)) ([108c6cd](https://github.com/bamiyanapp/karuta/commit/108c6cde671d654f370b0eb1133eb9e73ae61864))
* gitぴんちかるたに変更 ([#152](https://github.com/bamiyanapp/karuta/issues/152)) ([ac2f82a](https://github.com/bamiyanapp/karuta/commit/ac2f82af8faadf7b9cf19f1c4abbcbf571bd1840))
* **handler:** CORSをフロントエンドオリジンに制限しコメント長を検証 ([#209](https://github.com/bamiyanapp/karuta/issues/209)) ([7677335](https://github.com/bamiyanapp/karuta/commit/7677335bf7d74eb9c2a67d98c39f7994753e3e63)), closes [#184](https://github.com/bamiyanapp/karuta/issues/184)
* **handler:** PollyキャッシュテーブルにTTLを追加し無限増加を防止 ([#228](https://github.com/bamiyanapp/karuta/issues/228)) ([28fb82c](https://github.com/bamiyanapp/karuta/commit/28fb82c8daba27652a4e2a0b6030e30a67dee362))
* **handler:** recordTimeの読み書きを非アトミックな平均計算からADD加算方式に修正 ([#226](https://github.com/bamiyanapp/karuta/issues/226)) ([944bcb6](https://github.com/bamiyanapp/karuta/commit/944bcb6373c4a239f1387b3ba88a0542d0f64ad8))
* **handler:** 読み札本文のSSML未エスケープとspeechRateの検証不足を修正 ([#208](https://github.com/bamiyanapp/karuta/issues/208)) ([8593858](https://github.com/bamiyanapp/karuta/commit/85938582bda2a99649fd3052f71a9d7077d70309)), closes [#183](https://github.com/bamiyanapp/karuta/issues/183)
* JavaとHTTPのかるたを大ピンチ仕様に修正 ([#155](https://github.com/bamiyanapp/karuta/issues/155)) ([6877e5f](https://github.com/bamiyanapp/karuta/commit/6877e5f263dfa1fd1aff95ee5158507df41fbf60)), closes [#152](https://github.com/bamiyanapp/karuta/issues/152)
* **phrases:** 大ピンチずかんの読み札表現を著作権配慮で変更 ([#182](https://github.com/bamiyanapp/karuta/issues/182)) ([3a3d7f9](https://github.com/bamiyanapp/karuta/commit/3a3d7f95ff2f934a917c6269f2c4886129bd897f))
* **phrases:** 百人一首の下の句をanswerに設定 ([#174](https://github.com/bamiyanapp/karuta/issues/174)) ([d78960c](https://github.com/bamiyanapp/karuta/commit/d78960ca35e28d1c8c96543c24625fc1fe2f7894))
* **print:** 絵札印刷カードの文字色を黒固定にする ([#337](https://github.com/bamiyanapp/karuta/issues/337)) ([e576741](https://github.com/bamiyanapp/karuta/commit/e5767411f03b78679abe2b9aa242fbc7753455b9)), closes [#000](https://github.com/bamiyanapp/karuta/issues/000) [#000](https://github.com/bamiyanapp/karuta/issues/000) [#000](https://github.com/bamiyanapp/karuta/issues/000)
* **reading:** リピート再生で読み上げ計測の開始点がリセットされる不具合を修正 ([#206](https://github.com/bamiyanapp/karuta/issues/206)) ([c3701a5](https://github.com/bamiyanapp/karuta/commit/c3701a535b30ac0f2210ac07dbff459aabadd9a7)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132) [#131](https://github.com/bamiyanapp/karuta/issues/131)
* **record-time:** 読み上げ経過時間の異常値が統計を汚染しないよう上限チェックを追加 ([#207](https://github.com/bamiyanapp/karuta/issues/207)) ([6afc7b3](https://github.com/bamiyanapp/karuta/commit/6afc7b3e63db4f555ba02232e343e68023d5f6d1)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132)
* settings更新 ([#164](https://github.com/bamiyanapp/karuta/issues/164)) ([f2932a2](https://github.com/bamiyanapp/karuta/commit/f2932a23ae34e0062e5add82f3d4e253327ca60a))
* update cd.yml ([#138](https://github.com/bamiyanapp/karuta/issues/138)) ([5e37f6c](https://github.com/bamiyanapp/karuta/commit/5e37f6cd98d36671777005356fe232fe1c53df7a))
* update phrases.csv ([#135](https://github.com/bamiyanapp/karuta/issues/135)) ([72af825](https://github.com/bamiyanapp/karuta/commit/72af825a59977e8b9c169d2dd1d5d46d0d678806))
* オリジナルかるたは所持確認を不要にする ([899b8c3](https://github.com/bamiyanapp/karuta/commit/899b8c30319e21898df6d89d712e5000042f6629))
* バージョン重複エラーの対応 ([#136](https://github.com/bamiyanapp/karuta/issues/136)) ([761614e](https://github.com/bamiyanapp/karuta/commit/761614e04de7860a8977dc69a92c04dd972433a6))
* 低優先度バグ3件（[#191](https://github.com/bamiyanapp/karuta/issues/191), [#229](https://github.com/bamiyanapp/karuta/issues/229), [#230](https://github.com/bamiyanapp/karuta/issues/230)）を修正 ([#232](https://github.com/bamiyanapp/karuta/issues/232)) ([dab199e](https://github.com/bamiyanapp/karuta/commit/dab199ecb31546e203b2234e907451ec61f61cba))
* 空コミット ([#134](https://github.com/bamiyanapp/karuta/issues/134)) ([3aacb43](https://github.com/bamiyanapp/karuta/commit/3aacb43d57cb76dd9186e94d80adf30924fedbe8))
* 読み札の誤りを修正 ([#129](https://github.com/bamiyanapp/karuta/issues/129)) ([ce53f25](https://github.com/bamiyanapp/karuta/commit/ce53f2577ac836a88a4966aa2d3c6e010dceb273))


### Features

* **all-phrases:** 全札一覧にテキスト検索機能を追加する ([#340](https://github.com/bamiyanapp/karuta/issues/340)) ([5c6a779](https://github.com/bamiyanapp/karuta/commit/5c6a7792fdbf96f22b7b36ac521f96ef18b24788))
* **all-phrases:** 種別フィルタ追加とヘッダ固定表示 ([#168](https://github.com/bamiyanapp/karuta/issues/168)) ([bf3860d](https://github.com/bamiyanapp/karuta/commit/bf3860d2b5dcd4accd950e8ac734823250ff3aa3))
* **auto-advance:** 自動読み上げモード（ハンズフリー進行）を追加 ([#247](https://github.com/bamiyanapp/karuta/issues/247)) ([a2b0ee5](https://github.com/bamiyanapp/karuta/commit/a2b0ee565f35d40b22ebc72595acbcdc28ecd495))
* **backend:** おばけ・いろはかるたの答えデータを追加 ([#143](https://github.com/bamiyanapp/karuta/issues/143)) ([69cde86](https://github.com/bamiyanapp/karuta/commit/69cde8617d3665fe135cf1e805fc9775435921ee))
* **backend:** セキュリティ・Webアプリ・Windowsショートカットかるたを追加 ([#145](https://github.com/bamiyanapp/karuta/issues/145)) ([1ca8f1e](https://github.com/bamiyanapp/karuta/commit/1ca8f1e0cb6e9455bb5c01c00d5169e16a8ccb50))
* **category:** こども向け選択をワンタップで読み上げ画面へ遷移 ([#237](https://github.com/bamiyanapp/karuta/issues/237)) ([be53413](https://github.com/bamiyanapp/karuta/commit/be53413d91d9054c75080441611d95f19fae2dfa))
* **cd:** releaseジョブをdev-standardsのreusable workflowに置換 ([#282](https://github.com/bamiyanapp/karuta/issues/282)) ([d1a2f22](https://github.com/bamiyanapp/karuta/commit/d1a2f221fdeb90eb411f11aecb26b8714d9f5e2d))
* ci.ymlをdev-standardsのreusable workflow呼び出しに縮小 ([#280](https://github.com/bamiyanapp/karuta/issues/280)) ([1b4e0db](https://github.com/bamiyanapp/karuta/commit/1b4e0db4c04d732e3e3df9374f5cf99efa635eff))
* **ci:** CI自動マージを無効化し人手マージ運用に変更 ([b392dfc](https://github.com/bamiyanapp/karuta/commit/b392dfc6ad514784de4d7d73883785cf85773b5d))
* **ci:** マージ前バージョン更新方式への追従 ([#294](https://github.com/bamiyanapp/karuta/issues/294)) ([225e990](https://github.com/bamiyanapp/karuta/commit/225e990538908abde1d54541449b4aac6afeca73))
* **claude:** dev-standardsの残り9スキルをシンボリックリンクで同期 ([#330](https://github.com/bamiyanapp/karuta/issues/330)) ([644caec](https://github.com/bamiyanapp/karuta/commit/644caec74daa9b8bb3761429dedabea62e32b7f6))
* **detail:** 詳細画面にその札への既存の指摘一覧を表示する ([#341](https://github.com/bamiyanapp/karuta/issues/341)) ([7cfa188](https://github.com/bamiyanapp/karuta/commit/7cfa18864663e8fc60906f83814c329cb84bf0f0))
* **frontend:** PWAの更新検知とプロンプトUIの追加 ([#162](https://github.com/bamiyanapp/karuta/issues/162)) ([dd45840](https://github.com/bamiyanapp/karuta/commit/dd458402cb8051d104ac7f389ae69e2545e11dbc))
* **frontend:** かるた選択画面を複数選択対応に変更 ([#146](https://github.com/bamiyanapp/karuta/issues/146)) ([391bc1f](https://github.com/bamiyanapp/karuta/commit/391bc1f10df77e60ae01a8c9352f246fee3e9f88))
* **frontend:** 結果画面と全札一覧に答えを表示 ([#144](https://github.com/bamiyanapp/karuta/issues/144)) ([e7a202c](https://github.com/bamiyanapp/karuta/commit/e7a202c5c58bb1e6408689cd46314bf2214c9159))
* **frontend:** 絵札印刷の枠線を太く・角丸にし用紙情報にリンクを追加 ([#147](https://github.com/bamiyanapp/karuta/issues/147)) ([1c549e4](https://github.com/bamiyanapp/karuta/commit/1c549e45f120b56cd74ef3bea1d14c95f9a3d440))
* **frontend:** 絵札印刷画面を追加 ([#141](https://github.com/bamiyanapp/karuta/issues/141)) ([d4d09f8](https://github.com/bamiyanapp/karuta/commit/d4d09f8bfaa219d1a4656befd1e4595f2e9f65ee))
* **frontend:** 詳細・報告画面に答えを表示する ([#159](https://github.com/bamiyanapp/karuta/issues/159)) ([314cdf0](https://github.com/bamiyanapp/karuta/commit/314cdf011f65ae045f1984df8bd4c861c3cb25c2))
* **game:** ゲーム画面に残り札数・進捗表示を追加 ([#234](https://github.com/bamiyanapp/karuta/issues/234)) ([33618e1](https://github.com/bamiyanapp/karuta/commit/33618e137d18b316198472465098b7e4f5ad9760))
* **game:** ゲーム画面表示中はWake Lock APIで画面スリープを防止する ([#339](https://github.com/bamiyanapp/karuta/issues/339)) ([36a9875](https://github.com/bamiyanapp/karuta/commit/36a9875c9f9b5785a14381d84a97423851306158))
* **game:** こども向けモードの読み札表示を最適化 ([#239](https://github.com/bamiyanapp/karuta/issues/239)) ([59a47a0](https://github.com/bamiyanapp/karuta/commit/59a47a08f7e820ef68a2da5ef8f38285755aa492))
* **history:** 読み上げ履歴をsessionStorageに永続化 ([#241](https://github.com/bamiyanapp/karuta/issues/241)) ([e48a146](https://github.com/bamiyanapp/karuta/commit/e48a146182b752a10d3d24b8fa81e50f38ac8831))
* IT技術かるた7テーマを追加(HTTP/Linux/Git/SQL/AWS/Java/コードレビュー) ([#140](https://github.com/bamiyanapp/karuta/issues/140)) ([f213b98](https://github.com/bamiyanapp/karuta/commit/f213b9891d8181e230ec197e7b2fe618724a2af0))
* **karuta:** モダンソフトウェア開発かるたを項番2001から追加 ([#288](https://github.com/bamiyanapp/karuta/issues/288)) ([2e6a963](https://github.com/bamiyanapp/karuta/commit/2e6a963481a5488b5d89f52218155e437275bc14))
* **print:** 絵札の文字サイズをさらに拡大する ([#359](https://github.com/bamiyanapp/karuta/issues/359)) ([f41bbc2](https://github.com/bamiyanapp/karuta/commit/f41bbc205345749efc84a337de1af3b92bee3781))
* **print:** 絵札印刷画面にPDFダウンロード機能を追加する ([#343](https://github.com/bamiyanapp/karuta/issues/343)) ([1cdcc9f](https://github.com/bamiyanapp/karuta/commit/1cdcc9fd3db380eb5e207a918b8956e8494d2cdf))
* **pwa:** ホーム画面追加導線をSafari/Android向けに追加 ([#253](https://github.com/bamiyanapp/karuta/issues/253)) ([80c78e6](https://github.com/bamiyanapp/karuta/commit/80c78e6c84ca6bf5d20686f98c297e878ba32612))
* **reading:** 次の札の音声をプリフェッチして待ち時間を削減 ([#245](https://github.com/bamiyanapp/karuta/issues/245)) ([f80c86d](https://github.com/bamiyanapp/karuta/commit/f80c86d726b846cf83b48666fa7c4a095b306d50))
* **reading:** 複数種別選択時に読み上げ末尾でかるた種別を読み上げる ([#172](https://github.com/bamiyanapp/karuta/issues/172)) ([c15a729](https://github.com/bamiyanapp/karuta/commit/c15a729879b165e862ca25ac6001b3a5ca8edca4))
* **reading:** 読み上げ中に停止できる機能を追加 ([#243](https://github.com/bamiyanapp/karuta/issues/243)) ([2159ff0](https://github.com/bamiyanapp/karuta/commit/2159ff0d5a25545bf7caafd5471103c55a48f563))
* **result:** 読了時のリザルト画面にセッションサマリーと紙吹雪演出を追加 ([#249](https://github.com/bamiyanapp/karuta/issues/249)) ([ed6771c](https://github.com/bamiyanapp/karuta/commit/ed6771ce256ccc091e695e2606992552bc8793fa))
* **score:** プレイヤー別の取り札スコア記録機能を追加 ([#251](https://github.com/bamiyanapp/karuta/issues/251)) ([627c875](https://github.com/bamiyanapp/karuta/commit/627c875c4f81947375539425cda73478cda58449))
* **test:** phrases.csvデータ整合性・かな整合・レベルユニーク性テストの追加とCSVデータ修正 ([#166](https://github.com/bamiyanapp/karuta/issues/166)) ([bd566f1](https://github.com/bamiyanapp/karuta/commit/bd566f1bc1a011041060ae7454b12fe477afaac2))
* **ui:** OS設定に自動追従するダークモードを追加 ([#176](https://github.com/bamiyanapp/karuta/issues/176)) ([ba5f084](https://github.com/bamiyanapp/karuta/commit/ba5f08473a36d648671d87044f7fa1e0030d608e))
* **voice:** 読み上げボイスを選択できるようにする ([#342](https://github.com/bamiyanapp/karuta/issues/342)) ([0502b1d](https://github.com/bamiyanapp/karuta/commit/0502b1dda74a2882f37b21323b12638ec024318b))
* こども向け/エンジニア向けの区分選択機能を追加 ([#151](https://github.com/bamiyanapp/karuta/issues/151)) ([819475d](https://github.com/bamiyanapp/karuta/commit/819475da6b93c250aca8795fd4970d6d9383fcdb))
* 開発ルールをdev-standardsに共通化しsubmoduleで参照 ([#278](https://github.com/bamiyanapp/karuta/issues/278)) ([7457832](https://github.com/bamiyanapp/karuta/commit/745783203e484df27a3301d478d10aaf762acdb2))


### Reverts

* **ci:** CI自動マージ無効化を取り消し元の自動マージ運用に戻す ([#329](https://github.com/bamiyanapp/karuta/issues/329)) ([f1a371f](https://github.com/bamiyanapp/karuta/commit/f1a371f4b5937a7a8080e407eae9596761bf5a83))

# [1.14.0](https://github.com/bamiyanapp/karuta/compare/v1.13.0...v1.14.0) (2026-07-11)


### Bug Fixes

* **all-phrases:** 種別フィルタも表と一緒にスクロールさせヘッダのみ固定 ([#170](https://github.com/bamiyanapp/karuta/issues/170)) ([093a1df](https://github.com/bamiyanapp/karuta/commit/093a1df279990a31cc782550b8547d3c15b385c5))
* **app:** record-time送信失敗時にエラーハンドリングを追加 ([#224](https://github.com/bamiyanapp/karuta/issues/224)) ([a897469](https://github.com/bamiyanapp/karuta/commit/a89746963b8d0aa663d919a6157aabf13bed474c))
* **backend:** かるた札のかな表記を修正 ([#150](https://github.com/bamiyanapp/karuta/issues/150)) ([e95a97a](https://github.com/bamiyanapp/karuta/commit/e95a97a4f2b7133318118cfff5557a6e02f09037))
* **backend:** 読み札変更時にPolly音声キャッシュを自動再生成する ([#156](https://github.com/bamiyanapp/karuta/issues/156)) ([31dec24](https://github.com/bamiyanapp/karuta/commit/31dec2422c8f668a5fbb3c7476871de4f71ed796))
* **cd:** changelog変換のsubmodule依存解消 ([#286](https://github.com/bamiyanapp/karuta/issues/286)) ([652fe6c](https://github.com/bamiyanapp/karuta/commit/652fe6c052982209eb9a76c392cd5e2a2203f0f0))
* **cd:** semantic-release関連inputをci.ymlからcd.ymlへ移す ([#353](https://github.com/bamiyanapp/karuta/issues/353)) ([6f4da56](https://github.com/bamiyanapp/karuta/commit/6f4da56e35af2f169ceb916117724425fe1bfc8e))
* **ci:** CDジョブの冗長ステップを削減しリリース競合を解消 ([#160](https://github.com/bamiyanapp/karuta/issues/160)) ([3a292f2](https://github.com/bamiyanapp/karuta/commit/3a292f2976400521297a6ddd4014d236de9df114)), closes [#157](https://github.com/bamiyanapp/karuta/issues/157) [#157](https://github.com/bamiyanapp/karuta/issues/157)
* **ci:** releaseブランチへのpushでCIジョブを起動しないように変更 ([#158](https://github.com/bamiyanapp/karuta/issues/158)) ([409e78d](https://github.com/bamiyanapp/karuta/commit/409e78ddc69c8828fdb865e0315cc9da451baeee))
* **ci:** releaseブランチ同期とバージョン自動リリースの不具合を修正 ([#157](https://github.com/bamiyanapp/karuta/issues/157)) ([fea6cd0](https://github.com/bamiyanapp/karuta/commit/fea6cd04fb4d6a68e6de26c7ca8b0cf01dc1f0bf)), closes [#130](https://github.com/bamiyanapp/karuta/issues/130)
* **ci:** release同期時の無駄なCI再実行と無条件デプロイを解消 ([#272](https://github.com/bamiyanapp/karuta/issues/272)) ([97c76c0](https://github.com/bamiyanapp/karuta/commit/97c76c0e881fb78a6bb46ff181e39505e2a04c6e))
* **ci:** sync-releaseジョブのchangelog.jsonマージコンフリクトを解消 ([#211](https://github.com/bamiyanapp/karuta/issues/211)) ([38bd921](https://github.com/bamiyanapp/karuta/commit/38bd9211855d6f5965d89a09df6888b1a57cf3b2))
* **deploy:** LambdaランタイムをEOL間近のnodejs18.xからnodejs20.xへ更新 ([#255](https://github.com/bamiyanapp/karuta/issues/255)) ([1703855](https://github.com/bamiyanapp/karuta/commit/1703855b915ecd2568c1db120c53d29c61660a7c))
* **deps:** update dependency csv-parse to v7 ([#323](https://github.com/bamiyanapp/karuta/issues/323)) ([28552dc](https://github.com/bamiyanapp/karuta/commit/28552dcef949a1169cf9a4fe9d08323b910d4f4c))
* **efuda:** 選択が1種別のみでも絵札印刷画面に種別名を表示 ([#179](https://github.com/bamiyanapp/karuta/issues/179)) ([b141ab5](https://github.com/bamiyanapp/karuta/commit/b141ab552a36759014ae3896706685d0f6d14648))
* **frontend:** frontend-testの慢性的なタイムアウトFlakinessを緩和 ([#268](https://github.com/bamiyanapp/karuta/issues/268)) ([3c02c8c](https://github.com/bamiyanapp/karuta/commit/3c02c8c0128b51e84d2fa5a125622bb42fd64e99)), closes [#264](https://github.com/bamiyanapp/karuta/issues/264)
* **frontend:** 低優先度issue5件をまとめて解消 ([#331](https://github.com/bamiyanapp/karuta/issues/331)) ([ca389f6](https://github.com/bamiyanapp/karuta/commit/ca389f69992553bfd1a675b02b5b2ca6ec10ad02))
* **frontend:** 停止操作後にisReadingが固定され読み上げ不能になる不具合を修正 ([#270](https://github.com/bamiyanapp/karuta/issues/270)) ([0fb6c47](https://github.com/bamiyanapp/karuta/commit/0fb6c47cea038998888a82f0c71a3482ca3f581c))
* **frontend:** 絵札印刷カードの角丸を拡大し内側の角も丸くする ([#149](https://github.com/bamiyanapp/karuta/issues/149)) ([297ae14](https://github.com/bamiyanapp/karuta/commit/297ae143ba6ece910094b7bb75aa17628b0c66d2))
* **frontend:** 絵札印刷のページ詰めとテストかるた削除 ([#148](https://github.com/bamiyanapp/karuta/issues/148)) ([5b6f584](https://github.com/bamiyanapp/karuta/commit/5b6f584c9b6b7b631234c6ed16df63bd9173d10f))
* **frontend:** 絵札印刷の用紙寸法を実測値に修正 ([#142](https://github.com/bamiyanapp/karuta/issues/142)) ([0397fab](https://github.com/bamiyanapp/karuta/commit/0397fab7113df7a3e990457bc101286fbbb813ec))
* **frontend:** 読み札カードのiOS Safariでの下端見切れを修正 ([#181](https://github.com/bamiyanapp/karuta/issues/181)) ([108c6cd](https://github.com/bamiyanapp/karuta/commit/108c6cde671d654f370b0eb1133eb9e73ae61864))
* gitぴんちかるたに変更 ([#152](https://github.com/bamiyanapp/karuta/issues/152)) ([ac2f82a](https://github.com/bamiyanapp/karuta/commit/ac2f82af8faadf7b9cf19f1c4abbcbf571bd1840))
* **handler:** CORSをフロントエンドオリジンに制限しコメント長を検証 ([#209](https://github.com/bamiyanapp/karuta/issues/209)) ([7677335](https://github.com/bamiyanapp/karuta/commit/7677335bf7d74eb9c2a67d98c39f7994753e3e63)), closes [#184](https://github.com/bamiyanapp/karuta/issues/184)
* **handler:** PollyキャッシュテーブルにTTLを追加し無限増加を防止 ([#228](https://github.com/bamiyanapp/karuta/issues/228)) ([28fb82c](https://github.com/bamiyanapp/karuta/commit/28fb82c8daba27652a4e2a0b6030e30a67dee362))
* **handler:** recordTimeの読み書きを非アトミックな平均計算からADD加算方式に修正 ([#226](https://github.com/bamiyanapp/karuta/issues/226)) ([944bcb6](https://github.com/bamiyanapp/karuta/commit/944bcb6373c4a239f1387b3ba88a0542d0f64ad8))
* **handler:** 読み札本文のSSML未エスケープとspeechRateの検証不足を修正 ([#208](https://github.com/bamiyanapp/karuta/issues/208)) ([8593858](https://github.com/bamiyanapp/karuta/commit/85938582bda2a99649fd3052f71a9d7077d70309)), closes [#183](https://github.com/bamiyanapp/karuta/issues/183)
* JavaとHTTPのかるたを大ピンチ仕様に修正 ([#155](https://github.com/bamiyanapp/karuta/issues/155)) ([6877e5f](https://github.com/bamiyanapp/karuta/commit/6877e5f263dfa1fd1aff95ee5158507df41fbf60)), closes [#152](https://github.com/bamiyanapp/karuta/issues/152)
* **phrases:** 大ピンチずかんの読み札表現を著作権配慮で変更 ([#182](https://github.com/bamiyanapp/karuta/issues/182)) ([3a3d7f9](https://github.com/bamiyanapp/karuta/commit/3a3d7f95ff2f934a917c6269f2c4886129bd897f))
* **phrases:** 百人一首の下の句をanswerに設定 ([#174](https://github.com/bamiyanapp/karuta/issues/174)) ([d78960c](https://github.com/bamiyanapp/karuta/commit/d78960ca35e28d1c8c96543c24625fc1fe2f7894))
* **print:** 絵札印刷カードの文字色を黒固定にする ([#337](https://github.com/bamiyanapp/karuta/issues/337)) ([e576741](https://github.com/bamiyanapp/karuta/commit/e5767411f03b78679abe2b9aa242fbc7753455b9)), closes [#000](https://github.com/bamiyanapp/karuta/issues/000) [#000](https://github.com/bamiyanapp/karuta/issues/000) [#000](https://github.com/bamiyanapp/karuta/issues/000)
* **reading:** リピート再生で読み上げ計測の開始点がリセットされる不具合を修正 ([#206](https://github.com/bamiyanapp/karuta/issues/206)) ([c3701a5](https://github.com/bamiyanapp/karuta/commit/c3701a535b30ac0f2210ac07dbff459aabadd9a7)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132) [#131](https://github.com/bamiyanapp/karuta/issues/131)
* **record-time:** 読み上げ経過時間の異常値が統計を汚染しないよう上限チェックを追加 ([#207](https://github.com/bamiyanapp/karuta/issues/207)) ([6afc7b3](https://github.com/bamiyanapp/karuta/commit/6afc7b3e63db4f555ba02232e343e68023d5f6d1)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132)
* settings更新 ([#164](https://github.com/bamiyanapp/karuta/issues/164)) ([f2932a2](https://github.com/bamiyanapp/karuta/commit/f2932a23ae34e0062e5add82f3d4e253327ca60a))
* update cd.yml ([#138](https://github.com/bamiyanapp/karuta/issues/138)) ([5e37f6c](https://github.com/bamiyanapp/karuta/commit/5e37f6cd98d36671777005356fe232fe1c53df7a))
* update phrases.csv ([#135](https://github.com/bamiyanapp/karuta/issues/135)) ([72af825](https://github.com/bamiyanapp/karuta/commit/72af825a59977e8b9c169d2dd1d5d46d0d678806))
* オリジナルかるたは所持確認を不要にする ([899b8c3](https://github.com/bamiyanapp/karuta/commit/899b8c30319e21898df6d89d712e5000042f6629))
* バージョン重複エラーの対応 ([#136](https://github.com/bamiyanapp/karuta/issues/136)) ([761614e](https://github.com/bamiyanapp/karuta/commit/761614e04de7860a8977dc69a92c04dd972433a6))
* 低優先度バグ3件（[#191](https://github.com/bamiyanapp/karuta/issues/191), [#229](https://github.com/bamiyanapp/karuta/issues/229), [#230](https://github.com/bamiyanapp/karuta/issues/230)）を修正 ([#232](https://github.com/bamiyanapp/karuta/issues/232)) ([dab199e](https://github.com/bamiyanapp/karuta/commit/dab199ecb31546e203b2234e907451ec61f61cba))
* 空コミット ([#134](https://github.com/bamiyanapp/karuta/issues/134)) ([3aacb43](https://github.com/bamiyanapp/karuta/commit/3aacb43d57cb76dd9186e94d80adf30924fedbe8))
* 読み札の誤りを修正 ([#129](https://github.com/bamiyanapp/karuta/issues/129)) ([ce53f25](https://github.com/bamiyanapp/karuta/commit/ce53f2577ac836a88a4966aa2d3c6e010dceb273))


### Features

* **all-phrases:** 全札一覧にテキスト検索機能を追加する ([#340](https://github.com/bamiyanapp/karuta/issues/340)) ([5c6a779](https://github.com/bamiyanapp/karuta/commit/5c6a7792fdbf96f22b7b36ac521f96ef18b24788))
* **all-phrases:** 種別フィルタ追加とヘッダ固定表示 ([#168](https://github.com/bamiyanapp/karuta/issues/168)) ([bf3860d](https://github.com/bamiyanapp/karuta/commit/bf3860d2b5dcd4accd950e8ac734823250ff3aa3))
* **auto-advance:** 自動読み上げモード（ハンズフリー進行）を追加 ([#247](https://github.com/bamiyanapp/karuta/issues/247)) ([a2b0ee5](https://github.com/bamiyanapp/karuta/commit/a2b0ee565f35d40b22ebc72595acbcdc28ecd495))
* **backend:** おばけ・いろはかるたの答えデータを追加 ([#143](https://github.com/bamiyanapp/karuta/issues/143)) ([69cde86](https://github.com/bamiyanapp/karuta/commit/69cde8617d3665fe135cf1e805fc9775435921ee))
* **backend:** セキュリティ・Webアプリ・Windowsショートカットかるたを追加 ([#145](https://github.com/bamiyanapp/karuta/issues/145)) ([1ca8f1e](https://github.com/bamiyanapp/karuta/commit/1ca8f1e0cb6e9455bb5c01c00d5169e16a8ccb50))
* **category:** こども向け選択をワンタップで読み上げ画面へ遷移 ([#237](https://github.com/bamiyanapp/karuta/issues/237)) ([be53413](https://github.com/bamiyanapp/karuta/commit/be53413d91d9054c75080441611d95f19fae2dfa))
* **cd:** releaseジョブをdev-standardsのreusable workflowに置換 ([#282](https://github.com/bamiyanapp/karuta/issues/282)) ([d1a2f22](https://github.com/bamiyanapp/karuta/commit/d1a2f221fdeb90eb411f11aecb26b8714d9f5e2d))
* ci.ymlをdev-standardsのreusable workflow呼び出しに縮小 ([#280](https://github.com/bamiyanapp/karuta/issues/280)) ([1b4e0db](https://github.com/bamiyanapp/karuta/commit/1b4e0db4c04d732e3e3df9374f5cf99efa635eff))
* **ci:** CI自動マージを無効化し人手マージ運用に変更 ([b392dfc](https://github.com/bamiyanapp/karuta/commit/b392dfc6ad514784de4d7d73883785cf85773b5d))
* **ci:** マージ前バージョン更新方式への追従 ([#294](https://github.com/bamiyanapp/karuta/issues/294)) ([225e990](https://github.com/bamiyanapp/karuta/commit/225e990538908abde1d54541449b4aac6afeca73))
* **claude:** dev-standardsの残り9スキルをシンボリックリンクで同期 ([#330](https://github.com/bamiyanapp/karuta/issues/330)) ([644caec](https://github.com/bamiyanapp/karuta/commit/644caec74daa9b8bb3761429dedabea62e32b7f6))
* **detail:** 詳細画面にその札への既存の指摘一覧を表示する ([#341](https://github.com/bamiyanapp/karuta/issues/341)) ([7cfa188](https://github.com/bamiyanapp/karuta/commit/7cfa18864663e8fc60906f83814c329cb84bf0f0))
* **frontend:** PWAの更新検知とプロンプトUIの追加 ([#162](https://github.com/bamiyanapp/karuta/issues/162)) ([dd45840](https://github.com/bamiyanapp/karuta/commit/dd458402cb8051d104ac7f389ae69e2545e11dbc))
* **frontend:** かるた選択画面を複数選択対応に変更 ([#146](https://github.com/bamiyanapp/karuta/issues/146)) ([391bc1f](https://github.com/bamiyanapp/karuta/commit/391bc1f10df77e60ae01a8c9352f246fee3e9f88))
* **frontend:** 結果画面と全札一覧に答えを表示 ([#144](https://github.com/bamiyanapp/karuta/issues/144)) ([e7a202c](https://github.com/bamiyanapp/karuta/commit/e7a202c5c58bb1e6408689cd46314bf2214c9159))
* **frontend:** 絵札印刷の枠線を太く・角丸にし用紙情報にリンクを追加 ([#147](https://github.com/bamiyanapp/karuta/issues/147)) ([1c549e4](https://github.com/bamiyanapp/karuta/commit/1c549e45f120b56cd74ef3bea1d14c95f9a3d440))
* **frontend:** 絵札印刷画面を追加 ([#141](https://github.com/bamiyanapp/karuta/issues/141)) ([d4d09f8](https://github.com/bamiyanapp/karuta/commit/d4d09f8bfaa219d1a4656befd1e4595f2e9f65ee))
* **frontend:** 詳細・報告画面に答えを表示する ([#159](https://github.com/bamiyanapp/karuta/issues/159)) ([314cdf0](https://github.com/bamiyanapp/karuta/commit/314cdf011f65ae045f1984df8bd4c861c3cb25c2))
* **game:** ゲーム画面に残り札数・進捗表示を追加 ([#234](https://github.com/bamiyanapp/karuta/issues/234)) ([33618e1](https://github.com/bamiyanapp/karuta/commit/33618e137d18b316198472465098b7e4f5ad9760))
* **game:** ゲーム画面表示中はWake Lock APIで画面スリープを防止する ([#339](https://github.com/bamiyanapp/karuta/issues/339)) ([36a9875](https://github.com/bamiyanapp/karuta/commit/36a9875c9f9b5785a14381d84a97423851306158))
* **game:** こども向けモードの読み札表示を最適化 ([#239](https://github.com/bamiyanapp/karuta/issues/239)) ([59a47a0](https://github.com/bamiyanapp/karuta/commit/59a47a08f7e820ef68a2da5ef8f38285755aa492))
* **history:** 読み上げ履歴をsessionStorageに永続化 ([#241](https://github.com/bamiyanapp/karuta/issues/241)) ([e48a146](https://github.com/bamiyanapp/karuta/commit/e48a146182b752a10d3d24b8fa81e50f38ac8831))
* IT技術かるた7テーマを追加(HTTP/Linux/Git/SQL/AWS/Java/コードレビュー) ([#140](https://github.com/bamiyanapp/karuta/issues/140)) ([f213b98](https://github.com/bamiyanapp/karuta/commit/f213b9891d8181e230ec197e7b2fe618724a2af0))
* **karuta:** モダンソフトウェア開発かるたを項番2001から追加 ([#288](https://github.com/bamiyanapp/karuta/issues/288)) ([2e6a963](https://github.com/bamiyanapp/karuta/commit/2e6a963481a5488b5d89f52218155e437275bc14))
* **print:** 絵札印刷画面にPDFダウンロード機能を追加する ([#343](https://github.com/bamiyanapp/karuta/issues/343)) ([1cdcc9f](https://github.com/bamiyanapp/karuta/commit/1cdcc9fd3db380eb5e207a918b8956e8494d2cdf))
* **pwa:** ホーム画面追加導線をSafari/Android向けに追加 ([#253](https://github.com/bamiyanapp/karuta/issues/253)) ([80c78e6](https://github.com/bamiyanapp/karuta/commit/80c78e6c84ca6bf5d20686f98c297e878ba32612))
* **reading:** 次の札の音声をプリフェッチして待ち時間を削減 ([#245](https://github.com/bamiyanapp/karuta/issues/245)) ([f80c86d](https://github.com/bamiyanapp/karuta/commit/f80c86d726b846cf83b48666fa7c4a095b306d50))
* **reading:** 複数種別選択時に読み上げ末尾でかるた種別を読み上げる ([#172](https://github.com/bamiyanapp/karuta/issues/172)) ([c15a729](https://github.com/bamiyanapp/karuta/commit/c15a729879b165e862ca25ac6001b3a5ca8edca4))
* **reading:** 読み上げ中に停止できる機能を追加 ([#243](https://github.com/bamiyanapp/karuta/issues/243)) ([2159ff0](https://github.com/bamiyanapp/karuta/commit/2159ff0d5a25545bf7caafd5471103c55a48f563))
* **result:** 読了時のリザルト画面にセッションサマリーと紙吹雪演出を追加 ([#249](https://github.com/bamiyanapp/karuta/issues/249)) ([ed6771c](https://github.com/bamiyanapp/karuta/commit/ed6771ce256ccc091e695e2606992552bc8793fa))
* **score:** プレイヤー別の取り札スコア記録機能を追加 ([#251](https://github.com/bamiyanapp/karuta/issues/251)) ([627c875](https://github.com/bamiyanapp/karuta/commit/627c875c4f81947375539425cda73478cda58449))
* **test:** phrases.csvデータ整合性・かな整合・レベルユニーク性テストの追加とCSVデータ修正 ([#166](https://github.com/bamiyanapp/karuta/issues/166)) ([bd566f1](https://github.com/bamiyanapp/karuta/commit/bd566f1bc1a011041060ae7454b12fe477afaac2))
* **ui:** OS設定に自動追従するダークモードを追加 ([#176](https://github.com/bamiyanapp/karuta/issues/176)) ([ba5f084](https://github.com/bamiyanapp/karuta/commit/ba5f08473a36d648671d87044f7fa1e0030d608e))
* **voice:** 読み上げボイスを選択できるようにする ([#342](https://github.com/bamiyanapp/karuta/issues/342)) ([0502b1d](https://github.com/bamiyanapp/karuta/commit/0502b1dda74a2882f37b21323b12638ec024318b))
* こども向け/エンジニア向けの区分選択機能を追加 ([#151](https://github.com/bamiyanapp/karuta/issues/151)) ([819475d](https://github.com/bamiyanapp/karuta/commit/819475da6b93c250aca8795fd4970d6d9383fcdb))
* 開発ルールをdev-standardsに共通化しsubmoduleで参照 ([#278](https://github.com/bamiyanapp/karuta/issues/278)) ([7457832](https://github.com/bamiyanapp/karuta/commit/745783203e484df27a3301d478d10aaf762acdb2))


### Reverts

* **ci:** CI自動マージ無効化を取り消し元の自動マージ運用に戻す ([#329](https://github.com/bamiyanapp/karuta/issues/329)) ([f1a371f](https://github.com/bamiyanapp/karuta/commit/f1a371f4b5937a7a8080e407eae9596761bf5a83))

# [1.30.0](https://github.com/bamiyanapp/karuta/compare/v1.29.4...v1.30.0) (2026-07-04)


### Features

* 開発ルールをdev-standardsに共通化しsubmoduleで参照 ([#278](https://github.com/bamiyanapp/karuta/issues/278)) ([7457832](https://github.com/bamiyanapp/karuta/commit/745783203e484df27a3301d478d10aaf762acdb2))

## [1.29.4](https://github.com/bamiyanapp/karuta/compare/v1.29.3...v1.29.4) (2026-07-04)


### Bug Fixes

* **ci:** release同期時の無駄なCI再実行と無条件デプロイを解消 ([#272](https://github.com/bamiyanapp/karuta/issues/272)) ([97c76c0](https://github.com/bamiyanapp/karuta/commit/97c76c0e881fb78a6bb46ff181e39505e2a04c6e))

## [1.29.3](https://github.com/bamiyanapp/karuta/compare/v1.29.2...v1.29.3) (2026-07-04)


### Bug Fixes

* **frontend:** 停止操作後にisReadingが固定され読み上げ不能になる不具合を修正 ([#270](https://github.com/bamiyanapp/karuta/issues/270)) ([0fb6c47](https://github.com/bamiyanapp/karuta/commit/0fb6c47cea038998888a82f0c71a3482ca3f581c))

## [1.29.2](https://github.com/bamiyanapp/karuta/compare/v1.29.1...v1.29.2) (2026-07-04)


### Bug Fixes

* **frontend:** frontend-testの慢性的なタイムアウトFlakinessを緩和 ([#268](https://github.com/bamiyanapp/karuta/issues/268)) ([3c02c8c](https://github.com/bamiyanapp/karuta/commit/3c02c8c0128b51e84d2fa5a125622bb42fd64e99)), closes [#264](https://github.com/bamiyanapp/karuta/issues/264)

## [1.29.1](https://github.com/bamiyanapp/karuta/compare/v1.29.0...v1.29.1) (2026-07-04)


### Bug Fixes

* **deploy:** LambdaランタイムをEOL間近のnodejs18.xからnodejs20.xへ更新 ([#255](https://github.com/bamiyanapp/karuta/issues/255)) ([1703855](https://github.com/bamiyanapp/karuta/commit/1703855b915ecd2568c1db120c53d29c61660a7c))

# [1.29.0](https://github.com/bamiyanapp/karuta/compare/v1.28.0...v1.29.0) (2026-07-04)


### Features

* **pwa:** ホーム画面追加導線をSafari/Android向けに追加 ([#253](https://github.com/bamiyanapp/karuta/issues/253)) ([80c78e6](https://github.com/bamiyanapp/karuta/commit/80c78e6c84ca6bf5d20686f98c297e878ba32612))

# [1.28.0](https://github.com/bamiyanapp/karuta/compare/v1.27.0...v1.28.0) (2026-07-04)


### Features

* **score:** プレイヤー別の取り札スコア記録機能を追加 ([#251](https://github.com/bamiyanapp/karuta/issues/251)) ([627c875](https://github.com/bamiyanapp/karuta/commit/627c875c4f81947375539425cda73478cda58449))

# [1.27.0](https://github.com/bamiyanapp/karuta/compare/v1.26.0...v1.27.0) (2026-07-04)


### Features

* **result:** 読了時のリザルト画面にセッションサマリーと紙吹雪演出を追加 ([#249](https://github.com/bamiyanapp/karuta/issues/249)) ([ed6771c](https://github.com/bamiyanapp/karuta/commit/ed6771ce256ccc091e695e2606992552bc8793fa))

# [1.26.0](https://github.com/bamiyanapp/karuta/compare/v1.25.0...v1.26.0) (2026-07-04)


### Features

* **auto-advance:** 自動読み上げモード（ハンズフリー進行）を追加 ([#247](https://github.com/bamiyanapp/karuta/issues/247)) ([a2b0ee5](https://github.com/bamiyanapp/karuta/commit/a2b0ee565f35d40b22ebc72595acbcdc28ecd495))

# [1.25.0](https://github.com/bamiyanapp/karuta/compare/v1.24.0...v1.25.0) (2026-07-04)


### Features

* **reading:** 次の札の音声をプリフェッチして待ち時間を削減 ([#245](https://github.com/bamiyanapp/karuta/issues/245)) ([f80c86d](https://github.com/bamiyanapp/karuta/commit/f80c86d726b846cf83b48666fa7c4a095b306d50))

# [1.24.0](https://github.com/bamiyanapp/karuta/compare/v1.23.0...v1.24.0) (2026-07-04)


### Features

* **reading:** 読み上げ中に停止できる機能を追加 ([#243](https://github.com/bamiyanapp/karuta/issues/243)) ([2159ff0](https://github.com/bamiyanapp/karuta/commit/2159ff0d5a25545bf7caafd5471103c55a48f563))

# [1.23.0](https://github.com/bamiyanapp/karuta/compare/v1.22.0...v1.23.0) (2026-07-04)


### Features

* **history:** 読み上げ履歴をsessionStorageに永続化 ([#241](https://github.com/bamiyanapp/karuta/issues/241)) ([e48a146](https://github.com/bamiyanapp/karuta/commit/e48a146182b752a10d3d24b8fa81e50f38ac8831))

# [1.22.0](https://github.com/bamiyanapp/karuta/compare/v1.21.0...v1.22.0) (2026-07-04)


### Features

* **game:** こども向けモードの読み札表示を最適化 ([#239](https://github.com/bamiyanapp/karuta/issues/239)) ([59a47a0](https://github.com/bamiyanapp/karuta/commit/59a47a08f7e820ef68a2da5ef8f38285755aa492))

# [1.21.0](https://github.com/bamiyanapp/karuta/compare/v1.20.0...v1.21.0) (2026-07-04)


### Features

* **category:** こども向け選択をワンタップで読み上げ画面へ遷移 ([#237](https://github.com/bamiyanapp/karuta/issues/237)) ([be53413](https://github.com/bamiyanapp/karuta/commit/be53413d91d9054c75080441611d95f19fae2dfa))

# [1.20.0](https://github.com/bamiyanapp/karuta/compare/v1.19.5...v1.20.0) (2026-07-04)


### Features

* **game:** ゲーム画面に残り札数・進捗表示を追加 ([#234](https://github.com/bamiyanapp/karuta/issues/234)) ([33618e1](https://github.com/bamiyanapp/karuta/commit/33618e137d18b316198472465098b7e4f5ad9760))

## [1.19.5](https://github.com/bamiyanapp/karuta/compare/v1.19.4...v1.19.5) (2026-07-04)


### Bug Fixes

* 低優先度バグ3件（[#191](https://github.com/bamiyanapp/karuta/issues/191), [#229](https://github.com/bamiyanapp/karuta/issues/229), [#230](https://github.com/bamiyanapp/karuta/issues/230)）を修正 ([#232](https://github.com/bamiyanapp/karuta/issues/232)) ([dab199e](https://github.com/bamiyanapp/karuta/commit/dab199ecb31546e203b2234e907451ec61f61cba))

## [1.19.4](https://github.com/bamiyanapp/karuta/compare/v1.19.3...v1.19.4) (2026-07-04)


### Bug Fixes

* **handler:** PollyキャッシュテーブルにTTLを追加し無限増加を防止 ([#228](https://github.com/bamiyanapp/karuta/issues/228)) ([28fb82c](https://github.com/bamiyanapp/karuta/commit/28fb82c8daba27652a4e2a0b6030e30a67dee362))

## [1.19.3](https://github.com/bamiyanapp/karuta/compare/v1.19.2...v1.19.3) (2026-07-04)


### Bug Fixes

* **handler:** recordTimeの読み書きを非アトミックな平均計算からADD加算方式に修正 ([#226](https://github.com/bamiyanapp/karuta/issues/226)) ([944bcb6](https://github.com/bamiyanapp/karuta/commit/944bcb6373c4a239f1387b3ba88a0542d0f64ad8))

## [1.19.2](https://github.com/bamiyanapp/karuta/compare/v1.19.1...v1.19.2) (2026-07-03)


### Bug Fixes

* **app:** record-time送信失敗時にエラーハンドリングを追加 ([#224](https://github.com/bamiyanapp/karuta/issues/224)) ([a897469](https://github.com/bamiyanapp/karuta/commit/a89746963b8d0aa663d919a6157aabf13bed474c))

## [1.19.1](https://github.com/bamiyanapp/karuta/compare/v1.19.0...v1.19.1) (2026-07-03)


### Bug Fixes

* **ci:** sync-releaseジョブのchangelog.jsonマージコンフリクトを解消 ([#211](https://github.com/bamiyanapp/karuta/issues/211)) ([38bd921](https://github.com/bamiyanapp/karuta/commit/38bd9211855d6f5965d89a09df6888b1a57cf3b2))
* **efuda:** 選択が1種別のみでも絵札印刷画面に種別名を表示 ([#179](https://github.com/bamiyanapp/karuta/issues/179)) ([b141ab5](https://github.com/bamiyanapp/karuta/commit/b141ab552a36759014ae3896706685d0f6d14648))
* **frontend:** 読み札カードのiOS Safariでの下端見切れを修正 ([#181](https://github.com/bamiyanapp/karuta/issues/181)) ([108c6cd](https://github.com/bamiyanapp/karuta/commit/108c6cde671d654f370b0eb1133eb9e73ae61864))
* **handler:** CORSをフロントエンドオリジンに制限しコメント長を検証 ([#209](https://github.com/bamiyanapp/karuta/issues/209)) ([7677335](https://github.com/bamiyanapp/karuta/commit/7677335bf7d74eb9c2a67d98c39f7994753e3e63)), closes [#184](https://github.com/bamiyanapp/karuta/issues/184)
* **handler:** 読み札本文のSSML未エスケープとspeechRateの検証不足を修正 ([#208](https://github.com/bamiyanapp/karuta/issues/208)) ([8593858](https://github.com/bamiyanapp/karuta/commit/85938582bda2a99649fd3052f71a9d7077d70309)), closes [#183](https://github.com/bamiyanapp/karuta/issues/183)
* **phrases:** 大ピンチずかんの読み札表現を著作権配慮で変更 ([#182](https://github.com/bamiyanapp/karuta/issues/182)) ([3a3d7f9](https://github.com/bamiyanapp/karuta/commit/3a3d7f95ff2f934a917c6269f2c4886129bd897f))
* **reading:** リピート再生で読み上げ計測の開始点がリセットされる不具合を修正 ([#206](https://github.com/bamiyanapp/karuta/issues/206)) ([c3701a5](https://github.com/bamiyanapp/karuta/commit/c3701a535b30ac0f2210ac07dbff459aabadd9a7)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132) [#131](https://github.com/bamiyanapp/karuta/issues/131)
* **record-time:** 読み上げ経過時間の異常値が統計を汚染しないよう上限チェックを追加 ([#207](https://github.com/bamiyanapp/karuta/issues/207)) ([6afc7b3](https://github.com/bamiyanapp/karuta/commit/6afc7b3e63db4f555ba02232e343e68023d5f6d1)), closes [#132](https://github.com/bamiyanapp/karuta/issues/132)

# [1.19.0](https://github.com/bamiyanapp/karuta/compare/v1.18.1...v1.19.0) (2026-07-02)


### Features

* **ui:** OS設定に自動追従するダークモードを追加 ([#176](https://github.com/bamiyanapp/karuta/issues/176)) ([ba5f084](https://github.com/bamiyanapp/karuta/commit/ba5f08473a36d648671d87044f7fa1e0030d608e))

## [1.18.1](https://github.com/bamiyanapp/karuta/compare/v1.18.0...v1.18.1) (2026-07-02)


### Bug Fixes

* **phrases:** 百人一首の下の句をanswerに設定 ([#174](https://github.com/bamiyanapp/karuta/issues/174)) ([d78960c](https://github.com/bamiyanapp/karuta/commit/d78960ca35e28d1c8c96543c24625fc1fe2f7894))

# [1.18.0](https://github.com/bamiyanapp/karuta/compare/v1.17.1...v1.18.0) (2026-07-02)


### Features

* **reading:** 複数種別選択時に読み上げ末尾でかるた種別を読み上げる ([#172](https://github.com/bamiyanapp/karuta/issues/172)) ([c15a729](https://github.com/bamiyanapp/karuta/commit/c15a729879b165e862ca25ac6001b3a5ca8edca4))

## [1.17.1](https://github.com/bamiyanapp/karuta/compare/v1.17.0...v1.17.1) (2026-07-01)


### Bug Fixes

* **all-phrases:** 種別フィルタも表と一緒にスクロールさせヘッダのみ固定 ([#170](https://github.com/bamiyanapp/karuta/issues/170)) ([093a1df](https://github.com/bamiyanapp/karuta/commit/093a1df279990a31cc782550b8547d3c15b385c5))

# [1.17.0](https://github.com/bamiyanapp/karuta/compare/v1.16.0...v1.17.0) (2026-06-30)


### Features

* **all-phrases:** 種別フィルタ追加とヘッダ固定表示 ([#168](https://github.com/bamiyanapp/karuta/issues/168)) ([bf3860d](https://github.com/bamiyanapp/karuta/commit/bf3860d2b5dcd4accd950e8ac734823250ff3aa3))

# [1.16.0](https://github.com/bamiyanapp/karuta/compare/v1.15.1...v1.16.0) (2026-06-30)


### Features

* **test:** phrases.csvデータ整合性・かな整合・レベルユニーク性テストの追加とCSVデータ修正 ([#166](https://github.com/bamiyanapp/karuta/issues/166)) ([bd566f1](https://github.com/bamiyanapp/karuta/commit/bd566f1bc1a011041060ae7454b12fe477afaac2))

## [1.15.1](https://github.com/bamiyanapp/karuta/compare/v1.15.0...v1.15.1) (2026-06-29)


### Bug Fixes

* settings更新 ([#164](https://github.com/bamiyanapp/karuta/issues/164)) ([f2932a2](https://github.com/bamiyanapp/karuta/commit/f2932a23ae34e0062e5add82f3d4e253327ca60a))

# [1.15.0](https://github.com/bamiyanapp/karuta/compare/v1.14.0...v1.15.0) (2026-06-29)


### Features

* **frontend:** PWAの更新検知とプロンプトUIの追加 ([#162](https://github.com/bamiyanapp/karuta/issues/162)) ([dd45840](https://github.com/bamiyanapp/karuta/commit/dd458402cb8051d104ac7f389ae69e2545e11dbc))

# [1.14.0](https://github.com/bamiyanapp/karuta/compare/v1.13.0...v1.14.0) (2026-06-29)


### Bug Fixes

* **backend:** かるた札のかな表記を修正 ([#150](https://github.com/bamiyanapp/karuta/issues/150)) ([e95a97a](https://github.com/bamiyanapp/karuta/commit/e95a97a4f2b7133318118cfff5557a6e02f09037))
* **backend:** 読み札変更時にPolly音声キャッシュを自動再生成する ([#156](https://github.com/bamiyanapp/karuta/issues/156)) ([31dec24](https://github.com/bamiyanapp/karuta/commit/31dec2422c8f668a5fbb3c7476871de4f71ed796))
* **ci:** CDジョブの冗長ステップを削減しリリース競合を解消 ([#160](https://github.com/bamiyanapp/karuta/issues/160)) ([3a292f2](https://github.com/bamiyanapp/karuta/commit/3a292f2976400521297a6ddd4014d236de9df114)), closes [#157](https://github.com/bamiyanapp/karuta/issues/157) [#157](https://github.com/bamiyanapp/karuta/issues/157)
* **ci:** releaseブランチへのpushでCIジョブを起動しないように変更 ([#158](https://github.com/bamiyanapp/karuta/issues/158)) ([409e78d](https://github.com/bamiyanapp/karuta/commit/409e78ddc69c8828fdb865e0315cc9da451baeee))
* **ci:** releaseブランチ同期とバージョン自動リリースの不具合を修正 ([#157](https://github.com/bamiyanapp/karuta/issues/157)) ([fea6cd0](https://github.com/bamiyanapp/karuta/commit/fea6cd04fb4d6a68e6de26c7ca8b0cf01dc1f0bf)), closes [#130](https://github.com/bamiyanapp/karuta/issues/130)
* **frontend:** 絵札印刷カードの角丸を拡大し内側の角も丸くする ([#149](https://github.com/bamiyanapp/karuta/issues/149)) ([297ae14](https://github.com/bamiyanapp/karuta/commit/297ae143ba6ece910094b7bb75aa17628b0c66d2))
* **frontend:** 絵札印刷のページ詰めとテストかるた削除 ([#148](https://github.com/bamiyanapp/karuta/issues/148)) ([5b6f584](https://github.com/bamiyanapp/karuta/commit/5b6f584c9b6b7b631234c6ed16df63bd9173d10f))
* **frontend:** 絵札印刷の用紙寸法を実測値に修正 ([#142](https://github.com/bamiyanapp/karuta/issues/142)) ([0397fab](https://github.com/bamiyanapp/karuta/commit/0397fab7113df7a3e990457bc101286fbbb813ec))
* gitぴんちかるたに変更 ([#152](https://github.com/bamiyanapp/karuta/issues/152)) ([ac2f82a](https://github.com/bamiyanapp/karuta/commit/ac2f82af8faadf7b9cf19f1c4abbcbf571bd1840))
* JavaとHTTPのかるたを大ピンチ仕様に修正 ([#155](https://github.com/bamiyanapp/karuta/issues/155)) ([6877e5f](https://github.com/bamiyanapp/karuta/commit/6877e5f263dfa1fd1aff95ee5158507df41fbf60)), closes [#152](https://github.com/bamiyanapp/karuta/issues/152)
* update cd.yml ([#138](https://github.com/bamiyanapp/karuta/issues/138)) ([5e37f6c](https://github.com/bamiyanapp/karuta/commit/5e37f6cd98d36671777005356fe232fe1c53df7a))
* update phrases.csv ([#135](https://github.com/bamiyanapp/karuta/issues/135)) ([72af825](https://github.com/bamiyanapp/karuta/commit/72af825a59977e8b9c169d2dd1d5d46d0d678806))
* バージョン重複エラーの対応 ([#136](https://github.com/bamiyanapp/karuta/issues/136)) ([761614e](https://github.com/bamiyanapp/karuta/commit/761614e04de7860a8977dc69a92c04dd972433a6))
* 空コミット ([#134](https://github.com/bamiyanapp/karuta/issues/134)) ([3aacb43](https://github.com/bamiyanapp/karuta/commit/3aacb43d57cb76dd9186e94d80adf30924fedbe8))
* 読み札の誤りを修正 ([#129](https://github.com/bamiyanapp/karuta/issues/129)) ([ce53f25](https://github.com/bamiyanapp/karuta/commit/ce53f2577ac836a88a4966aa2d3c6e010dceb273))


### Features

* **backend:** おばけ・いろはかるたの答えデータを追加 ([#143](https://github.com/bamiyanapp/karuta/issues/143)) ([69cde86](https://github.com/bamiyanapp/karuta/commit/69cde8617d3665fe135cf1e805fc9775435921ee))
* **backend:** セキュリティ・Webアプリ・Windowsショートカットかるたを追加 ([#145](https://github.com/bamiyanapp/karuta/issues/145)) ([1ca8f1e](https://github.com/bamiyanapp/karuta/commit/1ca8f1e0cb6e9455bb5c01c00d5169e16a8ccb50))
* **frontend:** かるた選択画面を複数選択対応に変更 ([#146](https://github.com/bamiyanapp/karuta/issues/146)) ([391bc1f](https://github.com/bamiyanapp/karuta/commit/391bc1f10df77e60ae01a8c9352f246fee3e9f88))
* **frontend:** 結果画面と全札一覧に答えを表示 ([#144](https://github.com/bamiyanapp/karuta/issues/144)) ([e7a202c](https://github.com/bamiyanapp/karuta/commit/e7a202c5c58bb1e6408689cd46314bf2214c9159))
* **frontend:** 絵札印刷の枠線を太く・角丸にし用紙情報にリンクを追加 ([#147](https://github.com/bamiyanapp/karuta/issues/147)) ([1c549e4](https://github.com/bamiyanapp/karuta/commit/1c549e45f120b56cd74ef3bea1d14c95f9a3d440))
* **frontend:** 絵札印刷画面を追加 ([#141](https://github.com/bamiyanapp/karuta/issues/141)) ([d4d09f8](https://github.com/bamiyanapp/karuta/commit/d4d09f8bfaa219d1a4656befd1e4595f2e9f65ee))
* **frontend:** 詳細・報告画面に答えを表示する ([#159](https://github.com/bamiyanapp/karuta/issues/159)) ([314cdf0](https://github.com/bamiyanapp/karuta/commit/314cdf011f65ae045f1984df8bd4c861c3cb25c2))
* IT技術かるた7テーマを追加(HTTP/Linux/Git/SQL/AWS/Java/コードレビュー) ([#140](https://github.com/bamiyanapp/karuta/issues/140)) ([f213b98](https://github.com/bamiyanapp/karuta/commit/f213b9891d8181e230ec197e7b2fe618724a2af0))
* こども向け/エンジニア向けの区分選択機能を追加 ([#151](https://github.com/bamiyanapp/karuta/issues/151)) ([819475d](https://github.com/bamiyanapp/karuta/commit/819475da6b93c250aca8795fd4970d6d9383fcdb))

# [1.13.0](https://github.com/bamiyanapp/karuta/compare/v1.12.1...v1.13.0) (2026-01-12)


### Bug Fixes

* **agent:** change gemini model to gemini-1.5-flash to fix 404 error ([0b477db](https://github.com/bamiyanapp/karuta/commit/0b477db9baccdf2d4b1d75e8601545629bcd52ec))
* **agent:** trigger runner when issue title contains [agent] ([19d3c15](https://github.com/bamiyanapp/karuta/commit/19d3c1510dbc8451ebf7486a7c84a74e4fc562a1))
* **changelog:** 更新履歴の最新バージョンで時刻が表示されない問題を修正 ([#85](https://github.com/bamiyanapp/karuta/issues/85)) ([2dbbc9b](https://github.com/bamiyanapp/karuta/commit/2dbbc9b29a7acd26fd78e5dbc79e594d40fb6314))
* **ci:** cd.yml および ci.yml をコミット b2b221f の状態に戻す ([#80](https://github.com/bamiyanapp/karuta/issues/80)) ([dcddd5a](https://github.com/bamiyanapp/karuta/commit/dcddd5a42b20adffcfcb5992333af8c0af5c66df))
* **ci:** cd.ymlの構文エラーを修正 ([#37](https://github.com/bamiyanapp/karuta/issues/37)) ([44a0a29](https://github.com/bamiyanapp/karuta/commit/44a0a299b79800f453e1e4d0497bfbd1c744ec35))
* **ci:** CDパイプラインの実行条件とチェックアウト処理を改善 ([#52](https://github.com/bamiyanapp/karuta/issues/52)) ([bca7fd5](https://github.com/bamiyanapp/karuta/commit/bca7fd506a84d66984f3b9ba0a993ddd56521838))
* **ci:** CDワークフローでのチェックアウトエラーを修正 ([#34](https://github.com/bamiyanapp/karuta/issues/34)) ([03224e3](https://github.com/bamiyanapp/karuta/commit/03224e36fccd3abdef67b4c60b63d8655e3d98de))
* **ci:** CDワークフローのトリガーとチェックアウト処理を改善 ([#53](https://github.com/bamiyanapp/karuta/issues/53)) ([385d719](https://github.com/bamiyanapp/karuta/commit/385d7194d19d056582ef9bfb11446d9375fc207c))
* **ci:** CDワークフローの重複実行と不適切なタイミングでの実行を解消 ([#42](https://github.com/bamiyanapp/karuta/issues/42)) ([d4a49a9](https://github.com/bamiyanapp/karuta/commit/d4a49a9d28511acee2af4ef9d7a941fc33ac76e8))
* **ci:** fix permission error in auto-merge workflow ([7084fae](https://github.com/bamiyanapp/karuta/commit/7084fae9b1da5ce23c6cf263903c134598772234))
* **ci:** fix permission issue in auto-merge and ignore coverage in lint ([b21f9bb](https://github.com/bamiyanapp/karuta/commit/b21f9bb7223e0696ab74da298a16ac42b2c2f9cd))
* **ci:** fix semantic-release failures by explicitly setting repository info and git author ([45897bd](https://github.com/bamiyanapp/karuta/commit/45897bd97550b56c7d15b0a12971caef217badf3))
* **ci:** mainブランチをリリース対象に再追加 ([#27](https://github.com/bamiyanapp/karuta/issues/27)) ([66a25da](https://github.com/bamiyanapp/karuta/commit/66a25da7e9608d4a135ea8db6841deaef0971c35))
* **ci:** mainブランチをリリース対象に再追加 ([#28](https://github.com/bamiyanapp/karuta/issues/28)) ([2e7cbd3](https://github.com/bamiyanapp/karuta/commit/2e7cbd38411a4e24535453163febeecec15f2910))
* **ci:** restore main as release branch and update deploy workflow ([#20](https://github.com/bamiyanapp/karuta/issues/20)) ([2953910](https://github.com/bamiyanapp/karuta/commit/29539100612f742b7033deeca1b473893562e89e))
* **ci:** restore main as release branch and update deploy workflow ([#22](https://github.com/bamiyanapp/karuta/issues/22)) ([66dd489](https://github.com/bamiyanapp/karuta/commit/66dd489846d1110a01c9673534176faabae16adf))
* **ci:** semantic-releaseの設定改善と権限エラーの解消 ([#32](https://github.com/bamiyanapp/karuta/issues/32)) ([276caa7](https://github.com/bamiyanapp/karuta/commit/276caa71f88211169c9cf8215d1905d9df020982))
* **ci:** use github.ref for reliable branch detection in deploy workflow ([#23](https://github.com/bamiyanapp/karuta/issues/23)) ([563a515](https://github.com/bamiyanapp/karuta/commit/563a5158ef9110288898d46dbdb31b3e58d7fb80))
* **ci:** マージ権限エラーの解消とCDトリガーの改善 ([#31](https://github.com/bamiyanapp/karuta/issues/31)) ([80ae7c2](https://github.com/bamiyanapp/karuta/commit/80ae7c2c8197d17481f7e2fe7410cd550954bbe3))
* **ci:** リリースジョブのスキップを解消 ([#38](https://github.com/bamiyanapp/karuta/issues/38)) ([2a6643c](https://github.com/bamiyanapp/karuta/commit/2a6643c0d142d1739a48891d8902e1e38e3700eb))
* **ci:** リリースジョブの失敗を修正し、リリースフローをreleaseブランチに限定 ([#25](https://github.com/bamiyanapp/karuta/issues/25)) ([fdc5cea](https://github.com/bamiyanapp/karuta/commit/fdc5cea41cb10887a22a978195eb322ab5750a6d))
* **ci:** リリースパイプラインの最終調整と安定化 ([#36](https://github.com/bamiyanapp/karuta/issues/36)) ([bd9c4aa](https://github.com/bamiyanapp/karuta/commit/bd9c4aa34ccd0b767441db0c78e0f1063255d853))
* **ci:** リリース対象をreleaseブランチに限定し権限エラーを回避 ([#33](https://github.com/bamiyanapp/karuta/issues/33)) ([7a4d378](https://github.com/bamiyanapp/karuta/commit/7a4d378309777c5096b2e90a51985d121bd5d346))
* ci失敗を修正 ([#64](https://github.com/bamiyanapp/karuta/issues/64)) ([2f53c91](https://github.com/bamiyanapp/karuta/commit/2f53c91d6e69b2a0741b3845c62f3ced6fb92e6a))
* fetchの追加 ([#60](https://github.com/bamiyanapp/karuta/issues/60)) ([6bd2b38](https://github.com/bamiyanapp/karuta/commit/6bd2b388b637ada19be482f677a64e3dafb1e6c2))
* **frontend:** 全札一覧のページタイトル修正と表記の統一 ([#40](https://github.com/bamiyanapp/karuta/issues/40)) ([f5c747b](https://github.com/bamiyanapp/karuta/commit/f5c747bcb3e84f084a98157d7b43b8ab729e3702))
* **release:** use BOT_TOKEN for checkout and release steps ([9ba56d7](https://github.com/bamiyanapp/karuta/commit/9ba56d78b079306dba78c4a35fa5e96750b3c5eb))
* **release:** use BOT_TOKEN to bypass branch protection ([563f496](https://github.com/bamiyanapp/karuta/commit/563f496d07ed5ef1a043052c173d1fa5ff2b35bd))
* semanticリリース対応 ([28c211a](https://github.com/bamiyanapp/karuta/commit/28c211aa2e08c0f4c37fed633367fc1c0209e990))
* trigger pipeline with valid message ([4c660f9](https://github.com/bamiyanapp/karuta/commit/4c660f98b54469e4da3b5b5f3252e6ececc83bda))
* update .releaserc.cjs ([#67](https://github.com/bamiyanapp/karuta/issues/67)) ([#68](https://github.com/bamiyanapp/karuta/issues/68)) ([679f582](https://github.com/bamiyanapp/karuta/commit/679f58281e636eec4f312b4128725e2106079797))
* update .releaserc.cjs ([#71](https://github.com/bamiyanapp/karuta/issues/71)) ([3027254](https://github.com/bamiyanapp/karuta/commit/3027254b743cc8cf1676eefa375ce6aad16be4c7))
* update cd.yml ([#102](https://github.com/bamiyanapp/karuta/issues/102)) ([8644dd9](https://github.com/bamiyanapp/karuta/commit/8644dd9cb9c9bd83a85af6ac7f6fa71a4dc990dc))
* update cd.yml ([#103](https://github.com/bamiyanapp/karuta/issues/103)) ([571b873](https://github.com/bamiyanapp/karuta/commit/571b873f4c3ea8d1ffb02230aecfb048e161f718))
* update cd.yml ([#104](https://github.com/bamiyanapp/karuta/issues/104)) ([76bb29a](https://github.com/bamiyanapp/karuta/commit/76bb29a725aeccbf2831dfa62f6eaf038687b436))
* update cd.yml ([#105](https://github.com/bamiyanapp/karuta/issues/105)) ([dec7baf](https://github.com/bamiyanapp/karuta/commit/dec7baf86593abf4bd26794a022b734fb26f888c))
* update cd.yml ([#106](https://github.com/bamiyanapp/karuta/issues/106)) ([ea41387](https://github.com/bamiyanapp/karuta/commit/ea4138779c3e3ecf0d1c0e16283d61b3f97f44d0))
* update cd.yml ([#107](https://github.com/bamiyanapp/karuta/issues/107)) ([e8950c1](https://github.com/bamiyanapp/karuta/commit/e8950c1f5e98675625320b4174ca8abc2e63d160))
* update cd.yml ([#108](https://github.com/bamiyanapp/karuta/issues/108)) ([3c85a37](https://github.com/bamiyanapp/karuta/commit/3c85a3799092a4f51393db9263cc9a2b8b91f6f5))
* update cd.yml ([#111](https://github.com/bamiyanapp/karuta/issues/111)) ([c9bd2b4](https://github.com/bamiyanapp/karuta/commit/c9bd2b440683a4a34a811a23c8e0f1126935ac02))
* update cd.yml ([#112](https://github.com/bamiyanapp/karuta/issues/112)) ([0f2e2f8](https://github.com/bamiyanapp/karuta/commit/0f2e2f8109f6849033e935e663d2b58ae2d1f7b9))
* update cd.yml ([#114](https://github.com/bamiyanapp/karuta/issues/114)) ([c9a268b](https://github.com/bamiyanapp/karuta/commit/c9a268bafbd7eef8c8c73d201c8a16262074eb34))
* update cd.yml ([#115](https://github.com/bamiyanapp/karuta/issues/115)) ([a1e9657](https://github.com/bamiyanapp/karuta/commit/a1e965764f06c49d05c2801aa0091fae983ce1a1))
* update cd.yml ([#117](https://github.com/bamiyanapp/karuta/issues/117)) ([3d3b472](https://github.com/bamiyanapp/karuta/commit/3d3b472c4141141ecfc89415d9d71a09b33b4791))
* update cd.yml ([#120](https://github.com/bamiyanapp/karuta/issues/120)) ([c9fe02a](https://github.com/bamiyanapp/karuta/commit/c9fe02ae935609c567fad158603cf847a6d75651))
* update cd.yml ([#65](https://github.com/bamiyanapp/karuta/issues/65)) ([9e37b1b](https://github.com/bamiyanapp/karuta/commit/9e37b1b42d7f90c52460492f97de517470c70d06))
* update cd.yml ([#66](https://github.com/bamiyanapp/karuta/issues/66)) ([20b05da](https://github.com/bamiyanapp/karuta/commit/20b05daddb70fcb0980b17706ec71115560aad72))
* update cd.yml ([#70](https://github.com/bamiyanapp/karuta/issues/70)) ([20e6f0a](https://github.com/bamiyanapp/karuta/commit/20e6f0a90a4ba2b1f26e709e23d5a9ac9be19248))
* update cd.yml ([#72](https://github.com/bamiyanapp/karuta/issues/72)) ([ff3a3ff](https://github.com/bamiyanapp/karuta/commit/ff3a3ff10bbe4f1575994d29059680e0e712fddb))
* update cd.yml ([#73](https://github.com/bamiyanapp/karuta/issues/73)) ([f68e7fd](https://github.com/bamiyanapp/karuta/commit/f68e7fd721b3ca701821437dbfe0bdeaf4a0886e))
* update cd.yml ([#74](https://github.com/bamiyanapp/karuta/issues/74)) ([b2b221f](https://github.com/bamiyanapp/karuta/commit/b2b221f6bb680718d156037c629d984e876715e8))
* update cd.yml ([#89](https://github.com/bamiyanapp/karuta/issues/89)) ([1ef81f4](https://github.com/bamiyanapp/karuta/commit/1ef81f413172865afe1f5a03e7a6929d3fdbe94a))
* update cd.yml ([#90](https://github.com/bamiyanapp/karuta/issues/90)) ([4248ad0](https://github.com/bamiyanapp/karuta/commit/4248ad0f849d2349b09a30c7c6fc5067b057e5bb))
* update cd.yml ([#91](https://github.com/bamiyanapp/karuta/issues/91)) ([3183dfa](https://github.com/bamiyanapp/karuta/commit/3183dfa1645aad2af9f7c1e85d144e85929828d0))
* update cd.yml ([#92](https://github.com/bamiyanapp/karuta/issues/92)) ([6abeb79](https://github.com/bamiyanapp/karuta/commit/6abeb79ad95f17887c95832e55164cbc89694aad))
* update cd.yml ([#94](https://github.com/bamiyanapp/karuta/issues/94)) ([f58ce70](https://github.com/bamiyanapp/karuta/commit/f58ce708457860ec2377c8879a14944ca7fe922f))
* update ci.yml ([#100](https://github.com/bamiyanapp/karuta/issues/100)) ([a348f4b](https://github.com/bamiyanapp/karuta/commit/a348f4b72211764fa29ded69e0be5ff7829dbd58))
* update ci.yml ([#101](https://github.com/bamiyanapp/karuta/issues/101)) ([f324fa9](https://github.com/bamiyanapp/karuta/commit/f324fa9c6a3b7483394c828eaf89572106c00dc4))
* update ci.yml ([#109](https://github.com/bamiyanapp/karuta/issues/109)) ([3801e6d](https://github.com/bamiyanapp/karuta/commit/3801e6db7bec73497eae08c9397609776fec97f3))
* update ci.yml ([#110](https://github.com/bamiyanapp/karuta/issues/110)) ([55c81ed](https://github.com/bamiyanapp/karuta/commit/55c81ed287409427150297c71a1eab86a0923c54))
* update ci.yml ([#63](https://github.com/bamiyanapp/karuta/issues/63)) ([e040950](https://github.com/bamiyanapp/karuta/commit/e0409509a1de3ec8942a39ae35d94dd7b87cf2c8))
* update ci.yml ([#69](https://github.com/bamiyanapp/karuta/issues/69)) ([90aafb5](https://github.com/bamiyanapp/karuta/commit/90aafb5d62da62294d3424689db493c6dd860aab))
* update ci.yml ([#77](https://github.com/bamiyanapp/karuta/issues/77)) ([10cd89f](https://github.com/bamiyanapp/karuta/commit/10cd89ff435b6acc25d27aa684b80c6d262807e9))
* update ci.yml ([#78](https://github.com/bamiyanapp/karuta/issues/78)) ([0447ca6](https://github.com/bamiyanapp/karuta/commit/0447ca6ab04d80b41f6765b73c3b7349d08a86c9))
* update ci.yml ([#79](https://github.com/bamiyanapp/karuta/issues/79)) ([9130dfe](https://github.com/bamiyanapp/karuta/commit/9130dfe37e82bbab5fc57102bc6ac048494fd896))
* update ci.yml ([#82](https://github.com/bamiyanapp/karuta/issues/82)) ([b35ff9d](https://github.com/bamiyanapp/karuta/commit/b35ff9d9e10ba6664323781aba01674299dc3012))
* update ci.yml ([#83](https://github.com/bamiyanapp/karuta/issues/83)) ([5ff89b3](https://github.com/bamiyanapp/karuta/commit/5ff89b30e31176b7999474bb82990496e29d71c9))
* update ci.yml ([#84](https://github.com/bamiyanapp/karuta/issues/84)) ([60aca66](https://github.com/bamiyanapp/karuta/commit/60aca666e13c5dbd3ac861810e5dc58d04e1a9b1))
* update ci.yml ([#86](https://github.com/bamiyanapp/karuta/issues/86)) ([1c741dc](https://github.com/bamiyanapp/karuta/commit/1c741dce55e58494ce88dfeeba966a96816ce0e5))
* update ci.yml ([#93](https://github.com/bamiyanapp/karuta/issues/93)) ([2862fa2](https://github.com/bamiyanapp/karuta/commit/2862fa2f091875e796262264965fe30cf7cdde02))
* update ci.yml ([#95](https://github.com/bamiyanapp/karuta/issues/95)) ([f15d4eb](https://github.com/bamiyanapp/karuta/commit/f15d4eb0afdf9567329454602940aef64b554699))
* update ci.yml ([#96](https://github.com/bamiyanapp/karuta/issues/96)) ([0025698](https://github.com/bamiyanapp/karuta/commit/002569883a51c82595e55181a7848281ca3ea2d9))
* update cicd-pipeline-specification.md ([#118](https://github.com/bamiyanapp/karuta/issues/118)) ([730db51](https://github.com/bamiyanapp/karuta/commit/730db51a5be4276ff27773934472688d92096fe6))
* コード生成をエージェントパイプライン化する ([5720177](https://github.com/bamiyanapp/karuta/commit/5720177272d627f33313fc4f1489b9980ac8e77c))
* コミットリントのルール修正 ([60ed0be](https://github.com/bamiyanapp/karuta/commit/60ed0be661fb84faa7e640fd528c034960f72bc3))
* 全札一覧のページタイトル修正とAgentパイプラインの復旧 ([#19](https://github.com/bamiyanapp/karuta/issues/19)) ([f0f0429](https://github.com/bamiyanapp/karuta/commit/f0f0429550f13062bf622afb6e9e09ff08ea6242))
* 稼働条件を変更 ([#59](https://github.com/bamiyanapp/karuta/issues/59)) ([bf4a06f](https://github.com/bamiyanapp/karuta/commit/bf4a06feff683bdcc709ca377b36bf1a86832370))


### Features

* **agent:** enhance agent prompt and logic for autonomous lifecycle ([7b4099f](https://github.com/bamiyanapp/karuta/commit/7b4099fcc97de104d08d3842fa1c61329d7195be))
* **agent:** restrict runner to authorized users and allow title trigger ([03e7a8d](https://github.com/bamiyanapp/karuta/commit/03e7a8dd2cb4babab85af36bf06d0e3387be25cb))
* **backup:** DynamoDB PITRの有効化と運用仕様の追記 ([#50](https://github.com/bamiyanapp/karuta/issues/50)) ([4194dc7](https://github.com/bamiyanapp/karuta/commit/4194dc73dd816ec27eb4176fca7ccc4792037b1c))
* **ci:** delete branch after successful auto-merge ([#15](https://github.com/bamiyanapp/karuta/issues/15)) ([2e19ff6](https://github.com/bamiyanapp/karuta/commit/2e19ff61f617708c5f7a243ab87754b1a8d32e73))
* **ci:** integrate auto-merge into CI workflow for better reliability ([#26](https://github.com/bamiyanapp/karuta/issues/26)) ([49af638](https://github.com/bamiyanapp/karuta/commit/49af63851ca062af9f52766ce91a0b81226d50ef))
* **ci:** restructure pipeline into CI and CD for better reliability and visibility ([4b72d8a](https://github.com/bamiyanapp/karuta/commit/4b72d8a25f39bdeb57505069ae0e16e170434342))
* improve agent pipeline reliability ([02a2472](https://github.com/bamiyanapp/karuta/commit/02a2472f9400ab8f8c3256822ff151db9247fbd6))
* **readme:** ローカルのAWSアイコンを使用するように更新 ([#49](https://github.com/bamiyanapp/karuta/issues/49)) ([d059989](https://github.com/bamiyanapp/karuta/commit/d059989f2e5ac9d37e172911ddfdf4e82a1c89f2))


## [1.12.1](https://github.com/bamiyanapp/karuta/compare/v1.12.0...v1.12.1) (2026-01-06)


### Bug Fixes

* clineのシステムプロンプトを追加 ([9282355](https://github.com/bamiyanapp/karuta/commit/928235585f3f24885f3cf9b6221b59d717182248))

# [1.12.0](https://github.com/bamiyanapp/karuta/compare/v1.11.0...v1.12.0) (2026-01-04)


### Features

* display elapsed time in history ([966231c](https://github.com/bamiyanapp/karuta/commit/966231c24d3f11a502fc1c3d0ecde14f0b41c31f))

# [1.11.0](https://github.com/bamiyanapp/karuta/compare/v1.10.0...v1.11.0) (2026-01-04)


### Features

* フェードで札と結果を切り替える ([21b0f12](https://github.com/bamiyanapp/karuta/commit/21b0f12e3c6b27003e1d14696234b46362ada1a8))

# [1.10.0](https://github.com/bamiyanapp/karuta/compare/v1.9.3...v1.10.0) (2026-01-04)


### Bug Fixes

* card not displaying on read ([169d5c5](https://github.com/bamiyanapp/karuta/commit/169d5c50f12d9a9a41a1f67ac30113a13a50280f))
* ensure next card is displayed correctly ([58c1f9f](https://github.com/bamiyanapp/karuta/commit/58c1f9f29486284bae32af9920a4f7e38e67678b))
* trigger semantic-release ([f019679](https://github.com/bamiyanapp/karuta/commit/f01967921f8d020f15118769a18b22bb5cbab389))


### Features

* Merge main with bug fixes into v1.8.0 ([ef26ce7](https://github.com/bamiyanapp/karuta/commit/ef26ce7e8d7fa792b8a67a6c91a11c46921fe648))
* Merge main with bug fixes into v1.9.3 ([1b72b99](https://github.com/bamiyanapp/karuta/commit/1b72b990452637504401a52b7acce8f0482ae383))

# [1.9.4](https://github.com/bamiyanapp/karuta/compare/v1.9.3...v1.9.4) (2026-01-04)


### Bug Fixes

* card not displaying on read ([169d5c5](https://github.com/bamiyanapp/karuta/commit/169d5c50f12d9a9a41a1f67ac30113a13a50280f))
* ensure next card is displayed correctly ([58c1f9f](https://github.com/bamiyanapp/karuta/commit/58c1f9f29486284bae32af9920a4f7e38e67678b))


## [1.9.3](https://github.com/bamiyanapp/karuta/compare/v1.9.2...v1.9.3) (2026-01-04)


### Bug Fixes

* preserve averageDifficulty during seed ([8037593](https://github.com/bamiyanapp/karuta/commit/80375939c355a8ffded749fcc364b99844a03385))


### Reverts

* restore setTimeout based implementation to fix playback issues ([aa65809](https://github.com/bamiyanapp/karuta/commit/aa658099f5ae105a2f36b40fbea3a0a1da3edea6))

## [1.9.2](https://github.com/bamiyanapp/karuta/compare/v1.9.1...v1.9.2) (2026-01-04)


### Bug Fixes

* continue animation even if audio playback fails ([95b6fb6](https://github.com/bamiyanapp/karuta/commit/95b6fb671099f2062e6f0ec86c88329bd928a182))

## [1.9.1](https://github.com/bamiyanapp/karuta/compare/v1.9.0...v1.9.1) (2026-01-04)


### Bug Fixes

* ensure phrase transition even if audio is short ([c04ede8](https://github.com/bamiyanapp/karuta/commit/c04ede8d801fa4e6b38c6d3253d7ca9468df5544))

# [1.9.0](https://github.com/bamiyanapp/karuta/compare/v1.8.0...v1.9.0) (2026-01-04)


### Features

* praise when time is faster than average ([d9abd2b](https://github.com/bamiyanapp/karuta/commit/d9abd2bad5585e1c22cb71bafd0662a684dc133d))

# [1.8.0](https://github.com/bamiyanapp/karuta/compare/v1.7.2...v1.8.0) (2026-01-04)


### Features

* show result (time and difficulty) after pressing next button ([6bd8d21](https://github.com/bamiyanapp/karuta/commit/6bd8d21eb7f41a035592791d64ebb7b10f73746e))

## [1.7.2](https://github.com/bamiyanapp/karuta/compare/v1.7.1...v1.7.2) (2026-01-04)


### Bug Fixes

* record time correctly when skipping card animation ([9e52986](https://github.com/bamiyanapp/karuta/commit/9e5298606359e55f7992e8354b5923043e502cb5))

## [1.7.1](https://github.com/bamiyanapp/karuta/compare/v1.7.0...v1.7.1) (2026-01-04)


### Bug Fixes

* 読み上げ回数がカウントアップしない問題を修正 ([871ad6c](https://github.com/bamiyanapp/karuta/commit/871ad6c4246babf06732cf2afcfc7cb45f69fc1a))

# [1.7.0](https://github.com/bamiyanapp/karuta/compare/v1.6.0...v1.7.0) (2026-01-04)


### Features

* add averageTime to all-phrases list and increase list width ([99b62e2](https://github.com/bamiyanapp/karuta/commit/99b62e226c936ad56d98344697c5511e23207fc6))

# [1.6.0](https://github.com/bamiyanapp/karuta/compare/v1.5.0...v1.6.0) (2026-01-04)


### Features

* implement sort functionality for all-phrases list ([30ff588](https://github.com/bamiyanapp/karuta/commit/30ff588b97b17da6e703f178879bcd083f0919da))

# [1.5.0](https://github.com/bamiyanapp/karuta/compare/v1.4.2...v1.5.0) (2026-01-04)


### Bug Fixes

* clear selectedCategory when navigating back from all-phrases view ([488b6c5](https://github.com/bamiyanapp/karuta/commit/488b6c5d7f9ec504601ba63fe9a71ea9f77438c0))


### Features

* add readCount to all-phrases list ([ba48feb](https://github.com/bamiyanapp/karuta/commit/ba48feb12ea181fa2a6baf5f12bc400bd6e24536))

## [1.4.2](https://github.com/bamiyanapp/karuta/compare/v1.4.1...v1.4.2) (2026-01-04)


### Bug Fixes

* remove duplicate changelog entry and format dates ([294edca](https://github.com/bamiyanapp/karuta/commit/294edcae66ab075906e9c07423bb0704d8b4720a))

## [1.4.1](https://github.com/bamiyanapp/karuta/compare/v1.4.0...v1.4.1) (2026-01-04)


### Bug Fixes

* prioritize detail view rendering over other views ([1948f48](https://github.com/bamiyanapp/karuta/commit/1948f480ed95f527d2cb2117bb89284ccba5854d))

# [1.4.0](https://github.com/bamiyanapp/karuta/compare/v1.3.0...v1.4.0) (2026-01-04)


### Features

* add all-phrases view page and update backend to return necessary data ([5d83132](https://github.com/bamiyanapp/karuta/commit/5d831323741332e788c0d2c0f4ee5f5933648355))

# [1.3.0](https://github.com/bamiyanapp/karuta/compare/v1.2.0...v1.3.0) (2026-01-04)


### Features

* use averageDifficulty for sorting easy/hard order ([b3b5f9d](https://github.com/bamiyanapp/karuta/commit/b3b5f9df53f063f2583c627bd32f061a24b2c12f))

# [1.2.0](https://github.com/bamiyanapp/karuta/compare/v1.1.1...v1.2.0) (2026-01-04)


### Features

* implement difficulty estimation logic and display ([10164e0](https://github.com/bamiyanapp/karuta/commit/10164e0f52fd26bab43a0ea727f33a4e32aaf531))

## [1.1.1](https://github.com/bamiyanapp/karuta/compare/v1.1.0...v1.1.1) (2026-01-04)


### Bug Fixes

* render changelog as markdown using react-markdown ([13a7f74](https://github.com/bamiyanapp/karuta/commit/13a7f74e6b6f1135e1a19aa8f51eb72ccd1b27bf))

# 1.0.0 (2026-01-04)


### Bug Fixes

* 1枚目の札の表示を3秒遅延させるように修正 ([3355845](https://github.com/bamiyanapp/karuta/commit/3355845f88ce789eace55bfd1ce4dcee4c3c2bd3))
* 1枚目の札の表示遅延を確実に適用 ([3612870](https://github.com/bamiyanapp/karuta/commit/361287003924b15a8331d6a09bbb68c9b77727c9))
* 1枚目の読み上げ表示を3秒遅延させ、詳細ページのスタイルと統計表示を修正 ([f31ceae](https://github.com/bamiyanapp/karuta/commit/f31ceae15b90cbfc9ce5fe6f0c326f97dae01cbd))
* Ensure latest Lambda code is deployed and fix import ([5aa35d8](https://github.com/bamiyanapp/karuta/commit/5aa35d873940965f065de4e6b8525f6ed58e3ac4))
* Fix Lambda getSignedUrl import and redeploy ([0ab104d](https://github.com/bamiyanapp/karuta/commit/0ab104de3bce06021e20ef13525af8ba0f57129c))
* Fix Polly presigned URL parameters manually ([05ff81f](https://github.com/bamiyanapp/karuta/commit/05ff81f5b42137305809bbeed3eb442cf6bfc0a7))
* Fix: Backend errors (DynamoDB keyword, speechRate, Polly engine) and Frontend undefined phrase error ([6247877](https://github.com/bamiyanapp/karuta/commit/6247877ee9b13ce5b664a04170d0725d389a1f7a))
* Fix: Replace 'カルタ' with 'かるた' in UI text ([111a669](https://github.com/bamiyanapp/karuta/commit/111a66926c48998951d651de2af4a74aa68f955c))
* lint errors ([f236ddd](https://github.com/bamiyanapp/karuta/commit/f236ddd8ca5107d9ec8a0d07798f4a7fa5d35164))
* UI: Adjust English font size in detail view and fix modal button layout for mobile ([d194f3a](https://github.com/bamiyanapp/karuta/commit/d194f3a8a59b98ebfbad2997bcbd563855961f85))
* アイコンのリンク切れ修正と読み上げスピードの基準調整 ([ed33f97](https://github.com/bamiyanapp/karuta/commit/ed33f97ec2399390a5c6ff25e8340a50322f1558))
* アニメーションのタイミングを3秒に修正し、繰り返し処理される不具合を解消 ([217edad](https://github.com/bamiyanapp/karuta/commit/217edad693bf0c76f491f3bb39c31f976a396140))
* アニメーションの不具合を修正し、タイミングを調整 ([d061022](https://github.com/bamiyanapp/karuta/commit/d061022850e974ddfb9b68cd43f94da1fdf50f11))
* アニメーション切り替え不具合と最初の札の表示遅延を修正 ([3a41c58](https://github.com/bamiyanapp/karuta/commit/3a41c58acef5ed883509caa0850f7af21fbe8cad))
* カードめくりアニメーションが2回実行される不具合を修正 ([2560eca](https://github.com/bamiyanapp/karuta/commit/2560eca6c39d949f45ca2947efa4d3eed7e20f9f))
* カードめくりアニメーションの重複実行を防止 ([a80dc84](https://github.com/bamiyanapp/karuta/commit/a80dc842bfe6f8162156b0847232704039227c52))
* カルタの札データの修正 (phrases.csv) ([5f43c46](https://github.com/bamiyanapp/karuta/commit/5f43c462741cd77dec17e94b3a50e3300d99d2ec))
* カルタ名称の表示化け対策 (notranslate追加) ([78210d9](https://github.com/bamiyanapp/karuta/commit/78210d975009bceff3e17c03ff802e9ce6356744))
* カルタ札データの復元と英語翻訳の追加 (phrases.csv) ([b74280c](https://github.com/bamiyanapp/karuta/commit/b74280cd2f16d26e258371fa9a58c2fce4a65bed))
* トップ画面のアイコン表示を修正 ([51ab226](https://github.com/bamiyanapp/karuta/commit/51ab2261a9fd3f5ce4ffbf5a685c1031c2c6c8c6))
* 詳細ページのカルタ表示スタイルを修正し、統計情報の表示を改善 ([46b0601](https://github.com/bamiyanapp/karuta/commit/46b0601361a3fcb07383b1b441084c1c0a4168d9))


### Features

* Add files via upload ([a2fbcad](https://github.com/bamiyanapp/karuta/commit/a2fbcad7bb1f93bb8a49124f7cbaa890cebdbf7e))
* CSV更新時にDynamoDBの統計情報を引き継ぐようにseed.jsを修正し、csvから統計列を削除 ([7f24486](https://github.com/bamiyanapp/karuta/commit/7f244868898510e9b9ef35fc4f900c9752c52d83))
* DynamoDBのキー構造変更（categoryをパーティションキーに変更）への対応 ([dcd5647](https://github.com/bamiyanapp/karuta/commit/dcd56476e694d3c04b3994b51c814a4ae3cec21a))
* DynamoDBのキー構造変更への対応と移行スクリプトの追加、およびgitignoreの更新 ([46efd92](https://github.com/bamiyanapp/karuta/commit/46efd9289057529e24fb84e8ccd85161ba26f499))
* Feat: Add English phrase display in detail view while keeping Japanese display in game mode ([344c895](https://github.com/bamiyanapp/karuta/commit/344c8953f050340b62aa449ed7c54bffb37a8ae1))
* JSON形式での更新履歴生成とアプリ内表示の追加 ([8c69bf7](https://github.com/bamiyanapp/karuta/commit/8c69bf7450497d891651781b1e3a58779ea65cc9))
* semantic-releaseの導入とリリースノートへのリンク追加 ([798cade](https://github.com/bamiyanapp/karuta/commit/798cadeb43ed9f3f3d6b13d7837d7bd198aea6c6))
* カルタの所要時間を計測・記録する機能を追加 ([e2734d3](https://github.com/bamiyanapp/karuta/commit/e2734d3cc744fd5a83e1f8f48f3a3527d3a0e2d3))
* カルタ説明ページ（詳細画面）の追加 ([60fef9b](https://github.com/bamiyanapp/karuta/commit/60fef9b35e144323c297b64891858fb9ac528f9d))
* コメント投稿機能と指摘一覧ページの追加 ([06af063](https://github.com/bamiyanapp/karuta/commit/06af0635bad7711b7829547e9c33d9421aad0bc3))
* めくりアニメーションをフェードイン・アウトに修正し、最初の札も遅延表示されるように修正 ([fc38466](https://github.com/bamiyanapp/karuta/commit/fc38466455fa9cbf07c848c9141479722e664751))
* めくりアニメーションをフェードイン・アウトに修正し、札の表示遅延を確実に適用 ([49816fd](https://github.com/bamiyanapp/karuta/commit/49816fd6609e6ae6e562e5cb8d1eaef643b272b0))
* 主キーを連番に変更し、CSV更新時にIDが変更されないように修正 ([bf0206e](https://github.com/bamiyanapp/karuta/commit/bf0206e2f99199124df4f673353882ca2a93b4c5))
* 全読了時の音声追加、読み上げ設定の強化、およびシステム安定性の向上 ([612be9a](https://github.com/bamiyanapp/karuta/commit/612be9a424514e285967c99e2de2d599e6c85289))
* 複数カルタ対応、UI/UXの改善、および読み上げ機能の強化 ([b595658](https://github.com/bamiyanapp/karuta/commit/b59565848a55eea601965f7d8abbd872b6bea589))
* 読み上げ5秒後にカードがめくれるアニメーションを追加 ([615b051](https://github.com/bamiyanapp/karuta/commit/615b051a185bccc919fba54f024ab0217f4fe569))
* 読み上げ中に次の札を予約できるようにUIを改善 ([f7fffd0](https://github.com/bamiyanapp/karuta/commit/f7fffd0842ce10b2decfaba59233e0ded7b90579))
* 読み上げ開始前に wadodon 音声を再生するように変更 ([cfa226d](https://github.com/bamiyanapp/karuta/commit/cfa226d7dba7c0d2affc3fe41cb2d1e57eaffe33))
* 読み上げ順のオプション（ランダム、簡単、難しい）を追加 ([e293675](https://github.com/bamiyanapp/karuta/commit/e2936757327c39292b154046a399b50b9336761f))


### BREAKING CHANGES

* Major update introduced by feat: DynamoDBのキー構造変更（categoryをパーティションキーに変更）への対応
* Major update introduced by feat: 読み上げ順のオプション（ランダム、簡単、難しい）を追加
* Major update introduced by feat: カルタの所要時間を計測・記録する機能を追加
* Major update introduced by feat: コメント投稿機能と指摘一覧ページの追加
* Major update introduced by feat: 複数カルタ対応、UI/UXの改善、および読み上げ機能の強化
