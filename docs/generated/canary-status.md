# canary運用状態

このファイルは`promote-canary.yml`のstatus job（1日1回のスケジュール実行、issue #1809）が自動更新する。手動で編集しないこと。

最終更新日時: 2026-12-25 05:38:14 JST。

| 項目 | 値 |
|---|---|
| canary_weight（canaryへ振り分ける割合） | 10% |
| force_stable（管理者ロールバック中か） | false |
| canary_queue_pending（反映待ちのマージがあるか） | false |
| canaryスタックが存在するか | true |
| stableの最終更新 | 2026-12-20 04:05:22 JST |
| stableの配信中バージョン | 1.138.3 |
| canaryの最終更新 | 2026-12-25 05:33:20 JST |
| canaryの配信中バージョン | 1.139.0 |
| 本番昇格の条件を満たす日時（この日時を過ぎたcron発火で初めて昇格する） | 2026-12-26 01:33:20 JST以降 |
| 次回のpromote-canary.yml cron発火予定（発火しても上記条件未達なら何もしない） | 2026-12-26 00:00:00 JST |
| 直近のpromote-canary.yml実行 | [run 51661817054](https://github.com/bamiyanapp/karuta/actions/runs/51661817054)（2026-12-25 05:29:39 JST、結果: （取得できなかった）） |

## canaryに反映済み・stable昇格待ちの変更

stableの最終更新からcanaryの最終更新までの間にmainへマージされたPRの一覧。これらはすでにcanary（canary_weightの割合）には反映済みだが、まだstable（残りの割合）には昇格していない。

- [#2724 feat(ci): Claude自動着手（ready-for-auto・@claude）を導入する](https://github.com/bamiyanapp/karuta/pull/2724)

## キューイング中の変更

canary最終更新以降にmainへマージされたPRの一覧。canaryにもまだ反映されていない。これらは次回canary更新時にまとめて反映される。

（該当するPRが見つからなかった）
