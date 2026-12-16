# canary運用状態

このファイルは`promote-canary.yml`のstatus job（1日1回のスケジュール実行、issue #1809）が自動更新する。手動で編集しないこと。

最終更新日時: 2026-12-16 09:15:40 JST。

| 項目 | 値 |
|---|---|
| canary_weight（canaryへ振り分ける割合） | 10% |
| force_stable（管理者ロールバック中か） | false |
| canary_queue_pending（反映待ちのマージがあるか） | false |
| canaryスタックが存在するか | false |
| stableの最終更新 | （stableスタックが存在しない） |
| stableの配信中バージョン | 1.137.0 |
| 次回のpromote-canary.yml cron発火予定 | 2026-12-17 00:00:00 JST |
| 直近のpromote-canary.yml実行 | [run 49680951732](https://github.com/bamiyanapp/karuta/actions/runs/49680951732)（2026-12-16 09:11:00 JST、結果: （取得できなかった）） |

canaryスタックは現在存在しない。マージ済みでキュー待ち（canary_queue_pending=true）であれば、次回のpromote-canary.yml実行で最新main HEADがcanaryへデプロイされる。
## canary運用状態

| 項目 | 値 |
|---|---|
| canary_weight（canaryへ振り分ける割合） | 10% |
| force_stable（管理者ロールバック中か） | false |
| canary_queue_pending（反映待ちのマージがあるか） | false |
| canaryスタックが存在するか | false |
| stableの配信中バージョン | 1.137.0 |
| canaryの配信中バージョン | ⚠️ 不一致（backend: （未設定） / frontend: 1.137.0） |
| 直近のpromote-canary.yml実行 | [run 49536513209](https://github.com/bamiyanapp/karuta/actions/runs/49536513209)（2026-12-15 21:08:43 JST、結果: success） |
## canary運用状態

| 項目 | 値 |
|---|---|
| canary_weight（canaryへ振り分ける割合） | 10% |
| force_stable（管理者ロールバック中か） | false |
| canary_queue_pending（反映待ちのマージがあるか） | false |
| canaryスタックが存在するか | false |
| stableの配信中バージョン | 1.137.0 |
| canaryの配信中バージョン | ⚠️ 不一致（backend: （未設定） / frontend: 1.137.0） |
| 直近のpromote-canary.yml実行 | [run 49675924738](https://github.com/bamiyanapp/karuta/actions/runs/49675924738)（2026-12-16 08:39:40 JST、結果: （取得できなかった）） |
## canary運用状態

| 項目 | 値 |
|---|---|
| canary_weight（canaryへ振り分ける割合） | 10% |
| force_stable（管理者ロールバック中か） | false |
| canary_queue_pending（反映待ちのマージがあるか） | false |
| canaryスタックが存在するか | false |
| stableの配信中バージョン | 1.137.0 |
| canaryの配信中バージョン | ⚠️ 不一致（backend: （未設定） / frontend: 1.137.0） |
| 直近のpromote-canary.yml実行 | [run 49680951732](https://github.com/bamiyanapp/karuta/actions/runs/49680951732)（2026-12-16 09:11:00 JST、結果: （取得できなかった）） |
