// issue #2781: ErrorBoundaryが例外を捕まえたとき、カナリー版からstable版へ戻す退避先。
// 配信側のCloudFront Functionは、パスが「/」で終わるときだけindex.htmlを補う
// （infra/serverless.yml）。「/stable?…」のように「/」が無いと、S3の存在しないキー
// `stable` を取りに行き、S3は404ではなくAccessDeniedを返す（GetObjectのみ許可のため）。
// そのため、必ず「/stable/」で終える。現在のクエリ文字列（カテゴリ選択等の状態）は維持する
export function buildStableFallbackUrl(search) {
  return `/stable/${search ?? ''}`;
}
