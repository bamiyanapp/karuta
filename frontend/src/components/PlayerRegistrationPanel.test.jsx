import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PlayerRegistrationPanel from "./PlayerRegistrationPanel";

function renderPanel(overrides = {}) {
  const props = {
    showPlayerRegistration: false,
    setShowPlayerRegistration: vi.fn(),
    players: [],
    removePlayer: vi.fn(),
    newPlayerName: "",
    setNewPlayerName: vi.fn(),
    addPlayer: vi.fn(),
    maxPlayers: 6,
    ...overrides,
  };
  render(<PlayerRegistrationPanel {...props} />);
  return props;
}

describe("PlayerRegistrationPanel（参加者登録）", () => {
  it("未登録・閉じているときは「取った人を記録する」で、入力欄は出さない", () => {
    const props = renderPanel();
    fireEvent.click(screen.getByRole("button", { name: "取った人を記録する" }));
    expect(props.setShowPlayerRegistration).toHaveBeenCalledTimes(1);
    expect(screen.queryByPlaceholderText("名前を入力")).not.toBeInTheDocument();
  });

  it("登録済みで閉じているときは「参加者を編集する」になる", () => {
    renderPanel({ players: ["たろう"] });
    expect(screen.getByRole("button", { name: "参加者を編集する" })).toBeInTheDocument();
  });

  it("開いているときは参加者一覧と削除ボタン、入力欄を出し、空名では追加できない", () => {
    const props = renderPanel({ showPlayerRegistration: true, players: ["たろう", "はなこ"] });
    expect(screen.getByRole("button", { name: "参加者登録を閉じる" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "はなこを削除" }));
    expect(props.removePlayer).toHaveBeenCalledWith("はなこ");
    expect(screen.getByRole("button", { name: "追加" })).toBeDisabled();
  });

  it("名前入力でsetNewPlayerName、Enterと追加ボタンでaddPlayerを呼ぶ", () => {
    const props = renderPanel({ showPlayerRegistration: true, newPlayerName: "じろう" });
    const input = screen.getByPlaceholderText("名前を入力");
    fireEvent.change(input, { target: { value: "さぶろう" } });
    expect(props.setNewPlayerName).toHaveBeenCalledWith("さぶろう");
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "追加" }));
    expect(props.addPlayer).toHaveBeenCalledTimes(2);
  });

  it("上限人数に達したら入力欄を出さない（参加者の削除はできる）", () => {
    renderPanel({ showPlayerRegistration: true, players: ["a", "b"], maxPlayers: 2 });
    expect(screen.queryByPlaceholderText("名前を入力")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "aを削除" })).toBeInTheDocument();
  });
});
