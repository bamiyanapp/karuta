# DynamoDBテーブル定義書（自動生成）

このファイルは`backend/serverless.yml`と`backend/serverless-data.yml`の`AWS::DynamoDB::Table`リソース定義から`scripts/docs/generate-dynamodb-tables.js`によって自動生成される。手動で編集しないこと。再生成するには`node scripts/docs/generate-dynamodb-tables.js`を実行する（[issue #903](https://github.com/bamiyanapp/karuta/issues/903)）。

ORM（Prisma/TypeORM等）は使わずAWS SDKを直接呼び出す構成のため、外部キー制約に基づく古典的なER図は対象外とし、各テーブルのキー構造のみを一覧化する。

## karuta-comments

- リソース名（CloudFormation）: `CommentsTable`
- キースキーマ: id (HASH)
- GSI: `phraseId-createdAt-index`（phraseId (HASH), createdAt (RANGE)）

## karuta-phrases

- リソース名（CloudFormation）: `KarutaTable`
- キースキーマ: category (HASH), id (RANGE)

## karuta-polly-cache

- リソース名（CloudFormation）: `PollyCacheTable`
- キースキーマ: id (HASH)
- TTL: `ttl`属性（有効）

## karuta-quiz-room-connections

- リソース名（CloudFormation）: `QuizRoomConnectionsTable`
- キースキーマ: connectionId (HASH)
- GSI: `roomId-index`（roomId (HASH)）
- TTL: `ttl`属性（有効）

## karuta-quiz-rooms

- リソース名（CloudFormation）: `QuizRoomsTable`
- キースキーマ: roomId (HASH)
- TTL: `ttl`属性（有効）

## karuta-rate-limit-${sls:stage}

- リソース名（CloudFormation）: `RateLimitTable`
- キースキーマ: limitKey (HASH)
- TTL: `expiresAt`属性（有効）

## 属性一覧（ER図）

<details>
<summary>ソースを表示（mermaid記法）</summary>

```mermaid
erDiagram
    "karuta-comments" {
        string id PK
        string phraseId "GSI: phraseId-createdAt-index"
        string createdAt "GSI: phraseId-createdAt-index"
    }
    "karuta-phrases" {
        string category PK
        string id "ソートキー"
    }
    "karuta-polly-cache" {
        string id PK
    }
    "karuta-quiz-room-connections" {
        string connectionId PK
        string roomId "GSI: roomId-index"
    }
    "karuta-quiz-rooms" {
        string roomId PK
    }
    "karuta-rate-limit-${sls:stage}" {
        string limitKey PK
    }
```

上記の```mermaid```ブロックはPR差分ビュー・API経由でのファイル取得等ではテキストのまま表示され図として確認できない（[#824](https://github.com/bamiyanapp/karuta/issues/824)）。ソースはこのまま維持しつつ、下記は`enable_mermaid_render` job（[docs/cicd-pipeline-specification.md](../cicd-pipeline-specification.md)参照）が`main`へのマージのたびに再レンダリングし、`docs-diagrams`ブランチの`latest/`へ上書き公開している画像（常に最新版）。

</details>

![DynamoDBテーブル ER図 (rendered)](https://raw.githubusercontent.com/bamiyanapp/karuta/docs-diagrams/latest/dynamodb-tables.png)

テーブル間に外部キー制約は無いが、アプリケーションコード上は`roomId`が`karuta-quiz-rooms`と`karuta-quiz-room-connections`（GSI `roomId-index`）をまたいで使われており、緩やかな関連を持つ（図には正式なリレーションとして描画しない）。
