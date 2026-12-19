import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../api/endpoints", () => ({ getVersion: vi.fn() }));

import { getVersion } from "../api/endpoints";
import useBackendVersion from "./useBackendVersion";

// issue #1462: バックエンドのバージョン取得は付加情報のため、
// 取得できればその値を返し、失敗・空応答では静かにnullのままにする。
describe("useBackendVersion", () => {
  beforeEach(() => { vi.mocked(getVersion).mockReset(); });

  it("取得できたらバックエンドのバージョンを返す", async () => {
    vi.mocked(getVersion).mockResolvedValue({ version: "1.2.3" });
    const { result } = renderHook(() => useBackendVersion());
    expect(result.current).toBeNull();
    await waitFor(() => expect(result.current).toEqual({ version: "1.2.3" }));
  });

  it("取得に失敗してもエラーにせずnullのままにする", async () => {
    vi.mocked(getVersion).mockRejectedValue(new Error("network"));
    const { result } = renderHook(() => useBackendVersion());
    await waitFor(() => expect(getVersion).toHaveBeenCalledTimes(1));
    await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
    expect(result.current).toBeNull();
  });

  it("空の応答ではnullのままにする", async () => {
    vi.mocked(getVersion).mockResolvedValue(null);
    const { result } = renderHook(() => useBackendVersion());
    await act(async () => {});
    expect(result.current).toBeNull();
  });

  it("アンマウント後に応答が来ても状態を更新しない", async () => {
    let resolve;
    vi.mocked(getVersion).mockReturnValue(new Promise((r) => { resolve = r; }));
    const { result, unmount } = renderHook(() => useBackendVersion());
    unmount();
    await act(async () => { resolve({ version: "9.9.9" }); });
    expect(result.current).toBeNull();
  });
});
