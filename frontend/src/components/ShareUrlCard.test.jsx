import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import QRCode from "qrcode";
import ShareUrlCard from "./ShareUrlCard";

const notify = vi.fn();
vi.mock("./NotificationProvider", () => ({ useNotify: () => notify }));
vi.mock("qrcode", () => ({ default: { toDataURL: vi.fn() } }));

// issue #1429でクイズ大会ルーム招待とアプリ共有に共用化されたカード。
// QR生成やクリップボードが使えない環境でも、URLを手でコピーできることが要。
describe("ShareUrlCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    QRCode.toDataURL.mockResolvedValue("data:image/png;base64,fake");
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
  });
  afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });

  it("コードとQRと読み取り専用URLを表示する", async () => {
    render(<ShareUrlCard url="https://example.com/?roomId=ABC" codeLabel="ルームコード" codeValue="ABC" qrAltText="参加用QRコード" />);
    expect(screen.getByText("ルームコード")).toBeInTheDocument();
    expect(screen.getByText("ABC")).toBeInTheDocument();
    expect(await screen.findByAltText("参加用QRコード")).toHaveAttribute("src", "data:image/png;base64,fake");
    const input = screen.getByLabelText("共有URL");
    expect(input).toHaveValue("https://example.com/?roomId=ABC");
    expect(input).toHaveAttribute("readonly");
  });

  it("コード指定が無ければコード欄を出さない", async () => {
    render(<ShareUrlCard url="https://example.com/" />);
    expect(await screen.findByAltText("共有用QRコード")).toBeInTheDocument();
    expect(screen.queryByText("ルームコード")).not.toBeInTheDocument();
  });

  it("コピー成功で表示が変わり、2秒後に戻る", async () => {
    vi.useFakeTimers();
    render(<ShareUrlCard url="https://example.com/" />);
    await act(async () => {});
    fireEvent.click(screen.getByRole("button", { name: "コピー" }));
    await act(async () => {});
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("https://example.com/");
    expect(screen.getByRole("button", { name: "コピーしました" })).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole("button", { name: "コピー" })).toBeInTheDocument();
  });

  it("コピー失敗では手動コピーを案内する通知を出す", async () => {
    navigator.clipboard.writeText.mockRejectedValue(new Error("denied"));
    render(<ShareUrlCard url="https://example.com/" />);
    fireEvent.click(screen.getByRole("button", { name: "コピー" }));
    await act(async () => {});
    expect(notify).toHaveBeenCalledWith(expect.objectContaining({ type: "error", message: expect.stringContaining("手動でコピー") }));
    expect(screen.getByRole("button", { name: "コピー" })).toBeInTheDocument();
  });

  it("QR生成に失敗してもURLとコピーボタンは使える", async () => {
    QRCode.toDataURL.mockRejectedValue(new Error("qr failed"));
    render(<ShareUrlCard url="https://example.com/" />);
    await act(async () => {});
    expect(screen.queryByAltText("共有用QRコード")).not.toBeInTheDocument();
    expect(screen.getByLabelText("共有URL")).toHaveValue("https://example.com/");
    expect(screen.getByRole("button", { name: "コピー" })).toBeEnabled();
  });
});
