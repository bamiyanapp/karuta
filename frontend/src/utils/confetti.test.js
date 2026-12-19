import { describe, it, expect } from 'vitest';
import { buildConfettiPieces } from './confetti';

// issue #804: 全札読了・早押し正解時の紙吹雪。レンダー中のMath.random()を避け
// iから決定的に導出する契約（同じ入力で同じ並び、範囲内、絵文字の循環）を固定する。
describe('buildConfettiPieces', () => {
  it('24片を決定的に生成し、呼ぶたびに同じ結果になる', () => {
    const first = buildConfettiPieces();
    expect(first).toHaveLength(24);
    expect(buildConfettiPieces()).toEqual(first);
    expect(first.map((p) => p.id)).toEqual(Array.from({ length: 24 }, (_, i) => i));
  });

  it('絵文字は4種を順に循環する', () => {
    const emojis = buildConfettiPieces().map((p) => p.emoji);
    expect(emojis.slice(0, 5)).toEqual(['🎉', '✨', '🎊', '⭐', '🎉']);
    expect(new Set(emojis).size).toBe(4);
  });

  it('横位置・遅延・所要時間は演出用の範囲内に収まる', () => {
    for (const piece of buildConfettiPieces()) {
      expect(piece.left).toBeGreaterThanOrEqual(0);
      expect(piece.left).toBeLessThan(100);
      expect(piece.delay).toBeGreaterThanOrEqual(0);
      expect(piece.delay).toBeLessThan(0.6);
      expect(piece.duration).toBeGreaterThanOrEqual(2.2);
      expect(piece.duration).toBeLessThan(3.4);
    }
  });
});
