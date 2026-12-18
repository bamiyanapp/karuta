import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createBooleanStore } from "./booleanStore";

// gameplayActivity・pdfExportStatusの土台（karuta#1961で共通化）。
// PWA更新プロンプトの表示抑制がこのstoreの通知に依存するため、
// 初期値・更新通知・購読解除を回帰テストで固定する。
describe("createBooleanStore", () => {
  it("初期値は既定でfalse、指定すればその値になる", () => {
    const a = createBooleanStore();
    const b = createBooleanStore(true);
    expect(renderHook(() => a.useValue()).result.current).toBe(false);
    expect(renderHook(() => b.useValue()).result.current).toBe(true);
  });

  it("setValueで購読中のhookへ新しい値が伝わる", () => {
    const store = createBooleanStore(false);
    const { result } = renderHook(() => store.useValue());
    act(() => store.setValue(true));
    expect(result.current).toBe(true);
    act(() => store.setValue(false));
    expect(result.current).toBe(false);
  });

  it("store同士は独立している（プレイ中と印刷画面の抑制が混ざらない）", () => {
    const gameplay = createBooleanStore(false);
    const print = createBooleanStore(false);
    const g = renderHook(() => gameplay.useValue());
    const p = renderHook(() => print.useValue());
    act(() => gameplay.setValue(true));
    expect(g.result.current).toBe(true);
    expect(p.result.current).toBe(false);
  });

  it("アンマウント後のsetValueでも例外にならない", () => {
    const store = createBooleanStore(false);
    const { unmount } = renderHook(() => store.useValue());
    unmount();
    expect(() => store.setValue(true)).not.toThrow();
  });
});
