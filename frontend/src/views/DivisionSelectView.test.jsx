import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DivisionSelectView from './DivisionSelectView';

vi.mock('../components/TopViewChrome', () => ({
  HeroHeader: () => null,
  TopViewFooterLinks: () => null,
}));
vi.mock('../components/CanaryStableToggleLink', () => ({ default: () => null }));

describe('DivisionSelectView', () => {
  it('区分ボタンを押すとselectDivisionが呼ばれる', () => {
    const selectDivision = vi.fn();
    render(
      <DivisionSelectView
        openQuizRooms={[]}
        joinQuizRoom={vi.fn()}
        selectDivision={selectDivision}
        setView={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'こども向け' }));
    expect(selectDivision).toHaveBeenCalledWith('kids');
    fireEvent.click(screen.getByRole('button', { name: 'エンジニア向け' }));
    expect(selectDivision).toHaveBeenCalledWith('engineer');
  });

  it('ルームが無い間は参加ボタンの文言が通常表示になる', () => {
    const setView = vi.fn();
    render(
      <DivisionSelectView
        openQuizRooms={[]}
        joinQuizRoom={vi.fn()}
        selectDivision={vi.fn()}
        setView={setView}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'クイズ大会に参加する' }));
    expect(setView).toHaveBeenCalledWith('quiz-room');
  });

  it('開催中のルームを先頭に並べ、カテゴリは代表1件＋「など」で示す', () => {
    const joinQuizRoom = vi.fn();
    render(
      <DivisionSelectView
        openQuizRooms={[
          { roomId: 'room-wait', status: '待機中', categories: ['AWS'] },
          { roomId: 'room-live', status: '進行中', categories: ['Git', 'AWS'] },
          { roomId: 'room-done', status: '終了', categories: [] },
        ]}
        joinQuizRoom={joinQuizRoom}
        selectDivision={vi.fn()}
        setView={vi.fn()}
      />
    );
    const roomButtons = screen
      .getAllByRole('button')
      .filter((b) => /room-/.test(b.textContent));
    expect(roomButtons.map((b) => b.textContent)).toEqual([
      'Gitなど（room-live）',
      'AWS（room-wait）',
      'room-done',
    ]);
    expect(roomButtons[0]).toHaveClass('selected');
    expect(roomButtons[2]).toHaveClass('btn-karuta-room-finished');
    fireEvent.click(roomButtons[0]);
    expect(joinQuizRoom).toHaveBeenCalledWith('room-live');
    expect(screen.getByRole('button', { name: '他の大会に参加する' })).toBeInTheDocument();
  });
});
