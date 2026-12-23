import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import QuizRoomActionsPanel from "./QuizRoomActionsPanel";

// #607で切り出された操作パネルに直接の単体テストが無かったため固定する。
// ルーム開設中は接続状態の警告・再接続・ルーム情報・早押し判定を、
// 未開設時は作成/再開ボタンと参加者登録の出し分けを検証する
const baseProps = {
  quizRoom: null,
  quizRoomConnectionStatus: "connected",
  reconnectQuizRoom: vi.fn(),
  setView: vi.fn(),
  quizRoomBuzzedBy: null,
  currentPhrase: null,
  judgeQuizRoomBuzz: vi.fn(),
  division: "adult",
  adminSessionRoomId: null,
  isRestoringAdminSession: false,
  switchToAdminMode: vi.fn(),
  createQuizRoom: vi.fn(),
  creatingQuizRoom: false,
  quizRoomCreateError: "",
  adminSessionRestoreError: "",
  showPlayerRegistration: false,
  setShowPlayerRegistration: vi.fn(),
  players: [],
  removePlayer: vi.fn(),
  newPlayerName: "",
  setNewPlayerName: vi.fn(),
  addPlayer: vi.fn(),
  maxPlayers: 8,
};

describe("QuizRoomActionsPanel（クイズ大会モード操作パネル、issue #607）", () => {
  it("未開設では作成ボタンと参加者登録を出し、作成を呼べる", () => {
    const createQuizRoom = vi.fn();
    render(<QuizRoomActionsPanel {...baseProps} createQuizRoom={createQuizRoom} />);
    fireEvent.click(screen.getByRole("button", { name: "クイズ大会のルームを作成する" }));
    expect(createQuizRoom).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "取った人を記録する" })).toBeInTheDocument();
  });

  it("再開できるセッションがあれば作成ではなく再開を出し、kidsでは参加者登録を出さない", () => {
    const switchToAdminMode = vi.fn();
    render(
      <QuizRoomActionsPanel
        {...baseProps}
        division="kids"
        adminSessionRoomId="room-1"
        switchToAdminMode={switchToAdminMode}
      />,
    );
    expect(screen.queryByRole("button", { name: "クイズ大会のルームを作成する" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "クイズ大会のルームを再開する" }));
    expect(switchToAdminMode).toHaveBeenCalledWith("room-1");
    expect(screen.queryByRole("button", { name: "取った人を記録する" })).not.toBeInTheDocument();
  });

  it("開設中で接続が正常なら警告を出さず、ルーム情報へ遷移できる", () => {
    const setView = vi.fn();
    render(<QuizRoomActionsPanel {...baseProps} quizRoom={{ id: "r" }} setView={setView} />);
    expect(screen.queryByText(/接続状態/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /ルーム情報を表示/ }));
    expect(setView).toHaveBeenCalledWith("quiz-room-info");
  });

  it("接続エラー時は警告と再接続ボタンを出し、早押し判定もできる", () => {
    const reconnectQuizRoom = vi.fn();
    const judgeQuizRoomBuzz = vi.fn();
    render(
      <QuizRoomActionsPanel
        {...baseProps}
        quizRoom={{ id: "r" }}
        quizRoomConnectionStatus="error"
        reconnectQuizRoom={reconnectQuizRoom}
        quizRoomBuzzedBy={{ name: "たろう" }}
        currentPhrase={{ answer: "あきのたの", explanation: "天智天皇の歌です。" }}
        judgeQuizRoomBuzz={judgeQuizRoomBuzz}
      />,
    );
    expect(screen.getByText(/接続できませんでした/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "再接続" }));
    expect(reconnectQuizRoom).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/たろう さんが回答中/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "正解" }));
    expect(judgeQuizRoomBuzz).toHaveBeenCalledWith(true);
  });

  it("接続中（error以外）の警告では再接続ボタンを出さない", () => {
    render(
      <QuizRoomActionsPanel {...baseProps} quizRoom={{ id: "r" }} quizRoomConnectionStatus="connecting" />,
    );
    expect(screen.getByText(/接続中/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "再接続" })).not.toBeInTheDocument();
  });
});
