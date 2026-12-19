import { describe, expect, it } from "vitest";
import buildCspDefault, { buildCsp } from "./csp.js";

// CSPの正本（issue #2189）。本番ヘッダーとE2Eプレビューが同じ値を読むため、
// 緩い方向への変更（unsafe-inline・ワイルドカードの追加）や、読み上げ音声・
// API接続に必要な許可の欠落を回帰テストで固定する。
describe("buildCsp", () => {
  it("既定ではscript-srcはselfのみで、unsafe-inlineやunsafe-evalを含まない", () => {
    const csp = buildCsp();
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).not.toContain("unsafe-eval");
    // style-srcのunsafe-inlineはReactのstyle属性のため意図的に許可している
    expect(csp).toContain("style-src 'self' 'unsafe-inline'");
    expect(csp.match(/unsafe-inline/g)).toHaveLength(1);
  });

  it("読み上げ音声（data:）とAPI Gateway接続に必要な許可を含む", () => {
    const csp = buildCsp();
    expect(csp).toContain("media-src 'self' data: blob:");
    expect(csp).toContain("https://*.execute-api.ap-northeast-1.amazonaws.com");
    expect(csp).toContain("wss://*.execute-api.ap-northeast-1.amazonaws.com");
  });

  it("埋め込み・base・form送信先を絞る", () => {
    const csp = buildCsp();
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("worker-src 'self'");
    expect(csp).toContain("manifest-src 'self'");
  });

  it("extraは既存ディレクティブへ追加し、新規ディレクティブも足せる", () => {
    const csp = buildCsp({ "connect-src": ["https://example.com"], "report-uri": ["/csp-report"] });
    expect(csp).toContain("connect-src 'self' https://*.execute-api.ap-northeast-1.amazonaws.com wss://*.execute-api.ap-northeast-1.amazonaws.com https://example.com");
    expect(csp).toContain("report-uri /csp-report");
    // extraなしの呼び出しへ影響しない（正本を書き換えない）
    expect(buildCsp()).not.toContain("example.com");
  });

  it("既定エクスポートはbuildCsp()と同じ文字列", () => {
    expect(buildCspDefault).toBe(buildCsp());
  });
});
