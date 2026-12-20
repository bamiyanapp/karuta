import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import QuizCompletionScreen from "./QuizCompletionScreen";

const summary = {
  totalTime: 12.345,
  fastest: { phrase: "あ", elapsedTime: 0.5 },
  slowest: { phrase: "ん", elapsedTime: 3 },
};

describe("QuizCompletionScreen（全札読了時の集計表示）", () => {
  it("単独優勝と各プレイヤーの枚数、所要時間の集計を表示する", () => {
    render(
      <QuizCompletionScreen
        sessionSummary={summary}
        scoreSummary={{ winners: ["花子"], entries: [{ name: "花子", count: 3 }, { name: "太郎", count: 1 }] }}
        restartCategory={() => {}}
      />,
    );
    expect(screen.getByText(/優勝: 花子/)).toBeInTheDocument();
    expect(screen.getByText("12.35秒")).toBeInTheDocument();
    expect(screen.getAllByText(/花子/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/3枚/)).toBeInTheDocument();
  });

  it("同点優勝は全員を並べて同点と示す", () => {
    render(
      <QuizCompletionScreen
        sessionSummary={null}
        scoreSummary={{ winners: ["花子", "太郎"], entries: [] }}
        restartCategory={() => {}}
      />,
    );
    expect(screen.getByText(/優勝: 花子・太郎（同点）/)).toBeInTheDocument();
    expect(screen.queryByText("合計所要時間")).not.toBeInTheDocument();
  });

  it("記録が無ければ優勝者を出さず、再開ボタンだけ使える", () => {
    const restartCategory = vi.fn();
    render(
      <QuizCompletionScreen
        sessionSummary={null}
        scoreSummary={{ winners: [], entries: [] }}
        restartCategory={restartCategory}
      />,
    );
    expect(screen.getByText("取った札の記録はありません")).toBeInTheDocument();
    fireEvent.click(screen.getByText("もう一度最初から遊ぶ"));
    expect(restartCategory).toHaveBeenCalledTimes(1);
  });

  it("スコア集計自体が無くても完了画面を表示する", () => {
    render(<QuizCompletionScreen sessionSummary={summary} scoreSummary={null} restartCategory={() => {}} />);
    expect(screen.getByText(/おめでとう/)).toBeInTheDocument();
    expect(screen.queryByText(/優勝/)).not.toBeInTheDocument();
  });
});
