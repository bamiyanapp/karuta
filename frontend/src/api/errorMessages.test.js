import { describe, expect, it } from "vitest";
import { messageForError } from "./errorMessages";
import { ApiError } from "./client";

// 利用者へ見せるエラー文言は、内部メッセージではなくApiErrorの種別から選ぶ
// （issue #2190）。種別ごとの文言と、未知のエラーで内部文言を漏らさないことを固定する。
describe("messageForError", () => {
  it("通信失敗は電波の案内になる", () => {
    const error = new ApiError("network", "fetch failed: https://internal.example");
    expect(messageForError(error)).toBe(
      "通信できませんでした。電波の良い場所でもう一度お試しください。"
    );
  });

  it("HTTPエラーはサーバーの案内になり、内部文言を含まない", () => {
    const error = new ApiError("http", "DynamoDB ValidationException", {
      status: 500,
    });
    const message = messageForError(error);
    expect(message).toBe(
      "サーバーで問題が発生しました。少し待ってからもう一度お試しください。"
    );
    expect(message).not.toContain("DynamoDB");
  });

  it("429は本日の利用上限の案内になる", () => {
    const error = new ApiError("http", "Too Many Requests", { status: 429 });
    expect(messageForError(error)).toBe(
      "本日の利用上限に達しました。明日もう一度お試しください。"
    );
  });

  it("ApiErrorでない例外は既定文言になり、内部文言を漏らさない", () => {
    const message = messageForError(new Error("secret stack detail"));
    expect(message).not.toContain("secret");
    expect(message.length).toBeGreaterThan(0);
  });
});
