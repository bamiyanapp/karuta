import { afterEach, describe, expect, it } from "vitest";
import { clearRoomIdParam, setRoomIdParam } from "./quizRoomUrl";
import { phraseKey } from "./phraseKey";

// クイズ大会の?roomId=読み書き（issue #800で集約）と札キーの形式は、
// 既読判定・早押しリセット・参加導線が暗黙に一致を前提にしているため、
// 他のクエリパラメータ保持を含めて回帰テストで固定する。
describe("quizRoomUrl", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("roomIdを設定し、他のクエリパラメータを保持する", () => {
    window.history.pushState({}, "", "/?view=quiz");
    setRoomIdParam("ABC123");
    const params = new URLSearchParams(window.location.search);
    expect(params.get("roomId")).toBe("ABC123");
    expect(params.get("view")).toBe("quiz");
  });

  it("既存のroomIdは上書きされる", () => {
    window.history.pushState({}, "", "/?roomId=OLD");
    setRoomIdParam("NEW");
    expect(new URLSearchParams(window.location.search).get("roomId")).toBe("NEW");
  });

  it("roomIdだけを取り除き、他のクエリパラメータを残す", () => {
    window.history.pushState({}, "", "/?view=quiz&roomId=ABC123");
    clearRoomIdParam();
    const params = new URLSearchParams(window.location.search);
    expect(params.get("roomId")).toBeNull();
    expect(params.get("view")).toBe("quiz");
  });

  it("他にクエリが無ければクエリ自体を取り除く", () => {
    window.history.pushState({}, "", "/?roomId=ABC123");
    clearRoomIdParam();
    expect(window.location.search).toBe("");
    expect(window.location.pathname).toBe("/");
  });
});

describe("phraseKey", () => {
  it("カテゴリとIDをコロンでつないだ形式になる", () => {
    expect(phraseKey({ category: "shimonita", id: 12 })).toBe("shimonita:12");
  });

  it("同じIDでもカテゴリが違えば別のキーになる", () => {
    expect(phraseKey({ category: "a", id: 1 })).not.toBe(
      phraseKey({ category: "b", id: 1 })
    );
  });
});
