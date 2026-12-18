import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CategorySelectView from './CategorySelectView';

vi.mock('../components/TopViewChrome', () => ({
  HeroHeader: () => null,
  TopViewFooterLinks: () => null,
}));

const baseProps = {
  division: 'engineer',
  categories: [{ name: 'AWS' }, { name: 'Git' }],
  categoriesForDivision: [
    { name: 'AWS', count: 40 },
    { name: 'Git', count: 30 },
  ],
  draftCategories: [],
  draftCardCount: 0,
  draftCategoriesRequiringPossessionCheck: [],
  maxEfudaPrintCards: 100,
  goBackToDivisionSelect: vi.fn(),
  toggleDraftCategory: vi.fn(),
  handleDecideClick: vi.fn(),
  handlePrintEfudaClick: vi.fn(),
  setView: vi.fn(),
};

describe('CategorySelectView', () => {
  it('カテゴリ未取得の間は読み込み中を表示する', () => {
    render(<CategorySelectView {...baseProps} categories={[]} categoriesForDivision={[]} />);
    expect(screen.getByText('読み込み中...')).toBeInTheDocument();
  });

  it('区分にカテゴリが無ければその旨を表示する', () => {
    render(<CategorySelectView {...baseProps} categoriesForDivision={[]} />);
    expect(screen.getByText('このかるたはまだありません。')).toBeInTheDocument();
  });

  it('選択状態をaria-pressedとチェック印で示し、クリックで切り替える', () => {
    const toggleDraftCategory = vi.fn();
    render(
      <CategorySelectView
        {...baseProps}
        draftCategories={['AWS']}
        draftCardCount={40}
        toggleDraftCategory={toggleDraftCategory}
      />
    );
    const aws = screen.getByRole('button', { name: /AWS/ });
    expect(aws).toHaveAttribute('aria-pressed', 'true');
    expect(aws).toHaveTextContent('✓ AWS');
    fireEvent.click(screen.getByRole('button', { name: 'Git' }));
    expect(toggleDraftCategory).toHaveBeenCalledWith('Git');
    expect(screen.getByText(/選択中の合計: 40枚/)).toBeInTheDocument();
  });

  it('印刷上限を超える未選択カテゴリは無効化し、選択済みは解除できる', () => {
    render(
      <CategorySelectView
        {...baseProps}
        draftCategories={['AWS']}
        draftCardCount={90}
        maxEfudaPrintCards={100}
      />
    );
    expect(screen.getByRole('button', { name: 'Git' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /AWS/ })).not.toBeDisabled();
  });

  it('未選択の間は開始・印刷ボタンが無効で、戻るボタンが効く', () => {
    const goBackToDivisionSelect = vi.fn();
    render(<CategorySelectView {...baseProps} goBackToDivisionSelect={goBackToDivisionSelect} />);
    expect(screen.getByRole('button', { name: 'かるたを始める' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '絵札を印刷する' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '← 戻る' }));
    expect(goBackToDivisionSelect).toHaveBeenCalled();
  });

  it('手元に用意するカテゴリの案内を表示する', () => {
    render(
      <CategorySelectView
        {...baseProps}
        draftCategories={['AWS']}
        draftCardCount={40}
        draftCategoriesRequiringPossessionCheck={['AWS']}
      />
    );
    expect(screen.getByText('「AWS」をお手元にご用意ください')).toBeInTheDocument();
  });
});
