import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ResultCard from "./ResultCard";

const result = {
  time: 1.234,
  isFast: true,
  difficulty: 2.5,
  answer: "あきのたの",
  explanation: "天智天皇の歌です。",
};

describe("ResultCard（1札の読み上げ結果画面、issue #607）", () => {
  it("所要時間・速さバッジ・難易度・答えと解説を表示する", () => {
    render(<ResultCard result={result} division="adult" />);
    expect(screen.getByText(/1\.23/)).toBeInTheDocument();
    expect(screen.getByText(/平均より速い/)).toBeInTheDocument();
    expect(screen.getByText("難易度レベル")).toBeInTheDocument();
    expect(screen.getByText("2.50")).toBeInTheDocument();
    expect(screen.getByText("あきのたの")).toBeInTheDocument();
    expect(screen.getByText("天智天皇の歌です。")).toBeInTheDocument();
  });

  it("kids区分では難易度レベルを出さない", () => {
    render(<ResultCard result={result} division="kids" />);
    expect(screen.queryByText("難易度レベル")).not.toBeInTheDocument();
    expect(screen.queryByText("2.50")).not.toBeInTheDocument();
    expect(screen.getByText("あきのたの")).toBeInTheDocument();
  });

  it("平均より速くないときはバッジを出さない", () => {
    render(<ResultCard result={{ ...result, isFast: false }} division="adult" />);
    expect(screen.queryByText(/平均より速い/)).not.toBeInTheDocument();
  });

  it("答え・解説が「-」や空なら見出しごと出さない", () => {
    render(<ResultCard result={{ ...result, answer: "-", explanation: "" }} division="adult" />);
    expect(screen.queryByText("答え")).not.toBeInTheDocument();
    expect(screen.queryByText("解説")).not.toBeInTheDocument();
  });

  it("結果が無ければ何も表示しない", () => {
    const { container } = render(<ResultCard result={null} division="adult" />);
    expect(container).toBeEmptyDOMElement();
  });
});
