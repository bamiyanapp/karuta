import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CommentsView from './CommentsView';

describe('CommentsView', () => {
  it('shows an empty message when there are no comments', () => {
    render(<CommentsView allComments={[]} setView={vi.fn()} fetchError={false} onRetryFetch={vi.fn()} />);
    expect(screen.getByText('まだ指摘はありません。')).toBeInTheDocument();
  });

  it('shows a fetch error with retry when loading failed', () => {
    const onRetryFetch = vi.fn();
    render(<CommentsView allComments={[]} setView={vi.fn()} fetchError onRetryFetch={onRetryFetch} />);
    expect(screen.getByText('指摘の取得に失敗しました。')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /再試行|もう一度|リトライ/ }));
    expect(onRetryFetch).toHaveBeenCalled();
  });

  it('renders each comment with its phrase and category', () => {
    const setView = vi.fn();
    render(
      <CommentsView
        allComments={[
          {
            id: 'c1',
            category: 'Cat1',
            phrase: 'あいうえお',
            comment: '読みが違います',
            createdAt: '2026-01-01T00:00:00.000Z',
          },
        ]}
        setView={setView}
        fetchError={false}
        onRetryFetch={vi.fn()}
      />
    );
    expect(screen.getByText('「あいうえお」')).toBeInTheDocument();
    expect(screen.getByText('読みが違います')).toBeInTheDocument();
    fireEvent.click(screen.getByText('← 戻る'));
    expect(setView).toHaveBeenCalledWith('game');
  });
});
