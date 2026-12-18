import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DetailView from './DetailView';

const baseProps = {
  detailPhraseCategory: 'Cat1',
  categoryLabel: 'カテゴリ1',
  closeDetail: vi.fn(),
  repeatPhrase: vi.fn(),
  repeatLoading: false,
  commentText: '',
  setCommentText: vi.fn(),
  postComment: vi.fn((e) => e.preventDefault()),
  postingComment: false,
  detailPhraseComments: [],
  detailFetchError: false,
  onRetryFetchDetail: vi.fn(),
};

describe('DetailView', () => {
  it('shows loading while the phrase is not fetched yet', () => {
    render(<DetailView {...baseProps} detailPhrase={null} />);
    expect(screen.getByText('読み込み中...')).toBeInTheDocument();
  });

  it('shows a fetch error with retry instead of loading forever', () => {
    const onRetryFetchDetail = vi.fn();
    render(
      <DetailView
        {...baseProps}
        detailPhrase={null}
        detailFetchError
        onRetryFetchDetail={onRetryFetchDetail}
      />
    );
    expect(screen.getByText('かるたデータの取得に失敗しました。')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /再試行|もう一度|リトライ/ }));
    expect(onRetryFetchDetail).toHaveBeenCalled();
  });

  it('renders the phrase, stats, answer and existing comments', () => {
    const repeatPhrase = vi.fn();
    render(
      <DetailView
        {...baseProps}
        repeatPhrase={repeatPhrase}
        detailPhrase={{
          id: 'p1',
          category: 'Cat1',
          kana: 'あ',
          phrase: 'あいうえお',
          phrase_en: 'aiueo',
          level: '2',
          readCount: 3,
          averageTime: 1.234,
          averageDifficulty: 0.5,
          answer: '答えの札',
          explanation: '解説文',
        }}
        detailPhraseComments={[
          { id: 'c1', comment: '指摘です', createdAt: '2026-01-01T00:00:00.000Z' },
        ]}
      />
    );
    expect(screen.getByText('あいうえお')).toBeInTheDocument();
    expect(screen.getByText(/読み上げ回数: 3回/)).toBeInTheDocument();
    expect(screen.getByText('答えの札')).toBeInTheDocument();
    expect(screen.getByText('解説文')).toBeInTheDocument();
    expect(screen.getByText('指摘です')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '読み上げる' }));
    expect(repeatPhrase).toHaveBeenCalled();
  });

  it('disables the repeat button while audio is loading', () => {
    render(
      <DetailView
        {...baseProps}
        repeatLoading
        detailPhrase={{ id: 'p1', category: 'Cat1', phrase: 'あ', level: '-' }}
      />
    );
    expect(screen.getByRole('button', { name: '読み込み中...' })).toBeDisabled();
  });
});
