import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useLocalStorageState } from "./useLocalStorageState";
import { useSessionStorageState } from "./useSessionStorageState";
import { useValueChange } from "./useValueChange";

// 設定・進行状態の永続化hookと値変化検知hookは複数画面の土台のため、
// 初期値の読み取り・保存・parse/format・変化通知を回帰テストで固定する。
describe("useLocalStorageState", () => {
  beforeEach(() => localStorage.clear());

  it("保存が無ければ既定値を使い、変更すると保存される", () => {
    const { result } = renderHook(() => useLocalStorageState("theme", "light"));
    expect(result.current[0]).toBe("light");
    act(() => result.current[1]("dark"));
    expect(result.current[0]).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("保存済みの値を初期値として読む", () => {
    localStorage.setItem("theme", "dark");
    const { result } = renderHook(() => useLocalStorageState("theme", "light"));
    expect(result.current[0]).toBe("dark");
  });

  it("parse/formatでJSON等の変換ができる", () => {
    localStorage.setItem("scores", JSON.stringify({ a: 1 }));
    const { result } = renderHook(() =>
      useLocalStorageState("scores", {}, JSON.parse, JSON.stringify)
    );
    expect(result.current[0]).toEqual({ a: 1 });
    act(() => result.current[1]({ a: 2 }));
    expect(JSON.parse(localStorage.getItem("scores"))).toEqual({ a: 2 });
  });
});

describe("useSessionStorageState", () => {
  beforeEach(() => sessionStorage.clear());

  it("保存が無ければ既定値を使い、変更するとJSONでsessionStorageへ保存される", () => {
    const { result } = renderHook(() => useSessionStorageState("room", ""));
    expect(result.current[0]).toBe("");
    act(() => result.current[1]("ABC123"));
    expect(JSON.parse(sessionStorage.getItem("room"))).toBe("ABC123");
    expect(localStorage.getItem("room")).toBeNull();
  });

  it("壊れたJSONが保存されていても既定値へ戻る", () => {
    sessionStorage.setItem("room", "{broken");
    const { result } = renderHook(() => useSessionStorageState("room", "fallback"));
    expect(result.current[0]).toBe("fallback");
  });
});

describe("useValueChange", () => {
  it("初回は呼ばれず、値が変わったときだけ前回値と一緒に呼ばれる", () => {
    const changes = [];
    const { rerender } = renderHook(
      ({ value }) => useValueChange(value, (next, prev) => changes.push([next, prev])),
      { initialProps: { value: "a" } }
    );
    expect(changes).toEqual([]);
    rerender({ value: "a" });
    expect(changes).toEqual([]);
    rerender({ value: "b" });
    expect(changes).toEqual([["b", "a"]]);
    rerender({ value: "c" });
    expect(changes).toEqual([
      ["b", "a"],
      ["c", "b"],
    ]);
  });
});
