import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ShareView from './ShareView';
import { NotificationProvider } from '../components/NotificationProvider';

describe('ShareView', () => {
  it('アプリのトップURLを共有カードへ渡し、戻るでゲーム画面へ戻る', () => {
    const setView = vi.fn();
    render(
      <NotificationProvider>
        <ShareView setView={setView} />
      </NotificationProvider>,
    );

    expect(screen.getByRole('heading', { name: 'このアプリを共有する' })).toBeInTheDocument();
    // クエリ・ハッシュを含まないトップURLが表示される
    expect(screen.getByLabelText('共有URL')).toHaveValue(`${window.location.origin}${window.location.pathname}`);

    fireEvent.click(screen.getByText('← 戻る'));
    expect(setView).toHaveBeenCalledWith('game');
  });
});
