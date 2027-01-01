import { describe, it, expect, beforeEach } from 'vitest';
import { toHistoryEntry, sanitizeHistoryByCategory, readLegacySessionHistory } from './historyEntry';

const AUDIO = 'data:audio/mp3;base64,' + 'A'.repeat(1000);
const phrase = (over = {}) => ({
  id: 'p1',
  category: 'Cat1',
  phrase: '読み札1',
  phrase_en: 'card 1',
  level: '初級',
  kana: 'あ',
  audioData: AUDIO,
  ...over,
});

describe('toHistoryEntry', () => {
  it('removes audioData and keeps every other field', () => {
    const entry = toHistoryEntry(phrase());
    expect(entry).not.toHaveProperty('audioData');
    expect(entry).toEqual({ id: 'p1', category: 'Cat1', phrase: '読み札1', phrase_en: 'card 1', level: '初級', kana: 'あ' });
  });

  it('does not mutate the original (the in-memory currentPhrase still needs audioData to replay)', () => {
    const original = phrase();
    toHistoryEntry(original);
    expect(original.audioData).toBe(AUDIO);
  });

  it('returns the same object when there is no audioData', () => {
    const original = phrase();
    delete original.audioData;
    expect(toHistoryEntry(original)).toBe(original);
  });

  it('keeps the serialized size small (the storage quota is the reason for this)', () => {
    expect(JSON.stringify(toHistoryEntry(phrase())).length).toBeLessThan(300);
  });
});

describe('sanitizeHistoryByCategory', () => {
  it('strips audioData from entries that were stored before the fix', () => {
    const stored = { Cat1: [phrase({ id: 'p2' }), phrase({ id: 'p1', winner: 'たろう', elapsedTime: '1.23' })] };
    const cleaned = sanitizeHistoryByCategory(stored);
    expect(JSON.stringify(cleaned)).not.toContain('base64');
    expect(cleaned.Cat1.map((p) => p.id)).toEqual(['p2', 'p1']);
    expect(cleaned.Cat1[1]).toMatchObject({ winner: 'たろう', elapsedTime: '1.23' });
  });

  it('returns the same reference when nothing needs cleaning, so it causes no re-render or rewrite', () => {
    const stored = { Cat1: [toHistoryEntry(phrase())] };
    expect(sanitizeHistoryByCategory(stored)).toBe(stored);
  });

  it('cleans every category', () => {
    const cleaned = sanitizeHistoryByCategory({ A: [phrase()], B: [phrase({ id: 'p9' })] });
    expect(cleaned.A[0]).not.toHaveProperty('audioData');
    expect(cleaned.B[0]).not.toHaveProperty('audioData');
  });

  it.each([null, undefined, 'x', 1, []])('returns a safe empty object for a broken stored value (%s)', (broken) => {
    expect(sanitizeHistoryByCategory(broken)).toEqual({});
  });

  it('drops a category whose value is not an array, and skips non-object entries', () => {
    const cleaned = sanitizeHistoryByCategory({ Good: [phrase(), null, 'x'], Bad: 'oops' });
    expect(cleaned).toEqual({ Good: [toHistoryEntry(phrase())] });
  });
});

describe('readLegacySessionHistory (issue #2780)', () => {
  beforeEach(() => sessionStorage.clear());

  it('reads and cleans a history that an older version kept in sessionStorage', () => {
    sessionStorage.setItem('legacy', JSON.stringify({ Cat1: [phrase()] }));
    const history = readLegacySessionHistory('legacy');
    expect(history.Cat1).toHaveLength(1);
    expect(history.Cat1[0]).not.toHaveProperty('audioData');
  });

  it('returns an empty history when nothing is stored or the value is broken', () => {
    expect(readLegacySessionHistory('legacy')).toEqual({});
    sessionStorage.setItem('legacy', '{oops');
    expect(readLegacySessionHistory('legacy')).toEqual({});
  });
});
