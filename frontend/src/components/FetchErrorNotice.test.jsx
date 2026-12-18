import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FetchErrorNotice from "./FetchErrorNotice";
import ViewHeader from "./ViewHeader";

// 取得失敗の表示（issue #2190）と各画面共通ヘッダーの回帰テスト。
// 「読み込み中」「0件」と取得失敗を区別し、再試行できることを固定する。
describe("FetchErrorNotice", () => {
  it("エラーメッセージをalertとして出し、再試行ボタンでonRetryが呼ばれる", () => {
    const onRetry = vi.fn();
    render(<FetchErrorNotice message="取得できませんでした" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("取得できませんでした");
    fireEvent.click(screen.getByRole("button", { name: "再試行する" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("ViewHeader", () => {
  it("タイトルを見出しで出し、戻るボタンでonBackが呼ばれる", () => {
    const onBack = vi.fn();
    render(<ViewHeader onBack={onBack} title="指摘一覧" />);
    expect(
      screen.getByRole("heading", { name: "指摘一覧" })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "← 戻る" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("noPrint指定で印刷除外クラスが付く", () => {
    const { container } = render(
      <ViewHeader onBack={() => {}} title="絵札印刷" noPrint />
    );
    expect(container.querySelector("header").className).toContain("no-print");
  });
});
