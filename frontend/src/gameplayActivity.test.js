import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { setGameplayActive, useGameplayActive } from "./gameplayActivity";

// issue #1000: プレイ中はPWA更新プロンプトの「更新する」を出さないためのstore。
// 初期値とプレイ開始・終了に伴う切り替えを固定する
// （土台のbooleanStore自体は別テストで検証済み）。
describe("gameplayActivity", () => {
  afterEach(() => {
    act(() => setGameplayActive(false));
  });

  it("初期値はfalse（プレイしていない）", () => {
    expect(renderHook(() => useGameplayActive()).result.current).toBe(false);
  });

  it("プレイ開始でtrue、終了でfalseへ戻る", () => {
    const { result } = renderHook(() => useGameplayActive());
    act(() => setGameplayActive(true));
    expect(result.current).toBe(true);
    act(() => setGameplayActive(false));
    expect(result.current).toBe(false);
  });

  it("複数の購読者へ同じ値が伝わる", () => {
    const a = renderHook(() => useGameplayActive());
    const b = renderHook(() => useGameplayActive());
    act(() => setGameplayActive(true));
    expect(a.result.current).toBe(true);
    expect(b.result.current).toBe(true);
  });
});
