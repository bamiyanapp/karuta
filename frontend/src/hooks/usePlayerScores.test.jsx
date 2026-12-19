import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { usePlayerScores } from "./usePlayerScores";

// issue #518（取った人の記録）・#607（App.jsxから切り出し）のhookに直接の
// 単体テストが無かったため、参加者登録の上限・重複、取った人の記録と
// 取り消し・付け替え、読了時の勝者判定を固定する。
const PHRASE_A = { category: "shimonita", id: 1 };
const PHRASE_B = { category: "shimonita", id: 2 };

function setup(props = {}) {
  const base = {
    categoryKey: "shimonita",
    currentPhrase: PHRASE_A,
    isAllRead: false,
    division: "adult",
    ...props,
  };
  return renderHook((p) => usePlayerScores(p), { initialProps: base });
}

function addPlayer(result, name) {
  act(() => result.current.setNewPlayerName(name));
  act(() => result.current.addPlayer());
}

describe("usePlayerScores", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("参加者は前後の空白を除いて登録し、空・重複・7人目は受け付けない", () => {
    const { result } = setup();
    addPlayer(result, "  あき  ");
    expect(result.current.players).toEqual(["あき"]);
    expect(result.current.newPlayerName).toBe("");
    addPlayer(result, "   ");
    addPlayer(result, "あき");
    expect(result.current.players).toEqual(["あき"]);
    for (const name of ["いち", "うみ", "えり", "おと", "かえ"]) {
      addPlayer(result, name);
    }
    expect(result.current.players).toHaveLength(6);
    expect(result.current.maxPlayers).toBe(6);
    addPlayer(result, "きく");
    expect(result.current.players).toHaveLength(6);
    expect(result.current.players).not.toContain("きく");
  });

  it("取った人の記録は付け替えで前任者を減らし、同じ人の再タップで取り消す", () => {
    const { result, rerender } = setup();
    addPlayer(result, "あき");
    addPlayer(result, "いち");
    act(() => result.current.recordTaken("あき"));
    expect(result.current.currentRoundTakenBy).toBe("あき");
    act(() => result.current.recordTaken("いち"));
    expect(result.current.currentRoundTakenBy).toBe("いち");
    // 読了表示で集計を確認する（あき0・いち1）
    rerender({
      categoryKey: "shimonita",
      currentPhrase: PHRASE_A,
      isAllRead: true,
      division: "adult",
    });
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "あき", count: 0 },
      { name: "いち", count: 1 },
    ]);
    expect(result.current.scoreSummary.winners).toEqual(["いち"]);
    act(() => result.current.recordTaken("いち"));
    expect(result.current.currentRoundTakenBy).toBeNull();
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "あき", count: 0 },
      { name: "いち", count: 0 },
    ]);
    expect(result.current.scoreSummary.winners).toEqual([]);
  });

  it("札が切り替わると取った人の選択だけリセットし、スコアは残る", () => {
    const { result, rerender } = setup();
    addPlayer(result, "あき");
    act(() => result.current.recordTaken("あき"));
    rerender({
      categoryKey: "shimonita",
      currentPhrase: PHRASE_B,
      isAllRead: true,
      division: "adult",
    });
    expect(result.current.currentRoundTakenBy).toBeNull();
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "あき", count: 1 },
    ]);
  });

  it("現在の札が無いときは記録せず、集計は読了時かつ子ども区分以外でのみ出す", () => {
    const { result, rerender } = setup({ currentPhrase: null });
    addPlayer(result, "あき");
    act(() => result.current.recordTaken("あき"));
    expect(result.current.currentRoundTakenBy).toBeNull();
    expect(result.current.scoreSummary).toBeNull();
    rerender({
      categoryKey: "shimonita",
      currentPhrase: PHRASE_A,
      isAllRead: true,
      division: "kids",
    });
    expect(result.current.scoreSummary).toBeNull();
    rerender({
      categoryKey: "shimonita",
      currentPhrase: PHRASE_A,
      isAllRead: true,
      division: "adult",
    });
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "あき", count: 0 },
    ]);
  });

  it("参加者を外すと全カテゴリのスコアからも消え、リセットは現在カテゴリのみ", () => {
    const { result, rerender } = setup();
    addPlayer(result, "あき");
    addPlayer(result, "いち");
    act(() => result.current.recordTaken("あき"));
    rerender({
      categoryKey: "other",
      currentPhrase: PHRASE_B,
      isAllRead: false,
      division: "adult",
    });
    act(() => result.current.recordTaken("あき"));
    act(() => result.current.removePlayer("あき"));
    expect(result.current.players).toEqual(["いち"]);
    rerender({
      categoryKey: "shimonita",
      currentPhrase: PHRASE_B,
      isAllRead: true,
      division: "adult",
    });
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "いち", count: 0 },
    ]);
    act(() => result.current.recordTaken("いち"));
    act(() => result.current.resetCategoryScores());
    expect(result.current.scoreSummary.entries).toEqual([
      { name: "いち", count: 0 },
    ]);
  });
});
