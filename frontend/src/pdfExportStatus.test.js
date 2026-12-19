import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { setPrintScreenActive, useIsPrintScreenActive } from "./pdfExportStatus";

// issue #473: 絵札PDF印刷画面を開いている間、PWA更新プロンプトの
// オフライン通知を抑制するためのstore。初期値と画面の開閉に伴う
// 切り替えを固定する（土台のbooleanStore自体は別テストで検証済み）。
describe("pdfExportStatus", () => {
  afterEach(() => {
    act(() => setPrintScreenActive(false));
  });

  it("初期値はfalse（印刷画面を開いていない）", () => {
    expect(renderHook(() => useIsPrintScreenActive()).result.current).toBe(false);
  });

  it("印刷画面を開くとtrue、閉じるとfalseへ戻る", () => {
    const { result } = renderHook(() => useIsPrintScreenActive());
    act(() => setPrintScreenActive(true));
    expect(result.current).toBe(true);
    act(() => setPrintScreenActive(false));
    expect(result.current).toBe(false);
  });

  it("複数の購読者へ同じ値が伝わる", () => {
    const a = renderHook(() => useIsPrintScreenActive());
    const b = renderHook(() => useIsPrintScreenActive());
    act(() => setPrintScreenActive(true));
    expect(a.result.current).toBe(true);
    expect(b.result.current).toBe(true);
  });
});
